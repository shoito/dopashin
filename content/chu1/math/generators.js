const NZ=(a,b)=>{let n;do{n=R(a,b)}while(n===0);return n};
const big=(a,b)=>{let n;do{n=NZ(a,b)}while(Math.abs(n)<2);return n};
const S=n=>n<0?'−'+(-n):''+n;
const P=n=>n<0?'('+S(n)+')':''+n;
const sup=(b,e)=>b+'<sup>'+e+'</sup>';
const fr=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
function poly(t){let s='';for(const [c,v] of t){if(!c)continue;const a=Math.abs(c),body=v?(a===1?v:a+v):''+a;s+=s?(c<0?' − ':' + ')+body:(c<0?'−':'')+body}return s||'0'}
const lin=(a,b)=>poly([[a,'x'],[b,'']]);
const yL=a=>'y = '+poly([[a,'x']]);
const yI=k=>'y = '+(k<0?'−':'')+fr(Math.abs(k),'x');
const pt=(x,y)=>`(${S(x)}, ${S(y)})`;
const xs=n=>'x = '+S(n);

def('pn-add','たし算・ひき算',()=>{const a=NZ(-12,12),b=NZ(-12,12),pl=Math.random()<.5,ans=pl?a+b:a-b;
 const st=pl?(b<0?' − '+(-b):' + '+b):(b<0?' + '+(-b):' − '+b);
 return V(Q(L('計算しよう',`${S(a)} ${pl?'+':'−'} ${P(b)}`),S(ans),[[S(pl?a-b:a+b),'符号の罠'],[S(-ans),'符号の罠'],S(-a+(pl?b:-b))],
 `${S(a)} ${pl?'+':'−'} ${P(b)} = ${S(a)}${st} = <b>${S(ans)}</b>${pl?'':'<br>ひく数は符号を逆にしてたす！'}`,()=>S(ans+NZ(-4,4))),{e:mAdd(a,b,pl)})});
def('pn-mul','かけ算・わり算',()=>{if(Math.random()<.5){const a=big(-6,6),b=big(-6,6),c=big(-5,5),ans=a*b*c,ng=[a,b,c].filter(v=>v<0).length;
 return V(Q(L('計算しよう',`${P(a)} × ${P(b)} × ${P(c)}`),S(ans),[[S(-ans),'符号の罠'],[S(a+b+c),'かけ算とたし算の混同'],S(-(a+b+c))],
 `マイナスが${ng}個 → ${ng%2?'奇数なので −':'偶数なので ＋'}<br>${Math.abs(a)}×${Math.abs(b)}×${Math.abs(c)} = ${Math.abs(ans)} → <b>${S(ans)}</b>`,()=>S(ans+NZ(-6,6))),{e:mMul([a,b,c],ans)})}
 const q=big(-6,6),k=big(-6,6),r=big(-5,5),p=q*k,ans=k*r;
 return V(Q(L('計算しよう',`${P(p)} ÷ ${P(q)} × ${P(r)}`),S(ans),[[S(-ans),'符号の罠'],p%(q*r)===0?[S(p/(q*r)),'計算順序の罠']:null,S(k+r)],
 `前から順番に！<br>${P(p)} ÷ ${P(q)} = ${S(k)}<br>${P(k)} × ${P(r)} = <b>${S(ans)}</b>`,()=>S(ans+NZ(-6,6))),{e:mFlow([[[[`${P(p)} ÷ ${P(q)}`,'hl'],` × ${P(r)}`],'かけ算とわり算だけの式は、<b>前から順番に</b>'],[[[S(k),'new'],` × ${P(r)}`],`${P(p)} ÷ ${P(q)} = ${S(k)}`],[[[S(ans),'big']],`${P(k)} × ${P(r)} = <b>${S(ans)}</b>`]])})});
def('pn-pow','累乗（2乗・3乗）',()=>{const n=R(2,5),t=R(0,3);let q,ans,c,e;
 if(t===0){q='−'+sup(n,2);ans=-n*n;c=[[S(n*n),'累乗の罠'],[S(-2*n),'累乗の罠'],S(2*n)];e=`−${n}² は「${n}²にマイナスがつく」だけ<br>−(${n}×${n}) = <b>${S(ans)}</b>`}
 else if(t===1){q=sup('(−'+n+')',2);ans=n*n;c=[[S(-n*n),'累乗の罠'],[S(-2*n),'累乗の罠'],S(2*n)];e=`かっこごと2回かける<br>(−${n})×(−${n}) = <b>${ans}</b>`}
 else if(t===2){q=sup('(−'+n+')',3);ans=-(n**3);c=[[S(n**3),'符号の罠'],[S(-3*n),'累乗の罠'],S(-n*n)];e=`マイナスが3個 → −<br>${n}×${n}×${n} = ${n**3} → <b>${S(ans)}</b>`}
 else{const m=R(2,4);q=`−${sup(n,2)} + ${sup('(−'+m+')',2)}`;ans=-n*n+m*m;c=[[S(n*n+m*m),'累乗の罠'],[S(-n*n-m*m),'累乗の罠'],S(n*n-m*m)];e=`−${n}² = ${S(-n*n)}、(−${m})² = ${m*m}<br>${S(-n*n)} + ${m*m} = <b>${S(ans)}</b>`}
 return Q(L('計算しよう',q),S(ans),c,e,()=>S(ans+NZ(-5,5)))});
def('pn-ord','計算の順序',()=>{if(Math.random()<.5){const a=R(2,20),b=R(2,6),c=R(-6,-1),ans=a-b*c;
 return V(Q(L('計算しよう',`${a} − ${b} × ${P(c)}`),S(ans),[[S((a-b)*c),'計算順序の罠'],[S(a+b*c),'符号の罠'],S(-ans)],`かけ算が先！ ${b} × ${P(c)} = ${S(b*c)}<br>${a} − ${P(b*c)} = ${a} + ${-b*c} = <b>${S(ans)}</b>`,()=>S(ans+NZ(-5,5))),{e:mFlow([[[`${a} − `,[`${b} × ${P(c)}`,'hl']],'かけ算はひき算より先にする'],[[`${a} − `,[P(b*c),'new']],`${b} × ${P(c)} = ${S(b*c)}`],[[`${a} ＋ `,[String(-b*c),'new']],'マイナスをひく ＝ プラスをたす'],[[[S(ans),'big']],`→ <b>${S(ans)}</b>`]])})}
 const b=R(2,5),k=R(-6,-1),p=b*k,a=NZ(-10,10),ans=a-k;
 return V(Q(L('計算しよう',`${S(a)} − ${P(p)} ÷ ${b}`),S(ans),[[S(a+k),'符号の罠'],(a-p)%b===0?[S((a-p)/b),'計算順序の罠']:null,S(-ans)],`わり算が先！ ${P(p)} ÷ ${b} = ${S(k)}<br>${S(a)} − ${P(k)} = <b>${S(ans)}</b>`,()=>S(ans+NZ(-5,5))),{e:mFlow([[[`${S(a)} − `,[`${P(p)} ÷ ${b}`,'hl']],'わり算はひき算より先'],[[`${S(a)} − `,[P(k),'new']],`${P(p)} ÷ ${b} = ${S(k)}`],[[[S(ans),'big']],`${S(a)} − ${P(k)} = <b>${S(ans)}</b>`]])})});

def('ex-sim','同類項をまとめる',()=>{let a,c;do{a=NZ(-9,9);c=NZ(-9,9)}while(a+c===0);const b=NZ(-9,9),d=NZ(-9,9),ans=lin(a+c,b+d);
 return V(Q(L('式を簡単にしよう',poly([[a,'x'],[b,''],[c,'x'],[d,'']])),ans,[[lin(a-c,b+d),'符号の罠'],[lin(a+c,b-d),'符号の罠'],lin(-(a+c),b+d),[poly([[a+b+c+d,'x']]),'同類項の罠']],
 `x の項どうし：${poly([[a,'x'],[c,'x']])} = ${poly([[a+c,'x']])}<br>数どうし：${poly([[b,''],[d,'']])} = ${S(b+d)}<br>→ <b>${ans}</b>`),{e:mTiles(a,b,c,d)})});
