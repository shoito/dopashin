# ドパシン

ドパガキたちの進学塾。コンボ・XP・ボス戦・モンスター集めで楽しく続けながら、記憶に残る学び方（間隔反復・想起練習・インターリーブ）で本気で伸ばすゲーム型ドリルです。

<table>
<tr>
<td align="center"><img src="docs/img/home.png" width="190" alt="ホーム画面：相棒のたまご、今日のクエスト、つまずき診断"></td>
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

```mermaid
flowchart TD
  A["🏠 ホーム<br/>今日のクエスト 15問（5問×3ラウンド）"] --> B{"答える"}
  B -->|正解| C["XP・コンボ<br/>記憶カードが上の箱へ"]
  B -->|まちがい| D["罠の名前＋動く図で解説"]
  D --> E["少しあとで解き直し"]
  E -->|同じスキルで2回まちがい| F["🧱 土台にもどる<br/>前の章・下の学年を3問"]
  C --> G["次に出す日が決まる<br/>（間隔反復）"]
  E --> G
  F --> G
  G --> H["📅 その日の今日のクエストにまた出る"]
  H --> A
```

## できること

### 毎日の学び

- **今日のクエスト**：1日15問。忘れかけた問題を、思い出すのにちょうどいい日に出し直す（間隔反復）。単元をまぜて出す（インターリーブ）
- **成功するまで解き直し**：間違えた問題は少しあとでもう一度。翌日以降もくり返す
- **入力モード**：覚えてきたら選択肢を消して、自分で答えを入力（XP 2倍）
- **用語を書いて答える**：短い用語の答えは、覚えてきたら自分で書く（ひらがな・カタカナ・1文字ちがいに寛容、ヒント・選択肢への切りかえあり）
- **30秒レッスン**：スキルごとに要点3つ＋例題。新しいスキルの最初（1回に2つまで・スキップ可）、ワールド画面の「まなぶ」、2回続けて間違えたときに出る
- **今日のミッション**と「いつやる？」の約束：毎日3つの小目標と、勉強する時間を先に決める

1問1問は「記憶カード」になり、9つの箱を行き来します。正解すると次の箱へ進み（すばやく正解したら2つ進む）、次に出るまでの日数がのびます。まちがえると箱1（翌日）にもどります。

```mermaid
flowchart TD
  subgraph week["はじめの1週間"]
    direction LR
    B0["箱0<br/>今日"] --> B1["箱1<br/>1日後"] --> B2["箱2<br/>2日後"] --> B3["箱3<br/>4日後"]
  end
  subgraph long["長く覚える"]
    direction LR
    B4["箱4<br/>7日後"] --> B5["箱5<br/>14日後"] --> B6["箱6<br/>30日後"] --> B7["箱7<br/>60日後"] --> B8["箱8<br/>120日後"]
  end
  week --> long
  classDef sel fill:#fff4d6,stroke:#e0a800,color:#333
  classDef inp fill:#dff5ec,stroke:#2e9d6f,color:#333
  class B0,B1 sel
  class B2,B3,B4,B5,B6,B7,B8 inp
```

<sub>黄色の箱は選んで答え、緑の箱からは選択肢なしで自分で書いて答えます（入力モード）。どの箱でも、まちがえたら箱1（翌日）にもどります。</sub>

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
- **苦手教科モード**（設定）：やさしめのところから始め、お手本（にた問題の解き方）→ とちゅうまでの手順のヒント → 自力、と手助けをだんだん減らす
- **この教科ってどんな教科？**（5教科）：積み上げ型・4分野型など教科の性格と、気をつけること・こうするといいことを図で見せる（`content/subjects.json`）。5教科くらべつき

```mermaid
flowchart TD
  S["🩺 つまずき診断<br/>やさしい順に10〜15問"] --> G["見つかった土台のつまずき"]
  W["同じスキルで2回まちがい"] --> P["前提のうち<br/>いちばん弱いスキル"]
  G --> Q["今日のクエストに<br/>少しずつまぜる"]
  P --> R["その場で3問はさむ"]
  Q --> C{"3問以上で8割正解<br/>または★2"}
  R --> C
  C -->|クリア| OK["✅ 土台クリア！<br/>元のスキルへ"]
  C -->|まだ| Q
```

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

教室は1つのHTMLファイルにまとまっているので、ダウンロードすればインターネットにつながなくても動きます。ふだんは GitHub Pages、学校のPCでは次のダウンロード版、という使い分けができます。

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

