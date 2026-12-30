// 主人公の動き・カメラ・なかまの行列
let camera,cam;const _sv=new Vector3();
function groundAt(x,z,y){let g=H(x,z),p=null;for(const q of world.plat){if(y<q.y-.5)continue;if(hypot(x-q.x,z-q.z)<q.r&&q.y>g){g=q.y;p=q}}return{y:g,p}}
function heroUp(dt){const h=hero;h.dcd-=dt;h.coy-=dt;h.buf-=dt;h.inv-=dt;
 if(h.wet>0){h.wet-=dt;h.g.visible=false;if(h.wet<=0){h.g.visible=true;h.x=h.safe[0];h.z=h.safe[1];h.y=H(h.x,h.z)+3;h.vx=h.vz=0;h.vy=2;h.jumps=1;h.scarf.reset(h.x,h.y,h.z);h.sc2.reset(h.x,h.y,h.z);SND.play('pop');fx.burst(h.x,h.y+.8,h.z,{n:14,c:'#bfe9ff',sp:4,k:4,s:.3,l:.6,g:-2})}return}
 if(h.stun>0)h.stun-=dt;const on=!h.lock&&h.stun<=0,ya=cam.yaw,fx0=-sin(ya),fz0=-cos(ya),rx=cos(ya),rz=-sin(ya),mx=on?inp.mx:0,my=on?inp.my:0,dx=fx0*my+rx*mx,dz=fz0*my+rz*mx,ml=min(1,hypot(dx,dz)),fv=G.fever?1.2:1;
 if(on&&inp.jp)h.buf=.14;if(on&&inp.dp&&h.dcd<=0){h.dash=.3;h.dcd=.55;h.glide=false;if(ml>.2)h.yaw=atan2(dx,dz);if(!h.ground)h.vy=max(h.vy,2.5);SND.play('dash');h.sqv=-5;fx.ring(h.x,h.y+.6,h.z,{r0:.4,r1:2.2,d:.35,c:'#fff',a:.5,rx:PI/2,ry:0})}
 if(!h.script){if(h.dash>0){h.dash-=dt;const v=16.5*fv;if(ml>.3)h.yaw+=angD(h.yaw,atan2(dx,dz))*(1-exp(-5*dt));h.vx=sin(h.yaw)*v;h.vz=cos(h.yaw)*v;fx.p({x:h.x+rnd(-.3,.3),y:h.y+rnd(.2,1),z:h.z+rnd(-.3,.3),l:.35,s:.32,c:G.fever?'hsl('+(U.uT.value*400%360|0)+',100%,65%)':'#ffe9a8',add:1})}
  else{const ic=h.ground&&!h.plat&&iceAt(h.x,h.z),k=ic?1.5:h.ground?11:h.glide?3:4.4,sp=(ic?12:h.glide?10.4:8.9)*fv;if(ic&&ml<.2&&hypot(h.vx,h.vz)>3&&rnd()<dt*20)fx.p({x:h.x,y:h.y+.1,z:h.z,l:.4,s:.25,c:'#fff',k:1});h.vx=damp(h.vx,dx*sp,k,dt);h.vz=damp(h.vz,dz*sp,k,dt);if(ml>.12)h.yaw+=angD(h.yaw,atan2(dx,dz))*(1-exp(-13*dt))}
  // 急な坂は壁として扱い、坂にそってすべる
  const v=hypot(h.vx,h.vz);if(v>.1){const ux=h.vx/v,uz=h.vz/v,a=H(h.x+ux*.8,h.z+uz*.8);if(a>h.y+.3&&(a-H(h.x,h.z))/.8>1.12){const gx=H(h.x+.6,h.z)-H(h.x-.6,h.z),gz=H(h.x,h.z+.6)-H(h.x,h.z-.6),gl=hypot(gx,gz)||1,d=(h.vx*gx+h.vz*gz)/gl;if(d>0){h.vx-=gx/gl*d*1.05;h.vz-=gz/gl*d*1.05}}}
  let nx=h.x+h.vx*dt,nz=h.z+h.vz*dt;const T=world.trunk,push=(x,z,r)=>{const a=nx-x,b=nz-z,d=hypot(a,b);if(d<r&&d>.001){nx=x+a/d*r;nz=z+b/d*r}};if(h.y<H(T.x,T.z)+8)push(T.x,T.z,T.r+.5);for(const t of world.trees)if(abs(t.x-nx)<2&&abs(t.z-nz)<2&&h.y<H(t.x,t.z)+1.7*t.s)push(t.x,t.z,.24*t.s+.4);
  if(G.bounds)G.bounds(h,(x,z)=>{nx=x;nz=z},nx,nz);const rr=hypot(nx,nz);if(rr>97){nx*=97/rr;nz*=97/rr}h.x=nx;h.z=nz;
  // ---- 上下の動き ----
  const held=on&&inp.jump;h.held=held?h.held+dt:0;let jumped=false;
  if(h.buf>0&&(h.ground||h.coy>0)){h.vy=12.6;h.ground=false;h.coy=h.buf=0;h.jumps=1;h.held=0;jumped=true;h.sqv=6;SND.play('jump');fx.burst(h.x,h.y+.1,h.z,{n:7,c:'#fff7e0',sp:2.6,flat:1,g:1,s:.34,l:.4,k:1})}
  else if(h.buf>0&&!h.ground&&h.jumps<2){h.vy=11.4;h.buf=0;h.jumps=2;h.held=0;h.glide=false;h.spin=.42;h.sqv=5;SND.play('djump');fx.ring(h.x,h.y+.1,h.z,{r0:.3,r1:1.9,d:.35,c:'#ffe08a'});fx.burst(h.x,h.y,h.z,{n:9,c:['#ffe08a','#fff'],sp:3,k:2,s:.4,l:.5,add:1,g:2})}
  if(h.glide&&!held)h.glide=false;if(!h.ground&&held&&!h.glide&&h.vy<2&&h.held>.15){h.glide=true;SND.play('glide')}
  let up=0;for(const u of world.upd)if(u.on()&&hypot(h.x-u.x,h.z-u.z)<u.r&&h.y<u.top)up=u.v;
  if(up){h.vy=damp(h.vy,up,4,dt);h.ground=false;h.glide=true;h.jumps=1}
  const y0=h.y;if(!h.ground||up){if(!up){if(h.glide)h.vy=damp(h.vy,-1.9,h.vy>0?3:9,dt);else h.vy=max(-36,h.vy-(h.vy>0?(held||h.boost?29:62):41)*(LAY.light?.55:1)*dt)}if(h.vy<0)h.boost=false;h.y+=h.vy*dt}
  const g=groundAt(h.x,h.z,y0);
  if(h.ground){if(y0-g.y>.5&&!(g.p&&g.p.mv)){h.ground=false;h.coy=.12;h.jumps=1;h.vy=0}else{h.y=g.y;h.vy=0}}
  else if(h.y<=g.y&&h.vy<=0&&!up){const im=-h.vy;h.y=g.y;h.ground=true;h.jumps=0;h.glide=false;if(im>5){h.sqv=-min(9,im*.42);SND.play('land',clamp(im/18,.3,1.3));if(im>10)fx.burst(h.x,h.y+.1,h.z,{n:10,c:'#fff3d6',sp:im*.22,flat:1,g:0,s:.4,l:.4,k:1})}h.vy=0}
  h.plat=h.ground?g.p:null;if(h.plat&&h.plat.dx){h.x+=h.plat.dx}
  // 太鼓のジャンプ台
  for(const p of world.pads)if(hypot(h.x-p.x,h.z-p.z)<p.r&&h.y<p.y+.12&&h.y>p.y-1.4){h.y=p.y+.05;h.vy=p.p;h.ground=false;h.jumps=1;h.glide=false;h.boost=true;h.held=0;h.dash=0;p.t=0;h.sqv=9;SND.play(p.lava?'whoosh':'taiko');cam.shake=max(cam.shake,.18);fx.ring(p.x,p.y,p.z,{r0:.8,r1:4,d:.45,c:'#ffd23f'});fx.burst(p.x,p.y,p.z,{n:14,c:['#ffd23f','#ff8a5c'],sp:6,k:2,s:.5,add:1,l:.5})}
  if(h.ground&&!h.plat&&h.y>.75&&slope(h.x,h.z)<.6)h.safe=[h.x,h.z];
  if(h.y<-.35&&H(h.x,h.z)<0){h.wet=.75;h.glide=false;h.ground=false;SND.play('splash');fx.burst(h.x,.1,h.z,{n:22,c:['#ffffff','#bdeaff','#8ad4ff'],sp:6,up:3,g:14,s:.34,l:.7,k:1});fx.ring(h.x,.12,h.z,{r0:.4,r1:3.6,d:.7,c:'#d6f3ff'})}}
 heroPose(dt)}
