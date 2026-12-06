// つまずき診断・自動さかのぼり用の設定を、数学と英語の config.json に書きこむ。使い方：node scripts/base.mjs
//  - pre ：スキル → 土台になるスキル（同じ学年の前の章と、下の学年）
//  - diag：つまずき診断で1問ずつ出すスキル（やさしい順）
//  - 土台ワールド：下の学年の問題を modules で読みこみ、ふだんは出さず、診断やさかのぼりで使う
// スキルの書き方は「学年:スキルID」（s6 = 小6, c1〜c3 = 中1〜中3）
import fs from 'node:fs';

const PRE = {
  math: {
    'c1:soin': ['s6:yaku'], 'c1:pn-add': ['s6:f-mix'], 'c1:pn-mul': ['c1:pn-add', 's6:f-mul', 's6:f-div'], 'c1:pn-pow': ['c1:pn-mul'],
    'c1:pn-ord': ['c1:pn-mul', 'c1:pn-pow'], 'c1:pn-abs': ['c1:pn-add'],
    'c1:ex-sim': ['c1:pn-add', 's6:moji'], 'c1:ex-dist': ['c1:ex-sim', 'c1:pn-mul'], 'c1:ex-sub': ['c1:pn-ord', 's6:moji'],
    'c1:ex-word': ['s6:moji', 's6:wari', 's6:spd'], 'c1:futo': ['c1:ex-word'],
    'c1:eq-basic': ['c1:ex-sim', 'c1:pn-mul'], 'c1:eq-both': ['c1:eq-basic'], 'c1:eq-paren': ['c1:eq-both', 'c1:ex-dist', 's6:f-mul'],
    'c1:eq-ratio': ['c1:eq-basic', 's6:hi-x'], 'c1:eq-word': ['c1:eq-both', 'c1:ex-word'],
    'c1:pr-a': ['s6:prop6', 'c1:eq-basic'], 'c1:pr-inv': ['s6:prop6', 'c1:pn-mul'], 'c1:pr-quad': ['c1:pn-abs'],
    'c1:pr-graph': ['c1:pr-a', 'c1:pr-quad'], 'c1:pr-use': ['c1:pr-a', 'c1:pr-inv'],
    'c1:sector': ['s6:circle', 's6:f-mul'], 'c1:solid': ['s6:vol'], 'c1:data': ['s6:avg'], 'c1:ruiseki': ['c1:data', 's6:wari'],
    'c2:poly-as': ['c1:ex-sim', 'c1:ex-dist'], 'c2:poly-k': ['c1:ex-dist'], 'c2:poly-frac': ['c2:poly-k', 's6:f-mix'],
    'c2:mono': ['c1:pn-pow', 'c1:pn-mul'], 'c2:atai': ['c1:ex-sub', 'c2:mono'], 'c2:henkei': ['c1:eq-basic'],
    'c2:ren-ka': ['c1:eq-both', 'c2:poly-as'], 'c2:ren-dai': ['c2:ren-ka', 'c1:ex-dist'], 'c2:ren-word': ['c2:ren-ka', 'c1:eq-word'],
    'c2:lf-rate': ['c1:pr-a'], 'c2:lf-shiki': ['c2:lf-rate', 'c2:ren-ka'], 'c2:lf-graph': ['c2:lf-shiki', 'c1:pr-graph'],
    'c2:lf-cross': ['c2:ren-ka', 'c2:lf-shiki'], 'c2:lf-use': ['c2:lf-shiki'],
    'c2:kaku-tri': ['c2:kaku-heiko'], 'c2:kaku-poly': ['c2:kaku-tri'], 'c2:kaku-boom': ['c2:kaku-tri'], 'c2:nitou': ['c2:kaku-tri'], 'c2:pgram': ['c2:kaku-heiko'],
    'c2:prob': ['s6:baai'], 'c2:prob2': ['c2:prob'], 'c2:hako': ['c1:data'],
    'c3:tenkai': ['c2:poly-k', 'c2:mono'], 'c3:insu': ['c3:tenkai'], 'c3:insu2': ['c3:insu'], 'c3:kufu': ['c3:tenkai'],
    'c3:heiho': ['c1:pn-pow'], 'c3:rcalc': ['c3:heiho'], 'c3:yuri': ['c3:rcalc'], 'c3:rsize': ['c3:heiho'],
    'c3:niji-k': ['c3:insu', 'c1:eq-basic'], 'c3:niji-h': ['c3:heiho', 'c3:niji-k'], 'c3:niji-f': ['c3:niji-h', 'c3:rcalc'], 'c3:niji-w': ['c3:niji-k', 'c1:eq-word'],
    'c3:ax2-val': ['c1:pr-a', 'c1:pn-pow'], 'c3:ax2-rate': ['c3:ax2-val', 'c2:lf-rate'], 'c3:ax2-range': ['c3:ax2-val'], 'c3:ax2-graph': ['c3:ax2-val'], 'c3:ax2-line': ['c3:ax2-val', 'c2:lf-cross'],
    'c3:soji': ['c1:eq-ratio'], 'c3:heikosen': ['c3:soji'], 'c3:chuten': ['c3:heikosen'], 'c3:menseki': ['c3:soji'],
    'c3:enshu': ['c2:nitou', 'c2:kaku-tri'], 'c3:sanhei': ['c3:heiho'], 'c3:tokubetsu': ['c3:sanhei', 'c3:rcalc'],
    'c3:kyori': ['c3:sanhei', 'c1:pr-quad'], 'c3:rittai3': ['c3:sanhei', 'c1:solid'], 'c3:hyohon': ['c1:eq-ratio'],
  },
  english: {
    'c1:be': ['s6:like'], 'c1:do': ['c1:be', 's6:like'], 'c1:beordo': ['c1:be', 'c1:do'], 'c1:can': ['s6:can6', 'c1:do'],
    'c1:wh': ['c1:be', 'c1:do', 's6:where'], 'c1:wh2': ['c1:wh', 's6:when6'], 'c1:pl': ['s6:word'], 'c1:imp': ['c1:do'],
    'c1:3s': ['c1:do'], 'c1:pron': ['c1:be'], 'c1:ing': ['s6:phon'], 'c1:prog': ['c1:be', 'c1:ing'],
    'c1:pform': ['s6:went'], 'c1:did': ['c1:pform', 'c1:do'], 'c1:was': ['c1:be'], 'c1:pprog1': ['c1:prog', 'c1:was'],
    'c1:there1': ['c1:be', 'c1:pl'], 'c1:want1': ['s6:want'], 'c1:mean': ['c1:beordo'], 'c1:order': ['c1:beordo'],
    'c2:will': ['c1:be', 'c1:did'], 'c2:tense': ['c2:will', 'c1:did', 'c1:prog'], 'c2:irr': ['c1:pform'], 'c2:svoo': ['c1:do'],
    'c2:conj': ['c1:do'], 'c2:conj2': ['c2:conj'], 'c2:toinf': ['c1:want1', 'c1:do'], 'c2:touse': ['c2:toinf'],
    'c2:modal': ['c1:can'], 'c2:ger': ['c1:ing'], 'c2:qto2': ['c2:toinf'], 'c2:comp': ['c2:cmpf', 'c1:be'],
    'c2:passive': ['c2:irr', 'c1:be'], 'c2:pprog': ['c1:prog', 'c1:was'], 'c2:there': ['c1:there1'],
    'c3:pp3': ['c2:irr'], 'c3:perf': ['c3:pp3', 'c1:did'], 'c3:puse': ['c3:perf'], 'c3:pprog': ['c3:perf', 'c1:prog'],
    'c3:genkei': ['c2:toinf'], 'c3:kansetsu': ['c1:wh', 'c1:did'], 'c3:futei3': ['c2:toinf'],
    'c3:bunshi': ['c2:passive', 'c1:prog'], 'c3:kankei': ['c1:pron', 'c1:3s'], 'c3:join': ['c3:kankei'],
    'c3:katei': ['c1:was', 'c1:can'], 'c3:katei3b': ['c3:katei'],
  },
};
// 土台ワールドに入れるスキル（診断・さかのぼりで使うものは自動で足す）
const BASE = {
  math: {
    s6: ['f-mul', 'f-div', 'f-mix', 'yaku', 'wari', 'hi-x', 'spd', 'moji', 'prop6', 'circle', 'vol', 'avg', 'baai'],
    c1: ['pn-add', 'pn-mul', 'pn-ord', 'ex-sim', 'ex-dist', 'ex-sub', 'eq-basic', 'eq-both', 'eq-paren', 'eq-word', 'pr-a', 'pr-graph', 'data'],
    c2: ['poly-as', 'poly-k', 'mono', 'henkei', 'ren-ka', 'ren-word', 'lf-rate', 'lf-shiki', 'kaku-tri', 'godo', 'prob'],
  },
  english: {
    s6: ['abc', 'phon', 'word', 'like', 'can6', 'want', 'where', 'when6', 'went'],
    c1: ['be', 'do', 'beordo', 'can', 'wh', 'pl', '3s', 'pron', 'prog', 'pform', 'did', 'was'],
    c2: ['irr', 'will', 'toinf', 'ger', 'comp', 'passive', 'conj'],
  },
};
const DIAG = {
  'sho6/math': ['s6:f-mul', 's6:f-div', 's6:f-mix', 's6:yaku', 's6:wari', 's6:hi-simp', 's6:hi-x', 's6:spd', 's6:moji', 's6:prop6', 's6:circle', 's6:avg'],
  'chu1/math': ['s6:f-mul', 's6:f-div', 's6:wari', 's6:hi-x', 's6:moji', 's6:prop6', 'c1:pn-add', 'c1:pn-mul', 'c1:pn-ord', 'c1:ex-dist', 'c1:eq-basic', 'c1:eq-paren'],
  'chu2/math': ['c1:pn-add', 'c1:pn-mul', 'c1:pn-ord', 'c1:ex-sim', 'c1:ex-dist', 'c1:ex-sub', 'c1:eq-basic', 'c1:eq-paren', 'c1:pr-a', 'c2:poly-k', 'c2:mono', 'c2:ren-ka'],
  'chu3/math': ['c1:pn-mul', 'c1:ex-dist', 'c1:eq-paren', 'c2:poly-as', 'c2:mono', 'c2:henkei', 'c2:ren-ka', 'c2:lf-shiki', 'c3:tenkai', 'c3:insu', 'c3:heiho', 'c3:niji-k'],
  'juken/math': ['s6:f-mul', 's6:wari', 'c1:pn-mul', 'c1:ex-dist', 'c1:eq-paren', 'c1:pr-a', 'c2:poly-k', 'c2:ren-ka', 'c2:lf-shiki', 'c3:tenkai', 'c3:insu', 'c3:heiho', 'c3:niji-k', 'c3:ax2-val', 'c3:sanhei'],
  'sho6/english': ['s6:abc', 's6:abc2', 's6:days', 's6:num', 's6:word', 's6:like', 's6:can6', 's6:want', 's6:where', 's6:went'],
  'chu1/english': ['s6:abc', 's6:word', 's6:like', 's6:can6', 's6:went', 'c1:be', 'c1:do', 'c1:beordo', 'c1:3s', 'c1:pl', 'c1:wh', 'c1:pron'],
  'chu2/english': ['c1:be', 'c1:do', 'c1:beordo', 'c1:3s', 'c1:pron', 'c1:prog', 'c1:pform', 'c1:did', 'c1:was', 'c2:irr', 'c2:will', 'c2:toinf'],
  'chu3/english': ['c1:beordo', 'c1:3s', 'c1:did', 'c2:irr', 'c2:will', 'c2:toinf', 'c2:ger', 'c2:comp', 'c2:passive', 'c3:pp3', 'c3:perf', 'c3:kankei'],
  'juken/english': ['c1:be', 'c1:do', 'c1:3s', 'c1:did', 'c2:irr', 'c2:will', 'c2:toinf', 'c2:comp', 'c2:passive', 'c3:pp3', 'c3:perf', 'c3:kankei', 'c3:kansetsu'],
};
// 下の学年を読みこむ modules（高校受験コースは c1〜c3 がもともと入っている）
const MOD = {
  math: {
    s6: { files: ['sho6/math/visuals.js', 'sho6/math/generators.js'], banksFrom: 'sho6/math', lessons: ['sho6/math/lessons.js'] },
    c1: { files: ['chu1/math/generators.js'], banksFrom: 'chu1/math', lessons: ['chu1/math/lessons.js'] },
    c2: { files: ['chu2/math/generators.js'], banksFrom: 'chu2/math', lessons: ['chu2/math/lessons.js'] },
  },
  english: {
    s6: { files: ['sho6/english/visuals.js', 'sho6/english/generators.js'], banksFrom: 'sho6/english', lessons: ['sho6/english/lessons.js'] },
    c1: { files: ['chu1/english/words.js', 'chu1/english/reading.js', 'chu1/english/dokkai.js', 'chu1/english/generators.js'], banksFrom: 'chu1/english', lessons: ['chu1/english/lessons.js'] },
    c2: { files: ['chu2/english/sentences.js', 'chu2/english/words.js', 'chu1/english/reading.js', 'chu2/english/dokkai.js', 'chu2/english/generators.js'], banksFrom: 'chu2/english', lessons: ['chu2/english/lessons.js'] },
  },
};
const PAGES = {
  sho6: { own: 's6', base: [] }, chu1: { own: 'c1', base: ['s6'] }, chu2: { own: 'c2', base: ['c1'] },
  chu3: { own: 'c3', base: ['c1', 'c2'] }, juken: { own: null, base: { math: ['s6'], english: [] } },
};
const GRADE = { s6: '小6', c1: '中1', c2: '中2', c3: '中3' };

