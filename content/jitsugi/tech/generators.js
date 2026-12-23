// 技術・家庭：2進数／電気用図記号／6つの基礎食品群
const bits=(n,w=8,hl=-1)=>vS(40+w*34,90,Array.from({length:w},(_,i)=>{const b=(n>>(w-1-i))&1,v=1<<(w-1-i);return`<rect x="${20+i*34}" y="16" width="30" height="34" rx="6" fill="${b?'var(--c,#ffd23f)':'currentColor'}" fill-opacity="${b?1:.08}" stroke="currentColor" stroke-opacity=".3"/>${vT(35+i*34,40,b,'text-anchor="middle" font-size="17" font-weight="900" fill="currentColor"')}${vT(35+i*34,70,v,'text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".7"')}`}).join(''),'2進数');
def('nishin','2進数と情報の量',()=>{const t=R(0,1);
 if(t===0){const n=R(3,31),w=n<16?4:5,b=n.toString(2).padStart(w,'0');return V(Q(L(`2進数 ${b} を10進数にすると？`),String(n),[String(n+1),String(n-1),[String(parseInt(b.split('').reverse().join(''),2)||n+2),'位の向きを逆に読んだ']],`位の重み ${Array.from({length:w},(_,i)=>2**(w-1-i)).join('・')} のうち 1 の所を足す → <b>${n}</b>`,()=>String(n+pick([-4,-3,-2,2,3,4]))),{e:vSteps([{s:bits(n,w),c:'1 の位の数を足す'}])})}
 const k=R(3,8);return V(Q(L(`${k} ビットで表せる情報は何通り？`),String(2**k)+' 通り',[...new Set([2*k,2**(k-1),2**k+2,k*k,2**(k+1)])].filter(v=>v!==2**k).slice(0,3).map(v=>v+' 通り'),`1ビットで2通り → ${k}ビットで 2 を ${k} 回かける ＝ <b>${2**k} 通り</b>`),{e:vSteps([{s:bits(0,k),c:`${k}けたの0と1の並び方`}])})});
const SYM={'電池（直流電源）':'<line x1="60" y1="20" x2="60" y2="70" stroke="currentColor" stroke-width="3"/><line x1="76" y1="32" x2="76" y2="58" stroke="currentColor" stroke-width="6"/><line x1="10" y1="45" x2="60" y2="45" stroke="currentColor" stroke-width="2.5"/><line x1="76" y1="45" x2="130" y2="45" stroke="currentColor" stroke-width="2.5"/>',
 '電球（ランプ）':'<circle cx="70" cy="45" r="22" fill="none" stroke="currentColor" stroke-width="3"/><line x1="55" y1="30" x2="85" y2="60" stroke="currentColor" stroke-width="3"/><line x1="85" y1="30" x2="55" y2="60" stroke="currentColor" stroke-width="3"/><line x1="10" y1="45" x2="48" y2="45" stroke="currentColor" stroke-width="2.5"/><line x1="92" y1="45" x2="130" y2="45" stroke="currentColor" stroke-width="2.5"/>',
 '抵抗器':'<rect x="40" y="33" width="60" height="24" fill="none" stroke="currentColor" stroke-width="3"/><line x1="10" y1="45" x2="40" y2="45" stroke="currentColor" stroke-width="2.5"/><line x1="100" y1="45" x2="130" y2="45" stroke="currentColor" stroke-width="2.5"/>',
 'スイッチ':'<circle cx="45" cy="45" r="4" fill="currentColor"/><circle cx="95" cy="45" r="4" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="45" y1="45" x2="92" y2="26" stroke="currentColor" stroke-width="3"/><line x1="10" y1="45" x2="45" y2="45" stroke="currentColor" stroke-width="2.5"/><line x1="99" y1="45" x2="130" y2="45" stroke="currentColor" stroke-width="2.5"/>',
 '電動機（モーター）':'<circle cx="70" cy="45" r="22" fill="none" stroke="currentColor" stroke-width="3"/><text x="70" y="53" text-anchor="middle" font-size="22" font-weight="900" fill="currentColor">M</text><line x1="10" y1="45" x2="48" y2="45" stroke="currentColor" stroke-width="2.5"/><line x1="92" y1="45" x2="130" y2="45" stroke="currentColor" stroke-width="2.5"/>',
 '発光ダイオード（LED）':'<path d="M55 28 L55 62 L85 45 Z" fill="none" stroke="currentColor" stroke-width="3"/><line x1="85" y1="28" x2="85" y2="62" stroke="currentColor" stroke-width="3"/><line x1="10" y1="45" x2="55" y2="45" stroke="currentColor" stroke-width="2.5"/><line x1="85" y1="45" x2="130" y2="45" stroke="currentColor" stroke-width="2.5"/><path d="M78 22 l10 -10 M86 26 l10 -10" stroke="currentColor" stroke-width="2"/>'};
