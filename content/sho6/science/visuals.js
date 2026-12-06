// 小6理科の図解
const t7=(x,y,t,o='')=>vT(x,y,t,`font-size="12" font-weight="800" fill="currentColor" paint-order="stroke" stroke="var(--card,#fff)" stroke-width="4" ${o}`);
// てこ：左右のおもり（g）と支点からの距離（目もり）
function sLever(lw,ld,rw,rd,show=true){const W=340,cx=170,u=24,ang=rw==null?0:Math.sign(rw*rd-lw*ld)*(show?6:0);let g=`<path d="M${cx} 140L${cx-14} 168H${cx+14}Z" fill="currentColor"/>`;
 let bar=`<rect x="${cx-6*u-8}" y="132" width="${12*u+16}" height="8" rx="3" fill="#c8a978" stroke="currentColor"/>`;for(let i=-6;i<=6;i++)bar+=`<line x1="${cx+i*u}" y1="128" x2="${cx+i*u}" y2="134" stroke="currentColor"/>`+(i?vT(cx+i*u,125,Math.abs(i),'text-anchor="middle" font-size="9" fill="currentColor"'):'');
 const wt=(d,w,side)=>{const x=cx+side*d*u;return`<line x1="${x}" y1="140" x2="${x}" y2="160" stroke="currentColor"/><rect x="${x-14}" y="160" width="28" height="${16+Math.min(w,60)/5}" rx="4" fill="${side<0?'#9fc3ff':'var(--c,#ffd23f)'}" stroke="currentColor"/>`+vT(x,176,w==null?'？':w+'g','text-anchor="middle" font-size="10" font-weight="900" fill="#1f2f57"')};
 bar+=wt(ld,lw,-1)+wt(rd,rw,1);g+=`<g transform="rotate(${ang} ${cx} 140)">${bar}</g>`;
 if(show)g+=t7(cx,26,`左：${lw} × ${ld} ＝ ${lw*ld}　　右：${rw==null?'？':rw} × ${rd} ＝ ${rw==null?'？':rw*rd}`,'text-anchor="middle"')+t7(cx,46,'（おもりの重さ × 支点からの距離）が等しいとつり合う','text-anchor="middle" font-size="10.5"');
 return vS(W,200,g,'てこのつり合い')}
// 月の満ち欠け：太陽の方向と月の位置
const PH=[['新月',0],['三日月',1],['上弦の月（半月）',2],['満月',4],['下弦の月（半月）',6]];
function sMoonFace(k,x,y,r=22){// k:0..7 （0新月 4満月）
 const lit='#ffe58f',dark='#3b4255';if(k===0)return`<circle cx="${x}" cy="${y}" r="${r}" fill="${dark}"/>`;if(k===4)return`<circle cx="${x}" cy="${y}" r="${r}" fill="${lit}" stroke="#c9a227"/>`;
 const right=k<4,f=Math.cos(k/8*2*Math.PI);// f>0 細い
 const ex=Math.abs(f)*r;return`<circle cx="${x}" cy="${y}" r="${r}" fill="${dark}"/><path d="M${x} ${y-r}A${r} ${r} 0 0 ${right?1:0} ${x} ${y+r}A${ex} ${r} 0 0 ${(right?1:0)^(f>0?1:0)} ${x} ${y-r}Z" fill="${lit}"/>`}
