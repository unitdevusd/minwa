import sys,json,math
exec(open('../styles.py').read().split("j=json.load(open('canvas.json'))")[0])
def star(cx,cy,r,a,f):
    return '<polygon fill="%s" points="%s"></polygon>'%(f,' '.join('%.2f,%.2f'%(cx+(r if i%2==0 else r*.382)*math.cos(math.radians(a+36*i)),cy+(r if i%2==0 else r*.382)*math.sin(math.radians(a+36*i))) for i in range(10)))
def R(x,y,w,h,f): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}"></rect>'
W='#FFFFFF'
bars='M-5 -20.8H5M-5 -18.3H5M-5 -15.8H5'; bot='M-5 15.8H5M-5 18.3H5M-5 20.8H5'
FL=[R(0,0,60,40,W)+'<circle cx="30" cy="20" r="12" fill="#BC002D"></circle>',
R(0,0,20,40,'#006847')+R(20,0,20,40,W)+R(40,0,20,40,'#CE1126')+'<path d="M26 20a4 4.500 0 0 0 8 0" fill="none" stroke="#3F7D3A" stroke-width="1.4"></path><path d="M27.500 20.500c0-3 1-5 3-5.500l1.600 1.200-1 .8c1.400 1 1.700 2.500 1 4.500z" fill="#7A4A21"></path>',
R(0,0,60,13.4,'#FF9933')+R(0,13.3,60,13.4,W)+R(0,26.6,60,13.4,'#138808')+'<circle cx="30" cy="20" r="5.300" fill="none" stroke="#000080" stroke-width="0.9"></circle><circle cx="30" cy="20" r="2.600" fill="none" stroke="#000080" stroke-width="5" stroke-dasharray="0.22 0.4607"></circle>',
R(0,0,60,40,'#DE2910')+star(10,10,6,-90,'#FFDE00')+''.join(star(x,y,2,math.degrees(math.atan2(10-y,10-x)),'#FFDE00') for x,y in((20,4),(24,8),(24,14),(20,18))),
R(0,0,60,40,'#E30A17')+f'<circle cx="20" cy="20" r="10" fill="{W}"></circle><circle cx="22.500" cy="20" r="8" fill="#E30A17"></circle>'+star(32.8,20,5,180,W),
R(0,0,60,40,W)+R(16.7,0,10,40,'#003580')+R(0,14.5,60,11,'#003580'),
R(0,0,60,40,W)+f'<g transform="translate(30 20)"><g transform="rotate(-56.31)"><circle r="10" fill="#CD2E3A"></circle><path d="M0 -10A5 5 0 0 0 0 0A5 5 0 0 1 0 10A10 10 0 0 1 0 -10Z" fill="#0047A0"></path><path d="{bars}{bot}" stroke="#000000" stroke-width="1.700"></path><path d="M0 14V22" stroke="{W}" stroke-width="0.900"></path></g><g transform="rotate(56.31)"><path d="{bars}{bot}" stroke="#000000" stroke-width="1.700"></path><path d="M0 -22V-19.600M0 -17V-14.500M0 17.100V19.500" stroke="{W}" stroke-width="0.900"></path></g></g>',None]
def flag(i,w):
    h=round(w*2/3)
    if FL[i] is None: return f'<span aria-hidden="true" style="width: {w}px; height: {h}px; box-sizing: border-box; border: 1px solid #5B6068; border-radius: 2px; background: #FFFFFF; color: #1D2024; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: {max(10,round(h*.5))}px; line-height: 1; font-weight: 700">AA</span>'
    return f'<svg aria-hidden="true" width="{w}" height="{h}" viewBox="0 0 60 40" style="display: block; flex-shrink: 0; outline: 1px solid #C7CBD1; border-radius: 2px">{FL[i]}</svg>'
