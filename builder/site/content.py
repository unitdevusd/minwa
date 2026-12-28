import json
from parse import SUBCN,load,N,IDT,american,KEEP,SMALL,more,AFR,CAR,NAF,HORN,BAF,LAT
P,X,T,_=load('content')
for _i in ('feet','wrapgift','threshold','whistle','righthand'): P[_i]['topic']='Don’t'  # taboos that also belong on the Don’t tab
OWN,_b=american(P,X); assert not _b,_b
LATE=[]
def _h(k,c,v,g=False):
    if g: LATE.append((k,c,v)); return True
    e=P[k]['e'] if k in P else X.setdefault(k,{})
    if c in e: return False
    e[c]=v; return True
def _a(k,c,v,g=False):
    e=OWN.setdefault(k,{})
    if c in e: return False
    e[c]=v; return True
BAD=more('content','home2.txt',P,X,_h)+more('content','home3.txt',P,X,_h)+more('content','home4.txt',P,X,_h)+more('content','home5.txt',P,X,_h)+more('content','home6.txt',P,X,_h)+more('content','home7.txt',P,X,_h)+more('content','american2.txt',P,X,_a)+more('content','china.txt',P,X,_h)
for k,c,v in LATE: _h(k,c,v)  # general lines only fill gaps
ASIA='cn tw jp kr mn bo hm vn th la kh mm my sg id ph bn tl in pk bd np lk bt mv af kz uz tm kg tj ir iq sy lb jo ps il sa ye om ae qa bh kw tr ge am az cy'.split()
for c in ASIA: a=N[c].split('|'); N[c+'u']=a[0]+' American|'+a[0]+' America'+('|'+','.join(k+' american' for k in a[2].split(',')) if len(a)>2 else '')
for k,e in OWN.items():
    t=P[k]['e'] if k in P else X.setdefault(k,{})
    for c,v in e.items(): t[c+'u']=v
# Asian American lines: only what is listed in aa.txt, so nothing is claimed for everyone that isn't
_t=lambda l:l.rstrip('\n').replace("'",'’')
AA=dict(_t(l).split('|') for l in open('content/aa.txt') if l[0]!='#')
for k in list(P)+[k for k in X if k not in P]:
    e=P[k]['e'] if k in P else X[k]
    if 'aa' in e:
        if k in AA: e['aa']=list(e['aa']); e['aa'][2]=AA.pop(k)
        else: del e['aa']
assert not AA,AA.keys()
for l in open('content/amfix.txt'):
    if l[0]=='#': continue
    c,k,v=_t(l).split('|'); e=P[k]['e'] if k in P else X[k]; assert c+'u' in e,(c,k)
    if v: e[c+'u']=list(e[c+'u']); e[c+'u'][2]=v
    else: del e[c+'u']
# line-by-line check of every group's own lines
_all=set()
for l in open('content/verdict.txt'):
    if l[0]=='#': continue
    c,k,v=_t(l).split('|') if l.count('|')==2 else (l.strip().split('|')+[''])[:3]
    if k=='*': _all.add(c); _keep={}; continue
    e=P[k]['e'] if k in P else X[k]; assert c+'u' in e,(c,k)
    if c in _all and v=='=': e[c+'u']=(list(e[c+'u'])+['']*4)[:4]+['OK']
    if v=='-': del e[c+'u']
    elif v not in ('=',''): e[c+'u']=(list(e[c+'u'])+['']*4)[:4]; e[c+'u'][2]=v; e[c+'u'].append('OK')
for k in list(P)+list(X):
    e=P[k]['e'] if k in P else X.get(k,{})
    for c in _all:
        if c+'u' in e and (len(e[c+'u'])<5 or e[c+'u'][4]!='OK'): del e[c+'u']
for k in list(P)+list(X):
    e=P[k]['e'] if k in P else X.get(k,{})
    for n,v in list(e.items()):
        if len(v)>4 and v[4]=='OK': e[n]=v[:4]
