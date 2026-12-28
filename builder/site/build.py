import sys,json,re,os
PROD=bool(os.environ.get('PROD'))
from content import DATA,G,FA,ICX
from codes import CODE
DATA['CODE']=CODE
FLG=json.load(open('flags.json'))
def DBL(): # the US flag in front (American first), the heritage flag peeking out behind it, for each hyphenated American culture
    us=FLG['order'].index('us')
    one=lambda k,c: '<symbol id="PRE%s%d" viewBox="0 0 88 56"><use href="#PREf%d" x="28" width="60" height="40"/><rect x="28" y="0" width="60" height="40" fill="none" stroke="#1D2024" stroke-opacity=".3" stroke-width="1" vector-effect="non-scaling-stroke"/><use href="#PREf%d" y="16" width="60" height="40"/><rect x="0" y="16" width="60" height="40" fill="none" stroke="#1D2024" stroke-width="1.2" vector-effect="non-scaling-stroke"/></symbol>'%(k,FLG['order'].index(c),FLG['order'].index(c),us)
    # layered flags for places inside a bigger country: (culture code, flag in front, flag behind)
    LAY=[('pr','pr','us'),('vi','vi','us'),('gu','gu','us'),('hw','us','hw'),('ok','jp','ok')]
    o=FLG['order'].index
    lay=lambda c,f,k:'<symbol id="PREr%d" viewBox="0 0 88 56"><use href="#PREf%d" x="28" width="60" height="40"/><rect x="28" y="0" width="60" height="40" fill="none" stroke="#1D2024" stroke-opacity=".3" stroke-width="1" vector-effect="non-scaling-stroke"/><use href="#PREf%d" y="16" width="60" height="40"/><rect x="0" y="16" width="60" height="40" fill="none" stroke="#1D2024" stroke-width="1.2" vector-effect="non-scaling-stroke"/></symbol>'%(o(c),o(k),o(f))
    return ''.join(one('d',c)+one('v',c) for c in DATA['U'])+''.join(lay(*x) for x in LAY)
LAYN=json.dumps([DATA['N'][c][0] for c in ('pr','vi','gu','hw','ok')])
LAYB=json.dumps({DATA['N'][c][0]:DATA['N'][k][0] for c,k in (('pr','us'),('vi','us'),('gu','us'),('hw','us'),('ok','jp'))})
src=open('../app.py').read().split("if __name__=='__main__':")[0]
def r(o,n,c=1):
    global src
    assert src.count(o)==c,(src.count(o),o[:70]); src=src.replace(o,n)
