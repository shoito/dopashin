// バトル：モヤにとりつかれた島の子に近づくと問題。4つのわざ（＝選択肢）から正しいものを選ぶと、色がもどって仲間になる
// まちがえた問題は「夜のボスの盾」になる → 数分あとの解き直し（まちがえたまま終わらせない）
const waits=[];const wait=t=>new Promise(r=>waits.push({t,r})),tween=(d,f)=>new Promise(r=>waits.push({t:d,d,f,r}));
function waitsUp(dt){for(let i=waits.length-1;i>=0;i--){const w=waits[i];w.t-=dt;if(w.f)w.f(clamp(1-w.t/w.d,0,1));if(w.t<=0){waits.splice(i,1);w.r()}}}
// ---- 色の波 ----
const waves=[];let wi=0;
function wave(x,z,R=22,c='#ffe08a',v=17){const s=wi++%3;waves.push({x,z,r:0,R,v,s});U.uWv.value[s].set(x,z,0,1);U.uWc.value[s].set(c)}
function wavesUp(dt){for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.r+=w.v*dt*(1.25-.75*w.r/w.R);maskPaint(w.x,w.z,w.r,1);const u=U.uWv.value[w.s];if(u.x===w.x&&u.y===w.z){u.z=w.r;u.w=sm((w.R-w.r)/6)*.95}
  for(let k=0;k<(G.q?3:1);k++){const a=rnd(TAU),px=w.x+cos(a)*w.r,pz=w.z+sin(a)*w.r,h=H(px,pz);if(h>.3)fx.p({x:px,y:h+.3,z:pz,vy:rnd(2,4.5),l:rnd(.6,1.1),s:rnd(.25,.55),k:rnd()<.6?2:0,c:['#fff3b0','#ffd23f','#ff9ec4','#9be7ff'][floor(rnd(4))],add:1,g:3})}
  if(w.r>=w.R-.4){u.w=0;waves.splice(i,1)}}}
const HAZE=['#3b2d55','#5a4580','#271f3d'],GOLD=['#fff3b0','#ffd23f','#ffb02e'],PETAL=['#ff9ec4','#ffd3e3','#ffffff'];
// ---- 敵（島の子） ----
// いる場所は日がわり。8通りの組を作り、いちばん歩かずにまわれるものを使う（歩くだけの時間をへらす）
function pickSpots(n,R){const tour=L=>{let{x,z}=SPAWN,d=0;const r=L.slice(),far=p=>hypot(p[0]-x,p[1]-z);while(r.length){const p=r.reduce((a,b)=>far(b)<far(a)?b:a);r.splice(r.indexOf(p),1);d+=far(p);[x,z]=p}return d+hypot(LIFT.x-x,LIFT.z-z)};
 let best=null;for(let k=0;k<8;k++){const sp=SPOTS.slice(1);for(let i=sp.length-1;i>0;i--){const j=floor(R()*(i+1));[sp[i],sp[j]]=[sp[j],sp[i]]}const L=[SPOTS[0],...sp].slice(0,n),d=tour(L);if(!best||d<best.d)best={L,d}}return best.L}
function foesInit(){const R=seedR(G.seed),n=G.cards.length-G.bossN,sp=pickSpots(n,R),gold=1+floor(R()*(n-1));
 G.foes=sp.map(([x,z],i)=>makeMon(G.api.look(G.cards[i]),x,z,G.q,{card:G.cards[i],gold:i===gold,yaw:R()*TAU,i}));for(const e of G.foes){e.u.uMood.value=1;putMask(e,bodyOf(e.L.shape));const s=G.pips[e.i];if(!s)continue;
  // 途中でやめた冒険の続き：助けた子は仲間に、まちがえた子はボスのところにいる
  G.done++;if(s==='ng'){e.gone=true;e.g.visible=false;e.beam.visible=false;G.miss.push({card:e.card,e});continue}
  {const k=G.pals.length,r=floor(k/4),c=(k%4-1.5)*1.7,b=2.6+r*1.6;e.free=true;e.x=hero.x-sin(.6)*b+cos(.6)*c;e.z=hero.z-cos(.6)*b-sin(.6)*c;e.y=H(e.x,e.z)}e.mt.u.uGray.value=0;e.mt.u.uGold.value=e.gold?.85:0;if(e.haze)e.haze.visible=false;palAdd(e);Object.assign(e,{mode:'stage',tx:e.x,tz:e.z,ty:null,tf:.6});maskPaint(e.home[0],e.home[1],23,1)}}
