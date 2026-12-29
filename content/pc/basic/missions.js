// PCミッションの中身（画面と判定のしくみは src/engine/pcm.js）
//   gen：毎回かわるお題（前と同じにならないように、前のお題をもらう）  kit：ダウンロードする材料  steps：やり方と図
//   parts：できたかどうかの確かめ方。drop＝フォルダやZIPをドラッグ、word＝合言葉、paste＝画像を貼り付け、ui＝このページの中でやるもの
//   pc:1 は、PCのブラウザーでだけできる
const XW1=['さくら','みかん','きつね','ひまわり','ペンギン','わかめ','カエル','ドーナツ','たぬき','サボテン','くじら','おにぎり'],XW2=['もち','ロケット','ドラム','ラーメン','ジャンプ','まくら','タワー','ダンス','ボール','ロボット','カレー','たいこ'];
const xNew=(L,o)=>pick(L.filter(x=>x!==o)),xEq=s=>s.normalize('NFKC').replace(/\s/g,'').toLowerCase(),xHas=(F,n)=>F.some(f=>xEq(f.n)===xEq(n));
const xNg=t=>[[false,'',t]];
// 宝箱.zip：いちばん上にフォルダを置かない（置くと、展開したときに「宝箱」が二重になる）
async function xTakara(p){const cv=await pcDraw(640,480,`<path d="M0 0H640V480H0Z" fill="#8ed1f5"/><path d="M0 330Q160 290 320 330T640 320V480H0Z" fill="#f3d48b"/><path d="M0 400Q200 370 640 410V480H0Z" fill="#e0b863"/>${AR.chest(1).replace('<svg class="chest"','<svg x="150" y="60" width="340" height="357"')}`,[['たからもの、見つけた！',320,455,38,'#7a4a00']]);
 return pcZip([{n:'よんでね.txt',d:pcTxt('宝箱へようこそ！\n\n合言葉は、2つにわけて かくしてあります。\n「あか」のフォルダに 前半。\n「あお」のフォルダに 後半。\nつなげて、ドパシンに入力してね。\n')},{n:'あか/前半.txt',d:pcTxt(`合言葉の前半は\n\n　　${p.a}\n\n後半は「あお」のフォルダにあるよ。\n`)},{n:'あお/後半.txt',d:pcTxt(`合言葉の後半は\n\n　　${p.b}\n\n前半は「あか」のフォルダにあるよ。\n`)},{n:'たからの絵.bmp',d:pcBmp(cv)}])}
