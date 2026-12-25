/*
  Accounts: the connection to Supabase (sign-in and database).
  The address and the public key are in content.js, `accounts`. While `open` is false there, accounts are
  closed for visitors; account.html?try turns them on in one browser, for testing. Who may read or change what is decided by the database rules
  in supabase/migrations, never by this file.
*/
window.AVENIR_CLOUD = (() => {
  const A = window.AVENIR.accounts;
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem("avenir-" + k)) ?? d; } catch { return d; } };
  const write = (k, v) => { try { v === undefined ? localStorage.removeItem("avenir-" + k) : localStorage.setItem("avenir-" + k, JSON.stringify(v)); } catch {} };
  const test = new URLSearchParams(location.search).get("try");
  if (test !== null) write("try", test === "off" ? undefined : true);
  else if (/token_hash=|access_token=/.test(location.search + location.hash)) write("try", true); // a link from our email, opened on another device
  const open = /^https?:\/\//.test(A.url) && !!A.key && (A.open || read("try") === true);
  const list = k => { const v = read(k, []); return Array.isArray(v) ? v : []; };
  const notes = () => { const v = read("tracker", {}); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; };
  const forget = () => ["saved", "tracker", "owner", "dirty"].forEach(k => write(k));
  const version = document.currentScript.src.split("?")[1] || "";

  // the library is loaded only when it is needed: on the account pages, or when someone is signed in
  let made;
  const client = () => made ??= new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = "js/supabase.js" + (version && "?" + version);
    s.onerror = () => { made = undefined; no(new Error("offline")); };
    s.onload = () => {
      const c = window.supabase.createClient(A.url, A.key, {
        auth: { storageKey: "avenir-session", flowType: "implicit", detectSessionInUrl: document.body.dataset.page === "account" },
      });
      // on a shared computer the next person must not see the previous one's list
      c.auth.onAuthStateChange(e => { if (e === "SIGNED_OUT") forget(); });
      ok(c);
    };
    document.head.append(s);
  });
  const ask = async q => { const { data, error } = await q; if (error) throw error; return data; };

  /* Saved opportunities and the tracker. The browser keeps a copy; `dirty` lists what has not reached the account yet. */
  const mark = id => write("dirty", [...new Set([...list("dirty"), id])]);
  async function push(id) {
    mark(id);
    const c = await client(), my = notes()[id], row = { opportunity_id: id }, sent = JSON.stringify([list("saved").includes(id), my]);
    await Promise.all([
      ask(list("saved").includes(id)
        ? c.from("saved_opportunities").upsert(row, { ignoreDuplicates: true, onConflict: "user_id,opportunity_id" })
        : c.from("saved_opportunities").delete().eq("opportunity_id", id)),
      ask(my
        ? c.from("application_tracker").upsert({ ...row, status: my.status || null, personal_note: my.note || "" }, { onConflict: "user_id,opportunity_id" })
        : c.from("application_tracker").delete().eq("opportunity_id", id)),
    ]);
    // changed again while it was being sent: the newer call clears the mark
    if (sent === JSON.stringify([list("saved").includes(id), notes()[id]])) write("dirty", list("dirty").filter(x => x !== id));
  }
  async function pull() {
    const c = await client(), { data: { session } } = await c.auth.getSession();
    if (!session) return false;
    const [s, t] = await Promise.all([
      ask(c.from("saved_opportunities").select("opportunity_id")),
      ask(c.from("application_tracker").select("opportunity_id,status,personal_note")),
    ]);
    const saved = new Set(s.map(r => r.opportunity_id)), tracker = {}, owner = read("owner"), send = new Set();
    for (const r of t) tracker[r.opportunity_id] = { status: r.status || "", note: r.personal_note };
    const mySaved = list("saved"), my = notes();
    if (owner === session.user.id) for (const id of list("dirty")) { // the browser has the newer version
      mySaved.includes(id) ? saved.add(id) : saved.delete(id);
      my[id] ? tracker[id] = my[id] : delete tracker[id];
      send.add(id);
    }
    else if (!owner) { // marked before signing in: add it to the account, never replace what is there
      for (const id of mySaved) if (!saved.has(id)) { saved.add(id); send.add(id); }
      for (const id in my) if (!tracker[id]) { tracker[id] = my[id]; send.add(id); }
    }
    write("saved", [...saved]); write("tracker", tracker); write("owner", session.user.id); write("dirty", [...send]);
    await Promise.all([...send].map(push));
    return true;
  }

  return { open, client, ask, mark, push, pull, signedIn: () => open && !!read("session")?.refresh_token };
})();
