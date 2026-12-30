// 島ごとのボスと、とりつかれた子のすがた。景色（STG.k）でえらぶので、まぼろしの島でも組み合わせがかわる
// 子の正体は、2Dの図鑑と同じ子のまま。とりつかれている間だけボスのかざり（gear）をかぶらされていて、助けるとはずれる
// boss：肩書き, 名前, 体の形, 色, かざり, 攻撃（88-moves.js）, よけ方のヒント　kid：かざり, 動き（kidMove）, モヤの色
const FOES=[
 {t:'忘却大王',n:'ボーキャック',atk:'slam',how:'輪がきたら、ジャンプでかわせ！'},
 {t:'忘却船長',n:'ウッカリン',shape:'d',color:'umi',gear:'pirate',atk:'surf',how:'高波のすきまへ走れ！',mv:'crab',hz:'#5fc6e8'},
 {t:'忘却天狗',n:'ドワスレ',shape:'c',color:'tengu',gear:'tengu',atk:'twist',how:'たつまきの間をすりぬけろ！',mv:'float',hz:'#ff9a6a'},
 {t:'忘却女帝',n:'マッシロン',shape:'b',color:'koori',gear:'crown',atk:'spike',how:'光った線から、はなれろ！',mv:'slide',hz:'#a8dcff'},
 {t:'忘却大鬼',n:'カッカドン',shape:'a',color:'oni',gear:'horn',atk:'bar',how:'まわる炎を、ジャンプでとびこえろ！',mv:'stomp',hz:'#ff7a4a'},
 {t:'忘却魔女',n:'ポカーナ',shape:'c',color:'majo',gear:'witch',atk:'meteor',how:'流れ星がくる。丸い印から出ろ！',mv:'blink',hz:'#c79cff'}];
