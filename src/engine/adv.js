// ---------- 3Dの冒険「オモイダス島」（src/adv3d/）とのつなぎ ----------
// 主役は今日のクエスト（2D）。島は、そのあとに同じ日にもう一度思い出す場所。遊びが学習を追いこさないように、決まりを4つ置いている
//  1. 行けるのは、その教室の「今日のクエスト」を終えた日だけ。1日1回（途中でやめたら、その日のうちは続きから）
//  2. 出すのは10問。今日まちがえた問題（5問まで）→ 復習の日が来ているのに今日出なかった問題 → 前にまちがえたことのある問題。見たことのない問題は出さない
//  3. XPは、問題とほこらを解いた分だけ。コインや星を集めても増えない
//  4. 島の昼は、答えた数だけでなく、歩いた時間でもすぎていく（src/adv3d/70-battle.js の DAYLEN）
D.adv=Object.assign({n:0,star:{},pal:{},paint:{}},D.adv);
const advRun=()=>{const r=D.adv.run;return r&&r.d===TODAY()&&r.k.every(k=>CARD[k])?r:null},
// lock：クエストがまだ／rush：クエストを早押しで終えた（おかわりをじっくり解くと open）／open：行ける／on：途中まで進んでいる／done：今日はもうクリアした
advSt=()=>{const r=advRun();return D.adv.day===TODAY()?'done':r&&r.s.some(x=>x)?'on':!D.daily[TODAY()]?'lock':D.adv.rush===TODAY()?'rush':'open'};
// きせかえ：島をクリアした日がふえると、小物が1つずつふえる [id, 名前, 必要な日数]
const ADVW=[['','そのまま',0],['kabuto','ボスのかぶと',1],['kasa','旅の笠',2],['hachimaki','はちまき',3],['glasses','金のめがね',5],['camera','カメラ',7]],
advWear=()=>ADVW.filter(w=>w[2]<=D.adv.n),advPic=id=>doppel({...monLook(PET,{stage:3}),...(stageOf(lvl(D.xp))?{}:{color:'kage'}),acc:['scarf',...(id&&id!=='kabuto'?[id]:[])],boss:id==='kabuto',hero:1});
const ADVN=10,advCards=()=>{const t=TODAY(),s=c=>D.cards[c.k],now=c=>s(c).last===t,out=[],by=(L,f)=>L.sort((a,b)=>f(a)-f(b)),
 can=c=>{const S=SK[c.sk];return!S.write&&!S.speak&&!S.listen},add=L=>{for(const c of L){if(out.length>=ADVN)break;if(c&&!out.includes(c)&&advQ(c))out.push(c)}},
 seen=sh(CARDS.filter(c=>s(c)&&can(c))),old=seen.filter(c=>!now(c)),late=old.filter(c=>s(c).due>t),
 miss=by(seen.filter(c=>now(c)&&s(c).b===1&&s(c).l),c=>-s(c).l),fresh=seen.filter(c=>now(c)&&s(c).b===1&&!s(c).l),weak=by(late.filter(c=>s(c).l&&s(c).b<4),c=>s(c).b*10-s(c).l),soon=by(late.slice(),c=>s(c).due),
 typed=c=>s(c).b>=2&&!!advQ(c)?.inp,due=by(old.filter(c=>s(c).due<=t).map(c=>[(inTest(c)?0:1e6)+(typed(c)?1e5:0)+s(c).due+s(c).b*.1,c]),x=>x[0]).map(x=>x[1]);
 // 同じ日のくり返しより、日をあけて思い出すほうがずっと残る。だから今日まちがえた問題は5問までにして、前の日までに習った問題をまぜる
 add(miss.slice(0,5));add(due);add(weak);add(miss);for(let i=0;i<Math.max(fresh.length,soon.length);i++)add([fresh[i],soon[i]]);add(seen);
 // 初日など、出せる問題が少ないとき：計算問題は、同じスキルで数字のちがう問題を足す。それでも5問に足りない教室だけ、習ったところの新しい問題で補う
 const g=out.filter(c=>c.i<0);for(let i=0;i<g.length*2&&out.length<ADVN;i++)out.push(g[i%g.length]);
 if(out.length<5)for(const c of sh(CARDS.filter(c=>!s(c)&&can(c)&&!isBase(c.sk)&&uptoOk(W.find(w=>w.id===c.w))))){if(out.length>=5)break;if(advQ(c))out.push(c)}
 // 最初の1体は、いちばん解けそうな問題にする（はじめに成功を感じてもらう）
 const q=interleave(out),ease=c=>{const s=D.sk[c.sk],w=W.findIndex(x=>x.id===c.w);return(s&&s.n>=3?s.c/s.n:.8-w*.06)-W[w].sk.indexOf(c.sk)*.012+Math.min(box(c.k),4)*.05};const b=q.reduce((m,c,i)=>ease(c)>ease(q[m])?i:m,0);[q[0],q[b]]=[q[b],q[0]];return q};
