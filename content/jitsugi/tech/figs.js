// 技術・家庭の図：木材・のこぎり・製図・歯車・フローチャート・電力・発電・洗濯表示・期限・栄養素・縫い方
const TT2=(x,y,t,o='')=>vT(x,y,t,`${o} text-anchor="middle" font-size="12" font-weight="800" fill="currentColor"`);
const HOTT='var(--c2,#ff3b5c)',SUBT='var(--c,#ffd23f)',WOOD='#e0b27a',WOODD='#b07a3f';
// 板材の面の名前
const MEN=[['こぐち','木口（切り口・年輪が見える面）'],['こば','木端（細長い側面）'],['板目面','板の広い面']];
function fBoard(hl){let g=`<path d="M60 70 L240 70 L280 40 L100 40Z" fill="${hl==='板目面'?HOTT:WOOD}" fill-opacity="${hl==='板目面'?.8:1}" stroke="#5a3a1a" stroke-width="2"/>`+
 `<path d="M60 70 L240 70 L240 100 L60 100Z" fill="${hl==='こば'?HOTT:WOODD}" fill-opacity="${hl==='こば'?.8:1}" stroke="#5a3a1a" stroke-width="2"/>`+
 `<path d="M240 70 L280 40 L280 70 L240 100Z" fill="${hl==='こぐち'?HOTT:'#d9a066'}" fill-opacity="${hl==='こぐち'?.85:1}" stroke="#5a3a1a" stroke-width="2"/>`;
 for(let i=0;i<4;i++)g+=`<path d="M${120+i*30} 44 q20 10 0 24" fill="none" stroke="#8a5a2a" stroke-opacity=".5"/>`;
 g+=`<path d="M252 92 q10 -16 20 -40" fill="none" stroke="#8a5a2a" stroke-opacity=".6"/><path d="M246 96 q12 -20 28 -48" fill="none" stroke="#8a5a2a" stroke-opacity=".6"/>`;
 if(hl){const m=MEN.find(x=>x[0]===hl);g+=TT2(160,132,`${m[0]}：${m[1]}`,`fill="${HOTT}"`)}else g+=TT2(160,132,'繊維方向 →','font-size="11"');return vS(320,142,g,'板材の各部の名前')}
// 木表・木裏と反り
function fKiomote(show){let g=`<circle cx="90" cy="90" r="70" fill="${WOOD}" stroke="#5a3a1a" stroke-width="3"/>`+[55,40,25,10].map(r=>`<circle cx="90" cy="90" r="${r}" fill="none" stroke="#8a5a2a" stroke-opacity=".6"/>`).join('')+`<circle cx="90" cy="90" r="4" fill="#5a3a1a"/>`;
 g+=`<rect x="40" y="105" width="100" height="22" fill="${SUBT}" fill-opacity=".55" stroke="currentColor" stroke-width="2"/>`+TT2(90,180,'丸太の断面（中心＝髄）','font-size="10"');
 g+=TT2(270,30,'切り出した板','font-size="11"')+`<rect x="210" y="60" width="120" height="22" fill="${WOOD}" stroke="#5a3a1a" stroke-width="2"/>`+TT2(270,54,'木裏（髄の側）','font-size="10"')+TT2(270,100,'木表（樹皮の側）','font-size="10"');
 if(show)g+=TT2(270,128,'乾くと ↓ 木表側にそる','font-size="11" fill="'+HOTT+'"')+`<path d="M210 140 Q270 175 330 140 L330 162 Q270 197 210 162Z" fill="${WOOD}" stroke="#5a3a1a" stroke-width="2"/>`+TT2(270,210,'木表側がへこむ形に反る','font-size="10" fill="'+HOTT+'"');
 return vS(345,220,g,'木表と木裏')}