# everyday American life, which Asian Americans share with everyone else
AMER='midnight babyshower bouquet losttooth comingofage homecoming harvest halloween freedom love cookout potluck takeplate superbowl fridaynight prom graduation tipping streetlights kabaddi doubledutch handgames playcards lineup wish woodknock anthem reunion groundhog coffee weeklymeal soup birthdaysoup cashgift dap opening thirteen repast'.split()
assert all('us' in P[k]['e'] for k in AMER)
def pack(e):
    g={}
    for c,v in e.items(): g.setdefault('|'.join(v+['']*(4-len(v))).rstrip('|'),[]).append(c)
    return '\n'.join(','.join(cs)+'|'+t for t,cs in g.items())
P.pop('hotcold') # removed at the owner's request: reads as science, not a custom
import re as _re
_q=lambda l:_re.sub(r'(^|[\s(|])"',r'\1“',l).replace('"','”').replace("'",'’')
for l in open('content/titles.txt'): # plain titles, checked by the owner
    i,t,n=_q(l.rstrip('\n')).split('|'); assert i in P,i; P[i]['name']=t
    if n: P[i]['intro']=n
DATA=dict(SUBCN=[N[x].split('|')[0] for x in SUBCN],AMER=AMER,KEEP=sorted(KEEP),U=ASIA,N={c:v.split('|') for c,v in N.items()},T=T,X={k:pack(e) for k,e in X.items()},O={k:T.index(t) for k,t in IDT.items()},P=[[i,p['kind'],p['pic'],p['name'],p['intro'],T.index(p['topic']),pack(p['e'])] for i,p in P.items()])
nm=lambda s:[N[c].split('|')[0] for c in s.split()]
EA='cn tw jp ok kr mn bo hm';SE='vn th la kh mm my sg id ph bn tl hm';SA='in pk bd np lk bt mv af';CA='kz uz tm kg tj';WA='ir iq sy lb jo ps il sa ye om ae qa bh kw tr';CU='ge am az cy'
G={'Asian cultures':nm(' '.join(dict.fromkeys((EA+' '+SE+' '+SA+' '+CA+' '+WA+' '+CU+' aa').split()))),'East Asian cultures':nm(EA),'Southeast Asian cultures':nm(SE),'South Asian cultures':nm(SA),'Central Asian cultures':nm(CA+' af mn'),'West Asian and Middle Eastern cultures':nm(WA+' '+CU),'Asian American cultures':nm('aa '+' '.join(c+'u' for c in ASIA)),'American cultures':nm('us ba aa hw '+' '.join(c+'u' for c in ASIA)),'Black American ancestors':nm(AFR),'African cultures':nm(' '.join([AFR,BAF,HORN,NAF])),'Caribbean cultures':nm(CAR),'African diaspora cultures':nm('ba '+CAR),'Spanish-speaking cultures':nm('es '+LAT+' cu dr pr gq'),'European cultures':nm('gb ie fr de it pt es nl be lu ch at li mc ad sm mt dk no se is fi ee lv lt pl cz sk hu si hr bih rs me xk mk al gr bg ro md ua by ru tr ge am cy'),'Oceanian and Pacific cultures':nm('au nz fj pg ws to vu sb ki tv nr pw mh fm gu hw'),'North American cultures':nm('us ca mx'),'Latin American cultures':nm(LAT+' cu dr pr br'),'Chinese cultures':nm('cn tw '+' '.join(SUBCN))}
G['Hispanic cultures']=list(G['Spanish-speaking cultures'])  # people search “Hispanic”; same cultures as Spanish-speaking
full={k:[c for c in p['e'] if not (c.endswith('u') and c[:-1] in ASIA)] for k,p in P.items()}
def fa(d): return [k+' '+N[c].split('|')[0] for k,cs in d.items() for c in (full[k] if cs=='*' else cs.split())]
FA={'Muslim traditions':fa(dict(iftar='*',eidfitr='*',eidadha='*',ramdrum='*',ashura='*',jinn='*',cupping='sa ae ye iq my pk ir',books='sa ir af id my tr bn',haircut='pk bd id my bn mv sa ae qa kw bh om ye jo iq',pilgrimage='sa iq ir',merit='pk bd sa ae qa kw ir tr id my',fasting='sa ae qa kw bh om ye iq sy lb jo ps tr ir af pk bd az uz tj tm kz kg id my bn mv sg')),
'Buddhist traditions':['dead Japanese','dead Chinese','dead Thai','dead Lao','dead Cambodian','dead Vietnamese']+fa(dict(buddha='*',days='jp kr cn tw vn bo bt th kh mm lk',merit='th la mm kh lk np bt bo',prayerflags='bo bt np',altar='jp',comingofage='mm th la kh',lights='la mm lk kr jp')),
'Hindu traditions':['dead Indian','dead Nepali','tree Indian','tree Nepali','bowl Indian']+fa(dict(sacredfire='in np bd',holi='*',raksha='*',dashain='in np bd id lk',lights='in np bd pk sg my lk',haircut='in np',firstrice='in np bd',rangoli='in np lk bd sg my',days='in np')),
'Christian traditions':['dead Filipino','grave Armenian','grave Georgian','grave Filipino','grave Cypriot']+fa(dict(christmas='*',easter='us ba am ge cy lb sy jo ps iq ph in',watchnight='ba us',churchlife='*',fasting='am ge cy ph ba us',homegoing='ba',days='ph am ge cy')),
'Jewish traditions':['eye Israeli']+[k+' Israeli' for k,p in P.items() if 'il' in p['e']],
'Sikh traditions':fa(dict(merit='in',headwrap='in',sacredfire='in',april='in')),'Shinto traditions':['tree Japanese']+fa(dict(monthx='') if 0 else dict(month='jp',watchnight='jp',amulet='jp',wish='jp')),'Gullah Geechee traditions':fa(dict(geechee='ba',doorguard='ba',bottletree='ba',ghostlady='ba',circledance='ba',water='ba'))}
ICX={'lantern':'M18 8h12M24 3v5M16 12h16c7 8 7 16 0 24H16c-7-8-7-16 0-24zM24 12v24M24 36v9','kite':'M24 4l14 16-14 18L10 20zM24 4v34M10 20h28M24 38c5 3-4 4 0 7','ring':'M24 44a13 13 0 1 0 0-26 13 13 0 0 0 0 26M18 5h12l4 5-10 8-10-8z','baby':'M17 19h14v21a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4zM15 19h18M19 19v-4h10v4M21 15c0-9 6-9 6 0M17 27h6M17 34h6','cake':'M7 42h34M11 42V28h26v14M11 33c4 5 5 0 9 0s5 5 9 0 5 0 8 0M24 28v-9M24 7c4 4 4 8 0 8s-4-4 0-8','drum':'M8 16c0-8 32-8 32 0s-32 8-32 0v16c0 8 32 8 32 0V16M14 21l6 16M34 21l-6 16','note':'M18 36V10l20-4v26M18 36a5 5 0 1 1-10 0 5 5 0 0 1 10 0M38 32a5 5 0 1 1-10 0 5 5 0 0 1 10 0','dress':'M18 5l6 7 6-7 13 9-5 8-5-2v23H15V20l-5 2-5-8zM24 12v31','hand':'M16 44c-5-6-8-12-9-18 3-2 5 1 7 4V13c0-4 5-4 5 0v10V8c0-4 5-4 5 0v15V10c0-4 5-4 5 0v14V15c0-4 5-4 5 0v16c0 6-2 9-4 13z','knot':'M24 24c-6-9-17-9-17 0s11 9 17 0 17-9 17 0-11 9-17 0','tea':'M8 18h26v8c0 10-5 15-13 15S8 36 8 26zM34 21c9-1 9 12-2 11M16 5c-3 3 3 5 0 8M26 5c-3 3 3 5 0 8','egg':'M24 5c8 0 14 13 14 23a14 14 0 0 1-28 0C10 18 16 5 24 5zM11 24c4-4 5 3 9 0s5 3 9 0 5 2 8 0','fish':'M5 24c8-12 22-12 28 0-6 12-20 12-28 0zM33 24l9-8v16zM13 22v1','broom':'M40 5L26 22M19 19l12 10-7 14L6 31zM12 35l4-6M18 39l4-7','door':'M12 43V6h24v37M6 43h36M30 24v3','star':'M24 5l6 12 13 2-10 9 3 14-12-7-12 7 3-14L5 19l13-2z','water':'M24 5c8 11 13 17 13 24a13 13 0 0 1-26 0c0-7 5-13 13-24zM17 30c0 4 3 7 7 7','mask':'M8 10c10 5 22 5 32 0 2 18-4 32-16 32S6 28 8 10zM15 21h6M27 21h6M17 31c4 5 10 5 14 0','flower':'M24 8c6 8 6 20 0 28-6-8-6-20 0-28zM24 36C14 36 7 30 6 18c8 0 14 6 18 18zM24 36c10 0 17-6 18-18-8 0-14 6-18 18zM12 42h24','coin':'M24 42a18 18 0 1 0 0-36 18 18 0 0 0 0 36M19 19h10v10H19z','book':'M24 12c-5-4-12-4-18-2v28c6-2 13-2 18 2 5-4 12-4 18-2V10c-6-2-13-2-18 2zM24 12v28','house':'M5 23L24 7l19 16M11 19v23h26V19M20 42V30h8v12','pot':'M6 18h36M10 18v14c0 6 5 9 14 9s14-3 14-9V18M19 12h10M24 12v6','bread':'M6 27c0-17 36-17 36 0v10H6zM16 22l3 6M25 20l3 6M34 22l2 5','hat':'M5 34h38M12 34c0-16 4-23 12-23s12 7 12 23M12 28h24','sun':'M24 33a9 9 0 1 0 0-18 9 9 0 0 0 0 18M24 4v5M24 39v5M4 24h5M39 24h5M10 10l3 3M35 35l3 3M38 10l-3 3M13 35l-3 3','bird':'M5 14c9-1 15 2 19 8 4-6 10-9 19-8-4 8-9 12-15 13l-4 12-4-12C14 26 9 22 5 14z','game':'M9 9h30v30H9zM17 17v1M31 31v1M24 24v1M31 17v1M17 31v1','heart':'M24 41C10 31 5 24 5 17c0-11 15-12 19-2 4-10 19-9 19 2 0 7-5 14-19 24z','comb':'M8 10h32v10H8zM11 20v18M17 20v15M23 20v15M29 20v15M36 20v18','cup':'M12 8h24l-3 32H15zM13 18h22','basket':'M6 20h36l-5 22H11zM12 20c2-18 22-18 24 0M8 30h32M18 20l2 22M30 20l-2 22','rope':'M6 14c6 0 6 10 12 10s6-10 12-10 6 10 12 10M6 24c6 0 6 10 12 10s6-10 12-10 6 10 12 10'}
# Israeli and Palestinian flags sit side by side on every page that has both, so neither is shown without the other.
for _p in P.values():
    _k = list(_p['e'])
    if 'il' in _k and 'ps' in _k:
        _a, _b = sorted(['il', 'ps'], key=_k.index); _i = _k.index(_a); _i = 4 if _i == 5 else _i  # keep the pair together inside the first six shown
        _k = [x for x in _k if x not in ('il', 'ps')]; _k[_i:_i] = [_a, _b]
        _p['e'] = {x: _p['e'][x] for x in _k}
