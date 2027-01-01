'use strict';
window.createTutor=({E,add,btn,view,data,save,go,openLesson})=>{
 const list=window.tutorLessons,obj=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
 const db=data.tutor=obj(data.tutor),records=db.records=obj(db.records),now=()=>Date.now();
 const get=l=>obj(records[l.id]),isDue=l=>get(l).due>0&&get(l).due<=now(),master=l=>get(l).master===true;
 let subject=['数学','英语','全部'].includes(db.subject)?db.subject:'全部';
 const root=E('div','tutor'),stage=E('div','tutor-stage'),rail=E('div','glass tutor-rail');
 add(view,add(root,rail,stage));
 let timer=null,active=null,serial=0;
 const stop=()=>{clearTimeout(timer);timer=null;window.speechSynthesis?.cancel();root.querySelectorAll('video').forEach(v=>v.pause?.());serial++};
 window.disposeTutor=stop;
 function pane(label){stop();for(const b of rail.children)b.setAttribute('aria-pressed',String(b.textContent===label));stage.replaceChildren();return stage}
 function shortlist(){return list.filter(l=>subject==='全部'||l.subject===subject)}
 function recommendation(){
  const ls=shortlist();
  return ls.find(isDue)||ls.find(l=>get(l).lastWrong&&!master(l))||ls.find(l=>!get(l).tried)||ls.find(l=>!master(l))||ls.slice().sort((a,b)=>(get(a).due||0)-(get(b).due||0))[0];
 }
 function rank(l){const r=get(l);return isDue(l)?'到期复习':master(l)?'已掌握':r.lastWrong?'需要巩固':r.tried?'学习中':'待诊断'}
 function choose(){
  const box=pane('学习'),ls=shortlist(),l=recommendation(),complete=ls.filter(master).length;
  const hero=E('section','glass tutor-hero');const group=E('div','t-subject');
  for(const s of ['全部','数学','英语']){let b=btn(s,()=>{subject=s;db.subject=s;save();choose()});b.setAttribute('aria-pressed',String(s===subject));group.append(b)}
  const advice=isDue(l)?'到复习时间了':get(l).lastWrong?'根据上次的错误，先补这一课':get(l).tried?'从上次进度继续':'先做一个小诊断，老师按结果调整';
  const dial=E('div','hud-dial'),dialFace=E('div','hud-dial-face'),pct=Math.round(100*complete/ls.length);
  dial.style.setProperty('--completion',pct+'%');dial.setAttribute('aria-label','掌握进度 '+complete+' / '+ls.length);
  add(dial,add(dialFace,E('b','',pct+'%'),E('small','','掌握进度')));
  const copy=add(E('div','t-hero-copy'),E('small','hud-kicker','为你推荐 · '+l.subject),E('h2','',l.topic),E('p','',advice),btn('进入课堂  →',()=>lesson(l,isDue(l)||!get(l).tried?'diagnose':'board'),'primary'));
  const due=ls.filter(isDue).length,weak=ls.filter(l=>get(l).lastWrong&&!master(l)).length;
  const metrics=E('div','hud-metrics');
  for(const [n,title] of [[complete+' / '+ls.length,'已掌握'],[String(due),'到期复习'],[String(weak),'需要巩固']])add(metrics,add(E('div','hud-metric'),E('b','',n),E('small','',title)));
  add(box,add(hero,group,add(E('div','t-hero-body'),copy,dial),metrics));
  const meter=E('progress');meter.max=ls.length;meter.value=complete;meter.setAttribute('aria-label','掌握进度');hero.append(meter);
  const section=E('section','t-list');section.append(E('h2','','自由选择知识点'));
  for(const item of ls){
   const b=btn('',()=>lesson(item,master(item)?'diagnose':get(item).tried?'board':'diagnose'),'glass t-item');
   b.dataset.subject=item.subject;
   b.dataset.status=isDue(item)?'due':master(item)?'mastered':get(item).lastWrong?'weak':'pending';
   const glyph=E('span','hud-subject-icon',item.subject==='数学'?'∑':'Aa');glyph.setAttribute('aria-hidden','true');
   add(section,add(b,glyph,add(E('div','t-topic-copy'),E('small','',item.subject+' · '+(item.level===1?'基础':'进阶')),E('b','',item.topic)),E('span','hud-state',rank(item)+'  ›')));
  }
  add(box,section,add(E('div','t-links'),btn('升本英语 · 阅读与漫游',()=>go('首页')),btn('原数学动画',()=>go('动画')),btn('公式手册',()=>go('公式'))));
 }
 function update(l,key,correct){
  const r=records[l.id]={...get(l)};r.tried=true;r[key]=(r[key]||0)+1;
  if(!correct){r.errors=(r.errors||0)+1;r.lastWrong=true;r.master=false;r.due=now()+10*60000}
  if(correct&&key==='transfer'){r.master=true;r.lastWrong=false;r.streak=(r.streak||0)+1;r.due=now()+[1,3,7,14][Math.min(r.streak-1,3)]*86400000}
  if(!correct)r.streak=0;
  save();
 }
 function lesson(l,mode){
  active=l;const box=pane('学习'),card=E('section','glass t-card');
  add(box,add(card,btn('‹ 课程目录',choose,'t-back'),E('small','',l.subject+' · '+l.topic),E('h2','',mode==='diagnose'?'先试一试':mode==='transfer'?'换一道题验证':'老师讲解')));
  const actions=E('div','t-links');
  add(actions,btn('我完全不会',()=>lesson(l,'board')),btn('查看原专题',()=>{const n=data.notes.find(n=>n.id===l.note);if(n)openLesson(n)}));
  if(l.id==='reading'||l.id==='derivative')actions.append(btn('视频课堂',()=>video(l.id)));
  if(mode==='board'){
   let step=0,playing=false,spoken=false;const board=E('div','t-board'),tools=E('div','t-links');const play=btn('自动播放',()=>{playing=!playing;play.textContent=playing?'暂停':'自动播放';clearTimeout(timer);if(playing)advance()});
   const voice=btn('开启朗读',()=>{spoken=!spoken;voice.textContent=spoken?'关闭朗读':'开启朗读';if(spoken)speak();else window.speechSynthesis?.cancel()});
   function speak(){
    try{const synth=window.speechSynthesis;synth.cancel();const u=new SpeechSynthesisUtterance(l.steps[step].join('。'));u.lang='zh-CN';u.rate=.87;const v=synth.getVoices().find(x=>x.localService&&/^zh/.test(x.lang));if(v)u.voice=v;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))voice.textContent='语音不可用 · 看板书'};synth.speak(u)}catch{voice.textContent='语音不可用 · 看板书'}
   }
   function draw(){
    const marks=E('div','hud-steps');marks.setAttribute('aria-hidden','true');for(let i=0;i<l.steps.length;i++){const dot=E('i');if(i<=step)dot.dataset.reached='true';marks.append(dot)}
    board.replaceChildren(E('small','',(step+1)+' / '+l.steps.length),marks,E('h3','',l.steps[step][0]),E('p','',l.steps[step][1]));
    if(spoken)speak();
   }
   function advance(){clearTimeout(timer);if(step>=l.steps.length-1){playing=false;play.textContent='自动播放';return}timer=setTimeout(()=>{if(!root.isConnected)return;step++;draw();advance()},14000)}
   add(card,board,add(tools,btn('上一步',()=>{step=Math.max(0,step-1);draw();if(playing)advance()}),play,btn('下一步',()=>{step=Math.min(l.steps.length-1,step+1);draw();if(playing)advance()}),voice),btn('我懂了，试一道新题',()=>lesson(l,'transfer'),'primary'));
   draw();
  }else{
   const q=mode==='transfer'?l.transfer:l.q,options=E('div','t-answers'),feedback=E('div','t-feedback');feedback.role='status';
   let answered=false;
   add(card,E('h3','t-question',q[0]),options,feedback);
   // Rotate answer positions for each visit without changing option identities.
   const order=q[1].map((_,i)=>i);let shift=Math.floor(Math.random()*order.length);order.push(...order.splice(0,shift));
   for(const i of order){
    const b=btn(q[1][i],()=>{
     if(answered)return;answered=true;const correct=i===q[2];update(l,mode,correct);
     for(const item of options.children)item.disabled=true;b.classList.add(correct?'t-correct':'t-wrong');
     const r=records[l.id];if(!correct){r.lastError=q[3][i];save()}
     add(feedback,E('b','',correct?'回答正确': '我们补一下这里'),E('p','',q[3][i]),
      correct?btn(mode==='transfer'?'查看推荐课程':'用进阶题检验',()=>mode==='transfer'?choose():lesson(l,'transfer'),'primary'):
      btn('回到步骤讲解',()=>lesson(l,'board'),'primary'));
    });options.append(b)
   }
   if(mode==='diagnose')card.append(E('small','','这道题帮助判断从哪一步开始。'));
  }
  card.append(actions);
 }
 function video(which){
  const box=pane('视频'),card=E('section','glass t-card'),tabs=E('div','t-subject');
  for(const [v,label] of [['reading','英语阅读'],['derivative','数学导数']]){const b=btn(label,()=>video(v));b.setAttribute('aria-pressed',String(v===which));tabs.append(b)}
  add(box,add(card,tabs,E('h2','',which==='derivative'?'导数 · 从斜率到乘积法则':'阅读 · A Table for One?')));
  if(which==='reading'||which==='derivative'){
   const v=E('video','t-video');v.controls=true;v.playsInline=true;v.preload='metadata';v.src=which==='reading'?'./media/reading-01.mp4':'./media/math-01.mp4';v.setAttribute('aria-label',which==='reading'?'阅读第一题教师讲解':'导数动态板书视频');const speed=E('select');speed.setAttribute('aria-label','播放速度');for(const n of [.75,1,1.25,1.5,2]){const o=E('option','',n+'×');o.value=n;speed.append(o)}speed.value='1';speed.onchange=()=>v.playbackRate=Number(speed.value);add(card,v,speed);
   v.onerror=()=>{card.append(E('p','','视频未能加载，请联网后重试，或打开下方板书。'))};
  }
  if(which==='derivative')add(card,E('p','','数学视频采用动态板书字幕。互动课堂可开启设备朗读。'),btn('开始数学讲解（可朗读）',()=>lesson(list.find(l=>l.id==='derivative'),'board')),btn('打开数学函数动态图',()=>go('动画')));
  card.append(btn('边学边练',()=>lesson(list.find(l=>l.id===which),'diagnose'),'primary'));
 }
 function analysis(){
  const box=pane('分析'),card=E('section','glass t-card');
  add(box,add(card,E('h2','','我的学习情况')));
  for(const s of ['数学','英语']){
   const ls=list.filter(l=>l.subject===s),n=ls.filter(master).length,bar=E('progress');bar.max=ls.length;bar.value=n;bar.setAttribute('aria-label',s+'掌握度');
   add(card,E('h3','',s+'　'+n+' / '+ls.length+' 知识点已掌握'),bar);
   for(const l of ls){
    const r=get(l);if(!r.tried)continue;
    const b=btn('',()=>lesson(l,r.lastWrong?'board':'diagnose'),'t-item');
    add(card,add(b,add(E('div'),E('b','',l.topic),E('small','',(r.errors||0)+' 次错误 · '+rank(l)),...(r.lastWrong&&r.lastError?[E('p','',r.lastError)]:[])),E('span','','›')));
   }
  }
  card.append(btn('继续推荐学习',choose,'primary'),btn('完整英语练习分析',()=>go('首页')));
 }
 function imports(){
  const box=pane('资料'),card=E('section','glass t-card'),input=E('textarea'),file=E('input'),msg=E('p','');
  add(box,add(card,E('h2','','随时加入新学习内容'),E('p','','粘贴题目或知识点，系统按关键词匹配已有老师讲解。遇到未覆盖的内容会保留原文，等待补充解析。')));
  input.rows=5;input.placeholder='例如：求 sin(x²) 的导数，为什么要乘 2x？';input.setAttribute('aria-label','新学习内容');
  file.type='file';file.accept='.txt,.md,.csv,text/plain';file.setAttribute('aria-label','导入文本');
  file.onchange=async()=>{try{const f=file.files[0];if(!f)return;if(f.size>100000)throw Error();input.value=await f.text()}catch{msg.textContent='仅支持 100 KB 内的文本文件。'}};
  const rules=[[/根式|有理化|共轭|√/,'rational'],[/极限|lim\s*\(|趋近|无穷小/i,'limit'],[/复合|链式|sin\s*\(?.*x[²^]|cos\s*\(?.*x[²^]/i,'chain'],[/导数|求导|乘积|导函数/i,'derivative'],[/only\s+(when|after)|倒装/i,'inversion'],[/that\s*\/\s*what|名词性|从句|\bwhat\b.*\bthat\b/i,'clauses'],[/时态|since\b|完成时|yesterday\b/i,'tense'],[/阅读|yet\b|despite\b|nevertheless\b|转折/i,'reading']];
  const saved=E('div','t-imported');const docs=db.documents=Array.isArray(db.documents)?db.documents.filter(x=>x&&typeof x.text==='string').slice(0,50):[];
  function draw(){saved.replaceChildren();for(const item of docs.slice().reverse()){
   const l=list.find(l=>l.id===item.lesson);
   const d=add(E('details','teacher'),E('summary','',item.text.slice(0,40)+(item.text.length>40?'…':'')),E('p','t-importtext',item.text));
   if(l)d.append(btn('建议学习 · '+l.topic,()=>lesson(l,'board')));else d.append(E('p','','尚未识别知识点，请到手动录题补充学科、题目与解析。'),btn('手动录题',()=>go('录题')));
   saved.append(d)
  }}
  add(card,input,file,btn('识别并加入本机资料',()=>{
   const t=input.value.trim();if(!t||t.length>10000){msg.textContent='请输入 1 至 10000 字的学习内容。';return}
   if(docs.some(d=>d.text===t)){msg.textContent='这份内容已加入。';return}
   if(docs.length>=50){msg.textContent='已达 50 份上限，请先备份。';return}
   const hit=rules.find(([re])=>re.test(t)),l=hit&&list.find(l=>l.id===hit[1]);
   docs.push({text:t,lesson:l?.id||null});save();input.value='';msg.textContent=l?'已保存，建议学习 '+l.topic:'已保存原文，暂无可靠匹配。';draw()
  },'primary'),msg,saved,btn('JSON专题导入与完整备份',()=>go('管理')),btn('双语句子导入',()=>go('首页')));
  draw()
 }
 add(rail,btn('学习',choose),btn('视频',()=>video('reading')),btn('分析',analysis),btn('资料',imports));
 choose();
};
