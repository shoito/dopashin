const SUB=[{en:'I',ja:'私',be:'am'},{en:'you',ja:'あなた',be:'are'},{en:'he',ja:'彼',be:'is'},{en:'she',ja:'彼女',be:'is'},{en:'Ken',ja:'ケン',be:'is'},{en:'Yumi',ja:'ユミ',be:'is'},
{en:'my mother',ja:'私の母',be:'is'},{en:'my brother',ja:'私の兄',be:'is'},{en:'we',ja:'私たち',be:'are'},{en:'they',ja:'彼ら',be:'are'},{en:'Ken and Yumi',ja:'ケンとユミ',be:'are'}];
const t3=s=>s.be==='is',noI=SUB.filter(s=>s.en!=='I');
const VB=[['play','plays','playing',[['tennis','テニスをする','テニスをし','テニスをして'],['the piano','ピアノをひく','ピアノをひき','ピアノをひいて'],['soccer','サッカーをする','サッカーをし','サッカーをして']]],
['study','studies','studying',[['English','英語を勉強する','英語を勉強し','英語を勉強して'],['math','数学を勉強する','数学を勉強し','数学を勉強して']]],
['watch','watches','watching',[['TV','テレビを見る','テレビを見','テレビを見て']]],
['have','has','having',[['breakfast','朝ごはんを食べる','朝ごはんを食べ','朝ごはんを食べて']]],
['make','makes','making',[['lunch','昼ごはんを作る','昼ごはんを作り','昼ごはんを作って'],['a cake','ケーキを作る','ケーキを作り','ケーキを作って']]],
['read','reads','reading',[['a book','本を読む','本を読み','本を読んで']]],
['wash','washes','washing',[['the dishes','お皿を洗う','お皿を洗い','お皿を洗って']]],
['use','uses','using',[['a computer','コンピューターを使う','コンピューターを使い','コンピューターを使って']]],
['write','writes','writing',[['a letter','手紙を書く','手紙を書き','手紙を書いて']]],
['speak','speaks','speaking',[['English','英語を話す','英語を話し','英語を話して']]],
['swim','swims','swimming',[['in the river','川で泳ぐ','川で泳ぎ','川で泳いで']]],
['run','runs','running',[['in the park','公園で走る','公園で走り','公園で走って']]],
['go','goes','going',[['to school','学校へ行く','学校へ行き','学校へ行って']]]].map(([b,s,ing,os])=>({b,s,ing,os}));
function pv(){const v=pick(VB),o=pick(v.os);return{v,o:o[0],dict:o[1],ms:o[2],te:o[3]}}
function sent(sub,x,f){const T=t3(sub),S=cap(sub.en);return{
 pos:[`${S} ${T?x.v.s:x.v.b} ${x.o}.`,`${sub.ja}は${x.ms}ます。`],
 neg:[`${S} ${T?"doesn't":"don't"} ${x.v.b} ${x.o}.`,`${sub.ja}は${x.ms}ません。`],
 q:[`${T?'Does':'Do'} ${sub.en} ${x.v.b} ${x.o}?`,`${sub.ja}は${x.ms}ますか。`],
 can:[`${S} can ${x.v.b} ${x.o}.`,`${sub.ja}は${x.dict}ことができます。`],
 prog:[`${S} ${sub.be} ${x.v.ing} ${x.o}.`,`${sub.ja}は${x.te}います。`],
 past:[`${S} ${x.v.p} ${x.o} yesterday.`,`${sub.ja}は昨日${x.ms}ました。`],
 pneg:[`${S} didn't ${x.v.b} ${x.o} yesterday.`,`${sub.ja}は昨日${x.ms}ませんでした。`],
 pq:[`Did ${sub.en} ${x.v.b} ${x.o} yesterday?`,`${sub.ja}は昨日${x.ms}ましたか。`]}[f]}
const KEY={pos:'ふつうの文「〜します」',neg:"don't / doesn't ＋原形 →「〜しません」",q:'Do / Does で始まる →「〜しますか」',can:'can ＋原形 →「〜できます」',prog:'be動詞 ＋ ing →「〜しています」',past:'過去形 →「〜しました」',pneg:"didn't ＋原形 →「〜しませんでした」",pq:'Did で始まり動詞は原形 →「〜しましたか」'};
const ADJ=['busy','hungry','tired','from Canada','in the gym','happy'];
const beX=s=>`主語が <b>${s.en}</b> → <b>${s.be}</b><br>I → am／you・2人以上 → are／それ以外の1人・1つ → is`;

def('be','am / is / are',()=>{const s=pick(SUB),a=pick(ADJ);
 if(s.en==='I'||Math.random()<.55){const q=`${cap(s.en)} ___ ${a}.`;return Q(L('（　）に入る語は？',q),s.be,sh(['am','is','are','be'].map(w=>[w,'be動詞の罠'])),beX(s),null,q.replace('___',s.be))}
 const A=cap(s.be),q=`___ ${s.en} ${a}?`;return Q(L('（　）に入る語は？',q),A,sh(['Am','Is','Are','Do','Does'].map(w=>[w,/^Do/.test(w)?'be動詞と一般動詞の混同':'be動詞の罠'])),beX(s)+'<br>疑問文は be動詞を主語の前へ',null,q.replace('___',A))});
def('do','do / does（否定・疑問）',()=>{const t=R(0,2),s=pick(t===0?SUB:noI),x=pv(),T=t3(s);
 const ex=`主語 <b>${s.en}</b> は${T?'3人称単数 → <b>does</b>':'3人称単数ではない → <b>do</b>'}<br>do / does のあとの動詞は<b>原形</b>！`;
 if(t===0){const[e,j]=sent(s,x,'neg'),A=T?"doesn't":"don't";return Q(L(j,e.replace(A,'___')),A,sh(["don't","doesn't","isn't","aren't","not"].map(w=>[w,/^do/.test(w)?'三単現の罠':'be動詞と一般動詞の混同'])),ex,null,e)}
 const[e,j]=sent(s,x,'q'),A=T?'Does':'Do';
 if(t===1)return Q(L(j,'___'+e.slice(A.length)),A,sh(['Do','Does','Is','Are'].map(w=>[w,/^Do/.test(w)?'三単現の罠':'be動詞と一般動詞の混同'])),ex,null,e);
 const S=s.en,o=x.o,w=T?[`Does ${S} ${x.v.s} ${o}?`,`Do ${S} ${x.v.b} ${o}?`,`Is ${S} ${x.v.b} ${o}?`]:[`Does ${S} ${x.v.b} ${o}?`,`Do ${S} ${x.v.s} ${o}?`,`Are ${S} ${x.v.b} ${o}?`];
 return Q(L(`正しい英文は？<br>「${j}」`),e,w,ex,null,e)});
