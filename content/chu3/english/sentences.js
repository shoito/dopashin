// 中3英語の文（オリジナル例文）。1行：英文（[ ] が答え）|日本語|誤答3つ|ポイント
const ES3={
perf:`I [have] lived in Tsukuba for ten years.|私は10年間つくばに住んでいます。|am,was,had|継続：have ＋ 過去分詞 ＋ for 〜
She [has] been sick since last Friday.|彼女は先週の金曜日からずっと病気です。|have,is,was|主語が3人称単数 → has
We have known each other [since] we were children.|私たちは子どものころからの知り合いです。|for,from,when|since ＋ 起点（〜以来）
They have been in Kyoto [for] three days.|彼らは3日間京都にいます。|since,during,from|for ＋ 期間
How [long] have you studied English?|あなたはどのくらい英語を勉強していますか。|many,much,often|How long ＝ どのくらいの間（継続）
I have [visited] Okinawa twice.|私は沖縄を2回訪れたことがあります。|visit,visiting,visits|経験：have ＋ 過去分詞
Have you [ever] seen a koala?|今までにコアラを見たことがありますか。|never,yet,already|ever ＝ 今までに（疑問文）
I have [never] eaten Thai food.|私はタイ料理を一度も食べたことがありません。|ever,not ever,yet|never ＝ 一度も〜ない
How many [times] have you been to Tokyo?|東京には何回行ったことがありますか。|time,once,often|How many times ＝ 何回（経験）
He has [been] to London once.|彼は一度ロンドンに行ったことがあります。|gone,went,go|have been to 〜 ＝ 〜へ行ったことがある
I have [already] finished my homework.|私はもう宿題を終えました。|yet,ever,still|already ＝ すでに（肯定文）
Has the bus left [yet]?|バスはもう出発しましたか。|already,ever,still|yet ＝ もう（疑問文）
I haven't cleaned my room [yet].|私はまだ部屋をそうじしていません。|already,ever,never|yet ＝ まだ（否定文）
She has just [arrived] at the station.|彼女はちょうど駅に着いたところです。|arrive,arriving,arrives|完了：just ＝ ちょうど
My father has [gone] to Osaka.|父は大阪へ行ってしまいました（今ここにいない）。|been,went,go|have gone to ＝ 行ってしまった
Have you finished lunch? — Yes, I [have].|昼食は食べ終わりましたか。—はい、食べ終わりました。|did,do,am|have で聞かれたら have で答える
She [hasn't] written the letter yet.|彼女はまだ手紙を書いていません。|didn't,isn't,doesn't|否定は have / has ＋ not
I have [lost] my key.|私はかぎをなくしてしまいました。|lose,losing,losed|lose ─ lost ─ lost
It has [rained] since this morning.|今朝からずっと雨が降っています。|rain,raining,rains|天気の it も現在完了にできる
I have wanted this bike [for] a long time.|私は長い間この自転車がほしかったのです。|since,in,at|for a long time ＝ 長い間`,
pprog:`I have [been] studying for three hours.|私は3時間ずっと勉強しています。|being,be,was|現在完了進行形：have been ＋ 〜ing
It has been [raining] since last night.|昨夜からずっと雨が降り続いています。|rained,rain,rains|動作の継続は have been 〜ing
How long have you been [waiting] here?|ここでどのくらい待っているのですか。|waited,wait,waits|How long ＋ 現在完了進行形
She [has] been playing the piano for an hour.|彼女は1時間ずっとピアノをひいています。|have,is,was|主語が3人称単数 → has been
We have been [talking] about the trip all morning.|私たちは午前中ずっと旅行について話しています。|talked,talk,talks|all morning ＝ 午前中ずっと
They have been working on the project [since] April.|彼らは4月からその計画に取り組んでいます。|for,from,during|since ＋ 起点
My little brother has been [crying] for ten minutes.|弟は10分間ずっと泣いています。|cried,cry,cries|〜ing を忘れない
[Have] you been reading that book since morning?|朝からずっとその本を読んでいるのですか。|Are,Did,Do|疑問文は Have を前に
I've been [learning] the guitar for two years.|私は2年間ギターを習っています。|learned,learn,learns|I've ＝ I have
How long has it [been] snowing?|どのくらい雪が降り続いていますか。|being,be,was|How long has it been 〜ing?`,
bunshi:`The boy [running] in the park is my brother.|公園で走っている男の子は私の弟です。|run,ran,runs|現在分詞（〜ing）＋ 語句が後ろから名詞を説明
Look at the girl [playing] the flute.|フルートをふいている女の子を見て。|played,play,plays|〜している（名詞）
Who is the man [talking] with Ms. Green?|グリーン先生と話している男性はだれですか。|talked,talk,talks|man を後ろから説明
I have a friend [living] in Canada.|私にはカナダに住んでいる友だちがいます。|lived,live,lives|〜している友だち
This is a car [made] in Japan.|これは日本で作られた車です。|making,make,makes|過去分詞 ＋ 語句：〜された（名詞）
I read a book [written] by Natsume Soseki.|私は夏目漱石によって書かれた本を読みました。|writing,wrote,writes|written by 〜 ＝ 〜によって書かれた
English is a language [spoken] all over the world.|英語は世界中で話されている言語です。|speaking,spoke,speaks|〜されている言語
The pictures [taken] by her are beautiful.|彼女がとった写真は美しい。|taking,took,takes|take ─ took ─ taken
Do you know that [sleeping] baby?|あの眠っている赤ちゃんを知っていますか。|slept,sleep,sleeps|1語の分詞は名詞の前に置く
There is a [broken] window in this room.|この部屋には割れた窓があります。|breaking,broke,breaks|1語の過去分詞も名詞の前
The language [used] in this country is French.|この国で使われている言語はフランス語です。|using,uses,use|〜されている
The cat [lying] on the sofa is Tama.|ソファーに寝そべっているねこはタマです。|lied,lay,lies|lie → lying（寝そべる）`,
kankei:`I have a friend [who] can speak French.|私にはフランス語を話せる友だちがいます。|which,what,whose|人 ＋ who ＋ 動詞（主格）
This is the bus [which] goes to the airport.|これは空港へ行くバスです。|who,where,what|もの ＋ which ＋ 動詞（主格）
The girl [who] is singing is my sister.|歌っている女の子は私の姉です。|which,whose,what|主語が長くなる形
I know a woman [who] works at the hospital.|私はその病院で働いている女性を知っています。|which,where,when|who のあとの動詞は先行詞に合わせる（works）
This is the cake [that] my mother made.|これは母が作ったケーキです。|who,what,where|もの ＋ that ＋ 主語 ＋ 動詞（目的格）
The book [which] I bought yesterday is interesting.|私が昨日買った本はおもしろい。|who,what,where|目的格の which
He is the teacher [that] everyone likes.|彼はみんなが好きな先生です。|which,what,whose|人にも that が使える
This is the best movie [that] I have ever seen.|これは今まで見た中で最高の映画です。|which,who,what|最上級のあとはふつう that
The man I met yesterday [was] kind.|昨日会った男性は親切でした。|were,did,is|目的格の関係代名詞は省略できる
I have a dog [which] has long ears.|私は耳の長い犬を飼っています。|who,whose,what|もの・動物 → which
Students [who] want to join the club should come here.|部に入りたい生徒はここへ来てください。|which,what,whose|先行詞が複数 → want
The pictures [that] he took were beautiful.|彼がとった写真は美しかった。|who,what,whose|目的格の that
Is this the key [you] were looking for?|これはあなたがさがしていたかぎですか。|your,yours,whose|関係代名詞の省略：名詞 ＋ 主語 ＋ 動詞
Kenji is a boy [who] is good at drawing.|ケンジは絵をかくのが得意な男の子です。|which,whose,what|人を説明する who`,
kansetsu:`I don't know [what] he wants.|私は彼が何をほしがっているのか知りません。|that,which is,does|間接疑問：疑問詞 ＋ 主語 ＋ 動詞
Do you know [where] she lives?|彼女がどこに住んでいるか知っていますか。|where does,that,when does|where ＋ 主語 ＋ 動詞（does は使わない）
Tell me [when] the concert starts.|コンサートがいつ始まるか教えてください。|when does,what,that|語順は「主語 ＋ 動詞」
I wonder [why] he was late.|彼はなぜ遅れたのだろう。|why was,because,that|I wonder 〜 ＝ 〜だろうか
Please tell me how [old] your brother is.|お兄さんが何歳か教えてください。|many,much,long|how old ＋ 主語 ＋ be動詞
I know who [broke] the window.|私はだれが窓を割ったか知っています。|did break,breaks,broken|who が主語のときはそのまま動詞
Can you tell me what time [it] is?|何時か教えてもらえますか。|is it,does it,it's is|what time it is の語順
I don't remember where I [put] my glasses.|めがねをどこに置いたか覚えていません。|did put,putting,puts|put ─ put ─ put
Do you know which bus [goes] to the zoo?|どのバスが動物園に行くか知っていますか。|does go,going,go|which bus が主語
I want to know [how] he solved the problem.|彼がどうやってその問題を解いたのか知りたい。|what,why does,that|how ＋ 主語 ＋ 動詞
Do you know whose bag [this] is?|これがだれのかばんか知っていますか。|is this,does this,it|whose bag ＋ 主語 ＋ 動詞
Could you tell me where the station [is]?|駅がどこか教えていただけますか。|does,is it,was it|最後に be動詞
I don't know if he [will] come.|彼が来るかどうかわかりません。|does,is,did|疑問詞がないときは if（〜かどうか）`,
genkei:`I want [you] to come to my party.|あなたに私のパーティーに来てほしいです。|your,yours,to you|want ＋ 人 ＋ to 〜 ＝ 人に〜してほしい
My mother told me [to] study harder.|母は私にもっと勉強するように言いました。|for,that,studying|tell ＋ 人 ＋ to 〜
I asked him [to] open the window.|私は彼に窓を開けてくれるようたのみました。|for,of,opening|ask ＋ 人 ＋ to 〜 ＝ 人に〜するようたのむ
Would you like me [to] help you?|お手伝いしましょうか。|for,helping,that|would like ＋ 人 ＋ to 〜
Let me [introduce] myself.|自己紹介させてください。|to introduce,introducing,introduced|let ＋ 人 ＋ 動詞の原形 ＝ 人に〜させる
My father helped me [do] my homework.|父は私が宿題をするのを手伝ってくれました。|did,doing,done|help ＋ 人 ＋ 動詞の原形
The movie made me [cry].|その映画は私を泣かせました。|to cry,crying,cried|make ＋ 人 ＋ 動詞の原形 ＝ 人に〜させる
It is important for us [to] save energy.|私たちにとってエネルギーを節約することは大切です。|for,that,saving|It is 〜 for 人 to …
This box is [too] heavy for me to carry.|この箱は重すぎて私には運べません。|so,very,enough|too 〜 to … ＝ 〜すぎて…できない
He was [so] tired that he went to bed early.|彼はとても疲れていたので早く寝ました。|too,very,such|so 〜 that … ＝ とても〜なので…
She is old [enough] to drive a car.|彼女は車を運転できる年齢です。|too,so,very|形容詞 ＋ enough to 〜 ＝ 〜できるほど…
I don't know [what] to say.|何と言えばいいかわかりません。|how,where,when|what to 〜 ＝ 何を〜すべきか
Please show me [how] to use this app.|このアプリの使い方を教えてください。|what,where,which|how to 〜`,
katei:`I wish I [were] a bird.|私が鳥だったらいいのに。|am,is,will be|I wish ＋ 過去形（be動詞はふつう were）
I wish I [could] speak English well.|英語をじょうずに話せたらいいのに。|can,will,am|現実とちがう願い → could
If I [were] you, I would accept the offer.|もし私があなたなら、その申し出を受けるでしょう。|am,is,will be|If I were 〜 ＝ もし私が〜なら
If I had a lot of money, I [would] travel around the world.|もしお金がたくさんあれば、世界中を旅するのに。|will,can,am|If ＋ 過去形, 主語 ＋ would ＋ 原形
If I [had] time, I could go with you.|もし時間があれば、いっしょに行けるのに。|have,has,will have|今の事実と反対 → 過去形
If it [were] sunny, we could play outside.|もし晴れていたら外で遊べるのに。|is,will be,be|仮定法では be動詞は were がふつう
I wish I [had] a sister.|姉がいたらいいのに。|have,has,will have|今の事実（姉はいない）と反対
What [would] you do if you were the principal?|もしあなたが校長先生だったら何をしますか。|will,do,can|疑問文でも would
If I knew her number, I [could] call her.|もし彼女の番号を知っていたら、電話できるのに。|can,will,am|could ＝ 〜できるだろうに
If it [rains] tomorrow, I will stay home.|明日雨が降ったら家にいます。|rained,would rain,were|起こりうること → 現在形（仮定法ではない）`
};
const EP3=t=>t.trim().split('\n').map(l=>{const[e,j,w,x]=l.split('|');const m=/\[([^\]]+)\]/.exec(e);return{e:e.replace(/[\[\]]/g,''),blank:e.replace(/\[[^\]]+\]/,'（　　）'),a:m[1],j,w:w.split(','),x}});
