import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CARDS as MCARDS, card as mcard } from './doc-cards.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const json = p => JSON.parse(read(p));

// content/ の下にある course.json を持つフォルダがコース（chu1, chu2, chu3, juken …）
export function courses() {
  const dir = join(ROOT, 'content');
  return readdirSync(dir, { withFileTypes: true })
    .filter(d => d.isDirectory() && existsSync(join(dir, d.name, 'course.json')))
    .map(d => ({ id: d.name, ...json(`content/${d.name}/course.json`) }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function subjectConfig(course, subject) {
  return json(`content/${course}/${subject}/config.json`);
}

// 教科の問題データ部分の JavaScript（core + generators + banks + ワールド構成）
export function subjectScript(course, subject) {
  const base = `content/${course}/${subject}`;
  const cfg = subjectConfig(course, subject);
  const gen = existsSync(join(ROOT, base, 'generators.js')) ? read(`${base}/generators.js`) : '';
  // include：ほかのコースの図解などを共有する（例 "chu1/science/visuals.js"）
  const inc = (cfg.include || []).map(p => read(`content/${p}`)).join('\n');
  const vis = inc + '\n' + (existsSync(join(ROOT, base, 'visuals.js')) ? read(`${base}/visuals.js`) : '');
  // modules：ほかの学年の問題（generators・lessons など）を関数で包んで読みこむ（ブロックだと function 宣言が外へもれるため）。
  // 名前の衝突を避け、スキルIDに接頭辞（例 c1-）を付ける。高校受験の総復習で使う
  const bankCall = (dir, b) => `bank(${JSON.stringify(b.id)},${JSON.stringify(b.name)},${JSON.stringify(read(`content/${dir}/banks/${b.id}.txt`))},${JSON.stringify(b.lead || '')},${JSON.stringify(b.era ? { era: b.era } : {})});`;
  const modJs = m => {
    const bk = m.banksFrom ? (json(`content/${m.banksFrom}/config.json`).banks || []).map(b => bankCall(m.banksFrom, b)).join('\n') : '';
    const gen = m.files.map(f => read(`content/${f}`)).join('\n');
    const les = (m.lessons || []).map(f => read(`content/${f}`)).join('\n');
    const ex = topNames(gen).filter(n => !RESERVED.has(n)).map(n => `${JSON.stringify(n)}:typeof ${n}!=='undefined'?${n}:void 0`).join(',');
    // 名前の公開は generators の直後（lessons や図解が別ファイルの関数を使うため）
    return `__snap();(()=>{const SK=__px(${JSON.stringify(m.prefix)});\n${gen}\n;__ex({${ex}});\n${bk}\n${les}\n})();__pre(${JSON.stringify(m.prefix)});`;
  };
  // after：その教科の問題のあとに読みこむ（下の学年の「土台」。教科自身の名前を先に作っておくため）
  const mods = (cfg.modules || []).filter(m => !m.after).map(modJs).join('\n');
  const modsAfter = (cfg.modules || []).filter(m => m.after).map(modJs).join('\n');
  const modHelp = cfg.modules ? "const __px=p=>new Proxy(SK,{get:(t,k)=>t[p+'-'+k]??t[k],set:(t,k,v)=>{t[k]=v;return true}});const __ex=o=>{for(const k in o)if(o[k]!==undefined&&!(k in globalThis))globalThis[k]=o[k]};" + "let __S0;const __snap=()=>{__S0=new Map(Object.entries(SK))};const __pre=p=>{for(const k of Object.keys(SK))if(!__S0.has(k)||__S0.get(k)!==SK[k]){const s=SK[k],n=p+'-'+k;if(__S0.has(k))SK[k]=__S0.get(k);else delete SK[k];if(s.keys)s.keys=s.keys.map(x=>n+x.slice(k.length));SK[n]=s}};" : '';
  const les = existsSync(join(ROOT, base, 'lessons.js')) ? read(`${base}/lessons.js`) : '';
  const mis = hasMissions(course, subject) ? read(`${base}/missions.js`) : '';
  const banks = (cfg.banks || []).map(b => {
    const opt = b.era ? { era: b.era } : {};
    return `bank(${JSON.stringify(b.id)},${JSON.stringify(b.name)},${JSON.stringify(read(`${base}/banks/${b.id}.txt`))},${JSON.stringify(b.lead || '')},${JSON.stringify(opt)});`;
  }).join('\n');
  return [
    read('src/engine/core.js'),
    read('src/engine/viz.js'),
    read('src/engine/monsters.js'),
    read('src/engine/art.js'),
    read('src/engine/art-study.js'),
    vis,
    modHelp,
    mods,
    gen,
    banks,
    les,
    mis,
    modsAfter,
    existsSync(join(ROOT, `content/shorts/${subject}.js`)) ? read(`content/shorts/${subject}.js`) : '',
    `const CONFIG=${JSON.stringify({ storageKey: cfg.storageKey, titles: cfg.titles, dailyGoal: cfg.dailyGoal || 15, speech: !!cfg.speech, exam: !!cfg.exam, noTest: cfg.test === false, pre: cfg.pre || {}, diag: cfg.diag || [], ...natureOf(subject, cfg.name, course), waza: cfg.exam ? wazaOf(course, subject) : null })};`,
    `const MCARDS=${JSON.stringify(MCARDS.map(k => mcard(k, { tall: true })))};`,
    `const W=${JSON.stringify(withWhy(course, subject, cfg.worlds))};`,
    'const ALL=W.flatMap(w=>w.sk);const colOf=id=>W.find(w=>w.sk.includes(id)).col;',
  ].join('\n');
}

// PCミッション（missions.js）がある教室か
export const hasMissions = (course, subject) => existsSync(join(ROOT, `content/${course}/${subject}/missions.js`));

// 画面の部品（game.js と、その中に差しこむ部品）。pcm.js は PCミッションがある教室だけに入れる
export function gameScript(course, subject) {
  const part = f => read(`src/engine/${f}.js`);
  return part('game').replace('//@SHORTS@', () => part('shorts')).replace('//@NAV@', () => part('nav')).replace('//@ADV@', () => part('adv')).replace('//@VER@', () => part('ver')).replace('//@PCM@', () => hasMissions(course, subject) ? part('pcm') : '').replaceAll('@@ISLE@@', isleV());
}

// ページの頭に入れるアイコンと、リンクを送ったときに出るカード（OGP）。up は、そのページから見た dist/ の場所
const SITE = 'https://shoito.github.io/dopashin/';
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const svgUri = s => 'data:image/svg+xml,' + s.trim().replace(/%/g, '%25').replace(/"/g, "'").replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E');
const headTags = ({ up = '', path, title, desc, icon = 'apple-touch-icon.png', fav = up + 'favicon.svg', app = false }) => [
  `<link rel="icon" href="${up}favicon.ico" sizes="32x32"><link rel="icon" type="image/svg+xml" href="${fav}"><link rel="apple-touch-icon" href="${up}${icon}">${app ? `<link rel="manifest" href="${up}manifest.webmanifest">` : ''}`,
  `<meta name="description" content="${esc(desc)}">`,
  `<meta property="og:type" content="website"><meta property="og:site_name" content="ドパシン"><meta property="og:locale" content="ja_JP"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${path}"><meta property="og:image" content="${SITE}ogp.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="ドパシン。オモイダス島を走るドッペルさんたち"><meta name="twitter:card" content="summary_large_image">`,
].join('\n');

export function buildSubject(course, subject) {
  const c = courses().find(x => x.id === course);
  const cfg = subjectConfig(course, subject);
  const script = subjectScript(course, subject) + '\n//--UI--\n' + gameScript(course, subject);
  const vars = {
    HEAD: headTags({ up: '../', path: `${course}/${subject}.html`, title: `ドパシン ${cfg.name} ${c.short}`, desc: cfg.desc || `${c.name}の${cfg.name}。1日15問、忘れる前に思い出すから、ちゃんと残る。ゲーム型の学習ドリル。`,
      icon: `icons/${course}-${subject}.png`, fav: svgUri(read(`site/icons/fav/${course}-${subject}.svg`)) }),
    SUBJECT: cfg.name, COURSE: c.name, COURSE_SHORT: c.short, TAGLINE: cfg.tagline,
    BG: cfg.background, MATH_SIZE: cfg.mathSize, STYLE: read('src/engine/style.css') + read('src/adv3d/adv3d.css') + (hasMissions(course, subject) ? read('src/engine/pcm.css') : ''), SCRIPT: script,
  };
  return read('src/engine/template.html').replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in vars)) throw new Error(`template: unknown {{${k}}}`);
    return vars[k];
  });
}

