// 小6社会の図解
const ERA6=['縄文','弥生','古墳','飛鳥','奈良','平安','鎌倉','室町','安土桃山','江戸','明治','大正','昭和','平成','令和'];
function vEra6(a,b=a){const W=340,n=ERA6.length,w=(W-10)/n;return vS(W,70,ERA6.map((e,i)=>{const on=i>=a&&i<=b,x=5+i*w;return`<rect x="${x+1}" y="8" width="${w-2}" height="44" rx="5" fill="${on?'var(--c2,#ff3b5c)':'currentColor'}" fill-opacity="${on?1:.08}"${on?' class="a-pop"':''}/>`+vT(x+w/2,16,e,`writing-mode="tb" font-size="9.5" font-weight="900" fill="${on?'#fff':'currentColor'}" letter-spacing="-1"`)}).join('')+vT(5,66,'古い','font-size="9" font-weight="700" fill="currentColor"')+vT(W-5,66,'新しい →','text-anchor="end" font-size="9" font-weight="700" fill="currentColor"'),'時代の年表')}
function gSanken(hl=''){const id=gid(),on=n=>hl===n,P={国会:[170,34],内閣:[66,206],裁判所:[274,206]},R={国会:'立法',内閣:'行政',裁判所:'司法'};let g=`<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
 const ln=(a,b,k=.2)=>{const[x1,y1]=P[a],[x2,y2]=P[b];return`<path d="M${x1+(x2-x1)*k} ${y1+(y2-y1)*k}L${x1+(x2-x1)*(1-k)} ${y1+(y2-y1)*(1-k)}" stroke="currentColor" stroke-width="1.6" marker-start="url(#${id})" marker-end="url(#${id})"/>`};
 g+=ln('国会','内閣')+ln('国会','裁判所')+ln('内閣','裁判所',.32);
 g+=sT(104,104,'↓ 総理大臣を指名','text-anchor="end" font-size="10.5"')+sT(104,120,'↑ 衆議院を解散','text-anchor="end" font-size="10.5"');
 g+=sT(236,104,'↓ 弾劾裁判','font-size="10.5"')+sT(236,120,'↑ 違憲審査（法律）','font-size="10.5"');
 g+=sT(170,196,'→ 最高裁長官を指名','text-anchor="middle" font-size="10.5"')+sT(170,236,'← 政治の違憲審査','text-anchor="middle" font-size="10.5"');
 for(const[n,[x,y]]of Object.entries(P))g+=gBox(x,y,112,`${n}（${R[n]}）`,on(n));
 g+=`<circle cx="170" cy="138" r="30" fill="#9fd3a8" fill-opacity=".5"/>`+sT(170,136,'国民','text-anchor="middle" font-size="14"')+sT(170,152,'選挙・世論・国民審査','text-anchor="middle" font-size="9"');
 return vS(340,250,g,'三権分立')}
function gKenpo(hl=''){const P=[['国民主権','国の政治を決める力は国民にある'],['基本的人権の尊重','だれもが生まれながらに持つ権利を大切に'],['平和主義','戦争を放棄し、戦力を持たない（第9条）']];return vSteps([{s:vChips(P.map(([n,d])=>[`${n}<small>${d}</small>`,n===hl?'r a-pop':'k']),'lab col'),c:'日本国憲法の3つの原則（1946年11月3日公布・1947年5月3日施行）'}])}
const KOGYO=[['中京工業地帯',136.9,35.2,'自動車など機械工業。生産額日本一'],['阪神工業地帯',135.4,34.7,'金属・化学'],['京浜工業地帯',139.7,35.5,'印刷・機械'],['北九州工業地域',130.9,33.9,'八幡製鉄所から発展'],['瀬戸内工業地域',133.5,34.4,'石油化学コンビナート'],['東海工業地域',138.4,34.9,'楽器・オートバイ・製紙'],['京葉工業地域',140.1,35.6,'化学・鉄鋼'],['北関東工業地域',139.5,36.4,'自動車・電気機械']];
function gKogyo(hl='',marks=null){const W=340,H=260,lo=128,hi=143,la=38,lb=31,X=l=>((l-lo)/(hi-lo)*W).toFixed(1),Y=t=>((la-t)/(la-lb)*H).toFixed(1);let g=`<rect width="${W}" height="${H}" fill="${SEA}"/>`;
 for(const k of['hs','ky','sk'])g+=`<path d="M${JP[k].map(([a,b])=>X(a)+' '+Y(b)).join('L')}Z" fill="${LAND}" stroke="#8a7a5a"/>`;
 g+=`<path d="M${X(130.8)} ${Y(33.9)}Q${X(133)} ${Y(34.5)} ${X(135.5)} ${Y(34.7)}Q${X(137)} ${Y(35)} ${X(139.8)} ${Y(35.6)}" fill="none" stroke="${HL}" stroke-width="14" stroke-opacity=".15" stroke-linecap="round"/>`+sT(X(134),Y(33.2),'太平洋ベルト','text-anchor="middle" font-size="10" fill="'+HL+'"');
 const OFF={中京工業地帯:[-8,-10,'end'],阪神工業地帯:[-6,16,'end'],京浜工業地帯:[-8,14,'end'],北九州工業地域:[6,16,'start'],瀬戸内工業地域:[0,-10,'middle'],東海工業地域:[8,14,'start'],京葉工業地域:[10,4,'start'],北関東工業地域:[10,-4,'start']};KOGYO.forEach(([n,a,b],i)=>{const on=n===hl,t=marks?marks[n]:n.replace(/工業(地帯|地域)/,''),o=OFF[n];g+=`<circle cx="${X(a)}" cy="${Y(b)}" r="${on?9:6}" fill="${on?HL:BLU}" stroke="#fff" stroke-width="1.5"${on?' class="a-blink"':''}/>`+(t?sT(+X(a)+o[0],+Y(b)+o[1],t,`font-size="${marks?14:10.5}" text-anchor="${o[2]}"${on?` fill="${HL}"`:''}`):'')});
 return vS(W,H,g,'日本の工業地帯・地域')}
// 歴史カード：時代と人物
const JIN=[['卑弥呼','弥生',1,'邪馬台国の女王。魏に使いを送った'],['聖徳太子','飛鳥',3,'十七条の憲法・冠位十二階・法隆寺'],['中大兄皇子','飛鳥',3,'中臣鎌足と大化の改新'],['聖武天皇','奈良',4,'東大寺の大仏・国分寺'],['行基','奈良',4,'大仏づくりに協力した僧'],['鑑真','奈良',4,'唐から来日し唐招提寺を開く'],['藤原道長','平安',5,'娘を天皇のきさきにして摂関政治'],['紫式部','平安',5,'源氏物語'],['清少納言','平安',5,'枕草子'],['平清盛','平安',5,'武士で初めて太政大臣'],
 ['源頼朝','鎌倉',6,'鎌倉幕府を開く'],['北条時宗','鎌倉',6,'元との戦い（元寇）の執権'],['足利義満','室町',7,'金閣・明との貿易'],['足利義政','室町',7,'銀閣・書院造'],['雪舟','室町',7,'水墨画'],['織田信長','安土桃山',8,'長篠の戦い・楽市楽座'],['豊臣秀吉','安土桃山',8,'太閤検地・刀狩・全国統一'],['徳川家康','江戸',9,'関ヶ原の戦い・江戸幕府'],['徳川家光','江戸',9,'参勤交代・鎖国'],['近松門左衛門','江戸',9,'人形浄瑠璃の脚本'],['歌川広重','江戸',9,'浮世絵「東海道五十三次」'],['本居宣長','江戸',9,'国学「古事記伝」'],['杉田玄白','江戸',9,'蘭学「解体新書」'],['伊能忠敬','江戸',9,'正確な日本地図'],
 ['ペリー','江戸',9,'黒船で来航し開国をせまる'],['西郷隆盛','明治',10,'江戸城の無血開城・西南戦争'],['大久保利通','明治',10,'明治政府の中心・富国強兵'],['木戸孝允','明治',10,'倒幕・明治政府'],['福沢諭吉','明治',10,'学問のすゝめ'],['板垣退助','明治',10,'自由民権運動'],['伊藤博文','明治',10,'初代内閣総理大臣・憲法づくり'],['陸奥宗光','明治',10,'領事裁判権（治外法権）をなくす'],['小村寿太郎','明治',10,'関税自主権を回復'],['野口英世','大正',11,'黄熱病の研究'],['平塚らいてう','大正',11,'女性の地位向上の運動']];
function gJin(n){const r=JIN.find(x=>x[0]===n);return vSteps([{s:vEra6(r[2]),c:`<b>${r[0]}</b>（${r[1]}時代）：${r[3]}`}])}
const eraOf=s=>{const i=ERA6.findIndex(e=>s.includes(e+'時代'));return i};
const hv6=(a,b)=>(q,e2,ex)=>{const s=q+e2+(ex||'');const j=JIN.find(r=>s.includes(r[0]));if(j)return gJin(j[0]);if(s.includes('三権分立')||s.includes('裁判員')||s.includes('国民審査'))return gSanken();return vEra6(a,b)};
BVIZ.kodai=hv6(0,5);BVIZ.chusei=hv6(6,8);BVIZ.kinsei=hv6(9,9);BVIZ.kindai=hv6(10,12);BVIZ.gendai=hv6(12,14);
BVIZ.kenpo=(q,a)=>{const s=q+a;const p=['国民主権','基本的人権の尊重','平和主義'].find(x=>s.includes(x))||(s.includes('第9条')||s.includes('戦争')||s.includes('非核')?'平和主義':s.includes('権')?'基本的人権の尊重':'');return gKenpo(p)};
BVIZ.seiji=(q,a)=>{const s=q+a;return gSanken(['国会','内閣','裁判所'].find(x=>a.includes(x))||['国会','内閣','裁判所'].find(x=>s.includes(x))||'')};
BVIZ.kokudo=(q,a)=>gJapan({});BVIZ.sangyo=(q,a)=>{const s=q+a;const k=KOGYO.find(x=>s.includes(x[0]));return k||s.includes('工業')?gKogyo(k?k[0]:''):null};
