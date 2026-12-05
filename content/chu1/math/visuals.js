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

// ===================== 図形（平面・空間）の図 =====================
const GH='var(--c2,#ff3b5c)',GB='#2b6bff',GF='var(--c,#ffd23f)';
const gt=(x,y,t,o='')=>vT(x,y,t,`font-size="13" font-weight="800" fill="currentColor" paint-order="stroke" stroke="var(--card,#fff)" stroke-width="4" stroke-linejoin="round" ${o}`);
const gl=(p,q,o='')=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" ${o}/>`;
// ---- 立方体 ABCD-EFGH（上 ABCD、下 EFGH）----
const CV={A:[50,90],B:[180,90],C:[230,45],D:[100,45],E:[50,215],F:[180,215],G:[230,170],H:[100,170]};
const CE=['AB','BC','CD','DA','EF','FG','GH','HE','AE','BF','CG','DH'];
const HIDDEN=new Set(['GH','HE','DH']);
function gCube(col={},o={}){let g=o.face?`<path d="M${o.face.split('').map(v=>CV[v].join(' ')).join('L')}Z" fill="${GF}" fill-opacity=".35"/>`:'';
 for(const e of CE){const c=col[e],p=CV[e[0]],q=CV[e[1]];g+=gl(p,q,`stroke="${c||'currentColor'}" stroke-width="${c?4:1.8}"${HIDDEN.has(e)&&!c?' stroke-dasharray="5 4"':HIDDEN.has(e)?' stroke-dasharray="7 4"':''}${c?' class="a-fade"':''}`)}
 for(const[v,[x,y]]of Object.entries(CV))g+=gt(x+(x<120?-12:10),y+(y<100?-6:16),v,'text-anchor="middle"');
 return vS(270,240,g,'立方体')}
// 辺 e1 と e2 の位置関係（立方体）
const cubeRel=(a,b)=>{if(a===b)return'same';const s=new Set([...a,...b]);if(s.size<4)return'cross';const d=e=>{const p=CV[e[0]],q=CV[e[1]];return[q[0]-p[0],q[1]-p[1]]};const[u,v]=[d(a),d(b)];if(Math.abs(u[0]*v[1]-u[1]*v[0])<1)return'para';
 // 同じ面にあるか：4頂点が立方体の6面のどれかにふくまれる
 const F=['ABCD','EFGH','ABFE','BCGF','CDHG','DAEH'];return F.some(f=>[...a,...b].every(x=>f.includes(x)))?'cross':'skew'};
// ---- 図形の移動（方眼の上の三角形）----
function gMove(kind,show=true){const W=320,H=200,u=20,T=[[2,6],[5,6],[2,3]],tr=([x,y])=>[x*u,y*u];
 const img=kind==='平行移動'?T.map(([x,y])=>[x+8,y+1]):kind==='回転移動'?T.map(([x,y])=>[2*8-x,2*5-y]).map(([x,y])=>[x+0,y]):T.map(([x,y])=>[2*8-x,y]);
 let g='';for(let i=0;i<=16;i++)g+=`<line x1="${i*u}" y1="0" x2="${i*u}" y2="${H}" stroke="currentColor" stroke-opacity=".1"/>`;for(let j=0;j<=10;j++)g+=`<line x1="0" y1="${j*u}" x2="${W}" y2="${j*u}" stroke="currentColor" stroke-opacity=".1"/>`;
 const poly=(P,fill,o='')=>`<path d="M${P.map(p=>tr(p).join(' ')).join('L')}Z" fill="${fill}" stroke="currentColor" stroke-width="1.8" ${o}/>`;
 g+=poly(T,GF)+gt(tr([2.6,5.4])[0],tr([2.6,5.4])[1],'ア')+poly(img,'#9fc3ff',show?'class="a-fade d2"':'')+gt(...tr([img.reduce((a,p)=>a+p[0],0)/3,img.reduce((a,p)=>a+p[1],0)/3]).map((v,i)=>v+(i?5:0)),'イ','text-anchor="middle"');
 if(show){if(kind==='平行移動')g+=`<path d="M${tr([2,6]).join(' ')}L${tr([10,7]).join(' ')}" stroke="${GH}" stroke-width="2.5" stroke-dasharray="6 4" pathLength="100" class="a-draw"/>`+gt(W/2,H-6,'同じ向き・同じ距離だけずらす','text-anchor="middle" fill="'+GH+'"');
  if(kind==='回転移動')g+=`<circle cx="${8*u}" cy="${5*u}" r="5" fill="${GH}"/><path d="M${tr([2,6]).join(' ')}L${8*u} ${5*u}L${tr([14,4]).join(' ')}" stroke="${GH}" stroke-width="2" stroke-dasharray="5 4" fill="none"/>`+gt(8*u,5*u-10,'回転の中心','text-anchor="middle" font-size="11" fill="'+GH+'"')+gt(W/2,H-6,'点のまわりに180°回す（点対称移動）','text-anchor="middle" fill="'+GH+'"');
  if(kind==='対称移動')g+=`<line x1="${8*u}" y1="0" x2="${8*u}" y2="${H}" stroke="${GH}" stroke-width="2.5" stroke-dasharray="6 4"/>`+gt(8*u+4,14,'対称の軸','font-size="11" fill="'+GH+'"')+gt(W/2,H-6,'直線を折り目にして折り返す','text-anchor="middle" fill="'+GH+'"')}
 return vS(W,H,g,'図形の移動')}