const spell=b=>b==='have'?'have → <b>has</b>（とくべつ）':/(s|sh|ch|x|o)$/.test(b)?`${b} → <b>${b}es</b>（es をつける）`:/[^aeiou]y$/.test(b)?`${b} → <b>${b.slice(0,-1)}ies</b>（y を i にかえて es）`:`${b} → <b>${b}s</b>`;
def('3s','三単現の s',()=>{const s=Math.random()<.75?pick(SUB.filter(t3)):pick(SUB.filter(x=>!t3(x))),x=pv(),T=t3(s),A=T?x.v.s:x.v.b;
 const naive=x.v.b+'s'===x.v.s?x.v.b+'es':x.v.b+'s',q=`${cap(s.en)} ___ ${x.o} every day.`;
 return I(Q(L(`（ ${x.v.b} ）を正しい形に`,q),A,sh([[T?x.v.b:x.v.s,'三単現の罠'],[naive,'つづりの罠'],x.v.ing]),T?`主語 ${s.en} は3人称単数（I・you 以外の1人・1つ）→ s をつける<br>${spell(x.v.b)}`:`主語 ${s.en} は3人称単数ではない → <b>原形のまま</b>`,null,q.replace('___',A)),A,{kb:'text'})});
def('beordo','be動詞？一般動詞？',()=>{const s=pick(noI),T=t3(s);
 if(Math.random()<.5){const a=pick(ADJ),A=cap(s.be);return Q(L('（　）に入る語は？',`___ ${s.en} ${a}?`),A,sh(['Is','Are','Do','Does'].map(w=>[w,'be動詞と一般動詞の混同'])),`後ろに<b>一般動詞がない</b>（${a} は動詞ではない）→ be動詞<br>主語 ${s.en} → <b>${A}</b>`,null,`${A} ${s.en} ${a}?`)}
 const x=pv(),[e]=sent(s,x,'q'),A=T?'Does':'Do';return Q(L('（　）に入る語は？','___'+e.slice(A.length)),A,sh(['Is','Are','Do','Does'].map(w=>[w,'be動詞と一般動詞の混同'])),`後ろに一般動詞 <b>${x.v.b}</b> がある → Do / Does<br>主語 ${s.en} → <b>${A}</b>`,null,e)});

const NN=[['box','boxes'],['dish','dishes'],['bus','buses'],['watch','watches'],['city','cities'],['baby','babies'],['dictionary','dictionaries'],['child','children'],['man','men'],['woman','women'],['tomato','tomatoes'],['knife','knives'],['leaf','leaves'],['pen','pens'],['apple','apples'],['boy','boys'],['day','days'],['egg','eggs']];
def('pl','名詞の複数形',()=>{const[n,p]=pick(NN),k=pick(['two','three','four','five']);
 const r=/^(child|man|woman)$/.test(n)?`${n} → <b>${p}</b>（不規則に変化。丸暗記！）`:/(s|sh|ch|x|o)$/.test(n)?`s / sh / ch / x / o で終わる → <b>es</b>`:/[^aeiou]y$/.test(n)?`子音字＋y で終わる → y を i にかえて <b>ies</b>`:/fe?$/.test(n)?`f / fe で終わる → <b>ves</b>`:`ふつうは <b>s</b> をつけるだけ`;
 return I(Q(L(`（ ${n} ）を複数形に`,`${k} ___`),p,sh([n+'s',n+'es',n.replace(/y$/,'ies'),n.replace(/fe?$/,'ves'),n].map(w=>[w,'複数形の罠'])),r+`<br>${n} → ${p}`,()=>pick([n+'ies',n+'ses']),`${k} ${p}`),p,{kb:'text',pre:k})});
const PR=[{ja:'彼',f:['he','his','him','his'],be:'is'},{ja:'彼女',f:['she','her','her','hers'],be:'is'},{ja:'私',f:['I','my','me','mine'],be:'am'},{ja:'私たち',f:['we','our','us','ours'],be:'are'},{ja:'彼ら',f:['they','their','them','theirs'],be:'are'},{ja:'あなた',f:['you','your','you','yours'],be:'are'}];
def('pron','代名詞（I / my / me / mine）',()=>{const p=pick(PR);let c=R(0,3);if(c===2&&p.ja==='私')c=1;
 const T=[[`___ ${p.be} from Canada.`,'は'],['This is ___ bag.','の'],[p.ja==='あなた'?'I like ___.':'Can you help ___?','を'],['This bag is ___.','のもの']][c];
 const fix=w=>c===0&&w!=='I'?cap(w):w,A=fix(p.f[c]),others=sh(PR.filter(x=>x!==p)).map(x=>fix(x.f[c]));
 return Q(L(`「${p.ja}${T[1]}」を英語に`,T[0]),A,[...p.f.map(w=>[fix(w),'格の罠']),...others],`「〜${T[1]}」→ ${['主格','所有格','目的格','所有代名詞'][c]}<br>${p.f.join(' － ')}<br>→ <b>${A}</b>`,null,T[0].replace('___',A))});
const WH=[['What','___ is this?','It is a camera.','物をたずねる'],['Who','___ is that girl?','She is my sister.','人をたずねる'],['Where','___ do you live?','I live in Osaka.','場所をたずねる'],['When','___ is your birthday?','It is May 5.','時・日付をたずねる'],['How many','___ dogs do you have?','I have two dogs.','数をたずねる'],['How old','___ is your brother?','He is fifteen.','年れいをたずねる'],['What time','___ do you get up?','I get up at six.','時刻をたずねる'],['Whose','___ bag is this?','It is mine.','持ち主をたずねる'],['Which','___ do you like, dogs or cats?','I like cats.','どちらかをたずねる'],['How','___ do you go to school?','By bike.','方法をたずねる']];
def('wh','疑問詞',()=>{const w=pick(WH);return Q(L('（　）に入る語は？',`${w[1]}<br>— ${w[2]}`),w[0],sh(WH.filter(x=>x!==w).map(x=>x[0])),`答えが「${w[2]}」→ ${w[3]} → <b>${w[0]}</b>`,null,w[1].replace('___',w[0])+' '+w[2])});

