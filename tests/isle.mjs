// オモイダス島の地図の検査：6つの島と、日がわりの「まぼろしの島」で、敵の場所・風の柱・ほこらまで歩いて行けるか、歩く道のりが長すぎないか。使い方：node tests/isle.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const R = new URL('../src/adv3d/', import.meta.url), read = f => readFileSync(new URL(f, R), 'utf8'), w = read('10-world.js');
const util = `const TAU=Math.PI*2,{sin,cos,abs,min,max,hypot,floor,sqrt,PI,atan2,exp}=Math,WS=200,LOOKS=[],G={};` + read('00-util.js').split('\n').filter(l => /^const (clamp|seedR)=/.test(l)).join('\n');
const src = util + read('05-stages.js') + w.slice(0, w.indexOf('let scene,world;')) + read('70-battle.js').match(/function pickSpots[\s\S]*?return best\.L\}/)[0] + `
check=s=>{setStage(s);const W=walkable(),e=[],n=SPOTS.length;if(n<12)return['敵の場所が'+n+'か所しかない'];
 for(const p of SPOTS)if(!W(...p))e.push('行けない敵の場所 '+p.map(Math.round));
 if(!W(LIFT.x,LIFT.z))e.push('風の柱に行けない');if(!W(LAKE.x+LAKE.d*25,LAKE.z))e.push('湖の入口に行けない');if(!W(FIELD.x+FIELD.d*13,FIELD.z))e.push('遺跡の入口に行けない');
 const d0=hypot(SPOTS[0][0]-SPAWN.x,SPOTS[0][1]-SPAWN.z);if(d0>26)e.push('はじめの敵が遠い '+d0.toFixed());
 for(let k=0;k<20;k++){let{x,z}=SPAWN,d=0;const r=pickSpots(6,seedR(k*97+10)).slice(),far=p=>hypot(p[0]-x,p[1]-z);while(r.length){const p=r.reduce((a,b)=>far(b)<far(a)?b:a);r.splice(r.indexOf(p),1);d+=far(p);[x,z]=p}d+=hypot(LIFT.x-x,LIFT.z-z);if(d>260){e.push('道のりが長い '+d.toFixed());break}}
 for(let i=1;i<BRG.length;i++)if(hypot(BRG[i].x-BRG[i-1].x,BRG[i].z-BRG[i-1].z)<1.6&&abs(BRG[i].y-BRG[i-1].y)>.45)e.push('橋の段差が大きい');return e}`;
const c = vm.createContext({ check: null }); vm.runInContext('var check;' + src, c);
let ng = 0; const run = (n, s) => { for (const e of c.check(s)) { ng++; console.error(`✗ ${n}  ${e}`); } };
for (let i = 0; i < 6; i++) run(`島${i}`, { i, m: 0, k: i });
const N = +process.argv[2] || 48; for (let k = 0; k < N; k++) run(`まぼろしの島 ${k}`, { i: k % 6, m: (k + (k / 6 | 0)) % 2, k: 0, sd: k * 20011 + 7 });
// ボスの表：6つの景色ごとに、名前・攻撃・よけ方がそろい、かざりと攻撃の名前が本当にある
{ const f = read('25-foes.js'), v = read('88-moves.js'), F = vm.runInNewContext(f.match(/const FOES=(\[[\s\S]*?\}\]);/)[1]), bad = m => { ng++; console.error('✗ ボス  ' + m) };
  if (F.length !== 6) bad('6体ではない'); if (new Set(F.map(b => b.atk)).size !== 6) bad('同じ攻撃のボスがいる');
  F.forEach((b, i) => { if (!b.t || !b.n || !b.how) bad(`${i} の名前かヒントがない`); if (!v.includes(` async ${b.atk}(`)) bad(`攻撃 ${b.atk} がない`); if (i && (!f.includes(`\n ${b.gear}(B,big)`) || !f.includes(`mv==='${b.mv}'`) || !f.includes(`${b.color}:[`))) bad(`${b.n} のかざり・動き・色がない`) }) }
if (ng) process.exit(1); console.log(`✓ オモイダス島  6つの島と、まぼろしの島${N}通りを確認`);