// ---- 作図（コマ送り）----
function gSakuzu(kind){const A=[70,150],B=[250,150],arc=(c,r,a1,a2,cls='')=>{const p=a=>[c[0]+r*Math.cos(a*Math.PI/180),c[1]+r*Math.sin(a*Math.PI/180)];const s=p(a1),e=p(a2);return`<path d="M${s[0]} ${s[1]}A${r} ${r} 0 0 1 ${e[0]} ${e[1]}" fill="none" stroke="${GB}" stroke-width="2" ${cls}/>`};
 const W=320,H=220,base=gl(A,B,'stroke="currentColor" stroke-width="2.5"')+`<circle cx="${A[0]}" cy="${A[1]}" r="4" fill="currentColor"/><circle cx="${B[0]}" cy="${B[1]}" r="4" fill="currentColor"/>`+gt(A[0]-12,A[1]+4,'A','text-anchor="end"')+gt(B[0]+12,B[1]+4,'B');
 if(kind==='垂直二等分線'){const r=120,m=(A[0]+B[0])/2,dy=Math.sqrt(r*r-90*90),P=[m,150-dy],Q=[m,150+dy];
  return vSteps([{s:vS(W,H+60,`<g transform="translate(0,30)">${base}${arc(A,r,-60,-20,'pathLength="100" class="a-draw"')}${arc(A,r,20,60,'pathLength="100" class="a-draw"')}</g>`,'作図1'),c:'① 点 A を中心に、AB の半分より大きい半径で円をかく'},
   {s:vS(W,H+60,`<g transform="translate(0,30)">${base}${arc(A,r,-60,-20)}${arc(A,r,20,60)}${arc(B,r,200,240,'pathLength="100" class="a-draw"')}${arc(B,r,120,160,'pathLength="100" class="a-draw"')}<circle cx="${P[0]}" cy="${P[1]}" r="4" fill="${GH}" class="a-pop d2"/><circle cx="${Q[0]}" cy="${Q[1]}" r="4" fill="${GH}" class="a-pop d2"/></g>`,'作図2'),c:'② 点 B を中心に、同じ半径で円をかく → 2つの交点'},
   {s:vS(W,H+60,`<g transform="translate(0,30)">${base}${arc(A,r,-60,-20)}${arc(A,r,20,60)}${arc(B,r,200,240)}${arc(B,r,120,160)}${gl([m,P[1]-20],[m,Q[1]+20],`stroke="${GH}" stroke-width="3" pathLength="100" class="a-draw"`)}${gt(m+8,P[1]-6,'垂直二等分線','fill="'+GH+'"')}<path d="M${m} 150h10v-10h-10" fill="none" stroke="currentColor"/></g>`,'作図3'),c:'③ 2つの交点を通る直線をひく → AB の <b>垂直二等分線</b>（線上の点は A・B から等しい距離）'}])}
 if(kind==='角の二等分線'){const O=[60,180],P1=[290,180],a=40,P2=[O[0]+240*Math.cos(-a*Math.PI/180),O[1]+240*Math.sin(-a*Math.PI/180)],r=90,q1=[O[0]+r,O[1]],q2=[O[0]+r*Math.cos(-a*Math.PI/180),O[1]+r*Math.sin(-a*Math.PI/180)],bis=[O[0]+260*Math.cos(-a/2*Math.PI/180),O[1]+260*Math.sin(-a/2*Math.PI/180)];
  const ang=gl(O,P1,'stroke="currentColor" stroke-width="2.5"')+gl(O,P2,'stroke="currentColor" stroke-width="2.5"')+gt(O[0]-10,O[1]+4,'O','text-anchor="end"');
  return vSteps([{s:vS(W,H,ang+arc(O,r,-a-5,5,'pathLength="100" class="a-draw"')+`<circle cx="${q1[0]}" cy="${q1[1]}" r="4" fill="${GH}"/><circle cx="${q2[0]}" cy="${q2[1]}" r="4" fill="${GH}"/>`,'作図1'),c:'① 頂点 O を中心に円をかき、2辺との交点をとる'},
   {s:vS(W,H,ang+arc(O,r,-a-5,5)+arc(q1,80,-150,-110,'pathLength="100" class="a-draw"')+arc(q2,80,-60,-20,'pathLength="100" class="a-draw"'),'作図2'),c:'② 2つの交点を中心に、同じ半径で円をかく'},
   {s:vS(W,H,ang+arc(O,r,-a-5,5)+arc(q1,80,-150,-110)+arc(q2,80,-60,-20)+gl(O,bis,`stroke="${GH}" stroke-width="3" pathLength="100" class="a-draw"`)+gt(bis[0]-6,bis[1]-6,'角の二等分線','text-anchor="end" fill="'+GH+'"'),'作図3'),c:'③ O と交点を通る半直線 → <b>角の二等分線</b>（線上の点は2辺から等しい距離）'}])}
 // 接線：円 O の周上の点 P で
 const O=[130,120],R=70,P=[O[0]+R,O[1]];return vSteps([{s:vS(W,H,`<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${O[0]}" cy="${O[1]}" r="4" fill="currentColor"/>${gt(O[0]-8,O[1]+4,'O','text-anchor="end"')}<circle cx="${P[0]}" cy="${P[1]}" r="4" fill="${GH}"/>${gt(P[0]+8,P[1]-6,'P')}`,'円と点P'),c:'円 O の周上の点 P で接する直線をかく'},
  {s:vS(W,H,`<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="none" stroke="currentColor" stroke-width="2"/>${gl(O,[P[0]+60,P[1]],`stroke="${GB}" stroke-width="2" pathLength="100" class="a-draw"`)}<circle cx="${P[0]}" cy="${P[1]}" r="4" fill="${GH}"/>${gt(O[0]-8,O[1]+4,'O','text-anchor="end"')}${gt(P[0]+8,P[1]-6,'P')}`,'半径OPを延長'),c:'① 半径 OP をひいて延長する'},
  {s:vS(W,H,`<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="none" stroke="currentColor" stroke-width="2"/>${gl(O,[P[0]+60,P[1]],`stroke="${GB}" stroke-width="2"`)}${gl([P[0],10],[P[0],210],`stroke="${GH}" stroke-width="3" pathLength="100" class="a-draw"`)}<path d="M${P[0]} ${P[1]}h-10v-10h10" fill="none" stroke="currentColor"/>${gt(P[0]+8,24,'接線','fill="'+GH+'"')}`,'接線'),c:'② P を通り OP に垂直な直線 → <b>接線</b>（接線 ⊥ 半径）'}])}