function foesUp(dt){const h=hero,t=U.uT.value;for(const e of G.foes){if(e.free||e.gone||e.busy)continue;e.ph+=dt;const dx=h.x-e.x,dz=h.z-e.z,d=hypot(dx,dz);
  if(e.haze){e.haze.rotation.y+=dt*1.7;e.haze.scale.setScalar(1+sin(t*3+e.i)*.07)}e.beam.visible=d>10&&!G.night;
  if(d<13&&!e.seen){e.seen=1;e.jv=6;SND.play('notice');floatT('！',e.x,e.y+3,e.z,'ex')}
  const mv=kidMove(e,dt,d,dx,dz);if(d<13){e.yaw+=angD(e.yaw,atan2(dx,dz))*(1-exp(-5*dt));if(!mv&&d>3&&G.st==='play'&&hypot(e.x-e.home[0],e.z-e.home[1])<3.4){e.x+=dx/d*1.7*dt;e.z+=dz/d*1.7*dt}}else{e.yaw+=sin(t*.4+e.i*2)*dt*.6}
  e.y=H(e.x,e.z);e.jy=max(0,(e.jy||0)+(e.jv||0)*dt);if(e.jy>0||e.jv>0)e.jv-=24*dt;else e.jv=0;const q=(1+sin(t*3.2+e.i)*.045)*(1-.28*(e.sqz||0)),pf=e.pf??1;e.g.position.set(e.x,e.y+e.jy+(e.lift||0),e.z);e.g.rotation.set(e.pit||0,e.yaw,e.roll||0);e.g.scale.set(e.k/sqrt(q)*pf,e.k*q*(2-pf),e.k/sqrt(q)*pf);if(e.beam)e.beam.position.set(e.x,e.y+7.4,e.z);{const up=e.jy>.05?1.6:0,s=sin(t*2.6+e.i);limbs(e,[.25+up+s*.12,0,.25+up-s*.12,0],[0,0,0,0],1-exp(-12*dt));e.u.uTip.value.set(s*.06,cos(t*1.9+e.i)*.05)}
  if(rnd()<dt*5)fx.p({x:e.x+rnd(-.7,.7),y:e.y+rnd(.3,1.8),z:e.z+rnd(-.7,.7),vy:.9,l:.9,s:.5,c:HAZE[floor(rnd(3))],k:1,gr:.6,g:-1});
  if(G.st==='play'&&h.wet<=0){const hy=h.y-e.y,st=!h.ground&&h.vy<-1&&hy>.7&&d<1.9;if(st||(h.dash>0&&d<2.5&&hy<2.4)||(d<2.3&&hy<1.6)){encounter(e,st||h.dash>0);break}}}}
