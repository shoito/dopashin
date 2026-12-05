const $=s=>document.querySelector(s);
const SKEY=CONFIG.storageKey;let D=null;try{D=JSON.parse(localStorage.getItem(SKEY))}catch(e){}
D=Object.assign({xp:0,sk:{},stars:{},ta:0,days:[],total:0,snd:true},D||{});
const save=()=>{try{localStorage.setItem(SKEY,JSON.stringify(D))}catch(e){}};
const TT=CONFIG.titles;
const lvl=x=>Math.floor(Math.sqrt(x/40))+1,need=l=>40*l*l;
const ds=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function streak(){let n=0;const d=new Date();if(!D.days.includes(ds(d)))d.setDate(d.getDate()-1);while(D.days.includes(ds(d))){n++;d.setDate(d.getDate()-1)}return n}
const acc=id=>{const s=D.sk[id];return s&&s.n?s.c/s.n:null};
const starH=n=>[0,1,2].map(i=>`<span class="${i<n?'':'o'}">★</span>`).join('');
function show(id){document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));scrollTo(0,0)}
function home(){const L1=lvl(D.xp);$('#lvN').textContent='Lv.'+L1;$('#lvT').textContent=TT[Math.min(L1-1,TT.length-1)];
 const lo=need(L1-1),hi=need(L1);$('#xpB').style.width=((D.xp-lo)/(hi-lo)*100)+'%';$('#xpTx').textContent=`次のレベルまで ${hi-D.xp} XP`;
 $('#stk').textContent=`連続 ${streak()} 日・合計 ${D.total} 問`;$('#snd').textContent=D.snd?'音 ON':'音 OFF';
 $('#taBest').textContent=D.ta?`自己ベスト ${D.ta} 問`:'まだ記録なし';
 $('#worlds').innerHTML=W.map(w=>`<button class="wd" data-w="${w.id}" style="background:${w.col}"><span><b>${w.name}</b><small>${w.sub}</small></span><span class="stars">${starH(D.stars[w.id]||0)}</span></button>`).join('');
 show('home')}
