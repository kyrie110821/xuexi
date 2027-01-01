'use strict';
window.HeroLingo=({E,add,btn,icon,data,save,go,view,today})=>{
 const bank=window.heroBank().concat(window.mathStart||[],window.zjDerivative||[]), find=id=>bank.find(x=>x.id===id);
 const db=data.hero??={}, map=k=>db[k]??={};
 const done=map('done'),draft=map('draft'),wrong=map('wrong'),notes=map('notes'),days=map('days'),pos=map('pos'),star=map('star');
 const row=(...x)=>add(E('div','hrline'),...x),box=()=>E('section','hrbox'),p=t=>E('p','',t),h=t=>E('h2','',t),sm=t=>E('small','',t);
 const fold=(title,...x)=>add(E('details'),E('summary','',title),...x);
 const root=E('div','hr'),nav=E('nav','hrnav'),main=E('div','hrmain'),stats=E('aside','hrstats');
 const dock=E('nav','hrdock'),sheet=E('dialog','hrsheet');
 dock.setAttribute('aria-label','课堂快捷导航');sheet.setAttribute('aria-label','全部课程');
 add(view,add(root,nav,main,stats,dock,sheet));
 function shade(){
  document.body.dataset.frost=db.night?'night':'day';
  document.querySelector('meta[name="theme-color"]').content=db.night?'#101b35':'#deefff'
 }
 shade();
 function shortcuts(){
  const open=()=>{
   const choices=E('div','hrchoices');
   for(const b of nav.querySelectorAll('button')){
    const copy=b.cloneNode(true);
    copy.onclick=()=>{sheet.close();b.click()};choices.append(copy)
   }
   sheet.replaceChildren(row(h('全部课程'),btn('完成',()=>sheet.close())),choices);
   sheet.showModal()
  };
  const tabs=[['今天','home',()=>select(labels[0])],['课程','stack',open],['视频','play',()=>go('视频')],['错题','bookmark',()=>select('错题本')],['数学','math',()=>select('数学')]];
  const active=mode===labels[0]?0:mode==='错题本'?3:['数学','导数公式','升本导数'].includes(mode)?4:1;
  dock.style.setProperty('--pos',active);
  dock.replaceChildren(...tabs.map(([name,symbol,fn],j)=>{
   const b=button(name,symbol,fn);if(j===active)b.setAttribute('aria-current','page');return b
  }))
 }
 const labels=['今日闯关','语法','阅读','完形','翻译','写作','简答','七选五','选词','随机练习','限时模拟','错题本','收藏夹','学习报告','拍照学习','数学','导数公式','升本导数'];
 let mode=labels.includes(db.mode)?db.mode:labels[0],timer,stream,run=0;
 const daily=()=>days[today()]??={ids:[],seconds:0};
 const live=()=>bank.filter(q=>done[q.id]);
 const pct=a=>{const b=a.filter(x=>x.options&&done[x.id]);return b.length?Math.round(100*b.filter(x=>done[x.id].ok).length/b.length)+'%':'—'};
 const letters='ABCDEFGHIJKLMNO';
 const stop=()=>{run++;clearInterval(timer);stream?.getTracks().forEach(t=>t.stop());stream=null;window.speechSynthesis?.cancel()};
 let last=Date.now();
 const pulse=setInterval(()=>{const now=Date.now();if(!document.hidden&&now-last<16000){daily().seconds+=Math.round((now-last)/1000);save()}last=now},10000);
 window.disposeHero=()=>{stop();clearInterval(pulse);delete document.body.dataset.frost;document.querySelector('meta[name="theme-color"]').content=document.documentElement.dataset.theme==='dark'?'#111827':'#deefff'};
 function speak(text,el,rate=.86){
  if(!window.speechSynthesis){el.textContent='设备缺少语音，请安装英文语音包';return}
  const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=rate;
  u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))el.textContent='无法朗读，请检查英文语音包和音量'};
  speechSynthesis.cancel();speechSynthesis.speak(u)
 }
 function shuffled(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const pool=()=>bank.filter(x=>!x.math&&x.options?.length===4);
 const select=m=>{mode=m;db.mode=m;save();render();window.scrollTo(0,0)};
 function button(label,symbol,fn){const b=btn(label,fn);b.prepend(icon(symbol));return b}
 function plan(){
  if(db.date!==today()||!db.plan?.every(find)){
   const a=pool(),seen=live().filter(q=>q.options),level=seen.length<3?2:parseInt(pct(seen))<55?1:parseInt(pct(seen))<80?3:4;
   const priority=q=>wrong[q.id]?0:done[q.id]?20:Math.abs(q.level-level)+1;
   db.plan=(seen.length?shuffled(a).sort((x,y)=>priority(x)-priority(y)):['g0','g1','court0','court1','lunch0'].map(find)).slice(0,5).map(x=>x.id);
   db.date=today();pos['今日闯关']=0;save()
  }return db.plan.map(find)
 }
 function list(){
  if(mode===labels[0])return plan();
  if(mode==='错题本'||mode==='收藏夹'||mode==='随机练习'||mode==='限时模拟'){
   if(mode==='随机练习')return (db.random??=shuffled(pool()).slice(0,10).map(q=>q.id)).map(find).filter(Boolean);
   if(mode==='限时模拟')return bank.filter(q=>!q.math&&q.group!=='语法'&&!(q.group==='简答'&&q.id.startsWith('jobs')));
   return bank.filter(q=>(mode==='错题本'?wrong:star)[q.id])
  }
  return bank.filter(q=>q.group===mode)
 }
 function links(){
  nav.replaceChildren(E('strong','hrlogo','HeroLingo'));
  labels.forEach((s,i)=>{
   const b=button(s,['home','english','book','stack','formula','add','calendar','target','book','arrow','chart','bookmark','check','chart','folder','math','formula','target'][i],()=>select(s));b.setAttribute('aria-pressed',String(s===mode));nav.append(b)
  });
  add(nav,button('单词记忆','book',()=>go('单词')),button('听练与导入','english',()=>go('首页')),button('视频课堂','play',()=>go('视频')),button('数学课堂','math',()=>go('课堂')),button('导入与备份','folder',()=>go('管理')));
 }
 const bar=(n,d)=>{let e=E('progress');e.max=d||1;e.value=n;e.setAttribute('aria-label','完成 '+n+' / '+d);return e};
 function report(){
  const a=live(),xp=a.reduce((v,q)=>v+(done[q.id].ok?10:2),0),lv=Math.floor(xp/50)+1,miss=bank.filter(x=>wrong[x.id]),n=daily().ids.length;
  const s=box(),r=box();stats.replaceChildren(s,r);
  const d=new Date();let streak=0;while(days[[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')]?.ids.length){streak++;d.setDate(d.getDate()-1)}
  add(s,row(h('今日战绩'),sm('LV. '+lv)),E('b','hrxp',xp+' XP'),bar(xp%50,50),sm(['新秀球鞋','疾风护腕','闪电披风','黄金战甲'][Math.min(lv-1,3)]+' · 再得 '+(50-xp%50)+' XP 升级'));
  for(const [k,v] of [['今日完成',n+' 题'],['客观题正确率',pct(a)],['连续学习',streak+' 天'],['今日在页',Math.floor(daily().seconds/60)+' 分钟']])s.append(row(sm(k),E('b','',v)));
  add(r,h('教练建议'),p(miss.length?'先订正「'+miss[0].topic+'」。逐个解释其他选项错在哪里，再合上解析重做。':n>=5?'今天已练满 5 题。听一遍短文，尝试用自己的话复述。':'今天先做 5 题。看不懂时先找谁在做什么，再看时间和转折。'),btn(miss.length?'订正错题 · '+miss.length:'查看学习报告',()=>select(miss.length?'错题本':'学习报告')));
  const offline=box(),msg=sm('本机文件可直接学习，进度请定期备份。');
  add(offline,h('离线学习'),msg);stats.append(offline);
  if(location.protocol!=='file:'){
   msg.textContent='首次请联网下载，完成后在同一浏览器打开。';
   const get=btn('保存课程和视频',async()=>{
    get.disabled=true;msg.textContent='正在核对离线资源…';
    try{
     if(!navigator.serviceWorker)throw Error();
     const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(reject,20000))]);
     const channel=new MessageChannel();
     await new Promise((resolve,reject)=>{
      const time=setTimeout(reject,90000);
      channel.port1.onmessage=e=>{clearTimeout(time);e.data===true?resolve():reject()};
      reg.active.postMessage('save18',[channel.port2])
     });
     msg.textContent='已核对课程和两段视频。可断网后重新打开测试。'
    }catch{msg.textContent='下载未完成。请关闭旧标签页，联网重开后重试。'}finally{get.disabled=false}
   });offline.append(get)
  }
  offline.append(btn('备份学习记录',()=>go('管理')));
  if(n>=5)s.append(E('b','hrmedal','★ 今日五连练'));
 }
 function jump(i){pos[mode]=i;save();render();main.querySelector('.hrq')?.scrollIntoView?.({block:'start'})}
 function render(){
  stop();links();shortcuts();report();main.replaceChildren();
  const theme=btn('',()=>{db.night=!db.night;save();shade();paintTheme()},'hrtheme');
  function paintTheme(){theme.replaceChildren(icon(db.night?'sun':'moon'));theme.setAttribute('aria-label',db.night?'切换浅色':'切换深色')}
  paintTheme();
  const ring=btn(String(daily().ids.length),()=>select('学习报告'),'hrring');
  ring.style.setProperty('--done',Math.min(100,daily().ids.length*20)+'%');
  ring.setAttribute('aria-label','今日完成 '+daily().ids.length+' 题，查看学习报告');
  const head=add(E('div','hrhero'),E('i','hravatar'),add(E('div','hrheading'),sm('HeroLingo'),E('h2','',mode)),ring,theme);
  main.append(head);
  if(['数学','导数公式'].includes(mode))main.append(btn('专升本导数 · 综合训练',()=>select('升本导数'),'hrprimary'));
  if(mode==='升本导数')main.append(row(sm('原创模拟 · 建议先写过程再选答案'),btn('查导数公式',()=>select('导数公式'))));
  if(mode==='数学'&&window.derivativeShelf)main.append(button('导数公式速查','formula',()=>select('导数公式')));
  if(mode==='导数公式'){
   main.append(btn('‹ 返回数学',()=>select('数学')),window.derivativeShelf({E,add,btn,go}));return
  }
  if(mode==='学习报告'){
   const s=box();main.append(s);add(s,h('能力分析'),p('按每题最近一次提交计算。简答、翻译与写作单独自评。'));
   for(const g of [...labels.slice(1,9),'数学','升本导数']){const a=bank.filter(x=>x.group===g),n=a.filter(x=>done[x.id]).length;add(s,row(E('b','',g),sm(n+'/'+a.length+'　'+pct(a)),btn('练习',()=>select(g))),bar(n,a.length))}
   for(const n of [7,30]){let count=0;for(let i=0;i<n;i++){let d=new Date();d.setDate(d.getDate()-i);count+=days[[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')]?.ids.length||0} s.append(p('近 '+n+' 天共练习 '+count+' 题次（每日去重）'))}
   for(const d of Object.keys(days).sort().reverse().slice(0,31))s.append(sm(d+'　'+days[d].ids.length+' 题 · '+Math.floor(days[d].seconds/60)+' 分钟'));
   for(const q of bank.filter(q=>notes[q.id]))s.append(fold(q.prompt,p(notes[q.id])));
   return
  }
  if(mode==='拍照学习')return camera();
  let a=list(),exam=mode==='限时模拟';
  if(!a.length){main.append(add(box(),h(mode==='错题本'?'还没有待订正的题':'还没有收藏'),btn('去练习',()=>select('语法'))));return}
  let i=Math.min(pos[mode]||0,a.length-1),q=a[i],id=q.id;
  const test=db.exam??={answers:{},draft:{}},ans=exam?test.answers:done,work=exam?test.draft:draft;
  const card=box();card.classList.add('hrq');main.append(card);
  if(exam&&!test.end){
   add(card,h('原创缩编模拟 · '+a.length+' 题'),p('150 分钟。阅读、七选五、选词、完形、简答、翻译和写作。部分篇幅缩短，客观题按答对题数统计，主观题对照参考自评。计时期间切换页面仍计时。'),btn('开始计时',()=>{test.end=Date.now()+9000000;pos[mode]=0;save();render()},'hrprimary'));return
  }
  if(exam&&Date.now()>=test.end)test.over=true;
  const locked=exam&&!test.over,record=!exam&&(db.retry===id||mode==='今日闯关'&&!daily().ids.includes(id))?undefined:ans[id],submitted=!!record||exam&&test.over;
  if(mode==='随机练习')card.append(btn('换一组',()=>{delete db.random;jump(0)}));
  const clock=btn('',()=>{if(exam){if(confirm('现在交卷并查看结果？')){test.over=true;save();render()}}else{db.until=db.until>Date.now()?0:Date.now()+300000;save();render()}});
  function tick(){const t=Math.ceil(((exam?test.end:db.until)-Date.now())/1000);clock.textContent=t>0?(exam?'交卷 ':'停止 ')+Math.floor(t/60)+':'+String(t%60).padStart(2,'0'):exam?'已交卷':db.until?'时间到 · 再计时':'计时 05:00';if(exam&&!test.over&&t<=0){test.over=true;save();render()}}
  if(exam&&test.over){
   const obj=a.filter(x=>x.options);add(card,E('b','','客观题答对 '+obj.filter(x=>ans[x.id]?.ok).length+' / '+obj.length+' · 其余请自评'),btn('重新模拟',()=>{if(confirm('开始新一轮会清除上次模考答卷，继续吗？')){delete db.exam;jump(0)}}))
  }else{tick();timer=setInterval(tick,1000)}
  const n=a.filter(x=>mode==='今日闯关'?daily().ids.includes(x.id):ans[x.id]).length;
  add(card,row(E('b','hrtag','第 '+(i+1)+' / '+a.length+' 题'),sm('已做 '+n+(exam||pct(a)==='—'?'':' · '+pct(a))),...(exam&&test.over?[]:[clock])),bar(n,a.length));
  const sel=E('select');sel.setAttribute('aria-label','跳转题目');
  a.forEach((x,j)=>{let o=E('option','',(ans[x.id]?'✓ ':'')+(j+1)+'　'+(x.title||x.group)+' · '+x.topic);o.value=String(j);sel.append(o)});sel.value=String(i);sel.onchange=()=>jump(+sel.value);
  const fav=btn('',()=>{star[id]=!star[id];save();render()},'hrfav');fav.append(icon('bookmark'));fav.setAttribute('aria-label',star[id]?'取消收藏':'收藏');fav.setAttribute('aria-pressed',String(!!star[id]));add(card,row(sel,fav));
  let evidence;
  if(q.paras||q.body){
   const article=E('article');article.append(h(q.title));
   if(q.paras)q.paras.forEach(([en,zh,tip],k)=>{
    const para=add(E('section'),sm('第 '+(k+1)+' 段'),p(en));
    if(!locked){const cn=zh.split('|'),sent=en.match(/[^.!?]+[.!?]”?/g)||[];
     const detail=fold('翻译与拆句',p(tip));
     cn.forEach((t,j)=>{if(cn.length===sent.length)detail.append(p(sent[j]));detail.append(sm(t))});
     const read=btn('听原文',()=>speak(en,read));add(para,read,detail)}
    if(q.p===k+1)evidence=para;article.append(para)
   });else{const [l,r]=q.body.split(q.mark);evidence=E('mark','',q.mark);article.append(add(p(l),evidence,document.createTextNode(r)))}
   card.append(article);evidence??=article
  }
  if(q.math&&q.rows){
   const board=add(E('article','mathintro'),h(q.topic),p(q.intro),E('b','hrtag',q.formula),p(q.basic));
   board.style.maxHeight='none';
   const steps=q.rows.map((v,k)=>{
    const [line,why]=v.split('｜');
    const step=fold('第 '+(k+1)+' 步　'+line,p(why));step.open=k===0;return step
   });
   add(board,...steps,btn('逐步展开',e=>{
    const next=steps.find(x=>!x.open);if(next)next.open=true;else steps.forEach(x=>x.open=false);
    e.currentTarget.textContent=steps.every(x=>x.open)?'收起步骤':'逐步展开'
   }),row(btn('动态图像',()=>go('动画')),btn('查公式',()=>go('公式'))));
   add(card,board,E('b','hrtag','换个数字，自己算一遍'));
  }
  const title=E('h3','',q.prompt);card.append(title);
  const input=E('textarea'),opts=E('div','hropts'),submit=btn('提交答案',check,'hrprimary'),feedback=E('div','hrfeedback');
  if(q.options){
   q.options.forEach((v,k)=>{
    const b=btn('',()=>{work[id]=k;save();paint()});
    add(b,E('b','',letters[k]),E('span','',v));opts.append(b)
   });
   function paint(){[...opts.children].forEach((b,k)=>{b.disabled=submitted;b.setAttribute('aria-pressed',String((record?.value??work[id])===k));if(submitted&&!locked)b.className=k===q.answer?'hrok':k===record?.value?'hrbad':''});submit.disabled=!Number.isInteger(work[id])}
   paint();card.append(opts)
  }else{
   input.rows=q.group==='写作'?9:4;input.placeholder=q.topic==='英译中'?'输入中文译文':'输入你的英文答案';input.value=record?.value??work[id]??'';input.readOnly=submitted;
   const count=sm('');input.oninput=()=>{work[id]=input.value;save();count.textContent=(input.value.match(/[a-z]+(?:'[a-z]+)?/gi)||[]).length+' 词 · 本机保存';submit.disabled=!input.value.trim()};input.oninput();add(card,input,count)
  }
  function check(){
   if(locked&&Date.now()>=test.end)return render();
   const ok=q.options?work[id]===q.answer:null;
   if(!exam)delete db.retry
   ans[id]={ok,value:work[id],at:Date.now()};if(!exam&&q.options)wrong[id]=!ok;
   if(!exam)delete draft[id];if(!daily().ids.includes(id))daily().ids.push(id);save();render();
   const f=main.querySelector('.hrfeedback');f?.scrollIntoView?.({block:'center'})
  }
  const explain=()=>{
   feedback.replaceChildren(h('跟着老师拆解'));
   if(evidence)feedback.append(btn(q.p?'定位第 '+q.p+' 段':'回看原文',()=>{evidence.classList.add('hrevidence');evidence.scrollIntoView({block:'center'})}));
   q.steps.forEach((s,j)=>add(feedback,E('b','hrtag','0'+(j+1)+'　'+(['读懂题意','找到线索','推到答案','避开陷阱','总结'][j])),p(s)));
   if(q.chunks)for(const c of q.chunks.split('|'))feedback.append(E('span','hrchunk',c));
   if(q.details)q.details.forEach((s,j)=>feedback.append(p(letters[j]+' · '+q.options[j]+'　'+s)));
   if(q.options)feedback.append(E('b','','答案 '+letters[q.answer]+'　'+q.options[q.answer]));
   else add(feedback,h('参考答案 · 可有多种表达'),p(q.model),sm('核对是否漏译、时态是否一致、有没有回应题目要求。此处不自动打分。'));
   const full=q.model||q.prompt.replace('____',q.options[q.answer]);
   if(!q.math&&/[a-z]/i.test(full)){const listen=btn('慢速朗读',()=>speak(full,listen,.7));feedback.append(listen)}
   feedback.scrollIntoView?.({block:'start'})
  };
  if(!submitted)card.append(submit);
  else{
   card.append(E('b','hrtag',locked?'已提交，交卷后查看解析':!record?'未作答':!q.options?'已保存，请对照范文自评':record.ok?'回答正确！':'再想想，你选了 '+letters[record.value]));
   if(!locked)card.append(btn('查看解析',explain,'hrprimary'));
   if(!exam)card.append(btn('重新练习',()=>{delete draft[id];db.retry=id;save();render()}))
  }
  if(!locked&&!submitted)card.append(fold('我看不懂，先给提示',p(q.steps[0]),p(q.steps[1])));
  card.append(feedback);
  const prev=btn('上一题',()=>jump(i-1));prev.disabled=!i;
  const next=btn(i<a.length-1?'下一题':locked?'交卷':'查看报告',()=>i<a.length-1?jump(i+1):locked?clock.click():select('学习报告'),'hrnext');
  add(card,row(prev,next));
  const note=E('textarea');note.placeholder='写下我错在哪里…';note.value=notes[id]||'';note.oninput=()=>{notes[id]=note.value;save()};card.append(fold('我的笔记',note));
  if(!exam)card.append(sm('原创模拟 · 本组正确率按已提交客观题计算'));
 }
 function camera(){
  const s=box(),v=E('video'),c=E('canvas'),file=E('input'),msg=p('仅在点击后请求摄像头权限。照片只在本页预览。'),out=E('textarea');main.append(s);
  v.playsInline=true;v.muted=true;v.hidden=c.hidden=true;file.type='file';file.accept='image/*';out.placeholder='输入或粘贴英文，可朗读和挖空练习';
  function draw(x,w,h){if(!w||!h)return;const scale=Math.min(1,1600/Math.max(w,h));c.width=w*scale;c.height=h*scale;c.getContext('2d').drawImage(x,0,0,c.width,c.height);c.hidden=false;close();msg.textContent='可对照照片录入英文，或用系统文字识别后粘贴。'}
  function close(){stop();v.srcObject=null;v.hidden=true;shot.disabled=true}
  const shot=btn('拍照',()=>draw(v,v.videoWidth,v.videoHeight));shot.disabled=true;
  const open=btn('开启摄像头',async()=>{close();let n=run;try{const feed=await navigator.mediaDevices.getUserMedia({video:true,audio:false});if(run!==n){feed.getTracks().forEach(t=>t.stop());return}stream=feed;v.srcObject=feed;v.hidden=false;await v.play();shot.disabled=false}catch{if(n===run){close();msg.textContent='无法开启，请允许相机权限或上传图片'}}});
  file.onchange=async()=>{try{const img=await createImageBitmap(file.files[0]);draw(img,img.width,img.height);img.close()}catch{msg.textContent='图片无法读取，请换成 JPG 或 PNG'}};
  const read=btn('朗读',()=>out.value.trim()?speak(out.value,read):msg.textContent='请先输入英文'),task=E('div');
  add(s,msg,row(open,shot,btn('关闭相机',close)),v,file,c,out,read,btn('生成填空',()=>{let a=out.value.match(/\b[a-zA-Z]{4,}\b/g);if(!a){msg.textContent='请输入含至少一个四字母单词的英文句子';return}const w=shuffled(a)[0],x=E('input'),r=p('');task.replaceChildren(p(out.value.replace(w,'____')),x,btn('核对拼写',()=>{r.textContent=x.value.trim().toLowerCase()===w.toLowerCase()?'正确':'原文用词为 '+w}),r)}),task)
 }
 render()
};
