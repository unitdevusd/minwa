# Checks who can do what, straight against the server.
import urllib.request as R,json,http.cookiejar as C,sys
H='http://localhost:8787'
def req(m,p,v=None,ck='',o=H,ct='application/json'):
    r=R.Request(H+p,method=m,data=None if v is None else (v if isinstance(v,bytes) else json.dumps(v).encode())); 
    if v is not None: r.add_header('Content-Type',ct)
    if ck: r.add_header('Cookie',ck)
    if o: r.add_header('Origin',o)
    try: x=OP.open(r); return x.status,x.read(),x.headers
    except R.HTTPError as e: return e.code,e.read(),e.headers
class N(R.HTTPRedirectHandler):
    def redirect_request(*a): return None
OP=R.build_opener(N,R.ProxyHandler({}))
def login(who,tamper=''):
    s,_,h=req('GET','/api/login'); flow=h['Set-Cookie'].split(';')[0]; g=R.Request(h['Location']); g.add_header('Cookie','who='+who+tamper)
    try: OP.open(g)
    except R.HTTPError as e: cb=e.headers['Location']
    s,b,h=req('GET',cb[len(H):],ck=flow); cs=[c.split(';')[0] for c in h.get_all('Set-Cookie')]; return next((c for c in cs if c.startswith('__Host-minwa=')),None)
n=0
def ok(name,got,want):
    global n; n+=1
    if got!=want: print('FAIL',name,got,want)
start=lambda ck='':json.loads(req('GET','/api/start',ck=ck)[1])
a,b,boss=login('amy'),login('bob'),login('boss'); A,B=start(a)['me']['uid'],start(b)['me']['uid']
I={'items':{'x1':{'kind':'c','pic':'p','name':'n','how':'h','who':'kr','scope':'all','part':'','src':'','at':1,'st':'Waiting','why':''}}}
ok('signed out me',start()['me'],None); ok('bad state',login('amy','; evil=1'),None); ok('unverified',login('unverified'),None)
ok('own put',req('PUT','/api/sug/'+A,I,a)[0],200); ok('others put',req('PUT','/api/sug/'+A,I,b)[0],403); ok('others get',req('GET','/api/sug/'+A,ck=b)[0],403); ok('others del',req('DELETE','/api/sug/'+A,ck=b)[0],403); ok('anon put',req('PUT','/api/sug/'+A,I)[0],401)
ok('cross-site',req('PUT','/api/sug/'+A,I,a,o='https://evil.example')[0],403); ok('no origin',req('PUT','/api/sug/'+A,I,a,o=None)[0],403); ok('not json',req('PUT','/api/sug/'+A,I,a,ct='text/plain')[0],415)
ap={**I['items']['x1'],'link':'new','okAt':1}; ap.pop('st'); ap.pop('why')
ok('user approve',req('PUT','/api/approved/x1',ap,a)[0],403); ok('anon approve',req('PUT','/api/approved/x1',ap)[0],401); ok('admin approve',req('PUT','/api/approved/x1',ap,boss)[0],200); ok('user unapprove',req('DELETE','/api/approved/x1',ck=a)[0],403)
ok('bob sees',start(b)['sug'],[]); ok('public sees',any('uid' in json.dumps(x) or '@' in json.dumps(x) for x in start()['approved']),False); ok('admin sees',A in [x['id'] for x in start(boss)['sug']],True)
ok('unknown field',req('PUT','/api/sug/'+A,{'items':{'x':{'evil':'1'}}},a)[0],400); ok('unknown part',req('PUT','/api/sug/'+A,{'admin':{}},a)[0],400); ok('proto',req('PUT','/api/sug/'+A,b'{"items":{"__proto__":{"name":"x"}}}',a)[0],400); ok('constructor',req('PUT','/api/sug/'+A,{'constructor':{}},a)[0],400)
ok('too many',req('PUT','/api/sug/'+A,{'items':{'i%d'%i:I['items']['x1'] for i in range(61)}},a)[0],429); ok('long',req('PUT','/api/sug/'+A,{'items':{'x':{'name':'a'*201}}},a)[0],400)
ok('patch missing',req('PATCH','/api/sug/'+B,I,b)[0],404); ok('patch',req('PATCH','/api/sug/'+A,{'items':{'x1':{'st':'Declined'}}},boss)[0],200); g=json.loads(req('GET','/api/sug/'+A,ck=a)[1])['v']['items']['x1']; ok('merged',(g['st'],g['name']),('Declined','n'))
ok('forged cookie',start('__Host-minwa=abc')['me'],None); ok('sql',req('GET',"/api/sug/x'%20OR%201=1",ck=boss)[0],404)
req('POST','/api/signout',ck=b); ok('signed out',start(b)['me'],None); ok('delete me',req('DELETE','/api/me',ck=a)[0],200); ok('gone',(start(a)['me'],A in [x['id'] for x in start(boss)['sug']]),(None,False)); req('DELETE','/api/approved/x1',ck=boss)
s,_,h=req('GET','/'); ok('headers',"script-src 'self'" in h['Content-Security-Policy'],True); ok('deep link',req('GET','/anything')[0],200)
AD={'biz':'Abol Café','who':'Selam','mail':'s@abol.example','tel':'','what':'Coffee ceremony','pages':'','at':1}
ok('ad anon',req('PUT','/api/ads/ad1',AD,'')[0],200); ok('ad again',req('PUT','/api/ads/ad1',AD,'')[0],409); ok('ad bad mail',req('PUT','/api/ads/ad2',{**AD,'mail':'x'})[0],400); ok('ad extra',req('PUT','/api/ads/ad3',{**AD,'evil':'1'})[0],400)
ok('ad cross-site',req('PUT','/api/ads/ad4',AD,o='https://evil.example')[0],403); ok('ads hidden',start(b).get('ads'),[]); ok('ads admin',[x['id'] for x in start(boss)['ads']],['ad1'])
ok('ad signed-out del',req('DELETE','/api/ads/ad1',ck=b)[0],401); ok('ad admin del',req('DELETE','/api/ads/ad1',ck=boss)[0],200); ok('ad gone',start(boss)['ads'],[])
print('API checks',n)
