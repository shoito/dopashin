// アプリのアイコンをまとめて作る。使い方：node scripts/icons.mjs <出力フォルダ>
// - app.svg / app-maskable.svg … 入口のアイコン。全教科の6色の光の前に、赤いマフラーのドッペルさん
// - <コース>-<教科>.svg … 教室ごとのアイコン。その教室の相棒＋教科の色＋漢字1文字（パソコンは「PC」。相棒は monsters.js の M_PET、教室は content/ から自動）
// - favicon.svg / fav/<コース>-<教科>.svg … タブ用。16pxでもわかるように、輪かくと目だけの絵
// SVG はブラウザで PNG・ICO に変換して site/ に置く：app 180（apple-touch-icon.png）・192・512、app-maskable 512、教室 180、favicon.ico は 16・32・48
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { courses, subjectConfig } from './lib.mjs';
const out = process.argv[2] || 'icons';
const ctx = vm.createContext({});
vm.runInContext(['core', 'monsters'].map(f => readFileSync(new URL(`../src/engine/${f}.js`, import.meta.url), 'utf8')).join('\n') + '\n;globalThis.x = { doppel, monLook, P_, DP_S, DP_TOP, DP_LOW, DP_IN, DP_COL };', ctx);
const { doppel, monLook, P_, DP_S, DP_TOP, DP_LOW, DP_IN, DP_COL } = ctx.x;

// 教科の色：[まん中, ふつう, はし, 影]。アプリの中の教科の色（config.json の background）と同じ色あい
const TONE = { math: ['#fff3ad', '#ffcf33', '#ff9a1f', '#a34a00'], english: ['#d9f6ff', '#5ec8ff', '#1f86e8', '#0d4a94'], science: ['#e6ffd9', '#74dd7e', '#1ea766', '#0a5a35'], social: ['#ffe9bd', '#ffa650', '#ef6426', '#93340a'], japanese: ['#ffe6f0', '#ff93bd', '#e0528f', '#8a2050'], music: ['#f4e4ff', '#bd90ff', '#7c4bd9', '#3f1d82'], art: ['#ffe9d6', '#ff8f7a', '#e0484f', '#861a25'], pe: ['#e0fff4', '#4fd9bb', '#0f9f90', '#04544c'], tech: ['#e5eaff', '#8fa2ff', '#4c5fdc', '#212d88'], basic: ['#f6ffd0', '#c9e84a', '#86b81c', '#47690a'] };
const ALL6 = ['#ffcf33', '#ff9a3d', '#ff6f9f', '#a57bff', '#3fb4ff', '#36cf8f'];
const LETTER = { math: '数', english: '英', science: '理', social: '社', japanese: '国', music: '音', art: '美', pe: '体', tech: '技', basic: 'PC' };
// 文字の形（Dela Gothic One のアウトライン、SIL Open Font License 1.1）。中心 0,0・大きさ 100
const KANJI = JSON.parse(readFileSync(new URL('./icons-kanji.json', import.meta.url), 'utf8'));

