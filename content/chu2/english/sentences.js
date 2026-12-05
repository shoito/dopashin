// 中2英語の文（オリジナル例文）。1行：英文（[ ] が答え）|日本語|誤答3つ|ポイント
const ES={
pprog:`I [was] watching TV at nine last night.|私は昨夜9時にテレビを見ていました。|were,am,did|主語が I → was ＋ 〜ing
They [were] playing soccer in the park then.|彼らはそのとき公園でサッカーをしていました。|was,are,did|主語が複数 → were ＋ 〜ing
My mother [was] cooking dinner when I came home.|私が帰宅したとき、母は夕食を作っていました。|were,is,cooked|過去のある時に進行中の動作
We were [studying] in the library at that time.|私たちはそのとき図書館で勉強していました。|study,studied,studies|was / were の後は 〜ing
[Were] you sleeping at ten?|あなたは10時に寝ていましたか。|Was,Did,Are|疑問文は was / were を主語の前に
What [were] you doing at that time?|あなたはそのとき何をしていましたか。|was,did,are|What ＋ 過去進行形の疑問文
Ken [wasn't] listening to the teacher.|ケンは先生の話を聞いていませんでした。|weren't,didn't,isn't|否定文は was / were の後に not
It [was] raining hard this morning.|今朝は雨が激しく降っていました。|were,is,did|天気の it ＋ was ＋ 〜ing
Were they swimming in the sea? — Yes, they [were].|彼らは海で泳いでいましたか。—はい、泳いでいました。|did,was,are|were で聞かれたら were で答える
She was [writing] a letter to her friend.|彼女は友だちに手紙を書いていました。|writeing,wrote,writting|write → writing（e を取って ing）
The children were [running] around the yard.|子どもたちは庭を走り回っていました。|runing,ran,runs|run → running（n を重ねる）
Who [was] singing in the music room?|音楽室でだれが歌っていましたか。|were,did,is|Who が主語 → 3人称単数あつかいで was`,
will:`I [will] visit my grandmother next Sunday.|私は次の日曜日に祖母を訪ねるつもりです。|am,did,was|未来：will ＋ 動詞の原形
It will [be] sunny tomorrow.|明日は晴れるでしょう。|is,are,being|will の後は原形 → be
She will [come] to the party.|彼女はパーティーに来るでしょう。|comes,came,coming|will の後は原形（s はつけない）
I [won't] go out today.|私は今日は外出しません。|don't,didn't,am not|will not の短縮形 won't
[Will] you help me with my homework?|宿題を手伝ってくれませんか。|Do,Are,Did|Will you 〜? ＝「〜してくれませんか」（依頼）
We are [going] to play tennis after school.|私たちは放課後テニスをするつもりです。|go,went,will|be going to ＋ 原形 ＝ 〜するつもりだ
He [is] going to study abroad next year.|彼は来年留学する予定です。|are,am,will|主語が he → is going to
[Are] you going to watch the game tonight?|今夜その試合を見るつもりですか。|Do,Will,Is|be going to の疑問文は be動詞を前に
They are going to [stay] in Okinawa for a week.|彼らは1週間沖縄に滞在する予定です。|stays,staying,stayed|going to の後は原形
I'm not going to [take] the bus.|私はバスに乗るつもりはありません。|taking,took,takes|否定は be動詞の後に not
What are you going to [do] this weekend?|今週末は何をするつもりですか。|doing,does,did|What ＋ be going to の疑問文
I think it will [snow] tonight.|今夜は雪が降ると思います。|snows,snowing,snowed|I think ＋ 未来の文
Will he be home at six? — No, he [won't].|彼は6時に家にいますか。—いいえ、いないでしょう。|doesn't,isn't,didn't|Will で聞かれたら will / won't で答える
How long will you [stay] here?|ここにどのくらい滞在しますか。|staying,stayed,stays|疑問詞 ＋ will ＋ 主語 ＋ 原形`,
modal:`You [must] finish your homework today.|あなたは今日宿題を終えなければなりません。|can,may,will|must ＝ 〜しなければならない
You [must not] run in the hallway.|ろうかを走ってはいけません。|don't have to,mustn't to,not must|must not ＝ 〜してはいけない（禁止）
I [have to] get up early tomorrow.|私は明日早く起きなければなりません。|must to,has to,have|have to ＝ must とほぼ同じ意味
She [has to] practice the piano every day.|彼女は毎日ピアノを練習しなければなりません。|have to,must to,had|主語が3人称単数 → has to
You [don't have to] wear a uniform today.|今日は制服を着る必要はありません。|must not,mustn't,not have to|don't have to ＝ 〜する必要はない
He [doesn't have to] come here.|彼はここに来る必要はありません。|don't have to,mustn't,isn't have to|3人称単数 → doesn't have to
We [had to] wait for an hour yesterday.|私たちは昨日1時間待たなければなりませんでした。|must,have to,has to|must に過去形はない → had to
[Do] I have to bring lunch?|お弁当を持ってくる必要がありますか。|Must,Am,Does|have to の疑問文は Do / Does で始める
You [should] see a doctor.|あなたは医者にみてもらうべきです。|must not,may,shall|should ＝ 〜したほうがよい・〜すべきだ
[May] I use your pen?|あなたのペンを使ってもいいですか。|Must,Will,Shall|May I 〜? ＝ 〜してもいいですか（ていねい）
It [may] rain this afternoon.|今日の午後は雨が降るかもしれません。|must,should,will be|may ＝ 〜かもしれない
[Shall] I open the window?|窓を開けましょうか。|May,Will,Must|Shall I 〜? ＝（私が）〜しましょうか
[Shall] we go shopping?|買い物に行きましょうか。|Will,May,Must|Shall we 〜? ＝ いっしょに〜しましょうか
[Could] you tell me the way to the station?|駅への道を教えていただけますか。|May,Shall,Must|Could you 〜? ＝ ていねいな依頼
[Would] you like some tea?|お茶はいかがですか。|Will,Do,Shall|Would you like 〜? ＝ 〜はいかがですか
I would [like] to go to Canada.|私はカナダに行きたいです。|want,likes,liking|would like to ＝ want to のていねいな言い方
You don't have to [worry] about it.|そのことを心配する必要はありません。|worried,worrying,worries|have to の後は原形
Students [must] not use phones in class.|生徒は授業中に携帯電話を使ってはいけません。|don't,have,should to|must not ＋ 原形`,
conj:`[When] I was a child, I lived in Osaka.|子どものころ、私は大阪に住んでいました。|If,Because,That|when ＝ 〜するとき
I was reading a book [when] my father came home.|父が帰宅したとき、私は本を読んでいました。|if,because,but|文の後半に when を置くこともできる
[If] it is sunny tomorrow, let's go fishing.|明日晴れたら、つりに行きましょう。|When,Because,That|if ＝ もし〜ならば
If it [rains] tomorrow, I will stay home.|明日雨が降ったら、家にいます。|will rain,rained,raining|if や when の中は未来のことでも現在形
I stayed home [because] I had a cold.|かぜをひいていたので家にいました。|if,when,but|because ＝ 〜なので（理由）
Why were you late? — [Because] I missed the bus.|なぜ遅れたのですか。—バスに乗り遅れたからです。|So,If,When|Why の答えは Because 〜
I think [that] English is interesting.|私は英語はおもしろいと思います。|when,if,because|think that 〜 ＝ 〜と思う（that は省略できる）
I know [that] she likes music.|私は彼女が音楽好きだと知っています。|if,because,when|know that 〜 ＝ 〜ということを知っている
I hope [that] you will like it.|気に入ってもらえるといいなと思います。|if,because,but|hope that 〜 ＝ 〜だといいと思う
I was tired, [so] I went to bed early.|疲れていたので早く寝ました。|because,if,when|so ＝ だから（結果）
I like dogs, [but] my sister likes cats.|私は犬が好きですが、妹はねこが好きです。|so,because,that|but ＝ しかし
Study hard, [and] you will pass the test.|一生けんめい勉強しなさい、そうすればテストに合格します。|or,but,because|命令文, and 〜 ＝ そうすれば
Hurry up, [or] you will be late.|急ぎなさい、さもないと遅れますよ。|and,so,but|命令文, or 〜 ＝ さもないと
I'm sure [that] he will win.|きっと彼は勝つと思います。|if,because,when|I'm sure that 〜 ＝ きっと〜だ
I'm glad [that] you came.|あなたが来てくれてうれしいです。|if,when,because|be glad that 〜 ＝ 〜してうれしい
Call me [if] you need help.|助けが必要なら電話してください。|because,that,but|if は文の後半にも置ける`,
there:`There [is] a cat under the table.|テーブルの下にねこが1ぴきいます。|are,am,be|There is ＋ 単数（1つのもの）
There [are] three parks in my town.|私の町には公園が3つあります。|is,am,be|There are ＋ 複数
There [was] a big tree here ten years ago.|10年前ここに大きな木がありました。|were,is,are|過去 ＋ 単数 → There was
There [were] many people at the station.|駅にはたくさんの人がいました。|was,are,is|過去 ＋ 複数 → There were
[Is] there a hospital near here?|この近くに病院はありますか。|Are,Does,Do|疑問文は is / are を there の前に
Are there any stores around here? — Yes, there [are].|このあたりにお店はありますか。—はい、あります。|is,do,were|答えも there を使う
There [isn't] any milk in the bottle.|びんの中に牛乳がありません。|aren't,don't,doesn't|milk は数えられない → is
How many students [are] there in your class?|あなたのクラスには何人の生徒がいますか。|is,do,does|How many ＋ 複数名詞 ＋ are there 〜?
There is [some] water in the glass.|コップに水が少し入っています。|many,a,an|数えられない名詞には some
There are [a lot of] books in the library.|図書館にはたくさんの本があります。|much,a,an|a lot of ＝ たくさんの（数えられる・数えられないどちらも）`,
svoo:`My father gave [me] a watch.|父は私にうで時計をくれました。|my,I,mine|give ＋ 人 ＋ 物（人には「〜に」の形 me）
Can you show [me] your notebook?|ノートを見せてくれますか。|my,I,to me|show ＋ 人 ＋ 物
I'll send this letter [to] my aunt.|この手紙をおばに送ります。|for,at,of|send ＋ 物 ＋ to ＋ 人
She made a cake [for] me.|彼女は私にケーキを作ってくれました。|to,at,with|make ＋ 物 ＋ for ＋ 人
Mr. Sato teaches [us] English.|佐藤先生は私たちに英語を教えています。|our,we,ours|teach ＋ 人 ＋ 物
He bought a book [for] his son.|彼は息子に本を買ってあげました。|to,on,of|buy ＋ 物 ＋ for ＋ 人
Please tell [me] the story.|その話を私にしてください。|to me,my,I|tell ＋ 人 ＋ 物
We call [him] Taku.|私たちは彼をタクと呼びます。|his,he,to him|call ＋ A ＋ B ＝ A を B と呼ぶ
The news made [us] sad.|その知らせは私たちを悲しくさせました。|our,we,to us|make ＋ A ＋ 形容詞 ＝ A を〜にする
What do you call this flower [in] English?|この花を英語で何と呼びますか。|on,by,at|call A B の B を what でたずねる
My friends call me [Yuki].|友だちは私をユキと呼びます。|to Yuki,Yuki's,for Yuki|call ＋ 人 ＋ 呼び名
This song always makes me [happy].|この歌はいつも私を幸せな気持ちにします。|happily,happiness,to happy|make ＋ 人 ＋ 形容詞
You look [tired].|あなたは疲れているように見えます。|tiredly,to tired,tire|look ＋ 形容詞 ＝ 〜に見える
That [sounds] good.|それはよさそうですね。|hears,listens,looks|sound ＋ 形容詞 ＝ 〜に聞こえる・〜そうだ
She became [a doctor].|彼女は医者になりました。|to a doctor,doctor's,for a doctor|become ＋ 名詞・形容詞 ＝ 〜になる`,
toinf:`I want [to] be a teacher.|私は先生になりたいです。|for,be,of|want to ＋ 原形 ＝ 〜したい（名詞的用法）
I like to [read] books.|私は本を読むのが好きです。|reading,reads,read to|to の後は原形
My dream is to [travel] around the world.|私の夢は世界中を旅することです。|traveling to,travels,traveled|to ＋ 原形 ＝ 〜すること（名詞的用法）
It started [to] rain.|雨が降り始めました。|for,in,on|start to 〜 ＝ 〜し始める
She tried to [open] the door.|彼女はドアを開けようとしました。|opening,opened,opens|try to 〜 ＝ 〜しようとする
I went to the park [to] play tennis.|私はテニスをするために公園に行きました。|for,at,and|to ＋ 原形 ＝ 〜するために（副詞的用法）
He got up early to [catch] the first train.|彼は始発電車に乗るために早く起きました。|catching,caught,catches|目的を表す to
I'm happy [to] see you.|あなたに会えてうれしいです。|for,at,with|感情 ＋ to 〜 ＝ 〜して（副詞的用法）
I was surprised to [hear] the news.|私はその知らせを聞いておどろきました。|hearing,heard,hears|感情の原因を表す to
Why did you go to the library? — [To] borrow some books.|なぜ図書館に行ったのですか。—本を借りるためです。|For,Because,So|Why の答えに To 〜 も使える
I have a lot of homework [to] do.|私にはするべき宿題がたくさんあります。|for,doing,did|名詞 ＋ to 〜 ＝ 〜するべき・〜するための（形容詞的用法）
Do you have anything [to] drink?|何か飲み物を持っていますか。|for,of,drinking|anything to drink ＝ 何か飲むもの
I want something cold to [eat].|何か冷たい食べ物がほしいです。|eating,ate,eats|something ＋ 形容詞 ＋ to 〜
Kyoto has many places to [visit].|京都には訪れる場所がたくさんあります。|visiting,visited,visits|places to visit ＝ 訪れるべき場所
It's time to [go] to bed.|もう寝る時間ですよ。|going,went,goes|time to 〜 ＝ 〜する時間
I don't know how [to] use this machine.|私はこの機械の使い方がわかりません。|for,of,can|how to 〜 ＝ 〜のしかた
Please tell me [what] to buy.|何を買えばいいか教えてください。|how,where,when|what to 〜 ＝ 何を〜すればよいか
I don't know [where] to go.|どこへ行けばいいかわかりません。|what,how,who|where to 〜 ＝ どこへ〜すればよいか
It is important [to] help each other.|おたがいに助け合うことは大切です。|for,that,of|It is 〜 to … ＝ …することは〜だ
It is easy [for] me to swim.|私にとって泳ぐのは簡単です。|to,of,with|It is 〜 for 人 to … ＝ 人にとって…することは〜だ
I want you [to] help me.|あなたに手伝ってもらいたいです。|for,can,will|want ＋ 人 ＋ to 〜 ＝ 人に〜してほしい
My mother told me [to] clean my room.|母は私に部屋をそうじするように言いました。|for,that,cleaning|tell ＋ 人 ＋ to 〜 ＝ 人に〜するように言う`,
ger:`I enjoyed [swimming] in the sea.|私は海で泳ぐのを楽しみました。|to swim,swim,swam|enjoy の後は 〜ing（to 〜 は使えない）
He finished [doing] his homework.|彼は宿題をし終えました。|to do,do,did|finish の後は 〜ing
Stop [talking], please.|話すのをやめてください。|to talk,talk,talked|stop 〜ing ＝ 〜するのをやめる
[Playing] soccer is a lot of fun.|サッカーをすることはとても楽しいです。|Play,Played,Plays|動名詞は主語にもなる（〜すること）
My hobby is [taking] pictures.|私の趣味は写真をとることです。|take,took,takes|be ＋ 〜ing（動名詞）＝〜することです
Thank you for [helping] me.|手伝ってくれてありがとう。|help,to help,helped|前置詞の後は 〜ing
I'm good at [cooking].|私は料理が得意です。|cook,to cook,cooked|be good at 〜ing ＝ 〜するのが得意だ
How about [going] to the movies?|映画に行くのはどうですか。|go,to go,went|How about 〜ing? ＝ 〜するのはどうですか
I'm looking forward to [seeing] you.|あなたに会えるのを楽しみにしています。|see,saw,seen|look forward to 〜ing
I want [to] play the guitar.|ギターをひきたいです。|playing,for,of|want の後は to 〜（〜ing は使えない）
We decided [to] go camping.|私たちはキャンプに行くことに決めました。|going,for,in|decide の後は to 〜
I hope [to] see you again.|またお会いしたいです。|seeing,for,of|hope の後は to 〜
She practices [speaking] English every day.|彼女は毎日英語を話す練習をしています。|to speak,speak,spoke|practice の後は 〜ing
He likes [running] in the morning.|彼は朝走るのが好きです。|run,ran,runs|like は 〜ing も to 〜 も OK
It began [raining] at noon.|正午に雨が降り始めました。|rain,rained,rains|begin・start は 〜ing も to 〜 も OK
Ken is interested in [learning] Chinese.|ケンは中国語を学ぶことに興味があります。|learn,to learn,learned|前置詞 in の後は 〜ing`,
comp:`Ken is [taller] than his father.|ケンは父親より背が高いです。|tall,tallest,more tall|比較級 ＋ than ＝ 〜よりも…
This box is [bigger] than that one.|この箱はあの箱より大きいです。|biger,big,biggest|big → bigger（g を重ねる）
Today is [hotter] than yesterday.|今日は昨日より暑いです。|hoter,more hot,hottest|hot → hotter
Mt. Fuji is the [highest] mountain in Japan.|富士山は日本でいちばん高い山です。|higher,high,most high|the ＋ 最上級 ＋ in 〜
She is the [youngest] of the five.|彼女は5人の中でいちばん年下です。|younger,young,most young|of ＋ 複数のもの・数
This question is [easier] than that one.|この問題はあの問題よりやさしいです。|easyer,more easy,easiest|easy → easier（y を i に）
This book is [more] interesting than that one.|この本はあの本よりおもしろいです。|much,very,most|長い語は more ＋ 原級
Soccer is the [most] popular sport in my class.|サッカーは私のクラスでいちばん人気のあるスポーツです。|more,much,best|長い語の最上級は the most
I can run [faster] than my brother.|私は兄より速く走ることができます。|fast,fastest,more fast|副詞も比較級になる
My bag is [better] than yours.|私のかばんはあなたのよりよいです。|gooder,best,more good|good → better → best
He is the [best] player on our team.|彼は私たちのチームでいちばんよい選手です。|better,most good,goodest|good の最上級 best
I like summer [better] than winter.|私は冬より夏が好きです。|more good,best,well|like A better than B ＝ B より A が好き
I like math the [best] of all subjects.|私は全教科の中で数学がいちばん好きです。|better,most,good|like 〜 the best ＝ 〜がいちばん好き
Tom is as [tall] as Ken.|トムはケンと同じくらいの背の高さです。|taller,tallest,more tall|as ＋ 原級 ＋ as ＝ 〜と同じくらい…
This bike is not as [new] as that one.|この自転車はあの自転車ほど新しくありません。|newer,newest,more new|not as 〜 as … ＝ …ほど〜でない
[Which] is longer, the Shinano River or the Tone River?|信濃川と利根川では、どちらが長いですか。|Who,What,Where|Which is 〜er, A or B?
[Who] runs the fastest in your class?|あなたのクラスでだれがいちばん速く走りますか。|Which,What,How|人をたずねるときは Who
This is [one] of the oldest temples in Japan.|これは日本で最も古い寺の1つです。|some,any,once|one of the 〜est ＋ 複数名詞
My room is [larger] than my sister's.|私の部屋は姉の部屋より広いです。|more large,largeer,largest|large → larger（r だけつける）
Health is [more] important than money.|健康はお金より大切です。|much,most,very|important → more important`,
passive:`English is [spoken] in many countries.|英語は多くの国で話されています。|speak,spoke,speaking|受け身：be動詞 ＋ 過去分詞
This room is [cleaned] every day.|この部屋は毎日そうじされます。|clean,cleaning,cleans|規則動詞の過去分詞は 〜ed
The temple [was] built about 500 years ago.|その寺は約500年前に建てられました。|were,is,did|過去の受け身 → was / were ＋ 過去分詞
These pictures were [taken] by my father.|これらの写真は父によってとられました。|took,take,taking|take → took → taken
The book is [read] by many young people.|その本は多くの若者に読まれています。|reading,reads,readed|read → read → read（発音は「レッド」）
This song is loved [by] everyone.|この歌はみんなに愛されています。|from,with,of|by 〜 ＝ 〜によって
Soccer [is] played all over the world.|サッカーは世界中で行われています。|are,does,was|主語が単数 → is ＋ 過去分詞
These cars [are] made in Japan.|これらの車は日本で作られています。|is,do,were|主語が複数 → are
The letter was [written] in English.|その手紙は英語で書かれていました。|wrote,writing,writed|write → wrote → written
[Is] this computer used by your brother?|このコンピューターはお兄さんが使っているのですか。|Does,Do,Was it|受け身の疑問文は be動詞を前に
The window [wasn't] broken by Ken.|その窓はケンによって割られたのではありません。|didn't,weren't,isn't|受け身の否定は be動詞 ＋ not
His name is known [to] everyone in the town.|彼の名前は町のみんなに知られています。|by,from,with|be known to 〜 ＝ 〜に知られている
The mountain is covered [with] snow.|その山は雪でおおわれています。|by,of,from|be covered with 〜 ＝ 〜でおおわれている
I was [surprised] at the news.|私はその知らせにおどろきました。|surprise,surprising,surprises|be surprised at 〜 ＝ 〜におどろく
The festival is [held] every August.|その祭りは毎年8月に開かれます。|hold,holded,holding|hold → held → held
When was this bridge [built]?|この橋はいつ建てられたのですか。|build,builded,building|疑問詞 ＋ was ＋ 主語 ＋ 過去分詞`
};
const EPARSE=t=>t.trim().split('\n').map(l=>{const[e,j,w,x]=l.split('|');const m=/\[([^\]]+)\]/.exec(e);return{e:e.replace(/[\[\]]/g,''),blank:e.replace(/\[[^\]]+\]/,'（　　）'),a:m[1],j,w:w.split(','),x}});
