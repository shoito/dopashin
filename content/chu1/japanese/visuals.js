// 国語の図解：文節の区切り、品詞の分類表、返り点の読む順、歴史的仮名遣いの書きかえ など
const HL='var(--c2,#ff3b5c)',BLU='#2b6bff';
const sT=(x,y,t,o='')=>vT(x,y,t,`font-size="12" font-weight="800" fill="currentColor" paint-order="stroke" stroke="var(--card,#fff)" stroke-width="4" stroke-linejoin="round" ${o}`);
const jBig=(t,cls='')=>`<div class="spell ${cls}" style="font-size:clamp(22px,6.4vw,30px)">${t}</div>`;
// ---- 文節・単語の区切り ----
function jSlice(full,parts,kind='文節'){const body=full.replace(/[。、]$/,'');const ne=parts.map((p,i)=>`<span>${p}</span>${i<parts.length-1?`<span class="sp-add a-pop" style="animation-delay:${i*.25}s">${kind==='文節'?'ネ':'／'}</span>`:''}`).join('');
 return vSteps([{s:jBig(body+'。'),c:kind==='文節'?'声に出して、「ネ」を入れて自然に区切れる所をさがす':'文節に分けてから、さらに意味をもつ最小の単位に分ける'},
  {s:jBig(ne+'。'),c:kind==='文節'?'「ネ」が入る所が文節の切れ目':'名詞・助詞・動詞・助動詞……と、品詞ごとに分ける'},
  {s:vChips(parts.map((p,i)=>[`${p}<small>${i+1}</small>`,i%2?'n':'x','a-pop']),'lab'),c:`${kind}は <b>${parts.length} つ</b>`}])}
// 文の成分：chips に役割ラベル
const SEI={主語:'x',述語:'m',修飾語:'g',接続語:'p',独立語:'n'};
function jSeibun(chunks,hlIdx,role,note){return vSteps([{s:vChips(chunks.map((c,i)=>[`${c}<small>${i===hlIdx?role:''}</small>`,i===hlIdx?(SEI[role]||'r')+' a-pop hot':'k']),'lab'),c:note||`「${chunks[hlIdx]}」は <b>${role}</b>`}])}
// ---- 品詞の分類表（10品詞） ----
const HN=['動詞','形容詞','形容動詞','名詞','副詞','連体詞','接続詞','感動詞','助動詞','助詞'];
const HPATH={動詞:['自立語','活用する','ウ段で終わる'],形容詞:['自立語','活用する','「い」で終わる'],形容動詞:['自立語','活用する','「だ・です」'],名詞:['自立語','活用しない','主語になる'],副詞:['自立語','活用しない','おもに用言を修飾'],連体詞:['自立語','活用しない','体言を修飾'],接続詞:['自立語','活用しない','接続語になる'],感動詞:['自立語','活用しない','独立語になる'],助動詞:['付属語','活用する',''],助詞:['付属語','活用しない','']};
function jHinshi(hl=''){const W=340,cw=(W-10)/10,X=i=>5+cw*i+cw/2,p=HPATH[hl]||[];let g='';
 const box=(x,y,w,t,on)=>`<rect x="${x-w/2}" y="${y-12}" width="${w}" height="24" rx="8" fill="${on?HL:'currentColor'}" fill-opacity="${on?.9:.08}"/>`+vT(x,y+5,t,`text-anchor="middle" font-size="11" font-weight="900" fill="${on?'#fff':'currentColor'}"`);
 const ln=(x1,y1,x2,y2,on)=>`<path d="M${x1} ${y1}V${(y1+y2)/2}H${x2}V${y2}" fill="none" stroke="${on?HL:'currentColor'}" stroke-width="${on?3:1.2}" stroke-opacity="${on?1:.4}"/>`;
 const isJ=p[0]==='自立語',isK=p[1]==='活用する';
 g+=box(X(4),18,60,'単語',!!hl)+ln(X(4),30,X(3.5),52,isJ)+ln(X(4),30,X(8.5),52,!isJ&&!!hl);
 g+=box(X(3.5),62,70,'自立語',isJ)+box(X(8.5),62,70,'付属語',!isJ&&!!hl);
 g+=ln(X(3.5),74,X(1),96,isJ&&isK)+ln(X(3.5),74,X(5.5),96,isJ&&!isK)+box(X(1),106,80,'活用する',isJ&&isK)+box(X(5.5),106,80,'活用しない',isJ&&!isK);
 HN.forEach((n,i)=>{const on=n===hl;let par=i<3?[X(1),118]:i<8?[X(5.5),118]:[X(8.5),74];g+=ln(par[0],par[1],X(i),146,on)+`<rect x="${X(i)-cw/2+1}" y="146" width="${cw-2}" height="${n.length*13+14}" rx="7" fill="${on?HL:'var(--c,#ffd23f)'}" fill-opacity="${on?1:.45}"${on?' class="a-pop d2"':''}/>`+vT(X(i),160,n,`writing-mode="tb" font-size="12" font-weight="900" fill="${on?'#fff':'currentColor'}" letter-spacing="1"`)});
 g+=vT(X(8),88,'活用する｜しない','text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor" fill-opacity=".7"');
 if(hl&&p[2])g+=sT(W/2,232,`${hl}：${p.filter(Boolean).join(' → ')}`,'text-anchor="middle" fill="'+HL+'"');
 return vS(W,240,g,'品詞の分類')}
