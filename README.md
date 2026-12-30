# ドパシン

ドパガキたちの進学塾。コンボ・XP・ボス戦・モンスター集めで楽しく続けながら、記憶に残る学び方（間隔反復・想起練習・インターリーブ）で本気で伸ばすゲーム型ドリルです。

<img src="site/ogp.jpg" width="100%" alt="ドパシンのロゴと、色のもどったオモイダス島を走るドッペルさんたち">

<table>
<tr>
<td align="center"><img src="docs/img/home.png" width="190" alt="ホーム画面：相棒になる「きみの影」、今日のクエスト、つまずき診断"></td>
<td align="center"><img src="docs/img/question.png" width="190" alt="問題画面：計算問題と4つの選択肢、ハマり注意"></td>
<td align="center"><img src="docs/img/explain.png" width="190" alt="まちがえたとき：符号の罠にかかった！ 正解とコマ送りの図"></td>
<td align="center"><img src="docs/img/short.png" width="190" alt="ショート：縦型のアニメーション解説"></td>
</tr>
<tr>
<td align="center">ホーム<br><sub>次に押すのは「出発」だけ</sub></td>
<td align="center">問題<br><sub>よくハマるところは先に注意</sub></td>
<td align="center">まちがえたとき<br><sub>罠の名前と動く図で解説</sub></td>
<td align="center">ショート<br><sub>見たらすぐ本物の1問</sub></td>
</tr>
</table>

公開先：GitHub Pages（<https://shoito.github.io/dopashin/>）

## 1日の流れ

<img src="docs/img/flow.svg" width="100%" alt="1日の流れ：今日のクエスト15問を解く。正解ならXP、まちがいなら罠の名前と動く図で解説して解き直す。2回まちがえたら土台を3問。クエストのあと、1日1回だけオモイダス島へ行き、まちがえた問題など10問をもう一度思い出す。次に出す日が決まり、その日のクエストにまた出る">

## できること

### 毎日の学び

- **今日のクエスト**：1日15問。忘れかけた問題を、思い出すのにちょうどいい日に出し直す（間隔反復）。単元をまぜて出す（インターリーブ）。復習が1日分たまったら、新しい問題を止めて、復習だけにする
- **成功するまで解き直し**：間違えた問題は少しあとでもう一度。翌日以降もくり返す
- **入力モード**：覚えてきたら選択肢を消して、自分で答えを入力（XP 2倍）
- **用語を書いて答える**：短い用語の答えは、覚えてきたら自分で書く（ひらがな・カタカナ・1文字ちがいに寛容、ヒント・選択肢への切りかえあり）
- **ラスト1文**（中1英語）：今日のクエストの最後の1問は、単語カードをえらんで英文を1つ作る。don't と doesn't のような、まぎらわしいカードがまざる。文字入力はなし、その場で自動採点。日をあけて2回以上正解した文法だけ出る
- **30秒レッスン**：スキルごとに要点3つ＋例題。新しいスキルの最初（1回に2つまで・スキップ可）、ワールド画面の「まなぶ」、2回続けて間違えたときに出る
- **今日のミッション**と「いつやる？」の約束：毎日3つの小目標と、勉強する時間を先に決める

### オモイダス島（3Dの冒険）

<table>
<tr>
<td align="center" width="33%"><img src="docs/img/island-battle.jpg" alt="オモイダス島の戦い：モヤにとりつかれた子の前で、方程式の問題と4つの答え"></td>
<td align="center" width="33%"><img src="docs/img/island-color.jpg" alt="正解したところ：灰色だった草原に色がもどり、助けた子が仲間になる"></td>
<td align="center" width="33%"><img src="docs/img/island-boss.jpg" alt="夜のボス戦：かぶとをかぶった忘却大王ボーキャックの盾を、正解してわる"></td>
</tr>
<tr>
<td align="center"><sub>近づくと問題。まず頭の中で答えてから選ぶ</sub></td>
<td align="center"><sub>正解すると島に色がもどり、仲間がふえる</sub></td>
<td align="center"><sub>まちがえた問題は、夜のボスの盾になる</sub></td>
</tr>
</table>

忘却大王ボーキャックに色を忘れさせられた島を、問題を思い出して塗り直す3Dアクションです。主役は2Dの「今日のクエスト」で、島はそのあとの復習の場所です。遊びが学習を追いこさないように、行ける回数と出す問題に決まりをつけています。