# no fake sign-in: the test version uses the viewer's own account
i=src.index("    sc['Sign']="); src=src[:i]+src[src.index('\n',i)+1:]
r("B('send','Send it for review')","B('send','{{sendT}}')")
r("+B('toAdd','Add a custom or belief','s'))","+B('toAdd','Add a custom or belief','s')+IF('isAdmin',B('toReview','{{reviewT}}','s'))+IF('hasMyData','<div style=\"border-top: 1px solid #D8DBE0; padding-top: 12px; '+COL+'8px\">'+IF('wipeOff',LK('wipeAsk','Delete everything I’ve sent'),True)+IF('wipeOn','<div style=\"font-size: 16px; line-height: 23px\">This deletes your suggestions and reports, and can’t be undone. Anything already in the app stays, with no link to you.</div><div style=\"display: flex; gap: 8px\">'+B('wipeNo','Keep them','s','flex: 1')+B('wipeYes','Delete them','p','flex: 1')+'</div>')+'</div>')+ERR('hasNote','note'))")
r("+IF('i.live',LK('i.view','See it in the app'))","+IF('i.live',LK('i.view','See it in the app'))+IF('i.canDrop',LK('i.dropIt','Remove'))")
a=src.index("    pv=H(2,24,'Your privacy')"); b=src.index('\n',a)
src=src[:a]+"""    pv=H(2,24,'Your privacy')+li('Looking around is open to everyone with the link','For now, only people the owner has invited can send suggestions.')+li('What we keep','What you send, when you sent it, and a private ID for your account. We don’t get your email or password.')+li('What others see','Other people see the custom and its source, never who added it. Admins can tell which suggestions came from the same account.')+li('Sources are public','If your source is a person, write “my grandmother”, not her name.')+li('You can delete it','Use “Delete everything I’ve sent” on the My suggestions page.')"""+src[b:]
# report a page
rep="""'<div style="'+COL+'8px">'+IF('repOff',LK('repAsk','Report a problem with this page'),True)+IF('repOn','<label style="'+COL+'7px; '+LAB+'">What’s wrong?<textarea value="{{rep}}" onChange="{{onRep}}" placeholder="The date is wrong. It’s in October." style="'+INP.replace('height: 50px; padding: 0 14px','height: 92px; padding: 12px 14px')+'; resize: none"></textarea></label>'+ERR('hasRepErr','repErr')+'<div style="display: flex; gap: 8px">'+B('repNo','Cancel','s','flex: 1')+B('repSend','Send report','p','flex: 1')+'</div>')+IF('repDone','<div role="status" style="font-size: 16px; line-height: 23px">Thanks. An admin will look at it.</div>')+'</div>'"""
r("    sc['Page']=BACK(","    rp="+rep+"\n    sc['Page']=BACK(")
fx="""'<div style="'+COL+'8px; border-top: 1px solid #D8DBE0; padding-top: 14px; margin-top: 8px">'+IF('fixOff','<div style="font-size: 14px; line-height: 20px; color: #50555D">Spotted something in the app that needs a quick fix? '+LK('fixAsk','Let us know','font-size: 14px; min-height: 32px; color: #50555D; display: inline; font-weight: 500')+'</div>',True)+IF('fixOn','<label style="'+COL+'7px; font-size: 15px; line-height: 20px; font-weight: 600">What needs changing?<textarea value="{{rep}}" onChange="{{onRep}}" placeholder="Which page and culture, and what’s wrong." style="'+INP.replace('height: 50px; padding: 0 14px','height: 80px; padding: 10px 14px')+'; resize: none"></textarea></label>'+ERR('hasRepErr','repErr')+'<div style="display: flex; gap: 8px">'+B('fixNo','Cancel','s','flex: 1; min-height: 44px; font-size: 15px')+B('fixSend','{{fixT}}','s','flex: 1; min-height: 44px; font-size: 15px')+'</div>')+IF('fixDone','<div role="status" style="font-size: 14px; line-height: 20px; color: #50555D">Thanks. An admin will look at it.</div>')+'</div>'"""
r("LK('toRules','Read the house rules')+'</div>'","LK('toRules','Read the house rules')+'</div>'+"+fx)
r("+how+mo+'</div>') if web else ttl+how+note+mo)","+how+mo+rp+'</div>') if web else ttl+how+note+mo+rp)")
r("H(1,h1,'Review suggestions')+tabs+","H(1,h1,'Review suggestions')+ERR('hasNote','note')+IF('hasReports','<div style=\"padding: 16px; border: 1px solid #858A92; border-radius: 8px; '+COL+'12px\">'+H(2,20,'Reported pages')+FOR('reports','p','<div style=\"border-top: 1px solid #D8DBE0; padding-top: 10px; '+COL+'2px\"><strong style=\"font-size: 16px; line-height: 22px; font-weight: 600\">{{p.name}}</strong><span style=\"font-size: 16px; line-height: 23px; overflow-wrap: anywhere\">{{p.note}}</span><span style=\"display: flex; gap: 20px\">'+LK('p.open','Open the page')+LK('p.done','Mark as done')+'</span></div>')+'</div>')+tabs+")
r("IF('i.isNew','<div","IF('i.isDup','<div style=\"font-size: 15px; line-height: 21px\"><strong style=\"font-weight: 600\">Already there.</strong> {{i.dupT}}</div>')+IF('i.isNew','<div")
r("+nb('toReview","+IF('isAdmin',nb('toReview")
j=src.index("+IF('isAdmin',nb('toReview"); k=src.index(")",j+len("+IF('isAdmin',nb(")); src=src[:k+1]+")"+src[k+1:]
r("width: 390px; height: %dpx; box-sizing","width: 100%; height: 100dvh; box-sizing"); r("overflow: hidden\">\\n'%H0+sym","overflow: hidden\">\\n'+sym")
r("min-height: %dpx; font-family: \\'Public","min-height: 100dvh; font-family: \\'Public"); r("sans-serif\">\\n'%H0+sym+hdr","sans-serif\">\\n'+sym+hdr")
r("width=\"%d\" height=\"%d\" viewBox=\"0 0 60 40\" style=\"display: block;","viewBox=\"{{%s.vb}}\" style=\"height: %dpx; width: auto; display: block;"); r("outline: 1px solid #C7CBD1; border-radius: 2px\"><use href=\"{{%s.flag}}\">","outline: {{%s.ol}}; border-radius: 2px\"><use href=\"{{%s.flag}}\">"); r("%(w,round(w*2/3),v,v)","%(v,round(w*2/3),v,v,v)")
r("Source: {{r.src}}</div>')+","Source: {{r.src}}</div>')+IF('r.hasKept','<div style=\"font-size: 14px; line-height: 19px; color: #50555D\">{{r.kept}}</div>')+")
r("+FG('r',fw)+","+PF('r',fw).replace('height: %dpx; width: auto'%round(fw*2/3),'width: %dpx; height: auto; align-self: flex-start'%fw)+")
r('<span style="padding-left: 6px">{{p.label}}','<span style="padding-left: 6px; text-align: left">{{p.label}}')
# culture profiles: any flag opens one
i=src.index("def WHO("); src=src[:i]+"""def PF(v,w,x=''): return '<button type="button" onClick="{{%s.prof}}" aria-label="{{%s.profT}}" style="padding: 0; border: 0; background: transparent; cursor: pointer; flex-shrink: 0; align-self: flex-start; display: block; %s">%s</button>'%(v,v,x,FG(v,w))
def SF(v,w): return '<span onClick="{{%s.prof}}" title="{{%s.profT}}" style="display: block; flex-shrink: 0; padding: 12px 4px; margin: -12px -4px; cursor: pointer">%s</span>'%(v,v,FG(v,w))
def AV(v,s): return '<span aria-hidden="true" style="position: relative; display: block; flex-shrink: 0; width: %dpx; height: %dpx"><svg width="%d" height="%d" viewBox="{{%s.avb}}" style="display: block; border-radius: 50%%; box-shadow: 0 0 0 1px #C7CBD1; background: #F1F2F4"><use href="{{%s.home}}" width="60" height="40"></use><text x="20" y="28" text-anchor="middle" font-size="20" font-weight="700" fill="#1D2024">{{%s.ini}}</text></svg>'%(s,s,s,s,v,v,v)+IF(v+'.us2','<svg width="%d" height="%d" viewBox="{{%s.usb}}" style="position: absolute; right: -4px; bottom: -2px; display: block; border-radius: 50%%; box-shadow: 0 0 0 3px #FFFFFF{{%s.ush}}"><use href="{{%s.usf}}" width="60" height="40"></use></svg>'%(round(s*.38),round(s*.38),v,v,v))+'</span>'
"""+src[i:]
r("""'<span style="display: inline-flex; align-items: center; gap: 6px; white-space: nowrap">'+FG(v,21)+""","""'<span style="display: inline-flex; align-items: center; gap: 6px; white-space: nowrap">'+'<span onClick="{{%s.prof}}" title="{{%s.profT}}" style="display: block; cursor: pointer; padding: 10px 5px; margin: -10px -5px">'%(v,v)+FG(v,21)+'</span>'+""")
r("FG('p.fa',30),FG('p.fb',30)","SF('p.fa',30),SF('p.fb',30)")
r("<span style=\"padding-top: 3px\">'+FG(k,24)+'</span>","'+PF(k,24,'padding: 3px 0 10px')+'")
r("FG('a',66)+FG('b',66)","PF('a',66)+PF('b',66)")
r("IF(k+'.known',FG(k,36))","IF(k+'.known',PF(k,36,'align-self: center; padding: 10px 0'))")
r("'+FG('who',24)+'","'+PF('who',24,'align-self: center; padding: 10px 0')+'") if "'+FG('who',24)+'" in src else None
r("LIST('hits','h','<span style","LIST('hits','h',IF('h.isC',SF('h',30))+'<span style")
r("""'<span style="'+cb+'cursor: default; padding: 0 2px 0 16px">{{t.label}}</span>'""","""'<button type="button" onClick="{{t.prof}}" aria-label="{{t.profT}}" style="'+cb+'gap: 8px; padding: 0 2px 0 12px">'+FG('t',24)+'{{t.label}}</button>'""")
r("BACK('toExplore','Explore')+(two","BACK('back','{{backT}}')+(two")
r("    # compare\n","""    pi='<button type="button" onClick="{{x.open}}" style="width: 100%; display: flex; gap: 14px; padding: 13px 0; box-sizing: border-box; border: 0; border-top: 1px solid #D8DBE0; background: transparent; color: #1D2024; text-align: left; font-family: '+FF+'; cursor: pointer">'+ICN('x.ref',44)+'<span style="flex: 1; min-width: 0; '+COL+'3px"><span style="font-size: 17px; line-height: 22px; font-weight: 600">{{x.name}}</span>'+IF('x.hasT','<span style="font-size: 14px; line-height: 19px; color: #50555D">{{x.term}}</span>')+'<span style="font-size: 16px; line-height: 23px">{{x.how}}</span></span></button>'
    hp='<div style="display: flex; align-items: center; gap: %dpx">'%(28 if web else 18)+AV('cul',132 if web else 92)+'<div style="flex: 1; min-width: 0; '+COL+'5px">'+H(1,44 if web else 30,'{{cul.a}}','; overflow-wrap: anywhere')+'<div style="font-size: 15px; line-height: 21px; color: #50555D">{{cul.count}}</div></div></div>'
    ac='<div style="display: flex; flex-wrap: wrap; gap: 8px">'+B('cul.compare','Compare with another','s','padding: 0 16px')+IF('cul.hasKin','<button type="button" onClick="{{cul.kin.prof}}" style="min-height: 50px; padding: 0 16px; border-radius: 8px; background: #FFFFFF; color: #1D2024; border: 1px solid #858A92; font: 600 16px/21px '+FF+'; cursor: pointer; display: flex; align-items: center; gap: 9px">'+FG('cul.kin',24)+'{{cul.kin.a}}</button>')+IF('cul.hasAnc',B('cul.anc','{{cul.ancT}}','s','padding: 0 16px'))+'</div>'
    tc='<div role="group" aria-label="Topic" style="display: flex; gap: 8px; %s">'%('flex-wrap: wrap' if web else 'overflow-x: auto; flex-shrink: 0; scrollbar-width: none; margin: 0 -20px; padding: 2px 20px')+CH('cul.topics','flex-shrink: 0; ',44)+'</div>'
    sc['Culture']=BACK('back','{{backT}}')+hp+ac+tc+FOR('cul.groups','g','<section style="'+COL+'8px; %s">'%('padding-top: 12px' if web else 'padding-top: 4px')+H(2,26 if web else 22,'{{g.name}}')+'<div style="display: grid; grid-template-columns: %s">'%('repeat(auto-fit, minmax(min(100%, 420px), 1fr)); column-gap: 56px' if web else 'minmax(0, 1fr)')+FOR('g.items','x',pi)+'</div></section>')+IF('cul.none','<p style="margin: 0; font-size: 17px; line-height: 25px">Nothing here yet. '+LK('toAdd','Add it yourself')+'</p>')
    # compare
""")
r('Families set out food for them.','{{feat.sub}}')
# three-letter codes beside the flags; full names where people choose a culture
CD="<span role=\"img\" aria-label=\"{{%s.p}}\" title=\"{{%s.p}}\" style=\"font-weight: 600; letter-spacing: 0.02em\">{{%s.c}}</span>"
r("'<span>{{%s.p}}</span></span>'%v)","('"+CD+"</span>'%(v,v,v) if l=='m.who' else '<span>{{%s.p}}</span></span>'%v))")
r("H(1,44 if web else 30,'{{cul.a}}','; overflow-wrap: anywhere')+'<div style=\"font-size: 15px; line-height: 21px; color: #50555D\">{{cul.count}}</div>","H(1,44 if web else 30,'{{cul.a}}','; overflow-wrap: anywhere')+'<div style=\"font-size: 15px; line-height: 21px; color: #50555D\">'+IF('cul.hasC','<strong style=\"font-weight: 700; color: #1D2024; padding-right: 10px\">{{cul.c}}</strong>')+'{{cul.count}}</div>'+IF('cul.hasNote','<div style=\"font-size: 15px; line-height: 21px; color: #50555D; padding-top: 4px\">{{cul.note}}</div>')+'")
r("'+COL+'2px\">{{h.label}}<span","'+COL+'2px\"><span>{{h.label}}<span style=\"padding-left: 8px; font-size: 14px; color: #50555D\">{{h.code}}</span></span><span")
r("<span style=\"min-width: 0\">{{m.p}}</span>","<span style=\"min-width: 0\">{{m.p}}<span style=\"display: block; font-size: 13px; line-height: 17px; font-weight: 500; color: #50555D\">{{m.code}}</span></span>")
# one Back button, always in reach
r("BACK('change','Change cultures')","LK('change','Change cultures','align-self: flex-start')")
r("LAB='font-size: 16px;","BACK0=BACK\ndef BACK(go,x): return ''\nLAB='font-size: 16px;")
# icons and flags once in the page, not in each template
r("overflow: hidden\">\\n'+sym","overflow: hidden\">\\n'"); r("sans-serif\">\\n'+sym+hdr","sans-serif\">\\n'+hdr")
r("    sym='<svg aria-hidden","    global SYM\n    SYM='<svg aria-hidden"); r("for i in range(7))+''.join('<symbol id=\"PREi","for i in range(7))+''.join('<symbol id=\"PREf%d\" viewBox=\"0 0 60 40\">%s</symbol>'%(FLG['order'].index(c),v) for c,v in FLG['svg'].items())+DBL()+''.join('<symbol id=\"PREi")
r("['four','plus'])","['four','plus']+list(ICX))")
r("def WHO(l,v='w'):","def WHO(l,v='w',_=0):")
i=src.index("def WHO("); j=src.index('\n',i); line=src[i:j]; assert line.endswith("+'</span>'"); src=src[:i]+line[:-len("+'</span>'")]+"+IF(l[:-3]+'moreW','<span>{{'+l[:-3]+'moreW}}</span>')+'</span>'"+src[j:]
r("grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 12px\">'+FOR('panel.items'","grid-template-columns: {{panel.cols}}; gap: 0 12px; max-height: 308px; overflow-y: auto\">'+FOR('panel.items'")
r("    flt='<div role","    tpc='<div role=\"group\" aria-label=\"Topic\" style=\"display: flex; gap: 8px; %s\">'%('flex-wrap: wrap' if web else 'overflow-x: auto; flex-shrink: 0; scrollbar-width: none; margin: 0 -20px; padding: 2px 20px')+CH('topics','flex-shrink: 0; ',44)+'</div><div style=\"font-size: 15px; line-height: 21px; color: #50555D\">{{countT}}</div>'\n    flt='<div role")
r("'+T+sbox+sug+tg+flt+'","'+T+sbox+sug+tg+flt+'"); r("'+feat+'</div></div>'+rows","'+feat+'</div></div>'+tpc+rows"); r("+feat+flt+rows+'</div>'","+feat+flt+tpc+rows+'</div>'")
r("    rows='<div style","    rows=IF('always','<div style"); 
k=src.index("    rows=IF("); e=src.index('\n',k); src=src[:e]+",True)+IF('hasNext',B('nextRows','Show more','s'))"+src[e:]
def bar(st,inner,nm): return "IF('hasBack','<div style=\""+st+"\"><div style=\""+inner+"; align-items: center; gap: 12px\">'+BACK0('back','Back')+IF('hasDuo','<div role=\"group\" aria-label=\"{{duoT}}\" style=\"margin-left: auto; min-width: 0; display: flex; align-items: center; gap: 12px\">'+FOR('duo','v','<button type=\"button\" onClick=\"{{v.prof}}\" aria-label=\"{{v.p}}\" style=\"height: 44px; padding: 0; display: flex; align-items: center; gap: 6px; border: 0; background: transparent; color: #1D2024; font: 600 15px '+FF+'; white-space: nowrap; cursor: pointer\">'+FG('v',27)+'{{v."+nm+"}}</button>',2)+'</div>')+'</div></div>')"
r("+hdr+'<main ref=","+hdr+"+bar('position: sticky; top: 0; z-index: 5; background: #FFFFFF; border-bottom: 1px solid #D8DBE0','max-width: 1160px; margin: 0 auto; padding: 4px 40px; box-sizing: border-box; display: flex','p')+"+'<main ref=")
r("overflow: hidden\">\\n'+'<div ref=\"{{box}}\"","overflow: hidden\">\\n'+"+bar('flex-shrink: 0; background: #FFFFFF; border-bottom: 1px solid #D8DBE0','padding: 3px 14px; display: flex','c')+"+'<div ref=\"{{box}}\"")
r("{{'+k+'.a}}.","{{'+k+'.c}}."); src=re.sub(r'\{\{([a-z.]+)\.a\}\}',r'{{\1.p}}',src); r('How each place does it','How each culture does it')
r("    T=H(1,h1 if not web else 52,'Compare cultures')","    T=H(1,h1 if not web else 52,'{{exT}}')+IF('isDont','<p style=\"margin: 0; font-size: 17px; line-height: 25px\">Things that can offend without meaning to, and every culture where it’s true.</p>')")
r("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); background: #FFFFFF; border-top: 1px solid #D8DBE0","display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); background: #FFFFFF; border-top: 1px solid #D8DBE0")
r('<button type="button" onClick="{{toExplore}}" style="height: 44px; padding: 0; border: 0; background: transparent; color: #1D2024; font: 700 24px','<button type="button" onClick="{{toLanding}}" style="height: 44px; padding: 0; border: 0; background: transparent; color: #1D2024; font: 700 24px')
r("    flt='<div role=\"group\" aria-label=\"Show\" style=\"","    flt='<div id=\"chips\" role=\"group\" aria-label=\"Show\" style=\"")
r('IF(\'empty\',\'<p style="margin: 0; font-size: 17px; line-height: 25px">{{emptyT}}</p>\')','IF(\'empty\',\'<p style="margin: 0; font-size: 17px; line-height: 25px">{{emptyT}}</p>\')+IF(\'hasAds\',\'<div style="\'+COL+\'14px; margin-top: 18px">\'+H(2,24,\'Ad requests ({{adCount}})\')+FOR(\'adReqs\',\'q\',\'<div style="\'+COL+\'6px; padding: 16px; border: 1px solid #D8DBE0; border-radius: 8px; font-size: 16px; line-height: 23px">\'+\'<div style="font-weight: 700; font-size: 18px">{{q.biz}}</div><div>{{q.who}} · {{q.mail}}\'+IF(\'q.hasTel\',\' · {{q.tel}}\')+\'</div><div style="white-space: pre-wrap">{{q.what}}</div>\'+IF(\'q.hasPages\',\'<div style="color: #50555D">Pages: {{q.pages}}</div>\')+\'<div style="font-size: 14px; color: #50555D">Sent {{q.when}}</div>\'+LK(\'q.remove\',\'Done, remove it\')+\'</div>\')+\'</div>\')')
r('FOR(\'page.rows\',\'r\',\'<div style="display: flex; gap: %dpx">\'','FOR(\'page.rows\',\'r\',IF(\'r.\'+(\'adW\' if web else \'adM\'),\'<button type="button" onClick="{{r.toAds}}" aria-label="Your ad here. Advertise on Minwa" style="width: 100%; margin: 10px 0 18px; padding: 16px; display: flex; flex-direction: column; gap: 12px; border: 2px dashed #858A92; border-radius: 10px; background: #FFFFFF; color: #1D2024; text-align: left; font-family: \'+FF+\'; cursor: pointer"><span style="display: flex; gap: 6px; align-items: center; font-size: 13px; line-height: 18px; color: #50555D"><span style="font-size: 12px; font-weight: 700; padding: 3px 7px; border-radius: 4px; background: #E3E5E9; color: #1D2024">Sponsored</span>Chamber member offer</span><span style="display: flex; gap: 14px; align-items: center">\'+ICN(\'r.adPot\',84)+\'<span style="display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="display: flex; align-items: center; gap: 8px; font-size: 18px; line-height: 23px; font-weight: 700"><svg aria-hidden="true" width="27" height="18" viewBox="0 0 60 40" style="flex-shrink: 0; outline: 1px solid #C7CBD1; border-radius: 2px"><use href="{{r.adFlag}}" width="60" height="40"></use></svg>Your Ad Here</span><span style="font-size: 14px; line-height: 20px; color: #50555D">Your business · Your city</span></span></span><span style="font-size: 16px; line-height: 23px; text-wrap: pretty">Tell people what makes your place special, and give them a reason to come in.</span><span style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap"><span style="font: 700 18px/24px ui-monospace, Menlo, monospace; letter-spacing: 2px; border: 1px solid #D8DBE0; border-radius: 6px; padding: 6px 12px">YOURCODE</span><span style="font-size: 14px; color: #50555D">Your offer’s end date</span></span><span style="font-size: 15px; line-height: 20px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px">Advertise here</span></button>\')+\'<div style="display: flex; gap: %dpx">\''); r("{{r.kept}}</div>')+'</div></div>',4)",'{{r.kept}}</div>\')+\'</div></div>\'+IF(\'r.\'+(\'adLastW\' if web else \'adLastM\'),\'<button type="button" onClick="{{r.toAds}}" aria-label="Your ad here. Advertise on Minwa" style="width: 100%; margin: 10px 0 18px; padding: 16px; display: flex; flex-direction: column; gap: 12px; border: 2px dashed #858A92; border-radius: 10px; background: #FFFFFF; color: #1D2024; text-align: left; font-family: \'+FF+\'; cursor: pointer"><span style="display: flex; gap: 6px; align-items: center; font-size: 13px; line-height: 18px; color: #50555D"><span style="font-size: 12px; font-weight: 700; padding: 3px 7px; border-radius: 4px; background: #E3E5E9; color: #1D2024">Sponsored</span>Chamber member offer</span><span style="display: flex; gap: 14px; align-items: center">\'+ICN(\'r.adPot\',84)+\'<span style="display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="display: flex; align-items: center; gap: 8px; font-size: 18px; line-height: 23px; font-weight: 700"><svg aria-hidden="true" width="27" height="18" viewBox="0 0 60 40" style="flex-shrink: 0; outline: 1px solid #C7CBD1; border-radius: 2px"><use href="{{r.adFlag}}" width="60" height="40"></use></svg>Your Ad Here</span><span style="font-size: 14px; line-height: 20px; color: #50555D">Your business · Your city</span></span></span><span style="font-size: 16px; line-height: 23px; text-wrap: pretty">Tell people what makes your place special, and give them a reason to come in.</span><span style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap"><span style="font: 700 18px/24px ui-monospace, Menlo, monospace; letter-spacing: 2px; border: 1px solid #D8DBE0; border-radius: 6px; padding: 6px 12px">YOURCODE</span><span style="font-size: 14px; color: #50555D">Your offer’s end date</span></span><span style="font-size: 15px; line-height: 20px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px">Advertise here</span></button>\'),4)')
if PROD:
    a=src.index("    pv=H(2,24,'Your privacy')"); b=src.index('\n',a)
    src=src[:a]+"""    pv=H(2,24,'Your privacy')+li('Looking around needs no account','You only sign in to send a suggestion or a report.')+li('Signing in','You sign in with Google. We ask it only for your email address. Other visitors never see it.')+li('What we keep','Your email, your Google account ID, what you send and when you sent it. A cookie keeps you signed in for up to 30 days.')+li('What others see','Approved customs and their sources are public. We never show who added them.')+li('Sources are public','If your source is a person, write “my grandmother”, not her name.')+li('Who runs it','Cloudflare hosts Minwa. It handles visits, including IP addresses, to keep the site running and safe. We don’t use ads or tracking.')+li('You can delete it','Use “Delete everything I’ve sent” on the My suggestions page. It also deletes your account here.')"""+src[b:]
    r("B('toAdd','Add a custom or belief','s')","IF('signedOut',B('signIn','Sign in with Google','s'))+IF('signedIn','<div style=\"font-size: 15px; line-height: 21px; color: #50555D; overflow-wrap: anywhere\">{{signedAs}}</div>'+LK('signOut','Sign out'))+B('toAdd','Add a custom or belief','s')")