def('can','can（〜できる）',()=>{const s=pick(SUB),x=pv(),[e,j]=sent(s,x,'can'),ex=`can のあとは<b>必ず原形</b>。主語が ${s.en} でも s はつかない<br>否定は can't（cannot）＋原形`;
 if(Math.random()<.55)return Q(L(j,e.replace(' '+x.v.b+' ',' ___ ')),x.v.b,[[x.v.s,'原形の罠'],[x.v.ing,'原形の罠'],['to '+x.v.b,'原形の罠']],ex,null,e);
 const S=cap(s.en),c=[`${S} can't ${x.v.b} ${x.o}.`,`${S} can't ${x.v.s} ${x.o}.`,`${S} ${t3(s)?"doesn't":"don't"} can ${x.v.b} ${x.o}.`,`${S} can ${x.v.b} not ${x.o}.`];
 return Q(L(`正しい英文は？<br>「${s.ja}は${x.dict}ことができません。」`),c[0],c.slice(1),ex,null,c[0])});
const ING=[['play','playing',0],['study','studying',0],['read','reading',0],['cook','cooking',0],['make','making',1],['write','writing',1],['use','using',1],['dance','dancing',1],['come','coming',1],['take','taking',1],['swim','swimming',2],['run','running',2],['sit','sitting',2],['get','getting',2],['stop','stopping',2]];
def('ing','ing形のつづり',()=>{const[v,a,t]=pick(ING);
 return I(Q(L(`（ ${v} ）を ing形に`,`${v} → ___`),a,sh([v+'ing',v+v.at(-1)+'ing',v.replace(/e$/,'')+'ing',v+'eing',v.replace(/e$/,'')+v.replace(/e$/,'').at(-1)+'ing']),['ふつうはそのまま ing','e で終わる → <b>e を消して</b> ing','短い母音＋子音で終わる → <b>最後の字を重ねて</b> ing'][t]+`<br>${v} → <b>${a}</b>`,()=>pick([v+'s',v+'ed']),a),a,{kb:'text'})});
def('prog','現在進行形',()=>{const s=pick(SUB),x=pv(),[e,j]=sent(s,x,'prog'),A=`${s.be} ${x.v.ing}`,wb=s.be==='are'?'is':'are',full=e.replace(/\.$/,' now.');
 return Q(L(j,full.replace(A,'___')),A,[[t3(s)?x.v.s:x.v.b,'進行形の罠'],`${s.be} ${x.v.b}`,`${wb} ${x.v.ing}`],`「〜しています」= <b>be動詞 ＋ ing</b><br>主語 ${s.en} → ${s.be}、${x.v.b} → ${x.v.ing}`,null,full)});
const IMP=[['___ quiet in the library.','Be',['Are','Is',"Don't"],'図書館では静かにしなさい。'],['___ run in the classroom.',"Don't",['Not',"Doesn't","Isn't"],'教室で走ってはいけません。'],['___ play soccer after school.',"Let's",['Lets',"Don't",'Be'],'放課後サッカーをしよう。'],['Please ___ the window.','open',['opens','opening','to open'],'窓を開けてください。'],['___ kind to your friends.','Be',['Are','Do','Is'],'友だちに親切にしなさい。'],["Don't ___ late.",'be',['are','is','do'],'遅れてはいけません。'],['___ your hands before dinner.','Wash',['Washes','Washing','To wash'],'夕食の前に手を洗いなさい。'],['___ use your phone here.',"Don't",["Doesn't",'Not',"Aren't"],'ここで電話を使ってはいけません。']];
def('imp',"命令文・Don't・Let's",()=>{const m=pick(IMP);return Q(L(m[3],m[0]),m[1],m[2],`命令文は<b>動詞の原形</b>で始める（主語なし）<br>be動詞なら Be 〜／禁止は Don't 〜／さそうなら Let's 〜`,null,m[0].replace('___',m[1]))});

const FS=['pos','neg','q','can','prog','past','pneg','pq'];
def('mean','英文の意味',()=>{const f=pick(FS),s=pick(noI),x=pv(),all=FS.map(g=>sent(s,x,g)),i=FS.indexOf(f);
 return Q(L('この英文の意味は？',all[i][0]),all[i][1],sh(all.filter((_,k)=>k!==i).map(a=>a[1])),`${KEY[f]}<br>→ <b>${all[i][1]}</b>`,null,all[i][0])});
def('order','並べかえ',()=>{const f=pick(FS),s=pick(f==='q'||f==='pq'?noI:SUB),x=pv();let[e,j]=sent(s,x,f);
 if(f==='pos'&&Math.random()<.5){e=e.replace(/\.$/,' every day.');j=j.replace('は','は毎日')}
 const toks=e.slice(0,-1).split(' ').map((t,k)=>k===0&&!/^(I|Ken|Yumi)$/.test(t)?t.toLowerCase():t);let w;do w=sh(toks);while(w.join(' ')===toks.join(' '));
 return{type:'order',q:`<p class="lead">日本語に合うように並べかえよう</p><p class="ja">${j}</p>`,words:w,toks,ansH:e,exp:KEY[f],say:e}});

const PAST={play:'played',study:'studied',watch:'watched',have:'had',make:'made',read:'read',wash:'washed',use:'used',write:'wrote',speak:'spoke',swim:'swam',run:'ran',go:'went'};VB.forEach(v=>v.p=PAST[v.b]);
const PV=[['play','played'],['study','studied'],['stop','stopped'],['like','liked'],['live','lived'],['use','used'],['watch','watched'],['visit','visited'],['clean','cleaned'],['try','tried'],['go','went'],['come','came'],['have','had'],['eat','ate'],['see','saw'],['make','made'],['get','got'],['buy','bought'],['take','took'],['write','wrote'],['swim','swam'],['run','ran'],['say','said'],['give','gave'],['know','knew'],['find','found'],['think','thought'],['speak','spoke'],['sit','sat'],['read','read']];
def('pform','過去形のつくり方',()=>{const[v,p]=pick(PV);
 const r=p===v+'d'?'e で終わる → <b>d</b> だけつける':p===v.slice(0,-1)+'ied'?'子音字＋y → y を i にかえて <b>ied</b>':p===v+v.at(-1)+'ed'?'短い母音＋子音 → 最後の字を重ねて <b>ed</b>':p===v+'ed'?'ふつうは <b>ed</b> をつける':'<b>不規則動詞</b>！形が変わるので丸暗記'+(v==='read'?'（つづりは同じで発音が「レッド」になる）':'');
 return I(Q(L(`（ ${v} ）を過去形に`,`${v} → ___`),p,sh([v+'ed',v+'d',v.replace(/y$/,'ied'),/[aeiou][^aeiouwy]$/.test(v)?v+v.at(-1)+'ed':null,v+'s',v+'ing']),`${r}<br>${v} → <b>${p}</b>`,null,p),p,{kb:'text'})});
