// Isolated real-browser smoke test. No requests to any external hostname.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const root = path.resolve(__dirname, '../docs');
const prefix = '/tetsugaku-collection/';
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.xml':'application/xml; charset=utf-8'};
const server = http.createServer((req,res)=>{
  const u = new URL(req.url, 'http://127.0.0.1');
  if(!u.pathname.startsWith(prefix)) { res.writeHead(404); return res.end(); }
  const rel = decodeURIComponent(u.pathname.slice(prefix.length)) || 'index.html';
  const f = path.resolve(root,rel);
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()) { res.writeHead(404); return res.end(); }
  res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});
  fs.createReadStream(f).pipe(res);
});
(async()=>{
  let browser;
  try {
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const origin = 'http://127.0.0.1:'+server.address().port;
    browser=await chromium.launch({headless:true});
    for(const viewport of [{width:1280,height:900},{width:390,height:844}]){
      const external=[], failures=[], errors=[];
      const context=await browser.newContext({viewport,serviceWorkers:'block',reducedMotion:'reduce'});
      await context.route('**/*',route=>{
        const url=route.request().url();
        if(new URL(url).origin===origin) return route.continue();
        external.push(url); return route.abort();
      });
      const page=await context.newPage();
      page.on('pageerror',e=>errors.push(String(e)));
      page.on('response',r=>{if(r.status()>=400 && r.url().startsWith(origin))failures.push(r.url())});
      await page.goto(origin+prefix,{waitUntil:'load'});
      await page.locator('#storytitle').waitFor();
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://djnaoyaman.github.io/tetsugaku-collection/');
      assert.equal(await page.locator('#lead').count(),1);
      assert.ok(await page.locator('#collection').innerText());
      if (process.env.LEVEL === '4') {
        // The site is a single page. An intact index.html can still hide lost works.
        const routes = await page.evaluate(() => Object.keys(ironRoutes));
        const rendered = await page.locator('#collection [data-art-id]').evaluateAll(
          cards => cards.map(card => card.dataset.artId)
        );
        assert.ok(routes.length > 0, 'empty collection');
        assert.deepEqual(rendered.sort(), routes.sort(), 'one gallery card for every route');
        console.log(viewport.width+'px: '+routes.length+' public gallery entries rendered');
      }
      assert.ok(await page.locator('#foodtitle').innerText());
      assert.ok(await page.locator('#quiztitle').innerText());
      await page.locator('#level').click();
      await page.locator('#levels[open] [data-mode="0"]').click();
      assert.equal(await page.evaluate(()=>localStorage.getItem('tetsugaku-edition')),'0');
      await page.locator('[data-step="1"]').click();
      assert.equal(await page.locator('[data-step="1"]').getAttribute('aria-pressed'),'true');
      await page.locator('[data-main]').first().click();
      await page.locator('[data-opt]').first().click();
      await page.locator('#feedback h3').waitFor();
      await page.reload({waitUntil:'load'});
      await page.locator('#storytitle').waitFor();
      assert.equal(await page.evaluate(()=>localStorage.getItem('tetsugaku-edition')),'0');
      const xml=await context.request.get(origin+prefix+'sitemap.xml');
      assert.equal(xml.status(),200);
      assert.ok((await xml.text()).includes('<loc>https://djnaoyaman.github.io/tetsugaku-collection/</loc>'));
      assert.deepEqual(external,[],'external calls blocked');
      assert.deepEqual(failures,[],'local asset responses');
      assert.deepEqual(errors,[],'page errors');
      await context.close();
      console.log(viewport.width+'px: content, reading preference, story, food and quiz; external requests 0');
    }
  } finally { if(browser)await browser.close(); server.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
