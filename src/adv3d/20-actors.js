// キャラクター：2Dの原画データ（src/engine/monsters.js の DP_S・DP_TOP・DP_COL）から、そのまま立体を起こす
// 正面の輪郭を水平に切って輪にし、奥行きをつける。太い輪郭線・2段の影・左上のふちの光・体に描いた光る目で、2Dの絵と同じ見た目にする
let DP=null;const DK=.0132,sg=v=>abs(v)<1e-5?0:v<0?-1:1;
// ---------- 形の道具 ----------
// SVGのパス（M・L・C）を折れ線にする
function flat2(d){const t=d.match(/[MLCZ]|-?\d*\.?\d+/g),P=[];let i=0,c='',x=0,y=0;const n=()=>+t[i++];while(i<t.length){if(/[MLCZ]/.test(t[i]))c=t[i++];if(c==='Z')break;if(c!=='C'){x=n();y=n();P.push([x,y]);c='L';continue}const a=[n(),n(),n(),n(),n(),n()];for(let k=1;k<=14;k++){const s=k/14,u=1-s,q=j=>u*u*u*(j?y:x)+3*u*u*s*a[j]+3*u*s*s*a[2+j]+s*s*s*a[4+j];P.push([q(0),q(1)])}x=a[4];y=a[5]}return P}
// 輪（点の配列）をならべて面をはる。flip=面の向き、cl=最後と最初をつなぐ、cap=両はしをふさぐ
function loft(R,{flip=0,cl=0,cap=1}={}){const n=R.length,m=R[0].length,P=[],I=[],T=(a,b,c)=>flip?I.push(b,a,c):I.push(a,b,c);for(const r of R)for(const p of r)P.push(...p);const id=(i,j)=>(i%n)*m+j%m;for(let i=0;i<(cl?n:n-1);i++)for(let j=0;j<m;j++){T(id(i,j),id(i+1,j),id(i,j+1));T(id(i,j+1),id(i+1,j),id(i+1,j+1))}
 if(!cl&&cap)for(const e of[0,n-1]){const c=[0,0,0];for(const p of R[e])for(let k=0;k<3;k++)c[k]+=p[k]/m;const q=P.length/3;P.push(...c);for(let j=0;j<m;j++)e?T(q,id(e,j+1),id(e,j)):T(q,id(e,j),id(e,j+1))}
 const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(P),3));g.setIndex(I);g.computeVertexNormals();return g}
const _t=new Vector3(),_u=new Vector3(),_v=new Vector3();
function tube(P,r,k=5){const n=P.length;return loft(P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(n-1,i+1)];_t.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();_u.set(0,1,0);if(abs(_t.y)>.9)_u.set(1,0,0);_u.cross(_t).normalize();_v.crossVectors(_t,_u);const q=(typeof r==='function'?r(i/(n-1)):r)*DK;return Array.from({length:k},(_,j)=>{const s=j/k*TAU,c=cos(s)*q,e=sin(s)*q;return[p[0]+_u.x*c+_v.x*e,p[1]+_u.y*c+_v.y*e,p[2]+_u.z*c+_v.z*e]})}),{flip:1})}
// 角のまるい箱（球の頂点を8つのすみへ寄せる）
const rbox=(w,h,d,r=2,a=12,b=8)=>{const g=new SphereGeometry(1,a,b),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)],q=[w,h,d].map((s,k)=>(v[k]*r+sg(v[k])*(s/2-r))*DK);p.setXYZ(i,...q)}return g};
const lath=(p,s=16)=>new LatheGeometry(p.map(a=>new Vector2(max(0,a[0])*DK,a[1]*DK)),s),ell=(x,y,z,a=12,b=9)=>new SphereGeometry(DK,a,b).applyMatrix4(MX(0,0,0,0,0,0,x,y,z)),cylz=(r,h,s=14)=>new CylinderGeometry(r*DK,r*DK,h*DK,s).rotateX(PI/2);
const MU=(x,y,z,rx=0,ry=0,rz=0,s=1,sy=s,sz=s)=>MX(x*DK,y*DK,z*DK,rx,ry,rz,s,sy,sz),bez=(p,n=8)=>Array.from({length:n+1},(_,i)=>{const s=i/n,u=1-s;return[0,1].map(k=>u*u*u*p[k]+3*u*u*s*p[2+k]+3*u*s*s*p[4+k]+s*s*s*p[6+k])});
// ---------- 体 ----------
const BODY={};
function bodyOf(s){if(BODY[s])return BODY[s];const S=DP.S[s],P=s==='d'?Array.from({length:61},(_,i)=>{const a=i/60*TAU;return[66+56*cos(a),73.2+58.8*sin(a)]}):flat2(s==='b'?S.core:'M22 68'+DP.TOP[s]+DP.IN);let y0=1e9,y1=-1e9;for(const p of P){y0=min(y0,p[1]);y1=max(y1,p[1])}
 const sp=y=>{let a=1e9,b=-1e9;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];if((p[1]-y)*(q[1]-y)<=0&&p[1]!==q[1]){const x=p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]);a=min(a,x);b=max(b,x)}}return b<a?[S.cx,0]:[(a+b)/2,(b-a)/2]};
 const rt=s==='d'?1:s==='b'?.92:.94,at=y=>{y=clamp(y,y0+.04,y1-.04);const[c,w]=sp(y),k=(sp(min(y1-.04,y+2))[0]-sp(max(y0+.04,y-2))[0])/4;return{c,w,d:w*rt/sqrt(1+k*k)}};
 const B={S,s,y0,y1,at,X:x=>(x-S.cx)*DK,Y:y=>(S.by-y)*DK,z(x,y){const a=at(y),t=(x-a.c)/(a.w||1);return a.d*sqrt(max(0,1-t*t))*DK}};
 B.on=(x,y,o=0)=>[B.X(x),B.Y(y),B.z(x,y)+o*DK];B.tl=(x,y)=>-atan2(B.z(x,min(y+4,y1-.1))-B.z(x,max(y-4,y0+.1)),8*DK);B.rd=(q,y,o=0)=>{const a=at(y);return[B.X(a.c+(a.w+o)*cos(q)),B.Y(y),(a.d+o)*sin(q)*DK]};
 // 腕：肩（つけ根）→手。足：つけ根
 B.sh=s==='b'?[40,101]:s==='d'?[50.5,78]:[39.5,77];B.leg=s==='b'?[17.4,152]:s==='d'?[18.5,118]:[18,118];return BODY[s]=B}
