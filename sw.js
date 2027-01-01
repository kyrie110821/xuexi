'use strict';
const CACHE='tanxiao-xuexi-review-v19';
const CORE=['./derivatives.js?v=19','./math-start.js?v=18','./media/glass-sky.webp','./hero.css?v=17','./hero.js?v=19','./hero-bank.js?v=16','./media/bolt.webp','./liquid.css?v=15','./media/horizon.webp','./strike.css?v=14','./media/mentor.webp','./hud.css?v=12','./media/hud-lab.webp','./tutor-data.js?v=13','./tutor.js?v=16','./tutor.css?v=11','./exam-data.js?v=10','./exam.js?v=10','./scenes.js?v=10','./conversation.js?v=10','./english.css?v=10','./english.js?v=10','./english-data.js','./index.html','./style.css','./motion.css','./motion.js','./guides.js','./reader.css','./flow.svg','./app.js?v=16','./study-data.js','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png'];
const movies=['./media/math-01.mp4?v=16','./media/reading-01.mp4?v=16'];
const absolute=x=>new URL(x,self.registration.scope).href;
const staticFiles=new Set(CORE.map(absolute)),videos=new Set(movies.map(absolute));
async function fill(paths){
 const c=await caches.open(CACHE);
 const missing=(await Promise.all(paths.map(async x=>(await c.match(absolute(x)))?null:absolute(x)))).filter(Boolean);
 if(missing.length)await c.addAll(missing.map(u=>new Request(u,{cache:'reload'})));
 return (await Promise.all(paths.map(x=>c.match(absolute(x))))).every(r=>r?.status===200)
}
self.addEventListener('install',e=>e.waitUntil(fill(CORE).then(async()=>{const c=await caches.open(CACHE);for(const key of videos){const prior=await caches.match?.(key);if(prior?.status===200)await c.put(key,prior)}return self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tanxiao-xuexi-review-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{
 if(e.data==='save18')e.waitUntil(fill([...CORE,...movies]).then(ok=>e.ports[0].postMessage(ok),()=>e.ports[0].postMessage(false)))
});
async function serve(req,key){
 const c=await caches.open(CACHE),cached=await c.match(key);
 if(!cached)return fetch(req);
 const range=req.headers.get('range');
 if(!range||!videos.has(key))return cached;
 const m=/^bytes=(\d*)-(\d*)$/.exec(range);
 if(!m||(!m[1]&&!m[2]))return fetch(req);
 const blob=await cached.blob(),size=blob.size;
 const start=m[1]?+m[1]:Math.max(0,size-Number(m[2]));
 const end=m[1]&&m[2]?Math.min(+m[2],size-1):size-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 return new Response(blob.slice(start,end+1),{status:206,headers:{'Accept-Ranges':'bytes','Content-Type':'video/mp4','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+size}})
}
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 const entry=req.mode==='navigate'&&[self.registration.scope,absolute('./index.html')].includes(url.origin+url.pathname);
 if(entry||staticFiles.has(url.href)||videos.has(url.href))e.respondWith(serve(req,entry?absolute('./index.html'):url.href))
});
