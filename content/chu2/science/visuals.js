// 中2理科の図解（chu1/science/visuals.js の sT・HL などを共有）
const KN=['ア','イ','ウ','エ','オ','カ','キ','ク'];
const EC={H:'#ffffff',O:'#ff6b6b',C:'#4a4a4a',N:'#7aa2ff',S:'#ffd23f',Cu:'#d9884a',Fe:'#9aa3ad',Mg:'#c6e7ff',Ag:'#e3e8f0',Na:'#b48cff',Cl:'#7fd67f',Zn:'#a6b5c7',Ca:'#f2c6a0',Al:'#cfd6dc',K:'#d6a8ff'};
const tok=f=>f.match(/[A-Z][a-z]?\d*/g).flatMap(t=>{const m=/([A-Z][a-z]?)(\d*)/.exec(t);return Array(+(m[2]||1)).fill(m[1])});
// 分子モデルの並べ方（中心の原子を真ん中に）
const MOLA={H2O:['H','O','H'],CO2:['O','C','O'],NH3:['H','N','H','H'],Ag2O:['Ag','O','Ag'],CuCl2:['Cl','Cu','Cl'],Na2CO3:['Na','O','C','O','Na','O'],NaHCO3:['Na','O','H','C','O','O'],CH4:['H','H','C','H','H']};
const atomsOf=f=>MOLA[f]||tok(f);
const sub=f=>f.replace(/(\d+)/g,'<sub>$1</sub>');
function sMol(x,y,f,o=''){const a=atomsOf(f),r=13,dx=19;let g='';a.forEach((e,i)=>{const cx=x+i*dx;g+=`<circle cx="${cx}" cy="${y}" r="${r}" fill="${EC[e]||'#ddd'}" stroke="currentColor" stroke-width="1.4" ${o}/>`+vT(cx,y+4,e,`font-size="${e.length>1?9:11}" font-weight="800" text-anchor="middle" fill="${e==='C'?'#fff':'#1f2f57'}"`)});return{g,w:(a.length-1)*dx+2*r}}
// 化学反応式のモデル図：L,R は [[係数, 化学式]]
function sRx(Lh,Rh,hl=false){let x=14,g='';const H=74,y=40;const side=arr=>{arr.forEach(([n,f],j)=>{if(j)x+=4,g+=vT(x+6,y+5,'＋','font-size="16" font-weight="800" fill="currentColor"'),x+=22;for(let k=0;k<n;k++){const m=sMol(x+13,y,f,`class="a-pop" style="animation-delay:${(x/400).toFixed(2)}s"`);g+=m.g;x+=m.w+6}})};
 side(Lh);x+=6;g+=`<path d="M${x} ${y}h26" stroke="${HL}" stroke-width="3"/><path d="M${x+20} ${y-6}l8 6l-8 6" fill="none" stroke="${HL}" stroke-width="3"/>`;x+=40;side(Rh);
 const cnt=arr=>{const c={};arr.forEach(([n,f])=>atomsOf(f).forEach(e=>c[e]=(c[e]||0)+n));return c},cl=cnt(Lh),cr=cnt(Rh);
 if(hl)g+=sT(x/2,H,Object.keys(cl).map(e=>`${e}：${cl[e]}個 → ${cr[e]||0}個`).join('　'),'text-anchor="middle" font-size="11"');
 return vS(Math.max(x+10,200),hl?84:66,g,'原子のモデル')}
const eqT=(Lh,Rh)=>Lh.map(([n,f])=>(n>1?n:'')+sub(f)).join(' ＋ ')+' → '+Rh.map(([n,f])=>(n>1?n:'')+sub(f)).join(' ＋ ');

