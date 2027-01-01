import {Window} from 'happy-dom';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const w=new Window({url:'https://localhost/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true,disableIframePageLoading:true}});
const d=w.document,read=f=>fs.readFileSync(f,'utf8');
d.write(read('index.html').replace(/<script[\s\S]*?<\/script>/g,'').replace(/<link[^>]*>/g,''));
let id=0,callbacks=new Map(),tick=(time)=>{const pending=[...callbacks.values()];callbacks.clear();pending.forEach(fn=>fn(time))};
w.requestAnimationFrame=fn=>{callbacks.set(++id,fn);return id};
w.cancelAnimationFrame=i=>callbacks.delete(i);
const observers=new Set();
w.IntersectionObserver=class{
 constructor(fn){this.fn=fn}
 observe(){observers.add(this)}
 disconnect(){observers.delete(this)}
};
const at=(sel)=>{let e=d.querySelector(sel);assert.ok(e,sel);return e};
const click=sel=>at(sel).click();
for(const f of ['study-data.js','guides.js','motion.js','english-data.js','scenes.js','conversation.js','exam-data.js','exam.js','english.js','tutor-data.js','tutor.js','hero-bank.js','math-start.js','derivatives.js','hero.js','app.js'])w.eval(read(f));
const t=s=>{const b=[...d.querySelectorAll('button')].find(b=>b.textContent.trim()===s&&!b.disabled);assert.ok(b,s);b.click()};
t('数学');t('导数公式速查');
let count=0;
for(const name of ['基本公式','运算法则','复合函数','常见题型']){
 t(name);const a=d.querySelectorAll('.derivative section');count+=a.length;
 for(const el of a){assert.ok(el.querySelector('math'));assert.equal(el.querySelectorAll('details').length,2)}
}
assert.equal(count,17);
const search=at('.derivative input');search.value='根号';search.oninput();assert.ok(at('.derivative section').textContent.includes('平方根'));
t('‹ 返回数学');t('今日闯关');
const bank=[...w.heroBank(),...w.mathStart,...w.zjDerivative];assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);
const db=()=>JSON.parse(w.localStorage.getItem('zhixu-v1')).hero;
for(const q of bank){
 assert.ok(q.steps.every(Boolean)&&q.steps.length>=4);
 if(q.options){assert.ok(q.options[q.answer]);assert.equal(new Set(q.options).size,q.options.length)}else assert.ok(q.model)
}
assert.ok(at('.hrq').textContent.includes('NBA'));click('.hropts button');t('提交答案');assert.ok(db().wrong.g0);t('查看解析');assert.match(at('.hrfeedback').textContent,/不定式/);
t('错题本');t('重新练习');click('.hropts button:nth-child(3)');t('提交答案');assert.equal(db().wrong.g0,false);
t('今日闯关');t('下一题');t('上一题');assert.ok(at('.hrq').textContent.includes('回答正确'));
for(const g of new Set(bank.map(q=>q.group))){
 t(g);let a=bank.filter(q=>q.group===g);
 for(let i=0;i<a.length;i++){
  const q=a[i],sel=at('.hrq select');sel.value=String(i);sel.onchange();
  assert.equal(at('.hrq h3').textContent,q.prompt);
  if(!db().done[q.id]){
   if(q.options)click('.hropts button:nth-child('+(q.answer+1)+')');
   else{const el=at('.hrq textarea');el.value=q.model;el.oninput()}
   t('提交答案')
  }
  t('查看解析');assert.ok(at('.hrfeedback').textContent.includes(q.steps[2]));
 }
}
assert.equal(Object.keys(db().done).length,bank.length);
t('限时模拟');t('开始计时');click('.hropts button');t('提交答案');assert.ok(![...d.querySelectorAll('.hrq button')].some(b=>b.textContent==='查看解析'));t('学习报告');t('拍照学习');
let stopped=false;Object.defineProperty(w.navigator,'mediaDevices',{value:{getUserMedia:async()=>({getTracks:()=>[{stop:()=>stopped=true}]})}});
at('.hr video').play=async()=>{};t('开启摄像头');await new Promise(r=>setTimeout(r,10));t('语法');assert.ok(stopped);
t('视频课堂');assert.ok(at('video').src.includes('reading-01'));t('数学导数');assert.ok(at('video').src.includes('math-01'));t('‹ HeroLingo');assert.ok(at('.hr'));
console.log('PASS',bank.length,'questions, explanations, retry, reports, exam isolation, mocked camera cleanup and videos');
w.disposeHero();await w.happyDOM.abort();
