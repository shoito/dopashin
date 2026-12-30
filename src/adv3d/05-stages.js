// 島の一覧。クリアするたびに次の島へ進む。どの島を出すかは src/engine/adv.js が決め、ここは「地形」と「景色」を用意する
//  地形（LAYS）：陸の形・道・広場・足場・しかけ。景色（LOOKS、15-looks.js）：色・木・空・舞うもの
//  6つの島をクリアしたあとの「まぼろしの島」は、地形・景色・左右の向き・敵の場所を日がわりで組み合わせる
// 地形の数字はメートル。x は右が＋、z は手前が＋。はじめの向きは、道の1本目に合わせる
// 陸 [x, z, 半径]、川 [[x,z]…] は、どちらもなめらかにつなぐ
const landL=(x,z,P)=>{let k=1;for(const[a,b,r]of P)k*=1-sm((r+9-hypot(x-a,z-b))/14);return 1-k},segD=(x,z,L)=>{let d=1e9;for(let i=0;i<L.length-1;i++){const[ax,az]=L[i],[bx,bz]=L[i+1],vx=bx-ax,vz=bz-az,t=clamp(((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz||1),0,1);d=min(d,hypot(x-ax-vx*t,z-az-vz*t))}return d},
rise=(L,x,z)=>-4+L*5.7+L*(vn(x*.05+9,z*.05+3)-.45)*2.2+L*(vn(x*.16,z*.16)-.5)*.5,wob=(x,z)=>(vn(x*.07+40,z*.07+11)-.5)*9,roundL=(x,z,R0,s=0)=>{const a=atan2(z+6,x);return sm((R0+4*sin(a*3+s)+3*sin(a*5-s)-hypot(x,z+6))/20)};
const CRES=[[-26,55],[-6,53],[12,44],[25,28],[29,8],[27,-12],[16,-30],[-2,-42],[-18,-48]],MOMI=[[62,-34],[24,-14],[6,4],[-14,14],[-30,34],[-54,64]],ISLS=[[0,58,15],[-26,34,17],[18,33,16],[46,22,21],[-49,5,18],[-4,6,18],[36,-16,17],[0,-26,11],[0,-52,25]];
const LAYS=[
 // 0 はじまりの島：まんなかの道をまっすぐ、ボスの山へ
 {spots:[[0,40],[15,35],[-10,23],[10,17],[-2,5],[-21,8],[19,3],[38,-1],[-38,6],[-14,-9],[12,-15],[-32,-23],[33,-24],[-50,-13],[52,-9]],
  lake:{x:-40,z:26,d:1},field:{x:34,z:20,d:-1},arena:[0,-46],big:[27,-10],spawn:[0,56],lift:[0,-21],path:[[0,57],[0,44],[5,31],[3,17],[-4,5],[-2,-8],[0,-21]],
  hills:[[27,-10,7,9.5],[-30,-10,4.6,9],[-52,2,2.6,8],[47,-28,3.6,9],[-15,-69,22,9],[15,-71,19,8.5],[0,-76,12,12],[-36,-46,7,10],[36,-48,6.5,10]],mark:'sakura',
  pads:[[19.5,-5,27],[-26,-3,24],[0,28,21],[-47,-6,23],[40,-16,22]],isles:[[-54,9,-20,2.6],[-59,11.4,-28,1.9],[-55,13.6,-36,1.8,5],[-47,15.8,-44,2.7],[49.5,2.2,57,3]],posts:[[21.5,52.2,.9],[27,55,1.2],[32,58.5,1.6],[37.5,60.5,2.1],[43,60,2.6]],stars:['sakura',['sora',-47,17.1,-44],['umi',49.5,3.5,57]]},
 // 1 三日月のビーチ：入り江をぐるっとまわる。灯台は、海の上の足場から
 {land:(x,z)=>max(sm((29-segD(x,z,CRES)+wob(x,z)*.7)/14),landL(x,z,[[-60,34,6]])),
  lake:{x:-17,z:14,d:1},field:{x:33,z:-9,d:-1},arena:[-18,-48],big:[-60,34],spawn:[-24,56],lift:[-13,-23],path:[[-25,57],[-8,52],[8,44],[17,31],[16,14],[13,0],[12,-14],[4,-27],[-13,-23]],
  hills:[[47,20,8,8],[-36,-66,17,9],[-4,-72,19,9],[30,-40,6,8]],mark:'light',
  pads:[[-55,34.5,28],[27,24,24],[24,-28,23],[2,-13,22]],isles:[[40,10.5,34,2.4],[34,12.5,43,1.9],[25,14,49,1.8,4],[14,15.5,55,2.6],[-66,2.2,4,3]],posts:[[-47,43,1.1],[-51.5,39.8,1.4],[-63,23.5,1.2],[-65,17.5,1.5],[-66,11.5,1.9]],stars:[['1a',0,0,0],['1b',14,16.8,55],['1c',-66,3.5,4]]},
 // 2 もみじの谷：川が島をななめに分ける。橋は2本
 {land:(x,z)=>roundL(x,z,76,.4),river:MOMI,bridge:[[23,3,7,-13],[-20,45,-46,27]],
  lake:{x:-15,z:14,d:1},field:{x:29,z:27,d:-1},arena:[-14,-48],big:[-37,-14],spawn:[4,56],lift:[-12,-23],path:[[4,57],[4,44],[9,28],[15,12],[23,3],[7,-13],[-2,-20],[-12,-23]],
  hills:[[59,6,16,10],[-60,12,14,10],[52,-46,10,11],[-32,-68,20,9],[2,-73,20,9],[-48,-40,8,9]],mark:'pagoda',
  pads:[[-29,-15,28],[46,10,25],[-46,2,25],[24,-26,23]],isles:[[52,20,-6,2.6],[46,21.5,-16,1.9],[38,23,-25,1.8,4],[28,24,-33,2.7],[-64,2.2,56,3]],posts:[[-52,47,1.2],[-56,50,1.5],[-59.5,53,1.8]],vents:[[-47,-3,2.2,24],[40,-28,2.2,27]],stars:[['2a',0,0,0],['2b',28,25.3,-33],['2c',-64,3.5,56]]},
 // 3 こおりの島：まんなかの湖がこおっていて、つるつるすべる
 {land:(x,z)=>roundL(x,z,78,2.2),ice:[4,8,25,18],
  lake:{x:-42,z:-10,d:1},field:{x:44,z:26,d:-1},arena:[22,-47],big:[-10,-33],spawn:[-38,46],lift:[21,-22],path:[[-39,47],[-30,34],[-17,21],[3,9],[17,-4],[21,-22]],
  hills:[[-42,-42,10,10],[59,-6,13,9],[-64,18,7,8],[6,-72,19,9],[38,-70,20,9],[56,-40,8,9],[14,50,6,9]],mark:'snow',
  pads:[[-3,-29,28],[14,42,24],[48,-3,24],[-32,-34,24]],isles:[[60,17,8,2.5],[62,18.5,18,1.9],[58,20,28,1.8,4],[52,21,38,2.7],[-52,2.2,72,3]],posts:[[-36,58,1.1],[-40,62.5,1.4],[-44,66.5,1.8]],stars:[['3a',0,0,0],['3b',52,22.3,38],['3c',-52,3.5,72]]},
 // 4 火の山の島：火口に入ると、ふき上げられる。蒸気に乗って飛べる
 {land:(x,z)=>roundL(x,z,79,4),
  lake:{x:-43,z:-36,d:1},field:{x:46,z:10,d:-1},arena:[18,-49],big:[0,8],spawn:[42,48],lift:[17,-24],path:[[43,49],[24,51],[2,48],[-20,42],[-32,24],[-34,6],[-26,-12],[-9,-21],[17,-24]],
  hills:[[0,8,21,12.5],[0,8,-10,3.6],[2,-74,20,9],[34,-74,21,9],[-66,4,8,8],[58,-26,9,9],[-46,46,7,8]],mark:'crater',
  pads:[[-54,8,24],[50,-18,24]],isles:[[-30,22,-4,2.6],[-40,23.5,-12,1.9],[-50,25,-18,1.8,4],[-60,26,-24,2.7],[66,2.2,58,3]],posts:[[49,55,1.1],[54,56.5,1.4],[60,57,1.8]],vents:[[25,27,2.3,29],[-26,8,2.3,28],[4,-14,2.3,27],[-14,34,2.3,26]],stars:[['4a',0,0,0],['4b',-60,27.3,-24],['4c',66,3.5,58]]},
 // 5 星空の群島：小さな島を橋でわたる。体が軽くて、高くとべる
 {land:(x,z)=>landL(x,z,ISLS),link:[[0,1],[0,2],[1,5],[2,5],[2,3],[1,4],[4,5],[5,6],[3,6],[5,7],[6,7]],isls:ISLS,light:1,
  lake:{x:-42,z:-29,d:1},field:{x:46,z:24,d:-1},arena:[0,-52],big:[-52,4],spawn:[0,60],lift:[0,-26],path:[[0,61],[-26,34],[-4,6],[0,-26]],
  hills:[[-14,-74,16,8],[14,-75,17,8]],mark:'crystal',
  pads:[[-42,8,26],[37,-21,24],[-28,41,22]],isles:[[52,13,-14,2.5],[60,15,-6,1.9],[66,16.5,4,1.8,3],[70,18,16,2.7],[24,2.2,70,3],[-22,9,24,2],[14,10,16,2]],posts:[[13,66,1.1],[18,68.5,1.5]],stars:[['5a',0,0,0],['5b',70,19.3,16],['5c',24,3.5,70]]}];
let SPOTS,LAKE,FIELD,ARENA,BIGT,SPAWN,LIFT,PATH,HILLS,FLATS,LAY,LOOK,STG={i:0,m:0,k:0},BRG=[];
// 島を決めて、地形の高さを計算する。s={i:地形, m:左右を逆にする, k:景色, sd:敵の場所のたね（まぼろしの島だけ）}
function setStage(s){STG=s;const f=s.m?-1:1,P=p=>[p[0]*f,...p.slice(1)],L=LAYS[s.i],O=([x,z],o)=>({x:x*f,z,...o});LAY=L;LOOK=LOOKS[s.k];
 LAKE={x:L.lake.x*f,z:L.lake.z,d:L.lake.d*f,ax:20,az:8.5,gap:2.4,y:.62};FIELD={x:L.field.x*f,z:L.field.z,d:L.field.d*f,u:1.6,h:2};ARENA=O(L.arena,{r:17,h:12});BIGT=O(L.big);SPAWN=O(L.spawn);LIFT=O(L.lift,{r:2.6});PATH=L.path.map(P);HILLS=L.hills.map(P);
 FLATS=[{x:SPAWN.x,z:SPAWN.z,r:4,b:4,h:1.5},{x:FIELD.x,z:FIELD.z,r:14.6,b:4.5,h:FIELD.h},{x:LIFT.x,z:LIFT.z,r:3.4,b:3,h:2.2},{x:ARENA.x,z:ARENA.z,r:ARENA.r,b:6,h:ARENA.h}];
 if(s.i)FLATS.push({x:LAKE.x+LAKE.d*26,z:LAKE.z,r:3.4,b:3,h:1.6},{x:FIELD.x+FIELD.d*13.4,z:FIELD.z,r:2.6,b:3,h:2});
 BRG=[];if(L.spots)SPOTS=L.spots.map(P);else{SPOTS=[];gridH()}
 // 橋：陸のはしをさがして、板をならべる
 const br=(ax,az,bx,bz)=>{const D=hypot(bx-ax,bz-az),at=t=>[lerp(ax,bx,t),lerp(az,bz,t)];let a=0,b=1;while(a<1&&H(...at(a))>.8)a+=.4/D;while(b>a&&H(...at(b))>.8)b-=.4/D;if(b-a<.4/D)return;a=max(0,a-1.2/D);b=min(1,b+1.2/D);const n=Math.ceil((b-a)*D/1.3),y0=H(...at(a)),y1=H(...at(b));for(let i=0;i<=n;i++){const t=i/n,[x,z]=at(lerp(a,b,t));BRG.push({x,z,y:lerp(y0,y1,t)+.12+sin(t*PI)*min(.9,n*.07),r:2.35,ry:atan2(bx-ax,bz-az)})}};
 for(const b of L.bridge||[])br(b[0]*f,b[1],b[2]*f,b[3]);for(const[a,b]of L.link||[])br(L.isls[a][0]*f,L.isls[a][1],L.isls[b][0]*f,L.isls[b][1]);
 if(!L.spots)SPOTS=findSpots(s.sd||s.i*31+5);FLATS.unshift(...SPOTS.map(([x,z])=>({x,z,r:4.8,b:4,h:max(1.5,hBase(x,z))})));gridH();
 // 広場をならしたせいで、まわりが急な坂になって行けなくなった場所は使わない
 if(!L.spots){const W=walkable();SPOTS=SPOTS.filter(p=>W(...p))}}
// スタートから歩いて（橋もわたって）行ける場所だけを、2.5m のマスで調べる
function walkable(){const n=80,c=WS/n,ok=new Uint8Array(n*n),at=i=>(i+.5)*c-WS/2,pl=(x,z)=>BRG.some(b=>hypot(b.x-x,b.z-z)<2.1),go=(i,j)=>{const x=at(i),z=at(j);return pl(x,z)||(H(x,z)>.7&&slope(x,z)<.95)},q=[[floor((SPAWN.x+WS/2)/c),floor((SPAWN.z+WS/2)/c)]];ok[q[0][1]*n+q[0][0]]=1;
 while(q.length){const[i,j]=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=i+a,z=j+b;if(x<0||z<0||x>=n||z>=n||ok[z*n+x]||!go(x,z))continue;ok[z*n+x]=1;q.push([x,z])}}
 return(x,z)=>!!ok[clamp(floor((z+WS/2)/c),0,n-1)*n+clamp(floor((x+WS/2)/c),0,n-1)]}
