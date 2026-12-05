// 中3理科の図解（chu1・chu2 の理科の図解を include して使う）
// ---- 原子の構造 ----
function u3Atom(hl='',marks=null){const c=[150,100];let g='';for(const r of[60,88])g+=`<circle cx="150" cy="100" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-dasharray="4 4"/>`;
 g+=`<circle cx="150" cy="100" r="26" fill="${hl==='原子核'?HL:'#ffe08a'}" fill-opacity=".6" stroke="currentColor"/>`;
 for(const[x,y,p]of[[140,92,1],[158,94,0],[146,108,1],[162,108,0],[150,100,1]])g+=`<circle cx="${x}" cy="${y}" r="8" fill="${p?(hl==='陽子'?HL:'#ff8a7a'):(hl==='中性子'?HL:'#cfd6dc')}" stroke="currentColor" stroke-width=".8"/>`+(p?vT(x,y+4,'+','font-size="10" text-anchor="middle" font-weight="900" fill="#fff"'):'');
 for(const a of[30,150,270])g+=`<circle cx="${150+60*Math.cos(a*Math.PI/180)}" cy="${100-60*Math.sin(a*Math.PI/180)}" r="6" fill="${hl==='電子'?HL:BLU}"/>`+vT(150+60*Math.cos(a*Math.PI/180),104-60*Math.sin(a*Math.PI/180),'−','font-size="10" text-anchor="middle" font-weight="900" fill="#fff"');
 const L={陽子:[140,92,40,40],中性子:[162,108,260,150],電子:[202,70,262,40],原子核:[150,126,40,170]};for(const k in L){const t=marks?marks[k]:k;if(!t)continue;const[x,y,lx,ly]=L[k];g+=sLn(x,y,lx,ly,'stroke-opacity=".5"')+sTh(lx+(lx>150?4:-4),ly+4,t,hl===k,`text-anchor="${lx>150?'start':'end'}"`)}
 return vS(300,200,g,'原子の構造')}
// ---- イオン（記号のバッジ）----
const ION={H:['H⁺','水素イオン','+'],Na:['Na⁺','ナトリウムイオン','+'],K:['K⁺','カリウムイオン','+'],Cu:['Cu²⁺','銅イオン','+'],Zn:['Zn²⁺','亜鉛イオン','+'],Mg:['Mg²⁺','マグネシウムイオン','+'],Ca:['Ca²⁺','カルシウムイオン','+'],Ag:['Ag⁺','銀イオン','+'],NH4:['NH₄⁺','アンモニウムイオン','+'],Cl:['Cl⁻','塩化物イオン','-'],OH:['OH⁻','水酸化物イオン','-'],SO4:['SO₄²⁻','硫酸イオン','-'],CO3:['CO₃²⁻','炭酸イオン','-'],NO3:['NO₃⁻','硝酸イオン','-']};
function u3Ions(list,hl=-1){return vChips(list.map(([k,n],i)=>[`${ION[k][0]}${n>1?' ×'+n:''}<small>${ION[k][1]}</small>`,(ION[k][2]==='+'?'r':'x')+(i===hl?' a-pop':'')]),'lab')}
// ---- 電池（亜鉛と銅）----
function u3Cell(kind='daniell',show=false){let g=sAr('el',BLU)+sAr('cu',HL);
 g+=`<rect x="30" y="80" width="110" height="100" rx="8" fill="${WAT}" fill-opacity=".35" stroke="currentColor" stroke-width="2"/><rect x="160" y="80" width="110" height="100" rx="8" fill="${kind==='daniell'?'#7fb6ff':WAT}" fill-opacity=".4" stroke="currentColor" stroke-width="2"/>`;
 if(kind==='daniell')g+=`<rect x="138" y="110" width="24" height="50" fill="#e8e1d2" stroke="currentColor"/>`+sT(150,198,'セロハン','text-anchor="middle" font-size="10"');
 g+=`<rect x="70" y="50" width="14" height="110" fill="#a6b5c7" stroke="currentColor"/><rect x="216" y="50" width="14" height="110" fill="#d9884a" stroke="currentColor"/>`+sT(77,44,'亜鉛板','text-anchor="middle" font-size="11"')+sT(223,44,'銅板','text-anchor="middle" font-size="11"');
 g+=`<path d="M77 50V20H223V50" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="150" cy="20" r="11" fill="#fff" stroke="currentColor" stroke-width="2"/>`+vT(150,24,'M','font-size="11" text-anchor="middle" font-weight="900" fill="currentColor"');
 g+=sT(85,150,kind==='daniell'?'硫酸亜鉛':'うすい塩酸','font-size="10"')+sT(165,150,kind==='daniell'?'硫酸銅':'','font-size="10"');
 if(show){g+=`<path d="M100 14H128" stroke="${BLU}" stroke-width="2.5" marker-end="url(#el)" class="a-fade"/>`+sT(108,8,'電子 →','font-size="10" fill="'+BLU+'"')+sT(56,80,'−極','font-size="14" fill="'+BLU+'"')+sT(236,80,'＋極','font-size="14" fill="'+HL+'"')+sT(60,120,'Zn → Zn²⁺','font-size="10"')+sT(186,120,'Cu²⁺ → Cu','font-size="10"')}
 return vS(300,210,g,'電池')}
