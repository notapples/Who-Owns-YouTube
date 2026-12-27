// ==UserScript==
// @name         Who Owns YouTube?
// @namespace    https://github.com/notapples/Who-Owns-YouTube
// @version      1.0.1
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAA7VBMVEX///83FixMFD5FGDpCBjQ+BDBBETY6GjJqPFaIX3CbfIKrlJG5o5vBq6OymZaUd3x4VmRjME9QHEDXxrby5c387tP+8dX77tPq28bJtamJa3Pv4Mp1TWHRvbOli4tLGkBUKkVdNk06HjY0EC01AippRldxTF5LHUD98NWdgoONcncqACJHITs3ES6+qaFOJUCBZGw8FjR5YWYnAR5wVlyGKDScOTxxIzL9ZFLIS0VXFinWUUjmU0j9V0lpGSmqMTTTSUOJIi39S0HINzZDCSUvCycxDik0BR7SQT3lPzuZJy/TPDr6RT3gPTlyFyN/0hDMAAAAAXRSTlMAQObYZgAAA+NJREFUWMOll4tf2zYQxw2ygSXksfqdtlnDFApcXZJpZSmFUkIdti7t///nTNbzZDthob8P8UO6++ruZMvI87T29on/P0X297y69n0/4H91+aLN93WXvvL9A8d9z9KRIWo0HYG58w+t/4FfA2BzPaQTlzgd1PyxBf+Ro1863eNer98dDH8lQZsOcPxu14thP4ziRCnN8s5Rs0A6i6ABIKMw5X6xkoC87B+1xCASUCFb7qvXaSK9uLO4EIds3EzkNw7wXfeAdKJEeavBK45g5G9aQjish9/Xw0tHAdKncFIHnFRT4PobDxO7BvJT/qIxEbW8OikKXTvHltOtAX53AXT60vHXRbSKTqkDeOsAKMnduUvcVCr1/BoA39NhdJYg/6x3ftHph3IOYnmIpiIEGlBaXRAMoEGvMtOjR91JAEDpu0Ekcollec+FI6UCQJ0I6CTD2Y4KYUWBjiJTkzjJfeEpA3AAFEYo5ficGgXvUVWzS9vuAHhDH9UrJMYOYGamkr8UE4pEvLmJhga5rJT4oQAoTCM7D7yKLoDqlCgJk1iPFE0BmU0jG4HbQ7wA3YRpqsfJLrHZwPon0QT3vBURaE1Oh3+MBufj/nHeJ9YM5rkqTTUL2ZtmCrZaQvyqKKo73TxLEQBVtwHAJHR3mqGXOunSpwEqEJDX3D+OTXXTIWwFKKfqQkGGmbM6hQSHB8Qr6kOrBFQ9ioF4BMyKEI90mVoBhqEB83EqnfUs5sQB0CcA5Li2qmVT2AoANQMqftKrLazRTGepC20AJnftXOXfR0uyfMOpHh+aANe5uu+k7oqYzQAlKI8cAM3SSeFXUEzg1D6p6kGxACd1lUBPxH92pj6wx5fQIgfgSrzCHKDewUEBmwCoqFhd53MwA9gCaOuZh+j7mF7ANkCrJvobXVXyfbE7YJjaRyiawu6AC/RZe70xAJhvBpzZEo5hdwB794ovj2P+b1oehn8+AwDBh6u/xPQU8zk8B3C1WCw+XsNT2gignzhgcXN1zX4KsFh8+kB/DrC4/fiZPQPAFOCW6+bumrEdAYzRL8JZ6uaeAtsJwCP4cou0fPi6G4DVAcv7DVm0AVglDFguFYDV7Pih8Mo6mQEGLKV4Ci5AjMLPK2/VHsHj39qX659vlDHtYmzEec87EWCGDGQK/xr3dTWN9X4N4/uF0mnQ3Qawfvhs+81QsgSMlRxwwnQjQ5KA9fr7PbWNgIwk4qTa86xUdbA/e3xYV7r7ihtdG363ktu2UvEcfePuJvoNKvXGsWTQ6KT3dz8et/szu3VdAdtdpbN5LmE3BpT1DfzhqnBnWD8uzQLzB3hldt7/ATlWAlgcmX6MAAAAAElFTkSuQmCC
// @description  A small warning triangle with sourced ownership and financing details.
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @match        https://youtube.com/*
// @connect      raw.githubusercontent.com
// @grant        GM_xmlhttpRequest
// @noframes
// @run-at       document-idle
// ==/UserScript==

