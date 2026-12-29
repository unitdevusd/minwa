// Minwa for business: a business signs up, makes an ad, picks pages, sets a budget, then watches its stats and bills.
(() => {
  const app = document.getElementById('app'), tabsEl = document.getElementById('tabs'), side = document.getElementById('side');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
  const money = c => '$' + (c / 100).toFixed(2), dollars = c => '$' + Math.round(c / 100);
  const api = async (m, p, v) => { const r = await fetch('/api/' + p, { method: m, cache: 'no-store', headers: v === undefined ? {} : { 'Content-Type': 'application/json' }, body: v === undefined ? undefined : JSON.stringify(v) }); const d = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(d.error || 'error'); e.status = r.status; throw e; } return d; };
  const signIn = () => location.assign('/api/login?back=business');
  let D = null, M = { cultures: [], pages: [] }, step = 1, tab = 'stats', days = 30, form = {}, msg = '';
  const LOGO = '<svg aria-hidden="true" width="28" height="24" viewBox="5 17 86 74"><path d="M18 32a11 11 0 0 1 22 0M56 32a11 11 0 0 1 22 0" fill="none" stroke="#1D2024" stroke-width="10" stroke-linecap="round"/><path d="M8 46h80c0 20-11 32-26 35v7H34v-7C19 78 8 66 8 46z" fill="#1D2024"/></svg>';
  const code = n => (M.cultures.find(c => c.n === n) || {}).c || '';
  const flag = n => code(n) ? '<img class="fl" src="/assets/f/' + esc(code(n)) + '.svg" alt="" width="24" height="16" style="border-radius:2px;outline:1px solid #C7CBD1">' : '';
  const pageName = id => (M.pages.find(p => p.id === id) || {}).name || id;
  const back = (to, label = 'Back') => '<button type="button" class="link" data-step="' + to + '" style="text-decoration:none;font-size:16px">‹ ' + label + '</button>';
  const bar = n => '<div class="steps" aria-label="Step ' + n + ' of 4"><i style="width:' + n * 25 + '%"></i></div>';
  const field = (k, label, ph = '', hint = '', type = 'text', max = 160) => '<label class="f">' + label + '<input data-k="' + k + '" type="' + type + '" maxlength="' + max + '" value="' + esc(form[k]) + '" placeholder="' + esc(ph) + '">' + (hint ? '<span class="hint">' + hint + '</span>' : '') + '</label>';
  const preview = () => '<div class="box" style="padding:14px"><div class="ad"><span class="sp">Sponsored</span><div class="row">' + (form.pic ? '<img src="/api/pic/' + esc(D.biz.id) + '?v=' + (form.picV || 0) + '" alt="">' : '<span class="ph"></span>') + '<div class="grow"><div class="row" style="gap:8px;font-size:17px;font-weight:700">' + flag(form.culture) + esc(form.name || 'Your business') + '</div><div class="hint" style="font-size:14px">' + esc(form.area || 'Your neighborhood · Your city') + '</div></div></div><div style="font-size:15px;line-height:21px">' + esc(form.offer || 'Your offer') + '</div>' + (form.code ? '<div class="row" style="gap:10px"><span class="code">' + esc(form.code) + '</span>' + (form.until ? '<span class="hint">Good through ' + esc(form.until) + '</span>' : '') + '</div>' : '') + '</div></div>';
  const statusLine = b => ({ draft: ['', 'Not sent yet'], review: ['review', 'In review. We’ll email you when it’s approved.'], live: ['live', 'Live on ' + b.pages.length + (b.pages.length === 1 ? ' page' : ' pages')], paused: ['', 'Paused, not showing'], declined: ['declined', 'Not approved' + (b.why ? ': ' + b.why : '')], unpaid: ['unpaid', 'Stopped: your last payment didn’t go through'] }[b.status] || ['', b.status]);

  // pull what the page needs, then draw
  async function load() {
    try { D = await api('GET', 'biz?days=' + days); }
    catch (e) { if (e.status === 401) { D = null; return draw(); } app.innerHTML = '<div class="alert" role="alert">Minwa couldn’t load your account. Please try again.</div>'; return; }
    if (D.biz) form = { ...D.biz, pages: [...(D.biz.pages || [])], daily: D.biz.daily || 1000 }; else form = { pages: [], daily: 1000 };
    if (!D.biz || D.biz.status === 'draft') step = Math.max(1, step); else step = 0;
    draw();
  }

  function draw() {
    msg = ''; tabsEl.classList.add('hide'); side.querySelectorAll('button').forEach(b => b.remove());
    if (!D) return out();
    if (step >= 1) return [one, two, three, four][step - 1]();
    if (step === -1) return sent();
    return dash();
  }
  function out() {
    app.innerHTML = '<h1 style="font-size:34px;line-height:38px;letter-spacing:-.8px">Show your business to people reading about your culture</h1><p class="muted" style="font-size:17px;line-height:25px">Your ad sits halfway down Minwa pages about food and eating. You pay only when someone taps it.</p>'
      + [['Make your ad', 'Your photo, your offer and a code for the counter.'], ['Pick the pages', 'Choose the customs and cultures that fit what you serve.'], ['Set a budget', 'A daily limit you can change or pause any time.']].map((x, i) => '<div class="row" style="align-items:flex-start;gap:14px"><span style="flex-shrink:0;width:32px;height:32px;border-radius:50%;background:#1D2024;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center">' + (i + 1) + '</span><div><div style="font-size:17px;font-weight:700;line-height:24px">' + x[0] + '</div><div class="muted" style="font-size:15px;line-height:22px">' + x[1] + '</div></div></div>').join('')
      + '<div class="box"><div class="hint" style="font-weight:700;text-transform:uppercase;letter-spacing:.6px">Price</div><div style="font-size:22px;font-weight:800" id="pr">Pay per tap</div><div class="hint" style="font-size:14px">No sign-up fee. Views are free.</div></div>'
      + '<button class="btn" id="go">Get started</button><button class="link" id="have" style="align-self:center">I already have an ad</button>'
      + '<p class="hint" style="text-align:center">You sign in with Google. We only ask it for your email.</p>';
    $('#go').onclick = signIn; $('#have').onclick = signIn;
  }
  const collect = () => $$('[data-k]').forEach(i => { form[i.dataset.k] = i.value; });
  async function save(extra = {}) { collect(); const { id, status, at, why, card, cardName, free, pic, picV, ...v } = { ...form, ...extra }; return api('PUT', 'biz', v); }
  const err = t => { const e = $('#err'); if (e) { e.textContent = t; e.classList.toggle('hide', !t); } };
  const go = async (n, check) => { collect(); if (check) { const t = check(); if (t) return err(t); } try { await save(); D = await api('GET', 'biz?days=' + days); form.pic = D.biz && D.biz.pic; step = n; draw(); window.scrollTo(0, 0); } catch (e) { err(e.message === 'link must start with https://' ? 'The link needs to start with https://' : 'That didn’t save. Please try again.'); } };
  const wire = () => { $$('[data-step]').forEach(b => b.onclick = () => { collect(); step = +b.dataset.step; draw(); }); };

  function one() {
    app.innerHTML = '<div class="row" style="justify-content:space-between">' + back(0, 'Cancel').replace('data-step="0"', 'id="cancel"') + '<span class="muted" style="font-size:14px">Step 1 of 4</span></div>' + bar(1) + '<h1>Your business</h1>'
      + '<div class="row"><div id="ph" style="width:84px;height:84px;border-radius:12px;background:#EEF0F2;overflow:hidden;flex-shrink:0">' + (form.pic && D.biz ? '<img src="/api/pic/' + esc(D.biz.id) + '?v=' + Date.now() + '" alt="Your photo" style="width:84px;height:84px;object-fit:cover">' : '') + '</div><div style="display:flex;flex-direction:column;gap:4px"><label class="btn o" style="cursor:pointer">' + (form.pic ? 'Change photo' : 'Add a photo') + '<input type="file" id="file" accept="image/*" class="sr"></label><span class="hint">Your food or your storefront</span></div></div>'
      + field('name', 'Business name', 'Abol Ethiopian Café', '', 'text', 80)
      + '<label class="f">Which culture’s food?<input data-k="culture" list="cl" maxlength="80" value="' + esc(form.culture) + '" placeholder="Start typing, like Ethiopian"><datalist id="cl">' + M.cultures.map(c => '<option value="' + esc(c.n) + '">').join('') + '</datalist><span class="hint">Its flag shows on your ad.</span></label>'
      + field('area', 'Neighborhood and city', 'Pacific Ave · Stockton', 'Shown under your name.', 'text', 60)
      + field('address', 'Street address (optional)', '1234 Pacific Ave, Stockton, CA', '', 'text', 160)
      + field('link', 'Where a tap goes', 'https://your-website.com', 'Your website, menu or map link. It must start with https://', 'url', 300)
      + '<div id="err" class="alert hide" role="alert"></div><button class="btn" id="next">Next</button>';
    wire(); $('#cancel').onclick = () => { if (D.biz && D.biz.status !== 'draft') { step = 0; draw(); } else location.assign('/'); };
    $('#file').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { collect(); if (!D.biz) { await save(); D = await api('GET', 'biz'); } await api('PUT', 'biz/pic', { data: await shrink(f) }); form.pic = 1; one(); } catch (x) { err(x.status === 413 ? 'That photo is too big. Try a smaller one.' : 'That photo didn’t upload. Try another one.'); } };
    $('#next').onclick = () => go(2, () => !form.name.trim() ? 'Add your business name.' : !M.cultures.some(c => c.n === form.culture) ? 'Pick a culture from the list.' : !form.area.trim() ? 'Add your neighborhood and city.' : !/^https:\/\//i.test(form.link.trim()) ? 'Add the link a tap goes to, starting with https://' : !form.pic ? 'Add a photo of your food or your storefront.' : '');
  }
  // photos are made small in the browser before they're sent
  const shrink = f => new Promise((ok, no) => { if (f.size > 25e6) return no(new Error('big')); const rd = new FileReader(); rd.onerror = no; rd.onload = () => { const img = new Image(); img.onload = () => { const s = Math.min(1, 640 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', 0.82)); }; img.onerror = no; img.src = rd.result; }; rd.readAsDataURL(f); }); // read as data: so the site's strict picture rules allow it

  function two() {
    app.innerHTML = '<div class="row" style="justify-content:space-between">' + back(1) + '<span class="muted" style="font-size:14px">Step 2 of 4</span></div>' + bar(2) + '<h1>Your ad</h1>'
      + '<label class="f">Your offer<textarea data-k="offer" maxlength="160" rows="2" placeholder="A free cup of buna (Ethiopian coffee) with any meal.">' + esc(form.offer) + '</textarea></label>'
      + '<div class="grid g2">' + field('code', 'Code (optional)', 'MINWA', '', 'text', 20) + field('until', 'Good through (optional)', 'Jan 31', '', 'text', 40) + '</div>'
      + '<div class="hint" style="font-weight:700;text-transform:uppercase;letter-spacing:.6px">How it looks on a page</div><div id="pv">' + preview() + '</div>'
      + '<div id="err" class="alert hide" role="alert"></div><button class="btn" id="next">Next</button>';
    wire(); $$('[data-k]').forEach(i => i.oninput = () => { collect(); $('#pv').innerHTML = preview(); });
    $('#next').onclick = () => go(3, () => !form.offer.trim() ? 'Write your offer.' : '');
  }
  function three() {
    const fit = M.pages.filter(p => p.who.includes(form.culture)), rest = M.pages.filter(p => !p.who.includes(form.culture));
    const box = p => '<label style="cursor:pointer"><input type="checkbox" data-p="' + esc(p.id) + '"' + (form.pages.includes(p.id) ? ' checked' : '') + ' style="width:22px;height:22px;min-height:0;accent-color:#1D2024;margin:0;flex-shrink:0"><span class="grow">' + esc(p.name) + '</span></label>';
    app.innerHTML = '<div class="row" style="justify-content:space-between">' + back(2) + '<span class="muted" style="font-size:14px">Step 3 of 4</span></div>' + bar(3) + '<h1>Where it shows</h1>'
      + '<p class="muted" style="font-size:15px;line-height:22px">Your ad sits halfway down each page you pick. Only pages about food and eating carry ads.</p>'
      + '<input id="q" type="search" placeholder="Search food and eating pages" aria-label="Search food and eating pages">'
      + (fit.length ? '<h2>' + esc(form.culture) + ' food customs</h2><div class="list">' + fit.map(box).join('') + '</div><h2>Other food pages</h2>' : '') + '<div class="list">' + rest.map(box).join('') + '</div>'
      + '<p class="hint" id="cnt" style="font-size:14px"></p><div id="err" class="alert hide" role="alert"></div><button class="btn" id="next">Next</button>';
    wire();
    const count = () => { form.pages = $$('[data-p]').filter(x => x.checked).map(x => x.dataset.p); $('#cnt').textContent = form.pages.length + (form.pages.length === 1 ? ' page picked.' : ' pages picked.'); };
    $$('[data-p]').forEach(x => x.onchange = () => { if ($$('[data-p]').filter(y => y.checked).length > 30) x.checked = false; count(); }); count();
    $('#q').oninput = e => { const t = e.target.value.trim().toLowerCase(); $$('[data-p]').forEach(x => x.closest('label').classList.toggle('hide', !!t && !x.closest('label').textContent.toLowerCase().includes(t))); };
    $('#next').onclick = () => go(4, () => !form.pages.length ? 'Pick at least one page.' : '');
  }
  function four() {
    const opts = [500, 1000, 2000, 5000];
    app.innerHTML = '<div class="row" style="justify-content:space-between">' + back(3) + '<span class="muted" style="font-size:14px">Step 4 of 4</span></div>' + bar(4) + '<h1>Budget and payment</h1>'
      + '<div style="display:flex;flex-direction:column;gap:10px"><span style="font-size:15px;font-weight:600">Most you’ll spend in a day</span><div role="group" aria-label="Daily limit" class="grid g4">' + opts.map(c => '<button type="button" class="pick" data-d="' + c + '" aria-pressed="' + (form.daily === c) + '">' + dollars(c) + '</button>').join('') + '</div><span class="hint" style="font-size:14px" id="lim"></span></div>'
      + '<div style="display:flex;flex-direction:column;gap:10px"><span style="font-size:15px;font-weight:600">Payment</span>' + cardRow() + '<span class="hint">Your card is kept by Stripe, our payment provider, not by Minwa. You’re billed every Monday for the week’s taps.</span></div>'
      + '<div class="box" style="display:flex;flex-direction:column;gap:8px;font-size:15px"><div class="row" style="justify-content:space-between"><span class="muted">Each tap</span><b>' + money(D.price) + '</b></div><div class="row" style="justify-content:space-between"><span class="muted">Daily limit</span><b id="dl"></b></div><div class="row" style="justify-content:space-between"><span class="muted">Pages</span><b>' + form.pages.length + '</b></div></div>'
      + '<div id="err" class="alert hide" role="alert"></div><button class="btn" id="send">Send for review</button><p class="hint" style="text-align:center">Nothing is charged until your ad is approved and live.</p>';
    wire();
    const lim = () => { $('#lim').textContent = 'Your ad stops for the day once it reaches ' + dollars(form.daily) + '. That’s at most ' + dollars(form.daily * 31) + ' a month.'; $('#dl').textContent = dollars(form.daily); $$('[data-d]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.d === form.daily))); };
    $$('[data-d]').forEach(b => b.onclick = () => { form.daily = +b.dataset.d; lim(); }); lim(); wireCard();
    $('#send').onclick = async () => { try { await save({ submit: true }); step = -1; await load(); step = -1; draw(); } catch (e) { err(e.message === 'missing' ? 'Something’s missing. Go back and check each step.' : 'That didn’t send. Please try again.'); } };
  }
  const cardRow = () => D.biz && D.biz.card ? '<div class="card row"><span class="grow">' + esc(D.biz.cardName || 'Card on file') + '</span><button type="button" class="link" id="card">Change</button></div>'
    : D.pays ? '<button type="button" class="btn o" id="card" style="width:100%;min-height:56px;border-style:dashed;justify-content:flex-start">Add a card</button>' : '<div class="box hint" style="font-size:14px">Card payments are being switched on. You can send your ad for review now and add a card before it goes live.</div>';
  const wireCard = () => { const c = $('#card'); if (c) c.onclick = async () => { try { await save(); const { url } = await api('POST', 'biz/card'); if (/^https:\/\/checkout\.stripe\.com\//.test(url)) location.assign(url); } catch (e) { err('Adding a card didn’t work. Please try again.'); } }; };

  function sent() {
    app.innerHTML = '<div style="width:64px;height:64px;border-radius:50%;background:#E6F4EA;display:flex;align-items:center;justify-content:center"><svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1E7B3A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h1>Your ad is in review</h1><p class="muted" style="font-size:17px;line-height:25px">We check every ad before it goes live. We’ll email you when it’s approved.</p>'
      + (D.biz && !D.biz.card && D.pays ? '<div class="box" style="font-size:15px;line-height:21px">Add a card now so your ad can start as soon as it’s approved.</div>' + cardRow() : '')
      + '<button class="btn" id="dash">Go to my ad</button>';
    wireCard(); $('#dash').onclick = () => { step = 0; tab = 'stats'; draw(); };
  }

  // after sign-up: stats, the ad itself, and billing
  function nav() {
    const T = [['ad', 'My ad'], ['stats', 'Stats'], ['bill', 'Billing']];
    tabsEl.innerHTML = T.map(t => '<button type="button" data-t="' + t[0] + '"' + (tab === t[0] ? ' aria-current="page"' : '') + '>' + t[1] + '</button>').join(''); tabsEl.classList.remove('hide');
    T.forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.dataset.t = t[0]; b.textContent = t[1]; if (tab === t[0]) b.setAttribute('aria-current', 'page'); side.appendChild(b); });
    [...tabsEl.querySelectorAll('button'), ...side.querySelectorAll('button')].forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); window.scrollTo(0, 0); });
  }
  function dash() {
    nav(); const b = D.biz, [cls, line] = statusLine(b), st = D.stats;
    const banner = '<div class="card row"><span class="dot ' + cls + '"></span><span class="grow" style="font-size:16px">' + esc(line) + '</span>' + (b.status === 'live' ? '<button class="btn o" id="pause">Pause</button>' : b.status === 'paused' ? '<button class="btn o" id="resume">Resume</button>' : b.status === 'unpaid' || (!b.card && D.pays) ? '<button class="btn o" id="card">' + (b.card ? 'Update card' : 'Add a card') + '</button>' : '') + '</div>' + (!b.card && b.status === 'live' && !b.free ? '<div class="alert">Add a card so your ad can show.</div>' : '');
    let body = '';
    if (tab === 'stats') {
      const mx = Math.max(1, ...st.days.map(d => d.t));
      body = '<div class="row" style="justify-content:space-between;flex-wrap:wrap"><h1>' + esc(b.name) + '</h1><div role="group" aria-label="Time range" class="row" style="gap:6px">' + [7, 30].map(n => '<button type="button" class="pick" data-days="' + n + '" aria-pressed="' + (days === n) + '" style="min-height:44px;padding:0 14px;font-size:14px">' + n + ' days</button>').join('') + '</div></div>' + banner
        + '<div class="grid g3"><div class="stat"><div>Taps</div><div>' + st.taps.toLocaleString() + '</div></div><div class="stat"><div>Views</div><div>' + st.views.toLocaleString() + '</div></div><div class="stat"><div>Spent</div><div>' + dollars(st.cents) + '</div></div></div>'
        + '<div class="card" style="display:flex;flex-direction:column;gap:10px"><div class="row" style="justify-content:space-between"><h2>Taps each day</h2><span class="hint">' + dollars(b.daily) + ' a day limit · spent ' + money(D.today) + ' today</span></div><div class="bars" role="img" aria-label="Taps each day for the last ' + days + ' days">' + st.days.map(d => '<i title="' + esc(d.day + ': ' + d.t + ' taps') + '" style="height:' + Math.round(d.t / mx * 100) + '%"></i>').join('') + '</div><div class="row hint" style="justify-content:space-between"><span>' + st.days[0].day.slice(5) + '</span><span>Today</span></div>'
        + '<h2 style="margin-top:6px">By page</h2>' + (st.pages.length ? '<div class="scroll"><table><thead><tr><th>Page</th><th>Views</th><th>Taps</th><th>Spent</th></tr></thead><tbody>' + st.pages.map(p => '<tr><td>' + esc(pageName(p.page)) + '</td><td>' + p.v + '</td><td>' + p.t + '</td><td>' + money(p.c) + '</td></tr>').join('') + '</tbody></table></div>' : '<p class="muted">No views yet. They’ll show here once your ad is live.</p>') + '</div>';
    }
    if (tab === 'ad') {
      body = '<h1>My ad</h1>' + banner + preview() + '<h2>Change it</h2>'
        + field('name', 'Business name', '', '', 'text', 80) + '<label class="f">Which culture’s food?<input data-k="culture" list="cl" maxlength="80" value="' + esc(form.culture) + '"><datalist id="cl">' + M.cultures.map(c => '<option value="' + esc(c.n) + '">').join('') + '</datalist></label>'
        + field('area', 'Neighborhood and city', '', '', 'text', 60) + field('link', 'Where a tap goes', '', 'Must start with https://', 'url', 300)
        + '<label class="f">Your offer<textarea data-k="offer" maxlength="160" rows="2">' + esc(form.offer) + '</textarea></label><div class="grid g2">' + field('code', 'Code', '', '', 'text', 20) + field('until', 'Good through', '', '', 'text', 40) + '</div>'
        + '<p class="hint" style="font-size:14px">Changing the words sends your ad for a quick review again.</p><div id="err" class="alert hide" role="alert"></div><div class="grid g2"><button class="btn o" id="photo" style="width:100%">Change photo or pages</button><button class="btn" id="saveAd">Save changes</button></div>';
    }
    if (tab === 'bill') {
      body = '<h1>Billing</h1><div class="box"><div class="hint" style="font-size:14px">Not billed yet</div><div style="font-size:32px;font-weight:800">' + money(D.owed.cents) + '</div><div class="hint" style="font-size:14px">' + D.owed.taps + ' taps. Charged next Monday.</div></div>'
        + '<h2>Daily limit</h2><div role="group" aria-label="Daily limit" class="grid g4">' + [500, 1000, 2000, 5000].map(c => '<button type="button" class="pick" data-d="' + c + '" aria-pressed="' + (b.daily === c) + '">' + dollars(c) + '</button>').join('') + '</div>'
        + '<h2>Card</h2>' + cardRow() + '<p class="hint">Each tap costs ' + money(D.price) + '. A person tapping again the same day isn’t charged twice.</p>'
        + '<h2>Receipts</h2>' + (D.bills.length ? '<div class="list">' + D.bills.map(x => '<div><span class="grow">' + esc(x.frm.slice(5) + ' to ' + x.upto.slice(5)) + '</span><span class="muted">' + x.taps + ' taps</span><b style="min-width:64px;text-align:right">' + money(x.cents) + '</b>' + (x.status === 'paid' && x.receipt ? '<a href="' + esc(x.receipt) + '" target="_blank" rel="noopener">Receipt</a>' : '<span class="muted">' + ({ due: 'Charging', failed: 'Didn’t go through' }[x.status] || '') + '</span>') + '</div>').join('') + '</div>' : '<p class="muted">Your weekly receipts will show here.</p>');
    }
    app.innerHTML = body;
    const p = $('#pause'), r = $('#resume'); if (p) p.onclick = () => api('POST', 'biz/pause').then(load); if (r) r.onclick = () => api('POST', 'biz/resume').then(load);
    wireCard(); $$('[data-days]').forEach(x => x.onclick = () => { days = +x.dataset.days; load(); });
    $$('[data-d]').forEach(x => x.onclick = async () => { await api('PUT', 'biz', { daily: +x.dataset.d }); load(); });
    if ($('#saveAd')) { $$('[data-k]').forEach(i => i.oninput = () => { collect(); }); $('#saveAd').onclick = async () => { collect(); if (!/^https:\/\//i.test(form.link) || !M.cultures.some(c => c.n === form.culture) || !form.name || !form.offer) return err('Check the name, culture, link and offer.'); try { await save(); load(); } catch (e) { err('That didn’t save. Please try again.'); } }; $('#photo').onclick = () => { step = 1; draw(); }; }
  }

  const MJ = document.currentScript && document.currentScript.dataset.m;
  fetch(MJ).then(r => r.json()).then(m => { M = m; }).catch(() => {}).finally(() => { const q = new URLSearchParams(location.search); if (q.has('card') || q.has('in')) history.replaceState(null, '', '/business'); load(); });
})();