def('ex-dist','かっこを外す',()=>{if(Math.random()<.6){const k=big(-6,6),p=NZ(-5,5),r=NZ(-9,9),ans=lin(k*p,k*r);
 return V(Q(L('かっこを外して簡単にしよう',`${k<0?'−':''}${Math.abs(k)}(${lin(p,r)})`),ans,[[lin(k*p,r),'分配し忘れ'],[lin(k*p,-k*r),'符号の罠'],[lin(-k*p,k*r),'符号の罠']],
 `${P(k)} を<b>両方</b>にかける<br>${P(k)}×${poly([[p,'x']])} = ${poly([[k*p,'x']])}、${P(k)}×${P(r)} = ${S(k*r)}<br>→ <b>${ans}</b>`),{e:mDist(k,p,r)})}
 const a=NZ(-8,8),b=NZ(-9,9),c=NZ(-8,8),d=NZ(-9,9),ans=lin(a-c,b-d);
 return V(Q(L('簡単にしよう',`(${lin(a,b)}) − (${lin(c,d)})`),ans,[[lin(a-c,b+d),'かっこの符号の罠'],[lin(a+c,b+d),'かっこの符号の罠'],lin(a+c,b-d)],
 `−( ) を外すと中の符号が<b>全部</b>ひっくり返る<br>${poly([[a,'x'],[b,''],[-c,'x'],[-d,'']])} = <b>${ans}</b>`),{e:mFlow([[[`(${lin(a,b)}) `,['− (','hl'],`${lin(c,d)})`],'かっこの前がマイナス'],[[poly([[a,'x'],[b,'']]),[' '+poly([[-c,'x'],[-d,'']]).replace(/^(?!−)/,'＋ '),'new']],'かっこを外すと、中の符号が<b>全部</b>逆になる'],[[[ans,'big']],'同じ文字どうし・数どうしをまとめる']])})});
def('ex-sub','式に代入する',()=>{const v=R(-5,-1),t=R(0,3);let e,ans,c,x;
 if(t===0){const a=R(2,6),b=R(1,9);e=`${a}x − ${b}`;ans=a*v-b;c=[[S(-a*v-b),'代入の符号の罠'],S(a*v+b),S(-ans)];x=`${a}×${P(v)} − ${b} = ${S(a*v)} − ${b} = <b>${S(ans)}</b>`}
 else if(t===1){e='x²';ans=v*v;c=[[S(-v*v),'累乗の罠'],[S(2*v),'累乗の罠'],S(-2*v)];x=`${P(v)}² = ${P(v)}×${P(v)} = <b>${ans}</b>`}
 else if(t===2){e='−x²';ans=-v*v;c=[[S(v*v),'累乗の罠'],S(2*v),S(-2*v)];x=`まず x² = ${P(v)}² = ${v*v}<br>そこにマイナス → <b>${S(ans)}</b>`}
 else{const b=R(2,6);e=`x² + ${b}x`;ans=v*v+b*v;c=[S(-v*v+b*v),S(v*v-b*v),S(-ans)];x=`${P(v)}² + ${b}×${P(v)} = ${v*v} + ${P(b*v)} = <b>${S(ans)}</b>`}
 return V(Q(L(`x = ${S(v)} のときの値は？`,e),S(ans),c,'負の数はかっこをつけて代入！<br>'+x,()=>S(ans+NZ(-5,5))),{e:mFlow([[e.replace(/x/g,'<span class="x-hl">x</span>'),'x のところに数を入れる'],[e.replace(/x/g,`<span class="x-new">(${S(v)})</span>`),'負の数は<b>かっこをつけて</b>入れる'],[[[S(ans),'big']],'計算する → <b>'+S(ans)+'</b>']])})});
def('ex-word','数量を文字式で',()=>{const t=R(0,4);
 if(t===0){const n=R(2,5),m=pick([500,1000,2000]);return Q(L(`1個 a 円のりんごを ${n} 個買って、${m} 円出したときのおつりは？`),`${m} − ${n}a（円）`,[`${n}a − ${m}（円）`,`(${m} − ${n})a（円）`,`${m} − a + ${n}（円）`],`代金は a×${n} = ${n}a 円<br>おつり = 出したお金 − 代金 → <b>${m} − ${n}a（円）</b>`)}
 if(t===1){const v=R(3,6);return Q(L(`x km の道のりを、時速 ${v} km で歩いたときにかかる時間は？`),fr('x',v)+'（時間）',[`${v}x（時間）`,fr(v,'x')+'（時間）',`x − ${v}（時間）`],`時間 = 道のり ÷ 速さ<br>x ÷ ${v} = <b>${fr('x',v)}（時間）</b>`)}
 if(t===2){const w=R(1,4);return Q(L(`a 円の品物の ${w} 割引きの値段は？`),`0.${10-w}a（円）`,[`0.${w}a（円）`,`a − 0.${w}（円）`,`a − ${w}（円）`],`${w}割引き → 元の値段の (10 − ${w}) 割 = 0.${10-w}<br>→ <b>0.${10-w}a（円）</b>`)}
 if(t===3){return Math.random()<.5?Q(L('1辺 a cm の正方形の、まわりの長さは？'),'4a（cm）',[sup('a',2)+'（cm）',sup('a',4)+'（cm）','2a（cm）'],'辺が4本 → a×4 = <b>4a（cm）</b>'):Q(L('1辺 a cm の正方形の面積は？'),sup('a',2)+'（cm²）',['2a（cm²）','4a（cm²）','a + a（cm²）'],'たて×よこ = a×a = <b>a²（cm²）</b>')}
 const k=R(3,7),r=R(1,k-1);return Q(L(`x 人に 1人 ${k} 個ずつ配ると ${r} 個余った。全部の個数は？`),`${k}x + ${r}（個）`,[`${k}x − ${r}（個）`,`${k}(x + ${r})（個）`,fr('x',k)+` + ${r}（個）`],`配った分 ${k}×x = ${k}x 個<br>それに余りをたす → <b>${k}x + ${r}（個）</b>`)});

def('eq-basic','方程式の基本',()=>{const x=NZ(-9,9),a=big(-9,9),b=NZ(-15,15),c=a*x+b;
 return V(Q(L('方程式をとこう',`${lin(a,b)} = ${S(c)}`),xs(x),[(c+b)%a===0?[xs((c+b)/a),'移項の罠']:null,[xs(-x),'符号の罠'],[xs(c-b),'わり忘れ']],
 `${S(b)} を右へ移項（符号チェンジ！）<br>${poly([[a,'x']])} = ${S(c)}${b<0?' + '+(-b):' − '+b} = ${S(c-b)}<br>両辺を ${P(a)} でわる → <b>x = ${S(x)}</b>`,()=>xs(x+NZ(-4,4))),{e:mBal([[lin(a,b),S(c),'左右がつり合っている（＝ が成り立つ）'],[lin(a,b)+(b<0?' ＋ '+(-b):' − '+b),S(c)+(b<0?' ＋ '+(-b):' − '+b),`両方から同じように ${b<0?'＋'+(-b):b} を${b<0?'たす':'とる'}（これが移項）`],[poly([[a,'x']]),S(c-b),'まだつり合っている'],['x',S(x),`両方を ${P(a)} でわる → <b>x = ${S(x)}</b>`]])})});
def('eq-both','両辺にxがある方程式',()=>{const x=NZ(-8,8);let a,c;do{a=NZ(-9,9);c=NZ(-9,9)}while(a===c);const b=NZ(-12,12),d=a*x+b-c*x;
 return V(Q(L('方程式をとこう',`${lin(a,b)} = ${lin(c,d)}`),xs(x),[(d+b)%(a-c)===0?[xs((d+b)/(a-c)),'移項の罠']:null,[xs(-x),'符号の罠'],a+c!==0&&(d-b)%(a+c)===0?xs((d-b)/(a+c)):null],
 `x は左へ、数は右へ移項<br>${poly([[a,'x'],[-c,'x']])} = ${poly([[d,''],[-b,'']])}<br>${poly([[a-c,'x']])} = ${S(d-b)} → <b>x = ${S(x)}</b>`,()=>xs(x+NZ(-4,4))),{e:mBal([[lin(a,b),lin(c,d),'左右がつり合っている'],[lin(a-c,b),S(d),`両方から ${poly([[c,'x']])} をとる → x は左だけに`],[poly([[a-c,'x']]),S(d-b),`両方から ${S(b)} をとる → 数は右だけに`],['x',S(x),`両方を ${P(a-c)} でわる → <b>x = ${S(x)}</b>`]])})});