// ---- 投影図（立面図・平面図）----
const VIEWS={円柱:['rect','circle'],円錐:['tri','circleDot'],球:['circle','circle'],四角柱:['rect','square'],三角柱:['rect','tri'],正四角錐:['tri','squareX'],三角錐:['tri','triY']};
function gViews(n,show=true){const draw=(k,x,y)=>({rect:`<rect x="${x-40}" y="${y-45}" width="80" height="90" fill="${GF}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/>`,circle:`<circle cx="${x}" cy="${y}" r="42" fill="${GF}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/>`,circleDot:`<circle cx="${x}" cy="${y}" r="42" fill="${GF}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3" fill="currentColor"/>`,tri:`<path d="M${x} ${y-45}L${x+44} ${y+42}H${x-44}Z" fill="${GF}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/>`,square:`<rect x="${x-40}" y="${y-40}" width="80" height="80" fill="${GF}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/>`,squareX:`<rect x="${x-40}" y="${y-40}" width="80" height="80" fill="${GF}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/><path d="M${x-40} ${y-40}L${x+40} ${y+40}M${x+40} ${y-40}L${x-40} ${y+40}" stroke="currentColor"/>`,triY:`<path d="M${x} ${y-42}L${x+44} ${y+36}H${x-44}Z" fill="${GF}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/><path d="M${x} ${y-42}L${x} ${y+8}M${x-44} ${y+36}L${x} ${y+8}L${x+44} ${y+36}" stroke="currentColor"/>`}[k]);
 const[v1,v2]=VIEWS[n];return vS(320,250,`${gt(80,20,'立面図（正面から）','text-anchor="middle" font-size="11"')}${draw(v1,80,80)}<line x1="10" y1="140" x2="310" y2="140" stroke="currentColor" stroke-opacity=".4"/>${gt(80,158,'平面図（真上から）','text-anchor="middle" font-size="11"')}${draw(v2,80,206)}${show?gt(230,130,'→ '+n,'text-anchor="middle" font-size="17" fill="'+GH+'"'):gt(230,130,'？','text-anchor="middle" font-size="30" fill="'+GH+'"')}`,'投影図')}
