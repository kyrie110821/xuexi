'use strict';
window.EnglishCoach=({E,add,btn,view,data,save,go})=>{
 const norm=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 const old=data.english||{}, local=Array.isArray(old.local)?old.local.filter(a=>Array.isArray(a)&&a.length===4&&a.every(x=>typeof x==='string')&&/^local-/.test(a[0])&&a[2].match(/[a-z]/i)):[];
 const stats=old.stats&&typeof old.stats==='object'&&!Array.isArray(old.stats)?old.stats:{};
 const state=data.english={local,stats,current:old.current};
 const rows=[...window.englishRows,...local], get=r=>stats[r[0]]||{}, full=r=>r[4]?r[2].replace(/[\[\]]/g,''):r[2];
 const root=E('div','coach'),body=E('div'),bar=E('div','glass enbar');
 add(view,add(root,bar,body));
 const due=r=>get(r).due<=Date.now();
 const next=skip=>rows.filter(r=>r!==skip&&due(r)).sort((a,b)=>get(a).due-get(b).due)[0]||rows.find(r=>r!==skip&&!get(r).tries)||rows.filter(r=>r!==skip).sort((a,b)=>get(a).due-get(b).due)[0];
 const synth=window.speechSynthesis;
 let active,session;
 function panel(label){
  synth?.cancel();
  [...bar.children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===label));
  const card=E('section','glass enpane');body.replaceChildren(card);return card;
 }
 function begin(r){
  state.current=r[0];session={r,stage:r[4]?0:1,answer:null,hint:false,draft:'',error:false};save();practice();
 }
 function practice(){
  const {r,stage,answer}=session,[id,topic,clue,zh,wrong,reason]=r;
  const card=panel('听练'), text=full(r),key=wrong?clue.match(/\[(.*?)\]/)[1]:'';
  const group=rows.filter(x=>x[1]===topic);
  const top=E('div','enline');
  add(card,add(top,E('b','',topic+'  ·  '+(group.indexOf(r)+1)+' / '+group.length),E('span','',stage===0?'听音选词':stage===1?'整句默写':'完成练习')));
  const wave=E('span','enwave'),note=E('div','enstatus');note.role='status';
  for(let i=0;i<35;i++){
   const line=E('i');line.style.height=5+Math.round(41*Math.sin(Math.PI*i/34)**2*(.22+.78*Math.abs(Math.sin(i*2.1))))+'px';
   line.style.animationDelay=-i*.09+'s';wave.append(line);
  }
  function play(rate){
   const fallback=()=>{wave.classList.remove('playing');note.textContent='暂无英语语音，可先选词或点“看原句”。'};
   if(!synth||!window.SpeechSynthesisUtterance)return fallback();
   try{
    synth.cancel();const u=new SpeechSynthesisUtterance(text);
    const voice=synth.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang));
    if(!wrong&&!voice)return fallback();
    if(voice)u.voice=voice;
    u.lang=voice?.lang||'en-US';u.rate=rate;
    active=u;note.textContent='';
    u.onstart=()=>{if(active===u)wave.classList.add('playing')};
    u.onend=()=>{if(active===u)wave.classList.remove('playing')};
    u.onerror=()=>{if(active===u)fallback()};synth.speak(u);
   }catch{fallback()}
  }
  const listen=add(btn('▶  听原句',()=>play(.92),'enplay'),wave);
  wave.setAttribute('aria-hidden','true');
  add(card,add(E('div','enaudio'),listen,btn('慢速',()=>play(.65),'enslow')),note);
  const prompt=E('h2','enphrase');prompt.lang='en';
  if(!stage&&answer===null){
   const [a,b]=clue.split('['+key+']');add(prompt,a,E('span','engap','___'),b);
  }else if(stage!==1||session.visible)prompt.textContent=text;
  add(card,prompt,E('p','enzh',zh));
  const feedback=E('div','enfeedback');feedback.setAttribute('aria-live','polite');
  if(!stage){
   if(answer===null){
    const options=E('div','enopts');
    session.options??=Math.random()<.5?[key,wrong]:[wrong,key];
    add(card,add(options,...session.options.map(x=>btn(x,()=>{session.answer=x;practice()}))));
    card.append(E('small','','原创练习 · 听完选词，再跟读一遍。'));
   }else{
    add(feedback,E('strong','',answer===key?'选对了，读一遍整句':'你选了 '+answer+'，这里用 '+key),E('div','',reason));
    add(card,feedback,btn('试着默写  →',()=>{session.stage=1;practice();body.querySelector('input').focus()},'primary'));
   }
  }else if(stage===1){
   const input=E('input');input.placeholder='写出听到的整句英文';input.value=session.draft;
   input.autocomplete='off';input.spellcheck=false;input.setAttribute('aria-label',input.placeholder);
   input.oninput=()=>session.draft=input.value;
   function check(){
    const got=norm(input.value),expect=norm(text);
    if(!got){feedback.textContent='先试着写一个词。';return}
    if(got!==expect){
     const words=expect.split(' '), typed=got.split(' '),i=words.findIndex((w,j)=>w!==typed[j]);
     session.error=true;
     feedback.textContent=i<0?'对照原句，最后多写了词。':('对照原句，第 '+(i+1)+' 个词应为 '+words[i]+(typed[i]?'，你写的是 '+typed[i]:'')+'。再听一次试试。');return
    }
    const s=get(r),miss=wrong&&answer!==key,clean=!miss&&!session.error&&!session.hint,streak=clean?(s.streak||0)+1:0;
    session.delay=[0,1,3,7,14][Math.min(4,streak)];
    stats[id]={tries:(s.tries||0)+1,ok:(s.ok||0)+Number(clean),choice:(s.choice||0)+Number(!!miss),write:(s.write||0)+Number(session.error),streak,due:Date.now()+(session.delay*86400000||600000)};
    session.stage=2;state.current=next(r)[0];save();practice();
   }
   input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)check()};
   add(card,input,feedback,add(E('div','enopts'),btn(session.visible?'收起原句':'看原句',()=>{session.hint=true;session.visible=!session.visible;card.querySelector('.enopts button').textContent=session.visible?'收起原句':'看原句';prompt.textContent=session.visible?text:''}),btn('核对',check,'primary')),E('small','','忽略大小写和标点。看过原句会安排复习。'));
  }else{
   add(card,E('b','','写对了！'+(session.delay?session.delay+' 天':'10 分钟')+'后安排复习'),btn('下一句  →',()=>begin(next(r)),'primary'));
  }
 }
 function report(){
  const card=panel('分析'),sum=(list,k)=>list.reduce((n,r)=>n+(Number(get(r)[k])||0),0);
  const done=rows.filter(r=>get(r).tries),total=sum(done,'tries'),weak=done.filter(r=>!get(r).streak);
  chat?.report(card);exam?.report(card);
  add(card,E('h2','','学习分析'),E('p','','练过 '+done.length+' / '+rows.length+' 句　到期 '+rows.filter(due).length+' 句'),
   E('div','enfeedback',total?'完成 '+total+' 次，独立一次通过 '+sum(done,'ok')+' 次。选词出错 '+sum(done,'choice')+' 次，默写出错 '+sum(done,'write')+' 次。两种错误可重叠。':'完成第一句后，这里会记录选词和默写的难点。'));
  if(weak.length||rows.some(due))card.append(btn('复习 · '+(weak[0]||rows.find(due))[3],()=>begin(weak[0]||rows.find(due)),'primary'));
  card.append(E('small','','每行显示独立一次通过次数 / 完成次数。点主题练习。'));
  for(const topic of new Set(rows.map(r=>r[1]))){
   const list=rows.filter(r=>r[1]===topic),n=sum(list,'tries');
   const target=list.find(due)||list.find(r=>weak.includes(r))||list.find(r=>!get(r).tries)||list[0];
   const b=btn(topic,()=>begin(target),'enline');
   add(card,add(b,E('span','',n?sum(list,'ok')+' / '+n+'  ›':'开始  ›')));
  }
 }
 function imports(){
  const card=panel('导入'),area=E('textarea'),file=E('input'),msg=E('div','enstatus');
  msg.role='status';area.rows=5;area.placeholder='I like music. | 我喜欢音乐。';file.type='file';file.accept='.txt,.tsv,text/plain';
  file.setAttribute('aria-label','选择文本文件');area.setAttribute('aria-label','双语句子');
  file.onchange=async()=>{try{const f=file.files[0];if(!f)return;if(f.size>100000)throw Error();area.value=await f.text();msg.textContent='已读取，请核对后加入。'}catch{msg.textContent='请选择 100 KB 以内的 UTF-8 文本。'}};
  add(card,E('h2','','我的句子'),E('p','','每行写一句英文和中文，用 | 或制表符分开。也可选择 TXT 文件。'),area,file,msg,
   btn('加入听写',()=>{
    const seen=new Set(rows.map(r=>norm(full(r)))),fresh=[];let skip=0;
    for(const line of area.value.split(/\r?\n/)){
     if(!line.trim())continue;
     const [en,zh,extra]=line.split(/[|｜\t]/).map(x=>x.trim());
     if(extra!==undefined||!zh||!/[a-z]/i.test(en)||!/[\u3400-\u9fff]/.test(zh)||en.length>200||zh.length>200||seen.has(norm(en))){skip++;continue}
     seen.add(norm(en));fresh.push(['local-'+Date.now()+'-'+(local.length+fresh.length),'我的句子',en,zh]);
    }
    if(local.length+fresh.length>500){msg.textContent='本机最多导入 500 句，请减少数量。';return}
    if(!fresh.length){msg.textContent='没有新句子，请检查格式、重复或长度（每栏最多 200 字）。';return}
    local.push(...fresh);rows.push(...fresh);const saved=save();area.value='';
    msg.replaceChildren((saved?'已加入 ':'仅本次可用 ')+fresh.length+' 句，跳过 '+skip+' 行。',btn('开始听写',()=>begin(fresh[0])));
   },'primary'),E('small','','仅存本机，不发布到网站。导入的句子只用设备本地英语语音。可在“分析”里再次练习。'));
 }
 const chat=window.studyScenes&&window.makeConversation?.({E,add,btn,data,save,panel});
 const exam=window.zjPack&&window.makeZJ?.({E,add,btn,data,save,panel});
 if(exam)bar.append(btn("升本",exam.show));
 if(chat)bar.append(btn("漫游",chat.show));
 add(bar,btn('听练',practice),btn('分析',report),btn('导入',imports));
 root.append(btn('数学动画  ›',()=>go('动画'),'enlink'));
 if(chat||exam){session={r:rows.find(due)||rows.find(r=>r[0]===state.current)||next(),stage:0,answer:null,hint:false,draft:"",error:false};if(!session.r[4])session.stage=1;(exam||chat).show();return}
 begin(rows.find(due)||rows.find(r=>r[0]===state.current)||next());
};
