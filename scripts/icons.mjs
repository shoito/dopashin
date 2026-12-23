// アプリのアイコン（ホーム画面・タブ）を作り直す。使い方：node scripts/icons.mjs <出力フォルダ> → icon-180.svg・icon-32.svg
// 書き出した SVG を PNG・ICO にして site/ に置く（絵は src/engine/monsters.js のドッペルさんをそのまま使う）
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
const out = process.argv[2] || 'icons';
const ctx = vm.createContext({});
vm.runInContext(['core', 'monsters', 'art'].map(f => readFileSync(new URL(`../src/engine/${f}.js`, import.meta.url), 'utf8')).join('\n') + '\n;globalThis.x = { doppel, AR };', ctx);
const { doppel } = ctx.x;
const star = (x, y, s, o = 1) => `<path d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z" fill="#ffe9a8" opacity="${o}"/>`;
// 夜空と大きな月の前に、赤いマフラーのドッペルさん。小さいアイコンほど、線と目を大きくする
const icon = (small) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="${small ? 32 : 180}" height="${small ? 32 : 180}">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#17234d"/><stop offset="1" stop-color="#3d5aa3"/></linearGradient></defs>
<rect width="180" height="180" fill="url(#sky)"/>
${small ? '' : star(24, 34, 9) + star(158, 26, 7, .9) + star(166, 74, 4.5, .8) + star(14, 82, 4.5, .7)}
<circle cx="90" cy="${small ? 88 : 86}" r="${small ? 80 : 70}" fill="#ffd66b"/><circle cx="${small ? 86 : 85}" cy="${small ? 83 : 81}" r="${small ? 71 : 62}" fill="#fff0bd"/>
${small ? '' : '<g fill="#ffd66b" opacity=".55"><circle cx="46" cy="62" r="9"/><circle cx="126" cy="44" r="6"/><circle cx="134" cy="104" r="8"/></g>'}
<g transform="translate(90 ${small ? 178 : 168}) scale(${small ? 2.02 : 1.62}) translate(-60 -108)">${doppel({ raw: true, shape: 'a', color: 'navy', acc: ['scarf'], lx: small ? 1.9 : 1.15 })}</g>
</svg>`;
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'icon-180.svg'), icon(false));
writeFileSync(join(out, 'icon-32.svg'), icon(true));
console.log(`${out}/icon-180.svg, ${out}/icon-32.svg`);