const FCOL={umi:['#1f7f95','#135a72','#7fe0e6','#08283a'],tengu:['#b83a34','#872832','#ff9f7a','#3a0d18'],koori:['#8dbce6','#5f8fc6','#f4fbff','#1f4278'],oni:['#4d2f3a','#301b27','#ff8a4a','#170a12'],majo:['#4a349c','#30216f','#d3a8ff','#140c38']};
const foe=()=>FOES[STG.k]||FOES[0],foeCol=()=>{DP={...DP,COL:{...DP.COL,...FCOL}}};
// ---------- かざり ----------
// big=1 はボス（せなかや手のかざりもつく）。部品の書き方は accGeo と同じ
const GEAR={
 // 頭にかぶるもの：目の少し上の太さに合わせる。返り値は [半径, 頭のてっぺんまでの高さ, 行列を作る関数]
 hat(B,up=21){const y=B.S.eye[2]-up,a=B.at(y),r=a.w+2.5;return[r,y-B.y0+4,(x=0,h=0,z=0,...o)=>MU(a.c-B.S.cx+x,B.S.by-y+h,z,...o)]},
 hand(B){const[x,y]=B.S.hd,pv=[B.sh[0]*DK,B.Y(B.sh[1]),0];return[(d,o=0,z=0,...r)=>MU(x+3-B.S.cx,B.S.by-y+16,11,0,0,-.2).multiply(MU(o,d,z,...r)),pv]},
 pirate(B,big){const[r,h,O]=GEAR.hat(B),P=[],c='#27304f',g='#f2bf3f',N=40,brim=(k,o)=>Array.from({length:N},(_,i)=>{const q=i/N*TAU,s=abs(sin(q)),R=r*(1.02+k*(.62-.3*s)),y=h*(.02+k*.78*s**1.4)+o;return[cos(q)*R*DK,y*DK,sin(q)*R*DK]});
  P.push([lath([[r,-3],[r*1.02,h*.3],[r*.9,h*.72],[r*.6,h*.98],[0,h*1.06]],24),O(),c,0]);const rs=[brim(0,-3),brim(1,0),brim(1,2.6),brim(0,1)];P.push([loft(Array.from({length:N},(_,i)=>rs.map(a=>a[i])),{cl:1}),O(),c,0]);{const e=brim(1,1.4);P.push([tube([...e,e[0],e[1]],1.8,5),O(),g,.15])}
  {const z=r*1.4,y=h*.46;P.push([ell(8,7.4,2.4,12,8),O(0,y+2,z),'#fff6e0',.12],[rbox(8,5,3,1.4,8,6),O(0,y-5.4,z),'#fff6e0',.12]);for(const s of[-1,1])P.push([ell(2.1,2.4,1.4,8,6),O(s*3.1,y+2,z+2),c,0,0,null,1],[rbox(24,2.6,2,.9,8,6),O(0,y-1,z-1.6,0,0,s*.62),'#fff6e0',.12])}
  if(big){for(let i=0;i<7;i++){const t=i/6;P.push([ell(6.5-t*2,10-t*2,3,8,6),O(-r*(.75+t*.62),h*(.75+sin(t*2.6)*.55),-4-t*10,0,0,.7+t*1.1),i%2?'#ff6b5c':'#ff8a72',0])}
   const[H2,pv]=GEAR.hand(B),m='#c9d3e2';P.push([cylz(3,3),H2(0),m,0,7,pv],[new CylinderGeometry(3.4*DK,3.4*DK,56*DK,8),H2(8),m,0,7,pv],[rbox(30,5.5,5.5,2,8,6),H2(28),'#a5713f',0,7,pv],[new TorusGeometry(6*DK,2*DK,6,14),H2(42),m,0,7,pv],[tube(Array.from({length:13},(_,i)=>{const q=PI+i/12*PI;return[cos(q)*22*DK,sin(q)*19*DK,0]}),3.2,6),H2(0),m,0,7,pv]);for(const s of[-1,1])P.push([new ConeGeometry(6.5*DK,12*DK,4),H2(3,s*22,0,0,0,-s*.25),m,0,7,pv]);P.push(...scarfGeo(B,0))}return P},
 tengu(B,big){const S=B.S,cx=S.cx,ey=S.eye[2],P=[],k=big?1.25:1,n=B.on(cx,ey+11,-2);P.push([new CylinderGeometry(4.2*k*DK,7*k*DK,30*k*DK,10).rotateX(PI/2).translate(0,0,15*k*DK),MX(...n,-.16),(x,y,z,c)=>mixC('#d8322e','#ff7a55',clamp((z-n[2])/(30*k*DK),0,1),c),.06],[ell(4.7*k,4.7*k,4.7*k,10,8),MX(n[0],n[1]+sin(.16)*30*k*DK,n[2]+cos(.16)*30*k*DK),'#ff7a55',.1]);
  const y=ey-27,t=B.tl(cx,y);P.push([new CylinderGeometry(8*k*DK,11*k*DK,13*k*DK,6),MX(...B.on(cx,y,2),t*.5+.25),'#23283a',0],[ell(3*k,3*k,3*k,8,6),MX(...B.on(cx,y,11*k)),'#f2bf3f',.2]);{const e=[-1,1];for(const s of e){P.push([tube([...Array(7)].map((_,i)=>B.rd(PI/2+s*(.1+i*.24),y+i*1.4,1.2)),1.4,4),null,'#f2bf3f',0]);P.push([rbox(19*k,6*k,5*k,2.4,10,6),MX(...B.on(cx+s*17,ey-14,2),0,s*.45,s*.42),'#fffaf0',0])}}
  // つばさ
  const wk=big?1.35:.8,wc=big?'#20263c':'#39405c',sy=B.Y(B.sh[1]+4);for(const s of[-1,1])for(let i=0;i<5;i++){const a=.95-i*.36,l=(50-i*4)*wk;P.push([ell(l/2,6.6*wk,2.6,10,6),MX(s*(17*DK+cos(a)*l*.55*DK),sy+sin(a)*l*.55*DK,-B.at(B.sh[1]).d*DK-(2+i*1.2)*DK,0,s*.3,s*a),i%2?wc:'#4a5578',0])}
  if(big){for(let i=0;i<13;i++){const q=PI+.05+i/12*(PI-.1),yy=ey-8+abs(sin(i*2.1))*4;P.push([jigG(ell(11,17,10,8,6),.12,i+1),MX(...B.rd(q,yy,4),0,0,0),i%2?'#ffffff':'#e6e2ee',0])}
   for(let i=0;i<5;i++)P.push([new ConeGeometry((8-abs(i-2)*1.4)*DK,(26-abs(i-2)*5)*DK,6),MX(B.X(cx+(i-2)*8),B.Y(ey+31+(2-abs(i-2))*3),B.z(cx+(i-2)*8,ey+27)+2*DK,PI+.14),i%2?'#ffffff':'#e6e2ee',0]);
   const[H2,pv]=GEAR.hand(B);P.push([new CylinderGeometry(2.4*DK,2.8*DK,30*DK,7),H2(4),'#7a4a30',0,7,pv]);for(let i=0;i<7;i++){const a=(i-3)*.42,l=36-abs(i-3)*4;P.push([ell(6.4,l/2,2,8,8),H2(20,0,0,0,0,-a).multiply(MU(0,l*.55,0)),i%2?'#4f9f4a':'#6cc05a',0,7,pv])}}return P},
 crown(B,big){const[r,h,O]=GEAR.hat(B,big?26:22),P=[],n=big?11:9,H=big?40:26,ice=(x,y,z,c)=>mixC('#5aa6e8','#f4fcff',clamp((y-B.Y(B.S.eye[2]-20))/(H*DK),0,1),c);P.push([lath([[r-1,-4],[r+3.4,-4],[r+3.4,5],[r-1,5]],n*2),O(),'#dff2ff',.15]);
  for(let i=0;i<n;i++){const q=PI/2+i/n*TAU,l=H*(i===0?1.3:i%2?.72:1),R=r+1.5;P.push([new ConeGeometry((big?8:7)*DK,l*DK,5),O(cos(q)*R,3+l*.46,sin(q)*R,sin(q)*.2,0,-cos(q)*.2),ice,.25])}P.push([ell(4.6,6,3,8,6),O(0,1,r+4.4),'#ff6bb0',.45]);
  if(big){P.push([ringGeo(B,B.S.nk[1]+2,11,8,q=>sin(q)*3,26),null,'#ffffff',.05]);for(const s of[-1,1])for(let i=0;i<3;i++)P.push([new ConeGeometry((9-i*1.6)*DK,(34-i*7)*DK,5),MX(s*(B.sh[0]+7+i*7)*DK,B.Y(B.sh[1]-9+i*7),-3*DK,0,0,-s*(.45+i*.32)),(x,y,z,c)=>mixC('#7fc0f0','#ffffff',clamp((abs(x)/DK-B.sh[0])/34,0,1),c),.2]);
   const[H2,pv]=GEAR.hand(B);P.push([new CylinderGeometry(2.6*DK,2.6*DK,92*DK,8),H2(8),'#dff2ff',.05,7,pv]);for(let i=0;i<3;i++)P.push([rbox(38,4.6,4.6,1.8,8,6),H2(66,0,0,0,0,i*PI/3),'#bfe6ff',.35,7,pv]);P.push([ell(6,6,6,8,6),H2(66),'#ff6bb0',.45,7,pv])}return P},
 horn(B,big){const S=B.S,P=[],cx=S.cx,k=big?1.4:1,y=S.eye[2]-26;for(const s of[-1,1]){const b=B.rd(PI/2-s*.95,y,-3),p=[0,.25,.5,.75,1].map(t=>[b[0]+s*(sin(t*1.7)*17*k)*DK,b[1]+(t*36*k)*DK,b[2]-t*3*DK]);P.push([loft(p.map((v,i)=>Array.from({length:10},(_,j)=>{const q=j/10*TAU,r=(8.4-1.9*i)*k*DK;return[v[0]+cos(q)*r,v[1]-s*cos(q)*r*.5,v[2]+sin(q)*r]}))),null,(x,yy,z,c)=>{const t=(yy-b[1])/(36*k*DK);c.set(floor(t*7)%2?'#e8c987':'#fff0c8')},.05])}
  for(let i=0;i<(big?9:5);i++){const q=big?PI*1.02+i/8*PI*.96:PI*1.15+i/4*PI*.7,l=(big?34:20)*(1-.25*(i%2)),yy=y+(i%2?4:0);P.push([new ConeGeometry((big?10:7)*DK,l*DK,6),MX(...B.rd(q,yy,1),-.55,0,-cos(q)*.45).multiply(MU(0,l*.35,0)),(X,Y,Z,c)=>mixC('#ff5a1c','#ffe04a',clamp((Y-B.Y(yy)+4*DK)/(l*.9*DK),0,1),c),.55])}
  if(big){P.push([ringGeo(B,S.ch[1]+5,10,3,()=>0,40),null,(x,yy,z,c)=>c.set(sin(atan2(z,x)*13+yy*26)>.35?'#2b2028':'#ffc23a'),0]);for(const s of[-1,1])P.push([new ConeGeometry(3.4*DK,9*DK,6),MX(...B.on(cx+s*9,S.eye[2]+22,1.5),.1),'#fff6e0',.1]);
   const[H2,pv]=GEAR.hand(B),I='#565b6c';P.push([new CylinderGeometry(3.2*DK,3.2*DK,30*DK,8),H2(-4),'#8a4a34',0,7,pv],[new CylinderGeometry(12*DK,6*DK,56*DK,8),H2(38),I,0,7,pv],[ell(12,5,12,10,6),H2(66),I,0,7,pv]);for(let j=0;j<4;j++)for(let i=0;i<6;i++){const q=i/6*TAU+j*.5,R=7+j*1.7;P.push([new ConeGeometry(2.4*DK,6*DK,5),H2(18+j*13,cos(q)*R,sin(q)*R).multiply(MX(0,0,0,0,-q,-PI/2)),'#ffd23f',.1,7,pv])}}return P},
 witch(B,big){const[r,h,O]=GEAR.hat(B,20),P=[],H=h+(big?40:26),c='#2c2270',N=9;P.push([lath([[r*.9,-3],[r*(big?1.8:1.62),-6],[r*(big?1.82:1.64),-3.5],[r*1.05,2]],28),O(0,0,0,.07),c,0]);
  P.push([loft(Array.from({length:N},(_,i)=>{const t=i/(N-1),R=(r+1)*(1-t)**.8+.6,x=t**2.2*(big?26:16),y=t*H;return Array.from({length:18},(_,j)=>{const q=j/18*TAU;return[(x+cos(q)*R)*DK,(y+cos(q)*R*t*-.5)*DK,sin(q)*R*DK]})}),{flip:1}),O(),c,0],[lath([[r+1.6,1],[r+2.6,2],[r+.2,10],[r-2,10]],24),O(0,0,0,.05),'#ffd23f',.12],[starG(big?13:10,4),O(0,8,r+3.4),'#fff3b0',.6],[starG(7,3),O((big?26:16)+2,H+2,0),'#ffd23f',.7]);
  for(const[q,t,s]of[[.6,.32,4],[2.4,.42,3.4],[1.35,.58,3],[4.2,.35,4],[5.2,.5,3]]){const R=(r+1)*(1-t)**.8+1.2;P.push([starG(s,1.4),O(cos(q)*R+t**2.2*20,t*H,sin(q)*R,0,PI/2-q),'#9be7ff',.5,0,null,1])}
  if(big){P.push([ringGeo(B,B.S.nk[1]+3,10,6,q=>sin(q)*4,26),null,'#ff9ec4',0]);const[H2,pv]=GEAR.hand(B);P.push([new CylinderGeometry(2.4*DK,2.4*DK,66*DK,7),H2(6),'#e9d2ff',0,7,pv],[starG(19,7),H2(50),'#ffd23f',.6,7,pv],[new TorusGeometry(23*DK,1.6*DK,6,26),H2(50),'#ff9ec4',.4,7,pv])}return P}};
