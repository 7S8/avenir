/*
  Account page: sign-up, sign-in, new password, first steps, profile and settings.
  The part after # in the address chooses the screen. Texts are in content.js, `account`.
*/
{
  const { $, $$, C, raw, t, esc, icon, btn, list, store, toast, render, onRender } = window.AVENIR_PAGE, CLOUD = window.AVENIR_CLOUD, T = C.account, F = T.fields;
  const TEXTS = ["bio", "country", "city", "about", "education", "experience", "projects", "achievements"], LISTS = ["skills", "languages"];
  const TERMS = "2026-12-30"; // the version of the terms a person agrees to
  const here = location.origin + location.pathname;

  /* State */
  let me = null, user = null, named = "", forced = CLOUD.open ? "" : "closed", mail = "", view = "", busy = false, following = [];

  /* Pieces of a form */
  const input = (name, { label = F[name], hint, type = "text", value = "", attr = "", rows, only } = {}) => `<div class="field"><label for="i-${name}">${t(label)}</label>${
    rows ? `<textarea id="i-${name}" name="${name}" rows="${rows}" ${attr}>${esc(value)}</textarea>` : `<input id="i-${name}" name="${name}" type="${type}" value="${esc(value)}" ${attr}>`}${
    hint ? `<small id="h-${name}">${t(hint)}</small>` : ""}${only ? onlyMe(name) : ""}</div>`;
  const onlyMe = part => `<label class="only"><input type="checkbox" name="hidden" value="${part}"${me.hidden.includes(part) ? " checked" : ""}>${t(T.edit.only)}</label>`;
  const secret = (name, label, auto, hint) => `<div class="field"><label for="i-${name}">${t(label)}</label><div class="secret"><input id="i-${name}" name="${name}" type="password" autocomplete="${auto}" required${
    auto === "new-password" ? ' minlength="8"' : ""}><button type="button" data-show aria-controls="i-${name}">${t(F.show)}</button></div>${hint ? `<small>${t(hint)}</small>` : ""}</div>`;
  const email = () => input("email", { type: "email", value: mail, attr: 'placeholder="you@example.com" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" required' });
  const form = (name, inner, go, more = "", attr = "") => `<form class="form" data-do="${name}" novalidate ${attr}>${inner}<p class="err" role="alert"></p><button class="btn wide"><span>${t(go)}</span>${icon("up")}</button></form>${more && `<div class="more">${more}</div>`}`;
  const a = (href, v) => `<a href="${href}">${t(v)}</a>`;
  const linked = (v, urls) => { let i = 0; return t(v).replace(/\*([^*]+)\*/g, (_, s) => `<a href="${urls[i++]}" target="_blank">${s}</a>`); };
  const interests = () => `<fieldset class="field"><legend>${t(F.interests)}</legend><div class="choice">${Object.entries(T.interests).map(([k, v]) =>
    `<label><input type="checkbox" name="interests" value="${k}"${me.interests.includes(k) ? " checked" : ""}><span>${t(v)}</span></label>`).join("")}</div></fieldset>`;
  const names = () => input("display_name", { value: me.display_name || (user.user_metadata?.name || "").slice(0, 60), hint: F.nameHint, attr: 'autocomplete="nickname" maxlength="60" required' })
    + input("username", { value: me.username || "", hint: F.usernameHint, attr: 'autocomplete="username" autocapitalize="none" spellcheck="false" minlength="3" maxlength="20" pattern="[a-zA-Z0-9_]+" required aria-describedby="h-username"' });
  const face = () => `<span class="face" aria-hidden="true">${esc([...(me.display_name || "?")][0].toUpperCase())}</span>`;
  const row = (title, text, tag = "", href) => `<li class="item"><h3>${href ? `<a href="${href}">${title}</a>` : title}</h3><p>${text}</p>${tag && `<span class="status">${tag}</span>`}</li>`;

  /* Screens */
  const SCREENS = {
    join: () => form("join", input("full_name", { value: named, attr: `autocomplete="name" maxlength="60" placeholder="${t(F.nameHolder)}" required` }) + email() + secret("password", F.password, "new-password", F.passwordHint)
      + `<label class="check"><input type="checkbox" name="age" required><span>${t(F.age)}</span></label>
        <label class="check"><input type="checkbox" name="agree" required><span>${linked(F.agree, ["terms.html", "privacy.html"])}</span></label>
        <p class="fine">${t(F.follow)}</p>`, T.join.go, a("#in", T.join.have)),
    in: () => form("in", email() + secret("password", F.password, "current-password"), T.in.go, a("#forgot", T.in.forgot) + a("#join", T.in.none)),
    forgot: () => form("forgot", email(), T.forgot.go, a("#in", T.in.go)),
    sent: () => `<div class="form"><p><b>${esc(mail)}</b></p><p>${t(T.sent.hint)}</p><p class="err" role="alert"></p><button type="button" class="btn ghost" data-act="again">${t(T.sent.again)}</button></div><div class="more">${a("#in", T.in.go)}</div>`,
    fresh: () => form("fresh", secret("password", F.fresh, "new-password", F.passwordHint), T.fresh.go),
    start: () => form("start", names() + input("country", { value: me.country, hint: F.optional, attr: 'autocomplete="country-name" maxlength="60"' }) + interests(), T.start.go, `<button type="button" data-act="out">${t(T.home.out)}</button>`),
    home: () => {
      const count = (n, v) => `${t(v)}: ${n}`;
      return `<div class="top"><div class="me">
        <div class="who">${face()}<div><h2>${esc(me.display_name)}</h2><p class="fine">@${esc(me.username)}</p></div></div>
        ${me.bio ? `<p class="sub">${esc(me.bio)}</p>` : ""}
        <p class="fine">${t(F.visibility)}: ${t(T.visibility[me.visibility])}</p>
        <div class="more">${a("#edit", T.home.edit)}${a("profile.html?u=" + encodeURIComponent(me.username), T.home.preview)}${a("#settings", T.home.settings)}<button type="button" data-act="out">${t(T.home.out)}</button></div>
      </div><ul class="rows people">${
        row(count(list("saved").length, T.home.saved), "Space", "", "space.html#saved")
        + row(count(Object.keys(store.get("tracker", {})).length, T.home.mine), "Space", "", "space.html#mine")
        + C.products.items.filter(p => p.status === "soon").map(p => row(t(p.name), t(p.text), t(C.ui.soon))).join("")
        + following.map(f => row(esc(f.display_name), f.is_system_follow ? t(T.home.systemText) : "@" + esc(f.username), f.is_system_follow ? t(T.home.system) : "", "profile.html?u=" + encodeURIComponent(f.username))).join("")}</ul></div>`;
    },
    edit: () => form("edit", names()
      + `<fieldset class="field"><legend>${t(F.visibility)}</legend><div class="choice">${Object.entries(T.visibility).map(([k, v]) =>
        `<label><input type="radio" name="visibility" value="${k}"${me.visibility === k ? " checked" : ""}><span>${t(v)}</span></label>`).join("")}</div></fieldset>`
      + input("bio", { value: me.bio, attr: 'maxlength="160"' })
      + input("country", { value: me.country, attr: 'autocomplete="country-name" maxlength="60"' }) + input("city", { value: me.city, attr: 'maxlength="60"' })
      + onlyMe("place").replace("</label>", ` (${t(F.place)})</label>`)
      + input("about", { value: me.about, rows: 4, only: true, attr: 'maxlength="1000"' }) + interests() + onlyMe("interests")
      + input("education", { value: me.education, rows: 2, only: true, attr: 'maxlength="500"' })
      + LISTS.map(k => input(k, { value: me[k].join(", "), only: true, hint: T.edit.comma, attr: 'maxlength="500"' })).join("")
      + ["experience", "projects", "achievements"].map(k => input(k, { value: me[k], rows: 3, only: true, attr: 'maxlength="1500"' })).join(""),
      T.edit.go, a("#", T.edit.back), `data-view="${me.visibility}"`),
    settings: () => `<div class="setting"><h2>${t(F.email)}</h2><p>${esc(user.email)}</p></div>
      <div class="setting"><h2>${t(T.settings.password)}</h2>${form("password", secret("current", F.current, "current-password") + secret("password", F.fresh, "new-password", F.passwordHint), T.fresh.go)}</div>
      <div class="setting"><h2>${t(T.settings.data)}</h2><p>${t(T.settings.dataText)}</p><button type="button" class="btn ghost" data-act="download">${t(T.settings.download)}</button></div>
      <div class="setting"><h2>${t(T.settings.remove)}</h2><p>${t(T.settings.removeText)}</p>${form("remove", secret("gone", F.current, "current-password"), T.settings.remove)}</div>
      <div class="more">${a("#", T.edit.back)}</div>`,
    gone: () => btn("discover.html", T.space),
    closed: () => btn("discover.html", T.space),
  };
  const wanted = () => {
    if (forced) return forced;
    const h = location.hash.slice(1);
    if (!me) return ["join", "forgot"].includes(h) ? h : "in";
    if (!me.username) return "start";
    return ["edit", "settings"].includes(h) ? h : "home";
  };
  function draw(move) {
    const next = wanted(), box = $("#account"), old = next === view && $("form", box) ? $$("input, textarea", box).map(e => [e.value, e.checked]) : null;
    view = next;
    const own = view === "home" && me;
    $("#screen").dataset.view = view;
    $("#a-title").textContent = raw(T[view].title) + (own ? ", " + me.display_name : "");
    $("#a-text").textContent = raw(T[view].text);
    box.innerHTML = SCREENS[view]();
    // after a change of language the form keeps what was typed
    if (old) $$("input, textarea", box).forEach((e, i) => { if (old[i]) { e.value = e.type === "checkbox" || e.type === "radio" ? e.value : old[i][0]; e.checked = old[i][1]; } });
    if (move) { scrollTo({ top: 0, behavior: "instant" }); $("#a-title").focus({ preventScroll: true }); }
  }
  const go = (screen = "", hash = "") => { forced = screen; if (location.hash.slice(1) !== hash) history.replaceState(null, "", location.pathname + (hash && "#" + hash)); draw(true); };

  /* Errors in plain words */
  const wrong = e => {
    const code = e.code || e.error_code || "", E = T.errors;
    if (e.status === 0 || e.name === "AuthRetryableFetchError" || /fetch|network|offline/i.test(e.message || "")) return E.offline;
    if (code === "validation_failed") return E.email_address_invalid;
    return E[code] || E[e.hint] || { 23505: E.taken, 23514: /username/.test(e.message) ? E.username : E.long, reauthenticate: E.invalid_credentials }[e.hint === "reauthenticate" ? e.hint : code] || E.other;
  };
  const say = (box, v, field) => {
    const p = $(".err", box); if (p) p.textContent = v ? raw(v) : ""; else if (v) toast(v);
    for (const i of $$("[aria-invalid]", box)) i.removeAttribute("aria-invalid");
    if (field) { field.setAttribute("aria-invalid", true); field.focus(); }
  };

  /* Account */
  async function load() {
    const c = await CLOUD.client(), { data: { session } } = await c.auth.getSession();
    user = session?.user || null; me = null; following = [];
    if (!user) return;
    const [p, f] = await Promise.all([CLOUD.ask(c.from("profiles").select("*").maybeSingle()), CLOUD.ask(c.rpc("my_following")), CLOUD.pull()]);
    if (!p) { await c.auth.signOut({ scope: "local" }); user = null; render(); return; } // the account was deleted on another device
    me = p; following = f;
  }
  const signIn = async (c, address, password) => CLOUD.ask(c.auth.signInWithPassword({ email: address, password }));
  const words = v => [...new Set(v.split(",").map(s => s.trim()).filter(Boolean))];
  const change = async (c, d) => { me = await CLOUD.ask(c.from("profiles").update({ ...d, username: d.username.trim().toLowerCase() }).eq("id", me.id).select("*").single()); };

  const DO = {
    async join(c, d) {
      mail = d.email.trim(); named = d.full_name.trim();
      const { session } = await CLOUD.ask(c.auth.signUp({ email: mail, password: d.password, options: { emailRedirectTo: here, data: { name: named, terms: TERMS, lang: document.documentElement.lang } } }));
      if (!session) return go("sent");
      await load(); render(); go(); // no letter to wait for when email confirmation is switched off
    },
    async in(c, d) {
      mail = d.email.trim();
      try { await signIn(c, mail, d.password); } catch (e) { if (e.code === "email_not_confirmed") return go("sent"); throw e; }
      await load(); render(); go();
    },
    async forgot(c, d) {
      mail = d.email.trim();
      await CLOUD.ask(c.auth.resetPasswordForEmail(mail, { redirectTo: here }));
      toast(T.forgot.done);
    },
    async fresh(c, d) { await CLOUD.ask(c.auth.updateUser({ password: d.password })); await load(); render(); go(); toast(T.fresh.done); },
    async start(c, d, all) { await change(c, { display_name: d.display_name, username: d.username, country: d.country.trim(), interests: all("interests") }); go(); },
    async edit(c, d, all) {
      const next = { display_name: d.display_name, username: d.username, visibility: d.visibility, interests: all("interests"), hidden: all("hidden") };
      for (const k of TEXTS) next[k] = d[k].trim();
      for (const k of LISTS) next[k] = words(d[k]);
      await change(c, next); go(); toast(T.edit.done);
    },
    async password(c, d, all, box) { await signIn(c, user.email, d.current); await CLOUD.ask(c.auth.updateUser({ password: d.password })); box.reset(); toast(T.fresh.done); },
    async remove(c, d) {
      await signIn(c, user.email, d.gone);
      await CLOUD.ask(c.rpc("delete_my_account"));
      await c.auth.signOut({ scope: "local" });
      me = user = null; render(); go("gone");
    },
  };
  const ACT = {
    async out(c) { await c.auth.signOut({ scope: "local" }); me = user = null; mail = ""; render(); go("", "in"); },
    async again(c) { await CLOUD.ask(c.auth.resend({ type: "signup", email: mail, options: { emailRedirectTo: here } })); toast(T.sent.done); },
    async download(c) {
      const url = URL.createObjectURL(new Blob([JSON.stringify(await CLOUD.ask(c.rpc("export_my_data")), null, 2)], { type: "application/json" }));
      const link = Object.assign(document.createElement("a"), { href: url, download: "avenir-my-data.json" });
      link.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
    },
  };
  async function run(box, btn, job) {
    if (busy) return;
    busy = true; btn.disabled = true; say(box, "");
    try { await job(await CLOUD.client()); }
    catch (e) { const v = wrong(e); say(box, v, box.elements?.[v === T.errors.taken || v === T.errors.username ? "username" : ""]); }
    finally { busy = false; btn.disabled = false; }
  }

  /* Events */
  const root = $("#account");
  root.addEventListener("submit", e => {
    e.preventDefault();
    const box = e.target, data = new FormData(box), d = Object.fromEntries(data), miss = $$("input, textarea", box).find(i => !i.checkValidity() || i.required && i.type !== "password" && !i.value.trim());
    if (miss) return say(box, miss.type === "checkbox" ? T.errors.agree : { username: T.errors.username, full_name: T.errors.name, display_name: T.errors.name, email: T.errors.email_address_invalid, password: T.errors.weak_password, current: T.errors.invalid_credentials, gone: T.errors.invalid_credentials }[miss.name] || T.errors.other, miss);
    run(box, $("button.btn", box), c => DO[box.dataset.do](c, d, k => data.getAll(k), box));
  });
  root.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if ("show" in b.dataset) { const i = $("input", b.parentElement), on = i.type === "password"; i.type = on ? "text" : "password"; b.textContent = raw(on ? F.hide : F.show); }
    if (b.dataset.act) run(b.closest(".form, .setting, .me") || root, b, ACT[b.dataset.act]);
  });
  root.addEventListener("change", e => { if (e.target.name === "visibility") e.target.form.dataset.view = e.target.value; });
  addEventListener("hashchange", () => { if (!["closed", "fresh"].includes(forced)) { forced = ""; draw(true); } });

  /* Start: links from emails come back to this page with a one-time code */
  const back = new URLSearchParams(location.hash.slice(1)), query = new URLSearchParams(location.search);
  async function start() {
    if (!CLOUD.open) return onRender(draw);
    let note;
    try {
      const c = await CLOUD.client(), token_hash = query.get("token_hash"), type = query.get("type");
      if (token_hash) {
        history.replaceState(null, "", location.pathname);
        await CLOUD.ask(c.auth.verifyOtp({ token_hash, type })).catch(() => { note = T.errors.link; });
      }
      if (back.get("error")) note = T.errors.link;
      await load();
      if (user && !note && (type || back.get("type")) === "recovery") forced = "fresh";
      if (back.get("access_token") || back.get("error")) history.replaceState(null, "", location.pathname);
      if (user) render(); // the header now shows My profile
    } catch (e) { note = wrong(e); }
    onRender(draw);
    if (note) say(root, note);
  }
  start();
}