const XMAP='<path d="M0 0H480V360H0Z" fill="#f3e2b8"/><path d="M70 170Q56 92 150 76Q230 34 312 74Q424 84 412 172Q424 250 322 256Q240 292 160 256Q74 250 70 170Z" fill="#cfe0a0" stroke="#7a4a00" stroke-width="6"/><path d="M128 212Q176 150 226 184T318 138" fill="none" stroke="#b3261e" stroke-width="8" stroke-dasharray="2 18" stroke-linecap="round"/><path d="M326 112l30 30m0-30l-30 30" stroke="#b3261e" stroke-width="11" stroke-linecap="round"/><path d="M170 130q4-22 0-40" fill="none" stroke="#93592c" stroke-width="9" stroke-linecap="round"/><path d="M170 90q-30-16-42 8q22-6 42-8q-8-28 18-34q-4 20-18 34q30-14 42 10q-22-8-42-10z" fill="#4aa56d" stroke="#1b2746" stroke-width="4" stroke-linejoin="round"/>';
// 切りとるカード：左上がピンク、右下が緑のふち。両方写っていれば、カード全体が入っている
const xCard=p=>`<div class="pcstage"><svg viewBox="0 0 240 300" role="img" aria-label="レアモンスターのカード"><path d="M0 20Q0 0 20 0H240L0 300Z" fill="#ff2fb3"/><path d="M240 0V280Q240 300 220 300H0Z" fill="#00d6a3"/><rect x="12" y="12" width="216" height="276" rx="12" fill="#fff6dc"/>${monster('shot-'+p.id,{stage:3,rarity:'SR'}).replace('<svg class="mon"','<svg class="mon" x="42" y="40" width="156" height="164"')}${xm(120,236,monName('shot-'+p.id),20)}${xm(120,264,'No.'+p.id+'　今日だけの1枚',12,'#7a4a00')}</svg></div>`;
// 共有の場面。w：0＝決めた人だけ・1＝リンクを知る全員、c：0＝見るだけ・1＝編集できる
const XSH=[
 {q:'班の4人で、社会のレポートをいっしょに書く',g:'班の4人だけ',gn:'班の4人',w:0,c:1,ok:'4人だけが開けて、4人とも書ける',ng:(w,c)=>w&&c?'知らない人が、文を書きかえてしまった！':w?'知らない人に見えているのに、班の子は書けない…':'班の子が「書けないよ〜」とこまっている'},
 {q:'文化祭のポスターを、学校の人や家の人みんなに見せる',g:'班の4人だけ',gn:'班の4人',w:1,c:0,ok:'だれでも見られて、書きかえられる心配はない',ng:w=>w?'だれかが、日にちを書きかえてしまった！':'班の人しか開けない。せっかくのポスターが…'},
 {q:'部活の集合写真を、部員だけに見せる',g:'部員だけ',gn:'部員',w:0,c:0,ok:'部員だけが見られて、写真を消される心配もない',ng:w=>w?'リンクが転送されて、知らない人にも写真が広がった！':'だれかが、まちがえて写真を消してしまった！'},
 {q:'家族の「買い物メモ」。みんなが、買うものを書き足す',g:'家族だけ',gn:'家族',w:0,c:1,ok:'家族だけが開けて、みんな書き足せる',ng:(w,c)=>w&&c?'知らない人が、買い物メモに落書きした！':w?'知らない人に見えているのに、家族は書けない…':'お父さんが「書けないぞ？」とこまっている'},
 {q:'自分で作ったゲームの「遊び方」を、たくさんの人に見せる',g:'友だちだけ',gn:'友だち',w:1,c:0,ok:'たくさんの人が見られて、書きかえられる心配はない',ng:w=>w?'だれかが、遊び方をめちゃくちゃに書きかえた！':'友だちしか開けない。もっと広めたいのに…'}
];
// にせものさがし：[見える名前, 本当の拡張子, アイコン]。exe がにせもの
const XFK=[
 [['遠足の写真','jpg','png'],['お年玉プレゼント.pdf','exe','pdf'],['理科レポート','docx','docx'],['無料スタンプ100個.jpg','exe','png'],['好きな曲','mp3','mp3'],['部活の予定表','xlsx','xlsx']],
 [['修学旅行のしおり','pdf','pdf'],['ゲームの裏ワザ.txt','exe','txt'],['発表スライド','pptx','pptx'],['当選のお知らせ.pdf','exe','pdf'],['ネコの動画','mp4','mp4'],['クラスの名簿.xlsx','exe','xlsx']],
 [['漢字テスト','docx','docx'],['夏の写真','png','png'],['成績アップのひみつ.docx','exe','docx'],['お祭りの地図','pdf','pdf'],['人気アニメの動画.mp4','exe','mp4'],['自由研究の表','xlsx','xlsx']],
 [['お店のクーポン.pdf','exe','pdf'],['家族旅行','jpg','png'],['合唱の録音','mp3','mp3'],['先生からの連絡.txt','exe','txt'],['ゲームの録画','mp4','mp4'],['レポートの下書き','docx','docx']]
];
const xKind=e=>({exe:'アプリ',jpg:'画像',png:'画像',pdf:'PDF',txt:'文字',docx:'文書',xlsx:'表',pptx:'スライド',mp3:'音',mp4:'動画'}[e]);