function bodyGeo(B,n=22,m=26){const R=[];for(let i=0;i<=n;i++){const t=i/n,y=lerp(B.y0,B.y1,lerp(t,(1-cos(t*PI))/2,.75)),e=i===0||i===n;R.push(Array.from({length:m},(_,j)=>B.rd(j/m*TAU,y,0).map((v,k)=>e&&k!==1?(k?0:B.X(B.at(y).c))+v*.0:v)))}return loft(R,{flip:1,cap:0})}
const ARMP=[[0,-37],[3.6,-36.2],[6.6,-33],[7.9,-28],[7.7,-22],[6.7,-14],[5.4,-6],[3.6,-.5],[0,1.5]];
// ---------- 小物（2D の DP_ACC と同じもの） ----------
// 返り値は [形, 行列, 色, 光り, 部位, 動きの中心, 1=輪郭線なし（細かい模様）]。部位：0=小物 1=体 2/3=左右の腕 4/5=足 6/7=左右の手に持つもの
function accGeo(B,a,L){const S=B.S,P=[],cx=S.cx,put=(g,m,c,e=0,p=0,v,nl)=>P.push([g,m,c,e,p,v,nl]),shR=[B.sh[0]*DK,B.Y(B.sh[1]),0],shL=[-B.sh[0]*DK,B.Y(B.sh[1]),0],cord=(pts,o,r,c)=>put(tube(pts.map(p=>B.on(p[0],p[1],o)),r),null,c),rel=(x,y,z)=>MU(x-cx,S.by-y,z);
 if(a==='scarf'){P.push(...scarfGeo(B,1))}
 else if(a==='camera'){const[x,y]=S.ch,k=S.nk[2],ny=S.nk[1],z=B.z(x,y)/DK+5.5,O=(dx,dy,dz)=>rel(x+dx,y-dy,z+dz),o='#f0a457';for(const s of[-1,1])cord(bez([cx+s*45.5*k,ny-5,cx+s*(45.5*k-8),ny+9,cx+s*30,y-9,cx+s*15,y-4],8).map(p=>[clamp(p[0],B.at(p[1]).c-B.at(p[1]).w*.995,B.at(p[1]).c+B.at(p[1]).w*.995),p[1]]),1.4,1.7,'#46526a');
  put(tube(Array.from({length:11},(_,i)=>B.rd(PI+i/10*PI,ny-5-sin(i/10*PI)*5,1.2)),1.7),null,'#46526a');put(rbox(34,23.6,14,3.8),O(0,0,0),(X,Y,Z,c)=>c.set(Y<B.Y(y+5.5)?'#d9863a':o));put(rbox(12,6,9,1.8),O(0,13.4,0),o);put(rbox(5.6,4,6,1.3),O(-11.3,12.6,0),o);put(cylz(8,4.5,18),O(0,.4,7.6),'#ffe7cd');put(cylz(5.6,5.4,16),O(0,.4,7.7),'#3b4458');put(ell(1.7,1.7,1,8,6),O(-1.8,2.6,10.4),'#ffffff',1,0,null,1);put(ell(2.6,2,1.4,8,6),O(11.8,7.6,6.8),'#ffe6c6')}
 else if(a==='furoshiki'){const[x,y]=S.hd,z=17,O=(dx,dy,dz=0,...r)=>MU(x+4-cx+dx,S.by-y-3+dy,z+dz,...r),g='#579169',prof=[[0,-19],[8.5,-18.4],[15,-14],[18.4,-7],[18.6,0],[15.5,6.5],[9,11.4],[3.6,14],[0,15]],rad=v=>{for(let i=1;i<prof.length;i++)if(prof[i][1]>=v){const p=prof[i-1],q=prof[i];return lerp(p[0],q[0],(v-p[1])/(q[1]-p[1]))}return 0};put(lath(prof,18),O(0,0),g,0,7,shR);put(ell(4.6,3.6,4.6,8,6),O(0,14.4),'#6aa57c',0,7,shR);
  for(const s of[-1,1])put(lath([[0,-11],[3,-8],[5.8,-1],[5.4,4],[3,9],[0,13]],10),O(s*9.5,21.5,0,0,0,-s*.86,1,1,.5),g,0,7,shR);const sw=(q0,v0,f,k)=>put(tube(Array.from({length:12},(_,i)=>{const t=i/11,r=(6.4-5*t)*k,q=t*TAU*1.35-.6,dx=f*(cos(q)*r),dy=v0+sin(q)*r,R=rad(dy)+.5,A=q0+dx/19;return[sin(A)*R*DK,dy*DK,cos(A)*R*DK]}),1.05,4),O(0,0),'#e6f1e0',0,7,shR,1);for(const[q,v,f,k]of[[-.5,1,1,1.05],[.45,-2,-1,.95],[1.35,2,1,1],[0,-12,-1,.75],[2.4,-1,-1,1],[3.6,1,1,1],[-1.5,-1,-1,.95]])sw(q,v,f,k)}
 else if(a==='kasa'){const y=41,O=rel(65,y,0),o=[[61.5,-2.2],[62.4,-1],[62,.4],[46,13.5],[24,31],[3.5,43.5],[0,44.8]],c='#ebcf78',at=r=>{for(let i=3;i<o.length;i++)if(o[i][0]<=r){const p=o[i-1],q=o[i];return lerp(p[1],q[1],(r-p[0])/(q[0]-p[0]))}return 0};put(lath(o,26),O,c);put(lath([[0,30],[30,14],[61.5,-2.2]],22),O,'#b98f43',0,0,null,1);
  const rs=[58,47,35,22.5,11];for(const r of rs)put(lath([[r+.8,at(r+.8)+.35],[r-.8,at(r-.8)+.35]],26),O,'#a27c30',0,0,null,1);for(let k=0;k<5;k++){const r0=k?rs[k-1]:62,r1=rs[k],n=[16,14,12,9,6][k];for(let i=0;i<n;i++){const q=(i+(k%2)*.5)/n*TAU,e=.75,pt=(r,s)=>[cos(q)*r-sin(q)*s*e,at(r)+.4,sin(q)*r+cos(q)*s*e];const p=[pt(r0,-1),pt(r0,1),pt(r1,1),pt(r1,-1)].map(v=>v.map(w=>w*DK)),g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array([...p[0],...p[1],...p[2],...p[0],...p[2],...p[3]].slice(0,18)),3));g.computeVertexNormals();if(g.attributes.normal.getY(0)<0){g.setAttribute('position',new BufferAttribute(new Float32Array([...p[0],...p[2],...p[1],...p[0],...p[3],...p[2]]),3));g.computeVertexNormals()}put(g,O,'#a27c30',0,0,null,1)}}
  const e='#d8b75a',cs=s=>bez([65+s*42,56,65+s*42,74,65+s*24,85,65+s*2,91],8);for(const s of[-1,1]){put(tube([[B.X(65+s*46.5),B.Y(42),0],[B.X(65+s*45),B.Y(50),4*DK],...cs(s).map(p=>B.on(clamp(p[0],B.at(p[1]).c-B.at(p[1]).w*.99,B.at(p[1]).c+B.at(p[1]).w*.99),p[1],1.6))],1.35),null,e);put(tube(Array.from({length:10},(_,i)=>{const q=i/9*TAU;return B.on(65+s*(8-8*cos(q)),91.5+s*0-sin(q)*4.6*s*s+0,3.2)}),1.25),null,e);cord([[65+s,92],[65+s*3.5,97],[65+s*8,103.5]],2.4,1.25,e)}put(ell(3.4,3,3,8,6),MX(...B.on(65,91.5,3.4)),e)}
 else if(a==='wagasa'){const s=B.s==='b'?-1:1,hx=s*(B.s==='b'?28:B.s==='d'?35:31),hy=B.s==='b'?117:B.s==='d'?93:97,hz=B.z(cx+hx,hy)/DK+9,pt=s<0?6:7,pv=s<0?shL:shR,rz=-s*.36,q=(l)=>[hx+s*sin(.36)*l,S.by-hy+cos(.36)*l,hz-l*.05];put(cyl(1.7*DK,1.7*DK,96*DK,7),MU(...q(24),.05,0,rz),'#4f5a70',0,pt,pv);P.push(...umb(46,MU(...q(64),.05,0,rz),pt,pv))}
 else if(a==='hachimaki'){const[,y]=S.fh;P.push([ringGeo(B,y,5.2,2.2),null,'#ffffff',0]);put(cylz(4.7,1.6,16),MX(...B.on(cx,y,2.5),B.tl(cx,y)),'#df3a33',0,0,null,1);const e=B.rd(-.25,y,2);put(ell(4,5,4,8,6),MX(...e),'#ffffff');for(const[r,l]of[[.35,0],[-.35,-3]])put(rbox(24,8,1.6,.7,8,6),MX(e[0]+11*DK,e[1]+l*DK+r*8*DK,e[2]-6*DK,0,.35,r),l?'#e4e8f1':'#ffffff')}
 else if(a==='glasses'){const[p,q,y]=S.eye,c='#e9bb48';for(const x of[p,q])put(new TorusGeometry(11.6*DK,1.15*DK,6,22),MX(...B.on(x,y,3.6),0,(x-cx)/B.at(y).w*.75),c);cord(bez([p+11,y-2,p+15,y-6,q-15,y-6,q-11,y-2],5),4,1.1,c);for(const s of[-1,1]){const x=s<0?p-11.5:q+11.5,w=B.at(y).w;put(tube([[B.X(x),B.Y(y-2),B.z(x,y)+2.6*DK],[B.X(cx+s*w*.93),B.Y(y-4),B.z(cx+s*w*.93,y)+1.5*DK],[B.X(cx+s*(w+1.5)),B.Y(y-4),-6*DK]],1.1),null,c)}}
 else if(a==='book'){const[x,y]=S.lh,O=(dx,dy,dz)=>MU(x-cx-3,S.by-y+6,9,.1,-.32,.12).multiply(MU(dx,dy,dz));put(rbox(30,37,8,2),O(0,0,0),(X,Y,Z,c)=>c.set('#4577c4'),0,6,shL);put(rbox(27,34,6,1),O(2.2,0,-.2),'#fbf6e6',0,6,shL);put(rbox(5,37.4,8.6,1.8),O(-13.4,0,0),'#345f9f',0,6,shL);put(starG(7.4,1.4),O(1,-4,4.2),'#ffd45c',0,6,shL,1);for(const l of[0,1])put(rbox(14-l*4,2.2,1,.4,8,6),O(1-l*2,12-l*5,4.2),'#ffffff',0,6,shL,1)}
 else if(a==='pencil'){const[x,y]=S.hd,O=(d,s=1)=>MU(x+3-cx,S.by-y+20,10,0,0,-.22).multiply(MU(0,d,0)),h=(r,l,c)=>new CylinderGeometry(r*DK,(c??r)*DK,l*DK,8);put(h(6.6,72),O(9),'#ffd23f',0,7,shR);put(h(2.4,10,6.6),O(50),'#f7dcb0',0,7,shR);put(h(.2,5,2.4),O(57.5),'#2d2f38',0,7,shR);put(h(7,6),O(-29),'#c5ccd8',0,7,shR);put(rbox(13.4,10,13.4,4.4),O(-36),'#ef7f8f',0,7,shR)}
 else if(a==='chochin'){const[x,y]=S.hd,O=(dy,...r)=>MU(x+4-cx,S.by-y-1+dy,8,...r);put(lath([[6,-16.5],[12,-13],[15.6,-6],[16,0],[14.6,6.5],[10.5,11.5],[6,13]],18),O(0),(X,Y,Z,c)=>mixC('#ff8b3d','#ffc06a',clamp(1-abs(Y/DK-(S.by-y-1))/15,0,1),c),.55,7,shR);for(const v of[-11,-5.5,0,5.5,10])put(lath([[({'-11':13.6,'-5.5':15.9,0:16.3,5.5:15.2,10:12.2})[v],v-.55],[({'-11':13.9,'-5.5':16,0:16.4,5.5:15,10:11.7})[v],v+.55]],18),O(0),'#c9582a',.2,7,shR,1);for(const v of[-18.5,15])put(cyl(6.6*DK,6.6*DK,4*DK,12),O(v),'#3a3331',0,7,shR);put(tube([[0,17,0],[1,24,0],[-4,29,-1],[-14,27,-3]].map(p=>[p[0]*DK,p[1]*DK,p[2]*DK]),1.2),O(0),'#3a2a22',0,7,shR)}
 return P}
