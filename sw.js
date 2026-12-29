'use strict';
const CACHE='vh-spil-v1.2.2';
const BASE=new URL(self.registration.scope);
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./billeder.webp','./vh-header.css','./vh-header.js','./vh-logo.png'].map(p=>new URL(p,BASE).href);
const HOME=new URL('index.html',BASE).href;
const SHARED=['../vh-faelles/vh-header.css','../vh-faelles/vh-header.js','../vh-faelles/vh-logo.png'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>(async()=>{await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await Promise.all(SHARED.map(url=>c.add(new Request(url,{cache:'reload'})).catch(()=>{})))})()).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vh-spil-v')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 const shared=SHARED.includes(u.href);
 if(r.method!=='GET'||u.origin!==BASE.origin||(!shared&&!u.href.startsWith(BASE.href)))return;
 const nav=r.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL(HOME).pathname);
 if(!nav&&!shared&&!ASSETS.includes(u.href))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);
 if(shared){
  try{const response=await fetch(r,{cache:'no-cache'});if(response.ok){try{await c.put(r,response.clone())}catch{}return response}}catch{}
  return await c.match(r)||await c.match(new URL(u.pathname.split('/').pop(),BASE).href)||Response.error();
 }
 if(!nav)return await c.match(r)||fetch(r);
 try{const response=await fetch(r);if(response.ok)return response;return await c.match(HOME)||response}
 catch{return await c.match(HOME)||Response.error()}
 })());
});