- **今日のクエストを終えた教科だけ、1日1回**：ホームの島は、クエストを終えるまで色がない。途中でやめても、その日のうちは続きから遊べる。問題を読まない早押しでクエストを終えたときは道がひらかず、おかわり10問をじっくり解くとひらく
- **出るのは10問**：今日まちがえた問題（5問まで）→ 復習の日が来ているのに今日出なかった問題 → 前にまちがえたことのある問題。見たことのない問題は出ない（はじめたばかりの日は、今日解いた問題で補う）
- **まず頭の中で答える**：4つの答えは、問題を読むあいだ（1.5〜3秒）だけふせてある（「正しいものはどれ？」のように、選択肢を見ないと始まらない問題はすぐ見せる）
- **クリアするたびに、次の島へ**：はじまりの島 → 三日月のビーチ・もみじの谷・こおりの島・火の山の島・星空の群島（2番目からの順番は教科ごとにちがう）。形も景色もしかけもちがう6つの島で、氷の上はすべり、火口ではふき上げられ、星空の群島では体が軽くなる。6つともクリアすると、地形・景色・左右の向き・敵の場所が毎回変わる「まぼろしの島」へ
- **朝から夜へ**：島の6体を助けると夜になり、最後の4問がボス戦。昼間にまちがえた問題は、ボスの紫の盾になってもう一度出る（リベンジ成功でXP 2倍）
- **歩きまわれる時間には上限がある**：昼は3分（はじめての日だけ5分）。日がくれると、のこりの問題はボス戦でまとめて出る。問題を考える時間には制限がない
- **XPは解いた分だけ**：コインや星をいくら集めても増えない。ジャンプに失敗してもコインが少しへるだけで、やられて終わりにはならない
- **体でわかる「ほこら」**（中学の数学）：「数直線の湖」で −(−5) が ＋5 になるわけを向きと後ろ歩きで確かめ、「座標の遺跡」で (x, y) の場所まで走って宝をほる
- **色は日がたつとあせる**：前にもどした色は少しずつうすくなり、また塗り直したくなる。クリアした日がふえると、きせかえの小物がふえる
- **そうさ**：キーボード（WASD・スペース・Shift）、画面のタッチ、ゲームのコントローラー（最初につないだとき、ボタンの位置を確かめる画面が出る）

入力・記述・スピーキング・リスニングと、長い文章を読む問題は、島には出ません。2Dの今日のクエストと「おかわり」で練習します。

### PCミッション（パソコンのきほん）

<table>
<tr>
<td align="center" width="33%"><img src="docs/img/pc-mission.png" alt="PCミッション「宝箱をあけろ」：宝箱.zip をダウンロードして、すべて展開する"></td>
<td align="center" width="33%"><img src="docs/img/pc-check.png" alt="フォルダをドラッグして確かめるところ：ZIPのまま入れると「まだZIP」と教えてくれる"></td>
<td align="center" width="33%"><img src="docs/img/pc-fake.png" alt="にせものを見ぬけ：拡張子を表示すると、お年玉プレゼント.pdf.exe が見つかる"></td>
</tr>
<tr>
<td align="center"><sub>材料をダウンロードして、本物のPCでやる</sub></td>
<td align="center"><sub>できたものをドラッグすると、その場で判定</sub></td>
<td align="center"><sub>あぶない場面は、ページの中の模型で体験</sub></td>
</tr>
</table>

「パソコンのきほん」（ファイル・拡張子・ZIP・キーボード・クラウド・安全の6スキル、Windows 11）には、問題のほかに、実際に手を動かすミッションが8つあります。

| ミッション | やること | 使うもの |
|---|---|---|
| ひみつ基地をつくれ | フォルダを作って、ファイルを移して、名前を変える | PC |
| なぞのファイルの正体 | 拡張子を表示して、正しい種類に直す | PC |
| 宝箱をあけろ | ZIPをダウンロードして、すべて展開する | PC |
| つめて送れ | メモを足して、フォルダをZIPに圧縮する | PC |
| 分身の術 | コピー・貼り付け・元に戻すを、キーだけで（タイムつき） | PC |
| 画面を切りとれ | Windows＋Shift＋S で、カードだけを写す | PC |
| 共有の範囲をえらべ | 「だれに」と「できること」を、場面で決める | PC・スマホ |
| にせものを見ぬけ | ファイルのふりをした、あやしいアプリをさがす | PC・スマホ |

