// 中2社会の図解（chu1/social/visuals.js の gJapan・gRain・gTimeline などを共有）
// 都道府県：名前・都道府県庁所在地・経度・緯度・地方
const PREF=`北海道,札幌,141.35,43.06,北海道|青森,青森,140.74,40.82,東北|岩手,盛岡,141.15,39.70,東北|宮城,仙台,140.87,38.27,東北|秋田,秋田,140.10,39.72,東北|山形,山形,140.36,38.24,東北|福島,福島,140.47,37.75,東北|茨城,水戸,140.45,36.34,関東|栃木,宇都宮,139.88,36.57,関東|群馬,前橋,139.06,36.39,関東|埼玉,さいたま,139.65,35.86,関東|千葉,千葉,140.12,35.61,関東|東京,東京,139.69,35.69,関東|神奈川,横浜,139.64,35.45,関東|新潟,新潟,139.02,37.90,中部|富山,富山,137.21,36.70,中部|石川,金沢,136.63,36.59,中部|福井,福井,136.22,36.07,中部|山梨,甲府,138.57,35.66,中部|長野,長野,138.18,36.65,中部|岐阜,岐阜,136.72,35.39,中部|静岡,静岡,138.38,34.98,中部|愛知,名古屋,136.91,35.18,中部|三重,津,136.51,34.73,近畿|滋賀,大津,135.87,35.00,近畿|京都,京都,135.76,35.02,近畿|大阪,大阪,135.52,34.69,近畿|兵庫,神戸,135.18,34.69,近畿|奈良,奈良,135.83,34.69,近畿|和歌山,和歌山,135.17,34.23,近畿|鳥取,鳥取,134.24,35.50,中国・四国|島根,松江,133.05,35.47,中国・四国|岡山,岡山,133.93,34.66,中国・四国|広島,広島,132.46,34.40,中国・四国|山口,山口,131.47,34.19,中国・四国|徳島,徳島,134.56,34.07,中国・四国|香川,高松,134.04,34.34,中国・四国|愛媛,松山,132.77,33.84,中国・四国|高知,高知,133.53,33.56,中国・四国|福岡,福岡,130.42,33.61,九州|佐賀,佐賀,130.30,33.25,九州|長崎,長崎,129.87,32.74,九州|熊本,熊本,130.74,32.79,九州|大分,大分,131.61,33.24,九州|宮崎,宮崎,131.42,31.91,九州|鹿児島,鹿児島,130.56,31.56,九州|沖縄,那覇,127.68,26.21,九州`.split('|').map(l=>{const[n,c,lo,la,r]=l.split(',');return{n,c,lo:+lo,la:+la,r,full:n==='北海道'?n:n==='東京'?'東京都':n==='京都'||n==='大阪'?n+'府':n+'県'}});
const REGS=['九州','中国・四国','近畿','中部','関東','東北','北海道'];
const RCOL={九州:'#ff8a7a',中国・四国:'#ffb86b',近畿:'#ffd23f',中部:'#9be0bf',関東:'#7fc8ff',東北:'#b9a2ff',北海道:'#f0a6d6'};
// 日本の地図（範囲を指定してズーム）。pts：[[経度,緯度,ラベル,強調]]、reg：地方を色分け
let JG=null;const jg=()=>JG||(JG=Object.fromEntries(Object.entries(JGEO).map(([k,v])=>[k,v.split('|').map(r=>{let x=0,y=0;return r.split(' ').map(p=>{const[a,b]=p.split(',').map(Number);x+=a;y+=b;return[x/100,y/100]})})])));
const pfull=n=>PREF.find(p=>p.n===n||p.full===n);
function gJ2({box=null,pts=[],reg=null,prefDots=false,fill=null,regCol=false,src=true}={}){const[lo,hi,la,lb]=box||[127,146.5,46,25.5],W=340,H=Math.round(W*(la-lb)/(hi-lo)*1.2),X=l=>(10+(l-lo)/(hi-lo)*(W-20)),Y=t=>(10+(la-t)/(la-lb)*(H-20));
 let g=`<rect width="${W}" height="${H}" fill="${SEA}"/>`;const G=jg();
 for(const p of PREF){const key=p.n==='北海道'?'北海道':p.full;const rings=G[key]||[];const on=fill&&(fill===p.n||(Array.isArray(fill)&&fill.includes(p.n))),inR=reg===p.r;const col=on?HL:regCol?RCOL[p.r]:inR?RCOL[p.r]:LAND;
  g+=rings.map(r=>`<path d="M${r.map(([a,b])=>X(a).toFixed(1)+' '+Y(b).toFixed(1)).join('L')}Z" fill="${col}" fill-opacity="1" stroke="#8a7a5a" stroke-width=".6"${on?' class="a-glow"':''}/>`).join('')}
 if(prefDots)for(const p of PREF)g+=`<circle cx="${X(p.lo).toFixed(1)}" cy="${Y(p.la).toFixed(1)}" r="3" fill="currentColor" fill-opacity=".5"/>`;
 for(const[a,b,t,on]of pts){g+=`<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="${on?6:4}" fill="${on?HL:'currentColor'}" stroke="#fff" stroke-width="1.6"${on?' class="a-pop"':''}/>`+(t?sT(X(a)+(X(a)>W-70?-9:9),Y(b)+5,t,`font-size="12" text-anchor="${X(a)>W-70?'end':'start'}"${on?` fill="${HL}"`:''}`):'')}
 if(src)g+=vT(W-4,H-4,'出典：国土数値情報（国土交通省）を加工','font-size="7" text-anchor="end" fill="currentColor" fill-opacity=".55"');
 return vS(W,H,g,'日本の地図')}
