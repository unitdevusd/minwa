class Component extends DCLogic {
constructor(p) { super(p); this.state = Object.assign({ route: 'explore', id: 'dead', q: '', f: 'All', tags: [], open: '', off: {}, a: '', b: '', done: false, msg: '', kind: 'Custom', pic: 'candle', name: '', how: '', who: '', cq: '', scope: '', part: '', src: '', err: '', signed: false, email: '', code: '', step: 1, serr: '', tab: 'Waiting', ask: 0, find: {}, link: {},
sug: [
{ id: 1, kind: 'Custom', pic: 'env', name: 'Lucky money in red envelopes', how: 'Elders give children lucky money, called lì xì, at the lunar new year.', who: 'Vietnamese', scope: 'all', part: '', src: 'My grandmother in Huế', st: 'Waiting' },
{ id: 2, kind: 'Belief', pic: 'moon', name: 'Don’t whistle at night', how: 'Whistling after dark is said to call snakes or spirits.', who: 'Korean', scope: 'all', part: '', src: '', st: 'Waiting', mine: true },
{ id: 3, kind: 'Belief', pic: 'eye', name: 'The mati charm', how: 'A blue glass eye is worn to turn away a jealous look.', who: 'Greek', scope: 'all', part: '', src: '', st: 'Waiting' },
{ id: 4, kind: 'Custom', pic: 'shoe', name: 'Slippers for guests', how: 'You swap shoes for slippers when you visit.', who: 'Korean', scope: 'all', part: '', src: '', st: 'Declined', why: 'It’s already in the app', mine: true }
] }, INIT); }
renderVals() {
const P = 'PRE', WEB = ISWEB, s = this.state;
const up = o => this.setState(o);
const go = (route, more) => () => { up({ route, msg: '', err: '', ...(more || {}) }); if (this.box) this.box.scrollTop = 0; };
const C = [
{ a: 'Japanese', p: 'Japan', k: ['japan'] }, { a: 'Mexican', p: 'Mexico', k: ['mexico'] }, { a: 'Indian', p: 'India', k: ['india'] }, { a: 'Chinese', p: 'China', k: ['china'] },
{ a: 'Turkish', p: 'Turkey', k: ['turkey', 'türkiye'] }, { a: 'Finnish', p: 'Finland', k: ['finland'] }, { a: 'Korean', p: 'Korea', k: ['korea', 'south korea'] }, { a: 'Asian American', p: 'Asian American', k: [] }];
const G = { 'Asian cultures': ['Japanese', 'Chinese', 'Korean', 'Indian', 'Turkish', 'Asian American', 'Vietnamese'], 'European cultures': ['Finnish', 'Turkish', 'Greek'], 'Latin American cultures': ['Mexican'] };
const FA = { 'Buddhist traditions': ['dead Japanese', 'dead Chinese'], 'Hindu traditions': ['dead Indian', 'tree Indian', 'bowl Indian'], 'Shinto traditions': ['tree Japanese'] };
const base = [
['dead', 'Belief', 'candle', 'The dead come back to visit', 'Once a year, families get ready for relatives who have died. The belief and the welcome look alike in places an ocean apart.', { Mexican: ['Día de Muertos', 'November 1 and 2', 'Families build an ofrenda with photos, marigolds, bread and the person’s favorite food.'], Japanese: ['Obon', 'Mid-August in most regions, July in some', 'Small fires or lanterns welcome ancestors home. Towns gather for bon odori dances.'], Chinese: ['Ghost Festival', '15th day of the seventh lunar month', 'People set out food and burn paper offerings. Some places float lanterns on water.'], Indian: ['Pitru Paksha', 'A lunar fortnight, usually in September', 'Many Hindu families offer rice balls and water to past generations.'], Korean: ['Chuseok', 'Full moon of the eighth lunar month', 'Families set a table of food for their ancestors and tidy the graves.'] }],
['shoe', 'Custom', 'shoe', 'Shoes come off at the door', 'The street stays outside. In many homes, taking off your shoes is the first polite thing a guest does.', { Japanese: ['', '', 'You step up from the genkan in socks or slippers.'], Chinese: ['', '', 'Many homes keep slippers by the door for guests.'], Korean: ['', '', 'Shoes stay in the entryway, below the level of the floor.'], Indian: ['', '', 'Off at many homes, and at temples too.'], Turkish: ['', '', 'Hosts often keep spare slippers for visitors.'], Finnish: ['', '', 'Guests leave shoes in the hallway without being asked.'], 'Asian American': ['', '', 'Common, but not in every home.'] }],
['eye', 'Belief', 'eye', 'A jealous look can harm you', 'Envy is thought to travel through a look, even one meant kindly. People use small charms to turn it away.', { Turkish: ['Nazar', '', 'A blue glass bead hangs by the door or on clothes.'], Mexican: ['Mal de ojo', '', 'Babies may wear a red bracelet for protection.'], Indian: ['Nazar', '', 'A dot of kajal on a child’s face spoils the perfection.'] }],
['tree', 'Belief', 'tree', 'Nature has a spirit', 'Forests, rivers and mountains are treated as someone, not something.', { Japanese: ['Kami', '', 'In Shinto, kami can dwell in trees, rocks and waterfalls.'], Finnish: ['Tapio', '', 'In old folklore, Tapio rules the forest and hunters ask his favor.'], Indian: ['Ganga', '', 'Many Hindus honor the Ganges as a goddess.'], Korean: ['Sanshin', '', 'The mountain spirit has shrines at many temples.'] }],
['bowl', 'Custom', 'bowl', 'A guest never leaves hungry', 'Feeding a visitor is how many hosts say they’re welcome.', { Chinese: ['', '', 'Hosts keep adding food to your bowl.'], Indian: ['', '', 'An old Sanskrit teaching asks hosts to treat a guest as a god.'], Turkish: ['', '', 'Tea is poured almost as soon as you sit down.'], Mexican: ['', '', 'Refusing a plate can take more than one try.'] }],
['chop', 'Custom', 'chop', 'Never stand chopsticks up in rice', 'At the table it looks like something done for the dead, so people lay their chopsticks down instead.', { Japanese: ['', '', 'It looks like the bowl of rice offered at a funeral.'], Chinese: ['', '', 'It looks like incense burning for the dead.'], Korean: ['', '', 'It recalls the rice set out in rites (ceremonies) for the dead.'] }],
['env', 'Custom', 'env', 'Children get new year money', 'Elders start the year by giving children money and good wishes.', { Japanese: ['Otoshidama', 'January 1', 'It comes in small decorated envelopes.'], Chinese: ['Hongbao', 'Lunar New Year', 'The envelopes are red, for luck.'], Korean: ['Sebaetdon', 'Lunar New Year', 'Children bow deeply to elders, then receive it.'], 'Asian American': ['', 'Lunar New Year', 'Common in Chinese, Vietnamese and Korean American families.'] }],
['four', 'Belief', 'four', 'Four is an unlucky number', 'In several languages, the word for four sounds like the word for death. Some buildings skip the fourth floor.', { Japanese: ['', '', 'One way to say it, shi, also means death.'], Chinese: ['', '', 'Sì sounds close to sǐ, the word for death.'], Korean: ['', '', 'Sa sounds like the word for death.'] }],
['moon', 'Custom', 'moon', 'The autumn moon is celebrated', 'The brightest full moon of the year brings families together with food made for the night.', { Japanese: ['Tsukimi', '', 'People view the moon with rice dumplings.'], Chinese: ['Mid-Autumn Festival', '', 'Families share mooncakes.'], Korean: ['Chuseok', '', 'Families make rice cakes called songpyeon.'] }],
['bath', 'Custom', 'bath', 'Bathing is a social event', 'Getting clean is only part of it. The bath is a place to rest and talk.', { Japanese: ['Onsen', '', 'You wash first, then soak in a shared hot spring.'], Korean: ['Jjimjilbang', '', 'Families spend hours at a heated bathhouse.'], Turkish: ['Hammam', '', 'It has long been a place to meet and talk.'], Finnish: ['Sauna', '', 'Friends and family sit together in the heat.'] }],
['grave', 'Custom', 'fire', 'Candles are lit on graves', 'A small light on a dark night shows that someone is remembered.', { Mexican: ['Día de Muertos', 'November 1 and 2', 'Families light them through the night.'], Finnish: ['', 'Christmas Eve', 'Cemeteries glow with candles in the snow.'] }]
].map(r => ({ id: r[0], kind: r[1], pic: r[2], name: r[3], intro: r[4], e: { ...r[5] } }));
const all = base.map(c => c);
const words = t => t.toLowerCase().split(/[^\p{L}]+/u).filter(w => w.length > 3);
const guess = g => { const w = words(g.name + ' ' + g.how); let best = null, n = 1; base.forEach(c => { const k = words(c.name).filter(x => w.includes(x)).length; if (k > n) { n = k; best = c; } }); return best; };
const linkOf = g => s.link[g.id] || (guess(g) ? guess(g).id : 'new');
const scopeT = g => g.scope === 'part' ? g.part : g.who === 'Asian American' ? 'whole community' : 'whole country';
s.sug.filter(g => g.st === 'Approved').forEach(g => { const t = all.find(c => c.id === linkOf(g)), en = [g.scope === 'part' ? g.part : '', '', g.how, g.src];
if (t) { if (!t.e[g.who]) t.e[g.who] = en; } else all.push({ id: 's' + g.id, kind: g.kind, pic: g.pic, name: g.name, intro: '', e: { [g.who]: en } });
if (!C.some(c => c.a === g.who)) C.push({ a: g.who, p: g.who, k: [] }); });
const fi = n => ['Japanese', 'Mexican', 'Indian', 'Chinese', 'Turkish', 'Finnish', 'Korean'].indexOf(n);
const tag = n => { const c = C.find(x => x.a === n) || { a: n, p: n }; return { a: c.a, p: c.p, flag: '#' + P + (fi(n) < 0 ? 'blank' : 'f' + fi(n)), ini: fi(n) < 0 ? n.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() : '' }; };
const ico = k => '#' + P + 'i' + k;
const clean = x => x.trim().toLowerCase().replace(/ (culture|cultures|people)$/, '');
const find = x => C.find(c => [c.a.toLowerCase(), ...c.k].includes(clean(x)));
const starts = (t, q) => t.toLowerCase().split(' ').some((w, i, r) => r.slice(i).join(' ').startsWith(q));
const type = (k, e) => ev => up({ [k]: ev.target.value, [e || 'err']: '' });
const chip = on => ({ on, bg: on ? '#1D2024' : '#FFFFFF', fg: on ? '#FFFFFF' : '#1D2024', line: on ? '#1D2024' : '#858A92' });
/* explore */
const raw = (t, c, n) => G[t] ? G[t].includes(n) : FA[t] ? FA[t].includes(c.id + ' ' + n) : t === n;
const inTag = (t, c, n) => raw(t, c, n) && !(s.off[t] || []).includes(n);
const people = t => [...new Set(all.flatMap(c => Object.keys(c.e).filter(n => raw(t, c, n))))];
const many = t => !!(G[t] || FA[t]) && people(t).length > 1;
const q = s.q.trim().toLowerCase();
const opts = [...Object.keys(G), ...Object.keys(FA), ...C.map(c => c.a)].filter(t => !s.tags.includes(t));
const hits = q.length < 2 ? [] : opts.filter(t => { const c = C.find(x => x.a === t); return starts(t, q) || (c && c.k.some(k => k.startsWith(q))); }).slice(0, 3);
const mem = t => [...new Set(all.flatMap(c => Object.keys(c.e).filter(n => inTag(t, c, n)).map(n => tag(n).p)))];
const list = all.map(c => { let who = Object.keys(c.e); if (s.tags.length) who = who.filter(n => s.tags.some(t => inTag(t, c, n)));
const nameHit = !q || (c.name + ' ' + c.kind + ' ' + c.intro).toLowerCase().includes(q); const m = who.filter(n => starts(n, q) || starts(tag(n).p, q) || hits.some(t => inTag(t, c, n)));
return { ...c, ok: (s.f === 'All' || s.f === c.kind + 's') && s.tags.every(t => Object.keys(c.e).some(n => inTag(t, c, n))) && (nameHit || m.length > 0), who: (nameHit ? who : m).map(tag), ref: ico(c.pic), open: go('page', { id: c.id }) }; }).filter(c => c.ok);
const feat = !q && s.f !== 'Customs' ? list.find(c => c.id === 'dead') : null;
/* page */
const cur = all.find(c => c.id === s.id) || all[0], mine = Object.keys(cur.e);
const page = { name: cur.name, intro: cur.intro, hasIntro: !!cur.intro, ref: ico(cur.pic), rows: mine.map(n => ({ ...tag(n), title: tag(n).p + (cur.e[n][0] ? ': ' + cur.e[n][0] : ''), when: cur.e[n][1], hasWhen: !!cur.e[n][1], how: cur.e[n][2], src: cur.e[n][3] || '', hasSrc: !!cur.e[n][3] })) };
const more = all.filter(c => c.id !== cur.id).map(c => ({ c, w: Object.keys(c.e).filter(n => mine.includes(n)) })).filter(o => o.w.length > 1).sort((x, y) => y.w.length - x.w.length).slice(0, 3).map(o => ({ name: o.c.name, ref: ico(o.c.pic), who: o.w.map(tag), open: go('page', { id: o.c.id }) }));
/* compare */
const field = k => { const v = s[k], c = find(v), w = clean(v), oc = find(s[k === 'a' ? 'b' : 'a']), other = oc ? oc.a : '', h = c || !w ? [] : C.filter(x => (starts(x.a, w) || x.k.some(n => n.startsWith(w))) && (!other || (x.a !== other && all.some(p => p.e[x.a] && p.e[other])))).slice(0, 3);
return { text: v, known: !!c, filled: !!v, a: c ? c.a : '', ...(c ? tag(c.a) : { flag: '#' + P + 'blank', ini: '' }), line: c ? '#1D2024' : '#858A92', type: type(k, 'msg'), clear: () => up({ [k]: '', msg: '' }), open: h.length > 0, hits: h.map((x, i) => ({ ...tag(x.a), rule: i ? '1px solid #D8DBE0' : '0', pick: () => up({ [k]: x.a, msg: '' }) })) }; };
const a = field('a'), b = field('b'), done = s.done && a.known && b.known;
const bad = [a, b].find(x => x.filled && !x.known);
const compare = ev => { if (ev && ev.preventDefault) ev.preventDefault(); const msg = !a.filled || !b.filled ? 'Type a culture in both boxes first.' : bad ? 'We don’t have “' + bad.text.trim() + '” yet. You can suggest it in Add yours.' : a.a === b.a ? 'Pick two different cultures.' : !all.some(p => p.e[a.a] && p.e[b.a]) ? a.a + ' and ' + b.a + ' don’t share anything in Minwa yet. Try another culture.' : ''; up(msg ? { msg, done: false } : { done: true, msg: '' }); };
const shared = all.filter(c => c.e[a.a] && c.e[b.a]).map(c => ({ name: c.name, ref: ico(c.pic), at: c.e[a.a][2], bt: c.e[b.a][2], open: go('page', { id: c.id }) }));
/* add */
const dr = DRAWS, cq = s.cq.trim(), cl = cq.toLowerCase(), cap = cq.charAt(0).toUpperCase() + cq.slice(1);
const ch = !cq ? [] : C.filter(c => starts(c.a, cl) || c.k.some(k => k.startsWith(cl))).slice(0, 3).map(c => ({ ...tag(c.a), label: c.a, add: () => up({ who: c.a, cq: '', err: '' }) }));
if (cq.length > 2 && !ch.length) ch.push({ ...tag(cap), label: 'Suggest “' + cap + '” as a new culture', add: () => up({ who: cap, cq: '', err: '' }) });
const blank = { name: '', how: '', who: '', cq: '', scope: '', part: '', src: '', kind: 'Custom', pic: 'candle', err: '' };
const save = () => ({ sug: [{ id: Date.now(), kind: s.kind, pic: s.pic, name: s.name.trim(), how: s.how.trim(), who: s.who, scope: s.scope, part: s.part.trim(), src: s.src.trim(), st: 'Waiting', mine: true }, ...s.sug] });
const send = () => { const err = !s.name.trim() ? 'Say what it is first.' : !s.how.trim() ? 'Add a line on what happens.' : !s.who ? 'Add the culture that does it.' : !s.scope ? 'Choose the whole country, or a tribe or region.' : s.scope === 'part' && !s.part.trim() ? 'Say which tribe or region.' : '';
if (err) return up({ err }); if (!s.signed) return go('signin', { step: 1, serr: '' })(); up(save()); go('sent')(); };
const signNext = ev => { if (ev && ev.preventDefault) ev.preventDefault(); if (s.step === 1) return up(/^\S+@\S+\.\S+$/.test(s.email.trim()) ? { step: 2, serr: '' } : { serr: 'Check the email address.' });
if (!/^\d{6}$/.test(s.code.trim())) return up({ serr: 'The code has 6 numbers.' }); const pend = s.name.trim() && s.who; up({ signed: true, serr: '', ...(pend ? save() : {}) }); go(pend ? 'sent' : 'mine')(); };
const prev = { name: s.name.trim() || 'Don’t whistle at night', how: s.how.trim() || 'Whistling after dark is said to call snakes or spirits.', ref: ico(s.pic), ...tag(s.who || 'Korean'), meta: s.kind + ', ' + (s.scope === 'part' ? s.part.trim() || 'a tribe or region' : scopeT({ who: s.who, scope: 'all' })), src: s.src.trim(), hasSrc: !!s.src.trim() };
/* review */
const patch = (id, o) => up({ sug: s.sug.map(g => g.id === id ? { ...g, ...o } : g), ask: 0 });
const queue = s.sug.map(g => { const l = linkOf(g), gs = guess(g), fq = (s.find[g.id] || '').trim().toLowerCase(), chosen = base.find(c => c.id === l);
const cand = [...new Set([gs && gs.id, chosen && chosen.id].filter(Boolean))].map(id => base.find(c => c.id === id));
const set = v => () => up({ link: { ...s.link, [g.id]: v }, find: { ...s.find, [g.id]: '' } });
const isNew = !C.some(c => c.a === g.who) || (g.st === 'Approved' && fi(g.who) < 0 && g.who !== 'Asian American');
return { ...tag(g.who), st: g.st, isMine: !!g.mine, name: g.name, how: g.how, ref: ico(g.pic), meta: g.kind + ', ' + scopeT(g), src: g.src || 'None given. Check it yourself before you approve.', isNew, newT: g.who + ' isn’t in the app yet. Approving adds it.',
waiting: g.st === 'Waiting', decided: g.st !== 'Waiting', ready: s.ask !== g.id, asking: s.ask === g.id,
places: [...cand.map(c => ({ label: c.name, sub: 'Add ' + g.who + ' to this page', ref: ico(c.pic), pick: set(c.id), ...chip(l === c.id) })), { label: 'A new page', sub: 'Nobody else does it yet', ref: ico('plus'), pick: set('new'), ...chip(l === 'new') }],
fq: s.find[g.id] || '', onFind: ev => up({ find: { ...s.find, [g.id]: ev.target.value } }), hits: fq.length < 2 ? [] : base.filter(c => c.name.toLowerCase().includes(fq)).slice(0, 3).map((c, i) => ({ name: c.name, rule: i ? '1px solid #D8DBE0' : '0', pick: set(c.id) })), hasHits: fq.length > 1 && base.some(c => c.name.toLowerCase().includes(fq)),
askIt: () => up({ ask: g.id }), cancel: () => up({ ask: 0 }), approve: () => patch(g.id, { st: 'Approved' }), undo: () => patch(g.id, { st: 'Waiting', why: '' }),
result: g.st === 'Approved' ? 'On “' + (chosen ? chosen.name : g.name) + '”' : g.why || '',
reasons: ['We couldn’t confirm it', 'It’s already in the app', 'It’s a stereotype or an insult'].map(w => ({ label: w, pick: () => patch(g.id, { st: 'Declined', why: w }) })),
status: g.st === 'Waiting' ? 'In review' : g.st === 'Approved' ? 'In the app' : 'Declined', why: g.why || '', declined: g.st === 'Declined', live: g.st === 'Approved', view: go('page', { id: chosen ? chosen.id : 's' + g.id }),
redo: () => { up({ kind: g.kind, pic: g.pic, name: g.name, how: g.how, who: g.who, scope: g.scope, part: g.part, src: g.src }); go('add')(); } }; });
const shown = queue.filter(g => g.st === s.tab), r = s.route, nv = r === 'explore' || r === 'page' ? 0 : r === 'compare' ? 1 : r === 'review' ? 3 : 2;
const my = queue.filter(g => g.isMine);
const pt = s.tags.includes(s.open) && many(s.open) ? s.open : '', po = s.off[pt] || [], setOff = v => up({ off: { ...s.off, [pt]: v } });
const allOff = s.tags.some(t => many(t) && people(t).every(n => (s.off[t] || []).includes(n)));
return { box: el => { this.box = el; },
nav: [['Explore', 'explore'], ['Compare', 'compare'], ['Add yours', 'add']].map((n, i) => ({ label: n[0], go: go(n[1]), cur: nv === i ? 'page' : undefined, fg: nv === i ? '#1D2024' : '#5B6068', bar: nv === i ? 4 : 0 })),
isExplore: r === 'explore', isPage: r === 'page', isCompare: r === 'compare', isAdd: r === 'add', isSign: r === 'signin', isSent: r === 'sent', isMine: r === 'mine', isReview: r === 'review', isRules: r === 'rules',
toExplore: go('explore'), toCompare: go('compare', { done: false }), toAdd: go('add'), toMine: go('mine'), toReview: go('review'), toRules: go('rules'),
q: s.q, onQ: type('q'), hits: hits.map((t, i) => ({ label: t, note: G[t] || FA[t] ? mem(t).slice(0, 3).join(', ') + (mem(t).length > 3 ? ' and more' : '') : 'Culture', rule: i ? '1px solid #D8DBE0' : '0', add: () => up({ tags: [...s.tags, t], q: '', open: many(t) ? t : '' }) })), hasHits: hits.length > 0,
tags: s.tags.map(t => ({ label: t, multi: many(t), single: !many(t), open: s.open === t, turn: s.open === t ? 'rotate(180deg)' : 'none', toggle: () => up({ open: s.open === t ? '' : t }), aria: 'Remove filter: ' + t, drop: () => up({ tags: s.tags.filter(x => x !== t), open: s.open === t ? '' : s.open, off: { ...s.off, [t]: [] } }) })),
hasPanel: !!pt, panel: { label: pt, items: pt ? people(pt).map(n => { const on = !po.includes(n); return { ...tag(n), on, bg: on ? '#1D2024' : '#FFFFFF', line: on ? '#1D2024' : '#858A92', pick: () => setOff(on ? [...po, n] : po.filter(x => x !== n)) }; }) : [], flipT: po.length ? 'Check all' : 'Uncheck all', flip: () => setOff(po.length ? [] : people(pt)), done: () => up({ open: '' }) }, hasTags: s.tags.length > 0,
filters: ['All', 'Customs', 'Beliefs'].map(l => ({ label: l, pick: () => up({ f: l }), ...chip(s.f === l) })),
feat: feat || { name: '', ref: ico('candle'), who: [] }, hasFeat: !!feat, rows: list.filter(c => c !== feat), allOff, noneYet: !list.length && !allOff,
page, more, hasMore: more.length > 0,
a, b, compare, done, entry: !done, msg: s.msg, hasMsg: !!s.msg, change: () => up({ done: false }), shared, noShared: !shared.length,
pairs: [['Chinese', 'Japanese'], ['Mexican', 'Indian'], ['Turkish', 'Finnish']].map(x => ({ fa: tag(x[0]), fb: tag(x[1]), label: x[0] + ' and ' + x[1], pick: () => { up({ a: x[0], b: x[1], msg: '', done: true }); if (this.box) this.box.scrollTop = 0; } })),
kinds: ['Custom', 'Belief'].map(l => ({ label: l, pick: () => up({ kind: l }), ...chip(s.kind === l) })), name: s.name, onName: type('name'), how: s.how, onHow: type('how'), src: s.src, onSrc: type('src'),
draws: dr.map(d => ({ label: d[1], ref: ico(d[0]), on: s.pic === d[0], bg: s.pic === d[0] ? '#1D2024' : '#F1F2F4', fg: s.pic === d[0] ? '#FFFFFF' : '#1D2024', pick: () => up({ pic: d[0] }) })),
cq: s.cq, onCq: type('cq'), cHits: ch.map((h, i) => ({ ...h, rule: i ? '1px solid #D8DBE0' : '0' })), hasC: ch.length > 0, noWho: !s.who, hasWho: !!s.who, who: tag(s.who || 'Korean'), dropWho: () => up({ who: '' }),
scopes: [['all', s.who === 'Asian American' ? 'Whole community' : 'Whole country'], ['part', 'A tribe or region']].map(o => ({ label: o[1], pick: () => up({ scope: o[0], err: '' }), ...chip(s.scope === o[0]) })), isPart: s.scope === 'part', part: s.part, onPart: type('part'),
err: s.err, hasErr: !!s.err, send, prev, another: () => { up(blank); go('add')(); },
step1: s.step === 1, step2: s.step === 2, email: s.email, onEmail: type('email', 'serr'), code: s.code, onCode: type('code', 'serr'), signNext, serr: s.serr, hasSerr: !!s.serr, sentTo: 'We sent a code to ' + (s.email || 'your email') + '.', otherEmail: () => up({ step: 1, serr: '' }),
my, noMy: !my.length, shown, empty: !shown.length, emptyT: s.tab === 'Waiting' ? 'All caught up.' : 'Nothing ' + s.tab.toLowerCase() + ' yet.',
tabs: ['Waiting', 'Approved', 'Declined'].map(l => ({ label: l + ' ' + queue.filter(g => g.st === l).length, on: s.tab === l, pick: () => up({ tab: l, ask: 0 }), line: s.tab === l ? '#1D2024' : 'transparent', fg: s.tab === l ? '#1D2024' : '#5B6068' })) };
}
}
