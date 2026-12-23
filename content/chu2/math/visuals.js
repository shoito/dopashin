// 中2数学の図解（中1の図解 chu1/math/visuals.js を include して使う）
const S=n=>n<0?'−'+(-n):''+n,P=n=>n<0?'('+S(n)+')':''+n,pt=(x,y)=>`(${S(x)}, ${S(y)})`;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};const lcm=(a,b)=>a/gcd(a,b)*b;
const FR=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;return d===1?S(n):(n<0?'−':'')+`<span class="fr"><span>${Math.abs(n)}</span><span>${d}</span></span>`};
const zt=(x,y,t,o='')=>vT(x,y,t,`font-size="14" font-weight="800" fill="currentColor" paint-order="stroke" stroke="var(--card,#fff)" stroke-width="4" stroke-linejoin="round" ${o}`);
const ZH='var(--c2,#ff3b5c)',ZB='#2b6bff',ZF='var(--c,#ffd23f)';
const zr=d=>d*Math.PI/180;
// 画面座標で、点 c から角度 deg（数学の向き：反時計回り、y は上）に r 進んだ点
const zp=(c,r,deg)=>[c[0]+r*Math.cos(zr(deg)),c[1]-r*Math.sin(zr(deg))];
const zl=(p,q,o='stroke="currentColor" stroke-width="2.4"')=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" ${o}/>`;
// 角のしるし：中心 c、角 a1→a2（反時計回り）
function zArc(c,a1,a2,col=ZH,r=24,cls=''){const p=zp(c,r,a1),q=zp(c,r,a2),big=((a2-a1+360)%360)>180?1:0;return`<path d="M${c[0].toFixed(1)} ${c[1].toFixed(1)}L${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${big} 0 ${q[0].toFixed(1)} ${q[1].toFixed(1)}Z" fill="${col}" fill-opacity=".28" stroke="${col}" stroke-width="2" ${cls}/>`}
function zAng(c,a1,a2,t,col=ZH,r=24,cls=''){const m=a1+((a2-a1+360)%360)/2,q=zp(c,r+15,m);return zArc(c,a1,a2,col,r,cls)+zt(q[0],q[1]+5,t,`text-anchor="middle" fill="${col}" ${cls}`)}
const zDeg=a=>(Math.atan2(-a[1],a[0])*180/Math.PI+360)%360;
const zDir=(p,q)=>zDeg([q[0]-p[0],q[1]-p[1]]);
// 点のラベル
const zN=(p,t,dx=0,dy=0)=>zt(p[0]+dx,p[1]+dy,t,'text-anchor="middle" font-size="13"');
// 図を枠に収める：点を集めて viewBox を決める
function zFit(pts,body,label,pad=30){const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const x0=Math.min(...xs)-pad,y0=Math.min(...ys)-pad,w=Math.max(...xs)-x0+pad,h=Math.max(...ys)-y0+pad;return`<svg class="viz" viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}" role="img" aria-label="${label||'図'}">${body}</svg>`}