const MISSIONS=[
{id:'himitsu',w:'fl',pc:1,min:5,t:'ひみつ基地をつくれ',s:'フォルダを作って、ファイルを移して、名前を変える',ic:()=>xIc('dir'),pic:XHERO.himitsu,
 gen:(o,n)=>n?{dir:xNew(['忍者やしき','海ぞく船','宇宙船','地下室','ツリーハウス'],o.dir),nm:xNew(['作戦メモ','合図の表','なかまの名前','宝のありか'],o.nm)}:{dir:'ひみつ基地',nm:'ひみつの手紙'},
 goal:p=>`デスクトップに「<b>${p.dir}</b>」というフォルダを作って、手紙と地図をしまおう。手紙の名前は「<b>${p.nm}</b>」に変えること。`,
 kit:()=>[['手紙.txt',()=>xIc('txt'),()=>pcTxt('なかまへ\n\nこの手紙は、だれにも見せないこと。\n宝の地図も、いっしょに しまっておいてね。\n\n　　　　　ドッペルさんより\n')],['地図.png',()=>xIc('png'),async()=>pcPng(await pcDraw(480,360,XMAP,[['宝の地図',240,336,38,'#7a4a00']]))]],
 steps:p=>[['上の2つをダウンロードする。「ダウンロード」フォルダに入る',()=>xWin({title:'ダウンロード',path:'PC › ダウンロード',nav:['デスクトップ','ダウンロード','ドキュメント'],hn:1,rows:[['png','地図'],['txt','手紙']]})],
  [`デスクトップの何もない所を右クリック →「新規作成」→「フォルダー」。名前を「${p.dir}」にする`,()=>xNewM()],
  [`2つをえらんで切り取り（Ctrl＋X）→「${p.dir}」を開いて貼り付け（Ctrl＋V）`,()=>xCopy('cut')],
  [`手紙をえらんで F2 キー。「${p.nm}」に変える`,()=>xF2('手紙',p.nm)],
  [`フォルダ「${p.dir}」を、下の枠にドラッグする`,()=>xDrag('dir',p.dir)]],
 parts:[{type:'drop',t:'できたかな？',ic:()=>xIc('dir'),ask:p=>`フォルダ「${p.dir}」を、ここにドラッグ`,check(o,p){if(o.kind!=='dir')return xNg('それはファイル。中身だけではなく、フォルダごとドラッグしてね');
  const F=o.files,g=p.nm,L=F.filter(f=>/手紙|てがみ/.test(f.n)||xEq(f.n).startsWith(xEq(g))),h=xHas(F,g+'.txt')?'':xHas(F,g+'.txt.txt')?'「.txt」が2つついている。1つ消そう':xHas(F,g)?'拡張子の「.txt」まで消えている。名前のうしろに「.txt」をつけ直そう':!L.length?'手紙が入っていない。切り取って、フォルダの中に貼り付けよう':`手紙の名前が「${esc(L[0].n)}」になっている。F2 キーで「${g}」に変えよう`;
  return[[xEq(o.name)===xEq(p.dir),`フォルダの名前は「${p.dir}」`,`フォルダの名前が「${esc(o.name)}」になっている。F2 キーで「${p.dir}」に変えよう`],[F.some(f=>/^地図.*\.png$/i.test(f.n)),'地図が入っている','「地図」が入っていない。切り取って、フォルダの中に貼り付けよう'],[!h,`手紙の名前は「${g}」`,h]]}}],
 after:'「作る・移す・名前を変える」ができた！ レポートも写真も、同じやり方で整理できるよ。'},

{id:'nazo',w:'ex',pc:1,min:5,t:'なぞのファイルの正体',s:'拡張子を表示して、正しい種類に直す',ic:()=>xIc('none'),pic:XHERO.nazo,
 gen:o=>({a:xNew(XW1,o.a),b:xNew(XW2,o.b)}),
 goal:()=>'ダブルクリックしても読めない、なぞのファイル。<b>本当の種類</b>を見ぬいて、かくれた合言葉を見つけよう。',
 kit:p=>[['なぞ.txt',()=>xIc('none'),async()=>pcPng(await pcDraw(640,420,`<path d="M0 0H640V420H0Z" fill="#1f2f57"/><circle cx="530" cy="90" r="50" fill="#ffe9a8"/><path d="M0 350Q160 310 330 345T640 330V420H0Z" fill="#33804f"/><path d="M210 120h390v190H210z" fill="#c07f45" stroke="#1b2746" stroke-width="6" stroke-linejoin="round"/><path d="M228 138h354v154H228z" fill="#fffaf0" stroke="#1b2746" stroke-width="4"/><path d="M290 312v60M520 312v60" stroke="#1b2746" stroke-width="16" stroke-linecap="round"/>${AR.k.D(110,372,210,{color:'pink',eye:'smile',up:'r'})}`,[['合言葉は',405,186,30,'#646b7d'],[p.a+p.b,405,254,44,'#d9435a']]),'THIS IS A PNG PICTURE')]],
 steps:()=>[['「なぞ.txt」をダウンロードして、ダブルクリックで開く。文字化けしている…？',()=>xMoji()],
  ['はじめのほうに、読める英語がある。何の種類のファイルだろう？',()=>xTypes('.png')],
  ['エクスプローラーの「表示」→「表示」→「ファイル名拡張子」をオンにする',()=>xView()],
  ['名前の最後の「.txt」を、本当の種類の拡張子に変える（F2 キー）',()=>xExtQ()],
  ['もう一度ダブルクリック。見えた合言葉を、下に入れる',null]],
 parts:[{type:'word',t:'合言葉は？',ans:p=>p.a+p.b}],
 after:'拡張子は名札。中身と名札が合えば、ちゃんと開ける。「開けない…」と思ったら、まず拡張子を見てみよう。'},

{id:'takara',w:'zp',pc:1,min:5,t:'宝箱をあけろ',s:'ZIPをダウンロードして、すべて展開する',ic:()=>xIc('zip'),pic:XHERO.takara,
 gen:o=>({a:xNew(XW1,o.a),b:xNew(XW2,o.b)}),
 goal:()=>'宝箱（ZIP）の中に、合言葉が半分ずつかくれている。<b>展開</b>して取り出し、2つをつなげよう。',
 kit:p=>[['宝箱.zip',()=>xIc('zip'),()=>xTakara(p)]],
 steps:()=>[['「宝箱.zip」をダウンロードして、エクスプローラー（Windows＋E）の「ダウンロード」を開く',()=>xWin({title:'ダウンロード',path:'PC › ダウンロード',nav:['デスクトップ','ダウンロード','ドキュメント'],hn:1,rows:[['zip','宝箱'],['png','地図'],['txt','手紙']],hi:0})],
  ['「宝箱」を右クリック →「すべて展開」→「展開」',()=>xZipX('宝箱')],
  ['1つ外にもどって、できたフォルダ「宝箱」を下の枠にドラッグする',()=>xDrag('dir','宝箱')],
  ['フォルダを開いて「あか」と「あお」の中のメモを読む',()=>xTaka()]],
 parts:[{type:'drop',t:'1. 展開できた？',ic:()=>xIc('dir'),ask:()=>'展開してできたフォルダ「宝箱」を、ここにドラッグ',check(o){return o.kind==='zip'?xNg('それは、まだZIP（ふたが閉まっている）。右クリック →「すべて展開」でできた、フォルダのほうを入れてね'):[[o.kind==='dir'&&xHas(o.files,'前半.txt')&&xHas(o.files,'後半.txt'),'展開できている！ ふつうのフォルダになった',o.kind==='dir'?'「前半」と「後半」のメモが見あたらない。フォルダ「宝箱」ごとドラッグしてね':'それはファイル。展開してできた、フォルダごとドラッグしてね']]}},
  {type:'word',t:'2. 合言葉は？（前半＋後半）',ans:p=>p.a+p.b,near:(v,p)=>v===kn(p.a)?'前半は合っている！ 「あお」の後半をつなげよう':v===kn(p.b)?'後半は合っている！ 「あか」の前半を先につけよう':v===kn(p.b+p.a)?'順番が逆。「あか」が前半、「あお」が後半':''}],
 after:'ZIPは、のぞくだけではなく「すべて展開」してから使う。ゲームの追加データや素材集も、同じやり方で使えるよ。'},

{id:'pack',w:'zp',pc:1,min:6,t:'つめて送れ',s:'メモを足して、フォルダをZIPに圧縮する',ic:()=>xIc('zip'),pic:XHERO.pack,
 gen:(o,n)=>({nm:n?xNew(['お礼','感想','おみやげ','なかまへ'],o.nm):'返事',a:pick(XW1),b:pick(XW2)}),
 goal:p=>`宝箱のフォルダに、自分で書いたメモ「<b>${p.nm}</b>」を入れて、<b>1つのZIP</b>にまとめよう。`,
 kit:p=>[['宝箱.zip',()=>xIc('zip'),()=>xTakara(p),'展開したフォルダが、もうないときだけ']],
 steps:p=>[['「宝箱をあけろ」で展開したフォルダ「宝箱」を開く',()=>xTaka()],
  [`中の何もない所を右クリック →「新規作成」→「テキスト ドキュメント」。名前を「${p.nm}」にする`,()=>xNewM(2)],
  ['そのメモを開いて何か書き、Ctrl＋S で保存して閉じる',()=>xKeys(['Ctrl','S'],'書いたら、保存')],
  ['1つ外にもどって、フォルダ「宝箱」を右クリック →「圧縮先」→「ZIP ファイル」',()=>xZipM('宝箱')],
  ['新しくできたZIPを、下の枠にドラッグする',()=>xDrag('zip','宝箱')]],
 parts:[{type:'drop',zip:1,t:'できたかな？',ic:()=>xIc('zip'),ask:()=>'新しく作ったZIPを、ここにドラッグ',check(o,p,c){if(o.kind==='dir')return xNg('それはフォルダ。右クリック →「圧縮先」→「ZIP ファイル」で、ZIPにしてから入れてね');
  if(o.kind!=='zip')return xNg(/\.(7z|tar|gz|rar)$/i.test(o.name||'')?'ZIPではない種類で圧縮されている。「ZIP ファイル」をえらぼう':'ZIPではないみたい。フォルダを圧縮してできたZIPを入れてね');
  const F=o.files,m=F.find(f=>xEq(f.n).startsWith(xEq(p.nm))),all=xHas(F,'前半.txt')&&xHas(F,'後半.txt'),sum=F.reduce((a,f)=>a+f.s,0);if(all&&m&&m.s>0)c.res=()=>xPress(sum,o.size);
  return[[all,'宝箱の中身が、全部入っている','宝箱の中身が足りない。フォルダ「宝箱」ごと圧縮しよう'],[!!m,`メモ「${p.nm}」が入っている`,`メモ「${p.nm}」が入っていない。もとの宝箱.zip を入れていないかな？`],...(m?[[m.s>0,'メモに、ちゃんと文字が書いてある','メモが空っぽ。書いたあと Ctrl＋S で保存して、もう一度圧縮しよう']]:[])]}}],
 after:'ファイルがいくつあっても、1つにまとめて送れる。使い終わったフォルダとZIPは、ごみ箱へ。'},

{id:'keys',w:'ky',pc:1,min:2,t:'分身の術',s:'コピー・貼り付け・元に戻すを、キーだけで',ic:()=>xIc('key'),pic:XHERO.keys,why:'Ctrl キーを使うよ。',
 goal:()=>'マウスのメニューは使わずに、<b>キーだけ</b>でドッペルさんをふやそう。タイムも測るよ。',
 parts:[{ui(el,c,done){const T='ドッペルさん参上！',Q=[['上の箱をクリックして、文を全部えらぶ',['Ctrl','A']],['コピーする',['Ctrl','C']],['下の箱をクリックして、3回貼り付ける',['Ctrl','V']],['1人多かった！ 元に戻す',['Ctrl','Z']],['やっぱり3人がいい。やり直す',['Ctrl','Y']],['下の箱を全部えらんで、切り取る',['Ctrl','A'],['Ctrl','X']]];
  el.innerHTML=`<div class="pckhd"><b class="dg"></b><span></span></div><p class="pckq" aria-live="polite"></p><div class="pckf"></div><textarea class="pcka" readonly rows="1" aria-label="もとの文">${T}</textarea><textarea class="pckb" rows="2" spellcheck="false" placeholder="ここに貼り付ける" aria-label="貼り付ける箱"></textarea><div class="pckc" aria-hidden="true"></div><button class="mini" data-x="re">はじめから</button>`;
  const $$=s=>el.querySelector(s),A=$$('.pcka'),B=$$('.pckb'),cnt=()=>B.value.split(T).length-1;let k=0,t0=0,tm=0,hint=!c.s.n,fin=false;
  const draw=()=>{const q=Q[k];$$('.pckhd b').textContent=`${k+1} / ${Q.length}`;$$('.pckq').textContent=q[0]+(k===2?`（あと${Math.max(0,3-cnt())}回）`:'');$$('.pckf').innerHTML=hint?q.slice(1).map(x=>xKeys(x)).join(''):'<button class="ghost" data-x="hint">キーがわからないとき：ヒント</button>';$$('.pckc').innerHTML=Array.from({length:Math.min(6,cnt())},()=>monster('bunshin',{stage:3})).join('')};
  const start=()=>{t0=Date.now();tm=setInterval(()=>{if(!document.body.contains(el))return clearInterval(tm);$$('.pckhd span').textContent=((Date.now()-t0)/1000).toFixed(1)+' 秒'},100)};
  const step=()=>{k++;hint=!c.s.n;tone(660+k*70,.1);if(k<Q.length)return;k=Q.length-1;fin=true;clearInterval(tm);const s=(Date.now()-t0)/1000,b=c.s.best;c.s.best=b?Math.min(b,s):s;c.res=()=>`<p class="pcrec">タイム <b class="dg">${s.toFixed(1)}</b> 秒${b?s<b?'　自己ベスト更新！':`　ベスト ${b.toFixed(1)} 秒`:''}</p>`;$$('.pckq').textContent='分身の術、完成！';$$('.pckf').innerHTML='';setTimeout(done,300)};
  const look=(x,q)=>{if(fin)return;const all=x.value.length>0&&x.selectionStart===0&&x.selectionEnd===x.value.length;if((k===0&&x===A&&q==='a'&&all)||(k===1&&x===A&&q==='c'&&all)||(k===2&&x===B&&q==='v'&&cnt()>=3)||(k===3&&q==='z'&&cnt()===2)||(k===4&&q==='y'&&cnt()===3)||(k===5&&x===B&&q==='x'&&!B.value))step();if(!fin)draw()};
  for(const x of[A,B])x.addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey)return;const q=e.key.toLowerCase();if(!'acvxyz'.includes(q))return;if(!t0)start();setTimeout(()=>look(x,q==='z'&&e.shiftKey?'y':q),40)});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='hint'){hint=true;draw();return}clearInterval(tm);k=0;t0=0;B.value='';fin=false;$$('.pckhd span').textContent='';draw();A.focus()});draw()}}],
 after:'Ctrl＋A・C・V・X・Z・Y。この6つだけで、レポートを書く速さが変わるよ。'},