const RBOX={九州:[128.4,132.3,34.4,30.9],'中国・四国':[130.7,134.9,35.8,32.6],近畿:[134.1,137,35.9,33.3],中部:[135.9,140.1,38.6,34.4],関東:[138.3,141,37.3,34.8],東北:[138.9,142.2,41.6,36.7],北海道:[139.3,146,45.7,41.3]};
// ---- 地図記号 ----
const MSYM=[['田','ll'],['畑','v'],['果樹園','o'],['茶畑','th'],['広葉樹林','q'],['針葉樹林','a'],['市役所','city'],['町村役場','town'],['郵便局','post'],['小・中学校','bun'],['高等学校','bun2'],['病院','hos'],['神社','jin'],['寺院','tera'],['図書館','lib'],['博物館','mus'],['消防署','fire'],['警察署','pol'],['工場','fac'],['発電所','den'],['老人ホーム','old'],['城跡','shiro'],['灯台','tou'],['自然災害伝承碑','hi']];
function mSym(k,c=[60,60],s=1){const[x,y]=c,L=(d,w=3)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${x-30} ${y-30}) scale(${s})"/>`;const C=(r,o='')=>`<circle cx="${x}" cy="${y}" r="${r*s}" fill="none" stroke="currentColor" stroke-width="3" ${o}/>`;
 const D={ll:L('M18 24V40M42 24V40M12 32H24M36 32H48'),v:L('M14 24L22 40L30 24M34 24L42 40L50 24'),o:L('M30 20a8 8 0 1 0 0.1 0M30 36V44'),th:L('M20 34a5 5 0 1 0 10 0a5 5 0 1 0 10 0'),q:L('M30 18a10 10 0 1 1-0.1 0M30 38V46'),a:L('M30 16L42 38H18ZM30 38V46'),
  city:C(20)+C(13)+`<circle cx="${x}" cy="${y}" r="${4*s}" fill="currentColor"/>`,town:C(18)+`<circle cx="${x}" cy="${y}" r="${4*s}" fill="currentColor"/>`,post:C(20)+L('M20 22H40M20 28H40M30 28V42'),bun:L('M30 14V20M18 22H42M22 22L38 44M38 22L22 44'),bun2:C(22)+L('M30 16V20M20 22H40M23 22L37 42M37 22L23 42',2.4),
  hos:L('M30 14L44 28L30 42L16 28ZM30 20V36M22 28H38'),jin:L('M14 22H46M18 28H42M22 22V46M38 22V46'),tera:L('M30 16V44M16 30H44M30 16H40M30 44H20M16 30V20M44 30V40'),lib:L('M14 22Q30 14 46 22V44Q30 36 14 44ZM30 18V40'),mus:L('M14 26L30 14L46 26M18 26V42M30 26V42M42 26V42M14 44H46'),
  fire:L('M18 40L30 18L42 40M22 30H38'),pol:L('M18 22L42 46M42 22L18 46')+C(22),fac:L('M20 18L26 28L32 18L38 28L44 18M14 30L22 40H38L46 30')+C(4,'fill="currentColor"'),den:L('M20 18L26 28L32 18L38 28L44 18M30 28V44M20 44H40M26 36H34'),old:L('M30 16L46 30H40V44H20V30H14ZM26 44V34H34V44'),
  shiro:L('M16 44V24H22V30H28V24H32V30H38V24H44V44Z'),tou:L('M30 22L36 28L30 34L24 28ZM14 28H22M38 28H46M30 12V20M30 36V44'),hi:L('M22 46V22Q30 14 38 22V46ZM30 26V40')};
 return D[k]||''}
