/*
  Profile page (profile.html?u=username): a profile as other people see it.
  The database sends only what the owner has opened. For a private profile the owner gets a preview.
*/
{
  const { $, C, raw, t, esc, onRender } = window.AVENIR_PAGE, CLOUD = window.AVENIR_CLOUD, T = C.account, F = T.fields;
  const name = (new URLSearchParams(location.search).get("u") || "").toLowerCase();
  const PARTS = ["about", "interests", "education", "skills", "languages", "experience", "projects", "achievements"];
  let p = null, note = "", fault = null;

  function draw() {
    const head = p ? p.display_name : raw(fault || T.profile.none);
    $("#p-title").textContent = head;
    $("#p-text").textContent = p ? "@" + p.username + (p.is_official ? ", " + raw(T.profile.official) : "") : fault ? "" : raw(T.profile.noneText);
    document.title = head + " — AVENIR";
    const text = v => Array.isArray(v) ? `<ul>${v.map(x => `<li>${t(T.interests[x] || x)}</li>`).join("")}</ul>` : `<p>${esc(v)}</p>`;
    const place = p && [p.city, p.country].filter(Boolean).join(", "), parts = p ? PARTS.filter(k => p[k]?.length) : [];
    $("#profile").innerHTML = !p ? `<a class="btn" href="index.html"><span>AVENIR</span></a>` : `<div class="top"><div class="me">
      <div class="who"><span class="face" aria-hidden="true">${p.is_official ? '<svg viewBox="' + window.AVENIR_SHAPES.mark.box + '"><path fill-rule="evenodd" d="' + window.AVENIR_SHAPES.mark.d + '"/></svg>' : esc([...p.display_name][0].toUpperCase())}</span><div>${p.bio ? `<p>${esc(p.bio)}</p>` : ""}${place ? `<p class="fine">${esc(place)}</p>` : ""}</div></div>
      ${note ? `<p class="fine">${t(T.profile[note])}</p><div class="more"><a href="account.html#edit">${t(T.home.edit)}</a></div>` : ""}
    </div><div class="about-parts">${parts.map(k => `<section><h2>${t(F[k])}</h2>${text(p[k])}</section>`).join("") || (p.is_official ? "" : `<p>${t(T.profile.empty)}</p>`)}</div></div>`;
  }

  (async () => {
    if (CLOUD.open && name) try {
      const c = await CLOUD.client(), { data: { session } } = await c.auth.getSession();
      p = await CLOUD.ask(c.rpc("view_profile", { name }));
      if (session) {
        const own = await CLOUD.ask(c.from("profiles").select("*").maybeSingle());
        if (own?.username === name) {
          note = p ? "ownOpen" : "own";
          if (!p) {
            p = { ...own };
            for (const k of own.hidden) for (const f of k === "place" ? ["country", "city"] : [k]) delete p[f];
          }
        }
      }
    } catch { p = null; fault = T.errors.offline; }
    onRender(draw);
  })();
}