// ---------- 島の子のかざり ----------
let maskG={};
function putMask(e,B){const F=foe();if(!F.gear)return;const id=F.gear+B.s,kasa=e.L.acc.includes('kasa')&&!/wagasa/.test(e.L.acc.join().replace('kasa',''))&&/pirate|crown|witch/.test(F.gear),g=maskG[id]=maskG[id]||mergeA(GEAR[F.gear](B,0)),[mt,ln]=dopMat({shape:e.L.shape,color:'sumi',acc:[]}),m=new Group();m.add(new Mesh(g,mt),new Mesh(g.userData.line,ln));m.children[0].castShadow=G.q>0;if(kasa)m.position.y=30*DK;e.mask=m;e.g.add(m);if(e.haze)e.haze.material.color.set(F.hz)}
// 助けると、かざりがとれて飛んでいく
function unmask(e,fly){const m=e.mask;if(!m)return;e.mask=null;if(!fly){m.parent.remove(m);return}scene.attach(m);const x=m.position.x,y=m.position.y,z=m.position.z,a=rnd(TAU),s=m.scale.x,F=foe();SND.play('pop');tween(.95,t=>{m.position.set(x+cos(a)*t*3.4,y+sin(t*PI*.8)*4.4,z+sin(a)*t*3.4);m.rotation.set(t*5,t*8,0);m.scale.setScalar(s*(1-t*t))}).then(()=>{fx.burst(m.position.x,m.position.y+1,m.position.z,{n:10,c:[F.hz,'#fff'],sp:4,k:2,s:.5,add:1,l:.5});scene.remove(m)})}
// ---------- 島の子の動き ----------
// 家（home）から3.4mより遠くへは行かない。海や急な坂へも出ない
function kidGo(e,x,z){if(hypot(x-e.home[0],z-e.home[1])>3.4)return false;const h=H(x,z);if(h<.6||abs(h-H(e.x,e.z))>.5)return false;e.x=x;e.z=z;return true}
function kidMove(e,dt,d,dx,dz){const mv=foe().mv,near=d<13,t=e.ph;if(!mv||d>34)return false;const ux=dx/(d||1),uz=dz/(d||1);e.mt0=(e.mt0??rnd(1.5))-dt;
 if(mv==='crab'){// 横歩き。近づくと、横に動きながら寄ってくる
  e.dir=e.dir||1;const v=near?2.8:1.5,a=near?atan2(ux,uz):e.yaw;if(!kidGo(e,e.x+(cos(a)*e.dir*v+(near&&d>3?ux*1.1:0))*dt,e.z+(-sin(a)*e.dir*v+(near&&d>3?uz*1.1:0))*dt)||e.mt0<0){e.dir*=-1;e.mt0=rnd(.8,1.7)}e.roll=sin(t*13)*.09;return true}
 if(mv==='float'){e.fly=damp(e.fly||0,near&&d<4?.35:1.15,3,dt);const a=t*.9;kidGo(e,e.x+cos(a)*1.3*dt+(near?ux*1.3*dt:0),e.z+sin(a)*1.3*dt+(near?uz*1.3*dt:0));e.roll=sin(t*1.8)*.16;e.lift=e.fly+sin(t*2.4)*.22;return true}
 if(mv==='slide'){// ためてから、まっすぐすべる
  if(e.mt0<0){e.sl=e.sl>0?0:.55;e.mt0=e.sl?.55:near?.8:1.6;if(e.sl){const a=near?atan2(ux,uz)+rnd(-.5,.5):rnd(TAU);e.sx=sin(a);e.sz=cos(a);if(d<20)SND.play('step')}}if(e.sl>0){e.sl-=dt;if(!kidGo(e,e.x+e.sx*6.4*dt,e.z+e.sz*6.4*dt)){e.sx*=-1;e.sz*=-1}if(rnd()<dt*30)fx.p({x:e.x,y:e.y+.15,z:e.z,vy:.6,l:.5,s:.3,c:'#eaf8ff',k:1})}e.pit=damp(e.pit||0,e.sl>0?.26:0,10,dt);return true}
 if(mv==='stomp'){// どしん、どしんと、はねて近づく
  const up=(e.jy||0)>0;if(up)kidGo(e,e.x+(near&&d>2.6?ux*3.2:cos(e.i*2+floor(t))*1.2)*dt,e.z+(near&&d>2.6?uz*3.2:sin(e.i*2+floor(t))*1.2)*dt);if(!up&&e.air){e.air=0;e.mt0=near?.35:1;e.sqz=1;fx.burst(e.x,e.y+.1,e.z,{n:8,c:['#ff8a3d','#ffd23f','#6a5058'],sp:4,flat:1,r:.5,g:1,k:1,s:.4,l:.45});if(d<9)cam.shake=max(cam.shake,.12)}if(!up&&e.mt0<0){e.jv=8;e.air=1}e.sqz=damp(e.sqz||0,0,8,dt);return true}
 if(mv==='blink'){// 星になって消えて、少しはなれた所に出る
  e.lift=.3+sin(t*2)*.18;if(e.mt0<0){e.mt0=near?1.7:2.8;const a=near?atan2(ux,uz)+rnd(-1.5,1.5):rnd(TAU),x=e.x,z=e.z;for(let r=3;r>.8;r-=.6)if(kidGo(e,e.x+sin(a)*r,e.z+cos(a)*r))break;if(hypot(x-e.x,z-e.z)>.5&&d<30){for(const[a,b]of[[x,z],[e.x,e.z]])fx.burst(a,H(a,b)+1,b,{n:9,c:['#ffd23f','#c79cff','#fff'],sp:3.4,k:2,s:.55,add:1,l:.5,g:0});e.pf=0}}e.pf=damp(e.pf??1,1,7,dt);return true}
 return false}
// 問題が出たら、まっすぐ立つ
function kidStill(e){e.g.scale.setScalar(e.k);e.lift=e.roll=e.pit=e.sqz=0;e.pf=1;e.jy=0;e.jv=0;e.g.rotation.set(0,e.yaw,0);e.g.position.y=e.y}