def('did','過去の文（did）',()=>{const t=R(0,3),s=pick(t===1||t===3?noI:SUB),x=pv(),S=cap(s.en),b=x.v.b,o=x.o;
 const ex=`過去の否定文・疑問文は、主語に関係なく <b>did</b>。did のあとの動詞は<b>原形</b>！`;
 if(t===0){const[e,j]=sent(s,x,'past');return Q(L(`（ ${b} ）を正しい形に<br>${j}`,e.replace(' '+x.v.p+' ',' ___ ')),x.v.p,sh([b,x.v.s,x.v.ing].map(w=>[w,'過去形の罠'])),`yesterday（昨日）があるので過去形<br>${b} → <b>${x.v.p}</b>`,()=>b+'ed',e)}
 if(t===1){const[e,j]=sent(s,x,'pq');return Q(L(j,'___'+e.slice(3)),'Did',sh(['Do','Does','Was','Were']),ex,null,e)}
 if(t===2){const[e,j]=sent(s,x,'pneg');return Q(L(j,e.replace("didn't",'___')),"didn't",sh(["don't","doesn't","wasn't","weren't"].map(w=>[w,'did の罠'])),ex,null,e)}
 const[e,j]=sent(s,x,'pq');return Q(L(`正しい英文は？<br>「${j}」`),e,[`Did ${s.en} ${x.v.p} ${o} yesterday?`,`${T3(s)?'Does':'Do'} ${s.en} ${b} ${o} yesterday?`,`${s.be==='are'?'Were':'Was'} ${s.en} ${b} ${o} yesterday?`],ex,()=>`Did ${s.en} ${x.v.s} ${o} yesterday?`,e)});
const T3=s=>s.be==='is';
def('was','be動詞の過去（was / were）',()=>{const s=pick(SUB),a=pick(ADJ.filter(x=>x!=='from Canada')),A=s.be==='are'?'were':'was',ex=`yesterday → 過去<br>主語 ${s.en} → ${s.be} の過去形 → <b>${A}</b><br>am・is → was／are → were`;
 if(s.en==='I'||Math.random()<.6){const q=`${cap(s.en)} ___ ${a} yesterday.`;return Q(L('（　）に入る語は？',q),A,sh(['was','were','is','are','did'].map(w=>[w,'was と were の罠'])),ex,null,q.replace('___',A))}
 const B=cap(A),q=`___ ${s.en} ${a} yesterday?`;return Q(L('（　）に入る語は？',q),B,sh(['Was','Were','Did','Are'].map(w=>[w,'was と were の罠'])),ex+'<br>疑問文は was / were を主語の前へ',null,q.replace('___',B))});
// ===== 英文を作る：単語カードをえらんで並べ、英文を1つ組み立てる（文字入力はなし）。今日のクエストの最後に1問だけ出る =====
// mkS(日本語, [[カード, 役割, 動き], …], 文末, まぎらわしいカード, ひとこと, {alts, b})
//  まぎらわしいカードは [カード, 罠の名前, ハマりポイントの id]。大事な順に書く（はじめは1枚。慣れると3枚まで出る）
//  alts：ほかにも正しい並べ方（yesterday を文の最初に置くなど）を、カードの番号で書く。b：図の1コマ目に出す、もとの文
const MADJ={busy:['忙しいです','忙しいですか','忙しくありません','忙しかったです'],hungry:['おなかがすいています','おなかがすいていますか','おなかがすいていません','おなかがすいていました'],tired:['疲れています','疲れていますか','疲れていません','疲れていました'],
happy:['幸せです','幸せですか','幸せではありません','幸せでした'],'in the gym':['体育館にいます','体育館にいますか','体育館にいません','体育館にいました'],'from Canada':['カナダ出身です','カナダ出身ですか','カナダ出身ではありません']};
const mkS=(j,ro,end,dec,x,o={})=>{const toks=ro.map(r=>r[0]),e=cap(toks.join(' '))+end,fr=ro.map((r,i)=>[i?r[0]:cap(r[0]),r[1],r[2]||'']);let w;do w=sh(toks);while(w.join(' ')===toks.join(' '));
 return{type:'order',q:`<p class="lead">カードをえらんで、英文を作ろう</p><p class="ja">${j}</p>`,words:w,toks,dec:dec.filter(d=>!toks.includes(d[0])),alts:(o.alts||[]).map(a=>a.map(i=>toks[i])),ansH:e,say:e,
  exp:`${x}<br>${end==='?'?'疑問文は「疑問詞 → Do / Does / Did や be動詞 → だれが → する」の順':'英文は「だれが → する → なにを → どこ・いつ」の順'}`,
  evz:vSteps([...(o.b?[{s:eBl(o.b[0])+eJ(o.b[1]),c:'もとの文（ふつうの文）'}]:[]),{s:eBl(end==='?'?[...fr,['?','Q']]:fr)+eJ(j),c:x}])}};
const MS=SUB.filter(s=>s.en!=='you'),MBN={am:'am not',is:"isn't",are:"aren't"},MIX=['be動詞と一般動詞の混同','e-bedo'],M3=['三単現の罠','e-3s'],MDO=s=>t3(s)?'does':'do',MDN=s=>t3(s)?"doesn't":"don't",
 mBase=(s,x)=>[eForm(s,x,'pos'),sent(s,x,'pos')[1]],mYes=(s,x,f)=>sent(s,x,f)[1].replace('昨日','昨日、'),mOb=s=>s.be==='is'?['are','am']:s.be==='are'?['is','am']:['is','are'],mV=no=>{let x;do x=pv();while(no.includes(x.v.b));return x},mA=no=>pick(Object.keys(MADJ).filter(a=>!no||MADJ[a][3]));