// 体のまわりの帯（はちまき・マフラー）。f(角度)=高さのずれ
function ringGeo(B,y,h,t,f=()=>0,n=30,sec){const C=sec||[[-1,h],[t,h*.86],[t*1.15,0],[t,-h*.86],[-1,-h]];return loft(Array.from({length:n},(_,i)=>{const q=i/n*TAU,yy=y+f(q),s=B.at(yy);return C.map(([o,u])=>{const a=B.at(yy-u),w=min(a.w,s.w+3),d=min(a.d,s.d+3);return[B.X(a.c+(w+o)*cos(q)),B.Y(yy-u),(d+o)*sin(q)*DK]})}),{cl:1})}
// マフラー：前が低く、うしろが高い。tail=前にたれるしっぽをつける（主人公は風でなびくリボンにする）
function scarfGeo(B,tail){const S=B.S,[nx,ny,k]=S.nk,c='#cd4b43',d='#b23c36',P=[[ringGeo(B,ny,9.6,5,q=>{const s=sin(q);return s>0?-1+11.5*s**1.25:-1+4*s},30,[[-2,9.8],[2.6,9.4],[4.7,5],[5,-2],[3.6,-8.4],[-2,-9.8]]),null,(x,y,z,o,nX,nY)=>o.set(nY<-.45?d:c),0]],kx=nx+21.5*k,z=(x,y,o)=>B.z(x,y)/DK+o;
 P.push([ell(9.4,8.6,6.4,12,8),MX(...B.on(kx,ny+7,4.4)),c,0]);if(!tail)return P;const strip=(x0,y0,x1,y1,w,o,col,n=5)=>P.push([loft(Array.from({length:n+1},(_,i)=>{const t=i/n,x=lerp(x0,x1,t),y=lerp(y0,y1,t),zz=z(x,y,o);return[[-w/2,0],[w/2,0],[w/2,3],[-w/2,3]].map(p=>[B.X(x+p[0]),B.Y(y),(zz+p[1])*DK])}),{flip:1}),null,col,0]);
 strip(nx+14*k,ny+12,nx+12.5*k,ny+38,11,1.4,d);strip(kx,ny+6,kx+3.6*k,ny+40,17,4,c);for(const i of[-1,0,1]){const x=kx+3.6*k+i*4.4,y=ny+37;P.push([rbox(1.1,6.5,.8,.3,8,6),MX(B.X(x),B.Y(y),(z(x,y,7.2))*DK),'#74231f',0,0,null,1])}P.push([rbox(16.6,1.1,.8,.3,8,6),MX(B.X(kx+3.4*k),B.Y(ny+33),z(kx+3.4*k,ny+33,7.2)*DK),'#74231f',0,0,null,1]);return P}