function sMoon(k,show=true){const W=340,H=210,cx=170,cy=110,R=72;let g=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="currentColor" stroke-dasharray="3 4" stroke-opacity=".4"/><circle cx="${cx}" cy="${cy}" r="16" fill="#5aa9ff" stroke="currentColor"/>`+t7(cx,cy+30,'地球','text-anchor="middle" font-size="10"')+`<circle cx="${W-14}" cy="${cy}" r="12" fill="#ffb300"/>`+t7(W-30,cy-18,'太陽の光 →','text-anchor="end" font-size="10"').replace('→','←');
 for(let i=0;i<8;i++){const a=i/8*2*Math.PI,x=cx+R*Math.cos(a),y=cy-R*Math.sin(a),on=i===k;g+=`<circle cx="${x}" cy="${y}" r="${on?11:7}" fill="#3b4255"/><path d="M${x} ${y-(on?11:7)}A${on?11:7} ${on?11:7} 0 0 1 ${x} ${y+(on?11:7)}Z" fill="#ffe58f"/>`+(on?`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="var(--c2,#ff3b5c)" stroke-width="2.5" class="a-blink"/>`:'')}
 if(show)g+=sMoonFace(k,40,40,26)+t7(40,84,'地球から見た形','text-anchor="middle" font-size="10"');
 return vS(W,H,g,'月と太陽と地球の位置')}
// 人の体
const ORG={肺:'M128 70Q110 72 108 110Q110 130 128 128ZM172 70Q190 72 192 110Q190 130 172 128Z',心臓:'M150 96q-12-8-14 4q2 12 14 20q12-8 14-20q-2-12-14-4Z',肝臓:'M118 136Q150 128 176 138Q170 156 128 156Z',胃:'M162 140q18 0 18 16q-4 14-22 10q-4-14 4-26Z',小腸:'M126 172q24-8 48 0q4 12-6 22q-18 6-36 0q-10-10-6-22Z',大腸:'M118 168V204H182V168',じん臓:'M124 150q-8 4-6 12q4 4 8 0ZM176 150q8 4 6 12q-4 4-8 0Z'};
function sBody(hl=''){let g=`<circle cx="150" cy="30" r="18" fill="#f3d3b5" stroke="currentColor" stroke-width="1.5"/><path d="M126 52Q100 56 98 90V214H202V90Q200 56 174 52Z" fill="#f3d3b5" stroke="currentColor" stroke-width="1.5"/><path d="M150 50V70M150 70L128 76M150 70L172 76" stroke="#d98a8a" stroke-width="3" fill="none"/>`;
 for(const[n,d]of Object.entries(ORG)){const on=n===hl;g+=`<path d="${d}" fill="${on?'var(--c2,#ff3b5c)':n==='大腸'?'none':'#e8a0a0'}" stroke="${on?'var(--c2,#ff3b5c)':'#b05050'}" stroke-width="${n==='大腸'?5:1.2}" fill-opacity="${on?1:.6}"${on?' class="a-glow"':''}/>`}
 const lab={肺:[60,96],心臓:[250,96],肝臓:[60,146],胃:[250,146],小腸:[250,186],大腸:[60,196],じん臓:[250,166]},pos={肺:[110,100],心臓:[160,104],肝臓:[124,146],胃:[176,152],小腸:[170,182],大腸:[120,196],じん臓:[180,158]};
 for(const n of Object.keys(ORG)){const[a,b]=lab[n],[x,y]=pos[n],on=n===hl;g+=`<line x1="${a+(a<150?28:-28)}" y1="${b-4}" x2="${x}" y2="${y}" stroke="currentColor" stroke-opacity=".4"/>`+t7(a,b,n,`text-anchor="middle"${on?' fill="var(--c2,#ff3b5c)" font-size="14"':''}`)}
 return vS(300,224,g,'人の体のつくり')}
// 燃焼：びんの中の気体の割合
function sGasBar(before){const rows=before?[['ちっ素',78],['酸素',21],['二酸化炭素など',1]]:[['ちっ素',78],['酸素',17],['二酸化炭素など',5]];let x=20,g='';const col=['#cfd6dc','#9fc3ff','#ff9f8a'];rows.forEach(([n,p],i)=>{const w=p*3;g+=`<rect x="${x}" y="40" width="${w}" height="30" fill="${col[i]}" stroke="currentColor" class="a-up"/>`+(p>3?vT(x+w/2,60,p+'%','text-anchor="middle" font-size="11" font-weight="900" fill="#1f2f57"'):'');g+=t7(x+(i===2?0:w/2),i===2?96:90,n,`text-anchor="${i===2?'start':'middle'}" font-size="10.5"`);x+=w});return vS(340,110,t7(20,26,before?'燃やす前の空気':'燃やしたあとの空気','font-size="12"')+g,'空気の成分')}
function sCandle(){const jar=(lit,co2)=>vS(320,190,`<path d="M30 30H150V176H30Z" fill="#cfe6f7" fill-opacity=".4" stroke="currentColor" stroke-width="2"/><rect x="80" y="120" width="20" height="56" fill="#fff" stroke="currentColor"/>${lit?`<path d="M90 118c-10-14-4-26 0-34c4 8 10 20 0 34Z" fill="#ff9f2e" class="a-glow"/>`:`<path d="M90 116q4-10-2-18q8 6 2 18" stroke="#999" fill="none"/>`}${t7(162,60,lit?'酸素がある → 燃える':'酸素が減る → 火が消える','font-size="12"'+(lit?'':' fill="var(--c2,#ff3b5c)"'))}${co2?t7(162,84,'二酸化炭素がふえる','font-size="11"'):''}`,'集気びんの中のろうそく');
 return vSteps([{s:jar(1,0),c:'ふたをしたびんの中でろうそくを燃やす'},{s:jar(0,1),c:'しばらくすると火が消える'},{s:sGasBar(1),c:'燃やす前'},{s:sGasBar(0),c:'酸素の一部が使われ、二酸化炭素ができる（酸素は0にはならない）'}])}
// 水溶液の性質（リトマス）
const SUI=[['塩酸','酸性','気体（塩化水素）','鉄やアルミニウムをとかす'],['炭酸水','酸性','気体（二酸化炭素）','ふると泡が出る'],['食塩水','中性','固体（食塩）','蒸発させると白い粒'],['石灰水','アルカリ性','固体（水酸化カルシウム）','二酸化炭素で白くにごる'],['アンモニア水','アルカリ性','気体（アンモニア）','つんとしたにおい'],['水酸化ナトリウム水溶液','アルカリ性','固体','アルミニウムをとかす']];
function sLitmus(hl=''){const row=SUI.find(r=>r[0]===hl),kind=row?row[1]:hl;const card=(x,c,lab)=>`<rect x="${x}" y="30" width="26" height="70" rx="4" fill="${c}" stroke="currentColor"/>`+t7(x+13,116,lab,'text-anchor="middle" font-size="10"');
 const res={酸性:['#e8616d','#e8616d','青 → 赤'],中性:['#6fa8ff','#e8616d','どちらも変化なし'],アルカリ性:['#6fa8ff','#6fa8ff','赤 → 青']}[kind]||['#6fa8ff','#e8616d',''];
 return vSteps([{s:vS(340,140,`${card(30,'#6fa8ff','青')}${card(70,'#e8616d','赤')}<path d="M110 66H150" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>${t7(130,58,'つける','text-anchor="middle" font-size="10"')}${card(170,res[0],'青')}${card(210,res[1],'赤')}`.replace(/(<rect x="1[79]0"[^>]*?)\/>/g,'$1 class="a-fade d2"/>')+t7(250,60,kind,'font-size="16" fill="var(--c2,#ff3b5c)"')+t7(250,84,res[2],'font-size="11"')+(row?t7(250,106,row[0],'font-size="11"'):''),'リトマス紙'),c:`<b>${kind}</b>：${res[2]}`},{s:`<table class="ptab"><tr><th>水溶液</th><th>性質</th><th>とけている物</th></tr>${SUI.map(r=>`<tr class="${r[0]===hl?'on':''}"><td style="font-size:11px">${r[0]}</td><td class="${r[0]===hl?'on':''}">${r[1]}</td><td style="font-size:10px">${r[2]}</td></tr>`).join('')}</table>`,c:'性質とまとめて覚える'}])}
// ふりこ
function sPend(len,w){const L=40+len*1.4,per=(Math.sqrt(len/25)*1.6).toFixed(2);return vS(320,200,`<rect x="60" y="10" width="200" height="8" fill="#999"/><g><animateTransform attributeName="transform" type="rotate" values="-25 160 18;25 160 18;-25 160 18" dur="${per}s" repeatCount="indefinite"/><line x1="160" y1="18" x2="160" y2="${18+L}" stroke="currentColor" stroke-width="2"/><circle cx="160" cy="${18+L}" r="${8+w/20}" fill="var(--c,#ffd23f)" stroke="currentColor"/></g>${t7(10,190,`ふりこの長さ ${len} cm → 長いほど1往復の時間が長い`,'font-size="11"')}`,'ふりこ')}
// 食物連鎖
function sChain(){const N=[['植物','#9be0bf'],['草食動物','#ffe08a'],['肉食動物','#ffb3a0']];return vSteps([{s:vChips([['日光<small>エネルギー</small>','n'],['→','q'],...N.flatMap(([n],i)=>[[n+`<small>${['つくる','食べる','食べる'][i]}</small>`,['g','n','m'][i],'a-pop'],i<2?['→','q']:null]).filter(Boolean)],'lab'),c:'「食べる・食べられる」のつながり ＝ <b>食物連鎖</b>'},{s:vChips([['数が多い','g'],['草食','n'],['肉食','m'],['数が少ない','m']]),c:'食べられる生物ほど数が多い（ピラミッドの形）'}])}
// 地層のでき方（流れる水）は chu1 の sDeposit・sColumn を使う
const has7=(s,...k)=>k.some(x=>s.includes(x));
BVIZ.nensho=(q,a)=>{const s=q+a;if(has7(s,'割合','78','21','気体検知'))return sGasBar(!has7(s,'あと'));return sCandle()};
BVIZ.body=(q,a)=>{const o=Object.keys(ORG).find(n=>a.includes(n))||Object.keys(ORG).find(n=>q.includes(n));return o?sBody(o):has7(q+a,'消化管')?sBody('小腸'):null};
BVIZ.kankyo=(q,a)=>has7(q+a,'食物連鎖','植物','えさ')?sChain():null;
BVIZ.moon=(q,a)=>{const s=q+a;const k=has7(a,'太陽 → 地球 → 月')||s.includes('満月')?4:s.includes('新月')?0:s.includes('三日月')?1:s.includes('上弦')?2:s.includes('下弦')?6:null;return k==null?sMoon(2):sMoon(k)};
BVIZ.tochi=(q,a)=>{const s=q+a;if(s.includes('断層'))return sFault('reverse');if(has7(s,'れき岩','砂岩'))return sColumn([['泥',2],['砂',2],['れき',2]]);return sDeposit(has7(a,'れき')?'れき':'')};
BVIZ.teko6=(q,a)=>has7(q+a,'つり合う')?sLever(20,3,30,2,true):sLever(30,2,20,3,false);
BVIZ.suiyo=(q,a)=>{const s=q+a;const r=SUI.find(x=>s.includes(x[0]));return sLitmus(r?r[0]:has7(s,'酸性')&&!s.includes('アルカリ')?'酸性':has7(s,'アルカリ')?'アルカリ性':has7(s,'中性')?'中性':'')};
BVIZ.go5=(q,a)=>{const s=q+a;if(s.includes('ふりこ'))return sPend(50,10);if(has7(s,'川','石'))return sDeposit('');return null};
BVIZ.plant6=(q,a)=>has7(q+a,'蒸散','気こう','道管')?vSteps([{s:sStates('気体'),c:'葉の気こうから水が水蒸気（気体）になって出ていく ＝ 蒸散'}]):null;
// 電気の利用：変換の図
function s6Elec(hl=''){const C=[['光','電球・LED'],['熱','電気ストーブ・アイロン'],['音','スピーカー・ブザー'],['運動','モーター・せんぷう機']];let g=`<rect x="110" y="10" width="100" height="36" rx="18" fill="#ffd23f"/>`+vT(160,33,'電気','text-anchor="middle" font-size="14" font-weight="900" fill="currentColor"');
 C.forEach(([n,ex],i)=>{const x=40+i*80,on=n===hl;g+=`<path d="M160 46 L${x} 80" stroke="currentColor"/><rect x="${x-36}" y="80" width="72" height="54" rx="10" fill="${on?'var(--c2,#ff3b5c)':'#7aa2ff'}" fill-opacity="${on?.6:.3}"/>`+vT(x,102,n,'text-anchor="middle" font-size="13" font-weight="900" fill="currentColor"')+vT(x,122,ex.split('・')[0],'text-anchor="middle" font-size="9" font-weight="700" fill="currentColor"')});
 g+=vT(160,156,'つくる：発電機・光電池　ためる：コンデンサー','text-anchor="middle" font-size="10" font-weight="800" fill="currentColor"');return vS(320,164,g,'電気の変換')}
BVIZ.denki=(q,a,e)=>vSteps([{s:s6Elec(/熱|発熱|ストーブ/.test(q+a)?'熱':/音|スピーカー/.test(q+a)?'音':/運動|モーター/.test(q+a)?'運動':/光|発光|LED|豆電球/.test(q+a)?'光':''),c:e||''}]);