// 決まった文でたずねるもの [日本語, カード, まぎらわしいカード, ひとこと, ほかの並べ方]
const MWH=[['あなたはどこに住んでいますか。',[['where','W'],['do','A'],['you','S'],['live','V']],[['does',...M3],['are',...MIX],['what','疑問詞の罠']],'場所をたずねる → <b>Where</b>'],
['彼はどこに住んでいますか。',[['where','W'],['does','A'],['he','S'],['live','V']],[['lives','原形の罠','e-does'],['do',...M3],['is',...MIX]],'場所をたずねる → <b>Where</b>。does のあとの動詞は原形'],
['あなたの誕生日はいつですか。',[['when','W'],['is','B'],['your birthday','S']],[['where','疑問詞の罠'],['does',...MIX],['are','be動詞の罠']],'時をたずねる → <b>When</b>'],
['あの女の子はだれですか。',[['who','W'],['is','B'],['that girl','S']],[['where','疑問詞の罠'],['does',...MIX],['are','be動詞の罠']],'人をたずねる → <b>Who</b>'],
['あなたは何時に起きますか。',[['what time','W'],['do','A'],['you','S'],['get up','V']],[['are',...MIX],['how many','疑問詞の罠'],['does',...M3]],'時刻をたずねる → <b>What time</b>'],
['あなたは犬を何匹飼っていますか。',[['how many dogs','W'],['do','A'],['you','S'],['have','V']],[['how much dogs','疑問詞の罠'],['are',...MIX],['does',...M3]],'数をたずねる → <b>How many ＋ 複数形</b>'],
['あなたのお兄さんは何歳ですか。',[['how old','W'],['is','B'],['your brother','S']],[['how many','疑問詞の罠'],['does',...MIX],['are','be動詞の罠']],'年れいをたずねる → <b>How old</b>'],
['あなたはどうやって学校へ行きますか。',[['how','W'],['do','A'],['you','S'],['go','V'],['to school','O']],[['what','疑問詞の罠'],['are',...MIX],['does',...M3]],'方法をたずねる → <b>How</b>'],
['これはだれのかばんですか。',[['whose bag','W'],['is','B'],['this','S']],[['who bag','疑問詞の罠'],['does',...MIX],['are','be動詞の罠']],'持ち主をたずねる → <b>Whose ＋ 名詞</b>']];
const MIM=[['教室で走ってはいけません。',[["don't",'A'],['run','V'],['in the classroom','O']],[['running','原形の罠'],["doesn't",'命令文の罠'],["isn't",...MIX]],"「〜してはいけない」は <b>Don't ＋ 原形</b>",[[2,0,1]]],
['ここで電話を使ってはいけません。',[["don't",'A'],['use','V'],['your phone','O'],['here','O']],[['using','原形の罠'],["doesn't",'命令文の罠'],["aren't",...MIX]],"「〜してはいけない」は <b>Don't ＋ 原形</b>",[[3,0,1,2]]],
['遅れてはいけません。',[["don't",'A'],['be','B','hot'],['late','C']],[['are','原形の罠'],["doesn't",'命令文の罠'],['is','原形の罠']],"Don't のあとは原形。be動詞の原形は <b>be</b>"],
['図書館では静かにしなさい。',[['be','B','hot'],['quiet','C'],['in the library','O']],[['are','命令文の罠'],['is','命令文の罠'],['being','命令文の罠']],'命令文は主語なし。be動詞なら <b>Be</b> で始める',[[2,0,1]]],
['友だちに親切にしなさい。',[['be','B','hot'],['kind','C'],['to your friends','O']],[['are','命令文の罠'],['is','命令文の罠'],['being','命令文の罠']],'命令文は主語なし。be動詞なら <b>Be</b> で始める'],
['放課後、サッカーをしましょう。',[["let's",'P'],['play','V'],['soccer','O'],['after school','T']],[['playing','原形の罠'],["don't",'命令文の罠'],['plays','原形の罠']],"さそうときは <b>Let's ＋ 原形</b>",[[3,0,1,2]]],
['窓を開けてください。',[['please','P'],['open','V'],['the window','O']],[['opening','原形の罠'],['opens','原形の罠'],['are',...MIX]],'ていねいに頼むときは <b>Please ＋ 原形</b>',[[1,2,0]]],
['夕食の前に手を洗いなさい。',[['wash','V'],['your hands','O'],['before dinner','T']],[['washing','命令文の罠'],['washes','命令文の罠'],['are',...MIX]],'命令文は主語なし。動詞の <b>原形</b> で始める',[[2,0,1]]]];
const MTH=[['公園に犬が2匹います。',['are','two dogs','in the park']],['箱の中にりんごが3つあります。',['are','three apples','in the box']],['教室に生徒が5人います。',['are','five students','in the classroom']],['机の上に本が1冊あります。',['is','a book','on the desk']],['私の町に駅が1つあります。',['is','a station','in my town']],['私の家の近くに公園が1つあります。',['is','a park','near my house']]];
// [カードの id, 問題の作り方, もとになる文法]。もとの文法を日をあけて2回以上正解したら、今日のクエストの最後に出る（game.js の finCard）
const MK=[
['be',()=>{const s=pick(MS),a=mA(),[b,c]=mOb(s);return mkS(`${s.ja}は${MADJ[a][0]}。`,[[s.en,'S'],[s.be,'B','a-pop hot'],[a,'C']],'.',[[b,'be動詞の罠'],[MDO(s),...MIX],[c,'be動詞の罠']],`主語が ${s.en} → <b>${s.be}</b>`)},'be'],
['ben',()=>{const s=pick(MS),a=mA(),n=MBN[s.be],[b]=mOb(s);return mkS(`${s.ja}は${MADJ[a][2]}。`,[[s.en,'S'],[n,'B','a-pop hot'],[a,'C']],'.',[[MDN(s),...MIX],[MBN[b],'be動詞の罠']],`be動詞の否定文は、be動詞のあとに not → <b>${n}</b>`,{b:[[[cap(s.en),'S'],[s.be,'B'],[a,'C']],`${s.ja}は${MADJ[a][0]}。`]})},'be'],
['beq',()=>{const s=pick(noI),a=mA(),[b,c]=mOb(s);return mkS(`${s.ja}は${MADJ[a][1]}。`,[[s.be,'B','a-pop hot'],[s.en,'S'],[a,'C']],'?',[[MDO(s),...MIX],[b,'be動詞の罠'],[c,'be動詞の罠']],'疑問文は <b>be動詞を主語の前</b> に出す',{b:[[[cap(s.en),'S'],[s.be,'B'],[a,'C']],`${s.ja}は${MADJ[a][0]}。`]})},'be'],
['neg',()=>{const s=pick(MS),x=pv(),T=t3(s);return mkS(sent(s,x,'neg')[1],[[s.en,'S'],[MDN(s),'A','a-pop'],[x.v.b,'V',T?'hot':''],[x.o,'O']],'.',T?[["don't",...M3],[x.v.s,'原形の罠','e-does'],["isn't",...MIX]]:[["doesn't",...M3],[MBN[s.be],...MIX],[x.v.s,...M3]],ECAP.neg(s,T),{b:mBase(s,x)})},'do'],
['q',()=>{const s=pick(noI),x=pv(),T=t3(s);return mkS(sent(s,x,'q')[1],[[MDO(s),'A','a-pop'],[s.en,'S'],[x.v.b,'V',T?'hot':''],[x.o,'O']],'?',T?[['do',...M3],[x.v.s,'原形の罠','e-does'],['is',...MIX]]:[['does',...M3],['are',...MIX],[x.v.s,...M3]],ECAP.q(s,T),{b:mBase(s,x)})},'do'],
['can',()=>{const s=pick(MS),x=pv(),T=t3(s),n=Math.random()<.5;return mkS(n?`${s.ja}は${x.dict}ことができません。`:sent(s,x,'can')[1],[[s.en,'S'],[n?"can't":'can','A','a-pop'],[x.v.b,'V',T?'hot':''],[x.o,'O']],'.',[[T?x.v.s:x.v.ing,'原形の罠'],n?[MDN(s),'can の罠']:['to','原形の罠'],n?['not','can の罠']:[s.be,...MIX]],n?ECAP.cneg():ECAP.can(),{b:mBase(s,x)})},'can'],
['wh',()=>{const[j,r,d,x]=pick(MWH);return mkS(j,r,'?',d,x)},'wh'],
['imp',()=>{const[j,r,d,x,alts]=pick(MIM);return mkS(j,r,'.',d,x,{alts})},'imp'],
['3s',()=>{const s=pick(SUB.filter(t3)),x=pv(),b=x.v.b,z=/e$/.test(b)&&b!=='have'?null:b+'s'===x.v.s?b+'es':b+'s';return mkS(`${s.ja}は毎日、${x.ms}ます。`,[[s.en,'S','hot'],[x.v.s,'V','a-pop'],[x.o,'O'],['every day','T']],'.',[[b,...M3],[x.v.ing,'進行形の罠'],...(z?[[z,'つづりの罠']]:[])],ECAP.pos(s,true),{alts:[[3,0,1,2]]})},'3s'],
['prog',()=>{const s=pick(MS),x=mV(['go']),[b]=mOb(s);return mkS(`${s.ja}は今、${x.te}います。`,[[s.en,'S'],[s.be,'B','a-pop'],[x.v.ing,'V','a-pop'],[x.o,'O'],['now','T']],'.',[[x.v.b,'進行形の罠','e-prog'],[b,'be動詞の罠'],[MDO(s),'進行形の罠','e-prog']],ECAP.prog(s),{b:mBase(s,x),alts:[[4,0,1,2,3],[0,1,4,2,3]]})},'prog'],
['want',()=>{const s=pick(MS),x=pv(),T=t3(s);return mkS(`${s.ja}は${x.ms}たい${/^(I|we)$/.test(s.en)?'です':'と思っています'}。`,[[s.en,'S'],[T?'wants':'want','V'],['to','P','a-pop'],[x.v.b,'V','hot'],[x.o,'O']],'.',[[x.v.ing,'to の罠'],[T?'want':'wants',...M3],[x.v.s,'to の罠']],`「〜したい」は <b>want to ＋ 原形</b>${T?`。主語 ${s.en} は3人称単数 → <b>wants</b>`:''}`)},'want1'],
['past',()=>{const s=pick(MS),x=pv(),b=x.v.b,p=x.v.p,r=/e$/.test(b)?b+'d':b+'ed';return mkS(mYes(s,x,'past'),[[s.en,'S'],[p,'V','a-pop hot'],[x.o,'O'],['yesterday','T']],'.',[[b,'過去形の罠'],...(r===p?[]:[[r,'過去形の罠']]),[s.be==='are'?'were':'was',...MIX],[x.v.s,'過去形の罠']],`昨日のこと → 過去形。${b} → <b>${p}</b>`,{b:mBase(s,x),alts:[[3,0,1,2]]})},'did'],
['pneg',()=>{const s=pick(MS),x=pv();return mkS(mYes(s,x,'pneg'),[[s.en,'S'],["didn't",'A','a-pop'],[x.v.b,'V','hot'],[x.o,'O'],['yesterday','T']],'.',[[x.v.p,'did の罠','e-did'],[MDN(s),'did の罠'],[s.be==='are'?"weren't":"wasn't",...MIX],[x.v.s,'原形の罠']],ECAP.pneg(),{b:[eForm(s,x,'past'),mYes(s,x,'past')],alts:[[4,0,1,2,3]]})},'did'],
['pq',()=>{const s=pick(noI),x=pv();return mkS(mYes(s,x,'pq'),[['did','A','a-pop'],[s.en,'S'],[x.v.b,'V','hot'],[x.o,'O'],['yesterday','T']],'?',[[x.v.p,'did の罠','e-did'],[MDO(s),'did の罠'],[s.be==='are'?'were':'was',...MIX],[x.v.s,'原形の罠']],ECAP.pq(),{b:[eForm(s,x,'past'),mYes(s,x,'past')],alts:[[4,0,1,2,3]]})},'did'],
['was',()=>{const s=pick(MS),a=mA(1),w=s.be==='are'?'were':'was';return mkS(`${s.ja}は昨日、${MADJ[a][3]}。`,[[s.en,'S'],[w,'B','a-pop hot'],[a,'C'],['yesterday','T']],'.',[[w==='was'?'were':'was','was と were の罠','e-was'],['did',...MIX],[s.be,'過去形の罠']],`昨日のこと → ${s.be} の過去形 <b>${w}</b>`,{b:[[[cap(s.en),'S'],[s.be,'B'],[a,'C']],`${s.ja}は${MADJ[a][0]}。`],alts:[[3,0,1,2]]})},'was'],
['there',()=>{const[j,[b,n,p]]=pick(MTH),z=b==='are';return mkS(j,[['there','P'],[b,'B','a-pop hot'],[n,'S'],[p,'O']],'.',[[z?'is':'are','be動詞の罠'],[z?'have':'has','there の罠'],[z?'they':'it','there の罠']],`うしろの名詞が${z?'複数':'1つ'} → <b>There ${b}</b>`,{alts:[[3,0,1,2]]})},'there1']];
deck('make','英文を作る',MK);SK.make.fin=1;SK.make.need=MK.map(m=>m[2]);
// ---- リスニング：英文は見せずに音声だけで答える ----
def('listen','聞いて意味を選ぶ',()=>{const f=pick(FS),s=pick(noI),x=pv(),all=FS.map(g=>sent(s,x,g)),i=FS.indexOf(f);
 const q=Q(L('音声を聞いて、意味を選ぼう'),all[i][1],sh(all.filter((_,k)=>k!==i).map(a=>[a[1],'聞き取りの罠'])),`${KEY[f]}<br>→ <b>${all[i][1]}</b>`,null,all[i][0]);q.listen=true;return q});