// 選択肢を見なくても答えを思いうかべられる問題（rc）は、先に答えをかくして出す。「正しいものはどれ？」のように、選択肢を見ないと始まらない問題はそのまま出す
const ADVSEE=/どれ|どちら|どっち|正しい|適切|適当|ふさわしい|あてはまる|当てはまる|ないもの|ちがうもの|違うもの|まちがっ|間違っ|誤っ|選べ|選ぼう|選び/;
// 長い文章を読む問題は、2Dの今日のクエストにまかせる（戦いの途中では読みにくい）
function advQ(c){for(let k=0;k<12;k++){let q;try{q=genQ(c)}catch(e){continue}if(!q.type&&q.ch&&q.ch.length===4){const t=plain(q.q);if(t.length>90)return null;q.rc=!!q.inp||!ADVSEE.test(t);q.q=bl(q.q);q.tag=SK[c.sk].name;return q}}return null}
const advAt=(L,c)=>{let n=0;for(const x of L){if(x===c)return n;if(x.sk===c.sk)n++}return n};
const advLoad=()=>typeof Adv3D!=='undefined'?Promise.resolve():new Promise((ok,ng)=>{const s=document.createElement('script');s.src='../adv3d.js';s.onload=ok;s.onerror=()=>{s.remove();ng()};document.head.appendChild(s)});
function advStart(manual){
 // 途中でやめた冒険は、同じ日なら同じ問題の続きから。まだ1問も答えていなければ、問題は選び直す（歩いた時間だけ引きつぐ）
 const o=advRun(),L0=o&&o.s.some(x=>x)?o.k.map(k=>CARD[k]):advCards(),r=o&&o.s.some(x=>x)?o:{d:TODAY(),k:L0.map(c=>c.k),s:L0.map(()=>''),w:o?o.w:0,c:0,x:0,m:0};D.adv.run=r;save();
 const L=L0.map(c=>({...c,src:c})),seed=t=>'adv-'+SKEY+'-'+t.sk+'-'+advAt(L,t);
 run={wr:{},mode:'adv',arg:null,queue:[],total:L.length,i:0,c:0,combo:0,maxc:r.m,xp:r.x,miss:[],seen:{},rq:{},lv0:lvl(D.xp),st0:stageOf(lvl(D.xp)),done:false,answered:0,det:{},sc:{},dg:{},ex:{},res:[]};
 try{Adv3D.open({cards:L,seed:r.d*97+L.length,st:r.s,walk:r.w,coin:r.c,keep:s=>{Object.assign(r,s,{x:run.xp,m:run.maxc});save()},snd:D.snd,save:D.adv,course:document.title.replace('ドパシン ',''),manual,setSnd:v=>{D.snd=v;save()},
  q:c=>advQ(c.src),look:c=>monLook(seed(c),{stage:3,rarity:hash(seed(c)).charCodeAt(0)%4?'N':'R'}),dp:{S:DP_S,TOP:DP_TOP,IN:DP_IN,COL:DP_COL},
  // 主人公は、2Dの画面で育てている相棒。まだ影のうちは影の色で、起き上がったばかりのときは足もとだけ影の色
  petLook:()=>{const l=lvl(D.xp),st=stageOf(l),L=monLook(PET,{stage:st,rarity:l>=15?'SR':l>=10?'R':'N'});return st?{...L,st}:{...L,color:'kage',acc:[]}},bossLook:()=>monLook('boss-adv-'+SKEY,{stage:4,boss:true}),
  // 数直線の湖は正負の数、座標の遺跡は座標のスキルがある数学で、習ったところまで来ていたら開く
  shr:(ok=>({lake:ok(/(^|-)pn-add$/),field:ok(/(^|-)pr-(quad|graph)$/)}))(re=>CONFIG.subj==='math'&&CARDS.some(c=>re.test(c.sk)&&(isBase(c.sk)||uptoOk(W.find(w=>w.id===c.w))))),
  wear:{list:advWear,pic:advPic,set:id=>{D.adv.wear=id;save()},next:()=>ADVW.find(w=>w[2]===D.adv.n+1)},
  // 前に色をもどした場所は、日がたつほどうすくなって残っている
  paint:(f,S)=>{const t=TODAY();S.forEach(([x,z],i)=>{const d=D.adv.paint[i];if(d!==undefined)f(x,z,19,Math.max(.12,.62-.1*Math.max(0,t-d)),9)})},
  pal:c=>{const k=seed(c),nw=!D.adv.pal[k];D.adv.pal[k]=(D.adv.pal[k]||0)+1;save();return nw},star:id=>{D.adv.star[id]=TODAY();save()},shrine:(n,ok)=>{D.xp+=20;run.xp+=20;D.adv.sh=D.adv.sh||{};D.adv.sh[n]=Math.max(D.adv.sh[n]||0,ok);save()},
  grade:(c,q,r,o={})=>advGrade(c.src,q,r,o),summary:()=>({maxc:run.maxc,xp:run.xp}),close:(ok,s)=>advClose(ok,s)})}catch(e){console.error(e);run.done=true;delete D.adv.run;save();banner('この端末では3Dの島を表示できませんでした。同じ復習は「おかわり」でできるよ')}}
