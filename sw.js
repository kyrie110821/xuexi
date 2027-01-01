'use strict';
const CACHE='tanxiao-xuexi-review-v17';
const CORE=['./media/glass-sky.webp','./hero.css?v=17','./hero.js?v=17','./hero-bank.js?v=16','./media/bolt.webp','./liquid.css?v=15','./media/horizon.webp','./strike.css?v=14','./media/mentor.webp','./hud.css?v=12','./media/hud-lab.webp','./tutor-data.js?v=13','./tutor.js?v=16','./tutor.css?v=11','./exam-data.js?v=10','./exam.js?v=10','./scenes.js?v=10','./conversation.js?v=10','./english.css?v=10','./english.js?v=10','./english-data.js','./index.html','./style.css','./motion.css','./motion.js','./guides.js','./reader.css','./flow.svg','./app.js?v=16','./study-data.js','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tanxiao-xuexi-review-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url),scope=new URL(self.registration.scope);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const isEntry=url.pathname===scope.pathname||url.pathname===new URL('./index.html',scope).pathname;
 if(req.mode==='navigate'&&isEntry){event.respondWith(fetch(req,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put('./index.html',r.clone())}return r}).catch(()=>caches.match('./index.html').then(r=>r||Response.error())));return}
 if(CORE.some(p=>new URL(p,scope).href===url.href))event.respondWith(fetch(req,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(req,r.clone())}return r}).catch(()=>caches.match(req).then(r=>r||Response.error())));
});