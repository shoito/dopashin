# ドパシンの学習のしくみと科学的根拠

ドパシンは「楽しいから続く」と「続けた時間がちゃんと記憶に残る」の両方をねらっています。
このページでは、ドパシンが使っている学習法をカードで紹介し、そのあとで各しくみがどの研究にもとづいているかを対応表にまとめています。

> 正直な前提：どの方法も「これだけで成績が何倍」という魔法ではありません。
> 下の研究で効果が大きいのは **想起練習（自分で思い出す）** と **間隔をあけた復習** の2つで、
> ドパシンはこの2つを毎日の中心にすえ、ほかの方法を重ねています。
> PCの操作のように、答えを知っているだけでは足りないものは、本物の道具で実際にやってみる形にしています。

## ひと目でわかる学習法

<!-- カードは scripts/doc-cards.mjs で作る（文言を直したら node scripts/doc-cards.mjs） -->

ドパシンが使っている学習法を17枚のカードにしました。「効果大」の2つ（想起練習・間隔反復）が毎日の中心で、ほかの15はそれを支えるしかけです。研究との細かい対応は下の[対応表](#対応表)、効果の大きさや注意点は[限界と注意](#限界と注意)にあります。

**記憶に残す**

<p>
<img src="img/methods/recall.svg" width="600" alt="想起練習（テスト効果）：見直すより、自分で思い出すほうが残る。ドパシンでは、どの教科も「問題に答える」形で練習する"><br>
<img src="img/methods/spaced.svg" width="600" alt="間隔反復（分散学習）：忘れかけた頃にもう一度思い出す。ドパシンでは、今日のクエストがちょうどいい日に出し直す"><br>
<img src="img/methods/relearn.svg" width="600" alt="成功するまで再学習：正解できるまで解き直し、日を変えてくり返す。ドパシンでは、まちがえた問題は少しあとでもう一度、翌日以降も"><br>
<img src="img/methods/interleave.svg" width="600" alt="インターリーブ（交互練習）：単元をまぜて解くと、解き方を選ぶ力がつく。ドパシンでは、今日のクエストはいろいろな単元をまぜて出す"><br>
<img src="img/methods/produce.svg" width="600" alt="書く・声に出す（再生・産出効果）：選ぶより書くほうが、声に出すほうが覚える。ドパシンでは、覚えてきたら選択肢を消して入力。英語は話して練習">
</p>

**間違いから学ぶ**

<p>
<img src="img/methods/feedback.svg" width="600" alt="すぐに正す（即時フィードバック）：まちがいはその場で正しい答えにおきかえる。ドパシンでは、正解 → 動く図 → ひとことの順ですぐ解説"><br>
<img src="img/methods/errex.svg" width="600" alt="まちがい例から学ぶ：まちがった答えのどこが違うかを見つける。ドパシンでは、誤答に「罠」の名前、ハマりポイントの見破り"><br>
<img src="img/methods/hyper.svg" width="600" alt="自信ありのミス（ハイパーコレクション）：自信があったのに外すと、正解が強く記憶に残る。ドパシンでは、答える前に「自信は？」、自信ありのミスは翌日も">
</p>

**わかるようにする**

<p>
<img src="img/methods/dual.svg" width="600" alt="ことばと図（二重符号化）：説明と図をいっしょに見るとわかりやすい。ドパシンでは、図解、コマ送りの解説、ショート"><br>
<img src="img/methods/fading.svg" width="600" alt="お手本から自力へ（例題効果）：はじめはお手本、慣れたら手助けを少しずつ減らす。ドパシンでは、30秒レッスン、苦手教科モードのヒント"><br>
<img src="img/methods/mastery.svg" width="600" alt="土台から固める（完全習得学習）：前の内容がわかってから次へ進む。ドパシンでは、つまずき診断と自動さかのぼり"><br>
<img src="img/methods/doing.svg" width="600" alt="実際にやってみる：読む・見るだけより、自分でやるほうが身につく。ドパシンでは、「パソコンのきほん」で、本物のPCを動かすミッション">
</p>

**続ける・やる気**

<p>
<img src="img/methods/difficulty.svg" width="600" alt="ちょうどいい難しさ（望ましい困難）：少し手ごたえがあるほうが記憶に残る。ドパシンでは、正答率が8割前後になるよう問題を自動で調整"><br>
<img src="img/methods/utility.svg" width="600" alt="何に使えるか（有用性の気づき）：生活とのつながりに気づくとやる気が続く。ドパシンでは、「どこで使う？」と「きみなら何に使えそう？」"><br>
<img src="img/methods/plan.svg" width="600" alt="いつやるか決める（実行意図）：「いつ・どこで」を先に決めると実行しやすい。ドパシンでは、「いつやる？」の約束"><br>
<img src="img/methods/growth.svg" width="600" alt="のびると知る（グロースマインドセット）：能力は練習でのびる、と知ると挑戦しやすい。ドパシンでは、まちがえたときの声かけ、過程をほめる"><br>
<img src="img/methods/game.svg" width="600" alt="ゲームのしかけ（ゲーミフィケーション）：点数・レベル・ごほうびで続けやすくなる。ドパシンでは、XP・コンボ・ボス戦・相棒・今日のミッション">
</p>

## 対応表

### 記憶に残す

| ドパシンのしくみ | 学習法 | 主な根拠 |
|---|---|---|
| 毎日のクエスト・レッスン・ショート・島は、どれも「問題に答える」形式 | 想起練習（テスト効果） | Dunlosky ら（2013）が10の学習法を比べ、「練習テスト」と「分散学習」の2つだけを最も有用（high utility）と評価 |
| 今日のクエスト（忘れかけた日に出し直す。復習がたまったら新しい問題を止める） | 間隔反復（分散学習） | 同上。Cepeda ら（2006）のメタ分析 |
| 間違えた問題は同じセッションの少しあとで解き直し、翌日以降もくり返す | 成功するまでの再学習（successive relearning） | Rawson & Dunlosky（2011, 2022） |
| 今日のクエストは単元をまぜて出す | インターリーブ（交互練習） | Rohrer ら（2020）：中1数学の54クラスのランダム化比較試験で、1か月後の抜き打ちテストが 61% 対 38%（d = 0.83） |
| 覚えてきたら選択肢を消して自分で入力・記述させる | 再認より再生（短答式の練習） | Kang, McDermott & Roediger（2007）、Butler & Roediger（2007） |
| ラスト1文（中1英語）：まぎらわしいカードの中からえらんで、英文を1つ作る | 選ぶだけでなく、自分で文を組み立てる | 上の「再認より再生」を、文字入力なしでできる形にしたもの。この形そのものの研究は確かめていない（[限界と注意](#限界と注意)） |
| 英語は声に出してまねする・話す（スピーキング） | 声に出すと覚えやすい（産出効果） | MacLeod ら（2010） |

### 間違いから学ぶ

| ドパシンのしくみ | 学習法 | 主な根拠 |
|---|---|---|
| 間違えたらすぐ正解 → 動く図 → ことばの順で解説 | 即時の訂正フィードバック、言葉と図の二重符号化 | Butler & Roediger（2008）、Mayer（2009） |
| 誤答に「罠」の名前をつけ、よくかかる罠を記録 | 誤りからの学習・メタ認知 | Metcalfe（2017） |
| ハマりポイント：はじめてのスキルで「ハマり注意」、罠にかかったら説明、図鑑で「見破りチャレンジ」（まちがった答案のどこが違うかを見つける） | 誤答例から学ぶ（正しい例と比べる・誤りを見つけて直す） | Große & Renkl（2007）、Durkin & Rittle-Johnson（2012）、Adams ら（2014） |
| 答える前にときどき「自信は？」。自信ありで間違えた問題は翌日もう一度 | ハイパーコレクション効果、キャリブレーション | Butterfield & Metcalfe（2001） |

### わかるようにする

| ドパシンのしくみ | 学習法 | 主な根拠 |
|---|---|---|
| 30秒レッスン（要点3つ＋図＋例題）。新しいスキルの最初と、2回続けて間違えたときに出す | 例題（解き方の手本）から学ぶ・初心者には説明を先に | Sweller & Cooper（1985）、Atkinson ら（2000） |
| 例題の解き方は「まず考えてから」タップで表示 | 自分で答えを作ろうとしてから正解を見る | Kornell, Hays & Bjork（2009） |
| ショート（30〜60秒の縦型アニメーション＋字幕・読み上げ、最後に本物の1問、1日5本まで） | 短い動画＋埋めこみの小テスト | Guo ら（2014）、Szpunar ら（2013）、Mayer（2009） |
| 数直線・座標・天びん・年表などの図解、コマ送りの解説 | 言葉と図の二重符号化 | Mayer（2009） |
| つまずき診断・土台ワールド・自動さかのぼり | 前提知識を先に固める（完全習得学習） | Bloom（1968）、Kulik ら（1990）、Dochy ら（1999） |
| 苦手教科モード：お手本 → とちゅうまでのヒント → 自力 | 例題効果とフェーディング、熟達化の逆転効果 | Renkl & Atkinson（2003）、Kalyuga ら（2003） |
| PCミッション：ZIPの展開や名前の変更を本物のPCでやり、できたものをその場で判定する | 読む・見るより、実際にやって、すぐ結果を知る | Koedinger ら（2015）：オンライン講座の受講者の記録では、「やる」活動と学習の結びつきが、「読む」「見る」活動の6倍をこえると推定された。ただし相関の分析（[限界と注意](#限界と注意)） |
| PCミッションの★は日をあけてできたときだけふえ、2回目からは手順をたたむ | 間隔をあけた再学習、手助けを減らす | Rawson & Dunlosky（2011, 2022）、Renkl & Atkinson（2003） |

### 続ける・やる気

| ドパシンのしくみ | 学習法 | 主な根拠 |
|---|---|---|
| 難しさの自動調整（正答率8割前後を保つ） | 望ましい困難、最適な正答率 | Bjork & Bjork（2011）、Wilson ら（2019）、Rosenshine（2012） |
| 「どこで使う？」と「きみなら何に使えそう？」 | 有用性の気づき（utility value） | Hulleman & Harackiewicz（2009）、Canning & Harackiewicz（2015） |
| 「いつやる？」の約束 | 実行意図 | Gollwitzer & Sheeran（2006） |
| 不正解のときの声かけ、過程をほめる | グロースマインドセット | Yeager ら（2019）、Sisk ら（2018） |
| 「この教科ってどんな教科？」（教科の性格と注意点） | 教科に合った勉強のしかたを知る | 下の「しくみの詳細」を参照 |
| 学び方のひみつ（忘却曲線・分散学習・想起練習・自己効力感・グロースマインドセット） | 学び方そのものを知る | Murre & Dros（2015）、Bandura（1997）ほか上記 |
| XP・コンボ・ボス戦・図鑑・相棒・今日のミッション | ゲーミフィケーション | Sailer & Homner（2020） |
| オモイダス島：今日のクエストを終えたあと、1日1回だけ、まちがえた問題と苦手な問題の10問を3Dの島でもう一度思い出す | 復習を学習ゲームでする。1日1回にして、日を分ける | Rawson & Dunlosky（2022）が紹介する研究では、正解した回数が同じでも、3回の学習に分けたほうが1週間後の成績がよかった（68% 対 26%）。学習ゲームは Clark ら（2016）のメタ分析で、ゲームを使わない学習とくらべて g = 0.33、1回きりより何回も遊ぶほうが効果が大きい |
| 島の問題は、4つの答えを、問題を読むあいだ（1.5〜3秒）ふせてから見せる | 選ぶ前に、自分で思い出す | van den Broek ら（2023）：単語の問題で、4つの実験のうち3つで、ふつうの選択式より数日後のテストの点が高かった |
| 島の「ほこら」：数直線の湖（向きと後ろ歩きで −(−5) を確かめる）、座標の遺跡（(x, y) の場所まで走る） | 学ぶ内容を遊びの動きそのものに組みこむ、体を動かして数直線をつかむ | Habgood & Ainsworth（2011）、Anton & Abrahamson（2025、中1の年齢の15人の予備研究）。反対の結果もある（[限界と注意](#限界と注意)） |
| 1日15問（5問×3ラウンドに区切る）、島は1日1回、25分で休憩のすすめ | やりすぎない・毎日少しずつ | 分散学習の考え方（一度に詰めこむより、日を分けたほうが残る） |

## しくみの詳細

### 記憶カードと間隔反復
- 問題集の1問、計算問題の1スキルが、それぞれ1枚の「記憶カード」です。
- カードには「箱」（0〜8）があり、正解するたびに1つ進みます。次に出すのは 1・2・4・7・14・30・60・120 日後です。
- すばやく正解した（よく覚えている）ときは2つ進みます。間違えたら箱1に戻り、翌日にまた出ます。
- **同じ日に何度正解しても、箱が進むのは1回だけ**です。日をあけて思い出せたときだけ記憶が強くなる、という研究に合わせています。
- ★（0〜5）は箱の平均で、「どれくらい先まで覚えていられそうか」の目安です。
- 記録画面の「定着率」は、復習の日が来た問題をどれだけ覚えていたかの割合です。

### 今日のクエスト（1日15問）
1. 直している土台（つまずき診断・さかのぼりで見つかった、前の学年や前の章のスキル）を少し
2. 期限が来た復習カード（古いもの・弱いもの優先。定期テストの範囲を設定していれば範囲を先に）
3. まだ解いていないカード（単元から順番に少しずつ。中1〜中3は「学校でどこまで習った？」で選んだワールドまでから出す）。復習がたまっている日は出さない
4. 足りなければ、弱いカードで補う
5. 最後の1問は、カードで英文を作る「ラスト1文」（中1英語だけ）

これをシャッフルして、同じスキルが続かないように並べます（インターリーブ）。
15問は5問ずつの「ラウンド」に区切り、ラウンドごとに小さな演出と +10XP を出します。ゴールを近くに置いて、集中が切れる前に1区切りがつくようにするためです。

**復習がたまったら、新しい問題を止めます**。期限が来ている復習が1日分（15問）以上あり、最近7日の正答率が85%未満の日は、15問すべてを復習に使います（定期テストの範囲を設定しているときは、範囲内の復習だけを数えます）。たまったまま新しい問題を足し続けると、忘れかけた日に出し直せなくなり、間隔反復になりません。苦手な子ほどまちがいが多く、復習がたまりやすいので、いちばん助けたい子に効かなくなってしまいます。
止めないのは2つの場合です。正答率が85%以上なら、自分で追いつけます。定期テストの1週間前からは、見たことのない問題を範囲に残さないことを優先します。

「学校でどこまで習った？」は、最初の10問を解いたあとにホームで1回だけ聞き、設定からいつでも変えられます。まだ習っていない単元がいきなり出ると、例題も前提もないまま解くことになり、苦手な教科ほど自信をなくしやすいからです（前提を固めてから進む完全習得学習の考え方）。復習のカードは選んだ範囲に関係なく出ます。

結果画面の点数は「1回目で正解した数 / 問題数」です。解き直しの回数を分母に入れると、解き直しをがんばるほど点数が悪く見えてしまうためです。

### オモイダス島（3Dの冒険）
今日のクエストを終えた教科で、1日1回だけ行ける3Dアクションの島です。主役は2Dの今日のクエストで、島はそのあとの復習の場所です。XP・ミッション・罠の記録のつけ方は、2Dと同じしくみを使います。

**遊びが学習を追いこさないための決まり**
- **クエストが先、島は1日1回**：島だけで1日の学習をすませることも、同じ日に何度もくり返すこともできません。同じ日に3回思い出すより、3回の学習に分けて1回ずつ思い出すほうが、1週間後にずっと残っていた（26% 対 68%）という研究があるからです（Rawson & Dunlosky, 2022）。途中でやめた冒険は、その日のうちは続きから遊べます。
- **早押しではひらかない**：島へ行きたくて、問題を読まずにクエストを終わらせてしまうのを防ぐため、2.5秒以内の不正解が4問に1問をこえたら、島への道はひらきません。「おかわり」の10問をじっくり解くとひらきます。ゆっくり考えてまちがえた問題は、いくつあってもかまいません。
- **出すのは10問**：①今日まちがえた問題（5問まで） ②復習の日が来ているのに、今日の15問に入らなかった問題 ③前にまちがえたことのある問題、の順に選びます。同じ日のくり返しばかりにならないように、前の日までに習った問題をまぜています。見たことのない問題は出しません（30秒レッスンなどの説明を、島では見せないため）。自分で入力する段階（箱2から）の復習は、なるべく2Dのクエストに残します。
- **次に出す日を、早まってのばさない**：復習の日より前に島で思い出せた問題は、次に出す日を変えません。日をあけて思い出せたときだけ箱を進めるためです。まちがえたときは、2Dと同じく箱1（翌日）にもどします。
- **歩く時間に上限**：島の昼は、答えた数でも、歩いた時間でもすぎていきます。歩きまわれるのは昼に3分（はじめての日は5分）まで。日がくれると、のこりの問題はボス戦でまとめて出すので、問題の数はへりません。敵のいる場所も、まわる道のりが短くなる組を毎日選んでいます。
- **島は、次の日に続きが見たくなる順番で**：クリアするたびに次のステージの島へ進み、6つ終わると、地形と景色の組み合わせが毎回変わる「まぼろしの島」になります。同じ地図のくり返しであきるのを防ぎ、翌日のクエストにもどるきっかけにするためです。ボスの見た目と攻撃、敵の子のかぶり物と動きも、島ごとに変わります。それでも問題の選び方・問題の数・歩く時間の上限は、どの島でも同じです。2番目からの順番は教科ごとにずらし、同じ日に何教科か学んでも別の島になるようにしています。地図が変わると成績が上がる、という研究にもとづくものではありません。
- **XPは解いた分だけ**：コインやかくし星を集めても、XP（学習の量の目安）は増えません。

**学び方**
- **まず頭の中で答える**：選択肢を見なくても考えられる問題は、4つの答えを、問題を読むあいだ（短い問題で1.5秒、長くても3秒）ふせてから見せます。見てから選ぶだけだと「見おぼえがある」で当てられるので、先に思い出す時間を作るためです（van den Broek ら, 2023）。「正しいものはどれ？」のような問題は、すぐに見せます。
- **まちがえた問題は、数分後に必ずもう一度**：昼間にまちがえた問題は、夜のボスの「紫の盾」になって出直します。2Dの「少しあとでもう一度」を、取り返しに行く物語にしたものです。ボス戦では同じ問題に2回まで挑戦でき、2回ともまちがえたら翌日にまわします。
- **ごほうびと学習を切りはなさない**：アクションのうまさではなく、問題を解くことで先へ進みます。正解したところから島に色がもどり、助けた子が仲間になります。
- **忘れることを目で見せる**：同じ形の島にまた来ると、前にもどした色が、日がたった分だけうすくなって残っています。これは「忘れかけたころに思い出す」を伝えるための演出で、カード1枚ごとの記憶の強さを表すものではありません。
- **落ち着いて考えられる**：答える時間に制限はなく、問題が出ているあいだは敵も動きません。やられて終わりになることもありません。
- **まちがえたときの見せ方は同じ**：正解 → 動く図 → 一言。くわしい説明はタップしたときだけです。
- **4択だけ**：入力・記述・スピーキング・リスニングと長い文章の問題は、2Dで出します。自分で入力する段階（箱2から）のカードは、島では早く答えても箱が2つ進みません。4択で当てたことを「思い出せた」と数えすぎないためです。
- **ほこら**は、正負の数と座標のスキルがある数学のコースで、そこまで習っているときだけ開きます。「見せる → 使う → ひねる」の3問で、記号の計算と体の動きを結びつけます。

### PCミッション（パソコンのきほん）
「パソコンのきほん」は学校のテスト科目ではなく、これから毎日使う道具の使い方です。「ZIPは展開してから使う」と4択で答えられても、いざ画面の前に座ると手が止まることがあります。そこで、記憶カードの問題（6スキル・107問）と30秒レッスンに加えて、実際に手を動かすミッションを8つ用意しています（`content/pc/basic/missions.js`、しくみは `src/engine/pcm.js`）。

- **本物のPCでやって、その場で確かめる**：ZIPや画像をダウンロードし、フォルダを作る・展開する・名前を変える・圧縮するをエクスプローラーでやって、できたものをページにドラッグします。判定は「フォルダの名前」「入っているファイル」「拡張子」のように分けて出し、まちがっているところだけ、直し方を一言で伝えます（すぐに正す）。見るのは名前と大きさ、貼り付けた画像の色だけで、どこにも送りません。
- **よくあるつまずきを、名前のついたヒントにする**：「それは、まだZIP」「拡張子の .txt まで消えている」「メモが空っぽ（保存を忘れた）」「前半は合っている」など。問題の誤答につけている「罠」と同じ考え方です。
- **お題は毎回かわる**：合言葉・フォルダの名前・場面がかわるので、前に作ったものの使い回しではクリアできません。やり方を思い出して、もう一度やることになります。
- **手助けを減らす**：1回目は手順と図を全部見せ、2回目からは「まずは、見ないでやってみよう」とたたんでおきます。
- **日をあけてもう一度**：★は、1回目で1つ、2日以上あけて2つ目、そこから7日以上あけて3つ目。同じ日に何度やってもふえません。
- **1日1つ、短く**：1つ2〜6分。ホームのおすすめに出すのは1日1つだけで、その日にもう1つやるかどうかは自分で決めます。ミッションをした日は連続日数に数えますが、問題の正答率には入れません（今日のクエストの難しさの調整が、ずれないように）。
- **あぶない場面は、模型で体験する**：共有の設定と、にせもののファイルを見分けるミッションは、ページの中の模型でやります。まちがえると「知らない人に書きかえられた」のように、起きることが見えます。この2つはスマホでもできます。

問題の範囲は、文部科学省の「情報活用能力の体系表例」にある保存・フォルダ・圧縮・バックアップ・クラウドの権限を目安にしました。操作の名前は Microsoft の公式ヘルプ、パスワードやニセの警告への対応は IPA（情報処理推進機構）と警察庁の案内で確かめています。

### テンポ（読ませすぎない）
ドパシンの相手は、短い刺激がほしく、長い文章で手が止まりやすい世代です。そこで、読む量を必要なときだけに絞っています。
- はじめて開いたら、説明なしですぐ1問目へ。教科の説明（「〇〇ってどんな教科？」）は最初のクエストのあと、30秒レッスンは3問目以降に出します。
- 間違えたときに見せるのは「正解・図・一言」だけ。くわしい説明・ハマりポイント・レッスンは「くわしく」をタップしたとき（同じスキルで2回目のまちがいと、苦手教科モードでは開いておく）。
- ハマり注意は1行（タップで中身）。

### 難しさの自動調整
- 最近7日の正答率が9割を超えたら、新しい問題を増やし、入力チャレンジを早めます（箱1から）。
- 7割を切ったら（苦手教科モードでは8割を切ったら）、復習を増やします。
- 復習が1日分たまっていて、正答率が85%未満なら、新しい問題を止めます（くわしくは「今日のクエスト」）。
- 少し難しいくらいの課題が最も伸びます（望ましい困難）。最適な正答率はおよそ85%前後という理論研究もあります（Wilson ら, 2019）。苦手な生徒には、成功率の高い練習が特に大切です（Rosenshine, 2012）。

### 入力モード
箱2以上（日をあけて2回以上正解した）のカードは、答えが数や短い用語なら選択肢を消して入力させます。
正解すると XP が2倍です。選択肢から選ぶより、自分で思い出すほうが記憶に残りやすいためです。
用語は、ひらがな・カタカナ・全角半角のちがいを同じとみなし、1文字ちがいは「おしい」で正解にします。ヒントと「選択肢にする」で、手が止まったままにしません。
高校受験コースでは、記述・作文・英作文を書いて、模範解答と要素チェックで自己採点します。

### ラスト1文（中1英語）
今日のクエストの最後の1問は、日本語を見て、単語カードで英文を1つ作る問題です。文字入力はありません。16の形で、約1,900文が出ます。
- **習った文法だけ**：もとになる文法を、日をあけて2回以上正解したものだけ出します（早ければ3日目から）。1日1問なので、テンポも時間もほとんど変わりません。
- **まぎらわしいカード**：正しいカードに、don't と doesn't、make と made のようなカードをまぜます。はじめは1枚、慣れると3枚まで増えます。解き直しと苦手教科モードでは少なくします。
- **その場で答え合わせ**：ちがうカードに印をつけ、罠の名前と、もとの文から形が変わるようすを図で見せます。まちがえたら、同じ形の別の文でもう一度作ります。
- **別の正しい並べ方も正解**：Yesterday を文の最初に置く、などです。
- **手が止まったら**：「使わないカードを消す」ヒントで、並べるだけの問題にできます。使ったときは XP 半分で、翌日もう一度出します。
- **同じ形ばかりにしない**：前の日と同じ形はなるべくさけ、1日おきに、まだ作っていない形を先に出します。

### 自信の確認
約4問に1問、答える前に「自信ある／ない」を選びます。自信があったのに間違えた問題は、訂正すると特に記憶に残りやすい（ハイパーコレクション効果）ので、翌日にもう一度出します。
記録画面に「自信あり／なし別の正答率」を出し、自分の実力を見積もる力（メタ認知）を育てます。

### ショート（数学・英語）
縦にスワイプして見る短い動画に慣れた世代向けに、30〜60秒のアニメーションを数学10本・英語10本用意しています（`content/shorts/`）。場面ごとに図が動き、字幕を端末の読み上げで話します（英語の例文は英語の声で、単語ごとに光る）。
- 講義動画は6分を超えると最後まで見る割合が下がり、短いほど見続けられます（Guo ら, 2014）。図と言葉を一緒に、要点だけにしぼっています（Mayer, 2009）。
- 見るだけだと「わかった気」になりやすいので、最後にそのスキルの本物の問題を1問出し、答えは記憶カード（間隔反復）に入れます。途中や最後に小テストをはさむと、ぼんやり眺めることが減り、記憶にも残りやすくなります（Szpunar ら, 2013）。
- ずっと見続ける作りにしないよう、1日5本までにしています。テーマは、ハマりポイントと同じ「つまずきやすい大事なところ」です。

### ハマりポイント（数学・英語）
中学生がよくハマるところを、数学19・英語16項目にまとめています（`content/pitfalls.json`）。項目は、全国学力・学習状況調査の解答類型の分析（例：多項式の項を全部プラスと見る誤り、She live 〜 と書く誤り）、県の学力調査、文字式・方程式のつまずきの研究、そしてよく知られた典型的な誤りから選びました。

- **予防**：そのスキルにはじめて出会ったとき、1回だけ「ハマり注意」（よくある間違い・正しい考え方）を見せます。
- **その場の説明**：誤答に付けた罠の名前（と、選んだ誤答の形）から、どのハマりポイントにかかったかを見分け、「なぜハマるか」と予防のチェックを見せます。
- **見破りチャレンジ**：図鑑で、まちがった答案の「どこが違うか」を選び、正しい答えと理由を確かめます。誤答例を見て誤りを見つけ、正しい例と比べる学習は、正しい例だけを見るより理解や転移が深まるという研究があります（Große & Renkl, 2007; Durkin & Rittle-Johnson, 2012; Adams ら, 2014）。
- まちがった例はいつも取り消し線で示し、すぐ横に正しい形を置きます（誤りだけが記憶に残らないように）。

### つまずき診断・土台・自動さかのぼり（数学・英語）
数学と英語は、前に習ったことの上に次を積む教科です。今の単元ができない原因は、たいてい前の学年や前の章にあります。前提知識は、その後の学習を最もよく予測する要因の1つです（Dochy ら, 1999; Hattie, 2009）。

- **つまずき診断**：やさしい順に1スキル1問（10〜15問）。途中で答え合わせをせず、「わからない」も選べます（あてずっぽうを減らして、診断を正確にするため）。✗ のスキルを「直している土台」として記録し、今日のクエストに少しずつ出します。その場で3問以上・8割正解するか★2になれば、自動で外れます。
- **土台ワールド**：下の学年の内容（中1なら小6、中2なら中1、中3なら中1・中2）を各教室に入れています。ふだんのクエスト・模試・タイムアタックには出さず、診断やさかのぼりで必要になったときだけ出します。
- **自動さかのぼり**：同じスキルで2回続けて間違えたら、そのスキルの前提のうち、いちばん身についていないものを3問はさみます。前提が抜けたまま上を練習しても伸びにくい、という完全習得学習の考え方です（Bloom, 1968; Kulik ら, 1990）。前提の対応は `scripts/base.mjs` にあります。

### 苦手教科モード
教科ごとに設定でオンにします。

- 新しい問題は1日4問まで、前の章から順番に出します。
- はじめての問題には「お手本」（にた問題の解き方）を見せ、慣れるにつれて「とちゅうまでの手順」のヒント → 自力、と手助けを減らします（例題効果とフェーディング）。
  - 箱0：お手本を開いて表示／箱1：お手本はたたんで表示／箱2まで：ヒントあり／箱3から：自力
- 手助けを続けすぎると、できるようになった生徒には逆効果なので（熟達化の逆転効果）、箱3からはお手本もヒントも出しません。
- ヒントを使って正解した問題は、XP 半分で、翌日もう一度出します。
- 同じところで2回まちがえたら、土台の問題を自動ではさみます。

### この教科ってどんな教科？
5教科それぞれの性格（数学＝積み上げ型、英語＝積み上げ型＋ことばの量、理科＝4分野型、社会＝単元ごと型＋つながり、国語＝全教科の土台型）と、気をつけること・こうするといいことを、図で本人に見せます（`content/subjects.json`）。はじめて教科を開いたときに1回出し、あとはホームの「ほかの遊び方」からいつでも見られます。
教科によって効く勉強のしかたは変わります。たとえば数学は「わからなくなったら前にもどる」、英語は「間をあけて何度も・声に出す」、社会は「流れでつなぐ」。自分の学び方を選べるようにするための、学習方略の知識です。5教科くらべの●の数は、目安として見せています。

### 学ぶ意味とやる気
- **どこで使う？**：ワールドを初めて開いたとき、その単元が実社会のどこで使われるかを見せます。ボスを初めて倒したら「きみなら何に使えそう？」を本人に考えさせます。一方的に伝えるより、本人が自分とのつながりを考えるほうが効きます（Canning & Harackiewicz, 2015）。
- **いつやる？**：「夕ごはんのあと」など、勉強する時間を先に決めておきます（実行意図）。
- **声かけ**：不正解のときは「まだ」「直すたびに強くなる」と伝え、ほめ言葉は結果より過程（思い出せた・落ち着いて解けた・積み重ね）に寄せます。効果は全体では小さいものの、成績が下がり気味の生徒で大きく出ています（Yeager ら, 2019; Sisk ら, 2018）。
- **学び方のひみつ**：根拠の強い5つ（忘却曲線と復習、分散学習、想起練習、自己効力感、グロースマインドセット）を図で本人に説明します。学び方を知ること自体が、続ける理由になります。

### 本番のワザ（高校受験）
- 教科のホームの「🎯 本番のワザ」で、茨城県の入試の形（各教科50分・100点、英語は最初の15分が聞き取り、国語は課題作文など）と、教科ごとのワザ3つ・どの教科でも使えるワザ5つを見せる（`content/juken/waza.json`、`npm test` で形を確認）。
- 実戦模試に「あとで解く（とばす）」：今の問題を同じ問題のまま最後に回す。結果に「時間の使い方」（分野ごとにかけた時間）を出し、時間を使ったのに正解が少ない分野があれば「あとで解く」をすすめる。解ける問題から解き、手が止まったら先に進む練習を、本番と同じ時間制限の中でさせるため。
- 見直しで答えを変えてよい：答えの書き直しは「×→○」が「○→×」の約2倍で、書き直す人の方が点が上がる（Kruger, Wirtz & Miller, 2005。「最初の直感を信じろ」は根拠がない）。
- 前の晩に寝る：学習後の徹夜は記憶を弱める（Newbury et al., 2021 のメタ分析）。
- 試験の直前に不安を書き出す：テスト不安の強い生徒で点が上がった（Ramirez & Beilock, 2011）。ただし教室で効果が再現されなかった研究もあるため、「試してみる価値がある」という言い方にとどめる。
- 成績アップ・クエスト（`site/quest.html`）の STAGE 6 で、5教科を切りかえて体験できる：教科ごとの解く順番ゲーム（英語は聞き取りの15分が最初に固定、国語は書き終わらない作文を0点として計算。どの順番が最高点かは全通りを調べて出す）、教科ごとのミスのクセのケアレスミス探し、教科ごとのワザ3つ（`content/juken/waza.json` と同じ内容）。

## 採用しなかったもの
- **ダニング・クルーガー効果の「自信の山と谷」の曲線**：もとの研究の図ではなく、根拠が弱い通俗的な図です。自信の確認は、実際の正答率とくらべる形にしています。
- **70:20:10の法則**：企業研修の経験則で、実証データが乏しいものです。
- **シグモイド成長曲線**：「伸びは急に来る」という比喩としてはわかりやすいものの、学習の伸び方の法則ではありません。

## 限界と注意
- **選択肢の作り方**：正解だけが長かったり、誤答が明らかにおかしかったりすると、内容を思い出さなくても当てられてしまい、想起練習になりません。誤答は「よくある勘違い」で、正解と同じくらいの長さにそろえています。正解がいちばん長い問題の割合は、教科ごとに `npm test` で確かめています（偶然なら約25%、35%をこえたら直す）。
- **インターリーブ**：中1数学の大規模な試験では効果が大きく出ていますが、短期的なテストでは伸びても、学年末の総合テストでは差が出なかった研究もあります。
- **新しい問題を止める決まり**：15問・85%・1週間という区切りは、研究の数字ではなく、自動プレイで決めた目安です。中1英語を60日分、クエストと島を毎日やる設定で動かすと（忘れる速さは仮定、乱数3通りの平均）、初見の正答率が約5割の子では、期限切れの復習が 128問 → 17問、覚えている問題が 26問 → 75問になりました。約8割の子では、ほとんど変わりません（覚えている問題が 205問 → 199問）。そのかわり、約5割の子に60日で出てくる問題は 149問 → 113問に減り、新しい問題が出ない日が6割ほどになります（続いても4〜5日）。「同じ問題ばかり」とあきていないか、気をつけてください。
- **選択式と記述式**：実験室では記述式の練習のほうが強いことが多い一方、教室での研究では差が出ないこともあります。ドパシンは「最初は選択式、慣れたら入力」と段階をつけています。
- **ラスト1文**は、カードが手がかりになるので、つづりや、何もないところから書く力はつきません。テスト前は、学校のワークやノートに書く練習もしてください。
- **ゲーミフィケーション**：効果は「小〜中程度」です（認知面 g = .49、意欲面 g = .36、行動面 g = .25）。物語の要素（ゲームフィクション）がある場合に行動面の効果が出やすい、という結果もあります。内発的動機づけへの影響は研究によって結果がまちまちです。
- **オモイダス島の時間の使い方**：自動プレイで測ると（1問10秒考え、解説を8秒読むとして）、2Dのクエストは時間の約9割、島は約6割が「考える・読む」時間で、のこりは移動と演出です。島だけで学ぶと効率が落ちるので、2Dのクエストを先にしています。時間のない日やテスト前は、島に行かなくてもかまいません。
- **学習ゲームの研究は、結果が分かれています**：学ぶ内容を遊びに組みこんだ版のほうが、同じ時間で多く学び、長く遊んだという研究（Habgood & Ainsworth, 2011）がある一方、大学生58人の研究では組みこまない版のほうが伸び（5.46点 対 3.90点）、やる気の差は出ませんでした（Nidd & Muldner, 2019）。効いているかどうかは、記録画面の「定着率」で確かめてください。
- **島をクエストのあとの楽しみに置くこと**：「やったらもらえる」ごほうびは、もともと好きな活動への興味を下げることがあります（Deci ら, 1999 のメタ分析）。一方、もともと興味の低い課題では、やる気を上げるという分析もあります（Cameron ら, 2001）。苦手な教科のドリルは後のほうに近いと考えていますが、島に行きたくてクエストを急ぐ様子があれば気をつけてください（問題を読まない早押しは見分けて、島への道をひらかないようにしています）。
- **答えをふせる効果**は、外国語の単語の研究で、4秒ふせたときに確かめられたものです。実際に遊ぶと4秒は長く感じたので、島では1.5〜3秒に短くしています。短くしたぶん効果も小さくなるかもしれません。計算や社会の用語でも同じように効くかは、まだわかっていません。
- **PCミッションの根拠**にしたのは、オンライン講座の受講者の記録を分析した研究で、くじ引きで分けた実験ではありません（やる気のある人ほど「やる」活動も多かった、という可能性が残ります）。中学生のPC操作で同じくらい効くかは、わかっていません。
- **PCミッションの判定**でわかるのは、できあがったフォルダやZIPの中身だけです。だれが、どの操作で作ったかまではわかりません。Windows 11 の画面の言葉は、更新で変わることがあります。
- **宝箱**は1日1回、今日のクエストをクリアしたときだけです。「もう1回ひくために延々と続ける」形にはしていません。
- **つまずき診断**は1スキル1問なので、まぐれ当たりや、うっかりミスもありえます。目安として使い、直している土台は練習の結果で自動的に更新します。
- **ハマりポイント**の多くは「代表的な誤り」として広く知られたもので、項目ごとの全国的な誤答率まではわかっていません。根拠は各項目の src に書いています。誤答例を使う学習は、正しい例と組み合わせ、自分で誤りを説明させたときに効果が出やすいとされています。
- **ショート**の読み上げは端末の音声に頼るため、声の自然さは端末によってちがいます。音を出せない場所では、字幕だけで進みます。
- **スピーキング**は端末の音声認識に頼るため、発音の細かい評価はできません。「通じるか」の目安です。

## 参考文献
- Adams, D. M., McLaren, B. M., Durkin, K., Mayer, R. E., Rittle-Johnson, B., Isotani, S., & van Velsen, M. (2014). Using erroneous examples to improve mathematics learning with a web-based tutoring system. *Computers in Human Behavior*, 36, 401–411.
- Anton, J., & Abrahamson, D. (2025). Walking the number line: Towards an enactive understanding of integer arithmetic. *Instructional Science*. https://doi.org/10.1007/s11251-025-09707-w
- Atkinson, R. K., Derry, S. J., Renkl, A., & Wortham, D. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research*, 70(2), 181–214.
- Bandura, A. (1997). *Self-efficacy: The exercise of control*. W. H. Freeman.
- Bjork, E. L., & Bjork, R. A. (2011). Making things hard on yourself, but in a good way: Creating desirable difficulties to enhance learning. In M. A. Gernsbacher et al. (Eds.), *Psychology and the real world* (pp. 56–64). Worth.
- Bloom, B. S. (1968). Learning for mastery. *Evaluation Comment*, 1(2).
- Butler, A. C., & Roediger, H. L. (2007). Testing improves long-term retention in a simulated classroom setting. *European Journal of Cognitive Psychology*, 19(4–5), 514–527.
- Butler, A. C., & Roediger, H. L. (2008). Feedback enhances the positive effects and reduces the negative effects of multiple-choice testing. *Memory & Cognition*, 36(3), 604–616.
- Butterfield, B., & Metcalfe, J. (2001). Errors committed with high confidence are hypercorrected. *Journal of Experimental Psychology: Learning, Memory, and Cognition*, 27(6), 1491–1494.
- Cameron, J., Banko, K. M., & Pierce, W. D. (2001). Pervasive negative effects of rewards on intrinsic motivation: The myth continues. *The Behavior Analyst*, 24, 1–44. https://doi.org/10.1007/BF03392017
- Canning, E. A., & Harackiewicz, J. M. (2015). Teach it, don't preach it: The differential effects of directly-communicated and self-generated utility value information. *Motivation Science*, 1(1), 47–71.
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin*, 132(3), 354–380.
- Clark, D. B., Tanner-Smith, E. E., & Killingsworth, S. S. (2016). Digital games, design, and learning: A systematic review and meta-analysis. *Review of Educational Research*, 86(1), 79–122.
- Deci, E. L., Koestner, R., & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. *Psychological Bulletin*, 125(6), 627–668. https://doi.org/10.1037/0033-2909.125.6.627
- Dochy, F., Segers, M., & Buehl, M. M. (1999). The relation between assessment practices and outcomes of studies: The case of research on prior knowledge. *Review of Educational Research*, 69(2), 145–186.
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest*, 14(1), 4–58.
- Durkin, K., & Rittle-Johnson, B. (2012). The effectiveness of using incorrect examples to support learning about decimal magnitude. *Learning and Instruction*, 22(3), 206–214.
- Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. *Advances in Experimental Social Psychology*, 38, 69–119.
- Große, C. S., & Renkl, A. (2007). Finding and fixing errors in worked examples: Can this foster learning outcomes? *Learning and Instruction*, 17(6), 612–634.
- Guo, P. J., Kim, J., & Rubin, R. (2014). How video production affects student engagement: An empirical study of MOOC videos. *Proceedings of the First ACM Conference on Learning @ Scale*, 41–50.
- Habgood, M. P. J., & Ainsworth, S. E. (2011). Motivating children to learn effectively: Exploring the value of intrinsic integration in educational games. *Journal of the Learning Sciences*, 20(2), 169–206.
- Hattie, J. (2009). *Visible learning: A synthesis of over 800 meta-analyses relating to achievement*. Routledge.
- Hulleman, C. S., & Harackiewicz, J. M. (2009). Promoting interest and performance in high school science classes. *Science*, 326(5958), 1410–1412.
- Kalyuga, S., Ayres, P., Chandler, P., & Sweller, J. (2003). The expertise reversal effect. *Educational Psychologist*, 38(1), 23–31.
- Kang, S. H. K., McDermott, K. B., & Roediger, H. L. (2007). Test format and corrective feedback modify the effect of testing on long-term retention. *European Journal of Cognitive Psychology*, 19(4–5), 528–558.
- Koedinger, K. R., Kim, J., Jia, J. Z., McLaughlin, E. A., & Bier, N. L. (2015). Learning is not a spectator sport: Doing is better than watching for learning from a MOOC. *Proceedings of the Second (2015) ACM Conference on Learning @ Scale*, 111–120. https://doi.org/10.1145/2724660.2724681
- Kornell, N., Hays, M. J., & Bjork, R. A. (2009). Unsuccessful retrieval attempts enhance subsequent learning. *Journal of Experimental Psychology: Learning, Memory, and Cognition*, 35(4), 989–998.
- Kruger, J., Wirtz, D., & Miller, D. T. (2005). Counterfactual thinking and the first instinct fallacy. *Journal of Personality and Social Psychology*, 88(5), 725–735.
- Kulik, C.-L. C., Kulik, J. A., & Bangert-Drowns, R. L. (1990). Effectiveness of mastery learning programs: A meta-analysis. *Review of Educational Research*, 60(2), 265–299.
- MacLeod, C. M., Gopie, N., Hourihan, K. L., Neary, K. R., & Ozubko, J. D. (2010). The production effect: Delineation of a phenomenon. *Journal of Experimental Psychology: Learning, Memory, and Cognition*, 36(3), 671–685.
- Mayer, R. E. (2009). *Multimedia learning* (2nd ed.). Cambridge University Press.
- Metcalfe, J. (2017). Learning from errors. *Annual Review of Psychology*, 68, 465–489.
- Murre, J. M. J., & Dros, J. (2015). Replication and analysis of Ebbinghaus' forgetting curve. *PLOS ONE*, 10(7), e0120644.
- Newbury, C. R., Crowley, R., Rastle, K., & Tamminen, J. (2021). Sleep deprivation and memory: Meta-analytic reviews of studies on sleep deprivation before and after learning. *Psychological Bulletin*, 147(11), 1215–1240.
- Nidd, G., & Muldner, K. (2019). Investigating the intrinsic integration hypothesis for the design of game-based learning activities. *Proceedings of the Annual Meeting of the Cognitive Science Society*, 41.
- Ramirez, G., & Beilock, S. L. (2011). Writing about testing worries boosts exam performance in the classroom. *Science*, 331(6014), 211–213.
- Rawson, K. A., & Dunlosky, J. (2011). Optimizing schedules of retrieval practice for durable and efficient learning. *Journal of Experimental Psychology: General*, 140(3), 283–302.
- Rawson, K. A., & Dunlosky, J. (2022). Successive relearning: An underexplored but potent technique for obtaining and maintaining knowledge. *Current Directions in Psychological Science*, 31(4), 362–368. https://doi.org/10.1177/09637214221100484
- Renkl, A., & Atkinson, R. K. (2003). Structuring the transition from example study to problem solving in cognitive skill acquisition: A cognitive load perspective. *Educational Psychologist*, 38(1), 15–22.
- Rohrer, D., Dedrick, R. F., & Burgess, K. (2014). The benefit of interleaved mathematics practice is not limited to superficially similar kinds of problems. *Psychonomic Bulletin & Review*, 21(5), 1323–1330.
- Rohrer, D., Dedrick, R. F., Hartwig, M. K., & Cheung, C.-N. (2020). A randomized controlled trial of interleaved mathematics practice. *Journal of Educational Psychology*, 112(1), 40–52.
- Rosenshine, B. (2012). Principles of instruction: Research-based strategies that all teachers should know. *American Educator*, 36(1), 12–19.
- Sailer, M., & Homner, L. (2020). The gamification of learning: A meta-analysis. *Educational Psychology Review*, 32(1), 77–112.
- Sisk, V. F., Burgoyne, A. P., Sun, J., Butler, J. L., & Macnamara, B. N. (2018). To what extent and under which circumstances are growth mind-sets important to academic achievement? Two meta-analyses. *Psychological Science*, 29(4), 549–571.
- Sweller, J., & Cooper, G. A. (1985). The use of worked examples as a substitute for problem solving in learning algebra. *Cognition and Instruction*, 2(1), 59–89.
- Szpunar, K. K., Khan, N. Y., & Schacter, D. L. (2013). Interpolated memory tests reduce mind wandering and improve learning of online lectures. *Proceedings of the National Academy of Sciences*, 110(16), 6313–6317.
- van den Broek, G. S. E., Gerritsen, S. L., Oomen, I. T. J., Velthoven, E., van Boxtel, F. H. J., Kester, L., & van Gog, T. (2023). Optimizing multiple-choice questions for retrieval practice: Delayed display of answer alternatives enhances vocabulary learning. *Journal of Educational Psychology*, 115(8), 1087–1109.
- Wilson, R. C., Shenhav, A., Straccia, M., & Cohen, J. D. (2019). The Eighty Five Percent Rule for optimal learning. *Nature Communications*, 10, 4646.
- Yeager, D. S., et al. (2019). A national experiment reveals where a growth mindset improves achievement. *Nature*, 573, 364–369.