// ---- 返り点：chars=[[字,記号]] 記号は 'レ' '一' '二' '' ----
function kaeriOrder(ch){const n=ch.length,ord=[],done=new Array(n).fill(false);const read=i=>{done[i]=true;ord.push(i)};
 let i=0;const stack=[];while(i<n){const m=ch[i][1];if(m==='レ'){i++;continue}if(m==='二'){stack.push(i);i++;continue}
  read(i);let k=i;while(k-1>=0&&ch[k-1][1]==='レ'&&!done[k-1]){read(k-1);k--}
  if(m==='一'&&stack.length){const j=stack.pop();read(j);let kk=j;while(kk-1>=0&&ch[kk-1][1]==='レ'&&!done[kk-1]){read(kk-1);kk--}}i++}
 return ord}
function jKaeri(ch,kaki){const ord=kaeriOrder(ch),W=Math.max(200,ch.length*54+40),cell=(x,c,m,num,d)=>`<text x="${x}" y="70" text-anchor="middle" font-size="34" font-weight="900" fill="currentColor">${c}</text>`+(m?`<text x="${x-24}" y="${m==='レ'?92:96}" font-size="15" font-weight="900" fill="${HL}">${m}</text>`:'')+(num!=null?`<g class="a-pop" style="animation-delay:${d*.45}s"><circle cx="${x}" cy="22" r="13" fill="${HL}"/><text x="${x}" y="27" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${num}</text></g>`:'');
 const base=n=>vS(W,110,ch.map(([c,m],i)=>cell(30+i*54,c,m,n?ord.indexOf(i)+1:null,ord.indexOf(i))).join(''),'返り点つきの漢文');
 const fr=[{s:base(false),c:'レ点：すぐ下の字から1字上へ返る。一・二点：一のついた字まで読んでから二へ返る'},{s:base(true),c:'読む順に番号をつける（記号のない字は上から順に）'}];
 if(kaki)fr.push({s:jBig(kaki),c:'書き下し文（送り仮名はひらがな）'});return vSteps(fr)}
