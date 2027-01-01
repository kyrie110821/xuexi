'use strict';
const CACHE='tanxiao-xuexi-review-v8';
const CORE=['./scenes.js','./conversation.js','./english.css','./english.js','./english-data.js','./index.html','./style.css','./motion.css','./motion.js','./guides.js','./reader.css','./flow.svg','./app.js','./study-data.js','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tanxiao-xuexi-review-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url),scope=new URL(self.registration.scope);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const isEntry=url.pathname===scope.pathname||url.pathname===new URL('./index.html',scope).pathname;
 if(req.mode==='navigate'&&isEntry){event.respondWith(fetch(req).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put('./index.html',r.clone())}return r}).catch(()=>caches.match('./index.html').then(r=>r||Response.error())));return}
 if(CORE.some(p=>new URL(p,scope).href===url.href))event.respondWith(fetch(req).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(req,r.clone())}return r}).catch(()=>caches.match(req).then(r=>r||Response.error())));
});