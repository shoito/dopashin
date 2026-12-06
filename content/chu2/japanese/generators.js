// 中2国語の問題
// ===== 動詞の活用 =====
const ROW={く:'かきくけこ',ぐ:'がぎぐげご',す:'さしすせそ',つ:'たちつてと',ぬ:'なにぬねの',ぶ:'ばびぶべぼ',む:'まみむめも',る:'らりるれろ',う:'わいうえお'};
const ONB={く:'い',ぐ:'い',つ:'っ',る:'っ',う:'っ',ぬ:'ん',ぶ:'ん',む:'ん'};
const FORMS=['未然形','連用形','終止形','連体形','仮定形','命令形'];
const VERBS=[['書く','五段'],['読む','五段'],['走る','五段'],['話す','五段'],['待つ','五段'],['泳ぐ','五段'],['遊ぶ','五段'],['買う','五段'],['飛ぶ','五段'],['帰る','五段'],['起きる','上一段'],['見る','上一段'],['降りる','上一段'],['借りる','上一段'],['着る','上一段'],['生きる','上一段'],['食べる','下一段'],['考える','下一段'],['寝る','下一段'],['受ける','下一段'],['逃げる','下一段'],['集める','下一段'],['来る','カ変'],['する','サ変'],['運動する','サ変'],['勉強する','サ変']];
function conj(v,t){if(t==='カ変')return[['こ'],['き'],['くる'],['くる'],['くれ'],['こい']].map(a=>a.map(x=>x.replace(/^/,'')));
 if(t==='サ変'){const p=v.replace(/する$/,'');return[['し','せ','さ'],['し'],['する'],['する'],['すれ'],['しろ','せよ']].map(a=>a.map(x=>p+x))}
 if(t==='五段'){const st=v.slice(0,-1),l=v.slice(-1),r=ROW[l];const mz=[st+r[0],st+r[4]],ry=[st+r[1]];if(ONB[l])ry.push(st+(v==='行く'?'っ':ONB[l]));return[mz,ry,[v],[v],[st+r[3]],[st+r[3]]]}
 const st=v.slice(0,-1);return[[st],[st],[v],[v],[st+'れ'],[st+'ろ',st+'よ']]}
const TAIL=[['ない','未然形'],['ます','連用形'],['。','終止形'],['とき','連体形'],['ば','仮定形'],['！','命令形']];
function vTable(v,t,hl=-1){const c=conj(v,t);return`<table class="ptab"><tr><th colspan="2">${v}（${t}活用）</th><th>おもな続き方</th></tr>${FORMS.map((f,i)=>`<tr class="${i===hl?'on':''}"><td>${f}</td><td>${c[i].join('・')}</td><td>${['ない・う・よう','ます・た・て','言い切る','とき・こと','ば','言い切って命令'][i]}</td></tr>`).join('')}</table>`}
const KIND=t=>t==='五段'?'a段（〜か・〜ま）':t==='上一段'?'i段（〜き・〜み）':t==='下一段'?'e段（〜べ・〜け）':'';
def('katsu','動詞の活用の種類',()=>{const[v,t]=pick(VERBS);const nai=conj(v,t)[0][0]+'ない';return V(Q(L(`動詞「${v}」の活用の種類は？`),t+'活用',['五段','上一段','下一段','カ変','サ変'].filter(x=>x!==t).map(x=>[x+'活用','活用の種類の罠']),`「ない」をつけると <b>${nai}</b>${KIND(t)?` → ない の直前が ${KIND(t)}`:''}<br>→ <b>${t}活用</b>${t==='カ変'?'（「来る」だけ）':t==='サ変'?'（「する」「〜する」）':''}`,()=>pick(['五段','上一段','下一段','カ変','サ変'])+'活用'),
 {e:vSteps([{s:jBig(`${conj(v,t)[0][0]}<span class="sp-add">ない</span>`),c:'「ない」をつけて、直前の音を見る'},{s:vTable(v,t),c:`${t}活用の活用表`}])})});
