// Paid ads for businesses, coffees from visitors, and the admin's view of both.
// Payments go through Stripe. Card details are typed on Stripe's own pages, so they never reach Minwa.
// Until STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET are set in the Cloudflare dashboard, paying is switched off
// and everything else still works.

const DAY = 86400, now = () => Math.floor(Date.now() / 1000);
const today = (t = now()) => new Date(t * 1000).toISOString().slice(0, 10);
const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const plain = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const ID = /^[A-Za-z0-9_-]{6,40}$/, PAGE = /^[a-z0-9]{1,40}$/;
export const CUP = 300; // one coffee, in cents
const PRICE = 50; // a tap, in cents, until the admin sets another price

export const MONEY_TABLES = [
  // one row per business account; body holds what the business typed
  'CREATE TABLE IF NOT EXISTS biz (id TEXT PRIMARY KEY, uid TEXT UNIQUE NOT NULL, body TEXT NOT NULL, status TEXT NOT NULL, at INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS pics (id TEXT PRIMARY KEY, type TEXT NOT NULL, data BLOB NOT NULL)',
  // views and taps, added up per business, page and day
  'CREATE TABLE IF NOT EXISTS stats (biz TEXT NOT NULL, day TEXT NOT NULL, page TEXT NOT NULL, views INTEGER NOT NULL DEFAULT 0, taps INTEGER NOT NULL DEFAULT 0, cents INTEGER NOT NULL DEFAULT 0, billed INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (biz, day, page))',
  // one tap a day from the same person counts once
  'CREATE TABLE IF NOT EXISTS seen (h TEXT PRIMARY KEY, at INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS bills (id TEXT PRIMARY KEY, biz TEXT NOT NULL, frm TEXT NOT NULL, upto TEXT NOT NULL, taps INTEGER NOT NULL, cents INTEGER NOT NULL, status TEXT NOT NULL, pi TEXT, receipt TEXT, at INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS gifts (id TEXT PRIMARY KEY, cents INTEGER NOT NULL, cups INTEGER NOT NULL, monthly INTEGER NOT NULL, name TEXT NOT NULL, note TEXT NOT NULL, status TEXT NOT NULL, session TEXT, at INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT NOT NULL)'
];

