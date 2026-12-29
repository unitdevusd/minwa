# Stands in for Stripe during local tests: answers the few calls the server makes.
import http.server,json,urllib.parse as U,itertools
n=itertools.count(1); calls=[]
class S(http.server.BaseHTTPRequestHandler):
    def reply(s,v,code=200):
        b=json.dumps(v).encode(); s.send_response(code); s.send_header('Content-Type','application/json'); s.end_headers(); s.wfile.write(b)
    def do_POST(s):
        f=dict(U.parse_qsl(s.rfile.read(int(s.headers.get('Content-Length') or 0)).decode())); p=s.path; calls.append((p,f))
        if s.headers.get('Authorization')!='Bearer sk_test_local': return s.reply({'error':{'message':'bad key'}},401)
        if p=='/v1/checkout/sessions': i='cs_%d'%next(n); f['_id']=i; return s.reply({'id':i,'url':'https://checkout.stripe.com/c/pay/cs_test','mode':f.get('mode')})
        if p=='/v1/customers': return s.reply({'id':'cus_%d'%next(n)})
        if p.startswith('/v1/customers/'): return s.reply({'id':p.split('/')[-1]})
        if p=='/v1/payment_intents':
            if f.get('payment_method')=='pm_declines': return s.reply({'error':{'message':'Your card was declined.','code':'card_declined'}},402)
            return s.reply({'id':'pi_%d'%next(n),'status':'succeeded'})
        s.reply({'error':{'message':'unknown '+p}},404)
    def do_GET(s):
        calls.append((s.path,{}))
        if s.path.startswith('/v1/_calls'): return s.reply(calls)
        if s.path.startswith('/v1/setup_intents/'): return s.reply({'id':s.path.split('/')[-1],'payment_method':'pm_'+s.path.split('/')[-1].split('_',1)[1]})
        if s.path.startswith('/v1/payment_methods/'): return s.reply({'id':s.path.split('/')[-1],'card':{'brand':'visa','last4':'4242'}})
        s.reply({'error':{'message':'unknown'}},404)
    def log_message(s,*a): pass
http.server.ThreadingHTTPServer(('127.0.0.1',8791),S).serve_forever()
