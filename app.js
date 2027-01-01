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
 ['首页','home','升本英语'],['数学','math','高等数学'],['英语','english','英语专题'],
 ['错题','bookmark','错题复习'],['专项','target','专项突破'],['公式','formula','公式手册'],
 ['单词','book','单词记忆'],['计划','calendar','每日计划'],['录题','add','手动录题'],['管理','folder','资料管理'] ,['动画','target','数学动画'],['课堂','home','智能课堂']
];
const paths={
 sliders:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 chart:'M4 20v-6m8 6V4m8 16V9',
 play:'M9 7.5v9l7-4.5z M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
 stack:'m2 8 10-5 10 5-10 5z M3 12l9 5 9-5 M3 16l9 5 9-5',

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
const motion=window.StudyMotion;
if(motion){
 const quiet=$('#motion-toggle');
 quiet.hidden=false;quiet.onclick=motion.toggleQuiet;motion.setQuiet();
}
function animateIn(node,frames,duration=300){
 if(!node?.animate||!motion||motion.still())return;
 node.animate(frames,{duration,easing:'cubic-bezier(.2,.7,.25,1)'});
}
function enterPage(){
 animateIn(view,[{opacity:.45,transform:'translateY(8px)'},{opacity:1,transform:'none'}],270);
}
function demoLink(parent,id){
 if(!motion||id===undefined)return;
 const b=btn('看动态演示',()=>motion.open(id,openModal),'demo-link');
 b.setAttribute('aria-haspopup','dialog');
 b.prepend(icon('target'));
 add(parent,b);
}

const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const dateLabel=()=>new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'});
let page=window.HeroLingo&&window.heroBank&&window.zjPack?'HeroLingo':'课堂',query='',opened=new Set(),previewUrl=null,selection=null,filter='全部';
function go(p){
 if(!['HeroLingo','视频'].includes(p)&&!nav.some(x=>x[0]===p))return;
 page=p;query='';selection=null;opened.clear();render();enterPage();
 window.scrollTo(0,0);
 $('#heading').focus({preventScroll:true});
}
function openModal(body){
 if(!body.classList.contains('lab-popup'))motion?.pause();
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
 add(b,icon(n[1]),E('span','',short?(n[0]==='首页'?'升本':n[0]==='英语'?'英语':n[0]):n[2]));
 if(n[0]===page)b.setAttribute('aria-current','page');
 return b;
}
function more(){
 const box=E('div','tools');
 add(box,E('h2','','更多工具'),...[nav[0],...nav.slice(3)].filter(n=>n[0]!=='公式'&&n[0]!=='课堂').map(n=>navButton(n)));
 openModal(box);
}
function navigation(){
 const r=$('#railNav'),t=$('#tabs');
 const previous=t.querySelector('[aria-current=page]')?.getBoundingClientRect();
 const rail=nav.map(n=>navButton(n));
 r.replaceChildren(rail[rail.length-1],...rail.slice(0,4),E('small','group','学习工具'),...rail.slice(4,8),E('small','group','个人资料'),...rail.slice(8,-1));
 const extra=add(btn('',more,'navbtn'),icon('more'),E('span','','更多'));
 extra.setAttribute('aria-haspopup','dialog');
 if([nav[0],...nav.slice(3)].filter(n=>n[0]!=='公式'&&n[0]!=='课堂').some(n=>n[0]===page))extra.setAttribute('aria-current','page');
 t.replaceChildren(...[nav[nav.length-1],nav[1],nav[2],nav[5]].map(n=>navButton(n,true)),extra);
 const target=t.querySelector('[aria-current=page]');
 if(previous?.width&&target){
  const dx=previous.left-target.getBoundingClientRect().left;
  if(dx)animateIn(target,[{transform:'translateX('+dx+'px)',opacity:.4},{transform:'translateX(0)',opacity:1}],240);
 }
}
function matches(n,q){return fields.some(k=>n[k].toLowerCase().includes(q))||Boolean(guideOf(n)?.join(' ').toLowerCase().includes(q))}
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
 const card=motion?motion.home(()=>go('公式')):btn('进入公式手册',()=>go('公式'),'primary');
 add(view,card);
}
function openLesson(n,taskId=null){
 const origin=selection?.origin||{page,query,scroll:window.scrollY,expanded:new Set(opened)};
 selection={id:n.id,origin,taskId};
 page=n.subject;query='';opened.clear();
 render();enterPage();window.scrollTo(0,0);$('#heading').focus({preventScroll:true});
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
function lesson(n){
 const box=E('article','lesson glass');add(box,E('div','label',n.subject+(data.done.includes(n.id)?' · 已掌握':'')),E('h3','',n.title));
 const guide=guideOf(n);
 if(guide){
  add(box,E('h2','plain-title',guide[0]),E('p','plain-example',guide[1]));
 }

 const d=E('details','reference');d.open=opened.has(n.id);d.addEventListener('toggle',()=>{if(d.open)opened.add(n.id);else opened.delete(n.id)});
 const sol=E('details');sol.open=opened.has(n.id+':a');sol.addEventListener('toggle',()=>{if(sol.open)opened.add(n.id+':a');else opened.delete(n.id+':a')});
 add(sol,E('summary','','看分步解答'));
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
    if(sol.open&&k<lines.length&&row.animate&&motion&&!motion.still())
     row.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:200});
   }
   status.textContent='已展开 '+k+' / '+lines.length+' 段';
   next.textContent=k===lines.length?'从头复习':'下一步';
   all.style.display=k===lines.length?'none':'';
  }
  show(count);
 }
 add(d,E('summary','','看完整笔记和使用条件'),E('p','copy',n.note));
 add(box,E('div','question',n.q));
 if(guide)add(box,add(E('details','hint'),E('summary','','不知道怎么开始？'),E('p','',guide[2])));
 add(box,sol);

 const visual={s0:1,s1:3,s6:3,s8:2,s15:3,s17:2,v4derivativeShift:2};
 if(guide&&Object.hasOwn(visual,n.id))demoLink(box,visual[n.id]);
 const actions=E('div','actions');add(actions,btn(data.done.includes(n.id)?'取消掌握':'标为已掌握',()=>toggle(n,'done'),data.done.includes(n.id)?'':'primary'),btn(data.wrong.includes(n.id)?'移出错题':'加入错题',()=>toggle(n,'wrong')),btn('编辑本地笔记',()=>edit(n)));
 add(box,d,actions);return box;
}
const cursor=new Map();
const originals=new Map(seed.map(n=>[n.id,n]));
function guideOf(n){
 const original=originals.get(n.id);
 return original&&sig(n)===sig(original)?window.StudyGuides?.[n.id]:null;
}
function schoolWords(){
 const body=E('div','vocab-help');
 add(body,E('h2','','这些符号怎么读？'));
 const items=[
  ['x 和 y','x 是你填进去的数，y 是算出来的数。比如 y = x + 1，填 3 得 4。'],
  ['f(x)　读作 f 在 x 处的值','f 是一条计算规则。若 f(x) = x²，把 3 放进去，f(3) 就是 9。'],
  ['2x 和 x²','2x 是两个 x 相加，x² 是两个 x 相乘。x = 3 时，前者等于 6，后者等于 9。'],
  ['√ 和 | |','√9 问哪个非负数自乘得 9，答案为 3。|−3| 问 −3 离 0 多远，也是 3。'],
  ['→、≈、≠','→ 表示靠近，≈ 表示大约等于，≠ 表示不相等。π ≈ 3.14。'],
  ['lim　极限','x 一直靠近 2，x + 1 就一直靠近 3。这里要找的目标是 3。'],
  ['h 和 Δx','都可以表示 x 变化了多少。从 3 到 3.1，变化量就是 0.1。'],
  ['f′(x)、y′ 和 dy/dx','都可以表示导数。想象骑车时看速度表，读数告诉你此刻路程增加得有多快。再求一次导数，就用两个小撇号。'],
  ['sin、cos 和 tan','读作正弦、余弦和正切。在半径为 1 的圆上，从正右方逆时针转，点的高度是正弦，横坐标是余弦。正切是正弦除以余弦，余弦不能为 0。'],
  ['e 和 ln','e 是一个固定的数，约为 2.718。ln 是以 e 为底的对数。ln e 等于 1，因为 e 的 1 次方就是 e。'],
  ['∫ 和 dx','∫ 读作积分。可以想成把很多极细的小条加起来。dx 说明沿着 x 这个方向切。'],
  ['什么时候能用这个式子？','这叫定义域。比如 1/x 的分母不能是 0，所以 x 可以取除 0 外的实数。']
 ];
 for(const [title,note] of items)add(body,add(E('details'),E('summary','',title),E('p','',note)));
 openModal(body);
}
function deck(parent,key,items,renderItem,emptyText,unit='题'){
 parent.replaceChildren();
 if(!items.length){add(parent,E('p','empty',emptyText));return}
 let index=Math.min(cursor.get(key)||0,items.length-1);
 const intro=E('div','deck-top'),select=E('select','deck-select'),body=E('div','deck-body');
 select.setAttribute('aria-label','选择学习内容');
 for(const [i,item] of items.entries()){
  const opt=E('option','',(i+1)+' / '+items.length+'　'+item.name);opt.value=i;add(select,opt);
 }
 const prev=btn('上一'+unit,()=>load(index-1,true),'previous-class');
 const next=btn('下一'+unit+' →',()=>load(index+1,true),'primary next-class');
 const navigation=add(E('div','class-navigation'),prev,next);
 add(intro,select);
 if(page==='数学'||page==='公式'||page==='专项')add(intro,btn('符号怎么读',schoolWords,'symbol-help'));
 else if(page==='英语')add(intro,btn('背单词',()=>go('单词'),'symbol-help'));
 function load(i,focus){
  if(i<0||i>=items.length)return;
  index=i;cursor.set(key,i);select.value=String(i);
  prev.disabled=i===0;next.disabled=i===items.length-1;
  body.replaceChildren(renderItem(items[i].obj));
  if(focus){window.scrollTo(0,0);select.focus({preventScroll:true});enterPage()}
 }
 select.onchange=()=>load(+select.value,true);
 add(parent,intro,body,navigation);
 load(index,false);
}
function list(ns){
 const input=E('input');
 input.type='search';input.placeholder='搜题目、公式或单词';input.setAttribute('aria-label','搜索学习内容');input.value=query;
 const list=E('div','reader');
 function fill(){
  const q=query.trim().toLowerCase();
  const hits=ns.filter(n=>matches(n,q)).map(n=>({name:n.title,obj:n}));
  deck(list,page,hits,n=>lesson(n),page==='错题'&&!q?'还没有收藏的错题。点题目下方的“加入错题”，以后就可以在这里复习。':'没找到相关题目，试试更短的词。');
 }
 input.oninput=()=>{query=input.value;cursor.delete(page);fill()};
 add(view,add(E('div','search'),input),list);fill();
}
function words(){const entries=[['work','工作（通常不可数）；作品（可数）','I have much work to do.'],['loan','贷款；借出','She took out a loan.'],['borrow','借入','I borrowed a book from her.'],['lend','借出','He lent a pen to me.'],['journal','期刊；日记','She keeps a journal.'],['study','学习；研究','He studies English every day.'],['timely','及时的（形容词）','Thank you for your timely help.'],['in time','及时，来得及','We arrived in time to catch the train.'],['on time','准时','The train left on time.'],['whether','是否','I wonder whether she will come.']];
 const grid=E('div','reader');deck(grid,'单词',entries.map(x=>({name:x[0],obj:x})),([w,m,ex])=>{const c=E('div','word glass'),hidden=E('div');hidden.hidden=true;add(hidden,E('div','meaning',m),E('p','copy',ex),E('p','muted',['我有很多工作要做。','她贷了一笔款。','我从她那里借来一本书。','他借给我一支笔。','她有写日记的习惯。','他每天学英语。','谢谢你及时帮忙。','我们来得及赶上火车。','火车准点开走了。','我想知道她会不会来。'][entries.findIndex(v=>v[0]===w)]));const reveal=btn('翻开释义',()=>{hidden.hidden=!hidden.hidden;reveal.textContent=hidden.hidden?'翻开释义':'隐藏释义';if(!hidden.hidden)animateIn(hidden,[{transform:'perspective(360px) rotateX(-32deg)',opacity:.15},{transform:'perspective(360px) rotateX(0deg)',opacity:1}])});const learned=btn(data.words[w]?'取消已记':'已记住',()=>{data.words={...data.words,[w]:!data.words[w]};save();learned.textContent=data.words[w]?'取消已记':'已记住'});add(c,E('h3','',w),hidden,add(E('div','actions'),reveal,learned));return c},'没有单词','词');add(view,grid)}
