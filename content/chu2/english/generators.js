// 中2英語の問題
Object.assign(ROLE,{W:['n','ポイント'],N:['k',''],C:['n','接続詞'],I:['p','to＋原形'],G:['m','〜ing'],P:['g','過去分詞'],X:['x','比較'],M:['p','助動詞']});
const PREP=/^(for|by|with|in|at|to|of|on|from|and|or|but|so|some|a lot of|any|one|what|where|how|who|which|me|us|him|her|them)$/i;
const roleOf=(a,def)=>/^to$/i.test(a)?'I':/^(was|were|is|are|am|be|isn't|wasn't|weren't|aren't)$/i.test(a)?'B':/^(will|won't|must|must not|may|shall|could|would|should|can|have to|has to|had to|don't have to|doesn't have to|do|does|did)$/i.test(a)?'M':/ing$/.test(a)&&!/^(going|thing|nothing|something|anything)$/.test(a)?'G':def==='C'&&/^(when|if|because|that|so|but|and|or)$/i.test(a)?'C':PREP.test(a)?'W':def==='G'||def==='I'?'V':def;
// 文をブロックに：答えの部分だけ色をつける
function esBlocks(it,role){const toks=it.e.split(' '),at=it.a.split(' ');let k=toks.findIndex((t,i)=>at.every((w,j)=>toks[i+j]&&toks[i+j].replace(/[.,?!]$/,'')===w));if(k<0)k=0;const out=[];let buf=[];
 const flush=()=>{if(buf.length)out.push([buf.join(' '),'N']);buf=[]};toks.forEach((t,i)=>{if(i===k){flush();out.push([toks.slice(k,k+at.length).join(' '),roleOf(it.a,role),'a-pop hot'])}else if(i>k&&i<k+at.length){}else buf.push(t)});flush();return eBl(out)}
const lowFirst=t=>/^(I|I'm|I'll|Ken|Tom|Yumi|Mr\.|Mt\.|English|Japan|Kyoto|Osaka|Canada|Okinawa|Chinese|Taku|Yuki|Sato|Ken's)$/.test(t)?t:t.toLowerCase();
function esCard(it,role,lead){const blocks=esBlocks(it,role),ev=vSteps([{s:blocks+eJ(it.j),c:it.x}]);
 const toks=it.e.replace(/[.?!]$/,'').split(' ');
 if(Math.random()<.3&&toks.length>=4&&toks.length<=11&&!/—/.test(it.e)){const tk=toks.map((t,i)=>i===0?lowFirst(t):t);let w,g=0;do w=sh(tk);while(w.join(' ')===tk.join(' ')&&g++<20);
  return{type:'order',q:`<p class="lead">日本語に合うように並べかえよう</p><p class="ja">${it.j}</p>`,words:w,toks:tk,ansH:it.e,exp:it.x,say:it.e,evz:ev}}
 const q=Q(`<p class="lead">${lead}</p><div class="math">${it.blank}</div><p class="ja">${it.j}</p>`,it.a,it.w.map(w=>[w,'形の罠']),`${it.x}<br>→ <b>${it.e}</b>`,null,it.e);if(!/ /.test(it.a))I(q,it.a,{kb:'text'});q.evz=ev;return q}
const ESK=[['pprog','過去進行形','B'],['will','未来（will・be going to）','M'],['modal','助動詞（must・have to・should・may）','M'],['conj','接続詞（when・if・because・that）','C'],['there','There is / are','B'],['svoo','いろいろな文の形（SVOO・SVOC）','O'],['toinf','不定詞（to ＋ 動詞）','I'],['ger','動名詞（〜ing）','G'],['comp','比較','X'],['passive','受け身（be ＋ 過去分詞）','P']];
const ESD={};for(const[id,name,role]of ESK){const items=EPARSE(ES[id]);ESD[id]=items;deck(id,name,items.map((it,i)=>[hash(it.e),()=>esCard(it,role,'（　　）に入る語句は？')]))}
// どの用法？（不定詞の3用法）
const TOUSE=[['I want to play the guitar.','名詞的用法（〜すること）'],['My dream is to be a doctor.','名詞的用法（〜すること）'],['To read books is fun.','名詞的用法（〜すること）'],['She started to cry.','名詞的用法（〜すること）'],
 ['I went to the station to meet my friend.','副詞的用法（〜するために）'],['I study hard to pass the test.','副詞的用法（〜するために）'],['I was glad to hear that.','副詞的用法（〜して）'],['He came here to help us.','副詞的用法（〜するために）'],
 ['I have a lot of things to do today.','形容詞的用法（〜するための・〜すべき）'],['I want something to drink.','形容詞的用法（〜するための・〜すべき）'],['There are many places to visit in Nara.','形容詞的用法（〜するための・〜すべき）'],['I had no time to eat lunch.','形容詞的用法（〜するための・〜すべき）']];
const TOK=['名詞的用法（〜すること）','副詞的用法（〜するために）','副詞的用法（〜して）','形容詞的用法（〜するための・〜すべき）'];
deck('touse','不定詞の用法を見分ける',TOUSE.map(([e,u],i)=>['u'+i,()=>{const m=/\b[Tt]o [a-z]+/.exec(e)[0];const q=Q(`<p class="lead">to の使い方は？</p><div class="math">${e.replace(m,'<u>'+m+'</u>')}</div>`,u,TOK.filter(x=>x!==u).map(x=>[x,'用法の取りちがえ']),u.startsWith('名詞')?'「〜すること」と訳すと自然 → 名詞的用法':u.startsWith('副詞')?'動詞の目的「〜するために」や、感情の原因「〜して」→ 副詞的用法':'前の名詞をくわしく説明「〜するための・〜すべき」→ 形容詞的用法',null,e);
 const tk=e.replace(/[.]$/,'').split(' '),k=tk.findIndex(t=>t.toLowerCase()==='to');q.evz=vSteps([{s:eBl([[tk.slice(0,k).join(' '),'N'],[tk.slice(k,k+2).join(' '),'I','a-pop hot'],...(tk.length>k+2?[[tk.slice(k+2).join(' '),'N']]:[])]),c:u.startsWith('形容詞')?`to 〜 が前の名詞「${tk[k-1]}」を説明している`:u.startsWith('名詞')?'to 〜 が動詞の目的語や主語・補語になっている':'to 〜 が動詞や形容詞に「なぜ」をつけ足している'}]);return q}]));
// 不規則動詞の変化
deck('irr','不規則動詞の変化',IRR.flatMap(v=>[['p'+v.b,()=>{const q=Q(L(`「${v.b}（${v.j}）」の過去形は？`),v.p,[[v.b+'ed','規則変化の罠'],v.pp===v.p?v.b+'s':[v.pp,'過去分詞と混同'],v.b+'ing'],`${v.b} → <b>${v.p}</b> → ${v.pp}`,()=>pick(IRR).p,v.p);if(!/ /.test(v.p))I(q,v.p,{kb:'text'});q.evz=irrViz(v,1);return q}],
 ['pp'+v.b,()=>{const q=Q(L(`「${v.b}（${v.j}）」の過去分詞は？`),v.pp,[v.pp===v.p?v.b+'ed':[v.p,'過去形と混同'],[v.b+'ed','規則変化の罠'],v.b+'en'===v.pp?v.b+'ing':v.b+'en'],`${v.b} → ${v.p} → <b>${v.pp}</b>`,()=>pick(IRR).pp,v.pp);I(q,v.pp,{kb:'text'});q.evz=irrViz(v,2);return q}]]));
function irrViz(v,k){const typ=v.b===v.p&&v.p===v.pp?'ABB型でも AAA型（全部同じ）':v.p===v.pp?'ABB型（過去形 ＝ 過去分詞）':v.b===v.pp?'ABA型（原形 ＝ 過去分詞）':'ABC型（全部ちがう）';return vSteps([{s:vChips([[v.b+'<small>原形</small>','k'],[v.p+'<small>過去形</small>',k===1?'r a-pop':'x'],[v.pp+'<small>過去分詞</small>',k===2?'r a-pop':'g']],'lab')+eJ(v.j),c:typ.replace('ABB型でも ','')}])}
// 比較変化
deck('cmpf','比較級・最上級の形',CMP.flatMap(c=>[['er'+c.b,()=>{const q=Q(L(`「${c.b}（${c.j}）」の比較級は？`),c.er,cmpWrong(c,'er'),`${c.b} → <b>${c.er}</b> → ${c.est}`,null,c.er);I(q,c.er,{kb:'text'});q.evz=cmpViz(c,1);return q}],
 ['est'+c.b,()=>{const q=Q(L(`「${c.b}（${c.j}）」の最上級は？`),c.est,cmpWrong(c,'est'),`${c.b} → ${c.er} → <b>${c.est}</b>`,null,c.est);I(q,c.est,{kb:'text'});q.evz=cmpViz(c,2);return q}]]));
function cmpWrong(c,k){const long=/^more /.test(c.er),irr=['good','well','bad','many','much','little'].includes(c.b);const W=k==='er'?[long?c.b+'er':'more '+c.b,irr?c.b+'er':long?'most '+c.b:c.b+'r'+(c.b.endsWith('r')?'':'')+'er',c.est]:[long?c.b+'est':'most '+c.b,irr?c.b+'est':long?'more '+c.b:c.b+'st',c.er];return[...new Set(W.map(x=>x.replace('rrer','rer')))].filter(x=>x!==(k==='er'?c.er:c.est)).map((x,i)=>i===0?[x,'変化の罠']:x).concat([c.b+'s',c.b])}
function cmpViz(c,k){const why=/^more /.test(c.er)?'長い語は more / most をつける':['good','well','bad','many','much','little'].includes(c.b)?'不規則に変化する（覚える！）':/ier$/.test(c.er)?'y → i にかえて er / est':/(.)\1er$/.test(c.er)?'最後の文字を重ねて er / est':/e$/.test(c.b)?'e で終わる語は r / st だけ':'そのまま er / est';return vSteps([{s:vChips([[c.b+'<small>原級</small>','k'],[c.er+'<small>比較級</small>',k===1?'r a-pop':'x'],[c.est+'<small>最上級</small>',k===2?'r a-pop':'g']],'lab')+eJ(c.j),c:why}])}
// 時を表すことばで形を選ぶ
const TS=[['I','私','was'],['Ken','ケン','was'],['My sister','姉','was'],['We','私たち','were'],['They','彼ら','were']];
const TV=[['play','played','playing','tennis','テニスをし'],['study','studied','studying','English','英語を勉強し'],['watch','watched','watching','TV','テレビを見'],['clean','cleaned','cleaning','the room','部屋をそうじし'],['cook','cooked','cooking','dinner','夕食を作り'],['read','read','reading','a book','本を読み'],['write','wrote','writing','a letter','手紙を書き'],['visit','visited','visiting','Kyoto','京都を訪れ']];
const TMS=[['yesterday','昨日','past'],['at that time','そのとき','pprog'],['tomorrow','明日','will'],['every day','毎日','pres'],['now','今','prog'],['next Sunday','次の日曜日に','will'],['last week','先週','past']];
def('tense','時を表すことばで形を選ぶ',()=>{const s=pick(TS),v=pick(TV),t=pick(TMS),T3=s[2]==='was'&&s[0]!=='I',be=s[2]==='was'?(s[0]==='I'?'am':'is'):'are';
 const F={past:v[1],pprog:s[2]+' '+v[2],will:'will '+v[0],pres:T3?(v[0]==='watch'?'watches':v[0]==='study'?'studies':v[0]+'s'):v[0],prog:be+' '+v[2]};const ans=F[t[2]];
 const ja={past:`${t[1]}${v[4]}ました`,pprog:`${t[1]}${v[4].replace(/し$/,'して').replace(/見$/,'見て').replace(/作り$/,'作って').replace(/読み$/,'読んで').replace(/書き$/,'書いて').replace(/訪れ$/,'訪れて')}いました`,will:`${t[1]}${v[4]}ます`,pres:`${t[1]}${v[4]}ます`,prog:`${t[1]}${v[4].replace(/し$/,'して').replace(/見$/,'見て').replace(/作り$/,'作って').replace(/読み$/,'読んで').replace(/書き$/,'書いて').replace(/訪れ$/,'訪れて')}います`}[t[2]];
 const e=`${s[0]} ${ans} ${v[3]} ${t[0]}.`;const q=Q(`<p class="lead">（　　）に入る形は？</p><div class="math">${s[0]} （　　） ${v[3]} ${t[0]}.</div><p class="ja">${s[1]}は${ja}。</p>`,ans,Object.entries(F).filter(([k])=>k!==t[2]).map(([k,x])=>[x,'時の取りちがえ']),`「${t[0]}」→ ${{past:'過去形',pprog:'過去進行形（was / were ＋ 〜ing）',will:'未来（will ＋ 原形）',pres:'現在形',prog:'現在進行形（am / is / are ＋ 〜ing）'}[t[2]]}<br>→ <b>${e}</b>`,null,e);
 q.evz=vSteps([{s:eBl([[s[0],'S'],[ans,t[2]==='will'?'M':t[2]==='pprog'||t[2]==='prog'?'B':'V','a-pop hot'],[v[3],'O'],[t[0],'T','hot']]),c:'時を表すことば（赤）が形を決める'},{s:vChips([['every day<small>現在形</small>',t[2]==='pres'?'r':'k'],['now<small>現在進行形</small>',t[2]==='prog'?'r':'k'],['yesterday<small>過去形</small>',t[2]==='past'?'r':'k'],['at that time<small>過去進行形</small>',t[2]==='pprog'?'r':'k'],['tomorrow<small>未来</small>',t[2]==='will'?'r':'k']],'lab'),c:'時のことばと形のセット'}]);return q});
// 単語
const misspell=e=>{const c=[e.replace(/([aeiou])([aeiou])/,'$2$1'),e.replace(/(.)\1/,'$1'),e.replace(/([bcdfgklmnprst])([aeiouy])/,'$1$1$2'),e.replace(/e$/,''),e.replace(/y$/,'ie'),e.replace(/ck/,'k'),e.replace(/er$/,'ar'),e.replace(/or$/,'er'),e.replace(/tion$/,'sion'),e.replace(/ou/,'o')].filter(x=>x!==e&&x.length>1);return c.length?pick(c):e+'e'};
const simW=(w,pool)=>sh(pool.filter(x=>x.e!==w.e&&x.j!==w.j)).sort((a,b)=>Math.abs(a.e.length-w.e.length)-Math.abs(b.e.length-w.e.length)+(a.e[0]===w.e[0]?-2:0)-(b.e[0]===w.e[0]?-2:0)).slice(0,6);
function wordQ(w){const pool=WORDS.filter(x=>x.c===w.c),sim=simW(w,pool);
 if(Math.random()<.3){const q=Q(L(`「${w.e}」の意味は？`),w.j,sh(sim).slice(0,3).map(x=>x.j),`${w.e} ＝ <b>${w.j}</b>`,null,w.e);q.evz=eWord(w);return q}
 const t=misspell(w.e);const q=I(Q(L(`「${w.j}」を英語で`),w.e,[[t,'つづりの罠'],...sim.slice(0,3).map(x=>x.e)],`${w.j} ＝ <b>${w.e}</b>`,()=>pick(WORDS).e,w.e),w.e,{kb:'text'});q.evz=eWord(w,t);return q}
for(const[id,name]of WCAT)deck(id,'単語：'+name,WORDS.filter(w=>w.c===id).map(w=>[w.e,()=>wordQ(w)]));
def('vlisten2','単語の聞き取り',()=>{const w=pick(WORDS),sim=simW(w,WORDS.filter(x=>x.c===w.c));const q=Q(L('音声を聞いて、意味を選ぼう'),w.j,sim.slice(0,3).map(x=>[x.j,'聞き取りの罠']),`${w.e} ＝ <b>${w.j}</b>`,null,w.e);q.listen=true;q.evz=eWord(w);return q});SK.vlisten2.listen=true;
// 長文の聞き取り：中2の文を聞いて意味を選ぶ
def('slisten','英文の聞き取り',()=>{const k=pick(ESK)[0],it=pick(ESD[k]);if(/—/.test(it.e))return SK.slisten.g();const others=sh(ESD[k].filter(x=>x!==it&&!/—/.test(x.e))).slice(0,3);const q=Q(L('英文を聞いて、意味を選ぼう'),it.j,others.map(x=>[x.j,'聞き取りの罠']),`${it.e}<br>→ <b>${it.j}</b>`,null,it.e);q.listen=true;q.evz=vSteps([{s:esBlocks(it,'N')+eJ(it.j),c:it.x}]);return q});SK.slisten.listen=true;
// ===== NEW HORIZON 2 に合わせた追加（Real Life English・疑問詞＋to・長文） =====
BVIZ.talk2=eBankViz('場面ごとのていねいな言い方');
BVIZ.qto2=eBankViz('疑問詞 ＋ to ＋ 原形 / be ＋ 形容詞 ＋ that 〜');
readDeck('read2','長文を読む',EPSG2);

BVIZ.conj2=eBankViz('接続詞：when（とき）・if（もし）・because（なぜなら）・that（〜ということ）');
speakDeck('speak2','スピーキング（言ってみよう）',['t','m','i','u4','c']);
