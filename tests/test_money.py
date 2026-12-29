# Checks paid ads, coffees and the admin dashboard, against the server and the stand-in for Stripe.
import urllib.request as R,json,hmac,hashlib,time,base64,re
H='http://localhost:8787'
class N(R.HTTPRedirectHandler):
    def redirect_request(*a): return None
OP=R.build_opener(N,R.ProxyHandler({}))
def req(m,p,v=None,ck='',o=H,h=None):
    r=R.Request(H+p,method=m,data=None if v is None else (v if isinstance(v,bytes) else json.dumps(v).encode()))
    if v is not None: r.add_header('Content-Type','application/json')
    if ck: r.add_header('Cookie',ck)
    if o: r.add_header('Origin',o)
    for k,x in (h or {}).items(): r.add_header(k,x)
    try: x=OP.open(r); return x.status,x.read(),x.headers
    except R.HTTPError as e: return e.code,e.read(),e.headers
def J(*a,**k): s,b,_=req(*a,**k); return s,(json.loads(b) if b[:1] in (b'{',b'[') else b)
def login(who):
    s,_,h=req('GET','/api/login'); flow=h['Set-Cookie'].split(';')[0]; g=R.Request(h['Location']); g.add_header('Cookie','who='+who)
    try: OP.open(g)
    except R.HTTPError as e: cb=e.headers['Location']
    s,b,h=req('GET',cb[len(H):],ck=flow); return next(c.split(';')[0] for c in h.get_all('Set-Cookie') if c.startswith('__Host-minwa='))
def hook(ev,secret='whsec_local'):
    b=json.dumps(ev).encode(); t=str(int(time.time())); sig=hmac.new(secret.encode(),(t+'.').encode()+b,hashlib.sha256).hexdigest()
    return req('POST','/api/stripe',b,o=None,h={'Stripe-Signature':'t=%s,v1=%s'%(t,sig)})[0]
n=0
def ok(name,got,want):
    global n; n+=1
    if got!=want: print('FAIL',name,got,want)
