// ---------- 3Dの冒険「オモイダス島」（src/adv3d/）とのつなぎ ----------
// 今日のクエストの15問を、3Dの島で解く。問題の選び方・記憶カード・XP・ミッション・罠の数え方は今日のクエストと同じ
D.adv=D.adv||{n:0,star:{},pal:{},paint:{}};
// きせかえ：3Dの冒険をクリアするたびに、小物が1つふえる [id, 名前, 必要なクリア回数]
const ADVW=[['','そのまま',0],['kabuto','ボスのかぶと',1],['kasa','旅の笠',2],['hachimaki','はちまき',3],['glasses','金のめがね',5],['camera','カメラ',7]],
advWear=()=>ADVW.filter(w=>w[2]<=D.adv.n),advPic=id=>doppel({...monLook(PET,{stage:3}),...(stageOf(lvl(D.xp))?{}:{color:'kage'}),acc:['scarf',...(id&&id!=='kabuto'?[id]:[])],boss:id==='kabuto',hero:1});
const ADVN=15,advCards=()=>{const ok=c=>{const S=SK[c.sk];return!S.write&&!S.speak&&!S.listen&&!!advQ(c)};let q=buildDaily().filter(ok);if(q.length<ADVN){const more=sh(CARDS.filter(c=>!q.includes(c)&&!isBase(c.sk)&&uptoOk(W.find(w=>w.id===c.w))&&!SK[c.sk].write&&!SK[c.sk].speak&&!SK[c.sk].listen)).sort((a,b)=>(D.cards[a.k]?1:0)-(D.cards[b.k]?1:0));for(const c of more){if(q.length>=ADVN)break;if(ok(c))q.push(c)}}
 // 初日など、カードが少ないとき：同じスキルでも数字のちがう問題を出す
 for(let i=0;q.length<ADVN&&i<40;i++){const g=q.filter(c=>c.i<0);if(!g.length)break;q.push(g[i%g.length])}q=interleave(q.slice(0,ADVN));
 // 最初の1体は、いちばん解けそうな問題にする（はじめに成功を感じてもらう）
 const ease=c=>{const s=D.sk[c.sk],w=W.findIndex(x=>x.id===c.w);return(s&&s.n>=3?s.c/s.n:.8-w*.06)-W[w].sk.indexOf(c.sk)*.012+Math.min(box(c.k),4)*.05};const b=q.reduce((m,c,i)=>ease(c)>ease(q[m])?i:m,0);[q[0],q[b]]=[q[b],q[0]];return q};
// 長い文章を読む問題は、2Dの今日のクエストにまかせる（戦いの途中では読みにくい）
function advQ(c){for(let k=0;k<12;k++){let q;try{q=genQ(c)}catch(e){continue}if(!q.type&&q.ch&&q.ch.length===4){if(plain(q.q).length>90)return null;q.q=bl(q.q);q.tag=SK[c.sk].name;return q}}return null}
const advAt=(L,c)=>{let n=0;for(const x of L){if(x===c)return n;if(x.sk===c.sk)n++}return n};
const advLoad=()=>typeof Adv3D!=='undefined'?Promise.resolve():new Promise((ok,ng)=>{const s=document.createElement('script');s.src='../adv3d.js';s.onload=ok;s.onerror=()=>{s.remove();ng()};document.head.appendChild(s)});
function advStart(manual){
 const L=advCards().map(c=>({...c,src:c})),seed=t=>'adv-'+SKEY+'-'+t.sk+'-'+advAt(L,t);
 run={wr:{},mode:'daily',adv:1,arg:null,queue:[],total:L.length,i:0,c:0,combo:0,maxc:0,xp:0,miss:[],seen:{},rq:{},lv0:lvl(D.xp),st0:stageOf(lvl(D.xp)),done:false,answered:0,det:{},sc:{},dg:{},ex:{},res:[]};
 try{Adv3D.open({cards:L,seed:TODAY()*97+L.length,snd:D.snd,save:D.adv,course:document.title.replace('ドパシン ',''),manual,setSnd:v=>{D.snd=v;save()},
  q:c=>advQ(c.src),look:c=>monLook(seed(c),{stage:3,rarity:hash(seed(c)).charCodeAt(0)%4?'N':'R'}),dp:{S:DP_S,TOP:DP_TOP,IN:DP_IN,COL:DP_COL},
  // 主人公は、2Dの画面で育てている相棒。まだ影のうちは影の色で、起き上がったばかりのときは足もとだけ影の色
  petLook:()=>{const l=lvl(D.xp),st=stageOf(l),L=monLook(PET,{stage:st,rarity:l>=15?'SR':l>=10?'R':'N'});return st?{...L,st}:{...L,color:'kage',acc:[]}},bossLook:()=>monLook('boss-adv-'+SKEY,{stage:4,boss:true}),
  // 数直線の湖は正負の数、座標の遺跡は座標のスキルがある数学で、習ったところまで来ていたら開く
  shr:(ok=>({lake:ok(/(^|-)pn-add$/),field:ok(/(^|-)pr-(quad|graph)$/)}))(re=>CONFIG.subj==='math'&&CARDS.some(c=>re.test(c.sk)&&(isBase(c.sk)||uptoOk(W.find(w=>w.id===c.w))))),
  wear:{list:advWear,pic:advPic,set:id=>{D.adv.wear=id;save()},next:()=>ADVW.find(w=>w[2]===D.adv.n+1)},
  // 前に色をもどした場所は、日がたつほどうすくなって残っている
  paint:(f,S)=>{const t=TODAY();S.forEach(([x,z],i)=>{const d=D.adv.paint[i];if(d!==undefined)f(x,z,19,Math.max(.12,.62-.1*Math.max(0,t-d)),9)})},
  pal:c=>{const k=seed(c),nw=!D.adv.pal[k];D.adv.pal[k]=(D.adv.pal[k]||0)+1;save();return nw},star:id=>{D.adv.star[id]=TODAY();D.xp+=30;run.xp+=30;save()},shrine:(n,ok)=>{D.xp+=20;run.xp+=20;D.adv.sh=D.adv.sh||{};D.adv.sh[n]=Math.max(D.adv.sh[n]||0,ok);save()},
  grade:(c,q,r,o={})=>advGrade(c.src,q,r,o),summary:()=>({maxc:run.maxc,xp:run.xp}),close:(ok,s)=>advClose(ok,s)})}catch(e){console.error(e);run.done=true;banner('この端末では3Dの島を表示できませんでした。今日のクエストで遊んでね')}}
