// 高校受験：入試によく出る融合問題（中1〜中3の総まとめの上にのせる）
// ===== 等積変形（放物線と直線） =====
def('j-toseki','等積変形（放物線と三角形）',()=>{const a=pick([1,.5]);const p=-R(1,3),q=R(1,4)+(a===.5?1:0);const yp=a*p*p,yq=a*q*q,m=a*(p+q),k=-a*p*q;if(m===0)return SK['j-toseki'].g();
 const xP=m/a,yP=a*xP*xP;if(Math.abs(xP)>6||xP%1)return SK['j-toseki'].g();
 const fig=(sh)=>t3Parab({a,lines:[[m,k],[m,0]],pts:[[p,yp,'A'],[q,yq,'B'],[xP,yP,'P']],lim:Math.max(6,Math.abs(xP)+1,q+1),ylim:Math.max(yp,yq,yP)+2,shade:sh});
 return V(Q(L(`放物線 ${a===1?'y = x²':'y = '+frH(1,2)+'x²'} 上に A（x ＝ ${S(p)}）、B（x ＝ ${q}）がある。放物線上の原点以外の点 P で、△PAB ＝ △OAB となる P の x 座標（${xP>0?'正':'負'}の方）は？`),S(xP),[[S(m),'傾きのまま'],S(-xP),S(xP+1)],`△PAB ＝ △OAB ⇔ P は O を通り AB に平行な直線上（等積変形）<br>直線 AB の傾き ${fm(m)} → y ＝ ${fm(m)}x と放物線の交点：${a===1?'':frH(1,2)}x² ＝ ${fm(m)}x → x ＝ <b>${S(xP)}</b>`,()=>S(xP+NZ(-3,3))),{e:vSteps([{s:fig([[0,0],[p,yp],[q,yq]]),c:'まず △OAB。底辺 AB は共通'},{s:fig([[xP,yP],[p,yp],[q,yq]]),c:'O を通り AB に平行な直線上の点なら、高さが同じ → 面積も同じ'}])})});
// ===== 動点と面積 =====
const dotFig=(a,b,x)=>{const s=150/Math.max(a,b),W=a*s,H=b*s,ox=40,oy=20;const pos=x<=a?[ox+x*s,oy+H]:[ox+W,oy+H-(x-a)*s];const A=[ox,oy+H],B=[ox+W,oy+H],C=[ox+W,oy],D=[ox,oy];
 return vS(W+120,H+60,`<rect x="${ox}" y="${oy}" width="${W}" height="${H}" fill="none" stroke="currentColor" stroke-width="2.2"/>
<path d="M${A.join(' ')}L${pos.join(' ')}L${D.join(' ')}Z" fill="var(--c,#ffd23f)" fill-opacity=".55" stroke="var(--c2,#ff3b5c)" stroke-width="2"/>
<circle cx="${pos[0]}" cy="${pos[1]}" r="6" fill="var(--c2,#ff3b5c)"/>${vT(pos[0]+(x<=a?0:12),pos[1]+(x<=a?18:4),'P','font-size="14" font-weight="900" fill="var(--c2,#ff3b5c)"')}
${[['A',A,-14,16],['B',B,6,16],['C',C,6,0],['D',D,-14,0]].map(([n,p,dx,dy])=>vT(p[0]+dx,p[1]+dy,n,'font-size="14" font-weight="900" fill="currentColor"')).join('')}
${vT(ox+W/2,oy+H+40,'AB ＝ '+a+' cm','text-anchor="middle" font-size="12" fill="currentColor"')}${vT(ox+W+30,oy+H/2,b+' cm','font-size="12" fill="currentColor"')}`,'動点')};
def('j-dot','動点と面積',()=>{const a=R(4,8),b=R(3,6),t=R(0,2);
 if(t===0){const x=R(1,a-1),y=b*x/2;return V(Q(L(`長方形 ABCD（AB ＝ ${a} cm、AD ＝ ${b} cm）の辺上を、点 P が A から B を通って C まで毎秒 1 cm で動く。出発して ${x} 秒後の △APD の面積は？`),fm(y)+' cm²',[[fm(b*x)+' cm²','÷2 わすれ'],fm(a*b/2)+' cm²',fm(a*x/2)+' cm²'],`P は辺 AB 上（AP ＝ ${x}）。△APD ＝ AD × AP ÷ 2 ＝ ${b} × ${x} ÷ 2 ＝ <b>${fm(y)} cm²</b>`,()=>fm(y+NZ(-4,4))+' cm²'),{q:dotFig(a,b,x),e:vSteps([{s:dotFig(a,b,x),c:'底辺 AD、高さ AP'}])})}
 if(t===1){const x=a+R(1,b-1);return V(Q(L(`長方形 ABCD（AB ＝ ${a} cm、AD ＝ ${b} cm）の辺上を、点 P が A から B を通って C まで毎秒 1 cm で動く。${x} 秒後の △APD の面積は？`),fm(a*b/2)+' cm²',[[fm(b*x/2)+' cm²','AB 上のときの式のまま'],fm(a*b)+' cm²',fm(b*(x-a)/2)+' cm²'],`P は辺 BC 上。高さはいつも AB ＝ ${a} → ${b} × ${a} ÷ 2 ＝ <b>${fm(a*b/2)} cm²</b>（一定）`,()=>fm(a*b/2+NZ(-4,4))+' cm²'),{q:dotFig(a,b,x),e:vSteps([{s:dotFig(a,b,x),c:'BC 上では高さが変わらない → 面積は一定'}])})}
 const ans=`y ＝ ${b===2?'':fm(b/2)}x`;return V(Q(L(`上の動点で、P が辺 AB 上（0 ≦ x ≦ ${a}）にあるとき、x 秒後の △APD の面積 y を x の式で表すと？（AD ＝ ${b} cm）`),ans,[[`y ＝ ${b}x`,'÷2 わすれ'],`y ＝ ${fm(a*b/2)}`,`y ＝ ${fm(a/2)}x`],`△APD ＝ ${b} × x ÷ 2 → <b>${ans}</b>（比例）`,()=>`y ＝ ${fm(b/2+NZ(-3,3)/2)}x`),{e:vSteps([{s:dotFig(a,b,Math.min(2,a)),c:'x の区間ごとに式が変わる：AB 上は比例、BC 上は一定'}])})});
