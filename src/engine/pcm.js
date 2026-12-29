// ---------- PCミッション ----------
// フォルダ・ZIP・ショートカット・画面の切り取りを、本物のPCで実際にやってみて、その場で判定する。
// ミッションの中身は content/<コース>/<教科>/missions.js の MISSIONS。missions.js がある教室のページだけに入る。
// 材料（ZIP・画像・メモ）はこのページの中で作って渡す。入れてもらったファイルは名前と大きさを見るだけで、どこにも送らない。
// 記録：D.pcm[id]={n:★(0〜3), d:★がふえた日, l:さいごにクリアした日, p:今回のお題, o:前のお題, best}、D.log[日].p=その日にクリアした数（問題の正答率には入れない）
const PCGAP=[0,2,7],PCON=(()=>{const u=navigator.userAgent;return/Windows NT|CrOS|X11|Macintosh/.test(u)&&!(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)})();
const pcS=id=>{D.pcm=D.pcm||{};return D.pcm[id]||(D.pcm[id]={n:0,d:0,l:0})},pcM=id=>MISSIONS.find(m=>m.id===id),pcCan=m=>PCON||!m.pc;
// new：まだ／due：もう一度やると★がふえる／wait：★がふえるのは何日か先／max：★3
const pcSt=m=>{const s=pcS(m.id);return!s.n?'new':s.n>=3?'max':TODAY()-s.d>=PCGAP[s.n]?'due':'wait'},pcLeft=m=>{const s=pcS(m.id);return Math.max(1,PCGAP[s.n]-(TODAY()-s.d))};
const pcNext=()=>{const L=MISSIONS.filter(pcCan);return L.find(m=>pcSt(m)==='due')||L.find(m=>pcSt(m)==='new')};
const pcDone=()=>MISSIONS.filter(m=>pcS(m.id).n).length;

// ----- ファイルを作る -----
const pcU8=s=>new TextEncoder().encode(s),pcTxt=s=>pcU8('\ufeff'+s.replace(/\n/g,'\r\n')),pcLE=L=>{const o=[];for(const[v,n]of L)for(let i=0;i<n;i++)o.push(Math.floor(v/2**(8*i))&255);return new Uint8Array(o)},pcBE=v=>[v>>>24,v>>>16&255,v>>>8&255,v&255];
const pcCrc=(()=>{const T=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[i]=c}return u=>{let c=-1;for(let i=0;i<u.length;i++)c=T[(c^u[i])&255]^(c>>>8);return~c>>>0}})();
async function pcDeflate(u){try{return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer())}catch(e){return u}}
// ZIP：L=[{n:'フォルダ/名前.txt', d:Uint8Array}]。名前はUTF-8（目印つき）なので、Windows の「すべて展開」でも文字化けしない
async function pcZip(L){const out=[],cen=[];let off=0;const t=new Date(),tm=t.getHours()<<11|t.getMinutes()<<5|t.getSeconds()>>1,dt=t.getFullYear()-1980<<9|t.getMonth()+1<<5|t.getDate();
 for(const f of L){const n=pcU8(f.n),z=await pcDeflate(f.d),c=z.length<f.d.length,b=c?z:f.d,com=[[20,2],[0x800,2],[c?8:0,2],[tm,2],[dt,2],[pcCrc(f.d),4],[b.length,4],[f.d.length,4],[n.length,2],[0,2]];
  const h=pcLE([[0x04034b50,4],...com]);out.push(h,n,b);cen.push(pcLE([[0x02014b50,4],[20,2],...com,[0,2],[0,2],[0,2],[32,4],[off,4]]),n);off+=h.length+n.length+b.length}
 const cs=cen.reduce((a,x)=>a+x.length,0);return new Blob([...out,...cen,pcLE([[0x06054b50,4],[0,2],[0,2],[L.length,2],[L.length,2],[cs,4],[off,4],[0,2]])],{type:'application/zip'})}