function gSym(name,mark=null){const k=MSYM.find(m=>m[0]===name)[1];return vS(300,150,`<rect x="90" y="15" width="120" height="120" rx="14" fill="var(--card,#fff)" stroke="currentColor" stroke-opacity=".25"/>`+mSym(k,[150,75],1.6)+(mark?sT(150,146,mark,'text-anchor="middle" font-size="14" fill="'+HL+'"'):''),'地図記号')}
// ---- 等高線 ----
function gContour(kind){let g='';if(kind==='slope'){for(let i=0;i<6;i++){g+=`<ellipse cx="90" cy="90" rx="${70-i*11}" ry="${60-i*9.5}" fill="none" stroke="#a5793f" stroke-width="1.6"/>`;g+=`<ellipse cx="230" cy="90" rx="${66-i*5}" ry="${60-i*4.5}" fill="none" stroke="#a5793f" stroke-width="1.6" transform="translate(${i*6} 0)"/>`}
  g+=sT(90,170,'間隔が広い → ゆるやか','text-anchor="middle" font-size="12"')+sT(240,170,'右側がせまい → 急','text-anchor="middle" font-size="12" fill="'+HL+'"');return vS(320,180,g,'等高線')}
 for(let i=0;i<5;i++)g+=`<path d="M${40+i*18} ${170-i*10}Q150 ${20+i*24} ${260-i*18} ${170-i*10}" fill="none" stroke="#a5793f" stroke-width="1.6"/>`;
 g+=`<path d="M150 40V160" stroke="${HL}" stroke-width="2.5" stroke-dasharray="6 4"/>`+sT(160,100,'尾根（等高線が低い方へ張り出す）','font-size="11" fill="'+HL+'"')+sT(150,24,'山頂','text-anchor="middle" font-size="12"');return vS(320,180,g,'等高線と尾根')}
// ---- 日本の気候（雨温図）----
Object.assign(CLIM,{札幌:{t:[-3.2,-2.7,1.1,7.3,13,17,21.1,22.3,18.6,12.1,5.2,-0.9],p:[108,92,78,55,56,60,90,127,142,110,114,115],c:'北海道の気候',z:'日本'},
 上越:{t:[2.6,2.8,5.9,11.6,17,21.1,25,26.6,22.4,16.5,10.6,5.3],p:[440,290,200,100,90,140,210,150,190,180,320,490],c:'日本海側の気候',z:'日本'},
 東京:{t:[5.4,6.1,9.4,14.3,18.8,21.9,25.7,26.9,23.3,18,12.5,7.7],p:[60,56,117,125,138,168,154,168,210,198,93,58],c:'太平洋側の気候',z:'日本'},
 松本:{t:[-0.4,0.4,4.2,10.6,16,19.9,23.8,24.7,20.6,13.9,7.5,2.1],p:[36,44,80,75,100,126,138,92,130,100,57,30],c:'内陸（中央高地）の気候',z:'日本'},
 高松:{t:[5.9,6.3,9.4,14.7,19.8,23.3,27.5,28.6,24.7,19,13.2,8.3],p:[39,46,82,76,100,151,144,86,173,104,57,43],c:'瀬戸内の気候',z:'日本'},
 那覇:{t:[17.3,17.5,19.1,21.5,24.2,27.2,29.1,29,27.9,25.5,22.5,19],p:[101,115,142,161,245,284,188,240,275,179,119,110],c:'南西諸島の気候',z:'日本'}});
