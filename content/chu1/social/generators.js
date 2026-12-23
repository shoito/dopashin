const CITY=[['ロンドン',0],['パリ',15],['カイロ',30],['ペキン',120],['シドニー',150],['ニューヨーク',-75],['ロサンゼルス',-120],['リオデジャネイロ',-45]];
const tf=(d,h)=>`12月${d}日 ${h<12?'午前':'午後'}${h%12}時`;
const roll=(d,h)=>{const t=d*24+h;return tf(Math.floor(t/24),((t%24)+24)%24)};
const ew=l=>l<0?'西経'+(-l):l===0?'経度0':'東経'+l;
def('jisa','時差の計算',()=>{const[c,l]=pick(CITY),diff=(135-l)/15,ad=Math.abs(diff),how=diff>0?`日本より${ad}時間おくれている`:`日本より${ad}時間進んでいる`;
 const ex=`${c}の標準時子午線は${ew(l)}度<br>経度差 ${Math.abs(135-l)}度 ÷ 15 ＝ ${ad}時間<br>${c}は${how}`;
 if(Math.random()<.4)return V(Q(L(`日本（東経135度）と${c}（標準時子午線は${ew(l)}度）の時差は何時間？`),ad+'時間',[[Math.abs(135-Math.abs(l))/15+'時間','東経・西経の罠'],(ad+1)+'時間',Math.abs(135-l)+'時間'],ex+`<br>→ <b>${ad}時間</b>`,()=>(ad+pick([2,3,-1]))+'時間'),{e:gJisa(c,l)});
 const d=R(6,26),h=R(0,23),ans=roll(d,h-diff);
 return V(Q(L(`日本が ${tf(d,h)} のとき、${c}（標準時子午線は${ew(l)}度）は何日の何時？`),ans,[[roll(d,h+diff),'時差の向きの罠'],roll(d,h-diff+1),roll(d+(h-diff<0?1:-1),h-diff)],ex+`<br>→ <b>${ans}</b>`,()=>roll(d,h-diff+pick([2,-1,-2]))),{e:gJisa(c,l,h)})});

// ===== 図・地図を読む問題 =====
const KN=['ア','イ','ウ','エ','オ','カ'];
deck('mapz','世界地図を読む',[...STATES.map(n=>['st'+n,()=>{const others=sh(STATES.filter(x=>x!==n)).slice(0,3);return V(Q(L(`地図の赤い部分の州は？`),n,others,`${n}：${{アジア州:'世界の人口の約6割',ヨーロッパ州:'EUで結びつく',アフリカ州:'赤道をはさんで広がる',北アメリカ州:'アメリカ・カナダ・メキシコなど',南アメリカ州:'アマゾン川・アンデス山脈',オセアニア州:'オーストラリアと太平洋の島々'}[n]}`),{q:gWorld({hl:[n]}),e:gWorld({hl:[n],lab:STATES})})}]),
 ...CONTS.map(n=>['ct'+n,()=>V(Q(L('地図の赤い部分の大陸は？'),n,sh(CONTS.filter(x=>x!==n)).slice(0,3),`六大陸：${CONTS.join('・')}`),{q:gWorld({hl:[n],ant:n==='南極大陸'}),e:gWorld({hl:[n],lab:CONTS,ant:1})})]),
 ...OCEANS.map(n=>['oc'+n,()=>{const mk={[n]:'★'};return V(Q(L('地図の★の海洋は？'),n,[...OCEANS.filter(x=>x!==n),'地中海'],'三大洋：太平洋・大西洋・インド洋（太平洋がいちばん広い）'),{q:gWorld({lab:[n],marks:mk}),e:gWorld({lab:OCEANS})})}]),
 ['eq',()=>V(Q(L('地図の赤い線（緯度0度の線）を何という？'),'赤道',[['本初子午線','経線と緯線の混同'],'日付変更線','北回帰線'],'緯度0度 ＝ 赤道。経度0度 ＝ 本初子午線（ロンドンを通る）'),{q:gWorld({eq:1}).replace('赤道（緯度0°）','？'),e:gWorld({eq:1,pm:1})})],
 ['pm',()=>V(Q(L('地図の青い線（経度0度の線）が通る都市は？'),'ロンドン',['パリ','ニューヨーク','東京'],'本初子午線はイギリスのロンドン（旧グリニッジ天文台）を通る'),{q:gWorld({pm:1}).replace('本初子午線（経度0°）','？'),e:gWorld({pm:1,pts:[[0,51.5,'ロンドン']]})})],
 ['j135',()=>V(Q(L('日本の標準時子午線は？'),'東経135度',[['西経135度','東経と西経の混同'],'東経140度','東経120度'],'兵庫県明石市を通る東経135度'),{e:gWorld({j135:1,pts:[[135,35,'明石']]})})]]);