def('eq-paren','かっこ・分数の方程式',()=>{if(Math.random()<.55){const x=NZ(-8,8),k=R(2,6)*pick([1,-1]),p=NZ(-6,6),c=k*(x+p);
 return V(Q(L('方程式をとこう',`${k<0?'−':''}${Math.abs(k)}(${lin(1,p)}) = ${S(c)}`),xs(x),[[xs(c/k+p),'移項の罠'],(c-p)%k===0?[xs((c-p)/k),'かっこの罠']:null,[xs(-x),'符号の罠']],
 `両辺を ${P(k)} でわる → ${lin(1,p)} = ${S(c/k)}<br>x = ${S(c/k)}${p<0?' + '+(-p):' − '+p} = <b>${S(x)}</b>`,()=>xs(x+NZ(-4,4))),{e:mFlow([[`${k<0?'−':''}${Math.abs(k)}(${lin(1,p)}) = ${S(c)}`,'かっこの前の数に注目'],[[[`${lin(1,p)} = ${S(c/k)}`,'new']],`両辺を ${P(k)} でわる`],[[[`x = ${S(x)}`,'big']],`${S(p)} を移項 → x = ${S(c/k)} ${p<0?'＋ '+(-p):'− '+p}`]])})}
 const a=R(2,5),x=a*NZ(-6,6),b=NZ(-9,9),c=x/a+b;
 return V(Q(L('方程式をとこう',`${fr('x',a)} ${b<0?'−':'+'} ${Math.abs(b)} = ${S(c)}`),xs(x),[[xs(c-b),'分母のはらい忘れ'],[xs((c+b)*a),'移項の罠'],[xs(-x),'符号の罠']],
 `両辺に ${a} をかけて分母をはらう<br>x ${b<0?'−':'+'} ${Math.abs(a*b)} = ${S(a*c)} → <b>x = ${S(x)}</b>`,()=>xs(x+NZ(-6,6))),{e:mFlow([[`${fr('x',a)} ${b<0?'−':'+'} ${Math.abs(b)} = ${S(c)}`,'分数があると計算しにくい'],[[[`${a} × `,'hl'],`(${fr('x',a)} ${b<0?'−':'+'} ${Math.abs(b)}) = `,[`${a} × `,'hl'],P(c)],'両辺に分母の数をかける'],[[[`x ${b<0?'−':'+'} ${Math.abs(a*b)} = ${S(a*c)}`,'new']],'分母がはらえた'],[[[`x = ${S(x)}`,'big']],'あとは移項するだけ']])})});
def('eq-ratio','比例式',()=>{const c=R(2,9),t=R(1,6),b=c*t,a=R(2,9),x=a*t;
 return V(Q(L('x の値を求めよう',`x : ${a} = ${b} : ${c}`),xs(x),[(b*c)%a===0?[xs(b*c/a),'比の罠']:null,xs(a+b-c),xs(x+a)],
 `外側どうし・内側どうしをかけて等しい<br>x × ${c} = ${a} × ${b} → ${c}x = ${a*b} → <b>x = ${x}</b>`,()=>xs(x+NZ(-5,5))),{e:mFlow([[[['x','hl'],` : ${a} = ${b} : `,[String(c),'hl']],'外側の2つ（黄色）'],[['x : ',[String(a),'new'],' = ',[String(b),'new'],` : ${c}`],'内側の2つ（緑）'],[[`x × ${c} = ${a} × ${b}`],'外側どうしの積 ＝ 内側どうしの積'],[[[`x = ${x}`,'big']],`${c}x = ${a*b} → 両辺を ${c} でわる`]])})});
def('eq-word','方程式の文章題',()=>{const t=R(0,3),u=(n,s)=>n+' '+s;
 if(t===0){const x=R(2,15),a=R(2,6),b=R(1,20),c=a*x-b;return V(Q(L(`ある数の ${a} 倍から ${b} をひくと ${c} になる。ある数は？`),''+x,[(c-b)%a===0?''+(c-b)/a:null,''+(x+1),''+(c+b)],`ある数を x とすると ${a}x − ${b} = ${c}<br>${a}x = ${c+b} → <b>x = ${x}</b>`,()=>''+(x+NZ(-4,4))),{e:mFlow([[['ある数を ',['x','hl'],' とする'],'わからないものを x にする'],[[`${a}x − ${b} = ${c}`],'文のとおりに式にする'],[[`${a}x = ${c+b}`],`${b} を移項`],[[[`x = ${x}`,'big']],'両辺をわる']])})}
 if(t===1){const n=R(3,12),a=pick([60,80,90,120]),b=pick([150,180,200]),c=a*n+b;return V(Q(L(`1本 ${a} 円の鉛筆を何本かと、${b} 円のノートを1冊買うと、代金は ${c} 円。鉛筆は何本？`),u(n,'本'),[(c+b)%a===0?u((c+b)/a,'本'):null,u(n+1,'本'),u(n-1,'本')],`鉛筆を x 本とすると ${a}x + ${b} = ${c}<br>${a}x = ${c-b} → <b>x = ${n}（本）</b>`,()=>u(n+NZ(-3,3),'本')),{e:mFlow([[['鉛筆を ',['x 本','hl']],'わからないものを x にする'],[[`${a}x ＋ ${b} = ${c}`],'鉛筆の代金 ＋ ノート ＝ 合計'],[[`${a}x = ${c-b}`],`${b} を移項`],[[[`x = ${n}`,'big']],'→ <b>'+n+' 本</b>']])})}
 if(t===2){let v,k,tt,m;do{v=pick([60,70,80]);k=pick([20,30,40,60,90,120]);tt=pick([5,6,8,9,10,12,15]);m=v*tt/k}while(m%1||m<2||m>20);
  return V(Q(L(`弟が分速 ${v} m で家を出た。その ${tt} 分後に、兄が分速 ${v+k} m で追いかけた。兄は出発して何分後に追いつく？`),u(m,'分後'),[u(m+tt,'分後'),u(m+1,'分後'),u(m-1,'分後')],`兄が x 分後に追いつくとすると、2人の進んだ道のりが等しい<br>${v+k}x = ${v}(x + ${tt}) → ${k}x = ${v*tt} → <b>x = ${m}（分後）</b>`,()=>u(m+NZ(-3,3),'分後')),{e:mFlow([[['兄が ',['x 分後','hl'],' に追いつく'],'わからないものを x にする'],[[`兄 ${v+k}x m`,' ＝ ',`弟 ${v}(x ＋ ${tt}) m`],'追いついたとき、2人の進んだ道のりは同じ'],[[`${k}x = ${v*tt}`],'かっこを外して移項'],[[[`x = ${m}`,'big']],'→ <b>'+m+' 分後</b>']])})}
 let n,a,c,b,d;do{n=R(10,30);a=R(3,5);c=a+pick([1,2]);b=R(2,12);d=(c-a)*n-b}while(d<1);
 return V(Q(L(`色紙を生徒に配る。1人 ${a} 枚ずつだと ${b} 枚余り、${c} 枚ずつだと ${d} 枚たりない。生徒は何人？`),u(n,'人'),[(d-b)>0&&(d-b)%(c-a)===0?u((d-b)/(c-a),'人'):null,u(n+1,'人'),u(n-1,'人')],`生徒を x 人とすると、色紙の枚数を2通りで表せる<br>${a}x + ${b} = ${c}x − ${d} → <b>x = ${n}（人）</b>`,()=>u(n+NZ(-3,3),'人')),{e:mFlow([[['生徒を ',['x 人','hl'],' とする'],'わからないものを x にする'],[[`${a}x ＋ ${b}`,' ＝ ',`${c}x − ${d}`],'色紙の数を2通りで表すと、どちらも同じ'],[[`${a}x − ${c}x = −${d} − ${b}`],'x を左、数を右へ移項'],[[[`x = ${n}`,'big']],'→ <b>'+n+' 人</b>']])})});