// ---- 中和とイオンの数のグラフ ----
function u3Neut(ion,show=true){const pts={H:[[0,8],[8,0],[16,0]],Cl:[[0,8],[8,8],[16,8]],Na:[[0,0],[8,8],[16,16]],OH:[[0,0],[8,0],[16,8]]}[ion];const lab={H:'H⁺',Cl:'Cl⁻',Na:'Na⁺',OH:'OH⁻'}[ion];
 return sChart(pts,{xl:'加えた水酸化ナトリウム水溶液',yl:'イオンの数',xmax:16,ymax:16}).replace('</svg>',(show?sT(150,24,lab+' の数','text-anchor="middle" fill="'+HL+'"')+`<path d="M${46+8/16*(300-62)} 20V172" stroke="${HL}" stroke-dasharray="4 4"/>`+sT(46+8/16*(300-62),190,'ちょうど中和','text-anchor="middle" font-size="10" fill="'+HL+'"'):'')+'</svg>')}
// ---- pH のものさし ----
function u3pH(v){const X=p=>20+p/14*280;let g='';for(let p=0;p<14;p++)g+=`<rect x="${X(p)}" y="40" width="${280/14}" height="26" fill="hsl(${p<7?p*18:p===7?120:120+(p-7)*20},75%,60%)"/>`;g+=[0,7,14].map(p=>vT(X(p),84,p,'font-size="11" text-anchor="middle" fill="currentColor"')).join('')+sT(X(2),30,'酸性','text-anchor="middle" font-size="12"')+sT(X(7),30,'中性','text-anchor="middle" font-size="12"')+sT(X(12),30,'アルカリ性','text-anchor="middle" font-size="12"');
 if(v!=null)g+=`<path d="M${X(v)} 70l-7 12h14z" fill="${HL}" class="a-pop"/>`;return vS(320,96,g,'pH')}
// ---- 細胞分裂 ----
const MIT=['分裂前（核の中に染色体）','染色体が見えるようになる','染色体が中央に並ぶ','染色体が両はしへ分かれる','しきりができる（植物）','2つの細胞になる'];
function u3Mit(k,small=false){const W=small?60:120,H=small?60:110,cx=W/2,cy=H/2,s=small?.5:1;let g=`<rect x="${4*s}" y="${4*s}" width="${W-8*s}" height="${H-8*s}" rx="${10*s}" fill="#d9f2c7" stroke="#5a8a3a" stroke-width="${3*s}"/>`;
 const chr=(x,y,r=0)=>`<path d="M${x-6*s} ${y-8*s}l${12*s} ${16*s}M${x+6*s} ${y-8*s}l${-12*s} ${16*s}" stroke="${HL}" stroke-width="${3*s}" transform="rotate(${r} ${x} ${y})"/>`;
 if(k===0)g+=`<circle cx="${cx}" cy="${cy}" r="${20*s}" fill="#b48cff" fill-opacity=".6" stroke="currentColor"/>`;
 if(k===1)g+=`<circle cx="${cx}" cy="${cy}" r="${24*s}" fill="none" stroke="currentColor" stroke-dasharray="3 3"/>`+chr(cx-10*s,cy-6*s,20)+chr(cx+10*s,cy+6*s,-30)+chr(cx+8*s,cy-10*s,60);
 if(k===2)g+=chr(cx,cy-18*s,90)+chr(cx,cy,90)+chr(cx,cy+18*s,90);
 if(k===3)for(const x of[cx-26*s,cx+26*s])g+=`<path d="M${x} ${cy-20*s}v${40*s}" stroke="${HL}" stroke-width="${4*s}" stroke-dasharray="${6*s} ${4*s}"/>`;
 if(k===4)g+=`<path d="M${cx} ${8*s}V${H-8*s}" stroke="#5a8a3a" stroke-width="${3*s}"/>`+[cx-28*s,cx+28*s].map(x=>`<circle cx="${x}" cy="${cy}" r="${12*s}" fill="none" stroke="currentColor" stroke-dasharray="3 3"/>`).join('');
 if(k===5)g+=`<path d="M${cx} ${4*s}V${H-4*s}" stroke="#5a8a3a" stroke-width="${4*s}"/>`+[cx-28*s,cx+28*s].map(x=>`<circle cx="${x}" cy="${cy}" r="${14*s}" fill="#b48cff" fill-opacity=".6" stroke="currentColor"/>`).join('');
 return small?g:vS(W,H,g,'細胞分裂')}