// のこぎりの刃
function fSaw(hl){const row=(y,tate,on)=>{let p=`M10 ${y}`;for(let i=0;i<12;i++){const x=10+i*20;p+=tate?` L${x+6} ${y+16} L${x+20} ${y}`:` L${x+10} ${y+16} L${x+20} ${y}`}return`<path d="${p} L250 ${y-14} L10 ${y-14}Z" fill="${on?HOTT:'#c0c6cf'}" fill-opacity="${on?.7:1}" stroke="currentColor" stroke-width="1.5"/>`};
 let g=row(30,true,hl==='縦びき')+TT2(300,30,'縦びき','font-size="13"')+TT2(300,46,'のみの形','font-size="9"')+row(100,false,hl==='横びき')+TT2(300,100,'横びき','font-size="13"')+TT2(300,116,'小刀の形','font-size="9"');
 g+=TT2(170,150,hl==='縦びき'?'繊維に沿って切る（けずり取る）':hl==='横びき'?'繊維を断ち切る':'切る方向で刃を使い分ける','fill="'+HOTT+'"');return vS(340,160,g,'両刃のこぎり')}
// 製図
function fDraw(kind){let g='';if(kind==='3'){const B=(x,y,w,h,l,on)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${on?HOTT:SUBT}" fill-opacity="${on?.6:.35}" stroke="currentColor" stroke-width="2"/>`+TT2(x+w/2,y+h/2+4,l,'font-size="11"');
  g+=B(40,20,110,50,'平面図')+B(40,90,110,60,'正面図',true)+B(170,90,60,60,'右側面図')+TT2(170,180,'第三角法：正面図の上に平面図、右に右側面図','font-size="10"')}
 else if(kind==='cab'){g+=`<path d="M60 80 h120 v70 h-120z" fill="${SUBT}" fill-opacity=".6" stroke="currentColor" stroke-width="2"/><path d="M60 80 l40 -40 h120 l-40 40z M180 80 l40 -40 v70 l-40 40z" fill="${SUBT}" fill-opacity=".3" stroke="currentColor" stroke-width="2"/>`+TT2(200,30,'奥行きは45°・長さ1/2','font-size="10"')+TT2(120,120,'正面は実形','font-size="11"')+TT2(160,180,'キャビネット図','font-size="13" fill="'+HOTT+'"')}
 else{const c=[160,90],u=60;const p=(a,b,h)=>[c[0]+(a-b)*u*.866,c[1]+(a+b)*u*.5-h*u];const P=(...xs)=>xs.map(v=>p(...v).join(' ')).join(' L');
  g+=`<path d="M${P([0,0,0],[1.4,0,0],[1.4,0,.9],[0,0,.9])}Z" fill="${SUBT}" fill-opacity=".6" stroke="currentColor" stroke-width="2"/><path d="M${P([0,0,0],[0,.8,0],[0,.8,.9],[0,0,.9])}Z" fill="${SUBT}" fill-opacity=".35" stroke="currentColor" stroke-width="2"/><path d="M${P([0,0,.9],[1.4,0,.9],[1.4,.8,.9],[0,.8,.9])}Z" fill="${SUBT}" fill-opacity=".2" stroke="currentColor" stroke-width="2"/>`+TT2(160,16,'3つの軸が120°ずつ','font-size="10"')+TT2(160,180,'等角図','font-size="13" fill="'+HOTT+'"')}
 return vS(320,190,g,'製図の方法')}
// 歯車
function gearPath(cx,cy,r,z){let p='';for(let i=0;i<z;i++){const a=i/z*2*Math.PI,d=Math.PI/z;const pt=(ang,rr)=>`${(cx+rr*Math.cos(ang)).toFixed(1)} ${(cy+rr*Math.sin(ang)).toFixed(1)}`;p+=(i?' L':'M')+pt(a-d*.5,r)+' L'+pt(a-d*.3,r+7)+' L'+pt(a+d*.3,r+7)+' L'+pt(a+d*.5,r)}return p+'Z'}
function fGear(z1,z2,lab=true){const r1=Math.max(18,z1*1.7),r2=Math.max(18,z2*1.7),c1=[20+r1+8,100],c2=[c1[0]+r1+r2+8,100];
 let g=`<path d="${gearPath(c1[0],c1[1],r1,z1)}" fill="${SUBT}" stroke="currentColor" stroke-width="1.5"/><path d="${gearPath(c2[0],c2[1],r2,z2)}" fill="#7aa2ff" fill-opacity=".6" stroke="currentColor" stroke-width="1.5"/>`;
 g+=TT2(c1[0],c1[1]+4,`${z1}歯`,'font-size="12"')+TT2(c2[0],c2[1]+4,`${z2}歯`,'font-size="12"')+TT2(c1[0],c1[1]+r1+26,'原動側','font-size="10"')+TT2(c2[0],c2[1]+r2+26,'被動側','font-size="10"');
 if(lab)g+=TT2((c1[0]+c2[0])/2,22,`速度伝達比 ＝ ${z2} ÷ ${z1}`,'fill="'+HOTT+'"');const W=c2[0]+r2+20;return vS(Math.max(W,240),200,g,'歯車')}
