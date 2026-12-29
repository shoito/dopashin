// すべての問題を何千回も作って、壊れた問題がないか確かめる
import vm from 'node:vm';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { courses, subjectConfig, subjectScript, gameScript, buildAdv3D, ROOT } from '../scripts/lib.mjs';
const ART = readFileSync(ROOT + '/src/engine/art.js', 'utf8');

const N = Number(process.env.ROUNDS || 1500);
// 図解は SVG 1枚か、動く解説（steps）。動く解説は各コマが空でないこと
const okViz = v => /^<svg[\s\S]*<\/svg>$/.test(v) || (/^<div class="steps" data-n="(\d+)">[\s\S]*<\/div>$/.test(v) && (v.match(/<template>/g) || []).length === +v.match(/data-n="(\d+)"/)[1] && !/<template><div class="sf"><\/div>/.test(v));
let failures = 0;
const PITSEEN = new Set();
const fail = (where, msg) => { failures++; if (failures <= 30) console.error(`✗ ${where}: ${msg}`); };

// オモイダス島（3D）のスクリプトが、1つにつないでも読みこめるか
try { new vm.Script(buildAdv3D()); } catch (e) { fail('src/adv3d', `読みこめない: ${e.message}`); }

for (const c of courses()) {
  for (const s of c.subjects) {
    const where0 = `${c.id}/${s}`;
    const cfg = subjectConfig(c.id, s);
    // アイコン（ホーム画面用とタブ用）があるか
    for (const f of [`${c.id}-${s}.png`, `fav/${c.id}-${s}.svg`]) if (!existsSync(`${ROOT}/site/icons/${f}`)) fail(where0, `アイコンがない: site/icons/${f}（node scripts/icons.mjs で作る）`);
    const ctx = vm.createContext({ console });
    // 画面の部品（game.js・shorts.js・nav.js・adv.js・pcm.js）と名前がぶつかっていないか（同じ名前の const があるとページが動かない）
    try { new vm.Script(subjectScript(c.id, s) + '\n' + gameScript(c.id, s)); } catch (e) { fail(where0, `ページとして読みこめない: ${e.message}`); }
    vm.runInContext(subjectScript(c.id, s) + '\n;globalThis.__={SK,W,ALL,CONFIG};', ctx);
    const { SK, W, ALL, CONFIG } = ctx.__;
    // つまずき診断・さかのぼり：参照するスキルが地図にあること
    const inMap = new Set(W.flatMap(w => w.sk));
    for (const [k, v] of Object.entries(CONFIG.pre || {})) for (const x of [k, ...v]) if (!inMap.has(x)) fail(where0, `pre のスキル ${x} が地図にない`);
    // ハマりポイント：見破り問題の形と、罠の名前が教室の問題にあるか
    for (const p of CONFIG.pits || []) {
      if (!p.quiz || p.quiz.ch.length !== 4 || new Set(p.quiz.ch).size !== 4 || !p.quiz.fix || !p.check || !p.bad) fail(where0, `ハマりポイント ${p.id} の形が不正`);
      const on = p.skills.filter(x => inMap.has(x));
      if (on.length) PITSEEN.add(p.id);
    }
    for (const x of CONFIG.diag || []) if (!inMap.has(x) || SK[x].write || SK[x].speak || SK[x].listen) fail(where0, `診断のスキル ${x} が使えない`);
    // 受験コース：本番のワザ（content/juken/waza.json）が教科ごとにそろっているか
    if (CONFIG.exam) { const z = CONFIG.waza; if (!z || !z.fmt || !z.src || !Array.isArray(z.tips) || z.tips.length < 3 || !Array.isArray(z.common) || z.common.length < 3 || !z.vis || !z.time || !z.points || [...z.tips, ...z.common].some(t => !Array.isArray(t) || t.length !== 3 || !t[0] || !t[1] || !ART.includes(` ${t[2]}:`))) fail(where0, '本番のワザがない、または形が不正（content/juken/waza.json）'); }
    // どのワールドにも「どこで使う？」（why.json）があるか
    for (const w of W) if (!w.base && (!w.why || !w.why.t || !w.why.s || !Array.isArray(w.why.u) || w.why.u.length < 3)) fail(where0, `ワールド ${w.id} に「どこで使う？」がない（content/${c.id}/why.json）`);
    // ワールドのスキルがすべて定義されているか
    for (const id of ALL) if (!SK[id]) fail(where0, `スキル ${id} が定義されていない`);
    // カードで英文を作る問題（fin）：もとになる文法（need）が、カードの数だけあり、地図にあるか
    for (const id of ALL) if (SK[id] && SK[id].fin && (SK[id].need.length !== SK[id].keys.length || SK[id].need.some(x => !inMap.has(x)))) fail(where0, `スキル ${id} の need が不正`);
    for (const id of ALL) if (SK[id] && !SK[id].lesson) fail(where0, `スキル ${id} にミニレッスンがない`);
    for (const id of ALL) { const l = SK[id] && SK[id].lesson; if (l && (!Array.isArray(l.p) || !l.p.length || !l.q || !l.a || /undefined|NaN/.test(JSON.stringify(l)) || (l.v && !okViz(l.v)))) fail(where0, `ミニレッスン ${id} の形式エラー`); }
    // 記憶カードのIDが重複していないか（同じ問題文が2回あると、同じカードとして扱われてしまう）
    const ids = new Set();
    for (const id of ALL) for (const k of SK[id].keys || [id]) { if (ids.has(k)) fail(where0, `カードIDが重複: ${k}`); ids.add(k); }
    // 問題集の行の形式
    for (const id of Object.keys(SK)) {
      for (const it of SK[id].items || []) {
        if (it.length < 3 || it[2].split(/,(?! )/).length !== 3) fail(`${where0}/${id}`, `形式エラー: ${it.join('|')}`);
        else if (it[2].split(/,(?! )/).includes(it[1])) fail(`${where0}/${id}`, `誤答に正解が入っている: ${it[0]}`);
      }
    }
    // 生成した問題のチェック
    let count = 0, withInp = 0, withViz = 0, withTrap = 0;
    for (const id of ALL) {
      if (!SK[id]) continue;
      const rounds = SK[id].items ? SK[id].items.length * 3 : SK[id].dk ? SK[id].dk.length * 4 : N;
      for (let k = 0; k < rounds; k++) {
        const q = SK[id].g(); count++; if (q.inp) withInp++; if (q.viz || q.evz) withViz++; if (q.traps && q.traps.some(Boolean)) withTrap++;
        const text = JSON.stringify(q);
        if (/undefined|NaN|Infinity/.test(text)) { fail(`${where0}/${id}`, `不正な値: ${text.slice(0, 160)}`); continue; }
        if (q.type === 'speak') { if (!q.target || q.target.split(' ').length < 2) fail(`${where0}/${id}`, 'スピーキングの文がない'); continue; }
        if (q.type === 'write') { if (!q.model || !Array.isArray(q.keys) || !q.keys.length) fail(`${where0}/${id}`, '記述問題の形式エラー'); continue; }
        if (q.type === 'order') {
          if (q.words.join(' ') === q.toks.join(' ')) fail(`${where0}/${id}`, '並べかえが最初から正解の順');
          if ([...q.words].sort().join() !== [...q.toks].sort().join()) fail(`${where0}/${id}`, '単語カードと正解が一致しない');
          // カードで英文を作る問題：まぎらわしいカードが2枚以上あり、正しいカードと重ならず、ほかの並べ方も同じカードでできているか
          if (q.dec) {
            const d = q.dec.map(x => x[0]);
            if (d.length < 2 || q.dec.some(x => !x[1]) || new Set([...d, ...q.toks]).size !== d.length + q.toks.length) fail(`${where0}/${id}`, `まぎらわしいカードが不正: ${q.ansH} ／ ${d.join('・')}`);
            for (const a of q.alts) if ([...a].sort().join() !== [...q.toks].sort().join()) fail(`${where0}/${id}`, `ほかの並べ方が不正: ${a.join(' ')}`);
          }
          continue;
        }
        if (q.ch.length !== 4) fail(`${where0}/${id}`, `選択肢が${q.ch.length}個: ${text.slice(0, 160)}`);
        else if (new Set(q.ch).size !== 4) fail(`${where0}/${id}`, `選択肢が重複: ${q.ch.join(' / ')}`);
        if (q.ok < 0 || q.ch[q.ok] !== q.ansH) fail(`${where0}/${id}`, '正解が選択肢にない');
        // 罠タグは文字列か null
        if (!Array.isArray(q.traps) || q.traps.some(t => t !== null && typeof t !== 'string')) fail(`${where0}/${id}`, '罠タグの形式エラー');
        if (q.traps && q.traps[q.ok]) fail(`${where0}/${id}`, '正解に罠タグが付いている');
        // 入力モードの正解が、選択肢の正解と一致しているか
        if (q.inp) {
          const norm = t => String(t).replace(/<[^>]+>/g, '').replace(/[−ー－‐]/g, '-').replace(/[\s　]+/g, '').toLowerCase();
          const full = norm((q.inp.kb === 'text' ? '' : q.inp.pre) + q.inp.val + q.inp.suf);
          if (q.inp.kb === 'text' ? (q.inp.term ? !norm(q.ansH).startsWith(norm(q.inp.val)) : norm(q.inp.val) !== norm(q.ansH)) : full !== norm(q.ansH)) fail(`${where0}/${id}`, `入力モードの正解が選択肢の正解と違う: ${q.inp.val} / ${q.ansH}`);
          if (q.inp.kb === 'num' && !/^-?\d+(\.\d+)?$/.test(norm(q.inp.val))) fail(`${where0}/${id}`, `数字キーで入力できない答え: ${q.inp.val}`);
        }
        // 問題の図に正解の言葉だけが書いてあると、考えなくても図を見れば答えがわかってしまう（数や記号の答えはのぞく）
        if (q.viz) { const t = x => String(x).replace(/<[^>]+>/g, '').replace(/\s+/g, ''), v = t(q.viz), a = t(q.ansH); if (/[ぁ-んァ-ヶ一-龠]{3}/.test(a) && v.includes(a) && !q.ch.some((x, i) => i !== q.ok && v.includes(t(x).replace(/の層$/, '')))) fail(`${where0}/${id}`, `問題の図に答えが書いてある: ${t(q.q).slice(0, 40)} → ${a}`); }
        // 図解は SVG か
        for (const v of [q.viz, q.evz]) if (v && !okViz(v)) fail(`${where0}/${id}`, '図解の形式エラー: ' + String(v).slice(0, 80));
      }
    }
    console.log(`✓ ${where0}  ${W.length}ワールド ${ALL.length}スキル ${ids.size}カード ${count}問を確認（入力 ${Math.round(withInp / count * 100)}%・図解 ${Math.round(withViz / count * 100)}%・罠 ${Math.round(withTrap / count * 100)}%）`);
  }
}
{ const all = JSON.parse(readFileSync(ROOT + '/content/pitfalls.json', 'utf8')); for (const k of ['math', 'english']) for (const p of all[k]) if (!PITSEEN.has(p.id)) fail('pitfalls.json', `ハマりポイント ${p.id} がどの教室のスキルにもつながっていない`); }
// 選択肢の「くせ」：正解だけがいちばん長いと、長さで当てられてしまう（偶然なら約25%）。40問以上の教科で35%をこえたら知らせる
{ const plainT = x => x.replace(/<[^>]+>/g, '');
  for (const c of courses()) for (const s of c.subjects) {
    const dir = `${ROOT}/content/${c.id}/${s}/banks`; let n = 0, l = 0;
    try { for (const f of readdirSync(dir)) for (const line of readFileSync(`${dir}/${f}`, 'utf8').split('\n')) { const p = line.split('|'); if (p.length < 3 || line.startsWith('#')) continue; n++; const w = p[2].split(/,(?! )/).map(x => [...plainT(x)].length); if ([...plainT(p[1])].length > Math.max(...w)) l++; } } catch (e) { continue; }
    if (n >= 40 && l / n > 0.35) fail(`${c.id}/${s}`, `正解がいちばん長い問題が ${Math.round(l / n * 100)}%（${l}/${n}）。誤答を、よくある勘違いで同じくらいの長さにする`);
  } }
