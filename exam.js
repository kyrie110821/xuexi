'use strict';
window.makeZJ=({E,add,btn,data,save,panel})=>{
 const pack=window.zjPack;
 const object=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
 const db=data.zj=object(data.zj),answers=db.answers=object(db.answers),drafts=db.drafts=object(db.drafts);
 const modes=['阅读','简答','完形','翻译','写作'];
 let mode=modes.includes(db.mode)?db.mode:'阅读',book=pack.texts.find(b=>b.key===db.book)||pack.texts[0];
 const words=s=>(s.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)||[]).length;
 const fold=(title,...children)=>add(E('details','zfold'),E('summary','',title),...children);
 function question(card,id,q){
  const [type,stem,para,key,opts]=q;
  const box=E('section','zq'),picks=E('div','zpicks'),note=E('div','zwhy');
  note.setAttribute('aria-live','polite');
  add(card,add(box,E('small','',type),E('h3','',stem),picks,note));
  const order=opts.map((_,i)=>i);
  if(id.startsWith('lunch')){
   const shift=(Number(id.slice(5))*7%11)%4;order.push(...order.splice(0,shift));
  }
  function check(i){
   const a=answers[id];
   const first=Number.isInteger(a?.first)?a.first:i;
   answers[id]={first,last:i};save();draw();score();
  }
  function draw(){
   picks.replaceChildren();note.replaceChildren();
   const index=answers[id]?.last,option=opts[index];
   order.forEach((i,j)=>{
    const b=btn(' ABCD'[j+1]+'.  '+opts[i][0],()=>check(i),'zpick');
    if(i===index)b.classList.add(i===key?'zgood':'zbad');
    picks.append(b);
   });
   if(!Number.isInteger(index)||!option)return;
   const ok=index===key;
   const evidence=para?'看第 '+para+' 段。':'';
   add(note,E('b','',ok?'选对了':'再看一眼线索'),E('p','',evidence+option[1]));
   if(!ok)note.append(fold('看参考答案',E('p','',opts[key].join(' · '))));
   if(id.startsWith('lunch'))note.append(fold('整句还原',E('p','zmodel',stem.replace('____',opts[key][0]).replace(/\[(\d+)\]/g,(_,n)=>{const [options,k]=pack.cloze.items[n-1];return options.split('|')[k]}))));
   if(para)note.append(fold('原文定位',E('p','',book.paras[para-1][0])));
  }
  draw();
 }
 function written(card,id,title,model,tip,kind){
  const input=E('textarea'),count=E('small'),box=E('section','zq');
  input.rows=kind==='写作'?9:2;input.maxLength=kind==='写作'?6000:900;
  input.placeholder=kind==='汉语'?'试着译成中文':'先自己写英文，再展开参考答案';
  input.setAttribute('aria-label',title);input.value=typeof drafts[id]==='string'?drafts[id]:'';
  function update(){
   const n=words(input.value);
   count.textContent=kind==='汉语'?'草稿保存在本机':n+' 词'+(kind==='简答'?(n>=10?' · 试着缩到 10 词以内':' · 少于 10 词'):kind==='写作'?' · 目标约 120 词':'');
  }
  input.oninput=()=>{drafts[id]=input.value;update();save()};update();
  add(card,add(box,E('h3','',title),input,count,fold('参考与思路',E('p','zmodel',model),E('p','',tip))));
 }
 const keys=()=>[...pack.texts.flatMap(t=>t.qs.map((q,i)=>[t.key+i,q[3],q[0]])),...pack.cloze.items.map((q,i)=>['lunch'+i,q[1],'完形'])];
 let badge;
 function score(){
  const list=keys(),attempts=list.filter(([id])=>Number.isInteger(answers[id]?.first)),missed=attempts.filter(([id,key])=>answers[id].first!==key);
  const pending=attempts.filter(([id,key])=>answers[id].last!==key);
  badge.textContent='客观题首答 '+(attempts.length-missed.length)+' / '+attempts.length+' 正确　·　待订正 '+pending.length;
  if(!attempts.length)badge.textContent='原创专项 · 自由选读，点段落下方看拆解';
 }
 function report(card){
  const box=fold('专升本 · 查看首答与订正');
  const groups=new Map();
  for(const [id,key,topic] of keys()){
   const a=answers[id];if(!Number.isInteger(a?.first))continue;
   const row=groups.get(topic)||[0,0];row[0]+=Number(a.first===key);row[1]++;groups.set(topic,row);
   if(a.last!==key){
    const b=pack.texts.find(t=>id.startsWith(t.key));
    box.append(btn('订正 · '+(b?b.name+' '+topic:'完形 '+(Number(id.slice(5))+1)),()=>{
     if(b)book=b;mode=b?'阅读':'完形';show();
     document.getElementById('z-'+id)?.scrollIntoView?.({block:'center'});
    }));
   }
  }
  box.append(E('p','',groups.size?'首次答对　'+[...groups].map(([k,v])=>k+' '+v.join('/')).join('　'):'做完阅读或完形后，按题型查看首答表现。'));
  card.prepend(box);
 }
 function show(){
  db.book=book.key;db.mode=mode;save();
  const card=panel('升本');card.classList.add('zpage');
  const row=E('div','zrow');
  for(const m of modes){const b=btn(m,()=>{mode=m;show()});b.setAttribute('aria-pressed',String(m===mode));row.append(b)}
  badge=E('small','zscore');add(card,row,badge);score();
  if(mode==='阅读'||mode==='简答'){
   const choose=E('div','zrow');
   for(const b of pack.texts){
    const toggle=btn(b.name,()=>{book=b;show()});
    toggle.setAttribute('aria-pressed',String(b===book));choose.append(toggle);
   }
   const intro=E('div','zintro');
   const go=btn(mode==='阅读'?'先看题目 ↓':'先看简答 ↓',()=>card.querySelector('.zq')?.scrollIntoView?.({block:'start'}));
   add(card,choose,add(intro,E('small','','浙江专升本英语  /  原创 · '+words(book.paras.map(p=>p[0]).join(' '))+' 词'),E('h2','',book.title),go));
   book.paras.forEach(([text,cn,tip],i)=>{
    const passage=E('p','ztext',text);passage.lang='en';
    add(card,add(E('div','zpara'),passage,fold('第 '+(i+1)+' 段 · 中文与长句拆解',E('p','',cn),E('p','',tip))));
   });
   if(mode==='阅读')book.qs.forEach((q,i)=>{question(card,book.key+i,q);card.lastElementChild.id='z-'+book.key+i});
   else book.short.forEach(([q,p,a,h],i)=>written(card,book.key+'short'+i,q,a,'第 '+p+' 段。'+h,'简答'));
  }else if(mode==='完形'){
   const c=pack.cloze,parts=c.body.split(/(?<=[.!?])\s+/);
   add(card,E('h2','',c.title),fold('展开完整短文 · 20 空',E('p','zmodel',c.body)));
   c.items.forEach(([options,key,why],i)=>{
    const marker='['+(i+1)+']';
    const n=parts.findIndex(s=>s.includes(marker));const stem=(i===13?parts[n-1]+' ':'')+parts[n].replace(marker,'____');
    question(card,'lunch'+i,['完形 · '+(i+1),stem,0,key,options.split('|').map((o,j)=>[o,j===key?why:'回到上下文判断。'+why])]);card.lastElementChild.id='z-lunch'+i;
   });
  }else if(mode==='翻译'){
   card.append(E('small','','前五句英译汉，后五句汉译英。参考译法不唯一。'));
   pack.translations.forEach(([q,a,tip],i)=>written(card,'trans'+i,q,a,tip,i<5?'汉语':'英语'));
  }else{
   const [title,desc,model,tip]=pack.essay;
   add(card,E('h2','',title),fold('写不出来？先搭三段提纲',E('p','',tip)));
   written(card,'essay1',desc,model,tip,'写作');
  }
  card.append(btn('回到顶部 ↑',()=>window.scrollTo(0,0)));
 }
 return {show,report};
};
