// Synthetic isolated DOM checks; does not run a real Google script or access a host.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const code=fs.readFileSync(path.join(__dirname,'../docs/mina-measure.js'),'utf8');
const site='https://djnaoyaman.github.io/tetsugaku-collection/',key='mina:consent:tetsugaku_collection:v1';
function storage(data={}){let m=new Map(Object.entries(data));return {get length(){return m.size},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,''+v),removeItem:k=>m.delete(k)}}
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
 if(opt.throwStorage)ctx.localStorage={get length(){throw Error('blocked')},getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};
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
 {local:{'ANALYTICS:CONSENT':'denied'}},{session:{'MINA:OPT-OUT:ONE':'yes'}},{session:{'MINA:PREVIEW:ONE':'yes'}},
 {suffix:'?MINA%3APRODUCTION=1'},{suffix:'?mina%3Apreview=1'},{suffix:'?MINA:PRODUCTION=1'},{suffix:'#/art-stars?MINA%3APRODUCTION=1'},{suffix:'#mina:preview=1'},{suffix:'#%6dina%3Apreview%3D1'},{suffix:'#mina:preview'},{suffix:'#art-stars%3Fmina%3Atest%3D1'},{suffix:'?analytics_consent=denied'},{suffix:'#analytics_consent=denied'},{suffix:'?mina_no_track=1'},{suffix:'?mina%3Aopt-out=1'},{suffix:'#mina:opt-out'},{suffix:'#mina:no-track'},{suffix:'#art-stars?analytics_consent=denied'},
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
 {suffix:'#%70review?x=1'},{suffix:'#%broken?preview=1'},{suffix:'?preview=1#%broken'},{suffix:'#q=foo%26preview%3D1'},{suffix:'#q=foo%3Fpreview%3D1'},{suffix:'#q=foo?preview=1'},
 {local:{'MINA:PREVIEW':'YES'}},{session:{'ANALYTICS_CONSENT':'DENIED'}},{cookie:'MINA.KIKIZAKE.INTERNAL=TRUE'},
 {local:{'MINA:OPT-OUT':'TRUE'}},{session:{'MINA:TEST':'ON'}},{cookie:'ANALYTICS_CONSENT= denied'},
 {session:{'sanrei_analytics_debug':'1'}},{window:{'GA-DISABLE-G-OLD':true}},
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
// Every production/preview marker must latch in the tab, even when external
// tooling clears it or a document reload follows. Older opt-outs still block.
const internalMarkers=[
 ['local','MINA:PRODUCTION','1'],['session','MINA:PREVIEW','YES'],
 ['session','mina:test','ON'],['session','sanrei_analytics_debug','1'],
 ['cookie','MINA.KIKIZAKE.INTERNAL','TRUE'],['cookie','mina_internal','1'],
 ['window','__MINA_INTERNAL__',true]
];
for(const [kind,name,val] of internalMarkers){
 let cfg={local:{[key]:'granted'}};
 if(kind==='cookie')cfg.cookie=name+'='+val;
 else if(kind==='window')cfg.window={[name]:val};
 else cfg[kind]={...cfg[kind],[name]:val};
 let a=run(cfg);
 assert.equal(a.attempts,0,name);
 assert.equal(a.session.getItem('mina:tetsugaku_collection:internal'),'1',name);
 if(kind==='cookie') a.window.document.cookie='';
 else if(kind==='window')a.window[name]=false;
 else a[kind].removeItem(name);
 a.handlers.storage();a.yes.click();assert.equal(a.attempts,0,name+' cleared');
 a=run({local:{[key]:'granted'},session:{'mina:tetsugaku_collection:internal':'1'}});
 assert.equal(a.attempts,0,name+' reloaded');
}
a=run({prerender:true,local:{[key]:'granted'}});assert.equal(a.attempts,0);
a.window.document.prerendering=false;a.documentHandlers.prerenderingchange();assert.equal(a.attempts,1);
console.log('VM policy: '+tests.length+' exclusions, 1 generic consented PV, revoke/regrant, hash persistence (5 reload + 5 post-consent), 7 persisted production markers, and prerender; zero real network.');

