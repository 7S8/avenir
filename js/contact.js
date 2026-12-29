/*
  Contact page. The form prepares an email and the visitor sends it from their own mailbox:
  nothing is stored or sent by the site. Texts and topics are in content.js, `write`.
*/
{
  const { $, C, mail, raw, t, esc, toast, onRender } = window.AVENIR_PAGE, T = C.write;
  const asked = new URLSearchParams(location.search).get("topic");
  const v = { topic: T.topics.some(x => x.id === asked) ? asked : "other", name: "", place: "", message: "" };
  const topic = () => T.topics.find(x => x.id === v.topic);

  const field = (name, auto) => `<div class="field"><label for="i-${name}">${t(T[name])} <small class="opt">(${t(C.account.fields.optional)})</small></label><input id="i-${name}" name="${name}" value="${esc(v[name])}" maxlength="100" autocomplete="${auto}"></div>`;
  function draw() {
    $("#write").innerHTML = `
      <fieldset class="field"><legend>${t(T.topic)}</legend><div class="choice">${T.topics.map(x =>
        `<label><input type="radio" name="topic" value="${x.id}"${x.id === v.topic ? " checked" : ""}><span>${t(x.name)}</span></label>`).join("")}</div></fieldset>
      ${field("name", "name")}${field("place", "off")}
      <div class="field"><label for="i-message">${t(T.message)}</label>
        <textarea id="i-message" name="message" rows="7" maxlength="1500" required aria-describedby="h-message h-safe">${esc(v.message)}</textarea>
        <small id="h-message"></small><small id="h-safe">${t(T.safe)}</small></div>
      <p class="err" role="alert"></p>
      <button class="pill dark">${t(T.go)}</button>
      <div class="more"><button type="button" data-do="gmail">${t(T.gmail)}</button><button type="button" data-do="copy">${t(T.copy)}</button></div>
      <p class="fine">${t(T.note)}</p>`;
    hint();
  }
  const hint = () => { $("#h-message").textContent = raw(topic().hint); };

  /* The letter */
  const subject = () => `AVENIR: ${raw(topic().name)}`;
  const body = () => [v.message.trim(), [v.name, v.place].map(x => x.trim()).filter(Boolean).join(", ")].filter(Boolean).join("\n\n");
  const query = () => `subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(body())}`;
  function ready() {
    const ok = !!v.message.trim(), box = $("#i-message");
    $("#write .err").textContent = ok ? "" : raw(T.empty);
    box.toggleAttribute("aria-invalid", !ok); if (!ok) { box.setAttribute("aria-invalid", "true"); box.focus(); }
    return ok;
  }
  const copy = async (text, done, failed) => { try { await navigator.clipboard.writeText(text); toast(done); } catch { if (failed) toast(failed); } };

  $("#write").addEventListener("input", e => {
    if (!(e.target.name in v)) return;
    v[e.target.name] = e.target.value;
    if (e.target.name === "topic") hint();
    if (e.target.name === "message" && v.message.trim()) { $("#write .err").textContent = ""; e.target.removeAttribute("aria-invalid"); }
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

  onRender(draw);
}
