// dist/ に1ファイルHTMLを書き出す。dist/<course>/<subject>.html と dist/index.html
import { mkdirSync, writeFileSync, copyFileSync, cpSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, courses, buildSubject, buildPortal, buildQuest, buildAdv3D } from './lib.mjs';

const out = join(ROOT, 'dist');
for (const c of courses()) {
  mkdirSync(join(out, c.id), { recursive: true });
  for (const s of c.subjects) {
    writeFileSync(join(out, c.id, `${s}.html`), buildSubject(c.id, s));
    console.log(`dist/${c.id}/${s}.html`);
  }
}
writeFileSync(join(out, 'index.html'), buildPortal());
// アイコンとカードの絵（作り方は scripts/icons.mjs）。教室のタブ用アイコン（icons/fav）は、各ページの中に入れてある
for (const f of ['apple-touch-icon.png', 'favicon.ico', 'favicon.svg', 'manifest.webmanifest', 'ogp.jpg']) copyFileSync(join(ROOT, 'site', f), join(out, f));
rmSync(join(out, 'icons'), { recursive: true, force: true });
cpSync(join(ROOT, 'site', 'icons'), join(out, 'icons'), { recursive: true, filter: f => !/[\\/]fav$/.test(f) });
writeFileSync(join(out, 'quest.html'), buildQuest());
// 3Dの冒険「オモイダス島」。どの教科からも同じファイルを、ボタンをおしたときに読みこむ
writeFileSync(join(out, 'adv3d.js'), buildAdv3D());
console.log('dist/adv3d.js');
console.log('dist/index.html');
console.log('dist/quest.html');
