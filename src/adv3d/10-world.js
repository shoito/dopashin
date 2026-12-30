// 島をつくる：地形・海・空・草木・灯り・コイン・足場。画像ファイルは使わず、すべて計算で作る
const GN=160,CS=WS/GN;
const vn=(()=>{const r=seedR(77),p=new Float32Array(4096).map(()=>r()),h=(x,y)=>p[(Math.imul(x,73856093)^Math.imul(y,19349663))&4095];
 return(x,y)=>{const xi=floor(x),yi=floor(y),u=sm(x-xi),v=sm(y-yi);return lerp(lerp(h(xi,yi),h(xi+1,yi),u),lerp(h(xi,yi+1),h(xi+1,yi+1),u),v)}})();
function hBase(x,z){if(STG.m)x=-x;let h;if(STG.i){h=rise(LAY.land(x,z),x,z);if(LAY.river){const d=segD(x,z,LAY.river)+(vn(x*.1+3,z*.1)-.5)*2;h=lerp(h,-2.6,sm((8.5-d)/5.5))}if(LAY.ice){const[a,b,c,e]=LAY.ice,d=hypot((x-a)/c,(z-b)/e);h=lerp(h,1.35,sm((1.3-d)/.25))}for(const[a,b,c,s]of LAY.hills)h+=clamp(h+3,0,1)*c*exp(-((x-a)**2+(z-b)**2)/(2*s*s));return h}
 const zz=(z+6)*.9,a=atan2(zz,x),r=hypot(x,zz),R=76+4*sin(a*3+1.3)+3*sin(a*5-.7)+2*sin(a*8+2),L=sm((R-r)/20);
 h=-4+L*5.7+L*(vn(x*.05+9,z*.05+3)-.45)*2.2+L*(vn(x*.16,z*.16)-.5)*.5;for(const[a,b,c,s]of LAY.hills)h+=L*c*exp(-((x-a)**2+(z-b)**2)/(2*s*s));return h}
function hRaw(x,z){let h=hBase(x,z);for(const f of FLATS){const d=hypot(x-f.x,z-f.z);if(d<f.r+f.b)h=lerp(h,f.h,sm(1-(d-f.r)/f.b))}
 const e=hypot((x-LAKE.x)/LAKE.ax,(z-LAKE.z)/LAKE.az);if(e<1.3)h=lerp(h,-2.6,sm((1.24-e)/.34));return h}
