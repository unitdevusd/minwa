import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(); await c.add_cookies([{'name':'slow','value':'1','url':'http://127.0.0.1:8790'}]); pg=await c.new_page()
    await pg.goto('http://localhost:8787/#my-suggestions'); await pg.wait_for_timeout(500)
    async with pg.expect_popup() as w: await pg.get_by_role('button',name='Sign in with Google').click()
    w=await w.value; await w.wait_for_timeout(2000); await w.close(); await pg.bring_to_front(); await pg.wait_for_timeout(6000)
    print('cancel:','You closed the sign-in window' in await pg.inner_text('#app'))
    # the server can be down: pages still work
    await c.route('**/api/**',lambda r:r.abort()); await pg.goto('http://localhost:8787/#x'); await pg.reload(); await pg.wait_for_timeout(500); print('works without the server:','284 customs' in await pg.inner_text('#app'))
    await b.close()
asyncio.run(main())
