// dist/ に1ファイルHTMLを書き出す。dist/<course>/<subject>.html と dist/index.html
import { mkdirSync, writeFileSync, copyFileSync, cpSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, courses, buildSubject, buildPortal, buildQuest, buildAdv3D, sha } from './lib.mjs';

const out = join(ROOT, 'dist');
// 全ページの中身から版の印（@@BUILD@@）を作り、ページと version.json に入れる。開いたままの古いページは、これを見て読み直す（src/engine/ver.js）
const pages = [['index.html', buildPortal()]], island = buildAdv3D();
for (const c of courses()) {
  mkdirSync(join(out, c.id), { recursive: true });
  for (const s of c.subjects) pages.push([`${c.id}/${s}.html`, buildSubject(c.id, s)]);
}
const build = sha(pages.map(p => p[1]).join('\n') + island);
for (const [f, html] of pages) { writeFileSync(join(out, f), html.replaceAll('@@BUILD@@', build)); console.log(`dist/${f}`); }
writeFileSync(join(out, 'version.json'), JSON.stringify({ v: build }) + '\n');
// アイコンとカードの絵（作り方は scripts/icons.mjs）。教室のタブ用アイコン（icons/fav）は、各ページの中に入れてある
for (const f of ['apple-touch-icon.png', 'favicon.ico', 'favicon.svg', 'manifest.webmanifest', 'ogp.jpg']) copyFileSync(join(ROOT, 'site', f), join(out, f));
rmSync(join(out, 'icons'), { recursive: true, force: true });
cpSync(join(ROOT, 'site', 'icons'), join(out, 'icons'), { recursive: true, filter: f => !/[\\/]fav$/.test(f) });
writeFileSync(join(out, 'quest.html'), buildQuest());
// 3Dの冒険「オモイダス島」。どの教科からも同じファイルを、ボタンをおしたときに読みこむ
writeFileSync(join(out, 'island.js'), island);
console.log('dist/island.js');
// 2026-12-23 までの版のページは adv3d.js を読みに来る。まだ開いたままのページを新しい版に読み直させる（1分に1回まで）
writeFileSync(join(out, 'adv3d.js'), "(()=>{const k='dopa-old',t=Date.now();try{if(t-(+sessionStorage.getItem(k)||0)<6e4)return;sessionStorage.setItem(k,t)}catch(e){}location.reload()})();\n");
console.log('dist/quest.html');