let n = 0; const uid = () => 'i' + (n++);
const svg = (size, defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><defs>${defs}</defs>${body}</svg>`;
const pt = (cx, cy, r, a) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
const wedge = (cx, cy, r, a, b) => `M${cx} ${cy}L${pt(cx, cy, r, a)}L${pt(cx, cy, r, b)}Z`;
const star = (x, y, s) => `<path d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z" fill="#fff"/>`;
// シールのような白いふちと、下に落ちる影
const sticker = (id, shade) => `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7"/><feComponentTransfer result="a"><feFuncA type="linear" slope="14" intercept="-2.2"/></feComponentTransfer><feOffset in="a" dy="12" result="o"/><feGaussianBlur in="o" stdDeviation="9" result="b"/><feFlood flood-color="${shade}" flood-opacity=".45"/><feComposite in2="b" operator="in" result="s"/><feFlood flood-color="#fff"/><feComposite in2="a" operator="in" result="w"/><feMerge><feMergeNode in="s"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
const burst = ([a, b, c]) => { const g = uid(), k = 12; return { defs: `<radialGradient id="${g}" cx=".5" cy=".46" r=".78"><stop stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`, body: `<rect width="512" height="512" fill="url(#${g})"/><path d="${[...Array(k)].map((_, i) => wedge(256, 250, 520, i / k * 2 * Math.PI + .12, (i + .5) / k * 2 * Math.PI + .12)).join('')}" fill="#fff" opacity=".28"/>` }; };
const wheel = () => { const g = uid(), c = [...ALL6, ...ALL6], w = 2 * Math.PI / 12; return { defs: `<radialGradient id="${g}" cx=".5" cy=".5" r=".6"><stop stop-color="#fff"/><stop offset=".62" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`, body: c.map((x, i) => `<path d="${wedge(256, 250, 520, i * w - 2.2, (i + 1.03) * w - 2.2)}" fill="${x}"/>`).join('') + `<rect width="512" height="512" fill="url(#${g})"/>` }; };

// ---- 入口のアイコンの主役：赤いマフラーを風になびかせるドッペルさん ----
const RED = '#d8463d', RED_D = '#a92f2c', RED_L = '#f0857a', RED_O = '#6e1f1c';
const scarfBand = (S, w) => { const [x, y, k] = S.nk; return `<g transform="translate(${x} ${y}) scale(${k} 1)">${P_('M-43 -12.5C-46.5 -14 -47.5 -8.5 -47 -6C-49 -3 -49 5 -45 9.4C-33 17.6 -16 21 0 21C16 21 33 17.6 45 9.4C49.5 5 50 -3 48 -6C49 -9 47.5 -14.5 43.5 -12.5C31 -2.6 14 1.8 0 1.8C-14 1.8 -31 -2.6 -43 -12.5Z', RED, RED_O, w)}${P_('M-46.5 3C-36 12.5 -18 17.4 0 17.4C18 17.4 36 12.5 46.5 3C47.5 6 46.5 8.4 45 9.4C33 17.6 16 21 0 21C-16 21 -33 17.6 -45 9.4C-46.5 8.4 -47.5 6 -46.5 3Z', RED_D)}${P_('M-40 -8.2C-28 1 -12 5 0 5C6 5 12 4.2 18 2.8', 'none', RED_L, 2)}${P_('M-47 -6C-44 -2.4 -41 0 -37 2M48 -6C45 -2.4 42 -.2 38 1.8', 'none', RED_O, 1.8)}</g>`; };
const scarfTails = w => P_('M98 80C112 82 120 92 133 89C146 86 152 95 168 90L165 107C152 110 144 102 132 105C118 108 108 96 96 94Z', RED_D, RED_O, w) + P_('M98 72C110 70 116 58 128 56C141 54 146 42 162 40L168 57C154 58 148 70 136 73C124 76 116 88 100 90Z', RED, RED_O, w) + P_('M106 75C115 72 121 64 131 62C141 60 148 50 158 47', 'none', RED_L, 2) + P_('M104 84C114 82 121 72 133 69', 'none', RED_D, 2.6);
const hero = () => {
  const S = DP_S.a, [b, d, l, ln] = DP_COL.navy, W = 2.6, id = uid(), line = 'M22 68' + DP_TOP.a + DP_LOW(0, 0) + 'Z', [e1, e2, ey] = S.eye;
  return { defs: `<clipPath id="${id}"><path d="${line}"/></clipPath><linearGradient id="${id}g" x1=".2" y1="0" x2=".75" y2="1"><stop stop-color="#41589a"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></linearGradient><radialGradient id="${id}e"><stop offset=".42" stop-color="#fff" stop-opacity=".95"/><stop offset=".62" stop-color="#cfe3ff" stop-opacity=".5"/><stop offset="1" stop-color="#9cc4ff" stop-opacity="0"/></radialGradient>`,
    body: scarfTails(W) + P_(line, d, ln, W) + `<g clip-path="url(#${id})"><path d="M22 68${DP_TOP.a}${DP_IN}" transform="translate(-3.6 -5)" fill="url(#${id}g)"/><path d="${S.arm}" fill="${b}"/><path d="M27 66C27 44 46 19 76 15.500" fill="none" stroke="${l}" stroke-width="4.2" stroke-linecap="round"/><path d="M27.4 76V72.600" stroke="${l}" stroke-width="4.2" stroke-linecap="round"/></g>`.replace(/(\.\d)00/g, '$1') + P_(line, 'none', ln, W)
      + [e1, e2].map(x => `<circle cx="${x}" cy="${ey}" r="18.4" fill="url(#${id}e)"/><circle cx="${x}" cy="${ey}" r="9" fill="#fff"/>`).join('') + scarfBand(S, W) };
};
const app = (k = 1) => { const w = wheel(), h = hero(), f = uid(), c = 256; return svg(512, w.defs + h.defs + sticker(f, '#1c1250'), `${w.body}<g transform="translate(${c} ${c}) scale(${k}) translate(${-c} ${-c})">${star(62, 86, 32)}${star(108, 36, 16)}<g filter="url(#${f})"><g transform="translate(246 276) rotate(-6) scale(4.05) translate(-65 -66)">${h.body}</g></g></g>`); };

// ---- 教室のアイコン ----
// 形ごとの [大きさ, 横, 縦]。和傘は横に広いので少し小さく、風呂敷は右下の文字にかくれるので左右を反転する
const FIT = { a: [4.0, 0, 4], t: [3.75, -4, 18], c: [3.35, 0, 44], b: [2.95, 24, 14], d: [3.75, 0, 6] };
const room = (course, subject) => {
  const { shape: s0, color, acc } = monLook(subjectConfig(course, subject).storageKey + '-pet', { stage: 3 }), has = a => acc.includes(a), shape = has('kasa') ? 'c' : s0, t = TONE[subject], bg = burst(t), f = uid();
  let [s, dx, dy] = FIT[shape]; if (has('wagasa') && shape !== 'b') { s *= .93; dx -= 26; dy += 18; }
  const flip = has('furoshiki'), right = has('wagasa') && shape === 'b', me = doppel({ raw: true, shape, color, acc, lx: 1.18, ek: 1.3 }), letter = course === 'sho6' && subject === 'math' ? '算' : LETTER[subject];
  const pic = `<g transform="translate(${244 + dx} ${262 + dy}) rotate(-5) scale(${(s / .64).toFixed(3)}) translate(-60 -58)">${me}</g>`;
  return svg(512, bg.defs + sticker(f, t[3]), `${bg.body}<g${flip ? ' transform="matrix(-1 0 0 1 512 0)"' : ''}>${star(right ? 452 : 62, 86, 32)}${star(right ? 406 : 108, 36, 16)}<g filter="url(#${f})">${pic}</g></g><g transform="translate(410 410)"><circle r="80" cy="8" fill="${t[3]}" opacity=".4"/><circle r="78" fill="#fff"/><circle r="66" fill="${t[2]}"/><path d="${KANJI[letter]}" transform="scale(.88)" fill="#fff"/></g>`);
};

// ---- タブ用（16pxでも見分けがつくように、線を太く、目を大きく） ----
const small = (shape, color, acc, bg) => {
  const S = DP_S[shape], big = shape === 'b', col = color === 'pink' ? ['#f0a3b6', '', '', '#7a3f55'] : DP_COL[color], [b, , , ln] = col, [e1, e2, ey] = S.eye, W = 6, r = uid();
  const line = big ? S.p(0, 0) : 'M22 68' + DP_TOP[shape] + DP_LOW(0, 0) + 'Z', body = shape === 'd' ? `<ellipse cx="66" cy="73" rx="56" ry="58.8" fill="${b}" stroke="${ln}" stroke-width="${W}"/>` : P_(line, b, ln, W);
  const hat = acc.includes('kasa') ? P_('M1 45C16 36 42 20 65 3C88 20 114 36 129 45C112 56 88 59 65 59C42 59 18 56 1 45Z', '#e6c567', '#6b4e19', W) : '', band = acc.includes('scarf') ? `<g transform="translate(${S.nk[0]} ${S.nk[1] + 5}) scale(${S.nk[2]} 1.12)">${P_('M-43 -12.5C-49 -8 -49 5 -45 9.4C-33 17.6 -16 21 0 21C16 21 33 17.6 45 9.4C50 5 49 -8 43.5 -12.5C31 -2.6 14 1.8 0 1.8C-14 1.8 -31 -2.6 -43 -12.5Z', '#e04a40', '#6e1f1c', 5)}</g>` : '';
  const [s, x, y] = { a: [.68, 65, 58], t: [.64, 67, 53], c: acc.includes('kasa') ? [.56, 65, 58] : [.66, 65, 64], b: [.54, 75, 72], d: [.59, 66, 66] }[shape], up = acc.includes('kasa') ? 6 : 0;
  return svg(64, `<clipPath id="${r}"><rect width="64" height="64" rx="14"/></clipPath>`, `<g clip-path="url(#${r})">${bg}<g transform="translate(32 33) scale(${s}) translate(${-x} ${-y})">${body}${hat}<circle cx="${e1}" cy="${ey + up}" r="${big ? 11.5 : 10.5}" fill="#fff"/><circle cx="${e2}" cy="${ey + up}" r="${big ? 11.5 : 10.5}" fill="#fff"/>${band}</g></g>`);
};
const flat = c => `<path d="M0 0H64V64H0Z" fill="${c}"/>`;

mkdirSync(join(out, 'fav'), { recursive: true });
const put = (f, s) => writeFileSync(join(out, f), s + '\n');
put('app.svg', app()); put('app-maskable.svg', app(.8)); put('favicon.svg', small('a', 'navy', ['scarf'], flat(ALL6[0])));
let k = 0;
for (const c of courses()) for (const s of c.subjects) { const l = monLook(subjectConfig(c.id, s).storageKey + '-pet', { stage: 3 }); put(`${c.id}-${s}.svg`, room(c.id, s)); put(`fav/${c.id}-${s}.svg`, small(l.acc.includes('kasa') ? 'c' : l.shape, l.color, l.acc, flat(TONE[s][1]))); k++; }
console.log(`${out}/ に、入口のアイコンと ${k} 教室ぶんを書き出しました`);
