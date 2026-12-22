import playwright.async_api as _pa  # tests start on Explore, so the landing page stays out of the way (test_landing checks it)
_onc=_pa.Browser.new_context
async def _nc(self,*a,**k):
    c=await _onc(self,*a,**k); await c.add_init_script("if(!location.hash&&location.protocol!=='about:'&&(location.protocol==='file:'||location.pathname==='/'))history.replaceState(null,'',location.pathname+location.search+'#explore')"); return c
_pa.Browser.new_context=_nc
async def _np(self,*a,**k):
    c=await _nc(self,*a,**k); return await c.new_page()
_pa.Browser.new_page=_np
import asyncio,json,sys,re
SEND=re.compile('Send it for review|Sign in with Google and send')
from playwright.async_api import async_playwright

import sqlite3,glob
def dump():
    f=[x for x in glob.glob('.wrangler/state/v3/d1/**/*.sqlite',recursive=True) if 'metadata' not in x][0]; c=sqlite3.connect(f)
    ids=dict(c.execute('select uid,google from users')); d={'approved/'+i:json.loads(b) for i,b in c.execute('select id,body from approved')}
    d.update({'sug/'+ids[i][2:]:json.loads(b) for i,b in c.execute('select uid,body from sug')}); return json.dumps(d)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    async def person(me,adm,w,h):
      c=await b.new_context(viewport={'width':w,'height':h}); await c.add_cookies([{'name':'who','value':me,'url':'http://127.0.0.1:8790'}]); pg=await c.new_page()
      pg.on('pageerror',lambda e:print('PAGEERROR',me,e)); pg.on('console',lambda m:m.type=='error' and 'TUNNEL' not in m.text and print('CONSOLE',me,m.text[:200]))
      await pg.goto('http://localhost:8787/'); await pg.wait_for_timeout(400); return pg
    u=await person('u1',False,390,844); txt=lambda pg:pg.inner_text('#app')
    B=lambda pg,n,**k:pg.get_by_role('button',name=n,**k)
    assert 'Minwa' in await txt(u)
    await u.screenshot(path='s1.png')
    s=u.get_by_label('Search customs, beliefs or cultures'); await s.click(); await u.keyboard.type('asia',delay=30); assert await s.input_value()=='asia'
    await B(u,'Asian cultures').first.click(); await u.wait_for_timeout(100); await u.get_by_role('checkbox',name='Turkish').click(); t=await txt(u); print('filter ok', t.count('Turkish')); await u.screenshot(path='s2.png')
    await B(u,'Done',exact=True).click(); await u.goto('http://localhost:8787/#review'); await u.reload(); await u.wait_for_timeout(300); assert 'Review suggestions' not in await txt(u)
    await B(u,'Compare',exact=True).last.click(); await u.get_by_label('First culture').click(); await u.keyboard.type('chinese',delay=30); await u.get_by_label('Second culture').click(); await u.keyboard.type('korea',delay=30); print('typed',await u.get_by_label('First culture').input_value(),await u.get_by_label('Second culture').input_value()); await u.keyboard.press('Enter'); await u.wait_for_timeout(100); assert 'Chinese and Korean' in await txt(u)
    await u.go_back(); await u.wait_for_timeout(100); print('back ->',await u.evaluate('location.hash'))
    async def add(name,how,who,part=None):
      await B(u,'Add yours').last.click(); await u.get_by_label('What is it?').fill(name); await u.get_by_label('What happens, and why?').fill(how); await u.get_by_label('Who does it?',exact=True).click(); await u.keyboard.type(who,delay=20)
      await B(u,'A tribe or region' if part else 'Whole country').click()
      if part: await u.get_by_label('Which tribe or region?').fill(part)
      await B(u,SEND).click(); await u.wait_for_timeout(2500); t=await txt(u); assert 'We got it' in t and 'In review' in t and name in t,t
    await B(u,'Add yours').last.click(); await B(u,SEND).click(); await u.wait_for_timeout(80); assert 'Say what it is first' in await txt(u)
    await add('No whistling <b>at night</b>','Whistling calls snakes.','Korean'); await u.screenshot(path='s3.png')
    await add('Lucky money in red envelopes','Children receive new year money.','Vietnamese'); await add('Kimchi day','Neighbors make kimchi together.','Korean','Jeju Island')
    await B(u,'Explore').last.click(); await u.get_by_text('A guest never leaves hungry').first.click(); await B(u,'Report a problem').click(); await u.get_by_label('What’s wrong?').fill('Wrong info'); await B(u,'Send report').click(); await u.wait_for_timeout(800); t=await txt(u); assert 'We got it' in t and 'Wrong info' in t,t
    await B(u,'Add yours').last.click(); await B(u,'Let us know').click(); await u.get_by_label('What needs changing?').fill('Not true here'); await B(u,'Send',exact=True).click(); await u.wait_for_timeout(800); t=await txt(u); assert 'We got it' in t and 'Not true here' in t,t; await u.screenshot(path='/tmp/got.png')
    await B(u,'See what I’ve sent').click(); await u.wait_for_timeout(300); t=await txt(u); assert 'Notes you sent' in t and 'Not true here' in t and 'Wrong info' in t and 'In review' in t,t; print('my notes ok')
    a=await person('boss',True,1280,900); assert 'Review' not in await txt(a); await a.evaluate("location.hash='my-suggestions'"); await a.wait_for_timeout(200); await B(a,'Sign in with Google').click(); await a.wait_for_timeout(2500); assert 'Review' in await txt(a); await B(a,'Review',exact=True).click(); await a.wait_for_timeout(500); await a.screenshot(path='s4.png',full_page=True); t=await txt(a); assert 'Wrong info' in t and 'Not true here' in t and 'Quick fix' in t and '<b>' in t and 'Waiting 3' in t,t
    await B(a,'Mark as done').first.click(); await a.wait_for_timeout(500); await B(a,'Mark as done').first.click(); await a.wait_for_timeout(500); assert 'Wrong info' not in await txt(a) and 'Not true here' not in await txt(a)
    for k in range(2): await B(a,'Approve',exact=True).first.click(); await a.wait_for_timeout(500)
    await B(a,'Decline',exact=True).first.click(); await a.wait_for_timeout(100); await B(a,'confirm it').click(); await a.wait_for_timeout(500); t=await txt(a); print([l for l in t.split('\n') if 'ed ' in l or 'Waiting' in l][:4])
    await B(a,'Approved 2').click(); await a.wait_for_timeout(100); await a.screenshot(path='s5.png')
    await u.reload(); await u.wait_for_timeout(400); await u.evaluate("location.hash='my-suggestions'"); await u.wait_for_timeout(500); t=await txt(u); print(t.replace('\n',' | ')); await u.screenshot(path='s6.png',full_page=True)
    assert 'uid' not in json.dumps({k:v for k,v in json.loads(dump()).items() if k.startswith('approved')})
    await B(u,'Edit and send again').click(); await B(u,SEND).click(); await u.wait_for_timeout(1500); d=json.loads(dump()); print('items',[(i['name'],i['st']) for i in d['sug/u1']['items'].values()])
    await u.evaluate("location.hash='my-suggestions'"); await u.wait_for_timeout(100); await B(u,'Delete everything').click(); await B(u,'Delete them').click(); await u.wait_for_timeout(1500); assert 'sug/u1' not in json.loads(dump()); print('after wipe',[k for k in json.loads(dump())])
    await a.reload(); await a.wait_for_timeout(400); await B(a,'Review',exact=True).click(); await B(a,'Approved 2').click(); await a.wait_for_timeout(100); await a.get_by_role('button',name='Undo').first.click() if await a.get_by_role('button',name='Undo').count() else print('no undo btn',(await txt(a))[-300:]); await a.wait_for_timeout(300); print('undo',[k for k in json.loads(dump())])
    await a.evaluate("location.hash='explore'"); await a.wait_for_timeout(500); await a.screenshot(path='s7.png')
    for w in (320,360,700,820,1000): 
      await a.set_viewport_size({'width':w,'height':800}); await a.wait_for_timeout(120)
      for h in ('explore','compare','add','my-suggestions','review','house-rules','page-dead'):
        await a.evaluate("h=>location.hash=h",h); await a.wait_for_timeout(60); o=await a.evaluate("document.documentElement.scrollWidth-innerWidth"); 
        if o>0: print('OVERFLOW',w,h,o)
    await b.close(); print('DONE')
asyncio.run(main())
