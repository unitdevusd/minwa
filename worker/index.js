// Minwa's server: Google sign-in, suggestions, reports and approved customs.
import { MONEY_TABLES, moneyApi, liveAds, weekly } from './money.js';
const DAY = 86400, STAY = 30 * DAY, MAX_BODY = 40000, MAX_DOC = 200000, MAX_EACH = 60;
const COOKIE = '__Host-minwa', FLOW = '__Host-minwa-flow';
const enc = new TextEncoder(), now = () => Math.floor(Date.now() / 1000);
const b64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const rand = (n = 32) => b64(crypto.getRandomValues(new Uint8Array(n)));
const sha = async s => b64(new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s))));
const cookie = (req, k) => ((req.headers.get('Cookie') || '').split(/;\s*/).find(x => x.startsWith(k + '=')) || '').slice(k.length + 1);
const setCookie = (k, v, age) => `${k}=${v}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`;
const SAFE = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' };
const json = (v, status = 200, h = {}) => new Response(JSON.stringify(v), { status, headers: { 'Content-Type': 'application/json', ...SAFE, ...h } });
class Fail extends Error { constructor(status, msg) { super(msg); this.status = status; } }

// Makes the tables the first time this server starts.
let ready;
const tables = db => ready || (ready = db.batch([
  'CREATE TABLE IF NOT EXISTS users (uid TEXT PRIMARY KEY, google TEXT UNIQUE NOT NULL, email TEXT NOT NULL, at INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, uid TEXT NOT NULL, ends INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS sessions_uid ON sessions (uid)',
  'CREATE TABLE IF NOT EXISTS sug (uid TEXT PRIMARY KEY, body TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS approved (id TEXT PRIMARY KEY, body TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS ads (id TEXT PRIMARY KEY, body TEXT NOT NULL, at INTEGER NOT NULL)',
  ...MONEY_TABLES
].map(q => db.prepare(q))).catch(e => { ready = null; throw e; }));

const isAdmin = (env, email) => String(env.ADMIN_EMAILS || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean).includes(String(email).toLowerCase());
async function who(req, env) {
  const t = cookie(req, COOKIE); if (!t) return null;
  const u = await env.DB.prepare('SELECT u.uid, u.email FROM sessions s JOIN users u ON u.uid = s.uid WHERE s.id = ? AND s.ends > ?').bind(await sha(t), now()).first();
  return u && { uid: u.uid, email: u.email, admin: isAdmin(env, u.email) };
}

/* ---- checking what people send ---- */
const plain = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const KEY = /^[A-Za-z0-9_-]{1,64}$/;
const FIELDS = { items: { kind: 40, pic: 40, name: 200, how: 2000, who: 200, scope: 40, part: 200, src: 1000, st: 20, why: 300, at: 0 }, reports: { page: 200, name: 200, who: 200, note: 2000, at: 0, done: 0 } };
function entry(sort, v) {
  if (!plain(v)) throw new Fail(400, 'bad entry'); const out = {};
  for (const k in v) {
    const max = FIELDS[sort][k], x = v[k];
    if (max === undefined) throw new Fail(400, 'unknown field ' + k);
    if (max ? typeof x !== 'string' || x.length > max : typeof x !== 'number' && typeof x !== 'boolean') throw new Fail(400, 'bad field ' + k);
    out[k] = x;
  }
  return out;
}
function sheet(v) {
  if (!plain(v)) throw new Fail(400, 'bad body'); const out = {};
  for (const sort in v) {
    if (!FIELDS[sort] || !Object.hasOwn(FIELDS, sort) || !plain(v[sort])) throw new Fail(400, 'bad body'); out[sort] = {};
    for (const id in v[sort]) { if (!KEY.test(id) || id === '__proto__') throw new Fail(400, 'bad id'); out[sort][id] = entry(sort, v[sort][id]); }
  }
  return out;
}
async function body(req) {
  if (!/^application\/json\b/.test(req.headers.get('Content-Type') || '')) throw new Fail(415, 'JSON only');
  const t = await req.text(); if (t.length > MAX_DOC) throw new Fail(413, 'too long');
  try { return JSON.parse(t); } catch (e) { throw new Fail(400, 'bad JSON'); }
}
const small = v => { for (const k in v) if (Object.keys(v[k]).length > MAX_EACH) throw new Fail(429, 'too many'); const t = JSON.stringify(v); if (t.length > MAX_DOC) throw new Fail(413, 'too long'); return t; };
const merge = (a, b) => { for (const k in b) if (plain(b[k]) && plain(a[k])) merge(a[k], b[k]); else a[k] = b[k]; return a; };

