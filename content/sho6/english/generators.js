// 小6英語
const AZ='abcdefghijklmnopqrstuvwxyz'.split('');
const SIM={b:'d',d:'b',p:'q',q:'p',m:'n',n:'m',u:'n',h:'n',i:'j',j:'i',g:'q',v:'u',w:'v',e:'c',c:'e',a:'o',o:'a',f:'t',t:'f',l:'i',k:'h',r:'n',s:'z',z:'s',x:'y',y:'v'};
deck('abc','大文字 → 小文字',AZ.map(c=>[c,()=>V(Q(L(`「${c.toUpperCase()}」の小文字は？`),c,[[SIM[c],'形がにている'],pick(AZ.filter(x=>x!==c&&x!==SIM[c])),pick(AZ.filter(x=>x!==c&&x!==SIM[c]))],`${c.toUpperCase()} → <b>${c}</b>${'bdpq'.includes(c)?'<br>b・d・p・q は向きに注意！':''}`,()=>pick(AZ),c.toUpperCase()),{e:eAbc(c)})]));
deck('abc2','アルファベットの順番',AZ.slice(0,25).map((c,i)=>[c,()=>{const nx=AZ[i+1];return Q(L(`アルファベットで「${c.toUpperCase()}」の次は？`),nx.toUpperCase(),[AZ[i+2]?AZ[i+2].toUpperCase():'A',i?AZ[i-1].toUpperCase():'Z',(SIM[nx]||'x').toUpperCase()],`… ${c.toUpperCase()} → <b>${nx.toUpperCase()}</b> → ${(AZ[i+2]||'').toUpperCase()} …`,()=>pick(AZ).toUpperCase())}]));
const PW=[['apple','a'],['bag','b'],['cat','c'],['dog','d'],['egg','e'],['fish','f'],['girl','g'],['hat','h'],['ink','i'],['jam','j'],['king','k'],['lion','l'],['milk','m'],['nose','n'],['orange','o'],['pen','p'],['queen','q'],['rabbit','r'],['sun','s'],['tiger','t'],['umbrella','u'],['violin','v'],['water','w'],['box','x'],['yellow','y'],['zoo','z']];
deck('phon','最初の音',PW.map(([w,c])=>[w,()=>{const q=Q(L('音声を聞いて、単語の最初の文字を選ぼう'),c,[[SIM[c]||'e','音がにている'],pick(AZ.filter(x=>x!==c)),pick(AZ.filter(x=>x!==c))],`<b>${w}</b> → 最初の文字は <b>${c}</b>`,()=>pick(AZ),w);q.listen=true;return q}]));
SK.phon.listen=true;
const DAYS=[['Sunday','日曜日'],['Monday','月曜日'],['Tuesday','火曜日'],['Wednesday','水曜日'],['Thursday','木曜日'],['Friday','金曜日'],['Saturday','土曜日']];
deck('days','曜日',DAYS.flatMap(([e,j],i)=>[[e,()=>V(Q(L(`「${j}」は英語で？`),e,DAYS.filter(d=>d[0]!==e).map(d=>[d[0],(e[0]===d[0][0]?'頭文字がおなじ':null)]).sort(()=>Math.random()-.5),`${j} ＝ <b>${e}</b>（最初は大文字）`,null,e),{e:eCal(DAYS,e)})],[e+'n',()=>{const nx=DAYS[(i+1)%7];return V(Q(L(`${e} の次の日は？`),nx[0],DAYS.filter(d=>d[0]!==nx[0]&&d[0]!==e).map(d=>d[0]),`${e}（${j}）→ <b>${nx[0]}</b>（${nx[1]}）`,null,nx[0]),{e:eCal(DAYS,nx[0])})}]]));
const MONTHS=[['January','1月'],['February','2月'],['March','3月'],['April','4月'],['May','5月'],['June','6月'],['July','7月'],['August','8月'],['September','9月'],['October','10月'],['November','11月'],['December','12月']];
deck('months','月の名前',MONTHS.map(([e,j])=>[e,()=>V(Q(L(`「${j}」は英語で？`),e,sh(MONTHS.filter(m=>m[0]!==e)).slice(0,3).map(m=>[m[0],m[0][0]===e[0]?'頭文字がおなじ':null]),`${j} ＝ <b>${e}</b>`,null,e),{e:eCal(MONTHS,e)})]));
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const nw=n=>n<=20?NUMW[n]:n===100?'one hundred':(['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][Math.floor(n/10)]+(n%10?'-'+NUMW[n%10]:''));
deck('num','数',[3,5,8,11,12,13,14,15,18,20,30,40,50,60,80,90,100,21,45,99].map(n=>['n'+n,()=>{const c=[nw(n)];const tr=n>=13&&n<=19?[[nw(n%10*10||10),'teen と ty の罠']]:n>=30&&n<100&&n%10===0?[[nw(n/10+10),'ty と teen の罠']]:[];return Q(L(`「${n}」を英語で書くと？`),nw(n),[...tr,nw(n+1>100?n-1:n+1),nw(n>1?n-1:2),nw((n*3)%99||7)],`${n} ＝ <b>${nw(n)}</b>${n===40?'（forty。u は入らない！）':n===12?'（twelve）':''}`,()=>nw(R(1,99)),nw(n))}]));

// ---- 表現 ----
const FOOD=[['apples','りんご'],['bananas','バナナ'],['ice cream','アイスクリーム'],['pizza','ピザ'],['curry and rice','カレーライス'],['spaghetti','スパゲッティ']];
const SPORT=[['soccer','サッカー'],['tennis','テニス'],['baseball','野球'],['basketball','バスケットボール'],['swimming','水泳'],['volleyball','バレーボール']];
const AN=[['dogs','犬'],['cats','ねこ'],['rabbits','うさぎ'],['pandas','パンダ']];
def('like','I like 〜 / Do you like 〜?',()=>{const t=R(0,3),[e,j]=pick([...FOOD,...SPORT,...AN]);
 if(t===0)return V(Q(L(`「私は${j}が好きです。」`,`I ___ ${e}.`),'like',[['likes','I には s をつけない'],'am','play'],`I like 〜 ＝ 私は〜が好きです`,null,`I like ${e}.`),{e:vSteps([{s:eBl([['I','S'],['like','V','a-pop'],[e,'O']]),c:'I（私は）→ like（好き）→ 好きなもの'}])});
 if(t===1)return V(Q(L(`「あなたは${j}が好きですか。」`,`___ you like ${e}?`),'Do',[['Are','be動詞と混同'],'Is','Can'],`Do you like 〜? ＝ あなたは〜が好きですか`,null,`Do you like ${e}?`),{e:vSteps([{s:eBl([['Do','A','a-pop'],['you','S'],['like','V'],[e,'O'],['?','Q']]),c:'Do で始めて ? で終わる'}])});
 if(t===2)return Q(L(`Do you like ${e}? — 「はい、好きです。」`),'Yes, I do.',[['Yes, I am.','be動詞と混同'],'No, I don\'t.','Yes, I like.'],`Do you 〜? には <b>Yes, I do.</b> ／ No, I don't. で答える`,null,`Do you like ${e}? Yes, I do.`);
 return Q(L(`「${j}が好きではありません。」`,`I ___ like ${e}.`),"don't",[["not",'not だけでは×'],"am not","doesn't"],`I don't like 〜 ＝ 〜が好きではありません`,null,`I don't like ${e}.`)});
const CANV=[['swim','泳ぐ'],['cook','料理する'],['play the piano','ピアノをひく'],['ride a unicycle','一輪車に乗る'],['run fast','速く走る'],['dance','おどる'],['skate','スケートをする'],['sing well','じょうずに歌う']];
def('can6','I can 〜 / Can you 〜?',()=>{const t=R(0,2),[e,j]=pick(CANV);
 if(t===0)return V(Q(L(`「私は${j}ことができます。」`,`I ___ ${e}.`),'can',[['am','be動詞と混同'],'like','do'],'I can 〜 ＝ 私は〜できます',null,`I can ${e}.`),{e:vSteps([{s:eBl([['I','S'],['can','A','a-pop'],[e.split(' ')[0],'V'],[e.split(' ').slice(1).join(' ')||' ','O']]),c:'can ＋ 動作 ＝ 〜できる'}])});
 if(t===1)return Q(L(`Can you ${e}? — 「いいえ、できません。」`),"No, I can't.",[["No, I don't.",'do と混同'],'Yes, I can.',"No, I am not."],"Can you 〜? には Yes, I can. ／ <b>No, I can't.</b>",null,`Can you ${e}? No, I can't.`);
 return Q(L(`「${j}ことができません。」`,`I ___ ${e}.`),"can't",[["don't",'do と混同'],'not','am not'],"can't（cannot）＝ 〜できない",null,`I can't ${e}.`)});
const WANTS=[['a new bike','新しい自転車'],['a dog','犬'],['a watch','うで時計'],['a computer','コンピューター'],['a cake','ケーキ']];
def('want','I want 〜 / What do you want?',()=>{const t=R(0,2),[e,j]=pick(WANTS);
 if(t===0)return Q(L(`「私は${j}がほしいです。」`,`I ___ ${e}.`),'want',[['wants','I には s をつけない'],'like','am'],'I want 〜 ＝ 私は〜がほしい',null,`I want ${e}.`);
 if(t===1)return Q(L(`「あなたは何がほしいですか。」`,`___ do you want?`),'What',[['Where','場所と混同'],'When','Who'],'What ＝ 何',null,'What do you want?');
 const[f,g]=pick(FOOD);return Q(L(`お店で注文するときの「${g}をください。」に近いのは？`),`I'd like ${f}.`,[[`I like ${f}.`,'「好き」になってしまう'],`I'm ${f}.`,`I can ${f}.`],"I'd like 〜.（I would like）＝ 〜がほしいのですが（ていねい）",null,`I'd like ${f}.`)});
const JOBS=[['doctor','医者'],['teacher','先生'],['soccer player','サッカー選手'],['singer','歌手'],['cook','料理人'],['nurse','看護師'],['pilot','パイロット'],['police officer','警察官'],['florist','花屋'],['vet','獣医']];
def('wantbe','I want to be 〜',()=>{const t=R(0,1),[e,j]=pick(JOBS);
 if(t===0)return V(Q(L(`「私は${j}になりたいです。」`,`I want to ___ a ${e}.`),'be',[['is','be の形を変えた'],'am','do'],'I want to be a 〜 ＝ 私は〜になりたい',null,`I want to be a ${e}.`),{e:vSteps([{s:eBl([['I','S'],['want to','V'],['be','B','a-pop hot'],[`a ${e}`,'O']]),c:'want to be ＝ 〜になりたい'}])});
 const others=sh(JOBS.filter(x=>x[0]!==e)).slice(0,3).map(x=>x[1]);return Q(L(`I want to be a ${e}. の意味は？`),`私は${j}になりたいです。`,others.map(o=>`私は${o}になりたいです。`),`${e} ＝ ${j}`,null,`I want to be a ${e}.`)});
const PREP=[['in','〜の中に'],['on','〜の上に'],['under','〜の下に'],['by','〜のそばに']];
deck('where','Where is 〜? （位置）',PREP.flatMap(([p,j])=>['ball','cat','pen'].map(th=>[p+th,()=>V(Q(L(`Where is the ${th}? 図を見て答えよう`),`It's ${p} the box.`,PREP.filter(x=>x[0]!==p).map(x=>[`It's ${x[0]} the box.`,'位置のことばの罠']),`${p} ＝ ${j}`,null,`Where is the ${th}? It's ${p} the box.`),{q:ePrep(p,th,false),e:ePrep(p,th)})])));
def('when6','When / What time',()=>{const t=R(0,2);
 if(t===0){const[m,mj]=pick(MONTHS),d=R(1,28);return Q(L(`When is your birthday? — 「${mj}${d}日です。」`),`It's ${m} ${d}.`,[[`It's ${d} ${m}.`.replace(/^/,''),'順番の罠'],`It's ${m}.`,`I'm ${m} ${d}.`],'誕生日は「月 → 日」の順。When ＝ いつ',null,`When is your birthday? It's ${m} ${d}.`)}
 if(t===1){const h=R(6,11);return Q(L(`What time do you get up? — 「${h}時に起きます。」`),`I get up at ${nw(h)}.`,[[`I get up in ${nw(h)}.`,'時刻は at'],`I get up on ${nw(h)}.`,`I get up ${nw(h)} at.`],'時刻の前には <b>at</b>',null,`I get up at ${nw(h)}.`)}
 return Q(L('「あなたの誕生日はいつですか。」'),'When is your birthday?',[['What is your birthday?','何（What）といつ（When）'],'Where is your birthday?','Who is your birthday?'],'When ＝ いつ',null,'When is your birthday?')});
const PLACES=[['the zoo','動物園'],['the sea','海'],['Kyoto','京都'],['the mountains','山'],['the park','公園'],['my grandmother\'s house','祖母の家']];
const ENJ=[['swimming','泳ぐこと'],['camping','キャンプ'],['eating','食べること'],['shopping','買い物'],['fishing','つり']];
def('went','I went to 〜 / I enjoyed 〜',()=>{const t=R(0,3),[p,pj]=pick(PLACES),[e,ej]=pick(ENJ);
 if(t===0)return V(Q(L(`「私は夏休みに${pj}へ行きました。」`,`I ___ to ${p} in summer.`),'went',[['go','今のこと（現在）になる'],'goes','going'],'go（行く）の過去 → <b>went</b>（行った）',null,`I went to ${p} in summer.`),{e:vSpell('go','went','go → went（形が全部変わる）')});
 if(t===1)return Q(L(`「${ej}を楽しみました。」`,`I ___ ${e}.`),'enjoyed',[['enjoy','今のこと（現在）'],'enjoys','enjoying'],'enjoy（楽しむ）の過去 → <b>enjoyed</b>',null,`I enjoyed ${e}.`);
 if(t===2)return Q(L('「それはとても楽しかったです。」',"It ___ fun."),'was',[['is','今のこと（現在）'],'were','did'],'is の過去 → <b>was</b>',null,'It was fun.');
 return Q(L('「私はアイスクリームを食べました。」',"I ___ ice cream."),'ate',[['eat','今のこと（現在）'],'eated','eats'],'eat（食べる）の過去 → <b>ate</b>（ed はつかない）',null,'I ate ice cream.')});
const OS=[['I like soccer.','私はサッカーが好きです。'],['I can swim fast.','私は速く泳げます。'],['I want a new bike.','私は新しい自転車がほしいです。'],['I went to the zoo.','私は動物園へ行きました。'],['Do you like cats?','あなたはねこが好きですか。'],['I want to be a doctor.','私は医者になりたいです。'],['My birthday is May 5.','私の誕生日は5月5日です。'],['I get up at six.','私は6時に起きます。'],['Can you play the piano?','あなたはピアノをひけますか。'],['I enjoyed camping.','私はキャンプを楽しみました。']];
deck('ord6','並べかえ',OS.map(([e,j],i)=>['o'+i,()=>{const toks=e.slice(0,-1).split(' ').map((t,k)=>k===0&&t!=='I'&&!/^[A-Z][a-z]+$/.test('x')?t.toLowerCase():t);toks[0]=toks[0]==='i'?'I':toks[0];let w;do w=sh(toks);while(w.join(' ')===toks.join(' '));return{type:'order',q:`<p class="lead">日本語に合うように並べかえよう</p><p class="ja">${j}</p>`,words:w,toks,ansH:e,exp:'主語 → 動詞 → 〜を の順',say:e}}]));
deck('ls6','聞いて意味を選ぶ',OS.map(([e,j],i)=>['l'+i,()=>{const q=Q(L('音声を聞いて、意味を選ぼう'),j,sh(OS.filter(x=>x[0]!==e)).slice(0,3).map(x=>[x[1],'聞き取りの罠']),`${e}<br>→ <b>${j}</b>`,null,e);q.listen=true;return q}]));
SK.ls6.listen=true;
// 単語を聞いて意味を選ぶ（word の問題集を音声で）
def('lword','聞いて単語の意味を選ぶ',()=>{const items=SK.word.items,it=pick(items);const q=Q(L('音声を聞いて、意味を選ぼう'),it[1],it[2].split(',').map(x=>[x,'聞き取りの罠']),`${it[0]} ＝ <b>${it[1]}</b>`,null,it[0]);q.listen=true;return q});SK.lword.listen=true;
// 図のない問題に、文のブロックや順番の図をつける
const addViz=(id,f)=>{const g0=SK[id].g;SK[id].g=()=>{const q=g0();if(!q.evz){try{const v=f(q);if(v)q.evz=v}catch(e){}}return q};if(SK[id].gi){const gi0=SK[id].gi;SK[id].gi=i=>{const q=gi0(i);if(!q.evz){try{const v=f(q);if(v)q.evz=v}catch(e){}}return q}}};
{const add=(id,f)=>{const g0=SK[id].g;SK[id].g=()=>{const q=g0();if(!q.evz){try{const v=f(q);if(v)q.evz=v}catch(e){}}return q};if(SK[id].gi){const gi0=SK[id].gi;SK[id].gi=i=>{const q=gi0(i);if(!q.evz){try{const v=f(q);if(v)q.evz=v}catch(e){}}return q}}};
 const blocks=say=>{const w=say.replace(/[.?!]$/,'').split(' ');const ROLEX={What:'O',do:'A',I:'S',You:'S',you:'S',It:'S',My:'S',Do:'A',Can:'A',can:'A',"can't":'A',"don't":'A',"I'd":'S',like:'V',want:'V',went:'V',enjoyed:'V',ate:'V',was:'B',is:'B',be:'B',get:'V',at:'T'};const out=[];for(let i=0;i<w.length;i++){const r=ROLEX[w[i]];if(r){out.push([w[i],r])}else{const last=out[out.length-1];if(last&&last[1]==='O')last[0]+=' '+w[i];else out.push([w[i],'O'])}}if(/\?$/.test(say))out.push(['?','Q']);return vSteps([{s:eBl(out),c:'だれが → どうする → 何を'}])};
 for(const id of['want','when6','went','like','can6','wantbe'])add(id,q=>q.say&&q.say.split('? ').length<2?blocks(q.say):null);
 add('abc2',q=>{const a=q.ansH,i=AZ.indexOf(a.toLowerCase());return vSteps([{s:vChips(AZ.slice(Math.max(0,i-3),i+3).map(c=>[c.toUpperCase(),c===a.toLowerCase()?'r a-pop':'k'])),c:'順番を確かめよう'}])});
 add('num',q=>vSteps([{s:vChips([['13<small>thirteen</small>','x'],['30<small>thirty</small>','m'],['14<small>fourteen</small>','x'],['40<small>forty</small>','m'],['15<small>fifteen</small>','x'],['50<small>fifty</small>','m']],'lab'),c:'-teen（13〜19）と -ty（20, 30…）'}]));

}