def('ldict','聞いて並べかえる',()=>{const o=SK.order.g();o.q='<p class="lead">聞こえた英文の順に、単語を並べよう</p>';o.listen=true;return o});
SK.listen.listen=SK.ldict.listen=true;

// ===== 解説に図をつける（どの文をつくったかを記録して、変化をコマ送りで見せる） =====
let ELAST=null;{const s0=sent,p0=pv;sent=(s,x,f)=>{ELAST={s,x};return s0(s,x,f)}}
for(const id of Object.keys(SK)){const g0=SK[id].g;SK[id].g=()=>{ELAST=null;const q=g0();if(q.evz)return q;try{q.evz=eViz(id,q)}catch(e){}if(!q.evz)delete q.evz;return q}}
function eViz(id,q){const say=(q.say||q.ansH||'').replace(/<[^>]+>/g,'');
 if(ELAST&&!['be','was','pron','wh','imp','pl','ing','pform'].includes(id)){const{s,x}=ELAST,norm=t=>t.replace(/ (every day|now)\./,'.').replace(/[.?]$/,'').toLowerCase();const f=FS.find(g=>norm(sent(s,x,g)[0])===norm(say));if(f)return eSteps(s,x,f);if(/can't/.test(say))return eSteps(s,x,'cneg')}
 if(id==='be'||id==='was'||id==='beordo'){const isQ=/\?$/.test(say),s=isQ?SUB.map(x=>x.en).sort((a,b)=>b.length-a.length).find(e=>say.includes(' '+e+' ')):null;return eBeSteps(say,s,isQ)}
 if(id==='pron'){const c=['主格','所有格','目的格','所有代名詞'].findIndex(t=>q.exp.includes(t));const p=PR.find(r=>r.f[c]&&r.f[c].toLowerCase()===q.ansH.toLowerCase()&&q.q.includes(r.ja))||PR.find(r=>r.f[c]&&r.f[c].toLowerCase()===q.ansH.toLowerCase());return vSteps([{s:ePron(p,c),c:`「${["〜は","〜の","〜を","〜のもの"][c]}」の列から選ぶ`}])}
 if(id==='wh'){const w=WH.find(x=>x[0]===q.ansH);return vSteps([{s:eWh(w),c:"答えの文から、何をたずねているかを考える"}])}
 if(['pl','ing','pform','3s'].includes(id)){const m=q.q.match(/（ (\S+) ）/);if(m){const to=id==='pl'?q.ansH.replace(/^\S+ /,''):q.ansH;if(m[1]!==to)return vSpell(m[1],to,q.exp.split('<br>')[0])}}
 if(id==='imp'){const w=say.replace(/[.!]$/,'').split(' ');const k=w[0]==="Don't"||w[0]==="Let's"||w[0]==='Please'?1:0;return vSteps([{s:eBl([...(k?[[w[0],'A','a-pop']]:[]),[w[k],'V','hot'],[w.slice(k+1).join(' '),'O']]),c:'主語を言わず、<b>動詞の原形</b>で始める'}])}}

// ===== 単語（約530語）：日本語 → 英語（覚えてきたらつづりを入力）、ときどき 英語 → 日本語 =====
const misspell=e=>{const c=[e.replace(/([aeiou])([aeiou])/,'$2$1'),e.replace(/(.)\1/,'$1'),e.replace(/([bcdfgklmnprst])([aeiouy])/,'$1$1$2'),e.replace(/e$/,''),e.replace(/y$/,'ie'),e.replace(/ck/,'k'),e.replace(/er$/,'ar'),e.replace(/or$/,'er'),e.replace(/s$/,'')].filter(x=>x!==e&&x.length>1);return c.length?pick(c):e+'e'};
const simW=(w,pool)=>sh(pool.filter(x=>x.e!==w.e&&x.j!==w.j)).sort((a,b)=>Math.abs(a.e.length-w.e.length)-Math.abs(b.e.length-w.e.length)+(a.e[0]===w.e[0]?-2:0)-(b.e[0]===w.e[0]?-2:0)).slice(0,6);
function wordQ(w){const pool=WORDS.filter(x=>x.c===w.c),sim=simW(w,pool);
 if(Math.random()<.25){const q=Q(L(`「${w.e}」の意味は？`),w.j,sh(sim).slice(0,3).map(x=>x.j),`${w.e} ＝ <b>${w.j}</b>`,null,w.e);q.evz=eWord(w);return q}
 const t=misspell(w.e);const q=I(Q(L(`「${w.j}」を英語で`),w.e,[[t,'つづりの罠'],...sim.slice(0,2).map(x=>x.e)],`${w.j} ＝ <b>${w.e}</b>`,()=>pick(WORDS).e,w.e),w.e,{kb:'text'});q.evz=eWord(w,t);return q}
for(const[id,name]of WCAT)deck(id,'単語：'+name,WORDS.filter(w=>w.c===id).map(w=>[w.e,()=>wordQ(w)]));
def('vlisten','単語の聞き取り',()=>{const w=pick(WORDS),sim=simW(w,WORDS.filter(x=>x.c===w.c));const q=Q(L('音声を聞いて、意味を選ぼう'),w.j,sim.slice(0,3).map(x=>[x.j,'聞き取りの罠']),`${w.e} ＝ <b>${w.j}</b>`,null,w.e);q.listen=true;q.evz=eWord(w);return q});SK.vlisten.listen=true;

// ===== 時刻・日付・Which / Whose / How many / How much =====
const ORD=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth','thirteenth','fourteenth','fifteenth','sixteenth','seventeenth','eighteenth','nineteenth','twentieth'];
def('wh2','時刻・日付・Which・Whose',()=>{const t=R(0,5);
 if(t===0){const h=R(1,12),m=pick([0,10,15,20,30,40,45,50]),say=m?`It's ${nwE(h)} ${nwE(m)}.`:`It's ${nwE(h)} o'clock.`;return V(Q(L(`What time is it? — 「${h}時${m?m+'分':''}です。」`),say,[[m?`It's ${nwE(m)} ${nwE(h)}.`:`It's ${nwE(h)}.`,'時と分の順番'],`It's ${nwE(h===12?1:h+1)} ${m?nwE(m):"o'clock"}.`,`I'm ${nwE(h)} ${m?nwE(m):"o'clock"}.`].filter(x=>(Array.isArray(x)?x[0]:x)!==say),`時刻は <b>It's ＋ 時 ＋ 分</b>。ちょうどなら o'clock`,()=>`It's ${nwE(R(1,12))} ${nwE(pick([5,25,35]))}.`,`What time is it? ${say}`),{e:eClock(h,m,say)})}
 if(t===1){const d=R(1,20),M=pick(['April','May','July','October','December']);const a=`It's ${M} ${ORD[d-1]}.`;return Q(L(`What's the date today? — 「${M} の ${d} 日です。」`),a,[[`It's ${M} ${nwE(d)}.`,'日付は序数（first, second…）'],`It's ${ORD[d-1]} ${M}.`,`It's ${M} ${ORD[d%20]}.`],`日付は <b>序数</b>：1日 first、2日 second、3日 third…`,null,a)}
 if(t===2){const p=pick([['red','blue'],['this','that'],['dogs','cats'],['summer','winter']]);return Q(L(`「${p[0]} と ${p[1]}、どちらが好きですか。」`,`___ do you like, ${p[0]} or ${p[1]}?`),'Which',[['What','「どちら」は Which'],'Who','Where'],`2つ・いくつかから選ぶ → <b>Which</b>（A or B）`,null,`Which do you like, ${p[0]} or ${p[1]}?`)}
 if(t===3){const o=pick(['bag','pen','notebook','cap']);return Q(L(`「これはだれのかばんですか。」→「ケンのものです。」`.replace('かばん',{bag:'かばん',pen:'ペン',notebook:'ノート',cap:'ぼうし'}[o]),`___ ${o} is this? — It's Ken's.`),'Whose',[['Who','「だれの」は Whose'],'Which','What'],`だれの → <b>Whose ＋ 名詞</b>。答えは Ken's（ケンのもの）`,null,`Whose ${o} is this? It's Ken's.`)}
 if(t===4){const n=R(2,9),o=pick(['dogs','books','pens','brothers']);return Q(L(`「あなたは何${o==='brothers'?'人の兄弟':'個（匹・冊）の'+{dogs:'犬',books:'本',pens:'ペン'}[o]}を持っていますか。」`,`How ___ ${o} do you have?`),'many',[['much','数えられるものは many'],'old','long'],`数をたずねる → <b>How many ＋ 複数形</b>`,null,`How many ${o} do you have?`)}
 const p=pick([100,250,500,800,1000]);return Q(L(`「これはいくらですか。」`,`How ___ is this?`),'much',[['many','値段は much'],'old','long'],`値段をたずねる → <b>How much</b>`,null,'How much is this?')});
const nwE=n=>n<=20?['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'][n]:(['','','twenty','thirty','forty','fifty'][Math.floor(n/10)]+(n%10?'-'+['','one','two','three','four','five','six','seven','eight','nine'][n%10]:''));
{const g0=SK.wh2.g;SK.wh2.g=()=>{const q=g0();if(!q.evz){const a=plain(q.ansH);if(/first|second|third|th\./.test(a)){const d=ORD.findIndex(o=>a.includes(o+'.'));q.evz=vSteps([{s:vChips(ORD.slice(0,Math.max(5,d+2)).map((o,i)=>[`${o}<small>${i+1}日</small>`,i===d?'r a-pop':'k']),'lab'),c:'日付は序数。1・2・3 は first・second・third（とくべつ）'}])}else q.evz=vSteps([{s:vChips([['Which<small>どちら</small>','k'],['Whose<small>だれの</small>','k'],['How many<small>いくつ（数）</small>','k'],['How much<small>いくら</small>','k'],['What<small>何</small>','k']].map(x=>a.startsWith(x[0].split('<')[0])||a===x[0].split('<')[0].split(' ')[1]?[x[0],'r a-pop']:x),'lab'),c:'何をたずねたいかで疑問詞を選ぶ'}])}return q}}
// ===== NEW HORIZON 1 に合わせた追加（There is・過去進行形・感嘆文・want to・会話・長文） =====
BVIZ.there1=eBankViz('There is ＋ 単数 / There are ＋ 複数');
BVIZ.pprog1=eBankViz('過去進行形：was / were ＋ 〜ing');
BVIZ.kantan=eBankViz('How ＋ 形容詞！ / What a ＋ 形容詞 ＋ 名詞！');
BVIZ.want1=eBankViz('want to ＋ 原形 / look ＋ 形容詞');
BVIZ.talk1=eBankViz('場面ごとのきまった言い方');
readDeck('read1','長文を読む',EPSG1);
speakDeck('speak1','スピーキング（言ってみよう）',['v','n','u5','c','p']);