# "We got it" landing pages after anything is sent
PILL='<span style="align-self: flex-start; display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 6px; font-size: 15px; line-height: 20px; font-weight: 600; background: #E3E5E9"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="8" r="6.5"></circle><path d="M8 4.5V8l2.5 1.5"></path></svg>In review</span>'
TICK='<span aria-hidden="true" style="width: 64px; height: 64px; border-radius: 50%; background: #1D2024; color: #FFFFFF; display: flex; align-items: center; justify-content: center"><svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 17.5l6 6L26 11"></path></svg></span>'
r("    sc['Sent']=nar(H(1,h1,'Thanks, it’s in review')+'<p style=\"margin: 0; font-size: 17px; line-height: 25px\">An admin will approve or decline it, and link it to other cultures that do it too.</p>'","    sc['Sent']=nar(TICK+H(1,h1,'We got it')+PILL+'<p role=\"status\" style=\"margin: 0; font-size: 17px; line-height: 25px\">Your suggestion reached us and is waiting for review. An admin will approve or decline it, and you can check on it any time in My suggestions.</p>'")
r("    stat='<span","    sc['Got']=nar(TICK+H(1,h1,'We got it')+PILL+'<p role=\"status\" style=\"margin: 0; font-size: 17px; line-height: 25px\">Your note reached us and is waiting for review. An admin reads every one and fixes what needs fixing. You can check on it any time in My suggestions.</p><div style=\"padding: 16px; background: #F1F2F4; border-radius: 8px; font-size: 16px; line-height: 23px; overflow-wrap: anywhere; white-space: pre-wrap\">{{gotNote}}</div><div style=\"'+COL+'10px\">'+B('toExplore','Back to Minwa')+B('toMine','See what I’ve sent','s')+'</div>')\n    stat='<span")
r("    stat='<span",'    sc[\'Advertise\']=nar(H(1,h1,\'Advertise on Minwa\')+\'<p style="margin: 0; font-size: 17px; line-height: 25px">Your ad appears on the custom pages that fit your business, like a coffee ceremony page for an Ethiopian café. Fill this out and we’ll get back to you.</p>\'+FLD(\'Business name\',\'adBiz\',\'onAdBiz\',\'Abol Ethiopian Café\',\'\',\'\')+FLD(\'Your name\',\'adWho\',\'onAdWho\',\'Selam Tesfaye\',\'\',\'\')+FLD(\'Email\',\'adMail\',\'onAdMail\',\'you@yourbusiness.com\',\'\',\'type="email" inputmode="email"\')+FLD(\'Phone (optional)\',\'adTel\',\'onAdTel\',\'(510) 555-0123\',\'\',\'type="tel" inputmode="tel"\')+\'<label style="display: flex; flex-direction: column; gap: 7px; \'+LAB+\'">What would you like to promote?<textarea value="{{adWhat}}" onChange="{{onAdWhat}}" placeholder="A coffee ceremony every Sunday, catering for weddings…" style="\'+INP.replace(\'height: 50px; padding: 0 14px\',\'height: 92px; padding: 12px 14px\')+\'; resize: none"></textarea></label>\'+FLD(\'Pages you have in mind (optional)\',\'adPages\',\'onAdPages\',\'Coffee has its own ceremony\',\'\',\'\')+IF(\'hasAdErr\',\'<p role="alert" style="margin: 0; color: #B3261E; font-size: 16px; line-height: 23px">{{adErr}}</p>\')+\'<div style="\'+COL+\'10px">\'+B(\'sendAd\',\'{{adBtn}}\')+B(\'toExplore\',\'Back to Minwa\',\'s\')+\'</div>\')\n    sc[\'Adsent\']=nar(TICK+H(1,h1,\'Thanks, we got it\')+\'<p role="status" style="margin: 0; font-size: 17px; line-height: 25px">We’ll get back to you at <b>{{adSentTo}}</b> soon.</p><div style="\'+COL+\'10px">\'+B(\'toExplore\',\'Back to Minwa\')+\'</div>\')\n    stat=\'<span')
r("+IF('noMy','<p style=\"margin: 0; font-size: 17px; line-height: 25px\">You haven’t added anything yet.</p>')","+IF('hasMyReps','<div style=\"'+COL+'0px; padding-top: 8px\">'+H(2,20,'Notes you sent')+FOR('myReps','i','<div style=\"'+COL+'8px; padding: 14px 0; border-top: 1px solid #D8DBE0\"><div style=\"font-size: 16px; line-height: 23px; overflow-wrap: anywhere\">{{i.note}}</div><div style=\"font-size: 14px; line-height: 19px; color: #50555D\">{{i.when}}</div>'+stat.replace('i.status','i.status')+'</div>',2)+'</div>')+IF('noMy','<p style=\"margin: 0; font-size: 17px; line-height: 25px\">You haven’t added anything yet.</p>')")
r("{{r.how}}","<sc-for list=\"{{r.parts}}\" as=\"q\" hint-placeholder-count=\"1\"><span><sc-if value=\"{{q.plain}}\" hint-placeholder-val=\"{{ true }}\">{{q.t}}</sc-if><sc-if value=\"{{q.lk}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" onClick=\"{{q.go}}\" title=\"{{q.tip}}\" style=\"display: inline; padding: 0; border: 0; background: transparent; color: inherit; font: inherit; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; cursor: pointer\">{{q.t}}</button></sc-if></span></sc-for>")
exec(src)
IC.update(ICX)
P='mw'
T=[app(w,'explore',844).replace('PRE',P) for w in (0,1)]; SY=SYM.replace('PRE',P)
L=open('../logic.js').read()
def l(o,n,c=1):
    global L
    assert L.count(o)==c,(L.count(o),o[:80]); L=L.replace(o,n)