const symFig=n=>vS(140,90,SYM[n],n);
deck('zukigo','電気用図記号',Object.keys(SYM).map(n=>[n,()=>V(Q(L('この電気用図記号が表すものは？'),n,sh(Object.keys(SYM).filter(x=>x!==n)).slice(0,3),`<b>${n}</b>`),{q:symFig(n),e:vSteps([{s:symFig(n),c:n}])})]));
const GUN=[['1群','魚・肉・卵・豆・豆製品','たんぱく質'],['2群','牛乳・乳製品・小魚・海藻','無機質（カルシウム）'],['3群','緑黄色野菜','カロテン'],['4群','その他の野菜・果物','ビタミンC'],['5群','穀類・いも類・砂糖','炭水化物'],['6群','油脂','脂質']];
const FOOD=[['とうふ',0],['さけ',0],['卵',0],['ヨーグルト',1],['わかめ',1],['しらす干し',1],['にんじん',2],['ほうれん草',2],['かぼちゃ',2],['キャベツ',3],['りんご',3],['きゅうり',3],['ご飯',4],['さつまいも',4],['パン',4],['バター',5],['サラダ油',5],['マヨネーズ',5]];
const gunTab=hl=>`<table class="ptab"><tr><th>群</th><th>食品</th><th>主な栄養素</th></tr>${GUN.map((r,i)=>`<tr class="${i===hl?'on':''}">${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
deck('shokuhin','6つの基礎食品群',FOOD.map(([f,g])=>[f,()=>V(Q(L(`「${f}」は6つの基礎食品群の何群？`),GUN[g][0],sh(GUN.filter((_,i)=>i!==g).map(x=>x[0])).slice(0,3),`${f} → <b>${GUN[g][0]}</b>（${GUN[g][1]}：${GUN[g][2]}）`),{e:vSteps([{s:gunTab(g),c:'群・食品・栄養素をセットで'}])})]));
BVIZ.zairyo=tViz(s=>/のこぎり|かんな|げんのう|さしがね|けがき|順目/.test(s)?'工具の使い方':/木表|こぐち|収縮|繊維/.test(s)?'木材の性質':'材料と構造');
BVIZ.energy=tViz(s=>/発電/.test(s)?'発電のしくみ':/歯車|リンク|機構/.test(s)?'機構（運動を伝えるしくみ）':'電気の安全と電力');
BVIZ.seibutsu=tViz('生物育成の技術');BVIZ.joho=tViz(s=>/権/.test(s)?'知的財産権':/順次|分岐|反復|フローチャート/.test(s)?'プログラミング':'情報の技術・セキュリティ');
BVIZ.shoku=tViz('食生活');BVIZ.ijuu=tViz(s=>/縫い|洗濯|ミシン|衣服/.test(s)?'衣生活':'住生活・安全');BVIZ.shohi=tViz(s=>/幼児/.test(s)?'幼児の生活':'消費生活と契約');
// 技術・家庭：図で解くカード
const vT2=(s,c)=>vSteps([{s,c}]);
deck('mokuzai','木材の性質（図）',[...MEN.map(([n,d])=>[n,()=>V(Q(L('赤い面の名前は？'),n,MEN.filter(x=>x[0]!==n).map(x=>x[0]).concat(['まさ目面']),`<b>${n}</b>：${d}`),{q:fBoard(n).replace(/<text[^>]*>[^<]*：[^<]*<\/text>/,''),e:vT2(fBoard(n),'けがきや接合のときに面の名前を使う')})]),
 ['k1',()=>V(Q(L('丸太の、樹皮に近い側の板の面を何という？'),'木表',['木裏','こぐち','こば'],'樹皮側＝<b>木表</b>、髄側＝木裏'),{e:vT2(fKiomote(false),'木表と木裏で反り方がちがう')})],
 ['k2',()=>V(Q(L('板材が乾燥すると、どのように反る？'),'木表側がへこむように反る',['木裏側がへこむように反る','反らずにまっすぐ縮む','長さ方向に大きくのびる'],'<b>木表側にそる</b>'),{e:vT2(fKiomote(true),'収縮は年輪の接線方向がいちばん大きい')})],
 ['k3',()=>V(Q(L('木材の収縮がいちばん大きい方向は？'),'接線方向（年輪に沿う方向）',['繊維方向','半径方向','どの方向も同じ'],'接線方向 ＞ 半径方向 ＞ 繊維方向'),{e:vT2(fKiomote(false),'繊維方向にはほとんど縮まない')})]]);
deck('nokogiri','のこぎりの刃（図）',[
 ['t',()=>V(Q(L('木材を繊維に沿って切るときに使う刃は？'),'縦びき',['横びき','あさり','背がね'],'繊維に沿って＝<b>縦びき</b>（のみのような刃）'),{q:fSaw(),e:vT2(fSaw('縦びき'),'刃の形がのみに似ている')})],
 ['y',()=>V(Q(L('木材を繊維に直角に切るときに使う刃は？'),'横びき',['縦びき','あさり','ほぞ'],'繊維を断ち切る＝<b>横びき</b>（小刀のような刃）'),{q:fSaw(),e:vT2(fSaw('横びき'),'刃の形が小刀に似ている')})],
 ['a',()=>V(Q(L('のこぎりの刃が左右に交互に曲がっていることを何という？'),'あさり',['しのぎ','こば','かんな身'],'<b>あさり</b>：木との摩擦を減らし、切りくずを出しやすくする'),{e:vT2(fSaw(),'あさりがあるので、のこ身がはさまりにくい')})],
 ['k',()=>V(Q(L('のこぎりで切り始めるとき、ひく角度の目安は？（薄い板）'),'約15〜30°',['約90°','約60〜75°','0°（水平）'],'薄い板は<b>15〜30°</b>、厚い板は30°くらい'),{e:vT2(fSaw(),'切り始めは小さく、静かにひく')})]]);
deck('zuhou','製図（図）',[
 ['z3',()=>V(Q(L('この図のような表し方を何という？'),'第三角法',['キャビネット図','等角図','透視図'],'正面図・平面図・右側面図で表す＝<b>第三角法</b>'),{q:fDraw('3').replace(/<text[^>]*>第三角法[^<]*<\/text>/,''),e:vT2(fDraw('3'),'製品の正確な形と寸法を伝える')})],
 ['zc',()=>V(Q(L('この図のような表し方を何という？'),'キャビネット図',['等角図','第三角法','一点透視図'],'正面を実形、奥行きを45°・1/2で＝<b>キャビネット図</b>'),{q:fDraw('cab').replace(/<text[^>]*>キャビネット図<\/text>/,''),e:vT2(fDraw('cab'),'正面の形がわかりやすい')})],
 ['zi',()=>V(Q(L('この図のような表し方を何という？'),'等角図',['キャビネット図','第三角法','正投影図'],'3つの軸が120°ずつ＝<b>等角図</b>'),{q:fDraw('iso').replace(/<text[^>]*>等角図<\/text>/,''),e:vT2(fDraw('iso'),'縦・横・奥行きを同じ割合で表す')})],
 ['zp',()=>V(Q(L('第三角法で、平面図はどこにかく？'),'正面図の上',['正面図の下','正面図の左','正面図の右'],'平面図は<b>正面図の上</b>、右側面図は正面図の右'),{e:vT2(fDraw('3'),'見る方向と同じ側にかく')})],
 ['zk',()=>V(Q(L('キャビネット図で、奥行きの長さはどうかく？'),'実際の長さの1/2で、45°傾けてかく',['実際の長さで、30°傾けてかく','実際の長さの2倍でかく','かかない'],'<b>45°・1/2</b>'),{e:vT2(fDraw('cab'),'正面は実際の形・大きさ')})]]);
def('haguruma','歯車の速度伝達比（図）',()=>{const z1=pick([10,12,15,20,24]),k=pick([2,3,1.5,0.5]),z2=z1*k;if(!Number.isInteger(z2))return SK.haguruma.g();const t=R(0,1);
 if(t===0)return V(Q(L(`原動歯車の歯数${z1}、被動歯車の歯数${z2}。速度伝達比は？`),String(k),[String(1/k).slice(0,4),String(z1+z2),String(k*2)].filter(v=>v!==String(k)),`速度伝達比＝被動の歯数÷原動の歯数＝${z2}÷${z1}＝<b>${k}</b>`),{q:fGear(z1,z2,false),e:vT2(fGear(z1,z2),k>1?'被動側はゆっくり・大きな力で回る':'被動側は速く回る')});
 const n=pick([60,120,180,240]);const ans=n/k;if(!Number.isInteger(ans))return SK.haguruma.g();return V(Q(L(`原動歯車（${z1}歯）が毎分${n}回転すると、被動歯車（${z2}歯）は毎分何回転？`),ans+'回転',[...new Set([n*k,n,Math.round(ans/2),ans*2,ans+30,ans+60])].filter(v=>v!==ans&&v>0).slice(0,3).map(v=>v+'回転'),`被動の回転数＝${n}÷${k}＝<b>${ans}回転</b>`),{q:fGear(z1,z2,false),e:vT2(fGear(z1,z2),'歯数が多いほうがゆっくり回る')})});
deck('flow','フローチャート（図）',[
 ...['順次','分岐','反復'].map(k=>[k,()=>V(Q(L('このフローチャートの処理の流れは？'),k,['順次','分岐','反復','並列'].filter(x=>x!==k),`<b>${k}</b>${k==='順次'?'：上から順に1つずつ':k==='分岐'?'：条件によって処理を分ける':'：条件を満たす間くり返す'}`),{q:fFlow(k),e:vT2(fFlow(k),'すべてのプログラムは順次・分岐・反復の組み合わせ')})]),
 ['r1',()=>{const a=R(2,5),n=R(3,6);return V(Q(L(`図のプログラムを実行すると、最後の x の値は？`),String(a*n),[...new Set([a*(n+1),a*(n-1),a+n,a*n+1,a*(n+2)])].filter(v=>v!==a*n).slice(0,3).map(String),`${n}回 x に ${a} を足す → <b>${a*n}</b>`),{q:fFlow('反復',{init:'x←0, i←0',cond:`i < ${n} ？`,body:`x←x+${a}, i←i+1`}),e:vT2(fFlow('反復',{init:'x←0, i←0',cond:`i < ${n} ？`,body:`x←x+${a}, i←i+1`}),'i が 0,1,…,'+(n-1)+' の '+n+' 回くり返す')})}],
 ['b1',()=>{const t=R(10,40),lim=25;return V(Q(L(`気温が${t}℃のとき、図のプログラムが出す表示は？`),t>=lim?'「エアコンON」':'「エアコンOFF」',[t>=lim?'「エアコンOFF」':'「エアコンON」','何も表示しない','エラーになる'],`${t} ≧ ${lim} は ${t>=lim?'Yes':'No'} → <b>${t>=lim?'エアコンON':'エアコンOFF'}</b>`),{q:fFlow('分岐',{cond:`気温≧${lim}？`,yes:'エアコンON',no:'エアコンOFF'}),e:vT2(fFlow('分岐',{cond:`気温≧${lim}？`,yes:'エアコンON',no:'エアコンOFF'}),'計測・制御のプログラム')})}]]);
def('denryoku','電力と安全（図）',()=>{const AP=[['ドライヤー',1200],['電気ポット',900],['電子レンジ',1000],['スマホ充電器',15],['照明',40],['テレビ',150],['電気ストーブ',800]];const t=R(0,2);
 if(t===0){const[a,w]=pick(AP);const v=100,ans=w/v;return V(Q(L(`消費電力${w}Wの${a}を100Vで使うと、流れる電流は何A？`),ans+'A',[w*100+'A',(ans*2)+'A',(ans/2)+'A'],`電流＝電力÷電圧＝${w}÷100＝<b>${ans}A</b>`),{e:vT2(fWatt([[a,w]]),'電力〔W〕＝電圧〔V〕×電流〔A〕')})}
 const s=sh(AP.slice()).slice(0,R(2,3)),tot=s.reduce((x,y)=>x+y[1],0),ok=tot<=1500;return V(Q(L(`定格1500Wのテーブルタップに ${s.map(x=>x[0]).join('・')} を同時につなぐのは安全？`),ok?'安全（上限以内）':'危険（上限をこえる）',[ok?'危険（上限をこえる）':'安全（上限以内）','コンセントの数が足りれば安全','電圧が上がるので安全'],`合計 ${tot}W ${ok?'≦':'＞'} 1500W → <b>${ok?'安全':'危険（発熱・火災のおそれ）'}</b>`),{q:fWatt(s.map(x=>[x[0],x[1]]),1500,false),e:vT2(fWatt(s),'たこ足配線は発熱・火災の原因')})});
deck('hatsuden','発電とエネルギー変換（図）',HATSU.map(([n,k])=>[n,()=>V(Q(L(`${n}で、最初のエネルギーは？`),k[0]+'エネルギー',['化学','位置','光','核','熱','運動（風）'].filter(x=>x!==k[0]).slice(0,3).map(x=>x+'エネルギー'),`${n}：${k.join('→')}`),{e:vT2(fHatsu(n),'エネルギーは変換されるたびに一部が熱として失われる（変換効率）')})]));
deck('sentaku','洗濯表示（図）',WASH.map(([k,d])=>[k,()=>V(Q(L('この表示の意味は？'),d,sh(WASH.filter(x=>x[0]!==k).map(x=>x[1])).slice(0,3),`<b>${d}</b>`),{q:washOne(k),e:vT2(fWash(k),'衣服の取りあつかい表示はJISで決まっている')})]));
deck('kigen','消費期限と賞味期限（図）',[['弁当','消費期限'],['生菓子（ケーキ）','消費期限'],['サンドイッチ','消費期限'],['スナック菓子','賞味期限'],['缶詰','賞味期限'],['カップめん','賞味期限']].map(([f,k])=>[f,()=>V(Q(L(`「${f}」に表示されているのは、ふつうどちら？`),k,[k==='消費期限'?'賞味期限':'消費期限','製造年月日だけ','表示しなくてよい'],`いたみ${k==='消費期限'?'やすい':'にくい'} → <b>${k}</b>`),{e:vT2(fKigen(k),'賞味期限を過ぎてもすぐに食べられなくなるわけではない')})]).concat([['kg',()=>V(Q(L('「安全に食べられる期限」を表すのは？'),'消費期限',['賞味期限','製造年月日','品質保持期限'],'<b>消費期限</b>：過ぎたら食べないほうがよい'),{e:vT2(fKigen('消費期限'),'未開封・正しい保存方法が前提')})]]));
deck('eiyou','5大栄養素（図）',[['炭水化物',0],['脂質',0],['たんぱく質',1],['ビタミン',2]].map(([n,r])=>[n,()=>V(Q(L(`「${n}」の主なはたらきは？`),EIYO[r][0],EIYO.filter((_,i)=>i!==r).map(x=>x[0]).concat(['主に水分を保つ']),`${n} → <b>${EIYO[r][0]}</b>`),{e:vT2(fEiyo(n),'無機質は「組織をつくる」と「調子を整える」の両方')})]).concat([['mu',()=>V(Q(L('カルシウムや鉄などの栄養素をまとめて何という？'),'無機質',['ビタミン','脂質','炭水化物'],'<b>無機質</b>（ミネラル）'),{e:vT2(fEiyo('無機質'),'骨や歯、血液をつくり、体の調子も整える')})]]));
deck('nuikata','手縫いの方法（図）',NUI.map(([n,d])=>[n,()=>V(Q(L(`「${d.split('。')[0]}」縫い方は？`),n,NUI.filter(x=>x[0]!==n).map(x=>x[0]),`<b>${n}</b>：${d}`),{e:vT2(fNui(n),'目的に合わせて縫い方を選ぶ')})]));
// 文章問題も図へ振り分け
const tgRoute=(s,e)=>{const c=e||'';
 if(/こぐち|木口|こば|木端|板目/.test(s))return vT2(fBoard(MEN.find(x=>s.includes(x[0]))?.[0]),c);
 if(/木表|木裏|反り|そる|収縮/.test(s))return vT2(fKiomote(true),c);
 if(/縦びき|横びき|のこぎり|あさり/.test(s))return vT2(fSaw(/縦びき/.test(s)?'縦びき':/横びき/.test(s)?'横びき':''),c);
 if(/第三角法|正面図|平面図|側面図/.test(s))return vT2(fDraw('3'),c);if(/キャビネット/.test(s))return vT2(fDraw('cab'),c);if(/等角図/.test(s))return vT2(fDraw('iso'),c);
 if(/歯車|速度伝達/.test(s))return vT2(fGear(12,24),c);
 if(/順次|分岐|反復|フローチャート/.test(s))return vT2(fFlow(/分岐/.test(s)?'分岐':/反復/.test(s)?'反復':'順次'),c);
 if(/発電/.test(s))return vT2(fHatsu(HATSU.find(x=>s.includes(x[0]))?.[0]||'火力発電'),c);
 if(/テーブルタップ|たこ足|消費電力|定格/.test(s))return vT2(fWatt([['ドライヤー',1200],['電気ポット',900]]),c);
 if(/消費期限|賞味期限/.test(s))return vT2(fKigen(/消費期限/.test(s)?'消費期限':'賞味期限'),c);
 if(/炭水化物|脂質|たんぱく質|ビタミン|無機質|栄養素/.test(s))return vT2(fEiyo(['炭水化物','脂質','たんぱく質','ビタミン','無機質'].find(x=>s.includes(x))),c);
 if(/なみ縫い|返し縫い|まつり縫い/.test(s))return vT2(fNui(NUI.find(x=>s.includes(x[0]))?.[0]),c);
 if(/洗濯表示|取り扱い表示|取りあつかい表示/.test(s))return vT2(fWash(),c);
 return null};
for(const id of['zairyo','seibutsu','energy','joho','shoku','ijuu','shohi']){const base=BVIZ[id];BVIZ[id]=(q,a,e,w)=>tgRoute(q+a+(e||''),e)||base(q,a,e,w)}
