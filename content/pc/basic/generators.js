// パソコンのきほん：問題集（banks/*.txt）の図。問題に出す図（QVIZ）と、解説に出す図（BVIZ）
// 解説の図は、問題文の言葉で選ぶ。上から順に見て、はじめに合ったものを使う。2枚以上なら順にコマ送りで見せる
const xPick=(L,z)=>(q,a,e)=>{const f=L.find(([r])=>r.test(q)),S=[].concat((f?f[1]:z)(q,a));return vSteps(S.map((s,i)=>typeof s==='string'?{s,c:i===S.length-1?e||'':''}:s))};
const xNav=(t,hn,rows)=>xWin({title:t,path:'PC › '+t,nav:['デスクトップ','ダウンロード','ドキュメント'],hn,rows});
const xDl=[['pdf','お知らせ.pdf'],['zip','資料.zip'],['png','地図.png']],xKan=[['png','遠足.png','画像'],['docx','遠足.docx','文書'],['zip','遠足.zip','圧縮'],['mp3','遠足.mp3','音']],xHap=[['pptx','発表.pptx','スライド'],['pdf','発表.pdf','配る文書'],['mp4','発表.mp4','動画'],['txt','発表.txt','文字だけ']];
const xList=(t,R,o={})=>xWin({title:t,path:'ドキュメント › '+t,rows:o.q?R.map(r=>['pg',r[1]]):R,...o});
const xRika=o=>xWin({title:'理科',path:'PC › ドキュメント › 2学期 › 理科',rows:[['xlsx','実験.xlsx'],['png','スケッチ.png']],...o});

BVIZ.file=xPick([
 [/「箱」/,()=>xTree(['ドキュメント','社会','理科'])],
 [/ブラウザーで保存/,()=>xNav('ダウンロード',1,xDl)],
 [/見つからない/,()=>xWin({title:'検索',path:'ドキュメント',find:'江戸',hf:1,rows:[['docx','社会_江戸レポート.docx'],['png','江戸の地図.png']]})],
 [/別に残したい/,()=>xSave('as')],[/「上書き保存」をすると/,()=>xSave('over')],
 [/矢印がついた/,()=>xLnkF()],[/ショートカットを消した/,()=>xLnkF(1)],
 [/まちがえて/,()=>xTrash()],[/Shift＋Delete/,()=>xTrash('shift')],
 [/「コピー」して/,()=>xCopy('copy')],[/「切り取り」して/,()=>xCopy('cut')],
 [/使えない記号/,()=>xBad()],[/見つけやすい/,()=>xNames()],
 [/江戸\.docx/,()=>xTree(['ドキュメント','社会','江戸.docx'])],[/図の窓/,()=>xRika({hp:1})],
 [/デスクトップに置いた/,()=>xNav('デスクトップ',0,[['docx','メモ.docx'],['png','写真.png'],['lnk','ゲーム']])],
 [/学期ごと/,()=>xTree(['1学期','2学期'],'',XTR2)],[/クリックすると/,()=>xSel()]
],()=>xTree());
QVIZ.file=q=>/江戸\.docx/.test(q)?xTree():/図の窓/.test(q)?xRika():'';

BVIZ.ext=xPick([
 [/の部分を何/,()=>xName('宿題','.docx')],
 [/写真や絵/,()=>xTypes('.jpg')],[/動画のファイルに/,()=>xTypes('.mp4')],[/音楽や録音/,()=>xTypes('.mp3')],[/^Excel/,()=>xTypes('.xlsx')],[/^PowerPoint（/,()=>xTypes('.pptx')],[/メモ帳で/,()=>xTypes('.txt')],[/アプリ（プログラム）/,()=>xTypes('.exe')],[/^PDF（/,()=>xTypes('.pdf')],
 [/写真\.mp4/,()=>xRen()],[/拡張子を表示/,()=>xView()],
 [/画像のファイルは/,()=>xList('遠足',xKan,{hi:0})],[/動画がはじまる/,()=>xList('発表',xHap,{hi:2})],
 [/PDF にしたい/,()=>xPdfM()],[/いつもとちがう/,()=>xOpen()],[/入っていない友だち/,()=>xConv()]
],()=>xTypes());
QVIZ.ext=q=>/画像のファイルは/.test(q)?xList('遠足',xKan,{q:1}):/動画がはじまる/.test(q)?xList('発表',xHap,{q:1}):'';