// 記録のつけ方は judge() と同じ。画面の表示だけ3D側にまかせる
function advGrade(c,q,r,o){const t=TODAY(),ok=r.ok,st=D.sk[c.sk]||(D.sk[c.sk]={c:0,n:0});st.n++;D.total++;run.answered++;const lg=D.log[t]||(D.log[t]={n:0,c:0});lg.n++;
 const first=!run.seen[c.k];run.seen[c.k]=1;if(first&&!D.cards[c.k])misAdd('new');const fast=r.dt<Math.min(16000,5000+plain(q.q).length*90);// 自分で入力する段階（箱2から）のカードは、4択で早く当たっただけでは2つ進めない
 if(first)srs(c.k,ok,fast&&!(q.inp&&box(c.k)>=2));const sc=run.sc[c.sk]||(run.sc[c.sk]=[0,0]);sc[1]++;if(ok)sc[0]++;run.res.push(ok);
 const now=Date.now();if(now-D.sess.last>5*60000){D.sess.start=now;D.sess.brk=0}D.sess.last=now;const out={ok,fast,xp:0,combo:0,fever:false};
 if(ok){st.c++;lg.c++;run.c++;run.combo++;run.maxc=Math.max(run.maxc,run.combo);misAdd('right');misAdd('combo',run.combo,true);let g=10+Math.min(run.combo,10)*2+(fast?5:0);if(o.rv)g*=2;if(run.combo>=5){g=Math.round(g*1.5);out.fever=true;if(run.combo===5)misAdd('fever')}run.xp+=g;D.xp+=g;Object.assign(out,{xp:g,combo:run.combo})}
 else{run.combo=0;run.miss.push(q);if(r.trap)D.traps[r.trap]=(D.traps[r.trap]||0)+1;const hp=pitHit(c.sk,r.trap,r.pick||'',plain(q.q));out.head=hp?'🚧 '+hp.name+'にハマった！':r.trap?trapT(r.trap):'ここで覚えよう！';out.one=hp?`<p class="pitone">✓ ${esc(hp.check)}</p>`:`<p class="gm">${pick(GROW)}</p>`}
 save();return out}
function advClose(ok,s){const b=document.querySelector('#adv');if(b)b.hidden=true;if(!ok){if(run&&run.adv){run.done=true;save()}home();return}
 D.adv.n++;document.querySelector('.adv-new').hidden=true;D.adv.coin=(D.adv.coin||0)+s.coin;const t=TODAY();for(let i=0;i<15;i++)D.adv.paint[i]=t;save();finish()}
globalThis.__adv={start:advStart,cards:advCards,q:advQ,gen:genQ,all:CARDS,sk:SK};

// ホームの「オモイダス島へ出発」。絵は、色のない島に半分だけ色がもどったところ
{const b=$('#advGo');b.hidden=false;b.querySelector('.adv-new').hidden=!!D.adv.n;b.querySelector('.adv-pic').innerHTML=AR.island();
 // 3Dのデータ（dist/adv3d.js、約650KB）は、ボタンをおしたときに初めて読みこむ
 const sub=b.querySelector('.dtx span'),t0=sub.textContent;b.onclick=()=>{if(b.disabled)return;b.disabled=true;sub.textContent='島を読みこみ中…';advLoad().then(()=>advStart()).catch(()=>banner(location.protocol==='file:'?'オモイダス島は、ネット版か、ZIPでまるごとダウンロードした版で遊べるよ':'島のデータを読みこめませんでした。電波のよいところで、もう一度ためしてね')).finally(()=>{b.disabled=false;sub.textContent=t0})}}

