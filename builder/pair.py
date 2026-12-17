import sys,json
exec(open('../mix.py').read().split("core=''.join")[0])
IC.update(chop='M6 24h36c0 10-7 16-18 16S6 34 6 24zM20 24V6M28 24V6',four='M28 40V8L10 30h26',bath='M5 26h38v4c0 6-4 10-9 10H14c-5 0-9-4-9-10zM16 8c-3 4 3 5 0 10M24 8c-3 4 3 5 0 10M32 8c-3 4 3 5 0 10',hello='M6 8h36v24H22l-9 8v-8H6z',cal='M8 10h32v30H8zM8 19h32M16 5v8M32 5v8',fork='M14 6v10a5 5 0 0 0 10 0V6M19 6v36M34 42V6c-4 3-5 10-5 18h5')
NAV=nav.split('\n')[0]
def seg(on): 
    o='<div style="flex-shrink: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 10px; background: #F1F2F4; font-size: 15px; font-weight: 600">'
    for i,(l,h) in enumerate((('Search','StyleMixScreen'),('Compare two','StyleMixCompare'))):
        o+=f'<a href="{h}.dc.html"{" aria-current=%spage%s"%(chr(34),chr(34)) if i==on else ""} style="height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 7px; text-decoration: none; color: #1D2024; background: {"#FFFFFF" if i==on else "transparent"}; border: 1px solid {"#858A92" if i==on else "transparent"}; box-sizing: border-box">{l}</a>'
    return o+'</div>'