function plan(){
 const p=E('div','panel glass'),totals=E('h2');
 const meter=E('div','plan-progress'),fill=E('i');
 add(meter,fill);meter.setAttribute('aria-hidden','true');
 totals.setAttribute('role','status');
 const update=()=>{
  const completed=tasks.filter(t=>taskDone(t[0])).length;
  totals.textContent='今日已完成 '+completed+' / '+tasks.length;
  fill.style.transform='scaleX('+completed/tasks.length+')';
 };
 update();add(p,E('small','',dateLabel()),totals,meter);
 for(const task of tasks){
  const [id,title]=task,row=E('div','checkrow'),c=E('input');
  c.type='checkbox';c.id='plan-'+id;c.checked=taskDone(id);
  const label=E('label','',title);label.htmlFor=c.id;
  c.onchange=()=>{setTask(id,c.checked);update();if(c.checked)animateIn(c,[{transform:'scale(.8)'},{transform:'scale(1.22)'},{transform:'scale(1)'}])};
  add(p,add(row,c,label,btn('打开',()=>launchTask(task))));
 }
 add(view,p,add(E('div','stats'),stat('数学','高等数学'),stat('英语','专升本英语'),stat('错题','错题本')),spotlight());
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
function handbook(){
 const groups=[
 ['基础','平方差与有理化','(a+b)(a−b)=a²−b²|√{x}−√{y}=[x−y;√{x}+√{y}]','x、y 非负且不同时为零时才能用第二式。','化简 [√{1+x}−1;x]，x>0。','上下同乘 √{1+x}+1。|分子变为 1+x−1=x。|约掉 x，得到 [1;√{1+x}+1]。','约分后仍保留原定义域。'],
 ['基础','指数与对数','a^{m+n}=aᵐ·aⁿ|ln(xy)=ln x+ln y|ln(xʳ)=r ln x','a、x、y 均大于 0。','求 ln 12−ln 3。','减法对应除法，合成 ln(12/3)。|答案是 ln 4。','ln(x+y) 不能拆成两个对数相加。'],
 ['极限','等价无穷小','sin x ∼ tan x ∼ x|ln(1+x) ∼ eˣ−1 ∼ x|1−cos x ∼ [x²;2]','x→0，用弧度。∼ 表示两式之比趋近 1。','求 x→0 时 [1−cos(3x);x²] 的极限。','把整个 3x 看成小量。|分子等价于 (3x)²/2。|除以 x² 后得到 9/2。','加减项可能抵消，不能随意逐项替换。'],
 ['极限','两个重要极限','lim₍ₓ→₀₎ [sin x;x]=1|lim₍ₓ→₀₎ (1+x)^{1/x}=e','三角函数用弧度。第二式底数在零附近为正。','求 x→0 时 (1+2x)^{3/x} 的极限。','令 t=2x，则 3/x=6/t。|原式是 (1+t)^{1/t} 的六次方。|极限为 e⁶。','把指数改写后要补回常数倍。'],
 ['极限','洛必达法则','lim [f(x);g(x)]=lim [f′(x);g′(x)]','先确认 0/0 或 ∞/∞ 型。在相应去心邻域内均可导，g′ 不为零，右侧极限存在或趋于正负无穷。','求 x→0 时 [eˣ−1−x;x²] 的极限。','代入得到 0/0，分子分母分别求导得 [eˣ−1;2x]。|仍是 0/0，再求导得 [eˣ;2]。|代入得到 1/2。','这里是分别求导，不能套商的求导公式。'],
 ['求导','导数定义','f′(a)=lim₍ₕ→₀₎ [f(a+h)−f(a);h]','极限存在且有限。几何意义是曲线在该点的切线斜率。','用定义求 f(x)=x² 在 3 处的导数。','展开 (3+h)²−9=6h+h²。|除以 h 得 6+h。|令 h→0，斜率为 6。','先消去 h 再取极限。'],
 ['求导','幂、指数与对数求导','(xⁿ)′=nx^{n−1}|(eˣ)′=eˣ　(aˣ)′=aˣ ln a|(ln x)′=[1;x]　(logₐ x)′=[1;x ln a]','一般实数幂取 x>0。对数要求 x>0，底数 a>0 且 a≠1。','求 y=3x⁴−2 ln x 的导数。','第一项降幂得 12x³。|第二项求导得 −2/x。|合并为 12x³−[2;x]，x>0。','区分 xⁿ 和 aˣ，先看变量在底数还是指数。'],
 ['求导','三角函数与反三角函数','(sin x)′=cos x　(cos x)′=−sin x|(tan x)′=[1;cos²x]　(cot x)′=−[1;sin²x]|(arcsin x)′=[1;√{1−x²}]|(arccos x)′=−[1;√{1−x²}]|(arctan x)′=[1;1+x²]','弧度制，分母不可为零。反正弦、反余弦求导要求 |x|<1。','求 y=arctan(2x) 的导数。','外层求导得 [1;1+(2x)²]。|乘内层导数 2，得 [2;1+4x²]。','反余弦的导数带负号。'],
 ['求导','乘积与商法则','(uv)′=u′v+uv′|(u/v)′=[u′v−uv′;v²]','u、v 均可导，作商时 v≠0。','求 y=x/eˣ 的导数。','取 u=x、v=eˣ，分别求导得 1、eˣ。|代入得 [eˣ−xeˣ;e^{2x}]。|约去 eˣ 得 [1−x;eˣ]。','分子是前导后减前后导，分母要平方。'],
 ['求导','复合函数链式法则','y=f(u)，u=g(x)|y′=f′(g(x))·g′(x)','内外函数在对应点可导。由外向内逐层求导。','求 y=sin²(3x) 的导数。','最外层平方求导，得 2sin(3x)。|乘正弦的导数 cos(3x)。|再乘 3，得到 6sin(3x)cos(3x)。','每层都要乘一次导数。'],
 ['应用','切线与法线','切线　y−f(a)=f′(a)(x−a)|法线　y−f(a)=−[1;f′(a)](x−a)','曲线在 a 处可导。若 f′(a)=0，法线为 x=a。','求 y=x² 在 x=1 处的切线和法线。','点为 (1,1)，导数为 2x，所以斜率是 2。|切线 y−1=2(x−1)。|法线 y−1=−[1;2](x−1)。','先算点的纵坐标，别直接用原点。'],
 ['应用','单调性与极值','f′>0 ⇒ 递增　f′<0 ⇒ 递减|左正右负 ⇒ 极大　左负右正 ⇒ 极小','连续函数在分界点两侧区间可导，检查导数符号。','求 f(x)=x³−3x 的极值。','求导并分解为 3(x−1)(x+1)。|以 −1、1 分段，符号依次为正、负、正。|极大值 f(−1)=2，极小值 f(1)=−2。','导数为零不保证有极值，例如 x³ 在零点。'],
 ['积分','不定积分基本表','∫ xⁿ dx=[x^{n+1};n+1]+C|∫ [1;x] dx=ln|x|+C|∫ eˣ dx=eˣ+C|∫ sin x dx=−cos x+C|∫ cos x dx=sin x+C','幂公式要求 n≠−1，在函数有定义的开区间使用。','求 ∫(3x²+2/x) dx。','拆成两项分别积分。|第一项为 x³，第二项为 2ln|x|。|合并得 x³+2ln|x|+C，x≠0。','不定积分别漏常数 C。'],
 ['积分','换元积分','∫ f(g(x))g′(x) dx=F(g(x))+C','F′=f，g 可导。先找内层及其导数。','求 ∫ 2x cos(x²) dx。','令 u=x²，则 du=2x dx。|原式变为 ∫ cos u du=sin u+C。|换回 x 得 sin(x²)+C。','如果题目只有 x dx，需要额外乘 1/2。'],
 ['积分','分部积分','∫ u dv=uv−∫ v du','u、v 连续可导。优先让求导后会简化的因子作 u。','求 ∫ xeˣ dx。','令 u=x，dv=eˣ dx，故 du=dx，v=eˣ。|代入得 xeˣ−∫ eˣ dx。|答案为 (x−1)eˣ+C。','第二项前是减号。'],
 ['积分','牛顿–莱布尼茨公式','∫ₐᵇ f(x) dx=F(b)−F(a)','f 在闭区间连续，F 为其原函数。','求 ∫₀² (3x²+1) dx。','求原函数 F(x)=x³+x。|上限代入得 10，下限代入得 0。|相减得到 10。','定积分有正负，求几何面积时需按符号分段。']
 ];
 const math=s=>{
  const node=(name,t)=>{const x=document.createElementNS('http://www.w3.org/1998/Math/MathML',name);if(t)x.textContent=t;return x};
  function row(str){
   const r=node('mrow');
   for(const part of str.split(/(\[[^\]]+\]|√\{[^}]+\}|.\^\{[^}]+\})/u).filter(Boolean)){
    if(part.startsWith('[')){const [a,b]=part.slice(1,-1).split(';');add(r,add(node('mfrac'),row(a),row(b)))}
    else if(part.startsWith('√{'))add(r,add(node('msqrt'),row(part.slice(2,-1))));
    else if(part.includes('^{'))add(r,add(node('msup'),node('mi',part[0]),row(part.slice(3,-1))));
    else add(r,node('mtext',part));
   }return r;
  }
  if(!/[\[√^]/.test(s))return E('span','',s);const m=node('math');m.setAttribute('aria-label',s);return add(m,row(s));
 };
 const search=E('input');search.type='search';search.setAttribute('aria-label','搜索公式课');search.placeholder='搜公式、题型或知识点';search.value=query;
 const bar=E('div','book-categories'),out=E('div','reader'),info=E('p','muted');
 let cat='全部';
 const lessons=[
 ['把根号变成能约掉的东西','√9 读作根号九，表示平方等于 9 的非负数，所以等于 3。共轭式就是把两项中间的加减号换一下。','先算 (5−2)(5+2)。展开是 25+10−10−4，中间两项抵消，只剩 25−4。|把 5 换成 √(1+x)，把 2 换成 1。相乘后得到 (1+x)−1，刚好只剩 x。|为什么上下都要乘？只乘分子会改变数值。上下同乘，相当于乘了一个 1。','化简 1/(√3+1)，分子分母应该同乘什么？','√3−1','√3+1','前者能让分母变成 3−1=2，结果是 (√3−1)/2。后者会留下 2√3。'],
 ['看到对数，先问几次方','2³=8 表示 2×2×2=8。反过来问 2 的几次方是 8，就写成 log₂8，答案是 3。ln 表示底数为 e 的对数，e 约为 2.718。','2³×2² 是五个 2 相乘，所以指数相加。|反过来看，log₂8+log₂4=3+2=5，恰好等于 log₂32。|两个对数相减，就把里面的数相除。题中的 12÷3=4，保留 ln 即可。','log₂16−log₂4 等于多少？','3','2','16÷4=4，再问 2 的几次方等于 4。因为 2²=4，所以答案是 2。'],
 ['用简单式子估计很小的量','x→0 表示 x 越来越接近 0。符号 ∼ 表示两边的比值越来越接近 1。','把计算器调到弧度模式。sin(0.1) 约为 0.09983，sin(0.01) 约为 0.00999983，和输入越来越接近。|遇到 1−cos，要记住它和角度的平方有关。角度是 3x，平方就是 9x²。|再除以 2，最后和分母 x² 约掉，留下 9/2。','当 x→0，sin(5x)/x 趋近多少？','5','1','sin(5x) 与 5x 等价。分母只有 x，约掉后还剩 5。'],
 ['把陌生的式子凑成熟悉的形状','lim 读作极限。看见分数先代入试一试。出现 0/0 说明直接代入还算不出答案。','sin(2x)/x 的上下角度不配套。乘一个 2，再除一个 2，就能写成 2·sin(2x)/(2x)。|后半部分趋于 1，整体趋于 2。|碰到 1 加一个小量再取很大的次方，就看小量与指数相乘得到多少。例题中 2x 乘 3/x 等于 6。','x→0 时，(1+x) 的 2/x 次方趋近什么？','2e','e²','指数 2/x 等于 2·(1/x)，所以整个标准式要平方。'],
 ['分数代进去算不动时怎么办','先学完下方的求导。f′ 读作 f 的导数，表示函数随输入变化有多快。洛必达法则可以把特定分式极限换成两个导数的比。','以 (eˣ−1)/x 为例。x=0 时，e⁰=1，分子和分母都是 0。|分子求导，eˣ 保持不变，常数 1 的导数是 0。分母 x 的导数是 1。|得到 eˣ/1，现在代入 0，答案为 1。若仍为 0/0，先重新检查条件。','x→0 时，(1+x)/x 可以直接用洛必达吗？','不可以','可以','分子趋于 1，分母趋于 0，不符合条件。左右两边还会分别趋于负无穷和正无穷。'],
 ['从平均速度理解导数','假设走过的路程是 t² 米。第 3 秒时走了 9 米，第 4 秒时走了 16 米，这一秒平均速度是 7 米每秒。','把间隔缩到 0.1 秒。3.1²=9.61，多走 0.61 米，除以 0.1 得 6.1。|再缩到 0.01 秒，平均速度变成 6.01。间隔越短，越接近 6。|公式里 h 是时间间隔，f(a+h)−f(a) 是多走的路程。它们的比值趋近的数就是瞬时速度。','若 f(x)=x²，在 x=2 处的导数是多少？','2','4','(2+h)²−4=4h+h²，除以 h 得 4+h。当 h 趋近 0 时结果趋近 4。'],
 ['先分清谁在变化','x 是变量，n 在幂公式中是固定数字。求导符号 ′ 写在函数右上方，表示求变化率。','以 x³ 为例。把右上角的 3 搬到前面作乘数，再把原指数减 1，得到 3x²。|如果前面已经有 5，就乘起来，5x³ 的导数是 15x²。|单独的常数不会变化，导数是 0。比如 5x³+8 的导数仍是 15x²。','4x³−7 的导数是什么？','12x²','4x²','3 先乘前面的 4 得 12，再将指数 3 减为 2，最后常数 −7 求导为 0。'],
 ['看清角度和函数名','sin 是正弦，cos 是余弦，tan 是正切。弧度是量角度的另一种单位，π 弧度等于 180 度。arctan 是根据正切值反求角度。','先认最简单的一对。sin x 求导变成 cos x，cos x 求导变成 −sin x。|例如 y=cos x，在 x=0 处斜率为 −sin 0=0。|如果括号里是 2x，角度变化速度也翻倍，所以对外层求导后还要乘 2。','cos(3x) 的导数是什么？','3sin(3x)','−3sin(3x)','余弦求导带负号，里面 3x 的导数是 3。两项都要保留。'],
 ['两个会变的量相乘或相除','u 和 v 是给两个式子起的临时名字。看到 x² 和 eˣ 相乘，可以先把它们分开写。','想象长方形的长和宽同时变大。面积的变化既来自长的变化，也来自宽的变化。|所以求乘积的导数要算两次。先只动前面，得到 2xeˣ。再只动后面，得到 x²eˣ。|把两份相加就是 (2x+x²)eˣ。若中间是除号，再看下面的商法则例题。','x·sin x 的导数是什么？','sin x+x cos x','cos x','前面求导是 1，第一项为 sin x。后面求导是 cos x，第二项为 x cos x。'],
 ['从最外面一层往里拆','把 (2x+1)³ 想成两道工序。先把 x 乘 2 再加 1，最后把结果立方。最后做的运算就是最外层。','用 u 暂时代替 2x+1。外层 u³ 的导数是 3u²。|里面 u=2x+1 的导数是 2。|相乘为 6u²，把 u 换回去，结果是 6(2x+1)²。','(5x−1)² 的导数是什么？','2(5x−1)','10(5x−1)','外层平方给出 2(5x−1)，内层 5x−1 再贡献一个 5。'],
 ['知道一个点和斜率就能写直线','斜率表示横着走 1 个单位时，直线往上走多少。切线沿曲线在这个点的方向走，法线与它垂直。','直线经过 (1,1)，斜率是 2。向右走 1 就上升 2，所以还经过 (2,3)。|任意一点 (x,y) 与起点的横向差是 x−1，纵向差是 y−1，因此 y−1=2(x−1)。|把两条非竖直的垂直直线的斜率相乘，结果为 −1，所以法线斜率是 −1/2。','切线斜率为 −3，法线斜率是多少？','1/3','−1/3','−3 乘 1/3 正好等于 −1。'],
 ['像看上坡和下坡一样判断极值','沿横轴从左往右看。导数为正像上坡，导数为负像下坡。极大值是附近的山顶，极小值是附近的谷底。','先找导数为 0 或导数不存在且函数有定义的位置。它们把定义域分成几段。|例题里可分别取 −2、0、2 试符号。代入导数得到 9、−3、9。|所以先上后下，再上。要算山顶有多高，必须把横坐标代回原函数。','导数从负变正，对应什么？','极大值','极小值','先下坡再上坡，中间是谷底。'],
 ['积分就是反过来找原来的函数','∫ 读作积分。dx 告诉你对 x 积分。一个函数求导后得到题中的式子，这个函数就是原函数。','要算 ∫ x² dx，先猜 x³，因为求导会把指数减 1。|检查发现 x³ 求导是 3x²，多了 3 倍，所以要除以 3。|x³/3 加上任何常数，求导都一样。用 C 表示所有可能的常数。','∫ 4x³ dx 等于什么？','x⁴+C','12x²+C','把 x⁴+C 求导，恰好得到 4x³。用求导可以检查积分答案。'],
 ['把重复出现的部分换成一个字母','换元是把复合函数求导的过程倒过来。关键是看括号里面的式子求导后，能不能在外面找到。','例如 ∫ cos(3x) dx，令 u=3x。|因为 u 随 x 的变化率是 3，所以 du=3 dx，也就是 dx=du/3。|换完得到 ∫ cos u du 的三分之一，最后是 sin(3x)/3+C。','∫ sin(2x) dx 等于什么？','−cos(2x)+C','−cos(2x)/2+C','求导检查时，里面的 2x 会多乘一个 2，所以积分时先除以 2。'],
 ['把难积分换成容易积分','分部积分常用在两种不同类型的函数相乘时。u 是准备求导的部分，dv 是准备积分的部分。','例如 x cos x。x 求导会变成 1，正好能把这个因子简化掉。|选择 u=x，dv=cos x dx。得到 du=dx，v=sin x。|代入后是 x sin x−∫ sin x dx。由于 sin x 的原函数是 −cos x，结果为 x sin x+cos x+C。','计算 ∫ x²eˣ dx，哪一项选作 u 更能降低多项式次数？','x²','eˣ','x² 求导后变成 2x，再用一次分部积分就能把 x 消掉。'],
 ['定积分要算出一个数','积分号下方是起点，上方是终点。把曲线下方切成许多细条，再把每条的带符号面积加起来，就是定积分的直观意思。','先看最简单的 ∫₀³ 2 dx。图像是一条高度为 2 的水平线，宽度为 3，面积就是 6。|用公式算，2 的原函数是 2x。先把 3 代进去得 6，再把 0 代进去得 0。|两者相减仍是 6。加在原函数上的常数相减时会消掉。','∫₁³ 2x dx 等于多少？','9','8','原函数是 x²。上限代入是 9，下限代入是 1，所以结果为 8。']
 ];
 function basics(){
  const box=E('article','lesson glass');
  add(box,E('h2','','先从看懂式子开始'),E('p','','先把 x 当成一个空格。看到 x=3，就把式子中每个 x 都换成 3。相邻的数字和字母之间省略了乘号，2x 就是 2×x。'));
  const demo=E('input'),result=E('p','question');
  demo.type='range';demo.min=-4;demo.max=4;demo.value=3;demo.setAttribute('aria-label','改变 x 的值');
  const refresh=()=>{const x=Number(demo.value),v=x<0?'('+x+')':String(x);result.textContent='x = '+x+' 时\n2x = 2 × '+v+' = '+2*x+'\nx² = '+v+' × '+v+' = '+x*x+'\nf(x) = x² + 1 = '+(x*x+1)};
  demo.oninput=refresh;refresh();
  add(box,E('p','','拖动滑块，看看乘 2 和平方有什么区别。'),demo,result,E('p','','f(x) 读作“函数 f 在 x 处的值”。这里的规则是先平方再加 1。试着把滑块拖到 −2，看看为什么结果是 5。'));
  demoLink(box,0);
  const help=E('details');
  add(help,E('summary','','分数、负号和括号怎么算？'),E('p','','① 括号最先算。2×(3+1)=8，去掉括号变成 2×3+1=7。\n② 平方先于前面的负号。−2²=−4，而 (−2)²=4。\n③ 分数就是除法。上面叫分子，下面叫分母。6/3=2，分母不能是 0。\n④ 约分要看乘法因子。6x/(3x)=2 要求 x≠0。但 (6+x)/(3+x) 不能直接消掉加号后的 x。试着代入 x=1，实际结果是 7/4。'));
  add(box,help,E('p','muted','建议顺序　基础 → 极限前两课 → 求导 → 回看洛必达法则 → 应用 → 积分。每次先学一课，答完自测再往下走。'));
  return box;
 }
 const card=(g)=>{
  const [c,title,f,cond,q,steps,trap]=g;
  const idx=groups.indexOf(g);
  const [goal,meaning,walk,quiz,a,b,why]=lessons[idx];
  const box=E('article','lesson glass'),panel=E('div','equations');
  for(const line of f.replaceAll('|x|','ABS').split('|').map(x=>x.replaceAll('ABS','|x|')))add(panel,add(E('div'),math(line)));
  const d=E('details');
  add(d,E('summary','','例题与分步解答'),add(E('p','question'),math(q)));
  const solution=steps.split('|').map((s,i)=>add(E('p','working'),E('b','label','第 '+(i+1)+' 步　'),math(s)));
  const tip=E('p','label','易错点　'+trap);
  const controls=E('div','actions stepper'),counter=E('small');
  const nextStep=btn('下一步',()=>reveal(count===solution.length?1:count+1),'primary');
  const showAll=btn('看全部',()=>reveal(solution.length));
  let count=1;
  function reveal(k){
   count=k;
   solution.forEach((row,i)=>{row.hidden=i>=k});
   counter.textContent=k+' / '+solution.length;
   tip.hidden=k<solution.length;
   nextStep.textContent=tip.hidden?'下一步':'从头看';
   showAll.hidden=!tip.hidden;
   if(d.isConnected)animateIn(solution[k-1],[{opacity:.25,transform:'translateX(-8px)'},{opacity:1,transform:'translateX(0)'}]);
  }
  counter.setAttribute('role','status');
  add(d,...solution,tip,add(controls,nextStep,showAll,counter));reveal(1);
  add(box,E('small','label',c+' · 第 '+(idx+1)+' 课'),E('h3','',title),E('p','label',goal),E('p','',meaning));
  demoLink(box,({2:4,3:1,4:1,5:2,6:3,7:4,10:3,11:3,15:5})[idx]);
  const path=add(E('details','walk'),E('summary','','带我从头算一遍'));
  walk.split('|').forEach((part,i)=>add(path,add(E('p'),E('b','label','第 '+(i+1)+' 步　'),part)));
  const test=E('div','question'),opts=E('div','actions'),reply=E('p');
  reply.setAttribute('role','status');
  const correct=[0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1][idx];
  [a,b].forEach((v,i)=>add(opts,btn(v,()=>{
   for(const option of opts.children)option.className='';
   opts.children[correct].className='primary';
   reply.className=i===correct?'quiz-ok':'quiz-review';
   animateIn(reply,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}]);
   reply.textContent=(i===correct?'答对了。':'再看一下，答案是 '+[a,b][correct]+'。')+why;
  })));
  add(test,E('b','','自己试一题'),E('p','',quiz),opts,reply);
  const lookup=add(E('details','math-lookup'),E('summary','','查公式和适用条件'),panel,E('p','',cond));
  return add(box,test,path,lookup,d);
 };
 function fill(){
  const q=query.trim().toLowerCase();
  const hits=groups.filter((g,i)=>(cat==='全部'||g[0]===cat)&&[...g,...lessons[i]].join(' ').toLowerCase().includes(q));
  info.textContent=hits.length+' 组公式';
  for(const b of bar.children)b.className=b.textContent===cat?'primary':'';
  const entries=hits.map(g=>({name:g[1],obj:g}));
  if(!q&&(cat==='全部'||cat==='基础'))entries.unshift({name:'从零认识 x',obj:null});
  deck(out,'公式',entries,g=>g?card(g):basics(),'没有匹配的公式，试试其他分类。','课');
 }
 for(const c of ['全部',...new Set(groups.map(g=>g[0]))])add(bar,btn(c,()=>{cat=c;cursor.delete('公式');fill()}));
 search.oninput=()=>{query=search.value;cursor.delete('公式');fill()};
 add(view,add(E('div','book-top'),search,bar),out);fill();
}

