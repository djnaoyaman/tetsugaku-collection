// No real analytics traffic. The official hostname and Google tag are intercepted.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'../docs');
const host = 'https://djnaoyaman.github.io';
const prefix = '/tetsugaku-collection/';
const site = host + prefix;
const key = 'mina:consent:tetsugaku_collection:v1';
const tagurl = 'https://www.googletagmanager.com/gtm.js?id=GTM-5C8NB8QH';
const fields = {site_id:'tetsugaku_collection',site_category:'science',content_group:'site',content_id:'index',page_location:site,page_title:'MINA',page_referrer:'',send_to:'G-H8FLV1B8H1'};
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.xml':'application/xml; charset=utf-8'};
const fake = `window.__testTag=true;window.__frameProbe={url:location.href, title:document.title, ref:document.referrer, base:document.baseURI,parent:false,storage:false,serviceWorker:'unexpected'};
try{void parent.document.title;window.__frameProbe.parent=true}catch{}
try{void localStorage.length;window.__frameProbe.storage=true}catch{}
try{void navigator.serviceWorker}catch(e){window.__frameProbe.serviceWorker=e.name}`;
const fixtureImages = process.env.MINA_LOCAL_FIXTURE_IMAGES === '1'; // local text-only bundle, never used in CI
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jS9kAAAAASUVORK5CYII=','base64');
async function scenario(browser,opts,fn) {
  const tags=[], unknown=[], errors=[], workers=[], registrationAttempts=[];
  const context = await browser.newContext({viewport:opts.viewport||{width:390,height:844},serviceWorkers:'allow',reducedMotion:'reduce',userAgent:opts.ua||'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'});
  // Playwright's built-in 'block' init script calls the getter in every
  // frame, including opaque srcdoc where it throws SecurityError. Use a
  // top-only replacement; do not alter native sandbox behaviour. The fresh
  // context, deny-all route and loopback-only failing proxy remain isolated.
  context.on('serviceworker', w=>workers.push(w.url()));
  await context.addInitScript(({consent, flags, sessionFlags, cookie, dnt, webdriver, gpc, marker}) => {
    if(window===window.top && location.origin==='https://djnaoyaman.github.io') {
      const sw=navigator.serviceWorker;
      if(sw) Object.defineProperty(Object.getPrototypeOf(sw),'register',{
        value:()=>{
          console.error('__MINA_FIXTURE_SW_REGISTRATION__');
          return Promise.reject(new DOMException('Service worker blocked by fixture','SecurityError'));
        },
        configurable:false,writable:false
      });
    }
    Object.defineProperty(navigator,'webdriver',{get:()=>!!webdriver});
    if(gpc) Object.defineProperty(navigator,'globalPrivacyControl',{get:()=>true});
    if(dnt) Object.defineProperty(navigator,'doNotTrack',{get:()=>dnt});
    try {
      if(location.origin === 'https://djnaoyaman.github.io' && !sessionStorage.getItem('__fixture_started')) {
        sessionStorage.setItem('__fixture_started','1');
        if(consent) localStorage.setItem('mina:consent:tetsugaku_collection:v1',consent);
        for(const [k,v] of Object.entries(flags||{})) localStorage.setItem(k,v);
        for(const [k,v] of Object.entries(sessionFlags||{})) sessionStorage.setItem(k,v);
        if(cookie) document.cookie=cookie+'; path=/';
        if(marker) window.__MINA_INTERNAL__=true;
      }
    } catch {}
  },opts);
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if(url.href===tagurl) {
      tags.push({url:url.href,ref:route.request().headers().referer||''});
      return route.fulfill({status:200,contentType:'application/javascript',body:fake});
    }
    if(url.origin===host && url.pathname.startsWith(prefix)){
      let rel = decodeURIComponent(url.pathname.slice(prefix.length)) || 'index.html';
      if(opts.forged && rel === 'preview.html') rel='index.html';
      const file = path.resolve(root,rel);
      if(file.startsWith(root+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile()) return route.fulfill({status:200,contentType:mime[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});
      if(fixtureImages && /^prints\/[\w-]+\.webp$/.test(rel)) return route.fulfill({status:200,contentType:'image/png',body:png});
      if(rel==='favicon.ico') return route.fulfill({status:204});
      if(opts.path==='/invalid/' && rel==='invalid/')return route.fulfill({status:404,body:'Not found'});
    }
    unknown.push(url.href);return route.abort();
  });
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('console',m=>{if(m.text()==='__MINA_FIXTURE_SW_REGISTRATION__')registrationAttempts.push(m.text())});
  try{
    await page.goto(site+(opts.path||'').replace(/^\//,'')+(opts.suffix||''),{waitUntil:'load'});
    assert.equal(await page.evaluate(()=> {
      const descriptor=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(navigator.serviceWorker),'register');
      return !!descriptor && descriptor.writable===false && descriptor.configurable===false;
    }),true,'Top-level service worker registration is disabled');
    await fn(page,tags,unknown);
    assert.deepEqual(unknown,[],'No real/unknown external calls');
    assert.deepEqual(errors,[],'No runtime errors');
    assert.deepEqual(registrationAttempts,[],'No service worker registration attempted');
    assert.deepEqual(workers,[],'No service worker started');
    assert.equal(context.serviceWorkers().length,0,'No live service worker');
  } finally { await context.close(); }
}
async function open(page){await page.locator('[data-mina-consent] summary').click();}
async function waitTag(page) {
  const loc=page.frameLocator('[data-mina-count-frame]');
  await loc.locator('script[src*="googletagmanager"]').waitFor({state:'attached'});
  const frame=page.frames().find(f=>f.url()==='about:srcdoc');
  await frame.waitForFunction(()=>window.__testTag===true);
  return frame;
}
async function verify(page,tags) {
  const frame=await waitTag(page);
  const probe=await frame.evaluate(()=>window.__frameProbe);
  assert.deepEqual(probe,{url:'about:srcdoc',title:'MINA',ref:'',base:site,parent:false,storage:false,serviceWorker:'SecurityError'});
  const layer=await frame.evaluate(()=>window.dataLayer.map(v=>v.length!==undefined?Array.from(v):v));
  assert.equal(layer.filter(v=>v[0]==='event').length,1);
  assert.deepEqual(layer.find(v=>v[0]==='event'),['event','page_view',fields]);
  const set=layer.find(v=>v[0]==='set')[1];
  assert.equal(set.send_page_view,false);assert.equal(set.allow_google_signals,false);assert.equal(set.url_passthrough,false);
  const consent=layer.find(v=>v[0]==='consent')[2];
  assert.equal(consent.ad_storage,'denied');assert.equal(consent.ad_user_data,'denied');assert.equal(consent.ad_personalization,'denied');
  assert.deepEqual(tags.map(t=>t.ref),tags.map(()=>''),'No HTTP referrer');
  assert.equal(await page.evaluate(()=>typeof window.dataLayer),'undefined','No tag in the parent document');
  return frame;
}
(async()=>{
  const browser=await chromium.launch({headless:true,proxy:{server:'http://127.0.0.1:1'},...(process.env.MINA_CHROMIUM_PATH?{executablePath:process.env.MINA_CHROMIUM_PATH}:{})});
  try {
    if(process.argv.includes('--harness-only')) {
      // Independently exercise the opaque iframe test transport on search-only
      // main before allowing the exact, separately sealed content transition.
      await scenario(browser,{},async(page,tags)=>{
        await page.evaluate(({tagurl,site})=>{
          const f=document.createElement('iframe');
          f.hidden=true; f.sandbox='allow-scripts'; f.referrerPolicy='no-referrer';
          f.setAttribute('data-mina-count-frame','');
          f.srcdoc='<meta name="referrer" content="no-referrer"><base href="'+site+'"><title>MINA</title><script src="'+tagurl+'"><\/script>';
          document.body.append(f);
        },{tagurl,site});
        const frame=await waitTag(page);
        assert.deepEqual(await frame.evaluate(()=>window.__frameProbe),
          {url:'about:srcdoc',title:'MINA',ref:'',base:site,parent:false,storage:false,serviceWorker:'SecurityError'});
        assert.equal(tags.length,1);assert.equal(tags[0].ref,'');
      });
      console.log('MINA isolated harness: top worker registration blocked, opaque frame native denial, no runtime errors, fake tag only.');
      return;
    }
    for(const viewport of [{width:1280,height:900},{width:390,height:844}]) {
      await scenario(browser,{viewport},async(page,tags)=>{
        assert.equal(tags.length,0);await open(page);
        await page.locator('[data-mina-deny]').click();assert.equal(tags.length,0);
        await page.locator('[data-mina-allow]').click();
        const f=await verify(page,tags);assert.equal(tags.length,1);
        // Use actual exercise controls, including private inputs / answer selections.
        await page.locator('#age').selectOption({index:1});await page.locator('#kind').selectOption({index:0});
        await page.locator('[data-main]').first().click();await page.locator('[data-opt]').first().click();
        await page.evaluate(()=>{location.hash='art-secret-fixture';document.title='PRIVATE TITLE FIXTURE';});
        await page.waitForTimeout(120);
        assert.equal((await f.evaluate(()=>window.dataLayer.filter(v=>v[0]==='event').length)),1);
        assert.equal(tags.length,1);
        await page.locator('[data-mina-deny]').click();
        assert.equal(await page.locator('[data-mina-count-frame]').count(),0);
        await page.locator('[data-mina-allow]').click();
        assert.equal(await page.locator('[data-mina-count-frame]').count(),0);
        assert.equal(tags.length,1);
        await page.goto(site,{waitUntil:'load'});await verify(page,tags);assert.equal(tags.length,2);
        await open(page);await page.locator('[data-mina-deny]').click();
        await page.reload({waitUntil:'load'});assert.equal(tags.length,2);assert.equal(await page.locator('[data-mina-count-frame]').count(),0);
      });
    }
    const blocked = [
      {flags:{'ANALYTICS:CONSENT':'denied'}},{sessionFlags:{'MINA:OPT-OUT:ONE':'yes'}},{sessionFlags:{'MINA:PREVIEW:ONE':'yes'}},
      {suffix:'?MINA%3APRODUCTION=1'},{suffix:'?mina%3Apreview=1'},{suffix:'?MINA:PRODUCTION=1'},{suffix:'#/art-stars?MINA%3APRODUCTION=1'},{suffix:'#mina:preview=1'},{suffix:'#%6dina%3Apreview%3D1'},{suffix:'#mina:preview'},{suffix:'#art-stars%3Fmina%3Atest%3D1'},{suffix:'?analytics_consent=denied'},{suffix:'#analytics_consent=denied'},{suffix:'?mina_no_track=1'},{suffix:'?mina%3Aopt-out=1'},{suffix:'#mina:opt-out'},{suffix:'#mina:no-track'},{suffix:'#art-stars?analytics_consent=denied'},
      {suffix:'?preview=1'},{suffix:'?PREVIEW=1'},{suffix:'?gtm_auth=1'},{suffix:'?q=secret'},
      {suffix:'?age=secret'},{suffix:'#art-x?test=1'},{suffix:'#GTm_preview=1'},
      {flags:{'analytics_consent':'denied'}},{flags:{'mina:production':'1'}},{flags:{'mina:opt-out':'1'}},
      {marker:true},{webdriver:true},{gpc:true},{ua:'HeadlessChrome'}, {consent:'denied'},
      {sessionFlags:{analytics_consent:'denied'}},{flags:{analytics_consent:'DENIED'}},{sessionFlags:{analytics_consent:' DENIED '}},
      {flags:{'mina:opt-out':'TRUE'}},{flags:{'mina:opt-out':'yes'}},{sessionFlags:{'mina:preview':'1'}},
      {sessionFlags:{'mina_no_track':'ON'}},{cookie:'mina.kikizake.internal=1'},{cookie:'mina:preview=YES'},{cookie:'analytics_consent=DENIED'},
      {suffix:'#release=preview'},{suffix:'#analytics=0'},{suffix:'#/PREVIEW'},{suffix:'#%70review'},{suffix:'#art-stars%3Ftest%3D1'},
      {suffix:'#art-stars?unrecognized=private'},{suffix:'#%broken'}, {suffix:'#previewabc'}, {suffix:'#testfoo'}, {suffix:'#art-stars&previewabc'},{suffix:'?preview=1#art-stars'},
      {suffix:'#%70review?x=1'},{suffix:'#%broken?preview=1'},{suffix:'?preview=1#%broken'},{suffix:'#q=foo%26preview%3D1'},{suffix:'#q=foo%3Fpreview%3D1'},{suffix:'#q=foo?preview=1'},
      {flags:{'MINA:PREVIEW':'YES'}},{sessionFlags:{'ANALYTICS_CONSENT':'DENIED'}},{cookie:'MINA.KIKIZAKE.INTERNAL=TRUE'},
      {flags:{'MINA:OPT-OUT':'TRUE'}},{sessionFlags:{'MINA:TEST':'ON'}},{cookie:'ANALYTICS_CONSENT=DENIED'},
      {sessionFlags:{'sanrei_analytics_debug':'1'}},
      {ua:'bingbot'},{ua:'ChatGPT-User'},{ua:'Google-InspectionTool'},{dnt:'yes'}
    ];
    for(const opts of blocked) await scenario(browser,{consent:'granted',...opts},async(page,tags)=>{
      assert.equal(tags.length,0);assert.equal(await page.locator('[data-mina-count-frame]').count(),0);
      const locked = opts.consent!=='denied';
      if(locked){await open(page);assert.equal(await page.locator('[data-mina-allow]').isDisabled(),true);}
    });
    await scenario(browser,{path:'preview.html',forged:true,consent:'granted'},async(page,tags)=>{assert.equal(tags.length,0);assert.equal(await page.locator('[data-mina-count-frame]').count(),0);});
    await scenario(browser,{path:'/invalid/',consent:'granted'},async(page,tags)=>{assert.equal(tags.length,0);assert.equal(await page.locator('[data-mina-count-frame]').count(),0);});
    await scenario(browser,{suffix:'?preview=1',consent:'granted'},async(page,tags)=>{
      await page.evaluate(()=>history.replaceState(null,'',location.pathname));await page.reload();assert.equal(tags.length,0);assert.equal(await page.locator('[data-mina-count-frame]').count(),0);
    });
    await scenario(browser,{consent:'granted'},async(page,tags)=>{await verify(page,tags);await page.evaluate(()=>location.hash='test=1');await page.waitForTimeout(100);assert.equal(await page.locator('[data-mina-count-frame]').count(),0);assert.equal(tags.length,1);});
    for(const suffix of ['?preview=1#art-stars','#release=preview','#analytics=0','#%broken','#art-stars%3Ftest%3D1']){
      await scenario(browser,{suffix,consent:'granted'},async(page,tags)=>{
        assert.equal(tags.length,0);assert.equal(await page.evaluate(()=>sessionStorage.getItem('mina:tetsugaku_collection:internal')),'1');
        await page.evaluate(()=>history.replaceState(null,'',location.pathname+'#art-stars'));
        await page.reload();assert.equal(tags.length,0);assert.equal(await page.locator('[data-mina-count-frame]').count(),0);
      });
    }
    for(const hash of ['#release=preview','#analytics=0','#/PREVIEW','#%70review','#art-stars%3Ftest%3D1']){
      await scenario(browser,{consent:'granted'},async(page,tags)=>{
        await verify(page,tags);await page.evaluate(hash=>location.hash=hash,hash);await page.waitForTimeout(100);
        assert.equal(await page.locator('[data-mina-count-frame]').count(),0);assert.equal(tags.length,1);
        await page.evaluate(()=>location.hash='art-stars');await page.waitForTimeout(100);assert.equal(tags.length,1);
      });
    }
    // Clear actual storage/cookie/global staging markers, then reload without
    // them. The original exclusion must remain even after a normal landing.
    const persistedMarkers=[
      ['localStorage','MINA:PRODUCTION','1'],['sessionStorage','MINA:PREVIEW','YES'],
      ['sessionStorage','mina:test','ON'],['sessionStorage','sanrei_analytics_debug','1'],
      ['cookie','MINA.KIKIZAKE.INTERNAL','TRUE'],['cookie','mina_internal','1'],
      ['window','__MINA_INTERNAL__','1']
    ];
    for(const [kind,name,val] of persistedMarkers){
      const opts={consent:'granted'};
      if(kind==='cookie')opts.cookie=name+'='+val;
      else if(kind==='window')opts.marker=true;
      else opts[kind==='localStorage'?'flags':'sessionFlags']={[name]:val};
      await scenario(browser,opts,async(page,tags)=>{
        assert.equal(tags.length,0);assert.equal(await page.evaluate(()=>sessionStorage.getItem('mina:tetsugaku_collection:internal')),'1');
        await page.evaluate(([kind,name])=>{
          if(kind==='cookie')document.cookie=name+'=; path=/; max-age=0';
          else if(kind==='window')window[name]=false;
          else window[kind].removeItem(name);
          window.dispatchEvent(new Event('storage'));
        },[kind,name]);
        await page.waitForTimeout(100);assert.equal(tags.length,0);
        await page.reload();assert.equal(tags.length,0);assert.equal(await page.locator('[data-mina-count-frame]').count(),0);
      });
    }
    // Same-tab production exclusion must survive leaving this site's own lock.
    // Both new and legacy shared keys are set, never while processing reader data.
    const sharedKeys=()=>[sessionStorage.getItem('mina:preview'),sessionStorage.getItem('mina:production')];
    for(const suffix of ['?PREVIEW=1','?via=test','?gtm_auth=x','#art-stars%3Ftest%3D1','#/PREVIEW','#release=preview','#analytics=0','#%70review?x=1','#%broken?preview=1','?preview=1#%broken','?MINA%3APRODUCTION=1','?mina%3Apreview=1','?MINA:PRODUCTION=1','#/art-stars?MINA%3APRODUCTION=1','#mina:preview=1','#%6dina%3Apreview%3D1','#mina:preview','#art-stars%3Fmina%3Atest%3D1','?mina:preview:one=1','?MINA%3APRODUCTION%3AONE=1','?mina:qa:one=1','?mina:test:one=1','?mina:debug:one=1','?analytics:debug=1','?release:preview=1','?gtm:preview=1','#x%3Fpreview%3Aone=1','#x%3FMINA%3APREVIEW%3AONE=1','#x%3Fpreview%3Aone%3D1','#x%3Fq%3Dfoo%26preview%3D1&preview%3Aone=1']) {
      await scenario(browser,{suffix,consent:'granted'},async(page,tags)=>{
        assert.equal(tags.length,0,suffix);
        assert.deepEqual(await page.evaluate(sharedKeys),['1','1'],suffix);
        await page.evaluate(()=>{
          history.replaceState(null,'',location.pathname+'#art-stars');
          sessionStorage.removeItem('mina:tetsugaku_collection:internal');
        });
        await page.reload({waitUntil:'load'});
        assert.equal(tags.length,0,suffix);
        assert.equal(await page.locator('[data-mina-count-frame]').count(),0,suffix);
      });
    }
    for(const suffix of ['?age=secret','?q=preview','#art-stars?keyword=qa','#art-stars','#q=foo%26preview%3D1','#q=foo%3Fpreview%3D1','#q=foo?preview=1','?analytics_consent=denied','#analytics_consent=denied','?mina_no_track=1','?mina%3Aopt-out=1','#mina:opt-out','#mina:no-track','#art-stars?analytics_consent=denied','#x%3Fq=foo%26preview%3D1','#q=foo%3Fpreview%3Aone=1','#x?q=foo%3Fpreview%3Aone=1','?analytics%3Aconsent=denied','?mina%3Aopt-out%3Aone=1','#x%3Fanalytics%3Aconsent=denied','#x%3Fmina%3Aopt-out%3Aone=1','#x%3Fq%3Dfoo%26preview%3D1&something=1','#x%3Fq%3Dfoo%2526preview%253D1']) {
      await scenario(browser,{suffix,consent:'granted'},async(page,tags)=>{
        if(suffix==='#art-stars') {await verify(page,tags);assert.equal(tags.length,1);}
        else assert.equal(tags.length,0);
        assert.deepEqual(await page.evaluate(sharedKeys),[null,null],suffix);
      });
    }
    for(const marker of [{flags:{'MINA:PRODUCTION':'TRUE'}},{cookie:'MINA.KIKIZAKE.INTERNAL=TRUE'},{marker:true},{sessionFlags:{'MINA:PREVIEW:ONE':'yes'}}]) {
      await scenario(browser,{...marker,consent:'granted'},async(page,tags)=>{
        assert.equal(tags.length,0);
        assert.deepEqual(await page.evaluate(sharedKeys),['1','1']);
      });
    }
    console.log('MINA shared tab gate: 30 explicit inputs, 23 reader/refusal inputs and 4 production storage/cookie/window markers; zero real network.');
    console.log('MINA generic PV: 2 viewports, 71 exclusions, five normalized/reloaded and five post-consent forbidden fragments, 7 persisted production markers, one view per document, revoke/regrant, parent/data isolation; fake tag only.');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
