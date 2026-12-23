// 入力：タッチ・キーボード・ゲームコントローラー（Switch の Joy-Con / Pro コントローラーなど）
// 使うのはスティック1本と4つのボタンだけ（Joy-Con 1本の横持ちでも遊べるように）
const inp={mx:0,my:0,cx:0,cy:0,jump:false,jp:false,dp:false,kind:'touch',pad:null,swap:false};
const keys=new Set();let joy=null,look=null,padPrev=[],tJump=false,lookDX=0,lookDY=0;
// 答えの4つの位置：0=上(X) 1=左(Y) 2=右(A) 3=下(B)。標準のボタン番号は 下=0 右=1 左=2 上=3
const POSBTN=[3,2,1,0];
function setKind(k){if(inp.kind!==k){inp.kind=k;root.dataset.in=k;root.querySelectorAll('.ach .ab em').forEach((e,i)=>{e.textContent=btnL()[i]})}}
function onKey(e,d){if(root.hidden)return;const c=e.code;if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(/^(Arrow|Space|Key|Digit|Numpad|Shift|Enter|Escape|Tab)/.test(c)){if(c!=='Tab')e.preventDefault();e.stopPropagation()}if(!d){keys.delete(c);return}if(e.repeat)return;keys.add(c);setKind('key');SND.init();
 if(calib)return;if(c==='Escape'||c==='KeyP'){togglePause();return}
 if(G.asking&&!G.asking.lock){const i={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Numpad1:0,Numpad2:1,Numpad3:2,Numpad4:3,ArrowUp:0,ArrowLeft:1,ArrowRight:2,ArrowDown:3,KeyX:0,KeyY:1,KeyA:2,KeyB:3}[c];if(i!==undefined){choose(i);return}}
 if(c==='Enter'||c==='Space'){if(pressOk())return}
 if(c==='Space'||c==='KeyZ')inp.jp=true;if(/^Shift|KeyX|KeyJ|KeyK/.test(c))inp.dp=true}
const kd=e=>onKey(e,1),ku=e=>onKey(e,0);
// 決定ボタン：画面に出ている「わかった！」「はじめる」などを押す
function pressOk(){const b=[...root.querySelectorAll('[data-ok]')].filter(x=>x.offsetParent&&!x.disabled).pop();if(b){b.click();return true}return false}
// ---- コントローラー ----
let calib=null;
function padPoll(){let ps=[];try{ps=[...(navigator.getGamepads?.()||[])]}catch(e){}const p=ps.find(x=>x&&x.connected&&x.axes.length>=2&&x.buttons.length>=4)||null;if(!p){if(inp.pad){inp.pad=null;inp.pmx=inp.pmy=0}return}
 const down=i=>!!(p.buttons[i]&&p.buttons[i].pressed),edge=i=>down(i)&&!padPrev[i],dz=v=>abs(v)<.16?0:(v-Math.sign(v)*.16)/.84;
 if(!inp.pad||inp.pad!==p.id){inp.pad=p.id;padPrev=p.buttons.map(b=>b.pressed);let m={};try{m=JSON.parse(localStorage.getItem('dopa-pad')||'{}')}catch(e){}if(p.id in m)inp.swap=!!m[p.id];else startCalib(p.id);SND.play('ok');toast('🎮 コントローラーがつながった！');return}
 const any=p.buttons.some((b,i)=>b.pressed&&!padPrev[i])||hypot(p.axes[0],p.axes[1])>.4;if(any){setKind('pad');SND.init()}
 const f=i=>inp.swap?[1,0,3,2][i]:i;// i=位置（下0 右1 左2 上3）→ 実際の番号
 if(calib){const i=[0,1,2,3].find(edge);if(i!==undefined){if(i<2){inp.swap=i===0;let m={};try{m=JSON.parse(localStorage.getItem('dopa-pad')||'{}');m[p.id]=inp.swap;localStorage.setItem('dopa-pad',JSON.stringify(m))}catch(e){}endCalib()}else calib.el.classList.add('no')}padPrev=p.buttons.map(b=>b.pressed);return}
 inp.pmx=dz(p.axes[0])+(down(15)?1:0)-(down(14)?1:0);inp.pmy=-dz(p.axes[1])+(down(12)?1:0)-(down(13)?1:0);inp.pcx=p.axes.length>3?dz(p.axes[2]):0;inp.pcy=p.axes.length>3?dz(p.axes[3]):0;inp.pj=down(f(0))||down(f(1));
 if(G.asking&&!G.asking.lock){for(let k=0;k<4;k++)if(edge(f(POSBTN[k]))){choose(k);break}}
 else{let used=false;if(edge(f(1))||edge(f(0)))used=pressOk();if(!used){if(edge(f(0))||edge(f(1)))inp.jp=true;if(edge(f(2))||edge(f(3)))inp.dp=true}}
 if(edge(9)||edge(8))togglePause();padPrev=p.buttons.map(b=>b.pressed)}