{id:'shot',w:'ky',pc:1,min:3,t:'画面を切りとれ',s:'Windows＋Shift＋S で、好きな所だけを写す',ic:()=>xIc('cut'),pic:XHERO.shot,why:'画面を切りとるキーを使うよ。',
 gen:o=>({id:xNew([1000,2000,3000,4000,5000,6000,7000,8000].map(x=>x+R(1,999)),o.id)}),
 goal:()=>'レアモンスターのカードがあらわれた！ <b>カードだけ</b>を切りとって、写真にしよう。',
 steps:()=>[['Windows と Shift を押したまま、S を押す。画面が暗くなる',()=>xSnap()],['下のカードを、四角でかこむ（写した画像は、クリップボードに入る）',null],['このページをクリックしてから、Ctrl＋V',()=>xKeys(['Ctrl','V'],'写した画像を貼り付ける')]],
 parts:[{type:'paste',card:xCard,look(im){const d=im.data,W=im.width;let P=0,G=0,x0=1e9,x1=0,y0=1e9,y1=0;for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],p=r>190&&g<120&&b>110&&r-g>110,q=g>150&&r<110&&b>90&&b<215&&g-r>90;if(!p&&!q)continue;p?P++:G++;const x=i/4%W,y=i/4/W|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(P+G<40)return xNg('カードが写っていないみたい。カードが見えるようにしてから、もう一度切りとろう');if(P<30||G<30)return xNg('カードのはしが切れている。ピンクと緑のふちが、両方入るようにかこもう');
  return[[(x1-x0)*(y1-y0)>.3*W*im.height,'カードを、きれいに切りとれた！','写っている！ でも、まわりが広い。もっとカードに近い所をかこもう']]}}],
 after:'エラーの画面を見せて質問するときも、これ1つで伝わる。写した画像は、メールにも文書にも Ctrl＋V で貼れるよ。'},