// 絵：SVG の中身と文字（[文字,x,y,大きさ,色]）を canvas にかく
async function pcDraw(w,h,body,texts=[]){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,w,h);
 await new Promise(ok=>{const im=new Image();im.onload=()=>{try{c.drawImage(im,0,0,w,h)}catch(e){}ok()};im.onerror=ok;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)});
 const all=texts.map(t=>t[0]).join('');try{await Promise.race([document.fonts.load('900 40px "Zen Maru Gothic"',all),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 c.textAlign='center';for(const[s,x,y,z,col]of texts){c.font=`900 ${z}px "Zen Maru Gothic","Yu Gothic","Meiryo",sans-serif`;c.fillStyle=col||'#1b2746';c.fillText(s,x,y)}return cv}
// PNG：note を入れると、メモ帳で開いたときに読める英語が、はじめのほうに1行まざる（正体の手がかり）
async function pcPng(cv,note){const b=new Uint8Array(await(await new Promise(r=>cv.toBlob(r,'image/png'))).arrayBuffer());if(!note)return b;const d=pcU8('tEXtComment\0'+note),k=new Uint8Array([...pcBE(d.length-4),...d,...pcBE(pcCrc(d))]),o=new Uint8Array(b.length+k.length);o.set(b.subarray(0,33));o.set(k,33);o.set(b.subarray(33),33+k.length);return o}
// BMP：圧縮していない画像。ZIPにすると、びっくりするほど小さくなる
function pcBmp(cv){const w=cv.width,h=cv.height,px=cv.getContext('2d').getImageData(0,0,w,h).data,row=w*3+3&~3,o=new Uint8Array(54+row*h);o.set(pcLE([[0x4d42,2],[o.length,4],[0,4],[54,4],[40,4],[w,4],[h,4],[1,2],[24,2],[0,4],[row*h,4],[2835,4],[2835,4],[0,4],[0,4]]));
 for(let y=0;y<h;y++)for(let x=0,p=54+(h-1-y)*row,q=y*w*4;x<w;x++,p+=3,q+=4){o[p]=px[q+2];o[p+1]=px[q+1];o[p+2]=px[q]}return o}
function pcSave(name,data){const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:'application/octet-stream'}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}

// ----- 入れてもらったものを読む（名前と大きさだけ） -----
// 返す形：{kind:'dir'|'zip'|'file'|'many'|'none', name, size, files:[{p:'フォルダ/名前', n:名前, s:大きさ}]}
const pcJunk=/^(desktop\.ini|thumbs\.db|\.ds_store|__macosx.*|\._.*)$/i,pcNm=s=>String(s).normalize('NFC');
async function pcWalk(dir,base='',dep=0,out=[]){const rd=dir.createReader();let L;do{L=await new Promise((ok,ng)=>rd.readEntries(ok,ng));for(const e of L){const n=pcNm(e.name);if(pcJunk.test(n)||out.length>400)continue;if(e.isDirectory){if(dep<4)await pcWalk(e,base+n+'/',dep+1,out)}else out.push({p:base+n,n,s:-1})}}while(L.length&&out.length<=400);return out}
// ダウンロードしたHTML（file://）で開いているときは、上のやり方だとフォルダの中を読めないので、もう1つの読み方（FileSystemHandle）を使う
async function pcWalkH(dir,base='',dep=0,out=[]){for await(const[k,h]of dir.entries()){const n=pcNm(k);if(pcJunk.test(n)||out.length>400)continue;if(h.kind==='directory'){if(dep<4)await pcWalkH(h,base+n+'/',dep+1,out)}else out.push({p:base+n,n,s:-1})}return out}
// ZIPの目次を読む。日本語の名前は、UTF-8 のことも、シフトJIS のこともある（Windows で作ったZIP）
function pcToc(buf){const v=new DataView(buf),u=new Uint8Array(buf);let e=u.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)return null;let n=v.getUint16(e+10,true),p=v.getUint32(e+16,true);const out=[];
 for(;n>0&&p+46<=u.length&&v.getUint32(p,true)===0x02014b50;n--){const fl=v.getUint16(p+8,true),s=v.getUint32(p+24,true),nl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),raw=u.subarray(p+46,p+46+nl);let nm='';
  try{nm=new TextDecoder('utf-8',{fatal:!(fl&0x800)}).decode(raw)}catch(_){try{nm=new TextDecoder('shift_jis').decode(raw)}catch(_){nm=new TextDecoder().decode(raw)}}
  nm=pcNm(nm).replace(/\\/g,'/');const b=nm.split('/').pop();if(b&&!nm.split('/').some(x=>pcJunk.test(x)))out.push({p:nm,n:b,s});p+=46+nl+xl+cl}return out}