const starG=(r,h)=>{const v=[],f=(a,b,c)=>v.push(...a,...b,...c),p=i=>{const a=i/10*TAU+PI/2,q=(i%2?.45:1)*r*DK;return[cos(a)*q,sin(a)*q,0]};for(let i=0;i<10;i++){f([0,0,h*DK],p(i),p(i+1));f([0,0,-h*DK],p(i+1),p(i))}const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(v),3));g.computeVertexNormals();return g};
// 和傘：骨12本。M=ろくろ（骨の集まるところ）の位置と向き
function umb(R,M,pt=0,pv,o={}){const P=[],n=12,h=R*.5,top=h*.86,c1=o.c1||'#6c91c0',c2=o.c2||'#7fa3cf',cu=o.cu||'#46699c',ln='#1d2c4c',rib='#cfb277',add=(g,c,e=0,nl)=>P.push([g,M,c,e,pt,pv,nl]),pf=[[R,-h+top],[R*.72,-h*.62+top],[R*.36,-h*.24+top],[0,top]],pos=(r,y,q)=>[cos(q)*r*DK,y*DK,sin(q)*r*DK];
 {const v=[],w=[],col=[];for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2;for(let k=0;k<3;k++){const[r0,y0]=pf[k],[r1,y1]=pf[k+1],sc=k?1:.94,A=pos(r0,y0,a),Bb=pos(r0,y0,b),C=pos(r1,y1,b),D=pos(r1,y1,a),E=pos(r0*sc,y0,m);if(k===0)v.push(...A,...D,...E,...E,...D,...C,...E,...C,...Bb);else v.push(...A,...D,...C,...A,...C,...Bb)}}const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(v),3));g.computeVertexNormals();const N=v.length/3/n;let i=0;P.push([g,M,(x,y,z,c)=>{c.set(floor(i++/N)%2?c2:c1)},0,pt,pv]);const u=v.slice();for(let q=0;q<u.length;q+=9)for(let k=0;k<3;k++){const t=u[q+3+k];u[q+3+k]=u[q+6+k];u[q+6+k]=t}for(let q=1;q<u.length;q+=3)u[q]-=.9*DK;const g2=new BufferGeometry();g2.setAttribute('position',new BufferAttribute(new Float32Array(u),3));g2.computeVertexNormals();P.push([g2,M,cu,0,pt,pv])}
 for(let i=0;i<n;i++){const q=i/n*TAU;add(tube([pos(R*1.03,-h+top-.6,q),pos(R*.72,-h*.62+top+.6,q),pos(R*.36,-h*.24+top+.6,q),pos(1.5,top+.6,q)],.62,4),ln,0,1);add(tube([pos(R*1.02,-h+top-2,q),pos(R*.5,-h*.4+top-2,q),pos(2,top-2.4,q)],.55,3),rib,0,1);add(tube([pos(1.6,0,q),pos(R*.46,-h*.34+top-2.4,q)],.5,3),rib,0,1)}
 add(new CylinderGeometry(3*DK,3.4*DK,4*DK,10),'#4b5269');add(cyl(1.6*DK,1.6*DK,top*DK,6).translate(0,top/2*DK,0),'#4f5a70');P.push([rbox(4.6,8,4.6,1.4,8,6),M.clone().multiply(MU(0,top+3.6,0)),'#4c5a78',0,pt,pv]);return P}
// ボスのかぶと：鉢・まびさし・吹き返し・しころ・鍬形（くわがた）
function kabuto(B){const cx=B.S.cx,by=B.S.by-(B.s==='b'?12:0),P=[],O=MU(0,by-44,0),pt=(r,y,q,k=.97)=>[cos(q)*r*DK,y*DK,sin(q)*r*k*DK],arc=(r0,y0,r1,y1,a0,a1,n=22,th=2)=>loft(Array.from({length:n+1},(_,i)=>{const q=lerp(a0,a1,i/n);return[pt(r1,y1,q),pt(r1+th,y1,q),pt(r0+th,y0,q),pt(r0,y0,q)]})),g='#f2bf3f';
 P.push([lath([[50,-4],[50.5,4],[48.6,16],[43,28],[33,38],[19,45],[0,48]],24),O,'#3b404e',0]);for(let i=0;i<12;i++){const q=(i+.5)/12*TAU;P.push([tube([[50.6,2],[48.8,15],[43.2,28],[33.2,38.2],[19.2,45.2],[4,48.4]].map(p=>pt(p[0]+.4,p[1],q,1)),.9,4),O,'#1a1d26',0,0,null,1])}
 P.push([arc(58,-9,50,1,.12,PI-.12,24,2.4),O,'#232733',0],[tube(Array.from({length:25},(_,i)=>pt(59.6,-8.8,lerp(.12,PI-.12,i/24))),1.3,5),O,g,.15]);
 for(let k=0;k<3;k++){const a=-.32,b=PI+.32,r=52+k*3.4,y=-4-k*11;P.push([arc(r+4.4,y-11.5,r,y,PI-.0+.18,TAU-.18,26,2.2),O,'#3a1f24',0],[tube(Array.from({length:27},(_,i)=>pt(r+5.8,y-8,lerp(PI+.18,TAU-.18,i/26))),1.1,4),O,'#d84b45',0,0,null,1])}
 for(const s of[-1,1]){// 吹き返し：顔の横で外へひるがえる板（ふちは金）
  const F=[[47,-1],[49,11],[56,19.5],[66,22],[71.5,15],[70,5],[62,-2]],fl=(f,z)=>F.map(([x,y])=>{const c=x<56?0:(x-56)/16;return[s*(56+(x-56)*f*(1-c*.25))*DK,(9+(y-9)*f)*DK,(z+18-c*c*13)*DK]});P.push([loft([fl(1,-2),fl(1,2)],{flip:s<0}),O,'#8f2a30',0],[loft([fl(.72,2),fl(.68,2.8)],{flip:s<0}),O,'#a93b40',0,0,null,1],[tube([...fl(1,2.1),fl(1,2.1)[0]],1.2,5),O,g,.15]);
  const c=[[4,14],[14,19],[24,30],[30,43],[31.5,57],[30.4,66]],w=[4.6,5.6,5.6,5,4,1.2],z0=48;P.push([loft(c.map(([x,y],i)=>{const a=c[max(0,i-1)],b=c[min(5,i+1)],tx=b[0]-a[0],ty=b[1]-a[1],l=hypot(tx,ty),nx=-ty/l,ny=tx/l,z=z0+3+y*.06;return[[w[i],0],[0,2.2],[-w[i],0],[0,-2.2]].map(p=>[s*(x+nx*p[0])*DK,(y+ny*p[0])*DK,(z+p[1])*DK])}),{flip:s>0}),O,g,.22])}
 P.push([cylz(10,4,20),MU(0,by-31,52),g,.22],[cylz(5,5,14),MU(0,by-31,52.4),'#d23b34',.1]);return P}

