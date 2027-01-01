/* MINA Official: generic, consented publication-level pageview only. */
(() => {
  'use strict';
  const PATH = '/tetsugaku-collection/';
  const SITE = 'https://djnaoyaman.github.io' + PATH;
  const MEASUREMENT = 'G-H8FLV1B8H1';
  const CONTAINER = 'GTM-5C8NB8QH';
  const KEY = 'mina:consent:tetsugaku_collection:v1';
  const LOCK = 'mina:tetsugaku_collection:internal';
  const FLAGS = new Set(['mina:production','mina:opt-out','mina_internal','mina_analytics_disabled',
    'mina.kpp.internal','kpp_internal','mina.kikizake.internal','buncho.analytics.qa',
    'mina:preview','mina_no_track','sanrei_analytics_debug']);
  const panel = document.querySelector('[data-mina-consent]');
  const canonical = () => document.querySelector('link[rel="canonical"]')?.getAttribute('href') === SITE;
  const path = () => location.pathname.replace(/\/index\.html$/, '/') === PATH;
  if (!panel || !canonical() || !path() || location.origin !== 'https://djnaoyaman.github.io' ||
      window.top !== window.self || window.__minaOfficial) return;
  window.__minaOfficial = true;
  const yes = panel.querySelector('[data-mina-allow]');
  const no = panel.querySelector('[data-mina-deny]');
  const status = panel.querySelector('[data-mina-status]');
  let active = null, started = false, stopped = false, locked = false;
  const on = x => /^(1|true|yes|on)$/i.test(String(x || '').trim());
  const denied = x => /^denied$/i.test(String(x || '').trim());
  const internal = key => FLAGS.has(key) || /^mina[:_](?:production|preview|internal|opt[-_]?out|no[-_]?track|analytics[-_]?disabled|qa|test|debug)(?:$|[:_-])/i.test(key);
  const production = key => internal(key) && !/^mina[:_](?:opt[-_]?out|no[-_]?track|analytics[-_]?disabled)(?:$|[:_-])/i.test(key);
  function forbidden(key,value) {
    key=String(key).trim().toLowerCase();
    if (internal(key) && on(value)) {
      if (production(key)) { locked=true; shareProduction(); }
      return true;
    }
    return /^analytics[:_-]consent(?:$|[:_-])/i.test(key) && denied(value);
  }
  function storageBlocked(storage) {
    let blocked=false;
    for(let i=0;i<storage.length;i++) {
      const key=storage.key(i);
      if(key!==null && forbidden(key,storage.getItem(key))) blocked=true;
    }
    return blocked;
  }
  function cookieBlocked() {
    let blocked=false;
    for(const pair of document.cookie.split(';')) {
      const i=pair.indexOf('=');
      if(i>=0 && forbidden(pair.slice(0,i),pair.slice(i+1))) blocked=true;
    }
    return blocked;
  }
  const flag = key => /^(?:qa|debug|preview|test|analytics|release|mina_preview|mina_internal|mina_no_track|gtm|gtag)(?:$|[-_])/i.test(key);
  const legacyFlag = key => /^(?:preview|debug|qa|test|gtm_|mina_internal|mina_no_track|mina_preview|q$|search$|query$|keyword$)/i.test(key);
  // Carry explicit production/preview state across MINA sites in this tab.
  // Ordinary user queries and anchors remain local exclusions, not shared markers.
  const refusalParam = key => /^(?:analytics[:_-]consent|mina[:_](?:opt[-_]?out|no[-_]?track|analytics[-_]?disabled))(?:$|[:_-])/i.test(key);
  const explicitProduction = key => !refusalParam(key) && (production(String(key).trim().toLowerCase()) ||
    /^(?:preview|debug|qa|test|gtm_|mina_internal|mina_preview)/i.test(key) ||
    /^(?:analytics|release|gtm|gtag)(?:$|[:_-])/i.test(key)||
    /^mina[:_](?:production|preview|internal|qa|test|debug)(?:$|[:_-])/i.test(key));
  const productionParams = raw => [...new URLSearchParams(raw)].some(([k,v]) =>
    explicitProduction(k) || (/^via$/i.test(k) && /^test$/i.test(v)));
  function shareProduction() {
    sessionStorage.setItem('mina:preview','1');
    sessionStorage.setItem('mina:production','1');
  }
  // Public anchors are ordinary document navigation; any query-like fragment
  // is excluded, even if encoded or later erased by an application route.
  // Parse raw fragment structure before decoding: an encoded value must not
  // impersonate an independent preview parameter. A wholly encoded legacy
  // fragment is unwrapped once; decode individual keys, not ordinary values.
  function fragmentInfo(hash){
    let fragment=String(hash||'').replace(/^#/,'').replace(/^\/+/, '');
    let malformed=false;
    const decode=value=>{try{return decodeURIComponent(value);}catch{malformed=true;return value;}};
    // A wholly encoded legacy fragment is unwrapped once, as before. Mixed
    // encodings never turn escaped reader values into independent keys.
    if(!/[?=&]/.test(fragment))fragment=decode(fragment).replace(/^\/+/, '');
    else {
      const encodedQuestion=fragment.search(/%3f/i), boundary=fragment.search(/[?=&]|%3d|%26/i);
      if(encodedQuestion>=0&&(boundary<0||encodedQuestion<boundary)){
        const tail=fragment.slice(encodedQuestion+3).split('&').map(part=>{
          const encodedEquals=part.search(/%3d/i), rawEquals=part.indexOf('=');
          return encodedEquals>=0&&(rawEquals<0||encodedEquals<rawEquals)
            ?part.slice(0,encodedEquals)+'='+part.slice(encodedEquals+3):part;
        }).join('&');
        fragment=fragment.slice(0,encodedQuestion)+'?'+tail;
      }
    }
    const question=fragment.indexOf('?');
    const before=question>=0?fragment.slice(0,question):fragment;
    const query=question>=0&&!/[=&]/.test(before)?fragment.slice(question+1):fragment;
    const key=decode(before.split(/[=&]/,1)[0]);
    return {fragment,query,key,malformed};
  }
  function observe() {
    const info=fragmentInfo(location.hash), fragment=info.fragment;
    if (productionParams(location.search) || productionParams(info.query) || explicitProduction(info.key) || window.__MINA_INTERNAL__) {
      locked=true;
      shareProduction();
    }
    if (location.search || info.malformed || refusalParam(info.key) || /[?=]/.test(fragment) || legacyFlag(info.key) || flag(info.key) || legacyFlag(fragment) || flag(fragment) ||
        [...new URLSearchParams(fragment).keys()].some(k => flag(k)||legacyFlag(k))) locked=true;
    if (sessionStorage.getItem(LOCK)==='1') locked=true;
    if (locked) sessionStorage.setItem(LOCK,'1');
  }
  function permitted() {
    try {
      observe();
      const localDeny=storageBlocked(localStorage), sessionDeny=storageBlocked(sessionStorage), cookieDeny=cookieBlocked();
      if (window.__MINA_INTERNAL__) { locked=true; shareProduction(); }
      if (locked) sessionStorage.setItem(LOCK,'1');
      return !locked && canonical() && path() && location.origin === 'https://djnaoyaman.github.io' &&
        !navigator.webdriver && !/Codex|ChatGPT|Playwright|Headless|Googlebot|Google-InspectionTool|bingbot|crawler|spider/i.test(navigator.userAgent || '') &&
        !navigator.globalPrivacyControl && !on(navigator.doNotTrack) && !on(window.doNotTrack) &&
        !window.__MINA_INTERNAL__ && !window.minaOptOut && !window['ga-disable-'+MEASUREMENT] &&
        !Object.keys(window).some(k => /^ga-disable-/i.test(k) && window[k]) &&
        !localDeny && !sessionDeny && !cookieDeny &&
        !document.querySelector('meta[name="robots"][content*="noindex" i]') &&
        !window.gtag && !window.google_tag_manager && !document.querySelector('script[src*="googletagmanager.com/"]');
    } catch { locked = true; try { sessionStorage.setItem(LOCK,'1'); } catch {} return false; }
  }
  function choice() {
    try { return permitted() && localStorage.getItem(KEY) === 'granted'; }
    catch { return false; }
  }
  function stop() {
    if (active) { active.remove(); active = null; stopped = true; }
  }
  function begin() {
    if (started || stopped || document.prerendering || !choice()) return;
    // The real page is never given a Google tag. A unique opaque-origin
    // child has no content, no inputs and no access to the parent DOM or storage.
    // Set a fixed BASE as srcdoc otherwise inherits the parent's full baseURI.
    const fields = Object.freeze({site_id:'tetsugaku_collection',site_category:'science',
      content_group:'site',content_id:'index',page_location:SITE,page_title:'MINA',page_referrer:''});
    const init = `"use strict"; window.dataLayer=[];function tag(){window.dataLayer.push(arguments);}
      const page=${JSON.stringify(fields)};
      tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',personalization_storage:'denied'});
      tag('set',{...page,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,ads_data_redaction:true,url_passthrough:false,ignore_referrer:true});
      window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
      tag('event','page_view',{...page,send_to:${JSON.stringify(MEASUREMENT)}});
      const s=document.createElement('script');s.async=true;s.referrerPolicy='no-referrer';
      s.src='https://www.googletagmanager.com/gtm.js?id=${CONTAINER}';document.head.append(s);`;
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.title = 'MINA access count';
    frame.sandbox = 'allow-scripts';
    frame.referrerPolicy = 'no-referrer';
    frame.setAttribute('data-mina-count-frame','');
    frame.srcdoc = '<!doctype html><meta charset="utf-8"><meta name="referrer" content="no-referrer">'+
      '<base href="'+SITE+'"><meta http-equiv="Content-Security-Policy" content="'+
      "default-src 'none'; script-src 'unsafe-inline' https://www.googletagmanager.com; "+
      "connect-src https://www.google-analytics.com https://region1.google-analytics.com; "+
      "img-src https://www.google-analytics.com https://region1.google-analytics.com; "+
      "base-uri "+SITE+"; form-action 'none'; frame-src 'none'; object-src 'none'"+'">'+
      '<title>MINA</title><script>'+init+'<\/script>';
    started = true;
    active = frame;
    document.body.append(frame);
  }
  function refresh() {
    const valid = permitted(), granted = choice();
    if (!granted) stop();
    else try { begin(); } catch { stop(); }
    yes.disabled = !valid || (granted && !stopped);
    status.textContent = !valid ? 'この表示では計測しません。' :
      !granted ? 'オフ（許可するまで送信しません）' :
      stopped ? '次の表示からオン' : 'オン（閲覧の集計のみ）';
  }
  function change(value) {
    try {
      if (value === 'denied') { stop(); localStorage.setItem(KEY,value); }
      else if (permitted()) localStorage.setItem(KEY,value);
    } catch { locked = true; stop(); }
    refresh();
  }
  yes.addEventListener('click', () => change('granted'));
  no.addEventListener('click', () => change('denied'));
  ['pageshow','storage','popstate','hashchange'].forEach(e => window.addEventListener(e, refresh));
  ['visibilitychange','prerenderingchange'].forEach(e => document.addEventListener(e, refresh));
  refresh();
})();
