// 数学の動く解説。generators.js と lessons.js から使う
// ---- 数直線：キャラが a から d だけ跳ぶ ----
function mLine(a,d,stage){const b=a+d,lo=Math.min(a,b,0)-2,hi=Math.max(a,b,0)+2,W=340,H=118,px=x=>20+(x-lo)/(hi-lo)*(W-40),step=hi-lo>24?5:hi-lo>12?2:1;let t='';
 for(let x=Math.ceil(lo);x<=hi;x++){const big=x%step===0;t+=`<line x1="${px(x)}" y1="${big?76:80}" x2="${px(x)}" y2="${big?90:86}" stroke="currentColor"/>`;if(big)t+=vT(px(x),106,x<0?'−'+(-x):x,`text-anchor="middle" font-size="12" fill="currentColor"${x===0?' font-weight="900"':''}`)}
 const xa=px(a),xb=px(b),arc=`M${xa} 70Q${((xa+xb)/2).toFixed(1)} 4 ${xb} 70`,me=(x,y,cls='')=>`<g class="${cls}" transform="translate(${x} ${y})"><path d="M0 -15C6 -9 9 -4 9 1A9 9 0 0 1 -9 1C-9 -4 -6 -9 0 -15Z" fill="#24345e"/><circle cx="-3.2" cy="0" r="1.8" fill="#fff"/><circle cx="3.2" cy="0" r="1.8" fill="#fff"/></g>`;
 let g=`<line x1="14" y1="83" x2="${W-14}" y2="83" stroke="currentColor" stroke-width="2"/>${t}<circle cx="${xa}" cy="83" r="5" fill="currentColor"/>`;
 if(stage===0)g+=me(xa,68,'a-pop')+vT(xa,40,'スタート','text-anchor="middle" font-size="12" font-weight="900" fill="currentColor"');
 if(stage===1)g+=`<path d="${arc}" fill="none" stroke="#d9435a" stroke-width="3" stroke-dasharray="4 5" pathLength="100" class="a-draw"/>`+`<g><path d="M0 -15C6 -9 9 -4 9 1A9 9 0 0 1 -9 1C-9 -4 -6 -9 0 -15Z" fill="#24345e"/><circle cx="-3.2" cy="0" r="1.8" fill="#fff"/><circle cx="3.2" cy="0" r="1.8" fill="#fff"/><animateMotion dur="1s" fill="freeze" calcMode="spline" keySplines=".3 0 .4 1" keyTimes="0;1" path="M${xa} 68Q${((xa+xb)/2).toFixed(1)} 2 ${xb} 68"/></g>`+vT((xa+xb)/2,16,(d<0?'−':'＋')+Math.abs(d),'text-anchor="middle" font-size="16" font-weight="900" fill="#d9435a"');
 if(stage===2)g+=`<path d="${arc}" fill="none" stroke="#d9435a" stroke-width="2" stroke-dasharray="4 5" opacity=".5"/><circle cx="${xb}" cy="83" r="9" fill="#f2b632" class="a-glow"/>`+me(xb,68)+vT(xb,40,'答え '+(b<0?'−'+(-b):b),'text-anchor="middle" font-size="14" font-weight="900" fill="currentColor"');
 return vS(W,H,g,'数直線')}
function mAdd(a,b,pl){const d=pl?b:-b,ans=a+d,f=[];
 if(!pl&&b<0)f.push({s:vX([`${S(a)} − `,[P(b),'hl']],[`${S(a)} `,['＋ '+(-b),'new']]),c:'ひく数の符号を逆にして、たし算に直す。<b>−(−'+(-b)+') は ＋'+(-b)+'</b>'});
 else if(!pl)f.push({s:vX([`${S(a)} `,['− '+b,'hl']],[`${S(a)} `,['＋ ('+S(-b)+')','new']]),c:'ひき算は「符号を逆にしてたす」と考える'});
 f.push({s:mLine(a,d,0),c:`スタートは ${S(a)}`},{s:mLine(a,d,1),c:d>0?`＋${d} だから、右へ ${d} 進む`:`−${-d} だから、左へ ${-d} 進む`},{s:mLine(a,d,2),c:`着いたところが答え → <b>${S(ans)}</b>`});return vSteps(f)}
// ---- かけ算：マイナスを数える ----
function mMul(fs,ans){const ng=fs.filter(v=>v<0).length;
 return vSteps([{s:vChips(fs.map((v,i)=>[P(v),v<0?'m':'n'])),c:'まず数字は置いておいて、<b>マイナスの個数</b>を数える'},
  {s:vChips(fs.map((v,i)=>[v<0?'−':'＋',v<0?'m a-pop':'n',i?'d'+Math.min(i,4):''])),c:`マイナスが <b>${ng}個</b> → ${ng%2?'奇数なので答えは <b>−</b>':'偶数なので答えは <b>＋</b>'}`},
  {s:vX(fs.map(v=>String(Math.abs(v))).join(' × ')+' = '+Math.abs(ans)),c:'次に、符号をはずした数どうしをかける'},
  {s:vX([[S(ans),'big']]),c:`符号と数を合わせて → <b>${S(ans)}</b>`}])}
