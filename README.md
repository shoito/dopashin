# ドパシン

ドパガキたちの進学塾。コンボ・XP・ボス戦・モンスター集めで楽しく続けながら、記憶に残る学び方（間隔反復・想起練習・インターリーブ）で本気で伸ばすゲーム型ドリルです。

- **今日のクエスト**：1日15問。忘れかけた問題を、思い出すのにちょうどいい日に出し直す（間隔反復）。単元をまぜて出す（インターリーブ）
- **成功するまで解き直し**：間違えた問題は少しあとでもう一度。翌日以降もくり返す
- **入力モード**：覚えてきたら選択肢を消して、自分で答えを入力（XP 2倍）
- **罠の見える化**：誤答は「符号の罠」「1/3の罠」などの名前つき。よくかかる罠を記録
- **図解**：数直線・座標平面・天びん・立体・年表・経度と時差・地震波などをSVGで
- **ゲーム要素**：レベルで進化する相棒、ワールドごとのボス戦、スキルの守護者、1日1回の宝箱、モンスター図鑑
- **おうちの人向けの記録**：学習カレンダー、習熟度、復習の予定、よくかかる罠

それぞれのしくみの根拠は [docs/learning-science.md](docs/learning-science.md) にまとめています。

公開先：GitHub Pages（`https://shoito.github.io/dopashin/`）

## コース

| フォルダ | コース | 状態 |
|---|---|---|
| `content/sho6/` | 小学6年の復習 | 予定 |
| `content/chu1/` | 中学1年（1年間の全範囲） | ✅ 5教科 |
| `content/chu2/` | 中学2年 | 予定 |
| `content/chu3/` | 中学3年 | 予定 |
| `content/juken/` | 高校受験 | 予定 |

`course.json` があるフォルダが自動でコースとして入口ページに並びます（`order` の小さい順）。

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
│     └─ banks/*.txt    問題集（1行1問）
├─ site/index.html      入口ページのテンプレート
├─ scripts/             ビルド
├─ tests/check.mjs      全問題の自動チェック
└─ dist/                ビルド結果（Pages と Artifact に使う1ファイルHTML）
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
- `V(Q(…), {q: 図, e: 図})`：問題（q）や解説（e）に図解をつける（`vLine` `vCoord` `vBalance` `vSector` `vSolid` `vBeaker` `vMeridian` `vEra` `vWave` `vDots`）
- `I(Q(…), 'played', {kb: 'text'})`：英単語などをキーボードで入力させる

## 新しいコースを足す（例：中2）

1. `content/chu2/course.json` を作る（`content/chu1/course.json` をまねる。`order` は 30）
2. `content/chu2/math/` などの教科フォルダを作り、`config.json` と `banks/` を置く
3. `config.json` の `storageKey` はコースごとに別の値にする（記録が混ざらないように）

小6の復習は `sho6`（`order` 10）、高校受験は `juken`（`order` 50）を予定しています。

## 手元で動かす

Node.js 26 以上が必要です（`.node-version` で指定）。依存パッケージはありません。

```sh
npm test        # 全問題を数千回つくって壊れた問題がないか確認
npm run build   # dist/ に1ファイルHTMLを書き出す
npx serve dist  # ブラウザで確認（任意の静的サーバーでOK）
```

`dist/` もコミットします。CI で `dist/` が最新かどうかを確認しています。

## 公開

- `main` に入ると GitHub Actions が `npm test` → `npm run build` → GitHub Pages へ公開
- 各教科の `dist/<course>/<subject>.html` は1ファイルで完結しているので、そのまま Claude の Artifact にも置ける