async function pcFile(f){if(!f)return{kind:'none',files:[]};const name=pcNm(f.name),o={kind:'file',name,size:f.size,files:[]};if(f.size>3e8)return o;try{const b=await f.arrayBuffer(),h=new Uint8Array(b,0,Math.min(4,b.byteLength));if(h[0]===80&&h[1]===75){const t=pcToc(b);if(t){o.kind='zip';o.files=t}}}catch(e){}return o}
async function pcDropped(dt){const L=[...(dt.items||[])].filter(i=>i.kind==='file').map(i=>[i.webkitGetAsEntry?i.webkitGetAsEntry():null,i.getAsFile(),i.getAsFileSystemHandle?i.getAsFileSystemHandle().catch(()=>null):null]);if(!L.length&&!dt.files.length)return{kind:'none',files:[]};if(L.length>1)return{kind:'many',files:[]};
 const e=L[0]&&L[0][0];if(e&&e.isDirectory){const o={kind:'dir',name:pcNm(e.name)};try{o.files=await pcWalk(e)}catch(_){o.files=await pcWalkH(await L[0][2])}return o}return pcFile((L[0]&&L[0][1])||dt.files[0])}
function pcPicked(fs){const L=[...fs].map(f=>({f,p:pcNm(f.webkitRelativePath||f.name)}));if(!L.length)return{kind:'none',files:[]};return{kind:'dir',name:L[0].p.split('/')[0],files:L.map(({f,p})=>({p:p.split('/').slice(1).join('/'),n:pcNm(f.name),s:f.size})).filter(x=>!pcJunk.test(x.n))}}
const pcSize=b=>b<1000?b+' B':b<1e6?Math.round(b/1000)+' KB':(b/1e6).toFixed(1)+' MB';

// ----- 画面 -----
for(const id of['pcmL','pcmT']){const s=document.createElement('section');s.id=id;s.className='scr';s.innerHTML='<div class="wrap"></div>';document.body.insertBefore(s,$('#tabs'))}
TABS.pcmL='tHome';HREN.pcmL=()=>pcList();HREN.pcmT=()=>pcLast?pcOpen(pcLast):pcList();
MIS.push(['pcm','PCミッションを1つクリア',1]);
let pcCur=null,pcLast='';
const pcTag=m=>{const s=pcS(m.id),k=pcSt(m);return s.n?`<span class="pcst">${starH(s.n)}</span> ${k==='due'?'<em>もう一度やると★がふえる</em>':k==='wait'?`${pcLeft(m)}日後にもう一度`:'マスター！'}`:pcCan(m)?`<em>まだ</em> ・ 約${m.min}分`:'PCで開くとできる'};
const pcRow=m=>`<button class="pcrow${pcS(m.id).n?' ok':''}${pcCan(m)?'':' off'}" data-pcm="${m.id}"><span class="pcic">${m.ic()}</span><span class="pctx"><b>${esc(m.t)}</b><small>${esc(m.s)}</small><span class="pctag">${pcTag(m)}</span></span><span class="pcgo">${pcS(m.id).n?'もう一度':'やる'}</span></button>`;
function pcList(){const n=pcDone(),N=MISSIONS.length;pcCur=null;$('#pcmL .wrap').innerHTML=`<div class="top"><h1 class="wname">PCミッション</h1><button class="mini" data-pcback>もどる</button></div><p class="pclead">読むだけでは身につかないから、本物のPCでやってみよう。できたかどうかは、この場でわかるよ。</p><div class="pcbar"><i style="width:${n/N*100}%"></i></div><p class="pcnum">クリア <b class="dg">${n}</b> / ${N}</p>${PCON?'':`<div class="pclist">${MISSIONS.filter(pcCan).map(pcRow).join('')}</div><div class="tcard safe"><h3>🖥 PCで開くと、全部できる</h3><p>下の${MISSIONS.filter(m=>m.pc).length}つは、フォルダやキーボードを使うミッション。PCのブラウザーで、このページを開いてね。</p><div class="btns"><button class="go" data-pcurl>アドレスをコピー</button></div></div>`}<div class="pclist">${MISSIONS.filter(m=>PCON||m.pc).map(pcRow).join('')}</div><p class="note">日をあけてもう一度できると、★がふえる。★3つまで集めよう。</p>`;show('pcmL')}