def build(pre,title,H,init):
    sym='<svg aria-hidden="true" width="0" height="0" style="position: absolute">'
    for i in range(8):
        body=FL[i] or '<rect x="1" y="1" width="58" height="38" fill="#FFFFFF" stroke="#5B6068" stroke-width="2"></rect><text x="30" y="28" text-anchor="middle" font-family="Public Sans, sans-serif" font-weight="700" font-size="22" fill="#1D2024">AA</text>'
        sym+=f'<symbol id="{pre}f{i}" viewBox="0 0 60 40">{body}</symbol>'
    for k,v in IC.items(): sym+=f'<symbol id="{pre}i{k}" viewBox="0 0 48 48"><path d="{v}" fill="none" stroke="#1D2024" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path></symbol>'
    sym+='</svg>\n'
    F=lambda r,w:f'<svg aria-hidden="true" width="{w}" height="{round(w*2/3)}" style="display: block; flex-shrink: 0; outline: 1px solid #C7CBD1; border-radius: 2px"><use href="{{{{{r}}}}}"></use></svg>'
    def field(k,l,ph): return f'''<div style="display: flex; flex-direction: column; gap: 7px">
<label for="{pre}{k}" style="font-size: 16px; line-height: 21px; font-weight: 600">{l}</label>
<div style="display: flex; align-items: center; gap: 12px; height: 54px; box-sizing: border-box; padding: 0 14px; border: 1px solid {{{{{k}.line}}}}; border-radius: 8px; background: #FFFFFF">
<sc-if value="{{{{{k}.known}}}}" hint-placeholder-val="{{{{ false }}}}">{F(k+'.flag',36)}</sc-if>
<input id="{pre}{k}" value="{{{{{k}.text}}}}" onChange="{{{{{k}.type}}}}" placeholder="{ph}" autocomplete="off" style="flex: 1; min-width: 0; height: 48px; border: 0; background: transparent; font: 500 18px 'Public Sans', sans-serif; color: #1D2024">
<sc-if value="{{{{{k}.filled}}}}" hint-placeholder-val="{{{{ false }}}}"><button type="button" onClick="{{{{{k}.clear}}}}" aria-label="Clear" style="width: 44px; height: 44px; margin-right: -12px; border: 0; background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#5B6068" stroke-width="2" stroke-linecap="round"><path d="M5 5l8 8M13 5l-8 8"></path></svg></button></sc-if>
</div>
<sc-if value="{{{{{k}.open}}}}" hint-placeholder-val="{{{{ false }}}}"><div role="group" aria-label="Matching cultures" style="border: 1px solid #858A92; border-radius: 8px; overflow: hidden"><sc-for list="{{{{{k}.hits}}}}" as="h" hint-placeholder-count="2"><button type="button" onClick="{{{{h.pick}}}}" style="width: 100%; height: 48px; padding: 0 14px; display: flex; align-items: center; gap: 12px; border: 0; border-top: {{{{h.rule}}}}; background: #FFFFFF; color: #1D2024; font: 600 16px 'Public Sans', sans-serif; text-align: left; cursor: pointer">{F('h.flag',30)}{{{{h.name}}}}</button></sc-for></div></sc-if>
</div>'''
    line=lambda n:f'<div style="display: flex; gap: 10px; align-items: flex-start"><span style="padding-top: 3px">{F(n+".flag",24)}</span><span style="font-size: 15px; line-height: 21px"><strong style="font-weight: 600">{{{{{n}.name}}}}.</strong> {{{{r.{n}t}}}}</span></div>'
    body=f"<div style=\"width: 390px; height: {H}px; box-sizing: border-box; display: flex; flex-direction: column; background: #FFFFFF; color: #1D2024; font-family: 'Public Sans', system-ui, sans-serif; overflow: hidden\">\n"+sym+f'''<div style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 16px">
<sc-if value="{{{{entry}}}}" hint-placeholder-val="{{{{ {'false' if 'done: true' in init else 'true'} }}}}">
<h1 style="{hd(t,32,36)}; letter-spacing: -0.5px">What do we have in common?</h1>
{seg(1)}
<form onSubmit="{{{{go}}}}" style="display: flex; flex-direction: column; gap: 16px; margin: 0">
{field('a','First culture','Type a culture')}
{field('b','Second culture','Type another culture')}
<button type="submit" style="height: 52px; border: 0; border-radius: 8px; background: #1D2024; color: #FFFFFF; font: 600 17px 'Public Sans', sans-serif; cursor: pointer">Compare</button>
<sc-if value="{{{{hasMsg}}}}" hint-placeholder-val="{{{{ false }}}}"><div role="alert" style="font-size: 15px; line-height: 21px; color: #A3230F">{{{{msg}}}}</div></sc-if>
</form>
<div style="display: flex; flex-direction: column; gap: 4px; padding-top: 8px"><h2 style="{hd(t,18,23)}">Or start with a pair</h2>
<sc-for list="{{{{pairs}}}}" as="p" hint-placeholder-count="3"><button onClick="{{{{p.pick}}}}" style="min-height: 52px; padding: 0; display: flex; align-items: center; gap: 8px; border: 0; border-bottom: 1px solid #D8DBE0; background: transparent; color: #1D2024; font: 500 16px 'Public Sans', sans-serif; text-align: left; cursor: pointer">{F('p.fa',30)}{F('p.fb',30)}<span style="padding-left: 6px">{{{{p.label}}}}</span></button></sc-for></div>
</sc-if>
<sc-if value="{{{{done}}}}" hint-placeholder-val="{{{{ {'true' if 'done: true' in init else 'false'} }}}}">
<button onClick="{{{{back}}}}" style="align-self: flex-start; height: 44px; margin: -4px 0 -2px; padding: 0; display: flex; align-items: center; gap: 6px; border: 0; background: transparent; color: #1D2024; font: 600 16px 'Public Sans', sans-serif; cursor: pointer"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5l-5 5 5 5"></path></svg>Change cultures</button>
<div style="display: flex; gap: 10px">{F('a.flag',66)}{F('b.flag',66)}</div>
<h1 style="{hd(t,32,36)}; letter-spacing: -0.5px">{{{{a.name}}}} and {{{{b.name}}}}</h1>
<h2 style="{hd(t,22,27)}">What they share</h2>
<div style="display: flex; flex-direction: column; gap: 22px; flex-shrink: 0; padding-top: 4px"><sc-for list="{{{{rows}}}}" as="r" hint-placeholder-count="4">
<div style="display: flex; gap: 14px"><span aria-hidden="true" style="width: 48px; height: 48px; border-radius: 13px; background: #F1F2F4; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="32" height="32"><use href="{{{{r.icon}}}}"></use></svg></span><div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 7px"><h3 style="{hd(t,18,23)}">{{{{r.name}}}}</h3>{line('a')}{line('b')}</div></div>
</sc-for></div>
<div style="flex-shrink: 0; padding: 14px 16px; border-radius: 8px; background: #F1F2F4; font-size: 15px; line-height: 21px">This list grows as people add to it. These are common examples, not rules, and every family does things its own way.</div>
</sc-if>
</div>
{NAV}
</div>'''
    js='''class Component extends DCLogic {
constructor(p) { super(p); this.state = { INIT }; }
renderVals() {
const P = 'PRE';
const C = [['Japanese', 'japan'], ['Mexican', 'mexico'], ['Indian', 'india'], ['Chinese', 'china'], ['Turkish', 'turkey', 'türkiye', 'turkiye'], ['Finnish', 'finland'], ['Korean', 'korea', 'south korea'], ['Asian American']];
const shared = [
['candle', 'Ancestors are honored with food', { Japanese: 'At Obon, spirits are welcomed home with offerings on the family altar.', Chinese: 'Families sweep graves at Qingming and set out food at the Ghost Festival.', Korean: 'At Chuseok, families set a table for their ancestors.', Indian: 'Many Hindu families offer rice balls during Pitru Paksha.', Mexican: 'Favorite dishes go on the ofrenda for Día de Muertos.' }],
['shoe', 'Shoes come off at the door', { Japanese: 'You step up from the genkan in socks or slippers.', Chinese: 'Many homes keep slippers by the door for guests.', Korean: 'Shoes stay in the entryway, below the level of the floor.', Indian: 'Off at many homes, and at temples too.', Turkish: 'Hosts often keep spare slippers for visitors.', Finnish: 'Guests leave shoes in the hallway without being asked.', 'Asian American': 'Many families keep the rule, whatever the neighbors do.' }],
['chop', 'Never stand chopsticks up in rice', { Japanese: 'It looks like the bowl of rice offered at a funeral.', Chinese: 'It looks like incense burning for the dead.', Korean: 'It recalls the rice set out in rites for the dead.' }],
['env', 'Children get new year money', { Japanese: 'Otoshidama comes in small decorated envelopes.', Chinese: 'Hongbao are red, for luck.', Korean: 'Children bow deeply to elders, then receive it.', 'Asian American': 'Many families hand out envelopes at Lunar New Year.' }],
['four', 'Four is an unlucky number', { Japanese: 'One way to say it, shi, also means death.', Chinese: 'Sì sounds close to sǐ, the word for death.', Korean: 'Sa sounds like the word for death.' }],
['moon', 'The autumn moon is celebrated', { Japanese: 'People view the moon at tsukimi, with rice dumplings.', Chinese: 'Families share mooncakes at the Mid-Autumn Festival.', Korean: 'Chuseok falls on the full moon, with rice cakes called songpyeon.' }],
['eye', 'A jealous look can harm you', { Turkish: 'A blue glass nazar bead turns it away.', Mexican: 'Mal de ojo. Babies may wear a red bracelet for protection.', Indian: 'Nazar. A dot of kajal on a child’s face spoils the perfection.' }],
['tree', 'Nature has a spirit', { Japanese: 'In Shinto, kami can dwell in trees, rocks and waterfalls.', Finnish: 'In old folklore, Tapio rules the forest.', Indian: 'Many Hindus honor the Ganges as the goddess Ganga.', Korean: 'Sanshin, the mountain spirit, has shrines at many temples.' }],
['bowl', 'A guest never leaves hungry', { Chinese: 'Hosts keep adding food to your bowl.', Indian: 'An old Sanskrit teaching asks hosts to treat a guest as a god.', Turkish: 'Tea is poured almost as soon as you sit down.', Mexican: 'Refusing a plate can take more than one try.', 'Asian American': '“Have you eaten?” is how many elders say they care.' }],
['bath', 'Bathing is a social event', { Japanese: 'You wash first, then soak in a shared hot spring.', Korean: 'Families spend hours at a jjimjilbang, a heated bathhouse.', Turkish: 'The hammam has long been a place to meet and talk.', Finnish: 'Friends and family sit together in the sauna.' }],
['candle', 'Candles are lit on graves', { Mexican: 'Families light them through the night for Día de Muertos.', Finnish: 'Cemeteries glow on Christmas Eve.' }]
];
const s = this.state, flag = i => '#' + P + 'f' + i;
const clean = x => x.trim().toLowerCase().replace(/ (culture|cultures|people)$/, '');
const find = x => C.findIndex(c => c.some(n => n.toLowerCase() === clean(x)));
const field = k => { const v = s[k], i = find(v), q = clean(v);
const hits = i >= 0 || !q ? [] : C.map((c, n) => ({ c, n })).filter(o => o.c.some(n => n.toLowerCase().split(' ').some(w => w.startsWith(q)) || n.toLowerCase().startsWith(q))).slice(0, 3);
return { text: v, i, known: i >= 0, filled: !!v, name: i >= 0 ? C[i][0] : '', flag: flag(Math.max(i, 0)), line: i >= 0 ? '#1D2024' : '#858A92', type: e => this.setState({ [k]: e.target.value, msg: '' }), clear: () => this.setState({ [k]: '', msg: '' }),
open: hits.length > 0, hits: hits.map((o, n) => ({ name: o.c[0], flag: flag(o.n), rule: n ? '1px solid #D8DBE0' : '0', pick: () => this.setState({ [k]: o.c[0], msg: '' }) })) }; };
const a = field('a'), b = field('b'), done = s.done && a.known && b.known;
const go = e => { if (e && e.preventDefault) e.preventDefault();
const bad = [a, b].find(f => f.filled && !f.known);
const msg = !a.filled || !b.filled ? 'Type a culture in both boxes first.' : bad ? 'We don’t have “' + bad.text.trim() + '” yet. You can suggest it in Add yours.' : a.i === b.i ? 'Pick two different cultures.' : '';
this.setState(msg ? { msg } : { done: true, msg: '' }); };
const sh = shared.filter(r => r[2][a.name] && r[2][b.name]).map(r => ({ icon: '#' + P + 'i' + r[0], name: r[1], at: r[2][a.name], bt: r[2][b.name] }));
return { a, b, go, done, entry: !done, msg: s.msg, hasMsg: !!s.msg, back: () => this.setState({ done: false }), rows: sh, 
pairs: [[3, 0], [1, 2], [4, 5]].map(p => ({ fa: flag(p[0]), fb: flag(p[1]), label: C[p[0]][0] + ' and ' + C[p[1]][0], pick: () => this.setState({ a: C[p[0]][0], b: C[p[1]][0], msg: '' }) })) };
}
}'''.replace('INIT',init).replace('PRE',pre)
    x=page(t,title,390,body).replace('"height":844',f'"height":{H}')
    i=x.index('class Component'); return x[:i]+js+x[x.index('\n</script>',i):]