// 敵の場所15か所を、道の近くの平らなところからえらぶ。1か所目は、いつもスタートの目の前
function findSpots(sd){const R=seedR(sd*7919+3),W=walkable(),L=LAY,f=STG.m?-1:1,avoid=[[BIGT.x,BIGT.z,L.mark==='crater'?17:7.5],[ARENA.x,ARENA.z,27],[LIFT.x,LIFT.z,9],[SPAWN.x,SPAWN.z,L.light?10:13],[FIELD.x,FIELD.z,18],[LAKE.x+LAKE.d*25,LAKE.z,8],...L.pads.map(p=>[p[0]*f,p[1],6]),...(L.vents||[]).map(p=>[p[0]*f,p[1],6]),...BRG.map(b=>[b.x,b.z,L.light?3.6:5.6])];
 const cr=L.light?3:4.5,good=(x,z,far)=>pathD(x,z)<far&&H(x,z)>1.2&&slope(x,z)<.45&&W(x,z)&&!inLake(x,z,1.55)&&avoid.every(([a,b,r])=>hypot(x-a,z-b)>r)&&[0,1,2,3,4,5].every(i=>H(x+cos(i*PI/3)*cr,z+sin(i*PI/3)*cr)>.8);
 const[p,q]=PATH,l=hypot(q[0]-p[0],q[1]-p[1]),o=[];let first=null,b=1e9;for(let i=0;i<900;i++){const x=SPAWN.x+(R()-.5)*50,z=SPAWN.z+(R()-.5)*50,d=hypot(x-SPAWN.x,z-SPAWN.z),c=abs(d-16)+hypot((x-SPAWN.x)/d-(q[0]-p[0])/l,(z-SPAWN.z)/d-(q[1]-p[1])/l)*9;if(c<b&&good(x,z,14)){b=c;first=[x,z]}}
 if(first)o.push(first);for(let k=0;k<3&&o.length<15;k++)for(let i=0;i<2500&&o.length<15;i++){const x=(R()-.5)*150,z=(R()-.5)*150;if(good(x,z,30+k*12)&&o.every(s=>hypot(s[0]-x,s[1]-z)>12.5-k*2))o.push([x,z])}
 return o}
const iceAt=(x,z)=>{const c=LAY.ice;return!!c&&hypot((x-(STG.m?-c[0]:c[0]))/c[2],(z-c[1])/c[3])<1};