// 1つのミッション。parts をすべてクリアしたら終わり。お題（合言葉や名前）は毎回かわる
function pcOpen(id){const m=pcM(id);if(!m)return pcList();const s=pcS(id);if(!s.p||s.used){s.o=s.p||null;s.p=m.gen?m.gen(s.o||{},s.n):{};s.used=0;save()}
 const c={m,s,p:s.p,ok:m.parts.map(()=>false)};pcCur=c;pcLast=id;const i=MISSIONS.indexOf(m),how=m.steps?m.steps(c.p).map(([t,f],k)=>`<details class="pcstep" name="pcstep"${k||s.n?'':' open'}><summary><i>${k+1}</i><span>${t}</span></summary>${f?`<div class="pcfig">${f()}</div>`:''}</details>`).join(''):'';
 $('#pcmT .wrap').innerHTML=`<div class="top"><div><p class="tag">PCミッション ${i+1} / ${MISSIONS.length}</p><h1 class="wname">${esc(m.t)}</h1></div><button class="mini" data-pcback>もどる</button></div><div class="pchero"><div class="pcpic">${m.pic()}</div><p>${m.goal(c.p)}</p></div>${pcCan(m)?`${m.kit?`<h2 class="sec">材料</h2><div class="pckit">${m.kit(c.p).map(([n,k,,w],j)=>`<button class="pcget${w?' got':''}" data-pckit="${j}"><span class="pcic">${k()}</span><span><b>${esc(n)}</b><small>${w||'ダウンロード'}</small></span></button>`).join('')}</div>`:''}${how?(s.n?`<details class="pchow"><summary>手順を見る（まずは、見ないでやってみよう）</summary>${how}</details>`:`<h2 class="sec">やり方</h2><div class="pchow open">${how}</div>`):''}<div id="pcParts">${m.parts.map((q,j)=>`<div class="pcpart" data-j="${j}">${pcPart(q,c,j)}</div>`).join('')}</div>`:`<div class="tcard safe"><h3>🖥 PCでやるミッション</h3><p>${esc(m.why||'本物のフォルダやキーボードを使うよ。')}PCのブラウザーで、このページを開いてね。</p><div class="btns"><button class="go" data-pcurl>アドレスをコピー</button></div></div>`}`;
 show('pcmT');if(pcCan(m))m.parts.forEach((q,j)=>q.ui&&q.ui($(`#pcParts [data-j="${j}"]`),c,()=>c===pcCur&&pcOk(j)))}
function pcPart(q,c,j){const h=q.t?`<h2 class="sec">${q.t}</h2>`:'';
 if(q.type==='drop')return`${h}<div class="pcdrop" data-pcdrop="${j}"><span class="pcic">${q.ic()}</span><b>${q.ask(c.p)}</b><small>名前と大きさを見るだけ。どこにも送りません</small></div><p class="note pctip">枠がほかの窓にかくれて見えないときは、Windows＋← で、窓を画面の半分にしよう</p><label class="pcalt">ドラッグできないときは、ここから選ぶ<input type="file" data-pcpick="${j}" ${q.zip?'accept=".zip"':'webkitdirectory'} hidden></label><div class="pcres" aria-live="polite"></div>`;
 if(q.type==='paste')return`${h}${q.card(c.p)}<div class="pcshot" data-pcshot="${j}"><b>切りとったら、ここで Ctrl＋V</b><small>画像は、このページの中で見るだけ。どこにも送りません</small></div><div class="pcres" aria-live="polite"></div>`;
 if(q.type==='word')return`${h}<div class="ibox"><input data-pcword="${j}" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="合言葉" aria-label="合言葉"></div><button class="go" data-pcword2="${j}">これでひらく</button><div class="pcres" aria-live="polite"></div>`;
 return h}
const pcResEl=j=>$(`#pcParts [data-j="${j}"] .pcres`);
// L=[[できたか, できたときの言葉, できていないときのヒント]]
function pcShow(j,L){const el=pcResEl(j),ok=L.every(x=>x[0]);el.innerHTML=`<ul class="pcck">${L.map(([o,a,b])=>`<li class="${o?'ok':'ng'}">${o?a:b}</li>`).join('')}</ul>`;if(ok)pcOk(j);else{tone(180,.18,'sawtooth',.05);el.animate&&el.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:180})}}
async function pcGot(j,get){const c=pcCur;if(!c||c.ok[j])return;pcResEl(j).innerHTML='<p class="note">見ているよ…</p>';let o;try{o=await get}catch(e){o={kind:'none',files:[]}}if(c!==pcCur)return;
 if(o.kind==='none')return pcShow(j,[[false,'','うまく読めなかった。もう一度ドラッグするか、「ここから選ぶ」をためしてね']]);if(o.kind==='many')return pcShow(j,[[false,'','1つだけドラッグしてね（中身を全部選ぶのではなく、入れ物ごと）']]);pcShow(j,c.m.parts[j].check(o,c.p,c))}