// 戦う位置へ：主人公の右うしろから、敵を見るカメラ
// 木や提灯がじゃまにならない側（右うしろ／左うしろ）をえらぶ
function blockCost(x,z,x1,z1){let c=0;const vx=x1-x,vz=z1-z,L=vx*vx+vz*vz,f=(a,b,r,w)=>{const t=clamp(((a-x)*vx+(b-z)*vz)/L,0,1),d=hypot(a-x-vx*t,b-z-vz*t);if(d<r)c+=(r-d)/r*w*(1.4-t)};for(const t of world.trees)if(abs(t.x-x)<12&&abs(t.z-z)<12)f(t.x,t.z,1.9*t.s,3);for(const l of world.lan)f(l.px,l.z,1.5,2);f(world.trunk.x,world.trunk.z,3,4);c+=max(0,H(x,z)-hero.y-1.2)*2;return c}
function duelCam(e,ux,uz,k=1,look=1){const por=root.clientHeight>root.clientWidth,hx=e.x-ux*3.5*k,hz=e.z-uz*3.5*k,s=por?1.5:1;let best=null;for(const sd of[1,-1])for(const w of[3.1,1.9,4.6])for(const b of[4.2,3]){const x=hx-ux*b*k*s-uz*sd*w*k,z=hz-uz*b*k*s+ux*sd*w*k,c=blockCost(x,z,e.x,e.z)+(sd<0?.15:0)+abs(w-3.1)*.08+(4.2-b)*.12;if(!best||c<best.c)best={x,z,c,sd}}
 const p=V3(best.x,e.y+2.5*k*s,best.z);p.y=max(p.y,H(p.x,p.z)+.8);camTo(p,V3(lerp(hx,e.x,.62),e.y+1.1*k*look,lerp(hz,e.z,.62)),7,por?0:-.13,por?.02:.1);cam.gk=6;G.foc=1;U.uFoc.value.set(e.x,e.y+(k>1?2:0),e.z);return best.sd}
async function encounter(e,sen){G.st='battle';hintT=0;$a('.ahint').hidden=true;e.busy=true;kidStill(e);const h=hero;h.lock=h.script=true;h.dash=0;h.glide=false;let dx=e.x-h.x,dz=e.z-h.z;const d=hypot(dx,dz)||1,ux=d>.3?dx/d:sin(h.yaw),uz=d>.3?dz/d:cos(h.yaw);SND.play('enc');SND.focus(true);
 const sd=duelCam(e,ux,uz),x0=h.x,z0=h.z,y0=h.y,hx=e.x-ux*3.5,hz=e.z-uz*3.5,y1=H(hx,hz);h.yaw=atan2(ux,uz);e.beam.visible=false;const ey=e.yaw,ty=ey+angD(ey,atan2(-ux,-uz));
 G.pals.forEach((p,i)=>{const r=floor(i/4),l=(i%4)-1.5;p.mode='stage';p.tx=hx-ux*(1.7+r*1.3)+uz*sd*(3+(l+1.5)*1.3);p.tz=hz-uz*(1.7+r*1.3)-ux*sd*(3+(l+1.5)*1.3);p.ty=null;p.tf=h.yaw});
 if(sen){SND.play('hit',.5);e.sq=.6;floatT('先制！ ごほうび2倍',e.x,e.y+2.6,e.z,'gd')}
 await tween(.34,t=>{const k=sm(t);h.x=lerp(x0,hx,k);h.z=lerp(z0,hz,k);h.y=lerp(y0,y1,k)+sin(k*PI)*(sen?1.6:.7);h.ground=k>=1;e.yaw=lerp(ey,ty,k);e.g.rotation.y=e.yaw;if(e.beam)e.beam.visible=false});h.y=y1;h.ground=true;h.vx=h.vz=h.vy=0;h.sqv=-4;
 const q=G.api.q(e.card);await wait(.12);const r=await ask(q,{badge:e.gold?'✨ 金の子':sen?'先制 ×2':''});const g=G.api.grade(e.card,q,r);e.duel={ux,uz,hx,hz};
 if(r.ok)await win(e,q,g,sen);else await lose(e,q,g);
 G.foc=0;h.lock=h.script=false;G.pals.forEach(p=>{p.mode='follow'});G.st='play';e.busy=false;dayStep()}