a=L.index("constructor(p)"); b=L.index("renderVals()"); L=L[:a]+L[b:]
L=L.replace('class Component extends DCLogic','class App extends Base')
a=L.index("const C = ["); b=L.index("const all = base.map"); K=L[a:b]; L=L[:a]+"const C = [...C0];\n"+L[b:]
K=K.replace("const C = [","const C0 = [",1); a=K.index("const G = {"); b=K.index("const base = ["); K=K[:a]+"const G = "+json.dumps(G,ensure_ascii=False)+";\nconst FA = "+json.dumps(FA,ensure_ascii=False)+";\n"+K[b:]
K+='''const DATA = '''+json.dumps(DATA,ensure_ascii=False).replace('<','\\u003c')+''';
const FN = '''+json.dumps([DATA['N'][c][0] for c in FLG['order']])+''';
const unacc = t => t.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/đ/g, 'd').toLowerCase();
for (const c in DATA.N) { const [a, p, k] = DATA.N[c], old = C0.find(x => x.a === a), ks = [p.toLowerCase().replace(/ \\(.*/, ''), ...(k ? k.split(',') : [])]; if (old) { old.p = a; old.pl = p; old.k = [...new Set([...old.k, ...ks])]; } else C0.push({ a, p: a, pl: p, k: ks }); }
const unpack = (t, e) => t.split('\\n').forEach(l => { const f = l.split('|'), v = [f[1] || '', f[2] || '', f[3] || '', f[4] || '']; f[0].split(',').forEach(c => { const n = DATA.N[c][0]; if (!e[n]) e[n] = v; }); });
base.forEach(c => { c.t = DATA.T[DATA.O[c.id]]; if (DATA.X[c.id]) unpack(DATA.X[c.id], c.e); });
DATA.P.forEach(([id, kind, pic, name, intro, t, x]) => { const e = {}; unpack(x, e); base.push({ id, kind, pic, name, intro, t: DATA.T[t], e }); });
const CAR = (c, n) => !!(c.e[n] && c.e[n][4]);
// home-country customs are no longer copied to American groups: only checked lines are shown
const CNCORE = ['lny', 'env', 'gravevisit', 'moon', 'dragonboat', 'zodiac', 'paper', 'four', 'chop', 'luckynumbers'];
DATA.SUBCN.filter(m => m !== 'Macanese').forEach(m => base.forEach(c => { if (c.e.Chinese && !c.e[m] && CNCORE.includes(c.id)) c.e[m] = ['', '', 'CHN tradition: ' + c.e.Chinese[2], '', 'Chinese']; }));
// American groups no longer get copies of what all Americans do: only lines that are their own
const ownN = c => Object.keys(c.e).filter(n => !CAR(c, n));
base.forEach(c => { c.h = unacc([c.name, c.kind, c.intro, c.t, ...new Set(Object.values(c.e).map(v => v[0] || ''))].join(' ')); });
base.sort((x, y) => ownN(y).length - ownN(x).length);
'''
l("const all = base.map(c => c);","const all = base.map(c => ({ ...c }));")
l("s = this.state;","s = { ...this.state, sug: this.sug() };")
a=L.index("const go = (route"); b=L.index("\n",a); L=L[:a]+"const go = (route, more) => () => this.go(route, more);"+L[b:]
l("const guess = g => { const w = words(g.name + ' ' + g.how); let best = null, n = 1; base.forEach","const guess = g => { const w = words(g.name + ' ' + g.how); let best = null, n = 1; all.filter(c => c.id !== 's' + g.id).forEach")
l("const linkOf = g => s.link","const linkOf = g => g.st === 'Approved' ? g.link : s.link")
a=L.index("s.sug.filter(g => g.st === 'Approved').forEach"); b=L.index("const fi = n"); L=L[:a]+"""const okd = s.sug.filter(g => g.st === 'Approved').sort((x, y) => (x.link !== 'new') - (y.link !== 'new') || x.okAt - y.okAt);
okd.forEach(g => { const t = g.link === 'new' ? null : all.find(c => c.id === g.link), en = [g.scope === 'part' ? g.part : '', '', g.how, g.src];
if (!t) all.push({ id: 's' + g.id, kind: g.kind, pic: g.pic, name: g.name, intro: '', e: { [g.who]: en } }); else if (t.e[g.who] && !CAR(t, g.who)) (t.x = t.x || []).push([g.who, en]); else t.e = { ...t.e, [g.who]: en };
if (!C.some(c => c.a === g.who)) C.push({ a: g.who, p: g.who, k: [] }); });
"""+L[b:]
l("const type = (k, e) => ev => up({ [k]: ev.target.value,","const MAX = { name: 80, how: 400, part: 60, src: 200, cq: 40, rep: 400 };\nconst type = (k, e) => ev => up({ [k]: ev.target.value.slice(0, MAX[k] || 80),")
l("rows: mine.map(n => ({ ...tag(n), title: tag(n).p + (cur.e[n][0] ? ': ' + cur.e[n][0] : ''), when: cur.e[n][1], hasWhen: !!cur.e[n][1], how: cur.e[n][2], src: cur.e[n][3] || '', hasSrc: !!cur.e[n][3] }))","rows: [...mine.filter(n => !/ American$/.test(n) || !mine.includes(n.replace(/ American$/, ''))).flatMap(n => mine.includes(us(n)) ? [n, us(n)] : [n]).map(n => [n, cur.e[n]]), ...(cur.x || [])].map(([n, v]) => ({ ...tag(n), title: tag(n).p + (v[0] ? ': ' + v[0] : ''), when: v[1], hasWhen: !!v[1], how: v[2], src: v[3] || '', hasSrc: !!v[3], kept: CAR(cur, us(n)) ? '' : '', hasKept: false })).map(x => x.vb === VB ? x : { ...x, vb: '0 0 88 56', flag: x.flag.replace(/d(\\d+)$/, 'v$1') }).map(x => ({ ...x, parts: this.linkParts(cur.id, x.a, x.how) })).map((x, i, a) => ({ ...x, adM: a.length > 5 && i === Math.max(Math.floor(a.length / 2), 5), adLastM: a.length <= 5 && i === a.length - 1, adW: a.length > 7 && i === Math.max(Math.floor(a.length / 2), 7), adLastW: a.length <= 7 && i === a.length - 1, toAds: go('advertise'), adPot: ico('bowl'), adFlag: tag('American').flag }))")
a=L.index("const save = () =>"); b=L.index("const prev = {"); L=L[:a]+"""const whoNow = s.who || (find(cq) ? find(cq).a : cq.length > 2 ? cap : '');
const send = () => { if (s.busy) return; const err = !s.name.trim() ? 'Say what it is first.' : !s.how.trim() ? 'Add a line on what happens.' : !whoNow ? 'Add the culture that does it.' : !s.scope ? 'Choose the whole country, or a tribe or region.' : s.scope === 'part' && !s.part.trim() ? 'Say which tribe or region.' : '';
if (err) return up({ err }); this.submit({ kind: s.kind, pic: s.pic, name: s.name.trim(), how: s.how.trim(), who: whoNow, scope: s.scope, part: s.scope === 'part' ? s.part.trim() : '', src: s.src.trim() }); };
"""+L[b:]
l("const patch = (id, o) => up({ sug: s.sug.map(g => g.id === id ? { ...g, ...o } : g), ask: 0 });\n","")
l("chosen = base.find(c => c.id === l);","chosen = all.find(c => c.id === l);")
l(".map(id => base.find(c => c.id === id));",".map(id => all.find(c => c.id === id)), dup = chosen && g.st === 'Waiting' && !!chosen.e[g.who] && !CAR(chosen, g.who);")
l("hits: fq.length < 2 ? [] : base.filter","hits: fq.length < 2 ? [] : all.filter"); l("hasHits: fq.length > 1 && base.some","hasHits: fq.length > 1 && all.some")
l("src: g.src || 'None given. Check it yourself before you approve.'","src: g.src || (g.st === 'Waiting' ? 'None given. Check it yourself before you approve.' : 'None given.')")
l("isNew, newT:","isDup: dup, dupT: dup ? chosen.name + ' already has ' + g.who + '. Approving adds a second entry.' : '', canDrop: g.st !== 'Approved', dropIt: () => this.dropItem(g.id), isNew, newT:")
l("approve: () => patch(g.id, { st: 'Approved' }), undo: () => patch(g.id, { st: 'Waiting', why: '' })","approve: () => this.approve(g, l), undo: () => this.undo(g)")
l("pick: () => patch(g.id, { st: 'Declined', why: w })","pick: () => this.decline(g, w)")
l("result: g.st === 'Approved' ? 'On “' + (chosen ? chosen.name : g.name) + '”'","result: g.st === 'Approved' ? 'On “' + (chosen ? chosen.name : g.name) + '”'")
l("up({ kind: g.kind, pic: g.pic, name: g.name, how: g.how, who: g.who, scope: g.scope, part: g.part, src: g.src }); go('add')();","up({ kind: g.kind, pic: g.pic, name: g.name, how: g.how, who: g.who, scope: g.scope, part: g.part, src: g.src, redo: g.id }); go('add')();")
l("const shown = queue.filter(g => g.st === s.tab), r = s.route,","const shown = queue.filter(g => g.st === s.tab), r = s.route === 'review' && !this.admin ? 'explore' : s.route, waits = queue.filter(g => g.waiting).length, reports = this.admin ? this.reports() : [],")
l("isSign: r === 'signin', ","")
l("err: s.err, hasErr: !!s.err, send, prev, another: () => { up(blank); go('add')(); },","""err: s.err, hasErr: !!s.err, send, sendT: s.busy ? 'Sending…' : 'Send it for review', prev: s.route === 'sent' && s.last ? { ...prev, ...tag(s.last.who), name: s.last.name, how: s.last.how, ref: ico(s.last.pic), src: s.last.src, hasSrc: !!s.last.src, meta: s.last.kind + ', ' + scopeT(s.last) } : prev, another: () => { up(blank); go('add')(); },
isAdmin: this.admin, reviewT: waits ? 'Review suggestions (' + waits + ')' : 'Review suggestions', note: s.note, hasNote: !!s.note,
hasMyData: this.hasMine(), wipeOff: !s.wipe, wipeOn: s.wipe, wipeAsk: () => up({ wipe: true }), wipeNo: () => up({ wipe: false }), wipeYes: () => this.wipe(),
rep: s.rep, onRep: type('rep', 'repErr'), repOff: !s.repOpen && s.repFor !== cur.id, repOn: s.repOpen, repDone: !s.repOpen && s.repFor === cur.id, repAsk: () => up({ repOpen: true, rep: '', repErr: '' }), repNo: () => up({ repOpen: false }), repErr: s.repErr, hasRepErr: !!s.repErr, repSend: () => this.report(cur), fixOff: !s.fixOpen && s.repFor !== 'add', fixOn: !!s.fixOpen, fixDone: !s.fixOpen && s.repFor === 'add', fixAsk: () => up({ fixOpen: true, rep: '', repErr: '' }), fixNo: () => up({ fixOpen: false }), fixSend: () => this.report({ id: 'add', name: 'Quick fix' }), fixT: s.busy ? 'Sending…' : 'Send',
reports: reports.map(x => ({ name: x.name, note: x.note, open: x.page === 'add' ? go('explore') : go('page', { id: x.page }), done: () => this.reportDone(x) })), hasReports: reports.length > 0,""")
a=L.index("step1: s.step === 1"); b=L.index("\n",a); L=L[:a]+L[b+1:]
l("const fi = n => ['Japanese', 'Mexican', 'Indian', 'Chinese', 'Turkish', 'Finnish', 'Korean'].indexOf(n);","const fi = n => FN.indexOf(n);")
l("(g.st === 'Approved' && fi(g.who) < 0 && g.who !== 'Asian American')","(g.st === 'Approved' && !C0.some(c => c.a === g.who))")
l("const q = s.q.trim().toLowerCase();","const six = w0 => { let w = s.tags.length || s.q.trim() ? w0 : w0.filter(n => !DATA.SUBCN.includes(typeof n === 'string' ? n : n.a)); const k = 6; if (!s.tags.length && !s.q.trim() && w.length > k) { const EU = (G['European cultures'] || []).filter(x => !['Turkish', 'Georgian', 'Armenian', 'Cypriot', 'Spanish'].includes(x)), nm = n => typeof n === 'string' ? n : n.a; if (!w.slice(0, k).some(n => EU.includes(nm(n)))) { const eu = w.map((n, j) => EU.includes(nm(n)) ? j : -1).filter(j => j >= k), i = eu.length ? eu[w.length % eu.length] : -1; if (i >= k) w = [...w.slice(0, k - 1), w[i], ...w.slice(k - 1, i), ...w.slice(i + 1)]; } } return { who: w.slice(0, k).map(n => typeof n === 'string' ? tag(n) : n), moreW: w.length > k ? '+' + (w.length - k) + ' more' : '' }; };\nconst q = unacc(s.q.trim());")
l("const starts = (t, q) => t.toLowerCase()","const starts = (t, q) => unacc(t)")
l(".slice(0, 3);\nconst mem",".slice(0, 6);\nconst mem")
# one American entry: typing "american" offers the group, which holds every kind of American
l("const hits = q.length < 2 ? [] : opts.filter(t => {","const usOnly = q.length > 1 && ['american cultures', 'usa', 'united states'].some(w => w.startsWith(q)), IN_US = G['American cultures'];\nconst hits = q.length < 2 ? [] : opts.filter(t => { if (usOnly && t === 'American cultures') return true; if (usOnly && (IN_US.includes(t) || t === 'Asian American cultures')) return false;")
l(".slice(0, 6);\nconst mem",".sort((a, b) => (b === 'American cultures') * usOnly - (a === 'American cultures') * usOnly).slice(0, 6);\nconst usSort = (t, w) => t === 'American cultures' ? [...w].sort((a, b) => IN_US.indexOf(a) - IN_US.indexOf(b)) : w;\nconst mem")
l("items: pt ? people(pt).map(","cols: pt && people(pt).filter(n => / American$/.test(n)).length > 4 ? 'repeat(auto-fill, minmax(min(100%, 210px), 1fr))' : 'repeat(2, minmax(0, 1fr))', items: pt ? usSort(pt, people(pt)).map(")
l("const mem = t => [...new Set(all.flatMap(c => Object.keys(c.e).filter(n => inTag(t, c, n)).map(n => tag(n).p)))];","const mem = t => usSort(t, [...new Set(all.flatMap(c => Object.keys(c.e).filter(n => inTag(t, c, n)).map(n => tag(n).p)))]);")
l("(c.name + ' ' + c.kind + ' ' + c.intro).toLowerCase().includes(q)","(c.h || unacc(c.name + ' ' + c.kind + ' ' + c.intro)).includes(q)")
l("who: (nameHit ? who : m).map(tag), ref","...six(nameHit ? who : m), ...(s.tags.length && new Set([...ownN(c), ...who]).size > who.length ? { moreW: 'and ' + (new Set([...ownN(c), ...who]).size - Math.min(6, (nameHit ? who : m).length)) + ' more' } : {}), ref")
l("[['Chinese', 'Japanese'], ['Mexican', 'Indian'], ['Turkish', 'Finnish']]","[['African American', 'Asian American'], ['African American', 'Korean American'], ['Chinese American', 'Vietnamese American'], ['African American', 'Yoruba'], ['Jamaican', 'Akan'], ['Filipino American', 'Mexican']]")
l("ok: (s.f","ok: (!s.tp || c.t === s.tp) && (s.f")
l("who: o.w.map(tag), open","...six(o.w), open")
l("const page = {","const us = n => n + ' American', fav = n => s.tags.length && s.tags.some(t => inTag(t, cur, n) || (CAR(cur, us(n)) && inTag(t, cur, us(n)))) ? 0 : 1;\nconst page = {")
l("...(cur.x || [])].map(([n, v])","...(cur.x || [])].sort((x, y) => fav(x[0]) - fav(y[0])).map(([n, v])")
l("rows: list.filter(c => c !== feat),","rows: list.filter(c => c !== feat).slice(0, s.n), always: true, hasNext: list.length - (feat ? 1 : 0) > s.n, nextRows: () => up({ n: s.n + 40 }), countT: list.length === 1 ? '1 custom or belief' : list.length + ' customs and beliefs', topics: ['All topics', ...DATA.T].map((l, i) => ({ label: l, pick: () => { up({ tp: i ? l : '', n: 40 }); this.toChips(); }, ...chip(i ? s.tp === l : !s.tp) })),")
assert 'base.' not in L.split("const all = base.map")[1], [m for m in re.findall(r'.{30}base\..{20}',L)]
L=L.replace('DRAWS',json.dumps(DR)).replace("'PRE'","'%s'"%P).replace('ISWEB','WIDE')
L=L.replace("const P = 'mw', WEB = WIDE,","const P = 'mw',")
l("if (s.tags.length) who = who.filter","if (!s.tags.length && !q) who = ownN(c); if (s.tags.length) who = who.filter")
l("mine = Object.keys(cur.e);","mine = ownN(cur);")
l("w: Object.keys(c.e).filter(n => mine.includes(n))","w: ownN(c).filter(n => mine.includes(n))")
l("g.who === 'Asian American' ? 'whole community'","/ American$/.test(g.who) ? 'whole community'")
l("s.who === 'Asian American' ? 'Whole community'","/ American$/.test(s.who) ? 'Whole community'")
a=L.index("const tag = n =>"); b=L.index("\n",a); L=L[:a]+"""const LAYB = """+LAYB+""", VB = '0 0 60 40', tag = n => { const c = C.find(x => x.a === n) || { a: n, p: n }, h = n.replace(/ American$/, ''), d = h !== n && n !== 'Asian American' && fi(n) < 0 && fi(h) >= 0; const r = """+LAYN+""".includes(n), hi = false; return { a: c.a, p: c.p, vb: d || r || hi ? '0 0 88 56' : VB, ol: d || r || hi ? 'none' : '1px solid #C7CBD1', flag: '#' + P + (r ? 'r' + fi(n) : hi ? 'd' + fi(n) : d ? 'd' + fi(h) : fi(n) < 0 ? 'blank' : 'f' + fi(n)), ini: d || fi(n) >= 0 ? '' : n.split(/\\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() }; };"""+L[b:]
l("{ flag: '#' + P + 'blank', ini: '' }","{ flag: '#' + P + 'blank', ini: '', vb: VB }")
l(": n.split(/\\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() }; };",": n.split(/\\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase(), prof: () => this.visit('culture', { cul: slug(n) }), profT: c.p + ' profile' }; };")
l("{ flag: '#' + P + 'blank', ini: '', vb: VB }","{ flag: '#' + P + 'blank', ini: '', vb: VB, prof: null, profT: '' }")
K+="""const slug = t => unacc(t).replace(/[^\\p{L}\\p{N}]+/gu, '-');
const LEFT = ['American', 'Spanish', 'Chilean', 'Panamanian', 'Uruguayan', 'South African', 'Sudanese', 'South Sudanese', 'Sahrawi', 'Djiboutian', 'Eritrean', 'Zimbabwean', 'Comorian', 'Equatorial Guinean', 'São Toméan', 'Seychellois', 'Rwandan', 'Cape Verdean', 'Central African', 'Cuban', 'Puerto Rican', 'Bahamian', 'Ewe', 'Balanta', 'Kru', 'Guyanese', 'Curaçaoan', 'Aruban', 'Malagasy', 'Makua', 'Fon', 'Kongo', 'Martinican', 'African American', 'Taiwanese', 'Malaysian', 'Chinese', 'Singaporean', 'Uzbek', 'Jordanian', 'Palestinian', 'Emirati', 'Kuwaiti', 'Bahraini', 'Qatari', 'Omani', 'Timorese', 'Filipino', 'Nepali', 'Turkmen', 'Asian American', 'Turkish'];
"""
L=L.replace("open: go('page', { id: ","open: opn({ id: ").replace("view: go('page', { id: ","view: opn({ id: ")
l("const go = (route, more) =>","const opn = more => () => this.visit('page', more);\nconst go = (route, more) =>")
l("const bad = [a, b].find","""const who1 = C.find(c => slug(c.a) === s.cul) || { a: 'Not in the app yet' }, cn = who1.a, hn = cn.replace(/ American$/, ''), dbl = hn !== cn && cn !== 'Asian American' && fi(cn) < 0 && fi(hn) >= 0, kn = dbl ? hn : DATA.SUBCN.includes(cn) ? 'Chinese' : C.some(c => c.a === cn + ' American') ? cn + ' American' : '';
const FAM = 'Family and community', home = t => (t === 'Latin American and Spanish traditions' && !G['Spanish-speaking cultures'].includes(cn)) || (t === 'Black American traditions' && cn !== 'African American') || (t === 'Asian American life' && (!/ American$/.test(cn) || cn === 'African American')) || (t === 'American life' && !/(^| )American$/.test(cn)) ? FAM : t;
const has = s.route === 'culture' ? all.filter(c => c.e[cn] || (c.x || []).some(x => x[0] === cn)).map(c => { const v = c.e[cn] || c.x.find(x => x[0] === cn)[1]; return { t: home(c.t) || 'Added by people', name: c.name, ref: ico(c.pic), term: [v[0], v[1]].filter(Boolean).join(', '), hasT: !!(v[0] || v[1]), how: v[2], open: opn({ id: c.id }) }; }) : [];
const gs0 = [...DATA.T, FAM, 'Added by people'].map(t => ({ name: t, items: has.filter(x => x.t === t) })).filter(g => g.items.length), ctp = gs0.some(g => g.name === s.ctp) ? s.ctp : '';
const cul = { ...tag(cn), hasNote: dbl || cn === 'Asian American', note: 'Daily life is mostly like any other American’s. Some families also keep older customs, mostly for holidays and big events.', home: '#' + P + (dbl ? 'f' + fi(hn) : fi(cn) < 0 ? 'blank' : 'f' + fi(cn)), avb: (fi(dbl ? hn : cn) < 0 || LEFT.includes(dbl ? hn : cn) ? '0' : '10') + ' 0 40 40', us2: dbl || !!LAYB[cn], usf: '#' + P + 'f' + fi(LAYB[cn] || 'American'), usb: LAYB[cn] === 'Japanese' ? '10 0 40 40' : '0 0 40 40', ush: LAYB[cn] === 'Japanese' ? ', inset 0 0 0 1px #C7CBD1' : '', count: has.length === 1 ? '1 custom or belief' : has.length + ' customs and beliefs', hasKin: !!kn, kin: tag(kn || cn), none: !has.length,
compare: go('compare', { a: cn, b: '', done: false }), hasAnc: cn === 'African American' || cn === 'American' || cn === 'Chinese', ancT: cn === 'American' ? 'See all American cultures' : cn === 'Chinese' ? 'See Chinese regions' : 'See Black American ancestors', anc: go('explore', { tags: [cn === 'American' ? 'American cultures' : cn === 'Chinese' ? 'Chinese cultures' : 'Black American ancestors'], open: '', q: '', f: 'All', tp: '', n: 40, off: {} }), topics: ['All', ...gs0.map(g => g.name)].map((l, i) => ({ label: i ? l + ' ' + gs0[i - 1].items.length : l, pick: () => up({ ctp: i ? l : '' }), ...chip(i ? ctp === l : !ctp) })), groups: ctp ? gs0.filter(g => g.name === ctp) : gs0 };
const top = this.trail[this.trail.length - 1], backT = !top ? 'Explore' : top.route === 'page' ? (all.find(c => c.id === top.id) || { name: 'Back' }).name : top.route === 'culture' ? (C.find(c => slug(c.a) === top.cul) || { a: 'Back' }).a : { compare: 'Compare', add: 'Add yours', mine: 'My suggestions', review: 'Review', sent: 'Add yours' }[top.route] || 'Explore';
const bad = [a, b].find""")
l("isPage: r === 'page',","isPage: r === 'page', isCulture: r === 'culture', cul, back: () => this.back(), backT, hasBack: this.trail.length > 0 || !['explore', 'compare', 'add'].includes(r),")
l("r === 'explore' || r === 'page' ? 0","r === 'explore' || r === 'page' || r === 'culture' ? 0")
l("({ label: t, note:","({ ...(G[t] || FA[t] ? { isC: false } : { ...tag(t), isC: true }), label: t, note:")
l("tags: s.tags.map(t => ({ label: t,","tags: s.tags.map(t => ({ ...tag(t), label: t,")
# landing page after a note, and the notes on My suggestions
l("isSent: r === 'sent',","isSent: r === 'sent', isGot: r === 'got', gotNote: s.gotNote || '', myReps: this.myReports().map(x => ({ note: x.note, when: (x.name === 'Quick fix' ? 'Quick fix' : 'About “' + x.name + '”') + ', ' + new Date(x.at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }), status: x.done ? 'Looked at' : 'In review' })), hasMyReps: this.myReports().length > 0,")
l("isSent: r === 'sent',","isSent: r === 'sent', isDont: r === 'explore' && s.tp === 'Don’t', exT: r === 'explore' && s.tp === 'Don’t' ? 'Don’t' : 'Compare cultures',")
l("nav: [['Explore', 'explore'], ['Compare', 'compare'], ['Add yours', 'add']].map((n, i) => ({ label: n[0], go: go(n[1]),","nav: [['Explore', 'explore'], ['Compare', 'compare'], ['Don’t', 'dont'], ['Add yours', 'add']].map((n, i) => ({ label: n[0], go: n[1] === 'dont' ? () => { this.go('explore', { tp: 'Don’t', tags: [], q: '', n: 40 }); if (PATHS) history.replaceState(null, '', '/dont'); } : n[1] === 'explore' && s.tp === 'Don’t' ? () => this.go('explore', { tp: '' }) : go(n[1]),")
l("const compare = ev => { if (ev && ev.preventDefault) ev.preventDefault(); const msg","const compare = ev => { if (ev && ev.preventDefault) ev.preventDefault(); if (!a.filled || !b.filled) { const ka = a.filled ? a.a : b.a === 'Chinese' ? 'Japanese' : 'Chinese', kb = b.filled ? b.a : ka === 'Japanese' ? 'Chinese' : 'Japanese', xa = a.filled ? a.text : ka, xb = b.filled ? b.text : kb, m = !ka || !kb ? 'We don’t have “' + (a.filled ? a.text : b.text).trim() + '” yet. You can suggest it in Add yours.' : ka === kb ? 'Pick two different cultures.' : !all.some(p => p.e[ka] && p.e[kb]) ? ka + ' and ' + kb + ' don’t share anything in Minwa yet. Try another culture.' : ''; up({ a: xa, b: xb, msg: m, done: !m }); return; } const msg")
l("isSent: r === 'sent',","isSent: r === 'sent', toLanding: () => { if (window.__landing) window.__landing(); },")
l("filters: ['All', 'Customs', 'Beliefs'].map(l => ({ label: l, pick: () => up({ f: l }),","filters: ['All', 'Customs', 'Beliefs'].map(l => ({ label: l, pick: () => { up({ f: l }); this.toChips(); },")
l("isSent: r === 'sent',","isSent: r === 'sent', isAdvertise: r === 'advertise', adReqs: (this.ads || []).slice().sort((x, y) => y.at - x.at).map(q => ({ ...q, hasTel: !!q.tel, hasPages: !!q.pages, when: new Date(q.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), remove: () => this.act(() => this.db.doc('ads/' + q.id).delete()) })), hasAds: !!(this.ads || []).length, adCount: (this.ads || []).length, isAdsent: r === 'adsent', adBiz: s.adBiz || '', adWho: s.adWho || '', adMail: s.adMail || '', adTel: s.adTel || '', adWhat: s.adWhat || '', adPages: s.adPages || '', onAdBiz: type('adBiz', 'adErr'), onAdWho: type('adWho', 'adErr'), onAdMail: type('adMail', 'adErr'), onAdTel: type('adTel', 'adErr'), onAdWhat: type('adWhat', 'adErr'), onAdPages: type('adPages', 'adErr'), adErr: s.adErr || '', hasAdErr: !!s.adErr, adBtn: s.busy ? 'Sending…' : 'Send', sendAd: () => this.sendAd(), adSentTo: s.adSentTo || '',")
S=open('shell.html').read()
from content import P as PGS
def _venn():
    # One full cycle never repeats a culture or a shared custom. Pairs cross groups so every pair shows two different parts of the world.
    lay={'pr','vi','gu','hw','ok'}; od=FLG['order']
    GR={'b':['ba','jm','ng','gh','et','ht'],'a':['ph','vn','kr','cn','jp','in','pk','tw','hm','th','kh','la'],'h':['pr','co','mx','cu','dr','sv','gt','pe']}
    grp={c:g for g,cs in GR.items() for c in cs if c in od and c in DATA['N']}
    sh=lambda a,c: [PGS[k]['name'] for k in PGS if a in PGS[k]['e'] and c in PGS[k]['e']]
    cand=sorted(((len(sh(a,c)),a,c) for a in grp for c in grp if a<c and grp[a]!=grp[c]),reverse=True)
    used=set(); seen=set(); out=[]; order=[('b','a'),('a','h'),('h','b')]*3
    f=lambda x: [P+('r' if x in lay else 'f')+str(od.index(x)),'0 0 88 56' if x in lay else '0 0 60 40',88 if x in lay else 60,56 if x in lay else 40]
    COL={'ba':'#E8303A','ph':'#2F6BFF','jm':'#00B140','pr':'#FF3B3B','vn':'#FF3B30','co':'#FFD21F','pk':'#1FA55B','tw':'#FF4040','cu':'#3D6BFF','et':'#2BB24C','lb':'#FF4B55','kr':'#3D7BFF','mx':'#1F9E5A','in':'#FF9933','cn':'#FF3B30','jp':'#E8303A','ng':'#1FA55B','gh':'#F2B705','ht':'#2F5BFF','dr':'#2F5BFF','sv':'#2F6BFF','gt':'#4AA3FF','pe':'#E8303A','hm':'#C23BFF','th':'#3D5BFF','kh':'#2F4BFF','la':'#E8303A'}
    for g1,g2 in order:
        for n,a,c in cand:
            if n<20 or a in used or c in used or {grp[a],grp[c]}!={g1,g2}: continue
            top=[x for x in sh(a,c) if len(x)<=30 and x not in seen][:3]
            if len(top)<3: continue
            used|={a,c}; seen|=set(top)
            x,y=(a,c) if grp[a]==g1 else (c,a)
            out.append(dict(a=DATA['N'][x][0],b=DATA['N'][y][0],fa=f(x),fb=f(y),ca=COL.get(x,'#8899AA'),cb=COL.get(y,'#AA9988'),n=n,top=top)); break
    return out
