# Walks through the business, admin and coffee pages in a real browser.
import asyncio,re,os
from playwright.async_api import async_playwright
H='http://localhost:8787'; SHOTS='/tmp/money-shots'; os.makedirs(SHOTS,exist_ok=True)
PNG=bytes.fromhex('89504e470d0a1a0a0000000d494844520000000200000002080200000001f338dd0000000c4944415408d763f8cf00000301010018dd8db00000000049454e44ae426082')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    async def who(me,w=390,h=844):
      c=await b.new_context(viewport={'width':w,'height':h}); await c.add_cookies([{'name':'who','value':me,'url':'http://127.0.0.1:8790'}]); pg=await c.new_page()
      pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:m.type=='error' and 'TUNNEL' not in m.text and errs.append(m.text[:200]))
      await pg.route('https://checkout.stripe.com/**',lambda r:r.fulfill(body='<h1>Stripe checkout</h1>',content_type='text/html')); return pg
    # a business signs up and sends its ad
    m=await who('cat'); await m.goto(H+'/business'); await m.wait_for_selector('text=Get started'); await m.screenshot(path=SHOTS+'/1-landing.png')
    await m.click('text=Get started'); await m.wait_for_selector('text=Your business'); await m.wait_for_timeout(300)
    await m.fill('[data-k=name]','Mesob Kitchen'); await m.fill('[data-k=culture]','Ethiopian'); await m.fill('[data-k=area]','Fremont · Stockton'); await m.fill('[data-k=link]','https://mesob.example')
    await m.click('text=Next'); assert await m.is_visible('text=Add a photo of your food'), 'photo needed'
    from PIL import Image; Image.new('RGB',(900,700),(201,150,80)).save('/tmp/p.png'); await m.set_input_files('#file','/tmp/p.png'); await m.wait_for_selector('#ph img'); await m.screenshot(path=SHOTS+'/2-business.png')
    await m.click('text=Next'); await m.wait_for_selector('text=Your offer'); await m.fill('[data-k=offer]','A free sambusa with any platter.'); await m.fill('[data-k=code]','MINWA')
    await m.screenshot(path=SHOTS+'/3-ad.png'); await m.click('text=Next'); await m.wait_for_selector('text=Where it shows')
    await m.check('[data-p=billfight]'); await m.screenshot(path=SHOTS+'/4-pages.png'); await m.click('text=Next'); await m.wait_for_selector('text=Budget and payment')
    await m.click('[data-d="2000"]'); await m.screenshot(path=SHOTS+'/5-budget.png')
    await m.click('text=Send for review'); await m.wait_for_selector('text=Your ad is in review'); await m.screenshot(path=SHOTS+'/6-review.png')
    await m.click('button#card'); await m.wait_for_url(re.compile('checkout.stripe.com')); print('card goes to Stripe')
    await m.goto(H+'/business'); await m.wait_for_selector('text=Taps each day'); await m.screenshot(path=SHOTS+'/7-stats.png')
    # the admin approves it, free, on a computer
    a=await who('boss',1280,860); await a.goto(H+'/admin'); await a.click('text=Sign in with Google'); await a.wait_for_selector('text=Overview'); await a.screenshot(path=SHOTS+'/8-admin.png')
    await a.click('button[data-open]'); await a.wait_for_selector('text=Decide'); await a.check('#free'); await a.screenshot(path=SHOTS+'/9-admin-ad.png'); await a.click('button:has-text("Approve")'); await a.wait_for_timeout(500)
    await a.click('.side button[data-t=ads]'); await a.wait_for_selector('text=Mesob Kitchen'); await a.screenshot(path=SHOTS+'/10-admin-ads.png')
    # a visitor sees it on the page it picked, and taps it
    v=await who('u9'); await v.goto(H+'/billfight'); await v.wait_for_selector('text=Mesob Kitchen',timeout=8000); el=v.locator('a:has-text("Mesob Kitchen")')
    await el.scroll_into_view_if_needed(); await v.screenshot(path=SHOTS+'/11-live-ad.png'); href=await el.get_attribute('href'); assert href.startswith('/api/tap/') and 'p=billfight' in href, href
    # the coffee card leads to the coffee page, and on to Stripe
    await v.goto(H+'/woodknock'); btn=v.get_by_role('button',name='Buy us a coffee').first; await btn.scroll_into_view_if_needed(); await btn.click(); await v.wait_for_url(re.compile('/give\\?back=woodknock'))
    await v.click('text=$9'); assert (await v.inner_text('#go'))=='Give $9'; await v.screenshot(path=SHOTS+'/12-give.png'); await v.click('#go'); await v.wait_for_url(re.compile('checkout.stripe.com')); print('coffee goes to Stripe')
    m2=await who('cat'); await m2.goto(H+'/business'); await m2.click('text=I already have an ad'); await m2.wait_for_selector('text=Live on 1 page'); print('business sees live')
    print('page errors',errs)
    await b.close()
asyncio.run(main())
