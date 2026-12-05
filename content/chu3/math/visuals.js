// 中3数学の図解（chu1・chu2 の図解を include して使う）
// 面積図：(x + a)(x + b) を4つの長方形に
function t3Area(a,b,{v='x',hl=''}={}){const X=90,u=Math.min(14,70/Math.max(Math.abs(a),Math.abs(b),1)),A=Math.abs(a)*u,B=Math.abs(b)*u,x0=40,y0=30;
 const r=(x,y,w,h,col,t,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" fill-opacity="${hl.includes(k)?.85:.45}" stroke="currentColor" stroke-width="1.8"${hl.includes(k)?' class="a-pop"':''}/>`+(t&&w>14&&h>14?zt(x+w/2,y+h/2+5,t,'text-anchor="middle" font-size="13"'):'');
 const sa=a<0?'−':'',sb=b<0?'−':'';let g=r(x0,y0,X,X,ZF,v+'²','xx')+r(x0+X,y0,A,X,'#9fc3ff',(a<0?'−':'')+Math.abs(a)+v,'ax')+r(x0,y0+X,X,B,'#9fc3ff',(b<0?'−':'')+Math.abs(b)+v,'bx')+r(x0+X,y0+X,A,B,ZH,S(a*b),'ab');
 g+=zt(x0+X/2,y0-8,v,'text-anchor="middle"')+zt(x0+X+A/2,y0-8,sa+Math.abs(a),'text-anchor="middle"')+zt(x0-10,y0+X/2+5,v,'text-anchor="middle"')+zt(x0-14,y0+X+B/2+5,sb+Math.abs(b),'text-anchor="middle"');
 return vS(x0+X+A+40,y0+X+B+20,g,'面積図')}
// 正方形の面積と辺：面積 n → 1辺 √n
function t3Sq(n,lab=true){const s=Math.min(130,Math.sqrt(n)*22),x=150-s/2,y=20;return vS(300,s+60,`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${ZF}" fill-opacity=".5" stroke="currentColor" stroke-width="2.4" class="a-pop"/>`+zt(150,y+s/2+5,`面積 ${n}`,'text-anchor="middle"')+(lab?zt(150,y+s+22,`1辺 ＝ √${n}`,`text-anchor="middle" fill="${ZH}"`):''),'正方形')}
// 数直線上の √
function t3Line(marks,lo=0,hi=5){const W=320,X=v=>20+(v-lo)/(hi-lo)*(W-40);let g=zl([16,60],[W-12,60],'stroke="currentColor" stroke-width="2"');for(let i=lo;i<=hi;i++)g+=zl([X(i),54],[X(i),66],'stroke="currentColor" stroke-width="2"')+vT(X(i),84,i,'font-size="12" text-anchor="middle" fill="currentColor"');
 marks.forEach(([v,t,on],i)=>{g+=`<circle cx="${X(v)}" cy="60" r="6" fill="${on?ZH:ZB}" class="a-pop" style="animation-delay:${i*.2}s"/>`+zt(X(v),i%2?104:40,t,`text-anchor="middle" font-size="12"${on?` fill="${ZH}"`:''}`)});return vS(W,112,g,'数直線')}
// 放物線 y = ax² と直線
function t3Parab({a=1,lines=[],pts=[],lim=6,ylim=null,range=null,tri=null,shade=null}={}){const W=300,yl=ylim||lim,ux=(W/2-16)/lim,uy=(W/2-16)/yl,c=W/2,X=x=>c+x*ux,Y=y=>c-y*uy;let g='';
 for(let v=-lim;v<=lim;v++)if(v)g+=`<line x1="${X(v)}" y1="${Y(-yl)}" x2="${X(v)}" y2="${Y(yl)}" stroke="currentColor" stroke-opacity=".1"/>`;
 g+=`<line x1="${X(-lim)}" y1="${c}" x2="${X(lim)}" y2="${c}" stroke="currentColor" stroke-width="1.6"/><line x1="${c}" y1="${Y(-yl)}" x2="${c}" y2="${Y(yl)}" stroke="currentColor" stroke-width="1.6"/>`+vT(X(lim)-2,c-6,'x','font-size="13" text-anchor="end" font-style="italic" fill="currentColor"')+vT(c+6,Y(yl)+10,'y','font-size="13" font-style="italic" fill="currentColor"')+vT(c-4,c+13,'O','font-size="11" text-anchor="end" fill="currentColor"');
 const step=lim>6?2:1;for(let v=-lim+step;v<lim;v+=step)if(v)g+=vT(X(v),c+13,S(v),'font-size="9" text-anchor="middle" fill="currentColor" fill-opacity=".7"');const ys=yl>12?Math.ceil(yl/6/2)*2:yl>6?2:1;for(let v=ys;v<yl;v+=ys)g+=vT(c-4,Y(v)+3,v,'font-size="9" text-anchor="end" fill="currentColor" fill-opacity=".7"')+vT(c-4,Y(-v)+3,S(-v),'font-size="9" text-anchor="end" fill="currentColor" fill-opacity=".7"');
 if(shade)g+=`<path d="M${shade.map(p=>X(p[0])+' '+Y(p[1])).join('L')}Z" fill="${ZF}" fill-opacity=".55" stroke="${ZB}" stroke-width="1.5" class="a-fade"/>`;
 let d='';for(let i=0;i<=120;i++){const x=-lim+i*2*lim/120,y=a*x*x;if(Math.abs(y)>yl*1.05){d+='';continue}d+=(d?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1)}g+=`<path d="${d}" fill="none" stroke="${ZH}" stroke-width="3" pathLength="100" class="a-draw"/>`;
 if(range){const[x1,x2]=range;let d2='';for(let i=0;i<=40;i++){const x=x1+(x2-x1)*i/40;d2+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(a*x*x).toFixed(1)}g+=`<path d="${d2}" fill="none" stroke="${ZB}" stroke-width="7" stroke-opacity=".6" class="a-fade d2"/>`}
 lines.forEach(([m,k])=>{const xa=-lim,xb=lim;g+=`<line x1="${X(xa)}" y1="${Y(m*xa+k)}" x2="${X(xb)}" y2="${Y(m*xb+k)}" stroke="${ZB}" stroke-width="2.5" pathLength="100" class="a-draw d2"/>`});
 if(tri){const[x1,x2]=tri,y1=a*x1*x1,y2=a*x2*x2;g+=`<path d="M${X(x1)} ${Y(y1)}H${X(x2)}V${Y(y2)}" fill="none" stroke="${ZB}" stroke-width="2.4" stroke-dasharray="5 4" class="a-fade d2"/>`+zt((X(x1)+X(x2))/2,Y(y1)+14,'→'+(x2-x1),`text-anchor="middle" font-size="12" fill="${ZB}"`)+zt(X(x2)+4,(Y(y1)+Y(y2))/2,(y2-y1>0?'↑':'↓')+fm(Math.abs(y2-y1)),`font-size="12" fill="${ZB}"`)}
 for(const[x,y,t]of pts)g+=`<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="${ZH}" stroke="#fff" stroke-width="1.5" class="a-pop d2"/>`+(t?zt(X(x)+(x>=0?7:-7),Y(y)-7,t,`font-size="12" text-anchor="${x>=0?'start':'end'}"`):'');
 return vS(W,W,g,'放物線')}
// 相似な2つの三角形（左が小、右が大）
function t3Sim(k,{a=3,b=4,c=5,ask=null,show=false}={}){const u=Math.min(14,105/(Math.max(a,b)*Math.max(k,1))),Y0=Math.max(a,a*k)*u+30;
 const tri=(x0,f,col)=>[[x0,Y0],[x0+b*u*f,Y0],[x0,Y0-a*u*f]];const L=tri(20,1),R=tri(20+b*u+40,k);
 const path=(P,col)=>`<path d="M${P.map(p=>p.join(' ')).join('L')}Z" fill="${col}" fill-opacity=".35" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>`;
 const labs=(P,vals,isR)=>{const[A,B,C]=P;const v=(key,val)=>isR&&ask===key?(show?val:'x'):val,col=key=>isR&&ask===key?` fill="${ZH}"`:'';
  return zt((A[0]+B[0])/2,A[1]+16,v('b',vals.b),`text-anchor="middle" font-size="12"${col('b')}`)+zt(A[0]-6,(A[1]+C[1])/2+4,v('a',vals.a),`text-anchor="end" font-size="12"${col('a')}`)+zt((B[0]+C[0])/2+6,(B[1]+C[1])/2-4,v('c',vals.c),`font-size="12"${col('c')}`)};
 let g=path(L,ZF)+path(R,'#9fc3ff')+labs(L,{a,b,c},false)+labs(R,{a:fm(a*k),b:fm(b*k),c:fm(c*k)},true);
 g+=zt(20+b*u/2,Y0+34,'小','text-anchor="middle" font-size="12" fill-opacity=".7"')+zt(R[0][0]+b*u*k/2,Y0+34,'大','text-anchor="middle" font-size="12" fill-opacity=".7"');
 return vS(Math.max(300,R[1][0]+40),Y0+44,g,'相似な三角形')}
// DE ∥ BC（三角形の中の平行線）
function t3Para({ad,db,ae,ec,de,bc,ask,show=false,mid=false}){const A=[150,20],B=[40,200],C=[270,200],t=ad/(ad+db),D=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],E=[A[0]+(C[0]-A[0])*t,A[1]+(C[1]-A[1])*t];
 let g=`<path d="M${A}L${B}L${C}Z" fill="${ZF}" fill-opacity=".25" stroke="currentColor" stroke-width="2.2"/>`+zl(D,E,`stroke="${ZB}" stroke-width="2.6"`)+zN(A,'A',0,-6)+zN(B,'B',-10,14)+zN(C,'C',10,14)+zN(D,'D',-12,4)+zN(E,'E',12,4);
 const L=(p,q,t,k,dx=0,dy=0)=>{const m=[(p[0]+q[0])/2+dx,(p[1]+q[1])/2+dy];const on=ask===k;return t==null?'':zt(m[0],m[1],on&&!show?'x':t,`text-anchor="middle" font-size="12"${on?` fill="${ZH}"`:''}`)};
 g+=L(A,D,ad,'ad',-14,0)+L(D,B,db,'db',-14,0)+L(A,E,ae,'ae',14,0)+L(E,C,ec,'ec',14,0)+L(D,E,de,'de',0,-6)+L(B,C,bc,'bc',0,16);
 if(mid)g+=[[A,D],[D,B],[A,E],[E,C]].map(([p,q],i)=>{const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],d=zDir(p,q)+90,u=zp(m,6,d),v=zp(m,-6,d);return zl(u,v,`stroke="${ZH}" stroke-width="2.4"`)}).join('');
 g+=zt(240,40,'DE ∥ BC','font-size="12" fill="'+ZB+'"');return vS(300,220,g,'平行線と線分の比')}
