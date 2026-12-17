// Connects the pages to Minwa's server (worker/index.js).
(() => {
  const call = async (m, path, v) => {
    const r = await fetch('/api/' + path, { method: m, cache: 'no-store', headers: v === undefined ? {} : { 'Content-Type': 'application/json' }, body: v === undefined ? undefined : JSON.stringify(v) });
    if (!r.ok) { const e = new Error('server ' + r.status); e.status = r.status; throw e; }
    return r.json();
  };
  let now = { me: null, approved: [], sug: [] }, seen, at = 0; const users = new Set(), subs = new Set();
  const snap = (id, v) => ({ id, exists: v !== undefined && v !== null, data: () => v });
  const load = async () => {
    const d = await call('GET', 'start'); now = d; at = Date.now();
    const id = JSON.stringify(d.me); if (seen !== undefined && id !== seen) { seen = id; users.forEach(f => f(d.me)); } seen = id;
    subs.forEach(f => f());
  };
  const save = async (m, p, v) => { await call(m, p, v); await load().catch(() => {}); };
  const listen = f => { subs.add(f); f(); return () => subs.delete(f); };
  const db = {
    doc: p => { const [c, id] = p.split('/'); return {
      get: async () => { const d = await call('GET', p); return snap(id, d.exists ? d.v : null); },
      set: v => save('PUT', p, v), update: v => save('PATCH', p, v), delete: () => save('DELETE', p),
      onSnapshot: f => listen(() => f(snap(id, (now[c].find(x => x.id === id) || {}).v)))
    }; },
    collection: c => ({ onSnapshot: f => listen(() => f({ docs: now[c].map(x => snap(x.id, x.v)) })) })
  };
  const signIn = () => {
    const w = window.open('/api/login', 'minwa-sign-in', 'width=480,height=640');
    if (!w) return Promise.reject({ code: 'popup-blocked' });
    return new Promise((ok, no) => {
      const ch = 'BroadcastChannel' in window ? new BroadcastChannel('minwa') : null; let idle = 0, busy = false;
      const end = (f, v) => { clearInterval(t); if (ch) ch.close(); f(v); };
      const check = async () => { if (busy) return; busy = true; try { await load(); if (now.me) end(ok); } catch (e) {} busy = false; };
      if (ch) ch.onmessage = e => { if (e.data === 'in') check(); else if (e.data === 'failed') end(no, { code: 'failed' }); };
      // Back on this page with the sign-in window closed, and still not signed in: it was cancelled.
      const t = setInterval(async () => { if (!w.closed || !document.hasFocus()) { idle = 0; return; } if (++idle === 2 || idle === 4) await check(); if (idle > 4 && !now.me) end(no, { code: 'popup-closed' }); }, 700);
    });
  };
  // Coming back to the page picks up anything new.
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - at > 30000) load().catch(() => {}); });
  const api = {
    db, signIn,
    onUser: f => { users.add(f); f(now.me); },
    signOut: async () => { await call('POST', 'signout'); await load(); },
    forget: async () => { await call('DELETE', 'me'); await load(); }
  };
  load().then(() => window.__minwaReady(api), window.__minwaFailed);
})();
