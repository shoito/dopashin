// 3Dの冒険「オモイダス島」：小さな道具と、色がもどる絵の具のしくみ
// 考え方：世界の色＝きみの記憶。忘れると色があせ、思い出すと色がもどる（間隔反復を景色にしたもの）
const {WebGLRenderer,Scene,PerspectiveCamera,Mesh,InstancedMesh,MeshLambertMaterial,MeshBasicMaterial,ShaderMaterial,BufferGeometry,BufferAttribute,InstancedBufferAttribute,LatheGeometry,SphereGeometry,CylinderGeometry,ConeGeometry,BoxGeometry,PlaneGeometry,TorusGeometry,IcosahedronGeometry,RingGeometry,CircleGeometry,DirectionalLight,HemisphereLight,Color,Vector2,Vector3,Vector4,Matrix4,Matrix3,Quaternion,Group,CanvasTexture,DataTexture,Sprite,SpriteMaterial,Fog,Points,AdditiveBlending,NormalBlending,DoubleSide,BackSide,FrontSide=0,LinearFilter,RedFormat,UnsignedByteType,PCFShadowMap,SRGBColorSpace,Euler,DynamicDrawUsage}=DOPA3;
const TAU=Math.PI*2,{sin,cos,abs,min,max,hypot,floor,sqrt,PI,atan2,exp}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sm=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},damp=(a,b,k,dt)=>lerp(a,b,1-exp(-k*dt));
const angD=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
const seedR=s=>{s|=0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const V3=(x=0,y=0,z=0)=>new Vector3(x,y,z);
// 位置・回転・大きさの行列
const MX=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new Matrix4().compose(V3(x,y,z),new Quaternion().setFromEuler(new Euler(rx,ry,rz)),V3(sx,sy,sz));

// ---------- 色の絵の具（マスク） ----------
// 島の上から見た 160×160 のマスに「色がもどった度合い」を持ち、地面・草木・海のシェーダーが読む
const WS=200,MN=160;
const maskF=new Float32Array(MN*MN),maskB=new Uint8Array(MN*MN);
const maskT=new DataTexture(maskB,MN,MN,RedFormat,UnsignedByteType);maskT.minFilter=maskT.magFilter=LinearFilter;maskT.needsUpdate=true;
const U={uMask:{value:maskT},uT:{value:0},uWv:{value:[new Vector4(0,0,-99,0),new Vector4(0,0,-99,0),new Vector4(0,0,-99,0)]},uWc:{value:[new Color('#fff'),new Color('#fff'),new Color('#fff')]},uProg:{value:0},uTint:{value:new Color('#dfe6f2')},uHero:{value:new Vector3()},uFoc:{value:new Vector3()},uNt:{value:0},uLit:{value:null}};
// 夜の灯り：提灯がともると、まわりの地面やキャラクターがあたたかい色に照らされる
const litF=new Float32Array(MN*MN),litB=new Uint8Array(MN*MN),litT=new DataTexture(litB,MN,MN,RedFormat,UnsignedByteType);litT.minFilter=litT.magFilter=LinearFilter;litT.needsUpdate=true;U.uLit.value=litT;
function litPaint(x,z,r,v){const c=WS/MN,i0=max(0,floor((x-r+WS/2)/c)),i1=min(MN-1,floor((x+r+WS/2)/c)+1),j0=max(0,floor((z-r+WS/2)/c)),j1=min(MN-1,floor((z+r+WS/2)/c)+1);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const d=hypot((i+.5)*c-WS/2-x,(j+.5)*c-WS/2-z);if(d<r){const k=j*MN+i;litF[k]=min(1,litF[k]+v*(1-d/r)**1.6);litB[k]=litF[k]*255}}litT.needsUpdate=true}
const maskAt=(x,z)=>{const i=clamp(floor((x/WS+.5)*MN),0,MN-1),j=clamp(floor((z/WS+.5)*MN),0,MN-1);return maskF[j*MN+i]};
function maskPaint(x,z,r,lv=1,soft=5){const c=WS/MN,i0=max(0,floor((x-r-soft+WS/2)/c)),i1=min(MN-1,floor((x+r+soft+WS/2)/c)+1),j0=max(0,floor((z-r-soft+WS/2)/c)),j1=min(MN-1,floor((z+r+soft+WS/2)/c)+1);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const d=hypot((i+.5)*c-WS/2-x,(j+.5)*c-WS/2-z),v=lv*sm((r-d)/soft+.5),k=j*MN+i;if(v>maskF[k]){maskF[k]=v;maskB[k]=v*255}}maskT.needsUpdate=true}
function maskClear(){litF.fill(0);litB.fill(0);litT.needsUpdate=true;maskF.fill(0);maskB.fill(0);maskT.needsUpdate=true}
const PAINT_V=`varying vec3 vWp;attribute float glow;varying float vGl;uniform float uT;uniform sampler2D uMask;uniform vec3 uHero;`;
const PAINT_F=`varying vec3 vWp;varying float vGl;uniform float uT;uniform sampler2D uMask,uLit;uniform vec4 uWv[3];uniform vec3 uWc[3];uniform vec3 uTint,uHero,uFoc;uniform float uNt;
float mAt(vec2 p){return texture2D(uMask,p/${WS.toFixed(1)}+.5).r;}
vec3 paintIt(vec3 c,float m){float g=dot(c,vec3(.25,.65,.1));vec3 gr=uTint*(sqrt(g)*.86+.1);return mix(gr,c,m);}
vec3 litAt(vec3 p){return vec3(1.,.58,.22)*texture2D(uLit,p.xz/${WS.toFixed(1)}+.5).r*2.3;}
// 主人公と敵が木や提灯のかげにかくれないように、カメラとの間にあるものを点々にすかす
float seeThru(vec3 p,vec3 b){vec3 a=cameraPosition,d=b+vec3(0.,1.,0.)-a;float t=clamp(dot(p-a,d)/dot(d,d),0.,1.);return smoothstep(.7,2.7,distance(p,a+d*t))+smoothstep(.9,1.,t);}
void fadeIt(vec3 p){float f=min(min(seeThru(p,uHero),seeThru(p,uFoc)),smoothstep(1.2,3.6,distance(p,cameraPosition)));ivec2 q=ivec2(gl_FragCoord.xy)&3;int k=q.x^q.y;if(f<(float(((k&1)<<3)|((q.y&1)<<2)|(((k>>1)&1)<<1)|((q.y>>1)&1))+.5)/16.)discard;}
vec3 waveGlow(vec3 p){vec3 o=vec3(0.);for(int i=0;i<3;i++){float d=distance(p.xz,uWv[i].xy);float w=uWv[i].z;o+=uWc[i]*uWv[i].w*(smoothstep(2.6,0.,abs(d-w))+.35*smoothstep(9.,0.,w-d)*step(d,w));}return o;}`;
const WPOS=`vec4 wp4=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp4=instanceMatrix*wp4;
#endif
wp4=modelMatrix*wp4;vWp=wp4.xyz;vGl=glow;`;
// 島のもの（地面・草木・建物）用：マスクで色がもどり、波が通ると光る。sway=風でゆれる、bloom=色がもどると花が咲く
function landMat({sway=0,bloom=0,flat=false,side,fade=0}={}){const m=new MeshLambertMaterial({vertexColors:true,flatShading:flat});if(side)m.side=side;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+PAINT_V).replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
vec2 ip=instanceMatrix[3].xz;
${bloom?`float bm=smoothstep(.3,.8,texture2D(uMask,ip/${WS.toFixed(1)}+.5).r);transformed*=bm*(1.+.25*sin(bm*3.14159));`:''}
${sway?`float sw=${sway.toFixed(3)}*transformed.y;transformed.x+=sin(uT*1.9+ip.x*.35+ip.y*.21)*sw;transformed.z+=cos(uT*1.5+ip.y*.4)*sw*.6;
vec2 hd=ip-uHero.xz;float hl=length(hd);transformed.xz+=normalize(hd+.001)*smoothstep(1.6,.2,hl)*transformed.y*.7;`:''}
#endif`).replace('#include <project_vertex>','#include <project_vertex>\n'+WPOS);
  if(side)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');// 草や花は、うらから見ても同じ明るさにする
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+PAINT_F).replace('#include <color_fragment>','#include <color_fragment>\n'+(fade?'fadeIt(vWp);':'')+'float pm=max(mAt(vWp.xz),step(.95,vGl));diffuseColor.rgb=paintIt(diffuseColor.rgb,pm);').replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*litAt(vWp);outgoingLight=mix(outgoingLight,diffuseColor.rgb,vGl)+waveGlow(vWp);\n#include <opaque_fragment>')};
 m.customProgramCacheKey=()=>'land'+sway+bloom+flat+!!side+fade;return m}