let AC;function tone(f,d,type='triangle',v=.12,dl=0){if(!D.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
function burst(el){const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,cs=['#ff8a5c','#7aa2ff','#3fd4b4','#c98bff','#ffd23f'];
 for(let i=0;i<14;i++){const s=document.createElement('i');s.className='fx cf';s.style.cssText=`left:${cx}px;top:${cy}px;background:${pick(cs)};--x:${R(-110,110)}px;--y:${R(-120,40)}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),750)}}
function floatT(t,el){const r=el.getBoundingClientRect(),s=document.createElement('span');s.className='fx fl';s.textContent=t;s.style.cssText=`left:${r.left+10}px;top:${r.top-10}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),820)}
let run=null,timer=null;
function wpick(list){const ws=list.map(id=>{const a=acc(id);return a===null?2:.6+3*(1-a)});let r=Math.random()*ws.reduce((a,b)=>a+b,0);for(let i=0;i<list.length;i++){r-=ws[i];if(r<=0)return list[i]}return list[list.length-1]}
function start(mode,wid){const w=W.find(x=>x.id===wid);let pool=w?w.sk:ALL;
 if(mode==='weak')pool=ALL.slice().sort((a,b)=>(acc(a)??.6)-(acc(b)??.6)).slice(0,4);
 run={mode,wid,pool,i:0,n:10,c:0,combo:0,maxc:0,xp:0,miss:[],lv0:lvl(D.xp),done:false};
 clearInterval(timer);if(mode==='ta'){run.end=Date.now()+60000;timer=setInterval(()=>{const left=run.end-Date.now();$('#pg').style.width=Math.max(0,left/600)+'%';$('#cnt').textContent=Math.ceil(Math.max(0,left)/1000)+'秒';if(left<=0)finish()},100)}
 show('play');next()}
function next(){if(run.done)return;if(run.mode!=='ta'&&run.i>=run.n)return finish();
 const id=run.mode==='ta'?pick(run.pool):wpick(run.pool);run.sk=id;run.q=SK[id].g();run.i++;run.t0=Date.now();run.lock=false;
 const q=run.q;document.documentElement.style.setProperty('--c',colOf(id));$('#qt').textContent=SK[id].name;$('#qq').innerHTML=bl(q.q);
 const isO=q.type==='order';$('#ord').hidden=!isO;$('#ch').hidden=isO;$('#oa').className='card oa';
 if(isO){run.sel=[];ord()}else{const long=q.ch.some(c=>c.replace(/<[^>]+>/g,'').length>11);$('#ch').className='choices'+(long?' one':'');
 $('#ch').innerHTML=q.ch.map((c,i)=>`<button data-i="${i}">${c}</button>`).join('')}$('#fb').hidden=true;$('#qc').classList.remove('shake');
 if(run.mode!=='ta'){$('#pg').style.width=((run.i-1)/run.n*100)+'%';$('#cnt').textContent=`${run.i}/${run.n}`}hud()}
function hud(){const c=$('#combo');c.textContent=run.combo>=2?run.combo+' COMBO!':'';c.classList.remove('pop');void c.offsetWidth;if(run.combo>=2)c.classList.add('pop');$('#xpNow').textContent='+'+run.xp+' XP'}
const bl=h=>h.replace(/___/g,'<span class="bl"></span>');
function speak(t,force){if((!D.snd&&!force)||!t)return;try{speechSynthesis.cancel();const m=new SpeechSynthesisUtterance(t);m.lang='en-US';m.rate=.85;speechSynthesis.speak(m)}catch(e){}}
function ord(){const q=run.q;$('#oa').innerHTML=run.sel.length?run.sel.map((w,k)=>`<button class="chip" data-o="${k}">${q.words[w]}</button>`).join(''):'<span class="ph">下の単語を順番にタップ</span>';
 $('#op').innerHTML=q.words.map((w,k)=>run.sel.includes(k)?`<button class="chip used" disabled>${w}</button>`:`<button class="chip" data-p="${k}">${w}</button>`).join('');$('#oc').disabled=run.sel.length!==q.words.length}
function answer(i,btn){if(run.lock||run.done)return;[...$('#ch').children][run.q.ok].classList.add('right');judge(i===run.q.ok,btn)}
function judge(ok,btn){if(run.lock||run.done)return;run.lock=true;const q=run.q;
 const s=D.sk[run.sk]||(D.sk[run.sk]={c:0,n:0});s.n++;D.total++;const ta=run.mode==='ta';
 if(ok){s.c++;run.c++;run.combo++;run.maxc=Math.max(run.maxc,run.combo);const fast=!ta&&Date.now()-run.t0<10000;const g=10+Math.min(run.combo,10)*2+(fast?5:0);run.xp+=g;D.xp+=g;
  btn.classList.add('right');floatT('+'+g+(fast?' はやい！':''),btn);burst(btn);tone(523+run.combo*30,.12);tone(784+run.combo*30,.16,'triangle',.12,.08);
  if(!ta)setTimeout(()=>speak(q.say),250);setTimeout(next,ta?300:(D.snd&&q.say?1600:750))}
 else{btn.classList.add('wrong');run.combo=0;run.miss.push(q);$('#qc').classList.add('shake');tone(150,.3,'sawtooth',.07);
  if(ta)setTimeout(next,1300);else{$('#fbE').innerHTML=`<p>正解は <span class="ok">${q.ansH}</span></p>${q.say&&q.say!==q.ansH&&q.type!=='order'?`<p>${q.say}</p>`:''}<p>${q.exp}</p>`;$('#say').hidden=!q.say;$('#nx').textContent=run.i>=run.n?'結果を見る':'わかった！次へ';$('#fb').hidden=false;setTimeout(()=>{speak(q.say);$('#fb').scrollIntoView({behavior:'smooth',block:'nearest'})},300)}}
 hud();save()}
function finish(){if(run.done)return;run.done=true;clearInterval(timer);const t=ds(new Date());if(!D.days.includes(t))D.days=[...D.days,t].slice(-90);
 let st=0,head,sub;
 if(run.mode==='ta'){const nb=run.c>D.ta;if(nb)D.ta=run.c;head=`${run.c}<small style="font-size:.35em"> 問</small>`;sub=nb?'自己ベスト更新！':`自己ベスト ${D.ta} 問`}
 else{st=run.c>=10?3:run.c>=8?2:run.c>=6?1:0;if(run.wid)D.stars[run.wid]=Math.max(D.stars[run.wid]||0,st);head=`${run.c}<small style="font-size:.35em"> / ${run.n}</small>`;sub=['あと少し！もう一回で★をゲット','★1 クリア！','★2 いい感じ！','★3 パーフェクト！'][st]}
 save();const up=lvl(D.xp)>run.lv0;if(up||st===3){[523,659,784,1047].forEach((f,i)=>tone(f,.18,'triangle',.12,i*.11))}
 $('#resC').innerHTML=`<p class="dg" style="font-size:20px">${run.mode==='ta'?'タイムアップ！':'クリア！'}</p><div class="dg big">${head}</div>${run.mode==='ta'?'':`<div class="stars">${starH(st)}</div>`}<p>${sub}</p><p>最大コンボ ${run.maxc}・獲得 ${run.xp} XP</p>${up?`<span class="lvup">レベルアップ！ Lv.${lvl(D.xp)}</span>`:''}`;
 $('#rev').innerHTML=run.miss.length?`<h2 class="sec">ふりかえり（${run.miss.length}問）</h2>`+run.miss.map((q,k)=>`<div class="card rv">${bl(q.q)}<p>正解：<span class="ok">${q.ansH}</span></p>${q.say&&q.say!==q.ansH&&q.type!=='order'?`<p>${q.say}</p>`:''}<p>${q.exp}</p>${q.say?`<button class="sayb" data-s="${k}">発音を聞く</button>`:''}</div>`).join(''):'<p class="note" style="text-align:center;margin-top:20px">ノーミス！ 罠をすべてかわした。</p>';
 show('result')}
function stats(){const rows=W.map(w=>`<div class="card st"><h2>${w.name}</h2>`+w.sk.map(id=>{const s=D.sk[id],a=acc(id);return `<div class="row"><span>${SK[id].name}</span><div class="bar"><i style="width:${a===null?0:a*100}%;background:${w.col}"></i></div><b>${a===null?'未挑戦':Math.round(a*100)+'%（'+s.n+'）'}</b></div>`}).join('')+'</div>').join('');
 const weak=ALL.filter(id=>D.sk[id]&&D.sk[id].n>=3).sort((a,b)=>acc(a)-acc(b)).slice(0,3).filter(id=>acc(id)<.8);
 $('#stB').innerHTML=`<div class="card st"><h2>まとめ</h2><p class="note" style="margin:0">合計 ${D.total} 問・連続 ${streak()} 日・Lv.${lvl(D.xp)}<br>${weak.length?'苦手候補：'+weak.map(id=>SK[id].name).join('、'):'3問以上といた単元で正答率80%未満のものはありません'}</p></div>`+rows+'<p class="note">（ ）内はといた問題数。正答率が低い単元は「苦手つぶし」で自動的に多めに出ます。</p>';
 $('#reset').textContent='記録をリセット';show('stats')}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.w)return start('world',b.dataset.w);
 if(b.dataset.i!==undefined&&b.parentNode.id==='ch')return answer(+b.dataset.i,b);
 if(b.dataset.p!==undefined){if(!run.lock){run.sel.push(+b.dataset.p);ord()}return}
 if(b.dataset.o!==undefined){if(!run.lock){run.sel.splice(+b.dataset.o,1);ord()}return}
 if(b.dataset.s!==undefined)return speak(run.miss[+b.dataset.s].say,true);
 switch(b.id){case'mTA':start('ta');break;case'mWk':start('weak');break;case'mSt':stats();break;case'nx':next();break;case'say':speak(run.q.say,true);break;case'oc':{const q=run.q;if(run.lock||run.sel.length!==q.words.length)break;$('#oa').innerHTML=bl(cap(run.sel.map(k=>q.words[k]).join(' '))+q.ansH.slice(-1));judge(run.sel.map(k=>q.words[k]).join(' ')===q.toks.join(' '),$('#oa'));$('#oc').disabled=true;break}
 case'quit':clearInterval(timer);try{speechSynthesis.cancel()}catch(e){}run.done=true;home();break;case'again':start(run.mode,run.wid);break;case'home2':case'back':home();break;
 case'snd':D.snd=!D.snd;save();home();break;
 case'reset':if(b.dataset.arm){D={xp:0,sk:{},stars:{},ta:0,days:[],total:0,snd:D.snd};save();delete b.dataset.arm;stats()}else{b.dataset.arm=1;b.textContent='本当に消す？もう一度タップ'}break}});
try{if(/github\.io$|^localhost$|^127\./.test(location.hostname))$('#portal').hidden=false}catch(e){}
home();
