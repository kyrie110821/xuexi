window.STUDY_DATA = {
  "notes": [
    {
      "id": "s0",
      "subject": "数学",
      "title": "极限",
      "note": "常用等价无穷小（x→0）：sin x ~ x，tan x ~ x，ln(1+x) ~ x，eˣ−1 ~ x，1−cos x ~ x²/2。等价替换通常用于乘除因子，加减时需谨慎。\n使用条件：三角函数自变量用弧度；等价式的比值趋于1，分母在去心邻域内不为0。先代入判断未定式，再考虑因式分解、通分、等价无穷小或洛必达。左右极限不同则两侧极限不存在。",
      "q": "【原创练习】求 lim(x→0) (1−cos x)/x²",
      "a": "① 1−cos x=2sin²(x/2)。\n② 原式=½[sin(x/2)/(x/2)]²。\n③ sin u/u→1，得1/2。\n易错：不要直接把 cos x 替成1，否则丢失二阶小量。\n同类练习：lim(x→0) ln(1+3x)/x。答案3，令u=3x。"
    },
    {
      "id": "s1",
      "subject": "数学",
      "title": "导数公式",
      "note": "(xⁿ)′=nxⁿ⁻¹；(eˣ)′=eˣ；(ln x)′=1/x；(sin x)′=cos x；(cos x)′=−sin x；(tan x)′=sec²x。乘积：(uv)′=u′v+uv′；商：(u/v)′=(u′v−uv′)/v²。\n常数导数为0；(aˣ)′=aˣ ln a（a>0）；(logₐx)′=1/(x ln a)（x>0，a>0且a≠1）；(arcsin x)′=1/√(1−x²)，(arccos x)′=−1/√(1−x²)（|x|<1）；(arctan x)′=1/(1+x²)。实数任意次幂可在x>0使用；整数幂按定义域判断。ln x需x>0，tan x需cos x≠0；商法则分母非零，因子在求导点可导。",
      "q": "【原创练习】求 (x²eˣ)′",
      "a": "① u=x²，v=eˣ。\n② u′=2x，v′=eˣ。\n③ y′=2xeˣ+x²eˣ。\n易错：乘积导数不是导数的乘积。\n同类练习：(x³sin x)′=3x²sin x+x³cos x。"
    },
    {
      "id": "s2",
      "subject": "数学",
      "title": "复合函数求导",
      "note": "若 y=f(g(x))，则 y′=f′(g(x))g′(x)。内层在x可导，外层在相应内层值处可导。若y=[f(x)]²，则y′=2f(x)f′(x)。先圈出括号里的整体，再求内层。",
      "q": "【原创练习】求 y=sin(x²) 的导数",
      "a": "① u=x²。\n② dy/du=cos u，du/dx=2x。\n③ y′=2x cos(x²)。\n易错：漏乘内层导数。\n同类练习：y=ln(1+x²)，答案2x/(1+x²)。"
    },
    {
      "id": "s3",
      "subject": "数学",
      "title": "隐函数求导",
      "note": "等式两边对x求导，遇到y要乘y′，再整理。通常要求方程局部确定可导y(x)。例如(xy)′=y+xy′，(sin y)′=cos y·y′。若F(x,y)=0，F连续可微且Fᵧ≠0，则局部有y′=−Fₓ/Fᵧ。",
      "q": "【原创练习】x²+y²=1，求 y′（y≠0）",
      "a": "① 两边对x求导。\n② 2x+2yy′=0。\n③ y′=−x/y。\n易错：y是x的函数，不是常数。\n同类练习：x²+xy+y²=7，y′=−(2x+y)/(x+2y)，x+2y≠0。"
    },
    {
      "id": "s4",
      "subject": "数学",
      "title": "参数方程二阶导数",
      "note": "dy/dx=y′(t)/x′(t)。二阶导数=[d/dt(dy/dx)]/x′(t)。条件：所需导数存在且x′(t)≠0。先分别对t求导，作商，再对商整体求t导数，最后除以dx/dt。",
      "q": "【原创练习】x=t²，y=t³，求二阶导数",
      "a": "① x′=2t，y′=3t²。\n② dy/dx=3t/2（t≠0）。\n③ 对t求导得3/2。\n④ 再除以2t，得3/(4t)。\n易错：二阶导数不是y″(t)/x″(t)。\n同类练习：x=t，y=t⁴，二阶导数12t²。"
    },
    {
      "id": "s5",
      "subject": "数学",
      "title": "指幂型函数",
      "note": "y=u(x)^v(x)，u>0时取对数：ln y=v ln u，y′=y(v′ln u+vu′/u)。底数须为正，u、v可导。",
      "q": "【原创练习】求 (xˣ)′",
      "a": "① x>0，ln y=x ln x。\n② y′/y=ln x+1。\n③ y′=xˣ(ln x+1)。\n易错：指数和底数都变化，不能直接用单一幂函数公式。\n同类练习：(1+x²)ˣ 的导数为(1+x²)ˣ[ln(1+x²)+2x²/(1+x²)]。"
    },
    {
      "id": "s6",
      "subject": "数学",
      "title": "切线与法线",
      "note": "切线：y−y₀=f′(x₀)(x−x₀)。非零有限切线斜率k对应法线斜率−1/k；水平切线对应竖直法线x=x₀。要求该点有限导数存在。",
      "q": "【原创练习】y=x² 在x=1的切线和法线",
      "a": "① f(1)=1，点(1,1)。\n② f′(x)=2x，k=2。\n③ 切线y−1=2(x−1)。\n④ 法线y−1=−(x−1)/2。\n易错：负倒数不是相反数。\n同类练习：y=x³在x=1，切线y−1=3(x−1)，法线y−1=−(x−1)/3。"
    },
    {
      "id": "s7",
      "subject": "数学",
      "title": "连续与可导",
      "note": "可导必连续，连续不一定可导。判断顺序：函数值存在→左右极限等于函数值→左右差商有限且相等。不可导既可能连续也可能不连续。",
      "q": "【原创练习】|x| 在0处是否可导？",
      "a": "① f(0)=0，左右极限为0，连续。\n② h<0，|h|/h=−1。\n③ h>0，|h|/h=1。\n④ 两侧导数不同，不可导。\n易错：连续不能推出可导。\n同类练习：|x+1|在−1处连续，不可导，左右导数−1和1。"
    },
    {
      "id": "s8",
      "subject": "数学",
      "title": "导数定义",
      "note": "f′(a)=lim(h→0)[f(a+h)−f(a)]/h。差商须围绕同一固定点，增量趋于0。若f在a可导，lim(h→0)[f(a+kh)−f(a)]/h=kf′(a)；k=0时直接为0。若分母为x−a，分子为f(x)−f(a)，直接识别f′(a)。",
      "q": "【原创练习】已知 f′(1)=3，求 lim(h→0)[f(1+2h)−f(1)]/h",
      "a": "① 原式=2·[f(1+2h)−f(1)]/(2h)。\n② 令u=2h，u→0。\n③ 2f′(1)=6。\n易错：改变分母后须补倍数。\n同类练习：f′(2)=−4，lim(h→0)[f(2−3h)−f(2)]/h=12。"
    },
    {
      "id": "s9",
      "subject": "英语",
      "title": "名词性从句",
      "note": "主语、宾语、表语、同位语从句。that不作成分；whether/if表示是否；what可作主宾表。先找谓语，再分析从句在主句的作用。主语从句置句首、表语从句、同位语从句、介词后宾语从句等考试结构通常选whether；if常用于动词后宾语从句。名词性从句用陈述语序。",
      "q": "【原创练习】I know ___ he wants. (that / what)",
      "a": "① 主句I know。\n② 从句he wants缺宾语。\n③ what作从句宾语，整个从句作know的宾语。\n易错：不可只看连词后的词判断。\n同类练习：I wonder ___ she bought yesterday. 答案what。"
    },
    {
      "id": "s10",
      "subject": "英语",
      "title": "定语从句与同位语从句",
      "note": "定语从句修饰先行词；同位语从句说明fact、news、idea等抽象名词的内容。名词后从句不缺主干成分是判断that同位语从句的线索，不是充分条件。例如the day when he arrived中主干完整，但when表时间并修饰day，属于定语从句。",
      "q": "【原创练习】The news that he won surprised me. 属于什么从句？",
      "a": "① 主干The news surprised me。\n② he won成分完整。\n③ 从句说明news的内容，that不作成分，是同位语从句。\n易错：名词后that不自动构成定语从句。\n同类练习：The book that she bought is new. 定语从句，that作bought宾语。"
    },
    {
      "id": "s11",
      "subject": "英语",
      "title": "从句划分",
      "note": "先识别连词和各层限定谓语，再结合句意确定边界。注意并列谓语、非谓语、嵌套从句及插入语。不能机械地在第二个谓语前截断，也不能总画到句末。",
      "q": "【原创练习】I believe that he will come tomorrow. 划分从句",
      "a": "① believe是主句谓语。\n② will come是从句谓语。\n③ that he will come tomorrow整体作宾语。\n易错：不能机械数谓语。\n同类练习：I know that the girl who won is happy. that the girl who won is happy为宾语从句，who won为定语从句。"
    },
    {
      "id": "s12",
      "subject": "英语",
      "title": "词汇 work / loan",
      "note": "work作工作、劳动时通常不可数；作作品时可数。a job一份工作；a piece of work一项工作。loan作名词为贷款，作动词为借出。lend/loan sth to sb与borrow sth from sb方向相反。",
      "q": "【原创练习】I have much ___ to do. (work / works)",
      "a": "① much修饰不可数名词。\n② work此处意为工作。\n③ 选work。\n易错：loan/lend借出，borrow借入。\n同类练习：She borrowed a book ___ me. 答案from。"
    },
    {
      "id": "s13",
      "subject": "英语",
      "title": "词汇 journal / study / timely",
      "note": "journal：期刊、日记；study：学习、研究；timely：及时的（形容词，如timely help）；in time：及时、来得及；on time：准时。",
      "q": "【原创练习】We arrived just ___ to catch the train, although we were later than scheduled. (in time / on time)",
      "a": "① although说明比预定时间晚。\n② 仍赶上火车，强调来得及。\n③ 选in time。\n易错：in time不等于on time。\n同类练习：The meeting began ___ at 9 a.m., exactly as scheduled. 答案on time。"
    },
    {
      "id": "s14",
      "subject": "英语",
      "title": "时态基础",
      "note": "一般现在时表示习惯或事实；一般过去时表示过去发生的事；现在完成时强调过去与现在的联系。since+过去时间点可与现在完成时搭配，表示延续至今；明确已结束的过去时间通常用一般过去时。",
      "q": "【原创练习】I ___ here since 2020. (lived / have lived)",
      "a": "① 识别since 2020。\n② 描述从2020年持续到现在的居住。\n③ I+have+lived。\n易错：现在完成时不能直接搭配明确且已结束的过去时间状语。\n同类练习：She ___ English yesterday. (studied / has studied) 答案studied。"
    },
    {
      "id": "s15",
      "subject": "数学",
      "title": "导数应用：单调性与极值",
      "note": "区间内可导时，f′>0递增，f′<0递减。极值候选点包括驻点与不可导点；检查导数变号。须分别检查定义域的各区间。",
      "q": "【原创练习】求 f(x)=x³−3x 的单调区间与极值",
      "a": "① f′=3(x−1)(x+1)。\n② −1、1将定义域分三段。\n③ 符号依次+、−、+。\n④ 递增(−∞,−1)、(1,+∞)，递减(−1,1)。\n⑤ 极大值2，极小值−2。\n易错：驻点不一定是极值点，如x³在0处。\n同类练习：x²−4x+3的极小值−1，x=2。"
    },
    {
      "id": "s16",
      "subject": "数学",
      "title": "微分与近似",
      "note": "若函数在x可导，则dy=f′(x)dx，Δy=dy+o(dx)。dx足够小且基点可导时，微分可用于一阶近似。",
      "q": "【原创练习】用微分近似计算 √4.04",
      "a": "① f(4)=2。\n② f′(4)=1/(2√4)=1/4。\n③ dx=0.04。\n④ f(4.04)≈2+0.01=2.01。\n易错：近似不能写精确等号。\n同类练习：√9.06≈3+0.06/6=3.01。"
    },
    {
      "id": "s17",
      "subject": "数学",
      "title": "左导数与右导数",
      "note": "左导数取h→0⁻，右导数取h→0⁺；两者有限且相等才可导。左右差商必须以同一函数值为基准。",
      "q": "【原创练习】f(x)=|x−2| 在x=2可导吗？",
      "a": "① f(2)=0。\n② 左差商−1。\n③ 右差商1。\n④ 不相等，所以不可导。\n易错：不可混淆左右导数与左右极限。\n同类练习：|x|+x在0处左导数0，右导数2，不可导。"
    },
    {
      "id": "s18",
      "subject": "英语",
      "title": "状语从句",
      "note": "时间when/while；条件if/unless；原因because；让步although/even though。先找主句，再判断逻辑关系。unless通常表示if not；when和while结合语境判断。",
      "q": "【原创练习】Although it was raining, we went out. 分析从句。",
      "a": "① Although引导从句。\n② it was raining为让步背景。\n③ we went out为主句。\n易错：although与but通常不同时连接这一对主从句。\n同类练习：If it rains tomorrow, we will stay home. 条件状语从句。"
    },
    {
      "id": "s19",
      "subject": "英语",
      "title": "长难句分析",
      "note": "先识别各层谓语，再找主句主干，然后判断从句与修饰语。定位主句谓语时可先括起修饰语。",
      "q": "【原创练习】The book that I bought yesterday is useful. 找主干。",
      "a": "① 主干The book is useful。\n② that I bought yesterday修饰book。\n③ that作bought宾语，可省略。\n④ 翻译：我昨天买的那本书很有用。\n易错：从句谓语不是主句谓语。\n同类练习：The student who studies hard will pass the exam. 主干The student will pass the exam；who studies hard修饰student。"
    },
    {
      "id": "histPiecewise01",
      "subject": "数学",
      "title": "分段函数可导求参数",
      "note": "先连续后可导。交界点先令左右极限等于函数值，再令左右差商相等。若分段表达式在交界处各自延伸可导且函数已连续，可比较两边表达式的导数。",
      "q": "【原创练习】f(x)=ax+b（x<1），x²（x≥1）。若在x=1可导，求a,b。",
      "a": "① f(1)=1，连续要求a+b=1。\n② 左导数a，右导数2。\n③ a=2。\n④ b=−1。\n易错：只令导数相等而忘记连续条件。\n同类练习：右段换为x³，答案a=3、b=−2。"
    },
    {
      "id": "histDerivativeLimit01",
      "subject": "数学",
      "title": "求导与极限综合",
      "note": "优先识别导数定义；若不是差商，先判断极限类型。洛必达适用于符合条件的0/0或∞/∞型，不能对任意商使用。",
      "q": "【原创练习】求 lim(x→0) (eˣ−1−x)/x²。",
      "a": "① 分子分母均趋0。\n② 在去心邻域可导，分母导数非0；洛必达后为(eˣ−1)/(2x)。\n③ 基本极限(eˣ−1)/x→1，得1/2。\n易错：不可把分子分母分别代0后相除。\n同类练习：lim(x→0)(sin x−x)/x³=−1/6（泰勒展开或洛必达）。"
    },
    {
      "id": "histImplicitSecond01",
      "subject": "数学",
      "title": "隐函数二阶导数专项",
      "note": "在隐函数一阶导数基础上，对所得等式继续求导。包含y′的表达式再次求导会产生y″；要求局部存在二阶可导函数。",
      "q": "【原创练习】x²+y²=1，求y″（y≠0）。",
      "a": "① 2x+2yy′=0。\n② 再求导：2+2(y′)²+2yy″=0。\n③ y″=−[1+(y′)²]/y。\n④ 代入y′=−x/y及x²+y²=1，得−1/y³。\n易错：对yy′求导须用乘积法则。\n同类练习：x²+y²=4，y″=−4/y³。"
    },
    {
      "id": "histCompoundPower01",
      "subject": "数学",
      "title": "复合求导难题：多层嵌套",
      "note": "由外向内逐层求导，将每层导数相乘；先检查定义域。",
      "q": "【原创练习】求 y=ln(1+sin²(2x)) 的导数。",
      "a": "① 最外层ln u，导数1/u。\n② u=1+v²，导数2v。\n③ v=sin(2x)，导数2cos(2x)。\n④ y′=4sin(2x)cos(2x)/(1+sin²(2x))。\n易错：2x的导数2不可漏。\n同类练习：ln(1+cos²(3x))的导数−6cos(3x)sin(3x)/(1+cos²(3x))。"
    },
    {
      "id": "histClauseChoice01",
      "subject": "英语",
      "title": "连词判断：缺成分还是缺含义",
      "note": "先确定从句类别，再判断缺成分或含义。名词性从句：缺名词性成分考虑what/who/which；结构完整但缺是否、时间、地点、原因、方式等含义时选whether/when/where/why/how；结构及陈述含义完整时考虑that。",
      "q": "【原创练习】The question is ___ we can finish the work on time. (whether / what)",
      "a": "① The question is为主干。\n② we can finish the work on time结构完整。\n③ 需要“是否”，选whether引导表语从句。\n易错：成分完整不意味着一定用that，还要看语义。\n同类练习：I do not know ___ he left so early. (why / what) 答案why。"
    },
    {
      "id": "histClauseTypes01",
      "subject": "英语",
      "title": "三大从句综合辨析",
      "note": "在主句中充当名词性成分为名词性从句；修饰先行词为定语从句；表达时间、原因、条件、让步等为状语从句。",
      "q": "【原创练习】分别判断：① I know what he wants. ② The man who called is my uncle. ③ I stayed home because it rained.",
      "a": "① what he wants作know的宾语，宾语从句。\n② who called修饰man，定语从句。\n③ because it rained说明原因，原因状语从句。\n易错：同一连词在不同句型中功能可不同。\n同类练习：When he arrives, we will start. 时间状语从句。"
    },
    {
      "id": "v4limitDecision",
      "subject": "数学",
      "title": "极限解题决策树：从代入到消去",
      "note": "极限考察趋近，不是直接求函数值。①先代入，连续且分母非零直接取值。②0/0可用因式分解、有理化、等价无穷小。③无穷比无穷可比较主导项。④分段或绝对值先看左右极限。等价替换需适当乘除结构；洛必达需分子分母在去心邻域可导、分母导数非零，满足未定式及导数商极限等条件。",
      "q": "【原创练习】求 lim(x→0) (√(1+2x)−1)/x。",
      "a": "① 代入0/0，先有理化。\n② 同乘√(1+2x)+1。\n③ 原式=2/(√(1+2x)+1)，x≠0。\n④ 极限1。\n易错：约x只在去心邻域操作。\n同类练习：lim(x→0)(√(1+6x)−1)/x=3。"
    },
    {
      "id": "v4derivativeShift",
      "subject": "数学",
      "title": "导数定义变形：先还原增量",
      "note": "f′(a)=lim(h→0)[f(a+h)−f(a)]/h。实际增量u→0且u≠0时还原差商。找基点a、增量u、分母和u的比例。关注分子反序、负增量、分母不同。",
      "q": "【原创练习】已知 f′(2)=−3，求 lim(h→0)[f(2)−f(2−4h)]/(2h)。",
      "a": "① 基点2，u=−4h。\n② 分子反序要加负号。\n③ 原式=−[f(2−4h)−f(2)]/(−4h)×(−4h)/(2h)。\n④ 2f′(2)=−6。\n易错：反序与负增量的符号分别处理。\n同类练习：f′(1)=5，lim(h→0)[f(1−3h)−f(1)]/h=−15。"
    },
    {
      "id": "v4piecewiseTrap",
      "subject": "数学",
      "title": "分段函数：导数相等为什么还不够",
      "note": "交界a连续要求左极限=f(a)=右极限。可导要求以f(a)为基准的两个有限差商相等。各段延拓可导且已经连续才可直接比较两段导数。",
      "q": "【原创练习】f(x)=x+2 (x<0)，x (x≥0)。两段导数均为1，问x=0可导吗？",
      "a": "① f(0)=0。\n② 左极限2，右极限0，不连续。\n③ 左差商=(h+2)/h=1+2/h，h→0⁻时发散。\n④ 右差商1，所以不可导。\n易错：两段表达式导数相等不代表交界可导。\n同类练习：ax+1(x<0)，x²+b(x≥0)，0处可导，连续得b=1，导数相等得a=0。"
    },
    {
      "id": "v4chainQuotient",
      "subject": "数学",
      "title": "复合函数进阶：商法则套链式法则",
      "note": "先识别最外层运算。若为商，设u、v，分别求导再代入(u′v−uv′)/v²；自身复合则分层。定义域内v≠0，各层在对应点可导。",
      "q": "【原创练习】求 y=e^(2x)/(1+x²) 的导数。",
      "a": "① u=e^(2x)，v=1+x²。\n② u′=2e^(2x)，v′=2x。\n③ y′=[2e^(2x)(1+x²)−e^(2x)·2x]/(1+x²)²。\n④ =2e^(2x)(x²−x+1)/(1+x²)²。\n易错：商法则分子顺序不能反；指数求导乘2。\n同类练习：ln(1+x²)/(1+x)的导数=[2x(1+x)/(1+x²)−ln(1+x²)]/(1+x)²，x≠−1。"
    },
    {
      "id": "v4paramTangent",
      "subject": "数学",
      "title": "参数曲线：一阶、二阶与切线联动",
      "note": "设x=x(t)，y=y(t)，x′(t)≠0且所需导数存在时，dy/dx=y′/x′，d²y/dx²=(1/x′)d/dt(y′/x′)。切点坐标代入同一参数。",
      "q": "【原创练习】x=t²+1，y=t³−t，在t=1求切线和二阶导数。",
      "a": "① 切点(2,0)。\n② dx/dt=2t，dy/dt=3t²−1，dy/dx=(3t²−1)/(2t)。\n③ t=1时k=1，切线y=x−2。\n④ 一阶导数=3t/2−1/(2t)，对t求导得3/2+1/(2t²)。\n⑤ 再除以2t，二阶导数=(3t²+1)/(4t³)，t=1时为1。\n易错：二阶导数不是y″/x″。\n同类练习：x=t²，y=t⁴，t=1时二阶导数2。"
    },
    {
      "id": "v4clauseBoundary",
      "subject": "英语",
      "title": "从句断句：主句谓语与嵌套从句",
      "note": "先圈连词，再找各分句谓语；并列谓语、非谓语不一定另开从句。边界由句法和含义决定。判断主句主语谓语、从句修饰名词还是充当名词成分、连接词在从句内的作用。",
      "q": "【原创练习】The report that she wrote after she returned was useful. 找主干、判断两个从句并翻译。",
      "a": "① 主干The report was useful。\n② that she wrote after she returned修饰report，是定语从句，that作wrote的宾语。\n③ after she returned修饰wrote，是嵌套时间状语从句。\n④ 她回来后写的那份报告很有用。\n易错：returned不代表整个定语从句结束。\n同类练习：The book that he bought when he visited Beijing is interesting. 主干The book is interesting；that引导定语从句，when引导时间状语从句。"
    },
    {
      "id": "v4thatWhat",
      "subject": "英语",
      "title": "that / what / whether 对照训练",
      "note": "名词性从句：that一般不作句子成分，表达陈述；what作主、宾、表等，表示“……的事物”；whether表是否，通常不作主宾表。定语从句that可作主语或宾语，不可套用名词性从句规则。",
      "q": "【原创练习】填空：① I believe ___ he is right. ② I wonder ___ he is right. ③ I know ___ he needs.",
      "a": "① 结构和陈述含义完整，that。\n② wonder需要“是否”，whether（此宾语从句也可用if）。\n③ he needs缺宾语，what。\n易错：结构完整不一定用that，还须看语义。\n同类练习：The question is ___ we should do next. 答案what，作do的宾语。"
    },
    {
      "id": "v4tenseContext",
      "subject": "英语",
      "title": "时态辨析：过去时间与持续至今",
      "note": "一般过去时描述已结束的过去事件，常搭配yesterday、last week。现在完成时have/has+过去分词，表示过去事件与现在有关或状态延续至今。since/for结合语境判断，for并不必然用完成时。",
      "q": "【原创练习】She ___ (live) here since 2020, but she ___ (move) to this flat last month.",
      "a": "① since 2020且仍住此地，has lived。\n② last month为明确已结束的过去时间，moved。\n③ 她从2020年就住在这里，但上个月才搬到这套公寓。\n易错：两个空依据各自时间线判断。\n同类练习：I ___ (finish) the report yesterday. I ___ (already/send) it to my teacher. 答案finished；have already sent。"
    },
    {
      "id": "mathConjugate01",
      "subject": "数学",
      "title": "根式有理化：怎么找共轭式",
      "note": "先看分母。两项之间是“＋”，就把它换成“－”，两项本身都不动。比如 √(1+x)+1 的共轭式是 √(1+x)−1。\n为什么有用？因为 (a+b)(a−b)=a²−b²，两个交叉项正好抵消。分子分母必须同时乘同一个非零式，分式的值才不变。",
      "q": "【原创练习】化简 x/(√(1+x)−1)，并写出原式的定义域。",
      "a": "① 先检查根号。1+x≥0，所以 x≥−1。分母不能为 0，还要去掉 x=0。\n② 分母有减号，选加号。√(1+x)+1 至少为 1，可以放心地上下同乘。\n③ 分母变为 (√(1+x))²−1²=(1+x)−1=x，分子变为 x(√(1+x)+1)。\n④ 由第一步知道 x≠0，约掉 x，得到 √(1+x)+1。定义域为 [−1,0)∪(0,+∞)。\n易错：结果在 0 处能算出 2，原式却没有定义。化简不能把 0 补回去。\n同类练习：化简 (√(x+4)−2)/x。提示：这次给分子配共轭式。\n答案：1/(√(x+4)+2)，其中 x≥−4 且 x≠0。"
    },
    {
      "id": "enOnlyWhen01",
      "subject": "英语",
      "title": "Only when 放在句首，哪一部分倒装",
      "note": "Only when 表示“只有当……时”。把这个限制条件放在句首，后面的主句要部分倒装，也就是把助动词、情态动词或 be 动词提到主语前。when 引导的时间从句仍按正常语序写。\n没有现成的助动词，就按时态补 do、does 或 did，后面的实义动词用原形。",
      "q": "【原创练习】把 Only when 移到句首，意思不变。\nI understood the rule only when I tried it myself.\nOnly when I tried it myself ____ the rule.\nA. I understood　 B. did I understand\nC. did I understood　 D. I did understand",
      "a": "① 找条件。when I tried it myself 是“当我亲自试过时”，这部分语序保持不变。\n② 找主句。I understood the rule 是“我理解了这条规则”。倒装发生在这里。\n③ 看时态。understood 是过去式，借助 did 表示过去，再把 understood 还原为 understand。\n④ 选 B。Only when I tried it myself did I understand the rule. 我亲自试过之后才明白这条规则。\n易错：C 把过去时标了两次。看见 did，先检查后面的动词有没有还原。\n同类练习：Only when the light turns green ____ cross the road.（we can / can we）\n答案：can we。已有情态动词 can，直接把它移到 we 前。"
    }
  ]
};