// ---- 回転体 ----
function gRot(kind){const sh={長方形:`<rect x="160" y="40" width="60" height="120" fill="${GF}" fill-opacity=".7" stroke="currentColor" stroke-width="2"/>`,直角三角形:`<path d="M160 40L220 160H160Z" fill="${GF}" fill-opacity=".7" stroke="currentColor" stroke-width="2"/>`,半円:`<path d="M160 40A60 60 0 0 1 160 160Z" fill="${GF}" fill-opacity=".7" stroke="currentColor" stroke-width="2"/>`}[kind];
 const res={長方形:['円柱','cyl'],直角三角形:['円錐','cone'],半円:['球','sphere']}[kind],axis=`<line x1="160" y1="20" x2="160" y2="180" stroke="${GH}" stroke-width="2.5" stroke-dasharray="8 4"/>`+gt(166,18,'軸','fill="'+GH+'"');
 const ghost=`<g transform="translate(320 0) scale(-1 1)" opacity=".35" class="a-fade d1">${sh}</g>`,path=`<ellipse cx="160" cy="${kind==='直角三角形'?160:kind==='半円'?100:40}" rx="60" ry="12" fill="none" stroke="${GB}" stroke-width="2" stroke-dasharray="5 4" class="a-fade d2"/>`+(kind==='長方形'?`<ellipse cx="160" cy="160" rx="60" ry="12" fill="none" stroke="${GB}" stroke-width="2" stroke-dasharray="5 4" class="a-fade d2"/>`:'');
 return vSteps([{s:vS(320,200,sh+axis,kind),c:`${kind}を、直線（軸）のまわりに1回転させると…`},{s:vS(320,200,ghost+path+sh+axis,'回転'),c:'反対側にもうつって、通ったあと（青い線）が立体のふちになる'},{s:vSolid(res[1],'',''),c:`→ <b>${res[0]}</b> ができる`}])}