function heroPose(dt){const h=hero,v=hypot(h.vx,h.vz),air=!h.ground,t=U.uT.value;h.sqv+=(1-h.sq)*230*dt;h.sqv*=exp(-13*dt);h.sq=clamp(h.sq+h.sqv*dt,.55,1.5);if(!air&&v>.5){const p0=h.run;h.run+=v*dt*1.75;if(floor(h.run/PI)!==floor(p0/PI)){SND.play('step');if(v>8)fx.p({x:h.x,y:h.y+.1,z:h.z,vx:rnd(-.6,.6),vy:.9,vz:rnd(-.6,.6),l:.35,s:.3,c:'#fff3d6',k:1,gr:1})}}
 const r=h.run,rs=clamp(v/8,0,1)*(air?0:1);h.g.position.set(h.x,h.y+(air?0:abs(sin(r))*.12*rs),h.z);h.g.rotation.y=h.yaw;h.body.scale.set(1/sqrt(h.sq),h.sq*(1+sin(t*2.6)*.012),1/sqrt(h.sq));
 let rx=air?(h.glide?.12:clamp(-h.vy*.012,-.2,.28)):v*.018;if(h.dash>0)rx=.55;if(h.spin>0){h.spin-=dt;rx+=(1-h.spin/.42)*TAU}h.body.position.y=h.spin>0?.75-.75*cos(rx):0;h.body.rotation.x=h.tum?h.tum:rx;h.body.rotation.z=air?0:sin(r)*.06*rs;h.body.rotation.y=h.tw||0;
 // 手足：走る・ダッシュ（腕をうしろへ）・空中・滑空（右手で傘）・決めポーズ
 const sw=sin(r)*rs,co=cos(r)*rs,k=1-exp(-20*dt);limbs(h,h.glide?[1.3+sin(t*6)*.14,.1,2.5,.3]:h.pose==='go'?[.75,1.1,.4,2.85]:h.dash>0?[.5,-1.25,.5,-1.25]:air?[1.45+sin(t*18)*.18,0,1.45-sin(t*18)*.18,0]:[.1+rs*.2,sw*1.2,.1+rs*.2,-sw*1.2],air?[.55,.03,-.4,.06]:[-sw*1.05,max(0,co)*.09,sw*1.05,max(0,-co)*.09],k);
 // 頭の先：動きに少しおくれてゆれる
 {const cy=cos(h.yaw),sy=sin(h.yaw),f=h.vx*sy+h.vz*cy,l=h.vx*cy-h.vz*sy,ax=clamp(-l*.022,-.2,.2)+sin(t*2.1)*.02,az=clamp(-f*.024,-.26,.2)+(air?clamp(h.vy*.004,-.05,.05):sin(r*2)*.03*rs);h.tvx=(h.tvx+(ax-h.tx)*190*dt)*exp(-10*dt);h.tvz=(h.tvz+(az-h.tz)*190*dt)*exp(-10*dt);h.tx=clamp(h.tx+h.tvx*dt,-.4,.4);h.tz=clamp(h.tz+h.tvz*dt,-.4,.4);h.u.uTip.value.set(h.tx,h.tz)}
 h.ug=damp(h.ug,h.glide?1:0,16,dt);h.um.visible=h.ug>.03;h.um.scale.set(h.ug,.4+.6*h.ug,h.ug);const S=h.K.sh;h.um.position.set(S[0]*DK+.2,h.K.Y(S[1])+.3,.1);h.um.rotation.set(-.08,0,.4+sin(t*3)*.03);for(const c of h.um.children)c.rotation.y+=dt*1.3;
 h.g.updateMatrixWorld(true);_sv.set(...h.nk).applyMatrix4(h.body.matrixWorld);const wn=1+v*.05+(air?.6:0),bc=[h.x,h.z,h.br,h.y+.2,h.y+1.35];h.scarf.up(dt,_sv.x,_sv.y,_sv.z,h.yaw,wn,bc);h.sc2.up(dt,_sv.x,_sv.y-.05,_sv.z,h.yaw+.25,wn*.85,bc);
 const g=groundAt(h.x,h.z,h.y+.2),hh=h.y-g.y;h.sh.visible=h.wet<=0;h.sh.position.set(h.x,g.y+.06,h.z);h.sh.scale.setScalar(clamp(1.05-hh*.035,.45,1.05));h.sh.material.opacity=clamp(.4-hh*.012,.16,.4);h.g.visible=h.wet<=0;h.mt.u.uFlash.value=h.inv>0&&h.stun>0?(sin(t*40)>0?.5:0):0;U.uHero.value.set(h.x,h.y,h.z);if(!G.foc)U.uFoc.value.set(h.x,h.y,h.z)}