def('pr-a','比例の式と値',()=>{const a=big(-6,6),p=NZ(-5,5);let r;do r=NZ(-6,6);while(r===p);const q=a*p,ans=a*r;
 return V(Q(L(`y は x に比例し、x = ${S(p)} のとき y = ${S(q)}。x = ${S(r)} のときの y は？`),S(ans),[[S(-ans),'符号の罠'],S(q+r-p),(q*p)%r===0?[S(q*p/r),'比例と反比例の混同']:null],
 `y = ax に代入：${S(q)} = a × ${P(p)} → a = ${S(a)}<br>${yL(a)} に x = ${S(r)} → y = ${S(a)}×${P(r)} = <b>${S(ans)}</b>`,()=>S(ans+NZ(-5,5))),{e:mProp(a,p,q,r,ans)})});
def('pr-inv','反比例の式と値',()=>{const a=pick([12,18,24,36])*pick([1,-1]),dv=[1,2,3,4,6].filter(d=>Math.abs(a)%d===0&&d!==Math.abs(a));const p=pick(dv)*pick([1,-1]);let r;do r=pick(dv)*pick([1,-1]);while(r===p);const q=a/p,ans=a/r;
 return V(Q(L(`y は x に反比例し、x = ${S(p)} のとき y = ${S(q)}。x = ${S(r)} のときの y は？`),S(ans),[(q*r)%p===0?[S(q*r/p),'比例と反比例の混同']:null,[S(-ans),'符号の罠'],S(a*r)],
 `反比例は「x × y = 一定」<br>a = ${P(p)}×${P(q)} = ${S(a)}<br>y = ${S(a)} ÷ ${P(r)} = <b>${S(ans)}</b>`,()=>S(ans+NZ(-4,4))),{e:mInv(a,p,q,r,ans)})});
def('pr-quad','座標と象限',()=>{let x,y;do{x=NZ(-6,6);y=NZ(-6,6)}while(Math.abs(x)===Math.abs(y));
 if(Math.random()<.5){const qs=['第1象限','第2象限','第3象限','第4象限'],ans=qs[x>0?(y>0?0:3):(y>0?1:2)];
  return V(Q(L(`点 ${pt(x,y)} はどこにある？`),ans,qs,`x が${x>0?'＋':'−'}、y が${y>0?'＋':'−'} → <b>${ans}</b><br>右上が第1、そこから反時計回りに 2→3→4`),{e:mQuad(x,y,ans)})}
 const ax=pick(['x軸','y軸','原点']),ans=ax==='x軸'?pt(x,-y):ax==='y軸'?pt(-x,y):pt(-x,-y);
 return V(Q(L(`点 ${pt(x,y)} と ${ax}について対称な点は？`),ans,[[pt(x,-y),'対称の罠'],[pt(-x,y),'対称の罠'],[pt(-x,-y),'対称の罠'],pt(y,x)],
 `${ax==='x軸'?'x軸対称 → y の符号だけ逆':ax==='y軸'?'y軸対称 → x の符号だけ逆':'原点対称 → x も y も符号が逆'} → <b>${ans}</b>`),{e:mSym(x,y,ax,ax==='x軸'?x:-x,ax==='y軸'?y:-y)})});
def('pr-graph','グラフが通る点から式',()=>{const a=big(-5,5),p=big(-4,4),q=a*p;
 if(Math.random()<.5)return V(Q(L(`比例のグラフが点 ${pt(p,q)} を通る。式は？`),yL(a),[[yL(-a),'符号の罠'],[yI(p*q),'比例と反比例の混同'],yI(-p*q)],`y = ax に代入：${S(q)} = a × ${P(p)}<br>a = ${S(q)} ÷ ${P(p)} = ${S(a)} → <b>${yL(a)}</b>`),{e:vSteps([{s:vCoord({pts:[[p,q,pt(p,q)]]}),c:`点 ${pt(p,q)} を打つ`},{s:vCoord({pts:[[p,q,pt(p,q)]],line:a,anim:true}),c:`原点とこの点を通る直線。a = ${S(q)} ÷ ${P(p)} = ${S(a)} → <b>${yL(a)}</b>`}])});
 return V(Q(L(`反比例のグラフが点 ${pt(p,q)} を通る。式は？`),yI(p*q),[[yL(a),'比例と反比例の混同'],[yI(-p*q),'符号の罠'],yL(-a)],`反比例は a = x × y<br>a = ${P(p)}×${P(q)} = ${S(p*q)} → <b>${yI(p*q)}</b>`),{e:vSteps([{s:vCoord({pts:[[p,q,pt(p,q)]]}),c:`点 ${pt(p,q)} を打つ`},{s:vCoord({pts:[[p,q,pt(p,q)]],rect:[p,q],anim:true}),c:`長方形の面積 x × y = ${S(p*q)} が比例定数`},{s:vCoord({pts:[[p,q,pt(p,q)]],inv:p*q,anim:true}),c:`→ <b>${yI(p*q)}</b>`}])})});

const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const pf=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return(d===1?(n===1?'':''+n):fr(n,d))+'π'};
def('sector','おうぎ形',()=>{const r=pick([3,4,6,8,9,10,12]),a=pick([30,45,60,90,120,135,150,240,270]),t=R(0,2),fb=u=>()=>pf(R(2,60),pick([1,2,3]))+u;
 if(t===0){const A=pf(2*r*a,360)+' cm';return V(Q(L(`半径 ${r} cm、中心角 ${a}° のおうぎ形の弧の長さは？`),A,[[pf(r*r*a,360)+' cm','弧と面積の混同'],[pf(r*a,360)+' cm','2倍し忘れ'],[pf(2*r,1)+' cm','中心角の割合の忘れ']],`弧の長さ ＝ 2πr × ${fr('中心角',360)}<br>2π × ${r} × ${fr(a,360)} ＝ <b>${A}</b>`,fb(' cm')),{q:vSector(r,a),e:mSector(r,a,'arc',A)})}
 if(t===1){const A=pf(r*r*a,360)+' cm²';return V(Q(L(`半径 ${r} cm、中心角 ${a}° のおうぎ形の面積は？`),A,[[pf(2*r*a,360)+' cm²','弧と面積の混同'],[pf(r*r,1)+' cm²','中心角の割合の忘れ'],pf(r*a,360)+' cm²'],`面積 ＝ πr² × ${fr('中心角',360)}<br>π × ${r}² × ${fr(a,360)} ＝ <b>${A}</b>`,fb(' cm²')),{q:vSector(r,a),e:mSector(r,a,'area',A)})}
 let rr,l;do{rr=R(2,6);l=pick([6,8,9,10,12,15,18])}while(l<=rr||(360*rr)%l);const A=360*rr/l;
 return V(Q(L(`底面の半径 ${rr} cm、母線の長さ ${l} cm の円錐。展開図の側面（おうぎ形）の中心角は？`),A+'°',[(180*rr/l)%1?null:(180*rr/l)+'°',(360-A)+'°',(360*l/rr)%1?null:(360*l/rr)+'°'],`おうぎ形の弧 ＝ 底面の円周 だから<br>中心角 ＝ 360° × ${fr('底面の半径','母線')} ＝ 360 × ${fr(rr,l)} ＝ <b>${A}°</b>`,()=>(A+pick([30,60,-30,90]))+'°'),{q:vSolid('cone',rr+' cm','母線 '+l+' cm'),e:gConeNet(rr,l)})});