// オモイダス島（3D）：three.js（src/vendor）とゲーム本体を1つのファイルにまとめる。各教室は必要になったときだけ読みこむ
// 中身から作った印（@@ISLE@@）を、3Dのデータと各教室のページの両方に入れて、版のちがいに気づけるようにする
export const sha = s => createHash('sha1').update(s).digest('hex').slice(0, 10);
const isleSrc = () => read('src/vendor/three-r188.min.js') + '\n(()=>{\n' + readdirSync(join(ROOT, 'src/adv3d')).filter(f => f.endsWith('.js')).sort().map(f => read(`src/adv3d/${f}`)).join('\n') + '\n})();\n';
let isleHash; const isleV = () => isleHash ??= sha(isleSrc());
export const buildAdv3D = () => isleSrc().replaceAll('@@ISLE@@', isleV());

// 成績アップ・クエスト：絵はアプリと同じ絵のセット（art.js・art-study.js）を読みこんで使う
export function buildQuest() {
  const art = "const AR=(()=>{const hash=s=>'0';" + ['monsters', 'art', 'art-study'].map(f => read(`src/engine/${f}.js`)).join('\n') + ';return AR})();';
  return read('site/quest.html').replace('/*{{ART}}*/', () => art)
    .replace('{{HEAD}}', () => headTags({ path: 'quest.html', title: '成績アップ・クエスト｜ドパシン', desc: '勉強のしかたを、ゲームで体験する1ページ。忘れにくい覚え方と、本番で点をとるワザ。' }));
}