S=S.replace('const VENN = /*VENN*/[];','const VENN = '+json.dumps(_venn())+';')
import unicodedata
def _slug(s): s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower(); return re.sub(r'[^a-z0-9]+','-',s).strip('-')
from content import X as XGS
_pages=sorted(set(PGS)|set(XGS)); _cul={}
def _appkey(n): # the app's own culture key: no accents, lowercase, anything else between letters becomes '-'
    t=unicodedata.normalize('NFD',n); t=''.join(ch for ch in t if not 0x300<=ord(ch)<=0x36f).replace('đ','d').lower()
    return re.sub(r'-+','-',''.join(ch if ch.isalnum() else '-' for ch in t))
for _c,_v in DATA['N'].items(): _k=_appkey(_v[0]); _cul.setdefault(_k.strip('-'),_k)
_routes={'explore','compare','add','my-suggestions','review','house-rules','advertise','thanks','dont','api','assets'}
assert not (set(_pages)&set(_cul)) and not (set(_pages)&_routes) and not (set(_cul)&_routes), 'two screens would share one address'
assert len(_cul)==len(DATA['N']), 'two cultures would share one address'
S=S.replace('const PATHS = /*PATHS*/false, ADDR = /*ADDR*/{ pages: [], cul: {} };','const PATHS = '+('true' if PROD else 'false')+', ADDR = '+json.dumps({'pages':_pages,'cul':_cul},ensure_ascii=False)+';')
S=S.replace("  reports() {","  linkParts(page, who, how) { const L = ((DATA.LK || {})[page] || {})[who] || [], out = []; let rest = String(how || ''); for (const [t, id] of L) { const i = rest.toLowerCase().indexOf(String(t).toLowerCase()); if (i < 0) continue; if (i) out.push({ t: rest.slice(0, i), plain: true, lk: false }); const pg = DATA.P.find(p => p[0] === id); out.push({ t: rest.slice(i, i + t.length), plain: false, lk: true, tip: pg ? 'See: ' + pg[3] : '', go: () => this.go('page', { id }) }); rest = rest.slice(i + t.length); } if (rest) out.push({ t: rest, plain: true, lk: false }); return out; }\n  reports() {",1)
def z(o,n):
    global S
    assert S.count(o)==1,(S.count(o),o[:60]); S=S.replace(o,n)