// ---- 遺伝（かけ合わせの表）----
function u3Punnett(p1,p2,hl=true){const a=[...p1],b=[...p2];const cell=(x,y)=>{const t=[a[x],b[y]].sort().join('');const dom=/[A-Z]/.test(t);return{t,dom}};let g='';const s=60,x0=80,y0=50;
 g+=a.map((c,i)=>sT(x0+i*s+s/2,y0-12,c,`text-anchor="middle" font-size="18"`)).join('')+b.map((c,j)=>sT(x0-16,y0+j*s+s/2+6,c,`text-anchor="middle" font-size="18"`)).join('')+sT(x0+s,22,'親1の生殖細胞','text-anchor="middle" font-size="11"')+sT(30,y0+s,'親2','text-anchor="middle" font-size="11"');
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){const c=cell(i,j);g+=`<rect x="${x0+i*s}" y="${y0+j*s}" width="${s}" height="${s}" fill="${c.dom?'#ffe08a':'#cfe2ff'}" stroke="currentColor" class="a-pop" style="animation-delay:${(i*2+j)*.15}s"/>`+sT(x0+i*s+s/2,y0+j*s+s/2+7,c.t,'text-anchor="middle" font-size="20"')}
 if(hl){const all=[0,1].flatMap(i=>[0,1].map(j=>cell(i,j)));const d=all.filter(c=>c.dom).length;g+=sT(x0+s*2+16,y0+s,`顕性 ${d}`,'font-size="13" fill="#b8860b"')+sT(x0+s*2+16,y0+s+22,`潜性 ${4-d}`,'font-size="13" fill="'+BLU+'"')}
 return vS(300,y0+2*s+14,g,'かけ合わせの表')}
// ---- 力の合成（平行四辺形）----
function u3Force(f1,f2,ang,show=false){const O=[70,150],k=Math.min(16,150/Math.max(f1,f2)),P=[O[0]+f1*k,O[1]],a=ang*Math.PI/180,Q=[O[0]+f2*k*Math.cos(a),O[1]-f2*k*Math.sin(a)],Rr=[P[0]+Q[0]-O[0],P[1]+Q[1]-O[1]];let g=sAr('f1',BLU)+sAr('f2','#14a37f')+sAr('fr',HL);
 g+=`<line x1="${O[0]}" y1="${O[1]}" x2="${P[0]}" y2="${P[1]}" stroke="${BLU}" stroke-width="3" marker-end="url(#f1)"/><line x1="${O[0]}" y1="${O[1]}" x2="${Q[0].toFixed(1)}" y2="${Q[1].toFixed(1)}" stroke="#14a37f" stroke-width="3" marker-end="url(#f2)"/>`+sT((O[0]+P[0])/2,O[1]+18,f1+' N','text-anchor="middle" font-size="12" fill="'+BLU+'"')+sT(Q[0]-10,Q[1]-6,f2+' N','text-anchor="end" font-size="12" fill="#14a37f"');
 if(show)g+=`<path d="M${P[0]} ${P[1]}L${Rr[0].toFixed(1)} ${Rr[1].toFixed(1)}L${Q[0].toFixed(1)} ${Q[1].toFixed(1)}" fill="none" stroke="currentColor" stroke-dasharray="5 4" class="a-fade"/><line x1="${O[0]}" y1="${O[1]}" x2="${Rr[0].toFixed(1)}" y2="${Rr[1].toFixed(1)}" stroke="${HL}" stroke-width="4" marker-end="url(#fr)" class="a-fade d1"/>`+sT(Rr[0]+6,Rr[1],'合力','font-size="12" fill="'+HL+'"');
 return vS(Math.max(300,Rr[0]+60),180,g,'力の合成')}