const HG=new Float32Array((GN+1)*(GN+1));function gridH(){for(let j=0;j<=GN;j++)for(let i=0;i<=GN;i++)HG[j*(GN+1)+i]=hRaw(-WS/2+i*CS,-WS/2+j*CS)}
function H(x,z){const u=(x+WS/2)/CS,v=(z+WS/2)/CS;if(u<0||v<0||u>=GN||v>=GN)return-5;const i=floor(u),j=floor(v),a=u-i,b=v-j,k=j*(GN+1)+i;return lerp(lerp(HG[k],HG[k+1],a),lerp(HG[k+GN+1],HG[k+GN+2],a),b)}
const slope=(x,z)=>hypot(H(x+.7,z)-H(x-.7,z),H(x,z+.7)-H(x,z-.7))/1.4;
function pathD(x,z){let d=99;for(let i=0;i<PATH.length-1;i++){const[ax,az]=PATH[i],[bx,bz]=PATH[i+1],vx=bx-ax,vz=bz-az,t=clamp(((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz),0,1);d=min(d,hypot(x-ax-vx*t,z-az-vz*t))}return d}
const inLake=(x,z,k=1.2)=>hypot((x-LAKE.x)/LAKE.ax,(z-LAKE.z)/LAKE.az)<k,inField=(x,z,m=0)=>max(abs(x-FIELD.x),abs(z-FIELD.z))<6.5*FIELD.u+m;

let scene,world;
function makeWorld(q){// q: 画質（0=軽い 1=ふつう 2=きれい）
 const mf=STG.m?-1:1,LK=LOOK,W={plat:[],pads:[],coins:[],stars:[],lan:[],upd:[]};world=W;const R=seedR(20261223),A=(a,b)=>a+R()*(b-a);
 // ---- 地面 ----
 {const n=GN+1,P=new Float32Array(n*n*3),C=new Float32Array(n*n*3),E=new Float32Array(n*n),I=[],c=new Color(),c2=new Color(),T=LK.land,mx=(h,t)=>c.lerp(c2.set(h),clamp(t,0,1));
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*n+i,x=-WS/2+i*CS,z=-WS/2+j*CS,h=HG[k],s=slope(x,z),nz=vn(x*.11+4,z*.11),n2=vn(x*.5,z*.5);P[k*3]=x;P[k*3+1]=h;P[k*3+2]=z;
   c.set(T[0]);mx(T[1],nz*1.1-.1);mx(T[2],(n2-.62)*1.8);mx(T[3],sm((1.35-h)/.5));mx(T[4],sm((.12-h)/.5));mx(T[5],sm((h-13)/8)*.7);mx(T[6],sm((s-.75)/.35));mx(T[7],sm((s-1.2)/.6)*n2);
   if(iceAt(x,z)){mx('#a8e2ff',1);mx('#e8fbff',sm((n2-.55)*3)*.7);mx('#6fc0ee',sm((nz-.5)*2)*.5)}
   if(h>1)mx(T[8],sm((1.9-pathD(x,z))/.9)*(iceAt(x,z)?.25:.9));const ad=hypot(x-ARENA.x,z-ARENA.z);mx(T[9],sm((ARENA.r+1-ad)/1.5));mx(T[10],sm(1-abs(ad-ARENA.r*.62)/.8)*.8);
   // 溶岩：黒い岩の割れ目が、色のない島でも赤く光る
   if(LK.lava)mx(T[7],sm((h-5)/6)*.85);
   if(LK.lava&&h>2.2&&s>.12&&ad>ARENA.r+1&&pathD(x,z)>2.6&&!inField(x,z,1.5)){const v=1-abs(vn(x*.075+3,z*.075+8)-.5)*2,w=sm((v-.9)/.06)*sm((s-.1)/.25);if(w>.05){mx('#2e262c',w);const e=sm((v-.95)/.035)*w;mx('#ff6a1c',e);E[k]=e*.9}}
   C[k*3]=c.r;C[k*3+1]=c.g;C[k*3+2]=c.b}
  for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){const k=j*n+i;if(max(HG[k],HG[k+1],HG[k+n],HG[k+n+1])<-3.6)continue;I.push(k,k+n,k+1,k+1,k+n,k+n+1)}
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(P,3));g.setAttribute('color',new BufferAttribute(C,3));g.setAttribute('glow',new BufferAttribute(E,1));g.setIndex(I);g.computeVertexNormals();
  const m=new Mesh(g,landMat());m.receiveShadow=true;scene.add(m);W.ground=m}
 // ---- 海 ----
 {const b=new Uint8Array(MN*MN);for(let j=0;j<MN;j++)for(let i=0;i<MN;i++)b[j*MN+i]=clamp((H((i+.5)/MN*WS-WS/2,(j+.5)/MN*WS-WS/2)+6)/16*255,0,255);const t=new DataTexture(b,MN,MN,RedFormat,UnsignedByteType);t.minFilter=t.magFilter=LinearFilter;t.needsUpdate=true;
  const u={...U,uH:{value:t},uDeep:{value:new Color(LK.sea[0])},uShal:{value:new Color(LK.sea[1])},uFoam:{value:new Color('#ffffff')},uFogC:{value:new Color()},uFog:{value:new Vector2(90,300)},uLt:{value:1}};W.sea=u;
  const m=new Mesh(new PlaneGeometry(900,900).rotateX(-PI/2),new ShaderMaterial({uniforms:u,vertexShader:'varying vec3 vWp;void main(){vec4 w=modelMatrix*vec4(position,1.);vWp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:`varying vec3 vWp;uniform float uT,uProg,uLt;uniform sampler2D uMask,uH;uniform vec3 uDeep,uShal,uFoam,uFogC,uTint;uniform vec2 uFog;uniform vec4 uWv[3];uniform vec3 uWc[3];
void main(){vec2 uv=vWp.xz/${WS.toFixed(1)}+.5;float ib=step(max(abs(vWp.x),abs(vWp.z)),${(WS/2-1).toFixed(1)});float h=mix(-5.5,texture2D(uH,uv).r*16.-6.,ib),d=-h;
float n=sin(vWp.x*.33+uT*.9)*sin(vWp.z*.29-uT*.7)+.5*sin((vWp.x+vWp.z)*.61+uT*1.3);
vec3 c=mix(uShal,uDeep,smoothstep(.1,4.4,d+n*.3));
float f=smoothstep(.5,.16,d+n*.07)+.7*smoothstep(.13,.02,abs(d-1.05-.35*sin(uT*.8+vWp.x*.09+vWp.z*.07)-n*.1));
float sp=pow(max(0.,sin(vWp.x*1.3+uT*1.1+n)*sin(vWp.z*1.5-uT*1.4)),24.);
float ds=length(vWp-cameraPosition);c=mix(c,uFoam,clamp(f,0.,1.)*.85*smoothstep(260.,90.,ds)+0.)+sp*.5*smoothstep(95.,25.,ds);c*=uLt;
float m=max(ib*texture2D(uMask,uv).r,uProg);float g=dot(c,vec3(.25,.65,.1));c=mix(uTint*(sqrt(g)*.72+.1),c,m);
for(int i=0;i<3;i++){float q=distance(vWp.xz,uWv[i].xy);c+=uWc[i]*uWv[i].w*smoothstep(2.6,0.,abs(q-uWv[i].z))*.8;}
float fd=smoothstep(uFog.x,uFog.y,length(vWp-cameraPosition));gl_FragColor=vec4(mix(c,uFogC,fd),1.);
#include <colorspace_fragment>
}`}));m.position.y=0;scene.add(m)}
 // ---- 空（朝→昼→夕→夜） ----
 {const u={uTop:{value:new Color()},uHor:{value:new Color()},uSun:{value:V3(0,1,0)},uSunC:{value:new Color()},uNight:{value:0},uProg:U.uProg,uT:U.uT,uTint:U.uTint,uMoon:{value:V3(0,.3,-1).normalize()}};W.sky=u;
  const m=new Mesh(new SphereGeometry(420,32,20),new ShaderMaterial({side:BackSide,depthWrite:false,uniforms:u,vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 vD;uniform vec3 uTop,uHor,uSun,uSunC,uTint,uMoon;uniform float uNight,uProg,uT;
float hs(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5453);}
void main(){vec3 d=normalize(vD);float h=max(d.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,h),.7));
float s=max(dot(d,uSun),0.);c+=uSunC*(pow(s,900.)*1.6+pow(s,24.)*.28)*(1.-uNight);
if(uNight>.02){vec3 q=floor(d*150.);float r=hs(q);float st=step(.9965,r)*smoothstep(.02,.3,d.y);c+=st*uNight*(.55+.45*sin(uT*2.+r*900.))*vec3(1.,.97,.86);
float md=distance(d,uMoon);float mo=smoothstep(.085,.08,md);float cr=smoothstep(.074,.08,distance(d,normalize(uMoon+vec3(.042,.03,0.))));c+=uNight*(mo*cr*vec3(1.,.93,.7)*1.1+.22*exp(-md*6.)*vec3(.7,.78,1.));}
float g=dot(c,vec3(.25,.65,.1));c=mix(uTint*(sqrt(g)*.9+.08),c,max(.1+.9*uProg,uNight));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));m.frustumCulled=false;m.renderOrder=-10;scene.add(m);W.skyM=m}
 // ---- 光 ----
 W.sun=new DirectionalLight('#fff',3);W.hemi=new HemisphereLight('#fff','#888',2);scene.add(W.sun,W.sun.target,W.hemi);
 if(q>0){W.sun.castShadow=true;const s=W.sun.shadow;s.mapSize.set(q>1?2048:1024,q>1?2048:1024);const c=s.camera;c.left=c.bottom=-34;c.right=c.top=34;c.near=10;c.far=150;s.bias=-.0006;s.normalBias=.05;s.radius=3}
 scene.fog=new Fog('#fff',90,300);
 // ---- 木・草・花・岩 ----
 const inst=(g,mat,list,{cast=0,recv=1}={})=>{const m=new InstancedMesh(g,mat,list.length);list.forEach((o,i)=>{m.setMatrixAt(i,o.m);if(o.c)m.setColorAt(i,_c.set(o.c))});m.castShadow=!!cast&&q>0;m.receiveShadow=!!recv;m.frustumCulled=false;scene.add(m);return m};
 const free=(x,z,sp,pa)=>{const h=H(x,z);if(h<1.15||slope(x,z)>.62||pathD(x,z)<pa||inLake(x,z,1.35)||inField(x,z,2)||hypot(x-ARENA.x,z-ARENA.z)<ARENA.r+3||hypot(x-LIFT.x,z-LIFT.z)<6||hypot(x-BIGT.x,z-BIGT.z)<5||hypot(x-SPAWN.x,z-SPAWN.z)<11||hypot(x-LAKE.x-LAKE.d*(LAKE.ax+5),z-LAKE.z)<5||hypot(x-FIELD.x-FIELD.d*13,z-FIELD.z)<4.5||iceAt(x,z)||STG.i&&(LAY.mark==='crater'&&hypot(x-BIGT.x,z-BIGT.z)<13||LAY.pads.some(p=>hypot(x-p[0]*mf,z-p[1])<3.4)||(LAY.vents||[]).some(p=>hypot(x-p[0]*mf,z-p[1])<4)||BRG.some(b=>hypot(x-b.x,z-b.z)<3.6)))return false;return SPOTS.every(([a,b])=>hypot(x-a,z-b)>sp)};
 const grad=(a,b,y0,y1)=>(x,y,z,c)=>mixC(a,b,clamp((y-y0)/(y1-y0),0,1),c),jig=jigG;
 const gT=treeGeos(LK.tree);
 const lT=[[],[],[]];for(let k=0,t=0;k<120&&t<4000;t++){const x=A(-64,64),z=A(-78,64);if(!free(x,z,7.2,3.2)||vn(x*.06+30,z*.06)<.42)continue;const s=A(.95,1.7),ty=vn(x*.04,z*.04+50)>.62?1:H(x,z)>5||z<-30?2:R()<.18?2:0;lT[ty].push({m:MX(x,H(x,z)-.1,z,0,A(0,TAU),0,s,s*A(.9,1.2),s),c:'hsl('+A(20,60)+',100%,'+A(90,100)+'%)',x,z,s});k++}
 W.trees=lT.flat();gT.forEach((g,i)=>lT[i].length&&inst(g,landMat({sway:.012,fade:1}),lT[i],{cast:1}));
 {const v=[],nn=[],cc=[];const r=seedR(3);for(let b=0;b<5;b++){const a=r()*TAU,x=(r()-.5)*.36,z=(r()-.5)*.36,h=.34+r()*.34,w=.05+r()*.03,lx=(r()-.5)*.22,lz=(r()-.5)*.22,c=cos(a)*w,s=sin(a)*w;v.push(x-c,0,z-s,x+c,0,z+s,x+lx,h,z+lz);nn.push(0,1,0,0,1,0,0,1,0);for(const h of[LK.grass[0],LK.grass[0],LK.grass[1]]){_c.set(h);cc.push(_c.r,_c.g,_c.b)}}
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(v),3));g.setAttribute('normal',new BufferAttribute(new Float32Array(nn),3));g.setAttribute('color',new BufferAttribute(new Float32Array(cc),3));g.setAttribute('glow',new BufferAttribute(new Float32Array(v.length/3),1));
  const l=[],N=floor([1600,4200,7000][q]*LK.grN);for(let t=0;l.length<N&&t<N*6;t++){const x=A(-66,66),z=A(-80,66),h=H(x,z);if(h<1.35||h>11||slope(x,z)>.7||pathD(x,z)<1.7||inLake(x,z,1.3)||iceAt(x,z)||inField(x,z,.6)||hypot(x-ARENA.x,z-ARENA.z)<ARENA.r+1||vn(x*.12+7,z*.12)<.3)continue;const s=A(.8,1.7);l.push({m:MX(x,h-.03,z,0,A(0,TAU),0,s)})}
  inst(g,landMat({sway:.24,side:DoubleSide}),l)}
 {const v=[],nn=[],cc=[],T=(a,b,c,h)=>{v.push(...a,...b,...c);nn.push(0,1,0,0,1,0,0,1,0);_c.set(h);for(let i=0;i<3;i++)cc.push(_c.r,_c.g,_c.b)};T([-.02,0,0],[.02,0,0],[0,.42,0],'#4c9c3e');for(let p=0;p<5;p++){const a=p/5*TAU,b=a+.5,c=a-.5,r=.2;T([0,.42,0],[cos(c)*r*.62,.47,sin(c)*r*.62],[cos(a)*r,.5,sin(a)*r],'#fff');T([0,.42,0],[cos(a)*r,.5,sin(a)*r],[cos(b)*r*.62,.47,sin(b)*r*.62],'#f4f0ff')}T([.05,.49,0],[-.03,.49,.045],[-.03,.49,-.045],'#ffd23f');
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(v),3));g.setAttribute('normal',new BufferAttribute(new Float32Array(nn),3));g.setAttribute('color',new BufferAttribute(new Float32Array(cc),3));g.setAttribute('glow',new BufferAttribute(new Float32Array(v.length/3),1));
  const l=[],N=floor([500,1100,1800][q]*LK.flN),pal=LK.fl;for(let t=0;l.length<N&&t<N*8;t++){const x=A(-64,64),z=A(-60,64),h=H(x,z);if(h<1.4||h>10||slope(x,z)>.6||pathD(x,z)<1.8||inLake(x,z,1.3)||iceAt(x,z)||inField(x,z,.6)||hypot(x-ARENA.x,z-ARENA.z)<ARENA.r+1||vn(x*.1+70,z*.1)<.44)continue;l.push({m:MX(x,h-.02,z,0,A(0,TAU),0,A(.75,1.35)),c:pal[floor(vn(x*.08,z*.08+20)*5.99+R())%6]})}
  inst(g,landMat({sway:.1,bloom:1,side:DoubleSide}),l)}
 {const g=merge([[jig(ico(1,1),.5,9),MX(0,.25,0,0,0,0,1,.8,1),LK.lava?grad('#3a333c','#6f6268',-.4,1):grad('#7d7a80','#c5c2c4',-.4,1)]]),l=[];for(let t=0;l.length<46&&t<2000;t++){const x=A(-66,66),z=A(-80,68),h=H(x,z);if(h<-.4||iceAt(x,z)||STG.i&&(LAY.mark==='crater'&&hypot(x-BIGT.x,z-BIGT.z)<9||LAY.pads.some(p=>hypot(x-p[0]*mf,z-p[1])<3.4)||BRG.some(b=>hypot(x-b.x,z-b.z)<4)||hypot(x-BIGT.x,z-BIGT.z)<5)||pathD(x,z)<3||inLake(x,z,1.15)||inField(x,z,2)||hypot(x-ARENA.x,z-ARENA.z)<ARENA.r+2||SPOTS.some(([a,b])=>hypot(x-a,z-b)<5.6))continue;l.push({m:MX(x,h-.15,z,A(-.2,.2),A(0,TAU),A(-.2,.2),A(.35,1.25))})}inst(g,landMat({flat:true}),l,{cast:1})}
 // ---- 大桜（目印。色がもどると満開になる） ----
 if(LAY.mark!=='sakura')makeMark(W,q);else{const y=H(BIGT.x,BIGT.z),r=seedR(5),p=[[new LatheGeometry(smooth2([[2.3,-.6],[1.45,.7],[1.05,2.4],[.95,5],[1.1,7.4],[.6,9]],3).map(a=>new Vector2(...a)),9),MX(),(x,y,z,c)=>mixC('#5b3b2c','#8a5f46',sm(y/8)*.6+vn(x*2+5,y*1.2)*.4,c)]];
  for(let i=0;i<5;i++){const a=i/5*TAU+.4;p.push([cyl(.22,.5,5,6),MX(cos(a)*1.9,7.6,sin(a)*1.9,sin(a)*.85,0,-cos(a)*.85),'#6f4a37'])}
  const bl=[[0,11.2,0,3.7],...Array.from({length:7},(_,i)=>{const a=i/7*TAU;return[cos(a)*3.9,8.9+r()*1.1,sin(a)*3.9,2.5+r()*.6]})];for(const[bx,by,bz,s]of bl)p.push([jig(ico(1,2),.13,floor(bx*9+99)),MX(bx,by,bz,0,0,0,s,s*.74,s),(x,y,z,c)=>mixC('#ee6f9f','#ffe3ee',clamp((y-by)/s*.55+.5,0,1),c)]);
  const m=new Mesh(merge(p),landMat({fade:1}));m.position.set(BIGT.x,y,BIGT.z);m.castShadow=q>0;m.receiveShadow=true;scene.add(m);W.plat.push({x:BIGT.x,z:BIGT.z,y:y+13.6,r:2.6},{x:BIGT.x,z:BIGT.z,y:y+10.3,r:5.6,soft:1});W.trunk={x:BIGT.x,z:BIGT.z,r:1.5};
  W.stars.push({id:'sakura',x:BIGT.x,y:y+14.9,z:BIGT.z})}
 // ---- 道の提灯（夜になると順番にともる） ----
 {const pts=[];let acc=0;for(let i=0;i<PATH.length-1;i++){const[ax,az]=PATH[i],[bx,bz]=PATH[i+1],L=hypot(bx-ax,bz-az);for(let d=(8-acc)%8;d<L;d+=8){const t=d/L,s=pts.length%2?1:-1,nx=-(bz-az)/L,nz=(bx-ax)/L;pts.push([lerp(ax,bx,t)+nx*2.7*s,lerp(az,bz,t)+nz*2.7*s,s])}acc=(acc+L)%8}
  if(STG.i)for(let i=pts.length-1;i>=0;i--)if(H(pts[i][0],pts[i][1])<.9)pts.splice(i,1);
  for(let i=0;i<8;i++){const a=i/8*TAU+.39;pts.push([ARENA.x+cos(a)*(ARENA.r-.8),ARENA.z+sin(a)*(ARENA.r-.8),1])}
  const pole=merge([[cyl(.07,.09,2.9,6),MX(0,1.45),'#5b3b2c'],[box(.9,.07,.07),MX(.28,2.75),'#5b3b2c'],[cyl(.02,.02,.25,4),MX(.62,2.62),'#3a2a22']]),lamp=merge([[sph(.3,12,9),MX(.62,2.2,0,0,0,0,1,1.25,1),'#ffffff',1],[cyl(.17,.17,.07,10),MX(.62,2.58),'#333'],[cyl(.17,.17,.07,10),MX(.62,1.82),'#333']]);
  const ls=pts.map(([x,z,s])=>({m:MX(x,H(x,z)-.05,z,0,s>0?PI:0,0)}));inst(pole,landMat({fade:1}),ls,{cast:1});
  W.lamp=new InstancedMesh(lamp,landMat({fade:1}),ls.length);ls.forEach((o,i)=>{W.lamp.setMatrixAt(i,o.m);W.lamp.setColorAt(i,_c.set('#e9e4da'))});W.lamp.frustumCulled=false;scene.add(W.lamp);
  W.lan=pts.map(([x,z,s])=>({px:x,x:x+(s>0?-.62:.62),y:H(x,z)+2.15,z,on:0,ord:hypot(x-SPAWN.x,z-SPAWN.z)}))}
 // ---- 太鼓（ジャンプ台） ----
 {const g=merge([[cyl(1.05,1.05,.75,18),MX(0,.38),grad('#7d2f22','#c2503a',0,.8)],[cyl(1.12,1.12,.12,18),MX(0,.1),'#3b2a25'],[cyl(1.12,1.12,.12,18),MX(0,.7),'#3b2a25'],[cyl(1.02,1.02,.04,18),MX(0,.79),'#fff1cf'],[tor(.42,.09,5,14),MX(0,.8,0,PI/2),'#d94a2b']]);
  for(const[x0,z,p]of LAY.pads){const x=x0*mf;const m=new Mesh(g,landMat());m.position.set(x,H(x,z)-.02,z);m.castShadow=q>0;scene.add(m);W.pads.push({x,z,y:H(x,z)+.8,r:1.15,p,m,t:9})}}
 // ---- 空に浮く島（かくし星への道） ----
 {const isl=(x,y,z,r,mv)=>{x*=mf;const g=merge([[jig(new ConeGeometry(r,r*1.5,9,2),.2,floor(x+z+200)),MX(0,-r*.75-.12,0,PI),grad('#6f6157','#a8937c',-r*1.4,0)],[cyl(r*1.02,r*.94,.34,14),MX(0,-.14),STG.k?grad(LK.land[2],LK.land[1],-.3,0):grad('#4fa644','#93dc58',-.3,0)]]),m=new Mesh(g,landMat());m.position.set(x,y,z);m.castShadow=q>0;m.receiveShadow=true;scene.add(m);const p={x,z,y:y+.03,r:r*.98,m};if(mv)p.mv={ax:mv,w:.7,x0:x};W.plat.push(p)},A0=LAY.isles;
  for(const a of A0)isl(...a);for(const[id,x,y,z]of LAY.stars.slice(1))W.stars.push({id,x:x*mf,y,z});
  // 海の杭（島の南東の小島へ）
  const post=(x,z,y)=>{x*=mf;const m=new Mesh(merge([[cyl(1,1.1,y+3,11),MX(0,-(y+3)/2),grad('#5b3b2c','#a77a52',-3,0)],[cyl(1.06,1.06,.12,11),MX(0,-.05),'#c99b69'],[tor(1.0,.07,5,16),MX(0,-.35,0,PI/2),'#f2e6cf']]),landMat());m.position.set(x,y,z);m.castShadow=q>0;scene.add(m);W.plat.push({x,z,y,r:1.2,m})};
  for(const a of LAY.posts)post(...a);
  // 橋
  if(BRG.length){const P=[];for(const b of BRG){P.push([box(4.4,.16,1.16),MX(b.x,b.y-.08,b.z,0,b.ry),(x,y,z,c)=>mixC('#8a5a3a','#c08a58',vn(x*2,z*2),c)]);for(const s of[-1,1])P.push([box(.16,.8,.16),MX(b.x+cos(b.ry)*2.12*s,b.y+.3,b.z-sin(b.ry)*2.12*s,0,b.ry),'#c2503a'],[box(.12,.12,1.4),MX(b.x+cos(b.ry)*2.12*s,b.y+.72,b.z-sin(b.ry)*2.12*s,0,b.ry),'#c2503a']);W.plat.push({x:b.x,z:b.z,y:b.y,r:b.r})}const m=new Mesh(merge(P),landMat({fade:1}));m.castShadow=q>0;m.receiveShadow=true;scene.add(m)}}
 W.gates=[];const sh=G.api.shr;// ほこらが開くのは、正負の数・座標を習っている数学だけ。ほかの教科では、数字のない飛び石と広場になる
 // ---- 数直線の湖：飛び石 -6〜6 ----
 {const L=LAKE,ps=[];W.stone=[];for(let n=-6;n<=6;n++){const x=L.x+n*L.gap;ps.push([jig(cyl(1,.8,2.6,11),.06,n+40),MX(x,L.y-1.3,L.z),grad('#6b6a73','#d5d0c8',-2,.5)]);W.plat.push({x,z:L.z,y:L.y,r:1.06,stone:n});W.stone.push({n,x,z:L.z})}
  const m=new Mesh(merge(ps),landMat());m.castShadow=q>0;m.receiveShadow=true;scene.add(m);
  const t=canvasTex(1024,512,(c,w,h)=>{c.textAlign='center';c.textBaseline='middle';for(let i=0;i<13;i++){const n=i-6,x=(i%5+.5)*204,y=(floor(i/5)+.5)*170;c.font='900 '+(n<0?104:120)+'px '+FONT;c.lineWidth=16;c.strokeStyle='#fff';c.lineJoin='round';const s=n<0?'−'+-n:n?'＋'+n:'0';c.strokeText(s,x,y);c.fillStyle=n<0?'#2166d1':n?'#d9435a':'#232838';c.fillText(s,x,y)}});
  const g=new BufferGeometry(),v=[],uv=[],nn=[];for(let i=0;i<13;i++){const x=L.x+(i-6)*L.gap,z=L.z,y=L.y+.03,a=.98,b=.82,u0=(i%5)*204/1024,v0=1-floor(i/5)*170/512,u1=u0+204/1024,v1=v0-170/512;for(const[p,q2,u,w]of[[-a,-b,u0,v0],[-a,b,u0,v1],[a,-b,u1,v0],[a,-b,u1,v0],[-a,b,u0,v1],[a,b,u1,v1]]){v.push(x+p,y,z+q2);uv.push(u,w);nn.push(0,1,0)}}
  g.setAttribute('position',new BufferAttribute(new Float32Array(v),3));g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2));g.setAttribute('normal',new BufferAttribute(new Float32Array(nn),3));const lb=new Mesh(g,new MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));lb.renderOrder=2;
  if(sh.lake){scene.add(lb);gate(L.x+L.d*(L.ax+5),L.z,PI/2,'数直線の湖')}}
 // ---- 座標の遺跡：1マス=1 の方眼 ----
 {const F=FIELD,S=13*F.u,t=canvasTex(1024,1024,(c,w)=>{const u=w/13,o=w/2;c.fillStyle='#e9d9b0';c.fillRect(0,0,w,w);for(let i=0;i<13;i++)for(let j=0;j<13;j++)if((i+j)%2){c.fillStyle='#e0cd9d';c.fillRect(i*u,j*u,u,u)}c.strokeStyle='#b99f6b';c.lineWidth=3;for(let k=-6;k<=6;k++){c.beginPath();c.moveTo(o+k*u,0);c.lineTo(o+k*u,w);c.moveTo(0,o+k*u);c.lineTo(w,o+k*u);c.stroke()}
   if(!sh.field){c.lineWidth=26;[['#d9435a',5.2],['#f2b632',3.7],['#2166d1',2.2]].forEach(([s,r])=>{c.strokeStyle=s;c.beginPath();c.arc(o,o,r*u,0,TAU);c.stroke()});c.fillStyle='#d9435a';c.beginPath();c.arc(o,o,u*.8,0,TAU);c.fill();return}
   c.lineWidth=11;c.strokeStyle='#d9435a';c.beginPath();c.moveTo(0,o);c.lineTo(w,o);c.stroke();c.strokeStyle='#2166d1';c.beginPath();c.moveTo(o,w);c.lineTo(o,0);c.stroke();c.textAlign='center';c.textBaseline='middle';c.font='900 33px '+FONT;c.lineWidth=8;c.strokeStyle='#fff6df';for(let k=-6;k<=6;k++){if(!k)continue;const s=k<0?'−'+-k:''+k;c.fillStyle='#b32b43';c.strokeText(s,o+k*u,o+30);c.fillText(s,o+k*u,o+30);c.fillStyle='#184fa8';c.strokeText(s,o-30,o-k*u);c.fillText(s,o-30,o-k*u)}
   c.font='900 54px '+FONT;c.fillStyle='#b32b43';c.strokeText('x',w-26,o-38);c.fillText('x',w-26,o-38);c.fillStyle='#184fa8';c.strokeText('y',o+38,30);c.fillText('y',o+38,30);c.fillStyle='#232838';c.font='900 34px '+FONT;c.strokeText('O',o-30,o+30);c.fillText('O',o-30,o+30)});
  const g=new PlaneGeometry(S,S).rotateX(-PI/2);g.setAttribute('glow',new BufferAttribute(new Float32Array(g.attributes.position.count),1));const c=new Float32Array(g.attributes.position.count*3).fill(1);g.setAttribute('color',new BufferAttribute(c,3));const mt=landMat();mt.map=t;const m=new Mesh(g,mt);m.position.set(F.x,F.h+.05,F.z);m.receiveShadow=true;scene.add(m);
  const e=S/2+.35,ps=[];for(const[x,z,w,d]of[[0,-e,S+1.4,.7],[0,e,S+1.4,.7],[-e,0,.7,S+1.4],[e,0,.7,S+1.4]])ps.push([box(w,.4,d),MX(x,.05,z),'#a99a86']);for(const[x,z]of[[-e,-e],[e,-e],[-e,e],[e,e]])ps.push([cyl(.5,.62,1.6,8),MX(x,.7,z),grad('#8e8272','#d6cab4',0,1.5)],[ico(.42,0),MX(x,1.8,z),'#7ad0d8',.4]);const b=new Mesh(merge(ps),landMat());b.position.set(F.x,F.h,F.z);b.castShadow=q>0;scene.add(b);
  if(sh.field)gate(F.x+F.d*(S/2+2.2),F.z,-PI/2,'座標の遺跡')}
 function gate(x,z,ry,name){const y=H(x,z),t=canvasTex(512,128,(c,w,h)=>{c.fillStyle='#5b3b2c';c.beginPath();c.roundRect?c.roundRect(4,4,w-8,h-8,22):c.rect(4,4,w-8,h-8);c.fill();c.fillStyle='#ffe9b0';c.font='900 66px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText(name,w/2,h/2+4,w-40)});const g=new Group();const m=new Mesh(merge([[cyl(.13,.16,3.4,7),MX(-1.9,1.7),'#7a5236'],[cyl(.13,.16,3.4,7),MX(1.9,1.7),'#7a5236'],[box(4.6,.2,.3),MX(0,3.45),'#8b5f3f']]),landMat({fade:1}));m.castShadow=q>0;g.add(m);for(const k of[0,1]){const s=new Mesh(new PlaneGeometry(3.4,.85),new MeshBasicMaterial({map:t}));s.position.set(0,2.85,k?-.02:.02);s.rotation.y=k*PI;g.add(s)}
  // 水色の光の柱：まだ行っていない「ほこら」の目印
  const b=new Mesh(new CylinderGeometry(1.3,1.3,17,14,1,true),new ShaderMaterial({transparent:true,depthWrite:false,side:DoubleSide,blending:AdditiveBlending,uniforms:{uT:U.uT},vertexShader:'varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float vY;uniform float uT;void main(){gl_FragColor=vec4(vec3(.25,.8,1.)*pow(1.-vY,1.5)*(.34+.08*sin(uT*2.4)),1.);}'}));b.position.y=8.5;b.renderOrder=5;g.add(b);W.gates.push({b,x,z,name});g.position.set(x,y,z);g.rotation.y=ry;scene.add(g)}
 // ---- 風の柱（夜、ボスの山へ） ----
 {const m=new Mesh(new CylinderGeometry(LIFT.r,LIFT.r*.8,20,20,1,true),new ShaderMaterial({transparent:true,depthWrite:false,side:DoubleSide,blending:AdditiveBlending,uniforms:{uT:U.uT,uA:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vU;uniform float uT,uA;void main(){float s=sin(vU.x*37.7+vU.y*7.-uT*2.)*.5+.5;float l=smoothstep(.72,1.,fract(vU.y*2.-uT*1.4+s*.35));float a=(l*.75+.14)*(1.-vU.y)*smoothstep(0.,.05,vU.y);gl_FragColor=vec4(vec3(1.,.86,.5)*a*uA,1.);}'}));m.position.set(LIFT.x,H(LIFT.x,LIFT.z)+10,LIFT.z);m.renderOrder=5;scene.add(m);W.lift=m.material.uniforms.uA;W.upd.push({x:LIFT.x,z:LIFT.z,r:LIFT.r+.4,top:ARENA.h+5.5,on:()=>W.lift.value>.5,v:12})}
 // ---- 風・蒸気の柱：入ると、いつでも上へ運ばれる ----
 for(const[x0,z,r,top]of LAY.vents||[]){const x=x0*mf,h=H(x,z),m=new Mesh(new CylinderGeometry(r*1.25,r*.8,top-h,18,1,true),new ShaderMaterial({transparent:true,depthWrite:false,side:DoubleSide,blending:AdditiveBlending,uniforms:{uT:U.uT},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vU;uniform float uT;void main(){float s=sin(vU.x*37.7+vU.y*9.-uT*2.)*.5+.5;float l=smoothstep(.6,1.,fract(vU.y*3.-uT*.9+s*.3));gl_FragColor=vec4(vec3(.9,.96,1.)*(l*.4+.1)*(1.-vU.y)*smoothstep(0.,.04,vU.y),1.);}'}));m.position.set(x,(top+h)/2,z);m.renderOrder=5;scene.add(m);W.upd.push({x,z,r:r+.3,top,on:()=>!G.night,v:13})}
 // ---- 雲 ----
 {const l=[];for(let i=0;i<13;i++){const a=A(0,TAU),r=A(95,210),y=A(34,66),x=cos(a)*r,z=sin(a)*r;for(let k=0;k<5;k++)l.push({m:MX(x+(k-2)*A(5,8),y+A(-1.5,2.5),z+A(-4,4),0,0,0,A(6,11),A(3.4,5.6),A(5,8))})}W.cloudM=new MeshLambertMaterial({color:'#fff',fog:false});W.cloud=inst(ico(1,1),W.cloudM,l,{recv:0})}
 // ---- コイン ----
 {const C=[],arc=(x0,z0,x1,z1,n,hh=0,y0)=>{x0*=mf;x1*=mf;for(let i=0;i<n;i++){const t=n>1?i/(n-1):0,x=lerp(x0,x1,t),z=lerp(z0,z1,t);C.push([x,(y0??H(x,z))+.95+hh*sin(t*PI),z])}},ring=(x,z,r,n,y)=>{x*=mf;for(let i=0;i<n;i++){const a=i/n*TAU;C.push([x+cos(a)*r,y??H(x+cos(a)*r,z+sin(a)*r)+.95,z+sin(a)*r])}},col=(x,z,y0,n,g=1.6)=>{x*=mf;for(let i=0;i<n;i++)C.push([x,y0+i*g,z])};
  if(STG.i){// 道ぞい・足場・ジャンプ台の上・目印のまわりに置く（ここでは左右を逆にする前の数字）
   const P=LAY.path;for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[c,d]=P[i+1],n=max(3,min(6,floor(hypot(c-a,d-b)/3)));if([.25,.5,.75].every(t=>H(lerp(a,c,t)*mf,lerp(b,d,t))>.9))arc(lerp(a,c,.22),lerp(b,d,.22),lerp(a,c,.72),lerp(b,d,.72),n,i%2?1.4:0)}
   for(let i=0;i<BRG.length;i+=2){const b=BRG[i];C.push([b.x,b.y+.95,b.z])}for(const[x,z]of LAY.pads)col(x,z,H(x*mf,z)+4,6);for(const[x,z,,t]of LAY.vents||[])col(x,z,H(x*mf,z)+4,6,2.6);
   ring(LAY.big[0],LAY.big[1],LAY.mark==='crater'?9:6.4,12);for(const p of[LAY.posts,LAY.isles])for(let i=0;i<p.length;i++)C.push(p===LAY.posts?[p[i][0]*mf,p[i][2]+1,p[i][1]]:[p[i][0]*mf+1,p[i][1]+1,p[i][2]]);
   for(let i=2;i<SPOTS.length;i+=3){const[a,b]=SPOTS[i],[c,d]=SPOTS[(i+4)%SPOTS.length],l=hypot(c-a,d-b);if(l<34&&[.3,.5,.7].every(t=>H(lerp(a,c,t),lerp(b,d,t))>1))arc(lerp(a,c,.3)*mf,lerp(b,d,.3),lerp(a,c,.7)*mf,lerp(b,d,.7),5,1)}
  }else{arc(0,52,0,46,5);arc(3.5,33,5,25,6,1.6);arc(2,12,-3,7,5);arc(-3.5,1,-2,-6,5,1.4);arc(-1.4,-11,0,-17,5);ring(28,-10,7.4,14);ring(-30,-10,3.2,8);col(19.5,-5,H(19.5,-5)+4,7);col(-26,-3,H(-26,-3)+4,6);col(0,28,H(0,28)+3.6,6);col(-47,-6,H(-47,-6)+4,6);col(40,-16,H(40,-16)+4,5);
  arc(17,48,21,52,3,.8);arc(27,55,43,60,5,1,2.2);arc(-54,-20,-59,-28,4,.6,10);ring(48,-28,3,8);arc(-16,13,-16,22,5);arc(24,33,42,33.5,7);arc(-44,-2,-36,1,5);arc(-24,-14,-28,-19,5,1.5);arc(20,-20,28,-24,5);arc(42,2,50,-4,5);arc(8,40,13,38,4);arc(-4,30,-9,26,4);arc(10,10,16,6,4,1.2)}
  const g=merge([[cyl(.34,.34,.1,16),MX(0,0,0,PI/2),'#ffc928',.25],[cyl(.24,.24,.13,14),MX(0,0,0,PI/2),'#ffe68a',.35],[box(.07,.24,.15),MX(),'#f0a500',.2]]),m=charMat();const o=m.onBeforeCompile;m.onBeforeCompile=s=>{o(s);s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ca=uT*3.4+instanceMatrix[3].x*.35+instanceMatrix[3].z*.35;transformed.xz=mat2(cos(ca),-sin(ca),sin(ca),cos(ca))*transformed.xz;transformed.y+=sin(uT*2.6+instanceMatrix[3].x)*.07;').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nfloat cb=uT*3.4+instanceMatrix[3].x*.35+instanceMatrix[3].z*.35;objectNormal.xz=mat2(cos(cb),-sin(cb),sin(cb),cos(cb))*objectNormal.xz;')};m.customProgramCacheKey=()=>'coin';
  W.coinM=new InstancedMesh(g,m,C.length+60);W.coinM.frustumCulled=false;W.coins=[];const zero=MX(0,-99,0,0,0,0,.0001);for(let i=0;i<C.length+60;i++){const c=C[i];W.coins.push({x:c?c[0]:0,y:c?c[1]:-99,z:c?c[2]:0,on:!!c,fly:0});W.coinM.setMatrixAt(i,c?MX(...c):zero)}W.coinN=C.length;scene.add(W.coinM)}
 // ---- かくし星 ----
 {const v=[],T=(a,b,c)=>v.push(...a,...b,...c),P=i=>{const a=i/10*TAU+PI/2,r=i%2?.36:.8;return[cos(a)*r,sin(a)*r,0]};for(let i=0;i<10;i++){T([0,0,.26],P(i),P(i+1));T([0,0,-.26],P(i+1),P(i))}const g0=new BufferGeometry();g0.setAttribute('position',new BufferAttribute(new Float32Array(v),3));g0.computeVertexNormals();
  for(const s of W.stars){s.m=new Mesh(merge([[g0,null,'#ffd23f',.45]]),charMat());s.m.position.set(s.x,s.y,s.z);scene.add(s.m)}}
 return W}

// ---------- 時間（0=朝 .4=昼 .72=夕 1=夜） ----------
const DAY=[[0,'#4aa3ff','#ffeccb','#ffedc9',2.6,'#dcecff','#9db07c',2.1,28,24,30],[.4,'#2486ff','#c4ebff','#fffaf0',3.1,'#e4f1ff','#9fbd7d',2.2,10,46,14],[.74,'#5f55c8','#ff9f63','#ff9a55',2.9,'#ffc9ad','#7d6a86',1.7,-46,15,-10],[1,'#0a1233','#35529c','#bccdff',1.8,'#8ea6ee','#3a4982',2.2,-14,34,-26]];
const _a=new Color(),_b=new Color(),CHL=['#fff6e6','#ffffff','#ffe0c4','#aab6ee'];// キャラクターに当たる光の色
function setDay(t){t=clamp(t,0,1);let i=0;while(i<DAY.length-2&&t>DAY[i+1][0])i++;const a=DAY[i],b=DAY[i+1],k=sm((t-a[0])/(b[0]-a[0])),W=world,mix=(o,n)=>o.copy(_a.set(a[n])).lerp(_b.set(b[n]),k);
 if(LOOK.day){const D=LOOK.day;W.sky.uTop.value.set(D[i][0]).lerp(_b.set(D[i+1][0]),k);W.sky.uHor.value.set(D[i][1]).lerp(_b.set(D[i+1][1]),k)}else{mix(W.sky.uTop.value,1);mix(W.sky.uHor.value,2)}mix(W.sun.color,3);W.sun.intensity=lerp(a[4],b[4],k);mix(W.hemi.color,5);mix(W.hemi.groundColor,6);W.hemi.intensity=lerp(a[7],b[7],k);W.sunD=V3(lerp(a[8],b[8],k),lerp(a[9],b[9],k),lerp(a[10],b[10],k)).normalize();W.sky.uSun.value.copy(W.sunD);W.sky.uSunC.value.copy(W.sun.color);
 U.uChL.value.set(CHL[i]).lerp(_b.set(CHL[i+1]),k);const n=sm((t-.8)/.2);W.sky.uNight.value=n;W.night=n;const p=U.uProg.value,fg=scene.fog.color.copy(W.sky.uHor.value),g=sqrt(fg.r*.25+fg.g*.65+fg.b*.1)*.9+.08;fg.lerp(_a.copy(U.uTint.value).multiplyScalar(g),(1-max(p,n))*.88);U.uNt.value=n;W.sea.uFogC.value.copy(fg);W.sea.uLt.value=lerp(1,.34,n)*lerp(1,.86,sm((t-.5)/.24));
 W.cloudM.color.copy(_a.set('#ffffff')).lerp(_b.copy(W.sky.uHor.value),.25+.4*sm((t-.45)/.3)).multiplyScalar(lerp(1,.5,n));const cg=W.cloudM.color,cl=cg.r*.25+cg.g*.65+cg.b*.1;cg.lerp(_a.copy(U.uTint.value).multiplyScalar(cl),(1-max(p,n))*.95)}