// ---- 式の計算を順番に（ハイライトの部分を先に）----
function mFlow(steps){return vSteps(steps.map(([line,c])=>({s:vX(line),c})))}
// ---- 文字式のタイル ----
const termTxt=(c,v,first)=>{const a=Math.abs(c),body=v?(a===1?v:a+v):''+a;return first?(c<0?'−':'')+body:(c<0?'− ':'＋ ')+body};
function mTiles(a,b,c,d){const xs=[[a,'x'],[b,''],[c,'x'],[d,'']];
 return vSteps([{s:vChips(xs.map(([k,v],i)=>[termTxt(k,v,i===0),v?'x':'n'])),c:'青が <b>x の項</b>、黄が <b>数の項</b>'},
  {s:vChips([[termTxt(a,'x',true),'x'],[termTxt(c,'x'),'x','a-pop'],[termTxt(b,''),'n'],[termTxt(d,''),'n','a-pop']]),c:'同じ色どうしを集める（同類項）'},
  {s:vChips([[poly([[a+c,'x']]),'x','a-pop'],[termTxt(b+d,''),'n','a-pop d1']]),c:`x の項：${S(a)}＋${P(c)}＝${S(a+c)}、数：${S(b)}＋${P(d)}＝${S(b+d)}`},
  {s:vX([[lin(a+c,b+d),'big']]),c:`→ <b>${lin(a+c,b+d)}</b>`}])}
// ---- 分配法則：かっこの前の数を両方にかける矢印 ----
function mDist(k,p,r){const kt=(k<0?'−':'')+Math.abs(k),t1=poly([[p,'x']]),t2=(r<0?'− ':'＋ ')+Math.abs(r),W=340;
 const base=`${vT(50,74,kt,'text-anchor="middle" font-size="26" font-weight="900" fill="currentColor"')}${vT(92,74,'(','text-anchor="middle" font-size="30" fill="currentColor"')}${vT(150,74,t1,'text-anchor="middle" font-size="26" font-weight="900" fill="currentColor"')}${vT(235,74,t2,'text-anchor="middle" font-size="26" font-weight="900" fill="currentColor"')}${vT(290,74,')','text-anchor="middle" font-size="30" fill="currentColor"')}`;
 const arcs=`<path d="M50 50Q100 2 150 48" fill="none" stroke="#d9435a" stroke-width="3" pathLength="100" class="a-draw"/><path d="M50 50Q142 -12 235 48" fill="none" stroke="#2f9e5b" stroke-width="3" pathLength="100" class="a-draw d1"/>`;
 return vSteps([{s:vS(W,96,base,'式'),c:'かっこの前の数は、かっこの中の<b>全部の項</b>にかける'},
  {s:vS(W,96,base+arcs,'分配の矢印'),c:`${P(k)} を ${t1} にも、${t2.replace('＋ ','')} にもかける`},
  {s:vX([`${P(k)}×${t1} = `,[poly([[k*p,'x']]),'new']],[`${P(k)}×${P(r)} = `,[S(k*r),'new']]),c:k<0?'マイナスをかけると、符号がひっくり返る':'それぞれかけ算する'},
  {s:vX([[lin(k*p,k*r),'big']]),c:`→ <b>${lin(k*p,k*r)}</b>`}])}
// ---- 天びん：方程式の操作 ----
function mBal(steps){return vSteps(steps.map(([l,r,c])=>({s:vBalance(l,r),c})))}
// ---- 座標：比例・反比例・対称 ----
function mProp(a,p,q,r,ans){return vSteps([{s:vCoord({pts:[[p,q,pt(p,q)]]}),c:`わかっている点 ${pt(p,q)} を打つ`},
 {s:vCoord({pts:[[p,q,pt(p,q)]],line:a,anim:true}),c:`比例のグラフは<b>原点を通る直線</b>。a = ${S(q)} ÷ ${P(p)} = ${S(a)}`},
 {s:vCoord({pts:[[p,q],[r,ans,pt(r,ans)]],line:a,anim:true}),c:`x = ${S(r)} のところを見ると y = <b>${S(ans)}</b>`}])}
function mInv(a,p,q,r,ans){return vSteps([{s:vCoord({pts:[[p,q,pt(p,q)]]}),c:`わかっている点 ${pt(p,q)} を打つ`},
 {s:vCoord({pts:[[p,q,pt(p,q)]],rect:[p,q],anim:true}),c:`原点とこの点でできる長方形の面積 = x × y = <b>${S(a)}</b>（これが比例定数）`},
 {s:vCoord({pts:[[p,q]],inv:a,anim:true}),c:'反比例のグラフは、<b>どこでも長方形の面積が同じ</b>になる曲線（双曲線）'},
 {s:vCoord({pts:[[p,q],[r,ans,pt(r,ans)]],inv:a,rect:[r,ans],anim:true}),c:`x = ${S(r)} なら、面積が ${S(a)} になる y は <b>${S(ans)}</b>`}])}
