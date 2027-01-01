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
for(const f of ['study-data.js','guides.js','motion.js','english-data.js','scenes.js','conversation.js','exam-data.js','exam.js','english.js','tutor-data.js','tutor.js','app.js'])w.eval(read(f));
const tap=x=>{const b=[...d.querySelectorAll('.coach button')].find(b=>b.textContent.trim()===x);assert.ok(b,x);b.click()},msg=()=>at('.enpane').textContent;
const t=x=>{const b=[...d.querySelectorAll('.tutor button')].find(b=>b.textContent.trim()===x);assert.ok(b,x);b.click()};
const db=()=>JSON.parse(w.localStorage.getItem('zhixu-v1')).tutor;
const pick=(l,idx,m)=>{const label=l[m][1][idx];t(label)};
// Run from the repository root with Node 24 and happy-dom 20.
const lessons=w.tutorLessons;
assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length);
assert.equal(d.documentElement.dataset.interface,'liquid');
for(const theme of ['light','dark','hud','strike','liquid']){
 click('#theme');click('[data-mode="'+theme+'"]');assert.equal(d.documentElement.dataset.interface,theme);
}
const open=l=>[...d.querySelectorAll('.t-list .t-item')].find(b=>b.querySelector('b').textContent===l.topic).click();
click('#theme');click('.quiet-choice');
assert.ok(d.documentElement.classList.contains('quiet'));
assert.equal(w.localStorage.getItem('tx-quiet'),'1');
click('.quiet-choice');click('#closeModal');
assert.equal(d.documentElement.classList.contains('quiet'),false);
for(const l of lessons){
 assert.ok(w.STUDY_DATA.notes.some(n=>n.id===l.note));
 for(const q of [l.q,l.transfer]){
  assert.equal(q[1].length,4);assert.equal(new Set(q[1]).size,4);
  assert.ok(Number.isInteger(q[2])&&q[2]>=0&&q[2]<4);
  assert.ok(q[3].length===4&&q[3].every(Boolean));
 }
 open(l);
 if(l===lessons[0]){
  const before=at('.t-question'),record=JSON.stringify(db());
  for(const theme of ['dark','liquid']){
   click('#theme');click('[data-mode="'+theme+'"]');
   assert.equal(at('.t-question'),before);assert.equal(JSON.stringify(db()),record);
   assert.equal(w.localStorage.getItem('tanxiao-interface-v15'),theme);
  }
 }
 assert.equal(at('.t-question').textContent,l.q[0]);
 assert.ok(at('.t-hint p').textContent);
 pick(l,l.q[2],'q');
 t('‹ 课程目录');
 assert.equal(at('.tutor-hero h2').textContent,l.topic);
 t('进入课堂  →');
 assert.equal(at('.t-question').textContent,l.transfer[0]);
 const i=(l.transfer[2]+1)%4;
 pick(l,i,'transfer');
 assert.equal(at('.t-wrong').textContent,l.transfer[1][i]);
 assert.equal(at('.t-correct').textContent,l.transfer[1][l.transfer[2]]);
 assert.ok(at('.t-feedback').textContent.includes(l.transfer[3][i]));
 t('分析');assert.ok(at('.t-card').textContent.includes(l.transfer[0]));
 t('学习');t('进入课堂  →');t('下一步');t('‹ 课程目录');t('进入课堂  →');
 assert.equal(at('.t-board h3').textContent,l.steps[1][0]);
 t('我懂了，试一道新题');pick(l,l.transfer[2],'transfer');
 assert.equal(db().records[l.id].master,true);assert.ok(db().records[l.id].due>Date.now());
 assert.ok(!db().resume[l.id]);t('查看推荐课程');
}
assert.equal(at('.hud-dial b').textContent,'100%');
assert.equal(at('.liquid-meter').style.getPropertyValue('--filled'),'100%');
click('.progress-link'); assert.match(at('.t-card').textContent,/我的学习情况/);
t('视频');assert.equal(d.querySelectorAll('.chapters button').length,5);
t('数学导数');assert.equal(d.querySelectorAll('.chapters button').length,6);
const video=at('video');video.play=async()=>{};click('.chapters button:nth-child(3)');assert.equal(video.currentTime,16);
video.ontimeupdate();assert.equal(db().media.derivative,16);
t('资料');const a=at('textarea');a.value='求导数，切线与极值。Only when 倒装。<img src=x>';
t('识别并加入本机资料');assert.equal(d.querySelectorAll('.t-imported button').length,4);
assert.equal(d.querySelectorAll('.t-imported img').length,0);
console.log('PASS',lessons.length,'lessons, all themes, paired exercises, mistaken choices, continuity, mastery, chapters, multiple matches');
await w.happyDOM.abort();