live=lambda:[x['id'] for x in J('GET','/api/start')[1]['live']]
amy,bob,boss=login('ana'),login('ben'),login('boss')
ok('anon biz',J('GET','/api/biz')[0],401)
ok('no biz yet',J('GET','/api/biz',ck=amy)[1]['biz'],None)
AD={'name':'Abol Café','culture':'Ethiopian','area':'Pacific Ave · Stockton','link':'https://abol.example/menu','offer':'A free cup of buna with any meal.','code':'MINWA','until':'Jan 31'}
ok('bad link',J('PUT','/api/biz',{**AD,'link':'javascript:alert(1)'},ck=amy)[0],400)
ok('unknown field',J('PUT','/api/biz',{**AD,'status':'live'},ck=amy)[0],400)
ok('save draft',J('PUT','/api/biz',AD,ck=amy),(200,{'status':'draft'}))
ok('cross-site save',J('PUT','/api/biz',AD,ck=amy,o='https://evil.example')[0],403)
PNG='data:image/png;base64,'+base64.b64encode(bytes.fromhex('89504e470d0a1a0a0000000d4948445200000001000000010806000000'+'1f15c4890000000d49444154789c6360000000000500010d0a2db40000000049454e44ae426082')).decode()
ok('bad picture',J('PUT','/api/biz/pic',{'data':'data:text/html;base64,PGI+'},ck=amy)[0],400)
ok('picture',J('PUT','/api/biz/pic',{'data':PNG},ck=amy)[0],200)
ok('missing pages',J('PUT','/api/biz',{'submit':True},ck=amy)[0],400)
ok('bad page',J('PUT','/api/biz',{'pages':['../x']},ck=amy)[0],400)
ok('submit',J('PUT','/api/biz',{'pages':['billfight','potluck'],'daily':1000,'submit':True},ck=amy),(200,{'status':'review'}))
B=J('GET','/api/biz',ck=amy)[1]; ID=B['biz']['id']
ok('in review',B['biz']['status'],'review'); ok('no card info leaks',('pm' in B['biz'],'customer' in B['biz']),(False,False))
ok('bob sees nothing',J('GET','/api/biz',ck=bob)[1]['biz'],None)
ok('user admin',J('GET','/api/admin',ck=bob)[0],403); ok('anon admin',J('GET','/api/admin')[0],401)
A=J('GET','/api/admin',ck=boss)[1]; ok('admin sees',[b['status'] for b in A['biz'] if b['id']==ID],['review'])
ok('not live in review',ID in live(),False)
ok('user approve',J('PUT','/api/admin/biz/'+ID,{'status':'live'},ck=amy)[0],403)
ok('approve',J('PUT','/api/admin/biz/'+ID,{'status':'live'},ck=boss)[0],200)
ok('no card, not shown',ID in live(),False)
s,v=J('POST','/api/biz/card',ck=amy); ok('card page',(s,v.get('url','').startswith('https://checkout.stripe.com/')),(200,True))
ok('forged notice',hook({'type':'checkout.session.completed','data':{'object':{'mode':'setup','setup_intent':'seti_x','customer':'cus_1','metadata':{'biz':ID}}}},'wrong'),400)
ok('card saved',hook({'type':'checkout.session.completed','data':{'object':{'id':'cs_s','mode':'setup','setup_intent':'seti_ok','customer':'cus_1','metadata':{'biz':ID}}}}),200)
B=J('GET','/api/biz',ck=amy)[1]; ok('card name',(B['biz']['card'],B['biz']['cardName']),(True,'Visa ending 4242'))
ok('live now',ID in live(),True)
L=[x for x in J('GET','/api/start')[1]['live'] if x['id']==ID][0]['v']; ok('live shows',(L['name'],L['pages'],'link' in L),('Abol Café',['billfight','potluck'],False))
s,b,h=req('GET','/api/pic/'+ID+'?p=billfight',o=None); ok('picture shows',(s,h['Content-Type']),(200,'image/png'))
s,b,h=req('GET','/api/tap/'+ID+'?p=billfight',o=None); ok('tap goes on',(s,h['Location']),(302,'https://abol.example/menu'))
req('GET','/api/tap/'+ID+'?p=billfight',o=None)
B=J('GET','/api/biz',ck=amy)[1]; ok('counted once',(B['stats']['views'],B['stats']['taps'],B['stats']['cents'],B['owed']['cents']),(1,1,50,50))
ok('by page',[(p['page'],p['t']) for p in B['stats']['pages']],[('billfight',1)])
ok('user price',J('PUT','/api/admin/price',{'cents':75},ck=amy)[0],403); ok('price',J('PUT','/api/admin/price',{'cents':75},ck=boss)[0],200); ok('price shows',J('GET','/api/biz',ck=amy)[1]['price'],75)
r=J('POST','/api/admin/bill/'+ID,ck=boss)[1]; ok('billed',r['charged'],50)
bill=J('GET','/api/biz',ck=amy)[1]['bills'][0]; ok('bill due',(bill['cents'],bill['status']),(50,'due'))
ok('paid notice',hook({'type':'charge.succeeded','data':{'object':{'payment_intent':'pi_1','receipt_url':'https://pay.stripe.com/receipts/x','metadata':{'bill':bill['id']}}}}),200)
B=J('GET','/api/biz',ck=amy)[1]; ok('bill paid',(B['bills'][0]['status'],B['bills'][0]['receipt'],B['owed']['cents']),('paid','https://pay.stripe.com/receipts/x',0))
ok('pause',J('POST','/api/biz/pause',ck=amy)[0],200); ok('paused hides',ID in live(),False); J('POST','/api/biz/resume',ck=amy); ok('resumed',ID in live(),True)
ok('new words, new review',J('PUT','/api/biz',{'offer':'Two free cups'},ck=amy)[1]['status'],'review'); ok('hidden in review',ID in live(),False)
J('PUT','/api/admin/biz/'+ID,{'status':'live'},ck=boss)
ok('failed payment',hook({'type':'payment_intent.payment_failed','data':{'object':{'metadata':{'bill':bill['id']}}}}),200)
ok('stopped when unpaid',(J('GET','/api/biz',ck=amy)[1]['biz']['status'],ID in live()),('unpaid',False))
ok('decline',J('PUT','/api/admin/biz/'+ID,{'status':'declined','why':'Please use a photo of your food'},ck=boss)[0],200); ok('reason shows',J('GET','/api/biz',ck=amy)[1]['biz']['why'],'Please use a photo of your food')
# coffee
ok('bad cups',J('POST','/api/give',{'cups':0})[0],400); ok('cross-site give',J('POST','/api/give',{'cups':1},o='https://evil.example')[0],403)
s,v=J('POST','/api/give',{'cups':2,'monthly':False,'name':'Maya','note':'Add Hmong!'}); ok('give page',(s,v['url'].startswith('https://checkout.stripe.com/')),(200,True))
calls=json.loads(OP.open(R.Request('http://127.0.0.1:8791/v1/_calls')).read()); last=[c for c in calls if c[0]=='/v1/checkout/sessions'][-1][1]
gid=re.search(r'thanks=([A-Za-z0-9_-]+)',last['success_url'])[1]; ok('amount',(last['line_items[0][quantity]'],last['line_items[0][price_data][unit_amount]'],last['mode']),('2','300','payment'))
ok('not paid yet',J('GET','/api/give/'+gid)[1]['status'],'started')
sid=[x for x in J('GET','/api/admin',ck=boss)[1]['gifts'] if x['id']==gid]; ok('admin hides unpaid',sid,[])
s,v=J('POST','/api/give',{'cups':1,'monthly':True}); m=[c for c in json.loads(OP.open(R.Request('http://127.0.0.1:8791/v1/_calls')).read()) if c[0]=='/v1/checkout/sessions'][-1][1]; ok('monthly',(m['mode'],m['line_items[0][price_data][recurring][interval]']),('subscription','month'))
ok('wrong session',hook({'type':'checkout.session.completed','data':{'object':{'id':'cs_wrong','mode':'payment','metadata':{'gift':gid}}}}),200); ok('still unpaid',J('GET','/api/give/'+gid)[1]['status'],'started')
ok('gift paid',hook({'type':'checkout.session.completed','data':{'object':{'id':last['_id'],'mode':'payment','metadata':{'gift':gid}}}}),200)
g=J('GET','/api/give/'+gid)[1]; ok('thanks',(g['status'],g['name'],g['cups']),('paid','Maya',2))
A=J('GET','/api/admin',ck=boss)[1]; ok('admin coffee',([x['note'] for x in A['gifts']],A['giftSum']),(['Add Hmong!'],{'cents':600,'n':1}))
ok('admin totals',(sum(d['t'] for d in A['site']),A['adsPaid'],A['price']),(1,0,75))
print('Money checks',n)