// 入口ページ：公開中のコース（content/）と準備中のコース（site/plan.json）を並べる
export function buildPortal() {
  const live = courses().map(c => ({
    id: c.id, name: c.name, tab: c.tab, order: c.order ?? 99,
    subjects: c.subjects.map(s => {
      const cfg = subjectConfig(c.id, s);
      return { id: s, name: cfg.name, tagline: cfg.tagline, bg: cfg.background, key: cfg.storageKey };
    }),
  }));
  const planned = json('site/plan.json').filter(p => !live.some(c => c.id === p.id)).map(p => ({ ...p, subjects: [] }));
  const data = { courses: [...live, ...planned].sort((a, b) => a.order - b.order) };
  const vars = { DATA: JSON.stringify(data), ENGINE: read('src/engine/core.js') + read('src/engine/monsters.js') + read('src/engine/art.js'), VER: read('src/engine/ver.js'),
    HEAD: headTags({ path: '', title: 'ドパシン｜ドパガキたちの進学塾', desc: '1日5分、ゲームみたいに。忘れる前に思い出すから、ちゃんと残る。中学生向けのゲーム型学習ドリル。', app: true }) };
  return read('site/index.html').replace(/\{\{(DATA|ENGINE|HEAD|VER)\}\}/g, (_, k) => vars[k]);
}

