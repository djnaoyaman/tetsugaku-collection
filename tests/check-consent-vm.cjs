// Synthetic isolated DOM checks; does not run a real Google script or access a host.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const code=fs.readFileSync(path.join(__dirname,'../docs/mina-measure.js'),'utf8');
const site='https://djnaoyaman.github.io/tetsugaku-collection/',key='mina:consent:tetsugaku_collection:v1';
function storage(data={}){let m=new Map(Object.entries(data));return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,''+v)}}
function run(opt={}){
 const handlers={},documentHandlers={},frames=[];let attempts=0;
 const location=new URL(site+(opt.suffix||''));
 if(opt.path)location.pathname=opt.path;
 const button=()=>({disabled:false,addEventListener(_e,f){this.click=f}});
 const yes=button(),no=button(),status={};
 const panel={querySelector(s){return s.includes('allow')?yes:s.includes('deny')?no:status}};
 const doc={cookie:opt.cookie||'',prerendering:!!opt.prerender,
  querySelector(s){return s.includes('data-mina-consent')?panel:s.includes('canonical')?{getAttribute:()=>opt.canonical||site}:s.includes('noindex')?opt.noindex?{}:null:null},
  createElement(s){assert.equal(s,'iframe');return {setAttribute(){},remove(){this.removed=true;}}},
  body:{append(f){attempts++;frames.push(f);}},addEventListener(e,f){documentHandlers[e]=f}};
 const window={location,document:doc,addEventListener(e,f){handlers[e]=f;},...opt.window};
 window.top=opt.frame?{}:window;window.self=window;
 const local=storage(opt.local),session=storage(opt.session);
 const ctx={window,location,document:doc,navigator:{webdriver:false,userAgent:'Chrome',...opt.nav},
  URLSearchParams,localStorage:local,sessionStorage:session};
 if(opt.throwStorage)ctx.localStorage={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};
 vm.runInNewContext(code,ctx);
 return {yes,no,frames,status,window,local,session,location,handlers,documentHandlers,get attempts(){return attempts}};
}
function payload(frame) {
 assert.equal(frame.sandbox,'allow-scripts'); assert.equal(frame.referrerPolicy,'no-referrer');
 assert.equal(frame.hidden,true);assert.ok(frame.srcdoc.includes('<title>MINA</title>'));
 const script=frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/)[1]; const requests=[];
 const window={};const doc={createElement(){return{}},head:{append(s){requests.push(s)}}};
 // Simulate only the trusted child bootstrap. A fake append captures rather than requests.
 vm.runInNewContext(script,{window,document:doc});
 const layer=JSON.parse(JSON.stringify(window.dataLayer.map(v=>v.length!==undefined?Array.from(v):v)));
 assert.equal(requests.length,1);assert.equal(requests[0].src,'https://www.googletagmanager.com/gtm.js?id=GTM-5C8NB8QH');
 assert.equal(requests[0].referrerPolicy,'no-referrer');assert.deepEqual(layer.find(v=>v[0]==='event'),['event','page_view',{site_id:'tetsugaku_collection',site_category:'science',content_group:'site',content_id:'index',page_location:site,page_title:'MINA',page_referrer:'',send_to:'G-H8FLV1B8H1'}]);
 assert.equal(layer.filter(v=>v[0]==='event').length,1);
}
let a=run();assert.equal(a.attempts,0);a.no.click();assert.equal(a.attempts,0);a.yes.click();
assert.equal(a.attempts,1);payload(a.frames[0]);
a.location.hash='art-secret';a.handlers.hashchange();assert.equal(a.attempts,1);a.no.click();assert.equal(a.frames[0].removed,true);
a.yes.click();assert.equal(a.attempts,1);assert.match(a.status.textContent,/次の表示/);
a=run({local:{[key]:'granted'}});assert.equal(a.attempts,1);a.location.hash='test=1';a.handlers.hashchange();assert.equal(a.frames[0].removed,true);
const tests=[
 {suffix:'?preview=1'},{suffix:'?PREVIEW=1'},{suffix:'?gtm_auth=1'},{suffix:'?age=secret'},
 {suffix:'#art-x?test=1'},{suffix:'#GTm_preview=1'}, {local:{analytics_consent:'denied'}},
 {local:{'mina:production':'1'}},{local:{'mina:opt-out':'1'}}, {session:{'mina:tetsugaku_collection:internal':'1'}},
 {window:{__MINA_INTERNAL__:true}},{nav:{webdriver:true}},{nav:{globalPrivacyControl:true}},
 {nav:{userAgent:'HeadlessChrome'}},{nav:{doNotTrack:'1'}},{cookie:'mina_internal=1'},
 {throwStorage:true},{frame:true},{path:'/tetsugaku-collection/private/'},{canonical:'https://example.org/private/'},{noindex:true},
 {session:{analytics_consent:'denied'}},{local:{analytics_consent:'DENIED'}},{session:{analytics_consent:' DENIED '}},
 {local:{'mina:opt-out':'TRUE'}},{local:{'mina:opt-out':'yes'}},{session:{'mina:preview':'1'}},
 {session:{'mina_no_track':'ON'}},{cookie:'mina.kikizake.internal=1'},{cookie:'mina:preview=YES'},{cookie:'analytics_consent=DENIED'},
 {suffix:'#release=preview'},{suffix:'#analytics=0'},{suffix:'#/PREVIEW'},{suffix:'#%70review'},{suffix:'#art-stars%3Ftest%3D1'},
 {suffix:'#art-stars?unrecognized=private'},{suffix:'#%broken'}, {suffix:'#previewabc'}, {suffix:'#testfoo'}, {suffix:'#art-stars&previewabc'},
 {nav:{userAgent:'bingbot'}},{nav:{userAgent:'ChatGPT-User'}},{nav:{userAgent:'Google-InspectionTool'}},{nav:{doNotTrack:'yes'}}
];
for(const opts of tests){
 let a=run({...opts,local:{[key]:'granted',...opts.local}});
 assert.equal(a.attempts,0,JSON.stringify(opts)); if(a.yes.click)a.yes.click();
 assert.equal(a.attempts,0,JSON.stringify(opts));
}
for(const suffix of ['?preview=1#art-stars','#release=preview','#analytics=0','#%broken','#art-stars%3Ftest%3D1']){
 let a=run({suffix,local:{[key]:'granted'}});
 assert.equal(a.attempts,0,suffix);
 assert.equal(a.session.getItem('mina:tetsugaku_collection:internal'),'1',suffix);
 a.location.search='';a.location.hash='art-stars';a.handlers.hashchange();a.yes.click();
 assert.equal(a.attempts,0,'corrupted preview normalized '+suffix);
 a=run({local:{[key]:'granted'},session:{'mina:tetsugaku_collection:internal':'1'}});
 assert.equal(a.attempts,0,'preview tab reload '+suffix);
}
for(const suffix of ['#release=preview','#analytics=0','#/PREVIEW','#%70review','#art-stars%3Ftest%3D1']){
 let a=run({local:{[key]:'granted'}});assert.equal(a.attempts,1);
 a.location.hash=suffix;a.handlers.hashchange();assert.equal(a.frames[0].removed,true,suffix);
 a.location.hash='art-stars';a.handlers.hashchange();assert.equal(a.attempts,1,suffix);
}
a=run({prerender:true,local:{[key]:'granted'}});assert.equal(a.attempts,0);
a.window.document.prerendering=false;a.documentHandlers.prerenderingchange();assert.equal(a.attempts,1);
console.log('VM policy: '+tests.length+' exclusions, 1 generic consented PV, revoke/regrant, hash persistence (5 reload + 5 post-consent), and prerender; zero real network.');