// ---------- 1体分の形 ----------
function monGeo(L,o={}){const B=bodyOf(L.shape),C=DP.COL[L.color]||DP.COL.navy,b=C[0],P=[],top=B.Y(B.y0),gr=L.color==='hoshi'?['#1c1a4f','#4a3aa0','#c065b4']:L.color==='gold'?['#ffeb9a','#ffd045','#eba52a']:L.st===1?[b,b,'#28305f']:null,skin=gr?(x,y,z,c)=>{const t=clamp(1-y/top,0,1);t<.5?mixC(gr[0],gr[1],t*2,c):mixC(gr[1],gr[2],t*2-1,c)}:b,wag=L.acc.includes('wagasa'),hold=wag?(L.shape==='b'?-1:1):0,k=B.s==='b'?1.03:1;
 P.push([bodyGeo(B),null,skin,0,1]);
 for(const s of[-1,1]){const v=[s*B.sh[0]*DK,B.Y(B.sh[1]),0];if(hold===s&&!o.noitem){const hx=s*(B.s==='b'?28:B.s==='d'?35:31),hy=B.s==='b'?117:B.s==='d'?93:97,z=B.z(B.S.cx+hx,hy)/DK;P.push([loft([[B.sh[0]-2,B.sh[1],0,4],[B.sh[0]+3,B.sh[1]+8,7,7.6],[B.sh[0]+1.5,B.sh[1]+17,16,9],[abs(hx)+5,hy+4,z+6,9],[abs(hx)-1,hy+1,z+9.5,8.2],[abs(hx)-6.5,hy,z+10,4.6]].map(([x,y,zz,r],i,A)=>{const p=A[max(0,i-1)],q=A[min(A.length-1,i+1)];_t.set(s*(q[0]-p[0]),-(q[1]-p[1]),q[2]-p[2]).normalize();_u.set(0,0,1).cross(_t).normalize();_v.crossVectors(_t,_u);return Array.from({length:12},(_,j)=>{const a=j/12*TAU,c=cos(a)*r,e=sin(a)*r;return[(s*x+_u.x*c+_v.x*e)*DK,B.Y(y)+(_u.y*c+_v.y*e)*DK,(zz+_u.z*c+_v.z*e)*DK]})}),{flip:1}),null,skin,0,s<0?2:3,v])}
  else P.push([lath(ARMP,14),MU(s*B.sh[0],B.S.by-B.sh[1],1.5,0,0,s*(B.s==='d'?.13:.075),k,k,k*1.08),skin,0,s<0?2:3,v]);
  P.push([ell(11.4,13.5,12.6,14,10),MU(s*B.leg[0],12.6,1),skin,0,s<0?4:5,[s*B.leg[0]*DK,16*DK,0]])}
 if(!o.noitem)for(const a of L.acc)P.push(...accGeo(B,a,L));if(L.gear)P.push(...GEAR[L.gear](B,1));else if(L.boss||o.hat)P.push(...kabuto(B));if(o.scarf)P.push(...scarfGeo(B,0));
 return mergeA(P)}
// 形をまとめる。輪郭線用に、同じ場所の頂点の向きをならした sn も持たせる
function mergeA(parts){let n=0,nl=0;parts=[...parts.filter(p=>!p[6]),...parts.filter(p=>p[6])];const gs=parts.map(p=>{const g=p[0].index?p[0].toNonIndexed():p[0].clone();if(p[1])g.applyMatrix4(p[1]);n+=g.attributes.position.count;if(!p[6])nl=n;return[g,...p.slice(2)]});const A={position:[3],normal:[3],color:[3],glow:[1],part:[1],pv:[3],sn:[3]};for(const k in A)A[k].push(new Float32Array(n*A[k][0]));let o=0;
 for(const[g,c,e=0,p=0,v0]of gs){const v=v0||[0,0,0];const q=g.attributes.position,m=g.attributes.normal,S=new Map,K=[];A.position[1].set(q.array.subarray(0,q.count*3),o*3);A.normal[1].set(m.array.subarray(0,q.count*3),o*3);for(let i=0;i<q.count;i++){if(typeof c==='function')c(q.getX(i),q.getY(i),q.getZ(i),_c,m.getX(i),m.getY(i),m.getZ(i));else _c.set(c);A.color[1].set([_c.r,_c.g,_c.b],(o+i)*3);A.glow[1][o+i]=e;A.part[1][o+i]=p;A.pv[1].set(v,(o+i)*3);const k=q.getX(i).toFixed(4)+','+q.getY(i).toFixed(4)+','+q.getZ(i).toFixed(4);K.push(k);const s=S.get(k)||[0,0,0];s[0]+=m.getX(i);s[1]+=m.getY(i);s[2]+=m.getZ(i);S.set(k,s)}
  for(let i=0;i<q.count;i++){const s=S.get(K[i]),l=hypot(...s)||1;A.sn[1].set([s[0]/l,s[1]/l,s[2]/l],(o+i)*3)}o+=q.count}
 const r=new BufferGeometry();for(const k in A)r.setAttribute(k,new BufferAttribute(A[k][1],A[k][0]));const l=new BufferGeometry();for(const k in A)l.setAttribute(k,r.attributes[k]);l.setDrawRange(0,nl);r.userData.line=l;return r}