// 攻撃のしかたは、コンボがのびるほど派手になる
async function strike(e,c,k=1){const h=hero,{ux,uz,hx,hz}=e.duel,y0=h.y,big=c>=5,mid=c>=3,ex=e.x-ux*1.15*k,ez=e.z-uz*1.15*k,eh=e.y;h.pose='go';h.sqv=-7;await wait(.13);SND.play('whoosh');h.sqv=8;
 const d=big?.42:mid?.3:.17;await tween(d,t=>{h.x=lerp(hx,ex,t);h.z=lerp(hz,ez,t);h.y=lerp(y0,eh+(k>1?2.2:.3),t)+(big?sin(t*PI)*4.2*k:mid?sin(t*PI)*1.9*k:sin(t*PI)*.4);h.body.rotation.x=0;h.tum=mid?t*TAU*(big?2:1):.7;for(let i=0;i<2;i++)fx.p({x:h.x+rnd(-.3,.3),y:h.y+rnd(.1,1.1),z:h.z+rnd(-.3,.3),l:.4,s:big?.7:.45,k:big?2:0,c:G.fever?'hsl('+floor(rnd(360))+',100%,68%)':GOLD[floor(rnd(3))],add:1})});h.tum=0;
 SND.play('hit',big?1.3:1);cam.shake=max(cam.shake,big?.75:mid?.55:.42);const y=e.y+1.1*k;fx.burst(e.x,y,e.z,{n:big?34:20,c:GOLD,sp:big?13:9,k:2,s:big?.95:.65,add:1,l:.6,g:4});fx.ring(e.x,y,e.z,{r0:.4,r1:big?7*k:4.4*k,d:.4,c:'#fff',rx:PI/2,ry:0});fx.ring(e.x,e.y+.2,e.z,{r0:.4,r1:big?8*k:5*k,d:.5,c:'#ffd23f'});rumble(big?1:.7,.6,big?220:130);G.ts=.06;G.tsT=big?.13:.085;flash(big?.4:.2)}
function flash(a){if(G.rm)a*=.3;const f=$a('.aflash');f.style.transition='none';f.style.opacity=a;void f.offsetWidth;f.style.transition='opacity .3s';f.style.opacity=0}
async function win(e,q,g,sen){askHide();const h=hero;G.combo=g.combo;await strike(e,g.combo);unmask(e,1);SND.focus(false);SND.play('good',g.combo);if(g.fever&&!G.fever){G.fever=true;SND.play('fever');toast('🔥 FEVER！',1.6,'fv')}SND.heat(g.combo);hud();pop($a('.acombo'));floatT('+'+g.xp+' XP',e.x,e.y+2.6,e.z,'xp');if(g.fast)floatT('はやい！',e.x+1,e.y+1.7,e.z,'gd');
 e.mt.u.uFlash.value=1;const hz=e.haze;for(let i=0;i<22;i++)fx.burst(e.x,e.y+1,e.z,{n:1,c:HAZE,sp:8,k:1,s:.75,l:.7,g:-2,gr:.8});const {ux,uz}=e.duel,bx=h.x,bz=h.z,by=h.y,tx=e.x-ux*2.7,tz=e.z-uz*2.7,ey=H(tx,tz);
 wave(e.x,e.z,23,e.gold?'#ffd23f':'#ffe9a8');SND.play('wave',g.combo);prog(e,'ok');palsJump(7);
 const cn=(e.gold?24:8)*(sen?2:1);coinBurst(e.x,e.y+1,e.z,cn);if(e.gold)toast('✨ 金の子を見つけた！ コイン +'+cn,1.8,'gd');
 await tween(.62,t=>{const k=sm(t*1.5);h.x=lerp(bx,tx,k);h.z=lerp(bz,tz,k);h.y=lerp(by,ey,k)+sin(k*PI)*1.3;e.mt.u.uFlash.value=max(0,1-t*2.6);e.mt.u.uGray.value=1-sm(t*1.4);e.mt.u.uGold.value=e.gold?sm(t*1.4)*.85:0;if(hz){hz.scale.setScalar(1+t*2.4);hz.material.opacity=.62*(1-t)}e.g.position.y=e.y+sin(t*PI)*2.3;e.g.rotation.y=e.yaw+sm(t)*TAU*2;const q2=1+.25*sin(t*PI);e.g.scale.set(e.k/sqrt(q2),e.k*q2,e.k/sqrt(q2))});if(hz)hz.visible=false;h.pose='';h.y=ey;h.ground=true;h.sqv=-4;e.free=true;e.jv=5;mood(e,3,3.2);mood(h,3,1.6);SND.play('pal');
 fx.burst(e.x,e.y+1.6,e.z,{n:12,c:PETAL,sp:3,k:3,s:.34,l:1.6,g:1.4,dr:1.6});const nw=G.api.pal(e.card);toast(`<b>${esc(e.L.name)}</b> が仲間になった！${nw?'<i>NEW</i>':''}`,1.5);palAdd(e);camFree(5);await wait(.12)}
