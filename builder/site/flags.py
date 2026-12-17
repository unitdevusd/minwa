import sys,os,re,json,subprocess,base64
sys.path.insert(0,'.'); from parse import N
old=['jp','mx','in','cn','tr','fi','kr']; skip={'hm','bo','aa'} # hm and bo are drawn separately into flags.json
order=old+[c for c in N if c not in old and c not in skip]
os.makedirs('/tmp/fl',exist_ok=True); out={}
for c in order[7:]:
    if c=='ba': out[c]='<path fill="#C8102E" d="M0 0h60v13.34H0z"/><path fill="#000" d="M0 13.33h60v13.34H0z"/><path fill="#00843D" d="M0 26.67h60V40H0z"/>'; continue
    s='/tmp/flags/package/flags/4x3/%s.svg'%c; d='/tmp/fl/%s.svg'%c
    subprocess.run(['/tmp/flags/sv/node_modules/.bin/svgo','-q','--multipass','-p','1',s,'-o',d],check=True)
    t=open(d).read()
    if len(t)>4200:
        subprocess.run(['rsvg-convert','-w','180','-h','120','--keep-aspect-ratio' if False else '-f','png',s,'-o','/tmp/fl/%s.png'%c] if False else ['rsvg-convert','-w','180','-h','120','-f','png','-o','/tmp/fl/%s.png'%c,s],check=True)
        from PIL import Image
        im=Image.open('/tmp/fl/%s.png'%c).convert('RGB'); im.save('/tmp/fl/%s.webp'%c,quality=82,method=6)
        b=open('/tmp/fl/%s.webp'%c,'rb').read()
        out[c]='<image width="60" height="40" preserveAspectRatio="none" href="data:image/webp;base64,%s"/>'%base64.b64encode(b).decode()
    else:
        b=re.search(r'<svg[^>]*>(.*)</svg>',t,re.S)[1]
        b=re.sub(r'id="([^"]+)"',r'id="q%s\1"'%c,b); b=re.sub(r'(href="#|url\(#)',r'\1q%s'%c,b)
        out[c]='<svg width="60" height="40" viewBox="0 0 640 480" preserveAspectRatio="none">%s</svg>'%b
json.dump(dict(order=order,svg=out),open('flags.json','w')); print(len(order),sum(map(len,out.values())),sorted([(len(v),k) for k,v in out.items()])[-6:])