// ---------- 絵のような塗り（2段の影・ふちの光・輪郭線・光る目）。腕・足・頭の先は頂点シェーダーで動かす ----------
const DOPV=`attribute vec3 color,pv,sn;attribute float glow,part;uniform vec4 uArm,uLeg;uniform vec2 uTip,uTipH;uniform float uLw,uPx;varying vec3 vC,vN,vV,vO,vWp;varying float vGl,vPt;
#include <fog_pars_vertex>
mat3 rX(float a){float s=sin(a),c=cos(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 rZ(float a){float s=sin(a),c=cos(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
void main(){vC=color;vGl=glow;vPt=part;vO=position;vec3 p=position,n=normal,s=sn;
if(part>1.5){bool L=mod(floor(part+.5),2.)<.5;mat3 R;if(part<3.5||part>5.5)R=rZ(L?-uArm.x:uArm.z)*rX(L?-uArm.y:-uArm.w);else R=rX(L?-uLeg.x:-uLeg.z);p=R*(p-pv)+pv;n=R*n;s=R*s;if(part>3.5&&part<5.5){p.z+=(L?uLeg.x:uLeg.z)*.12;p.y+=L?uLeg.y:uLeg.w;}}
else if(part>.5){float k=smoothstep(uTipH.x,uTipH.y,p.y);p.xz+=uTip*k*k;}
vec4 w=modelMatrix*vec4(p,1.);vWp=w.xyz;vec4 mvPosition=viewMatrix*w;vN=normalize(normalMatrix*n);
#ifdef LINE
float sc=length(modelMatrix[1].xyz);mvPosition.xyz+=normalize(normalMatrix*s)*max(uLw*sc,-mvPosition.z*uPx);mvPosition.xyz*=1.+.018*sc/max(.2,-mvPosition.z);
#endif
vV=-mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,DOPF=`uniform vec3 uShade,uRimC,uLineC,uChL,uTint;uniform float uGray,uFlash,uGold,uNt,uOpen,uMood,uPh,uT,uSoft,uEyeC;uniform vec4 uEye;uniform sampler2D uLit;varying vec3 vC,vN,vV,vO,vWp;varying float vGl,vPt;
#include <fog_pars_fragment>
vec3 gry(vec3 c){float g=dot(c,vec3(.25,.65,.1));return uTint*(sqrt(g)*.86+.1)*.58;}
vec3 lit(){return vec3(1.,.58,.22)*texture2D(uLit,vWp.xz/${WS.toFixed(1)}+.5).r*2.1;}
void main(){bool skin=vPt>.5&&vPt<5.5;vec3 o;
#ifdef LINE
o=skin?uLineC:mix(vC*.17,vec3(.012,.016,.04),.3);o=mix(o,vec3(.055,.045,.085),uGray);o=mix(o,vec3(.30,.13,.0),uGold);o*=.55+.45*uChL+lit()*.3;
#else
vec3 N=normalize(vN),V=normalize(vV);float t=smoothstep(-.02,.06,dot(N,vec3(-.44,.66,.61))),f=1.-max(dot(N,V),0.),r=smoothstep(.60,.70,f)*smoothstep(.34,.5,dot(N,vec3(-.70,.62,.35)));
vec3 c=vC*mix(skin?uShade:vec3(.52,.50,.60),vec3(1.),t);c=mix(c,skin?uRimC:min(vC*1.35+.06,vec3(1.)),r*.85);c=mix(c,gry(c),uGray);c=mix(c,vec3(1.,.66,.08)*(.42+dot(c,vec3(.8)))+r*.4,uGold);
o=c*(uChL+lit()*.8);o=mix(o,vC,vGl);
if(vPt>.5&&vPt<1.5&&vO.z>0.){float R=uEye.w,k=fract(uT*.17+uPh),op=max(.1,uOpen*(1.-.92*smoothstep(0.,.008,k)*smoothstep(.032,.022,k))),z=abs(vO.z-uEye.z)*.5;vec2 q=vec2(abs(vO.x-uEyeC)-uEye.x,vO.y-uEye.y);float d=length(vec3(q.x,q.y/op,z)),a=max(fwidth(q.x)+fwidth(q.y),.0006)*.7,e;
if(uMood<.5)e=smoothstep(R+a,R-a,d);
else if(uMood<1.5){vec2 g=q/vec2(1.55,1.5);e=smoothstep(R+a,R-a,length(vec3(g,z)))*smoothstep(-a,a,(q.x*.46+R*.28)*op-q.y)*step(.2,op)+smoothstep(R*.16+a,R*.16-a,abs(q.y))*smoothstep(R*1.5,R*1.4,abs(q.x))*step(op,.2);}
else if(uMood<2.5){vec2 g=vec2(q.x+q.y,q.x-q.y)*.7071;e=smoothstep(R*.30+a,R*.30-a,min(abs(g.x),abs(g.y)))*smoothstep(R*1.3+a,R*1.3-a,max(abs(g.x),abs(g.y)));}
else{float g=abs(length(vec2(q.x,q.y+R*.62))-R*1.12);e=smoothstep(R*.32+a,R*.32-a,g)*smoothstep(-R*.42,-R*.2,q.y);}
vec3 ec=mix(vec3(1.),vec3(1.,.16,.56),uGray);float ha=smoothstep(R*1.95,R*.9,length(vec3(q,z)))*.46*max(op,.4);if(uMood>1.5)ha*=.5;else if(uMood>.5)ha*=smoothstep(-R*.15,R*.25,(q.x*.46+R*.28)*op-q.y);o=mix(o,mix(o*1.25+.12,ec,.55),ha);if(uMood<.5)o=mix(o,vC*uShade*uChL,smoothstep(R*1.26+a,R*1.14,d)*uSoft*.55*(1.-uGray));o=mix(o,ec,e);}
o=mix(o,vec3(1.),uFlash);
#endif
gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
#include <fog_fragment>
}`;
Object.assign(U,{uPx:{value:.002},uChL:{value:new Color('#fff')}});
const fogU=()=>({fogColor:{value:new Color()},fogNear:{value:1},fogFar:{value:999}});
function dopMat(L){const B=bodyOf(L.shape),C=DP.COL[L.color]||DP.COL.navy,c=h=>new Color(h),b=c(C[0]),s=c(C[1]),[e1,e2,ey]=B.S.eye,R=(L.boss?6.6:6.2)*DK;s.r/=b.r;s.g/=b.g;s.b/=b.b;
 const u={uGray:{value:0},uFlash:{value:0},uGold:{value:0},uShade:{value:s},uRimC:{value:c(C[2])},uLineC:{value:c(C[3])},uEye:{value:new Vector4((e2-e1)/2*DK,B.Y(ey),B.z(e2,ey),R)},uEyeC:{value:B.X((e1+e2)/2)},uOpen:{value:1},uMood:{value:L.boss?1:0},uPh:{value:Math.random()},uSoft:{value:/pink|gold|yama|sora|koori/.test(L.color)?1:0},uArm:{value:new Vector4(0,0,0,0)},uLeg:{value:new Vector4(0,0,0,0)},uTip:{value:new Vector2()},uTipH:{value:new Vector2(B.Y(B.S.eye[2]-20),B.Y(B.y0)+.02)},uLw:{value:L.boss?.022:.026}};
 const mk=line=>new ShaderMaterial({uniforms:{...u,uT:U.uT,uLit:U.uLit,uTint:U.uTint,uNt:U.uNt,uPx:U.uPx,uChL:U.uChL,...fogU()},vertexShader:DOPV,fragmentShader:DOPF,defines:line?{LINE:1}:{},side:line?BackSide:FrontSide,fog:true}),m=mk(0),l=mk(1);m.u=u;return[m,l]}
function makeDop(L,q,o={}){const g=new Group(),[mt,ln]=dopMat(L),G=monGeo(L,o),m=new Mesh(G,mt),ol=new Mesh(G.userData.line,ln);m.castShadow=q>0;g.add(m,ol);const it=o.noitem?[]:L.acc,b=L.shape==='b',lim=[it.includes('wagasa')&&b?.06:it.includes('book')?.5:1,it.includes('wagasa')&&!b?.06:it.some(a=>/furoshiki|pencil|chochin/.test(a))?.55:1];return{g,m,ol,mt,u:mt.u,B:bodyOf(L.shape),lim}}
// 腕と足：[左上げ, 左ふり, 右上げ, 右ふり]（ラジアン）、[左ふり, 左上げ, 右ふり, 右上げ]
function limbs(e,a,f,k=1){const A=e.u.uArm.value,F=e.u.uLeg.value,l=e.lim||[1,1];A.set(lerp(A.x,a[0]*l[0],k),lerp(A.y,a[1]*l[0],k),lerp(A.z,a[2]*l[1],k),lerp(A.w,a[3]*l[1],k));if(f)F.set(lerp(F.x,f[0],k),lerp(F.y,f[1],k),lerp(F.z,f[2],k),lerp(F.w,f[3],k))}
// 表情：0=ふつう 1=おこる 2=目がまわる 3=にっこり
function mood(e,v,t){const u=e.mt.u;u.uMood.value=v;const k=e.mk=(e.mk||0)+1;if(t)wait(t).then(()=>{if(e.mk===k)u.uMood.value=0})}

// 風でなびくマフラーのしっぽ。両はしに暗いふちをつけて、輪郭線のように見せる
function ribbon(n0,w,seg,col,ln='#74231f'){const n=n0*2,g=new BufferGeometry(),M=6,P=new Float32Array((n+1)*M*3),N=new Float32Array((n+1)*M*3),C=new Float32Array((n+1)*M*3),I=[],X=[-1,-.76,-.76,.76,.76,1];for(let i=0;i<=n;i++){for(let k=0;k<M;k++){_c.set(k<2||k>3||i===n?ln:col);if(k===2)_c.multiplyScalar(1.12);N[(i*M+k)*3+1]=1;C.set([_c.r,_c.g,_c.b],(i*M+k)*3)}if(i<n)for(const k of[0,2,4])I.push(i*M+k,i*M+k+1,i*M+k+M,i*M+k+M,i*M+k+1,i*M+k+M+1)}
 g.setAttribute('position',new BufferAttribute(P,3).setUsage(DynamicDrawUsage));g.setAttribute('normal',new BufferAttribute(N,3));g.setAttribute('color',new BufferAttribute(C,3));g.setIndex(I);const mt=new ShaderMaterial({uniforms:{uChL:U.uChL,uLit:U.uLit,...fogU()},side:DoubleSide,fog:true,vertexShader:`attribute vec3 color;varying vec3 vC,vWp;