# An American group's line stays on a page that also has its home culture only when it is done differently
# from both the home country and other Americans. Everything else on such a page is the same custom twice.
AMKEEP=set(tuple(x.split(':')) for x in '''cn:lny vn:lny jp:luckyfood ir:firejump cn:teaceremony in:procession in:babyname in:comingofage cn:homegoing
jp:savings kr:savings in:opening jp:sharedwork bt:sharedwork hm:sharedwork cn:organizations kr:organizations in:organizations ge:bread
ye:coffee ye:iftar tr:iftar kr:cookout cn:holidaytable bt:elders ph:gifts th:spirithouse hm:shaman jp:lights bd:eidadha kh:dragonboat
bt:dashain in:freedom pk:freedom jp:dayofremembrance kr:dayofremembrance ph:heritage kr:churchlife th:merit mm:merit jp:pilgrimage
vn:pilgrimage hm:newroots lb:fiesta jp:drum ph:stepping in:stepping kh:stepping sy:textiles cn:twonames jp:fusion kr:fusion ph:fusion in:fusion in:careers'''.split())
for _k in list(P)+list(X):
    _e=P[_k]['e'] if _k in P else X[_k]
    for _c in [c for c in list(_e) if c.endswith('u') and c[:-1] in _e and c!='us' and c[:-1] in N]:
        if (_c[:-1],_k) not in AMKEEP: del _e[_c]
