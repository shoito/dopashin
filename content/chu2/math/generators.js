// 中2数学の問題
const NZ=(a,b)=>{let n;do{n=R(a,b)}while(n===0);return n};
const sup=(b,e)=>e>1?b+'<sup>'+e+'</sup>':b;
// 多項式：[[係数, '文字'], ...]
function poly(t){let s='';for(const[c,v]of t){if(!c)continue;const a=Math.abs(c),body=v?(a===1?v:a+v):''+a;s+=s?(c<0?' − ':' + ')+body:(c<0?'−':'')+body}return s||'0'}
const p2=(a,b,c=0,v=['x','y'])=>poly([[a,v[0]],[b,v[1]],[c,'']]);
// 単項式：係数と、文字ごとの次数
function mono(c,pw){const vs=Object.keys(pw).filter(k=>pw[k]>0).sort().map(k=>sup(k,pw[k])).join('');if(!vs)return S(c);return(c===-1?'−':c===1?'':S(c))+vs}
const mpw=(a,b)=>{const r={...a};for(const k in b)r[k]=(r[k]||0)+b[k];return r};
const mdiv=(a,b)=>{const r={...a};for(const k in b)r[k]=(r[k]||0)-b[k];return r};
const xy=(x,y)=>`x = ${S(x)}, y = ${S(y)}`;
const yeq=(a,b)=>{const A=typeof a==='string'?a:(a===1?'':a===-1?'−':S(a));return'y = '+(a===0?S(b):A+'x'+(b?(b<0?' − ':' + ')+Math.abs(b):''))};
const deg=n=>n+'°';

// ===== 式の計算 =====
def('poly-as','多項式のたし算・ひき算',()=>{const v=pick([['x','y'],['a','b']]),a=NZ(-7,7),b=NZ(-7,7),c=NZ(-7,7),d=NZ(-7,7),pl=Math.random()<.45;
 const A=p2(a,b,0,v),B=p2(c,d,0,v),ans=pl?p2(a+c,b+d,0,v):p2(a-c,b-d,0,v);if((pl?a+c:a-c)===0||(pl?b+d:b-d)===0)return SK['poly-as'].g();
 const q=`(${A}) ${pl?'+':'−'} (${B})`;
 return V(Q(L('計算しよう',q),ans,pl?[[p2(a-c,b-d,0,v),'符号の罠'],p2(a+c,b-d,0,v),p2(a+c+b+d,0,0,v)]:[[p2(a-c,b+d,0,v),'かっこの符号の罠'],[p2(a+c,b+d,0,v),'かっこの符号の罠'],p2(a+c,b-d,0,v)],
 `${pl?'＋( ) はそのまま外す':'−( ) を外すと中の符号が<b>全部</b>逆になる'}<br>${poly([[a,v[0]],[b,v[1]],[pl?c:-c,v[0]],[pl?d:-d,v[1]]])}<br>同類項をまとめる → <b>${ans}</b>`,()=>p2((pl?a+c:a-c)+NZ(-3,3),pl?b+d:b-d,0,v)),
 {e:mFlow([[[`(${A}) `,[pl?'+ (':'− (','hl'],`${B})`],pl?'かっこの前がプラス':'かっこの前がマイナス'],[[poly([[a,v[0]],[b,v[1]]]),[' '+poly([[pl?c:-c,v[0]],[pl?d:-d,v[1]]]).replace(/^(?!−)/,'＋ '),'new']],pl?'そのまま外す':'中の符号を全部逆に'],[[[poly([[a,v[0]],[pl?c:-c,v[0]]]),'hl'],'　',[poly([[b,v[1]],[pl?d:-d,v[1]]]),'new']],`${v[0]} の項どうし・${v[1]} の項どうし`],[[[ans,'big']],'同類項をまとめた']])})});
def('poly-k','数 × 多項式',()=>{const k=R(2,5),m=R(2,4)*pick([1,-1]),a=NZ(-4,4),b=NZ(-4,4),c=NZ(-4,4),d=NZ(-4,4),X=k*a+m*c,Y=k*b+m*d;if(!X||!Y)return SK['poly-k'].g();
 const q=`${k}(${p2(a,b)}) ${m<0?'−':'+'} ${Math.abs(m)}(${p2(c,d)})`,ans=p2(X,Y);
 return V(Q(L('計算しよう',q),ans,[[p2(k*a+m*c,k*b+d*(m<0?1:1)*Math.sign(m)),'分配し忘れ'],[p2(k*a-m*c,k*b-m*d),'符号の罠'],p2(k*a+m*c,k*b-m*d),p2(a+c,b+d)],
 `それぞれ分配法則でかっこを外す<br>${poly([[k*a,'x'],[k*b,'y']])} ${poly([[m*c,'x'],[m*d,'y']]).replace(/^(?!−)/,'+ ')}<br>→ <b>${ans}</b>`,()=>p2(X+NZ(-3,3),Y)),
 {e:mFlow([[[[`${k}(`,'hl'],`${p2(a,b)})`,' ',[`${m<0?'−':'+'} ${Math.abs(m)}(`,'hl'],`${p2(c,d)})`],'かっこの前の数を、中の<b>すべての項</b>にかける'],[[poly([[k*a,'x'],[k*b,'y']]),' ',[poly([[m*c,'x'],[m*d,'y']]).replace(/^(?!−)/,'＋ '),'new']],`${m<0?'マイナスをかけると符号が逆になる':'そのままかける'}`],[[[ans,'big']],'同類項をまとめる']])})});
