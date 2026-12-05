# ドパシン

ドパガキたちの進学塾。コンボ・XP・★でドーパミンを出しながら、中学の勉強を本気で進めるゲーム型ドリルです。

- 4択と並べかえで、1問ごとにすぐ正解・不正解がわかる
- 誤答は「中学生が実際にやりがちなミス」から作っている
- 間違えると、その場で解き方の手順が出る
- 正答率の低い単元ほど多く出る（苦手つぶしモードもある）
- 計算問題は数字が毎回変わる。問題集は全問をシャッフルして出す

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
│  ├─ core.js           問題をつくる共通の道具（Q, L, bank など）
│  └─ game.js           画面の切替・コンボ・XP・記録・並べかえ・読み上げ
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