{id:'share',w:'cl',min:3,t:'共有の範囲をえらべ',s:'「だれに」と「できること」を、場面で決める',ic:()=>xIc('share'),pic:XHERO.share,
 gen:(o,n)=>({L:n?sh([0,1,2,3,4]).slice(0,3):[0,1,2]}),
 goal:()=>'3つの場面で、ちょうどよい共有の設定をえらぼう。まちがえると、何が起きるかな？',
 parts:[{ui(el,c,done){let i=0,w=-1,k=-1,miss=0;const S=c.p.L.map(j=>XSH[j]);
  const draw=()=>{const s=S[i],b=(g,v,t)=>`<button data-x="${g}${v}" aria-pressed="${(g==='w'?w:k)===v}">${t}</button>`;el.innerHTML=`<div class="pckhd"><b class="dg">${i+1} / ${S.length}</b></div><p class="pckq">${s.q}</p><p class="pclab">だれに見せる？</p><div class="pctog">${b('w',0,s.g)}${b('w',1,'リンクを知る全員')}</div><p class="pclab">できることは？</p><div class="pctog">${b('k',0,'見るだけ')}${b('k',1,'編集できる')}</div><button class="go" data-x="go"${w<0||k<0?' disabled':''}>共有する</button><div class="pcres" aria-live="polite"></div>`};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x,s=S[i];if(x==='next'){i++;w=k=-1;return draw()}if(x[0]==='w'&&x.length===2){w=+x[1];return draw()}if(x[0]==='k'&&x.length===2){k=+x[1];return draw()}
   if(x!=='go')return;const ok=w===s.w&&k===s.c,r=el.querySelector('.pcres');r.innerHTML=`${xShare(w,k,{g:s.g,gn:s.gn})}<ul class="pcck"><li class="${ok?'ok':'ng'}">${ok?s.ok:s.ng(w,k)}</li></ul>${ok&&i<S.length-1?'<button class="go" data-x="next">次の場面へ</button>':''}`;
   if(!ok){miss++;tone(180,.18,'sawtooth',.05);return}el.querySelectorAll('.pctog button,[data-x=go]').forEach(z=>z.disabled=true);tone(880,.12);if(i===S.length-1){c.res=()=>`<p class="pcrec">${miss?`まちがいは ${miss} 回。次は一発でいこう`:'3つとも、一発で正解！'}</p>`;setTimeout(done,900)}});draw()}}],
 after:'共有する前に「だれに見せる？」「書きかえてよい？」の2つ。これだけで、ほとんどの事故は防げるよ。'},