class Fail extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const json = (v, status = 200) => new Response(JSON.stringify(v), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' } });
const rand = (n = 12) => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(n)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const money = c => '$' + (c / 100).toFixed(2);

async function price(db) { const r = await db.prepare("SELECT v FROM settings WHERE k = 'price'").first(); return r ? +r.v : PRICE; }
const paysOn = env => !!(env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET);

/* ---- Stripe, called directly over HTTPS ---- */
function form(o, pre = '', out = new URLSearchParams()) {
  for (const k in o) { const key = pre ? `${pre}[${k}]` : k, v = o[k]; if (v === undefined || v === null) continue; if (typeof v === 'object') form(v, key, out); else out.append(key, String(v)); }
  return out;
}
async function stripe(env, m, path, o) {
  const r = await fetch((env.STRIPE_API || 'https://api.stripe.com') + '/v1/' + path, { method: m, headers: { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY, 'Content-Type': 'application/x-www-form-urlencoded' }, body: o ? form(o) : undefined });
  const v = await r.json(); if (!r.ok) { const e = new Fail(402, (v.error && v.error.message) || 'payment error'); e.stripe = v.error || {}; throw e; } return v;
}
// Stripe signs each event it sends; anything without a good signature is thrown away.
async function signed(env, req) {
  const raw = await req.text(), sig = req.headers.get('Stripe-Signature') || '';
  const t = (sig.match(/t=(\d+)/) || [])[1], v1 = [...sig.matchAll(/v1=([0-9a-f]+)/g)].map(x => x[1]);
  if (!t || !v1.length || Math.abs(now() - +t) > 300) throw new Fail(400, 'bad signature');
  const key = await crypto.subtle.importKey('raw', enc.encode(env.STRIPE_WEBHOOK_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const want = hex(await crypto.subtle.sign('HMAC', key, enc.encode(t + '.' + raw)));
  if (!v1.some(s => s.length === want.length && [...s].every((c, i) => c === want[i]))) throw new Fail(400, 'bad signature');
  return JSON.parse(raw);
}

/* ---- what a business may write ---- */
const LIM = { name: 80, culture: 80, address: 160, area: 60, link: 300, offer: 160, code: 20, until: 40 };
function bizBody(v, old = {}) {
  if (!plain(v)) throw new Fail(400, 'bad body'); const out = { ...old };
  for (const k in v) {
    if (k === 'pages') { if (!Array.isArray(v.pages) || v.pages.length > 30 || !v.pages.every(p => typeof p === 'string' && PAGE.test(p))) throw new Fail(400, 'bad pages'); out.pages = [...new Set(v.pages)]; continue; }
    if (k === 'daily') { if (!Number.isInteger(v.daily) || v.daily < 100 || v.daily > 100000) throw new Fail(400, 'bad budget'); out.daily = v.daily; continue; }
    if (!(k in LIM) || typeof v[k] !== 'string' || v[k].length > LIM[k]) throw new Fail(400, 'bad field ' + k);
    out[k] = v[k].trim();
  }
  if (out.link && !/^https:\/\/[^\s<>"']+$/i.test(out.link)) throw new Fail(400, 'link must start with https://');
  return out;
}
const ready = b => !!(b.name && b.culture && b.area && b.link && b.offer && b.pic && (b.pages || []).length && b.daily);
const shape = r => r && { id: r.id, status: r.status, at: r.at, ...JSON.parse(r.body) };
const STATUS = ['draft', 'review', 'live', 'paused', 'declined', 'unpaid'];

async function spentToday(db, ids) {
  if (!ids.length) return {};
  const r = await db.prepare(`SELECT biz, SUM(cents) AS c FROM stats WHERE day = ? AND biz IN (${ids.map(() => '?').join(',')}) GROUP BY biz`).bind(today(), ...ids).all();
  return Object.fromEntries(r.results.map(x => [x.biz, x.c]));
}
// The ads that should show right now: approved, not paused, card on file and under today's limit.
export async function liveAds(db) {
  const rows = (await db.prepare("SELECT id, body, status, at FROM biz WHERE status = 'live'").all()).results.map(shape).filter(b => b.pm || b.free);
  const spent = await spentToday(db, rows.map(b => b.id));
  return rows.filter(b => b.free || (spent[b.id] || 0) < b.daily).map(b => ({ id: b.id, v: { name: b.name, culture: b.culture, area: b.area, offer: b.offer, code: b.code || '', until: b.until || '', pages: b.pages } }));
}

async function totals(db, biz, days) {
  const from = today(now() - (days - 1) * DAY);
  const byDay = (await db.prepare('SELECT day, SUM(views) AS v, SUM(taps) AS t, SUM(cents) AS c FROM stats WHERE biz = ? AND day >= ? GROUP BY day ORDER BY day').bind(biz, from).all()).results;
  const byPage = (await db.prepare('SELECT page, SUM(views) AS v, SUM(taps) AS t, SUM(cents) AS c FROM stats WHERE biz = ? AND day >= ? GROUP BY page ORDER BY t DESC, v DESC').bind(biz, from).all()).results;
  const d = []; for (let i = days - 1; i >= 0; i--) { const k = today(now() - i * DAY), x = byDay.find(r => r.day === k) || {}; d.push({ day: k, v: x.v || 0, t: x.t || 0, c: x.c || 0 }); }
  const sum = k => d.reduce((a, x) => a + x[k], 0);
  return { days: d, pages: byPage.map(r => ({ page: r.page, v: r.v, t: r.t, c: r.c })), views: sum('v'), taps: sum('t'), cents: sum('c') };
}
async function owed(db, biz) { const r = await db.prepare('SELECT SUM(cents) AS c, SUM(taps) AS t FROM stats WHERE biz = ? AND billed = 0').bind(biz).first(); return { cents: (r && r.c) || 0, taps: (r && r.t) || 0 }; }

async function readBody(req, max = 400000) {
  if (!/^application\/json\b/.test(req.headers.get('Content-Type') || '')) throw new Fail(415, 'JSON only');
  const t = await req.text(); if (t.length > max) throw new Fail(413, 'too long');
  try { return JSON.parse(t); } catch (e) { throw new Fail(400, 'bad JSON'); }
}
async function ipHash(req, extra) {
  const ip = req.headers.get('CF-Connecting-IP') || req.headers.get('X-Forwarded-For') || 'x';
  return hex(await crypto.subtle.digest('SHA-256', enc.encode([ip, req.headers.get('User-Agent') || '', extra].join('|'))));
}

/* ---- the routes, all under /api/ ---- */
// Returns a Response, or null when the route isn't one of these.
export async function moneyApi(req, env, url, me) {
  const db = env.DB, m = req.method, p = url.pathname.split('/').slice(2), [what, a, b] = p;
  const need = ok => { if (!me) throw new Fail(401, 'sign in'); if (!ok) throw new Fail(403, 'not allowed'); };
  const back = path => url.origin + path;

  // A picture of a business's ad. Showing it on a page counts as one view of the ad.
  if (what === 'pic' && m === 'GET') {
    if (!ID.test(a || '')) throw new Fail(404, 'not found');
    const r = await db.prepare('SELECT type, data FROM pics WHERE id = ?').bind(a).first(); if (!r) throw new Fail(404, 'not found');
    const pg = url.searchParams.get('p') || '';
    if (PAGE.test(pg)) await db.prepare('INSERT INTO stats (biz, day, page, views) VALUES (?, ?, ?, 1) ON CONFLICT (biz, day, page) DO UPDATE SET views = views + 1').bind(a, today(), pg).run();
    return new Response(new Uint8Array(r.data), { headers: { 'Content-Type': r.type, 'Cache-Control': PAGE.test(pg) ? 'no-store' : 'private, max-age=300', 'X-Content-Type-Options': 'nosniff' } });
  }
  // A tap on an ad: counted (and charged) once a day per person, then on to the business's own link.
  if (what === 'tap' && m === 'GET') {
    if (!ID.test(a || '')) throw new Fail(404, 'not found');
    const r = shape(await db.prepare('SELECT id, body, status, at FROM biz WHERE id = ?').bind(a).first()); if (!r || !r.link) throw new Fail(404, 'not found');
    const pg = PAGE.test(url.searchParams.get('p') || '') ? url.searchParams.get('p') : 'other';
    const h = await ipHash(req, a + today()), first = await db.prepare('INSERT OR IGNORE INTO seen (h, at) VALUES (?, ?)').bind(h, now()).run();
    if (first.meta && first.meta.changes && r.status === 'live') {
      const spent = (await spentToday(db, [a]))[a] || 0, cost = r.free ? 0 : Math.max(0, Math.min(await price(db), r.daily - spent));
      await db.batch([
        db.prepare('INSERT INTO stats (biz, day, page, taps, cents) VALUES (?, ?, ?, 1, ?) ON CONFLICT (biz, day, page) DO UPDATE SET taps = taps + 1, cents = cents + excluded.cents').bind(a, today(), pg, cost),
        db.prepare('DELETE FROM seen WHERE at < ?').bind(now() - 2 * DAY)
      ]);
    }
    return new Response(null, { status: 302, headers: { Location: r.link, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
  }

  // Coffee: anyone can give, with or without an account.
  if (what === 'give') {
    if (m === 'GET' && ID.test(a || '')) { const g = await db.prepare('SELECT cups, monthly, name, status FROM gifts WHERE id = ?').bind(a).first(); if (!g) throw new Fail(404, 'not found'); return json(g); }
    if (m === 'POST' && !a) {
      const v = await readBody(req, 4000); if (!plain(v)) throw new Fail(400, 'bad body');
      const cups = v.cups, monthly = !!v.monthly, name = typeof v.name === 'string' ? v.name.trim().slice(0, 60) : '', note = typeof v.note === 'string' ? v.note.trim().slice(0, 300) : '';
      if (!Number.isInteger(cups) || cups < 1 || cups > 100) throw new Fail(400, 'bad amount');
      if (!paysOn(env)) throw new Fail(503, 'payments not set up');
      const recent = await db.prepare('SELECT COUNT(*) AS n FROM gifts WHERE at > ?').bind(now() - 3600).first(); if (recent && recent.n >= 60) throw new Fail(429, 'too many');
      const id = rand(), cents = cups * CUP, line = { price_data: { currency: 'usd', unit_amount: CUP, product_data: { name: 'A coffee for Minwa' }, ...(monthly ? { recurring: { interval: 'month' } } : {}) }, quantity: cups };
      const s = await stripe(env, 'POST', 'checkout/sessions', { mode: monthly ? 'subscription' : 'payment', line_items: [line], success_url: back('/give?thanks=' + id), cancel_url: back('/give?cups=' + cups), metadata: { gift: id }, ...(monthly ? { subscription_data: { metadata: { gift: id } } } : { payment_intent_data: { metadata: { gift: id } }, submit_type: 'donate' }) });
      await db.prepare('INSERT INTO gifts (id, cents, cups, monthly, name, note, status, session, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(id, cents, cups, monthly ? 1 : 0, name, note, 'started', s.id, now()).run();
      return json({ url: s.url });
    }
  }

  if (what === 'stripe' && m === 'POST') return stripeEvent(req, env);

  // The business's own account.
  if (what === 'biz') {
    need(true);
    const mine = async () => shape(await db.prepare('SELECT id, body, status, at FROM biz WHERE uid = ?').bind(me.uid).first());
    if (m === 'GET' && !a) {
      const bz = await mine(), pr = await price(db);
      if (!bz) return json({ me, biz: null, price: pr, pays: paysOn(env) });
      const bills = (await db.prepare('SELECT id, frm, upto, taps, cents, status, receipt FROM bills WHERE biz = ? ORDER BY at DESC LIMIT 52').bind(bz.id).all()).results;
      const days = Math.min(90, Math.max(7, +url.searchParams.get('days') || 30));
      const { pm, customer, ...pub } = bz;
      return json({ me, biz: { ...pub, card: !!pm }, price: pr, pays: paysOn(env), stats: await totals(db, bz.id, days), owed: await owed(db, bz.id), today: (await spentToday(db, [bz.id]))[bz.id] || 0, bills });
    }
    if (m === 'PUT' && !a) { // save what they typed; submit:true sends it for review
      const v = await readBody(req, 8000), { submit, ...rest } = v || {}; let bz = await mine();
      const body = bizBody(rest, bz ? (({ id, status, at, ...x }) => x)(bz) : {});
      let status = bz ? bz.status : 'draft';
      if (submit) { if (!ready(body)) throw new Fail(400, 'missing'); if (status !== 'live' || !bz) status = 'review'; }
      if (bz && status === 'live' && ['offer', 'code', 'until', 'name', 'link', 'culture', 'area'].some(k => k in rest && rest[k] !== bz[k])) status = 'review'; // new wording is checked again
      if (!bz) { const id = rand(); await db.prepare('INSERT INTO biz (id, uid, body, status, at) VALUES (?, ?, ?, ?, ?)').bind(id, me.uid, JSON.stringify(body), status, now()).run(); }
      else await db.prepare('UPDATE biz SET body = ?, status = ? WHERE id = ?').bind(JSON.stringify(body), status, bz.id).run();
      return json({ status });
    }
    const bz = await mine(); if (!bz) throw new Fail(404, 'no business');
    if (m === 'PUT' && a === 'pic') { // a small JPEG or PNG made in the browser
      const v = await readBody(req, 400000); const t = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec((v && v.data) || '');
      if (!t) throw new Fail(400, 'bad picture'); const bin = Uint8Array.from(atob(t[2]), c => c.charCodeAt(0)); if (bin.length > 280000) throw new Fail(413, 'too big');
      await db.batch([db.prepare('INSERT INTO pics (id, type, data) VALUES (?, ?, ?) ON CONFLICT (id) DO UPDATE SET type = excluded.type, data = excluded.data').bind(bz.id, t[1], bin), db.prepare('UPDATE biz SET body = json_set(body, \'$.pic\', 1) WHERE id = ?').bind(bz.id)]);
      return json({});
    }
    if (m === 'POST' && (a === 'pause' || a === 'resume')) {
      if (a === 'pause' && bz.status === 'live') await db.prepare("UPDATE biz SET status = 'paused' WHERE id = ?").bind(bz.id).run();
      if (a === 'resume' && bz.status === 'paused') await db.prepare("UPDATE biz SET status = 'live' WHERE id = ?").bind(bz.id).run();
      return json({});
    }
    if (m === 'POST' && a === 'card') { // add or change the card, on Stripe's page
      if (!paysOn(env)) throw new Fail(503, 'payments not set up');
      let cus = bz.customer; if (!cus) { cus = (await stripe(env, 'POST', 'customers', { email: me.email, name: bz.name || undefined, metadata: { biz: bz.id } })).id; await db.prepare("UPDATE biz SET body = json_set(body, '$.customer', ?) WHERE id = ?").bind(cus, bz.id).run(); }
      const s = await stripe(env, 'POST', 'checkout/sessions', { mode: 'setup', customer: cus, currency: 'usd', payment_method_types: ['card'], success_url: back('/business?card=1'), cancel_url: back('/business'), metadata: { biz: bz.id } });
      return json({ url: s.url });
    }
    if (m === 'DELETE' && !a) {
      await db.batch([db.prepare('DELETE FROM pics WHERE id = ?').bind(bz.id), db.prepare("UPDATE biz SET status = 'paused' WHERE id = ?").bind(bz.id)]);
      return json({});
    }
  }

  // The admin's dashboard: every business, coffees and bills.
  if (what === 'admin') {
    need(me && me.admin);
    if (m === 'GET' && !a) {
      const days = Math.min(90, Math.max(7, +url.searchParams.get('days') || 30)), from = today(now() - (days - 1) * DAY);
      const all = (await db.prepare('SELECT id, body, status, at FROM biz ORDER BY at DESC').all()).results.map(shape);
      const per = Object.fromEntries((await db.prepare('SELECT biz, SUM(views) AS v, SUM(taps) AS t, SUM(cents) AS c FROM stats WHERE day >= ? GROUP BY biz').bind(from).all()).results.map(r => [r.biz, r]));
      const unbilled = Object.fromEntries((await db.prepare('SELECT biz, SUM(cents) AS c FROM stats WHERE billed = 0 GROUP BY biz').all()).results.map(r => [r.biz, r.c]));
      const site = await (async () => { const d = (await db.prepare('SELECT day, SUM(views) AS v, SUM(taps) AS t, SUM(cents) AS c FROM stats WHERE day >= ? GROUP BY day').bind(from).all()).results; const out = []; for (let i = days - 1; i >= 0; i--) { const k = today(now() - i * DAY), x = d.find(r => r.day === k) || {}; out.push({ day: k, v: x.v || 0, t: x.t || 0, c: x.c || 0 }); } return out; })();
      const gifts = (await db.prepare("SELECT id, cents, cups, monthly, name, note, status, at FROM gifts WHERE status != 'started' ORDER BY at DESC LIMIT 200").all()).results;
      const giftSum = (await db.prepare("SELECT SUM(cents) AS c, COUNT(*) AS n FROM gifts WHERE status = 'paid' AND at >= ?").bind(now() - days * DAY).first()) || {};
      const bills = (await db.prepare('SELECT b.id, b.biz, b.frm, b.upto, b.taps, b.cents, b.status, b.receipt, b.at FROM bills b ORDER BY b.at DESC LIMIT 200').all()).results;
      const paid = (await db.prepare("SELECT SUM(cents) AS c FROM bills WHERE status = 'paid' AND at >= ?").bind(now() - days * DAY).first()) || {};
      return json({ price: await price(db), pays: paysOn(env), days, site, gifts, giftSum: { cents: giftSum.c || 0, n: giftSum.n || 0 }, adsPaid: paid.c || 0, bills,
        biz: all.map(({ pm, customer, ...b }) => ({ ...b, card: !!pm, v: (per[b.id] || {}).v || 0, t: (per[b.id] || {}).t || 0, c: (per[b.id] || {}).c || 0, owed: unbilled[b.id] || 0 })) });
    }
    if (m === 'PUT' && a === 'price') { const v = await readBody(req, 200); if (!plain(v) || !Number.isInteger(v.cents) || v.cents < 1 || v.cents > 10000) throw new Fail(400, 'bad price'); await db.prepare("INSERT INTO settings (k, v) VALUES ('price', ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v").bind(String(v.cents)).run(); return json({}); }
    if (m === 'PUT' && a === 'biz' && ID.test(b || '')) { // approve, decline, pause or resume an ad
      const v = await readBody(req, 2000); if (!plain(v) || !STATUS.includes(v.status)) throw new Fail(400, 'bad status');
      const why = typeof v.why === 'string' ? v.why.slice(0, 300) : '', free = v.free === true ? 1 : 0; // free: the admin lets this ad run without charging
      const r = await db.prepare("UPDATE biz SET status = ?, body = json_set(body, '$.why', ?, '$.free', ?) WHERE id = ?").bind(v.status, why, free, b).run();
      if (!r.meta || !r.meta.changes) throw new Fail(404, 'not found'); return json({});
    }
    if (m === 'POST' && a === 'bill' && ID.test(b || '')) { const r = await billOne(env, b, true); return json(r); }
  }
  return null;
}

/* ---- Stripe telling us what happened ---- */
async function stripeEvent(req, env) {
  if (!paysOn(env)) throw new Fail(503, 'payments not set up');
  const e = await signed(env, req), o = e.data && e.data.object || {}, db = env.DB;
  if (e.type === 'checkout.session.completed') {
    const md = o.metadata || {};
    if (md.gift) await db.prepare("UPDATE gifts SET status = 'paid' WHERE id = ? AND session = ?").bind(md.gift, o.id).run();
    if (md.biz && o.mode === 'setup' && o.setup_intent) {
      const si = await stripe(env, 'GET', 'setup_intents/' + o.setup_intent), pm = await stripe(env, 'GET', 'payment_methods/' + si.payment_method);
      const card = pm.card ? (pm.card.brand.charAt(0).toUpperCase() + pm.card.brand.slice(1)) + ' ending ' + pm.card.last4 : 'Card on file';
      await db.prepare("UPDATE biz SET body = json_set(body, '$.pm', ?, '$.cardName', ?), status = CASE WHEN status = 'unpaid' THEN 'live' ELSE status END WHERE id = ?").bind(pm.id, card, md.biz).run();
      await stripe(env, 'POST', 'customers/' + o.customer, { invoice_settings: { default_payment_method: pm.id } }).catch(() => {});
    }
  }
  if (e.type === 'invoice.paid' && o.subscription_details && (o.subscription_details.metadata || {}).gift && o.billing_reason === 'subscription_cycle') { // a monthly coffee, the months after the first
    const g = await db.prepare('SELECT cups, name FROM gifts WHERE id = ?').bind(o.subscription_details.metadata.gift).first();
    if (g) await db.prepare('INSERT OR IGNORE INTO gifts (id, cents, cups, monthly, name, note, status, session, at) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?)').bind('i' + o.id.slice(-30), o.amount_paid, g.cups, g.name, '', 'paid', o.id, now()).run();
  }
  if (e.type === 'charge.succeeded' && o.payment_intent && (o.metadata || {}).bill) await db.prepare("UPDATE bills SET status = 'paid', receipt = ? WHERE id = ?").bind(o.receipt_url || '', o.metadata.bill).run();
  if (e.type === 'payment_intent.payment_failed' && (o.metadata || {}).bill) await failBill(db, o.metadata.bill);
  return json({ ok: true });
}
async function failBill(db, id) {
  const r = await db.prepare('SELECT biz FROM bills WHERE id = ?').bind(id).first(); if (!r) return;
  await db.batch([db.prepare("UPDATE bills SET status = 'failed' WHERE id = ?").bind(id), db.prepare("UPDATE biz SET status = 'unpaid' WHERE id = ? AND status = 'live'").bind(r.biz)]);
}

/* ---- the weekly bill: every Monday, each business pays for the taps since its last bill ---- */
async function billOne(env, bizId, all = false) { // all: the admin's "bill now", which takes today's taps too
  const db = env.DB, bz = shape(await db.prepare('SELECT id, body, status, at FROM biz WHERE id = ?').bind(bizId).first()); if (!bz) throw new Fail(404, 'not found');
  const upto = today(now() - (all ? 0 : DAY)), r = await db.prepare('SELECT MIN(day) AS a, SUM(taps) AS t, SUM(cents) AS c FROM stats WHERE biz = ? AND billed = 0 AND day <= ?').bind(bz.id, upto).first();
  if (!r || !r.c) { await db.prepare('UPDATE stats SET billed = 1 WHERE biz = ? AND billed = 0 AND day <= ? AND cents = 0').bind(bz.id, upto).run(); return { charged: 0 }; }
  if (r.c < 50) return { charged: 0, waiting: r.c }; // Stripe's smallest charge; it rolls into next week
  const id = rand();
  await db.batch([db.prepare('INSERT INTO bills (id, biz, frm, upto, taps, cents, status, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(id, bz.id, r.a, upto, r.t, r.c, 'due', now()), db.prepare('UPDATE stats SET billed = 1 WHERE biz = ? AND billed = 0 AND day <= ?').bind(bz.id, upto)]);
  if (!paysOn(env) || !bz.pm || !bz.customer) { await failBill(db, id); return { charged: 0, failed: true }; }
  try {
    const pi = await stripe(env, 'POST', 'payment_intents', { amount: r.c, currency: 'usd', customer: bz.customer, payment_method: bz.pm, off_session: true, confirm: true, description: 'Minwa ad taps ' + r.a + ' to ' + upto, metadata: { bill: id, biz: bz.id } });
    await db.prepare('UPDATE bills SET pi = ? WHERE id = ?').bind(pi.id, id).run();
    return { charged: r.c, bill: id };
  } catch (e) { await failBill(db, id); return { charged: 0, failed: true }; }
}
export async function weekly(env) {
  const ids = (await env.DB.prepare("SELECT DISTINCT biz FROM stats WHERE billed = 0 AND cents > 0").all()).results.map(r => r.biz);
  for (const id of ids) { try { await billOne(env, id); } catch (e) { console.error('bill', id, e && e.message); } }
}
export { money };