// ---- 座標平面と一次関数のグラフ ----
// lines: [[a, b, 色, ラベル]]（a, b は数。分数の傾きもOK）、pts: [[x, y, ラベル]]、tri: [x1, x2, a, b]（変化の割合の三角形）
function zGraph({lines=[],pts=[],tri=null,lim=6,anim=true,hlB=false}={}){const W=300,c=W/2,u=(c-16)/lim,X=x=>c+x*u,Y=y=>c-y*u;let g='';
 for(let v=-lim;v<=lim;v++){if(!v)continue;g+=`<line x1="${X(v)}" y1="${Y(-lim)}" x2="${X(v)}" y2="${Y(lim)}" stroke="currentColor" stroke-opacity=".12"/><line x1="${X(-lim)}" y1="${Y(v)}" x2="${X(lim)}" y2="${Y(v)}" stroke="currentColor" stroke-opacity=".12"/>`}
 g+=`<line x1="${X(-lim)}" y1="${c}" x2="${X(lim)}" y2="${c}" stroke="currentColor" stroke-width="1.6"/><line x1="${c}" y1="${Y(-lim)}" x2="${c}" y2="${Y(lim)}" stroke="currentColor" stroke-width="1.6"/>`;
 for(let v=-lim+1;v<lim;v++)if(v&&(lim<=6||v%2===0))g+=vT(X(v),c+13,S(v),'font-size="9" text-anchor="middle" fill="currentColor" fill-opacity=".7"')+vT(c-4,Y(v)+3,S(v),'font-size="9" text-anchor="end" fill="currentColor" fill-opacity=".7"');
 g+=vT(X(lim)-2,c-6,'x','font-size="13" text-anchor="end" font-style="italic" fill="currentColor"')+vT(c+6,Y(lim)+10,'y','font-size="13" font-style="italic" fill="currentColor"')+vT(c-4,c+13,'O','font-size="11" text-anchor="end" fill="currentColor"');
 const cols=[ZH,ZB,'#14a37f'];lines.forEach(([a,b,col,lab],i)=>{col=col||cols[i%3];let xa=-lim,xb=lim;const ya=a*xa+b,yb=a*xb+b;
  if(a){const lo=(-lim-b)/a,hi=(lim-b)/a;xa=Math.max(-lim,Math.min(lo,hi));xb=Math.min(lim,Math.max(lo,hi))}
  g+=`<line x1="${X(xa).toFixed(1)}" y1="${Y(a*xa+b).toFixed(1)}" x2="${X(xb).toFixed(1)}" y2="${Y(a*xb+b).toFixed(1)}" stroke="${col}" stroke-width="3"${anim?` pathLength="100" class="a-draw${i?' d'+Math.min(i*2,4):''}"`:''}/>`;
  if(lab){const lx=a>0?xb-.3:xa+.3,ly=a*lx+b;g+=zt(X(lx),Y(ly)+(a>0?16:-8),lab,`text-anchor="${a>0?'end':'start'}" font-size="12" fill="${col}"`)}
  if(hlB&&Math.abs(b)<=lim)g+=`<circle cx="${c}" cy="${Y(b)}" r="6" fill="none" stroke="${col}" stroke-width="3" class="a-blink"/>`});
 if(tri){const[x1,x2,a,b]=tri,y1=a*x1+b,y2=a*x2+b;g+=`<path d="M${X(x1)} ${Y(y1)}H${X(x2)}V${Y(y2)}" fill="none" stroke="${ZB}" stroke-width="2.5" stroke-dasharray="5 4" class="a-fade d2"/>`+zt((X(x1)+X(x2))/2,Y(y1)+(a>0?16:-6),`→${x2-x1}`,`text-anchor="middle" font-size="12" fill="${ZB}" class="a-fade d2"`)+zt(X(x2)+5,(Y(y1)+Y(y2))/2+4,`${y2-y1>0?'↑':'↓'}${fm(Math.abs(y2-y1))}`,`font-size="12" fill="${ZB}" class="a-fade d3"`)}
 for(const[x,y,lab]of pts){g+=`<circle cx="${X(x)}" cy="${Y(y)}" r="5.5" fill="${ZH}" stroke="#fff" stroke-width="1.5" class="a-pop d2"/>`;if(lab)g+=zt(X(x)+(x>=0?7:-7),Y(y)-8,lab,`text-anchor="${x>=0?'start':'end'}" font-size="12" class="a-fade d2"`)}
 return vS(W,W,g,'グラフ')}