async function lose(e,q,g){const h=hero,{ux,uz,hx,hz}=e.duel;await wait(.5);askHide();G.combo=0;G.fever=false;SND.heat(0);SND.play('bad');hud();e.jv=7;for(let i=0;i<10;i++)fx.burst(e.x-ux*.8,e.y+1,e.z-uz*.8,{n:2,c:HAZE,sp:6,k:1,s:.8,l:.6,g:-1,gr:1});cam.shake=max(cam.shake,.3);
 const bx=hx-ux*1.8,bz=hz-uz*1.8,y0=h.y,y1=H(bx,bz);await tween(.5,t=>{h.x=lerp(hx,bx,t);h.z=lerp(hz,bz,t);h.y=lerp(y0,y1,t)+sin(t*PI)*1.5;h.tum=-t*TAU;e.haze&&e.haze.scale.setScalar(1+t*.35)});h.tum=0;h.y=y1;h.sqv=-6;
 await explain(q,g,G.miss.length?'🌙 この問題は、夜のボスのところへ。あとで取り返そう！':'🌙 この子はボスにつれていかれる。夜に同じ問題を解けば、取り返せる（ごほうび2倍）');SND.focus(false);
 // モヤのかけらになって、ボスの山へ飛んでいく
 prog(e,'ng');G.miss.push({card:e.card,e});SND.play('shard');e.beam&&(e.beam.visible=false);const first=G.miss.length===1,B=G.boss;
 if(first){camTo(V3(e.x+(e.x-B.x)*.12+4,e.y+7,e.z+16),V3(B.x,B.y+2,B.z),2.4);cam.gk=2}else camFree(4);
 e.gone=true;// 飛んでいるあいだに、もう一度ぶつかって同じ問題が出ないように
 const fly=flyOff(e,first?1.5:1.1);
 if(first){await fly;await wait(.35);camFree(3)}else await wait(.1)}