// ---- 浮力（ばねばかり）----
function u3Buoy(air,water,show=false){let g=`<path d="M60 10V40M200 10V40" stroke="currentColor" stroke-width="2"/><rect x="48" y="40" width="24" height="40" rx="5" fill="#fff" stroke="currentColor"/><rect x="188" y="40" width="24" height="40" rx="5" fill="#fff" stroke="currentColor"/>`+sT(60,64,air+'N','text-anchor="middle" font-size="10"')+sT(200,64,water+'N','text-anchor="middle" font-size="10"');
 g+=`<path d="M60 80V100M200 80V140" stroke="currentColor"/><rect x="45" y="100" width="30" height="30" fill="#a6b5c7" stroke="currentColor"/><rect x="150" y="110" width="100" height="70" fill="${WAT}" fill-opacity=".5" stroke="currentColor"/><rect x="185" y="140" width="30" height="30" fill="#a6b5c7" stroke="currentColor"/>`+sT(60,150,'空気中','text-anchor="middle" font-size="11"')+sT(200,198,'水中','text-anchor="middle" font-size="11"');
 if(show)g+=sAr('bu',HL)+`<line x1="230" y1="170" x2="230" y2="140" stroke="${HL}" stroke-width="3" marker-end="url(#bu)" class="a-fade"/>`+sT(236,158,'浮力 '+fm(air-water)+'N','font-size="12" fill="'+HL+'"');
 return vS(300,206,g,'浮力')}
// ---- 記録タイマーのテープ ----
function u3Tape(lens,hl=-1){const k=Math.min(4,260/lens.reduce((a,b)=>Math.max(a,b),1)/1.2);let g='';lens.forEach((L,i)=>{const x=20+i*(Math.min(48,260/lens.length)),h=L*k;g+=`<rect x="${x}" y="${170-h}" width="${Math.min(40,240/lens.length)}" height="${h}" fill="${i===hl?HL:'#ffe08a'}" fill-opacity=".7" stroke="currentColor"/>`+vT(x+Math.min(20,120/lens.length),186,fm(L),'font-size="10" text-anchor="middle" fill="currentColor"')});
 return vS(300,196,g+sT(20,16,'0.1秒ごとに切ったテープ（cm）','font-size="11"'),'記録タイマー')}
// ---- 天球と日周運動 ----
function u3Sky(dir,hours=0,show=false){const c=[150,150],r=110;let g=`<path d="M40 150A110 110 0 0 1 260 150" fill="none" stroke="currentColor" stroke-opacity=".4"/><line x1="20" y1="150" x2="280" y2="150" stroke="currentColor" stroke-width="2"/>`+sT(150,170,dir==='南'?'南':dir==='北'?'北':dir==='東'?'東':'西','text-anchor="middle"');
 if(dir==='北'){g=`<circle cx="150" cy="100" r="5" fill="${HL}"/>`+sT(160,96,'北極星','font-size="11"')+`<circle cx="150" cy="100" r="60" fill="none" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".4"/><line x1="20" y1="180" x2="280" y2="180" stroke="currentColor" stroke-width="2"/>`+sT(150,198,'北','text-anchor="middle"');const a0=60,a1=a0+15*hours;const P=[150+60*Math.cos(a0*Math.PI/180),100-60*Math.sin(a0*Math.PI/180)],Q=[150+60*Math.cos(a1*Math.PI/180),100-60*Math.sin(a1*Math.PI/180)];g+=`<circle cx="${P[0]}" cy="${P[1]}" r="6" fill="#ffd23f" stroke="currentColor"/>`+(show?`<path d="M${P[0]} ${P[1]}A60 60 0 0 0 ${Q[0].toFixed(1)} ${Q[1].toFixed(1)}" fill="none" stroke="${HL}" stroke-width="3" class="a-draw" pathLength="100"/><circle cx="${Q[0].toFixed(1)}" cy="${Q[1].toFixed(1)}" r="6" fill="${HL}" class="a-pop d2"/>`+sT(150,30,`反時計回りに ${15*hours}°`,'text-anchor="middle" font-size="12" fill="'+HL+'"'):'');return vS(300,206,g,'北の空')}
 return vS(300,180,g,'空')}
