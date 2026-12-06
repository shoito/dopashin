// 保健体育の図：体の図・発育曲線・感染症の3対策・RICE・体温調節・たばこ・球技の型・ローテーション・関わり方
const TP=(x,y,t,o='')=>vT(x,y,t,`${o} text-anchor="middle" font-size="12" font-weight="800" fill="currentColor"`);
const HOT='var(--c2,#ff3b5c)',SUB='var(--c,#ffd23f)';
// 人の体（正面）と注目点
const BODYPT={'首':[100,62],'わきの下':[[72,92],[128,92]],'足のつけ根':[[86,168],[114,168]],'胸の真ん中':[100,100],'みぞおち':[100,122],'手首':[[52,160],[148,160]]};
function fBody(keys=[],cap='?'){let g=`<g fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2">
<circle cx="100" cy="34" r="20"/><path d="M90 52 h20 v10 h-20z"/><path d="M68 66 Q100 58 132 66 L136 150 Q100 160 64 150Z"/>
<path d="M68 68 L48 120 L50 164 L58 164 L60 124 L74 92"/><path d="M132 68 L152 120 L150 164 L142 164 L140 124 L126 92"/>
<path d="M70 150 L76 240 L94 240 L98 168 L102 168 L106 240 L124 240 L130 150"/></g>`;
 for(const k of keys){const p=BODYPT[k];if(!p)continue;const ps=Array.isArray(p[0])?p:[p];for(const[x,y]of ps)g+=`<circle cx="${x}" cy="${y}" r="9" fill="${HOT}" stroke="#fff" stroke-width="2"/>`;if(cap!==null&&cap!==undefined&&cap!=='?'){const[x,y]=ps[ps.length-1];g+=vT(x>100?x+14:x-14,y+4,k,`font-size="10" font-weight="900" fill="${HOT}" text-anchor="${x>100?'start':'end'}"`)}}
 if(cap&&cap!=='?')g+=TP(100,262,cap,`fill="${HOT}"`);return `<svg viewBox="-40 0 280 272" style="max-width:280px;width:100%">${g}</svg>`}
// 発育曲線（スキャモン型）
const SCAM=[['リンパ型','胸腺・へんとう（免疫）','M0 100 C30 40 60 -20 90 -10 C110 0 125 15 140 20','#3fd4b4'],['神経型','脳・神経（早くに大人に近づく）','M0 100 C10 40 30 20 60 12 C90 6 120 2 140 0','#7aa2ff'],['一般型','身長・体重・筋肉・骨','M0 100 C20 60 50 60 80 55 C100 45 110 20 140 0','#ffd23f'],['生殖型','生殖器（思春期に急に）','M0 100 C60 98 85 92 100 70 C112 40 125 10 140 0','#ff3b5c']];
function fGrowth(hl,cap=true){const X=x=>40+x*1.9,Y=y=>30+y*1.4;let g=`<line x1="40" y1="170" x2="310" y2="170" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="170" stroke="currentColor"/>`+TP(175,190,'年齢（0〜20歳）','font-size="10"')+vT(44,18,'大人を100%','font-size="10" fill="currentColor"');
 g+=`<rect x="${X(80)}" y="20" width="${X(115)-X(80)}" height="150" fill="${SUB}" fill-opacity=".18"/>`+TP((X(80)+X(115))/2,34,'思春期','font-size="10"');
 SCAM.forEach(([n,d,p,c])=>{const on=n===hl;g+=`<path d="${p}" transform="translate(40,30) scale(1.9,1.4)" fill="none" stroke="${c}" stroke-width="${on?2.6:1.2}" stroke-opacity="${hl&&!on?.35:1}" vector-effect="non-scaling-stroke"/>`});
 let ly=50;SCAM.forEach(([n,d,p,c])=>{const on=n===hl;g+=`<rect x="318" y="${ly-9}" width="12" height="12" rx="3" fill="${c}"/>`+vT(334,ly+1,n,`font-size="11" font-weight="${on?900:700}" fill="currentColor"`);ly+=18});
 if(hl&&cap){const s=SCAM.find(x=>x[0]===hl);g+=TP(190,210,`${s[0]}：${s[1]}`,`fill="${HOT}"`)}return vS(390,220,g,'器官による発育のちがい')}