// ---- 平行線と角 ----
// kind: 'doui'（同位角）'sakkaku'（錯角）'taicho'（対頂角）'hokaku'（180−a）'ore'（折れ線 a+b）
function zPara(kind,a,b,showX=true,reveal=false){const L1=60,L2=160,cx=165,dx=50/Math.tan(zr(a));let g='';
 const line=(y,t)=>zl([20,y],[310,y],'stroke="currentColor" stroke-width="2.4"')+zt(300,y-7,t,'text-anchor="end" font-style="italic"')+`<path d="M235 ${y-5}l7 5l-7 5" fill="none" stroke="currentColor" stroke-width="1.8"/>`;
 g+=line(L1,'ℓ')+line(L2,'m');
 if(kind==='ore'){g=line(30,'ℓ')+line(210,'m');const A=[60,30],B=[60,210],Qx=60+180/(Math.tan(zr(a))+Math.tan(zr(b))),Q=[Qx,30+(Qx-60)*Math.tan(zr(a))];
  g+=zl(A,Q)+zl(B,Q)+zAng(A,360-a,360,a+'°',ZB,26)+zAng(B,0,b,b+'°',ZB,26);
  const d1=zDir(Q,A),d2=zDir(Q,B);if(reveal){g+=zl([Q[0]-40,Q[1]],[Q[0]+90,Q[1]],`stroke="${ZH}" stroke-width="2" stroke-dasharray="6 4" class="a-fade"`)+zAng(Q,d1,180,a+'°',ZB,30,'class="a-fade d1"')+zAng(Q,180,d2,b+'°','#14a37f',34,'class="a-fade d2"')}
  else if(showX)g+=zAng(Q,d1,d2,'x',ZH,22);
  return zFit([[20,30],[310,210],Q],g,'平行線と折れ線')}
 const P1=[cx+dx,L1],P2=[cx-dx,L2],e1=zp(P1,70,a),e2=zp(P2,70,180+a);g+=zl(e2,e1,'stroke="currentColor" stroke-width="2.4"');
 g+=zN(P1,'A',-14,-8)+zN(P2,'B',14,18);
 const giv={doui:[P1,0,a],sakkaku:[P1,180,180+a],taicho:[P1,0,a],hokaku:[P1,0,a]}[kind];
 const xx={doui:[P2,0,a],sakkaku:[P2,0,a],taicho:[P1,180,180+a],hokaku:[P2,a,180]}[kind];
 g+=zAng(giv[0],giv[1],giv[2],a+'°',ZB,24);
 if(showX)g+=zAng(xx[0],xx[1],xx[2],'x',ZH,xx[2]-xx[1]>120?18:24,reveal?'class="a-pop d1"':'');
 if(reveal&&kind==='hokaku')g+=zAng(P2,0,a,a+'°','#14a37f',30,'class="a-fade"');
 return zFit([[20,L1-20],[310,L2+20],e1,e2],g,'平行線と角')}

// ---- 三角形の内角・外角 ----
// a: ∠A, b: ∠B。mode: 'in'（∠C）'ext'（C の外角）'ext2'（外角から内角）。show: 'x' を出す角
function zTri(a,b,mode,reveal=false){const c=180-a-b,B=[40,170],C=[200,170],AB=160*Math.sin(zr(c))/Math.sin(zr(a)),A=[B[0]+AB*Math.cos(zr(b)),B[1]-AB*Math.sin(zr(b))],D=[290,170];
 let g=`<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}Z" fill="${ZF}" fill-opacity=".25" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>`;
 const aA=[zDir(A,B),zDir(A,C)].sort((p,q)=>p-q);
 const angA=zAng(A,aA[0],aA[1],mode==='ext2'?'x':a+'°',mode==='ext2'?ZH:ZB,22),angB=zAng(B,0,b,b+'°',ZB,26);
 if(mode==='in')g+=angA+angB+zAng(C,180-c,180,'x',ZH,24);
 else{g+=zl(C,D,'stroke="currentColor" stroke-width="2.4" stroke-dasharray="7 4"');
  if(mode==='ext')g+=angA+angB+zAng(C,0,180-c,'x',ZH,26);else g+=angA+angB.replace(b+'°',b+'°')+zAng(C,0,180-c,(a+b)+'°','#14a37f',26);
  if(reveal){const E=zp(C,90,b);g+=zl(C,E,`stroke="${ZH}" stroke-width="2" stroke-dasharray="5 4" class="a-fade"`)+zAng(C,0,b,b+'°',ZB,40,'class="a-fade d1"')+zAng(C,b,180-c,a+'°',ZB,46,'class="a-fade d2"')}}
 g+=zN(A,'A',0,-10)+zN(B,'B',-12,16)+zN(C,'C',0,20);
 return zFit([A,B,C,D],g,'三角形')}

// ---- 多角形（1つの頂点から対角線を引いて三角形に分ける）----
function zPoly(n,{split=true,ext=false,lab=''}={}){const c=[150,130],r=90,V=[...Array(n)].map((_,i)=>zp(c,r,90+i*360/n));let g='';
 if(split)for(let i=1;i<n-1;i++)g+=`<path d="M${V[0][0]} ${V[0][1]}L${V[i][0]} ${V[i][1]}L${V[i+1][0]} ${V[i+1][1]}Z" fill="${i%2?ZF:'#9fc3ff'}" fill-opacity=".55" stroke="currentColor" stroke-width="1.2" class="a-pop" style="animation-delay:${i*.18}s"/>`;
 g+=`<path d="M${V.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}Z" fill="${split?'none':ZF}" fill-opacity=".25" stroke="currentColor" stroke-width="2.4"/>`;
 if(ext)V.forEach((p,i)=>{const q=V[(i+1)%n],d=zDir(p,q),e=zp(q,40,d);g+=zl(q,e,`stroke="${ZH}" stroke-width="2" class="a-fade" style="animation-delay:${i*.15}s"`)+zArc(q,d,zDir(q,V[(i+2)%n]),ZH,14)});
 if(lab)g+=zt(150,250,lab,'text-anchor="middle"');
 return vS(300,lab?262:240,g,n+'角形')}