function pcWord(j){const c=pcCur,el=$(`[data-pcword="${j}"]`);if(!c||c.ok[j]||!el)return;const q=c.m.parts[j],v=kn(el.value),box=el.closest('.ibox');if(!v)return el.focus();const ok=v===kn(q.ans(c.p));box.classList.toggle('wrong',!ok);
 if(ok){box.classList.add('right');el.disabled=true;$(`[data-pcword2="${j}"]`).hidden=true;return pcShow(j,[[true,'合言葉が合っている！','']])}
 pcShow(j,[[false,'',c.s.o&&v===kn(q.ans(c.s.o))?'それは、前のときの合言葉。上の「材料」から、新しいほうをダウンロードしてね':q.near&&q.near(v,c.p)||'合言葉がちがうみたい。もう一度、中を見てみよう']]);setTimeout(()=>box.classList.remove('wrong'),700)}
// 貼り付けられた画像を小さくして、ミッションの look(画素, お題) に見てもらう
async function pcPaste(j,f){const c=pcCur,box=$(`[data-pcshot="${j}"]`);if(!f)return pcShow(j,[[false,'','画像が入っていないみたい。先に Windows＋Shift＋S で、カードを切りとろう']]);
 const im=new Image();im.src=URL.createObjectURL(f);try{await im.decode()}catch(e){return pcShow(j,[[false,'','画像を読めなかった。もう一度、切りとってみよう']])}if(c!==pcCur)return;
 const k=Math.min(1,640/Math.max(im.naturalWidth,im.naturalHeight)),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.naturalWidth*k));cv.height=Math.max(1,Math.round(im.naturalHeight*k));const x=cv.getContext('2d');x.drawImage(im,0,0,cv.width,cv.height);im.alt='貼り付けた画像';box.replaceChildren(im);box.classList.add('has');pcShow(j,c.m.parts[j].look(x.getImageData(0,0,cv.width,cv.height),c.p,c))}
function pcOk(j){const c=pcCur;if(!c||c.ok[j])return;c.ok[j]=true;const el=$(`#pcParts [data-j="${j}"]`);if(el)el.classList.add('done');tone(784,.1);tone(1047,.14,'triangle',.12,.09);if(c.ok.every(Boolean))setTimeout(()=>c===pcCur&&pcClear(c),c.m.wait||700)}
// ★は、日をあけてもう一度できたときにふえる（1回目 → 2日後 → 7日後）。同じ日に何度やっても、XPは1日1回
function pcClear(c){const{m,s}=c,t=TODAY(),first=!s.n,up=first||pcSt(m)==='due',xp=first?50:up?30:s.l===t?0:10;if(up){s.n++;s.d=t}s.l=t;s.used=1;D.xp+=xp;const lg=D.log[t]||(D.log[t]={n:0,c:0});lg.p=(lg.p||0)+1;
 if(first){const seed=SKEY+'-pcm-'+m.id;D.mons.push({seed,rar:'R',day:t})}const all=up&&s.n===3&&MISSIONS.every(x=>pcS(x.id).n>=3);if(all)D.mons.push({seed:SKEY+'-pcm-all',rar:'SR',day:t});misAdd('pcm');save();
 [523,659,784,1047].forEach((f,i)=>tone(f,.2,'triangle',.12,i*.1));const nx=pcNext(),res=c.res?c.res():'';
 $('#pcmT .wrap').innerHTML=`<div class="res pcwin"><p class="dg pcwt">クリア！</p>${monster(PET,{stage:Math.max(1,stageOf(lvl(D.xp))),rarity:'N'})}<div class="stars">${starH(s.n)}</div><p>${xp?`+${xp} XP`:'今日のXPは、もうもらったよ'}</p>${res}<p class="pcafter">${m.after}</p><p class="note">${s.n>=3?'★3つ！ もう、ひとりでできるね':up?`${PCGAP[s.n]}日後にもう一度できると、★がふえるよ`:`★がふえるのは、あと${pcLeft(m)}日`}</p></div><div class="btns">${nx&&nx.id!==m.id?`<button class="go" data-pcm="${nx.id}">次：${esc(nx.t)}</button>`:'<button class="go" data-pclist>一覧へ</button>'}<button class="ghost" data-pchome>ホームへ</button></div>`;scrollTo(0,0);const w=$('#pcmT .pcwin');if(w)burst(w);
 if(first)modal(monCard(SKEY+'-pcm-'+m.id,{stage:3,rarity:'R'},'R','モンスターが仲間に！',`「${esc(m.t)}」をクリアした証`));if(all)modal(monCard(SKEY+'-pcm-all',{stage:3,rarity:'SR'},'SR','PCマスターの証！','全部のミッションを★3にした'))}
