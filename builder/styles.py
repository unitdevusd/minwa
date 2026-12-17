import json,math
def ok(L,C,h):
    a=C*math.cos(math.radians(h));b=C*math.sin(math.radians(h))
    l=(L+.3963377774*a+.2158037573*b)**3;m=(L-.1055613458*a-.0638541728*b)**3;s=(L-.0894841775*a-1.291485548*b)**3
    o=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]
    f=lambda x:12.92*x if x<=.0031308 else 1.055*x**(1/2.4)-.055
    return '#'+''.join('%02X'%round(255*f(min(1,max(0,x)))) for x in o)
def lum(h):
    v=[int(h[i:i+2],16)/255 for i in(1,3,5)];v=[x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in v];return .2126*v[0]+.7152*v[1]+.0722*v[2]
def cr(a,b):
    x,y=sorted((lum(a),lum(b)));return(y+.05)/(x+.05)
N=['Japan','Mexico','India','China','Turkey','Finland','Korea','Asian American']
D,M,L='#1F3468','#5573B5','#A9BEE4'
T=[
dict(f='StyleIndigo',n='Indigo',idea='One dye, many weaves. Cultures are told apart by pattern, so no two colors can clash.',
 core=[('Paper','#FFFFFF'),('Mist','#EAF0F9'),('Indigo','#1F3468'),('Slate','#52607F'),('Persimmon','#B5451F')],
 bg='#FFFFFF',card='#EAF0F9',ink='#15213F',mut='#52607F',line='#BFCBE0',edge='#7A89A8',pri='#1F3468',on='#FFFFFF',acc='#B5451F',accon='#FFFFFF',hero='#1F3468',heroT='#FFFFFF',heroM='#D3DDF0',
 hf='Schibsted Grotesk',bf='Schibsted Grotesk',r=4,pill=4,weave=[D,L,M,'#D3DDF0'],gap='#FFFFFF',
 why='Choose this for a calm, bookish app. It prints well and works for people who are colorblind.',
 rule='Persimmon marks one thing only: the filter that is on.',tl='Culture patterns'),
dict(f='StyleNaturalDyes',n='Natural dyes',idea='Colors that plants and minerals give cloth. Every culture keeps its own hue, at the same soft strength.',
 core=[('Linen','#F4F6F2'),('White','#FFFFFF'),('Pine','#2F4A3E'),('Lichen','#56635B'),('Weld','#E3C877')],
 bg='#F4F6F2',card='#FFFFFF',ink='#22302A',mut='#56635B',line='#CCD4CC',edge='#7F8C84',pri='#2F4A3E',on='#FFFFFF',acc='#E3C877',accon='#22302A',hero='#2F4A3E',heroT='#FFFFFF',heroM='#D5DFD8',
 hf='Gabarito',bf='Figtree',r=14,pill=22,gap='#2F4A3E',
 thr=[ok(.55,.095,30),ok(.64,.07,155),ok(.76,.095,88),ok(.50,.06,340),ok(.68,.055,210),ok(.48,.065,255),ok(.60,.075,120),ok(.74,.065,20)],wi=[1,2,0,4],
 why='Choose this for a warm, handmade feel. It is the closest to the current design.',
 rule='Big areas stay linen or pine. Dye colors appear only as threads.',tl='Culture colors'),
dict(f='StyleLanternLight',n='Lantern light',idea='A dark evening ground with pale threads. Every culture color has the same brightness, so none shouts.',
 core=[('Night','#1D1B2A'),('Dusk','#2B283C'),('Moon','#F2F0F8'),('Haze','#B7B2CA'),('Lantern','#F3D79B')],
 bg='#1D1B2A',card='#2B283C',ink='#F2F0F8',mut='#B7B2CA',line='#454159',edge='#817B98',pri='#F3D79B',on='#1D1B2A',acc='#F2F0F8',accon='#1D1B2A',hero='#2B283C',heroT='#F2F0F8',heroM='#C9C5D9',
 hf='Familjen Grotesk',bf='Figtree',r=20,pill=24,gap='#1D1B2A',
 thr=[ok(.80,.085,h) for h in (28,160,85,320,205,265,125,355)],wi=[0,4,2,5],
 why='Choose this for evening reading and a storytelling mood.',
 rule='Lantern yellow is for buttons and selected items, and nothing else.',tl='Culture colors')]
PAT=[None,'<rect width="8" height="8" fill="%s"></rect><rect width="8" height="4" fill="%s"></rect>'%(L,D),
'<rect width="8" height="8" fill="%s"></rect><circle cx="4" cy="4" r="2.2" fill="#FFFFFF"></circle>'%M,
'<rect width="8" height="8" fill="%s"></rect><path d="M-2 2L2 -2M0 8L8 0M6 10L10 6" stroke="%s" stroke-width="2.6"></path>'%('#D3DDF0',D),
'<rect width="8" height="8" fill="%s"></rect><rect width="4" height="4" fill="%s"></rect><rect x="4" y="4" width="4" height="4" fill="%s"></rect>'%(L,M,M),None,
'<rect width="8" height="8" fill="#FFFFFF"></rect><rect x="1" width="3" height="8" fill="%s"></rect>'%M,
'<rect width="8" height="8" fill="%s"></rect><path d="M0 4H8M4 0V8" stroke="%s" stroke-width="1.6"></path>'%(D,L)]
def defs(t,p):
    if 'thr' in t: return ''
    return '<svg aria-hidden="true" width="0" height="0" style="position: absolute"><defs>'+''.join(f'<pattern id="{p}{i}" width="8" height="8" patternUnits="userSpaceOnUse">{x}</pattern>' for i,x in enumerate(PAT) if x)+'</defs></svg>\n'