// ===== 規則性 =====
const matchFig=n=>{let g='';const s=34;for(let i=0;i<n;i++){const x=20+i*s;g+=`<rect x="${x}" y="20" width="${s}" height="${s}" fill="none" stroke="var(--c2,#ff3b5c)" stroke-width="4"/>`}return vS(40+n*s,74,g,'マッチ棒')};
def('j-kisoku','規則性（n番目）',()=>{const t=R(0,2),n=R(6,20);
 if(t===0)return V(Q(L(`マッチ棒で正方形を横に1列につなげて ${n} 個つくる。マッチ棒は何本？`),(3*n+1)+' 本',[[(4*n)+' 本','共有する辺を数え忘れ'],(3*n)+' 本',(3*n+2)+' 本'],`1個目は4本、そのあと1個ふえるごとに3本ずつ → 4 ＋ 3 ×（${n} − 1）＝ 3n ＋ 1 ＝ <b>${3*n+1} 本</b>`),{e:vSteps([{s:matchFig(3),c:'1個：4本、2個：7本、3個：10本 → 3本ずつ増える'},{s:vX([['3n ＋ 1','big']]),c:`n ＝ ${n} を代入`}])});
 if(t===1)return V(Q(L(`碁石を正方形の形に並べる。1番目は1個、2番目は4個、3番目は9個…。${n} 番目の碁石は何個？`),(n*n)+' 個',[[(2*n)+' 個','2倍と2乗の混同'],(n*n+1)+' 個',((n-1)*(n-1))+' 個'],`n 番目は1辺 n 個の正方形 → n² ＝ <b>${n*n} 個</b>`),{e:vSteps([{s:vX([['n²','big']]),c:'1, 4, 9, 16 … は平方数'}])});
 const k=n*n+R(0,4);return V(Q(L(`1から順に整数を並べた表がある。各行の右はしに 1, 4, 9, 16, … が並ぶとき、${k} は何行目？`),(Math.ceil(Math.sqrt(k)))+' 行目',[Math.floor(Math.sqrt(k))===Math.ceil(Math.sqrt(k))?(n+1)+' 行目':Math.floor(Math.sqrt(k))+' 行目',(n+2)+' 行目',(n-1)+' 行目'],`n 行目の最後の数は n²。${n-1}² ＝ ${(n-1)**2} ＜ ${k} ≦ ${Math.ceil(Math.sqrt(k))**2} → <b>${Math.ceil(Math.sqrt(k))} 行目</b>`),{e:vSteps([{s:vX([[`${(n-1)**2} ＜ ${k} ≦ ${Math.ceil(Math.sqrt(k))**2}`,'big']]),c:'行の最後の数 n² ではさむ'}])})});