// 円周角：kind 'center'（中心角→円周角）'insc'（円周角→中心角）'diam'（直径）'same'（同じ弧の円周角）
function t3Circ(ang,{kind='center',show=false}={}){const O=[150,110],r=80;let g=`<circle cx="150" cy="110" r="${r}" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="150" cy="110" r="3" fill="currentColor"/>`+zN(O,'O',0,16);
 const A=kind==='diam'?zp(O,r,180):zp(O,r,270-ang/2),B=kind==='diam'?zp(O,r,0):zp(O,r,270+ang/2),P=zp(O,r,kind==='diam'?55:115),Q=zp(O,r,50);
 const at=(V,lab,col,rad)=>{const d1=zDir(V,A),d2=zDir(V,B);return zAng(V,Math.min(d1,d2),Math.max(d1,d2),lab,col,rad)};
 g+=zl(P,A)+zl(P,B)+zN(A,'A',kind==='diam'?-12:-10,14)+zN(B,'B',kind==='diam'?12:10,14)+zN(P,'P',-4,-8);
 if(kind==='diam')return vS(300,220,g+zl(A,B,`stroke="${ZB}" stroke-width="2"`)+at(P,show?'90°':'x',ZH,18),'円周角');
 const ins=fm(ang/2);
 if(kind==='same'){g+=zl(Q,A,'stroke="#14a37f" stroke-width="2"')+zl(Q,B,'stroke="#14a37f" stroke-width="2"')+zN(Q,'Q',8,-6)+at(P,ins+'°',ZB,24)+at(Q,show?ins+'°':'x',ZH,24);return vS(300,220,g,'円周角')}
 g+=zl(O,A,`stroke="${ZB}" stroke-width="2"`)+zl(O,B,`stroke="${ZB}" stroke-width="2"`);const oa=zDir(O,A),ob=zDir(O,B);
 g+=kind==='center'?zAng(O,oa,ob,ang+'°',ZB,20)+at(P,show?ins+'°':'x',ZH,26):zAng(O,oa,ob,show?ang+'°':'x',ZH,20)+at(P,ins+'°',ZB,26);
 return vS(300,220,g,'円周角')}