function mQuad(x,y,ans){const n=x>0?(y>0?1:4):(y>0?2:3);return vSteps([{s:vCoord({pts:[[x,y,pt(x,y)]]}),c:`x 座標 ${S(x)} の${x>0?'右':'左'}、y 座標 ${S(y)} の${y>0?'上':'下'}に点を打つ`},
 {s:vCoord({pts:[[x,y,pt(x,y)]],quad:n,anim:true}),c:`${x>0?'右':'左'}${y>0?'上':'下'}は <b>${ans}</b>（右上が第1、反時計回りに 2・3・4）`}])}
function mSym(x,y,ax,nx,ny){return vSteps([{s:vCoord({pts:[[x,y,pt(x,y)]]}),c:`もとの点 ${pt(x,y)}`},
 {s:vCoord({pts:[[x,y,pt(x,y)],[nx,ny,pt(nx,ny)]],mirror:[x,y,nx,ny],anim:true}),c:`${ax}${ax==='原点'?'をはさんで反対側':'を折り目にして折り返す'} → ${ax==='x軸'?'y の符号だけ逆':ax==='y軸'?'x の符号だけ逆':'x も y も符号が逆'}`}])}
// ---- おうぎ形：円の何分のいくつか ----
const gcd2=(a,b)=>b?gcd2(b,a%b):a;
function mSector(r,a,kind,ans){const g=gcd2(a,360);return vSteps([{s:vSector(r,360),c:kind==='arc'?`円ぜんぶの周の長さは 2π × ${r} = ${2*r}π`:`円ぜんぶの面積は π × ${r}² = ${r*r}π`},
 {s:vSector(r,a),c:`中心角 ${a}° は、360° の <b>${a/g}/${360/g}</b>`},
 {s:vX([kind==='arc'?`${2*r}π × ${fr(a/g,360/g)}`:`${r*r}π × ${fr(a/g,360/g)}`],[[ans,'big']]),c:'円ぜんぶに、その割合をかける'}])}
// ---- 立体：円錐は円柱の 1/3 ----
function mCone(r,h,ans){const pour=`<path d="M60 40V140A60 16 0 0 0 180 140V40" fill="none" stroke="currentColor" stroke-width="2.2"/><ellipse cx="120" cy="40" rx="60" ry="16" fill="none" stroke="currentColor" stroke-width="2.2"/>
 <rect x="61" y="${140-33}" width="118" height="33" fill="#7fc8ff" opacity=".6" class="a-fade"/><rect x="61" y="${140-66}" width="118" height="33" fill="#7fc8ff" opacity=".6" class="a-fade d2"/><rect x="61" y="${140-99}" width="118" height="33" fill="#7fc8ff" opacity=".6" class="a-fade d4"/>
 <path d="M205 40l20 0l-10 26z" fill="#f2b632" stroke="currentColor" stroke-width="1.5"/>${vT(215,86,'3杯','text-anchor="middle" font-size="14" font-weight="900" fill="currentColor"')}`;
 return vSteps([{s:vSolid('cone',r+' cm',h+' cm'),c:'円錐の体積は、同じ底面・同じ高さの円柱と比べると…'},
  {s:vS(240,175,pour,'円錐で水を3杯'),c:'円錐の入れ物で水を入れると、<b>3杯</b>でちょうど円柱がいっぱいになる'},
  {s:vX(`${fr(1,3)} × π × ${r}² × ${h}`,[[ans,'big']]),c:'だから 体積 ＝ <b>1/3</b> × 底面積 × 高さ'}])}
// ---- データ：並べて真ん中 ----
function mMedian(v,med){const s=[...v].sort((a,b)=>a-b),n=s.length,mid=n%2?[3]:[3,4];
 return vSteps([{s:vChips(v.map(x=>[x,'k'])),c:'このままでは真ん中がわからない'},
  {s:vChips(s.map((x,i)=>[x,mid.includes(i)?'n a-pop':'k'])),c:`小さい順に並べる。${n}個なので真ん中は ${n%2?'4番目':'4番目と5番目'}`},
  {s:vDots(v,med,'中央値 '+fm(med)),c:`→ 中央値は <b>${fm(med)} 点</b>`}])}
function mMode(v,m){return vSteps([{s:vChips(v.map(x=>[x,x===m?'n':'k'])),c:`いちばん多く出てくる値をさがす`},{s:vDots(v,m,'最頻値 '+m),c:`${m} が3回 → 最頻値は <b>${m} 点</b>`}])}
function mRange(v){const s=[...v].sort((a,b)=>a-b),mx=s[s.length-1],mn=s[0];return vSteps([{s:vChips(s.map((x,i)=>[x,i===0||i===s.length-1?'m':'k'])),c:`いちばん大きい値 ${mx} と、いちばん小さい値 ${mn}`},{s:vX(`${mx} − ${mn} = `,[[mx-mn,'big']]),c:'範囲 ＝ 最大値 − 最小値'}])}