// ---- くぼんだ四角形（ブーメラン）: x = a + b + c ----
function zBoom(a,b,cc,reveal=false){const A=[150,30],Bp=[40,200],Cp=[260,200];
 // A の角 a を左右対称でなく、B・C の角から D を決める
 const dB=zDir(Bp,A)-b,dC=zDir(Cp,A)+cc;const t=(()=>{const u=[Math.cos(zr(dB)),-Math.sin(zr(dB))],v=[Math.cos(zr(dC)),-Math.sin(zr(dC))];const det=u[0]*(-v[1])-u[1]*(-v[0]);const rx=Cp[0]-Bp[0],ry=Cp[1]-Bp[1];return(rx*(-v[1])-ry*(-v[0]))/det})();
 const D=[Bp[0]+t*Math.cos(zr(dB)),Bp[1]-t*Math.sin(zr(dB))];
 let g=`<path d="M${A[0]} ${A[1]}L${Bp[0]} ${Bp[1]}L${D[0].toFixed(1)} ${D[1].toFixed(1)}L${Cp[0]} ${Cp[1]}Z" fill="${ZF}" fill-opacity=".3" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>`;
 g+=zAng(A,zDir(A,Bp),zDir(A,Cp),a+'°',ZB,30)+zAng(Bp,dB,zDir(Bp,A),b+'°',ZB,30)+zAng(Cp,zDir(Cp,A),dC,cc+'°',ZB,30);
 const d1=zDir(D,Bp),d2=zDir(D,Cp);g+=zAng(D,Math.min(d1,d2),Math.max(d1,d2),'x',ZH,20);
 if(reveal){const E=zp(D,120,zDir(A,D));g+=zl(A,E,`stroke="${ZH}" stroke-width="2" stroke-dasharray="5 4" class="a-fade"`)}
 return zFit([A,Bp,Cp,D],g,'くぼんだ四角形')}

// ---- 二等辺三角形 ----
function zIso(top,{x='base',reveal=false}={}){const base=[[60,190],[240,190]],h=Math.min(150,90/Math.tan(zr(top/2))),A=[150,190-h],B=base[0],C=base[1],ba=(180-top)/2;
 let g=`<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}Z" fill="${ZF}" fill-opacity=".25" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>`;
 const tick=(p,q)=>{const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],d=zDir(p,q)+90,u=zp(m,7,d),v=zp(m,-7,d);return zl(u,v,`stroke="${ZH}" stroke-width="2.5"`)};
 g+=tick(A,B)+tick(A,C);
 const tA=zAng(A,zDir(A,B),zDir(A,C),x==='top'?'x':top+'°',x==='top'?ZH:ZB,24),tB=zAng(B,0,ba,x==='base'?'x':ba+'°',x==='base'?ZH:ZB,24),tC=zAng(C,180-ba,180,x==='base'&&!reveal?'':ba+'°',ZB,24);
 g+=(x==='top'?tA+tB+tC.replace('<text','<text'):x==='base'?tA+tB+(reveal?tC:zArc(C,180-ba,180,ZB,24)):'');
 if(x==='ext'){const D=[290,190];g+=zl(C,D,'stroke="currentColor" stroke-width="2.4" stroke-dasharray="7 4"')+tA+zArc(B,0,ba,ZB,24)+zArc(C,180-ba,180,ZB,24)+zAng(C,0,180-ba,'x',ZH,26)}
 g+=zN(A,'A',0,-10)+zN(B,'B',-12,16)+zN(C,'C',12,16);
 return zFit([A,B,C,[290,190]],g,'二等辺三角形')}

