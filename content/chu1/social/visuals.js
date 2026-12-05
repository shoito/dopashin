// 社会の図解（オリジナルの略地図・雨温図・しくみ図）
const HL='var(--c2,#ff3b5c)',BLU='#2b6bff',GRN='#2f9e5b',SEA='#cfe6f7',LAND='#e9dfc7';
const sT=(x,y,t,o='')=>vT(x,y,t,`font-size="12" font-weight="800" fill="currentColor" paint-order="stroke" stroke="var(--card,#fff)" stroke-width="4" stroke-linejoin="round" ${o}`);
let gId=0;const gid=()=>'gv'+(gId++);
// ---- 世界の略地図（経度・緯度の折れ線。正距円筒） ----
const WP={
 eu:[[-10,36],[-9,43],[-1,44],[-4,48],[2,51],[8,54],[9,57],[5,59],[6,62],[14,68],[25,71],[40,67],[60,69],[60,50],[50,45],[40,42],[29,41],[26,40],[23,40],[22,37],[20,40],[19,42],[13,45],[16,41],[18,40],[16,38],[12,42],[8,44],[3,43],[-1,37],[-5,36]],
 as:[[60,69],[70,73],[80,72],[100,77],[120,73],[140,72],[160,70],[180,68],[180,64],[170,60],[163,60],[155,59],[142,54],[140,48],[135,43],[129,41],[127,38],[126,35],[122,40],[118,38],[122,31],[121,28],[117,23],[109,21],[106,18],[109,12],[105,9],[100,13],[99,8],[103,1],[100,4],[98,10],[97,16],[94,18],[92,22],[87,21],[80,15],[77,8],[73,17],[70,22],[66,25],[57,25],[56,27],[50,30],[48,29],[51,24],[56,26],[59,22],[52,16],[44,12],[43,15],[39,21],[35,28],[34,31],[36,36],[30,36],[27,37],[26,40],[29,41],[40,42],[50,45],[60,50]],
 af:[[-17,21],[-17,14],[-12,8],[-8,4],[0,5],[9,4],[9,-1],[13,-6],[12,-17],[18,-34],[26,-34],[33,-28],[35,-23],[40,-15],[40,-5],[51,12],[43,12],[38,18],[33,28],[32,31],[20,32],[10,37],[0,36],[-6,35],[-10,30],[-16,24]],
 mg:[[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
 na:[[-165,64],[-160,71],[-140,70],[-120,74],[-95,72],[-80,74],[-62,66],[-56,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-82,29],[-90,30],[-97,26],[-97,20],[-92,18],[-87,21],[-88,16],[-83,10],[-78,8],[-80,8],[-86,12],[-92,14],[-105,20],[-110,24],[-112,31],[-117,32],[-124,40],[-124,48],[-133,56],[-150,60],[-158,58],[-165,60]],
 gl:[[-55,60],[-45,60],[-20,70],[-18,80],[-40,83],[-65,80],[-73,77],[-55,68]],
 sa:[[-80,8],[-75,11],[-62,10],[-52,5],[-35,-5],[-39,-14],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-65,-41],[-66,-55],[-72,-50],[-74,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,0],[-78,7]],
 au:[[114,-22],[114,-34],[118,-35],[124,-33],[131,-31],[138,-35],[141,-38],[147,-38],[150,-37],[153,-30],[153,-25],[146,-19],[142,-10],[141,-16],[136,-12],[130,-12],[126,-14],[122,-18]],
 nz:[[172,-34],[178,-38],[174,-41],[167,-46],[170,-46],[174,-41]],
 ng:[[131,-1],[141,-3],[150,-10],[141,-9],[135,-4]],
 id:[[95,5],[106,-6],[115,-8],[120,-9],[119,-5],[118,1],[110,2],[104,1]],
 ph:[[120,18],[122,18],[126,7],[122,7]],
 uk:[[-5,50],[1,51],[0,53],[-2,56],[-5,58],[-6,56],[-3,54],[-5,52]],
 jp:[[130,31],[131,34],[135,34],[140,35],[141,38],[142,41],[140,41],[139,38],[137,37],[133,35]],
 hk:[[140,42],[141,45],[145,44],[143,42]],
 an:[[-180,-70],[-120,-74],[-60,-64],[0,-70],[60,-67],[120,-66],[180,-70],[180,-90],[-180,-90]]};
const WSTATE={アジア州:['as','jp','hk','id','ph'],ヨーロッパ州:['eu','uk'],アフリカ州:['af','mg'],北アメリカ州:['na','gl'],南アメリカ州:['sa'],オセアニア州:['au','nz','ng']};
const WCONT={ユーラシア大陸:['eu','as'],アフリカ大陸:['af'],北アメリカ大陸:['na'],南アメリカ大陸:['sa'],オーストラリア大陸:['au'],南極大陸:['an']};
const WLAB={アジア州:[95,45],ヨーロッパ州:[20,52],アフリカ州:[20,5],北アメリカ州:[-100,45],南アメリカ州:[-60,-15],オセアニア州:[140,-25],ユーラシア大陸:[80,50],アフリカ大陸:[20,5],北アメリカ大陸:[-100,45],南アメリカ大陸:[-60,-15],オーストラリア大陸:[134,-25],南極大陸:[0,-78],太平洋:[-150,10],大西洋:[-35,20],インド洋:[78,-22]};
// o: {hl:[名前], ant:南極も描く, eq:赤道, pm:本初子午線, pts:[[経度,緯度,ラベル]], lab:[名前], marks:{名前:'A'}, lat:[緯度線]}
function gWorld(o={}){const W=340,top=84,bot=o.ant?-90:-58,k=W/360,X=l=>((l+180)*k).toFixed(1),Y=t=>((top-t)*k).toFixed(1),H=(top-bot)*k;
 const hl=new Set((o.hl||[]).flatMap(n=>WSTATE[n]||WCONT[n]||[n]));let g=`<rect width="${W}" height="${H}" fill="${SEA}"/>`;
 for(const[id,pts]of Object.entries(WP)){if(id==='an'&&!o.ant)continue;const on=hl.has(id);g+=`<path d="M${pts.map(([a,b])=>X(a)+' '+Y(b)).join('L')}Z" fill="${on?HL:LAND}" fill-opacity="${on?.85:1}" stroke="${on?HL:'#a89a7a'}" stroke-width=".8"${on?' class="a-fade"':''}/>`}
 for(const t of o.lat||[])g+=`<line x1="0" y1="${Y(t)}" x2="${W}" y2="${Y(t)}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="3 3"/>`+vT(W-2,+Y(t)-2,(t>0?'北緯':'南緯')+Math.abs(t)+'°','text-anchor="end" font-size="8" fill="currentColor"');
 if(o.eq)g+=`<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="${HL}" stroke-width="1.6"/>`+sT(4,+Y(0)-3,'赤道（緯度0°）','font-size="10" fill="'+HL+'"');
 if(o.pm)g+=`<line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}" stroke="${BLU}" stroke-width="1.6"/>`+sT(+X(0)+3,12,'本初子午線（経度0°）','font-size="10" fill="'+BLU+'"');
 if(o.j135)g+=`<line x1="${X(135)}" y1="0" x2="${X(135)}" y2="${H}" stroke="${HL}" stroke-width="1.6" stroke-dasharray="4 3"/>`+sT(+X(135)-3,H-4,'東経135°','font-size="10" text-anchor="end" fill="'+HL+'"');
 for(const n of o.lab||[]){const p=WLAB[n];if(p)g+=sT(X(p[0]),Y(p[1]),o.marks&&o.marks[n]?o.marks[n]:n,`text-anchor="${X(p[0])>285?'end':X(p[0])<55?'start':'middle'}" font-size="${o.marks?15:10}"${hl.has((WSTATE[n]||WCONT[n]||[])[0])?` fill="${HL}"`:''}`)}
 for(const[a,b,t]of o.pts||[])g+=`<circle cx="${X(a)}" cy="${Y(b)}" r="4" fill="${HL}" stroke="#fff" stroke-width="1.5" class="a-pop"/>`+(t?sT(+X(a)+(a>120?-6:6),+Y(b)+4,t,`font-size="10.5" text-anchor="${a>120?'end':'start'}"`):'');
 return vS(W,H,g,'世界の略地図')}
// 地図の州・大陸・海洋を答える問題用
const STATES=Object.keys(WSTATE),CONTS=Object.keys(WCONT),OCEANS=['太平洋','大西洋','インド洋'];

// ---- 日本の略地図と東西南北の端 ----
const JP={hk:[[140,41.5],[140.3,42.6],[139.9,42.7],[141.5,45.4],[142,45.5],[143,44.5],[145.3,44.3],[145.8,43.4],[144,42.9],[143.3,42],[141.6,42.5],[140.9,41.8]],
 hs:[[130.9,34.3],[131.5,34.6],[132.5,35.4],[133.5,35.5],[135.2,35.7],[136,35.9],[136.7,37.3],[137.3,36.8],[138.5,37.4],[139.5,38.4],[140,39.6],[140,40.8],[141.3,41.4],[141.5,40.5],[142,39.5],[141.5,38.3],[141,37],[140.8,35.7],[140,35],[139.2,35.2],[138.8,34.6],[138,34.6],[137,34.6],[136.8,35],[136.5,34.4],[135.8,33.5],[135.1,34.2],[135.2,34.7],[134,34.6],[133,34.4],[132,34],[131,33.9]],
 ky:[[129.7,33.2],[130,33.9],[131,33.9],[131.6,33.3],[132,32.8],[131.4,31.4],[130.7,31],[130.2,31.3],[130.5,32.5],[129.8,32.7]],
 sk:[[132.5,33.3],[133,34],[134.2,34.3],[134.7,34.1],[134.3,33.6],[133.6,33.4],[133,32.8]],
 ok:[[127.6,26.1],[128.3,26.8],[128,26.9],[127.7,26.5]],et:[[146.9,44.5],[148.9,45.5],[148.6,45.2],[147.3,44.5]]};
const JEND={北端:['択捉島',148.8,45.5],東端:['南鳥島',153.98,24.28],南端:['沖ノ鳥島',136.08,20.42],西端:['与那国島',122.93,24.45]};
function gJapan(o={}){const W=340,H=300,lo=120,hi=157,la=47,lb=19,X=l=>(10+(l-lo)/(hi-lo)*(W-20)).toFixed(1),Y=t=>(10+(la-t)/(la-lb)*(H-20)).toFixed(1);let g=`<rect width="${W}" height="${H}" fill="${SEA}"/>`;
 if(o.eez)g+=`<path d="M${X(122)} ${Y(27)}Q${X(125)} ${Y(20)} ${X(133)} ${Y(18.5)}Q${X(140)} ${Y(18.5)} ${X(141)} ${Y(23)}Q${X(150)} ${Y(20)} ${X(157)} ${Y(23)}L${X(157)} ${Y(27)}Q${X(152)} ${Y(30)} ${X(146)} ${Y(32)}Q${X(150)} ${Y(42)} ${X(152)} ${Y(46)}L${X(141)} ${Y(46.5)}L${X(136)} ${Y(40)}L${X(128)} ${Y(33)}Z" fill="${BLU}" fill-opacity=".12" stroke="${BLU}" stroke-dasharray="4 3" class="a-fade"/>`+sT(X(146),Y(27),'排他的経済水域','font-size="11" fill="'+BLU+'"');
 for(const p of Object.values(JP))g+=`<path d="M${p.map(([a,b])=>X(a)+' '+Y(b)).join('L')}Z" fill="${LAND}" stroke="#8a7a5a" stroke-width="1"/>`;
 for(const[k,[n,a,b]]of Object.entries(JEND)){const on=o.hl===k||o.hl===n,t=o.marks?o.marks[k]:`${k}：${n}`;g+=`<circle cx="${X(a)}" cy="${Y(b)}" r="${on?7:5}" fill="${on?HL:'currentColor'}" stroke="#fff" stroke-width="1.5"${on?' class="a-blink"':''}/>`+(t?sT(+X(a)+(a>150?-8:8),+Y(b)+(b<21?-8:4),t,`font-size="${o.marks?15:11}" text-anchor="${a>150?'end':'start'}"${on?` fill="${HL}"`:''}`):'')}
 if(o.terr){g+=sT(X(149),Y(44),'北方領土','font-size="10"')+`<circle cx="${X(131.87)}" cy="${Y(37.24)}" r="3" fill="currentColor"/>`+sT(X(132),Y(38),'竹島','font-size="10"')+`<circle cx="${X(123.5)}" cy="${Y(25.75)}" r="3" fill="currentColor"/>`+sT(X(124),Y(26.7),'尖閣諸島','font-size="10"')}
 return vS(W,H,g,'日本の略地図')}

// ---- 雨温図 ----
const CLIM={シンガポール:{t:[27,27,28,28,28,28,28,28,27,27,27,27],p:[240,160,180,170,170,160,160,170,170,190,250,290],c:'熱帯雨林気候',z:'熱帯'},
 ダーウィン:{t:[28,28,28,28,27,25,25,26,28,29,29,29],p:[420,370,320,100,20,2,1,5,15,70,140,250],c:'サバナ気候',z:'熱帯',s:1},
 カイロ:{t:[14,15,18,21,25,27,28,28,26,24,19,15],p:[5,4,3,1,0,0,0,0,0,1,3,5],c:'砂漠気候',z:'乾燥帯'},
 ローマ:{t:[8,9,11,14,18,22,25,25,22,17,12,9],p:[70,70,60,60,40,20,15,30,70,110,110,80],c:'地中海性気候',z:'温帯'},
 ロンドン:{t:[5,5,7,9,13,16,18,18,15,12,8,6],p:[55,40,40,45,50,45,45,50,50,70,60,55],c:'西岸海洋性気候',z:'温帯'},
 東京:{t:[5,6,9,14,19,22,26,27,23,18,13,8],p:[52,56,118,125,138,168,154,168,210,198,93,51],c:'温暖湿潤気候',z:'温帯'},
 モスクワ:{t:[-7,-6,-1,6,13,17,19,17,11,5,-1,-5],p:[42,36,34,37,49,80,85,82,68,71,55,52],c:'冷帯（亜寒帯）',z:'冷帯'},
 バロー:{t:[-25,-27,-25,-17,-6,2,5,4,-1,-9,-18,-23],p:[4,4,3,3,4,8,25,25,15,10,6,4],c:'ツンドラ気候',z:'寒帯'},
 ラパス:{t:[9,9,9,8,7,5,5,6,7,8,9,9],p:[120,100,70,30,10,5,8,13,30,40,50,90],c:'高山気候',z:'高山',s:1}};
const CHINT={熱帯雨林気候:'一年中暑く、雨が多い',サバナ気候:'一年中暑く、雨季と乾季がある',砂漠気候:'雨がほとんど降らない',地中海性気候:'夏に雨が少なく乾燥、冬に雨',西岸海洋性気候:'緯度のわりに冬が暖かく、気温・雨の差が小さい',温暖湿潤気候:'四季があり、夏に雨が多い','冷帯（亜寒帯）':'冬の寒さがきびしく、夏は気温が上がる',ツンドラ気候:'夏でも気温が10℃に届かない',高山気候:'標高が高く、一年中すずしい'};
function gRain(city,hide=false,hl=''){const d=CLIM[city],W=330,H=220,x0=38,x1=W-38,y0=184,cw=(x1-x0)/12,pt=t=>y0-(t+30)/70*160,pp=p=>y0-Math.min(p,500)/500*160;
 let g=`<rect x="${x0}" y="${y0-160}" width="${x1-x0}" height="160" fill="currentColor" fill-opacity=".03"/>`;for(const t of[-30,-20,-10,0,10,20,30,40])g+=`<line x1="${x0}" y1="${pt(t)}" x2="${x1}" y2="${pt(t)}" stroke="currentColor" stroke-opacity="${t===0?.45:.1}"/>`+vT(x0-4,pt(t)+4,t,'text-anchor="end" font-size="9" fill="'+HL+'"');
 for(const p of[0,100,200,300,400,500])g+=vT(x1+4,pp(p)+4,p,'font-size="9" fill="'+BLU+'"');
 d.p.forEach((p,i)=>g+=`<rect x="${(x0+i*cw+3).toFixed(1)}" y="${pp(p).toFixed(1)}" width="${(cw-6).toFixed(1)}" height="${(y0-pp(p)).toFixed(1)}" fill="${BLU}" fill-opacity="${hl==='p'?.9:.6}" class="a-up"/>`+vT(x0+i*cw+cw/2,y0+12,i+1,'text-anchor="middle" font-size="9" fill="currentColor"'));
 g+=`<path d="M${d.t.map((t,i)=>(x0+i*cw+cw/2).toFixed(1)+' '+pt(t).toFixed(1)).join('L')}" fill="none" stroke="${HL}" stroke-width="${hl==='t'?4:2.6}" pathLength="100" class="a-draw"/>`+d.t.map((t,i)=>`<circle cx="${(x0+i*cw+cw/2).toFixed(1)}" cy="${pt(t).toFixed(1)}" r="2.6" fill="${HL}"/>`).join('');
 const avg=(d.t.reduce((a,b)=>a+b)/12).toFixed(1),sum=d.p.reduce((a,b)=>a+b);
 g+=vT(x0-4,y0-166,'気温(℃)','font-size="9" fill="'+HL+'" text-anchor="middle"')+vT(x1+4,y0-166,'降水量(mm)','font-size="9" fill="'+BLU+'" text-anchor="middle"')+sT(W/2,14,hide?'？？？':`${city}（${d.c}）`,'text-anchor="middle"')+vT(W/2,y0+28,`年平均 ${avg}℃／年降水量 ${sum}mm${d.s?'（南半球）':''}`,'text-anchor="middle" font-size="10" font-weight="700" fill="currentColor"');
 return vS(W,H+12,g,'雨温図')}

// ---- 時差：地球を回る時計 ----
function gClock(h,label,x,col){const a=(h%12)/12*2*Math.PI,ln=24;return`<circle cx="${x}" cy="60" r="34" fill="var(--card,#fff)" stroke="currentColor" stroke-width="2"/>${[...Array(12)].map((_,i)=>{const b=i/12*2*Math.PI;return`<line x1="${x+30*Math.sin(b)}" y1="${60-30*Math.cos(b)}" x2="${x+34*Math.sin(b)}" y2="${60-34*Math.cos(b)}" stroke="currentColor"/>`}).join('')}<line x1="${x}" y1="60" x2="${(x+ln*Math.sin(a)).toFixed(1)}" y2="${(60-ln*Math.cos(a)).toFixed(1)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="60" r="3" fill="currentColor"/>`+sT(x,112,label,'text-anchor="middle" font-size="11"')}
function gJisa(city,lon,jh=null){const diff=(135-lon)/15,ad=Math.abs(diff),toh=h=>((h%24)+24)%24,fmt=h=>`${toh(h)<12?'午前':'午後'}${toh(h)%12}時`;
 const f=[{s:vMeridian(city,lon),c:`経度の差は ${Math.abs(135-lon)}°。<b>15° で 1 時間</b> → ${ad} 時間の差`},
  {s:vS(340,150,`<path d="M20 130H320" stroke="currentColor" stroke-opacity=".3"/>${sT(170,142,'← 西（時間がおくれる）　　東（時間が進む）→','text-anchor="middle" font-size="11"')}<circle cx="${lon<135?70:270}" cy="60" r="14" fill="${BLU}" fill-opacity=".3"/><circle cx="${lon<135?270:70}" cy="60" r="14" fill="${HL}" fill-opacity=".3"/>${sT(lon<135?70:270,64,city,'text-anchor="middle" font-size="11"')}${sT(lon<135?270:70,64,'日本','text-anchor="middle" font-size="11"')}${sT(170,30,'日付変更線から東へ進むほど、1日が早く始まる','text-anchor="middle" font-size="10.5"')}`,'東と西'),c:`日本（東経135°）より${lon<135?'西':'東'}にある → ${city}は <b>${ad} 時間${lon<135?'おくれている':'進んでいる'}</b>`}];
 if(jh!=null)f.push({s:vS(340,124,gClock(jh,'日本 '+fmt(jh),90,HL)+gClock(jh-diff,city+' '+fmt(jh-diff),250,BLU)+`<path d="M130 60H210" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>`+sT(170,52,(diff>0?'−':'＋')+ad+'時間','text-anchor="middle" fill="'+HL+'"'),'時計'),c:`日本の時刻から${diff>0?'ひく':'たす'}（日付が変わらないか注意）`});
 return vSteps(f)}

// ---- 歴史のしくみ図 ----
function gBox(x,y,w,t,on,col){return`<rect x="${x-w/2}" y="${y-14}" width="${w}" height="28" rx="8" fill="${on?HL:col||'var(--c,#ffd23f)'}" fill-opacity="${on?1:.55}" stroke="currentColor" stroke-width="1.4"${on?' class="a-pop"':''}/>`+vT(x,y+5,t,`text-anchor="middle" font-size="12" font-weight="900" fill="${on?'#fff':'currentColor'}"`)}
function gLink(x1,y1,x2,y2){return`<path d="M${x1} ${y1}V${(y1+y2)/2}H${x2}V${y2}" fill="none" stroke="currentColor" stroke-width="1.4"/>`}
function gGoon(){const id=gid();return vS(340,190,`<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>${gBox(170,30,110,'将軍',0)}${gBox(170,160,110,'御家人',0,'#9fd3a8')}
 <path d="M140 46Q90 95 140 144" fill="none" stroke="${HL}" stroke-width="3" marker-end="url(#${id})" pathLength="100" class="a-draw"/><path d="M200 144Q250 95 200 46" fill="none" stroke="${BLU}" stroke-width="3" marker-end="url(#${id})" pathLength="100" class="a-draw d2"/>
 ${sT(20,88,'御恩','font-size="15" fill="'+HL+'"')}${sT(20,106,'領地を守る','font-size="10.5"')}${sT(20,122,'新しい領地をあたえる','font-size="10.5"')}${sT(252,88,'奉公','font-size="15" fill="'+BLU+'" class="a-fade d2"')}${sT(250,106,'命がけで戦う','font-size="10.5" class="a-fade d2"')}${sT(250,122,'京都・鎌倉を警備','font-size="10.5" class="a-fade d2"')}`,'御恩と奉公')}
function gBakufu(kind='kamakura',hl=''){const k=kind==='kamakura';let g=gBox(170,24,90,'将軍',hl==='将軍')+gBox(170,72,100,k?'執権':'管領',hl===(k?'執権':'管領'))+gLink(170,38,170,58);
 const sub=k?[['侍所',50,'御家人を統率'],['政所',130,'政治・財政'],['問注所',210,'裁判'],['六波羅探題',295,'朝廷の監視']]:[['侍所',60,'京都の警備'],['政所',170,'財政'],['問注所',280,'記録']];
 sub.forEach(([n,x,d])=>{g+=gLink(170,86,x,118)+gBox(x,132,n.length*13+14,n,hl===n,'#cfe0ff')+vT(x,162,d,'text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor"')});
 g+=k?gBox(80,196,70,'守護',hl==='守護','#9fd3a8')+gBox(170,196,70,'地頭',hl==='地頭','#9fd3a8')+vT(214,200,'国ごと・荘園ごと','font-size="9.5" font-weight="700" fill="currentColor"'):gBox(110,196,120,'鎌倉府（関東）',hl==='鎌倉府','#9fd3a8')+gBox(250,196,90,'守護大名',hl==='守護','#9fd3a8');
 return vS(340,214,g,k?'鎌倉幕府のしくみ':'室町幕府のしくみ')}
function gSekkan(){return vSteps([{s:vS(340,150,gBox(80,40,90,'藤原氏',0)+gBox(260,40,80,'天皇',0,'#cfe0ff')+`<path d="M80 56V90H180" stroke="currentColor" fill="none"/><path d="M260 56V90H180" stroke="currentColor" fill="none"/>`+gBox(180,110,110,'娘がきさきに',1),'娘を天皇のきさきに'),c:'藤原氏は <b>娘を天皇のきさき</b> にした'},{s:vS(340,150,gBox(170,30,140,'生まれた子 → 天皇',0,'#cfe0ff')+gBox(170,100,200,'藤原氏は天皇の祖父（外戚）',1),'外戚'),c:'その子が天皇になると、藤原氏は <b>天皇の祖父</b> として力をにぎる'},{s:vS(340,150,gBox(90,60,130,'天皇が幼い',0,'#cfe0ff')+gBox(90,110,100,'→ 摂政',1)+gBox(250,60,130,'天皇が成人',0,'#cfe0ff')+gBox(250,110,100,'→ 関白',1),'摂政と関白'),c:'天皇が幼いときは <b>摂政</b>、成人後は <b>関白</b> ＝ 摂関政治（藤原道長・頼通のころ最盛）'}])}
function gInsei(){return vS(340,130,gBox(90,40,120,'天皇',0,'#cfe0ff')+`<path d="M150 40H200" stroke="${HL}" stroke-width="3"/>`+gBox(270,40,130,'上皇（院）',1)+sT(170,30,'位をゆずる','text-anchor="middle" font-size="10.5"')+sT(170,90,'位をゆずった上皇が、院で政治を行う ＝ 院政','text-anchor="middle"')+sT(170,110,'1086年 白河上皇が始めた','text-anchor="middle" font-size="11"'),'院政')}
function gKofun(){return vS(340,170,`<path d="M110 40A50 50 0 1 1 110 140L170 125L230 150V30L170 55Z" fill="#9fd3a8" stroke="currentColor" stroke-width="2" class="a-fade"/><circle cx="100" cy="90" r="34" fill="none" stroke="currentColor" stroke-dasharray="3 3"/>${sT(100,94,'円','text-anchor="middle"')}${sT(205,94,'方','text-anchor="middle"')}${sT(70,22,'後ろが円','font-size="11"')}${sT(230,22,'前が方（四角）','font-size="11"')}${sT(170,166,'前方後円墳（大仙古墳など）・まわりに はにわ','text-anchor="middle" font-size="11"')}`,'前方後円墳')}
const EA={ch:[[73,40],[80,45],[88,49],[100,42],[110,42],[120,50],[127,53],[135,48],[131,43],[125,40],[121,39],[122,37],[119,35],[121,32],[122,30],[119,25],[110,21],[108,22],[100,22],[98,28],[92,28],[80,30],[75,35]],kr:[[125,40],[129,42],[129.5,36],[129,35],[126.5,34.5],[126,37],[125,39]],jp:[[130,31],[131,34],[135,34],[140,35],[141,38],[142,41],[140,41],[139,38],[137,37],[133,35],[131,34.5],[129.5,33.5]],hk:[[140,42],[141,45],[145,44],[143,42]]};
function gEastAsia(route=''){const W=340,H=230,lo=100,hi=148,la=46,lb=22,X=l=>((l-lo)/(hi-lo)*W).toFixed(1),Y=t=>((la-t)/(la-lb)*H).toFixed(1),id=gid();let g=`<rect width="${W}" height="${H}" fill="${SEA}"/><defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${HL}"/></marker></defs>`;
 for(const p of Object.values(EA))g+=`<path d="M${p.map(([a,b])=>X(a)+' '+Y(b)).join('L')}Z" fill="${LAND}" stroke="#8a7a5a"/>`;
 g+=sT(X(110),Y(36),'中国','text-anchor="middle"')+sT(X(127.5),Y(38),'朝鮮','text-anchor="middle" font-size="10.5"')+sT(X(137),Y(36.5),'日本','text-anchor="middle"');
 const R={kento:{p:[[135.5,34.6],[130.4,33.6],[126,31.5],[121.5,31]],t:'遣唐使（唐の長安をめざす）',cap:'のちに危険な南路も'},genko:{p:[[127,37],[129,34.5],[130.4,33.6]],t:'元軍が博多湾へ（1274・1281）',cap:'てつはう・集団戦法'},kango:{p:[[132.5,33.9],[126,31.5],[121.5,31]],t:'勘合貿易（足利義満と明）',cap:'倭寇と区別するため勘合を使う'}}[route];
 if(R)g+=`<path d="M${R.p.map(([a,b])=>X(a)+' '+Y(b)).join('L')}" fill="none" stroke="${HL}" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#${id})" pathLength="100" class="a-draw"/>`+sT(W/2,H-24,R.t,'text-anchor="middle" fill="'+HL+'"')+sT(W/2,H-8,R.cap,'text-anchor="middle" font-size="11"');
 return vS(W,H,g,'東アジアの略地図')}
function gCivil(hl=''){const C=[['エジプト文明',31,27,'ナイル川・ピラミッド・象形文字'],['メソポタミア文明',45,33,'チグリス川・ユーフラテス川・くさび形文字'],['インダス文明',70,27,'インダス川・モヘンジョ＝ダロ'],['中国文明',113,35,'黄河・甲骨文字']];
 return gWorld({pts:C.map(([n,a,b])=>[a,b,'']),hl:[]}).replace('</svg>',C.map(([n,a,b,d],i)=>{const on=n===hl,x=((a+180)*340/360),y=((84-b)*340/360);return sT(x+(i===3?6:i===2?2:-4),y-(i%2?10:-14),n.replace('文明',''),`font-size="${on?13:10.5}" text-anchor="${i>=2?'start':'end'}"${on?` fill="${HL}"`:''}`)}).join('')+sT(170,128,hl?C.find(c=>c[0]===hl)[3]:'大河の流域で文明が生まれた','text-anchor="middle" font-size="11"')+'</svg>')}
function gRitsu(){return vS(340,170,gBox(170,26,150,'戸籍に登録（6歳以上）',0,'#cfe0ff')+`<path d="M170 40V64" stroke="currentColor"/>`+gBox(170,80,150,'口分田をあたえる',1)+`<path d="M170 94V118" stroke="currentColor"/>`+gBox(170,134,150,'死ぬと国に返す',0)+sT(250,60,'班田収授法','font-size="12" fill="'+HL+'"')+sT(14,166,'税：租（稲）・調（特産物）・庸（布）＋兵役','font-size="10.5"'),'班田収授法')}

// ---- 問題集カードへの図 ----
const WHERE={中国:[105,35],インド:[78,22],サウジアラビア:[45,24],韓国:[128,36],インドネシア:[115,-2],タイ:[101,15],フランス:[2,47],ドイツ:[10,51],イギリス:[-2,53],イタリア:[12,43],ロシア:[90,60],アメリカ:[-100,40],カナダ:[-100,58],ブラジル:[-52,-10],アルゼンチン:[-64,-35],オーストラリア:[134,-25],エジプト:[30,27],南アフリカ:[25,-29],ケニア:[37,0],ナイジェリア:[8,9],メキシコ:[-102,23],ニュージーランド:[172,-41],シンガポール:[104,1],マレーシア:[102,4],フィリピン:[122,12],ベトナム:[106,16],スペイン:[-4,40],オランダ:[5,52],スイス:[8,47],ノルウェー:[9,61],ペルー:[-75,-10],チリ:[-71,-33]};
const wherePts=s=>Object.entries(WHERE).filter(([n])=>s.includes(n)).slice(0,3).map(([n,[a,b]])=>[a,b,n]);
BVIZ.globe=(q,a)=>{const s=q+a;
 for(const n of STATES)if(a===n||(s.includes(n)&&a.endsWith('州')))return gWorld({hl:[a.endsWith('州')?a:n],lab:STATES});
 for(const n of CONTS)if(a===n)return gWorld({hl:[n],lab:CONTS,ant:n==='南極大陸'});
 for(const n of OCEANS)if(a===n)return gWorld({lab:OCEANS.concat(['ユーラシア大陸']),marks:{[n]:'★'+n}});
 if(sHas2(s,'択捉','南鳥','沖ノ鳥','与那国','東端','西端','南端','北端'))return gJapan({hl:Object.keys(JEND).find(k=>s.includes(k))||Object.values(JEND).find(v=>a.includes(v[0]))?.[0]});
 if(sHas2(s,'排他的経済水域','領海','200海里'))return gJapan({eez:1});if(sHas2(s,'北方領土','竹島','尖閣'))return gJapan({terr:1});
 if(sHas2(s,'赤道'))return gWorld({eq:1});if(sHas2(s,'本初子午線','経度0','グリニッジ'))return gWorld({pm:1});if(sHas2(s,'緯度','経度'))return gWorld({eq:1,pm:1,j135:1});
 if(sHas2(s,'標準時子午線','東経135','明石'))return gWorld({j135:1,pts:[[135,35,'日本']]});
 if(sHas2(s,'六大陸','大陸'))return gWorld({lab:CONTS,ant:1});if(sHas2(s,'三大洋','海洋'))return gWorld({lab:OCEANS});
 if(sHas2(s,'地球儀','メルカトル','正距方位','面積'))return gWorld({eq:1,pm:1,lat:[60,-60]});
 const p=wherePts(s);if(p.length)return gWorld({pts:p})};
const sHas2=(s,...k)=>k.some(x=>s.includes(x));
BVIZ.climate=(q,a)=>{const s=q+a;const c=Object.entries(CLIM).find(([n,d])=>s.includes(d.c)||(d.c==='冷帯（亜寒帯）'&&sHas2(s,'冷帯','亜寒帯','タイガ')));if(c)return gRain(c[0]);
 if(sHas2(s,'熱帯'))return gRain('シンガポール');if(sHas2(s,'乾燥','砂漠','オアシス','遊牧'))return gRain('カイロ');if(sHas2(s,'寒帯','イヌイット','永久凍土'))return gRain('バロー');if(sHas2(s,'高山','アンデス','リャマ','アルパカ'))return gRain('ラパス');if(sHas2(s,'温帯','偏西風','オリーブ'))return gRain(sHas2(s,'オリーブ','地中海')?'ローマ':'ロンドン');
 const p=wherePts(s);if(p.length)return gWorld({pts:p,eq:1})};
const RELI={仏教:[[100,20,'東南アジア'],[138,36,'日本']],キリスト教:[[10,48,'ヨーロッパ'],[-95,40,'アメリカ'],[-55,-12,'南アメリカ']],イスラム教:[[45,24,'西アジア'],[10,25,'北アフリカ'],[115,-2,'インドネシア']],ヒンドゥー教:[[78,22,'インド']]};
BVIZ.religion=(q,a)=>{const s=q+a;const r=Object.keys(RELI).find(n=>a.includes(n))||Object.keys(RELI).find(n=>q.includes(n));if(r)return gWorld({pts:RELI[r]}).replace('</svg>',sT(170,128,r+' のおもな広がり','text-anchor="middle" fill="'+HL+'"')+'</svg>');const p=wherePts(s);if(p.length)return gWorld({pts:p})};
const regionMap=st=>(q,a)=>{const p=wherePts(q+a);return gWorld({hl:[st],pts:p})};
BVIZ.asia=regionMap('アジア州');BVIZ.europe=regionMap('ヨーロッパ州');
BVIZ.world=(q,a)=>{const s=q+a;const st=sHas2(s,'アフリカ','ナイジェリア','ケニア','エジプト','モノカルチャー','カカオ','サハラ')?'アフリカ州':sHas2(s,'ブラジル','アマゾン','アンデス','アルゼンチン','南アメリカ','チリ','ペルー')?'南アメリカ州':sHas2(s,'オーストラリア','ニュージーランド','アボリジニ','マオリ','オセアニア')?'オセアニア州':'北アメリカ州';return gWorld({hl:[st],pts:wherePts(s)})};
// 歴史：ことばで図を選ぶ（なければ年表）
const histViz=(era)=>(q,a)=>{const s=q+a;
 if(sHas2(s,'御恩','奉公'))return gGoon();if(sHas2(s,'執権','六波羅','問注所','守護','地頭')&&!sHas2(s,'守護大名'))return gBakufu('kamakura',['執権','六波羅探題','問注所','守護','地頭','侍所','政所'].find(n=>a.includes(n))||'');
 if(sHas2(s,'管領','鎌倉府','守護大名'))return gBakufu('muromachi',['管領','鎌倉府'].find(n=>a.includes(n))||'');
 if(sHas2(s,'摂政','関白','摂関','藤原道長','藤原頼通'))return gSekkan();if(sHas2(s,'院政','上皇'))return gInsei();
 if(sHas2(s,'前方後円墳','古墳','はにわ','埴輪'))return gKofun();if(sHas2(s,'遣唐使','鑑真','遣隋使'))return gEastAsia('kento');if(sHas2(s,'元寇','元軍','文永','弘安','フビライ','てつはう'))return gEastAsia('genko');if(sHas2(s,'勘合','倭寇','明との'))return gEastAsia('kango');
 if(sHas2(s,'班田','口分田','租','調','庸','戸籍'))return gRitsu();
 const cv=['エジプト文明','メソポタミア文明','インダス文明','中国文明'].find(n=>s.includes(n)||s.includes(n.replace('文明','')))||(sHas2(s,'甲骨','殷','黄河')?'中国文明':sHas2(s,'くさび形','ハンムラビ','チグリス')?'メソポタミア文明':sHas2(s,'象形','ピラミッド','ナイル')?'エジプト文明':sHas2(s,'モヘンジョ')?'インダス文明':'');if(cv)return gCivil(cv);
 return vEra(era[0],era[1])};
BVIZ.ancient=histViz([0,2]);BVIZ.nara=histViz([3,4]);BVIZ.heian=histViz([5,5]);BVIZ.kamakura=histViz([6,6]);BVIZ.muromachi=histViz([7,8]);
function gTimeline(ev){const W=340,lo=ev[0][1],hi=ev[ev.length-1][1],px=y=>30+(y-lo)/Math.max(1,hi-lo)*(W-60);return vS(W,40+ev.length*30,`<line x1="20" y1="24" x2="${W-20}" y2="24" stroke="currentColor" stroke-width="2"/>`+ev.map(([n,y],i)=>`<circle cx="${px(y)}" cy="24" r="5" fill="${HL}" class="a-pop d${Math.min(i,4)}"/><path d="M${px(y)} 29V${44+i*30}" stroke="currentColor" stroke-opacity=".35"/>`+sT(Math.min(px(y),W-10),56+i*30,`${y}年 ${n}`,`font-size="11" text-anchor="${px(y)>200?'end':'start'}" class="a-fade d${Math.min(i,4)}"`)).join(''),'年表')}
BVIZ.africa=(q,a)=>gWorld({hl:['アフリカ州'],pts:wherePts(q+a)});BVIZ.namerica=(q,a)=>gWorld({hl:['北アメリカ州'],pts:wherePts(q+a)});BVIZ.samerica=(q,a)=>gWorld({hl:['南アメリカ州'],pts:wherePts(q+a)});BVIZ.oceania=(q,a)=>gWorld({hl:['オセアニア州'],pts:wherePts(q+a)});
BVIZ.azuchi=(q,a)=>{const s=q+a;if(s.includes('朝鮮'))return gEastAsia('');return gTimeline([['鉄砲伝来',1543],['キリスト教伝来',1549],['室町幕府の滅亡',1573],['全国統一',1590],['関ヶ原の戦い',1600],['江戸幕府',1603]])};
Object.assign(WHERE,{ガーナ:[-1,8],コートジボワール:[-5,7],ザンビア:[28,-14],エチオピア:[39,9],ワシントン:[-77,39],ニューヨーク:[-74,41],カナダ:[-100,58],五大湖:[-85,45],ミシシッピ:[-90,33],アルゼンチン:[-64,-35],アマゾン:[-60,-4],ツバル:[179,-8],キャンベラ:[149,-35]});