d=sys.argv[1]; import glob
idx=[f for f in glob.glob(d+'/*blob*') if f.endswith('.json')]; import os
j=json.load(open(max(idx,key=os.path.getmtime)))
s=open(max(glob.glob(d+'/*blob*.html'),key=os.path.getmtime)).read()
m='common?</h1>\n'; assert s.count(m)==1 and 'Compare two' not in s
s=s.replace(m,m+seg(0)+'\n').replace('padding: 24px 20px 0','padding: 18px 20px 0').replace('gap: 14px; overflow: hidden','gap: 12px; overflow: hidden',1)
open('StyleMixScreen.dc.html','w').write(s)
open('StyleMixCompare.dc.html','w').write(build('cp','Compare two cultures',844,"a: '', b: '', done: false, msg: ''"))
RH=1270
open('StyleMixResult.dc.html','w').write(build('rs','Chinese and Japanese compared',RH,"a: 'Chinese', b: 'Japanese', done: true, msg: ''"))
for k,x,h,ti in(('Compare',0,844,'Explore: type two cultures'),('Result',470,RH,'Explore: Chinese and Japanese')):
    fn=f'StyleMix{k}.dc.html'; j['boards'][fn]=dict(x=x,y=1450,w=390,h=h,title=ti,page='mix',is_interactive=True)
    if fn not in j['order']: j['order'].append(fn)
json.dump(j,open('canvas.json','w'))