// ---- 平行四辺形 ABCD（A 左上、B 左下、C 右下、D 右上）----
function zPgram(b,{x='',side=null,diag=false,lab=null}={}){const B=[40,170],C=[210,170],A=zp(B,110,b),D=[A[0]+170,A[1]];
 let g=`<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}L${D[0]} ${D[1]}Z" fill="${ZF}" fill-opacity=".25" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>`;
 const arw=(p,q,n)=>{const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],d=zDir(p,q);let s='';for(let i=0;i<n;i++){const o=zp(m,i*7-(n-1)*3.5,d),u=zp(o,7,d+150),v=zp(o,7,d-150);s+=`<path d="M${u[0].toFixed(1)} ${u[1].toFixed(1)}L${o[0].toFixed(1)} ${o[1].toFixed(1)}L${v[0].toFixed(1)} ${v[1].toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1.8"/>`}return s};
 g+=arw(B,C,1)+arw(A,D,1)+arw(B,A,2)+arw(C,D,2);
 if(diag){const O=[(A[0]+C[0])/2,(A[1]+C[1])/2];g+=zl(A,C,`stroke="${ZB}" stroke-width="2"`)+zl(B,D,`stroke="${ZB}" stroke-width="2"`)+zN(O,'O',0,20)}
 const ang={A:zAng(A,zDir(A,B),0,'',ZB,22),B:zAng(B,0,b,'',ZB,22),C:zAng(C,b,180,'',ZB,22),D:zAng(D,180,180+b,'',ZB,22)};
 if(lab)for(const[k,t,col]of lab){const c=k==='A'?[A,zDir(A,B),360]:k==='B'?[B,0,b]:k==='C'?[C,b,180]:[D,180,180+b];g+=zAng(c[0],c[1],c[2],t,col||ZB,22)}
 if(side)for(const[p,q,t,col]of side){const P2={A,B,C,D}[p],Q2={A,B,C,D}[q],O=[(A[0]+C[0])/2,(A[1]+C[1])/2],PP=P2||O,QQ=Q2||O,m=[(PP[0]+QQ[0])/2,(PP[1]+QQ[1])/2],d=zDir(PP,QQ)+90,o=zp(m,14,d);g+=zt(o[0],o[1]+5,t,`text-anchor="middle" fill="${col||'currentColor'}"`)}
 g+=zN(A,'A',-8,-8)+zN(B,'B',-12,16)+zN(C,'C',8,18)+zN(D,'D',10,-6);
 return zFit([A,B,C,D],g,'平行四辺形')}

// ---- 2つのさいころの表 ----
function zDice(f,cap=''){const s=34,x0=40,y0=36;let g=zt(x0+3*s,18,'大',`text-anchor="middle" font-size="13" fill="${ZB}"`)+zt(14,y0+3*s+4,'小','text-anchor="middle" font-size="13" fill="#14a37f"');let k=0;
 for(let i=1;i<=6;i++){g+=zt(x0+(i-.5)*s,y0-6,i,'text-anchor="middle" font-size="12"')+zt(x0-10,y0+(i-.5)*s+5,i,'text-anchor="middle" font-size="12"');
  for(let j=1;j<=6;j++){const on=f(j,i);if(on)k++;g+=`<rect x="${x0+(j-1)*s}" y="${y0+(i-1)*s}" width="${s}" height="${s}" fill="${on?ZH:'none'}" fill-opacity="${on?.7:0}" stroke="currentColor" stroke-opacity=".5"${on?` class="a-pop" style="animation-delay:${k*.05}s"`:''}/>`+(on?zt(x0+(j-.5)*s,y0+(i-.5)*s+5,'●','text-anchor="middle" font-size="10" fill="#fff" stroke="none"'):'')}}
 return vS(x0+6*s+10,y0+6*s+(cap?26:8),g+(cap?zt(x0+3*s,y0+6*s+20,cap,'text-anchor="middle" font-size="13"'):''),'さいころの表')}