- **その場で判定**：フォルダやZIPをドラッグすると、「名前がちがう」「拡張子まで消えている」など、直すところを1つずつ教える。見るのは名前と大きさ（貼り付けた画像は、写っている色）だけで、どこにも送らない
- **お題は毎回かわる**：合言葉やフォルダの名前がかわるので、前に作ったものの使い回しではクリアできない
- **日をあけると★がふえる**：1回目 → 2日後 → 7日後で★3。2回目からは手順をたたんで、見ないでやってみる
- ホームのおすすめに出るのは、1日1つだけ

### 記憶カード

1問1問は「記憶カード」になり、9つの箱を行き来します。正解すると次の箱へ進み（すばやく正解したら2つ進む）、次に出るまでの日数がのびます。まちがえると箱1（翌日）にもどります。

<img src="docs/img/boxes.svg" width="100%" alt="記憶カードの9つの箱：正解するたびに今日・1日・2日・4日・7日・14日・30日・60日・120日と次に出るまでの日数がのびる。箱2からは自分で書いて答える。まちがえたら箱1へ">

### 見てわかる

- **図解**：数直線・座標平面・天びん・立体・年表・経度と時差・地震波などをSVGで
- **動く解説**：`vSteps` でコマ送り（自動再生・前後・もう一度）。線を描く・ポンと出る・光るなどの動きで「どこが変わったか」を見せる
- **図を読む問題**：花のつくり・凸レンズの作図・雨温図・地図・立方体の辺・投影図など、問題の段階から図を見せる
- **英語の音声**：端末でいちばん自然な英語の声を自動で選び、読み上げ中の単語を光らせる。「ゆっくり」再生、声と速さの設定、リスニング（聞いて意味を選ぶ・聞いて並べかえる）
- **スピーキング**（英語）：音声認識で単語ごとに判定（対応端末のみ）
- **ショート**（数学・英語）：30〜60秒の縦型アニメーション（字幕・読み上げつき）を数学10本・英語10本（`content/shorts/`、再生は `src/engine/shorts.js`）。最後に本物の1問を出して復習に入れる。1日5本まで

### 間違いから学ぶ

- **罠の見える化**：誤答は「符号の罠」「1/3の罠」などの名前つき。よくかかる罠を記録
- **ハマりポイント**（数学・英語）：中学生がよくハマるところ35項目（`content/pitfalls.json`）。はじめてのスキルで「ハマり注意」、罠にかかったらその場で説明、図鑑の「見破りチャレンジ」でまちがった答案のどこが違うかを見つける

### 苦手を立て直す

- **つまずき診断**（数学・英語）：やさしい順に10〜15問。どこでつまずいているかを見つけ、下の学年の「土台」から練習できる
- **自動さかのぼり**：同じスキルで2回続けて間違えたら、土台になるスキル（前の章・下の学年）を3問はさむ。前提の対応は `scripts/base.mjs`
- **学校でどこまで習った？**（中1〜中3）：選んだワールドまでから新しい問題を出す。まだ習っていない単元がいきなり出ないようにする（復習はそのまま）
- **苦手教科モード**（設定）：やさしめのところから始め、お手本（にた問題の解き方）→ とちゅうまでの手順のヒント → 自力、と手助けをだんだん減らす
- **この教科ってどんな教科？**（5教科）：積み上げ型・4分野型など教科の性格と、気をつけること・こうするといいことを図で見せる（`content/subjects.json`）。5教科くらべつき

<img src="docs/img/rebuild.svg" width="100%" alt="苦手の立て直し：つまずき診断の結果は今日のクエストに少しずつまぜ、2回まちがえたらその場で土台を3問。3問以上で8割正解か★2で土台クリア">

### 続ける・見守る

