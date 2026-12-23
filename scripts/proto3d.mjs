// 3Dの冒険「オモイダス島」を、1つのHTMLファイルに書き出す（中1数学）。使い方：node scripts/proto3d.mjs <出力先>
import { writeFileSync } from 'node:fs';
import { buildSubject, buildAdv3D } from './lib.mjs';
const out = process.argv[2], [course, subject] = (process.argv[3] || 'chu1/math').split('/');
let h = buildSubject(course, subject);
const i = h.lastIndexOf('<script>\n{');
h = h.slice(0, i) + '<script>' + buildAdv3D().replace(/<\/script/g, '<\\/script') + '</script>\n' + h.slice(i);
h = h.replace('</body>', () => "<script>if(!/noauto/.test(location.hash))setTimeout(()=>__adv.start(),60)</script></body>");
writeFileSync(out, h);
console.log(out, Math.round(h.length / 1024) + 'KB');