def('solid','立体の体積・表面積',()=>{const t=R(0,5),c3=' cm³',c2=' cm²',fb=u=>()=>pf(R(2,120),1)+u;
 if(t===0){const r=R(2,5),h=R(3,10);return V(Q(L(`底面の半径 ${r} cm、高さ ${h} cm の円柱の体積は？`),pf(r*r*h,1)+c3,[pf(r*r*h,3)+c3,pf(2*r*h,1)+c3,pf(4*r*r*h,1)+c3],`円柱 ＝ 底面積 × 高さ<br>π × ${r}² × ${h} ＝ <b>${pf(r*r*h,1)} cm³</b>`,fb(c3)),{q:vSolid('cyl',r+' cm',h+' cm'),e:mFlow([[[['底面積','hl'],' × 高さ'],'柱の体積は 底面積 × 高さ'],[[`π × ${r}² × ${h}`],'底面は半径 '+r+' cm の円'],[[[pf(r*r*h,1)+' cm³','big']],'計算する']])})}
 if(t===1){const r=R(2,6),h=3*R(1,4);return V(Q(L(`底面の半径 ${r} cm、高さ ${h} cm の円錐の体積は？`),pf(r*r*h,3)+c3,[[pf(r*r*h,1)+c3,'1/3の罠'],pf(r*h,1)+c3,pf(2*r*h,3)+c3],`錐体 ＝ ${fr(1,3)} × 底面積 × 高さ（${fr(1,3)} を忘れない！）<br>${fr(1,3)} × π × ${r}² × ${h} ＝ <b>${pf(r*r*h,3)} cm³</b>`,fb(c3)),{q:vSolid('cone',r+' cm',h+' cm'),e:mCone(r,h,pf(r*r*h,3)+' cm³')})}
 if(t===2){const a=R(2,8),h=3*R(1,4),Vol=a*a*h/3;return V(Q(L(`底面が1辺 ${a} cm の正方形、高さ ${h} cm の正四角錐の体積は？`),Vol+c3,[[a*a*h+c3,'1/3の罠'],a*a*h/2+c3,a*h+c3],`${fr(1,3)} × ${a}×${a} × ${h} ＝ <b>${Vol} cm³</b>`,()=>(Vol+pick([3,6,9,12]))+c3),{q:vSolid('pyr',a+' cm',h+' cm'),e:mFlow([[[[fr(1,3),'hl'],' × 底面積 × 高さ'],'錐（とがった立体）は、柱の <b>1/3</b>'],[[`${fr(1,3)} × ${a} × ${a} × ${h}`],'底面は1辺 '+a+' cm の正方形'],[[[Vol+' cm³','big']],'計算する']])})}
 if(t===3){const r=pick([3,6]);return V(Q(L(`半径 ${r} cm の球の体積は？`),pf(4*r**3,3)+c3,[[pf(4*r*r,1)+c3,'体積と表面積の混同'],pf(r**3,1)+c3,pf(2*r**3,3)+c3],`球の体積 ＝ ${fr(4,3)}πr³<br>${fr(4,3)} × π × ${r}³ ＝ <b>${pf(4*r**3,3)} cm³</b>`,fb(c3)),{q:vSolid('sphere',r+' cm'),e:mFlow([[[[fr(4,3)+'πr³','hl']],'球の体積の公式（身の上に心配あるさ）'],[[`${fr(4,3)} × π × ${r}³`],'r = '+r],[[[pf(4*r**3,3)+' cm³','big']],'計算する']])})}
 if(t===4){const r=R(2,6);return V(Q(L(`半径 ${r} cm の球の表面積は？`),pf(4*r*r,1)+c2,[[pf(r*r,1)+c2,'公式の罠'],[pf(4*r**3,3)+c2,'体積と表面積の混同'],pf(2*r*r,1)+c2],`球の表面積 ＝ 4πr²<br>4 × π × ${r}² ＝ <b>${pf(4*r*r,1)} cm²</b>`,fb(c2)),{q:vSolid('sphere',r+' cm'),e:mFlow([[[['4πr²','hl']],'球の表面積の公式（心配ある事情）'],[[`4 × π × ${r}²`],'r = '+r],[[[pf(4*r*r,1)+' cm²','big']],'計算する']])})}
 const r=R(2,5),h=R(3,8),S=2*r*r+2*r*h;return V(Q(L(`底面の半径 ${r} cm、高さ ${h} cm の円柱の表面積は？`),pf(S,1)+c2,[[pf(2*r*h,1)+c2,'底面の足し忘れ'],pf(r*r+2*r*h,1)+c2,pf(2*r*r+r*h,1)+c2],`表面積 ＝ 底面積×2 ＋ 側面積<br>側面は たて ${h} cm、よこ 2π×${r} の長方形<br>${pf(2*r*r,1)} ＋ ${pf(2*r*h,1)} ＝ <b>${pf(S,1)} cm²</b>`,fb(c2)),{q:vSolid('cyl',r+' cm',h+' cm'),e:mFlow([[[['底面積 × 2','hl'],' ＋ ',['側面積','new']],'表面積は、ふた2枚と、まわりの長方形'],[[`π×${r}²×2 = ${pf(2*r*r,1)}`],'底面（円）が2枚'],[[`高さ ${h} × 周 2π×${r} = ${pf(2*r*h,1)}`],'側面を開くと長方形（横は円周）'],[[[pf(S,1)+' cm²','big']],'たす']])})});
def('data','代表値と度数',()=>{const t=R(0,3);
 if(t===3){const N=pick([20,25,50]),f=R(2,Math.floor(N/2)),A=fm(f/N);return V(Q(L(`度数の合計が ${N} 人の度数分布表で、ある階級の度数は ${f} 人。この階級の相対度数は？`),A,[[fm(N/f),'割る順の罠'],fm(f/100),fm((N-f)/N)],`相対度数 ＝ その階級の度数 ÷ 度数の合計<br>${f} ÷ ${N} ＝ <b>${A}</b>`,()=>fm(f/N+pick([.1,.05,-.05,.2]))),{e:mFlow([[[[`${f}`,'hl'],' ÷ ',[`${N}`,'new']],'その階級の度数 ÷ 度数の合計'],[[[A,'big']],'割り算する（全体を 1 としたときの割合）']])})}
 let v;if(t===1){const m=R(2,9),o=sh([1,2,3,4,5,6,7,8,9,10].filter(x=>x!==m)).slice(0,4);v=sh([m,m,m,...o]);const A=m+' 点',srt=[...v].sort((a,b)=>a-b),med=srt[3];
  return V(Q(L(`小テストの点数：${v.join('、')}<br>最頻値（モード）は？`),A,[[med+' 点','中央値と最頻値の混同'],fm(v.reduce((a,b)=>a+b)/7)+' 点',Math.max(...v)+' 点',v[3]+' 点'],`いちばん多く出てくる値 → ${m} が3回<br>→ <b>${A}</b>`,()=>R(1,10)+' 点'),{e:mMode(v,m)})}
 const n=pick([7,8]);v=Array.from({length:n},()=>R(1,10));const s=[...v].sort((a,b)=>a-b);
 if(t===0){const med=n%2?s[3]:(s[3]+s[4])/2,A=fm(med)+' 点';return V(Q(L(`小テストの点数：${v.join('、')}<br>中央値（メジアン）は？`),A,[[fm(n%2?v[3]:(v[3]+v[4])/2)+' 点','並べ忘れ'],fm(v.reduce((a,b)=>a+b)/n)+' 点',fm(n%2?s[4]:s[4])+' 点'],`まず小さい順に並べる：${s.join('、')}<br>${n%2?`真ん中（4番目）の値`:`真ん中の2つ（4番目と5番目）の平均`} → <b>${A}</b>`,()=>fm(med+pick([1,-1,2,.5]))+' 点'),{e:mMedian(v,med)})}
 const rg=s[n-1]-s[0];return V(Q(L(`小テストの点数：${v.join('、')}<br>範囲（レンジ）は？`),rg+' 点',[[s[n-1]+' 点','最大値と範囲の混同'],(s[n-1]+s[0])+' 点',fm(v.reduce((a,b)=>a+b)/n)+' 点'],`範囲 ＝ 最大値 − 最小値<br>${s[n-1]} − ${s[0]} ＝ <b>${rg} 点</b>`,()=>(rg+pick([1,2,-1]))+' 点'),{e:mRange(v)})});