// 記録のつけ方は judge() と同じ。画面の表示だけ3D側にまかせる
function advGrade(c,q,r,o){const t=TODAY(),ok=r.ok,st=D.sk[c.sk]||(D.sk[c.sk]={c:0,n:0});st.n++;D.total++;run.answered++;const lg=D.log[t]||(D.log[t]={n:0,c:0});lg.n++;
 const first=!run.seen[c.k];run.seen[c.k]=1;if(first&&!D.cards[c.k])misAdd('new');const fast=r.dt<Math.min(16000,5000+plain(q.q).length*90);// 自分で入力する段階（箱2から）のカードは、4択で早く当たっただけでは2つ進めない
 // 復習の日より前に思い出せたときは、次に出す日を変えない（日をあけて思い出せたときだけ箱を進める）。まちがえたら2Dと同じく箱1へ
 if(first&&!(ok&&D.cards[c.k]&&D.cards[c.k].due>t))srs(c.k,ok,fast&&!(q.inp&&box(c.k)>=2));const sc=run.sc[c.sk]||(run.sc[c.sk]=[0,0]);sc[1]++;if(ok)sc[0]++;run.res.push(ok);
 const now=Date.now();if(now-D.sess.last>5*60000){D.sess.start=now;D.sess.brk=0}D.sess.last=now;const out={ok,fast,xp:0,combo:0,fever:false};
 if(ok){st.c++;lg.c++;run.c++;run.combo++;run.maxc=Math.max(run.maxc,run.combo);misAdd('right');misAdd('combo',run.combo,true);let g=10+Math.min(run.combo,10)*2+(fast?5:0);if(o.rv)g*=2;if(run.combo>=5){g=Math.round(g*1.5);out.fever=true;if(run.combo===5)misAdd('fever')}run.xp+=g;D.xp+=g;Object.assign(out,{xp:g,combo:run.combo})}
 else{run.combo=0;run.miss.push(q);if(r.trap)D.traps[r.trap]=(D.traps[r.trap]||0)+1;const hp=pitHit(c.sk,r.trap,r.pick||'',plain(q.q));out.head=hp?'🚧 '+hp.name+'にハマった！':r.trap?trapT(r.trap):'ここで覚えよう！';out.one=hp?`<p class="pitone">✓ ${esc(hp.check)}</p>`:`<p class="gm">${pick(GROW)}</p>`}
 save();return out}
