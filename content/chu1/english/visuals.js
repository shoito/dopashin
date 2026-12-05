// 英語の図解：文のブロック（主語・動詞…を色分け）と、形が変わるようすのコマ送り
const ROLE={S:['x','主語'],V:['m','動詞'],O:['g','〜を・どこで'],A:['p','助動詞'],B:['n','be動詞'],T:['k','時'],Q:['q','']};
const eBl=(parts)=>vChips(parts.map(([t,r,a])=>[`${t}${ROLE[r][1]?`<small>${ROLE[r][1]}</small>`:''}`,ROLE[r][0],a||'']),'lab');
const eJ=j=>`<p class="jline">${j}</p>`;
function eForm(s,x,f){const T=t3(s),S=cap(s.en),b=x.v.b,o=[x.o,'O'];return{
 pos:[[S,'S'],[T?x.v.s:b,'V'],o],neg:[[S,'S'],[T?"doesn't":"don't",'A','a-pop'],[b,'V',T?'hot':''],o],q:[[T?'Does':'Do','A','a-pop'],[s.en,'S'],[b,'V',T?'hot':''],o,['?','Q']],
 can:[[S,'S'],['can','A','a-pop'],[b,'V',T?'hot':''],o],prog:[[S,'S'],[s.be,'B','a-pop'],[x.v.ing,'V','a-pop'],o],past:[[S,'S'],[x.v.p,'V','a-pop hot'],o,['yesterday','T','a-pop']],
 pneg:[[S,'S'],["didn't",'A','a-pop'],[b,'V','hot'],o,['yesterday','T']],cneg:[[S,'S'],["can't",'A','a-pop'],[b,'V',T?'hot':''],o],pq:[['Did','A','a-pop'],[s.en,'S'],[b,'V','hot'],o,['yesterday','T'],['?','Q']]}[f]}
const ECAP={neg:(s,T)=>`否定文：動詞の前に <b>${T?"doesn't":"don't"}</b>。${T?'s が取れて':'動詞は'} <b>原形</b> に`,q:(s,T)=>`疑問文：<b>${T?'Does':'Do'}</b> を文の最初に。動詞は <b>原形</b>、最後に ?`,can:()=>'<b>can</b> を動詞の前に。動詞は必ず <b>原形</b>',prog:s=>`<b>${s.be}</b>（be動詞）＋ <b>〜ing</b> で「〜しています」`,past:()=>'動詞を <b>過去形</b> に（主語が何でも同じ形）',pneg:()=>"<b>didn't</b> ＋ 原形（過去形にしない）",cneg:()=>"<b>can't</b>（cannot）＋ 原形。don't can にはしない",pq:()=>'<b>Did</b> を最初に。動詞は <b>原形</b>',pos:(s,T)=>T?`主語 ${s.en} は3人称単数 → 動詞に <b>s</b>`:'主語のあとに動詞'};
function eSteps(s,x,f){const T=t3(s),j=(sent(s,x,f)||[])[1]||'';const fr=[{s:eBl(eForm(s,x,'pos'))+eJ(sent(s,x,'pos')[1]),c:f==='pos'?'主語（だれが）→ 動詞（する）→ 〜を':'もとの文（ふつうの文）'}];
 if(f==='pos'){fr[0]={s:eBl([[cap(s.en),'S','hot'],[T?x.v.s:x.v.b,'V'],[x.o,'O']]),c:`主語は <b>${s.en}</b>：${T?'I・you 以外の1人・1つ ＝ 3人称単数':'3人称単数ではない'}`};fr.push({s:eBl(eForm(s,x,'pos').map((p,i)=>i===1?[p[0],p[1],T?'a-pop hot':'']:p))+eJ(j),c:ECAP.pos(s,T)});return vSteps(fr)}
 fr.push({s:eBl(eForm(s,x,f))+eJ(j),c:ECAP[f](s,T)});return vSteps(fr)}
// be動詞の文：Is he busy? など
function eBeSteps(say,s,isQ){const w=say.replace(/[.?]$/,'').split(' ');if(!isQ){const bi=w.findIndex(t=>/^(am|is|are|was|were)$/i.test(t));return vSteps([{s:eBl([[w.slice(0,bi).join(' '),'S','hot'],[w[bi],'B','a-pop'],[w.slice(bi+1).join(' '),'O']]),c:`主語 <b>${w.slice(0,bi).join(' ')}</b> に合わせて be動詞を選ぶ：I → am／you・複数 → are／1人・1つ → is`}])}
 const B=w[0];return vSteps([{s:eBl([[cap(s),'S'],[B.toLowerCase(),'B','hot'],[w.slice(1+s.split(' ').length).join(' '),'O']]),c:'ふつうの文'},{s:eBl([[B,'B','a-pop hot'],[s,'S'],[w.slice(1+s.split(' ').length).join(' '),'O'],['?','Q']]),c:'疑問文は <b>be動詞を主語の前</b> に出して、最後に ?'}])}
function ePron(p,c){const H=['〜は','〜の','〜を','〜のもの'];return`<table class="ptab"><tr><th></th>${H.map((h,k)=>`<th>${h}</th>`).join('')}</tr>${PR.map(r=>`<tr class="${r===p?'on':''}"><td class="c">${r.ja}</td>${r.f.map((w,k)=>`<td class="${r===p&&k===c?'on':''}">${w}</td>`).join('')}</tr>`).join('')}</table>`}
function eWh(w){return vChips(WH.map(x=>[`${x[0]}<small>${x[3].replace('をたずねる','')}</small>`,x===w?'r a-pop':'k']),'lab')+eJ(`${w[0]} → 答え「${w[2]}」`)}
