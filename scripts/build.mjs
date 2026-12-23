// dist/ に1ファイルHTMLを書き出す。dist/<course>/<subject>.html と dist/index.html
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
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
copyFileSync(join(ROOT, 'site', 'apple-touch-icon.png'), join(out, 'apple-touch-icon.png'));
for (const f of ['favicon.ico', 'favicon-32.png']) copyFileSync(join(ROOT, 'site', f), join(out, f));
writeFileSync(join(out, 'quest.html'), buildQuest());
// 3Dの冒険「オモイダス島」。どの教科からも同じファイルを、ボタンをおしたときに読みこむ
writeFileSync(join(out, 'adv3d.js'), buildAdv3D());
console.log('dist/adv3d.js');
console.log('dist/index.html');
console.log('dist/quest.html');