// ---- 円錐の展開図 ----
function gConeNet(r,l){const a=360*r/l,R=80,cx=110,cy=a>180?R+8:30,rad=d=>(d+90)*Math.PI/180,s=-a/2,e=a/2,p=d=>[cx+R*Math.cos(rad(d)),cy+R*Math.sin(rad(d))].map(v=>v.toFixed(1)),rb=R*r/l;
 const sec=`<path d="M${cx} ${cy}L${p(s).join(' ')}A${R} ${R} 0 ${a>180?1:0} 1 ${p(e).join(' ')}Z" fill="${GF}" fill-opacity=".6" stroke="currentColor" stroke-width="2"/>`,arcHL=`<path d="M${p(s).join(' ')}A${R} ${R} 0 ${a>180?1:0} 1 ${p(e).join(' ')}" fill="none" stroke="${GH}" stroke-width="4"/>`;
 const circ=`<circle cx="${cx}" cy="${cy+R+rb+1}" r="${rb}" fill="#9fc3ff" stroke="${GH}" stroke-width="3"/>`;
 return vSteps([{s:vSolid('cone',r+' cm',''),c:`底面の半径 ${r} cm、母線 ${l} cm の円錐を切り開くと…`},{s:vS(300,Math.max(220,cy+R+2*rb+10),sec+arcHL+circ+gt(cx+8,cy+R/2,'母線 '+l,'font-size="11"')+gt(cx+rb+8,cy+R+rb+6,'半径 '+r,'font-size="11"')+gt(205,40,'赤い線は','font-size="11" fill="'+GH+'"')+gt(205,56,'同じ長さ！','font-size="11" fill="'+GH+'"'),'円錐の展開図'),c:'おうぎ形の弧 ＝ 底面の円周'},{s:vS(300,Math.max(220,cy+R+2*rb+10),sec+arcHL+circ+`<path d="M${cx+18*Math.cos(rad(s))} ${cy+18*Math.sin(rad(s))}A18 18 0 ${a>180?1:0} 1 ${cx+18*Math.cos(rad(e))} ${cy+18*Math.sin(rad(e))}" fill="none" stroke="${GH}" stroke-width="2"/>`+gt(cx,cy+34,a+'°','text-anchor="middle" fill="'+GH+'"')+gt(205,40,'中心角＝','font-size="11"')+gt(205,58,`360°×${r}/${l}`,'font-size="11"'),'中心角'),c:`中心角 ＝ 360° × ${r}/${l} ＝ <b>${a}°</b>`}])}
// ---- 円の部分の名前 ----
function gCircleParts(hl=''){const O=[150,110],R=80,on=n=>hl===n;const P=a=>[O[0]+R*Math.cos(a*Math.PI/180),O[1]+R*Math.sin(a*Math.PI/180)];const[a1,a2]=[P(200),P(320)],t=P(70);
 return vS(320,220,`<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${O[0]}" cy="${O[1]}" r="3" fill="currentColor"/>${gt(O[0]-6,O[1]-6,'O','text-anchor="end"')}
 ${gl(a1,a2,`stroke="${on('弦')?GH:'currentColor'}" stroke-width="${on('弦')?4:2}"`)}${gt((a1[0]+a2[0])/2,(a1[1]+a2[1])/2+16,'弦','text-anchor="middle"'+(on('弦')?` fill="${GH}"`:''))}
 <path d="M${a1[0]} ${a1[1]}A${R} ${R} 0 0 1 ${a2[0]} ${a2[1]}" fill="none" stroke="${on('弧')?GH:GB}" stroke-width="${on('弧')?5:3}"/>${gt(O[0],O[1]-R-8,'弧','text-anchor="middle"'+(on('弧')?` fill="${GH}"`:` fill="${GB}"`))}
 ${gl(O,P(0),`stroke="${on('半径')?GH:'currentColor'}" stroke-width="${on('半径')?4:2}"`)}${gt(O[0]+R/2,O[1]-6,'半径','text-anchor="middle"'+(on('半径')?` fill="${GH}"`:''))}
${gl(O,t,'stroke="currentColor" stroke-dasharray="4 3"')}${gl([t[0]+90*Math.cos(-20*Math.PI/180),t[1]+90*Math.sin(-20*Math.PI/180)],[t[0]-90*Math.cos(-20*Math.PI/180),t[1]-90*Math.sin(-20*Math.PI/180)],`stroke="${on('接線')?GH:'currentColor'}" stroke-width="${on('接線')?4:2}"`)}${gt(t[0]+80,t[1]-24,'接線','font-size="12"'+(on('接線')?` fill="${GH}"`:''))}<circle cx="${t[0]}" cy="${t[1]}" r="3.5" fill="currentColor"/>${gt(t[0]-8,t[1]+16,'接点','text-anchor="end" font-size="11"')}`,'円の部分の名前')}
// ---- 正多面体 ----
function gPoly(hl=''){const P=[['正四面体','正三角形',4,6,4],['正六面体','正方形',6,12,8],['正八面体','正三角形',8,12,6],['正十二面体','正五角形',12,30,20],['正二十面体','正三角形',20,30,12]];return vSteps([{s:`<table class="ptab"><tr><th>立体</th><th>面の形</th><th>面</th><th>辺</th><th>頂点</th></tr>${P.map(r=>`<tr class="${r[0]===hl?'on':''}">${r.map((c,k)=>`<td class="${r[0]===hl&&k===0?'on':''}" style="font-size:12px">${c}</td>`).join('')}</tr>`).join('')}</table>`,c:'正多面体は <b>5種類</b> だけ'}])}
// ---- 見取図：直方体・三角柱 ----
function gBox(a,b,h,u='cm'){const s=Math.min(14,150/Math.max(a+b*.5,h)),A=a*s,B=b*s*.5,H=h*s,x0=40,y0=30+B,f=`fill="${GF}" fill-opacity=".55" stroke="currentColor" stroke-width="2"`;
 return vS(300,Math.max(160,y0+H+40),`<path d="M${x0} ${y0}h${A}v${H}h${-A}Z" ${f}/><path d="M${x0} ${y0}l${B} ${-B}h${A}l${-B} ${B}Z" ${f}/><path d="M${x0+A} ${y0}l${B} ${-B}v${H}l${-B} ${B}Z" ${f}/>${gt(x0+A/2,y0+H+18,a+' '+u,'text-anchor="middle"')}${gt(x0+A+B/2+8,y0+H-B/2+10,b+' '+u)}${gt(x0+A+B+8,y0-B+H/2,h+' '+u)}`,'直方体')}
