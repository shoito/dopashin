// 返り点：読む順に漢字を並べる
const KAERI=[['読レ書','書を読む'],['登レ山','山に登る'],['見レ花','花を見る'],['春眠不レ覚レ暁','春眠暁を覚えず'],['有レ朋自二遠方一来','朋有り遠方より来たる'],['百聞不レ如二一見一','百聞は一見に如かず'],['己所レ不レ欲勿レ施二於人一','己の欲せざる所は人に施すこと勿かれ'],['登二高山一','高き山に登る'],['不レ知二其人一','其の人を知らず'],['入二虎穴一','虎穴に入る']];
const kParse=t=>{const r=[];for(const c of t){if('レ一二'.includes(c))r[r.length-1][1]=c;else r.push([c,''])}return r};
deck('kaeri','返り点の読む順',KAERI.map(([t,k],i)=>['k'+i,()=>{const ch=kParse(t),ord=kaeriOrder(ch),toks=ord.map(j=>ch[j][0]);let w=sh(toks.map((c,j)=>c));let n=0;while(w.join('')===toks.join('')&&n++<20)w=sh(w);
 return{type:'order',sep:' ',ph:'読む順にタップ',q:`<p class="lead">返り点にしたがって、読む順に漢字を並べよう</p>`,viz:jKaeri(ch).match(/<template><div class="sf">([\s\S]*?)<\/div><p class="scap">/)[1],words:w,toks,ansH:toks.join(' '),exp:`書き下し文：<b>${k}</b>`,evz:jKaeri(ch,k)}}]));
// 読解（オリジナル文章）
deck('dokkai','読解（指示語・接続語・要点）',PSG.flatMap((ps,i)=>ps.qs.map((x,k)=>[`p${i}q${k}`,()=>{const[qq,a,w,e,hl]=x;const cj=Object.values(CONJ).flat().includes(a);const fr=[{s:jPsg(ps,hl),c:`根拠は <b>${hl+1}文目</b>（黄色）`}];if(cj){const k2=Object.keys(CONJ).find(n=>CONJ[n].includes(a));fr.push({s:vChips(Object.entries(CONJ).map(([n,ws])=>[`${n}<small>${ws.join('・')}</small>`,n===k2?'r a-pop':'k']),'lab col'),c:`「${a}」は <b>${k2}</b>`})}return V(Q(`<div class="lead">${qq}</div>${jPsg(ps)}`,a,w.split(','),e),{e:vSteps(fr)})}])));