z("if (h.startsWith('page-'))","if (h.startsWith('culture-')) { try { return { route: 'culture', cul: decodeURIComponent(h.slice(8)) }; } catch (e) { return { route: 'explore' }; } } if (h.startsWith('page-'))")
z("id: 'dead', tp: '',","id: 'dead', cul: '', ctp: '', tp: '',")
z("this.docs = {}; this.ok = [];","this.trail = []; this.docs = {}; this.ok = [];")
z("  hash() { const t = tidy(loc()); if (this.state.route === t.route && (!t.id || t.id === this.state.id)) return;","""  mark() { const s = this.state, e = {}; for (const k of ['route', 'id', 'pair', 'cul', 'ctp', 'tags', 'off', 'open', 'q', 'tp', 'f', 'n', 'a', 'b', 'done', 'tab']) e[k] = s[k]; e.y = innerWidth >= 820 ? scrollY : this.box ? this.box.scrollTop : 0; this.trail.push(e); if (this.trail.length > 60) this.trail.shift(); }
  visit(route, more) { this.go(route, { ...(route === 'culture' ? { ctp: '' } : {}), ...more }); }
  put(e) { const { y, route, ...rest } = e; this.hop = true; this.go(route, rest); setTimeout(() => { if (this.box) this.box.scrollTop = y; scrollTo(0, y); }); }
  back() { const e = this.trail.pop(); if (e) this.put(e); else this.go('explore', { tags: [], q: '' }); if (!e) this.trail = []; }
  hash() { const t = tidy(loc()); if (this.state.route === t.route && (!t.id || t.id === this.state.id) && (!t.cul || t.cul === this.state.cul)) return; for (let i = this.trail.length - 1; i >= 0; i--) { const e = this.trail[i]; if (e.route === t.route && (!t.id || t.id === e.id) && (!t.cul || t.cul === e.cul)) { this.trail.length = i; return this.put(e); } }""")