def('katsukei','活用形を見分ける',()=>{const[v,t]=pick(VERBS),k=R(0,5),c=conj(v,t)[k][0],tail=TAIL[k][0];const sent=(k===2?`毎日${c}`:k===3?`${c}`:c);const html=`<u>${c}</u>${tail==='。'?'。':tail==='！'?'！':tail}`;
 return V(Q(L('――線の動詞の活用形は？',html),FORMS[k],FORMS.filter((_,i)=>i!==k).map(f=>[f,'活用形の罠']),`あとに「${tail==='。'?'（言い切り）':tail==='！'?'（命令）':tail}」が続く → <b>${FORMS[k]}</b>`,null),{e:vSteps([{s:vTable(v,t,k),c:`続く言葉で活用形が決まる`}])})});
// ===== 敬語 =====
const KG2=[['言う','おっしゃる','申す・申し上げる'],['食べる','召し上がる','いただく'],['行く','いらっしゃる','参る・うかがう'],['来る','いらっしゃる・お見えになる','参る'],['いる','いらっしゃる','おる'],['見る','ご覧になる','拝見する'],['する','なさる','いたす'],['知る','ご存じだ','存じる・存じ上げる'],['聞く','お聞きになる','うかがう・承る'],['会う','お会いになる','お目にかかる'],['与える・くれる','くださる','さしあげる'],['もらう','お受けになる','いただく']];
function kgTable(hl,col){return`<table class="ptab"><tr><th>ふつう</th><th>尊敬語（相手を高める）</th><th>謙譲語（自分がへりくだる）</th></tr>${KG2.map(r=>`<tr class="${r[0]===hl?'on':''}">${r.map((c,i)=>`<td class="${r[0]===hl&&i===col?'on':''}">${c}</td>`).join('')}</tr>`).join('')}</table>`}
deck('keigoz','敬語の言いかえ',KG2.flatMap(([b,s,k])=>[[b+'s',()=>V(Q(L(`「${b}」の<b>尊敬語</b>は？`),s,[[k,'謙譲語と混同'],...sh(KG2.filter(r=>r[0]!==b).map(r=>r[1])).slice(0,3)],`相手の動作を高める → <b>${s}</b>（謙譲語は ${k}）`),{e:vSteps([{s:kgTable(b,1),c:'尊敬語は「相手」、謙譲語は「自分」の動作'}])})],
 [b+'k',()=>V(Q(L(`「${b}」の<b>謙譲語</b>は？`),k,[[s,'尊敬語と混同'],...sh(KG2.filter(r=>r[0]!==b).map(r=>r[2])).slice(0,3)],`自分の動作をへりくだる → <b>${k}</b>（尊敬語は ${s}）`),{e:vSteps([{s:kgTable(b,2),c:'尊敬語は「相手」、謙譲語は「自分」の動作'}])})]]));