// ===== 図形：図を見て答える =====
const MV=['平行移動','回転移動','対称移動'];
const SKZ={垂直二等分線:'線分 AB から等しい距離の点を集めた直線（A・B から等しい）',角の二等分線:'角の2辺から等しい距離にある点の集まり',接線:'接点を通る半径に垂直な直線'};
deck('heimen','平面図形（移動・作図・円）',[...MV.map(k=>['mv'+k,()=>V(Q(L('図のアをイに移した。どの移動？'),k,[...MV.filter(x=>x!==k).map(x=>[x,'移動の種類の罠']),'拡大'],`${k}：${{平行移動:'同じ向き・同じ距離だけずらす',回転移動:'ある点を中心に回す（180°なら点対称移動）',対称移動:'直線を折り目に折り返す（裏返しになる）'}[k]}`),{q:gMove(k,false),e:gMove(k,true)})]),
 ...Object.keys(SKZ).map(k=>['sk'+k,()=>V(Q(L(`「${SKZ[k].replace(/（.*）/,'')}」を作図するには？`),k,Object.keys(SKZ).filter(x=>x!==k).concat(['平行線']),`${k}：${SKZ[k]}`),{e:gSakuzu(k)})]),
 ['skA',()=>V(Q(L('2点 A・B から等しい距離にある点 P を作図するとき使うのは？'),'線分 AB の垂直二等分線',[['∠A の二等分線','角の二等分線と混同'],'A を通る垂線','B を中心とする円'],'垂直二等分線上の点は、A・B から等しい距離'),{e:gSakuzu('垂直二等分線')})],
 ['skB',()=>V(Q(L('角の2辺から等しい距離にある点を作図するとき使うのは？'),'角の二等分線',[['垂直二等分線','2点からの距離と混同'],'接線','平行線'],'角の二等分線上の点は、2辺から等しい距離'),{e:gSakuzu('角の二等分線')})],
 ...['弦','弧','半径','接線'].map(n=>['cp'+n,()=>V(Q(L('図の赤い部分の名前は？'),n,['弦','弧','半径','接線','直径'].filter(x=>x!==n).slice(0,3),{弦:'円周上の2点を結ぶ線分',弧:'円周の一部',半径:'中心から円周までの線分',接線:'円と1点だけで接する直線（接点を通る半径に垂直）'}[n]),{q:gCircleParts(n),e:gCircleParts(n)})])]);
const CEP=['AB','BC','AE','CG','EF','DH','FG','HE','AD','GH'];
deck('kukan','空間図形（立方体・投影図・回転体）',[...['AB','AE','BC','FG'].flatMap(e=>[['sk'+e,()=>{const sk=CE.filter(x=>cubeRel(e,x)==='skew'),no=CE.filter(x=>x!==e&&cubeRel(e,x)!=='skew'),ans=pick(sk);return V(Q(L(`立方体で、辺 ${e} とねじれの位置にある辺は？`),'辺'+ans,sh(no).slice(0,3).map(x=>['辺'+x,cubeRel(e,x)==='para'?'平行と混同':'交わる辺と混同']),`ねじれの位置：平行でなく、交わらない（同じ平面上にない）<br>辺 ${e} とねじれの位置 → <b>${sk.join('・')}</b>`),{q:gCube({[e]:GH}),e:gCube(Object.fromEntries([[e,GH],...sk.map(x=>[x,GB])]))})}],
 ['pa'+e,()=>{const pa=CE.filter(x=>cubeRel(e,x)==='para'),ans=pick(pa),no=CE.filter(x=>x!==e&&cubeRel(e,x)!=='para');return V(Q(L(`立方体で、辺 ${e} と平行な辺は？`),'辺'+ans,sh(no).slice(0,3).map(x=>['辺'+x,cubeRel(e,x)==='skew'?'ねじれの位置と混同':'交わる辺と混同']),`平行な辺 → <b>${pa.join('・')}</b>（同じ向き）`),{q:gCube({[e]:GH}),e:gCube(Object.fromEntries([[e,GH],...pa.map(x=>[x,GB])]))})}]]),
 ['cnt',()=>V(Q(L('立方体で、辺 AB とねじれの位置にある辺は何本？'),'4本',[['2本','見落とし'],'3本','6本'],'辺 CG・DH・EH・FG の4本'),{q:gCube({AB:GH}),e:gCube({AB:GH,CG:GB,DH:GB,HE:GB,FG:GB})})],
 ...Object.keys(VIEWS).map(n=>['vw'+n,()=>V(Q(L('投影図が表している立体は？'),n,sh(Object.keys(VIEWS).filter(x=>x!==n&&!(n==='球'&&x==='円柱'))).slice(0,3).map(x=>[x,VIEWS[x][0]===VIEWS[n][0]?'立面図だけで判断した':null]),`立面図（正面）が${{rect:'長方形',tri:'三角形',circle:'円'}[VIEWS[n][0]]}、平面図（真上）で区別する → <b>${n}</b>`),{q:gViews(n,false),e:gViews(n,true)})]),
 ...['長方形','直角三角形','半円'].map(k=>['rt'+k,()=>{const r={長方形:'円柱',直角三角形:'円錐',半円:'球'}[k];return V(Q(L(`${k}を、図の直線を軸として1回転させてできる立体は？`),r,['円柱','円錐','球','三角錐'].filter(x=>x!==r),`${k} → <b>${r}</b>（回転体）`),{q:gRot(k).match(/<template><div class="sf">([\s\S]*?)<\/div><p/)[1],e:gRot(k)})}]),
 ...['正四面体','正六面体','正八面体','正十二面体','正二十面体'].map((n,i)=>['ph'+n,()=>{const f=['正三角形','正方形','正三角形','正五角形','正三角形'][i];return V(Q(L(`${n}の面の形は？`),f,['正三角形','正方形','正五角形','正六角形'].filter(x=>x!==f),`${n}：面は${f}、面の数 ${[4,6,8,12,20][i]}`),{e:gPoly(n)})}])]);
const gV=(q,a)=>{const s=q+a,h=k=>s.includes(k);
 if(h('垂直二等分線'))return gSakuzu('垂直二等分線');if(h('角の二等分線'))return gSakuzu('角の二等分線');if(h('接線')&&!h('ねじれ'))return gSakuzu('接線');
 for(const k of MV)if(a===k)return gMove(k,true);if(h('点対称移動'))return gMove('回転移動',true);
 if(h('ねじれ'))return gCube({AB:GH,CG:GB,DH:GB,HE:GB,FG:GB});if(h('正多面体')||h('面体'))return gPoly(['正四面体','正六面体','正八面体','正十二面体','正二十面体'].find(n=>s.includes(n))||'');
 if(h('立面図')||h('平面図'))return gViews(h('円錐')?'円錐':'円柱',true);if(h('1回転'))return gRot(h('直角三角形')?'直角三角形':h('半円')?'半円':'長方形');
 if(h('展開図'))return gConeNet(3,8);if(h('弦')||h('弧'))return gCircleParts(h('弦')?'弦':'弧');if(h('三角錐'))return vSolid('pyr','','')};
BVIZ.gterm=gV;

// ===== 絶対値と数の大小 =====
def('pn-abs','絶対値と数の大小',()=>{const t=R(0,3);
 if(t===0){const a=R(2,9)*pick([-1,1]);return V(Q(L(`${S(a)} の絶対値は？`),String(Math.abs(a)),[[S(-Math.abs(a)),'符号をつけたまま'],'0',String(Math.abs(a)+1)],`絶対値 ＝ 数直線上で <b>0 からの距離</b>（符号をとった数）<br>${S(a)} → <b>${Math.abs(a)}</b>`),{e:mNL([[a,S(a),1]],{dist:1,cap:'0からの距離'})})}
 if(t===1){const n=R(2,5),c=2*n+1;return V(Q(L(`絶対値が ${n} 以下の整数は何個？`),c+'個',[[n+'個','負の数を数え忘れ'],[2*n+'個','0の数え忘れ'],(n+1)+'個'],`−${n} から ${n} まで：負が ${n} 個、0、正が ${n} 個 → <b>${c} 個</b>`),{e:mNL([...Array(2*n+1)].map((_,i)=>[i-n,'',1]),{abs:n,cap:`絶対値 ${n} 以下`})})}
 if(t===2){let a=-R(1,9),b=-R(1,9);if(a===b)b=a-1;const big=Math.max(a,b);return V(Q(L(`大きいほうはどちら？　${S(a)} と ${S(b)}`),S(big),[[S(Math.min(a,b)),'負の数の大小の罠'],'同じ',S(-big)],`負の数は <b>絶対値が小さいほど大きい</b>（数直線で右にあるほうが大きい）→ <b>${S(big)}</b>`),{e:mNL([[a,S(a),a===big],[b,S(b),b===big]],{cap:'右にあるほど大きい'})})}
 const v=sh([R(-9,-1),R(-9,-1),0,R(1,9),R(-5,5)].filter((x,i,a)=>a.indexOf(x)===i)).slice(0,4),mn=Math.min(...v);return V(Q(L(`いちばん小さい数は？　${v.map(S).join('、')}`),S(mn),v.filter(x=>x!==mn).map(x=>[S(x),x<0?'負の数の大小の罠':null]),`数直線でいちばん左 → <b>${S(mn)}</b>`,()=>S(R(-9,9))),{e:mNL(v.map(x=>[x,S(x),x===mn]),{cap:'左にあるほど小さい'})})});
