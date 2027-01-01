'use strict';
// Stable lesson IDs. Each card has a diagnostic and a distinct transfer task.
window.tutorLessons=[
 {id:'limit',subject:'数学',topic:'极限',note:'s0',level:1,steps:[['先理解极限','x → 0 并不等于 x = 0。想象走向门口，每一步更近，观察最后靠近哪里。比如 x 从两边靠近 0 时，x+1 就靠近 1。'],['先认识 sin x 与 x','用弧度量角，x 很小时，sin x 和 x 很接近。比如 x=0.1 时，比值约 0.9983。重要极限告诉我们，当 x 趋近 0 时，这个比值趋近 1。'],['判断形式','把 0 试代入 (1−cos x)/x²，会得到 0/0。这表示需要变形，并不表示答案是 0。'],['找公式','角度用弧度。x 趋近 0 时，1−cos x ~ x²/2。符号 ~ 表示左右两式的比值趋近 1，所以这里能用右式替换整个分子。'],['算出结果','(1−cos x)/x² ~ (x²/2)/x² = 1/2。注意：不能在任意加减式里直接替换。']],q:['lim(x→0) sin x / x = ?', ['0','1','∞','不存在'],1,['不能把 sin x 和 x 同时当成零。','弧度制下，sin x / x 趋近 1。','分子和分母同时趋近 0，不能直接说无穷大。','左右都趋近 1。']], transfer:['lim(x→0) (1−cos 2x)/x² = ?', ['1/2','1','2','4'],2,['2x 要整体平方，(2x)²/2=2x²。','不能只乘 2 后忽略公式里的 1/2。','用 1−cos u ~ u²/2，代入 u=2x。','平方后还要除以 2。']]},
 {id:'derivative',subject:'数学',topic:'导数与乘积法则',note:'s1',level:1,steps:[['导数是变化速度','如果路程 s=t²，速度就是 s′=2t。导数让我们知道某一瞬间变化有多快。'],['看幂函数','x³ = x·x·x。求导公式 (xⁿ)′=nxⁿ⁻¹，把指数搬到前面，再减 1。'],['看两个因子','(uv)′=u′v+uv′。两个东西都在变，变化要算两份。'],['示范完整题','(x²eˣ)′=2xeˣ+x²eˣ = eˣ(2x+x²)。']],q:['(x³)′ = ?', ['x²','3x²','3x³','x⁴/4'],1,['指数 3 要乘到前面。','指数搬到前，再减 1。','指数还需减 1。','这是积分形式。']],transfer:['(xeˣ)′ = ?', ['eˣ','xeˣ','eˣ(1+x)','x'],2,['缺少对 eˣ 求导的一份。','缺少对 x 求导的一份。','1·eˣ+x·eˣ。','eˣ 的导数仍然是 eˣ。']]},
 {id:'chain',subject:'数学',topic:'复合函数求导',note:'s2',level:2,steps:[['识别内外层','sin(x²) 先算 x²，再取 sin。x² 是内层，sin 是外层。'],['外层先求导','sin u 的导数是 cos u。先把 x² 看成一个整体 u。'],['再乘内层','u=x²，所以 u′=2x。链式法则 (f(g(x)))′=f′(g(x))g′(x)。'],['拼在一起','(sin(x²))′=2x cos(x²)。cos 的括号不能丢。']],q:['(sin(x²))′ = ?', ['cos(x²)','2x cos(x²)','2x sin(x²)','cos(2x)'],1,['缺少内层的导数 2x。','对外层求导再乘内层导数。','外层 sin 求导变成 cos。','内层 x² 原样留在 cos 中。']],transfer:['(e^(3x))′ = ?', ['e^(3x)','3e^(3x)','e³','3x e^(3x)'],1,['还需要乘内层的导数 3。','指数函数求导保留自身，乘 3。','原来的 3x 不变成 3。','3x 的导数是 3。']]},
 {id:'rational',subject:'数学',topic:'根式有理化',note:'mathConjugate01',level:2,steps:[['看共轭','√x+1 的共轭是 √x−1。只改加减号。'],['平方差','(a+b)(a−b)=a²−b²。根号平方往往能消掉。'],['分子分母同乘','(√x−1)/(x−1) 同乘 √x+1，分子变成 x−1。'],['化简再检查','当 x≥0 且 x≠1 时，结果是 1/(√x+1)。x→1 时极限为 1/2。']],q:['(√x+2)(√x−2) = ?', ['x+4','x−4','√x−4','x−2'],1,['平方差是减号。','(√x)²−2²=x−4。','根号平方得到 x。','2²=4。']],transfer:['lim(x→1)(√x−1)/(x−1) = ?', ['0','1','1/2','不存在'],2,['0/0 是未定式。','化简后的分母是 √x+1。','有理化后代入 x=1 得 1/2。','化简后左右极限相等。']]},
 {id:'reading',subject:'英语',topic:'阅读定位与转折',note:'s19',level:1,steps:[['先读问题','What first attracted Lin’s attention? = 什么最先引起林同学的注意？先找名字与事件。'],['抓住第一条信息','Lin counted eleven empty seats. counted 是数了数，empty seats 是空座。'],['看到 Yet 就停一下','Yet three students walked in, looked around and left. Yet 表示然而。left 在这里是离开。'],['用同义表达找答案','Students left despite the availability of seats. despite 表示尽管。明明有座位，他们却离开。']],q:['There were empty seats. Yet the students left. Yet 表示什么？',['因此','然而','例如','与此同时'],1,['前后意思相反，不能表示结果。','前面有座，后面却离开，形成转折。','后句没有举例。','重点在反差，不是时间。']],transfer:['The café had seats available. Nevertheless, some customers left. 哪个意思一致？',['The café was closed.','All customers sat down.','Some customers left although there were seats.','No seats were available.'],2,['没有关门的依据。','some left 与 all sat down 矛盾。','Nevertheless 和 although 都能表达反差。','原文明确有座。']]},
 {id:'inversion',subject:'英语',topic:'Only when 倒装',note:'enOnlyWhen01',level:2,steps:[['先懂中文','Only when I got home… 直到我回到家，才……。'],['找到主句','I noticed the mistake 是“我发现了错误”。主句动作是 noticed。'],['把助动词提前','Only when 从句在开头，主句要部分倒装。过去时拿出 did，放到主语 I 前。'],['动词恢复原形','Only when I got home did I notice the mistake. did 已经表示过去，notice 不再加 d。']],q:['Only when I arrived ___ I realize the truth.',['do','did','was','had'],1,['arrived 是过去时。','过去时的助动词 did 放在主语前。','realize 是实义动词，不能用 was 帮忙倒装。','这里不是过去完成时。']],transfer:['Only after she read the letter yesterday ___ understand the reason.',['she did','did she','she was','does she'],1,['助动词应在主语前。','Only after 放在句首，主句用 did she understand。','understand 是实义动词。','read 在该过去语境中用过去式，选择 did。']]},
 {id:'clauses',subject:'英语',topic:'that 与 what 从句',note:'s9',level:1,steps:[['先找动词','I know… 我知道……。know 后面接知道的内容。'],['看后半句是否缺东西','he wants… 他想要……。想要什么？缺少宾语。'],['what 补成分','what 相当于 the thing that…，能在从句中充当宾语。I know what he wants.'],['that 只连接','I know that he wants a book. wants 已有 a book 作宾语，that 只起连接作用。']],q:['I believe ___ she is right.',['what','that','which','who'],1,['she is right 不缺成分。','从句完整，that 只连接。','没有选择范围。','主语 she 已存在。']],transfer:['Please tell me ___ you need.',['that','what','whether','because'],1,['need 缺宾语，需要能补成分的词。','what 表示你需要的东西。','whether 表示是否，需有完整的谓语搭配。','because 表示原因。']]},
 {id:'tense',subject:'英语',topic:'时态与持续时间',note:'s14',level:2,steps:[['关注时间词','since 2020 表示从 2020 年起，for five years 表示持续五年。'],['看结果是否持续到现在','I have lived here since 2020. 我从 2020 年住在这里，到现在仍住。'],['组成现在完成时','have/has + 过去分词。例如 live → lived，go → gone。'],['和一般过去时区分','I lived here in 2020. 只说过去那一年住过，不保证现在仍住。']],q:['She ___ here since 2020, and she still lives here.',['lives','has lived','lived','will live'],1,['since 2020 和持续到现在提示完成时。','主语 she 用 has，后接 lived。','一般过去时不表达持续到现在。','事情已经开始。']],transfer:['I ___ my homework yesterday.',['have finished','finished','finish','will finish'],1,['yesterday 指明确结束的过去时间。','昨天完成，用一般过去时。','不是经常发生的动作。','不是未来。']]}
];

