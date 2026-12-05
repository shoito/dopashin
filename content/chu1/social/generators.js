const CITY=[['ロンドン',0],['パリ',15],['カイロ',30],['ペキン',120],['シドニー',150],['ニューヨーク',-75],['ロサンゼルス',-120],['リオデジャネイロ',-45]];
const tf=(d,h)=>`12月${d}日 ${h<12?'午前':'午後'}${h%12}時`;
const roll=(d,h)=>{const t=d*24+h;return tf(Math.floor(t/24),((t%24)+24)%24)};
const ew=l=>l<0?'西経'+(-l):l===0?'経度0':'東経'+l;
def('jisa','時差の計算',()=>{const[c,l]=pick(CITY),diff=(135-l)/15,ad=Math.abs(diff),how=diff>0?`日本より${ad}時間おくれている`:`日本より${ad}時間進んでいる`;
 const ex=`${c}の標準時子午線は${ew(l)}度<br>経度差 ${Math.abs(135-l)}度 ÷ 15 ＝ ${ad}時間<br>${c}は${how}`;
 if(Math.random()<.4)return V(Q(L(`日本（東経135度）と${c}（標準時子午線は${ew(l)}度）の時差は何時間？`),ad+'時間',[[Math.abs(135-Math.abs(l))/15+'時間','東経・西経の罠'],(ad+1)+'時間',Math.abs(135-l)+'時間'],ex+`<br>→ <b>${ad}時間</b>`,()=>(ad+pick([2,3,-1]))+'時間'),{e:vMeridian(c,l)});
 const d=R(6,26),h=R(0,23),ans=roll(d,h-diff);
 return V(Q(L(`日本が ${tf(d,h)} のとき、${c}（標準時子午線は${ew(l)}度）は何日の何時？`),ans,[[roll(d,h+diff),'時差の向きの罠'],roll(d,h-diff+1),roll(d+(h-diff<0?1:-1),h-diff)],ex+`<br>→ <b>${ans}</b>`,()=>roll(d,h-diff+pick([2,-1,-2]))),{e:vMeridian(c,l)})});
