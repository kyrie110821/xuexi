'use strict';
(()=>{
const $=s=>document.querySelector(s);
const E=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const add=(p,...children)=>{p.append(...children);return p};
const btn=(text,fn,cls='')=>{const b=E('button',cls,text);b.type='button';b.addEventListener('click',fn);return b};
const fields=['id','subject','title','note','q','a'];
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const validNote=n=>record(n)&&fields.every(k=>typeof n[k]==='string')&&/^[A-Za-z0-9_-]{1,160}$/.test(n.id)&&['数学','英语'].includes(n.subject)&&n.title.length>0&&fields.every(k=>n[k].length<=100000);
const validNotes=ns=>Array.isArray(ns)&&ns.length<=10000&&ns.every(validNote)&&new Set(ns.map(n=>n.id)).size===ns.length;
const clean=n=>Object.fromEntries(fields.map(k=>[k,n[k]]));
const sig=n=>JSON.stringify(fields.slice(1).map(k=>n[k]));
const arrays=d=>['done','wrong','pending'].every(k=>d[k]===undefined||Array.isArray(d[k])&&d[k].every(x=>typeof x==='string'));
const seed=window.STUDY_DATA?.notes;
if(!validNotes(seed)){ $('#view').textContent='学习资料缺失或格式错误，请核对 study-data.js。';return; }
const key='zhixu-v1';
const blank=()=>({notes:seed.map(clean),done:[],wrong:[],pending:[],daily:{},words:{},seedVersion:5});
let data=blank(),raw=null,blocked=false,storageError=false;
const say=t=>{$('#notice').textContent=t};
function normalize(d){
 if(!record(d)||!validNotes(d.notes)||!arrays(d))throw Error('备份格式不正确，未覆盖数据。');
 const notes=d.notes.map(clean), ids=new Set(notes.map(n=>n.id));for(const n of seed)if(!ids.has(n.id))notes.push(clean(n));
 return {...d,notes,done:[...new Set(d.done||[])],wrong:[...new Set(d.wrong||[])],pending:[...new Set(d.pending||[])],daily:record(d.daily)?d.daily:{},words:record(d.words)?d.words:{}};
}
try{raw=localStorage.getItem(key);if(raw!==null)data=normalize(JSON.parse(raw));}catch(e){if(raw!==null){blocked=true;say('旧数据读取异常：原始记录未覆盖。请到“资料管理”导出原始备份。')}else{storageError=true;say('当前浏览器无法读取本地存储，请及时导出备份。')}}
function save(){if(blocked){say('旧资料尚未恢复；本次操作只在内存保存，请先导出原始备份。');return false;}try{localStorage.setItem(key,JSON.stringify(data));return true}catch(e){storageError=true;say('保存失败，请立即导出备份。');return false}}
const nav=[
 ['首页','home','学习总览'],['数学','math','高等数学'],['英语','english','专升本英语'],
 ['错题','bookmark','错题复习'],['专项','target','专项突破'],['公式','formula','公式手册'],
 ['单词','book','单词记忆'],['计划','calendar','每日计划'],['录题','add','手动录题'],['管理','folder','资料管理']
];
const paths={
 home:'M3 10 12 2.8 21 10v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2Z',
 math:'M3 13h3l3 7L13 5h8 M15 11l5 6m0-6-5 6',
 english:'M3 19 8 5l5 14m-8-5h6m5-6h5m-2.5-3v3m2 0c-.2 5-2.8 8-6 10m1.2-7q1.8 5 6 7',
 bookmark:'M7 3h10a2 2 0 0 1 2 2v16l-7-4.5L5 21V5a2 2 0 0 1 2-2Z',
 target:'M20.8 10a9 9 0 1 1-6.7-6.7 M17 12a5 5 0 1 1-5-5m0 5 9-9m-4 4V3m0 4h4',
 formula:'M3 15h4m-2-4h8M17 5c-3-2-5-1-6 3l-2.5 10C8 20 6 21 4 20m11-7 6 7m0-7-6 7',
 book:'M12 6C9 4 6 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2v15',
 calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-2v4m10-4v4M3 10h18m-14 4h1m4 0h1m4 0h.1M7 17h1m4 0h1',
 add:'M15 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8m-10 4 1-4 8-8 3 3-8 8Z',
 folder:'M2 7a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20',
 more:'M5 12h.1m6.9 0h.1m6.9 0h.1',
 arrow:'M4 12h16m-6-6 6 6-6 6',right:'M9 6l6 6-6 6',back:'M15 6 9 12l6 6',
 check:'M4 12.5 9 18 20 6',find:'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5',
 moon:'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5'
};
function icon(name){
 const ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 24 24');
 svg.setAttribute('aria-hidden','true');
 svg.setAttribute('class','icon '+name);
 path.setAttribute('d',paths[name]);
 svg.append(path);
 return svg;
}
const view=$('#view');
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const dateLabel=()=>new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'});
let page='首页',query='',opened=new Set(),previewUrl=null,selection=null,filter='全部';
function go(p){
 if(!nav.some(x=>x[0]===p))return;
 page=p;query='';selection=null;opened.clear();render();
 window.scrollTo(0,0);
 $('#heading').focus({preventScroll:true});
}
function openModal(body){
 $('#modalBody').replaceChildren(body);
 const m=$('#modal');
 m.setAttribute('aria-label',body.querySelector('h2')?.textContent||'学习工具');
 if(typeof m.showModal==='function')m.showModal();else m.setAttribute('open','');
}
function closeModal(){
 const m=$('#modal');
 if(typeof m.close==='function')m.close();else m.removeAttribute('open');
}
$('#closeModal').onclick=closeModal;
function navButton(n,short=false){
 const b=btn('',()=>{if($('#modal').hasAttribute('open'))closeModal();go(n[0])},'navbtn');
 add(b,icon(n[1]),E('span','',short?n[0]:n[2]));
 if(n[0]===page)b.setAttribute('aria-current','page');
 return b;
}
function more(){
 const box=E('div','tools');
 add(box,E('h2','','更多工具'),...nav.slice(4).map(n=>navButton(n)));
 openModal(box);
}
function navigation(){
 const r=$('#railNav'),t=$('#tabs');
 const rail=nav.map(n=>navButton(n));
 r.replaceChildren(...rail.slice(0,4),E('small','group','学习工具'),...rail.slice(4,8),E('small','group','个人资料'),...rail.slice(8));
 const extra=add(btn('',more,'navbtn'),icon('more'),E('span','','更多'));
 extra.setAttribute('aria-haspopup','dialog');
 if(nav.slice(4).some(n=>n[0]===page))extra.setAttribute('aria-current','page');
 t.replaceChildren(...nav.slice(0,4).map(n=>navButton(n,true)),extra);
}
function matches(n,q){return fields.some(k=>n[k].toLowerCase().includes(q))}
function openSearch(){
 const box=E('div','finder'),input=E('input'),list=E('div','results');
 input.type='search';input.placeholder='搜索专题、单词或公式';input.setAttribute('aria-label','搜索全部专题');
 const count=E('small','result-count');
 count.setAttribute('role','status');
 function fill(){
  const q=input.value.trim().toLowerCase();
  const found=data.notes.filter(n=>matches(n,q));
  count.textContent=found.length?'共 '+found.length+' 个专题':'没有匹配的专题，试试更短的关键词。';
  list.replaceChildren();
  let shown=0;
  function batch(){
   const slice=found.slice(shown,shown+24);
   for(const n of slice)add(list,topicRow(n,()=>{closeModal();openLesson(n)}));
   shown+=slice.length;
   if(shown<found.length){
    const next=btn('显示更多',()=>{next.remove();batch()});
    add(list,next);
   }
  }
  batch();
 }
 input.oninput=fill;
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)list.querySelector('button')?.click()};
 add(box,E('h2','','搜索学习室'),input,count,list);
 fill();openModal(box);input.focus();
}
add($('#find'),icon('find'),E('span','','搜索专题'),E('kbd','',/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K'));
$('#find').onclick=openSearch;
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!$('#modal').hasAttribute('open')){e.preventDefault();openSearch()}
});
function subjectIcon(key){
 const b=E('span','badge '+(key==='数学'?'blue':key==='英语'?'purple':'orange'));
 b.setAttribute('aria-hidden','true');
 if(key==='错题')add(b,icon('bookmark'));else b.textContent=key==='数学'?'∫':'Aa';
 return b;
}
function stat(key,title){
 const wrong=key==='错题';
 const ns=data.notes.filter(n=>wrong?data.wrong.includes(n.id):n.subject===key);
 const done=ns.filter(n=>data.done.includes(n.id)).length;
 const b=btn('',()=>go(key),'stat glass');
 const caption=wrong?(ns.length?'点击复习':'暂无收藏'):'已掌握 '+done+' 个';
 add(b,subjectIcon(key),add(E('div','stat-copy'),E('b','',title),
  E('span','metric',ns.length+(wrong?' 道错题':' 个专题')),E('small','',caption)),icon('right'));
 return b;
}
function topicRow(n,onOpen){
 const b=btn('',onOpen||(()=>openLesson(n)),'topic-row');
 const known=data.done.includes(n.id);
 const info=E('div','row-title');
 add(info,E('b','',n.title),E('small','',n.subject==='数学'?'高等数学':'专升本英语'));
 add(b,subjectIcon(n.subject),info);
 if(known)add(b,add(E('small','known'),icon('check'),'已掌握'));
 add(b,icon('right'));return b;
}
function spotlight(){
 const box=E('section','spotlight glass'),top=E('div','sectionTitle'),tabs=E('div','segment'),list=E('div','results');
 function fill(){
  for(const tab of tabs.children)tab.setAttribute('aria-pressed',String(tab.textContent===filter));
  const index=new Map(data.notes.map(n=>[n.id,n]));
  // New built-ins are appended to study-data.js. Never infer publication dates from a local import.
  const candidates=seed.slice().reverse().map(n=>index.get(n.id)).filter(n=>n&&(filter==='全部'||n.subject===filter));
  list.replaceChildren(...candidates.slice(0,4).map(n=>topicRow(n)));
 }
 for(const key of ['全部','数学','英语'])add(tabs,btn(key,()=>{filter=key;fill()}));
 add(top,E('h2','','最近更新'),tabs);
 fill();return add(box,top,list);
}
const tasks=[
 ['m1','导数公式与复合函数','s1','复习常用公式，再试一道乘积求导题。'],
 ['m2','分段函数求参数','histPiecewise01','先判断连续，再比较左右导数。'],
 ['m3','导数定义变形','v4derivativeShift','找到自变量的增量，再代入定义。'],
 ['e1','that / what / whether','v4thatWhat','先看从句缺不缺成分，再判断含义。'],
 ['e2','词汇自测','','先回忆词义，再翻开例句核对。'],
 ['w1','错题回顾','','重新做一遍收藏的题，再核对解析。']
];
function taskDone(id){return data.daily[today()]?.[id]===true}
function setTask(id,checked){
 const d=today();
 data.daily={...data.daily,[d]:{...(record(data.daily[d])?data.daily[d]:{}),[id]:checked}};
 save();
}
function launchTask(task){
 const [id,,topic]=task;
 if(!topic){go(id==='e2'?'单词':'错题');return}
 const n=data.notes.find(n=>n.id===topic);
 if(n)openLesson(n,id);else go('计划');
}
function home(){
 const count=tasks.filter(t=>taskDone(t[0])).length,next=tasks.find(t=>!taskDone(t[0]));
 const hero=E('section','hero glass'),copy=E('div','hero-copy');
 add(copy,add(E('div','eyebrow'),icon('calendar'),'今日计划',E('span','date',dateLabel())),
  E('h2','',next?next[1]:'今日计划已完成'),E('p','',next?next[3]:'六项任务都已完成，可以再复习一下错题。'));
 const start=add(btn(next?(count?'继续学习':'开始学习'):'复习错题',()=>next?launchTask(next):go('错题'),'primary'),icon('arrow'));
 add(copy,add(E('div','hero-actions'),start,btn('查看计划',()=>go('计划'),'secondary')));
 const ring=E('div','ring');
 ring.style.setProperty('--p',count/tasks.length*100+'%');
 const number=add(E('div','number'),E('b','',String(count)),E('span','','/ '+tasks.length));
 add(ring,add(E('div','lens'),number,E('small','','今日完成')));
 const stats=add(E('div','stats'),stat('数学','高等数学'),stat('英语','专升本英语'),stat('错题','错题本'));
 add(view,add(hero,copy,ring),stats,spotlight());
}
function openLesson(n,taskId=null){
 const origin=selection?.origin||{page,query,scroll:window.scrollY,expanded:new Set(opened)};
 selection={id:n.id,origin,taskId};
 page=n.subject;query='';opened.clear();opened.add(n.id);
 render();window.scrollTo(0,0);$('#heading').focus({preventScroll:true});
}
function detail(){
 const {id,origin,taskId}=selection;
 const n=data.notes.find(x=>x.id===id);
 const back=btn('',()=>{
  page=origin.page;query=origin.query;opened=origin.expanded;selection=null;render();window.scrollTo(0,origin.scroll);
 },'back');
 add(back,icon('back'),'返回'+nav.find(x=>x[0]===origin.page)[2]);
 add(view,back,lesson(n));
 if(taskId){
  const done=taskDone(taskId);
  const actions=E('div','actions');
  if(taskId==='m1'&&id==='s1'){
   const follow=data.notes.find(x=>x.id==='s2');
   if(follow)add(actions,btn('接着学复合函数',()=>openLesson(follow,taskId)));
  }
  add(actions,btn(done?'已完成 · 返回计划':'完成本项并查看计划',()=>{setTask(taskId,true);go('计划')},'primary'));
  add(view,actions);
 }
}
function toggle(n,k){data[k]=data[k].includes(n.id)?data[k].filter(id=>id!==n.id):[...data[k],n.id];save();render()}
const progress=new Map();
function lesson(n,formulaOnly=false){
 const box=E('article','lesson glass');add(box,E('div','label',n.subject+(data.done.includes(n.id)?' · 已掌握':'')),E('h3','',n.title));
 if(formulaOnly){add(box,E('p','copy',n.note));return box}
 const d=E('details');d.open=opened.has(n.id);d.addEventListener('toggle',()=>{if(d.open)opened.add(n.id);else opened.delete(n.id)});
 const sol=E('details');sol.open=opened.has(n.id+':a');sol.addEventListener('toggle',()=>{if(sol.open)opened.add(n.id+':a');else opened.delete(n.id+':a')});
 add(sol,E('summary','','查看逐步解析、易错点及同类练习'));
 const lines=n.a.split(/\r?\n/).filter(v=>v.trim());
 const answer=E('div','steps');
 add(sol,answer);
 if(lines.length<2)add(answer,E('p','copy',n.a));
 else {
  let count=Math.min(lines.length,progress.get(n.id)||1);
  const status=E('small'), controls=E('div','actions');
  status.setAttribute('aria-live','polite');
  const next=btn('',()=>show(count===lines.length?1:count+1),'primary');
  const all=btn('看全部',()=>show(lines.length));
  add(sol,status,add(controls,next,all));
  function show(k){
   if(k<count)answer.replaceChildren();
   count=k;
   progress.set(n.id,k);
   while(answer.childElementCount<k){
    const row=E('p','copy',lines[answer.childElementCount]);
    add(answer,row);
    if(sol.open&&k<lines.length&&row.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
     row.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:200});
   }
   status.textContent='已展开 '+k+' / '+lines.length+' 段';
   next.textContent=k===lines.length?'从头复习':'下一步';
   all.style.display=k===lines.length?'none':'';
  }
  show(count);
 }
 add(d,E('summary','','知识讲解与适用条件'),E('p','copy',n.note),E('div','question',n.q),sol);
 const actions=E('div','actions');add(actions,btn(data.done.includes(n.id)?'取消掌握':'标为已掌握',()=>toggle(n,'done'),data.done.includes(n.id)?'':'primary'),btn(data.wrong.includes(n.id)?'移出错题':'加入错题',()=>toggle(n,'wrong')),btn('编辑本地笔记',()=>edit(n)));
 add(box,d,actions);return box;
}
function list(ns,formula=false){const input=E('input');input.type='search';input.placeholder='搜索标题、公式、单词…';input.setAttribute('aria-label','搜索学习内容');input.value=query;const bar=add(E('div','search'),input);const list=E('div','stack');function fill(){list.replaceChildren();const q=query.trim().toLowerCase(),matches=ns.filter(n=>fields.some(k=>n[k].toLowerCase().includes(q)));if(!matches.length)add(list,E('div','empty glass',page==='错题'&&!q?'还没有收藏的错题。在数学或英语专题里点“加入错题”，就能在这里复习。':'没有匹配的资料。'));else add(list,...matches.map(n=>lesson(n,formula)));}
 input.oninput=()=>{query=input.value;fill()};add(view,bar,list);fill();}