deck('japz','日本のすがた（地図）',[...Object.entries(JEND).map(([k,[n]])=>['e'+k,()=>{const others=Object.entries(JEND).filter(([kk])=>kk!==k).map(([,v])=>v[0]);return V(Q(L(`日本の${k}の島は？`),n,[...others],`北端 択捉島・東端 南鳥島・南端 沖ノ鳥島・西端 与那国島`),{e:gJapan({hl:k})})}]),
 ...Object.entries(JEND).map(([k,[n]])=>['m'+k,()=>{const ks=sh(['ア','イ','ウ','エ']),mk={};Object.keys(JEND).forEach((kk,i)=>mk[kk]=ks[i]);return V(Q(L(`地図で${n}はどれ？`),mk[k],Object.keys(JEND).filter(kk=>kk!==k).map(kk=>mk[kk]),`${n}は日本の${k}`),{q:gJapan({marks:mk}),e:gJapan({hl:k})})}]),
 ['eez',()=>V(Q(L('沿岸から200海里（約370 km）までの、水産資源や鉱産資源を利用できる海域は？'),'排他的経済水域',[['領海','12海里との混同'],'公海','領空'],'領海は12海里。200海里までが排他的経済水域。沖ノ鳥島を守るため護岸工事をした'),{e:gJapan({eez:1})})],
 ['oki',()=>V(Q(L('沖ノ鳥島で護岸工事が行われた理由は？'),'島がなくなると排他的経済水域を失うから',['観光客をふやすため','漁港をつくるため','空港をつくるため'],'沖ノ鳥島がなくなると、日本の国土面積より広い排他的経済水域を失ってしまう'),{e:gJapan({eez:1,hl:'南端'})})]]);

deck('uon','雨温図を読む',[...Object.keys(CLIM).map(city=>['c'+city,()=>{const d=CLIM[city],others=sh(Object.values(CLIM).map(x=>x.c).filter(x=>x!==d.c)).slice(0,3);return V(Q(L('この雨温図の気候は？'),d.c,others,`${(CHINT[d.c]||(typeof JCLIM!=='undefined'&&JCLIM[city])||d.c)}${d.s?'<br>南半球なので6〜8月が冬':''}`),{q:gRain(city,true),e:gRain(city)})}]),
 ...['東京','ロンドン','カイロ','モスクワ'].map(city=>['t'+city,()=>{const others=sh(['東京','ロンドン','カイロ','モスクワ','シンガポール','ローマ'].filter(x=>x!==city)).slice(0,3);return V(Q(L('この雨温図にあてはまる都市は？'),city,others,`${city}：${CLIM[city].c}（${CHINT[CLIM[city].c]||(typeof JCLIM!=='undefined'&&JCLIM[city])||''}）`),{q:gRain(city,true),e:gRain(city)})}]),
 ['south',()=>V(Q(L('この雨温図は北半球と南半球のどちら？'),'南半球',[['北半球','季節の逆に気づかない'],'赤道上','判断できない'],'6〜8月の気温が低い（＝冬）→ 南半球'),{q:gRain('ラパス',true).replace('（南半球）',''),e:gRain('ラパス',false,'t')})],
 ['dry',()=>V(Q(L('この雨温図の都市で見られるくらしは？'),'日干しれんがの家・オアシスでの農業',['高床の家・焼畑','イグルー・犬ぞり','石づくりの家・オリーブ栽培'],'雨がほとんど降らない → 乾燥帯（砂漠気候）'),{q:gRain('カイロ',true),e:gRain('カイロ',false,'p')})]]);

// 歴史の並べかえ（古い順）
const HEV=[['邪馬台国の卑弥呼が魏に使い',239],['大和政権が勢力を広げる（古墳）',400],['聖徳太子が十七条の憲法',604],['大化の改新',645],['大宝律令',701],['平城京に都を移す',710],['墾田永年私財法',743],['平安京に都を移す',794],['藤原道長が摂政に',1016],['白河上皇が院政',1086],['平清盛が太政大臣に',1167],['源頼朝が征夷大将軍に',1192],['承久の乱',1221],['御成敗式目',1232],['文永の役（元寇）',1274],['建武の新政',1334],['足利尊氏が征夷大将軍に',1338],['南北朝の統一',1392],['勘合貿易が始まる',1404],['応仁の乱',1467],['鉄砲の伝来',1543],['キリスト教の伝来',1549]];
deck('hord','年代の並べかえ',Array.from({length:12},(_,i)=>['o'+i,()=>{const st=Math.min(i*2,HEV.length-5),pool=HEV.slice(Math.max(0,st-2),st+6),ev=sh(pool).slice(0,4).sort((a,b)=>a[1]-b[1]);let w=sh(ev.map(e=>e[0]));while(w.join()===ev.map(e=>e[0]).join())w=sh(w);
 return{type:'order',sep:' → ',ph:'古い順にタップ',q:'<p class="lead">古い順に並べかえよう</p>',words:w,toks:ev.map(e=>e[0]),ansH:ev.map(e=>e[0]).join(' → '),exp:ev.map(e=>`${e[1]}年 ${e[0]}`).join('<br>'),evz:gTimeline(ev)}}]));