def fill(t,i,p): return t['thr'][i] if 'thr' in t else {0:D,5:L}.get(i,f'url(#{p}{i})')
def sw(t,i,w,h,p): return f'<svg aria-hidden="true" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="display: block; flex-shrink: 0"><rect x="0.5" y="0.5" width="{w-1}" height="{h-1}" rx="{min(3,t["r"])}" fill="{fill(t,i,p)}"{" stroke=%s"%(chr(34)+M+chr(34)) if "thr" not in t else ""}></rect></svg>'
def weave(t,w,h,p):
    a,b,c,d=t.get('weave') or [t['thr'][i] for i in t['wi']]
    return f'<svg aria-hidden="true" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="display: block"><defs><pattern id="{p}w" width="46" height="46" patternUnits="userSpaceOnUse"><rect width="46" height="46" fill="{t["gap"]}"></rect><rect x="2" width="19" height="46" fill="{a}"></rect><rect x="25" width="19" height="46" fill="{b}"></rect><rect y="2" width="46" height="19" fill="{c}"></rect><rect y="25" width="46" height="19" fill="{d}"></rect><rect x="2" width="19" height="23" fill="{a}"></rect><rect x="25" y="23" width="19" height="23" fill="{b}"></rect></pattern></defs><rect width="{w}" height="{h}" fill="url(#{p}w)"></rect></svg>'
def page(t,title,w,body):
    fam='&family='.join(dict.fromkeys(f.replace(' ','+')+':wght@400;500;600;700' for f in (t['hf'],t['bf'])))
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family={fam}&display=swap">
<style>
body{{margin:0}}
a{{color:{t['ink']}}}a:hover{{color:{t['mut']}}}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":844}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
def hd(t,s,lh=None): return f"margin: 0; font-family: '{t['hf']}', sans-serif; font-weight: 700; font-size: {s}px; line-height: {lh or round(s*1.14)}px"
def btn(t,kind,label,h=44,x=''):
    k={'p':f"background: {t['pri']}; color: {t['on']}; border: 1px solid {t['pri']}",'s':f"background: transparent; color: {t['ink']}; border: 1px solid {t['edge']}",'t':f"background: {t['acc']}; color: {t['accon']}; border: 1px solid {t['acc']}"}[kind]
    ic='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"></path></svg>' if kind=='t' else ''
    return f"<button style=\"height: {h}px; padding: 0 16px; display: flex; align-items: center; justify-content: center; gap: 8px; border-radius: {min(t['pill'],h//2)}px; {k}; font: 600 15px '{t['bf']}', sans-serif; white-space: nowrap; {x}\">{label}{ic}</button>"