// ---- 表現技法 ----
const HYO={直喩:['ような','みたいな','ように','まるで'],隠喩:['は','だ'],擬人法:['ほほえ','笑','歌','泣','おどる','ささやく'],倒置法:[],体言止め:[],対句:[]};
function jHyogen(phrase,tech){let p=phrase;const key=(HYO[tech.replace(/（.*/,'')]||[]).find(k=>phrase.includes(k));if(key)p=phrase.replace(key,`<span class="sp-add">${key}</span>`);
 const fam=[['直喩','「ような」でたとえる'],['隠喩','「ような」なしでたとえる'],['擬人法','人でないものを人のように'],['倒置法','言葉の順序を入れかえる'],['体言止め','名詞で終える'],['対句','同じ組み立てを並べる']];
 return vSteps([{s:jBig(p)+vChips(fam.map(([n,d])=>[`${n}<small>${d}</small>`,tech.startsWith(n)?'r a-pop':'k']),'lab'),c:`→ <b>${tech}</b>`}])}
function jOn(kind){const pat=kind==='短歌'?[5,7,5,7,7]:[5,7,5];return vSteps([{s:`<div class="chips lab">${pat.map((n,i)=>`<span class="cp ${i%2?'n':'x'} a-pop" style="animation-delay:${i*.2}s">${'○'.repeat(n)}<small>${n}音</small></span>`).join('')}</div>`,c:`${kind}は <b>${pat.join('・')}</b>（${pat.reduce((a,b)=>a+b)}音）`}])}
const KIGO={春:['菜の花','桜','うぐいす','春一番'],夏:['五月雨','せみ','ひまわり','風鈴'],秋:['天の川','月','もみじ','すすき'],冬:['小春日和','雪','こたつ','木枯らし']};
function jKigo(season){return vS(300,190,['春','夏','秋','冬'].map((s,i)=>{const a=i*90-135,x=150+70*Math.cos(a*Math.PI/180),y=95+70*Math.sin(a*Math.PI/180),on=s===season;return`<circle cx="${x}" cy="${y}" r="${on?34:28}" fill="${['#f7b5c8','#9fd3a8','#f2b67a','#cfe0ff'][i]}" stroke="${on?HL:'none'}" stroke-width="3"${on?' class="a-pop"':''}/>`+vT(x,y+6,s,'text-anchor="middle" font-size="18" font-weight="900" fill="#1f2f57"')}).join('')+sT(150,100,KIGO[season]?KIGO[season].slice(0,2).join('・'):'','text-anchor="middle" font-size="11"')+sT(150,186,'季語は旧暦（陰暦）の季節。天の川は秋、五月雨（梅雨）は夏','text-anchor="middle" font-size="10"'),'季語の季節')}
// ---- 古典の作品 ----
const WORKS=[['竹取物語','作者不明','物語','平安初め'],['土佐日記','紀貫之','日記','平安'],['枕草子','清少納言','随筆','平安'],['源氏物語','紫式部','物語','平安'],['平家物語','作者不明（琵琶法師が語る）','軍記物語','鎌倉'],['方丈記','鴨長明','随筆','鎌倉'],['徒然草','兼好法師','随筆','鎌倉末']];
function jWorks(hl){return`<table class="ptab"><tr><th>作品</th><th>作者</th><th>種類</th><th>時代</th></tr>${WORKS.map(r=>`<tr class="${r[0]===hl?'on':''}">${r.map((c,k)=>`<td class="${r[0]===hl&&k===0?'on':''}" style="font-size:${k===1&&c.length>6?10:13}px">${c}</td>`).join('')}</tr>`).join('')}</table>`}
const TSUKI=['睦月','如月','弥生','卯月','皐月','水無月','文月','葉月','長月','神無月','霜月','師走'];
function jTsuki(hl){return vS(300,230,TSUKI.map((n,i)=>{const a=i*30-90,x=150+92*Math.cos(a*Math.PI/180),y=115+92*Math.sin(a*Math.PI/180),on=n===hl;return`<circle cx="${x}" cy="${y}" r="${on?24:19}" fill="${on?HL:'var(--c,#ffd23f)'}" fill-opacity="${on?1:.4}"${on?' class="a-pop"':''}/>`+vT(x,y-2,n,`text-anchor="middle" font-size="${n.length>2?9:10.5}" font-weight="900" fill="${on?'#fff':'currentColor'}"`)+vT(x,y+11,(i+1)+'月','text-anchor="middle" font-size="8.5" font-weight="700" fill="'+(on?'#fff':'currentColor')+'"')}).join('')+sT(150,120,'陰暦の月の名','text-anchor="middle"'),'月の異名')}
// ---- 故事成語のミニまんが ----
const KOJI={矛盾:[['どんな盾もつきやぶる矛だ！','どんな矛も防ぐ盾だ！'],['「その矛でその盾をついたら？」','商人は答えられない'],['つじつまが合わない ＝ 矛盾','韓非子']],
 蛇足:[['ヘビの絵を早くかいた人が酒をもらえる','いちばん早くかけた！'],['「足もかけるぞ」と足をかきたした','その間に別の人が完成'],['ヘビに足はない → 酒をのがした','よけいなつけ足し ＝ 蛇足']],
 五十歩百歩:[['戦場で、五十歩逃げた兵士が','百歩逃げた兵士を笑った'],['でも、どちらも逃げたことに変わりはない',''],['少しのちがいで本質は同じ ＝ 五十歩百歩','孟子']],
 漁夫の利:[['シギが貝をつつく','貝がシギのくちばしをはさむ'],['どちらもはなさず争っている',''],['漁師が両方つかまえた','第三者が利益を得る ＝ 漁夫の利']],
 守株:[['うさぎが切り株にぶつかって死んだ','農夫はそれを手に入れた'],['また来ると思い、畑仕事をやめて待った','うさぎは二度と来なかった'],['古いやり方にこだわる ＝ 守株','韓非子']],
 推敲:[['「僧は推す月下の門」','「僧は敲く月下の門」'],['どちらがよいか、道で迷い続けた','韓愈が「敲く」がよいと助言'],['何度も練り直す ＝ 推敲','']],
 杞憂:[['杞の国の人が「天が落ちてきたら」','と心配で眠れなくなった'],['天が落ちてくるはずはない',''],['いらない心配 ＝ 杞憂','']],
 塞翁が馬:[['馬が逃げた（不幸）','→ 名馬を連れて帰った（幸）'],['息子が落馬して足をけが（不幸）','→ 戦争に行かずにすんだ（幸）'],['幸・不幸は予測できない ＝ 塞翁が馬','']],
 背水の陣:[['川を背にして陣をしいた','もう逃げ場がない'],['兵士たちは必死に戦った',''],['あとがない状況で全力 ＝ 背水の陣','']]};