// ---- 南中高度（季節）----
function u3Alt(lat,season,show=true){const alt=season==='夏至'?90-lat+23.4:season==='冬至'?90-lat-23.4:90-lat;const O=[150,150],a=alt*Math.PI/180,S=[150-110*Math.cos(a),150-110*Math.sin(a)];let g=`<line x1="20" y1="150" x2="280" y2="150" stroke="currentColor" stroke-width="2"/><path d="M40 150A110 110 0 0 1 260 150" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-dasharray="4 4"/>`+sT(30,170,'南','text-anchor="middle"')+sT(270,170,'北','text-anchor="middle"')+`<circle cx="150" cy="150" r="6" fill="currentColor"/>`+sT(150,172,'観測者','text-anchor="middle" font-size="11"');
 g+=`<line x1="150" y1="150" x2="${S[0].toFixed(1)}" y2="${S[1].toFixed(1)}" stroke="#f2b632" stroke-width="2.5"/><circle cx="${S[0].toFixed(1)}" cy="${S[1].toFixed(1)}" r="12" fill="#ffd23f" stroke="#c9a227"/>`;
 if(show)g+=`<path d="M110 150A40 40 0 0 1 ${150-40*Math.cos(a)} ${150-40*Math.sin(a)}" fill="none" stroke="${HL}" stroke-width="3"/>`+sT(96,140,fm(+alt.toFixed(1))+'°','text-anchor="end" font-size="13" fill="'+HL+'"');
 return vS(300,180,g,'南中高度')}
// ---- 地球の公転と季節・星座 ----
function u3Orbit(hl=''){const c=[160,110];let g=`<ellipse cx="160" cy="110" rx="110" ry="70" fill="none" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".5"/><circle cx="160" cy="110" r="18" fill="#ffd23f" stroke="#c9a227"/>`+sT(160,114,'太陽','text-anchor="middle" font-size="10"');
 const P={春分:[160,180],夏至:[50,110],秋分:[160,40],冬至:[270,110]};for(const k in P){const[x,y]=P[k],on=k===hl;g+=`<circle cx="${x}" cy="${y}" r="${on?13:10}" fill="#5aa9ff" stroke="${on?HL:'currentColor'}" stroke-width="${on?3:1}"/><line x1="${x-8}" y1="${y+12}" x2="${x+8}" y2="${y-12}" stroke="currentColor" stroke-width="1.6"/>`+sT(x,y+(y>150?28:y<60?-16:28),k,`text-anchor="middle" font-size="11"${on?` fill="${HL}"`:''}`)}
 return vS(320,215,g+sT(300,16,'地軸は公転面に対して 66.6° かたむく','text-anchor="end" font-size="10"'),'地球の公転')}
// ---- 月の満ち欠け ----
function u3Face(k,x,y,r=22){const lit='#ffe58f',dark='#3b4255';if(k===0)return`<circle cx="${x}" cy="${y}" r="${r}" fill="${dark}"/>`;if(k===4)return`<circle cx="${x}" cy="${y}" r="${r}" fill="${lit}" stroke="#c9a227"/>`;const right=k<4,f=Math.cos(k/8*2*Math.PI),ex=Math.abs(f)*r;return`<circle cx="${x}" cy="${y}" r="${r}" fill="${dark}"/><path d="M${x} ${y-r}A${r} ${r} 0 0 ${right?1:0} ${x} ${y+r}A${ex} ${r} 0 0 ${(right?1:0)^(f>0?1:0)} ${x} ${y-r}Z" fill="${lit}"/>`}
const MOONN=['新月','三日月','上弦の月','十日夜の月','満月','十八日の月','下弦の月','二十六日の月'];
function u3Moon(k,show=true){const W=320,cx=170,cy=105,R=70;let g=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="currentColor" stroke-dasharray="3 4" stroke-opacity=".4"/><circle cx="${cx}" cy="${cy}" r="14" fill="#5aa9ff" stroke="currentColor"/>`+sT(cx,cy+30,'地球','text-anchor="middle" font-size="10"')+`<circle cx="${W-10}" cy="${cy}" r="10" fill="#ffd23f"/>`+sT(W-14,cy-16,'太陽の光 ←','text-anchor="end" font-size="10"');
 for(let i=0;i<8;i++){const a=i/8*2*Math.PI,x=cx+R*Math.cos(a),y=cy-R*Math.sin(a),on=i===k,r=on?11:7;g+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#3b4255"/><path d="M${x} ${y-r}A${r} ${r} 0 0 1 ${x} ${y+r}Z" fill="#ffe58f"/>`+(on?`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${HL}" stroke-width="2.5" class="a-blink"/>`:'')+vT(x,y+(y>cy?24:-16),KN[i],'font-size="11" text-anchor="middle" font-weight="900" fill="currentColor"')}
 if(show)g+=u3Face(k,40,40,24)+sT(40,80,MOONN[k],'text-anchor="middle" font-size="11"');
 return vS(W,210,g,'月の位置と形')}
