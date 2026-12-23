// 音：効果音と音楽はすべてその場で合成する（音声ファイルなし）
// 考えている間は音楽がこもって静かになり、正解した瞬間に開く（考えるじゃまをしないため）
const SND=(()=>{let ac=null,out,mus,mlp,sfx,noise,on=true,timer=0,song=null,step=0,next=0,heat=0,focus=0;
 const F=n=>440*2**((n-69)/12);
 function init(){if(ac){if(ac.state!=='running')ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  const cp=ac.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=5;cp.connect(ac.destination);out=ac.createGain();out.gain.value=on?.9:0;out.connect(cp);mlp=ac.createBiquadFilter();mlp.type='lowpass';mlp.frequency.value=15000;mus=ac.createGain();mus.gain.value=.34;mus.connect(mlp);mlp.connect(out);sfx=ac.createGain();sfx.gain.value=.8;sfx.connect(out);
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;timer=setInterval(tick,30)}
 // 1つの音：f→to へ音の高さがすべり、d 秒で消える
 function b(f,d,o={}){if(!ac||!on)return;const t=(o.t??ac.currentTime)+(o.at||0),s=ac.createOscillator(),g=ac.createGain();s.type=o.w||'triangle';s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(max(20,o.to),t+(o.gl||d));if(o.vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=o.vib;lg.gain.value=f*(o.vd||.03);l.connect(lg).connect(s.frequency);l.start(t);l.stop(t+d+.05)}
  const v=o.v??.2,a=o.a??.004;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);if(o.hold)g.gain.setValueAtTime(v,t+a+o.hold);g.gain.exponentialRampToValueAtTime(.0001,t+d);let n=s;if(o.lp){const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=o.lp;s.connect(q);n=q}n.connect(g).connect(o.bus||sfx);s.start(t);s.stop(t+d+.03)}
 function nz(d,o={}){if(!ac||!on)return;const t=(o.t??ac.currentTime)+(o.at||0),s=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();s.buffer=noise;s.loop=true;q.type=o.f||'bandpass';q.Q.value=o.q??1;q.frequency.setValueAtTime(o.a0||1200,t);if(o.a1)q.frequency.exponentialRampToValueAtTime(o.a1,t+d);g.gain.setValueAtTime(o.at0?.0001:(o.v??.2),t);if(o.at0)g.gain.exponentialRampToValueAtTime(o.v??.2,t+o.at0);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q).connect(g).connect(o.bus||sfx);s.start(t,rnd(.5));s.stop(t+d+.03)}
 const SC=[0,2,4,7,9,12,14,16,19,21,24];// ヨナ抜き（お祭りの音階）
 const X={
  jump(){b(330,.17,{to:680,v:.16,w:'sine'});b(660,.09,{to:1200,v:.05})},djump(){b(480,.2,{to:1050,v:.16,w:'sine'});b(960,.13,{to:1900,v:.06,at:.03})},land(k=1){nz(.09,{a0:420,v:.1*k,f:'lowpass'});b(150,.1,{to:70,v:.14*k,w:'sine'})},
  step(){nz(.035,{a0:900,v:.022,f:'lowpass'})},dash(){nz(.28,{a0:600,a1:3600,v:.16,q:.8});b(260,.2,{to:620,v:.07,w:'sawtooth',lp:1600})},glide(){nz(.14,{a0:900,a1:300,v:.2,f:'lowpass'});b(420,.12,{to:300,v:.06})},
  coin(k=0){const n=76+SC[min(k,10)];b(F(n),.08,{v:.11,w:'square',lp:5200});b(F(n+5),.26,{v:.11,w:'square',at:.06,lp:5200})},
  star(){[0,4,7,12,16,19,24].forEach((n,i)=>b(F(72+n),.34,{v:.13,at:i*.07}));b(F(96),.9,{v:.06,at:.5,w:'sine',vib:7})},
  notice(){b(880,.07,{v:.1,w:'square',lp:3000});b(1320,.12,{v:.1,w:'square',at:.07,lp:3000})},
  enc(){nz(.42,{a0:300,a1:4200,v:.17,q:.7,at0:.25});b(110,.5,{to:55,v:.3,w:'sine',at:.26});b(F(57),.35,{v:.1,w:'sawtooth',lp:1200,at:.28});b(F(64),.35,{v:.1,w:'sawtooth',lp:1200,at:.28})},
  sel(){b(740,.05,{v:.07,w:'square',lp:2600})},ok(){b(F(76),.09,{v:.12});b(F(83),.2,{v:.12,at:.07})},
  // 正解：コンボが続くほど音が高くなる
  good(c=1){const r=60+SC[min(c,10)]*.5|0;[0,4,7,12].forEach((n,i)=>b(F(r+12+n),.3,{v:.13,at:i*.055}));b(F(r+24),.55,{v:.07,at:.22,w:'sine'})},
  whoosh(){nz(.26,{a0:900,a1:5200,v:.16,q:.7})},
  hit(k=1){nz(.2,{a0:2600,a1:300,v:.34*k,f:'lowpass'});b(190,.34,{to:42,v:.5*k,w:'sine'});b(620,.1,{to:180,v:.14*k,w:'square',lp:2200})},
  wave(c=0){for(let i=0;i<11;i++)b(F(67+SC[i]+(c>4?5:0)),.42,{v:.075,at:i*.062,w:'sine'});nz(1.4,{a0:2200,a1:7000,v:.05,q:.5,at0:.5})},
  bad(){b(360,.16,{to:250,v:.17});b(290,.2,{to:170,v:.17,at:.14});b(210,.44,{to:110,v:.19,at:.3,vib:11,vd:.07})},
  shard(){b(900,1,{to:220,v:.08,w:'sine',vib:9,vd:.05});b(1350,1,{to:330,v:.05,w:'sine',at:.05,vib:7,vd:.05})},
  pal(){b(F(79),.09,{v:.1});b(F(84),.09,{v:.1,at:.08});b(F(88),.2,{v:.1,at:.16})},
  taiko(k=1){b(170,.4,{to:52,v:.6*k,w:'sine'});nz(.07,{a0:900,v:.22*k,f:'lowpass'})},rim(){nz(.04,{a0:2400,v:.13,q:3})},
  splash(){nz(.55,{a0:2600,a1:500,v:.28,f:'lowpass'});for(let i=0;i<5;i++)b(rnd(420,900),.1,{to:rnd(900,1500),v:.05,at:.15+i*.07,w:'sine'})},pop(){b(520,.09,{to:1300,v:.15,w:'sine'})},
  slam(){b(120,.8,{to:28,v:.75,w:'sine'});nz(.6,{a0:900,a1:90,v:.45,f:'lowpass'})},roar(){b(95,1.1,{to:48,v:.34,w:'sawtooth',lp:620,vib:17,vd:.12});nz(1,{a0:500,a1:160,v:.2,f:'lowpass',at0:.2})},
  fever(){[0,4,7,12,16,19,24,28].forEach((n,i)=>b(F(67+n),.2,{v:.12,at:i*.045,w:'square',lp:4200}))},lamp(i=0){b(F(74+SC[i%11]),.5,{v:.07,w:'sine'});b(F(86+SC[i%11]),.35,{v:.03,w:'sine',at:.02})},
  hop(i=0,neg){b(F((neg?69:72)+SC[min(i,10)]),.13,{v:.15,w:'triangle'})},sink(){b(300,.5,{to:80,v:.16,w:'sine',vib:8,vd:.1});nz(.4,{a0:1400,a1:300,v:.15,f:'lowpass'})},
  fire(){b(700,.75,{to:2300,v:.045,w:'sine'});b(90,.6,{to:34,v:.5,w:'sine',at:.78});nz(.5,{a0:2400,a1:300,v:.22,f:'lowpass',at:.78});nz(.7,{a0:6200,v:.06,q:.6,at:1.0,f:'highpass'})},
  fan(){const M=[[72,0],[72,.13],[72,.26],[77,.4],[76,.6],[77,.75],[81,.9]];for(const[n,t]of M){b(F(n),.3,{v:.14,at:t,w:'square',lp:3200});b(F(n-5),.3,{v:.07,at:t})}[65,69,72,77].forEach(n=>b(F(n),1.4,{v:.07,at:.9,w:'sawtooth',lp:1500}));X.taiko(.8)}};
 // ---- 音楽：1小節16ステップ。mel=[ステップ, 音, 長さ] ----
 const mel=s=>s.trim().split(/\s+/).flatMap((c,i)=>c==='.'?[]:[[i*2,+c]]);
 const SONG={
  day:{bpm:126,mel:mel(`76 . 79 81 . 79 76 .  72 . 74 76 . . . .  72 . 69 72 . 74 . .  74 . 76 74 . 71 . .  76 . 79 81 . 84 81 .  79 . 76 79 . . . .  81 . 79 76 . 74 72 .  74 . . 74 72 . . .
   81 . . 79 . 76 . .  79 . . 76 . 74 . .  76 . 74 71 . 74 . .  72 . . . . 76 79 .  81 . . 84 . 81 . .  79 . 81 79 . 74 . .  76 . . 74 . 72 . .  72 . . . . . . .`),ch:[[48,52,55],[45,48,52],[41,45,48],[43,47,50],[48,52,55],[45,48,52],[41,45,48],[48,52,55],[41,45,48],[43,47,50],[40,43,47],[45,48,52],[41,45,48],[43,47,50],[48,52,55],[48,52,55]]},
  eve:{bpm:96,soft:1,mel:mel(`72 . . 76 . . 79 .  76 . . . . . . .  74 . . 72 . . 69 .  71 . . . . . . .  72 . . 76 . . 81 .  79 . . 76 . . . .  74 . 76 74 . 71 . .  72 . . . . . . .`),ch:[[48,52,55],[45,48,52],[41,45,48],[43,47,50],[48,52,55],[45,48,52],[43,47,50],[48,52,55]]},
  boss:{bpm:150,drive:1,mel:mel(`69 . 72 . 74 . 76 .  79 . 76 . 74 . 72 .  74 . 76 . 72 . 69 .  67 . 69 . . . . .  69 . 72 . 74 . 76 .  81 . 79 . 76 . 79 .  76 . 74 . 72 . 74 .  76 . . . 69 . . .`),ch:[[45,48,52],[45,48,52],[41,45,48],[43,47,50],[45,48,52],[41,45,48],[43,47,50],[45,48,52]]},
  bon:{bpm:112,bon:1,mel:mel(`76 . 76 79 . 81 . .  79 . 76 74 . 72 . .  74 . 74 76 . 79 . .  76 . . . . . . .  81 . 81 84 . 81 79 .  76 . 79 76 . 74 . .  72 . 74 76 . 74 72 .  72 . . . . . . .`),ch:[[48,52,55],[45,48,52],[43,47,50],[48,52,55],[41,45,48],[48,52,55],[43,47,50],[48,52,55]]}};
 function tick(){if(!ac||!song||!on||ac.state!=='running')return;const S=SONG[song],sp=60/S.bpm/4*(heat>4?.93:1);if(next<ac.currentTime-.3)next=ac.currentTime+.05;while(next<ac.currentTime+.12){play(S,step,next,sp);next+=sp;step=(step+1)%(S.ch.length*16)}}
 function play(S,i,t,sp){const k=i%16,br=floor(i/16),c=S.ch[br],up=heat>4?12:0,q={bus:mus,t};
  for(const[a,n]of S.mel)if(a===i){if(S.soft)b(F(n),.9,{...q,w:'sine',v:.24,a:.03,vib:5,vd:.008});else if(S.drive){b(F(n),.24,{...q,w:'square',v:.13,lp:2600});b(F(n-12),.24,{...q,w:'sawtooth',v:.07,lp:1500})}else{b(F(n),.36,{...q,v:.26});b(F(n+12),.12,{...q,w:'sine',v:.09});if(up)b(F(n+12),.16,{...q,w:'square',v:.06,lp:4000})}}
  if(S.soft){if(k===0||k===8)b(F(c[0]-12),1.1,{...q,w:'sine',v:.3});if(k%4===2)b(F(c[(k>>2)%3]+12),.5,{...q,v:.1})}
  else if(S.drive){if(k%2===0)b(F(c[0]-12+(k%8===4?12:0)),.15,{...q,w:'sawtooth',v:.24,lp:760});if([0,6,10].includes(k))tk(t,.75);if(k===4||k===12)tk(t,.35,1);if(k%2)nz(.03,{...q,a0:7000,v:.05,f:'highpass'})}
  else if(S.bon){if([0,8].includes(k))b(F(c[0]-12),.4,{...q,w:'sine',v:.36});if([0,3,6,8,12].includes(k))tk(t,k%8?.42:.8);if([10,14].includes(k))tk(t,.3,1);if(k%4===2)c.forEach(n=>b(F(n+12),.12,{...q,v:.08}))}
  else{if([0,6,8,14].includes(k))b(F(c[0]-12+(k===14?7:0)),.3,{...q,w:'sine',v:.38});if(k%4===2)c.forEach(n=>b(F(n+12),.13,{...q,v:.085}));if(k===0||k===8)tk(t,.42);if(k===4||k===12)nz(.06,{...q,a0:1900,v:.11,q:1.4});if(k%2===0)nz(.025,{...q,a0:8000,v:k%4?.028:.05,f:'highpass'})}}
 const tk=(t,v,hi)=>{b(hi?300:150,hi?.16:.34,{bus:mus,t,to:hi?150:48,w:'sine',v});nz(.04,{bus:mus,t,a0:hi?1600:700,v:v*.3,f:'lowpass'})};
 return{init,play:(n,...a)=>{try{X[n]&&X[n](...a)}catch(e){}},song(n){if(song===n)return;song=n;step=0;if(ac)next=ac.currentTime+.08},heat(v){heat=v},
  focus(v){focus=v;if(!ac)return;const t=ac.currentTime;mlp.frequency.cancelScheduledValues(t);mlp.frequency.setTargetAtTime(v?520:15000,t,v?.12:.05);mus.gain.setTargetAtTime(v?.15:.34,t,.1)},
  set(v){on=v;if(ac)out.gain.setTargetAtTime(v?.9:0,ac.currentTime,.03)},get on(){return on},stop(){song=null;clearInterval(timer);timer=0;if(ac){try{ac.close()}catch(e){}ac=null}}}})();