// ---------- カメラ：進む方向へ自動でまわる（右スティック・ドラッグ・Q/E で自分でも動かせる） ----------
function makeCam(){camera=new PerspectiveCamera(50,1,.1,900);cam={yaw:0,pitch:.34,dist:10.5,x:hero.x,y:2,z:hero.z,man:0,shake:0,fov:50,mix:0,to:0,k:5,sp:V3(),sl:V3(),p:V3(),l:V3(),ox:0,oy:0,oxT:0,oyT:0,fix:null}}
const _cp=new Vector3(),_cl=new Vector3();
function camUp(dt){const h=hero,w=root.clientWidth,hh=root.clientHeight,por=hh>w,v=hypot(h.vx,h.vz);
 if(!h.lock){if(inp.cx||inp.cy||inp.lx||inp.ly)cam.man=1.6;cam.yaw-=inp.cx*dt+inp.lx;cam.pitch=clamp(cam.pitch+inp.cy*dt+inp.ly,.06,1.15)}cam.man-=dt;
 if(cam.fix){cam.yaw+=angD(cam.yaw,cam.fix.yaw)*(1-exp(-4*dt));cam.pitch=damp(cam.pitch,cam.fix.pitch,4,dt)}
 else if(cam.man<=0&&v>1.5&&!h.lock){const d=angD(cam.yaw,atan2(-h.vx,-h.vz));cam.yaw+=sin(d)*(abs(d)>2.4?.25:1)*clamp(v/9,0,1.3)*1.25*dt;cam.pitch=damp(cam.pitch,h.glide?.46:.33,1.1,dt)}
 cam.dist=damp(cam.dist,(cam.fix?cam.fix.dist:h.glide?12.5:10.4)*(por?1.18:1),2.5,dt);
 cam.x=damp(cam.x,h.x+h.vx*.15,9,dt);cam.z=damp(cam.z,h.z+h.vz*.15,9,dt);const dy=h.y-cam.y;cam.y=damp(cam.y,h.y,h.ground?6:dy>0&&dy<3?2.2:dy<0?9:6,dt);
 const cp=cos(cam.pitch)*cam.dist;let qx=cam.x,qz=cam.z;cam.ck=damp(cam.ck||0,cam.fix&&cam.fix.ck||0,4,dt);if(cam.fix&&cam.fix.ck){cam.qx=cam.fix.cx;cam.qz=cam.fix.cz}if(cam.ck>.01){qx=lerp(qx,cam.qx,cam.ck);qz=lerp(qz,cam.qz,cam.ck)}
 cam.up=damp(cam.up||0,cam.fix&&cam.fix.up||0,3,dt);_cl.set(qx,cam.y+1.35+cam.up,qz);_cp.set(qx+sin(cam.yaw)*cp,cam.y+1.35+cam.up*.4+sin(cam.pitch)*cam.dist,qz+cos(cam.yaw)*cp);let my=max(H(_cp.x,_cp.z),0)+1.1;for(let i=1;i<4;i++){const t=i/4;my=max(my,(H(lerp(_cl.x,_cp.x,t),lerp(_cl.z,_cp.z,t))+.5-_cl.y)/t*1+_cl.y)}_cp.y=max(_cp.y,my);
 cam.mix=damp(cam.mix,cam.to,cam.k,dt);const m=sm(cam.mix);_cp.lerp(cam.sp,m);_cl.lerp(cam.sl,m);
 cam.shake=max(0,cam.shake-dt*1.9);const s=cam.shake*cam.shake*(G.rm?.2:1);_cp.x+=rnd(-1,1)*s;_cp.y+=rnd(-1,1)*s;camera.position.copy(_cp);camera.lookAt(_cl);
 const f=(por?60:50)+(h.dash>0?7:0)+(h.glide?3:0)+(G.fever?3:0);cam.fov=damp(cam.fov,f,5,dt);camera.fov=cam.fov;camera.aspect=w/hh;cam.ox=damp(cam.ox,cam.oxT,5,dt);cam.oy=damp(cam.oy,cam.oyT,5,dt);
 // 問題カードにかくれないように、画面をずらす（fitQ が決める）
 const V=G.asking&&G.vo||[0,0];cam.vx=damp(cam.vx||0,V[0],7,dt);cam.vy=damp(cam.vy||0,V[1],7,dt);const X=cam.ox+cam.vx,Y=cam.oy+cam.vy;if(abs(X)+abs(Y)>.002)camera.setViewOffset(w,hh,-X*w,-Y*hh,w,hh);else camera.clearViewOffset();camera.updateProjectionMatrix()}
