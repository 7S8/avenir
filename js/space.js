/*
  SPACE page: search, filters, saved opportunities and the personal application tracker.
  Everything a visitor saves stays in their own browser (localStorage). For a person who is signed in
  it also goes to their account (cloud.js), so the list is the same on every device.
*/
{
  const { $, C, store, raw, t, esc, key, ext, list, toggle, toast, refocus, onRender } = window.AVENIR_PAGE, CLOUD = window.AVENIR_CLOUD;
  const K = C.catalog, day = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, "0")).join("-");
  const inDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return day(d); }, today = day(new Date());

  /* State */
  const EMPTY = { q: "", type: "", country: "", format: "", age: "", due: "", saved: false, mine: false };
  let filter = { ...EMPTY, saved: location.hash === "#saved", mine: location.hash === "#mine" }; // links from the profile page
  const saved = new Set(list("saved")), opened = new Set();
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
  const until = i => dated(i) ? `${t(past(i) ? K.closed : K.until)} ${date(i.deadline)}` : t(i.deadline);

  /* Filters: `opts` are the choices, `test` tells whether an item fits the chosen one */
  const own = f => [...new Map(current.filter(i => i[f]).map(i => [key(i[f]), i[f]]))];
  const FIELDS = {
    type: { all: K.allTypes, opts: () => own("type"), test: (i, v) => key(i.type) === v },
    country: { all: K.allCountries, opts: () => own("country"), test: (i, v) => key(i.country) === v },
    format: { all: K.allFormats, opts: () => Object.entries(K.formats).filter(([k]) => current.some(i => i.format === k)), test: (i, v) => i.format === v },
    age: { all: K.allAges, opts: () => K.ages.map(a => [a.id, a.name]), test: (i, v) => { const a = K.ages.find(x => x.id === v); return !i.age || i.age[0] <= a.to && i.age[1] >= a.from; } },
    due: { all: K.allDues, opts: () => K.dues.map(d => [d.id, d.name]), test: (i, v) => dated(i) && i.deadline <= inDays(K.dues.find(d => d.id === v).days) },
  };
  $("#picks").innerHTML = Object.keys(FIELDS).map(f => `<div class="pick" data-pick="${f}"><span id="l-${f}" data-t="catalog.${f}"></span>
    <button type="button" id="f-${f}" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="o-${f}" aria-labelledby="l-${f} f-${f}"></button>
    <ul id="o-${f}" role="listbox" aria-labelledby="l-${f}" hidden></ul></div>`).join("");

  const picks = Object.keys(FIELDS).map(field => {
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
      const r = btn.getBoundingClientRect(), below = innerHeight - r.bottom, up = below < 200 && r.top - 68 > below;
      ul.classList.toggle("up", up); ul.style.maxHeight = Math.min(316, (up ? r.top - 68 : below) - 20) + "px";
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
    $("#f-q").placeholder = raw(K.search); $("#f-q").setAttribute("aria-label", raw(K.search)); $("#f-q").value = filter.q;
    for (const p of picks) p.draw();
    $("#f-saved").setAttribute("aria-pressed", filter.saved);
    $("#f-mine").setAttribute("aria-pressed", filter.mine);
  }

  /* The list. Closed opportunities stay visible only among a person's own ones. */
  const card = i => {
    const my = track[i.id] || {}, status = K.statuses[my.status], id = esc(i.id);
    const fact = (name, value) => value ? `<p><span>${t(name)}</span> ${value}</p>` : "";
    return `<li class="item"><h3>${i.url ? `<a href="${esc(i.url)}"${ext(i.url)}>${t(i.title)}</a>` : t(i.title)}</h3><p>${t(i.type)}, ${t(i.country)}</p>
      ${i.deadline ? `<p class="until">${until(i)}${status ? ` <span class="tag">${t(status)}</span>` : ""}</p>` : ""}<p>${t(i.info)}</p>
      <button type="button" class="save" data-save="${id}" aria-pressed="${saved.has(i.id)}">${t(saved.has(i.id) ? K.saved : K.save)}</button>
      <details data-more="${id}"${opened.has(i.id) ? " open" : ""}><summary>${t(K.details)}</summary>
        <div class="facts">${fact(K.organizer, t(i.organizer))}${fact(K.who, t(i.who))}${fact(K.format, t(K.formats[i.format]))}${fact(K.checked, i.checked && date(i.checked))}${
          i.url ? `<p><a href="${esc(i.url)}"${ext(i.url)}>${t(K.source)}</a></p>` : ""}</div>
        <div class="status" role="group" aria-label="${t(K.status)}"><span>${t(K.status)}</span>${Object.entries(K.statuses).map(([k, v]) =>
          `<button type="button" class="chip" data-status="${k}" data-id="${id}" aria-pressed="${my.status === k}">${t(v)}</button>`).join("")}</div>
        <label class="note">${t(K.note)}<textarea data-note="${id}" rows="2" maxlength="500">${esc(my.note || "")}</textarea></label>
      </details></li>`;
  };
  function found() {
    const words = filter.q.toLowerCase().split(/\s+/).filter(Boolean), own = filter.saved || filter.mine;
    const hits = (own ? items : current).filter(i => {
      const hay = [i.title, i.type, i.country, i.info, i.organizer, i.who].flatMap(v => v && typeof v === "object" ? [v.ru, v.en] : [v]).join(" ").toLowerCase();
      return words.every(w => hay.includes(w)) && Object.keys(FIELDS).every(f => !filter[f] || FIELDS[f].test(i, filter[f]))
        && (!filter.saved || saved.has(i.id)) && (!filter.mine || track[i.id]);
    });
    $("#shown").textContent = `${raw(K.shown)}: ${hits.length}`;
    $("#found").innerHTML = hits.map(card).join("") || `<li class="none">${t(own || current.length ? K.empty : K.over)}</li>`;
  }

  /* Events */
  $("#found").addEventListener("click", e => {
    const d = e.target.closest("button")?.dataset; if (!d) return;
    if (d.save) { toggle(saved, d.save, "saved"); send(d.save); found(); refocus(`[data-save="${CSS.escape(d.save)}"]`); }
    if (d.status) {
      mark(d.id, { status: track[d.id]?.status === d.status ? "" : d.status }); send(d.id);
      found(); refocus(`[data-id="${CSS.escape(d.id)}"][data-status="${d.status}"]`);
    }
  });
  $("#found").addEventListener("input", e => { const id = e.target.dataset.note; if (id) { mark(id, { note: e.target.value }); send(id, 700); } });
  $("#found").addEventListener("change", e => { if (e.target.dataset.note) send(e.target.dataset.note); });
  $("#found").addEventListener("toggle", e => { const id = e.target.dataset.more; if (id) e.target.open ? opened.add(id) : opened.delete(id); }, true);
  $("#filters").addEventListener("submit", e => e.preventDefault());
  $("#f-q").addEventListener("input", e => { filter.q = e.target.value; found(); });
  $("#f-saved").addEventListener("click", () => { filter.saved = !filter.saved; filtersUI(); found(); });
  $("#f-mine").addEventListener("click", () => { filter.mine = !filter.mine; filtersUI(); found(); });
  $("#f-reset").addEventListener("click", () => { filter = { ...EMPTY }; filtersUI(); found(); });

  onRender(() => { filtersUI(); found(); });

  /* The list from the account replaces the browser's copy, unless the visitor is already typing */
  if (CLOUD.signedIn()) CLOUD.pull().then(ok => {
    if (!ok || document.activeElement?.dataset.note) return;
    saved.clear(); for (const id of list("saved")) saved.add(id);
    for (const id in track) delete track[id];
    Object.assign(track, store.get("tracker", {}));
    found();
  }).catch(() => toast(C.account.errors.offline));
}