function advClose(ok,s){const b=$('#adv');if(b)b.hidden=true;if(!ok){if(run&&run.mode==='adv'){run.done=true;save()}home();return}
 const d=D.adv.run?D.adv.run.d:TODAY();D.adv.n++;D.adv.day=d;D.adv.coin=(D.adv.coin||0)+s.coin;delete D.adv.run;run.one=s.one;for(let i=0;i<15;i++)D.adv.paint[i]=d;save();finish()}
globalThis.__adv={start:advStart,cards:advCards,q:advQ,gen:genQ,all:CARDS,sk:SK};

// ホームの島のボタン。クエストを終えるまでは、絵も色のない島のまま
function advBtn(){const st=advSt(),b=$('#advGo'),r=advRun(),[h,sub,tag]={lock:['オモイダス島','今日のクエストを終えると、1回行けるよ','🔒'],rush:['オモイダス島','おかわりをじっくり解くと、道がひらくよ','🔒'],open:['オモイダス島へ出発','今日まちがえた問題で、色をとりもどせ！',D.adv.n?'1日1回':'NEW'],on:['オモイダス島のつづき',r?(n=>n?`のこり ${n} 問。今日中なら続きから`:'もうすぐクリア。今日中なら続きから')(r.s.filter(x=>!x||x==='ng').length):'','途中'],done:['オモイダス島','今日はクリア。また明日！','✓']}[st];
 b.hidden=false;b.className='adv-go '+(st==='rush'?'lock':st);b.querySelector('b').textContent=h;b.querySelector('.dtx span').textContent=sub;b.querySelector('.adv-new').textContent=tag;const g=$('#advGo2');g.hidden=st!=='open'&&st!=='on';g.textContent=h}
// 3Dのデータ（dist/adv3d.js、約700KB）は、ボタンをおしたときに初めて読みこむ
function advGo(b,tx){const st=advSt();if(b.disabled)return;if(st==='done')return banner('今日の冒険はクリアしたよ。明日のクエストのあとに、また行こう');
 if(st==='lock'||st==='rush'){const q=$(st==='lock'?'#daily':'#more');q.classList.remove('nudge');void q.offsetWidth;q.classList.add('nudge');q.scrollIntoView({block:'center',behavior:'smooth'});return banner(st==='lock'?'先に「今日のクエスト」！ 終わると、島への道がひらくよ':'「おかわり」をじっくり解くと、道がひらくよ')}
 const t0=tx.textContent;b.disabled=true;tx.textContent='島を読みこみ中…';advLoad().then(()=>advStart()).catch(()=>banner(location.protocol==='file:'?'オモイダス島は、ネット版か、ZIPでまるごとダウンロードした版で遊べるよ':'島のデータを読みこめませんでした。電波のよいところで、もう一度ためしてね')).finally(()=>{b.disabled=false;tx.textContent=t0})}
{const b=$('#advGo'),g=$('#advGo2');b.querySelector('.adv-pic').innerHTML=AR.island();b.onclick=()=>advGo(b,b.querySelector('.dtx span'));g.onclick=()=>advGo(g,g)}