function gTriPrism(a,b,h,u='cm'){const s=Math.min(14,140/Math.max(a,h)),A=a*s,Bh=b*s*.6,H=h*s,x0=40,y0=30+Bh,f=`fill="${GF}" fill-opacity=".55" stroke="currentColor" stroke-width="2"`;
 return vS(300,Math.max(170,y0+H+40),`<path d="M${x0} ${y0+H}h${A}l${-A*.3} ${-Bh}Z" ${f}/><path d="M${x0} ${y0+H}V${y0}l${A*.7} ${-Bh}V${y0+H-Bh}Z" fill="${GF}" fill-opacity=".3" stroke="currentColor" stroke-width="2"/><path d="M${x0} ${y0}h${A}l${-A*.3} ${-Bh}M${x0+A} ${y0}V${y0+H}" fill="none" stroke="currentColor" stroke-width="2"/><path d="M${x0+A*.7} ${y0+H-Bh}V${y0+H}" stroke="${GH}" stroke-dasharray="4 3"/>${gt(x0+A/2,y0+H+18,'底辺 '+a+' '+u,'text-anchor="middle"')}${gt(x0+A*.7+6,y0+H-Bh/2+4,b+' '+u,'font-size="11" fill="'+GH+'"')}${gt(x0-8,y0+H/2,h+' '+u,'text-anchor="end"')}`,'三角柱')}

// ---- 数直線に点を打つ（絶対値・大小）----
function mNL(pts,o={}){const lo=Math.min(-6,...pts.map(p=>p[0]))-1,hi=Math.max(6,...pts.map(p=>p[0]))+1,W=340,px=x=>18+(x-lo)/(hi-lo)*(W-36);let g=`<line x1="10" y1="60" x2="${W-10}" y2="60" stroke="currentColor" stroke-width="2"/>`;
 for(let x=Math.ceil(lo);x<=hi;x++)g+=`<line x1="${px(x)}" y1="${x%5?55:52}" x2="${px(x)}" y2="${x%5?65:68}" stroke="currentColor"/>`+(x%(hi-lo>16?5:1)===0?vT(px(x),84,x<0?'−'+(-x):x,`text-anchor="middle" font-size="11" fill="currentColor"${x===0?' font-weight="900"':''}`):'');
 if(o.abs!=null)g+=`<path d="M${px(-o.abs)} 60H${px(o.abs)}" stroke="var(--c,#ffd23f)" stroke-width="10" stroke-opacity=".6" class="a-fade"/>`;
 if(o.dist)for(const[x]of pts)g+=`<path d="M${px(0)} 44Q${(px(0)+px(x))/2} ${24} ${px(x)} 44" fill="none" stroke="${GB}" stroke-width="2" stroke-dasharray="4 3" class="a-draw" pathLength="100"/>`+gt((px(0)+px(x))/2,26,Math.abs(x),'text-anchor="middle" font-size="11" fill="'+GB+'"');
 pts.forEach(([x,l,on],i)=>{g+=`<circle cx="${px(x)}" cy="60" r="${on?8:6}" fill="${on?GH:'currentColor'}" class="a-pop" style="animation-delay:${i*.15}s"/>`+(l?gt(px(x),104,l,'text-anchor="middle" font-size="12"'+(on?` fill="${GH}"`:'')):'')});
 return vS(W,112,g+(o.cap?gt(W/2,16,o.cap,'text-anchor="middle" font-size="11"'):''),'数直線')}
