// docs/learning-science.md の上部に並べる「学習法カード」（SVG）を作る
// 使い方：node scripts/doc-cards.mjs → docs/img/methods/<id>.svg
// 文言を直したら、このファイルを編集して作り直す（1行は全角16文字くらいまで）
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const CAT = {
  mem: { name: '記憶に残す', c: '#1f2f57', t: '#e6ebf5' },
  err: { name: '間違いから学ぶ', c: '#d9435a', t: '#fbe5e8' },
  und: { name: 'わかるようにする', c: '#b07d00', t: '#fff4d6', fill: '#f2b632' },
  mot: { name: '続ける・やる気', c: '#2f9e5b', t: '#e3f4ea' },
};
const N = '#1f2f57', Y = '#f2b632';

// 左の絵は src/engine/art-study.js（150×150）。アプリと同じ、ドッペルさんの絵を使う
const ctx = vm.createContext({});
vm.runInContext(['core', 'monsters', 'art', 'art-study'].map(f => readFileSync(new URL(`../src/engine/${f}.js`, import.meta.url), 'utf8')).join('\n') + '\n;globalThis.AR_ = AR;', ctx);
const ART = ctx.AR_.study;

const CARDS = [
  { id: 'recall', cat: 'mem', title: '想起練習', sub: 'テスト効果', big: true, what: ['見直すより、自分で', '思い出すほうが残る'], dopa: ['どの教科も「問題に答える」', '形で練習する'], src: 'Dunlosky ら 2013' },
  { id: 'spaced', cat: 'mem', title: '間隔反復', sub: '分散学習', big: true, what: ['忘れかけた頃に', 'もう一度思い出す'], dopa: ['今日のクエストが', 'ちょうどいい日に出し直す'], src: 'Cepeda ら 2006・Dunlosky ら 2013' },
  { id: 'relearn', cat: 'mem', title: '成功するまで再学習', sub: '', what: ['正解できるまで解き直し、', '日を変えてくり返す'], dopa: ['まちがえた問題は少しあとで', 'もう一度、翌日以降も'], src: 'Rawson & Dunlosky 2011, 2022' },
  { id: 'interleave', cat: 'mem', title: 'インターリーブ', sub: '交互練習', what: ['単元をまぜて解くと、', '解き方を選ぶ力がつく'], dopa: ['今日のクエストは', 'いろいろな単元をまぜて出す'], src: 'Rohrer ら 2020（中1数学）' },
  { id: 'produce', cat: 'mem', title: '書く・声に出す', sub: '再生・産出効果', what: ['選ぶより書くほうが、', '声に出すほうが覚える'], dopa: ['覚えてきたら選択肢を消して', '入力。英語は話して練習'], src: 'Kang ら 2007・MacLeod ら 2010' },
  { id: 'feedback', cat: 'err', title: 'すぐに正す', sub: '即時フィードバック', what: ['まちがいはその場で', '正しい答えにおきかえる'], dopa: ['正解 → 動く図 → ひとこと', 'の順ですぐ解説'], src: 'Butler & Roediger 2008' },
  { id: 'errex', cat: 'err', title: 'まちがい例から学ぶ', sub: '', what: ['まちがった答えの', 'どこが違うかを見つける'], dopa: ['誤答に「罠」の名前、', 'ハマりポイントの見破り'], src: 'Große & Renkl 2007・Adams ら 2014' },
  { id: 'hyper', cat: 'err', title: '自信ありのミス', sub: 'ハイパーコレクション', what: ['自信があったのに外すと、', '正解が強く記憶に残る'], dopa: ['答える前に「自信は？」、', '自信ありのミスは翌日も'], src: 'Butterfield & Metcalfe 2001' },
  { id: 'dual', cat: 'und', title: 'ことばと図', sub: '二重符号化', what: ['説明と図をいっしょに', '見るとわかりやすい'], dopa: ['図解、コマ送りの解説、', 'ショート'], src: 'Mayer 2009' },
  { id: 'fading', cat: 'und', title: 'お手本から自力へ', sub: '例題効果', what: ['はじめはお手本、慣れたら', '手助けを少しずつ減らす'], dopa: ['30秒レッスン、苦手教科', 'モードのヒント'], src: 'Sweller & Cooper 1985・Renkl & Atkinson 2003' },
  { id: 'mastery', cat: 'und', title: '土台から固める', sub: '完全習得学習', what: ['前の内容がわかってから', '次へ進む'], dopa: ['つまずき診断と', '自動さかのぼり'], src: 'Bloom 1968・Kulik ら 1990' },
  { id: 'doing', cat: 'und', title: '実際にやってみる', sub: '', what: ['読む・見るだけより、', '自分でやるほうが身につく'], dopa: ['「パソコンのきほん」で、', '本物のPCを動かすミッション'], src: 'Koedinger ら 2015' },
  { id: 'difficulty', cat: 'mot', title: 'ちょうどいい難しさ', sub: '望ましい困難', what: ['少し手ごたえがあるほうが', '記憶に残る'], dopa: ['正答率が8割前後になるよう', '問題を自動で調整'], src: 'Bjork & Bjork 2011・Wilson ら 2019' },
  { id: 'utility', cat: 'mot', title: '何に使えるか', sub: '有用性の気づき', what: ['生活とのつながりに', '気づくとやる気が続く'], dopa: ['「どこで使う？」と', '「きみなら何に使えそう？」'], src: 'Hulleman & Harackiewicz 2009' },
  { id: 'plan', cat: 'mot', title: 'いつやるか決める', sub: '実行意図', what: ['「いつ・どこで」を先に', '決めると実行しやすい'], dopa: ['「いつやる？」の約束'], src: 'Gollwitzer & Sheeran 2006' },
  { id: 'growth', cat: 'mot', title: 'のびると知る', sub: 'グロースマインドセット', what: ['能力は練習でのびる、と', '知ると挑戦しやすい'], dopa: ['まちがえたときの声かけ、', '過程をほめる'], src: 'Yeager ら 2019・Sisk ら 2018（効果は小さめ）' },
  { id: 'game', cat: 'mot', title: 'ゲームのしかけ', sub: 'ゲーミフィケーション', what: ['点数・レベル・ごほうびで', '続けやすくなる'], dopa: ['XP・コンボ・ボス戦・', '相棒・今日のミッション'], src: 'Sailer & Homner 2020（効果は小〜中）' },
];