const JCITY=['札幌','上越','東京','松本','高松','那覇'];
const JCLIM={札幌:'冬の寒さがきびしく、梅雨がない',上越:'冬に季節風で雪が多い',東京:'夏に雨が多く、冬は乾燥',松本:'1年を通じて雨が少なく、冬は寒い',高松:'1年を通じて雨が少なく温暖',那覇:'1年中あたたかく雨が多い'};
// ---- 江戸〜大正の年表 ----
const HEV2=[['関ヶ原の戦い',1600],['江戸幕府を開く',1603],['島原・天草一揆',1637],['鎖国の完成（オランダ商館を出島へ）',1641],['享保の改革が始まる',1716],['寛政の改革が始まる',1787],['フランス革命',1789],['天保の改革が始まる',1841],['アヘン戦争',1840],['ペリー来航',1853],['日米和親条約',1854],['日米修好通商条約',1858],['大政奉還',1867],['五箇条の御誓文',1868],['廃藩置県',1871],['地租改正',1873],['西南戦争',1877],['大日本帝国憲法の発布',1889],['日清戦争',1894],['日露戦争',1904],['韓国併合',1910],['第一次世界大戦',1914],['米騒動',1918],['関東大震災',1923],['普通選挙法',1925]].sort((a,b)=>a[1]-b[1]);
const ERA2=[['江戸',1603,1867],['明治',1868,1912],['大正',1912,1926]];
function gEra2(y){const W=340,lo=1590,hi=1930,px=v=>10+(v-lo)/(hi-lo)*(W-20);let g='';for(const[n,a,b]of ERA2){const on=y>=a&&y<=b;g+=`<rect x="${px(a)}" y="10" width="${px(b)-px(a)}" height="30" rx="6" fill="${on?HL:'currentColor'}" fill-opacity="${on?.9:.08}"/>`+vT((px(a)+px(b))/2,30,n,`text-anchor="middle" font-size="12" font-weight="800" fill="${on?'#fff':'currentColor'}"`)}
 g+=`<path d="M${px(y)} 44V56" stroke="${HL}" stroke-width="3"/>`+sT(px(y),70,y+'年','text-anchor="middle" font-size="12" fill="'+HL+'"');return vS(W,78,g,'時代')}
function histViz2(s){const i=HEV2.findIndex(e=>s.includes(e[0].replace(/（.*|が始まる|を開く|の発布|の完成.*/g,'')));if(i<0)return null;const ev=HEV2.slice(Math.max(0,i-1),i+3);return vSteps([{s:gTimeline(ev),c:`${HEV2[i][1]}年 ${HEV2[i][0]}`},{s:gEra2(HEV2[i][1]),c:'どの時代？'}])}
// 三大改革の表
const KAIK=[['享保の改革','徳川吉宗（8代将軍）','目安箱・公事方御定書・上げ米の制・新田開発'],['寛政の改革','松平定信（老中）','朱子学以外を禁止・ききんに備えた米のたくわえ・旗本や御家人の借金帳消し'],['天保の改革','水野忠邦（老中）','株仲間の解散・ぜいたくの禁止・江戸に出かせぎの農民を村に帰す']];
function gKaik(hl){return`<table class="ptab"><tr><th>改革</th><th>中心人物</th><th>おもな政策</th></tr>${KAIK.map(r=>`<tr class="${r[0]===hl||r[1].startsWith(hl)?'on':''}">${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`}
// 開港地
const PORTS={下田:[138.94,34.68],函館:[140.73,41.77],神奈川:[139.64,35.45],長崎:[129.87,32.74],新潟:[139.02,37.9],兵庫:[135.18,34.69]};
function gPorts(kind){const ps=kind==='和親'?['下田','函館']:['函館','神奈川','長崎','新潟','兵庫'];return gJ2({box:[128.5,143,43,31.5],pts:ps.map(p=>[...PORTS[p],p,true])})}
// 日清・日露の比較
function gWars(hl){const R=[['','日清戦争（1894〜95）','日露戦争（1904〜05）'],['相手','清','ロシア'],['講和条約','下関条約','ポーツマス条約'],['得たもの','遼東半島（のち返還）・台湾・賠償金','南樺太・韓国での優越権・南満州の鉄道（賠償金なし）'],['その後','三国干渉','日比谷焼き打ち事件']];return`<table class="ptab">${R.map((r,i)=>`<tr>${r.map((c,j)=>i===0?`<th>${c}</th>`:`<td class="${(hl===1&&j===1)||(hl===2&&j===2)?'on':''}">${c}</td>`).join('')}</tr>`).join('')}</table>`}