// 問題集の解説：まちがえたとき「答え：〜」だけにならないよう、4つ目の欄に解説を書く（国語の読み書きと、小6の英単語カードは答えだけでよい）
{ const noExp = new Set(['sho6/english/word.txt']);
  for (const c of courses()) for (const s of c.subjects) {
    if (s === 'japanese') continue;
    const dir = `${ROOT}/content/${c.id}/${s}/banks`; let files;
    try { files = readdirSync(dir); } catch (e) { continue; }
    for (const f of files) { if (noExp.has(`${c.id}/${s}/${f}`)) continue; readFileSync(`${dir}/${f}`, 'utf8').split('\n').forEach((line, i) => { const p = line.split('|'); if (p.length >= 3 && !line.startsWith('#') && !(p[3] || '').trim()) fail(`${c.id}/${s}/banks/${f}:${i + 1}`, `解説がない: ${p[0]}`); }); }
  } }
// 今日のクエストの、復習と新しい問題の割合（game.js の revMax）：復習が1日分たまったら新しい問題を止める。止めないと、毎日やっている子でも、期限切れの復習が2か月で100問をこえる
{ const m = /^const revMax=.*$/m.exec(readFileSync(ROOT + '/src/engine/game.js', 'utf8')), r = m && vm.runInNewContext(`const GOAL=15;${m[0]};revMax`);
  if (!r) fail('game.js', 'revMax（今日のクエストで復習に使う上限）がない');
  else for (const [why, args, want] of [
    ['復習が1日分たまっていない', [14, .8, false, null], 12], ['正答率7割未満', [14, .6, false, null], 13], ['苦手教科モードで8割未満', [14, .75, true, null], 13],
    ['復習が1日分たまった', [15, .8, false, null], 15], ['たまったが、正答率がまだ出ない', [15, null, false, null], 15], ['たまったが、苦手教科モード', [40, .6, true, null], 15],
    ['たまったが、正答率85%以上', [40, .85, false, null], 12], ['たまったが、正答率9割超', [40, .95, false, null], 9],
    ['たまって、テストの8日前', [40, .6, false, 8], 15], ['たまったが、テストの1週間前', [40, .6, false, 7], 13],
  ]) if (r(...args) !== want) fail('game.js', `revMax「${why}」が ${r(...args)}（正しくは ${want}）`); }