function jKoji(n){const p=KOJI[n];if(!p)return null;return vSteps(p.map(([a,b],i)=>({s:vS(320,110,`<rect x="8" y="8" width="304" height="94" rx="14" fill="var(--c,#ffd23f)" fill-opacity="${i===2?.45:.15}" stroke="currentColor" stroke-width="1.5"/>${vT(26,30,(i+1)+'',`font-size="13" font-weight="900" fill="${HL}"`)}${sT(160,50,a,'text-anchor="middle" font-size="13"')}${b?sT(160,78,b,'text-anchor="middle" font-size="12"'+(i===2?` fill="${HL}"`:'')):''}`,n+' '+(i+1)),c:i===0?`「${n}」のお話`:i===2?'意味':'それで…'})))}
// ---- 漢字 ----
function jKanji(q,a,w){const diff=(x,y)=>[...x].map((c,i)=>y[i]!==c?`<span class="sp-add">${c}</span>`:c).join('');
 if(/^[ぁ-んー]+$/.test(a))return vSteps([{s:`<div class="spell"><ruby>${q}<rt style="font-size:.4em">${a}</rt></ruby></div>`,c:`読みは <b>${a}</b>`}]);
 const bad=(w||[]).find(x=>x.length===a.length);return vSteps([{s:jBig(diff(a,bad||''))+(bad?`<p class="jline">✗ ${bad}</p>`:''),c:bad?`まちがえやすい字に注意（色の字）`:'正しい漢字'}])}