/* ---- Google sign-in ---- */
async function login(req, env, url) {
  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) return page('Sign-in isn’t set up yet', 'You can still look around. Please try again later.');
  const state = rand(), nonce = rand(), proof = rand(48);
  // Where to come back to on Minwa: an address such as add, weddings or okinawan, nothing else.
  const back = /^[a-z0-9-]{0,80}$/.test(url.searchParams.get('back') || '') ? url.searchParams.get('back') || '' : '';
  const q = new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, redirect_uri: url.origin + '/api/callback', response_type: 'code', scope: 'openid email', state, nonce, code_challenge: await sha(proof), code_challenge_method: 'S256', prompt: 'select_account' });
  return new Response(null, { status: 302, headers: { ...SAFE, Location: (env.GOOGLE_AUTH_URL || 'https://accounts.google.com/o/oauth2/v2/auth') + '?' + q, 'Set-Cookie': setCookie(FLOW, [state, nonce, proof, back].join('.'), 600) } });
}
async function callback(req, env, url) {
  const [state, nonce, proof, back = ''] = cookie(req, FLOW).split('.'), code = url.searchParams.get('code');
  const bad = why => { console.warn('sign-in failed:', why); return page('Sign-in didn’t work', 'Go back to Minwa and try again. Anything you wrote is still saved on this device.', { 'Set-Cookie': setCookie(FLOW, '', 0) }); };
  if (!code || !state || state !== url.searchParams.get('state')) return bad('state');
  const r = await fetch(env.GOOGLE_TOKEN_URL || 'https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ code, client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, redirect_uri: url.origin + '/api/callback', grant_type: 'authorization_code', code_verifier: proof }) });
  if (!r.ok) return bad('token ' + r.status);
  // The token comes straight from Google over HTTPS, so its claims are checked but its signature need not be.
  let c; try { const p = (await r.json()).id_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); c = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(p), x => x.charCodeAt(0)))); } catch (e) { return bad('token shape'); }
  if (c.aud !== env.GOOGLE_CLIENT_ID || !/^(https:\/\/)?accounts\.google\.com$/.test(c.iss) || !(c.exp > now()) || c.nonce !== nonce || !c.sub || !c.email || c.email_verified !== true) return bad('claims');
  const t = rand();
  const u = await env.DB.prepare('INSERT INTO users (uid, google, email, at) VALUES (?, ?, ?, ?) ON CONFLICT (google) DO UPDATE SET email = excluded.email RETURNING uid').bind(rand(16), c.sub, c.email, now()).first();
  await env.DB.batch([env.DB.prepare('DELETE FROM sessions WHERE ends < ?').bind(now()), env.DB.prepare('INSERT INTO sessions (id, uid, ends) VALUES (?, ?, ?)').bind(await sha(t), u.uid, now() + STAY)]);
  // Same tab: go straight back to the page they were on, where anything they were sending goes out.
  const res = new Response(null, { status: 302, headers: { ...SAFE, Location: '/' + (/^[a-z0-9-]{1,80}$/.test(back) ? back : '') + '?in=1' } });
  res.headers.append('Set-Cookie', setCookie(COOKIE, t, STAY)); res.headers.append('Set-Cookie', setCookie(FLOW, '', 0)); return res;
}
function page(title, text, h = {}, done = false) {
  const n = rand(16), js = `<script nonce="${n}">try{new BroadcastChannel('minwa').postMessage(${done ? "'in'" : "'failed'"})}catch(e){}${done ? 'setTimeout(function(){window.close()},300)' : ''}</script>`;
  return new Response(`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><style>body{margin:0;padding:32px 20px;font:17px/25px system-ui,sans-serif;color:#1D2024}h1{font-size:28px;line-height:34px;margin:0 0 10px}a{color:inherit}</style><h1>${title}</h1><p>${text}</p><p><a href="/">Open Minwa</a></p>${js}</html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8', ...SAFE, 'Content-Security-Policy': `default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${n}'; base-uri 'none'; frame-ancestors 'none'`, ...h } });
}

/* ---- everything under /api/ ---- */
async function api(req, env, url) {
  const [, , what, id] = url.pathname.split('/'), m = req.method, go = m + ' ' + what;
  if (go === 'GET login') return login(req, env, url);
  // Stripe's notices come from Stripe, not from a page, and are checked by their signature instead.
  if (go === 'POST stripe') { await tables(env.DB); return moneyApi(req, env, url, null); }
  // Changes are only taken from Minwa's own pages.
  if (m !== 'GET' && req.headers.get('Origin') !== url.origin) throw new Fail(403, 'wrong origin');
  await tables(env.DB);
  if (go === 'GET callback') return callback(req, env, url);
  const me = await who(req, env), need = ok => { if (!me) throw new Fail(401, 'sign in'); if (!ok) throw new Fail(403, 'not allowed'); };

  if (go === 'GET start') { // everything a page needs, in one request
    const list = (await env.DB.prepare('SELECT id, body FROM approved').all()).results.map(r => ({ id: r.id, v: JSON.parse(r.body) }));
    const sug = !me ? [] : (await (me.admin ? env.DB.prepare('SELECT uid, body FROM sug') : env.DB.prepare('SELECT uid, body FROM sug WHERE uid = ?').bind(me.uid)).all()).results.map(r => ({ id: r.uid, v: JSON.parse(r.body) }));
    const ads = me && me.admin ? (await env.DB.prepare('SELECT id, body FROM ads ORDER BY at DESC').all()).results.map(r => ({ id: r.id, v: JSON.parse(r.body) })) : [];
    return json({ me, approved: list, sug, ads, live: await liveAds(env.DB) });
  }
  if (go === 'POST signout') { await env.DB.prepare('DELETE FROM sessions WHERE id = ?').bind(await sha(cookie(req, COOKIE))).run(); return json({}, 200, { 'Set-Cookie': setCookie(COOKIE, '', 0) }); }
  if (go === 'DELETE me') { need(true); await env.DB.batch(['sug', 'sessions', 'users'].map(t => env.DB.prepare(`DELETE FROM ${t} WHERE uid = ?`).bind(me.uid))); return json({}, 200, { 'Set-Cookie': setCookie(COOKIE, '', 0) }); }
  const paid = await moneyApi(req, env, url, me); if (paid) return paid;
  if (!id || !KEY.test(id)) throw new Fail(404, 'not found');

  if (what === 'approved') {
    need(me && me.admin);
    if (m === 'DELETE') { await env.DB.prepare('DELETE FROM approved WHERE id = ?').bind(id).run(); return json({}); }
    if (m === 'PUT') {
      const v = await body(req); if (!plain(v)) throw new Fail(400, 'bad body'); const { link, okAt, ...rest } = v;
      if (typeof link !== 'string' || link.length > 100 || typeof okAt !== 'number') throw new Fail(400, 'bad body');
      await env.DB.prepare('INSERT INTO approved (id, body) VALUES (?, ?) ON CONFLICT (id) DO UPDATE SET body = excluded.body').bind(id, JSON.stringify({ ...entry('items', rest), link, okAt })).run(); return json({});
    }
  }
  if (what === 'ads') { // businesses asking about ads: anyone can send one, only admins read or remove them
    if (m === 'PUT') {
      const v = await body(req); if (!plain(v)) throw new Fail(400, 'bad body');
      const LIM = { biz: 200, who: 200, mail: 200, tel: 40, what: 2000, pages: 500 }, out = {};
      for (const k in v) { if (k === 'at') continue; if (!(k in LIM) || typeof v[k] !== 'string' || v[k].length > LIM[k]) throw new Fail(400, 'bad field ' + k); out[k] = v[k]; }
      if (!out.biz || !out.who || !out.what || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(out.mail || '')) throw new Fail(400, 'missing');
      const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM ads WHERE at > ?').bind(now() - 3600).first();
      if (recent && recent.n >= 30) throw new Fail(429, 'too many');
      const t = now(); out.at = t * 1000;
      const r = await env.DB.prepare('INSERT OR IGNORE INTO ads (id, body, at) VALUES (?, ?, ?)').bind(id, JSON.stringify(out), t).run();
      if (!r.meta || !r.meta.changes) throw new Fail(409, 'exists'); return json({});
    }
    need(me && me.admin);
    if (m === 'DELETE') { await env.DB.prepare('DELETE FROM ads WHERE id = ?').bind(id).run(); return json({}); }
  }
  if (what === 'sug') {
    need(me && (me.admin || me.uid === id));
    const old = async () => { const r = await env.DB.prepare('SELECT body FROM sug WHERE uid = ?').bind(id).first(); return r && JSON.parse(r.body); };
    if (m === 'GET') { const v = await old(); return json({ exists: !!v, v }); }
    if (m === 'DELETE') { await env.DB.prepare('DELETE FROM sug WHERE uid = ?').bind(id).run(); return json({}); }
    if (m === 'PUT') { await env.DB.prepare('INSERT INTO sug (uid, body) VALUES (?, ?) ON CONFLICT (uid) DO UPDATE SET body = excluded.body').bind(id, small(sheet(await body(req)))).run(); return json({}); }
    if (m === 'PATCH') {
      const v = sheet(await body(req)), was = await old(); if (!was) throw new Fail(404, 'missing');
      const add = JSON.stringify(v); if (add.length > MAX_BODY) throw new Fail(413, 'too long'); small(merge(was, v));
      // merged inside the database, so two people saving at once don't undo each other
      await env.DB.prepare('UPDATE sug SET body = json_patch(body, ?) WHERE uid = ?').bind(add, id).run(); return json({});
    }
  }
  throw new Fail(404, 'not found');
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname === 'www.minwa.org') { url.hostname = 'minwa.org'; return Response.redirect(url.toString(), 301); }
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    try { return await api(req, env, url); }
    catch (e) { const known = e instanceof Fail || (e && e.status && e.message); if (!known) console.error(e && e.stack || e); return json({ error: known ? e.message : 'server error' }, known ? e.status : 500); }
  },
  // Every Monday morning: the week's bills for ads.
  async scheduled(ev, env, ctx) { await tables(env.DB); ctx.waitUntil(weekly(env)); }
};
