// 画面の上にのせる表示（HUD・問題カード・4つのわざ・ふりかえり・タイトル・ポーズ・結果）
let root,G;const $a=s=>root.querySelector(s);
const ICO={sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#ffd23f"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="#ffd23f" stroke-width="2.4" stroke-linecap="round"/></svg>',moon:'<svg viewBox="0 0 24 24"><path d="M15 3a9 9 0 1 0 6 13A8 8 0 0 1 15 3z" fill="#ffe08a"/></svg>',coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#f0a500"/><circle cx="12" cy="12" r="7.5" fill="#ffd23f"/><path d="M12 7v10" stroke="#f0a500" stroke-width="3" stroke-linecap="round"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.200 4.800 1.500 7L12 17.600 5.700 21.200l1.500-7L2 9.400l7-.8z"/></svg>'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),txt=h=>String(h).replace(/<[^>]+>/g,'');
function uiInit(){root=document.getElementById('isle');if(!root){root=document.createElement('div');root.id='isle';root.className='isle';root.hidden=true;document.body.appendChild(root)}root.hidden=false;root.dataset.in=matchMedia('(pointer:coarse)').matches?'touch':'key';inp.kind=root.dataset.in;
 root.innerHTML=`<canvas class="islec"></canvas><div class="avig"></div><div class="aflash"></div><div class="atz"></div>
<div class="ahud"><div class="iday">${ICO.sun}<div class="apips"></div>${ICO.moon}</div><div class="ahr"><span class="achip acn">${ICO.coin}<b>0</b></span><span class="achip ast"></span><button class="apz" aria-label="ポーズ"><i></i><i></i></button></div></div>
<div class="abhp" hidden><b></b><div></div></div><div class="acombo"></div><div class="atoast" aria-live="polite"></div><div class="aarw" hidden><svg viewBox="0 0 40 40"><path d="M20 4L35 31L20 24L5 31Z"/></svg><b></b></div><div class="ahint" hidden></div><b class="anum" hidden></b>
<div class="aqz"><div class="aq qcard" hidden></div></div><div class="ach" hidden></div><div class="afb" hidden role="dialog" aria-live="assertive"></div><div class="amini" hidden></div><div class="ambt" hidden></div>
<div class="atouch"><div class="ajoy"><i></i></div><button class="abd" aria-label="ダッシュ">ダッシュ</button><button class="abj" aria-label="ジャンプ">ジャンプ</button></div>`;
 $a('.apz').onclick=()=>togglePause();touchInit();addEventListener('keydown',kd,true);addEventListener('keyup',ku,true)}
let toastT=0;function toast(h,t=1.7,cls=''){const e=$a('.atoast');e.innerHTML=h;e.className='atoast on '+cls;toastT=t}
let hintT=0;function hint(h,t=5){const e=$a('.ahint');e.innerHTML=h;e.hidden=false;hintT=t}
function hud(){$a('.acn b').textContent=G.coin;const p=$a('.apips');p.innerHTML=G.pips.map((s,i)=>`<i class="${s}${i===G.cards.length-G.bossN?' bs':''}"></i>`).join('');$a('.ast').innerHTML=world.stars.map(s=>`<i class="${G.star[s.id]?'on':''}">${ICO.star}</i>`).join('');const c=$a('.acombo');c.innerHTML=G.combo>=2?`<b>${G.combo}</b> COMBO`:'';c.classList.toggle('fv',G.fever)}
function pop(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
function floatT(t,x,y,z,cls=''){const v=V3(x,y,z).project(camera);if(v.z>1)return;const e=document.createElement('span');e.className='aflt '+cls;e.textContent=t;e.style.left=(v.x*.5+.5)*root.clientWidth+'px';e.style.top=(-v.y*.5+.5)*root.clientHeight+'px';root.appendChild(e);setTimeout(()=>e.remove(),1100)}
// ---------- 問題と4つのわざ ----------
const btnL=()=>inp.kind==='key'?['↑','←','→','↓']:['X','Y','A','B'];
// 思いうかべてから選ぶ：選択肢は、問題を読むあいだだけふせておく（q.rc＝選択肢を見なくても考えられる問題）。見てから選ぶより、自分で思い出すほうが記憶に残るため
// 短い問題は1.5秒、長い問題でも3秒まで。もう読んだことのある問題（リベンジ）は短くする。4秒では長く感じるという声があった
const holdT=(q,o)=>clamp(1.1+[...txt(q.q)].length*.05,1.5,3)*(o.rv?.7:1);
function ask(q,o={}){return new Promise(res=>{const c=$a('.aq'),a=$a('.ach'),len=max(...q.ch.map(x=>[...txt(x)].length)),big=/class="math"/.test(q.q);
 c.innerHTML=`<div class="qhead"><span class="qtag">${esc(q.tag||'')}</span>${o.badge?`<span class="qbadge">${o.badge}</span>`:''}</div><div class="aqb${q.viz?' hv':''}"><div>${q.q}</div>${q.viz?`<div class="aqv">${q.viz}</div>`:''}</div>`;c.className='aq qcard in'+(big?'':' tx');c.hidden=false;
 a.className='ach '+(len>15?'one':len>8?'grid':'dia')+(q.rc?' hid':'');a.innerHTML=q.ch.map((x,i)=>`<button class="ab ab${i}" data-i="${i}"><em>${btnL()[i]}</em><span>${x}</span></button>`).join('');if(q.rc)a.insertAdjacentHTML('beforeend','<div class="amem"><b>まず、頭の中で答えよう</b><i></i></div>');a.hidden=false;a.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>choose(+b.dataset.i)));root.classList.add('ask');
 const A=G.asking={q,res,t:performance.now(),lock:false,hold:!!q.rc};fitQ();
 if(q.rc){const g=a.querySelector('.amem i');tween(holdT(q,o),t=>{g.style.transform=`scaleX(${t})`}).then(()=>{if(!G||G.asking!==A)return;A.hold=false;a.querySelector('.amem').remove();a.classList.remove('hid');a.classList.add('flip');SND.play('sel')})}})}