# ...and anywhere else: lines for customs the home country does the same way are not the American group's own.
AMSAME=set(tuple(x.split(':')) for x in '''jp:sharedwork jp:repast jp:drum jp:dead jp:savings jp:organizations kr:savings in:opening in:comingofage
vn:moneydance iq:holidaytable bt:lights np:circledance hm:takraw ps:oralhistory bo:heritage mm:heritage id:churchlife iq:churchlife
cy:churchlife cy:dayofremembrance mm:dayofremembrance az:dayofremembrance tr:eye cn:env kr:env kr:moon kr:bath'''.split())
for _c,_k in AMSAME:
    _e=P[_k]['e'] if _k in P else X[_k]
    assert _c+'u' in _e,(_c,_k); del _e[_c+'u']
# links from a line to the page that explains a custom it mentions (made by matching custom names, see content/links.json)
import json as _json
_skip={'lentils','couscous','halva','tamales','emancipation','cheese','turban','boba','doro','griot','koto','himba','xhosa','maasai','herero','mossi','puja','dhaka','diablos'}
_fix={'henna':'henna'}
def _name(c):
    if c in N: return N[c].split('|')[0]
    if c.endswith('u') and c[:-1] in N: return N[c[:-1]].split('|')[0]+' American'
    return c
DATA['LK']={}
for _k,_g in _json.load(open('content/links.json')).items():
    _p,_c=_k.split('|')
    if _p not in P: continue
    _g=[[t,_fix.get(t.lower(),g)] for t,g in _g if t.lower() not in _skip and g in P]; _g=[x for x in _g if x[1]!=_p]
    if _g: DATA['LK'].setdefault(_p,{})[_name(_c)]=_g
