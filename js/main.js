/* Fills every page from content.js, switches language, runs the interactive parts. Opportunities are in catalog.js. */
{
  const C = window.AVENIR, S = window.AVENIR_SHAPES, I = window.AVENIR_ICONS, CLOUD = window.AVENIR_CLOUD;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("avenir-" + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("avenir-" + k, JSON.stringify(v)); } catch {} },
  };

  /* State */
  const page = document.body.dataset.page, linked = new URLSearchParams(location.search).get("lang"), asked = linked || store.get("lang");
  let lang = ["ru", "en"].includes(asked) ? asked : "en"; // English is the main language, the choice is remembered
  if (linked === lang) store.set("lang", lang);
  const list = (k, d = []) => { const v = store.get(k, d); return Array.isArray(v) ? v : d; };
  const done = new Set(list("steps"));
  let plan = C.start.plans[0].id;
  const G = C.chapters, CITIES = G.cities.filter(c => c.active); // only cities where a chapter really works
  const lit = CITIES.map(c => c.id);

  /* Text helpers */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const raw = v => v == null ? "" : typeof v === "object" ? v[lang] ?? v.en ?? v.ru ?? "" : v;
  const t = v => esc(raw(v)), key = v => typeof v === "object" ? v.en : v;
  const at = path => path.split(".").reduce((o, k) => o?.[k], C);
  const shape = n => `<svg viewBox="${S[n].box}" aria-hidden="true"><path fill-rule="evenodd" d="${S[n].d}"/></svg>`;
  const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n] || I.up}</svg>`;
  // a title: \n starts a new line, *stars* mark the soft pink words
  const rich = v => esc(raw(v)).replace(/\*([^*]+)\*/g, "<em>$1</em>").split("\n").map(l => `<span class="ln">${l}</span>`).join(" ");
  // "#about" on another page leads to that section of the home page
  const to = u => u?.startsWith("#") && !document.getElementById(u.slice(1)) ? "index.html" + u : u;
  const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "";
  const link = (u, inner, attr = "") => u ? `<a${attr} href="${esc(to(u))}"${ext(u)}>${inner}</a>` : `<div${attr}>${inner}</div>`;
  // only networks that have an address are shown
  const networks = C.social.filter(s => /^https?:/.test(s.url));
  const social = () => networks.map(s => link(s.url, esc(s.name))).join("");
  const write = topic => "contact.html" + (topic ? "?topic=" + topic : "");

  const mail = "mailto:" + C.contact.email;
  const paper = p => p.parts.filter(s => !s.when || (s.when === "open") === CLOUD.open).map(s => `<section><h2>${t(s.title)}</h2><p>${t(s.text)}${s.mail ? ` <a href="${mail}">${esc(C.contact.email)}</a>` : ""}</p></section>`).join("");

  /* Pieces that several pages share */
  const btn = (u, label, i = "up", cls = "") => link(u, `<span>${t(label)}</span>${icon(i)}`, ` class="btn${cls && " " + cls}"`);
  const state = status => `<span class="status${status === "soon" ? "" : " live"}">${t(status === "soon" ? C.ui.soon : C.ui.live)}</span>`;
  const numbered = items => items.map((o, i) => `<li class="card"><i class="no" aria-hidden="true">0${i + 1}</i><h3>${t(o.title)}</h3><p>${t(o.text)}</p></li>`).join("");
  const tiles = items => items.map(o => link(o.href, `<span class="card-top">${icon(o.icon)}${o.href ? icon("up") : ""}</span><h3>${t(o.title)}</h3><p>${t(o.text)}</p>${
    o.where ? `<span class="status${o.status === "soon" ? "" : " live"}">${t(o.where)}: ${t(o.state || (o.status === "soon" ? C.ui.soon : C.ui.live)).toLowerCase()}</span>` : ""}`, ' class="card"')).join("");
  const day = s => { const [y, m, d] = s.split("-"); return new Date(y, m - 1, d); };
  const dated = x => /^\d{4}-\d\d-\d\d$/.test(x.deadline); // a deadline can also be a text, such as "All year"
  const openNow = () => { const n = new Date(), today = new Date(n.getFullYear(), n.getMonth(), n.getDate()); return C.catalog.items.filter(x => !dated(x) || day(x.deadline) >= today); };
  const rows = items => items.map(p => `<li class="item"><h3>${p.href ? link(p.href, t(p.title || p.name)) : t(p.title || p.name)}</h3><p>${t(p.text)}</p>${p.status ? state(p.status) : ""}</li>`).join("");

  // while accounts are closed, the texts under `closed` take the place of the usual ones
  if (!CLOUD.open) for (const o of [C.join, ...C.products.items, ...C.about.approach.more]) Object.assign(o, o.closed);

  /* Lists built from content.js */
  const lists = {
    // on a phone the menu also holds the pages marked `more` and the way into an account
    nav: () => [...C.nav.filter(n => n.id !== "partners"), ...C.nav.filter(n => n.id === "partners"),
      ...(CLOUD.open ? [{ id: "account", more: true, href: "account.html" + (CLOUD.signedIn() ? "" : "#in"), label: CLOUD.signedIn() ? C.ui.me : C.ui.both }] : [])]
      .map(n => link(n.href, `<span>${t(n.label)}</span>${icon("up")}`, ` data-nav="${esc(n.id)}"${n.more ? ' class="extra"' : ""}`)).join(""),
    footnav: () => C.nav.filter(n => n.id !== "home").map(n => link(n.href, t(n.label))).join("") + link(write(), t(C.footer.contact)),
    // Log in and Join, or My profile for a person who is signed in
    doors: () => !CLOUD.open ? `<button type="button" class="signin" data-soon="accountSoon">${t(C.ui.signin)}</button>` + btn("index.html#join", C.ui.join, "up", "small")
      : CLOUD.signedIn() ? btn("account.html", C.ui.me, "user", "small ghost")
      : link("account.html#in", t(C.ui.signin), ' class="signin"') + btn("account.html#join", C.ui.join, "up", "small"),

    /* Home */
    framework: () => C.framework.items.map((o, i) => `<li>${link(o.href, `<i class="no" aria-hidden="true">0${i + 1}</i><b>${t(o.title)}</b>${icon(o.icon)}`)}</li>`).join(""),
    words: () => C.hero.words.map(w => `<li>${t(w)}</li>`).join("") + `<li aria-hidden="true">${icon("up")}</li>`,
    ecosystem: () => [...C.products.items, { name: "Chapters", icon: "earth", href: "chapters.html", label: C.chaptersPage.label, text: C.chaptersPage.card, status: "open" }].map(o =>
      link(o.href, `<span class="card-top">${icon(o.icon)}${icon("up")}</span><span class="label">${t(o.label)}</span><h3><small>AVENIR</small> ${t(o.name)}</h3><p>${t(o.text)}</p>${
        o.status === "open" ? `<span class="status live">${t(C.ui.apply)}</span>` : state(o.status)}<span class="card-end">${t(C.products.explore)} ${t(o.name)}${icon("right")}</span>`, ' class="card world-card"')).join(""),
    duo: () => C.chaptersPage.items.map(o => `<li>${icon(o.icon)}<div><b>AVENIR ${t(o.title)}</b><p>${t(o.text)}</p></div></li>`).join(""),
    stats: () => [...C.impact.stats, ...(openNow().length ? [{ value: openNow().length, label: C.impact.open }] : [])].map(s => `<div><dt>${t(s.label)}</dt><dd>${t(s.value)}</dd></div>`).join(""),
    projects: () => C.projects.items.map(p => `<article class="card work"><span class="kind">${t(p.kind)}</span><h3>${t(p.title)}</h3><p>${t(p.text)}</p>${p.details ? `<p class="fine">${t(p.details)}</p>` : ""}${
      p.url ? `<a class="go" href="${esc(to(p.url))}"${ext(p.url)}><span>${t(p.action || C.ui.more)}</span>${icon("up")}</a>` : ""}</article>`).join(""),
    partners: () => C.partners.items.map(o => link(o.href, `<h3>${t(o.title)}</h3><p>${t(o.text)}</p>`, ' class="card"')).join(""),
    joinus: () => !CLOUD.open ? btn("discover.html", C.join.platform, "right") + btn("chapters.html#apply", C.join.club, "up", "ghost") : btn(CLOUD.signedIn() ? "account.html" : "account.html#join", CLOUD.signedIn() ? C.ui.me : C.join.go) + btn("discover.html", C.join.platform, "right", "ghost"),

    social: () => networks.map(s => link(s.url, shape(s.id) + esc(s.name), ' class="btn ghost"')).join(""),
    papers: () => ["privacy", "terms", "guidelines"].map(k => link(k + ".html", t(C[k].title))).join("") + social() + link(mail, esc(C.contact.email)),
    mail: () => link(mail, esc(C.contact.email), ' class="mail"'),
    privacy: () => paper(C.privacy),
    terms: () => paper(C.terms),
    guidelines: () => paper(C.guidelines),

    /* About */
    story: () => C.about.story.paragraphs.map(p => `<p>${t(p)}</p>`).join(""),
    mission: () => C.mission.paragraphs.slice(1).map(p => `<p>${t(p)}</p>`).join(""),
    goals: () => numbered(C.about.goals.items),
    values: () => numbered(C.about.values.items).replace(/<(\/?)li/g, "<$1article"),
    gains: () => tiles(C.gains.items),
    approach: () => rows([...C.products.items.map(p => ({ ...p, name: "AVENIR " + p.name })), ...C.about.approach.more]),
    team: () => C.about.people.length
      ? C.about.people.map(p => `<li class="item person">${p.photo ? `<img src="${esc(p.photo)}" alt="" width="72" height="72" loading="lazy">` : ""}<h3>${t(p.name)}</h3><p>${t(p.role)}</p></li>`).join("")
      : rows(C.about.team.roles),

    /* Pulse and Vision */
    plan: () => numbered(C[page].items),
    now: () => tiles(C[page].tiles),

    /* Chapters and partners */
    kinds: () => C.chaptersPage.items.map(o => `<article class="card kind-card" id="${esc(o.id)}">${icon(o.icon)}<h2>${t(o.title)}</h2><p class="where">${t(o.where)}</p><p>${t(o.goal)}</p>
      <h3>${t(C.chaptersPage.can)}</h3><ul>${o.list.map(x => `<li>${t(x)}</li>`).join("")}</ul><p class="fine">${t(o.note)}</p></article>`).join(""),
    perks: () => numbered(C.chaptersPage.gain.items),
    // only cities where a chapter really works
    active: () => CITIES.length ? `<p class="notice">${t(C.chaptersPage.active)}: ${CITIES.map(c => t(c.name)).join(", ")}</p>` : `<p class="notice">${t(C.chaptersPage.quiet)}</p>`,
    ways: () => numbered(C.partnersPage.items),
    past: () => { const p = C.projects.items[0]; return `<h3>${t(p.title)}</h3><p>${t(p.details)}</p>`; },
  };

  /* Steps for a club or a chapter */
  function steps() {
    if (!$("#steps")) return;
    const P = C.start.plans.find(p => p.id === plan) || C.start.plans[0];
    $("#plans").innerHTML = C.start.plans.map(p => `<button type="button" data-plan="${esc(p.id)}" aria-pressed="${p.id === P.id}">${t(p.name)}</button>`).join("");
    $("#steps").innerHTML = P.steps.map((s, i) => `<li><button type="button" data-step="${esc(P.id)}-${i}" aria-pressed="${done.has(P.id + "-" + i)}"><i class="no" aria-hidden="true">0${i + 1}</i><span>${t(s)}</span>${icon("check")}</button></li>`).join("");
    $("#done").textContent = `${raw(C.start.done)} ${P.steps.filter((_, i) => done.has(P.id + "-" + i)).length} ${raw(C.start.of)} ${P.steps.length}`;
  }

  /* Cities on the globe */
  let map = null;
  function cities() {
    if (!$("#cities")) return;
    $("#cities").innerHTML = CITIES.map(c => `<button type="button" data-city="${esc(c.id)}" aria-pressed="${lit.includes(c.id)}">${t(c.name)}</button>`).join("");
    const c = CITIES.find(x => x.id === lit.at(-1));
    $("#city").innerHTML = c ? `<b>${t(c.name)}:</b> ${t(G.active)}` : "";
    $("#map").setAttribute("aria-label", raw(G.globe));
    map?.wake();
  }
  function light(id, off = true) {
    const c = CITIES.find(x => x.id === id), i = lit.indexOf(id); if (!c) return;
    if (i >= 0) lit.splice(i, 1);
    if (i < 0 || !off) { lit.push(id); map?.goTo(c.lat - 8, c.lon); }
    cities();
  }
  function drawCities(now) {
    const cv = $("#map-top"), { W, H, r } = map.size, d = Math.min(2, devicePixelRatio || 1), x = cv.getContext("2d");
    if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H);
    const of = id => CITIES.find(c => c.id === id), rad = Math.PI / 180;
    const vec = c => [Math.cos(c.lat * rad) * Math.cos(c.lon * rad), Math.cos(c.lat * rad) * Math.sin(c.lon * rad), Math.sin(c.lat * rad)];
    x.lineWidth = 2; x.lineCap = "round"; x.strokeStyle = "#F42D83";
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
    x.font = "600 15px Inter, system-ui, sans-serif"; x.textBaseline = "middle";
    // the latest city goes last, so its name is never covered by another dot
    for (const c of [...CITIES].sort((a, b) => (a.id === lit.at(-1)) - (b.id === lit.at(-1)))) {
      const s = map.project(c.lat, c.lon); if (s.z < .04) continue;
      const on = lit.includes(c.id), top = c.id === lit.at(-1);
      x.fillStyle = on ? "#F42D83" : "#fff"; x.beginPath(); x.arc(s.x, s.y, on ? 6.5 : 4, 0, 7); x.fill();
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
  const parts = [];
  function render() {
    document.documentElement.lang = lang;
    document.title = raw(C.meta[page].title);
    $('meta[name="description"]').content = raw(C.meta[page].description);
    for (const e of $$("[data-t]")) e.textContent = raw(at(e.dataset.t));
    for (const e of $$("[data-rich]")) e.innerHTML = rich(at(e.dataset.rich));
    for (const e of $$("[data-dot]")) e.innerHTML = e.innerHTML.replace(/\.(<\/span>)$/, '<i class="dot">.</i>$1');
    for (const e of $$("[data-label]")) e.setAttribute("aria-label", raw(at(e.dataset.label)));
    for (const e of $$("[data-list]")) e.innerHTML = lists[e.dataset.list]();
    for (const b of $$("[data-lang]")) b.setAttribute("aria-pressed", b.dataset.lang === lang);
    $(".burger").setAttribute("aria-label", raw(C.ui.menu));
    if (CLOUD.signedIn()) for (const e of $$('[data-t="catalog.privacy"]')) e.textContent = raw(C.account.synced);
    for (const e of $$("[data-write]")) e.setAttribute("href", write(e.dataset.write));
    for (const a of $$("#menu a")) a.dataset.nav === page && a.setAttribute("aria-current", "page");
    steps(); cities();
    for (const f of parts) f();
  }
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  /* Events */
  const menu = open => { document.documentElement.classList.toggle("menu-open", open); $(".burger").setAttribute("aria-expanded", open); };
  const toggle = (set, id, name) => { set.has(id) ? set.delete(id) : set.add(id); store.set(name, [...set]); };
  const refocus = q => $(q)?.focus({ preventScroll: true });
  let toastTimer;
  const toast = v => {
    const n = $(".toast"); n.textContent = raw(v); n.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => n.classList.remove("on"), 3200);
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("button, a"); if (!b) return;
    const d = b.dataset;
    if (d.lang) { lang = d.lang; store.set("lang", lang); render(); }
    if (d.plan) { plan = d.plan; steps(); refocus(`[data-plan="${CSS.escape(plan)}"]`); }
    if (d.step) { toggle(done, d.step, "steps"); steps(); refocus(`[data-step="${CSS.escape(d.step)}"]`); }
    if (d.city) { light(d.city); refocus(`[data-city="${CSS.escape(d.city)}"]`); }
    if (b.closest("#menu") || b.closest(".brand")) menu(false);
    // the address is also copied: on many computers no mail app opens from such a link
    if (b.protocol === "mailto:") navigator.clipboard?.writeText(C.contact.email).then(() => toast(C.ui.mailCopied), () => {});
    if (d.soon) toast(C.ui[d.soon]);
  });
  document.addEventListener("pointerdown", e => { if (!e.target.closest(".nav")) menu(false); });
  $(".burger").addEventListener("click", () => menu($(".burger").getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
  matchMedia("(min-width: 1101px)").addEventListener("change", () => menu(false));

  for (const e of $$("[data-shape]")) e.innerHTML = shape(e.dataset.shape);
  for (const e of $$("[data-icon]")) e.outerHTML = icon(e.dataset.icon);
  $("#year").textContent = new Date().getFullYear();
  render();
  // for catalog.js, account.js and profile.js: helpers, and a way to redraw when the language changes
  window.AVENIR_PAGE = { $, $$, C, page, mail, store, raw, t, esc, key, ext, icon, btn, list, toggle, toast, refocus, render, onRender(f) { parts.push(f); f(); } };

  /* The globe. Without WebGL the page still works, only the picture is missing. */
  if (page === "home") try {
    map = window.AVENIR_GLOBE($("#map"), {
      lat: 24, lon: 34, spin: 2.4, flare: .4, gain: 1.35, drag: true, grip: $(".globe"),
      place(W, H) { return { x: W / 2, y: H / 2, r: Math.min(W, H) * .455 }; },
      after: now => map && drawCities(now),
      tap(px, py) {
        let best = null, near = 30;
        for (const c of CITIES) { const s = map.project(c.lat, c.lon), d = Math.hypot(s.x - px, s.y - py); if (s.z > 0 && d < near) { near = d; best = c.id; } }
        if (best) light(best);
      },
    });
    map?.wake();
  } catch (err) { console.warn("Globe is unavailable:", err); }

  /* Keep the plan and the cities when a new version of the page loads */
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ plan, lit: [...lit] }));
  const restore = s => {
    if (!s) return;
    if (C.start.plans.some(p => p.id === s.plan)) plan = s.plan;
    if (Array.isArray(s.lit)) lit.splice(0, lit.length, ...s.lit.filter(id => CITIES.some(c => c.id === id)));
    steps(); cities();
  };
  hot?.ready ? hot.ready(restore) : restore(hot?.data);
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" }); // no long ride from the top when another page led here
}
