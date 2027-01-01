'use strict';
window.createTutor=({E,add,btn,view,data,save,go,openLesson,icon,animateIn,playNow})=>{
 const list=window.tutorLessons,obj=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
 const db=data.tutor=obj(data.tutor),records=db.records=obj(db.records),now=()=>Date.now();
 const get=l=>obj(records[l.id]),isDue=l=>get(l).due>0&&get(l).due<=now(),master=l=>get(l).master===true;
 let subject=['数学','英语','全部'].includes(db.subject)?db.subject:'全部';
 const root=E('div','tutor'),stage=E('div','tutor-stage'),rail=E('div','glass tutor-rail');
 add(view,add(root,rail,stage));
 let timer=null;
 const hints={
  limit:['先看分子和分母是否同时趋近 0。角度按弧度计算。','把 2x 整体记成 u，1−cos u 与 u²/2 等价。'],
  derivative:['幂次移到前面，原来的指数减 1。','把 x 和 eˣ 分开，各求一次导，再把两份相加。'],
  chain:['先设 u=x²，做完外面一层还要乘 u 的导数。','先保留原来的指数函数，再看 3x 每增加一个单位 x 会增加多少。'],
  rational:['把 √x 看成一个整体。两项只差一个符号，可以用平方差。','先同乘 √x+1，等分子和分母的公因式消掉再代入。'],
  reading:['有空座位时，人们通常会坐下。这里他们怎么做了？','找一个选项，同时保留有座位和有人离开两件事。'],
  inversion:['Only when 开头，主句的助动词移到主语前。看 arrived 的时态。','先找 yesterday，再看空格后的 understand 是原形。'],
  clauses:['she is right 本身已经是完整的一句话。','试着问“你需要什么”。need 后面少了一个成分。'],
  tense:['从过去开始，一直持续到现在。再看主语是单数还是复数。','找出表示已经结束的时间的那个词。'],
  tangent:['斜率看导数，先求导再代入 3。','先求出切点，再核对直线的斜率。'],
  monotone:['导数为正表示上坡，为负表示下坡。','先求导并找到变号的位置，再把横坐标代回原式。'],
  comparison:['两个 as 之间用原级，找描述房间大小的形容词。','问的是“解释得怎么样”。这里修饰的是动作。'],
  contrast:['the delay 只有名词，没有谓语。','找出逗号前的主语和谓语。这里需要一个连接句子的词。']
 };
 const resume=l=>obj(db.resume)[l.id];
 const modeFor=l=>{
  const point=resume(l);
  if(point&&['transfer','diagnose','board'].includes(point.mode)&&(!isDue(l)||point.time>=get(l).due))return point.mode;
  return !master(l)&&get(l).tried?'board':'diagnose';
 };
 function checkpoint(l,mode,step=0){
  db.resume=obj(db.resume);
  if(mode)db.resume[l.id]={mode,step,time:now()};else delete db.resume[l.id];
  save();
 }
 const chapters={
  derivative:[[0,'导数与速度'],[8,'幂函数求导'],[16,'乘积法则'],[24,'代入公式'],[32,'合并同类因子'],[40,'独立练习']],
  reading:[[0,'读懂提问'],[21,'定位空座'],[42.2,'识别转折'],[65.3,'排除干扰'],[86.6,'核对答案']]
 };
 const stop=()=>{clearTimeout(timer);timer=null;window.speechSynthesis?.cancel();root.querySelectorAll('video').forEach(v=>v.pause?.());};
 window.disposeTutor=stop;
 function pane(label){stop();rail.style.setProperty('--tab',Math.max(0,['学习','视频','分析','资料'].indexOf(label)));for(const b of rail.children)b.setAttribute('aria-pressed',String(b.textContent===label));stage.replaceChildren();if(root.getBoundingClientRect().top<0)window.scrollTo(0,0);return stage}
 function shortlist(){return list.filter(l=>subject==='全部'||l.subject===subject)}
 function recommendation(){
  const ls=shortlist();
  const pending=ls.filter(l=>resume(l)).sort((a,b)=>resume(b).time-resume(a).time);
  return ls.filter(isDue).sort((a,b)=>get(a).due-get(b).due)[0]||ls.find(l=>get(l).lastWrong&&!master(l))||pending[0]||ls.find(l=>!get(l).tried)||ls.find(l=>!master(l))||ls.slice().sort((a,b)=>(get(a).due||0)-(get(b).due||0))[0];
 }
 function rank(l){const r=get(l);return isDue(l)?'到期复习':master(l)?'已掌握':r.lastWrong?'需要巩固':r.tried||resume(l)?'学习中':'未开始'}
 function choose(){
  const box=pane('学习'),ls=shortlist(),l=recommendation(),complete=ls.filter(master).length;
  const hero=E('section','glass tutor-hero');const group=E('div','t-subject');
  for(const s of ['全部','数学','英语']){let b=btn(s,()=>{if(subject===s)return;
    const previous=group.getBoundingClientRect().top;
    subject=s;db.subject=s;save();choose();
    const current=stage.querySelector('.course-head .t-subject');
    if(previous>0&&previous<window.innerHeight)window.scrollBy(0,current.getBoundingClientRect().top-previous);
    current.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    animateIn(stage.querySelector('.t-list'),[{opacity:.6,transform:'translateY(5px)'},{opacity:1,transform:'none'}],200)});b.setAttribute('aria-pressed',String(s===subject));group.append(b)}
  const advice=modeFor(l)==='transfer'?'换个例子，检验刚才的方法':modeFor(l)==='board'&&resume(l)?.step?'继续上次的第 '+(resume(l).step+1)+' 步':ls.every(master)&&!ls.some(isDue)?'已全部掌握，可以自由复习':get(l).lastWrong?'上次答错了，先看看解题步骤':isDue(l)?'已到复习时间，试试还记得多少':get(l).tried?'从上次进度继续':'先试一道题，卡住就看分步讲解';
  const dial=E('div','hud-dial'),dialFace=E('div','hud-dial-face'),pct=Math.round(100*complete/ls.length);
  dial.style.setProperty('--completion',pct+'%');dial.setAttribute('aria-label','掌握进度 '+complete+' / '+ls.length);
  add(dial,add(dialFace,E('b','',pct+'%'),E('small','','掌握进度')));
  const copy=add(E('div','t-hero-copy'),E('small','hud-kicker',(isDue(l)?'到期复习':resume(l)?'继续学习':'为你推荐')+' · '+l.subject),E('h2','',l.topic),E('p','',advice),btn('进入课堂  →',()=>lesson(l,modeFor(l)),'primary'));
  const due=ls.filter(isDue).length,weak=ls.filter(l=>get(l).lastWrong&&!master(l)).length;
  const metrics=E('div','hud-metrics');
  for(const [n,title] of [[complete+' / '+ls.length,'已掌握'],[String(due),'到期复习'],[String(weak),'需要巩固']])add(metrics,add(E('div','hud-metric'),E('b','',n),E('small','',title)));
  const learn=modeFor(l)==='board'?btn('重新诊断',()=>lesson(l,'diagnose'),'preview-board'):btn('先看讲解',()=>lesson(l,'board'),'preview-board');
  add(copy,learn);
  add(box,add(hero,add(E('div','t-hero-body'),copy,dial),metrics));
  const meter=E('progress');meter.max=ls.length;meter.value=complete;meter.setAttribute('aria-label','掌握进度');hero.append(meter);
  const progressLink=btn('',analysis,'progress-link');
  progressLink.setAttribute('aria-label','查看学习分析，已掌握 '+complete+' 个，共 '+ls.length+' 个，到期 '+due+' 个，待巩固 '+weak+' 个');
  const line=E('span','liquid-meter');
  line.style.setProperty('--filled',pct+'%');
  const progressLabel=E('span','liquid-progress-label');
  add(progressLabel,E('b','','已掌握 '+complete+' / '+ls.length),E('span','',due?'到期复习 '+due:weak?'待巩固 '+weak:'学习分析'),icon('right'));
  add(progressLink,progressLabel,line);
  hero.append(progressLink);
  const section=E('section','t-list');section.append(add(E('div','course-head'),E('h2','','专项训练'),group));
  for(const item of ls){
   const b=btn('',()=>lesson(item,modeFor(item)),'glass t-item');
   b.dataset.subject=item.subject;
   b.dataset.status=isDue(item)?'due':master(item)?'mastered':get(item).lastWrong?'weak':'pending';
   const glyph=E('span','hud-subject-icon',item.subject==='数学'?'∑':'Aa');
   const symbols={limit:'lim',derivative:'f ′',chain:'g ∘ f',rational:'√x',tangent:'k',monotone:'Δ',reading:'Aa',inversion:'↔',clauses:'…',tense:'t',comparison:'≈',contrast:'≠'};
   const mark=E('span','liquid-mark',symbols[item.id]||(item.subject==='数学'?'∑':'Aa'));
   mark.setAttribute('aria-hidden','true');b.append(mark);glyph.setAttribute('aria-hidden','true');
   add(section,add(b,glyph,add(E('div','t-topic-copy'),E('small','',item.subject+' · '+(item.level===1?'基础':'进阶')),E('b','',item.topic)),E('span','hud-state',rank(item)+'  ›')));
  }
  add(box,section,add(E('div','t-links'),btn('升本英语 · 阅读与漫游',()=>go('首页')),btn('数学动画',()=>go('动画')),btn('公式手册',()=>go('公式'))));
 }
 function update(l,key,correct){
  const r=records[l.id]={...get(l)};r.tried=true;r[key]=(r[key]||0)+1;
  if(!correct){r.errors=(r.errors||0)+1;r.lastWrong=true;r.master=false;r.due=now()+10*60000}
  if(correct&&key==='transfer'){r.master=true;r.lastWrong=false;r.streak=(r.streak||0)+1;r.due=now()+[1,3,7,14][Math.min(r.streak-1,3)]*86400000}
  if(!correct)r.streak=0;
  save();
 }
 function lesson(l,mode){
  const box=pane('学习'),card=E('section','glass t-card');
  add(box,add(card,btn('‹ 课程目录',choose,'t-back'),E('small','',l.subject+' · '+l.topic),E('h2','',mode==='diagnose'?'先试一试':mode==='transfer'?'换一道题验证':'老师讲解')));
  const actions=E('div','t-links lesson-extra');
  if(mode!=='board')actions.append(btn('我完全不会',()=>lesson(l,'board')));
  add(actions,btn('查看原专题',()=>{const n=data.notes.find(n=>n.id===l.note);if(n)openLesson(n)}));
  if(l.id==='reading'||l.id==='derivative')actions.append(btn('视频课堂',()=>video(l.id)));
  if(mode==='board'){
   let step=Number.isInteger(resume(l)?.step)?Math.max(0,Math.min(l.steps.length-1,resume(l).step)):0,playing=false,spoken=false;const board=E('div','t-board'),tools=E('div','t-links board-tools');const play=btn('自动播放',()=>{if(!playing&&step===l.steps.length-1){step=0;draw()}playing=!playing;play.textContent=playing?'暂停':'自动播放';clearTimeout(timer);if(playing)advance()});
   const voice=btn('开启朗读',()=>{spoken=!spoken;voice.textContent=spoken?'关闭朗读':'开启朗读';if(spoken)speak();else window.speechSynthesis?.cancel()});
   function speak(){
    try{const synth=window.speechSynthesis;synth.cancel();const u=new SpeechSynthesisUtterance(l.steps[step].join('。'));u.lang='zh-CN';u.rate=.87;const v=synth.getVoices().find(x=>x.localService&&/^zh/.test(x.lang));if(v)u.voice=v;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))voice.textContent='语音不可用 · 看板书'};synth.speak(u)}catch{voice.textContent='语音不可用 · 看板书'}
   }
   function draw(){
    checkpoint(l,mode,step);
    const marks=E('div','hud-steps');marks.setAttribute('aria-hidden','true');for(let i=0;i<l.steps.length;i++){const dot=E('i');if(i<=step)dot.dataset.reached='true';marks.append(dot)}
    board.replaceChildren(E('small','',(step+1)+' / '+l.steps.length),marks,E('h3','',l.steps[step][0]),E('p','',l.steps[step][1]));
    tools.firstElementChild.disabled=step===0;
    tools.children[2].disabled=step===l.steps.length-1;
    if(!playing)play.textContent=step===l.steps.length-1?'重新播放':'自动播放';
    if(spoken)speak();
   }
   function advance(){clearTimeout(timer);if(step>=l.steps.length-1){playing=false;play.textContent='重新播放';return}timer=setTimeout(()=>{if(!root.isConnected)return;step++;draw();advance()},Math.max(8000,l.steps[step].join('').length*300))}
   add(card,board,add(tools,btn('上一步',()=>{step=Math.max(0,step-1);draw();if(playing)advance()}),play,btn('下一步',()=>{step=Math.min(l.steps.length-1,step+1);draw();if(playing)advance()}),voice),btn('我懂了，试一道新题',()=>lesson(l,'transfer'),'primary'));
   draw();
  }else{
   const q=mode==='transfer'?l.transfer:l.q,options=E('div','t-answers'),feedback=E('div','t-feedback');feedback.role='status';
   let answered=false;
   checkpoint(l,mode);
   const hint=add(E('details','t-hint'),E('summary','','给我一点提示'),E('p','',hints[l.id]?.[mode==='transfer'?1:0]||l.steps[0][1]));
   add(card,E('h3','t-question',q[0]),hint,options,feedback);
   feedback.setAttribute('aria-live','polite');
   // Rotate answer positions for each visit without changing option identities.
   const order=q[1].map((_,i)=>i);let shift=Math.floor(Math.random()*order.length);order.push(...order.splice(0,shift));
   for(const i of order){
    const b=btn(q[1][i],()=>{
     if(answered)return;answered=true;const correct=i===q[2];update(l,mode,correct);
     for(const item of options.children)item.disabled=true;b.classList.add(correct?'t-correct':'t-wrong');
     const r=records[l.id];
     if(!correct){
      r.lastError=q[3][i];r.mistake={question:q[0],picked:q[1][i],answer:q[1][q[2]],why:q[3][q[2]]};
      for(const choice of options.children)if(choice.textContent===q[1][q[2]])choice.classList.add('t-correct');
     }
     checkpoint(l,correct?(mode==='transfer'?null:'transfer'):'board');
     add(feedback,E('b','',correct?'回答正确': '我们补一下这里'),E('p','',q[3][i]),
      ...(!correct?[E('strong','','正确答案 · '+r.mistake.answer),E('p','',r.mistake.why)]:[]),
      correct?btn(mode==='transfer'?'查看推荐课程':'用进阶题检验',()=>mode==='transfer'?choose():lesson(l,'transfer'),'primary'):
      btn('回到步骤讲解',()=>lesson(l,'board'),'primary'));
     if(!correct)feedback.append(btn('重做这道题',()=>lesson(l,mode)));
     if(correct&&mode==='transfer')feedback.prepend(E('small','','复习安排在 '+new Date(r.due).toLocaleDateString('zh-CN')));
     feedback.dataset.result=correct?'correct':'retry';
     feedback.scrollIntoView?.({block:'nearest'});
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
   const v=E('video','t-video');v.controls=true;v.playsInline=true;v.preload='metadata';v.src=which==='reading'?'./media/reading-01.mp4?v=16':'./media/math-01.mp4?v=16';v.setAttribute('aria-label',which==='reading'?'阅读第一题教师讲解':'导数动态板书视频');const speed=E('select');speed.setAttribute('aria-label','播放速度');for(const n of [.75,1,1.25,1.5,2]){const o=E('option','',n+'×');o.value=n;speed.append(o)}speed.value='1';speed.onchange=()=>v.playbackRate=Number(speed.value);const controls=add(E('div','t-links'),E('small','','播放速度'),speed);
   const notice=E('small','','请打开媒体音量，或用系统播放器播放。');
   function sound(){v.defaultMuted=false;v.muted=false;try{v.volume=1}catch{}v.play()?.catch(()=>{notice.textContent='无法播放，请点击原片链接或检查网络。'})}
   const play=btn('有声播放',()=>!v.paused&&!v.muted?v.pause():sound(),'primary');
   const sync=()=>play.textContent=v.paused||v.muted?'有声播放':'暂停';
   for(const ev of ['play','pause','volumechange'])v.addEventListener(ev,sync);
   const link=E('a','','打开原片');link.href=v.src;link.target='_blank';link.rel='noopener';
   add(card,add(E('div','t-links'),play,link,notice));
   const jumps=E('div','chapters'),points=chapters[which];
   for(const [sec,name] of points){
    const jump=btn('',()=>{v.onloadedmetadata=null;v.currentTime=sec;sound()});
    jumps.append(add(jump,E('small','',Math.floor(sec/60)+':'+String(Math.floor(sec%60)).padStart(2,'0')),E('span','',name)));
   }
   const media=obj(db.media);db.media=media;
   v.onloadedmetadata=()=>{if(Number.isFinite(media[which])&&media[which]>0&&media[which]<v.duration-1)v.currentTime=media[which]};
   v.ontimeupdate=()=>{
    const t=v.currentTime;
    [...jumps.children].forEach((b,i)=>b.setAttribute('aria-current',String(t>=points[i][0]&&t<(points[i+1]?.[0]??Infinity))));
    if(Math.abs((media[which]||0)-t)>=4){media[which]=Math.floor(t);save()}
   };
   v.onpause=()=>{if(v.readyState&&!v.ended){media[which]=Math.floor(v.currentTime);save()}};
   v.onended=()=>{media[which]=0;save()};
   add(card,add(E('div','video-grid'),v,add(E('div','chapter-panel'),controls,E('h3','','分段讲解'),jumps)));
   if(which==='reading')card.append(btn('打开阅读板书',()=>lesson(list.find(l=>l.id===which),'board')));
   v.onerror=()=>{card.append(E('p','','视频未能加载，请联网后重试，或打开下方板书。'))};
  }
  if(which==='derivative')add(card,E('p','','数学视频含普通话旁白和动态板书。'),btn('开始数学讲解（可朗读）',()=>lesson(list.find(l=>l.id==='derivative'),'board')),btn('打开数学函数动态图',()=>go('动画')));
  card.append(btn('边学边练',()=>lesson(list.find(l=>l.id===which),'diagnose'),'primary'));
 }
 function analysis(){
  const box=pane('分析'),card=E('section','glass t-card');
  add(box,add(card,E('h2','','我的学习情况')));
  const missed=list.filter(l=>get(l).lastWrong),due=list.filter(isDue);
  if(missed.length)card.append(btn('订正错题 · '+missed.length,()=>lesson(missed[0],'board'),'primary'));
  if(due.length)card.append(btn('到期复习 · '+due.length,()=>lesson(due[0],'diagnose')));
  if(!list.some(l=>get(l).tried))card.append(E('p','','完成一道诊断题后，这里会显示答错的原因和复习时间。'));
  for(const s of ['数学','英语']){
   const ls=list.filter(l=>l.subject===s),n=ls.filter(master).length,bar=E('progress');bar.max=ls.length;bar.value=n;bar.setAttribute('aria-label',s+'掌握度');
   add(card,E('h3','',s+'　'+n+' / '+ls.length+' 知识点已掌握'),bar);
   for(const l of ls){
    const r=get(l);if(!r.tried)continue;
    const b=btn('',()=>lesson(l,modeFor(l)),'t-item');
    if(r.mistake){
     const m=r.mistake;
     card.append(add(E('details','t-hint'),E('summary','',(r.lastWrong?'待订正':'已通过新题')+' · '+l.topic),E('b','',m.question),E('p','','当时选了 '+m.picked),E('p','',r.lastError),E('p','','正确答案 · '+m.answer+'。'+m.why)));
    }
    add(card,add(b,add(E('div'),E('b','',l.topic),E('small','',(r.errors||0)+' 次错误 · '+rank(l)+(Number.isFinite(r.due)&&r.due>now()?' · '+new Date(r.due).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+' 复习':'')),...(r.lastWrong&&r.lastError?[E('p','',r.lastError)]:[])),E('span','','›')));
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
  const rules=[[/切线|斜率/,'tangent'],[/极值|单调|极大值|极小值/,'monotone'],[/同级比较|as\s+[^.。!?]{1,45}\s+as\b/i,'comparison'],[/although|despite|in spite of|让步/i,'contrast'],[/根式|有理化|共轭|√/,'rational'],[/极限|lim\s*\(|趋近|无穷小/i,'limit'],[/复合|链式|sin\s*\(?.*x[²^]|cos\s*\(?.*x[²^]/i,'chain'],[/导数|求导|乘积|导函数/i,'derivative'],[/only\s+(when|after)|倒装/i,'inversion'],[/that\s*\/\s*what|名词性|从句|\bwhat\b.*\bthat\b/i,'clauses'],[/时态|since\b|完成时|yesterday\b/i,'tense'],[/阅读|yet\b|despite\b|nevertheless\b|转折/i,'reading']];
  const matches=t=>rules.filter(([re])=>re.test(t)).map(([,id])=>id);
  msg.role='status';
  const saved=E('div','t-imported');const docs=db.documents=Array.isArray(db.documents)?db.documents.filter(x=>x&&typeof x.text==='string').slice(0,50):[];
  function draw(){saved.replaceChildren();for(const item of docs.slice().reverse()){
   const related=[...new Set([item.lesson,...matches(item.text)])].map(id=>list.find(l=>l.id===id)).filter(Boolean);
   const d=add(E('details','teacher'),E('summary','',item.text.slice(0,40)+(item.text.length>40?'…':'')),E('p','t-importtext',item.text));
   if(related.length){for(const l of related)d.append(btn('建议学习 · '+l.topic,()=>lesson(l,'board')))}else d.append(E('p','','尚未识别知识点，请到手动录题补充学科、题目与解析。'),btn('手动录题',()=>go('录题')));
   saved.append(d)
  }}
  add(card,input,file,btn('识别并加入本机资料',()=>{
   const t=input.value.trim();if(!t||t.length>10000){msg.textContent='请输入 1 至 10000 字的学习内容。';return}
   if(docs.some(d=>d.text===t)){msg.textContent='这份内容已加入。';return}
   if(docs.length>=50){msg.textContent='已达 50 份上限，请先备份。';return}
   const hit=rules.find(([re])=>re.test(t)),l=hit&&list.find(l=>l.id===hit[1]);
   docs.push({text:t,lesson:l?.id||null});if(!save()){docs.pop();msg.textContent='未能保存，请复制原文后检查本机存储。';return}input.value='';file.value='';msg.textContent=l?'已保存，匹配到 '+matches(t).length+' 个知识点':'已保存原文，暂无可靠匹配。';draw();saved.firstElementChild.open=true
  },'primary'),msg,saved,btn('JSON专题导入与完整备份',()=>go('管理')),btn('双语句子导入',()=>go('首页')));
  draw()
 }
 for(const [label,action,symbol] of [['学习',choose,'book'],['视频',()=>video('reading'),'play'],['分析',analysis,'chart'],['资料',imports,'folder']]){
  const b=btn(label,action);b.prepend(icon(symbol));rail.append(b);
 }
 if(playNow)video('reading');else choose();
};
