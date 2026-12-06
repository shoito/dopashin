// 音楽の図：鍵盤・五線譜・強弱・速度・オーケストラ・箏・くり返し記号
const TM=(x,y,t,o='')=>vT(x,y,t,`text-anchor="middle" font-size="12" font-weight="800" fill="currentColor" ${o}`);
const OM=['ド','レ','ミ','ファ','ソ','ラ','シ'],OJ=['ハ','ニ','ホ','ヘ','ト','イ','ロ'],OE=['C','D','E','F','G','A','B'];
// 鍵盤：白鍵 n（0=ド）を hl に。blk は黒鍵の番号（0=ド♯…）
function fKey(hl=[],{blk=[],from=0,n=8,lab=true,deg=null}={}){const w=34,h=120,x0=10;let g='';
 for(let i=0;i<n;i++){const k=(from+i)%7,on=hl.includes(from+i);g+=`<rect x="${x0+i*w}" y="10" width="${w}" height="${h}" rx="4" fill="${on?'var(--c,#ffd23f)':'#fff'}" stroke="#2e2b33" stroke-width="1.6"/>`;if(lab)g+=vT(x0+i*w+w/2,h,OM[k],`text-anchor="middle" font-size="12" font-weight="900" fill="#2e2b33"`)}
 for(let i=0;i<n-1;i++){const k=(from+i)%7;if(k===2||k===6)continue;const on=blk.includes(from+i);g+=`<rect x="${x0+i*w+w*.66}" y="10" width="${w*.68}" height="72" rx="3" fill="${on?'var(--c2,#ff3b5c)':'#2e2b33'}"/>`}
 if(deg)g+=`<path d="M${x0+deg[0]*w+w/2} ${h+22} H${x0+deg[1]*w+w/2}" stroke="var(--c2,#ff3b5c)" stroke-width="3"/>`+TM(x0+(deg[0]+deg[1])/2*w+w/2,h+40,(deg[1]-deg[0]+1)+'度',`fill="var(--c2,#ff3b5c)"`);
 return vS(x0*2+n*w,deg?h+48:h+20,g,'鍵盤')}
// 五線譜（ト音記号）に音符。pos：0＝下のド（C4）、1＝レ…
const gclef=(x,y)=>`<path d="M${x+10} ${y+66} C${x-6} ${y+58} ${x+2} ${y+30} ${x+16} ${y+26} C${x+30} ${y+22} ${x+30} ${y+44} ${x+16} ${y+46} C${x+4} ${y+48} ${x+4} ${y+34} ${x+14} ${y+32} M${x+16} ${y+70} L${x+12} ${y-6} C${x+10} ${y-16} ${x+24} ${y-14} ${x+20} ${y-2} C${x+16} ${y+10} ${x+4} ${y+18} ${x+4} ${y+36}" fill="none" stroke="currentColor" stroke-width="2.6"/>`;
function fStaff(ps=[],{hl=-1,names=false}={}){const W=80+ps.length*56,top=30,gap=12,Y=p=>top+gap*4-(p-2)*gap/2;let g='';for(let i=0;i<5;i++)g+=`<line x1="10" y1="${top+i*gap}" x2="${W-10}" y2="${top+i*gap}" stroke="currentColor" stroke-width="1.4"/>`;g+=gclef(14,top-4);
 ps.forEach((p,i)=>{const x=78+i*56,y=Y(p),on=i===hl||hl===-2;if(p<=0)for(let q=0;q>=p;q-=2)g+=`<line x1="${x-16}" y1="${Y(q)}" x2="${x+16}" y2="${Y(q)}" stroke="currentColor" stroke-width="1.4"/>`;if(p>=12)for(let q=12;q<=p;q+=2)g+=`<line x1="${x-16}" y1="${Y(q)}" x2="${x+16}" y2="${Y(q)}" stroke="currentColor" stroke-width="1.4"/>`;
  g+=`<ellipse cx="${x}" cy="${y}" rx="9" ry="6.5" transform="rotate(-20 ${x} ${y})" fill="${on?'var(--c2,#ff3b5c)':'currentColor'}"/><line x1="${p<6?x+8:x-8}" y1="${y}" x2="${p<6?x+8:x-8}" y2="${p<6?y-38:y+38}" stroke="${on?'var(--c2,#ff3b5c)':'currentColor'}" stroke-width="2"/>`;
  if(names)g+=TM(x,top+gap*4+44,OM[((p%7)+7)%7],on?'fill="var(--c2,#ff3b5c)"':'')});
 return vS(W,top+gap*4+(names?54:40),g,'五線譜')}