(() => {
  'use strict';
  const url = 'https://raw.githubusercontent.com/notapples/Who-Owns-YouTube/main/channels.json';
  const labels = new Map([
    ['pe','Private equity backing'], ['company','Corporate ownership'],
    ['buyout','Creator buyout'], ['minority','Minority stake'],
    ['rights','Revenue licensing'], ['investment','Investment · stake undisclosed']
  ]);
  const index = new Map();
  const lookup = path => {
    const match = path.match(/^\/(?:@([^/]+)|channel\/(UC[\w-]{22}))(?:\/|$)/);
    return match && index.get(match[2] || '@' + match[1].toLowerCase());
  };
  function start(raw) {
    const db = JSON.parse(raw);
    if (db.version !== 1 || !Array.isArray(db.channels)) throw Error('Unsupported database');
    for (const row of db.channels) {
      if (!/^UC[\w-]{22}$/.test(row.id) || !/^@[\w.-]+$/.test(row.handle)) continue;
      const facts = row.refs.map(k => db.facts[k]).filter(f => f && labels.has(f.type)
        && f.sources?.length && f.sources.every(s => /^https:\/\//i.test(s)));
      if (!facts.length) continue;
      const item = { name: row.name, facts };
      index.set(row.id, item);
      index.set(row.handle.toLowerCase(), item);
    }
    if (!index.size) throw Error('No usable entries');
    observe();
  }

  function observe() {
    const style = document.createElement('style');
    style.textContent = `
      button.woy-mark{all:unset;display:inline-grid;place-items:center;box-sizing:border-box;
        vertical-align:middle;width:19px;height:19px;margin-inline-start:3px;flex:none;
        color:#a86400;cursor:pointer;position:relative;z-index:2;pointer-events:auto;border-radius:5px}
      html[dark] .woy-mark,html[dark-theme] .woy-mark,ytd-reel-video-renderer .woy-mark,ytm-reel-item-renderer .woy-mark{color:#ffca65}
      .woy-mark:hover,.woy-mark[aria-expanded=true]{background:#e7a33126}
      .woy-mark:focus-visible{outline:2px solid currentColor}
      @media(pointer:coarse){button.woy-mark{width:26px;height:26px}}
      #woy-info{position:fixed;z-index:2147483647;box-sizing:border-box;width:min(316px,calc(100vw - 20px));
        max-height:min(410px,80vh);overflow:auto;padding:15px 17px;border-radius:14px;
        background:#fff;color:#181818;box-shadow:0 5px 28px #0003;border:1px solid #8884;
        font:14px/1.45 Roboto,Arial,sans-serif;overflow-wrap:anywhere;text-align:start}
      #woy-info[hidden]{display:none}
      html[dark] #woy-info,html[dark-theme] #woy-info{background:#232323;color:#fafafa}
      #woy-info strong{font-size:16px;display:block;padding-right:22px}
      #woy-info section{margin-top:10px;border-top:1px solid #8884;padding-top:10px}
      #woy-info small{display:block;font-size:12px;opacity:.8;margin:2px 0 6px}
      #woy-info a{display:inline-block;color:inherit;text-decoration:underline;text-underline-offset:3px;
        font-size:12px;margin:8px 12px 0 0}
      #woy-info button{all:unset;position:absolute;right:10px;top:9px;width:28px;height:28px;
        cursor:pointer;text-align:center;font-size:20px}
      #woy-info button:focus-visible{outline:2px solid currentColor}`;
    document.head.append(style);
    function add(parent, tag, text) {
      const el = document.createElement(tag);
      if (text) el.textContent = text;
      parent.append(el);
      return el;
    }
    const panel = add(document.body,'div');
    panel.id = 'woy-info';
    panel.hidden = true;
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-label','Who Owns YouTube?');
    let active, pinned = false, timer;
    const cancel = () => clearTimeout(timer);
    function close() {
      cancel();
      active?.setAttribute('aria-expanded','false');
      active = null;
      pinned = false;
      panel.hidden = true;
    }
    function leave() {
      cancel();
      if (!pinned) timer = setTimeout(close, 240);
    }
    function dismiss() {
      const old = active;
      old?.focus({preventScroll:true});
      close();
    }
    function show(btn,item,pin=false) {
      cancel();
      if (pinned && !pin) return;
      close();
      active = btn;
      pinned = pin;
      btn.setAttribute('aria-expanded','true');
      panel.replaceChildren();
      const x = add(panel,'button','×');
      x.setAttribute('aria-label','Close details');
      x.onclick = dismiss;
      add(panel,'strong',item.name);
      for (const f of item.facts) {
        const section = add(panel,'section');
        add(section,'b',labels.get(f.type));
        add(section,'small',[f.party,f.date].filter(Boolean).join(' · '));
        add(section,'div',f.note);
        for (const [i,source] of f.sources.entries()) {
          const link = add(section,'a',(i+1)+'. '+new URL(source).hostname.replace(/^www\./,''));
          link.href = source;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
      }
      panel.hidden = false;
      const r = btn.getBoundingClientRect(), h = panel.offsetHeight;
      panel.style.left = Math.max(10,Math.min(innerWidth-panel.offsetWidth-10,r.left-16))+'px';
      panel.style.top = Math.max(8, r.bottom+h+16 < innerHeight ? r.bottom+6 : r.top-h-6)+'px';
      panel.scrollTop = 0;
      if (pin) x.focus({preventScroll:true});
    }
    panel.onpointerenter = cancel;
    panel.onpointerleave = leave;
    panel.onfocusin = cancel;
    panel.onfocusout = e => { if (!panel.contains(e.relatedTarget) && e.relatedTarget !== active) close(); };
    document.addEventListener('pointerdown',e=>{
      if (active && !panel.contains(e.target) && !active.contains(e.target)) close();
    },true);
    document.addEventListener('keydown',e=>{
      if (active && e.key==='Escape') { e.stopPropagation(); dismiss(); }
    },true);
    window.addEventListener('resize',close);
    window.addEventListener('scroll',e=>{ if (active && !panel.contains(e.target instanceof Node ? e.target : null)) close(); },true);
    function marker(item) {
      const btn = document.createElement('button');
      btn.className = 'woy-mark';
      btn.type = 'button';
      btn.setAttribute('aria-label',item.name+' — '+item.facts.map(f=>labels.get(f.type)).join(', '));
      btn.setAttribute('aria-expanded','false');
      btn.setAttribute('aria-controls',panel.id);
      const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
      for (const [key,value] of Object.entries({width:15,height:15,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':2,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':true})) svg.setAttribute(key,value);
      const path = document.createElementNS(svg.namespaceURI,'path');
      path.setAttribute('d','M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3Z M12 9v5 M12 17.5v.1');
      svg.append(path);
      btn.append(svg);
      btn.onpointerenter = e => { if (e.pointerType!=='touch') {cancel();timer=setTimeout(()=>show(btn,item),170);} };
      btn.onpointerleave = () => { if (active===btn) leave(); else cancel(); };
      btn.onfocus = () => { if (btn.matches(':focus-visible')) show(btn,item); };
      btn.onblur = leave;
      btn.onclick = e => {
        e.preventDefault(); e.stopPropagation();
        if (active===btn && pinned) close(); else show(btn,item,true);
      };
      return btn;
    }

    const targets = 'a[href^="/@"],a[href^="/channel/"],a[href*="youtube.com/@"],a[href*="youtube.com/channel/"]';
    const headers = 'yt-page-header-renderer h1,ytd-c4-tabbed-header-renderer #channel-name,ytm-page-header-renderer h1';
    const bylines = 'yt-lockup-view-model .yt-content-metadata-view-model__metadata-row > span:first-child,ytm-video-with-context-renderer .yt-core-attributed-string,ytd-compact-video-renderer #channel-name';
    const marks = new Map();
    function place(el,item) {
      const prev = marks.get(el);
      if (prev && prev.item===item && prev.btn.previousElementSibling===el) return;
      if (prev) {
        if (prev.btn===active) close();
        prev.btn.remove();
        marks.delete(el);
      }
      if (!item || !el.isConnected) return;
      const btn = marker(item);
      el.after(btn);
      marks.set(el,{item,btn});
    }
    function scan() {
      for (const [el,{btn}] of marks) {
        if (!el.isConnected || !btn.isConnected || !el.matches(targets+','+headers+','+bylines)) place(el,null);
      }
      for (const el of document.querySelectorAll(targets)) {
        const valid = /^(www\.|m\.)?youtube\.com$/.test(el.hostname) && el.textContent.trim()
          && !el.closest('ytd-comment-view-model,ytd-comment-renderer,ytm-comment-renderer,#description-inline-expander,#description-text,ytd-guide-entry-renderer,#woy-info,yt-page-header-renderer h1,ytm-page-header-renderer h1,#video-title,ytd-backstage-post-renderer')
          && !el.querySelector('img,yt-img-shadow');
        place(el,valid ? lookup(el.pathname) : null);
      }
      for (const el of document.querySelectorAll(headers)) {
        place(el,lookup(location.pathname));
      }
      // Some cards link the avatar only. Place the mark by the matching byline.
      for (const el of document.querySelectorAll(bylines)) {
        const card = el.closest('yt-lockup-view-model,ytm-video-with-context-renderer,ytd-compact-video-renderer');
        const avatar = card?.querySelector(targets);
        const item = avatar && /^(www\.|m\.)?youtube\.com$/.test(avatar.hostname) && lookup(avatar.pathname);
        const match = item && !el.closest('a') && !el.querySelector('a')
          && !Array.from(card.querySelectorAll(targets)).some(a=>a.textContent.trim())
          && !avatar.textContent.trim() && el.textContent.trim()===item.name;
        place(el,match ? item : null);
      }
    }
    let pending = false;
    function queue() {
      if (pending) return;
      pending = true;
      setTimeout(()=>{ pending=false; scan(); },150);
    }
    const observer = new MutationObserver(changes=>{
      for (const m of changes) {
        if (panel.contains(m.target)) continue;
        if (m.type==='attributes' || m.target.closest?.('a,yt-page-header-renderer') ||
            [...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1 &&
              (n.matches('a,h1,.woy-mark') || n.querySelector('a,h1,.woy-mark')))) {
          queue(); break;
        }
      }
    });
    observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
    for (const event of ['yt-navigate-finish','yt-page-data-updated','popstate']) window.addEventListener(event,()=>{close();queue();});
    scan();
  }
  function failed(reason) { console.warn('[Who Owns YouTube?] Database unavailable',reason); }
  GM_xmlhttpRequest({
    method:'GET',url,anonymous:true,timeout:15000,
    onload(response) {
      if (response.status!==200) return failed(response.status);
      try { start(response.responseText); } catch (error) { failed(error.message); }
    },
    onerror:()=>failed('network error'),ontimeout:()=>failed('timeout')
  });
})();