// キャラクター用：ふちが光る（リムライト）、白くフラッシュ、モヤで灰色になる
function charMat(){const u={uGray:{value:0},uFlash:{value:0},uRim:{value:new Color('#bcd2ff')},uGold:{value:0}},m=new MeshLambertMaterial({vertexColors:true});m.u=u;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+PAINT_V).replace('#include <project_vertex>','#include <project_vertex>\n'+WPOS);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+PAINT_F+'uniform float uGray,uFlash,uGold;uniform vec3 uRim;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=mix(paintIt(diffuseColor.rgb,1.-uGray)*mix(1.,.62,uGray),vec3(1.,.72,.12)*(.35+dot(diffuseColor.rgb,vec3(.9))),uGold*(1.-vGl));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.22,.62),step(.9,vGl)*uGray);').replace('#include <opaque_fragment>',`float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);
outgoingLight+=uRim*rim*.38*(1.-uGray*.6)+diffuseColor.rgb*(litAt(vWp)*.8+uNt*.32);outgoingLight=mix(outgoingLight,diffuseColor.rgb,vGl);outgoingLight=mix(outgoingLight,vec3(1.),uFlash);
#include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>'char';return m}

// ---------- 形をまとめて1つにする ----------
// parts: [ジオメトリ, 行列, 色（'#hex' か (x,y,z)=>'#hex' か Color）, 光る(0〜1)]
const _c=new Color();
function merge(parts){let n=0;const gs=parts.map(([g,m,c,e])=>{const p=g.index?g.toNonIndexed():g.clone();if(m)p.applyMatrix4(m);n+=p.attributes.position.count;return[p,c,e||0]});
 const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),E=new Float32Array(n);let o=0;
 for(const[g,c,e]of gs){const p=g.attributes.position,nn=g.attributes.normal;P.set(p.array.subarray(0,p.count*3),o*3);N.set(nn.array.subarray(0,p.count*3),o*3);
  for(let i=0;i<p.count;i++){if(typeof c==='function')c(p.getX(i),p.getY(i),p.getZ(i),_c,nn.getX(i),nn.getY(i),nn.getZ(i));else _c.set(c);C[(o+i)*3]=_c.r;C[(o+i)*3+1]=_c.g;C[(o+i)*3+2]=_c.b;E[o+i]=e}o+=p.count}
 const r=new BufferGeometry();r.setAttribute('position',new BufferAttribute(P,3));r.setAttribute('normal',new BufferAttribute(N,3));r.setAttribute('color',new BufferAttribute(C,3));r.setAttribute('glow',new BufferAttribute(E,1));return r}
const ico=(r=1,d=1)=>new IcosahedronGeometry(r,d),box=(x,y,z)=>new BoxGeometry(x,y,z),cyl=(a,b,h,s=10,o=false)=>new CylinderGeometry(a,b,h,s,1,o),sph=(r=1,a=14,b=10)=>new SphereGeometry(r,a,b),tor=(r,t,a=6,b=22,arc=TAU)=>new TorusGeometry(r,t,a,b,arc);
// 折れ線の点を、なめらかな曲線にする（Catmull-Rom）
function smooth2(P,k=4){const o=[];for(let i=0;i<P.length-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)];for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}o.push(P[P.length-1]);return o.map(p=>[max(0,p[0]),p[1]])}
const mixC=(a,b,t,o)=>o.set(a).lerp(_c2.set(b),t),_c2=new Color();
// 文字をのせた板（数直線の石・座標の宝さがしなど）
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;return t}
const FONT='"Dela Gothic One","Zen Maru Gothic","Hiragino Maru Gothic ProN","Noto Sans CJK JP",sans-serif';