const RESERVED = new Set(['true', 'false', 'null', 'undefined', 'this', 'new', 'return', 'typeof']);
// ブロックの一番外側で宣言された名前（const/let/function）を拾う（modules で外へ公開するため）
export function topNames(src) {
  const out = new Set(); let d = 0, i = 0, q = null;
  const re = /^(?:const|let|var|function\*?|class)\s+/;
  while (i < src.length) {
    const c = src[i];
    if (q) { if (c === '\\') { i += 2; continue; } if (c === q) q = null; else if (q === '`' && c === '$' && src[i + 1] === '{') { /* テンプレート内の式は浅く扱う */ } i++; continue; }
    if (c === '/' && src[i + 1] === '/') { i = src.indexOf('\n', i); if (i < 0) break; continue; }
    if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i) + 2; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; i++; continue; }
    if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--;
    if (d === 0 && (i === 0 || /[\s;]/.test(src[i - 1]))) {
      const m = re.exec(src.slice(i, i + 20));
      if (m) {
        const isDecl = !m[0].startsWith('function') && !m[0].startsWith('class');
        let j = i + m[0].length; const n = /^[A-Za-z_$][\w$]*/.exec(src.slice(j)); if (n) out.add(n[0]);
        if (isDecl) { // const a=..., b=... の2つ目以降
          let k = j, dd = 0, qq = null;
          for (; k < src.length; k++) { const ch = src[k];
            if (qq) { if (ch === '\\') { k++; continue; } if (ch === qq) qq = null; continue; }
            if (ch === '"' || ch === "'" || ch === '`') { qq = ch; continue; }
            if ('([{'.includes(ch)) dd++; else if (')]}'.includes(ch)) dd--;
            else if (dd === 0 && (ch === ';' || ch === '\n')) break;
            else if (dd === 0 && ch === ',') { const n2 = /^\s*([A-Za-z_$][\w$]*)\s*=/.exec(src.slice(k + 1)); if (n2) out.add(n2[1]); }
          }
        }
      }
    }
    i++;
  }
  return [...out];
}

// content/<course>/why.json：ワールドごとの「どこで使う？」{ 教科: { ワールドID: [見出し, 説明, [選択肢…]] } }
function withWhy(course, subject, worlds) {
  const p = `content/${course}/why.json`;
  if (!existsSync(join(ROOT, p))) return worlds;
  const m = (json(p)[subject]) || {};
  return worlds.map(w => m[w.id] ? { ...w, why: { t: m[w.id][0], s: m[w.id][1], u: m[w.id][2] } } : w);
}

// content/<course>/waza.json：受験コースの「本番のワザ」（共通のワザ＋教科ごとの入試の形とワザ）
function wazaOf(course, subject) {
  const p = `content/${course}/waza.json`;
  if (!existsSync(join(ROOT, p))) return null;
  const all = json(p), s = all.subjects[subject];
  return s ? { fmt: s.fmt, vis: s.vis, tips: s.tips, common: all.common, src: all.src, time: all.time, points: all.points } : null;
}

// content/subjects.json：5教科それぞれが「どんな教科か」（積み上げ型など）。教科の画面で子ども向けに見せる
const SUBJ_NAMES = { math: '数学', english: '英語', science: '理科', social: '社会', japanese: '国語' };
let COURSE_NOW = null;
function natureOf(subject, name, course) {
  COURSE_NOW = course;
  const all = json('content/subjects.json');
  if (!all[subject]) return {};
  const natAll = Object.entries(all).map(([k, v]) => ({ k, name: SUBJ_NAMES[k], type: v.type, stack: v.stack, memo: v.memo }));
  // ハマりポイント（数学・英語）：「学年:スキルID」を、この教室でのスキルID に直して渡す（下の学年は s6- / c1- などの接頭辞）
  const own = { sho6: 's6', chu1: 'c1', chu2: 'c2', chu3: 'c3' }[COURSE_NOW] || null;
  const local = g => { const [gr, s] = g.split(':'); return gr === own ? s : gr + '-' + s; };
  const pits = (json('content/pitfalls.json')[subject] || []).map(p => ({ ...p, skills: p.skills.map(local) }));
  return { subj: subject, subjName: name, nature: all[subject], natAll, pits, grade: own };
}
