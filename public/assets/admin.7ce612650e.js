// Minwa admin: the same view a business has, for every business at once, plus coffees and bills.
(() => {
  const app = document.getElementById('app'), tabsEl = document.getElementById('tabs'), side = document.getElementById('side');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
  const money = c => '$' + (c / 100).toFixed(2), dollars = c => '$' + Math.round(c / 100).toLocaleString();
  const date = t => new Date(t * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const api = async (m, p, v) => { const r = await fetch('/api/' + p, { method: m, cache: 'no-store', headers: v === undefined ? {} : { 'Content-Type': 'application/json' }, body: v === undefined ? undefined : JSON.stringify(v) }); const d = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(d.error || 'error'); e.status = r.status; throw e; } return d; };
  let D = null, M = { pages: [], cultures: [] }, tab = 'over', days = 30, open = null, filt = 'all';
  const ST = { draft: 'Not sent', review: 'Waiting for review', live: 'Live', paused: 'Paused', declined: 'Declined', unpaid: 'Payment failed' };
  const pageName = id => (M.pages.find(p => p.id === id) || {}).name || id;
  const code = n => (M.cultures.find(c => c.n === n) || {}).c || '';
  const flag = n => code(n) ? '<img class="fl" src="/assets/f/' + esc(code(n)) + '.svg" alt="" width="24" height="16" style="border-radius:2px;outline:1px solid #C7CBD1">' : '';

  async function load() {
    try { D = await api('GET', 'admin?days=' + days); }
    catch (e) {
      tabsEl.classList.add('hide');
      if (e.status === 401) { app.innerHTML = '<h1>Minwa admin</h1><p class="muted">Sign in with the admin Google account.</p><button class="btn" id="in">Sign in with Google</button>'; $('#in').onclick = () => location.assign('/api/login?back=admin'); return; }
      app.innerHTML = e.status === 403 ? '<h1>Not an admin</h1><p class="muted">This account can’t open the admin dashboard.</p><a class="btn" href="/">Back to Minwa</a>' : '<div class="alert" role="alert">The dashboard didn’t load. Please try again.</div>'; return;
    }
    draw();
  }
  function nav() {
    const waiting = D.biz.filter(b => b.status === 'review').length;
    const T = [['over', 'Overview'], ['ads', 'Ads' + (waiting ? ' (' + waiting + ')' : '')], ['coffee', 'Coffee'], ['bill', 'Billing']];
    side.querySelectorAll('button').forEach(b => b.remove());
    T.forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.dataset.t = t[0]; b.textContent = t[1]; if (tab === t[0]) b.setAttribute('aria-current', 'page'); side.appendChild(b); });
    tabsEl.style.gridTemplateColumns = 'repeat(4,minmax(0,1fr))';
    tabsEl.innerHTML = T.map(t => '<button type="button" data-t="' + t[0] + '"' + (tab === t[0] ? ' aria-current="page"' : '') + '>' + esc(t[1]) + '</button>').join(''); tabsEl.classList.remove('hide');
    [...tabsEl.querySelectorAll('button'), ...side.querySelectorAll('button')].forEach(b => b.onclick = () => { tab = b.dataset.t; open = null; draw(); window.scrollTo(0, 0); });
  }
  const range = () => '<div role="group" aria-label="Time range" class="row" style="gap:6px">' + [7, 30, 90].map(n => '<button type="button" class="pick" data-days="' + n + '" aria-pressed="' + (days === n) + '" style="min-height:44px;padding:0 14px;font-size:14px">' + n + ' days</button>').join('') + '</div>';
  const bars = (list, key, label) => { const mx = Math.max(1, ...list.map(d => d[key])); return '<div class="bars" role="img" aria-label="' + esc(label) + '">' + list.map(d => '<i title="' + esc(d.day + ': ' + d[key]) + '" style="height:' + Math.round(d[key] / mx * 100) + '%"></i>').join('') + '</div><div class="row hint" style="justify-content:space-between"><span>' + list[0].day.slice(5) + '</span><span>Today</span></div>'; };
  const adCard = b => '<div class="ad"><span class="sp">Sponsored</span><div class="row">' + (b.pic ? '<img src="/api/pic/' + esc(b.id) + '" alt="">' : '<span class="ph"></span>') + '<div class="grow"><div class="row" style="gap:8px;font-size:17px;font-weight:700">' + flag(b.culture) + esc(b.name || 'No name yet') + '</div><div class="hint" style="font-size:14px">' + esc(b.area) + '</div></div></div><div style="font-size:15px;line-height:21px">' + esc(b.offer) + '</div>' + (b.code ? '<div class="row" style="gap:10px"><span class="code">' + esc(b.code) + '</span>' + (b.until ? '<span class="hint">Good through ' + esc(b.until) + '</span>' : '') + '</div>' : '') + '</div>';

  function draw() {
    nav(); let h = '';
    if (tab === 'over') {
      const s = D.site, sum = k => s.reduce((a, x) => a + x[k], 0), live = D.biz.filter(b => b.status === 'live').length;
      h = '<div class="row" style="justify-content:space-between;flex-wrap:wrap"><h1>Overview</h1>' + range() + '</div>'
        + (D.pays ? '' : '<div class="alert">Payments are off until the Stripe keys are added in Cloudflare. Ads and coffees can’t be paid yet.</div>')
        + '<div class="grid g4"><div class="stat"><div>Ad taps</div><div>' + sum('t').toLocaleString() + '</div></div><div class="stat"><div>Ad views</div><div>' + sum('v').toLocaleString() + '</div></div><div class="stat"><div>Ads earned</div><div>' + dollars(sum('c')) + '</div></div><div class="stat"><div>Coffees</div><div>' + dollars(D.giftSum.cents) + '</div></div></div>'
        + '<div class="card" style="display:flex;flex-direction:column;gap:10px"><div class="row" style="justify-content:space-between"><h2>Ad taps each day</h2><span class="hint">' + live + ' live ' + (live === 1 ? 'ad' : 'ads') + ' · ' + money(D.price) + ' a tap</span></div>' + bars(s, 't', 'Ad taps each day') + '</div>'
        + '<div class="grid g2"><div class="card"><h2>Waiting for review</h2><div class="list" style="margin-top:8px">' + (D.biz.filter(b => b.status === 'review').map(b => '<div><span class="dot review"></span><span class="grow">' + esc(b.name) + '</span><button class="link" data-open="' + esc(b.id) + '">Review</button></div>').join('') || '<div class="muted">Nothing waiting.</div>') + '</div></div>'
        + '<div class="card"><h2>Latest coffees</h2><div class="list" style="margin-top:8px">' + (D.gifts.slice(0, 5).map(g => '<div><span class="grow">' + esc(g.name || 'Someone') + (g.monthly ? ' · monthly' : '') + '</span><b>' + money(g.cents) + '</b></div>').join('') || '<div class="muted">No coffees yet.</div>') + '</div></div></div>'
        + '<p class="hint">Paid by businesses so far in these ' + days + ' days: ' + money(D.adsPaid) + '. Coffees: ' + D.giftSum.n + '.</p>';
    }
    if (tab === 'ads' && !open) {
      const F = [['all', 'All'], ['review', 'Waiting'], ['live', 'Live'], ['paused', 'Paused'], ['unpaid', 'Payment failed'], ['declined', 'Declined']];
      const rows = D.biz.filter(b => filt === 'all' || b.status === filt);
      h = '<div class="row" style="justify-content:space-between;flex-wrap:wrap"><h1>Ads</h1>' + range() + '</div><div class="row" style="flex-wrap:wrap;gap:6px" role="group" aria-label="Show">' + F.map(f => '<button type="button" class="pick" data-f="' + f[0] + '" aria-pressed="' + (filt === f[0]) + '" style="min-height:44px;padding:0 14px;font-size:14px">' + f[1] + '</button>').join('') + '</div>'
        + (rows.length ? '<div class="card scroll"><table><thead><tr><th>Business</th><th>Status</th><th>Views</th><th>Taps</th><th>Spent</th><th>Not billed</th><th></th></tr></thead><tbody>' + rows.map(b => '<tr><td><div class="row" style="gap:8px">' + flag(b.culture) + '<b>' + esc(b.name || 'No name yet') + '</b></div><div class="hint">' + esc(b.area) + '</div></td><td><span class="row" style="gap:6px"><span class="dot ' + esc(b.status) + '"></span>' + esc(ST[b.status] || b.status) + (b.free ? ' · free' : '') + (!b.card && !b.free ? ' · no card' : '') + '</span></td><td>' + b.v + '</td><td>' + b.t + '</td><td>' + money(b.c) + '</td><td>' + money(b.owed) + '</td><td><button class="link" data-open="' + esc(b.id) + '">Open</button></td></tr>').join('') + '</tbody></table></div>' : '<p class="muted">No ads here.</p>');
    }
    if (tab === 'ads' && open) {
      const b = D.biz.find(x => x.id === open); if (!b) { open = null; return draw(); }
      h = '<button class="link" id="back" style="text-decoration:none;align-self:flex-start;font-size:16px">‹ All ads</button><div class="row" style="justify-content:space-between;flex-wrap:wrap"><h1>' + esc(b.name || 'No name yet') + '</h1><span class="row" style="gap:6px"><span class="dot ' + esc(b.status) + '"></span>' + esc(ST[b.status]) + '</span></div>'
        + '<div class="grid g2" style="align-items:start"><div style="display:flex;flex-direction:column;gap:12px">' + adCard(b) + '<div class="card" style="font-size:15px;line-height:22px"><div><span class="muted">Culture:</span> ' + esc(b.culture) + '</div><div><span class="muted">Address:</span> ' + esc(b.address || '—') + '</div><div style="overflow-wrap:anywhere"><span class="muted">Tap goes to:</span> <a href="' + esc(b.link) + '" target="_blank" rel="noopener nofollow">' + esc(b.link) + '</a></div><div><span class="muted">Daily limit:</span> ' + dollars(b.daily || 0) + '</div><div><span class="muted">Card:</span> ' + (b.card ? esc(b.cardName || 'On file') : 'None yet') + '</div><div><span class="muted">Signed up:</span> ' + date(b.at) + '</div></div></div>'
        + '<div style="display:flex;flex-direction:column;gap:12px"><div class="grid g3"><div class="stat"><div>Taps</div><div>' + b.t + '</div></div><div class="stat"><div>Views</div><div>' + b.v + '</div></div><div class="stat"><div>Spent</div><div>' + dollars(b.c) + '</div></div></div>'
        + '<div class="card"><h2>Pages</h2><div class="list" style="margin-top:8px">' + (b.pages || []).map(p => '<div><a class="grow" href="/' + esc(p) + '" target="_blank" rel="noopener">' + esc(pageName(p)) + '</a></div>').join('') + '</div></div>'
        + '<div class="card" style="display:flex;flex-direction:column;gap:10px"><h2>Decide</h2><label class="f">Reason, if you decline (the business sees it)<input id="why" maxlength="300" value="' + esc(b.why || '') + '"></label><label class="row" style="font-size:15px;min-height:44px"><input type="checkbox" id="free"' + (b.free ? ' checked' : '') + ' style="width:20px;height:20px;min-height:0;margin:0;accent-color:#1D2024">Run this ad for free</label><div id="err" class="alert hide" role="alert"></div>'
        + '<div class="grid g2"><button class="btn" data-s="live">' + (b.status === 'live' ? 'Keep live' : 'Approve') + '</button><button class="btn o" data-s="declined" style="width:100%">Decline</button><button class="btn o" data-s="paused" style="width:100%">Pause</button><button class="btn o" id="billnow" style="width:100%">Bill now (' + money(b.owed) + ')</button></div></div></div></div>';
    }
    if (tab === 'coffee') {
      h = '<div class="row" style="justify-content:space-between;flex-wrap:wrap"><h1>Coffee</h1>' + range() + '</div><div class="grid g2"><div class="stat"><div>Given in ' + days + ' days</div><div>' + money(D.giftSum.cents) + '</div></div><div class="stat"><div>Coffees</div><div>' + D.giftSum.n + '</div></div></div>'
        + (D.gifts.length ? '<div class="card scroll"><table><thead><tr><th>Date</th><th>From</th><th>Coffees</th><th>Amount</th><th>Note</th></tr></thead><tbody>' + D.gifts.map(g => '<tr><td>' + date(g.at) + '</td><td>' + esc(g.name || 'Someone') + '</td><td>' + g.cups + (g.monthly ? ' a month' : '') + '</td><td>' + money(g.cents) + '</td><td style="max-width:320px">' + esc(g.note) + '</td></tr>').join('') + '</tbody></table></div>' : '<p class="muted">No coffees yet.</p>');
    }
    if (tab === 'bill') {
      const nameOf = id => (D.biz.find(b => b.id === id) || {}).name || id;
      h = '<h1>Billing</h1><div class="card" style="display:flex;flex-direction:column;gap:10px"><h2>Price of a tap</h2><div class="row"><label class="f grow">In dollars<input id="price" type="number" min="0.01" max="100" step="0.01" value="' + (D.price / 100).toFixed(2) + '"></label><button class="btn" id="setPrice" style="width:auto;align-self:flex-end">Save</button></div><p class="hint">New taps are charged at this price. Taps already made keep their price.</p><div id="err" class="alert hide" role="alert"></div></div>'
        + '<p class="hint">Businesses are billed every Monday for the week before. A failed payment stops that ad until the business updates its card.</p>'
        + (D.bills.length ? '<div class="card scroll"><table><thead><tr><th>Business</th><th>Week</th><th>Taps</th><th>Amount</th><th>Status</th></tr></thead><tbody>' + D.bills.map(x => '<tr><td>' + esc(nameOf(x.biz)) + '</td><td>' + esc(x.frm.slice(5) + ' to ' + x.upto.slice(5)) + '</td><td>' + x.taps + '</td><td>' + money(x.cents) + '</td><td>' + (x.status === 'paid' && x.receipt ? '<a href="' + esc(x.receipt) + '" target="_blank" rel="noopener">Paid</a>' : esc({ due: 'Charging', failed: 'Failed', paid: 'Paid' }[x.status] || x.status)) + '</td></tr>').join('') + '</tbody></table></div>' : '<p class="muted">No bills yet.</p>');
    }
    app.innerHTML = h;
    const err = t => { const e = $('#err'); if (e) { e.textContent = t; e.classList.toggle('hide', !t); } };
    $$('[data-days]').forEach(x => x.onclick = () => { days = +x.dataset.days; load(); });
    $$('[data-f]').forEach(x => x.onclick = () => { filt = x.dataset.f; draw(); });
    $$('[data-open]').forEach(x => x.onclick = () => { tab = 'ads'; open = x.dataset.open; draw(); window.scrollTo(0, 0); });
    if ($('#back')) $('#back').onclick = () => { open = null; draw(); };
    $$('[data-s]').forEach(x => x.onclick = async () => { const why = $('#why').value.trim(); if (x.dataset.s === 'declined' && !why) return err('Write a reason so the business knows what to fix.'); try { await api('PUT', 'admin/biz/' + open, { status: x.dataset.s, why: x.dataset.s === 'declined' ? why : '', free: $('#free').checked }); load(); } catch (e) { err('That didn’t save. Please try again.'); } });
    if ($('#billnow')) $('#billnow').onclick = async () => { try { const r = await api('POST', 'admin/bill/' + open); err(r.failed ? 'The charge didn’t go through. The ad is stopped until the card is updated.' : r.charged ? '' : 'Nothing to bill yet (under 50 cents, or no taps).'); if (!r.failed) load(); } catch (e) { err('Billing didn’t work.'); } };
    if ($('#setPrice')) $('#setPrice').onclick = async () => { const c = Math.round(parseFloat($('#price').value) * 100); if (!(c >= 1 && c <= 10000)) return err('Enter a price between $0.01 and $100.'); try { await api('PUT', 'admin/price', { cents: c }); load(); } catch (e) { err('That didn’t save.'); } };
  }
  const MJ = document.currentScript && document.currentScript.dataset.m;
  fetch(MJ).then(r => r.json()).then(m => { M = m; }).catch(() => {}).finally(() => { if (new URLSearchParams(location.search).has('in')) history.replaceState(null, '', '/admin'); load(); });
})();
