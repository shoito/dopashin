// 高校受験コースの旅の地図（分野ごとのワールド）を作る。juken-modules.mjs のあとに実行
import fs from 'node:fs';
const G={
math:{tag:'中1〜中3の総復習（東京書籍『新しい数学』の全章）＋入試によく出る融合問題',key:'mjquest-v1',bg:null,
 own:{banks:[{id:'jshomei',name:'証明の根拠'}],w:['ny','入試実戦','等積変形・動点・規則性・確率','#ff3b5c',['j-toseki','j-dot','j-kisoku','j-prob','jshomei','wsetsu']]},
 g:[['kz','数と式① 計算','正負・文字式・展開・平方根','#ff8a5c',['c1:pn','c1:ex','c2:sk','c3:tk','c3:rt']],['hk','数と式② 方程式','一次・連立・二次方程式','#7aa2ff',['c1:eq','c2:rn','c3:nj']],['kn','関数','比例・一次関数・y＝ax²','#3fd4b4',['c1:pr','c2:lf','c3:ax']],['z1','図形① 平面・空間・三平方','作図・立体・三平方','#ffd23f',['c1:fig','c1:kk','c3:sh']],['z2','図形② 合同・相似・円','証明・相似・円周角','#c58bff',['c2:kk','c2:sh','c3:sj','c3:en']],['dt','データと確率','代表値・箱ひげ図・確率・標本調査','#ff6fa8',['c1:dat','c2:pr','c2:hk','c3:hy']]]},
science:{tag:'中1〜中3の総復習（物理・化学・生物・地学）＋実験・考察の入試問題',key:'sjquest-v1',
 own:{banks:[{id:'jjikken',name:'実験・考察の入試問題'}],w:['ny','入試実戦','対照実験・気体の確認・指示薬','#ff3b5c',['jjikken','wkiju']]},
 g:[['bt','物理','光・音・力・電流・運動とエネルギー','#ffd23f',['c1:phy','c2:dn','c2:jk','c3:un']],['kg','化学','物質・化学変化・イオン','#ff8a5c',['c1:mat','c2:ka','c3:io','c3:sa']],['sb','生物','生物の分類・からだ・生命の連続性','#3fd4b4',['c1:bio','c2:sb','c2:kr','c3:sei']],['cg','地学','大地・天気・地球と宇宙','#7aa2ff',['c1:ear','c2:tk','c3:ten']],['sz','自然と人間','環境・エネルギー・科学技術','#c58bff',['c3:sz']]]},
social:{tag:'中1〜中3の総復習（地理・歴史・公民）＋資料の読み取りと融合問題',key:'ojquest-v1',
 own:{banks:[{id:'jshiryo',name:'資料・並べかえ・融合問題'}],w:['ny','入試実戦','資料の読み取り・年代の並べかえ','#ff3b5c',['jshiryo','wkiju']]},
 g:[['sk','地理① 世界','世界のすがた・くらし・諸地域','#3fd4b4',['c1:geo','c1:life','c1:reg']],['nh','地理② 日本','地図・日本の特色・諸地域','#7aa2ff',['c2:map','c2:jp','c2:rg1','c2:rg2']],['r1','歴史① 古代〜室町','','#ff8a5c',['c1:his','c1:his2']],['r2','歴史② 江戸〜大正','','#ffd23f',['c2:edo','c2:mod']],['r3','歴史③ 昭和〜現代','','#c58bff',['c3:rk']],['km','公民① 憲法と政治','人権・国会・内閣・裁判所・地方自治','#ff6fa8',['c3:kp','c3:sj']],['kk','公民② 経済と国際','市場・財政・国際社会','#6fd08c',['c3:kz','c3:ks']]]},
japanese:{tag:'中1〜中3の総復習（漢字・文法・古典・読解）＋作文と古文の入試対策',key:'jjquest-v1',
 own:{banks:[{id:'jsakubun',name:'作文と古文・漢文の入試対策'}],w:['ny','入試実戦','条件作文・古文の読み方','#ff3b5c',['jsakubun','wsaku']]},
 g:[['kj','漢字','中1〜中3の読み書き','#ff8a5c',['c1:kj','c2:kj','c3:kj']],['go','語句・言葉','慣用句・熟語・四字熟語','#7aa2ff',['c1:go','c2:jg','c3:go']],['bp','文法・敬語','品詞・活用・助詞助動詞・敬語','#3fd4b4',['c1:gr','c2:kt','c2:fz','c2:kg','c3:bp']],['jh','情報と話し合い','根拠・具体と抽象・信頼性','#ff6fa8',['c1:jh','c2:jh','c3:jh']],['ko','古典・漢文','竹取物語から論語まで','#ffd23f',['c1:ko','c1:kb','c2:kb','c3:kb']],['dk','読解','説明文・論説・物語','#c58bff',['c1:dk','c2:dk','c3:dk']]]},
english:{tag:'中1〜中3の総復習（NEW HORIZON 1〜3の文法と単語）＋対話文・長文・英作文',key:'ejquest-v1',
 own:{banks:[{id:'jtaiwa',name:'対話文・条件英作文'}],w:['ny','入試実戦','対話文・長文・英作文','#ff3b5c',['jtaiwa','jread','weisaku']]},
 g:[['g1','文法① 中1','be動詞〜過去形','#ff8a5c',['c1:v','c1:n','c1:u5','c1:c','c1:p']],['g2','文法② 中2','未来・不定詞・比較・受け身','#7aa2ff',['c2:t','c2:m','c2:i','c2:u4','c2:c']],['g3','文法③ 中3','現在完了・関係代名詞・仮定法','#3fd4b4',['c3:p','c3:o','c3:m','c3:k']],['kw','会話・長文','Real Life English・読む','#ffd23f',['c1:s','c2:s','c3:rl','c1:l']],['t1','単語 中1','','#c58bff',['c1:w1','c1:w2','c1:w3','c1:w4']],['t2','単語 中2','','#ff6fa8',['c2:w1','c2:w2','c2:w3','c2:w4']],['t3','単語 中3','','#6fd08c',['c3:w1','c3:w2','c3:w3','c3:w4']]]}};