const explicitCases=['?preview=1','?PREVIEW=1','?debug=1','?qa=1','?test=1','?gtm_auth=x','?gtm_preview=x','?release=preview','?analytics=0','?via=test','?MINA_INTERNAL=1','#/PREVIEW','#%70review','#art-stars?test=1','#art-stars%3Ftest%3D1','#art-stars&previewabc','#gtm_auth=x','#release=preview','#analytics=0','#%70review?x=1','#%broken?preview=1','?preview=1#%broken','?MINA%3APRODUCTION=1','?mina%3Apreview=1','?MINA:PRODUCTION=1','#/art-stars?MINA%3APRODUCTION=1','#mina:preview=1','#%6dina%3Apreview%3D1','#mina:preview','#art-stars%3Fmina%3Atest%3D1','?mina:preview:one=1','?MINA%3APRODUCTION%3AONE=1','?mina:qa:one=1','?mina:test:one=1','?mina:debug:one=1','?analytics:debug=1','?release:preview=1','?gtm:preview=1','#x%3Fpreview%3Aone=1','#x%3FMINA%3APREVIEW%3AONE=1','#x%3Fpreview%3Aone%3D1','#x%3Fq%3Dfoo%26preview%3D1&preview%3Aone=1'];
for(const suffix of explicitCases){
 let x=run({suffix,local:{[key]:'granted'}});
 assert.equal(x.attempts,0,suffix);
 assert.equal(x.session.getItem('mina:preview'),'1',suffix);
 assert.equal(x.session.getItem('mina:production'),'1',suffix);
 x.location.search='';x.location.hash='art-stars';x.handlers.hashchange();x.yes.click();assert.equal(x.attempts,0,suffix);
 let y=run({local:{[key]:'granted'},session:{'mina:production':x.session.getItem('mina:production')}});
 assert.equal(y.attempts,0,suffix);
}
const ordinary=['?age=secret','?q=preview','?search=test','?random=debug','#art-stars','#art-stars?random=preview','#art-stars?keyword=qa','#art-stars?age=secret','#%broken','#q=foo%26preview%3D1','#q=foo%3Fpreview%3D1','#q=foo?preview=1','?analytics_consent=denied','#analytics_consent=denied','?mina_no_track=1','?mina%3Aopt-out=1','#mina:opt-out','#mina:no-track','#art-stars?analytics_consent=denied','#x%3Fq=foo%26preview%3D1','#q=foo%3Fpreview%3Aone=1','#x?q=foo%3Fpreview%3Aone=1','?analytics%3Aconsent=denied','?mina%3Aopt-out%3Aone=1','#x%3Fanalytics%3Aconsent=denied','#x%3Fmina%3Aopt-out%3Aone=1','#x%3Fq%3Dfoo%26preview%3D1&something=1','#x%3Fq%3Dfoo%2526preview%253D1'];
for(const suffix of ordinary){
 let x=run({suffix,local:{[key]:'granted'}});
 assert.equal(x.session.getItem('mina:preview'),null,suffix);
 assert.equal(x.session.getItem('mina:production'),null,suffix);
 assert.equal(x.attempts,suffix==='#art-stars'?1:0,suffix);
}
const markerCases=[{local:{'MINA:PRODUCTION':'1'}},{session:{'MINA:PREVIEW':'YES'}},{session:{'mina:test':'ON'}},{session:{'sanrei_analytics_debug':'1'}},{cookie:'MINA.KIKIZAKE.INTERNAL=TRUE'},{cookie:'mina_internal=1'},{window:{__MINA_INTERNAL__:true}},{session:{'MINA:PREVIEW:ONE':'yes'}}];
for(const opts of markerCases){
 let x=run({...opts,local:{[key]:'granted',...opts.local}});
 assert.equal(x.attempts,0,JSON.stringify(opts));assert.equal(x.session.getItem('mina:preview'),'1');assert.equal(x.session.getItem('mina:production'),'1');
}
for(const opts of [{local:{'mina:opt-out':'1'}},{session:{'mina_no_track':'ON'}},{cookie:'analytics_consent=denied'},{suffix:'?mina_no_track=1'},{local:{'ANALYTICS:CONSENT':'denied'}},{session:{'MINA:OPT-OUT:ONE':'yes'}}]){
 let x=run({...opts,local:{[key]:'granted',...opts.local}});
 assert.equal(x.attempts,0);assert.equal(x.session.getItem('mina:preview'),null);assert.equal(x.session.getItem('mina:production'),null);
}
console.log('Shared tab gate: '+explicitCases.length+' explicit inputs, '+ordinary.length+' ordinary inputs, '+markerCases.length+' production markers and 6 opt-outs; no real network.');
