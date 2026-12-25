'use strict';
// Cache only public static files. Student sessions, records and Supabase requests are never cached.
const DEMO=self.registration.scope.includes('/vorfuehrung/');
const PREFIX=DEMO?'dp-vorfuehrung-static-':'dp-schueler-static-';
const CACHE=PREFIX+'v9';
const toURL=p=>new URL(p,self.registration.scope).href;
const ROOT=toURL('./');
const STATIC=['./','./index.html','./manifest.webmanifest','../schueler/styles.css?v=6','../schueler/app.js?v=10','../grammar-present.js?v=3','../assets/schueler-emblem.webp','../assets/app-icon-192.png','../assets/app-icon-512.png'].map(toURL);
const ALLOWED=new Set(STATIC);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(STATIC);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin)return;
 if(req.mode==='navigate'&&(u.pathname===new URL(ROOT).pathname||u.pathname===new URL(toURL('index.html')).pathname)){event.respondWith(fetch(req).catch(async()=>await caches.match(ROOT)||Response.error()));return}
 if(!ALLOWED.has(u.href))return;
 event.respondWith((async()=>{try{const response=await fetch(req);if(response.ok){const cache=await caches.open(CACHE);await cache.put(req,response.clone())}return response}catch{return await caches.match(req)||Response.error()}})());
});

