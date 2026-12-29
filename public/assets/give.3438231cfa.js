// Buy us a coffee: pick an amount here, pay on Stripe's page, come back to a thank-you.
(() => {
  const $ = id => document.getElementById(id), CUP = 3, q = new URLSearchParams(location.search);
  const back = /^[a-z0-9-]{0,80}$/.test(q.get('back') || '') ? '/' + (q.get('back') || '') : '/';
  $('back').href = back; $('back').textContent = back === '/' ? 'Back to Minwa' : 'Back to the page';
  let n = Math.min(100, Math.max(1, parseInt(q.get('cups'), 10) || 2)), monthly = false;
  const word = k => k === 1 ? '1 coffee' : k + ' coffees';
  const draw = () => {
    $('cups').innerHTML = '';
    [1, 2, 3, 5].forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pick cf'; b.setAttribute('aria-pressed', String(k === n)); b.innerHTML = '$' + k * CUP + '<small>' + word(k) + '</small>'; b.onclick = () => { n = k; $('other').value = ''; draw(); }; $('cups').appendChild(b); });
    $('often').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.m === '1') === monthly)));
    $('go').textContent = 'Give $' + n * CUP + (monthly ? ' a month' : '');
  };
  $('other').oninput = () => { const k = parseInt($('other').value, 10); if (k >= 1 && k <= 100) { n = k; draw(); } };
  $('often').querySelectorAll('button').forEach(b => b.onclick = () => { monthly = b.dataset.m === '1'; draw(); });
  const err = t => { $('err').textContent = t; $('err').classList.toggle('hide', !t); };
  $('f').onsubmit = async e => {
    e.preventDefault(); err(''); $('go').disabled = true;
    try {
      const r = await fetch('/api/give', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cups: n, monthly, name: $('name').value, note: $('note').value }) });
      const v = await r.json().catch(() => ({}));
      if (r.status === 503) throw new Error('Giving isn’t switched on yet. Please try again soon.');
      if (!r.ok || !v.url || !/^https:\/\/checkout\.stripe\.com\//.test(v.url)) throw new Error('That didn’t work. Please try again.');
      location.assign(v.url);
    } catch (x) { err(x.message); $('go').disabled = false; }
  };
  const id = q.get('thanks');
  if (id && /^[A-Za-z0-9_-]{6,40}$/.test(id)) {
    $('pick').classList.add('hide'); $('thanks').classList.remove('hide');
    fetch('/api/give/' + id).then(r => r.ok ? r.json() : null).then(g => {
      if (!g) return;
      $('ty').textContent = g.name ? 'Thank you, ' + g.name + '!' : 'Thank you!';
      $('tyt').textContent = 'Your ' + word(g.cups) + (g.monthly ? ' every month' : '') + ' help us add more cultures to Minwa. Stripe is emailing you a receipt.';
    }).catch(() => {});
    $('tyt').textContent = 'Your coffee helps us add more cultures to Minwa.';
  }
  draw();
})();
