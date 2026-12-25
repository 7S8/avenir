/* Fills the page from content.js, switches language, runs the interactive parts. */
{
  const C = window.AVENIR, S = window.AVENIR_SHAPES;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("avenir-" + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("avenir-" + k, JSON.stringify(v)); } catch {} },
  };

  /* State */
  const asked = new URLSearchParams(location.search).get("lang") || store.get("lang");
  let lang = ["ru", "en"].includes(asked) ? asked : /^(ru|be|uk|kk|ky|uz|tg|hy|az)/i.test(navigator.language) ? "ru" : "en";
  const list = (k, d = []) => { const v = store.get(k, d); return Array.isArray(v) ? v : d; };
  const saved = new Set(list("saved")), done = new Set(list("steps"));
  let filter = { q: "", type: "", country: "", saved: false }, plan = C.start.plans[0].id;
  const lit = [C.chapters.cities[0].id];

  /* Text helpers */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const raw = v => v == null ? "" : typeof v === "object" ? v[lang] ?? v.en ?? v.ru ?? "" : v;
  const t = v => esc(raw(v)), key = v => typeof v === "object" ? v.en : v;
  const at = path => path.split(".").reduce((o, k) => o?.[k], C);
  const shape = n => `<svg viewBox="${S[n].box}" aria-hidden="true"><path fill-rule="evenodd" d="${S[n].d}"/></svg>`;
  const arrow = '<span class="go" aria-hidden="true"><svg viewBox="0 0 18 18"><path d="M4 14 14 4M6 4h8v8"/></svg></span>';
  const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "";
  const link = (u, inner, attr = "") => u ? `<a${attr} href="${esc(u)}"${ext(u)}>${inner}</a>` : `<div${attr}>${inner}</div>`;
  const social = icon => C.social.map(s => {
    const inner = (icon ? shape(s.id) : "") + esc(s.name);
    return s.url ? `<a href="${esc(s.url)}"${ext(s.url)}>${inner}</a>` : `<button type="button" data-soon>${inner}</button>`;
  }).join("");
  const ART = window.AVENIR_ART, SCENES = window.AVENIR_SCENES;
  let risen = matchMedia("(prefers-reduced-motion: reduce)").matches ? Infinity : 0, fold = 0; // ecosystem: steps that are already up, the one open on a phone

  /* Lists built from content.js */
  const lists = {
    nav: () => C.nav.map(n => `<a href="${esc(n.href)}">${t(n.label)}</a>`).join(""),
    offers: () => C.offers.items.map((o, i) => link(o.href,
      `<div class="tile-copy"><h3>${t(o.title)}</h3><p>${t(o.text)}</p></div>${o.href ? arrow : ""}<canvas data-art="${esc(o.art || ART.names[i % ART.names.length])}" aria-hidden="true"></canvas>`, ' class="tile"')).join(""),
    ecosystem: () => C.ecosystem.items.map((e, i) => `<li style="--i:${Math.min(i, 4)};--n:${C.ecosystem.items.length}" class="${i === fold ? "open" : ""}${i < risen ? "" : " wait"}">${link(e.href,
      `<h3>${t(e.name)}</h3><p>${t(e.text)}</p><canvas data-scene="${esc(e.art || SCENES.names[i % SCENES.names.length])}" aria-hidden="true"></canvas>${e.status === "soon" ? `<span class="tag">${t(C.ui.soon)}</span>` : ""}`)}<button type="button" class="spine" data-fold="${i}" aria-expanded="${i === fold}"><span>${t(e.name)}</span></button></li>`).join(""),
    mission: () => C.mission.paragraphs.map(p => `<p>${t(p)}</p>`).join(""),
    stats: () => C.impact.stats.map(s => `<div><dt>${t(s.label)}</dt><dd>${t(s.value)}</dd></div>`).join(""),
    projects: () => C.projects.items.map(p => `<article class="work"><span class="kind">${t(p.kind)}</span><h4>${t(p.title)}</h4><p>${t(p.text)}</p>${
      p.details ? `<details><summary>${t(C.ui.more)}</summary><p>${t(p.details)}</p></details>` : ""}${
      p.url ? `<a class="act" href="${esc(p.url)}"${ext(p.url)}>${t(p.action || C.ui.more)}</a>` : ""}</article>`).join(""),
    social: () => social(true),
    footnav: () => lists.nav(),
    footeco: () => C.ecosystem.items.map(e => `<a href="${esc(e.href || "#ecosystem")}">${t(e.name)}</a>`).join(""),
    footsocial: () => social(false),
  };

  /* Opportunities: search, filters, saved */
  const dated = i => /^\d{4}-\d\d-\d\d$/.test(i.deadline || "");
  const due = i => dated(i) ? i.deadline : "9", now = new Date(), today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, "0")).join("-");
  // the nearest deadline comes first, past ones disappear, items without a date go last
  const K = C.catalog, items = K.items.filter(i => !dated(i) || i.deadline >= today).sort((a, b) => due(a).localeCompare(due(b)));
  const until = i => dated(i) ? `<time datetime="${i.deadline}">${t(K.until)} ${esc(new Date(i.deadline + "T12:00").toLocaleDateString(lang === "ru" ? "ru-RU" : "en-US", { day: "numeric", month: "long", year: "numeric" }).replace(/\s*г\.$/, ""))}</time>` : t(i.deadline);
  const picks = $$(".pick").map(box => {
    // a drop-down list in the site's own style, with full keyboard control
    const field = box.dataset.pick, btn = $("button", box), ul = $("ul", box);
    let opts = [], cur = 0, typed = "", typedAt = 0;
    const open = () => !ul.hidden;
    const mark = (i, scroll = true) => {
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
      mark(opts.findIndex(o => o[0] === filter[field]));
    };
    const choose = i => { filter[field] = opts[i][0]; show(false); draw(); found(); };
    function draw() {
      const seen = new Map(items.filter(i => i[field]).map(i => [key(i[field]), i[field]]));
      box.hidden = seen.size < 2; // one choice is no choice: the filter waits for a second one
      if (box.hidden || !seen.has(filter[field])) filter[field] = "";
      opts = [["", field === "type" ? K.allTypes : K.allCountries], ...seen];
      btn.innerHTML = `<b>${t(opts.find(o => o[0] === filter[field])[1])}</b>`;
      ul.innerHTML = opts.map(([k, v], i) => `<li role="option" id="o-${field}-${i}" aria-selected="${k === filter[field]}">${t(v)}</li>`).join("");
    }
    btn.addEventListener("click", () => show(!open()));
    btn.addEventListener("blur", () => show(false));
    btn.addEventListener("keyup", e => { if (e.key === " ") e.preventDefault(); });
    btn.addEventListener("keydown", e => {
      const k = e.key, go = { ArrowDown: cur + 1, ArrowUp: cur - 1, Home: 0, End: opts.length - 1 }[k];
      if (go !== undefined) { e.preventDefault(); open() ? mark(go) : show(true); }
      else if (k === "Escape") show(false);
      else if (k === "Enter" || k === " ") { e.preventDefault(); open() ? choose(cur) : show(true); }
      else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        typed = (e.timeStamp - typedAt < 700 ? typed : "") + k.toLowerCase(); typedAt = e.timeStamp;
        const i = opts.findIndex(o => raw(o[1]).toLowerCase().startsWith(typed));
        show(true); if (i >= 0) mark(i);
      }
    });
    const nth = e => [...ul.children].indexOf(e.target.closest("li"));
    ul.addEventListener("mousedown", e => e.preventDefault()); // keeps the focus on the button
    ul.addEventListener("mousemove", e => { const i = nth(e); if (i >= 0 && i !== cur) mark(i, false); });
    ul.addEventListener("click", e => { const i = nth(e); if (i >= 0) choose(i); });
    document.addEventListener("pointerdown", e => { if (!box.contains(e.target)) show(false); });
    return { box, draw };
  });
  function filtersUI() {
    $("#f-q").placeholder = raw(K.search); $("#f-q").setAttribute("aria-label", raw(K.search)); $("#f-q").value = filter.q;
    for (const p of picks) p.draw();
    picks[0].box.parentElement.hidden = picks.every(p => p.box.hidden);
    $("#f-saved").setAttribute("aria-pressed", filter.saved);
  }
  function found() {
    const words = filter.q.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = items.filter(i => {
      const hay = [i.title, i.type, i.country, i.info].flatMap(v => v && typeof v === "object" ? [v.ru, v.en] : [v]).join(" ").toLowerCase();
      return words.every(w => hay.includes(w)) && (!filter.type || key(i.type) === filter.type) && (!filter.country || key(i.country) === filter.country) && (!filter.saved || saved.has(i.id));
    });
    $("#shown").textContent = `${raw(K.shown)}: ${hits.length}`;
    $("#found").innerHTML = hits.map(i => `<li class="item"><h3>${i.url ? `<a href="${esc(i.url)}"${ext(i.url)}>${t(i.title)}</a>` : t(i.title)}</h3><p>${t(i.type)}, ${t(i.country)}</p>${i.deadline ? `<p class="until">${until(i)}</p>` : ""}<p>${t(i.info)}</p>
      <button type="button" class="save" data-save="${esc(i.id)}" aria-pressed="${saved.has(i.id)}">${t(saved.has(i.id) ? K.saved : K.save)}</button></li>`).join("") || `<li class="none">${t(items.length ? K.empty : K.over)}</li>`;
  }

  /* Steps for a club or a chapter */
  function steps() {
    const P = C.start.plans.find(p => p.id === plan) || C.start.plans[0];
    $("#plans").innerHTML = C.start.plans.map(p => `<button type="button" data-plan="${esc(p.id)}" aria-pressed="${p.id === P.id}">${t(p.name)}</button>`).join("");
    $("#steps").innerHTML = P.steps.map((s, i) => `<li><button type="button" data-step="${esc(P.id)}-${i}" aria-pressed="${done.has(P.id + "-" + i)}"><i aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m3 8.5 3.5 3.5L13 5"/></svg></i>${t(s)}</button></li>`).join("");
    $("#done").textContent = `${raw(C.start.done)} ${P.steps.filter((_, i) => done.has(P.id + "-" + i)).length} ${raw(C.start.of)} ${P.steps.length}.`;
  }

  /* Cities on the globe */
  const G = C.chapters;
  let map = null;
  function cities() {
    $("#cities").innerHTML = G.cities.map(c => `<button type="button" data-city="${esc(c.id)}" aria-pressed="${lit.includes(c.id)}">${t(c.name)}</button>`).join("");
    const c = G.cities.find(x => x.id === lit.at(-1));
    $("#city").innerHTML = c ? `<b>${t(c.name)}:</b> ${t(c.active ? G.active : G.open)} ${t(G.count)}: ${lit.length} ${t(G.of)} ${G.cities.length}. ${t(G.idle)}` : t(G.idle);
    $("#map").setAttribute("aria-label", raw(G.globe));
    map?.wake();
  }
  function light(id, off = true) {
    const c = G.cities.find(x => x.id === id), i = lit.indexOf(id); if (!c) return;
    if (i >= 0) lit.splice(i, 1);
    if (i < 0 || !off) { lit.push(id); map?.goTo(c.lat - 8, c.lon); }
    cities();
  }
  function drawCities(now) {
    const cv = $("#map-top"), { W, H, r } = map.size, d = Math.min(2, devicePixelRatio || 1), x = cv.getContext("2d");
    if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H);
    const of = id => G.cities.find(c => c.id === id), rad = Math.PI / 180;
    const vec = c => [Math.cos(c.lat * rad) * Math.cos(c.lon * rad), Math.cos(c.lat * rad) * Math.sin(c.lon * rad), Math.sin(c.lat * rad)];
    x.lineWidth = 2; x.lineCap = "round"; x.strokeStyle = "#ff2e93";
    for (let i = 1; i < lit.length; i++) {
      const a = vec(of(lit[i - 1])), b = vec(of(lit[i])), w = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), n = 48;
      if (w < .01) continue;
      let pen = false; x.beginPath();
      for (let k = 0; k <= n; k++) {
        const f = k / n, p = Math.sin((1 - f) * w) / Math.sin(w), q = Math.sin(f * w) / Math.sin(w), v = a.map((m, j) => m * p + b[j] * q), up = 1 + Math.sin(f * Math.PI) * w * .24;
        const s = map.project(Math.asin(Math.max(-1, Math.min(1, v[2]))) / rad, Math.atan2(v[1], v[0]) / rad, up);
        if (s.z < 0) { pen = false; continue; }
        pen ? x.lineTo(s.x, s.y) : x.moveTo(s.x, s.y); pen = true;
      }
      x.stroke();
    }
    x.font = "600 15px Geist, system-ui, sans-serif"; x.textBaseline = "middle";
    // the latest city goes last, so its name is never covered by another dot
    for (const c of [...G.cities].sort((a, b) => (a.id === lit.at(-1)) - (b.id === lit.at(-1)))) {
      const s = map.project(c.lat, c.lon); if (s.z < .04) continue;
      const on = lit.includes(c.id), top = c.id === lit.at(-1);
      x.fillStyle = on ? "#ff2e93" : "#fff"; x.beginPath(); x.arc(s.x, s.y, on ? 6.5 : 4, 0, 7); x.fill();
      if (on) {
        const k = still.matches ? .5 : (now / 1800) % 1;
        x.globalAlpha = top ? 1 - k : .5; x.beginPath(); x.arc(s.x, s.y, top ? 8 + k * 26 : 12, 0, 7); x.stroke(); x.globalAlpha = 1;
      }
      if (top) {
        const name = raw(c.name), w = x.measureText(name).width + 24, left = s.x + 20 + w > W ? s.x - 20 - w : s.x + 20;
        x.fillStyle = "#fff"; x.beginPath(); x.roundRect(left, s.y - 17, w, 34, 17); x.fill(); x.fillStyle = "#08080a"; x.fillText(name, left + 12, s.y + 1);
      }
    }
  }

  /* Render everything in the current language */
  const litWords = [];
  function render() {
    document.documentElement.lang = lang;
    document.title = raw(C.meta.title);
    $('meta[name="description"]').content = raw(C.meta.description);
    for (const e of $$("[data-t]")) e.textContent = raw(at(e.dataset.t));
    for (const e of $$("[data-lines]")) e.innerHTML = raw(at(e.dataset.lines)).split("\n").map(l => `<span>${esc(l)} </span>`).join("");
    for (const e of $$("[data-list]")) e.innerHTML = lists[e.dataset.list]();
    for (const e of $$("[data-lit]")) {
      let pink = false;
      e.innerHTML = raw(at(e.dataset.lit)).split(/(\*)/).map(part => {
        if (part === "*") { pink = !pink; return ""; }
        return part.split(/(\s+)/).map(w => w.trim() ? `<span${pink ? ' class="key"' : ""}>${esc(w)}</span>` : w).join("");
      }).join("");
    }
    litWords.splice(0, litWords.length, ...$$(".lit span"));
    for (const b of $$("[data-lang]")) b.setAttribute("aria-pressed", b.dataset.lang === lang);
    $(".burger").setAttribute("aria-label", raw(C.ui.menu));
    filtersUI(); found(); steps(); cities();
    ART.scan(); SCENES.scan(); scrolled();
  }

  /* Scroll: header, progress, current section, lit words, ecosystem steps */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  function scrolled() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    $(".progress").style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    $(".nav").classList.toggle("on", y > 12);
    let now = "";
    for (const id of ["top", "opportunities", "catalog", "ecosystem", "chapters", "clubs", "about", "impact", "projects", "join"]) if (document.getElementById(id).getBoundingClientRect().top < innerHeight * .4) now = id;
    if (now === "catalog") now = "opportunities";
    for (const a of $$("#menu a")) a.getAttribute("href") === "#" + now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    const box = $(".lit").getBoundingClientRect(), k = still.matches ? 1 : (innerHeight * .86 - box.top) / (innerHeight * .34 + box.height * .5);
    litWords.forEach((w, i) => w.classList.toggle("on", k >= (i + 1) / litWords.length));
    // the ecosystem steps rise one after another once the staircase is on the screen
    const waiting = $$(".stairs .wait");
    if (waiting.length) {
      if ($(".stairs").getBoundingClientRect().top < innerHeight * .62) for (const li of waiting) { li.classList.replace("wait", "rise"); risen++; }
    }
  }

  /* Events */
  const menu = open => { document.documentElement.classList.toggle("menu-open", open); $(".burger").setAttribute("aria-expanded", open); };
  const toggle = (set, id, name) => { set.has(id) ? set.delete(id) : set.add(id); store.set(name, [...set]); };
  const refocus = q => $(q)?.focus({ preventScroll: true });
  let toastTimer;
  document.addEventListener("click", e => {
    const b = e.target.closest("button, a"); if (!b) return;
    const d = b.dataset;
    if (d.lang) { lang = d.lang; store.set("lang", lang); render(); }
    if (d.save) { toggle(saved, d.save, "saved"); found(); refocus(`[data-save="${CSS.escape(d.save)}"]`); }
    if (d.plan) { plan = d.plan; steps(); refocus(`[data-plan="${CSS.escape(plan)}"]`); }
    if (d.step) { toggle(done, d.step, "steps"); steps(); refocus(`[data-step="${CSS.escape(d.step)}"]`); }
    if (d.fold) { fold = +d.fold; $$(".stairs li").forEach((li, i) => { li.classList.toggle("open", i === fold); $(".spine", li).setAttribute("aria-expanded", i === fold); }); }
    if (d.city) { light(d.city); refocus(`[data-city="${CSS.escape(d.city)}"]`); }
    if (b.id === "f-saved") { filter.saved = !filter.saved; filtersUI(); found(); }
    if (b.id === "f-reset") { filter = { q: "", type: "", country: "", saved: false }; filtersUI(); found(); }
    if (b.closest("#menu") || b.closest(".brand")) menu(false);
    if ("soon" in d) {
      const n = $(".toast"); n.textContent = raw(C.ui.linkSoon); n.classList.add("on");
      clearTimeout(toastTimer); toastTimer = setTimeout(() => n.classList.remove("on"), 2600);
    }
  });
  $("#filters").addEventListener("submit", e => e.preventDefault());
  $("#filters").addEventListener("input", () => { filter.q = $("#f-q").value; found(); });
  $(".burger").addEventListener("click", () => menu($(".burger").getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
  matchMedia("(min-width: 981px)").addEventListener("change", () => menu(false));
  addEventListener("scroll", scrolled, { passive: true });
  addEventListener("resize", scrolled);

  for (const e of $$("[data-shape]")) e.innerHTML = shape(e.dataset.shape);
  $("#year").textContent = new Date().getFullYear();
  render();

  /* The two globes. Without WebGL the page still works, only the picture is missing. */
  try {
    window.AVENIR_GLOBE($("#earth"), {
      lat: 14, lon: 42, spin: 1.6, flare: 1,
      place(W, H) { const c = $(".hero-copy"), r = Math.min(960, W * .42 + 210); return { x: W / 2, y: c.offsetTop + c.offsetHeight + Math.min(70, W * .05 + 34) + r, r }; },
    });
    map = window.AVENIR_GLOBE($("#map"), {
      lat: 24, lon: 34, spin: 2.4, flare: .4, gain: 1.35, drag: true, grip: $(".globe"),
      place(W, H) { return { x: W / 2, y: H / 2, r: Math.min(W, H) * .455 }; },
      after: now => map && drawCities(now),
      tap(px, py) {
        let best = null, near = 30;
        for (const c of G.cities) { const s = map.project(c.lat, c.lon), d = Math.hypot(s.x - px, s.y - py); if (s.z > 0 && d < near) { near = d; best = c.id; } }
        if (best) light(best);
      },
    });
    map?.wake();
  } catch (err) { console.warn("Globe is unavailable:", err); }

  /* Keep filters and cities when a new version of the page loads */
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ filter, plan, lit: [...lit] }));
  const restore = s => {
    if (!s) return;
    if (s.filter) filter = { ...filter, ...s.filter };
    if (C.start.plans.some(p => p.id === s.plan)) plan = s.plan;
    if (Array.isArray(s.lit)) lit.splice(0, lit.length, ...s.lit.filter(id => G.cities.some(c => c.id === id)));
    filtersUI(); found(); steps(); cities();
  };
  hot?.ready ? hot.ready(restore) : restore(hot?.data);
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