IC=dict(candle='M18 22h12v20H18zM24 6c5 6 5 11 0 13c-5-2-5-7 0-13z',eye='M4 24c10-14 30-14 40 0c-10 14-30 14-40 0zM18 24a6 6 0 1 0 12 0a6 6 0 1 0-12 0',shoe='M5 38V20c4 2 8 2 11-2l12 8c5 3 14 2 15 8v4zM5 33h37',tree='M24 44V24M24 32l6-5M24 6c-9 0-14 7-12 13c-4 6 1 12 12 12s16-6 12-12c2-6-3-13-12-13z',bowl='M6 24h36c0 10-7 16-18 16S6 34 6 24zM18 7c-3 4 3 5 0 10M30 7c-3 4 3 5 0 10',tooth='M14 8c4-2 7 2 10 2s6-4 10-2c7 4 5 14 2 20c-2 5-2 12-5 12s-3-10-7-10s-4 10-7 10s-3-7-5-12c-3-6-5-16 2-20z',fire='M24 4c3 9 13 13 13 25a13 13 0 0 1-26 0c0-6 4-9 5-14c3 2 4 4 4 7c4-4 5-10 4-18z',env='M12 6h24v36H12zM12 14l12 10l12-10')
def icon(t,k,s): return f'<span aria-hidden="true" style="width: {s}px; height: {s}px; border-radius: {round(s*.28)}px; background: {t["tint"]}; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="{round(s*.66)}" height="{round(s*.66)}" viewBox="0 0 48 48" fill="none" stroke="{t["pri"]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="{IC[k]}"></path></svg></span>'
def rings(n,w,h,r):
    st=min((w-2*r)/(n-1),r*1.2); x0=w/2-st*(n-1)/2
    return f'<svg aria-hidden="true" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="display: block; flex-shrink: 0; isolation: isolate">'+''.join(f'<circle cx="{x0+st*i:.1f}" cy="{h/2}" r="{r}" fill="{["#FF7D9C","#6FA0FF"][i%2]}" style="mix-blend-mode: multiply"></circle>' for i in range(n))+'</svg>'
def num(t,n,s): return f'<span aria-hidden="true" style="width: {s}px; height: {s}px; border-radius: {s//2}px; background: {t["ink"]}; color: {t["bg"]}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-family: \'{t["hf"]}\', sans-serif; font-weight: 700; font-size: {round(s*.56)}px; line-height: 1">{n}</span>'
T2=[
dict(k='flags',f='StyleFlags',n='Flags',idea='Real flags carry all the color. Everything around them is white and charcoal so they stay clear.',
 core=[('White','#FFFFFF'),('Fog','#F1F2F4'),('Silver','#C7CBD1'),('Steel','#5B6068'),('Charcoal','#1D2024')],
 bg='#FFFFFF',card='#F1F2F4',ink='#1D2024',mut='#5B6068',line='#D8DBE0',edge='#858A92',pri='#1D2024',on='#FFFFFF',acc='#E3E5E9',accon='#1D2024',hero='#F1F2F4',heroT='#1D2024',heroM='#50555D',hf='Public Sans',bf='Public Sans',r=8,pill=8,tl='Culture flags',
 rule='Groups with no country flag, such as Asian American, use their initials.',why='Choose this if people will look for countries first. It’s the quickest to recognize.'),
dict(k='mono',f='StyleInk',n='Ink',idea='Black, grey and white only. Cultures are told apart by pattern, like cut-paper prints.',
 core=[('White','#FFFFFF'),('Mist','#EFEFEF'),('Grey','#BDBDBD'),('Smoke','#5A5A5A'),('Black','#111111')],
 bg='#FFFFFF',card='#EFEFEF',ink='#111111',mut='#5A5A5A',line='#C9C9C9',edge='#7A7A7A',pri='#111111',on='#FFFFFF',acc='#DCDCDC',accon='#111111',hero='#111111',heroT='#FFFFFF',heroM='#D6D6D6',hf='Archivo',bf='Archivo',r=0,pill=0,weave=['#111111','#BDBDBD','#777777','#E6E6E6'],gap='#FFFFFF',tl='Culture patterns',
 rule='Black means selected. Grey never carries meaning without a label.',why='Choose this for a serious, timeless look, or if photos will bring the color later.'),
dict(k='rings',f='StyleOverprint',n='Overprint',idea='Two inks, pink and blue. Where they overlap they turn violet, and that overlap is what’s shared.',
 core=[('Paper','#FFFFFF'),('Haze','#F3F1FB'),('Pink','#FF7D9C'),('Blue','#6FA0FF'),('Violet','#2E2670')],
 bg='#FFFFFF',card='#F3F1FB',ink='#2E2670',mut='#5F598C',line='#D8D4EC',edge='#8A84B3',pri='#2E2670',on='#FFFFFF',acc='#FF9DB5',accon='#2E2670',hero='#F3F1FB',heroT='#2E2670',heroM='#564F85',hf='Outfit',bf='Outfit',r=16,pill=22,tl='One circle per culture',
 rule='Colors never stand for a culture, so adding more can’t cause a clash.',why='Choose this to put sharing itself at the center. It suits the app’s idea best.'),
dict(k='icons',f='StyleKeepsakes',n='Keepsakes',idea='Each custom gets a small drawing of the thing it’s about. Cultures are simply named.',
 core=[('Porcelain','#F2F8F7'),('White','#FFFFFF'),('Celadon','#CFE5E1'),('Teal','#0F5359'),('Flame','#FFC25C')],
 bg='#F2F8F7',card='#FFFFFF',ink='#12373B',mut='#49676A',line='#C8DAD8',edge='#728F91',pri='#0F5359',on='#FFFFFF',acc='#FFC25C',accon='#12373B',hero='#0F5359',heroT='#FFFFFF',heroM='#CFE5E1',tint='#CFE5E1',hf='Nunito',bf='Nunito',r=20,pill=22,tl='Custom drawings',
 rule='Draw the object, never a person, so no one is turned into a costume.',why='Choose this for a friendly app that works for children and early readers.'),
dict(k='nums',f='StyleMarigold',n='Marigold',idea='One loud color and black. A big number says how many cultures share each custom.',
 core=[('Marigold','#FFC62B'),('Petal','#FFE08A'),('White','#FFFFFF'),('Bark','#56430A'),('Black','#1A1505')],
 bg='#FFC62B',card='#FFE08A',ink='#1A1505',mut='#56430A',line='#C79510',edge='#6E560E',pri='#1A1505',on='#FFC62B',acc='#FFFFFF',accon='#1A1505',hero='#1A1505',heroT='#FFC62B',heroM='#FFE9AE',hf='Bricolage Grotesque',bf='Figtree',r=12,pill=22,tl='Numbers, not colors',
 rule='Marigold is the background. Don’t add a second bright color.',why='Choose this to stand out on an app store page. It’s bold, so it’s tiring for long reading.')]