BVIZ.zip=xPick([
 [/もとの形にもどす/,()=>xZipF('out')],[/小さくまとめること|「資料\.zip」は/,()=>xZipF('in')],
 [/写真30枚/,()=>[{s:xZipM(),c:'フォルダを右クリックして、ZIPにする'},xZipF('in')]],
 [/書きかえたい/,()=>[{s:xPeek(),c:'のぞいているだけだと、まだZIPの中'},xZipX()]],[/ダブルクリックしたら/,()=>xPeek()],
 [/小さい順/,()=>xUnit()],[/何KB/,()=>xUnit(['KB','MB'])],[/何MB/,()=>xUnit(['MB','GB'])],[/3MB の写真/,()=>xUnit(['MB'])],
 [/いちばん容量が大きい/,()=>xBig()],[/（\.jpg）をZIP/,()=>xJpg()],[/展開すると、中身|どうやって小さく/,()=>xLoss()],
 [/青5白3/,()=>xRle('11111000','',1)],[/くり返しの数/,()=>xRle('1111001111','',1)],
 [/フォルダをZIP/,()=>xZipM()],[/図のメニュー/,()=>xZipX()]
],()=>xZipF('in'));
QVIZ.zip=q=>/青5白3/.test(q)?xRle('11111000'):/くり返しの数/.test(q)?xRle('1111001111'):/図のメニュー/.test(q)?xMenu(['開く','すべて展開...','名前の変更','プロパティ'],{icon:['zip','資料.zip'],w:300}):'';

// キーの答えは、大きいキー → キーボードのどこにあるか、の2コマで見せる
const xWk=k=>({Windows:'Win','半角／全角':'半/全'}[k]||k),xPos=(ks,o)=>xKb(ks.map(xWk),'',o);
BVIZ.key=xPick([
 [/^光っている2つのキーを、/,()=>xPos(['Ctrl','Z'])],[/^光っている2つのキーで/,()=>xPos(['Ctrl','S'])],
 [/でっぱり/,()=>xPos(['F','J'],{home:1})],[/大文字/,()=>[{s:xKeys(['Shift','A']),c:'Shift を押したまま、A'},xPos(['Shift','A'])]],
 [/文書に入れる/,()=>[{s:xKeys(['Ctrl','V']),c:'写したら、貼り付ける'},xPos(['Ctrl','V'])]]
],(q,a)=>{const k=a.split('＋');return[{s:xKeys(k),c:k.length>1?`${k.slice(0,-1).join(' と ')} を押したまま、${k[k.length-1]}`:'1回押すだけ'},xPos(k)]});
QVIZ.key=q=>/^光っている2つのキーを、/.test(q)?xPos(['Ctrl','Z']):/^光っている2つのキーで/.test(q)?xPos(['Ctrl','S']):'';

BVIZ.cloud=xPick([
 [/たしかめる2つ|4人で、1つの/,()=>xShare(0,1)],[/ポスター|図の設定/,()=>xShare(1,0)],[/編集できる」にした/,()=>xShare(1,1)],
 [/同期/,()=>xCloud('del')],[/置いておくこと/,()=>xBack(1)],[/いちばん安心/,()=>[{s:xBack(0),c:'同じPCに2つだと…'},xBack(1)]],
 [/電波のない/,()=>xCloud('off')],[/大きすぎて/,()=>xSend()],[/みんなで使う/,()=>xOut()],[/写った写真/,()=>xAsk('この写真、のせていい？')],
 [/やめたい/,()=>xStop()],[/同時に/,()=>xCo()]
],()=>xCloud());
QVIZ.cloud=q=>/図の設定/.test(q)?xShare(1,0,{min:1}):'';

BVIZ.safe=xPick([
 [/強いパスワード/,()=>xPass()],[/使い回す/,()=>xReuse()],[/お年玉/,()=>xFake(1)],
 [/かくれていると/,()=>[{s:xFake(0),c:'かくれていると、PDFや写真に見える'},xFake(1)]],
 [/ZIPがついた/,()=>xAsk('知らないZIPが来た！')],[/ウイルスに感染|図のような画面/,()=>[{s:xAlert(),c:'本物らしく見えても、ニセの警告'},xEsc()]],
 [/「更新」/,()=>xUpd()],[/親友/,()=>xLeak()],[/アプリを入れたい/,()=>xStore()],[/スマホに届く/,()=>x2fa()],
 [/開いてしまった/,()=>xAsk('変なファイル、開いちゃった')],[/保存しますか/,()=>xOut('save')],[/お金を要求/,()=>xBack(1,'開けなくされた！')],[/当選/,()=>xPrize()],
 [/だます人/,()=>xAlert()],[/ロックするのは/,()=>xKeys(['Windows','L'])]
],()=>xPass());
QVIZ.safe=q=>/お年玉/.test(q)?xFake(1,{q:1,hi:0}):/図のような画面/.test(q)?xAlert():'';