// 進みぐあいの合計（game.js の totOf）：答える前と答えたあとで変わらない。前は答える前だけ1つ少なく、15問のクエストが「0/14」で始まっていた
{ const m = /^const totOf=.*$/m.exec(readFileSync(ROOT + '/src/engine/game.js', 'utf8')), f = m && vm.runInNewContext(`${m[0]};totOf`);
  if (!f) fail('game.js', 'totOf（進みぐあいの合計）がない');
  else for (const [why, answered, left, lock, want] of [
    ['1問目に答える前', 0, 14, false, 15], ['1問目に答えたあと', 1, 14, true, 15], ['2問目に答える前', 1, 13, false, 15],
    ['まちがえて、解き直しが1問ふえた', 1, 15, true, 16], ['そのあと、2問目に答える前', 1, 14, false, 16],
    ['最後の1問に答える前', 14, 0, false, 15], ['全部答えたあと', 15, 0, true, 15],
  ]) { const n = f({ answered, queue: Array(left), lock }); if (n !== want) fail('game.js', `進みぐあいの合計「${why}」が ${n}（正しくは ${want}）`); } }
// 広告とまちがえられる名前：iPhone の広告ブロックは「adv」「banner」などの名前を見て、部品やファイルを消してしまう（2026-12、島が開けなくなった）
{ const AD = /^(ads?|adv|advert\w*|banner|sponsor\w*|promo\w*|popup)(?=$|[-_\dA-Z])/, src = d => readdirSync(ROOT + d).filter(f => /\.(js|css|html)$/.test(f)).map(f => d + f);
  for (const f of [...src('/src/engine/'), ...src('/src/adv3d/'), ...src('/site/')]) {
    const t = readFileSync(ROOT + f, 'utf8'), names = [...t.matchAll(/\b(?:id|class|className)\s*=\s*(["'`])(.*?)\1/g)].flatMap(m => m[2].split(/[\s'"`+${}()?:]+/)).concat([...t.matchAll(/\$\(\s*["'`][#.]([\w-]+)/g)].map(m => m[1]), f.endsWith('.css') ? [...t.matchAll(/[#.]([A-Za-z][\w-]*)(?=[^{}]*\{)/g)].map(m => m[1]) : []);
    for (const n of new Set(names)) if (AD.test(n)) fail(f, `広告とまちがえられる名前「${n}」。別の名前にする`);
  }
  // adv3d.js は、前の版のページを読み直させるためだけに残してある
  for (const f of readdirSync(ROOT + '/dist')) if (AD.test(f) && f !== 'adv3d.js') fail('dist/' + f, '広告とまちがえられるファイル名。別の名前にする'); }
if (failures) { console.error(`\n${failures} 件の問題が見つかりました`); process.exit(1); }
console.log('\nすべてOK');
