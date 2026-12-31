'use strict';
/* Graphs share one timeline. Only the visible graph requests frames. */
window.StudyMotion = (() => {
  const element = (name, cls, str) => {
    const el = document.createElement(name);
    if (cls) el.className = cls;
    if (str !== undefined) el.textContent = str;
    return el;
  };
  function button(cls, label, handler) {
    const el = element('button',cls,label);
    el.type='button';
    el.onclick=handler;
    return el;
  }
  const clamp = (n,lo,hi) => Math.max(lo, Math.min(hi,n));
  const fmt = (n,places=3) => String(Number(n.toFixed(places))).replace('-','−');
  const signed = n => n<0 ? '('+fmt(n)+')' : fmt(n);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let manual=false, active=null, firstVisit=true;
  try {manual=localStorage.getItem('tx-quiet')==='1'}catch{}
  const still=()=>manual || reduced.matches;
  function setQuiet(){
    document.documentElement.classList.toggle('quiet',still());
    const b=document.querySelector('#motion-toggle');
    if(b) {
      b.setAttribute('aria-pressed',String(still()));
      b.title=reduced.matches?'已跟随系统减少动态效果':still()?'恢复界面动效':'减少动态效果';
      b.setAttribute('aria-label',b.title);
      b.disabled=reduced.matches;
    }
    if(still()) active?.pause();
  }
  reduced.addEventListener?.('change',setQuiet);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)active?.pause();
  });
  function toggleQuiet(){
    manual=!manual;
    try{localStorage.setItem('tx-quiet',manual?'1':'0')}catch{}
    setQuiet();
  }
  function svg(tag,attrs={},parent){
    const obj=document.createElementNS('http://www.w3.org/2000/svg',tag);
    set(obj,attrs);
    if(parent)parent.append(obj);
    return obj;
  }
  function set(node,attrs){
    for(const [k,v] of Object.entries(attrs)) node.setAttribute(k,String(v));
    return node;
  }
  function txt(root,x,y,value,anchor='middle',cls=''){
    const t=svg('text',{x,y,'text-anchor':anchor,class:cls},root);
    t.textContent=value;
    return t;
  }
  const line=(root,x1,y1,x2,y2,cls)=>svg('line',{x1,y1,x2,y2,class:cls},root);
  function dot(root,cls=''){
    const g=svg('g',{class:'orb '+cls},root);
    svg('circle',{r:11,opacity:.16},g);
    svg('circle',{r:5.4,stroke:'var(--dot-edge)','stroke-width':2},g);
    return (x,y)=>set(g,{transform:'translate('+x+' '+y+')'});
  }
  function path(root,d,cls){
    return svg('path',{d,class:cls,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},root);
  }
  // Convert coordinates to a 360 × 208 drawing. Labels stay readable on a phone.
  function plot(root,x0,x1,y1,xt,yt){
    const X=x=>34+300*(x-x0)/(x1-x0), Y=y=>176-154*y/y1;
    for(const x of xt){
      line(root,X(x),16,X(x),176,'gridline');
      txt(root,X(x),194,fmt(x));
    }
    for(const y of yt){
      line(root,29,Y(y),337,Y(y),'gridline');
      txt(root,X(0)-9,Y(y)+4,fmt(y),'end');
    }
    line(root,23,176,342,176,'axis');
    line(root,X(0),180,X(0),13,'axis');
    txt(root,350,179,'x');txt(root,X(0)+12,16,'y');
    function curve(fn,a,b,cls='curve'){
      // A quadratic Bézier represents either of the lines or parabolas exactly.
      const mid=(a+b)/2,ctrl=2*fn(mid)-(fn(a)+fn(b))/2;
      return path(root,'M'+X(a)+' '+Y(fn(a))+' Q'+X(mid)+' '+Y(ctrl)+' '+X(b)+' '+Y(fn(b)),cls);
    }
    return {X,Y,curve};
  }
  function probe(root,tangent){
    const {X,Y,curve}=plot(root,-2.35,2.35,5,[-2,-1,0,1,2],[1,2,3,4,5]);
    curve(x=>x*x,-2.22,2.22);
    const guide=path(root,'','guideline'),tilt=line(root,0,0,0,0,'coral-line');
    const point=dot(root);
    return x=>{
      const y=x*x;
      set(guide,{d:'M'+X(0)+' '+Y(y)+' H'+X(x)+' V'+Y(0)});
      if(tangent){
        const a=Math.abs(x)<1e-9?-2.3:clamp((x*x-.22)/(2*x),-2.3,2.3);
        const b=Math.abs(x)<1e-9?2.3:clamp((x*x+5)/(2*x),-2.3,2.3);
        set(tilt,{x1:X(a),y1:Y(2*x*a-y),x2:X(b),y2:Y(2*x*b-y)});
      } else set(tilt,{x1:X(0),x2:X(x),y1:Y(y),y2:Y(y)});
      point(X(x),Y(y));
      if(tangent)return ['斜率 = 2 × '+signed(x)+' = '+fmt(2*x),
        x===0?'最低点的切线是水平的，斜率正好为 0。':x<0?'橙线从左往右下倾，斜率是负数。试着把 x 移到 0。':'橙线向右上方倾斜。x 越大，斜率越大，坡越陡。'];
      return ['y = '+signed(x)+' × '+signed(x)+' = '+fmt(y,4),
        x===0?'点到达最低处。0 乘 0 还是 0。':x<0?'x 在 0 的左边。两个负数相乘得正数，所以蓝点在横轴上方。':'换成 x = −'+fmt(x)+' 试试。左右两个点到横轴的高度相同。'];
    };
  }
  function limit(root){
    const {X,Y,curve}=plot(root,0,2.25,3.5,[0,.5,1,1.5,2],[1,2,3]);
    curve(x=>x+1,0,2.2);
    path(root,'M'+X(0)+' '+Y(2)+' H'+X(1)+' V'+Y(0),'guideline');
    const l=dot(root),r=dot(root,'coral');
    svg('circle',{cx:X(1),cy:Y(2),r:5,fill:'var(--plot)','stroke-width':2.3,stroke:'var(--curve)'},root);
    txt(root,X(1)-4,Y(2)-23,'(1, 2)','end');
    return x=>{
      l(X(x),Y(1+x));r(X(2-x),Y(3-x));
      return x===1?['高度趋近 2，空心点没有取值','把 1 代进去就成了 0÷0，不能算。看左右两边，高度都在靠近 2，所以极限是 2。']:
        ['左边 y = '+fmt(1+x)+'　右边 y = '+fmt(3-x),'两点从两侧靠近空心点。只要 x ≠ 1，约去 x−1 后就得到 y = x+1。'];
    };
  }
  function secant(root){
    const {X,Y,curve}=plot(root,0,3.2,10,[0,1,2,3],[2,4,6,8,10]);
    curve(x=>x*x,0,3.15);
    line(root,X(.5),Y(0),X(3.2),Y(5.4),'guide-tangent');
    const join=line(root,0,0,0,0,'coral-line');
    const triangle=path(root,'','guideline');
    const b=dot(root,'coral');
    dot(root)(X(1),Y(1));
    txt(root,X(1)-14,Y(1)-9,'A');
    const label=txt(root,0,0,'B');
    return h=>{
      const x=1+h,y=x*x,m=2+h,edge=Math.min(3.2,1+9/m);
      set(join,{x1:X(1-1/m),y1:Y(0),x2:X(edge),y2:Y(1+(edge-1)*m)});
      set(triangle,{d:'M'+X(1)+' '+Y(1)+' H'+X(x)+' V'+Y(y)});
      b(X(x),Y(y));
      set(label,{x:X(x)+12,y:Y(y)-6,opacity:h<.12?0:1});
      return h===0?['这一个点的坡度 = 2','现在两点重合了，直接算会得到 0÷0。回看刚才的数值，坡度越来越接近 2。这就是这一点的导数。']:
        ['斜率 = '+fmt(y-1,4)+' ÷ '+fmt(h)+' = '+fmt(m),
        'A 固定在 (1, 1)。B 比 A 向右走 '+fmt(h)+'，向上走 '+fmt(y-1,4)+'。用上升量除以水平距离。'];
    };
  }
  function sine(root){
    const cx=80,cy=101,r=60,X=a=>173+164*a/360,Y=v=>cy-r*v;
    svg('circle',{cx,cy,r,class:'unit-ring'},root);
    line(root,10,cy,148,cy,'axis');line(root,cx,30,cx,174,'axis');
    line(root,167,cy,344,cy,'axis');line(root,173,26,173,176,'axis');
    for(const n of [-1,1]){
      line(root,173,Y(n),337,Y(n),'gridline');
      txt(root,164,Y(n)+4,fmt(n),'end');
    }
    const samples=[];
    for(let a=0;a<=360;a+=2){
      const p=[X(a),Y(Math.sin(a*Math.PI/180))];
      samples.push(p.join(' '));
      if(a%90===0){
        line(root,X(a),41,X(a),161,'gridline');
        txt(root,X(a),188,a+'°');
      }
    }
    const d='M'+samples.join(' L');
    path(root,d,'ghost-curve');
    const wave=path(root,'','curve'),radius=line(root,cx,cy,0,0,'curve');
    const guide=line(root,0,0,0,0,'guideline'),height=line(root,cx,cy,cx,cy,'coral-line');
    const orbit=dot(root),projection=dot(root,'coral');
    txt(root,cx,19,'单位圆');txt(root,255,19,'正弦曲线');
    return a=>{
      const rad=a*Math.PI/180,s=Math.sin(rad),x=cx+r*Math.cos(rad),y=Y(s);
      set(radius,{x2:x,y2:y});set(height,{y2:y});
      set(guide,{x1:cx,y1:y,x2:X(a),y2:y});
      set(wave,{d:'M'+samples.slice(0,1+Math.floor(a/2)).join(' L')+' L'+X(a)+' '+y});
      orbit(x,y);projection(X(a),y);
      return ['sin '+a+'° '+(a%180===0||[30,90,150].includes(a%180)?'= ':'≈ ')+fmt(s),
        a%180===0?'蓝点在水平轴上，所以高度是 0。圆的半径是 1。':
        a<180?'蓝点在圆心上方，正弦值为正。90° 时最高，正弦值为 1。':'蓝点到了圆心下方，正弦值为负。270° 时最低，正弦值为 −1。'];
    };
  }
  function integral(root){
    const {X,Y,curve}=plot(root,0,2.2,4.5,[0,.5,1,1.5,2],[1,2,3,4]);
    const bars=svg('g',{},root);
    curve(x=>x*x,0,2.1);
    txt(root,70,36,'y = x²','start');
    return n=>{
      const dx=2/n;
      let sum=0;
      bars.replaceChildren();
      for(let i=1;i<=n;i++){
        const a=(i-1)*dx,b=i*dx,h=b*b;
        sum+=dx*h;
        svg('rect',{x:X(a),y:Y(h),width:X(b)-X(a),height:Y(0)-Y(h),class:'column'},bars);
      }
      return ['矩形面积和 ≈ '+fmt(sum),
        '每条宽约 '+fmt(dx,4)+'，用右边的高度会多算约 '+fmt(sum-8/3)+'。切得越细，越接近真实面积 8/3 ≈ 2.667。'];
    };
  }
  const demos=[
    ['平方','平方以后，点有多高？','y = x²','x',-2,2,.01,root=>probe(root,false)],
    ['极限','空心点能有极限吗？','y = (x²−1) / (x−1)','左点 x',0,1,.01,limit],
    ['导数','两点越来越近，坡有多陡？','y = x²，A 的横坐标为 1','间距 h',2,0,.01,secant],
    ['切线','上坡、下坡与水平线','y = x²，斜率 = 2x','x',-2,2,.01,root=>probe(root,true)],
    ['正弦','圆上的点怎样画出波浪？','y = sin θ','角度 θ',0,360,1,sine],
    ['积分','把曲线下方切成小条','y = x²，区间 [0, 2]','条数',1,32,1,integral]
  ];
  // A short, concrete question leads each demonstration. The slider is always usable.
  const warmups=[
    ['平方','如果 x 是 −2，x² 等于多少？','平方就是把一个数和它自己相乘。蓝点有多高，结果就是多少。','−4','4',1,-2,'把 −2 写两遍，(−2) × (−2) = 4。两个负数相乘得到正数。'],
    ['极限','两颗小球靠近时，高度越来越接近几？','看图中间的空心点。沿着蓝线，一颗从左边来，一颗从右边来。','2','1',0,1,'横着看是 1，竖着看是 2。两边的高度都靠近 2，这个目标叫极限。'],
    ['导数','向右走 2 米，上升 8 米，平均每向右 1 米升多少？','从 A 到 B，横向从 1 到 3，高度从 1 到 9。把上升的高度除以横向距离。','4 米','6 米',0,2,'8 ÷ 2 = 4。这就是两点连线的斜率。点播放，让 B 靠近 A，你会看到斜率越来越接近 2。'],
    ['切线','到达碗底时，橙线朝哪边倾斜？','把蓝线看成一个碗，橙线是贴在碗边的小尺子。观察蓝点最低时的尺子。','向右上方','保持水平',1,0,'碗底正好是从下坡变成上坡的位置。尺子是平的，这时的斜率为 0。'],
    ['正弦','蓝点转到正上方，高度是多少？','圆心的高度是 0，从圆心到圆边的距离是 1。右边的橙点跟着蓝点一起升降。','0','1',1,90,'正上方比圆心高 1。蓝点从右边转过 90°，所以 sin 90° = 1。'],
    ['积分','要更贴近蓝色曲线，选哪种切法？','想估算蓝线下的面积，可以先铺上长方形。观察每一条上方多出来的部分。','切成 2 条','切成 32 条',1,32,'切得越细，这道题多算的面积就越少。继续分下去，面积和会越来越接近 8/3，也就是约 2.667。']
  ];
  let homeIndex=0;
  function classroom(root,ui){
    const {play,reset,slow,value,figure,row,select,show,pause,book}=ui;
    const top=element('div','class-top');
    const choose=element('select','lesson-menu');
    choose.setAttribute('aria-label','选择本节主题');
    warmups.forEach(([name],index)=>{
      const opt=element('option','',String(index+1).padStart(2,'0')+' / 06　'+name);
      opt.value=String(index);choose.append(opt);
    });
    const heading=element('h2','prompt');
    const intro=element('p','intro');
    const pick=element('div','pick-two');
    const feedback=element('div','feedback');
    feedback.setAttribute('role','status');
    const next=button('primary next-class','下一题 →',()=>change((homeIndex+1)%warmups.length,true));
    const back=button('previous-class','上一题',()=>change(homeIndex-1,true));
    const link=button('formula-link','公式手册 ›',book);
    const area=element('div','practice');
    const graph=element('div','sandbox');
    const navigation=element('div','class-navigation');
    const head=element('div','prompt-group');
    const live=element('div','live-readout');
    const actions=element('div','class-player');
    const menu=element('div','class-menu');
    menu.append(choose);top.append(menu,link);
    heading.tabIndex=-1;
    head.append(heading,intro);
    live.append(value);
    actions.append(play,row,slow);
    const getReset=button('show-hint','重置',()=>reset.click());
    const strip=element('div','readout-row');
    strip.append(live,getReset);
    graph.append(figure,strip,actions);
    navigation.append(back,next);
    area.append(pick,feedback,navigation);
    const frame=element('div','class-frame');
    frame.append(head,graph,area);
    root.replaceChildren(top,frame);
    root.classList.add('classroom');
    function change(i,focus){
      if(i<0)return;
      homeIndex=i;select(i);choose.value=String(i);
      const [,q,description,a,b,key,target,reason]=warmups[i];
      heading.textContent=q;
      intro.textContent=description;
      next.textContent=i===warmups.length-1?'回到第一题':'下一题 →';
      back.disabled=i===0;
      feedback.replaceChildren();feedback.hidden=true;
      pick.replaceChildren();
      [a,b].forEach((v,j)=>{
        const opt=button('answer-choice','',()=>{
          pause();show(target);
          for(const [idx,item] of [...pick.children].entries()){
            item.classList.toggle('is-right',idx===key);
            item.classList.toggle('is-wrong',idx===j&&idx!==key);
            item.setAttribute('aria-pressed',String(idx===j));
          }
          feedback.hidden=false;
          feedback.replaceChildren(element('b','',j===key?'答对了。':'答案是'+[a,b][key]+'。'),reason);
          if(!still())feedback.animate?.([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:220});
        });
        opt.setAttribute('aria-pressed','false');
        opt.append(element('small','',j?'B':'A'),v);
        pick.append(opt);
      });
      if(focus){
        if(!still())frame.animate?.([{opacity:.3,transform:'translateX(10px)'},{opacity:1,transform:'translateX(0)'}],{duration:200});
        window.scrollTo(0,0);heading.focus({preventScroll:true});
      }
    }
    choose.onchange=()=>change(Number(choose.value),true);
    change(homeIndex,false);
  }
  function build(initial=0,automatic=false,book=null){
    const root=element('section','lab');
    const tabs=element('div','lab-switch');
    tabs.setAttribute('role','group');tabs.setAttribute('aria-label','切换数学动画');
    const figure=element('div','lab-figure');
    const chart=svg('svg',{viewBox:'0 0 360 208',class:'math-graph',role:'img'});
    const content=element('div','lab-explanation');
    const title=element('h3'),formula=element('p','lab-formula');
    const value=element('output','lab-result'),hint=element('p','lab-hint');
    value.setAttribute('aria-live','off');
    const track=element('input','lab-range');track.type='range';
    const label=element('span','lab-value'),row=element('div','lab-row');
    const controls=element('div','lab-controls'),play=button('primary lab-play','播放',toggle);
    const slow=button('lab-speed','1×',()=>{
      rate=rate===1 ? 0.5 : 1;
      slow.textContent=rate+'×';
      slow.setAttribute('aria-label','当前速度 '+rate+' 倍，切换播放速度');
    });
    slow.setAttribute('aria-label','当前速度 1 倍，切换播放速度');
    const reset=button('lab-reset','重置',()=>{pause();show(start)});
    row.append(label,track);
    figure.append(chart);
    controls.append(play,reset,slow);
    content.append(title,formula,value,hint,row,controls);
    const body=element('div','lab-body');body.append(figure,content);
    root.append(tabs,body);
    let start,end,step,unit,draw,current,frame=null,last=null,elapsed=0,rate=1;
    let observer=null,wantsPlay=automatic&&!still(),destroyed=false;
    const duration=9400;
    function show(v){
      current=clamp(Number(v.toFixed(6)),+track.min,+track.max);
      track.value=String(current);
      elapsed=(current-start)/(end-start)*duration;
      const val=fmt(current)+(unit==='角度 θ'?'°':'');
      label.textContent=(book?['x','左 x','间距','x','角度','条数'][homeIndex]:unit)+' = '+val;
      track.setAttribute('aria-valuetext',label.textContent);
      const [result,note]=draw(current);
      value.textContent=result;
      if(note!==hint.textContent)hint.textContent=note;
      chart.setAttribute('aria-label',title.textContent+'，'+label.textContent+'，'+result);
      if(frame===null)play.textContent=current===end?'重播':'播放';
    }
    function pause(){
      wantsPlay=false;
      if(frame!==null)cancelAnimationFrame(frame);
      frame=last=null;
      play.textContent=current===end?'重播':'播放';
      root.classList.remove('playing');
    }
    function advance(now){
      if(destroyed||!root.isConnected||document.hidden){pause();return}
      if(last!==null)elapsed+=Math.min(now-last,100)*rate;
      last=now;
      const time=elapsed;
      const next=start+Math.round((end-start)*Math.min(1,time/duration)/step)*step;
      if(Math.abs(next-current)>1e-7)show(next);
      elapsed=time;
      if(time>=duration||current===end){pause();return}
      frame=requestAnimationFrame(advance);
    }
    function toggle(){
      wantsPlay=false;
      if(frame!==null){pause();return}
      if(current===end)show(start);
      last=null;play.textContent='暂停';root.classList.add('playing');
      frame=requestAnimationFrame(advance);
    }
    function select(i){
      pause();
      const [topic,name,equation,key,a,b,inc,render]=demos[i];
      start=a;end=b;step=inc;unit=key;
      for(const t of tabs.children)t.setAttribute('aria-pressed',String(t.textContent===topic));
      title.textContent=name;formula.textContent=equation;
      track.min=String(Math.min(a,b));track.max=String(Math.max(a,b));track.step=String(inc);
      track.dir=a>b?'rtl':'ltr';
      track.setAttribute('aria-label','拖动改变'+key);
      chart.replaceChildren();draw=render(chart);show(start);
    }
    demos.forEach(([topic],i)=>tabs.append(button('',topic,()=>{
      select(i);
      if(!still())toggle();
    })));
    track.onpointerdown=pause;
    track.oninput=()=>{pause();show(Number(track.value))};
    if(book)classroom(root,{play,reset,slow,value,figure,row,select,show,pause,book});
    else select(initial);
    wantsPlay=automatic&&!still();
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>{
        const entry=entries[entries.length-1];
        if(destroyed)return;
        if(entry.intersectionRatio>=.42&&wantsPlay&&!document.hidden&&!still())toggle();
        else if(!entry.isIntersecting&&frame!==null)pause();
      },{threshold:[0,.42]});
      observer.observe(root);
    }
    return {root,pause,destroy(){destroyed=true;pause();observer?.disconnect()}};
  }
  function dispose(){active?.destroy();active=null}
  function attach(index,auto,book=null){
    dispose();
    active=build(index,auto,book);
    return active.root;
  }
  function home(openBook){
    const card=attach(homeIndex,firstVisit,openBook);
    firstVisit=false;
    return card;
  }
  function open(index,openModal) {
    const box=element('div','lab-popup');
    box.append(element('h2','','动态数学课'),attach(index,true));
    openModal(box);
    const current=active;
    document.querySelector('#modal').addEventListener('close',()=>{
      if(active===current)dispose();
      box.remove();
    },{once:true});
  }
  return {home,open,dispose,toggleQuiet,setQuiet,still,pause:()=>active?.pause()};
})();