// ---- 金星の見え方 ----
const VEN=['宵の明星（細く欠けて大きい）','宵の明星（丸に近く小さい）','見えない（太陽の向こう側）','明けの明星（丸に近く小さい）','明けの明星（細く欠けて大きい）','見えない（地球と太陽の間）'];
function u3Venus(k,show=true){// k: 0..5 （0 地球に近く大きく細い〜）
 const pos=[[95,120],[110,80],[150,62],[200,80],[205,140],[150,160]];const nm=VEN;
 let g=`<circle cx="150" cy="110" r="16" fill="#ffd23f"/>`+sT(150,114,'太陽','text-anchor="middle" font-size="9"')+`<circle cx="150" cy="110" r="52" fill="none" stroke="currentColor" stroke-dasharray="3 4" stroke-opacity=".4"/><circle cx="150" cy="210" r="13" fill="#5aa9ff" stroke="currentColor"/>`+sT(150,234,'地球','text-anchor="middle" font-size="10"');
 const P=[[102,122],[116,72],[150,58],[184,72],[198,122],[150,162]];P.forEach(([x,y],i)=>{const on=i===k;g+=`<circle cx="${x}" cy="${y}" r="${on?9:6}" fill="#ffe08a" stroke="${on?HL:'currentColor'}" stroke-width="${on?3:1}"/>`+vT(x+(x<150?-14:x>150?14:0),y+(y<110?-10:16),KN[i],'font-size="11" text-anchor="middle" font-weight="900" fill="currentColor"')});
 if(show)g+=sT(150,20,nm[k],'text-anchor="middle" font-size="12" fill="'+HL+'"');return vS(300,242,g,'金星の見え方')}
// ---- 食物連鎖のピラミッド ----
function u3Pyr(hl=''){const L=[['肉食動物','#ff8a7a'],['草食動物','#ffd23f'],['植物（生産者）','#9be0bf']];let g='';L.forEach(([n,c],i)=>{const w=80+i*70,y=30+i*50,on=n.startsWith(hl)&&hl;g+=`<path d="M${150-w/2} ${y+46}L${150-w/2+20} ${y}H${150+w/2-20}L${150+w/2} ${y+46}Z" fill="${on?HL:c}" fill-opacity="${on?.8:.6}" stroke="currentColor"/>`+sT(150,y+28,n,'text-anchor="middle" font-size="12"')});
 return vS(300,190,g+sT(150,16,'上ほど数が少ない','text-anchor="middle" font-size="11"'),'食物連鎖')}
// ---- 仕事（滑車）----
function u3Pulley(kind,m,h){let g=sAr('pl',HL);g+=`<rect x="20" y="10" width="260" height="10" fill="#cdd3da"/>`;
 if(kind==='定滑車'){g+=`<circle cx="150" cy="44" r="18" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M150 20V26M132 44V150M168 44V110" stroke="currentColor" stroke-width="2"/><rect x="152" y="110" width="32" height="32" fill="#a6b5c7" stroke="currentColor"/>`+sT(196,130,m+' N','font-size="12"')+`<line x1="132" y1="120" x2="132" y2="160" stroke="${HL}" stroke-width="3" marker-end="url(#pl)"/>`+sT(124,150,`${m} N で ${h} m 引く`,'text-anchor="end" font-size="11" fill="'+HL+'"')}
 else{g+=`<path d="M100 20V120M200 20V20" stroke="currentColor" stroke-width="2"/><circle cx="150" cy="120" r="18" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M132 120V20M168 120V40" stroke="currentColor" stroke-width="2"/><circle cx="168" cy="40" r="0"/><path d="M150 138V150" stroke="currentColor" stroke-width="2"/><rect x="134" y="150" width="32" height="32" fill="#a6b5c7" stroke="currentColor"/>`+sT(176,174,m+' N','font-size="12"')+`<line x1="168" y1="40" x2="250" y2="40" stroke="currentColor" stroke-width="2"/><line x1="250" y1="40" x2="250" y2="80" stroke="${HL}" stroke-width="3" marker-end="url(#pl)"/>`+sT(258,70,`${fm(m/2)} N`,'font-size="11" fill="'+HL+'"')+sT(258,88,`${2*h} m 引く`,'font-size="11" fill="'+HL+'"')}
 return vS(320,196,g,kind)}