// 感染症の3つの対策
const KANSEN=[['感染源','病原体をなくす','消毒・殺菌、患者の早期発見と治療'],['感染経路','うつる道を断つ','手洗い・うがい・マスク・換気・せきエチケット'],['抵抗力','体の守りを高める','予防接種・栄養・睡眠・運動']];
function fKansen(hl){let g='';const P=[[160,48],[78,160],[242,160]];g+=`<path d="M160 48 L78 160 L242 160Z" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="3"/>`+TP(160,118,'感染症','font-size="15"')+TP(160,134,'3つがそろうと発病','font-size="9"');
 KANSEN.forEach(([n,d,ex],i)=>{const[x,y]=P[i],on=n===hl;g+=`<circle cx="${x}" cy="${y}" r="42" fill="${on?HOT:SUB}" fill-opacity="${on?.9:.45}"/>`+TP(x,y-2,n,'font-size="13"')+TP(x,y+14,d,'font-size="8"')});
 if(hl){const k=KANSEN.find(x=>x[0]===hl);g+=TP(160,226,`${k[0]}への対策`,`fill="${HOT}" font-size="12"`)+TP(160,244,k[2],`fill="${HOT}" font-size="11"`)}return vS(320,254,g,'感染症の予防')}
// RICE
const RICE=[['R','Rest（安静）','動かさず休ませる'],['I','Ice（冷却）','氷や水で冷やす'],['C','Compression（圧迫）','包帯で軽く押さえる'],['E','Elevation（挙上）','心臓より高く上げる']];
function fRice(hl){let g='';RICE.forEach(([l,n,d],i)=>{const x=8+i*80,on=l===hl;g+=`<rect x="${x}" y="10" width="74" height="120" rx="12" fill="${on?HOT:SUB}" fill-opacity="${on?.85:.3}"/>`+TP(x+37,58,l,'font-size="34" font-weight="900"')+TP(x+37,88,n.split('（')[1].replace('）',''),'font-size="13"')+TP(x+37,110,n.split('（')[0],'font-size="9"')});
 if(hl){const r=RICE.find(x=>x[0]===hl);g+=TP(165,152,`${r[1]}：${r[2]}`,`fill="${HOT}"`)}return vS(330,162,g,'ねんざ・打撲の応急手当')}
// 体温調節
function fTaion(k){const hot=k==='hot';let g=`<rect x="0" y="0" width="320" height="170" rx="12" fill="${hot?'#ffe2d6':'#dbe9ff'}"/>`+TP(160,24,hot?'暑いとき：熱を逃がす':'寒いとき：熱を逃がさない・つくる','font-size="13" fill="#222"');
 g+=`<rect x="30" y="50" width="120" height="70" rx="10" fill="#f6d1b5" stroke="#222"/>`+TP(90,140,'↑ 皮膚の断面','font-size="10" fill="#222"');
 g+=`<path d="M40 ${hot?90:95} H140" stroke="#d22" stroke-width="${hot?14:4}" stroke-linecap="round"/>`+TP(90,hot?112:112,hot?'血管が広がる':'血管が縮む','font-size="10" fill="#222"');
 if(hot)g+=[50,80,110,135].map(x=>`<path d="M${x} 50 q-5 -14 0 -20 q5 6 0 20z" fill="#4aa3df"/>`).join('');
 g+=TP(235,70,hot?'汗が出る':'ふるえる','font-size="14" fill="#222"')+TP(235,95,hot?'（蒸発で熱をうばう）':'（筋肉で熱をつくる）','font-size="10" fill="#222"')+TP(235,130,hot?'皮膚の血流 ↑':'皮膚の血流 ↓','font-size="12" fill="#c00"');
 return vS(320,170,g,'体温調節')}