z("    this.land = true; this.setState({ route,","    const was = this.state, m = more || {}; if (!this.hop && (route !== was.route || (route === 'page' && m.id !== was.id) || (route === 'culture' && m.cul !== was.cul))) this.mark(); this.hop = false; this.land = true; this.setState({ route,")
z("route === 'page' ? 'page-' + this.state.id :","route === 'page' ? 'page-' + this.state.id : route === 'culture' ? 'culture-' + encodeURIComponent(this.state.cul) :")
l("up(msg ? { msg, done: false } : { done: true, msg: '' });","if (msg) return up({ msg, done: false }); if (!s.done) this.mark(); up({ done: true, msg: '' }); if (this.box) this.box.scrollTop = 0;")
l("pick: () => { up({ a: x[0], b: x[1], msg: '', done: true });","pick: () => { this.mark(); up({ a: x[0], b: x[1], msg: '', done: true }); scrollTo(0, 0);")
l("const find = x => C.find(c => [c.a.toLowerCase(), ...c.k].includes(clean(x)));","const find = x => { const w = clean(x), q = unacc(w); return C.find(c => unacc(c.a) === q || unacc(c.pl || c.p) === q) || (m => m.length === 1 ? m[0] : undefined)(C.filter(c => c.k.includes(w))); };")
l("pick: () => up({ [k]: x.a, msg: '' })","pick: () => up({ [k]: x.p, msg: '' })")
l("label: x[0] + ' and ' + x[1]","label: tag(x[0]).p + ' and ' + tag(x[1]).p")
l("compare: go('compare', { a: cn,","compare: go('compare', { a: who1.p || cn,")
l("{ a: 'Not in the app yet' }","{ a: 'Not in the app yet', p: 'Not in the app yet' }")
l("{ ...tag(t), isC: true }), label: t,","{ ...tag(t), isC: true }), label: G[t] || FA[t] ? t : tag(t).p,")
l("({ ...tag(t), label: t,","({ ...tag(t), label: G[t] || FA[t] ? t : tag(t).p,")
l("aria: 'Remove filter: ' + t,","aria: 'Remove filter: ' + (G[t] || FA[t] ? t : tag(t).p),")
l("({ ...tag(c.a), label: c.a,","({ ...tag(c.a), label: c.p,")
l("up({ a: x[0], b: x[1], msg: '', done: true })","up({ a: tag(x[0]).p, b: tag(x[1]).p, msg: '', done: true })")
l("' already has ' + g.who +","' already has ' + tag(g.who).p +")
l("x.k.some(n => n.startsWith(w))) && (!other || (x.a !== other && all.some(p => p.e[x.a] && p.e[other])))).slice(0, 3);","x.k.some(n => n.startsWith(w))) && (!other || (x.a !== other && all.some(p => p.e[x.a] && p.e[other])))).slice(0, 6);")
# a different featured custom each visit
l("const feat = !q && s.f !== 'Customs' ? list.find(c => c.id === 'dead') : null;","""const turn = this.deal(), feat = q ? null : list.filter(c => turn.has(c.id)).sort((x, y) => turn.get(x.id) - turn.get(y.id))[0] || null; this.shown = feat ? feat.id : '';
if (feat) feat.sub = (feat.intro.match(/^.*?[.!?](?=\\s|$)/) || [feat.intro])[0];""")
l("feat || { name: '', ","feat || { name: '', sub: '', ")
K+="""const RECENT = 'minwa-featured', recent = () => { try { const x = JSON.parse(localStorage.getItem(RECENT)); return Array.isArray(x) ? x : []; } catch (e) { return []; } };
"""
z("  mark() {","""  deal() { if (!this.turns) { const ids = base.filter(c => c.intro && ownN(c).length > 7).map(c => c.id), old = recent(); for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } ids.sort((x, y) => old.indexOf(x) - old.indexOf(y)); this.turns = new Map(ids.map((x, i) => [x, i])); this.last = ids.length; } return this.turns; }
  saw() { if (!this.shown) return; try { localStorage.setItem(RECENT, JSON.stringify([...recent().filter(x => x !== this.shown), this.shown].slice(-60))); } catch (e) {} }
  mark() {""")