// ===== 素因数分解 =====
const PF=(n)=>{const c={};let m=n;for(const p of[2,3,5,7,11,13])while(m%p===0){c[p]=(c[p]||0)+1;m/=p}return c};
const PFs=c=>Object.entries(c).map(([p,e])=>e>1?sup(p,e):p).join(' × ');
def('soin','素因数分解',()=>{const t=R(0,2);
 if(t<2){let n;do{n=pick([2,2,2,3,3,5,7])*pick([2,3,4,5,6,9])*pick([2,3,5,7,1,2])}while(n<12||n>400||Object.keys(PF(n)).length<2);const c=PF(n),ans=PFs(c);
  const w1=Object.keys(c).length?PFs(Object.fromEntries(Object.entries(c).map(([p,e],i)=>[p,i===0?e+1:e]))):'',ps=Object.keys(c),comp=ps[0]==='2'&&c[2]>=2?['4 × '+PFs({...c,2:c[2]-2})].map(x=>x.replace(/ × $/,'')):[];
  return V(Q(L(`${n} を素因数分解すると？`),ans,[[w1,'指数の罠'],comp[0]?[comp[0],'素数でない数が残っている']:PFs({...c,[ps[0]]:Math.max(1,c[ps[0]]-1)}),PFs(Object.fromEntries(ps.map(p=>[p,1])))].filter(x=>(Array.isArray(x)?x[0]:x)!==ans),`素数だけの積で表す。同じ素数は累乗で<br>${n} ＝ <b>${ans}</b>`,()=>PFs({...c,[pick(ps)]:R(1,4)})),{e:mLadder(n)})}
 const k=pick([2,3,5,6,7]),m=pick([2,3,4,5,6]),n=k*m*m;const c=PF(n),odd=Object.entries(c).filter(([p,e])=>e%2).map(([p])=>+p),ans=odd.reduce((a,b)=>a*b,1);if(ans===1)return SK.soin.g();
 return V(Q(L(`${n} にできるだけ小さい自然数をかけて、ある数の2乗にしたい。かける数は？`),String(ans),[[String(n),'自分自身をかけた'],String(ans*2),String(Math.max(2,ans/ (odd[0]||1))===ans?ans+1:ans/(odd[0]||1))],`${n} ＝ ${PFs(c)}<br>指数が奇数の素数（${odd.join('・')}）をもう1つずつかける → <b>${ans}</b>（${n*ans} ＝ ${Math.sqrt(n*ans)}²）`),{e:mLadder(n)})});
// ===== 等式・不等式で表す =====
def('futo','等式・不等式で表す',()=>{const t=R(0,3);
 if(t===0){const n=R(3,8),M=pick([500,1000,2000]);return Q(L(`1本 a 円の鉛筆を ${n} 本買い、${M} 円札で払うとおつりがあった。この関係を表す式は？`),`${n}a ＜ ${M}`,[[`${n}a ≦ ${M}`,'「おつりがある」は等号なし'],`${n}a ＞ ${M}`,`${n}a ＝ ${M}`],`おつりがある ＝ 代金が ${M} 円より<b>少ない</b>（ちょうどではない）→ ＜`)}
 if(t===1){const k=R(3,6),r=R(2,8);return Q(L(`x 人に ${k} 個ずつ配ると ${r} 個余る。全部で y 個ある。この関係を表す式は？`),`y ＝ ${k}x ＋ ${r}`,[[`y ＝ ${k}x − ${r}`,'余りの向きの罠'],`y ＝ ${k}(x ＋ ${r})`,`x ＝ ${k}y ＋ ${r}`],`配った数 ${k}x ＋ 余り ${r} ＝ 全部 → <b>y ＝ ${k}x ＋ ${r}</b>`)}
 if(t===2){const a=R(40,80);return Q(L(`ある数 x の3倍は、${a} 以上である。これを式で表すと？`),`3x ≧ ${a}`,[[`3x ＞ ${a}`,'「以上」はその数をふくむ'],`3x ≦ ${a}`,`x ＋ 3 ≧ ${a}`],`以上 → ≧（その数をふくむ）、より大きい → ＞`)}
 const k=R(2,4),q=R(2,6)*10,p=R(3,6)*100;return Q(L(`1個 x g の箱 ${k} 個と ${q} g の袋。重さの合計は ${p} g 未満だった。式は？`),`${k}x ＋ ${q} ＜ ${p}`,[[`${k}x ＋ ${q} ≦ ${p}`,'「未満」はその数をふくまない'],`${k}x ＋ ${q} ＞ ${p}`,`${k}(x ＋ ${q}) ＜ ${p}`],`未満 → ＜（その数をふくまない）、以下 → ≦`)});
// ===== 累積度数・ヒストグラム =====
def('ruiseki','ヒストグラムと累積度数',()=>{const st=pick([0,10,20,40,140]),w=pick([10,5,10,20]),freq=[R(1,4),R(3,8),R(5,10),R(3,8),R(1,4)],N=freq.reduce((a,b)=>a+b),cls=[...Array(6)].map((_,i)=>st+i*w),unit=st>=140?'（cm）':st>=40?'（kg）':'（点）',t=R(0,3);
 if(t===0){const k=R(1,3),cum=freq.slice(0,k+1).reduce((a,b)=>a+b);return V(Q(L(`ヒストグラムで、${cls[k]} 以上 ${cls[k+1]} 未満の階級までの累積度数は？`),cum+'人',[[freq[k]+'人','その階級だけの度数'],(cum-freq[0])+'人',N+'人'],`累積度数 ＝ 最初の階級からその階級までの度数の合計<br>${freq.slice(0,k+1).join(' ＋ ')} ＝ <b>${cum} 人</b>`,()=>(cum+R(1,6))+'人'),{q:mHist(cls,freq,{unit}),e:mHist(cls,freq,{unit,cum:k,cap:`${freq.slice(0,k+1).join('＋')} ＝ ${cum}`})})}
 if(t===1){const k=freq.indexOf(Math.max(...freq)),cv=cls[k]+w/2;if(freq.filter(f=>f===freq[k]).length>1)return SK.ruiseki.g();return V(Q(L('ヒストグラムから、最頻値（いちばん度数が多い階級の階級値）を答えよう。'),fm(cv)+unit.replace(/[（）]/g,' ').trim(),[[cls[k]+unit.replace(/[（）]/g,' ').trim(),'階級の端の値'],fm(cls[k+1])+unit.replace(/[（）]/g,' ').trim(),fm(cv+w)+unit.replace(/[（）]/g,' ').trim()],`度数がいちばん多い階級は ${cls[k]} 以上 ${cls[k+1]} 未満<br>階級値 ＝ 真ん中の値 → <b>${fm(cv)}</b>`,()=>fm(cv+R(2,4)*w)+unit.replace(/[（）]/g,' ').trim()),{q:mHist(cls,freq,{unit}),e:mHist(cls,freq,{unit,hl:k,cap:`階級値 ＝ (${cls[k]}＋${cls[k+1]})÷2 ＝ ${fm(cv)}`})})}
 if(t===2){const k=R(0,4),rf=fm(freq[k]/N);if(String(rf).length>5)return SK.ruiseki.g();return V(Q(L(`全体 ${N} 人。${cls[k]} 以上 ${cls[k+1]} 未満の階級の相対度数は？（小数第2位まで）`),rf,[[fm(N/freq[k]),'わる順の罠'],fm(freq[k]/100),fm((N-freq[k])/N)],`相対度数 ＝ 度数 ÷ 全体 ＝ ${freq[k]} ÷ ${N} ＝ <b>${rf}</b>`,()=>fm(+rf+R(1,9)/100)),{q:mHist(cls,freq,{unit}),e:mHist(cls,freq,{unit,hl:k,cap:`${freq[k]} ÷ ${N}`})})}
 let acc=0,mk=0;const half=(N+1)/2;for(let i=0;i<5;i++){acc+=freq[i];if(acc>=half){mk=i;break}}return V(Q(L(`全体 ${N} 人。中央値が入っている階級は？`),`${cls[mk]} 以上 ${cls[mk+1]} 未満`,[0,1,2,3,4].filter(i=>i!==mk).slice(0,3).map(i=>[`${cls[i]} 以上 ${cls[i+1]} 未満`,i===freq.indexOf(Math.max(...freq))?'最頻値と混同':null]),`${N} 人の真ん中は ${N%2?`${(N+1)/2} 番目`:`${N/2}・${N/2+1} 番目`}。小さいほうから累積度数で数えると ${cls[mk]} 以上 ${cls[mk+1]} 未満`),{q:mHist(cls,freq,{unit}),e:mHist(cls,freq,{unit,cum:mk,cap:`累積で ${(N+1)/2|0} 番目に届く階級`})})});