// Original paired exercises. Each reuses a related full lesson.
window.tutorLessons.push(
 {id:'tangent',subject:'数学',topic:'写出切线方程',note:'s6',level:1,
 steps:[
 ['切线有多陡','想象自行车刚好骑到坡上的一个点。沿着此刻的方向画一条直线，就是这里的切线。向右走 1，直线上升多少，就叫斜率。'],
 ['找接触点','例题要你写出 y=x² 在 x=2 处的切线。先把 2 代回原式，得到 y=4。切线一定经过 (2,4)。'],
 ['求这一点的斜率','导数 f′(x) 告诉你曲线在各点的斜率。x² 求导得 2x，代入 2 得到 4。'],
 ['把点和斜率连起来','过点 (a,b)、斜率为 k 的直线满足 y−b=k(x−a)。这里 y−4=4(x−2)，展开得 y=4x−4。代回 x=2，正好得到 4。']],
 q:['y=x² 在 x=3 处的切线斜率是多少？',['9','3','6','2'],2,['9 是点的高度。斜率要用导数。','3 是横坐标。','先求导得到 2x，再算 2×3=6。','导数是 2x，要代入横坐标。']],
 transfer:['曲线 y=x²+1 在 x=1 处的切线是哪条？',['y=2x','y=2x+1','y=x+1','y=2'],0,['过点 (1,2)，斜率为 2。y−2=2(x−1)，所以 y=2x。','当 x=1 时这条线经过 (1,3)，高了一格。','它经过切点，但斜率只有 1。','这是水平线，斜率为 0。']]},
 {id:'monotone',subject:'数学',topic:'用导数判断极值',note:'s15',level:2,
 steps:[
 ['先看上坡还是下坡','从左往右看，导数为正，图像往上走。导数为负，图像往下走。先上后下是山顶，先下后上是谷底。'],
 ['找可能转向的位置','例如 f(x)=x²−4x。导数 f′(x)=2x−4。令 2x−4=0，解出 x=2。这只是候选位置。'],
 ['在两边各试一个数','左边取 1，导数为 −2。右边取 3，导数为 2。2x−4 是直线，只在 2 处变号，所以函数先降后升。'],
 ['分清位置和高度','谷底在 x=2，极小值要代回原函数，2²−4×2=−4。若导数左右都为正，例如 x³ 在 0 附近，那里就没有极值。']],
 q:['在某点附近，连续函数的导数从左边的正数变成右边的负数，这个点对应什么？',['极小值','极大值','一定为零的函数值','没有极值'],1,['极小值附近应先降后升。','先上升再下降，中间是山顶。','导数描述方向，函数值不一定为 0。','两边从上升改为下降，形成极大值。']],
 transfer:['f(x)=x²−6x+5 的极小值是多少？',['3','5','−6','−4'],3,['3 是极小值所在的位置。','5 是 x=0 时的函数值。','−6 是一次项系数。','导数 2x−6 在 3 处由负转正。代回原式，9−18+5=−4。']]},
 {id:'comparison',subject:'英语',topic:'as … as 同级比较',note:'s18',level:1,
 steps:[
 ['先说中文','“这本书和那本书一样厚。”比较的是厚度，英语里的“厚”是 thick。把 thick 放进两个 as 中间。'],
 ['把两边补上','This book is as thick as that one. 先说这本书，再说一样厚，最后给出比较对象。one 代替前面的 book。'],
 ['动作也能比较','She reads as carefully as I do. 她读得和我一样仔细。问“怎样读”，就用副词 carefully。do 指代 read。'],
 ['遇到否定','This test is not as hard as the last one. 这次考试没有上次难。两个 as 中间仍用原形，别加 more 或 −er。']],
 q:['This room is as ___ as mine. 这个房间和我的一样大。',['larger','large','largest','largely'],1,['larger 是更大，表示程度不同。','房间一样大，用形容词原级 large。','largest 指最大。','largely 意为主要地。']],
 transfer:['With more practice, she can now explain the rule as ___ as her teacher does.',['clear','more clearly','clearly','clearest'],2,['问的是怎样解释，修饰 explain 需要副词。','已经有 as … as，去掉比较级标记 more。','clearly 修饰 explain。她现在能讲得和老师一样清楚。','这里没有比较谁最清楚。']]},
 {id:'contrast',subject:'英语',topic:'although 与 despite',note:'s18',level:2,
 steps:[
 ['先看两件事','下着大雨，他们却继续比赛。中文的“虽然”和“尽管”都能表达这种反差，英文要看后面的结构。'],
 ['后面是完整句子','Although it rained heavily, they kept playing. it 是主语，rained 是动词，所以前面用 although。'],
 ['后面只有一件事物','Despite the heavy rain, they kept playing. the heavy rain 指大雨，没有人在做动作，是名词短语。despite 后也可以接 doing。'],
 ['读长句时先抓结果','Despite having little time, she checked every figure. 尽管时间很少，她还是核对了每个数字。先读逗号后的结果，再补回前面的困难。']],
 q:['___ the delay, the team arrived before noon. 尽管有耽搁，团队还是在中午前赶到了。',['Although','Despite','Because','Unless'],1,['the delay 没有谓语，不能单独作从句。','the delay 是名词短语，despite 表示尽管。','because 接句子，而且因果关系不合句意。','unless 表示除非。']],
 transfer:['___ the results were disappointing, the researchers decided to publish them in full. 尽管结果不理想，研究人员还是决定完整发表。',['Despite','Because of','Although','In spite of'],2,['the results were disappointing 有主语和谓语。despite 后不能直接放这个句子。','because of 后接名词，且表示原因。','were 是谓语，前半段是完整从句。用 although 引出让步。','in spite of 和 despite 一样，这里要改接 the disappointing results。']]}
);