def row(t,name,who,p):
    W=(46-3*(len(who)-1))//len(who)
    return f'''<div style="display: flex; align-items: center; gap: 14px; min-height: 64px; border-top: 1px solid {t['line']}"><span style="display: flex; gap: 3px; width: 46px; flex-shrink: 0">{''.join(sw(t,i,W,40,p) for i in who)}</span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 17px; line-height: 22px; font-weight: 600">{name}</span><span style="font-size: 14px; line-height: 19px; color: {t['mut']}">{', '.join(N[i] for i in who)}</span></span></div>
'''
def root(t,w,x): return f"<div style=\"width: {w}px; height: 844px; box-sizing: border-box; background: {t['bg']}; color: {t['ink']}; font-family: '{t['bf']}', system-ui, sans-serif; overflow: hidden; {x}\">\n"
j=json.load(open('canvas.json'))
j['pages']=[{'id':'app','name':'App screens'},{'id':'styles','name':'Style options'}]
for b in j['boards'].values(): b.setdefault('page','app')
for k,t in enumerate(T):
    p=t['f'][5:9].lower()
    sec=lambda x:f"<h2 style=\"{hd(t,18,23)}\">{x}</h2>"
    core=''.join(f'<div style="display: flex; flex-direction: column; gap: 6px"><div style="height: 64px; border-radius: {min(t["r"],12)}px; background: {c}; border: 1px solid {t["line"]}; box-sizing: border-box"></div><div style="font-size: 14px; line-height: 18px; font-weight: 600">{n}</div><div style="font-size: 13px; line-height: 17px; color: {t["mut"]}">{c}</div></div>' for n,c in t['core'])
    thr=''.join(f'<div style="display: flex; align-items: center; gap: 12px">{sw(t,i,52,34,p+"g")}<div style="font-size: 15px; line-height: 19px; font-weight: 600">{N[i]}'+(f'<br><span style="font-size: 13px; font-weight: 400; color: {t["mut"]}">{t["thr"][i]}</span>' if 'thr' in t else '')+'</div></div>' for i in range(8))
    fonts=t['hf'] if t['hf']==t['bf'] else f"{t['hf']} for headings, {t['bf']} for reading"
    g=root(t,760,'padding: 40px; display: flex; flex-direction: column; gap: 28px')+defs(t,p+'g')+f'''<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px; align-items: center"><div style="display: flex; flex-direction: column; gap: 10px"><h1 style="{hd(t,48)}; letter-spacing: -1px">{t['n']}</h1><p style="margin: 0; font-size: 17px; line-height: 25px">{t['idea']}</p></div><div style="border-radius: {t['r']}px; overflow: hidden">{weave(t,320,161,p+'g')}</div></div>
<div style="display: flex; flex-direction: column; gap: 12px">{sec('Core colors')}<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px">{core}</div></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px"><div style="display: flex; flex-direction: column; gap: 14px">{sec(t['tl'])}<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px">{thr}</div></div>
<div style="display: flex; flex-direction: column; gap: 10px">{sec('Type')}<div style="{hd(t,32,36)}; letter-spacing: -0.5px">Shared customs</div><div style="font-size: 17px; line-height: 25px">Tea is poured almost as soon as you sit down.</div><div style="font-size: 14px; line-height: 19px; color: {t['mut']}">{fonts}</div><div style="display: flex; flex-direction: column; gap: 12px; margin-top: 14px">{sec('Buttons and filters')}<div style="display: flex; gap: 8px">{btn(t,'p','Approve')}{btn(t,'s','Decline')}{btn(t,'t','Korea')}</div></div></div></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px; font-size: 16px; line-height: 23px; border-top: 1px solid {t['line']}; padding-top: 18px"><div>{t['rule']}</div><div>{t['why']}</div></div>
</div>'''
    nav=''.join(f'<span style="display: flex; align-items: center; justify-content: center; color: {t["ink"] if i==0 else t["mut"]}; box-shadow: inset 0 {4 if i==0 else 0}px 0 {t["pri"]}">{x}</span>' for i,x in enumerate(('Explore','Compare','Add yours')))
    s=root(t,390,'display: flex; flex-direction: column')+defs(t,p+'s')+f'''<div style="flex: 1; min-height: 0; padding: 24px 20px 0; display: flex; flex-direction: column; gap: 14px; overflow: hidden">
<h1 style="{hd(t,32,36)}; letter-spacing: -0.5px">What do we have in common?</h1>
<label style="display: flex; align-items: center; gap: 10px; height: 48px; flex-shrink: 0; box-sizing: border-box; padding: 0 14px; background: {t['card'] if k else t['bg']}; border: 1px solid {t['edge']}; border-radius: {min(t['r'],24)}px"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="{t['mut']}" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="9" r="6"></circle><path d="M14 14l4 4"></path></svg><span style="font-size: 16px; color: {t['mut']}">Search a custom, belief or culture</span></label>
<div style="display: flex; flex-shrink: 0">{btn(t,'t','Asian cultures')}</div>
<div style="flex-shrink: 0; border-radius: {t['r']}px; overflow: hidden; background: {t['hero']}; color: {t['heroT']}">{weave(t,350,92,p+'s')}<div style="padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 4px"><h2 style="{hd(t,22,27)}">The dead come back to visit</h2><div style="font-size: 15px; line-height: 21px; color: {t['heroM']}">Japan, China and India each set out food for them.</div></div></div>
<div style="display: flex; gap: 8px; flex-shrink: 0">{btn(t,'p','All')}{btn(t,'s','Customs')}{btn(t,'s','Beliefs')}</div>
<div style="flex-shrink: 0">{row(t,'A jealous look can harm you',[4,2],p+'s')}{row(t,'Shoes come off at the door',[0,6,7,4],p+'s')}{row(t,'Nature has a spirit',[0,2],p+'s')}{row(t,'A guest never leaves hungry',[2,4],p+'s')}</div>
</div>
<div style="flex-shrink: 0; height: 68px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); background: {t['card'] if k else t['bg']}; border-top: 1px solid {t['line']}; font-size: 15px; font-weight: 600">{nav}</div>
</div>'''
    for suf,x,w,c,ti in (('Guide',0,760,g,f"{k+1}. {t['n']}: style guide"),('Screen',840,390,s,f"{k+1}. {t['n']}: mock-up")):
        fn=t['f']+suf+'.dc.html'; open(fn,'w').write(page(t,ti,w,c))
        j['boards'][fn]=dict(x=x,y=964*k,w=w,h=844,title=ti,page='styles')
        if fn not in j['order']: j['order'].append(fn)
    print(t['n'],[round(cr(a,b),1) for a,b in((t['ink'],t['bg']),(t['mut'],t['bg']),(t['mut'],t['card']),(t['on'],t['pri']),(t['accon'],t['acc']),(t['heroM'],t['hero']))],t.get('thr'))
j['launch']={'view':'canvas','page':'styles'}
json.dump(j,open('canvas.json','w'))