function startCalib(id){const el=document.createElement('div');el.className='ascr acal';el.innerHTML='<div class="apn"><p class="acalh">🎮 コントローラーがつながった！</p><div class="acalb"><i class="t"></i><i class="l"></i><i class="r">A</i><i class="b"></i></div><p><b>いちばん右のボタン</b>をおしてね</p><button class="ghost" data-nocal>コントローラーを使わない</button></div>';root.appendChild(el);el.querySelector('[data-nocal]').onclick=()=>{inp.swap=false;endCalib()};calib={id,el}}
function endCalib(){if(calib){calib.el.remove();calib=null;SND.play('good',3)}}
// ---- タッチ ----
// ふるえ（対応するコントローラー・Android のみ）
function rumble(s,w,ms){try{if(inp.kind==='pad'){const p=[...(navigator.getGamepads?.()||[])].find(x=>x&&x.id===inp.pad);p?.vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:s,weakMagnitude:w})?.catch?.(()=>{})}else if(inp.kind==='touch')navigator.vibrate?.(ms*.6)}catch(e){}}
function touchInit(){const z=$a('.atz'),st=$a('.ajoy'),nb=$a('.ajoy i'),JR=58;
 z.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;SND.init();setKind(e.pointerType==='touch'||e.pointerType==='pen'?'touch':inp.kind==='touch'?'key':inp.kind);try{z.setPointerCapture(e.pointerId)}catch(x){}
  if(e.pointerType!=='mouse'&&e.clientX<innerWidth*.5&&!joy){joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};st.style.left=e.clientX+'px';st.style.top=e.clientY+'px';st.classList.add('on')}else if(!look)look={id:e.pointerId,x:e.clientX,y:e.clientY}});
 z.addEventListener('pointermove',e=>{if(joy&&e.pointerId===joy.id){let dx=e.clientX-joy.x,dy=e.clientY-joy.y;const l=hypot(dx,dy);if(l>JR){joy.x+=dx*(1-JR/l);joy.y+=dy*(1-JR/l);dx*=JR/l;dy*=JR/l;st.style.left=joy.x+'px';st.style.top=joy.y+'px'}joy.dx=dx/JR;joy.dy=dy/JR;nb.style.transform=`translate(${dx}px,${dy}px)`}
  else if(look&&e.pointerId===look.id){lookDX+=e.clientX-look.x;lookDY+=e.clientY-look.y;look.x=e.clientX;look.y=e.clientY}});
 const end=e=>{if(joy&&e.pointerId===joy.id){joy=null;st.classList.remove('on');nb.style.transform=''}if(look&&e.pointerId===look.id)look=null};z.addEventListener('pointerup',end);z.addEventListener('pointercancel',end);
 const bt=(s,d,u)=>{const b=$a(s);b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}SND.init();setKind(e.pointerType==='mouse'?inp.kind:'touch');b.classList.add('on');d()});const x=()=>{b.classList.remove('on');u&&u()};b.addEventListener('pointerup',x);b.addEventListener('pointercancel',x)};
 bt('.abj',()=>{inp.jp=true;tJump=true},()=>{tJump=false});bt('.abd',()=>{inp.dp=true})}
function readInput(){padPoll();const k=c=>keys.has(c)?1:0;let mx=k('ArrowRight')+k('KeyD')-k('ArrowLeft')-k('KeyA'),my=k('ArrowUp')+k('KeyW')-k('ArrowDown')-k('KeyS');if(joy){const l=hypot(joy.dx,joy.dy);if(l>.18){mx+=joy.dx;my-=joy.dy}}if(inp.pad){mx+=inp.pmx||0;my+=inp.pmy||0}if(inp.bot){const b=inp.bot,ya=cam.yaw;mx=b.x*cos(ya)-b.z*sin(ya);my=-b.x*sin(ya)-b.z*cos(ya)}const l=hypot(mx,my);if(l>1){mx/=l;my/=l}inp.mx=mx;inp.my=my;// bot は自動テスト用
 inp.jump=!!((inp.bot&&inp.bot.j)||k('Space')||k('KeyZ')||tJump||(inp.pad&&inp.pj));inp.cx=(inp.pad?inp.pcx||0:0)*2.6+k('KeyE')*2-k('KeyQ')*2;inp.cy=(inp.pad?inp.pcy||0:0)*1.4;inp.lx=lookDX*.0052;inp.ly=lookDY*.0036;lookDX=lookDY=0}
