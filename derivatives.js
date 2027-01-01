'use strict';
window.derivativeShelf=({E,add,btn,go})=>{
 const groups=[
 ['基本公式','先分清 x 在哪里。x 在底数里看幂函数，x 在指数里看指数函数。',[
 ['常数和一次函数','C′ = 0|(x)′ = 1|(kx+b)′ = k','C、k、b 都是固定的数。','y = 4x + 7','x 每增加 1，4x 就增加 4。|7 一直不变，变化量是 0。|y′ = 4 × 1 + 0 = 4。','(9x − 5)′','9','9x 的导数是 9，常数 −5 的导数是 0。'],
 ['幂函数','(xⁿ)′ = n·x^{n−1}','n 是常数。正整数次幂适用于全体实数，一般实数次幂先在 x > 0 上使用。','y = x⁴','指数 4 移到前面作乘数。|原来的指数减 1，4 − 1 = 3。|所以 y′ = 4x³。前面的 4 和右上角的 3 作用不同。','(x⁵)′','5x⁴','5 放到前面，5 − 1 = 4。'],
 ['倒数与平方根','(1/x)′ = −[1;x²]|(√x)′ = [1;2√x]','倒数要求 x ≠ 0，平方根的这个导数公式要求 x > 0。','y = 1/x','把倒数改写成 x⁻¹。|指数 −1 乘到前面，指数变成 −1 − 1 = −2。|y′ = −x⁻² = −1/x²。','(√x)′ 在 x = 4 时','1/4','√4 = 2，分母 2 × 2 = 4。'],
 ['指数函数','(eˣ)′ = eˣ|(aˣ)′ = aˣ · ln a','a > 0 且为常数，e 约为 2.718。ln 是自然对数。','y = 2ˣ','在变的是指数 x，不能把 x 搬到前面。|保留 2ˣ，再乘底数的自然对数 ln 2。|y′ = 2ˣ · ln 2。若底数为 e，ln e = 1。','(3ˣ)′','3ˣ · ln 3','一般底数不要漏乘 ln 3。'],
 ['对数函数','(ln x)′ = [1;x]|(logₐ x)′ = [1;x · ln a]','x > 0，底数 a > 0 且 a ≠ 1。','y = log₂ x','用换底公式写成 ln x 除以 ln 2。|ln 2 是固定的数，只对 ln x 求导，得到 1/x。|再除以 ln 2，得到 1/(x · ln 2)。','(ln x)′ 在 x = 2 时','1/2','把 x 换成 2。'],
 ['三角函数','(sin x)′ = cos x|(cos x)′ = −sin x|(tan x)′ = [1;cos²x]|(cot x)′ = −[1;sin²x]','用弧度。分母不能为 0。cos 和 cot 求导都有负号。','y = cos x','先写出导数 −sin x。|若要求 x = π/2 处的斜率，代入得 −sin(π/2)。|单位圆顶点纵坐标是 1，所以斜率是 −1。','(sin x)′ 在 x = 0 时','1','导数是 cos x，cos 0 = 1。'],
 ['反三角函数','(arcsin x)′ = [1;√{1−x²}]|(arccos x)′ = −[1;√{1−x²}]|(arctan x)′ = [1;1+x²]','前两条要求 −1 < x < 1。arctan 的导数适用于所有实数。','y = arctan x','注意 arc 表示反函数，不是倒数。|分母先把 x 平方再加 1。|当 x = 2，y′ = 1/(1 + 4) = 1/5。','(arccos x)′ 在 x = 0 时','−1','√(1−0²) = 1，别漏负号。']
 ]],
 ['运算法则','看最后做的是加减、乘法还是除法。u、v 表示两个可导的式子。',[
 ['常数倍与加减','(ku)′ = ku′|(u ± v)′ = u′ ± v′','k 是固定的数。各项分别求导，原来的加减号留下。','y = 3x² − 5x + 7','3 不动，x² 求导得 2x，乘起来是 6x。|−5x 求导得 −5，常数 7 求导得 0。|合起来是 6x − 5。','(2x³ + x)′','6x² + 1','2 × 3x² = 6x²，x 的导数是 1。'],
 ['乘积法则','(uv)′ = u′v + uv′','两个因子都在变。每次只求一个的导数，再相加。','y = x² · eˣ','左边 u = x²，u′ = 2x。右边 v = eˣ，v′ = eˣ。|先写左导右不动，得到 2x · eˣ。|再写左不动右导，得到 x² · eˣ。|相加后提出共同的 eˣ，得到 (2x + x²)eˣ。','(x · sin x)′','sin x + x cos x','1 × sin x 加上 x × cos x。不能只写两个导数相乘。'],
 ['商法则','(u/v)′ = [u′v − uv′;v²]','v ≠ 0。分子先写上导下不动，再减上不动下导。','y = x/(x+1)','u = x，v = x + 1。它们的导数都是 1。|新分子是 1 × (x+1) − x × 1 = x+1−x = 1。|新分母是原分母的平方 (x+1)²。|所以 y′ = 1/(x+1)²，x ≠ −1。','[x/(x+2)]′','2/(x+2)²','新分子 x+2−x = 2，x ≠ −2。']
 ]],
 ['复合函数','把括号里的整体临时叫 u。先求外层，再乘内层导数，一层都不能漏。',[
 ['链式法则与复合幂','[dy;dx] = [dy;du] · [du;dx]|(uⁿ)′ = n·u^{n−1}·u′','u = u(x)，内外层在对应位置都可导。','y = (2x+1)³','先令 u = 2x + 1，外层就是 u³。|外层对 u 求导得 3u²，内层对 x 求导得 2。|相乘得到 3u² × 2 = 6u²。|把 u 换回去，得到 6(2x+1)²。','[(3x−1)²]′','6(3x−1)','外层给 2(3x−1)，内层给 3，2 × 3 = 6。'],
 ['复合指数与对数','(eᵘ)′ = eᵘ · u′|(ln u)′ = [u′;u]','ln u 需要 u > 0。','y = ln(x²+1)','令 u = x² + 1，平方不小于 0，因此 u 至少为 1。|外层 ln u 的导数是 1/u。|内层 x²+1 的导数是 2x。|相乘得 2x/(x²+1)。','(e³ˣ)′','3e³ˣ','指数 3x 的导数是 3，要乘回去。'],
 ['复合三角函数','(sin u)′ = cos u · u′|(cos u)′ = −sin u · u′','注意 sin²x 是 (sin x)²，和 sin(x²) 不同。','y = sin²(3x)','从外往里看，最外层平方，其次是正弦，最里是 3x。|平方求导给 2sin(3x)。|正弦求导给 cos(3x)，3x 求导给 3。|三项相乘，结果是 6sin(3x)cos(3x)。','[sin(x²)]′','2x cos(x²)','最外层是正弦，内层 x² 的导数为 2x。']
 ]],
 ['常见题型','先看题目要的是一个数、一个函数，还是一条直线。',[
 ['导数定义与极限','f′(a) = lim₍ₕ→₀₎ [f(a+h) − f(a);h]','h 是输入的变化量。先取 h ≠ 0，再让它趋近 0。极限存在且有限时导数存在。','用定义求 f(x) = x² 在 2 处的导数','f(2+h) = (2+h)² = 4+4h+h²，f(2) = 4。|相减得 4h+h² = h(4+h)。|除以 h 得 4+h。|当 h 趋近 0，结果趋近 4。','f(x) = x²，求 f′(3)','6','差商为 [(3+h)²−9]/h = 6+h，极限是 6。'],
 ['切线与法线','k = f′(a)|y − f(a) = k(x − a)|法线斜率 = −[1;k]','先求切点 (a, f(a))。当 k = 0，法线为竖线 x = a。','求 y = x² 在 x = 2 处的切线','把 2 代回原函数得 4，所以切点是 (2,4)。|求导得 2x，把 2 代入导数得斜率 4。|写出 y−4 = 4(x−2)。|展开右边为 4x−8，两边加 4 得 y = 4x−4。','同一点的法线斜率','−1/4','切线斜率 4，取负倒数。'],
 ['单调性与极值','f′ > 0 → 递增|f′ < 0 → 递减|左正右负 → 极大|左负右正 → 极小','在连续分界点两侧分别检查导数符号。只知道导数为零不能断定有极值。','y = x² − 4x','求导得到 2x−4。令它等于 0，解得 x = 2。|左边取 x = 1，导数为 −2。右边取 x = 3，导数为 2。|因为 2x−4 = 2(x−2)，在 2 左边恒负，右边恒正。|先减后增，在 x = 2 处有极小值 2²−4×2 = −4。','y = x³ 在 0 处有极值吗？','没有','导数 3x² 在 0 的左右都为正，没有变号。'],
 ['二阶导数','f″(x) = (f′(x))′','两个撇表示连续求两次导数，不是把一阶导数平方。','y = x³ + 2x','先求一次，x³ 变成 3x²，2x 变成 2。|再对 3x² + 2 求导，3 × 2x + 0 = 6x。|所以 y″ = 6x。','y = x⁴，求 y″','12x²','第一次得 4x³，第二次得 4 × 3x²。']
 ]]
 ];
 const root=E('section','hrbox derivative'),bar=E('div'),body=E('div'),search=E('input');
 bar.style.cssText='display:flex;flex-wrap:wrap;gap:6px';search.type='search';search.placeholder='搜公式，如 根号、乘积、ln、切线';search.setAttribute('aria-label','搜导数公式');
 const node=(t,s)=>{const el=document.createElementNS('http://www.w3.org/1998/Math/MathML',t);if(s)el.textContent=s;return el};
 function math(s){
  const r=node('mrow');
  for(const a of s.split(/(\[[^\]]+\]|√\{[^}]+\}|.\^\{[^}]+\})/u).filter(Boolean)){
   if(a.startsWith('['))r.append(add(node('mfrac'),...a.slice(1,-1).split(';').map(math)));
   else if(a.startsWith('√{'))r.append(add(node('msqrt'),math(a.slice(2,-1))));
   else if(a.includes('^{'))r.append(add(node('msup'),node('mi',a[0]),math(a.slice(3,-1))));
   else r.append(node('mtext',a))
  }return r
 }
 let cat=0;
 function show(){
  body.replaceChildren();const term=search.value.trim().toLowerCase().replace('根号','平方根');
  [...bar.children].forEach((b,i)=>{const active=!term&&cat===i;b.className=active?'hrprimary':'';b.setAttribute('aria-pressed',String(active))});
  groups.forEach(([name,tip,items],i)=>{
   if(!term&&i!==cat)return;
   const hits=items.filter(a=>!term||[name,...a].join(' ').toLowerCase().includes(term));if(!hits.length)return;
   add(body,E('h3','',name),E('p','',tip));
   for(const [title,formula,rule,example,steps,test,result,why] of hits){
    const box=E('section');box.style.cssText='margin:16px 0;padding:15px;background:var(--field);border-radius:18px';
    box.append(E('b','hrtag',title));
    for(const eq of formula.split('|')){
     const line=E('div');line.style.cssText='font-size:1.21rem;overflow-x:auto;padding:7px 0';
     box.append(add(line,add(node('math'),math(eq))))
    }
    const d=add(E('details'),E('summary','','例题拆解 · '+example));
    steps.split('|').forEach((s,k)=>{const p=E('p','',(k+1)+'. '+s);p.style.marginBottom='10px';d.append(p)});
    add(box,E('p','',rule),d,add(E('details'),E('summary','','自己算 · '+test),E('b','',result),E('p','',why)));body.append(box)
   }
  });
  if(!body.children.length)body.append(E('p','','没找到，试试“幂函数”或“商法则”。'))
 }
 groups.forEach(([s],i)=>bar.append(btn(s,()=>{cat=i;search.value='';show()})));
 search.oninput=show;show();
 return add(root,E('h2','','导数公式速查'),E('p','','右上角的 ′ 读作“导”。f′(x) 表示 x 变化时，函数值变化得有多快。'),bar,search,body,btn('打开函数动画',()=>go('动画')))
};