function camTo(p,l,k=5,ox=0,oy=0){if(cam.mix<.02){cam.sp.copy(p);cam.sl.copy(l)}cam.goP=p;cam.goL=l;cam.to=1;cam.k=k;cam.oxT=ox;cam.oyT=oy}
function camGo(dt){if(cam.to&&cam.goP){const k=1-exp(-(cam.gk||4.5)*dt);cam.sp.lerp(cam.goP,k);cam.sl.lerp(cam.goL,k)}}
function camFree(k=4){cam.to=0;cam.k=k;cam.oxT=cam.oyT=0}
// ---------- なかまの行列：主人公の通ったあとをついてくる ----------
const hist=[];let histT=0;
function palAdd(e){unmask(e);kidStill(e);e.mode='follow';G.pals.push(e);e.beam&&(e.beam.visible=false)}
function palsUp(dt){const h=hero,L=hist[hist.length-1];if(!L||hypot(h.x-L[0],h.y-L[1],h.z-L[2])>.24){hist.push([h.x,h.y,h.z]);histT=0;if(hist.length>420)hist.shift()}else histT+=dt;const rest=h.ground&&histT>.12;// 主人公が止まったら、なかまも地面におりる
 G.pals.forEach((e,i)=>{let tx,ty,tz,face=null;if(e.mode==='follow'){const r=floor(i/2),k=max(1,hist.length-1-(5+r*4)),p=hist[k]||[h.x,h.y,h.z],o=hist[k-1]||p,vx=p[0]-o[0],vz=p[2]-o[2],l=hypot(vx,vz),s=(i%2?-1:1)*(1.25+r*.34);// 主人公が見えるよう、V字にひらいてついてくる
   if(l>.05){e.sx=-vz/l*s;e.sz=vx/l*s}[tx,ty,tz]=p;tx+=e.sx||0;tz+=e.sz||0}else{tx=e.tx;tz=e.tz;ty=e.ty??groundAt(tx,tz,e.y+2).y;face=e.tf}
  const ox=e.x,oz=e.z,k=e.mode==='follow'?11:6;e.x=damp(e.x,tx,k,dt);e.z=damp(e.z,tz,k,dt);const gy=groundAt(e.x,e.z,ty+.6).y;e.y=damp(e.y,e.mode==='follow'?(rest||ty-gy<.6?gy:ty):ty,rest?9:14,dt);e.k=damp(e.k,e.mode==='follow'?.86:1.02,3,dt);const v=hypot(e.x-ox,e.z-oz)/max(dt,.001);e.ph+=dt*(5+v*1.1);e.jy=max(0,(e.jy||0)+(e.jv||0)*dt);if(e.jy>0||e.jv>0)e.jv-=26*dt;else e.jv=0;
  const hp=v>.6?abs(sin(e.ph))*.22:0;if(v>.8)e.yaw+=angD(e.yaw,atan2(e.x-ox,e.z-oz))*(1-exp(-10*dt));else if(face!=null)e.yaw+=angD(e.yaw,face)*(1-exp(-8*dt));e.g.position.set(e.x,e.y+hp+e.jy,e.z);e.g.rotation.set(0,e.yaw,sin(e.ph)*.09*clamp(v/4,0,1));const q=1+sin(U.uT.value*4+i)*.03+(e.jy>.05?.12:0);e.g.scale.set(e.k/sqrt(q),e.k*q,e.k/sqrt(q));const w=clamp(v/4,0,1),s=sin(e.ph)*w,t=U.uT.value,up=e.jy>.05||G.dance;limbs(e,up?[2.3+sin(t*14+i)*.25,.2,2.3-sin(t*14+i)*.25,.2]:[.08+sin(t*2+i)*.05+w*.2,s*1.1,.08+sin(t*2.2+i)*.05+w*.2,-s*1.1],[-s*.9,0,s*.9,0],1-exp(-14*dt));e.u.uTip.value.set(sin(t*2.3+i*1.7)*.03,-w*.12+sin(e.ph*2)*.03*w)})}
const palsJump=(v=6)=>G.pals.forEach((e,i)=>wait(i*.035).then(()=>{e.jv=v*rnd(.8,1.2)}));