function flyOff(e,d){const B=G.boss,x0=e.x,yy=e.y+1,z0=e.z;return tween(d,t=>{const k=t*t*(3-2*t);e.x=lerp(x0,B.x,k);e.z=lerp(z0,B.z,k);const y=lerp(yy,B.y+5,k)+sin(k*PI)*14;e.g.position.set(e.x,y,e.z);e.g.scale.setScalar(e.k*(1-k*.75));e.g.rotation.y+=.4;for(let i=0;i<3;i++)fx.p({x:e.x+rnd(-.4,.4),y:y+rnd(0,1),z:e.z+rnd(-.4,.4),l:.8,s:.6,c:i?'#b06bff':'#4a3a63',add:!!i,k:i?0:1})}).then(()=>{e.g.visible=false;B.pow=min(1.35,(B.pow||1)+.05);B.hit=1;SND.play('roar');fx.burst(B.x,B.y+4,B.z,{n:20,c:['#b06bff','#4a3a63'],sp:8,s:.8,k:1,l:.8,g:-1})})}
// 進みぐあい（pips）：ok 1回で正解／ng まちがえて、いまはボスの盾／gp 取り返した／xx 2回まちがえて明日へ。1問ごとに保存する
function keep(){G.api.keep({s:[...G.pips],w:Math.round(G.walk),c:G.coin})}
function prog(e,s){G.pips[G.cards.indexOf(e.card)]=s;G.done++;hud();keep()}
// 島の昼は、答えた数でも、歩いた時間でもすぎていく。歩きまわれるのは昼に3分（はじめての日だけ5分）、夜はボスのところまで1分（問題・ほこら・演出の時間は数えない）
// 日がくれたら、のこりの子はボスのところへ行く。問題はへらさず、歩く時間だけに上限をつける
const DAYLEN=180,DAYLEN1=300,NIGHTLEN=60;
function dayStep(){const n=G.cards.length-G.bossN;G.dayT=max(G.dayT,min(.86,G.done/n*.86));SND.song(G.eve?'eve':'day');if(G.done>=n&&!G.night)nightFall()}
function dayTime(dt){const h=hero;if(G.st!=='play'||h.lock)return;if(G.night){G.nw+=dt;if(G.nw>NIGHTLEN&&h.wet<=0&&h.y<ARENA.h-1)carry();return}
 const len=G.api.save.n?DAYLEN:DAYLEN1;G.walk+=dt;G.dayT=max(G.dayT,min(.86,G.walk/len*.86));if(!G.noon&&G.dayT>.34){G.noon=1;toast('☀️ 昼になった',1.6)}
 if(!G.eve&&G.dayT>.6){G.eve=1;SND.song('eve');toast('🌇 夕方になった。のこり '+G.foes.filter(e=>!e.free&&!e.gone).length+' 体',1.8)}
 if(G.walk>len&&h.wet<=0&&h.ground)sunset()}
async function sunset(){const h=hero,L=G.foes.filter(e=>!e.free&&!e.gone);if(!L.length)return nightFall();G.st='cut';h.lock=true;h.vx=h.vz=0;h.glide=false;toast('🌙 日がくれた。のこりの子は、ボスのところへ……',2.6);SND.play('notice');
 await Promise.all(L.map(async(e,k)=>{e.gone=true;e.beam.visible=false;G.late.push({card:e.card,e});await wait(.3+k*.18);SND.play('shard');await flyOff(e,1.3)}));keep();await nightFall()}
// 夜に道にまよったら、風がボスのところまで運んでくれる
async function carry(){const h=hero;G.st='cut';h.lock=h.script=true;h.glide=false;h.vx=h.vz=0;toast('🌀 風が、ボスのところまで運んでくれた！',2.2);SND.play('whoosh');await hopTo(ARENA.x,ARENA.h,ARENA.z+ARENA.r-3.4,2,13);h.lock=h.script=false;h.jumps=0;G.st='play'}
// 夜になる：道の提灯が順番にともり、ボスが目をさます
async function nightFall(){G.st='cut';hero.lock=true;await wait(.7);SND.song(null);G.dayT=1;toast('🌙 夜になった……',2.4);await wait(1.5);const B=G.boss;const L=world.lan.map((l,i)=>({l,i})).sort((a,b)=>a.l.ord-b.l.ord);L.forEach(({l,i},k)=>wait(k*.15).then(()=>lampOn(i,k)));
 {const x=LIFT.x+6,z=LIFT.z+43;camTo(V3(x,max(15,H(x,z)+7),z),V3(ARENA.x,7,ARENA.z+16),2)}cam.gk=1.6;await wait(2.3);B.awake=true;SND.play('roar');cam.shake=.6;camTo(V3(B.x+3,B.y+7,B.z+21),V3(B.x,B.y+4.4,B.z),2.6);cam.gk=2.2;await wait(1.7);G.night=true;world.lift.value=0;tween(1,t=>{world.lift.value=t});camFree(2);hero.lock=false;G.st='play';SND.song('eve');toast('提灯の道をたどって、風の柱へ！',2.8)}