// ---- 素因数分解（すだれ算）----
function mLadder(n){const steps=[];let m=n;for(const p of[2,3,5,7,11,13])while(m%p===0){steps.push([p,m]);m/=p}
 let g='';steps.forEach(([p,v],i)=>{const y=24+i*30;g+=`<g class="a-up" style="animation-delay:${i*.35}s">${gt(40,y+6,p,'text-anchor="end" font-size="16" fill="'+GH+'"')}<path d="M48 ${y-12}V${y+12}H${110}" fill="none" stroke="currentColor" stroke-width="1.6"/>${gt(80,y+6,v,'text-anchor="middle" font-size="16"')}</g>`});g+=gt(80,24+steps.length*30+6,m,'text-anchor="middle" font-size="16" class="a-up" style="animation-delay:'+steps.length*.35+'s"');
 const cnt={};steps.forEach(([p])=>cnt[p]=(cnt[p]||0)+1);const ans=Object.entries(cnt).map(([p,e])=>e>1?`${p}<tspan dy="-7" font-size="11">${e}</tspan><tspan dy="7"> </tspan>`:p).join(' × ');
 return vS(300,Math.max(120,40+steps.length*30),g+`<text x="140" y="${30+steps.length*15}" font-size="17" font-weight="900" fill="${GH}" class="a-fade d4">${n} ＝ ${ans}</text>`+gt(140,14,'小さい素数から順にわる','font-size="11"'),'すだれ算')}
// ---- ヒストグラムと度数分布表 ----
function mHist(cls,freq,o={}){const W=330,H=200,x0=40,y0=160,mx=Math.max(...freq),bw=(W-x0-20)/freq.length,py=v=>y0-v/mx*120;let g=`<line x1="${x0}" y1="${y0}" x2="${W-10}" y2="${y0}" stroke="currentColor" stroke-width="1.6"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="24" stroke="currentColor" stroke-width="1.6"/>`;
 for(let v=0;v<=mx;v+=mx>10?2:1)g+=vT(x0-4,py(v)+4,v,'text-anchor="end" font-size="9" fill="currentColor"');
 freq.forEach((f,i)=>{const on=o.hl===i||(o.cum!=null&&i<=o.cum);g+=`<rect x="${x0+i*bw}" y="${py(f)}" width="${bw}" height="${y0-py(f)}" fill="${on?GH:'#9fc3ff'}" fill-opacity="${on?.75:.9}" stroke="currentColor" class="a-up" style="animation-delay:${i*.1}s"/>`+vT(x0+i*bw+bw/2,py(f)-4,f,'text-anchor="middle" font-size="11" font-weight="800" fill="currentColor"')+vT(x0+i*bw,y0+14,cls[i],'text-anchor="middle" font-size="9" fill="currentColor"')});
 g+=vT(x0+freq.length*bw,y0+14,cls[freq.length],'text-anchor="middle" font-size="9" fill="currentColor"')+vT(W-10,y0+28,o.unit||'',`text-anchor="end" font-size="10" fill="currentColor"`)+vT(x0+4,18,'（人）','font-size="10" fill="currentColor"');
 return vS(W,H,g+(o.cap?gt(W/2,H-4,o.cap,'text-anchor="middle" font-size="11" fill="'+GH+'"'):''),'ヒストグラム')}
