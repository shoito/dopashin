/*! three.js r188 | MIT License | Copyright 2010-2026 three.js authors | https://threejs.org */
var DOPA3=(()=>{var lo=Object.defineProperty;var Kh=Object.getOwnPropertyDescriptor;var Qh=Object.getOwnPropertyNames;var jh=Object.prototype.hasOwnProperty;var tu=(i,t)=>{for(var e in t)lo(i,e,{get:t[e],enumerable:!0})},eu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Qh(t))!jh.call(i,s)&&s!==e&&lo(i,s,{get:()=>t[s],enumerable:!(n=Kh(t,s))||n.enumerable});return i};var nu=i=>eu(lo({},"__esModule",{value:!0}),i);var Pg={};tu(Pg,{AdditiveBlending:()=>Bs,BackSide:()=>Se,BoxGeometry:()=>Gn,BufferAttribute:()=>Ue,BufferGeometry:()=>me,CanvasTexture:()=>Ms,CircleGeometry:()=>Ts,Color:()=>Ft,ConeGeometry:()=>As,CylinderGeometry:()=>ki,DataTexture:()=>ii,DirectionalLight:()=>Os,DoubleSide:()=>Ke,DynamicDrawUsage:()=>fl,Euler:()=>on,Fog:()=>us,Group:()=>Cn,HemisphereLight:()=>Ns,IcosahedronGeometry:()=>Es,InstancedBufferAttribute:()=>si,InstancedMesh:()=>xs,LatheGeometry:()=>ws,LinearFilter:()=>Me,Matrix3:()=>Dt,Matrix4:()=>Jt,Mesh:()=>Fe,MeshBasicMaterial:()=>zi,MeshLambertMaterial:()=>Ps,NormalBlending:()=>qn,PCFShadowMap:()=>ai,PerspectiveCamera:()=>De,PlaneGeometry:()=>ri,Points:()=>vs,Quaternion:()=>Je,RedFormat:()=>Wi,RingGeometry:()=>Rs,SRGBColorSpace:()=>Le,Scene:()=>ds,ShaderMaterial:()=>$e,SphereGeometry:()=>Cs,Sprite:()=>gs,SpriteMaterial:()=>Bi,TorusGeometry:()=>Is,UnsignedByteType:()=>Re,Vector2:()=>Tt,Vector3:()=>N,Vector4:()=>Qt,WebGLRenderer:()=>io});var Ac=0,Ho=1,Ec=2;var ai=1,wc=2,Vi=3,Xn=0,Se=1,Ke=2,oi=0,qn=1,Bs=2,Wo=3,Xo=4,Rc=5;var li=100,Cc=101,Ic=102,Pc=103,Lc=104,Dc=200,Nc=201,Uc=202,Fc=203,qo=204,Yo=205,Oc=206,Bc=207,zc=208,kc=209,Gc=210,Vc=211,Hc=212,Wc=213,Xc=214,Pr=0,Lr=1,Dr=2,Li=3,Nr=4,Ur=5,Fr=6,Or=7,ua=0,qc=1,Yc=2,yn=0,Zo=1,Jo=2,$o=3,Ko=4,Qo=5,jo=6,tl=7;var el=300,Dn=301,Yn=302,zs=303,ks=304,Br=1e3,pn=1001,zr=1002,oe=1003,da=1004;var nl=1005;var Me=1006,Zc=1007;var ci=1008;var Re=1009,il=1010,sl=1011,Hi=1012,fa=1013,ln=1014,Ve=1015,cn=1016,pa=1017,ma=1018,hi=1020,rl=35902,al=35899,ol=1021,ll=1022,hn=1023,gn=1026,Mn=1027,Wi=1028,ga=1029,Zn=1030,_a=1031;var xa=1033,Gs=33776,Vs=33777,Hs=33778,Ws=33779,va=35840,ya=35841,Ma=35842,Sa=35843,ba=36196,Ta=37492,Aa=37496,Ea=37488,wa=37489,Xs=37490,Ra=37491,Ca=37808,Ia=37809,Pa=37810,La=37811,Da=37812,Na=37813,Ua=37814,Fa=37815,Oa=37816,Ba=37817,za=37818,ka=37819,Ga=37820,Va=37821,Ha=36492,Wa=36494,Xa=36495,qa=36283,Ya=36284,qs=36285,Za=36286;var ss=2300,kr=2301,Cr=2302,Uo=2303,Fo=2400,Oo=2401,Bo=2402;var Jc=3200;var Ja=0,$c=1,Nn="",Le="srgb",rs="srgb-linear",as="linear",$t="srgb";var Ir=7680;var Kc=519,Qc=512,jc=513,th=514,cl=515,eh=516,nh=517,hl=518,ul=519,dl=35044,fl=35048;var pl="300 es",Ze=2e3,Di=2001;function iu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var su={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(su.Float16Array=Float16Array);function ru(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ih(){let i=os("canvas");return i.style.display="block",i}var ql={},Ni=null;function ls(...i){let t="THREE."+i.shift();Ni?Ni("log",t,...i):console.log(t,...i)}function sh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Lt(...i){i=sh(i);let t="THREE."+i.shift();if(Ni)Ni("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function wt(...i){i=sh(i);let t="THREE."+i.shift();if(Ni)Ni("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mn(...i){let t=i.join(" ");t in ql||(ql[t]=!0,Lt(...i))}function rh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ah={[Pr]:Pr,[Dr]:Fr,[Nr]:Nr,[Li]:Ur,[Lr]:Lr,[Fr]:Dr,[Or]:Or,[Ur]:Li},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var co=Math.PI/180,Gr=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Vt(i,t,e){return Math.max(t,Math.min(e,i))}function au(i,t){return(i%t+t)%t}function ho(i,t,e){return(1-e)*i+e*t}function $a(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ka(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ka(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ka(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vl=class vl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vl.prototype.isVector2=!0;var Tt=vl,Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[a+0],g=r[a+1],_=r[a+2],b=r[a+3];if(m!==b||l!==u||c!==g||h!==_){let p=l*u+c*g+h*_+m*b;p<0&&(u=-u,g=-g,_=-_,b=-b,p=-p);let f=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);f=Math.sin(f*y)/w,o=Math.sin(o*y)/w,l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,m=m*f+b*o}else{l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,m=m*f+b*o;let y=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=y,c*=y,h*=y,m*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],u=r[a+1],g=r[a+2],_=r[a+3];return t[e]=o*_+h*m+l*g-c*u,t[e+1]=l*_+h*u+c*m-o*g,t[e+2]=c*_+h*g+o*u-l*m,t[e+3]=h*_-o*m-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m-u*g*_;break;case"YXZ":this._x=u*h*m+c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m+u*g*_;break;case"ZXY":this._x=u*h*m-c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m-u*g*_;break;case"ZYX":this._x=u*h*m-c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m+u*g*_;break;case"YZX":this._x=u*h*m+c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m-u*g*_;break;case"XZY":this._x=u*h*m-c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m+u*g*_;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=n+o+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>m){let g=2*Math.sqrt(1+n-o-m);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>m){let g=2*Math.sqrt(1+o-n-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yl=class yl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uo.copy(this).projectOnVector(t),this.sub(uo)}reflect(t){return this.sub(uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yl.prototype.isVector3=!0;var N=yl,uo=new N,Yl=new Je,Ml=class Ml{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],g=n[5],_=n[8],b=s[0],p=s[3],f=s[6],y=s[1],w=s[4],T=s[7],E=s[2],S=s[5],d=s[8];return r[0]=a*b+o*y+l*E,r[3]=a*p+o*w+l*S,r[6]=a*f+o*T+l*d,r[1]=c*b+h*y+m*E,r[4]=c*p+h*w+m*S,r[7]=c*f+h*T+m*d,r[2]=u*b+g*y+_*E,r[5]=u*p+g*w+_*S,r[8]=u*f+g*T+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,u=o*l-h*r,g=c*r-a*l,_=e*m+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=m*b,t[1]=(s*c-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=g*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fo.makeScale(t,e)),this}rotate(t){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fo.makeRotation(-t)),this}translate(t,e){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ml.prototype.isMatrix3=!0;var Dt=Ml,fo=new Dt,Zl=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ou(){let i={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$t&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?as:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rs]:{primaries:t,whitePoint:n,transfer:as,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:$t,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var Xt=ou();function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fi,Vr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fi===void 0&&(fi=os("canvas")),fi.width=t.width,fi.height=t.height;let s=fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lu=0,Ui=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(po(s[a].image)):r.push(po(s[a]))}else r=po(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var cu=0,mo=new N,Ne=class i extends _n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pn,s=pn,r=Me,a=ci,o=hn,l=Re,c=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=ui(),this.name="",this.source=new Ui(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mo).x}get height(){return this.source.getSize(mo).y}get depth(){return this.source.getSize(mo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==el)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=el;Ne.DEFAULT_ANISOTROPY=1;var Sl=class Sl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Vt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],g=l[5],_=l[9],b=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-b)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+b)<.1&&Math.abs(_+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,T=(g+1)/2,E=(f+1)/2,S=(h+u)/4,d=(m+b)/4,M=(_+p)/4;return w>T&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=d/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-_)*(p-_)+(m-b)*(m-b)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(m-b)/y,this.z=(u-h)/y,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sl.prototype.isVector4=!0;var Qt=Sl,Hr=class extends _n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ne({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ui(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends Hr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cs=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wr=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ha=class ha{constructor(t,e,n,s,r,a,o,l,c,h,m,u,g,_,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,u,g,_,b,p)}set(t,e,n,s,r,a,o,l,c,h,m,u,g,_,b,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=m,f[14]=u,f[3]=g,f[7]=_,f[11]=b,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ha().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/pi.setFromMatrixColumn(t,0).length(),r=1/pi.setFromMatrixColumn(t,1).length(),a=1/pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*m,_=o*h,b=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=g+_*c,e[5]=u-b*c,e[9]=-o*l,e[2]=b-u*c,e[6]=_+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*m,_=c*h,b=c*m;e[0]=u+b*o,e[4]=_*o-g,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=g*o-_,e[6]=b+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*m,_=c*h,b=c*m;e[0]=u-b*o,e[4]=-a*m,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*m,_=o*h,b=o*m;e[0]=l*h,e[4]=_*c-g,e[8]=u*c+b,e[1]=l*m,e[5]=b*c+u,e[9]=g*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,_=o*l,b=o*c;e[0]=l*h,e[4]=b-u*m,e[8]=_*m+g,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*m+_,e[10]=u-b*m}else if(t.order==="XZY"){let u=a*l,g=a*c,_=o*l,b=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+b,e[5]=a*h,e[9]=g*m-_,e[2]=_*m-g,e[6]=o*h,e[10]=b*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hu,t,uu)}lookAt(t,e,n){let s=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Fn.crossVectors(n,Be),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Fn.crossVectors(n,Be)),Fn.normalize(),Qs.crossVectors(Be,Fn),s[0]=Fn.x,s[4]=Qs.x,s[8]=Be.x,s[1]=Fn.y,s[5]=Qs.y,s[9]=Be.y,s[2]=Fn.z,s[6]=Qs.z,s[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],g=n[13],_=n[2],b=n[6],p=n[10],f=n[14],y=n[3],w=n[7],T=n[11],E=n[15],S=s[0],d=s[4],M=s[8],I=s[12],R=s[1],U=s[5],F=s[9],L=s[13],z=s[2],H=s[6],J=s[10],V=s[14],K=s[3],W=s[7],Q=s[11],gt=s[15];return r[0]=a*S+o*R+l*z+c*K,r[4]=a*d+o*U+l*H+c*W,r[8]=a*M+o*F+l*J+c*Q,r[12]=a*I+o*L+l*V+c*gt,r[1]=h*S+m*R+u*z+g*K,r[5]=h*d+m*U+u*H+g*W,r[9]=h*M+m*F+u*J+g*Q,r[13]=h*I+m*L+u*V+g*gt,r[2]=_*S+b*R+p*z+f*K,r[6]=_*d+b*U+p*H+f*W,r[10]=_*M+b*F+p*J+f*Q,r[14]=_*I+b*L+p*V+f*gt,r[3]=y*S+w*R+T*z+E*K,r[7]=y*d+w*U+T*H+E*W,r[11]=y*M+w*F+T*J+E*Q,r[15]=y*I+w*L+T*V+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],g=t[14],_=t[3],b=t[7],p=t[11],f=t[15],y=l*g-c*u,w=o*g-c*m,T=o*u-l*m,E=a*g-c*h,S=a*u-l*h,d=a*m-o*h;return e*(b*y-p*w+f*T)-n*(_*y-p*E+f*S)+s*(_*w-b*E+f*d)-r*(_*T-b*S+p*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],g=t[11],_=t[12],b=t[13],p=t[14],f=t[15],y=e*o-n*a,w=e*l-s*a,T=e*c-r*a,E=n*l-s*o,S=n*c-r*o,d=s*c-r*l,M=h*b-m*_,I=h*p-u*_,R=h*f-g*_,U=m*p-u*b,F=m*f-g*b,L=u*f-g*p,z=y*L-w*F+T*U+E*R-S*I+d*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*L-l*F+c*U)*H,t[1]=(s*F-n*L-r*U)*H,t[2]=(b*d-p*S+f*E)*H,t[3]=(u*S-m*d-g*E)*H,t[4]=(l*R-a*L-c*I)*H,t[5]=(e*L-s*R+r*I)*H,t[6]=(p*T-_*d-f*w)*H,t[7]=(h*d-u*T+g*w)*H,t[8]=(a*F-o*R+c*M)*H,t[9]=(n*R-e*F-r*M)*H,t[10]=(_*S-b*T+f*y)*H,t[11]=(m*T-h*S-g*y)*H,t[12]=(o*I-a*U-l*M)*H,t[13]=(e*U-n*I+s*M)*H,t[14]=(b*w-_*E-p*y)*H,t[15]=(h*E-m*w+u*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,u=r*c,g=r*h,_=r*m,b=a*h,p=a*m,f=o*m,y=l*c,w=l*h,T=l*m,E=n.x,S=n.y,d=n.z;return s[0]=(1-(b+f))*E,s[1]=(g+T)*E,s[2]=(_-w)*E,s[3]=0,s[4]=(g-T)*S,s[5]=(1-(u+f))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(_+w)*d,s[9]=(p-y)*d,s[10]=(1-(u+b))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=pi.set(s[0],s[1],s[2]).length(),o=pi.set(s[4],s[5],s[6]).length(),l=pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),en.copy(this);let c=1/a,h=1/o,m=1/l;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=m,en.elements[9]*=m,en.elements[10]*=m,e.setFromRotationMatrix(en),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ze,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Ze)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Di)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ze,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Ze)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===Di)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ha.prototype.isMatrix4=!0;var Jt=ha,pi=new N,en=new Jt,hu=new N(0,0,0),uu=new N(1,1,1),Fn=new N,Qs=new N,Be=new N,$l=new Jt,Kl=new Je,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $l.makeRotationFromQuaternion(t),this.setFromRotationMatrix($l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kl.setFromEuler(this),this.setFromQuaternion(Kl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},du=0,Ql=new N,mi=new Je,Tn=new Jt,js=new N,Ji=new N,fu=new N,pu=new Je,jl=new N(1,0,0),tc=new N(0,1,0),ec=new N(0,0,1),nc={type:"added"},mu={type:"removed"},gi={type:"childadded",child:null},go={type:"childremoved",child:null},_o=!0,xo=!0,we=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new on,n=new Je,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Dt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=_o,this.matrixWorldAutoUpdate=xo,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.multiply(mi),this}rotateOnWorldAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.premultiply(mi),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis(tc,t)}rotateZ(t){return this.rotateOnAxis(ec,t)}translateOnAxis(t,e){return Ql.copy(t).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis(tc,t)}translateZ(t){return this.translateOnAxis(ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?js.copy(t):js.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Ji,js,this.up):Tn.lookAt(js,Ji,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),mi.setFromRotationMatrix(Tn),this.quaternion.premultiply(mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nc),gi.child=t,this.dispatchEvent(gi),gi.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mu),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nc),gi.child=t,this.dispatchEvent(gi),gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,t,fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),u=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_o}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_o=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xo=t}};we.DEFAULT_UP=new N(0,1,0);var Cn=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},gu={type:"move"},Fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let p=e.getJointPose(b,n),f=this._getHandJoint(c,b);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=au(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vo(a,r,t+1/3),this.g=vo(a,r,t),this.b=vo(a,r,t-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Xt.workingToColorSpace(Ee.copy(this),t),Math.round(Vt(Ee.r*255,0,255))*65536+Math.round(Vt(Ee.g*255,0,255))*256+Math.round(Vt(Ee.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(Ee.copy(this),e);let n=Ee.r,s=Ee.g,r=Ee.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Le){Xt.workingToColorSpace(Ee.copy(this),t);let e=Ee.r,n=Ee.g,s=Ee.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(nn),this.setHSL(nn.h+t,nn.s+e,nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(nn),t.getHSL(Qn),nn.s===0&&(nn.h=Qn.h),Qn.s===0&&(Qn.h=nn.h);let n=ho(nn.h,Qn.h,e),s=ho(nn.s,Qn.s,e),r=ho(nn.l,Qn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new Ft;Ft.NAMES=ch;var us=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ds=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},sn=new N,An=new N,yo=new N,En=new N,_i=new N,xi=new N,ic=new N,Mo=new N,So=new N,bo=new N,To=new Qt,Ao=new Qt,Eo=new Qt,Oi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),An.subVectors(n,e),yo.subVectors(t,e);let a=sn.dot(sn),o=sn.dot(An),l=sn.dot(yo),c=An.dot(An),h=An.dot(yo),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return To.setScalar(0),Ao.setScalar(0),Eo.setScalar(0),To.fromBufferAttribute(t,e),Ao.fromBufferAttribute(t,n),Eo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(Ao,r.y),a.addScaledVector(Eo,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),An.subVectors(t,e),sn.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),sn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;_i.subVectors(s,n),xi.subVectors(r,n),Mo.subVectors(t,n);let l=_i.dot(Mo),c=xi.dot(Mo);if(l<=0&&c<=0)return e.copy(n);So.subVectors(t,s);let h=_i.dot(So),m=xi.dot(So);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(_i,a);bo.subVectors(t,r);let g=_i.dot(bo),_=xi.dot(bo);if(_>=0&&g<=_)return e.copy(r);let b=g*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(xi,o);let p=h*_-g*m;if(p<=0&&m-h>=0&&g-_>=0)return ic.subVectors(r,s),o=(m-h)/(m-h+(g-_)),e.copy(s).addScaledVector(ic,o);let f=1/(p+b+u);return a=b*f,o=u*f,e.copy(n).addScaledVector(_i,a).addScaledVector(xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($i),er.subVectors(this.max,$i),vi.subVectors(t.a,$i),yi.subVectors(t.b,$i),Mi.subVectors(t.c,$i),!wo(_u,vi,yi,Mi,er)))return!1;On.subVectors(yi,vi),Bn.subVectors(Mi,yi),jn.subVectors(vi,Mi);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-jn.z,jn.y,On.z,0,-On.x,Bn.z,0,-Bn.x,jn.z,0,-jn.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-jn.y,jn.x,0];return wo(e,vi,yi,Mi,er)?(nr.crossVectors(On,Bn),e=[nr.x,nr.y,nr.z],wo(e,vi,yi,Mi,er)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wn=[new N,new N,new N,new N,new N,new N,new N,new N],rn=new N,tr=new xn,vi=new N,yi=new N,Mi=new N,On=new N,Bn=new N,jn=new N,$i=new N,er=new N,nr=new N,ti=new N,_u=[1,0,0,0,1,0,0,0,1];function wo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let o=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var de=new N,ir=new Tt,xu=0,Ue=class extends _n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dl,this.updateRanges=[],this.gpuType=Ve,this.version=0,this._normalizationScale=t!==void 0?Ka(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):oh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lh(t,this.array)}};var fs=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ps=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},vu=new xn,Ki=new N,Ro=new N,Pn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ki.subVectors(t,this.center);let e=Ki.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ki,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ki.copy(t.center).add(Ro)),this.expandByPoint(Ki.copy(t.center).sub(Ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yu=0,Ye=new Jt,Co=new we,Si=new N,ze=new xn,Qi=new xn,dn=new N,sr=new N,rr=new N,me=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?ps:fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return Co.lookAt(t),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(sr.addVectors(this.boundingBox.min,ze.min),rr.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(sr),this.boundingBox.expandByPoint(rr)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qi.setFromBufferAttribute(o),this.morphTargetsRelative?(sr.addVectors(ze.min,Qi.min),rr.addVectors(ze.max,Qi.max),ze.expandByPoint(sr),ze.expandByPoint(rr)):(ze.expandByPoint(Qi.min),ze.expandByPoint(Qi.max))}ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(Si.fromBufferAttribute(t,c),dn.add(Si)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let h=new N,m=new N,u=new N,g=new Tt,_=new Tt,b=new Tt,p=new N,f=new N;function y(I,R,U){c[I]=c[R]=c[U]=1,h.fromBufferAttribute(n,I),m.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,R),b.fromBufferAttribute(r,U),m.sub(h),u.sub(h),_.sub(g),b.sub(g);let F=1/(_.x*b.y-b.x*_.y);isFinite(F)&&(p.copy(m).multiplyScalar(b.y).addScaledVector(u,-_.y).multiplyScalar(F),f.copy(u).multiplyScalar(_.x).addScaledVector(m,-b.x).multiplyScalar(F),o[I].add(p),o[R].add(p),o[U].add(p),l[I].add(f),l[R].add(f),l[U].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let U=w[I],F=U.start,L=U.count;for(let z=F,H=Math.min(t.count,F+L);z<H;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let T=new N,E=new N,S=new N,d=new N;function M(I){S.fromBufferAttribute(s,I),d.copy(S);let R=o[I];T.copy(R),T.sub(S.multiplyScalar(S.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),E.crossVectors(d,R);let F=E.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,F)}for(let I=0,R=n.count;I<R;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,m=new N;if(t)for(let u=0,g=t.count;u<g;u+=3){let _=t.getX(u+0),b=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h),g=0,_=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?g=l[b]*o.data.stride+o.offset:g=l[b]*h;for(let f=0;f<h;f++)u[_++]=c[g++]}return new Ue(u,h,m)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dl,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Pe=new N,ms=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ka(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ls("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ls("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):oh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lh(t,this.data.array)}},Io=new N,Mu=new N,Su=new Dt,an=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Io.subVectors(n,e).cross(Mu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Io),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Su.getNormalMatrix(t),s=this.coplanarPoint(Io).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bu=0,vn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=qn,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new an().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bi=class extends vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bi,ji=new N,Ti=new N,Ai=new N,Ei=new Tt,ts=new Tt,hh=new Jt,ar=new N,es=new N,or=new N,rc=new Tt,Po=new Tt,ac=new Tt,gs=class extends we{constructor(t=new Bi){if(super(),this.isSprite=!0,this.type="Sprite",bi===void 0){bi=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xr(e,5);bi.setIndex([0,1,2,0,2,3]),bi.setAttribute("position",new ms(n,3,0,!1)),bi.setAttribute("uv",new ms(n,2,3,!1))}this.geometry=bi,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ti.setFromMatrixScale(this.matrixWorld),hh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ai.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ti.multiplyScalar(-Ai.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;lr(ar.set(-.5,-.5,0),Ai,a,Ti,s,r),lr(es.set(.5,-.5,0),Ai,a,Ti,s,r),lr(or.set(.5,.5,0),Ai,a,Ti,s,r),rc.set(0,0),Po.set(1,0),ac.set(1,1);let o=t.ray.intersectTriangle(ar,es,or,!1,ji);if(o===null&&(lr(es.set(-.5,.5,0),Ai,a,Ti,s,r),Po.set(0,1),o=t.ray.intersectTriangle(ar,or,es,!1,ji),o===null))return;let l=t.ray.origin.distanceTo(ji);l<t.near||l>t.far||e.push({distance:l,point:ji.clone(),uv:Oi.getInterpolation(ji,ar,es,or,rc,Po,ac,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function lr(i,t,e,n,s,r){Ei.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ts.x=r*Ei.x-s*Ei.y,ts.y=s*Ei.x+r*Ei.y):ts.copy(Ei),i.copy(t),i.x+=ts.x,i.y+=ts.y,i.applyMatrix4(hh)}var Rn=new N,Lo=new N,cr=new N,hr=new N,_s=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lo.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),hr.copy(this.origin).sub(Lo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=hr.dot(this.direction),l=-hr.dot(cr),c=hr.lengthSq(),h=Math.abs(1-a*a),m,u,g,_;if(h>0)if(m=a*l-o,u=a*o-l,_=r*h,m>=0)if(u>=-_)if(u<=_){let b=1/h;m*=b,u*=b,g=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u<=-_?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c):u<=_?(m=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Lo).addScaledVector(cr,u),g}intersectSphere(t,e){if(t.radius<0)return null;Rn.subVectors(t.center,this.origin);let n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,u=t.y-a.y,g=t.z-a.z,_=e.x-a.x,b=e.y-a.y,p=e.z-a.z,f=n.x-a.x,y=n.y-a.y,w=n.z-a.z,T=Math.abs(l),E=Math.abs(c),S=Math.abs(h),d,M,I,R,U,F,L,z,H,J,V,K;if(T>=E&&T>=S?(I=l,F=m,H=_,K=f,l>=0?(d=c,M=h,R=u,U=g,L=b,z=p,J=y,V=w):(d=h,M=c,R=g,U=u,L=p,z=b,J=w,V=y)):E>=S?(I=c,F=u,H=b,K=y,c>=0?(d=h,M=l,R=g,U=m,L=p,z=_,J=w,V=f):(d=l,M=h,R=m,U=g,L=_,z=p,J=f,V=w)):(I=h,F=g,H=p,K=w,h>=0?(d=l,M=c,R=m,U=u,L=_,z=b,J=f,V=y):(d=c,M=l,R=u,U=m,L=b,z=_,J=y,V=f)),I===0)return null;let W=d/I,Q=M/I,gt=1/I,_t=R-W*F,Gt=U-Q*F,Z=L-W*H,ft=z-Q*H,vt=J-W*K,Et=V-Q*K,pt=vt*ft-Et*Z,Ut=_t*Et-Gt*vt,he=Z*Gt-ft*_t;if(s){if(pt<0||Ut<0||he<0)return null}else if((pt<0||Ut<0||he<0)&&(pt>0||Ut>0||he>0))return null;let Rt=pt+Ut+he;if(Rt===0)return null;let Kt=gt*(pt*F+Ut*H+he*K);return(Rt>0?Kt<0:Kt>0)?null:this.at(Kt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},oc=new Jt,ei=new _s,ur=new Pn,lc=new N,dr=new N,fr=new N,pr=new N,cc=new N,hc=new N,uc=new N,mr=new Tt,gr=new Tt,_r=new Tt,Do=new Qt,xr=new Qt,dc=new N,vr=new N,Fe=class extends we{constructor(t=new me,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){xr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&(Do.fromBufferAttribute(a[c],e),o?xr.addScaledVector(Do,m):xr.addScaledVector(Do.sub(n),m))}n.add(xr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(ur.containsPoint(ei.origin)===!1&&(ei.intersectSphere(ur,lc)===null||ei.origin.distanceToSquared(lc)>(t.far-t.near)**2))&&(oc.copy(r).invert(),ei.copy(t.ray).applyMatrix4(oc),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let p=u[_],f=a[p.materialIndex],y=Math.max(p.start,g.start),w=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let T=y,E=w;T<E;T+=3){let S=o.getX(T),d=o.getX(T+1),M=o.getX(T+2);s=yr(this,f,t,n,c,h,m,S,d,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let p=_,f=b;p<f;p+=3){let y=o.getX(p),w=o.getX(p+1),T=o.getX(p+2);s=yr(this,a,t,n,c,h,m,y,w,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let p=u[_],f=a[p.materialIndex],y=Math.max(p.start,g.start),w=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let T=y,E=w;T<E;T+=3){let S=T,d=T+1,M=T+2;s=yr(this,f,t,n,c,h,m,S,d,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let p=_,f=b;p<f;p+=3){let y=p,w=p+1,T=p+2;s=yr(this,a,t,n,c,h,m,y,w,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Tu(i,t,e,n,s,r,a,o){let l;if(t.side===Se?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xn,o),l===null)return null;vr.copy(o),vr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vr);return c<e.near||c>e.far?null:{distance:c,point:vr.clone(),object:i}}function yr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,dr),i.getVertexAttribute("position",l,fr),i.getVertexAttribute("position",c,pr);let h=Tu(i,t,e,n,dr,fr,pr,dc);if(h){let m=new N;Oi.getBarycoord(dc,dr,fr,pr,m),s&&(i.getVertexAttribute("uv",o,mr),i.getVertexAttribute("uv",l,gr),i.getVertexAttribute("uv",c,_r),h.uv=new Tt().addScaledVector(mr,m.x).addScaledVector(gr,m.y).addScaledVector(_r,m.z)),r&&(i.getVertexAttribute("uv1",o,mr),i.getVertexAttribute("uv1",l,gr),i.getVertexAttribute("uv1",c,_r),h.uv1=new Tt().addScaledVector(mr,m.x).addScaledVector(gr,m.y).addScaledVector(_r,m.z)),a&&(i.getVertexAttribute("normal",o,cc),i.getVertexAttribute("normal",l,hc),i.getVertexAttribute("normal",c,uc),h.normal=new N().addScaledVector(cc,m.x).addScaledVector(hc,m.y).addScaledVector(uc,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Oi.getNormal(dr,fr,pr,u.normal),h.face=u,h.barycoord=m}return h}var ii=class extends Ne{constructor(t=null,e=1,n=1,s,r,a,o,l,c=oe,h=oe,m,u){super(null,a,o,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wi=new Jt,fc=new Jt,Mr=[],pc=new xn,Au=new Jt,ns=new Fe,is=new Pn,xs=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Au)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wi),pc.copy(t.boundingBox).applyMatrix4(wi),this.boundingBox.union(pc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wi),is.copy(t.boundingSphere).applyMatrix4(wi),this.boundingSphere.union(is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ns.geometry=this.geometry,ns.material=this.material,ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),is.copy(this.boundingSphere),is.applyMatrix4(n),t.ray.intersectsSphere(is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wi),fc.multiplyMatrices(n,wi),ns.matrixWorld=fc,ns.raycast(t,Mr);for(let a=0,o=Mr.length;a<o;a++){let l=Mr[a];l.instanceId=r,l.object=this,e.push(l)}Mr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(s*this.count),s,this.count,Wi,Ve));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ni=new Pn,Eu=new Tt(.5,.5),Sr=new N,kn=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ze,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],g=r[7],_=r[8],b=r[9],p=r[10],f=r[11],y=r[12],w=r[13],T=r[14],E=r[15];if(s[0].setComponents(c-a,g-h,f-_,E-y).normalize(),s[1].setComponents(c+a,g+h,f+_,E+y).normalize(),s[2].setComponents(c+o,g+m,f+b,E+w).normalize(),s[3].setComponents(c-o,g-m,f-b,E-w).normalize(),n)s[4].setComponents(l,u,p,T).normalize(),s[5].setComponents(c-l,g-u,f-p,E-T).normalize();else if(s[4].setComponents(c-l,g-u,f-p,E-T).normalize(),e===Ze)s[5].setComponents(c+l,g+u,f+p,E+T).normalize();else if(e===Di)s[5].setComponents(l,u,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){ni.center.set(0,0,0);let e=Eu.distanceTo(t.center);return ni.radius=.7071067811865476+e,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sr.x=s.normal.x>0?t.max.x:t.min.x,Sr.y=s.normal.y>0?t.max.y:t.min.y,Sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mc=new Jt,qr=class i{constructor(){this.coordinateSystem=Ze,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new kn),n[s].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new kn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yr=class extends vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gc=new Jt,zo=new _s,br=new Pn,Tr=new N,vs=class extends we{constructor(t=new me,e=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(s),br.radius+=r,t.ray.intersectsSphere(br)===!1)return;gc.copy(s).invert(),zo.copy(t.ray).applyMatrix4(gc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=u,b=g;_<b;_++){let p=c.getX(_);Tr.fromBufferAttribute(m,p),_c(Tr,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),g=Math.min(m.count,a.start+a.count);for(let _=u,b=g;_<b;_++)Tr.fromBufferAttribute(m,_),_c(Tr,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _c(i,t,e,n,s,r,a){let o=zo.distanceSqToPoint(i);if(o<e){let l=new N;zo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ys=class extends Ne{constructor(t=[],e=Dn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ms=class extends Ne{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends Ne{constructor(t,e,n=ln,s,r,a,o=oe,l=oe,c,h=gn,m=1){if(h!==gn&&h!==Mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ui(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ss=class extends Ln{constructor(t,e=ln,n=Dn,s,r,a=oe,o=oe,l,c=gn){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},bs=class extends Ne{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gn=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],u=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(m,2));function _(b,p,f,y,w,T,E,S,d,M,I){let R=T/d,U=E/M,F=T/2,L=E/2,z=S/2,H=d+1,J=M+1,V=0,K=0,W=new N;for(let Q=0;Q<J;Q++){let gt=Q*U-L;for(let _t=0;_t<H;_t++){let Gt=_t*R-F;W[b]=Gt*y,W[p]=gt*w,W[f]=z,c.push(W.x,W.y,W.z),W[b]=0,W[p]=0,W[f]=S>0?1:-1,h.push(W.x,W.y,W.z),m.push(_t/d),m.push(1-Q/M),V+=1}}for(let Q=0;Q<M;Q++)for(let gt=0;gt<d;gt++){let _t=u+gt+H*Q,Gt=u+gt+H*(Q+1),Z=u+(gt+1)+H*(Q+1),ft=u+(gt+1)+H*Q;l.push(_t,Gt,ft),l.push(Gt,Z,ft),K+=6}o.addGroup(g,K,I),g+=K,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ts=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,u=3;m<=e;m++,u+=3){let g=n+m/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ki=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],u=[],g=[],_=0,b=[],p=n/2,f=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(g,2));function y(){let T=new N,E=new N,S=0,d=(e-t)/n;for(let M=0;M<=r;M++){let I=[],R=M/r,U=R*(e-t)+t;for(let F=0;F<=s;F++){let L=F/s,z=L*l+o,H=Math.sin(z),J=Math.cos(z);E.x=U*H,E.y=-R*n+p,E.z=U*J,m.push(E.x,E.y,E.z),T.set(H,d,J).normalize(),u.push(T.x,T.y,T.z),g.push(L,1-R),I.push(_++)}b.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let R=b[I][M],U=b[I+1][M],F=b[I+1][M+1],L=b[I][M+1];(t>0||I!==0)&&(h.push(R,U,L),S+=3),(e>0||I!==r-1)&&(h.push(U,F,L),S+=3)}c.addGroup(f,S,0),f+=S}function w(T){let E=_,S=new Tt,d=new N,M=0,I=T===!0?t:e,R=T===!0?1:-1;for(let F=1;F<=s;F++)m.push(0,p*R,0),u.push(0,R,0),g.push(.5,.5),_++;let U=_;for(let F=0;F<=s;F++){let z=F/s*l+o,H=Math.cos(z),J=Math.sin(z);d.x=I*J,d.y=p*R,d.z=I*H,m.push(d.x,d.y,d.z),u.push(0,R,0),S.x=H*.5+.5,S.y=J*.5*R+.5,g.push(S.x,S.y),_++}for(let F=0;F<s;F++){let L=E+F,z=U+F;T===!0?h.push(z,z+1,L):h.push(z+1,z,L),M+=3}c.addGroup(f,M,T===!0?1:2),f+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class i extends ki{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new N,T=new N,E=new N;for(let S=0;S<e.length;S+=3)g(e[S+0],w),g(e[S+1],T),g(e[S+2],E),l(w,T,E,y)}function l(y,w,T,E){let S=E+1,d=[];for(let M=0;M<=S;M++){d[M]=[];let I=y.clone().lerp(T,M/S),R=w.clone().lerp(T,M/S),U=S-M;for(let F=0;F<=U;F++)F===0&&M===S?d[M][F]=I:d[M][F]=I.clone().lerp(R,F/U)}for(let M=0;M<S;M++)for(let I=0;I<2*(S-M)-1;I++){let R=Math.floor(I/2);I%2===0?(u(d[M][R+1]),u(d[M+1][R]),u(d[M][R])):(u(d[M][R+1]),u(d[M+1][R+1]),u(d[M+1][R]))}}function c(y){let w=new N;for(let T=0;T<r.length;T+=3)w.x=r[T+0],w.y=r[T+1],w.z=r[T+2],w.normalize().multiplyScalar(y),r[T+0]=w.x,r[T+1]=w.y,r[T+2]=w.z}function h(){let y=new N;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let T=p(y)/2/Math.PI+.5,E=f(y)/Math.PI+.5;a.push(T,1-E)}_(),m()}function m(){for(let y=0;y<a.length;y+=6){let w=a[y+0],T=a[y+2],E=a[y+4],S=Math.max(w,T,E),d=Math.min(w,T,E);S>.9&&d<.1&&(w<.2&&(a[y+0]+=1),T<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function g(y,w){let T=y*3;w.x=t[T+0],w.y=t[T+1],w.z=t[T+2]}function _(){let y=new N,w=new N,T=new N,E=new N,S=new Tt,d=new Tt,M=new Tt;for(let I=0,R=0;I<r.length;I+=9,R+=6){y.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),T.set(r[I+6],r[I+7],r[I+8]),S.set(a[R+0],a[R+1]),d.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),E.copy(y).add(w).add(T).divideScalar(3);let U=p(E);b(S,R+0,y,U),b(d,R+2,w,U),b(M,R+4,T,U)}}function b(y,w,T,E){E<0&&y.x===1&&(a[w]=y.x-1),T.x===0&&T.z===0&&(a[w]=E/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Es=class i extends Zr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ws=class i extends me{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Vt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,m=new N,u=new Tt,g=new N,_=new N,b=new N,p=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,g.x=f*1,g.y=-p,g.z=f*0,b.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,g.x=f*1,g.y=-p,g.z=f*0,_.copy(g),g.x+=b.x,g.y+=b.y,g.z+=b.z,g.normalize(),l.push(g.x,g.y,g.z),b.copy(_)}for(let y=0;y<=e;y++){let w=n+y*h*s,T=Math.sin(w),E=Math.cos(w);for(let S=0;S<=t.length-1;S++){m.x=t[S].x*T,m.y=t[S].y,m.z=t[S].x*E,a.push(m.x,m.y,m.z),u.x=y/e,u.y=S/(t.length-1),o.push(u.x,u.y);let d=l[3*S+0]*T,M=l[3*S+1],I=l[3*S+0]*E;c.push(d,M,I)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let T=w+y*t.length,E=T,S=T+t.length,d=T+t.length+1,M=T+1;r.push(E,S,M),r.push(d,M,S)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ri=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,u=e/l,g=[],_=[],b=[],p=[];for(let f=0;f<h;f++){let y=f*u-a;for(let w=0;w<c;w++){let T=w*m-r;_.push(T,-y,0),b.push(0,0,1),p.push(w/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let w=y+c*f,T=y+c*(f+1),E=y+1+c*(f+1),S=y+1+c*f;g.push(w,T,S),g.push(T,E,S)}this.setIndex(g),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(b,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Rs=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],m=t,u=(e-t)/s,g=new N,_=new Tt;for(let b=0;b<=s;b++){for(let p=0;p<=n;p++){let f=r+p/n*a;g.x=m*Math.cos(f),g.y=m*Math.sin(f),l.push(g.x,g.y,g.z),c.push(0,0,1),_.x=(g.x/e+1)/2,_.y=(g.y/e+1)/2,h.push(_.x,_.y)}m+=u}for(let b=0;b<s;b++){let p=b*(n+1);for(let f=0;f<n;f++){let y=f+p,w=y,T=y+n+1,E=y+n+2,S=y+1;o.push(w,T,S),o.push(T,E,S)}}this.setIndex(o),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Cs=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new N,u=new N,g=[],_=[],b=[],p=[];for(let f=0;f<=n;f++){let y=[],w=f/n,T=a+w*o,E=t*Math.cos(T),S=Math.sqrt(t*t-E*E),d=0;f===0&&a===0?d=.5/e:f===n&&l===Math.PI&&(d=-.5/e);for(let M=0;M<=e;M++){let I=M/e,R=s+I*r;m.x=-S*Math.cos(R),m.y=E,m.z=S*Math.sin(R),_.push(m.x,m.y,m.z),u.copy(m).normalize(),b.push(u.x,u.y,u.z),p.push(I+d,1-w),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let w=h[f][y+1],T=h[f][y],E=h[f+1][y],S=h[f+1][y+1];(f!==0||a>0)&&g.push(w,T,S),(f!==n-1||l<Math.PI)&&g.push(T,E,S)}this.setIndex(g),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(b,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Is=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],m=[],u=new N,g=new N,_=new N;for(let b=0;b<=n;b++){let p=a+b/n*o;for(let f=0;f<=s;f++){let y=f/s*r;g.x=(t+e*Math.cos(p))*Math.cos(y),g.y=(t+e*Math.cos(p))*Math.sin(y),g.z=e*Math.sin(p),c.push(g.x,g.y,g.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),_.subVectors(g,u).normalize(),h.push(_.x,_.y,_.z),m.push(f/s),m.push(b/n)}}for(let b=1;b<=n;b++)for(let p=1;p<=s;p++){let f=(s+1)*b+p-1,y=(s+1)*(b-1)+p-1,w=(s+1)*(b-1)+p,T=(s+1)*b+p;l.push(f,y,T),l.push(y,w,T)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function di(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xc(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=di(i[e]);for(let s in n)t[s]=n[s]}return t}function xc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ml(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var uh={clone:di,merge:Ce},Ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ru,this.fragmentShader=Cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=di(t.uniforms),this.uniformsGroups=wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jr=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ps=class extends vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$r=class extends vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kr=class extends vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ri(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ar(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qr=class extends Vn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fo,endingEnd:Fo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oo:r=t,o=2*e-n;break;case Bo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oo:a=t,l=2*n-e;break;case Bo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),b=_*_,p=b*_,f=-u*p+2*u*b-u*_,y=(1+u)*p+(-1.5-2*u)*b+(-.5+u)*_+1,w=(-1-g)*p+(1.5+g)*b+.5*_,T=g*p-g*b;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+y*a[c+E]+w*a[l+E]+T*a[m+E];return r}},jr=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*h;return r}},ta=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ea=class extends Vn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let _=(n-e)/(s-e),b=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*b+a[l+p]*_;return r}let u=o*2,g=t-1;for(let _=0;_!==o;++_){let b=a[c+_],p=a[l+_],f=g*u+_*2,y=m[f],w=m[f+1],T=t*u+_*2,E=h[T],S=h[T+1],d=Pu(n,e,y,E,s);r[_]=dh(d,b,w,S,p)}return r}};function dh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Iu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=dh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Iu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ge=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ri(e,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ri(t.times,Array),values:Ri(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ar(t.settings)&&(n.settings={inTangents:Ri(t.settings.inTangents,Array),outTangents:Ri(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ss:e=this.InterpolantFactoryMethodDiscrete;break;case kr:e=this.InterpolantFactoryMethodLinear;break;case Cr:e=this.InterpolantFactoryMethodSmooth;break;case Uo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ss;case this.InterpolantFactoryMethodLinear:return kr;case this.InterpolantFactoryMethodSmooth:return Cr;case this.InterpolantFactoryMethodBezier:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ar(this.settings)&&(vc(this.settings.inTangents,t),vc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ar(this.settings)&&(yc(this.settings.inTangents,t),yc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ru(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,u=m-n,g=m+n;for(let _=0;_!==n;++_){let b=e[m+_];if(b!==e[u+_]||b!==e[g+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[m+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ar(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ge.prototype.ValueTypeName="";Ge.prototype.TimeBufferType=Float32Array;Ge.prototype.ValueBufferType=Float32Array;Ge.prototype.DefaultInterpolation=kr;var Hn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=ss;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};na.prototype.ValueTypeName="color";var ia=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};ia.prototype.ValueTypeName="number";var sa=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ls=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}};Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=ss;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="vector";var aa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],_=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fh=new aa,oa=class{constructor(t){this.manager=t!==void 0?t:fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ns=class extends Ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},No=new Jt,Mc=new N,Sc=new N,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Re,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mc),Sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){No.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(No,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Di||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(No)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Er=new N,wr=new Je,fn=new N,Us=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Ze,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Er,wr,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,wr,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Er,wr,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,wr,fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zn=new N,bc=new Tt,Tc=new Tt,De=class extends Us{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,bc,Tc),e.subVectors(Tc,bc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fs=class extends Us{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ko=class extends la{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends Ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new ko}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ci=-90,Ii=1,Gi=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Ci,Ii,t,e);s.layers=this.layers,this.add(s);let r=new De(Ci,Ii,t,e);r.layers=this.layers,this.add(r);let a=new De(Ci,Ii,t,e);a.layers=this.layers,this.add(a);let o=new De(Ci,Ii,t,e);o.layers=this.layers,this.add(o);let l=new De(Ci,Ii,t,e);l.layers=this.layers,this.add(l);let c=new De(Ci,Ii,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ze)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Di)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ca=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gl="\\[\\]\\.:\\/",Lu=new RegExp("["+gl+"]","g"),_l="[^"+gl+"]",Du="[^"+gl.replace("\\.","")+"]",Nu=/((?:WC+[\/:])*)/.source.replace("WC",_l),Uu=/(WCOD+)?/.source.replace("WCOD",Du),Fu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_l),Ou=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_l),Bu=new RegExp("^"+Nu+Uu+Fu+Ou+"$"),zu=["material","materials","bones","map"],Rr=["__proto__","constructor","prototype"],Go=class{constructor(t,e,n){let s=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lu,"")}static parseTrackName(t){let e=Bu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rr.includes(n)||Rr.includes(e.objectIndex)||Rr.includes(s)||Rr.includes(r)){wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=Go;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dg=new Float32Array(1);var bl=class bl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};bl.prototype.isMatrix2=!0;var Vo=bl;function xl(i,t,e,n){let s=ku(n);switch(e){case ol:return i*t;case Wi:return i*t/s.components*s.byteLength;case ga:return i*t/s.components*s.byteLength;case Zn:return i*t*2/s.components*s.byteLength;case _a:return i*t*2/s.components*s.byteLength;case ll:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case xa:return i*t*4/s.components*s.byteLength;case Gs:case Vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hs:case Ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:case Sa:return Math.max(i,16)*Math.max(t,8)/4;case va:case Ma:return Math.max(i,8)*Math.max(t,8)/2;case ba:case Ta:case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Xs:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ha:case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qs:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ku(i){switch(i){case Re:case il:return{byteLength:1,components:1};case Hi:case sl:case cn:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case ln:case fa:case Ve:return{byteLength:4,components:1};case rl:case al:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vu(i){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,m),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let m=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,m);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let b=u[g],p=u[_];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++g,u[g]=p)}u.length=g+1;for(let _=0,b=u.length;_<b;_++){let p=u[_];i.bufferSubData(h,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Hu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,$u=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ku=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ju=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ed=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,id=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Nd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Gd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,df=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,If=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Df=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ff=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Of=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$f=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,np=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ip=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ap=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,op=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,up=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_p=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zt={alphahash_fragment:Hu,alphahash_pars_fragment:Wu,alphamap_fragment:Xu,alphamap_pars_fragment:qu,alphatest_fragment:Yu,alphatest_pars_fragment:Zu,aomap_fragment:Ju,aomap_pars_fragment:$u,batching_pars_vertex:Ku,batching_vertex:Qu,begin_vertex:ju,beginnormal_vertex:td,bsdfs:ed,iridescence_fragment:nd,bumpmap_pars_fragment:id,clipping_planes_fragment:sd,clipping_planes_pars_fragment:rd,clipping_planes_pars_vertex:ad,clipping_planes_vertex:od,color_fragment:ld,color_pars_fragment:cd,color_pars_vertex:hd,color_vertex:ud,common:dd,defaultnormal_vertex:fd,displacementmap_pars_vertex:pd,displacementmap_vertex:md,emissivemap_fragment:gd,emissivemap_pars_fragment:_d,colorspace_fragment:xd,colorspace_pars_fragment:vd,envmap_fragment:yd,envmap_common_pars_fragment:Md,envmap_pars_fragment:Sd,envmap_pars_vertex:bd,envmap_physical_pars_fragment:Nd,envmap_vertex:Td,fog_vertex:Ad,fog_pars_vertex:Ed,fog_fragment:wd,fog_pars_fragment:Rd,gradientmap_pars_fragment:Cd,lightmap_pars_fragment:Id,lights_lambert_fragment:Pd,lights_lambert_pars_fragment:Ld,lights_pars_begin:Dd,lights_toon_fragment:Ud,lights_toon_pars_fragment:Fd,lights_phong_fragment:Od,lights_phong_pars_fragment:Bd,lights_physical_fragment:zd,lights_physical_pars_fragment:kd,lights_fragment_begin:Gd,lights_fragment_maps:Vd,lights_fragment_end:Hd,lightprobes_pars_fragment:Wd,logdepthbuf_fragment:Xd,logdepthbuf_pars_fragment:qd,logdepthbuf_pars_vertex:Yd,logdepthbuf_vertex:Zd,map_fragment:Jd,map_pars_fragment:$d,map_particle_fragment:Kd,map_particle_pars_fragment:Qd,metalnessmap_fragment:jd,metalnessmap_pars_fragment:tf,morphinstance_vertex:ef,morphcolor_vertex:nf,morphnormal_vertex:sf,morphtarget_pars_vertex:rf,morphtarget_vertex:af,normal_fragment_begin:of,normal_fragment_maps:lf,normal_pars_fragment:cf,normal_pars_vertex:hf,normal_vertex:uf,normalmap_pars_fragment:df,clearcoat_normal_fragment_begin:ff,clearcoat_normal_fragment_maps:pf,clearcoat_pars_fragment:mf,iridescence_pars_fragment:gf,opaque_fragment:_f,packing:xf,premultiplied_alpha_fragment:vf,project_vertex:yf,dithering_fragment:Mf,dithering_pars_fragment:Sf,roughnessmap_fragment:bf,roughnessmap_pars_fragment:Tf,shadowmap_pars_fragment:Af,shadowmap_pars_vertex:Ef,shadowmap_vertex:wf,shadowmask_pars_fragment:Rf,skinbase_vertex:Cf,skinning_pars_vertex:If,skinning_vertex:Pf,skinnormal_vertex:Lf,specularmap_fragment:Df,specularmap_pars_fragment:Nf,tonemapping_fragment:Uf,tonemapping_pars_fragment:Ff,transmission_fragment:Of,transmission_pars_fragment:Bf,uv_pars_fragment:zf,uv_pars_vertex:kf,uv_vertex:Gf,worldpos_vertex:Vf,background_vert:Hf,background_frag:Wf,backgroundCube_vert:Xf,backgroundCube_frag:qf,cube_vert:Yf,cube_frag:Zf,depth_vert:Jf,depth_frag:$f,distance_vert:Kf,distance_frag:Qf,equirect_vert:jf,equirect_frag:tp,linedashed_vert:ep,linedashed_frag:np,meshbasic_vert:ip,meshbasic_frag:sp,meshlambert_vert:rp,meshlambert_frag:ap,meshmatcap_vert:op,meshmatcap_frag:lp,meshnormal_vert:cp,meshnormal_frag:hp,meshphong_vert:up,meshphong_frag:dp,meshphysical_vert:fp,meshphysical_frag:pp,meshtoon_vert:mp,meshtoon_frag:gp,points_vert:_p,points_frag:xp,shadow_vert:vp,shadow_frag:yp,sprite_vert:Mp,sprite_frag:Sp},Js=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ys(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Gn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:oi});r.uniforms.tEquirect.value=e;let a=new Fe(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=Me),new Gi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},to=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Gi(1,10,null),this._boxMesh=new Fe(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Dn||t.mapping===Yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ph(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eo(i,t,e){return new Js(i,{minFilter:ci,generateMipmaps:t,type:cn,colorSpace:rs,depthBuffer:e})}function qi(i,t,e){return new $e({name:i,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:Se,blending:oi,depthTest:!1,depthWrite:!1})}function ph(i){return qi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mh(i){return qi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bp=256,gh=256,Tp=512,El=class{constructor(t){this._cubeMapGenerator=new to(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($a(6/r),16),bp),o=Math.min(2*a,gh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=eo(a,!1,!1),n.texture.minFilter=Me);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ap());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Dn||t.mapping===Yn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($a(s),gh),Tp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ap(){return qi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var dt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},bn={basic:{uniforms:Ce([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ce([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ce([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ce([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ce([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ce([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ce([dt.points,dt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ce([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ce([dt.common,dt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ce([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ce([dt.sprite,dt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Ce([dt.common,dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Ce([dt.lights,dt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};bn.physical={uniforms:Ce([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Qa={r:0,b:0,g:0},Ep=new Jt,Fh=new Dt;Fh.set(-1,0,0,0,1,0,0,0,1);function wp(i,t,e,n,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,h=null,m=0,u=null,g=new WeakMap,_=null;function b(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let d=S.mapping;(d===Dn||d===Yn||d===zs||d===ks)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=t.get(S)}return S}function p(E){let S=E.background,d=g.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(E,d));let M=E.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==M){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new El(i)),d.renderTarget=_.fromTexture(S,M,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function f(E){let S=!1,d=b(E);d===null?w(a,o):d&&d.isColor&&(w(d,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,S){let d=b(S);d&&d.isCubeTexture?(c===void 0&&(c=new Fe(new Gn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:di(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fh),c.material.toneMapped=Xt.getTransfer(d.colorSpace)!==$t,(h!==d||m!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Fe(new ri(2,2),new $e({name:"BackgroundMaterial",uniforms:di(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(d.colorSpace)!==$t,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||m!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,S){E.getRGB(Qa,ml(i)),e.buffers.color.setClear(Qa.r,Qa.g,Qa.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:f,addToRenderList:y,dispose:T}}function Rp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,F,L,z,H){let J=!1,V=m(U,z,L,F);r!==V&&(r=V,c(r.object)),J=g(U,z,L,H),J&&_(U,z,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,T(U,F,L,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function m(U,F,L,z){let H=z.wireframe===!0,J=n[F.id];J===void 0&&(J={},n[F.id]=J);let V=U.isInstancedMesh===!0?U.id:0,K=J[V];K===void 0&&(K={},J[V]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let Q=W[H];return Q===void 0&&(Q=u(l()),W[H]=Q),Q}function u(U){let F=[],L=[],z=[];for(let H=0;H<e;H++)F[H]=0,L[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:z,object:U,attributes:{},index:null}}function g(U,F,L,z){let H=r.attributes,J=F.attributes,V=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let gt=H[W],_t=J[W];if(_t===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function _(U,F,L,z){let H={},J=F.attributes,V=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let gt=J[W];gt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(gt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(gt=U.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),H[W]=_t,V++}r.attributes=H,r.attributesNum=V,r.index=z}function b(){let U=r.newAttributes;for(let F=0,L=U.length;F<L;F++)U[F]=0}function p(U){f(U,0)}function f(U,F){let L=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;L[U]=1,z[U]===0&&(i.enableVertexAttribArray(U),z[U]=1),H[U]!==F&&(i.vertexAttribDivisor(U,F),H[U]=F)}function y(){let U=r.newAttributes,F=r.enabledAttributes;for(let L=0,z=F.length;L<z;L++)F[L]!==U[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function w(U,F,L,z,H,J,V){V===!0?i.vertexAttribIPointer(U,F,L,H,J):i.vertexAttribPointer(U,F,L,z,H,J)}function T(U,F,L,z){b();let H=z.attributes,J=L.getAttributes(),V=F.defaultAttributeValues;for(let K in J){let W=J[K];if(W.location>=0){let Q=H[K];if(Q===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let gt=Q.normalized,_t=Q.itemSize,Gt=t.get(Q);if(Gt===void 0)continue;let Z=Gt.buffer,ft=Gt.type,vt=Gt.bytesPerElement,Et=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===fa;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Ut=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,he=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)f(W.location+Rt,pt.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)p(W.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Rt=0;Rt<W.locationSize;Rt++)w(W.location+Rt,_t/W.locationSize,ft,gt,Ut*vt,(he+_t/W.locationSize*Rt)*vt,Et)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)f(W.location+pt,Q.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pt=0;pt<W.locationSize;pt++)w(W.location+pt,_t/W.locationSize,ft,gt,_t*vt,_t/W.locationSize*pt*vt,Et)}}else if(V!==void 0){let gt=V[K];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}y()}function E(){I();for(let U in n){let F=n[U];for(let L in F){let z=F[L];for(let H in z){let J=z[H];for(let V in J)h(J[V].object),delete J[V];delete z[H]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let L in F){let z=F[L];for(let H in z){let J=z[H];for(let V in J)h(J[V].object),delete J[V];delete z[H]}}delete n[U.id]}function d(U){for(let F in n){let L=n[F];for(let z in L){let H=L[z];if(H[U.id]===void 0)continue;let J=H[U.id];for(let V in J)h(J[V].object),delete J[V];delete H[U.id]}}}function M(U){for(let F in n){let L=n[F],z=U.isInstancedMesh===!0?U.id:0,H=L[z];if(H!==void 0){for(let J in H){let V=H[J];for(let K in V)h(V[K].object),delete V[K];delete H[J]}delete L[z],Object.keys(L).length===0&&delete n[F]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:p,disableUnusedAttributes:y}}function Cp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ip(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==hn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let M=d===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Re&&d!==Ve&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:T,maxSamples:E,samples:S}}function Pp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new an,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,g){let _=m.clippingPlanes,b=m.clipIntersection,p=m.clipShadows,f=i.get(m);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,w=y*4,T=f.clippingState||null;l.value=T,T=h(_,u,w,g);for(let E=0;E!==w;++E)T[E]=e[E];f.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,g,_){let b=m!==null?m.length:0,p=null;if(b!==0){if(p=l.value,_!==!0||p===null){let f=g+b*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let w=0,T=g;w!==b;++w,T+=4)a.copy(m[w]).applyMatrix4(y,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}var _h=256,Lp=3,Dp=20,Oh=256,Bh=16,Np=3,Up=new N,Fp=new Ft,no=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new to(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Up}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(Fp));let p=new Gi(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_h,$a(t))}_fromTexture(t,e){t.mapping===Dn||t.mapping===Yn?this._setSize(t.image.length===0?_h:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=eo(t,!1,!1),n=Math.log2(t)-Lp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Op(),this._integrationMaterial=Bp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Np)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Oh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Op(){return qi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bp(){return qi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zp(){return qi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function kp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===zs||g===ks)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new Js(_.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===zs||g===ks,b=g===Dn||g===Yn;if(_||b){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new no(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return _&&y&&y.height>0||b&&y&&l(y)?(n===null&&(n=new no(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,g){return g===zs?u.mapping=Dn:g===ks&&(u.mapping=Yn),u}function l(u){let g=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Gp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mn("WebGLRenderer: "+n+" extension not supported."),s}}}function Vp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(_){let b=_.attributes;for(let p in b)t.update(b[p],i.ARRAY_BUFFER)}function m(_){let b=_.index,p=_.attributes.position,f=0;if(p===void 0)return;let y=b!==null?b.count:p.count-1,w=p.count>=65535?ps:fs,T=new w(Math.ceil(y/3)*6,1),E=T.array;if(b!==null){let d=b.array;f=b.version;for(let M=0,I=0;M<y;M+=3){let R=d[M+0],U=d[M+1],F=d[M+2];E[I++]=R,E[I++]=U,E[I++]=U,E[I++]=F,E[I++]=F,E[I++]=R}}else{f=p.version;for(let d=0,M=0;d<y;d+=3){let I=d+0,R=d+1,U=d+2;E[M++]=I,E[M++]=R,E[M++]=R,E[M++]=U,E[M++]=U,E[M++]=I}}T.version=f;let S=r.get(_);S&&t.remove(S),r.set(_,T)}function u(_){let b=r.get(_);if(b){let p=_.index;p!==null&&b.version<p.version&&m(_)}else m(_);return r.get(_)}function g(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function Hp(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*a,g),e.update(u,n,g))}function h(m,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let b=0;for(let p=0;p<g;p++)b+=u[p];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xp(i,t,e){let n=new WeakMap,s=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==m){let I=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;g===!0&&(w=1),_===!0&&(w=2),b===!0&&(w=3);let T=o.attributes.position.count*w,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*E*4*m),d=new cs(S,T,E,m);d.type=Ve,d.needsUpdate=!0;let M=w*4;for(let R=0;R<m;R++){let U=p[R],F=f[R],L=y[R],z=T*E*4*R;for(let H=0;H<U.count;H++){let J=H*M;g===!0&&(s.fromBufferAttribute(U,H),S[z+J+0]=s.x,S[z+J+1]=s.y,S[z+J+2]=s.z,S[z+J+3]=0),_===!0&&(s.fromBufferAttribute(F,H),S[z+J+4]=s.x,S[z+J+5]=s.y,S[z+J+6]=s.z,S[z+J+7]=0),b===!0&&(s.fromBufferAttribute(L,H),S[z+J+8]=s.x,S[z+J+9]=s.y,S[z+J+10]=s.z,S[z+J+11]=L.itemSize===4?s.w:1)}}u={count:m,texture:d,size:new Tt(T,E)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function qp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Yp={[Zo]:"LINEAR_TONE_MAPPING",[Jo]:"REINHARD_TONE_MAPPING",[$o]:"CINEON_TONE_MAPPING",[Ko]:"ACES_FILMIC_TONE_MAPPING",[jo]:"AGX_TONE_MAPPING",[tl]:"NEUTRAL_TONE_MAPPING",[Qo]:"CUSTOM_TONE_MAPPING"};function Zp(i,t,e,n,s,r){let a=new ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new me;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let m=new Jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Fe(h,m),g=new Fs(-1,1,1,-1,0,1),_=null,b=null,p=!1,f,y=null,w=[],T=!1,E=performance.now();this.setSize=function(S,d){a.setSize(S,d),o!==null&&o.setSize(S,d),l!==null&&l.setSize(S,d);for(let M=0;M<w.length;M++){let I=w[M];I.setSize&&I.setSize(S,d)}},this.setEffects=function(S){w=S,T=w.length>0&&w[0].isRenderPass===!0;let d=a.width,M=a.height;w.length>0&&o===null&&(o=new ke(d,M,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new ke(d,M,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ln(d,M),r===!0&&(c.format=Mn,c.type=hi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let U=w[R];U.setSize&&U.setSize(d,M),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,d){if(p||S.toneMapping===yn&&w.length===0)return!1;if(y=d,d!==null){let M=d.width,I=d.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return T===!1&&S.setRenderTarget(a),f=S.toneMapping,S.toneMapping=yn,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=f,p=!0;let d=performance.now(),M=(d-E)/1e3;E=d;let I=a,R=o;for(let U=0;U<w.length;U++){let F=w[U];F.enabled!==!1&&(F.render(S,R,I,M),F.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(_!==S.outputColorSpace||b!==S.toneMapping){_=S.outputColorSpace,b=S.toneMapping,m.defines={},Xt.getTransfer(_)===$t&&(m.defines.SRGB_TRANSFER="");let U=Yp[b];U&&(m.defines[U]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(y),S.render(u,g),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var zh=new Ne,kh=new Ln(1,1),Gh=new Ss(1),Vh=new cs,Hh=new Wr,Wh=new ys,xh=[],vh=[],yh=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function Yi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function jp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Sh.set(n),i.uniformMatrix2fv(this.addr,!1,Sh),_e(e,n)}}function tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Mh.set(n),i.uniformMatrix3fv(this.addr,!1,Mh),_e(e,n)}}function em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;yh.set(n),i.uniformMatrix4fv(this.addr,!1,yh),_e(e,n)}}function nm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function ro(i){return i.version===0&&(i.compareFunction=ul,i.needsUpdate=!0),i}function hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ro(kh):r=zh,e.setTexture2D(t||r,s)}function um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hh,s)}function dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ro(Gh):r=Wh,e.setTextureCube(t||r,s)}function fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vh,s)}function pm(i){switch(i){case 5126:return Jp;case 35664:return $p;case 35665:return Kp;case 35666:return Qp;case 35674:return jp;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return am;case 36294:return om;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}function mm(i,t){i.uniform1fv(this.addr,t)}function gm(i,t){let e=Yi(t,this.size,2);i.uniform2fv(this.addr,e)}function _m(i,t){let e=Yi(t,this.size,3);i.uniform3fv(this.addr,e)}function xm(i,t){let e=Yi(t,this.size,4);i.uniform4fv(this.addr,e)}function vm(i,t){let e=Yi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ym(i,t){let e=Yi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mm(i,t){let e=Yi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sm(i,t){i.uniform1iv(this.addr,t)}function bm(i,t){i.uniform2iv(this.addr,t)}function Tm(i,t){i.uniform3iv(this.addr,t)}function Am(i,t){i.uniform4iv(this.addr,t)}function Em(i,t){i.uniform1uiv(this.addr,t)}function wm(i,t){i.uniform2uiv(this.addr,t)}function Rm(i,t){i.uniform3uiv(this.addr,t)}function Cm(i,t){i.uniform4uiv(this.addr,t)}function Im(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ro(kh):a=zh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Pm(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hh,r[a])}function Lm(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ro(Gh):a=Wh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Dm(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vh,r[a])}function Nm(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return xm;case 35674:return vm;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return Tm;case 35669:case 35673:return Am;case 5125:return Em;case 36294:return wm;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}var wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pm(e.type)}},Rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nm(e.type)}},Cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function bh(i,t){i.seq.push(t),i.map[t.id]=t}function Um(i,t,e){let n=i.name,s=n.length;for(Tl.lastIndex=0;;){let r=Tl.exec(n),a=Tl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bh(e,c===void 0?new wl(o,i,t):new Rl(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Cl(o),bh(e,m)),e=m}}}var Xi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Um(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Th(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fm=37297,Om=0;function Bm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ah=new Dt;function zm(i){Xt._getMatrix(Ah,Xt.workingColorSpace,i);let t=`mat3( ${Ah.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case as:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Bm(i.getShaderSource(t),o)}else return r}function km(i,t){let e=zm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gm={[Zo]:"Linear",[Jo]:"Reinhard",[$o]:"Cineon",[Ko]:"ACESFilmic",[jo]:"AgX",[tl]:"Neutral",[Qo]:"Custom"};function Vm(i,t){let e=Gm[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new N;function Hm(){Xt.getLuminanceCoefficients(ja);let i=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Xm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zs(i){return i!==""}function wh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(Ym,Zm)}function Zm(i,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Il(e)}var Jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(i){return i.replace(Jm,$m)}function $m(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ih(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Km={[ai]:"SHADOWMAP_TYPE_PCF",[Vi]:"SHADOWMAP_TYPE_VSM"};function Qm(i){return Km[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jm={[Yn]:"ENVMAP_MODE_REFRACTION"};function tg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eg={[ua]:"ENVMAP_BLENDING_MULTIPLY",[qc]:"ENVMAP_BLENDING_MIX",[Yc]:"ENVMAP_BLENDING_ADD"};function ng(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":eg[i.combine]||"ENVMAP_BLENDING_NONE"}function ig(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tg(e),m=ng(e),u=Wm(e),g=Xm(r),_=s.createProgram(),b,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),p.length>0&&(p+=`
`)):(b=[Ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),p=[Ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?zt.tonemapping_pars_fragment:"",e.toneMapping!==yn?Vm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Hm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=Il(a),a=wh(a,e),a=Rh(a,e),o=Il(o),o=wh(o,e),o=Rh(o,e),a=Ch(a),o=Ch(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",e.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=f+b+a,w=f+p+o,T=Th(s,s.VERTEX_SHADER,y),E=Th(s,s.FRAGMENT_SHADER,w);s.attachShader(_,T),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(E)||"",z=U.trim(),H=F.trim(),J=L.trim(),V=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,E);else{let W=Eh(s,T,"vertex"),Q=Eh(s,E,"fragment");wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+W+`
`+Q)}else z!==""?Lt("WebGLProgram: Program Info Log:",z):(H===""||J==="")&&(K=!1);K&&(R.diagnostics={runnable:V,programLog:z,vertexShader:{log:H,prefix:b},fragmentShader:{log:J,prefix:p}})}s.deleteShader(T),s.deleteShader(E),d=new Xi(s,_),M=qm(s,_)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,Fm)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Om++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}var sg=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ll(t),e.set(t,n)),n}},Ll=class{constructor(t){this.id=sg++,this.code=t,this.usedTimes=0}};function rg(i){return i===Zn||i===Xs||i===qs}function ag(i,t,e,n,s,r){let a=new hs,o=new Pl,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,M,I,R,U,F){let L=R.fog,z=U.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,V=t.get(d.envMap||H,J),K=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Lt("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,gt=Q!==void 0?Q.length:0,_t=0;z.morphAttributes.position!==void 0&&(_t=1),z.morphAttributes.normal!==void 0&&(_t=2),z.morphAttributes.color!==void 0&&(_t=3);let Gt,Z,ft,vt;if(K){let ut=bn[K];Gt=ut.vertexShader,Z=ut.fragmentShader}else{Gt=d.vertexShader,Z=d.fragmentShader;let ut=o.getVertexShaderStage(d),Bt=o.getFragmentShaderStage(d);o.update(d,ut,Bt),ft=ut.id,vt=Bt.id}let Et=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,he=U.isBatchedMesh===!0,Rt=!!d.map,Kt=!!d.matcap,ie=!!V,Ht=ie&&V.isPMREMTexture===!0,ve=!!d.aoMap,le=!!d.lightMap,He=!!d.bumpMap&&d.wireframe===!1,se=!!d.normalMap,Qe=!!d.displacementMap,ye=!!d.emissiveMap,Oe=!!d.metalnessMap,We=!!d.roughnessMap,Xe=d.anisotropy>0,D=d.clearcoat>0,qe=d.diffuseRoughness>0,re=d.dispersion>0,ae=d.retroreflectivity>0,rt=d.iridescence>0,fe=d.sheen>0,Ct=d.transmission>0,Nt=Xe&&!!d.anisotropyMap,A=D&&!!d.clearcoatMap,x=D&&!!d.clearcoatNormalMap,O=D&&!!d.clearcoatRoughnessMap,j=qe&&!!d.diffuseRoughnessMap,$=rt&&!!d.iridescenceMap,it=rt&&!!d.iridescenceThicknessMap,at=fe&&!!d.sheenColorMap,q=fe&&!!d.sheenRoughnessMap,Y=!!d.specularMap,st=!!d.specularColorMap,xt=!!d.specularIntensityMap,C=Ct&&!!d.transmissionMap,X=Ct&&!!d.thicknessMap,tt=!!d.gradientMap,nt=!!d.alphaMap,ct=d.alphaTest>0,ht=!!d.alphaHash,It=!!d.extensions,et=yn;d.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ot=Ht?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,bt={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:Gt,fragmentShader:Z,defines:d.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:he,batchingColor:he&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Rt,matcap:Kt,envMap:ie,envMapMode:ie&&V.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Ot.length-1:null,envMapSize:Ht?Ot[0].width:null,aoMap:ve,lightMap:le,bumpMap:He,normalMap:se,displacementMap:Qe,emissiveMap:ye,normalMapObjectSpace:se&&d.normalMapType===$c,normalMapTangentSpace:se&&d.normalMapType===Ja,packedNormalMap:se&&d.normalMapType===Ja&&rg(d.normalMap.format),metalnessMap:Oe,roughnessMap:We,anisotropy:Xe,anisotropyMap:Nt,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:qe,diffuseRoughnessMap:j,dispersion:re,retroreflection:ae,iridescence:rt,iridescenceMap:$,iridescenceThicknessMap:it,sheen:fe,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:xt,transmission:Ct,transmissionMap:C,thicknessMap:X,gradientMap:tt,opaque:d.transparent===!1&&d.blending===qn&&d.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:d.combine,mapUv:Rt&&g(d.map.channel),aoMapUv:ve&&g(d.aoMap.channel),lightMapUv:le&&g(d.lightMap.channel),bumpMapUv:He&&g(d.bumpMap.channel),normalMapUv:se&&g(d.normalMap.channel),displacementMapUv:Qe&&g(d.displacementMap.channel),emissiveMapUv:ye&&g(d.emissiveMap.channel),metalnessMapUv:Oe&&g(d.metalnessMap.channel),roughnessMapUv:We&&g(d.roughnessMap.channel),anisotropyMapUv:Nt&&g(d.anisotropyMap.channel),clearcoatMapUv:A&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(d.sheenRoughnessMap.channel),specularMapUv:Y&&g(d.specularMap.channel),specularColorMapUv:st&&g(d.specularColorMap.channel),specularIntensityMapUv:xt&&g(d.specularIntensityMap.channel),transmissionMapUv:C&&g(d.transmissionMap.channel),thicknessMapUv:X&&g(d.thicknessMap.channel),alphaMapUv:nt&&g(d.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(se||Xe),vertexNormals:!!z.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Rt||nt),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||z.attributes.normal===void 0&&se===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Rt&&d.map.isVideoTexture===!0&&Xt.getTransfer(d.map.colorSpace)===$t,decodeVideoTextureEmissive:ye&&d.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(d.emissiveMap.colorSpace)===$t,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ke,flipSided:d.side===Se,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:It&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&d.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function b(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let I in d.defines)M.push(I),M.push(d.defines[I]);return d.isRawShaderMaterial===!1&&(p(M,d),f(M,d)),M.push(d.customProgramCacheKey),M.join()}function p(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function f(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let M=u[d.type],I;if(M){let R=bn[M];I=uh.clone(R.uniforms)}else I=d.uniforms;return I}function w(d,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new ig(i,M,d,s),c.push(I),h.set(M,I)),I}function T(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:S}}function og(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function lg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ph(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,b,p,f){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:f},i[t]=y):(y.id=u.id,y.object=u,y.geometry=g,y.material=_,y.materialVariant=a(u),y.groupOrder=b,y.renderOrder=u.renderOrder,y.z=p,y.group=f),t++,y}function l(u,g,_,b,p,f,y){y.reversedDepth===!0&&(p=-p);let w=o(u,g,_,b,p,f);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(u,g,_,b,p,f){let y=o(u,g,_,b,p,f);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,g){e.length>1&&e.sort(u||lg),n.length>1&&n.sort(g||Ph),s.length>1&&s.sort(g||Ph)}function m(){for(let u=t,g=i.length;u<g;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function cg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lh,i.set(n,[a])):s>=r.length?(a=new Lh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ft};break;case"SpotLight":e={position:new N,direction:new N,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function ug(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dg=0;function fg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pg(i){let t=new hg,e=ug(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Jt,a=new Jt;function o(c){let h=0,m=0,u=0,g=0,_=0,b=0,p=0,f=0,y=0,w=0,T=0,E=0,S=0,d=0,M=0,I=0;c.sort(fg);for(let U=0,F=c.length;U<F;U++){let L=c[U],z=L.color,H=L.intensity,J=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Zn?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*H,m+=z.g*H,u+=z.b*H;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=V;let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++)n.sunShadowMatrix[b+_t]=W.getMatrix(_t),n.sunShadowCascade[b+_t]=W._cascadeData[_t];b+=gt,_++}n.sun[g]=K,g++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=L.shadow.matrix,E++}n.directional[p]=K,p++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(z).multiplyScalar(H),K.distance=J,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[y]=K;let W=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,W.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[y]=W.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=V,d++}y++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(z).multiplyScalar(H),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=K,w++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=L.shadow.matrix,S++}n.point[f]=K,f++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(H),K.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[T]=K,T++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let R=n.hash;(R.sunLength!==g||R.directionalLength!==p||R.pointLength!==f||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==T||R.numSunShadows!==_||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==d||R.numSpotMaps!==M)&&(n.sun.length=g,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=f,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,R.sunLength=g,R.directionalLength=p,R.pointLength=f,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=T,R.numSunShadows=_,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=d,R.numSpotMaps=M,n.version=dg++)}function l(c,h){let m=0,u=0,g=0,_=0,b=0,p=0,f=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let T=c[y];if(T.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(f),m++}else if(T.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(T.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),_++}else if(T.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(T.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(T.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(f),g++}else if(T.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function Dh(i){let t=new pg(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Dh(i),t.set(s,[o])):r>=a.length?(o=new Dh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xg=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],vg=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Nh=new Jt,Ys=new N,Al=new N;function yg(i,t,e){let n=new kn,s=new Tt,r=new Tt,a=new Qt,o=new $r,l=new Kr,c={},h=e.maxTextureSize,m={[Xn]:Se,[Se]:Xn,[Ke]:Ke},u=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:gg,fragmentShader:_g}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new me;_.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Fe(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ai;let f=this.type;this.render=function(S,d,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===wc&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ai);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(oi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=f!==this.type;L&&d.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=S.length;z<H;z++){let J=S[z],V=J.shadow;if(V===void 0){Lt("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Vi){if(J.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ke(s.x,s.y,{format:Zn,type:cn,minFilter:Me,magFilter:Me,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new Ln(s.x,s.y,Ve),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=gn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=oe,V.map.depthTexture.magFilter=oe}else J.isPointLight?(V.map=new Js(s.x),V.map.depthTexture=new Ss(s.x,ln)):(V.map=new ke(s.x,s.y),V.map.depthTexture=new Ln(s.x,s.y,ln)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=gn,this.type===ai?(V.map.depthTexture.compareFunction=W?hl:cl,V.map.depthTexture.minFilter=Me,V.map.depthTexture.magFilter=Me):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=oe,V.map.depthTexture.magFilter=oe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,M);let gt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let _t=0;_t<Q;_t++){let Gt=V.getCamera(_t);if(J.isPointLight){let Z=V.camera,ft=V.matrix,vt=J.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),Ys.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Ys),Al.copy(Z.position),Al.add(xg[_t]),Z.up.copy(vg[_t]),Z.lookAt(Al),Z.updateMatrixWorld(),ft.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Nh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Nh,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(V.map),i.clear());let Z=V.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=V.getFrustum(_t),T(d,M,Gt,J,gt,this.type)}V.isPointLightShadow!==!0&&this.type===Vi&&y(V,M),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,U)};function y(S,d){let M=t.update(b);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new ke(s.x,s.y,{format:Zn,type:cn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,M,u,b,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,M,g,b,null)}function w(S,d,M,I){let R=null,U=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)R=U;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let F=R.uuid,L=d.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let H=z[L];H===void 0&&(H=R.clone(),z[L]=H,d.addEventListener("dispose",E)),R=H}if(R.visible=d.visible,R.wireframe=d.wireframe,I===Vi?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:m[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=M}return R}function T(S,d,M,I,R,U){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Vi)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let z=t.update(S),H=S.material;if(Array.isArray(H)){let J=z.groups;for(let V=0,K=J.length;V<K;V++){let W=J[V],Q=H[W.materialIndex];if(Q&&Q.visible){let gt=w(S,Q,I,U);S.onBeforeShadow(i,S,d,M,z,gt,W),i.renderBufferDirect(M,null,z,gt,S,W),S.onAfterShadow(i,S,d,M,z,gt,W)}}}else if(H.visible){let J=w(S,H,I,U);S.onBeforeShadow(i,S,d,M,z,J,null),i.renderBufferDirect(M,null,z,J,S,null),S.onAfterShadow(i,S,d,M,z,J,null)}}let L=S.children;for(let z=0,H=L.length;z<H;z++)T(L[z],d,M,I,R,U)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let I=c[M],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Mg(i,t){function e(){let C=!1,X=new Qt,tt=null,nt=new Qt(0,0,0,0);return{setMask:function(ct){tt!==ct&&!C&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){C=ct},setClear:function(ct,ht,It,et,Ot){Ot===!0&&(ct*=et,ht*=et,It*=et),X.set(ct,ht,It,et),nt.equals(X)===!1&&(i.clearColor(ct,ht,It,et),nt.copy(X))},reset:function(){C=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){let It=t.get("EXT_clip_control");ht?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!C&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=ah[ht]),nt!==ht){switch(ht){case Pr:i.depthFunc(i.NEVER);break;case Lr:i.depthFunc(i.ALWAYS);break;case Dr:i.depthFunc(i.LESS);break;case Li:i.depthFunc(i.LEQUAL);break;case Nr:i.depthFunc(i.EQUAL);break;case Ur:i.depthFunc(i.GEQUAL);break;case Fr:i.depthFunc(i.GREATER);break;case Or:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){C=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){C=!1,tt=null,nt=null,ct=null,X=!1}}}function s(){let C=!1,X=null,tt=null,nt=null,ct=null,ht=null,It=null,et=null,Ot=null;return{setTest:function(bt){C||(bt?pt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(bt){X!==bt&&!C&&(i.stencilMask(bt),X=bt)},setFunc:function(bt,ut,Bt){(tt!==bt||nt!==ut||ct!==Bt)&&(i.stencilFunc(bt,ut,Bt),tt=bt,nt=ut,ct=Bt)},setOp:function(bt,ut,Bt){(ht!==bt||It!==ut||et!==Bt)&&(i.stencilOp(bt,ut,Bt),ht=bt,It=ut,et=Bt)},setLocked:function(bt){C=bt},setClear:function(bt){Ot!==bt&&(i.clearStencil(bt),Ot=bt)},reset:function(){C=!1,X=null,tt=null,nt=null,ct=null,ht=null,It=null,et=null,Ot=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},m={},u={},g=new WeakMap,_=[],b=null,p=!1,f=null,y=null,w=null,T=null,E=null,S=null,d=null,M=new Ft(0,0,0),I=0,R=!1,U=null,F=null,L=null,z=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let Q=null,gt={},_t=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Z=new Qt().fromArray(_t),ft=new Qt().fromArray(Gt);function vt(C,X,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(C,ht),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<tt;It++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(X+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let Et={};Et[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Li),se(!1),Qe(Ho),pt(i.CULL_FACE),le(oi);function pt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ut(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function he(C,X){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[C]===X?!1:(i.bindFramebuffer(C,X),u[C]=X,!0)}function Rt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function Kt(C,X){let tt=_,nt=!1;if(C){tt=g.get(X),tt===void 0&&(tt=[],g.set(X,tt));let ct=C.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,It=ct.length;ht<It;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ie(C){return b!==C?(i.useProgram(C),b=C,!0):!1}let Ht={[li]:i.FUNC_ADD,[Cc]:i.FUNC_SUBTRACT,[Ic]:i.FUNC_REVERSE_SUBTRACT};Ht[Pc]=i.MIN,Ht[Lc]=i.MAX;let ve={[Dc]:i.ZERO,[Nc]:i.ONE,[Uc]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[Gc]:i.SRC_ALPHA_SATURATE,[zc]:i.DST_COLOR,[Oc]:i.DST_ALPHA,[Fc]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[kc]:i.ONE_MINUS_DST_COLOR,[Bc]:i.ONE_MINUS_DST_ALPHA,[Vc]:i.CONSTANT_COLOR,[Hc]:i.ONE_MINUS_CONSTANT_COLOR,[Wc]:i.CONSTANT_ALPHA,[Xc]:i.ONE_MINUS_CONSTANT_ALPHA};function le(C,X,tt,nt,ct,ht,It,et,Ot,bt){if(C===oi){p===!0&&(Ut(i.BLEND),p=!1);return}if(p===!1&&(pt(i.BLEND),p=!0),C!==Rc){if(C!==f||bt!==R){if((y!==li||E!==li)&&(i.blendEquation(i.FUNC_ADD),y=li,E=li),bt)switch(C){case qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bs:i.blendFunc(i.ONE,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:wt("WebGLState: Invalid blending: ",C);break}else switch(C){case qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wo:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xo:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",C);break}w=null,T=null,S=null,d=null,M.set(0,0,0),I=0,f=C,R=bt}return}ct=ct||X,ht=ht||tt,It=It||nt,(X!==y||ct!==E)&&(i.blendEquationSeparate(Ht[X],Ht[ct]),y=X,E=ct),(tt!==w||nt!==T||ht!==S||It!==d)&&(i.blendFuncSeparate(ve[tt],ve[nt],ve[ht],ve[It]),w=tt,T=nt,S=ht,d=It),(et.equals(M)===!1||Ot!==I)&&(i.blendColor(et.r,et.g,et.b,Ot),M.copy(et),I=Ot),f=C,R=!1}function He(C,X){C.side===Ke?Ut(i.CULL_FACE):pt(i.CULL_FACE);let tt=C.side===Se;X&&(tt=!tt),se(tt),C.blending===qn&&C.transparent===!1?le(oi):le(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let nt=C.stencilWrite;o.setTest(nt),nt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Oe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function Qe(C){C!==Ac?(pt(i.CULL_FACE),C!==F&&(C===Ho?i.cullFace(i.BACK):C===Ec?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),F=C}function ye(C){C!==L&&(V&&i.lineWidth(C),L=C)}function Oe(C,X,tt){C?(pt(i.POLYGON_OFFSET_FILL),(z!==X||H!==tt)&&(z=X,H=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):Ut(i.POLYGON_OFFSET_FILL)}function We(C){C?pt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function Xe(C){C===void 0&&(C=i.TEXTURE0+J-1),Q!==C&&(i.activeTexture(C),Q=C)}function D(C,X,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+J-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==C||nt.texture!==X)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(C,X||Et[C]),nt.type=C,nt.texture=X)}function qe(){let C=gt[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(C){wt("WebGLState:",C)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(C){wt("WebGLState:",C)}}function rt(){try{i.texSubImage2D(...arguments)}catch(C){wt("WebGLState:",C)}}function fe(){try{i.texSubImage3D(...arguments)}catch(C){wt("WebGLState:",C)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(C){wt("WebGLState:",C)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){wt("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){wt("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){wt("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){wt("WebGLState:",C)}}function j(){try{i.texImage3D(...arguments)}catch(C){wt("WebGLState:",C)}}function $(C){return m[C]!==void 0?m[C]:i.getParameter(C)}function it(C,X){m[C]!==X&&(i.pixelStorei(C,X),m[C]=X)}function at(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function q(C){ft.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ft.copy(C))}function Y(C,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(C);nt===void 0&&(nt=i.getUniformBlockIndex(X,C.name),i.uniformBlockBinding(X,nt,nt),tt.set(C,nt))}function st(C,X,tt){let ct=c.get(X).get(C);l[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},Q=null,gt={},u={},l={},g=new WeakMap,_=[],b=null,p=!1,f=null,y=null,w=null,T=null,E=null,S=null,d=null,M=new Ft(0,0,0),I=0,R=!1,U=null,F=null,L=null,z=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Ut,bindFramebuffer:he,getBoundFramebuffer:Rt,drawBuffers:Kt,useProgram:ie,setBlending:le,setMaterial:He,setFlipSided:se,setCullFace:Qe,setLineWidth:ye,setPolygonOffset:Oe,setScissorTest:We,activeTexture:Xe,bindTexture:D,unbindTexture:qe,compressedTexImage2D:re,compressedTexImage3D:ae,texImage2D:O,texImage3D:j,pixelStorei:it,getParameter:$,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:A,texStorage3D:x,texSubImage2D:rt,texSubImage3D:fe,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Nt,scissor:at,viewport:q,reset:xt}}function Sg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,m=new Set,u,g=new WeakMap,_=new Set,b=new FinalizationRegistry(A=>_.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,x){return p?new OffscreenCanvas(A,x):os("canvas")}function y(A,x,O){let j=1,$=Nt(A);if(($.width>O||$.height>O)&&(j=O/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let it=Math.floor(j*$.width),at=Math.floor(j*$.height);u===void 0&&(u=f(it,at));let q=x?f(it,at):u;return q.width=it,q.height=at,q.getContext("2d").drawImage(A,0,0,it,at),Lt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+it+"x"+at+")."),q}else return"data"in A&&Lt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function w(A){return A.type===Ve&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,x,O,j,$,it=!1){if(A!==null){if(i[A]!==void 0)return i[A];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8),O===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),O===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),x===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8),O===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),O===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),O===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let Y=it?as:Xt.getTransfer($);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=Y===$t?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),O===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function d(A,x){let O;return A?x===null||x===ln||x===hi?O=i.DEPTH24_STENCIL8:x===Ve?O=i.DEPTH32F_STENCIL8:x===Hi&&(O=i.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ln||x===hi?O=i.DEPTH_COMPONENT24:x===Ve?O=i.DEPTH_COMPONENT32F:x===Hi&&(O=i.DEPTH_COMPONENT16),O}function M(A,x){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==oe&&A.minFilter!==Me?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function I(A){let x=new WeakRef(A);n.get(A).__ref=x,_.add(x),b.register(A,x,x)}function R(A){let x=n.get(A).__ref;x!==void 0&&(_.delete(x),b.unregister(x))}function U(A){L(A.target)}function F(A){z(A.target)}function L(A){A.removeEventListener("dispose",U),R(A),J(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&m.delete(A)}function z(A){A.removeEventListener("dispose",F),R(A),K(A)}function H(){for(let A of _){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?z(x):L(x))}_.clear(),m.clear()}function J(A){let x=n.get(A);if(x.__webglInit===void 0)return;let O=A.source,j=g.get(O);if(j){let $=j[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(A),Object.keys(j).length===0&&g.delete(O)}n.remove(A)}function V(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let O=A.source,j=g.get(O);delete j[x.__cacheKey],a.memory.textures--}function K(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A&&L(O),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let it=0;it<x.__webglFramebuffer[$].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[$][it]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=A.textures;for(let $=0,it=j.length;$<it;$++){let at=n.get(j[$]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[$])}n.remove(A)}let W=0;function Q(){W=0}function gt(){return W}function _t(A){W=A}function Gt(){let A=W;return A>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function Z(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function ft(A,x){let O=n.get(A);if(A.isVideoTexture&&fe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let j=A.image;if(j===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(O,A,x);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function vt(A,x){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){le(O,A,x);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Et(A,x){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){le(O,A,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function pt(A,x){let O=n.get(A);if(A.version>0&&O.__version!==A.version){He(O,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Ut={[Br]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[zr]:i.MIRRORED_REPEAT},he={[oe]:i.NEAREST,[da]:i.NEAREST_MIPMAP_NEAREST,[nl]:i.NEAREST_MIPMAP_LINEAR,[Me]:i.LINEAR,[Zc]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},Rt={[Qc]:i.NEVER,[ul]:i.ALWAYS,[jc]:i.LESS,[cl]:i.LEQUAL,[th]:i.EQUAL,[hl]:i.GEQUAL,[eh]:i.GREATER,[nh]:i.NOTEQUAL};function Kt(A,x){let O=x.magFilter,j=x.minFilter;if(x.type===Ve&&x.format!==gn&&x.format!==Mn&&t.has("OES_texture_float_linear")===!1&&((O!==oe||j!==oe&&j!==da)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=oe,j=j!==oe&&j!==Me&&x.mipmaps.length>0?da:oe),i.texParameteri(A,i.TEXTURE_WRAP_S,Ut[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ut[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ut[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,he[O]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,he[j]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===oe||x.minFilter!==nl&&x.minFilter!==ci||x.type===Ve&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ie(A,x){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",U),I(x));let j=x.source,$=g.get(j);$===void 0&&($={},g.set(j,$));let it=Z(x);if(it!==A.__cacheKey){$[it]===void 0&&($[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[it].usedTimes++;let at=$[A.__cacheKey];at!==void 0&&($[A.__cacheKey].usedTimes--,at.usedTimes===0&&V(x)),A.__cacheKey=it,A.__webglTexture=$[it].texture}return O}function Ht(A,x,O){return Math.floor(Math.floor(A/O)/x)}function ve(A,x,O,j){let it=A.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,j,x.data);else{it.sort((xt,C)=>xt.start-C.start);let at=0;for(let xt=1;xt<it.length;xt++){let C=it[at],X=it[xt],tt=C.start+C.count,nt=Ht(X.start,x.width,4),ct=Ht(C.start,x.width,4);X.start<=tt+1&&nt===ct&&Ht(X.start+X.count-1,x.width,4)===nt?C.count=Math.max(C.count,X.start+X.count-C.start):(++at,it[at]=X)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,C=it.length;xt<C;xt++){let X=it[xt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%x.width,ht=Math.floor(tt/x.width),It=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,It,et,O,j,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function le(A,x,O){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let $=ie(A,x),it=x.source;e.bindTexture(j,A.__webglTexture,i.TEXTURE0+O);let at=n.get(it);if(it.version!==at.__version||$===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=Xt.getPrimaries(Xt.workingColorSpace),Ot=x.colorSpace===Nn?null:Xt.getPrimaries(x.colorSpace),bt=x.colorSpace===Nn||et===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=y(x.image,!1,s.maxTextureSize);Y=Ct(x,Y);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),C=S(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);Kt(j,x);let X,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||$===!0,ht=it.dataReady,It=M(x,Y);if(x.isDepthTexture)C=d(x.format===Mn,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,C,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,It,C,tt[0].width,tt[0].height);for(let et=0,Ot=tt.length;et<Ot;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,C,X.width,X.height,0,st,xt,X.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,It,C,Y.width,Y.height),ht&&ve(x,Y,st,xt)):e.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,st,xt,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,C,tt[0].width,tt[0].height,Y.depth);for(let et=0,Ot=tt.length;et<Ot;et++)if(X=tt[et],x.format!==hn)if(st!==null)if(nt){if(ht)if(x.layerUpdates.size>0){let bt=xl(X.width,X.height,x.format,x.type);for(let ut of x.layerUpdates){let Bt=X.data.subarray(ut*bt/X.data.BYTES_PER_ELEMENT,(ut+1)*bt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Bt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,C,X.width,X.height,Y.depth,0,X.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,xt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,C,X.width,X.height,Y.depth,0,st,xt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,It,C,tt[0].width,tt[0].height);for(let et=0,Ot=tt.length;et<Ot;et++)X=tt[et],x.format!==hn?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,C,X.width,X.height,0,X.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,C,X.width,X.height,0,st,xt,X.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,C,Y.width,Y.height,Y.depth),ht)if(x.layerUpdates.size>0){let et=xl(Y.width,Y.height,x.format,x.type);for(let Ot of x.layerUpdates){let bt=Y.data.subarray(Ot*et/Y.data.BYTES_PER_ELEMENT,(Ot+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,Y.width,Y.height,1,st,xt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,It,C,Y.width,Y.height,Y.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,It,C,Y.width,Y.height);else{let et=Y.width,Ot=Y.height;for(let bt=0;bt<It;bt++)e.texImage2D(i.TEXTURE_2D,bt,C,et,Ot,0,st,xt,null),et>>=1,Ot>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),m.add(x),et.onpaint=Bt=>{let ue=Bt.changedElements;for(let je of m)ue.includes(je.image)&&(je.needsUpdate=!0)},et.requestPaint();return}let Ot;try{Ot=et.getElementImageDefaultSize(Y)}catch(Bt){if(Bt.name!=="InvalidStateError")throw Bt;et.requestPaint();return}let bt=Math.ceil(Ot.width),ut=Math.ceil(Ot.height);if(bt===0||ut===0)return;(ct||A.__width!==bt||A.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=bt,A.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Nt(tt[0]);e.texStorage2D(i.TEXTURE_2D,It,C,et.width,et.height)}for(let et=0,Ot=tt.length;et<Ot;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,X):e.texImage2D(i.TEXTURE_2D,et,C,st,xt,X);x.generateMipmaps=!1}else if(nt){if(ct){let et=Nt(Y);e.texStorage2D(i.TEXTURE_2D,It,C,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Y)}else e.texImage2D(i.TEXTURE_2D,0,C,st,xt,Y);w(x)&&x.mipmapsAutoUpdate===!0&&T(j),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function He(A,x,O){if(x.image.length!==6)return;let j=ie(A,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let it=n.get($);if($.version!==it.__version||j===!0){e.activeTexture(i.TEXTURE0+O);let at=Xt.getPrimaries(Xt.workingColorSpace),q=x.colorSpace===Nn?null:Xt.getPrimaries(x.colorSpace),Y=x.colorSpace===Nn||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let ut=0;ut<6;ut++)!st&&!xt?C[ut]=y(x.image[ut],!0,s.maxCubemapSize):C[ut]=xt?x.image[ut].image:x.image[ut],C[ut]=Ct(x,C[ut]);let X=C[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=S(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ht=x.isVideoTexture!==!0,It=it.__version===void 0||j===!0,et=$.dataReady,Ot=M(x,X);Kt(i.TEXTURE_CUBE_MAP,x);let bt;if(x.isDepthTexture){if(ct=d(x.format===Mn,x.type),It)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ct,X.width,X.height);for(let ut=0;ut<6;ut++){bt=C[ut].mipmaps;for(let Bt=0;Bt<bt.length;Bt++){let ue=bt[Bt];x.format!==hn?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,0,0,ue.width,ue.height,tt,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,ct,ue.width,ue.height,0,ue.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,0,0,ue.width,ue.height,tt,nt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,ct,ue.width,ue.height,0,tt,nt,ue.data)}}}else{if(bt=x.mipmaps,ht&&It){bt.length>0&&Ot++;let ut=Nt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,C[ut].width,C[ut].height,tt,nt,C[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,C[ut].width,C[ut].height,0,tt,nt,C[ut].data);for(let Bt=0;Bt<bt.length;Bt++){let je=bt[Bt].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,0,0,je.width,je.height,tt,nt,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,ct,je.width,je.height,0,tt,nt,je.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,C[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,C[ut]);for(let Bt=0;Bt<bt.length;Bt++){let ue=bt[Bt];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,0,0,tt,nt,ue.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,ct,tt,nt,ue.image[ut])}}}w(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),it.__version=$.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function se(A,x,O,j,$,it){let at=r.convert(O.format,O.colorSpace),q=r.convert(O.type),Y=S(O.internalFormat,at,q,O.normalized,O.colorSpace),st=n.get(x),xt=n.get(O);if(xt.__renderTarget=x,!st.__hasExternalTextures){let C=Math.max(1,x.width>>it),X=Math.max(1,x.height>>it);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,it,Y,C,X,x.depth,0,at,q,null):e.texImage2D($,it,Y,C,X,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,xt.__webglTexture,0,ae(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,$,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(A,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let j=x.depthTexture,$=j&&j.isDepthTexture?j.type:null,it=d(x.stencilBuffer,$),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(x),it,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,A)}else{let j=x.textures;for(let $=0;$<j.length;$++){let it=j[$],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Y=S(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(x),Y,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(A,x,O){let j=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let it=j?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),j?pt(x.depthTexture,0):ft(x.depthTexture,0);let at=$.__webglTexture,q=ae(x),Y=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,st=x.depthTexture.format===Mn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===gn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else if(x.depthTexture.format===Mn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(A){let x=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=j}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let j=0;j<6;j++)ye(x.__webglFramebuffer[j],A,j);else A.texture.mipmaps.length>0?ye(x.__webglFramebuffer[0],A,0):ye(x.__webglFramebuffer,A,0);else if(O){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),Qe(x.__webglDepthbuffer[j],A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Qe(x.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function We(A,x,O){let j=n.get(A);x!==void 0&&se(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Oe(A)}function Xe(A){let x=A.texture,O=n.get(A),j=n.get(x);A.addEventListener("dispose",F),I(A);let $=A.textures,it=A.isWebGLCubeRenderTarget===!0,at=$.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),it){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Y=0;Y<x.mipmaps.length;Y++)O.__webglFramebuffer[q][Y]=i.createFramebuffer()}else O.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)O.__webglFramebuffer[q]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Y=$.length;q<Y;q++){let st=n.get($[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&rt(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){let Y=$[q];O.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),C=S(Y.internalFormat,st,xt,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),X=ae(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,O.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)se(O.__webglFramebuffer[q][Y],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else se(O.__webglFramebuffer[q],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=$.length;q<Y;q++){let st=$[q],xt=n.get(st),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,xt.__webglTexture),Kt(C,st),se(O.__webglFramebuffer,A,st,i.COLOR_ATTACHMENT0+q,C,0),w(st)&&T(C)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,j.__webglTexture),Kt(q,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)se(O.__webglFramebuffer[Y],A,x,i.COLOR_ATTACHMENT0,q,Y);else se(O.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,q,0);w(x)?T(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Oe(A)}function D(A){let x=A.textures;for(let O=0,j=x.length;O<j;O++){let $=x[O];if(w($)&&$.mipmapsAutoUpdate===!0){let it=E(A),at=n.get($).__webglTexture;e.bindTexture(it,at),T(it),e.unbindTexture()}}}let qe=[];function re(A){if(A.samples>0){if(rt(A)===!1){let x=A.textures,O=A.width,j=A.height,$=i.COLOR_BUFFER_BIT,it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(A),q=x.length>1;if(q)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,$,i.NEAREST),l===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+st),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&qe.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ae(A){return Math.min(s.maxSamples,A.samples)}function rt(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function fe(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Ct(A,x){let O=A.colorSpace,j=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==rs&&O!==Nn&&(Xt.getTransfer(O)===$t?(j!==hn||$!==Re)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",O)),x}function Nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=Et,this.setTextureCube=pt,this.rebindTextures=We,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=rt,this.dispose=H}function bg(i,t){function e(n,s=Nn){let r,a=Xt.getTransfer(s);if(n===Re)return i.UNSIGNED_BYTE;if(n===pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===il)return i.BYTE;if(n===sl)return i.SHORT;if(n===Hi)return i.UNSIGNED_SHORT;if(n===fa)return i.INT;if(n===ln)return i.UNSIGNED_INT;if(n===Ve)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===ol)return i.ALPHA;if(n===ll)return i.RGB;if(n===hn)return i.RGBA;if(n===gn)return i.DEPTH_COMPONENT;if(n===Mn)return i.DEPTH_STENCIL;if(n===Wi)return i.RED;if(n===ga)return i.RED_INTEGER;if(n===Zn)return i.RG;if(n===_a)return i.RG_INTEGER;if(n===xa)return i.RGBA_INTEGER;if(n===Gs||n===Vs||n===Hs||n===Ws)if(a===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===ya||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Ta||n===Aa||n===Ea||n===wa||n===Xs||n===Ra)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===Ta)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ea)return r.COMPRESSED_R11_EAC;if(n===wa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xs)return r.COMPRESSED_RG11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ga||n===Va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ca)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Va)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ha||n===Wa||n===Xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ha)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qa||n===Ya||n===qs||n===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new bs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nl=class extends _n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,g=null,_=null,b=typeof XRWebGLBinding<"u",p=new Dl,f={},y=e.getContextAttributes(),w=null,T=null,E=[],S=[],d=new Tt,M=null,I=null,R=new De;R.viewport=new Qt;let U=new De;U.viewport=new Qt;let F=[R,U],L=new ca,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Fi,E[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Fi,E[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Fi,E[Z]=ft),ft.getHandSpace()};function J(Z){let ft=S.indexOf(Z.inputSource);if(ft===-1)return;let vt=E[ft];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let ft=S[Z];ft!==null&&(S[Z]=null,E[Z].disconnect(ft))}z=null,H=null,p.reset();for(let Z in f)delete f[Z];if(t.setRenderTarget(w),g=null,u=null,m=null,s=null,T=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(d.width,d.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&b&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Et=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?Mn:gn,Et=y.stencil?hi:ln);let Ut={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new ke(u.textureWidth,u.textureHeight,{format:hn,type:Re,depthTexture:new Ln(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new ke(g.framebufferWidth,g.framebufferHeight,{format:hn,type:Re,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Z){for(let ft=0;ft<Z.removed.length;ft++){let vt=Z.removed[ft],Et=S.indexOf(vt);Et>=0&&(S[Et]=null,E[Et].disconnect(vt))}for(let ft=0;ft<Z.added.length;ft++){let vt=Z.added[ft],Et=S.indexOf(vt);if(Et===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=S.length){S.push(vt),Et=Ut;break}else if(S[Ut]===null){S[Ut]=vt,Et=Ut;break}if(Et===-1)break}let pt=E[Et];pt&&pt.connect(vt)}}function W(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,vt=Z.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),L.near=U.near=R.near=ft,L.far=U.far=R.far=vt,(z!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,H=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let Et=Z.parent,pt=L.cameras;W(L,Et);for(let Ut=0;Ut<pt.length;Ut++)W(pt[Ut],Et);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,L,Et)};function Q(Z,ft,vt){vt===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Gr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return f[Z]};let gt=null;function _t(Z,ft){if(h=ft.getViewerPose(c||a),_=ft,h!==null){let vt=h.views;g!==null&&(t.setRenderTargetFramebuffer(T,g.framebuffer),t.setRenderTarget(T));let Et=!1;vt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let Rt=0;Rt<vt.length;Rt++){let Kt=vt[Rt],ie=null;if(g!==null)ie=g.getViewport(Kt);else{let ve=m.getViewSubImage(u,Kt);ie=ve.viewport,Rt===0&&(t.setRenderTargetTextures(T,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(T))}let Ht=F[Rt];Ht===void 0&&(Ht=new De,Ht.layers.enable(Rt),Ht.viewport=new Qt,F[Rt]=Ht),Ht.matrix.fromArray(Kt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Kt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ie.x,ie.y,ie.width,ie.height),Rt===0&&(L.matrix.copy(Ht.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(Ht)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){m=n.getBinding();let Rt=m.getDepthInformation(vt[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,s.renderState)}if(pt&&pt.includes("camera-access")&&b){t.state.unbindTexture(),m=n.getBinding();for(let Rt=0;Rt<vt.length;Rt++){let Kt=vt[Rt].camera;if(Kt){let ie=f[Kt];ie||(ie=new bs,f[Kt]=ie);let Ht=m.getCameraImage(Kt);ie.sourceTexture=Ht}}}}for(let vt=0;vt<E.length;vt++){let Et=S[vt],pt=E[vt];Et!==null&&pt!==void 0&&pt.update(Et,ft,c||a)}gt&&gt(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let Gt=new Uh;Gt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},Eg=new Jt,Xh=new Dt;Xh.set(-1,0,0,0,1,0,0,0,1);function wg(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,ml(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,w,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),m(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&g(p,f,T)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),b(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,y,w):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Se&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Se&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=t.get(f),w=y.envMap,T=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xh),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,w){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=w*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function m(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Se&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function b(p,f){let y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,t,e,n){let s={},r={};function a(y,w){let T=w.program;n.uniformBlockBinding(y,T,s[y.id])}function o(y,w){let T=s[y.id];T===void 0&&(_(y),T=l(y),s[y.id]=T,y.addEventListener("dispose",p));let E=w.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let w=i.createBuffer(),T=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],T=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,d=T.length;S<d;S++){let M=T[S];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)h(M[I],S,I,E);else h(M,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,T,E){if(u(y,w,T,E)===!0){let S=y.__offset,d=y.value;if(Array.isArray(d)){let M=0;for(let I=0;I<d.length;I++){let R=d[I],U=b(R,!0);m(R,y.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function m(y,w,T){typeof y=="number"||typeof y=="boolean"?w[T]=y:y.isMatrix3?(w[T]=y.elements[0],w[T+1]=y.elements[1],w[T+2]=y.elements[2],w[T+3]=0,w[T+4]=y.elements[3],w[T+5]=y.elements[4],w[T+6]=y.elements[5],w[T+7]=0,w[T+8]=y.elements[6],w[T+9]=y.elements[7],w[T+10]=y.elements[8],w[T+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-T),T):y.toArray(w,T)}function u(y,w,T,E){let S=y.value,d=w+"_"+T;if(Array.isArray(S)){E[d]===void 0&&(E[d]=[]);let M=E[d],I=!1;for(let R=0;R<S.length;R++)g(S[R],M,R)===!0&&(I=!0);return I}return g(S,E,d)}function g(y,w,T){if(w[T]===void 0)return typeof y=="number"||typeof y=="boolean"?w[T]=y:ArrayBuffer.isView(y)?w[T]=y.slice():w[T]=y.clone(),!0;{let E=w[T];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return w[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function _(y){let w=y.uniforms,T=0,E=16;for(let d=0,M=w.length;d<M;d++){let I=Array.isArray(w[d])?w[d]:[w[d]];for(let R=0,U=I.length;R<U;R++){let F=I[R],L=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(w[d])||Array.isArray(F.value),H=T;for(let V=0,K=L.length;V<K;V++){let W=L[V],Q=b(W,z),gt=T%E,_t=gt%Q.boundary,Gt=gt+_t;T+=_t,Gt!==0&&E-Gt<Q.storage&&(T+=E-Gt),V===0&&(H=T),T+=Q.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((T-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let S=T%E;return S>0&&(T+=E-S),y.__size=T,y.__cache={},this}function b(y,w){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(y){let w=y.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var Cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function Ig(){return Sn===null&&(Sn=new ii(Cg,16,16,Zn,cn),Sn.name="DFG_LUT",Sn.minFilter=Me,Sn.magFilter=Me,Sn.wrapS=pn,Sn.wrapT=pn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var io=class{constructor(t={}){let{canvas:e=ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Re}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=g,p=new Set([xa,_a,ga]),f=new Set([Re,ln,Hi,hi,pa,ma]),y=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,d=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,F=null,L=null,z=null,H=null;this._outputColorSpace=Le;let J=0,V=0,K=null,W=-1,Q=null,gt=new Qt,_t=new Qt,Gt=null,Z=new Ft(0),ft=0,vt=e.width,Et=e.height,pt=1,Ut=null,he=null,Rt=new Qt(0,0,vt,Et),Kt=new Qt(0,0,vt,Et),ie=!1,Ht=new kn,ve=new qr,le=!1,He=!1,se=new Jt,Qe=new N,ye=new Qt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function Xe(){return K===null?pt:1}let D=n;function qe(v,P){return e.getContext(v,P)}let re,ae,rt,fe,Ct,Nt,A,x,O,j,$,it,at,q,Y,st,xt,C,X,tt,nt,ct,ht;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),D===null){let P="webgl2";if(D=qe(P,v),D===null)throw qe(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(v){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),wt("WebGLRenderer: "+v.message),v}function It(){re=new Gp(D),re.init(),nt=new bg(D,re),ae=new Ip(D,re,t,nt),rt=new Mg(D,re),ae.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),L=D.createFramebuffer(),z=D.createFramebuffer(),H=D.createFramebuffer(),fe=new Wp(D),Ct=new og,Nt=new Sg(D,re,rt,Ct,ae,nt,fe),A=new kp(R),x=new Vu(D),ct=new Rp(D,x),O=new Vp(D,x,fe,ct),j=new qp(D,O,x,ct,fe),C=new Xp(D,ae,Nt),Y=new Pp(Ct),$=new ag(R,A,re,ae,ct,Y),it=new wg(R,Ct),at=new cg,q=new mg(re),xt=new wp(R,A,rt,j,_,l),st=new yg(R,j,ae),ht=new Rg(D,fe,ae,rt),X=new Cp(D,re,fe),tt=new Hp(D,re,fe),fe.programs=$.programs,R.capabilities=ae,R.extensions=re,R.properties=Ct,R.renderLists=at,R.shadowMap=st,R.state=rt,R.info=fe}b!==Re&&(I=new Zp(b,e.width,e.height,o,s,r));let et=new Nl(R,D);this.xr=et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=re.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=re.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(vt,Et,!1))},this.getSize=function(v){return v.set(vt,Et)},this.setSize=function(v,P,G=!0){if(et.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,Et=P,e.width=Math.floor(v*pt),e.height=Math.floor(P*pt),G===!0&&(e.style.width=v+"px",e.style.height=P+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,Et*pt).floor()},this.setDrawingBufferSize=function(v,P,G){vt=v,Et=P,pt=G,e.width=Math.floor(v*G),e.height=Math.floor(P*G),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(b===Re){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,P,G,B){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,P,G,B),rt.viewport(gt.copy(Rt).multiplyScalar(Xe()).round())},this.getScissor=function(v){return v.copy(Kt)},this.setScissor=function(v,P,G,B){v.isVector4?Kt.set(v.x,v.y,v.z,v.w):Kt.set(v,P,G,B),rt.scissor(_t.copy(Kt).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(v){rt.setScissorTest(ie=v)},this.setOpaqueSort=function(v){Ut=v},this.setTransparentSort=function(v){he=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,G=!0){let B=0;if(v){let k=!1;if(K!==null){let ot=K.texture.format;k=p.has(ot)}if(k){let ot=K.texture.type,yt=f.has(ot),lt=xt.getClearColor(),mt=xt.getClearAlpha(),At=lt.r,Pt=lt.g,Wt=lt.b;yt?(y[0]=At,y[1]=Pt,y[2]=Wt,y[3]=mt,D.clearBufferuiv(D.COLOR,0,y)):(w[0]=At,w[1]=Pt,w[2]=Wt,w[3]=mt,D.clearBufferiv(D.COLOR,0,w))}else B|=D.COLOR_BUFFER_BIT}P&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),I!==null&&I.dispose(),xt.dispose(),at.dispose(),q.dispose(),Nt.dispose(),Ct.dispose(),A.dispose(),j.dispose(),O.dispose(),ct.dispose(),ht.dispose(),$.dispose(),et.dispose(),et.removeEventListener("sessionstart",Fl),et.removeEventListener("sessionend",Ol),Jn.stop()};function Ot(v){v.preventDefault(),ls("WebGLRenderer: Context Lost."),U=!0}function bt(){ls("WebGLRenderer: Context Restored."),U=!1;let v=fe.autoReset,P=st.enabled,G=st.autoUpdate,B=st.needsUpdate,k=st.type;It(),fe.autoReset=v,st.enabled=P,st.autoUpdate=G,st.needsUpdate=B,st.type=k}function ut(v){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Bt(v){let P=v.target;P.removeEventListener("dispose",Bt),ue(P)}function ue(v){je(v),Ct.remove(v)}function je(v){let P=Ct.get(v).programs;P!==void 0&&(P.forEach(function(G){$.releaseProgram(G)}),(v.isShaderMaterial||v.isNodeMaterial)&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,G,B,k,ot){P===null&&(P=Oe);let yt=k.isMesh&&k.matrixWorld.determinantAffine()<0,lt=Zh(v,P,G,B,k);rt.setMaterial(B,yt);let mt=G.index,At=1;if(B.wireframe===!0){if(mt=O.getWireframeAttribute(G),mt===void 0)return;At=2}let Pt=G.drawRange,Wt=G.attributes.position,St=Pt.start*At,kt=(Pt.start+Pt.count)*At;ot!==null&&(St=Math.max(St,ot.start*At),kt=Math.min(kt,(ot.start+ot.count)*At)),mt!==null?(St=Math.max(St,0),kt=Math.min(kt,mt.count)):Wt!=null&&(St=Math.max(St,0),kt=Math.min(kt,Wt.count));let ce=kt-St;if(ce<0||ce===1/0)return;ct.setup(k,B,lt,G,mt);let te,jt=X;if(mt!==null&&(te=x.get(mt),jt=tt,jt.setIndex(te)),k.isMesh)B.wireframe===!0?(rt.setLineWidth(B.wireframeLinewidth*Xe()),jt.setMode(D.LINES)):jt.setMode(D.TRIANGLES);else if(k.isLine){let be=B.linewidth;be===void 0&&(be=1),rt.setLineWidth(be*Xe()),k.isLineSegments?jt.setMode(D.LINES):k.isLineLoop?jt.setMode(D.LINE_LOOP):jt.setMode(D.LINE_STRIP)}else k.isPoints?jt.setMode(D.POINTS):k.isSprite&&jt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(re.get("WEBGL_multi_draw"))jt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let be=k._multiDrawStarts,Mt=k._multiDrawCounts,Ie=k._multiDrawCount,Zt=mt?x.get(mt).bytesPerElement:1,$n=Ct.get(B).currentProgram.getUniforms();for(let Te=0;Te<Ie;Te++)$n.setValue(D,"_gl_DrawID",Te),jt.render(be[Te]/Zt,Mt[Te])}else if(k.isInstancedMesh)jt.renderInstances(St,ce,k.count);else if(G.isInstancedBufferGeometry){let be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,be);jt.renderInstances(St,ce,Mt)}else jt.render(St,ce)};function Ul(v,P,G,B){F!==null&&v.isNodeMaterial&&F.setObject(B,v),le===!0&&Y.setState(v,G,!1),v.transparent===!0&&v.side===Ke&&v.forceSinglePass===!1?(v.side=Se,v.needsUpdate=!0,Zi(v,P,B),v.side=Xn,v.needsUpdate=!0,Zi(v,P,B),v.side=Ke):Zi(v,P,B)}this.compile=function(v,P,G=null){G===null&&(G=v),F!==null&&F.renderStart(v,P,G),S=q.get(G),S.init(P),M.push(S),G.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),v!==G&&v.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),He=this.localClippingEnabled,le=Y.init(this.clippingPlanes,He),le===!0&&Y.setGlobalState(this.clippingPlanes,P),F!==null&&st.render(S.state.shadowsArray,G,P);let B=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ot=k.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let lt=ot[yt];Ul(lt,G,P,k),B.add(lt)}else Ul(ot,G,P,k),B.add(ot)}),S=M.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(v,P,G=null){let B=this.compile(v,P,G);return new Promise(k=>{function ot(){if(B.forEach(function(yt){let mt=Ct.get(yt).currentProgram;(mt===void 0||mt.isReady())&&B.delete(yt)}),B.size===0){k(v);return}setTimeout(ot,10)}re.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let ao=null;function qh(v){ao&&ao(v)}function Fl(){Jn.stop()}function Ol(){Jn.start()}let Jn=new Uh;Jn.setAnimationLoop(qh),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(v){ao=v,et.setAnimationLoop(v),v===null?Jn.stop():Jn.start()},et.addEventListener("sessionstart",Fl),et.addEventListener("sessionend",Ol),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(v,P);let G=et.enabled===!0&&et.isPresenting===!0,B=I!==null&&(K===null||G)&&I.begin(R,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(P),P=et.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,P,K),S=q.get(v,M.length),S.init(P),S.state.textureUnits=Nt.getTextureUnits(),M.push(S),se.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ve.setFromArrayCamera(P):Ht.setFromProjectionMatrix(se,Ze,P.reversedDepth),He=this.localClippingEnabled,le=Y.init(this.clippingPlanes,He),E=at.get(v,d.length),E.init(),d.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&oo(yt,P,-1/0,R.sortObjects)}oo(v,P,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(Ut,he),We=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,We&&xt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),le===!0&&Y.beginShadows();let k=S.state.shadowsArray;if(st.render(k,v,P),le===!0&&Y.endShadows(),(B&&I.hasRenderPass())===!1){let yt=E.opaque,lt=E.transmissive;if(S.setupLights(),P.isArrayCamera){let mt=P.cameras;if(lt.length>0)for(let At=0,Pt=mt.length;At<Pt;At++){let Wt=mt[At];zl(yt,lt,v,Wt)}We&&xt.render(v);for(let At=0,Pt=mt.length;At<Pt;At++){let Wt=mt[At];Bl(E,v,Wt,Wt.viewport)}}else lt.length>0&&zl(yt,lt,v,P),We&&xt.render(v),Bl(E,v,P)}K!==null&&V===0&&(Nt.updateMultisampleRenderTarget(K),Nt.updateRenderTargetMipmap(K)),B&&I.end(R),v.isScene===!0&&v.onAfterRender(R,v,P),ct.resetDefaultState(),W=-1,Q=null,M.pop(),M.length>0?(S=M[M.length-1],Nt.setTextureUnits(S.state.textureUnits),le===!0&&Y.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,F!==null&&F.renderEnd()};function oo(v,P,G,B){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let yt=P.isArrayCamera?ve:Ht;if(!v.frustumCulled||v.intersectsFrustum(yt)){B&&ye.setFromMatrixPosition(v.matrixWorld).applyMatrix4(se);let lt=j.update(v),mt=v.material;mt.visible&&E.push(v,lt,mt,G,ye.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let yt=P.isArrayCamera?ve:Ht;if(!v.frustumCulled||v.intersectsFrustum(yt)){let lt=j.update(v),mt=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ye.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ye.copy(lt.boundingSphere.center)),ye.applyMatrix4(v.matrixWorld).applyMatrix4(se)),Array.isArray(mt)){let At=lt.groups;for(let Pt=0,Wt=At.length;Pt<Wt;Pt++){let St=At[Pt],kt=mt[St.materialIndex];kt&&kt.visible&&E.push(v,lt,kt,G,ye.z,St,P)}}else mt.visible&&E.push(v,lt,mt,G,ye.z,null,P)}}}let ot=v.children;for(let yt=0,lt=ot.length;yt<lt;yt++)oo(ot[yt],P,G,B)}function Bl(v,P,G,B){let{opaque:k,transmissive:ot,transparent:yt}=v;S.setupLightsView(G),le===!0&&Y.setGlobalState(R.clippingPlanes,G),B&&rt.viewport(gt.copy(B)),k.length>0&&$s(k,P,G),ot.length>0&&$s(ot,P,G),yt.length>0&&$s(yt,P,G),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function zl(v,P,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let St=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new ke(1,1,{generateMipmaps:!0,type:St?cn:Re,minFilter:ci,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let ot=S.state.transmissionRenderTarget[B.id],yt=B.viewport||gt;ot.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let lt=R.getRenderTarget(),mt=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(ot),R.getClearColor(Z),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),We&&xt.render(G);let Pt=R.toneMapping;R.toneMapping=yn;let Wt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),le===!0&&Y.setGlobalState(R.clippingPlanes,B),$s(v,G,B),Nt.updateMultisampleRenderTarget(ot),Nt.updateRenderTargetMipmap(ot),re.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let kt=0,ce=P.length;kt<ce;kt++){let te=P[kt],{object:jt,geometry:be,material:Mt,group:Ie}=te;if(Mt.side===Ke&&jt.layers.test(B.layers)){let Zt=Mt.side;Mt.side=Se,Mt.needsUpdate=!0,kl(jt,G,B,be,Mt,Ie),Mt.side=Zt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Nt.updateMultisampleRenderTarget(ot),Nt.updateRenderTargetMipmap(ot))}R.setRenderTarget(lt,mt,At),R.setClearColor(Z,ft),Wt!==void 0&&(B.viewport=Wt),R.toneMapping=Pt}function $s(v,P,G){let B=P.isScene===!0?P.overrideMaterial:null;for(let k=0,ot=v.length;k<ot;k++){let yt=v[k],{object:lt,geometry:mt,group:At}=yt,Pt=yt.material;Pt.allowOverride===!0&&B!==null&&(Pt=B),lt.layers.test(G.layers)&&kl(lt,P,G,mt,Pt,At)}}function kl(v,P,G,B,k,ot){F!==null&&k.isNodeMaterial&&F.setObject(v,k),v.onBeforeRender(R,P,G,B,k,ot),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(R,P,G,B,v,ot),k.transparent===!0&&k.side===Ke&&k.forceSinglePass===!1?(k.side=Se,k.needsUpdate=!0,R.renderBufferDirect(G,P,B,k,v,ot),k.side=Xn,k.needsUpdate=!0,R.renderBufferDirect(G,P,B,k,v,ot),k.side=Ke):R.renderBufferDirect(G,P,B,k,v,ot),v.onAfterRender(R,P,G,B,k,ot)}function Gl(v){let P=0;for(let G of v)G.texture!==null&&P++;return P}function Zi(v,P,G){P.isScene!==!0&&(P=Oe);let B=Ct.get(v),k=S.state.lights,ot=S.state.shadowsArray,yt=k.state.version,lt=$.getParameters(v,k.state,ot,P,G,S.state.lightProbeGridArray),mt=$.getProgramCacheKey(lt),At=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let Pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=A.get(v.envMap||B.environment,Pt),B.envMapRotation=B.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,At===void 0&&(v.addEventListener("dispose",Bt),At=new Map,B.programs=At,B.programVariants=new Map);let Wt=At.get(mt);if(Wt!==void 0){if(B.currentProgram===Wt&&B.lightsStateVersion===yt)return Hl(v,lt),Wt}else lt.uniforms=$.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,G,lt),v.onBeforeCompile(lt,R),Wt=$.acquireProgram(lt,mt),At.set(mt,Wt),B.uniforms=lt.uniforms;let St=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=Y.uniform),Hl(v,lt),B.needsLights=$h(v),B.lightsStateVersion=yt,B.needsLights&&(St.ambientLightColor.value=k.state.ambient,St.sunLights.value=k.state.sun,St.sunLightShadows.value=k.state.sunShadow,St.directionalLights.value=k.state.directional,St.directionalLightShadows.value=k.state.directionalShadow,St.spotLights.value=k.state.spot,St.spotLightShadows.value=k.state.spotShadow,St.rectAreaLights.value=k.state.rectArea,St.ltc_1.value=k.state.rectAreaLTC1,St.ltc_2.value=k.state.rectAreaLTC2,St.pointLights.value=k.state.point,St.pointLightShadows.value=k.state.pointShadow,St.hemisphereLights.value=k.state.hemi,St.sunShadowMatrix.value=k.state.sunShadowMatrix,St.sunShadowCascade.value=k.state.sunShadowCascade,St.directionalShadowMatrix.value=k.state.directionalShadowMatrix,St.spotLightMatrix.value=k.state.spotLightMatrix,St.spotLightMap.value=k.state.spotLightMap,St.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=Gl(S.state.lightProbeGridArray),B.currentProgram=Wt,B.uniformsList=null,Wt}function Yh(v,P,G,B,k){let ot=Ct.get(v),yt=ot.currentProgram.id+","+B+","+k,lt=ot.programVariants.get(yt);return lt===void 0?(lt=Zi(v,P,G),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=B,ot.toneMapping=k),lt}function Vl(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Xi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Hl(v,P){let G=Ct.get(v);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function Zh(v,P,G,B,k){P.isScene!==!0&&(P=Oe),Nt.resetTextureUnits();let ot=P.fog,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,lt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Xt.workingColorSpace,mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,At=A.get(B.envMap||yt,mt),Pt=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Wt=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),St=!!G.morphAttributes.position,kt=!!G.morphAttributes.normal,ce=!!G.morphAttributes.color,te=yn;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(te=R.toneMapping);let jt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=jt!==void 0?jt.length:0,Mt=Ct.get(B),Ie=S.state.lights;if(le===!0&&(He===!0||v!==Q)){let ee=v===Q&&B.id===W;Y.setState(B,v,ee)}let Zt=!1,$n=!1;B.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Ie.state.version||k.isBatchedMesh&&Mt.batching===!1||!k.isBatchedMesh&&Mt.batching===!0||k.isBatchedMesh&&Mt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Mt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Mt.instancing===!1||!k.isInstancedMesh&&Mt.instancing===!0||k.isSkinnedMesh&&Mt.skinning===!1||!k.isSkinnedMesh&&Mt.skinning===!0||k.isInstancedMesh&&Mt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Mt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Mt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Mt.instancingMorph===!1&&k.morphTexture!==null||Mt.envMap!==At||B.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Y.numPlanes||Mt.numIntersection!==Y.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Wt||Mt.morphTargets!==St||Mt.morphNormals!==kt||Mt.morphColors!==ce||Mt.morphTargetsCount!==be||Mt.numLightProbeGrids!==Gl(S.state.lightProbeGridArray)?Zt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==te)&&($n=!0):(Zt=!0,Mt.__version=B.version);let Te=Mt.currentProgram;(Zt===!0||$n===!0)&&(Te=$n===!0?Yh(B,P,k,lt,te):Zi(B,P,k),F&&B.isNodeMaterial&&F.onUpdateProgram(B,Te,Mt));let Ks=!1,Un=!1,Kn=!1,qt=Te.getUniforms(),xe=Mt.uniforms;if(rt.useProgram(Te.program)&&(Ks=!0,Un=!0,Kn=!0),B.id!==W&&(W=B.id,Un=!0),Ks||Q!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(D,"projectionMatrix",v.projectionMatrix),qt.setValue(D,"viewMatrix",v.matrixWorldInverse);let pe=qt.map.cameraPosition;pe!==void 0&&pe.setValue(D,Qe.setFromMatrixPosition(v.matrixWorld)),ae.logarithmicDepthBuffer&&qt.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&qt.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Un=!0,Kn=!0)}if(Mt.needsLights&&(Ie.state.sunShadowMap.length>0&&qt.setValue(D,"sunShadowMap",Ie.state.sunShadowMap,Nt),Ie.state.directionalShadowMap.length>0&&qt.setValue(D,"directionalShadowMap",Ie.state.directionalShadowMap,Nt),Ie.state.spotShadowMap.length>0&&qt.setValue(D,"spotShadowMap",Ie.state.spotShadowMap,Nt),Ie.state.pointShadowMap.length>0&&qt.setValue(D,"pointShadowMap",Ie.state.pointShadowMap,Nt)),k.isSkinnedMesh){qt.setOptional(D,k,"bindMatrix"),qt.setOptional(D,k,"bindMatrixInverse");let ee=k.skeleton;ee&&(ee.boneTexture===null&&ee.computeBoneTexture(),qt.setValue(D,"boneTexture",ee.boneTexture,Nt))}k.isBatchedMesh&&(qt.setOptional(D,k,"batchingTexture"),qt.setValue(D,"batchingTexture",k._matricesTexture,Nt),qt.setOptional(D,k,"batchingIdTexture"),qt.setValue(D,"batchingIdTexture",k._indirectTexture,Nt),qt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&qt.setValue(D,"batchingColorTexture",k._colorsTexture,Nt));let tn=G.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&C.update(k,G,Te),(Un||Mt.receiveShadow!==k.receiveShadow)&&(Mt.receiveShadow=k.receiveShadow,qt.setValue(D,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(xe.envMapIntensity.value=P.environmentIntensity),xe.dfgLUT!==void 0&&(xe.dfgLUT.value=Ig()),Un){if(qt.setValue(D,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&Jh(xe,Kn),ot&&B.fog===!0&&it.refreshFogUniforms(xe,ot),it.refreshMaterialUniforms(xe,B,pt,Et,S.state.transmissionRenderTarget[v.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let ee=T,pe=0;for(let un of S.state.lightProbeGridArray)un.texture!==null&&(ee.textures[pe]=un.texture,ee.min[pe]=un.boundingBox.min,ee.max[pe]=un.boundingBox.max,ee.resolution[pe]=un.resolution,ee.intensity[pe]=un.intensity,pe++);for(let un in ee)ee[un].length=pe;xe.probesSH.value=ee.textures,xe.probesMin.value=ee.min,xe.probesMax.value=ee.max,xe.probesResolution.value=ee.resolution,xe.probesIntensity.value=ee.intensity}Xi.upload(D,Vl(Mt),xe,Nt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Xi.upload(D,Vl(Mt),xe,Nt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&qt.setValue(D,"center",k.center),qt.setValue(D,"modelViewMatrix",k.modelViewMatrix),qt.setValue(D,"normalMatrix",k.normalMatrix),qt.setValue(D,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let ee=B.uniformsGroups;for(let pe=0,un=ee.length;pe<un;pe++){let Xl=ee[pe];ht.update(Xl,Te),ht.bind(Xl,Te)}}return Te}function Jh(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function $h(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,P,G){let B=Ct.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ct.get(v.texture).__webglTexture=P,Ct.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let G=Ct.get(v);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,G=0){K=v,J=P,V=G;let B=null,k=!1,ot=!1;if(v){let lt=Ct.get(v);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(D.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(v.viewport),_t.copy(v.scissor),Gt=v.scissorTest,rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Gt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Nt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Nt.rebindTextures(v,Ct.get(v.texture).__webglTexture,Ct.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Pt=v.depthTexture;if(lt.__boundDepthTexture!==Pt){if(Pt!==null&&Ct.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(v)}}let mt=v.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let At=Ct.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(At[P])?B=At[P][G]:B=At[P],k=!0):v.samples>0&&Nt.useMultisampledRTT(v)===!1?B=Ct.get(v).__webglMultisampledFramebuffer:Array.isArray(At)?B=At[G]:B=At,gt.copy(v.viewport),_t.copy(v.scissor),Gt=v.scissorTest}else gt.copy(Rt).multiplyScalar(pt).round(),_t.copy(Kt).multiplyScalar(pt).round(),Gt=ie;if(G!==0&&(B=L),rt.bindFramebuffer(D.FRAMEBUFFER,B)&&rt.drawBuffers(v,B),rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Gt),k){let lt=Ct.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,lt.__webglTexture,G)}else if(ot){let lt=P;for(let mt=0;mt<v.textures.length;mt++){let At=Ct.get(v.textures[mt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+mt,At.__webglTexture,G,lt)}}else if(v!==null&&G!==0){let lt=Ct.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,lt.__webglTexture,G)}W=-1};function Wl(v){let P=Ct.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=ae.textureFormatReadable(v.format),P.__typeReadable=ae.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,G,B,k,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Ct.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt){let At=rt.getBoundFramebuffer(D.READ_FRAMEBUFFER);rt.bindFramebuffer(D.READ_FRAMEBUFFER,mt);try{let Pt=v.textures[lt],Wt=Pt.format,St=Pt.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+lt);let kt=Wl(Pt);if(kt.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-B&&G>=0&&G<=v.height-k&&D.readPixels(P,G,B,k,nt.convert(Wt),nt.convert(St),ot)}finally{rt.bindFramebuffer(D.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(v,P,G,B,k,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Ct.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(P>=0&&P<=v.width-B&&G>=0&&G<=v.height-k){let At=rt.getBoundFramebuffer(D.READ_FRAMEBUFFER);rt.bindFramebuffer(D.READ_FRAMEBUFFER,mt);let Pt=v.textures[lt],Wt=Pt.format,St=Pt.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+lt);let kt=Wl(Pt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ce),D.bufferData(D.PIXEL_PACK_BUFFER,ot.byteLength,D.STREAM_READ),D.readPixels(P,G,B,k,nt.convert(Wt),nt.convert(St),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(D.READ_FRAMEBUFFER,At);let te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await rh(D,te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ce),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ot),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ce),D.deleteSync(te),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,G=0){let B=Math.pow(2,-G),k=Math.floor(v.image.width*B),ot=Math.floor(v.image.height*B),yt=P!==null?P.x:0,lt=P!==null?P.y:0;Nt.setTexture2D(v,0),rt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,yt,lt,k,ot),rt.unbindTexture()},this.copyTextureToTexture=function(v,P,G=null,B=null,k=0,ot=0){let yt,lt,mt,At,Pt,Wt,St,kt,ce,te=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(G!==null)yt=G.max.x-G.min.x,lt=G.max.y-G.min.y,mt=G.isBox3?G.max.z-G.min.z:1,At=G.min.x,Pt=G.min.y,Wt=G.isBox3?G.min.z:0;else{let qt=Math.pow(2,-k);yt=Math.floor(v.width*qt),lt=Math.floor(v.height*qt),v.isDataArrayTexture?mt=te.depth:v.isData3DTexture?mt=Math.floor(te.depth*qt):mt=1,At=0,Pt=0,Wt=0}B!==null?(St=B.x,kt=B.y,ce=B.z):(St=0,kt=0,ce=0);let jt=nt.convert(P.format),be=nt.convert(P.type),Mt;P.isData3DTexture?(Nt.setTexture3D(P,0),Mt=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Nt.setTexture2DArray(P,0),Mt=D.TEXTURE_2D_ARRAY):(Nt.setTexture2D(P,0),Mt=D.TEXTURE_2D),rt.activeTexture(D.TEXTURE0),rt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),rt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),rt.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let Ie=rt.getParameter(D.UNPACK_ROW_LENGTH),Zt=rt.getParameter(D.UNPACK_IMAGE_HEIGHT),$n=rt.getParameter(D.UNPACK_SKIP_PIXELS),Te=rt.getParameter(D.UNPACK_SKIP_ROWS),Ks=rt.getParameter(D.UNPACK_SKIP_IMAGES);rt.pixelStorei(D.UNPACK_ROW_LENGTH,te.width),rt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,te.height),rt.pixelStorei(D.UNPACK_SKIP_PIXELS,At),rt.pixelStorei(D.UNPACK_SKIP_ROWS,Pt),rt.pixelStorei(D.UNPACK_SKIP_IMAGES,Wt);let Un=v.isDataArrayTexture||v.isData3DTexture,Kn=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let qt=Ct.get(v),xe=Ct.get(P),tn=Ct.get(qt.__renderTarget),ee=Ct.get(xe.__renderTarget);rt.bindFramebuffer(D.READ_FRAMEBUFFER,tn.__webglFramebuffer),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let pe=0;pe<mt;pe++)Un&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(v).__webglTexture,k,Wt+pe),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(P).__webglTexture,ot,ce+pe)),D.blitFramebuffer(At,Pt,At+yt,Pt+lt,St,kt,St+yt,kt+lt,D.DEPTH_BUFFER_BIT,D.NEAREST);rt.bindFramebuffer(D.READ_FRAMEBUFFER,null),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Ct.has(v)){let qt=Ct.get(v),xe=Ct.get(P);rt.bindFramebuffer(D.READ_FRAMEBUFFER,z),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let tn=0;tn<mt;tn++)Un?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.__webglTexture,k,Wt+tn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qt.__webglTexture,k),Kn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.__webglTexture,ot,ce+tn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xe.__webglTexture,ot),k!==0?D.blitFramebuffer(At,Pt,At+yt,Pt+lt,St,kt,St+yt,kt+lt,D.COLOR_BUFFER_BIT,D.NEAREST):Kn?D.copyTexSubImage3D(Mt,ot,St,kt,ce+tn,At,Pt,yt,lt):D.copyTexSubImage2D(Mt,ot,St,kt,At,Pt,yt,lt);rt.bindFramebuffer(D.READ_FRAMEBUFFER,null),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Kn?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(Mt,ot,St,kt,ce,yt,lt,mt,jt,be,te.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Mt,ot,St,kt,ce,te.width,te.height,mt,jt,te.data):D.texSubImage3D(Mt,ot,St,kt,ce,yt,lt,mt,jt,be,te):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ot,St,kt,yt,lt,jt,be,te.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ot,St,kt,te.width,te.height,jt,te.data):D.texSubImage2D(D.TEXTURE_2D,ot,St,kt,yt,lt,jt,be,te);rt.pixelStorei(D.UNPACK_ROW_LENGTH,Ie),rt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Zt),rt.pixelStorei(D.UNPACK_SKIP_PIXELS,$n),rt.pixelStorei(D.UNPACK_SKIP_ROWS,Te),rt.pixelStorei(D.UNPACK_SKIP_IMAGES,Ks),ot===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(v){Ct.get(v).__webglFramebuffer===void 0&&Nt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Nt.setTextureCube(v,0):v.isData3DTexture?Nt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Nt.setTexture2DArray(v,0):Nt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){J=0,V=0,K=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};return nu(Pg);})();

(()=>{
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

// 島の景色：地面・木・草花・海・空の色と、色がもどった場所に舞うもの
// land：草, 明るい草, 濃い草, 砂, ぬれた砂, 高い所, がけ, がけ（濃い）, 道, 舞台, 舞台の輪
const LC=['#57b544','#8bd450','#3f9c43','#f3dfa6','#cdb27a','#5a9a58','#a08d74','#8f7f6d','#e3c98c','#dcc79a','#c9a973'],FLC=['#ffffff','#ffd23f','#ff8ab5','#ff6b5c','#b79bff','#7ec8ff'];
// day：DAY（10-world.js）の「空の上」と「地平線」の色だけを、朝・昼・夕・夜の順にさしかえる
const LOOKS=[
 {land:LC,grass:['#3f9a3c','#b4ea6c'],fl:FLC,flN:1,grN:1,tree:'haru',sea:['#1c7fd6','#54dccf'],amb:null},
 {land:['#6cc04a','#a5dd57','#46a854','#ffeec2','#e2c88e','#63ab5c','#c2a27a','#a88764','#ffe9b8','#f2dcae','#e0b97c'],grass:['#4aa63f','#c6ee70'],fl:['#ff5a4f','#ffb020','#ff7ab8','#ffffff','#ffd23f','#ff8a3d'],flN:1,grN:.75,tree:'natsu',sea:['#0f8fe0','#5ff0dc'],day:[['#35a8ff','#fff0c4'],['#1686ff','#bff3ff'],['#6a4fc8','#ff8a5c'],['#0a1840','#2f5fa8']],amb:null},
 {land:['#a9ad48','#d6b548','#7f9440','#ead7a8','#bfa678','#b58a4a','#94806c','#7d6b5c','#d9b67c','#d8bd8c','#b98f5c'],grass:['#8c8f36','#f0c95a'],fl:['#ff6b3d','#ffb02e','#ffffff','#d9435a','#ffd23f','#b79bff'],flN:.7,grN:1,tree:'aki',sea:['#2a6fb8','#6fd0c4'],day:[['#5fa6ec','#ffe6c0'],['#3a86e0','#e2ecf4'],['#7a4bb0','#ff8a4a'],['#120f36','#4a3f86']],amb:{c:['#ff6b3d','#ffb02e','#d9435a'],k:3,s:.3,n:5,g:.4}},
 {land:['#eef5fc','#ffffff','#cfe2f2','#dfe9f2','#a9c4d8','#e6f0fa','#8fa3b8','#73879c','#cbdcec','#d9e6f2','#8fb6d8'],grass:['#9cc4d8','#f6fcff'],fl:['#ffffff','#9bdcff','#c9b8ff','#ffd6e8','#bff0ff','#ffffff'],flN:.35,grN:.3,tree:'fuyu',sea:['#1f5fae','#8fdcf0'],day:[['#6fb4f0','#ffe9e4'],['#4b9cec','#e6f6ff'],['#6a60c0','#ffb39a'],['#081236','#3d74a8']],amb:{c:['#ffffff'],k:0,s:.24,n:16,g:.5,all:1}},
 {land:['#6d8f45','#97ad4c','#4f7340','#57505a','#3d3842','#5c5058','#63545a','#463c46','#9a7f6c','#8c7470','#c2553a'],grass:['#4f7a38','#c9c858'],fl:['#ff5a3c','#ffb02e','#ffd23f','#ff7ab8','#ffffff','#ff8a3d'],flN:.6,grN:.75,tree:'hi',sea:['#1a5f9c','#4cc0b8'],day:[['#6a86d8','#ffd0a4'],['#4a7ad0','#ffdcb8'],['#6a2f78','#ff6a3a'],['#170a24','#7a2f44']],lava:1,amb:{c:['#ff8a3d','#ffd23f'],k:0,s:.2,n:5,g:-.9,add:1}},
 {land:['#5a6fc0','#8f8fe8','#4c58a8','#d8c8f4','#a294cc','#6a62b8','#7a6aa4','#5f5288','#c9b4f0','#cdbdf0','#8f78d0'],grass:['#4f62c0','#9be8ff'],fl:['#9be7ff','#ffd23f','#ff9ec4','#ffffff','#b79bff','#7effd4'],flN:1,grN:.9,tree:'hoshi',sea:['#3a2f9c','#7fa8ff'],day:[['#4a46b8','#ffc4e4'],['#3a3fb4','#d9b8ff'],['#3d2a86','#ff8ac0'],['#0c0a30','#4a3a9c']],amb:{c:['#fff3b0','#9be7ff','#ffb8e8'],k:2,s:.34,n:6,g:-.25,add:1}}];
// 木：島ごとに3種類。[ふつう, 林の中の色ちがい, 高い所と奥] の順
function treeGeos(kind){const grad=(a,b,y0,y1)=>(x,y,z,c)=>mixC(a,b,clamp((y-y0)/(y1-y0),0,1),c),jig=jigG;
 const leaf=(a,b,tr)=>merge([[cyl(.15,.26,1.8,7),MX(0,.9),tr],[jig(ico(1.25,1),.16,1),MX(0,2.5),grad(a,b,1.4,3.6)],[jig(ico(.95,1),.16,2),MX(.85,2,.3),grad(a,b,1.2,3.2)],[jig(ico(.9,1),.16,3),MX(-.75,2.1,-.35),grad(a,b,1.2,3.2)]]);
 const fir=(C,tr='#6e4a31')=>merge([[cyl(.14,.22,1.3,7),MX(0,.6),tr],[new ConeGeometry(1.25,1.9,9),MX(0,1.9),grad(C[0],C[1],.9,3)],[new ConeGeometry(1,1.7,9),MX(0,2.9),grad(C[2],C[3],2,3.9)],[new ConeGeometry(.68,1.5,9),MX(0,3.9),grad(C[4],C[5],3.1,4.7)]]);
 const palm=(a,b)=>{const p=[];for(let i=0;i<5;i++)p.push([cyl(.15-.012*i,.19-.012*i,.86,7),MX(.045*i*i,.4+i*.78,0,0,0,-.05*i),i%2?'#a57a4e':'#8f6640']);const x=.95,y=4.1;for(let i=0;i<8;i++){const t=i/8*TAU,c=cos(t),s=sin(t);for(const[r,d,l,w]of[[.62,.1,1.3,.36],[1.6,-.32,1.15,.27]])p.push([new ConeGeometry(w,l,4),MX(x+c*r,y+d,s*r,0,-t,0).multiply(MX(0,0,0,0,0,-PI/2-(d<0?.55:.05),1,1,.28)),grad(a,b,3.4,4.5)])}for(let i=0;i<3;i++)p.push([ico(.17,1),MX(x+cos(i*2.1)*.22,y-.22,sin(i*2.1)*.22),'#7a4b2a']);return merge(p)};
 const bare=(c1,c2)=>merge([[cyl(.1,.26,2.6,6),MX(0,1.3),c1],[cyl(.05,.12,1.6,5),MX(.5,2.4,0,0,0,-.8),c1],[cyl(.05,.12,1.4,5),MX(-.45,2.1,.1,0,0,.85),c1],[jig(ico(.5,1),.25,4),MX(1.05,3,0),c2,.25],[jig(ico(.42,1),.25,5),MX(-.95,2.6,.1),c2,.25],[jig(ico(.55,1),.25,6),MX(0,3,0),c2,.25]]);
 const mush=(a,b,dot)=>{const p=[[cyl(.24,.36,1.9,9),MX(0,.95),grad('#d9ccf4','#fff',0,1.9)],[new SphereGeometry(1.35,16,8,0,TAU,0,PI/2),MX(0,1.75,0,0,0,0,1,.95,1),grad(a,b,1.7,3)],[cyl(1.33,.5,.18,16),MX(0,1.7),'#efe6ff']];for(let i=0;i<6;i++){const t=i*1.05+.3,q=i%2?.75:.4;p.push([ico(.17,1),MX(cos(t)*sin(q)*1.36,1.75+cos(q)*1.29,sin(t)*sin(q)*1.36,0,0,0,1,.6,1),dot,.7])}return merge(p)};
 const crys=(a,b)=>merge([[0,0,.55,3.4,0,0],[.55,.1,.36,2.2,.1,-.35],[-.5,.2,.34,1.9,.15,.4],[.05,-.5,.3,1.6,-.4,.05]].flatMap(([x,z,r,h,rx,rz])=>[[cyl(r,r*.8,h*.72,6),MX(x,h*.36,z,rx,0,rz),grad(a,b,0,h),.45],[new ConeGeometry(r,h*.3,6),MX(x,h*.36,z,rx,0,rz).multiply(MX(0,h*.51)),b,.55]]));
 const F=['#1f6f4a','#4fb36a','#23774d','#5cc072','#2a8353','#7ad487'];
 return{haru:()=>[leaf('#2f8f47','#9be05c','#7a5436'),leaf('#f07fae','#ffd9e8','#6b4636'),fir(F)],natsu:()=>[palm('#2c9a4c','#a8ea5c'),palm('#1f8f6a','#7fe88c'),leaf('#1f8a4c','#86dc58','#7a5436')],
  aki:()=>[leaf('#d9482b','#ffb347','#6b4636'),leaf('#e08a1e','#ffe066','#6b4636'),fir(['#8a3a24','#d9703a','#a04a28','#e8853f','#b85a2c','#ffa94d'])],fuyu:()=>[fir(['#2f6f78','#f2faff','#37808a','#ffffff','#5aa0aa','#ffffff']),leaf('#a8cfe6','#ffffff','#7a6a62'),fir(['#275f70','#e4f2fb','#2f7080','#ffffff','#4a90a0','#ffffff'])],
  hi:()=>[bare('#3d2f33','#ff7a3a'),leaf('#5d7a2e','#c4c04a','#4a3632'),bare('#352a30','#ffb23a')],hoshi:()=>[mush('#6a5af0','#ff9ee0','#fff3b0'),mush('#2f8fd8','#8ff0ff','#ffffff'),crys('#5a6af0','#b8f0ff')]}[kind]()}
function jigG(g,k,s){const p=g.attributes.position,r=seedR(s);const mp={};for(let i=0;i<p.count;i++){const key=p.getX(i).toFixed(2)+p.getY(i).toFixed(2)+p.getZ(i).toFixed(2),f=mp[key]||(mp[key]=1+(r()-.5)*k);p.setXYZ(i,p.getX(i)*f,p.getY(i)*f,p.getZ(i)*f)}g.computeVertexNormals();return g}
// 目印：てっぺんに、かくし星が1つ。q は画質、W.plat は乗れる場所、W.trunk は通りぬけられない太さ
function makeMark(W,q){const k=LAY.mark,x=BIGT.x,z=BIGT.z,y=H(x,z),g2=(a,b,y0,y1)=>(X,Y,Z,c)=>mixC(a,b,clamp((Y-y0)/(y1-y0),0,1),c),p=[];let top=0,r=1.5;const plat=(h,R,soft)=>W.plat.push({x,z,y:y+h,r:R,...(soft?{soft:1}:{})});
 if(k==='light'){for(let i=0;i<6;i++)p.push([cyl(1.9-.17*(i+1),1.9-.17*i,1.75,18),MX(0,.8+i*1.75),i%2?'#ff5a4f':'#fffaf0']);p.push([cyl(2.3,.9,.9,18),MX(0,10.8),'#ff5a4f'],[cyl(2.6,2.3,.35,18),MX(0,11.3),'#fffaf0'],[tor(2.45,.07,5,26),MX(0,12.1,0,PI/2),'#3a5a86'],[cyl(.9,.9,1.5,12),MX(0,12.2),'#ffe89a',.9],[new ConeGeometry(1.5,1.2,14),MX(0,13.5),'#ff5a4f'],[cyl(2.7,3.4,.9,16),MX(0,.1),'#a99a86']);for(let i=0;i<10;i++){const a=i/10*TAU;p.push([cyl(.04,.04,.7,4),MX(cos(a)*2.45,11.8,sin(a)*2.45),'#3a5a86'])}plat(11.48,2.6);plat(14.1,.9);top=15.4;r=1.9}
 if(k==='pagoda'){for(let i=0;i<5;i++){const w=3.6-i*.42,h=i*2.5;p.push([box(w,1.7,w),MX(0,h+.95),i%2?'#b8402c':'#c94a32'],[box(w*.5,1.1,w+.06),MX(0,h+.85),'#fff1cf'],[box(w+.06,1.1,w*.5),MX(0,h+.85),'#fff1cf'],[new CylinderGeometry(w*.55,w*1.12,.75,4,1),MX(0,h+2.15,0,0,PI/4),g2('#2f3f52','#5a7288',h+1.8,h+2.5)]);for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])p.push([ico(.16,0),MX(a*w*.8,h+1.72,b*w*.8),'#ffd23f',.5])}p.push([cyl(.09,.14,3.4,6),MX(0,14.1),'#d9a53a',.2]);for(let i=0;i<5;i++)p.push([tor(.36-.04*i,.06,5,12),MX(0,13.2+i*.42,0,PI/2),'#ffd23f',.3]);plat(12.55,1.7);plat(10,2.5,1);top=16.6;r=2}
 if(k==='snow'){p.push([sph(3.6,22,14),MX(0,2.7),g2('#cfe2f4','#ffffff',-1,4)],[sph(2.7,20,13),MX(0,7.4),g2('#d6e6f6','#ffffff',5,9)],[tor(2.05,.42,8,24),MX(0,5.55,0,PI/2),'#ff5a4f'],[box(.8,2.2,.4),MX(1.1,4.5,2.55,-.1,0,.1),'#ff5a4f'],[new ConeGeometry(.32,1.7,10),MX(0,7.5,3.1,PI/2),'#ff8a3d'],[cyl(1.3,1.5,1.7,16),MX(0,10.6),'#3a5a9c'],[cyl(2.3,2.3,.24,18),MX(0,9.85),'#3a5a9c'],[cyl(1.52,1.52,.36,16),MX(0,10.15),'#ffd23f']);for(const s of[-1,1])p.push([ico(.3,1),MX(s*.95,8.3,2.3),'#2b2f3a'],[cyl(.1,.14,3.2,6),MX(s*3.6,4.9,0,0,0,-s*1.05),'#6b4a36'],[cyl(.06,.09,1,5),MX(s*4.5,5.7,0,0,0,-s*.35),'#6b4a36']);for(let i=0;i<3;i++)p.push([ico(.24,1),MX(0,1.9+i*1.05,3.55-abs(i-.8)*.2),'#2b2f3a']);plat(11.45,1.5);plat(9.97,2.3,1);top=13;r=3.1}
 if(k==='crystal'){for(const[a,b,R,h,rx,rz]of[[0,0,1.5,11,0,0],[1.9,.4,.9,6.5,.05,-.3],[-1.7,.8,.85,5.6,.15,.33],[.2,-1.9,.8,6,-.3,0],[-.6,1.9,.6,3.8,.4,.1]])p.push([cyl(R,R*.75,h,6),MX(a,h/2-.4,b,rx,0,rz),g2('#5a4ae0','#8ff0ff',0,h),.5],[new ConeGeometry(R,R*1.3,6),MX(a,h/2-.4,b,rx,0,rz).multiply(MX(0,h/2+R*.65)),'#d6fbff',.7]);p.push([tor(3.6,.13,6,40),MX(0,8,0,PI/2-.3,.2),'#ffd23f',.6],[cyl(1.7,1.4,.3,6),MX(0,11.1),'#e9fbff',.5]);plat(11.27,1.75);top=13.2;r=1.7}
 if(k==='crater'){const m=new Mesh(merge([[cyl(3.3,3.3,.3,22),MX(),(X,Y,Z,c)=>mixC('#ffe45c','#ff4a1c',clamp(hypot(X,Z)/3.4+vn(X*2+9,Z*2)*.5-.25,0,1),c),.95]]),landMat());m.position.set(x,y+.45,z);scene.add(m);W.pads.push({x,z,y:y+.6,r:3.1,p:30,m,t:9,lava:1});W.trunk={x:0,z:999,r:0};W.stars.push({id:LAY.stars[0][0],x,y:y+17,z});return}
 const m=new Mesh(merge(p),landMat({fade:1}));m.position.set(x,y,z);m.castShadow=q>0;m.receiveShadow=true;scene.add(m);W.trunk={x,z,r};W.stars.push({id:LAY.stars[0][0],x,y:y+top,z})}
// 景色に合わせて舞うもの：色がもどった場所だけ（雪は、いつでも）
function ambUp(dt){const A=LOOK.amb,h=hero;if(LAY.mark==='crater'&&rnd()<dt*7)fx.p({x:BIGT.x+rnd(-2.5,2.5),y:H(BIGT.x,BIGT.z)+1,z:BIGT.z+rnd(-2.5,2.5),vx:rnd(-.6,.9),vy:rnd(5,9),vz:rnd(-.5,.5),g:-.4,dr:.3,l:rnd(1.5,3),s:rnd(.7,1.8),k:1,gr:.8,c:rnd()<.35?'#ff9a4a':'#8a7a84'});if(!A||!G.q&&rnd()<.5)return;if(rnd()<dt*A.n){const x=h.x+rnd(-15,15),z=h.z+rnd(-15,15);if(!A.all&&maskAt(x,z)<.5)return;const up=A.g<0,y=up?max(H(x,z),0)+.2:max(h.y,H(x,z))+rnd(4,9);fx.p({x,y,z,vx:rnd(-.7,.9),vy:up?rnd(.4,1.4):-rnd(.6,1.2),vz:rnd(-.5,.5),g:A.g,dr:.6,l:up?2.4:4.5,s:A.s*rnd(.7,1.4),k:A.k,c:A.c[floor(rnd(A.c.length))],add:!!A.add})}}

// キャラクター：2Dの原画データ（src/engine/monsters.js の DP_S・DP_TOP・DP_COL）から、そのまま立体を起こす
// 正面の輪郭を水平に切って輪にし、奥行きをつける。太い輪郭線・2段の影・左上のふちの光・体に描いた光る目で、2Dの絵と同じ見た目にする
let DP=null;const DK=.0132,sg=v=>abs(v)<1e-5?0:v<0?-1:1;
// ---------- 形の道具 ----------
// SVGのパス（M・L・C）を折れ線にする
function flat2(d){const t=d.match(/[MLCZ]|-?\d*\.?\d+/g),P=[];let i=0,c='',x=0,y=0;const n=()=>+t[i++];while(i<t.length){if(/[MLCZ]/.test(t[i]))c=t[i++];if(c==='Z')break;if(c!=='C'){x=n();y=n();P.push([x,y]);c='L';continue}const a=[n(),n(),n(),n(),n(),n()];for(let k=1;k<=14;k++){const s=k/14,u=1-s,q=j=>u*u*u*(j?y:x)+3*u*u*s*a[j]+3*u*s*s*a[2+j]+s*s*s*a[4+j];P.push([q(0),q(1)])}x=a[4];y=a[5]}return P}
// 輪（点の配列）をならべて面をはる。flip=面の向き、cl=最後と最初をつなぐ、cap=両はしをふさぐ
function loft(R,{flip=0,cl=0,cap=1}={}){const n=R.length,m=R[0].length,P=[],I=[],T=(a,b,c)=>flip?I.push(b,a,c):I.push(a,b,c);for(const r of R)for(const p of r)P.push(...p);const id=(i,j)=>(i%n)*m+j%m;for(let i=0;i<(cl?n:n-1);i++)for(let j=0;j<m;j++){T(id(i,j),id(i+1,j),id(i,j+1));T(id(i,j+1),id(i+1,j),id(i+1,j+1))}
 if(!cl&&cap)for(const e of[0,n-1]){const c=[0,0,0];for(const p of R[e])for(let k=0;k<3;k++)c[k]+=p[k]/m;const q=P.length/3;P.push(...c);for(let j=0;j<m;j++)e?T(q,id(e,j+1),id(e,j)):T(q,id(e,j),id(e,j+1))}
 const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(P),3));g.setIndex(I);g.computeVertexNormals();return g}
const _t=new Vector3(),_u=new Vector3(),_v=new Vector3();
function tube(P,r,k=5){const n=P.length;return loft(P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(n-1,i+1)];_t.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();_u.set(0,1,0);if(abs(_t.y)>.9)_u.set(1,0,0);_u.cross(_t).normalize();_v.crossVectors(_t,_u);const q=(typeof r==='function'?r(i/(n-1)):r)*DK;return Array.from({length:k},(_,j)=>{const s=j/k*TAU,c=cos(s)*q,e=sin(s)*q;return[p[0]+_u.x*c+_v.x*e,p[1]+_u.y*c+_v.y*e,p[2]+_u.z*c+_v.z*e]})}),{flip:1})}
// 角のまるい箱（球の頂点を8つのすみへ寄せる）
const rbox=(w,h,d,r=2,a=12,b=8)=>{const g=new SphereGeometry(1,a,b),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)],q=[w,h,d].map((s,k)=>(v[k]*r+sg(v[k])*(s/2-r))*DK);p.setXYZ(i,...q)}return g};
const lath=(p,s=16)=>new LatheGeometry(p.map(a=>new Vector2(max(0,a[0])*DK,a[1]*DK)),s),ell=(x,y,z,a=12,b=9)=>new SphereGeometry(DK,a,b).applyMatrix4(MX(0,0,0,0,0,0,x,y,z)),cylz=(r,h,s=14)=>new CylinderGeometry(r*DK,r*DK,h*DK,s).rotateX(PI/2);
const MU=(x,y,z,rx=0,ry=0,rz=0,s=1,sy=s,sz=s)=>MX(x*DK,y*DK,z*DK,rx,ry,rz,s,sy,sz),bez=(p,n=8)=>Array.from({length:n+1},(_,i)=>{const s=i/n,u=1-s;return[0,1].map(k=>u*u*u*p[k]+3*u*u*s*p[2+k]+3*u*s*s*p[4+k]+s*s*s*p[6+k])});
// ---------- 体 ----------
const BODY={};
function bodyOf(s){if(BODY[s])return BODY[s];const S=DP.S[s],P=s==='d'?Array.from({length:61},(_,i)=>{const a=i/60*TAU;return[66+56*cos(a),73.2+58.8*sin(a)]}):flat2(s==='b'?S.core:'M22 68'+DP.TOP[s]+DP.IN);let y0=1e9,y1=-1e9;for(const p of P){y0=min(y0,p[1]);y1=max(y1,p[1])}
 const sp=y=>{let a=1e9,b=-1e9;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];if((p[1]-y)*(q[1]-y)<=0&&p[1]!==q[1]){const x=p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]);a=min(a,x);b=max(b,x)}}return b<a?[S.cx,0]:[(a+b)/2,(b-a)/2]};
 const rt=s==='d'?1:s==='b'?.92:.94,at=y=>{y=clamp(y,y0+.04,y1-.04);const[c,w]=sp(y),k=(sp(min(y1-.04,y+2))[0]-sp(max(y0+.04,y-2))[0])/4;return{c,w,d:w*rt/sqrt(1+k*k)}};
 const B={S,s,y0,y1,at,X:x=>(x-S.cx)*DK,Y:y=>(S.by-y)*DK,z(x,y){const a=at(y),t=(x-a.c)/(a.w||1);return a.d*sqrt(max(0,1-t*t))*DK}};
 B.on=(x,y,o=0)=>[B.X(x),B.Y(y),B.z(x,y)+o*DK];B.tl=(x,y)=>-atan2(B.z(x,min(y+4,y1-.1))-B.z(x,max(y-4,y0+.1)),8*DK);B.rd=(q,y,o=0)=>{const a=at(y);return[B.X(a.c+(a.w+o)*cos(q)),B.Y(y),(a.d+o)*sin(q)*DK]};
 // 腕：肩（つけ根）→手。足：つけ根
 B.sh=s==='b'?[40,101]:s==='d'?[50.5,78]:[39.5,77];B.leg=s==='b'?[17.4,152]:s==='d'?[18.5,118]:[18,118];return BODY[s]=B}
function bodyGeo(B,n=22,m=26){const R=[];for(let i=0;i<=n;i++){const t=i/n,y=lerp(B.y0,B.y1,lerp(t,(1-cos(t*PI))/2,.75)),e=i===0||i===n;R.push(Array.from({length:m},(_,j)=>B.rd(j/m*TAU,y,0).map((v,k)=>e&&k!==1?(k?0:B.X(B.at(y).c))+v*.0:v)))}return loft(R,{flip:1,cap:0})}
const ARMP=[[0,-37],[3.6,-36.2],[6.6,-33],[7.9,-28],[7.7,-22],[6.7,-14],[5.4,-6],[3.6,-.5],[0,1.5]];
// ---------- 小物（2D の DP_ACC と同じもの） ----------
// 返り値は [形, 行列, 色, 光り, 部位, 動きの中心, 1=輪郭線なし（細かい模様）]。部位：0=小物 1=体 2/3=左右の腕 4/5=足 6/7=左右の手に持つもの
function accGeo(B,a,L){const S=B.S,P=[],cx=S.cx,put=(g,m,c,e=0,p=0,v,nl)=>P.push([g,m,c,e,p,v,nl]),shR=[B.sh[0]*DK,B.Y(B.sh[1]),0],shL=[-B.sh[0]*DK,B.Y(B.sh[1]),0],cord=(pts,o,r,c)=>put(tube(pts.map(p=>B.on(p[0],p[1],o)),r),null,c),rel=(x,y,z)=>MU(x-cx,S.by-y,z);
 if(a==='scarf'){P.push(...scarfGeo(B,1))}
 else if(a==='camera'){const[x,y]=S.ch,k=S.nk[2],ny=S.nk[1],z=B.z(x,y)/DK+5.5,O=(dx,dy,dz)=>rel(x+dx,y-dy,z+dz),o='#f0a457';for(const s of[-1,1])cord(bez([cx+s*45.5*k,ny-5,cx+s*(45.5*k-8),ny+9,cx+s*30,y-9,cx+s*15,y-4],8).map(p=>[clamp(p[0],B.at(p[1]).c-B.at(p[1]).w*.995,B.at(p[1]).c+B.at(p[1]).w*.995),p[1]]),1.4,1.7,'#46526a');
  put(tube(Array.from({length:11},(_,i)=>B.rd(PI+i/10*PI,ny-5-sin(i/10*PI)*5,1.2)),1.7),null,'#46526a');put(rbox(34,23.6,14,3.8),O(0,0,0),(X,Y,Z,c)=>c.set(Y<B.Y(y+5.5)?'#d9863a':o));put(rbox(12,6,9,1.8),O(0,13.4,0),o);put(rbox(5.6,4,6,1.3),O(-11.3,12.6,0),o);put(cylz(8,4.5,18),O(0,.4,7.6),'#ffe7cd');put(cylz(5.6,5.4,16),O(0,.4,7.7),'#3b4458');put(ell(1.7,1.7,1,8,6),O(-1.8,2.6,10.4),'#ffffff',1,0,null,1);put(ell(2.6,2,1.4,8,6),O(11.8,7.6,6.8),'#ffe6c6')}
 else if(a==='furoshiki'){const[x,y]=S.hd,z=17,O=(dx,dy,dz=0,...r)=>MU(x+4-cx+dx,S.by-y-3+dy,z+dz,...r),g='#579169',prof=[[0,-19],[8.5,-18.4],[15,-14],[18.4,-7],[18.6,0],[15.5,6.5],[9,11.4],[3.6,14],[0,15]],rad=v=>{for(let i=1;i<prof.length;i++)if(prof[i][1]>=v){const p=prof[i-1],q=prof[i];return lerp(p[0],q[0],(v-p[1])/(q[1]-p[1]))}return 0};put(lath(prof,18),O(0,0),g,0,7,shR);put(ell(4.6,3.6,4.6,8,6),O(0,14.4),'#6aa57c',0,7,shR);
  for(const s of[-1,1])put(lath([[0,-11],[3,-8],[5.8,-1],[5.4,4],[3,9],[0,13]],10),O(s*9.5,21.5,0,0,0,-s*.86,1,1,.5),g,0,7,shR);const sw=(q0,v0,f,k)=>put(tube(Array.from({length:12},(_,i)=>{const t=i/11,r=(6.4-5*t)*k,q=t*TAU*1.35-.6,dx=f*(cos(q)*r),dy=v0+sin(q)*r,R=rad(dy)+.5,A=q0+dx/19;return[sin(A)*R*DK,dy*DK,cos(A)*R*DK]}),1.05,4),O(0,0),'#e6f1e0',0,7,shR,1);for(const[q,v,f,k]of[[-.5,1,1,1.05],[.45,-2,-1,.95],[1.35,2,1,1],[0,-12,-1,.75],[2.4,-1,-1,1],[3.6,1,1,1],[-1.5,-1,-1,.95]])sw(q,v,f,k)}
 else if(a==='kasa'){const y=41,O=rel(65,y,0),o=[[61.5,-2.2],[62.4,-1],[62,.4],[46,13.5],[24,31],[3.5,43.5],[0,44.8]],c='#ebcf78',at=r=>{for(let i=3;i<o.length;i++)if(o[i][0]<=r){const p=o[i-1],q=o[i];return lerp(p[1],q[1],(r-p[0])/(q[0]-p[0]))}return 0};put(lath(o,26),O,c);put(lath([[0,30],[30,14],[61.5,-2.2]],22),O,'#b98f43',0,0,null,1);
  const rs=[58,47,35,22.5,11];for(const r of rs)put(lath([[r+.8,at(r+.8)+.35],[r-.8,at(r-.8)+.35]],26),O,'#a27c30',0,0,null,1);for(let k=0;k<5;k++){const r0=k?rs[k-1]:62,r1=rs[k],n=[16,14,12,9,6][k];for(let i=0;i<n;i++){const q=(i+(k%2)*.5)/n*TAU,e=.75,pt=(r,s)=>[cos(q)*r-sin(q)*s*e,at(r)+.4,sin(q)*r+cos(q)*s*e];const p=[pt(r0,-1),pt(r0,1),pt(r1,1),pt(r1,-1)].map(v=>v.map(w=>w*DK)),g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array([...p[0],...p[1],...p[2],...p[0],...p[2],...p[3]].slice(0,18)),3));g.computeVertexNormals();if(g.attributes.normal.getY(0)<0){g.setAttribute('position',new BufferAttribute(new Float32Array([...p[0],...p[2],...p[1],...p[0],...p[3],...p[2]]),3));g.computeVertexNormals()}put(g,O,'#a27c30',0,0,null,1)}}
  const e='#d8b75a',cs=s=>bez([65+s*42,56,65+s*42,74,65+s*24,85,65+s*2,91],8);for(const s of[-1,1]){put(tube([[B.X(65+s*46.5),B.Y(42),0],[B.X(65+s*45),B.Y(50),4*DK],...cs(s).map(p=>B.on(clamp(p[0],B.at(p[1]).c-B.at(p[1]).w*.99,B.at(p[1]).c+B.at(p[1]).w*.99),p[1],1.6))],1.35),null,e);put(tube(Array.from({length:10},(_,i)=>{const q=i/9*TAU;return B.on(65+s*(8-8*cos(q)),91.5+s*0-sin(q)*4.6*s*s+0,3.2)}),1.25),null,e);cord([[65+s,92],[65+s*3.5,97],[65+s*8,103.5]],2.4,1.25,e)}put(ell(3.4,3,3,8,6),MX(...B.on(65,91.5,3.4)),e)}
 else if(a==='wagasa'){const s=B.s==='b'?-1:1,hx=s*(B.s==='b'?28:B.s==='d'?35:31),hy=B.s==='b'?117:B.s==='d'?93:97,hz=B.z(cx+hx,hy)/DK+9,pt=s<0?6:7,pv=s<0?shL:shR,rz=-s*.36,q=(l)=>[hx+s*sin(.36)*l,S.by-hy+cos(.36)*l,hz-l*.05];put(cyl(1.7*DK,1.7*DK,96*DK,7),MU(...q(24),.05,0,rz),'#4f5a70',0,pt,pv);P.push(...umb(46,MU(...q(64),.05,0,rz),pt,pv))}
 else if(a==='hachimaki'){const[,y]=S.fh;P.push([ringGeo(B,y,5.2,2.2),null,'#ffffff',0]);put(cylz(4.7,1.6,16),MX(...B.on(cx,y,2.5),B.tl(cx,y)),'#df3a33',0,0,null,1);const e=B.rd(-.25,y,2);put(ell(4,5,4,8,6),MX(...e),'#ffffff');for(const[r,l]of[[.35,0],[-.35,-3]])put(rbox(24,8,1.6,.7,8,6),MX(e[0]+11*DK,e[1]+l*DK+r*8*DK,e[2]-6*DK,0,.35,r),l?'#e4e8f1':'#ffffff')}
 else if(a==='glasses'){const[p,q,y]=S.eye,c='#e9bb48';for(const x of[p,q])put(new TorusGeometry(11.6*DK,1.15*DK,6,22),MX(...B.on(x,y,3.6),0,(x-cx)/B.at(y).w*.75),c);cord(bez([p+11,y-2,p+15,y-6,q-15,y-6,q-11,y-2],5),4,1.1,c);for(const s of[-1,1]){const x=s<0?p-11.5:q+11.5,w=B.at(y).w;put(tube([[B.X(x),B.Y(y-2),B.z(x,y)+2.6*DK],[B.X(cx+s*w*.93),B.Y(y-4),B.z(cx+s*w*.93,y)+1.5*DK],[B.X(cx+s*(w+1.5)),B.Y(y-4),-6*DK]],1.1),null,c)}}
 else if(a==='book'){const[x,y]=S.lh,O=(dx,dy,dz)=>MU(x-cx-3,S.by-y+6,9,.1,-.32,.12).multiply(MU(dx,dy,dz));put(rbox(30,37,8,2),O(0,0,0),(X,Y,Z,c)=>c.set('#4577c4'),0,6,shL);put(rbox(27,34,6,1),O(2.2,0,-.2),'#fbf6e6',0,6,shL);put(rbox(5,37.4,8.6,1.8),O(-13.4,0,0),'#345f9f',0,6,shL);put(starG(7.4,1.4),O(1,-4,4.2),'#ffd45c',0,6,shL,1);for(const l of[0,1])put(rbox(14-l*4,2.2,1,.4,8,6),O(1-l*2,12-l*5,4.2),'#ffffff',0,6,shL,1)}
 else if(a==='pencil'){const[x,y]=S.hd,O=(d,s=1)=>MU(x+3-cx,S.by-y+20,10,0,0,-.22).multiply(MU(0,d,0)),h=(r,l,c)=>new CylinderGeometry(r*DK,(c??r)*DK,l*DK,8);put(h(6.6,72),O(9),'#ffd23f',0,7,shR);put(h(2.4,10,6.6),O(50),'#f7dcb0',0,7,shR);put(h(.2,5,2.4),O(57.5),'#2d2f38',0,7,shR);put(h(7,6),O(-29),'#c5ccd8',0,7,shR);put(rbox(13.4,10,13.4,4.4),O(-36),'#ef7f8f',0,7,shR)}
 else if(a==='chochin'){const[x,y]=S.hd,O=(dy,...r)=>MU(x+4-cx,S.by-y-1+dy,8,...r);put(lath([[6,-16.5],[12,-13],[15.6,-6],[16,0],[14.6,6.5],[10.5,11.5],[6,13]],18),O(0),(X,Y,Z,c)=>mixC('#ff8b3d','#ffc06a',clamp(1-abs(Y/DK-(S.by-y-1))/15,0,1),c),.55,7,shR);for(const v of[-11,-5.5,0,5.5,10])put(lath([[({'-11':13.6,'-5.5':15.9,0:16.3,5.5:15.2,10:12.2})[v],v-.55],[({'-11':13.9,'-5.5':16,0:16.4,5.5:15,10:11.7})[v],v+.55]],18),O(0),'#c9582a',.2,7,shR,1);for(const v of[-18.5,15])put(cyl(6.6*DK,6.6*DK,4*DK,12),O(v),'#3a3331',0,7,shR);put(tube([[0,17,0],[1,24,0],[-4,29,-1],[-14,27,-3]].map(p=>[p[0]*DK,p[1]*DK,p[2]*DK]),1.2),O(0),'#3a2a22',0,7,shR)}
 return P}
// 体のまわりの帯（はちまき・マフラー）。f(角度)=高さのずれ
function ringGeo(B,y,h,t,f=()=>0,n=30,sec){const C=sec||[[-1,h],[t,h*.86],[t*1.15,0],[t,-h*.86],[-1,-h]];return loft(Array.from({length:n},(_,i)=>{const q=i/n*TAU,yy=y+f(q),s=B.at(yy);return C.map(([o,u])=>{const a=B.at(yy-u),w=min(a.w,s.w+3),d=min(a.d,s.d+3);return[B.X(a.c+(w+o)*cos(q)),B.Y(yy-u),(d+o)*sin(q)*DK]})}),{cl:1})}
// マフラー：前が低く、うしろが高い。tail=前にたれるしっぽをつける（主人公は風でなびくリボンにする）
function scarfGeo(B,tail){const S=B.S,[nx,ny,k]=S.nk,c='#cd4b43',d='#b23c36',P=[[ringGeo(B,ny,9.6,5,q=>{const s=sin(q);return s>0?-1+11.5*s**1.25:-1+4*s},30,[[-2,9.8],[2.6,9.4],[4.7,5],[5,-2],[3.6,-8.4],[-2,-9.8]]),null,(x,y,z,o,nX,nY)=>o.set(nY<-.45?d:c),0]],kx=nx+21.5*k,z=(x,y,o)=>B.z(x,y)/DK+o;
 P.push([ell(9.4,8.6,6.4,12,8),MX(...B.on(kx,ny+7,4.4)),c,0]);if(!tail)return P;const strip=(x0,y0,x1,y1,w,o,col,n=5)=>P.push([loft(Array.from({length:n+1},(_,i)=>{const t=i/n,x=lerp(x0,x1,t),y=lerp(y0,y1,t),zz=z(x,y,o);return[[-w/2,0],[w/2,0],[w/2,3],[-w/2,3]].map(p=>[B.X(x+p[0]),B.Y(y),(zz+p[1])*DK])}),{flip:1}),null,col,0]);
 strip(nx+14*k,ny+12,nx+12.5*k,ny+38,11,1.4,d);strip(kx,ny+6,kx+3.6*k,ny+40,17,4,c);for(const i of[-1,0,1]){const x=kx+3.6*k+i*4.4,y=ny+37;P.push([rbox(1.1,6.5,.8,.3,8,6),MX(B.X(x),B.Y(y),(z(x,y,7.2))*DK),'#74231f',0,0,null,1])}P.push([rbox(16.6,1.1,.8,.3,8,6),MX(B.X(kx+3.4*k),B.Y(ny+33),z(kx+3.4*k,ny+33,7.2)*DK),'#74231f',0,0,null,1]);return P}
const starG=(r,h)=>{const v=[],f=(a,b,c)=>v.push(...a,...b,...c),p=i=>{const a=i/10*TAU+PI/2,q=(i%2?.45:1)*r*DK;return[cos(a)*q,sin(a)*q,0]};for(let i=0;i<10;i++){f([0,0,h*DK],p(i),p(i+1));f([0,0,-h*DK],p(i+1),p(i))}const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(v),3));g.computeVertexNormals();return g};
// 和傘：骨12本。M=ろくろ（骨の集まるところ）の位置と向き
function umb(R,M,pt=0,pv,o={}){const P=[],n=12,h=R*.5,top=h*.86,c1=o.c1||'#6c91c0',c2=o.c2||'#7fa3cf',cu=o.cu||'#46699c',ln='#1d2c4c',rib='#cfb277',add=(g,c,e=0,nl)=>P.push([g,M,c,e,pt,pv,nl]),pf=[[R,-h+top],[R*.72,-h*.62+top],[R*.36,-h*.24+top],[0,top]],pos=(r,y,q)=>[cos(q)*r*DK,y*DK,sin(q)*r*DK];
 {const v=[],w=[],col=[];for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2;for(let k=0;k<3;k++){const[r0,y0]=pf[k],[r1,y1]=pf[k+1],sc=k?1:.94,A=pos(r0,y0,a),Bb=pos(r0,y0,b),C=pos(r1,y1,b),D=pos(r1,y1,a),E=pos(r0*sc,y0,m);if(k===0)v.push(...A,...D,...E,...E,...D,...C,...E,...C,...Bb);else v.push(...A,...D,...C,...A,...C,...Bb)}}const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(v),3));g.computeVertexNormals();const N=v.length/3/n;let i=0;P.push([g,M,(x,y,z,c)=>{c.set(floor(i++/N)%2?c2:c1)},0,pt,pv]);const u=v.slice();for(let q=0;q<u.length;q+=9)for(let k=0;k<3;k++){const t=u[q+3+k];u[q+3+k]=u[q+6+k];u[q+6+k]=t}for(let q=1;q<u.length;q+=3)u[q]-=.9*DK;const g2=new BufferGeometry();g2.setAttribute('position',new BufferAttribute(new Float32Array(u),3));g2.computeVertexNormals();P.push([g2,M,cu,0,pt,pv])}
 for(let i=0;i<n;i++){const q=i/n*TAU;add(tube([pos(R*1.03,-h+top-.6,q),pos(R*.72,-h*.62+top+.6,q),pos(R*.36,-h*.24+top+.6,q),pos(1.5,top+.6,q)],.62,4),ln,0,1);add(tube([pos(R*1.02,-h+top-2,q),pos(R*.5,-h*.4+top-2,q),pos(2,top-2.4,q)],.55,3),rib,0,1);add(tube([pos(1.6,0,q),pos(R*.46,-h*.34+top-2.4,q)],.5,3),rib,0,1)}
 add(new CylinderGeometry(3*DK,3.4*DK,4*DK,10),'#4b5269');add(cyl(1.6*DK,1.6*DK,top*DK,6).translate(0,top/2*DK,0),'#4f5a70');P.push([rbox(4.6,8,4.6,1.4,8,6),M.clone().multiply(MU(0,top+3.6,0)),'#4c5a78',0,pt,pv]);return P}
// ボスのかぶと：鉢・まびさし・吹き返し・しころ・鍬形（くわがた）
function kabuto(B){const cx=B.S.cx,by=B.S.by-(B.s==='b'?12:0),P=[],O=MU(0,by-44,0),pt=(r,y,q,k=.97)=>[cos(q)*r*DK,y*DK,sin(q)*r*k*DK],arc=(r0,y0,r1,y1,a0,a1,n=22,th=2)=>loft(Array.from({length:n+1},(_,i)=>{const q=lerp(a0,a1,i/n);return[pt(r1,y1,q),pt(r1+th,y1,q),pt(r0+th,y0,q),pt(r0,y0,q)]})),g='#f2bf3f';
 P.push([lath([[50,-4],[50.5,4],[48.6,16],[43,28],[33,38],[19,45],[0,48]],24),O,'#3b404e',0]);for(let i=0;i<12;i++){const q=(i+.5)/12*TAU;P.push([tube([[50.6,2],[48.8,15],[43.2,28],[33.2,38.2],[19.2,45.2],[4,48.4]].map(p=>pt(p[0]+.4,p[1],q,1)),.9,4),O,'#1a1d26',0,0,null,1])}
 P.push([arc(58,-9,50,1,.12,PI-.12,24,2.4),O,'#232733',0],[tube(Array.from({length:25},(_,i)=>pt(59.6,-8.8,lerp(.12,PI-.12,i/24))),1.3,5),O,g,.15]);
 for(let k=0;k<3;k++){const a=-.32,b=PI+.32,r=52+k*3.4,y=-4-k*11;P.push([arc(r+4.4,y-11.5,r,y,PI-.0+.18,TAU-.18,26,2.2),O,'#3a1f24',0],[tube(Array.from({length:27},(_,i)=>pt(r+5.8,y-8,lerp(PI+.18,TAU-.18,i/26))),1.1,4),O,'#d84b45',0,0,null,1])}
 for(const s of[-1,1]){// 吹き返し：顔の横で外へひるがえる板（ふちは金）
  const F=[[47,-1],[49,11],[56,19.5],[66,22],[71.5,15],[70,5],[62,-2]],fl=(f,z)=>F.map(([x,y])=>{const c=x<56?0:(x-56)/16;return[s*(56+(x-56)*f*(1-c*.25))*DK,(9+(y-9)*f)*DK,(z+18-c*c*13)*DK]});P.push([loft([fl(1,-2),fl(1,2)],{flip:s<0}),O,'#8f2a30',0],[loft([fl(.72,2),fl(.68,2.8)],{flip:s<0}),O,'#a93b40',0,0,null,1],[tube([...fl(1,2.1),fl(1,2.1)[0]],1.2,5),O,g,.15]);
  const c=[[4,14],[14,19],[24,30],[30,43],[31.5,57],[30.4,66]],w=[4.6,5.6,5.6,5,4,1.2],z0=48;P.push([loft(c.map(([x,y],i)=>{const a=c[max(0,i-1)],b=c[min(5,i+1)],tx=b[0]-a[0],ty=b[1]-a[1],l=hypot(tx,ty),nx=-ty/l,ny=tx/l,z=z0+3+y*.06;return[[w[i],0],[0,2.2],[-w[i],0],[0,-2.2]].map(p=>[s*(x+nx*p[0])*DK,(y+ny*p[0])*DK,(z+p[1])*DK])}),{flip:s>0}),O,g,.22])}
 P.push([cylz(10,4,20),MU(0,by-31,52),g,.22],[cylz(5,5,14),MU(0,by-31,52.4),'#d23b34',.1]);return P}

// ---------- 1体分の形 ----------
function monGeo(L,o={}){const B=bodyOf(L.shape),C=DP.COL[L.color]||DP.COL.navy,b=C[0],P=[],top=B.Y(B.y0),gr=L.color==='hoshi'?['#1c1a4f','#4a3aa0','#c065b4']:L.color==='gold'?['#ffeb9a','#ffd045','#eba52a']:L.st===1?[b,b,'#28305f']:null,skin=gr?(x,y,z,c)=>{const t=clamp(1-y/top,0,1);t<.5?mixC(gr[0],gr[1],t*2,c):mixC(gr[1],gr[2],t*2-1,c)}:b,wag=L.acc.includes('wagasa'),hold=wag?(L.shape==='b'?-1:1):0,k=B.s==='b'?1.03:1;
 P.push([bodyGeo(B),null,skin,0,1]);
 for(const s of[-1,1]){const v=[s*B.sh[0]*DK,B.Y(B.sh[1]),0];if(hold===s&&!o.noitem){const hx=s*(B.s==='b'?28:B.s==='d'?35:31),hy=B.s==='b'?117:B.s==='d'?93:97,z=B.z(B.S.cx+hx,hy)/DK;P.push([loft([[B.sh[0]-2,B.sh[1],0,4],[B.sh[0]+3,B.sh[1]+8,7,7.6],[B.sh[0]+1.5,B.sh[1]+17,16,9],[abs(hx)+5,hy+4,z+6,9],[abs(hx)-1,hy+1,z+9.5,8.2],[abs(hx)-6.5,hy,z+10,4.6]].map(([x,y,zz,r],i,A)=>{const p=A[max(0,i-1)],q=A[min(A.length-1,i+1)];_t.set(s*(q[0]-p[0]),-(q[1]-p[1]),q[2]-p[2]).normalize();_u.set(0,0,1).cross(_t).normalize();_v.crossVectors(_t,_u);return Array.from({length:12},(_,j)=>{const a=j/12*TAU,c=cos(a)*r,e=sin(a)*r;return[(s*x+_u.x*c+_v.x*e)*DK,B.Y(y)+(_u.y*c+_v.y*e)*DK,(zz+_u.z*c+_v.z*e)*DK]})}),{flip:1}),null,skin,0,s<0?2:3,v])}
  else P.push([lath(ARMP,14),MU(s*B.sh[0],B.S.by-B.sh[1],1.5,0,0,s*(B.s==='d'?.13:.075),k,k,k*1.08),skin,0,s<0?2:3,v]);
  P.push([ell(11.4,13.5,12.6,14,10),MU(s*B.leg[0],12.6,1),skin,0,s<0?4:5,[s*B.leg[0]*DK,16*DK,0]])}
 if(!o.noitem)for(const a of L.acc)P.push(...accGeo(B,a,L));if(L.gear)P.push(...GEAR[L.gear](B,1));else if(L.boss||o.hat)P.push(...kabuto(B));if(o.scarf)P.push(...scarfGeo(B,0));
 return mergeA(P)}
// 形をまとめる。輪郭線用に、同じ場所の頂点の向きをならした sn も持たせる
function mergeA(parts){let n=0,nl=0;parts=[...parts.filter(p=>!p[6]),...parts.filter(p=>p[6])];const gs=parts.map(p=>{const g=p[0].index?p[0].toNonIndexed():p[0].clone();if(p[1])g.applyMatrix4(p[1]);n+=g.attributes.position.count;if(!p[6])nl=n;return[g,...p.slice(2)]});const A={position:[3],normal:[3],color:[3],glow:[1],part:[1],pv:[3],sn:[3]};for(const k in A)A[k].push(new Float32Array(n*A[k][0]));let o=0;
 for(const[g,c,e=0,p=0,v0]of gs){const v=v0||[0,0,0];const q=g.attributes.position,m=g.attributes.normal,S=new Map,K=[];A.position[1].set(q.array.subarray(0,q.count*3),o*3);A.normal[1].set(m.array.subarray(0,q.count*3),o*3);for(let i=0;i<q.count;i++){if(typeof c==='function')c(q.getX(i),q.getY(i),q.getZ(i),_c,m.getX(i),m.getY(i),m.getZ(i));else _c.set(c);A.color[1].set([_c.r,_c.g,_c.b],(o+i)*3);A.glow[1][o+i]=e;A.part[1][o+i]=p;A.pv[1].set(v,(o+i)*3);const k=q.getX(i).toFixed(4)+','+q.getY(i).toFixed(4)+','+q.getZ(i).toFixed(4);K.push(k);const s=S.get(k)||[0,0,0];s[0]+=m.getX(i);s[1]+=m.getY(i);s[2]+=m.getZ(i);S.set(k,s)}
  for(let i=0;i<q.count;i++){const s=S.get(K[i]),l=hypot(...s)||1;A.sn[1].set([s[0]/l,s[1]/l,s[2]/l],(o+i)*3)}o+=q.count}
 const r=new BufferGeometry();for(const k in A)r.setAttribute(k,new BufferAttribute(A[k][1],A[k][0]));const l=new BufferGeometry();for(const k in A)l.setAttribute(k,r.attributes[k]);l.setDrawRange(0,nl);r.userData.line=l;return r}

// ---------- 絵のような塗り（2段の影・ふちの光・輪郭線・光る目）。腕・足・頭の先は頂点シェーダーで動かす ----------
const DOPV=`attribute vec3 color,pv,sn;attribute float glow,part;uniform vec4 uArm,uLeg;uniform vec2 uTip,uTipH;uniform float uLw,uPx;varying vec3 vC,vN,vV,vO,vWp;varying float vGl,vPt;
#include <fog_pars_vertex>
mat3 rX(float a){float s=sin(a),c=cos(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 rZ(float a){float s=sin(a),c=cos(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
void main(){vC=color;vGl=glow;vPt=part;vO=position;vec3 p=position,n=normal,s=sn;
if(part>1.5){bool L=mod(floor(part+.5),2.)<.5;mat3 R;if(part<3.5||part>5.5)R=rZ(L?-uArm.x:uArm.z)*rX(L?-uArm.y:-uArm.w);else R=rX(L?-uLeg.x:-uLeg.z);p=R*(p-pv)+pv;n=R*n;s=R*s;if(part>3.5&&part<5.5){p.z+=(L?uLeg.x:uLeg.z)*.12;p.y+=L?uLeg.y:uLeg.w;}}
else if(part>.5){float k=smoothstep(uTipH.x,uTipH.y,p.y);p.xz+=uTip*k*k;}
vec4 w=modelMatrix*vec4(p,1.);vWp=w.xyz;vec4 mvPosition=viewMatrix*w;vN=normalize(normalMatrix*n);
#ifdef LINE
float sc=length(modelMatrix[1].xyz);mvPosition.xyz+=normalize(normalMatrix*s)*max(uLw*sc,-mvPosition.z*uPx);mvPosition.xyz*=1.+.018*sc/max(.2,-mvPosition.z);
#endif
vV=-mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,DOPF=`uniform vec3 uShade,uRimC,uLineC,uChL,uTint;uniform float uGray,uFlash,uGold,uNt,uOpen,uMood,uPh,uT,uSoft,uEyeC;uniform vec4 uEye;uniform sampler2D uLit;varying vec3 vC,vN,vV,vO,vWp;varying float vGl,vPt;
#include <fog_pars_fragment>
vec3 gry(vec3 c){float g=dot(c,vec3(.25,.65,.1));return uTint*(sqrt(g)*.86+.1)*.58;}
vec3 lit(){return vec3(1.,.58,.22)*texture2D(uLit,vWp.xz/${WS.toFixed(1)}+.5).r*2.1;}
void main(){bool skin=vPt>.5&&vPt<5.5;vec3 o;
#ifdef LINE
o=skin?uLineC:mix(vC*.17,vec3(.012,.016,.04),.3);o=mix(o,vec3(.055,.045,.085),uGray);o=mix(o,vec3(.30,.13,.0),uGold);o*=.55+.45*uChL+lit()*.3;
#else
vec3 N=normalize(vN),V=normalize(vV);float t=smoothstep(-.02,.06,dot(N,vec3(-.44,.66,.61))),f=1.-max(dot(N,V),0.),r=smoothstep(.60,.70,f)*smoothstep(.34,.5,dot(N,vec3(-.70,.62,.35)));
vec3 c=vC*mix(skin?uShade:vec3(.52,.50,.60),vec3(1.),t);c=mix(c,skin?uRimC:min(vC*1.35+.06,vec3(1.)),r*.85);c=mix(c,gry(c),uGray);c=mix(c,vec3(1.,.66,.08)*(.42+dot(c,vec3(.8)))+r*.4,uGold);
o=c*(uChL+lit()*.8);o=mix(o,vC,vGl);
if(vPt>.5&&vPt<1.5&&vO.z>0.){float R=uEye.w,k=fract(uT*.17+uPh),op=max(.1,uOpen*(1.-.92*smoothstep(0.,.008,k)*smoothstep(.032,.022,k))),z=abs(vO.z-uEye.z)*.5;vec2 q=vec2(abs(vO.x-uEyeC)-uEye.x,vO.y-uEye.y);float d=length(vec3(q.x,q.y/op,z)),a=max(fwidth(q.x)+fwidth(q.y),.0006)*.7,e;
if(uMood<.5)e=smoothstep(R+a,R-a,d);
else if(uMood<1.5){vec2 g=q/vec2(1.55,1.5);e=smoothstep(R+a,R-a,length(vec3(g,z)))*smoothstep(-a,a,(q.x*.46+R*.28)*op-q.y)*step(.2,op)+smoothstep(R*.16+a,R*.16-a,abs(q.y))*smoothstep(R*1.5,R*1.4,abs(q.x))*step(op,.2);}
else if(uMood<2.5){vec2 g=vec2(q.x+q.y,q.x-q.y)*.7071;e=smoothstep(R*.30+a,R*.30-a,min(abs(g.x),abs(g.y)))*smoothstep(R*1.3+a,R*1.3-a,max(abs(g.x),abs(g.y)));}
else{float g=abs(length(vec2(q.x,q.y+R*.62))-R*1.12);e=smoothstep(R*.32+a,R*.32-a,g)*smoothstep(-R*.42,-R*.2,q.y);}
vec3 ec=mix(vec3(1.),vec3(1.,.16,.56),uGray);float ha=smoothstep(R*1.95,R*.9,length(vec3(q,z)))*.46*max(op,.4);if(uMood>1.5)ha*=.5;else if(uMood>.5)ha*=smoothstep(-R*.15,R*.25,(q.x*.46+R*.28)*op-q.y);o=mix(o,mix(o*1.25+.12,ec,.55),ha);if(uMood<.5)o=mix(o,vC*uShade*uChL,smoothstep(R*1.26+a,R*1.14,d)*uSoft*.55*(1.-uGray));o=mix(o,ec,e);}
o=mix(o,vec3(1.),uFlash);
#endif
gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
#include <fog_fragment>
}`;
Object.assign(U,{uPx:{value:.002},uChL:{value:new Color('#fff')}});
const fogU=()=>({fogColor:{value:new Color()},fogNear:{value:1},fogFar:{value:999}});
function dopMat(L){const B=bodyOf(L.shape),C=DP.COL[L.color]||DP.COL.navy,c=h=>new Color(h),b=c(C[0]),s=c(C[1]),[e1,e2,ey]=B.S.eye,R=(L.boss?6.6:6.2)*DK;s.r/=b.r;s.g/=b.g;s.b/=b.b;
 const u={uGray:{value:0},uFlash:{value:0},uGold:{value:0},uShade:{value:s},uRimC:{value:c(C[2])},uLineC:{value:c(C[3])},uEye:{value:new Vector4((e2-e1)/2*DK,B.Y(ey),B.z(e2,ey),R)},uEyeC:{value:B.X((e1+e2)/2)},uOpen:{value:1},uMood:{value:L.boss?1:0},uPh:{value:Math.random()},uSoft:{value:/pink|gold|yama|sora|koori/.test(L.color)?1:0},uArm:{value:new Vector4(0,0,0,0)},uLeg:{value:new Vector4(0,0,0,0)},uTip:{value:new Vector2()},uTipH:{value:new Vector2(B.Y(B.S.eye[2]-20),B.Y(B.y0)+.02)},uLw:{value:L.boss?.022:.026}};
 const mk=line=>new ShaderMaterial({uniforms:{...u,uT:U.uT,uLit:U.uLit,uTint:U.uTint,uNt:U.uNt,uPx:U.uPx,uChL:U.uChL,...fogU()},vertexShader:DOPV,fragmentShader:DOPF,defines:line?{LINE:1}:{},side:line?BackSide:FrontSide,fog:true}),m=mk(0),l=mk(1);m.u=u;return[m,l]}
function makeDop(L,q,o={}){const g=new Group(),[mt,ln]=dopMat(L),G=monGeo(L,o),m=new Mesh(G,mt),ol=new Mesh(G.userData.line,ln);m.castShadow=q>0;g.add(m,ol);const it=o.noitem?[]:L.acc,b=L.shape==='b',lim=[it.includes('wagasa')&&b?.06:it.includes('book')?.5:1,it.includes('wagasa')&&!b?.06:it.some(a=>/furoshiki|pencil|chochin/.test(a))?.55:1];return{g,m,ol,mt,u:mt.u,B:bodyOf(L.shape),lim}}
// 腕と足：[左上げ, 左ふり, 右上げ, 右ふり]（ラジアン）、[左ふり, 左上げ, 右ふり, 右上げ]
function limbs(e,a,f,k=1){const A=e.u.uArm.value,F=e.u.uLeg.value,l=e.lim||[1,1];A.set(lerp(A.x,a[0]*l[0],k),lerp(A.y,a[1]*l[0],k),lerp(A.z,a[2]*l[1],k),lerp(A.w,a[3]*l[1],k));if(f)F.set(lerp(F.x,f[0],k),lerp(F.y,f[1],k),lerp(F.z,f[2],k),lerp(F.w,f[3],k))}
// 表情：0=ふつう 1=おこる 2=目がまわる 3=にっこり
function mood(e,v,t){const u=e.mt.u;u.uMood.value=v;const k=e.mk=(e.mk||0)+1;if(t)wait(t).then(()=>{if(e.mk===k)u.uMood.value=0})}

// 風でなびくマフラーのしっぽ。両はしに暗いふちをつけて、輪郭線のように見せる
function ribbon(n0,w,seg,col,ln='#74231f'){const n=n0*2,g=new BufferGeometry(),M=6,P=new Float32Array((n+1)*M*3),N=new Float32Array((n+1)*M*3),C=new Float32Array((n+1)*M*3),I=[],X=[-1,-.76,-.76,.76,.76,1];for(let i=0;i<=n;i++){for(let k=0;k<M;k++){_c.set(k<2||k>3||i===n?ln:col);if(k===2)_c.multiplyScalar(1.12);N[(i*M+k)*3+1]=1;C.set([_c.r,_c.g,_c.b],(i*M+k)*3)}if(i<n)for(const k of[0,2,4])I.push(i*M+k,i*M+k+1,i*M+k+M,i*M+k+M,i*M+k+1,i*M+k+M+1)}
 g.setAttribute('position',new BufferAttribute(P,3).setUsage(DynamicDrawUsage));g.setAttribute('normal',new BufferAttribute(N,3));g.setAttribute('color',new BufferAttribute(C,3));g.setIndex(I);const mt=new ShaderMaterial({uniforms:{uChL:U.uChL,uLit:U.uLit,...fogU()},side:DoubleSide,fog:true,vertexShader:`attribute vec3 color;varying vec3 vC,vWp;
#include <fog_pars_vertex>
void main(){vC=color;vWp=position;vec4 mvPosition=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform vec3 uChL;uniform sampler2D uLit;varying vec3 vC,vWp;
#include <fog_pars_fragment>
void main(){gl_FragColor=vec4(vC*(uChL+vec3(1.,.58,.22)*texture2D(uLit,vWp.xz/${WS.toFixed(1)}+.5).r*1.7)*(gl_FrontFacing?1.:.82),1.);
#include <colorspace_fragment>
#include <fog_fragment>
}`});const m=new Mesh(g,mt);m.frustumCulled=false;scene.add(m);const p=Array.from({length:n0+1},()=>[0,0,0,0,0,0]),cr=(i,k)=>{const j=i>>1,b=p[j][k];if(!(i&1))return b;const c=p[j+1][k],a=p[max(0,j-1)][k],d=p[min(n0,j+2)][k];return(9*(b+c)-a-d)/16};
 return{m,reset(x,y,z){for(const q of p){q[0]=q[3]=x;q[1]=q[4]=y;q[2]=q[5]=z}},
  // c：体（円柱）にめりこまないように外へ押し出す [x, z, 半径, 下, 上]
  up(dt,x,y,z,yaw,wind=1,c){dt=min(dt,.033);p[0][0]=x;p[0][1]=y;p[0][2]=z;const bx=-sin(yaw),bz=-cos(yaw);
  for(let i=1;i<=n0;i++){const q=p[i],vx=(q[0]-q[3])*.9,vy=(q[1]-q[4])*.9,vz=(q[2]-q[5])*.9;q[3]=q[0];q[4]=q[1];q[5]=q[2];const t=U.uT.value*7+i*.9;q[0]+=vx+(bx*1.6+sin(t)*.9)*wind*dt*dt*18;q[1]+=vy-7*dt*dt+cos(t*1.1)*.5*dt*dt*18*wind;q[2]+=vz+(bz*1.6+cos(t*.9)*.9)*wind*dt*dt*18}
  for(let k=0;k<3;k++)for(let i=1;i<=n0;i++){const a=p[i-1],b=p[i],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],d=hypot(dx,dy,dz)||.001,f=(d-seg)/d;b[0]-=dx*f;b[1]-=dy*f;b[2]-=dz*f;if(c&&b[1]>c[3]&&b[1]<c[4]){const ex=b[0]-c[0],ez=b[2]-c[1],l=hypot(ex,ez)||.001;if(l<c[2]){b[0]=c[0]+ex/l*c[2];b[2]=c[1]+ez/l*c[2]}}}
  const ry=w*.12,rx=cos(yaw)*w*.5,rz=-sin(yaw)*w*.5;for(let i=0;i<=n;i++){const s=1-i/n*.1,X0=cr(i,0),Y0=cr(i,1),Z0=cr(i,2);for(let k=0;k<M;k++){const e=X[k]*s,j=(i*M+k)*3;P[j]=X0+rx*e;P[j+1]=Y0+ry*X[k];P[j+2]=Z0+rz*e}}g.attributes.position.needsUpdate=true}}}

// ---------- 主人公：きみの影から生まれた相棒（2Dの画面で育てている子）。赤いマフラーは冒険のしるし ----------
let hero;
function makeHero(L,q,wear){const hat=wear==='kabuto',head=a=>/kasa|hachimaki/.test(a)&&a!=='wagasa',g=new Group(),body=new Group();if(wear==='kasa')L={...L,shape:'c'};const K=bodyOf(L.shape),D=makeDop({...L,acc:[...L.acc.filter(a=>a!=='scarf'&&a!=='wagasa'&&a!==wear&&!((hat||head(wear))&&head(a))),...(wear&&!hat?[wear]:[])]},q,{scarf:1,hat});body.add(D.g);g.add(body);
 const um=new Group(),ug=mergeA([[cyl(1.8*DK,1.8*DK,112*DK,7),MU(0,46,0),'#4f5a70',0],...umb(82,MU(0,92,0))]),[uma,uml]=dopMat({shape:'a',color:'navy',acc:[]});um.add(new Mesh(ug,uma),new Mesh(ug.userData.line,uml));um.children[0].castShadow=q>0;um.visible=false;body.add(um);
 scene.add(g);const sh=new Mesh(new CircleGeometry(.62,20).rotateX(-PI/2),new MeshBasicMaterial({color:'#0b1330',transparent:true,opacity:.34,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));sh.renderOrder=3;scene.add(sh);
 const k=K.S.nk;hero={g,body,m:D.m,mt:D.mt,u:D.u,K,um,sh,L,x:SPAWN.x,y:30,z:SPAWN.z,vx:0,vy:0,vz:0,yaw:PI,ground:false,jumps:0,coy:0,buf:0,dash:0,dcd:0,glide:false,held:0,sq:1,sqv:0,run:0,spin:0,safe:[SPAWN.x,SPAWN.z],wet:0,lock:false,stun:0,inv:0,gl:0,ug:0,tx:0,tz:0,tvx:0,tvz:0,scarf:ribbon(10,.25,.15,'#cd4b43'),sc2:ribbon(7,.19,.14,'#b23c36'),hat,nk:[K.X(k[0]+30*k[2]),K.Y(k[1]+6),K.z(k[0]+30*k[2],k[1]+6)+.09],br:K.at(k[1]+14).w*DK+.05};hero.scarf.reset(hero.x,hero.y,hero.z);hero.sc2.reset(hero.x,hero.y,hero.z);return hero}

// 島の子（はじめはモヤにとりつかれて灰色。思い出すと色がもどって仲間になる）
let hazeG,beamM;
function makeMon(L,x,z,q,o={}){const D=makeDop(L,q),{g,mt}=D,k=o.k||1.18;g.scale.setScalar(k);const y=o.y??H(x,z);g.position.set(x,y,z);scene.add(g);
 const e={g,m:D.m,mt,u:D.u,lim:D.lim,L,x,y,z,k,yaw:o.yaw??0,ph:rnd(9),free:false,seen:0,sq:1,hop:0,home:[x,z],gold:!!o.gold,...o};mt.u.uGray.value=1;
 if(!o.nohaze){hazeG=hazeG||merge(Array.from({length:9},(_,i)=>{const a=i/9*TAU,r=.72+.16*((i*7)%3);return[ico(.2+.09*((i*5)%3),1),MX(cos(a)*r,.12+((i*4)%9)*.085,sin(a)*r),i%2?'#5a4580':'#33284f']}));
  e.haze=new Mesh(hazeG,new MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.62,depthWrite:false}));e.haze.renderOrder=4;g.add(e.haze);
  beamM=beamM||new ShaderMaterial({transparent:true,depthWrite:false,side:DoubleSide,blending:AdditiveBlending,uniforms:{uT:U.uT},vertexShader:'varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float vY;uniform float uT;void main(){gl_FragColor=vec4(vec3(1.,.78,.25)*pow(1.-vY,1.6)*(.3+.06*sin(uT*3.)),1.);}'});
  e.beam=new Mesh(new CylinderGeometry(.5,.5,13,12,1,true),beamM);e.beam.position.set(x,y+7.4,z);e.beam.renderOrder=5;scene.add(e.beam)}
 return e}

// ---------- つぶつぶ・輪っか ----------
let fx;
function makeFx(){const mk=(N,add)=>{const g=new BufferGeometry(),A={p:new Float32Array(N*3),c:new Float32Array(N*3),s:new Float32Array(N*3)};g.setAttribute('position',new BufferAttribute(A.p,3).setUsage(DynamicDrawUsage));g.setAttribute('aC',new BufferAttribute(A.c,3).setUsage(DynamicDrawUsage));g.setAttribute('aS',new BufferAttribute(A.s,3).setUsage(DynamicDrawUsage));
  const m=new Points(g,new ShaderMaterial({transparent:true,depthWrite:false,blending:add?AdditiveBlending:NormalBlending,uniforms:{uH:{value:700}},vertexShader:'attribute vec3 aC,aS;varying vec3 vC;varying vec2 vS;uniform float uH;void main(){vC=aC;vS=aS.yz;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(aS.x*uH/max(-p.z,.1),220.);gl_Position=projectionMatrix*p;}',
   fragmentShader:`varying vec3 vC;varying vec2 vS;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),a;int k=int(vS.y+.5);
if(k==0)a=pow(max(0.,1.-r),1.7);else if(k==1)a=smoothstep(1.,.86,r);else if(k==2){vec2 q=abs(p);a=smoothstep(.34,.0,pow(q.x,.55)*pow(q.y,.55)+max(q.x,q.y)*.22-.08)*smoothstep(1.,.7,r);}else if(k==3){float s=vS.x*9.;p=mat2(cos(s),-sin(s),sin(s),cos(s))*p;p.y*=1.9;a=smoothstep(1.,.8,length(p));}else a=smoothstep(1.,.9,r)*smoothstep(.62,.8,r);
gl_FragColor=vec4(vC,a*min(1.,vS.x*(k==3?4.:1.6)));
#include <colorspace_fragment>
}`}));m.frustumCulled=false;m.renderOrder=6;scene.add(m);return{g,A,m,N,i:0,P:Array.from({length:N},()=>({l:0}))}};
 const S=[mk(520,false),mk(700,true)],rings=[];const rg=new RingGeometry(.86,1,44).rotateX(-PI/2);for(let i=0;i<14;i++){const m=new Mesh(rg,new MeshBasicMaterial({transparent:true,depthWrite:false,side:DoubleSide,blending:AdditiveBlending}));m.visible=false;m.renderOrder=6;scene.add(m);rings.push({m,t:9,d:1})}
 fx={S,rings,resize(h,fov){for(const s of S)s.m.material.uniforms.uH.value=h/(2*Math.tan(fov*PI/360))},
  p(o){const s=S[o.add?1:0],q=s.P[s.i=(s.i+1)%s.N];Object.assign(q,{x:o.x,y:o.y,z:o.z,vx:o.vx||0,vy:o.vy||0,vz:o.vz||0,g:o.g||0,dr:o.dr||0,l:o.l||1,L:o.l||1,s:o.s||.2,k:o.k||0,gr:o.gr||0,c:_c.set(o.c||'#fff').getHex()})},
  burst(x,y,z,o){const n=o.n||16;for(let i=0;i<n;i++){const a=rnd(TAU),e=o.flat?0:Math.acos(rnd(-.35,1)),v=(o.sp||5)*rnd(.45,1),h=o.flat?1:sin(e);fx.p({x:x+cos(a)*h*(o.r||0),y:y+rnd(-.1,.1),z:z+sin(a)*h*(o.r||0),vx:cos(a)*h*v,vz:sin(a)*h*v,vy:(o.flat?rnd(.2,1):cos(e)*v)+(o.up||0),g:o.g??9,dr:o.dr??1.2,l:(o.l||.8)*rnd(.7,1.2),s:(o.s||.25)*rnd(.6,1.3),k:o.k,c:Array.isArray(o.c)?o.c[floor(rnd(o.c.length))]:o.c,add:o.add,gr:o.gr})}},
  ring(x,y,z,o={}){const r=rings.reduce((a,b)=>a.t/a.d>b.t/b.d?a:b);r.t=0;r.d=o.d||.5;r.r0=o.r0||.3;r.r1=o.r1||3;r.a=o.a||.9;r.m.position.set(x,y,z);r.m.material.color.set(o.c||'#fff');r.m.rotation.set(o.rx||0,o.ry||0,0);r.m.visible=true},
  up(dt){for(const s of S){let n=0;const{p,c,s:sz}=s.A;for(const q of s.P){if(q.l<=0)continue;q.l-=dt;if(q.l<=0)continue;const d=exp(-q.dr*dt);q.vx*=d;q.vz*=d;q.vy=q.vy*d-q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.k===3){q.x+=sin(U.uT.value*3+q.L*30)*dt*.7}p[n*3]=q.x;p[n*3+1]=q.y;p[n*3+2]=q.z;_c.setHex(q.c);c[n*3]=_c.r;c[n*3+1]=_c.g;c[n*3+2]=_c.b;const f=q.l/q.L;sz[n*3]=q.s*(q.k===3?1:q.gr?1+(1-f)*q.gr:.35+.65*f);sz[n*3+1]=q.k===3?f:f;sz[n*3+2]=q.k;n++}s.g.setDrawRange(0,n);for(const k in s.g.attributes)s.g.attributes[k].needsUpdate=true}
   for(const r of rings){if(!r.m.visible)continue;r.t+=dt;const f=r.t/r.d;if(f>=1){r.m.visible=false;continue}const e=1-(1-f)**3;r.m.scale.setScalar(lerp(r.r0,r.r1,e));r.m.material.opacity=(1-f)*r.a}}}}

// 島ごとのボスと、とりつかれた子のすがた。景色（STG.k）でえらぶので、まぼろしの島でも組み合わせがかわる
// 子の正体は、2Dの図鑑と同じ子のまま。とりつかれている間だけボスのかざり（gear）をかぶらされていて、助けるとはずれる
// boss：肩書き, 名前, 体の形, 色, かざり, 攻撃（88-moves.js）, よけ方のヒント　kid：かざり, 動き（kidMove）, モヤの色
const FOES=[
 {t:'忘却大王',n:'ボーキャック',atk:'slam',how:'輪がきたら、ジャンプでかわせ！'},
 {t:'忘却船長',n:'ウッカリン',shape:'d',color:'umi',gear:'pirate',atk:'surf',how:'高波のすきまへ走れ！',mv:'crab',hz:'#5fc6e8'},
 {t:'忘却天狗',n:'ドワスレ',shape:'c',color:'tengu',gear:'tengu',atk:'twist',how:'たつまきの間をすりぬけろ！',mv:'float',hz:'#ff9a6a'},
 {t:'忘却女帝',n:'マッシロン',shape:'b',color:'koori',gear:'crown',atk:'spike',how:'光った線から、はなれろ！',mv:'slide',hz:'#a8dcff'},
 {t:'忘却大鬼',n:'カッカドン',shape:'a',color:'oni',gear:'horn',atk:'bar',how:'まわる炎を、ジャンプでとびこえろ！',mv:'stomp',hz:'#ff7a4a'},
 {t:'忘却魔女',n:'ポカーナ',shape:'c',color:'majo',gear:'witch',atk:'meteor',how:'流れ星がくる。丸い印から出ろ！',mv:'blink',hz:'#c79cff'}];
const FCOL={umi:['#1f7f95','#135a72','#7fe0e6','#08283a'],tengu:['#b83a34','#872832','#ff9f7a','#3a0d18'],koori:['#8dbce6','#5f8fc6','#f4fbff','#1f4278'],oni:['#4d2f3a','#301b27','#ff8a4a','#170a12'],majo:['#4a349c','#30216f','#d3a8ff','#140c38']};
const foe=()=>FOES[STG.k]||FOES[0],foeCol=()=>{DP={...DP,COL:{...DP.COL,...FCOL}}};
// ---------- かざり ----------
// big=1 はボス（せなかや手のかざりもつく）。部品の書き方は accGeo と同じ
const GEAR={
 // 頭にかぶるもの：目の少し上の太さに合わせる。返り値は [半径, 頭のてっぺんまでの高さ, 行列を作る関数]
 hat(B,up=21){const y=B.S.eye[2]-up,a=B.at(y),r=a.w+2.5;return[r,y-B.y0+4,(x=0,h=0,z=0,...o)=>MU(a.c-B.S.cx+x,B.S.by-y+h,z,...o)]},
 hand(B){const[x,y]=B.S.hd,pv=[B.sh[0]*DK,B.Y(B.sh[1]),0];return[(d,o=0,z=0,...r)=>MU(x+3-B.S.cx,B.S.by-y+16,11,0,0,-.2).multiply(MU(o,d,z,...r)),pv]},
 pirate(B,big){const[r,h,O]=GEAR.hat(B),P=[],c='#27304f',g='#f2bf3f',N=40,brim=(k,o)=>Array.from({length:N},(_,i)=>{const q=i/N*TAU,s=abs(sin(q)),R=r*(1.02+k*(.62-.3*s)),y=h*(.02+k*.78*s**1.4)+o;return[cos(q)*R*DK,y*DK,sin(q)*R*DK]});
  P.push([lath([[r,-3],[r*1.02,h*.3],[r*.9,h*.72],[r*.6,h*.98],[0,h*1.06]],24),O(),c,0]);const rs=[brim(0,-3),brim(1,0),brim(1,2.6),brim(0,1)];P.push([loft(Array.from({length:N},(_,i)=>rs.map(a=>a[i])),{cl:1}),O(),c,0]);{const e=brim(1,1.4);P.push([tube([...e,e[0],e[1]],1.8,5),O(),g,.15])}
  {const z=r*1.4,y=h*.46;P.push([ell(8,7.4,2.4,12,8),O(0,y+2,z),'#fff6e0',.12],[rbox(8,5,3,1.4,8,6),O(0,y-5.4,z),'#fff6e0',.12]);for(const s of[-1,1])P.push([ell(2.1,2.4,1.4,8,6),O(s*3.1,y+2,z+2),c,0,0,null,1],[rbox(24,2.6,2,.9,8,6),O(0,y-1,z-1.6,0,0,s*.62),'#fff6e0',.12])}
  if(big){for(let i=0;i<7;i++){const t=i/6;P.push([ell(6.5-t*2,10-t*2,3,8,6),O(-r*(.75+t*.62),h*(.75+sin(t*2.6)*.55),-4-t*10,0,0,.7+t*1.1),i%2?'#ff6b5c':'#ff8a72',0])}
   const[H2,pv]=GEAR.hand(B),m='#c9d3e2';P.push([cylz(3,3),H2(0),m,0,7,pv],[new CylinderGeometry(3.4*DK,3.4*DK,56*DK,8),H2(8),m,0,7,pv],[rbox(30,5.5,5.5,2,8,6),H2(28),'#a5713f',0,7,pv],[new TorusGeometry(6*DK,2*DK,6,14),H2(42),m,0,7,pv],[tube(Array.from({length:13},(_,i)=>{const q=PI+i/12*PI;return[cos(q)*22*DK,sin(q)*19*DK,0]}),3.2,6),H2(0),m,0,7,pv]);for(const s of[-1,1])P.push([new ConeGeometry(6.5*DK,12*DK,4),H2(3,s*22,0,0,0,-s*.25),m,0,7,pv]);P.push(...scarfGeo(B,0))}return P},
 tengu(B,big){const S=B.S,cx=S.cx,ey=S.eye[2],P=[],k=big?1.25:1,n=B.on(cx,ey+11,-2);P.push([new CylinderGeometry(4.2*k*DK,7*k*DK,30*k*DK,10).rotateX(PI/2).translate(0,0,15*k*DK),MX(...n,-.16),(x,y,z,c)=>mixC('#d8322e','#ff7a55',clamp((z-n[2])/(30*k*DK),0,1),c),.06],[ell(4.7*k,4.7*k,4.7*k,10,8),MX(n[0],n[1]+sin(.16)*30*k*DK,n[2]+cos(.16)*30*k*DK),'#ff7a55',.1]);
  const y=ey-27,t=B.tl(cx,y);P.push([new CylinderGeometry(8*k*DK,11*k*DK,13*k*DK,6),MX(...B.on(cx,y,2),t*.5+.25),'#23283a',0],[ell(3*k,3*k,3*k,8,6),MX(...B.on(cx,y,11*k)),'#f2bf3f',.2]);{const e=[-1,1];for(const s of e){P.push([tube([...Array(7)].map((_,i)=>B.rd(PI/2+s*(.1+i*.24),y+i*1.4,1.2)),1.4,4),null,'#f2bf3f',0]);P.push([rbox(19*k,6*k,5*k,2.4,10,6),MX(...B.on(cx+s*17,ey-14,2),0,s*.45,s*.42),'#fffaf0',0])}}
  // つばさ
  const wk=big?1.35:.8,wc=big?'#20263c':'#39405c',sy=B.Y(B.sh[1]+4);for(const s of[-1,1])for(let i=0;i<5;i++){const a=.95-i*.36,l=(50-i*4)*wk;P.push([ell(l/2,6.6*wk,2.6,10,6),MX(s*(17*DK+cos(a)*l*.55*DK),sy+sin(a)*l*.55*DK,-B.at(B.sh[1]).d*DK-(2+i*1.2)*DK,0,s*.3,s*a),i%2?wc:'#4a5578',0])}
  if(big){for(let i=0;i<13;i++){const q=PI+.05+i/12*(PI-.1),yy=ey-8+abs(sin(i*2.1))*4;P.push([jigG(ell(11,17,10,8,6),.12,i+1),MX(...B.rd(q,yy,4),0,0,0),i%2?'#ffffff':'#e6e2ee',0])}
   for(let i=0;i<5;i++)P.push([new ConeGeometry((8-abs(i-2)*1.4)*DK,(26-abs(i-2)*5)*DK,6),MX(B.X(cx+(i-2)*8),B.Y(ey+31+(2-abs(i-2))*3),B.z(cx+(i-2)*8,ey+27)+2*DK,PI+.14),i%2?'#ffffff':'#e6e2ee',0]);
   const[H2,pv]=GEAR.hand(B);P.push([new CylinderGeometry(2.4*DK,2.8*DK,30*DK,7),H2(4),'#7a4a30',0,7,pv]);for(let i=0;i<7;i++){const a=(i-3)*.42,l=36-abs(i-3)*4;P.push([ell(6.4,l/2,2,8,8),H2(20,0,0,0,0,-a).multiply(MU(0,l*.55,0)),i%2?'#4f9f4a':'#6cc05a',0,7,pv])}}return P},
 crown(B,big){const[r,h,O]=GEAR.hat(B,big?26:22),P=[],n=big?11:9,H=big?40:26,ice=(x,y,z,c)=>mixC('#5aa6e8','#f4fcff',clamp((y-B.Y(B.S.eye[2]-20))/(H*DK),0,1),c);P.push([lath([[r-1,-4],[r+3.4,-4],[r+3.4,5],[r-1,5]],n*2),O(),'#dff2ff',.15]);
  for(let i=0;i<n;i++){const q=PI/2+i/n*TAU,l=H*(i===0?1.3:i%2?.72:1),R=r+1.5;P.push([new ConeGeometry((big?8:7)*DK,l*DK,5),O(cos(q)*R,3+l*.46,sin(q)*R,sin(q)*.2,0,-cos(q)*.2),ice,.25])}P.push([ell(4.6,6,3,8,6),O(0,1,r+4.4),'#ff6bb0',.45]);
  if(big){P.push([ringGeo(B,B.S.nk[1]+2,11,8,q=>sin(q)*3,26),null,'#ffffff',.05]);for(const s of[-1,1])for(let i=0;i<3;i++)P.push([new ConeGeometry((9-i*1.6)*DK,(34-i*7)*DK,5),MX(s*(B.sh[0]+7+i*7)*DK,B.Y(B.sh[1]-9+i*7),-3*DK,0,0,-s*(.45+i*.32)),(x,y,z,c)=>mixC('#7fc0f0','#ffffff',clamp((abs(x)/DK-B.sh[0])/34,0,1),c),.2]);
   const[H2,pv]=GEAR.hand(B);P.push([new CylinderGeometry(2.6*DK,2.6*DK,92*DK,8),H2(8),'#dff2ff',.05,7,pv]);for(let i=0;i<3;i++)P.push([rbox(38,4.6,4.6,1.8,8,6),H2(66,0,0,0,0,i*PI/3),'#bfe6ff',.35,7,pv]);P.push([ell(6,6,6,8,6),H2(66),'#ff6bb0',.45,7,pv])}return P},
 horn(B,big){const S=B.S,P=[],cx=S.cx,k=big?1.4:1,y=S.eye[2]-26;for(const s of[-1,1]){const b=B.rd(PI/2-s*.95,y,-3),p=[0,.25,.5,.75,1].map(t=>[b[0]+s*(sin(t*1.7)*17*k)*DK,b[1]+(t*36*k)*DK,b[2]-t*3*DK]);P.push([loft(p.map((v,i)=>Array.from({length:10},(_,j)=>{const q=j/10*TAU,r=(8.4-1.9*i)*k*DK;return[v[0]+cos(q)*r,v[1]-s*cos(q)*r*.5,v[2]+sin(q)*r]}))),null,(x,yy,z,c)=>{const t=(yy-b[1])/(36*k*DK);c.set(floor(t*7)%2?'#e8c987':'#fff0c8')},.05])}
  for(let i=0;i<(big?9:5);i++){const q=big?PI*1.02+i/8*PI*.96:PI*1.15+i/4*PI*.7,l=(big?34:20)*(1-.25*(i%2)),yy=y+(i%2?4:0);P.push([new ConeGeometry((big?10:7)*DK,l*DK,6),MX(...B.rd(q,yy,1),-.55,0,-cos(q)*.45).multiply(MU(0,l*.35,0)),(X,Y,Z,c)=>mixC('#ff5a1c','#ffe04a',clamp((Y-B.Y(yy)+4*DK)/(l*.9*DK),0,1),c),.55])}
  if(big){P.push([ringGeo(B,S.ch[1]+5,10,3,()=>0,40),null,(x,yy,z,c)=>c.set(sin(atan2(z,x)*13+yy*26)>.35?'#2b2028':'#ffc23a'),0]);for(const s of[-1,1])P.push([new ConeGeometry(3.4*DK,9*DK,6),MX(...B.on(cx+s*9,S.eye[2]+22,1.5),.1),'#fff6e0',.1]);
   const[H2,pv]=GEAR.hand(B),I='#565b6c';P.push([new CylinderGeometry(3.2*DK,3.2*DK,30*DK,8),H2(-4),'#8a4a34',0,7,pv],[new CylinderGeometry(12*DK,6*DK,56*DK,8),H2(38),I,0,7,pv],[ell(12,5,12,10,6),H2(66),I,0,7,pv]);for(let j=0;j<4;j++)for(let i=0;i<6;i++){const q=i/6*TAU+j*.5,R=7+j*1.7;P.push([new ConeGeometry(2.4*DK,6*DK,5),H2(18+j*13,cos(q)*R,sin(q)*R).multiply(MX(0,0,0,0,-q,-PI/2)),'#ffd23f',.1,7,pv])}}return P},
 witch(B,big){const[r,h,O]=GEAR.hat(B,20),P=[],H=h+(big?40:26),c='#2c2270',N=9;P.push([lath([[r*.9,-3],[r*(big?1.8:1.62),-6],[r*(big?1.82:1.64),-3.5],[r*1.05,2]],28),O(0,0,0,.07),c,0]);
  P.push([loft(Array.from({length:N},(_,i)=>{const t=i/(N-1),R=(r+1)*(1-t)**.8+.6,x=t**2.2*(big?26:16),y=t*H;return Array.from({length:18},(_,j)=>{const q=j/18*TAU;return[(x+cos(q)*R)*DK,(y+cos(q)*R*t*-.5)*DK,sin(q)*R*DK]})}),{flip:1}),O(),c,0],[lath([[r+1.6,1],[r+2.6,2],[r+.2,10],[r-2,10]],24),O(0,0,0,.05),'#ffd23f',.12],[starG(big?13:10,4),O(0,8,r+3.4),'#fff3b0',.6],[starG(7,3),O((big?26:16)+2,H+2,0),'#ffd23f',.7]);
  for(const[q,t,s]of[[.6,.32,4],[2.4,.42,3.4],[1.35,.58,3],[4.2,.35,4],[5.2,.5,3]]){const R=(r+1)*(1-t)**.8+1.2;P.push([starG(s,1.4),O(cos(q)*R+t**2.2*20,t*H,sin(q)*R,0,PI/2-q),'#9be7ff',.5,0,null,1])}
  if(big){P.push([ringGeo(B,B.S.nk[1]+3,10,6,q=>sin(q)*4,26),null,'#ff9ec4',0]);const[H2,pv]=GEAR.hand(B);P.push([new CylinderGeometry(2.4*DK,2.4*DK,66*DK,7),H2(6),'#e9d2ff',0,7,pv],[starG(19,7),H2(50),'#ffd23f',.6,7,pv],[new TorusGeometry(23*DK,1.6*DK,6,26),H2(50),'#ff9ec4',.4,7,pv])}return P}};
// ---------- 島の子のかざり ----------
let maskG={};
function putMask(e,B){const F=foe();if(!F.gear)return;const id=F.gear+B.s,kasa=e.L.acc.includes('kasa')&&!/wagasa/.test(e.L.acc.join().replace('kasa',''))&&/pirate|crown|witch/.test(F.gear),g=maskG[id]=maskG[id]||mergeA(GEAR[F.gear](B,0)),[mt,ln]=dopMat({shape:e.L.shape,color:'sumi',acc:[]}),m=new Group();m.add(new Mesh(g,mt),new Mesh(g.userData.line,ln));m.children[0].castShadow=G.q>0;if(kasa)m.position.y=30*DK;e.mask=m;e.g.add(m);if(e.haze)e.haze.material.color.set(F.hz)}
// 助けると、かざりがとれて飛んでいく
function unmask(e,fly){const m=e.mask;if(!m)return;e.mask=null;if(!fly){m.parent.remove(m);return}scene.attach(m);const x=m.position.x,y=m.position.y,z=m.position.z,a=rnd(TAU),s=m.scale.x,F=foe();SND.play('pop');tween(.95,t=>{m.position.set(x+cos(a)*t*3.4,y+sin(t*PI*.8)*4.4,z+sin(a)*t*3.4);m.rotation.set(t*5,t*8,0);m.scale.setScalar(s*(1-t*t))}).then(()=>{fx.burst(m.position.x,m.position.y+1,m.position.z,{n:10,c:[F.hz,'#fff'],sp:4,k:2,s:.5,add:1,l:.5});scene.remove(m)})}
// ---------- 島の子の動き ----------
// 家（home）から3.4mより遠くへは行かない。海や急な坂へも出ない
function kidGo(e,x,z){if(hypot(x-e.home[0],z-e.home[1])>3.4)return false;const h=H(x,z);if(h<.6||abs(h-H(e.x,e.z))>.5)return false;e.x=x;e.z=z;return true}
function kidMove(e,dt,d,dx,dz){const mv=foe().mv,near=d<13,t=e.ph;if(!mv||d>34)return false;const ux=dx/(d||1),uz=dz/(d||1);e.mt0=(e.mt0??rnd(1.5))-dt;
 if(mv==='crab'){// 横歩き。近づくと、横に動きながら寄ってくる
  e.dir=e.dir||1;const v=near?2.8:1.5,a=near?atan2(ux,uz):e.yaw;if(!kidGo(e,e.x+(cos(a)*e.dir*v+(near&&d>3?ux*1.1:0))*dt,e.z+(-sin(a)*e.dir*v+(near&&d>3?uz*1.1:0))*dt)||e.mt0<0){e.dir*=-1;e.mt0=rnd(.8,1.7)}e.roll=sin(t*13)*.09;return true}
 if(mv==='float'){e.fly=damp(e.fly||0,near&&d<4?.35:1.15,3,dt);const a=t*.9;kidGo(e,e.x+cos(a)*1.3*dt+(near?ux*1.3*dt:0),e.z+sin(a)*1.3*dt+(near?uz*1.3*dt:0));e.roll=sin(t*1.8)*.16;e.lift=e.fly+sin(t*2.4)*.22;return true}
 if(mv==='slide'){// ためてから、まっすぐすべる
  if(e.mt0<0){e.sl=e.sl>0?0:.55;e.mt0=e.sl?.55:near?.8:1.6;if(e.sl){const a=near?atan2(ux,uz)+rnd(-.5,.5):rnd(TAU);e.sx=sin(a);e.sz=cos(a);if(d<20)SND.play('step')}}if(e.sl>0){e.sl-=dt;if(!kidGo(e,e.x+e.sx*6.4*dt,e.z+e.sz*6.4*dt)){e.sx*=-1;e.sz*=-1}if(rnd()<dt*30)fx.p({x:e.x,y:e.y+.15,z:e.z,vy:.6,l:.5,s:.3,c:'#eaf8ff',k:1})}e.pit=damp(e.pit||0,e.sl>0?.26:0,10,dt);return true}
 if(mv==='stomp'){// どしん、どしんと、はねて近づく
  const up=(e.jy||0)>0;if(up)kidGo(e,e.x+(near&&d>2.6?ux*3.2:cos(e.i*2+floor(t))*1.2)*dt,e.z+(near&&d>2.6?uz*3.2:sin(e.i*2+floor(t))*1.2)*dt);if(!up&&e.air){e.air=0;e.mt0=near?.35:1;e.sqz=1;fx.burst(e.x,e.y+.1,e.z,{n:8,c:['#ff8a3d','#ffd23f','#6a5058'],sp:4,flat:1,r:.5,g:1,k:1,s:.4,l:.45});if(d<9)cam.shake=max(cam.shake,.12)}if(!up&&e.mt0<0){e.jv=8;e.air=1}e.sqz=damp(e.sqz||0,0,8,dt);return true}
 if(mv==='blink'){// 星になって消えて、少しはなれた所に出る
  e.lift=.3+sin(t*2)*.18;if(e.mt0<0){e.mt0=near?1.7:2.8;const a=near?atan2(ux,uz)+rnd(-1.5,1.5):rnd(TAU),x=e.x,z=e.z;for(let r=3;r>.8;r-=.6)if(kidGo(e,e.x+sin(a)*r,e.z+cos(a)*r))break;if(hypot(x-e.x,z-e.z)>.5&&d<30){for(const[a,b]of[[x,z],[e.x,e.z]])fx.burst(a,H(a,b)+1,b,{n:9,c:['#ffd23f','#c79cff','#fff'],sp:3.4,k:2,s:.55,add:1,l:.5,g:0});e.pf=0}}e.pf=damp(e.pf??1,1,7,dt);return true}
 return false}
// 問題が出たら、まっすぐ立つ
function kidStill(e){e.g.scale.setScalar(e.k);e.lift=e.roll=e.pit=e.sqz=0;e.pf=1;e.jy=0;e.jv=0;e.g.rotation.set(0,e.yaw,0);e.g.position.y=e.y}

// 音：効果音と音楽はすべてその場で合成する（音声ファイルなし）
// 考えている間は音楽がこもって静かになり、正解した瞬間に開く（考えるじゃまをしないため）
const SND=(()=>{let ac=null,out,mus,mlp,sfx,noise,on=true,timer=0,song=null,step=0,next=0,heat=0,focus=0;
 const F=n=>440*2**((n-69)/12);
 function init(){if(ac){if(ac.state!=='running')ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  const cp=ac.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=5;cp.connect(ac.destination);out=ac.createGain();out.gain.value=on?.9:0;out.connect(cp);mlp=ac.createBiquadFilter();mlp.type='lowpass';mlp.frequency.value=15000;mus=ac.createGain();mus.gain.value=.34;mus.connect(mlp);mlp.connect(out);sfx=ac.createGain();sfx.gain.value=.8;sfx.connect(out);
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;timer=setInterval(tick,30)}
 // 1つの音：f→to へ音の高さがすべり、d 秒で消える
 function b(f,d,o={}){if(!ac||!on)return;const t=(o.t??ac.currentTime)+(o.at||0),s=ac.createOscillator(),g=ac.createGain();s.type=o.w||'triangle';s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(max(20,o.to),t+(o.gl||d));if(o.vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=o.vib;lg.gain.value=f*(o.vd||.03);l.connect(lg).connect(s.frequency);l.start(t);l.stop(t+d+.05)}
  const v=o.v??.2,a=o.a??.004;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);if(o.hold)g.gain.setValueAtTime(v,t+a+o.hold);g.gain.exponentialRampToValueAtTime(.0001,t+d);let n=s;if(o.lp){const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=o.lp;s.connect(q);n=q}n.connect(g).connect(o.bus||sfx);s.start(t);s.stop(t+d+.03)}
 function nz(d,o={}){if(!ac||!on)return;const t=(o.t??ac.currentTime)+(o.at||0),s=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();s.buffer=noise;s.loop=true;q.type=o.f||'bandpass';q.Q.value=o.q??1;q.frequency.setValueAtTime(o.a0||1200,t);if(o.a1)q.frequency.exponentialRampToValueAtTime(o.a1,t+d);g.gain.setValueAtTime(o.at0?.0001:(o.v??.2),t);if(o.at0)g.gain.exponentialRampToValueAtTime(o.v??.2,t+o.at0);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q).connect(g).connect(o.bus||sfx);s.start(t,rnd(.5));s.stop(t+d+.03)}
 const SC=[0,2,4,7,9,12,14,16,19,21,24];// ヨナ抜き（お祭りの音階）
 const X={
  jump(){b(330,.17,{to:680,v:.16,w:'sine'});b(660,.09,{to:1200,v:.05})},djump(){b(480,.2,{to:1050,v:.16,w:'sine'});b(960,.13,{to:1900,v:.06,at:.03})},land(k=1){nz(.09,{a0:420,v:.1*k,f:'lowpass'});b(150,.1,{to:70,v:.14*k,w:'sine'})},
  step(){nz(.035,{a0:900,v:.022,f:'lowpass'})},dash(){nz(.28,{a0:600,a1:3600,v:.16,q:.8});b(260,.2,{to:620,v:.07,w:'sawtooth',lp:1600})},glide(){nz(.14,{a0:900,a1:300,v:.2,f:'lowpass'});b(420,.12,{to:300,v:.06})},
  coin(k=0){const n=76+SC[min(k,10)];b(F(n),.08,{v:.11,w:'square',lp:5200});b(F(n+5),.26,{v:.11,w:'square',at:.06,lp:5200})},
  star(){[0,4,7,12,16,19,24].forEach((n,i)=>b(F(72+n),.34,{v:.13,at:i*.07}));b(F(96),.9,{v:.06,at:.5,w:'sine',vib:7})},
  notice(){b(880,.07,{v:.1,w:'square',lp:3000});b(1320,.12,{v:.1,w:'square',at:.07,lp:3000})},
  enc(){nz(.42,{a0:300,a1:4200,v:.17,q:.7,at0:.25});b(110,.5,{to:55,v:.3,w:'sine',at:.26});b(F(57),.35,{v:.1,w:'sawtooth',lp:1200,at:.28});b(F(64),.35,{v:.1,w:'sawtooth',lp:1200,at:.28})},
  sel(){b(740,.05,{v:.07,w:'square',lp:2600})},ok(){b(F(76),.09,{v:.12});b(F(83),.2,{v:.12,at:.07})},
  // 正解：コンボが続くほど音が高くなる
  good(c=1){const r=60+SC[min(c,10)]*.5|0;[0,4,7,12].forEach((n,i)=>b(F(r+12+n),.3,{v:.13,at:i*.055}));b(F(r+24),.55,{v:.07,at:.22,w:'sine'})},
  whoosh(){nz(.26,{a0:900,a1:5200,v:.16,q:.7})},
  hit(k=1){nz(.2,{a0:2600,a1:300,v:.34*k,f:'lowpass'});b(190,.34,{to:42,v:.5*k,w:'sine'});b(620,.1,{to:180,v:.14*k,w:'square',lp:2200})},
  wave(c=0){for(let i=0;i<11;i++)b(F(67+SC[i]+(c>4?5:0)),.42,{v:.075,at:i*.062,w:'sine'});nz(1.4,{a0:2200,a1:7000,v:.05,q:.5,at0:.5})},
  bad(){b(360,.16,{to:250,v:.17});b(290,.2,{to:170,v:.17,at:.14});b(210,.44,{to:110,v:.19,at:.3,vib:11,vd:.07})},
  shard(){b(900,1,{to:220,v:.08,w:'sine',vib:9,vd:.05});b(1350,1,{to:330,v:.05,w:'sine',at:.05,vib:7,vd:.05})},
  pal(){b(F(79),.09,{v:.1});b(F(84),.09,{v:.1,at:.08});b(F(88),.2,{v:.1,at:.16})},
  taiko(k=1){b(170,.4,{to:52,v:.6*k,w:'sine'});nz(.07,{a0:900,v:.22*k,f:'lowpass'})},rim(){nz(.04,{a0:2400,v:.13,q:3})},
  splash(){nz(.55,{a0:2600,a1:500,v:.28,f:'lowpass'});for(let i=0;i<5;i++)b(rnd(420,900),.1,{to:rnd(900,1500),v:.05,at:.15+i*.07,w:'sine'})},pop(){b(520,.09,{to:1300,v:.15,w:'sine'})},
  slam(){b(120,.8,{to:28,v:.75,w:'sine'});nz(.6,{a0:900,a1:90,v:.45,f:'lowpass'})},roar(){b(95,1.1,{to:48,v:.34,w:'sawtooth',lp:620,vib:17,vd:.12});nz(1,{a0:500,a1:160,v:.2,f:'lowpass',at0:.2})},
  fever(){[0,4,7,12,16,19,24,28].forEach((n,i)=>b(F(67+n),.2,{v:.12,at:i*.045,w:'square',lp:4200}))},lamp(i=0){b(F(74+SC[i%11]),.5,{v:.07,w:'sine'});b(F(86+SC[i%11]),.35,{v:.03,w:'sine',at:.02})},
  hop(i=0,neg){b(F((neg?69:72)+SC[min(i,10)]),.13,{v:.15,w:'triangle'})},sink(){b(300,.5,{to:80,v:.16,w:'sine',vib:8,vd:.1});nz(.4,{a0:1400,a1:300,v:.15,f:'lowpass'})},
  fire(){b(700,.75,{to:2300,v:.045,w:'sine'});b(90,.6,{to:34,v:.5,w:'sine',at:.78});nz(.5,{a0:2400,a1:300,v:.22,f:'lowpass',at:.78});nz(.7,{a0:6200,v:.06,q:.6,at:1.0,f:'highpass'})},
  fan(){const M=[[72,0],[72,.13],[72,.26],[77,.4],[76,.6],[77,.75],[81,.9]];for(const[n,t]of M){b(F(n),.3,{v:.14,at:t,w:'square',lp:3200});b(F(n-5),.3,{v:.07,at:t})}[65,69,72,77].forEach(n=>b(F(n),1.4,{v:.07,at:.9,w:'sawtooth',lp:1500}));X.taiko(.8)}};
 // ---- 音楽：1小節16ステップ。mel=[ステップ, 音, 長さ] ----
 const mel=s=>s.trim().split(/\s+/).flatMap((c,i)=>c==='.'?[]:[[i*2,+c]]);
 const SONG={
  day:{bpm:126,mel:mel(`76 . 79 81 . 79 76 .  72 . 74 76 . . . .  72 . 69 72 . 74 . .  74 . 76 74 . 71 . .  76 . 79 81 . 84 81 .  79 . 76 79 . . . .  81 . 79 76 . 74 72 .  74 . . 74 72 . . .
   81 . . 79 . 76 . .  79 . . 76 . 74 . .  76 . 74 71 . 74 . .  72 . . . . 76 79 .  81 . . 84 . 81 . .  79 . 81 79 . 74 . .  76 . . 74 . 72 . .  72 . . . . . . .`),ch:[[48,52,55],[45,48,52],[41,45,48],[43,47,50],[48,52,55],[45,48,52],[41,45,48],[48,52,55],[41,45,48],[43,47,50],[40,43,47],[45,48,52],[41,45,48],[43,47,50],[48,52,55],[48,52,55]]},
  eve:{bpm:96,soft:1,mel:mel(`72 . . 76 . . 79 .  76 . . . . . . .  74 . . 72 . . 69 .  71 . . . . . . .  72 . . 76 . . 81 .  79 . . 76 . . . .  74 . 76 74 . 71 . .  72 . . . . . . .`),ch:[[48,52,55],[45,48,52],[41,45,48],[43,47,50],[48,52,55],[45,48,52],[43,47,50],[48,52,55]]},
  boss:{bpm:150,drive:1,mel:mel(`69 . 72 . 74 . 76 .  79 . 76 . 74 . 72 .  74 . 76 . 72 . 69 .  67 . 69 . . . . .  69 . 72 . 74 . 76 .  81 . 79 . 76 . 79 .  76 . 74 . 72 . 74 .  76 . . . 69 . . .`),ch:[[45,48,52],[45,48,52],[41,45,48],[43,47,50],[45,48,52],[41,45,48],[43,47,50],[45,48,52]]},
  bon:{bpm:112,bon:1,mel:mel(`76 . 76 79 . 81 . .  79 . 76 74 . 72 . .  74 . 74 76 . 79 . .  76 . . . . . . .  81 . 81 84 . 81 79 .  76 . 79 76 . 74 . .  72 . 74 76 . 74 72 .  72 . . . . . . .`),ch:[[48,52,55],[45,48,52],[43,47,50],[48,52,55],[41,45,48],[48,52,55],[43,47,50],[48,52,55]]}};
 function tick(){if(!ac||!song||!on||ac.state!=='running')return;const S=SONG[song],sp=60/S.bpm/4*(heat>4?.93:1);if(next<ac.currentTime-.3)next=ac.currentTime+.05;while(next<ac.currentTime+.12){play(S,step,next,sp);next+=sp;step=(step+1)%(S.ch.length*16)}}
 function play(S,i,t,sp){const k=i%16,br=floor(i/16),c=S.ch[br],up=heat>4?12:0,q={bus:mus,t};
  for(const[a,n]of S.mel)if(a===i){if(S.soft)b(F(n),.9,{...q,w:'sine',v:.24,a:.03,vib:5,vd:.008});else if(S.drive){b(F(n),.24,{...q,w:'square',v:.13,lp:2600});b(F(n-12),.24,{...q,w:'sawtooth',v:.07,lp:1500})}else{b(F(n),.36,{...q,v:.26});b(F(n+12),.12,{...q,w:'sine',v:.09});if(up)b(F(n+12),.16,{...q,w:'square',v:.06,lp:4000})}}
  if(S.soft){if(k===0||k===8)b(F(c[0]-12),1.1,{...q,w:'sine',v:.3});if(k%4===2)b(F(c[(k>>2)%3]+12),.5,{...q,v:.1})}
  else if(S.drive){if(k%2===0)b(F(c[0]-12+(k%8===4?12:0)),.15,{...q,w:'sawtooth',v:.24,lp:760});if([0,6,10].includes(k))tk(t,.75);if(k===4||k===12)tk(t,.35,1);if(k%2)nz(.03,{...q,a0:7000,v:.05,f:'highpass'})}
  else if(S.bon){if([0,8].includes(k))b(F(c[0]-12),.4,{...q,w:'sine',v:.36});if([0,3,6,8,12].includes(k))tk(t,k%8?.42:.8);if([10,14].includes(k))tk(t,.3,1);if(k%4===2)c.forEach(n=>b(F(n+12),.12,{...q,v:.08}))}
  else{if([0,6,8,14].includes(k))b(F(c[0]-12+(k===14?7:0)),.3,{...q,w:'sine',v:.38});if(k%4===2)c.forEach(n=>b(F(n+12),.13,{...q,v:.085}));if(k===0||k===8)tk(t,.42);if(k===4||k===12)nz(.06,{...q,a0:1900,v:.11,q:1.4});if(k%2===0)nz(.025,{...q,a0:8000,v:k%4?.028:.05,f:'highpass'})}}
 const tk=(t,v,hi)=>{b(hi?300:150,hi?.16:.34,{bus:mus,t,to:hi?150:48,w:'sine',v});nz(.04,{bus:mus,t,a0:hi?1600:700,v:v*.3,f:'lowpass'})};
 return{init,play:(n,...a)=>{try{X[n]&&X[n](...a)}catch(e){}},song(n){if(song===n)return;song=n;step=0;if(ac)next=ac.currentTime+.08},heat(v){heat=v},
  focus(v){focus=v;if(!ac)return;const t=ac.currentTime;mlp.frequency.cancelScheduledValues(t);mlp.frequency.setTargetAtTime(v?520:15000,t,v?.12:.05);mus.gain.setTargetAtTime(v?.15:.34,t,.1)},
  set(v){on=v;if(ac)out.gain.setTargetAtTime(v?.9:0,ac.currentTime,.03)},get on(){return on},stop(){song=null;clearInterval(timer);timer=0;if(ac){try{ac.close()}catch(e){}ac=null}}}})();

// 入力：タッチ・キーボード・ゲームコントローラー（Switch の Joy-Con / Pro コントローラーなど）
// 使うのはスティック1本と4つのボタンだけ（Joy-Con 1本の横持ちでも遊べるように）
const inp={mx:0,my:0,cx:0,cy:0,jump:false,jp:false,dp:false,kind:'touch',pad:null,swap:false};
const keys=new Set();let joy=null,look=null,padPrev=[],tJump=false,lookDX=0,lookDY=0;
// 答えの4つの位置：0=上(X) 1=左(Y) 2=右(A) 3=下(B)。標準のボタン番号は 下=0 右=1 左=2 上=3
const POSBTN=[3,2,1,0];
function setKind(k){if(inp.kind!==k){inp.kind=k;root.dataset.in=k;root.querySelectorAll('.ach .ab em').forEach((e,i)=>{e.textContent=btnL()[i]})}}
function onKey(e,d){if(root.hidden)return;const c=e.code;if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(/^(Arrow|Space|Key|Digit|Numpad|Shift|Enter|Escape|Tab)/.test(c)){if(c!=='Tab')e.preventDefault();e.stopPropagation()}if(!d){keys.delete(c);return}if(e.repeat)return;keys.add(c);setKind('key');SND.init();
 if(calib)return;if(c==='Escape'||c==='KeyP'){togglePause();return}
 if(G.asking&&!G.asking.lock){const i={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Numpad1:0,Numpad2:1,Numpad3:2,Numpad4:3,ArrowUp:0,ArrowLeft:1,ArrowRight:2,ArrowDown:3,KeyX:0,KeyY:1,KeyA:2,KeyB:3}[c];if(i!==undefined){choose(i);return}}
 if(c==='Enter'||c==='Space'){if(pressOk())return}
 if(c==='Space'||c==='KeyZ')inp.jp=true;if(/^Shift|KeyX|KeyJ|KeyK/.test(c))inp.dp=true}
const kd=e=>onKey(e,1),ku=e=>onKey(e,0);
// 決定ボタン：画面に出ている「わかった！」「はじめる」などを押す
function pressOk(){const b=[...root.querySelectorAll('[data-ok]')].filter(x=>x.offsetParent&&!x.disabled).pop();if(b){b.click();return true}return false}
// ---- コントローラー ----
let calib=null;
function padPoll(){let ps=[];try{ps=[...(navigator.getGamepads?.()||[])]}catch(e){}const p=ps.find(x=>x&&x.connected&&x.axes.length>=2&&x.buttons.length>=4)||null;if(!p){if(inp.pad){inp.pad=null;inp.pmx=inp.pmy=0}return}
 const down=i=>!!(p.buttons[i]&&p.buttons[i].pressed),edge=i=>down(i)&&!padPrev[i],dz=v=>abs(v)<.16?0:(v-Math.sign(v)*.16)/.84;
 if(!inp.pad||inp.pad!==p.id){inp.pad=p.id;padPrev=p.buttons.map(b=>b.pressed);let m={};try{m=JSON.parse(localStorage.getItem('dopa-pad')||'{}')}catch(e){}if(p.id in m)inp.swap=!!m[p.id];else startCalib(p.id);SND.play('ok');toast('🎮 コントローラーがつながった！');return}
 const any=p.buttons.some((b,i)=>b.pressed&&!padPrev[i])||hypot(p.axes[0],p.axes[1])>.4;if(any){setKind('pad');SND.init()}
 const f=i=>inp.swap?[1,0,3,2][i]:i;// i=位置（下0 右1 左2 上3）→ 実際の番号
 if(calib){const i=[0,1,2,3].find(edge);if(i!==undefined){if(i<2){inp.swap=i===0;let m={};try{m=JSON.parse(localStorage.getItem('dopa-pad')||'{}');m[p.id]=inp.swap;localStorage.setItem('dopa-pad',JSON.stringify(m))}catch(e){}endCalib()}else calib.el.classList.add('no')}padPrev=p.buttons.map(b=>b.pressed);return}
 inp.pmx=dz(p.axes[0])+(down(15)?1:0)-(down(14)?1:0);inp.pmy=-dz(p.axes[1])+(down(12)?1:0)-(down(13)?1:0);inp.pcx=p.axes.length>3?dz(p.axes[2]):0;inp.pcy=p.axes.length>3?dz(p.axes[3]):0;inp.pj=down(f(0))||down(f(1));
 if(G.asking&&!G.asking.lock){for(let k=0;k<4;k++)if(edge(f(POSBTN[k]))){choose(k);break}}
 else{let used=false;if(edge(f(1))||edge(f(0)))used=pressOk();if(!used){if(edge(f(0))||edge(f(1)))inp.jp=true;if(edge(f(2))||edge(f(3)))inp.dp=true}}
 if(edge(9)||edge(8))togglePause();padPrev=p.buttons.map(b=>b.pressed)}
function startCalib(id){const el=document.createElement('div');el.className='ascr acal';el.innerHTML='<div class="apn"><p class="acalh">🎮 コントローラーがつながった！</p><div class="acalb"><i class="t"></i><i class="l"></i><i class="r">A</i><i class="b"></i></div><p><b>いちばん右のボタン</b>をおしてね</p><button class="ghost" data-nocal>コントローラーを使わない</button></div>';root.appendChild(el);el.querySelector('[data-nocal]').onclick=()=>{inp.swap=false;endCalib()};calib={id,el}}
function endCalib(){if(calib){calib.el.remove();calib=null;SND.play('good',3)}}
// ---- タッチ ----
// ふるえ（対応するコントローラー・Android のみ）
function rumble(s,w,ms){try{if(inp.kind==='pad'){const p=[...(navigator.getGamepads?.()||[])].find(x=>x&&x.id===inp.pad);p?.vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:s,weakMagnitude:w})?.catch?.(()=>{})}else if(inp.kind==='touch')navigator.vibrate?.(ms*.6)}catch(e){}}
function touchInit(){const z=$a('.atz'),st=$a('.ajoy'),nb=$a('.ajoy i'),JR=58;
 z.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;SND.init();setKind(e.pointerType==='touch'||e.pointerType==='pen'?'touch':inp.kind==='touch'?'key':inp.kind);try{z.setPointerCapture(e.pointerId)}catch(x){}
  if(e.pointerType!=='mouse'&&e.clientX<innerWidth*.5&&!joy){joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};st.style.left=e.clientX+'px';st.style.top=e.clientY+'px';st.classList.add('on')}else if(!look)look={id:e.pointerId,x:e.clientX,y:e.clientY}});
 z.addEventListener('pointermove',e=>{if(joy&&e.pointerId===joy.id){let dx=e.clientX-joy.x,dy=e.clientY-joy.y;const l=hypot(dx,dy);if(l>JR){joy.x+=dx*(1-JR/l);joy.y+=dy*(1-JR/l);dx*=JR/l;dy*=JR/l;st.style.left=joy.x+'px';st.style.top=joy.y+'px'}joy.dx=dx/JR;joy.dy=dy/JR;nb.style.transform=`translate(${dx}px,${dy}px)`}
  else if(look&&e.pointerId===look.id){lookDX+=e.clientX-look.x;lookDY+=e.clientY-look.y;look.x=e.clientX;look.y=e.clientY}});
 const end=e=>{if(joy&&e.pointerId===joy.id){joy=null;st.classList.remove('on');nb.style.transform=''}if(look&&e.pointerId===look.id)look=null};z.addEventListener('pointerup',end);z.addEventListener('pointercancel',end);
 const bt=(s,d,u)=>{const b=$a(s);b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}SND.init();setKind(e.pointerType==='mouse'?inp.kind:'touch');b.classList.add('on');d()});const x=()=>{b.classList.remove('on');u&&u()};b.addEventListener('pointerup',x);b.addEventListener('pointercancel',x)};
 bt('.abj',()=>{inp.jp=true;tJump=true},()=>{tJump=false});bt('.abd',()=>{inp.dp=true})}
function readInput(){padPoll();const k=c=>keys.has(c)?1:0;let mx=k('ArrowRight')+k('KeyD')-k('ArrowLeft')-k('KeyA'),my=k('ArrowUp')+k('KeyW')-k('ArrowDown')-k('KeyS');if(joy){const l=hypot(joy.dx,joy.dy);if(l>.18){mx+=joy.dx;my-=joy.dy}}if(inp.pad){mx+=inp.pmx||0;my+=inp.pmy||0}if(inp.bot){const b=inp.bot,ya=cam.yaw;mx=b.x*cos(ya)-b.z*sin(ya);my=-b.x*sin(ya)-b.z*cos(ya)}const l=hypot(mx,my);if(l>1){mx/=l;my/=l}inp.mx=mx;inp.my=my;// bot は自動テスト用
 inp.jump=!!((inp.bot&&inp.bot.j)||k('Space')||k('KeyZ')||tJump||(inp.pad&&inp.pj));inp.cx=(inp.pad?inp.pcx||0:0)*2.6+k('KeyE')*2-k('KeyQ')*2;inp.cy=(inp.pad?inp.pcy||0:0)*1.4;inp.lx=lookDX*.0052;inp.ly=lookDY*.0036;lookDX=lookDY=0}

// 画面の上にのせる表示（HUD・問題カード・4つのわざ・ふりかえり・タイトル・ポーズ・結果）
let root,G;const $a=s=>root.querySelector(s);
const ICO={sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#ffd23f"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="#ffd23f" stroke-width="2.4" stroke-linecap="round"/></svg>',moon:'<svg viewBox="0 0 24 24"><path d="M15 3a9 9 0 1 0 6 13A8 8 0 0 1 15 3z" fill="#ffe08a"/></svg>',coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#f0a500"/><circle cx="12" cy="12" r="7.5" fill="#ffd23f"/><path d="M12 7v10" stroke="#f0a500" stroke-width="3" stroke-linecap="round"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.200 4.800 1.500 7L12 17.600 5.700 21.200l1.500-7L2 9.400l7-.8z"/></svg>'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),txt=h=>String(h).replace(/<[^>]+>/g,'');
function uiInit(){root=document.getElementById('isle');if(!root){root=document.createElement('div');root.id='isle';root.className='isle';root.hidden=true;document.body.appendChild(root)}root.hidden=false;root.dataset.in=matchMedia('(pointer:coarse)').matches?'touch':'key';inp.kind=root.dataset.in;
 root.innerHTML=`<canvas class="islec"></canvas><div class="avig"></div><div class="aflash"></div><div class="atz"></div>
<div class="ahud"><div class="iday">${ICO.sun}<div class="apips"></div>${ICO.moon}</div><div class="ahr"><span class="achip acn">${ICO.coin}<b>0</b></span><span class="achip ast"></span><button class="apz" aria-label="ポーズ"><i></i><i></i></button></div></div>
<div class="abhp" hidden><b></b><div></div></div><div class="acombo"></div><div class="atoast" aria-live="polite"></div><div class="aarw" hidden><svg viewBox="0 0 40 40"><path d="M20 4L35 31L20 24L5 31Z"/></svg><b></b></div><div class="ahint" hidden></div><b class="anum" hidden></b>
<div class="aqz"><div class="aq qcard" hidden></div></div><div class="ach" hidden></div><div class="afb" hidden role="dialog" aria-live="assertive"></div><div class="amini" hidden></div><div class="ambt" hidden></div>
<div class="atouch"><div class="ajoy"><i></i></div><button class="abd" aria-label="ダッシュ">ダッシュ</button><button class="abj" aria-label="ジャンプ">ジャンプ</button></div>`;
 $a('.apz').onclick=()=>togglePause();touchInit();addEventListener('keydown',kd,true);addEventListener('keyup',ku,true)}
let toastT=0;function toast(h,t=1.7,cls=''){const e=$a('.atoast');e.innerHTML=h;e.className='atoast on '+cls;toastT=t}
let hintT=0;function hint(h,t=5){const e=$a('.ahint');e.innerHTML=h;e.hidden=false;hintT=t}
function hud(){$a('.acn b').textContent=G.coin;const p=$a('.apips');p.innerHTML=G.pips.map((s,i)=>`<i class="${s}${i===G.cards.length-G.bossN?' bs':''}"></i>`).join('');$a('.ast').innerHTML=world.stars.map(s=>`<i class="${G.star[s.id]?'on':''}">${ICO.star}</i>`).join('');const c=$a('.acombo');c.innerHTML=G.combo>=2?`<b>${G.combo}</b> COMBO`:'';c.classList.toggle('fv',G.fever)}
function pop(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
function floatT(t,x,y,z,cls=''){const v=V3(x,y,z).project(camera);if(v.z>1)return;const e=document.createElement('span');e.className='aflt '+cls;e.textContent=t;e.style.left=(v.x*.5+.5)*root.clientWidth+'px';e.style.top=(-v.y*.5+.5)*root.clientHeight+'px';root.appendChild(e);setTimeout(()=>e.remove(),1100)}
// ---------- 問題と4つのわざ ----------
const btnL=()=>inp.kind==='key'?['↑','←','→','↓']:['X','Y','A','B'];
// 思いうかべてから選ぶ：選択肢は、問題を読むあいだだけふせておく（q.rc＝選択肢を見なくても考えられる問題）。見てから選ぶより、自分で思い出すほうが記憶に残るため
// 短い問題は1.5秒、長い問題でも3秒まで。もう読んだことのある問題（リベンジ）は短くする。4秒では長く感じるという声があった
const holdT=(q,o)=>clamp(1.1+[...txt(q.q)].length*.05,1.5,3)*(o.rv?.7:1);
function ask(q,o={}){return new Promise(res=>{const c=$a('.aq'),a=$a('.ach'),len=max(...q.ch.map(x=>[...txt(x)].length)),big=/class="math"/.test(q.q);
 c.innerHTML=`<div class="qhead"><span class="qtag">${esc(q.tag||'')}</span>${o.badge?`<span class="qbadge">${o.badge}</span>`:''}</div><div class="aqb${q.viz?' hv':''}"><div>${q.q}</div>${q.viz?`<div class="aqv">${q.viz}</div>`:''}</div>`;c.className='aq qcard in'+(big?'':' tx');c.hidden=false;
 a.className='ach '+(len>15?'one':len>8?'grid':'dia')+(q.rc?' hid':'');a.innerHTML=q.ch.map((x,i)=>`<button class="ab ab${i}" data-i="${i}"><em>${btnL()[i]}</em><span>${x}</span></button>`).join('');if(q.rc)a.insertAdjacentHTML('beforeend','<div class="amem"><b>まず、頭の中で答えよう</b><i></i></div>');a.hidden=false;a.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>choose(+b.dataset.i)));root.classList.add('ask');
 const A=G.asking={q,res,t:performance.now(),lock:false,hold:!!q.rc};fitQ();
 if(q.rc){const g=a.querySelector('.amem i');tween(holdT(q,o),t=>{g.style.transform=`scaleX(${t})`}).then(()=>{if(!G||G.asking!==A)return;A.hold=false;a.querySelector('.amem').remove();a.classList.remove('hid');a.classList.add('flip');SND.play('sel')})}})}
// 問題カードと答えのボタンが、どの大きさの画面でも重ならず、スクロールなしで読めるように合わせる。低い画面で図のある問題は、左に問題・右に答え
function fitQ(){const A=G&&G.asking,c=$a('.aq'),a=$a('.ach');if(!A||c.hidden)return;const W=root.clientWidth,H=root.clientHeight,side=H<=480&&W>H&&!!A.q.viz,cut=()=>[...a.querySelectorAll('span')].some(s=>s.scrollWidth>s.clientWidth+1);
 root.classList.toggle('side',side);a.classList.remove('s1','s2','s3');for(const k of ['s1','s2','s3']){if(!cut())break;a.classList.remove('s1','s2');a.classList.add(k)}
 const low=side?H-c.offsetTop-12:a.offsetTop-c.offsetTop-12,lim=min(low,H*.46);c.classList.remove('f1','f2','f3');
 for(const [m,k] of [[side?low:lim,''],[lim,'f1'],[low,''],[low,'f1'],[low,'f2'],[low,'f3']]){c.classList.remove('f1','f2','f3');if(k)c.classList.add(k);c.style.maxHeight=max(96,m)+'px';if(c.scrollHeight<=c.clientHeight+2)break}
 G.vo=side?[.33,-.25]:[0,max(0,(c.offsetTop+c.offsetHeight)/H-.43)*.8]}
function choose(i){const A=G.asking;if(!A||A.lock||A.hold||G.paused)return;const b=$a(`.ach [data-i="${i}"]`);if(!b)return;A.lock=true;const ok=i===A.q.ok;b.classList.add(ok?'right':'wrong');if(!ok)$a(`.ach [data-i="${A.q.ok}"]`).classList.add('right');$a('.ach').classList.add('done');SND.play('sel');
 A.res({i,ok,dt:performance.now()-A.t,pick:txt(A.q.ch[i]),trap:A.q.traps?A.q.traps[i]:null})}
function askHide(){const c=$a('.aq'),a=$a('.ach');c.classList.add('out');a.classList.add('out');root.classList.remove('ask');G.asking=null;setTimeout(()=>{if(G&&!G.asking){c.hidden=true;a.hidden=true}},260)}
// まちがえたとき：正解・動く図・ひとこと（くわしい説明はタップしたときだけ）
function explain(q,r,note){return new Promise(res=>{const f=$a('.afb');f.innerHTML=`<div class="sheet-in"><div class="fbh">${esc(r.head)}</div><p>正解は <span class="ok">${q.ansH}</span></p>${q.evz||`<p class="fbx">${q.exp}</p>`}${r.one||''}${q.evz?`<details class="fbmore"><summary>くわしく</summary><p class="fbx">${q.exp}</p></details>`:''}${note?`<p class="anote">${note}</p>`:''}</div><button class="go" data-ok>わかった！<em class="bk">A</em></button>`;f.className='afb sheet bad';f.hidden=false;f.querySelector('.sheet-in').scrollTop=0;f.querySelector('[data-ok]').onclick=()=>{f.hidden=true;SND.play('ok');res()}})}
function screenEl(html,cls=''){const e=document.createElement('div');e.className='ascr '+cls;e.innerHTML=html;root.appendChild(e);return e}
let pz=null;
function togglePause(v){if(!G||calib||G.st==='title'||G.st==='result')return;const on=v??!G.paused;if(on===G.paused)return;G.paused=on;SND.play('sel');SND.focus(on||!!G.asking);if(!on){pz&&pz.remove();pz=null;G.last=0;return}
 pz=screenEl(`<div class="apn"><h2>ポーズ</h2><button class="go" data-ok data-a="go">つづける<em class="bk">A</em></button><button class="ghost" data-a="snd">音：${SND.on?'オン':'オフ'}</button><button class="ghost" data-a="lite">画質：${['軽い','ふつう','きれい'][G.q]}（切りかえ）</button><button class="ghost" data-a="quit">やめる（今日のうちは続きから遊べる）</button><p class="anote">${inp.kind==='touch'?'左の画面で移動・右の画面で見まわす／ジャンプは押しっぱなしで滑空':'移動：WASD・矢印／ジャンプ・滑空：スペース（長押し）／ダッシュ：Shift／見まわす：Q・E'}</p></div>`,'dim');
 pz.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a==='go')togglePause(false);if(a==='snd'){SND.set(!SND.on);G.api.setSnd(SND.on);e.target.closest('button').textContent='音：'+(SND.on?'オン':'オフ')}if(a==='lite'){setQ((G.q+2)%3);e.target.closest('button').textContent='画質：'+['軽い','ふつう','きれい'][G.q]+'（切りかえ）'}if(a==='quit')G.quit()}}
// ---------- いちばん近い目的地への矢印 ----------
const _pv=new Vector3();
function arrowUp(){const nm=$a('.anum');nm.hidden=!G.num;if(G.num){_pv.set(hero.x,hero.y+2.5,hero.z).project(camera);nm.textContent=G.num;nm.className='anum'+(/−/.test(G.num)?' neg':G.num==='0'?' zero':'');nm.style.left=(_pv.x*.5+.5)*root.clientWidth+'px';nm.style.top=(-_pv.y*.5+.5)*root.clientHeight+'px'}
 const el=$a('.aarw');let t=null,b=1e9;if(G.st==='play'&&!G.night)for(const e of G.foes){if(e.free||e.gone)continue;const d=hypot(e.x-hero.x,e.z-hero.z);if(d<b){b=d;t=e}}else if(G.st==='play'&&G.night&&hero.y<ARENA.h-1){t={x:LIFT.x,y:H(LIFT.x,LIFT.z),z:LIFT.z};b=hypot(t.x-hero.x,t.z-hero.z)}
 if(!t||b<9){el.hidden=true;return}const w=root.clientWidth,h=root.clientHeight;_pv.set(t.x,t.y+2.2,t.z).project(camera);let x=_pv.x,y=_pv.y;const beh=_pv.z>1;if(beh){x=-x;y=-y}
 const inn=!beh&&abs(x)<.84&&abs(y)<.7;if(inn){el.hidden=false;el.classList.add('on');el.style.left=(x*.5+.5)*w+'px';el.style.top=(-y*.5+.5)*h-26+'px';el.querySelector('svg').style.transform='rotate(180deg)'}
 else{const m=max(abs(x)/.86,abs(y)/.66)||1;x/=m;y/=m;if(beh&&abs(y)<.5)y=-.66;el.hidden=false;el.classList.remove('on');el.style.left=(x*.5+.5)*w+'px';el.style.top=(-y*.5+.5)*h+'px';el.querySelector('svg').style.transform=`rotate(${atan2(x*w,y*h)}rad)`}
 el.querySelector('b').textContent=Math.round(b)+'m'}

// 主人公の動き・カメラ・なかまの行列
let camera,cam;const _sv=new Vector3();
function groundAt(x,z,y){let g=H(x,z),p=null;for(const q of world.plat){if(y<q.y-.5)continue;if(hypot(x-q.x,z-q.z)<q.r&&q.y>g){g=q.y;p=q}}return{y:g,p}}
function heroUp(dt){const h=hero;h.dcd-=dt;h.coy-=dt;h.buf-=dt;h.inv-=dt;
 if(h.wet>0){h.wet-=dt;h.g.visible=false;if(h.wet<=0){h.g.visible=true;h.x=h.safe[0];h.z=h.safe[1];h.y=H(h.x,h.z)+3;h.vx=h.vz=0;h.vy=2;h.jumps=1;h.scarf.reset(h.x,h.y,h.z);h.sc2.reset(h.x,h.y,h.z);SND.play('pop');fx.burst(h.x,h.y+.8,h.z,{n:14,c:'#bfe9ff',sp:4,k:4,s:.3,l:.6,g:-2})}return}
 if(h.stun>0)h.stun-=dt;const on=!h.lock&&h.stun<=0,ya=cam.yaw,fx0=-sin(ya),fz0=-cos(ya),rx=cos(ya),rz=-sin(ya),mx=on?inp.mx:0,my=on?inp.my:0,dx=fx0*my+rx*mx,dz=fz0*my+rz*mx,ml=min(1,hypot(dx,dz)),fv=G.fever?1.2:1;
 if(on&&inp.jp)h.buf=.14;if(on&&inp.dp&&h.dcd<=0){h.dash=.3;h.dcd=.55;h.glide=false;if(ml>.2)h.yaw=atan2(dx,dz);if(!h.ground)h.vy=max(h.vy,2.5);SND.play('dash');h.sqv=-5;fx.ring(h.x,h.y+.6,h.z,{r0:.4,r1:2.2,d:.35,c:'#fff',a:.5,rx:PI/2,ry:0})}
 if(!h.script){if(h.dash>0){h.dash-=dt;const v=16.5*fv;if(ml>.3)h.yaw+=angD(h.yaw,atan2(dx,dz))*(1-exp(-5*dt));h.vx=sin(h.yaw)*v;h.vz=cos(h.yaw)*v;fx.p({x:h.x+rnd(-.3,.3),y:h.y+rnd(.2,1),z:h.z+rnd(-.3,.3),l:.35,s:.32,c:G.fever?'hsl('+(U.uT.value*400%360|0)+',100%,65%)':'#ffe9a8',add:1})}
  else{const ic=h.ground&&!h.plat&&iceAt(h.x,h.z),k=ic?1.5:h.ground?11:h.glide?3:4.4,sp=(ic?12:h.glide?10.4:8.9)*fv;if(ic&&ml<.2&&hypot(h.vx,h.vz)>3&&rnd()<dt*20)fx.p({x:h.x,y:h.y+.1,z:h.z,l:.4,s:.25,c:'#fff',k:1});h.vx=damp(h.vx,dx*sp,k,dt);h.vz=damp(h.vz,dz*sp,k,dt);if(ml>.12)h.yaw+=angD(h.yaw,atan2(dx,dz))*(1-exp(-13*dt))}
  // 急な坂は壁として扱い、坂にそってすべる
  const v=hypot(h.vx,h.vz);if(v>.1){const ux=h.vx/v,uz=h.vz/v,a=H(h.x+ux*.8,h.z+uz*.8);if(a>h.y+.3&&(a-H(h.x,h.z))/.8>1.12){const gx=H(h.x+.6,h.z)-H(h.x-.6,h.z),gz=H(h.x,h.z+.6)-H(h.x,h.z-.6),gl=hypot(gx,gz)||1,d=(h.vx*gx+h.vz*gz)/gl;if(d>0){h.vx-=gx/gl*d*1.05;h.vz-=gz/gl*d*1.05}}}
  let nx=h.x+h.vx*dt,nz=h.z+h.vz*dt;const T=world.trunk,push=(x,z,r)=>{const a=nx-x,b=nz-z,d=hypot(a,b);if(d<r&&d>.001){nx=x+a/d*r;nz=z+b/d*r}};if(h.y<H(T.x,T.z)+8)push(T.x,T.z,T.r+.5);for(const t of world.trees)if(abs(t.x-nx)<2&&abs(t.z-nz)<2&&h.y<H(t.x,t.z)+1.7*t.s)push(t.x,t.z,.24*t.s+.4);
  if(G.bounds)G.bounds(h,(x,z)=>{nx=x;nz=z},nx,nz);const rr=hypot(nx,nz);if(rr>97){nx*=97/rr;nz*=97/rr}h.x=nx;h.z=nz;
  // ---- 上下の動き ----
  const held=on&&inp.jump;h.held=held?h.held+dt:0;let jumped=false;
  if(h.buf>0&&(h.ground||h.coy>0)){h.vy=12.6;h.ground=false;h.coy=h.buf=0;h.jumps=1;h.held=0;jumped=true;h.sqv=6;SND.play('jump');fx.burst(h.x,h.y+.1,h.z,{n:7,c:'#fff7e0',sp:2.6,flat:1,g:1,s:.34,l:.4,k:1})}
  else if(h.buf>0&&!h.ground&&h.jumps<2){h.vy=11.4;h.buf=0;h.jumps=2;h.held=0;h.glide=false;h.spin=.42;h.sqv=5;SND.play('djump');fx.ring(h.x,h.y+.1,h.z,{r0:.3,r1:1.9,d:.35,c:'#ffe08a'});fx.burst(h.x,h.y,h.z,{n:9,c:['#ffe08a','#fff'],sp:3,k:2,s:.4,l:.5,add:1,g:2})}
  if(h.glide&&!held)h.glide=false;if(!h.ground&&held&&!h.glide&&h.vy<2&&h.held>.15){h.glide=true;SND.play('glide')}
  let up=0;for(const u of world.upd)if(u.on()&&hypot(h.x-u.x,h.z-u.z)<u.r&&h.y<u.top)up=u.v;
  if(up){h.vy=damp(h.vy,up,4,dt);h.ground=false;h.glide=true;h.jumps=1}
  const y0=h.y;if(!h.ground||up){if(!up){if(h.glide)h.vy=damp(h.vy,-1.9,h.vy>0?3:9,dt);else h.vy=max(-36,h.vy-(h.vy>0?(held||h.boost?29:62):41)*(LAY.light?.55:1)*dt)}if(h.vy<0)h.boost=false;h.y+=h.vy*dt}
  const g=groundAt(h.x,h.z,y0);
  if(h.ground){if(y0-g.y>.5&&!(g.p&&g.p.mv)){h.ground=false;h.coy=.12;h.jumps=1;h.vy=0}else{h.y=g.y;h.vy=0}}
  else if(h.y<=g.y&&h.vy<=0&&!up){const im=-h.vy;h.y=g.y;h.ground=true;h.jumps=0;h.glide=false;if(im>5){h.sqv=-min(9,im*.42);SND.play('land',clamp(im/18,.3,1.3));if(im>10)fx.burst(h.x,h.y+.1,h.z,{n:10,c:'#fff3d6',sp:im*.22,flat:1,g:0,s:.4,l:.4,k:1})}h.vy=0}
  h.plat=h.ground?g.p:null;if(h.plat&&h.plat.dx){h.x+=h.plat.dx}
  // 太鼓のジャンプ台
  for(const p of world.pads)if(hypot(h.x-p.x,h.z-p.z)<p.r&&h.y<p.y+.12&&h.y>p.y-1.4){h.y=p.y+.05;h.vy=p.p;h.ground=false;h.jumps=1;h.glide=false;h.boost=true;h.held=0;h.dash=0;p.t=0;h.sqv=9;SND.play(p.lava?'whoosh':'taiko');cam.shake=max(cam.shake,.18);fx.ring(p.x,p.y,p.z,{r0:.8,r1:4,d:.45,c:'#ffd23f'});fx.burst(p.x,p.y,p.z,{n:14,c:['#ffd23f','#ff8a5c'],sp:6,k:2,s:.5,add:1,l:.5})}
  if(h.ground&&!h.plat&&h.y>.75&&slope(h.x,h.z)<.6)h.safe=[h.x,h.z];
  if(h.y<-.35&&H(h.x,h.z)<0){h.wet=.75;h.glide=false;h.ground=false;SND.play('splash');fx.burst(h.x,.1,h.z,{n:22,c:['#ffffff','#bdeaff','#8ad4ff'],sp:6,up:3,g:14,s:.34,l:.7,k:1});fx.ring(h.x,.12,h.z,{r0:.4,r1:3.6,d:.7,c:'#d6f3ff'})}}
 heroPose(dt)}
function heroPose(dt){const h=hero,v=hypot(h.vx,h.vz),air=!h.ground,t=U.uT.value;h.sqv+=(1-h.sq)*230*dt;h.sqv*=exp(-13*dt);h.sq=clamp(h.sq+h.sqv*dt,.55,1.5);if(!air&&v>.5){const p0=h.run;h.run+=v*dt*1.75;if(floor(h.run/PI)!==floor(p0/PI)){SND.play('step');if(v>8)fx.p({x:h.x,y:h.y+.1,z:h.z,vx:rnd(-.6,.6),vy:.9,vz:rnd(-.6,.6),l:.35,s:.3,c:'#fff3d6',k:1,gr:1})}}
 const r=h.run,rs=clamp(v/8,0,1)*(air?0:1);h.g.position.set(h.x,h.y+(air?0:abs(sin(r))*.12*rs),h.z);h.g.rotation.y=h.yaw;h.body.scale.set(1/sqrt(h.sq),h.sq*(1+sin(t*2.6)*.012),1/sqrt(h.sq));
 let rx=air?(h.glide?.12:clamp(-h.vy*.012,-.2,.28)):v*.018;if(h.dash>0)rx=.55;if(h.spin>0){h.spin-=dt;rx+=(1-h.spin/.42)*TAU}h.body.position.y=h.spin>0?.75-.75*cos(rx):0;h.body.rotation.x=h.tum?h.tum:rx;h.body.rotation.z=air?0:sin(r)*.06*rs;h.body.rotation.y=h.tw||0;
 // 手足：走る・ダッシュ（腕をうしろへ）・空中・滑空（右手で傘）・決めポーズ
 const sw=sin(r)*rs,co=cos(r)*rs,k=1-exp(-20*dt);limbs(h,h.glide?[1.3+sin(t*6)*.14,.1,2.5,.3]:h.pose==='go'?[.75,1.1,.4,2.85]:h.dash>0?[.5,-1.25,.5,-1.25]:air?[1.45+sin(t*18)*.18,0,1.45-sin(t*18)*.18,0]:[.1+rs*.2,sw*1.2,.1+rs*.2,-sw*1.2],air?[.55,.03,-.4,.06]:[-sw*1.05,max(0,co)*.09,sw*1.05,max(0,-co)*.09],k);
 // 頭の先：動きに少しおくれてゆれる
 {const cy=cos(h.yaw),sy=sin(h.yaw),f=h.vx*sy+h.vz*cy,l=h.vx*cy-h.vz*sy,ax=clamp(-l*.022,-.2,.2)+sin(t*2.1)*.02,az=clamp(-f*.024,-.26,.2)+(air?clamp(h.vy*.004,-.05,.05):sin(r*2)*.03*rs);h.tvx=(h.tvx+(ax-h.tx)*190*dt)*exp(-10*dt);h.tvz=(h.tvz+(az-h.tz)*190*dt)*exp(-10*dt);h.tx=clamp(h.tx+h.tvx*dt,-.4,.4);h.tz=clamp(h.tz+h.tvz*dt,-.4,.4);h.u.uTip.value.set(h.tx,h.tz)}
 h.ug=damp(h.ug,h.glide?1:0,16,dt);h.um.visible=h.ug>.03;h.um.scale.set(h.ug,.4+.6*h.ug,h.ug);const S=h.K.sh;h.um.position.set(S[0]*DK+.2,h.K.Y(S[1])+.3,.1);h.um.rotation.set(-.08,0,.4+sin(t*3)*.03);for(const c of h.um.children)c.rotation.y+=dt*1.3;
 h.g.updateMatrixWorld(true);_sv.set(...h.nk).applyMatrix4(h.body.matrixWorld);const wn=1+v*.05+(air?.6:0),bc=[h.x,h.z,h.br,h.y+.2,h.y+1.35];h.scarf.up(dt,_sv.x,_sv.y,_sv.z,h.yaw,wn,bc);h.sc2.up(dt,_sv.x,_sv.y-.05,_sv.z,h.yaw+.25,wn*.85,bc);
 const g=groundAt(h.x,h.z,h.y+.2),hh=h.y-g.y;h.sh.visible=h.wet<=0;h.sh.position.set(h.x,g.y+.06,h.z);h.sh.scale.setScalar(clamp(1.05-hh*.035,.45,1.05));h.sh.material.opacity=clamp(.4-hh*.012,.16,.4);h.g.visible=h.wet<=0;h.mt.u.uFlash.value=h.inv>0&&h.stun>0?(sin(t*40)>0?.5:0):0;U.uHero.value.set(h.x,h.y,h.z);if(!G.foc)U.uFoc.value.set(h.x,h.y,h.z)}
// ---------- カメラ：進む方向へ自動でまわる（右スティック・ドラッグ・Q/E で自分でも動かせる） ----------
function makeCam(){camera=new PerspectiveCamera(50,1,.1,900);cam={yaw:0,pitch:.34,dist:10.5,x:hero.x,y:2,z:hero.z,man:0,shake:0,fov:50,mix:0,to:0,k:5,sp:V3(),sl:V3(),p:V3(),l:V3(),ox:0,oy:0,oxT:0,oyT:0,fix:null}}
const _cp=new Vector3(),_cl=new Vector3();
function camUp(dt){const h=hero,w=root.clientWidth,hh=root.clientHeight,por=hh>w,v=hypot(h.vx,h.vz);
 if(!h.lock){if(inp.cx||inp.cy||inp.lx||inp.ly)cam.man=1.6;cam.yaw-=inp.cx*dt+inp.lx;cam.pitch=clamp(cam.pitch+inp.cy*dt+inp.ly,.06,1.15)}cam.man-=dt;
 if(cam.fix){cam.yaw+=angD(cam.yaw,cam.fix.yaw)*(1-exp(-4*dt));cam.pitch=damp(cam.pitch,cam.fix.pitch,4,dt)}
 else if(cam.man<=0&&v>1.5&&!h.lock){const d=angD(cam.yaw,atan2(-h.vx,-h.vz));cam.yaw+=sin(d)*(abs(d)>2.4?.25:1)*clamp(v/9,0,1.3)*1.25*dt;cam.pitch=damp(cam.pitch,h.glide?.46:.33,1.1,dt)}
 cam.dist=damp(cam.dist,(cam.fix?cam.fix.dist:h.glide?12.5:10.4)*(por?1.18:1),2.5,dt);
 cam.x=damp(cam.x,h.x+h.vx*.15,9,dt);cam.z=damp(cam.z,h.z+h.vz*.15,9,dt);const dy=h.y-cam.y;cam.y=damp(cam.y,h.y,h.ground?6:dy>0&&dy<3?2.2:dy<0?9:6,dt);
 const cp=cos(cam.pitch)*cam.dist;let qx=cam.x,qz=cam.z;cam.ck=damp(cam.ck||0,cam.fix&&cam.fix.ck||0,4,dt);if(cam.fix&&cam.fix.ck){cam.qx=cam.fix.cx;cam.qz=cam.fix.cz}if(cam.ck>.01){qx=lerp(qx,cam.qx,cam.ck);qz=lerp(qz,cam.qz,cam.ck)}
 cam.up=damp(cam.up||0,cam.fix&&cam.fix.up||0,3,dt);_cl.set(qx,cam.y+1.35+cam.up,qz);_cp.set(qx+sin(cam.yaw)*cp,cam.y+1.35+cam.up*.4+sin(cam.pitch)*cam.dist,qz+cos(cam.yaw)*cp);let my=max(H(_cp.x,_cp.z),0)+1.1;for(let i=1;i<4;i++){const t=i/4;my=max(my,(H(lerp(_cl.x,_cp.x,t),lerp(_cl.z,_cp.z,t))+.5-_cl.y)/t*1+_cl.y)}_cp.y=max(_cp.y,my);
 cam.mix=damp(cam.mix,cam.to,cam.k,dt);const m=sm(cam.mix);_cp.lerp(cam.sp,m);_cl.lerp(cam.sl,m);
 cam.shake=max(0,cam.shake-dt*1.9);const s=cam.shake*cam.shake*(G.rm?.2:1);_cp.x+=rnd(-1,1)*s;_cp.y+=rnd(-1,1)*s;camera.position.copy(_cp);camera.lookAt(_cl);
 const f=(por?60:50)+(h.dash>0?7:0)+(h.glide?3:0)+(G.fever?3:0);cam.fov=damp(cam.fov,f,5,dt);camera.fov=cam.fov;camera.aspect=w/hh;cam.ox=damp(cam.ox,cam.oxT,5,dt);cam.oy=damp(cam.oy,cam.oyT,5,dt);
 // 問題カードにかくれないように、画面をずらす（fitQ が決める）
 const V=G.asking&&G.vo||[0,0];cam.vx=damp(cam.vx||0,V[0],7,dt);cam.vy=damp(cam.vy||0,V[1],7,dt);const X=cam.ox+cam.vx,Y=cam.oy+cam.vy;if(abs(X)+abs(Y)>.002)camera.setViewOffset(w,hh,-X*w,-Y*hh,w,hh);else camera.clearViewOffset();camera.updateProjectionMatrix()}
function camTo(p,l,k=5,ox=0,oy=0){if(cam.mix<.02){cam.sp.copy(p);cam.sl.copy(l)}cam.goP=p;cam.goL=l;cam.to=1;cam.k=k;cam.oxT=ox;cam.oyT=oy}
function camGo(dt){if(cam.to&&cam.goP){const k=1-exp(-(cam.gk||4.5)*dt);cam.sp.lerp(cam.goP,k);cam.sl.lerp(cam.goL,k)}}
function camFree(k=4){cam.to=0;cam.k=k;cam.oxT=cam.oyT=0}
// ---------- なかまの行列：主人公の通ったあとをついてくる ----------
const hist=[];let histT=0;
function palAdd(e){unmask(e);kidStill(e);e.mode='follow';G.pals.push(e);e.beam&&(e.beam.visible=false)}
function palsUp(dt){const h=hero,L=hist[hist.length-1];if(!L||hypot(h.x-L[0],h.y-L[1],h.z-L[2])>.24){hist.push([h.x,h.y,h.z]);histT=0;if(hist.length>420)hist.shift()}else histT+=dt;const rest=h.ground&&histT>.12;// 主人公が止まったら、なかまも地面におりる
 G.pals.forEach((e,i)=>{let tx,ty,tz,face=null;if(e.mode==='follow'){const r=floor(i/2),k=max(1,hist.length-1-(5+r*4)),p=hist[k]||[h.x,h.y,h.z],o=hist[k-1]||p,vx=p[0]-o[0],vz=p[2]-o[2],l=hypot(vx,vz),s=(i%2?-1:1)*(1.25+r*.34);// 主人公が見えるよう、V字にひらいてついてくる
   if(l>.05){e.sx=-vz/l*s;e.sz=vx/l*s}[tx,ty,tz]=p;tx+=e.sx||0;tz+=e.sz||0}else{tx=e.tx;tz=e.tz;ty=e.ty??groundAt(tx,tz,e.y+2).y;face=e.tf}
  const ox=e.x,oz=e.z,k=e.mode==='follow'?11:6;e.x=damp(e.x,tx,k,dt);e.z=damp(e.z,tz,k,dt);const gy=groundAt(e.x,e.z,ty+.6).y;e.y=damp(e.y,e.mode==='follow'?(rest||ty-gy<.6?gy:ty):ty,rest?9:14,dt);e.k=damp(e.k,e.mode==='follow'?.86:1.02,3,dt);const v=hypot(e.x-ox,e.z-oz)/max(dt,.001);e.ph+=dt*(5+v*1.1);e.jy=max(0,(e.jy||0)+(e.jv||0)*dt);if(e.jy>0||e.jv>0)e.jv-=26*dt;else e.jv=0;
  const hp=v>.6?abs(sin(e.ph))*.22:0;if(v>.8)e.yaw+=angD(e.yaw,atan2(e.x-ox,e.z-oz))*(1-exp(-10*dt));else if(face!=null)e.yaw+=angD(e.yaw,face)*(1-exp(-8*dt));e.g.position.set(e.x,e.y+hp+e.jy,e.z);e.g.rotation.set(0,e.yaw,sin(e.ph)*.09*clamp(v/4,0,1));const q=1+sin(U.uT.value*4+i)*.03+(e.jy>.05?.12:0);e.g.scale.set(e.k/sqrt(q),e.k*q,e.k/sqrt(q));const w=clamp(v/4,0,1),s=sin(e.ph)*w,t=U.uT.value,up=e.jy>.05||G.dance;limbs(e,up?[2.3+sin(t*14+i)*.25,.2,2.3-sin(t*14+i)*.25,.2]:[.08+sin(t*2+i)*.05+w*.2,s*1.1,.08+sin(t*2.2+i)*.05+w*.2,-s*1.1],[-s*.9,0,s*.9,0],1-exp(-14*dt));e.u.uTip.value.set(sin(t*2.3+i*1.7)*.03,-w*.12+sin(e.ph*2)*.03*w)})}
const palsJump=(v=6)=>G.pals.forEach((e,i)=>wait(i*.035).then(()=>{e.jv=v*rnd(.8,1.2)}));

// バトル：モヤにとりつかれた島の子に近づくと問題。4つのわざ（＝選択肢）から正しいものを選ぶと、色がもどって仲間になる
// まちがえた問題は「夜のボスの盾」になる → 数分あとの解き直し（まちがえたまま終わらせない）
const waits=[];const wait=t=>new Promise(r=>waits.push({t,r})),tween=(d,f)=>new Promise(r=>waits.push({t:d,d,f,r}));
function waitsUp(dt){for(let i=waits.length-1;i>=0;i--){const w=waits[i];w.t-=dt;if(w.f)w.f(clamp(1-w.t/w.d,0,1));if(w.t<=0){waits.splice(i,1);w.r()}}}
// ---- 色の波 ----
const waves=[];let wi=0;
function wave(x,z,R=22,c='#ffe08a',v=17){const s=wi++%3;waves.push({x,z,r:0,R,v,s});U.uWv.value[s].set(x,z,0,1);U.uWc.value[s].set(c)}
function wavesUp(dt){for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.r+=w.v*dt*(1.25-.75*w.r/w.R);maskPaint(w.x,w.z,w.r,1);const u=U.uWv.value[w.s];if(u.x===w.x&&u.y===w.z){u.z=w.r;u.w=sm((w.R-w.r)/6)*.95}
  for(let k=0;k<(G.q?3:1);k++){const a=rnd(TAU),px=w.x+cos(a)*w.r,pz=w.z+sin(a)*w.r,h=H(px,pz);if(h>.3)fx.p({x:px,y:h+.3,z:pz,vy:rnd(2,4.5),l:rnd(.6,1.1),s:rnd(.25,.55),k:rnd()<.6?2:0,c:['#fff3b0','#ffd23f','#ff9ec4','#9be7ff'][floor(rnd(4))],add:1,g:3})}
  if(w.r>=w.R-.4){u.w=0;waves.splice(i,1)}}}
const HAZE=['#3b2d55','#5a4580','#271f3d'],GOLD=['#fff3b0','#ffd23f','#ffb02e'],PETAL=['#ff9ec4','#ffd3e3','#ffffff'];
// ---- 敵（島の子） ----
// いる場所は日がわり。8通りの組を作り、いちばん歩かずにまわれるものを使う（歩くだけの時間をへらす）
function pickSpots(n,R){const tour=L=>{let{x,z}=SPAWN,d=0;const r=L.slice(),far=p=>hypot(p[0]-x,p[1]-z);while(r.length){const p=r.reduce((a,b)=>far(b)<far(a)?b:a);r.splice(r.indexOf(p),1);d+=far(p);[x,z]=p}return d+hypot(LIFT.x-x,LIFT.z-z)};
 let best=null;for(let k=0;k<8;k++){const sp=SPOTS.slice(1);for(let i=sp.length-1;i>0;i--){const j=floor(R()*(i+1));[sp[i],sp[j]]=[sp[j],sp[i]]}const L=[SPOTS[0],...sp].slice(0,n),d=tour(L);if(!best||d<best.d)best={L,d}}return best.L}
function foesInit(){const R=seedR(G.seed),n=G.cards.length-G.bossN,sp=pickSpots(n,R),gold=1+floor(R()*(n-1));
 G.foes=sp.map(([x,z],i)=>makeMon(G.api.look(G.cards[i]),x,z,G.q,{card:G.cards[i],gold:i===gold,yaw:R()*TAU,i}));for(const e of G.foes){e.u.uMood.value=1;putMask(e,bodyOf(e.L.shape));const s=G.pips[e.i];if(!s)continue;
  // 途中でやめた冒険の続き：助けた子は仲間に、まちがえた子はボスのところにいる
  G.done++;if(s==='ng'){e.gone=true;e.g.visible=false;e.beam.visible=false;G.miss.push({card:e.card,e});continue}
  {const k=G.pals.length,r=floor(k/4),c=(k%4-1.5)*1.7,b=2.6+r*1.6;e.free=true;e.x=hero.x-sin(.6)*b+cos(.6)*c;e.z=hero.z-cos(.6)*b-sin(.6)*c;e.y=H(e.x,e.z)}e.mt.u.uGray.value=0;e.mt.u.uGold.value=e.gold?.85:0;if(e.haze)e.haze.visible=false;palAdd(e);Object.assign(e,{mode:'stage',tx:e.x,tz:e.z,ty:null,tf:.6});maskPaint(e.home[0],e.home[1],23,1)}}
function foesUp(dt){const h=hero,t=U.uT.value;for(const e of G.foes){if(e.free||e.gone||e.busy)continue;e.ph+=dt;const dx=h.x-e.x,dz=h.z-e.z,d=hypot(dx,dz);
  if(e.haze){e.haze.rotation.y+=dt*1.7;e.haze.scale.setScalar(1+sin(t*3+e.i)*.07)}e.beam.visible=d>10&&!G.night;
  if(d<13&&!e.seen){e.seen=1;e.jv=6;SND.play('notice');floatT('！',e.x,e.y+3,e.z,'ex')}
  const mv=kidMove(e,dt,d,dx,dz);if(d<13){e.yaw+=angD(e.yaw,atan2(dx,dz))*(1-exp(-5*dt));if(!mv&&d>3&&G.st==='play'&&hypot(e.x-e.home[0],e.z-e.home[1])<3.4){e.x+=dx/d*1.7*dt;e.z+=dz/d*1.7*dt}}else{e.yaw+=sin(t*.4+e.i*2)*dt*.6}
  e.y=H(e.x,e.z);e.jy=max(0,(e.jy||0)+(e.jv||0)*dt);if(e.jy>0||e.jv>0)e.jv-=24*dt;else e.jv=0;const q=(1+sin(t*3.2+e.i)*.045)*(1-.28*(e.sqz||0)),pf=e.pf??1;e.g.position.set(e.x,e.y+e.jy+(e.lift||0),e.z);e.g.rotation.set(e.pit||0,e.yaw,e.roll||0);e.g.scale.set(e.k/sqrt(q)*pf,e.k*q*(2-pf),e.k/sqrt(q)*pf);if(e.beam)e.beam.position.set(e.x,e.y+7.4,e.z);{const up=e.jy>.05?1.6:0,s=sin(t*2.6+e.i);limbs(e,[.25+up+s*.12,0,.25+up-s*.12,0],[0,0,0,0],1-exp(-12*dt));e.u.uTip.value.set(s*.06,cos(t*1.9+e.i)*.05)}
  if(rnd()<dt*5)fx.p({x:e.x+rnd(-.7,.7),y:e.y+rnd(.3,1.8),z:e.z+rnd(-.7,.7),vy:.9,l:.9,s:.5,c:HAZE[floor(rnd(3))],k:1,gr:.6,g:-1});
  if(G.st==='play'&&h.wet<=0){const hy=h.y-e.y,st=!h.ground&&h.vy<-1&&hy>.7&&d<1.9;if(st||(h.dash>0&&d<2.5&&hy<2.4)||(d<2.3&&hy<1.6)){encounter(e,st||h.dash>0);break}}}}
// 戦う位置へ：主人公の右うしろから、敵を見るカメラ
// 木や提灯がじゃまにならない側（右うしろ／左うしろ）をえらぶ
function blockCost(x,z,x1,z1){let c=0;const vx=x1-x,vz=z1-z,L=vx*vx+vz*vz,f=(a,b,r,w)=>{const t=clamp(((a-x)*vx+(b-z)*vz)/L,0,1),d=hypot(a-x-vx*t,b-z-vz*t);if(d<r)c+=(r-d)/r*w*(1.4-t)};for(const t of world.trees)if(abs(t.x-x)<12&&abs(t.z-z)<12)f(t.x,t.z,1.9*t.s,3);for(const l of world.lan)f(l.px,l.z,1.5,2);f(world.trunk.x,world.trunk.z,3,4);c+=max(0,H(x,z)-hero.y-1.2)*2;return c}
function duelCam(e,ux,uz,k=1,look=1){const por=root.clientHeight>root.clientWidth,hx=e.x-ux*3.5*k,hz=e.z-uz*3.5*k,s=por?1.5:1;let best=null;for(const sd of[1,-1])for(const w of[3.1,1.9,4.6])for(const b of[4.2,3]){const x=hx-ux*b*k*s-uz*sd*w*k,z=hz-uz*b*k*s+ux*sd*w*k,c=blockCost(x,z,e.x,e.z)+(sd<0?.15:0)+abs(w-3.1)*.08+(4.2-b)*.12;if(!best||c<best.c)best={x,z,c,sd}}
 const p=V3(best.x,e.y+2.5*k*s,best.z);p.y=max(p.y,H(p.x,p.z)+.8);camTo(p,V3(lerp(hx,e.x,.62),e.y+1.1*k*look,lerp(hz,e.z,.62)),7,por?0:-.13,por?.02:.1);cam.gk=6;G.foc=1;U.uFoc.value.set(e.x,e.y+(k>1?2:0),e.z);return best.sd}
async function encounter(e,sen){G.st='battle';hintT=0;$a('.ahint').hidden=true;e.busy=true;kidStill(e);const h=hero;h.lock=h.script=true;h.dash=0;h.glide=false;let dx=e.x-h.x,dz=e.z-h.z;const d=hypot(dx,dz)||1,ux=d>.3?dx/d:sin(h.yaw),uz=d>.3?dz/d:cos(h.yaw);SND.play('enc');SND.focus(true);
 const sd=duelCam(e,ux,uz),x0=h.x,z0=h.z,y0=h.y,hx=e.x-ux*3.5,hz=e.z-uz*3.5,y1=H(hx,hz);h.yaw=atan2(ux,uz);e.beam.visible=false;const ey=e.yaw,ty=ey+angD(ey,atan2(-ux,-uz));
 G.pals.forEach((p,i)=>{const r=floor(i/4),l=(i%4)-1.5;p.mode='stage';p.tx=hx-ux*(1.7+r*1.3)+uz*sd*(3+(l+1.5)*1.3);p.tz=hz-uz*(1.7+r*1.3)-ux*sd*(3+(l+1.5)*1.3);p.ty=null;p.tf=h.yaw});
 if(sen){SND.play('hit',.5);e.sq=.6;floatT('先制！ ごほうび2倍',e.x,e.y+2.6,e.z,'gd')}
 await tween(.34,t=>{const k=sm(t);h.x=lerp(x0,hx,k);h.z=lerp(z0,hz,k);h.y=lerp(y0,y1,k)+sin(k*PI)*(sen?1.6:.7);h.ground=k>=1;e.yaw=lerp(ey,ty,k);e.g.rotation.y=e.yaw;if(e.beam)e.beam.visible=false});h.y=y1;h.ground=true;h.vx=h.vz=h.vy=0;h.sqv=-4;
 const q=G.api.q(e.card);await wait(.12);const r=await ask(q,{badge:e.gold?'✨ 金の子':sen?'先制 ×2':''});const g=G.api.grade(e.card,q,r);e.duel={ux,uz,hx,hz};
 if(r.ok)await win(e,q,g,sen);else await lose(e,q,g);
 G.foc=0;h.lock=h.script=false;G.pals.forEach(p=>{p.mode='follow'});G.st='play';e.busy=false;dayStep()}
// 攻撃のしかたは、コンボがのびるほど派手になる
async function strike(e,c,k=1){const h=hero,{ux,uz,hx,hz}=e.duel,y0=h.y,big=c>=5,mid=c>=3,ex=e.x-ux*1.15*k,ez=e.z-uz*1.15*k,eh=e.y;h.pose='go';h.sqv=-7;await wait(.13);SND.play('whoosh');h.sqv=8;
 const d=big?.42:mid?.3:.17;await tween(d,t=>{h.x=lerp(hx,ex,t);h.z=lerp(hz,ez,t);h.y=lerp(y0,eh+(k>1?2.2:.3),t)+(big?sin(t*PI)*4.2*k:mid?sin(t*PI)*1.9*k:sin(t*PI)*.4);h.body.rotation.x=0;h.tum=mid?t*TAU*(big?2:1):.7;for(let i=0;i<2;i++)fx.p({x:h.x+rnd(-.3,.3),y:h.y+rnd(.1,1.1),z:h.z+rnd(-.3,.3),l:.4,s:big?.7:.45,k:big?2:0,c:G.fever?'hsl('+floor(rnd(360))+',100%,68%)':GOLD[floor(rnd(3))],add:1})});h.tum=0;
 SND.play('hit',big?1.3:1);cam.shake=max(cam.shake,big?.75:mid?.55:.42);const y=e.y+1.1*k;fx.burst(e.x,y,e.z,{n:big?34:20,c:GOLD,sp:big?13:9,k:2,s:big?.95:.65,add:1,l:.6,g:4});fx.ring(e.x,y,e.z,{r0:.4,r1:big?7*k:4.4*k,d:.4,c:'#fff',rx:PI/2,ry:0});fx.ring(e.x,e.y+.2,e.z,{r0:.4,r1:big?8*k:5*k,d:.5,c:'#ffd23f'});rumble(big?1:.7,.6,big?220:130);G.ts=.06;G.tsT=big?.13:.085;flash(big?.4:.2)}
function flash(a){if(G.rm)a*=.3;const f=$a('.aflash');f.style.transition='none';f.style.opacity=a;void f.offsetWidth;f.style.transition='opacity .3s';f.style.opacity=0}
async function win(e,q,g,sen){askHide();const h=hero;G.combo=g.combo;await strike(e,g.combo);unmask(e,1);SND.focus(false);SND.play('good',g.combo);if(g.fever&&!G.fever){G.fever=true;SND.play('fever');toast('🔥 FEVER！',1.6,'fv')}SND.heat(g.combo);hud();pop($a('.acombo'));floatT('+'+g.xp+' XP',e.x,e.y+2.6,e.z,'xp');if(g.fast)floatT('はやい！',e.x+1,e.y+1.7,e.z,'gd');
 e.mt.u.uFlash.value=1;const hz=e.haze;for(let i=0;i<22;i++)fx.burst(e.x,e.y+1,e.z,{n:1,c:HAZE,sp:8,k:1,s:.75,l:.7,g:-2,gr:.8});const {ux,uz}=e.duel,bx=h.x,bz=h.z,by=h.y,tx=e.x-ux*2.7,tz=e.z-uz*2.7,ey=H(tx,tz);
 wave(e.x,e.z,23,e.gold?'#ffd23f':'#ffe9a8');SND.play('wave',g.combo);prog(e,'ok');palsJump(7);
 const cn=(e.gold?24:8)*(sen?2:1);coinBurst(e.x,e.y+1,e.z,cn);if(e.gold)toast('✨ 金の子を見つけた！ コイン +'+cn,1.8,'gd');
 await tween(.62,t=>{const k=sm(t*1.5);h.x=lerp(bx,tx,k);h.z=lerp(bz,tz,k);h.y=lerp(by,ey,k)+sin(k*PI)*1.3;e.mt.u.uFlash.value=max(0,1-t*2.6);e.mt.u.uGray.value=1-sm(t*1.4);e.mt.u.uGold.value=e.gold?sm(t*1.4)*.85:0;if(hz){hz.scale.setScalar(1+t*2.4);hz.material.opacity=.62*(1-t)}e.g.position.y=e.y+sin(t*PI)*2.3;e.g.rotation.y=e.yaw+sm(t)*TAU*2;const q2=1+.25*sin(t*PI);e.g.scale.set(e.k/sqrt(q2),e.k*q2,e.k/sqrt(q2))});if(hz)hz.visible=false;h.pose='';h.y=ey;h.ground=true;h.sqv=-4;e.free=true;e.jv=5;mood(e,3,3.2);mood(h,3,1.6);SND.play('pal');
 fx.burst(e.x,e.y+1.6,e.z,{n:12,c:PETAL,sp:3,k:3,s:.34,l:1.6,g:1.4,dr:1.6});const nw=G.api.pal(e.card);toast(`<b>${esc(e.L.name)}</b> が仲間になった！${nw?'<i>NEW</i>':''}`,1.5);palAdd(e);camFree(5);await wait(.12)}
async function lose(e,q,g){const h=hero,{ux,uz,hx,hz}=e.duel;await wait(.5);askHide();G.combo=0;G.fever=false;SND.heat(0);SND.play('bad');hud();e.jv=7;for(let i=0;i<10;i++)fx.burst(e.x-ux*.8,e.y+1,e.z-uz*.8,{n:2,c:HAZE,sp:6,k:1,s:.8,l:.6,g:-1,gr:1});cam.shake=max(cam.shake,.3);
 const bx=hx-ux*1.8,bz=hz-uz*1.8,y0=h.y,y1=H(bx,bz);await tween(.5,t=>{h.x=lerp(hx,bx,t);h.z=lerp(hz,bz,t);h.y=lerp(y0,y1,t)+sin(t*PI)*1.5;h.tum=-t*TAU;e.haze&&e.haze.scale.setScalar(1+t*.35)});h.tum=0;h.y=y1;h.sqv=-6;
 await explain(q,g,G.miss.length?'🌙 この問題は、夜のボスのところへ。あとで取り返そう！':'🌙 この子はボスにつれていかれる。夜に同じ問題を解けば、取り返せる（ごほうび2倍）');SND.focus(false);
 // モヤのかけらになって、ボスの山へ飛んでいく
 prog(e,'ng');G.miss.push({card:e.card,e});SND.play('shard');e.beam&&(e.beam.visible=false);const first=G.miss.length===1,B=G.boss;
 if(first){camTo(V3(e.x+(e.x-B.x)*.12+4,e.y+7,e.z+16),V3(B.x,B.y+2,B.z),2.4);cam.gk=2}else camFree(4);
 e.gone=true;// 飛んでいるあいだに、もう一度ぶつかって同じ問題が出ないように
 const fly=flyOff(e,first?1.5:1.1);
 if(first){await fly;await wait(.35);camFree(3)}else await wait(.1)}
function flyOff(e,d){const B=G.boss,x0=e.x,yy=e.y+1,z0=e.z;return tween(d,t=>{const k=t*t*(3-2*t);e.x=lerp(x0,B.x,k);e.z=lerp(z0,B.z,k);const y=lerp(yy,B.y+5,k)+sin(k*PI)*14;e.g.position.set(e.x,y,e.z);e.g.scale.setScalar(e.k*(1-k*.75));e.g.rotation.y+=.4;for(let i=0;i<3;i++)fx.p({x:e.x+rnd(-.4,.4),y:y+rnd(0,1),z:e.z+rnd(-.4,.4),l:.8,s:.6,c:i?'#b06bff':'#4a3a63',add:!!i,k:i?0:1})}).then(()=>{e.g.visible=false;B.pow=min(1.35,(B.pow||1)+.05);B.hit=1;SND.play('roar');fx.burst(B.x,B.y+4,B.z,{n:20,c:['#b06bff','#4a3a63'],sp:8,s:.8,k:1,l:.8,g:-1})})}
// 進みぐあい（pips）：ok 1回で正解／ng まちがえて、いまはボスの盾／gp 取り返した／xx 2回まちがえて明日へ。1問ごとに保存する
function keep(){G.api.keep({s:[...G.pips],w:Math.round(G.walk),c:G.coin})}
function prog(e,s){G.pips[G.cards.indexOf(e.card)]=s;G.done++;hud();keep()}
// 島の昼は、答えた数でも、歩いた時間でもすぎていく。歩きまわれるのは昼に3分（はじめての日だけ5分）、夜はボスのところまで1分（問題・ほこら・演出の時間は数えない）
// 日がくれたら、のこりの子はボスのところへ行く。問題はへらさず、歩く時間だけに上限をつける
const DAYLEN=180,DAYLEN1=300,NIGHTLEN=60;
function dayStep(){const n=G.cards.length-G.bossN;G.dayT=max(G.dayT,min(.86,G.done/n*.86));SND.song(G.eve?'eve':'day');if(G.done>=n&&!G.night)nightFall()}
function dayTime(dt){const h=hero;if(G.st!=='play'||h.lock)return;if(G.night){G.nw+=dt;if(G.nw>NIGHTLEN&&h.wet<=0&&h.y<ARENA.h-1)carry();return}
 const len=G.api.save.n?DAYLEN:DAYLEN1;G.walk+=dt;G.dayT=max(G.dayT,min(.86,G.walk/len*.86));if(!G.noon&&G.dayT>.34){G.noon=1;toast('☀️ 昼になった',1.6)}
 if(!G.eve&&G.dayT>.6){G.eve=1;SND.song('eve');toast('🌇 夕方になった。のこり '+G.foes.filter(e=>!e.free&&!e.gone).length+' 体',1.8)}
 if(G.walk>len&&h.wet<=0&&h.ground)sunset()}
async function sunset(){const h=hero,L=G.foes.filter(e=>!e.free&&!e.gone);if(!L.length)return nightFall();G.st='cut';h.lock=true;h.vx=h.vz=0;h.glide=false;toast('🌙 日がくれた。のこりの子は、ボスのところへ……',2.6);SND.play('notice');
 await Promise.all(L.map(async(e,k)=>{e.gone=true;e.beam.visible=false;G.late.push({card:e.card,e});await wait(.3+k*.18);SND.play('shard');await flyOff(e,1.3)}));keep();await nightFall()}
// 夜に道にまよったら、風がボスのところまで運んでくれる
async function carry(){const h=hero;G.st='cut';h.lock=h.script=true;h.glide=false;h.vx=h.vz=0;toast('🌀 風が、ボスのところまで運んでくれた！',2.2);SND.play('whoosh');await hopTo(ARENA.x,ARENA.h,ARENA.z+ARENA.r-3.4,2,13);h.lock=h.script=false;h.jumps=0;G.st='play'}
// 夜になる：道の提灯が順番にともり、ボスが目をさます
async function nightFall(){G.st='cut';hero.lock=true;await wait(.7);SND.song(null);G.dayT=1;toast('🌙 夜になった……',2.4);await wait(1.5);const B=G.boss;const L=world.lan.map((l,i)=>({l,i})).sort((a,b)=>a.l.ord-b.l.ord);L.forEach(({l,i},k)=>wait(k*.15).then(()=>lampOn(i,k)));
 {const x=LIFT.x+6,z=LIFT.z+43;camTo(V3(x,max(15,H(x,z)+7),z),V3(ARENA.x,7,ARENA.z+16),2)}cam.gk=1.6;await wait(2.3);B.awake=true;SND.play('roar');cam.shake=.6;camTo(V3(B.x+3,B.y+7,B.z+21),V3(B.x,B.y+4.4,B.z),2.6);cam.gk=2.2;await wait(1.7);G.night=true;world.lift.value=0;tween(1,t=>{world.lift.value=t});camFree(2);hero.lock=false;G.st='play';SND.song('eve');toast('提灯の道をたどって、風の柱へ！',2.8)}
function lampOn(i,k=0){const l=world.lan[i];if(l.on)return;l.on=1;world.lamp.setColorAt(i,_c.set('#ffb648'));world.lamp.instanceColor.needsUpdate=true;litPaint(l.x,l.z,i<world.lan.length-8?7.5:9,i<world.lan.length-8?.85:.5);SND.play('lamp',k);fx.burst(l.x,l.y,l.z,{n:7,c:GOLD,sp:2,k:2,s:.4,add:1,l:.6,g:1})}
// ---- コインとかくし星（星は島ごとに3つ。見つけた記録も島ごと） ----
const starN=()=>world.stars.filter(s=>G.star[s.id]).length;
function coinBurst(x,y,z,n){for(let i=0;i<n;i++){const j=world.coinN+((world.cb=(world.cb||0)+1)%60),c=world.coins[j];Object.assign(c,{on:true,x,y,z,fly:.35+i*.03,vx:rnd(-6,6),vy:rnd(6,11),vz:rnd(-6,6),j})}}
let cs=0,csT=0;const _cm=new Matrix4();
function coinsUp(dt){const h=hero,W=world,R=G.fever?5.2:2.1;let up=false;csT-=dt;if(csT<=0)cs=0;const hy=h.y+.8;for(let i=0;i<W.coins.length;i++){const c=W.coins[i];if(!c.on)continue;let dx=h.x-c.x,dy=hy-c.y,dz=h.z-c.z;const d2=dx*dx+dy*dy+dz*dz;
  if(c.fly>0){c.fly-=dt;c.vy-=22*dt;c.x+=c.vx*dt;c.y=max(H(c.x,c.z)+.5,c.y+c.vy*dt);c.z+=c.vz*dt;_cm.makeTranslation(c.x,c.y,c.z);W.coinM.setMatrixAt(i,_cm);up=true;if(c.fly<=0)c.hom=true;continue}
  if(c.hom||d2<R*R){const d=sqrt(d2)||1;c.hom=true;c.sp=min(34,(c.sp||9)+dt*46);if(d<1){c.on=c.hom=false;c.sp=0;_cm.makeScale(0,0,0);W.coinM.setMatrixAt(i,_cm);up=true;G.coin++;SND.play('coin',cs);cs=min(10,cs+1);csT=.9;fx.burst(c.x,c.y,c.z,{n:5,c:GOLD,sp:3,k:2,s:.42,add:1,l:.4});$a('.acn b').textContent=G.coin;pop($a('.acn'));continue}
   c.x+=dx/d*c.sp*dt;c.y+=dy/d*c.sp*dt;c.z+=dz/d*c.sp*dt;_cm.makeTranslation(c.x,c.y,c.z);W.coinM.setMatrixAt(i,_cm);up=true}}
 if(up)W.coinM.instanceMatrix.needsUpdate=true;
 for(const s of W.stars){const got=G.star[s.id];s.m.rotation.y+=dt*2.2;s.m.position.y=s.y+sin(U.uT.value*2.2+s.x)*.14;s.m.material.u.uGray.value=got?.75:0;if(rnd()<dt*4)fx.p({x:s.x+rnd(-.9,.9),y:s.y+rnd(-.7,.9),z:s.z+rnd(-.9,.9),l:.8,s:.5,k:2,c:'#ffe08a',add:1,vy:.5});
  if(!s.hit&&hypot(h.x-s.x,h.y+.8-s.y,h.z-s.z)<1.6){s.hit=1;s.m.visible=false;SND.play('star');fx.burst(s.x,s.y,s.z,{n:36,c:GOLD,sp:9,k:2,s:.9,add:1,l:1,g:3});fx.ring(s.x,s.y,s.z,{r0:.4,r1:6,d:.6,c:'#ffd23f',rx:PI/2});if(!got){G.star[s.id]=1;G.api.star(s.id);toast('⭐ かくし星を見つけた！ '+starN()+' / 3',2.4,'gd')}else toast('⭐ もう見つけた星',1.2);G.coin+=10;hud();maskPaint(s.x,s.z,9,1)}}}

// ほこら：3Dだからこそ体でわかる遊び。1つのしかけを「見せる→使う→ひねる」の3問で
// ① 数直線の湖：石の上をとんで、たし算・ひき算（−(−5) が +5 になるわけを「向きを変えて、うしろ歩き」で体験）
// ② 座標の遺跡：(x, y) の場所まで走って宝をほる
const N0=n=>n<0?'−'+-n:''+n,NP=n=>n<0?'(−'+-n+')':'(+'+n+')';
function mini(h,bt){const e=$a('.amini'),b=$a('.ambt');b.hidden=!bt;if(bt)b.innerHTML=bt;if(h==null){e.hidden=true;return}e.innerHTML=h;e.hidden=false}
function shrineUp(){if(G.st!=='play'||G.night||hero.wet>0)return;if(!G.sh1&&G.api.shr.lake&&hypot(hero.x-(LAKE.x+LAKE.d*(LAKE.ax+3.6)),hero.z-LAKE.z)<2.2)lakeRun();else if(!G.sh2&&G.api.shr.field&&hypot(hero.x-(FIELD.x+FIELD.d*(13*FIELD.u/2+.4)),hero.z-FIELD.z)<2.4)fieldRun()}
const sx=n=>LAKE.x+n*LAKE.gap;
async function hopTo(x,y,z,d=.24,hh=1.2,face,back){const h=hero,x0=h.x,y0=h.y,z0=h.z;if(face!=null)h.yaw=face;h.sqv=5;h.ground=false;await tween(d,t=>{h.x=lerp(x0,x,t);h.z=lerp(z0,z,t);h.y=lerp(y0,y,t)+sin(t*PI)*hh;h.tum=back?-.3*sin(t*PI):.25*sin(t*PI)});h.tum=0;h.x=x;h.y=y;h.z=z;h.ground=true;h.vx=h.vy=h.vz=0;h.sqv=-5}
async function lakeRun(){G.st='shrine';root.classList.add('shr','lake');world.gates[0].b.visible=false;wave(LAKE.x,LAKE.z,15,'#9be7ff',20);const h=hero,L=LAKE,por=root.clientHeight>root.clientWidth;h.lock=h.script=true;h.vx=h.vz=0;SND.play('enc');G.pals.forEach((p,i)=>{p.mode='stage';p.tx=L.x+L.d*(L.ax+4.4+floor(i/4)*1.2);p.tz=L.z-2.6+(i%4)*1.7;p.ty=null;p.tf=-L.d*PI/2});
 const cx=n=>por?sx(n):lerp(L.x,sx(n),.55),view=n=>{G.num=N0(n);camTo(V3(cx(n),por?9:6.6,L.z+(por?17:12.6)),V3(cx(n),1.4,L.z),4,0,por?-.06:.06);cam.gk=5};view(3);G.num=null;
 const R=(a,b)=>a+floor(Math.random()*(b-a+1)),pick=(ok)=>{for(;;){const a=R(-5,5),b=R(2,6)*(Math.random()<.5?-1:1);if(a&&ok(a,b))return[a,b]}},inn=v=>abs(v)<=6;
 const P=[[...pick((a,b)=>b>0&&a<0&&inn(a+b)&&a+b!==0),'＋'],[...pick((a,b)=>b<0&&a>0&&inn(a+b)&&a+b<0),'＋'],[...pick((a,b)=>b<0&&a<0&&inn(a-b)&&a-b>0),'−']];let ok=0;
 toast('〜 数直線の湖 〜',1.6);await wait(.5);
 for(let k=0;k<3;k++){const[a,b,op]=P[k],ans=op==='＋'?a+b:a-b,face=op==='＋'?PI/2:-PI/2,dir=(op==='＋'?1:-1)*Math.sign(b);let n=a;view(a);const hd=st=>`<div class="mex"><span class="${st===0?'hl':''}">${N0(a)}</span><span class="${st===1?'hl':''}">${op}</span><span class="${st===2?'hl':''}">${NP(b)}</span><span>=</span><span class="mq">？</span></div>`;
  mini(hd(0)+`<p>スタートは <b>${N0(a)}</b> の石</p>`);await hopTo(sx(a),L.y,L.z,.6,4,face);SND.play('hop',0,a<0);await wait(.35);
  const say1=`「<b>${op}</b>」だから <b>${op==='＋'?'右（＋の方）':'左（−の方）'}を向く</b>`,say2=b>0?`<b>${b}</b> だから <b>前に ${b} 歩</b>`:`<b>−${-b}</b> だから <b>うしろ歩きで ${-b} 歩</b>`;
  if(k<2){mini(hd(1)+`<p>${say1}</p>`);h.yaw=face;await wait(1.35);mini(hd(2)+`<p>${say2}</p>`);await wait(1.15)}else{mini(hd(1)+'<p>向きは？ 前？ うしろ？</p>');h.yaw=face;await wait(.7)}
  // 自分でとぶ：左右でとなりの石へ、決定で「ここだ！」
  mini(hd(k<2?2:-1)+`<p>${k<2?say2:'答えの石まで行って「ここだ！」'}</p>`,`<button data-h="-1" aria-label="左へ">◀</button><button class="go" data-h="0">ここだ！<em class="bk">A</em></button><button data-h="1" aria-label="右へ">▶</button>`);let cnt=0;
  await new Promise(res=>{let busy=false,rep=0;const mv=async d=>{if(busy)return;if(d===0){res();return}const m=n+d;if(!inn(m)){SND.play('sel');return}busy=true;n=m;cnt=(n-a)*dir;view(n);await hopTo(sx(n),L.y,L.z,.2,.95,face,d!==(op==='＋'?1:-1));SND.play('hop',abs(n-a),n<0);fx.ring(sx(n),L.y+.05,L.z,{r0:.3,r1:1.8,d:.35,c:cnt>0?'#ffd23f':'#9fc4ff'});if(n!==a)floatT(abs(n-a)+' 歩',h.x,h.y+3.6,h.z,cnt>0?'gd':'ex2');busy=false};$a('.ambt').onclick=e=>{const b2=e.target.closest('[data-h]');if(b2)mv(+b2.dataset.h)};
   G.sub=dt=>{rep-=dt;const x=inp.mx>.5?1:inp.mx<-.5?-1:0;if(!x)rep=min(rep,0);if(x&&rep<=0&&!busy){rep=.17;mv(x)}if(!busy&&(inp.jp||inp.dp)){inp.jp=inp.dp=false;mv(0)}}});G.sub=null;$a('.ambt').onclick=null;
  const line=`<div class="mex"><span>${N0(a)}</span><span>${op}</span><span>${NP(b)}</span><span>=</span><span class="mok">${N0(ans)}</span></div>`;
  if(n===ans){ok++;SND.play('good',k*2+1);fx.burst(h.x,h.y+1,h.z,{n:24,c:GOLD,sp:7,k:2,s:.7,add:1,l:.8});for(let i=0;i<13;i++)wait(abs(i-6-ans)*45/1000).then(()=>fx.ring(world.stone[i].x,L.y+.06,L.z,{r0:.4,r1:2,d:.5,c:'#ffe08a'}));coinBurst(h.x,h.y+1,h.z,6);h.pose='go';mood(h,3,2);palsJump();mini(line+`<p>${k===2?`<b>−(−${-b}) は ＋${-b} と同じ！</b>`:'せいかい！'}</p>`);await wait(k===2?2.2:1.2);h.pose=''}
  else{SND.play('sink');fx.burst(h.x,.2,h.z,{n:18,c:['#fff','#bdeaff'],sp:5,g:14,k:1,s:.35,l:.6});mini(line+`<p>${say1}。${say2}</p>`);await wait(.5);view(a);await hopTo(sx(a),L.y,L.z,.5,3,face);await wait(.5);for(let i=1;i<=abs(b);i++){const m=a+dir*i;view(m);await hopTo(sx(m),L.y,L.z,.3,.9,face,b<0);SND.play('hop',i,m<0);floatT(i+' 歩',h.x,h.y+3.6,h.z,'gd')}mini(line+`<p>${k===2?`<b>−(−${-b}) は ＋${-b} と同じ！</b>`:'だから '+N0(ans)}</p>`,`<button class="go" data-ok>わかった！<em class="bk">A</em></button>`);await new Promise(r=>{$a('.ambt [data-ok]').onclick=r});mini(null)}}
 G.num=null;G.sh1=1;await shrineEnd('数直線の湖',ok,LAKE.x+L.d*6,LAKE.z,26);const ox=L.x+L.d*(L.ax+6.6);await hopTo(ox,H(ox,L.z),L.z,1,6,L.d*PI/2);h.lock=h.script=false;h.jumps=0;G.pals.forEach(p=>p.mode='follow');camFree(3);G.st='play'}
async function shrineEnd(name,ok,x,z,R){mini(null);root.classList.remove('shr','lake');SND.play('star');wave(x,z,R,'#9be7ff',16);SND.play('wave',3);G.xp+=20;const n=10+ok*5;coinBurst(hero.x,hero.y+1,hero.z,n);G.api.shrine(name,ok);toast(`🏮 ${name} クリア！ ${ok}/3　+20 XP`,2.4,'gd');await wait(1.1)}
async function fieldRun(){G.st='shrine';root.classList.add('shr');wave(FIELD.x,FIELD.z,15,'#9be7ff',20);const h=hero,F=FIELD,u=F.u,R=(a,b)=>a+floor(Math.random()*(b-a+1)),nz=()=>R(2,5)*(Math.random()<.5?-1:1);SND.play('enc');h.lock=true;h.vx=h.vz=0;G.pals.forEach((p,i)=>{p.mode='stage';p.tx=F.x+F.d*(6.5*u+2.4+floor(i/4)*1.2);p.tz=F.z-2.6+(i%4)*1.7;p.ty=null;p.tf=-F.d*PI/2});toast('〜 座標の遺跡 〜',1.6);
 const por=root.clientHeight>root.clientWidth;cam.fix=por?{yaw:0,pitch:1.0,dist:15.5}:{yaw:0,pitch:1.12,dist:20.5,cx:F.x,cz:F.z+.6,ck:.8};await hopTo(F.x,F.h+.05,F.z,.7,4,PI);SND.play('hop',0);await wait(.4);h.lock=false;
 // x と y の大きさは必ずちがえる（逆にしたまちがいに気づけるように）
 const lx=-2,m=Math.random()<.5?2:-2,df=f=>{for(;;){const p=f();if(abs(p[0])!==abs(p[1]))return p}},Q=[df(()=>[R(2,5),R(2,5)]),df(()=>[-R(2,5),R(1,5)*(Math.random()<.5?-1:1)]),[lx,m*lx,`<b>y = ${N0(m)}x</b> のグラフの、<wbr><b>x = ${N0(lx)}</b> の点`]];let ok=0;
 G.bounds=(o,set,x,z)=>{const e=6.45*u;set(clamp(x,F.x-e,F.x+e),clamp(z,F.z-e,F.z+e))};G.dig=true;world.gates.at(-1).b.visible=false;root.classList.add('dig');$a('.abj').textContent='ほる';
 for(let k=0;k<3;k++){const[x,y,t]=Q[k];let tries=0;const head=t||`宝は <b class="mc">( <i>${N0(x)}</i> , <u>${N0(y)}</u> )</b>`;const dk=inp.kind==='touch'?'':inp.kind==='pad'?'（A）':'（スペース）',show=s=>mini(`<div class="mex tr">🎁 ${head}</div><p>${s}</p>`);show(k===0?'<i>x</i>（赤）が右左、<u>y</u>（青）が上下。その場所で<b>「ほる」</b>'+dk:'その場所で「ほる」'+dk);
  for(;;){await new Promise(r=>{G.onDig=r});h.lock=true;h.vx=h.vz=0;const gx=Math.round((h.x-F.x)/u),gy=Math.round((F.z-h.z)/u),wx=F.x+gx*u,wz=F.z-gy*u;await hopTo(wx,F.h+.05,wz,.22,1.4);SND.play('land',1.2);cam.shake=.25;fx.burst(wx,F.h+.2,wz,{n:18,c:['#c9a973','#8e7a55','#e9d9b0'],sp:5,g:14,k:1,s:.34,l:.6,up:2});await wait(.16);
   if(gx===x&&gy===y){if(!tries)ok++;SND.play('good',k*2+1);SND.play('pop');const c=chest(wx,wz);coinBurst(wx,F.h+1,wz,8);fx.burst(wx,F.h+1,wz,{n:26,c:GOLD,sp:8,k:2,s:.7,add:1,l:.8});h.pose='go';mood(h,3,1.6);palsJump();show(t?`x = ${N0(x)} のとき y = ${N0(m)}×${x<0?'('+N0(x)+')':x} = <b>${N0(y)}</b>`:'<b>見つけた！</b>');await wait(1.25);h.pose='';scene.remove(c);h.lock=false;break}
   tries++;SND.play('bad');await wait(.25);show(`ここは ( <i>${N0(gx)}</i> , <u>${N0(gy)}</u> )。${gx===y&&gy===x?'<b>x と y が逆！</b> 先が x（右左）':gx!==x?`<i>x</i> は原点から <b>${x>0?'右':'左'}へ ${abs(x)}</b>`:`<u>y</u> は <b>${y>0?'上':'下'}へ ${abs(y)}</b>`}`);if(tries>=2){for(let i=1;i<=abs(x);i++)wait(i*.16).then(()=>fx.ring(F.x+Math.sign(x)*i*u,F.h+.1,F.z,{r0:.2,r1:1,d:1.6,c:'#ff6b7f'}));for(let i=1;i<=abs(y);i++)wait((abs(x)+i)*.16).then(()=>fx.ring(F.x+x*u,F.h+.1,F.z-Math.sign(y)*i*u,{r0:.2,r1:1,d:1.6,c:'#6ba8ff'}))}h.lock=false}}
 G.bounds=null;G.dig=false;root.classList.remove('dig');$a('.abj').textContent='ジャンプ';h.lock=h.script=true;G.sh2=1;await shrineEnd('座標の遺跡',ok,F.x,F.z,26);cam.fix={yaw:-F.d*PI/2,pitch:.36,dist:10.5};const ox=F.x+F.d*(6.5*u+3.6);await hopTo(ox,H(ox,F.z),F.z,1,6,F.d*PI/2);cam.fix=null;h.lock=h.script=false;G.pals.forEach(p=>p.mode='follow');G.st='play'}
function chest(x,z){const m=new Mesh(merge([[box(1.1,.6,.75),MX(0,.3),'#a8672f'],[cyl(.38,.38,1.1,10),MX(0,.62,0,0,0,PI/2),'#c98245'],[box(.16,.9,.8),MX(-.38,.45),'#ffd23f'],[box(.16,.9,.8),MX(.38,.45),'#ffd23f'],[box(.24,.26,.1),MX(0,.5,.4),'#ffe68a',.4]]),charMat());m.position.set(x,FIELD.h,z-1.2);m.castShadow=G.q>0;scene.add(m);tween(.4,t=>{m.position.y=FIELD.h-1+sm(t)*1.05+sin(t*PI)*.8;m.scale.setScalar(.4+.6*sm(t))});return m}

// ボスの攻撃。どれも、よける前に予告が見える。当たってもコインがへるだけで、やられて終わりにはならない
// どの攻撃も async f(turn, i, n)：turn=何回目の盾か、i/n=つづけて出す何回目か。終わったら「スキあり！」になる
const haz=[];
const hazHit=(x,z,r,hy=1.2)=>hero.y<ARENA.h+hy&&hypot(hero.x-x,hero.z-z)<r;
// up(dt, 時間)：true を返したら消える。hit()：当たっているか
function addHaz(m,up,hit){scene.add(m);const o={m,up,hit,t:0};haz.push(o);return o}
function hazUp(dt){const B=G.boss;for(let i=haz.length-1;i>=0;i--){const o=haz[i];o.t+=dt;if(o.up(dt,o.t)){scene.remove(o.m);haz.splice(i,1);continue}if(G.st==='boss'&&!B.dizzy&&o.hit&&hero.inv<=0&&!hero.lock&&o.hit())hurt(B)}}
const glowMat=(c,a=.5,add=1)=>new MeshBasicMaterial({color:c,transparent:true,opacity:a,depthWrite:false,side:DoubleSide,...(add?{blending:AdditiveBlending}:{})}),heroA=()=>atan2(hero.x-G.boss.x,hero.z-G.boss.z);
const cast=async(d=.5)=>{const B=G.boss;B.cast=1;B.sqv=-7;await wait(d);B.sqv=9;SND.play('whoosh')};
let hzG={};const hazG=(k,f)=>hzG[k]=hzG[k]||f();
const MOVES={
 async slam(tn,i,n){await slam(tn>3?12.5:10.5);await wait(i<n-1?.5:1.05)},
 // 船長：高波。とびこせない高さの波が、すきまをあけて広がる
 async surf(tn,i,n){const B=G.boss,gaps=tn>3?2:3,a0=heroA()+(rnd()<.5?-1:1)*rnd(.35,.6),w=.4,g=hazG('surf'+gaps,()=>{const p=[];for(let k=0;k<gaps;k++){const s=k/gaps*TAU+w,e=(k+1)/gaps*TAU-w,L=[];for(let j=0;j<=26;j++){const t=j/26,q=lerp(s,e,t),h=sin(clamp(min(t,1-t)*7,0,1)*PI/2)*2.7+.05;L.push([[1.07,0],[1.02,h*.55],[1.05,h*.92],[1.01,h],[.93,h*.8],[.9,h*.4],[.84,0]].map(([r,y])=>[sin(q)*r,y,cos(q)*r]))}p.push([loft(L,{flip:1}),null,(x,y,z,c)=>mixC('#1b84c9',y>1.9?'#ffffff':'#58d6ea',clamp(y/2.5,0,1),c),.25])}return merge(p)});
  await cast(.55);SND.play('splash');SND.play('slam');cam.shake=.4;const m=new Mesh(g,charMat());m.material.transparent=true;m.material.side=DoubleSide;m.position.set(B.x,B.y,B.z);m.rotation.y=a0;let r=3;const v=tn>3?8:6.8;
  const o=addHaz(m,(dt,t)=>{r+=v*dt;m.scale.set(r,sm(t*4)*sm((17.5-r)/1.6),r);m.material.opacity=.92;if(rnd()<dt*40){const q=rnd(TAU),d=((q-a0)%(TAU/gaps)+TAU)%(TAU/gaps);if(d>w&&d<TAU/gaps-w)fx.p({x:B.x+sin(q)*r,y:B.y+2.5,z:B.z+cos(q)*r,vy:2,l:.5,s:.5,c:'#eafcff',k:1,g:6})}return r>17.4},()=>{const x=hero.x-B.x,z=hero.z-B.z,d=((atan2(x,z)-a0)%(TAU/gaps)+TAU)%(TAU/gaps);return hero.y<ARENA.h+2.1&&abs(hypot(x,z)-r)<.8&&d>w-.02&&d<TAU/gaps-w+.02});o.n=gaps;await wait(i<n-1?1.15:1.9)},
 // 天狗：たつまき。うずをまいて外へ広がる。1本は、いまいる所を通る
 async twist(tn,i,n){const B=G.boss,N=min(5,3+floor(tn/2)),v=tn>3?5.2:tn?4.7:4.2,dir=(tn+i)%2?1:-1,a0=heroA()-dir*4.2/v*Math.log(max(1,hypot(hero.x-B.x,hero.z-B.z)/3.2)),g=hazG('tw',()=>{const p=[];for(let k=0;k<7;k++){const y=k*.62+.2;p.push([new TorusGeometry(.42+k*.2,.17,5,16),MX(sin(k*1.7)*.16,y,cos(k*1.7)*.16,PI/2+.12*sin(k),0,0),k%2?'#fff1d8':'#ffb27a',.3])}for(let k=0;k<7;k++){const q=k*2.3,r=.7+k*.17;p.push([ico(.19,0),MX(cos(q)*r,.5+k*.55,sin(q)*r,q,q),['#ff6b3d','#ffb02e','#d9435a'][k%3],.3])}return merge(p)});
  await cast(.5);for(let k=0;k<N;k++){const m=new Mesh(g,charMat());m.material.transparent=true;let a=a0+k/N*TAU,r=3.2,x=0,z=0;addHaz(m,(dt,t)=>{r+=v*dt;a+=dir*4.2/r*dt;x=B.x+sin(a)*r;z=B.z+cos(a)*r;m.position.set(x,B.y,z);m.rotation.y+=dt*11;const s=sm(t*3)*sm((17-r)/1.4);m.scale.set(s,s,s);m.material.opacity=.85;if(rnd()<dt*9)fx.p({x:x+rnd(-1,1),y:B.y+rnd(.2,3),z:z+rnd(-1,1),vx:rnd(-2,2),vz:rnd(-2,2),vy:2,l:.7,s:.35,c:['#ff6b3d','#ffb02e'][floor(rnd(2))],k:3,g:1});return r>17},()=>r<16.4&&hazHit(x,z,1.25,3))}await wait(i<n-1?1.3:2.35)},
 // 女帝：氷のとげ。線が光った所から、じゅんばんにつき出る
 async spike(tn,i,n){const B=G.boss,N=min(8,5+floor(tn/2)),a0=heroA()+(i%2?PI/N:0),line=hazG('ln',()=>new BufferGeometry().copy(new PlaneGeometry(1,1).rotateX(-PI/2).translate(0,0,.5))),ice=hazG('ice',()=>{const p=[],R=seedR(5);for(let k=0;k<9;k++){const r=3.4+k*1.45,h=1.7+R()*1.1;for(const s of[-1,0,1])p.push([new ConeGeometry(s?.34:.52,s?h*.62:h,5),MX(s*.62+(R()-.5)*.2,(s?h*.62:h)/2-.05,r+(R()-.5)*.5,(R()-.5)*.3,0,-s*.3),(x,y,z,c)=>mixC('#4fa4ea','#f6fdff',clamp(y/2,0,1),c),.3])}return merge(p)});
  B.cast=1;B.sqv=-7;SND.play('lamp',4);const L=[];for(let k=0;k<N;k++){const a=a0+k/N*TAU,l=new Mesh(line,glowMat('#2f86f0',.5,0));l.position.set(B.x,B.y+.09,B.z);l.rotation.y=a;l.renderOrder=3;const go=tn>3?.72:tn?.84:.95;
   addHaz(l,(dt,t)=>{const f=clamp(t/.3,0,1);l.scale.set(2.7,1,15.8*f);l.material.opacity=(.35+.3*sin(t*22))*sm(f*2);return t>go});
   const m=new Mesh(ice,charMat());m.position.set(B.x,B.y,B.z);m.rotation.y=a;m.scale.set(1.3,.001,1);m.visible=false;let on=0;addHaz(m,(dt,t)=>{t-=go;if(t<0)return false;if(!m.visible){m.visible=true;if(!k){SND.play('slam');B.sqv=9;cam.shake=.5}for(let j=0;j<5;j++){const r=rnd(3.5,15);fx.p({x:B.x+sin(a)*r,y:B.y+.6,z:B.z+cos(a)*r,vx:rnd(-3,3),vz:rnd(-3,3),vy:rnd(3,7),g:14,l:.6,s:.4,c:'#eaf8ff',k:1})}}const e=t<.12?t/.12:t<.55?1:1-(t-.55)/.25;on=t<.6;m.scale.y=max(.001,e);return t>.8},()=>{if(!on)return false;const x=hero.x-B.x,z=hero.z-B.z,u=x*sin(a)+z*cos(a),s=x*cos(a)-z*sin(a);return u>2.5&&abs(s)<1.32&&hero.y<ARENA.h+1.7})}await wait(i<n-1?1.45:1.95)},
 // 大鬼：まわる炎の棒。1回の攻撃の間、回りつづける（つづけて出すかわりに、長く・速くなる）
 async bar(tn,i,n){if(i)return;const B=G.boss,N=3,w=(tn%2?-1:1)*(.95+min(tn,5)*.06),T=2.2+n*.75,a0=heroA()+PI/N,g=hazG('bar',()=>{const p=[];for(let k=0;k<11;k++){const r=3.6+k*1.22;p.push([jigG(ico(.5,1),.4,k+1),MX((k%2-.5)*.18,.5,r,k,k),k%2?'#ff8a2c':'#ffd23f',.9],[new ConeGeometry(.3,.7,5),MX((k%2-.5)*.3,.95,r+.3),k%2?'#ffe98a':'#ff5a1c',.9])}return merge(p)});
  await cast(.45);SND.play('fire');for(let k=0;k<N;k++){const m=new Mesh(g,charMat());m.position.set(B.x,B.y,B.z);let a=a0+k/N*TAU,on=0;addHaz(m,(dt,t)=>{const s=sm(t/.7)*sm((T-t)/.35);on=t>.75&&t<T-.2;a+=w*sm((t-.35)/.7)*dt;m.rotation.y=a;m.scale.set(s*(1+sin(t*30)*.06),max(.01,s*(1+sin(t*26+k)*.12)),max(.01,s));if(rnd()<dt*26){const r=rnd(3.6,15.6)*s;fx.p({x:B.x+sin(a)*r,y:B.y+.7,z:B.z+cos(a)*r,vy:2.4,l:.5,s:.5,c:['#ff8a3d','#ffd23f'][floor(rnd(2))],k:0,add:1,g:-1})}return t>T},()=>{if(!on)return false;const x=hero.x-B.x,z=hero.z-B.z;return x*sin(a)+z*cos(a)>2.8&&abs(x*cos(a)-z*sin(a))<.55&&hero.y<ARENA.h+.65})}await wait(T+.15)},
 // 魔女：流れ星。きみのいる所へ、つぎつぎ落ちる。1つおきに、走っていく先をねらう
 async meteor(tn,i,n){const B=G.boss,N=tn>3?5:4,ring=hazG('mr',()=>new BufferGeometry().copy(new RingGeometry(.82,1,34).rotateX(-PI/2))),disc=hazG('md',()=>new BufferGeometry().copy(new CircleGeometry(1,30).rotateX(-PI/2))),star=hazG('ms',()=>merge([[starG(66,24),MX(),'#ffd23f',.8],[starG(40,30),MX(0,0,0,0,0,.6),'#fff6c8',.9]]));if(!i)await cast(.45);B.cast=1;
  for(let k=0;k<N;k++){const ld=k%2?.6:.1;let x=hero.x+hero.vx*ld,z=hero.z+hero.vz*ld;{const d=hypot(x-B.x,z-B.z),R=ARENA.r-1.6;if(d>R){x=B.x+(x-B.x)/d*R;z=B.z+(z-B.z)/d*R}}const R=2.2,m=new Group(),r=new Mesh(ring,glowMat('#ff9a1f',.9,0)),c=new Mesh(disc,glowMat('#ff3f96',.4,0)),s=new Mesh(star,charMat());r.scale.setScalar(R);m.add(r,c,s);m.position.set(x,B.y+.1,z);let on=0,bm=0;SND.play('lamp',k);
   addHaz(m,(dt,t)=>{const f=t/1.2;on=0;if(f<1){c.scale.setScalar(max(.01,R*f));s.position.set((1-f)*7,(1-f)*17+.5,-(1-f)*7);s.rotation.set(t*6,t*8,0);if(rnd()<dt*50)fx.p({x:x+s.position.x,y:B.y+s.position.y,z:z+s.position.z,l:.4,s:.7,c:['#fff3b0','#c79cff'][floor(rnd(2))],k:2,add:1});return false}if(!bm){bm=1;s.visible=false;SND.play('hit',.45);cam.shake=max(cam.shake,.25);fx.burst(x,B.y+.4,z,{n:18,c:['#ffd23f','#ff9ec4','#c79cff'],sp:8,k:2,s:.7,add:1,l:.5});fx.ring(x,B.y+.2,z,{r0:.4,r1:3.2,d:.35,c:'#ffd23f'})}on=t<1.3;r.material.opacity=c.material.opacity=max(0,.6-(t-1.2)*3);return t>1.4},()=>on&&hazHit(x,z,R,1.5));await wait(tn>3?.42:.55)}await wait(i<n-1?.25:1.35)}};

// 夜のボス（島ごとにちがう。25-foes.js）：盾の数＝のこりの問題＋島でまちがえた問題（むらさき）
// 攻撃（88-moves.js）をかわす（アクション）→ スキができる → 問題（思い出す）→ 盾がわれる、のくり返し
const brings=[];
function makeBoss(){const F=foe(),L={...G.api.bossLook(),...(F.gear?{shape:F.shape,color:F.color,gear:F.gear}:{})},g=new Group(),y=ARENA.h,D=makeDop(L,G.q),{m,mt}=D;g.add(D.g);mt.u.uOpen.value=.1;
 const hz=new Mesh(merge(Array.from({length:12},(_,i)=>{const a=i/12*TAU,r=.7+.16*((i*7)%3);return[ico(.24+.09*((i*5)%3),1),MX(cos(a)*r,.12+((i*4)%5)*.12,sin(a)*r),i%2?'#4a3a63':'#2a2142']})),new MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.55,depthWrite:false}));hz.renderOrder=4;g.add(hz);
 g.position.set(ARENA.x,y,ARENA.z);g.scale.setScalar(5);scene.add(g);const st=new Mesh(merge(Array.from({length:5},(_,i)=>{const a=i/5*TAU;return[ico(.09,0),MX(cos(a)*.62,2.12,sin(a)*.62),'#ffd23f',1]})),charMat());st.visible=false;g.add(st);
 G.boss={g,m,mt,u:mt.u,lim:D.lim,hz,st,x:ARENA.x,y,z:ARENA.z,k:5,kT:5,yaw:0,h:0,sq:1,sqv:0,awake:false,dizzy:false,plates:[],pow:1,L,hit:0,lean:0}}
function bossPlates(n,m){const B=G.boss,a=merge([[cyl(.95,.95,.16,6),MX(0,0,0,PI/2),'#3f63b8',.12],[tor(.86,.09,5,6),MX(),'#ffd23f',.3]]),b=merge([[cyl(.95,.95,.16,6),MX(0,0,0,PI/2),'#8b4bd6',.2],[tor(.86,.09,5,6),MX(),'#ffffff',.3]]);for(let i=0;i<n+m;i++){const p=new Mesh(i<n?a:b,charMat());p.scale.setScalar(.01);scene.add(p);B.plates.push({m:p,a:i/(n+m)*TAU,s:0})}}
function bossUp(dt){const B=G.boss,t=U.uT.value;if(!B)return;B.k=damp(B.k,B.kT*B.pow,3,dt);B.sqv+=(1-B.sq)*150*dt;B.sqv*=exp(-9*dt);B.sq=clamp(B.sq+B.sqv*dt,.5,1.5);B.hit=damp(B.hit,0,6,dt);B.lean=damp(B.lean,B.dizzy?.34:0,6,dt);
 hazUp(dt);if(B.awake&&!B.small){const d=angD(B.yaw,atan2(hero.x-B.x,hero.z-B.z));B.yaw+=d*(1-exp(-(B.dizzy?.5:3)*dt))}const br=1+sin(t*(B.awake?2.4:1.1))*(B.awake?.02:.04),q=B.sq*br;B.g.scale.set(B.k/sqrt(q),B.k*q,B.k/sqrt(q));B.g.position.set(B.x,B.y+B.h,B.z);B.g.rotation.set(B.lean,B.yaw,B.dizzy?sin(t*3)*.07:0);{const u=B.u;u.uMood.value=B.small?3:B.dizzy?2:1;u.uOpen.value=damp(u.uOpen.value,B.awake?1:.1,7,dt);const up=B.h>.3||B.small||B.cast,s=sin(t*(B.awake?2.4:1.1));limbs(B,up?[2.2+s*.2,.3,2.2-s*.2,.3]:B.dizzy?[1.1+s*.3,0,1.1-s*.3,0]:[.3+s*.08,B.awake?.5:0,.3+s*.08,B.awake?.5:0],[0,B.h>.3?.05:0,0,B.h>.3?.05:0],1-exp(-10*dt))}B.st.visible=B.dizzy;B.st.rotation.y=t*4;B.mt.u.uFlash.value=clamp(B.hit,0,1);
 B.hz.rotation.y+=dt*.8;B.hz.visible=!B.small;if(!B.awake&&rnd()<dt*.8)fx.p({x:B.x+2,y:B.y+7,z:B.z+2,vx:1,vy:1.6,g:-.2,l:2.4,s:.9,c:'#cfe0ff',k:4});if(B.awake&&!B.small&&rnd()<dt*14)fx.p({x:B.x+rnd(-3,3),y:B.y+B.h+rnd(.2,3),z:B.z+rnd(-3,3),vy:1.6,l:1.1,s:1.3,c:HAZE[floor(rnd(3))],k:1,gr:.7,g:-1});
 const n=B.plates.length;B.plates.forEach((p,i)=>{p.a+=angD(p.a,t*.7+i/n*TAU)*(1-exp(-4*dt));p.s=damp(p.s,1,5,dt);const r=B.k*.95+1.1;p.m.position.set(B.x+sin(p.a)*r,B.y+B.h+2.7+sin(t*2+i*1.7)*.35,B.z+cos(p.a)*r);p.m.rotation.y=p.a;p.m.scale.setScalar(p.s*(n>8?.75:.95))});
 for(let i=brings.length-1;i>=0;i--){const r=brings[i];r.r+=r.v*dt;const f=r.r/ARENA.r;r.m.scale.set(r.r,1,r.r);r.m.material.uniforms.uA.value=sm((1.14-f)*5);if(f>1.14){scene.remove(r.m);brings.splice(i,1);continue}const d=hypot(hero.x-B.x,hero.z-B.z);if(abs(d-r.r)<.6&&hero.y<ARENA.h+.75&&hero.inv<=0&&!hero.lock)hurt(B)}
 if(G.st==='boss'){const h=hero,d=hypot(h.x-B.x,h.z-B.z)||1,R=B.k*.66+.5;cam.fix={yaw:atan2(h.x-B.x,h.z-B.z),pitch:.31,dist:15.5,up:1.5};if(d<R&&h.y<B.y+B.k*1.2){h.x=B.x+(h.x-B.x)/d*R;h.z=B.z+(h.z-B.z)/d*R}
  if(G.onHit){G.hitT-=dt;if(d<R+.7||(h.dash>0&&d<R+1.8)||G.hitT<=0){const f=G.onHit;G.onHit=null;f(h.dash>0||!h.ground)}}}
 else if(G.st==='play'&&G.night&&hero.ground&&hero.y>ARENA.h-.8&&hypot(hero.x-B.x,hero.z-B.z)<ARENA.r-.6)bossRun()}
function hurt(B){const h=hero,d=hypot(h.x-B.x,h.z-B.z)||1;h.inv=1.5;h.stun=.55;mood(h,2,1);h.vx=(h.x-B.x)/d*9;h.vz=(h.z-B.z)/d*9;h.vy=7;h.ground=false;h.glide=false;h.dash=0;h.sqv=-8;SND.play('bad');cam.shake=.45;const n=min(8,G.coin);G.coin-=n;for(let i=0;i<n;i++)fx.p({x:h.x,y:h.y+1,z:h.z,vx:rnd(-6,6),vy:rnd(5,9),vz:rnd(-6,6),g:20,l:.9,s:.55,c:'#ffd23f',k:1});floatT(n?'コイン −'+n:'いてっ',h.x,h.y+2,h.z,'ng');hud()}
let ringG;function shock(v){const B=G.boss;ringG=ringG||new CylinderGeometry(1,1,1.05,64,1,true);const m=new Mesh(ringG,new ShaderMaterial({transparent:true,depthWrite:false,side:DoubleSide,blending:AdditiveBlending,uniforms:{uA:{value:1},uT:U.uT},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vU;uniform float uA,uT;void main(){float a=pow(1.-vU.y,.8);a*=.75+.25*sin(vU.x*120.+uT*22.);gl_FragColor=vec4(mix(vec3(1.,.25,.5),vec3(1.,.85,.4),vU.y*vU.y)*a*uA*1.5,1.);}'}));m.position.set(B.x,B.y+.52,B.z);m.scale.set(3,1,3);m.renderOrder=5;scene.add(m);brings.push({m,r:3,v})}
async function slam(v){const B=G.boss;B.sqv=-7;await wait(.26);B.sqv=9;await tween(.42,t=>{B.h=sin(t*PI/2)*4.6});await tween(.13,t=>{B.h=4.6*(1-t*t)});B.h=0;B.sqv=-12;SND.play('slam');rumble(1,.8,260);cam.shake=.8;shock(v);fx.burst(B.x,B.y+.2,B.z,{n:26,c:['#e9d9b0','#c9a973','#fff3d6'],sp:11,flat:1,r:2.5,g:2,k:1,s:.8,l:.6})}
async function bossRun(){const B=G.boss,h=hero,n=G.pals.length;G.st='cut';h.lock=true;h.vx=h.vz=0;SND.song('boss');world.lift.value=0;G.pals.forEach((p,i)=>{const a=PI/2+(i-(n-1)/2)*.21;p.mode='stage';p.tx=B.x+cos(a)*(ARENA.r-1.9);p.tz=B.z+sin(a)*(ARENA.r-1.9);p.ty=B.y;p.tf=atan2(B.x-p.tx,B.z-p.tz)});h.yaw=atan2(B.x-h.x,B.z-h.z);
 camTo(V3(B.x-6,B.y+1.4,B.z+12.5),V3(B.x,B.y+4.7,B.z),3.4);cam.gk=2.4;await wait(.7);B.sqv=7;SND.play('roar');cam.shake=.7;const nm=screenEl(`<div class="abn"><small>${foe().t}</small><b>${foe().n}</b></div>`,'bname');
 const Q=[...G.cards.slice(-G.bossN).filter(c=>!G.pips[G.cards.indexOf(c)]).map(card=>({card})),...G.late,...G.miss.map(m=>({card:m.card,e:m.e,rv:1}))];bossPlates(Q.length-G.miss.length,G.miss.length);await wait(2);nm.remove();bossBar(Q.length,Q.length);G.bounds=(o,set,x,z)=>{const a=x-B.x,b=z-B.z,d=hypot(a,b),R=ARENA.r-1.3;if(d>R)set(B.x+a/d*R,B.z+b/d*R)};const tot=Q.length;let turn=0;h.lock=false;G.st='boss';camFree(3);
 if(G.miss.length)toast('むらさきの盾＝さっき間違えた問題。取り返せ！',2.4);
 while(Q.length){const k=min(1+floor(turn/2),3);for(let i=0;i<k;i++){if(!turn&&!i)hint(foe().how,3.2);await MOVES[foe().atk](turn,i,k);B.cast=0}
  B.dizzy=true;SND.play('notice');toast('スキあり！ ぶつかれ！',1.3,'gd');const sen=await new Promise(r=>{G.onHit=r;G.hitT=5});await bossDuel(Q,sen);bossBar(Q.length,tot);turn++}
 await bossEnd()}
function bossBar(n,t){const e=$a('.abhp');e.hidden=!t;e.querySelector('b').textContent=foe().n;e.querySelector('div').innerHTML=Array.from({length:t},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}
async function bossDuel(Q,sen){const B=G.boss,h=hero,it=Q.shift();G.st='battle';h.lock=h.script=true;h.dash=0;h.glide=false;SND.play('enc');SND.focus(true);const d=hypot(B.x-h.x,B.z-h.z)||1,ux=(B.x-h.x)/d,uz=(B.z-h.z)/d,e={x:B.x,y:B.y,z:B.z,k:1};cam.fix=null;duelCam(e,ux,uz,1.95,1.75);
 const x0=h.x,z0=h.z,y0=h.y,hx=B.x-ux*6.8,hz=B.z-uz*6.8;h.yaw=atan2(ux,uz);await tween(.36,t=>{const k=sm(t);h.x=lerp(x0,hx,k);h.z=lerp(z0,hz,k);h.y=lerp(y0,B.y,k)+sin(k*PI)*1.2;h.ground=k>=1});h.vx=h.vy=h.vz=0;h.ground=true;h.y=B.y;
 const q=G.api.q(it.card);await wait(.1);const r=await ask(q,{badge:it.rv?'リベンジ ×2':'盾をわれ！',rv:!!(it.rv||it.t)}),g=G.api.grade(it.card,q,r,{rv:it.rv});e.duel={ux,uz,hx,hz};const ix=G.cards.indexOf(it.card);
 const brk=async(ok)=>{const p=B.plates[it.rv?B.plates.length-1:0];B.plates.splice(B.plates.indexOf(p),1);for(let i=0;i<20;i++)fx.p({x:p.m.position.x,y:p.m.position.y,z:p.m.position.z,vx:rnd(-9,9),vy:rnd(1,10),vz:rnd(-9,9),g:16,l:.9,s:.6,c:it.rv?'#b06bff':'#6b8ff0',k:1});fx.ring(p.m.position.x,p.m.position.y,p.m.position.z,{r0:.4,r1:4,d:.4,c:'#fff',rx:PI/2});scene.remove(p.m);B.hit=1;B.sqv=-10;B.kT=max(3,B.kT-.24)};
 if(r.ok){askHide();G.combo=g.combo;G.pals.forEach((p,i)=>{p.jv=7;const a={x:p.x,y:p.y+1.4,z:p.z};wait(i*.045).then(()=>{tween(.3,t=>{for(let j=0;j<2;j++)fx.p({x:lerp(a.x,B.x,t),y:lerp(a.y,B.y+3.4,t)+sin(t*PI)*2.4,z:lerp(a.z,B.z,t),l:.3,s:.6,c:['#ffd23f','#ff9ec4','#9be7ff','#b4ea6c'][i%4],add:1})}).then(()=>{SND.play('rim');fx.burst(B.x,B.y+3.4,B.z,{n:5,c:GOLD,sp:7,k:2,s:.6,add:1,l:.4})})})});
  await strike(e,max(3,g.combo),2.6);SND.focus(false);SND.play('good',g.combo);await brk();if(g.fever&&!G.fever){G.fever=true;SND.play('fever');toast('🔥 FEVER！',1.5,'fv')}SND.heat(g.combo);floatT('+'+g.xp+' XP',B.x,B.y+7.4,B.z,'xp');coinBurst(B.x-ux*3,B.y+3,B.z-uz*3,(it.rv?16:8)*(sen?2:1));G.pips[ix]=it.rv||it.t?'gp':'ok';hud();keep();pop($a('.acombo'));
  if(it.e)rescue(it.e)}
 else{await wait(.5);askHide();G.combo=0;G.fever=false;SND.heat(0);hud();SND.play('bad');B.sqv=8;cam.shake=.5;SND.play('roar');it.t=(it.t||0)+1;const last=it.t>=2;await tween(.5,t=>{h.x=lerp(hx,hx-ux*3,t);h.z=lerp(hz,hz-uz*3,t);h.y=B.y+sin(t*PI)*2.2;h.tum=-t*TAU});h.tum=0;h.y=B.y;await explain(q,g,last?'なかまが助けてくれる！ この問題は、明日またいっしょに思い出そう':'この盾はあとでもう一度。次はわれる！');SND.focus(false);if(last){palsJump(8);SND.play('hit',.8);await brk();G.pips[ix]='xx';keep();if(it.e)rescue(it.e)}else Q.push(it);hud()}
 const bx=h.x,bz=h.z,by=h.y,tx=B.x-ux*11.5,tz=B.z-uz*11.5;camFree(4);await tween(.5,t=>{h.x=lerp(bx,tx,t);h.z=lerp(bz,tz,t);h.y=lerp(by,B.y,t)+sin(t*PI)*3;h.tum=-t*TAU});h.tum=0;h.pose='';h.y=B.y;h.ground=true;h.jumps=0;h.vx=h.vy=h.vz=0;h.sqv=-4;G.foc=0;h.lock=h.script=false;h.inv=.4;B.dizzy=false;G.st='boss'}
// ボスにつれていかれた子を取り返す → その子のいた場所にも色がもどる
function rescue(e){const B=G.boss;e.gone=false;e.free=true;e.g.visible=true;e.haze&&(e.haze.visible=false);e.mt.u.uGray.value=0;mood(e,3,3);e.x=B.x;e.y=B.y+4;e.z=B.z;palAdd(e);const i=G.pals.length-1,a=PI/2+(i%2?1:-1)*ceilH(i)*.21;e.mode='stage';e.tx=B.x+cos(a)*(ARENA.r-1.9);e.tz=B.z+sin(a)*(ARENA.r-1.9);e.ty=B.y;e.tf=atan2(B.x-e.tx,B.z-e.tz);e.jv=9;wave(e.home[0],e.home[1],23,'#d9b3ff');SND.play('wave',2);SND.play('pal');G.api.pal(e.card);toast(`<b>${esc(e.L.name)}</b> を取り返した！`,1.6,'gd')}
const ceilH=i=>Math.ceil(i/2);
function firework(){const x=ARENA.x+rnd(-46,46),y=rnd(30,50),z=ARENA.z+rnd(-58,-24),c=['#ff6b8a','#ffd23f','#7ec8ff','#9bff9b','#ffb0ff','#ffffff'],a=c[floor(rnd(6))],b=c[floor(rnd(6))];SND.play('fire');tween(.75,t=>fx.p({x,y:lerp(8,y,1-(1-t)*(1-t)),z,l:.35,s:.8,c:'#ffe9b0',add:1})).then(()=>{for(let i=0;i<64;i++){const u=rnd(TAU),w=Math.acos(rnd(-1,1)),s=i%2?17:11;fx.p({x,y,z,vx:sin(w)*cos(u)*s,vy:cos(w)*s,vz:sin(w)*sin(u)*s,g:5,dr:1.5,l:rnd(1.1,1.8),s:1.7,c:i%2?a:b,k:i%3?0:2,add:1})}})}
async function bossEnd(){const B=G.boss,h=hero;G.st='cut';h.lock=true;cam.fix=null;h.vx=h.vz=0;bossBar(0,0);SND.song(null);G.ts=.25;G.tsT=.9;B.hit=1.6;cam.shake=1;flash(.5);SND.play('hit',1.4);camTo(V3(B.x+5,B.y+3.4,B.z+15),V3(B.x,B.y+3.6,B.z),4);cam.gk=3;await wait(.5);SND.play('slam');
 await tween(1.1,t=>{B.kT=lerp(4,1.15,sm(t));B.k=B.kT;B.pow=1;B.yaw+=.5;B.h=sin(t*PI)*5;for(let i=0;i<3;i++)fx.p({x:B.x+rnd(-2,2),y:B.y+B.h+rnd(0,4),z:B.z+rnd(-2,2),vx:rnd(-7,7),vy:rnd(0,8),vz:rnd(-7,7),l:.9,s:1.1,c:HAZE[floor(rnd(3))],k:1,g:-2,gr:.8})});B.small=true;B.h=0;B.kT=1.15;B.yaw=0;B.sqv=-9;SND.play('pop');
 G.progT=1;wave(B.x,B.z,170,'#ffd23f',58);SND.play('wave',8);SND.play('fan');G.pals.forEach(p=>{p.mt.u.uGray.value=0});palsJump(9);G.pals.forEach(p=>mood(p,3));mood(h,3);toast('「……ぜんぶ、おもいだした！」',2.6);await wait(1.8);SND.song('bon');G.dance=true;G.party=0;h.lock=true;h.script=true;
 camTo(V3(B.x,B.y+7.5,B.z+17),V3(B.x,B.y+5.5,B.z-6),1.6,0,.1);cam.gk=1.4;await wait(4.4);showResult()}
function danceUp(dt){const B=G.boss,h=hero,t=U.uT.value,A=[{hero:1},...G.pals],n=A.length;A.forEach((p,i)=>{const a=t*.42+i/n*TAU,R=max(4.6,n*.52),x=B.x+sin(a)*R,z=B.z+cos(a)*R,b=abs(sin(t*3.66)),y=B.y+b*.55;if(p.hero){h.x=damp(h.x,x,5,dt);h.z=damp(h.z,z,5,dt);h.y=damp(h.y,y,12,dt);h.ground=true;h.yaw=a+PI/2+sin(t*3.66)*.5;h.pose='go'}else{p.mode='stage';p.tx=x;p.tz=z;p.ty=y;p.tf=null;p.yaw=a+PI/2+sin(t*3.66)*.5}});B.h=abs(sin(t*3.66))*.7;B.yaw=t*1.2;G.party-=dt;if(G.party<=0){G.party=rnd(.55,1.1);firework()}}

// 起動・メインループ・結果
let renderer,raf=0;
function setQ(q){G.q=q;renderer.setPixelRatio(min(devicePixelRatio||1,[1,1.5,2][q]));world.sun.castShadow=q>0;resize()}
function resize(){if(!renderer||!root)return;const w=root.clientWidth||innerWidth,h=root.clientHeight||innerHeight;renderer.setSize(w,h,false);if(camera){camera.aspect=w/h;camera.updateProjectionMatrix();fx.resize(h*renderer.getPixelRatio(),50)}U.uPx.value=2*Math.tan(25*PI/180)/h*1.15;root.classList.toggle('por',h>w);fitQ()}
// 途中で失敗したときは、作りかけを片づけてから知らせる（片づけないと、次におしたとき何も起きなくなる）
function open(api){if(G)return;try{open0(api)}catch(e){off();try{renderer&&renderer.dispose()}catch(x){}renderer=scene=world=hero=camera=null;waits.length=0;if(root){root.innerHTML='';root.className='isle';root.hidden=true}G=null;throw e}}
function off(){cancelAnimationFrame(raf);removeEventListener('resize',resize);document.removeEventListener('visibilitychange',onHide);if(document.fonts&&document.fonts.removeEventListener)document.fonts.removeEventListener('loadingdone',fitQ);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true)}
function open0(api){const cards=api.cards,N=cards.length,mob=matchMedia('(pointer:coarse)').matches,q=api.q0??((navigator.hardwareConcurrency||4)<=4&&!mob?0:mob?1:2);
 G={api,cards,bossN:max(1,Math.round(N*.4)),q,st:'title',coin:api.coin||0,walk:api.walk||0,nw:0,late:[],combo:0,fever:false,xp:0,star:{...(api.save.star||{})},pips:cards.map((c,i)=>api.st&&api.st[i]||''),foes:[],pals:[],miss:[],done:0,day:0,dayT:0,progT:0,ts:1,tsT:0,t:0,night:false,paused:false,asking:null,seed:api.seed,last:0,ft:0,fn:0,rm:matchMedia('(prefers-reduced-motion: reduce)').matches,manual:!!api.manual};
 G.quit=()=>close(false);uiInit();SND.set(api.snd);renderer=null;const cv=$a('.islec');renderer=new WebGLRenderer({canvas:cv,antialias:(devicePixelRatio||1)<2,powerPreference:'high-performance'});if(renderer.getContext().isContextLost())throw new Error('WebGL context lost');
 // 描画が止まったら3秒だけ待ち、もどらなければ記録を残して閉じる
 const g0=G;cv.addEventListener('webglcontextlost',()=>{const g=G;if(!g||g!==g0||g.lost)return;g.lost=setTimeout(()=>{if(G!==g||!g.lost)return;const f=g.api.lost;close(false);f&&f()},3000)});cv.addEventListener('webglcontextrestored',()=>{if(G===g0&&G.lost){clearTimeout(G.lost);G.lost=0;maskT.needsUpdate=litT.needsUpdate=true}});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=PCFShadowMap;scene=new Scene();DP=api.dp;foeCol();maskClear();U.uProg.value=0;U.uT.value=0;waits.length=waves.length=brings.length=haz.length=hist.length=0;maskG={};hzG={};hazeG=beamM=null;
 setStage(api.stage||{i:0,m:0,k:0});makeWorld(q);makeHero(api.petLook(),q,api.save.wear||'');makeCam();makeFx();foesInit();makeBoss();setQ(q);api.paint(maskPaint,SPOTS);
 addEventListener('resize',resize);document.addEventListener('visibilitychange',onHide);if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',fitQ);hud();setDay(0);titleScr();heroStand();G.peek=4.6;G.pk=1;if(!G.manual)raf=requestAnimationFrame(loop)}
const onHide=()=>{if(document.hidden&&G&&G.st!=='title')togglePause(true)};
// 遊びの名前。変えるときは、ここと template.html の isleGo（ホームのボタン）を直す
const NAME='オモイダス島';
// タイトル画面での立ち姿と、きせかえ（クリアするたびに小物がふえる）
function heroStand(){const h=hero;h.y=H(h.x,h.z);h.ground=true;h.yaw=.6;h.lock=true;heroPose(.016);h.scarf.reset(h.x,h.y+.9,h.z);h.sc2.reset(h.x,h.y+.9,h.z)}
function wearSet(id){const h=hero,w=G.api.wear;w.set(id);scene.remove(h.g,h.sh,h.scarf.m,h.sc2.m);makeHero(G.api.petLook(),G.q,id);heroStand();mood(hero,3);G.peek=3;SND.play('pop');root.querySelectorAll('.awr button').forEach(b=>b.classList.toggle('on',b.dataset.wear===id))}
function wearNext(){const L=G.api.wear.list();if(L.length<2)return;const i=L.findIndex(w=>w[0]===(G.api.save.wear||''));wearSet(L[(i+1)%L.length][0])}
function titleScr(){const W=G.api.wear.list(),cur=G.api.save.wear||'',wr=W.length>1?`<div class="awr" role="group" aria-label="きせかえ">${W.map(w=>`<button data-wear="${w[0]}" class="${w[0]===cur?'on':''}" aria-label="${w[1]}">${G.api.wear.pic(w[0])}</button>`).join('')}</div>`:'';const b=!!G.api.save.n,on=G.pips.some(x=>x),s=screenEl(`<div class="attl"><p>ドパシン ${G.api.course}</p><h1 aria-label="${NAME}">${[...NAME].map((c,i)=>`<i style="--i:${i}" aria-hidden="true">${c}</i>`).join('')}</h1><h2>色をとりもどせ！</h2>${G.api.stage?`<div class="astg"><b>${G.api.stage.name}</b><span aria-hidden="true">${[0,1,2,3,4,5].map(i=>`<i class="${i<G.api.stage.dots?'ok':i===G.api.stage.dots?'on':''}"></i>`).join('')}</span></div>`:''}<button class="go" data-ok>${on?'続きから':b?'きょうの冒険へ':'はじめる'}<em class="bk">A</em></button>${wr}<p class="asub">まちがえた問題と苦手な問題、${G.cards.length}問で朝から夜へ。1日1回の冒険</p></div><button class="ax" aria-label="閉じる">✕</button>`,'title');
 s.querySelector('.ax').onclick=()=>close(false);s.querySelectorAll('.awr button').forEach(b=>{b.onclick=()=>wearSet(b.dataset.wear)});s.querySelector('[data-ok]').onclick=()=>{SND.init();s.remove();SND.play('fever');startRun()}}
function startRun(){const h=hero;G.st='play';h.y=H(h.x,h.z)+17;h.vy=-2;h.ground=false;h.jumps=1;h.yaw=PI;h.lock=false;h.glide=true;h.intro=1.3;cam.yaw=STG.i?atan2(PATH[0][0]-PATH[1][0],PATH[0][1]-PATH[1][1]):0;h.yaw=cam.yaw+PI;cam.pitch=.3;cam.x=h.x;cam.y=h.y;cam.z=h.z;cam.to=0;cam.k=2.6;h.scarf.reset(h.x,h.y,h.z);h.sc2.reset(h.x,h.y,h.z);SND.song('day');
 const K={touch:'<b>左</b>をドラッグで走る　<b>右のボタン</b>でジャンプ（長押しで滑空）',key:'<b>WASD</b>で走る　<b>スペース</b>でジャンプ（長押しで滑空）　<b>Shift</b>でダッシュ',pad:'<b>スティック</b>で走る　<b>B</b>でジャンプ（長押しで滑空）　<b>Y</b>でダッシュ'};const f=!G.api.save.n;if(f)toast(`${foe().t}${foe().n}が、島の色を忘れさせた……`,2.6);else if(G.api.stage&&G.api.stage.tip&&!G.done)toast(`<b>${foe().t}${foe().n}</b>の島だ！<br>${G.api.stage.tip}`,4);wait(f?2.7:G.api.stage&&G.api.stage.tip&&!G.done?3.6:1.1).then(()=>G&&G.st==='play'&&hint(K[inp.kind],6));G.pals.forEach(p=>{p.mode='follow'});if(G.done)wait(2.2).then(()=>G&&G.st==='play'&&dayStep())}
function tick(rdt){readInput();if(calib||G.paused){inp.jp=inp.dp=false;return}if(G.st==='title'&&inp.dp){inp.tdp=true;inp.dp=false}G.t+=rdt;if(G.tsT>0){G.tsT-=rdt;if(G.tsT<=0)G.ts=1}const dt=rdt*G.ts,h=hero;U.uT.value+=dt;waitsUp(dt);if(!G)return;
 if(G.sub)G.sub(dt);if(G.dig&&G.onDig&&!h.lock&&(inp.jp||inp.dp)){const f=G.onDig;G.onDig=null;inp.jp=inp.dp=false;f()}
 for(const p of world.plat)if(p.mv){const x=p.mv.x0+sin(U.uT.value*p.mv.w)*p.mv.ax;p.dx=x-p.x;p.x=x;p.m.position.x=x}for(const p of world.pads){p.t+=dt;p.m.scale.y=1+sin(p.t*24)*.35*exp(-p.t*6)}
 if(h.intro>0){h.intro-=dt;inp.jump=true}
 if(G.dance)danceUp(dt);const n=dt>.021?2:1;for(let i=0;i<n;i++){heroUp(dt/n);inp.jp=inp.dp=false}foesUp(dt);bossUp(dt);palsUp(dt);coinsUp(dt);shrineUp();wavesUp(dt);fx.up(dt);
 if(G.fever&&rnd()<dt*40)fx.p({x:h.x+rnd(-.5,.5),y:h.y+rnd(0,1.4),z:h.z+rnd(-.5,.5),vy:1,l:.5,s:.45,k:2,c:'hsl('+floor(U.uT.value*300%360)+',100%,68%)',add:1});
 ambUp(dt);if(LAY.mark==='sakura'&&maskAt(BIGT.x,BIGT.z)>.5&&rnd()<dt*9)fx.p({x:BIGT.x+rnd(-6,6),y:H(BIGT.x,BIGT.z)+rnd(7,12),z:BIGT.z+rnd(-6,6),vx:rnd(-.5,.8),g:.35,dr:.6,l:4.5,s:.26,k:3,c:PETAL[floor(rnd(3))]});
 const o=G.pips.filter(s=>s==='ok'||s==='gp').length;if(G.progT<1)G.progT=o/G.cards.length*.8;G.day=damp(G.day,G.dayT,.8,dt);U.uProg.value=damp(U.uProg.value,G.progT,1.1,dt);setDay(G.day);const S=world.sun,D=world.sunD;S.target.position.set(h.x,h.y,h.z);S.position.set(h.x+D.x*70,h.y+D.y*70+6,h.z+D.z*70);world.skyM.position.copy(camera.position);world.cloud.rotation.y+=dt*.004;
 if(G.st==='title'){if(inp.tdp){inp.tdp=false;wearNext()}const a=G.t*.07+.5,k=sm((G.pk=damp(G.pk||0,(G.peek=(G.peek||0)-rdt)>0?1:0,5,rdt))),por=root.clientHeight>root.clientWidth,f=h.yaw+(por?0:.42);camera.position.set(sin(a)*86,34,cos(a)*86-6).lerp(_cp.set(h.x+sin(f)*(por?7:5.4),h.y+1.9,h.z+cos(f)*(por?7:5.4)),k);camera.fov=lerp(por?66:46,por?52:42,k);camera.aspect=root.clientWidth/root.clientHeight;camera.lookAt(lerp(0,h.x-(por?0:cos(f)*1.5),k),lerp(5,h.y+(por?-.5:1),k),lerp(-10,h.z+(por?0:sin(f)*1.5),k));if(G.pk>.02)heroPose(dt);camera.updateProjectionMatrix();cam.sp.copy(camera.position);cam.sl.set(0,5,-10);cam.goP=null;cam.mix=1;cam.to=1}else{dayTime(rdt);camGo(rdt);camUp(rdt)}
 for(const g of world.gates)if(g.b.visible&&G.night)g.b.visible=false;if(toastT>0){toastT-=rdt;if(toastT<=0)$a('.atoast').className='atoast'}if(hintT>0){hintT-=rdt;if(hintT<=0)$a('.ahint').hidden=true}arrowUp()}
function loop(now){if(!G)return;raf=requestAnimationFrame(loop);const d=G.last?(now-G.last)/1000:.016;G.last=now;if(G.lost)return;tick(min(.05,d));if(!G)return;renderer.render(scene,camera);
 // 重い端末では、自動で画質を下げる
 if(G.st!=='title'&&!G.paused){G.ft+=d;G.fn++;if(G.ft>2.5){const f=G.fn/G.ft;G.ft=G.fn=0;if(f<34&&G.q>0&&!G.asking)setQ(G.q-1);else if(f<30&&G.q===0&&renderer.getPixelRatio()>.7)renderer.setPixelRatio(max(.7,renderer.getPixelRatio()-.15)),resize()}}}
function showResult(){G.st='result';const a=G.api,o=G.pips.filter(s=>s==='ok').length,r=G.pips.filter(s=>s==='gp').length,ng=G.pips.filter(s=>s==='xx').length,N=G.cards.length,S=starN(),s=a.summary(),nx=a.wear.next();
 const e=screenEl(`<div class="apn ares"><p class="arh">${a.stage?a.stage.name:'きょうの冒険'}</p><h2>クリア！</h2><div class="arp">${G.pips.map(p=>`<i class="${p}"></i>`).join('')}</div><div class="arg"><div><b>${o}<small>/${N}</small></b><span>1回で思い出した</span></div><div><b>${r}<small>/${r+ng}</small></b><span>リベンジ成功</span></div><div><b>${s.maxc}</b><span>最大コンボ</span></div><div><b>${G.pals.length}</b><span>なかま</span></div><div><b>${G.coin}</b><span>コイン</span></div><div><b>${S}<small>/3</small></b><span>かくし星</span></div></div>${nx?`<p class="awn">${a.wear.pic(nx[0])}<span>新しい小物<b>${nx[1]}</b>をもらった！<br>次の冒険のタイトル画面で着がえられるよ</span></p>`:''}${a.stage?`<p class="anx"><small>次に行ける島</small><b>${a.stage.next}</b></p>`:''}<p class="anote">島の色は、きみの記憶。日がたつと、少しずつ色あせていく。また来たときに、ぬり直そう。</p><button class="go" data-ok>ふりかえりへ<em class="bk">A</em></button></div>`,'arsl');e.querySelector('[data-ok]').onclick=()=>{SND.play('star');close(true)}}
function close(done){if(!G)return;const g=G;if(g.st==='result')done=true;if(!done&&g.st!=='title')keep();clearTimeout(g.lost);off();SND.stop();keys.clear();joy=look=null;tJump=false;if(calib)calib=null;pz=null;waits.length=0;
 scene.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;if(m){(Array.isArray(m)?m:[m]).forEach(x=>{x.map&&x.map.dispose();x.dispose()})}});renderer.dispose();try{renderer.forceContextLoss()}catch(e){}renderer=scene=world=hero=camera=null;root.innerHTML='';root.className='isle';root.hidden=true;G=null;g.api.close(done,{coin:g.coin,star:g.star,xp:g.xp,miss:g.miss.length,one:g.pips.filter(s=>s==='ok').length})}
globalThis.Adv3D={v:'fc82be8702',open,close:()=>close(false),get _(){return{rings:brings,haz,FOES,foe,G,setStage,STG,LAYS,PATH,LIFT,SPAWN,BIGT,BRG,walkable,slope,scene,hero,cam,world,tick,render:()=>renderer.render(scene,camera),info:()=>renderer.info,ask,askHide,choose,inp,H,maskPaint,maskAt,camera,wave,togglePause,setDay,SND,nightFall,lakeRun,fieldRun,FIELD,LAKE,ARENA,SPOTS,startRun}}};

})();