まとめてほしいときは、リポジトリのページの「Code」→「Download ZIP」でダウンロードし、展開した `dist` フォルダの中のファイルを開きます（`dist/<コース>/<教科>.html`）。

気をつけること

- **記録はそのPCのブラウザに保存されます。** iPad（GitHub Pages）の記録とは別々です。続きから遊ぶには、同じPC・同じブラウザで開いてください
- **入口ページ（`dist/index.html`）は1つだけダウンロードしても教科に進めません。** 教科のファイルを直接開いてください
- **問題が増えたら、ファイルをダウンロードし直してください。** 同じPC・同じブラウザなら、記録はそのまま引きつがれます
- インターネットにつながっていないときや、学校のネットワークで外部の文字（Webフォント）が読めないときは、ふつうの文字で表示されます。英語の読み上げはPCに入っている声を使います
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

```mermaid
flowchart LR
  s6["小6の復習"] --> c1["中学1年"] --> c2["中学2年"] --> c3["中学3年"] --> jk["高校受験<br/>分野別の総復習＋入試実戦"]
  jt["実技4教科<br/>音楽・美術・保健体育・技術家庭"]
```

矢印は学ぶ順番です。数学と英語では、下の学年がそのまま上の学年の「土台」になります（つまずき診断・自動さかのぼりで使う）。

`course.json` があるフォルダが自動でコースとして入口ページに並びます（`order` の小さい順）。

中1〜中3は、つくば市（第7採択地区）が令和7年度から使っている教科書の章立て・単元の順に合わせています：数学＝東京書籍『新編 新しい数学』、英語＝東京書籍『NEW HORIZON English Course』、国語＝東京書籍『新編 新しい国語』、理科＝啓林館『未来へひろがるサイエンス』、社会＝帝国書院『中学生の地理・歴史・公民』。範囲は平成29年告示の学習指導要領で照合し、教科書の本文は使わずにオリジナルの問題を作っています。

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
│  ├─ monsters.js       キャラクター（SVG で自動生成）
│  └─ game.js           間隔反復・今日のクエスト・ボス戦・図鑑・記録など
├─ content/<course>/
│  ├─ course.json       コース名・並び順・教科の一覧
│  └─ <subject>/
│     ├─ config.json    教科名・色・称号・ワールド構成
│     ├─ generators.js  数字が毎回変わる問題（なければ省略可）
│     ├─ lessons.js     スキルごとの30秒レッスン（全スキル必須。テストで確認）
│     └─ banks/*.txt    問題集（1行1問）
├─ site/index.html      入口ページのテンプレート
├─ site/quest.html      成績アップ・クエスト（勉強のしかたを体験する1ページ。dist/quest.html にそのままコピー）
├─ scripts/             ビルド
├─ tests/check.mjs      全問題の自動チェック
└─ dist/                ビルド結果（GitHub Pages で公開する1ファイルHTML）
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
- `config.json` の `include`：ほかのコースの図解ファイルを共有する（例 `"chu1/math/visuals.js"`）
- 以前からの図解部品（`vLine` `vCoord` `vBalance` `vSector` `vSolid` `vBeaker` `vMeridian` `vEra` `vWave` `vDots`）
- `I(Q(…), 'played', {kb: 'text'})`：英単語などをキーボードで入力させる

## 新しいコースを足す（例：中3）

1. `content/chu3/course.json` を作る（`content/chu2/course.json` をまねる。`order` は 40）
2. `content/chu3/math/` などの教科フォルダを作り、`config.json` と `banks/` を置く
3. `config.json` の `storageKey` はコースごとに別の値にする（記録が混ざらないように）
4. ほかのコースの図解を使うときは `include` に入れる。画面の部品（`src/engine/game.js`）と同じ名前の `const` を作るとページが動かなくなるので、`npm test` が知らせます

5. ワールドごとの「どこで使う？」を `content/<course>/why.json` に書く（ないと `npm test` が知らせます）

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
npm test        # 全問題を数千回つくって壊れた問題がないか確認
npm run build   # dist/ に1ファイルHTMLを書き出す
npx serve dist  # ブラウザで確認（任意の静的サーバーでOK）
```

`dist/` もコミットします。CI で `dist/` が最新かどうかを確認しています。

## 公開

- `main` に入ると GitHub Actions が `npm test` → `npm run build` → GitHub Pages へ公開

---

キャラクターデザイン：ドッペルさん（[Doppel Travel](https://doppeltravel.halito.dev/)）