ROWS=[('A jealous look can harm you',[4,2],'eye'),('Shoes come off at the door',[0,6,7,4],'shoe'),('Nature has a spirit',[0,2],'tree'),('A guest never leaves hungry',[2,4],'bowl')]
def petals(cx,cy,r): 
    return ''.join(f'<ellipse cx="{cx}" cy="{cy-r*.62}" rx="{r*.22}" ry="{r*.38}" fill="{c}" transform="rotate({a} {cx} {cy})"></ellipse>' for a,c in [(i*30,'#FFC62B') for i in range(12)]+[])+f'<circle cx="{cx}" cy="{cy}" r="{r*.36}" fill="#FFE08A"></circle>'
def art(t,w,h,p):
    k=t['k']
    if k=='mono': return weave(t,w,h,p)
    if k=='flags':
        n=3; fw=(w-2*12-(n-1)*8)//n
        if h>120: return f'<div style="display: grid; grid-template-columns: repeat(4, auto); justify-content: space-between; align-content: space-between; height: 121px; padding: 20px 4px">'+''.join(flag(i,70) for i in range(8))+'</div>'
        return f'<div style="display: flex; justify-content: space-between; padding: 14px 16px 0">'+''.join(flag(i,fw-6) for i in(0,3,2))+'</div>'
    if k=='rings': return f'<div style="padding: {0 if h>120 else 10}px 0 0; display: flex; justify-content: center; background: {t["card"]}">{rings(3,w-40,h,h//2-4)}</div>'
    s=f'<svg aria-hidden="true" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="display: block"><rect width="{w}" height="{h}" fill="{t["hero"]}"></rect>'
    if k=='icons':
        for i in range(9):
            x=round((i+.5)*w/9);b=h*(.36+.2*((i*5)%4)/3)
            s+=f'<rect x="{x-8}" y="{b:.0f}" width="16" height="{h-b:.0f}" fill="{["#CFE5E1","#8FBDB9"][i%2]}"></rect><path transform="translate({x-24} {b-21:.0f})" d="M24 2c6 7 6 13 0 16c-6-3-6-9 0-16z" fill="#FFC25C"></path>'
    else:
        r=h*.42;n=int(w//(r*2.05)); 
        for i in range(n): s+=petals(round(w*(i+.5)/n),h/2,r)
    return s+'</svg>'
def glyph(t,who,ic,p):
    k=t['k']
    if k=='flags': return '<span style="display: grid; grid-template-columns: repeat(2, 25px); gap: 5px; width: 55px; flex-shrink: 0">'+''.join(flag(i,25) for i in who)+'</span>'
    if k=='mono':
        w=(46-3*(len(who)-1))//len(who); return '<span style="display: flex; gap: 3px; width: 46px; flex-shrink: 0">'+''.join(sw(t,i,w,40,p) for i in who)+'</span>'
    if k=='rings': return rings(len(who),54,40,15 if len(who)<3 else 12)
    if k=='icons': return icon(t,ic,48)
    return num(t,len(who),44)
def key(t,p):
    k=t['k']; g=lambda a:f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px">{a}</div>'
    it=lambda a,b:f'<div style="display: flex; align-items: center; gap: 12px; min-height: 38px">{a}<div style="font-size: 15px; line-height: 19px; font-weight: 600">{b}</div></div>'
    if k=='flags': return g(''.join(it(flag(i,51),N[i]) for i in range(8)))
    if k=='mono': return g(''.join(it(sw(t,i,52,34,p),N[i]) for i in range(8)))
    if k=='icons': return g(''.join(it(icon(t,a,42),b) for a,b in(('candle','The dead visit'),('eye','Jealous look'),('shoe','Shoes off'),('tree','Nature spirits'),('bowl','Feeding guests'),('tooth','Baby teeth'),('fire','Midsummer'),('env','New year'))))
    L=(('Japan and India',2),('Japan, China and India',3),('Japan, Korea, Turkey and Asian American',4))
    return '<div style="display: flex; flex-direction: column; gap: 14px">'+''.join(f'<div style="display: flex; align-items: center; gap: 16px">{rings(n,84,52,22 if n<4 else 18) if k=="rings" else num(t,n,56)}<div style="font-size: 15px; line-height: 20px"><strong style="font-weight: 600">{n} cultures</strong><br><span style="color: {t["mut"]}">{a}</span></div></div>' for a,n in L)+'</div>'
idx=sys.argv[1]; j=json.load(open(idx))
for q,t in enumerate(T2):
    k=q+3; p=t['f'][5:9].lower(); DF=lambda s:''
    if t['k']=='mono':
        for a,b in((D,'#111111'),(M,'#777777'),(L,'#BDBDBD'),('#D3DDF0','#E6E6E6')): PAT=[x and x.replace(a,b) for x in PAT]
        D,M,L='#111111','#777777','#BDBDBD'; DF=lambda s:defs(t,s)
    sec=lambda x:f"<h2 style=\"{hd(t,18,23)}\">{x}</h2>"
    core=''.join(f'<div style="display: flex; flex-direction: column; gap: 6px"><div style="height: 64px; border-radius: {min(t["r"],12)}px; background: {c}; border: 1px solid {t["line"]}; box-sizing: border-box"></div><div style="font-size: 14px; line-height: 18px; font-weight: 600">{n}</div><div style="font-size: 13px; line-height: 17px; color: {t["mut"]}">{c}</div></div>' for n,c in t['core'])
    fonts=t['hf'] if t['hf']==t['bf'] else f"{t['hf']} for headings, {t['bf']} for reading"
    g=root(t,760,'padding: 40px; display: flex; flex-direction: column; gap: 28px')+DF(p+'g')+f'''<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px; align-items: center"><div style="display: flex; flex-direction: column; gap: 10px"><h1 style="{hd(t,48)}; letter-spacing: -1px">{t['n']}</h1><p style="margin: 0; font-size: 17px; line-height: 25px">{t['idea']}</p></div><div style="border-radius: {t['r']}px; overflow: hidden">{art(t,320,161,p+'g')}</div></div>
<div style="display: flex; flex-direction: column; gap: 12px">{sec('Core colors')}<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px">{core}</div></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px"><div style="display: flex; flex-direction: column; gap: 14px">{sec(t['tl'])}{key(t,p+'g')}</div>
<div style="display: flex; flex-direction: column; gap: 10px">{sec('Type')}<div style="{hd(t,32,36)}; letter-spacing: -0.5px">Shared customs</div><div style="font-size: 17px; line-height: 25px">Tea is poured almost as soon as you sit down.</div><div style="font-size: 14px; line-height: 19px; color: {t['mut']}">{fonts}</div><div style="display: flex; flex-direction: column; gap: 12px; margin-top: 14px">{sec('Buttons and filters')}<div style="display: flex; gap: 8px">{btn(t,'p','Approve')}{btn(t,'s','Decline')}{btn(t,'t','Korea')}</div></div></div></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px; font-size: 16px; line-height: 23px; border-top: 1px solid {t['line']}; padding-top: 18px"><div>{t['rule']}</div><div>{t['why']}</div></div>
</div>'''
    nb=t['bg'] if t['k'] in('flags','mono','rings') else t['card']
    nav=''.join(f'<span style="display: flex; align-items: center; justify-content: center; color: {t["ink"] if i==0 else t["mut"]}; box-shadow: inset 0 {4 if i==0 else 0}px 0 {t["pri"]}">{x}</span>' for i,x in enumerate(('Explore','Compare','Add yours')))
    rows=''.join(f'<div style="display: flex; align-items: center; gap: 14px; min-height: 64px; border-top: 1px solid {t["line"]}">{glyph(t,w,ic,p+"s")}<span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 17px; line-height: 22px; font-weight: 600">{a}</span><span style="font-size: 14px; line-height: 19px; color: {t["mut"]}">{", ".join(N[i] for i in w)}</span></span></div>\n' for a,w,ic in ROWS)
    s=root(t,390,'display: flex; flex-direction: column')+DF(p+'s')+f'''<div style="flex: 1; min-height: 0; padding: 24px 20px 0; display: flex; flex-direction: column; gap: 14px; overflow: hidden">
<h1 style="{hd(t,32,36)}; letter-spacing: -0.5px">What do we have in common?</h1>
<label style="display: flex; align-items: center; gap: 10px; height: 48px; flex-shrink: 0; box-sizing: border-box; padding: 0 14px; background: {nb}; border: 1px solid {t['edge']}; border-radius: {min(t['r'],24)}px"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="{t['mut']}" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="9" r="6"></circle><path d="M14 14l4 4"></path></svg><span style="font-size: 16px; color: {t['mut']}">Search a custom, belief or culture</span></label>
<div style="display: flex; flex-shrink: 0">{btn(t,'t','Asian cultures')}</div>
<div style="flex-shrink: 0; border-radius: {t['r']}px; overflow: hidden; background: {t['hero']}; color: {t['heroT']}">{art(t,350,92,p+'s')}<div style="padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 4px"><h2 style="{hd(t,22,27)}">The dead come back to visit</h2><div style="font-size: 15px; line-height: 21px; color: {t['heroM']}">Japan, China and India each set out food for them.</div></div></div>
<div style="display: flex; gap: 8px; flex-shrink: 0">{btn(t,'p','All')}{btn(t,'s','Customs')}{btn(t,'s','Beliefs')}</div>
<div style="flex-shrink: 0">{rows}</div>
</div>
<div style="flex-shrink: 0; height: 68px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); background: {nb}; border-top: 1px solid {t['line']}; font-size: 15px; font-weight: 600">{nav}</div>
</div>'''
    for suf,x,w,c,ti in (('Guide',0,760,g,f"{k+1}. {t['n']}: style guide"),('Screen',840,390,s,f"{k+1}. {t['n']}: mock-up")):
        fn=t['f']+suf+'.dc.html'; open(fn,'w').write(page(t,ti,w,c))
        j['boards'].setdefault(fn,dict(x=x,y=964*k,w=w,h=844,title=ti,page='styles'))
        if fn not in j['order']: j['order'].append(fn)
    print(t['n'],[round(cr(a,b),1) for a,b in((t['ink'],t['bg']),(t['mut'],t['bg']),(t['mut'],t['card']),(t['on'],t['pri']),(t['accon'],t['acc']),(t['heroM'],t['hero']))])
json.dump(j,open('canvas.json','w'))
