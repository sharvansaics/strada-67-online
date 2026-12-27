var of=0,hc=1,lf=2;var Bu=1,gh=2,nr=3,lr=0,li=1,Rt=2,br=0,In=1,Un=2,cc=3,uc=4,hf=5,jr=100,cf=101,uf=102,df=103,pf=104,ff=200,mf=201,gf=202,vf=203,Ml=204,Sl=205,_f=206,xf=207,yf=208,Mf=209,Sf=210,bf=211,wf=212,Tf=213,Ef=214,bl=0,wl=1,Tl=2,Nn=3,El=4,Al=5,Cl=6,Rl=7,vh=0,Af=1,Cf=2,wr=0,Rf=1,If=2,Pf=3,_h=4,Lf=5,Df=6,Uf=7,dc="attached",Nf="detached",zu=300,On=301,Fn=302,Pa=303,Il=304,lo=306,Tr=1e3,Sr=1001,io=1002,ii=1003,ku=1004;var wa=1005;var di=1006,Ys=1007;var ar=1008;var Xi=1009,Hu=1010,Vu=1011,La=1012,xh=1013,Kr=1014,Ui=1015,Ga=1016,yh=1017,Mh=1018,Da=1020,Gu=35902,Wu=35899,Xu=1021,ju=1022,yi=1023,Ua=1026,Na=1027,Sh=1028,bh=1029,qu=1030,wh=1031;var Th=1033,Zs=33776,Ks=33777,Js=33778,$s=33779,Pl=35840,Ll=35841,Dl=35842,Ul=35843,Nl=36196,Ol=37492,Fl=37496,Bl=37808,zl=37809,kl=37810,Hl=37811,Vl=37812,Gl=37813,Wl=37814,Xl=37815,jl=37816,ql=37817,Yl=37818,Zl=37819,Kl=37820,Jl=37821,$l=36492,Ql=36494,eh=36495,th=36283,ih=36284,rh=36285,nh=36286;var Oa=2300,Fa=2301,Lo=2302,pc=2400,fc=2401,mc=2402,Of=2500;var Ff=0,Yu=1,ah=2,Bf=3200,zf=3201;var Eh=0,kf=1,Mr="",bt="srgb",ri="srgb-linear",ro="linear",gt="srgb";var on=7680;var gc=519,Hf=512,Vf=513,Gf=514,Zu=515,Wf=516,Xf=517,jf=518,qf=519,sh=35044,Wn=35048;var vc="300 es",Ni=2e3,no=2001;var Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let n=0,a=r.length;n<a;n++)r[n].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_c=1234567,Pn=Math.PI/180,Bn=180/Math.PI;function Mi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Xt[e&255]+Xt[e>>8&255]+Xt[e>>16&255]+Xt[e>>24&255]+"-"+Xt[t&255]+Xt[t>>8&255]+"-"+Xt[t>>16&15|64]+Xt[t>>24&255]+"-"+Xt[i&63|128]+Xt[i>>8&255]+"-"+Xt[i>>16&255]+Xt[i>>24&255]+Xt[r&255]+Xt[r>>8&255]+Xt[r>>16&255]+Xt[r>>24&255]).toLowerCase()}function rt(e,t,i){return Math.max(t,Math.min(i,e))}function Ah(e,t){return(e%t+t)%t}function Yf(e,t,i,r,n){return r+(e-t)*(n-r)/(i-t)}function Zf(e,t,i){return e!==t?(i-e)/(t-e):0}function Aa(e,t,i){return(1-i)*e+i*t}function Kf(e,t,i,r){return Aa(e,t,1-Math.exp(-i*r))}function Jf(e,t=1){return t-Math.abs(Ah(e,t*2)-t)}function $f(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Qf(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function em(e,t){return e+Math.floor(Math.random()*(t-e+1))}function tm(e,t){return e+Math.random()*(t-e)}function im(e){return e*(.5-Math.random())}function rm(e){e!==void 0&&(_c=e);let t=_c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nm(e){return e*Pn}function am(e){return e*Bn}function sm(e){return(e&e-1)===0&&e!==0}function om(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function lm(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function hm(e,t,i,r,n){let a=Math.cos,s=Math.sin,o=a(i/2),l=s(i/2),h=a((t+r)/2),c=s((t+r)/2),u=a((t-r)/2),d=s((t-r)/2),p=a((r-t)/2),v=s((r-t)/2);switch(n){case"XYX":e.set(o*c,l*u,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*v,l*p,o*h);break;case"YXY":e.set(l*p,o*c,l*v,o*h);break;case"ZYZ":e.set(l*v,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Di(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function pt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var cm={DEG2RAD:Pn,RAD2DEG:Bn,generateUUID:Mi,clamp:rt,euclideanModulo:Ah,mapLinear:Yf,inverseLerp:Zf,lerp:Aa,damp:Kf,pingpong:Jf,smoothstep:$f,smootherstep:Qf,randInt:em,randFloat:tm,randFloatSpread:im,seededRandom:rm,degToRad:nm,radToDeg:am,isPowerOfTwo:sm,ceilPowerOfTwo:om,floorPowerOfTwo:lm,setQuaternionFromProperEuler:hm,normalize:pt,denormalize:Di},le=class Ku{constructor(t=0,i=0){Ku.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6],this.y=n[1]*i+n[4]*r+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=rt(this.x,t.x,i.x),this.y=rt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=rt(this.x,t,i),this.y=rt(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(rt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),n=Math.sin(i),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*n+t.x,this.y=a*n+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=n[a+0],d=n[a+1],p=n[a+2],v=n[a+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(c!==v||o!==u||l!==d||h!==p){let g=1-s,m=o*u+l*d+h*p+c*v,f=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){let w=Math.sqrt(T),b=Math.atan2(w,m*f);g=Math.sin(g*b)/w,s=Math.sin(s*b)/w}let y=s*f;if(o=o*g+u*y,l=l*g+d*y,h=h*g+p*y,c=c*g+v*y,g===1-s){let w=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=w,l*=w,h*=w,c*=w}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,n,a){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=n[a],u=n[a+1],d=n[a+2],p=n[a+3];return e[t]=s*p+h*c+o*d-l*u,e[t+1]=o*p+h*u+l*c-s*d,e[t+2]=l*p+h*d+s*u-o*c,e[t+3]=h*p-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(n/2),u=o(i/2),d=o(r/2),p=o(n/2);switch(a){case"XYZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"YXZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"ZXY":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"ZYX":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"YZX":this._x=u*h*c+l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c-u*d*p;break;case"XZY":this._x=u*h*c-l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(n-l)*d,this._z=(a-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(n+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(n-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(a-r)/d,this._x=(n+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+a*s+r*l-n*o,this._y=r*h+a*o+n*s-i*l,this._z=n*h+a*l+i*o-r*s,this._w=a*h-i*s-r*o-n*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,n=this._z,a=this._w,s=a*e._w+i*e._x+r*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*n+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=n*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class Ju{constructor(t=0,i=0,r=0){Ju.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(xc.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(xc.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6]*n,this.y=a[1]*i+a[4]*r+a[7]*n,this.z=a[2]*i+a[5]*r+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=t.elements,s=1/(a[3]*i+a[7]*r+a[11]*n+a[15]);return this.x=(a[0]*i+a[4]*r+a[8]*n+a[12])*s,this.y=(a[1]*i+a[5]*r+a[9]*n+a[13])*s,this.z=(a[2]*i+a[6]*r+a[10]*n+a[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*n-o*r),c=2*(o*i-a*n),u=2*(a*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-a*u,this.z=n+l*u+a*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[4]*r+a[8]*n,this.y=a[1]*i+a[5]*r+a[9]*n,this.z=a[2]*i+a[6]*r+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=rt(this.x,t.x,i.x),this.y=rt(this.y,t.y,i.y),this.z=rt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=rt(this.x,t,i),this.y=rt(this.y,t,i),this.z=rt(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,n=t.y,a=t.z,s=i.x,o=i.y,l=i.z;return this.x=n*l-a*o,this.y=a*s-r*l,this.z=r*o-n*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(rt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,n=this.z-t.z;return i*i+r*r+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let n=Math.sin(i)*t;return this.x=n*Math.sin(r),this.y=Math.cos(i)*t,this.z=n*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=n,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Do=new I,xc=new Yt,at=class $u{constructor(t,i,r,n,a,s,o,l,h){$u.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,h)}set(t,i,r,n,a,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=i,c[4]=a,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],p=r[5],v=r[8],g=n[0],m=n[3],f=n[6],T=n[1],y=n[4],w=n[7],b=n[2],S=n[5],M=n[8];return a[0]=s*g+o*T+l*b,a[3]=s*m+o*y+l*S,a[6]=s*f+o*w+l*M,a[1]=h*g+c*T+u*b,a[4]=h*m+c*y+u*S,a[7]=h*f+c*w+u*M,a[2]=d*g+p*T+v*b,a[5]=d*m+p*y+v*S,a[8]=d*f+p*w+v*M,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*a*c+r*o*l+n*a*h-n*s*l}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*a,p=h*a-s*l,v=i*u+r*d+n*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(n*h-c*r)*g,t[2]=(o*r-n*s)*g,t[3]=d*g,t[4]=(c*i-n*l)*g,t[5]=(n*a-o*i)*g,t[6]=p*g,t[7]=(r*l-h*i)*g,t[8]=(s*i-r*a)*g,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,n,a,s,o){let l=Math.cos(a),h=Math.sin(a);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-n*h,n*l,-n*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(Uo.makeScale(t,i)),this}rotate(t){return this.premultiply(Uo.makeRotation(-t)),this}translate(t,i){return this.premultiply(Uo.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<9;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uo=new at;function Qu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ba(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function um(){let e=Ba("canvas");return e.style.display="block",e}var yc={};function za(e){e in yc||(yc[e]=!0,console.warn(e))}function dm(e,t,i){return new Promise(function(r,n){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(a,i);break;default:r()}}setTimeout(a,i)})}var Mc=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let e={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===gt&&(n.r=or(n.r),n.g=or(n.g),n.b=or(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===gt&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Mr?ro:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return za("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return za("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ri]:{primaries:t,whitePoint:r,transfer:ro,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),e}var ht=pm();function or(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ln(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ln,fm=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ln===void 0&&(ln=Ba("canvas")),ln.width=e.width,ln.height=e.height;let r=ln.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ln}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ba("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=or(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(or(t[i]/255)*255):t[i]=or(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,Ch=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?n.push(No(r[a].image)):n.push(No(r[a]))}else n=No(r);i.url=n}return t||(e.images[this.uuid]=i),i}};function No(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?fm.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gm=0,Oo=new I,ni=class Qs extends Xn{constructor(t=Qs.DEFAULT_IMAGE,i=Qs.DEFAULT_MAPPING,r=Sr,n=Sr,a=di,s=ar,o=yi,l=Xi,h=Qs.DEFAULT_ANISOTROPY,c=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Mi(),this.name="",this.source=new Ch(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let n=this[i];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case Sr:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case Sr:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=zu;ni.DEFAULT_ANISOTROPY=1;var ft=class ed{constructor(t=0,i=0,r=0,n=1){ed.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,n){return this.x=t,this.y=i,this.z=r,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*n+s[12]*a,this.y=s[1]*i+s[5]*r+s[9]*n+s[13]*a,this.z=s[2]*i+s[6]*r+s[10]*n+s[14]*a,this.w=s[3]*i+s[7]*r+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,n,a,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],p=s[2],v=s[6],g=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-v)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(o+u+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,T=(u+1)/2,y=(g+1)/2,w=(l+c)/4,b=(h+p)/4,S=(d+v)/4;return f>T&&f>y?f<.01?(r=0,n=.707106781,a=.707106781):(r=Math.sqrt(f),n=w/r,a=b/r):T>y?T<.01?(r=.707106781,n=0,a=.707106781):(n=Math.sqrt(T),r=w/n,a=S/n):y<.01?(r=.707106781,n=.707106781,a=0):(a=Math.sqrt(y),r=b/a,n=S/a),this.set(r,n,a,i),this}let m=Math.sqrt((v-d)*(v-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(v-d)/m,this.y=(h-p)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+g-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=rt(this.x,t.x,i.x),this.y=rt(this.y,t.y,i.y),this.z=rt(this.z,t.z,i.z),this.w=rt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=rt(this.x,t,i),this.y=rt(this.y,t,i),this.z=rt(this.z,t,i),this.w=rt(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vm=class extends Xn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let r={width:e,height:t,depth:i.depth},n=new ni(r);this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=n.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ch(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jr=class extends vm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},td=class extends ni{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _m=class extends ni{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Ii):Ii.fromBufferAttribute(n,a),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ds.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ds.copy(i.boundingBox)),ds.applyMatrix4(e.matrixWorld),this.union(ds)}let r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),ps.subVectors(this.max,da),hn.subVectors(e.a,da),cn.subVectors(e.b,da),un.subVectors(e.c,da),fr.subVectors(cn,hn),mr.subVectors(un,cn),Fr.subVectors(hn,un);let t=[0,-fr.z,fr.y,0,-mr.z,mr.y,0,-Fr.z,Fr.y,fr.z,0,-fr.x,mr.z,0,-mr.x,Fr.z,0,-Fr.x,-fr.y,fr.x,0,-mr.y,mr.x,0,-Fr.y,Fr.x,0];return!Fo(t,hn,cn,un,ps)||(t=[1,0,0,0,1,0,0,0,1],!Fo(t,hn,cn,un,ps))?!1:(fs.crossVectors(fr,mr),t=[fs.x,fs.y,fs.z],Fo(t,hn,cn,un,ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new I,new I,new I,new I,new I,new I,new I,new I],Ii=new I,ds=new Oi,hn=new I,cn=new I,un=new I,fr=new I,mr=new I,Fr=new I,da=new I,ps=new I,fs=new I,Br=new I;function Fo(e,t,i,r,n){for(let a=0,s=e.length-3;a<=s;a+=3){Br.fromArray(e,a);let o=n.x*Math.abs(Br.x)+n.y*Math.abs(Br.y)+n.z*Math.abs(Br.z),l=t.dot(Br),h=i.dot(Br),c=r.dot(Br);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var xm=new Oi,pa=new I,Bo=new I,Zt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xm.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Bo)),this.expandByPoint(pa.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qi=new I,zo=new I,ms=new I,gr=new I,ko=new I,gs=new I,Ho=new I,ho=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){zo.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(zo);let n=e.distanceTo(t)*.5,a=-this.direction.dot(ms),s=gr.dot(this.direction),o=-gr.dot(ms),l=gr.lengthSq(),h=Math.abs(1-a*a),c,u,d,p;if(h>0)if(c=a*o-s,u=a*s-o,p=n*h,c>=0)if(u>=-p)if(u<=p){let v=1/h;c*=v,u*=v,d=c*(c+a*u+2*s)+u*(a*c+u+2*o)+l}else u=n,c=Math.max(0,-(a*u+s)),d=-c*c+u*(u+2*o)+l;else u=-n,c=Math.max(0,-(a*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-p?(c=Math.max(0,-(-a*n+s)),u=c>0?-n:Math.min(Math.max(-n,-o),n),d=-c*c+u*(u+2*o)+l):u<=p?(c=0,u=Math.min(Math.max(-n,-o),n),d=u*(u+2*o)+l):(c=Math.max(0,-(a*n+s)),u=c>0?n:Math.min(Math.max(-n,-o),n),d=-c*c+u*(u+2*o)+l);else u=a>0?-n:n,c=Math.max(0,-(a*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(zo).addScaledVector(ms,u),d}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),r=Qi.dot(Qi)-i*i,n=e.radius*e.radius;if(r>n)return null;let a=Math.sqrt(n-r),s=i-a,o=i+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(n=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(n=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,r,n){ko.subVectors(t,e),gs.subVectors(i,e),Ho.crossVectors(ko,gs);let a=this.direction.dot(Ho),s;if(a>0){if(r)return null;s=1}else if(a<0)s=-1,a=-a;else return null;gr.subVectors(this.origin,e);let o=s*this.direction.dot(gs.crossVectors(gr,gs));if(o<0)return null;let l=s*this.direction.dot(ko.cross(gr));if(l<0||o+l>a)return null;let h=-s*gr.dot(Ho);return h<0?null:this.at(h/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class oh{constructor(t,i,r,n,a,s,o,l,h,c,u,d,p,v,g,m){oh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,h,c,u,d,p,v,g,m)}set(t,i,r,n,a,s,o,l,h,c,u,d,p,v,g,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=n,f[1]=a,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,n=1/dn.setFromMatrixColumn(t,0).length(),a=1/dn.setFromMatrixColumn(t,1).length(),s=1/dn.setFromMatrixColumn(t,2).length();return i[0]=r[0]*n,i[1]=r[1]*n,i[2]=r[2]*n,i[3]=0,i[4]=r[4]*a,i[5]=r[5]*a,i[6]=r[6]*a,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,n=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(n),h=Math.sin(n),c=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){let d=s*c,p=s*u,v=o*c,g=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=p+v*h,i[5]=d-g*h,i[9]=-o*l,i[2]=g-d*h,i[6]=v+p*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,v=h*c,g=h*u;i[0]=d+g*o,i[4]=v*o-p,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=p*o-v,i[6]=g+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,v=h*c,g=h*u;i[0]=d-g*o,i[4]=-s*u,i[8]=v+p*o,i[1]=p+v*o,i[5]=s*c,i[9]=g-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,p=s*u,v=o*c,g=o*u;i[0]=l*c,i[4]=v*h-p,i[8]=d*h+g,i[1]=l*u,i[5]=g*h+d,i[9]=p*h-v,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*h,v=o*l,g=o*h;i[0]=l*c,i[4]=g-d*u,i[8]=v*u+p,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*u+v,i[10]=d-g*u}else if(t.order==="XZY"){let d=s*l,p=s*h,v=o*l,g=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+g,i[5]=s*c,i[9]=p*u-v,i[2]=v*u-p,i[6]=o*c,i[10]=g*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,Mm)}lookAt(t,i,r){let n=this.elements;return ci.subVectors(t,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),vr.crossVectors(r,ci),vr.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),vr.crossVectors(r,ci)),vr.normalize(),vs.crossVectors(ci,vr),n[0]=vr.x,n[4]=vs.x,n[8]=ci.x,n[1]=vr.y,n[5]=vs.y,n[9]=ci.y,n[2]=vr.z,n[6]=vs.z,n[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],p=r[13],v=r[2],g=r[6],m=r[10],f=r[14],T=r[3],y=r[7],w=r[11],b=r[15],S=n[0],M=n[4],A=n[8],x=n[12],_=n[1],R=n[5],D=n[9],F=n[13],N=n[2],k=n[6],H=n[10],ee=n[14],Y=n[3],se=n[7],ue=n[11],Te=n[15];return a[0]=s*S+o*_+l*N+h*Y,a[4]=s*M+o*R+l*k+h*se,a[8]=s*A+o*D+l*H+h*ue,a[12]=s*x+o*F+l*ee+h*Te,a[1]=c*S+u*_+d*N+p*Y,a[5]=c*M+u*R+d*k+p*se,a[9]=c*A+u*D+d*H+p*ue,a[13]=c*x+u*F+d*ee+p*Te,a[2]=v*S+g*_+m*N+f*Y,a[6]=v*M+g*R+m*k+f*se,a[10]=v*A+g*D+m*H+f*ue,a[14]=v*x+g*F+m*ee+f*Te,a[3]=T*S+y*_+w*N+b*Y,a[7]=T*M+y*R+w*k+b*se,a[11]=T*A+y*D+w*H+b*ue,a[15]=T*x+y*F+w*ee+b*Te,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],v=t[3],g=t[7],m=t[11],f=t[15];return v*(+a*l*u-n*h*u-a*o*d+r*h*d+n*o*p-r*l*p)+g*(+i*l*p-i*h*d+a*s*d-n*s*p+n*h*c-a*l*c)+m*(+i*h*u-i*o*p-a*s*u+r*s*p+a*o*c-r*h*c)+f*(-n*o*c-i*l*u+i*o*d+n*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=i,n[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],v=t[12],g=t[13],m=t[14],f=t[15],T=u*m*h-g*d*h+g*l*p-o*m*p-u*l*f+o*d*f,y=v*d*h-c*m*h-v*l*p+s*m*p+c*l*f-s*d*f,w=c*g*h-v*u*h+v*o*p-s*g*p-c*o*f+s*u*f,b=v*u*l-c*g*l-v*o*d+s*g*d+c*o*m-s*u*m,S=i*T+r*y+n*w+a*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/S;return t[0]=T*M,t[1]=(g*d*a-u*m*a-g*n*p+r*m*p+u*n*f-r*d*f)*M,t[2]=(o*m*a-g*l*a+g*n*h-r*m*h-o*n*f+r*l*f)*M,t[3]=(u*l*a-o*d*a-u*n*h+r*d*h+o*n*p-r*l*p)*M,t[4]=y*M,t[5]=(c*m*a-v*d*a+v*n*p-i*m*p-c*n*f+i*d*f)*M,t[6]=(v*l*a-s*m*a-v*n*h+i*m*h+s*n*f-i*l*f)*M,t[7]=(s*d*a-c*l*a+c*n*h-i*d*h-s*n*p+i*l*p)*M,t[8]=w*M,t[9]=(v*u*a-c*g*a-v*r*p+i*g*p+c*r*f-i*u*f)*M,t[10]=(s*g*a-v*o*a+v*r*h-i*g*h-s*r*f+i*o*f)*M,t[11]=(c*o*a-s*u*a-c*r*h+i*u*h+s*r*p-i*o*p)*M,t[12]=b*M,t[13]=(c*g*n-v*u*n+v*r*d-i*g*d-c*r*m+i*u*m)*M,t[14]=(v*o*n-s*g*n-v*r*l+i*g*l+s*r*m-i*o*m)*M,t[15]=(s*u*n-c*o*n+c*r*l-i*u*l-s*r*d+i*o*d)*M,this}scale(t){let i=this.elements,r=t.x,n=t.y,a=t.z;return i[0]*=r,i[4]*=n,i[8]*=a,i[1]*=r,i[5]*=n,i[9]*=a,i[2]*=r,i[6]*=n,i[10]*=a,i[3]*=r,i[7]*=n,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,n))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),n=Math.sin(i),a=1-r,s=t.x,o=t.y,l=t.z,h=a*s,c=a*o;return this.set(h*s+r,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+r,c*l-n*s,0,h*l-n*o,c*l+n*s,a*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,n,a,s){return this.set(1,r,a,0,t,1,s,0,i,n,1,0,0,0,0,1),this}compose(t,i,r){let n=this.elements,a=i._x,s=i._y,o=i._z,l=i._w,h=a+a,c=s+s,u=o+o,d=a*h,p=a*c,v=a*u,g=s*c,m=s*u,f=o*u,T=l*h,y=l*c,w=l*u,b=r.x,S=r.y,M=r.z;return n[0]=(1-(g+f))*b,n[1]=(p+w)*b,n[2]=(v-y)*b,n[3]=0,n[4]=(p-w)*S,n[5]=(1-(d+f))*S,n[6]=(m+T)*S,n[7]=0,n[8]=(v+y)*M,n[9]=(m-T)*M,n[10]=(1-(d+g))*M,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,i,r){let n=this.elements,a=dn.set(n[0],n[1],n[2]).length(),s=dn.set(n[4],n[5],n[6]).length(),o=dn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Pi.copy(this);let l=1/a,h=1/s,c=1/o;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=c,Pi.elements[9]*=c,Pi.elements[10]*=c,i.setFromRotationMatrix(Pi),r.x=a,r.y=s,r.z=o,this}makePerspective(t,i,r,n,a,s,o=Ni,l=!1){let h=this.elements,c=2*a/(i-t),u=2*a/(r-n),d=(i+t)/(i-t),p=(r+n)/(r-n),v,g;if(l)v=a/(s-a),g=s*a/(s-a);else if(o===Ni)v=-(s+a)/(s-a),g=-2*s*a/(s-a);else if(o===no)v=-s/(s-a),g=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,n,a,s,o=Ni,l=!1){let h=this.elements,c=2/(i-t),u=2/(r-n),d=-(i+t)/(i-t),p=-(r+n)/(r-n),v,g;if(l)v=1/(s-a),g=s/(s-a);else if(o===Ni)v=-2/(s-a),g=-(s+a)/(s-a);else if(o===no)v=-1/(s-a),g=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=v,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<16;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},dn=new I,Pi=new We,ym=new I(0,0,0),Mm=new I(1,1,1),vr=new I,vs=new I,ci=new I,bc=new We,wc=new Yt,ai=class id{constructor(t=0,i=0,r=0,n=id.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,n=this._order){return this._x=t,this._y=i,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],p=n[10];switch(i){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bc,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return wc.setFromEuler(this),this.setFromQuaternion(wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var rd=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sm=0,Tc=new I,pn=new Yt,er=new We,_s=new I,fa=new I,bm=new I,wm=new Yt,Ec=new I(1,0,0),Ac=new I(0,1,0),Cc=new I(0,0,1),Rc={type:"added"},Tm={type:"removed"},fn={type:"childadded",child:null},Vo={type:"childremoved",child:null},Dt=class eo extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=eo.DEFAULT_UP.clone();let t=new I,i=new ai,r=new Yt,n=new I(1,1,1);function a(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(a),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new We},normalMatrix:{value:new at}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=eo.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=eo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return pn.setFromAxisAngle(t,i),this.quaternion.multiply(pn),this}rotateOnWorldAxis(t,i){return pn.setFromAxisAngle(t,i),this.quaternion.premultiply(pn),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Ac,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,i){return Tc.copy(t).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Ac,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?_s.copy(t):_s.set(t,i,r);let n=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(fa,_s,this.up):er.lookAt(_s,fa,this.up),this.quaternion.setFromRotationMatrix(er),n&&(er.extractRotation(n.matrixWorld),pn.setFromRotationMatrix(er),this.quaternion.premultiply(pn.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),fn.child=t,this.dispatchEvent(fn),fn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Tm),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),er.multiply(t.parent.matrixWorld)),t.applyMatrix4(er),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),fn.child=t,this.dispatchEvent(fn),fn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,n=this.children.length;r<n;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),v.length>0&&(r.nodes=v)}return r.object=n,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let n=t.children[r];this.add(n.clone())}return this}};Dt.DEFAULT_UP=new I(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new I,tr=new I,Go=new I,ir=new I,mn=new I,gn=new I,Ic=new I,Wo=new I,Xo=new I,jo=new I,qo=new ft,Yo=new ft,Zo=new ft,qr=class An{constructor(t=new I,i=new I,r=new I){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,n){n.subVectors(r,i),Li.subVectors(t,i),n.cross(Li);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,i,r,n,a){Li.subVectors(n,i),tr.subVectors(r,i),Go.subVectors(t,i);let s=Li.dot(Li),o=Li.dot(tr),l=Li.dot(Go),h=tr.dot(tr),c=tr.dot(Go),u=s*h-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,v=(s*c-o*l)*d;return a.set(1-p-v,v,p)}static containsPoint(t,i,r,n){return this.getBarycoord(t,i,r,n,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(t,i,r,n,a,s,o,l){return this.getBarycoord(t,i,r,n,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ir.x),l.addScaledVector(s,ir.y),l.addScaledVector(o,ir.z),l)}static getInterpolatedAttribute(t,i,r,n,a,s){return qo.setScalar(0),Yo.setScalar(0),Zo.setScalar(0),qo.fromBufferAttribute(t,i),Yo.fromBufferAttribute(t,r),Zo.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(qo,a.x),s.addScaledVector(Yo,a.y),s.addScaledVector(Zo,a.z),s}static isFrontFacing(t,i,r,n){return Li.subVectors(r,i),tr.subVectors(t,i),Li.cross(tr).dot(n)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,n){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,i,r,n){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Li.cross(tr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return An.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,n,a){return An.getInterpolation(t,this.a,this.b,this.c,i,r,n,a)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,n=this.b,a=this.c,s,o;mn.subVectors(n,r),gn.subVectors(a,r),Wo.subVectors(t,r);let l=mn.dot(Wo),h=gn.dot(Wo);if(l<=0&&h<=0)return i.copy(r);Xo.subVectors(t,n);let c=mn.dot(Xo),u=gn.dot(Xo);if(c>=0&&u<=c)return i.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(mn,s);jo.subVectors(t,a);let p=mn.dot(jo),v=gn.dot(jo);if(v>=0&&p<=v)return i.copy(a);let g=p*h-l*v;if(g<=0&&h>=0&&v<=0)return o=h/(h-v),i.copy(r).addScaledVector(gn,o);let m=c*v-p*u;if(m<=0&&u-c>=0&&p-v>=0)return Ic.subVectors(a,n),o=(u-c)/(u-c+(p-v)),i.copy(n).addScaledVector(Ic,o);let f=1/(m+g+d);return s=g*f,o=d*f,i.copy(r).addScaledVector(mn,s).addScaledVector(gn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Ko(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=Ah(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=Ko(a,n,e+1/3),this.g=Ko(a,n,e),this.b=Ko(a,n,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=nd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ht.workingToColorSpace(jt.copy(this),e),Math.round(rt(jt.r*255,0,255))*65536+Math.round(rt(jt.g*255,0,255))*256+Math.round(rt(jt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(jt.copy(this),t);let i=jt.r,r=jt.g,n=jt.b,a=Math.max(i,r,n),s=Math.min(i,r,n),o,l,h=(s+a)/2;if(s===a)o=0,l=0;else{let c=a-s;switch(l=h<=.5?c/(a+s):c/(2-a-s),a){case i:o=(r-n)/c+(r<n?6:0);break;case r:o=(n-i)/c+2;break;case n:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=bt){ht.workingToColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,r=jt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(xs);let i=Aa(_r.h,xs.h,t),r=Aa(_r.s,xs.s,t),n=Aa(_r.l,xs.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Be;Be.NAMES=nd;var Em=0,Si=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=In,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=Sl,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Nn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=on,this.stencilZFail=on,this.stencilZPass=on,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==In&&(i.blending=this.blending),this.side!==lr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ml&&(i.blendSrc=this.blendSrc),this.blendDst!==Sl&&(i.blendDst=this.blendDst),this.blendEquation!==jr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Nn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==on&&(i.stencilFail=this.stencilFail),this.stencilZFail!==on&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==on&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oi=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uM=Am();function Am(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,n[l]=24,n[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,n[l]=-h-1,n[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,n[l]=13,n[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,n[l]=24,n[l|256]=24):(r[l]=31744,r[l|256]=64512,n[l]=13,n[l|256]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,a[l]=h|c}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:n,mantissaTable:a,exponentTable:s,offsetTable:o}}var Nt=new I,ys=new le,Cm=0,Vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sh,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix3(e),this.setXY(t,ys.x,ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}};var ad=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var sd=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ve=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Rm=0,_i=new We,Jo=new Dt,vn=new I,ui=new Oi,ma=new Oi,Ht=new I,ct=class od extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qu(t)?sd:ad)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new at().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,i,r){return _i.makeTranslation(t,i,r),this.applyMatrix4(_i),this}scale(t,i,r){return _i.makeScale(t,i,r),this.applyMatrix4(_i),this}lookAt(t){return Jo.lookAt(t),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vn).negate(),this.translate(vn.x,vn.y,vn.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ve(r,3))}else{let r=Math.min(t.length,i.count);for(let n=0;n<r;n++){let a=t[n];i.setXYZ(n,a.x,a.y,a.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,n=i.length;r<n;r++){let a=i[r];ui.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let r=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),i)for(let a=0,s=i.length;a<s;a++){let o=i[a];ma.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(ui.min,ma.min),ui.expandByPoint(Ht),Ht.addVectors(ui.max,ma.max),ui.expandByPoint(Ht)):(ui.expandByPoint(ma.min),ui.expandByPoint(ma.max))}ui.getCenter(r);let n=0;for(let a=0,s=t.count;a<s;a++)Ht.fromBufferAttribute(t,a),n=Math.max(n,r.distanceToSquared(Ht));if(i)for(let a=0,s=i.length;a<s;a++){let o=i[a],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ht.fromBufferAttribute(o,h),l&&(vn.fromBufferAttribute(t,h),Ht.add(vn)),n=Math.max(n,r.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,n=i.normal,a=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<r.count;A++)o[A]=new I,l[A]=new I;let h=new I,c=new I,u=new I,d=new le,p=new le,v=new le,g=new I,m=new I;function f(A,x,_){h.fromBufferAttribute(r,A),c.fromBufferAttribute(r,x),u.fromBufferAttribute(r,_),d.fromBufferAttribute(a,A),p.fromBufferAttribute(a,x),v.fromBufferAttribute(a,_),c.sub(h),u.sub(h),p.sub(d),v.sub(d);let R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(g.copy(c).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-v.x).multiplyScalar(R),o[A].add(g),o[x].add(g),o[_].add(g),l[A].add(m),l[x].add(m),l[_].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let A=0,x=T.length;A<x;++A){let _=T[A],R=_.start,D=_.count;for(let F=R,N=R+D;F<N;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new I,w=new I,b=new I,S=new I;function M(A){b.fromBufferAttribute(n,A),S.copy(b);let x=o[A];y.copy(x),y.sub(b.multiplyScalar(b.dot(x))).normalize(),w.crossVectors(S,x);let _=w.dot(l[A])<0?-1:1;s.setXYZW(A,y.x,y.y,y.z,_)}for(let A=0,x=T.length;A<x;++A){let _=T[A],R=_.start,D=_.count;for(let F=R,N=R+D;F<N;F+=3)M(t.getX(F+0)),M(t.getX(F+1)),M(t.getX(F+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Vt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let n=new I,a=new I,s=new I,o=new I,l=new I,h=new I,c=new I,u=new I;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(i,v),a.fromBufferAttribute(i,g),s.fromBufferAttribute(i,m),c.subVectors(s,a),u.subVectors(n,a),c.cross(u),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,g),h.fromBufferAttribute(r,m),o.add(c),l.add(c),h.add(c),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(g,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=i.count;d<p;d+=3)n.fromBufferAttribute(i,d+0),a.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,a),u.subVectors(n,a),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Ht.fromBufferAttribute(t,i),Ht.normalize(),t.setXYZ(i,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*c;for(let f=0;f<c;f++)d[v++]=h[p++]}return new Vt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new od,r=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,r);i.setAttribute(o,h)}let a=this.morphAttributes;for(let o in a){let l=[],h=a[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(n[l]=c,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(i))}let a=t.morphAttributes;for(let h in a){let c=[],u=a[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pc=new We,zr=new ho,Ms=new Zt,Lc=new I,Ss=new I,bs=new I,ws=new I,$o=new I,Ts=new I,Dc=new I,Es=new I,wt=class extends Dt{constructor(e=new ct,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(n&&s){Ts.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let h=s[o],c=n[o];h!==0&&($o.fromBufferAttribute(c,e),a?Ts.addScaledVector($o,h):Ts.addScaledVector($o.sub(t),h))}t.add(Ts)}return t}raycast(e,t){let i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ms.copy(i.boundingSphere),Ms.applyMatrix4(n),zr.copy(e.ray).recast(e.near),!(Ms.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Ms,Lc)===null||zr.origin.distanceToSquared(Lc)>(e.far-e.near)**2))&&(Pc.copy(n).invert(),zr.copy(e.ray).applyMatrix4(Pc),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,i){let r,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,h=n.attributes.uv1,c=n.attributes.normal,u=n.groups,d=n.drawRange;if(s!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],f=Math.max(g.start,d.start),T=Math.min(s.count,Math.min(g.start+g.count,d.start+d.count));for(let y=f,w=T;y<w;y+=3){let b=s.getX(y),S=s.getX(y+1),M=s.getX(y+2);r=As(this,m,e,i,l,h,c,b,S,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(s.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let f=s.getX(g),T=s.getX(g+1),y=s.getX(g+2);r=As(this,a,e,i,l,h,c,f,T,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],f=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=f,w=T;y<w;y+=3){let b=y,S=y+1,M=y+2;r=As(this,m,e,i,l,h,c,b,S,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let f=g,T=g+1,y=g+2;r=As(this,a,e,i,l,h,c,f,T,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Im(e,t,i,r,n,a,s,o){let l;if(t.side===li?l=r.intersectTriangle(s,a,n,!0,o):l=r.intersectTriangle(n,a,s,t.side===lr,o),l===null)return null;Es.copy(o),Es.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Es);return h<i.near||h>i.far?null:{distance:h,point:Es.clone(),object:e}}function As(e,t,i,r,n,a,s,o,l,h){e.getVertexPosition(o,Ss),e.getVertexPosition(l,bs),e.getVertexPosition(h,ws);let c=Im(e,t,i,r,Ss,bs,ws,Dc);if(c){let u=new I;qr.getBarycoord(Dc,Ss,bs,ws,u),n&&(c.uv=qr.getInterpolatedAttribute(n,o,l,h,u,new le)),a&&(c.uv1=qr.getInterpolatedAttribute(a,o,l,h,u,new le)),s&&(c.normal=qr.getInterpolatedAttribute(s,o,l,h,u,new I),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new I,materialIndex:0};qr.getNormal(Ss,bs,ws,d.normal),c.face=d,c.barycoord=u}return c}var jn=class ld extends ct{constructor(t=1,i=1,r=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,p=0;v("z","y","x",-1,-1,r,i,t,s,a,0),v("z","y","x",1,-1,r,i,-t,s,a,1),v("x","z","y",1,1,t,r,i,n,s,2),v("x","z","y",1,-1,t,r,-i,n,s,3),v("x","y","z",1,-1,t,i,r,n,a,4),v("x","y","z",-1,-1,t,i,-r,n,a,5),this.setIndex(l),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(u,2));function v(g,m,f,T,y,w,b,S,M,A,x){let _=w/M,R=b/A,D=w/2,F=b/2,N=S/2,k=M+1,H=A+1,ee=0,Y=0,se=new I;for(let ue=0;ue<H;ue++){let Te=ue*R-F;for(let Ge=0;Ge<k;Ge++){let lt=Ge*_-D;se[g]=lt*T,se[m]=Te*y,se[f]=N,h.push(se.x,se.y,se.z),se[g]=0,se[m]=0,se[f]=S>0?1:-1,c.push(se.x,se.y,se.z),u.push(Ge/M),u.push(1-ue/A),ee+=1}}for(let ue=0;ue<A;ue++)for(let Te=0;Te<M;Te++){let Ge=d+Te+k*ue,lt=d+Te+k*(ue+1),tt=d+(Te+1)+k*(ue+1),Q=d+(Te+1)+k*ue;l.push(Ge,lt,Q),l.push(lt,tt,Q),Y+=6}o.addGroup(p,Y,x),p+=Y,d+=ee}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ld(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zn(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let n=e[i][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=n.clone():Array.isArray(n)?t[i][r]=n.slice():t[i][r]=n}}return t}function ti(e){let t={};for(let i=0;i<e.length;i++){let r=zn(e[i]);for(let n in r)t[n]=r[n]}return t}function Pm(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function hd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ht.workingColorSpace}var Lm={clone:zn,merge:ti},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Er=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zn(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let n=this.uniforms[r].value;n&&n.isTexture?t.uniforms[r]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[r]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[r]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[r]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[r]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[r]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[r]={type:"m4",value:n.toArray()}:t.uniforms[r]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Rh=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xr=new I,Uc=new le,Nc=new le,qt=class extends Rh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bn*2*Math.atan(Math.tan(Pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,Uc,Nc),t.subVectors(Nc,Uc)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pn*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*r/o,t-=a.offsetY*i/l,r*=a.width/o,i*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_n=-90,xn=1,Nm=class extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(_n,xn,e,t);r.layers=this.layers,this.add(r);let n=new qt(_n,xn,e,t);n.layers=this.layers,this.add(n);let a=new qt(_n,xn,e,t);a.layers=this.layers,this.add(a);let s=new qt(_n,xn,e,t);s.layers=this.layers,this.add(s);let o=new qt(_n,xn,e,t);o.layers=this.layers,this.add(o);let l=new qt(_n,xn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===no)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},cd=class extends ni{constructor(e=[],t=On,i,r,n,a,s,o,l,h){super(e,t,i,r,n,a,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Om=class extends Jr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new cd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jn(5,5,5),n=new Er({name:"CubemapFromEquirect",uniforms:zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:br});n.uniforms.tEquirect.value=t;let a=new wt(r,n),s=t.minFilter;return t.minFilter===ar&&(t.minFilter=di),new Nm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}},Ot=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fm={type:"move"},Qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Fm)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ud=class dd{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(t),this.density=i}clone(){return new dd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pd=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fd=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ei=new I,lh=class md{constructor(t,i,r,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)ei.fromBufferAttribute(this,i),ei.applyMatrix4(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ei.fromBufferAttribute(this,i),ei.applyNormalMatrix(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ei.fromBufferAttribute(this,i),ei.transformDirection(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Di(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=pt(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Di(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Di(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Di(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Di(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=pt(i,this.array),r=pt(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=pt(i,this.array),r=pt(r,this.array),n=pt(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this}setXYZW(t,i,r,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=pt(i,this.array),r=pt(r,this.array),n=pt(n,this.array),a=pt(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return new Vt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new md(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ih=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yn,ga=new I,Mn=new I,Sn=new I,bn=new le,va=new le,gd=new We,Cs=new I,_a=new I,Rs=new I,Oc=new le,el=new le,Fc=new le,vd=class extends Dt{constructor(e=new Ih){if(super(),this.isSprite=!0,this.type="Sprite",yn===void 0){yn=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fd(t,5);yn.setIndex([0,1,2,0,2,3]),yn.setAttribute("position",new lh(i,3,0,!1)),yn.setAttribute("uv",new lh(i,2,3,!1))}this.geometry=yn,this.material=e,this.center=new le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mn.setFromMatrixScale(this.matrixWorld),gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mn.multiplyScalar(-Sn.z);let i=this.material.rotation,r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));let a=this.center;Is(Cs.set(-.5,-.5,0),Sn,a,Mn,r,n),Is(_a.set(.5,-.5,0),Sn,a,Mn,r,n),Is(Rs.set(.5,.5,0),Sn,a,Mn,r,n),Oc.set(0,0),el.set(1,0),Fc.set(1,1);let s=e.ray.intersectTriangle(Cs,_a,Rs,!1,ga);if(s===null&&(Is(_a.set(-.5,.5,0),Sn,a,Mn,r,n),el.set(0,1),s=e.ray.intersectTriangle(Cs,Rs,_a,!1,ga),s===null))return;let o=e.ray.origin.distanceTo(ga);o<e.near||o>e.far||t.push({distance:o,point:ga.clone(),uv:qr.getInterpolation(ga,Cs,_a,Rs,Oc,el,Fc,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Is(e,t,i,r,n,a){bn.subVectors(e,i).addScalar(.5).multiply(r),n!==void 0?(va.x=a*bn.x-n*bn.y,va.y=n*bn.x+a*bn.y):va.copy(bn),e.copy(t),e.x+=va.x,e.y+=va.y,e.applyMatrix4(gd)}var dM=new I,pM=new I;var Bc=new I,zc=new ft,kc=new ft,Bm=new I,Hc=new We,Ps=new I,tl=new Zt,Vc=new We,il=new ho,zm=class extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dc,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ps),this.boundingBox.expandByPoint(Ps)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ps),this.boundingSphere.expandByPoint(Ps)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(r),e.ray.intersectsSphere(tl)!==!1&&(Vc.copy(r).invert(),il.copy(e.ray).applyMatrix4(Vc),!(this.boundingBox!==null&&il.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let n=1/e.manhattanLength();n!==1/0?e.multiplyScalar(n):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;zc.fromBufferAttribute(r.attributes.skinIndex,e),kc.fromBufferAttribute(r.attributes.skinWeight,e),Bc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let n=0;n<4;n++){let a=kc.getComponent(n);if(a!==0){let s=zc.getComponent(n);Hc.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(Bm.copy(Bc).applyMatrix4(Hc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},co=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_d=class extends ni{constructor(e=null,t=1,i=1,r,n,a,s,o,l=ii,h=ii,c,u){super(null,a,s,o,l,h,r,n,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gc=new We,km=new We,Hm=class xd{constructor(t=[],i=[]){this.uuid=Mi(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,n=this.bones.length;r<n;r++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new We;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,n=this.boneTexture;for(let a=0,s=t.length;a<s;a++){let o=t[a]?t[a].matrixWorld:km;Gc.multiplyMatrices(o,i[a]),Gc.toArray(r,a*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new xd(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new _d(i,t,t,yi,Ui);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let n=this.bones[i];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,n=t.bones.length;r<n;r++){let a=t.bones[r],s=i[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new co),this.bones.push(s),this.boneInverses.push(new We().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let n=0,a=i.length;n<a;n++){let s=i[n];t.bones.push(s.uuid);let o=r[n];t.boneInverses.push(o.toArray())}return t}},hh=class extends Vt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wn=new We,Wc=new We,Ls=[],Xc=new Oi,Vm=new We,xa=new wt,ya=new Zt,Wa=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wn),Xc.copy(e.boundingBox).applyMatrix4(wn),this.boundingBox.union(Xc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wn),ya.copy(e.boundingSphere).applyMatrix4(wn),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,n=i.length+1,a=e*n+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),e.ray.intersectsSphere(ya)!==!1))for(let n=0;n<r;n++){this.getMatrixAt(n,wn),Wc.multiplyMatrices(i,wn),xa.matrixWorld=Wc,xa.raycast(e,Ls);for(let a=0,s=Ls.length;a<s;a++){let o=Ls[a];o.instanceId=n,o.object=this,t.push(o)}Ls.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new _d(new Float32Array(r*this.count),r,this.count,Sh,Ui));let n=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let s=this.geometry.morphTargetsRelative?1:1-a,o=r*e;n[o]=s,n.set(i,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rl=new I,Gm=new I,Wm=new at,Wr=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=rl.subVectors(i,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(rl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wm.getNormalMatrix(e),r=this.coplanarPoint(rl).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new Zt,Xm=new le(.5,.5),Ds=new I,Qr=class{constructor(e=new Wr,t=new Wr,i=new Wr,r=new Wr,n=new Wr,a=new Wr){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){let r=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],h=n[4],c=n[5],u=n[6],d=n[7],p=n[8],v=n[9],g=n[10],m=n[11],f=n[12],T=n[13],y=n[14],w=n[15];if(r[0].setComponents(l-a,d-h,m-p,w-f).normalize(),r[1].setComponents(l+a,d+h,m+p,w+f).normalize(),r[2].setComponents(l+s,d+c,m+v,w+T).normalize(),r[3].setComponents(l-s,d-c,m-v,w-T).normalize(),i)r[4].setComponents(o,u,g,y).normalize(),r[5].setComponents(l-o,d-u,m-g,w-y).normalize();else if(r[4].setComponents(l-o,d-u,m-g,w-y).normalize(),t===Ni)r[5].setComponents(l+o,d+u,m+g,w+y).normalize();else if(t===no)r[5].setComponents(o,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=Xm.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ds.x=r.normal.x>0?e.max.x:e.min.x,Ds.y=r.normal.y>0?e.max.y:e.min.y,Ds.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hi=new We,Vi=new Qr,jm=class yd{constructor(){this.coordinateSystem=Ni}intersectsObject(t,i){if(!i.isArrayCamera||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let n=i.cameras[r];if(Hi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Vi.setFromProjectionMatrix(Hi,n.coordinateSystem,n.reversedDepth),Vi.intersectsObject(t))return!0}return!1}intersectsSprite(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let n=i.cameras[r];if(Hi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Vi.setFromProjectionMatrix(Hi,n.coordinateSystem,n.reversedDepth),Vi.intersectsSprite(t))return!0}return!1}intersectsSphere(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let n=i.cameras[r];if(Hi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Vi.setFromProjectionMatrix(Hi,n.coordinateSystem,n.reversedDepth),Vi.intersectsSphere(t))return!0}return!1}intersectsBox(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let n=i.cameras[r];if(Hi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Vi.setFromProjectionMatrix(Hi,n.coordinateSystem,n.reversedDepth),Vi.intersectsBox(t))return!0}return!1}containsPoint(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let n=i.cameras[r];if(Hi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Vi.setFromProjectionMatrix(Hi,n.coordinateSystem,n.reversedDepth),Vi.containsPoint(t))return!0}return!1}clone(){return new yd}};var qm=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let n=this.pool,a=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1,index:-1});let s=n[this.index];a.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},fM=new We,mM=new Be(1,1,1),gM=new Qr,vM=new jm,_M=new Oi,xM=new Zt,yM=new I,MM=new I,SM=new I,bM=new qm,wM=new wt;var uo=class extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ao=new I,so=new I,jc=new We,Ma=new ho,Us=new Zt,nl=new I,qc=new I,Ph=class extends Dt{constructor(e=new ct,t=new uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,n=t.count;r<n;r++)ao.fromBufferAttribute(t,r-1),so.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ao.distanceTo(so);e.setAttribute("lineDistance",new Ve(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,n=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere),Us.applyMatrix4(r),Us.radius+=n,e.ray.intersectsSphere(Us)===!1)return;jc.copy(r).invert(),Ma.copy(e.ray).applyMatrix4(jc);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=u,v=d-1;p<v;p+=l){let g=h.getX(p),m=h.getX(p+1),f=Ns(this,e,Ma,o,g,m,p);f&&t.push(f)}if(this.isLineLoop){let p=h.getX(d-1),v=h.getX(u),g=Ns(this,e,Ma,o,p,v,d-1);g&&t.push(g)}}else{let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d-1;p<v;p+=l){let g=Ns(this,e,Ma,o,p,p+1,p);g&&t.push(g)}if(this.isLineLoop){let p=Ns(this,e,Ma,o,d-1,u,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ns(e,t,i,r,n,a,s){let o=e.geometry.attributes.position;if(ao.fromBufferAttribute(o,n),so.fromBufferAttribute(o,a),i.distanceSqToSegment(ao,so,nl,qc)>r)return;nl.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(nl);if(!(l<t.near||l>t.far))return{distance:l,point:qc.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Yc=new I,Zc=new I,Lh=class extends Ph{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,n=t.count;r<n;r+=2)Yc.fromBufferAttribute(t,r),Zc.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Yc.distanceTo(Zc);e.setAttribute("lineDistance",new Ve(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ym=class extends Ph{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Md=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kc=new We,ch=new ho,Os=new Zt,Fs=new I,Zm=class extends Dt{constructor(e=new ct,t=new Md){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,n=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(r),Os.radius+=n,e.ray.intersectsSphere(Os)===!1)return;Kc.copy(r).invert(),ch.copy(e.ray).applyMatrix4(Kc);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let d=c,p=u;d<p;d++){let v=l.getX(d);Fs.fromBufferAttribute(h,v),Jc(Fs,v,o,r,e,t,this)}}else{let c=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let d=c,p=u;d<p;d++)Fs.fromBufferAttribute(h,d),Jc(Fs,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jc(e,t,i,r,n,a,s){let o=ch.distanceSqToPoint(e);if(o<i){let l=new I;ch.closestPointToPoint(e,l),l.applyMatrix4(r);let h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;a.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var en=class extends ni{constructor(e,t,i,r,n,a,s,o,l){super(e,t,i,r,n,a,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sd=class extends ni{constructor(e,t,i=Kr,r,n,a,s=ii,o=ii,l,h=Ua,c=1){if(h!==Ua&&h!==Na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:c};super(u,r,n,a,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ch(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bd=class extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Km=class wd extends ct{constructor(t=1,i=1,r=4,n=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:n,heightSegments:a},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),n=Math.max(3,Math.floor(n)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],h=[],c=i/2,u=Math.PI/2*t,d=i,p=2*u+d,v=r*2+a,g=n+1,m=new I,f=new I;for(let T=0;T<=v;T++){let y=0,w=0,b=0,S=0;if(T<=r){let x=T/r,_=x*Math.PI/2;w=-c-t*Math.cos(_),b=t*Math.sin(_),S=-t*Math.cos(_),y=x*u}else if(T<=r+a){let x=(T-r)/a;w=-c+x*i,b=t,S=0,y=u+x*d}else{let x=(T-r-a)/r,_=x*Math.PI/2;w=c+t*Math.sin(_),b=t*Math.cos(_),S=t*Math.sin(_),y=u+d+x*u}let M=Math.max(0,Math.min(1,y/p)),A=0;T===0?A=.5/n:T===v&&(A=-.5/n);for(let x=0;x<=n;x++){let _=x/n,R=_*Math.PI*2,D=Math.sin(R),F=Math.cos(R);f.x=-b*F,f.y=w,f.z=b*D,o.push(f.x,f.y,f.z),m.set(-b*F,S,b*D),m.normalize(),l.push(m.x,m.y,m.z),h.push(_+A,M)}if(T>0){let x=(T-1)*g;for(let _=0;_<n;_++){let R=x+_,D=x+_+1,F=T*g+_,N=T*g+_+1;s.push(R,D,F),s.push(D,N,F)}}}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wd(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Jm=class Td extends ct{constructor(t=1,i=32,r=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:n},i=Math.max(3,i);let a=[],s=[],o=[],l=[],h=new I,c=new le;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let p=r+u/i*n;h.x=t*Math.cos(p),h.y=t*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Td(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qn=class Ed extends ct{constructor(t=1,i=1,r=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),a=Math.floor(a);let c=[],u=[],d=[],p=[],v=0,g=[],m=r/2,f=0;T(),s===!1&&(t>0&&y(!0),i>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2));function T(){let w=new I,b=new I,S=0,M=(i-t)/r;for(let A=0;A<=a;A++){let x=[],_=A/a,R=_*(i-t)+t;for(let D=0;D<=n;D++){let F=D/n,N=F*l+o,k=Math.sin(N),H=Math.cos(N);b.x=R*k,b.y=-_*r+m,b.z=R*H,u.push(b.x,b.y,b.z),w.set(k,M,H).normalize(),d.push(w.x,w.y,w.z),p.push(F,1-_),x.push(v++)}g.push(x)}for(let A=0;A<n;A++)for(let x=0;x<a;x++){let _=g[x][A],R=g[x+1][A],D=g[x+1][A+1],F=g[x][A+1];(t>0||x!==0)&&(c.push(_,R,F),S+=3),(i>0||x!==a-1)&&(c.push(R,D,F),S+=3)}h.addGroup(f,S,0),f+=S}function y(w){let b=v,S=new le,M=new I,A=0,x=w===!0?t:i,_=w===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),v++;let R=v;for(let D=0;D<=n;D++){let F=D/n*l+o,N=Math.cos(F),k=Math.sin(F);M.x=x*k,M.y=m*_,M.z=x*N,u.push(M.x,M.y,M.z),d.push(0,_,0),S.x=N*.5+.5,S.y=k*.5*_+.5,p.push(S.x,S.y),v++}for(let D=0;D<n;D++){let F=b+D,N=R+D;w===!0?c.push(N,N+1,F):c.push(N+1,N,F),A+=3}h.addGroup(f,A,w===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ed(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xa=class Ad extends qn{constructor(t=1,i=1,r=32,n=1,a=!1,s=0,o=Math.PI*2){super(0,t,i,r,n,a,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:n,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Ad(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class Cd extends ct{constructor(t=[],i=[],r=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:n};let a=[],s=[];o(n),h(r),c(),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(a.slice(),3)),this.setAttribute("uv",new Ve(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let y=new I,w=new I,b=new I;for(let S=0;S<i.length;S+=3)p(i[S+0],y),p(i[S+1],w),p(i[S+2],b),l(y,w,b,T)}function l(T,y,w,b){let S=b+1,M=[];for(let A=0;A<=S;A++){M[A]=[];let x=T.clone().lerp(w,A/S),_=y.clone().lerp(w,A/S),R=S-A;for(let D=0;D<=R;D++)D===0&&A===S?M[A][D]=x:M[A][D]=x.clone().lerp(_,D/R)}for(let A=0;A<S;A++)for(let x=0;x<2*(S-A)-1;x++){let _=Math.floor(x/2);x%2===0?(d(M[A][_+1]),d(M[A+1][_]),d(M[A][_])):(d(M[A][_+1]),d(M[A+1][_+1]),d(M[A+1][_]))}}function h(T){let y=new I;for(let w=0;w<a.length;w+=3)y.x=a[w+0],y.y=a[w+1],y.z=a[w+2],y.normalize().multiplyScalar(T),a[w+0]=y.x,a[w+1]=y.y,a[w+2]=y.z}function c(){let T=new I;for(let y=0;y<a.length;y+=3){T.x=a[y+0],T.y=a[y+1],T.z=a[y+2];let w=m(T)/2/Math.PI+.5,b=f(T)/Math.PI+.5;s.push(w,1-b)}v(),u()}function u(){for(let T=0;T<s.length;T+=6){let y=s[T+0],w=s[T+2],b=s[T+4],S=Math.max(y,w,b),M=Math.min(y,w,b);S>.9&&M<.1&&(y<.2&&(s[T+0]+=1),w<.2&&(s[T+2]+=1),b<.2&&(s[T+4]+=1))}}function d(T){a.push(T.x,T.y,T.z)}function p(T,y){let w=T*3;y.x=t[w+0],y.y=t[w+1],y.z=t[w+2]}function v(){let T=new I,y=new I,w=new I,b=new I,S=new le,M=new le,A=new le;for(let x=0,_=0;x<a.length;x+=9,_+=6){T.set(a[x+0],a[x+1],a[x+2]),y.set(a[x+3],a[x+4],a[x+5]),w.set(a[x+6],a[x+7],a[x+8]),S.set(s[_+0],s[_+1]),M.set(s[_+2],s[_+3]),A.set(s[_+4],s[_+5]),b.copy(T).add(y).add(w).divideScalar(3);let R=m(b);g(S,_+0,T,R),g(M,_+2,y,R),g(A,_+4,w,R)}}function g(T,y,w,b){b<0&&T.x===1&&(s[y]=T.x-1),w.x===0&&w.z===0&&(s[y]=b/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function f(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cd(t.vertices,t.indices,t.radius,t.details)}},Dh=class Rd extends ja{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,n=1/r,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-r,0,-n,r,0,n,-r,0,n,r,-n,-r,0,-n,r,0,n,-r,0,n,r,0,-r,0,-n,r,0,-n,-r,0,n,r,0,n],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Rd(t.radius,t.detail)}},Bs=new I,zs=new I,al=new I,ks=new qr,$m=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Pn*t),n=e.getIndex(),a=e.getAttribute("position"),s=n?n.count:a.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c={},u=[];for(let d=0;d<s;d+=3){n?(o[0]=n.getX(d),o[1]=n.getX(d+1),o[2]=n.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:p,b:v,c:g}=ks;if(p.fromBufferAttribute(a,o[0]),v.fromBufferAttribute(a,o[1]),g.fromBufferAttribute(a,o[2]),ks.getNormal(al),h[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let m=0;m<3;m++){let f=(m+1)%3,T=h[m],y=h[f],w=ks[l[m]],b=ks[l[f]],S=`${T}_${y}`,M=`${y}_${T}`;M in c&&c[M]?(al.dot(c[M].normal)<=r&&(u.push(w.x,w.y,w.z),u.push(b.x,b.y,b.z)),c[M]=null):S in c||(c[S]={index0:o[m],index1:o[f],normal:al.clone()})}}for(let d in c)if(c[d]){let{index0:p,index1:v}=c[d];Bs.fromBufferAttribute(a,p),zs.fromBufferAttribute(a,v),u.push(Bs.x,Bs.y,Bs.z),u.push(zs.x,zs.y,zs.z)}this.setAttribute("position",new Ve(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),n=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),n+=i.distanceTo(r),t.push(n),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,n=i.length,a;t?a=t:a=e*i[n-1];let s=0,o=n-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-a,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===a)return r/(n-1);let h=i[r],c=i[r+1]-h,u=(a-h)/c;return(r+u)/(n-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let n=this.getPoint(i),a=this.getPoint(r),s=t||(n.isVector2?new le:new I);return s.copy(a).sub(n).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,r=[],n=[],a=[],s=new I,o=new We;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new I)}n[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),n[0].crossVectors(r[0],s),a[0].crossVectors(r[0],n[0]);for(let d=1;d<=e;d++){if(n[d]=n[d-1].clone(),a[d]=a[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(rt(r[d-1].dot(r[d]),-1,1));n[d].applyMatrix4(o.makeRotationAxis(s,p))}a[d].crossVectors(r[d],n[d])}if(t===!0){let d=Math.acos(rt(n[0].dot(n[e]),-1,1));d/=e,r[0].dot(s.crossVectors(n[0],n[e]))>0&&(d=-d);for(let p=1;p<=e;p++)n[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),a[p].crossVectors(r[p],n[p])}return{tangents:r,normals:n,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Uh=class extends ji{constructor(e=0,t=0,i=1,r=1,n=0,a=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=n,this.aEndAngle=a,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new le){let i=t,r=Math.PI*2,n=this.aEndAngle-this.aStartAngle,a=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=r;for(;n>r;)n-=r;n<Number.EPSILON&&(a?n=0:n=r),this.aClockwise===!0&&!a&&(n===r?n=-r:n=n-r);let s=this.aStartAngle+e*n,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qm=class extends Uh{constructor(e,t,i,r,n,a){super(e,t,i,i,r,n,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let e=0,t=0,i=0,r=0;function n(a,s,o,l){e=a,t=o,i=-3*a+3*s-2*o-l,r=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,h){n(s,o,h*(o-a),h*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,h,c,u){let d=(s-a)/h-(o-a)/(h+c)+(o-s)/c,p=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,p*=c,n(s,o,d,p)},calc:function(a){let s=a*a,o=s*a;return e+t*a+i*s+r*o}}}var Hs=new I,sl=new Nh,ol=new Nh,ll=new Nh,eg=class extends ji{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,n=r.length,a=(n-(this.closed?0:1))*e,s=Math.floor(a),o=a-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/n)+1)*n:o===0&&s===n-1&&(s=n-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%n]:(Hs.subVectors(r[0],r[1]).add(r[0]),l=Hs);let c=r[s%n],u=r[(s+1)%n];if(this.closed||s+2<n?h=r[(s+2)%n]:(Hs.subVectors(r[n-1],r[n-2]).add(r[n-1]),h=Hs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),d),v=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),sl.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,p,v,g),ol.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,p,v,g),ll.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),ol.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),ll.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(sl.calc(o),ol.calc(o),ll.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $c(e,t,i,r,n){let a=(r-t)*.5,s=(n-i)*.5,o=e*e,l=e*o;return(2*i-2*r+a+s)*l+(-3*i+3*r-2*a-s)*o+a*e+i}function tg(e,t){let i=1-e;return i*i*t}function ig(e,t){return 2*(1-e)*e*t}function rg(e,t){return e*e*t}function Ca(e,t,i,r){return tg(e,t)+ig(e,i)+rg(e,r)}function ng(e,t){let i=1-e;return i*i*i*t}function ag(e,t){let i=1-e;return 3*i*i*e*t}function sg(e,t){return 3*(1-e)*e*e*t}function og(e,t){return e*e*e*t}function Ra(e,t,i,r,n){return ng(e,t)+ag(e,i)+sg(e,r)+og(e,n)}var Id=class extends ji{constructor(e=new le,t=new le,i=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new le){let i=t,r=this.v0,n=this.v1,a=this.v2,s=this.v3;return i.set(Ra(e,r.x,n.x,a.x,s.x),Ra(e,r.y,n.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lg=class extends ji{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,n=this.v1,a=this.v2,s=this.v3;return i.set(Ra(e,r.x,n.x,a.x,s.x),Ra(e,r.y,n.y,a.y,s.y),Ra(e,r.z,n.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pd=class extends ji{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hg=class extends ji{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ld=class extends ji{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,r=this.v0,n=this.v1,a=this.v2;return i.set(Ca(e,r.x,n.x,a.x),Ca(e,r.y,n.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dd=class extends ji{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,n=this.v1,a=this.v2;return i.set(Ca(e,r.x,n.x,a.x),Ca(e,r.y,n.y,a.y),Ca(e,r.z,n.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ud=class extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,r=this.points,n=(r.length-1)*e,a=Math.floor(n),s=n-a,o=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],c=r[a>r.length-3?r.length-1:a+2];return i.set($c(s,o.x,l.x,h.x,c.x),$c(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}},oo=Object.freeze({__proto__:null,ArcCurve:Qm,CatmullRomCurve3:eg,CubicBezierCurve:Id,CubicBezierCurve3:lg,EllipseCurve:Uh,LineCurve:Pd,LineCurve3:hg,QuadraticBezierCurve:Ld,QuadraticBezierCurve3:Dd,SplineCurve:Ud}),cg=class extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),n=0;for(;n<r.length;){if(r[n]>=i){let a=r[n]-i,s=this.curves[n],o=s.getLength(),l=o===0?0:1-a/o;return s.getPointAt(l,t)}n++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,n=this.curves;r<n.length;r++){let a=n[r],s=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new oo[r.type]().fromJSON(r))}return this}},Qc=class extends cg{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Pd(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let n=new Ld(this.currentPoint.clone(),new le(e,t),new le(i,r));return this.curves.push(n),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,n,a){let s=new Id(this.currentPoint.clone(),new le(e,t),new le(i,r),new le(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ud(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,n,a){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,n,a),this}absarc(e,t,i,r,n,a){return this.absellipse(e,t,i,i,r,n,a),this}ellipse(e,t,i,r,n,a,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,n,a,s,o),this}absellipse(e,t,i,r,n,a,s,o){let l=new Uh(e,t,i,r,n,a,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},po=class extends Qc{constructor(e){super(e),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Qc().fromJSON(r))}return this}};function ug(e,t,i=2){let r=t&&t.length,n=r?t[0]*i:e.length,a=Nd(e,0,n,i,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,h;if(r&&(a=gg(e,t,a,i)),e.length>80*i){o=1/0,l=1/0;let c=-1/0,u=-1/0;for(let d=i;d<n;d+=i){let p=e[d],v=e[d+1];p<o&&(o=p),v<l&&(l=v),p>c&&(c=p),v>u&&(u=v)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return ka(a,s,i,o,l,h,0),s}function Nd(e,t,i,r,n){let a;if(n===Ag(e,t,i,r)>0)for(let s=t;s<i;s+=r)a=eu(s/r|0,e[s],e[s+1],a);else for(let s=i-r;s>=t;s-=r)a=eu(s/r|0,e[s],e[s+1],a);return a&&kn(a,a.next)&&(Va(a),a=a.next),a}function $r(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(kn(i,i.next)||It(i.prev,i,i.next)===0)){if(Va(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function ka(e,t,i,r,n,a,s){if(!e)return;!s&&a&&Mg(e,r,n,a);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(a?pg(e,r,n,a):dg(e)){t.push(l.i,e.i,h.i),Va(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=fg($r(e),t),ka(e,t,i,r,n,a,2)):s===2&&mg(e,t,i,r,n,a):ka($r(e),t,i,r,n,a,1);break}}}function dg(e){let t=e.prev,i=e,r=e.next;if(It(t,i,r)>=0)return!1;let n=t.x,a=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(n,a,s),u=Math.min(o,l,h),d=Math.max(n,a,s),p=Math.max(o,l,h),v=r.next;for(;v!==t;){if(v.x>=c&&v.x<=d&&v.y>=u&&v.y<=p&&Ta(n,o,a,l,s,h,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function pg(e,t,i,r){let n=e.prev,a=e,s=e.next;if(It(n,a,s)>=0)return!1;let o=n.x,l=a.x,h=s.x,c=n.y,u=a.y,d=s.y,p=Math.min(o,l,h),v=Math.min(c,u,d),g=Math.max(o,l,h),m=Math.max(c,u,d),f=uh(p,v,t,i,r),T=uh(g,m,t,i,r),y=e.prevZ,w=e.nextZ;for(;y&&y.z>=f&&w&&w.z<=T;){if(y.x>=p&&y.x<=g&&y.y>=v&&y.y<=m&&y!==n&&y!==s&&Ta(o,c,l,u,h,d,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,w.x>=p&&w.x<=g&&w.y>=v&&w.y<=m&&w!==n&&w!==s&&Ta(o,c,l,u,h,d,w.x,w.y)&&It(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=g&&y.y>=v&&y.y<=m&&y!==n&&y!==s&&Ta(o,c,l,u,h,d,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;w&&w.z<=T;){if(w.x>=p&&w.x<=g&&w.y>=v&&w.y<=m&&w!==n&&w!==s&&Ta(o,c,l,u,h,d,w.x,w.y)&&It(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function fg(e,t){let i=e;do{let r=i.prev,n=i.next.next;!kn(r,n)&&Fd(r,i,i.next,n)&&Ha(r,n)&&Ha(n,r)&&(t.push(r.i,i.i,n.i),Va(i),Va(i.next),i=e=n),i=i.next}while(i!==e);return $r(i)}function mg(e,t,i,r,n,a){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&wg(s,o)){let l=Bd(s,o);s=$r(s,s.next),l=$r(l,l.next),ka(s,t,i,r,n,a,0),ka(l,t,i,r,n,a,0);return}o=o.next}s=s.next}while(s!==e)}function gg(e,t,i,r){let n=[];for(let a=0,s=t.length;a<s;a++){let o=t[a]*r,l=a<s-1?t[a+1]*r:e.length,h=Nd(e,o,l,r,!1);h===h.next&&(h.steiner=!0),n.push(bg(h))}n.sort(vg);for(let a=0;a<n.length;a++)i=_g(n[a],i);return i}function vg(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),n=(t.next.y-t.y)/(t.next.x-t.x);i=r-n}return i}function _g(e,t){let i=xg(e,t);if(!i)return t;let r=Bd(i,e);return $r(r,r.next),$r(i,i.next)}function xg(e,t){let i=t,r=e.x,n=e.y,a=-1/0,s;if(kn(e,i))return i;do{if(kn(e,i.next))return i.next;if(n<=i.y&&n>=i.next.y&&i.next.y!==i.y){let u=i.x+(n-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(u<=r&&u>a&&(a=u,s=i.x<i.next.x?i:i.next,u===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&Od(n<h?r:a,n,l,h,n<h?a:r,n,i.x,i.y)){let u=Math.abs(n-i.y)/(r-i.x);Ha(i,e)&&(u<c||u===c&&(i.x>s.x||i.x===s.x&&yg(s,i)))&&(s=i,c=u)}i=i.next}while(i!==o);return s}function yg(e,t){return It(e.prev,e,t.prev)<0&&It(t.next,e,e.next)<0}function Mg(e,t,i,r){let n=e;do n.z===0&&(n.z=uh(n.x,n.y,t,i,r)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==e);n.prevZ.nextZ=null,n.prevZ=null,Sg(n)}function Sg(e){let t,i=1;do{let r=e,n;e=null;let a=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,o--):(n=s,s=s.nextZ,l--),a?a.nextZ=n:e=n,n.prevZ=a,a=n;r=s}a.nextZ=null,i*=2}while(t>1);return e}function uh(e,t,i,r,n){return e=(e-i)*n|0,t=(t-r)*n|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function bg(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Od(e,t,i,r,n,a,s,o){return(n-s)*(t-o)>=(e-s)*(a-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(a-o)>=(n-s)*(r-o)}function Ta(e,t,i,r,n,a,s,o){return!(e===s&&t===o)&&Od(e,t,i,r,n,a,s,o)}function wg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Tg(e,t)&&(Ha(e,t)&&Ha(t,e)&&Eg(e,t)&&(It(e.prev,e,t.prev)||It(e,t.prev,t))||kn(e,t)&&It(e.prev,e,e.next)>0&&It(t.prev,t,t.next)>0)}function It(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function kn(e,t){return e.x===t.x&&e.y===t.y}function Fd(e,t,i,r){let n=Gs(It(e,t,i)),a=Gs(It(e,t,r)),s=Gs(It(i,r,e)),o=Gs(It(i,r,t));return!!(n!==a&&s!==o||n===0&&Vs(e,i,t)||a===0&&Vs(e,r,t)||s===0&&Vs(i,e,r)||o===0&&Vs(i,t,r))}function Vs(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Gs(e){return e>0?1:e<0?-1:0}function Tg(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Fd(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Ha(e,t){return It(e.prev,e,e.next)<0?It(e,t,e.next)>=0&&It(e,e.prev,t)>=0:It(e,t,e.prev)<0||It(e,e.next,t)<0}function Eg(e,t){let i=e,r=!1,n=(e.x+t.x)/2,a=(e.y+t.y)/2;do i.y>a!=i.next.y>a&&i.next.y!==i.y&&n<(i.next.x-i.x)*(a-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Bd(e,t){let i=dh(e.i,e.x,e.y),r=dh(t.i,t.x,t.y),n=e.next,a=t.prev;return e.next=t,t.prev=e,i.next=n,n.prev=i,r.next=i,i.prev=r,a.next=r,r.prev=a,r}function eu(e,t,i,r){let n=dh(e,t,i);return r?(n.next=r.next,n.prev=r,r.next.prev=n,r.next=n):(n.prev=n,n.next=n),n}function Va(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function dh(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ag(e,t,i,r){let n=0;for(let a=t,s=i-r;a<i;a+=r)n+=(e[s]-e[a])*(e[a+1]+e[s+1]),s=a;return n}var Cg=class{static triangulate(e,t,i=2){return ug(e,t,i)}},Zr=class zd{static area(t){let i=t.length,r=0;for(let n=i-1,a=0;a<i;n=a++)r+=t[n].x*t[a].y-t[a].x*t[n].y;return r*.5}static isClockWise(t){return zd.area(t)<0}static triangulateShape(t,i){let r=[],n=[],a=[];tu(t),iu(r,t);let s=t.length;i.forEach(tu);for(let l=0;l<i.length;l++)n.push(s),s+=i[l].length,iu(r,i[l]);let o=Cg.triangulate(r,n);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function tu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function iu(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Oh=class kd extends ct{constructor(t=new po([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,n=[],a=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new Ve(n,3)),this.setAttribute("uv",new Ve(a,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,v=i.bevelSize!==void 0?i.bevelSize:p-.1,g=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,T=i.UVGenerator!==void 0?i.UVGenerator:Rg,y,w=!1,b,S,M,A;f&&(y=f.getSpacedPoints(c),w=!0,d=!1,b=f.computeFrenetFrames(c,!1),S=new I,M=new I,A=new I),d||(m=0,p=0,v=0,g=0);let x=o.extractPoints(h),_=x.shape,R=x.holes;if(!Zr.isClockWise(_)){_=_.reverse();for(let Z=0,J=R.length;Z<J;Z++){let te=R[Z];Zr.isClockWise(te)&&(R[Z]=te.reverse())}}function D(Z){let J=10000000000000001e-36,te=Z[0];for(let j=1;j<=Z.length;j++){let me=j%Z.length,he=Z[me],ne=he.x-te.x,Xe=he.y-te.y,Ue=ne*ne+Xe*Xe,ke=Math.max(Math.abs(he.x),Math.abs(he.y),Math.abs(te.x),Math.abs(te.y)),P=J*ke*ke;if(Ue<=P){Z.splice(me,1),j--;continue}te=he}}D(_),R.forEach(D);let F=R.length,N=_;for(let Z=0;Z<F;Z++){let J=R[Z];_=_.concat(J)}function k(Z,J,te){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(J,te)}let H=_.length;function ee(Z,J,te){let j,me,he,ne=Z.x-J.x,Xe=Z.y-J.y,Ue=te.x-Z.x,ke=te.y-Z.y,P=ne*ne+Xe*Xe,E=ne*ke-Xe*Ue;if(Math.abs(E)>Number.EPSILON){let O=Math.sqrt(P),V=Math.sqrt(Ue*Ue+ke*ke),q=J.x-Xe/O,$=J.y+ne/O,Ee=te.x-ke/V,ve=te.y+Ue/V,Pe=((Ee-q)*ke-(ve-$)*Ue)/(ne*ke-Xe*Ue);j=q+ne*Pe-Z.x,me=$+Xe*Pe-Z.y;let Ne=j*j+me*me;if(Ne<=2)return new le(j,me);he=Math.sqrt(Ne/2)}else{let O=!1;ne>Number.EPSILON?Ue>Number.EPSILON&&(O=!0):ne<-Number.EPSILON?Ue<-Number.EPSILON&&(O=!0):Math.sign(Xe)===Math.sign(ke)&&(O=!0),O?(j=-Xe,me=ne,he=Math.sqrt(P)):(j=ne,me=Xe,he=Math.sqrt(P/2))}return new le(j/he,me/he)}let Y=[];for(let Z=0,J=N.length,te=J-1,j=Z+1;Z<J;Z++,te++,j++)te===J&&(te=0),j===J&&(j=0),Y[Z]=ee(N[Z],N[te],N[j]);let se=[],ue,Te=Y.concat();for(let Z=0,J=F;Z<J;Z++){let te=R[Z];ue=[];for(let j=0,me=te.length,he=me-1,ne=j+1;j<me;j++,he++,ne++)he===me&&(he=0),ne===me&&(ne=0),ue[j]=ee(te[j],te[he],te[ne]);se.push(ue),Te=Te.concat(ue)}let Ge;if(m===0)Ge=Zr.triangulateShape(N,R);else{let Z=[],J=[];for(let te=0;te<m;te++){let j=te/m,me=p*Math.cos(j*Math.PI/2),he=v*Math.sin(j*Math.PI/2)+g;for(let ne=0,Xe=N.length;ne<Xe;ne++){let Ue=k(N[ne],Y[ne],he);G(Ue.x,Ue.y,-me),j===0&&Z.push(Ue)}for(let ne=0,Xe=F;ne<Xe;ne++){let Ue=R[ne];ue=se[ne];let ke=[];for(let P=0,E=Ue.length;P<E;P++){let O=k(Ue[P],ue[P],he);G(O.x,O.y,-me),j===0&&ke.push(O)}j===0&&J.push(ke)}}Ge=Zr.triangulateShape(Z,J)}let lt=Ge.length,tt=v+g;for(let Z=0;Z<H;Z++){let J=d?k(_[Z],Te[Z],tt):_[Z];w?(M.copy(b.normals[0]).multiplyScalar(J.x),S.copy(b.binormals[0]).multiplyScalar(J.y),A.copy(y[0]).add(M).add(S),G(A.x,A.y,A.z)):G(J.x,J.y,0)}for(let Z=1;Z<=c;Z++)for(let J=0;J<H;J++){let te=d?k(_[J],Te[J],tt):_[J];w?(M.copy(b.normals[Z]).multiplyScalar(te.x),S.copy(b.binormals[Z]).multiplyScalar(te.y),A.copy(y[Z]).add(M).add(S),G(A.x,A.y,A.z)):G(te.x,te.y,u/c*Z)}for(let Z=m-1;Z>=0;Z--){let J=Z/m,te=p*Math.cos(J*Math.PI/2),j=v*Math.sin(J*Math.PI/2)+g;for(let me=0,he=N.length;me<he;me++){let ne=k(N[me],Y[me],j);G(ne.x,ne.y,u+te)}for(let me=0,he=R.length;me<he;me++){let ne=R[me];ue=se[me];for(let Xe=0,Ue=ne.length;Xe<Ue;Xe++){let ke=k(ne[Xe],ue[Xe],j);w?G(ke.x,ke.y+y[c-1].y,y[c-1].x+te):G(ke.x,ke.y,u+te)}}}Q(),pe();function Q(){let Z=n.length/3;if(d){let J=0,te=H*J;for(let j=0;j<lt;j++){let me=Ge[j];ae(me[2]+te,me[1]+te,me[0]+te)}J=c+m*2,te=H*J;for(let j=0;j<lt;j++){let me=Ge[j];ae(me[0]+te,me[1]+te,me[2]+te)}}else{for(let J=0;J<lt;J++){let te=Ge[J];ae(te[2],te[1],te[0])}for(let J=0;J<lt;J++){let te=Ge[J];ae(te[0]+H*c,te[1]+H*c,te[2]+H*c)}}r.addGroup(Z,n.length/3-Z,0)}function pe(){let Z=n.length/3,J=0;_e(N,J),J+=N.length;for(let te=0,j=R.length;te<j;te++){let me=R[te];_e(me,J),J+=me.length}r.addGroup(Z,n.length/3-Z,1)}function _e(Z,J){let te=Z.length;for(;--te>=0;){let j=te,me=te-1;me<0&&(me=Z.length-1);for(let he=0,ne=c+m*2;he<ne;he++){let Xe=H*he,Ue=H*(he+1),ke=J+j+Xe,P=J+me+Xe,E=J+me+Ue,O=J+j+Ue;xe(ke,P,E,O)}}}function G(Z,J,te){l.push(Z),l.push(J),l.push(te)}function ae(Z,J,te){de(Z),de(J),de(te);let j=n.length/3,me=T.generateTopUV(r,n,j-3,j-2,j-1);L(me[0]),L(me[1]),L(me[2])}function xe(Z,J,te,j){de(Z),de(J),de(j),de(J),de(te),de(j);let me=n.length/3,he=T.generateSideWallUV(r,n,me-6,me-3,me-2,me-1);L(he[0]),L(he[1]),L(he[3]),L(he[1]),L(he[2]),L(he[3])}function de(Z){n.push(l[Z*3+0]),n.push(l[Z*3+1]),n.push(l[Z*3+2])}function L(Z){a.push(Z.x),a.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Ig(i,r,t)}static fromJSON(t,i){let r=[];for(let a=0,s=t.shapes.length;a<s;a++){let o=i[t.shapes[a]];r.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new oo[n.type]().fromJSON(n)),new kd(r,t.options)}},Rg={generateTopUV:function(e,t,i,r,n){let a=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[n*3],c=t[n*3+1];return[new le(a,s),new le(o,l),new le(h,c)]},generateSideWallUV:function(e,t,i,r,n,a){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[n*3],p=t[n*3+1],v=t[n*3+2],g=t[a*3],m=t[a*3+1],f=t[a*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new le(s,1-l),new le(h,1-u),new le(d,1-v),new le(g,1-f)]:[new le(o,1-l),new le(c,1-u),new le(p,1-v),new le(m,1-f)]}};function Ig(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,n=e.length;r<n;r++){let a=e[r];i.shapes.push(a.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var Pg=class Hd extends ja{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,n=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Hd(t.radius,t.detail)}},Lg=class Vd extends ct{constructor(t=[new le(0,-.5),new le(.5,0),new le(0,.5)],i=12,r=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:n},i=Math.floor(i),n=rt(n,0,Math.PI*2);let a=[],s=[],o=[],l=[],h=[],c=1/i,u=new I,d=new le,p=new I,v=new I,g=new I,m=0,f=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,f=t[T+1].y-t[T].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[T+1].x-t[T].x,f=t[T+1].y-t[T].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(v)}for(let T=0;T<=i;T++){let y=r+T*c*n,w=Math.sin(y),b=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*w,u.y=t[S].y,u.z=t[S].x*b,s.push(u.x,u.y,u.z),d.x=T/i,d.y=S/(t.length-1),o.push(d.x,d.y);let M=l[3*S+0]*w,A=l[3*S+1],x=l[3*S+0]*b;h.push(M,A,x)}}for(let T=0;T<i;T++)for(let y=0;y<t.length-1;y++){let w=y+T*t.length,b=w,S=w+t.length,M=w+t.length+1,A=w+1;a.push(b,S,A),a.push(M,A,S)}this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vd(t.points,t.segments,t.phiStart,t.phiLength)}},Dg=class Gd extends ja{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,n,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Gd(t.radius,t.detail)}},Ar=class Wd extends ct{constructor(t=1,i=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:n};let a=t/2,s=i/2,o=Math.floor(r),l=Math.floor(n),h=o+1,c=l+1,u=t/o,d=i/l,p=[],v=[],g=[],m=[];for(let f=0;f<c;f++){let T=f*d-s;for(let y=0;y<h;y++){let w=y*u-a;v.push(w,-T,0),g.push(0,0,1),m.push(y/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<o;T++){let y=T+h*f,w=T+h*(f+1),b=T+1+h*(f+1),S=T+1+h*f;p.push(y,w,S),p.push(w,b,S)}this.setIndex(p),this.setAttribute("position",new Ve(v,3)),this.setAttribute("normal",new Ve(g,3)),this.setAttribute("uv",new Ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wd(t.width,t.height,t.widthSegments,t.heightSegments)}},Ug=class Xd extends ct{constructor(t=.5,i=1,r=32,n=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:n,thetaStart:a,thetaLength:s},r=Math.max(3,r),n=Math.max(1,n);let o=[],l=[],h=[],c=[],u=t,d=(i-t)/n,p=new I,v=new le;for(let g=0;g<=n;g++){for(let m=0;m<=r;m++){let f=a+m/r*s;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),v.x=(p.x/i+1)/2,v.y=(p.y/i+1)/2,c.push(v.x,v.y)}u+=d}for(let g=0;g<n;g++){let m=g*(r+1);for(let f=0;f<r;f++){let T=f+m,y=T,w=T+r+1,b=T+r+2,S=T+1;o.push(y,w,S),o.push(w,b,S)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ng=class jd extends ct{constructor(t=new po([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],n=[],a=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Ve(n,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(s,2));function h(c){let u=n.length/3,d=c.extractPoints(i),p=d.shape,v=d.holes;Zr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=v.length;m<f;m++){let T=v[m];Zr.isClockWise(T)===!0&&(v[m]=T.reverse())}let g=Zr.triangulateShape(p,v);for(let m=0,f=v.length;m<f;m++){let T=v[m];p=p.concat(T)}for(let m=0,f=p.length;m<f;m++){let T=p[m];n.push(T.x,T.y,0),a.push(0,0,1),s.push(T.x,T.y)}for(let m=0,f=g.length;m<f;m++){let T=g[m],y=T[0]+u,w=T[1]+u,b=T[2]+u;r.push(y,w,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return Og(i,t)}static fromJSON(t,i){let r=[];for(let n=0,a=t.shapes.length;n<a;n++){let s=i[t.shapes[n]];r.push(s)}return new jd(r,t.curveSegments)}};function Og(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let n=e[i];t.shapes.push(n.uuid)}else t.shapes.push(e.uuid);return t}var Yn=class qd extends ct{constructor(t=1,i=32,r=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new I,d=new I,p=[],v=[],g=[],m=[];for(let f=0;f<=r;f++){let T=[],y=f/r,w=0;f===0&&s===0?w=.5/i:f===r&&l===Math.PI&&(w=-.5/i);for(let b=0;b<=i;b++){let S=b/i;u.x=-t*Math.cos(n+S*a)*Math.sin(s+y*o),u.y=t*Math.cos(s+y*o),u.z=t*Math.sin(n+S*a)*Math.sin(s+y*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(S+w,1-y),T.push(h++)}c.push(T)}for(let f=0;f<r;f++)for(let T=0;T<i;T++){let y=c[f][T+1],w=c[f][T],b=c[f+1][T],S=c[f+1][T+1];(f!==0||s>0)&&p.push(y,w,S),(f!==r-1||l<Math.PI)&&p.push(w,b,S)}this.setIndex(p),this.setAttribute("position",new Ve(v,3)),this.setAttribute("normal",new Ve(g,3)),this.setAttribute("uv",new Ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qd(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Fg=class Yd extends ja{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,n,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Yd(t.radius,t.detail)}},Fh=class Zd extends ct{constructor(t=1,i=.4,r=12,n=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:n,arc:a},r=Math.floor(r),n=Math.floor(n);let s=[],o=[],l=[],h=[],c=new I,u=new I,d=new I;for(let p=0;p<=r;p++)for(let v=0;v<=n;v++){let g=v/n*a,m=p/r*Math.PI*2;u.x=(t+i*Math.cos(m))*Math.cos(g),u.y=(t+i*Math.cos(m))*Math.sin(g),u.z=i*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(g),c.y=t*Math.sin(g),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(v/n),h.push(p/r)}for(let p=1;p<=r;p++)for(let v=1;v<=n;v++){let g=(n+1)*p+v-1,m=(n+1)*(p-1)+v-1,f=(n+1)*(p-1)+v,T=(n+1)*p+v;s.push(g,m,T),s.push(m,f,T)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zd(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Bg=class Kd extends ct{constructor(t=1,i=.4,r=64,n=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:n,p:a,q:s},r=Math.floor(r),n=Math.floor(n);let o=[],l=[],h=[],c=[],u=new I,d=new I,p=new I,v=new I,g=new I,m=new I,f=new I;for(let y=0;y<=r;++y){let w=y/r*a*Math.PI*2;T(w,a,s,t,p),T(w+.01,a,s,t,v),m.subVectors(v,p),f.addVectors(v,p),g.crossVectors(m,f),f.crossVectors(g,m),g.normalize(),f.normalize();for(let b=0;b<=n;++b){let S=b/n*Math.PI*2,M=-i*Math.cos(S),A=i*Math.sin(S);u.x=p.x+(M*f.x+A*g.x),u.y=p.y+(M*f.y+A*g.y),u.z=p.z+(M*f.z+A*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),c.push(y/r),c.push(b/n)}}for(let y=1;y<=r;y++)for(let w=1;w<=n;w++){let b=(n+1)*(y-1)+(w-1),S=(n+1)*y+(w-1),M=(n+1)*y+w,A=(n+1)*(y-1)+w;o.push(b,S,A),o.push(S,M,A)}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(c,2));function T(y,w,b,S,M){let A=Math.cos(y),x=Math.sin(y),_=b/w*y,R=Math.cos(_);M.x=S*(2+R)*.5*A,M.y=S*(2+R)*x*.5,M.z=S*Math.sin(_)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kd(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},zg=class Jd extends ct{constructor(t=new Dd(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),i=64,r=1,n=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:n,closed:a};let s=t.computeFrenetFrames(i,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new I,l=new I,h=new le,c=new I,u=[],d=[],p=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2));function g(){for(let y=0;y<i;y++)m(y);m(a===!1?i:0),T(),f()}function m(y){c=t.getPointAt(y/i,c);let w=s.normals[y],b=s.binormals[y];for(let S=0;S<=n;S++){let M=S/n*Math.PI*2,A=Math.sin(M),x=-Math.cos(M);l.x=x*w.x+A*b.x,l.y=x*w.y+A*b.y,l.z=x*w.z+A*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let y=1;y<=i;y++)for(let w=1;w<=n;w++){let b=(n+1)*(y-1)+(w-1),S=(n+1)*y+(w-1),M=(n+1)*y+w,A=(n+1)*(y-1)+w;v.push(b,S,A),v.push(S,M,A)}}function T(){for(let y=0;y<=i;y++)for(let w=0;w<=n;w++)h.x=y/i,h.y=w/n,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Jd(new oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},kg=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new I,n=new I;if(e.index!==null){let a=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let c=o[l],u=c.start,d=c.count;for(let p=u,v=u+d;p<v;p+=3)for(let g=0;g<3;g++){let m=s.getX(p+g),f=s.getX(p+(g+1)%3);r.fromBufferAttribute(a,m),n.fromBufferAttribute(a,f),ru(r,n,i)===!0&&(t.push(r.x,r.y,r.z),t.push(n.x,n.y,n.z))}}}else{let a=e.attributes.position;for(let s=0,o=a.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,c=3*s+(l+1)%3;r.fromBufferAttribute(a,h),n.fromBufferAttribute(a,c),ru(r,n,i)===!0&&(t.push(r.x,r.y,r.z),t.push(n.x,n.y,n.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ru(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(n)===!0?!1:(i.add(r),i.add(n),!0)}var TM=Object.freeze({__proto__:null,BoxGeometry:jn,CapsuleGeometry:Km,CircleGeometry:Jm,ConeGeometry:Xa,CylinderGeometry:qn,DodecahedronGeometry:Dh,EdgesGeometry:$m,ExtrudeGeometry:Oh,IcosahedronGeometry:Pg,LatheGeometry:Lg,OctahedronGeometry:Dg,PlaneGeometry:Ar,PolyhedronGeometry:ja,RingGeometry:Ug,ShapeGeometry:Ng,SphereGeometry:Yn,TetrahedronGeometry:Fg,TorusGeometry:Fh,TorusKnotGeometry:Bg,TubeGeometry:zg,WireframeGeometry:kg});var tn=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bi=class extends tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Bh=class extends Si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hg=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vg=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ws(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Gg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Wg(e){function t(n,a){return e[n]-e[a]}let i=e.length,r=new Array(i);for(let n=0;n!==i;++n)r[n]=n;return r.sort(t),r}function nu(e,t,i){let r=e.length,n=new e.constructor(r);for(let a=0,s=0;s!==r;++a){let o=i[a]*t;for(let l=0;l!==t;++l)n[s++]=e[o+l]}return n}function $d(e,t,i,r){let n=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[n++];if(a===void 0)return;let s=a[r];if(s!==void 0)if(Array.isArray(s))do s=a[r],s!==void 0&&(t.push(a.time),i.push(...s)),a=e[n++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[r],s!==void 0&&(t.push(a.time),s.toArray(i,i.length)),a=e[n++];while(a!==void 0);else do s=a[r],s!==void 0&&(t.push(a.time),i.push(s)),a=e[n++];while(a!==void 0)}var qa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],n=t[i-1];i:{e:{let a;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(n=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=n)){let s=t[1];e<s&&(i=2,n=s);for(let o=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=n,n=t[--i-1],e>=n)break e}a=i,i=0;break t}break i}for(;i<a;){let s=i+a>>>1;e<t[s]?a=s:i=s+1}if(r=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,r)}return this.interpolate_(i,n,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,n=e*r;for(let a=0;a!==r;++a)t[a]=i[n+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xg=class extends qa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(e,t,i){let r=this.parameterPositions,n=e-2,a=e+1,s=r[n],o=r[a];if(s===void 0)switch(this.getSettings_().endingStart){case fc:n=e,s=2*t-i;break;case mc:n=r.length-2,s=t+r[n]-r[n+1];break;default:n=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case fc:a=e,o=2*i-t;break;case mc:a=1,o=i+r[1]-r[0];break;default:a=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=n*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,f=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,T=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let w=0;w!==s;++w)n[w]=m*a[h+w]+f*a[l+w]+T*a[o+w]+y*a[c+w];return n}},jg=class extends qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)n[u]=a[l+u]*c+a[o+u]*h;return n}},qg=class extends qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Oa:t=this.InterpolantFactoryMethodDiscrete;break;case Fa:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,n=0,a=r-1;for(;n!==r&&i[n]<e;)++n;for(;a!==-1&&i[a]>t;)--a;if(++a,n!==0||a!==r){n>=a&&(a=Math.max(a,1),n=a-1);let s=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==n;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(r!==void 0&&Gg(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Lo,n=e.length-1,a=1;for(let s=1;s<n;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let v=t[c+p];if(v!==t[u+p]||v!==t[d+p]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let c=s*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++a}}if(n>0){e[a]=e[n];for(let s=n*i,o=a*i,l=0;l!==i;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Fa;var Zn=class extends Fi{constructor(e,t,i){super(e,t,i)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Oa;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qd=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}};Qd.prototype.ValueTypeName="color";var Hn=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}};Hn.prototype.ValueTypeName="number";var Yg=class extends qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)Yt.slerpFlat(n,0,a,l-s,a,l,o);return n}},Vn=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Yg(this.times,this.values,this.getValueSize(),e)}};Vn.prototype.ValueTypeName="quaternion";Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends Fi{constructor(e,t,i){super(e,t,i)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Oa;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}};Gn.prototype.ValueTypeName="vector";var Zg=class{constructor(e="",t=-1,i=[],r=Of){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,s=i.length;a!==s;++a)t.push(Jg(i[a]).scale(r));let n=new this(e.name,e.duration,t,e.blendMode);return n.uuid=e.uuid,n.userData=JSON.parse(e.userData||"{}"),n}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let n=0,a=i.length;n!==a;++n)t.push(Fi.toJSON(i[n]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let n=t.length,a=[];for(let s=0;s<n;s++){let o=[],l=[];o.push((s+n-1)%n,s,(s+1)%n),l.push(0,1,0);let h=Wg(o);o=nu(o,1,h),l=nu(l,1,h),!r&&o[0]===0&&(o.push(n),l.push(l[0])),a.push(new Hn(".morphTargetInfluences["+t[s].name+"]",o,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},n=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){let l=e[s],h=l.name.match(n);if(h&&h.length>1){let c=h[1],u=r[c];u||(r[c]=u=[]),u.push(l)}}let a=[];for(let s in r)a.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,c,u,d,p){if(u.length!==0){let v=[],g=[];$d(u,v,g,d),v.length!==0&&p.push(new h(c,v,g))}},r=[],n=e.name||"default",a=e.fps||30,s=e.blendMode,o=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let c=l[h].keys;if(!(!c||c.length===0))if(c[0].morphTargets){let u={},d;for(d=0;d<c.length;d++)if(c[d].morphTargets)for(let p=0;p<c[d].morphTargets.length;p++)u[c[d].morphTargets[p]]=-1;for(let p in u){let v=[],g=[];for(let m=0;m!==c[d].morphTargets.length;++m){let f=c[d];v.push(f.time),g.push(f.morphTarget===p?1:0)}r.push(new Hn(".morphTargetInfluence["+p+"]",v,g))}o=u.length*a}else{let u=".bones["+t[h].name+"]";i(Gn,u+".position",c,"pos",r),i(Vn,u+".quaternion",c,"rot",r),i(Gn,u+".scale",c,"scl",r)}}return r.length===0?null:new this(n,o,r,s)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let n=this.tracks[i];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Kg(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hn;case"vector":case"vector2":case"vector3":case"vector4":return Gn;case"color":return Qd;case"quaternion":return Vn;case"bool":case"boolean":return Zn;case"string":return Kn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Jg(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Kg(e.type);if(e.times===void 0){let i=[],r=[];$d(e.keys,i,r,"value"),e.times=i,e.values=r}return t.parse!==void 0?t.parse(e):new t(e.name,e.times,e.values,e.interpolation)}var sr={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},$g=class{constructor(e,t,i){let r=this,n=!1,a=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){s++,n===!1&&r.onStart!==void 0&&r.onStart(h,a,s),n=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,s),a===s&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qg=new $g,Jn=class{constructor(e){this.manager=e!==void 0?e:Qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr={},e0=class extends Error{constructor(e,t){super(e),this.response=t}},ep=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=sr.get(`file:${e}`);if(n!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(n),this.manager.itemEnd(e)},0),n;if(rr[e]!==void 0){rr[e].push({onLoad:t,onProgress:i,onError:r});return}rr[e]=[],rr[e].push({onLoad:t,onProgress:i,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,o=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=rr[e],c=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,v=0,g=new ReadableStream({start(m){f();function f(){c.read().then(({done:T,value:y})=>{if(T)m.close();else{v+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let b=0,S=h.length;b<S;b++){let M=h[b];M.onProgress&&M.onProgress(w)}m.enqueue(y),f()}},T=>{m.error(T)})}}});return new Response(g)}else throw new e0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,s));case"json":return l.json();default:if(s==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(s),c=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(c);return l.arrayBuffer().then(d=>u.decode(d))}}}).then(l=>{sr.add(`file:${e}`,l);let h=rr[e];delete rr[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=rr[e];if(h===void 0)throw this.manager.itemError(e),l;delete rr[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Tn=new WeakMap,t0=class extends Jn{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=this,a=sr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0);else{let c=Tn.get(a);c===void 0&&(c=[],Tn.set(a,c)),c.push({onLoad:t,onError:r})}return a}let s=Ba("img");function o(){h(),t&&t(this);let c=Tn.get(this)||[];for(let u=0;u<c.length;u++){let d=c[u];d.onLoad&&d.onLoad(this)}Tn.delete(this),n.manager.itemEnd(e)}function l(c){h(),r&&r(c),sr.remove(`image:${e}`);let u=Tn.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(c)}Tn.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),sr.add(`image:${e}`,s),n.manager.itemStart(e),s.src=e,s}};var zh=class extends Jn{constructor(e){super(e)}load(e,t,i,r){let n=new ni,a=new t0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(s){n.image=s,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}},fo=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},tp=class extends fo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hl=new We,au=new I,su=new I,kh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;au.setFromMatrixPosition(e.matrixWorld),t.position.copy(au),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},i0=class extends kh{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Bn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,n=e.distance||t.far;(i!==t.fov||r!==t.aspect||n!==t.far)&&(t.fov=i,t.aspect=r,t.far=n,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},r0=class extends fo{constructor(e,t,i=0,r=Math.PI/3,n=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=i,this.angle=r,this.penumbra=n,this.decay=a,this.map=null,this.shadow=new i0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ou=new We,Sa=new I,cl=new I,n0=class extends kh{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,n=e.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),Sa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Sa),cl.copy(i.position),cl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(cl),i.updateMatrixWorld(),r.makeTranslation(-Sa.x,-Sa.y,-Sa.z),ou.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou,i.coordinateSystem,i.reversedDepth)}},a0=class extends fo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new n0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hh=class extends Rh{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,n=i-e,a=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},s0=class extends kh{constructor(){super(new Hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vh=class extends fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new s0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ia=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ul=new WeakMap,o0=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=this,a=sr.get(`image-bitmap:${e}`);if(a!==void 0){if(n.manager.itemStart(e),a.then){a.then(l=>{if(ul.has(a)===!0)r&&r(ul.get(a)),n.manager.itemError(e),n.manager.itemEnd(e);else return t&&t(l),n.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0),a}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(n.options,{colorSpaceConversion:"none"}))}).then(function(l){return sr.add(`image-bitmap:${e}`,l),t&&t(l),n.manager.itemEnd(e),l}).catch(function(l){r&&r(l),ul.set(o,l),sr.remove(`image-bitmap:${e}`),n.manager.itemError(e),n.manager.itemEnd(e)});sr.add(`image-bitmap:${e}`,o),n.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var EM=new We,AM=new We,CM=new We;var l0=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var RM=new I,IM=new Yt,PM=new I,LM=new I,DM=new I;var UM=new I,NM=new Yt,OM=new I,FM=new I;var Gh="\\[\\]\\.:\\/",h0=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",c0="[^"+Gh.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",Wh),d0=/(WCOD+)?/.source.replace("WCOD",c0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),f0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),m0=new RegExp("^"+u0+d0+p0+f0+"$"),g0=["material","materials","bones","map"],v0=class{constructor(e,t,i){let r=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,n=i.length;r!==n;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class Cn{constructor(t,i,r){this.path=i,this.parsedPath=r||Cn.parseTrackName(i),this.node=Cn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Cn.Composite(t,i,r):new Cn(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(t){let i=m0.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},n=r.nodeName&&r.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=r.nodeName.substring(n+1);g0.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,n),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},n=r(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)t[i++]=r[n]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,n=i.propertyName,a=i.propertyIndex;if(t||(t=Cn.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[n];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=v0;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var zM=new We;var kM=new le;var HM=new I,VM=new I,GM=new I,WM=new I,XM=new I,jM=new I,qM=new I;var YM=new I;var ZM=new I,KM=new We,JM=new We;var $M=new I,QM=new Be,eS=new Be;var tS=new I,iS=new I,rS=new I;var nS=new I,aS=new Rh;var sS=new Oi;var oS=new I;function lu(e,t,i,r){let n=_0(r);switch(i){case Xu:return e*t;case Sh:return e*t/n.components*n.byteLength;case bh:return e*t/n.components*n.byteLength;case qu:return e*t*2/n.components*n.byteLength;case wh:return e*t*2/n.components*n.byteLength;case ju:return e*t*3/n.components*n.byteLength;case yi:return e*t*4/n.components*n.byteLength;case Th:return e*t*4/n.components*n.byteLength;case Zs:case Ks:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Js:case $s:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Ul:return Math.max(e,16)*Math.max(t,8)/4;case Pl:case Dl:return Math.max(e,8)*Math.max(t,8)/2;case Nl:case Ol:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Fl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case $l:case Ql:case eh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case th:case ih:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rh:case nh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function _0(e){switch(e){case Xi:case Hu:return{byteLength:1,components:1};case La:case Vu:case Ga:return{byteLength:2,components:1};case yh:case Mh:return{byteLength:2,components:4};case Kr:case xh:case Ui:return{byteLength:4,components:1};case Gu:case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ip(){let e=null,t=!1,i=null,r=null;function n(a,s){i(a,s),r=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){i=a},setContext:function(a){e=a}}}function x0(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];e.bufferSubData(h,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:n,remove:a,update:s}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,G0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,W0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,X0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ov=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,dv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,_v=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rv=`#if defined( USE_POINTS_UV )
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
#endif`,Iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,r_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,n_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,a_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,o_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,h_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y_=`uniform sampler2D t2D;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,A_=`#define DISTANCE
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
}`,C_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`uniform float scale;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,U_=`uniform vec3 diffuse;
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
}`,N_=`#define LAMBERT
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
}`,O_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,F_=`#define MATCAP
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
}`,B_=`#define MATCAP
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
}`,z_=`#define NORMAL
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
}`,k_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H_=`#define PHONG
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
}`,V_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,G_=`#define STANDARD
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
}`,W_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,X_=`#define TOON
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
}`,j_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,q_=`uniform float size;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,K_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,J_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:y0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:b0,alphatest_fragment:w0,alphatest_pars_fragment:T0,aomap_fragment:E0,aomap_pars_fragment:A0,batching_pars_vertex:C0,batching_vertex:R0,begin_vertex:I0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:U0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:B0,color_fragment:z0,color_pars_fragment:k0,color_pars_vertex:H0,color_vertex:V0,common:G0,cube_uv_reflection_fragment:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:j0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:Z0,colorspace_fragment:K0,colorspace_pars_fragment:J0,envmap_fragment:$0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:ev,envmap_pars_vertex:tv,envmap_physical_pars_fragment:dv,envmap_vertex:iv,fog_vertex:rv,fog_pars_vertex:nv,fog_fragment:av,fog_pars_fragment:sv,gradientmap_pars_fragment:ov,lightmap_pars_fragment:lv,lights_lambert_fragment:hv,lights_lambert_pars_fragment:cv,lights_pars_begin:uv,lights_toon_fragment:pv,lights_toon_pars_fragment:fv,lights_phong_fragment:mv,lights_phong_pars_fragment:gv,lights_physical_fragment:vv,lights_physical_pars_fragment:_v,lights_fragment_begin:xv,lights_fragment_maps:yv,lights_fragment_end:Mv,logdepthbuf_fragment:Sv,logdepthbuf_pars_fragment:bv,logdepthbuf_pars_vertex:wv,logdepthbuf_vertex:Tv,map_fragment:Ev,map_pars_fragment:Av,map_particle_fragment:Cv,map_particle_pars_fragment:Rv,metalnessmap_fragment:Iv,metalnessmap_pars_fragment:Pv,morphinstance_vertex:Lv,morphcolor_vertex:Dv,morphnormal_vertex:Uv,morphtarget_pars_vertex:Nv,morphtarget_vertex:Ov,normal_fragment_begin:Fv,normal_fragment_maps:Bv,normal_pars_fragment:zv,normal_pars_vertex:kv,normal_vertex:Hv,normalmap_pars_fragment:Vv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Wv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:jv,opaque_fragment:qv,packing:Yv,premultiplied_alpha_fragment:Zv,project_vertex:Kv,dithering_fragment:Jv,dithering_pars_fragment:$v,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:i_,shadowmap_vertex:r_,shadowmask_pars_fragment:n_,skinbase_vertex:a_,skinning_pars_vertex:s_,skinning_vertex:o_,skinnormal_vertex:l_,specularmap_fragment:h_,specularmap_pars_fragment:c_,tonemapping_fragment:u_,tonemapping_pars_fragment:d_,transmission_fragment:p_,transmission_pars_fragment:f_,uv_pars_fragment:m_,uv_pars_vertex:g_,uv_vertex:v_,worldpos_vertex:__,background_vert:x_,background_frag:y_,backgroundCube_vert:M_,backgroundCube_frag:S_,cube_vert:b_,cube_frag:w_,depth_vert:T_,depth_frag:E_,distanceRGBA_vert:A_,distanceRGBA_frag:C_,equirect_vert:R_,equirect_frag:I_,linedashed_vert:P_,linedashed_frag:L_,meshbasic_vert:D_,meshbasic_frag:U_,meshlambert_vert:N_,meshlambert_frag:O_,meshmatcap_vert:F_,meshmatcap_frag:B_,meshnormal_vert:z_,meshnormal_frag:k_,meshphong_vert:H_,meshphong_frag:V_,meshphysical_vert:G_,meshphysical_frag:W_,meshtoon_vert:X_,meshtoon_frag:j_,points_vert:q_,points_frag:Y_,shadow_vert:Z_,shadow_frag:K_,sprite_vert:J_,sprite_frag:$_},be={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Wi={basic:{uniforms:ti([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:ti([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Be(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:ti([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:ti([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:ti([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Be(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:ti([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:ti([be.points,be.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:ti([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:ti([be.common,be.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:ti([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:ti([be.sprite,be.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:ti([be.common,be.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:ti([be.lights,be.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Wi.physical={uniforms:ti([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Xs={r:0,b:0,g:0},Hr=new ai,Q_=new We;function ex(e,t,i,r,n,a,s){let o=new Be(0),l=a===!0?0:1,h,c,u=null,d=0,p=null;function v(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?i:t).get(w)),w}function g(y){let w=!1,b=v(y);b===null?f(o,l):b&&b.isColor&&(f(b,1),w=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?r.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||w)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(y,w){let b=v(w);b&&(b.isCubeTexture||b.mapping===lo)?(c===void 0&&(c=new wt(new jn(1,1,1),new Er({name:"BackgroundCubeMaterial",uniforms:zn(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Hr.copy(w.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(Hr)),c.material.toneMapped=ht.getTransfer(b.colorSpace)!==gt,(u!==b||d!==b.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,p=e.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new wt(new Ar(2,2),new Er({name:"BackgroundMaterial",uniforms:zn(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=ht.getTransfer(b.colorSpace)!==gt,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,p=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function f(y,w){y.getRGB(Xs,hd(e)),r.buffers.color.setClear(Xs.r,Xs.g,Xs.b,w,s)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),l=w,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:g,addToRenderList:m,dispose:T}}function tx(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},n=d(null),a=n,s=!1;function o(_,R,D,F,N){let k=!1,H=u(F,D,R);a!==H&&(a=H,h(a.object)),k=p(_,F,D,N),k&&v(_,F,D,N),N!==null&&t.update(N,e.ELEMENT_ARRAY_BUFFER),(k||s)&&(s=!1,w(_,R,D,F),N!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return e.createVertexArray()}function h(_){return e.bindVertexArray(_)}function c(_){return e.deleteVertexArray(_)}function u(_,R,D){let F=D.wireframe===!0,N=r[_.id];N===void 0&&(N={},r[_.id]=N);let k=N[R.id];k===void 0&&(k={},N[R.id]=k);let H=k[F];return H===void 0&&(H=d(l()),k[F]=H),H}function d(_){let R=[],D=[],F=[];for(let N=0;N<i;N++)R[N]=0,D[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:F,object:_,attributes:{},index:null}}function p(_,R,D,F){let N=a.attributes,k=R.attributes,H=0,ee=D.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let se=N[Y],ue=k[Y];if(ue===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor)),se===void 0||se.attribute!==ue||ue&&se.data!==ue.data)return!0;H++}return a.attributesNum!==H||a.index!==F}function v(_,R,D,F){let N={},k=R.attributes,H=0,ee=D.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let se=k[Y];se===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(se=_.instanceColor));let ue={};ue.attribute=se,se&&se.data&&(ue.data=se.data),N[Y]=ue,H++}a.attributes=N,a.attributesNum=H,a.index=F}function g(){let _=a.newAttributes;for(let R=0,D=_.length;R<D;R++)_[R]=0}function m(_){f(_,0)}function f(_,R){let D=a.newAttributes,F=a.enabledAttributes,N=a.attributeDivisors;D[_]=1,F[_]===0&&(e.enableVertexAttribArray(_),F[_]=1),N[_]!==R&&(e.vertexAttribDivisor(_,R),N[_]=R)}function T(){let _=a.newAttributes,R=a.enabledAttributes;for(let D=0,F=R.length;D<F;D++)R[D]!==_[D]&&(e.disableVertexAttribArray(D),R[D]=0)}function y(_,R,D,F,N,k,H){H===!0?e.vertexAttribIPointer(_,R,D,N,k):e.vertexAttribPointer(_,R,D,F,N,k)}function w(_,R,D,F){g();let N=F.attributes,k=D.getAttributes(),H=R.defaultAttributeValues;for(let ee in k){let Y=k[ee];if(Y.location>=0){let se=N[ee];if(se===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),se!==void 0){let ue=se.normalized,Te=se.itemSize,Ge=t.get(se);if(Ge===void 0)continue;let lt=Ge.buffer,tt=Ge.type,Q=Ge.bytesPerElement,pe=tt===e.INT||tt===e.UNSIGNED_INT||se.gpuType===xh;if(se.isInterleavedBufferAttribute){let _e=se.data,G=_e.stride,ae=se.offset;if(_e.isInstancedInterleavedBuffer){for(let xe=0;xe<Y.locationSize;xe++)f(Y.location+xe,_e.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let xe=0;xe<Y.locationSize;xe++)m(Y.location+xe);e.bindBuffer(e.ARRAY_BUFFER,lt);for(let xe=0;xe<Y.locationSize;xe++)y(Y.location+xe,Te/Y.locationSize,tt,ue,G*Q,(ae+Te/Y.locationSize*xe)*Q,pe)}else{if(se.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)f(Y.location+_e,se.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let _e=0;_e<Y.locationSize;_e++)m(Y.location+_e);e.bindBuffer(e.ARRAY_BUFFER,lt);for(let _e=0;_e<Y.locationSize;_e++)y(Y.location+_e,Te/Y.locationSize,tt,ue,Te*Q,Te/Y.locationSize*_e*Q,pe)}}else if(H!==void 0){let ue=H[ee];if(ue!==void 0)switch(ue.length){case 2:e.vertexAttrib2fv(Y.location,ue);break;case 3:e.vertexAttrib3fv(Y.location,ue);break;case 4:e.vertexAttrib4fv(Y.location,ue);break;default:e.vertexAttrib1fv(Y.location,ue)}}}}T()}function b(){A();for(let _ in r){let R=r[_];for(let D in R){let F=R[D];for(let N in F)c(F[N].object),delete F[N];delete R[D]}delete r[_]}}function S(_){if(r[_.id]===void 0)return;let R=r[_.id];for(let D in R){let F=R[D];for(let N in F)c(F[N].object),delete F[N];delete R[D]}delete r[_.id]}function M(_){for(let R in r){let D=r[R];if(D[_.id]===void 0)continue;let F=D[_.id];for(let N in F)c(F[N].object),delete F[N];delete D[_.id]}}function A(){x(),s=!0,a!==n&&(a=n,h(a.object))}function x(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:x,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:M,initAttributes:g,enableAttribute:m,disableUnusedAttributes:T}}function ix(e,t,i){let r;function n(h){r=h}function a(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(r,h,c,u),i.update(c,r,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];i.update(d,r,1)}function l(h,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)s(h[v],c[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(r,h,0,c,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=c[g]*d[g];i.update(v,r,1)}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function rx(e,t,i,r){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(M){return!(M!==yi&&r.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let A=M===Ga&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Xi&&r.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Ui&&!A)}function l(M){if(M==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=v>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:b,maxSamples:S}}function nx(e){let t=this,i=null,r=0,n=!1,a=!1,s=new Wr,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||n;return n=d,r=u.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,p){let v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!n||v===null||v.length===0||a&&!m)a?c(null):h();else{let T=a?0:r,y=T*4,w=f.clippingState||null;l.value=w,w=c(v,d,y,p);for(let b=0;b!==y;++b)w[b]=i[b];f.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,p,v){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,v!==!0||m===null){let f=p+g*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,w=p;y!==g;++y,w+=4)s.copy(u[y]).applyMatrix4(T,o),s.normal.toArray(m,w),m[w+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function ax(e){let t=new WeakMap;function i(s,o){return o===Pa?s.mapping=On:o===Il&&(s.mapping=Fn),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===Pa||o===Il)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Om(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",n),i(h.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Rn=4,hu=[.125,.215,.35,.446,.526,.582],Yr=20,dl=new Hh,cu=new Be,pl=null,fl=0,ml=0,gl=!1,Xr=(1+Math.sqrt(5))/2,En=1/Xr,uu=[new I(-Xr,En,0),new I(Xr,En,0),new I(-En,0,Xr),new I(En,0,Xr),new I(0,Xr,-En),new I(0,Xr,En),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],sx=new I,du=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){let{size:a=256,position:s=sx}=n;pl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pl,fl,ml),this._renderer.xr.enabled=gl,e.scissorTest=!1,js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===On||e.mapping===Fn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Ga,format:yi,colorSpace:ri,depthBuffer:!1},r=pu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(e,t,i);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(n)),this._blurMaterial=lx(n,e,t)}return r}_compileMaterial(e){let t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,dl)}_sceneToCubeUV(e,t,i,r,n){let a=new qt(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,c=l.toneMapping;l.getClearColor(cu),l.toneMapping=wr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let u=new oi({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),d=new wt(new jn,u),p=!1,v=e.background;v?v.isColor&&(u.color.copy(v),e.background=null,p=!0):(u.color.copy(cu),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(a.up.set(0,s[g],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x+o[g],n.y,n.z)):m===1?(a.up.set(0,0,s[g]),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y+o[g],n.z)):(a.up.set(0,s[g],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y,n.z+o[g]));let f=this._cubeSize;js(r,m*f,g>2?f:0,f,f),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=c,l.autoClear=h,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===On||e.mapping===Fn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());let n=r?this._cubemapMaterial:this._equirectMaterial,a=new wt(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;js(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,dl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let n=1;n<r;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=uu[(r-n-1)%uu.length];this._blur(e,n-1,n,a,s)}t.autoClear=i}_blur(e,t,i,r,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new wt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(n)?Math.PI/(2*d):2*Math.PI/(2*Yr-1),v=n/p,g=isFinite(n)?1+Math.floor(h*v):Yr;g>Yr&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yr}`);let m=[],f=0;for(let S=0;S<Yr;++S){let M=S/v,A=Math.exp(-M*M/2);m.push(A),S===0?f+=A:S<g&&(f+=2*A)}for(let S=0;S<m.length;S++)m[S]=m[S]/f;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:T}=this;u.dTheta.value=p,u.mipInt.value=T-i;let y=this._sizeLods[r],w=3*y*(r>T-Rn?r-T+Rn:0),b=4*(this._cubeSize-y);js(t,w,b,3*y,2*y),o.setRenderTarget(t),o.render(c,dl)}};function ox(e){let t=[],i=[],r=[],n=e,a=e-Rn+1+hu.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);i.push(o);let l=1/o;s>e-Rn?l=hu[s-e+Rn-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,v=6,g=3,m=2,f=1,T=new Float32Array(g*v*p),y=new Float32Array(m*v*p),w=new Float32Array(f*v*p);for(let S=0;S<p;S++){let M=S%3*2/3-1,A=S>2?0:-1,x=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];T.set(x,g*v*S),y.set(d,m*v*S);let _=[S,S,S,S,S,S];w.set(_,f*v*S)}let b=new ct;b.setAttribute("position",new Vt(T,g)),b.setAttribute("uv",new Vt(y,m)),b.setAttribute("faceIndex",new Vt(w,f)),t.push(b),n>Rn&&n--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function pu(e,t,i){let r=new Jr(e,t,i);return r.texture.mapping=lo,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function js(e,t,i,r,n){e.viewport.set(t,i,r,n),e.scissor.set(t,i,r,n)}function lx(e,t,i){let r=new Float32Array(Yr),n=new I(0,1,0);return new Er({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function fu(){return new Er({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function mu(){return new Er({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function Xh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hx(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===Pa||l===Il,c=l===On||l===Fn;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new du(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&n(p)?(i===null&&(i=new du(e)),u=h?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function n(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function a(o){let l=o.target;l.removeEventListener("dispose",a);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function cx(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let n;switch(r){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(r)}return t[r]=n,n}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let n=i(r);return n===null&&za("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function ux(e,t,i,r){let n={},a=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",s),delete n[d.id];let p=a.get(d);p&&(t.remove(p),a.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",s),n[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],e.ARRAY_BUFFER)}function h(u){let d=[],p=u.index,v=u.attributes.position,g=0;if(p!==null){let T=p.array;g=p.version;for(let y=0,w=T.length;y<w;y+=3){let b=T[y+0],S=T[y+1],M=T[y+2];d.push(b,S,S,M,M,b)}}else if(v!==void 0){let T=v.array;g=v.version;for(let y=0,w=T.length/3-1;y<w;y+=3){let b=y+0,S=y+1,M=y+2;d.push(b,S,S,M,M,b)}}else return;let m=new(Qu(d)?sd:ad)(d,1);m.version=g;let f=a.get(u);f&&t.remove(f),a.set(u,m)}function c(u){let d=a.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function dx(e,t,i){let r;function n(d){r=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,p){e.drawElements(r,p,a,d*s),i.update(p,r,1)}function h(d,p,v){v!==0&&(e.drawElementsInstanced(r,p,a,d*s,v),i.update(p,r,v))}function c(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,a,d,0,v);let g=0;for(let m=0;m<v;m++)g+=p[m];i.update(g,r,1)}function u(d,p,v,g){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/s,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(r,p,0,a,d,0,g,0,v);let f=0;for(let T=0;T<v;T++)f+=p[T]*g[T];i.update(f,r,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function px(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(a/3);break;case e.LINES:i.lines+=o*(a/2);break;case e.LINE_STRIP:i.lines+=o*(a-1);break;case e.LINE_LOOP:i.lines+=o*a;break;case e.POINTS:i.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:n,update:r}}function fx(e,t,i){let r=new WeakMap,n=new ft;function a(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let p=function(){A.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;v===!0&&(w=1),g===!0&&(w=2),m===!0&&(w=3);let b=o.attributes.position.count*w,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*S*4*u),A=new td(M,b,S,u);A.type=Ui,A.needsUpdate=!0;let x=w*4;for(let _=0;_<u;_++){let R=f[_],D=T[_],F=y[_],N=b*S*4*_;for(let k=0;k<R.count;k++){let H=k*x;v===!0&&(n.fromBufferAttribute(R,k),M[N+H+0]=n.x,M[N+H+1]=n.y,M[N+H+2]=n.z,M[N+H+3]=0),g===!0&&(n.fromBufferAttribute(D,k),M[N+H+4]=n.x,M[N+H+5]=n.y,M[N+H+6]=n.z,M[N+H+7]=0),m===!0&&(n.fromBufferAttribute(F,k),M[N+H+8]=n.x,M[N+H+9]=n.y,M[N+H+10]=n.z,M[N+H+11]=F.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new le(b,S)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let g=0;g<h.length;g++)p+=h[g];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:a}}function mx(e,t,i,r){let n=new WeakMap;function a(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==h&&(d.update(),n.set(d,h))}return u}function s(){n=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:a,dispose:s}}var rp=new ni,gu=new Sd(1,1),np=new td,ap=new _m,sp=new cd,vu=[],_u=[],xu=new Float32Array(16),yu=new Float32Array(9),Mu=new Float32Array(4);function $n(e,t,i){let r=e[0];if(r<=0||r>0)return e;let n=t*i,a=vu[n];if(a===void 0&&(a=new Float32Array(n),vu[n]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(a,o)}return a}function zt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function kt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function mo(e,t){let i=_u[t];i===void 0&&(i=new Int32Array(t),_u[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function gx(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function vx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zt(i,t))return;e.uniform2fv(this.addr,t),kt(i,t)}}function _x(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(zt(i,t))return;e.uniform3fv(this.addr,t),kt(i,t)}}function xx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zt(i,t))return;e.uniform4fv(this.addr,t),kt(i,t)}}function yx(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(zt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),kt(i,t)}else{if(zt(i,r))return;Mu.set(r),e.uniformMatrix2fv(this.addr,!1,Mu),kt(i,r)}}function Mx(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(zt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),kt(i,t)}else{if(zt(i,r))return;yu.set(r),e.uniformMatrix3fv(this.addr,!1,yu),kt(i,r)}}function Sx(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(zt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),kt(i,t)}else{if(zt(i,r))return;xu.set(r),e.uniformMatrix4fv(this.addr,!1,xu),kt(i,r)}}function bx(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function wx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zt(i,t))return;e.uniform2iv(this.addr,t),kt(i,t)}}function Tx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(zt(i,t))return;e.uniform3iv(this.addr,t),kt(i,t)}}function Ex(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zt(i,t))return;e.uniform4iv(this.addr,t),kt(i,t)}}function Ax(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Cx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zt(i,t))return;e.uniform2uiv(this.addr,t),kt(i,t)}}function Rx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(zt(i,t))return;e.uniform3uiv(this.addr,t),kt(i,t)}}function Ix(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zt(i,t))return;e.uniform4uiv(this.addr,t),kt(i,t)}}function Px(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n);let a;this.type===e.SAMPLER_2D_SHADOW?(gu.compareFunction=Zu,a=gu):a=rp,i.setTexture2D(t||a,n)}function Lx(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture3D(t||ap,n)}function Dx(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTextureCube(t||sp,n)}function Ux(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture2DArray(t||np,n)}function Nx(e){switch(e){case 5126:return gx;case 35664:return vx;case 35665:return _x;case 35666:return xx;case 35674:return yx;case 35675:return Mx;case 35676:return Sx;case 5124:case 35670:return bx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ex;case 5125:return Ax;case 36294:return Cx;case 36295:return Rx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Ux}}function Ox(e,t){e.uniform1fv(this.addr,t)}function Fx(e,t){let i=$n(t,this.size,2);e.uniform2fv(this.addr,i)}function Bx(e,t){let i=$n(t,this.size,3);e.uniform3fv(this.addr,i)}function zx(e,t){let i=$n(t,this.size,4);e.uniform4fv(this.addr,i)}function kx(e,t){let i=$n(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Hx(e,t){let i=$n(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Vx(e,t){let i=$n(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Gx(e,t){e.uniform1iv(this.addr,t)}function Wx(e,t){e.uniform2iv(this.addr,t)}function Xx(e,t){e.uniform3iv(this.addr,t)}function jx(e,t){e.uniform4iv(this.addr,t)}function qx(e,t){e.uniform1uiv(this.addr,t)}function Yx(e,t){e.uniform2uiv(this.addr,t)}function Zx(e,t){e.uniform3uiv(this.addr,t)}function Kx(e,t){e.uniform4uiv(this.addr,t)}function Jx(e,t,i){let r=this.cache,n=t.length,a=mo(i,n);zt(r,a)||(e.uniform1iv(this.addr,a),kt(r,a));for(let s=0;s!==n;++s)i.setTexture2D(t[s]||rp,a[s])}function $x(e,t,i){let r=this.cache,n=t.length,a=mo(i,n);zt(r,a)||(e.uniform1iv(this.addr,a),kt(r,a));for(let s=0;s!==n;++s)i.setTexture3D(t[s]||ap,a[s])}function Qx(e,t,i){let r=this.cache,n=t.length,a=mo(i,n);zt(r,a)||(e.uniform1iv(this.addr,a),kt(r,a));for(let s=0;s!==n;++s)i.setTextureCube(t[s]||sp,a[s])}function ey(e,t,i){let r=this.cache,n=t.length,a=mo(i,n);zt(r,a)||(e.uniform1iv(this.addr,a),kt(r,a));for(let s=0;s!==n;++s)i.setTexture2DArray(t[s]||np,a[s])}function ty(e){switch(e){case 5126:return Ox;case 35664:return Fx;case 35665:return Bx;case 35666:return zx;case 35674:return kx;case 35675:return Hx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return jx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return ey}}var iy=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Nx(t.type)}},ry=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ty(t.type)}},ny=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let n=0,a=r.length;n!==a;++n){let s=r[n];s.setValue(e,t[s.id],i)}}},vl=/(\w+)(\])?(\[|\.)?/g;function Su(e,t){e.seq.push(t),e.map[t.id]=t}function ay(e,t,i){let r=e.name,n=r.length;for(vl.lastIndex=0;;){let a=vl.exec(r),s=vl.lastIndex,o=a[1],l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===n){Su(i,h===void 0?new iy(o,e,t):new ry(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new ny(o),Su(i,c)),i=c}}}var to=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);ay(n,a,this)}}setValue(e,t,i,r){let n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,n=e.length;r!==n;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function bu(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var sy=37297,oy=0;function ly(e,t){let i=e.split(`
`),r=[],n=Math.max(t-6,0),a=Math.min(t+6,i.length);for(let s=n;s<a;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var wu=new at;function hy(e){ht._getMatrix(wu,ht.workingColorSpace,e);let t=`mat3( ${wu.elements.map(i=>i.toFixed(4))} )`;switch(ht.getTransfer(e)){case ro:return[t,"LinearTransferOETF"];case gt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Tu(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(r&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return i.toUpperCase()+`

`+n+`

`+ly(e.getShaderSource(t),s)}else return n}function cy(e,t){let i=hy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function uy(e,t){let i;switch(t){case Rf:i="Linear";break;case If:i="Reinhard";break;case Pf:i="Cineon";break;case _h:i="ACESFilmic";break;case Df:i="AgX";break;case Uf:i="Neutral";break;case Lf:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var qs=new I;function dy(){ht.getLuminanceCoefficients(qs);let e=qs.x.toFixed(4),t=qs.y.toFixed(4),i=qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function fy(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function my(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),i[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Ea(e){return e!==""}function Eu(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Au(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(e){return e.replace(gy,_y)}var vy=new Map;function _y(e,t){let i=it[t];if(i===void 0){let r=vy.get(t);if(r!==void 0)i=it[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return ph(i)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(e){return e.replace(xy,yy)}function yy(e,t,i,r){let n="";for(let a=parseInt(t);a<parseInt(i);a++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Ru(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function My(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===gh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===nr&&(t="SHADOWMAP_TYPE_VSM"),t}function Sy(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case On:case Fn:t="ENVMAP_TYPE_CUBE";break;case lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function by(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Fn&&(t="ENVMAP_MODE_REFRACTION"),t}function wy(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Af:t="ENVMAP_BLENDING_MIX";break;case Cf:t="ENVMAP_BLENDING_ADD";break}return t}function Ty(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function Ey(e,t,i,r){let n=e.getContext(),a=i.defines,s=i.vertexShader,o=i.fragmentShader,l=My(i),h=Sy(i),c=by(i),u=wy(i),d=Ty(i),p=py(i),v=fy(a),g=n.createProgram(),m,f,T=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Ea).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Ea).join(`
`),f.length>0&&(f+=`
`)):(m=[Ru(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),f=[Ru(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==wr?"#define TONE_MAPPING":"",i.toneMapping!==wr?it.tonemapping_pars_fragment:"",i.toneMapping!==wr?uy("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,cy("linearToOutputTexel",i.outputColorSpace),dy(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ea).join(`
`)),s=ph(s),s=Eu(s,i),s=Au(s,i),o=ph(o),o=Eu(o,i),o=Au(o,i),s=Cu(s),o=Cu(o),i.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",i.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=T+m+s,w=T+f+o,b=bu(n,n.VERTEX_SHADER,y),S=bu(n,n.FRAGMENT_SHADER,w);n.attachShader(g,b),n.attachShader(g,S),i.index0AttributeName!==void 0?n.bindAttribLocation(g,0,i.index0AttributeName):i.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function M(R){if(e.debug.checkShaderErrors){let D=n.getProgramInfoLog(g)||"",F=n.getShaderInfoLog(b)||"",N=n.getShaderInfoLog(S)||"",k=D.trim(),H=F.trim(),ee=N.trim(),Y=!0,se=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(Y=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,g,b,S);else{let ue=Tu(n,b,"vertex"),Te=Tu(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+ue+`
`+Te)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||ee==="")&&(se=!1);se&&(R.diagnostics={runnable:Y,programLog:k,vertexShader:{log:H,prefix:m},fragmentShader:{log:ee,prefix:f}})}n.deleteShader(b),n.deleteShader(S),A=new to(n,g),x=my(n,g)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let x;this.getAttributes=function(){return x===void 0&&M(this),x};let _=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(g,sy)),_},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=oy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var Ay=0,Cy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ry(e),t.set(e,i)),i}},Ry=class{constructor(e){this.id=Ay++,this.code=e,this.usedTimes=0}};function Iy(e,t,i,r,n,a,s){let o=new rd,l=new Cy,h=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return h.add(x),x===0?"uv":`uv${x}`}function m(x,_,R,D,F){let N=D.fog,k=F.geometry,H=x.isMeshStandardMaterial?D.environment:null,ee=(x.isMeshStandardMaterial?i:t).get(x.envMap||H),Y=ee&&ee.mapping===lo?ee.image.height:null,se=v[x.type];x.precision!==null&&(p=n.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let ue=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Te=ue!==void 0?ue.length:0,Ge=0;k.morphAttributes.position!==void 0&&(Ge=1),k.morphAttributes.normal!==void 0&&(Ge=2),k.morphAttributes.color!==void 0&&(Ge=3);let lt,tt,Q,pe;if(se){let K=Wi[se];lt=K.vertexShader,tt=K.fragmentShader}else lt=x.vertexShader,tt=x.fragmentShader,l.update(x),Q=l.getVertexShaderID(x),pe=l.getFragmentShaderID(x);let _e=e.getRenderTarget(),G=e.state.buffers.depth.getReversed(),ae=F.isInstancedMesh===!0,xe=F.isBatchedMesh===!0,de=!!x.map,L=!!x.matcap,Z=!!ee,J=!!x.aoMap,te=!!x.lightMap,j=!!x.bumpMap,me=!!x.normalMap,he=!!x.displacementMap,ne=!!x.emissiveMap,Xe=!!x.metalnessMap,Ue=!!x.roughnessMap,ke=x.anisotropy>0,P=x.clearcoat>0,E=x.dispersion>0,O=x.iridescence>0,V=x.sheen>0,q=x.transmission>0,$=ke&&!!x.anisotropyMap,Ee=P&&!!x.clearcoatMap,ve=P&&!!x.clearcoatNormalMap,Pe=P&&!!x.clearcoatRoughnessMap,Ne=O&&!!x.iridescenceMap,fe=O&&!!x.iridescenceThicknessMap,ye=V&&!!x.sheenColorMap,He=V&&!!x.sheenRoughnessMap,Oe=!!x.specularMap,Me=!!x.specularColorMap,nt=!!x.specularIntensityMap,U=q&&!!x.transmissionMap,Se=q&&!!x.thicknessMap,ge=!!x.gradientMap,Le=!!x.alphaMap,ce=x.alphaTest>0,re=!!x.alphaHash,Ie=!!x.extensions,ze=wr;x.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(ze=e.toneMapping);let _t={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:lt,fragmentShader:tt,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:xe,batchingColor:xe&&F._colorsTexture!==null,instancing:ae,instancingColor:ae&&F.instanceColor!==null,instancingMorph:ae&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_e===null?e.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ri,alphaToCoverage:!!x.alphaToCoverage,map:de,matcap:L,envMap:Z,envMapMode:Z&&ee.mapping,envMapCubeUVHeight:Y,aoMap:J,lightMap:te,bumpMap:j,normalMap:me,displacementMap:d&&he,emissiveMap:ne,normalMapObjectSpace:me&&x.normalMapType===kf,normalMapTangentSpace:me&&x.normalMapType===Eh,metalnessMap:Xe,roughnessMap:Ue,anisotropy:ke,anisotropyMap:$,clearcoat:P,clearcoatMap:Ee,clearcoatNormalMap:ve,clearcoatRoughnessMap:Pe,dispersion:E,iridescence:O,iridescenceMap:Ne,iridescenceThicknessMap:fe,sheen:V,sheenColorMap:ye,sheenRoughnessMap:He,specularMap:Oe,specularColorMap:Me,specularIntensityMap:nt,transmission:q,transmissionMap:U,thicknessMap:Se,gradientMap:ge,opaque:x.transparent===!1&&x.blending===In&&x.alphaToCoverage===!1,alphaMap:Le,alphaTest:ce,alphaHash:re,combine:x.combine,mapUv:de&&g(x.map.channel),aoMapUv:J&&g(x.aoMap.channel),lightMapUv:te&&g(x.lightMap.channel),bumpMapUv:j&&g(x.bumpMap.channel),normalMapUv:me&&g(x.normalMap.channel),displacementMapUv:he&&g(x.displacementMap.channel),emissiveMapUv:ne&&g(x.emissiveMap.channel),metalnessMapUv:Xe&&g(x.metalnessMap.channel),roughnessMapUv:Ue&&g(x.roughnessMap.channel),anisotropyMapUv:$&&g(x.anisotropyMap.channel),clearcoatMapUv:Ee&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:He&&g(x.sheenRoughnessMap.channel),specularMapUv:Oe&&g(x.specularMap.channel),specularColorMapUv:Me&&g(x.specularColorMap.channel),specularIntensityMapUv:nt&&g(x.specularIntensityMap.channel),transmissionMapUv:U&&g(x.transmissionMap.channel),thicknessMapUv:Se&&g(x.thicknessMap.channel),alphaMapUv:Le&&g(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(me||ke),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(de||Le),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:G,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ge,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:de&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:ne&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Rt,flipSided:x.side===li,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ie&&x.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&x.extensions.multiDraw===!0||xe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return _t.vertexUv1s=h.has(1),_t.vertexUv2s=h.has(2),_t.vertexUv3s=h.has(3),h.clear(),_t}function f(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)_.push(R),_.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(T(_,x),y(_,x),_.push(e.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function T(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function y(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function w(x){let _=v[x.type],R;if(_){let D=Wi[_];R=Lm.clone(D.uniforms)}else R=x.uniforms;return R}function b(x,_){let R;for(let D=0,F=c.length;D<F;D++){let N=c[D];if(N.cacheKey===_){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Ey(e,_,x,a),c.push(R)),R}function S(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),x.destroy()}}function M(x){l.remove(x)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:w,acquireProgram:b,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:A}}function Py(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function n(s,o,l){e.get(s)[o]=l}function a(){e=new WeakMap}return{has:t,get:i,remove:r,update:n,dispose:a}}function Ly(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Iu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Pu(){let e=[],t=0,i=[],r=[],n=[];function a(){t=0,i.length=0,r.length=0,n.length=0}function s(u,d,p,v,g,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,v,g,m){let f=s(u,d,p,v,g,m);p.transmission>0?r.push(f):p.transparent===!0?n.push(f):i.push(f)}function l(u,d,p,v,g,m){let f=s(u,d,p,v,g,m);p.transmission>0?r.unshift(f):p.transparent===!0?n.unshift(f):i.unshift(f)}function h(u,d){i.length>1&&i.sort(u||Ly),r.length>1&&r.sort(d||Iu),n.length>1&&n.sort(d||Iu)}function c(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:n,init:a,push:o,unshift:l,finish:c,sort:h}}function Dy(){let e=new WeakMap;function t(r,n){let a=e.get(r),s;return a===void 0?(s=new Pu,e.set(r,[s])):n>=a.length?(s=new Pu,a.push(s)):s=a[n],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function Uy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new I,color:new Be};break;case"SpotLight":i={position:new I,direction:new I,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new I,color:new Be,distance:0,decay:0};break;case"HemisphereLight":i={direction:new I,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":i={color:new Be,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=i,i}}}function Ny(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Oy=0;function Fy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function By(e){let t=new Uy,i=Ny(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new I);let n=new I,a=new We,s=new We;function o(h){let c=0,u=0,d=0;for(let x=0;x<9;x++)r.probe[x].set(0,0,0);let p=0,v=0,g=0,m=0,f=0,T=0,y=0,w=0,b=0,S=0,M=0;h.sort(Fy);for(let x=0,_=h.length;x<_;x++){let R=h[x],D=R.color,F=R.intensity,N=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=D.r*F,u+=D.g*F,d+=D.b*F;else if(R.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(R.sh.coefficients[H],F);M++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ee=R.shadow,Y=i.get(R);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,r.directionalShadow[p]=Y,r.directionalShadowMap[p]=k,r.directionalShadowMatrix[p]=R.shadow.matrix,T++}r.directional[p]=H,p++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(D).multiplyScalar(F),H.distance=N,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,r.spot[g]=H;let ee=R.shadow;if(R.map&&(r.spotLightMap[b]=R.map,b++,ee.updateMatrices(R),R.castShadow&&S++),r.spotLightMatrix[g]=ee.matrix,R.castShadow){let Y=i.get(R);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,r.spotShadow[g]=Y,r.spotShadowMap[g]=k,w++}g++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(D).multiplyScalar(F),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),r.rectArea[m]=H,m++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let ee=R.shadow,Y=i.get(R);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,Y.shadowCameraNear=ee.camera.near,Y.shadowCameraFar=ee.camera.far,r.pointShadow[v]=Y,r.pointShadowMap[v]=k,r.pointShadowMatrix[v]=R.shadow.matrix,y++}r.point[v]=H,v++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(F),H.groundColor.copy(R.groundColor).multiplyScalar(F),r.hemi[f]=H,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=be.LTC_FLOAT_1,r.rectAreaLTC2=be.LTC_FLOAT_2):(r.rectAreaLTC1=be.LTC_HALF_1,r.rectAreaLTC2=be.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let A=r.hash;(A.directionalLength!==p||A.pointLength!==v||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==T||A.numPointShadows!==y||A.numSpotShadows!==w||A.numSpotMaps!==b||A.numLightProbes!==M)&&(r.directional.length=p,r.spot.length=g,r.rectArea.length=m,r.point.length=v,r.hemi.length=f,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.pointShadow.length=y,r.pointShadowMap.length=y,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=T,r.pointShadowMatrix.length=y,r.spotLightMatrix.length=w+b-S,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=S,r.numLightProbes=M,A.directionalLength=p,A.pointLength=v,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=T,A.numPointShadows=y,A.numSpotShadows=w,A.numSpotMaps=b,A.numLightProbes=M,r.version=Oy++)}function l(h,c){let u=0,d=0,p=0,v=0,g=0,m=c.matrixWorldInverse;for(let f=0,T=h.length;f<T;f++){let y=h[f];if(y.isDirectionalLight){let w=r.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),u++}else if(y.isSpotLight){let w=r.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=r.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),s.identity(),a.copy(y.matrixWorld),a.premultiply(m),s.extractRotation(a),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(s),w.halfHeight.applyMatrix4(s),v++}else if(y.isPointLight){let w=r.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let w=r.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:r}}function Lu(e){let t=new By(e),i=[],r=[];function n(c){h.camera=c,i.length=0,r.length=0}function a(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function zy(e){let t=new WeakMap;function i(n,a=0){let s=t.get(n),o;return s===void 0?(o=new Lu(e),t.set(n,[o])):a>=s.length?(o=new Lu(e),s.push(o)):o=s[a],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Vy(e,t,i){let r=new Qr,n=new le,a=new le,s=new ft,o=new Hg({depthPacking:zf}),l=new Vg,h={},c=i.maxTextureSize,u={[lr]:li,[li]:lr,[Rt]:Rt},d=new Er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:ky,fragmentShader:Hy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new ct;v.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new wt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let f=this.type;this.render=function(S,M,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let x=e.getRenderTarget(),_=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),D=e.state;D.setBlending(br),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=f!==nr&&this.type===nr,N=f===nr&&this.type!==nr;for(let k=0,H=S.length;k<H;k++){let ee=S[k],Y=ee.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;n.copy(Y.mapSize);let se=Y.getFrameExtents();if(n.multiply(se),a.copy(Y.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(a.x=Math.floor(c/se.x),n.x=a.x*se.x,Y.mapSize.x=a.x),n.y>c&&(a.y=Math.floor(c/se.y),n.y=a.y*se.y,Y.mapSize.y=a.y)),Y.map===null||F===!0||N===!0){let Te=this.type!==nr?{minFilter:ii,magFilter:ii}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Jr(n.x,n.y,Te),Y.map.texture.name=ee.name+".shadowMap",Y.camera.updateProjectionMatrix()}e.setRenderTarget(Y.map),e.clear();let ue=Y.getViewportCount();for(let Te=0;Te<ue;Te++){let Ge=Y.getViewport(Te);s.set(a.x*Ge.x,a.y*Ge.y,a.x*Ge.z,a.y*Ge.w),D.viewport(s),Y.updateMatrices(ee,Te),r=Y.getFrustum(),w(M,A,Y.camera,ee,this.type)}Y.isPointLightShadow!==!0&&this.type===nr&&T(Y,A),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(x,_,R)};function T(S,M){let A=t.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Jr(n.x,n.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(M,null,A,d,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(M,null,A,p,g,null)}function y(S,M,A,x){let _=null,R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)_=R;else if(_=A.isPointLight===!0?l:o,e.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let D=_.uuid,F=M.uuid,N=h[D];N===void 0&&(N={},h[D]=N);let k=N[F];k===void 0&&(k=_.clone(),N[F]=k,M.addEventListener("dispose",b)),_=k}if(_.visible=M.visible,_.wireframe=M.wireframe,x===nr?_.side=M.shadowSide!==null?M.shadowSide:M.side:_.side=M.shadowSide!==null?M.shadowSide:u[M.side],_.alphaMap=M.alphaMap,_.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,_.map=M.map,_.clipShadows=M.clipShadows,_.clippingPlanes=M.clippingPlanes,_.clipIntersection=M.clipIntersection,_.displacementMap=M.displacementMap,_.displacementScale=M.displacementScale,_.displacementBias=M.displacementBias,_.wireframeLinewidth=M.wireframeLinewidth,_.linewidth=M.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=e.properties.get(_);D.light=A}return _}function w(S,M,A,x,_){if(S.visible===!1)return;if(S.layers.test(M.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===nr)&&(!S.frustumCulled||r.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let D=t.update(S),F=S.material;if(Array.isArray(F)){let N=D.groups;for(let k=0,H=N.length;k<H;k++){let ee=N[k],Y=F[ee.materialIndex];if(Y&&Y.visible){let se=y(S,Y,x,_);S.onBeforeShadow(e,S,M,A,D,se,ee),e.renderBufferDirect(A,null,D,se,S,ee),S.onAfterShadow(e,S,M,A,D,se,ee)}}}else if(F.visible){let N=y(S,F,x,_);S.onBeforeShadow(e,S,M,A,D,N,null),e.renderBufferDirect(A,null,D,N,S,null),S.onAfterShadow(e,S,M,A,D,N,null)}}let R=S.children;for(let D=0,F=R.length;D<F;D++)w(R[D],M,A,x,_)}function b(S){S.target.removeEventListener("dispose",b);for(let M in h){let A=h[M],x=S.target.uuid;x in A&&(A[x].dispose(),delete A[x])}}}var Gy={[bl]:wl,[Tl]:Cl,[El]:Rl,[Nn]:Al,[wl]:bl,[Cl]:Tl,[Rl]:El,[Al]:Nn};function Wy(e,t){function i(){let U=!1,Se=new ft,ge=null,Le=new ft(0,0,0,0);return{setMask:function(ce){ge!==ce&&!U&&(e.colorMask(ce,ce,ce,ce),ge=ce)},setLocked:function(ce){U=ce},setClear:function(ce,re,Ie,ze,_t){_t===!0&&(ce*=ze,re*=ze,Ie*=ze),Se.set(ce,re,Ie,ze),Le.equals(Se)===!1&&(e.clearColor(ce,re,Ie,ze),Le.copy(Se))},reset:function(){U=!1,ge=null,Le.set(-1,0,0,0)}}}function r(){let U=!1,Se=!1,ge=null,Le=null,ce=null;return{setReversed:function(re){if(Se!==re){let Ie=t.get("EXT_clip_control");re?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Se=re;let ze=ce;ce=null,this.setClear(ze)}},getReversed:function(){return Se},setTest:function(re){re?_e(e.DEPTH_TEST):G(e.DEPTH_TEST)},setMask:function(re){ge!==re&&!U&&(e.depthMask(re),ge=re)},setFunc:function(re){if(Se&&(re=Gy[re]),Le!==re){switch(re){case bl:e.depthFunc(e.NEVER);break;case wl:e.depthFunc(e.ALWAYS);break;case Tl:e.depthFunc(e.LESS);break;case Nn:e.depthFunc(e.LEQUAL);break;case El:e.depthFunc(e.EQUAL);break;case Al:e.depthFunc(e.GEQUAL);break;case Cl:e.depthFunc(e.GREATER);break;case Rl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Le=re}},setLocked:function(re){U=re},setClear:function(re){ce!==re&&(Se&&(re=1-re),e.clearDepth(re),ce=re)},reset:function(){U=!1,ge=null,Le=null,ce=null,Se=!1}}}function n(){let U=!1,Se=null,ge=null,Le=null,ce=null,re=null,Ie=null,ze=null,_t=null;return{setTest:function(K){U||(K?_e(e.STENCIL_TEST):G(e.STENCIL_TEST))},setMask:function(K){Se!==K&&!U&&(e.stencilMask(K),Se=K)},setFunc:function(K,De,je){(ge!==K||Le!==De||ce!==je)&&(e.stencilFunc(K,De,je),ge=K,Le=De,ce=je)},setOp:function(K,De,je){(re!==K||Ie!==De||ze!==je)&&(e.stencilOp(K,De,je),re=K,Ie=De,ze=je)},setLocked:function(K){U=K},setClear:function(K){_t!==K&&(e.clearStencil(K),_t=K)},reset:function(){U=!1,Se=null,ge=null,Le=null,ce=null,re=null,Ie=null,ze=null,_t=null}}}let a=new i,s=new r,o=new n,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,T=null,y=null,w=null,b=null,S=null,M=new Be(0,0,0),A=0,x=!1,_=null,R=null,D=null,F=null,N=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=ee>=2);let se=null,ue={},Te=e.getParameter(e.SCISSOR_BOX),Ge=e.getParameter(e.VIEWPORT),lt=new ft().fromArray(Te),tt=new ft().fromArray(Ge);function Q(U,Se,ge,Le){let ce=new Uint8Array(4),re=e.createTexture();e.bindTexture(U,re),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ie=0;Ie<ge;Ie++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(Se,0,e.RGBA,1,1,Le,0,e.RGBA,e.UNSIGNED_BYTE,ce):e.texImage2D(Se+Ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ce);return re}let pe={};pe[e.TEXTURE_2D]=Q(e.TEXTURE_2D,e.TEXTURE_2D,1),pe[e.TEXTURE_CUBE_MAP]=Q(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[e.TEXTURE_2D_ARRAY]=Q(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),pe[e.TEXTURE_3D]=Q(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),_e(e.DEPTH_TEST),s.setFunc(Nn),j(!1),me(hc),_e(e.CULL_FACE),J(br);function _e(U){c[U]!==!0&&(e.enable(U),c[U]=!0)}function G(U){c[U]!==!1&&(e.disable(U),c[U]=!1)}function ae(U,Se){return u[U]!==Se?(e.bindFramebuffer(U,Se),u[U]=Se,U===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=Se),U===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=Se),!0):!1}function xe(U,Se){let ge=p,Le=!1;if(U){ge=d.get(Se),ge===void 0&&(ge=[],d.set(Se,ge));let ce=U.textures;if(ge.length!==ce.length||ge[0]!==e.COLOR_ATTACHMENT0){for(let re=0,Ie=ce.length;re<Ie;re++)ge[re]=e.COLOR_ATTACHMENT0+re;ge.length=ce.length,Le=!0}}else ge[0]!==e.BACK&&(ge[0]=e.BACK,Le=!0);Le&&e.drawBuffers(ge)}function de(U){return v!==U?(e.useProgram(U),v=U,!0):!1}let L={[jr]:e.FUNC_ADD,[cf]:e.FUNC_SUBTRACT,[uf]:e.FUNC_REVERSE_SUBTRACT};L[df]=e.MIN,L[pf]=e.MAX;let Z={[ff]:e.ZERO,[mf]:e.ONE,[gf]:e.SRC_COLOR,[Ml]:e.SRC_ALPHA,[Sf]:e.SRC_ALPHA_SATURATE,[yf]:e.DST_COLOR,[_f]:e.DST_ALPHA,[vf]:e.ONE_MINUS_SRC_COLOR,[Sl]:e.ONE_MINUS_SRC_ALPHA,[Mf]:e.ONE_MINUS_DST_COLOR,[xf]:e.ONE_MINUS_DST_ALPHA,[bf]:e.CONSTANT_COLOR,[wf]:e.ONE_MINUS_CONSTANT_COLOR,[Tf]:e.CONSTANT_ALPHA,[Ef]:e.ONE_MINUS_CONSTANT_ALPHA};function J(U,Se,ge,Le,ce,re,Ie,ze,_t,K){if(U===br){g===!0&&(G(e.BLEND),g=!1);return}if(g===!1&&(_e(e.BLEND),g=!0),U!==hf){if(U!==m||K!==x){if((f!==jr||w!==jr)&&(e.blendEquation(e.FUNC_ADD),f=jr,w=jr),K)switch(U){case In:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Un:e.blendFunc(e.ONE,e.ONE);break;case cc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case uc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case In:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Un:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case cc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,y=null,b=null,S=null,M.set(0,0,0),A=0,m=U,x=K}return}ce=ce||Se,re=re||ge,Ie=Ie||Le,(Se!==f||ce!==w)&&(e.blendEquationSeparate(L[Se],L[ce]),f=Se,w=ce),(ge!==T||Le!==y||re!==b||Ie!==S)&&(e.blendFuncSeparate(Z[ge],Z[Le],Z[re],Z[Ie]),T=ge,y=Le,b=re,S=Ie),(ze.equals(M)===!1||_t!==A)&&(e.blendColor(ze.r,ze.g,ze.b,_t),M.copy(ze),A=_t),m=U,x=!1}function te(U,Se){U.side===Rt?G(e.CULL_FACE):_e(e.CULL_FACE);let ge=U.side===li;Se&&(ge=!ge),j(ge),U.blending===In&&U.transparent===!1?J(br):J(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),a.setMask(U.colorWrite);let Le=U.stencilWrite;o.setTest(Le),Le&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):G(e.SAMPLE_ALPHA_TO_COVERAGE)}function j(U){_!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),_=U)}function me(U){U!==of?(_e(e.CULL_FACE),U!==R&&(U===hc?e.cullFace(e.BACK):U===lf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):G(e.CULL_FACE),R=U}function he(U){U!==D&&(H&&e.lineWidth(U),D=U)}function ne(U,Se,ge){U?(_e(e.POLYGON_OFFSET_FILL),(F!==Se||N!==ge)&&(e.polygonOffset(Se,ge),F=Se,N=ge)):G(e.POLYGON_OFFSET_FILL)}function Xe(U){U?_e(e.SCISSOR_TEST):G(e.SCISSOR_TEST)}function Ue(U){U===void 0&&(U=e.TEXTURE0+k-1),se!==U&&(e.activeTexture(U),se=U)}function ke(U,Se,ge){ge===void 0&&(se===null?ge=e.TEXTURE0+k-1:ge=se);let Le=ue[ge];Le===void 0&&(Le={type:void 0,texture:void 0},ue[ge]=Le),(Le.type!==U||Le.texture!==Se)&&(se!==ge&&(e.activeTexture(ge),se=ge),e.bindTexture(U,Se||pe[U]),Le.type=U,Le.texture=Se)}function P(){let U=ue[se];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function E(){try{e.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{e.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{e.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{e.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{e.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{e.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{e.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{e.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{e.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(U){lt.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),lt.copy(U))}function He(U){tt.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),tt.copy(U))}function Oe(U,Se){let ge=h.get(Se);ge===void 0&&(ge=new WeakMap,h.set(Se,ge));let Le=ge.get(U);Le===void 0&&(Le=e.getUniformBlockIndex(Se,U.name),ge.set(U,Le))}function Me(U,Se){let ge=h.get(Se).get(U);l.get(Se)!==ge&&(e.uniformBlockBinding(Se,ge,U.__bindingPointIndex),l.set(Se,ge))}function nt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},se=null,ue={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,T=null,y=null,w=null,b=null,S=null,M=new Be(0,0,0),A=0,x=!1,_=null,R=null,D=null,F=null,N=null,lt.set(0,0,e.canvas.width,e.canvas.height),tt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:_e,disable:G,bindFramebuffer:ae,drawBuffers:xe,useProgram:de,setBlending:J,setMaterial:te,setFlipSided:j,setCullFace:me,setLineWidth:he,setPolygonOffset:ne,setScissorTest:Xe,activeTexture:Ue,bindTexture:ke,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:O,texImage2D:Ne,texImage3D:fe,updateUBOMapping:Oe,uniformBlockBinding:Me,texStorage2D:ve,texStorage3D:Pe,texSubImage2D:V,texSubImage3D:q,compressedTexSubImage2D:$,compressedTexSubImage3D:Ee,scissor:ye,viewport:He,reset:nt}}function Xy(e,t,i,r,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new le,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,E){return p?new OffscreenCanvas(P,E):Ba("canvas")}function g(P,E,O){let V=1,q=ke(P);if((q.width>O||q.height>O)&&(V=O/Math.max(q.width,q.height)),V<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(V*q.width),Ee=Math.floor(V*q.height);u===void 0&&(u=v($,Ee));let ve=E?v($,Ee):u;return ve.width=$,ve.height=Ee,ve.getContext("2d").drawImage(P,0,0,$,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+$+"x"+Ee+")."),ve}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){e.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(P,E,O,V,q=!1){if(P!==null){if(e[P]!==void 0)return e[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=E;if(E===e.RED&&(O===e.FLOAT&&($=e.R32F),O===e.HALF_FLOAT&&($=e.R16F),O===e.UNSIGNED_BYTE&&($=e.R8)),E===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&($=e.R8UI),O===e.UNSIGNED_SHORT&&($=e.R16UI),O===e.UNSIGNED_INT&&($=e.R32UI),O===e.BYTE&&($=e.R8I),O===e.SHORT&&($=e.R16I),O===e.INT&&($=e.R32I)),E===e.RG&&(O===e.FLOAT&&($=e.RG32F),O===e.HALF_FLOAT&&($=e.RG16F),O===e.UNSIGNED_BYTE&&($=e.RG8)),E===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&($=e.RG8UI),O===e.UNSIGNED_SHORT&&($=e.RG16UI),O===e.UNSIGNED_INT&&($=e.RG32UI),O===e.BYTE&&($=e.RG8I),O===e.SHORT&&($=e.RG16I),O===e.INT&&($=e.RG32I)),E===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&($=e.RGB8UI),O===e.UNSIGNED_SHORT&&($=e.RGB16UI),O===e.UNSIGNED_INT&&($=e.RGB32UI),O===e.BYTE&&($=e.RGB8I),O===e.SHORT&&($=e.RGB16I),O===e.INT&&($=e.RGB32I)),E===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&($=e.RGBA8UI),O===e.UNSIGNED_SHORT&&($=e.RGBA16UI),O===e.UNSIGNED_INT&&($=e.RGBA32UI),O===e.BYTE&&($=e.RGBA8I),O===e.SHORT&&($=e.RGBA16I),O===e.INT&&($=e.RGBA32I)),E===e.RGB&&(O===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),O===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),E===e.RGBA){let Ee=q?ro:ht.getTransfer(V);O===e.FLOAT&&($=e.RGBA32F),O===e.HALF_FLOAT&&($=e.RGBA16F),O===e.UNSIGNED_BYTE&&($=Ee===gt?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function w(P,E){let O;return P?E===null||E===Kr||E===Da?O=e.DEPTH24_STENCIL8:E===Ui?O=e.DEPTH32F_STENCIL8:E===La&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Kr||E===Da?O=e.DEPTH_COMPONENT24:E===Ui?O=e.DEPTH_COMPONENT32F:E===La&&(O=e.DEPTH_COMPONENT16),O}function b(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ii&&P.minFilter!==di?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){let E=P.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&c.delete(E)}function M(P){let E=P.target;E.removeEventListener("dispose",M),_(E)}function A(P){let E=r.get(P);if(E.__webglInit===void 0)return;let O=P.source,V=d.get(O);if(V){let q=V[E.__cacheKey];q.usedTimes--,q.usedTimes===0&&x(P),Object.keys(V).length===0&&d.delete(O)}r.remove(P)}function x(P){let E=r.get(P);e.deleteTexture(E.__webglTexture);let O=P.source,V=d.get(O);delete V[E.__cacheKey],s.memory.textures--}function _(P){let E=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(E.__webglFramebuffer[V]))for(let q=0;q<E.__webglFramebuffer[V].length;q++)e.deleteFramebuffer(E.__webglFramebuffer[V][q]);else e.deleteFramebuffer(E.__webglFramebuffer[V]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[V])}else{if(Array.isArray(E.__webglFramebuffer))for(let V=0;V<E.__webglFramebuffer.length;V++)e.deleteFramebuffer(E.__webglFramebuffer[V]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let V=0;V<E.__webglColorRenderbuffer.length;V++)E.__webglColorRenderbuffer[V]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[V]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let O=P.textures;for(let V=0,q=O.length;V<q;V++){let $=r.get(O[V]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),s.memory.textures--),r.remove(O[V])}r.remove(P)}let R=0;function D(){R=0}function F(){let P=R;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),R+=1,P}function N(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function k(P,E){let O=r.get(P);if(P.isVideoTexture&&Xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&O.__version!==P.version){let V=P.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(O,P,E);return}}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+E)}function H(P,E){let O=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){pe(O,P,E);return}i.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+E)}function ee(P,E){let O=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){pe(O,P,E);return}i.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+E)}function Y(P,E){let O=r.get(P);if(P.version>0&&O.__version!==P.version){_e(O,P,E);return}i.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+E)}let se={[Tr]:e.REPEAT,[Sr]:e.CLAMP_TO_EDGE,[io]:e.MIRRORED_REPEAT},ue={[ii]:e.NEAREST,[ku]:e.NEAREST_MIPMAP_NEAREST,[wa]:e.NEAREST_MIPMAP_LINEAR,[di]:e.LINEAR,[Ys]:e.LINEAR_MIPMAP_NEAREST,[ar]:e.LINEAR_MIPMAP_LINEAR},Te={[Hf]:e.NEVER,[qf]:e.ALWAYS,[Vf]:e.LESS,[Zu]:e.LEQUAL,[Gf]:e.EQUAL,[jf]:e.GEQUAL,[Wf]:e.GREATER,[Xf]:e.NOTEQUAL};function Ge(P,E){if(E.type===Ui&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===di||E.magFilter===Ys||E.magFilter===wa||E.magFilter===ar||E.minFilter===di||E.minFilter===Ys||E.minFilter===wa||E.minFilter===ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,se[E.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,se[E.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,se[E.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,ue[E.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Te[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ii||E.minFilter!==wa&&E.minFilter!==ar||E.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function lt(P,E){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));let V=E.source,q=d.get(V);q===void 0&&(q={},d.set(V,q));let $=N(E);if($!==P.__cacheKey){q[$]===void 0&&(q[$]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,O=!0),q[$].usedTimes++;let Ee=q[P.__cacheKey];Ee!==void 0&&(q[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&x(E)),P.__cacheKey=$,P.__webglTexture=q[$].texture}return O}function tt(P,E,O){return Math.floor(Math.floor(P/O)/E)}function Q(P,E,O,V){let q=P.updateRanges;if(q.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,O,V,E.data);else{q.sort((Ne,fe)=>Ne.start-fe.start);let $=0;for(let Ne=1;Ne<q.length;Ne++){let fe=q[$],ye=q[Ne],He=fe.start+fe.count,Oe=tt(ye.start,E.width,4),Me=tt(fe.start,E.width,4);ye.start<=He+1&&Oe===Me&&tt(ye.start+ye.count-1,E.width,4)===Oe?fe.count=Math.max(fe.count,ye.start+ye.count-fe.start):(++$,q[$]=ye)}q.length=$+1;let Ee=e.getParameter(e.UNPACK_ROW_LENGTH),ve=e.getParameter(e.UNPACK_SKIP_PIXELS),Pe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let Ne=0,fe=q.length;Ne<fe;Ne++){let ye=q[Ne],He=Math.floor(ye.start/4),Oe=Math.ceil(ye.count/4),Me=He%E.width,nt=Math.floor(He/E.width),U=Oe;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,nt),i.texSubImage2D(e.TEXTURE_2D,0,Me,nt,U,1,O,V,E.data)}P.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,Ee),e.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),e.pixelStorei(e.UNPACK_SKIP_ROWS,Pe)}}function pe(P,E,O){let V=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(V=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(V=e.TEXTURE_3D);let q=lt(P,E),$=E.source;i.bindTexture(V,P.__webglTexture,e.TEXTURE0+O);let Ee=r.get($);if($.version!==Ee.__version||q===!0){i.activeTexture(e.TEXTURE0+O);let ve=ht.getPrimaries(ht.workingColorSpace),Pe=E.colorSpace===Mr?null:ht.getPrimaries(E.colorSpace),Ne=E.colorSpace===Mr||ve===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let fe=g(E.image,!1,n.maxTextureSize);fe=Ue(E,fe);let ye=a.convert(E.format,E.colorSpace),He=a.convert(E.type),Oe=y(E.internalFormat,ye,He,E.colorSpace,E.isVideoTexture);Ge(V,E);let Me,nt=E.mipmaps,U=E.isVideoTexture!==!0,Se=Ee.__version===void 0||q===!0,ge=$.dataReady,Le=b(E,fe);if(E.isDepthTexture)Oe=w(E.format===Na,E.type),Se&&(U?i.texStorage2D(e.TEXTURE_2D,1,Oe,fe.width,fe.height):i.texImage2D(e.TEXTURE_2D,0,Oe,fe.width,fe.height,0,ye,He,null));else if(E.isDataTexture)if(nt.length>0){U&&Se&&i.texStorage2D(e.TEXTURE_2D,Le,Oe,nt[0].width,nt[0].height);for(let ce=0,re=nt.length;ce<re;ce++)Me=nt[ce],U?ge&&i.texSubImage2D(e.TEXTURE_2D,ce,0,0,Me.width,Me.height,ye,He,Me.data):i.texImage2D(e.TEXTURE_2D,ce,Oe,Me.width,Me.height,0,ye,He,Me.data);E.generateMipmaps=!1}else U?(Se&&i.texStorage2D(e.TEXTURE_2D,Le,Oe,fe.width,fe.height),ge&&Q(E,fe,ye,He)):i.texImage2D(e.TEXTURE_2D,0,Oe,fe.width,fe.height,0,ye,He,fe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){U&&Se&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Le,Oe,nt[0].width,nt[0].height,fe.depth);for(let ce=0,re=nt.length;ce<re;ce++)if(Me=nt[ce],E.format!==yi)if(ye!==null)if(U){if(ge)if(E.layerUpdates.size>0){let Ie=lu(Me.width,Me.height,E.format,E.type);for(let ze of E.layerUpdates){let _t=Me.data.subarray(ze*Ie/Me.data.BYTES_PER_ELEMENT,(ze+1)*Ie/Me.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,ze,Me.width,Me.height,1,ye,_t)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,Me.width,Me.height,fe.depth,ye,Me.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ce,Oe,Me.width,Me.height,fe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ge&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,Me.width,Me.height,fe.depth,ye,He,Me.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ce,Oe,Me.width,Me.height,fe.depth,0,ye,He,Me.data)}else{U&&Se&&i.texStorage2D(e.TEXTURE_2D,Le,Oe,nt[0].width,nt[0].height);for(let ce=0,re=nt.length;ce<re;ce++)Me=nt[ce],E.format!==yi?ye!==null?U?ge&&i.compressedTexSubImage2D(e.TEXTURE_2D,ce,0,0,Me.width,Me.height,ye,Me.data):i.compressedTexImage2D(e.TEXTURE_2D,ce,Oe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ge&&i.texSubImage2D(e.TEXTURE_2D,ce,0,0,Me.width,Me.height,ye,He,Me.data):i.texImage2D(e.TEXTURE_2D,ce,Oe,Me.width,Me.height,0,ye,He,Me.data)}else if(E.isDataArrayTexture)if(U){if(Se&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Le,Oe,fe.width,fe.height,fe.depth),ge)if(E.layerUpdates.size>0){let ce=lu(fe.width,fe.height,E.format,E.type);for(let re of E.layerUpdates){let Ie=fe.data.subarray(re*ce/fe.data.BYTES_PER_ELEMENT,(re+1)*ce/fe.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,re,fe.width,fe.height,1,ye,He,Ie)}E.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,ye,He,fe.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Oe,fe.width,fe.height,fe.depth,0,ye,He,fe.data);else if(E.isData3DTexture)U?(Se&&i.texStorage3D(e.TEXTURE_3D,Le,Oe,fe.width,fe.height,fe.depth),ge&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,ye,He,fe.data)):i.texImage3D(e.TEXTURE_3D,0,Oe,fe.width,fe.height,fe.depth,0,ye,He,fe.data);else if(E.isFramebufferTexture){if(Se)if(U)i.texStorage2D(e.TEXTURE_2D,Le,Oe,fe.width,fe.height);else{let ce=fe.width,re=fe.height;for(let Ie=0;Ie<Le;Ie++)i.texImage2D(e.TEXTURE_2D,Ie,Oe,ce,re,0,ye,He,null),ce>>=1,re>>=1}}else if(nt.length>0){if(U&&Se){let ce=ke(nt[0]);i.texStorage2D(e.TEXTURE_2D,Le,Oe,ce.width,ce.height)}for(let ce=0,re=nt.length;ce<re;ce++)Me=nt[ce],U?ge&&i.texSubImage2D(e.TEXTURE_2D,ce,0,0,ye,He,Me):i.texImage2D(e.TEXTURE_2D,ce,Oe,ye,He,Me);E.generateMipmaps=!1}else if(U){if(Se){let ce=ke(fe);i.texStorage2D(e.TEXTURE_2D,Le,Oe,ce.width,ce.height)}ge&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ye,He,fe)}else i.texImage2D(e.TEXTURE_2D,0,Oe,ye,He,fe);m(E)&&f(V),Ee.__version=$.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function _e(P,E,O){if(E.image.length!==6)return;let V=lt(P,E),q=E.source;i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+O);let $=r.get(q);if(q.version!==$.__version||V===!0){i.activeTexture(e.TEXTURE0+O);let Ee=ht.getPrimaries(ht.workingColorSpace),ve=E.colorSpace===Mr?null:ht.getPrimaries(E.colorSpace),Pe=E.colorSpace===Mr||Ee===ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Ne=E.isCompressedTexture||E.image[0].isCompressedTexture,fe=E.image[0]&&E.image[0].isDataTexture,ye=[];for(let re=0;re<6;re++)!Ne&&!fe?ye[re]=g(E.image[re],!0,n.maxCubemapSize):ye[re]=fe?E.image[re].image:E.image[re],ye[re]=Ue(E,ye[re]);let He=ye[0],Oe=a.convert(E.format,E.colorSpace),Me=a.convert(E.type),nt=y(E.internalFormat,Oe,Me,E.colorSpace),U=E.isVideoTexture!==!0,Se=$.__version===void 0||V===!0,ge=q.dataReady,Le=b(E,He);Ge(e.TEXTURE_CUBE_MAP,E);let ce;if(Ne){U&&Se&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Le,nt,He.width,He.height);for(let re=0;re<6;re++){ce=ye[re].mipmaps;for(let Ie=0;Ie<ce.length;Ie++){let ze=ce[Ie];E.format!==yi?Oe!==null?U?ge&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,0,0,ze.width,ze.height,Oe,ze.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,nt,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ge&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,0,0,ze.width,ze.height,Oe,Me,ze.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,nt,ze.width,ze.height,0,Oe,Me,ze.data)}}}else{if(ce=E.mipmaps,U&&Se){ce.length>0&&Le++;let re=ke(ye[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Le,nt,re.width,re.height)}for(let re=0;re<6;re++)if(fe){U?ge&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ye[re].width,ye[re].height,Oe,Me,ye[re].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,nt,ye[re].width,ye[re].height,0,Oe,Me,ye[re].data);for(let Ie=0;Ie<ce.length;Ie++){let ze=ce[Ie].image[re].image;U?ge&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,0,0,ze.width,ze.height,Oe,Me,ze.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,nt,ze.width,ze.height,0,Oe,Me,ze.data)}}else{U?ge&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Oe,Me,ye[re]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,nt,Oe,Me,ye[re]);for(let Ie=0;Ie<ce.length;Ie++){let ze=ce[Ie];U?ge&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,0,0,Oe,Me,ze.image[re]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,nt,Oe,Me,ze.image[re])}}}m(E)&&f(e.TEXTURE_CUBE_MAP),$.__version=q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function G(P,E,O,V,q,$){let Ee=a.convert(O.format,O.colorSpace),ve=a.convert(O.type),Pe=y(O.internalFormat,Ee,ve,O.colorSpace),Ne=r.get(E),fe=r.get(O);if(fe.__renderTarget=E,!Ne.__hasExternalTextures){let ye=Math.max(1,E.width>>$),He=Math.max(1,E.height>>$);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?i.texImage3D(q,$,Pe,ye,He,E.depth,0,Ee,ve,null):i.texImage2D(q,$,Pe,ye,He,0,Ee,ve,null)}i.bindFramebuffer(e.FRAMEBUFFER,P),ne(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,V,q,fe.__webglTexture,0,he(E)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,V,q,fe.__webglTexture,$),i.bindFramebuffer(e.FRAMEBUFFER,null)}function ae(P,E,O){if(e.bindRenderbuffer(e.RENDERBUFFER,P),E.depthBuffer){let V=E.depthTexture,q=V&&V.isDepthTexture?V.type:null,$=w(E.stencilBuffer,q),Ee=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=he(E);ne(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve,$,E.width,E.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve,$,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,$,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,P)}else{let V=E.textures;for(let q=0;q<V.length;q++){let $=V[q],Ee=a.convert($.format,$.colorSpace),ve=a.convert($.type),Pe=y($.internalFormat,Ee,ve,$.colorSpace),Ne=he(E);O&&ne(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne,Pe,E.width,E.height):ne(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne,Pe,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,Pe,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=r.get(E.depthTexture);O.__renderTarget=E,(!O.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let V=O.__webglTexture,q=he(E);if(E.depthTexture.format===Ua)ne(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,V,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,V,0);else if(E.depthTexture.format===Na)ne(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,V,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function de(P){let E=r.get(P),O=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let V=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),V){let q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,V.removeEventListener("dispose",q)};V.addEventListener("dispose",q),E.__depthDisposeCallback=q}E.__boundDepthTexture=V}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let V=P.texture.mipmaps;V&&V.length>0?xe(E.__webglFramebuffer[0],P):xe(E.__webglFramebuffer,P)}else if(O){E.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(i.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[V]),E.__webglDepthbuffer[V]===void 0)E.__webglDepthbuffer[V]=e.createRenderbuffer(),ae(E.__webglDepthbuffer[V],P,!1);else{let q=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[V];e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,$)}}else{let V=P.texture.mipmaps;if(V&&V.length>0?i.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),ae(E.__webglDepthbuffer,P,!1);else{let q=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,$)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function L(P,E,O){let V=r.get(P);E!==void 0&&G(V.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&de(P)}function Z(P){let E=P.texture,O=r.get(P),V=r.get(E);P.addEventListener("dispose",M);let q=P.textures,$=P.isWebGLCubeRenderTarget===!0,Ee=q.length>1;if(Ee||(V.__webglTexture===void 0&&(V.__webglTexture=e.createTexture()),V.__version=E.version,s.memory.textures++),$){O.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer[ve]=[];for(let Pe=0;Pe<E.mipmaps.length;Pe++)O.__webglFramebuffer[ve][Pe]=e.createFramebuffer()}else O.__webglFramebuffer[ve]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer=[];for(let ve=0;ve<E.mipmaps.length;ve++)O.__webglFramebuffer[ve]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let ve=0,Pe=q.length;ve<Pe;ve++){let Ne=r.get(q[ve]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=e.createTexture(),s.memory.textures++)}if(P.samples>0&&ne(P)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ve=0;ve<q.length;ve++){let Pe=q[ve];O.__webglColorRenderbuffer[ve]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[ve]);let Ne=a.convert(Pe.format,Pe.colorSpace),fe=a.convert(Pe.type),ye=y(Pe.internalFormat,Ne,fe,Pe.colorSpace,P.isXRRenderTarget===!0),He=he(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,He,ye,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,O.__webglColorRenderbuffer[ve])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){i.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture),Ge(e.TEXTURE_CUBE_MAP,E);for(let ve=0;ve<6;ve++)if(E.mipmaps&&E.mipmaps.length>0)for(let Pe=0;Pe<E.mipmaps.length;Pe++)G(O.__webglFramebuffer[ve][Pe],P,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe);else G(O.__webglFramebuffer[ve],P,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(E)&&f(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ee){for(let ve=0,Pe=q.length;ve<Pe;ve++){let Ne=q[ve],fe=r.get(Ne),ye=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(ye,fe.__webglTexture),Ge(ye,Ne),G(O.__webglFramebuffer,P,Ne,e.COLOR_ATTACHMENT0+ve,ye,0),m(Ne)&&f(ye)}i.unbindTexture()}else{let ve=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(ve,V.__webglTexture),Ge(ve,E),E.mipmaps&&E.mipmaps.length>0)for(let Pe=0;Pe<E.mipmaps.length;Pe++)G(O.__webglFramebuffer[Pe],P,E,e.COLOR_ATTACHMENT0,ve,Pe);else G(O.__webglFramebuffer,P,E,e.COLOR_ATTACHMENT0,ve,0);m(E)&&f(ve),i.unbindTexture()}P.depthBuffer&&de(P)}function J(P){let E=P.textures;for(let O=0,V=E.length;O<V;O++){let q=E[O];if(m(q)){let $=T(P),Ee=r.get(q).__webglTexture;i.bindTexture($,Ee),f($),i.unbindTexture()}}}let te=[],j=[];function me(P){if(P.samples>0){if(ne(P)===!1){let E=P.textures,O=P.width,V=P.height,q=e.COLOR_BUFFER_BIT,$=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=r.get(P),ve=E.length>1;if(ve)for(let Ne=0;Ne<E.length;Ne++)i.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Pe=P.texture.mipmaps;Pe&&Pe.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ne=0;Ne<E.length;Ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),ve){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ne]);let fe=r.get(E[Ne]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,fe,0)}e.blitFramebuffer(0,0,O,V,0,0,O,V,q,e.NEAREST),l===!0&&(te.length=0,j.length=0,te.push(e.COLOR_ATTACHMENT0+Ne),P.depthBuffer&&P.resolveDepthBuffer===!1&&(te.push($),j.push($),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,j)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,te))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ve)for(let Ne=0;Ne<E.length;Ne++){i.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ne]);let fe=r.get(E[Ne]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,fe,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function he(P){return Math.min(n.maxSamples,P.samples)}function ne(P){let E=r.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Xe(P){let E=s.render.frame;c.get(P)!==E&&(c.set(P,E),P.update())}function Ue(P,E){let O=P.colorSpace,V=P.format,q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==ri&&O!==Mr&&(ht.getTransfer(O)===gt?(V!==yi||q!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),E}function ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=ee,this.setTextureCube=Y,this.rebindTextures=L,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=G,this.useMultisampledRTT=ne}function jy(e,t){function i(r,n=Mr){let a,s=ht.getTransfer(n);if(r===Xi)return e.UNSIGNED_BYTE;if(r===yh)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Mh)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Gu)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Wu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Hu)return e.BYTE;if(r===Vu)return e.SHORT;if(r===La)return e.UNSIGNED_SHORT;if(r===xh)return e.INT;if(r===Kr)return e.UNSIGNED_INT;if(r===Ui)return e.FLOAT;if(r===Ga)return e.HALF_FLOAT;if(r===Xu)return e.ALPHA;if(r===ju)return e.RGB;if(r===yi)return e.RGBA;if(r===Ua)return e.DEPTH_COMPONENT;if(r===Na)return e.DEPTH_STENCIL;if(r===Sh)return e.RED;if(r===bh)return e.RED_INTEGER;if(r===qu)return e.RG;if(r===wh)return e.RG_INTEGER;if(r===Th)return e.RGBA_INTEGER;if(r===Zs||r===Ks||r===Js||r===$s)if(s===gt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Zs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Js)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$s)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Zs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ks)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Js)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$s)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pl||r===Ll||r===Dl||r===Ul)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Pl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ll)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Dl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ul)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Nl||r===Ol||r===Fl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Nl||r===Ol)return s===gt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Fl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Bl||r===zl||r===kl||r===Hl||r===Vl||r===Gl||r===Wl||r===Xl||r===jl||r===ql||r===Yl||r===Zl||r===Kl||r===Jl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Bl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===zl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Hl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Vl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Gl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ql)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Yl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Kl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Jl)return s===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$l||r===Ql||r===eh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===$l)return s===gt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ql)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===eh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===th||r===ih||r===rh||r===nh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===th)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ih)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Da?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`,Zy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new bd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Er({vertexShader:qy,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ky=class extends Xn{constructor(e,t){super();let i=this,r=null,n=1,a=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Zy,m={},f=t.getContextAttributes(),T=null,y=null,w=[],b=[],S=new le,M=null,A=new qt;A.viewport=new ft;let x=new qt;x.viewport=new ft;let _=[A,x],R=new l0,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let pe=w[Q];return pe===void 0&&(pe=new Qo,w[Q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Q){let pe=w[Q];return pe===void 0&&(pe=new Qo,w[Q]=pe),pe.getGripSpace()},this.getHand=function(Q){let pe=w[Q];return pe===void 0&&(pe=new Qo,w[Q]=pe),pe.getHandSpace()};function N(Q){let pe=b.indexOf(Q.inputSource);if(pe===-1)return;let _e=w[pe];_e!==void 0&&(_e.update(Q.inputSource,Q.frame,l||a),_e.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",H);for(let Q=0;Q<w.length;Q++){let pe=b[Q];pe!==null&&(b[Q]=null,w[Q].disconnect(pe))}D=null,F=null,g.reset();for(let Q in m)delete m[Q];e.setRenderTarget(T),d=null,u=null,c=null,r=null,y=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){n=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",k),r.addEventListener("inputsourceschange",H),f.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,_e=null,G=null;f.depth&&(G=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=f.stencil?Na:Ua,_e=f.stencil?Da:Kr);let ae={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:n};c=this.getBinding(),u=c.createProjectionLayer(ae),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Jr(u.textureWidth,u.textureHeight,{format:yi,type:Xi,depthTexture:new Sd(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let pe={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:n};d=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Jr(d.framebufferWidth,d.framebufferHeight,{format:yi,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await r.requestReferenceSpace(s),tt.setContext(r),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Q){for(let pe=0;pe<Q.removed.length;pe++){let _e=Q.removed[pe],G=b.indexOf(_e);G>=0&&(b[G]=null,w[G].disconnect(_e))}for(let pe=0;pe<Q.added.length;pe++){let _e=Q.added[pe],G=b.indexOf(_e);if(G===-1){for(let xe=0;xe<w.length;xe++)if(xe>=b.length){b.push(_e),G=xe;break}else if(b[xe]===null){b[xe]=_e,G=xe;break}if(G===-1)break}let ae=w[G];ae&&ae.connect(_e)}}let ee=new I,Y=new I;function se(Q,pe,_e){ee.setFromMatrixPosition(pe.matrixWorld),Y.setFromMatrixPosition(_e.matrixWorld);let G=ee.distanceTo(Y),ae=pe.projectionMatrix.elements,xe=_e.projectionMatrix.elements,de=ae[14]/(ae[10]-1),L=ae[14]/(ae[10]+1),Z=(ae[9]+1)/ae[5],J=(ae[9]-1)/ae[5],te=(ae[8]-1)/ae[0],j=(xe[8]+1)/xe[0],me=de*te,he=de*j,ne=G/(-te+j),Xe=ne*-te;if(pe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Xe),Q.translateZ(ne),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ae[10]===-1)Q.projectionMatrix.copy(pe.projectionMatrix),Q.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let Ue=de+ne,ke=L+ne,P=me-Xe,E=he+(G-Xe),O=Z*L/ke*Ue,V=J*L/ke*Ue;Q.projectionMatrix.makePerspective(P,E,O,V,Ue,ke),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ue(Q,pe){pe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(pe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let pe=Q.near,_e=Q.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),R.near=x.near=A.near=pe,R.far=x.far=A.far=_e,(D!==R.near||F!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,F=R.far),R.layers.mask=Q.layers.mask|6,A.layers.mask=R.layers.mask&3,x.layers.mask=R.layers.mask&5;let G=Q.parent,ae=R.cameras;ue(R,G);for(let xe=0;xe<ae.length;xe++)ue(ae[xe],G);ae.length===2?se(R,A,x):R.projectionMatrix.copy(A.projectionMatrix),Te(Q,R,G)};function Te(Q,pe,_e){_e===null?Q.matrix.copy(pe.matrixWorld):(Q.matrix.copy(_e.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(pe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(pe.projectionMatrix),Q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Bn*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(Q){o=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(Q){return m[Q]};let Ge=null;function lt(Q,pe){if(h=pe.getViewerPose(l||a),p=pe,h!==null){let _e=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let G=!1;_e.length!==R.cameras.length&&(R.cameras.length=0,G=!0);for(let xe=0;xe<_e.length;xe++){let de=_e[xe],L=null;if(d!==null)L=d.getViewport(de);else{let J=c.getViewSubImage(u,de);L=J.viewport,xe===0&&(e.setRenderTargetTextures(y,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(y))}let Z=_[xe];Z===void 0&&(Z=new qt,Z.layers.enable(xe),Z.viewport=new ft,_[xe]=Z),Z.matrix.fromArray(de.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(de.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(L.x,L.y,L.width,L.height),xe===0&&(R.matrix.copy(Z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),G===!0&&R.cameras.push(Z)}let ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){c=i.getBinding();let xe=c.getDepthInformation(_e[0]);xe&&xe.isValid&&xe.texture&&g.init(xe,r.renderState)}if(ae&&ae.includes("camera-access")&&v){e.state.unbindTexture(),c=i.getBinding();for(let xe=0;xe<_e.length;xe++){let de=_e[xe].camera;if(de){let L=m[de];L||(L=new bd,m[de]=L);let Z=c.getCameraImage(de);L.sourceTexture=Z}}}}for(let _e=0;_e<w.length;_e++){let G=b[_e],ae=w[_e];G!==null&&ae!==void 0&&ae.update(G,pe,l||a)}Ge&&Ge(Q,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),p=null}let tt=new ip;tt.setAnimationLoop(lt),this.setAnimationLoop=function(Q){Ge=Q},this.dispose=function(){}}},Vr=new ai,Jy=new We;function $y(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,hd(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,T,y,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),u(m,f)):f.isMeshPhongMaterial?(a(m,f),c(m,f)):f.isMeshStandardMaterial?(a(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(a(m,f),v(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),g(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,T,y):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===li&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===li&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=t.get(f),y=T.envMap,w=T.envMapRotation;y&&(m.envMap.value=y,Vr.copy(w),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),m.envMapRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(Vr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=y*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===li&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function Qy(e,t,i,r){let n={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,y){let w=y.program;r.uniformBlockBinding(T,w)}function h(T,y){let w=n[T.id];w===void 0&&(v(T),w=c(T),n[T.id]=w,T.addEventListener("dispose",m));let b=y.program;r.updateUBOMapping(T,b);let S=t.render.frame;a[T.id]!==S&&(d(T),a[T.id]=S)}function c(T){let y=u();T.__bindingPointIndex=y;let w=e.createBuffer(),b=T.__size,S=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,b,S),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,w),w}function u(){for(let T=0;T<o;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let y=n[T.id],w=T.uniforms,b=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let S=0,M=w.length;S<M;S++){let A=Array.isArray(w[S])?w[S]:[w[S]];for(let x=0,_=A.length;x<_;x++){let R=A[x];if(p(R,S,x,b)===!0){let D=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],N=0;for(let k=0;k<F.length;k++){let H=F[k],ee=g(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,e.bufferSubData(e.UNIFORM_BUFFER,D+N,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,N),N+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,D,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(T,y,w,b){let S=T.value,M=y+"_"+w;if(b[M]===void 0)return typeof S=="number"||typeof S=="boolean"?b[M]=S:b[M]=S.clone(),!0;{let A=b[M];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return b[M]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function v(T){let y=T.uniforms,w=0,b=16;for(let M=0,A=y.length;M<A;M++){let x=Array.isArray(y[M])?y[M]:[y[M]];for(let _=0,R=x.length;_<R;_++){let D=x[_],F=Array.isArray(D.value)?D.value:[D.value];for(let N=0,k=F.length;N<k;N++){let H=F[N],ee=g(H),Y=w%b,se=Y%ee.boundary,ue=Y+se;w+=se,ue!==0&&b-ue<ee.storage&&(w+=b-ue),D.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=w,w+=ee.storage}}}let S=w%b;return S>0&&(w+=b-S),T.__size=w,T.__cache={},this}function g(T){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function m(T){let y=T.target;y.removeEventListener("dispose",m);let w=s.indexOf(y.__bindingPointIndex);s.splice(w,1),e.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function f(){for(let T in n)e.deleteBuffer(n[T]);s=[],n={},a={}}return{bind:l,update:h,dispose:f}}var op=class{constructor(e={}){let{canvas:t=um(),context:i=null,depth:r=!0,stencil:n=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,f=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=bt;let b=0,S=0,M=null,A=-1,x=null,_=new ft,R=new ft,D=null,F=new Be(0),N=0,k=t.width,H=t.height,ee=1,Y=null,se=null,ue=new ft(0,0,k,H),Te=new ft(0,0,k,H),Ge=!1,lt=new Qr,tt=!1,Q=!1,pe=new We,_e=new I,G=new ft,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function de(){return M===null?ee:1}let L=i;function Z(C,z){return t.getContext(C,z)}try{let C={alpha:!0,depth:r,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",Le,!1),L===null){let z="webgl2";if(L=Z(z,C),L===null)throw Z(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let J,te,j,me,he,ne,Xe,Ue,ke,P,E,O,V,q,$,Ee,ve,Pe,Ne,fe,ye,He,Oe,Me;function nt(){J=new cx(L),J.init(),He=new jy(L,J),te=new rx(L,J,e,He),j=new Wy(L,J),te.reversedDepthBuffer&&u&&j.buffers.depth.setReversed(!0),me=new px(L),he=new Py,ne=new Xy(L,J,j,he,te,He,me),Xe=new ax(y),Ue=new hx(y),ke=new x0(L),Oe=new tx(L,ke),P=new ux(L,ke,me,Oe),E=new mx(L,P,ke,me),Ne=new fx(L,te,ne),Ee=new nx(he),O=new Iy(y,Xe,Ue,J,te,Oe,Ee),V=new $y(y,he),q=new Dy,$=new zy(J),Pe=new ex(y,Xe,Ue,j,E,d,o),ve=new Vy(y,E,te),Me=new Qy(L,me,te,j),fe=new ix(L,J,me),ye=new dx(L,J,me),me.programs=O.programs,y.capabilities=te,y.extensions=J,y.properties=he,y.renderLists=q,y.shadowMap=ve,y.state=j,y.info=me}nt();let U=new Ky(y,L);this.xr=U,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=J.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=J.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(C){C!==void 0&&(ee=C,this.setSize(k,H,!1))},this.getSize=function(C){return C.set(k,H)},this.setSize=function(C,z,X=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,H=z,t.width=Math.floor(C*ee),t.height=Math.floor(z*ee),X===!0&&(t.style.width=C+"px",t.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(k*ee,H*ee).floor()},this.setDrawingBufferSize=function(C,z,X){k=C,H=z,ee=X,t.width=Math.floor(C*X),t.height=Math.floor(z*X),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(_)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,z,X,W){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,z,X,W),j.viewport(_.copy(ue).multiplyScalar(ee).round())},this.getScissor=function(C){return C.copy(Te)},this.setScissor=function(C,z,X,W){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,z,X,W),j.scissor(R.copy(Te).multiplyScalar(ee).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(C){j.setScissorTest(Ge=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){se=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,X=!0){let W=0;if(C){let B=!1;if(M!==null){let oe=M.texture.format;B=oe===Th||oe===wh||oe===bh}if(B){let oe=M.texture.type,we=oe===Xi||oe===Kr||oe===La||oe===Da||oe===yh||oe===Mh,Ae=Pe.getClearColor(),Ce=Pe.getClearAlpha(),Ze=Ae.r,qe=Ae.g,Ye=Ae.b;we?(p[0]=Ze,p[1]=qe,p[2]=Ye,p[3]=Ce,L.clearBufferuiv(L.COLOR,0,p)):(v[0]=Ze,v[1]=qe,v[2]=Ye,v[3]=Ce,L.clearBufferiv(L.COLOR,0,v))}else W|=L.COLOR_BUFFER_BIT}z&&(W|=L.DEPTH_BUFFER_BIT),X&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Pe.dispose(),q.dispose(),$.dispose(),he.dispose(),Xe.dispose(),Ue.dispose(),E.dispose(),Oe.dispose(),Me.dispose(),O.dispose(),U.dispose(),U.removeEventListener("sessionstart",De),U.removeEventListener("sessionend",je),$e.stop()};function Se(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=me.autoReset,z=ve.enabled,X=ve.autoUpdate,W=ve.needsUpdate,B=ve.type;nt(),me.autoReset=C,ve.enabled=z,ve.autoUpdate=X,ve.needsUpdate=W,ve.type=B}function Le(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ce(C){let z=C.target;z.removeEventListener("dispose",ce),re(z)}function re(C){Ie(C),he.remove(C)}function Ie(C){let z=he.get(C).programs;z!==void 0&&(z.forEach(function(X){O.releaseProgram(X)}),C.isShaderMaterial&&O.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,X,W,B,oe){z===null&&(z=ae);let we=B.isMesh&&B.matrixWorld.determinant()<0,Ae=Yi(C,z,X,W,B);j.setMaterial(W,we);let Ce=X.index,Ze=1;if(W.wireframe===!0){if(Ce=P.getWireframeAttribute(X),Ce===void 0)return;Ze=2}let qe=X.drawRange,Ye=X.attributes.position,ot=qe.start*Ze,dt=(qe.start+qe.count)*Ze;oe!==null&&(ot=Math.max(ot,oe.start*Ze),dt=Math.min(dt,(oe.start+oe.count)*Ze)),Ce!==null?(ot=Math.max(ot,0),dt=Math.min(dt,Ce.count)):Ye!=null&&(ot=Math.max(ot,0),dt=Math.min(dt,Ye.count));let Mt=dt-ot;if(Mt<0||Mt===1/0)return;Oe.setup(B,W,Ae,X,Ce);let Et,yt=fe;if(Ce!==null&&(Et=ke.get(Ce),yt=ye,yt.setIndex(Et)),B.isMesh)W.wireframe===!0?(j.setLineWidth(W.wireframeLinewidth*de()),yt.setMode(L.LINES)):yt.setMode(L.TRIANGLES);else if(B.isLine){let Fe=W.linewidth;Fe===void 0&&(Fe=1),j.setLineWidth(Fe*de()),B.isLineSegments?yt.setMode(L.LINES):B.isLineLoop?yt.setMode(L.LINE_LOOP):yt.setMode(L.LINE_STRIP)}else B.isPoints?yt.setMode(L.POINTS):B.isSprite&&yt.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)za("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))yt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Fe=B._multiDrawStarts,Gt=B._multiDrawCounts,Ji=B._multiDrawCount,Ci=Ce?ke.get(Ce).bytesPerElement:1,sn=he.get(W).currentProgram.getUniforms();for(let hi=0;hi<Ji;hi++)sn.setValue(L,"_gl_DrawID",hi),yt.render(Fe[hi]/Ci,Gt[hi])}else if(B.isInstancedMesh)yt.renderInstances(ot,Mt,B.count);else if(X.isInstancedBufferGeometry){let Fe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Gt=Math.min(X.instanceCount,Fe);yt.renderInstances(ot,Mt,Gt)}else yt.render(ot,Mt)};function ze(C,z,X){C.transparent===!0&&C.side===Rt&&C.forceSinglePass===!1?(C.side=li,C.needsUpdate=!0,Tt(C,z,X),C.side=lr,C.needsUpdate=!0,Tt(C,z,X),C.side=Rt):Tt(C,z,X)}this.compile=function(C,z,X=null){X===null&&(X=C),m=$.get(X),m.init(z),T.push(m),X.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),C!==X&&C.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let W=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let oe=B.material;if(oe)if(Array.isArray(oe))for(let we=0;we<oe.length;we++){let Ae=oe[we];ze(Ae,X,B),W.add(Ae)}else ze(oe,X,B),W.add(oe)}),m=T.pop(),W},this.compileAsync=function(C,z,X=null){let W=this.compile(C,z,X);return new Promise(B=>{function oe(){if(W.forEach(function(we){he.get(we).currentProgram.isReady()&&W.delete(we)}),W.size===0){B(C);return}setTimeout(oe,10)}J.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let _t=null;function K(C){_t&&_t(C)}function De(){$e.stop()}function je(){$e.start()}let $e=new ip;$e.setAnimationLoop(K),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(C){_t=C,U.setAnimationLoop(C),C===null?$e.stop():$e.start()},U.addEventListener("sessionstart",De),U.addEventListener("sessionend",je),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(z),z=U.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,z,M),m=$.get(C,T.length),m.init(z),T.push(m),pe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),lt.setFromProjectionMatrix(pe,Ni,z.reversedDepth),Q=this.localClippingEnabled,tt=Ee.init(this.clippingPlanes,Q),g=q.get(C,f.length),g.init(),f.push(g),U.enabled===!0&&U.isPresenting===!0){let oe=y.xr.getDepthSensingMesh();oe!==null&&et(oe,z,-1/0,y.sortObjects)}et(C,z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Y,se),xe=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,xe&&Pe.addToRenderList(g,C),this.info.render.frame++,tt===!0&&Ee.beginShadows();let X=m.state.shadowsArray;ve.render(X,C,z),tt===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,B=g.transmissive;if(m.setupLights(),z.isArrayCamera){let oe=z.cameras;if(B.length>0)for(let we=0,Ae=oe.length;we<Ae;we++){let Ce=oe[we];Pt(W,B,C,Ce)}xe&&Pe.render(C);for(let we=0,Ae=oe.length;we<Ae;we++){let Ce=oe[we];St(g,C,Ce,Ce.viewport)}}else B.length>0&&Pt(W,B,C,z),xe&&Pe.render(C),St(g,C,z);M!==null&&S===0&&(ne.updateMultisampleRenderTarget(M),ne.updateRenderTargetMipmap(M)),C.isScene===!0&&C.onAfterRender(y,C,z),Oe.resetDefaultState(),A=-1,x=null,T.pop(),T.length>0?(m=T[T.length-1],tt===!0&&Ee.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function et(C,z,X,W){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||lt.intersectsSprite(C)){W&&G.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pe);let oe=E.update(C),we=C.material;we.visible&&g.push(C,oe,we,X,G.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||lt.intersectsObject(C))){let oe=E.update(C),we=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),G.copy(C.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),G.copy(oe.boundingSphere.center)),G.applyMatrix4(C.matrixWorld).applyMatrix4(pe)),Array.isArray(we)){let Ae=oe.groups;for(let Ce=0,Ze=Ae.length;Ce<Ze;Ce++){let qe=Ae[Ce],Ye=we[qe.materialIndex];Ye&&Ye.visible&&g.push(C,oe,Ye,X,G.z,qe)}}else we.visible&&g.push(C,oe,we,X,G.z,null)}}let B=C.children;for(let oe=0,we=B.length;oe<we;oe++)et(B[oe],z,X,W)}function St(C,z,X,W){let B=C.opaque,oe=C.transmissive,we=C.transparent;m.setupLightsView(X),tt===!0&&Ee.setGlobalState(y.clippingPlanes,X),W&&j.viewport(_.copy(W)),B.length>0&&ut(B,z,X),oe.length>0&&ut(oe,z,X),we.length>0&&ut(we,z,X),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Pt(C,z,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new Jr(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Ga:Xi,minFilter:ar,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let B=m.state.transmissionRenderTarget[W.id],oe=W.viewport||_;B.setSize(oe.z*y.transmissionResolutionScale,oe.w*y.transmissionResolutionScale);let we=y.getRenderTarget(),Ae=y.getActiveCubeFace(),Ce=y.getActiveMipmapLevel();y.setRenderTarget(B),y.getClearColor(F),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),xe&&Pe.render(X);let Ze=y.toneMapping;y.toneMapping=wr;let qe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),tt===!0&&Ee.setGlobalState(y.clippingPlanes,W),ut(C,X,W),ne.updateMultisampleRenderTarget(B),ne.updateRenderTargetMipmap(B),J.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ot=0,dt=z.length;ot<dt;ot++){let Mt=z[ot],Et=Mt.object,yt=Mt.geometry,Fe=Mt.material,Gt=Mt.group;if(Fe.side===Rt&&Et.layers.test(W.layers)){let Ji=Fe.side;Fe.side=li,Fe.needsUpdate=!0,xt(Et,X,W,yt,Fe,Gt),Fe.side=Ji,Fe.needsUpdate=!0,Ye=!0}}Ye===!0&&(ne.updateMultisampleRenderTarget(B),ne.updateRenderTargetMipmap(B))}y.setRenderTarget(we,Ae,Ce),y.setClearColor(F,N),qe!==void 0&&(W.viewport=qe),y.toneMapping=Ze}function ut(C,z,X){let W=z.isScene===!0?z.overrideMaterial:null;for(let B=0,oe=C.length;B<oe;B++){let we=C[B],Ae=we.object,Ce=we.geometry,Ze=we.group,qe=we.material;qe.allowOverride===!0&&W!==null&&(qe=W),Ae.layers.test(X.layers)&&xt(Ae,z,X,Ce,qe,Ze)}}function xt(C,z,X,W,B,oe){C.onBeforeRender(y,z,X,W,B,oe),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(y,z,X,W,C,oe),B.transparent===!0&&B.side===Rt&&B.forceSinglePass===!1?(B.side=li,B.needsUpdate=!0,y.renderBufferDirect(X,z,W,B,C,oe),B.side=lr,B.needsUpdate=!0,y.renderBufferDirect(X,z,W,B,C,oe),B.side=Rt):y.renderBufferDirect(X,z,W,B,C,oe),C.onAfterRender(y,z,X,W,B,oe)}function Tt(C,z,X){z.isScene!==!0&&(z=ae);let W=he.get(C),B=m.state.lights,oe=m.state.shadowsArray,we=B.state.version,Ae=O.getParameters(C,B.state,oe,z,X),Ce=O.getProgramCacheKey(Ae),Ze=W.programs;W.environment=C.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(C.isMeshStandardMaterial?Ue:Xe).get(C.envMap||W.environment),W.envMapRotation=W.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",ce),Ze=new Map,W.programs=Ze);let qe=Ze.get(Ce);if(qe!==void 0){if(W.currentProgram===qe&&W.lightsStateVersion===we)return Lt(C,Ae),qe}else Ae.uniforms=O.getUniforms(C),C.onBeforeCompile(Ae,y),qe=O.acquireProgram(Ae,Ce),Ze.set(Ce,qe),W.uniforms=Ae.uniforms;let Ye=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=Ee.uniform),Lt(C,Ae),W.needsLights=pr(C),W.lightsStateVersion=we,W.needsLights&&(Ye.ambientLightColor.value=B.state.ambient,Ye.lightProbe.value=B.state.probe,Ye.directionalLights.value=B.state.directional,Ye.directionalLightShadows.value=B.state.directionalShadow,Ye.spotLights.value=B.state.spot,Ye.spotLightShadows.value=B.state.spotShadow,Ye.rectAreaLights.value=B.state.rectArea,Ye.ltc_1.value=B.state.rectAreaLTC1,Ye.ltc_2.value=B.state.rectAreaLTC2,Ye.pointLights.value=B.state.point,Ye.pointLightShadows.value=B.state.pointShadow,Ye.hemisphereLights.value=B.state.hemi,Ye.directionalShadowMap.value=B.state.directionalShadowMap,Ye.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ye.spotShadowMap.value=B.state.spotShadowMap,Ye.spotLightMatrix.value=B.state.spotLightMatrix,Ye.spotLightMap.value=B.state.spotLightMap,Ye.pointShadowMap.value=B.state.pointShadowMap,Ye.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=qe,W.uniformsList=null,qe}function Ut(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=to.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Lt(C,z){let X=he.get(C);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function Yi(C,z,X,W,B){z.isScene!==!0&&(z=ae),ne.resetTextureUnits();let oe=z.fog,we=W.isMeshStandardMaterial?z.environment:null,Ae=M===null?y.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ri,Ce=(W.isMeshStandardMaterial?Ue:Xe).get(W.envMap||we),Ze=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qe=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ye=!!X.morphAttributes.position,ot=!!X.morphAttributes.normal,dt=!!X.morphAttributes.color,Mt=wr;W.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Mt=y.toneMapping);let Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,yt=Et!==void 0?Et.length:0,Fe=he.get(W),Gt=m.state.lights;if(tt===!0&&(Q===!0||C!==x)){let Wt=C===x&&W.id===A;Ee.setState(W,C,Wt)}let Ji=!1;W.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Gt.state.version||Fe.outputColorSpace!==Ae||B.isBatchedMesh&&Fe.batching===!1||!B.isBatchedMesh&&Fe.batching===!0||B.isBatchedMesh&&Fe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Fe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Fe.instancing===!1||!B.isInstancedMesh&&Fe.instancing===!0||B.isSkinnedMesh&&Fe.skinning===!1||!B.isSkinnedMesh&&Fe.skinning===!0||B.isInstancedMesh&&Fe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Fe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Fe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Fe.instancingMorph===!1&&B.morphTexture!==null||Fe.envMap!==Ce||W.fog===!0&&Fe.fog!==oe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Ee.numPlanes||Fe.numIntersection!==Ee.numIntersection)||Fe.vertexAlphas!==Ze||Fe.vertexTangents!==qe||Fe.morphTargets!==Ye||Fe.morphNormals!==ot||Fe.morphColors!==dt||Fe.toneMapping!==Mt||Fe.morphTargetsCount!==yt)&&(Ji=!0):(Ji=!0,Fe.__version=W.version);let Ci=Fe.currentProgram;Ji===!0&&(Ci=Tt(W,z,B));let sn=!1,hi=!1,ua=!1,At=Ci.getUniforms(),gi=Fe.uniforms;if(j.useProgram(Ci.program)&&(sn=!0,hi=!0,ua=!0),W.id!==A&&(A=W.id,hi=!0),sn||x!==C){j.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),At.setValue(L,"projectionMatrix",C.projectionMatrix),At.setValue(L,"viewMatrix",C.matrixWorldInverse);let Wt=At.map.cameraPosition;Wt!==void 0&&Wt.setValue(L,_e.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&At.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&At.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,hi=!0,ua=!0)}if(B.isSkinnedMesh){At.setOptional(L,B,"bindMatrix"),At.setOptional(L,B,"bindMatrixInverse");let Wt=B.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),At.setValue(L,"boneTexture",Wt.boneTexture,ne))}B.isBatchedMesh&&(At.setOptional(L,B,"batchingTexture"),At.setValue(L,"batchingTexture",B._matricesTexture,ne),At.setOptional(L,B,"batchingIdTexture"),At.setValue(L,"batchingIdTexture",B._indirectTexture,ne),At.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&At.setValue(L,"batchingColorTexture",B._colorsTexture,ne));let vi=X.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&Ne.update(B,X,Ci),(hi||Fe.receiveShadow!==B.receiveShadow)&&(Fe.receiveShadow=B.receiveShadow,At.setValue(L,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(gi.envMap.value=Ce,gi.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(gi.envMapIntensity.value=z.environmentIntensity),hi&&(At.setValue(L,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&ki(gi,ua),oe&&W.fog===!0&&V.refreshFogUniforms(gi,oe),V.refreshMaterialUniforms(gi,W,ee,H,m.state.transmissionRenderTarget[C.id]),to.upload(L,Ut(Fe),gi,ne)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(to.upload(L,Ut(Fe),gi,ne),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&At.setValue(L,"center",B.center),At.setValue(L,"modelViewMatrix",B.modelViewMatrix),At.setValue(L,"normalMatrix",B.normalMatrix),At.setValue(L,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Wt=W.uniformsGroups;for(let Ri=0,Po=Wt.length;Ri<Po;Ri++){let Or=Wt[Ri];Me.update(Or,Ci),Me.bind(Or,Ci)}}return Ci}function ki(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function pr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(C,z,X){let W=he.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),he.get(C.texture).__webglTexture=z,he.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let X=he.get(C);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let Zi=L.createFramebuffer();this.setRenderTarget=function(C,z=0,X=0){M=C,b=z,S=X;let W=!0,B=null,oe=!1,we=!1;if(C){let Ae=he.get(C);if(Ae.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Ae.__webglFramebuffer===void 0)ne.setupRenderTarget(C);else if(Ae.__hasExternalTextures)ne.rebindTextures(C,he.get(C.texture).__webglTexture,he.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let qe=C.depthTexture;if(Ae.__boundDepthTexture!==qe){if(qe!==null&&he.has(qe)&&(C.width!==qe.image.width||C.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(C)}}let Ce=C.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(we=!0);let Ze=he.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[z])?B=Ze[z][X]:B=Ze[z],oe=!0):C.samples>0&&ne.useMultisampledRTT(C)===!1?B=he.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?B=Ze[X]:B=Ze,_.copy(C.viewport),R.copy(C.scissor),D=C.scissorTest}else _.copy(ue).multiplyScalar(ee).floor(),R.copy(Te).multiplyScalar(ee).floor(),D=Ge;if(X!==0&&(B=Zi),j.bindFramebuffer(L.FRAMEBUFFER,B)&&W&&j.drawBuffers(C,B),j.viewport(_),j.scissor(R),j.setScissorTest(D),oe){let Ae=he.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae.__webglTexture,X)}else if(we){let Ae=z;for(let Ce=0;Ce<C.textures.length;Ce++){let Ze=he.get(C.textures[Ce]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ce,Ze.__webglTexture,X,Ae)}}else if(C!==null&&X!==0){let Ae=he.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ae.__webglTexture,X)}A=-1},this.readRenderTargetPixels=function(C,z,X,W,B,oe,we,Ae=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=he.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){j.bindFramebuffer(L.FRAMEBUFFER,Ce);try{let Ze=C.textures[Ae],qe=Ze.format,Ye=Ze.type;if(!te.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-W&&X>=0&&X<=C.height-B&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ae),L.readPixels(z,X,W,B,He.convert(qe),He.convert(Ye),oe))}finally{let Ze=M!==null?he.get(M).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(C,z,X,W,B,oe,we,Ae=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=he.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce)if(z>=0&&z<=C.width-W&&X>=0&&X<=C.height-B){j.bindFramebuffer(L.FRAMEBUFFER,Ce);let Ze=C.textures[Ae],qe=Ze.format,Ye=Ze.type;if(!te.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.bufferData(L.PIXEL_PACK_BUFFER,oe.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ae),L.readPixels(z,X,W,B,He.convert(qe),He.convert(Ye),0);let dt=M!==null?he.get(M).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,dt);let Mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await dm(L,Mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,oe),L.deleteBuffer(ot),L.deleteSync(Mt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,X=0){let W=Math.pow(2,-X),B=Math.floor(C.image.width*W),oe=Math.floor(C.image.height*W),we=z!==null?z.x:0,Ae=z!==null?z.y:0;ne.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,we,Ae,B,oe),j.unbindTexture()};let Ki=L.createFramebuffer(),Ai=L.createFramebuffer();this.copyTextureToTexture=function(C,z,X=null,W=null,B=0,oe=null){oe===null&&(B!==0?(za("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=B,B=0):oe=0);let we,Ae,Ce,Ze,qe,Ye,ot,dt,Mt,Et=C.isCompressedTexture?C.mipmaps[oe]:C.image;if(X!==null)we=X.max.x-X.min.x,Ae=X.max.y-X.min.y,Ce=X.isBox3?X.max.z-X.min.z:1,Ze=X.min.x,qe=X.min.y,Ye=X.isBox3?X.min.z:0;else{let vi=Math.pow(2,-B);we=Math.floor(Et.width*vi),Ae=Math.floor(Et.height*vi),C.isDataArrayTexture?Ce=Et.depth:C.isData3DTexture?Ce=Math.floor(Et.depth*vi):Ce=1,Ze=0,qe=0,Ye=0}W!==null?(ot=W.x,dt=W.y,Mt=W.z):(ot=0,dt=0,Mt=0);let yt=He.convert(z.format),Fe=He.convert(z.type),Gt;z.isData3DTexture?(ne.setTexture3D(z,0),Gt=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ne.setTexture2DArray(z,0),Gt=L.TEXTURE_2D_ARRAY):(ne.setTexture2D(z,0),Gt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let Ji=L.getParameter(L.UNPACK_ROW_LENGTH),Ci=L.getParameter(L.UNPACK_IMAGE_HEIGHT),sn=L.getParameter(L.UNPACK_SKIP_PIXELS),hi=L.getParameter(L.UNPACK_SKIP_ROWS),ua=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Et.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Et.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ye);let At=C.isDataArrayTexture||C.isData3DTexture,gi=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let vi=he.get(C),Wt=he.get(z),Ri=he.get(vi.__renderTarget),Po=he.get(Wt.__renderTarget);j.bindFramebuffer(L.READ_FRAMEBUFFER,Ri.__webglFramebuffer),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,Po.__webglFramebuffer);for(let Or=0;Or<Ce;Or++)At&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,he.get(C).__webglTexture,B,Ye+Or),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,he.get(z).__webglTexture,oe,Mt+Or)),L.blitFramebuffer(Ze,qe,we,Ae,ot,dt,we,Ae,L.DEPTH_BUFFER_BIT,L.NEAREST);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||C.isRenderTargetTexture||he.has(C)){let vi=he.get(C),Wt=he.get(z);j.bindFramebuffer(L.READ_FRAMEBUFFER,Ki),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ai);for(let Ri=0;Ri<Ce;Ri++)At?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vi.__webglTexture,B,Ye+Ri):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vi.__webglTexture,B),gi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wt.__webglTexture,oe,Mt+Ri):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wt.__webglTexture,oe),B!==0?L.blitFramebuffer(Ze,qe,we,Ae,ot,dt,we,Ae,L.COLOR_BUFFER_BIT,L.NEAREST):gi?L.copyTexSubImage3D(Gt,oe,ot,dt,Mt+Ri,Ze,qe,we,Ae):L.copyTexSubImage2D(Gt,oe,ot,dt,Ze,qe,we,Ae);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else gi?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Gt,oe,ot,dt,Mt,we,Ae,Ce,yt,Fe,Et.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Gt,oe,ot,dt,Mt,we,Ae,Ce,yt,Et.data):L.texSubImage3D(Gt,oe,ot,dt,Mt,we,Ae,Ce,yt,Fe,Et):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,oe,ot,dt,we,Ae,yt,Fe,Et.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,oe,ot,dt,Et.width,Et.height,yt,Et.data):L.texSubImage2D(L.TEXTURE_2D,oe,ot,dt,we,Ae,yt,Fe,Et);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ji),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ci),L.pixelStorei(L.UNPACK_SKIP_PIXELS,sn),L.pixelStorei(L.UNPACK_SKIP_ROWS,hi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ua),oe===0&&z.generateMipmaps&&L.generateMipmap(Gt),j.unbindTexture()},this.initRenderTarget=function(C){he.get(C).__webglFramebuffer===void 0&&ne.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ne.setTextureCube(C,0):C.isData3DTexture?ne.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ne.setTexture2DArray(C,0):ne.setTexture2D(C,0),j.unbindTexture()},this.resetState=function(){b=0,S=0,M=null,j.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function Du(e,t){if(t===Ff)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===ah||t===Yu){let i=e.getIndex();if(i===null){let s=[],o=e.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);e.setIndex(s),i=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let r=i.count-2,n=[];if(t===ah)for(let s=1;s<=r;s++)n.push(i.getX(0)),n.push(i.getX(s)),n.push(i.getX(s+1));else for(let s=0;s<r;s++)s%2===0?(n.push(i.getX(s)),n.push(i.getX(s+1)),n.push(i.getX(s+2))):(n.push(i.getX(s+2)),n.push(i.getX(s+1)),n.push(i.getX(s)));n.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=e.clone();return a.setIndex(n),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}var jh=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new n1(t)}),this.register(function(t){return new a1(t)}),this.register(function(t){return new f1(t)}),this.register(function(t){return new m1(t)}),this.register(function(t){return new g1(t)}),this.register(function(t){return new o1(t)}),this.register(function(t){return new l1(t)}),this.register(function(t){return new h1(t)}),this.register(function(t){return new c1(t)}),this.register(function(t){return new r1(t)}),this.register(function(t){return new u1(t)}),this.register(function(t){return new s1(t)}),this.register(function(t){return new p1(t)}),this.register(function(t){return new d1(t)}),this.register(function(t){return new t1(t)}),this.register(function(t){return new v1(t)}),this.register(function(t){return new _1(t)})}load(e,t,i,r){let n=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ia.extractUrlBase(e);a=Ia.resolveURL(l,this.path)}else a=Ia.extractUrlBase(e);this.manager.itemStart(e);let s=function(l){r?r(l):console.error(l),n.manager.itemError(e),n.manager.itemEnd(e)},o=new ep(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{n.parse(l,a,function(h){t(h),n.manager.itemEnd(e)},s)}catch(h){s(h)}},i,s)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let n,a={},s={},o=new TextDecoder;if(typeof e=="string")n=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===lp){try{a[st.KHR_BINARY_GLTF]=new x1(e)}catch(h){r&&r(h);return}n=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else n=JSON.parse(o.decode(e));else n=e;if(n.asset===void 0||n.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new L1(n,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let c=this.pluginCallbacks[h](l);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[c.name]=c,a[c.name]=!0}if(n.extensionsUsed)for(let h=0;h<n.extensionsUsed.length;++h){let c=n.extensionsUsed[h],u=n.extensionsRequired||[];switch(c){case st.KHR_MATERIALS_UNLIT:a[c]=new i1;break;case st.KHR_DRACO_MESH_COMPRESSION:a[c]=new y1(n,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[c]=new M1;break;case st.KHR_MESH_QUANTIZATION:a[c]=new S1;break;default:u.indexOf(c)>=0&&s[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}l.setExtensions(a),l.setPlugins(s),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,n){i.parse(e,t,r,n)})}};function e1(){let e={};return{get:function(t){return e[t]},add:function(t,i){e[t]=i},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},t1=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let n=t[i];n.extensions&&n.extensions[this.name]&&n.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,n.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let n=t.json,a=((n.extensions&&n.extensions[this.name]||{}).lights||[])[e],s,o=new Be(16777215);a.color!==void 0&&o.setRGB(a.color[0],a.color[1],a.color[2],ri);let l=a.range!==void 0?a.range:0;switch(a.type){case"directional":s=new Vh(o),s.target.position.set(0,0,-1),s.add(s.target);break;case"point":s=new a0(o),s.distance=l;break;case"spot":s=new r0(o),s.distance=l,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,s.angle=a.spot.outerConeAngle,s.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,s.target.position.set(0,0,-1),s.add(s.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return s.position.set(0,0,0),Gi(s,a),a.intensity!==void 0&&(s.intensity=a.intensity),s.name=t.createUniqueName(a.name||"light_"+e),r=Promise.resolve(s),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],n=(r.extensions&&r.extensions[this.name]||{}).light;return n===void 0?null:this._loadLight(n).then(function(a){return i._getNodeRef(t.cache,n,a)})}},i1=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return oi}extendParams(e,t,i){let r=[];e.color=new Be(1,1,1),e.opacity=1;let n=t.pbrMetallicRoughness;if(n){if(Array.isArray(n.baseColorFactor)){let a=n.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ri),e.opacity=a[3]}n.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",n.baseColorTexture,bt))}return Promise.all(r)}},r1=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},n1=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let n=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&n.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&n.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(n.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(s,s)}return Promise.all(n)}},a1=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},s1=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let n=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&n.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&n.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(n)}},o1=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let n=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],ri)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&n.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,bt)),a.sheenRoughnessTexture!==void 0&&n.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(n)}},l1=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let n=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&n.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(n)}},h1=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let n=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&n.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let s=a.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(s[0],s[1],s[2],ri),Promise.all(n)}},c1=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},u1=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let n=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&n.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let s=a.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(s[0],s[1],s[2],ri),a.specularColorTexture!==void 0&&n.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,bt)),Promise.all(n)}},d1=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let n=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&n.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(n)}},p1=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let n=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&n.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(n)}},f1=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let n=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,n.source,a)}},m1=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,n=r.textures[e];if(!n.extensions||!n.extensions[t])return null;let a=n.extensions[t],s=r.images[a.source],o=i.textureLoader;if(s.uri){let l=i.options.manager.getHandler(s.uri);l!==null&&(o=l)}return i.loadTextureImage(e,a.source,o)}},g1=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,n=r.textures[e];if(!n.extensions||!n.extensions[t])return null;let a=n.extensions[t],s=r.images[a.source],o=i.textureLoader;if(s.uri){let l=i.options.manager.getHandler(s.uri);l!==null&&(o=l)}return i.loadTextureImage(e,a.source,o)}},v1=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],n=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return n.then(function(s){let o=r.byteOffset||0,l=r.byteLength||0,h=r.count,c=r.byteStride,u=new Uint8Array(s,o,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,c,u,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*c);return a.decodeGltfBuffer(new Uint8Array(d),h,c,u,r.mode,r.filter),d})})}else return null}},_1=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let o of r.primitives)if(o.mode!==xi.TRIANGLES&&o.mode!==xi.TRIANGLE_STRIP&&o.mode!==xi.TRIANGLE_FAN&&o.mode!==void 0)return null;let n=i.extensions[this.name].attributes,a=[],s={};for(let o in n)a.push(this.parser.getDependency("accessor",n[o]).then(l=>(s[o]=l,s[o])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(o=>{let l=o.pop(),h=l.isGroup?l.children:[l],c=o[0].count,u=[];for(let d of h){let p=new We,v=new I,g=new Yt,m=new I(1,1,1),f=new Wa(d.geometry,d.material,c);for(let T=0;T<c;T++)s.TRANSLATION&&v.fromBufferAttribute(s.TRANSLATION,T),s.ROTATION&&g.fromBufferAttribute(s.ROTATION,T),s.SCALE&&m.fromBufferAttribute(s.SCALE,T),f.setMatrixAt(T,p.compose(v,g,m));for(let T in s)if(T==="_COLOR_0"){let y=s[T];f.instanceColor=new hh(y.array,y.itemSize,y.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&d.geometry.setAttribute(T,s[T]);Dt.prototype.copy.call(f,d),this.parser.assignFinalMaterial(f),u.push(f)}return l.isGroup?(l.clear(),l.add(...u),l):u[0]}))}},lp="glTF",ba=12,Uu={JSON:1313821514,BIN:5130562},x1=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ba),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-ba,n=new DataView(e,ba),a=0;for(;a<r;){let s=n.getUint32(a,!0);a+=4;let o=n.getUint32(a,!0);if(a+=4,o===Uu.JSON){let l=new Uint8Array(e,ba+a,s);this.content=i.decode(l)}else if(o===Uu.BIN){let l=ba+a;this.body=e.slice(l,l+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},y1=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,n=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,s={},o={},l={};for(let h in a){let c=fh[h]||h.toLowerCase();s[c]=a[h]}for(let h in e.attributes){let c=fh[h]||h.toLowerCase();if(a[h]!==void 0){let u=i.accessors[e.attributes[h]],d=Dn[u.componentType];l[c]=d.name,o[c]=u.normalized===!0}}return t.getDependency("bufferView",n).then(function(h){return new Promise(function(c,u){r.decodeDracoFile(h,function(d){for(let p in d.attributes){let v=d.attributes[p],g=o[p];g!==void 0&&(v.normalized=g)}c(d)},s,l,ri,u)})})}},M1=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},S1=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},hp=class extends qa{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,n=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[n+a];return t}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=s*2,l=s*3,h=r-t,c=(i-t)/h,u=c*c,d=u*c,p=e*l,v=p-l,g=-2*d+3*u,m=d-u,f=1-g,T=m-u+c;for(let y=0;y!==s;y++){let w=a[v+y+s],b=a[v+y+o]*h,S=a[p+y+s],M=a[p+y]*h;n[y]=f*w+T*b+g*S+m*M}return n}},b1=new Yt,w1=class extends hp{interpolate_(e,t,i,r){let n=super.interpolate_(e,t,i,r);return b1.fromArray(n).normalize().toArray(n),n}},xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Dn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nu={9728:ii,9729:di,9984:ku,9985:Ys,9986:wa,9987:ar},Ou={33071:Sr,33648:io,10497:Tr},_l={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},T1={CUBICSPLINE:void 0,LINEAR:Fa,STEP:Oa},xl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function E1(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:lr})),e.DefaultMaterial}function Gr(e,t,i){for(let r in i.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=i.extensions[r])}function Gi(e,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function A1(e,t,i){let r=!1,n=!1,a=!1;for(let h=0,c=t.length;h<c;h++){let u=t[h];if(u.POSITION!==void 0&&(r=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(a=!0),r&&n&&a)break}if(!r&&!n&&!a)return Promise.resolve(e);let s=[],o=[],l=[];for(let h=0,c=t.length;h<c;h++){let u=t[h];if(r){let d=u.POSITION!==void 0?i.getDependency("accessor",u.POSITION):e.attributes.position;s.push(d)}if(n){let d=u.NORMAL!==void 0?i.getDependency("accessor",u.NORMAL):e.attributes.normal;o.push(d)}if(a){let d=u.COLOR_0!==void 0?i.getDependency("accessor",u.COLOR_0):e.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(h){let c=h[0],u=h[1],d=h[2];return r&&(e.morphAttributes.position=c),n&&(e.morphAttributes.normal=u),a&&(e.morphAttributes.color=d),e.morphTargetsRelative=!0,e})}function C1(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let i=0,r=t.weights.length;i<r;i++)e.morphTargetInfluences[i]=t.weights[i];if(t.extras&&Array.isArray(t.extras.targetNames)){let i=t.extras.targetNames;if(e.morphTargetInfluences.length===i.length){e.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++)e.morphTargetDictionary[i[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function R1(e){let t,i=e.extensions&&e.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(i?t="draco:"+i.bufferView+":"+i.indices+":"+yl(i.attributes):t=e.indices+":"+yl(e.attributes)+":"+e.mode,e.targets!==void 0)for(let r=0,n=e.targets.length;r<n;r++)t+=":"+yl(e.targets[r]);return t}function yl(e){let t="",i=Object.keys(e).sort();for(let r=0,n=i.length;r<n;r++)t+=i[r]+":"+e[i[r]]+";";return t}function mh(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function I1(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var P1=new We,L1=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new e1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,n=!1,a=-1;if(typeof navigator<"u"){let s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;let o=s.match(/Version\/(\d+)/);r=i&&o?parseInt(o[1],10):-1,n=s.indexOf("Firefox")>-1,a=n?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||n&&a<98?this.textureLoader=new zh(this.options.manager):this.textureLoader=new o0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ep(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,n=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let s={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return Gr(n,s,r),Gi(s,r),Promise.all(i._invokeAll(function(o){return o.afterRoot&&o.afterRoot(s)})).then(function(){for(let o of s.scenes)o.updateMatrixWorld();e(s)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,n=t.length;r<n;r++){let a=t[r].joints;for(let s=0,o=a.length;s<o;s++)e[a[s]].isBone=!0}for(let r=0,n=e.length;r<n;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),n=(a,s)=>{let o=this.associations.get(a);o!=null&&this.associations.set(s,o);for(let[l,h]of a.children.entries())n(h,s.children[l])};return n(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let n=e(t[r]);n&&i.push(n)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(n){return n.loadNode&&n.loadNode(t)});break;case"mesh":r=this._invokeOne(function(n){return n.loadMesh&&n.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(n){return n.loadBufferView&&n.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(n){return n.loadMaterial&&n.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(n){return n.loadTexture&&n.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(n){return n.loadAnimation&&n.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(n,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(n,a){i.load(Ia.resolveURL(t.uri,r.path),n,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,n=t.byteOffset||0;return i.slice(n,n+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=_l[r.type],s=Dn[r.componentType],o=r.normalized===!0,l=new s(r.count*a);return Promise.resolve(new Vt(l,a,o))}let n=[];return r.bufferView!==void 0?n.push(this.getDependency("bufferView",r.bufferView)):n.push(null),r.sparse!==void 0&&(n.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),n.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(n).then(function(a){let s=a[0],o=_l[r.type],l=Dn[r.componentType],h=l.BYTES_PER_ELEMENT,c=h*o,u=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,v,g;if(d&&d!==c){let m=Math.floor(u/d),f="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,T=t.cache.get(f);T||(v=new l(s,m*d,r.count*d/h),T=new fd(v,d/h),t.cache.add(f,T)),g=new lh(T,o,u%d/h,p)}else s===null?v=new l(r.count*o):v=new l(s,u,r.count*o),g=new Vt(v,o,p);if(r.sparse!==void 0){let m=_l.SCALAR,f=Dn[r.sparse.indices.componentType],T=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,w=new f(a[1],T,r.sparse.count*m),b=new l(a[2],y,r.sparse.count*o);s!==null&&(g=new Vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,M=w.length;S<M;S++){let A=w[S];if(g.setX(A,b[S*o]),o>=2&&g.setY(A,b[S*o+1]),o>=3&&g.setZ(A,b[S*o+2]),o>=4&&g.setW(A,b[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,n=t.images[r],a=this.textureLoader;if(n.uri){let s=i.manager.getHandler(n.uri);s!==null&&(a=s)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let r=this,n=this.json,a=n.textures[e],s=n.images[t],o=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||s.name||"",h.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(h.name=s.uri);let c=(n.samplers||{})[a.sampler]||{};return h.magFilter=Nu[c.magFilter]||di,h.minFilter=Nu[c.minFilter]||ar,h.wrapS=Ou[c.wrapS]||Tr,h.wrapT=Ou[c.wrapT]||Tr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ii&&h.minFilter!==di,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let i=this,r=this.json,n=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(c=>c.clone());let a=r.images[e],s=self.URL||self.webkitURL,o=a.uri||"",l=!1;if(a.bufferView!==void 0)o=i.getDependency("bufferView",a.bufferView).then(function(c){l=!0;let u=new Blob([c],{type:a.mimeType});return o=s.createObjectURL(u),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(o).then(function(c){return new Promise(function(u,d){let p=u;t.isImageBitmapLoader===!0&&(p=function(v){let g=new ni(v);g.needsUpdate=!0,u(g)}),t.load(Ia.resolveURL(c,n.path),p,void 0,d)})}).then(function(c){return l===!0&&s.revokeObjectURL(o),Gi(c,a),c.userData.mimeType=a.mimeType||I1(a.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),c});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let n=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),n.extensions[st.KHR_TEXTURE_TRANSFORM]){let s=i.extensions!==void 0?i.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(s){let o=n.associations.get(a);a=n.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),n.associations.set(a,o)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,n=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let s="PointsMaterial:"+i.uuid,o=this.cache.get(s);o||(o=new Md,Si.prototype.copy.call(o,i),o.color.copy(i.color),o.map=i.map,o.sizeAttenuation=!1,this.cache.add(s,o)),i=o}else if(e.isLine){let s="LineBasicMaterial:"+i.uuid,o=this.cache.get(s);o||(o=new uo,Si.prototype.copy.call(o,i),o.color.copy(i.color),o.map=i.map,this.cache.add(s,o)),i=o}if(r||n||a){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),n&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let o=this.cache.get(s);o||(o=i.clone(),n&&(o.vertexColors=!0),a&&(o.flatShading=!0),r&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(s,o),this.associations.set(o,this.associations.get(i))),i=o}e.material=i}getMaterialType(){return tn}loadMaterial(e){let t=this,i=this.json,r=this.extensions,n=i.materials[e],a,s={},o=n.extensions||{},l=[];if(o[st.KHR_MATERIALS_UNLIT]){let c=r[st.KHR_MATERIALS_UNLIT];a=c.getMaterialType(),l.push(c.extendParams(s,n,t))}else{let c=n.pbrMetallicRoughness||{};if(s.color=new Be(1,1,1),s.opacity=1,Array.isArray(c.baseColorFactor)){let u=c.baseColorFactor;s.color.setRGB(u[0],u[1],u[2],ri),s.opacity=u[3]}c.baseColorTexture!==void 0&&l.push(t.assignTexture(s,"map",c.baseColorTexture,bt)),s.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,s.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,"metalnessMap",c.metallicRoughnessTexture)),l.push(t.assignTexture(s,"roughnessMap",c.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,s)})))}n.doubleSided===!0&&(s.side=Rt);let h=n.alphaMode||xl.OPAQUE;if(h===xl.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,h===xl.MASK&&(s.alphaTest=n.alphaCutoff!==void 0?n.alphaCutoff:.5)),n.normalTexture!==void 0&&a!==oi&&(l.push(t.assignTexture(s,"normalMap",n.normalTexture)),s.normalScale=new le(1,1),n.normalTexture.scale!==void 0)){let c=n.normalTexture.scale;s.normalScale.set(c,c)}if(n.occlusionTexture!==void 0&&a!==oi&&(l.push(t.assignTexture(s,"aoMap",n.occlusionTexture)),n.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=n.occlusionTexture.strength)),n.emissiveFactor!==void 0&&a!==oi){let c=n.emissiveFactor;s.emissive=new Be().setRGB(c[0],c[1],c[2],ri)}return n.emissiveTexture!==void 0&&a!==oi&&l.push(t.assignTexture(s,"emissiveMap",n.emissiveTexture,bt)),Promise.all(l).then(function(){let c=new a(s);return n.name&&(c.name=n.name),Gi(c,n),t.associations.set(c,{materials:e}),n.extensions&&Gr(r,c,n),c})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function n(s){return i[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(o){return Fu(o,s,t)})}let a=[];for(let s=0,o=e.length;s<o;s++){let l=e[s],h=R1(l),c=r[h];if(c)a.push(c.promise);else{let u;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?u=n(l):u=Fu(new ct,l,t),r[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,r=this.extensions,n=i.meshes[e],a=n.primitives,s=[];for(let o=0,l=a.length;o<l;o++){let h=a[o].material===void 0?E1(this.cache):this.getDependency("material",a[o].material);s.push(h)}return s.push(t.loadGeometries(a)),Promise.all(s).then(function(o){let l=o.slice(0,o.length-1),h=o[o.length-1],c=[];for(let d=0,p=h.length;d<p;d++){let v=h[d],g=a[d],m,f=l[d];if(g.mode===xi.TRIANGLES||g.mode===xi.TRIANGLE_STRIP||g.mode===xi.TRIANGLE_FAN||g.mode===void 0)m=n.isSkinnedMesh===!0?new zm(v,f):new wt(v,f),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===xi.TRIANGLE_STRIP?m.geometry=Du(m.geometry,Yu):g.mode===xi.TRIANGLE_FAN&&(m.geometry=Du(m.geometry,ah));else if(g.mode===xi.LINES)m=new Lh(v,f);else if(g.mode===xi.LINE_STRIP)m=new Ph(v,f);else if(g.mode===xi.LINE_LOOP)m=new Ym(v,f);else if(g.mode===xi.POINTS)m=new Zm(v,f);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&C1(m,n),m.name=t.createUniqueName(n.name||"mesh_"+e),Gi(m,n),g.extensions&&Gr(r,m,g),t.assignFinalMaterial(m),c.push(m)}for(let d=0,p=c.length;d<p;d++)t.associations.set(c[d],{meshes:e,primitives:d});if(c.length===1)return n.extensions&&Gr(r,c[0],n),c[0];let u=new Ot;n.extensions&&Gr(r,u,n),t.associations.set(u,{meshes:e});for(let d=0,p=c.length;d<p;d++)u.add(c[d]);return u})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new qt(cm.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Hh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Gi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,n=t.joints.length;r<n;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let n=r.pop(),a=r,s=[],o=[];for(let l=0,h=a.length;l<h;l++){let c=a[l];if(c){s.push(c);let u=new We;n!==null&&u.fromArray(n.array,l*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Hm(s,o)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],n=r.name?r.name:"animation_"+e,a=[],s=[],o=[],l=[],h=[];for(let c=0,u=r.channels.length;c<u;c++){let d=r.channels[c],p=r.samplers[d.sampler],v=d.target,g=v.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,f=r.parameters!==void 0?r.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),s.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",f)),l.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(h)]).then(function(c){let u=c[0],d=c[1],p=c[2],v=c[3],g=c[4],m=[];for(let T=0,y=u.length;T<y;T++){let w=u[T],b=d[T],S=p[T],M=v[T],A=g[T];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let x=i._createAnimationTracks(w,b,S,M,A);if(x)for(let _=0;_<x.length;_++)m.push(x[_])}let f=new Zg(n,void 0,m);return Gi(f,r),f})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(n){let a=i._getNodeRef(i.meshCache,r.mesh,n);return r.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let o=0,l=r.weights.length;o<l;o++)s.morphTargetInfluences[o]=r.weights[o]}),a})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],n=i._loadNodeShallow(e),a=[],s=r.children||[];for(let l=0,h=s.length;l<h;l++)a.push(i.getDependency("node",s[l]));let o=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([n,Promise.all(a),o]).then(function(l){let h=l[0],c=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,P1)});for(let d=0,p=c.length;d<p;d++)h.add(c[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let n=t.nodes[e],a=n.name?r.createUniqueName(n.name):"",s=[],o=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&s.push(o),n.camera!==void 0&&s.push(r.getDependency("camera",n.camera).then(function(l){return r._getNodeRef(r.cameraCache,n.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){s.push(l)}),this.nodeCache[e]=Promise.all(s).then(function(l){let h;if(n.isBone===!0?h=new co:l.length>1?h=new Ot:l.length===1?h=l[0]:h=new Dt,h!==l[0])for(let c=0,u=l.length;c<u;c++)h.add(l[c]);if(n.name&&(h.userData.name=n.name,h.name=a),Gi(h,n),n.extensions&&Gr(i,h,n),n.matrix!==void 0){let c=new We;c.fromArray(n.matrix),h.applyMatrix4(c)}else n.translation!==void 0&&h.position.fromArray(n.translation),n.rotation!==void 0&&h.quaternion.fromArray(n.rotation),n.scale!==void 0&&h.scale.fromArray(n.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(n.mesh!==void 0&&r.meshCache.refs[n.mesh]>1){let c=r.associations.get(h);r.associations.set(h,{...c})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,n=new Ot;i.name&&(n.name=r.createUniqueName(i.name)),Gi(n,i),i.extensions&&Gr(t,n,i);let a=i.nodes||[],s=[];for(let o=0,l=a.length;o<l;o++)s.push(r.getDependency("node",a[o]));return Promise.all(s).then(function(o){for(let h=0,c=o.length;h<c;h++)n.add(o[h]);let l=h=>{let c=new Map;for(let[u,d]of r.associations)(u instanceof Si||u instanceof ni)&&c.set(u,d);return h.traverse(u=>{let d=r.associations.get(u);d!=null&&c.set(u,d)}),c};return r.associations=l(n),n})}_createAnimationTracks(e,t,i,r,n){let a=[],s=e.name?e.name:e.uuid,o=[];yr[n.path]===yr.weights?e.traverse(function(u){u.morphTargetInfluences&&o.push(u.name?u.name:u.uuid)}):o.push(s);let l;switch(yr[n.path]){case yr.weights:l=Hn;break;case yr.rotation:l=Vn;break;case yr.translation:case yr.scale:l=Gn;break;default:i.itemSize===1?l=Hn:l=Gn;break}let h=r.interpolation!==void 0?T1[r.interpolation]:Fa,c=this._getArrayFromAccessor(i);for(let u=0,d=o.length;u<d;u++){let p=new l(o[u]+"."+yr[n.path],t.array,c,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=mh(t.constructor),r=new Float32Array(t.length);for(let n=0,a=t.length;n<a;n++)r[n]=t[n]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(t){let i=this instanceof Vn?w1:hp;return new i(this.times,this.values,this.getValueSize()/3,t)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function D1(e,t,i){let r=t.attributes,n=new Oi;if(r.POSITION!==void 0){let o=i.json.accessors[r.POSITION],l=o.min,h=o.max;if(l!==void 0&&h!==void 0){if(n.set(new I(l[0],l[1],l[2]),new I(h[0],h[1],h[2])),o.normalized){let c=mh(Dn[o.componentType]);n.min.multiplyScalar(c),n.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=t.targets;if(a!==void 0){let o=new I,l=new I;for(let h=0,c=a.length;h<c;h++){let u=a[h];if(u.POSITION!==void 0){let d=i.json.accessors[u.POSITION],p=d.min,v=d.max;if(p!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),d.normalized){let g=mh(Dn[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}e.boundingBox=n;let s=new Zt;n.getCenter(s.center),s.radius=n.min.distanceTo(n.max)/2,e.boundingSphere=s}function Fu(e,t,i){let r=t.attributes,n=[];function a(s,o){return i.getDependency("accessor",s).then(function(l){e.setAttribute(o,l)})}for(let s in r){let o=fh[s]||s.toLowerCase();o in e.attributes||n.push(a(r[s],o))}if(t.indices!==void 0&&!e.index){let s=i.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});n.push(s)}return ht.workingColorSpace!==ri&&"COLOR_0"in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Gi(e,t),D1(e,t,i),Promise.all(n).then(function(){return t.targets!==void 0?A1(e,t.targets,i):e})}/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/var U1=new Yn(.5,10,7),N1=new tn({roughness:.59,metalness:.045,envMapIntensity:.72}),rn=(...e)=>new I(...e),cp=rn(0,1,0);function up(e,t,i){let r=e.outfits[i],n=new Ot,a={},s=new Wa(U1,N1,r.length),[o,l,h,c]=e.seats[t];n.position.set(o,l,h),n.scale.setScalar(c),n.add(s);let u=(b,S,M,A,x)=>{let _=new co;return _.name=b,S.add(_),_.position.set(M,A,x),a[b]=_,_},d=u("pelvis",n,0,0,0),p=u("spine",d,0,.394,.077);u("neck",p,0,.081,-.008),u("head",a.neck,0,.126,-.021);let v=new Map,g=new Yt,m=new We,f=(b,S,M,A)=>s.setMatrixAt(b,m.compose(S,M,A));r.forEach(([b,S,M,A,x,_,R,D,F,N],k)=>{v.set(b,k),s.setColorAt(k,new Be("#"+S)),f(k,rn(M,A,x),g.setFromEuler(new ai(F,0,N,"YXZ")),rn(_,R,D))});for(let b of["L","R"]){let S=b==="L"?-1:1,M=u("knee"+b,d,S*.116,.079,-.33);u("ankle"+b,M,0,-.214,-.312),u("shoulder"+b,p,S*.187,0,0),u("elbow"+b,a["shoulder"+b],0,0,0),u("wrist"+b,a["elbow"+b],0,0,0)}let T=1/0,y=(b,S,M=cp,A)=>{let x=v.get(b),_=r[x];f(x,S,g.setFromUnitVectors(cp,M),rn(_[5],A??_[6],_[7]))};function w(b){let S=Math.max(-1.14,Math.min(1.14,b*6));if(!(Math.abs(T-S)<.001)){T=S;for(let M of["L","R"]){let A=M==="L"?-1:1,x=p.position.clone().add(a["shoulder"+M].position),_=rn(A*.142*Math.cos(S),.327+A*.142*Math.sin(S),-.34),R=_.clone().sub(x),D=R.length();R.normalize();let F=rn(.28*A,-1,0);F.addScaledVector(R,-F.dot(R)).normalize();let N=x.clone().lerp(_,.5).addScaledVector(F,Math.sqrt(Math.max(0,.276**2-D**2*.25)));a["elbow"+M].position.subVectors(N,x),a["wrist"+M].position.subVectors(_,N);let k=_.clone().sub(N).normalize();y("upper"+M,x.clone().lerp(N,.5),N.clone().sub(x).normalize()),y("elbow"+M,N),y("forearm"+M,N.clone().lerp(_,.5),k),y("cuff"+M,_.clone().addScaledVector(k,-.066),k),y("glove"+M,_,rn(-Math.sin(S),Math.cos(S),0))}s.instanceMatrix.needsUpdate=!0}}return w(0),{root:n,mesh:s,steer:w,outfit:i,bones:a}}function dp(e){let t=new Ot,i=[[.05512,.03738,.091705],[-.05512,.03738,.091705],[.058645,.03835,-.101585],[-.058645,.03835,-.101585]];for(let r of i){let n=new Ot;n.position.set(...r),t.add(n)}return e.updateMatrixWorld(!0),e.traverse(r=>{if(!r.isMesh)return;let n=r.material.name,a=n.endsWith("AOphong2");if(!a&&!n.includes("car_paint"))return;let s=r.geometry,o=s.index,l=new I,h=[[],[],[],[],[]];for(let u=0;u<o.count;u+=3){let d=o.getX(u);l.fromBufferAttribute(s.attributes.position,d).applyMatrix4(r.matrixWorld);let p=(l.x>0?0:1)+(l.z>0?0:2),[v,g,m]=i[p],f=Math.abs(l.x-v)<.011&&Math.hypot(l.y-g,l.z-m)<.016;h[a||f?p:4].push(d,o.getX(u+1),o.getX(u+2))}let c=u=>{let d=new ct;for(let[p,v]of Object.entries(s.attributes))d.setAttribute(p,v);return d.setIndex(u),d};for(let u=0;u<4;u++){if(!h[u].length)continue;let d=new wt(c(h[u]),r.material);d.applyMatrix4(r.matrixWorld),d.position.sub(t.children[u].position),t.children[u].add(d)}h[4].length?r.geometry=c(h[4]):r.visible=!1}),t}function pp(e,t,i,r){e.spin=(e.spin+(e.id?-1:1)*t*r/[.308,.32,.344,.365,.35][e.id||0])%(Math.PI*2);for(let n of e.wheels.children){let a=n.position.x*(e.id?-1:12.28),s=[2.37,2.85,2.65,2.7,2.29][e.id||0],o=(e.id?n.position.z<0:n.position.z>0)?Math.atan2(s*Math.tan(i),s-a*Math.tan(i)):0;n.rotation.set(e.spin,o,0,"YXZ")}}function O1(e){let t=document.createElement("canvas");t.width=1024,t.height=128;let i=t.getContext("2d");for(let l=0;l<6;l++){i.fillStyle="#f7f5e5",i.fillRect(l*128+5,4,118,9);for(let h of[5,116])i.fillRect(l*128+h,12,7,85);i.font="italic bold 47px Arial",i.textAlign="center",i.fillText("0"+(l+1),l*128+64,74)}i.fillStyle="#f8cf56";for(let l=0;l<4;l++)i.fillRect(775+l*32,5,17,118);let r=new en(t);r.colorSpace=bt,r.anisotropy=4;let n=new ct,a=new oi({map:r,transparent:!0,opacity:.82,depthWrite:!1,side:Rt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),s=new wt(n,a);e.add(s);let o;return l=>{if(l===o)return;o=l;let h=[],c=[],u=[];function d(p,v,g,m,f){let T=h.length/3;for(let y=0;y<4;y++){let w=y%2,b=y>>1,S=l.at(p+m*(b-.5),v+g*(w-.5),.022);h.push(S.x,S.y,S.z),c.push((f+.01+.98*w)/8,.01+.98*b)}u.push(T,T+1,T+2,T+1,T+3,T+2)}for(let p=0;p<6;p++)d(-6-11*Math.floor(p/2)-p%2*1.6,p%2?1.93:-1.93,2.66,3.8,p);for(let p=0;p<l.length;p+=22){let v=l.turn(p,22);if(Math.abs(v)>.018&&Math.abs(l.turn(p-22,22))<.018)for(let g=0;g<3;g++)d(p-24+5*g,Math.sign(v)*5.44,.42,2.2,6)}n.dispose(),n.setAttribute("position",new Ve(h,3)),n.setAttribute("uv",new Ve(c,2)),n.setIndex(u),n.computeBoundingSphere()}}function qh(e,t,i,r){let n=new ct,a=t*(i?2:4),s=new Vt(new Float32Array(a*3),3).setUsage(Wn),o=new Vt(new Float32Array(a*4),4).setUsage(Wn);if(n.setAttribute("position",s),n.setAttribute("color",o),!i){let c=[],u=[];for(let d=0;d<a;d+=4)c.push(d,d+1,d+2,d+1,d+3,d+2),u.push(0,0,1,0,0,1,1,1);n.setIndex(c),n.setAttribute("uv",new Ve(u,2))}let l={transparent:!0,vertexColors:!0,depthWrite:!1,...r},h=i?new Lh(n,new uo(l)):new wt(n,new oi(l));return h.visible=!1,h.frustumCulled=!1,e.add(h),{mesh:h,pos:s,color:o,show(c){h.visible=c>0,n.setDrawRange(0,c*(i?2:6)),c&&(s.needsUpdate=!0,o.needsUpdate=!0)}}}function fp(e,t){let i=O1(e),r=qh(e,88,!1,{map:t,side:Rt,forceSinglePass:!0}),n=qh(e,96,!0,{toneMapped:!1,blending:Un}),a=qh(e,350,!1,{side:Rt,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=Array.from({length:88},()=>({life:1,at:new I,tint:new Be})),o=Array.from({length:96},()=>({life:0,at:new I,v:new I})),l=Array.from({length:350},()=>({life:0,a:new I,b:new I})),h=new I,c=[1.15,1.38,1.44,1.24,1.01],u=[.72,.85,.79,.87,.68],d=new WeakMap,p=0,v=0,g=0,m,f=0,T=new I(1,0,0),y=new I(0,1,0);r.mesh.onBeforeRender=(S,M,A)=>{T.setFromMatrixColumn(A.matrixWorld,0),y.setFromMatrixColumn(A.matrixWorld,1)};function w(S,M,A,x,_,R){if(R||!x)return;let D=d.get(M);D||(D={wheels:[new I,new I],grounded:!1,hit:!1,timer:0},d.set(M,D));let F=Math.abs(M.speed),{group:N}=S;if(M.bump>0&&!D.hit&&Math.max(F,M.hitSpeed||0)>3){let ee=M.hitSide||0;h.set(ee*(u[S.id]+.16),.28,ee?-.48:-1.84).applyQuaternion(N.quaternion).add(N.position);let Y=Math.min(26,6+Math.floor((M.hitSpeed||F)*.65));for(let se=0;se<Y;se++){let ue=o[v++%o.length];ue.at.copy(h),ue.life=.16+Math.random()*.34,ue.floor=h.y-.23,ue.v.set(-ee*Math.random()*4+(Math.random()-.5)*3,Math.random()*4+.8,2+Math.random()*9-F*.18).applyQuaternion(N.quaternion)}}D.hit=M.bump>0;let k=Math.abs(M.slip)>.09||Math.abs(M.g)>1.03||M.brake&&M.pressure>.8,H=Math.abs(M.x)>5.52;if(F<7||!(k||H||M.stun>0)){D.grounded=!1;return}D.timer-=x;for(let ee=0;ee<2;ee++){let Y=ee?1:-1,se=D.wheels[ee];h.set(u[S.id]*Y,.016,c[S.id]).applyQuaternion(N.quaternion).add(N.position);let ue=h.distanceToSquared(se);if(k&&!H&&D.grounded&&ue>.075&&ue<25){let Te=l[g++%l.length];Te.life=4,Te.a.copy(se),Te.b.copy(h)}if((!D.grounded||ue>.075)&&se.copy(h),D.timer<=0){let Te=s[p++%s.length];Te.life=0,Te.at.copy(h),Te.spin=Y*(.28+Math.random()),Te.tint.set(M.stun>0?12421101:H?14269587:14935788)}}D.grounded=k&&!H,D.timer<=0&&(D.timer=A===0?.036:.085)}function b(S,M,A){i(M);let x=A||m!==M;m=M,f=0;for(let _ of s){if(x&&(_.life=1),(_.life+=S*1.35)>=1)continue;_.at.y+=S*(.65+_.life),_.at.x+=S*_.spin*.5;let R=.24+_.life*.97,D=.46*(1-_.life)**2;for(let F=0;F<4;F++){let N=f*4+F;h.copy(_.at).addScaledVector(T,F%2?R:-R).addScaledVector(y,F>1?R:-R),r.pos.setXYZ(N,h.x,h.y,h.z),r.color.setXYZW(N,_.tint.r,_.tint.g,_.tint.b,D)}f++}r.show(f),f=0;for(let _ of o){if(x&&(_.life=0),(_.life-=S)<=0)continue;_.v.y-=S*16,_.at.addScaledVector(_.v,S),_.at.y<_.floor&&(_.at.y=_.floor,_.v.y=Math.abs(_.v.y)*.37);let R=f++*2,D=Math.min(1,_.life*7);h.copy(_.at).addScaledVector(_.v,-.026),n.pos.setXYZ(R,h.x,h.y,h.z),n.pos.setXYZ(R+1,_.at.x,_.at.y,_.at.z),n.color.setXYZW(R,1,.095,.002,.12*D),n.color.setXYZW(R+1,1,.76,.28,D)}n.show(f),f=0;for(let _ of l){if(x&&(_.life=0),(_.life-=S)<=0)continue;let R=_.b.x-_.a.x,D=_.b.z-_.a.z,F=.093/Math.hypot(R,D);for(let N=0;N<4;N++){let k=N<2?_.a:_.b,H=f*4+N,ee=N%2?F:-F;a.pos.setXYZ(H,k.x+D*ee,k.y,k.z-R*ee),a.color.setXYZW(H,.008,.009,.012,Math.min(.56,_.life*.5))}f++}a.show(f)}return{wheel:w,update:b}}var ea=["#ed271d","#ff8c18","#ffe04b","#29bc98","#2478ed","#974ae0","#f1f3ef","#242932"],Ft=(e,t,i)=>Math.max(t,Math.min(i,e)),{abs:vt,sin:pi,cos:fi,min:si,max:wi,sign:Za,atan2:mp,sqrt:Yh,exp:nn}=Math,Ka=(e,t,i)=>e+Ft(t-e,-i,i),Ja=(e,t,i)=>{let r=Ft((i-e)/(t-e),0,1);return r*r*(3-2*r)},mi=(e,t,i)=>e+(t-e)*i,$a=e=>mp(pi(e),fi(e));function gp(e){let t=e.pts.map(n=>n.map(a=>a*.001)),i=t.length;e.step=e.length/i;let r=t.map((n,a)=>{let s=t[(a+i-1)%i],o=t[(a+1)%i],l=s[2]-o[2],h=o[0]-s[0],c=Math.hypot(l,h);return[l/c,h/c]});return e.at=(n,a=0,s=0)=>{let o=(n%e.length+e.length)%e.length/e.step,l=Math.floor(o)%i,h=(l+1)%i,c=o-Math.floor(o),u=t[l],d=t[h],p=mi(r[l][0],r[h][0],c),v=mi(r[l][1],r[h][1],c);return a/=Math.hypot(p,v),{x:mi(u[0],d[0],c)+p*a,y:mi(u[1],d[1],c)+s,z:mi(u[2],d[2],c)+v*a,yaw:mp(-v,p)}},e.turn=(n,a=6)=>$a(e.at(n+a*.5).yaw-e.at(n-a*.5).yaw)/a,e}var Zh=[{base:2.37,thrust:7.4,brakes:11.3,grip:1,inertia:1,length:1.89,width:.84},{base:2.85,thrust:7.72,brakes:11,grip:.982,inertia:1.1,length:2.18,width:.94},{base:2.65,thrust:7.46,brakes:11.55,grip:1.008,inertia:.98,length:2.12,width:.92},{base:2.7,thrust:7.35,brakes:11.65,grip:1.002,inertia:1.04,length:2.08,width:.92},{base:2.29,thrust:7.25,brakes:11.25,grip:1.012,inertia:.91,length:1.84,width:.83}],Qa=e=>Zh[e.model]||Zh[0];function vp(e,t){return{...e,model:Number.isInteger(e.model)&&Zh[e.model]?e.model:0,i:t,x:e.bot&&t===2?-4.65:t%2?1.93:-1.93,d:-6-Math.floor(t/2)*11-t%2*1.6,speed:0,heading:0,steer:0,tank:0,clean:0,boost:!1,brake:!1,finish:-1,lap:1,last:0,best:0,bump:0,hitSide:0,hitSpeed:0,wallTime:0,slide:0,lat:0,yaw:0,accel:0,g:0,angle:0,pedal:0,pressure:0,wait:0,split:0,slip:0,cool:0,shield:0,turbo:0,stun:0,pulse:0,victim:0,passed:0,seen:new Map,event:"",show:0}}function _p(e,t){let i=[e.d,e.x,e.speed,e.heading,e.steer,e.slip,e.tank,e.boost,e.brake,e.finish,e.lap,e.last,e.best,e.bump,e.lat,e.yaw,e.accel,e.g,e.angle,e.clean];return t!==void 0&&i.push(e.shield,e.stun,e.turbo,e.pulse,e.victim,t),i}function xp(e,t,i){let r=e.packet;if(!r)return;e.age+=t;let n=Ft(e.age,0,.94),a=r[2],s=a*n+Ft(r[16],-8,7)*n*n*.45,o=fi(r[3]+r[5]),l=i.at(r[0]).yaw,h=r[0]+(vt(a)<.3?0:s*o),c=vt(h-e.d)>28?1:1-nn(-t*11),u=e.age<.94?a*t*o:0,d=i.at(e.d).yaw+e.heading;e.d=mi(e.d+u,h,c),e.x=mi(e.x,Ft(r[1]-r[14]*si(.23,n),-5.79,5.79),c);let p=l+r[3]+r[15]*si(.5,n);e.heading=$a(d+c*$a(p-d)-i.at(e.d).yaw),e.speed=a,e.steer=r[4],e.slip=r[5],e.yaw=r[15],e.angle=mi(e.angle,r[18],c),e.boost=r[7],e.brake=r[8],e.finish=r[9],e.lap=r[10],e.accel=r[16],e.g=r[17],e.shield=r[20]||0,e.stun=r[21]||0}function Kh(e,t,i,r){e.clean=0,!(e.cool>0)&&(e.hitSide=i,e.hitSpeed=r,e.cool=.85,e.speed*=t,e.bump=.24)}function F1(e,t,i){let r=Qa(e),n=Qa(t),a=t.d-e.d,s=t.x-e.x,o=e.heading,l=t.heading;if(i&&(a-=Math.round(a/i.length)*i.length),vt(a)>7||vt(s)>6)return!1;if(i){let d=i.at(e.d,e.x),p=i.at(t.d,t.x);s=p.x-d.x,a=d.z-p.z,o+=d.yaw,l+=p.yaw}let h=vt(fi(o-l)),c=vt(pi(o-l)),u=(d,p,v)=>vt(a*fi(d)-s*pi(d))>=p.length+h*v.length+c*v.width||vt(s*fi(d)+a*pi(d))>=p.width+h*v.width+c*v.length;return!u(o,r,n)&&!u(l,n,r)}function yp(e,t=null,i=null){if(i)for(let r of e){if(!r.bot||r.finish>=0)continue;r.passingLane=null;let n=20;for(let a of e){if(r===a||a.finish>=0)continue;let s=a.d-r.d-Math.round((a.d-r.d)/i.length)*i.length;if(s<-5||s>=n||vt(r.x-a.x)>3.4)continue;n=s;let o=r.x>a.x||r.x===a.x&&a.x<0?1:-1;vt(a.x+o*3)>5.1&&(o=-o),r.passingLane=a.x+o*3,s>0&&vt(r.x-a.x)<2.35&&(r.speed=si(r.speed,wi(0,a.speed)+wi(0,s-5)*1.35))}}for(let r of e)for(let n of e){if(r.i>=n.i||r.finish>=0||n.finish>=0||!F1(r,n,i))continue;let a=vt(r.x-n.x)>.5?Za(n.x-r.x):0,s=Math.hypot(r.speed-n.speed,r.lat-n.lat);(!t||r===t)&&Kh(r,.94,a,s),(!t||n===t)&&Kh(n,.94,-a,s)}}function Qn(e,t){e.event=t,e.show=1.45}function Mp(e){e.shield>0?(e.shield=0,Qn(e,"SHIELD BLOCKED A PULSE")):e.stun<=0&&(e.speed*=.78,e.stun=1.65,e.clean=0,Qn(e,"PULSE HIT \xB7 POWER REDUCED"))}function Sp(e,t,i){i.length<26||i[23]<=(e.seen.get(t)||0)||(e.seen.set(t,i[23]),i[24]===e.id&&e.finish<0&&Mp(e))}var Jh=["BOOST","SHIELD","PULSE"],go=["#ff7c19","#39ecfc","#ca64ff"];function bp(e,t,i,r){if(e.finish>=0||e.d<0)return;let n=Math.floor(t.length/170),a=t.length/n,s=Math.floor((e.d%t.length-62)/a);if(s<0)return;let o=Math.floor(e.d/t.length)*n+s+1;if(o<=e.passed)return;e.passed=o;let l=Ft(Math.round(e.x/3.4),-1,1);if(!(vt(e.x-3.4*l)>1.5))switch((s+l+3)%3){case 0:e.turbo=2.3,e.tank=si(1,e.tank+.36),Qn(e,"ROCKET BOOST");break;case 1:e.shield=9,e.stun=0,Qn(e,"SHIELD UP");break;case 2:{let h=i.filter(c=>c!==e&&c.finish<0).sort((c,u)=>vt(c.d-e.d)-vt(u.d-e.d))[0];h?(e.pulse=o,e.victim=h.id,r||Mp(h),Qn(e,"PULSE \xB7 "+h.name)):(e.tank=1,Qn(e,"NITRO FULL"))}}}function wp(e,t,i){let r=Ft((t-1)/5,0,1);return(.56*(.7+.3*si(1,t))+.145*r)/(1+e*e/((86+22*r)*i/2.37))}function B1(e,t){let i=vt(e.speed),r=5.5+.45*i,n=Qa(e).base,a=t.at(e.d,e.x),s=a.yaw+e.heading,o=e.passingLane??(e.i%2?1.55:-1.55)+.95*pi((e.d+r)*.017+e.i*1.7),l=t.at(e.d+r,o),h=l.x-a.x-n*.525*pi(s),c=l.z-a.z-n*.525*fi(s),u=c*pi(s)-h*fi(s);return Ft(Math.atan(2*n*u/wi(1,h*h+c*c))/wp(i,1,n),-1,1)}function z1(e,t,i,r,n,a){let s=Qa(e),o=e.speed,l=vt(o),h=13.8*n*Yh(1-.56*e.pressure*e.pressure),c=Math.tan(e.angle)/s.base,u=Ft(o*c,-h/wi(1,l),h/wi(1,l)),d=e.steer*e.yaw<0,p=a?Ja(4,16,l):0;e.slide=mi(e.slide||0,p,1-nn(-i/(a?.075:(d?.075:.17)/n))),(e.slide<1e-4||l<1)&&(e.slide=0);let v=e.slide;e.yaw=mi(e.yaw,u*(1+v*.38),1-nn(-i/(s.inertia*(.045+.0011*l+.05*v)))),(vt(e.yaw)<1e-4||l<.035)&&(e.yaw=0);let g=Math.atan(.525*s.base*e.yaw/(l>.1?o:1))-.24*v*e.steer,m=a?.14:(d?.055:.095)/n;e.slip=mi(e.slip,g,1-nn(-i/(.048+m*v)));let f=e.yaw*i,T=r.yaw+e.heading,y=T+f*.5+e.slip,w=o*i,b=r.x-pi(y)*w,S=r.z-fi(y)*w,M=e.d+w*fi(y-r.yaw);for(let R=0;R<3;R++){let D=t.at(M);M-=(b-D.x)*pi(D.yaw)+(S-D.z)*fi(D.yaw)}let A=t.at(M),x=(b-A.x)*fi(A.yaw)-(S-A.z)*pi(A.yaw);e.heading=$a(T+f-A.yaw);let _=si(5.79,6.63-Math.hypot(s.width*fi(e.heading),s.length*pi(e.heading)));if(vt(x)>_){let R=wi(0,-Za(x)*pi(e.heading+e.slip)*Za(o));(l*R>.6||vt(x)>_+.02)&&Kh(e,.91,Za(x),l*R),e.speed*=nn(-i*R*R*5);let D=R>.16&&Za(x)*e.steer<=.025&&!e.bot;e.wallTime=D?(e.wallTime||0)+i:0;let F=Ja(.25,.95,e.wallTime)*Ja(.16,.36,R);if(F&&(e.speed=Ka(e.speed,0,i*F*(16+l)),!e.speed)){e.lat=0,e.heading=$a(T+f-r.yaw),e.g=0;return}}else e.wallTime=0;e.lat=(e.x-Ft(x,-_,_))/i,e.d=M,e.x=Ft(x,-_,_),e.g=mi(e.g,Ft(e.yaw*o/9.81,-1.5,1.5),1-nn(-i*11))}function Tp(e,t,i,r,n,a,s,o){if(e.finish>=0&&(a=2,s=0,e.turbo=0,vt(e.speed)<.3)){e.speed=0,e.boost=!1,e.angle=e.steer=e.yaw=e.slip=0;return}e.bump=wi(0,e.bump-2.9*i);for(let _ of["cool","shield","stun","turbo","show"])e[_]=wi(0,e[_]-i);if(e.bot&&e.finish<0){let _=54-e.i*1.45;for(let R of[0,8,17,28,42,60,84,112,145])_=si(_,Yh(t.grip*(10.7/wi(.001,vt(t.turn(e.d+R,12)))+R*14)));_*=1+.035*pi(r*.6+e.i),a=r<.13*e.i?0:e.speed<_?1:e.speed>_+1.8?2:0,s=B1(e,t),o=1}if(a&64){Object.assign(e,{x:0,speed:0,heading:0,lat:0,yaw:0,steer:0,angle:0,slip:0,slide:0,wallTime:0,hitSpeed:0,hitSide:0,wait:0,cool:0,bump:0,brake:!1,clean:0,boost:!1,turbo:0,pedal:0,pressure:0,g:0,accel:0});return}let l=a&1,h=a&2,c=a&16,u=+!!(a&4)-+!!(a&8)||s,d=vt(e.speed);h&&d<.27?e.wait+=i:h||(e.wait=0);let p=e.finish<0&&h&&(e.wait>.36||e.speed<-.1)&&!l;e.brake=!!(h&&!p||c||l&&e.speed<-.2),e.boost=!!(!e.brake&&e.speed>=0&&(e.turbo>0||a&32&&l&&e.tank>.012&&e.speed>6)),e.boost?(e.turbo<=0&&(e.tank=wi(0,e.tank-.32*i)),e.clean=0):e.speed>6&&vt(e.x)<5.64?(e.clean=si(5,e.clean+i),e.clean>=5&&(e.tank=si(1,e.tank+.135*i))):e.clean=0;let v=Qa(e),g=t.grip*v.grip,m=Ja(5.4,6.1,vt(e.x)),f=t.at(e.d,e.x);o=Ft(o||1,.5,6);let T=Ft((o-1)/5,0,1),y=!u||u*e.steer<0;e.steer=Ka(e.steer,Ft(u,-1,1),i*(y?8.5+12*T:si(5.4*o,10+10*T))),e.angle=e.steer*wp(d,o,v.base);let w=vt(e.yaw)*d*.092+si(12,wi(0,vt(Math.tan(e.angle))*d*d/v.base-13.8*g))*.21,b=e.speed,S=l||e.turbo>0;e.pedal=Ka(e.pedal,S&&!e.brake?1:0,i*(S?8:12)),e.pressure=Ka(e.pressure,e.brake?1:0,i*11);let M=si(v.thrust,226/wi(d,1))*e.pedal;e.boost?M+=6.2:e.speed>52&&(M*=1-Ja(52,58,e.speed)),e.stun>0&&(M*=.36),p&&(M=-4.8),M=si(M,10.7*g*Yh(1-.55*si(1,vt(e.yaw)*d/(13.8*g))**2));let A=.22+48e-5*d*d+m*1.65+w*(e.boost?.27:.53)+(!S&&!p?.95:0)+(!e.boost&&e.speed>58?3.5:0),x=(t.at(e.d+2.5).y-t.at(e.d-2.5).y)/5;e.speed+=(M-9.81*x*fi(e.heading))*i,e.speed=Ka(e.speed,0,i*(A+e.pressure*g*(c?6.5:v.brakes))),d<.3&&!S&&!p&&(e.speed=0),e.speed=Ft(e.speed,-9,69),z1(e,t,i,f,g,c),e.accel=mi(e.accel,Ft((e.speed-b)/i,-13,14),1-nn(-i*14)),e.finish<0&&e.d>=t.length*e.lap&&(e.last=r-e.split,e.split=r,e.best=e.best?si(e.best,e.last):e.last,e.lap===n?e.finish=r:e.lap++)}function Ap(e,t){let i=document.createElement("canvas");i.width=i.height=e,t(i.getContext("2d"),e);let r=new en(i);return r.colorSpace=bt,r}function k1(e){return Ap(256,t=>{t.translate(128,128);let i=go[e],r=t.createRadialGradient(0,0,68,0,0,127);if(r.addColorStop(0,"#07111de0"),r.addColorStop(.44,i+"ad"),r.addColorStop(1,i+"00"),t.fillStyle=r,t.fillRect(-128,-128,256,256),t.strokeStyle=i,t.lineWidth=9,t.beginPath(),t.arc(0,0,91,0,Math.PI*2),t.stroke(),t.strokeStyle="white",t.fillStyle="white",t.lineWidth=7,t.lineJoin="round",e===0)for(let n of[-58,-31])t.beginPath(),t.moveTo(-33,n+21),t.lineTo(0,n),t.lineTo(33,n+21),t.stroke();else if(e===1)t.beginPath(),t.moveTo(0,-62),t.lineTo(29,-51),t.quadraticCurveTo(29,-15,0,0),t.quadraticCurveTo(-29,-15,-29,-51),t.closePath(),t.stroke();else{t.beginPath();for(let[n,a]of[[7,-70],[-27,-25],[-5,-25],[-14,4],[27,-42],[5,-42]])t.lineTo(n,a);t.closePath(),t.fill()}t.font="italic 900 33px Arial",t.textAlign="center",t.fillText(Jh[e],0,44)})}var Ep=e=>new oi({toneMapped:!1,...e});function Cp(){let e=new Ot,t=new Xa(1,1,10,1,!0);for(let r of[-1,1]){let n=new Ot;n.position.set(.267*r,.185,1.93);for(let[a,s,o,l]of[[.133,1.45,16729351,.6],[.093,1.05,16753186,.95],[.075,.72,16774312,1],[.084,.38,5368575,1]]){let h=new wt(t,Ep({color:o,transparent:!0,opacity:l,depthWrite:!1,blending:Un,side:Rt}));h.position.z=s*.5,h.rotation.x=Math.PI*.5,h.scale.set(a,s,a),n.add(h)}e.add(n)}let i=new wt(new Fh(1.18,.026,6,40),Ep({color:3403007}));return i.rotation.x=Math.PI/2,i.scale.y=1.85,{flame:e,aura:i}}function Rp(e){let t=Ap(128,o=>{let l=o.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"#fffffff0"),l.addColorStop(.6,"#e1dfd568"),l.addColorStop(1,"#adafb500"),o.fillStyle=l,o.fillRect(0,0,128,128)}),i=fp(e,t),r=Jh.map((o,l)=>new Ih({map:k1(l),toneMapped:!1,transparent:!0,depthWrite:!1})),n=Array.from({length:6},(o,l)=>{let h=new vd(r[l%3]);return h.scale.setScalar(2.55),e.add(h),h});function a(o,l,h,c,u,d){let{flame:p,aura:v,group:g}=o;if(p.visible=!!l.boost,l.boost)for(let m of p.children)m.scale.z=.76+Math.random()*.52;v.visible=l.shield>0||l.stun>0,v.visible&&(v.material.color.set(l.stun>0?go[2]:go[1]),v.position.y=.26+Math.sin(u*9)*.13),i.wheel(o,l,h,c,u,d)}function s(o,l,h,c,u,d){i.update(o,h,d);for(let m of n)m.visible=!1;if(!u)return;let p=Math.floor(h.length/170),v=h.length/p,g=Math.ceil((c.d-62+.7)/v);for(let m=0;m<2;m++)for(let f=-1;f<=1;f++){let T=(g+m+p)%p,y=n[3*m+(T+f+3)%3];y.visible=!0;let w=h.at(62+T*v,f*3.4,1.14+.08*Math.sin(l*4+f));y.position.set(w.x,w.y,w.z)}}return{wheel:a,update:s}}var{PI:es,sin:Bi,cos:Kt,atan2:ts,max:$h,min:qi,abs:ta}=Math,Cr=e=>new I(e.x,e.y,e.z),vo=(e,t)=>new wt(e,t),Ip=(e,t)=>new oi({color:e,...t}),Jt=(e,t)=>new tn({color:e,...t});function H1(e,t,i){let r=new Qr,n=new We,a=new Zt,s=[],o=[];for(let{geometry:h,mat:c,casts:u,poses:d,billboard:p}of t){if(!d.length)continue;h.boundingSphere||h.computeBoundingSphere();let v=new Map,g=new Wa(h,c,d.length);g.castShadow=u,g.receiveShadow=!0,g.visible=!1,g.count=0,g.frustumCulled=!1,g.instanceMatrix.setUsage(Wn),d[0].tint&&(g.setColorAt(0,d[0].tint),g.instanceColor.setUsage(Wn)),e.add(g);for(let m of d){a.copy(h.boundingSphere).applyMatrix4(m);let{x:f,z:T}=a.center,y=Math.floor(f/32)*65536+Math.floor(T/32),w=v.get(y);w||(w={sphere:new Zt,items:[],shown:!1},v.set(y,w)),w.sphere.union(a),w.items.push(m)}o.push({obj:g,cells:[...v.values()],billboard:p})}function l(h,c){let u=h.center.x-c.x,d=h.center.y-c.y,p=h.center.z-c.z;for(let v of s){let g=u*v.dx+d*v.dy+p*v.dz;if(g-h.radius<=v.range+v.radius)continue;let m=g*v.sinA-h.radius;if(m>0&&(u*u+d*d+p*p-g*g)*v.cos2<m*m)return!0}return!1}return(h,c,u)=>{h.updateMatrixWorld(),r.setFromProjectionMatrix(n.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));let d=h.position,p=Math.sqrt(-Math.log(.005))/c.density,v=h.matrixWorldInverse.elements;s.length=0;for(let g of i){let m=g.center.distanceTo(d);m<=g.radius||m>g.radius*13||!r.intersectsSphere(g)||(g.range=m,g.dx=(g.center.x-d.x)/m,g.dy=(g.center.y-d.y)/m,g.dz=(g.center.z-d.z)/m,g.sinA=g.radius/m,g.cos2=1-g.sinA*g.sinA,s.push(g))}for(let{obj:g,cells:m,billboard:f}of o){let T=f;for(let w of m){let b=w.sphere,S=b.center,M=-(v[2]*S.x+v[6]*S.y+v[10]*S.z+v[14]),A=u&&g.castShadow&&d.distanceToSquared(S)<(80+b.radius)**2||M-b.radius<p&&r.intersectsSphere(b)&&!l(b,d);w.shown!==A&&(w.shown=A,T=!0)}if(!T)continue;let y=0;for(let w of m)if(w.shown)for(let b of w.items){if(f){let S=b.elements,M=d.x-S[12],A=d.z-S[14],x=1/Math.sqrt(M*M+A*A+1e-5);S[0]=A*x*b.width,S[2]=-M*x*b.width,S[8]=M*x,S[10]=A*x}g.setMatrixAt(y,b),b.tint&&g.setColorAt(y,b.tint),y++}if(g.count=y,g.visible=y>0,y)for(let w of[g.instanceMatrix,g.instanceColor])w&&(w.clearUpdateRanges(),w.addUpdateRange(0,y*w.itemSize),w.needsUpdate=!0)}}}function V1(){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d"),i=t.createLinearGradient(0,0,0,512);for(let[n,a]of[[0,"#38699e"],[.22,"#6c9fcb"],[.445,"#d8e4e9"],[.494,"#fff6dd"],[.505,"#8c7c6e"],[.64,"#4b4746"],[1,"#333238"]])i.addColorStop(n,a);t.fillStyle=i,t.fillRect(0,0,1024,512);for(let n=0;n<2;n++){let a=80+720*n,s=t.createRadialGradient(a,195,2,a,195,95);s.addColorStop(0,"#fff"),s.addColorStop(.08,"#fff9e6"),s.addColorStop(.24,"#fff8da80"),s.addColorStop(1,"#fff7e000"),t.fillStyle=s,t.fillRect(a-95,100,190,190)}let r=new en(e);return r.mapping=Pa,r.colorSpace=bt,r}async function Pp(e,t){if(!e.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"}))throw new Error("WebGL 2 is unavailable. Check hardware acceleration or use another browser.");let i=matchMedia("(pointer:coarse)").matches,r=new op({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"});r.toneMapping=_h,r.toneMappingExposure=1.08;let n=new pd,a=new qt(50,1,.07,640);n.environment=n.background=V1(),n.environmentIntensity=.83;let s=new Vh(16772563,2.38);n.add(s,s.target,new tp(14282751,12296844,.8)),r.shadowMap.enabled=!i,r.shadowMap.type=gh,s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:.5,far:95,top:20,bottom:-20,left:-20,right:20}),s.shadow.normalBias=.018,s.shadow.bias=-4e-4;let o=new zh,l={},[h,c,u]=await Promise.all([t("racer.json",async()=>{let G=await fetch("/racer.json");if(!G.ok)throw Error(String(G.status));return G.json()}),t("landmarks.json",async()=>{let G=await fetch("/landmarks.json");if(!G.ok)throw Error(String(G.status));return G.json()}),t("alfa.glb",()=>new jh().loadAsync("/alfa.glb")),...["road.jpg","road_n.jpg","soil.jpg","stone.jpg","stone_n.jpg","fir.webp","contact.webp"].map(async G=>{let ae=await t(G,()=>o.loadAsync("/"+G));G.includes("_n")||(ae.colorSpace=bt),G.endsWith("webp")||(ae.wrapS=ae.wrapT=Tr),ae.anisotropy=qi(6,r.capabilities.getMaxAnisotropy()),l[G.split(".")[0]]=ae})]),d=Rp(n),p=u.scene,{road:v,road_n:g,soil:m,stone:f,stone_n:T,fir:y,contact:w}=l,b=Jt(10332337,{metalness:.9,roughness:.31,side:Rt}),S=Jt(1652554,{metalness:.36,roughness:.11,transparent:!0,opacity:.65,side:Rt,depthWrite:!1}),M=dp(p);for(let G of[p,M])G.traverse(ae=>{if(!ae.isMesh)return;let xe=ae.material.name;ae.castShadow=ae.receiveShadow=!0,xe.includes("VRay")?ae.visible=!1:/Chrome|miror|car_paint/.test(xe)?ae.material=b:/hdri|lamp1/.test(xe)?(ae.material=S,ae.castShadow=!1):xe.endsWith("AOphong2")&&(ae.material=Jt(2302755,{roughness:.81,map:ae.material.map,side:Rt}))});let A=vo(new Ar(2.96,5.45),Ip(1708048,{map:w,transparent:!0,opacity:.9,depthWrite:!1}));A.rotation.x=-es/2,A.position.y=.032;let x=[],_=new Map,R=new Map;function D(G){if(!G||_.has(G))return Promise.resolve();if(R.has(G))return R.get(G);if(!Number.isInteger(G)||G<1||G>4)return Promise.reject(new Error("Unknown car"));let ae=performance.now(),xe=(async()=>{let de=await fetch("/cars/"+G+".glb",{signal:AbortSignal.timeout(22e3)});if(!de.ok)throw Error("Vehicle unavailable");let Z=(await new jh().parseAsync(await de.arrayBuffer(),"")).scene,J=new Ot;for(let te of["HubFL","HubFR","HubRL","HubRR"]){let j=Z.getObjectByName(te);if(!j)throw Error("Missing wheel "+te);J.add(j)}for(let te of[Z,J])te.traverse(j=>{j.isMesh&&(j.castShadow=!j.material.transparent,j.receiveShadow=!0,j.material.transparent&&(j.material.depthWrite=!0,j.material.opacity=.38,j.material.envMapIntensity=.76))});_.set(G,{body:Z,wheels:J}),console.info("[Garage]",G,Math.round(performance.now()-ae),"ms")})().finally(()=>R.delete(G));return R.set(G,xe),xe}function F(G,ae,xe=0){let de=_.has(xe)?xe:0;if(x[G]?.id!==de){let Z=x[G];if(Z){n.remove(Z.group),Z.driver?.mesh.dispose(),Z.paint.dispose(),Z.lights.dispose();for(let P of[Z.flame,Z.aura])P.traverse(E=>{E.geometry?.dispose(),E.material?.dispose()})}let J=_.get(de),te=new Ot,j=(J?.body||p).clone(),me=new bi({metalness:.43,roughness:.34,clearcoat:.32,clearcoatRoughness:.26,side:Rt,envMapIntensity:.72}),he=Jt(10033175,{emissive:16716806}),{flame:ne,aura:Xe}=Cp();j.traverse(P=>{P.isMesh&&((P.material.name.endsWith("lambert17")||P.material.name==="Paint")&&(me.aoMap=P.material.aoMap,me.aoMapIntensity=.65,P.material=me),(P.material.name.endsWith("rear_lights")||P.material.name==="Tail")&&(P.material=he))});let Ue=(J?.wheels||M).clone(),ke=A.clone();if(!de)j.scale.setScalar(12.28),j.rotation.y=es,j.position.y=-.153,Ue.scale.copy(j.scale),Ue.rotation.y=es,Ue.position.y=j.position.y;else{let P=[0,2.31,2.21,1.84,1.9][de];ne.position.z=P-1.94,ne.position.y=de===1?.33:.08,ke.scale.set(1.12,[1,1.15,1.09,1.02,.96][de],1)}te.add(j,Ue,ke,ne,Xe),n.add(te),x[G]={id:de,group:te,body:j,wheels:Ue,spin:0,paint:me,lights:he,flame:ne,aura:Xe}}let L=x[G];return L.paint.color.set(ea[ae]),L.group.visible=!0,L}let N=null,k,H=new Ot,ee=-1,Y=0,se;function ue(G,ae){if(ae===ee)return;ee=ae,k=G,N&&N.dispose(),n.remove(H),H.traverse(K=>{K.geometry&&(K.material.map?.isCanvasTexture&&K.material.map.dispose(),K.geometry.dispose(),K.material.dispose(),K.isInstancedMesh&&K.dispose())}),H=new Ot,n.add(H),n.fog=new ud([14208959,12768479,12115182,14477043][ae],[.0047,.005,.004,.0065][ae]);let xe=375+ae,de=()=>(xe=Math.imul(xe,1664525)+1013904223>>>0)/4294967296,L=(K,De,je,$e,et=8,St=0,Pt=0)=>{let ut=[],xt=[],Tt=[],Ut=G.pts.length;for(let ki=0;ki<=Ut;ki++){let pr=G.step*ki,Zi=G.at(pr,K,je),Ki=G.at(pr,De,je);if(Pt&&(ta(K)>10&&(Zi.y+=Pt),ta(De)>10&&(Ki.y+=Pt)),ut.push(Zi.x,Zi.y,Zi.z,Ki.x,Ki.y,Ki.z),xt.push(0,pr/et,(De-K)/et,pr/et),ki<Ut&&(!St||ki%St===0)){let Ai=ki*2;Tt.push(Ai,Ai+1,Ai+2,Ai+2,Ai+1,Ai+3)}}let Lt=new ct;Lt.setAttribute("position",new Ve(ut,3)),Lt.setAttribute("uv",new Ve(xt,2)),Lt.setIndex(Tt),Lt.computeVertexNormals();let Yi=vo(Lt,$e);Yi.receiveShadow=!0,H.add(Yi)};L(-6.5,6.5,0,Jt(ae===3?12174536:10787989,{map:v,normalMap:g,normalScale:new le(.52,.52),roughness:.85}),6.5);let Z=Jt(15657696);L(-.07,.07,.013,Z,1,3);let J=new jn,te=new Dh(1,1),j=te.attributes.position;for(let K=0;K<j.count;K++){let De=j.getX(K),je=j.getY(K),$e=j.getZ(K),et=1+.13*Bi(De*11+$e*4)+.09*Kt(7*je);j.setXYZ(K,De*et,je*et,$e*et)}te.computeVertexNormals();let me=[],he=[];function ne(K,De,je=!0,$e=!1){let et=[];return me.push({geometry:K,mat:De,poses:et,casts:je,billboard:$e}),(St,Pt,ut,xt,Tt=0,Ut=0)=>{let Lt=new We().compose(Cr(St),new Yt().setFromEuler(new ai(0,Tt,Ut)),new I(Pt,ut,xt));$e&&(Lt.width=Pt);let Yi=qi(Pt,ut,xt)*(K===te?.58:K===Xe?.24:0);Yi>2&&he.push(new Zt(Cr(St),Yi)),et.push(Lt)}}let Xe=new qn(.34,.5,1,23,13),Ue=Xe.attributes.position;for(let K=0;K<Ue.count;K++){let De=Ue.getX(K),je=Ue.getZ(K),$e=Ue.getY(K),et=Math.atan2(je,De),St=1+.081*Bi(et*5)+.073*Kt(11*et)+.03*Kt($e*73)+.037*Bi($e*20);Ue.setXYZ(K,De*St,$e+.026*Kt(et*5),je*St)}Xe.computeVertexNormals();let ke=ne(Xe,Jt(13336657,{map:f,normalMap:T,roughness:.9})),P=[];for(let K=0;K<12;K++){let De=K*2.4,je=.22*Kt(De),$e=.22*Bi(De);P.push(je-.048,0,$e,je+.048,0,$e,je*2.4,.58+.38*Kt(3*De),$e*2.4)}let E=new ct;E.setAttribute("position",new Ve(P,3)),E.computeVertexNormals();let O=ne(E,new Bh({color:[12226368,6656830,10267731,12694418][ae],side:Rt}),!1),V=ne(te,Jt([15178601,9014142,12687731,15200255][ae],{map:f,normalMap:T,roughness:.97,flatShading:!0})),q=ne(new Ar,new Bh({map:y,emissiveMap:y,emissive:ae===3?10928606:9679732,emissiveIntensity:ae===3?1.1:.59,color:ae===3?14939391:16252906,side:Rt,alphaTest:.4}),!1,!0),$=ne(J,Jt(10131858,{metalness:.65,roughness:.49})),Ee=ne(J,Jt(5328456)),ve=ne(J,Jt(14563100)),Pe=ne(J,Z),Ne=ne(J,Jt(2171947)),fe=c.sites[ae].filter(([K])=>["villa","cottage","cabin","chalet","station","tower","lighthouse"].includes(K)).map(([K,De,je,$e,et])=>({...G.at(De,je),radius:(K==="station"?9:7)*et})),ye=(K,De)=>!fe.some(je=>(K.x-je.x)**2+(K.z-je.z)**2<(je.radius+De)**2),He=(K,De)=>{for(let je=0;je<G.pts.length;je+=3){let $e=G.pts[je];if((K.x-$e[0]*.001)**2+(K.z-$e[2]*.001)**2<De*De)return!1}return!0};for(let K of[-1,1]){let De=ae===2&&K===-1,je=K*6.5,$e=K*(De?12:32);L(qi(je,$e),$h(je,$e),-.016,Jt([15838571,7434308,14199670,16777215][ae],{map:ae===1?m:ae===3?null:f,normalMap:T}),7,0,De?-3:-1.15),L(K*5.83-.07,K*5.83+.07,.009,Z),L(K*6.2-.26,K*6.2+.26,.025,Jt(14628900)),L(K*6.2-.26,K*6.2+.26,.045,Z,1,2);for(let et=0;et<G.pts.length;et+=2){let St=et*G.step,Pt=G.at(St,K*6.82,.57);if(De||et%54<34){Ee(G.at(St,K*6.82,.34),.13,.79,.15,Pt.yaw);let ut=G.at(St+G.step,K*6.82,.56);$(ut,.12,.29,G.step*2+.08,ut.yaw),(et%4?ve:Pe)(G.at(St,K*6.82,.73),.15,.13,.23,Pt.yaw)}if(!De){for(let ut=0;ut<4;ut++){let xt=.31+de()*.72,Tt=G.at(St+de()*5,K*(7+de()*4.9),-.12),Ut=de()*6;ye(Tt,.2)&&O(Tt,xt,xt,xt,Ut)}if(St>105&&St%170>54&&de()<[.44,.18,.21,.38][ae]){let ut=.9+de()**2*7.5,xt=G.at(St,K*(8+ut+de()*7),-.67);ye(xt,ut*.68)&&He(xt,7+ut*1.2)&&V(xt,ut,ut*(.67+de()*(ae===0?1.78:1)),ut,de()*6,de()*.41)}for(let ut=0;ut<[0,4,1,2][ae];ut++){if(ut===0&&St%65<18)continue;let xt=6+de()*15,Tt=G.at(St+de()*5,K*(9+de()*18),xt*.5-1.1);if(!ye(Tt,xt*.14)||!He(Tt,7+xt*.23))continue;let Ut=de()*es;q(Tt,xt*.5,xt,1,Ut)}}}}for(let K=13;K<G.length;K+=19+de()*16){let De=ae===2||de()>.5?1:-1;for(let je=0;je<4;je++){let $e=.34+de()*.98,et=G.at(K+de()*6,De*(7.92+de()*3.3),-.12);ye(et,$e)&&V(et,$e,$e*.66,$e*1.26,de()*6,.19)}}let Oe=new Map,Me=new po;Me.moveTo(-.5,-.5),Me.lineTo(0,.5),Me.lineTo(.5,-.5),Me.closePath();let nt=new Oh(Me,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),U={box:J,gable:nt,tube:new qn(.5,.5,1,12),cone:new Xa(.5,1,12),ball:new Yn(.5,16,10),bud:new Yn(.5,8,4)},Se=new qn(.46,.48,1,24,4),ge=Se.attributes.position;for(let K=0;K<ge.count;K++){let De=ge.getX(K),je=ge.getZ(K),$e=ge.getY(K),et=1+.086*Kt(12*ts(De,je))+.065*Kt(4.8*$e);ge.setXYZ(K,De*et+.031*Bi($e*4.5),$e,je*et)}Se.computeVertexNormals(),U.stem=Se;let Le=(K,De,je,$e=0,et=1,St=0)=>{let Pt=G.at(De,je,$e);if(K==="sail"&&(Pt.y=-2.85),K==="bridge"&&ta(G.turn(De+18,36))>.0035||K==="mesa"&&!He(Pt,8+18*et)||["villa","cottage","tower","cabin","chalet","station","lighthouse","sail"].includes(K)&&!He(Pt,12.5))return;if(K==="mesa"){ke(Pt,34*et,27*et,24*et,De);return}let ut=Pt.yaw+St,xt=new Yt().setFromAxisAngle(new I(0,1,0),ut);if(K==="bridge"){let Ut=G.at(De+36),Lt=Cr(Ut).sub(Cr(Pt));xt.setFromEuler(new ai(ts(Lt.y,Math.hypot(Lt.x,Lt.z)),ts(-Lt.x,-Lt.z),0,"YXZ"))}let Tt=["villa","cottage","chalet","cabin","station"].includes(K);for(let[Ut,Lt,Yi,ki,pr,Zi,Ki,Ai,C,z,X]of c.kit[K]){let W=Tt&&["1f343d","66828a","244154"].includes(Lt),B=!Tt&&Lt==="ffbd41",oe=Ut==="tube"&&["cactus","young","cluster"].includes(K),we=(oe?"stem":Ut)+(W?"window":Tt?"house":B?"amber":"solid");if(!Oe.has(we)){let ot=[];Oe.set(we,ot);let dt=Jt(16777215,W?{roughness:.17,metalness:.57}:Tt?{normalMap:T,normalScale:new le(.13,.13),roughness:.82}:{roughness:.74});B&&dt.emissive.set(8930562),me.push({geometry:U[oe?"stem":Tt&&Ut==="ball"?"bud":Ut],mat:dt,poses:ot,casts:!W&&!(Tt&&Ut==="ball")})}let Ae=new I(Yi,ki,pr).multiplyScalar(et).applyQuaternion(xt).add(Cr(Pt)),Ce=K==="arrow"&&je>0?-C:C,Ze=xt.clone().multiply(new Yt().setFromEuler(new ai(z,X,Ce,"YXZ"))),qe=new We().compose(Ae,Ze,new I(Zi*et,Ki*et,Ai*et));qe.tint=new Be("#"+Lt),oe&&qe.tint.multiplyScalar(.76+.18*Kt(De));let Ye=.49*et*qi(Zi,Ki,Ai);Ut==="box"&&!W&&Ye>1.25&&he.push(new Zt(Ae,Ye)),Oe.get(we).push(qe)}};for(let K of c.sites[ae])Le(...K);for(let K=56;K<G.length;K+=14){let De=G.turn(K,22);ta(De)>.006&&Le("arrow",K,Math.sign(De)*7.62,0,1,-Math.sign(De)*.34)}Le("start",0,0);let ce=document.createElement("canvas");ce.width=1024,ce.height=152;let re=ce.getContext("2d");re.textAlign="center",re.fillStyle="white",re.font="italic 1000 112px Arial",re.fillText("STRADA  67",512,115);let Ie=vo(new Ar(9,1.36),Ip(16777215,{map:new en(ce),transparent:!0,toneMapped:!1})),ze=G.at(0);Ie.rotation.y=ze.yaw,Ie.position.copy(Cr(ze)).add(new I(.67*Bi(ze.yaw),5.48,.67*Kt(ze.yaw))),H.add(Ie);for(let K=0;K<56;K++){let De=K*2.399,je=480+de()*110,$e=28+de()*81;V({x:245+Kt(De)*je,y:-20,z:-65+Bi(De)*je},75,$e,75,De)}for(let K=0;K<3;K++)for(let De=0;De<32;De++)((De+K)%2?Pe:Ne)(G.at(K*.38,-5.89+De*.38,.024),.38,.016,.38);se=H1(H,me,he);let _t=vo(new Ar(1800,1800),Jt([9920320,4740674,2326685,13559024][ae],{roughness:ae===2?.22:.92}));N=null,ae===2&&(N=g.clone(),N.repeat.set(156,168),_t.material.normalMap=N,_t.material.normalScale.set(.28,.2)),_t.rotation.x=-es/2,_t.position.y=ae===2?-2.7:-24,H.add(_t),Y=ae===0?825:68}let Te="Auto",Ge=1,lt=0,tt=0,Q=()=>{let G=r.getContext();if(Te==="4K"){let xe=G.getParameter(G.MAX_VIEWPORT_DIMS);qi(...xe,G.getParameter(G.MAX_RENDERBUFFER_SIZE),r.capabilities.maxTextureSize)<3840&&(Te="Auto")}let ae=Te==="4K"?qi(3840/$h(innerWidth,innerHeight),2160/qi(innerWidth,innerHeight)):qi(qi(devicePixelRatio,i?1.35:1.5)*(Te==="High"?1.25:1),Math.sqrt((Te==="High"?32e5:205e4)/(innerWidth*innerHeight)))*Ge;if(r.setPixelRatio(ae),r.setSize(innerWidth,innerHeight,!1),Te==="4K"&&(G.drawingBufferWidth<innerWidth*ae-2||G.drawingBufferHeight<innerHeight*ae-2))return Te="Auto",Q();a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix()};Q(),addEventListener("resize",Q);let pe=null;function _e(G,ae,xe,de,L,Z,J,te,j,me,he=0,ne=!0,Xe=0){ue(G,ae),N&&(N.offset.x+=J*.023,N.offset.y+=J*.032);for(let O of x)O&&(O.group.visible=!1);let Ue=!de,ke=innerWidth/innerHeight<.91;Ue&&(de={d:Y,x:1.35,color:L,heading:0,model:he,racer:ne,outfit:Xe},xe=[de],pe=null);for(let O=0;O<xe.length;O++){let V=xe[O],q=F(O,V.color,V.model),$=G.at(V.d,V.x,.007);if(q.group.position.copy(Cr($)),q.group.rotation.set(ts(G.at(V.d+2.5).y-G.at(V.d-2.5).y,5),$.yaw,0,"YXZ"),q.group.rotateY(V.heading),V.racer!==!1&&(Ue||V===de||ta(V.d-de.d)<28)){let Ee=(V.outfit|0)&3;q.driver?.outfit!==Ee&&(q.driver&&(q.group.remove(q.driver.root),q.driver.mesh.dispose()),q.driver=up(h,q.id,Ee),q.group.add(q.driver.root)),q.driver.root.visible=!0,q.driver.steer(V.angle||0)}else q.driver&&(q.driver.root.visible=!1);pp(q,V.speed||0,V.angle||0,J),q.body.rotation.z=(V.g||0)*.04,q.body.rotation.x=-(V.accel||0)*.004,q.lights.emissiveIntensity=V.brake?3:.13,d.wheel(q,V,V===de?0:1,J,me,Ue),q.group.visible=Ue||V===de&&te!==2||V!==de&&Math.abs(V.d-de.d-Math.round((V.d-de.d)/G.length)*G.length)<195}d.update(J,me,G,de,j,Ue);let P=G.at(de.d,de.x),E=Cr(P);if(s.position.copy(E).add(new I(-18,28,-14)),s.target.position.copy(E),Ue){let O=P.yaw+Z+.84,V=ke?Math.max(7.6,4.65/a.aspect):6.7;a.position.copy(E).add(new I(-Bi(O)*V,1.42,-Kt(O)*V)),a.fov=ke?52:Math.max(35,55/a.aspect),a.lookAt(E.clone().add(new I(0,.5,0))),a.setViewOffset(innerWidth,innerHeight,ke?0:-innerWidth*.145,innerHeight*(ke?.18:.075),innerWidth,innerHeight)}else{a.clearViewOffset();let O=P.yaw+de.heading,V=(G.at(de.d+2.5).y-G.at(de.d-2.5).y)*.2*Kt(de.heading);pe=pe===null||te===2?O:pe+ts(Bi(O-pe),Kt(O-pe))*(1-Math.exp(-J*12));let q=[6.1,8.1,.32][te]+(ke&&te!==2?1.2:0);a.position.set(P.x+Bi(pe)*q,P.y-q*V+[2.25,3.6,1.25][te]+de.bump*Math.random()*.1,P.z+Kt(pe)*q),a.lookAt(P.x-Bi(pe)*13,P.y+13*V+(te===2?1.07:.55),P.z-Kt(pe)*13),a.fov+=(58+(ke?14:0)+ta(de.speed)*.16+(de.boost?7:0)-a.fov)*(1-Math.exp(-J*6))}if(!Ue&&J>0&&Te==="Auto"&&(lt+=J,tt++,tt>=65)){let O=lt/tt,V=O>.026?$h(.65,Ge-.12):O<.0175?qi(1,Ge+.06):Ge;Ge!==V&&(Ge=V,Q()),lt=tt=0}a.updateProjectionMatrix(),se(a,n.fog,r.shadowMap.enabled),r.render(n,a)}return _e.preload=D,_e.quality=G=>(Te=G,Ge=G==="Performance"?.7:1,lt=tt=0,r.shadowMap.enabled=G==="4K"||G==="High"||!i&&G==="Auto",Q(),Te),_e}import G1 from"./server-url.js";var ia=G1.replace(/\/$/,"");if(ia&&!/^https:\/\/[a-z0-9.-]+$/i.test(ia)&&!/^http:\/\/127\.0\.0\.1:\d+$/.test(ia))throw Error("Invalid server URL");var Dp=ia+"/api/race",is,Lp=0;async function Up(){if(!(Date.now()<Lp)){if(is)return is;is=(async()=>{let e=Date.now()+95e3;for(;Date.now()<e;){try{let t=await fetch(ia+"/healthz",{cache:"no-store",signal:AbortSignal.timeout(12e3)});if(t.status===404&&!ia)throw new Error("Configure multiplayer by uploading the linked ZIP from your Render server at /netlify.zip.");if(t.ok&&(await t.json()).strada===1){Lp=Date.now()+3e4;return}}catch(t){if(t.message.startsWith("Configure"))throw t}await new Promise(t=>setTimeout(t,1800))}throw new Error("Server unavailable. Check the server URL and GAME_ORIGIN, then retry.")})();try{await is}finally{is=null}}}async function hr(e,t={},i=!1){["pair","host","join","link"].includes(e)&&await Up();let r=await fetch(Dp,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,op:e}),keepalive:i,cache:"no-store",signal:AbortSignal.timeout(5e3)});if(!r.headers.get("Content-Type")?.includes("json"))throw Error("Server unavailable. Retry in a moment.");let n=await r.json();if(n.error){let a=Error(n.error);throw a.terminal=r.status===400,a}return n}var Rr=e=>new Promise(t=>setTimeout(t,e));function Np(e,t){e.innerHTML='<div class="stick"><span>\u25C0</span><div class="knob"></div><span>\u25B6</span></div><div class="pedals"><button data-bit="32">NITRO</button><button data-bit="16">DRIFT</button><button data-bit="2">BRAKE</button><button data-bit="1">GAS</button></div>';let i=e.querySelector(".stick"),r=i.querySelector(".knob"),n=new Map,a=null,s=0,o=()=>{let c=0;for(let u of n.values())c|=u;for(let u of e.querySelectorAll("button"))u.classList.toggle("held",!!(c&Number(u.dataset.bit)));r.style.transform="translateX("+-s*.33*i.clientWidth+"px)",t(c,Math.round(s*1e3))},l=c=>{let u=i.getBoundingClientRect(),d=(u.left+u.width*.5-c.clientX)/(.33*u.width);s=Math.sign(d)*Math.min(1,Math.max(0,Math.abs(d)-.05)/.95),o()};e.oncontextmenu=c=>c.preventDefault(),e.onpointerdown=c=>{let u=c.target.closest("[data-bit]");!u&&!i.contains(c.target)||(c.preventDefault(),e.setPointerCapture(c.pointerId),u?n.set(c.pointerId,+u.dataset.bit):a===null&&(a=c.pointerId,l(c)),o())},e.onpointermove=c=>{c.pointerId===a&&l(c)},e.onlostpointercapture=e.onpointerup=e.onpointercancel=c=>{c.pointerId===a&&(a=null,s=0),n.delete(c.pointerId),o()};function h(){n.clear(),a=null,s=0,o()}return addEventListener("blur",h),document.addEventListener("visibilitychange",h),h}async function W1(e,t=!1){let i=new Promise(r=>{e.onicecandidate=n=>{n.candidate||r()}});return await e.setLocalDescription(await(t?e.createAnswer():e.createOffer())),await Promise.race([i,Rr(1200)]),e.localDescription.sdp}async function Op(e){let t,i,r,n,a=[0,0],s=0,o=0,l=!0,h=!1,c=v=>{Array.isArray(v)&&v.length===2&&Number.isInteger(v[0])&&v[0]>=0&&v[0]<=127&&Number.isInteger(v[1])&&Math.abs(v[1])<=1e3&&(a=v,s=performance.now())};try{t=new RTCPeerConnection({iceServers:[]}),i=t.createDataChannel("control",{ordered:!1,maxRetransmits:0});let v=0;i.onmessage=g=>{try{let[m,f,T]=JSON.parse(g.data);m>v&&(v=m,c([f,T]))}catch{}},r=await W1(t)}catch{t?.close(),t=null}n=(await hr("pair",{offer:r})).token;let u=()=>performance.now()-s<(d()?600:1e3)&&s>0,d=()=>i?.readyState==="open";async function p(v=!1){for(;l;){if(v&&(d()||!u())){await Rr(180);continue}try{if(!d()){let g=await hr("read",{token:n});t&&g.answer&&!h&&(h=!0,t.setRemoteDescription({type:"answer",sdp:g.answer}).catch(()=>t.close())),!d()&&g.stamp>o&&g.now-g.stamp<1400&&(o=g.stamp,c(g.input))}l&&e(u()?d()?"Connected \xB7 direct":"Connected \xB7 relay":s?"Signal lost \xB7 controls released":"Waiting for phone\u2026")}catch(g){if(l&&e(g.terminal?g.message:"Reconnecting\u2026"),g.terminal)return;await Rr(650)}await Rr(d()?250:u()?36:350)}}return p(),p(!0),{url:location.origin+"/pad.html#"+n,controls:()=>u()?a:[0,0],close(){l=!1,t?.close(),hr("unpair",{token:n},!0).catch(()=>{})}}}var ra=function(e,t){let i=e,r=rs[t],n=null,a=0,s=null,o=[],l={},h=function(b,S){a=i*4+17,n=(function(M){let A=new Array(M);for(let x=0;x<M;x+=1){A[x]=new Array(M);for(let _=0;_<M;_+=1)A[x][_]=null}return A})(a),c(0,0),c(a-7,0),c(0,a-7),p(),d(),g(b,S),i>=7&&v(b),s==null&&(s=T(i,r,o)),m(s,S)},c=function(b,S){for(let M=-1;M<=7;M+=1)if(!(b+M<=-1||a<=b+M))for(let A=-1;A<=7;A+=1)S+A<=-1||a<=S+A||(0<=M&&M<=6&&(A==0||A==6)||0<=A&&A<=6&&(M==0||M==6)||2<=M&&M<=4&&2<=A&&A<=4?n[b+M][S+A]=!0:n[b+M][S+A]=!1)},u=function(){let b=0,S=0;for(let M=0;M<8;M+=1){h(!0,M);let A=Pr.getLostPoint(l);(M==0||b>A)&&(b=A,S=M)}return S},d=function(){for(let b=8;b<a-8;b+=1)n[b][6]==null&&(n[b][6]=b%2==0);for(let b=8;b<a-8;b+=1)n[6][b]==null&&(n[6][b]=b%2==0)},p=function(){let b=Pr.getPatternPosition(i);for(let S=0;S<b.length;S+=1)for(let M=0;M<b.length;M+=1){let A=b[S],x=b[M];if(n[A][x]==null)for(let _=-2;_<=2;_+=1)for(let R=-2;R<=2;R+=1)_==-2||_==2||R==-2||R==2||_==0&&R==0?n[A+_][x+R]=!0:n[A+_][x+R]=!1}},v=function(b){let S=Pr.getBCHTypeNumber(i);for(let M=0;M<18;M+=1){let A=!b&&(S>>M&1)==1;n[Math.floor(M/3)][M%3+a-8-3]=A}for(let M=0;M<18;M+=1){let A=!b&&(S>>M&1)==1;n[M%3+a-8-3][Math.floor(M/3)]=A}},g=function(b,S){let M=r<<3|S,A=Pr.getBCHTypeInfo(M);for(let x=0;x<15;x+=1){let _=!b&&(A>>x&1)==1;x<6?n[x][8]=_:x<8?n[x+1][8]=_:n[a-15+x][8]=_}for(let x=0;x<15;x+=1){let _=!b&&(A>>x&1)==1;x<8?n[8][a-x-1]=_:x<9?n[8][15-x-1+1]=_:n[8][15-x-1]=_}n[a-8][8]=!b},m=function(b,S){let M=-1,A=a-1,x=7,_=0,R=Pr.getMaskFunction(S);for(let D=a-1;D>0;D-=2)for(D==6&&(D-=1);;){for(let F=0;F<2;F+=1)if(n[A][D-F]==null){let N=!1;_<b.length&&(N=(b[_]>>>x&1)==1),R(A,D-F)&&(N=!N),n[A][D-F]=N,x-=1,x==-1&&(_+=1,x=7)}if(A+=M,A<0||a<=A){A-=M,M=-M;break}}},f=function(b,S){let M=0,A=0,x=0,_=new Array(S.length),R=new Array(S.length);for(let k=0;k<S.length;k+=1){let H=S[k].dataCount,ee=S[k].totalCount-H;A=Math.max(A,H),x=Math.max(x,ee),_[k]=new Array(H);for(let ue=0;ue<_[k].length;ue+=1)_[k][ue]=255&b.getBuffer()[ue+M];M+=H;let Y=Pr.getErrorCorrectPolynomial(ee),se=ns(_[k],Y.getLength()-1).mod(Y);R[k]=new Array(Y.getLength()-1);for(let ue=0;ue<R[k].length;ue+=1){let Te=ue+se.getLength()-R[k].length;R[k][ue]=Te>=0?se.getAt(Te):0}}let D=0;for(let k=0;k<S.length;k+=1)D+=S[k].totalCount;let F=new Array(D),N=0;for(let k=0;k<A;k+=1)for(let H=0;H<S.length;H+=1)k<_[H].length&&(F[N]=_[H][k],N+=1);for(let k=0;k<x;k+=1)for(let H=0;H<S.length;H+=1)k<R[H].length&&(F[N]=R[H][k],N+=1);return F},T=function(b,S,M){let A=Fp.getRSBlocks(b,S),x=Bp();for(let R=0;R<M.length;R+=1){let D=M[R];x.put(D.getMode(),4),x.put(D.getLength(),Pr.getLengthInBits(D.getMode(),b)),D.write(x)}let _=0;for(let R=0;R<A.length;R+=1)_+=A[R].dataCount;if(x.getLengthInBits()>_*8)throw"code length overflow. ("+x.getLengthInBits()+">"+_*8+")";for(x.getLengthInBits()+4<=_*8&&x.put(0,4);x.getLengthInBits()%8!=0;)x.putBit(!1);for(;!(x.getLengthInBits()>=_*8||(x.put(236,8),x.getLengthInBits()>=_*8));)x.put(17,8);return f(x,A)};l.addData=function(b,S){S=S||"Byte";let M=null;switch(S){case"Numeric":M=X1(b);break;case"Alphanumeric":M=j1(b);break;case"Byte":M=q1(b);break;case"Kanji":M=Y1(b);break;default:throw"mode:"+S}o.push(M),s=null},l.isDark=function(b,S){if(b<0||a<=b||S<0||a<=S)throw b+","+S;return n[b][S]},l.getModuleCount=function(){return a},l.make=function(){if(i<1){let b=1;for(;b<40;b++){let S=Fp.getRSBlocks(b,r),M=Bp();for(let x=0;x<o.length;x++){let _=o[x];M.put(_.getMode(),4),M.put(_.getLength(),Pr.getLengthInBits(_.getMode(),b)),_.write(M)}let A=0;for(let x=0;x<S.length;x++)A+=S[x].dataCount;if(M.getLengthInBits()<=A*8)break}i=b}h(!1,u())},l.createTableTag=function(b,S){b=b||2,S=typeof S>"u"?b*4:S;let M="";M+='<table style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: "+S+"px;",M+='">',M+="<tbody>";for(let A=0;A<l.getModuleCount();A+=1){M+="<tr>";for(let x=0;x<l.getModuleCount();x+=1)M+='<td style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: 0px;",M+=" width: "+b+"px;",M+=" height: "+b+"px;",M+=" background-color: ",M+=l.isDark(A,x)?"#000000":"#ffffff",M+=";",M+='"/>';M+="</tr>"}return M+="</tbody>",M+="</table>",M},l.createSvgTag=function(b,S,M,A){let x={};typeof arguments[0]=="object"&&(x=arguments[0],b=x.cellSize,S=x.margin,M=x.alt,A=x.title),b=b||2,S=typeof S>"u"?b*4:S,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-description":null,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-title":null;let _=l.getModuleCount()*b+S*2,R,D,F,N,k="",H;for(H="l"+b+",0 0,"+b+" -"+b+",0 0,-"+b+"z ",k+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',k+=x.scalable?"":' width="'+_+'px" height="'+_+'px"',k+=' viewBox="0 0 '+_+" "+_+'" ',k+=' preserveAspectRatio="xMinYMin meet"',k+=A.text||M.text?' role="img" aria-labelledby="'+y([A.id,M.id].join(" ").trim())+'"':"",k+=">",k+=A.text?'<title id="'+y(A.id)+'">'+y(A.text)+"</title>":"",k+=M.text?'<description id="'+y(M.id)+'">'+y(M.text)+"</description>":"",k+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',k+='<path d="',F=0;F<l.getModuleCount();F+=1)for(N=F*b+S,R=0;R<l.getModuleCount();R+=1)l.isDark(F,R)&&(D=R*b+S,k+="M"+D+","+N+H);return k+='" stroke="transparent" fill="black"/>',k+="</svg>",k},l.createDataURL=function(b,S){b=b||2,S=typeof S>"u"?b*4:S;let M=l.getModuleCount()*b+S*2,A=S,x=M-S;return $1(M,M,function(_,R){if(A<=_&&_<x&&A<=R&&R<x){let D=Math.floor((_-A)/b),F=Math.floor((R-A)/b);return l.isDark(F,D)?0:1}else return 1})},l.createImgTag=function(b,S,M){b=b||2,S=typeof S>"u"?b*4:S;let A=l.getModuleCount()*b+S*2,x="";return x+="<img",x+=' src="',x+=l.createDataURL(b,S),x+='"',x+=' width="',x+=A,x+='"',x+=' height="',x+=A,x+='"',M&&(x+=' alt="',x+=y(M),x+='"'),x+="/>",x};let y=function(b){let S="";for(let M=0;M<b.length;M+=1){let A=b.charAt(M);switch(A){case"<":S+="&lt;";break;case">":S+="&gt;";break;case"&":S+="&amp;";break;case'"':S+="&quot;";break;default:S+=A;break}}return S},w=function(b){b=typeof b>"u"?2:b;let S=l.getModuleCount()*1+b*2,M=b,A=S-b,x,_,R,D,F,N={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},k={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},H="";for(x=0;x<S;x+=2){for(R=Math.floor((x-M)/1),D=Math.floor((x+1-M)/1),_=0;_<S;_+=1)F="\u2588",M<=_&&_<A&&M<=x&&x<A&&l.isDark(R,Math.floor((_-M)/1))&&(F=" "),M<=_&&_<A&&M<=x+1&&x+1<A&&l.isDark(D,Math.floor((_-M)/1))?F+=" ":F+="\u2588",H+=b<1&&x+1>=A?k[F]:N[F];H+=`
`}return S%2&&b>0?H.substring(0,H.length-S-1)+Array(S+1).join("\u2580"):H.substring(0,H.length-1)};return l.createASCII=function(b,S){if(b=b||1,b<2)return w(S);b-=1,S=typeof S>"u"?b*2:S;let M=l.getModuleCount()*b+S*2,A=S,x=M-S,_,R,D,F,N=Array(b+1).join("\u2588\u2588"),k=Array(b+1).join("  "),H="",ee="";for(_=0;_<M;_+=1){for(D=Math.floor((_-A)/b),ee="",R=0;R<M;R+=1)F=1,A<=R&&R<x&&A<=_&&_<x&&l.isDark(D,Math.floor((R-A)/b))&&(F=0),ee+=F?N:k;for(D=0;D<b;D+=1)H+=ee+`
`}return H.substring(0,H.length-1)},l.renderTo2dContext=function(b,S){S=S||2;let M=l.getModuleCount();for(let A=0;A<M;A++)for(let x=0;x<M;x++)b.fillStyle=l.isDark(A,x)?"black":"white",b.fillRect(x*S,A*S,S,S)},l};ra.stringToBytes=function(e){let t=[];for(let i=0;i<e.length;i+=1){let r=e.charCodeAt(i);t.push(r&255)}return t};ra.createStringToBytes=function(e,t){let i=(function(){let n=K1(e),a=function(){let l=n.read();if(l==-1)throw"eof";return l},s=0,o={};for(;;){let l=n.read();if(l==-1)break;let h=a(),c=a(),u=a(),d=String.fromCharCode(l<<8|h),p=c<<8|u;o[d]=p,s+=1}if(s!=t)throw s+" != "+t;return o})(),r=63;return function(n){let a=[];for(let s=0;s<n.length;s+=1){let o=n.charCodeAt(s);if(o<128)a.push(o);else{let l=i[n.charAt(s)];typeof l=="number"?(l&255)==l?a.push(l):(a.push(l>>>8),a.push(l&255)):a.push(r)}}return a}};var $t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},rs={L:1,M:0,Q:3,H:2},Ir={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Pr=(function(){let e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,i=7973,r=21522,n={},a=function(s){let o=0;for(;s!=0;)o+=1,s>>>=1;return o};return n.getBCHTypeInfo=function(s){let o=s<<10;for(;a(o)-a(t)>=0;)o^=t<<a(o)-a(t);return(s<<10|o)^r},n.getBCHTypeNumber=function(s){let o=s<<12;for(;a(o)-a(i)>=0;)o^=i<<a(o)-a(i);return s<<12|o},n.getPatternPosition=function(s){return e[s-1]},n.getMaskFunction=function(s){switch(s){case Ir.PATTERN000:return function(o,l){return(o+l)%2==0};case Ir.PATTERN001:return function(o,l){return o%2==0};case Ir.PATTERN010:return function(o,l){return l%3==0};case Ir.PATTERN011:return function(o,l){return(o+l)%3==0};case Ir.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Ir.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Ir.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Ir.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+s}},n.getErrorCorrectPolynomial=function(s){let o=ns([1],0);for(let l=0;l<s;l+=1)o=o.multiply(ns([1,Lr.gexp(l)],0));return o},n.getLengthInBits=function(s,o){if(1<=o&&o<10)switch(s){case $t.MODE_NUMBER:return 10;case $t.MODE_ALPHA_NUM:return 9;case $t.MODE_8BIT_BYTE:return 8;case $t.MODE_KANJI:return 8;default:throw"mode:"+s}else if(o<27)switch(s){case $t.MODE_NUMBER:return 12;case $t.MODE_ALPHA_NUM:return 11;case $t.MODE_8BIT_BYTE:return 16;case $t.MODE_KANJI:return 10;default:throw"mode:"+s}else if(o<41)switch(s){case $t.MODE_NUMBER:return 14;case $t.MODE_ALPHA_NUM:return 13;case $t.MODE_8BIT_BYTE:return 16;case $t.MODE_KANJI:return 12;default:throw"mode:"+s}else throw"type:"+o},n.getLostPoint=function(s){let o=s.getModuleCount(),l=0;for(let u=0;u<o;u+=1)for(let d=0;d<o;d+=1){let p=0,v=s.isDark(u,d);for(let g=-1;g<=1;g+=1)if(!(u+g<0||o<=u+g))for(let m=-1;m<=1;m+=1)d+m<0||o<=d+m||g==0&&m==0||v==s.isDark(u+g,d+m)&&(p+=1);p>5&&(l+=3+p-5)}for(let u=0;u<o-1;u+=1)for(let d=0;d<o-1;d+=1){let p=0;s.isDark(u,d)&&(p+=1),s.isDark(u+1,d)&&(p+=1),s.isDark(u,d+1)&&(p+=1),s.isDark(u+1,d+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let u=0;u<o;u+=1)for(let d=0;d<o-6;d+=1)s.isDark(u,d)&&!s.isDark(u,d+1)&&s.isDark(u,d+2)&&s.isDark(u,d+3)&&s.isDark(u,d+4)&&!s.isDark(u,d+5)&&s.isDark(u,d+6)&&(l+=40);for(let u=0;u<o;u+=1)for(let d=0;d<o-6;d+=1)s.isDark(d,u)&&!s.isDark(d+1,u)&&s.isDark(d+2,u)&&s.isDark(d+3,u)&&s.isDark(d+4,u)&&!s.isDark(d+5,u)&&s.isDark(d+6,u)&&(l+=40);let h=0;for(let u=0;u<o;u+=1)for(let d=0;d<o;d+=1)s.isDark(d,u)&&(h+=1);let c=Math.abs(100*h/o/o-50)/5;return l+=c*10,l},n})(),Lr=(function(){let e=new Array(256),t=new Array(256);for(let r=0;r<8;r+=1)e[r]=1<<r;for(let r=8;r<256;r+=1)e[r]=e[r-4]^e[r-5]^e[r-6]^e[r-8];for(let r=0;r<255;r+=1)t[e[r]]=r;let i={};return i.glog=function(r){if(r<1)throw"glog("+r+")";return t[r]},i.gexp=function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return e[r]},i})(),ns=function(e,t){if(typeof e.length>"u")throw e.length+"/"+t;let i=(function(){let n=0;for(;n<e.length&&e[n]==0;)n+=1;let a=new Array(e.length-n+t);for(let s=0;s<e.length-n;s+=1)a[s]=e[s+n];return a})(),r={};return r.getAt=function(n){return i[n]},r.getLength=function(){return i.length},r.multiply=function(n){let a=new Array(r.getLength()+n.getLength()-1);for(let s=0;s<r.getLength();s+=1)for(let o=0;o<n.getLength();o+=1)a[s+o]^=Lr.gexp(Lr.glog(r.getAt(s))+Lr.glog(n.getAt(o)));return ns(a,0)},r.mod=function(n){if(r.getLength()-n.getLength()<0)return r;let a=Lr.glog(r.getAt(0))-Lr.glog(n.getAt(0)),s=new Array(r.getLength());for(let o=0;o<r.getLength();o+=1)s[o]=r.getAt(o);for(let o=0;o<n.getLength();o+=1)s[o]^=Lr.gexp(Lr.glog(n.getAt(o))+a);return ns(s,0).mod(n)},r},Fp=(function(){let e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(n,a){let s={};return s.totalCount=n,s.dataCount=a,s},i={},r=function(n,a){switch(a){case rs.L:return e[(n-1)*4+0];case rs.M:return e[(n-1)*4+1];case rs.Q:return e[(n-1)*4+2];case rs.H:return e[(n-1)*4+3];default:return}};return i.getRSBlocks=function(n,a){let s=r(n,a);if(typeof s>"u")throw"bad rs block @ typeNumber:"+n+"/errorCorrectionLevel:"+a;let o=s.length/3,l=[];for(let h=0;h<o;h+=1){let c=s[h*3+0],u=s[h*3+1],d=s[h*3+2];for(let p=0;p<c;p+=1)l.push(t(u,d))}return l},i})(),Bp=function(){let e=[],t=0,i={};return i.getBuffer=function(){return e},i.getAt=function(r){let n=Math.floor(r/8);return(e[n]>>>7-r%8&1)==1},i.put=function(r,n){for(let a=0;a<n;a+=1)i.putBit((r>>>n-a-1&1)==1)},i.getLengthInBits=function(){return t},i.putBit=function(r){let n=Math.floor(t/8);e.length<=n&&e.push(0),r&&(e[n]|=128>>>t%8),t+=1},i},X1=function(e){let t=$t.MODE_NUMBER,i=e,r={};r.getMode=function(){return t},r.getLength=function(s){return i.length},r.write=function(s){let o=i,l=0;for(;l+2<o.length;)s.put(n(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?s.put(n(o.substring(l,l+1)),4):o.length-l==2&&s.put(n(o.substring(l,l+2)),7))};let n=function(s){let o=0;for(let l=0;l<s.length;l+=1)o=o*10+a(s.charAt(l));return o},a=function(s){if("0"<=s&&s<="9")return s.charCodeAt(0)-48;throw"illegal char :"+s};return r},j1=function(e){let t=$t.MODE_ALPHA_NUM,i=e,r={};r.getMode=function(){return t},r.getLength=function(a){return i.length},r.write=function(a){let s=i,o=0;for(;o+1<s.length;)a.put(n(s.charAt(o))*45+n(s.charAt(o+1)),11),o+=2;o<s.length&&a.put(n(s.charAt(o)),6)};let n=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;if("A"<=a&&a<="Z")return a.charCodeAt(0)-65+10;switch(a){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+a}};return r},q1=function(e){let t=$t.MODE_8BIT_BYTE,i=e,r=ra.stringToBytes(e),n={};return n.getMode=function(){return t},n.getLength=function(a){return r.length},n.write=function(a){for(let s=0;s<r.length;s+=1)a.put(r[s],8)},n},Y1=function(e){let t=$t.MODE_KANJI,i=e,r=ra.stringToBytes;(function(s,o){let l=r(s);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let n=r(e),a={};return a.getMode=function(){return t},a.getLength=function(s){return~~(n.length/2)},a.write=function(s){let o=n,l=0;for(;l+1<o.length;){let h=(255&o[l])<<8|255&o[l+1];if(33088<=h&&h<=40956)h-=33088;else if(57408<=h&&h<=60351)h-=49472;else throw"illegal char at "+(l+1)+"/"+h;h=(h>>>8&255)*192+(h&255),s.put(h,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},a},zp=function(){let e=[],t={};return t.writeByte=function(i){e.push(i&255)},t.writeShort=function(i){t.writeByte(i),t.writeByte(i>>>8)},t.writeBytes=function(i,r,n){r=r||0,n=n||i.length;for(let a=0;a<n;a+=1)t.writeByte(i[a+r])},t.writeString=function(i){for(let r=0;r<i.length;r+=1)t.writeByte(i.charCodeAt(r))},t.toByteArray=function(){return e},t.toString=function(){let i="";i+="[";for(let r=0;r<e.length;r+=1)r>0&&(i+=","),i+=e[r];return i+="]",i},t},Z1=function(){let e=0,t=0,i=0,r="",n={},a=function(o){r+=String.fromCharCode(s(o&63))},s=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return n.writeByte=function(o){for(e=e<<8|o&255,t+=8,i+=1;t>=6;)a(e>>>t-6),t-=6},n.flush=function(){if(t>0&&(a(e<<6-t),e=0,t=0),i%3!=0){let o=3-i%3;for(let l=0;l<o;l+=1)r+="="}},n.toString=function(){return r},n},K1=function(e){let t=e,i=0,r=0,n=0,a={};a.read=function(){for(;n<8;){if(i>=t.length){if(n==0)return-1;throw"unexpected end of file./"+n}let l=t.charAt(i);if(i+=1,l=="=")return n=0,-1;l.match(/^\s$/)||(r=r<<6|s(l.charCodeAt(0)),n+=6)}let o=r>>>n-8&255;return n-=8,o};let s=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return a},J1=function(e,t){let i=e,r=t,n=new Array(e*t),a={};a.setPixel=function(h,c,u){n[c*i+h]=u},a.write=function(h){h.writeString("GIF87a"),h.writeShort(i),h.writeShort(r),h.writeByte(128),h.writeByte(0),h.writeByte(0),h.writeByte(0),h.writeByte(0),h.writeByte(0),h.writeByte(255),h.writeByte(255),h.writeByte(255),h.writeString(","),h.writeShort(0),h.writeShort(0),h.writeShort(i),h.writeShort(r),h.writeByte(0);let c=2,u=o(c);h.writeByte(c);let d=0;for(;u.length-d>255;)h.writeByte(255),h.writeBytes(u,d,255),d+=255;h.writeByte(u.length-d),h.writeBytes(u,d,u.length-d),h.writeByte(0),h.writeString(";")};let s=function(h){let c=h,u=0,d=0,p={};return p.write=function(v,g){if(v>>>g)throw"length over";for(;u+g>=8;)c.writeByte(255&(v<<u|d)),g-=8-u,v>>>=8-u,d=0,u=0;d=v<<u|d,u=u+g},p.flush=function(){u>0&&c.writeByte(d)},p},o=function(h){let c=1<<h,u=(1<<h)+1,d=h+1,p=l();for(let T=0;T<c;T+=1)p.add(String.fromCharCode(T));p.add(String.fromCharCode(c)),p.add(String.fromCharCode(u));let v=zp(),g=s(v);g.write(c,d);let m=0,f=String.fromCharCode(n[m]);for(m+=1;m<n.length;){let T=String.fromCharCode(n[m]);m+=1,p.contains(f+T)?f=f+T:(g.write(p.indexOf(f),d),p.size()<4095&&(p.size()==1<<d&&(d+=1),p.add(f+T)),f=T)}return g.write(p.indexOf(f),d),g.write(u,d),g.flush(),v.toByteArray()},l=function(){let h={},c=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;h[d]=c,c+=1},u.size=function(){return c},u.indexOf=function(d){return h[d]},u.contains=function(d){return typeof h[d]<"u"},u};return a},$1=function(e,t,i){let r=J1(e,t);for(let o=0;o<t;o+=1)for(let l=0;l<e;l+=1)r.setPixel(l,o,i(l,o));let n=zp();r.write(n);let a=Z1(),s=n.toByteArray();for(let o=0;o<s.length;o+=1)a.writeByte(s[o]);return a.flush(),"data:image/gif;base64,"+a},kp=ra,iT=ra.stringToBytes;function Hp(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let i=e.createBiquadFilter();i.frequency.value=440,i.connect(t);function r(f,T){let y=e.createOscillator(),w=e.createGain();return y.type=f,w.gain.value=T,y.connect(w).connect(i),y.start(),y}let n=r("triangle",.33),a=r("sawtooth",.135),s=r("sine",.075),o=e.createBuffer(1,e.sampleRate,e.sampleRate),l=o.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=Math.random()*2-1;function h(f,T,y){let w=e.createBufferSource(),b=e.createBiquadFilter(),S=e.createGain();return w.buffer=o,w.loop=!0,b.type=f,b.frequency.value=T,b.Q.value=y,S.gain.value=0,w.connect(b).connect(S).connect(t),w.start(),{level:S.gain,pitch:b.frequency}}let c=h("bandpass",1450,3),u=h("lowpass",680,.45),d=h("lowpass",1450,1.3),p=0,v=null,g=!1,m=!1;return(f,T)=>{let y=e.currentTime;if(!T){m&&(t.gain.setTargetAtTime(0,y,.025),m=!1);return}m||(t.gain.setTargetAtTime(.21,y,.07),m=!0);let w=Math.abs(f.speed),b=f.pedal||0,S=[1,.73,.56,.45,.37,.31],M=[17,24,32,41,50,90];for(v!==f&&(p=0,v=f,g=!1);p<5&&w>M[p];)p++;for(;p>0&&w<M[p-1]-3.5;)p--;let A=(32+w*S[p]*5.2+b*5)*(f.boost?1.1:1);n.frequency.setTargetAtTime(A*.5,y,.04),a.frequency.setTargetAtTime(A,y,.036),s.frequency.setTargetAtTime(A*[2,2.5,2,1.5,3][f.model],y,.045),i.frequency.setTargetAtTime(170+A*(1.9+3*b),y,.06);let x=Math.min(1,Math.abs(f.slip||0)*4+Math.max(0,Math.abs(f.g)-.84)*.55);c.level.setTargetAtTime(Math.min(1,w/10)*x*.32,y,.035),c.pitch.setTargetAtTime(920+w*16,y,.08),u.level.setTargetAtTime(w*.0028+(f.boost?.18:0),y,.06),f.bump>0&&!g&&(d.level.cancelScheduledValues(y),d.level.setValueAtTime(Math.min(.95,.24+w*.02),y),d.level.setTargetAtTime(0,y+.012,.055)),g=f.bump>0}}var Je=e=>document.querySelector(e),an=Je("#home"),So=Je("#hud"),oa=Je("#modal"),bo=Je("#message"),rc=Je("#touch"),ie={racer:!0,outfit:0,model:0,quality:"Auto",fun:!1,name:"Driver",color:0,id:0,laps:2,sensitivity:600,muted:!1,touch:navigator.maxTouchPoints>0,bests:[0,0,0,0]};try{Object.assign(ie,JSON.parse(localStorage.getItem("strada67")))}catch{}ie.steeringV2||(ie.sensitivity===100&&(ie.sensitivity=600),ie.steeringV2=!0);ie.sensitivity=Math.max(50,Math.min(600,Number(ie.sensitivity)||600));var ha=[["Alfa Romeo","Stradale"],["Devel","Sixteen"],["Ferrari","458 Italia"],["Concept","004"],["Miniature","Toy Racer"]],nc=["Auto","Performance","High","4K"];ie.quality=Je("#world").dataset.quality||"Auto";function Kp(e){ie.quality=Dr.quality(e);try{localStorage.setItem("strada-display",ie.quality==="4K"?"Auto":ie.quality)}catch{}e!==ie.quality&&cs("4K unavailable \xB7 using Auto")}(!Number.isInteger(ie.model)||!ha[ie.model])&&(ie.model=0);nc.includes(ie.quality)||(ie.quality="Auto");var xo=!1;async function Q1(e){if(xo||Re)return;xo=!0;let t=Je("#modelLabel");t&&(t.textContent="Loading\u2026");try{await Dr.preload(e),ie.model=e,Ti(),ca=0}catch(i){cs("Could not load this car. Your previous car is still selected."),console.error(i)}finally{xo=!1,ur()}}function Ti(){try{localStorage.setItem("strada67",JSON.stringify(ie))}catch{}}var wo=["Rosso","Tangerine","Giallo","Lagoon","Corsa blue","Viola","Ivory","Graphite"];var ac,Dr,ca=0,Ao="",Re,Qt=[],To=[],Bt=0,mt="",Eo=0,Nr={},Jp=0,$p=0,Ur,yo=0,Co="",Ke;var Vp,na="",Qh=!1,sc=e=>e>0?Math.floor(e/60)+":"+String(Math.floor(e%60)).padStart(2,"0")+"."+String(Math.floor(e*1e3)%1e3).padStart(3,"0"):"\u2013:\u2013\u2013.\u2013\u2013\u2013",Ro=e=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Qe=(e,t,i="")=>'<button data-act="'+e+'" class="'+i+'">'+t+"</button>",eM='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0"/><path d="M4 4h5v5H4zm5 5h5v5H9zm5-5h5v5h-5z" stroke="none" fill="currentColor"/></svg>',Gp='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="7" r="4"/><path d="M1 21v-2q0-5 8-5t8 5v2M16 4q6 3 0 7m2 4q5 1 5 6"/></svg>',tM='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 6h8m4 0h8M2 18h12m4 0h4M2 12h3m4 0h13"/><circle cx="12" cy="6" r="2"/><circle cx="7" cy="12" r="2"/><circle cx="16" cy="18" r="2"/></svg>',zi=()=>ac[ie.id],oc=()=>zi().name+" &nbsp; / &nbsp; "+(zi().length/1e3).toFixed(2)+" km &nbsp; / &nbsp; "+ie.laps+" lap"+(ie.laps===1?"":"s");function cs(e){clearTimeout(Vp),Je("#retry").hidden=!0,sa.textContent=e,bo.hidden=!1,Vp=setTimeout(()=>bo.hidden=!0,3200)}function ur(){an.innerHTML='<div class="top"><div class="brand"><i></i>STRADA <em>67</em></div><nav>'+Qe("kit",ie.racer?tf[ie.outfit]:"Driver off")+Qe("profile",Gp+Ro(ie.name))+Qe("settings",tM+"<span>Settings</span>").replace("<button",'<button aria-label="Settings"')+'</nav></div><div class="choose"><small>'+ha[ie.model][0].toUpperCase()+" &nbsp; / &nbsp; 0"+(ie.model+1)+' OF 05</small><div class="picker"><button aria-label="Previous car" data-act="prevCar">\u2039</button><h1 id="modelLabel">'+ha[ie.model][1].toUpperCase()+'</h1><button aria-label="Next car" data-act="nextCar">\u203A</button></div><div class="modes">'+Qe("solo",eM+" Single player","primary")+Qe("online",Gp+" Multiplayer")+'</div></div><div class="bottom"><div class="row tune"><div class="laps"><small>LAPS</small>'+Qe("less","\u2212")+"<b>"+ie.laps+"</b>"+Qe("more","+")+'</div><div class="colors"><small>'+wo[ie.color].toUpperCase()+"</small>"+ea.map((e,t)=>'<button data-act="color'+t+'" title="'+wo[t]+'" style="background:'+e+'" class="'+(ie.color===t?"picked":"")+'"></button>').join("")+'</div></div><div class="tracks">'+ac.map((e,t)=>'<button class="track '+(ie.id===t?"chosen":"")+'" data-act="track'+t+'" style="--photo:url(/track'+t+'.webp)"><small>0'+(t+1)+" &nbsp; / &nbsp; "+(e.length/1e3).toFixed(2)+" KM</small><strong>"+e.name+"</strong></button>").join("")+"</div></div>",an.hidden=!1}var as,Qp;function iM(){if(as){as.state==="suspended"&&as.resume().catch(()=>{});return}try{as=new AudioContext,Qp=Hp(as)}catch{}}var ef=Np(rc,(e,t)=>{Jp=e,$p=t/1e3});function dr(e,t,i){mt=e,Nr={},ef(),rc.hidden=!0,oa.innerHTML=Qe("back","\xD7","close")+"<h2>"+t+"</h2>"+i+'<div role="status" id="error"></div>',oa.open||oa.showModal()}function hs(){mt="",oa.close(),Nr={},ef(),rc.hidden=!Re||!ie.touch}function us(){yo++,Ur?.close(),Ur=null,Co=""}var aa=!1,tf=["T-shirt","Shirt","Jacket","Hoodie"],rf=()=>'<div class="stylePick">'+Qe("racer",ie.racer?"Driver on":"Driver off",ie.racer?"sel":"")+tf.map((e,t)=>Qe("wear"+t,e,ie.racer&&ie.outfit===t?"sel":"")).join("")+"</div>",nf=()=>rf()+'<div class="stylePick">'+Qe("classic","Circuit",ie.fun?"":"sel")+Qe("fun","Fun mode",ie.fun?"sel":"")+"</div>"+(ie.fun?'<p class="key"><b>Boost</b> adds speed \xB7 <b>Shield</b> blocks a hit \xB7 <b>Pulse</b> slows your nearest rival. Drive through a gate to use it.</p>':"");function Mo(){dr("solo","Single player","<p>"+oc()+"</p>"+nf()+Qe("race",(ie.fun?"Fun race":"Circuit race")+" &nbsp; \xB7 &nbsp; 3 rivals","primary")+Qe("trial","Time trial &nbsp; \xB7 &nbsp; "+sc(ie.bests[ie.id]))+Qe("phone",Ur?"Phone controller \xB7 "+Co:"Pair phone controller")+"<p>Drive cleanly for 5 seconds to charge nitro.</p>")}async function rM(){us();let e=yo;dr("phone","Phone controller",'<p>Scan with the phone camera. Keep this tab open.</p><div id="code">Connecting\u2026 A sleeping server may take a minute.</div><p id="padStatus"></p>'+Qe(Re?"resume":Ke?"returnLobby":"solo",Re?"Resume race":Ke?"Return to room":"Choose solo race","primary"));try{let t=await Op(i=>{e===yo&&(Co=i,Je("#padStatus")&&(Je("#padStatus").textContent=i))});if(e!==yo){t.close();return}if(Ur=t,Je("#code")){let i=kp(0,"M");i.addData(t.url),i.make(),Je("#code").innerHTML=i.createSvgTag({cellSize:5,margin:20,scalable:!0})+Qe("copyPad","Copy controller link")+' &nbsp; <a id="openPad" target="_blank" rel="noopener" href="'+t.url+'">Open controller</a>'}}catch(t){Je("#code")&&(Je("#code").textContent=t.message)}}function _o(){dr("settings","Settings","<label>Steering sensitivity <output>"+ie.sensitivity+'%</output><input type="range" id="sense" min="50" max="600" step="5" value="'+ie.sensitivity+'"></label><label>Graphics</label><div class="stylePick">'+nc.map((e,t)=>Qe("quality"+t,e,e===ie.quality?"sel":"")).join("")+"</div>"+Qe("switch","Touch controls \xB7 "+(ie.touch?"On":"Off"))+Qe("audio","Engine sound \xB7 "+(ie.muted?"Off":"On"))+Qe("screen","Full screen")+'<p>WASD / arrows to drive. 600% gives fast steering and tighter slow turns. Brake before a tight bend. Release to straighten the wheels. Shift for nitro, Space to drift, C for camera, R to recover and Esc for menu.</p><a href="/credits.txt" target="_blank" rel="noopener">Car models, scenery and license credits</a>'),Je("#sense").oninput=e=>{ie.sensitivity=+e.target.value,Je("output").textContent=ie.sensitivity+"%",Ti()}}function ec(){dr("online","Multiplayer","<p>"+oc()+"</p>"+nf()+Qe("host","Create internet room","primary")+'<label>Join a friend<input id="entry" maxlength="9" placeholder="Room code" autocapitalize="characters" autocomplete="off"></label>'+Qe("join","Join room")+"<p>2\u20136 drivers \xB7 The host chooses the race mode.</p>")}function Io(){mt!=="lobby"&&dr("lobby",Ke.fun?"Fun mode room":"Internet room","<p>"+oc()+'</p><div class="row"><b id="invite">'+Ke.code+"</b>"+Qe("copy","Copy code")+'</div><div id="roster"></div>'+Qe("start","Waiting for drivers","primary")+Qe("phone","Pair phone controller")+Qe("leave","Leave room")),Je("#roster").innerHTML=Ke.players.map((t,i)=>'<div><i style="background:'+ea[t.color]+'"></i>'+Ro(t.name)+(t.id===Ke.me?" \xB7 You":"")+(i===0?" \xB7 Host":"")+"</div>").join("");let e=Je("[data-act=start]");e.disabled=!Ke.host||Ke.players.length<2||Ke.busy,e.textContent=Ke.host?Ke.players.length<2?"Waiting for friends\u2026":"Start race":"Waiting for host\u2026"}function lc(){let e=Ke;Ke=null,e&&hr("leave",{code:e.code,ticket:e.ticket},!0).catch(()=>{}),us(),Re=null,Ao="",Qt=[],na="",hs(),So.hidden=!0,ur()}async function nM(e){if(!Qh){Qh=!0,Je("#error").textContent="Connecting\u2026 A sleeping server may take a minute.";try{let t=await hr(e,{v:3,fun:ie.fun,model:ie.model,racer:ie.racer,outfit:ie.outfit,color:ie.color,name:ie.name,laps:ie.laps,code:Je("#entry").value.trim().toUpperCase(),track:ie.id});if(mt!=="online"){hr("leave",{code:t.code,ticket:t.ticket}).catch(()=>{});return}Ke={...t,seq:0,cmd:"",busy:!1,pending:0,accepted:0,rtt:0};for(let i of t.players)i.model&&Dr.preload(i.model).catch(console.warn);ie.id=t.track,ie.laps=t.laps,us(),Io(),aM(Ke)}catch(t){Je("#error")&&(Je("#error").textContent=t.message)}finally{Qh=!1}}}async function Wp(e,t,i){let r=performance.now(),n=e.start;e.pending++;try{let a=await hr(t,{v:3,code:e.code,ticket:e.ticket,seq:i,start:n,state:Re?_p(Re,Bt):null});if(Ke!==e||i<=e.accepted)return;e.accepted=i;let s=performance.now()-r;e.rtt=e.rtt?.8*e.rtt+.2*s:s,na&&Je("#error")&&(Je("#error").textContent=""),na="";for(let l of a.players)l.model&&!e.players.some(h=>h.model===l.model)&&Dr.preload(l.model).catch(console.warn);if(e.players=a.players,!a.start){Re&&(Re=null,Qt=[],e.start=0,Ao="",So.hidden=!0,ur()),e.busy=!1,mt!=="phone"&&Io();return}let o=(a.now-a.start+Math.min(e.rtt,s)/2)*.001;e.start!==a.start||!Re?(e.start=a.start,tc("online"),Bt=o):Bt+=Math.abs(o-Bt)>1?o-Bt:Ft(o-Bt,-.06,.06)*.34,Qt=Qt.filter(l=>e.players.some(h=>h.id===l.id));for(let l of e.players){let h=Qt.find(c=>c.id===l.id);!h||h===Re||!l.state||l.state.length>=26&&h.packet?.[25]>l.state[25]||(h.packet=l.state,h.age=Ft(l.state.length>=26?Bt-l.state[25]:(a.now-l.stamp+s/2)*.001,0,1),aa&&Sp(Re,h.id,l.state))}}catch(a){if(Ke!==e||i<e.accepted)return;if(a.terminal){lc(),cs(a.message);return}na="Reconnecting\u2026",Je("#error")&&(Je("#error").textContent=na),t!=="sync"&&(e.cmd=t),await Rr(650)}finally{e.pending--,t!=="sync"&&(e.busy=!1)}}async function aM(e){for(;e===Ke;){let t=!!Re&&Re.finish<0;if(e.cmd||!t){let i=e.cmd||"sync";if(e.cmd="",e.busy=i!=="sync",await Wp(e,i,++e.seq),!Re||Re.finish>=0)for(let r=0;r<12&&!e.cmd&&Ke===e;r++)await Rr(40)}else e.pending<3&&Wp(e,"sync",++e.seq),await Rr(110)}}function tc(e){cr.length=0,ss=0,Ei&&(Ei.textContent="Measuring\u2026"),Ao=e,Bt=-3,aa=!!(Ke?Ke.fun:e==="race"&&ie.fun);let t=Ke?Ke.players.map(i=>i.id===Ke.me?{...i,model:ie.model,racer:ie.racer,outfit:ie.outfit}:i):[{id:1,name:ie.name,color:ie.color,model:ie.model,racer:ie.racer,outfit:ie.outfit}];if(e==="race"){let i=[4,2,6,3].filter(r=>r!==ie.color);t.push(...["Vale","Luca","Rei"].map((r,n)=>({name:r,color:i[n],id:-n-1,bot:!0})))}Qt=t.map(vp),Re=Qt.find(i=>i.id===(Ke?.me||1)),To=[...Qt],an.hidden=!0,So.hidden=!1,So.innerHTML='<div id="stats"></div><nav>'+Qe("recover","Reset")+Qe("view","View")+Qe("pause","\u2161")+'</nav><canvas id="map" width="220" height="180"></canvas><div id="count"></div><div id="speed"></div><div id="statusBar"></div><div id="power"></div><div id="ping"></div>',hs()}function la(){dr("paused",Ke?"Race menu":"Paused",Ke?"<p>The race keeps running.</p>"+Qe("resume","Resume","primary")+Qe("phoneRace","Pair phone controller")+(Ke.host?Qe("reset","Return everyone to room"):""):Qe("resume","Resume","primary")+Qe("again","Restart race")+Qe("phoneRace","Pair phone controller")),oa.querySelector("#error").insertAdjacentHTML("beforebegin",Qe("settings","Settings")+Qe("leave",Ke?"Leave room":"Home"))}function sM(){mt!=="results"&&dr("results","Finish",'<div id="positions"></div>'+(Ke?Ke.host?Qe("reset","Return everyone to room","primary"):"<p>Waiting for the host.</p>":Qe("again","Race again","primary"))+Qe("leave",Ke?"Leave room":"Home")),Je("#positions").innerHTML=To.map((e,t)=>"<p>"+String(t+1).padStart(2,"0")+" &nbsp; "+Ro(e.name)+(e===Re?" \xB7 You":"")+'<b style="float:right">'+(e.finish<0?"Racing":sc(e.finish))+"</b></p>").join("")}function af(){if(mt==="lobby"||mt==="results"){lc();return}if(mt==="settings"&&Re){la();return}if(mt==="phone"){Re?la():Ke?Io():Mo();return}mt?(!Re&&mt==="solo"&&us(),hs()):Re&&la()}async function os(e){if(!xo){if(e==="nextCar"||e==="prevCar")return Q1((ie.model+(e==="nextCar"?1:4))%5);if(/^quality[0-3]$/.test(e)){Kp(nc[Number(e.at(-1))]),Ti(),_o();return}if(iM(),e.startsWith("color")){ie.color=+e.at(-1),Ti(),ur();return}if(e.startsWith("track")){ie.id=+e.at(-1),Ti(),ca=0,ur();return}switch(e){case"back":af();break;case"classic":case"fun":{let t=Je("#entry")?.value||"";ie.fun=e==="fun",Ti(),mt==="online"?(ec(),Je("#entry").value=t):Mo();break}case"less":case"more":ie.laps=(ie.laps+(e==="less"?19:21))%21+1,Ti(),ur();break;case"kit":dr("kit","Driver & outfit",rf()+"<p>Original helmeted driver \xB7 Choose your race outfit.</p>"+Qe("back","Done","primary"));break;case"wear0":case"wear1":case"wear2":case"wear3":case"racer":{if(e==="racer"?ie.racer=!ie.racer:(ie.racer=!0,ie.outfit=Number(e.slice(-1))),Ti(),ur(),mt==="solo")Mo();else if(mt==="online"){let t=Je("#entry").value;ec(),Je("#entry").value=t}else os("kit");break}case"profile":dr("profile","Driver",'<label>Nickname<input id="name" maxlength="14" value="'+Ro(ie.name)+'"></label>'+Qe("save","Save","primary")),Je("#name").select();break;case"save":ie.name=Je("#name").value.trim()||"Driver",Ti(),hs(),ur();break;case"settings":_o();break;case"switch":ie.touch=!ie.touch,Ti(),_o();break;case"audio":ie.muted=!ie.muted,Ti(),_o();break;case"screen":try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{cs("Use your browser full screen option")}break;case"solo":Mo();break;case"phoneRace":case"phone":await rM();break;case"online":ec();break;case"copyPad":case"copy":try{await navigator.clipboard.writeText(e==="copy"?Ke.code:Ur.url),Je("#error").textContent="Copied"}catch{Je("#error").textContent="Clipboard unavailable"}break;case"host":case"join":await nM(e);break;case"start":case"reset":Ke?.host&&(Ke.cmd=e);break;case"race":case"trial":tc(e);break;case"view":Eo=(Eo+1)%3;break;case"recover":Nr.KeyR=!0;break;case"again":Ke||tc(Ao);break;case"pause":la();break;case"returnLobby":Ke&&!Re&&Io();break;case"resume":hs();break;case"leave":lc();break}}}document.addEventListener("click",e=>{let t=e.target.closest("[data-act]");t&&os(t.dataset.act)});oa.oncancel=e=>{e.preventDefault(),af()};addEventListener("keydown",e=>{if(!e.repeat){if(e.key==="Enter"&&mt==="profile"){os("save");return}if(e.key==="Enter"&&mt==="online"){os("join");return}!Re||mt||(e.preventDefault(),Nr[e.code]=!0,e.code==="Escape"&&la(),e.code==="KeyC"&&os("view"))}});addEventListener("keyup",e=>{Nr[e.code]=!1});addEventListener("blur",()=>{Nr={},Re&&!mt&&!Ke&&!Ur&&la()});addEventListener("pagehide",()=>{Ke&&hr("leave",{ticket:Ke.ticket,code:Ke.code},!0).catch(()=>{}),us()});var ls;an.onpointerdown=e=>{e.target.closest("button")||(ls=e.clientX,an.setPointerCapture(e.pointerId))};an.onpointermove=e=>{ls!==void 0&&(ca+=(e.clientX-ls)*.009,ls=e.clientX)};an.onlostpointercapture=()=>{ls=void 0};function oM(){if(mt)return[0,0];let[e,t]=Ur?.controls()||[0,0],i=Jp|e;for(let[r,n]of Object.entries({KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyA:4,ArrowLeft:4,KeyD:8,ArrowRight:8,Space:16,ShiftLeft:32,ShiftRight:32,KeyR:64}))Nr[r]&&(i|=n);return[i,$p||t/1e3]}function lM(){let e=zi(),t=Je("#map").getContext("2d");if(!e.map){let i=e.pts.map(o=>o[0]),r=e.pts.map(o=>o[2]),n=Math.min(194/(Math.max(...i)-Math.min(...i)),156/(Math.max(...r)-Math.min(...r))),a=(Math.max(...i)+Math.min(...i))/2,s=(Math.max(...r)+Math.min(...r))/2;e.map=e.pts.map(([o,l,h])=>[110+(o-a)*n,90+(h-s)*n])}t.clearRect(0,0,220,180),t.strokeStyle="#fff",t.lineWidth=5,t.beginPath();for(let i=0;i<e.map.length;i+=4)t.lineTo(...e.map[i]);t.closePath(),t.stroke();for(let i of Qt){let r=Math.floor((i.d%e.length+e.length)%e.length/e.step)%e.map.length;t.beginPath(),t.arc(...e.map[r],i===Re?8:6,0,Math.PI*2),t.fillStyle=i===Re?"#ff6b2d":ea[i.color],t.fill(),t.strokeStyle="#12151d",t.lineWidth=2,t.stroke()}}var Xp=0,jp=0,qp=0,cr=[],Ei,ss=0,Yp=Number(Je("#world").dataset.entered)||performance.now(),hM=location.hostname==="127.0.0.1"||location.hostname==="localhost";function ic(e){let t=Math.min(.15,(e-jp)/1e3);if(jp=e,Ei&&Re&&!mt&&Bt>=0&&t>0&&(ss&&cr.push(e-ss),ss=e,cr.length===90&&(cr.sort((i,r)=>i-r),Ei&&(Ei.textContent=ha[Re.model][1]+" \xB7 "+wo[Re.color]+" \xB7 "+(cr.reduce((i,r)=>i+r)/90).toFixed(1)+" ms avg \xB7 "+cr[85].toFixed(1)+" ms p95"),console.info("[Frames]",ha[Re.model][1],wo[Re.color],zi().name,"mean",(cr.reduce((i,r)=>i+r)/90).toFixed(1),"p95",cr[85].toFixed(1),"ms"),cr.length=0)),Re&&(Ke||!mt||mt==="results")){let[i,r]=oM(),n=Math.ceil(t*60);Nr.KeyR=!1;for(let a=0;a<n;a++){let s=t/n;if(Bt+=s,Bt>=0){for(let o of Qt)Ke&&o!==Re?xp(o,s,zi()):Tp(o,zi(),s,Bt,ie.laps,i,r,ie.sensitivity/100);if(yp(Qt,Ke?Re:null,zi()),aa)for(let o of Qt)(!Ke||o===Re)&&bp(o,zi(),Qt,!!Ke)}}if(To=[...Qt].sort((a,s)=>a.finish>=0?s.finish<0?-1:a.finish-s.finish:s.finish>=0?1:s.d-a.d),!aa&&Re.best>0&&(!ie.bests[ie.id]||Re.best<ie.bests[ie.id])&&(ie.bests[ie.id]=Re.best,Ti()),Re.finish>=0&&Bt>Re.finish+.7&&(!mt||mt==="results")&&sM(),e-Xp>50){Xp=e,Je("#stats").innerHTML="POS <b>"+(To.indexOf(Re)+1)+" / "+Qt.length+"</b> LAP <b>"+Re.lap+" / "+ie.laps+"</b> <span>"+sc(Math.max(.001,Bt))+"</span>",Je("#speed").innerHTML="<strong>"+Math.round(Math.abs(Re.speed)*3.6)+"</strong> KM/H<small>"+(Re.boost?"NITRO":Re.tank>.99?"NITRO READY":Re.clean>=5?"CHARGING":"CLEAN "+Re.clean.toFixed(1)+" / 5s")+'</small><meter value="'+Re.tank+'"></meter>',Je("#ping").textContent=Ke?Math.round(Ke.rtt)+" ms":"";let a=Je("#power");a.textContent=aa?Re.show>0?Re.event:Re.shield>0?"SHIELD  "+Re.shield.toFixed(1)+"s":Re.turbo>0?"BOOST":Re.stun>0?"PULSE HIT":"":"",a.style.color=Re.stun>0?"#e1a2ff":Re.shield>0?"#61edff":"#ffb65d",Je("#statusBar").textContent=na||(Ur?Co:Bt<4&&!ie.touch?"WASD  Drive    \xB7    Shift  Nitro    \xB7    Space  Drift":""),Je("#count").textContent=Bt<0?Math.min(5,Math.ceil(-Bt)):Bt<.8?"GO":"",lM()}}if((!Re||mt)&&(ss=0),!Re&&Ei&&Ei.textContent.includes("ms avg")&&(Ei.textContent=""),Qp?.(Re,Re&&!mt&&!ie.muted&&Bt>=0&&!document.hidden),!Re&&e-qp<(mt?400:42)){requestAnimationFrame(ic);return}qp=e,!Re&&!mt&&(ca+=t*.014),Dr(zi(),ie.id,Qt,Re,ie.color,ca,t,Eo,aa&&!!Re,Bt,ie.model,ie.racer,ie.outfit),requestAnimationFrame(ic)}var sa=Je("#load-step"),cM=0,sf=!1;async function Zp(e,t){let i;try{let r=await Promise.race([t(),new Promise((n,a)=>{i=setTimeout(()=>a(new Error("timeout")),45e3)})]);return sf||(sa.textContent="Loading car and circuit \xB7 "+ ++cM+" / 11"),console.info("[Grid]",e,Math.round(performance.now()),"ms"),r}catch(r){throw console.error(e,r),new Error("Could not load "+e+". Check your connection and try again.")}finally{clearTimeout(i)}}(async()=>{sa.textContent="Loading car and circuit\u2026";let[e,t]=await Promise.all([Zp("tracks.json",async()=>{let i=await fetch("/tracks.json");if(!i.ok)throw Error(String(i.status));return i.json()}),Pp(Je("#world"),Zp)]);if(ac=e.map(gp),Dr=t,zi()||(ie.id=0),Kp(ie.quality),ie.model){sa.textContent="Loading "+ha[ie.model].join(" ")+"\u2026";try{await Dr.preload(ie.model)}catch{ie.model=0,console.warn("Selected car unavailable, using the Alfa")}}sa.textContent="Drawing the starting grid\u2026",await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i))),Dr(zi(),ie.id,[],null,ie.color,ca,0,Eo,!1,0,ie.model,ie.racer,ie.outfit),ur(),bo.hidden=!0,Je("#world").dataset.quality==="4K"&&ie.quality!=="4K"&&cs("4K unavailable \xB7 using Auto"),document.dispatchEvent(new Event("strada-ready")),hM&&location.search==="?timing"&&(Ei=document.createElement("small"),Ei.style.cssText="position:fixed;left:6px;bottom:3px;background:#111;color:white;z-index:4;padding:3px;pointer-events:none",Ei.textContent="Garage "+Math.round(performance.now()-Yp)+" ms",document.body.append(Ei)),console.info("[Grid] Garage after enter",Math.round(performance.now()-Yp),"ms"),requestAnimationFrame(ic)})().catch(e=>{sf=!0,document.dispatchEvent(new Event("strada-ready")),sa.textContent=e.message||"Could not start the game.",Je("#retry").hidden=!1,bo.hidden=!1,console.error(e)});