z("this.hop = false; this.land = true;","if (route === 'explore' && !this.hop && this.shown) { this.deal().set(this.shown, this.last++); this.shown = ''; } this.hop = false; this.land = true;")
z("if (this.land) {","if (this.state.route === 'explore') this.saw(); if (this.land) {")
K=K.replace("for (const c in DATA.N) { const [a, p, k] = DATA.N[c],","const CODE = {};\nfor (const c in DATA.N) { const [a, p, k] = DATA.N[c],",1)
a=K.index("ks = [p.toLowerCase()"); K=K[:a]+"cd = CODE[DATA.N[c][0]] = DATA.CODE[c], ks = [cd.toLowerCase(), p.toLowerCase()"+K[a+len("ks = [p.toLowerCase()"):]
l("return { a: c.a, p: c.p, vb:","return { a: c.a, p: c.p, c: CODE[c.a] || c.p, code: CODE[c.a] || '', vb:")
l("ini: '', vb: VB, prof: null, profT: '' }","ini: '', vb: VB, prof: null, profT: '', c: '' }")
l("count: has.length === 1","hasC: !!CODE[cn], count: has.length === 1")
# "What else they share" only makes sense for two cultures: it shows when a custom is opened from a comparison
a=L.index("const more = all.filter("); e=L.index("\n",a)
L=L[:a]+"""const two = s.pair && cur.e[s.pair[0]] && cur.e[s.pair[1]] ? s.pair : null;
const both = two ? all.filter(c => c.id !== cur.id && c.e[two[0]] && c.e[two[1]]).sort((x, y) => (y.t === cur.t) - (x.t === cur.t) || ownN(x).length - ownN(y).length) : [];
const moreT = two ? 'What else ' + tag(two[0]).p + ' and ' + tag(two[1]).p + ' cultures share' : '', moreN = 'See all ' + (both.length + 1), moreAll = two ? go('compare', { a: tag(two[0]).p, b: tag(two[1]).p, done: true, msg: '' }) : null;
const more = both.slice(0, 5).map(c => ({ name: c.name, ref: ico(c.pic), top: c.t || '', open: opn({ id: c.id, pair: two }) }));"""+L[e:]
l("page, more, hasMore: more.length > 0,","page, more, moreT, moreN, moreAll, hasMore: more.length > 0,")
l("a, b, compare, done, entry: !done,","duo, hasDuo: duo.length > 0, duoT: 'Comparing ' + duo.map(x => x.p).join(' and '), a, b, compare, done, entry: !done,")
l("nv = r === 'explore' || r === 'page' || r === 'culture' ? 0 : r === 'compare' ? 1 : r === 'review' ? 3 : 2","nv = r === 'explore' && s.tp === 'Don’t' ? 2 : r === 'page' && s.pair ? 1 : r === 'explore' || r === 'page' || r === 'culture' || r === 'advertise' || r === 'adsent' ? 0 : r === 'compare' ? 1 : r === 'review' ? 9 : 3")
l("const shared = all.filter(","const duo = (s.route === 'page' && two ? two : s.route === 'compare' && done ? [a.a, b.a] : []).map(tag);\nconst shared = all.filter(")
l("bt: c.e[b.a][2], open: opn({ id: c.id })","bt: c.e[b.a][2], open: opn({ id: c.id, pair: [a.a, b.a] })")
l("const us = n => n + ' American', fav = n => s.tags.length","const us = n => n + ' American', fav = n => s.pair ? (s.pair.includes(n) ? 0 : 1) : s.tags.length")
l(".map(n => [n, cur.e[n]]), ...(cur.x || [])]",".map(n => [n, cur.e[n]]), ...(s.pair || []).filter(n => cur.e[n] && !mine.includes(n)).map(n => [n, cur.e[n]]), ...(cur.x || [])]")
z("repOpen: false, ...(more || {}) });","repOpen: false, fixOpen: false, pair: null, ...(more || {}) });")
# after a note is sent, show the landing page
z("this.setState({ busy: false, repOpen: false, fixOpen: false, repFor: page.id, rep: '' }); }","this.setState({ busy: false, repOpen: false, fixOpen: false, repFor: page.id, rep: '' }); this.go('got', { gotNote: note }); }")
z("  reports() {","  myReports() { const d = this.docs[this.me]; return Object.entries((d && d.reports) || {}).filter(([, x]) => x && typeof x === 'object').map(([id, x]) => ({ id, name: str(x.name, 80), note: str(x.note, 400), at: +x.at || 0, done: !!x.done })).sort((x, y) => y.at - x.at); }\n  reports() {")
if PROD:
    l("sendT: s.busy ? 'Sending…' : 'Send it for review'","sendT: s.busy ? 'Sending…' : this.me ? 'Send it for review' : 'Sign in with Google and send', signedOut: !this.me, signedIn: !!this.me, signedAs: 'Signed in as ' + (this.email || 'you') + '.', signIn: () => this.signIn(), signOut: () => this.signOut()")
    a=S.index("  async connect() {"); b=S.index("\n}\nconst plan2",a)
    S=S[:a]+"""  async signIn() {
    this.setState({ note: '', err: '', repErr: '' });
    try { await (await BACKEND).signIn(); return true; }
    catch (e) { const c = (e && e.code) || ''; const m = /popup-closed|cancelled-popup/.test(c) ? 'You closed the sign-in window. Try again when you’re ready.' : /popup-blocked/.test(c) ? 'Your browser blocked the sign-in window. Allow pop-ups for this site, then try again.' : 'Sign-in didn’t work. Check your connection and try again.'; this.setState({ note: m, err: m, repErr: m }); return false; }
  }
  async signOut() { try { await (await BACKEND).signOut(); this.go('explore'); } catch (e) { this.setState({ note: 'That didn’t work. Try again.' }); } }
  async connect() {
    let api; try { api = await BACKEND; } catch (e) { return this.setState({ note: NOTE }); }
    const db = this.db = api.db; let stop = [];
    const bad = () => this.setState({ note: NOTE });
    db.collection('approved').onSnapshot(sn => { this.ok = sn.docs.map(d => { const g = d.data(); return { ...clean1(d.id, g), link: str(g.link, 60) || 'new', okAt: +g.okAt || 0 }; }); this.draw(); }, bad);
    api.onUser(u => {
      stop.forEach(f => f()); stop = []; this.docs = {}; this.me = u ? u.uid : null; this.email = u ? u.email : ''; this.admin = !!(u && u.admin);
      if (this.admin) stop.push(db.collection('sug').onSnapshot(sn => { this.docs = {}; sn.docs.forEach(d => { this.docs[d.id] = d.data(); }); this.draw(); }, bad));
      else if (u) stop.push(db.doc('sug/' + u.uid).onSnapshot(d => { this.docs = d.exists ? { [u.uid]: d.data() } : {}; this.draw(); }, bad));
      this.draw();
    });
  }"""+S[b:]
    z("  async submit(g) {\n","  async submit(g) {\n    if (!this.me) return this.later({ t: 'sug', g, redo: this.state.redo || '' });\n")
    z("if (this.state.busy) return; this.setState({ busy: true });","if (this.state.busy) return; if (!this.me) return this.later({ t: 'rep', page: { id: page.id, name: page.name }, note }); this.setState({ busy: true });")
    z("  async signIn() {","  later(p) { try { localStorage.setItem('minwa-pending', JSON.stringify({ ...p, at: Date.now() })); } catch (e) {} this.setState({ busy: true, err: '', repErr: '', note: '' }); addEventListener('pageshow', e => { if (e.persisted) { this.setState({ busy: false }); this.restore(); } }, { once: true }); this.signIn().then(() => this.setState({ busy: false })); }\n  restore() { let p = null; try { p = JSON.parse(localStorage.getItem('minwa-pending')); localStorage.removeItem('minwa-pending'); } catch (e) {} if (!p || !(Date.now() - p.at < 3600000)) return; const m = 'You didn’t finish signing in, so this hasn’t been sent yet. Your words are still here.'; if (p.t === 'sug' && p.g) { const g = p.g; this.go('add', { kind: g.kind === 'Belief' ? 'Belief' : 'Custom', pic: str(g.pic, 20) || 'candle', name: str(g.name, 80), how: str(g.how, 400), who: str(g.who, 40), scope: g.scope === 'part' ? 'part' : 'all', part: str(g.part, 60), src: str(g.src, 200), redo: str(p.redo, 40) }); this.setState({ err: m }); } else if (p.t === 'rep' && p.page) { const id = str(p.page.id, 60); if (id === 'add') { this.go('add'); this.setState({ fixOpen: true, rep: str(p.note, 400), repErr: m }); } else { this.go('page', { id }); this.setState({ repOpen: true, rep: str(p.note, 400), repErr: m }); } } }\n  resume() { if (history.replaceState && /[?&]in=1/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash); let p = null; try { p = JSON.parse(localStorage.getItem('minwa-pending')); localStorage.removeItem('minwa-pending'); } catch (e) {} if (!p || !(Date.now() - p.at < 3600000)) return; if (p.t === 'sug' && p.g) { this.setState({ redo: str(p.redo, 40) }); this.submit(p.g); } else if (p.t === 'rep' && p.page) { this.setState({ rep: str(p.note, 400) }); this.report(p.page); } }\n  async signIn() {")
    z("      this.draw();\n    });\n  }","      this.draw(); setTimeout(() => u ? this.resume() : this.restore(), 0);\n    });\n  }")
    a=S.index("  why(e) {"); b=S.index("\n",a); S=S[:a]+"  why(e) { return !this.db || !this.me ? 'You need to sign in to send this.' : 'It didn’t send. Check your connection and try again.'; }"+S[b:]
    z("await this.mineRef().delete(); this.setState({ wipe: false });","await this.mineRef().delete(); this.setState({ wipe: false }); await (await BACKEND).forget();")
    S=S.replace(" window.claude?.hot?.snapshot?.(() => ({ ...this.state, busy: false }));","")
    a=S.index("const hot = window.claude?.hot;"); b=S.index("\n}\n</script>",a); S=S[:a]+"boot(null);"+S[b:]
    S=re.sub(r'<meta name="claude:search"[^>]*>\n','',S)
OUT='index.prod.html' if PROD else 'index.html'
html=S.replace('/*LOGIC*/',K.replace('DRAWS','')+L.strip()).replace('<!--SYM-->',SY).replace('<!--T0-->',T[0]).replace('<!--T1-->',T[1])
# the Happy bowl logo, beside the name
def bowl(z): return '<svg aria-hidden="true" width="%d" height="%d" viewBox="5 14 86 77" style="display: block; flex-shrink: 0">'%(round(z*86/77),z)+BOWL+'</svg>'
BOWL='''<path d="M18 32a11 11 0 0 1 22 0M56 32a11 11 0 0 1 22 0" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"></path><path d="M8 46h80c0 20-11 32-26 35v7H34v-7C19 78 8 66 8 46z" fill="currentColor"></path>'''
o="letter-spacing: -0.4px\">Minwa</div>"; assert html.count(o)==2; html=html.replace(o,"letter-spacing: -0.4px; display: flex; align-items: center; gap: 8px\">"+bowl(22)+"Minwa</div>")
o="letter-spacing: -0.5px; cursor: pointer\">Minwa</button>"; assert html.count(o)==1; html=html.replace(o,"letter-spacing: -0.5px; cursor: pointer; display: flex; align-items: center; gap: 10px\">"+bowl(27)+"Minwa</button>")
open(OUT,'w').write(html); print(len(html), 'Sign' in html, re.findall(r"s\.signed|signNext|patch\(g",html))