// ===== 確率と関数・図形の融合 =====
def('j-prob','確率の融合問題',()=>{const t=R(0,1);
 if(t===0){const k=R(-2,2);let c=0;const hits=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(b===a+k){c++;hits.push([a,b])}const g=gcd(c,36);
  return V(Q(L(`大小2つのさいころを投げ、大の目を a、小の目を b とする。点 (a, b) が直線 y ＝ x ${k>0?'＋ '+k:k<0?'− '+(-k):''} 上にある確率は？`),frH(c/g,36/g),[[frH(c,6),'全体を6にした'],frH(c+1,36),frH(1,6)===frH(c/g,36/g)?frH(1,3):frH(1,6)],`全部で 36 通り。b ＝ a ${k>=0?'＋ '+k:'− '+(-k)} となるのは ${hits.map(([a,b])=>`(${a},${b})`).join(' ')} の ${c} 通り → <b>${frH(c/g,36/g)}</b>`),{e:vSteps([{s:zGraph({lines:[[1,k]],pts:hits.map(([a,b])=>[a,b,'']),lim:7,anim:false}),c:`直線上の格子点を数える（${c} 個）`}])})}
 const m=pick([2,3,4]);let c=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if((a+b)%m===0)c++;const g=gcd(c,36);
 return V(Q(L(`2つのさいころを投げるとき、目の和が ${m} の倍数になる確率は？`),frH(c/g,36/g),[frH(c+1,36),[frH(Math.floor(12/m),36),'和の候補だけ数えた'],frH(1,m)===frH(c/g,36/g)?frH(1,6):frH(1,m)],`表にして数えると ${c} 通り → ${c}/36 ＝ <b>${frH(c/g,36/g)}</b>`),{e:vSteps([{s:zDice((a,b)=>(a+b)%m===0),c:'6×6 の表で数えるのが確実'}])})});
// 入試の説明・記述（文字を使った説明・理由・自己採点）
wdeck('wsetsu','説明問題（文字式・理由を書く）',[
 {q:'連続する3つの整数の和は3の倍数になることを、文字を使って説明しなさい。',model:'n を整数として、連続する3つの整数を n、n＋1、n＋2 と表す。その和は n＋(n＋1)＋(n＋2)＝3n＋3＝3(n＋1)。n＋1 は整数なので、3(n＋1) は3の倍数である。',keys:[['文字で表す（n、n＋1、n＋2）',['n+1','n＋1']],['和を計算（3n＋3）',['3n+3','3n＋3']],['3×整数の形',['3(n+1)','3(n＋1)']],['結論（3の倍数）',['3の倍数']]],tip:'文字で表す → 計算 → 3×（整数）→ 結論'},
 {q:'偶数と奇数の和は奇数になることを、文字を使って説明しなさい。',model:'m、n を整数として、偶数を 2m、奇数を 2n＋1 と表す。和は 2m＋2n＋1＝2(m＋n)＋1。m＋n は整数なので、2(m＋n)＋1 は奇数である。',keys:[['偶数2m・奇数2n＋1',['2m','2n+1','2n＋1']],['2(m＋n)＋1',['2(m+n)+1','2(m＋n)＋1']],['結論（奇数）',['奇数である','奇数になる']]],exp:'2つの数は別の文字（m と n）で表すのがポイント'},
 {q:'2けたの自然数と、その十の位と一の位を入れかえた数の差は9の倍数になることを説明しなさい。',model:'十の位を a、一の位を b とすると、もとの数は 10a＋b、入れかえた数は 10b＋a。差は (10a＋b)−(10b＋a)＝9a−9b＝9(a−b)。a−b は整数なので9の倍数である。',keys:[['10a＋b と 10b＋a',['10a+b','10a＋b']],['9(a−b)',['9(a-b)','9(a−b)']],['結論',['9の倍数']]]},
 {q:'1次関数 y＝2x＋3 で、x の値が1ずつ増えると y の値はどう変わるか。理由も書きなさい。',model:'y の値は2ずつ増える。変化の割合が傾き2に等しく、x が1増えたときの y の増加量が2だから。',keys:[['2ずつ増える',['2ずつ']],['変化の割合＝傾き',['変化の割合','傾き']]],max:60},
 {q:'A、B 2つのクラスの数学のテストの箱ひげ図で、四分位範囲は A が大きく B が小さかった。このことから言えることを書きなさい。',model:'A クラスのほうが、中央付近の約半数のデータの散らばりが大きい（点数のばらつきが大きい）。',keys:[['A のほうが散らばりが大きい',['散らば','ばらつ']],['中央付近の半数',['半数','中央','真ん中']]],max:60,exp:'四分位範囲＝第3四分位数−第1四分位数。データの中央の約半分の散らばり'},
 {q:'さいころを2回投げるとき、「出た目の和が7になる確率」と「出た目の和が2になる確率」はどちらが大きいか。理由も書きなさい。',model:'和が7になる確率のほうが大きい。全部で36通りのうち、和が7は6通り（確率 1/6）、和が2は1通り（確率 1/36）だから。',keys:[['和が7のほうが大きい',['7']],['36通り',['36']],['6通りと1通り',['6通り','1通り']]],max:80},
 {q:'円周角の定理を使って、半円の弧に対する円周角が90°になる理由を説明しなさい。',model:'半円の弧に対する中心角は180°である。円周角はその弧に対する中心角の半分なので、180°÷2＝90°になる。',keys:[['中心角は180°',['180']],['円周角は中心角の半分',['半分','1/2','÷2']]],max:60},
 {q:'相似な2つの立体の相似比が 1：2 のとき、体積の比を求め、その理由を書きなさい。',model:'体積比は 1：8。相似な立体の体積比は相似比の3乗になるから（1³：2³）。',keys:[['1：8',['1:8','1：8']],['相似比の3乗',['3乗']]],max:50}]);
