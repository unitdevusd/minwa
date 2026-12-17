# Stands in for Google during local tests. ?who= comes from a cookie the test sets.
import http.server,json,base64,time,urllib.parse as U
codes={}
class S(http.server.BaseHTTPRequestHandler):
    def do_GET(s):
        q=dict(U.parse_qsl(U.urlparse(s.path).query)); ck=dict(x.strip().split('=',1) for x in s.headers.get('Cookie','').split(';') if '=' in x); who=ck.get('who','u1')
        if ck.get('slow'): s.send_response(200); s.end_headers(); s.wfile.write(b'pick an account'); return
        c='c%d'%len(codes); codes[c]=(who,q); s.send_response(302); s.send_header('Location',q['redirect_uri']+'?'+U.urlencode({'code':c,'state':q['state'] if not ck.get('evil') else 'x'})); s.end_headers()
    def do_POST(s):
        f=dict(U.parse_qsl(s.rfile.read(int(s.headers['Content-Length'])).decode())); who,q=codes.pop(f['code'])
        import hashlib; ok=base64.urlsafe_b64encode(hashlib.sha256(f['code_verifier'].encode()).digest()).decode().rstrip('=')==q['code_challenge'] and f['client_secret']=='shh'
        cl={'iss':'https://accounts.google.com','aud':'cid','exp':time.time()+600,'nonce':q['nonce'],'sub':'g-'+who,'email':'waitheguy@gmail.com' if who=='boss' else who+'@example.com','email_verified':who!='unverified'}
        b=json.dumps({'id_token':'h.'+base64.urlsafe_b64encode(json.dumps(cl).encode()).decode().rstrip('=')+'.s'}).encode(); s.send_response(200 if ok else 400); s.send_header('Content-Type','application/json'); s.end_headers(); s.wfile.write(b)
    def log_message(s,*a): pass
http.server.ThreadingHTTPServer(('127.0.0.1',8790),S).serve_forever()