// 強弱：pp〜ff の階段
const DYN=[['pp','ごく弱く'],['p','弱く'],['mp','少し弱く'],['mf','少し強く'],['f','強く'],['ff','ごく強く']];
function fDyn(hl){let g='';DYN.forEach(([s,j],i)=>{const h=18+i*14,x=14+i*52,on=s===hl;g+=`<rect x="${x}" y="${110-h}" width="44" height="${h}" rx="6" fill="${on?'var(--c2,#ff3b5c)':'var(--c,#ffd23f)'}" fill-opacity="${on?1:.45}"/>`+vT(x+22,104-h,s,`text-anchor="middle" font-size="16" font-weight="900" font-style="italic" fill="currentColor"`)+vT(x+22,128,j,`text-anchor="middle" font-size="10" font-weight="800" fill="currentColor"`)});return vS(330,136,g,'強弱記号')}
// 速度：遅い→速い
const TEMPO=[['Largo','幅広くゆるやかに'],['Andante','歩くような速さで'],['Moderato','中ぐらいの速さで'],['Allegro','速く']];
function fTempo(hl){let g=`<defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#7aa2ff"/><stop offset="1" stop-color="#ff3b5c"/></linearGradient></defs><rect x="14" y="56" width="302" height="10" rx="5" fill="url(#tg)"/>`+vT(14,92,'遅い','font-size="11" fill="currentColor"')+vT(316,92,'速い','text-anchor="end" font-size="11" fill="currentColor"');
 TEMPO.forEach(([s,j],i)=>{const x=40+i*84,on=s===hl;g+=`<circle cx="${x}" cy="61" r="${on?11:7}" fill="${on?'var(--c2,#ff3b5c)':'currentColor'}"/>`+vT(x,40,s,`text-anchor="middle" font-size="${on?15:12}" font-weight="900" font-style="italic" fill="${on?'var(--c2,#ff3b5c)':'currentColor'}"`)+(on?vT(Math.min(Math.max(x,70),260),112,j,`text-anchor="middle" font-size="12" font-weight="800" fill="currentColor"`):'')});return vS(330,122,g,'速度記号')}
// オーケストラの配置（客席から見て）
const ORCH=[['弦楽器','#3fd4b4','バイオリン・ビオラ・チェロ・コントラバス'],['木管楽器','#ffd23f','フルート・オーボエ・クラリネット・ファゴット'],['金管楽器','#ff8a5c','トランペット・ホルン・トロンボーン・チューバ'],['打楽器','#c58bff','ティンパニ・シンバル・大太鼓']];
function fOrch(hl){const arc=(r1,r2,a1,a2,col,on)=>{const cx=170,cy=200,p=(r,a)=>[cx+r*Math.cos(a),cy-r*Math.sin(a)];const[a,b]=[p(r2,a1),p(r2,a2)],[c,d]=[p(r1,a2),p(r1,a1)];return`<path d="M${a} A${r2} ${r2} 0 0 0 ${b} L${c} A${r1} ${r1} 0 0 1 ${d}Z" fill="${col}" fill-opacity="${on?1:.35}" stroke="#fff" stroke-width="2"/>`};
 let g=arc(30,95,0.05,Math.PI-.05,ORCH[0][1],hl===0)+arc(95,135,0.55,Math.PI-.55,ORCH[1][1],hl===1)+arc(135,170,0.75,Math.PI-.75,ORCH[2][1],hl===2)+arc(135,170,0.2,0.72,ORCH[3][1],hl===3);
 g+=`<rect x="155" y="196" width="30" height="14" rx="3" fill="currentColor"/>`+TM(170,226,'指揮者')+ORCH.map(([n],i)=>TM([170,170,170,280][i],[150,82,48,120][i],n,hl===i?'font-size="14"':'')).join('')+(hl>=0?TM(170,250,ORCH[hl][2],'font-size="11"'):'');return vS(340,258,g,'オーケストラの配置')}
