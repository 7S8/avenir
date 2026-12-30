/*
  Opportunities: the cards and the details window on the home page, the catalogue on Discover, and on Space
  the saved items and the personal application tracker.
  Everything a visitor saves stays in their own browser (localStorage). For a person who is signed in
  it also goes to their account (cloud.js), so the list is the same on every device.
*/
{
  const { $, $$, C, page, store, raw, t, esc, key, ext, icon, btn, list, toggle, toast, refocus, onRender } = window.AVENIR_PAGE, CLOUD = window.AVENIR_CLOUD;
  const K = C.catalog, day = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, "0")).join("-");
  const inDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return day(d); }, today = day(new Date());

  /* State */
  const EMPTY = { q: "", type: "", country: "", format: "", age: "", due: "" };
  let filter = { ...EMPTY }, shown = null; // `shown` is the opportunity in the details window
  let tab = location.hash === "#mine" ? "mine" : "saved"; // Space: links from the account page
  const saved = new Set(list("saved"));
  const track = (v => v && typeof v === "object" && !Array.isArray(v) ? v : {})(store.get("tracker", {}));
  const mark = (id, part) => {
    track[id] = { ...track[id], ...part };
    if (!track[id].status && !track[id].note) delete track[id];
    store.set("tracker", track);
  };
  const waiting = {};
  const send = (id, wait = 0) => { // to the account, once a person stops typing
    if (!CLOUD.signedIn()) return;
    CLOUD.mark(id);
    clearTimeout(waiting[id]); waiting[id] = setTimeout(() => CLOUD.push(id).catch(() => toast(C.account.errors.sync)), wait);
  };

  /* Dates: the nearest deadline comes first, items without a date go last */
  const dated = i => /^\d{4}-\d\d-\d\d$/.test(i.deadline || ""), due = i => dated(i) ? i.deadline : "9", past = i => dated(i) && i.deadline < today;
  const items = [...K.items].sort((a, b) => due(a).localeCompare(due(b))), current = items.filter(i => !past(i));
  const date = v => `<time datetime="${v}">${esc(new Date(v + "T12:00").toLocaleDateString(document.documentElement.lang === "ru" ? "ru-RU" : "en-US", { day: "numeric", month: "long", year: "numeric" }).replace(/\s*г\.$/, ""))}</time>`;
  const until = (i, name = K.until) => dated(i) ? `${t(past(i) ? K.closed : name)} ${date(i.deadline)}` : t(i.deadline);

  /* Filters: `opts` are the choices, `test` tells whether an item fits the chosen one */
  const own = f => [...new Map(current.filter(i => i[f]).map(i => [key(i[f]), i[f]]))];
  const FIELDS = {
    type: { all: K.allTypes, opts: () => own("type"), test: (i, v) => key(i.type) === v },
    country: { all: K.allCountries, opts: () => own("country"), test: (i, v) => key(i.country) === v },
    format: { all: K.allFormats, opts: () => Object.entries(K.formats).filter(([k]) => current.some(i => i.format === k)), test: (i, v) => i.format === v },
    age: { all: K.allAges, opts: () => K.ages.map(a => [a.id, a.name]), test: (i, v) => { const a = K.ages.find(x => x.id === v); return !i.age || i.age[0] <= a.to && i.age[1] >= a.from; } },
    due: { all: K.allDues, opts: () => K.dues.map(d => [d.id, d.name]), test: (i, v) => dated(i) && i.deadline <= inDays(K.dues.find(d => d.id === v).days) },
  };
  const PICKS = page === "discover" ? ["country", "format", "age", "due"] : []; // the type has its own row of buttons
  if (PICKS.length) $("#picks").innerHTML = PICKS.map(f => `<div class="pick" data-pick="${f}"><span id="l-${f}" data-t="catalog.${f}"></span>
    <button type="button" id="f-${f}" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="o-${f}" aria-labelledby="l-${f} f-${f}"></button>
    <ul id="o-${f}" role="listbox" aria-labelledby="l-${f}" hidden></ul></div>`).join("");

  const picks = PICKS.map(field => {
    // a drop-down list in the site's own style, with full keyboard control
    const box = $(`[data-pick="${field}"]`), btn = $("button", box), ul = $("ul", box), F = FIELDS[field];
    let opts = [], cur = 0, typed = "", typedAt = 0;
    const open = () => !ul.hidden;
    const point = (i, scroll = true) => {
      cur = Math.max(0, Math.min(opts.length - 1, i));
      [...ul.children].forEach((li, n) => li.classList.toggle("now", n === cur));
      btn.setAttribute("aria-activedescendant", ul.children[cur].id);
      if (scroll) ul.children[cur].scrollIntoView({ block: "nearest" });
    };
    const show = on => {
      if (on === open()) return;
      ul.hidden = !on; btn.setAttribute("aria-expanded", on);
      if (!on) return btn.removeAttribute("aria-activedescendant");
      btn.focus({ preventScroll: true });
      const r = btn.getBoundingClientRect(), below = innerHeight - r.bottom, up = below < 200 && r.top - 84 > below;
      ul.classList.toggle("up", up); ul.style.maxHeight = Math.min(316, (up ? r.top - 84 : below) - 20) + "px";
      point(opts.findIndex(o => o[0] === filter[field]));
    };
    const choose = i => { filter[field] = opts[i][0]; show(false); draw(); found(); };
    function draw() {
      const own = F.opts();
      box.hidden = own.length < 2; // one choice is no choice: the filter waits for a second one
      if (box.hidden || !own.some(o => o[0] === filter[field])) filter[field] = "";
      opts = [["", F.all], ...own];
      $("span", box).textContent = raw(K[field]);
      btn.innerHTML = `<b>${t(opts.find(o => o[0] === filter[field])[1])}</b>`;
      ul.innerHTML = opts.map(([k, v], i) => `<li role="option" id="o-${field}-${i}" aria-selected="${k === filter[field]}">${t(v)}</li>`).join("");
    }
    btn.addEventListener("click", () => show(!open()));
    btn.addEventListener("blur", () => show(false));
    btn.addEventListener("keyup", e => { if (e.key === " ") e.preventDefault(); });
    btn.addEventListener("keydown", e => {
      const k = e.key, go = { ArrowDown: cur + 1, ArrowUp: cur - 1, Home: 0, End: opts.length - 1 }[k];
      if (go !== undefined) { e.preventDefault(); open() ? point(go) : show(true); }
      else if (k === "Escape") show(false);
      else if (k === "Enter" || k === " ") { e.preventDefault(); open() ? choose(cur) : show(true); }
      else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        typed = (e.timeStamp - typedAt < 700 ? typed : "") + k.toLowerCase(); typedAt = e.timeStamp;
        const i = opts.findIndex(o => raw(o[1]).toLowerCase().startsWith(typed));
        show(true); if (i >= 0) point(i);
      }
    });
    const nth = e => [...ul.children].indexOf(e.target.closest("li"));
    ul.addEventListener("mousedown", e => e.preventDefault()); // keeps the focus on the button
    ul.addEventListener("mousemove", e => { const i = nth(e); if (i >= 0 && i !== cur) point(i, false); });
    ul.addEventListener("click", e => { const i = nth(e); if (i >= 0) choose(i); });
    document.addEventListener("pointerdown", e => { if (!box.contains(e.target)) show(false); });
    return { draw };
  });

  function filtersUI() {
    if (page !== "discover") return;
    $("#f-q").placeholder = raw(K.search); $("#f-q").setAttribute("aria-label", raw(K.search)); $("#f-q").value = filter.q;
    $("#f-more").setAttribute("aria-label", raw(K.filters)); $("#types").setAttribute("aria-label", raw(K.type));
    $("#types").innerHTML = [["", K.allTypes], ...own("type")].map(([k, v]) => `<button type="button" class="chip" data-type="${esc(k)}" aria-pressed="${k === filter.type}">${t(v)}</button>`).join("");
    for (const p of picks) p.draw();
  }

  /* One card. The whole card opens the details window. */
  const H = page === "home" ? "h3" : "h2"; // the level of a card title under the headings of the page
  const card = i => {
    const my = track[i.id] || {}, status = K.statuses[my.status], id = esc(i.id), on = saved.has(i.id);
    return `<li class="card chance">
      <span class="card-top"><span class="badge">${icon(K.icons[key(i.type)])}</span></span>
      <p class="kind-line"><span>${t(i.type)}</span>${status ? `<span class="tag">${t(status)}</span>` : past(i) ? `<span class="tag">${t(K.closed)}</span>` : ""}</p>
      <${H} class="name">${t(i.title)}</${H}><p>${t(i.info)}</p>
      <p class="where">${place(i)}</p>
      <div class="card-end"><span class="until">${icon("calendar")}<span>${until(i, K.by)}</span></span><button type="button" class="learn" data-open="${id}" aria-label="${t(K.learn)}: ${t(i.title)}"><span>${t(K.learn)}</span>${icon("up")}</button></div>
      <button type="button" class="save" data-save="${id}" aria-pressed="${on}" aria-label="${t(on ? K.saved : K.save)}: ${t(i.title)}">${icon("bookmark")}</button></li>`;
  };
  const place = i => (key(i.country) === "Online" ? "" : `<span>${icon("pin")}${t(i.country)}</span>`) + (i.format ? `<span>${icon("earth")}${t(K.formats[i.format])}</span>` : "");
  const plural = (n, v) => { // 1 возможность, 2 возможности, 5 возможностей
    const w = raw(v); if (w.length < 3) return w[n === 1 ? 0 : 1];
    const a = n % 10, b = n % 100; return w[a === 1 && b !== 11 ? 0 : a > 1 && a < 5 && (b < 12 || b > 14) ? 1 : 2];
  };
  function found() {
    if (page === "home") return $("#found").innerHTML = current.filter(dated).slice(0, 3).map(card).join("") || `<li class="none">${t(K.over)}</li>`;
    if (page === "space") return space();
    const words = filter.q.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = current.filter(i => {
      const hay = [i.title, i.type, i.country, i.info, i.organizer, i.who].flatMap(v => v && typeof v === "object" ? [v.ru, v.en] : [v]).join(" ").toLowerCase();
      return words.every(w => hay.includes(w)) && Object.keys(FIELDS).every(f => !filter[f] || FIELDS[f].test(i, filter[f]));
    });
    $("#shown").textContent = `${hits.length} ${plural(hits.length, K.shown)}`;
    $("#f-reset").hidden = Object.values(filter).every(v => !v); $("#f-sort").hidden = !$("#f-reset").hidden;
    $("#found").innerHTML = hits.map(card).join("") || `<li class="none">${t(current.length ? K.empty : K.over)}</li>`;
  }

  /* Space: what a person saved and where they apply. Closed opportunities stay here. */
  function space() {
    const S = C.space, sets = { saved: items.filter(i => saved.has(i.id)), mine: items.filter(i => track[i.id]) };
    const any = saved.size || Object.keys(track).length, guest = !CLOUD.signedIn();
    // the invitation comes first only while there is nothing to show
    $("#found").insertAdjacentElement(any ? "afterend" : "beforebegin", $("#door")); if (!any) $("#tabs").before($("#door"));
    $("#tabs").hidden = $("#found").hidden = !any && guest && CLOUD.open;
    $("#door").innerHTML = CLOUD.signedIn() || !CLOUD.open ? "" : `<div class="empty"><span class="round"><svg viewBox="${SH.box}" aria-hidden="true"><path fill-rule="evenodd" d="${SH.d}"/></svg></span>
      <h2 class="calm">${t(S.out.title)}</h2><p>${t(S.out.text)}</p><div class="acts">${btn("account.html#join", S.out.go, "right")}${any ? "" : btn("discover.html", S.find, "up", "ghost")}</div><a class="pink" href="account.html#in">${t(S.out.have)}</a></div>`;
    $("#tabs").innerHTML = Object.entries(sets).map(([k, v]) => `<button type="button" data-tab="${k}" aria-pressed="${k === tab}">${t(S[k])} <i>${v.length}</i></button>`).join("");
    $("#found").innerHTML = sets[tab].map(card).join("") || `<li class="none"><b>${t(S.none)}</b><p>${t(S[tab + "Text"])}</p>${btn("discover.html", S.find, "up", "ghost")}</li>`;
  }

  /* The details window */
  const box = document.createElement("dialog"), SH = window.AVENIR_SHAPES.mark;
  box.className = "sheet"; box.setAttribute("aria-labelledby", "sheet-title"); document.body.append(box);
  function sheet() {
    const i = items.find(x => x.id === shown); if (!i) return;
    const my = track[i.id] || {}, on = saved.has(i.id), fact = (name, value) => value ? `<div><dt>${t(name)}</dt><dd>${value}</dd></div>` : "";
    box.innerHTML = `<div class="sheet-in"><button type="button" class="close" data-close aria-label="${t(K.close)}">${icon("x")}</button>
      <h2 id="sheet-title" tabindex="-1">${t(i.title)}</h2>
      <p class="kind">${[...new Set([t(i.type), t(i.country), t(K.formats[i.format])])].filter(Boolean).join(" · ")}</p>
      <p class="notice">${until(i)}${i.checked ? `<br>${t(K.checked)}: ${date(i.checked)}` : ""}</p>
      <p>${t(i.info)}</p>
      <dl>${fact(K.organizer, t(i.organizer))}${fact(K.who, t(i.who))}</dl>
      <div class="acts"><button type="button" class="btn" data-save="${esc(i.id)}" aria-pressed="${on}"><span>${t(on ? K.saved : K.save)}</span>${icon("bookmark")}</button>${
        i.url ? `<a class="btn ghost" href="${esc(i.url)}"${ext(i.url)}><span>${t(K.source)}</span>${icon("up")}</a>` : ""}</div>
      <fieldset class="field"><legend>${t(K.status)}</legend><div class="chips">${Object.entries(K.statuses).map(([k, v]) =>
        `<button type="button" class="chip" data-status="${k}" aria-pressed="${my.status === k}">${t(v)}</button>`).join("")}</div></fieldset>
      <div class="field"><label for="s-note">${t(K.note)}</label><textarea id="s-note" rows="2" maxlength="500">${esc(my.note || "")}</textarea></div>
      <p class="fine">${t(CLOUD.signedIn() ? C.account.synced : K.privacy)}</p></div>`;
  }
  const show = id => { shown = id; sheet(); box.showModal(); document.documentElement.classList.add("held"); $("#sheet-title").focus(); };
  box.addEventListener("close", () => { document.documentElement.classList.remove("held"); const id = shown; shown = null; found(); refocus(`[data-open="${CSS.escape(id)}"]`); });

  /* Events */
  const keep = id => { toggle(saved, id, "saved"); send(id); };
  $("#found").addEventListener("click", e => {
    const d = e.target.closest("button")?.dataset; if (!d) return;
    if (d.open) show(d.open);
    if (d.save) { keep(d.save); found(); refocus(`[data-save="${CSS.escape(d.save)}"]`); }
  });
  box.addEventListener("click", e => {
    if (e.target === box) return box.close(); // a click beside the window
    const d = e.target.closest("button")?.dataset; if (!d) return;
    const again = q => { sheet(); $(q, box)?.focus({ preventScroll: true }); };
    if ("close" in d) box.close();
    if (d.save) { keep(d.save); again("[data-save]"); }
    if (d.status) { mark(shown, { status: track[shown]?.status === d.status ? "" : d.status }); send(shown); again(`[data-status="${d.status}"]`); }
  });
  box.addEventListener("input", e => { if (e.target.id === "s-note") { mark(shown, { note: e.target.value }); send(shown, 700); } });
  box.addEventListener("change", e => { if (e.target.id === "s-note") send(shown); });
  if (page === "discover") {
    $("#filters").addEventListener("submit", e => e.preventDefault());
    $("#f-q").addEventListener("input", e => { filter.q = e.target.value; found(); });
    $("#f-more").addEventListener("click", () => { const on = $("#picks").hidden; $("#picks").hidden = !on; $("#f-more").setAttribute("aria-expanded", on); });
    $("#types").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; filter.type = b.dataset.type; filtersUI(); found(); refocus(`[data-type="${CSS.escape(filter.type)}"]`); });
    $("#f-reset").addEventListener("click", () => { filter = { ...EMPTY }; filtersUI(); found(); $("#f-q").focus({ preventScroll: true }); });
  }
  if (page === "space") {
    $("#tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; tab = b.dataset.tab; found(); refocus(`[data-tab="${tab}"]`); });
    addEventListener("hashchange", () => { const h = location.hash.slice(1); if (["saved", "mine"].includes(h)) { tab = h; found(); } });
  }

  onRender(() => { filtersUI(); found(); if (box.open) sheet(); });

  /* The list from the account replaces the browser's copy, unless the visitor is already typing */
  if (CLOUD.signedIn()) CLOUD.pull().then(ok => {
    if (!ok || document.activeElement?.id === "s-note") return;
    saved.clear(); for (const id of list("saved")) saved.add(id);
    for (const id in track) delete track[id];
    Object.assign(track, store.get("tracker", {}));
    found(); if (box.open) sheet();
  }).catch(() => toast(C.account.errors.offline));
}
