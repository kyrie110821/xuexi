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
const nav=[['首页','⌂','学习总览'],['数学','∫','高等数学'],['英语','Aa','专升本英语'],['错题','◇','错题复习'],['专项','◎','专项突破'],['公式','ƒ','公式手册'],['单词','Ab','单词记忆'],['计划','◷','每日计划'],['录题','▣','手动录题'],['管理','⚙','资料管理']];
let page='首页',query='',opened=new Set(),previewUrl=null;
const view=$('#view');
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
function go(p){if(!nav.some(x=>x[0]===p))return;page=p;query='';opened.clear();render();window.scrollTo(0,0)}
function navButton(n){const b=btn('',()=>go(n[0]),'navbtn');add(b,E('span','',n[1]),E('div','',n[2]));if(n[0]===page)b.setAttribute('aria-current','page');return b}
function openModal(body){$('#modalBody').replaceChildren(body);const m=$('#modal');if(typeof m.showModal==='function')m.showModal();else m.setAttribute('open','')}
$('#closeModal').onclick=()=>{const m=$('#modal');if(typeof m.close==='function')m.close();else m.removeAttribute('open')};
function more(){const box=E('div','stack');add(box,E('h2','','更多工具'));for(const n of nav.slice(4)){add(box,btn(n[1]+'  '+n[2],()=>{$('#closeModal').click();go(n[0])}))}openModal(box)}
function navigation(){const r=$('#railNav'),t=$('#tabs');r.replaceChildren(...nav.map(navButton));t.replaceChildren(...nav.slice(0,4).map(n=>{const b=navButton(n);b.lastChild.textContent=n[0];return b}),btn('··· 更多',more,'navbtn'));}
function section(title,action){const h=E('div','sectionTitle');add(h,E('h2','',title));if(action)add(h,action);return h}
function stat(n,t){return add(E('div','stat glass'),E('strong','',String(n)),E('small','',t))}
function tile(n){const b=btn('',()=>go(n[0]),'tile glass');return add(b,E('span','tileicon',n[1]),E('b','',n[2]),E('small','',({'数学':'公式、例题与方法','英语':'从句、词汇、时态','错题':'收藏与反复复习','专项':'逐步攻克难点','公式':'条件与推导','单词':'记忆与自测','计划':'今天学什么','录题':'图片预览与文字录入','管理':'备份、导入与设置'})[n[0]]||''))}
function home(){
 const ids=new Set(data.notes.map(n=>n.id)),done=data.done.filter(id=>ids.has(id)).length;
 const hero=E('div','hero glass'),copy=E('div');
 add(copy,E('small','eyebrow','TODAY / 今日学习'),E('h2','','今天，再进步一点。'),E('p','','先掌握求导基础，再完成从句与词汇复习。'),btn('开始今日学习',()=>go('计划'),'primary'));
 const ring=E('div','ring');ring.style.setProperty('--p',(data.notes.length?done/data.notes.length*100:0)+'%');add(ring,add(E('div'),E('b','',done+'/'+data.notes.length),E('small','','已掌握')));
 add(view,add(hero,copy,ring),add(E('div','stats'),stat(data.notes.filter(n=>n.subject==='数学').length,'高数专题'),stat(data.notes.filter(n=>n.subject==='英语').length,'英语专题'),stat(data.wrong.filter(id=>ids.has(id)).length,'错题收藏')));
 add(view,section('优先突破'));const quick=E('div','stack');for(const id of ['s8','histPiecewise01','histClauseChoice01']){const n=data.notes.find(n=>n.id===id);if(n)add(quick,lesson(n));}add(view,quick,section('学习空间'),add(E('div','grid'),...nav.slice(1).map(tile)));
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
 const answer=E('div');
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
function list(ns,formula=false){const input=E('input');input.type='search';input.placeholder='搜索标题、公式、单词…';input.setAttribute('aria-label','搜索学习内容');input.value=query;const bar=add(E('div','search'),input);const list=E('div','stack');function fill(){list.replaceChildren();const q=query.trim().toLowerCase(),matches=ns.filter(n=>fields.some(k=>n[k].toLowerCase().includes(q)));if(!matches.length)add(list,E('div','empty glass','没有匹配的资料。'));else add(list,...matches.map(n=>lesson(n,formula)));}
 input.oninput=()=>{query=input.value;fill()};add(view,bar,list);fill();}
function words(){const entries=[['work','工作（通常不可数）；作品（可数）','I have much work to do.'],['loan','贷款；借出','She took out a loan.'],['borrow','借入','I borrowed a book from her.'],['lend','借出','He lent a pen to me.'],['journal','期刊；日记','She keeps a journal.'],['study','学习；研究','He studies English every day.'],['timely','及时的（形容词）','Thank you for your timely help.'],['in time','及时，来得及','We arrived in time to catch the train.'],['on time','准时','The train left on time.'],['whether','是否','I wonder whether she will come.']];
 const grid=E('div','grid');for(const [w,m,ex] of entries){const c=E('div','word glass'),hidden=E('div');hidden.hidden=true;add(hidden,E('div','meaning',m),E('p','copy',ex));const reveal=btn('翻开释义',()=>{hidden.hidden=!hidden.hidden;reveal.textContent=hidden.hidden?'翻开释义':'隐藏释义'});const learned=btn(data.words[w]?'取消已记':'已记住',()=>{data.words={...data.words,[w]:!data.words[w]};save();learned.textContent=data.words[w]?'取消已记':'已记住'});add(c,E('h3','',w),hidden,add(E('div','actions'),reveal,learned));add(grid,c)}add(view,grid)}
function plan(){const d=today(),tasks=[['m1','高数：复习导数公式与复合函数','s1'],['m2','高数：完成分段函数求参','histPiecewise01'],['m3','高数：导数定义变形训练','v4derivativeShift'],['e1','英语：that / what / whether','v4thatWhat'],['e2','英语：复习词汇',''],['w1','整理今天的错题','']];
 const p=E('div','panel glass');add(p,E('small','',d),E('h2','','今日学习计划'));
 const st=record(data.daily[d])?data.daily[d]:{};
 for(const [id,title,topic] of tasks){const row=E('div','checkrow'),c=E('input');c.type='checkbox';c.id='plan-'+id;c.checked=st[id]===true;const label=E('label','',title);label.htmlFor=c.id;c.onchange=()=>{data.daily={...data.daily,[d]:{...(record(data.daily[d])?data.daily[d]:{}),[id]:c.checked}};save()};add(row,c,label);if(topic)add(row,btn('学习',()=>{go(data.notes.find(n=>n.id===topic)?.subject||'数学');const inp=view.querySelector('input[type=search]');if(inp){inp.value=data.notes.find(n=>n.id===topic)?.title||'';inp.dispatchEvent(new Event('input'))}}));else add(row,btn('打开',()=>go(id==='e2'?'单词':'错题')));add(p,row)}add(view,p);}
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
 const restore=E('input','file');restore.type='file';restore.accept='.json,application/json';restore.setAttribute('aria-label','恢复完整备份');restore.onchange=async()=>{try{if(blocked)throw Error('先备份异常旧数据');const d=normalize(await readFile(restore));if(confirm('恢复会替换当前个人进度和本地笔记。确认已导出当前备份？')){data=d;save();say('备份已恢复，缺失的内置专题已补回。');render()}}catch(e){say('恢复失败：'+e.message)}finally{restore.value=''}};
 add(p,E('label','','增量导入（不覆盖旧资料）'),merge,E('label','','恢复完整备份（确认后替换）'),restore);
 const info=E('div','panel glass');add(info,E('h2','','应用安装'),E('p','copy','正式 HTTPS 部署后，在 iPhone / iPad Safari 中点击分享 → 添加到主屏幕。首次成功缓存后可尝试离线学习。当前为本地数据模式，不提供云端账号或自动识题。'),E('p','muted','当前版本：Apple Glass GitHub 审查版 · 34 个初始专题。'),E('p','muted','历史待补录题：'+data.pending.length+' 条（仅显示导入到本设备的记录）。'));add(view,p,info)}
function render(){if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null}navigation();$('#heading').textContent=nav.find(n=>n[0]===page)[2];view.replaceChildren();if(page==='首页')home();else if(page==='数学'||page==='英语')list(data.notes.filter(n=>n.subject===page));else if(page==='错题')list(data.notes.filter(n=>data.wrong.includes(n.id)));else if(page==='专项')list(data.notes.filter(n=>n.id.startsWith('hist')||n.id.startsWith('v4')));else if(page==='公式')list(data.notes.filter(n=>n.subject==='数学'),true);else if(page==='单词')words();else if(page==='计划')plan();else if(page==='录题')capture();else manage();}
let theme='light';try{theme=localStorage.getItem('tanxiao-glass-theme')||'light'}catch(e){}document.documentElement.dataset.theme=theme==='dark'?'dark':'light';
$('#theme').onclick=()=>{const v=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=v;try{localStorage.setItem('tanxiao-glass-theme',v)}catch(e){}};
render();if(!blocked&&!storageError)save();
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('./sw.js').catch(()=>say('网页可用，但离线缓存暂未就绪。'));
})();