// フローチャート
function fFlow(kind,o={}){const box=(x,y,t,sh='r')=>sh==='d'?`<path d="M${x} ${y-18} L${x+70} ${y} L${x} ${y+18} L${x-70} ${y}Z" fill="${SUBT}" fill-opacity=".45" stroke="currentColor" stroke-width="2"/>`+TT2(x,y+4,t,'font-size="10"'):sh==='o'?`<rect x="${x-50}" y="${y-13}" width="100" height="26" rx="13" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-width="2"/>`+TT2(x,y+4,t,'font-size="11"'):`<rect x="${x-70}" y="${y-15}" width="140" height="30" rx="4" fill="#7aa2ff" fill-opacity=".35" stroke="currentColor" stroke-width="2"/>`+TT2(x,y+4,t,'font-size="11"');
 const ar=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" marker-end="url(#fa)"/>`;
 let g=`<defs><marker id="fa" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="currentColor"/></marker></defs>`;
 if(kind==='順次'){g+=box(130,20,'はじめ','o')+ar(130,33,130,48)+box(130,64,o.a||'処理A')+ar(130,79,130,94)+box(130,110,o.b||'処理B')+ar(130,125,130,140)+box(130,156,o.c||'処理C')+ar(130,171,130,186)+box(130,200,'おわり','o')}
 else if(kind==='分岐'){g+=box(130,20,'はじめ','o')+ar(130,33,130,52)+box(130,72,o.cond||'条件','d')+ar(200,72,240,72)+TT2(220,66,'No','font-size="10"')+ar(130,90,130,116)+TT2(146,106,'Yes','font-size="10"')+box(130,132,o.yes||'処理A')+`<rect x="225" y="117" width="70" height="30" rx="4" fill="#7aa2ff" fill-opacity=".35" stroke="currentColor" stroke-width="2"/>`+TT2(260,136,o.no||'処理B','font-size="11"')+`<line x1="240" y1="72" x2="260" y2="72" stroke="currentColor" stroke-width="2"/>`+ar(260,72,260,117)+ar(130,147,130,186)+`<path d="M260 147 V170 H134" fill="none" stroke="currentColor" stroke-width="2"/>`+box(130,200,'おわり','o')}
 else{g+=box(130,20,'はじめ','o')+ar(130,33,130,48)+box(130,64,o.init||'準備')+ar(130,79,130,98)+box(130,118,o.cond||'くり返す？','d')+ar(130,136,130,152)+TT2(142,148,'Yes','font-size="10"')+box(130,168,o.body||'処理')+`<path d="M60 168 H30 V118 H56" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#fa)"/>`+ar(200,118,250,118)+TT2(220,112,'No','font-size="10"')+box(285,118,'おわり','o').replace(`x="235"`,`x="245"`)}
 return vS(340,216,g,`フローチャート（${kind}）`)}
// 電力
function fWatt(items,limit=1500,verdict=true){const tot=items.reduce((s,x)=>s+x[1],0),M=Math.max(tot,limit)*1.08,X=v=>20+v/M*280;let g='',acc=0;
 items.forEach(([n,w],i)=>{const x0=X(acc);acc+=w;const x1=X(acc),wd=Math.max(x1-x0-2,3),col=['#ffd23f','#7aa2ff','#3fd4b4','#ff8a5c'][i];g+=`<rect x="${x0}" y="40" width="${wd}" height="34" rx="5" fill="${col}"/>`;
  g+=wd>70?TT2(x0+wd/2,61,`${n} ${w}W`,'font-size="9"'):`<rect x="${20+i*100}" y="84" width="10" height="10" rx="2" fill="${col}"/>`+vT(34+i*100,93,`${n} ${w}W`,'font-size="9" font-weight="800" fill="currentColor"')});
 const lx=X(limit);g+=`<line x1="${lx}" y1="28" x2="${lx}" y2="80" stroke="${HOTT}" stroke-width="3"/>`+vT(Math.min(lx,300),116,`上限 ${limit}W`,'text-anchor="end" font-size="10" font-weight="900" fill="'+HOTT+'"')+TT2(160,24,`合計 ${tot}W ${verdict&&tot>limit?'（こえている！）':''}`,'font-size="13"');
 return vS(320,124,g,'テーブルタップの消費電力')}
// 発電のエネルギー変換
const HATSU=[['火力発電',['化学','熱','運動','電気']],['水力発電',['位置','運動','電気']],['原子力発電',['核','熱','運動','電気']],['太陽光発電',['光','電気']],['風力発電',['運動（風）','電気']]];
function fHatsu(n){const h=HATSU.find(x=>x[0]===n)||HATSU[0],k=h[1];let g=TT2(170,20,h[0],'font-size="14" fill="'+HOTT+'"');const w=Math.min(76,300/k.length);
 k.forEach((t,i)=>{const x=20+i*(w+10);g+=`<rect x="${x}" y="40" width="${w}" height="44" rx="10" fill="${i===k.length-1?SUBT:'#7aa2ff'}" fill-opacity=".45" stroke="currentColor" stroke-width="1.5"/>`+TT2(x+w/2,60,t,'font-size="11"')+TT2(x+w/2,76,'エネルギー','font-size="8"');if(i<k.length-1)g+=TT2(x+w+5,66,'→','font-size="14"')});return vS(340,100,g,'エネルギーの変換')}
// 洗濯表示
const WASH=[['tub40','液温は40℃を限度に、洗濯機で洗える'],['hand','液温は40℃を限度に、手洗いができる'],['notub','家庭での洗濯はできない'],['tri','塩素系・酸素系の漂白剤が使える'],['iron2','アイロンは中温（150℃まで）でかけられる'],['circleP','ドライクリーニングができる']];
function washIcon(k,x,y,on){const s=on?HOTT:'currentColor';let g=`<g transform="translate(${x},${y})" stroke="${s}" stroke-width="2.5" fill="none">`;
 if(k.startsWith('tub')||k==='hand'||k==='notub'){g+=`<path d="M6 14 L12 44 H52 L58 14"/><path d="M6 14 q6.5 -6 13 0 t13 0 t13 0 t13 0"/>`;if(k==='tub40')g+=`<text x="32" y="38" text-anchor="middle" font-size="16" font-weight="900" fill="${s}" stroke="none">40</text>`;if(k==='hand')g+=`<path d="M20 38 v-14 m6 14 v-17 m6 17 v-16 m6 16 v-12 M18 38 h24" stroke-width="2"/>`;if(k==='notub')g+=`<path d="M4 6 L60 50 M60 6 L4 50" stroke-width="3"/>`}
 if(k==='tri')g+=`<path d="M32 6 L60 50 H4Z"/>`;if(k==='iron2')g+=`<path d="M8 44 H58 Q58 18 40 14 H22 Q12 20 8 44Z"/><circle cx="28" cy="34" r="2.5" fill="${s}"/><circle cx="40" cy="34" r="2.5" fill="${s}"/>`;
 if(k==='circleP')g+=`<circle cx="32" cy="28" r="22"/><text x="32" y="36" text-anchor="middle" font-size="20" font-weight="900" fill="${s}" stroke="none">P</text>`;return g+'</g>'}
function fWash(hl){let g='';WASH.forEach(([k],i)=>{g+=`<rect x="${8+i*54}" y="8" width="50" height="62" rx="8" fill="${k===hl?SUBT:'currentColor'}" fill-opacity="${k===hl?.5:.05}"/>`+`<g transform="scale(.75)">${washIcon(k,(8+i*54)/.75+1,(12)/.75,k===hl)}</g>`});
 if(hl)g+=TT2(166,92,WASH.find(x=>x[0]===hl)[1],'font-size="11" fill="'+HOTT+'"');return vS(332,100,g,'洗濯表示')}
const washOne=k=>`<svg viewBox="0 0 80 66" style="width:120px;display:block;margin:auto">${washIcon(k,8,8,false)}</svg>`;
// 消費期限と賞味期限
function fKigen(hl){let g=`<line x1="40" y1="150" x2="310" y2="150" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="150" stroke="currentColor"/>`+TT2(175,170,'製造してからの日数 →','font-size="10"')+vT(44,16,'品質','font-size="10" fill="currentColor"');
 g+=`<path d="M40 30 C70 32 90 60 110 140" fill="none" stroke="#ff8a5c" stroke-width="${hl==='消費期限'?4:2}"/><path d="M40 30 C150 34 230 60 300 120" fill="none" stroke="#7aa2ff" stroke-width="${hl==='賞味期限'?4:2}"/>`;
 g+=`<line x1="88" y1="60" x2="88" y2="150" stroke="#ff8a5c" stroke-dasharray="4 3"/>`+TT2(88,100,'消費期限','font-size="10" fill="#e5602f"')+`<line x1="215" y1="52" x2="215" y2="150" stroke="#7aa2ff" stroke-dasharray="4 3"/>`+TT2(215,100,'賞味期限','font-size="10" fill="#3d6fe0"');
 g+=TT2(110,190,'いたみやすい食品','font-size="10"')+TT2(240,190,'いたみにくい食品','font-size="10"');
 if(hl)g+=TT2(175,212,hl==='消費期限'?'消費期限：安全に食べられる期限（弁当・生菓子など）':'賞味期限：おいしく食べられる期限（スナック・缶詰など）','font-size="10" fill="'+HOTT+'"');return vS(320,222,g,'消費期限と賞味期限')}
// 5大栄養素のはたらき
const EIYO=[['主にエネルギーになる',['炭水化物','脂質']],['主に体の組織をつくる',['たんぱく質','無機質']],['主に体の調子を整える',['ビタミン','無機質']]];
function fEiyo(hl){let g='';EIYO.forEach(([r,ns],i)=>{const y=10+i*58,on=ns.includes(hl);g+=`<rect x="10" y="${y}" width="300" height="50" rx="12" fill="${['#ff8a5c','#7aa2ff','#3fd4b4'][i]}" fill-opacity="${on?.7:.25}"/>`+vT(22,y+30,r,'font-size="12" font-weight="900" fill="currentColor"')+ns.map((n,j)=>`<rect x="${178+j*66}" y="${y+12}" width="62" height="26" rx="13" fill="${n===hl?HOTT:'#fff'}" fill-opacity="${n===hl?.9:.8}"/>`+TT2(209+j*66,y+30,n,'font-size="10"')).join('')});return vS(320,186,g,'5大栄養素のはたらき')}
// 手縫い
const NUI=[['なみ縫い','表も裏も同じ間隔の点線'],['本返し縫い','ひと針ずつ全部もどる。じょうぶ'],['半返し縫い','半分もどる。なみ縫いよりじょうぶ'],['まつり縫い','すそ上げ。表に目立たない']];
function fNui(hl){let g='';NUI.forEach(([n],i)=>{const y=24+i*44,on=n===hl;g+=`<rect x="6" y="${y-18}" width="318" height="38" rx="8" fill="${on?SUBT:'currentColor'}" fill-opacity="${on?.45:.05}"/>`+vT(14,y+5,n,'font-size="11" font-weight="900" fill="currentColor"');let p='';
  if(i===0)for(let k=0;k<9;k++)p+=`<line x1="${110+k*22}" y1="${y}" x2="${122+k*22}" y2="${y}"/>`;
  if(i===1)p=`<line x1="110" y1="${y}" x2="310" y2="${y}"/>`+Array.from({length:10},(_,k)=>`<circle cx="${110+k*22}" cy="${y}" r="1.8"/>`).join('');
  if(i===2)for(let k=0;k<9;k++)p+=`<line x1="${110+k*22}" y1="${y}" x2="${126+k*22}" y2="${y}"/>`;
  if(i===3){p=`<line x1="110" y1="${y+8}" x2="310" y2="${y+8}" stroke-dasharray="2 2"/>`;for(let k=0;k<9;k++)p+=`<line x1="${114+k*22}" y1="${y+8}" x2="${118+k*22}" y2="${y-6}"/>`}
  g+=`<g stroke="${on?HOTT:'currentColor'}" stroke-width="3" stroke-linecap="round" fill="${on?HOTT:'currentColor'}">${p}</g>`});
 if(hl)g+=TT2(165,198,`${hl}：${NUI.find(x=>x[0]===hl)[1]}`,'font-size="11" fill="'+HOTT+'"');return vS(330,206,g,'手縫いの方法（表から見た縫い目）')}