#include <fog_pars_vertex>
void main(){vC=color;vWp=position;vec4 mvPosition=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform vec3 uChL;uniform sampler2D uLit;varying vec3 vC,vWp;
#include <fog_pars_fragment>
void main(){gl_FragColor=vec4(vC*(uChL+vec3(1.,.58,.22)*texture2D(uLit,vWp.xz/${WS.toFixed(1)}+.5).r*1.7)*(gl_FrontFacing?1.:.82),1.);
#include <colorspace_fragment>
#include <fog_fragment>
}`});const m=new Mesh(g,mt);m.frustumCulled=false;scene.add(m);const p=Array.from({length:n0+1},()=>[0,0,0,0,0,0]),cr=(i,k)=>{const j=i>>1,b=p[j][k];if(!(i&1))return b;const c=p[j+1][k],a=p[max(0,j-1)][k],d=p[min(n0,j+2)][k];return(9*(b+c)-a-d)/16};
 return{m,reset(x,y,z){for(const q of p){q[0]=q[3]=x;q[1]=q[4]=y;q[2]=q[5]=z}},
  // c：体（円柱）にめりこまないように外へ押し出す [x, z, 半径, 下, 上]
  up(dt,x,y,z,yaw,wind=1,c){dt=min(dt,.033);p[0][0]=x;p[0][1]=y;p[0][2]=z;const bx=-sin(yaw),bz=-cos(yaw);
  for(let i=1;i<=n0;i++){const q=p[i],vx=(q[0]-q[3])*.9,vy=(q[1]-q[4])*.9,vz=(q[2]-q[5])*.9;q[3]=q[0];q[4]=q[1];q[5]=q[2];const t=U.uT.value*7+i*.9;q[0]+=vx+(bx*1.6+sin(t)*.9)*wind*dt*dt*18;q[1]+=vy-7*dt*dt+cos(t*1.1)*.5*dt*dt*18*wind;q[2]+=vz+(bz*1.6+cos(t*.9)*.9)*wind*dt*dt*18}
  for(let k=0;k<3;k++)for(let i=1;i<=n0;i++){const a=p[i-1],b=p[i],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],d=hypot(dx,dy,dz)||.001,f=(d-seg)/d;b[0]-=dx*f;b[1]-=dy*f;b[2]-=dz*f;if(c&&b[1]>c[3]&&b[1]<c[4]){const ex=b[0]-c[0],ez=b[2]-c[1],l=hypot(ex,ez)||.001;if(l<c[2]){b[0]=c[0]+ex/l*c[2];b[2]=c[1]+ez/l*c[2]}}}
  const ry=w*.12,rx=cos(yaw)*w*.5,rz=-sin(yaw)*w*.5;for(let i=0;i<=n;i++){const s=1-i/n*.1,X0=cr(i,0),Y0=cr(i,1),Z0=cr(i,2);for(let k=0;k<M;k++){const e=X[k]*s,j=(i*M+k)*3;P[j]=X0+rx*e;P[j+1]=Y0+ry*X[k];P[j+2]=Z0+rz*e}}g.attributes.position.needsUpdate=true}}}

// ---------- 主人公：きみの影から生まれた相棒（2Dの画面で育てている子）。赤いマフラーは冒険のしるし ----------
let hero;
function makeHero(L,q,wear){const hat=wear==='kabuto',head=a=>/kasa|hachimaki/.test(a)&&a!=='wagasa',g=new Group(),body=new Group();if(wear==='kasa')L={...L,shape:'c'};const K=bodyOf(L.shape),D=makeDop({...L,acc:[...L.acc.filter(a=>a!=='scarf'&&a!=='wagasa'&&a!==wear&&!((hat||head(wear))&&head(a))),...(wear&&!hat?[wear]:[])]},q,{scarf:1,hat});body.add(D.g);g.add(body);
 const um=new Group(),ug=mergeA([[cyl(1.8*DK,1.8*DK,112*DK,7),MU(0,46,0),'#4f5a70',0],...umb(82,MU(0,92,0))]),[uma,uml]=dopMat({shape:'a',color:'navy',acc:[]});um.add(new Mesh(ug,uma),new Mesh(ug.userData.line,uml));um.children[0].castShadow=q>0;um.visible=false;body.add(um);
 scene.add(g);const sh=new Mesh(new CircleGeometry(.62,20).rotateX(-PI/2),new MeshBasicMaterial({color:'#0b1330',transparent:true,opacity:.34,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));sh.renderOrder=3;scene.add(sh);
 const k=K.S.nk;hero={g,body,m:D.m,mt:D.mt,u:D.u,K,um,sh,L,x:SPAWN.x,y:30,z:SPAWN.z,vx:0,vy:0,vz:0,yaw:PI,ground:false,jumps:0,coy:0,buf:0,dash:0,dcd:0,glide:false,held:0,sq:1,sqv:0,run:0,spin:0,safe:[SPAWN.x,SPAWN.z],wet:0,lock:false,stun:0,inv:0,gl:0,ug:0,tx:0,tz:0,tvx:0,tvz:0,scarf:ribbon(10,.25,.15,'#cd4b43'),sc2:ribbon(7,.19,.14,'#b23c36'),hat,nk:[K.X(k[0]+30*k[2]),K.Y(k[1]+6),K.z(k[0]+30*k[2],k[1]+6)+.09],br:K.at(k[1]+14).w*DK+.05};hero.scarf.reset(hero.x,hero.y,hero.z);hero.sc2.reset(hero.x,hero.y,hero.z);return hero}

// 島の子（はじめはモヤにとりつかれて灰色。思い出すと色がもどって仲間になる）
let hazeG,beamM;
function makeMon(L,x,z,q,o={}){const D=makeDop(L,q),{g,mt}=D,k=o.k||1.18;g.scale.setScalar(k);const y=o.y??H(x,z);g.position.set(x,y,z);scene.add(g);
 const e={g,m:D.m,mt,u:D.u,lim:D.lim,L,x,y,z,k,yaw:o.yaw??0,ph:rnd(9),free:false,seen:0,sq:1,hop:0,home:[x,z],gold:!!o.gold,...o};mt.u.uGray.value=1;
 if(!o.nohaze){hazeG=hazeG||merge(Array.from({length:9},(_,i)=>{const a=i/9*TAU,r=.72+.16*((i*7)%3);return[ico(.2+.09*((i*5)%3),1),MX(cos(a)*r,.12+((i*4)%9)*.085,sin(a)*r),i%2?'#5a4580':'#33284f']}));
  e.haze=new Mesh(hazeG,new MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.62,depthWrite:false}));e.haze.renderOrder=4;g.add(e.haze);
  beamM=beamM||new ShaderMaterial({transparent:true,depthWrite:false,side:DoubleSide,blending:AdditiveBlending,uniforms:{uT:U.uT},vertexShader:'varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float vY;uniform float uT;void main(){gl_FragColor=vec4(vec3(1.,.78,.25)*pow(1.-vY,1.6)*(.3+.06*sin(uT*3.)),1.);}'});
  e.beam=new Mesh(new CylinderGeometry(.5,.5,13,12,1,true),beamM);e.beam.position.set(x,y+7.4,z);e.beam.renderOrder=5;scene.add(e.beam)}
 return e}

// ---------- つぶつぶ・輪っか ----------
let fx;
function makeFx(){const mk=(N,add)=>{const g=new BufferGeometry(),A={p:new Float32Array(N*3),c:new Float32Array(N*3),s:new Float32Array(N*3)};g.setAttribute('position',new BufferAttribute(A.p,3).setUsage(DynamicDrawUsage));g.setAttribute('aC',new BufferAttribute(A.c,3).setUsage(DynamicDrawUsage));g.setAttribute('aS',new BufferAttribute(A.s,3).setUsage(DynamicDrawUsage));
  const m=new Points(g,new ShaderMaterial({transparent:true,depthWrite:false,blending:add?AdditiveBlending:NormalBlending,uniforms:{uH:{value:700}},vertexShader:'attribute vec3 aC,aS;varying vec3 vC;varying vec2 vS;uniform float uH;void main(){vC=aC;vS=aS.yz;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(aS.x*uH/max(-p.z,.1),220.);gl_Position=projectionMatrix*p;}',
   fragmentShader:`varying vec3 vC;varying vec2 vS;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),a;int k=int(vS.y+.5);