// 箏（13本の弦と柱）
function fKoto(hl=''){let g=`<rect x="20" y="30" width="300" height="90" rx="14" fill="#c98a4b" fill-opacity=".55" stroke="currentColor" stroke-width="2"/>`;for(let i=0;i<13;i++){const y=38+i*6.2;g+=`<line x1="30" y1="${y}" x2="310" y2="${y}" stroke="#fff" stroke-width="1.4"/><path d="M${150+((i*37)%90)} ${y+3} l4 -6 l4 6z" fill="${hl==='柱'?'var(--c2,#ff3b5c)':'#fff'}"/>`}
 g+=TM(170,20,'弦は13本（一〜十・斗・為・巾）')+TM(70,140,'竜頭（右側）')+TM(270,140,hl==='柱'?'柱（じ）で音の高さを決める':'爪をはめて弾く');return vS(340,150,g,'箏')}
// くり返し：小節を矢印で
function fRepeat(kind){const bars=['A','B','C','D'];let g=vArrowDef('rp');bars.forEach((b,i)=>{g+=`<rect x="${14+i*76}" y="40" width="70" height="40" rx="6" fill="var(--c,#ffd23f)" fill-opacity=".35" stroke="currentColor"/>`+TM(49+i*76,66,b,'font-size="15"')});
 const lab={dc:['D.C.','Fine'],ds:['D.S.','Fine'],rep:[':‖','‖:']}[kind]||['',''];
 if(kind==='dc'){g+=TM(316,34,'D.C.','fill="var(--c2,#ff3b5c)"')+TM(125,34,'Fine','fill="var(--c2,#ff3b5c)"')+`<path d="M300 86 C300 118 30 118 30 86" fill="none" stroke="var(--c2,#ff3b5c)" stroke-width="2.4" marker-end="url(#rp)"/>`+TM(170,130,'A→B→C→D→（始めに戻る）→A→B で終わり')}
 else if(kind==='ds'){g+=TM(316,34,'D.S.','fill="var(--c2,#ff3b5c)"')+TM(90,34,'𝄋','font-size="18" fill="var(--c2,#ff3b5c)"')+TM(201,34,'Fine','fill="var(--c2,#ff3b5c)"')+`<path d="M300 86 C300 118 106 118 106 86" fill="none" stroke="var(--c2,#ff3b5c)" stroke-width="2.4" marker-end="url(#rp)"/>`+TM(170,130,'A→B→C→D→（𝄋 に戻る）→B→C で終わり')}
 else{g+=`<line x1="88" y1="38" x2="88" y2="82" stroke="currentColor" stroke-width="4"/><circle cx="96" cy="52" r="3" fill="currentColor"/><circle cx="96" cy="68" r="3" fill="currentColor"/><line x1="240" y1="38" x2="240" y2="82" stroke="currentColor" stroke-width="4"/><circle cx="232" cy="52" r="3" fill="currentColor"/><circle cx="232" cy="68" r="3" fill="currentColor"/><path d="M236 86 C236 112 92 112 92 86" fill="none" stroke="var(--c2,#ff3b5c)" stroke-width="2.4" marker-end="url(#rp)"/>`+TM(170,130,'A→B→C→B→C→D（反復記号の間を2回）')}
 return vS(330,140,g,'くり返しの記号')}
// 時代区分の年表
const MERAS=[['バロック',1600,1750,'#7aa2ff','バッハ・ヴィヴァルディ・ヘンデル'],['古典派',1750,1820,'#3fd4b4','ハイドン・モーツァルト・ベートーヴェン'],['ロマン派',1820,1900,'#ff8a5c','シューベルト・ショパン・スメタナ・ヴェルディ'],['近現代',1900,2000,'#c58bff','ドビュッシー・ラヴェル・ストラヴィンスキー']];
function fEra(hl){const X=y=>14+(y-1600)/400*312;let g='';MERAS.forEach(([n,a,b,c,p],i)=>{const on=i===hl;g+=`<rect x="${X(a)}" y="40" width="${X(b)-X(a)-2}" height="34" rx="6" fill="${c}" fill-opacity="${on?1:.35}"/>`+TM((X(a)+X(b))/2,62,n,on?'font-size="13"':'font-size="11"')});[1600,1700,1800,1900,2000].forEach(y=>g+=vT(X(y),92,y,'text-anchor="middle" font-size="10" fill="currentColor"'));if(hl>=0)g+=TM(170,22,MERAS[hl][4],'fill="var(--c2,#ff3b5c)"');return vS(340,100,g,'西洋音楽の時代')}