function words(){const entries=[['work','工作（通常不可数）；作品（可数）','I have much work to do.'],['loan','贷款；借出','She took out a loan.'],['borrow','借入','I borrowed a book from her.'],['lend','借出','He lent a pen to me.'],['journal','期刊；日记','She keeps a journal.'],['study','学习；研究','He studies English every day.'],['timely','及时的（形容词）','Thank you for your timely help.'],['in time','及时，来得及','We arrived in time to catch the train.'],['on time','准时','The train left on time.'],['whether','是否','I wonder whether she will come.']];
 const grid=E('div','grid');for(const [w,m,ex] of entries){const c=E('div','word glass'),hidden=E('div');hidden.hidden=true;add(hidden,E('div','meaning',m),E('p','copy',ex));const reveal=btn('翻开释义',()=>{hidden.hidden=!hidden.hidden;reveal.textContent=hidden.hidden?'翻开释义':'隐藏释义'});const learned=btn(data.words[w]?'取消已记':'已记住',()=>{data.words={...data.words,[w]:!data.words[w]};save();learned.textContent=data.words[w]?'取消已记':'已记住'});add(c,E('h3','',w),hidden,add(E('div','actions'),reveal,learned));add(grid,c)}add(view,grid)}
function plan(){
 const p=E('div','panel glass'),totals=E('h2');
 const update=()=>{totals.textContent='今日已完成 '+tasks.filter(t=>taskDone(t[0])).length+' / '+tasks.length};
 update();add(p,E('small','',dateLabel()),totals);
 for(const task of tasks){
  const [id,title]=task,row=E('div','checkrow'),c=E('input');
  c.type='checkbox';c.id='plan-'+id;c.checked=taskDone(id);
  const label=E('label','',title);label.htmlFor=c.id;
  c.onchange=()=>{setTask(id,c.checked);update()};
  add(p,add(row,c,label,btn('打开',()=>launchTask(task))));
 }
 add(view,p);
}
function inputField(parent,title,value='',multiline=false){const label=E('label','',title),el=E(multiline?'textarea':'input');el.value=value;el.setAttribute('aria-label',title);add(parent,label,el);return el}
function edit(n){const form=E('div','stack');add(form,E('h2','','编辑本地学习笔记'));const title=inputField(form,'专题名称',n.title),note=inputField(form,'知识讲解',n.note,true),q=inputField(form,'练习题',n.q,true),a=inputField(form,'解析',n.a,true);add(form,btn('保存本地修改',()=>{progress.delete(n.id);const next={...n,title:title.value.trim(),note:note.value,q:q.value,a:a.value};if(!validNote(next)){say('笔记格式不正确。');return}data.notes=data.notes.map(x=>x.id===n.id?next:x);save();$('#closeModal').click();render()},'primary'));openModal(form)}
function capture(){const p=E('div','panel glass');add(p,E('h2','','手动录题'),E('p','muted','图片仅在当前设备预览，不上传。尚未连接 AI 自动识题；请手动填写题目和解析。'));const file=E('input','file');file.type='file';file.accept='image/*';file.setAttribute('aria-label','选择题目图片');const img=E('img','preview');img.alt='题目图片预览';img.hidden=true;file.onchange=()=>{if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=null;img.hidden=true;img.removeAttribute('src');const f=file.files[0];if(!f)return;if(!f.type.startsWith('image/')||f.size>15*1024*1024){say('请选择15MB以内的图片');file.value='';return}previewUrl=URL.createObjectURL(f);img.src=previewUrl;img.hidden=false};const select=E('select');select.setAttribute('aria-label','学科');for(const s of ['数学','英语']){const o=E('option','',s);o.value=s;add(select,o)}add(p,file,img,E('label','','学科'),select);
 const title=inputField(p,'专题名称'),note=inputField(p,'知识点与使用条件','',true),q=inputField(p,'题目文字','',true),a=inputField(p,'详细解析','',true);
 add(p,btn('保存新题',()=>{const n={id:'local-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),subject:select.value,title:title.value.trim(),note:note.value,q:q.value,a:a.value};if(!validNote(n)||!n.q.trim()){say('请填写标题和题目。');return}data.notes.push(n);save();go(n.subject)},'primary'));add(view,p);}
function download(value,name){const url=URL.createObjectURL(new Blob([value],{type:'application/json'}));const a=E('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function readFile(el){const f=el.files[0];if(!f||f.size>10*1024*1024)throw Error('请选择10MB以内的JSON文件');return JSON.parse(await f.text())}
function manage(){const p=E('div','panel glass');add(p,E('h2','','导入与备份'),E('p','muted','数据只保存在当前设备。跨设备请导出并手动导入；切勿将个人备份提交到公开仓库。'));
 add(p,btn('导出完整学习备份',()=>download(JSON.stringify(data,null,2),'tanxiao-backup.json'),'primary'),btn('导出专题资料',()=>download(JSON.stringify({notes:data.notes},null,2),'tanxiao-notes.json')));
 if(blocked)add(p,E('p','','旧存储异常，已保护原数据。'),btn('导出旧原始数据',()=>download(raw,'tanxiao-original-recovery.json')),btn('已保存旧备份，允许写入当前资料',()=>{if(confirm('确认已经保存原始备份？')){blocked=false;save();render()}}));
 const merge=E('input','file');merge.type='file';merge.accept='.json,application/json';merge.setAttribute('aria-label','增量导入 JSON');merge.onchange=async()=>{try{if(blocked)throw Error('先备份异常旧数据');const d=await readFile(merge);if(!record(d)||!validNotes(d.notes))throw Error('资料格式或ID不合法');const ids=new Set(data.notes.map(n=>n.id)),seen=new Set(data.notes.map(sig));let added=0;for(const v of d.notes){const n=clean(v),s=sig(n);if(seen.has(s))continue;if(ids.has(n.id)){const base=n.id.slice(0,135);let i=1;while(ids.has(base+'-update-'+i))i++;n.id=base+'-update-'+i;}data.notes.push(n);ids.add(n.id);seen.add(s);added++;}if(added)save();say('新增 '+added+' 条；保留旧资料并跳过重复。');render()}catch(e){say('导入失败：'+e.message)}finally{merge.value=''}};
 const restore=E('input','file');restore.type='file';restore.accept='.json,application/json';restore.setAttribute('aria-label','恢复完整备份');restore.onchange=async()=>{try{if(blocked)throw Error('先备份异常旧数据');const d=normalize(await readFile(restore));if(confirm('恢复会替换当前个人进度和本地笔记。确认已导出当前备份？')){data=d;progress.clear();save();say('备份已恢复，缺失的内置专题已补回。');render()}}catch(e){say('恢复失败：'+e.message)}finally{restore.value=''}};
 add(p,E('label','','增量导入（不覆盖旧资料）'),merge,E('label','','恢复完整备份（确认后替换）'),restore);
 const info=E('div','panel glass');add(info,E('h2','','应用安装'),E('p','copy','正式 HTTPS 部署后，在 iPhone / iPad Safari 中点击分享 → 添加到主屏幕。首次成功缓存后可尝试离线学习。当前为本地数据模式，不提供云端账号或自动识题。'),E('p','muted','内置 '+seed.length+' 个专题，新增专题可在首页查看。'),E('p','muted','历史待补录题：'+data.pending.length+' 条（仅显示导入到本设备的记录）。'));add(view,p,info)}
function render(){if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null}navigation();$('#heading').textContent=nav.find(n=>n[0]===page)[2];view.replaceChildren();if(selection)detail();else if(page==='首页')home();else if(page==='数学'||page==='英语')list(data.notes.filter(n=>n.subject===page));else if(page==='错题')list(data.notes.filter(n=>data.wrong.includes(n.id)));else if(page==='专项')list(data.notes.filter(n=>n.id.startsWith('hist')||n.id.startsWith('v4')));else if(page==='公式')list(data.notes.filter(n=>n.subject==='数学'),true);else if(page==='单词')words();else if(page==='计划')plan();else if(page==='录题')capture();else manage();}
const system=matchMedia('(prefers-color-scheme: dark)');
function setTheme(){
 const dark=document.documentElement.dataset.theme==='dark';
 const label=dark?'切换到浅色模式':'切换到深色模式';
 $('#theme').setAttribute('aria-label',label);$('#theme').title=label;
 $('#theme').replaceChildren(icon(dark?'sun':'moon'));
 $('meta[name="theme-color"]').content=dark?'#0e1933':'#dcecff';
}
$('#theme').onclick=()=>{
 const v=$('#theme').querySelector('.moon')?'dark':'light';
 document.documentElement.dataset.theme=v;
 try{localStorage.setItem('tanxiao-glass-theme',v)}catch{}
 setTheme();
};
system.addEventListener?.('change',()=>{try{if(localStorage.getItem('tanxiao-glass-theme'))return}catch{} document.documentElement.dataset.theme=system.matches?'dark':'light';setTheme()});
setTheme();
let renderedDate=today();
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&renderedDate!==today()){
  renderedDate=today();
  if(page==='首页'||page==='计划')render();
 }
});
render();if(!blocked&&!storageError)save();
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('./sw.js').catch(()=>say('网页可用，但离线缓存暂未就绪。'));
})();