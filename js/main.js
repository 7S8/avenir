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
  const lit = [C.chapters.cities[0].id];

  const G = C.chapters;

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
  const social = icon => networks.map(s => link(s.url, (icon ? shape(s.id) : "") + esc(s.name))).join("");
  const write = topic => "contact.html" + (topic ? "?topic=" + topic : "");
  const ART = window.AVENIR_ART, SCENES = window.AVENIR_SCENES;
  let risen = matchMedia("(prefers-reduced-motion: reduce)").matches ? Infinity : 0; // product steps that are already up

  const mail = "mailto:" + C.contact.email;
  const paper = p => p.parts.filter(s => !s.when || (s.when === "open") === CLOUD.open).map(s => `<section><h2>${t(s.title)}</h2><p>${t(s.text)}${s.mail ? ` <a href="${mail}">${esc(C.contact.email)}</a>` : ""}</p></section>`).join("");

  /* Pieces that several pages share */
  const tiles = items => items.map((o, i) => link(o.href,
    `<div class="tile-copy"><h3>${t(o.title)}</h3><p>${t(o.text)}</p></div>${o.href ? arrow : ""}<canvas data-art="${esc(o.art || ART.names[i % ART.names.length])}" aria-hidden="true"></canvas>`, ' class="tile"')).join("");
  const tag = status => status ? ` <span class="tag">${t(status === "soon" ? C.ui.soon : C.ui.live)}</span>` : "";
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
    values: () => tiles(C.values.items),
    products: () => C.products.items.map((e, i, all) => `<li style="--i:${i};--n:${Math.max(2, all.length)}"${i < risen ? "" : ' class="wait"'}>${link(e.href,
      `<h3>${t(e.name)}</h3><p>${t(e.text)}</p><canvas data-scene="${esc(e.art || SCENES.names[i % SCENES.names.length])}" aria-hidden="true"></canvas><span class="tag">${t(e.status === "soon" ? C.ui.soon : C.ui.live)}</span>`)}</li>`).join(""),
    mission: () => C.mission.paragraphs.map(p => `<p>${t(p)}</p>`).join(""),
    stats: () => C.impact.stats.map(s => `<div><dt>${t(s.label)}</dt><dd>${t(s.value)}</dd></div>`).join(""),
    projects: () => C.projects.items.map(p => `<article class="work"><span class="kind">${t(p.kind)}</span><h4>${t(p.title)}</h4><p>${t(p.text)}</p>${
      p.details ? `<details><summary>${t(C.ui.more)}</summary><p>${t(p.details)}</p></details>` : ""}${
      p.url ? `<a class="act" href="${esc(to(p.url))}"${ext(p.url)}>${t(p.action || C.ui.more)}</a>` : ""}</article>`).join(""),
    partners: () => rows(C.partners.items),
    social: () => (CLOUD.open && !CLOUD.signedIn() ? link("account.html#join", t(C.account.join.go)) : "")
      + (social(true) || link(write(), t(C.ui.write)) + link("space.html", t(C.ui.openSpace))),
    footproducts: () => C.products.items.map(e => link(e.href || "#products", t(e.name))).join("") + link("chapters.html", t(C.chaptersPage.items[0].title)) + link("chapters.html#clubs", "AVENIR Clubs"),
    follow: () => `<h3>${t(networks.length ? C.footer.follow : C.footer.contact)}</h3><div>${
      social(false) || link(write(), t(C.ui.write)) + link(write("partner"), t(C.partnersPage.cta)) + link(write("chapter"), t(C.chaptersPage.leader))}</div>`,
    papers: () => ["privacy", "terms", "guidelines"].map(k => link(k + ".html", t(C[k].title))).join(""),
    mail: () => C.contact.email ? link(mail, esc(C.contact.email), ' class="mail"') : "",
    privacy: () => paper(C.privacy),
    terms: () => paper(C.terms),
    guidelines: () => paper(C.guidelines),

    /* About */
    story: () => C.about.story.paragraphs.map(p => `<p>${t(p)}</p>`).join(""),
    goals: () => rows(C.about.goals.items),
    aboutvalues: () => tiles(C.about.values.items),
    approach: () => rows([...C.products.items.map(p => ({ ...p, status: p.status || "live" })), ...C.about.approach.more]),
    team: () => C.about.people.length
      ? C.about.people.map(p => `<li class="item person">${p.photo ? `<img src="${esc(p.photo)}" alt="" width="88" height="88" loading="lazy">` : ""}<h3>${t(p.name)}</h3><p>${t(p.role)}</p></li>`).join("")
      : rows(C.about.team.roles),

    /* PULSE and VISION */
    plan: () => rows(C[page].items),
    now: () => tiles(C[page].tiles),

    /* Chapters and partners */
    kinds: () => tiles(C.chaptersPage.items),
    active: () => { // only cities where a chapter really works
      const works = G.cities.filter(c => c.active);
      return works.length ? `<h2>${t(C.chaptersPage.active)}</h2><ul class="rows">${works.map(c => `<li class="item"><h3>${t(c.name)}</h3></li>`).join("")}</ul>` : "";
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
    ART?.scan(); SCENES?.scan(); scrolled();
  }

  /* Scroll: header, progress, current section, lit words, product steps */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  function scrolled() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    $(".progress").style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    $(".nav").classList.toggle("on", y > 12);
    let now = { space: "products", pulse: "products", vision: "products", about: "about", chapters: "chapters", partners: "partnerships" }[page] || "";
    if (page === "home")
    for (const id of ["top", "products", "about", "values", "projects", "chapters", "clubs", "impact", "partnerships", "join"]) if (document.getElementById(id)?.getBoundingClientRect().top < innerHeight * .4) now = id;
    now = { values: "about", clubs: "chapters" }[now] ?? now;
    for (const a of $$("#menu a")) a.dataset.nav === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    if (!litWords.length) return;
    const box = $(".lit").getBoundingClientRect(), k = still.matches ? 1 : (innerHeight * .86 - box.top) / (innerHeight * .34 + box.height * .5);
    litWords.forEach((w, i) => w.classList.toggle("on", k >= (i + 1) / litWords.length));
    // the product steps rise together on a wide screen; on a phone each name lights up in its turn
    const names = innerWidth <= 980;
    for (const li of $$(".stairs .wait")) if ((names ? li : $(".stairs")).getBoundingClientRect().top < innerHeight * (names ? .8 : .62)) { li.classList.replace("wait", "rise"); risen++; }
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
  matchMedia("(min-width: 981px)").addEventListener("change", () => menu(false));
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

  /* Keep the plan and the cities when a new version of the page loads */
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ plan, lit: [...lit] }));
  const restore = s => {
    if (!s) return;
    if (C.start.plans.some(p => p.id === s.plan)) plan = s.plan;
    if (Array.isArray(s.lit)) lit.splice(0, lit.length, ...s.lit.filter(id => G.cities.some(c => c.id === id)));
    steps(); cities();
  };
  hot?.ready ? hot.ready(restore) : restore(hot?.data);
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