if(k==0)a=pow(max(0.,1.-r),1.7);else if(k==1)a=smoothstep(1.,.86,r);else if(k==2){vec2 q=abs(p);a=smoothstep(.34,.0,pow(q.x,.55)*pow(q.y,.55)+max(q.x,q.y)*.22-.08)*smoothstep(1.,.7,r);}else if(k==3){float s=vS.x*9.;p=mat2(cos(s),-sin(s),sin(s),cos(s))*p;p.y*=1.9;a=smoothstep(1.,.8,length(p));}else a=smoothstep(1.,.9,r)*smoothstep(.62,.8,r);
gl_FragColor=vec4(vC,a*min(1.,vS.x*(k==3?4.:1.6)));
#include <colorspace_fragment>
}`}));m.frustumCulled=false;m.renderOrder=6;scene.add(m);return{g,A,m,N,i:0,P:Array.from({length:N},()=>({l:0}))}};
 const S=[mk(520,false),mk(700,true)],rings=[];const rg=new RingGeometry(.86,1,44).rotateX(-PI/2);for(let i=0;i<14;i++){const m=new Mesh(rg,new MeshBasicMaterial({transparent:true,depthWrite:false,side:DoubleSide,blending:AdditiveBlending}));m.visible=false;m.renderOrder=6;scene.add(m);rings.push({m,t:9,d:1})}
 fx={S,rings,resize(h,fov){for(const s of S)s.m.material.uniforms.uH.value=h/(2*Math.tan(fov*PI/360))},
  p(o){const s=S[o.add?1:0],q=s.P[s.i=(s.i+1)%s.N];Object.assign(q,{x:o.x,y:o.y,z:o.z,vx:o.vx||0,vy:o.vy||0,vz:o.vz||0,g:o.g||0,dr:o.dr||0,l:o.l||1,L:o.l||1,s:o.s||.2,k:o.k||0,gr:o.gr||0,c:_c.set(o.c||'#fff').getHex()})},
  burst(x,y,z,o){const n=o.n||16;for(let i=0;i<n;i++){const a=rnd(TAU),e=o.flat?0:Math.acos(rnd(-.35,1)),v=(o.sp||5)*rnd(.45,1),h=o.flat?1:sin(e);fx.p({x:x+cos(a)*h*(o.r||0),y:y+rnd(-.1,.1),z:z+sin(a)*h*(o.r||0),vx:cos(a)*h*v,vz:sin(a)*h*v,vy:(o.flat?rnd(.2,1):cos(e)*v)+(o.up||0),g:o.g??9,dr:o.dr??1.2,l:(o.l||.8)*rnd(.7,1.2),s:(o.s||.25)*rnd(.6,1.3),k:o.k,c:Array.isArray(o.c)?o.c[floor(rnd(o.c.length))]:o.c,add:o.add,gr:o.gr})}},
  ring(x,y,z,o={}){const r=rings.reduce((a,b)=>a.t/a.d>b.t/b.d?a:b);r.t=0;r.d=o.d||.5;r.r0=o.r0||.3;r.r1=o.r1||3;r.a=o.a||.9;r.m.position.set(x,y,z);r.m.material.color.set(o.c||'#fff');r.m.rotation.set(o.rx||0,o.ry||0,0);r.m.visible=true},
  up(dt){for(const s of S){let n=0;const{p,c,s:sz}=s.A;for(const q of s.P){if(q.l<=0)continue;q.l-=dt;if(q.l<=0)continue;const d=exp(-q.dr*dt);q.vx*=d;q.vz*=d;q.vy=q.vy*d-q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.k===3){q.x+=sin(U.uT.value*3+q.L*30)*dt*.7}p[n*3]=q.x;p[n*3+1]=q.y;p[n*3+2]=q.z;_c.setHex(q.c);c[n*3]=_c.r;c[n*3+1]=_c.g;c[n*3+2]=_c.b;const f=q.l/q.L;sz[n*3]=q.s*(q.k===3?1:q.gr?1+(1-f)*q.gr:.35+.65*f);sz[n*3+1]=q.k===3?f:f;sz[n*3+2]=q.k;n++}s.g.setDrawRange(0,n);for(const k in s.g.attributes)s.g.attributes[k].needsUpdate=true}
   for(const r of rings){if(!r.m.visible)continue;r.t+=dt;const f=r.t/r.d;if(f>=1){r.m.visible=false;continue}const e=1-(1-f)**3;r.m.scale.setScalar(lerp(r.r0,r.r1,e));r.m.material.opacity=(1-f)*r.a}}}}