{const g0=SK.futo.g;SK.futo.g=()=>{const q=g0();const a=plain(q.ansH),k=a.includes('≧')?'以上':a.includes('≦')?'以下':a.includes('＞')?'より大きい':a.includes('＜')?'未満':'';q.evz=vSteps([{s:vChips([['以上<small>≧</small>','g'],['以下<small>≦</small>','g'],['より大きい<small>＞</small>','m'],['未満<small>＜</small>','m'],['等しい<small>＝</small>','x']].map(x=>x[0].startsWith(k||'等しい')?[x[0],x[1]+' a-pop hot']:[x[0],'k']),'lab'),c:'ことばを記号に。緑はその数をふくむ、赤はふくまない'},{s:vX([[a,'big']]),c:'式で表す'}]);return q}}
// ===== 比例と反比例の利用（4章） =====
def('pr-use','比例と反比例の利用',()=>{const t=R(0,3);
 if(t===0){const a=pick([20,24,30,36]),b=pick([12,15,18].filter(v=>v!==a)),r=R(2,5);const ans=a*r/b;if(ans%1)return SK['pr-use'].g();
  return V(Q(L(`歯数 ${a} の歯車 A が毎分 ${r} 回転し、歯数 ${b} の歯車 B とかみ合っている。B は毎分何回転？`),ans+' 回転',[[(b*r/a).toFixed(1).replace('.0','')+' 回転','比例と反比例の取りちがえ'],(a*r)+' 回転',(ans+r)+' 回転'],`かみ合う歯の数は同じ → (歯数)×(回転数)＝一定（反比例）<br>${a}×${r}＝${b}×y → y＝<b>${ans}</b>`),{e:mFlow([[[`${a} × ${r} ＝ ${b} × y`],'1分間にかみ合う歯の数が等しい'],[[[`y ＝ ${ans}`,'big']],'反比例：x が大きいほど y は小さい']])})}
 if(t===1){const g=pick([2,3,4,5]),w=R(3,9)*g*10,L0=R(2,6)*10;const ans=w/g*1;const len=L0*w/(L0*g);
  return V(Q(L(`同じ針金 ${L0} m の重さが ${L0*g} g。この針金 ${w} g の長さは？`),(w/g)+' m',[[(w*g)+' m','かけ算とわり算の取りちがえ'],(w/g/10)+' m',(w/g+L0)+' m'],`長さと重さは比例。1 m あたり ${g} g → ${w} ÷ ${g} ＝ <b>${w/g} m</b>`),{e:vSteps([{s:vCoord({pts:[[L0/10,L0*g/10],[w/g/10,w/10]],line:g}),c:'比例のグラフ：原点を通る直線（目盛りは 10 m・10 g 単位）'}])})}
 if(t===2){const a=pick([12,18,24]);const p=pick([2,3,4,6]);return V(Q(L(`グラフが点 (${p}, ${a/p}) を通る反比例の式は？`),`y ＝ ${a}/x`,[[`y ＝ ${a/p}x`,'比例の式にしてしまった'],`y ＝ ${p}/x`,`y ＝ ${a/p}/x`],`反比例は xy ＝ a。a ＝ ${p} × ${a/p} ＝ ${a} → <b>y ＝ ${a}/x</b>`),{e:vSteps([{s:vCoord({inv:a,pts:[[p,a/p,`(${p}, ${a/p})`]]}),c:'反比例のグラフは双曲線。原点を通らず、軸にも交わらない'}])})}
 const a=pick([6,8,12]);return V(Q(L(`反比例 y ＝ ${a}/x のグラフについて正しいのは？`),'x 座標・y 座標がともに整数の点を通り、なめらかな2つの曲線になる',['原点を通る直線になる','x 軸と交わる','x が増えると y も必ず増える'],'反比例のグラフは<b>双曲線</b>。a＞0 なら、x＞0 の範囲で x が増えると y は減る'),{e:vSteps([{s:vCoord({inv:a}),c:'2つの曲線（双曲線）。軸に近づくが交わらない'}])})});
// データの活用：用語の図
function c1Stat(kind){const T=(x,y,t,o='')=>vT(x,y,t,`${o} text-anchor="middle" font-size="11" font-weight="800" fill="currentColor"`),HL='var(--c2,#ff3b5c)';let g='';
 if(kind==='dot'){const D=[2,3,3,4,4,4,5,6,8],X=v=>30+(v-1)*32;g+=`<line x1="20" y1="120" x2="300" y2="120" stroke="currentColor"/>`;for(let v=1;v<=9;v++)g+=T(X(v),138,v,'font-size="10"');const cnt={};D.forEach(v=>{cnt[v]=(cnt[v]||0)+1;g+=`<circle cx="${X(v)}" cy="${120-cnt[v]*16}" r="6" fill="${v===4?HL:'#7aa2ff'}"/>`});
  g+=T(X(4),50,'最頻値 4（いちばん多い）',`fill="${HL}"`)+`<path d="M${X(2)} 152 H${X(8)}" stroke="#3fd4b4" stroke-width="3"/>`+T(X(5),168,'範囲 ＝ 8 − 2 ＝ 6','fill="#1f8f73"')+T(160,20,'2,3,3,4,【4】,4,5,6,8 → 中央値は5番目の 4','font-size="10"')+T(160,186,'平均値 ＝ 合計39 ÷ 9 ≒ 4.3','font-size="10"')}
 else if(kind==='hist'){const F=[2,5,8,4,1];F.forEach((f,i)=>{g+=`<rect x="${40+i*48}" y="${130-f*12}" width="48" height="${f*12}" fill="#7aa2ff" fill-opacity=".55" stroke="currentColor"/>`+T(64+i*48,124-f*12,f,'font-size="10"')+T(40+i*48,146,140+i*5,'font-size="9"')});
  g+=T(280,146,'165','font-size="9"')+T(160,164,'身長（cm）　1つの区間＝階級（はば5cm）','font-size="9"')+T(112,24,'↓ 度数（人数）','font-size="9"')+`<circle cx="${40+2*48+24}" cy="134" r="3" fill="${HL}"/>`+T(250,40,'150〜155の階級値は 152.5',`fill="${HL}" font-size="10"`)+T(160,184,'相対度数 ＝ その階級の度数 ÷ 度数の合計（合計は1）','font-size="9"')}
 else{let p='';const pts=[[10,.4],[30,.1],[60,.25],[100,.13],[200,.19],[400,.155],[700,.17],[1000,.165]],X=n=>30+Math.log10(n)/3*260,Y=r=>150-r*300;pts.forEach(([n,r],i)=>p+=(i?'L':'M')+X(n)+' '+Y(r));
  g+=`<line x1="30" y1="150" x2="300" y2="150" stroke="currentColor"/><line x1="30" y1="10" x2="30" y2="150" stroke="currentColor"/><line x1="30" y1="${Y(1/6)}" x2="300" y2="${Y(1/6)}" stroke="${HL}" stroke-dasharray="5 4"/><path d="${p}" fill="none" stroke="#7aa2ff" stroke-width="2.5"/>`+T(250,Y(1/6)-8,'1/6 ≒ 0.17 に近づく',`fill="${HL}" font-size="10"`)+T(165,170,'投げた回数（多くなるほど →）','font-size="9"')+T(160,190,'多数回の実験の相対度数 ＝ 確率','font-size="10"')}
 return vS(320,196,g,kind==='dot'?'代表値と範囲':kind==='hist'?'ヒストグラムと階級':'相対度数と確率')}
BVIZ.dterm=(q,a,e)=>{const s=q+a;const k=/確率|相対度数が近|何千回|何回も/.test(s)?'prob':/階級|度数|ヒストグラム|累積/.test(s)?'hist':'dot';return vSteps([{s:c1Stat(k),c:e||''}])};
