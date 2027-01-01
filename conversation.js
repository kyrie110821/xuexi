'use strict';
window.makeConversation=({E,add,btn,data,save,panel})=>{
 const scenes=window.studyScenes,synth=window.speechSynthesis;
 const old=data.conversation;
 const store=data.conversation={current:old?.current,records:{}};
 const contacts=scenes.map(scene=>{
  const raw=old?.records?.[scene.key],log=[];
  let id='start';
  for(const entry of Array.isArray(raw?.log)?raw.log.slice(0,12):[]){
   const choice=scene.turns[id][3]?.[entry?.pick];
   if(!choice||!Number.isInteger(entry.pick))break;
   log.push({pick:entry.pick,solo:!!entry.solo});id=choice[2];
  }
  const record=store.records[scene.key]={log,rounds:Number.isSafeInteger(raw?.rounds)?raw.rounds:0};
  return {scene,record,id,draft:'',help:false,hint:false};
 });
 let current=contacts.find(c=>c.scene.key===store.current)||contacts[0];
 const normalize=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim()
  .replace(/\bim\b/g,'i am').replace(/\bits\b/g,'it is').replace(/\bill\b/g,'i will').replace(/\bid like\b/g,'i would like').replace(/\bwheres\b/g,'where is')
  .replace(/^(hi |hello |please )+/,'').replace(/ (please|thanks|thank you)$/,'').trim();
 // Give a spelling cue only when one edit separates an English word from a model.
 function spelling(s,choices){
  const typed=s.split(' ');
  for(const choice of choices)for(const form of forms(choice)){
   const goal=form.split(' ');
   if(goal.length!==typed.length)continue;
   const diff=goal.filter((x,i)=>x!==typed[i]);
   if(diff.length!==1||diff[0].length<4)continue;
   const j=goal.findIndex((x,i)=>x!==typed[i]),a=typed[j],b=goal[j];
   if(!/^[a-z]+$/.test(a))continue;
   let i=0;while(a[i]===b[i]&&i<b.length)i++;
   if(a.slice(i+1)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||a.slice(i)===b.slice(i+1)||
      (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)))
    return '你想说 '+b+' 吗？对照一下 '+a+' 和 '+b+'，可以改好后再发。';
  }
  return '';
 }
 function forms(choice){
  const variants=[choice[0],...choice[3].split('|')].map(normalize);
  return variants;
 }
 function match(input,choices,key,id){
  const s=normalize(input);
  if(!s)return -1;
  const list=choices.map(forms);
  const exact=list.findIndex(a=>a.includes(s));if(exact!==-1)return exact;
  const order=s.replace(/^(?:can i (?:have|get)|could i (?:have|get)|i (?:would like|want|need|will have|will take)|do you have) /,'').replace(/^(a |an |some |one )/,'');
  if(key==='campus'&&id==='hobby'){
   if(/^(i (really )?(love|like|enjoy) )?(listening to |playing )?(music|basketball)( a lot| very much)?$/.test(s))return s.includes('music')?0:1;
  }
  if(key==='airport'&&id==='start'){
   if(/^(how (can|do) i get to|where can i find|can you show me (the way to )?)( the)? (baggage claim|train station)$/.test(s))return s.includes('train')?1:0;
  }
  if(key==='cafe'||key==='shop'&&id==='buy')return list.findIndex(a=>a.includes(order));
  return -1;
 }
 const fixes=[
  [/\bi (?:is|are)\b/,'说“我是”时，I 和 am 搭配。把它们连起来读成 I’m。'],
  [/\bi am (?:like|want|need)\b/,'like、want、need 自己就能当动作词。去掉 am，试试 I like music.'],
  [/\bi would likes? to (?:a |some )/,'后面直接接东西时，说 I’d like a latte. 如果接动作才加 to，比如 I’d like to order.'],
  [/\bi (?:likes|wants|needs)\b/,'I 后面用原形，去掉词尾的 s。例如 I like music.'],
  [/\bwhere (?:the|is train station)\b/,'问一个地点时试试 Where is the 加地点，比如 Where is the train station?'],
  [/\b(?:cofee|coffe)\b/,'coffee 有两个 f、两个 e。想点拿铁，可以说 A latte, please.'],
  [/\blate\b/,'late 是迟到。想说拿铁，latte 中间有两个 t。'],
  [/\b(?:musci|muisc)\b/,'音乐拼作 music。分成 mu 和 sic，再写一遍。'],
  [/\bby cash\b/,'现金付款常说 in cash。用卡才说 by card。']
 ];
 function show(){
  const c=current,{scene,record,id}=c,turn=scene.turns[id],[en,zh,tip,choices]=turn;
  const box=panel('漫游');box.classList.add('journey');box.dataset.place=scene.key;
  const strip=E('div','places');strip.setAttribute('aria-label','自由选择场景');
  for(const other of contacts){
   const b=btn(other.scene.name,()=>{current=other;store.current=other.scene.key;save();show()});
   b.setAttribute('aria-pressed',String(other===c));strip.append(b);
  }
  box.append(strip);
  const selected=strip.querySelector('[aria-pressed=true]');
  strip.scrollLeft=selected.offsetLeft-strip.offsetLeft-(strip.clientWidth-selected.offsetWidth)/2;
  const hero=E('div','placehero');
  const art=E('span','placeart',scene.art);art.setAttribute('aria-hidden','true');
  add(box,add(hero,add(E('div'),E('small','',scene.role),E('h2','',scene.title)),art));
  const log=record.log;
  if(log.length){
   const history=E('details','past'),summary=E('summary','','对话回顾 · '+log.length+' 次回应');
   history.append(summary);let pos='start',last;
   for(const item of log){
    const t=scene.turns[pos],a=t[3][item.pick];
    add(history,E('p','',t[0]),E('p','mine',a[0]+'  ·  '+a[1]));last=a;pos=a[2];
   }
   box.append(history);
   const recent=btn('▶  '+last[0],()=>speak(last[0],.78),'lastsaid');
   recent.title=last[1];box.append(recent);
  }
  const auto=log.length>=2&&log.slice(-2).every(entry=>entry.solo);
  const status=E('div','chatstatus');status.setAttribute('role','status');
  function speak(text,speed){
   try{
    synth.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=speed;
    u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))status.textContent='设备没有可用的英语语音，可以先看文字练习。'};synth.speak(u);
   }catch{status.textContent='设备没有可用的英语语音，可以先看文字练习。'}
  }
  const speech=E('div','speech'),phrase=E('h3','',en);phrase.lang='en';
  const meaning=E('p','',zh);meaning.hidden=auto&&!c.help;
  const tools=E('div','voicebar');
  const translate=btn(meaning.hidden?'看中文':'隐藏中文',()=>{meaning.hidden=!meaning.hidden;translate.textContent=meaning.hidden?'看中文':'隐藏中文'});
  add(tools,btn('▶ 听原句',()=>speak(en,.95)),btn('慢读',()=>speak(en,.65)),translate);
  add(box,add(speech,phrase,meaning,tools),status);
  const lesson=E('details','teacher');lesson.open=c.help;
  add(lesson,E('summary','','老师讲一讲'),E('p','',tip));
  lesson.ontoggle=()=>{if(lesson.isConnected)c.help=lesson.open};
  box.append(lesson);
  function reply(i,typed){
   log.push({pick:i,solo:typed&&!c.hint});
   c.id=choices[i][2];c.draft='';c.hint=false;c.help=false;
   if(!scene.turns[c.id][3])record.rounds++;
   save();show();
   if(window.scrollY>130)window.scrollTo(0,0);
  }
  if(choices){
   const input=E('input');input.value=c.draft;input.placeholder='用英语回一句…';input.maxLength=140;
   input.setAttribute('aria-label','英语回复');input.autocomplete='off';input.lang='en';
   input.oninput=()=>{c.draft=input.value;status.textContent=''};
   const options=E('div','replies');
   function hints(){
    c.hint=true;options.hidden=false;options.replaceChildren();
    for(const [i,a] of choices.entries()){
     const b=btn('',()=>reply(i,false),'model');
     add(b,E('b','',a[0]),E('small','',a[1]));
     const audio=btn('▶',()=>speak(a[0],.74));audio.setAttribute('aria-label','慢读 '+a[0]);
     add(options,add(E('div'),b,audio));
    }
   }
   function submit(){
    if(!input.isConnected)return;
    const raw=input.value.trim();if(!raw){hints();return}
    const general=normalize(raw);
    if(/^(hi|hello|hey|good morning|good afternoon)$/.test(raw.toLowerCase().replace(/[.,!?]/g,''))){
     status.textContent='Hi there! 你好！'+zh;return;
    }
    if(/^(please )?(speak slowly|speak more slowly|can you speak slowly|could you speak more slowly)$/.test(general)){
     speak(en,.55);status.textContent='Of course! 我再慢一点。';return;
    }
    const answer=match(raw,choices,scene.key,id);
    if(answer>=0){reply(answer,true);return}
    const s=normalize(raw),fix=fixes.find(([re])=>re.test(s));
    if(/^(please )?(say that again|can you repeat that|could you say that again|pardon|sorry|again|i dont understand)$/.test(s)){
     speak(en,.64);meaning.hidden=false;translate.textContent='隐藏中文';lesson.open=true;status.textContent='我放慢一点，再说一遍。';return;
    }
    status.textContent=fix?fix[1]:spelling(s,choices)||'这句话我暂时接不上。可以参考下面的表达，换个说法再试。';
    hints();
   }
   input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)submit()};
   const hint=btn('不知道怎么说？',()=>{if(options.hidden)hints();else options.hidden=true},'helpme');
   options.hidden=true;if(c.hint)hints();
   add(box,add(E('div','compose'),input,btn('发送',submit,'primary')),hint,options);
   if(!log.length)box.append(E('small','chatnote','本机情景对话 · 回复后显示可跟读的示范说法'));
   else if(auto)box.append(E('small','chatnote','你已独立回应两次，试试先听英文。点“看中文”随时恢复。'));
  }else{
   add(box,E('p','wrapup','这段对话里，你独立回应了 '+log.filter(x=>x.solo).length+' 次。展开上方对话可以回顾常用说法。'));
  }
  if(log.length)box.append(btn('重新聊一次',()=>{record.log=[];c.id='start';c.hint=false;c.help=false;c.draft='';save();show()},'restart'));
 }
 function report(card){
  const list=E('details','teacher');list.append(E('summary','','情景对话 · 已聊完 '+contacts.reduce((n,c)=>n+c.record.rounds,0)+' 次'));
  for(const c of contacts){
   const log=c.record.log,solo=log.filter(r=>r.solo).length;
   list.append(btn(c.scene.name+' · '+(log.length?'本轮独立回应 '+solo+' / '+log.length:'去聊聊'),()=>{current=c;store.current=c.scene.key;save();show()}));
  }
  card.prepend(list);
 }
 return {show,report};
};