const subj=process.argv[2],D=G[subj];
const cfg=y=>JSON.parse(fs.readFileSync(`content/${y}/${subj}/config.json`));
const prev=JSON.parse(fs.readFileSync(`content/juken/${subj}/config.json`));
const top=prev.include.filter(f=>!f.startsWith('juken/')).concat(D.own.inc||[]);
const W=[];for(const[id,name,sub,col,refs]of D.g){const sk=[];let s=sub;for(const r of refs){const[y,w]=r.split(':');const yy='chu'+y[1];const ww=cfg(yy).worlds.find(x=>x.id===w);if(!ww)throw new Error('no world '+r);sk.push(...ww.sk.map(k=>y+'-'+k))}W.push({id,name,sub:s||'中1〜中3',col,sk})}
const [oid,oname,osub,ocol,osk]=D.own.w;W.push({id:oid,name:oname,sub:osub,col:ocol,sk:osk});
const all=new Set(W.flatMap(w=>w.sk));for(const y of ['chu1','chu2','chu3'])for(const w of cfg(y).worlds)for(const k of w.sk)if(!all.has('c'+y[3]+'-'+k))console.log('MISSING',y,k);
const c3=cfg('chu3');
const out={name:c3.name,tagline:D.tag,background:c3.background,mathSize:c3.mathSize,storageKey:D.key,speech:!!c3.speech,exam:true,include:top,modules:prev.modules,
 titles:['受験生ルーキー','基礎固めの達人','総復習ハンター','弱点スレイヤー','過去問ファイター','融合問題マスター','模試の覇者','合格の勇者','志望校の主'],banks:D.own.banks,worlds:W};
fs.writeFileSync(`content/juken/${subj}/config.json`,JSON.stringify(out,null,1));console.log(subj,W.length,'worlds',[...all].length,'skills');
