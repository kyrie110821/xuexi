import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const scope='https://example.org/xuexi/',events={},cache=new Map(),r=x=>new URL(x,scope).href;
const self={registration:{scope},location:new URL(scope),addEventListener:(k,v)=>events[k]=v,skipWaiting(){}};
const caches={open:async()=>({match:k=>cache.get(k)?.clone(),async addAll(a){for(const q of a)cache.set(q.url,new Response(fs.readFileSync(new URL(q.url).pathname.slice(7))))}})};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches,Response,Request,URL,fetch(){throw Error('offline')}});
let pending;
events.install({waitUntil:x=>pending=x});await pending;
let ok;events.message({data:'save18',ports:[{postMessage:v=>ok=v}],waitUntil:x=>pending=x});await pending;assert.equal(ok,true);
const get=async(url,range)=>{let res;events.fetch({request:{method:'GET',mode:'navigate',url:r(url),headers:new Headers(range?{range}:{})},respondWith:x=>res=x});return res};
const page=await(await get('./?utm_source=chatgpt.com')).text();
for(const m of page.matchAll(/(?:href|src)="(\.\/[^"]+)"/g))assert.equal((await get(m[1])).status,200,m[1]);
for(const video of ['math','reading']){
 const file='./media/'+video+'-01.mp4',url=file+'?v=16',buf=fs.readFileSync(file);
 for(const [range,l,h] of [['bytes=0-1',0,2],['bytes=123-',123,buf.length],['bytes=-250',buf.length-250,buf.length]]){
  const x=await get(url,range);assert.equal(x.status,206);assert.deepEqual(Buffer.from(await x.arrayBuffer()),buf.subarray(l,h))
 }
 assert.equal((await get(url,'bytes=9000000-')).status,416)
}
console.log('PASS cached entry, assets and offline video seek',cache.size);