// ---- 樹形図（文字の並び）----
function zTree(levels,hl=()=>false){const W=320,cols=levels.length,leaves=levels.reduce((a,b)=>a*b.length,1),H=Math.max(120,leaves*22+20),dx=(W-40)/cols;let g='',row=0;
 const rec=(d,path,yTop,yBot,px,py)=>{const opts=levels[d],h=(yBot-yTop)/opts.length;opts.forEach((o,i)=>{const y=yTop+h*(i+.5),x=30+d*dx+dx*.6,p=[...path,o],leaf=d===cols-1,on=leaf&&hl(p);
  if(px!=null)g+=zl([px+8,py],[x-10,y],`stroke="currentColor" stroke-opacity=".5" stroke-width="1.4"`);
  g+=zt(x,y+5,o,`text-anchor="middle" font-size="13"${on?` fill="${ZH}"`:''}`)+(on?`<circle cx="${x}" cy="${y}" r="11" fill="${ZH}" fill-opacity=".2" class="a-pop" style="animation-delay:${(row++)*.06}s"/>`:'');
  if(!leaf)rec(d+1,p,yTop+h*i,yTop+h*(i+1),x,y)})};
 rec(0,[],10,H-10,null,null);return vS(W,H,g,'樹形図')}

// ---- 箱ひげ図 ----
const zQ=v=>{v=[...v].sort((a,b)=>a-b);const med=a=>a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2,n=v.length,lo=v.slice(0,Math.floor(n/2)),hi=v.slice(Math.ceil(n/2));return{min:v[0],q1:med(lo),q2:med(v),q3:med(hi),max:v[n-1],v}};
function zHako(data,{hl='',lo=null,hi=null,dots=true}={}){const q=zQ(data),a=lo??Math.max(0,Math.floor(q.min/5)*5-5),b=hi??Math.ceil(q.max/5)*5+5,W=320,x0=24,x1=W-16,X=v=>x0+(v-a)/(b-a)*(x1-x0),y=72,AX=142;
 let g=zl([x0,AX],[x1,AX],'stroke="currentColor" stroke-width="1.5"');const st=(b-a)>40?10:5;for(let v=a;v<=b;v+=st)g+=zl([X(v),AX-4],[X(v),AX+4],'stroke="currentColor"')+vT(X(v),AX+17,v,'font-size="10" text-anchor="middle" fill="currentColor"');
 g+=zl([X(q.min),y],[X(q.q1),y])+zl([X(q.q3),y],[X(q.max),y])+zl([X(q.min),y-12],[X(q.min),y+12])+zl([X(q.max),y-12],[X(q.max),y+12]);
 g+=`<rect x="${X(q.q1)}" y="${y-20}" width="${Math.max(1,X(q.q3)-X(q.q1))}" height="40" fill="${ZF}" fill-opacity=".5" stroke="currentColor" stroke-width="2.4" class="a-pop"/>`+zl([X(q.q2),y-20],[X(q.q2),y+20],'stroke="currentColor" stroke-width="3"');
 const pos={min:[q.min,y-18],max:[q.max,y-18],q2:[q.q2,y-26],q1:[q.q1,y+36],q3:[q.q3,y+36]},tag={min:'最小',q1:'Q1',q2:'Q2',q3:'Q3',max:'最大'};
 for(const k of Object.keys(tag)){const on=hl.split(' ').includes(k);g+=zt(X(pos[k][0]),pos[k][1],tag[k],`text-anchor="middle" font-size="11"${on?` fill="${ZH}" class="a-blink"`:' fill-opacity=".75"'}`)}
 if(hl.includes('iqr'))g+=`<path d="M${X(q.q1)} 16H${X(q.q3)}" stroke="${ZH}" stroke-width="3" class="a-draw" pathLength="100"/>`+zt((X(q.q1)+X(q.q3))/2,12,'四分位範囲 '+fm(q.q3-q.q1),'text-anchor="middle" font-size="11" fill="'+ZH+'"');
 if(hl.includes('range'))g+=`<path d="M${X(q.min)} 180H${X(q.max)}" stroke="${ZB}" stroke-width="3" class="a-draw" pathLength="100"/>`+zt((X(q.min)+X(q.max))/2,176,'範囲 '+(q.max-q.min),'text-anchor="middle" font-size="11" fill="'+ZB+'"');
 if(dots){const cnt={};for(const v of q.v){cnt[v]=(cnt[v]||0)+1;g+=`<circle cx="${X(v)}" cy="${AX-2-cnt[v]*6}" r="2.6" fill="${ZB}" fill-opacity=".7"/>`}}
 return vS(W,188,g,'箱ひげ図')}
// 並べたデータを半分に分けて Q1・Q2・Q3 を示す
function zQchips(data){const q=zQ(data),n=q.v.length,h=Math.floor(n/2);const cls=i=>n%2&&i===h?'r':i<h?'x':'g';
 return vChips(q.v.map((v,i)=>[v,cls(i)]),'')}

