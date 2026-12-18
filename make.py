# Turns the app into the files the site serves.
import re,hashlib,os,shutil,subprocess,glob
subprocess.run(['python3','build.py'],cwd='builder/site',env={**os.environ,'PROD':'1'},check=True)
h=open('builder/site/index.prod.html').read()
shutil.rmtree('public',ignore_errors=True); os.makedirs('public/assets')
def put(name,data):
    b=data if isinstance(data,bytes) else data.encode(); n=hashlib.sha256(b).hexdigest()[:10]; a,e=name.rsplit('.',1); f='assets/%s.%s.%s'%(a,n,e); open('public/'+f,'wb').write(b); return '/'+f
# event names in the templates become ev-*, so the page needs no inline handlers and can keep strict security headers
h,n=re.subn(r' on([A-Za-z]+)="\{\{',r' ev-\1="{{',h); assert n>50
for o,w in (("if (/^on/.test(name)) v.h[name.slice(2)]","if (/^ev-/.test(name)) v.h[name.slice(3)]"),("if (/^on|^ref$|^value$/","if (/^ev-|^ref$|^value$/"),("if (!/^on|^ref$|^value$/","if (!/^ev-|^ref$|^value$/")): assert h.count(o)==1,o; h=h.replace(o,w)
# boxes stop at the length the app shows
for k,n in (('name',80),('how',400),('part',60),('src',200),('rep',400)):
    assert 'value="{{%s}}"'%k in h,k; h=h.replace('value="{{%s}}"'%k,'maxlength="%d" value="{{%s}}"'%(n,k))
m=re.search(r'<script>\n(.*?)</script>',h,re.S); js=m[1]
js="const BACKEND = new Promise((ok, no) => { window.__minwaReady = ok; window.__minwaFailed = no; }); BACKEND.catch(() => {});\n"+js
open('/tmp/app.in.js','w').write(js)
subprocess.run(['npx','esbuild','/tmp/app.in.js','--minify-whitespace','--minify-syntax','--charset=utf8','--outfile=/tmp/app.js','--log-level=warning'],check=True)
subprocess.run(['npx','esbuild','src/backend.js','--bundle','--minify','--format=iife','--target=es2020','--outfile=/tmp/backend.js','--log-level=warning','--legal-comments=eof'],check=True)
app=put('app.js',open('/tmp/app.js','rb').read()); be=put('backend.js',open('/tmp/backend.js','rb').read())
F='node_modules/@fontsource-variable/public-sans/files/public-sans-%s-wght-normal.woff2'; css=''
for k,u in (('vietnamese','U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'),('latin-ext','U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'),('latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD')):
    f=put('public-sans-%s.woff2'%k,open(F%k,'rb').read()); css+="@font-face{font-family:'Public Sans';font-style:normal;font-display:swap;font-weight:100 900;src:url(%s) format('woff2');unicode-range:%s}\n"%(f,u)
    if k=='latin': pre=f
shutil.copy(glob.glob('node_modules/@fontsource-variable/public-sans/LICENSE')[0],'public/assets/public-sans-license.txt')
h=h[:m.start()]+'<script src="%s"></script>\n<script src="%s" async></script>'%(app,be)+h[m.end():]
h=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis[^>]*>','<link rel="preload" as="font" type="font/woff2" href="%s" crossorigin>'%pre,h); h=h.replace('<style>\n','<style>\n'+css,1)
D='Compare cultures and see the customs and beliefs they share.'
h=h.replace('<title>Minwa</title>','<title>Minwa : Compare cultures</title>\n<meta name="description" content="%s">\n<meta property="og:title" content="Minwa : Compare cultures">\n<meta property="og:description" content="%s">\n<meta property="og:type" content="website">\n<meta name="theme-color" content="#FFFFFF">\n<link rel="icon" href="/icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/manifest.webmanifest">'%(D,D))
# link previews need the full address: fill this in once the site has one, for example https://minwa.example
SITE='https://minwa.org'
if SITE: h=h.replace('<link rel="manifest"','<meta property="og:image" content="%s/share.png?v=2">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:url" content="%s/">\n<meta name="twitter:card" content="summary_large_image">\n<link rel="manifest"'%(SITE,SITE))
h=h.replace('<div id="app"></div>','<div id="app"></div>\n<noscript><p style="padding:24px;font:17px/25px system-ui">Minwa needs JavaScript to show its customs. Turn it on and reload the page.</p></noscript>')
open('public/index.html','w').write(h)
for f in ('icon.svg','icon-192.png','icon-512.png','apple-touch-icon.png','share.png'): shutil.copy('brand/'+f,'public/'+f)
open('public/manifest.webmanifest','w').write('{"name":"Minwa","short_name":"Minwa","start_url":"/","display":"standalone","background_color":"#FFFFFF","theme_color":"#FFFFFF","icons":[{"src":"/icon.svg","sizes":"any","type":"image/svg+xml"},{"src":"/icon-192.png","sizes":"192x192","type":"image/png","purpose":"any maskable"},{"src":"/icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}')
shutil.copy('public_headers.txt','public/_headers')
open('public/robots.txt','w').write('User-agent: *\nAllow: /\n')
for f in sorted(glob.glob('public/**',recursive=True)):
    if os.path.isfile(f): print(os.path.getsize(f),f)