def('poly-frac','分数の形の式',()=>{const ds=pick([[2,3],[3,4],[2,5],[4,6],[3,6],[2,4]]),[d1,d2]=ds,pl=Math.random()<.5,a=NZ(-3,4),b=NZ(-3,3),c=NZ(-3,4),e=NZ(-3,3),Lm=lcm(d1,d2),k1=Lm/d1,k2=Lm/d2,s=pl?1:-1,X=k1*a+s*k2*c,Y=k1*b+s*k2*e;if(!X||!Y)return SK['poly-frac'].g();
 const g=gcd(gcd(X,Y),Lm),num=p2(X/g,Y/g),den=Lm/g,ans=den===1?num:`<span class="fr"><span>${num}</span><span>${den}</span></span>`;
 const wr=(n,d)=>d===1?n:`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
 const q=`${wr(p2(a,b),d1)} ${pl?'+':'−'} ${wr(p2(c,e),d2)}`;
 return V(Q(L('計算しよう',q),ans,[[wr(p2(k1*a+(pl?1:-1)*k2*c,k1*b+k2*e),Lm),'符号の罠'],[wr(p2(a+s*c,b+s*e),d1+d2),'分母をたす罠'],wr(p2(X,Y),Lm*2),wr(p2(a*d2+s*c*d1,b),Lm)],
 `通分：分母を ${Lm} にそろえる<br>${wr(`${k1}(${p2(a,b)}) ${pl?'+':'−'} ${k2}(${p2(c,e)})`,Lm)} ＝ ${wr(p2(X,Y),Lm)}${g>1?` ＝ <b>${ans}</b>（約分）`:''}<br>→ <b>${ans}</b>`,()=>wr(p2(X+NZ(-3,3),Y),Lm)),
 {e:mFlow([[[[wr(p2(a,b),d1),'hl'],` ${pl?'+':'−'} `,[wr(p2(c,e),d2),'hl']],`分母 ${d1} と ${d2} → 最小公倍数 ${Lm} にそろえる`],[[wr(`${k1}(${p2(a,b)}) ${pl?'+':'−'} ${k2}(${p2(c,e)})`,Lm)],'分子にかっこをつけるのがコツ'],[[wr(p2(X,Y),Lm)],'分子を計算'],[[[ans,'big']],g>1?'約分する':'これで完成']])})});
def('mono','単項式のかけ算・わり算',()=>{const v=pick([['x','y'],['a','b']]),[p,q]=v,t=R(0,3);let ques,ans,c,e,steps;
 if(t===0){const c1=NZ(-5,5),c2=NZ(-5,5),A={[p]:R(1,2)},B={[p]:R(0,1),[q]:R(1,2)},M=mpw(A,B);ans=mono(c1*c2,M);ques=`${mono(c1,A)} × ${mono(c2,B).startsWith('−')?'('+mono(c2,B)+')':mono(c2,B)}`;
  c=[[mono(-c1*c2,M),'符号の罠'],[mono(c1+c2,M),'係数をたした'],mono(c1*c2,{...M,[p]:M[p]+1})];e=`係数どうし：${P(c1)} × ${P(c2)} ＝ ${S(c1*c2)}<br>文字どうし：同じ文字は指数をたす<br>→ <b>${ans}</b>`;
  steps=[[[ques],'係数と文字を分けて考える'],[[[`${P(c1)}×${P(c2)}`,'hl'],' × ',[`${mono(1,A)}×${mono(1,B)}`,'new']],'係数どうし・文字どうしをかける'],[[[ans,'big']],`${p}×${p} ＝ ${p}² のように、同じ文字は指数をたす`]]}
 else if(t===1){const c1=NZ(-4,4),n=R(1,2);const A={[p]:n};ans=mono(c1*c1,{[p]:2*n});ques=`(${mono(c1,A)})²`;
  c=[[mono(-c1*c1,{[p]:2*n}),'2乗の符号の罠'],[mono(2*c1,{[p]:2*n}),'2倍した'],mono(c1*c1,{[p]:n})];e=`(${mono(c1,A)})² ＝ ${mono(c1,A)} × ${mono(c1,A)}<br>係数 ${P(c1)}² ＝ ${c1*c1}、文字 ${sup(p,n)}×${sup(p,n)} ＝ ${sup(p,2*n)}<br>→ <b>${ans}</b>`;
  steps=[[[ques],'2乗は「2回かける」'],[[`${mono(c1,A)} × ${mono(c1,A)}`],'かっこの中身を2回かける'],[[[ans,'big']],'マイナス×マイナスはプラス']]}
 else if(t===2){const k=NZ(-5,5),d=R(2,4)*pick([1,-1]),A={[p]:R(1,2),[q]:R(1,2)},B={[p]:1},M=mdiv(A,B);ans=mono(k,M);ques=`${mono(k*d,A)} ÷ ${d<0?'('+mono(d,B)+')':mono(d,B)}`;
  c=[[mono(-k,M),'符号の罠'],[mono(k*d*d,M),'かけた'],mono(k,A)];e=`わり算は分数の形にして約分<br>${mono(k*d,A)} ÷ ${mono(d,B)} ＝ （${k*d}÷${S(d)}）×（文字を約分）<br>→ <b>${ans}</b>`;
  steps=[[[ques],'わり算は分数に'],[[`<span class="fr"><span>${mono(k*d,A)}</span><span>${mono(d,B)}</span></span>`],'分子・分母で約分'],[[[ans,'big']],'数どうし・文字どうし約分した']]}
 else{const a=NZ(-4,4),b=R(2,3),d=R(2,3);const A={[p]:1,[q]:1},B={[p]:1},C={[q]:1};const num=a*b*d,M=mdiv(mpw(A,B),C);ans=mono(a*b,{...M});
  ques=`${mono(num,A)} × ${mono(1,B)} ÷ ${mono(d,C)}`;ans=mono(num/d,M);c=[[mono(num*d,M),'わる・かけるの罠'],[mono(-num/d,M),'符号の罠'],mono(num/d,mpw(A,B))];e=`÷ ${mono(d,C)} は分母へ<br><span class="fr"><span>${mono(num,A)} × ${p}</span><span>${mono(d,C)}</span></span> → 約分 → <b>${ans}</b>`;
  steps=[[[ques],'かけ算とわり算がまじった式'],[[`<span class="fr"><span>${mono(num,A)} × ${p}</span><span>${mono(d,C)}</span></span>`],'÷ の後ろだけ分母に'],[[[ans,'big']],'約分する']]}
 return V(Q(L('計算しよう',ques),ans,c,e,()=>{const m=/^(−?\d*)(.*)$/.exec(ans);const k=(m[1]==='−'?-1:m[1]===''?1:+m[1].replace('−','-'))+NZ(-3,3);return (k===1?'':k===-1?'−':S(k))+m[2]}),{e:mFlow(steps)})});
def('atai','式の値',()=>{const a=NZ(-4,4),b=NZ(-4,4),c=NZ(-3,3),d=NZ(-3,3),k=R(2,3),x=NZ(-3,3),y=NZ(-3,3),A=k*a-c,B=k*b-d;if(!A||!B)return SK.atai.g();
 const ex=`${k}(${p2(a,b)}) − (${p2(c,d)})`,sim=p2(A,B),ans=A*x+B*y;
 return V(Q(L(`x = ${S(x)}、y = ${S(y)} のときの値は？`,ex),S(ans),[[S(A*x-B*y),'代入の符号の罠'],[S((k*a+c)*x+(k*b+d)*y),'かっこの符号の罠'],S(-ans)],
 `まず式を簡単にしてから代入するのがコツ<br>${ex} ＝ ${sim}<br>${poly([[A,'']]).replace(/^/,'')}×${P(x)} ${B<0?'−':'+'} ${Math.abs(B)}×${P(y)} ＝ <b>${S(ans)}</b>`,()=>S(ans+NZ(-5,5))),
 {e:mFlow([[[ex],'いきなり代入すると大変'],[[[sim,'hl']],'先に式を簡単にする'],[[sim.replace(/x/,`×<span class="x-new">(${S(x)})</span>`).replace(/y/,`×<span class="x-new">(${S(y)})</span>`)],'負の数はかっこをつけて代入'],[[[S(ans),'big']],'計算する']])})});
def('henkei','等式の変形',()=>{const t=R(0,4);
 if(t===0){const a=NZ(-5,5),b=R(2,5)*pick([1,-1]),c=NZ(-12,12);const ansT=b===1?'':'';const ans=`y = <span class="fr"><span>${poly([[-a,'x'],[c,'']])}</span><span>${b}</span></span>`.replace(/<span>(−?\d+)<\/span><\/span>$/,(m,d)=>`<span>${d}</span></span>`);
  const fx=(n,dn)=>`y = <span class="fr"><span>${n}</span><span>${dn}</span></span>`;const ans2=b<0?fx(poly([[a,'x'],[-c,'']]),-b):fx(poly([[-a,'x'],[c,'']]),b);
  return V(Q(L('y について解こう',`${p2(a,b)} = ${S(c)}`),ans2,[[fx(poly([[a,'x'],[c,'']]),Math.abs(b)),'移項の符号の罠'],[`y = ${poly([[-a,'x'],[c,'']])} − ${Math.abs(b)}`,'わり忘れ'],fx(poly([[-a,'x'],[c,'']]),-b===b?b+1:Math.abs(b)+1)],`${poly([[a,'x']])} を右辺へ移項：${poly([[b,'y']])} ＝ ${poly([[-a,'x'],[c,'']])}<br>両辺を ${P(b)} でわる → <b>${ans2}</b>`),
  {e:mFlow([[[`${poly([[a,'x']])} `,[poly([[b,'y']]).replace(/^(?!−)/,'+ '),'hl'],` = ${S(c)}`],'y の項だけを左に残す'],[[[poly([[b,'y']]),'hl'],` = ${poly([[-a,'x'],[c,'']])}`],`${poly([[a,'x']])} を移項（符号が変わる）`],[[[ans2,'big']],`両辺を ${P(b)} でわる`]])})}
 const F=[['S = <span class="fr"><span>1</span><span>2</span></span>ah','h','h = <span class="fr"><span>2S</span><span>a</span></span>',['h = <span class="fr"><span>S</span><span>2a</span></span>','h = 2S − a','h = <span class="fr"><span>a</span><span>2S</span></span>'],'両辺に 2 をかける：2S ＝ ah → 両辺を a でわる'],
  ['ℓ = 2(a + b)','a','a = <span class="fr"><span>ℓ</span><span>2</span></span> − b',['a = ℓ − 2b','a = 2ℓ − b','a = <span class="fr"><span>ℓ − b</span><span>2</span></span>'],'両辺を 2 でわる：ℓ/2 ＝ a ＋ b → b を移項'],
  ['V = <span class="fr"><span>1</span><span>3</span></span>Sh','h','h = <span class="fr"><span>3V</span><span>S</span></span>',['h = <span class="fr"><span>V</span><span>3S</span></span>','h = 3V − S','h = <span class="fr"><span>S</span><span>3V</span></span>'],'両辺に 3 をかける：3V ＝ Sh → 両辺を S でわる'],
  ['m = <span class="fr"><span>a + b</span><span>2</span></span>','b','b = 2m − a',['b = <span class="fr"><span>m</span><span>2</span></span> − a','b = 2m + a','b = m − 2a'],'両辺に 2 をかける：2m ＝ a ＋ b → a を移項'],
  ['y = 3x − 2','x','x = <span class="fr"><span>y + 2</span><span>3</span></span>',['x = <span class="fr"><span>y − 2</span><span>3</span></span>','x = 3y + 2','x = <span class="fr"><span>y</span><span>3</span></span> − 2'],'左右を入れかえて 3x − 2 ＝ y → −2 を移項 → 両辺を 3 でわる'],
  ['c = 4a − 3b','b','b = <span class="fr"><span>4a − c</span><span>3</span></span>',['b = <span class="fr"><span>c − 4a</span><span>3</span></span>','b = 4a − 3c','b = <span class="fr"><span>4a + c</span><span>3</span></span>'],'3b を左へ、c を右へ移項：3b ＝ 4a − c → 両辺を 3 でわる']];
 const f=pick(F);return V(Q(L(`〔 〕の文字について解こう　〔${f[1]}〕`,f[0]),f[2],f[3],f[4]+'<br>→ <b>'+f[2]+'</b>'),{e:mFlow([[[f[0]],`<b>${f[1]}</b> を「＝ の左にひとりだけ」にするのがゴール`],[[[f[4].split('→')[0],'hl']],'方程式と同じ：移項・両辺に同じ数をかける／わる'],[[[f[2],'big']],'完成']])})});

// ===== 連立方程式 =====
const eqS=(a,b,c)=>`${p2(a,b)} = ${S(c)}`;
function renGen(){let a1,b1,a2,b2;do{a1=NZ(-5,5);b1=NZ(-5,5);a2=NZ(-5,5);b2=NZ(-5,5)}while(a1*b2-a2*b1===0||Math.abs(a1)===Math.abs(a2)&&Math.abs(b1)===Math.abs(b2));const x=NZ(-5,5),y=NZ(-5,5);return{a1,b1,a2,b2,x,y,c1:a1*x+b1*y,c2:a2*x+b2*y}}
function renGraph(r){const L=[];for(const[a,b,c]of[[r.a1,r.b1,r.c1],[r.a2,r.b2,r.c2]])L.push([-a/b,c/b]);return zGraph({lines:L.map(([m,k],i)=>[m,k,null,i?'②':'①']),pts:[[r.x,r.y,pt(r.x,r.y)]],lim:Math.max(6,Math.abs(r.x)+1,Math.abs(r.y)+1)})}
def('ren-ka','連立方程式（加減法）',()=>{const r=renGen(),{a1,b1,a2,b2,c1,c2,x,y}=r;const g=gcd(b1,b2),k1=Math.abs(b2/g),k2=Math.abs(b1/g),same=Math.sign(b1)===Math.sign(b2),X=a1*k1+(same?-1:1)*a2*k2,C=c1*k1+(same?-1:1)*c2*k2;
 const q=`<div>${eqS(a1,b1,c1)}　…①</div><div>${eqS(a2,b2,c2)}　…②</div>`;
 return V(Q(L('連立方程式をとこう',q),xy(x,y),[[xy(y,x),'x と y の入れかえ'],[xy(-x,y),'符号の罠'],xy(x,-y),xy(-x,-y)],
 `y の係数をそろえて消す（加減法）<br>①×${k1} ${same?'−':'+'} ②×${k2} → ${poly([[X,'x']])} ＝ ${S(C)} → x ＝ ${S(x)}<br>①に代入して y ＝ ${S(y)}<br>→ <b>${xy(x,y)}</b>`),
 {e:vSteps([{s:vX([[eqS(a1*k1,b1*k1,c1*k1),'hl'],'　①×'+k1],[[eqS(a2*k2,b2*k2,c2*k2),'hl'],'　②×'+k2]),c:`y の係数の絶対値を ${Math.abs(b1*k1)} にそろえる`},{s:vX([`${same?'ひく':'たす'} → `,[`${poly([[X,'x']])} = ${S(C)}`,'new']],[['x = '+S(x),'big']]),c:`符号が${same?'同じならひく':'ちがうならたす'} → y が消える`},{s:vX([`${poly([[a1,'']])}×${P(x)} ${b1<0?'−':'+'} ${Math.abs(b1)}y = ${S(c1)}`],[['y = '+S(y),'big']]),c:'x を①に代入して y を求める'},{s:renGraph(r),c:'答えは2本の直線の<b>交点</b>の座標になっている'}])})});
def('ren-dai','連立方程式（代入法）',()=>{const x=NZ(-5,5),y=NZ(-5,5),p=NZ(-3,3),qq=y-p*x,a=NZ(-4,4),b=NZ(-4,4);if(a+b*p===0)return SK['ren-dai'].g();const c=a*x+b*y;
 const q=`<div>${yeq(p,qq)}　…①</div><div>${eqS(a,b,c)}　…②</div>`;
 return V(Q(L('連立方程式をとこう',q),xy(x,y),[[xy(y,x),'x と y の入れかえ'],[xy(-x,y),'符号の罠'],xy(x,-y),xy(x+1,y+p)],
 `①を②の y に代入（代入法）<br>${poly([[a,'x']])} ${b<0?'−':'+'} ${Math.abs(b)}(${poly([[p,'x'],[qq,'']])}) ＝ ${S(c)}<br>${poly([[a+b*p,'x']])} ＝ ${S(c-b*qq)} → x ＝ ${S(x)}、y ＝ ${S(y)}<br>→ <b>${xy(x,y)}</b>`),
 {e:vSteps([{s:vX([[`y`,'hl'],` = ${poly([[p,'x'],[qq,'']])}`],[`${poly([[a,'x']])} ${b<0?'−':'+'} ${Math.abs(b)}`,['y','hl'],` = ${S(c)}`]),c:'①は「y ＝ …」の形 → そのまま②に入れられる'},{s:vX([`${poly([[a,'x']])} ${b<0?'−':'+'} ${Math.abs(b)}`,[`(${poly([[p,'x'],[qq,'']])})`,'new'],` = ${S(c)}`],[[`${poly([[a+b*p,'x']])} = ${S(c-b*qq)}`,'hl']],[['x = '+S(x),'big']]),c:'かっこをつけて代入 → x だけの方程式に'},{s:vX([`y = ${poly([[p,'']])}×${P(x)} ${qq<0?'−':'+'} ${Math.abs(qq)}`],[['y = '+S(y),'big']]),c:'x を①に入れて y'},{s:renGraph({a1:-p,b1:1,c1:qq,a2:a,b2:b,c2:c,x,y}),c:'2直線の交点が答え'}])})});
def('ren-word','連立方程式の文章題',()=>{const t=R(0,3),tb=(r)=>`<table class="ptab"><tr>${r[0].map(h=>`<th>${h}</th>`).join('')}</tr>${r.slice(1).map(row=>`<tr>${row.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
 if(t===0){let p1,p2,x,y;do{p1=pick([80,90,100,120,150]);p2=pick([50,60,70,130,160]);x=R(2,9);y=R(2,9)}while(p1===p2||x===y);const n=x+y,tot=p1*x+p2*y;
  const ans=`りんご ${x} 個、みかん ${y} 個`;return V(Q(L(`1個 ${p1} 円のりんごと 1個 ${p2} 円のみかんを合わせて ${n} 個買うと、代金は ${tot} 円。それぞれ何個？`),ans,[[`りんご ${y} 個、みかん ${x} 個`,'入れかえの罠'],`りんご ${x+1} 個、みかん ${y-1} 個`,`りんご ${x-1} 個、みかん ${y+1} 個`,`りんご ${x+2} 個、みかん ${y-2} 個`],`りんごを x 個、みかんを y 個とする<br>x ＋ y ＝ ${n}、${p1}x ＋ ${p2}y ＝ ${tot}<br>→ <b>x ＝ ${x}、y ＝ ${y}</b>`),
  {e:vSteps([{s:tb([['','りんご','みかん','合計'],['個数','x','y',n],['代金',p1+'x',p2+'y',tot]]),c:'表にすると式が2本見える'},{s:vX([`x + y = ${n}`],[`${p1}x + ${p2}y = ${tot}`]),c:'個数の式と代金の式'},{s:vX([[`x = ${x}, y = ${y}`,'big']]),c:'連立方程式をとく'}])})}
 if(t===1){let a,c,x,y;do{a=pick([500,600,800,1000]);c=pick([200,300,400]);x=R(2,8);y=R(2,9)}while(a===c);const n=x+y,tot=a*x+c*y;const ans=`おとな ${x} 人、子ども ${y} 人`;
  return V(Q(L(`入館料はおとな ${a} 円、子ども ${c} 円。${n} 人で入館して ${tot} 円はらった。それぞれ何人？`),ans,[[`おとな ${y} 人、子ども ${x} 人`,'入れかえの罠'],`おとな ${x+1} 人、子ども ${y-1} 人`,`おとな ${x-1} 人、子ども ${y+1} 人`,`おとな ${x+2} 人、子ども ${y-2} 人`],`おとな x 人、子ども y 人<br>x ＋ y ＝ ${n}、${a}x ＋ ${c}y ＝ ${tot} → <b>x ＝ ${x}、y ＝ ${y}</b>`),{e:vSteps([{s:tb([['','おとな','子ども','合計'],['人数','x','y',n],['料金',a+'x',c+'y',tot]]),c:'人数の式と料金の式'},{s:vX([[`x = ${x}, y = ${y}`,'big']]),c:'連立方程式をとく'}])})}
 if(t===2){let v1,v2,x,y;do{v1=pick([60,70,80]);v2=pick([120,150,180,200]);x=R(3,12);y=R(3,12)}while(x===y);const T=x+y,D=v1*x+v2*y;const ans=`歩いた時間 ${x} 分、走った時間 ${y} 分`;
  return V(Q(L(`家から ${D} m はなれた駅まで、はじめは分速 ${v1} m で歩き、とちゅうから分速 ${v2} m で走ったら、全部で ${T} 分かかった。歩いた時間と走った時間は？`),ans,[[`歩いた時間 ${y} 分、走った時間 ${x} 分`,'入れかえの罠'],`歩いた時間 ${x+1} 分、走った時間 ${y-1} 分`,`歩いた時間 ${x-1} 分、走った時間 ${y+1} 分`,`歩いた時間 ${x+2} 分、走った時間 ${y-2} 分`],`歩いた時間 x 分、走った時間 y 分<br>x ＋ y ＝ ${T}、${v1}x ＋ ${v2}y ＝ ${D}<br>→ <b>x ＝ ${x}、y ＝ ${y}</b>`),
  {e:vSteps([{s:tb([['','歩く','走る','合計'],['速さ','分速'+v1,'分速'+v2,''],['時間','x','y',T],['道のり',v1+'x',v2+'y',D]]),c:'道のり ＝ 速さ × 時間'},{s:vX([`x + y = ${T}`],[`${v1}x + ${v2}y = ${D}`]),c:'時間の式と道のりの式'},{s:vX([[`x = ${x}, y = ${y}`,'big']]),c:'連立方程式をとく'}])})}
 let x,y;do{x=R(1,9);y=R(1,9)}while(x===y);const n=10*x+y,sw=10*y+x;const ans=String(n);
 return V(Q(L(`2けたの正の整数がある。十の位と一の位の数の和は ${x+y}。十の位と一の位を入れかえた数は、もとの数より ${Math.abs(sw-n)} ${sw>n?'大きい':'小さい'}。もとの整数は？`),ans,[[String(sw),'入れかえの罠'],String(n+1),String(n+10)],`十の位を x、一の位を y → もとの数は 10x ＋ y<br>x ＋ y ＝ ${x+y}、(10y ＋ x) ${sw>n?'−':'−'} (10x ＋ y) ＝ ${S(sw-n)}<br>→ x ＝ ${x}、y ＝ ${y} → <b>${n}</b>`,()=>String(R(11,99))),{e:mFlow([[['もとの数 ＝ ',['10x + y','hl']],'2けたの数は「10 × 十の位 ＋ 一の位」'],[['入れかえた数 ＝ ',['10y + x','new']],'位を入れかえる'],[[`x + y = ${x+y}`,'　',`9y − 9x = ${S(sw-n)}`],'式を2本つくる'],[[[`${n}`,'big']],`x ＝ ${x}、y ＝ ${y}`]])})});

// ===== 一次関数 =====
def('lf-rate','変化の割合と増加量',()=>{const a=NZ(-4,4),b=NZ(-5,5),x1=R(-3,1),x2=x1+R(2,4),t=R(0,2),y1=a*x1+b,y2=a*x2+b;
 const gr=zGraph({lines:[[a,b]],tri:[x1,x2,a,b],pts:[[x1,y1,''],[x2,y2,'']],lim:Math.max(6,...[y1,y2].map(v=>Math.abs(v)+1))});
 if(t===0)return V(Q(L(`一次関数 ${yeq(a,b)} の変化の割合は？`),S(a),[[S(b),'切片と混同'],S(-a),S(a+b)],`一次関数 y ＝ ax ＋ b の変化の割合は、いつも <b>a</b><br>→ <b>${S(a)}</b>`,()=>S(NZ(-6,6))),{e:vSteps([{s:vX([['y = ',[a===1?'':a===-1?'−':S(a),'hl'],'x ',[b<0?'− '+(-b):'+ '+b,'dim']]]),c:'x の係数 a が<b>変化の割合</b>（＝傾き）'},{s:gr,c:`x が 1 増えると y は ${S(a)} 増える`}])});
 if(t===1)return V(Q(L(`一次関数 ${yeq(a,b)} で、x が ${S(x1)} から ${S(x2)} まで増加するときの y の増加量は？`),S(y2-y1),[[S(a),'変化の割合と混同'],[S(x2-x1),'x の増加量と混同'],S(y1-y2)],`y の増加量 ＝ 変化の割合 × x の増加量<br>${P(a)} × ${x2-x1} ＝ <b>${S(y2-y1)}</b>`,()=>S(y2-y1+NZ(-4,4))),{e:vSteps([{s:vX([`x の増加量：${S(x2)} − ${P(x1)} ＝ `,[String(x2-x1),'hl']]),c:'まず x がいくつ増えたか'},{s:vX([`${P(a)} × ${x2-x1} ＝ `,[S(y2-y1),'big']]),c:'y の増加量 ＝ a × x の増加量'},{s:gr,c:'グラフの階段で見るとこう'}])});
 return V(Q(L(`x ＝ ${S(x1)} のとき y ＝ ${S(y1)}、x ＝ ${S(x2)} のとき y ＝ ${S(y2)} となる一次関数の変化の割合は？`),S(a),[[FR(x2-x1,y2-y1),'分母分子が逆'],[S(y2-y1),'わり忘れ'],S(-a)],`変化の割合 ＝ <span class="fr"><span>y の増加量</span><span>x の増加量</span></span> ＝ <span class="fr"><span>${S(y2)} − ${P(y1)}</span><span>${S(x2)} − ${P(x1)}</span></span> ＝ <b>${S(a)}</b>`,()=>S(NZ(-6,6))),{e:vSteps([{s:gr,c:`→${x2-x1}、${y2-y1>0?'↑':'↓'}${Math.abs(y2-y1)}`},{s:vX([`<span class="fr"><span>${S(y2-y1)}</span><span>${x2-x1}</span></span> ＝ `,[S(a),'big']]),c:'たての変化 ÷ よこの変化'}])})});
def('lf-shiki','一次関数の式を求める',()=>{const a=NZ(-3,3),b=NZ(-5,5),ans=yeq(a,b);
 if(Math.random()<.5){const p=NZ(-3,3),q=a*p+b;return V(Q(L(`変化の割合が ${S(a)} で、点 ${pt(p,q)} を通る一次関数の式は？`),ans,[[yeq(a,q),'y 座標を切片にした'],[yeq(a,q+a*p),'符号の罠'],yeq(p,b),yeq(-a,b),yeq(a,b+1),yeq(a,b-1)],`y ＝ ${S(a)}x ＋ b に x ＝ ${S(p)}、y ＝ ${S(q)} を代入<br>${S(q)} ＝ ${S(a*p)} ＋ b → b ＝ ${S(b)}<br>→ <b>${ans}</b>`),
  {e:vSteps([{s:vX([['y = '+(a===1?'':a===-1?'−':S(a))+'x + ','dim'],['b','hl']]),c:'傾きがわかっている → 残りは切片 b だけ'},{s:vX([`${S(q)} = ${S(a)}×${P(p)} + b`],[['b = '+S(b),'big']]),c:'通る点を代入して b を求める'},{s:zGraph({lines:[[a,b]],pts:[[p,q,pt(p,q)]],hlB:true,lim:Math.max(6,Math.abs(q)+1,Math.abs(b)+1)}),c:`切片 ${S(b)}（y 軸との交点）`}])})}
 let p=NZ(-3,3),r=NZ(-3,3);if(p===r)r=p+2;const q=a*p+b,s=a*r+b;return V(Q(L(`2点 ${pt(p,q)}、${pt(r,s)} を通る直線の式は？`),ans,[[yeq(a,q),'y 座標を切片にした'],[yeq(-a,b),'傾きの符号の罠'],yeq(a,-b),yeq(b,a),yeq(a,b+1),yeq(a,b-1)],`傾き ＝ <span class="fr"><span>${S(s)} − ${P(q)}</span><span>${S(r)} − ${P(p)}</span></span> ＝ ${S(a)}<br>y ＝ ${S(a)}x ＋ b に ${pt(p,q)} を代入 → b ＝ ${S(b)}<br>→ <b>${ans}</b>`),
 {e:vSteps([{s:zGraph({lines:[[a,b]],pts:[[p,q,pt(p,q)],[r,s,pt(r,s)]],tri:[Math.min(p,r),Math.max(p,r),a,b],lim:Math.max(6,Math.abs(q)+1,Math.abs(s)+1,Math.abs(b)+1)}),c:'2点の間の階段で傾きを出す'},{s:vX([`傾き ＝ `,[S(a),'hl']],[`${S(q)} = ${S(a)}×${P(p)} + b`],[['b = '+S(b),'big']]),c:'1点を代入して切片'}])})});
def('lf-graph','グラフから式を読む',()=>{const sl=pick([1,2,3,-1,-2,-3,.5,-.5,1,-1,2,-2]),b=NZ(-4,4),half=Math.abs(sl)===.5,an=half?(sl>0?'<span class="fr"><span>1</span><span>2</span></span>':'−<span class="fr"><span>1</span><span>2</span></span>'):sl;
 const ans=yeq(an,b),dx=half?2:1,gr=o=>zGraph({lines:[[sl,b]],anim:false,...o});
 return V(Q(L('グラフの直線の式は？'),ans,[[yeq(half?(sl>0?2:-2):sl,b),half?'傾きの逆数の罠':'符号の罠'],[yeq(an,-b),'切片の符号の罠'],yeq(half?an:-sl,b),yeq(b===1?2:b,sl===b?b+1:half?1:sl)].filter(x=>x),`① 切片：y 軸と交わる点 → ${S(b)}<br>② 傾き：右へ ${dx} 進むと ${sl>0?'上':'下'}へ ${Math.abs(sl*dx)} → ${half?fm(sl):S(sl)}<br>→ <b>${ans}</b>`,()=>yeq(NZ(-3,3),NZ(-4,4))),
 {q:gr({}),e:vSteps([{s:gr({hlB:true}),c:`① y 軸との交点（切片）＝ <b>${S(b)}</b>`},{s:gr({tri:[0,dx,sl,b]}),c:`② 右へ ${dx}、${sl>0?'上':'下'}へ ${Math.abs(sl*dx)} → 傾き <b>${half?(sl>0?'1/2':'−1/2'):S(sl)}</b>`},{s:vX([[ans,'big']]),c:'y ＝ 傾き × x ＋ 切片'}])})});
def('lf-cross','2直線の交点',()=>{const x=NZ(-4,4),y=NZ(-4,4);let a1,a2;do{a1=NZ(-3,3);a2=NZ(-3,3)}while(a1===a2);const b1=y-a1*x,b2=y-a2*x;if(Math.abs(b1)>8||Math.abs(b2)>8)return SK['lf-cross'].g();
 const ans=pt(x,y);return V(Q(L(`2直線 ${yeq(a1,b1)}、${yeq(a2,b2)} の交点の座標は？`),ans,[[pt(y,x),'x と y の入れかえ'],[pt(-x,y),'符号の罠'],pt(x,-y),pt(0,b1)],`交点は2つの式を連立方程式としてとく<br>${poly([[a1,'x'],[b1,'']])} ＝ ${poly([[a2,'x'],[b2,'']])} → x ＝ ${S(x)}<br>y ＝ ${S(y)} → <b>${ans}</b>`),
 {e:vSteps([{s:zGraph({lines:[[a1,b1],[a2,b2]],lim:Math.max(6,Math.abs(y)+1,Math.abs(b1)+1,Math.abs(b2)+1)}),c:'交点は、両方の式を満たす点'},{s:vX([`${poly([[a1,'x'],[b1,'']])} = ${poly([[a2,'x'],[b2,'']])}`],[[`${poly([[a1-a2,'x']])} = ${S(b2-b1)}`,'hl']],[['x = '+S(x),'big']]),c:'y が同じだから「右辺 ＝ 右辺」'},{s:zGraph({lines:[[a1,b1],[a2,b2]],pts:[[x,y,ans]],anim:false,lim:Math.max(6,Math.abs(y)+1,Math.abs(b1)+1,Math.abs(b2)+1)}),c:'交点 '+ans}])})});
def('lf-use','一次関数の利用',()=>{const t=R(0,2);
 if(t===0){const b=pick([5,8,10,12,20]),a=pick([2,3,4,5]),m=R(3,10),y=a*m+b;return V(Q(L(`水そうに ${b} L の水が入っている。毎分 ${a} L ずつ水を入れると、${m} 分後の水の量は何 L？`),y+' L',[[a*m+' L','はじめの量を忘れ'],(b*m+a)+' L',(y+a)+' L',(y-a)+' L',(y+2*a)+' L'],`x 分後の水の量を y L とすると y ＝ ${a}x ＋ ${b}<br>x ＝ ${m} を代入 → <b>${y} L</b>`),{e:vSteps([{s:vX([['y = ','dim'],[a+'x','hl'],' + ',[String(b),'new']]),c:`毎分 ${a} L → 傾き ${a}、はじめ ${b} L → 切片 ${b}`},{s:vX([`y = ${a}×${m} + ${b}`],[[y+' L','big']]),c:'x に時間を代入'}])})}
 if(t===1){const L0=pick([12,15,18,20,24]),a=pick([1,2,3]),T=L0/a,m=R(1,Math.floor(T)-1);if(!Number.isInteger(T))return SK['lf-use'].g();return V(Q(L(`長さ ${L0} cm の線香が、毎分 ${a} cm ずつ短くなる。燃えつきるのは火をつけてから何分後？`),T+' 分',[[L0*a+' 分','かけ算の罠'],(T+1)+' 分',(L0-a)+' 分',(T+2)+' 分',(T-1)+' 分'],`x 分後の長さ y cm は y ＝ −${a}x ＋ ${L0}<br>y ＝ 0 のとき ${a}x ＝ ${L0} → <b>x ＝ ${T}（分）</b>`),{e:vSteps([{s:vX([['y = ','dim'],['−'+(a===1?'':a)+'x','hl'],' + ',[String(L0),'new']]),c:'減っていく → 傾きはマイナス'},{s:vX(['0 = −'+(a===1?'':a)+'x + '+L0],[[T+' 分','big']]),c:'燃えつきる ＝ y が 0'}])})}
 const w=pick([2,3,4,5]),k=pick([.5,1,2]),L0=pick([10,12,15,20]),x=R(2,8),y=fm(L0+k*x);return V(Q(L(`ばねに ${x*10} g のおもりをつるすと、ばねの長さは何 cm？（何もつるさないと ${L0} cm、10 g ごとに ${fm(k)} cm のびる）`),y+' cm',[[fm(k*x)+' cm','もとの長さを忘れ'],fm(L0+k*x*10)+' cm',fm(L0+k*(x+1))+' cm',fm(L0+k*(x-1))+' cm',fm(L0+k*(x+2))+' cm'],`10 g を 1 として、のび ＝ ${fm(k)} × ${x} ＝ ${fm(k*x)} cm<br>${L0} ＋ ${fm(k*x)} ＝ <b>${y} cm</b>`),{e:vSteps([{s:vX([`長さ ＝ ${L0} + ${fm(k)} × `,['（10 g の何こ分）','hl']]),c:'一次関数：はじめの長さ ＋ のび'},{s:vX([`${L0} + ${fm(k)} × ${x}`],[[y+' cm','big']]),c:'代入する'}])})});

// ===== 平行線と角・多角形 =====
def('kaku-heiko','平行線と角',()=>{const kind=pick(['doui','sakkaku','taicho','hokaku','ore','ore']),a=R(4,13)*5,b=R(4,10)*5;
 const nm={doui:'同位角',sakkaku:'錯角',taicho:'対頂角',hokaku:'同位角と一直線',ore:'折れ線'}[kind];const ans=kind==='hokaku'?180-a:kind==='ore'?a+b:a;
 const exp={doui:`平行線の<b>同位角</b>は等しい → x ＝ ${a}°`,sakkaku:`平行線の<b>錯角</b>は等しい → x ＝ ${a}°`,taicho:`<b>対頂角</b>は等しい → x ＝ ${a}°`,hokaku:`同位角で B にも ${a}° ができる。一直線は 180° → x ＝ 180° − ${a}° ＝ ${ans}°`,ore:`折れ曲がった点を通り ℓ に平行な線をひく。錯角が2つできて x ＝ ${a}° ＋ ${b}° ＝ ${ans}°`}[kind];
 return V(Q(L('ℓ ∥ m のとき、∠x の大きさは？'),deg(ans),[kind==='ore'?[deg(Math.abs(a-b)||a+5),'ひき算の罠']:[deg(180-a),'180°の罠'],kind==='hokaku'?[deg(a),'同位角そのまま']:deg(ans+10),deg(90-Math.min(a,ans)>0?90-Math.min(a,ans):ans+20),deg(ans-10)],exp+'<br>→ <b>'+deg(ans)+'</b>',()=>deg(ans+R(1,6)*5)),
 {q:zPara(kind,a,b),e:vSteps([{s:zPara(kind,a,b,true,true),c:{doui:'同じ位置の角（同位角）',sakkaku:'Z の形の角（錯角）',taicho:'向かい合う角（対頂角）',hokaku:'同位角で移して、一直線 180° から',ore:'補助線（ℓ ∥ m に平行）で錯角を2つ'}[kind]},{s:vX([[`x = ${deg(ans)}`,'big']]),c:nm+'を使った'}])})});
def('kaku-tri','三角形の内角と外角',()=>{let a,b;do{a=R(6,16)*5;b=R(6,16)*5}while(a+b>150);const mode=pick(['in','ext','ext','ext2']),c=180-a-b,ans=mode==='in'?c:mode==='ext'?a+b:a;
 return V(Q(L('∠x の大きさは？'),deg(ans),mode==='in'?[[deg(a+b),'外角と混同'],deg(360-a-b-180+10),deg(c+10)]:mode==='ext'?[[deg(c),'内角と混同'],[deg(180-a-b+a),'ひき算の罠'],deg(a+b+10)]:[[deg(a+b+b),'たし算の罠'],deg(180-a-b),deg(a+10)],
 (mode==='in'?`三角形の内角の和は 180° → x ＝ 180° − ${a}° − ${b}°`:mode==='ext'?`外角は、となりにない2つの内角の和 → x ＝ ${a}° ＋ ${b}°`:`外角 ${a+b}° ＝ x ＋ ${b}° → x ＝ ${a+b}° − ${b}°`)+` ＝ <b>${deg(ans)}</b>`,()=>deg(ans+R(1,5)*5)),
 {q:zTri(a,b,mode),e:vSteps([{s:zTri(a,b,mode,mode!=='in'),c:mode==='in'?'内角の和 ＝ 180°':'C から AB に平行な線をひくと、外角が2つの内角に分かれる'},{s:vX([mode==='in'?`180° − ${a}° − ${b}° ＝ `:mode==='ext'?`${a}° ＋ ${b}° ＝ `:`${a+b}° − ${b}° ＝ `,[deg(ans),'big']]),c:mode==='in'?'ひき算':'外角 ＝ となりにない2つの内角の和'}])})});
def('kaku-poly','多角形の角',()=>{const n=pick([5,6,8,9,10,12]),t=R(0,3),sum=180*(n-2);
 if(t===0)return V(Q(L(`${n}角形の内角の和は？`),deg(sum),[[deg(180*n),'n−2 を忘れ'],[deg(360),'外角の和と混同'],deg(180*(n-3))],`1つの頂点から対角線をひくと三角形が ${n-2} 個<br>180° × ${n-2} ＝ <b>${deg(sum)}</b>`,()=>deg(sum+180*NZ(-2,2))),{e:vSteps([{s:zPoly(n,{lab:`三角形が ${n-2} 個`}),c:'1つの頂点から対角線をひく'},{s:vX([`180° × (${n} − 2) ＝ `,[deg(sum),'big']]),c:'n 角形の内角の和 ＝ 180° ×（n − 2）'}])});
 if(t===1){const v=sum/n;if(!Number.isInteger(v))return SK['kaku-poly'].g();return V(Q(L(`正${n}角形の1つの内角は？`),deg(v),[[deg(360/n),'外角と混同'],deg(sum),deg(180-v+(v===90?10:0)===v?v+10:180-v)],`内角の和 ${sum}° を ${n} 等分 → <b>${deg(v)}</b><br>（または 180° − 1つの外角 ${360/n}°）`,()=>deg(v+R(1,4)*5)),{e:vSteps([{s:zPoly(n,{lab:`内角の和 ${sum}°`}),c:'まず内角の和'},{s:vX([`${sum}° ÷ ${n} ＝ `,[deg(v),'big']]),c:'正多角形は全部の角が等しい'}])})}
 if(t===2){const e=360/n;if(!Number.isInteger(e))return SK['kaku-poly'].g();return V(Q(L(`1つの外角が ${e}° の正多角形は、正何角形？`),`正${n}角形`,[[`正${n+2}角形`,'計算の罠'],`正${Math.round(180/e)||3}角形`,`正${n-1}角形`],`多角形の外角の和は<b>いつも 360°</b><br>360° ÷ ${e}° ＝ ${n} → <b>正${n}角形</b>`,()=>`正${R(3,20)}角形`),{e:vSteps([{s:zPoly(n,{split:false,ext:true,lab:'外角の和 ＝ 360°'}),c:'外角をぐるっと1周すると 360°'},{s:vX([`360° ÷ ${e}° ＝ `,[String(n),'big']]),c:'外角の数 ＝ 頂点の数'}])})}
 return V(Q(L(`${n}角形の外角の和は？`),'360°',[[deg(sum),'内角の和と混同'],[deg(180),'三角形と混同'],deg(180*n)],'どんな多角形でも外角の和は <b>360°</b>'),{e:vSteps([{s:zPoly(n,{split:false,ext:true}),c:'外角を1つずつ回っていくと…'},{s:vX([['360°','big']]),c:'ちょうど1周 ＝ 360°（何角形でも同じ）'}])})});
def('kaku-boom','くぼんだ四角形の角',()=>{const a=R(6,12)*5,b=R(4,8)*5,c=R(4,8)*5,ans=a+b+c;
 return V(Q(L('∠x の大きさは？'),deg(ans),[[deg(360-ans),'360°の罠'],[deg(a+b),'1つ忘れ'],deg(180-a)],`くぼんだ四角形（ブーメラン型）は、くぼみの角 ＝ 3つの角の和<br>x ＝ ${a}° ＋ ${b}° ＋ ${c}° ＝ <b>${deg(ans)}</b>`,()=>deg(ans+R(1,5)*5)),
 {q:zBoom(a,b,c),e:vSteps([{s:zBoom(a,b,c,true),c:'A から補助線をのばすと、外角が2回使える'},{s:vX([`${a}° ＋ ${b}° ＋ ${c}° ＝ `,[deg(ans),'big']]),c:'x ＝ 3つの角の和'}])})});

// ===== 三角形と四角形 =====
def('nitou','二等辺三角形の角',()=>{const top=R(4,28)*5;if(top%2)return SK.nitou.g();const ba=(180-top)/2,mode=pick(['base','top','ext']),ans=mode==='base'?ba:mode==='top'?top:180-ba;
 const given=mode==='top'?`底角が ${ba}°`:'';
 return V(Q(L(`AB ＝ AC の二等辺三角形。∠x の大きさは？`),deg(ans),mode==='base'?[[deg(180-top),'2でわり忘れ'],deg(top),deg(ba+10)]:mode==='top'?[[deg(180-ba),'1つしかひいていない'],deg(ba),deg(top+10)]:[[deg(ba),'内角と混同'],[deg(top+ba+ba),'たし算の罠'],deg(180-top)],
 (mode==='base'?`二等辺三角形の底角は等しい<br>(180° − ${top}°) ÷ 2 ＝ <b>${deg(ba)}</b>`:mode==='top'?`底角は2つとも ${ba}°<br>180° − ${ba}° × 2 ＝ <b>${deg(top)}</b>`:`底角 (180° − ${top}°) ÷ 2 ＝ ${ba}°<br>外角 ＝ 180° − ${ba}° ＝ <b>${deg(ans)}</b>`),()=>deg(ans+R(1,5)*5)),
 {q:zIso(top,{x:mode}),e:vSteps([{s:zIso(top,{x:mode,reveal:true}),c:'AB ＝ AC → 底角（∠B と ∠C）は等しい'},{s:vX([mode==='base'?`(180° − ${top}°) ÷ 2 ＝ `:mode==='top'?`180° − ${ba}° × 2 ＝ `:`180° − ${ba}° ＝ `,[deg(ans),'big']]),c:'三角形の内角の和 180° を使う'}])})});
def('pgram','平行四辺形の性質',()=>{const b=R(10,16)*5,t=R(0,2);
 if(t===0){const k=pick(['C','D']),ans=k==='C'?180-b:b;return V(Q(L(`平行四辺形 ABCD で ∠B ＝ ${b}°。∠x（∠${k}）の大きさは？`),deg(ans),[[deg(k==='C'?b:180-b),'対角ととなりの角の混同'],deg(360-b),deg(90),deg(ans+10),deg(ans-10)],(k==='D'?'平行四辺形の<b>対角は等しい</b> → ∠D ＝ ∠B':'となり合う角の和は 180° → ∠C ＝ 180° − ∠B')+` ＝ <b>${deg(ans)}</b>`,()=>deg(ans+R(1,4)*5)),
  {q:zPgram(b,{lab:[['B',b+'°'],[k,'x',ZH]]}),e:vSteps([{s:zPgram(b,{lab:[['B',b+'°'],['D',b+'°','#14a37f'],['A',(180-b)+'°',ZH],['C',(180-b)+'°',ZH]]}),c:'向かい合う角（対角）は等しい／となりどうしは合わせて 180°'},{s:vX([[deg(ans),'big']]),c:'∠'+k+' ＝ '+deg(ans)}])})}
 if(t===1){const ab=R(3,9),bc=R(5,12);if(ab===bc)return SK.pgram.g();return V(Q(L(`平行四辺形 ABCD で AB ＝ ${ab} cm、BC ＝ ${bc} cm。まわりの長さは？`),`${2*(ab+bc)} cm`,[[`${ab+bc} cm`,'2倍し忘れ'],`${ab*bc} cm`,`${2*ab+bc} cm`,`${2*(ab+bc)+2} cm`,`${ab+2*bc} cm`],`平行四辺形の<b>向かい合う辺は等しい</b><br>(${ab} ＋ ${bc}) × 2 ＝ <b>${2*(ab+bc)} cm</b>`),{q:zPgram(b,{side:[['A','B',ab+'cm'],['B','C',bc+'cm']]}),e:zPgram(b,{side:[['A','B',ab+'cm'],['B','C',bc+'cm'],['C','D',ab+'cm',ZH],['D','A',bc+'cm',ZH]]})})}
 const ac=R(3,9)*2;return V(Q(L(`平行四辺形 ABCD の対角線の交点を O とする。AC ＝ ${ac} cm のとき、AO は？`),`${ac/2} cm`,[[`${ac} cm`,'二等分を忘れ'],`${ac*2} cm`,`${ac/2+1} cm`,`${ac/2-1} cm`],`平行四辺形の<b>対角線はそれぞれの中点で交わる</b><br>AO ＝ ${ac} ÷ 2 ＝ <b>${ac/2} cm</b>`),{e:zPgram(b,{diag:true,side:[['A','O',(ac/2)+'cm',ZH],['O','C',(ac/2)+'cm',ZH]]})})});

// ===== 確率・データ =====
const frac=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):`<span class="fr"><span>${n}</span><span>${d}</span></span>`};
def('prob','確率',()=>{const t=R(0,3);
 if(t===0){const k=pick([['3の倍数',n=>n%3===0],['偶数',n=>n%2===0],['4以上',n=>n>=4],['素数',n=>[2,3,5].includes(n)],['6の約数',n=>6%n===0],['5以下',n=>n<=5]]),hits=[1,2,3,4,5,6].filter(k[1]),ans=frac(hits.length,6);
  return V(Q(L(`さいころを1回投げる。${k[0]}の目が出る確率は？`),ans,[[`${hits.length}`,'場合の数のまま'],frac(6-hits.length,6),frac(hits.length,hits.length+6)],`全部で 6 通り、${k[0]}は ${hits.join('、')} の ${hits.length} 通り<br>→ <b>${ans}</b>`,()=>frac(R(1,5),6)),{e:vSteps([{s:vChips([1,2,3,4,5,6].map(n=>[n,k[1](n)?'r a-pop':'k'])),c:`${k[0]}は ${hits.length} 通り`},{s:vX([`<span class="fr"><span>${hits.length}</span><span>6</span></span> ＝ `,[ans,'big']]),c:'確率 ＝ あてはまる場合 ÷ 全部の場合'}])})}
 if(t===1){const n=pick([2,3]),opts=n===2?[['2枚とも表',p=>p.every(x=>x==='表')],['1枚は表で1枚は裏',p=>p.filter(x=>x==='表').length===1],['少なくとも1枚は表',p=>p.includes('表')]]:[['3枚とも表',p=>p.every(x=>x==='表')],['2枚が表で1枚が裏',p=>p.filter(x=>x==='表').length===2],['少なくとも1枚は表',p=>p.includes('表')]],o=pick(opts),all=[];
  const rec=p=>{if(p.length===n){all.push(p);return}rec([...p,'表']);rec([...p,'裏'])};rec([]);const h=all.filter(o[1]).length,ans=frac(h,all.length);
  return V(Q(L(`${n===2?'10円玉と100円玉':'A・B・C の3枚の硬貨'}を同時に投げる。${o[0]}になる確率は？`),ans,[[frac(1,n+1),'樹形図をかいていない'],frac(all.length-h,all.length),frac(h,all.length*2)],`表・裏の出方は全部で ${all.length} 通り（樹形図）<br>${o[0]}は ${h} 通り → <b>${ans}</b>`,()=>frac(R(1,all.length-1),all.length)),{e:vSteps([{s:zTree(Array(n).fill(['表','裏']),o[1]),c:`全部で ${all.length} 通り。赤が「${o[0]}」`},{s:vX([`<span class="fr"><span>${h}</span><span>${all.length}</span></span> ＝ `,[ans,'big']]),c:o[0].includes('少なくとも')?'「1 − どれも裏の確率」でも求められる':'確率 ＝ あてはまる ÷ 全部'}])})}
 if(t===2){const r=R(2,4),w=R(1,3),tot=r+w,ans=frac(r,tot);return V(Q(L(`赤玉 ${r} 個、白玉 ${w} 個が入った袋から1個取り出す。赤玉である確率は？`),ans,[[frac(r,w),'白との比にした'],frac(w,tot),frac(1,2)],`玉は全部で ${tot} 個、赤は ${r} 個 → <b>${ans}</b>`,()=>frac(R(1,tot-1),tot)),{e:vSteps([{s:vChips([...Array(r)].map(()=>['赤','r a-pop']).concat([...Array(w)].map(()=>['白','k']))),c:`全部で ${tot} 個、そのうち赤は ${r} 個`}])})}
 const L2=['A','B','C','D'].slice(0,R(3,4)),pairs=[];for(let i=0;i<L2.length;i++)for(let j=i+1;j<L2.length;j++)pairs.push(L2[i]+L2[j]);const h=pairs.filter(p=>p.includes('A')).length,ans=frac(h,pairs.length);
 return V(Q(L(`${L2.join('・')} の ${L2.length} 人から、くじで代表を2人選ぶ。A が選ばれる確率は？`),ans,[[frac(1,L2.length),'1人選ぶときと混同'],frac(h,pairs.length*2),frac(pairs.length-h,pairs.length)],`2人の選び方は ${pairs.join('、')} の ${pairs.length} 通り<br>A が入るのは ${h} 通り → <b>${ans}</b>`,()=>frac(R(1,5),6)),{e:vSteps([{s:vChips(pairs.map(p=>[p,p.includes('A')?'r a-pop':'k'])),c:`選び方は ${pairs.length} 通り（AB と BA は同じ）`},{s:vX([`<span class="fr"><span>${h}</span><span>${pairs.length}</span></span> ＝ `,[ans,'big']]),c:'あてはまる ÷ 全部'}])})});
def('prob2','2つのさいころの確率',()=>{const t=R(0,3);let name,f;
 if(t===0){const s=R(4,10);name=`出る目の和が ${s}`;f=(a,b)=>a+b===s}else if(t===1){name='同じ目';f=(a,b)=>a===b}else if(t===2){const s=R(9,10);name=`出る目の和が ${s} 以上`;f=(a,b)=>a+b>=s}else{const k=pick([['積が奇数',(a,b)=>a*b%2===1],['積が6の倍数',(a,b)=>a*b%6===0],['和が3の倍数',(a,b)=>(a+b)%3===0]]);name=k[0];f=k[1]}
 let h=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(f(a,b))h++;const ans=frac(h,36);
 return V(Q(L(`大小2つのさいころを同時に投げる。${name}になる確率は？`),ans,[[frac(h,12),'全部を12通りとした'],[frac(h,6),'全部を6通りとした'],frac(36-h,36),frac(h+1,36)],`出方は 6 × 6 ＝ 36 通り<br>${name}は ${h} 通り → ${frac(h,36)===`<span class="fr"><span>${h}</span><span>36</span></span>`?'':h+'/36 を約分 → '}<b>${ans}</b>`,()=>frac(R(1,12),36)),
 {e:vSteps([{s:zDice(f,`${name}：${h} 通り`),c:'表にすると 36 通りが見える'},{s:vX([`<span class="fr"><span>${h}</span><span>36</span></span> ＝ `,[ans,'big']]),c:'約分を忘れずに'}])})});
def('hako','四分位数と箱ひげ図',()=>{const n=pick([7,8,9,10,11]);const v=[...Array(n)].map(()=>R(1,20)*pick([1,1,2]));const q=zQ(v),t=pick(['q1','q2','q3','iqr','range','read']);
 const nm={q1:'第1四分位数',q2:'第2四分位数（中央値）',q3:'第3四分位数',iqr:'四分位範囲',range:'範囲'};
 if(t==='read'){const k=pick(['q1','q3','iqr']),ans=fm(k==='iqr'?q.q3-q.q1:q[k]);return V(Q(L(`箱ひげ図から読みとろう。${nm[k]}は？`),ans,[[fm(q.q2),'中央値と混同'],[fm(q.max-q.min),'範囲と混同'],fm(k==='q1'?q.q3:q.q1),fm(+ans+1)],k==='iqr'?`四分位範囲 ＝ Q3 − Q1 ＝ ${fm(q.q3)} − ${fm(q.q1)} ＝ <b>${ans}</b>`:`箱の${k==='q1'?'左':'右'}はし → <b>${ans}</b>`,()=>fm(R(1,40))),{q:zHako(v,{dots:false}),e:zHako(v,{hl:k==='iqr'?'iqr q1 q3':k,dots:false})})}
 const ans=fm(t==='iqr'?q.q3-q.q1:t==='range'?q.max-q.min:q[t]);
 return V(Q(L(`次のデータの${nm[t]}は？`,q.v.join('，')),ans,[[fm(q.q2)===ans?fm(q.q1):fm(q.q2),'中央値と混同'],[fm(t==='range'?q.q3-q.q1:q.max-q.min),'範囲と四分位範囲の混同'],fm(t==='q1'?q.q3:q.q1),fm(+ans+1),fm(+ans+2)],
 `小さい順に並べて半分に分ける（データ ${n} 個${n%2?'、真ん中の1個はどちらにも入れない':''}）<br>Q1 ＝ ${fm(q.q1)}、Q2 ＝ ${fm(q.q2)}、Q3 ＝ ${fm(q.q3)}<br>${t==='iqr'?`四分位範囲 ＝ Q3 − Q1 ＝ `:t==='range'?`範囲 ＝ 最大 − 最小 ＝ ${q.max} − ${q.min} ＝ `:''}<b>${ans}</b>`,()=>fm(R(1,40))),
 {e:vSteps([{s:zQchips(v),c:`前半（青）・${n%2?'真ん中（赤）・':''}後半（緑）に分ける`},{s:vX([`Q1 ＝ ${fm(q.q1)}`,'　',`Q2 ＝ ${fm(q.q2)}`,'　',`Q3 ＝ ${fm(q.q3)}`]),c:'前半の中央値がQ1、全体がQ2、後半がQ3'},{s:zHako(v,{hl:t==='iqr'?'iqr q1 q3':t==='range'?'range min max':t}),c:'箱ひげ図にするとこう'}])})});

// ===== 図に関する問題集 =====
BVIZ.zuterm=(q,a)=>{const s=q+a;if(/3組の辺/.test(s))return zCong('sss');if(/間の角/.test(s))return zCong('sas');if(/両端の角/.test(s))return zCong('asa');
 for(const k of['正方形','ひし形','長方形'])if(s.includes(k))return zQuads(k);if(/等積|面積が等しい|底辺/.test(s))return zToseki();if(/平行四辺形/.test(s))return zPgram(65,{diag:/対角線/.test(s)});if(/二等辺/.test(s))return zIso(40,{x:'top',reveal:true});
 if(/箱ひげ|四分位/.test(s))return zHako([3,5,6,8,9,11,12,15,18],{hl:/範囲/.test(s)?'iqr':''});if(/確率/.test(s))return vSteps([{s:vChips([1,2,3,4,5,6].map(n=>[n,'k'])),c:'確率は 0 以上 1 以下の数'}]);return null};
// ===== 三角形の合同条件（4章 図形の調べ方） =====
const GOJO={sss:'3組の辺がそれぞれ等しい',sas:'2組の辺とその間の角がそれぞれ等しい',asa:'1組の辺とその両端の角がそれぞれ等しい'};
const rtPair=kind=>{const tri=(o,fl)=>{const P=fl?[[o+110,40],[o+110,140],[o+10,140]]:[[o+10,40],[o+10,140],[o+110,140]];return`<path d="M${P.map(p=>p.join(' ')).join('L')}Z" fill="var(--c,#ffd23f)" fill-opacity=".3" stroke="currentColor" stroke-width="2.2"/><rect x="${fl?o+98:o+10}" y="128" width="12" height="12" fill="none" stroke="currentColor"/>`+`<line x1="${fl?o+110:o+10}" y1="40" x2="${fl?o+10:o+110}" y2="140" stroke="var(--c2,#ff3b5c)" stroke-width="4"/>`+(kind==='hl'?`<line x1="${o+10+(fl?100:0)-4}" y1="88" x2="${o+10+(fl?100:0)+4}" y2="92" stroke="var(--c2,#ff3b5c)" stroke-width="3"/><line x1="${o+(fl?100:0)+6}" y1="${fl?90:90}" x2="${o+(fl?100:0)+14}" y2="94" stroke="currentColor" stroke-width="2.2"/>`:`<path d="M${fl?o+86:o+34} 140 A24 24 0 0 ${fl?1:0} ${fl?o+90:o+30} ${fl?128:128}" fill="none" stroke="var(--c2,#ff3b5c)" stroke-width="2.5"/>`)};
 return vS(260,160,tri(0,false)+tri(140,true)+vT(130,155,kind==='hl'?'斜辺と他の1辺':'斜辺と1つの鋭角','text-anchor="middle" font-size="12" font-weight="800" fill="currentColor"'),'直角三角形の合同')};
deck('godo','三角形の合同条件',[
 ...Object.entries(GOJO).map(([k,t])=>['g'+k,()=>V(Q(L('印のついた辺・角が等しいとき、使える合同条件は？'),t,Object.values(GOJO).filter(x=>x!==t).concat(['3組の角がそれぞれ等しい']).map(x=>/3組の角/.test(x)?[x,'形が同じでも大きさがちがうかも']:x),`<b>${t}</b>`),{q:zCong(k,1),e:vSteps([{s:zCong(k),c:'同じ印の場所を、対応する順に確かめる'}])})]),
 ['gaaa',()=>V(Q(L('「3組の角がそれぞれ等しい」2つの三角形は、必ず合同といえる？'),'いえない（相似だが大きさがちがうことがある）',['いえる','直角三角形ならいえる','二等辺三角形ならいえる'],'角だけでは大きさが決まらない → 合同条件ではない（3年で学ぶ相似の条件）'),{e:vSteps([{s:zCong('sss'),c:'合同条件には、必ず「辺」が入っている'}])})],
 ['ghl',()=>V(Q(L('直角三角形の合同条件として正しいものは？'),'斜辺と他の1辺がそれぞれ等しい',['2つの鋭角がそれぞれ等しい','直角をはさむ1辺が等しい','斜辺だけが等しい'],'直角三角形の合同条件：①斜辺と1つの鋭角 ②<b>斜辺と他の1辺</b>'),{e:vSteps([{s:rtPair('hl'),c:'② 斜辺と他の1辺がそれぞれ等しい'},{s:rtPair('ha'),c:'① 斜辺と1つの鋭角がそれぞれ等しい'}])})],
 ['gha',()=>V(Q(L('2つの直角三角形で、斜辺と1つの鋭角がそれぞれ等しい。合同といえる？'),'いえる（斜辺と1つの鋭角）',['いえない','斜辺の長さもわからないといえない','鋭角が2つ必要'],'直角三角形の合同条件の1つ → <b>合同</b>'),{q:rtPair('ha'),e:vSteps([{s:rtPair('ha'),c:'残りの角も自動的に等しくなる → 1組の辺とその両端の角と同じこと'}])})],
 ['gord',()=>V(Q(L('証明のとちゅう：「△ABC と △DEF で、AB＝DE、BC＝EF、∠B＝∠E」。使う合同条件は？'),GOJO.sas,[GOJO.sss,GOJO.asa,'斜辺と他の1辺がそれぞれ等しい'],'∠B は辺 AB と BC の<b>間の角</b> → 2組の辺とその間の角'),{e:vSteps([{s:zCong('sas'),c:'角が2辺の「間」にあるかを必ず確かめる'}])})]]);
// ===== 平行四辺形になるための条件（5章 図形の性質と証明） =====
const PJ=[['2組の向かい合う辺がそれぞれ平行','定義'],['2組の向かい合う辺がそれぞれ等しい','条件'],['2組の向かい合う角がそれぞれ等しい','条件'],['対角線がそれぞれの中点で交わる','条件'],['1組の向かい合う辺が平行でその長さが等しい','条件']];
const PNG=[['AD∥BC、AB＝DC','等脚台形のこともある'],['AB＝AD、CB＝CD','たこ形のこともある'],['∠A＝∠B','台形のこともある'],['AC⊥BD','ひし形とは限らない']];
deck('pg-jouken','平行四辺形になるための条件',[
 ...PJ.map(([t,k],i)=>['pj'+i,()=>V(Q(L(`四角形が「${t}」とき、平行四辺形といえる？`),'いえる',['いえない','長方形のときだけ','正方形のときだけ'],`${k==='定義'?'これは平行四辺形の<b>定義</b>':'平行四辺形になるための<b>条件</b>の1つ'}`),{e:vSteps([{s:zPgram(60,{diag:i===3}),c:`平行四辺形になる5つの条件（定義をふくむ）`},{s:vChips(PJ.map(([x],j)=>[x,j===i?'r a-pop':'k']),'lab col'),c:'この5つのどれかが言えれば平行四辺形'}])})]),
 ...PNG.map(([t,why],i)=>['pn'+i,()=>V(Q(L(`四角形 ABCD で ${t} のとき、必ず平行四辺形といえる？`),'いえない',['いえる','対角線が等しければいえる','長方形ならいえる'],`${why} → 平行四辺形とは<b>いえない</b>`),{e:vSteps([{s:vChips(PJ.map(([x])=>[x,'k']),'lab col'),c:`${t} は、この5つのどれにも当てはまらない（${why}）`}])})]),
 ['pjs',()=>V(Q(L('四角形 ABCD で AB∥DC、AB＝DC。平行四辺形であることを示す条件は？'),PJ[4][0],PJ.slice(0,4).map(x=>x[0]).filter((_,j)=>j!==0).slice(0,3),'1組の向かい合う辺について「平行」と「長さが等しい」が言えている'),{e:vSteps([{s:zPgram(65),c:'AB と DC：平行で長さも等しい → 平行四辺形'}])})]]);
// ===== 文字式で説明する（1章 式の計算） =====
const SE=[
 ['連続する3つの整数の和が3の倍数になることを説明する。真ん中の整数を n とすると、和は？','3n',['3n ＋ 3','n ＋ 3','3n ＋ 1'],'(n−1)＋n＋(n＋1)＝<b>3n</b> → 3×(整数) なので3の倍数'],
 ['2けたの自然数と、その十の位と一の位を入れかえた数の和。十の位を a、一の位を b とすると？','11(a＋b)',['10(a＋b)','2(a＋b)','11ab'],'(10a＋b)＋(10b＋a)＝11a＋11b＝<b>11(a＋b)</b> → 11の倍数'],
 ['2けたの自然数から、十の位と一の位を入れかえた数をひいた差。十の位 a、一の位 b とすると？','9(a−b)',['11(a−b)','9(a＋b)','10(a−b)'],'(10a＋b)−(10b＋a)＝9a−9b＝<b>9(a−b)</b> → 9の倍数'],
 ['m, n を整数とする。偶数と奇数を文字で表した組み合わせとして正しいのは？','偶数 2m、奇数 2n＋1',['偶数 m＋2、奇数 n＋1','偶数 2m、奇数 2m＋1（同じ文字）','偶数 2m、奇数 n＋1'],'偶数は 2×(整数)、奇数は 2×(整数)＋1。別々の数なら<b>別の文字</b>を使う'],
 ['偶数と奇数の和を 2m＋(2n＋1) と表した。式を変形すると？','2(m＋n)＋1',['2(m＋n)','2(m＋n＋1)','m＋n＋1'],'2m＋2n＋1＝<b>2(m＋n)＋1</b> → 2×(整数)＋1 なので奇数'],
 ['連続する2つの偶数の和は4の倍数ではない。n を整数として、2n と 2n＋2 の和は？','4n＋2',['4n＋4','4n','2n＋2'],'2n＋(2n＋2)＝<b>4n＋2</b>＝4n＋2 → 4でわると2あまる'],
 ['奇数どうしの和が偶数になる。(2m＋1)＋(2n＋1) を変形すると？','2(m＋n＋1)',['2(m＋n)＋1','2(m＋n)','m＋n＋1'],'2m＋2n＋2＝<b>2(m＋n＋1)</b> → 2×(整数) なので偶数'],
 ['半径 r の円の周りに幅 a の道がある。道のまん中を通る円周の長さを ℓ とすると、道の面積 S は？','S ＝ aℓ',['S ＝ 2aℓ','S ＝ πaℓ','S ＝ aℓ²'],'S＝π(r＋a)²−πr²＝πa(2r＋a)、ℓ＝2π(r＋a/2)＝π(2r＋a) → <b>S＝aℓ</b>（3年でも使う）']];
deck('setsumei','文字式で説明する',SE.map(([q,a,w,e],i)=>['s'+i,()=>V(Q(L(q),a,w,e),{e:vSteps([{s:vX([[a.replace(/、/g,'　'),'big']]),c:'① 文字で表す → ② 計算する → ③ 「○×(整数)」の形にして結論'}])})]));