for (const course of Object.keys(PAGES)) for (const subj of ['math', 'english']) {
  const path = `content/${course}/${subj}/config.json`, cfg = JSON.parse(fs.readFileSync(path));
  const P = PAGES[course], baseG = Array.isArray(P.base) ? P.base : P.base[subj];
  const juken = course === 'juken', loaded = juken ? ['c1', 'c2', 'c3', ...baseG] : [P.own, ...baseG];
  const local = gid => { const [g, s] = gid.split(':'); if (!loaded.includes(g)) return null; return !juken && g === P.own ? s : g + '-' + s; };
  // 前回の土台を取り除いてから作り直す
  cfg.worlds = cfg.worlds.filter(w => !w.base);
  cfg.modules = juken ? (cfg.modules || []).filter(m => ['c1', 'c2', 'c3'].includes(m.prefix)) : [];
  for (const g of baseG) cfg.modules.push({ prefix: g, ...MOD[subj][g], ...(juken ? {} : { after: true }) });
  if (!cfg.modules.length) delete cfg.modules;
  const inW = new Set(cfg.worlds.flatMap(w => w.sk));
  // 土台ワールド：BASE ＋ 診断・さかのぼりで参照される下の学年のスキル
  const want = new Set();
  for (const g of baseG) for (const s of BASE[subj][g] || []) want.add(g + ':' + s);
  const diag = DIAG[`${course}/${subj}`] || [];
  const refs = [...diag, ...Object.entries(PRE[subj]).filter(([k]) => local(k) && inW.has(local(k))).flatMap(([, v]) => v)];
  for (const r of refs) if (baseG.includes(r.split(':')[0])) want.add(r);
  if (baseG.length) {
    const order = g => { const c = { s6: 'sho6', c1: 'chu1', c2: 'chu2' }[g]; return JSON.parse(fs.readFileSync(`content/${c}/${subj}/config.json`)).worlds.filter(w => !w.base).flatMap(w => w.sk); };
    const sk = baseG.flatMap(g => order(g).filter(s => want.has(g + ':' + s)).map(s => g + '-' + s));
    cfg.worlds.push({ id: 'base', name: '土台 ' + baseG.map(g => GRADE[g]).join('・') + 'の復習', sub: 'つまずいたら、ここにもどろう', col: '#9aa7bd', base: true, sk });
  }
  const all = new Set(cfg.worlds.flatMap(w => w.sk));
  const pre = {};
  for (const [k, v] of Object.entries(PRE[subj])) {
    const lk = local(k); if (!lk || !all.has(lk)) continue;
    const lv = v.map(local).filter(x => x && all.has(x)); if (lv.length) pre[lk] = lv;
  }
  cfg.pre = pre;
  cfg.diag = diag.map(local).filter(x => x && all.has(x));
  const miss = diag.filter(d => !cfg.diag.includes(local(d)));
  if (miss.length) console.log('診断に使えないスキル', course, subj, miss);
  fs.writeFileSync(path, JSON.stringify(cfg, null, juken ? 1 : 2) + '\n');
  console.log(course, subj, 'pre', Object.keys(pre).length, 'diag', cfg.diag.length, 'base', (cfg.worlds.find(w => w.base) || { sk: [] }).sk.length);
}