function render(){window.disposeHero?.();window.disposeHero=null;document.body.classList.toggle('hero-on',page==='HeroLingo');window.disposeTutor?.();window.disposeTutor=null;window.speechSynthesis?.cancel();motion?.dispose();view.dataset.page=page;if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null}navigation();view.replaceChildren();
 if(page==='HeroLingo'){window.HeroLingo({E,add,btn,icon,data,save,go,view,today});return}
 const playNow=page==='视频';if(playNow)page='课堂';
 $('#heading').textContent=nav.find(n=>n[0]===page)[2];
 if(window.HeroLingo){let back=btn('‹ HeroLingo',()=>go('HeroLingo'));back.style.marginBottom='14px';view.append(back)}
 if(selection)detail();else if(page==='课堂'&&window.createTutor&&window.tutorLessons)window.createTutor({E,add,btn,view,data,save,go,openLesson,icon,animateIn,playNow});else if(page==='课堂')go('首页');else if(page==='首页'&&window.EnglishCoach&&window.englishRows)window.EnglishCoach({E,add,btn,view,data,save,go});else if(page==='动画'||page==='首页')home();else if(page==='数学'||page==='英语')list(data.notes.filter(n=>n.subject===page));else if(page==='错题')list(data.notes.filter(n=>data.wrong.includes(n.id)));else if(page==='专项')list(data.notes.filter(n=>n.id.startsWith('hist')||n.id.startsWith('v4')));else if(page==='公式')handbook();else if(page==='单词')words();else if(page==='计划')plan();else if(page==='录题')capture();else manage();}
