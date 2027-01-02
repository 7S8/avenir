/*
  Contact page, and the application on the page Clubs & Chapters. The form prepares an email and the visitor sends it from their own mailbox:
  nothing is stored or sent by the site. Texts and topics are in content.js, `write`.
  A topic with `apply` is an application: a few questions instead of one message.
*/
{
  const { $, $$, C, mail, raw, t, esc, icon, toast, onRender } = window.AVENIR_PAGE, T = C.write;
  // `data-topics` on the form leaves only some of the topics
  const only = $("#write").dataset.topics?.split(","), TOPICS = only ? T.topics.filter(x => only.includes(x.id)) : T.topics;
  const asked = new URLSearchParams(location.search).get("topic");
  const v = { topic: TOPICS.some(x => x.id === asked) ? asked : TOPICS.at(only ? 0 : -1).id, name: "", place: "", message: "" }, ASKS = T.apply.asks;
  for (const a of ASKS) v[a.id] = "";
  const topic = () => TOPICS.find(x => x.id === v.topic);

  const field = (name, auto, label, must) => `<div class="field"><label for="i-${name}">${t(label || T[name])}${must ? "" : ` <small class="opt">(${t(C.account.fields.optional)})</small>`}</label><input id="i-${name}" name="${name}" value="${esc(v[name])}" maxlength="100" autocomplete="${auto}"${must ? " required" : ""}></div>`;
  const area = (name, label, hint, rows, max) => `<div class="field"><label for="i-${name}">${t(label)}</label>
        <textarea id="i-${name}" name="${name}" rows="${rows}" maxlength="${max}" required aria-describedby="h-${name} h-safe">${esc(v[name])}</textarea>
        <small id="h-${name}">${t(hint)}</small></div>`;
  function draw() {
    $("#write").innerHTML = `
      <fieldset class="field"><legend>${t(only ? T.apply.role : T.topic)}</legend><div class="choice${only ? " even" : ""}">${TOPICS.map(x =>
        `<label><input type="radio" name="topic" value="${x.id}"${x.id === v.topic ? " checked" : ""}><span>${t(x.name)}</span></label>`).join("")}</div></fieldset>
      <div class="form" id="ask"></div>
      <p class="fine" id="h-safe">${t(T.safe)}</p>
      <p class="err" role="alert"></p>
      <button class="btn"><span>${t(T.go)}</span>${icon("up")}</button>
      <div class="more"><button type="button" data-do="gmail">${t(T.gmail)}</button><button type="button" data-do="copy">${t(T.copy)}</button></div>
      <p class="fine">${t(T.note)}</p>`;
    ask();
  }
  function ask() {
    const x = topic();
    $("#ask").innerHTML = (x.apply ? `<div>${only ? "" : `<h2 class="calm">${t(T.apply.title)}: ${t(x.name)}</h2>`}<p class="fine">${t(T.apply.note)}</p></div>` : "") + field("name", "name") + field("place", "off", x.place, x.apply)
      + (x.apply ? ASKS.map(a => area(a.id, a.name, a.hint, 4, 500)).join("") : area("message", T.message, x.hint, 7, 1500));
  }

  /* The letter */
  const subject = () => `AVENIR: ${raw(topic().name)}`;
  const body = () => [...(topic().apply ? ASKS.map(a => `${raw(a.name)}:\n${v[a.id].trim()}`) : [v.message.trim()]), [v.name, v.place].map(x => x.trim()).filter(Boolean).join(", ")].filter(Boolean).join("\n\n");
  const query = () => `subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(body())}`;
  function ready() {
    const left = $$("#ask [required]").filter(e => !e.value.trim());
    for (const e of $$("#ask [required]")) left.includes(e) ? e.setAttribute("aria-invalid", "true") : e.removeAttribute("aria-invalid");
    $("#write .err").textContent = left.length ? raw(topic().apply ? T.apply.empty : T.empty) : "";
    left[0]?.focus();
    return !left.length;
  }
  const copy = async (text, done, failed) => { try { await navigator.clipboard.writeText(text); toast(done); } catch { if (failed) toast(failed); } };

  $("#write").addEventListener("input", e => {
    if (!(e.target.name in v)) return;
    v[e.target.name] = e.target.value;
    if (e.target.name === "topic") { $("#write .err").textContent = ""; return ask(); }
    if (e.target.value.trim()) e.target.removeAttribute("aria-invalid");
    if (!$("#ask [aria-invalid]")) $("#write .err").textContent = "";
  });
  $("#write").addEventListener("submit", e => {
    e.preventDefault(); if (!ready()) return;
    // the text is copied too: on many computers no mail app opens from such a link
    copy(body(), T.opened);
    location.href = `${mail}?${query()}`;
  });
  $("#write").addEventListener("click", e => {
    const what = e.target.closest("[data-do]")?.dataset.do; if (!what || !ready()) return;
    if (what === "copy") copy(`${subject()}\n\n${body()}`, T.copied, T.failed);
    else open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(C.contact.email)}&su=${encodeURIComponent(subject())}&body=${encodeURIComponent(body())}`, "_blank", "noopener");
  });

  // the choice above the steps on the page Clubs & Chapters also chooses the application
  document.addEventListener("click", e => { const p = e.target.closest("[data-plan]")?.dataset.plan; if (TOPICS.some(x => x.id === p)) { v.topic = p; draw(); } });

  onRender(draw);
}