// たばこの煙の3つの有害物質
const SMOKE=[['ニコチン','血管を縮める・依存性'],['タール','発がん物質をふくむ'],['一酸化炭素','酸素を運ぶ力をうばう']];
function fSmoke(hl){let g=`<rect x="20" y="150" width="120" height="16" rx="4" fill="#eee" stroke="currentColor"/><rect x="120" y="150" width="20" height="16" fill="#e98"/><path d="M140 150 q10 -20 0 -40 q-10 -20 6 -40" fill="none" stroke="#999" stroke-width="5" stroke-linecap="round"/>`;
 SMOKE.forEach(([n,d],i)=>{const y=30+i*44,on=n===hl;g+=`<rect x="170" y="${y-20}" width="150" height="38" rx="10" fill="${on?HOT:SUB}" fill-opacity="${on?.85:.3}"/>`+TP(245,y-3,n,'font-size="13"')+TP(245,y+12,d,'font-size="9"')});return vS(330,180,g,'たばこの煙の害')}
// 球技の型
const KYUGI=[['ゴール型','相手コートに入り、ゴールに入れて得点','バスケットボール・ハンドボール・サッカー・ラグビー'],['ネット型','ネットをはさみ、相手コートに返して得点','バレーボール・卓球・テニス・バドミントン'],['ベースボール型','打って走り、塁を進んで得点','ソフトボール・野球']];
function fKyugi(hl){let g='';KYUGI.forEach(([n,d],i)=>{const x=8+i*108,on=n===hl;g+=`<rect x="${x}" y="10" width="102" height="120" rx="12" fill="${on?HOT:SUB}" fill-opacity="${on?.85:.25}"/>`;
  if(i===0)g+=`<rect x="${x+16}" y="30" width="70" height="46" fill="none" stroke="currentColor" stroke-width="2"/><line x1="${x+51}" y1="30" x2="${x+51}" y2="76" stroke="currentColor"/><rect x="${x+12}" y="45" width="5" height="16" fill="currentColor"/><rect x="${x+85}" y="45" width="5" height="16" fill="currentColor"/><circle cx="${x+40}" cy="58" r="5" fill="#e60"/>`;
  if(i===1)g+=`<rect x="${x+16}" y="30" width="70" height="46" fill="none" stroke="currentColor" stroke-width="2"/><line x1="${x+51}" y1="24" x2="${x+51}" y2="82" stroke="currentColor" stroke-width="4" stroke-dasharray="2 2"/><path d="M${x+30} 60 Q${x+51} 20 ${x+72} 55" fill="none" stroke="#e60" stroke-dasharray="3 3"/>`;
  if(i===2)g+=`<path d="M${x+51} 80 L${x+76} 55 L${x+51} 30 L${x+26} 55Z" fill="none" stroke="currentColor" stroke-width="2"/>`+[[51,80],[76,55],[51,30],[26,55]].map(([a,b])=>`<rect x="${x+a-4}" y="${b-4}" width="8" height="8" fill="currentColor"/>`).join('');
  g+=TP(x+51,104,n,'font-size="12"')});if(hl){const k=KYUGI.find(x=>x[0]===hl);g+=TP(165,150,k[1],`fill="${HOT}" font-size="11"`)}return vS(330,160,g,'球技の3つの型')}
// バレーボールのローテーション（コートを上から、ネットは上）
function fRot(){const P=[[4,'前衛レフト'],[3,'前衛センター'],[2,'前衛ライト'],[5,'後衛レフト'],[6,'後衛センター'],[1,'後衛ライト（サーブ）']];let g=`<rect x="40" y="20" width="240" height="160" fill="${SUB}" fill-opacity=".2" stroke="currentColor" stroke-width="2"/><line x1="30" y1="20" x2="290" y2="20" stroke="currentColor" stroke-width="6" stroke-dasharray="3 3"/>`+TP(160,14,'ネット','font-size="10"');
 P.forEach(([n,lab],i)=>{const x=80+(i%3)*80,y=i<3?65:140;g+=`<circle cx="${x}" cy="${y}" r="20" fill="${n===1?HOT:'currentColor'}" fill-opacity="${n===1?.85:.15}"/>`+TP(x,y+5,n,'font-size="16"')});
 g+=`<path d="M235 128 Q260 100 240 80" fill="none" stroke="${HOT}" stroke-width="2.5" marker-end="url(#rh)"/><defs><marker id="rh" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="${HOT}"/></marker></defs>`+TP(160,200,'サーブ権が移るたびに時計回りに1つずつ','fill="'+HOT+'"');return vS(320,210,g,'バレーボールのローテーション')}