// 問題カードと答えのボタンが、どの大きさの画面でも重ならず、スクロールなしで読めるように合わせる。低い画面で図のある問題は、左に問題・右に答え
function fitQ(){const A=G&&G.asking,c=$a('.aq'),a=$a('.ach');if(!A||c.hidden)return;const W=root.clientWidth,H=root.clientHeight,side=H<=480&&W>H&&!!A.q.viz,cut=()=>[...a.querySelectorAll('span')].some(s=>s.scrollWidth>s.clientWidth+1);
 root.classList.toggle('side',side);a.classList.remove('s1','s2','s3');for(const k of ['s1','s2','s3']){if(!cut())break;a.classList.remove('s1','s2');a.classList.add(k)}
 const low=side?H-c.offsetTop-12:a.offsetTop-c.offsetTop-12,lim=min(low,H*.46);c.classList.remove('f1','f2','f3');
 for(const [m,k] of [[side?low:lim,''],[lim,'f1'],[low,''],[low,'f1'],[low,'f2'],[low,'f3']]){c.classList.remove('f1','f2','f3');if(k)c.classList.add(k);c.style.maxHeight=max(96,m)+'px';if(c.scrollHeight<=c.clientHeight+2)break}
 G.vo=side?[.33,-.25]:[0,max(0,(c.offsetTop+c.offsetHeight)/H-.43)*.8]}
function choose(i){const A=G.asking;if(!A||A.lock||A.hold||G.paused)return;const b=$a(`.ach [data-i="${i}"]`);if(!b)return;A.lock=true;const ok=i===A.q.ok;b.classList.add(ok?'right':'wrong');if(!ok)$a(`.ach [data-i="${A.q.ok}"]`).classList.add('right');$a('.ach').classList.add('done');SND.play('sel');
 A.res({i,ok,dt:performance.now()-A.t,pick:txt(A.q.ch[i]),trap:A.q.traps?A.q.traps[i]:null})}