PCMUI={
 next(){const t=TODAY();if(MISSIONS.some(m=>pcS(m.id).l===t))return'';const m=pcNext();if(!m)return'';const d=pcSt(m)==='due';return`<div class="tcard pccard"><h3>🖥 ${d?'もう一度やってみよう':'PCでやってみよう'}</h3><div class="pcone"><span class="pcic">${m.ic()}</span><p><b>${esc(m.t)}</b>${esc(m.s)}</p></div><button class="go" data-pcm="${m.id}">${d?'★をふやす':'やってみる'}（約${m.min}分）</button></div>`},
 sum(){return`クリア ${pcDone()} / ${MISSIONS.length}`},
 world(w){const L=MISSIONS.filter(m=>m.w===w.id);return L.length?`<h2 class="sec">PCでやってみる</h2><div class="pclist">${L.map(pcRow).join('')}</div>`:''},
 stats(){return`<div class="st"><h2>PCミッション</h2>${MISSIONS.map(m=>`<div class="pcstat"><span>${esc(m.t)}</span><b>${starH(pcS(m.id).n)}</b></div>`).join('')}</div>`},
 busy:()=>$('#pcmT').classList.contains('on')};

// ----- 操作 -----
const pcOn=()=>pcCur&&$('#pcmT').classList.contains('on')&&$('#modal').hidden;
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.pcm)return pcOpen(d.pcm);if(b.id==='tPcm'||d.pclist!==undefined)return pcList();if(d.pchome!==undefined)return home();
 if(d.pcback!==undefined)return HS.ok&&HS.st.length>1?history.back():home();
 if(d.pcurl!==undefined)return copyText(location.href.split('#')[0]);
 if(d.pckit!==undefined&&pcCur){const c=pcCur,[n,,mk]=c.m.kit(c.p)[+d.pckit];b.disabled=true;Promise.resolve(mk()).then(x=>{pcSave(n,x);b.classList.add('got');b.querySelector('small').textContent='ダウンロードした'}).catch(()=>banner('うまく作れなかった。もう一度おしてね')).finally(()=>{b.disabled=false});return}
 if(d.pcword2!==undefined)return pcWord(+d.pcword2)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229&&e.target.dataset&&e.target.dataset.pcword!==undefined){e.preventDefault();pcWord(+e.target.dataset.pcword)}});
document.addEventListener('change',e=>{const j=e.target.dataset&&e.target.dataset.pcpick;if(j===undefined||!e.target.files.length)return;pcGot(+j,pcCur.m.parts[+j].zip?pcFile(e.target.files[0]):Promise.resolve(pcPicked(e.target.files)));e.target.value=''});
// 枠の外に落としても、ブラウザーがそのファイルを開いてしまわないように、画面全体で受けとる
addEventListener('dragover',e=>{if(!pcOn())return;e.preventDefault();document.querySelectorAll('.pcdrop').forEach(x=>x.classList.add('on'))});
addEventListener('dragleave',e=>{if(!e.relatedTarget)document.querySelectorAll('.pcdrop').forEach(x=>x.classList.remove('on'))});
addEventListener('drop',e=>{if(!pcOn())return;e.preventDefault();document.querySelectorAll('.pcdrop').forEach(x=>x.classList.remove('on'));const t=e.target.closest&&e.target.closest('.pcdrop')||document.querySelector('.pcpart:not(.done) .pcdrop');if(t)pcGot(+t.dataset.pcdrop,pcDropped(e.dataTransfer))});
addEventListener('paste',e=>{if(!pcOn())return;const c=pcCur,j=c.m.parts.findIndex((q,k)=>q.type==='paste'&&!c.ok[k]);if(j<0)return;e.preventDefault();pcPaste(j,[...((e.clipboardData&&e.clipboardData.files)||[])].find(f=>/^image\//.test(f.type)))});