// 運動・スポーツへの関わり方
const KAKAWARI=[['する','自分でプレーする','⚽'],['みる','観戦・応援する','📺'],['支える','審判・ボランティア','🙌'],['知る','歴史やルールを調べる','📚']];
function fKakawari(hl){let g='';KAKAWARI.forEach(([n,d,e],i)=>{const x=10+(i%2)*160,y=10+Math.floor(i/2)*80,on=n===hl;g+=`<rect x="${x}" y="${y}" width="150" height="72" rx="12" fill="${on?HOT:SUB}" fill-opacity="${on?.85:.25}"/>`+vT(x+14,y+44,e,'font-size="24"')+vT(x+50,y+32,n,'font-size="16" font-weight="900" fill="currentColor"')+vT(x+50,y+54,d,'font-size="9" font-weight="700" fill="currentColor"')});return vS(320,170,g,'スポーツへの関わり方')}
// 教室の空気（二酸化炭素）
function fCO2(ppm,verdict=true){const X=v=>30+v/3000*260;let g=`<rect x="30" y="40" width="260" height="26" rx="13" fill="url(#co2g)"/><defs><linearGradient id="co2g"><stop offset="0" stop-color="#3fd4b4"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff3b5c"/></linearGradient></defs>`;
 g+=`<line x1="${X(1500)}" y1="30" x2="${X(1500)}" y2="76" stroke="currentColor" stroke-width="3"/>`+TP(X(1500),94,'基準 1500ppm（0.15%）以下','font-size="10"')+TP(X(400),30,'外の空気 約400','font-size="9"');
 if(ppm){g+=`<path d="M${X(ppm)} 72 l-8 14 h16z" fill="${HOT}"/>`+TP(X(ppm),118,verdict?`${ppm}ppm → ${ppm>1500?'換気が必要！':'基準以内'}`:`${ppm}ppm`,`fill="${HOT}"`)}return vS(320,128,g,'教室の二酸化炭素')}
// 健康の成り立ち
function fKenko(hl){let g=`<circle cx="110" cy="80" r="66" fill="${hl==='主体'?HOT:SUB}" fill-opacity="${hl==='主体'?.7:.3}"/><circle cx="210" cy="80" r="66" fill="${hl==='環境'?HOT:'#7aa2ff'}" fill-opacity="${hl==='環境'?.7:.3}"/>`+TP(90,60,'主体の要因','font-size="13"')+TP(90,82,'年齢・性・免疫','font-size="9"')+TP(90,96,'食事・運動・休養・睡眠','font-size="9"')+TP(230,60,'環境の要因','font-size="13"')+TP(230,82,'温度・湿度・空気','font-size="9"')+TP(230,96,'病原体・人間関係','font-size="9"')+TP(160,166,'2つが関わり合って健康が成り立つ','font-size="11"');return vS(320,176,g,'健康の成り立ち')}
// 3R
const R3=[['リデュース','ごみを減らす（マイバッグ・詰め替え）'],['リユース','くり返し使う（びん・フリマ）'],['リサイクル','資源として再生（分別回収）']];
function f3R(hl){let g='';R3.forEach(([n,d],i)=>{const a=-Math.PI/2+i*2*Math.PI/3,x=160+70*Math.cos(a),y=122+70*Math.sin(a),on=n===hl;g+=`<circle cx="${x}" cy="${y}" r="40" fill="${on?HOT:'#3fd4b4'}" fill-opacity="${on?.85:.35}"/>`+TP(x,y+4,n,'font-size="11"')});g+=TP(160,130,'♻','font-size="26"');if(hl)g+=TP(160,226,R3.find(x=>x[0]===hl)[1],`fill="${HOT}"`);return vS(320,236,g,'ごみを減らす3R')}
