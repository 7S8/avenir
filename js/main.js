/* Fills every page from content.js, switches language, runs the interactive parts. The catalogue is in space.js. */
{
  const C = window.AVENIR, S = window.AVENIR_SHAPES, CLOUD = window.AVENIR_CLOUD;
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
  const arrow = '<span class="go" aria-hidden="true"><svg viewBox="0 0 18 18"><path d="M4 14 14 4M6 4h8v8"/></svg></span>';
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
  const icon = n => `<svg class="icon" viewBox="0 0 56 40" aria-hidden="true">${ICONS[n] || ICONS.discover}</svg>`;
  const sign = n => `<svg class="sign" viewBox="0 0 110 104" aria-hidden="true">${SIGNS[n] || SIGNS.access}</svg>`;
  const tiles = items => items.map(o => link(o.href, `${icon(o.icon)}<h3>${t(o.title)}</h3><p>${t(o.text)}</p>${o.href ? arrow : ""}`, ' class="tile"')).join("");
  const state = (status, cls = "tag") => `<span class="${cls}${status === "soon" ? "" : " live"}">${t(status === "soon" ? C.ui.soon : C.ui.live)}</span>`;
  const tag = status => status ? " " + state(status) : "";
  const cards = items => items.map((o, i) => `<article class="value"><i aria-hidden="true">0${i + 1}</i>${sign(o.sign)}<h3>${t(o.title)}</h3><p>${t(o.text)}</p></article>`).join("");
  // line icons, all drawn from the peak of the logo
  const ICONS = {
    discover: '<path d="M0 39 15 12M29 12 44 39H56"/><circle class="hot" cx="22" cy="8" r="7"/>',
    learn: '<path d="M2 9 28 19 54 9V31L28 40 2 31Z"/><path class="hot" d="M28 19V40"/>',
    connect: '<path d="M0 39 14 14 28 39 42 14 56 39"/><path class="hot" d="M14 14H42"/>',
    create: '<path d="M0 39 19 5 38 39Z"/><path class="hot" d="M47 4V20M39 12H55"/>',
    showcase: '<path d="M2 2H54V39H2Z"/><path class="hot" d="M9 32 22 12 31 26 36 19 45 32"/>',
    grow: '<path d="M0 39 12 21M34 21 46 39"/><path class="hot" d="M12 21 23 4 34 21 28 17 23 22 18 17Z"/>',
    place: '<path d="M12 21 23 39 34 21"/><circle class="hot" cx="23" cy="13" r="5"/><path d="M12 21A13.5 13.5 0 1 1 34 21"/>',
  };
  // One silver line runs through a row of cards and draws a different sign in each. It rests at y = 60.
  const SIGNS = {
    space: '<path d="M-3000 60H0L28.6 11.6M39.4 11.6 68 60H3000"/><circle class="hot" cx="34" cy="2.5" r="10.5"/><circle class="dot" cx="34" cy="2.5" r="3"/>',
    pulse: '<path d="M-3000 60H8L15 48 22 60H33M71 60H82L88 51 94 60H3000"/><path class="hot" d="M33 60 47 0 62 92 71 60"/>',
    place: '<path d="M-3000 60H34L14 24A23 23 0 1 1 54 24L34 60H3000"/><circle class="hot" cx="34" cy="12.6" r="8"/><circle class="dot" cx="34" cy="12.6" r="3"/>',
    vision: '<path d="M-3000 60H0L52 22 104 60 52 98 0 60M104 60H3000"/><circle class="hot" cx="52" cy="60" r="14"/><circle class="dot" cx="52" cy="60" r="4"/>',
    access: '<path d="M-3000 60H0L34 0 68 60H3000"/><path class="hot" d="M21 60 34 37 47 60"/>',
    connection: '<path d="M-3000 60H0L29 8 45 37 61 8 90 60H3000"/><path class="hot" d="M32 60 45 37 58 60"/>',
    impact: '<path d="M-3000 60H0L8 46 16 60 30 35 44 60H3000"/><path class="hot" d="M44 60 71 12 98 60"/>',
  };
  const day = s => { const [y, m, d] = s.split("-"); return new Date(y, m - 1, d); };
  const dated = x => /^\d{4}-\d\d-\d\d$/.test(x.deadline); // a deadline can also be a text, such as "All year"
  const openNow = () => { const n = new Date(), today = new Date(n.getFullYear(), n.getMonth(), n.getDate()); return C.catalog.items.filter(x => !dated(x) || day(x.deadline) >= today); };
  const rows = items => items.map(p => `<li class="item"><h3>${p.href ? link(p.href, t(p.title || p.name)) : t(p.title || p.name)}${tag(p.status)}</h3><p>${t(p.text)}</p></li>`).join("");

  /* Lists built from content.js */
  const lists = {
    footnav: () => C.nav.map(n => link(n.href, t(n.label))).join("") + link(write(), t(C.footer.contact)),
    // Sign in and Join, or My profile for a person who is signed in
    doors: () => !CLOUD.open ? `<button type="button" class="signin" data-soon="accountSoon">${t(C.ui.signin)}</button>` + link("#join", t(C.ui.join), ' class="pill small"')
      : CLOUD.signedIn() ? link("account.html", t(C.ui.me), ' class="pill small"')
      : link("account.html#in", t(C.ui.signin), ' class="signin"') + link("account.html#join", t(C.ui.join), ' class="pill small"'),
    // on a phone the menu also holds these buttons, because they do not fit in the header
    nav: () => C.nav.map(n => link(n.href, t(n.label), ` data-nav="${esc(n.id)}"`)).join("") + lists.doors().replace(/class="[^"]*"/g, 'class="extra"'),
    values: () => cards(C.about.values.items),
    gains: () => C.gains.items.map(o => link(o.href, `${icon(o.icon)}<h3>${t(o.title)}</h3><p>${t(o.text)}</p><span class="state${o.status === "soon" ? "" : " live"}">${esc(raw(o.where))}: ${t(o.state || (o.status === "soon" ? C.ui.soon : C.ui.live)).toLowerCase()}</span>`, ' class="gain"')).join(""),
    soonest: () => {
      const f = new Intl.DateTimeFormat(lang === "ru" ? "ru-RU" : "en-US", { day: "numeric", month: "long" });
      return openNow().filter(dated).sort((a, b) => day(a.deadline) - day(b.deadline)).slice(0, 4).map(x => `<li><time datetime="${esc(x.deadline)}">${esc(f.format(day(x.deadline)))}</time><b>${t(x.title)}</b><span>${t(x.type)}, ${t(x.country)}</span></li>`).join("");
    },
    duo: () => C.chaptersPage.items.map(o => `<li><b>${t(o.title)}</b><p>${t(o.text)}</p></li>`).join(""),
    products: () => C.products.items.map(e => `<article class="product">${state(e.status)}${sign(e.sign)}<h3>AVENIR ${t(e.name)}</h3><b>${t(e.lead)}</b><p>${t(e.text)}</p>
      <div><ul>${(e.features || []).map(f => `<li>${t(f)}</li>`).join("")}</ul>${e.later ? `<p class="later">${t(C.ui.soon)}: ${t(e.later)}</p>` : ""}</div>
      ${link(e.href, t(e.cta || C.ui.more), ` class="pill${e.status === "soon" ? " ghost" : ""}"`)}</article>`).join(""),
    mission: () => C.mission.paragraphs.map(p => `<p>${t(p)}</p>`).join(""),
    stats: () => [...C.impact.stats, ...(openNow().length ? [{ value: openNow().length, label: C.impact.open }] : [])].map(s => `<div><dt>${t(s.label)}</dt><dd>${t(s.value)}</dd></div>`).join(""),
    projects: () => C.projects.items.map(p => `<article class="work"><span class="kind">${t(p.kind)}</span><h3>${t(p.title)}</h3><p>${t(p.text)}</p>${
      p.details ? `<details><summary>${t(C.ui.more)}</summary><p>${t(p.details)}</p></details>` : ""}${
      p.url ? `<a class="act" href="${esc(to(p.url))}"${ext(p.url)}>${t(p.action || C.ui.more)}</a>` : ""}</article>`).join(""),
    partners: () => rows(C.partners.items),
    social: () => {
      const pill = (u, inner, more = "") => link(u, inner, ` class="pill${more}"`);
      return pill(!CLOUD.open ? write() : CLOUD.signedIn() ? "account.html" : "account.html#join", t(CLOUD.signedIn() ? C.ui.me : C.ui.join)) + pill("space.html", t(C.join.platform), " ghost")
        + networks.map(s => pill(s.url, shape(s.id) + esc(s.name), " ghost")).join("");
    },
    footproducts: () => C.products.items.map(e => link(e.href || "#products", t(e.name))).join("") + C.chaptersPage.items.map(o => link("chapters.html#" + o.id, t(o.title))).join(""),
    follow: () => `<h2>${t(networks.length ? C.footer.follow : C.footer.contact)}</h2><div>${
      social() || link(write(), t(C.ui.write)) + link(write("partner"), t(C.partnersPage.cta)) + link(write("chapter"), t(C.chaptersPage.leader))}</div>`,
    papers: () => ["privacy", "terms", "guidelines"].map(k => link(k + ".html", t(C[k].title))).join(""),
    mail: () => C.contact.email ? link(mail, esc(C.contact.email), ' class="mail"') : "",
    privacy: () => paper(C.privacy),
    terms: () => paper(C.terms),
    guidelines: () => paper(C.guidelines),

    /* About */
    story: () => C.about.story.paragraphs.map(p => `<p>${t(p)}</p>`).join(""),
    goals: () => rows(C.about.goals.items),
    aboutvalues: () => cards(C.about.values.items),
    approach: () => rows([...C.products.items.map(p => ({ ...p, status: p.status || "live" })), ...C.about.approach.more]),
    team: () => C.about.people.length
      ? C.about.people.map(p => `<li class="item person">${p.photo ? `<img src="${esc(p.photo)}" alt="" width="88" height="88" loading="lazy">` : ""}<h3>${t(p.name)}</h3><p>${t(p.role)}</p></li>`).join("")
      : rows(C.about.team.roles),

    /* PULSE and VISION */
    plan: () => rows(C[page].items),
    now: () => tiles(C[page].tiles),

    /* Chapters and partners */
    kinds: () => C.chaptersPage.items.map(o => `<article class="product" id="${esc(o.id)}">${sign(o.sign)}<h3>${t(o.title)}</h3><b>${t(o.where)}</b><p>${t(o.goal)}</p>
      <div><h4>${t(C.chaptersPage.can)}</h4><ul>${o.list.map(x => `<li>${t(x)}</li>`).join("")}</ul></div><p class="later">${t(o.note)}</p></article>`).join(""),
    perks: () => rows(C.chaptersPage.gain.items),
    asks: () => rows(C.write.apply.asks.map(a => ({ title: a.name, text: a.hint }))),
    active: () => { // only cities where a chapter really works
      return CITIES.length ? `<h2>${t(C.chaptersPage.active)}</h2><ul class="rows">${CITIES.map(c => `<li class="item"><h3>${t(c.name)}</h3></li>`).join("")}</ul>` : "";
    },
    ways: () => rows(C.partnersPage.items),
    past: () => { const p = C.projects.items[0]; return `<h3>${t(p.title)}</h3><p>${t(p.details)}</p>`; },
  };

  /* Steps for a club or a chapter */
  function steps() {
    if (!$("#steps")) return;
    const P = C.start.plans.find(p => p.id === plan) || C.start.plans[0];
    $("#plans").innerHTML = C.start.plans.map(p => `<button type="button" data-plan="${esc(p.id)}" aria-pressed="${p.id === P.id}">${t(p.name)}</button>`).join("");
    $("#steps").innerHTML = P.steps.map((s, i) => `<li><button type="button" data-step="${esc(P.id)}-${i}" aria-pressed="${done.has(P.id + "-" + i)}"><i aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m3 8.5 3.5 3.5L13 5"/></svg></i>${t(s)}</button></li>`).join("");
    $("[data-write=plan]").href = write(P.id);
    $("#done").textContent = `${raw(C.start.done)} ${P.steps.filter((_, i) => done.has(P.id + "-" + i)).length} ${raw(C.start.of)} ${P.steps.length}.`;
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
  const litWords = [], parts = [];
  function render() {
    document.documentElement.lang = lang;
    document.title = raw(C.meta[page].title);
    $('meta[name="description"]').content = raw(C.meta[page].description);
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
    for (const e of $$("[data-sign]")) e.innerHTML = sign(e.dataset.sign);
    for (const b of $$("[data-lang]")) b.setAttribute("aria-pressed", b.dataset.lang === lang);
    $(".burger").setAttribute("aria-label", raw(C.ui.menu));
    for (const e of $$("[data-join]")) {
      e.textContent = raw(CLOUD.signedIn() ? C.ui.me : C.ui.join);
      e.setAttribute("href", !CLOUD.open ? to("#join") : CLOUD.signedIn() ? "account.html" : "account.html#join");
    }
    const invite = CLOUD.open ? networks.length ? C.join.open : C.account.join.text : networks.length ? C.join.text : C.join.quiet;
    for (const e of $$('[data-t="join.text"]')) e.textContent = raw(invite);
    if (CLOUD.signedIn()) for (const e of $$('[data-t="catalog.privacy"]')) e.textContent = raw(C.account.synced);
    for (const e of $$("[data-write]")) e.setAttribute("href", write(e.dataset.write));
    steps(); cities();
    for (const f of parts) f();
    scrolled();
  }

  /* Scroll: header, progress, current section, lit words */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  function scrolled() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    $(".progress").style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    $(".nav").classList.toggle("on", y > 12);
    let now = { space: "products", pulse: "products", vision: "products", about: "about", chapters: "chapters", partners: "partnerships" }[page] || "";
    if (page === "home")
    for (const id of ["top", "products", "about", "values", "gains", "projects", "chapters", "clubs", "impact", "partnerships", "join"]) if (document.getElementById(id)?.getBoundingClientRect().top < innerHeight * .4) now = id;
    now = { values: "about", gains: "about", clubs: "chapters" }[now] ?? now;
    for (const a of $$("#menu a")) a.dataset.nav === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    if (!litWords.length) return;
    const box = $(".lit").getBoundingClientRect(), k = still.matches ? 1 : (innerHeight * .86 - box.top) / (innerHeight * .34 + box.height * .5);
    litWords.forEach((w, i) => w.classList.toggle("on", k >= (i + 1) / litWords.length));
  }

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
  $(".burger").addEventListener("click", () => menu($(".burger").getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
  matchMedia("(min-width: 1121px)").addEventListener("change", () => menu(false));
  addEventListener("scroll", scrolled, { passive: true });
  addEventListener("resize", scrolled);

  for (const e of $$("[data-shape]")) e.innerHTML = shape(e.dataset.shape);
  $("#year").textContent = new Date().getFullYear();
  render();
  // for space.js, account.js and profile.js: helpers, and a way to redraw when the language changes
  window.AVENIR_PAGE = { $, $$, C, mail, store, raw, t, esc, key, ext, list, toggle, toast, refocus, render, onRender(f) { parts.push(f); f(); } };

  /* The two globes. Without WebGL the page still works, only the picture is missing. */
  if (page === "home") try {
    window.AVENIR_GLOBE($("#earth"), {
      lat: 14, lon: 42, spin: 1.6, flare: 1,
      place(W, H) { // on a wide screen beside the headline, on a narrow one below the buttons
        if (W > 1080) { const r = Math.min(W * .35, H * .64); return { x: W / 2 + Math.min(1240, W * .9) * .33, y: H * .25 + r, r }; }
        const c = $(".hero-copy"), r = Math.min(960, W * .42 + 210); return { x: W / 2, y: c.offsetTop + c.offsetHeight + Math.min(70, W * .05 + 34) + r, r };
      },
    });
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
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