// ---- 折れ線グラフ（比例・実験結果）----
function sChart(pts,{xl='',yl='',xmax=null,ymax=null,hl=null,line=true,ext=null}={}){const W=300,H=210,x0=46,y0=172,xm=xmax||Math.max(...pts.map(p=>p[0])),ym=ymax||Math.max(...pts.map(p=>p[1])),X=v=>x0+v/xm*(W-x0-16),Y=v=>y0-v/ym*(y0-20);let g='';
 for(let i=0;i<=4;i++){const v=ym*i/4;g+=`<line x1="${x0}" y1="${Y(v)}" x2="${W-16}" y2="${Y(v)}" stroke="currentColor" stroke-opacity=".12"/>`+vT(x0-4,Y(v)+4,fm(v),'font-size="10" text-anchor="end" fill="currentColor"')}const nx=xm%5===0&&xm/5<=6&&xm>=10?xm/5:4;for(let i=0;i<=nx;i++){const u=xm*i/nx;g+=vT(X(u),y0+14,fm(u),'font-size="10" text-anchor="middle" fill="currentColor"')}
 g+=`<path d="M${x0} 16V${y0}H${W-12}" fill="none" stroke="currentColor" stroke-width="1.6"/>`+vT(W-14,y0+28,xl,'font-size="11" text-anchor="end" fill="currentColor"')+vT(x0-38,12,yl,'font-size="11" fill="currentColor"');
 if(line)g+=`<path d="M${pts.map(p=>X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L')}" fill="none" stroke="${BLU}" stroke-width="3" pathLength="100" class="a-draw"/>`;
 if(ext)g+=`<path d="M${X(ext[0][0])} ${Y(ext[0][1])}L${X(ext[1][0])} ${Y(ext[1][1])}" stroke="${BLU}" stroke-width="2" stroke-dasharray="5 4"/>`;
 pts.forEach(p=>g+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="${BLU}"/>`);
 if(hl){const[x,y]=hl;g+=`<path d="M${X(x)} ${y0}V${Y(y)}H${x0}" fill="none" stroke="${HL}" stroke-width="2" stroke-dasharray="5 4" class="a-fade d1"/><circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${HL}" class="a-pop d1"/>`+sT(X(x)+8,Y(y)-6,`(${fm(x)}, ${fm(y)})`,`fill="${HL}" font-size="12" class="a-fade d2"`)}
 return vS(W,H,g,'グラフ')}

// ---- 回路図 ----
// kind: 'one' | 'series' | 'para'。lab: {V, R1, R2, I, I1, I2, V1, V2}（表示する文字。null は出さない）
function sCircuit(kind,lab={},hl=''){const W=300,H=200;let g='';const wire=(d)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.4"/>`;
 const res=(x,y,t,on,vert=false)=>(vert?`<rect x="${x-10}" y="${y-24}" width="20" height="48"`:`<rect x="${x-26}" y="${y-10}" width="52" height="20"`)+` fill="${on?HL:'#fff'}" fill-opacity="${on?.35:1}" stroke="currentColor" stroke-width="2.2"${on?' class="a-glow"':''}/>`+(t?sT(vert?x+16:x,vert?y+4:y-16,t,`text-anchor="${vert?'start':'middle'}" font-size="12"${on?` fill="${HL}"`:''}`):'');
 // 電池（下の辺のまん中）
 g+=wire('M30 170H138M162 170H270')+`<line x1="140" y1="158" x2="140" y2="182" stroke="currentColor" stroke-width="2.4"/><line x1="160" y1="163" x2="160" y2="177" stroke="currentColor" stroke-width="5"/>`+sT(150,196,lab.V?`電源 ${lab.V}`:'電源','text-anchor="middle" font-size="12"')+sT(128,160,'＋','font-size="11"');
 g+=wire('M30 170V40')+wire('M270 170V40');
 if(kind==='one'){g+=wire('M30 40H124M176 40H270')+res(150,40,lab.R1,hl==='R1')}
 else if(kind==='series'){g+=wire('M30 40H64M116 40H184M236 40H270')+res(90,40,lab.R1,hl==='R1')+res(210,40,lab.R2,hl==='R2');if(lab.V1)g+=sT(90,72,lab.V1,'text-anchor="middle" font-size="11" fill="'+BLU+'"');if(lab.V2)g+=sT(210,72,lab.V2,'text-anchor="middle" font-size="11" fill="'+BLU+'"')}
 else{g+=wire('M30 40H90M210 40H270M90 40V110M210 40V110M90 40H124M176 40H210M90 110H124M176 110H210')+res(150,40,lab.R1,hl==='R1')+res(150,110,lab.R2,hl==='R2');if(lab.I1)g+=sT(150,68,lab.I1,'text-anchor="middle" font-size="11" fill="'+BLU+'"');if(lab.I2)g+=sT(150,138,lab.I2,'text-anchor="middle" font-size="11" fill="'+BLU+'"')}
 if(lab.I)g+=`<path d="M270 120V90" stroke="${HL}" stroke-width="3"/><path d="M264 98l6-9l6 9" fill="none" stroke="${HL}" stroke-width="3"/>`+sT(262,108,lab.I,`text-anchor="end" font-size="12" fill="${HL}"`);
 return vS(W,H,g,'回路図')}

// ---- 電流計の目盛り ----
function sMeter(val,full,unit,{needle=true,show=false}={}){const c=[150,150],R=110;let g=`<path d="M40 150A110 110 0 0 1 260 150" fill="none" stroke="currentColor" stroke-width="2.4"/>`;
 const big=full===5||full===50||full===500?5:full===3||full===300||full===15||full===150?3:5;
 for(let i=0;i<=big*10;i++){const a=Math.PI-(i/(big*10))*Math.PI,r1=i%10===0?R-16:i%5===0?R-11:R-7,p=[c[0]+R*Math.cos(a),c[1]-R*Math.sin(a)],q=[c[0]+r1*Math.cos(a),c[1]-r1*Math.sin(a)];g+=`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="currentColor" stroke-width="${i%10?1:2}"/>`;
  if(i%10===0){const t=[c[0]+(R-30)*Math.cos(a),c[1]-(R-30)*Math.sin(a)];g+=vT(t[0].toFixed(1),(t[1]+4).toFixed(1),fm(full*i/(big*10)),'font-size="12" font-weight="800" text-anchor="middle" fill="currentColor"')}}
 if(needle){const a=Math.PI-val/full*Math.PI,p=[c[0]+(R+6)*Math.cos(a),c[1]-(R+6)*Math.sin(a)];g+=`<line x1="${c[0]}" y1="${c[1]}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="${HL}" stroke-width="3"/><circle cx="150" cy="150" r="6" fill="${HL}"/>`}
 g+=sT(150,176,`− 端子 ${fm(full)} ${unit} を使用`,'text-anchor="middle" font-size="12"')+(show?sT(150,110,`${fm(val)} ${unit}`,`text-anchor="middle" font-size="18" fill="${HL}" class="a-pop"`):'');
 return vS(300,186,g,'電流計の目盛り')}

// ---- 磁界：導線・コイル ----
function sField(kind,dir=1){let g=sAr('mf','#2b6bff');
 if(kind==='wire'){g+=`<circle cx="150" cy="95" r="16" fill="#fff" stroke="currentColor" stroke-width="2.4"/>`+(dir>0?`<circle cx="150" cy="95" r="4" fill="currentColor"/>`:`<path d="M140 85L160 105M160 85L140 105" stroke="currentColor" stroke-width="2.4"/>`);
  for(const r of[34,56,78])g+=`<circle cx="150" cy="95" r="${r}" fill="none" stroke="${BLU}" stroke-width="2" stroke-dasharray="4 4"/><path d="M${150+(dir>0?-6:6)} ${95-r}l${dir>0?-8:8} 0" stroke="${BLU}" stroke-width="2.5" marker-end="url(#mf)"/>`;
  g+=sT(150,190,dir>0?'電流が手前へ（●）→ 磁界は左回り':'電流が奥へ（×）→ 磁界は右回り（右ねじ）','text-anchor="middle" font-size="12"');return vS(300,200,g,'導線のまわりの磁界')}
 for(let i=0;i<6;i++)g+=`<ellipse cx="${100+i*20}" cy="95" rx="8" ry="36" fill="none" stroke="#d9884a" stroke-width="3"/>`;
 g+=`<path d="M30 95C30 30 270 30 270 95M30 95C30 160 270 160 270 95" fill="none" stroke="${BLU}" stroke-width="2" stroke-dasharray="5 4"/><path d="M60 95H240" stroke="${BLU}" stroke-width="2.5" marker-end="url(#mf)"/>`+sT(250,80,'N','font-size="18" fill="'+HL+'"')+sT(38,80,'S','font-size="18" fill="'+BLU+'"')+sT(150,186,'コイルの中は1方向の磁界。右手の4本の指を電流の向き → 親指がN極','text-anchor="middle" font-size="11"');
 return vS(300,196,g,'コイルの磁界')}

// ---- 細胞 ----
const CELLP=['核','細胞膜','細胞壁','葉緑体','液胞'];
function sCell(plant=true,hl='',marks=null){let g='';const lab=(p,x,y,lx,ly)=>{const t=marks?marks[p]:p;if(!t)return'';return sLn(x,y,lx,ly,'stroke-opacity=".6"')+sTh(lx+(lx>150?4:-4),ly+4,t,hl===p,`text-anchor="${lx>150?'start':'end'}"`)};
 if(plant){g+=`<rect x="80" y="30" width="140" height="130" rx="8" fill="#d9f2c7" stroke="${hl==='細胞壁'?HL:'#5a8a3a'}" stroke-width="7"/><rect x="86" y="36" width="128" height="118" rx="5" fill="none" stroke="${hl==='細胞膜'?HL:'currentColor'}" stroke-width="2"/>`;
  g+=`<rect x="120" y="58" width="80" height="78" rx="18" fill="#cfe8ff" stroke="${hl==='液胞'?HL:'#7aa2ff'}" stroke-width="${hl==='液胞'?3:1.5}"/>`;
  for(const[x,y]of[[100,50],[98,120],[160,46],[108,85],[205,145],[180,146]])g+=`<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="${hl==='葉緑体'?HL:'#3fa34d'}"/>`;
  g+=`<circle cx="104" cy="140" r="12" fill="${hl==='核'?HL:'#b48cff'}" stroke="currentColor"/>`;
  g+=lab('細胞壁',80,40,40,24)+lab('細胞膜',87,70,40,64)+lab('葉緑体',100,50,40,104)+lab('核',104,140,40,150)+lab('液胞',190,100,262,90);
  return vS(300,180,g,'植物の細胞')}
 g+=`<ellipse cx="150" cy="95" rx="80" ry="60" fill="#ffe1d6" stroke="${hl==='細胞膜'?HL:'currentColor'}" stroke-width="2.4"/><circle cx="140" cy="95" r="16" fill="${hl==='核'?HL:'#b48cff'}" stroke="currentColor"/>`+lab('核',140,95,40,95)+lab('細胞膜',220,80,262,70);
 return vS(300,180,g,'動物の細胞')}

// ---- 消化管 ----
const DIG=[['口','#ffb3a0'],['食道','#ffd1c2'],['胃','#ff8a7a'],['肝臓','#b5624a'],['胆のう','#7fd67f'],['すい臓','#ffd23f'],['小腸','#ffc2a8'],['大腸','#e8a07a']];
function sDigest(hl='',marks=null){const P={口:[150,26],食道:[150,64],胃:[178,112],肝臓:[118,110],胆のう:[132,128],すい臓:[168,140],小腸:[150,190],大腸:[150,190]};let g='';
 const on=k=>hl===k,f=k=>on(k)?HL:DIG.find(d=>d[0]===k)[1],st=k=>`stroke="${on(k)?HL:'currentColor'}" stroke-width="${on(k)?3:1.5}"${on(k)?' class="a-glow"':''}`;
 g+=`<path d="M120 22Q150 10 180 22Q172 34 150 34Q128 34 120 22Z" fill="${f('口')}" ${st('口')}/>`;
 g+=`<path d="M150 34V96" stroke="${f('食道')}" stroke-width="10" fill="none"/><path d="M150 34V96" stroke="${on('食道')?HL:'currentColor'}" stroke-width="1" fill="none"/>`;
 g+=`<path d="M86 152V176Q86 232 150 232Q214 232 214 176V152H194V176Q194 212 150 212Q106 212 106 176V152Z" fill="${f('大腸')}" ${st('大腸')}/>`;
 g+=`<path d="M112 164Q150 150 188 164Q194 184 170 190Q150 194 130 188Q110 182 116 200Q134 206 170 204" fill="none" stroke="${f('小腸')}" stroke-width="10"/><path d="M112 164Q150 150 188 164Q194 184 170 190Q150 194 130 188Q110 182 116 200Q134 206 170 204" fill="none" stroke="${on('小腸')?HL:'currentColor'}" stroke-width=".8"/>`;
 g+=`<path d="M86 96Q120 84 150 96L146 126Q120 134 90 124Z" fill="${f('肝臓')}" ${st('肝臓')}/>`;
 g+=`<path d="M150 96Q196 86 204 112Q200 136 168 132Q156 124 152 108Z" fill="${f('胃')}" ${st('胃')}/>`;
 g+=`<ellipse cx="128" cy="130" rx="7" ry="9" fill="${f('胆のう')}" ${st('胆のう')}/><path d="M140 144Q168 136 196 144Q192 152 168 152Q148 152 140 144Z" fill="${f('すい臓')}" ${st('すい臓')}/>`;
 const L={口:[150,22,226,20],食道:[150,64,226,58],胃:[190,108,246,100],肝臓:[100,104,40,92],胆のう:[128,132,40,134],すい臓:[186,146,246,142],小腸:[150,180,246,184],大腸:[96,196,40,200]};
 for(const k of Object.keys(L)){const t=marks?marks[k]:k;if(!t)continue;const[x,y,lx,ly]=L[k];g+=sLn(x,y,lx,ly,'stroke-opacity=".6"')+sTh(lx+(lx>150?4:-4),ly+4,t,on(k),`text-anchor="${lx>150?'start':'end'}"`)}
 return vS(300,240,g,'消化管')}

// ---- 血液の循環 ----
const VES=[['肺動脈','心臓から肺へ。静脈血が流れる'],['肺静脈','肺から心臓へ。動脈血が流れる'],['大動脈','心臓から全身へ。動脈血が流れる'],['大静脈','全身から心臓へ。静脈血が流れる']];
function sCirc(hl='',marks=null){let g=sAr('cr',HL)+sAr('cb',BLU);const on=k=>hl===k;
 g+=`<rect x="100" y="10" width="100" height="36" rx="12" fill="#ffd1dc" stroke="currentColor"/>`+sT(150,33,'肺','text-anchor="middle"')+`<rect x="80" y="196" width="140" height="34" rx="12" fill="#ffe8b0" stroke="currentColor"/>`+sT(150,218,'全身（からだの各部）','text-anchor="middle" font-size="12"');
 g+=`<path d="M120 100Q150 80 180 100Q194 130 150 156Q106 130 120 100Z" fill="#ff8a8a" stroke="currentColor" stroke-width="2"/>`+sT(150,128,'心臓','text-anchor="middle" font-size="12"');
 const v=(k,d,col,mk)=>`<path d="${d}" fill="none" stroke="${on(k)?HL:col}" stroke-width="${on(k)?6:4}" marker-end="url(#${mk})"${on(k)?' class="a-glow"':''}/>`;
 g+=v('肺動脈','M130 96Q112 70 120 50',BLU,'cb')+v('肺静脈','M180 50Q190 72 172 94',HL,'cr')+v('大動脈','M176 140Q238 160 214 192',HL,'cr')+v('大静脈','M86 192Q62 160 124 140',BLU,'cb');
 const L={肺動脈:[118,70,40,66],肺静脈:[186,70,256,66],大動脈:[226,166,262,160],大静脈:[74,166,40,160]};
 for(const k of Object.keys(L)){const t=marks?marks[k]:k;if(!t)continue;const[x,y,lx,ly]=L[k];g+=sLn(x,y,lx,ly,'stroke-opacity=".5"')+sTh(lx+(lx>150?4:-4),ly+4,t,on(k),`text-anchor="${lx>150?'start':'end'}" font-size="12"`)}
 g+=sT(150,248,'赤：動脈血（酸素が多い）　青：静脈血','text-anchor="middle" font-size="11"');
 return vS(300,256,g,'血液の循環')}

// ---- 蒸散の実験 ----
function sJosan(a,b,c,hl=''){const tube=(x,lab,cap,val,on)=>`<rect x="${x-16}" y="60" width="32" height="120" rx="10" fill="#e9f6ff" stroke="currentColor" stroke-width="2"/><rect x="${x-16}" y="${70+val*6}" width="32" height="${110-val*6}" fill="${WAT}" fill-opacity=".6"/><rect x="${x-16}" y="${66+val*6}" width="32" height="5" fill="#ffe08a"/>`+`<path d="M${x} 66V20" stroke="${GRN}" stroke-width="3"/><path d="M${x} 40q-22-6-24-22q20 0 24 18M${x} 34q22-6 24-22q-20 0-24 18" fill="#9be0bf" stroke="${GRN}" stroke-width="1.4"/>`+sT(x,198,lab,'text-anchor="middle"')+sT(x,214,cap,'text-anchor="middle" font-size="10"')+sT(x,232,val+' mL',`text-anchor="middle"${on?` fill="${HL}" class="a-blink"`:''}`);
 return vS(300,256,'<g transform="translate(0,16)">'+tube(60,'A','そのまま',a,hl==='A')+tube(150,'B','表にワセリン',b,hl==='B')+tube(240,'C','裏にワセリン',c,hl==='C')+'</g>'+sT(150,12,'水面の油で、水が出ていくのは葉や茎からだけ','text-anchor="middle" font-size="11"'),'蒸散の実験')}

// ---- 天気記号・風向風力 ----
const WSYM=['快晴','晴れ','くもり','雨','雪'];
function sWsym(w,{dir=null,f=0}={}){const c=[150,dir!=null?115:70],r=22;let g='';const D=['北','北北東','北東','東北東','東','東南東','南東','南南東','南','南南西','南西','西南西','西','西北西','北西','北北西'];
 if(dir!=null){const a=90-D.indexOf(dir)*22.5,P=(d,ang)=>[c[0]+d*Math.cos(ang*Math.PI/180),c[1]-d*Math.sin(ang*Math.PI/180)],p=P(r,a),q=P(r+72,a);g+=`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="currentColor" stroke-width="2.6"/>`;
  for(let i=0;i<f;i++){const s0=P(r+72-i*9,a),t=[s0[0]+18*Math.cos((a-70)*Math.PI/180),s0[1]-18*Math.sin((a-70)*Math.PI/180)];g+=`<line x1="${s0[0].toFixed(1)}" y1="${s0[1].toFixed(1)}" x2="${t[0].toFixed(1)}" y2="${t[1].toFixed(1)}" stroke="currentColor" stroke-width="2.6"/>`}
  g+=sT(28,24,'↑ 北','font-size="12"')}
 g+=`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${w==='雨'?'currentColor':'#fff'}" stroke="currentColor" stroke-width="2.4"/>`;
 if(w==='晴れ')g+=`<line x1="${c[0]}" y1="${c[1]-r}" x2="${c[0]}" y2="${c[1]+r}" stroke="currentColor" stroke-width="2.4"/>`;
 if(w==='くもり')g+=`<circle cx="${c[0]}" cy="${c[1]}" r="11" fill="none" stroke="currentColor" stroke-width="2.4"/>`;
 if(w==='雪')g+=`<path d="M${c[0]} ${c[1]-15}v30M${c[0]-13} ${c[1]-8}l26 16M${c[0]+13} ${c[1]-8}l-26 16" stroke="currentColor" stroke-width="2.4"/>`;
 return vS(300,dir!=null?230:140,g,'天気記号')}
// ---- 前線 ----
const FR4=['寒冷前線','温暖前線','停滞前線','閉塞前線'];
function sFront(k,lab=true){let g=`<path d="M20 60H280" stroke="${k==='寒冷前線'?BLU:k==='温暖前線'?HL:k==='閉塞前線'?'#9b59b6':'currentColor'}" stroke-width="3"/>`;
 for(let i=0;i<5;i++){const x=40+i*50;if(k==='寒冷前線'||(k==='停滞前線'&&i%2===0)||k==='閉塞前線')g+=`<path d="M${x} 60L${x+10} 42L${x+20} 60Z" fill="${k==='停滞前線'||k==='寒冷前線'?BLU:'#9b59b6'}"/>`;
  if(k==='温暖前線'||(k==='停滞前線'&&i%2)||k==='閉塞前線')g+=`<path d="M${k==='閉塞前線'?x+24:x} 60A10 10 0 0 ${k==='停滞前線'?0:1} ${k==='閉塞前線'?x+44:x+20} 60Z" fill="${k==='停滞前線'?HL:k==='温暖前線'?HL:'#9b59b6'}" ${k==='停滞前線'?'transform="rotate(180 '+(x+10)+' 60)"':''}/>`}
 if(lab)g+=sT(150,100,k,'text-anchor="middle" font-size="15"');return vS(300,110,g,'前線の記号')}
function sFrontX(k){// 断面図
 const cold=k==='寒冷前線';let g=sAr('fa',HL);
 g+=cold?`<path d="M20 170L150 170Q180 170 230 60L280 60V170Z" fill="#cfe2ff" stroke="${BLU}" stroke-width="2"/><path d="M60 150L140 160" stroke="${BLU}" stroke-width="3" marker-end="url(#fa)"/>`+sT(240,150,'寒気','font-size="14" fill="'+BLU+'"')+sT(70,110,'暖気','font-size="14" fill="'+HL+'"')+`<path d="M180 100Q210 40 240 30Q260 50 230 80Z" fill="#9aa3ad"/>`+sT(150,22,'積乱雲 → 短時間の強い雨・気温が下がる','text-anchor="middle" font-size="11"')
  :`<path d="M20 170L280 170L280 60Q160 120 60 170Z" fill="#ffd6cc" stroke="${HL}" stroke-width="2"/>`+sT(60,120,'寒気','font-size="14" fill="'+BLU+'"')+sT(220,110,'暖気','font-size="14" fill="'+HL+'"')+`<path d="M90 120Q170 80 270 60Q200 50 100 110Z" fill="#cdd3da"/>`+sT(150,22,'乱層雲 → 長い時間のおだやかな雨・気温が上がる','text-anchor="middle" font-size="11"');
 return vS(300,190,g+`<line x1="20" y1="170" x2="280" y2="170" stroke="currentColor" stroke-width="2"/>`,k+'の断面')}
// ---- 飽和水蒸気量のグラフ ----
const SAT={0:4.8,5:6.8,10:9.4,15:12.8,20:17.3,25:23.1,30:30.4};
function sSat(T,w,{dew=false}={}){const pts=Object.entries(SAT).map(([t,v])=>[+t,v]);let s=sChart(pts,{xl:'気温（℃）',yl:'g/m³',xmax:30,ymax:32});
 const X=v=>46+v/30*(300-46-16),Y=v=>172-v/32*152;let add=`<line x1="${X(T)}" y1="${Y(SAT[T])}" x2="${X(T)}" y2="${Y(w)}" stroke="${HL}" stroke-width="5" stroke-opacity=".5"/><rect x="${X(T)-4}" y="${Y(w)}" width="8" height="${172-Y(w)}" fill="${WAT}" fill-opacity=".8"/>`+sT(T>=20?X(T)-8:X(T)+8,Y(w)+4,`実際 ${w} g`,`font-size="11" fill="${BLU}" text-anchor="${T>=20?'end':'start'}"`)+sT(T>=20?X(T)-8:X(T)+8,Y(SAT[T])+(T>=25?10:-4),`最大 ${SAT[T]} g`,`font-size="11" fill="${HL}" text-anchor="${T>=20?'end':'start'}"`);
 if(dew){const d=+Object.keys(SAT).find(t=>SAT[t]===w);add+=`<path d="M${X(T)} ${Y(w)}H${X(d)}V172" fill="none" stroke="${HL}" stroke-width="2" stroke-dasharray="5 4" class="a-draw" pathLength="100"/>`+sT(X(d),190,`露点 ${d}℃`,`text-anchor="middle" font-size="12" fill="${HL}"`)}
 return s.replace('</svg>',add+'</svg>')}
// ---- 圧力：直方体を置く面 ----
function sPress(a,b,c,face){const s=7,A=a*s,B=b*s*.5,C=c*s,x0=60,y0=40+B;const fill=(f)=>`fill="${face===f?HL:'#ffe08a'}" fill-opacity="${face===f?.6:.5}" stroke="currentColor" stroke-width="2"`;
 return vS(300,Math.max(150,y0+C+40),`<path d="M${x0} ${y0}h${A}v${C}h${-A}Z" ${fill('前')}/><path d="M${x0} ${y0}l${B} ${-B}h${A}l${-B} ${B}Z" ${fill('上')}/><path d="M${x0+A} ${y0}l${B} ${-B}v${C}l${-B} ${B}Z" ${fill('横')}/>`+sT(x0+A/2,y0+C+18,a+' cm','text-anchor="middle"')+sT(x0+A+B/2+6,y0+C-B/2+12,b+' cm')+sT(x0+A+B+8,y0-B+C/2,c+' cm'),'直方体')}