// ---- 問題集カードへの図 ----
BVIZ.bunsetsu=(q,a,e)=>{const m=q.match(/「(.+?)」/),full=m?m[1]:'';if(e&&e.includes('／')&&full){const parts=e.replace(/（.*）/,'').split('／').map(s=>s.trim());return jSlice(full,parts,q.includes('単語')?'単語':'文節')}
 const t=q.match(/の「([^」]+)」/);if(full&&t&&['主語','述語','修飾語','独立語','接続語'].includes(a)){const s=full.replace(/[。]$/,'');const tgt=t[1],i=s.indexOf(tgt);const chunks=[s.slice(0,i),tgt,s.slice(i+tgt.length)].filter(Boolean).map(x=>x.replace(/^、/,''));return jSeibun(chunks,chunks.indexOf(tgt),a,e)}
 if(a.includes('関係')){const pair=q.match(/「([^」]+)」と「([^」]+)」/);if(pair)return vSteps([{s:vChips([[`${pair[1]}<small>A</small>`,'x','a-pop'],[a.includes('並立')?'⇄':'→','q'],[`${pair[2]}<small>B</small>`,'m','a-pop']],'lab'),c:`<b>${a}</b>：${e||''}`}])}};
BVIZ.hinshi=(q,a)=>jHinshi(HN.find(h=>a===h)||'');
BVIZ.kana=(q,a,e)=>vSpell(q,a,e?e.split('（')[0]:'');
BVIZ.kanbun=(q,a)=>{const m=q.match(/「(.)レ(.)」/);if(m)return jKaeri([[m[1],'レ'],[m[2],'']],a);if(a==='レ点')return jKaeri([['読','レ'],['書','']],'書を読む');if(sHas3(a,'一・二点'))return jKaeri([['不','レ'],['知','二'],['人','一']],'人を知らず');
 if(sHas3(q+a,'白文','訓読文','書き下し文'))return vSteps([{s:jBig('学而時習之'),c:'白文：漢字だけ'},{s:jBig('学ビテ而時ニ習レ之ヲ'),c:'訓読文：返り点・送り仮名をつける'},{s:jBig('学びて時に之を習ふ'),c:'書き下し文：日本語の文に'}]);
 if(sHas3(q+a,'絶句','七言','五言','律詩'))return vSteps([{s:`<div class="chips col">${[0,1,2,3].map(i=>`<span class="cp ${['x','n','g','m'][i]} a-pop" style="animation-delay:${i*.2}s">${'○'.repeat(sHas3(q+a,'七言')?7:5)}　${['起','承','転','結'][i]}</span>`).join('')}</div>`,c:'絶句は4句（起承転結）。1句5字 → 五言、7字 → 七言'}])};
const sHas3=(s,...k)=>k.some(x=>s.includes(x));
BVIZ.koji=(q,a)=>{const n=Object.keys(KOJI).find(k=>q.includes(k));return n?jKoji(n):null};
BVIZ.kobun=(q,a)=>{const w=WORKS.find(r=>(q+a).includes(r[0]))||(q.includes('あけぼの')?WORKS[2]:q.includes('つれづれ')?WORKS[6]:q.includes('かぐや')||q.includes('翁')&&q.includes('竹取')?WORKS[0]:null);if(w)return vSteps([{s:jWorks(w[0]),c:`<b>${w[0]}</b>：${w[1]}・${w[2]}（${w[3]}）`}]);
 const t=TSUKI.find(x=>a===x);if(t)return jTsuki(t);if(a==='係り結び')return vSteps([{s:jBig('花<span class="sp-add">ぞ</span>咲き<span class="sp-add">ける</span>'),c:'ぞ・なむ・や・か → 文末が連体形'},{s:jBig('花<span class="sp-add">こそ</span>咲き<span class="sp-add">けれ</span>'),c:'こそ → 文末が已然形'}]);
 const m=q.match(/古語「(.+?)」/);if(m)return vSteps([{s:vChips([[`${m[1]}<small>古語</small>`,'n'],['→','q'],[`${a}<small>意味</small>`,'g','a-pop']],'lab'),c:'今の意味とちがう言葉に注意'}])};