function askHide(){const c=$a('.aq'),a=$a('.ach');c.classList.add('out');a.classList.add('out');root.classList.remove('ask');G.asking=null;setTimeout(()=>{if(G&&!G.asking){c.hidden=true;a.hidden=true}},260)}
// まちがえたとき：正解・動く図・ひとこと（くわしい説明はタップしたときだけ）
function explain(q,r,note){return new Promise(res=>{const f=$a('.afb');f.innerHTML=`<div class="sheet-in"><div class="fbh">${esc(r.head)}</div><p>正解は <span class="ok">${q.ansH}</span></p>${q.evz||`<p class="fbx">${q.exp}</p>`}${r.one||''}${q.evz?`<details class="fbmore"><summary>くわしく</summary><p class="fbx">${q.exp}</p></details>`:''}${note?`<p class="anote">${note}</p>`:''}</div><button class="go" data-ok>わかった！<em class="bk">A</em></button>`;f.className='afb sheet bad';f.hidden=false;f.querySelector('.sheet-in').scrollTop=0;f.querySelector('[data-ok]').onclick=()=>{f.hidden=true;SND.play('ok');res()}})}
function screenEl(html,cls=''){const e=document.createElement('div');e.className='ascr '+cls;e.innerHTML=html;root.appendChild(e);return e}
let pz=null;
function togglePause(v){if(!G||calib||G.st==='title'||G.st==='result')return;const on=v??!G.paused;if(on===G.paused)return;G.paused=on;SND.play('sel');SND.focus(on||!!G.asking);if(!on){pz&&pz.remove();pz=null;G.last=0;return}
 pz=screenEl(`<div class="apn"><h2>ポーズ</h2><button class="go" data-ok data-a="go">つづける<em class="bk">A</em></button><button class="ghost" data-a="snd">音：${SND.on?'オン':'オフ'}</button><button class="ghost" data-a="lite">画質：${['軽い','ふつう','きれい'][G.q]}（切りかえ）</button><button class="ghost" data-a="quit">やめる（今日のうちは続きから遊べる）</button><p class="anote">${inp.kind==='touch'?'左の画面で移動・右の画面で見まわす／ジャンプは押しっぱなしで滑空':'移動：WASD・矢印／ジャンプ・滑空：スペース（長押し）／ダッシュ：Shift／見まわす：Q・E'}</p></div>`,'dim');
 pz.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a==='go')togglePause(false);if(a==='snd'){SND.set(!SND.on);G.api.setSnd(SND.on);e.target.closest('button').textContent='音：'+(SND.on?'オン':'オフ')}if(a==='lite'){setQ((G.q+2)%3);e.target.closest('button').textContent='画質：'+['軽い','ふつう','きれい'][G.q]+'（切りかえ）'}if(a==='quit')G.quit()}}
// ---------- いちばん近い目的地への矢印 ----------
const _pv=new Vector3();
function arrowUp(){const nm=$a('.anum');nm.hidden=!G.num;if(G.num){_pv.set(hero.x,hero.y+2.5,hero.z).project(camera);nm.textContent=G.num;nm.className='anum'+(/−/.test(G.num)?' neg':G.num==='0'?' zero':'');nm.style.left=(_pv.x*.5+.5)*root.clientWidth+'px';nm.style.top=(-_pv.y*.5+.5)*root.clientHeight+'px'}
 const el=$a('.aarw');let t=null,b=1e9;if(G.st==='play'&&!G.night)for(const e of G.foes){if(e.free||e.gone)continue;const d=hypot(e.x-hero.x,e.z-hero.z);if(d<b){b=d;t=e}}else if(G.st==='play'&&G.night&&hero.y<ARENA.h-1){t={x:LIFT.x,y:H(LIFT.x,LIFT.z),z:LIFT.z};b=hypot(t.x-hero.x,t.z-hero.z)}
 if(!t||b<9){el.hidden=true;return}const w=root.clientWidth,h=root.clientHeight;_pv.set(t.x,t.y+2.2,t.z).project(camera);let x=_pv.x,y=_pv.y;const beh=_pv.z>1;if(beh){x=-x;y=-y}
 const inn=!beh&&abs(x)<.84&&abs(y)<.7;if(inn){el.hidden=false;el.classList.add('on');el.style.left=(x*.5+.5)*w+'px';el.style.top=(-y*.5+.5)*h-26+'px';el.querySelector('svg').style.transform='rotate(180deg)'}
 else{const m=max(abs(x)/.86,abs(y)/.66)||1;x/=m;y/=m;if(beh&&abs(y)<.5)y=-.66;el.hidden=false;el.classList.remove('on');el.style.left=(x*.5+.5)*w+'px';el.style.top=(-y*.5+.5)*h+'px';el.querySelector('svg').style.transform=`rotate(${atan2(x*w,y*h)}rad)`}
 el.querySelector('b').textContent=Math.round(b)+'m'}