- **ゲーム要素**：レベルで進化する相棒、ワールドごとのボス戦、スキルの守護者、1日1回の宝箱、モンスター図鑑
- **定期テスト対策**：範囲とテスト日を設定→カウントダウン・範囲優先の出題・総ざらい
- **おうちの人・先生向けの記録**：学習カレンダー、習熟度、復習の予定、よくかかる罠、定着率（復習で覚えていた割合）、コピーして送れるレポート
- **記録の引っ越し**：コードやファイルで別の端末に記録を移せる

### 高校受験

- **記述・作文・英作文**：模範解答と要素チェックで自己採点
- **実戦模試と合格プラン**：20問・15分の時間制限つき模試、分野別の得点と推移。内申点（135点）と学力検査の目標点から教科ごとの目標を出す
- **本番のワザ**：茨城県の入試の形と、教科ごとのワザ・共通のワザ（`content/juken/waza.json`）。実戦模試の「あとで解く」と、分野ごとの時間の使い方

それぞれのしくみの根拠は [docs/learning-science.md](docs/learning-science.md) にまとめています。

## GitHub Pages が開けないとき（学校のPCなど）は、ファイルをダウンロードして使う

教室は1つのHTMLファイルにまとまっているので、ダウンロードすればインターネットにつながなくても動きます（オモイダス島だけは、下のZIPでのダウンロードが必要です）。ふだんは GitHub Pages、学校のPCでは次のダウンロード版、という使い分けができます。

1. 下の表から、使いたい教科のリンクを開く（GitHub のファイルのページが開きます）
2. 右上の「Download raw file」（下向き矢印のボタン）を押してダウンロード
3. ダウンロードした `.html` ファイルをダブルクリックすると、ブラウザ（Edge や Chrome）で教室が開く

