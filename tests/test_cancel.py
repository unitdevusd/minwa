import asyncio, re
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':390,'height':844}); await c.add_cookies([{'name':'slow','value':'1','url':'http://127.0.0.1:8790'}]); pg=await c.new_page()
    await pg.goto('http://localhost:8787/#add'); await pg.wait_for_timeout(500)
    await pg.get_by_role('button',name='Let us know').click(); await pg.get_by_label('What needs changing?').fill('Half-way note')
    await pg.get_by_role('button',name='Send',exact=True).click(); await pg.wait_for_timeout(1500)
    print('went to sign-in in the same tab:', '8790' in pg.url, len(c.pages)==1)
    await pg.go_back(); await pg.wait_for_timeout(1500); t=await pg.inner_text('#app')
    print('cancel:', 'didn’t finish signing in' in t and await pg.get_by_label('What needs changing?').input_value()=='Half-way note')
    # the server can be down: pages still work
    await c.route('**/api/**',lambda r:r.abort()); await pg.goto('http://localhost:8787/#x'); await pg.reload(); await pg.wait_for_timeout(500); print('works without the server:',bool(re.search(r'\d+ customs', await pg.inner_text('#app'))))
    await b.close()
asyncio.run(main())