// ===== 熟語の構成 =====
const KOSEI=[['似た意味','豊富 温暖 岩石 森林 増加 思考 願望 身体 道路 救助'],['反対の意味','善悪 高低 売買 往復 明暗 損得 開閉 勝敗 左右 天地'],['上が下を修飾','急増 強風 青空 深海 新年 国旗 美人 激動 予知 晴天'],['下が上の目的語','読書 登山 乗車 着席 洗顔 開会 消火 防犯 帰国 作文'],['主語と述語','国立 日没 地震 雷鳴 人造 県営 頭痛 市営 骨折 腹痛'],['打ち消し','未定 不安 無料 非常 不足 未知 無限 非力 不明 無理']];
const KSE=KOSEI.flatMap(([c,ws])=>ws.split(' ').map(w=>[w,c]));
const KEX={似た意味:(w)=>`${w[0]} ≒ ${w[1]}`,反対の意味:(w)=>`${w[0]} ⇔ ${w[1]}`,上が下を修飾:(w)=>`${w[0]} → ${w[1]}（${w[0]}な・に${w[1]}）`,下が上の目的語:(w)=>`${w[1]}を（に） ${w[0]}する`,主語と述語:(w)=>`${w[0]}が ${w[1]}する`,打ち消し:(w)=>`${w[0]}（打ち消し）＋ ${w[1]}`};
deck('kosei','熟語の構成',KSE.map(([w,c])=>[w,()=>V(Q(L(`「${w}」の熟語の構成は？`),c,KOSEI.map(x=>x[0]).filter(x=>x!==c).map(x=>[x,'構成の罠']),`${KEX[c](w)} → <b>${c}</b>`),{e:vSteps([{s:jBig(`<span class="sp-add">${w[0]}</span>${w[1]}`)+`<p class="jline">${KEX[c](w)}</p>`,c:'一字ずつ訓読みや意味に分けて考える'},{s:vChips(KOSEI.map(([k,ws])=>[`${k}<small>${ws.split(' ').slice(0,3).join('・')}</small>`,k===c?'r a-pop':'k']),'lab col'),c:'6つの構成'}])})]));
// ===== 古語の意味 =====
const KOGO=[['いと','たいそう・とても'],['をかし','趣がある'],['あはれ','しみじみと心が動く'],['つきづきし','似つかわしい'],['うつくし','かわいらしい'],['あやし','不思議だ'],['いみじ','はなはだしい・すばらしい'],['ゆかし','見たい・知りたい'],['ありがたし','めったにない'],['つれづれなり','することがなく退屈だ'],['いとほし','気の毒だ'],['めでたし','すばらしい'],['おどろく','はっと目を覚ます・気づく'],['ののしる','大声で騒ぐ'],['やがて','そのまま・すぐに'],['なかなか','かえって'],['つとめて','早朝'],['あけぼの','夜明け'],['あまた','たくさん'],['いかで','どうして・なんとかして']];
deck('kogo','古語の意味',KOGO.map(([w,m])=>[w,()=>V(Q(L(`古語「${w}」の意味は？`),m,sh(KOGO.filter(x=>x[0]!==w)).slice(0,3).map(x=>[x[1],'古語の意味の罠']),`「${w}」＝ <b>${m}</b>${['うつくし','ありがたし','おどろく','ののしる','やがて','なかなか'].includes(w)?'（今の意味とちがうので注意）':''}`),{e:vSteps([{s:jBig(w)+`<p class="jline">${m}</p>`,c:['うつくし','ありがたし','おどろく','ののしる','やがて','なかなか'].includes(w)?'現代語と意味がちがう古語':'古文によく出る語'}])})]));
// ===== 問題集の図 =====
BVIZ.yogen=(q,a)=>{const s=q+a;const v=VERBS.find(x=>s.includes('「'+x[0]+'」'));if(v)return vSteps([{s:vTable(v[0],v[1],FORMS.indexOf(a)),c:'活用表で確かめる'}]);const f=FORMS.find(x=>a===x);if(f)return vSteps([{s:vTable('書く','五段',FORMS.indexOf(f)),c:'「書く」の活用表で確かめる'}]);return null};
BVIZ.keigo=(q,a)=>{const r=KG2.find(r=>q.includes('「'+r[0]+'」')||q.includes('「'+r[0].split('・')[0]+'」'));return vSteps([{s:kgTable(r?r[0]:'',/謙譲/.test(q)?2:1),c:'尊敬語は「相手」、謙譲語は「自分」の動作'}])};
BVIZ.jukugo=(q,a)=>{const k=KOSEI.find(x=>a.startsWith(x[0].slice(0,2))||a.includes(x[0]));if(k)return vSteps([{s:vChips(KOSEI.map(([n,ws])=>[`${n}<small>${ws.split(' ').slice(0,3).join('・')}</small>`,n===k[0]?'r a-pop':'k']),'lab col'),c:'熟語の6つの構成'}]);const m=/「(.+?)」/.exec(q);return m?vSteps([{s:jBig(m[1])+`<p class="jline">→ ${a}</p>`,c:'意味を考えて選ぶ'}]):null};
const JOSHI={格助詞:'が・の・を・に・へ・と・から・より・で・や',接続助詞:'ば・と・ても・けれど・が・のに・ので・から',副助詞:'は・も・こそ・さえ・でも・しか・だけ・ほど',終助詞:'か・な・よ・ね・ぞ・とも'};
BVIZ.fuzoku=(q,a)=>{const s=q+a;if(/助詞/.test(s)&&!/助動詞/.test(a))return vSteps([{s:vChips(Object.entries(JOSHI).map(([k,v])=>[`${k}<small>${v}</small>`,s.includes(k)?'r a-pop':'k']),'lab col'),c:'助詞の4つの種類'}]);if(/れる|られる/.test(q))return vSteps([{s:vChips([['受け身<small>〜される</small>',a==='受け身'?'r a-pop':'k'],['可能<small>〜できる</small>',a==='可能'?'r a-pop':'k'],['自発<small>自然に〜</small>',a==='自発'?'r a-pop':'k'],['尊敬<small>〜なさる</small>',a==='尊敬'?'r a-pop':'k']],'lab col'),c:'「れる・られる」の4つの意味'}]);const m=/「(.+?)」の「(.+?)」/.exec(q);if(m)return vSteps([{s:jBig(m[1].replace(m[2],`<span class="sp-add">${m[2]}</span>`)),c:`→ ${a}`}]);return null};
BVIZ.koten=(q,a)=>{const s=q+a;if(/絶句|律詩|押韻|起承転結/.test(s))return vSteps([{s:`<table class="ptab"><tr><th></th><th>句の数</th><th>1句の字数</th></tr><tr class="${/絶句/.test(s)?'on':''}"><td>絶句</td><td>4句</td><td>五言・七言</td></tr><tr class="${/律詩/.test(s)?'on':''}"><td>律詩</td><td>8句</td><td>五言・七言</td></tr></table>`,c:'絶句は起承転結、律詩は対句がポイント'}]);const w=KOGO.find(x=>q.includes('「'+x[0]+'」'));if(w)return vSteps([{s:jBig(w[0])+`<p class="jline">${w[1]}</p>`,c:'古語の意味'}]);const wk=/枕草子|清少納言/.test(s)?'枕草子':/徒然草|兼好/.test(s)?'徒然草':/平家|琵琶|那須|敦盛/.test(s)?'平家物語':/随筆/.test(s)?'方丈記':'';if(wk)return vSteps([{s:jWorks(wk),c:'古典の作品と作者'}]);return null};
// ===== 読解 =====
deck('dokkai2','読解（接続語・指示内容・要旨・心情）',PSG2.flatMap((ps,i)=>ps.qs.map((x,k)=>[`p${i}q${k}`,()=>{const[qq,a,w,e,hl]=x;const fr=[{s:jPsg(ps,hl),c:`根拠は <b>${hl+1}文目</b>（黄色）`}];const k2=Object.keys(CONJ).find(n=>CONJ[n].includes(a))||(a==='一方'?'対比・選択':a==='このように'?'言いかえ・例示':Object.keys(CONJ).find(n=>a.startsWith(n))||null);if(k2)fr.push({s:vChips(Object.entries(CONJ).map(([n,ws])=>[`${n}<small>${ws.join('・')}</small>`,n===k2?'r a-pop':'k']),'lab col'),c:`「${a}」は <b>${k2}</b> のつなぎことば`});return V(Q(`<div class="lead">${qq}</div>${jPsg(ps)}`,a,w.split(','),e),{e:vSteps(fr)})}])));
// ===== 情報の扱い方・話し合い（東京書籍『新しい国語2』） =====
BVIZ.joho2=(q,a,e)=>vSteps([{s:jBig(a.split('（')[0].slice(0,24))+`<p class="jline">${(e||'').slice(0,60)}</p>`,c:/具体|抽象/.test(q+a)?'具体 ⇄ 抽象':/根拠|意見/.test(q+a)?'意見と根拠':/話し言葉|書き言葉/.test(q)?'話し言葉と書き言葉':'情報の整理と話し合い'}]);

{const o2=BVIZ.joho2;BVIZ.joho2=(q,a,e,w)=>{const k=jInfoKind(q+a);return k?vSteps([{s:jInfo(k),c:(e||'').replace(/<[^>]+>/g,'')||a}]):o2(q,a,e,w)}}