{id:'fake',w:'sf',min:3,t:'にせものを見ぬけ',s:'ファイルのふりをした、あやしいアプリをさがす',ic:()=>xIc('mask'),pic:XHERO.fake,
 gen:(o,n)=>({L:n?sh([0,1,2,3]).slice(0,2):[0,1]}),
 goal:()=>'友だちのPCに、<b>ファイルのふりをしたアプリ</b>がまぎれこんだ。見つけて、ごみ箱へ入れよう。',
 parts:[{ui(el,c,done){let i=0,show=false,sel=new Set(),F=sh(XFK[c.p.L[0]]),miss=0;
  const draw=m=>{el.innerHTML=`<div class="pckhd"><b class="dg">${i+1} / ${c.p.L.length}</b></div><div class="pcexp"><div class="pcwbar">${xIc('dir')}ダウンロード</div><button class="pcwext" data-x="ext" aria-pressed="${show}"><span>表示 → ファイル名拡張子</span><i></i></button>${F.map(([n,e,k],j)=>`<button class="pcwf" data-f="${j}" aria-pressed="${sel.has(j)}">${xIc(k)}<b>${n}${show?`<u>.${e}</u>`:''}</b><small>${show?xKind(e):''}</small></button>`).join('')}</div><button class="go red" data-x="del"${sel.size?'':' disabled'}>えらんだ ${sel.size} つを、ごみ箱へ</button><div class="pcres" aria-live="polite">${m||''}</div>`};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-x],[data-f]');if(!b)return;if(b.dataset.f!==undefined){const j=+b.dataset.f;sel.has(j)?sel.delete(j):sel.add(j);return draw()}if(b.dataset.x==='ext'){show=!show;return draw()}if(b.dataset.x==='next'){i++;show=false;sel=new Set();F=sh(XFK[c.p.L[i]]);return draw()}
   const bad=F.map((f,j)=>f[1]==='exe'?j:-1).filter(j=>j>=0),good=[...sel].filter(j=>!bad.includes(j)),left=bad.filter(j=>!sel.has(j)),li=(o,t)=>`<ul class="pcck"><li class="${o?'ok':'ng'}">${t}</li></ul>`;
   if(good.length||left.length){miss++;tone(180,.18,'sawtooth',.05);return draw(li(0,good.length?`「${F[good[0]][0]}」は本物。${show?'最後の拡張子を、もう一度見てみよう':'まず、拡張子を表示してみよう'}`:`まだ ${left.length} つ残っている。${show?'最後が .exe のものは？':'まず、拡張子を表示してみよう'}`))}
   tone(880,.12);const last=i===c.p.L.length-1;show=true;F=F.filter((f,j)=>!sel.has(j));sel=new Set();draw(li(1,'にせものを全部見つけた！')+(last?'':'<button class="go" data-x="next">次のPCへ</button>'));el.querySelectorAll('.pcexp button,[data-x=del]').forEach(z=>z.disabled=true);if(last){c.res=()=>`<p class="pcrec">${miss?`まちがいは ${miss} 回`:'一発で見ぬいた！'}</p>`;setTimeout(done,900)}});draw()}}],
 after:'拡張子をかくしているのに「.pdf」が見えていたら、それだけであやしい。だから、拡張子はいつも表示しておこう。'}
];