// ---- 合同な三角形（合同条件のしるし）----
function zCong(kind,ask){const T=(o,fl)=>{const A=[o+60,30],B=[o+10,130],C=[o+120,130];return fl?[[o+70,30],[o+120,130],[o+10,130]]:[A,B,C]};const tri=(P,col)=>`<path d="M${P.map(p=>p.join(' ')).join('L')}Z" fill="${col}" fill-opacity=".25" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>`;
 const tick=(p,q,n,col=ZH)=>{const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],d=zDir(p,q);let s='';for(let i=0;i<n;i++){const o=zp(m,(i-(n-1)/2)*6,d),u=zp(o,7,d+90),v=zp(o,7,d-90);s+=zl(u,v,`stroke="${col}" stroke-width="2.4"`)}return s};
 const L=T(10),R=T(170);let g=tri(L,ZF)+tri(R,ZF);
 for(const P of[L,R]){const[A,B,C]=P;if(kind==='sss')g+=tick(A,B,1)+tick(B,C,2)+tick(C,A,3);
  if(kind==='sas')g+=tick(A,B,1)+tick(B,C,2)+zArc(B,zDir(B,C),zDir(B,A),ZB,20);
  if(kind==='asa')g+=tick(B,C,2)+zArc(B,zDir(B,C),zDir(B,A),ZB,20)+zArc(C,zDir(C,A),zDir(C,B),'#14a37f',20);}
 const cap={sss:'3組の辺がそれぞれ等しい',sas:'2組の辺とその間の角がそれぞれ等しい',asa:'1組の辺とその両端の角がそれぞれ等しい'}[kind];
 return vS(300,170,g+(ask?'':zt(150,160,cap,'text-anchor="middle" font-size="12"')),ask?'2つの三角形':'合同条件')}
// 特別な四角形の関係
function zQuads(hl=''){const items=[['平行四辺形','2組の向かい合う辺が平行'],['長方形','4つの角が等しい'],['ひし形','4つの辺が等しい'],['正方形','角も辺も全部等しい']];
 const shp={'平行四辺形':'M20 60L40 20H100L80 60Z','長方形':'M20 20H100V60H20Z','ひし形':'M60 10L100 40L60 70L20 40Z','正方形':'M35 15H85V65H35Z'};
 return vS(320,210,items.map(([n,t],i)=>{const x=(i%2)*160,y=Math.floor(i/2)*100,on=hl===n;return`<g transform="translate(${x+20},${y+8})"><path d="${shp[n]}" fill="${on?ZH:ZF}" fill-opacity="${on?.45:.3}" stroke="currentColor" stroke-width="2"${on?' class="a-pop"':''}/>`+zt(60,86,n,`text-anchor="middle" font-size="13"${on?` fill="${ZH}"`:''}`)+'</g>'}).join(''),'特別な四角形')}
// 等積変形：PQ ∥ AB のとき △ABP ＝ △ABQ
function zToseki(){const A=[40,150],B=[200,150],P=[80,50],Q=[230,50];return vSteps([{s:vS(300,180,`<path d="M${A}L${B}L${P}Z" fill="${ZF}" fill-opacity=".45" stroke="currentColor" stroke-width="2"/>`+zl([20,50],[290,50],`stroke="${ZB}" stroke-dasharray="6 4" stroke-width="2"`)+zN(A,'A',-8,16)+zN(B,'B',8,16)+zN(P,'P',0,-10)+zt(280,44,'ℓ ∥ AB','text-anchor="end" font-size="12" fill="'+ZB+'"'),'等積変形'),c:'AB に平行な直線 ℓ 上に点 P'},
 {s:vS(300,180,`<path d="M${A}L${B}L${P}Z" fill="${ZF}" fill-opacity=".3" stroke="currentColor" stroke-width="1.5"/><path d="M${A}L${B}L${Q}Z" fill="${ZH}" fill-opacity=".35" stroke="${ZH}" stroke-width="2" class="a-fade"/>`+zl([20,50],[290,50],`stroke="${ZB}" stroke-dasharray="6 4" stroke-width="2"`)+zN(A,'A',-8,16)+zN(B,'B',8,16)+zN(P,'P',0,-10)+zN(Q,'Q',0,-10),'等積変形'),c:'P を ℓ 上で Q に動かしても、底辺 AB も高さも同じ → <b>面積は等しい</b>'}])}
