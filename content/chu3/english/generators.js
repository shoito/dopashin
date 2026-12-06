// 中3英語の問題（中2の作りを引きつぐ）
Object.assign(ROLE,{W:['n','ポイント'],N:['k',''],C:['n','関係代名詞'],I:['p','to＋原形'],G:['m','〜ing'],P:['g','過去分詞'],X:['x','比較'],M:['p','助動詞'],H:['p','have＋過去分詞'],R:['n','間接疑問'],K:['x','仮定法']});
const PREP3=/^(for|by|with|in|at|to|of|on|from|since|ever|never|already|yet|just|long|times|too|so|enough|old|it|this|you|me|him|us)$/i;
const role3=(a,def)=>/^to$/i.test(a)?'I':/^(have|has|haven't|hasn't|have been|been)$/i.test(a)?'H':/^(who|which|that|whose)$/i.test(a)&&def==='C'?'C':/^(was|were|is|are|am|be)$/i.test(a)&&def!=='K'?'B':/^(will|would|could|can|won't)$/i.test(a)?'M':/ing$/.test(a)?'G':/^(made|written|spoken|taken|used|broken|known|built|done|seen|gone|lost|visited|arrived|finished|rained|wanted|put)$/.test(a)?'P':PREP3.test(a)?'W':def;
function esBl3(it,role){const toks=it.e.split(' '),at=it.a.split(' ');let k=toks.findIndex((t,i)=>at.every((w,j)=>toks[i+j]&&toks[i+j].replace(/[.,?!]$/,'')===w));if(k<0)k=0;const out=[];let buf=[];const flush=()=>{if(buf.length)out.push([buf.join(' '),'N']);buf=[]};
 toks.forEach((t,i)=>{if(i===k){flush();out.push([toks.slice(k,k+at.length).join(' '),role3(it.a,role),'a-pop hot'])}else if(i>k&&i<k+at.length){}else buf.push(t)});flush();return eBl(out)}
const low3=t=>/^(I|I'm|I've|Ken|Kenji|Tom|Ms\.|Mr\.|English|Japan|Kyoto|Osaka|Tokyo|London|Canada|Okinawa|French|Natsume|Soseki|Thai|Green|Tama|April|Friday|Chinese)$/.test(t)?t:t.toLowerCase();
function esCard3(it,role){const ev=vSteps([{s:esBl3(it,role)+eJ(it.j),c:it.x}]);const toks=it.e.replace(/[.?!]$/,'').split(' ');
 if(Math.random()<.3&&toks.length>=4&&toks.length<=11&&!/—/.test(it.e)){const tk=toks.map((t,i)=>i===0?low3(t):t);let w,g=0;do w=sh(tk);while(w.join(' ')===tk.join(' ')&&g++<20);return{type:'order',q:`<p class="lead">日本語に合うように並べかえよう</p><p class="ja">${it.j}</p>`,words:w,toks:tk,ansH:it.e,exp:it.x,say:it.e,evz:ev}}
 const q=Q(`<p class="lead">（　　）に入る語句は？</p><div class="math">${it.blank}</div><p class="ja">${it.j}</p>`,it.a,it.w.map(w=>[w,'形の罠']),`${it.x}<br>→ <b>${it.e}</b>`,null,it.e);if(!/ /.test(it.a))I(q,it.a,{kb:'text'});q.evz=ev;return q}
const ESK3=[['perf','現在完了（継続・経験・完了）','H'],['pprog','現在完了進行形','H'],['bunshi','分詞の後置修飾','P'],['kankei','関係代名詞','C'],['kansetsu','間接疑問','R'],['genkei','want 人 to・let 人 原形・too 〜 to','I'],['katei','仮定法','K']];
const ESD3={};for(const[id,name,role]of ESK3){ESD3[id]=EP3(ES3[id]);deck(id,name,ESD3[id].map(it=>[hash(it.e),()=>esCard3(it,role)]))}
// 現在完了の用法を見分ける
const PUSE=[['I have lived here for five years.','継続'],['She has been busy since Monday.','継続'],['How long have you known him?','継続'],['We have been friends since childhood.','継続'],
 ['I have climbed Mt. Fuji twice.','経験'],['Have you ever been to Hokkaido?','経験'],['He has never seen snow.','経験'],['How many times have you read the book?','経験'],
 ['I have just finished lunch.','完了'],['She has already left home.','完了'],['Have you done your homework yet?','完了'],['The train has just arrived.','完了']];
const PCUE={継続:'for・since・How long → ずっと〜している',経験:'ever・never・once・〜 times → 〜したことがある',完了:'just・already・yet → 〜したところだ・〜してしまった'};
deck('puse','現在完了の用法を見分ける',PUSE.map(([e,u],i)=>['u'+i,()=>{const q=Q(`<p class="lead">この文の現在完了の用法は？</p><div class="math">${e}</div>`,u,['継続','経験','完了'].filter(x=>x!==u).map(x=>[x,'用法の取りちがえ']).concat(['受け身']),`${PCUE[u]}<br>→ <b>${u}</b>`,null,e);q.evz=vSteps([{s:vChips(['継続','経験','完了'].map(k=>[`${k}<small>${PCUE[k].split(' → ')[0]}</small>`,k===u?'r a-pop':'k']),'lab col'),c:PCUE[u]}]);return q}]));
// 過去分詞（不規則動詞）の確認
deck('pp3','過去分詞の形',IRR.map(v=>['pp'+v.b,()=>{const q=Q(L(`「${v.b}（${v.j}）」の過去分詞は？`),v.pp,[v.pp===v.p?v.b+'ed':[v.p,'過去形と混同'],[v.b+'ed','規則変化の罠'],v.b+'en'===v.pp?v.b+'ing':v.b+'en'],`${v.b} → ${v.p} → <b>${v.pp}</b>（現在完了・受け身・分詞で使う）`,()=>pick(IRR).pp,v.pp);I(q,v.pp,{kb:'text'});q.evz=vSteps([{s:vChips([[v.b+'<small>原形</small>','k'],[v.p+'<small>過去形</small>','x'],[v.pp+'<small>過去分詞</small>','r a-pop']],'lab')+eJ(v.j),c:'現在完了 have ＋ 過去分詞'}]);return q}]));
// 2文を関係代名詞でつなぐ
const JOIN=[['I have a friend.','He lives in Paris.','I have a friend who lives in Paris.'],['This is a book.','It is very popular.','This is a book which is very popular.'],['The boy is Ken.','He is playing tennis.','The boy who is playing tennis is Ken.'],['I like the song.','She sang it.','I like the song that she sang.'],['This is the camera.','I bought it last week.','This is the camera which I bought last week.'],['She is a singer.','Everyone knows her.','She is a singer that everyone knows.'],['The dog is mine.','It is sleeping there.','The dog which is sleeping there is mine.'],['I met a girl.','She can speak three languages.','I met a girl who can speak three languages.']];
deck('join','2つの文を関係代名詞でつなぐ',JOIN.map(([a,b,c],i)=>['j'+i,()=>{const toks=c.replace(/\.$/,'').split(' ').map((t,k)=>k===0?low3(t):t);let w;do w=sh(toks);while(w.join(' ')===toks.join(' '));const rel=['who','which','that'].find(r=>toks.includes(r));return{type:'order',q:`<p class="lead">2つの文を1つにしよう</p><p class="ja">${a}<br>${b}</p>`,words:w,toks,ansH:c,exp:`${b.split(' ')[0]==='He'||b.split(' ')[0]==='She'?'人':'もの'} → ${rel}。説明の文を名詞のすぐ後ろに入れる`,say:c,evz:vSteps([{s:eBl([[a.replace(/\.$/,''),'N'],['＋','N'],[b.replace(/\.$/,''),'N']]),c:'同じものを指す語をさがす'},{s:eBl(c.replace(/\.$/,'').split(new RegExp(`(?= ${rel} )|(?<= ${rel})`)).map((p,k)=>[p.trim(),p.trim()===rel?'C':'N',p.trim()===rel?'a-pop hot':''])),c:`${rel} がつなぎ役（代名詞の代わり）`}])}}]));
// 単語
const missp3=e=>{const c=[e.replace(/([aeiou])([aeiou])/,'$2$1'),e.replace(/(.)\1/,'$1'),e.replace(/([bcdfgklmnprst])([aeiouy])/,'$1$1$2'),e.replace(/e$/,''),e.replace(/tion$/,'sion'),e.replace(/ou/,'o'),e.replace(/ie/,'ei'),e.replace(/ce$/,'se')].filter(x=>x!==e&&x.length>1);return c.length?pick(c):e+'e'};
const sim3=(w,pool)=>sh(pool.filter(x=>x.e!==w.e&&x.j!==w.j)).sort((a,b)=>Math.abs(a.e.length-w.e.length)-Math.abs(b.e.length-w.e.length)).slice(0,6);
function wordQ3(w){const pool=WORDS3.filter(x=>x.c===w.c),sim=sim3(w,pool);if(Math.random()<.35||/ /.test(w.e)){const q=Q(L(`「${w.e}」の意味は？`),w.j,sim.slice(0,3).map(x=>x.j),`${w.e} ＝ <b>${w.j}</b>`,null,w.e);q.evz=eWord(w);return q}
 const t=missp3(w.e);const q=I(Q(L(`「${w.j}」を英語で`),w.e,[[t,'つづりの罠'],...sim.slice(0,3).map(x=>x.e)],`${w.j} ＝ <b>${w.e}</b>`,()=>pick(WORDS3).e,w.e),w.e,{kb:'text'});q.evz=eWord(w,t);return q}
for(const[id,name]of WCAT3)deck(id,'単語：'+name,WORDS3.filter(w=>w.c===id).map(w=>[w.e,()=>wordQ3(w)]));
def('slisten3','英文の聞き取り',()=>{const k=pick(ESK3)[0],it=pick(ESD3[k]);if(/—/.test(it.e))return SK.slisten3.g();const others=sh(ESD3[k].filter(x=>x!==it&&!/—/.test(x.e))).slice(0,3);const q=Q(L('英文を聞いて、意味を選ぼう'),it.j,others.map(x=>[x.j,'聞き取りの罠']),`${it.e}<br>→ <b>${it.j}</b>`,null,it.e);q.listen=true;q.evz=vSteps([{s:esBl3(it,'N')+eJ(it.j),c:it.x}]);return q});SK.slisten3.listen=true;
// ===== NEW HORIZON 3 に合わせた追加（Real Life English・SVOC/SVOO・長文） =====
BVIZ.talk3=eBankViz('申し出・意見を言うときの言い方');
BVIZ.svoo3=eBankViz('SVOC：make / keep / find ＋ O ＋ C　SVOO：tell ＋ 人 ＋ that / what 〜');
readDeck('read3','長文を読む',EPSG3);

BVIZ.futei3=eBankViz('It is 〜 for 人 to … / want 人 to … / 間接疑問は主語＋動詞の順');BVIZ.katei3b=eBankViz('仮定法：現実とちがうこと → 過去形で表す');
speakDeck('speak3','スピーキング（言ってみよう）',['p','o','m','k']);
