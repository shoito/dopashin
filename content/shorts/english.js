// ショート（英語）：30〜60秒。en は英語の声で読む（字幕は単語ごとに光る）
const SHORTS=[
{id:'se-bedo',skills:['c1:beordo','c1:do'],title:'I am play はなぜダメ？',hook:'動詞は1つの文に1つ',scenes:()=>[
 {v:shB([['I am play tennis.','ng',32]],{y:190}),t:'私はテニスをします。これ、どこがダメ？'},
 {v:shSvg(shR(30,130,140,90,'b',{op:.8,d:.2})+shT(100,170,'be動詞',{s:26,d:.3})+shT(100,204,'am / is / are',{s:16,d:.4})+shR(190,130,140,90,'o',{op:.8,d:.7})+shT(260,170,'一般動詞',{s:26,d:.8})+shT(260,204,'play / like …',{s:16,d:.9})+shT(180,280,'1つの文に、どちらか1つ',{s:26,c:'y',d:1.4})),t:'英語の動詞は、be動詞と一般動詞の2種類。1つの文に入れるのは、どちらか1つだけ。'},
 {v:shB([['I play tennis.','ok',36]],{y:190}),t:'テニスを「する」は play。だから am はいらない。',en:'I play tennis.'},
 {v:shB([['I am a student.','ok',32],['I like music.','ok',32]],{gap:90}),t:'「〜です」は be動詞、「〜する」は一般動詞。',en:'I am a student. I like music.'},
]},
{id:'se-3s',skills:['c1:3s'],title:'He / She のときの s',hook:'全国の中学生も約16%がハマった',scenes:()=>[
 {v:shB([['She live in Rome.','ng',32]],{y:190}),t:'彼女はローマに住んでいます。この英文、全国の学力テストでも、たくさんの人がこう書いた。'},
 {v:shSvg(shT(180,110,'he / she / it / 1人',{s:28,c:'y',d:.2})+shT(180,170,'＋ 今のこと',{s:28,d:.6})+shT(180,240,'→ 動詞に s',{s:40,c:'g',d:1.1})),t:'主語が he、she、it、1人の人で、今のことなら、動詞に s をつける。'},
 {v:shB([['She lives in Rome.','ok',34]],{y:190}),t:'live に s をつけて lives。',en:'She lives in Rome.'},
 {v:shB([['He plays.','g',36],['She studies.','g',36],['It goes.','g',36]],{gap:72}),t:'study は y を i に変えて es、go は es。',en:'He plays. She studies. It goes.'},
]},
{id:'se-does',skills:['c1:3s'],title:'Does he plays？ じゃない',hook:'s は1回だけ',scenes:()=>[
 {v:shB([['Does he plays soccer?','ng',28]],{y:190}),t:'彼はサッカーをしますか。この文、s が2回ついている。'},
 {v:shSvg(shT(180,130,'Does',{s:44,c:'y',d:.2})+shT(180,180,'が s の役目を',{s:26,d:.6})+shT(180,220,'もっていく',{s:26,d:.9})+shT(180,290,'→ 動詞は原形',{s:34,c:'g',d:1.4})),t:'does が、三単現の s の役目をもっていく。だから、あとの動詞は原形にもどす。'},
 {v:shB([['Does he play soccer?','ok',30]],{y:190}),t:'正しくは play。',en:'Does he play soccer?'},
 {v:shB([["He doesn't play.",'g',34],['Does she like it?','g',34]],{gap:90}),t:'否定文の doesn\'t のあとも原形。',en:"He doesn't play. Does she like it?"},
]},
{id:'se-did',skills:['c1:did'],title:'Did you went？ じゃない',hook:'過去のしるしは did が1回',scenes:()=>[
 {v:shB([['Did you went there?','ng',30]],{y:190}),t:'あなたはそこへ行きましたか。過去だから went にしたくなる。'},
 {v:shSvg(shT(180,130,'Did',{s:50,c:'y',d:.2})+shT(180,190,'= 過去のしるし',{s:28,d:.6})+shT(180,260,'あとの動詞は原形',{s:30,c:'g',d:1.1})),t:'でも、過去のしるしは did がもう持っている。あとの動詞は原形。'},
 {v:shB([['Did you go there?','ok',32]],{y:190}),t:'正しくは go。',en:'Did you go there?'},
 {v:shB([["I didn't go.",'g',36],['I went.','g',36]],{gap:90}),t:'didn\'t のあとも原形。did がないふつうの文なら went。',en:"I didn't go. I went."},
]},
{id:'se-prog',skills:['c1:prog'],title:'He playing… が足りないもの',hook:'〜ing には be動詞がセット',scenes:()=>[
 {v:shB([['He playing soccer now.','ng',28]],{y:190}),t:'彼は今サッカーをしています。何かが足りない。'},
 {v:shSvg(shR(40,140,120,80,'b',{op:.85,d:.2})+shT(100,190,'is',{s:40,d:.3})+shT(180,190,'＋',{s:40,d:.6})+shR(200,140,120,80,'o',{op:.85,d:.8})+shT(260,190,'〜ing',{s:34,d:.9})+shT(180,280,'いつもセット',{s:30,c:'y',d:1.4})),t:'「〜している」は、be動詞と ing のセット。is を忘れやすい。'},
 {v:shB([['He is playing soccer now.','ok',26]],{y:190}),t:'is を入れて完成。',en:'He is playing soccer now.'},
 {v:shB([['I am running.','g',34],['They are swimming.','g',34]],{gap:90}),t:'run と swim は、最後の文字を重ねて ing。',en:'I am running. They are swimming.'},
]},
{id:'se-was',skills:['c1:was'],title:'was と were の使い分け',hook:'you と「2人以上」は were',scenes:()=>[
 {v:shB([['You was busy.','ng',34],['They was happy.','ng',34]],{gap:90}),t:'過去は全部 was にしてない？'},
 {v:shSvg(shR(30,110,140,160,'b',{op:.8,d:.2})+shT(100,150,'was',{s:36,d:.3})+shT(100,200,'I',{s:24,d:.5})+shT(100,236,'he she it',{s:20,d:.6})+shR(190,110,140,160,'o',{op:.8,d:.9})+shT(260,150,'were',{s:36,d:1})+shT(260,200,'you',{s:24,d:1.2})+shT(260,236,'we they 2人以上',{s:16,d:1.3})),t:'I と、he、she、it は was。you と、2人以上は were。'},
 {v:shB([['You were busy.','ok',34],['They were happy.','ok',34]],{gap:90}),t:'正しくは were。',en:'You were busy. They were happy.'},
 {v:shB([['am, is → was','b',34],['are → were','o',34]],{gap:90}),t:'今の形で覚えると簡単。am と is は was、are は were。'},
]},
{id:'se-pron',skills:['c1:pron'],title:'he？ his？ him？',hook:'場所で形が変わる',scenes:()=>[
 {v:shB([['I play with he.','ng',32]],{y:190}),t:'私は彼と遊びます。he のままでいい？'},
 {v:shSvg([['〜は','he','b'],['〜の','his','y'],['〜を・に','him','o'],['〜のもの','his','g']].map(([j,e,c],i)=>shT(110,110+i*60,j,{s:24,d:.2+i*.35})+shT(250,110+i*60,e,{s:34,c,d:.3+i*.35})).join('')),t:'「彼」は場所で形が変わる。〜は は he、〜の は his、〜を、〜に は him。'},
 {v:shB([['I play with him.','ok',32]],{y:190}),t:'with のあとは「〜と」だから him。',en:'I play with him.'},
 {v:shB([['I → my → me → mine','y',28],['she → her → her → hers','y',26]],{gap:90}),t:'I なら、my、me、mine。セットで声に出して覚えよう。',en:'I, my, me, mine.'},
]},
{id:'se-pl',skills:['c1:pl'],title:'two book はなぜダメ？',hook:'日本語にない「s」',scenes:()=>[
 {v:shB([['I have two book.','ng',32]],{y:190}),t:'本を2冊持っています。日本語では「本」は1冊でも2冊でも同じ。'},
 {v:shSvg(shR(60,150,70,100,'b',{d:.2})+shR(150,150,70,100,'b',{d:.5})+shT(250,215,'book＋s',{s:30,c:'y',d:.9})+shT(180,310,'2つ以上なら s',{s:30,c:'g',d:1.3})),t:'英語は、2つ以上なら名詞に s をつける。'},
 {v:shB([['I have two books.','ok',32]],{y:190}),t:'books。',en:'I have two books.'},
 {v:shB([['a books','ng',34],['a book / books','g',34]],{gap:90}),t:'それから、複数のときは a をつけない。',en:'a book, two books'},
]},
{id:'se-comp',skills:['c2:cmpf','c2:comp'],title:'more taller はダブり',hook:'-er か more、どちらか1つ',scenes:()=>[
 {v:shB([['He is more taller.','ng',32]],{y:190}),t:'彼のほうが背が高い。more と er、両方ついている。'},
 {v:shSvg(shR(30,120,140,120,'b',{op:.8,d:.2})+shT(100,165,'短い語',{s:24,d:.3})+shT(100,210,'tall → taller',{s:20,d:.5})+shR(190,120,140,120,'o',{op:.8,d:.8})+shT(260,165,'長い語',{s:24,d:.9})+shT(260,210,'more famous',{s:20,d:1.1})+shT(180,300,'どちらか1つだけ',{s:30,c:'y',d:1.5})),t:'短い語は er、長い語は more。どちらか1つだけ。'},
 {v:shB([['He is taller than me.','ok',30]],{y:190}),t:'tall は短いから taller だけ。',en:'He is taller than me.'},
 {v:shB([['the tallest','g',34],['the most famous','g',34]],{gap:90}),t:'いちばんのときも同じ。est か most のどちらか。',en:'the tallest, the most famous'},
]},
{id:'se-perf',skills:['c3:perf'],title:'have ＋ yesterday は NG',hook:'現在完了と「過去の時」',scenes:()=>[
 {v:shB([['I have seen it yesterday.','ng',26]],{y:190}),t:'きのうそれを見ました。この文、どこがおかしい？'},
 {v:shSvg(shL(30,200,330,200,'m',{sw:4})+shT(60,240,'過去',{s:22,c:'m'})+shT(300,240,'今',{s:22,c:'m'})+`<path class="ap" d="M80 190 Q190 110 300 190" fill="none" stroke="${SHC.y}" stroke-width="5" style="--d:.4s"/>`+shT(190,120,'現在完了＝今につながる',{s:22,c:'y',d:.9})+`<circle class="ap" cx="120" cy="200" r="10" fill="${SHC.r}" style="--d:1.3s"/>`+shT(120,290,'yesterday＝過去の点',{s:20,c:'r',d:1.4})),t:'現在完了は、過去から今につながる言い方。yesterday は、過去の1点だけを言う言葉。'},
 {v:shB([['I saw it yesterday.','ok',32]],{y:190}),t:'きのうのことなら、ふつうの過去形。',en:'I saw it yesterday.'},
 {v:shB([['yesterday / last 〜','r',28],['〜 ago / When 〜?','r',28],['→ 過去形','g',36]],{gap:72}),t:'yesterday、last、ago、when のときは、現在完了ではなく過去形。'},
]},
];
