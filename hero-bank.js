'use strict';
window.heroBank=()=>{
const items=[],pack=window.zjPack;
const add=q=>{items.push(q);return q};
const choice=(id,group,topic,prompt,options,answer,steps,more={})=>add({id,group,topic,prompt,options:options.split('|'),answer,steps,...more});
const grammar=[
['非谓语','I want ____ English so I can follow NBA interviews.','learn|learning|to learn|learned',2,'我想学英语，这样就能听懂 NBA 采访。','I 是谁？我。want 是我做什么？想要。空格要说想做的事。','想要某物可说 want a ball。想做一个动作，普通用法是 want to 加动词原形。这里 to 是不定式标记，不译成“去往”。','learn 缺 to；learning 在 enjoy learning 中才合适；learned 表过去或过去分词，此处没有这个结构。','I want to learn English.','I 我（主语）|want 想要（谓语）|to learn 学习（不定式）|English 英语（learn 的宾语）'],
['主谓一致','Each of the players ____ a locker.','have|has|having|are',1,'每名球员都有一个储物柜。','先把 of the players 暂时挡住。句子说的是 each，每一个。','把 each 换成 one player。说日常情况，用一般现在时，第三人称单数的 have 变 has。','have 适合复数主语；having 不能独立作这里的谓语；are 不仅是复数，还变成“是一个柜子”。'],
['过去时','Our team ____ the match yesterday.','wins|win|will win|won',3,'我们队昨天赢了比赛。','yesterday 意思是昨天。比赛已经结束，时间确定。','先列 win（赢）的三种形式 win → won → won。一般过去时要第二个形式。','wins 和 win 是现在时；will win 是将来时。不能给 win 直接加 ed。'],
['被动语态','The gym ____ by volunteers every Friday.','is cleaned|cleans|cleaned|is cleaning',0,'体育馆每周五由志愿者打扫。','谁打扫谁？志愿者打扫体育馆。把 gym 放在主语位置，它是动作承受者。','被动用 be 加过去分词。every Friday 是习惯，the gym 是单数，be 选 is。clean 的过去分词是 cleaned。','cleans 和 is cleaning 让体育馆自己打扫；cleaned 单独使用没有表示被动的 be。'],
['定语从句','The student ____ won the prize is my friend.','which|whose|who|where',2,'获奖的那名学生是我的朋友。','先看主干 The student is my friend。中间的部分限定是哪名学生。','把从句还原成 The student won the prize。缺主语，指人，用 who。','which 通常指物；whose 表所属，后面要接名词；where 指地点，不能做 won 的主语。'],
['名词性从句','I know ____ you need for practice.','that|what|if|when',1,'我知道你训练需要什么。','主句 I know 后缺“知道的内容”。小句 you need 后也缺“需要的东西”。','用 what 同时连接句子并在小句里作宾语。可以改写成 the thing that you need。','that 和 if 不能充当 need 的宾语；when 只说时间。'],
['状语从句','____ it was raining, we still played outside.','Because|Unless|So|Although',3,'尽管在下雨，我们仍在外面打球。','still 是仍然。下雨本来可能让人停下，两件事有反差。','表示让步用 although 加完整句。it 是主语，was raining 是谓语，因此形式也匹配。','Because 表原因；Unless 是除非；So 表结果，放在这里不能引出让步。'],
['虚拟语气','If I had left earlier, I ____ the bus yesterday.','would have caught|catch|will catch|would catch',0,'如果我昨天早点出门，就赶上公交了。','昨天已经过去。had left 表示假设过去发生了另一种情况。','过去相反的假设用 If 加 had done，主句用 would have 加过去分词。catch 的过去分词是 caught。','catch 表现在，will catch 指将来，would catch 常用于对现在或将来的假设。'],
['倒装','Only when the game ended ____ I realize my mistake.','do|did|was|had',1,'直到比赛结束我才意识到错误。','圈出 Only when。把时间条件提前且用 only 限定，主句需要部分倒装。','还原成 I realized my mistake。ended 表过去，把过去时间交给 did，放到 I 前，realized 就退回原形 realize。','do 的时间不对；was 后不能直接接 realize；had 表过去完成时需要 realized。'],
['强调句','It was in the library ____ I found my notes.','what|when|that|which',2,'我正是在图书馆找到了笔记。','删去 It was 和空格，剩下 In the library I found my notes。主谓宾完整，地点也在。','用 It was 加强调部分加 that 加其余成分。强调地点时也用 that。','what 会多出一个成分；when 不能引出这里的地点强调；which 在后面找不到缺失的名词位置。'],
['现在完成时','She ____ here since 2021 and still lives here.','has lived|lives|will live|is living',0,'她从 2021 年起一直住在这里。','since 加起点。still lives here 说明现在仍在继续。','从过去连到现在，用 have 或 has 加过去分词。she 是第三人称单数，所以用 has，live 去掉词尾 e 再加 ed。','lives 只陈述现状；will live 说未来；is living 强调当前进行，不能在这里表达从过去一直持续。'],
['非谓语','We enjoy ____ basketball after class.','play|to play|played|playing',3,'我们喜欢课后打篮球。','We 是我们，enjoy 是享受、喜欢，后面缺喜欢的活动。','把 play 变成活动名称 playing。enjoy 后接动名词，play 直接加 ing。','play 没有名词化；to play 是 want 的搭配；played 是过去式或过去分词。']
];
grammar.forEach(([topic,s,o,k,...a],i)=>choice('g'+i,'语法',topic,s,o,k,a.slice(0,4),{example:a[4],chunks:a[5],level:i<3?1:3}));
const books=[
['court','One More Pass','篮球 · NBA',[
['After watching an NBA game, Leo wanted to be the player who scored the most points. He practiced shooting alone every evening. During the next college game he took twelve shots, but his team lost by ten points.','看完一场 NBA 比赛，利奥想成为得分最多的球员。|他每天晚上独自练投篮。|下一场大学比赛里他出手十二次，但球队输了十分。','who scored the most points 修饰 player。took twelve shots 指投了十二次，没说都进了。'],
['On Monday, his coach showed him a video. In one scene, two defenders ran toward Leo as soon as he caught the ball. A teammate was standing alone under the basket, but Leo tried to shoot over both defenders. He missed.','周一，教练给他看了一段录像。|其中一个画面里，他一接球，两名防守队员就冲向他。|篮下一名队友无人盯防，但利奥试图越过两名防守者投篮。|他没投进。','as soon as 是“一……就……”。but 后面才是他的实际决定。'],
['“You created a chance,” the coach said. “You just failed to notice who had it.” For the next week, Leo had to name the open player before taking a shot in practice. At first the extra task slowed him down. Gradually, he began to look around before the ball reached him.','教练说，你创造了机会。|只是没发现机会在谁手里。|接下来一周，他在训练中投篮前必须说出哪位球员无人防守。|一开始这个额外任务拖慢了他的速度。|慢慢地，他在球传到之前就开始观察四周。','open 在球场上指附近没有防守人。before 后面可以跟句子，也可接 doing。'],
['In the following game, Leo scored fewer points but recorded six assists. His team won by a single point. The coach refused to say that one change had caused the victory, since the other team had also missed several easy shots. Still, Leo kept watching the video, this time to see what happened far from the ball.','在下一场比赛中，利奥得分少了，却送出了六次助攻。|球队以一分之差获胜。|教练不肯说这一个变化就带来了胜利，因为对手也投丢了几个容易的球。|利奥仍继续看录像，这次是为了观察远离球的地方发生了什么。','since 在这里说明原因。this time 后的 to see 说明看录像的目的。']
],[
['细节',2,'Where was Leo’s teammate when two defenders approached?','两名防守者靠近时，队友在哪里？','Near the coach.|Under the basket.|Outside the gym.|Behind both defenders at midcourt.',1,'问 where 就找地点。approached 对应 ran toward。紧接着 teammate 后的 under 表示“在……下面”。','教练在放录像。|under the basket 就是篮下。|训练地点以外没有证据。|midcourt 是中场，和篮下不同。'],
['词义',3,'What does “open” mean here?','这里 open 是什么意思？','Willing to talk.|Ready to leave.|Not closely guarded.|Unable to move.',2,'回看上一段，两个防守者都跑向利奥，所以他的队友身边没人。alone 是线索。','愿意交谈是性格。|离场没有提及。|guard 是防守，not closely guarded 即没人贴防。|移动受限与无人防守不同。'],
['推理',4,'Why was the coach cautious about the win?','教练为何谨慎看待胜利？','Other factors may have helped.|He had missed the game.|The score was unknown.|Leo had stopped passing.',0,'找到 since 引出的原因。对手也丢了几个简单球，所以没法把胜利全归功于训练。','other factors 就包括对手的失误。|没说教练缺席。|比分差已知。|六次助攻说明他有传球。'],
['细节',3,'What did Leo learn to do before receiving the ball?','接球之前学会做什么？','Call the coach.|Stop running.|Shoot faster.|Check where others were.',3,'receiving the ball 换成原文 the ball reached him。看 before 前面的 look around。','联系教练无依据。|文中没说停跑。|速度不是观察目标。|观察四周就是看其他人的位置。'],
['主旨',4,'Which title best fits the story?','哪个题目最能概括全文？','A Guide to NBA Rules|Learning to See the Whole Court|How to Shoot Alone|Why Practice Is Useless',1,'串起开头只看自己得分、中间观察队友和最后关注无球位置。标题要覆盖这种转变。','没有介绍规则。|whole court 覆盖个人和团队。|只概括第一段。|训练带来了行为改变。']
]],
['signal','The Quiet Signal','英雄 · 科技',[
['In a comic drawn by three students, a young hero called Nova could hear every alarm in the city. She rushed to help whenever a light on her wrist turned red. Soon, however, she was too tired to finish even a short flight.','在三名学生画的漫画里，年轻英雄诺瓦能听见全城每个警报。|每当手腕上的灯变红，她就冲去帮忙。|但很快她累得连短途飞行都完成不了。','too tired to finish 是“太累而不能完成”。whenever 引出反复发生的情形。'],
['The students were actually describing a problem in their own lives. Their study app sent a message every time a classmate added a note. Even during dinner they felt obliged to check their phones because they feared missing something important.','学生们其实在描述自己的生活难题。|每次同学添加笔记，学习软件就发消息。|即使吃晚饭时他们也感到不得不看手机，因为害怕漏掉重要信息。','feel obliged to 是觉得自己必须做。because 后面说这种感受的原因。'],
['They built a simple filter. Ordinary notes were collected in a single evening report, while urgent changes to meeting times were sent immediately. To decide which messages were urgent, they asked the sender to select a category instead of letting a computer guess.','他们做了一个简单的过滤器。|普通笔记汇总进一份晚报，紧急的会议时间变动则立即发送。|为了判断紧急程度，他们让发送者选择类别，而没有让电脑猜。','while 对比两种处理。To decide 放句首表目的，instead of 表取舍。'],
['During a two-week trial, most students reported fewer interruptions. Two missed a room change because the sender had chosen the wrong category. The team added a preview that showed when each message would arrive. In the final comic, Nova still hears alarms, but now she knows which ones can wait.','两周试用期间，多数学生说打扰减少了。|两人错过换教室的通知，因为发送者选错了类别。|团队加了预览，显示每条消息何时送达。|漫画结尾诺瓦依然听得见警报，但知道哪些可以等。','that 修饰 preview。which ones 中 ones 代替 alarms。']
],[
['细节',1,'Why did Nova become exhausted?','诺瓦为何筋疲力尽？','She ignored every light.|She lost her power.|She worked only at night.|She reacted to every alarm.',3,'exhausted 是非常疲惫。往前找 whenever，每次亮灯她都出动。','不是忽略。|未说失去能力。|没有夜间限制。|reacted to every 对应 whenever。'],
['词义',2,'What does “obliged” suggest?','obliged 暗示什么？','Forced by a sense of duty.|Pleased.|Unable.|Free to choose.',0,'因为怕漏掉信息，吃饭还要检查手机，说明有心理压力。','感到非做不可。|没有愉悦线索。|他们有能力查看。|自由选择与压力不符。'],
['细节',3,'Who classified the messages?','由谁给消息分类？','The reader.|A computer.|The sender.|Nova.',2,'找 select a category，ask someone to do 里的 someone 是实际执行者。','读者负责接收。|instead of 排除电脑。|sender 是发送人。|诺瓦是漫画人物。'],
['推理',4,'Why was a preview added?','为什么加预览？','To remove all notices.|To help senders spot timing mistakes.|To grade students.|To draw a new hero.',1,'先看错过换教室的原因，再看预览展示到达时间。发出前看到时间就可能发现分类错误。','系统仍发通知。|spot mistakes 表发现错误。|没有打分。|预览针对消息。'],
['主旨',4,'What is the central idea?','全文的核心是什么？','All apps are harmful.|Students should stop drawing.|More messages improve study.|Prioritizing alerts can protect attention.',3,'漫画里分清警报，现实里分类通知。两条线都围绕轻重缓急。','all 太绝对。|漫画只是引入。|结果是打扰变少。|prioritize 就是排先后次序。']
]]];
for(const [key,title,theme,paras,qs] of books)qs.forEach(([topic,p,prompt,zh,o,k,why,d],i)=>choice(key+i,'阅读',topic,prompt,o,k,[zh,'找到第 '+p+' 段。'+paras[p-1][2],why,'逐项核对，特别注意人物和位置。'],{title,theme,paras,p,details:d.split('|'),level:key==='court'?2:3}));
const trans=['最先引起林注意的是什么？','第二段 reluctant 的意思最接近哪个词？','为什么木牌另一面留白？','销售额没有增长，原因是什么？','林如何看待初步结果？','全文主要讨论什么？','为什么陈老师怀疑公司的解释？','第二段 rule them out 是什么意思？','实际改变了什么？','为什么两个版本要在同一时期展示？'];
pack.texts.forEach(({key,title,paras,qs,short},j)=>{
 qs.forEach(([topic,prompt,p,answer,pairs],i)=>add({id:key+i,group:'阅读',level:4,topic,prompt,p,title,paras,options:pairs.map(x=>x[0]),answer,details:pairs.map(x=>x[1]),steps:[trans[j*5+i],p?'回到第 '+p+' 段。'+paras[p-1][2]:'先看首尾段。概括起因和结果，再回到中间找转变。',pairs[answer][1],'把选项放回原文，核对主语、原因和语气的强弱。']}));
 short.forEach(([prompt,p,model,tip],i)=>add({id:key+'short'+i,group:'简答',topic:'篇章问答',p,prompt,paras,title,model,steps:['先判断问的是人、物、方式还是数量。','到第 '+p+' 段找原句。'+paras[p-1][1],tip,'用不超过 10 个英文词作答，保留限定词。']}));
});
const hints=[
['这个想法理论上听起来很简单。','圈 theory 理论。这里要用介词组成状语，类似 in practice（实际上）。','at 指具体点，by 多表手段，for 常表目的。'],
['任何对练英语有兴趣的人都能参加。','先连读 interested in。in 后需要名词性的成分。','原形、过去式和 to 加原形都不能直接充当这里的介词宾语。'],
['第一次聚会安静到能听见钟声。','从 so quiet 向后读，后半句是安静带来的结果。','what 和 which 通常要在从句里承担成分，as 不能引出这里的结果。'],
['调查很快显示参与者有很多话说。','survey 是主语，需要过去的动词，再接 that 引导的调查结论。','移除、拒绝、重复都不能准确表达调查得出的发现。'],
['他们缺少的是跟陌生人说话的理由。','把 What they lacked 换成 The missing thing。','were 表复数，be 是原形，have 既不表判断也不合时态。'],
['一些人怕出错，另一些人不知道如何开始。','圈出 Some 和 others，判断是并列对比。','unless 表条件，because 表原因，until 表时间。'],
['每人收到一张含不同信息的卡片。','主干 handed each visitor a card 已完整，空格要修饰 card。','不能再直接放一个谓语，卡片主动包含信息，也不用表示被动的过去分词。'],
['为了规划一次旅行，他们必须找出地点。','从 In 读到 to plan，目的是规划。','in case 通常接从句，in return 是作为回报，in time 强调及时，和目的不符。'],
['弄清景点在哪里。','where 开头的部分表示要查明的内容。','find 后的 off、up、down 在这里均不能表示查明。'],
['没有一张卡有全部信息。','先看 the information，前面需要整体数量限定。','every 和 each 不能直接放在 the 前，few 修饰可数名词复数。'],
['每人都有有用的东西可以提供。','to 后接原形，四项形式都行，必须看每人有独特信息这一前提。','阻止、减少、借入都不能表示把自己的信息分享出来。'],
['之前沉默的人也开口了。','silent 是形容词，需要能连接状态的词。','arrive 表到达，speak 表说话，turn down 表拒绝，均不适合直接接 silent。'],
['午饭结束前小组已经商定路线。','ended 是过去，商定发生得更早，在时间线上再往前一步。','一般现在、现在完成、将来都没有表达过去的过去。'],
['没人被要求演讲，但每人都说了几次。','看前一句 Nobody 和这句 each，对照意外结果。','否则表示条件，相似地表示平行，因此表示因果。'],
['组织者得出一个结论。','后面 that 引出完整判断，问哪种名词能概括判断。','许可、方向、注意力都不能和 came to the 组成得出结论。'],
['把注意力放在共同问题上。','还原主动表达 focus attention ___ a problem。','with 表伴随，for 表目的，at 指某点，都不符合 focus 的搭配。'],
['她现在准备话题清单花的时间更少。','从 than 看比较级，从 time 看不可数。','fewer 和 few 修饰可数复数，least 是最高级。'],
['她设计了成功有赖于合作的任务。','把从句分出来，补成 The tasks’ success depends on cooperation。','which 不能在这里直接表示所属，who 指人，what 不接这个先行词。'],
['把说话变成实现目标的方法。','of 是介词。后面要把动作变成一件事。','原形、过去式、不定式都不适合直接跟在这里的 of 后。'],
['而非一次勇气测试。','圈出 rather，前后是两种对说话的理解。','then 是然后，to 和 as 都不能补成表示取舍的 rather than。']];
const c=pack.cloze;
c.items.forEach(([o,k,why],i)=>{
 const mark='['+(i+1)+']',line=c.body.split(/(?<=[.!?])\s+/).find(s=>s.includes(mark));
 const prompt=line.replace(mark,'____').replace(/\[(\d+)\]/g,(_,n)=>n<=i?c.items[n-1][0].split('|')[c.items[n-1][1]]:'[…]');
 choice('lunch'+i,'完形','综合测试',prompt,o,k,[...hints[i].slice(0,2),why,hints[i][2]],{title:c.title,body:c.body,mark,level:3});
});
const bridge='[1] On the first day, no one came to our free repair desk. [2] We had posted a notice online, but students thought the service was for staff only. [3] The next morning, we moved the desk outside the library. [4] A student stopped to ask about her headphones. Within an hour a small line had formed. [5] We learned that being visible matters just as much as being useful.';
const sentences='She became our first visitor.|Our club wanted to help students fix broken devices.|By Friday we had helped twenty people.|So we needed a clearer way to reach them.|The library was closed forever.|We put up a sign saying “Free repairs for students”.|Our coach canceled the game.';
[1,3,5,0,2].forEach((k,i)=>choice('gap'+i,'七选五','衔接','在 ['+(i+1)+'] 填入最恰当的一句。',sentences,k,['先看空格两边的人物和时间。',['首句交代是谁、想解决什么。','误解服务对象之后需要解决办法。','移到图书馆外之后要告诉学生服务对象。','前一句提到一位女学生，后面才有人排队。','从第一天无人到场到一周的结果。'][i],['Our club 交代主角，repair 对应下一句。','So 引出误会导致的行动。','sign 明确说明 for students，消除了误解。','She 回指 A student，first 对应最早到达。','By Friday 放在总结经验前，展示变化。'][i],'逐空放回，检查时间顺序和代词。'],{mark:'['+(i+1)+']',body:bridge,title:'The Repair Desk',level:3}));
const wordBody='Our school opened a [1] gym last year. At first only a [2] students came. We decided to [3] them why. Most were [4] of making mistakes. Our coach offered a free [5] for beginners. He explained the rules [6] and let us practise in pairs. Soon we felt more [7]. Now we meet [8] Friday. We [9] our progress in a notebook and share it with the [10].';
const pool='afraid|clearly|lesson|new|team|record|every|ask|confident|few|yesterday|several|slept|rained|never';
[3,9,7,0,2,1,8,6,5,4].forEach((k,i)=>choice('pool'+i,'选词','选词填空','选出第 '+(i+1)+' 空。',pool,k,['先确定前后词性，再看整句。',['a 和 gym 之间需要形容词。','students 可数复数，a 后接数量。','decide to 后接动词原形。','were 后接状态，再搭配 of。','a free 后面需要可数名词单数。','修饰 explained 要副词。','felt 后要形容感觉的词。','Friday 前补频率。','We 后需要能接 progress 的动词。','the 后要能分享进步的对象。'][i],['学校开了一家新体育馆。','a few 表几个，与 only 一起强调人少。','ask them why 即问原因。','be afraid of doing 表害怕做某事。','给初学者一节免费课。','清楚解释规则能帮助新手理解。','练习以后感觉更自信。','every Friday 每周五。','记在本子上即 record。','把进度分享给团队。'][i],'把单词代回去，检查意思是否连贯。'],{mark:'['+(i+1)+']',body:wordBody,title:'Open Gym',level:3}));
const cuts=['Only when … did customers start','What discouraged … / was …','No … / neither … nor …','It would be tempting / to give … credit','Yet / the extra time / may have mattered','Only when I … / did I …','If someone had … / I would have …','No matter when … / please …','If you … / please do not …','The more … / the easier …'];
pack.translations.forEach(([prompt,model,tip],i)=>add({id:'tr'+i,group:'翻译',topic:i<5?'英译中':'中译英',prompt,model,steps:['先圈出时间、否定或条件，不要按原文一个词一个词硬拼。',cuts[i],tip,'对照参考译文，检查人称、动作、时态和逻辑。意思相同可以有不同译法。']}));
add({id:'essay',group:'写作',topic:'观点作文',prompt:pack.essay[0]+'\n'+pack.essay[1],model:pack.essay[2],steps:['审题。缺少部分技能时该不该申请？必须给出自己的选择。','列提纲。担心被拒 → 区分硬性技能和可学习的技能 → 举一件事。','开头用 Some students hesitate to apply because … 再用 In my view, … 写出立场。','正文用 For example, … 说明自己会什么，如何补足不足。结尾用 I suggest that students read … 给出行动。',pack.essay[3]]});
return items;
};
