'use strict';
// Each turn has bilingual dialogue, a plain-language teaching note and response paths.
// A response stores its spoken model, gloss, next turn, and accepted alternatives.
window.studyScenes=[
{key:'cafe',name:'咖啡店',role:'Mia · 店员',title:'街角的第一杯咖啡',art:'☕',turns:{
 start:['Hi! What can I get you?','你好！想喝点什么？','What 是“什么”，can I 是“我可以”，get you 在这里指“给你拿”。店员在等你点单。说饮品名，加 please 就够了。',[
 ['A latte, please.','请给我一杯拿铁。','milk','latte|a latte|one latte|a latte please|latte please'],
 ['I’d like some tea.','我想喝点茶。','tea','tea|some tea|a tea|a cup of tea|green tea|black tea'],
 ['Just water, please.','只要水，谢谢。','water','water|some water|just water|a glass of water']]],
 milk:['Sure. Hot or iced?','好的。热的还是冰的？','hot 是热的，or 让你二选一，iced 是加冰的。想说冰拿铁，把 iced 放在 latte 前面。',[
 ['Iced, please.','要冰的。','size','iced|cold|an iced latte|iced latte'],['Hot, please.','要热的。','size','hot|a hot latte|hot latte']]],
 tea:['Green tea or black tea?','绿茶还是红茶？','green 是绿色。black tea 是固定说法，指红茶。用 One green tea, please. 就能点一杯绿茶。',[
 ['Green tea, please.','绿茶，谢谢。','size','green|green tea'],['Black tea, please.','红茶，谢谢。','size','black|black tea']]],
 water:['Still or sparkling?','普通水还是气泡水？','still 在这里指没有气泡。sparkling 表示冒泡的。两种说法后面都可以补上 water。',[
 ['Still water, please.','要普通水。','where','still|still water|regular water'],['Sparkling, please.','要气泡水。','where','sparkling|sparkling water']]],
 size:['What size would you like?','想要多大杯？','What size 问大小，would you like 是“你想要”。说 small 小杯、medium 中杯或 large 大杯。',[
 ['Small, please.','小杯。','where','small|a small|a small one'],['Medium, please.','中杯。','where','medium|a medium'],['Large, please.','大杯。','where','large|a large']]],
 where:['For here or to go?','在这里喝还是带走？','for here 指在店里用，to go 在点餐时就是打包带走。只要重复你听到的半句。',[
 ['To go, please.','带走。','away','to go|take away|takeaway'],['For here, please.','在店里喝。','stay','for here|here|eat in']]],
 away:['Here you go. Have a nice day!','给你。祝你今天愉快！','Here you go 是递东西时说的“给你”。你可以回 Thanks, you too! 谢谢，你也是！'],
 stay:['Have a seat. I’ll bring it over.','请坐，我给你送过去。','have a seat 是“请坐”。I’ll 是 I will 的缩写，bring it over 就是把它送过来。']
}},
{key:'airport',name:'机场',role:'Ben · 工作人员',title:'落地后怎么走',art:'✈️',turns:{
 start:['Welcome! Can I help you?','欢迎！需要帮忙吗？','Can I 是“我能不能”，help 是帮忙，you 是你。想找地方，直接问 Where is 加地点。',[
 ['Where is baggage claim?','在哪儿取行李？','bag','baggage claim|luggage|my bags|where is the baggage claim|where can i get my luggage'],
 ['Where is the train station?','火车站在哪儿？','train','train|the train station|train station|where is the station']]],
 bag:['Which flight were you on?','你坐的是哪趟航班？','Which 问哪一个，flight 是航班。were 提醒你旅程已经发生。报航班号就好。',[
 ['Flight 18.','18 号航班。','belt','18|eighteen|flight eighteen|i was on flight 18'],['I’m not sure.','我不太确定。','ticket','not sure|i dont know']]],
 ticket:['Can I see your boarding pass?','能让我看看你的登机牌吗？','see 是看，your 是你的，boarding pass 是登机牌。这里只练口语，不用提供真实票证。',[
 ['Here you go.','给你。','belt','sure|yes|here it is'],['I lost it.','我把它弄丢了。','desk','i cant find it|its lost']]],
 train:['Are you going downtown?','你要去市中心吗？','Are you going 问你是不是要去。downtown 自带方向，通常直接说 go downtown。',[
 ['Yes, I am.','是的。','city','yes|yeah|yes i am|downtown'],['No, I need a taxi.','不，我需要出租车。','taxi','a taxi|taxi|i need a taxi|no a taxi']]],
 belt:['Your bags are at carousel five.','你的行李在五号转盘。','bags 是行李，at 指具体位置。找行李时看到 carousel 就找它后面的数字。'],
 desk:['Let’s go to the airline desk.','我们去航空公司的柜台吧。','Let’s 是“一起做吧”。airline 是航空公司，desk 在机场指服务柜台。'],
 city:['Follow the signs for the train.','跟着火车指示牌走。','follow 是跟着走，signs 是指示牌。想问路还可以说 Which way? 往哪边？'],
 taxi:['The taxi stand is outside.','出租车候车点在外面。','taxi stand 是出租车候车点，outside 指外面。换成 inside 就是在里面。']
}},
{key:'shop',name:'购物',role:'Ella · 店员',title:'试试这件外套',art:'🛍️',turns:{
 start:['How does it fit?','这件穿着合身吗？','How 问怎么样，it 指这件外套，fit 指大小合身。too 放在形容词前表示“太……了”。',[
 ['It’s too big.','太大了。','down','too big|big|it is too large|too large'],['It’s too small.','太小了。','up','small|too small|too tight|it is too tight'],['It fits well.','很合身。','buy','it fits|perfect|it fits perfectly']]],
 down:['Would you like a smaller size?','要试小一号吗？','small 是小，smaller 是更小。a smaller size 指更小的尺码。',[
 ['Yes, please.','好的，谢谢。','try','yes|sure'],['No, thanks.','不用，谢谢。','leave','no|no thank you']]],
 up:['Would you like a larger size?','要试大一号吗？','large 是大，larger 是更大。店员在提议，想试就说 Yes, please.',[
 ['Yes, please.','好的，谢谢。','try','yes|sure'],['No, thanks.','不用，谢谢。','leave','no|no thank you']]],
 try:['Here you are. How about this one?','给你。这件怎么样？','How about 是“……怎么样”，this one 指这件。喜欢就说 I’ll take it. 表示决定买下。',[
 ['I’ll take it.','我买这件。','buy','i will buy it|i want it|this one'],['I’ll think about it.','我再考虑一下。','leave','maybe later|no thanks|no']]],
 buy:['Cash or card?','用现金还是刷卡？','cash 是现金，card 是卡。用 pay 表达付款，刷卡说 pay by card，现金说 pay in cash。',[
 ['By card, please.','刷卡。','card','card|by card|credit card|i will pay by card'],['In cash, please.','现金。','cash','cash|in cash|i will pay in cash']]],
 card:['Please tap your card here.','请在这里感应刷卡。','tap 是轻触，your card 是你的卡。听到 here 就留意对方指的位置。'],
 cash:['Here’s your change.','这是找给你的零钱。','Here’s 就是 Here is，change 在收银台常指找回的零钱。'],
 leave:['Of course. Take your time.','当然可以，慢慢看。','Take your time 整句记，意思是“不着急”。']
}},
{key:'campus',name:'交朋友',role:'Alex · 新同学',title:'开学第一天',art:'🎧',turns:{
 start:['Hey, are you new here?','嗨，你是新来的吗？','are you 问“你是……吗”，new 是新来的，here 是这里。用 I am 回答自己，说快了就是 I’m。',[
 ['Yes, I am.','对，我是新来的。','hobby','yes|yeah|im new here|i am new|yes i am new here'],['No, I’m not.','我不是新来的。','help','no|nope|i am not']]],
 help:['Where’s the library?','图书馆在哪儿？','Where’s 就是 Where is。想带路用 show you，想说不知道可以用 I’m not sure.',[
 ['I can show you.','我带你去。','walk','follow me|this way|come with me'],['I’m not sure.','我不太清楚。','map','i dont know|not sure']]],
 hobby:['What do you do for fun?','平时喜欢做什么？','第一个 do 帮忙提问，第二个 do 是“做”。for fun 表示为了消遣。回答时说 I like 加喜欢的东西。',[
 ['I like music.','我喜欢音乐。','music','music|i love music|i like listening to music'],['I like basketball.','我喜欢篮球。','ball','basketball|i play basketball|i love basketball|i like playing basketball']]],
 music:['Me too! Want to hear a song?','我也是！想听首歌吗？','Me too 表示我也是。朋友说话常把 Do you want to 简化成 Want to。hear 是听到。',[
 ['Sure!','好啊！','song','yes|ok|okay|sounds good'],['Maybe later.','下次吧。','bye','no thanks|not now|no']]],
 ball:['Want to play after class?','下课后要一起打球吗？','play 在这里是打球，after 表示在……之后，class 是课。把 after 换成 before 就是上课前。',[
 ['Sounds good!','好啊！','court','yes|sure|ok|okay|great'],['Maybe later.','下次吧。','bye','no thanks|not now|no']]],
 walk:['Thanks! Let’s walk together.','谢谢！我们一起走吧。','walk 是走，together 是一起。Let’s 加动作就能发出邀请。'],
 map:['No worries. I’ll check the map.','没事，我看下地图。','No worries 是安慰对方“没关系”。check the map 指查看地图。'],
 court:['See you at the court!','球场见！','See you 是回头见，加 at 和见面地点就约好了。'],
 song:['This is my favorite song.','这是我最喜欢的歌。','my favorite 表示“我最喜欢的”。换成 my favorite movie 就是我最喜欢的电影。'],
 bye:['No problem. See you around!','没问题，回头见！','See you around 是随意的告别，没约定具体时间。']
}}];