BVIZ.hyogen=(q,a)=>{const m=q.match(/「(.+?)」/);if(sHas3(a,'五・七'))return jOn(q.includes('短歌')?'短歌':'俳句');const s=q.match(/季語「(.+?)」/);if(s)return jKigo(a);if(m&&['直喩','隠喩','擬人法','倒置法','体言止め','対句'].some(t=>a.startsWith(t)))return jHyogen(m[1],a)};
BVIZ.yomi=(q,a,e)=>jKanji(q,a);BVIZ.kaki=(q,a,e,w)=>jKanji(q,a,w);
const KOTO=['急がば回れ','石の上にも三年','猿も木から落ちる','ぬかにくぎ','馬の耳に念仏','弘法にも筆の誤り','のれんに腕押し','花よりだんご','情けは人のためならず','転ばぬ先のつえ','七転び八起き','百聞は一見にしかず','ちりも積もれば山となる','二兎を追う者は一兎をも得ず','聞くは一時の恥聞かぬは一生の恥','能ある鷹は爪をかくす','虎穴に入らずんば虎子を得ず'];
const BODY=['手','顔','腕','耳','口','目','鼻','首','足','腹','胸','肩','頭'];
function jMean(ex,mean,kind){const hi=ex.replace(new RegExp(`(${BODY.join('|')})`),'<span class="sp-add">$1</span>');return vSteps([{s:jBig(hi),c:kind==='慣用句'?'いくつかの言葉が結びついて、<b>もとの意味とはちがう</b>意味を表す':kind==='四字熟語'?'漢字4字で1つの意味':'昔から言い伝えられた教え・知恵'},{s:jBig(ex,'')+`<p class="jline" style="font-size:17px">＝ ${mean}</p>`,c:`<b>${kind}</b>`}])}
BVIZ.kanyo=(q,a)=>{const m=q.match(/「(.+?)」/);if(!m)return;const ex=m[1],kind=/^[一-龥]{4}$/.test(ex)||/^[一-龥]{4}$/.test(a)?'四字熟語':q.includes('ことわざ')||KOTO.includes(ex)?'ことわざ':'慣用句';return q.includes('似た')?vSteps([{s:vChips([[`${ex}<small>${kind}</small>`,'x'],['≒','q'],[`${a}<small>似た意味</small>`,'g','a-pop']],'lab'),c:'意味が似ている組み合わせ'}]):jMean(ex,a,kind)};
BVIZ.hyogen=(o=>(q,a)=>{const r=o(q,a);if(r)return r;if(sHas3(a,'擬音','擬態'))return vSteps([{s:vChips([['ザーザー<small>音</small>','x'],['ワンワン<small>声</small>','x'],['にこにこ<small>ようす</small>','g'],['きらきら<small>ようす</small>','g']],'lab'),c:'音・声 → 擬音語（擬声語）、ようす → 擬態語'}]);if(a==='切れ字')return vSteps([{s:jBig('古池<span class="sp-add">や</span>　蛙飛びこむ　水の音'),c:'「や・かな・けり」＝ 切れ字（感動の中心）'}])})(BVIZ.hyogen);
BVIZ.kanbun=(o=>(q,a)=>o(q,a)||(a==='論語'||q.includes('己の')?vSteps([{s:jBig('子曰はく、<br>学びて時に之を習ふ'),c:'『論語』：孔子と弟子の言葉（「子」＝孔子先生）'}]):a==='孟浩然'?jOn('五言絶句'.length?'俳句':'俳句')&&vSteps([{s:jBig('春眠暁を覚えず'),c:'孟浩然「春暁」：五言絶句（1句5字・4句）'}]):null))(BVIZ.kanbun);
BVIZ.koji=(o=>(q,a)=>o(q,a)||(q.includes('温故知新')?vSteps([{s:jBig('故きを<span class="sp-add">温</span>ねて新しきを<span class="sp-add">知</span>る'),c:'論語の言葉 → 温故知新'}]):null))(BVIZ.koji);
// 読解：本文を表示（根拠の文を光らせる）
function jPsg(ps,hl=-1){return`<div class="psg"><b class="pt">${ps.t}</b>${ps.p.map((s,i)=>`<span class="ps${i===hl?' on':''}"><sup>${i+1}</sup>${s.replace('（　Ａ　）','<span class="blank">（　Ａ　）</span>')}</span>`).join('')}</div>`}
const CONJ={順接:['だから','そのため','すると'],逆接:['しかし','けれども','ところが'],並立・累加:['また','さらに','そして'],説明・補足:['なぜなら','ただし'],言いかえ・例示:['つまり','たとえば'],転換:['ところで','さて'],対比・選択:['または','それとも']};
function jConj(w){const k=Object.keys(CONJ).find(k=>CONJ[k].includes(w));return vSteps([{s:vChips(Object.entries(CONJ).map(([n,ws])=>[`${n}<small>${ws.join('・')}</small>`,n===k?'r a-pop':'k']),'lab col'),c:`「${w}」は <b>${k}</b> のつなぎことば`}])}
// ---- 情報の扱い方・言葉の図 ----
const jt=(x,y,t,o='')=>vT(x,y,t,`${o} text-anchor="middle" font-size="12" font-weight="800" fill="currentColor"`);
const JHL='var(--c2,#ff3b5c)';
const jAr=`<defs><marker id="jar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>`;
function jInfo(kind){let g=jAr;const box=(x,y,w,h,t,c='#7aa2ff',o=.3,fs=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" fill-opacity="${o}"/>`+jt(x+w/2,y+h/2+4,t,`font-size="${fs}"`);
 if(kind==='因果'){g+=box(20,40,110,46,'原因','#ffd23f',.5)+box(190,40,110,46,'結果','#ff8a5c',.45)+`<path d="M134 63 H186" stroke="currentColor" stroke-width="3" marker-end="url(#jar)"/>`+jt(160,56,'だから','font-size="10"')+jt(160,82,'ので・ため','font-size="9"')+jt(75,104,'雨が降った','font-size="10"')+jt(245,104,'試合が中止','font-size="10"')+jt(160,22,'原因 → 結果 の関係','font-size="11"')}
 else if(kind==='具体'){g+=box(100,20,120,36,'果物（抽象）','#c58bff',.4)+['りんご','みかん','ぶどう'].map((t,i)=>box(20+i*100,110,80,34,t,'#3fd4b4',.4,11)+`<path d="M${60+i*100} 108 L${140+i*20} 60" stroke="currentColor" stroke-width="1.5" marker-end="url(#jar)"/>`).join('')+jt(270,84,'まとめる ↑','font-size="10"')+jt(50,84,'↓ 例をあげる','font-size="10"')+jt(160,166,'下が具体（個々の例）、上が抽象（まとめ）','font-size="10"')}
 else if(kind==='根拠'){g+=`<path d="M40 60 L160 20 L280 60Z" fill="${JHL}" fill-opacity=".35"/>`+jt(160,50,'意見（主張）','font-size="13"')+[0,1,2].map(i=>box(52+i*76,70,64,60,'根拠'+(i+1),'#7aa2ff',.35,11)).join('')+`<rect x="40" y="132" width="240" height="10" fill="currentColor" fill-opacity=".25"/>`+jt(160,162,'事実やデータにもとづく根拠が意見を支える','font-size="10"')}
 else if(kind==='比較'){g+=`<circle cx="120" cy="80" r="60" fill="#7aa2ff" fill-opacity=".3"/><circle cx="200" cy="80" r="60" fill="#ff8a5c" fill-opacity=".3"/>`+jt(90,60,'A')+jt(230,60,'B')+jt(90,90,'Aだけ','font-size="10"')+jt(230,90,'Bだけ','font-size="10"')+jt(160,84,'共通点','font-size="11"')+jt(160,160,'ベン図：重なり＝同じ点、外側＝ちがう点','font-size="10"')}
 else if(kind==='分類'){g+=box(110,14,100,30,'動物','#c58bff',.4)+[['ほ乳類','イヌ・クジラ'],['鳥類','ハト・ペンギン'],['魚類','サケ・メダカ']].map(([t,ex],i)=>box(16+i*100,76,88,30,t,'#3fd4b4',.4,11)+jt(60+i*100,124,ex,'font-size="9"')+`<path d="M160 44 L${60+i*100} 74" stroke="currentColor" stroke-width="1.5"/>`).join('')+jt(160,150,'共通する性質（観点）でグループに分ける','font-size="10"')}
 else if(kind==='引用'){g+=box(20,20,280,56,'','#ffd23f',.25)+jt(160,44,'「言葉は時代とともに変わる」','font-size="13"')+jt(160,66,'← 原文のまま かぎ（「」）でくくる','font-size="9"')+box(60,92,200,34,'出典：著者名『書名』（出版社・年）','#7aa2ff',.3,10)+jt(160,150,'引用は「必要な部分だけ」「出典を示す」','font-size="10"')}
 else if(kind==='事実'){g+=box(16,30,136,80,'','#3fd4b4',.3)+jt(84,56,'事実','font-size="14"')+jt(84,78,'確かめられること','font-size="9"')+jt(84,96,'「気温は30度だ」','font-size="10"')+box(168,30,136,80,'','#ff8a5c',.3)+jt(236,56,'意見','font-size="14"')+jt(236,78,'人の考え・判断','font-size="9"')+jt(236,96,'「今日は暑すぎる」','font-size="10"')+jt(160,140,'文末「〜と思う」「〜べきだ」は意見のサイン','font-size="10"')}
 else if(kind==='信頼'){g+=['だれが書いた？（発信者）','いつの情報？（日付）','何をもとに？（根拠・出典）','ほかの資料と同じ？（比べる）'].map((t,i)=>box(20,10+i*36,280,30,'✓ '+t,'#7aa2ff',.25,11)).join('')+jt(160,164,'情報の信頼性を確かめる','font-size="11" fill="'+JHL+'"')}
 return vS(320,172,g,'情報の整理')}
const jInfoKind=s=>/原因|結果|因果/.test(s)?'因果':/具体|抽象|まとめ/.test(s)?'具体':/根拠|主張|意見を支/.test(s)?'根拠':/ベン図|共通点|相違点|比較|同じ点/.test(s)?'比較':/分類|グループ|観点/.test(s)?'分類':/引用|出典/.test(s)?'引用':/事実|意見/.test(s)?'事実':/信頼|発信者|情報源|うのみ/.test(s)?'信頼':'';
const GOSHU=[['和語','もともと日本の言葉（訓読み）','やわらかい'],['漢語','中国から来た言葉（音読み）','改まった・簡潔'],['外来語','外国から来た言葉（カタカナ）','新しい・軽い']];
function jGoshu(ex,hl){const exs=ex||['やすみ','休日','ホリデー'];let g='';GOSHU.forEach(([n,d,f],i)=>{const x=8+i*104,on=n===hl;g+=`<rect x="${x}" y="8" width="98" height="130" rx="12" fill="${['#3fd4b4','#7aa2ff','#ff8a5c'][i]}" fill-opacity="${on?.7:.25}" stroke="${on?JHL:'none'}" stroke-width="3"/>`+jt(x+49,34,n,'font-size="15"')+jt(x+49,72,exs[i]||'','font-size="16"')+jt(x+49,104,d.split('（')[0],'font-size="8"')+jt(x+49,120,'（'+d.split('（')[1],'font-size="8"')});return vS(320,146,g,'和語・漢語・外来語')}