// 直角三角形（三平方）：a, b が直角をはさむ辺、c が斜辺
function t3Right(a,b,c,{ask='c',show=false,ratio=null,la=null,lb=null}={}){const s=Math.min(150/Math.max(a,b),18),B=[40,180],C=[40+b*s,180],A=[40,180-a*s];
 let g=`<path d="M${A}L${B}L${C}Z" fill="${ZF}" fill-opacity=".3" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M40 168h12v12" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
 const t=(v,k)=>ask===k?(show?v:'x'):v,LA=la??a,LB=lb??b;g+=zt(40+b*s/2,198,t(LB,'b'),`text-anchor="middle"${ask==='b'?` fill="${ZH}"`:''}`)+zt(28,180-a*s/2+5,t(LA,'a'),`text-anchor="end"${ask==='a'?` fill="${ZH}"`:''}`)+zt(40+b*s/2+12,180-a*s/2-6,t(c,'c'),`${ask==='c'?`fill="${ZH}"`:''}`);
 if(ratio)g+=zt(250,40,ratio,'text-anchor="end" font-size="13" fill="'+ZB+'"');
 return vS(Math.max(260,80+b*s),210,g,'直角三角形')}
// a² + b² = c² の正方形
function t3Pyth(a,b){const s=Math.min(10,90/(a+b)),B=[120,150],C=[120+b*s,150],A=[120,150-a*s];const sq=(p,q,col)=>{const dx=q[0]-p[0],dy=q[1]-p[1];return`<path d="M${p}L${q}L${q[0]+dy} ${q[1]-dx}L${p[0]+dy} ${p[1]-dx}Z" fill="${col}" fill-opacity=".45" stroke="currentColor" stroke-width="1.6"/>`};
 let g=sq(C,B,'#9fc3ff')+sq(B,A,'#9be0bf')+sq(A,C,ZF)+`<path d="M${A}L${B}L${C}Z" fill="#fff" stroke="currentColor" stroke-width="2"/>`;
 g+=zt(120+b*s/2,150+b*s/2+5,`${b}²`,'text-anchor="middle" font-size="12"')+zt(120-a*s/2,150-a*s/2+5,`${a}²`,'text-anchor="middle" font-size="12"');
 return vS(300,150+b*s+20,g,'三平方の定理')}
// 直方体の対角線
function t3Box(a,b,c,show=false){const s=Math.min(9,120/Math.max(a,b,c)),A=a*s,C=c*s,Bd=b*s*.5,x0=50,y0=40+Bd;const P0=[x0,y0+C],P1=[x0+A+Bd,y0-Bd];
 let g=`<path d="M${x0} ${y0}h${A}v${C}h${-A}Z M${x0} ${y0}l${Bd} ${-Bd}h${A}l${-Bd} ${Bd} M${x0+A} ${y0}l${Bd} ${-Bd}v${C}l${-Bd} ${Bd}" fill="${ZF}" fill-opacity=".25" stroke="currentColor" stroke-width="2"/>`;
 g+=`<path d="M${x0} ${y0+C}l${Bd} ${-Bd}h${A}M${x0+Bd} ${y0+C-Bd}V${y0-Bd}" fill="none" stroke="currentColor" stroke-dasharray="5 4"/>`;
 g+=zl(P0,P1,`stroke="${ZH}" stroke-width="3" pathLength="100" class="a-draw"`)+zt(x0+A/2,y0+C+18,a+'','text-anchor="middle"')+zt(x0+A+Bd/2+8,y0+C-Bd/2+12,b+'')+zt(x0-8,y0+C/2+5,c+'','text-anchor="end"');
 if(show)g+=zt((P0[0]+P1[0])/2+10,(P0[1]+P1[1])/2,'√(a²＋b²＋c²)',`font-size="12" fill="${ZH}"`);return vS(300,y0+C+30,g,'直方体の対角線')}
// 相似比と面積比（正方形を並べる）
function t3Ratio(m,n){const u=Math.min(18,110/Math.max(m,n));let g='';const grid=(x0,k,col)=>{let s='';for(let i=0;i<k;i++)for(let j=0;j<k;j++)s+=`<rect x="${x0+i*u}" y="${150-(j+1)*u}" width="${u}" height="${u}" fill="${col}" fill-opacity=".45" stroke="currentColor" stroke-width=".8"/>`;return s};
 g+=grid(20,m,ZF)+grid(40+m*u,n,'#9fc3ff')+zt(20+m*u/2,168,`辺 ${m}`,'text-anchor="middle" font-size="12"')+zt(40+m*u+n*u/2,168,`辺 ${n}`,'text-anchor="middle" font-size="12"')+zt(20+m*u/2,150-m*u-6,`面積 ${m*m}`,'text-anchor="middle" font-size="12"')+zt(40+m*u+n*u/2,150-n*u-6,`面積 ${n*n}`,'text-anchor="middle" font-size="12"');
 return vS(Math.max(260,60+(m+n)*u),176,g,'相似比と面積比')}