const FONT = "'Hiragino Sans','Hiragino Kaku Gothic ProN','Noto Sans JP','Yu Gothic','Meiryo',sans-serif";
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// inline:true はアプリに埋めこむ用（id を使わず aria-label に。<style> はページ全体に効いてしまうので使わない）
// アプリ用：縦長（絵が上、文字が下）。スマホの幅でも文字が読める大きさになる。絵は data-mp の場所に、アプリの中でかく（game.js の mcArt）
function tallCard(k) {
  const c = CAT[k.cat], W = 400, H = 496;
  const label = `${k.title}${k.sub ? `（${k.sub}）` : ''}：${k.what.join('')}。ドパシンでは、${k.dopa.join('')}。根拠：${k.src}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" font-family="${FONT}" fill="${N}">
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="20" fill="#fff" stroke="#d8deea" stroke-width="2"/>
<path d="M1 21 Q1 1 21 1 H${W - 21} Q${W - 1} 1 ${W - 1} 21 V200 H1z" fill="${c.t}"/>
<rect x="14" y="16" width="${[...c.name].length * 13 + 18}" height="24" rx="12" fill="${c.fill || c.c}"/>
<text x="23" y="33" style="font-size:13px;font-weight:700;fill:${c.fill ? N : '#fff'}">${c.name}</text>
${k.big ? `<rect x="${W - 92}" y="16" width="74" height="26" rx="13" fill="${Y}"/><text x="${W - 55}" y="34" text-anchor="middle" style="font-size:14px;font-weight:800">効果大</text>` : ''}
<g transform="translate(125,42)" data-mp="${k.id}"></g>
<text x="24" y="246" style="font-size:28px;font-weight:800">${esc(k.title)}</text>
${k.sub ? `<text x="24" y="272" style="font-size:15px;fill:#4a5878">${esc(k.sub)}</text>` : ''}
${k.what.map((l, i) => `<text x="24" y="${312 + i * 29}" style="font-size:21px">${esc(l)}</text>`).join('')}
<rect x="24" y="364" width="104" height="24" rx="12" fill="${c.t}"/><text x="36" y="381" style="font-size:13px;font-weight:700;fill:${c.c}">ドパシンでは</text>
${k.dopa.map((l, i) => `<text x="24" y="${414 + i * 28}" style="font-size:20px;font-weight:700">${esc(l)}</text>`).join('')}
<text x="${W - 18}" y="${H - 14}" text-anchor="end" style="font-size:12px;fill:#8a97b3">${esc(k.src)}</text>
</svg>`;
}
export function card(k, { inline = false, tall = false } = {}) {
  if (tall) return tallCard(k);
  const c = CAT[k.cat], W = 600, H = 260;
  const label = `${k.title}${k.sub ? `（${k.sub}）` : ''}：${k.what.join('')}。ドパシンでは、${k.dopa.join('')}。根拠：${k.src}`;
  const titleW = [...k.title].length * 27;
  const head = inline
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" font-family="${FONT}" fill="${N}">`
    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d" font-family="${FONT}" fill="${N}">
<title id="t">${esc(k.title)}${k.sub ? `（${esc(k.sub)}）` : ''}</title>
<desc id="d">${esc(k.what.join(''))}。ドパシンでは、${esc(k.dopa.join(''))}。根拠：${esc(k.src)}</desc>`;
  return `${head}
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="20" fill="#fff" stroke="#d8deea" stroke-width="2"/>
<path d="M21 1 H170 V${H - 1} H21 Q1 ${H - 1} 1 ${H - 21} V21 Q1 1 21 1z" fill="${c.t}"/>
<rect x="14" y="16" width="${[...c.name].length * 13 + 18}" height="24" rx="12" fill="${c.fill || c.c}"/>
<text x="23" y="33" style="font-size:13px;font-weight:700;fill:${c.fill ? N : '#fff'}">${c.name}</text>
<g transform="translate(8,68)">${ART[k.id]()}</g>
<text x="194" y="56" style="font-size:27px;font-weight:800">${esc(k.title)}</text>
${k.sub ? `<text x="${194 + titleW + 10}" y="56" style="font-size:15px;fill:#4a5878">${esc(k.sub)}</text>` : ''}
${k.big ? `<rect x="${W - 92}" y="20" width="74" height="26" rx="13" fill="${Y}"/><text x="${W - 55}" y="38" text-anchor="middle" style="font-size:14px;font-weight:800">効果大</text>` : ''}
${k.what.map((l, i) => `<text x="194" y="${96 + i * 28}" style="font-size:20px">${esc(l)}</text>`).join('')}
<rect x="194" y="148" width="104" height="24" rx="12" fill="${c.t}"/><text x="206" y="165" style="font-size:13px;font-weight:700;fill:${c.c}">ドパシンでは</text>
${k.dopa.map((l, i) => `<text x="194" y="${198 + i * 26}" style="font-size:19px;font-weight:700">${esc(l)}</text>`).join('')}
<text x="${W - 18}" y="${H - 14}" text-anchor="end" style="font-size:12px;fill:#8a97b3">${esc(k.src)}</text>
</svg>
`;
}

export { CARDS, CAT };
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync('docs/img/methods', { recursive: true });
  for (const k of CARDS) writeFileSync(`docs/img/methods/${k.id}.svg`, card(k));
  console.log(`docs/img/methods/ に ${CARDS.length} 枚`);
}