# short English meanings for foreign words, added after their first use in each line (content/gloss.txt)
import re as _re
_G=[l.rstrip('\n').split('|',1) for l in open('content/gloss.txt',encoding='utf-8') if l.strip() and l[0]!='#']
_G=sorted(((w.replace("'",'’'),m.replace("'",'’')) for w,m in _G),key=lambda x:-len(x[0]))
_GR=[(_re.compile(r'(?<![\w’])'+_re.escape(w)+r'(?![\w’])(?:[.,!?]?[”"’]+|[!?]+)?',_re.I),m) for w,m in _G]
GLOSSED=[]
def _gloss(s):
    if not s: return s
    used=[]; ins=[]
    for rx,m in _GR:
        for x in rx.finditer(s):
            a,b=x.span()
            if any(a<u2 and b>u1 for u1,u2 in used): continue
            rest=s[b:b+40].lstrip(' ,')
            if rest.startswith('(') or s[b:b+5].startswith(', or ') or rest.lower().startswith('meaning ') or m.lower().strip('“”') in s.lower(): used.append((a,b)); break
            used.append((a,b))
            nx=_re.match(r'\s+([A-Za-z]+)',s[b:])
            if nx and nx.group(1).lower().rstrip('s')==_re.findall(r'[a-z]+',m.lower())[-1].rstrip('s'): b+=nx.end()
            ins.append((b,' ('+m+')')); break
    for b,t in sorted(ins,reverse=True): s=s[:b]+t+s[b:]
    if ins: GLOSSED.append(s)
    return s
for _p in P.values():
    _p['intro']=_gloss(_p['intro'])
    for _c,_v in list(_p['e'].items()): _p['e'][_c]=[_v[0],_v[1],_gloss(_v[2])]+list(_v[3:])
for _e in X.values():
    for _c,_v in list(_e.items()): _e[_c]=[_v[0],_v[1],_gloss(_v[2])]+list(_v[3:])
# package the pages again now that every change above is applied
for _gone in ('organizations',): P.pop(_gone,None); X.pop(_gone,None)  # removed at the owner's request: not distinctive enough
DATA['P']=[[i,p['kind'],p['pic'],p['name'],p['intro'],T.index(p['topic']),pack(p['e'])] for i,p in P.items()]
DATA['X']={k:pack(e) for k,e in X.items()}