function lampOn(i,k=0){const l=world.lan[i];if(l.on)return;l.on=1;world.lamp.setColorAt(i,_c.set('#ffb648'));world.lamp.instanceColor.needsUpdate=true;litPaint(l.x,l.z,i<world.lan.length-8?7.5:9,i<world.lan.length-8?.85:.5);SND.play('lamp',k);fx.burst(l.x,l.y,l.z,{n:7,c:GOLD,sp:2,k:2,s:.4,add:1,l:.6,g:1})}
// ---- コインとかくし星（星は島ごとに3つ。見つけた記録も島ごと） ----
const starN=()=>world.stars.filter(s=>G.star[s.id]).length;
function coinBurst(x,y,z,n){for(let i=0;i<n;i++){const j=world.coinN+((world.cb=(world.cb||0)+1)%60),c=world.coins[j];Object.assign(c,{on:true,x,y,z,fly:.35+i*.03,vx:rnd(-6,6),vy:rnd(6,11),vz:rnd(-6,6),j})}}
let cs=0,csT=0;const _cm=new Matrix4();
function coinsUp(dt){const h=hero,W=world,R=G.fever?5.2:2.1;let up=false;csT-=dt;if(csT<=0)cs=0;const hy=h.y+.8;for(let i=0;i<W.coins.length;i++){const c=W.coins[i];if(!c.on)continue;let dx=h.x-c.x,dy=hy-c.y,dz=h.z-c.z;const d2=dx*dx+dy*dy+dz*dz;
  if(c.fly>0){c.fly-=dt;c.vy-=22*dt;c.x+=c.vx*dt;c.y=max(H(c.x,c.z)+.5,c.y+c.vy*dt);c.z+=c.vz*dt;_cm.makeTranslation(c.x,c.y,c.z);W.coinM.setMatrixAt(i,_cm);up=true;if(c.fly<=0)c.hom=true;continue}
  if(c.hom||d2<R*R){const d=sqrt(d2)||1;c.hom=true;c.sp=min(34,(c.sp||9)+dt*46);if(d<1){c.on=c.hom=false;c.sp=0;_cm.makeScale(0,0,0);W.coinM.setMatrixAt(i,_cm);up=true;G.coin++;SND.play('coin',cs);cs=min(10,cs+1);csT=.9;fx.burst(c.x,c.y,c.z,{n:5,c:GOLD,sp:3,k:2,s:.42,add:1,l:.4});$a('.acn b').textContent=G.coin;pop($a('.acn'));continue}
   c.x+=dx/d*c.sp*dt;c.y+=dy/d*c.sp*dt;c.z+=dz/d*c.sp*dt;_cm.makeTranslation(c.x,c.y,c.z);W.coinM.setMatrixAt(i,_cm);up=true}}
 if(up)W.coinM.instanceMatrix.needsUpdate=true;
 for(const s of W.stars){const got=G.star[s.id];s.m.rotation.y+=dt*2.2;s.m.position.y=s.y+sin(U.uT.value*2.2+s.x)*.14;s.m.material.u.uGray.value=got?.75:0;if(rnd()<dt*4)fx.p({x:s.x+rnd(-.9,.9),y:s.y+rnd(-.7,.9),z:s.z+rnd(-.9,.9),l:.8,s:.5,k:2,c:'#ffe08a',add:1,vy:.5});
  if(!s.hit&&hypot(h.x-s.x,h.y+.8-s.y,h.z-s.z)<1.6){s.hit=1;s.m.visible=false;SND.play('star');fx.burst(s.x,s.y,s.z,{n:36,c:GOLD,sp:9,k:2,s:.9,add:1,l:1,g:3});fx.ring(s.x,s.y,s.z,{r0:.4,r1:6,d:.6,c:'#ffd23f',rx:PI/2});if(!got){G.star[s.id]=1;G.api.star(s.id);toast('⭐ かくし星を見つけた！ '+starN()+' / 3',2.4,'gd')}else toast('⭐ もう見つけた星',1.2);G.coin+=10;hud();maskPaint(s.x,s.z,9,1)}}}
