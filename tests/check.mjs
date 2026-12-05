// すべての問題を何千回も作って、壊れた問題がないか確かめる
import vm from 'node:vm';
import { courses, subjectConfig, subjectScript } from '../scripts/lib.mjs';

const N = Number(process.env.ROUNDS || 1500);
let failures = 0;
const fail = (where, msg) => { failures++; if (failures <= 30) console.error(`✗ ${where}: ${msg}`); };

for (const c of courses()) {
  for (const s of c.subjects) {
    const where0 = `${c.id}/${s}`;
    const cfg = subjectConfig(c.id, s);
    const ctx = vm.createContext({ console });
    vm.runInContext(subjectScript(c.id, s) + '\n;globalThis.__={SK,W,ALL};', ctx);
    const { SK, W, ALL } = ctx.__;
    // ワールドのスキルがすべて定義されているか
    for (const id of ALL) if (!SK[id]) fail(where0, `スキル ${id} が定義されていない`);
    // 問題集の行の形式
    for (const id of Object.keys(SK)) {
      for (const it of SK[id].items || []) {
        if (it.length < 3 || it[2].split(',').length !== 3) fail(`${where0}/${id}`, `形式エラー: ${it.join('|')}`);
        else if (it[2].split(',').includes(it[1])) fail(`${where0}/${id}`, `誤答に正解が入っている: ${it[0]}`);
      }
    }
    // 生成した問題のチェック
    let count = 0;
    for (const id of ALL) {
      if (!SK[id]) continue;
      const rounds = SK[id].items ? SK[id].items.length * 3 : N;
      for (let k = 0; k < rounds; k++) {
        const q = SK[id].g(); count++;
        const text = JSON.stringify(q);
        if (/undefined|NaN|Infinity/.test(text)) { fail(`${where0}/${id}`, `不正な値: ${text.slice(0, 160)}`); continue; }
        if (q.type === 'order') {
          if (q.words.join(' ') === q.toks.join(' ')) fail(`${where0}/${id}`, '並べかえが最初から正解の順');
          if ([...q.words].sort().join() !== [...q.toks].sort().join()) fail(`${where0}/${id}`, '単語カードと正解が一致しない');
          continue;
        }
        if (q.ch.length !== 4) fail(`${where0}/${id}`, `選択肢が${q.ch.length}個: ${text.slice(0, 160)}`);
        else if (new Set(q.ch).size !== 4) fail(`${where0}/${id}`, `選択肢が重複: ${q.ch.join(' / ')}`);
        if (q.ok < 0 || q.ch[q.ok] !== q.ansH) fail(`${where0}/${id}`, '正解が選択肢にない');
      }
    }
    console.log(`✓ ${where0}  ${W.length}ワールド ${ALL.length}スキル ${count}問を確認`);
  }
}
if (failures) { console.error(`\n${failures} 件の問題が見つかりました`); process.exit(1); }
console.log('\nすべてOK');