| コース | 数学 | 英語 | 理科 | 社会 | 国語 |
|---|---|---|---|---|---|
| 小6の復習 | [算数](https://github.com/shoito/dopashin/blob/main/dist/sho6/math.html) | [英語](https://github.com/shoito/dopashin/blob/main/dist/sho6/english.html) | [理科](https://github.com/shoito/dopashin/blob/main/dist/sho6/science.html) | [社会](https://github.com/shoito/dopashin/blob/main/dist/sho6/social.html) | [国語](https://github.com/shoito/dopashin/blob/main/dist/sho6/japanese.html) |
| 中学1年 | [数学](https://github.com/shoito/dopashin/blob/main/dist/chu1/math.html) | [英語](https://github.com/shoito/dopashin/blob/main/dist/chu1/english.html) | [理科](https://github.com/shoito/dopashin/blob/main/dist/chu1/science.html) | [社会](https://github.com/shoito/dopashin/blob/main/dist/chu1/social.html) | [国語](https://github.com/shoito/dopashin/blob/main/dist/chu1/japanese.html) |
| 中学2年 | [数学](https://github.com/shoito/dopashin/blob/main/dist/chu2/math.html) | [英語](https://github.com/shoito/dopashin/blob/main/dist/chu2/english.html) | [理科](https://github.com/shoito/dopashin/blob/main/dist/chu2/science.html) | [社会](https://github.com/shoito/dopashin/blob/main/dist/chu2/social.html) | [国語](https://github.com/shoito/dopashin/blob/main/dist/chu2/japanese.html) |
| 中学3年 | [数学](https://github.com/shoito/dopashin/blob/main/dist/chu3/math.html) | [英語](https://github.com/shoito/dopashin/blob/main/dist/chu3/english.html) | [理科](https://github.com/shoito/dopashin/blob/main/dist/chu3/science.html) | [社会](https://github.com/shoito/dopashin/blob/main/dist/chu3/social.html) | [国語](https://github.com/shoito/dopashin/blob/main/dist/chu3/japanese.html) |
| 高校受験 | [数学](https://github.com/shoito/dopashin/blob/main/dist/juken/math.html) | [英語](https://github.com/shoito/dopashin/blob/main/dist/juken/english.html) | [理科](https://github.com/shoito/dopashin/blob/main/dist/juken/science.html) | [社会](https://github.com/shoito/dopashin/blob/main/dist/juken/social.html) | [国語](https://github.com/shoito/dopashin/blob/main/dist/juken/japanese.html) |
| 実技4教科 | [音楽](https://github.com/shoito/dopashin/blob/main/dist/jitsugi/music.html) | [美術](https://github.com/shoito/dopashin/blob/main/dist/jitsugi/art.html) | [保健体育](https://github.com/shoito/dopashin/blob/main/dist/jitsugi/pe.html) | [技術・家庭](https://github.com/shoito/dopashin/blob/main/dist/jitsugi/tech.html) | |
| パソコンのきほん | [パソコン](https://github.com/shoito/dopashin/blob/main/dist/pc/basic.html) | | | | |

まとめてほしいときは、リポジトリのページの「Code」→「Download ZIP」でダウンロードし、展開した `dist` フォルダの中のファイルを開きます（`dist/<コース>/<教科>.html`）。

気をつけること

- **記録はそのPCのブラウザに保存されます。** iPad（GitHub Pages）の記録とは別々です。続きから遊ぶには、同じPC・同じブラウザで開いてください
- **入口ページ（`dist/index.html`）は1つだけダウンロードしても教科に進めません。** 教科のファイルを直接開いてください
- **オモイダス島は、教科のファイル1つだけでは遊べません。** 3Dのデータ（`dist/island.js`）を別に読みこむので、ZIPでまるごとダウンロードしてください
- **iPhone・iPadで島がひらけないとき**は、理由と直し方が画面に出ます。広告ブロック（コンテンツブロッカー）を使っている場合は、このサイトだけオフにすると直ることがあります
- **問題が増えたら、ファイルをダウンロードし直してください。** 同じPC・同じブラウザなら、記録はそのまま引きつがれます
- インターネットにつながっていないときや、学校のネットワークで外部の文字（Webフォント）が読めないときは、ふつうの文字で表示されます。英語の読み上げはPCに入っている声を使います
- **PCミッションは、ダウンロードしたファイルでもできます。** 材料はページの中で作るので、インターネットはいりません
- 学校のPCでファイルのダウンロードや実行が制限されている場合は、先生や学校の情報担当の方に確認してください

## コース

| フォルダ | コース | 状態 |
|---|---|---|
| `content/sho6/` | 小学6年の復習（5年の大事なところもふくむ） | ✅ 5教科 |
| `content/chu1/` | 中学1年（1年間の全範囲） | ✅ 5教科 |
| `content/chu2/` | 中学2年（1年間の全範囲） | ✅ 5教科 |
| `content/chu3/` | 中学3年（1年間の全範囲） | ✅ 5教科 |
| `content/juken/` | 高校受験（中1〜中3を分野別に総復習＋入試実戦） | ✅ 5教科 |
| `content/jitsugi/` | 実技4教科（音楽・美術・保健体育・技術家庭） | ✅ 4教科 |
| `content/pc/` | パソコンのきほん（Windows 11。学校のテスト科目ではなく、毎日使う道具の使い方） | ✅ 6スキル・PCミッション8つ |

```mermaid
flowchart LR
  s6["小6の復習"] --> c1["中学1年"] --> c2["中学2年"] --> c3["中学3年"] --> jk["高校受験<br/>分野別の総復習＋入試実戦"]
  jt["実技4教科<br/>音楽・美術・保健体育・技術家庭"]
  pc["パソコンのきほん<br/>ファイル・ZIP・安全など"]
```

矢印は学ぶ順番です。数学と英語では、下の学年がそのまま上の学年の「土台」になります（つまずき診断・自動さかのぼりで使う）。

`course.json` があるフォルダが自動でコースとして入口ページに並びます（`order` の小さい順。長い名前は `tab` に短い名前を書くと、入口の切りかえボタンだけ短くなる）。

中1〜中3は、つくば市（第7採択地区）が令和7年度から使っている教科書の章立て・単元の順に合わせています：数学＝東京書籍『新編 新しい数学』、英語＝東京書籍『NEW HORIZON English Course』、国語＝東京書籍『新編 新しい国語』、理科＝啓林館『未来へひろがるサイエンス』、社会＝帝国書院『中学生の地理・歴史・公民』。範囲は平成29年告示の学習指導要領で照合し、教科書の本文は使わずにオリジナルの問題を作っています。

「パソコンのきほん」は、文部科学省の情報活用能力の体系表例（保存・フォルダ・圧縮・バックアップ・クラウドと共有の権限）を範囲の目安にし、操作の名前は Microsoft の公式ヘルプ、安全の内容は IPA（情報処理推進機構）と警察庁の案内で確かめています。

どのワールドにも「どこで使う？」カードがあります（`content/<course>/why.json`）。その単元が実社会のどこで使われているかを短く見せ、ボスを初めて倒したときに「きみなら何に使えそう？」と本人に選んでもらいます（自分で考えた価値のほうが学習意欲を高めやすい、という研究結果にもとづく）。高校受験コースは `npm run juken` で中1〜中3の設定から作り直せます。

中2社会の都道府県の地図（`content/chu2/social/jgeo.js`）は、国土交通省「国土数値情報（行政区域データ）」（CC BY 4.0）を加工して作成しています。

## リポジトリの構成

```
dopashin/
├─ src/engine/          5教科共通のゲームエンジン
│  ├─ template.html     画面の骨組み
│  ├─ style.css         見た目
│  ├─ core.js           問題をつくる共通の道具（Q, L, I, V, bank など）
│  ├─ viz.js            図解（SVG）
│  ├─ monsters.js       キャラクター（ドッペルさん。SVG で自動生成。3Dも同じ輪かくから作る）
│  ├─ art.js            アイコン・宝箱・地図の風景などの絵（絵文字の代わり）
│  ├─ art-study.js      学び方カード・本番のワザ・クエストのさし絵
│  ├─ game.js           間隔反復・今日のクエスト・ボス戦・図鑑・記録など
│  ├─ adv.js            オモイダス島とのつなぎ（いつ行けるか・どの問題を出すか・記録）
│  ├─ pcm.js・pcm.css   PCミッションの画面と判定、ZIP・画像を作る／読む道具（missions.js がある教室だけに入る）
│  └─ ver.js            新しい版が出たら読み直す（ホーム画面のアプリは前のページを持ったままになるため）
├─ src/adv3d/           オモイダス島（3D）。島の一覧（05-stages.js）・景色（15-looks.js）・世界・キャラクター・音・操作・戦い・ほこら・ボス
├─ src/vendor/          three.js（3D表示。使う部分だけにまとめたもの。MITライセンス）
├─ content/<course>/
│  ├─ course.json       コース名・並び順・教科の一覧
│  └─ <subject>/
│     ├─ config.json    教科名・色・称号・ワールド構成
│     ├─ generators.js  数字が毎回変わる問題（なければ省略可）
│     ├─ visuals.js     その教科だけで使う図（なければ省略可）
│     ├─ lessons.js     スキルごとの30秒レッスン（全スキル必須。テストで確認）
│     ├─ missions.js    PCミッション（いまは content/pc/basic/ だけ）
│     └─ banks/*.txt    問題集（1行1問）
├─ site/index.html      入口ページのテンプレート
├─ site/icons/          教室ごとのアイコン（ホーム画面用のPNGと、タブ用のSVG。相棒＋教科の色＋漢字1文字、パソコンは「PC」）
├─ site/ogp.jpg         リンクを送ったときに出るカードの絵
├─ site/quest.html      成績アップ・クエスト（勉強のしかたを体験する1ページ。絵を入れて dist/quest.html に書き出す）
├─ scripts/             ビルド、学び方カード（doc-cards.mjs）とアイコン（icons.mjs）の書き出し
├─ tests/check.mjs      全問題の自動チェック
├─ tests/pcm.mjs        PCミッションの道具（ZIP・画像）と中身のチェック
├─ tests/isle.mjs       オモイダス島の地図のチェック（敵の場所・ボスの山まで歩いて行けるか、道のりが長すぎないか）
├─ tests/*_e2e.py       ブラウザーで動かす確認（手元用。戻る・進む、PCミッションを最後まで）
└─ dist/                ビルド結果（GitHub Pages で公開する1ファイルHTML。island.js はオモイダス島に入るときだけ読みこむ。version.json は、開いたままの古いページが新しい版に気づくための印。adv3d.js は前の版のページを読み直させるためだけのもの）
```

## 問題を足す・直す

`content/<course>/<subject>/banks/` のテキストを編集するだけです。1行が1問です。

```
問題文|正解|誤答1,誤答2,誤答3|解説（省略可）
```

- 誤答は必ず3つ、半角カンマで区切る（選択肢の中に半角カンマは使わない）
- 解説は「なぜそうなるか」を一言で。省略すると「答え：〜」だけ出る
- 新しい問題集ファイルを作ったら、`config.json` の `banks` と、出したいワールドの `sk` にIDを足す
- 同じ問題集の中で問題文が重複しないようにする（問題文が記憶カードのIDになる）
- 答えが「数＋単位」（`12 本`、`680 m`、`x = 3` など）なら、自動で入力モードの対象になる

計算問題（`generators.js`）では次の道具が使えます。

- `Q(問題, 正解, [誤答…], 解説)`：4択問題。誤答を `['−4', '符号の罠']` のように書くと罠として記録される
- `V(Q(…), {q: 図, e: 図})`：問題（q）や解説（e）に図解をつける。`vSteps([{s:図, c:ひとこと}, …])` でコマ送りの解説
- `deck(id, 名前, [[キー, ()=>Q(…)], …])`：1問ずつを関数で作るカード集（図の問題など）
- `BVIZ[問題集ID] = (問題, 正解, 解説, 誤答) => 図`：問題集（banks/*.txt）のカードに、ことばで図を選んでつける
- `QVIZ[問題集ID] = (問題, 正解, 解説, 誤答) => 図`：同じように、問題のほうに図をつける（「図の〜」と聞く問題だけ。ほかは `''` を返す）
- `config.json` の `include`：ほかのコースの図解ファイルを共有する（例 `"chu1/math/visuals.js"`）
- 以前からの図解部品（`vLine` `vCoord` `vBalance` `vSector` `vSolid` `vBeaker` `vMeridian` `vEra` `vWave` `vDots`）
- `mkS(日本語, [[カード, 役割], …], 文末, [[まぎらわしいカード, 罠の名前], …], ひとこと)`：カードで英文を作る問題（中1英語の `MK`）。`SK[id].fin` をつけたスキルは、今日のクエストの最後の1問と特訓だけに出る
- `I(Q(…), 'played', {kb: 'text'})`：英単語などをキーボードで入力させる

## 新しいコースを足す（例：中3）

1. `content/chu3/course.json` を作る（`content/chu2/course.json` をまねる。`order` は 40）
2. `content/chu3/math/` などの教科フォルダを作り、`config.json` と `banks/` を置く
3. `config.json` の `storageKey` はコースごとに別の値にする（記録が混ざらないように）
4. ほかのコースの図解を使うときは `include` に入れる。画面の部品（`src/engine/game.js`）と同じ名前の `const` を作るとページが動かなくなるので、`npm test` が知らせます

5. ワールドごとの「どこで使う？」を `content/<course>/why.json` に書く（ないと `npm test` が知らせます）
6. 学校のテストがない教科は、`config.json` に `"test": false` と書くと、定期テストの設定が出なくなる
7. 教室のアイコンを作る：`node scripts/icons.mjs <出力フォルダ>` で全教室のSVGを書き出し、`<course>-<教科>.svg` を180×180のPNGにして `site/icons/` へ、`fav/` の中のSVGを `site/icons/fav/` へ置く（ないと `npm test` が知らせます）

## 手元で動かす

Node.js 26 以上が必要です（`.node-version` で指定）。依存パッケージはありません。

```mermaid
flowchart LR
  E["src/engine/<br/>共通エンジン"] --> B["npm run build"]
  C["content/コース/教科/<br/>設定・問題集・レッスン"] --> B
  T["npm test<br/>全問題を自動チェック"] -.-> B
  B --> D["dist/コース/教科.html<br/>1ファイルで完結"]
  D --> P["GitHub Pages"]
  D --> L["ダウンロードして<br/>学校のPCで"]
```

```sh
npm test        # 全問題を数千回つくって壊れた問題がないか確認（PCミッションのZIPなども）
npm run build   # dist/ に1ファイルHTMLを書き出す
npx serve dist  # ブラウザで確認（任意の静的サーバーでOK）
node scripts/proto3d.mjs 出力.html chu1/math  # オモイダス島入りの教室を1ファイルに書き出す（試すとき用）
```

`dist/` もコミットします。CI で `dist/` が最新かどうかを確認しています。

## 公開

- `main` に入ると GitHub Actions が `npm test` → `npm run build` → GitHub Pages へ公開

---

キャラクターデザイン：ドッペルさん（[Doppel Travel](https://doppeltravel.halito.dev/)）