const themes=[
 ['liquid','流光玻璃','#dceeff'],['dark','深色玻璃','#111317'],
 ['light','纯净浅色','#f7f8fb'],['strike','战术竞技','#101820'],['hud','全息科技','#07101b']
];
function applyTheme(mode){
 const [id,,color]=themes.find(t=>t[0]===mode)||themes[0];
 const root=document.documentElement;
 root.dataset.interface=id;
 root.dataset.theme=['liquid','light'].includes(id)?'light':'dark';
 $('meta[name="theme-color"]').content=color;
 $('#theme').replaceChildren(icon('sliders'));
}
$('#theme').onclick=()=>{
 const box=add(E('div','appearance'),E('h2','','选择外观'));
 for(const [id,name] of themes){
  const b=btn('',()=>{
   applyTheme(id);
   try{localStorage.setItem('tanxiao-interface-v15',id)}catch{say('本次外观仅在当前页面生效')}
   closeModal();
   animateIn(view,[{opacity:.65},{opacity:1}],220);
  },'theme-choice');
  b.dataset.mode=id;
  const selected=id===document.documentElement.dataset.interface;
  b.setAttribute('aria-pressed',String(selected));
  add(b,E('i','swatch'),E('span','',name));if(selected)b.append(icon('check'));
  box.append(b);
 }
 if(motion){
  const original=$('#motion-toggle');
  const toggle=btn('',()=>{original.click();sync()},'quiet-choice');
  function sync(){
   toggle.textContent=original.title;
   toggle.disabled=original.disabled;
   toggle.setAttribute('aria-pressed',original.getAttribute('aria-pressed'));
  }
  sync();box.append(toggle);
 }
 openModal(box);
};
applyTheme(document.documentElement.dataset.interface);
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