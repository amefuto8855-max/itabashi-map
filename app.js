/* three.js r188, MIT License, Copyright 2010-2026 three.js authors (https://threejs.org) */
(()=>{var Gf=0,xh=1,Vf=2;var bo=1,Hf=2,_r=3,wi=0,xn=1,Xe=2,Kn=0,yr=1,vh=2,_h=3,yh=4,wo=5;var Ns=100,Wf=101,qf=102,Xf=103,Yf=104,Ao=200,To=201,Zf=202,Jf=203,Mr=204,Sr=205,Kf=206,$f=207,jf=208,Qf=209,td=210,ed=211,nd=212,id=213,sd=214,La=0,Na=1,Da=2,ns=3,Ua=4,Fa=5,Ts=6,Oa=7,Mh=0,rd=1,od=2,Ai=0,Sh=1,bh=2,wh=3,Ah=4,Th=5,Eh=6,Ch=7;var Rh=300,Wi=301,us=302,Eo=303,Co=304,Es=1e3,vi=1001,Ba=1002,$e=1003,xl=1004;var Ph=1005;var je=1006,ad=1007;var ci=1008;var kn=1009,Ih=1010,Lh=1011,br=1012,vl=1013,hi=1014,Gn=1015,Vn=1016,_l=1017,yl=1018,Ds=1020,Nh=35902,Dh=35899,Uh=1021,Fh=1022,ui=1023,yi=1026,Ti=1027,Ml=1028,Sl=1029,fs=1030,bl=1031;var wl=1033,Ro=33776,Po=33777,Io=33778,Lo=33779,Al=35840,Tl=35841,El=35842,Cl=35843,Rl=36196,Pl=37492,Il=37496,Ll=37488,Nl=37489,No=37490,Dl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Gl=37814,Vl=37815,Hl=37816,Wl=37817,ql=37818,Xl=37819,Yl=37820,Zl=37821,Jl=36492,Kl=36494,$l=36495,jl=36283,Ql=36284,Do=36285,tc=36286;var Kr=2300,za=2301,Pa=2302,lh=2303,ch=2400,hh=2401,uh=2402;var ld=3200;var Oh=0,cd=1,qi="",Fn="srgb",Cs="srgb-linear",$r="linear",Ne="srgb";var Ia=7680;var hd=519,ud=512,fd=513,dd=514,Bh=515,pd=516,md=517,zh=518,kh=519,gd=35044;var Gh="300 es",Jn=2e3,jr=2001;function Jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Kp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Kp.Float16Array=Float16Array);function $p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){let i=Qr("canvas");return i.style.display="block",i}var sf={},hr=null;function Vh(...i){let t="THREE."+i.shift();hr?hr("log",t,...i):console.log(t,...i)}function vd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=vd(i);let t="THREE."+i.shift();if(hr)hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=vd(i);let t="THREE."+i.shift();if(hr)hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in sf||(sf[t]=!0,re(...i))}function _d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yd={[La]:La,[Da]:Ts,[Ua]:Ua,[ns]:Fa,[Na]:Na,[Ts]:Da,[Oa]:Oa,[Fa]:ns},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uc=Math.PI/180,ka=180/Math.PI;function wr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function jp(i,t){return(i%t+t)%t}function Fc(i,t,e){return(1-e)*i+e*t}function ec(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qp(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tm(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Jh=class Jh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jh.prototype.isVector2=!0;var Vt=Jh,Si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],v=n[s+3],d=r[o+0],u=r[o+1],m=r[o+2],b=r[o+3];if(v!==b||l!==d||c!==u||f!==m){let x=l*d+c*u+f*m+v*b;x<0&&(d=-d,u=-u,m=-m,b=-b,x=-x);let _=1-a;if(x<.9995){let M=Math.acos(x),C=Math.sin(M);_=Math.sin(_*M)/C,a=Math.sin(a*M)/C,l=l*_+d*a,c=c*_+u*a,f=f*_+m*a,v=v*_+b*a}else{l=l*_+d*a,c=c*_+u*a,f=f*_+m*a,v=v*_+b*a;let M=1/Math.sqrt(l*l+c*c+f*f+v*v);l*=M,c*=M,f*=M,v*=M}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],v=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+f*v+l*u-c*d,t[e+1]=l*m+f*d+c*v-a*u,t[e+2]=c*m+f*u+a*d-l*v,t[e+3]=f*m-a*v-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),v=a(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*f*v+c*u*m,this._y=c*u*v-d*f*m,this._z=c*f*m+d*u*v,this._w=c*f*v-d*u*m;break;case"YXZ":this._x=d*f*v+c*u*m,this._y=c*u*v-d*f*m,this._z=c*f*m-d*u*v,this._w=c*f*v+d*u*m;break;case"ZXY":this._x=d*f*v-c*u*m,this._y=c*u*v+d*f*m,this._z=c*f*m+d*u*v,this._w=c*f*v-d*u*m;break;case"ZYX":this._x=d*f*v-c*u*m,this._y=c*u*v+d*f*m,this._z=c*f*m-d*u*v,this._w=c*f*v+d*u*m;break;case"YZX":this._x=d*f*v+c*u*m,this._y=c*u*v+d*f*m,this._z=c*f*m-d*u*v,this._w=c*f*v-d*u*m;break;case"XZY":this._x=d*f*v-c*u*m,this._y=c*u*v-d*f*m,this._z=c*f*m+d*u*v,this._w=c*f*v+d*u*m;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],v=e[10],d=n+a+v;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>v){let u=2*Math.sqrt(1+n-a-v);this._w=(f-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>v){let u=2*Math.sqrt(1+a-n-v);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+v-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kh=class Kh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),v=2*(r*n-o*e);return this.x=e+l*c+o*v-a*f,this.y=n+l*f+a*c-r*v,this.z=s+l*v+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kh.prototype.isVector3=!0;var $=Kh,Oc=new $,rf=new Si,$h=class $h{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],v=n[7],d=n[2],u=n[5],m=n[8],b=s[0],x=s[3],_=s[6],M=s[1],C=s[4],y=s[7],L=s[2],w=s[5],p=s[8];return r[0]=o*b+a*M+l*L,r[3]=o*x+a*C+l*w,r[6]=o*_+a*y+l*p,r[1]=c*b+f*M+v*L,r[4]=c*x+f*C+v*w,r[7]=c*_+f*y+v*p,r[2]=d*b+u*M+m*L,r[5]=d*x+u*C+m*w,r[8]=d*_+u*y+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],v=f*o-a*c,d=a*l-f*r,u=c*r-o*l,m=e*v+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return t[0]=v*b,t[1]=(s*c-f*n)*b,t[2]=(a*n-s*o)*b,t[3]=d*b,t[4]=(f*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=u*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$h.prototype.isMatrix3=!0;var me=$h,Bc=new me,of=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:of,fromXYZ:af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:of,fromXYZ:af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var be=em();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Ga=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=Qr("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nm=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var im=0,kc=new $,mn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=je,o=ci,a=ui,l=kn,c=i.DEFAULT_ANISOTROPY,f=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=wr(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Rh;mn.DEFAULT_ANISOTROPY=1;var jh=class jh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],v=l[8],d=l[1],u=l[5],m=l[9],b=l[2],x=l[6],_=l[10];if(Math.abs(f-d)<.01&&Math.abs(v-b)<.01&&Math.abs(m-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(v+b)<.1&&Math.abs(m+x)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,y=(u+1)/2,L=(_+1)/2,w=(f+d)/4,p=(v+b)/4,S=(m+x)/4;return C>y&&C>L?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=w/n,r=p/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=p/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-m)*(x-m)+(v-b)*(v-b)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(x-m)/M,this.y=(v-b)/M,this.z=(d-f)/M,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jh.prototype.isVector4=!0;var Te=jh,Va=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},to=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var gl=class gl{constructor(t,e,n,s,r,o,a,l,c,f,v,d,u,m,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,v,d,u,m,b,x)}set(t,e,n,s,r,o,a,l,c,f,v,d,u,m,b,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=f,_[10]=v,_[14]=d,_[3]=u,_[7]=m,_[11]=b,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let d=o*f,u=o*v,m=a*f,b=a*v;e[0]=l*f,e[4]=-l*v,e[8]=c,e[1]=u+m*c,e[5]=d-b*c,e[9]=-a*l,e[2]=b-d*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,u=l*v,m=c*f,b=c*v;e[0]=d+b*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*v,e[5]=o*f,e[9]=-a,e[2]=u*a-m,e[6]=b+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,u=l*v,m=c*f,b=c*v;e[0]=d-b*a,e[4]=-o*v,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*f,e[9]=b-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,u=o*v,m=a*f,b=a*v;e[0]=l*f,e[4]=m*c-u,e[8]=d*c+b,e[1]=l*v,e[5]=b*c+d,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,m=a*l,b=a*c;e[0]=l*f,e[4]=b-d*v,e[8]=m*v+u,e[1]=v,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*v+m,e[10]=d-b*v}else if(t.order==="XZY"){let d=o*l,u=o*c,m=a*l,b=a*c;e[0]=l*f,e[4]=-v,e[8]=c*f,e[1]=d*v+b,e[5]=o*f,e[9]=u*v-m,e[2]=m*v-u,e[6]=a*f,e[10]=b*v+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sm,t,rm)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ji.crossVectors(n,Dn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ji.crossVectors(n,Dn)),ji.normalize(),ta.crossVectors(Dn,ji),s[0]=ji.x,s[4]=ta.x,s[8]=Dn.x,s[1]=ji.y,s[5]=ta.y,s[9]=Dn.y,s[2]=ji.z,s[6]=ta.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],v=n[5],d=n[9],u=n[13],m=n[2],b=n[6],x=n[10],_=n[14],M=n[3],C=n[7],y=n[11],L=n[15],w=s[0],p=s[4],S=s[8],N=s[12],A=s[1],O=s[5],D=s[9],F=s[13],I=s[2],k=s[6],V=s[10],z=s[14],P=s[3],U=s[7],G=s[11],q=s[15];return r[0]=o*w+a*A+l*I+c*P,r[4]=o*p+a*O+l*k+c*U,r[8]=o*S+a*D+l*V+c*G,r[12]=o*N+a*F+l*z+c*q,r[1]=f*w+v*A+d*I+u*P,r[5]=f*p+v*O+d*k+u*U,r[9]=f*S+v*D+d*V+u*G,r[13]=f*N+v*F+d*z+u*q,r[2]=m*w+b*A+x*I+_*P,r[6]=m*p+b*O+x*k+_*U,r[10]=m*S+b*D+x*V+_*G,r[14]=m*N+b*F+x*z+_*q,r[3]=M*w+C*A+y*I+L*P,r[7]=M*p+C*O+y*k+L*U,r[11]=M*S+C*D+y*V+L*G,r[15]=M*N+C*F+y*z+L*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],v=t[6],d=t[10],u=t[14],m=t[3],b=t[7],x=t[11],_=t[15],M=l*u-c*d,C=a*u-c*v,y=a*d-l*v,L=o*u-c*f,w=o*d-l*f,p=o*v-a*f;return e*(b*M-x*C+_*y)-n*(m*M-x*L+_*w)+s*(m*C-b*L+_*p)-r*(m*y-b*w+x*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],v=t[9],d=t[10],u=t[11],m=t[12],b=t[13],x=t[14],_=t[15],M=e*a-n*o,C=e*l-s*o,y=e*c-r*o,L=n*l-s*a,w=n*c-r*a,p=s*c-r*l,S=f*b-v*m,N=f*x-d*m,A=f*_-u*m,O=v*x-d*b,D=v*_-u*b,F=d*_-u*x,I=M*F-C*D+y*O+L*A-w*N+p*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return t[0]=(a*F-l*D+c*O)*k,t[1]=(s*D-n*F-r*O)*k,t[2]=(b*p-x*w+_*L)*k,t[3]=(d*w-v*p-u*L)*k,t[4]=(l*A-o*F-c*N)*k,t[5]=(e*F-s*A+r*N)*k,t[6]=(x*y-m*p-_*C)*k,t[7]=(f*p-d*y+u*C)*k,t[8]=(o*D-a*A+c*S)*k,t[9]=(n*A-e*D-r*S)*k,t[10]=(m*w-b*y+_*M)*k,t[11]=(v*y-f*w-u*M)*k,t[12]=(a*N-o*O-l*S)*k,t[13]=(e*O-n*N+s*S)*k,t[14]=(b*C-m*L-x*M)*k,t[15]=(f*L-v*C+d*M)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,v=a+a,d=r*c,u=r*f,m=r*v,b=o*f,x=o*v,_=a*v,M=l*c,C=l*f,y=l*v,L=n.x,w=n.y,p=n.z;return s[0]=(1-(b+_))*L,s[1]=(u+y)*L,s[2]=(m-C)*L,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(d+_))*w,s[6]=(x+M)*w,s[7]=0,s[8]=(m+C)*p,s[9]=(x-M)*p,s[10]=(1-(d+b))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ei.copy(this);let c=1/o,f=1/a,v=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=f,ei.elements[5]*=f,ei.elements[6]*=f,ei.elements[8]*=v,ei.elements[9]*=v,ei.elements[10]*=v,e.setFromRotationMatrix(ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Jn,l=!1){let c=this.elements,f=2*r/(e-t),v=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),m,b;if(l)m=r/(o-r),b=o*r/(o-r);else if(a===Jn)m=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===jr)m=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=v,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Jn,l=!1){let c=this.elements,f=2/(e-t),v=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),m,b;if(l)m=1/(o-r),b=o/(o-r);else if(a===Jn)m=-2/(o-r),b=-(o+r)/(o-r);else if(a===jr)m=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=v,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};gl.prototype.isMatrix4=!0;var ze=gl,Js=new $,ei=new ze,sm=new $(0,0,0),rm=new $(1,1,1),ji=new $,ta=new $,Dn=new $,lf=new ze,cf=new Si,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],v=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-v,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cf.setFromEuler(this),this.setFromQuaternion(cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},om=0,hf=new $,Ks=new Si,Ui=new ze,ea=new $,kr=new $,am=new $,lm=new Si,uf=new $(1,0,0),ff=new $(0,1,0),df=new $(0,0,1),pf={type:"added"},cm={type:"removed"},$s={type:"childadded",child:null},Gc={type:"childremoved",child:null},Vc=!0,Hc=!0,On=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new is,n=new Si,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new me}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=Vc,this.matrixWorldAutoUpdate=Hc,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(uf,t)}rotateY(t){return this.rotateOnAxis(ff,t)}rotateZ(t){return this.rotateOnAxis(df,t)}translateOnAxis(t,e){return hf.copy(t).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uf,t)}translateY(t){return this.translateOnAxis(ff,t)}translateZ(t){return this.translateOnAxis(df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(kr,ea,this.up):Ui.lookAt(ea,kr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ui),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pf),$s.child=t,this.dispatchEvent($s),$s.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),Gc.child=t,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pf),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let v=l[c];r(t.shapes,v)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),v=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),v.length>0&&(n.shapes=v),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc=t}};On.DEFAULT_UP=new $(0,1,0);var pn=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let x=e.getJointPose(b,n),_=this._getHandJoint(c,b);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let f=c.joints["index-finger-tip"],v=c.joints["thumb-tip"],d=f.position.distanceTo(v.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function Wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=jp(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wc(o,r,t+1/3),this.g=Wc(o,r,t),this.b=Wc(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=Md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return be.workingToColorSpace(wn.copy(this),t),Math.round(we(wn.r*255,0,255))*65536+Math.round(we(wn.g*255,0,255))*256+Math.round(we(wn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let v=o-a;switch(c=f<=.5?v/(o+a):v/(2-o-a),o){case n:l=(s-r)/v+(s<r?6:0);break;case s:l=(r-n)/v+2;break;case r:l=(n-s)/v+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Fn){be.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Ms),ni.s===0&&(ni.h=Ms.h),Ms.s===0&&(Ms.h=ni.h);let n=Fc(ni.h,Ms.h,e),s=Fc(ni.s,Ms.s,e),r=Fc(ni.l,Ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new xe;xe.NAMES=Md;var Gi=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new $,Fi=new $,qc=new $,Oi=new $,js=new $,Qs=new $,mf=new $,Xc=new $,Yc=new $,Zc=new $,Jc=new Te,Kc=new Te,$c=new Te,no=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Fi.subVectors(n,e),qc.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Fi),l=ii.dot(qc),c=Fi.dot(Fi),f=Fi.dot(qc),v=o*c-a*a;if(v===0)return r.set(0,0,0),null;let d=1/v,u=(c*l-a*f)*d,m=(o*f-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Jc.setScalar(0),Kc.setScalar(0),$c.setScalar(0),Jc.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jc,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector($c,r.z),o}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Fi.subVectors(t,e),ii.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ii.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),Xc.subVectors(t,n);let l=js.dot(Xc),c=Qs.dot(Xc);if(l<=0&&c<=0)return e.copy(n);Yc.subVectors(t,s);let f=js.dot(Yc),v=Qs.dot(Yc);if(f>=0&&v<=f)return e.copy(s);let d=l*v-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(js,o);Zc.subVectors(t,r);let u=js.dot(Zc),m=Qs.dot(Zc);if(m>=0&&u<=m)return e.copy(r);let b=u*c-l*m;if(b<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Qs,a);let x=f*m-u*v;if(x<=0&&v-f>=0&&u-m>=0)return mf.subVectors(r,s),a=(v-f)/(v-f+(u-m)),e.copy(s).addScaledVector(mf,a);let _=1/(x+b+d);return o=b*_,a=d*_,e.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gr),ia.subVectors(this.max,Gr),tr.subVectors(t.a,Gr),er.subVectors(t.b,Gr),nr.subVectors(t.c,Gr),!jc(um,tr,er,nr,ia)))return!1;Qi.subVectors(er,tr),ts.subVectors(nr,er),Ss.subVectors(tr,nr);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Ss.z,Ss.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Ss.z,0,-Ss.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Ss.y,Ss.x,0];return jc(e,tr,er,nr,ia)?(sa.crossVectors(Qi,ts),e=[sa.x,sa.y,sa.z],jc(e,tr,er,nr,ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new $,new $,new $,new $,new $,new $,new $,new $],si=new $,na=new bi,tr=new $,er=new $,nr=new $,Qi=new $,ts=new $,Ss=new $,Gr=new $,ia=new $,sa=new $,bs=new $,um=[1,0,0,0,1,0,0,0,1];function jc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),f=n.dot(bs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var ln=new $,ra=new Vt,fm=0,Ue=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gd,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tm(t,this.array)}};var io=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var so=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},dm=new bi,Vr=new $,Qc=new $,oi=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Qc)),this.expandByPoint(Vr.copy(t.center).sub(Qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pm=0,Zn=new ze,th=new On,ir=new $,Un=new bi,Hr=new bi,gi=new $,oa=new $,aa=new $,ke=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jp(t)?so:io)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,Un.min),aa.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(oa.addVectors(Un.min,Hr.min),aa.addVectors(Un.max,Hr.max),Un.expandByPoint(oa),Un.expandByPoint(aa)):(Un.expandByPoint(Hr.min),Un.expandByPoint(Hr.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)gi.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),gi.add(ir)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new $,l[N]=new $;let f=new $,v=new $,d=new $,u=new Vt,m=new Vt,b=new Vt,x=new $,_=new $;function M(N,A,O){c[N]=c[A]=c[O]=1,f.fromBufferAttribute(n,N),v.fromBufferAttribute(n,A),d.fromBufferAttribute(n,O),u.fromBufferAttribute(r,N),m.fromBufferAttribute(r,A),b.fromBufferAttribute(r,O),v.sub(f),d.sub(f),m.sub(u),b.sub(u);let D=1/(m.x*b.y-b.x*m.y);isFinite(D)&&(x.copy(v).multiplyScalar(b.y).addScaledVector(d,-m.y).multiplyScalar(D),_.copy(d).multiplyScalar(m.x).addScaledVector(v,-b.x).multiplyScalar(D),a[N].add(x),a[A].add(x),a[O].add(x),l[N].add(_),l[A].add(_),l[O].add(_))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let N=0,A=C.length;N<A;++N){let O=C[N],D=O.start,F=O.count;for(let I=D,k=Math.min(t.count,D+F);I<k;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new $,L=new $,w=new $,p=new $;function S(N){w.fromBufferAttribute(s,N),p.copy(w);let A=a[N];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),L.crossVectors(p,A);let D=L.dot(l[N])<0?-1:1;o.setXYZW(N,y.x,y.y,y.z,D)}for(let N=0,A=n.count;N<A;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,f=new $,v=new $;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),b=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,x),f.subVectors(o,r),v.subVectors(s,r),f.cross(v),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,x),a.add(f),l.add(f),c.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),v.subVectors(s,r),f.cross(v),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,v=a.normalized,d=new c.constructor(l.length*f),u=0,m=0;for(let b=0,x=l.length;b<x;b++){a.isInterleavedBufferAttribute?u=l[b]*a.data.stride+a.offset:u=l[b]*f;for(let _=0;_<f;_++)d[m++]=c[u++]}return new Ue(d,f,v)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,v=c.length;f<v;f++){let d=c[f],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let v=0,d=c.length;v<d;v++){let u=c[v];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],v=r[c];for(let d=0,u=v.length;d<u;d++)f.push(v[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let v=o[c];this.addGroup(v.start,v.count,v.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eh=new $,mm=new $,gm=new me,ri=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eh.subVectors(n,e).cross(mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gm.getNormalMatrix(t),s=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xm=0,ss=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=yr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mr,this.blendDst=Sr,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zi=new $,nh=new $,la=new $,ca=new $,ro=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nh.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(la),a=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),f=Math.abs(1-o*o),v,d,u,m;if(f>0)if(v=o*l-a,d=o*a-l,m=r*f,v>=0)if(d>=-m)if(d<=m){let b=1/f;v*=b,d*=b,u=v*(v+o*d+2*a)+d*(o*v+d+2*l)+c}else d=r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;else d=-r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;else d<=-m?(v=Math.max(0,-(-o*r+a)),d=v>0?-r:Math.min(Math.max(-r,-l),r),u=-v*v+d*(d+2*l)+c):d<=m?(v=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(v=Math.max(0,-(o*r+a)),d=v>0?r:Math.min(Math.max(-r,-l),r),u=-v*v+d*(d+2*l)+c);else d=o>0?-r:r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(nh).addScaledVector(la,d),u}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,v=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),v>=0?(a=(t.min.z-d.z)*v,l=(t.max.z-d.z)*v):(a=(t.max.z-d.z)*v,l=(t.min.z-d.z)*v),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,v=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=e.x-o.x,b=e.y-o.y,x=e.z-o.z,_=n.x-o.x,M=n.y-o.y,C=n.z-o.z,y=Math.abs(l),L=Math.abs(c),w=Math.abs(f),p,S,N,A,O,D,F,I,k,V,z,P;if(y>=L&&y>=w?(N=l,D=v,k=m,P=_,l>=0?(p=c,S=f,A=d,O=u,F=b,I=x,V=M,z=C):(p=f,S=c,A=u,O=d,F=x,I=b,V=C,z=M)):L>=w?(N=c,D=d,k=b,P=M,c>=0?(p=f,S=l,A=u,O=v,F=x,I=m,V=C,z=_):(p=l,S=f,A=v,O=u,F=m,I=x,V=_,z=C)):(N=f,D=u,k=x,P=C,f>=0?(p=l,S=c,A=v,O=d,F=m,I=b,V=_,z=M):(p=c,S=l,A=d,O=v,F=b,I=m,V=M,z=_)),N===0)return null;let U=p/N,G=S/N,q=1/N,at=A-U*D,h=O-G*D,et=F-U*k,ft=I-G*k,ht=V-U*P,mt=z-G*P,ut=ht*ft-mt*et,Tt=at*mt-h*ht,Qt=et*h-ft*at;if(s){if(ut<0||Tt<0||Qt<0)return null}else if((ut<0||Tt<0||Qt<0)&&(ut>0||Tt>0||Qt>0))return null;let St=ut+Tt+Qt;if(St===0)return null;let jt=q*(ut*D+Tt*k+Qt*P);return(St>0?jt<0:jt>0)?null:this.at(jt/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gf=new ze,ws=new ro,ha=new oi,xf=new $,ua=new $,fa=new $,da=new $,vf=new $,_f=new $,yf=new $,pa=new Vt,ma=new Vt,ga=new Vt,ih=new Te,xa=new Te,Mf=new $,va=new $,he=class extends On{constructor(t=new ke,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){xa.setScalar(0);for(let c=0,f=o.length;c<f;c++){let v=l[c];v!==0&&(ih.fromBufferAttribute(o[c],e),a?xa.addScaledVector(ih,v):xa.addScaledVector(ih.sub(n),v))}n.add(xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(ha.containsPoint(ws.origin)===!1&&(ws.intersectSphere(ha,xf)===null||ws.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(gf.copy(r).invert(),ws.copy(t.ray).applyMatrix4(gf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,v=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,b=d.length;m<b;m++){let x=d[m],_=o[x.materialIndex],M=Math.max(x.start,u.start),C=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let y=M,L=C;y<L;y+=3){let w=a.getX(y),p=a.getX(y+1),S=a.getX(y+2);s=_a(this,_,t,n,c,f,v,w,p,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),b=Math.min(a.count,u.start+u.count);for(let x=m,_=b;x<_;x+=3){let M=a.getX(x),C=a.getX(x+1),y=a.getX(x+2);s=_a(this,o,t,n,c,f,v,M,C,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,b=d.length;m<b;m++){let x=d[m],_=o[x.materialIndex],M=Math.max(x.start,u.start),C=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let y=M,L=C;y<L;y+=3){let w=y,p=y+1,S=y+2;s=_a(this,_,t,n,c,f,v,w,p,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),b=Math.min(l.count,u.start+u.count);for(let x=m,_=b;x<_;x+=3){let M=x,C=x+1,y=x+2;s=_a(this,o,t,n,c,f,v,M,C,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function vm(i,t,e,n,s,r,o,a){let l;if(t.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===wi,a),l===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:i}}function _a(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ua),i.getVertexAttribute("position",l,fa),i.getVertexAttribute("position",c,da);let f=vm(i,t,e,n,ua,fa,da,Mf);if(f){let v=new $;no.getBarycoord(Mf,ua,fa,da,v),s&&(i.getVertexAttribute("uv",a,pa),i.getVertexAttribute("uv",l,ma),i.getVertexAttribute("uv",c,ga),f.uv=new Vt().addScaledVector(pa,v.x).addScaledVector(ma,v.y).addScaledVector(ga,v.z)),r&&(i.getVertexAttribute("uv1",a,pa),i.getVertexAttribute("uv1",l,ma),i.getVertexAttribute("uv1",c,ga),f.uv1=new Vt().addScaledVector(pa,v.x).addScaledVector(ma,v.y).addScaledVector(ga,v.z)),o&&(i.getVertexAttribute("normal",a,vf),i.getVertexAttribute("normal",l,_f),i.getVertexAttribute("normal",c,yf),f.normal=new $().addScaledVector(vf,v.x).addScaledVector(_f,v.y).addScaledVector(yf,v.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new $,materialIndex:0};no.getNormal(ua,fa,da,d.normal),f.face=d,f.barycoord=v}return f}var oo=class extends mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=$e,f=$e,v,d){super(null,o,a,l,c,f,s,r,v,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new ze,Sf=new ze,ya=[],bf=new bi,_m=new ze,Wr=new he,qr=new oi,os=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_m)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),bf.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),qr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Sf.multiplyMatrices(n,sr),Wr.matrixWorld=Sf,Wr.raycast(t,ya);for(let o=0,a=ya.length;o<a;o++){let l=ya[o];l.instanceId=r,l.object=this,e.push(l)}ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(s*this.count),s,this.count,Ml,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new oi,ym=new Vt(.5,.5),Ma=new $,Rs=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],v=r[5],d=r[6],u=r[7],m=r[8],b=r[9],x=r[10],_=r[11],M=r[12],C=r[13],y=r[14],L=r[15];if(s[0].setComponents(c-o,u-f,_-m,L-M).normalize(),s[1].setComponents(c+o,u+f,_+m,L+M).normalize(),s[2].setComponents(c+a,u+v,_+b,L+C).normalize(),s[3].setComponents(c-a,u-v,_-b,L-C).normalize(),n)s[4].setComponents(l,d,x,y).normalize(),s[5].setComponents(c-l,u-d,_-x,L-y).normalize();else if(s[4].setComponents(c-l,u-d,_-x,L-y).normalize(),e===Jn)s[5].setComponents(c+l,u+d,_+x,L+y).normalize();else if(e===jr)s[5].setComponents(l,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=ym.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wf=new ze,Wa=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(wf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qa=class extends ss{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xa=new $,Ya=new $,Af=new ze,Xr=new ro,Sa=new oi,sh=new $,Tf=new $,Za=class extends On{constructor(t=new ke,e=new qa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xa.fromBufferAttribute(e,s-1),Ya.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xa.distanceTo(Ya);t.setAttribute("lineDistance",new Le(n,1))}else re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Af.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(Af);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let b=u,x=m-1;b<x;b+=c){let _=f.getX(b),M=f.getX(b+1),C=ba(this,t,Xr,l,_,M,b);C&&e.push(C)}if(this.isLineLoop){let b=f.getX(m-1),x=f.getX(u),_=ba(this,t,Xr,l,b,x,m-1);_&&e.push(_)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let b=u,x=m-1;b<x;b+=c){let _=ba(this,t,Xr,l,b,b+1,b);_&&e.push(_)}if(this.isLineLoop){let b=ba(this,t,Xr,l,m-1,u,m-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ba(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Xa.fromBufferAttribute(a,s),Ya.fromBufferAttribute(a,r),e.distanceSqToSegment(Xa,Ya,sh,Tf)>n)return;sh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sh);if(!(c<t.near||c>t.far))return{distance:c,point:Tf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ef=new $,Cf=new $,ao=class extends Za{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ef.fromBufferAttribute(e,s),Cf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ef.distanceTo(Cf);t.setAttribute("lineDistance",new Le(n,1))}else re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lo=class extends mn{constructor(t=[],e=Wi,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},co=class extends mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends mn{constructor(t,e,n=hi,s,r,o,a=$e,l=$e,c,f=yi,v=1){if(f!==yi&&f!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:v};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ho=class extends Vi{constructor(t,e=hi,n=Wi,s,r,o=$e,a=$e,l,c=yi){let f={width:t,height:t,depth:1},v=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},uo=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ee=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],v=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(v,2));function m(b,x,_,M,C,y,L,w,p,S,N){let A=y/p,O=L/S,D=y/2,F=L/2,I=w/2,k=p+1,V=S+1,z=0,P=0,U=new $;for(let G=0;G<V;G++){let q=G*O-F;for(let at=0;at<k;at++){let h=at*A-D;U[b]=h*M,U[x]=q*C,U[_]=I,c.push(U.x,U.y,U.z),U[b]=0,U[x]=0,U[_]=w>0?1:-1,f.push(U.x,U.y,U.z),v.push(at/p),v.push(1-G/S),z+=1}}for(let G=0;G<S;G++)for(let q=0;q<p;q++){let at=d+q+k*G,h=d+q+k*(G+1),et=d+(q+1)+k*(G+1),ft=d+(q+1)+k*G;l.push(at,h,ft),l.push(h,et,ft),P+=6}a.addGroup(u,P,N),u+=P,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var dr=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,f=new Vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let v=0,d=3;v<=e;v++,d+=3){let u=n+v/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let v=1;v<=e;v++)r.push(v,v+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},In=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],v=[],d=[],u=[],m=0,b=[],x=n/2,_=0;M(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new Le(v,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function M(){let y=new $,L=new $,w=0,p=(e-t)/n;for(let S=0;S<=r;S++){let N=[],A=S/r,O=A*(e-t)+t;for(let D=0;D<=s;D++){let F=D/s,I=F*l+a,k=Math.sin(I),V=Math.cos(I);L.x=O*k,L.y=-A*n+x,L.z=O*V,v.push(L.x,L.y,L.z),y.set(k,p,V).normalize(),d.push(y.x,y.y,y.z),u.push(F,1-A),N.push(m++)}b.push(N)}for(let S=0;S<s;S++)for(let N=0;N<r;N++){let A=b[N][S],O=b[N+1][S],D=b[N+1][S+1],F=b[N][S+1];(t>0||N!==0)&&(f.push(A,O,F),w+=3),(e>0||N!==r-1)&&(f.push(O,D,F),w+=3)}c.addGroup(_,w,0),_+=w}function C(y){let L=m,w=new Vt,p=new $,S=0,N=y===!0?t:e,A=y===!0?1:-1;for(let D=1;D<=s;D++)v.push(0,x*A,0),d.push(0,A,0),u.push(.5,.5),m++;let O=m;for(let D=0;D<=s;D++){let I=D/s*l+a,k=Math.cos(I),V=Math.sin(I);p.x=N*V,p.y=x*A,p.z=N*k,v.push(p.x,p.y,p.z),d.push(0,A,0),w.x=k*.5+.5,w.y=V*.5*A+.5,u.push(w.x,w.y),m++}for(let D=0;D<s;D++){let F=L+D,I=O+D;y===!0?f.push(I,I+1,F):f.push(I+1,I,F),S+=3}c.addGroup(_,S,y===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ja=class i extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let C=new $,y=new $,L=new $;for(let w=0;w<e.length;w+=3)u(e[w+0],C),u(e[w+1],y),u(e[w+2],L),l(C,y,L,M)}function l(M,C,y,L){let w=L+1,p=[];for(let S=0;S<=w;S++){p[S]=[];let N=M.clone().lerp(y,S/w),A=C.clone().lerp(y,S/w),O=w-S;for(let D=0;D<=O;D++)D===0&&S===w?p[S][D]=N:p[S][D]=N.clone().lerp(A,D/O)}for(let S=0;S<w;S++)for(let N=0;N<2*(w-S)-1;N++){let A=Math.floor(N/2);N%2===0?(d(p[S][A+1]),d(p[S+1][A]),d(p[S][A])):(d(p[S][A+1]),d(p[S+1][A+1]),d(p[S+1][A]))}}function c(M){let C=new $;for(let y=0;y<r.length;y+=3)C.x=r[y+0],C.y=r[y+1],C.z=r[y+2],C.normalize().multiplyScalar(M),r[y+0]=C.x,r[y+1]=C.y,r[y+2]=C.z}function f(){let M=new $;for(let C=0;C<r.length;C+=3){M.x=r[C+0],M.y=r[C+1],M.z=r[C+2];let y=x(M)/2/Math.PI+.5,L=_(M)/Math.PI+.5;o.push(y,1-L)}m(),v()}function v(){for(let M=0;M<o.length;M+=6){let C=o[M+0],y=o[M+2],L=o[M+4],w=Math.max(C,y,L),p=Math.min(C,y,L);w>.9&&p<.1&&(C<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,C){let y=M*3;C.x=t[y+0],C.y=t[y+1],C.z=t[y+2]}function m(){let M=new $,C=new $,y=new $,L=new $,w=new Vt,p=new Vt,S=new Vt;for(let N=0,A=0;N<r.length;N+=9,A+=6){M.set(r[N+0],r[N+1],r[N+2]),C.set(r[N+3],r[N+4],r[N+5]),y.set(r[N+6],r[N+7],r[N+8]),w.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),L.copy(M).add(C).add(y).divideScalar(3);let O=x(L);b(w,A+0,M,O),b(p,A+2,C,O),b(S,A+4,y,O)}}function b(M,C,y,L){L<0&&M.x===1&&(o[C]=M.x-1),y.x===0&&y.z===0&&(o[C]=L/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Vt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],o=[],a=new $,l=new ze;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),v=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),v<=c&&(c=v,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(we(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(we(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),v=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*f-u*v+this.aX,c=d*v+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ka=class extends pr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,v){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+v)+(l-a)/v;d*=f,u*=f,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Rf=new $,Pf=new $,rh=new Wh,oh=new Wh,ah=new Wh,$a=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Pf.subVectors(s[0],s[1]).add(s[0]),c=Pf);let v=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Rf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Rf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(v),u),b=Math.pow(v.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u);b<1e-4&&(b=1),m<1e-4&&(m=b),x<1e-4&&(x=b),rh.initNonuniformCatmullRom(c.x,v.x,d.x,f.x,m,b,x),oh.initNonuniformCatmullRom(c.y,v.y,d.y,f.y,m,b,x),ah.initNonuniformCatmullRom(c.z,v.z,d.z,f.z,m,b,x)}else this.curveType==="catmullrom"&&(rh.initCatmullRom(c.x,v.x,d.x,f.x,this.tension),oh.initCatmullRom(c.y,v.y,d.y,f.y,this.tension),ah.initCatmullRom(c.z,v.z,d.z,f.z,this.tension));return n.set(rh.calc(l),oh.calc(l),ah.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function If(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Mm(i,t){let e=1-i;return e*e*t}function Sm(i,t){return 2*(1-i)*i*t}function bm(i,t){return i*i*t}function Zr(i,t,e,n){return Mm(i,t)+Sm(i,e)+bm(i,n)}function wm(i,t){let e=1-i;return e*e*e*t}function Am(i,t){let e=1-i;return 3*e*e*i*t}function Tm(i,t){return 3*(1-i)*i*i*t}function Em(i,t){return i*i*i*t}function Jr(i,t,e,n,s){return wm(i,t)+Am(i,e)+Tm(i,n)+Em(i,s)}var fo=class extends Bn{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends Bn{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},po=class extends Bn{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends Bn{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Bn{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends Bn{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],v=s[o>s.length-3?s.length-1:o+2];return n.set(If(a,l.x,c.x,f.x,v.x),If(a,l.y,c.y,f.y,v.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}},Lf=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:$a,CubicBezierCurve:fo,CubicBezierCurve3:ja,EllipseCurve:pr,LineCurve:po,LineCurve3:Qa,QuadraticBezierCurve:mo,QuadraticBezierCurve3:tl,SplineCurve:go}),el=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xo=class extends el{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new po(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new mo(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new fo(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s),new Vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new go(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new pr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let v=c.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ps=class extends xo{constructor(t){super(t),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xo().fromJSON(s))}return this}};function Cm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Nm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let f=a,v=l;for(let d=e;d<s;d+=e){let u=i[d],m=i[d+1];u<a&&(a=u),m<l&&(l=m),u>f&&(f=u),m>v&&(v=m)}c=Math.max(f-a,v-l),c=c!==0?32767/c:0}return vo(r,o,e,a,l,c,0),o}function Sd(i,t,e,n,s){let r;if(s===Wm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Nf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Nf(o/n|0,i[o],i[o+1],r);return r&&mr(r,r.next)&&(yo(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Bm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Pm(i,n,s,r):Rm(i)){t.push(l.i,i.i,c.i),yo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Im(Is(i),t),vo(i,t,e,n,s,r,2)):o===2&&Lm(i,t,e,n,s,r):vo(Is(i),t,e,n,s,r,1);break}}}function Rm(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),v=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=d&&m.y>=v&&m.y<=u&&Yr(s,a,r,l,o,c,m.x,m.y)&&Ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,v=r.y,d=o.y,u=Math.min(a,l,c),m=Math.min(f,v,d),b=Math.max(a,l,c),x=Math.max(f,v,d),_=fh(u,m,t,e,n),M=fh(b,x,t,e,n),C=i.prevZ,y=i.nextZ;for(;C&&C.z>=_&&y&&y.z<=M;){if(C.x>=u&&C.x<=b&&C.y>=m&&C.y<=x&&C!==s&&C!==o&&Yr(a,f,l,v,c,d,C.x,C.y)&&Ke(C.prev,C,C.next)>=0||(C=C.prevZ,y.x>=u&&y.x<=b&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Yr(a,f,l,v,c,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;C&&C.z>=_;){if(C.x>=u&&C.x<=b&&C.y>=m&&C.y<=x&&C!==s&&C!==o&&Yr(a,f,l,v,c,d,C.x,C.y)&&Ke(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;y&&y.z<=M;){if(y.x>=u&&y.x<=b&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Yr(a,f,l,v,c,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Im(i,t){let e=i;do{let n=e.prev,s=e.next.next;!mr(n,s)&&wd(n,e,e.next,s)&&_o(n,s)&&_o(s,n)&&(t.push(n.i,e.i,s.i),yo(e),yo(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function Lm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gm(o,a)){let l=Ad(o,a);o=Is(o,o.next),l=Is(l,l.next),vo(o,t,e,n,s,r,0),vo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Nm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Sd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(km(c))}s.sort(Dm);for(let r=0;r<s.length;r++)e=Um(s[r],e);return e}function Dm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Um(i,t){let e=Fm(i,t);if(!e)return t;let n=Ad(e,i);return Is(n,n.next),Is(e,e.next)}function Fm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(mr(i,e))return e;do{if(mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let v=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(v<=n&&v>r&&(r=v,o=e.x<e.next.x?e:e.next,v===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let v=Math.abs(s-e.y)/(n-e.x);_o(e,i)&&(v<f||v===f&&(e.x>o.x||e.x===o.x&&Om(o,e)))&&(o=e,f=v)}e=e.next}while(e!==a);return o}function Om(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function Bm(i,t,e,n){let s=i;do s.z===0&&(s.z=fh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zm(s)}function zm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function fh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function km(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Yr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&bd(i,t,e,n,s,r,o,a)}function Gm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vm(i,t)&&(_o(i,t)&&_o(t,i)&&Hm(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||mr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mr(i,t){return i.x===t.x&&i.y===t.y}function wd(i,t,e,n){let s=Aa(Ke(i,t,e)),r=Aa(Ke(i,t,n)),o=Aa(Ke(e,n,i)),a=Aa(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&wa(i,e,t)||r===0&&wa(i,n,t)||o===0&&wa(e,i,n)||a===0&&wa(e,t,n))}function wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Aa(i){return i>0?1:i<0?-1:0}function Vm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _o(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function Hm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ad(i,t){let e=dh(i.i,i.x,i.y),n=dh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nf(i,t,e,n){let s=dh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ph=class{static triangulate(t,e,n=2){return Cm(t,e,n)}},cr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Df(t),Uf(n,t);let o=t.length;e.forEach(Df);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Uf(n,e[l]);let a=ph.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Df(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ls=class i extends Ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var li=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,v=t/a,d=e/l,u=[],m=[],b=[],x=[];for(let _=0;_<f;_++){let M=_*d-o;for(let C=0;C<c;C++){let y=C*v-r;m.push(y,-M,0),b.push(0,0,1),x.push(C/a),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<a;M++){let C=M+c*_,y=M+c*(_+1),L=M+1+c*(_+1),w=M+1+c*_;u.push(C,y,w),u.push(y,L,w)}this.setIndex(u),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(b,3)),this.setAttribute("uv",new Le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gr=class i extends ke{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],v=t,d=(e-t)/s,u=new $,m=new Vt;for(let b=0;b<=s;b++){for(let x=0;x<=n;x++){let _=r+x/n*o;u.x=v*Math.cos(_),u.y=v*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,f.push(m.x,m.y)}v+=d}for(let b=0;b<s;b++){let x=b*(n+1);for(let _=0;_<n;_++){let M=_+x,C=M,y=M+n+1,L=M+n+2,w=M+1;a.push(C,y,w),a.push(y,L,w)}}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xr=class i extends ke{constructor(t=new Ps([new Vt(0,.5),new Vt(-.5,-.5),new Vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(o,2));function c(f){let v=s.length/3,d=f.extractPoints(e),u=d.shape,m=d.holes;cr.isClockWise(u)===!1&&(u=u.reverse());for(let x=0,_=m.length;x<_;x++){let M=m[x];cr.isClockWise(M)===!0&&(m[x]=M.reverse())}let b=cr.triangulateShape(u,m);for(let x=0,_=m.length;x<_;x++){let M=m[x];u=u.concat(M)}for(let x=0,_=u.length;x<_;x++){let M=u[x];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let x=0,_=b.length;x<_;x++){let M=b[x],C=M[0]+v,y=M[1]+v,L=M[2]+v;n.push(C,y,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function qm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var as=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],v=new $,d=new $,u=[],m=[],b=[],x=[];for(let _=0;_<=n;_++){let M=[],C=_/n,y=o+C*a,L=t*Math.cos(y),w=Math.sqrt(t*t-L*L),p=0;_===0&&o===0?p=.5/e:_===n&&l===Math.PI&&(p=-.5/e);for(let S=0;S<=e;S++){let N=S/e,A=s+N*r;v.x=-w*Math.cos(A),v.y=L,v.z=w*Math.sin(A),m.push(v.x,v.y,v.z),d.copy(v).normalize(),b.push(d.x,d.y,d.z),x.push(N+p,1-C),M.push(c++)}f.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let C=f[_][M+1],y=f[_][M],L=f[_+1][M],w=f[_+1][M+1];(_!==0||o>0)&&u.push(C,y,w),(_!==n-1||l<Math.PI)&&u.push(y,L,w)}this.setIndex(u),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(b,3)),this.setAttribute("uv",new Le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ff(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ff(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Us(i[e]);for(let s in n)t[s]=n[s]}return t}function Ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Td={clone:Us,merge:An},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=Xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nl=class extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var il=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hh:r=t,a=2*e-n;break;case uh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hh:o=t,l=2*n-e;break;case uh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,v=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),b=m*m,x=b*m,_=-d*x+2*d*b-d*m,M=(1+d)*x+(-1.5-2*d)*b+(-.5+d)*m+1,C=(-1-u)*x+(1.5+u)*b+.5*m,y=u*x-u*b;for(let L=0;L!==a;++L)r[L]=_*o[f+L]+M*o[c+L]+C*o[l+L]+y*o[v+L];return r}},ol=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),v=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*v+o[l+d]*f;return r}},al=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ll=class extends ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,v=this.outTangents;if(!f||!v){let m=(n-e)/(s-e),b=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*b+o[l+x]*m;return r}let d=a*2,u=t-1;for(let m=0;m!==a;++m){let b=o[c+m],x=o[l+m],_=u*d+m*2,M=v[_],C=v[_+1],y=t*d+m*2,L=f[y],w=f[y+1],p=Km(n,e,M,L,s);r[m]=Ed(p,b,C,w,x)}return r}};function Ed(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Km(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ed(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Jm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ta(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break;case lh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ta(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ta(this.settings)&&(Bf(this.settings.inTangents,t),Bf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$p(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let v=a*n,d=v-n,u=v+n;for(let m=0;m!==n;++m){let b=e[v+m];if(b!==e[d+m]||b!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let v=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[v+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=za;var cs=class extends zn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Kr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="color";var hl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="number";var ul=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)Si.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends zn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Kr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};fl.prototype.ValueTypeName="vector";var dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,v){return c.push(f,v),this},this.removeHandler=function(f){let v=c.indexOf(f);return v!==-1&&c.splice(v,2),this},this.getHandler=function(f){for(let v=0,d=c.length;v<d;v+=2){let u=c[v],m=c[v+1];if(u.global&&(u.lastIndex=0),u.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cd=new dl,pl=class{constructor(t){this.manager=t!==void 0?t:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ea=new $,Ca=new Si,xi=new $,So=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Ca,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ca,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ea,Ca,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ca,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},es=new $,zf=new Vt,kf=new Vt,Pn=class extends So{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,zf,kf),e.subVectors(kf,zf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hi=class extends So{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var or=-90,ar=1,vr=class extends On{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(or,ar,t,e);s.layers=this.layers,this.add(s);let r=new Pn(or,ar,t,e);r.layers=this.layers,this.add(r);let o=new Pn(or,ar,t,e);o.layers=this.layers,this.add(o);let a=new Pn(or,ar,t,e);a.layers=this.layers,this.add(a);let l=new Pn(or,ar,t,e);l.layers=this.layers,this.add(l);let c=new Pn(or,ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,v=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(v,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ml=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xh="\\[\\]\\.:\\/",$m=new RegExp("["+Xh+"]","g"),Yh="[^"+Xh+"]",jm="[^"+Xh.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",Yh),t0=/(WCOD+)?/.source.replace("WCOD",jm),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),n0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),i0=new RegExp("^"+Qm+t0+e0+n0+"$"),s0=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],mh=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($m,"")}static parseTrackName(t){let e=i0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);s0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(n)||Ra.includes(e.objectIndex)||Ra.includes(s)||Ra.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=mh;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d1=new Float32Array(1);var Qh=class Qh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Qh.prototype.isMatrix2=!0;var gh=Qh;function Zh(i,t,e,n){let s=r0(n);switch(e){case Uh:return i*t;case Ml:return i*t/s.components*s.byteLength;case Sl:return i*t/s.components*s.byteLength;case fs:return i*t*2/s.components*s.byteLength;case bl:return i*t*2/s.components*s.byteLength;case Fh:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case wl:return i*t*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case Al:case El:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Pl:case Ll:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:case No:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Kl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Do:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r0(i){switch(i){case kn:case Ih:return{byteLength:1,components:1};case br:case Lh:case Vn:return{byteLength:2,components:1};case _l:case yl:return{byteLength:2,components:4};case hi:case vl:case Gn:return{byteLength:4,components:1};case Nh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function a0(i){let t=new WeakMap;function e(l,c){let f=l.array,v=l.usage,d=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,v),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let v=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,v);else{d.sort(s);let u=0;for(let m=1;m<d.length;m++){let b=d[u],x=d[m];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++u,d[u]=x)}d.length=u+1;for(let m=0,b=d.length;m<b;m++){let x=d[m];i.bufferSubData(f,x.start*v.BYTES_PER_ELEMENT,v,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let v=t.get(l);(!v||v.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Q0=`#ifdef USE_ANISOTROPY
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`uniform sampler2D dfgLUT;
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
}`,og=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform float backgroundBlurriness;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,wx=`#define LAMBERT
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
}`,Ax=`#define MATCAP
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
}`,Tx=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Px=`#define PHONG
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Nx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Ux=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:v0,beginnormal_vertex:_0,bsdfs:y0,iridescence_fragment:M0,bumpmap_pars_fragment:S0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:T0,color_fragment:E0,color_pars_fragment:C0,color_pars_vertex:R0,color_vertex:P0,common:I0,defaultnormal_vertex:L0,displacementmap_pars_vertex:N0,displacementmap_vertex:D0,emissivemap_fragment:U0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:G0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:Q0,envmap_vertex:H0,fog_vertex:W0,fog_pars_vertex:q0,fog_fragment:X0,fog_pars_fragment:Y0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:J0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:$0,lights_pars_begin:j0,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:og,lights_fragment_maps:ag,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:_g,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:bg,morphtarget_vertex:wg,normal_fragment_begin:Ag,normal_fragment_maps:Tg,normal_pars_fragment:Eg,normal_pars_vertex:Cg,normal_vertex:Rg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Dg,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:kg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Wg,shadowmap_vertex:qg,shadowmask_pars_fragment:Xg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:Kg,specularmap_fragment:$g,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:tx,transmission_fragment:ex,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:fx,depth_vert:dx,depth_frag:px,distance_vert:mx,distance_frag:gx,equirect_vert:xx,equirect_frag:vx,linedashed_vert:_x,linedashed_frag:yx,meshbasic_vert:Mx,meshbasic_frag:Sx,meshlambert_vert:bx,meshlambert_frag:wx,meshmatcap_vert:Ax,meshmatcap_frag:Tx,meshnormal_vert:Ex,meshnormal_frag:Cx,meshphong_vert:Rx,meshphong_frag:Px,meshphysical_vert:Ix,meshphysical_frag:Lx,meshtoon_vert:Nx,meshtoon_frag:Dx,points_vert:Ux,points_frag:Fx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:zx,sprite_frag:kx},Oo=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Kn});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=je),new vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new he(new Ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rc(i,t,e){return new Oo(i,{minFilter:ci,generateMipmaps:t,type:Vn,colorSpace:Cs,depthBuffer:e})}function Tr(i,t,e){return new cn({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:xn,blending:Kn,depthTest:!1,depthWrite:!1})}function Rd(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gx=256,Id=256,Vx=512,nu=class{constructor(t){this._cubeMapGenerator=new sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ec(6/r),16),Gx),a=Math.min(2*o,Id),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=rc(o,!1,!1),n.texture.minFilter=je);let v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Hx());let d=this._blurMaterial.uniforms;return d.envMap.value=v.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(v.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Wi||t.mapping===us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ec(s),Id),Vx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Hx(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Ci={basic:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:An([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:An([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new xe(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:An([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:An([zt.points,zt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:An([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:An([zt.common,zt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:An([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:An([zt.sprite,zt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:An([zt.common,zt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:An([zt.lights,zt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Ci.physical={uniforms:An([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var nc={r:0,b:0,g:0},Wx=new ze,$d=new me;$d.set(-1,0,0,0,1,0,0,0,1);function qx(i,t,e,n,s,r){let o=new xe(0),a=s===!0?0:1,l,c,f=null,v=0,d=null,u=new WeakMap,m=null;function b(L){let w=L.isScene===!0?L.background:null;if(w&&w.isTexture){let p=w.mapping;(p===Wi||p===us||p===Eo||p===Co)&&L.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=x(L):w=t.get(w)}return w}function x(L){let w=L.background,p=u.get(L);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(L,p));let S=L.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==S){let N=w.image;if(!(N&&(w.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;m===null&&(m=new nu(i)),p.renderTarget=m.fromTexture(w,S,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function _(L){let w=!1,p=b(L);p===null?C(o,a):p&&p.isColor&&(C(p,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(L,w){let p=b(w);p&&p.isCubeTexture?(c===void 0&&(c=new he(new Ee(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Us(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,N,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($d),c.material.toneMapped=be.getTransfer(p.colorSpace)!==Ne,(f!==p||v!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=p,v=p.version,d=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new he(new li(2,2),new cn({name:"BackgroundMaterial",uniforms:Us(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=be.getTransfer(p.colorSpace)!==Ne,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||v!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=p,v=p.version,d=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function C(L,w){L.getRGB(nc,qh(i)),e.buffers.color.setClear(nc.r,nc.g,nc.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(L,w=1){o.set(L),a=w,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(L){a=L,C(o,a)},render:_,addToRenderList:M,dispose:y}}function Xx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(O,D,F,I,k){let V=!1,z=v(O,I,F,D);r!==z&&(r=z,c(r.object)),V=u(O,I,F,k),V&&m(O,I,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(O,D,F,I),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function f(O){return i.deleteVertexArray(O)}function v(O,D,F,I){let k=I.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let z=O.isInstancedMesh===!0?O.id:0,P=V[z];P===void 0&&(P={},V[z]=P);let U=P[F.id];U===void 0&&(U={},P[F.id]=U);let G=U[k];return G===void 0&&(G=d(l()),U[k]=G),G}function d(O){let D=[],F=[],I=[];for(let k=0;k<e;k++)D[k]=0,F[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:I,object:O,attributes:{},index:null}}function u(O,D,F,I){let k=r.attributes,V=D.attributes,z=0,P=F.getAttributes();for(let U in P)if(P[U].location>=0){let q=k[U],at=V[U];if(at===void 0&&(U==="instanceMatrix"&&O.instanceMatrix&&(at=O.instanceMatrix),U==="instanceColor"&&O.instanceColor&&(at=O.instanceColor)),q===void 0||q.attribute!==at||at&&q.data!==at.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function m(O,D,F,I){let k={},V=D.attributes,z=0,P=F.getAttributes();for(let U in P)if(P[U].location>=0){let q=V[U];q===void 0&&(U==="instanceMatrix"&&O.instanceMatrix&&(q=O.instanceMatrix),U==="instanceColor"&&O.instanceColor&&(q=O.instanceColor));let at={};at.attribute=q,q&&q.data&&(at.data=q.data),k[U]=at,z++}r.attributes=k,r.attributesNum=z,r.index=I}function b(){let O=r.newAttributes;for(let D=0,F=O.length;D<F;D++)O[D]=0}function x(O){_(O,0)}function _(O,D){let F=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;F[O]=1,I[O]===0&&(i.enableVertexAttribArray(O),I[O]=1),k[O]!==D&&(i.vertexAttribDivisor(O,D),k[O]=D)}function M(){let O=r.newAttributes,D=r.enabledAttributes;for(let F=0,I=D.length;F<I;F++)D[F]!==O[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function C(O,D,F,I,k,V,z){z===!0?i.vertexAttribIPointer(O,D,F,k,V):i.vertexAttribPointer(O,D,F,I,k,V)}function y(O,D,F,I){b();let k=I.attributes,V=F.getAttributes(),z=D.defaultAttributeValues;for(let P in V){let U=V[P];if(U.location>=0){let G=k[P];if(G===void 0&&(P==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),P==="instanceColor"&&O.instanceColor&&(G=O.instanceColor)),G!==void 0){let q=G.normalized,at=G.itemSize,h=t.get(G);if(h===void 0)continue;let et=h.buffer,ft=h.type,ht=h.bytesPerElement,mt=ft===i.INT||ft===i.UNSIGNED_INT||G.gpuType===vl;if(G.isInterleavedBufferAttribute){let ut=G.data,Tt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Qt=G.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let St=0;St<U.locationSize;St++)_(U.location+St,ut.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let St=0;St<U.locationSize;St++)x(U.location+St);i.bindBuffer(i.ARRAY_BUFFER,et);for(let St=0;St<U.locationSize;St++)C(U.location+St,at/U.locationSize,ft,q,Tt*ht,(Qt+at/U.locationSize*St)*ht,mt)}else{if(G.isInstancedBufferAttribute){for(let ut=0;ut<U.locationSize;ut++)_(U.location+ut,G.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ut=0;ut<U.locationSize;ut++)x(U.location+ut);i.bindBuffer(i.ARRAY_BUFFER,et);for(let ut=0;ut<U.locationSize;ut++)C(U.location+ut,at/U.locationSize,ft,q,at*ht,at/U.locationSize*ut*ht,mt)}}else if(z!==void 0){let q=z[P];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(U.location,q);break;case 3:i.vertexAttrib3fv(U.location,q);break;case 4:i.vertexAttrib4fv(U.location,q);break;default:i.vertexAttrib1fv(U.location,q)}}}}M()}function L(){N();for(let O in n){let D=n[O];for(let F in D){let I=D[F];for(let k in I){let V=I[k];for(let z in V)f(V[z].object),delete V[z];delete I[k]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let D=n[O.id];for(let F in D){let I=D[F];for(let k in I){let V=I[k];for(let z in V)f(V[z].object),delete V[z];delete I[k]}}delete n[O.id]}function p(O){for(let D in n){let F=n[D];for(let I in F){let k=F[I];if(k[O.id]===void 0)continue;let V=k[O.id];for(let z in V)f(V[z].object),delete V[z];delete k[O.id]}}}function S(O){for(let D in n){let F=n[D],I=O.isInstancedMesh===!0?O.id:0,k=F[I];if(k!==void 0){for(let V in k){let z=k[V];for(let P in z)f(z[P].object),delete z[P];delete k[V]}delete F[I],Object.keys(F).length===0&&delete n[D]}}}function N(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:x,disableUnusedAttributes:M}}function Yx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let u=0;u<f;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==ui&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let S=p===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==kn&&p!==Gn&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(re("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:v,maxTextures:u,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:y,maxSamples:L,samples:w}}function Jx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ri,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,d){let u=v.length!==0||d||n!==0||s;return s=d,n=v.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,d){e=f(v,d,0)},this.setState=function(v,d,u){let m=v.clippingPlanes,b=v.clipIntersection,x=v.clipShadows,_=i.get(v);if(!s||m===null||m.length===0||r&&!x)r?f(null):c();else{let M=r?0:n,C=M*4,y=_.clippingState||null;l.value=y,y=f(m,d,C,u);for(let L=0;L!==C;++L)y[L]=e[L];_.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(v,d,u,m){let b=v!==null?v.length:0,x=null;if(b!==0){if(x=l.value,m!==!0||x===null){let _=u+b*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<_)&&(x=new Float32Array(_));for(let C=0,y=u;C!==b;++C,y+=4)o.copy(v[C]).applyMatrix4(M,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,x}}var Ld=256,Kx=3,$x=20,jd=256,Qd=16,jx=3,Qx=new $,tv=new xe,oc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let v=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(tv));let x=new vr(n,s,f);return x.position.copy(a),x.update(l,t),l.autoClear=v,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=b,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ld,ec(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===us?this._setSize(t.image.length===0?Ld:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rc(t,!1,!1),n=Math.log2(t)-Kx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ev(),this._integrationMaterial=nv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-jx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(jd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ev(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function nv(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function iv(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$x}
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
	`)}function sv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Eo||u===Co)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let b=new Oo(m.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Eo||u===Co,b=u===Wi||u===us;if(m||b){let x=e.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new oc(i)),x=m?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let M=d.image;return m&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new oc(i)),x=m?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",f),x.texture):null}}}return d}function a(d,u){return u===Eo?d.mapping=Wi:u===Co&&(d.mapping=us),d}function l(d){let u=0,m=6;for(let b=0;b<m;b++)d[b]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(d){let u=d.target;u.removeEventListener("dispose",f);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function rv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let b=r.get(m);b&&(t.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function f(m){let b=m.attributes;for(let x in b)t.update(b[x],i.ARRAY_BUFFER)}function v(m){let b=m.index,x=m.attributes.position,_=0;if(x===void 0)return;let M=b!==null?b.count:x.count-1,C=x.count>=65535?so:io,y=new C(Math.ceil(M/3)*6,1),L=y.array;if(b!==null){let p=b.array;_=b.version;for(let S=0,N=0;S<M;S+=3){let A=p[S+0],O=p[S+1],D=p[S+2];L[N++]=A,L[N++]=O,L[N++]=O,L[N++]=D,L[N++]=D,L[N++]=A}}else{_=x.version;for(let p=0,S=0;p<M;p+=3){let N=p+0,A=p+1,O=p+2;L[S++]=N,L[S++]=A,L[S++]=A,L[S++]=O,L[S++]=O,L[S++]=N}}y.version=_;let w=r.get(m);w&&t.remove(w),r.set(m,y)}function d(m){let b=r.get(m);if(b){let x=m.index;x!==null&&b.version<x.version&&v(m)}else v(m);return r.get(m)}function u(){for(let m in s){let b=s[m].deref();b!==void 0&&l(b)}}return{get:c,update:f,getWireframeAttribute:d,dispose:u}}function av(i,t,e){let n;function s(v){n=v}let r,o;function a(v){r=v.type,o=v.bytesPerElement}function l(v,d){i.drawElements(n,d,r,v*o),e.update(d,n,1)}function c(v,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,v*o,u),e.update(d,n,u))}function f(v,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,v,0,u);let b=0;for(let x=0;x<u;x++)b+=d[x];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function lv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cv(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,v=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==v){let N=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],C=0;u===!0&&(C=1),m===!0&&(C=2),b===!0&&(C=3);let y=a.attributes.position.count*C,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*L*4*v),p=new to(w,y,L,v);p.type=Gn,p.needsUpdate=!0;let S=C*4;for(let A=0;A<v;A++){let O=x[A],D=_[A],F=M[A],I=y*L*4*A;for(let k=0;k<O.count;k++){let V=k*S;u===!0&&(s.fromBufferAttribute(O,k),w[I+V+0]=s.x,w[I+V+1]=s.y,w[I+V+2]=s.z,w[I+V+3]=0),m===!0&&(s.fromBufferAttribute(D,k),w[I+V+4]=s.x,w[I+V+5]=s.y,w[I+V+6]=s.z,w[I+V+7]=0),b===!0&&(s.fromBufferAttribute(F,k),w[I+V+8]=s.x,w[I+V+9]=s.y,w[I+V+10]=s.z,w[I+V+11]=F.itemSize===4?s.w:1)}}d={count:v,texture:p,size:new Vt(y,L)},n.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let b=0;b<c.length;b++)u+=c[b];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hv(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,v=c.geometry,d=t.get(c,v);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var uv={[Sh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function fv(i,t,e,n,s,r){let o=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new ke;f.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Le([0,2,0,0,2,0],2));let v=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new he(f,v),u=new Hi(-1,1,1,-1,0,1),m=null,b=null,x=!1,_,M=null,C=[],y=!1,L=performance.now();this.setSize=function(w,p){o.setSize(w,p),a!==null&&a.setSize(w,p),l!==null&&l.setSize(w,p);for(let S=0;S<C.length;S++){let N=C[S];N.setSize&&N.setSize(w,p)}},this.setEffects=function(w){C=w,y=C.length>0&&C[0].isRenderPass===!0;let p=o.width,S=o.height;C.length>0&&a===null&&(a=new gn(p,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(p,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&C.some(A=>A.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&c===null&&(c=new Vi(p,S),r===!0&&(c.format=Ti,c.type=Ds)),o.dispose(),o.depthTexture=N?c:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let A=0;A<C.length;A++){let O=C[A];O.setSize&&O.setSize(p,S),N&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,p){if(x||w.toneMapping===Ai&&C.length===0)return!1;if(M=p,p!==null){let S=p.width,N=p.height;(o.width!==S||o.height!==N)&&this.setSize(S,N)}return y===!1&&w.setRenderTarget(o),_=w.toneMapping,w.toneMapping=Ai,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=_,x=!0;let p=performance.now(),S=(p-L)/1e3;L=p;let N=o,A=a;for(let O=0;O<C.length;O++){let D=C[O];D.enabled!==!1&&(D.render(w,A,N,S),D.needsSwap!==!1&&(N=A,A=A===a?l:a))}if(m!==w.outputColorSpace||b!==w.toneMapping){m=w.outputColorSpace,b=w.toneMapping,v.defines={},be.getTransfer(m)===Ne&&(v.defines.SRGB_TRANSFER="");let O=uv[b];O&&(v.defines[O]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(M),w.render(d,u),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),v.dispose()}}var tp=new mn,ep=new Vi(1,1),np=new ho(1),ip=new to,sp=new Ha,rp=new lo,Nd=[],Dd=[],Ud=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function Er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lc(i,t){let e=Dd[t];e===void 0&&(e=new Int32Array(t),Dd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Od.set(n),i.uniformMatrix2fv(this.addr,!1,Od),un(e,n)}}function vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),un(e,n)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Ud.set(n),i.uniformMatrix4fv(this.addr,!1,Ud),un(e,n)}}function yv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function cc(i){return i.version===0&&(i.compareFunction=kh,i.needsUpdate=!0),i}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(ep):r=tp,e.setTexture2D(t||r,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sp,s)}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(np):r=rp,e.setTextureCube(t||r,s)}function Iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ip,s)}function Lv(i){switch(i){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return vv;case 35676:return _v;case 5124:case 35670:return yv;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return bv;case 5125:return wv;case 36294:return Av;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Nv(i,t){i.uniform1fv(this.addr,t)}function Dv(i,t){let e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function Uv(i,t){let e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function Fv(i,t){let e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function Ov(i,t){let e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bv(i,t){let e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zv(i,t){let e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kv(i,t){i.uniform1iv(this.addr,t)}function Gv(i,t){i.uniform2iv(this.addr,t)}function Vv(i,t){i.uniform3iv(this.addr,t)}function Hv(i,t){i.uniform4iv(this.addr,t)}function Wv(i,t){i.uniform1uiv(this.addr,t)}function qv(i,t){i.uniform2uiv(this.addr,t)}function Xv(i,t){i.uniform3uiv(this.addr,t)}function Yv(i,t){i.uniform4uiv(this.addr,t)}function Zv(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cc(ep):o=tp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Jv(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sp,r[o])}function Kv(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cc(np):o=rp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $v(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ip,r[o])}function jv(i){switch(i){case 5126:return Nv;case 35664:return Dv;case 35665:return Uv;case 35666:return Fv;case 35674:return Ov;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return kv;case 35667:case 35671:return Gv;case 35668:case 35672:return Vv;case 35669:case 35673:return Hv;case 5125:return Wv;case 36294:return qv;case 36295:return Xv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return $v}}var iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lv(e.type)}},su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jv(e.type)}},ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Bd(i,t){i.seq.push(t),i.map[t.id]=t}function Qv(i,t,e){let n=i.name,s=n.length;for(tu.lastIndex=0;;){let r=tu.exec(n),o=tu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bd(e,c===void 0?new iu(a,i,t):new su(a,i,t));break}else{let v=e.map[a];v===void 0&&(v=new ru(a),Bd(e,v)),e=v}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Qv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function zd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t_=37297,e_=0;function n_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kd=new me;function i_(i){be._getMatrix(kd,be.workingColorSpace,i);let t=`mat3( ${kd.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+n_(i.getShaderSource(t),a)}else return r}function s_(i,t){let e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r_={[Sh]:"Linear",[bh]:"Reinhard",[wh]:"Cineon",[Ah]:"ACESFilmic",[Eh]:"AgX",[Ch]:"Neutral",[Th]:"Custom"};function o_(i,t){let e=r_[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ic=new $;function a_(){be.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function c_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fo(i){return i!==""}function Vd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(u_,f_)}function f_(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ou(e)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(i){return i.replace(d_,p_)}function p_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var m_={[bo]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function g_(i){return m_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x_={[us]:"ENVMAP_MODE_REFRACTION"};function v_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[Mh]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function y_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":__[i.combine]||"ENVMAP_BLENDING_NONE"}function M_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=g_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=v_(e),v=y_(e),d=l_(e),u=c_(r),m=s.createProgram(),b,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Fo).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Fo).join(`
`),x.length>0&&(x+=`
`)):(b=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),x=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ai?o_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),a_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),o=ou(o),o=Vd(o,e),o=Hd(o,e),a=ou(a),a=Vd(a,e),a=Hd(a,e),o=Wd(o),a=Wd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=_+b+o,C=_+x+a,y=zd(s,s.VERTEX_SHADER,M),L=zd(s,s.FRAGMENT_SHADER,C);s.attachShader(m,y),s.attachShader(m,L),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(L)||"",I=O.trim(),k=D.trim(),V=F.trim(),z=!0,P=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,L);else{let U=Gd(s,y,"vertex"),G=Gd(s,L,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+U+`
`+G)}else I!==""?re("WebGLProgram: Program Info Log:",I):(k===""||V==="")&&(P=!1);P&&(A.diagnostics={runnable:z,programLog:I,vertexShader:{log:k,prefix:b},fragmentShader:{log:V,prefix:x}})}s.deleteShader(y),s.deleteShader(L),p=new Ar(s,m),S=h_(s,m)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,t_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=L,this}var S_=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lu(t),e.set(t,n)),n}},lu=class{constructor(t){this.id=S_++,this.code=t,this.usedTimes=0}};function b_(i){return i===fs||i===No||i===Do}function w_(i,t,e,n,s,r){let o=new eo,a=new au,l=new Set,c=[],f=new Map,v=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,S,N,A,O,D){let F=A.fog,I=O.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||k,V),P=d[p.type],U=n.precision;p.precision!==null&&(U=n.getMaxPrecision(p.precision),U!==p.precision&&re("WebGLProgram.getParameters:",p.precision,"not supported, using",U,"instead."));let G=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=G!==void 0?G.length:0,at=0;I.morphAttributes.position!==void 0&&(at=1),I.morphAttributes.normal!==void 0&&(at=2),I.morphAttributes.color!==void 0&&(at=3);let h,et,ft,ht;if(P){let wt=Ci[P];h=wt.vertexShader,et=wt.fragmentShader}else{h=p.vertexShader,et=p.fragmentShader;let wt=a.getVertexShaderStage(p),fe=a.getFragmentShaderStage(p);a.update(p,wt,fe),ft=wt.id,ht=fe.id}let mt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Tt=O.isInstancedMesh===!0,Qt=O.isBatchedMesh===!0,St=!!p.map,jt=!!p.matcap,de=!!z,Zt=de&&z.isPMREMTexture===!0,Ae=!!p.aoMap,ve=!!p.lightMap,Ge=!!p.bumpMap&&p.wireframe===!1,Ce=!!p.normalMap,sn=!!p.displacementMap,Ye=!!p.emissiveMap,_n=!!p.metalnessMap,Tn=!!p.roughnessMap,Re=p.anisotropy>0,J=p.clearcoat>0,yn=p.diffuseRoughness>0,Fe=p.dispersion>0,Ve=p.retroreflectivity>0,Rt=p.iridescence>0,ae=p.sheen>0,ne=p.transmission>0,pe=Re&&!!p.anisotropyMap,B=J&&!!p.clearcoatMap,T=J&&!!p.clearcoatNormalMap,nt=J&&!!p.clearcoatRoughnessMap,yt=yn&&!!p.diffuseRoughnessMap,pt=Rt&&!!p.iridescenceMap,Et=Rt&&!!p.iridescenceThicknessMap,Ct=ae&&!!p.sheenColorMap,lt=ae&&!!p.sheenRoughnessMap,ct=!!p.specularMap,Pt=!!p.specularColorMap,Wt=!!p.specularIntensityMap,W=ne&&!!p.transmissionMap,ot=ne&&!!p.thicknessMap,_t=!!p.gradientMap,At=!!p.alphaMap,Nt=p.alphaTest>0,Ut=!!p.alphaHash,ie=!!p.extensions,Mt=Ai;p.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let qt=Zt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Bt={shaderID:P,shaderType:p.type,shaderName:p.name,vertexShader:h,fragmentShader:et,defines:p.defines,customVertexShaderID:ft,customFragmentShaderID:ht,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:U,batching:Qt,batchingColor:Qt&&O._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&O.instanceColor!==null,instancingMorph:Tt&&O.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:St,matcap:jt,envMap:de,envMapMode:de&&z.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?qt.length-1:null,envMapSize:Zt?qt[0].width:null,aoMap:Ae,lightMap:ve,bumpMap:Ge,normalMap:Ce,displacementMap:sn,emissiveMap:Ye,normalMapObjectSpace:Ce&&p.normalMapType===cd,normalMapTangentSpace:Ce&&p.normalMapType===Oh,packedNormalMap:Ce&&p.normalMapType===Oh&&b_(p.normalMap.format),metalnessMap:_n,roughnessMap:Tn,anisotropy:Re,anisotropyMap:pe,clearcoat:J,clearcoatMap:B,clearcoatNormalMap:T,clearcoatRoughnessMap:nt,diffuseRoughness:yn,diffuseRoughnessMap:yt,dispersion:Fe,retroreflection:Ve,iridescence:Rt,iridescenceMap:pt,iridescenceThicknessMap:Et,sheen:ae,sheenColorMap:Ct,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Pt,specularIntensityMap:Wt,transmission:ne,transmissionMap:W,thicknessMap:ot,gradientMap:_t,opaque:p.transparent===!1&&p.blending===yr&&p.alphaToCoverage===!1,alphaMap:At,alphaTest:Nt,alphaHash:Ut,combine:p.combine,mapUv:St&&u(p.map.channel),aoMapUv:Ae&&u(p.aoMap.channel),lightMapUv:ve&&u(p.lightMap.channel),bumpMapUv:Ge&&u(p.bumpMap.channel),normalMapUv:Ce&&u(p.normalMap.channel),displacementMapUv:sn&&u(p.displacementMap.channel),emissiveMapUv:Ye&&u(p.emissiveMap.channel),metalnessMapUv:_n&&u(p.metalnessMap.channel),roughnessMapUv:Tn&&u(p.roughnessMap.channel),anisotropyMapUv:pe&&u(p.anisotropyMap.channel),clearcoatMapUv:B&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:lt&&u(p.sheenRoughnessMap.channel),specularMapUv:ct&&u(p.specularMap.channel),specularColorMapUv:Pt&&u(p.specularColorMap.channel),specularIntensityMapUv:Wt&&u(p.specularIntensityMap.channel),transmissionMapUv:W&&u(p.transmissionMap.channel),thicknessMapUv:ot&&u(p.thicknessMap.channel),alphaMapUv:At&&u(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ce||Re),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(St||At),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&Ce===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:ut,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:at,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:St&&p.map.isVideoTexture===!0&&be.getTransfer(p.map.colorSpace)===Ne,decodeVideoTextureEmissive:Ye&&p.emissiveMap.isVideoTexture===!0&&be.getTransfer(p.emissiveMap.colorSpace)===Ne,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Xe,flipSided:p.side===xn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ie&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&p.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function b(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)S.push(N),S.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(x(S,p),_(S,p)),S.push(p.customProgramCacheKey),S.join()}function x(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function _(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let S=d[p.type],N;if(S){let A=Ci[S];N=Td.clone(A.uniforms)}else N=p.uniforms;return N}function C(p,S){let N=f.get(S);return N!==void 0?++N.usedTimes:(N=new M_(i,S,p,s),c.push(N),f.set(S,N)),N}function y(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function L(p){a.remove(p)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:M,acquireProgram:C,releaseProgram:y,releaseShaderCache:L,programs:c,dispose:w}}function A_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,b,x,_){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:x,group:_},i[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=m,M.materialVariant=o(d),M.groupOrder=b,M.renderOrder=d.renderOrder,M.z=x,M.group=_),t++,M}function l(d,u,m,b,x,_,M){M.reversedDepth===!0&&(x=-x);let C=a(d,u,m,b,x,_);m.transmission>0?n.push(C):m.transparent===!0?s.push(C):e.push(C)}function c(d,u,m,b,x,_){let M=a(d,u,m,b,x,_);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function f(d,u){e.length>1&&e.sort(d||T_),n.length>1&&n.sort(u||Xd),s.length>1&&s.sort(u||Xd)}function v(){for(let d=t,u=i.length;d<u;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:v,sort:f}}function E_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yd,i.set(n,[o])):s>=r.length?(o=new Yd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function C_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new xe};break;case"SpotLight":e={position:new $,direction:new $,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function R_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var P_=0;function I_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L_(i){let t=new C_,e=R_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new ze,o=new ze;function a(c){let f=0,v=0,d=0,u=0,m=0,b=0,x=0,_=0,M=0,C=0,y=0,L=0,w=0,p=0,S=0,N=0;c.sort(I_);for(let O=0,D=c.length;O<D;O++){let F=c[O],I=F.color,k=F.intensity,V=F.distance,z=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===fs?z=F.shadow.map.texture:z=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=I.r*k,v+=I.g*k,d+=I.b*k;else if(F.isSunLight){let P=t.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let U=F.shadow,G=e.get(F);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[m]=G,n.sunShadowMap[m]=z;let q=U.getViewportCount();for(let at=0;at<q;at++)n.sunShadowMatrix[b+at]=U.getMatrix(at),n.sunShadowCascade[b+at]=U._cascadeData[at];b+=q,m++}n.sun[u]=P,u++}else if(F.isDirectionalLight){let P=t.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let U=F.shadow,G=e.get(F);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,n.directionalShadow[x]=G,n.directionalShadowMap[x]=z,n.directionalShadowMatrix[x]=F.shadow.matrix,L++}n.directional[x]=P,x++}else if(F.isSpotLight){let P=t.get(F);P.position.setFromMatrixPosition(F.matrixWorld),P.color.copy(I).multiplyScalar(k),P.distance=V,P.coneCos=Math.cos(F.angle),P.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),P.decay=F.decay,n.spot[M]=P;let U=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,U.updateMatrices(F),F.castShadow&&N++),n.spotLightMatrix[M]=U.matrix,F.castShadow){let G=e.get(F);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,n.spotShadow[M]=G,n.spotShadowMap[M]=z,p++}M++}else if(F.isRectAreaLight){let P=t.get(F);P.color.copy(I).multiplyScalar(k),P.halfWidth.set(F.width*.5,0,0),P.halfHeight.set(0,F.height*.5,0),n.rectArea[C]=P,C++}else if(F.isPointLight){let P=t.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),P.distance=F.distance,P.decay=F.decay,F.castShadow){let U=F.shadow,G=e.get(F);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,G.shadowCameraNear=U.camera.near,G.shadowCameraFar=U.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=F.shadow.matrix,w++}n.point[_]=P,_++}else if(F.isHemisphereLight){let P=t.get(F);P.skyColor.copy(F.color).multiplyScalar(k),P.groundColor.copy(F.groundColor).multiplyScalar(k),n.hemi[y]=P,y++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=v,n.ambient[2]=d;let A=n.hash;(A.sunLength!==u||A.directionalLength!==x||A.pointLength!==_||A.spotLength!==M||A.rectAreaLength!==C||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==L||A.numPointShadows!==w||A.numSpotShadows!==p||A.numSpotMaps!==S)&&(n.sun.length=u,n.directional.length=x,n.spot.length=M,n.rectArea.length=C,n.point.length=_,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-N,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=N,A.sunLength=u,A.directionalLength=x,A.pointLength=_,A.spotLength=M,A.rectAreaLength=C,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=L,A.numPointShadows=w,A.numSpotShadows=p,A.numSpotMaps=S,n.version=P_++)}function l(c,f){let v=0,d=0,u=0,m=0,b=0,x=0,_=f.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let y=c[M];if(y.isSunLight){let L=n.sun[v];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(_),v++}else if(y.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),d++}else if(y.isSpotLight){let L=n.spot[m];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),m++}else if(y.isRectAreaLight){let L=n.rectArea[b];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),L.halfWidth.set(y.width*.5,0,0),L.halfHeight.set(0,y.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),b++}else if(y.isPointLight){let L=n.point[u];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(_),u++}else if(y.isHemisphereLight){let L=n.hemi[x];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(_),x++}}}return{setup:a,setupView:l,state:n}}function Zd(i){let t=new L_(i),e=[],n=[],s=[];function r(v){f.camera=v,e.length=0,n.length=0,s.length=0}function o(v){v.isLightProbeGrid?s.push(v):e.push(v)}function a(v){n.push(v)}function l(){t.setup(e),s.sort((v,d)=>v.priority-d.priority||v.id-d.id)}function c(v){t.setupView(e,v)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function N_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zd(i),t.set(s,[a])):r>=o.length?(a=new Zd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`,F_=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],O_=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Jd=new ze,Uo=new $,eu=new $;function B_(i,t,e){let n=new Rs,s=new Vt,r=new Vt,o=new Te,a=new il,l=new sl,c={},f=e.maxTextureSize,v={[wi]:xn,[xn]:wi,[Xe]:Xe},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:D_,fragmentShader:U_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new ke;m.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new he(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let _=this.type;this.render=function(w,p,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===Hf&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let N=i.getRenderTarget(),A=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Kn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=_!==this.type;F&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=w.length;I<k;I++){let V=w[I],z=V.shadow;if(z===void 0){re("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let P=z.getFrameExtents();s.multiply(P),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/P.x),s.x=r.x*P.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/P.y),s.y=r.y*P.y,z.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=U,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===_r){if(V.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new gn(s.x,s.y,{format:fs,type:Vn,minFilter:je,magFilter:je,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Vi(s.x,s.y,Gn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=yi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$e,z.map.depthTexture.magFilter=$e}else V.isPointLight?(z.map=new Oo(s.x),z.map.depthTexture=new ho(s.x,hi)):(z.map=new gn(s.x,s.y),z.map.depthTexture=new Vi(s.x,s.y,hi)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=yi,this.type===bo?(z.map.depthTexture.compareFunction=U?zh:Bh,z.map.depthTexture.minFilter=je,z.map.depthTexture.magFilter=je):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$e,z.map.depthTexture.magFilter=$e);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let G=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,S);let q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let at=0;at<G;at++){let h=z.getCamera(at);if(V.isPointLight){let et=z.camera,ft=z.matrix,ht=V.distance||et.far;ht!==et.far&&(et.far=ht,et.updateProjectionMatrix()),Uo.setFromMatrixPosition(V.matrixWorld),et.position.copy(Uo),eu.copy(et.position),eu.add(F_[at]),et.up.copy(O_[at]),et.lookAt(eu),et.updateMatrixWorld(),ft.makeTranslation(-Uo.x,-Uo.y,-Uo.z),Jd.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Jd,et.coordinateSystem,et.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,at),i.clear();else{at===0&&(i.setRenderTarget(z.map),i.clear());let et=z.getViewport(at);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),D.viewport(o)}n=z.getFrustum(at),y(p,S,h,V,q,this.type)}z.isPointLightShadow!==!0&&this.type===_r&&M(z,S),z.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(N,A,O)};function M(w,p){let S=t.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new gn(s.x,s.y,{format:fs,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,S,d,b,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,S,u,b,null)}function C(w,p,S,N){let A=null,O=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)A=O;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=A.uuid,F=p.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let k=I[F];k===void 0&&(k=A.clone(),I[F]=k,p.addEventListener("dispose",L)),A=k}if(A.visible=p.visible,A.wireframe=p.wireframe,N===_r?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:v[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=S}return A}function y(w,p,S,N,A,O){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===_r)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let I=t.update(w),k=w.material;if(Array.isArray(k)){let V=I.groups;for(let z=0,P=V.length;z<P;z++){let U=V[z],G=k[U.materialIndex];if(G&&G.visible){let q=C(w,G,N,O);w.onBeforeShadow(i,w,p,S,I,q,U),i.renderBufferDirect(S,null,I,q,w,U),w.onAfterShadow(i,w,p,S,I,q,U)}}}else if(k.visible){let V=C(w,k,N,O);w.onBeforeShadow(i,w,p,S,I,V,null),i.renderBufferDirect(S,null,I,V,w,null),w.onAfterShadow(i,w,p,S,I,V,null)}}let F=w.children;for(let I=0,k=F.length;I<k;I++)y(F[I],p,S,N,A,O)}function L(w){w.target.removeEventListener("dispose",L);for(let S in c){let N=c[S],A=w.target.uuid;A in N&&(N[A].dispose(),delete N[A])}}}function z_(i,t){function e(){let W=!1,ot=new Te,_t=null,At=new Te(0,0,0,0);return{setMask:function(Nt){_t!==Nt&&!W&&(i.colorMask(Nt,Nt,Nt,Nt),_t=Nt)},setLocked:function(Nt){W=Nt},setClear:function(Nt,Ut,ie,Mt,qt){qt===!0&&(Nt*=Mt,Ut*=Mt,ie*=Mt),ot.set(Nt,Ut,ie,Mt),At.equals(ot)===!1&&(i.clearColor(Nt,Ut,ie,Mt),At.copy(ot))},reset:function(){W=!1,_t=null,At.set(-1,0,0,0)}}}function n(){let W=!1,ot=!1,_t=null,At=null,Nt=null;return{setReversed:function(Ut){if(ot!==Ut){let ie=t.get("EXT_clip_control");Ut?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ot=Ut;let Mt=Nt;Nt=null,this.setClear(Mt)}},getReversed:function(){return ot},setTest:function(Ut){Ut?ut(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Ut){_t!==Ut&&!W&&(i.depthMask(Ut),_t=Ut)},setFunc:function(Ut){if(ot&&(Ut=yd[Ut]),At!==Ut){switch(Ut){case La:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ts:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Ut}},setLocked:function(Ut){W=Ut},setClear:function(Ut){Nt!==Ut&&(Nt=Ut,ot&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){W=!1,_t=null,At=null,Nt=null,ot=!1}}}function s(){let W=!1,ot=null,_t=null,At=null,Nt=null,Ut=null,ie=null,Mt=null,qt=null;return{setTest:function(Bt){W||(Bt?ut(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Bt){ot!==Bt&&!W&&(i.stencilMask(Bt),ot=Bt)},setFunc:function(Bt,wt,fe){(_t!==Bt||At!==wt||Nt!==fe)&&(i.stencilFunc(Bt,wt,fe),_t=Bt,At=wt,Nt=fe)},setOp:function(Bt,wt,fe){(Ut!==Bt||ie!==wt||Mt!==fe)&&(i.stencilOp(Bt,wt,fe),Ut=Bt,ie=wt,Mt=fe)},setLocked:function(Bt){W=Bt},setClear:function(Bt){qt!==Bt&&(i.clearStencil(Bt),qt=Bt)},reset:function(){W=!1,ot=null,_t=null,At=null,Nt=null,Ut=null,ie=null,Mt=null,qt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,f={},v={},d={},u=new WeakMap,m=[],b=null,x=!1,_=null,M=null,C=null,y=null,L=null,w=null,p=null,S=new xe(0,0,0),N=0,A=!1,O=null,D=null,F=null,I=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,P=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=P>=1):U.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=P>=2);let G=null,q={},at=i.getParameter(i.SCISSOR_BOX),h=i.getParameter(i.VIEWPORT),et=new Te().fromArray(at),ft=new Te().fromArray(h);function ht(W,ot,_t,At){let Nt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(W,Ut),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<_t;ie++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(ot+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Ut}let mt={};mt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(ns),Ce(!1),sn(xh),ut(i.CULL_FACE),ve(Kn);function ut(W){f[W]!==!0&&(i.enable(W),f[W]=!0)}function Tt(W){f[W]!==!1&&(i.disable(W),f[W]=!1)}function Qt(W,ot){return W===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ot&&d[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),d[i.DRAW_FRAMEBUFFER]=ot,d[i.READ_FRAMEBUFFER]=ot,!0):d[W]===ot?!1:(i.bindFramebuffer(W,ot),d[W]=ot,!0)}function St(W){return W===i.FRAMEBUFFER&&(W=i.DRAW_FRAMEBUFFER),d[W]||null}function jt(W,ot){let _t=m,At=!1;if(W){_t=u.get(ot),_t===void 0&&(_t=[],u.set(ot,_t));let Nt=W.textures;if(_t.length!==Nt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,ie=Nt.length;Ut<ie;Ut++)_t[Ut]=i.COLOR_ATTACHMENT0+Ut;_t.length=Nt.length,At=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,At=!0);At&&i.drawBuffers(_t)}function de(W){return b!==W?(i.useProgram(W),b=W,!0):!1}let Zt={[Ns]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};Zt[Xf]=i.MIN,Zt[Yf]=i.MAX;let Ae={[Ao]:i.ZERO,[To]:i.ONE,[Zf]:i.SRC_COLOR,[Mr]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[Kf]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[Sr]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[$f]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(W,ot,_t,At,Nt,Ut,ie,Mt,qt,Bt){if(W===Kn){x===!0&&(Tt(i.BLEND),x=!1);return}if(x===!1&&(ut(i.BLEND),x=!0),W!==wo){if(W!==_||Bt!==A){if((M!==Ns||L!==Ns)&&(i.blendEquation(i.FUNC_ADD),M=Ns,L=Ns),Bt)switch(W){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vh:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",W);break}else switch(W){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",W);break}C=null,y=null,w=null,p=null,S.set(0,0,0),N=0,_=W,A=Bt}return}Nt=Nt||ot,Ut=Ut||_t,ie=ie||At,(ot!==M||Nt!==L)&&(i.blendEquationSeparate(Zt[ot],Zt[Nt]),M=ot,L=Nt),(_t!==C||At!==y||Ut!==w||ie!==p)&&(i.blendFuncSeparate(Ae[_t],Ae[At],Ae[Ut],Ae[ie]),C=_t,y=At,w=Ut,p=ie),(Mt.equals(S)===!1||qt!==N)&&(i.blendColor(Mt.r,Mt.g,Mt.b,qt),S.copy(Mt),N=qt),_=W,A=!1}function Ge(W,ot){W.side===Xe?Tt(i.CULL_FACE):ut(i.CULL_FACE);let _t=W.side===xn;ot&&(_t=!_t),Ce(_t),W.blending===yr&&W.transparent===!1?ve(Kn):ve(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let At=W.stencilWrite;a.setTest(At),At&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),_n(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(W){O!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),O=W)}function sn(W){W!==Gf?(ut(i.CULL_FACE),W!==D&&(W===xh?i.cullFace(i.BACK):W===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),D=W}function Ye(W){W!==F&&(z&&i.lineWidth(W),F=W)}function _n(W,ot,_t){W?(ut(i.POLYGON_OFFSET_FILL),(I!==ot||k!==_t)&&(I=ot,k=_t,o.getReversed()&&(ot=-ot,_t=-_t),i.polygonOffset(ot,_t))):Tt(i.POLYGON_OFFSET_FILL)}function Tn(W){W?ut(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function Re(W){W===void 0&&(W=i.TEXTURE0+V-1),G!==W&&(i.activeTexture(W),G=W)}function J(W,ot,_t){_t===void 0&&(G===null?_t=i.TEXTURE0+V-1:_t=G);let At=q[_t];At===void 0&&(At={type:void 0,texture:void 0},q[_t]=At),(At.type!==W||At.texture!==ot)&&(G!==_t&&(i.activeTexture(_t),G=_t),i.bindTexture(W,ot||mt[W]),At.type=W,At.texture=ot)}function yn(){let W=q[G];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(W){ce("WebGLState:",W)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(W){ce("WebGLState:",W)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(W){ce("WebGLState:",W)}}function ae(){try{i.texSubImage3D(...arguments)}catch(W){ce("WebGLState:",W)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(W){ce("WebGLState:",W)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(W){ce("WebGLState:",W)}}function B(){try{i.texStorage2D(...arguments)}catch(W){ce("WebGLState:",W)}}function T(){try{i.texStorage3D(...arguments)}catch(W){ce("WebGLState:",W)}}function nt(){try{i.texImage2D(...arguments)}catch(W){ce("WebGLState:",W)}}function yt(){try{i.texImage3D(...arguments)}catch(W){ce("WebGLState:",W)}}function pt(W){return v[W]!==void 0?v[W]:i.getParameter(W)}function Et(W,ot){v[W]!==ot&&(i.pixelStorei(W,ot),v[W]=ot)}function Ct(W){et.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),et.copy(W))}function lt(W){ft.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ft.copy(W))}function ct(W,ot){let _t=c.get(ot);_t===void 0&&(_t=new WeakMap,c.set(ot,_t));let At=_t.get(W);At===void 0&&(At=i.getUniformBlockIndex(ot,W.name),i.uniformBlockBinding(ot,At,At),_t.set(W,At))}function Pt(W,ot,_t){let Nt=c.get(ot).get(W);l[Nt]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,_t),l[Nt]=_t)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},v={},G=null,q={},d={},l={},u=new WeakMap,m=[],b=null,x=!1,_=null,M=null,C=null,y=null,L=null,w=null,p=null,S=new xe(0,0,0),N=0,A=!1,O=null,D=null,F=null,I=null,k=null,et.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Tt,bindFramebuffer:Qt,getBoundFramebuffer:St,drawBuffers:jt,useProgram:de,setBlending:ve,setMaterial:Ge,setFlipSided:Ce,setCullFace:sn,setLineWidth:Ye,setPolygonOffset:_n,setScissorTest:Tn,activeTexture:Re,bindTexture:J,unbindTexture:yn,compressedTexImage2D:Fe,compressedTexImage3D:Ve,texImage2D:nt,texImage3D:yt,pixelStorei:Et,getParameter:pt,updateUBOMapping:ct,uniformBlockBinding:Pt,texStorage2D:B,texStorage3D:T,texSubImage2D:Rt,texSubImage3D:ae,compressedTexSubImage2D:ne,compressedTexSubImage3D:pe,scissor:Ct,viewport:lt,reset:Wt}}function k_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,f=new WeakMap,v=new Set,d,u=new WeakMap,m=new Set,b=new FinalizationRegistry(B=>m.delete(B)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(B,T){return x?new OffscreenCanvas(B,T):Qr("canvas")}function M(B,T,nt){let yt=1,pt=pe(B);if((pt.width>nt||pt.height>nt)&&(yt=nt/Math.max(pt.width,pt.height)),yt<1)if(typeof HTMLImageElement!="undefined"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&B instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&B instanceof ImageBitmap||typeof VideoFrame!="undefined"&&B instanceof VideoFrame){let Et=Math.floor(yt*pt.width),Ct=Math.floor(yt*pt.height);d===void 0&&(d=_(Et,Ct));let lt=T?_(Et,Ct):d;return lt.width=Et,lt.height=Ct,lt.getContext("2d").drawImage(B,0,0,Et,Ct),re("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Et+"x"+Ct+")."),lt}else return"data"in B&&re("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),B;return B}function C(B){return B.type===Gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function y(B){i.generateMipmap(B)}function L(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(B,T,nt,yt,pt,Et=!1){if(B!==null){if(i[B]!==void 0)return i[B];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ct;yt&&(Ct=t.get("EXT_texture_norm16"),Ct||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=T;if(T===i.RED&&(nt===i.FLOAT&&(lt=i.R32F),nt===i.HALF_FLOAT&&(lt=i.R16F),nt===i.UNSIGNED_BYTE&&(lt=i.R8),nt===i.UNSIGNED_SHORT&&Ct&&(lt=Ct.R16_EXT),nt===i.SHORT&&Ct&&(lt=Ct.R16_SNORM_EXT)),T===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.R8UI),nt===i.UNSIGNED_SHORT&&(lt=i.R16UI),nt===i.UNSIGNED_INT&&(lt=i.R32UI),nt===i.BYTE&&(lt=i.R8I),nt===i.SHORT&&(lt=i.R16I),nt===i.INT&&(lt=i.R32I)),T===i.RG&&(nt===i.FLOAT&&(lt=i.RG32F),nt===i.HALF_FLOAT&&(lt=i.RG16F),nt===i.UNSIGNED_BYTE&&(lt=i.RG8),nt===i.UNSIGNED_SHORT&&Ct&&(lt=Ct.RG16_EXT),nt===i.SHORT&&Ct&&(lt=Ct.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(lt=i.RG16UI),nt===i.UNSIGNED_INT&&(lt=i.RG32UI),nt===i.BYTE&&(lt=i.RG8I),nt===i.SHORT&&(lt=i.RG16I),nt===i.INT&&(lt=i.RG32I)),T===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),nt===i.UNSIGNED_INT&&(lt=i.RGB32UI),nt===i.BYTE&&(lt=i.RGB8I),nt===i.SHORT&&(lt=i.RGB16I),nt===i.INT&&(lt=i.RGB32I)),T===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(lt=i.RGBA32UI),nt===i.BYTE&&(lt=i.RGBA8I),nt===i.SHORT&&(lt=i.RGBA16I),nt===i.INT&&(lt=i.RGBA32I)),T===i.RGB&&(nt===i.UNSIGNED_SHORT&&Ct&&(lt=Ct.RGB16_EXT),nt===i.SHORT&&Ct&&(lt=Ct.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),T===i.RGBA){let ct=Et?$r:be.getTransfer(pt);nt===i.FLOAT&&(lt=i.RGBA32F),nt===i.HALF_FLOAT&&(lt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(lt=ct===Ne?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Ct&&(lt=Ct.RGBA16_EXT),nt===i.SHORT&&Ct&&(lt=Ct.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function p(B,T){let nt;return B?T===null||T===hi||T===Ds?nt=i.DEPTH24_STENCIL8:T===Gn?nt=i.DEPTH32F_STENCIL8:T===br&&(nt=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hi||T===Ds?nt=i.DEPTH_COMPONENT24:T===Gn?nt=i.DEPTH_COMPONENT32F:T===br&&(nt=i.DEPTH_COMPONENT16),nt}function S(B,T){return C(B)===!0||B.isFramebufferTexture&&B.minFilter!==$e&&B.minFilter!==je?Math.log2(Math.max(T.width,T.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?T.mipmaps.length:1}function N(B){let T=new WeakRef(B);n.get(B).__ref=T,m.add(T),b.register(B,T,T)}function A(B){let T=n.get(B).__ref;T!==void 0&&(m.delete(T),b.unregister(T))}function O(B){F(B.target)}function D(B){I(B.target)}function F(B){B.removeEventListener("dispose",O),A(B),V(B),B.isVideoTexture&&f.delete(B),B.isHTMLTexture&&v.delete(B)}function I(B){B.removeEventListener("dispose",D),A(B),P(B)}function k(){for(let B of m){let T=B.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):F(T))}m.clear(),v.clear()}function V(B){let T=n.get(B);if(T.__webglInit===void 0)return;let nt=B.source,yt=u.get(nt);if(yt){let pt=yt[T.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&z(B),Object.keys(yt).length===0&&u.delete(nt)}n.remove(B)}function z(B){let T=n.get(B);i.deleteTexture(T.__webglTexture);let nt=B.source,yt=u.get(nt);delete yt[T.__cacheKey],o.memory.textures--}function P(B){let T=n.get(B);T.__depthDisposeCallback&&T.__depthDisposeCallback();let nt=B.depthTexture;if(nt&&nt.renderTarget===B&&F(nt),B.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(T.__webglFramebuffer[pt]))for(let Et=0;Et<T.__webglFramebuffer[pt].length;Et++)i.deleteFramebuffer(T.__webglFramebuffer[pt][Et]);else i.deleteFramebuffer(T.__webglFramebuffer[pt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[pt])}else{if(Array.isArray(T.__webglFramebuffer))for(let pt=0;pt<T.__webglFramebuffer.length;pt++)i.deleteFramebuffer(T.__webglFramebuffer[pt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pt=0;pt<T.__webglColorRenderbuffer.length;pt++)T.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[pt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let yt=B.textures;for(let pt=0,Et=yt.length;pt<Et;pt++){let Ct=n.get(yt[pt]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(yt[pt])}n.remove(B)}let U=0;function G(){U=0}function q(){return U}function at(B){U=B}function h(){let B=U;return B>=s.maxTextures&&re("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,B}function et(B){let T=[];return T.push(B.wrapS),T.push(B.wrapT),T.push(B.wrapR||0),T.push(B.magFilter),T.push(B.minFilter),T.push(B.anisotropy),T.push(B.internalFormat),T.push(B.format),T.push(B.type),T.push(B.generateMipmaps),T.push(B.mipmapsAutoUpdate),T.push(B.premultiplyAlpha),T.push(B.flipY),T.push(B.unpackAlignment),T.push(B.colorSpace),T.join()}function ft(B,T){let nt=n.get(B);if(B.isVideoTexture&&ae(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&nt.__version!==B.version){let yt=B.image;if(yt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(nt,B,T);return}}else B.isExternalTexture&&(nt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+T)}function ht(B,T){let nt=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&nt.__version!==B.version){ve(nt,B,T);return}else B.isExternalTexture&&(nt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+T)}function mt(B,T){let nt=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&nt.__version!==B.version){ve(nt,B,T);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+T)}function ut(B,T){let nt=n.get(B);if(B.version>0&&nt.__version!==B.version){Ge(nt,B,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+T)}let Tt={[Es]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},Qt={[$e]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[Ph]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[ad]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},St={[ud]:i.NEVER,[kh]:i.ALWAYS,[fd]:i.LESS,[Bh]:i.LEQUAL,[dd]:i.EQUAL,[zh]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function jt(B,T){let nt=T.magFilter,yt=T.minFilter;if(T.type===Gn&&T.format!==yi&&T.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((nt!==$e||yt!==$e&&yt!==xl)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=$e,yt=yt!==$e&&yt!==je&&T.mipmaps.length>0?xl:$e),i.texParameteri(B,i.TEXTURE_WRAP_S,Tt[T.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Tt[T.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Tt[T.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Qt[nt]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Qt[yt]),T.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,St[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$e||T.minFilter!==Ph&&T.minFilter!==ci||T.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function de(B,T){let nt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,T.addEventListener("dispose",O),N(T));let yt=T.source,pt=u.get(yt);pt===void 0&&(pt={},u.set(yt,pt));let Et=et(T);if(Et!==B.__cacheKey){pt[Et]===void 0&&(pt[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),pt[Et].usedTimes++;let Ct=pt[B.__cacheKey];Ct!==void 0&&(pt[B.__cacheKey].usedTimes--,Ct.usedTimes===0&&z(T)),B.__cacheKey=Et,B.__webglTexture=pt[Et].texture}return nt}function Zt(B,T,nt){return Math.floor(Math.floor(B/nt)/T)}function Ae(B,T,nt,yt){let Et=B.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,nt,yt,T.data);else{Et.sort((Wt,W)=>Wt.start-W.start);let Ct=0;for(let Wt=1;Wt<Et.length;Wt++){let W=Et[Ct],ot=Et[Wt],_t=W.start+W.count,At=Zt(ot.start,T.width,4),Nt=Zt(W.start,T.width,4);ot.start<=_t+1&&At===Nt&&Zt(ot.start+ot.count-1,T.width,4)===At?W.count=Math.max(W.count,ot.start+ot.count-W.start):(++Ct,Et[Ct]=ot)}Et.length=Ct+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Wt=0,W=Et.length;Wt<W;Wt++){let ot=Et[Wt],_t=Math.floor(ot.start/4),At=Math.ceil(ot.count/4),Nt=_t%T.width,Ut=Math.floor(_t/T.width),ie=At,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Ut,ie,Mt,nt,yt,T.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function ve(B,T,nt){let yt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(yt=i.TEXTURE_3D);let pt=de(B,T),Et=T.source;e.bindTexture(yt,B.__webglTexture,i.TEXTURE0+nt);let Ct=n.get(Et);if(Et.version!==Ct.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let Mt=be.getPrimaries(be.workingColorSpace),qt=T.colorSpace===qi?null:be.getPrimaries(T.colorSpace),Bt=T.colorSpace===qi||Mt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=M(T.image,!1,s.maxTextureSize);ct=ne(T,ct);let Pt=r.convert(T.format,T.colorSpace),Wt=r.convert(T.type),W=w(T.internalFormat,Pt,Wt,T.normalized,T.colorSpace,T.isVideoTexture);jt(yt,T);let ot,_t=T.mipmaps,At=T.isVideoTexture!==!0,Nt=Ct.__version===void 0||pt===!0,Ut=Et.dataReady,ie=S(T,ct);if(T.isDepthTexture)W=p(T.format===Ti,T.type),Nt&&(At?e.texStorage2D(i.TEXTURE_2D,1,W,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,W,ct.width,ct.height,0,Pt,Wt,null));else if(T.isDataTexture)if(_t.length>0){At&&Nt&&e.texStorage2D(i.TEXTURE_2D,ie,W,_t[0].width,_t[0].height);for(let Mt=0,qt=_t.length;Mt<qt;Mt++)ot=_t[Mt],At?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Pt,Wt,ot.data):e.texImage2D(i.TEXTURE_2D,Mt,W,ot.width,ot.height,0,Pt,Wt,ot.data);T.generateMipmaps=!1}else At?(Nt&&e.texStorage2D(i.TEXTURE_2D,ie,W,ct.width,ct.height),Ut&&Ae(T,ct,Pt,Wt)):e.texImage2D(i.TEXTURE_2D,0,W,ct.width,ct.height,0,Pt,Wt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){At&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,W,_t[0].width,_t[0].height,ct.depth);for(let Mt=0,qt=_t.length;Mt<qt;Mt++)if(ot=_t[Mt],T.format!==ui)if(Pt!==null)if(At){if(Ut)if(T.layerUpdates.size>0){let Bt=Zh(ot.width,ot.height,T.format,T.type);for(let wt of T.layerUpdates){let fe=ot.data.subarray(wt*Bt/ot.data.BYTES_PER_ELEMENT,(wt+1)*Bt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,wt,ot.width,ot.height,1,Pt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,ct.depth,Pt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,W,ot.width,ot.height,ct.depth,0,ot.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,ct.depth,Pt,Wt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,W,ot.width,ot.height,ct.depth,0,Pt,Wt,ot.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{At&&Nt&&e.texStorage2D(i.TEXTURE_2D,ie,W,_t[0].width,_t[0].height);for(let Mt=0,qt=_t.length;Mt<qt;Mt++)ot=_t[Mt],T.format!==ui?Pt!==null?At?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Pt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,W,ot.width,ot.height,0,ot.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Pt,Wt,ot.data):e.texImage2D(i.TEXTURE_2D,Mt,W,ot.width,ot.height,0,Pt,Wt,ot.data)}else if(T.isDataArrayTexture)if(At){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,W,ct.width,ct.height,ct.depth),Ut)if(T.layerUpdates.size>0){let Mt=Zh(ct.width,ct.height,T.format,T.type);for(let qt of T.layerUpdates){let Bt=ct.data.subarray(qt*Mt/ct.data.BYTES_PER_ELEMENT,(qt+1)*Mt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,ct.width,ct.height,1,Pt,Wt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Pt,Wt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,W,ct.width,ct.height,ct.depth,0,Pt,Wt,ct.data);else if(T.isData3DTexture)At?(Nt&&e.texStorage3D(i.TEXTURE_3D,ie,W,ct.width,ct.height,ct.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Pt,Wt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,W,ct.width,ct.height,ct.depth,0,Pt,Wt,ct.data);else if(T.isFramebufferTexture){if(Nt)if(At)e.texStorage2D(i.TEXTURE_2D,ie,W,ct.width,ct.height);else{let Mt=ct.width,qt=ct.height;for(let Bt=0;Bt<ie;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,W,Mt,qt,0,Pt,Wt,null),Mt>>=1,qt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==Mt){Mt.appendChild(ct),v.add(T),Mt.onpaint=fe=>{let Ze=fe.changedElements;for(let He of v)Ze.includes(He.image)&&(He.needsUpdate=!0)},Mt.requestPaint();return}let qt;try{qt=Mt.getElementImageDefaultSize(ct)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;Mt.requestPaint();return}let Bt=Math.ceil(qt.width),wt=Math.ceil(qt.height);if(Bt===0||wt===0)return;(Nt||B.__width!==Bt||B.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=Bt,B.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Bt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(At&&Nt){let Mt=pe(_t[0]);e.texStorage2D(i.TEXTURE_2D,ie,W,Mt.width,Mt.height)}for(let Mt=0,qt=_t.length;Mt<qt;Mt++)ot=_t[Mt],At?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Pt,Wt,ot):e.texImage2D(i.TEXTURE_2D,Mt,W,Pt,Wt,ot);T.generateMipmaps=!1}else if(At){if(Nt){let Mt=pe(ct);e.texStorage2D(i.TEXTURE_2D,ie,W,Mt.width,Mt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Wt,ct)}else e.texImage2D(i.TEXTURE_2D,0,W,Pt,Wt,ct);C(T)&&T.mipmapsAutoUpdate===!0&&y(yt),Ct.__version=Et.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function Ge(B,T,nt){if(T.image.length!==6)return;let yt=de(B,T),pt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+nt);let Et=n.get(pt);if(pt.version!==Et.__version||yt===!0){e.activeTexture(i.TEXTURE0+nt);let Ct=be.getPrimaries(be.workingColorSpace),lt=T.colorSpace===qi?null:be.getPrimaries(T.colorSpace),ct=T.colorSpace===qi||Ct===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Wt=T.image[0]&&T.image[0].isDataTexture,W=[];for(let wt=0;wt<6;wt++)!Pt&&!Wt?W[wt]=M(T.image[wt],!0,s.maxCubemapSize):W[wt]=Wt?T.image[wt].image:T.image[wt],W[wt]=ne(T,W[wt]);let ot=W[0],_t=r.convert(T.format,T.colorSpace),At=r.convert(T.type),Nt=w(T.internalFormat,_t,At,T.normalized,T.colorSpace),Ut=T.isVideoTexture!==!0,ie=Et.__version===void 0||yt===!0,Mt=pt.dataReady,qt=S(T,ot);jt(i.TEXTURE_CUBE_MAP,T);let Bt;if(T.isDepthTexture){if(Nt=p(T.format===Ti,T.type),ie)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,ot.width,ot.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Nt,ot.width,ot.height,0,_t,At,null)}else if(Pt){Ut&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,Nt,ot.width,ot.height);for(let wt=0;wt<6;wt++){Bt=W[wt].mipmaps;for(let fe=0;fe<Bt.length;fe++){let Ze=Bt[fe];T.format!==ui?_t!==null?Ut?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,0,0,Ze.width,Ze.height,_t,Ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,Nt,Ze.width,Ze.height,0,Ze.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,0,0,Ze.width,Ze.height,_t,At,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,Nt,Ze.width,Ze.height,0,_t,At,Ze.data)}}}else{if(Bt=T.mipmaps,Ut&&ie){Bt.length>0&&qt++;let wt=pe(W[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,Nt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Wt){Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,W[wt].width,W[wt].height,_t,At,W[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Nt,W[wt].width,W[wt].height,0,_t,At,W[wt].data);for(let fe=0;fe<Bt.length;fe++){let He=Bt[fe].image[wt].image;Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,0,0,He.width,He.height,_t,At,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,Nt,He.width,He.height,0,_t,At,He.data)}}else{Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,_t,At,W[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Nt,_t,At,W[wt]);for(let fe=0;fe<Bt.length;fe++){let Ze=Bt[fe];Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,0,0,_t,At,Ze.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,Nt,_t,At,Ze.image[wt])}}}C(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Et.__version=pt.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function Ce(B,T,nt,yt,pt,Et){let Ct=r.convert(nt.format,nt.colorSpace),lt=r.convert(nt.type),ct=w(nt.internalFormat,Ct,lt,nt.normalized,nt.colorSpace),Pt=n.get(T),Wt=n.get(nt);if(Wt.__renderTarget=T,!Pt.__hasExternalTextures){let W=Math.max(1,T.width>>Et),ot=Math.max(1,T.height>>Et);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Et,ct,W,ot,T.depth,0,Ct,lt,null):e.texImage2D(pt,Et,ct,W,ot,0,Ct,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Rt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,pt,Wt.__webglTexture,0,Ve(T)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,pt,Wt.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function sn(B,T,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,B),T.depthBuffer){let yt=T.depthTexture,pt=yt&&yt.isDepthTexture?yt.type:null,Et=p(T.stencilBuffer,pt),Ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(T),Et,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(T),Et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Et,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,B)}else{let yt=T.textures;for(let pt=0;pt<yt.length;pt++){let Et=yt[pt],Ct=r.convert(Et.format,Et.colorSpace),lt=r.convert(Et.type),ct=w(Et.internalFormat,Ct,lt,Et.normalized,Et.colorSpace);Rt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(T),ct,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(T),ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ct,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(B,T,nt){let yt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(T.depthTexture);pt.__renderTarget=T;let Et=yt?T.depthTexture.image[0]:T.depthTexture.image;(!pt.__webglTexture||Et.width!==T.width||Et.height!==T.height)&&(Et.width=T.width,Et.height=T.height,T.depthTexture.needsUpdate=!0),yt?ut(T.depthTexture,0):ft(T.depthTexture,0);let Ct=pt.__webglTexture,lt=Ve(T),ct=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,Pt=T.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===yi)Rt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ct,Ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ct,Ct,0);else if(T.depthTexture.format===Ti)Rt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ct,Ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ct,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(B){let T=n.get(B),nt=B.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==B.depthTexture){let yt=B.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),yt){let pt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,yt.removeEventListener("dispose",pt)};yt.addEventListener("dispose",pt),T.__depthDisposeCallback=pt}T.__boundDepthTexture=yt}if(B.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let yt=0;yt<6;yt++)Ye(T.__webglFramebuffer[yt],B,yt);else B.texture.mipmaps.length>0?Ye(T.__webglFramebuffer[0],B,0):Ye(T.__webglFramebuffer,B,0);else if(nt){T.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[yt]),T.__webglDepthbuffer[yt]===void 0)T.__webglDepthbuffer[yt]=i.createRenderbuffer(),sn(T.__webglDepthbuffer[yt],B,!1);else{let pt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Et)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),sn(T.__webglDepthbuffer,B,!1);else{let pt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(B,T,nt){let yt=n.get(B);T!==void 0&&Ce(yt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&_n(B)}function Re(B){let T=B.texture,nt=n.get(B),yt=n.get(T);B.addEventListener("dispose",D),N(B);let pt=B.textures,Et=B.isWebGLCubeRenderTarget===!0,Ct=pt.length>1;if(Ct||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=T.version,o.memory.textures++),Et){nt.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0){nt.__webglFramebuffer[lt]=[];for(let ct=0;ct<T.mipmaps.length;ct++)nt.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else nt.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)nt.__webglFramebuffer[lt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let lt=0,ct=pt.length;lt<ct;lt++){let Pt=n.get(pt[lt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&Rt(B)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let lt=0;lt<pt.length;lt++){let ct=pt[lt];nt.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[lt]);let Pt=r.convert(ct.format,ct.colorSpace),Wt=r.convert(ct.type),W=w(ct.internalFormat,Pt,Wt,ct.normalized,ct.colorSpace,B.isXRRenderTarget===!0),ot=Ve(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,W,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),sn(nt.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),jt(i.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)Ce(nt.__webglFramebuffer[lt][ct],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else Ce(nt.__webglFramebuffer[lt],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);C(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let lt=0,ct=pt.length;lt<ct;lt++){let Pt=pt[lt],Wt=n.get(Pt),W=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(W=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,Wt.__webglTexture),jt(W,Pt),Ce(nt.__webglFramebuffer,B,Pt,i.COLOR_ATTACHMENT0+lt,W,0),C(Pt)&&y(W)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(lt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,yt.__webglTexture),jt(lt,T),T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)Ce(nt.__webglFramebuffer[ct],B,T,i.COLOR_ATTACHMENT0,lt,ct);else Ce(nt.__webglFramebuffer,B,T,i.COLOR_ATTACHMENT0,lt,0);C(T)?y(lt):T.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&_n(B)}function J(B){let T=B.textures;for(let nt=0,yt=T.length;nt<yt;nt++){let pt=T[nt];if(C(pt)&&pt.mipmapsAutoUpdate===!0){let Et=L(B),Ct=n.get(pt).__webglTexture;e.bindTexture(Et,Ct),y(Et),e.unbindTexture()}}}let yn=[];function Fe(B){if(B.samples>0){if(Rt(B)===!1){let T=B.textures,nt=B.width,yt=B.height,pt=i.COLOR_BUFFER_BIT,Et=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(B),lt=T.length>1;if(lt)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);let Wt=n.get(T[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,nt,yt,0,0,nt,yt,pt,i.NEAREST),l===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+Pt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&yn.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);let Wt=n.get(T[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let T=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ve(B){return Math.min(s.maxSamples,B.samples)}function Rt(B){let T=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ae(B){let T=o.render.frame;f.get(B)!==T&&(f.set(B,T),B.update())}function ne(B,T){let nt=B.colorSpace,yt=B.format,pt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||nt!==Cs&&nt!==qi&&(be.getTransfer(nt)===Ne?(yt!==ui||pt!==kn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",nt)),T}function pe(B){return typeof HTMLImageElement!="undefined"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame!="undefined"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=h,this.resetTextureUnits=G,this.getTextureUnits=q,this.setTextureUnits=at,this.setTexture2D=ft,this.setTexture2DArray=ht,this.setTexture3D=mt,this.setTextureCube=ut,this.rebindTextures=Tn,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Rt,this.dispose=k}function G_(i,t){function e(n,s=qi){let r,o=be.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ih)return i.BYTE;if(n===Lh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===Fh)return i.RGB;if(n===ui)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Ro||n===Po||n===Io||n===Lo)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Tl||n===El||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Pl||n===Il||n===Ll||n===Nl||n===No||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Pl)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===No)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Kl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Ql||n===Do||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:V_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,v=null,d=null,u=null,m=null,b=typeof XRWebGLBinding!="undefined",x=new cu,_={},M=e.getContextAttributes(),C=null,y=null,L=[],w=[],p=new Vt,S=null,N=null,A=new Pn;A.viewport=new Te;let O=new Pn;O.viewport=new Te;let D=[A,O],F=new ml,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ft=L[et];return ft===void 0&&(ft=new fr,L[et]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(et){let ft=L[et];return ft===void 0&&(ft=new fr,L[et]=ft),ft.getGripSpace()},this.getHand=function(et){let ft=L[et];return ft===void 0&&(ft=new fr,L[et]=ft),ft.getHandSpace()};function V(et){let ft=w.indexOf(et.inputSource);if(ft===-1)return;let ht=L[ft];ht!==void 0&&(ht.update(et.inputSource,et.frame,c||o),ht.dispatchEvent({type:et.type,data:et.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",P);for(let et=0;et<L.length;et++){let ft=w[et];ft!==null&&(w[et]=null,L[et].disconnect(ft))}I=null,k=null,x.reset();for(let et in _)delete _[et];if(t.setRenderTarget(C),u=null,d=null,v=null,s=null,y=null,h.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(p.width,p.height,!1),N!==null){let et=N.camera;et.fov=N.fov,et.zoom=N.zoom,et.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return v===null&&b&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",P),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,mt=null,ut=null;M.depth&&(ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=M.stencil?Ti:yi,mt=M.stencil?Ds:hi);let Tt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};v=this.getBinding(),d=v.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:ui,type:kn,depthTexture:new Vi(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new gn(u.framebufferWidth,u.framebufferHeight,{format:ui,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),h.setContext(s),h.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(et){for(let ft=0;ft<et.removed.length;ft++){let ht=et.removed[ft],mt=w.indexOf(ht);mt>=0&&(w[mt]=null,L[mt].disconnect(ht))}for(let ft=0;ft<et.added.length;ft++){let ht=et.added[ft],mt=w.indexOf(ht);if(mt===-1){for(let Tt=0;Tt<L.length;Tt++)if(Tt>=w.length){w.push(ht),mt=Tt;break}else if(w[Tt]===null){w[Tt]=ht,mt=Tt;break}if(mt===-1)break}let ut=L[mt];ut&&ut.connect(ht)}}function U(et,ft){ft===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ft.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let ft=et.near,ht=et.far;x.texture!==null&&(x.depthNear>0&&(ft=x.depthNear),x.depthFar>0&&(ht=x.depthFar)),F.near=O.near=A.near=ft,F.far=O.far=A.far=ht,(I!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,k=F.far),F.layers.mask=et.layers.mask|6,A.layers.mask=F.layers.mask&-5,O.layers.mask=F.layers.mask&-3;let mt=et.parent,ut=F.cameras;U(F,mt);for(let Tt=0;Tt<ut.length;Tt++)U(ut[Tt],mt);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),N===null&&et.isPerspectiveCamera&&(N={camera:et,fov:et.fov,zoom:et.zoom}),G(et,F,mt)};function G(et,ft,ht){ht===null?et.matrix.copy(ft.matrixWorld):(et.matrix.copy(ht.matrixWorld),et.matrix.invert(),et.matrix.multiply(ft.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ft.projectionMatrix),et.projectionMatrixInverse.copy(ft.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ka*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function(et){return _[et]};let q=null;function at(et,ft){if(f=ft.getViewerPose(c||o),m=ft,f!==null){let ht=f.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let mt=!1;ht.length!==F.cameras.length&&(F.cameras.length=0,mt=!0);for(let St=0;St<ht.length;St++){let jt=ht[St],de=null;if(u!==null)de=u.getViewport(jt);else{let Ae=v.getViewSubImage(d,jt);de=Ae.viewport,St===0&&(t.setRenderTargetTextures(y,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(y))}let Zt=D[St];Zt===void 0&&(Zt=new Pn,Zt.layers.enable(St),Zt.viewport=new Te,D[St]=Zt),Zt.matrix.fromArray(jt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(jt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(de.x,de.y,de.width,de.height),St===0&&(F.matrix.copy(Zt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),mt===!0&&F.cameras.push(Zt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){v=n.getBinding();let St=v.getDepthInformation(ht[0]);St&&St.isValid&&St.texture&&x.init(St,s.renderState)}if(ut&&ut.includes("camera-access")&&b){t.state.unbindTexture(),v=n.getBinding();for(let St=0;St<ht.length;St++){let jt=ht[St].camera;if(jt){let de=_[jt];de||(de=new uo,_[jt]=de);let Zt=v.getCameraImage(jt);de.sourceTexture=Zt}}}}for(let ht=0;ht<L.length;ht++){let mt=w[ht],ut=L[ht];mt!==null&&ut!==void 0&&ut.update(mt,ft,c||o)}q&&q(et,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),m=null}let h=new Kd;h.setAnimationLoop(at),this.setAnimationLoop=function(et){q=et},this.dispose=function(){}}},W_=new ze,op=new me;op.set(-1,0,0,0,1,0,0,0,1);function q_(i,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,qh(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,M,C,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),v(x,_)):_.isMeshPhongMaterial?(r(x,_),f(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),d(x,_),_.isMeshPhysicalMaterial&&u(x,_,y)):_.isMeshMatcapMaterial?(r(x,_),m(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),b(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(o(x,_),_.isLineDashedMaterial&&a(x,_)):_.isPointsMaterial?l(x,_,M,C):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===xn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===xn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let M=t.get(_),C=M.envMap,y=M.envMapRotation;C&&(x.envMap.value=C,x.envMapRotation.value.setFromMatrix4(W_.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(op),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function o(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function a(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,M,C){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*M,x.scale.value=C*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function f(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function v(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function u(x,_,M){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===xn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,_){_.matcap&&(x.matcap.value=_.matcap)}function b(x,_){let M=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X_(i,t,e,n){let s={},r={};function o(M,C){let y=C.program;n.uniformBlockBinding(M,y,s[M.id])}function a(M,C){let y=s[M.id];y===void 0&&(m(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",x));let L=C.program;n.updateUBOMapping(M,L);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let C=i.createBuffer(),y=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,y,L),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],y=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let w=0,p=y.length;w<p;w++){let S=y[w];if(Array.isArray(S))for(let N=0,A=S.length;N<A;N++)f(S[N],w,N,L);else f(S,w,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,C,y,L){if(d(M,C,y,L)===!0){let w=M.__offset,p=M.value;if(Array.isArray(p)){let S=0;for(let N=0;N<p.length;N++){let A=p[N],O=b(A,!0);v(A,M.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else v(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function v(M,C,y){typeof M=="number"||typeof M=="boolean"?C[y]=M:M.isMatrix3?(C[y]=M.elements[0],C[y+1]=M.elements[1],C[y+2]=M.elements[2],C[y+3]=0,C[y+4]=M.elements[3],C[y+5]=M.elements[4],C[y+6]=M.elements[5],C[y+7]=0,C[y+8]=M.elements[6],C[y+9]=M.elements[7],C[y+10]=M.elements[8],C[y+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-y),y):M.toArray(C,y)}function d(M,C,y,L){let w=M.value,p=C+"_"+y;if(Array.isArray(w)){L[p]===void 0&&(L[p]=[]);let S=L[p],N=!1;for(let A=0;A<w.length;A++)u(w[A],S,A)===!0&&(N=!0);return N}return u(w,L,p)}function u(M,C,y){if(C[y]===void 0)return typeof M=="number"||typeof M=="boolean"?C[y]=M:ArrayBuffer.isView(M)?C[y]=M.slice():C[y]=M.clone(),!0;{let L=C[y];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return C[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function m(M){let C=M.uniforms,y=0,L=16;for(let p=0,S=C.length;p<S;p++){let N=Array.isArray(C[p])?C[p]:[C[p]];for(let A=0,O=N.length;A<O;A++){let D=N[A],F=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(C[p])||Array.isArray(D.value),k=y;for(let z=0,P=F.length;z<P;z++){let U=F[z],G=b(U,I),q=y%L,at=q%G.boundary,h=q+at;y+=at,h!==0&&L-h<G.storage&&(y+=L-h),z===0&&(k=y),y+=G.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((y-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let w=y%L;return w>0&&(y+=L-w),M.__size=y,M.__cache={},this}function b(M,C){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):re("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(M){let C=M.target;C.removeEventListener("dispose",x),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:_}}var Y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function Z_(){return Ei===null&&(Ei=new oo(Y_,16,16,fs,Vn),Ei.name="DFG_LUT",Ei.minFilter=je,Ei.magFilter=je,Ei.wrapS=vi,Ei.wrapT=vi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var ac=class{constructor(t={}){let{canvas:e=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:d=!1,outputBufferType:u=kn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let b=u,x=new Set([wl,bl,Sl]),_=new Set([kn,hi,br,Ds,_l,yl]),M=new Uint32Array(4),C=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,w=null,p=[],S=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,O=!1,D=null,F=null,I=null,k=null;this._outputColorSpace=Fn;let V=0,z=0,P=null,U=-1,G=null,q=new Te,at=new Te,h=null,et=new xe(0),ft=0,ht=e.width,mt=e.height,ut=1,Tt=null,Qt=null,St=new Te(0,0,ht,mt),jt=new Te(0,0,ht,mt),de=!1,Zt=new Rs,Ae=new Wa,ve=!1,Ge=!1,Ce=new ze,sn=new $,Ye=new Te,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tn=!1;function Re(){return P===null?ut:1}let J=n;function yn(E,Z){return e.getContext(E,Z)}let Fe,Ve,Rt,ae,ne,pe,B,T,nt,yt,pt,Et,Ct,lt,ct,Pt,Wt,W,ot,_t,At,Nt,Ut;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),J===null){let Z="webgl2";if(J=yn(Z,E),J===null)throw yn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(E){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),ce("WebGLRenderer: "+E.message),E}function ie(){Fe=new rv(J),Fe.init(),At=new G_(J,Fe),Ve=new Zx(J,Fe,t,At),Rt=new z_(J,Fe),Ve.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),F=J.createFramebuffer(),I=J.createFramebuffer(),k=J.createFramebuffer(),ae=new lv(J),ne=new A_,pe=new k_(J,Fe,Rt,ne,Ve,At,ae),B=new sv(A),T=new a0(J),Nt=new Xx(J,T),nt=new ov(J,T,ae,Nt),yt=new hv(J,nt,T,Nt,ae),W=new cv(J,Ve,pe),ct=new Jx(ne),pt=new w_(A,B,Fe,Ve,Nt,ct),Et=new q_(A,ne),Ct=new E_,lt=new N_(Fe),Wt=new qx(A,B,Rt,yt,m,l),Pt=new B_(A,yt,Ve),Ut=new X_(J,ae,Ve,Rt),ot=new Yx(J,Fe,ae),_t=new av(J,Fe,ae),ae.programs=pt.programs,A.capabilities=Ve,A.extensions=Fe,A.properties=ne,A.renderLists=Ct,A.shadowMap=Pt,A.state=Rt,A.info=ae}b!==kn&&(N=new fv(b,e.width,e.height,a,s,r));let Mt=new hu(A,J);this.xr=Mt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let E=Fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(E){E===void 0||E===ut||(ut=E,this.setSize(ht,mt,!1))},this.getSize=function(E){return E.set(ht,mt)},this.setSize=function(E,Z,rt=!0){if(Mt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=E,mt=Z,e.width=Math.floor(E*ut),e.height=Math.floor(Z*ut),rt===!0&&(e.style.width=E+"px",e.style.height=Z+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(ht*ut,mt*ut).floor()},this.setDrawingBufferSize=function(E,Z,rt){ht=E,mt=Z,ut=rt,e.width=Math.floor(E*rt),e.height=Math.floor(Z*rt),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.setEffects=function(E){if(b===kn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Z=0;Z<E.length;Z++)if(E[Z].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(q)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,Z,rt,tt){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,Z,rt,tt),Rt.viewport(q.copy(St).multiplyScalar(Re()).round())},this.getScissor=function(E){return E.copy(jt)},this.setScissor=function(E,Z,rt,tt){E.isVector4?jt.set(E.x,E.y,E.z,E.w):jt.set(E,Z,rt,tt),Rt.scissor(at.copy(jt).multiplyScalar(Re()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(E){Rt.setScissorTest(de=E)},this.setOpaqueSort=function(E){Tt=E},this.setTransparentSort=function(E){Qt=E},this.getClearColor=function(E){return E.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(E=!0,Z=!0,rt=!0){let tt=0;if(E){let it=!1;if(P!==null){let It=P.texture.format;it=x.has(It)}if(it){let It=P.texture.type,Gt=_.has(It),Lt=Wt.getClearColor(),Ft=Wt.getClearAlpha(),ee=Lt.r,se=Lt.g,_e=Lt.b;Gt?(M[0]=ee,M[1]=se,M[2]=_e,M[3]=Ft,J.clearBufferuiv(J.COLOR,0,M)):(C[0]=ee,C[1]=se,C[2]=_e,C[3]=Ft,J.clearBufferiv(J.COLOR,0,C))}else tt|=J.COLOR_BUFFER_BIT}Z&&(tt|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&J.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),N!==null&&N.dispose(),Wt.dispose(),Ct.dispose(),lt.dispose(),pe.dispose(),ne.dispose(),B.dispose(),yt.dispose(),nt.dispose(),Nt.dispose(),Ut.dispose(),pt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",ko),Mt.removeEventListener("sessionend",Go),En.stop()};function qt(E){E.preventDefault(),Vh("WebGLRenderer: Context Lost."),O=!0}function Bt(){Vh("WebGLRenderer: Context Restored."),O=!1;let E=ae.autoReset,Z=Pt.enabled,rt=Pt.autoUpdate,tt=Pt.needsUpdate,it=Pt.type;ie(),ae.autoReset=E,Pt.enabled=Z,Pt.autoUpdate=rt,Pt.needsUpdate=tt,Pt.type=it}function wt(E){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function fe(E){let Z=E.target;Z.removeEventListener("dispose",fe),Ze(Z)}function Ze(E){He(E),ne.remove(E)}function He(E){let Z=ne.get(E).programs;Z!==void 0&&(Z.forEach(function(rt){pt.releaseProgram(rt)}),(E.isShaderMaterial||E.isNodeMaterial)&&pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,rt,tt,it,It){Z===null&&(Z=_n);let Gt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Lt=Ki(E,Z,rt,tt,it);Rt.setMaterial(tt,Gt);let Ft=rt.index,ee=1;if(tt.wireframe===!0){if(Ft=nt.getWireframeAttribute(rt),Ft===void 0)return;ee=2}let se=rt.drawRange,_e=rt.attributes.position,Xt=se.start*ee,ye=(se.start+se.count)*ee;It!==null&&(Xt=Math.max(Xt,It.start*ee),ye=Math.min(ye,(It.start+It.count)*ee)),Ft!==null?(Xt=Math.max(Xt,0),ye=Math.min(ye,Ft.count)):_e!=null&&(Xt=Math.max(Xt,0),ye=Math.min(ye,_e.count));let We=ye-Xt;if(We<0||We===1/0)return;Nt.setup(it,tt,Lt,rt,Ft);let Oe,De=ot;if(Ft!==null&&(Oe=T.get(Ft),De=_t,De.setIndex(Oe)),it.isMesh)tt.wireframe===!0?(Rt.setLineWidth(tt.wireframeLinewidth*Re()),De.setMode(J.LINES)):De.setMode(J.TRIANGLES);else if(it.isLine){let tn=tt.linewidth;tn===void 0&&(tn=1),Rt.setLineWidth(tn*Re()),it.isLineSegments?De.setMode(J.LINES):it.isLineLoop?De.setMode(J.LINE_LOOP):De.setMode(J.LINE_STRIP)}else it.isPoints?De.setMode(J.POINTS):it.isSprite&&De.setMode(J.TRIANGLES);if(it.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))De.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let tn=it._multiDrawStarts,Ht=it._multiDrawCounts,dn=it._multiDrawCount,Ie=Ft?T.get(Ft).bytesPerElement:1,pi=ne.get(tt).currentProgram.getUniforms();for(let rn=0;rn<dn;rn++)pi.setValue(J,"_gl_DrawID",rn),De.render(tn[rn]/Ie,Ht[rn])}else if(it.isInstancedMesh)De.renderInstances(Xt,We,it.count);else if(rt.isInstancedBufferGeometry){let tn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ht=Math.min(rt.instanceCount,tn);De.renderInstances(Xt,We,Ht)}else De.render(Xt,We)};function Bs(E,Z,rt,tt){D!==null&&E.isNodeMaterial&&D.setObject(tt,E),ve===!0&&ct.setState(E,rt,!1),E.transparent===!0&&E.side===Xe&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,Cn(E,Z,tt),E.side=wi,E.needsUpdate=!0,Cn(E,Z,tt),E.side=Xe):Cn(E,Z,tt)}this.compile=function(E,Z,rt=null){rt===null&&(rt=E),D!==null&&D.renderStart(E,Z,rt),w=lt.get(rt),w.init(Z),S.push(w),rt.traverseVisible(function(it){it.isLight&&it.layers.test(Z.layers)&&(w.pushLight(it),it.castShadow&&w.pushShadow(it))}),E!==rt&&E.traverseVisible(function(it){it.isLight&&it.layers.test(Z.layers)&&(w.pushLight(it),it.castShadow&&w.pushShadow(it))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Ge=this.localClippingEnabled,ve=ct.init(this.clippingPlanes,Ge),ve===!0&&ct.setGlobalState(this.clippingPlanes,Z),D!==null&&Pt.render(w.state.shadowsArray,rt,Z);let tt=new Set;return E.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let It=it.material;if(It)if(Array.isArray(It))for(let Gt=0;Gt<It.length;Gt++){let Lt=It[Gt];Bs(Lt,rt,Z,it),tt.add(Lt)}else Bs(It,rt,Z,it),tt.add(It)}),w=S.pop(),D!==null&&D.renderEnd(),tt},this.compileAsync=function(E,Z,rt=null){let tt=this.compile(E,Z,rt);return new Promise(it=>{function It(){if(tt.forEach(function(Gt){let Ft=ne.get(Gt).currentProgram;(Ft===void 0||Ft.isReady())&&tt.delete(Gt)}),tt.size===0){it(E);return}setTimeout(It,10)}Fe.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ln=null;function zs(E){Ln&&Ln(E)}function ko(){En.stop()}function Go(){En.start()}let En=new Kd;En.setAnimationLoop(zs),typeof self!="undefined"&&En.setContext(self),this.setAnimationLoop=function(E){Ln=E,Mt.setAnimationLoop(E),E===null?En.stop():En.start()},Mt.addEventListener("sessionstart",ko),Mt.addEventListener("sessionend",Go),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;D!==null&&D.renderStart(E,Z);let rt=Mt.enabled===!0&&Mt.isPresenting===!0,tt=N!==null&&(P===null||rt)&&N.begin(A,P);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(Z),Z=Mt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,Z,P),w=lt.get(E,S.length),w.init(Z),w.state.textureUnits=pe.getTextureUnits(),S.push(w),Ce.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Ae.setFromArrayCamera(Z):Zt.setFromProjectionMatrix(Ce,Jn,Z.reversedDepth),Ge=this.localClippingEnabled,ve=ct.init(this.clippingPlanes,Ge),L=Ct.get(E,p.length),L.init(),p.push(L),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Gt=A.xr.getDepthSensingMesh();Gt!==null&&Nn(Gt,Z,-1/0,A.sortObjects)}Nn(E,Z,0,A.sortObjects),L.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&L.sort(Tt,Qt),Tn=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Tn&&Wt.addToRenderList(L,E),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ct.beginShadows();let it=w.state.shadowsArray;if(Pt.render(it,E,Z),ve===!0&&ct.endShadows(),(tt&&N.hasRenderPass())===!1){let Gt=L.opaque,Lt=L.transmissive;if(w.setupLights(),Z.isArrayCamera){let Ft=Z.cameras;if(Lt.length>0)for(let ee=0,se=Ft.length;ee<se;ee++){let _e=Ft[ee];Xn(Gt,Lt,E,_e)}Tn&&Wt.render(E);for(let ee=0,se=Ft.length;ee<se;ee++){let _e=Ft[ee];vs(L,E,_e,_e.viewport)}}else Lt.length>0&&Xn(Gt,Lt,E,Z),Tn&&Wt.render(E),vs(L,E,Z)}P!==null&&z===0&&(pe.updateMultisampleRenderTarget(P),pe.updateRenderTargetMipmap(P)),tt&&N.end(A),E.isScene===!0&&E.onAfterRender(A,E,Z),Nt.resetDefaultState(),U=-1,G=null,S.pop(),S.length>0?(w=S[S.length-1],pe.setTextureUnits(w.state.textureUnits),ve===!0&&ct.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?L=p[p.length-1]:L=null,D!==null&&D.renderEnd()};function Nn(E,Z,rt,tt){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)rt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Gt=Z.isArrayCamera?Ae:Zt;if(!E.frustumCulled||E.intersectsFrustum(Gt)){tt&&Ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ce);let Lt=yt.update(E),Ft=E.material;Ft.visible&&L.push(E,Lt,Ft,rt,Ye.z,null,Z)}}else if(E.isMesh||E.isLine||E.isPoints){let Gt=Z.isArrayCamera?Ae:Zt;if(!E.frustumCulled||E.intersectsFrustum(Gt)){let Lt=yt.update(E),Ft=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ye.copy(E.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ye.copy(Lt.boundingSphere.center)),Ye.applyMatrix4(E.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ft)){let ee=Lt.groups;for(let se=0,_e=ee.length;se<_e;se++){let Xt=ee[se],ye=Ft[Xt.materialIndex];ye&&ye.visible&&L.push(E,Lt,ye,rt,Ye.z,Xt,Z)}}else Ft.visible&&L.push(E,Lt,Ft,rt,Ye.z,null,Z)}}}let It=E.children;for(let Gt=0,Lt=It.length;Gt<Lt;Gt++)Nn(It[Gt],Z,rt,tt)}function vs(E,Z,rt,tt){let{opaque:it,transmissive:It,transparent:Gt}=E;w.setupLightsView(rt),ve===!0&&ct.setGlobalState(A.clippingPlanes,rt),tt&&Rt.viewport(q.copy(tt)),it.length>0&&ks(it,Z,rt),It.length>0&&ks(It,Z,rt),Gt.length>0&&ks(Gt,Z,rt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Xn(E,Z,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[tt.id]===void 0){let Xt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[tt.id]=new gn(1,1,{generateMipmaps:!0,type:Xt?Vn:kn,minFilter:ci,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let It=w.state.transmissionRenderTarget[tt.id],Gt=tt.viewport||q;It.setSize(Gt.z*A.transmissionResolutionScale,Gt.w*A.transmissionResolutionScale);let Lt=A.getRenderTarget(),Ft=A.getActiveCubeFace(),ee=A.getActiveMipmapLevel();A.setRenderTarget(It),A.getClearColor(et),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),Tn&&Wt.render(rt);let se=A.toneMapping;A.toneMapping=Ai;let _e=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),w.setupLightsView(tt),ve===!0&&ct.setGlobalState(A.clippingPlanes,tt),ks(E,rt,tt),pe.updateMultisampleRenderTarget(It),pe.updateRenderTargetMipmap(It),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ye=0,We=Z.length;ye<We;ye++){let Oe=Z[ye],{object:De,geometry:tn,material:Ht,group:dn}=Oe;if(Ht.side===Xe&&De.layers.test(tt.layers)){let Ie=Ht.side;Ht.side=xn,Ht.needsUpdate=!0,Zi(De,rt,tt,tn,Ht,dn),Ht.side=Ie,Ht.needsUpdate=!0,Xt=!0}}Xt===!0&&(pe.updateMultisampleRenderTarget(It),pe.updateRenderTargetMipmap(It))}A.setRenderTarget(Lt,Ft,ee),A.setClearColor(et,ft),_e!==void 0&&(tt.viewport=_e),A.toneMapping=se}function ks(E,Z,rt){let tt=Z.isScene===!0?Z.overrideMaterial:null;for(let it=0,It=E.length;it<It;it++){let Gt=E[it],{object:Lt,geometry:Ft,group:ee}=Gt,se=Gt.material;se.allowOverride===!0&&tt!==null&&(se=tt),Lt.layers.test(rt.layers)&&Zi(Lt,Z,rt,Ft,se,ee)}}function Zi(E,Z,rt,tt,it,It){D!==null&&it.isNodeMaterial&&D.setObject(E,it),E.onBeforeRender(A,Z,rt,tt,it,It),E.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),it.onBeforeRender(A,Z,rt,tt,E,It),it.transparent===!0&&it.side===Xe&&it.forceSinglePass===!1?(it.side=xn,it.needsUpdate=!0,A.renderBufferDirect(rt,Z,tt,it,E,It),it.side=wi,it.needsUpdate=!0,A.renderBufferDirect(rt,Z,tt,it,E,It),it.side=Xe):A.renderBufferDirect(rt,Z,tt,it,E,It),E.onAfterRender(A,Z,rt,tt,it,It)}function Gs(E){let Z=0;for(let rt of E)rt.texture!==null&&Z++;return Z}function Cn(E,Z,rt){Z.isScene!==!0&&(Z=_n);let tt=ne.get(E),it=w.state.lights,It=w.state.shadowsArray,Gt=it.state.version,Lt=pt.getParameters(E,it.state,It,Z,rt,w.state.lightProbeGridArray),Ft=pt.getProgramCacheKey(Lt),ee=tt.programs;tt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Z.environment:null,tt.fog=Z.fog;let se=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;tt.envMap=B.get(E.envMap||tt.environment,se),tt.envMapRotation=tt.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,ee===void 0&&(E.addEventListener("dispose",fe),ee=new Map,tt.programs=ee,tt.programVariants=new Map);let _e=ee.get(Ft);if(_e!==void 0){if(tt.currentProgram===_e&&tt.lightsStateVersion===Gt)return Vs(E,Lt),_e}else Lt.uniforms=pt.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,rt,Lt),E.onBeforeCompile(Lt,A),_e=pt.acquireProgram(Lt,Ft),ee.set(Ft,_e),tt.uniforms=Lt.uniforms;let Xt=tt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xt.clippingPlanes=ct.uniform),Vs(E,Lt),tt.needsLights=Rn(E),tt.lightsStateVersion=Gt,tt.needsLights&&(Xt.ambientLightColor.value=it.state.ambient,Xt.sunLights.value=it.state.sun,Xt.sunLightShadows.value=it.state.sunShadow,Xt.directionalLights.value=it.state.directional,Xt.directionalLightShadows.value=it.state.directionalShadow,Xt.spotLights.value=it.state.spot,Xt.spotLightShadows.value=it.state.spotShadow,Xt.rectAreaLights.value=it.state.rectArea,Xt.ltc_1.value=it.state.rectAreaLTC1,Xt.ltc_2.value=it.state.rectAreaLTC2,Xt.pointLights.value=it.state.point,Xt.pointLightShadows.value=it.state.pointShadow,Xt.hemisphereLights.value=it.state.hemi,Xt.sunShadowMatrix.value=it.state.sunShadowMatrix,Xt.sunShadowCascade.value=it.state.sunShadowCascade,Xt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Xt.spotLightMatrix.value=it.state.spotLightMatrix,Xt.spotLightMap.value=it.state.spotLightMap,Xt.pointShadowMatrix.value=it.state.pointShadowMatrix),tt.numLightProbeGrids=Gs(w.state.lightProbeGridArray),tt.currentProgram=_e,tt.uniformsList=null,_e}function jn(E,Z,rt,tt,it){let It=ne.get(E),Gt=It.currentProgram.id+","+tt+","+it,Lt=It.programVariants.get(Gt);return Lt===void 0?(Lt=Cn(E,Z,rt),It.programVariants.set(Gt,Lt)):(It.currentProgram=Lt,It.uniformsList=null,It.outputColorSpace=tt,It.toneMapping=it),Lt}function Ji(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=Ar.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function Vs(E,Z){let rt=ne.get(E);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function Ki(E,Z,rt,tt,it){Z.isScene!==!0&&(Z=_n),pe.resetTextureUnits();let It=Z.fog,Gt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?Z.environment:null,Lt=P===null?A.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:be.workingColorSpace,Ft=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,ee=B.get(tt.envMap||Gt,Ft),se=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,_e=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Xt=!!rt.morphAttributes.position,ye=!!rt.morphAttributes.normal,We=!!rt.morphAttributes.color,Oe=Ai;tt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Oe=A.toneMapping);let De=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,tn=De!==void 0?De.length:0,Ht=ne.get(tt),dn=w.state.lights;if(ve===!0&&(Ge===!0||E!==G)){let Be=E===G&&tt.id===U;ct.setState(tt,E,Be)}let Ie=!1,pi=!1;tt.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==dn.state.version||it.isBatchedMesh&&Ht.batching===!1||!it.isBatchedMesh&&Ht.batching===!0||it.isBatchedMesh&&Ht.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Ht.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Ht.instancing===!1||!it.isInstancedMesh&&Ht.instancing===!0||it.isSkinnedMesh&&Ht.skinning===!1||!it.isSkinnedMesh&&Ht.skinning===!0||it.isInstancedMesh&&Ht.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ht.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Ht.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Ht.instancingMorph===!1&&it.morphTexture!==null||Ht.envMap!==ee||tt.fog===!0&&Ht.fog!==It||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ct.numPlanes||Ht.numIntersection!==ct.numIntersection)||Ht.vertexAlphas!==se||Ht.vertexTangents!==_e||Ht.morphTargets!==Xt||Ht.morphNormals!==ye||Ht.morphColors!==We||Ht.morphTargetsCount!==tn||Ht.numLightProbeGrids!==Gs(w.state.lightProbeGridArray)?Ie=!0:(Ht.outputColorSpace!==Lt||Ht.toneMapping!==Oe)&&(pi=!0):(Ie=!0,Ht.__version=tt.version);let rn=Ht.currentProgram;(Ie===!0||pi===!0)&&(rn=pi===!0?jn(tt,Z,it,Lt,Oe):Cn(tt,Z,it),D&&tt.isNodeMaterial&&D.onUpdateProgram(tt,rn,Ht));let $i=!1,mi=!1,Ni=!1,Pe=rn.getUniforms(),Je=Ht.uniforms;if(Rt.useProgram(rn.program)&&($i=!0,mi=!0,Ni=!0),tt.id!==U&&(U=tt.id,mi=!0),$i||G!==E){Rt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pe.setValue(J,"projectionMatrix",E.projectionMatrix),Pe.setValue(J,"viewMatrix",E.matrixWorldInverse);let en=Pe.map.cameraPosition;en!==void 0&&en.setValue(J,sn.setFromMatrixPosition(E.matrixWorld)),Ve.logarithmicDepthBuffer&&Pe.setValue(J,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Pe.setValue(J,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,mi=!0,Ni=!0)}if(Ht.needsLights&&(dn.state.sunShadowMap.length>0&&Pe.setValue(J,"sunShadowMap",dn.state.sunShadowMap,pe),dn.state.directionalShadowMap.length>0&&Pe.setValue(J,"directionalShadowMap",dn.state.directionalShadowMap,pe),dn.state.spotShadowMap.length>0&&Pe.setValue(J,"spotShadowMap",dn.state.spotShadowMap,pe),dn.state.pointShadowMap.length>0&&Pe.setValue(J,"pointShadowMap",dn.state.pointShadowMap,pe)),it.isSkinnedMesh){Pe.setOptional(J,it,"bindMatrix"),Pe.setOptional(J,it,"bindMatrixInverse");let Be=it.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Pe.setValue(J,"boneTexture",Be.boneTexture,pe))}it.isBatchedMesh&&(Pe.setOptional(J,it,"batchingTexture"),Pe.setValue(J,"batchingTexture",it._matricesTexture,pe),Pe.setOptional(J,it,"batchingIdTexture"),Pe.setValue(J,"batchingIdTexture",it._indirectTexture,pe),Pe.setOptional(J,it,"batchingColorTexture"),it._colorsTexture!==null&&Pe.setValue(J,"batchingColorTexture",it._colorsTexture,pe));let Mn=rt.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&W.update(it,rt,rn),(mi||Ht.receiveShadow!==it.receiveShadow)&&(Ht.receiveShadow=it.receiveShadow,Pe.setValue(J,"receiveShadow",it.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&Z.environment!==null&&(Je.envMapIntensity.value=Z.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Z_()),mi){if(Pe.setValue(J,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&Ii(Je,Ni),It&&tt.fog===!0&&Et.refreshFogUniforms(Je,It),Et.refreshMaterialUniforms(Je,tt,ut,mt,w.state.transmissionRenderTarget[E.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Be=y,en=0;for(let an of w.state.lightProbeGridArray)an.texture!==null&&(Be.textures[en]=an.texture,Be.min[en]=an.boundingBox.min,Be.max[en]=an.boundingBox.max,Be.resolution[en]=an.resolution,Be.intensity[en]=an.intensity,en++);for(let an in Be)Be[an].length=en;Je.probesSH.value=Be.textures,Je.probesMin.value=Be.min,Je.probesMax.value=Be.max,Je.probesResolution.value=Be.resolution,Je.probesIntensity.value=Be.intensity}Ar.upload(J,Ji(Ht),Je,pe)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ar.upload(J,Ji(Ht),Je,pe),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Pe.setValue(J,"center",it.center),Pe.setValue(J,"modelViewMatrix",it.modelViewMatrix),Pe.setValue(J,"normalMatrix",it.normalMatrix),Pe.setValue(J,"modelMatrix",it.matrixWorld),tt.uniformsGroups!==void 0){let Be=tt.uniformsGroups;for(let en=0,an=Be.length;en<an;en++){let Vo=Be[en];Ut.update(Vo,rn),Ut.bind(Vo,rn)}}return rn}function Ii(E,Z){E.ambientLightColor.needsUpdate=Z,E.sunLights.needsUpdate=Z,E.sunLightShadows.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function Rn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,Z,rt){let tt=ne.get(E);tt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ne.get(E.texture).__webglTexture=Z,ne.get(E.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Z){let rt=ne.get(E);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,rt=0){P=E,V=Z,z=rt;let tt=null,it=!1,It=!1;if(E){let Lt=ne.get(E);if(Lt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(J.FRAMEBUFFER,Lt.__webglFramebuffer),q.copy(E.viewport),at.copy(E.scissor),h=E.scissorTest,Rt.viewport(q),Rt.scissor(at),Rt.setScissorTest(h),U=-1;return}else if(Lt.__webglFramebuffer===void 0)pe.setupRenderTarget(E);else if(Lt.__hasExternalTextures)pe.rebindTextures(E,ne.get(E.texture).__webglTexture,ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let se=E.depthTexture;if(Lt.__boundDepthTexture!==se){if(se!==null&&ne.has(se)&&(E.width!==se.image.width||E.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(It=!0);let ee=ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ee[Z])?tt=ee[Z][rt]:tt=ee[Z],it=!0):E.samples>0&&pe.useMultisampledRTT(E)===!1?tt=ne.get(E).__webglMultisampledFramebuffer:Array.isArray(ee)?tt=ee[rt]:tt=ee,q.copy(E.viewport),at.copy(E.scissor),h=E.scissorTest}else q.copy(St).multiplyScalar(ut).round(),at.copy(jt).multiplyScalar(ut).round(),h=de;if(rt!==0&&(tt=F),Rt.bindFramebuffer(J.FRAMEBUFFER,tt)&&Rt.drawBuffers(E,tt),Rt.viewport(q),Rt.scissor(at),Rt.setScissorTest(h),it){let Lt=ne.get(E.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Lt.__webglTexture,rt)}else if(It){let Lt=Z;for(let Ft=0;Ft<E.textures.length;Ft++){let ee=ne.get(E.textures[Ft]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Ft,ee.__webglTexture,rt,Lt)}}else if(E!==null&&rt!==0){let Lt=ne.get(E.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Lt.__webglTexture,rt)}U=-1};function Li(E){let Z=ne.get(E);return(Z.__readFormat!==E.format||Z.__readType!==E.type)&&(Z.__readFormat=E.format,Z.__readType=E.type,Z.__formatReadable=Ve.textureFormatReadable(E.format),Z.__typeReadable=Ve.textureTypeReadable(E.type)),Z}this.readRenderTargetPixels=function(E,Z,rt,tt,it,It,Gt,Lt=0){if(!(E&&E.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let ee=Rt.getBoundFramebuffer(J.READ_FRAMEBUFFER);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,Ft);try{let se=E.textures[Lt],_e=se.format,Xt=se.type;E.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Lt);let ye=Li(se);if(ye.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-tt&&rt>=0&&rt<=E.height-it&&J.readPixels(Z,rt,tt,it,At.convert(_e),At.convert(Xt),It)}finally{Rt.bindFramebuffer(J.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(E,Z,rt,tt,it,It,Gt,Lt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(Z>=0&&Z<=E.width-tt&&rt>=0&&rt<=E.height-it){let ee=Rt.getBoundFramebuffer(J.READ_FRAMEBUFFER);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,Ft);let se=E.textures[Lt],_e=se.format,Xt=se.type;E.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Lt);let ye=Li(se);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,We),J.bufferData(J.PIXEL_PACK_BUFFER,It.byteLength,J.STREAM_READ),J.readPixels(Z,rt,tt,it,At.convert(_e),At.convert(Xt),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(J.READ_FRAMEBUFFER,ee);let Oe=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await _d(J,Oe,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,We),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,It),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(We),J.deleteSync(Oe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Z=null,rt=0){let tt=Math.pow(2,-rt),it=Math.floor(E.image.width*tt),It=Math.floor(E.image.height*tt),Gt=Z!==null?Z.x:0,Lt=Z!==null?Z.y:0;pe.setTexture2D(E,0),Rt.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,rt,0,0,Gt,Lt,it,It),Rt.unbindTexture()},this.copyTextureToTexture=function(E,Z,rt=null,tt=null,it=0,It=0){let Gt,Lt,Ft,ee,se,_e,Xt,ye,We,Oe=E.isCompressedTexture?E.mipmaps[It]:E.image;if(rt!==null)Gt=rt.max.x-rt.min.x,Lt=rt.max.y-rt.min.y,Ft=rt.isBox3?rt.max.z-rt.min.z:1,ee=rt.min.x,se=rt.min.y,_e=rt.isBox3?rt.min.z:0;else{let Pe=Math.pow(2,-it);Gt=Math.floor(E.width*Pe),Lt=Math.floor(E.height*Pe),E.isDataArrayTexture?Ft=Oe.depth:E.isData3DTexture?Ft=Math.floor(Oe.depth*Pe):Ft=1,ee=0,se=0,_e=0}tt!==null?(Xt=tt.x,ye=tt.y,We=tt.z):(Xt=0,ye=0,We=0);let De=At.convert(Z.format),tn=At.convert(Z.type),Ht;Z.isData3DTexture?(pe.setTexture3D(Z,0),Ht=J.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(pe.setTexture2DArray(Z,0),Ht=J.TEXTURE_2D_ARRAY):(pe.setTexture2D(Z,0),Ht=J.TEXTURE_2D),Rt.activeTexture(J.TEXTURE0),Rt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,Z.flipY),Rt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Rt.pixelStorei(J.UNPACK_ALIGNMENT,Z.unpackAlignment);let dn=Rt.getParameter(J.UNPACK_ROW_LENGTH),Ie=Rt.getParameter(J.UNPACK_IMAGE_HEIGHT),pi=Rt.getParameter(J.UNPACK_SKIP_PIXELS),rn=Rt.getParameter(J.UNPACK_SKIP_ROWS),$i=Rt.getParameter(J.UNPACK_SKIP_IMAGES);Rt.pixelStorei(J.UNPACK_ROW_LENGTH,Oe.width),Rt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Oe.height),Rt.pixelStorei(J.UNPACK_SKIP_PIXELS,ee),Rt.pixelStorei(J.UNPACK_SKIP_ROWS,se),Rt.pixelStorei(J.UNPACK_SKIP_IMAGES,_e);let mi=E.isDataArrayTexture||E.isData3DTexture,Ni=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isDepthTexture){let Pe=ne.get(E),Je=ne.get(Z),Mn=ne.get(Pe.__renderTarget),Be=ne.get(Je.__renderTarget);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let en=0;en<Ft;en++)mi&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ne.get(E).__webglTexture,it,_e+en),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ne.get(Z).__webglTexture,It,We+en)),J.blitFramebuffer(ee,se,ee+Gt,se+Lt,Xt,ye,Xt+Gt,ye+Lt,J.DEPTH_BUFFER_BIT,J.NEAREST);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(it!==0||E.isRenderTargetTexture||ne.has(E)){let Pe=ne.get(E),Je=ne.get(Z);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,I),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,k);for(let Mn=0;Mn<Ft;Mn++)mi?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Pe.__webglTexture,it,_e+Mn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Pe.__webglTexture,it),Ni?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Je.__webglTexture,It,We+Mn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Je.__webglTexture,It),it!==0?J.blitFramebuffer(ee,se,ee+Gt,se+Lt,Xt,ye,Xt+Gt,ye+Lt,J.COLOR_BUFFER_BIT,J.NEAREST):Ni?J.copyTexSubImage3D(Ht,It,Xt,ye,We+Mn,ee,se,Gt,Lt):J.copyTexSubImage2D(Ht,It,Xt,ye,ee,se,Gt,Lt);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ni?E.isDataTexture||E.isData3DTexture?J.texSubImage3D(Ht,It,Xt,ye,We,Gt,Lt,Ft,De,tn,Oe.data):Z.isCompressedArrayTexture?J.compressedTexSubImage3D(Ht,It,Xt,ye,We,Oe.width,Oe.height,Ft,De,Oe.data):J.texSubImage3D(Ht,It,Xt,ye,We,Gt,Lt,Ft,De,tn,Oe):E.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,It,Xt,ye,Gt,Lt,De,tn,Oe.data):E.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,It,Xt,ye,Oe.width,Oe.height,De,Oe.data):J.texSubImage2D(J.TEXTURE_2D,It,Xt,ye,Gt,Lt,De,tn,Oe);Rt.pixelStorei(J.UNPACK_ROW_LENGTH,dn),Rt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ie),Rt.pixelStorei(J.UNPACK_SKIP_PIXELS,pi),Rt.pixelStorei(J.UNPACK_SKIP_ROWS,rn),Rt.pixelStorei(J.UNPACK_SKIP_IMAGES,$i),It===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&J.generateMipmap(Ht),Rt.unbindTexture()},this.initRenderTarget=function(E){ne.get(E).__webglFramebuffer===void 0&&pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?pe.setTextureCube(E,0):E.isData3DTexture?pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?pe.setTexture2DArray(E,0):pe.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){V=0,z=0,P=null,Rt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Xi=Math.PI*2,ue=500,on=60,vn=12,ds=Math.ceil((ue+on*2)/vn),uc=ue+on*2,hc=(()=>{let i=Math.hypot(-.08,1,.98);return{x:-.08/i,y:1/i,z:.98/i}})(),fc=-hc.x/hc.y,dc=hc.z/hc.y,Kt=(i,t,e)=>Math.max(t,Math.min(e,i)),Yi=(i,t,e=0,n=0)=>{let s=[],r=0,o=0;for(;t+1<i.length;t+=2)r+=i[t],o+=i[t+1],s.push([r/10+e,o/10+n]);return s},Qe=i=>{let t=parseInt(i.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]};function ps(i){let t=0,e=[0];for(let n=1;n<i.length;n++)t+=Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1]),e.push(t);return e}function Ri(i,t,e){let n=1,s=i.length-1;for(;n<s;){let f=n+s>>1;t[f]<e?n=f+1:s=f}let r=n,o=t[r]-t[r-1]||1,a=(e-t[r-1])/o,l=i[r-1],c=i[r];return[l[0]+(c[0]-l[0])*a,l[1]+(c[1]-l[1])*a,(c[0]-l[0])/o,(c[1]-l[1])/o]}function Bo(i,t){let e=1e9;for(let n=1;n<t.length;n++){let s=t[n-1][0],r=t[n-1][1],o=t[n][0]-s,a=t[n][1]-r,l=o*o+a*a||1,c=Kt(((i[0]-s)*o+(i[1]-r)*a)/l,0,1),f=Math.hypot(s+o*c-i[0],r+a*c-i[1]);f<e&&(e=f)}return e}function ms(i,t){let e=ps(i),n=e[e.length-1],s=Math.max(1,Math.round(n/t)),r=[];for(let o=0;o<=s;o++){let a=Ri(i,e,n*o/s);r.push([a[0],a[1],n*o/s])}return r}function zo(i,t){return i.map((e,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],o=Math.hypot(r[0]-s[0],r[1]-s[1])||1;return[e[0]-(r[1]-s[1])/o*t,e[1]+(r[0]-s[0])/o*t,e[2]||0]})}var Cr=(i,t,e,n)=>t>i[0]-n&&t<i[2]+n&&e>i[1]-n&&e<i[3]+n,pc=i=>{let t=[1e9,1e9,-1e9,-1e9];for(let e of i)t[0]=Math.min(t[0],e[0]),t[1]=Math.min(t[1],e[1]),t[2]=Math.max(t[2],e[0]),t[3]=Math.max(t[3],e[1]);return t},J_={c:1,cc:1},fi=class{constructor(t){this.sz=t,this.d={};for(let e in t)this.d[e]=[];this.i=[],this.n=0}v(t){for(let e in this.sz){let n=t[e];if(this.sz[e]===1)this.d[e].push(n);else for(let s=0;s<this.sz[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}out(){let t={n:this.n,at:{}};for(let e in this.sz){let n=this.d[e];if(J_[e]){let s=this.sz[e],r=new Uint8Array(this.n*4);for(let o=0;o<this.n;o++)for(let a=0;a<s;a++)r[o*4+a]=Math.round(Kt(n[o*s+a],0,1)*255);t.at[e]=[r,4,1]}else t.at[e]=[new Float32Array(n),this.sz[e],0]}return t.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),t}};function Rr(i,t,e,n,s,r,o,a,l,c=0){let f=Math.cos(s),v=Math.sin(s),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(u=>[t+f*u[0]*r/2-v*u[1]*o/2,e+v*u[0]*r/2+f*u[1]*o/2]);for(let u=0;u<4;u++){let m=d[u],b=d[(u+1)%4],x=Math.hypot(b[0]-m[0],b[1]-m[1]),_=[(b[1]-m[1])/x,0,(b[0]-m[0])/x],M=[[m,n],[b,n],[b,n+a],[m,n+a]].map(C=>i.v({position:[C[0][0],C[1],-C[0][1]],normal:_,c:l,e:c}));i.quad(...M)}i.quad(...d.map(u=>i.v({position:[u[0],n+a,-u[1]],normal:[0,1,0],c:l,e:c})))}var mc={on:!1,all:[]},ap=()=>{mc.on=!0;for(let i of mc.all)i.defines.LITE=1},Hn=function(i){let t=n=>n.replace(/\/\/[^\n]*/g,"");i.vertexShader=t(i.vertexShader),i.fragmentShader=t(i.fragmentShader);let e=new cn(i);return mc.on?e.defines.LITE=1:mc.all.push(e),e},Fs=new $(-.08,1,.98).normalize(),oe={uN:{value:0},uSun:{value:Fs},uFog:{value:new xe("#cdd9e2")},uFogR:{value:new Vt(240,620)},uCar:{value:new $},uDir:{value:new Vt(1,0)},uTime:{value:0},uBrake:{value:0},uSpot:{value:new Te(0,0,10,1)},uPho:{value:0},uLow:{value:0},uPh:{value:null},uPf:{value:null},uPm:{value:new Te},uPn:{value:new Te},uPc:{value:new Te(0,0,1,1)},uS0:{value:null},uS1:{value:null},uA0:{value:null},uSc:{value:new Te(0,0,1,0)},uSd:{value:new Te(0,0,1,0)},uSe:{value:new Te(0,1,1,0)},uCut:{value:0}},Wn=`
precision highp float;
uniform float uN; uniform vec3 uSun; uniform vec3 uFog; uniform vec2 uFogR; uniform vec3 uCar; uniform vec2 uDir; uniform float uTime; uniform float uBrake; uniform float uCut; uniform vec4 uSpot;
uniform sampler2D uS0; uniform sampler2D uS1; uniform sampler2D uA0; uniform vec4 uSc; uniform vec4 uSd; uniform vec4 uSe;
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float vn3(vec3 p){ float i=floor(p.z),f=p.z-i; f=f*f*(3.-2.*f); return mix(vn(p.xy+i*37.7),vn(p.xy+(i+1.)*37.7),f); }
float beamC(vec3 w){ vec2 v=w.xz-uCar.xz; float l=length(v); float c=dot(v,uDir)/max(l,.01); return uN*smoothstep(.80,.97,c)*smoothstep(46.,5.,l)*smoothstep(1.2,3.5,l)*smoothstep(7.,1.,w.y-uCar.y)*smoothstep(-3.,-1.4,w.y-uCar.y); }
float beam(vec3 w){ if(uSpot.w<0.) return beamC(w); float l=length(w.xz-uSpot.xy); return uN*uSpot.w*smoothstep(uSpot.z,uSpot.z*.55,l)*step(w.y,uCar.y+1.); }
vec3 light(vec3 c, vec3 w){ vec3 n=c*vec3(.17,.20,.30); return mix(c,n,uN)+c*vec3(1.,.93,.78)*beam(w)*.95; }
void cut(vec3 w){ if(uCut<.5) return; vec3 a=uCar+vec3(0.,1.,0.)-cameraPosition; float L=length(a); a/=L; vec3 v=w-cameraPosition; float t=dot(v,a); if(t>L-1.5) return; float d=length(v-a*t); float k=1.-smoothstep(4.,9.,d); if(k>.98||k>h21(floor(gl_FragCoord.xy))*.999+.001) discard; }
// \u4ED5\u4E0A\u3052\uFF1A\u9060\u304F\u307B\u3069\u7A7A\u306E\u8272\u3078\u3002\u5168\u4F53\u306E\u660E\u6697\u3092\u5C11\u3057\u3060\u3051\u5F37\u3081\u308B
vec3 fog(vec3 c, vec3 w){ float d=distance(w,cameraPosition); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.14); c=clamp(c*1.03,0.,1.); c=mix(c,c*c*(3.-2.*c),.16); float f=max(smoothstep(uFogR.x,uFogR.y,d),.16*(1.-exp(-d/700.))); return mix(c,uFog,f); }
// \u5F71\u306E\u7D75\u3092\u8AAD\u3080\u3002b = \u81EA\u5206\u306E\u9762\u3092\u5F71\u3068\u6570\u3048\u306A\u3044\u305F\u3081\u306E\u4F59\u88D5\u30021 = \u65E5\u306A\u305F\u30010 = \u65E5\u304B\u3052
vec2 sUV(vec2 q, vec4 c){ vec2 r=q-c.xy; return vec2(dot(r,vec2(-uSe.y,uSe.x)),dot(r,uSe.xy))*c.z+.5; }
float sunAt(vec3 P, float b){ P.xz+=uSe.xy*.42; b+=.42*uSe.z; // \u592A\u967D\u306E\u5074\u3078\u5C11\u3057\u305A\u3089\u3057\u3066\u8AAD\u3080\uFF08\u65E5\u306E\u5F53\u305F\u308B\u58C1\u306E\u304D\u308F\u306B\u3001\u81EA\u5206\u306E\u5F62\u306E\u304E\u3056\u304E\u3056\u304C\u51FA\u306A\u3044\u3088\u3046\u306B\uFF09
  vec2 u=sUV(P.xz,uSc), m=min(u,1.-u); float k=uSc.w*smoothstep(.0,.05,m.x)*smoothstep(.0,.05,u.y)*smoothstep(.10,.18,1.-u.y), a=1., f=1.;
  if(k<.99&&uSd.w>.5){ vec2 v=sUV(P.xz,uSd), e=min(v,1.-v); f=mix(1.,1.-smoothstep(-.4,1.4,texture2D(uS1,v).r-P.y-b-.5),step(0.,min(e.x,e.y))); }
  if(k>.01){ float z=P.y+b, o=uSe.w, x=u.x/o-.5, i=floor(x), c=x-i; // \u592A\u967D\u3068\u5E73\u884C\u306B\u8FD1\u3044\u58C1\u306E\u304D\u308F\u3084\u96FB\u67F1\u306E\u5F71\u304C\u3001\u304E\u3056\u304E\u3056\u30FB\u3057\u307E\u6A21\u69D8\u306B\u306A\u3089\u306A\u3044\u3088\u3046\u306B\u3001\u6A2A\u306B\u4E26\u3093\u3060\u5217\u3092\u306A\u3081\u3089\u304B\u306B\u6DF7\u305C\u308B
    #define SC(n) smoothstep(-.10,.28,texture2D(uS0,vec2((i+n)*o,u.y)).r-z)
    #ifdef LITE
    a=1.-mix(SC(.5),SC(1.5),c);
    #else
    a=1.-(SC(-.5)*(1.-c)+SC(.5)+SC(1.5)+SC(2.5)*c)/3.;
    #endif
  }
  return mix(f,a,k); }
// \u307E\u308F\u308A\u306E\u5EFA\u7269\u306B\u56F2\u307E\u308C\u3066\u6697\u304F\u306A\u308B\u5EA6\u5408\u3044\u30021 = \u958B\u3051\u3066\u3044\u308B
float aoAt(vec3 P){ vec2 u=sUV(P.xz,uSc), m=min(u,1.-u); float k=uSc.w*smoothstep(0.,.05,min(m.x,m.y)); if(k<.01) return 1.; float h=texture2D(uA0,u).r-P.y; return 1.-k*.50*smoothstep(-.5,7.5,h); }
// \u9762\u306B\u5F53\u305F\u308B\u5149\u3002s = \u592A\u967D\uFF08\u9762\u306E\u50BE\u304D\u3068\u5F71\u3092\u304B\u3051\u305F\u3082\u306E\uFF09\u3001a = \u7A7A\u3068\u7167\u308A\u8FD4\u3057\u3002\u3082\u3068\u306E\u8272\u306B\u639B\u3051\u308B
vec3 E(float s, float a){ return sqrt(vec3(.95,.91,.85)*s+vec3(.300,.312,.332)*a); }
vec3 EW(float s, float a){ return sqrt(vec3(.93,.895,.84)*s+vec3(.445,.448,.450)*a); }
`,gc=`uniform sampler2D uPh; uniform sampler2D uPf; uniform vec4 uPm; uniform vec4 uPn; uniform vec4 uPc; uniform float uPho; uniform float uLow;
vec3 gr(vec3 c){ c=max((c-vec3(.045,.055,.070))*1.075,0.); float l=dot(c,vec3(.3,.59,.11)); return mix(vec3(l)*vec3(.99,1.,1.015),c,mix(.28,1.05,smoothstep(.20,.52,l))); } // \u3046\u3059\u3044\u767D\u3055\uFF08\u3082\u3084\uFF09\u3092\u5F15\u304D\u3001\u65E5\u304B\u3052\u306E\u9752\u307F\u3092\u5F31\u3081\u308B
vec4 phN(vec2 q){ vec4 t=texture2D(uPh,vec2(q.x*uPm.x+uPm.y,q.y*uPm.z+uPm.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.z*.84,uPc.z*.97,distance(q,uPc.xy)))); }
vec4 phF(vec2 q){ vec4 t=texture2D(uPf,vec2(q.x*uPn.x+uPn.y,q.y*uPn.z+uPn.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.w*.86,uPc.w*.98,distance(q,uPc.xy)))); }
// \u8FD1\u304F\u306E\u5199\u771F\u3002\u8272\u306F\u5C11\u3057\u306A\u3089\u3057\u305F\u7D75\u304B\u3089\u3001\u660E\u308B\u3055\u306F\u3082\u3068\u306E\u7D75\u304B\u3089\u53D6\u308B\uFF08\u5727\u7E2E\u306B\u3088\u308B\u8272\u306E\u306B\u3058\u307F\u3092\u6D88\u3059\uFF09\u3002\u8F2A\u90ED\u306F\u8EFD\u304F\u7ACB\u3066\u308B\u30021\u70B9\u306F\u7D040.48m
float lodN(float px){ return max(log2(px*2.064),0.); }
vec3 phL(vec2 q, float lod){ vec4 t=textureLod(uPh,vec2(q.x*uPm.x+uPm.y,q.y*uPm.z+uPm.w),lod); return t.rgb/max(t.a,.004); }
vec4 phS(vec2 q, float d, float px){ vec4 c=phN(q); if(c.a>.01){ vec3 b=phL(q,lodN(px)+1.5); float l=dot(c.rgb-b,vec3(.3,.59,.11)), k=smoothstep(260.,120.,d); c.rgb=mix(c.rgb,b+l*(1.+.45*k),.8); } c.rgb=gr(c.rgb); return c; }
// \u8DB3\u3082\u3068\uFF1A\u5199\u771F\u306E1\u70B9\uFF08\u7D040.5m\uFF09\u304C\u5927\u304D\u304F\u898B\u3048\u308B\u8FD1\u3055\u3067\u306F\u3001\u306A\u3089\u3057\u305F\u8272\u3060\u3051\u3092\u4F7F\u3044\u3001\u6A21\u69D8\u306F\u8A08\u7B97\u3067\u8DB3\u3059
vec4 phB(vec2 q, float d, float px){ vec4 s=phS(q,d,px); float k=smoothstep(34.,10.,d); if(k>.01&&s.a>.01){ vec3 b=gr(phL(q,2.7)); float l=dot(b,vec3(.3,.59,.11)); s.rgb=mix(s.rgb,mix(vec3(l),b,.75),k); } return s; }
vec4 phG(vec2 q){ vec4 c=phF(q); c.rgb=gr(c.rgb); return c; }
// \u8A08\u7B97\u3057\u305F\u5F71\u3092\u5199\u771F\u306B\u91CD\u306D\u308B\u3002\u5199\u771F\u306B\u3082\u3046\u5199\u3063\u3066\u3044\u308B\u5F71\u306F\u3001\u4E8C\u91CD\u306B\u6697\u304F\u3057\u306A\u3044
vec3 sh2(vec3 c, float s){ float l=dot(c,vec3(.3,.59,.11)), t=min(l,.30+.30*max(l-.30,0.)); return c*mix(vec3(t/max(l,.01)),vec3(1.),s); }
// \u5199\u771F\u306E1\u70B9\u3088\u308A\u7D30\u304B\u3044\u6A21\u69D8\u3002\u8272\u304B\u3089\u3001\u8217\u88C5\u30FB\u7DD1\u30FB\u305D\u306E\u307B\u304B\u3092\u898B\u5206\u3051\u308B\u3002px = \u753B\u9762\u306E1\u70B9\u304C\u4F55m\u304B
vec3 fine(vec3 c, vec2 q, float px){ float l=dot(c,vec3(.3,.59,.11)), g=smoothstep(.015,.06,c.g-max(c.r,c.b)), n0=vn(q*.9)-.5, n1=vn(q*2.3)-.5, n2=vn(q*7.)-.5, n3=vn(q*21.)-.5, n4=h21(floor(q*46.))-.5; float a1=1.-smoothstep(.12,.45,px), a2=1.-smoothstep(.04,.15,px), a3=1.-smoothstep(.014,.05,px), a4=1.-smoothstep(.006,.022,px);
  float r=(n0*.05+n1*.08)*a1+n2*.13*a2+n3*.15*a3+n4*.10*a4, v=n1*.45*a1+n2*.75*a2+n3*.55*a3; c*=1.+mix(r,v,g); float w=smoothstep(.80,1.,l)*a1; return c*(1.-.10*w); }
`,lp=new Hn({uniforms:oe,depthTest:!1,depthWrite:!1,side:Xe,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Wn+gc+`varying vec3 vP;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), px=max(fwidth(q.x),fwidth(q.y)); vec3 c=vec3(.66,.65,.61); c*=.92+.16*vn(q*.35); float s=sunAt(vP,0.); c*=E(.714*s*(1.-uN),1.);
    vec4 f=phG(q), n=phB(q,d,px); vec3 h=f.rgb; h=mix(h,n.rgb,n.a); h=fine(h,q,px); h=sh2(h,mix(1.,s,(1.-uN)*.92)); c=mix(c,h,max(f.a,n.a)); gl_FragColor=vec4(fog(light(c,vP),vP),1.); }`}),cp=new Hn({uniforms:oe,depthTest:!1,depthWrite:!1,side:Xe,transparent:!1,blending:wo,blendSrc:Mr,blendDst:Sr,blendSrcAlpha:Ao,blendDstAlpha:To,vertexShader:`attribute vec3 c; attribute float t; attribute float k; varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
  void main(){ vC=c; vT=t; vK=k; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Wn+gc+`varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); vec2 q=vP.xz; float a=1.;
    if(uPho>.01&&(vK<.5||vK>1.5)){ float v=max(phN(q).a,phF(q).a); a=vK<.5?mix(1.,uLow*(1.-smoothstep(28.,72.,d)),v):1.-v; if(a<.004) discard; }
    float px=max(fwidth(q.x),fwidth(q.y)), a1=1.-smoothstep(.10,.40,px), a2=1.-smoothstep(.03,.10,px), a3=1.-smoothstep(.005,.022,px);
    float n0=vn(q*.22), n1=vn(q*1.9), n2=vn(q*8.), n3=h21(floor(q*55.));
    if(vT<.5){ c*=.90+.14*vn(q*.35)+.08*(n1-.5)*a1+.12*(n2-.5)*a2+.12*(n3-.5)*a3; }
    else if(vT<1.5){ c=c*1.10*(.93+.12*n0+.10*(n1-.5)*a1+.14*(n2-.5)*a2+.30*(n3-.5)*a3); c*=1.-.09*smoothstep(.60,.74,vn(q*.16+21.)); } // \u30A2\u30B9\u30D5\u30A1\u30EB\u30C8\uFF1A\u9AA8\u6750\u306E\u7C92\u3001\u8272\u3080\u3089
    else if(vT<2.5){ float n=vn(q*.18); c=mix(c,c*vec3(1.10,1.02,.84),smoothstep(.45,.75,n)); c*=.80+.40*n1*mix(1.,n2*1.6,a2); } // \u8349\u5730
    else if(vT<3.5){ vec2 g=q/.30; float r=floor(g.y); g.x+=.5*mod(r,2.); vec2 e=abs(fract(g)-.5); float l=smoothstep(.45,.49,max(e.x,e.y))*a3; c*=.90+.12*(h21(vec2(floor(g.x),r))-.5)*a2+.10*n1; c*=1.-.30*l; }  // \u6B69\u9053\u306E\u6577\u77F3
    else if(vT<4.5){ c*=.78+.44*mix(.5,h21(floor(q*9.)),a2); }                           // \u7802\u5229
    else if(vT<5.5){ float w=smoothstep(.34,.62,n2*.6+n3*.4+n1*.25); c=mix(c,c*.72,(1.-w)*.55*a2+.10); }   // \u767D\u7DDA\uFF1A\u3059\u308A\u6E1B\u308A
    else { c*=.94+.12*vn(q*.12+uTime*.05); }                                              // \u6C34
    float s=sunAt(vP,0.), o=mix(1.,aoAt(vP),.55); c*=E(.714*s*(1.-uN),o); c=light(c,vP); gl_FragColor=vec4(fog(c,vP),a); }`}),hp=new Hn({uniforms:oe,side:Xe,vertexShader:`attribute vec3 c; attribute float t; attribute float sh; varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vC=c; vT=t; vH=sh; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Wn+`varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz;
    if(vT<1.5){ c*=1.10*(.96+.08*vn(q*.22)); c*=1.+nr*(.10*(h21(floor(q*34.))-.5)); }
    c*=E(.714*(1.-uN)*(1.-smoothstep(.3,.7,vH)),1.); c=light(c,vP); gl_FragColor=vec4(fog(c,vP),1.); }`}),uu=new Hn({uniforms:oe,depthTest:!1,depthWrite:!1,transparent:!1,blending:wo,blendSrc:Mr,blendDst:Sr,blendSrcAlpha:Ao,blendDstAlpha:To,side:Xe,stencilWrite:!0,stencilRef:1,stencilFunc:517,stencilZPass:7681,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Wn+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); float a=.38*(1.-uN)*(1.-smoothstep(uFogR.x*.6,uFogR.y*.8,d)); gl_FragColor=vec4(.10,.14,.24,a); }"});function di(i){return new Hn(Object.assign({uniforms:oe,side:Xe,defines:{},vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN; varying float vT;
    void main(){ mat4 m=modelMatrix; vC=c; vT=0.;
      #ifdef USE_INSTANCING
        m=m*instanceMatrix;
      #endif
      #ifdef USE_INSTANCING_COLOR
        if(c.r>.989&&c.g<.012&&c.b>.989){ vC=instanceColor; vT=1.; }
      #endif
      vE=e; vN=normalize(mat3(m)*normal); vec4 p=m*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Wn+`varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN; varying float vT;
    void main(){ vec3 n=normalize(vN), a=vC; float g=dot(n,uSun), am=.78+.24*n.y;
      #ifdef USE_INSTANCING
        vec3 P=vP+vec3(uSe.x,uSe.z,uSe.y)*2.6; // \u81EA\u5206\u306E\u5F71\u3092\u6570\u3048\u306A\u3044\u3088\u3046\u306B\u3001\u592A\u967D\u306E\u5074\u3078\u5C11\u3057\u9032\u3093\u3060\u6240\u3067\u898B\u308B
      #else
        vec3 P=vP+n*.25;
      #endif
      #ifdef USE_INSTANCING_COLOR
      if(vT>.5){ float fp=fwidth(vP.x)+fwidth(vP.y)+fwidth(vP.z), q=1.-smoothstep(.12,.40,fp), q2=1.-smoothstep(.05,.18,fp), q3=1.-smoothstep(.02,.07,fp); // \u8449\u306E\u304B\u305F\u307E\u308A\uFF1A3\u3064\u306E\u7D30\u304B\u3055\u306E\u7ACB\u4F53\u306E\u6A21\u69D8\u3067\u3001\u660E\u308B\u3044\u8449\u5148\u3068\u6697\u3044\u3059\u304D\u9593\u3092\u4F5C\u308A\u3001\u3075\u3061\u3092\u6B20\u3051\u3055\u305B\u308B
        float t=.5+(vn3(vP*1.7)-.5)*.9*q+(vn3(vP*4.6+9.)-.5)*.75*q2+(vn3(vP*13.+3.)-.5)*.55*q3, rim=1.-abs(dot(n,normalize(vP-cameraPosition))); if(q2>.15&&t<.62*smoothstep(.42,1.,rim)-.02) discard;
        t=clamp(t,0.,1.); a*=mix(vec3(.92),mix(vec3(.30,.36,.34),vec3(1.32,1.24,1.02),t),q); g=g*.62+.50*(t-.30); am*=.50+.62*smoothstep(-.7,.9,n.y); }
      #endif
// \u8449\u306E\u304B\u305F\u307E\u308A
      float s=max(g,0.)*sunAt(P,.15)*(1.-uN); vec3 b=a*EW(s,am), c=light(b,vP);
      #ifdef CAR
        { vec3 v=normalize(vP-cameraPosition), r=reflect(v,n); float F=.05+.55*pow(1.-max(-dot(v,n),0.),4.); vec3 k=mix(vec3(.45,.46,.47),mix(vec3(.80,.86,.91),vec3(.40,.58,.80),smoothstep(.0,.8,r.y)),smoothstep(-.05,.10,r.y)); b=mix(b,k,F*(1.-uN)); b+=vec3(1.,.95,.85)*pow(max(dot(r,uSun),0.),60.)*.7*sunAt(P,.15)*(1.-uN); c=mix(b,b*vec3(.46,.48,.58),uN); }
      #endif
      float e=min(vE,1.)*uN*(vE>1.5?0.:1.); if(vE>1.5) e=max(uBrake,.55*uN);
      c=mix(c,vC*1.12,e); gl_FragColor=vec4(fog(c,vP),1.); }`},i||{}))}var up=new Hn({uniforms:oe,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Wn+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); gl_FragColor=vec4(mix(vec3(.09,.10,.11),vec3(.02),uN),.70*(1.-smoothstep(50.,130.,d))); }"}),fp=new Hn({uniforms:oe,side:xn,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p; }",fragmentShader:Wn+`varying vec3 vD; float fb(vec2 p){ return vn(p)*.50+vn(p*2.1+5.)*.26+vn(p*4.3+11.)*.14+vn(p*8.9+23.)*.07+vn(p*18.+31.)*.03; }
  void main(){ vec3 d=normalize(vD); float h=clamp(d.y,0.,1.), su=max(dot(d,uSun),0.);
    vec3 day=mix(uFog,vec3(.56,.72,.88),smoothstep(0.,.22,h)); day=mix(day,vec3(.27,.47,.75),smoothstep(.12,.85,h)); day+=vec3(.30,.26,.18)*pow(su,6.)*.35+vec3(1.,.97,.9)*smoothstep(.9994,.9998,su);
    vec2 q=d.xz/(d.y+.16)*vec2(1.,1.35)+uTime*.0012; float c=fb(q*1.25), c2=fb(q*1.25+vec2(uSe.x,uSe.y)*.16); float a=smoothstep(.50,.72,c)*smoothstep(.015,.16,h); vec3 cl=mix(vec3(.72,.76,.82),vec3(1.,.995,.98),clamp(.62+(c-c2)*3.2,0.,1.)); day=mix(day,cl,a*.90);
    vec3 ngt=mix(uFog,vec3(.03,.045,.10),pow(h,.5)); float st=step(.9975,h21(floor(d.xz/(d.y+.3)*190.)))*smoothstep(.08,.4,h); ngt+=st*.55;
    gl_FragColor=vec4(mix(day,ngt,uN),1.); }`}),fu=i=>new Hn({uniforms:oe,side:Xe,defines:i,vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; flat varying vec3 vN; uniform float uPho;
  void main(){ vC=c; vE=e; vN=normal; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=e>.0001&&e<.001&&uPho>.5?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*p; }`,fragmentShader:Wn+gc+`varying vec3 vC; varying float vE; varying vec3 vP; flat varying vec3 vN;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), px=max(fwidth(q.x),fwidth(q.y)); vec4 n=uPho>.01?phS(q,d,px):vec4(0.); 
    #ifdef CUT
    cut(vP);
    #endif
    vec3 N=normalize(vN); if(N.y<0.) N=-N; bool fl=N.y>.985, up=N.y>.3;
    vec2 sd=normalize(N.xz+vec2(1e-5,0.)); float r=dot(q,sd)/max(N.y,.3), t=dot(q,vec2(-sd.y,sd.x)); float day=1.-uN;
    float a1=1.-smoothstep(.10,.34,px), a2=1.-smoothstep(.03,.10,px);
    // \u5C4B\u6839\u6750\uFF1A\u74E6\u30FB\u30B9\u30EC\u30FC\u30C8\u306E\u6BB5\u3068\u7D99\u304E\u76EE\u3002\u5E73\u3089\u306A\u5C4B\u6839\u306F\u9632\u6C34\u306E\u7D99\u304E\u76EE
    float det=1.; if(!fl&&up){ float f1=fract(r/.27), rw=floor(r/.27); det=1.-.12*smoothstep(.72,.98,f1)*a1+.04*(1.-f1)*a1; det*=1.-.05*smoothstep(.40,.49,abs(fract(t/.30+.5*mod(rw,2.))-.5))*a2; det*=1.+(h21(vec2(floor(t/.30+.5*mod(rw,2.)),rw))-.5)*.10*a2; }
    else if(fl){ det=1.-.16*a1*max(smoothstep(.480,.496,abs(fract(t/1.8)-.5)),smoothstep(.484,.497,abs(fract(r/3.6)-.5))); }
    bool rm=vE>.002&&vE<.0035; float s=sunAt(vP+N*.12,rm?.70:fl?.10:.75); if(rm) n.a=0.; else if(vE>.0035&&vE<.005) s=0.;
    vec3 g=vC*(.93+.10*vn(q*1.3)+.08*(vn(q*7.)-.5)*a2)*det*E(max(dot(N,uSun),0.)*s*day,.80+.20*N.y);
    if(n.a>.01){ float k=smoothstep(85.,26.,d)*(fl?.78:.45); vec3 b=gr(phL(q,fl?2.6:1.6)); n.rgb=mix(n.rgb,b,k); if(fl){ float st=vn(q*.33+7.)*.6+vn(q*1.1+3.)*.4; n.rgb*=1.-.16*k*smoothstep(.50,.80,st)+.06*k*smoothstep(.45,.2,st); } } // \u8FD1\u3044\u5C4B\u4E0A\uFF1A\u307C\u3051\u305F\u5199\u771F\u306E\u306B\u3058\u307F\u3092\u5F31\u3081\u3001\u9632\u6C34\u30B7\u30FC\u30C8\u306E\u6C5A\u308C\u306E\u6A21\u69D8\u3092\u8DB3\u3059
    vec3 ph=fine(n.rgb,q,px)*mix(1.,det,.75); ph=sh2(ph,mix(1.,s,day*.92));
    vec3 c=light(up?mix(g,ph,n.a):g,vP); float e=vE>.01?min(vE,1.)*uN:0.; gl_FragColor=vec4(fog(mix(c,vC*1.12,e),vP),1.); }`}),du=new Hn({uniforms:oe,side:Xe,vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN;
  void main(){ vC=c; vE=e; vN=normal; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Wn+gc+`varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN;
  void main(){ cut(vP); vec3 N=normalize(vN); float d=distance(vP,cameraPosition), s=sunAt(vP+N*.3,.4); vec3 b=vC*E(max(dot(N,uSun),0.)*s*(1.-uN),.78+.22*N.y); if(vE>.5&&uPho>.01){ vec4 f=phG(vP.xz), n=phS(vP.xz,d,max(fwidth(vP.x),fwidth(vP.z))); float w=1.-uLow*(1.-smoothstep(28.,72.,d)); if(vE>1.5){ if(max(f.a,n.a)*w>.5) discard; } else { b=mix(b,f.rgb,f.a*w); b=mix(b,n.rgb,n.a*w); } } gl_FragColor=vec4(fog(light(b,vP),vP),1.); }`});function ge(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Float32Array(n),o=typeof t=="string"?Qe(t):t;for(let a=0;a<n;a++)s.set(o,a*3),r[a]=e||0;return i.setAttribute("c",new Ue(s,3)),i.setAttribute("e",new Ue(r,1)),i.deleteAttribute("uv"),i}function $n(i){let t={position:[],normal:[],c:[],e:[]},e=[],n=0;for(let r of i){for(let a in t){let l=r.attributes[a].array;for(let c=0;c<l.length;c++)t[a].push(l[c])}let o=r.attributes.position.count;if(r.index)for(let a of r.index.array)e.push(a+n);else for(let a=0;a<o;a++)e.push(a+n);n+=o}let s=new ke;for(let r in t)s.setAttribute(r,new Ue(new Float32Array(t[r]),r==="e"?1:3));return s.setIndex(e),s}var pu=[1,0,1],K_="#a3a29c",dp=()=>$n([ge(new In(.018,.028,.45,5).translate(0,.22,0),"#6b5a48"),ge(new Ls(.3,1).scale(1,.95,1).translate(.02,.66,0),pu),ge(new Ls(.22,1).translate(-.14,.5,.1),pu),ge(new Ls(.2,1).translate(.16,.52,-.08),pu)]),pp=()=>$n([ge(new In(.11,.16,9.2,7).translate(0,4.6,0),K_),ge(new Ee(.1,.1,1.7).translate(0,8.7,0),"#7d8186",.0045),ge(new Ee(.1,.1,1.3).translate(0,7.9,0),"#7d8186",.0045),ge(new In(.24,.24,.75,8).translate(.38,7.1,0),"#8d9396",.0045),ge(new Ee(.19,1.5,.36).translate(0,2.4,0),"#d8d3c4",.0045)]);var Os=256,xc=35.75,mu=139.706,gu=Math.cos(xc*Math.PI/180)*111319.49,xu=110940,mp=i=>xc+i/xu,gp=i=>mu+i/gu,vu=(i,t)=>[(t-mu)*gu,(i-xc)*xu],xs=(i,t=18)=>(mu+i/gu+180)/360*2**t,gs=(i,t=18)=>(1-Math.asinh(Math.tan((xc+i/xu)*Math.PI/180))/Math.PI)/2*2**t,$_="https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/",Pr=(i,t)=>(i%t+t)%t;function _u(i,t,e,n,s,r){let o=1/Math.abs(gs(1,t)-gs(0,t)),a=null,l=new Gi,c=new Hi(-1,1,1,-1,0,1),f=new ai({depthTest:!1,depthWrite:!1}),v=new he(new li(2,2),f);v.frustumCulled=!1,l.add(v);let d=new Array(e*e).fill(null),u=[],m=[],b=new Map,x=0,_=0,M=0,C=0,y=()=>{if(a)return!0;if(i.capabilities.maxTextureSize<e*Os)return!1;a=new gn(e*Os,e*Os,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:ci,magFilter:je,wrapS:Es,wrapT:Es,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())});let N=i.getRenderTarget();return i.setRenderTarget(a),i.setClearColor(0,0),i.clear(),i.setRenderTarget(N),s.value=a.texture,!0};function L(N){let A=(xs(500,t)-xs(-500,t))/1e3,O=(gs(N-400,t)-gs(N+400,t))/800,D=xs(0,t)/e,F=gs(N,t)+O*N,I=-F/e;r.value.set(A/e,D-Math.floor(D),-O/e,I-Math.floor(I))}function w(N,A,O){let D=xs(N,t),F=gs(A,t),I=Math.min(O/o,e/2-1),k=[];for(let V=Math.floor(D-I);V<=Math.floor(D+I);V++)for(let z=Math.floor(F-I);z<=Math.floor(F+I);z++){let P=d[Pr(z,e)*e+Pr(V,e)],U=V+"/"+z;(!P||P.id!==U)&&(b.get(U)||0)<3&&k.push([Math.hypot(V+.5-D,z+.5-F),V,z,U])}k.sort((V,z)=>V[0]-z[0]),C=k.length+x;for(let[,V,z,P]of k){if(x>=n)break;let U={id:P},G=Pr(z,e)*e+Pr(V,e);d[G]&&m.push([V,z]),d[G]=U,x++;let q=new Image;q.crossOrigin="anonymous",q.decoding="async",q.onload=()=>{x--,b.delete(P),d[G]===U&&u.push([q,V,z,U,G])},q.onerror=()=>{x--,M++,b.set(P,(b.get(P)||0)+1),d[G]===U&&(d[G]=null)},q.src=$_+t+"/"+V+"/"+z+".jpg"}}let p=()=>{b.clear(),M=0};function S(N){if(!u.length&&!m.length)return!1;let A=i.getRenderTarget(),O=i.autoClear,D=[];i.autoClear=!1;let F=(I,k)=>{a.viewport.set(Pr(I,e)*Os,Pr(-k-1,e)*Os,Os,Os),a.scissor.copy(a.viewport),a.scissorTest=!0};for(;u.length&&D.length<N;){let I=u.shift();d[I[4]]===I[3]&&D.push(I)}if(m.length){i.setClearColor(0,0);for(let[I,k]of m.splice(0))F(I,k),i.setRenderTarget(a),i.clear(!0,!1,!1)}return D.forEach(([I,k,V],z)=>{let P=new mn(I);P.generateMipmaps=!1,P.minFilter=P.magFilter=je,P.needsUpdate=!0,f.map=P,f.needsUpdate=!0,F(k,V),a.texture.generateMipmaps=z===D.length-1,i.setRenderTarget(a),i.render(l,c),P.dispose(),_++}),a.texture.generateMipmaps=!0,i.setRenderTarget(A),i.autoClear=O,!0}return{start:y,pos:L,near:w,flush:S,retry:p,m1:o,R:(e/2-1)*o,left:()=>C,count:()=>[_,M]}}var j_=`
varying vec2 vA; flat varying vec4 vW; flat varying vec3 vNN; varying vec3 vC; varying vec3 vP;
float bx(float x,float a,float b,float s){ return smoothstep(a-s,a+s,x)*(1.-smoothstep(b-s,b+s,x)); }
// \u9593\u9694 p\u30FB\u592A\u3055 w \u306E\u7DDA\u306E\u3001\u70B9\u306E\u5E45\u306E\u4E2D\u306E\u5272\u5408\u3002\u9060\u304F\u3067\u306F\u5E73\u5747\u306E\u6FC3\u3055\u306B\u306A\u308B\u306E\u3067\u3001\u3061\u3089\u3064\u304B\u306A\u3044
float pj(float x,float p,float w){ return floor(x/p)*w+min(mod(x,p),w); }
float ln(float x,float p,float w,float f){ return clamp((pj(x+f,p,w)-pj(x-f,p,w))/(2.*f),0.,1.); }
// \u7A74 r =\uFF08\u5DE6, \u4E0B, \u53F3, \u4E0A\uFF09\u3001\u6DF1\u3055 D\u3002\u623B\u308A\u5024\uFF1A\u5F53\u305F\u3063\u305F\u6240 xy\u3001\u6DF1\u3055 z\u3001\u9762 w\uFF080 \u5965\u30011 \u6A2A\u30012 \u5E8A\u30013 \u5929\u4E95\uFF09
vec4 hole(vec2 p, vec4 r, float D, vec3 v){ vec2 s=v.xy/v.z; float tx=abs(s.x)<1e-4?1e3:((s.x>0.?r.z:r.x)-p.x)/s.x, ty=abs(s.y)<1e-4?1e3:((s.y>0.?r.w:r.y)-p.y)/s.y; float d=min(D,min(tx,ty)); d=max(d,0.); return vec4(p+s*d,d,d>=D?0.:tx<ty?1.:s.y>0.?3.:2.); }
// \u58C1\u306E\u7D20\u6750\u3002m\uFF1A0 \u5C0F\u3055\u3044\u30BF\u30A4\u30EB\u30011 \u5927\u304D\u3044\u30BF\u30A4\u30EB\u30012 \u5857\u308A\u58C1\u30013 \u6A2A\u677F\u30014 \u7E26\u306E\u91D1\u5C5E\u677F\u30015 \u308C\u3093\u304C\u30016 \u30B3\u30F3\u30AF\u30EA\u30FC\u30C8\u3002nl = \u5149\u306E\u5411\u304D\u3078\u306E\u50BE\u304D\u306E\u76F4\u3057
vec3 skin(float m, vec2 p, vec2 f, vec3 c, float sd, float H, inout float nl, vec3 l){
  float j=0.; float fm=max(f.x,f.y);
  if(m<.5){ float r=floor(p.y/.05), k=1.-smoothstep(.02,.07,fm); j=1.-(1.-ln(p.x,.10,.007,f.x))*(1.-ln(p.y,.05,.006,f.y)); c*=1.+(h21(vec2(floor(p.x/.10),r)+sd*57.)-.5)*.20*k; c*=1.-.24*j; }
  else if(m<1.5){ float r=floor(p.y/.30), k=1.-smoothstep(.10,.30,fm); float x=p.x+.30*mod(r,2.); j=1.-(1.-ln(x,.60,.010,f.x))*(1.-ln(p.y,.30,.010,f.y)); c*=1.+(h21(vec2(floor(x/.60),r)+sd*57.)-.5)*.10*k; c*=1.-.38*j; }
  else if(m<2.5){ float k=1.-smoothstep(.01,.05,fm); c*=1.+(vn(p*38.)-.5)*.16*k+(vn(p*7.)-.5)*.05; }
  else if(m<3.5){ float k=1.-smoothstep(.03,.10,fm); float t=fract(p.y/.152); j=ln(p.y,.152,.014,f.y); nl+=(.5-t)*.10*k*max(l.y,0.); c*=1.-.34*j; c*=1.-.30*ln(p.x+sd*3.,3.03,.012,f.x); c*=1.+(vn(vec2(p.x*3.,p.y*60.))-.5)*.05*k; }
  else if(m<4.5){ float k=1.-smoothstep(.06,.20,fm); float t=fract(p.x/.25); nl+=(smoothstep(.0,.25,t)-smoothstep(.45,.70,t)-.35)*.22*k*(l.x>0.?-1.:1.); c*=1.-.22*bx(t,.70,.98,.04)*k; c*=1.-.25*ln(p.y,4.2,.03,f.y); }
  else if(m<5.5){ float r=floor(p.y/.075), k=1.-smoothstep(.03,.10,fm); float x=p.x+.11*mod(r,2.); j=1.-(1.-ln(x,.22,.012,f.x))*(1.-ln(p.y,.075,.012,f.y)); c*=1.+(h21(vec2(floor(x/.22),r)+sd*57.)-.5)*.34*k; c=mix(c,vec3(.72,.69,.64),j*.55); }
  else { float k=1.-smoothstep(.02,.08,fm); j=1.-(1.-ln(p.x,1.8,.018,f.x))*(1.-ln(p.y,.9,.014,f.y)); c*=1.-.28*j; c*=1.+(vn(p*22.)-.5)*.10*k+(vn(p*1.7+sd*9.)-.5)*.12; }
  // \u5927\u304D\u3044\u8272\u3080\u3089\u3068\u3001\u4E0A\u304B\u3089\u5782\u308C\u305F\u96E8\u306E\u8DE1\u3001\u8DB3\u3082\u3068\u306E\u306F\u306D\u8FD4\u308A
  float a=vn(p*vec2(.30,.16)+sd*37.)-.5, s=vn(vec2(p.x*2.2+sd*83.,p.y*.13)), t=vn(vec2(p.x*7.+sd*41.,p.y*.30));
  float old=h11(sd*211.7); c*=1.+a*.11; c*=1.-(m>2.5&&m<3.5?.05:.07+.13*old*old)*smoothstep(.52,.92,s)*(.45+.55*t)*(.35+.65*exp((p.y-H)*.22)); c*=1.-.16*smoothstep(1.3,0.,p.y)*(.4+.6*vn(p*vec2(1.7,3.)+sd*11.));
  return c; }
// \u7A93\u306B\u6620\u308B\u3082\u306E\uFF1A\u4F4E\u3044\u6240\u306F\u5411\u304B\u3044\u306E\u8857\u4E26\u307F\u3001\u4E0A\u306F\u7A7A\u3001\u4E0B\u306F\u9053
vec3 refl(vec3 rd, vec3 n, float id){ vec3 r=reflect(rd,normalize(n+vec3(id-.5,(fract(id*7.)-.5)*1.2,fract(id*13.)-.5)*.022)); float e=r.y, az=atan(r.z,r.x)*7.+3., i=floor(az), sk=.05+.26*h11(i*3.7+2.); vec3 s=mix(vec3(.80,.86,.91),vec3(.36,.54,.78),smoothstep(0.,.75,e)), b=vec3(.40,.40,.40)*(.62+.75*h11(i*1.9))*(.86+.14*step(.5,fract(e*26.))); return e<0.?mix(b,vec3(.40,.41,.42),smoothstep(0.,-.22,e)):mix(b,s,smoothstep(sk,sk+.02,e)); }
// \u5F15\u304D\u9055\u3044\u306E\u7A93\u3002q = \u5DE6\u4E0B\u304B\u3089\u306E\u4F4D\u7F6E\uFF08m\uFF09\u3001s = \u5E45\u3068\u9AD8\u3055\u3001g = \u67A0\u306E\u660E\u308B\u3055\u3001sn = \u65E5\u306E\u5F53\u305F\u308A\u3001am = \u307E\u308F\u308A\u306E\u660E\u308B\u3055
vec3 sash(vec2 q, vec2 s, vec2 f, float id, float g, float sn, float am, vec3 rd, vec3 n, inout vec3 em, float of){
  float fr=1.-bx(q.x,.045,s.x-.045,f.x)*bx(q.y,.05,s.y-.045,f.y); if(s.x>1.05) fr=max(fr,bx(q.x,s.x*.5-.035,s.x*.5+.035,f.x)); if(s.y>1.7&&g<.5) fr=max(fr,bx(q.y,.78,.83,f.y));
  float c1=h11(id*91.7), hf=q.x<s.x*.5?0.:1.; vec3 in1; float cu=0.; // \u4E2D\uFF1A\u30AB\u30FC\u30C6\u30F3\u30FB\u969C\u5B50\u30FB\u6697\u3044\u90E8\u5C4B
  if(of>.5){ float dn=c1<.30?s.y:c1<.72?s.y*(.25+.5*h11(id*9.)):0.; cu=smoothstep(s.y-dn-f.y,s.y-dn+f.y,q.y)*step(.01,dn); in1=mix(mix(vec3(.17,.18,.19),vec3(.34,.34,.32),smoothstep(s.y*.35,s.y,q.y)),vec3(.56,.58,.58)*(1.-.22*ln(q.y,.05,.016,f.y)),cu); fr=max(1.-bx(q.x,.03,s.x-.03,f.x)*bx(q.y,.04,s.y-.04,f.y),0.); c1=.9; }
  else if(c1<.40){ cu=1.; in1=vec3(.78,.78,.75)*(.95+.05*sin(q.x*62.+2.*vn(q*vec2(2.,.4)))*(1.-smoothstep(.012,.04,f.x))); }
  else if(c1<.58){ float w=s.x*(.16+.20*h11(id*5.1)); cu=1.-bx(q.x,w,s.x-w,f.x+.02); vec3 k=c1<.46?vec3(.62,.55,.45):c1<.52?vec3(.45,.50,.52):vec3(.70,.66,.58); in1=mix(vec3(.12,.13,.14),k*(.90+.10*sin(q.x*52.)*(1.-smoothstep(.012,.045,f.x))),cu); }
  else if(c1<.64){ cu=1.; in1=vec3(.62,.63,.63)*(1.-.22*ln(q.y,.09,.02,f.y)); fr*=.4; } // \u4E0B\u308D\u3057\u305F\u30B7\u30E3\u30C3\u30BF\u30FC
  else in1=mix(vec3(.13,.14,.15),vec3(.30,.30,.28),smoothstep(s.y*.3,s.y,q.y)*h11(id*3.3));
  in1*=EW(sn*.80*cu,am*(.55+.45*cu));
  float ndv=max(-dot(rd,n),0.), F=.07+.93*pow(1.-ndv,5.); if(c1>=.58&&c1<.64) F*=.08; vec3 rf=refl(rd,n,h11(id*17.+hf)); vec3 c=in1*(1.-F)*.84+rf*mix(F,1.,of>.5?.40:.22);
  float lit=step(h11(id*31.),.46); em+=vec3(1.,.80,.50)*lit*(1.-fr)*(.42+.42*h11(id*13.))*(c1<.40?.9:1.);
  vec3 fc=vec3(g)*EW(sn,am); return mix(c,fc,fr); }
`,yu=i=>new Hn({uniforms:oe,side:wi,defines:i,vertexShader:`
  attribute vec2 a; attribute vec4 w; attribute vec3 c; attribute vec2 n2;
  varying vec2 vA; flat varying vec4 vW; flat varying vec3 vNN; varying vec3 vC; varying vec3 vP;
  void main(){ vA=a; vW=w; vC=c; vNN=vec3(n2.x,0.,n2.y); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Wn+j_+`
  void main(){
    #ifdef CUT
    cut(vP);
    #endif
    float L=vW.x, H=vW.y, k=floor(vW.z+.5), sd=vW.w, bb=0.; if(k>39.5){ k-=40.; bb=2.; } else if(k>19.5){ k-=20.; bb=1.; } bool shop=k>9.5; if(shop) k-=10.; // bb = \u5E87\u306E\u3042\u308B\u5BB6
    vec3 N=vNN, T=vec3(N.z,0.,-N.x), rv=vP-cameraPosition; float dist=length(rv); vec3 rd=rv/dist, v=vec3(dot(rd,T),rd.y,max(-dot(rd,N),.04)), l=vec3(dot(uSun,T),uSun.y,dot(uSun,N));
    vec2 f=fwidth(vA)*.55+1e-4;
    float sh=l.z>0.?sunAt(vP+N*.55,0.):0., day=1.-uN, sn=max(l.z,0.)*sh*day, dir=1.+.10*dot(N.xz,uSe.xy), ao=aoAt(vP+N*1.8)*mix(.80,1.,smoothstep(0.,2.2,vA.y)), am=.80*dir*ao;
    // \u968E\u3068\u533A\u5207\u308A
    float g0=shop?3.6:0., par=k<1.5?(bb>.5?.12:.35):k>3.5&&k<4.5?.4:.65, hb=max(H-par-g0,.1), f0=k<1.5?2.75:k>2.5&&k<3.5?3.5:k>3.5&&k<4.5?4.4:2.9, nf=max(1.,floor(hb/f0+.42)), fh=hb/nf, y=vA.y-g0, fl=floor(y/fh);
    float s1=h11(sd*71.3), s2=h11(sd*37.7), s3=h11(sd*113.1), cw=k<.5?2.7:k<1.5?3.0:k<2.5?(s1<.42?3.5:6.0):k<3.5?3.3:k<4.5?6.5:k<5.5?(s1<.42?3.5:6.0):4.6, n=max(1.,floor(L/cw+.35)), w=L/n, cu=floor(vA.x/w); vec2 p=vec2(vA.x-cu*w,y-fl*fh);
    float id=h21(vec2(cu+sd*91.,fl+sd*37.)), ic=h11(cu*1.7+sd*53.); bool in0=y>0.&&fl<nf-.5&&L>1.5;
    float far=smoothstep(.16,.42,max(f.x*2./w,f.y*2./fh)); // \u533A\u5207\u308A1\u3064\u304C\u6570\u70B9\u3088\u308A\u5C0F\u3055\u304F\u306A\u3063\u305F\u3089\u3001\u5E73\u5747\u306E\u8272\u306B\u3059\u308B
    // \u7D20\u6750\u3092\u9078\u3076
    float m=k<1.5?(s1<.52?3.:s1<.80?2.:s1<.90?5.:4.):k<2.5||k>4.5?(s1<.62?0.:s1<.80?1.:2.):k<3.5?(s1<.45?1.:s1<.75?0.:6.):(s1<.75?4.:6.);
    vec3 col=vC, em=vec3(0.); float nl=0.; vec3 c0=skin(m,vA,f,col,sd,H,nl,l);
    if(k<1.5){ float b=1.-smoothstep(.34-f.y,.34+f.y,vA.y); c0=mix(c0,vec3(.60,.59,.57)*(.9+.2*vn(vA*5.)),b*(shop?0.:1.)); } // \u57FA\u790E
    vec3 c=c0*EW(max(sn+nl*sh*day,0.),am);
    float gm=s2<.45?.80:s2<.70?.42:s2<.86?.16:.62; // \u30B5\u30C3\u30B7\u306E\u8272
    if(in0&&far<.995){
      vec3 d=c; 
      if(k>1.5&&k<2.5||k>4.5&&k<5.5||k>.5&&k<1.5&&fl>.5&&fl<1.5&&s3<.62&&w>2.4&&ic<.72){ // \u30D9\u30E9\u30F3\u30C0\u30FB\u5916\u5ECA\u4E0B
        bool co=k>4.5; float D=co?1.5:k<1.5?.95:1.35, sl=k<1.5?.30:.24, rh=co?1.18:1.10, rt=k<1.5?(s2<.55?0.:2.):floor(s2*3.99); vec4 r=vec4(k<1.5?.18:.09,0.,w-(k<1.5?.18:.09),fh-sl);
        if(co&&rt>.5&&rt<1.5) rt=2.; if(rt>2.5) rt=(p.x>w*.27&&p.x<w*.73)?1.:0.;
        float op=bx(p.x,r.x,r.z,f.x)*(1.-smoothstep(r.w-f.y,r.w+f.y,p.y));
        vec4 h=hole(clamp(p,r.xy+.001,r.zw-.001),r,D,v); vec2 q=h.xy; float dd=h.z;
        vec2 e=q+l.xy/max(l.z,.04)*dd; float si=l.z>.02?sn*bx(e.x,r.x,r.z,.05)*(1.-smoothstep(r.w-.05,r.w+.05,e.y))*(rt<.5?smoothstep(rh-.05,rh+.05,e.y):rt<1.5?mix(.45,1.,smoothstep(rh-.05,rh+.05,e.y)):rt<2.5?mix(.78,1.,smoothstep(rh-.05,rh+.05,e.y)):1.):0.;
        float ai=am*mix(.86,.40,dd/D)*(.62+.38*smoothstep(0.,1.6,q.y)); vec3 bw=mix(vec3(.80,.79,.76),col,.30), z;
        if(h.w<.5){ // \u5965\u306E\u58C1
          z=bw*EW(si,ai);
          if(co){ float dw=bx(q.x,.55,1.45,f.x)*(1.-smoothstep(2.02-f.y,2.02+f.y,q.y)); vec3 dc=s3<.35?vec3(.36,.27,.22):s3<.6?vec3(.30,.36,.42):s3<.8?vec3(.62,.60,.55):vec3(.34,.42,.38); z=mix(z,dc*EW(si,ai)*(1.-.35*bx(q.x,1.30,1.35,f.x)*bx(q.y,.95,1.10,f.y)),dw);
            vec2 wq=q-vec2(2.0,.95); if(w>3.4){ float wm=bx(wq.x,0.,1.2,f.x)*bx(wq.y,0.,1.05,f.y); vec3 wc=sash(wq,vec2(1.2,1.05),f,id,.62,si,ai,rd,N,em,0.); wc=mix(wc,vec3(.62)*EW(si,ai),ln(wq.x,.085,.018,f.x)*.9); z=mix(z,wc,wm); } em+=vec3(1.,.93,.78)*.10*(1.-smoothstep(0.,2.2,abs(q.x-1.6)+abs(q.y-2.2))); }
          else { float x0=.32, ww=min(w-x0-.95,1.75); vec2 wq=q-vec2(x0,.06), ws=vec2(ww,1.98); float wm=bx(wq.x,0.,ws.x,f.x)*bx(wq.y,0.,ws.y,f.y); if(wm>.003) z=mix(z,sash(wq,ws,f,id,gm,si,ai,rd,N,em,0.),wm);
            if(w>4.8){ vec2 w2=q-vec2(w-2.25,.06); vec2 z2=vec2(1.75,1.98); float m2=bx(w2.x,0.,z2.x,f.x)*bx(w2.y,0.,z2.y,f.y); if(m2>.003) z=mix(z,sash(w2,z2,f,fract(id*7.7),gm,si,ai,rd,N,em,0.),m2); }
            #ifndef LITE
            vec2 aq=q-vec2(x0+ww+.10,.04); float am1=bx(aq.x,0.,.72,f.x)*bx(aq.y,0.,.58,f.y); if(am1>.003){ float fr=length((aq-vec2(.27,.29))/vec2(1.,1.)); z=mix(z,vec3(.80,.80,.77)*(1.-.45*(1.-smoothstep(.22-f.x,.22+f.x,fr))*(.6+.4*ln(aq.y,.035,.012,f.y)))*EW(si,ai),am1); }
            #endif
          }
        } else z=(h.w<1.5?vec3(.74,.75,.74):h.w<2.5?vec3(.50,.50,.49):vec3(.80,.79,.77))*EW(h.w<1.5?si*.25:h.w<2.5?si:0.,h.w>2.5?ai*.80:ai*.85);
        #ifndef LITE
        if(!co&&k>1.5&&fract(id*19.)<.26){ vec2 q2=p+v.xy/v.z*.55; if(dd>.55&&q2.y<1.78&&q2.y>.92){ float cx=q2.x/.36, i=floor(cx), hh=h11(i*7.+id*77.); float on=bx(fract(cx),.10,.90,f.x*2.)*step(.25,hh)*step(1.74-.40-.36*fract(hh*9.),q2.y)*step(.5,q2.x)*step(q2.x,w-.5); vec3 cl=hh<.55?vec3(.88,.88,.86):hh<.7?vec3(.48,.58,.72):hh<.85?vec3(.78,.60,.58):vec3(.34,.36,.40); vec2 e2=q2+l.xy/max(l.z,.04)*.55; z=mix(z,cl*EW(l.z>.02?sn*(1.-smoothstep(r.w-.05,r.w+.05,e2.y)):0.,am*.8),on); } } // \u6D17\u6FEF\u7269
        #endif
        // \u624B\u3059\u308A
        float ry=1.-smoothstep(rh-f.y,rh+f.y,p.y), tr=bx(p.y,rh-.05,rh+.02,f.y); vec3 rc=c, met=vec3(.72,.73,.73)*EW(sn,am);
        if(rt<.5) z=mix(z,rc*(k<1.5||s3<.5?1.:1.05),ry);
        else if(rt<1.5){ vec3 gc=(s3<.5?vec3(.74,.80,.81):s3<.75?vec3(.66,.74,.80):vec3(.60,.56,.52)); vec3 gl1=mix(gc*EW(sn*.9,am),refl(rd,N,.5),.12+.75*pow(1.-max(-dot(rd,N),0.),5.)); z=mix(z,gl1,ry*.80); z=mix(z,met,max(ry*ln(p.x,.95,.05,f.x),0.)); z=mix(z,met,1.-smoothstep(.10-f.y,.10+f.y,p.y)); }
        else z=mix(z,met,ry*max(ln(p.x,.115,.022,f.x),1.-smoothstep(.09-f.y,.09+f.y,p.y)));
        z=mix(z,met,tr*step(.5,rt)); z=mix(z,rc*1.06,tr*step(rt,.5)*.8);
        vec3 fc=c*(1.+.05*step(r.w,p.y)); fc*=1.-.30*bx(p.y,r.w-.02,r.w+.03,f.y+.01); d=mix(fc,z,op);
      } else { // \u7A74\u306E\u3042\u3044\u305F\u7A93
        vec4 r=vec4(0.); float D=.11; bool wn=true, rib=false; 
        if(k<.5){ wn=id<.40; float t=fract(id*23.); vec2 s=t<.4?vec2(.62,.92):t<.7?vec2(.78,.50):vec2(1.2,.95); float x=w*(.30+.40*ic)-s.x*.5; r=vec4(x,2.05-s.y,x+s.x,2.05); }
        else if(k<1.5){ bool dr=fl<.5&&ic>.66&&!shop; wn=id<.90; vec2 s=dr?vec2(.95,2.12):fl<.5&&fract(id*11.)<.5?vec2(1.68,1.98):vec2(1.68,1.12); float x=(w-s.x)*.5; r=vec4(x,dr?.12:2.05-s.y,x+s.x,dr?2.24:2.05); if(dr) D=.32; }
        else if(k<3.5){ if(s3<.40){ rib=true; r=vec4(-60.,.95,w+60.,fh-.55); } else if(s3<.78) r=vec4(.30,.90,w-.30,fh-.62); else { rib=true; r=vec4(-60.,.72,w+60.,fh-.10); D=.05; } }
        else if(k<4.5){ wn=fl>.5?id<.55:id<.30; r=fl>.5?vec4(.8,fh-1.75,w-.8,fh-.75):vec4(1.0,0.,w-1.,min(3.6,fh-.4)); }
        else { wn=ic<.45&&id<.9; r=vec4(w*.5-.38,1.05,w*.5+.38,2.0); }
        if(wn&&r.z-r.x>.3){ float op=bx(p.x,r.x,r.z,f.x)*bx(p.y,r.y,r.w,f.y);
          if(op>.003){ vec4 h=hole(clamp(p,r.xy+.001,r.zw-.001),r,D,v); vec2 q=h.xy; float dd=h.z; vec2 e=q+l.xy/max(l.z,.04)*dd; float si=l.z>.02?sn*bx(e.x,r.x,r.z,.02)*(1.-smoothstep(r.w-.02,r.w+.02,e.y)):0., ai=am*(.80-.25*dd/D); vec3 z;
            if(h.w>.5) z=c0*EW(h.w<2.5&&h.w>1.5?si:si*.3,ai*(h.w>2.5?.6:.85));
            else if(k>.5&&k<1.5&&D>.3){ vec3 dc=s3<.4?vec3(.34,.24,.18):s3<.7?vec3(.22,.24,.27):vec3(.60,.58,.54); vec2 t=q-r.xy; z=dc*(1.-.25*ln(t.x,.24,.012,f.x))*EW(si,ai); z=mix(z,vec3(.80)*EW(si,ai),bx(t.x,.80,.84,f.x)*bx(t.y,.7,1.3,f.y)); z=mix(z,vec3(.52,.58,.60)*EW(si,ai),bx(t.x,.10,.22,f.x)*bx(t.y,.4,1.85,f.y)); }
            else if(k>3.5&&k<4.5&&fl<.5) z=vec3(.66,.68,.69)*(1.-.24*ln(q.y,.12,.03,f.y))*EW(si,ai);
            else { vec2 s=r.zw-r.xy, t=q-r.xy; if(rib){ s.x=w; t.x=mod(q.x,w); } float i2=id; if(s.x>2.2){ float nn=max(1.,floor(s.x/1.5)), ww=s.x/nn, g=floor(clamp(t.x,0.,s.x-.001)/ww); t.x-=g*ww; s.x=ww; if(k<2.5||k>3.5) i2=fract(id+g*.37+.1); } z=sash(t,s,f,i2,gm,si,ai,rd,N,em,k>2.5&&k<4.5?1.:0.); if(k>2.5&&k<3.5&&s3>=.78){ float pn=1.-smoothstep(r.y+.55-f.y,r.y+.55+f.y,q.y); z=mix(z,mix(vec3(.30,.36,.40)*EW(si,ai),refl(rd,N,.5),.25),pn); } }
            // \u7A93\u306E\u4E0B\u306E\u6C34\u5207\u308A\u3068\u3001\u5782\u308C\u305F\u8DE1
            d=mix(d,z,op); }
          float sl=bx(p.x,r.x-.04,r.z+.04,f.x)*bx(p.y,r.y-.05,r.y,f.y); d=mix(d,vec3(gm*.9+.05)*EW(sn*1.05,am),sl*.85); float dr=bx(p.x,r.x+.02,r.z-.02,.10)*smoothstep(r.y-1.3,r.y-.05,p.y)*step(p.y,r.y-.05); d*=1.-.13*dr*vn(vec2(vA.x*9.,vA.y*.8)); }
        #ifndef LITE
        if(k<1.5&&fl<.5&&!shop){ float x=w*fract(id*3.1); vec2 q=p-vec2(x,.18); float a=bx(q.x,0.,.76,f.x)*bx(q.y,0.,.56,f.y)*step(fract(id*51.),.40)*step(x,w-.8); if(a>.003){ float fr=length(q-vec2(.28,.28)); d=mix(d,vec3(.80,.80,.76)*(1.-.45*(1.-smoothstep(.21-f.x,.21+f.x,fr)))*EW(sn,am*.9),a); } } // \u5BA4\u5916\u6A5F
        #endif
      }
      // \u5E73\u5747\u306E\u8272\uFF08\u9060\u304F\u7528\uFF09
      float cv=k<.5?.09:k<1.5?.28:k<2.5?.50:k<3.5?(s3<.40?.55:.42):k<4.5?.10:k<5.5?.52:.05; vec3 av=mix(c,(k>1.5&&k<2.5||k>4.5?mix(col,vec3(.40),.55)*EW(sn*.30,am*.62):refl(rd,N,.5)*.30+vec3(.13)),cv); em=mix(em,vec3(1.,.80,.50)*cv*.22,far); c=mix(d,av,far);
    }
    if(shop&&vA.y<g0&&L>1.5&&H>3.4){ // 1\u968E\u306E\u5E97\u5148
      float n2=max(1.,floor(L/5.2+.45)), w2=L/n2, c2=floor(vA.x/w2), r1=h21(vec2(c2+7.,sd*91.)); vec2 q0=vec2(vA.x-c2*w2,vA.y), s4=f; float hu=h11(r1*17.+c2);
      vec3 bc=hu<.14?vec3(.66,.17,.13):hu<.26?vec3(.13,.33,.24):hu<.40?vec3(.15,.25,.42):hu<.60?vec3(.88,.86,.81):hu<.72?vec3(.80,.52,.16):hu<.86?vec3(.30,.22,.18):vec3(.17,.19,.21);
      vec4 r=vec4(.16,0.,w2-.16,2.55); float op=bx(q0.x,r.x,r.z,f.x)*(1.-smoothstep(r.w-f.y,r.w+f.y,q0.y)); vec3 z=c;
      if(op>.003){
        { float D=.35; // \u30B7\u30E3\u30C3\u30BF\u30FC\u306F\u63CF\u304B\u306A\u3044\uFF08\u672C\u7269\u306E\u5E97\u306E\u540D\u524D\u304C\u4ED8\u304F\u306E\u3067\u3001\u9589\u5E97\u306B\u898B\u3048\u306A\u3044\u3088\u3046\u306B\uFF09
          vec4 h=hole(clamp(q0,r.xy+.001,r.zw-.001),r,D,v); vec2 q=h.xy, e=q+l.xy/max(l.z,.04)*h.z; float si=l.z>.02?sn*bx(e.x,r.x,r.z,.04)*(1.-smoothstep(r.w-.04,r.w+.04,e.y)):0., ai=am*.72;
          if(h.w>.5) z=(h.w<2.5&&h.w>1.5?vec3(.52,.52,.50):bc*.8+.1)*EW(si,ai*.8);
          else { // \u30AC\u30E9\u30B9\u306E\u5965\u306B\u3001\u5E97\u306E\u4E2D\u3092\u7BB1\u3068\u3057\u3066\u63CF\u304F
            vec4 rr=vec4(-.4,-.02,w2+.4,2.75); vec4 g=hole(q,rr,4.2,v); vec2 u=g.xy; float dd=g.z, ty=fract(r1*29.); vec3 wl=ty<.38?vec3(.84,.82,.77):ty<.72?vec3(.62,.50,.38):vec3(.88,.88,.86), s;
            if(g.w<1.5){ float a=g.w<.5?u.x:dd; s=wl;
              if(ty<.38){ vec2 cc=vec2(a/.21,u.y/.36); float hh=h21(floor(cc)+r1*31.), sf=step(u.y,1.8)*step(.10,fract(cc.y)); vec3 it=mix(vec3(.62,.58,.52),hh<.3?vec3(.66,.36,.30):hh<.55?vec3(.78,.70,.50):hh<.75?vec3(.40,.50,.60):vec3(.48,.56,.46),.75); s=mix(wl,mix(wl*.42,it,bx(fract(cc.x),.08,.92,.08)*step(.15,hh)*(1.-smoothstep(.35,.5,fract(cc.y)-.35-.3*hh))),sf*(1.-smoothstep(.06,.20,f.y))); }
              else if(ty<.72){ s*=1.-.30*smoothstep(1.02,1.0,u.y); s=mix(s,vec3(.80,.74,.60),bx(fract(a/.8),.18,.82,.03)*bx(u.y,1.45,1.95,.03)*.8); s=mix(s,vec3(.30,.22,.16),bx(u.y,.95,1.03,.02)); }
              else s=mix(s,vec3(.52,.58,.60),bx(fract(a/1.7),.12,.88,.02)*bx(u.y,.9,1.9,.02)*.6);
              s*=.60-.045*dd; }
            else if(g.w<2.5) s=(ty<.72&&ty>.38?vec3(.36,.29,.23):vec3(.50,.48,.45))*(.68-.06*dd); else { vec2 t=vec2(fract(u.x/1.6),fract(dd/1.4)); s=mix(vec3(.58),vec3(1.2,1.13,.98),bx(t.x,.22,.78,.04)*bx(t.y,.40,.60,.05)); }
            float ndv=max(-dot(rd,N),0.), F=.07+.93*pow(1.-ndv,5.); s=s*(1.-F)*.92+refl(rd,N,r1)*mix(F,1.,.12); em+=s*op*.75;
            float n3=max(2.,floor((r.z-r.x)/1.1+.5)), wx=(q.x-r.x)/(r.z-r.x)*n3, fx=fract(wx); float fr=1.-bx(fx*(r.z-r.x)/n3,.03,(r.z-r.x)/n3-.03,f.x)*bx(q.y,.07,r.w-.05,f.y); float ps=step(h11(floor(wx)*3.+r1*77.),.34)*bx(fx,.18,.72,.02)*bx(q.y,.85,1.55,f.y); s=mix(s,mix(vec3(.88,.86,.80),bc,.35*step(.5,fract(q.y*3.)))*EW(si,ai),ps*.92); if(ty>.72) s=mix(s,vec3(.80,.83,.84)*EW(si,ai),.78*(1.-smoothstep(1.25-f.y,1.25+f.y,q.y))); z=mix(s,vec3(r1<.5?.72:.22)*EW(si,ai),fr); if(ty>.38&&ty<.62&&n3>1.5){ float nx=(q0.x-w2*.5)/.42, on=bx(q0.x,w2*.5-1.05,w2*.5+1.05,f.x)*bx(q0.y,1.72-.02*sin(nx*3.),2.40,f.y)*(1.-bx(fract(nx+.5),.0,.035,f.x)); z=mix(z,mix(bc,vec3(.16,.22,.36),step(.6,fract(r1*57.)))*(.88+.12*sin(q0.x*21.))*EW(sn,am),on); } }
        }
        if(hu>.40&&hu<.75){ float a=bx(q0.y,2.22,2.55,f.y); vec3 st=mix(bc*.9,vec3(.90,.88,.83),step(.5,fract(q0.x/.44))); z=mix(z*(1.-.25*bx(q0.y,1.75,2.22,.10)),st*EW(sn,am),a); } // \u65E5\u3088\u3051
        c=mix(c,z,op); em*=op; }
      float sg=bx(q0.x,.08,w2-.08,f.x)*bx(q0.y,2.66,3.42,f.y); vec3 sc=bc*(1.-.18*(1.-bx(q0.x,.14,w2-.14,f.x)*bx(q0.y,2.72,3.36,f.y))); float sbk=sg; c=mix(c,sc*EW(sn,am),sbk); em=mix(em,sc*.62*step(.3,r1),sbk); c*=1.-.35*bx(q0.y,2.56,2.66,f.y+.01); }
    // \u4E0A\u306E\u3075\u3061\uFF1A\u9678\u5C4B\u6839\u306F\u7B20\u6728\u3001\u5E87\u306E\u3042\u308B\u5BB6\u306F\u5E87\u306E\u5F71
    if(bb>1.5){} else if(bb>.5){ float t=H-vA.y; c*=1.-(sn>.02?.46:.24)*(1.-smoothstep(.26,.44+f.y,t))*(1.-far*.5); } else { float t=bx(vA.y,H-.10,H+1.,f.y); c=mix(c,vec3(.74,.75,.75)*EW(sn,am),t*.75); c*=1.-.22*bx(vA.y,H-.16,H-.10,f.y); }
    c=light(c,vP)+em*uN; gl_FragColor=vec4(fog(c,vP),1.);
  }`});var xp=`(()=>{function St(t,e,n=2){let o=e&&e.length,r=o?e[0]*n:t.length,c=en(t,0,r,n,!0),f=[];if(!c||c.next===c.prev)return f;let i,u,l;if(o&&(c=Pn(t,e,c,n)),t.length>80*n){i=t[0],u=t[1];let x=i,a=u;for(let d=n;d<r;d+=n){let v=t[d],b=t[d+1];v<i&&(i=v),b<u&&(u=b),v>x&&(x=v),b>a&&(a=b)}l=Math.max(x-i,a-u),l=l!==0?32767/l:0}return yt(c,f,n,i,u,l,0),f}function en(t,e,n,o,r){let c;if(r===On(t,e,n,o)>0)for(let f=e;f<n;f+=o)c=nn(f/o|0,t[f],t[f+1],c);else for(let f=n-o;f>=e;f-=o)c=nn(f/o|0,t[f],t[f+1],c);return c&&ut(c,c.next)&&(mt(c),c=c.next),c}function ct(t,e){if(!t)return t;e||(e=t);let n=t,o;do if(o=!1,!n.steiner&&(ut(n,n.next)||W(n.prev,n,n.next)===0)){if(mt(n),n=e=n.prev,n===n.next)break;o=!0}else n=n.next;while(o||n!==e);return e}function yt(t,e,n,o,r,c,f){if(!t)return;!f&&c&&Un(t,o,r,c);let i=t;for(;t.prev!==t.next;){let u=t.prev,l=t.next;if(c?Ln(t,o,r,c):Fn(t)){e.push(u.i,t.i,l.i),mt(t),t=l.next,i=l.next;continue}if(t=l,t===i){f?f===1?(t=Tn(ct(t),e),yt(t,e,n,o,r,c,2)):f===2&&En(t,e,n,o,r,c):yt(ct(t),e,n,o,r,c,1);break}}}function Fn(t){let e=t.prev,n=t,o=t.next;if(W(e,n,o)>=0)return!1;let r=e.x,c=n.x,f=o.x,i=e.y,u=n.y,l=o.y,x=Math.min(r,c,f),a=Math.min(i,u,l),d=Math.max(r,c,f),v=Math.max(i,u,l),b=o.next;for(;b!==e;){if(b.x>=x&&b.x<=d&&b.y>=a&&b.y<=v&&Mt(r,i,c,u,f,l,b.x,b.y)&&W(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function Ln(t,e,n,o){let r=t.prev,c=t,f=t.next;if(W(r,c,f)>=0)return!1;let i=r.x,u=c.x,l=f.x,x=r.y,a=c.y,d=f.y,v=Math.min(i,u,l),b=Math.min(x,a,d),Z=Math.max(i,u,l),H=Math.max(x,a,d),z=Kt(v,b,e,n,o),I=Kt(Z,H,e,n,o),M=t.prevZ,m=t.nextZ;for(;M&&M.z>=z&&m&&m.z<=I;){if(M.x>=v&&M.x<=Z&&M.y>=b&&M.y<=H&&M!==r&&M!==f&&Mt(i,x,u,a,l,d,M.x,M.y)&&W(M.prev,M,M.next)>=0||(M=M.prevZ,m.x>=v&&m.x<=Z&&m.y>=b&&m.y<=H&&m!==r&&m!==f&&Mt(i,x,u,a,l,d,m.x,m.y)&&W(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;M&&M.z>=z;){if(M.x>=v&&M.x<=Z&&M.y>=b&&M.y<=H&&M!==r&&M!==f&&Mt(i,x,u,a,l,d,M.x,M.y)&&W(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;m&&m.z<=I;){if(m.x>=v&&m.x<=Z&&m.y>=b&&m.y<=H&&m!==r&&m!==f&&Mt(i,x,u,a,l,d,m.x,m.y)&&W(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Tn(t,e){let n=t;do{let o=n.prev,r=n.next.next;!ut(o,r)&&rn(o,n,n.next,r)&&gt(o,r)&&gt(r,o)&&(e.push(o.i,n.i,r.i),mt(n),mt(n.next),n=t=r),n=n.next}while(n!==t);return ct(n)}function En(t,e,n,o,r,c){let f=t;do{let i=f.next.next;for(;i!==f.prev;){if(f.i!==i.i&&jn(f,i)){let u=sn(f,i);f=ct(f,f.next),u=ct(u,u.next),yt(f,e,n,o,r,c,0),yt(u,e,n,o,r,c,0);return}i=i.next}f=f.next}while(f!==t)}function Pn(t,e,n,o){let r=[];for(let c=0,f=e.length;c<f;c++){let i=e[c]*o,u=c<f-1?e[c+1]*o:t.length,l=en(t,i,u,o,!1);l===l.next&&(l.steiner=!0),r.push(Cn(l))}r.sort(Hn);for(let c=0;c<r.length;c++)n=zn(r[c],n);return n}function Hn(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let o=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=o-r}return n}function zn(t,e){let n=Rn(t,e);if(!n)return e;let o=sn(n,t);return ct(o,o.next),ct(n,n.next)}function Rn(t,e){let n=e,o=t.x,r=t.y,c=-1/0,f;if(ut(t,n))return n;do{if(ut(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let a=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(a<=o&&a>c&&(c=a,f=n.x<n.next.x?n:n.next,a===o))return f}n=n.next}while(n!==e);if(!f)return null;let i=f,u=f.x,l=f.y,x=1/0;n=f;do{if(o>=n.x&&n.x>=u&&o!==n.x&&on(r<l?o:c,r,u,l,r<l?c:o,r,n.x,n.y)){let a=Math.abs(r-n.y)/(o-n.x);gt(n,t)&&(a<x||a===x&&(n.x>f.x||n.x===f.x&&In(f,n)))&&(f=n,x=a)}n=n.next}while(n!==i);return f}function In(t,e){return W(t.prev,t,e.prev)<0&&W(e.next,t,t.next)<0}function Un(t,e,n,o){let r=t;do r.z===0&&(r.z=Kt(r.x,r.y,e,n,o)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Gn(r)}function Gn(t){let e,n=1;do{let o=t,r;t=null;let c=null;for(e=0;o;){e++;let f=o,i=0;for(let l=0;l<n&&(i++,f=f.nextZ,!!f);l++);let u=n;for(;i>0||u>0&&f;)i!==0&&(u===0||!f||o.z<=f.z)?(r=o,o=o.nextZ,i--):(r=f,f=f.nextZ,u--),c?c.nextZ=r:t=r,r.prevZ=c,c=r;o=f}c.nextZ=null,n*=2}while(e>1);return t}function Kt(t,e,n,o,r){return t=(t-n)*r|0,e=(e-o)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Cn(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function on(t,e,n,o,r,c,f,i){return(r-f)*(e-i)>=(t-f)*(c-i)&&(t-f)*(o-i)>=(n-f)*(e-i)&&(n-f)*(c-i)>=(r-f)*(o-i)}function Mt(t,e,n,o,r,c,f,i){return!(t===f&&e===i)&&on(t,e,n,o,r,c,f,i)}function jn(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Wn(t,e)&&(gt(t,e)&&gt(e,t)&&Kn(t,e)&&(W(t.prev,t,e.prev)||W(t,e.prev,e))||ut(t,e)&&W(t.prev,t,t.next)>0&&W(e.prev,e,e.next)>0)}function W(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ut(t,e){return t.x===e.x&&t.y===e.y}function rn(t,e,n,o){let r=Pt(W(t,e,n)),c=Pt(W(t,e,o)),f=Pt(W(n,o,t)),i=Pt(W(n,o,e));return!!(r!==c&&f!==i||r===0&&Et(t,n,e)||c===0&&Et(t,o,e)||f===0&&Et(n,t,o)||i===0&&Et(n,e,o))}function Et(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Pt(t){return t>0?1:t<0?-1:0}function Wn(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&rn(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function gt(t,e){return W(t.prev,t,t.next)<0?W(t,e,t.next)>=0&&W(t,t.prev,e)>=0:W(t,e,t.prev)<0||W(t,t.next,e)<0}function Kn(t,e){let n=t,o=!1,r=(t.x+e.x)/2,c=(t.y+e.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&r<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(o=!o),n=n.next;while(n!==t);return o}function sn(t,e){let n=Ot(t.i,t.x,t.y),o=Ot(e.i,e.x,e.y),r=t.next,c=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,o.next=n,n.prev=o,c.next=o,o.prev=c,o}function nn(t,e,n,o){let r=Ot(t,e,n);return o?(r.next=o.next,r.prev=o,o.next.prev=r,o.next=r):(r.prev=r,r.next=r),r}function mt(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Ot(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function On(t,e,n,o){let r=0;for(let c=e,f=n-o;c<n;c+=o)r+=(t[f]-t[c])*(t[c+1]+t[f+1]),f=c;return r}var cn=Math.PI*2,it=500,bt=60,vt=12,fn=Math.ceil((it+bt*2)/vt),ht=it+bt*2,Ht=(()=>{let t=Math.hypot(-.08,1,.98);return{x:-.08/t,y:1/t,z:.98/t}})(),ln=-Ht.x/Ht.y,un=Ht.z/Ht.y,dt=(t,e,n)=>Math.max(e,Math.min(n,t)),wt=(t,e,n=0,o=0)=>{let r=[],c=0,f=0;for(;e+1<t.length;e+=2)c+=t[e],f+=t[e+1],r.push([c/10+n,f/10+o]);return r},G=t=>{let e=parseInt(t.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]};function zt(t){let e=0,n=[0];for(let o=1;o<t.length;o++)e+=Math.hypot(t[o][0]-t[o-1][0],t[o][1]-t[o-1][1]),n.push(e);return n}function xt(t,e,n){let o=1,r=t.length-1;for(;o<r;){let x=o+r>>1;e[x]<n?o=x+1:r=x}let c=o,f=e[c]-e[c-1]||1,i=(n-e[c-1])/f,u=t[c-1],l=t[c];return[u[0]+(l[0]-u[0])*i,u[1]+(l[1]-u[1])*i,(l[0]-u[0])/f,(l[1]-u[1])/f]}var Vt=(t,e)=>t.map((n,o)=>{let r=t[Math.max(0,o-1)],c=t[Math.min(t.length-1,o+1)],f=-(c[1]-r[1]),i=c[0]-r[0],u=Math.hypot(f,i)||1;f/=u,i/=u;let l=1;if(o&&o<t.length-1){let x=Math.hypot(n[0]-r[0],n[1]-r[1])||1,a=(-(n[1]-r[1])*f+(n[0]-r[0])*i)/x;l=1/Math.max(.6,a)}return[n[0]+f*e*l,n[1]+i*e*l]});function Rt(t,e){let n=1e9;for(let o=1;o<e.length;o++){let r=e[o-1][0],c=e[o-1][1],f=e[o][0]-r,i=e[o][1]-c,u=f*f+i*i||1,l=dt(((t[0]-r)*f+(t[1]-c)*i)/u,0,1),x=Math.hypot(r+f*l-t[0],c+i*l-t[1]);x<n&&(n=x)}return n}var At=(t,e,n,o)=>e>t[0]-o&&e<t[2]+o&&n>t[1]-o&&n<t[3]+o,hn=t=>{let e=[1e9,1e9,-1e9,-1e9];for(let n of t)e[0]=Math.min(e[0],n[0]),e[1]=Math.min(e[1],n[1]),e[2]=Math.max(e[2],n[0]),e[3]=Math.max(e[3],n[1]);return e},Sn={c:1,cc:1},ft=class{constructor(e){this.sz=e,this.d={};for(let n in e)this.d[n]=[];this.i=[],this.n=0}v(e){for(let n in this.sz){let o=e[n];if(this.sz[n]===1)this.d[n].push(o);else for(let r=0;r<this.sz[n];r++)this.d[n].push(o[r])}return this.n++}tri(e,n,o){this.i.push(e,n,o)}quad(e,n,o,r){this.i.push(e,n,o,e,o,r)}out(){let e={n:this.n,at:{}};for(let n in this.sz){let o=this.d[n];if(Sn[n]){let r=this.sz[n],c=new Uint8Array(this.n*4);for(let f=0;f<this.n;f++)for(let i=0;i<r;i++)c[f*4+i]=Math.round(dt(o[f*r+i],0,1)*255);e.at[n]=[c,4,1]}else e.at[n]=[new Float32Array(o),this.sz[n],0]}return e.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),e}};function Xt(t,e,n,o,r,c,f,i,u,l=0){let x=Math.cos(r),a=Math.sin(r),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(v=>[e+x*v[0]*c/2-a*v[1]*f/2,n+a*v[0]*c/2+x*v[1]*f/2]);for(let v=0;v<4;v++){let b=d[v],Z=d[(v+1)%4],H=Math.hypot(Z[0]-b[0],Z[1]-b[1]),z=[(Z[1]-b[1])/H,0,(Z[0]-b[0])/H],I=[[b,o],[Z,o],[Z,o+i],[b,o+i]].map(M=>t.v({position:[M[0][0],M[1],-M[0][1]],normal:z,c:u,e:l}));t.quad(...I)}t.quad(...d.map(v=>t.v({position:[v[0],o+i,-v[1]],normal:[0,1,0],c:u,e:l})))}function xn(t,e,n,o,r){let c=new Uint32Array(r*r+1),f=x=>dt(x,0,r-1),i=x=>{let a=x*5;return[f(Math.floor((Math.min(t[a],t[a+2])-n)/vt)),f(Math.floor((Math.max(t[a],t[a+2])-n)/vt)),f(Math.floor((Math.min(t[a+1],t[a+3])-o)/vt)),f(Math.floor((Math.max(t[a+1],t[a+3])-o)/vt))]};for(let x=0;x<e;x++){let a=i(x);for(let d=a[0];d<=a[1];d++)for(let v=a[2];v<=a[3];v++)c[d*r+v+1]++}for(let x=0;x<r*r;x++)c[x+1]+=c[x];let u=c.slice(),l=new Uint32Array(c[r*r]);for(let x=0;x<e;x++){let a=i(x);for(let d=a[0];d<=a[1];d++)for(let v=a[2];v<=a[3];v++)l[u[d*r+v]++]=x}return[c,l]}var Ut=1,Jt=()=>(Ut=Ut*16807%2147483647,Ut/2147483647),It=t=>t[Math.floor(Jt()*t.length)],Vn=["#e9e4da","#dcd6c8","#cfc8bb","#f0eee9","#c9bfae","#b9b2a6","#d8cbb5","#a89f94","#e3ddd6","#8f877e","#d3d8d6"].map(G),Xn=["#e8e6e1","#d9d4cb","#c8a98c","#b98c6e","#dcdad6","#a7a39d","#cfc3b2","#e2dccf","#9f7f6a"].map(G),Bn=["#dfe1e2","#cfd2d4","#c9b8a6","#b7bcc0","#e6e0d6"].map(G),Jn=["#dedbd3","#cfccc4","#e6e2d8"].map(G),an=["#4c5157","#5d5550","#6b4a3f","#3f4a57","#59605a","#7a6a5d","#454545","#51606b","#6d625a"].map(G),pn=["#b9bcbb","#a9adac","#9fb0a6","#c4c3be","#aeb4b0"].map(G),Qt=t=>{let e=[];for(let r of t)e.push(r[0],r[1]);let n=St(e,null,2),o=[];for(let r=0;r<n.length;r+=3)o.push([n[r],n[r+1],n[r+2]]);return o},q=null;function Qn(t,e,n,o,r,c,f,i,u,l,x){let a=e[0],d=e[1],v=e[2]/10*Math.PI/180,b=Math.cos(v),Z=Math.sin(v),H=(F,B)=>[a+b*F-Z*B,d+Z*F+b*B],z=.32,I=(o-n)/(c/2),M=n-z*I,m=r/2+z,R=c/2+z,X=f===1?m:Math.max(.05,r/2-c*.42),J=(F,B)=>{let S=F.map(C=>{let D=H(C[0],C[1]);return t.v({position:[D[0],C[2],-D[1]],normal:B,c:u,e:0})});for(let C=1;C+1<S.length;C++)t.tri(S[0],S[C],S[C+1])},et=(F,B)=>{let S=[b*F-Z*B,Z*F+b*B],C=Math.hypot(1,I);return[S[0]*I/C,1/C,-S[1]*I/C]};J([[-X,0,o],[X,0,o],[m,R,M],[-m,R,M]],et(0,1)),J([[-X,0,o],[X,0,o],[m,-R,M],[-m,-R,M]],et(0,-1));let N=(F,B,S)=>{let C=[b*S[0]-Z*S[1],0,-(Z*S[0]+b*S[1])],D=u.map(ot=>ot*.55+.3),lt=[F,B,[B[0],B[1],B[2]-.17],[F[0],F[1],F[2]-.17]].map(ot=>{let Zt=H(ot[0],ot[1]);return t.v({position:[Zt[0],ot[2],-Zt[1]],normal:C,c:D,e:.003})});t.quad(...lt)};N([-m,R,M],[m,R,M],[0,1]),N([-m,-R,M],[m,-R,M],[0,-1]);for(let F of[1,-1])f===2?N([F*m,-R,M],[F*m,R,M],[F,0]):(N([F*m,-R,M],[F*m,0,o],[F,0]),N([F*m,0,o],[F*m,R,M],[F,0]));if(f===2)J([[X,0,o],[m,R,M],[m,-R,M]],et(1,0)),J([[-X,0,o],[-m,R,M],[-m,-R,M]],et(-1,0));else for(let F of[1,-1]){let B=[[F*r/2,c/2,n],[F*r/2,-c/2,n],[F*r/2,0,o]],S=[b*F,0,-Z*F],C=B.map(D=>{let lt=H(D[0],D[1]);return l.v({position:[lt[0],D[2],-lt[1]],a:[c/2-F*D[1],D[2]],w:[c,n,40,x],c:i,n2:[S[0],S[2]]})});F>0?l.tri(C[1],C[0],C[2]):l.tri(C[0],C[1],C[2])}}var Mn=(t,e)=>t===0?e>5?.3:0:e>6?.55:.3;function _n(t,e,n,o,r){let c=e.length,f=.22,i=r.map(l=>l*.6+.32),u=e.map((l,x)=>{let a=e[(x+c-1)%c],d=e[(x+1)%c],v=l[0]-a[0],b=l[1]-a[1],Z=d[0]-l[0],H=d[1]-l[1],z=Math.hypot(v,b)||1,I=Math.hypot(Z,H)||1;v/=z,b/=z,Z/=I,H/=I;let M=-b-H,m=v+Z,R=Math.hypot(M,m)||1;M/=R,m/=R;let X=f/Math.max(.5,-b*M+v*m);return[l[0]+M*X,l[1]+m*X]});for(let l=0;l<c;l++){let x=(l+1)%c,a=e[l],d=e[x],v=u[l],b=u[x],Z=Math.hypot(d[0]-a[0],d[1]-a[1]);if(Z<.4)continue;let H=[-(d[1]-a[1])/Z,0,-(d[0]-a[0])/Z],z=(R,X,J,et)=>t.v({position:[R[0],X,-R[1]],normal:J,c:i,e:et}),I=[0,1,0];t.quad(z(a,n,I,.003),z(d,n,I,.003),z(b,n,I,.003),z(v,n,I,.003)),t.quad(z(v,n,H,.003),z(b,n,H,.003),z(b,n-o,H,.003),z(v,n-o,H,.003));let M=ln*o,m=un*o;if(H[0]*M-H[2]*m>.12*o){let R=n-o+.03;t.quad(z(v,R,I,.004),z(b,R,I,.004),z([b[0]+M,b[1]+m],R,I,.004),z([v[0]+M,v[1]+m],R,I,.004))}}}function $n(t,e,n){let o=G("#8e979b"),r=5.2,c=Qt(t),f=G("#a9a7a0");for(let[i,u]of[[r+.35,o],[r,G("#d9dcdc")],[1.05,f]]){let l=t.map(x=>n.v({position:[x[0],i,-x[1]],normal:[0,i===r?-1:1,0],c:u,e:i===r?.8:0}));for(let x of c)n.tri(l[x[0]],l[x[1]],l[x[2]])}for(let i=0;i<t.length;i++){let u=t[i],l=t[(i+1)%t.length],x=Math.hypot(l[0]-u[0],l[1]-u[1]),a=[(l[1]-u[1])/x,0,(l[0]-u[0])/x];for(let[d,v,b]of[[r,r+.35,G("#6d7a80")],[0,1.05,f]])n.quad(...[[u,d],[l,d],[l,v],[u,v]].map(Z=>n.v({position:[Z[0][0],Z[1],-Z[0][1]],normal:a,c:b,e:0})));for(let d=3;d<x;d+=9)Xt(n,u[0]+(l[0]-u[0])*d/x-a[0]*.9,u[1]+(l[1]-u[1])*d/x+a[2]*.9,1,0,.22,.22,r-1,G("#77868c"))}}function Bt(t,e){let n=zt(t),o=[],r=null,c=0;for(let f=1;f<t.length;f++){let i=t[f-1],u=t[f],l=u[0]-i[0],x=u[1]-i[1],a=0,d=1,v=!0;for(let[Z,H,z]of[[l,e[0]-i[0],e[2]-i[0]],[x,e[1]-i[1],e[3]-i[1]]]){if(Math.abs(Z)<1e-9){(H>0||z<0)&&(v=!1);continue}let I=H/Z,M=z/Z;if(I>M){let m=I;I=M,M=m}a=Math.max(a,I),d=Math.min(d,M)}if(!v||a>=d){r&&(o.push([r,c]),r=null);continue}let b=Z=>[i[0]+l*Z,i[1]+x*Z];r||(r=[b(a)],c=n[f-1]+a*(n[f]-n[f-1])),r.push(b(d)),d<1&&(o.push([r,c]),r=null)}return r&&o.push([r,c]),o.filter(f=>f[0].length>1)}function Nn(t,e,n){let o=t*it,r=e*it,c=[o,r,o+it,r+it],f=o-bt,i=r-bt;Ut=((t*7919+e*104729)%2147483646+2147483646)%2147483646+1;let u=new ft({position:3,a:2,w:4,c:3,n2:2}),l=new ft({position:3,normal:3,c:3,e:1}),x=new ft({position:3,c:3,t:1,k:1}),a=new ft({position:3,normal:3,c:3,e:1}),d=[],v=(n.r||[]).map(s=>({w:s[0]/10,p:wt(s,1,o,r)})),b=v.concat((n.r2||[]).map(s=>({w:s[0]/10,p:wt(s,1,o,r)}))),Z=q.main.filter(s=>s.b[0]<c[2]+40&&s.b[2]>c[0]-40&&s.b[1]<c[3]+40&&s.b[3]>c[1]-40),H=new Map,z=(s,h,p)=>{let g=Math.ceil(Math.hypot(h[0]-s[0],h[1]-s[1])/10);for(let L=0;L<=g;L++){let P=Math.floor((s[0]+(h[0]-s[0])*L/g)/20)*4096+Math.floor((s[1]+(h[1]-s[1])*L/g)/20),y=H.get(P);y||H.set(P,y=[]),(y[y.length-1]===void 0||y[y.length-1][0]!==s||y[y.length-1][1]!==h)&&y.push([s,h,p])}};for(let s of b)for(let h=1;h<s.p.length;h++)z(s.p[h-1],s.p[h],s.w/2);for(let s of Z)for(let h=1;h<s.p.length;h++){let p=s.p[h-1],g=s.p[h];Math.min(p[0],g[0])<c[2]+40&&Math.max(p[0],g[0])>c[0]-40&&Math.min(p[1],g[1])<c[3]+40&&Math.max(p[1],g[1])>c[1]-40&&z(p,g,s.f)}let I=(s,h,p,g)=>{let L=Math.floor(s/20),P=Math.floor(h/20),y=5.5,k=!1;for(let A=L-1;A<=L+1;A++)for(let w=P-1;w<=P+1;w++){let T=H.get(A*4096+w);if(T)for(let[E,tt,at]of T){let rt=tt[0]-E[0],st=tt[1]-E[1],pt=dt(((s-E[0])*rt+(h-E[1])*st)/(rt*rt+st*st||1),0,1),Lt=E[0]+rt*pt-s,Q=E[1]+st*pt-h,K=Math.hypot(Lt,Q)||1;K-at<y&&(y=K-at,k=(Lt*p+Q*g)/K>.6)}}return k},M=new Uint16Array(ht*ht),m=new Map((n.L||[]).map(s=>[s[1],s[0]])),R=[];(n.b||[]).forEach((s,h)=>{let p=s[0]/10,g=s[1]%10,L=Math.floor(s[1]/10)%10,P=s[1]>=100,y=wt(s,L?7:2,o,r),k=L?[s[2]/10+o,s[3]/10+r,s[4],s[5]/10,s[6]/10]:null;{let Q=y.length,K=Math.round((p-(L||g===4?0:Mn(g,p)))*10),_=1e9,Y=-1e9;for(let j of y)_=Math.min(_,j[1]),Y=Math.max(Y,j[1]);for(let j=Math.max(0,Math.floor(_-i));j<Math.min(ht,Y-i);j++){let O=j+.5+i,V=[];for(let U=0;U<Q;U++){let $=y[U],nt=y[(U+1)%Q];$[1]>O!=nt[1]>O&&V.push($[0]+(O-$[1])/(nt[1]-$[1])*(nt[0]-$[0]))}V.sort((U,$)=>U-$);for(let U=0;U+1<V.length;U+=2)for(let $=Math.max(0,Math.round(V[U]-f));$<Math.min(ht,V[U+1]-f);$++){let nt=j*ht+$;M[nt]<K&&(M[nt]=K)}}}if(g===4){$n(y,p,l);return}let A=It(g===0?Vn:g===1?Xn:g===2?Bn:Jn),w=Jt(),T=p,E,tt,at=0;k&&(E=k[3],tt=k[4],at=Math.min(2.4,tt*.27,p*.34),T=p-at);let rt=g===2?w>.22:g===1&&p>7.5&&w>.4,st=0,pt=0;if(rt){let Q=0;for(let K=0;K<y.length;K++){let _=y[K],Y=y[(K+1)%y.length],j=Y[0]-_[0],O=Y[1]-_[1],V=Math.hypot(j,O);if(V<3)continue;let U=Math.min(V,34)*(.35+Math.max(-.25,j/V));U>Q&&(Q=U,st=O/V,pt=-j/V)}}for(let Q=0;Q<y.length;Q++){let K=y[Q],_=y[(Q+1)%y.length],Y=_[0]-K[0],j=_[1]-K[1],O=Math.hypot(Y,j);if(O<.05)continue;let V=j/O,U=-Y/O,$=O>2.2&&I((K[0]+_[0])/2,(K[1]+_[1])/2,V,U),nt=V*st+U*pt,Wt=g===0?$||U<-.6&&O>5&&w>.35?1:0:rt?nt>.86&&O>2.4?2:nt<-.86&&O>4.5?5:6:g===1?$||O>9?3:6:g===2?3:4;$&&(P||g===1&&p>15&&w<.3||g===2&&w<.4)&&O>2.6&&(Wt+=10),k&&(Wt+=L===1&&Math.abs(V*Math.cos(k[2]/10*Math.PI/180)+U*Math.sin(k[2]/10*Math.PI/180))>.7?40:20);let An=[O,T,Wt,w],Zn=[V,-U],Tt=(qt,kn,tn)=>u.v({position:[qt[0],tn,-qt[1]],a:[kn,tn],w:An,c:A,n2:Zn});u.quad(Tt(K,0,0),Tt(_,O,0),Tt(_,O,T),Tt(K,0,T)),d.push(K[0],K[1],_[0],_[1],0)}let Lt=Qt(y);if(k)Qn(l,k,T,p,E,tt,L,A,It(an),u,w);else{let Q=Mn(g,p),K=p-Q;Q&&_n(l,y,p,Q,A);let _=It(g===0&&Jt()<.55?an:pn),Y=y.map(j=>l.v({position:[j[0],K,-j[1]],normal:[0,1,0],c:_,e:0}));for(let j of Lt)l.tri(Y[j[0]],Y[j[1]],Y[j[2]]);if(g===1&&p>13||g===2){let j=y.reduce((V,U)=>V+U[0],0)/y.length,O=y.reduce((V,U)=>V+U[1],0)/y.length;Xt(l,j,O,p,Math.atan2(y[1][1]-y[0][1],y[1][0]-y[0][0]),3.4,2.6,2.5,A,2e-4)}}m.has(h)&&R.push([m.get(h),p+.5,y])});let X=(s,h,p,g,L)=>x.v({position:[s,0,-h],c:p,t:g,k:L}),J=(s,h,p,g,L,P=0)=>{let y=Vt(s,h),k=Vt(s,p),A=X(y[0][0],y[0][1],g,L,P),w=X(k[0][0],k[0][1],g,L,P);for(let T=1;T<s.length;T++){let E=X(y[T][0],y[T][1],g,L,P),tt=X(k[T][0],k[T][1],g,L,P);x.quad(A,w,tt,E),A=E,w=tt}},et=s=>Math.abs(s[0]-c[0])<.12||Math.abs(s[0]-c[2])<.12||Math.abs(s[1]-c[1])<.12||Math.abs(s[1]-c[3])<.12,N=(s,h,p,g,L=0)=>{if(et(s))return;let P=X(s[0],s[1],p,g,L),y=-1;for(let k=0;k<=10;k++){let A=k/10*cn,w=X(s[0]+Math.cos(A)*h,s[1]+Math.sin(A)*h,p,g,L);y>=0&&x.tri(P,y,w),y=w}},F=G("#83878a"),B=G("#777c80"),S=G("#eceeec"),C=G("#9fb37d"),D=G("#b7ae98"),lt=G("#cbc7bd"),ot=G("#d9d6cd"),Zt=G("#7fa6b8");for(let s of n.o||[]){let h=wt(s,1,o,r),p=h.map(g=>X(g[0],g[1],s[0]?C:D,s[0]?2:0,2));for(let g of Qt(h))x.tri(p[g[0]],p[g[1]],p[g[2]])}for(let[s,h]of q.riv)for(let[p]of Bt(h,c))J(p,-s/2,s/2,Zt,6,2);let _t=(s,h)=>s.un.some(p=>h>=p[0]&&h<=p[1]),kt=[];for(let s of Z)for(let[h,p]of Bt(s.p,c)){let g=zt(h),L=g[g.length-1],P=[0,L];for(let y of s.un)for(let k of y)k-p>.5&&k-p<L-.5&&P.push(k-p);P.sort((y,k)=>y-k);for(let y=1;y<P.length;y++){let k=P[y-1],A=P[y],w=[xt(h,g,k).slice(0,2)];for(let T=0;T<h.length;T++)g[T]>k+.01&&g[T]<A-.01&&w.push(h[T]);w.push(xt(h,g,A).slice(0,2)),kt.push([s,w,p+k,_t(s,p+(k+A)/2)?1:0])}}for(let[s,h,,p]of kt)J(h,-s.f,s.f,lt,3,p),J(h,-s.h-.22,s.h+.22,ot,3,p);for(let s of v)J(s.p,-s.w/2,s.w/2,F,1),N(s.p[0],s.w/2,F,1),N(s.p[s.p.length-1],s.w/2,F,1);for(let s of v)if(s.w>=4.3){let h=s.w/2-.42;J(s.p,-h,h,S,5),N(s.p[0],h,S,5),N(s.p[s.p.length-1],h,S,5)}for(let s of v){let h=s.w>=4.3?s.w/2-.56:s.w/2-.3;J(s.p,-h,h,F,1),N(s.p[0],h,F,1),N(s.p[s.p.length-1],h,F,1)}for(let[s,h,,p]of kt)J(h,-s.h,s.h,B,1,p),N(s.p[0],At(c,s.p[0][0],s.p[0][1],0)?s.h:0,B,1),N(s.p[s.p.length-1],At(c,s.p[s.p.length-1][0],s.p[s.p.length-1][1],0)?s.h:0,B,1);let yn=(s,h,p)=>Z.some(g=>g!==h&&Rt(s,g.p)<g.h+p),Ft=(s,h,p,g,L,P)=>{let y=h[h.length-1],k=L+P;for(let A=2;A<y-2;A+=k){let w=xt(s.p,h,A);if(!At(c,w[0],w[1],0))continue;let T=xt(s.p,h,Math.min(y,A+L)),E=[w[0]-w[3]*p,w[1]+w[2]*p];yn(E,s,1.5)||J([E,[T[0]-T[3]*p,T[1]+T[2]*p]],-g/2,g/2,S,5,_t(s,A)?1:0)}};for(let s of Z){if(!kt.some(A=>A[0]===s))continue;let h=s.L,p=s.md?s.h>12?2.1:.9:0,g=(s.h-p-.9)/s.n;for(let A of[1,-1]){Ft(s,h,A*(s.h-.7),.16,4,0);for(let w=1;w<s.n;w++)Ft(s,h,A*(p+.2+g*w),.14,5,5);p&&Ft(s,h,A*(p+.1),.16,4,0)}if(p||Ft(s,h,0,.16,5,5),!s.md)continue;let L=h[h.length-1],P=s.h>12?1.7:.55,y=[],k=()=>{y.length>2&&Yn(a,y,P),y=[]};for(let A=0;A<=L;A+=3){let w=xt(s.p,h,A);if(!At(c,w[0],w[1],3)){k();continue}if(q.br&&s===q.main[q.br.m]&&Math.abs(A-q.br.s)<q.br.R+2){k();continue}Z.some(E=>E!==s&&Rt(w,E.p)<E.h+5)||b.some(E=>E.w>4.6&&Math.min(Math.hypot(E.p[0][0]-w[0],E.p[0][1]-w[1]),Math.hypot(E.p[E.p.length-1][0]-w[0],E.p[E.p.length-1][1]-w[1]))<E.w/2+4.5)||q.rail.some(E=>Rt(w,E)<8)?k():y.push(w)}k()}let gn=G("#8d8378"),mn=G("#b9bec2");for(let s of q.rail)for(let[h]of Bt(s,c)){J(h,-4.6,4.6,gn,4,1);for(let p of[-2.42,-1.35,1.35,2.42])J(h,p-.05,p+.05,mn,5,1)}let $t=new Int16Array(15625).fill(-1);{let s=0,h=n.ag||[];for(let p=0;p<h.length;p+=2)$t.fill(h[p],s,s+h[p+1]),s+=h[p+1]}let Nt=(s,h)=>{let p=new Float32Array(s.length*16);return s.forEach((g,L)=>{let[P,y,k,A,w]=h(g),T=Math.cos(k),E=Math.sin(k);p.set([T*A,0,-E*A,0,0,w,0,0,E*A,0,T*A,0,P,0,-y,1],L*16)}),p},Gt=n.t||[],Ct=n.e||[],vn=Nt(Gt,s=>[s[0]/10+o,s[1]/10+r,s[0],s[2]/10*.95,s[2]/10]),bn=Nt(Ct,s=>[s[0]/10+o,s[1]/10+r,s[2]*Math.PI/180,1,1]),Yt=[];for(let s of Ct){if(s[3]<0)continue;let h=Ct[s[3]];for(let[p,g]of[[-.75,8.8],[0,8.8],[.75,8.8],[.5,7.95],[0,6.2]]){let L=A=>{let w=A[2]*Math.PI/180;return[A[0]/10+o-Math.sin(w)*p,A[1]/10+r+Math.cos(w)*p]},P=L(h),y=L(s),k=null;for(let A=0;A<=5;A++){let w=A/5,T=[P[0]+(y[0]-P[0])*w,g-(g<7?.55:.4)*4*w*(1-w),-(P[1]+(y[1]-P[1])*w)];k&&Yt.push(...k,...T),k=T}}}let Dt=new Uint8Array(Gt.length);Gt.forEach((s,h)=>{Dt[h]=(Math.abs(s[0])+Math.abs(s[1]))%5});let jt=new Float32Array(d),[dn,wn]=xn(jt,jt.length/5,f,i,fn);return{i:t,j:e,W:u.out(),R:l.out(),g:x.out(),pr:a.n?a.out():null,seg:jt,gs:dn,gi:wn,HT:M,AG:$t,an:n.an||[],tm:vn,tc:Dt,pm:bn,lp:new Float32Array(Yt),rd:v,ed:R,nb:(n.b||[]).length}}function Yn(t,e,n){let o=G("#c8c6be"),r=G("#5f7a4e"),c=null;e.forEach(f=>{let i=-f[3],u=f[2],l=(a,d,v,b)=>t.v({position:[f[0]+i*a,d,-(f[1]+u*a)],normal:v,c:b,e:0}),x=[l(-n,0,[-i,0,u],o),l(-n,.22,[-i,0,u],o),l(-n,.22,[0,1,0],o),l(n,.22,[0,1,0],o),l(n,.22,[i,0,-u],o),l(n,0,[i,0,-u],o)];if(n>1&&x.push(l(-n*.72,.62,[0,1,0],r),l(n*.72,.62,[0,1,0],r),l(-n*.72,.2,[-i,.3,u],r),l(-n*.72,.62,[-i,.3,u],r),l(n*.72,.2,[i,.3,-u],r),l(n*.72,.62,[i,.3,-u],r)),c)for(let a=0;a<x.length;a+=2)t.quad(c[a],c[a+1],x[a+1],x[a]);c=x})}self.onmessage=t=>{let e=t.data;if(e.init){q=e.init,q.main.forEach(o=>{o.b=hn(o.p),o.L=zt(o.p),o.un=o.un||[]});return}let n=o=>fetch(e.url).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(r=>{let c=Nn(e.i,e.j,r),f=[c.seg.buffer,c.gs.buffer,c.gi.buffer,c.HT.buffer,c.AG.buffer,c.tm.buffer,c.tc.buffer,c.pm.buffer,c.lp.buffer];for(let i of["W","R","g","pr"])if(c[i]){f.push(c[i].ix.buffer);for(let u in c[i].at)f.push(c[i].at[u][0].buffer)}self.postMessage(c,f)}).catch(r=>{o<3?setTimeout(()=>n(o+1),700*o):self.postMessage({i:e.i,j:e.j,err:String(r)})});n(1)};})();
`;var t1=new Float32Array(0);function e1(){this.array=t1}var Mu=(i,t,e)=>{let n=new Ue(i,t,!!e);return n.onUpload(e1),n};function qn(i){let t=new ke;for(let e in i.at){let[n,s,r]=i.at[e];t.setAttribute(e,Mu(n,s,r))}return t.setIndex(Mu(i.ix,1)),t}var n1=["#5f8a4a","#6c9450","#517a45","#7d9a55","#a59a4e"].map(i=>new xe(...Qe(i)));function vp(i,t,e,n,s,r,o,a){let l=[yu({}),yu({CUT:1})],c=[fu({}),fu({CUT:1})],f=new Map,v=new Set,d=(P,U)=>P+"_"+U,u=di();for(let P=0;P<e.keys.length;P+=2)v.add(d(e.keys[P],e.keys[P+1]));let m=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-1)),b=URL.createObjectURL(new Blob([xp],{type:"text/javascript"})),x=[],_=0,M=[],C=[];for(let P=0;P<m;P++){let U=new Worker(b);U.postMessage({init:{main:n,rail:s,riv:e.riv.map(G=>[G[0],Yi(G,1).map(q=>[q[0]*10,q[1]*10])]),br:r}}),U.onmessage=G=>{U.n--,_--;let q=G.data,at=f.get(d(q.i,q.j));if(at){if(q.err){at.st=0,at.bad=(at.bad||0)+1,at.t=performance.now();return}at.o=q,at.st=2,M.push(at)}},U.n=0,x.push(U)}let y=(P,U,G)=>Math.hypot(Math.max(P.i*ue-U,0,U-P.i*ue-ue),Math.max(P.j*ue-G,0,G-P.j*ue-ue));function L(P,U,G,q,at){let h=[],et=Math.floor((P-G)/ue),ft=Math.floor((P+G)/ue),ht=Math.floor((U-G)/ue),mt=Math.floor((U+G)/ue);for(let ut=et;ut<=ft;ut++)for(let Tt=ht;Tt<=mt;Tt++){let Qt=d(ut,Tt);if(!v.has(Qt))continue;let St=f.get(Qt),jt=y({i:ut,j:Tt},P,U);jt>G||(St||(St={i:ut,j:Tt,k:Qt,st:0,m:[]},f.set(Qt,St)),St.st===0&&!(St.bad>4&&performance.now()-St.t<15e3)&&h.push([jt-.35*((ut+.5)*ue-P)*q-.35*((Tt+.5)*ue-U)*at,St]))}h.sort((ut,Tt)=>ut[0]-Tt[0]);for(let[,ut]of h){if(_>=m*2)break;let Tt=x.reduce((Qt,St)=>St.n<Qt.n?St:Qt);Tt.n++,_++,ut.st=1,Tt.postMessage({i:ut.i,j:ut.j,url:new URL(t(ut.k),document.baseURI).href})}for(let ut of f.values())y(ut,P,U)>G+420&&w(ut);return h.length+_}function w(P){f.delete(P.k);let U=M.indexOf(P);U>=0&&M.splice(U,1);for(let G of P.m)i.remove(G),C.push(G);P.m=[],a(P,!1)}function p(P){for(let U=0;U<2&&C.length;U++){let G=C.pop();G.geometry.dispose(),G.isInstancedMesh&&G.dispose()}for(;P-- >0&&M.length;){let U=M[0];A(U)||(M.shift(),U.st=3,U.o=null,a(U,!0))}return M.length}let S=P=>new oi(new $((P.i+.5)*ue,30,-(P.j+.5)*ue),ue*.86);function N(P,U,G,q){return U.matrixAutoUpdate=!1,U.geometry.boundingSphere=S(P),U.renderOrder=G,U.near=q,i.add(U),P.m.push(U),U}function A(P){let U=P.o,G=P.p=(P.p||0)+1;if(G===1)return Object.assign(P,{seg:U.seg,gs:U.gs,gi:U.gi,HT:U.HT,AG:U.AG,an:U.an,rd:U.rd,seen:new Int32Array(U.seg.length/5),nb:U.nb,ed:U.ed}),U.g.n&&N(P,new he(qn(U.g),cp),-9.6),!0;if(G===2)return U.W.n&&(N(P,new he(qn(U.W),l[0]),0).mt=l),!0;if(G===3){if(U.R.n){let q=N(P,new he(qn(U.R),c[0]),0);q.mt=c,q.layers.enable(1)}return!0}if(G===4)return U.pr&&N(P,new he(qn(U.pr),u),0,700),!0;if(G===5){if(U.tm.length){let q=U.tm.length/16,at=new os(o.tree,u,q);at.instanceMatrix=new rs(U.tm,16);for(let h=0;h<q;h++)at.setColorAt(h,n1[U.tc[h]]);at.boundingSphere=S(P),N(P,at,0,620).layers.enable(1)}if(U.pm.length){let q=new os(o.pole,u,U.pm.length/16);q.instanceMatrix=new rs(U.pm,16),q.boundingSphere=S(P),N(P,q,0,260).layers.enable(1)}if(U.lp.length){let q=new ke;q.setAttribute("position",Mu(U.lp,3)),N(P,new ao(q,up),5,160)}return!0}return!1}function O(P,U,G,q,at,h){for(let et of f.values()){let ft=Math.hypot(y(et,P,U),G),ht=h&&Math.min(y(et,P,U),y(et,q,at))<30?1:0;for(let mt of et.m)mt.visible=!mt.near||ft<mt.near,mt.mt&&(mt.material=mt.mt[ht])}}let D=[];function F(P,U,G){D.length=0;let q=Math.floor((P-on+G)/ue),at=Math.floor((P+on-G)/ue),h=Math.floor((U-on+G)/ue),et=Math.floor((U+on-G)/ue);for(let ft=q;ft<=at;ft++)for(let ht=h;ht<=et;ht++){let mt=f.get(d(ft,ht));mt&&mt.HT&&D.push(mt)}return D}function I(P,U){let G=0,q=Math.floor((P-on)/ue),at=Math.floor((P+on)/ue),h=Math.floor((U-on)/ue),et=Math.floor((U+on)/ue);for(let ft=q;ft<=at;ft++)for(let ht=h;ht<=et;ht++){let mt=f.get(d(ft,ht));if(!mt||!mt.HT)continue;let ut=Math.floor(P-ft*ue+on),Tt=Math.floor(U-ht*ue+on);if(ut>=0&&Tt>=0&&ut<uc&&Tt<uc){let Qt=mt.HT[Tt*uc+ut];Qt>G&&(G=Qt)}}return G/10}let k=0;function V(P,U,G,q,at){k++;let h=Math.floor((P-on)/ue),et=Math.floor((G+on)/ue),ft=Math.floor((U-on)/ue),ht=Math.floor((q+on)/ue);for(let mt=h;mt<=et;mt++)for(let ut=ft;ut<=ht;ut++){let Tt=f.get(d(mt,ut));if(!Tt||!Tt.seg)continue;let Qt=mt*ue-on,St=ut*ue-on,jt=Math.floor((P-Qt)/vn),de=Math.floor((G-Qt)/vn),Zt=Math.floor((U-St)/vn),Ae=Math.floor((q-St)/vn);for(let ve=Math.max(0,jt);ve<=Math.min(ds-1,de);ve++)for(let Ge=Math.max(0,Zt);Ge<=Math.min(ds-1,Ae);Ge++){let Ce=ve*ds+Ge;for(let sn=Tt.gs[Ce];sn<Tt.gs[Ce+1];sn++){let Ye=Tt.gi[sn];Tt.seen[Ye]!==k&&(Tt.seen[Ye]=k,at(Tt.seg,Ye*5))}}}}function z(P,U){if(I(P,U)<=0&&I(P+1,U)<=0&&I(P-1,U)<=0&&I(P,U+1)<=0&&I(P,U-1)<=0)return!1;for(let G of F(P,U,0)){k++;let q=0,at=Kt(Math.floor((U-G.j*ue+on)/vn),0,ds-1),h=G.seg;for(let et=Kt(Math.floor((P-G.i*ue+on)/vn),0,ds-1);et<ds;et++){let ft=et*ds+at;for(let ht=G.gs[ft];ht<G.gs[ft+1];ht++){let mt=G.gi[ht],ut=mt*5;G.seen[mt]!==k&&(G.seen[mt]=k,h[ut+1]>U!=h[ut+3]>U&&P<h[ut]+(U-h[ut+1])/(h[ut+3]-h[ut+1])*(h[ut+2]-h[ut])&&q++)}}if(q&1)return!0}return!1}return{want:L,step:p,show:O,hAt:I,segsAt:V,inB:z,CK:f,at4:F,key:d,ready:(P,U)=>{let G=f.get(d(Math.floor(P/ue),Math.floor(U/ue)));return!v.has(d(Math.floor(P/ue),Math.floor(U/ue)))||!!(G&&G.st===3)},left:()=>_+M.length,loaded:()=>[...f.values()].filter(P=>P.st===3).length,end:()=>{x.forEach(P=>P.terminate()),URL.revokeObjectURL(b)}}}var wu=Math.hypot(Fs.x,Fs.z),Lr=Fs.x/wu,Nr=Fs.z/wu,bu=Fs.y/wu;oe.uSe.value.set(Lr,Nr,bu,0);var i1=new cn({side:Xe,blending:Kn,vertexShader:`attribute float e; varying float vY; varying float vE; void main(){ mat4 m=modelMatrix;
    #ifdef USE_INSTANCING
      m=m*instanceMatrix;
    #endif
    vec4 p=m*vec4(position,1.); vY=p.y; vE=e; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:"precision highp float; varying float vY; varying float vE; void main(){ if(vE>.0001&&vE<.005) discard; gl_FragColor=vec4(vY,vY,0.,1.); }"}),Au="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",vc=new cn({depthTest:!1,depthWrite:!1,blending:Kn,uniforms:{t:{value:null},o:{value:new Te}},vertexShader:Au,fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; void main(){ vec4 a=texture2D(t,vU); float v=vU.y+o.x, b=v>1.?0.:texture2D(t,vec2(vU.x,v)).r; gl_FragColor=vec4(max(a.r,b-o.y),a.g,0.,1.); }"}),Su=new cn({depthTest:!1,depthWrite:!1,blending:Kn,uniforms:{t:{value:null},o:{value:new Te}},vertexShader:Au,fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; void main(){ vec4 c=texture2D(t,vU); float s=c.r, w=1.; for(int i=1;i<=4;i++){ float d=float(i), k=1.-d*.2, lim=o.y*(d+.6); float a=texture2D(t,vU+vec2(o.x*d,0.)).r, b=texture2D(t,vU-vec2(o.x*d,0.)).r; float p=k*step(abs(a-c.r),lim), q=k*step(abs(b-c.r),lim); s+=a*p+b*q; w+=p+q; } gl_FragColor=vec4(s/w,c.g,0.,1.); }"}),Ir=new cn({depthTest:!1,depthWrite:!1,blending:Kn,uniforms:{t:{value:null},o:{value:new Te}},vertexShader:Au,fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; float g(float k){ vec4 c=texture2D(t,vU+o.xy*k); return min(o.z>.5?c.g:c.r,40.); } void main(){ float s=g(0.)*.20+(g(-1.)+g(1.))*.165+(g(-2.)+g(2.))*.115+(g(-3.)+g(3.))*.075+(g(-4.)+g(4.))*.045; gl_FragColor=vec4(s,s,0.,1.); }"});function _p(i,t,e){let n=new Gi,s=new Hi(-1,1,1,-1,0,1),r=new he(new li(2,2),vc);r.frustumCulled=!1,n.add(r);let o=new xe,a=(u,m)=>new gn(u,u,{type:Vn,minFilter:je,magFilter:je,depthBuffer:m,stencilBuffer:!1,generateMipmaps:!1}),l=(u,m)=>{r.material=u,i.setRenderTarget(m),i.render(n,s)};function c(u,m,b,x,_){let M=a(u,!0),C=a(u,!0),y=m,L=new Hi(-y/2,y/2,y/2,-y/2,1,700),w=_?[a(_,!1),a(_,!1)]:null;L.layers.set(1),L.up.set(Lr,0,Nr);let p=1e9,S=1e9,N=!0,A=-1e9;function O(D,F,I,k){k&&k!==y&&(y=k,N=!0,A=-1e9,L.left=L.bottom=-y/2,L.right=L.top=y/2,L.updateProjectionMatrix());let V=y/u,z=Math.min(11,Math.ceil(Math.log2(130/V+1))),P=V*8,U=Math.round((-D*Nr+F*Lr)/P)*P,G=Math.round((D*Lr+F*Nr+y*.1)/P)*P;if(!(Math.max(Math.abs(U-p),Math.abs(G-S))>y*.1||N&&I-A>220))return!1;p=U,S=G,N=!1,A=I;let q=-U*Nr+G*Lr,at=U*Lr+G*Nr;L.position.set(q,500,at),L.lookAt(q,0,at),L.updateMatrixWorld(!0);let h=i.getRenderTarget(),et=i.getClearAlpha(),ft=i.autoClear;i.getClearColor(o),i.setClearColor(0,1),i.autoClear=!0,t.overrideMaterial=i1,i.setRenderTarget(M),i.render(t,L),t.overrideMaterial=null,w&&(Ir.uniforms.t.value=M.texture,Ir.uniforms.o.value.set(2.2/y,0,1,0),l(Ir,w[0]),Ir.uniforms.t.value=w[0].texture,Ir.uniforms.o.value.set(0,2.2/y,0,0),l(Ir,w[1]),oe.uA0.value=w[1].texture);for(let ht=0;ht<z;ht++){let mt=2**ht;vc.uniforms.t.value=M.texture,vc.uniforms.o.value.set(mt/u,mt*V*bu,0,0),l(vc,C);let ut=M;M=C,C=ut}Su.uniforms.t.value=M.texture,Su.uniforms.o.value.set(1/u,V*bu*1.05,0,0),l(Su,C);{let ht=M;M=C,C=ht}return b.value=M.texture,x.value.set(q,at,1/y,1),_&&(oe.uSe.value.w=1/u),i.setRenderTarget(h),i.setClearColor(o,et),i.autoClear=ft,!0}return{run:O,dirt:()=>{N=!0},end:()=>{M.dispose(),C.dispose(),w&&w.forEach(D=>D.dispose())}}}let f=c(e?1024:2048,e?420:560,oe.uS0,oe.uSc,e?192:256),v=c(e?768:1024,e?1500:2300,oe.uS1,oe.uSd,0),d=0;return{run:(u,m,b,x)=>{(!f.run(u,m,b,x?e?220:300:e?420:560)||d++<4)&&v.run(u,m,b)},dirt:()=>{f.dirt(),v.dirt()},end:()=>{f.end(),v.end()}}}var s1=/商店街|公園|広場|緑地|庭園|農園|遊び場|グラウンド|コート|図書館|児童館|集会|会議|手続き|相談|史跡|文化財|寺|神社|名所|ホール|美術館|博物館|動物園|学校|病院|保育|配達/,r1=/そば|うどん|寿司|すし|和食|和菓子|割烹|鮨|懐石|茶/,yp=[["#a3281c","#fff"],["#1d5a3c","#fff"],["#1f3a68","#fff"],["#f3efe4","#2a2622"],["#f6f4ee","#8c1f1f"],["#c77b1e","#fff"],["#3a2c25","#f3e6c8"],["#24282c","#fff"],["#efe6cf","#23402f"],["#6b2331","#fff"],["#2b5f73","#fff"],["#e9e9e6","#1f3a68"]],o1=i=>{let t=7;for(let e=0;e<i.length;e++)t=(t*31+i.charCodeAt(e))%1000003;return t};function Mp(i,t,e,n){let s=t?24:48,r=1024,o=t?1024:2048,a=512,l=Math.floor(o/Math.ceil(s/2)),c=document.createElement("canvas");c.width=r,c.height=o;let f=c.getContext("2d"),v=new co(c);v.minFilter=ci,v.magFilter=je,v.anisotropy=8,v.flipY=!1;let d=new Float32Array(s*12),u=new Float32Array(s*8),m=new Float32Array(s*12),b=[];for(let A=0;A<s;A++){let O=A*4;b.push(O,O+1,O+2,O,O+2,O+3)}let x=new ke;x.setAttribute("position",new Ue(d,3)),x.setAttribute("uv",new Ue(u,2)),x.setAttribute("n3",new Ue(m,3)),x.setIndex(b);let _=new Hn({uniforms:Object.assign({tx:{value:v}},oe),side:Xe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:"attribute vec3 n3; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ vU=uv; vN=n3; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Wn+"uniform sampler2D tx; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ cut(vP); vec3 c=texture2D(tx,vU).rgb; float s=max(dot(vN,uSun),0.)*sunAt(vP+vN*.5,0.)*(1.-uN); vec3 b=c*EW(s,.86*aoAt(vP+vN*1.8)); b=light(b,vP)+c*.62*uN; gl_FragColor=vec4(fog(b,vP),1.); }"}),M=new he(x,_);M.frustumCulled=!1,M.renderOrder=1,i.add(M);let C=new Array(s).fill(null),y=new Map,L=0;function w(A,O){let[D,F]=yp[o1(O.n)%yp.length],I=(A&1)*a,k=(A>>1)*l,V=O.sg.w,z=V/O.sg.h,P=Math.min(a-8,(l-8)*z),U=P/z,G=U*.6,q=r1.test(O.k+O.n);O.sg.uv=[I+4,k+4,P,U],f.fillStyle=D,f.fillRect(I,k,a,l),f.strokeStyle="rgba(0,0,0,.35)",f.lineWidth=2,f.strokeRect(I+5,k+5,P-2,U-2),f.fillStyle=F,f.textAlign="center",f.textBaseline="middle",f.font=q?"700 "+G+'px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","Noto Serif CJK JP",serif':"800 "+G+'px "Hiragino Sans","Noto Sans JP","Noto Sans CJK JP",sans-serif',f.fillText(O.sg.nm,I+4+P/2,k+4+U*.53,P*.92)}function p(A){A.sg=null;let O=A.n.replace(/[（(][^）)]*[）)]/g,"").replace(/\u3000/g," ").trim();if(s1.test(A.k)||!O||O.length>24)return;let D=n(A.x,A.y);if(!D||D[0]>42)return;let F=A.x-D[1],I=A.y-D[2],k=Math.hypot(F,I);if(k<.5)return;F/=k,I/=k;let V=k+9,z=D[1]+F*V,P=D[2]+I*V,U=V,G=null;if(e.segsAt(Math.min(D[1],z),Math.min(D[2],P),Math.max(D[1],z),Math.max(D[2],P),(St,jt)=>{let de=St[jt],Zt=St[jt+1],Ae=St[jt+2]-de,ve=St[jt+3]-Zt,Ge=F*ve-I*Ae;if(Math.abs(Ge)<1e-9)return;let Ce=((de-D[1])*ve-(Zt-D[2])*Ae)/Ge,sn=((de-D[1])*I-(Zt-D[2])*F)/Ge;Ce>.3&&Ce<U&&sn>=0&&sn<=1&&(U=Ce,G=[de,Zt,de+Ae,Zt+ve,sn])}),!G)return;let q=Math.hypot(G[2]-G[0],G[3]-G[1]);if(q<1.7)return;let at=(G[2]-G[0])/q,h=(G[3]-G[1])/q,et=h,ft=-at;if(et*F+ft*I>-.25)return;let ht=.62,mt=Math.min(q-.3,Math.max(1.3,Math.min(5.2,[...O].reduce((St,jt)=>St+(jt.charCodeAt(0)<256?.24:.42),.5)))),ut=G.slice(0,4).map(St=>St.toFixed(1)).join(),Tt=e.hAt(D[1]+F*(U+1),D[2]+I*(U+1)),Qt=y.get(ut);Qt||y.set(ut,Qt=[]);for(let St=0;St<5;St++){let jt=2.74+St*2.9;if(St&&jt+ht>Tt-.4)break;let de=Math.max(mt/2+.12,Math.min(q-mt/2-.12,G[4]*q));for(let Zt of[0,mt+.2,-mt-.2,mt/2,-mt/2]){let Ae=de+Zt;if(!(Ae<mt/2+.05||Ae>q-mt/2-.05||Qt.some(ve=>ve[2]===St&&Math.abs(ve[0]-Ae)<(ve[1]+mt)/2+.08))){Qt.push([Ae,mt,St]),A.sg={nm:O,x:G[0]+at*Ae+et*.07,y:G[1]+h*Ae+ft*.07,tx:at,ty:h,nx:et,ny:ft,w:mt,h:ht,z:jt};return}}}}function S(A,O){let D=O.sg,F=A*12,I=D.w/2,k=[[-I,D.z],[I,D.z],[I,D.z+D.h],[-I,D.z+D.h]],[V,z,P,U]=D.uv;k.forEach((G,q)=>{d[F+q*3]=D.x+D.tx*G[0],d[F+q*3+1]=G[1],d[F+q*3+2]=-(D.y+D.ty*G[0]),m[F+q*3]=D.nx,m[F+q*3+1]=0,m[F+q*3+2]=-D.ny,u[A*8+q*2]=(V+(q===1||q===2?P:0))/r,u[A*8+q*2+1]=(z+(q<2?U:0))/o})}function N(A,O,D,F){let I=[];if(F>0)for(let P of A){let U=Math.abs(P.x-O)+Math.abs(P.y-D);if(U<F){if(P.sg===void 0){if(!e.ready(P.x,P.y))continue;p(P)}P.sg&&I.push([U,P])}}I.sort((P,U)=>P[0]-U[0]);let k=I.slice(0,s).map(P=>P[1]),V=!1;for(let P=0;P<s;P++)C[P]&&k.indexOf(C[P])<0&&(C[P]=null,d.fill(0,P*12,P*12+12),V=!0);let z=!1;for(let P of k){if(C.indexOf(P)>=0)continue;let U=C.indexOf(null);if(U<0)break;C[U]=P,w(U,P),S(U,P),V=z=!0}if(V)for(let P of["position","uv","n3"])x.attributes[P].needsUpdate=!0;z&&(v.needsUpdate=!0),L=k.length}return{run:N,count:()=>L}}function bp(i,t){let e=ps(i),n=0,s=0;for(let l=1;l<i.length;l++)for(let c=1;c<t.length;c++){let f=i[l-1],v=i[l],d=t[c-1],u=t[c],m=v[0]-f[0],b=v[1]-f[1],x=u[0]-d[0],_=u[1]-d[1],M=m*_-b*x;if(Math.abs(M)<1e-9)continue;let C=((d[0]-f[0])*_-(d[1]-f[1])*x)/M,y=((d[0]-f[0])*b-(d[1]-f[1])*m)/M;C<0||C>1||y<0||y>1||(n=e[l-1]+C*(e[l]-e[l-1]),s=(x*m+_*b)/(-x*b+_*m))}let r={p:i,L:e,s:n,k:s,H:6.1,R:132,TOP:13,W:10.2,SP:6.6,TH:1.25};r.z=l=>{let c=Math.abs(l-r.s);return c>=r.R?0:c<=r.TOP?r.H:r.H*(.5+.5*Math.cos(Math.PI*(c-r.TOP)/(r.R-r.TOP)))};let o=[];for(let l=1;l<i.length;l++)e[l]>n-r.R-60&&e[l-1]<n+r.R+60&&o.push(l);r.uv=(l,c)=>{let f=1e9,v=0,d=0;for(let u of o){let m=i[u-1],b=i[u][0]-m[0],x=i[u][1]-m[1],_=Math.hypot(b,x),M=Kt(((l-m[0])*b+(c-m[1])*x)/_/_,0,1),C=Math.hypot(m[0]+b*M-l,m[1]+x*M-c);C<f&&(f=C,v=e[u-1]+M*_,d=((c-m[1])*b-(l-m[0])*x)/_)}return[v,d]};let a=Ri(i,e,n);return r.c=[a[0],a[1]],r.in=(l,c)=>{if(Math.abs(l-r.c[0])>40||Math.abs(c-r.c[1])>r.R+6)return!1;let f=r.uv(l,c);return Math.abs(f[1])<r.W&&Math.abs(f[0]-r.s)<r.R},r.pt=(l,c)=>{let f=Ri(i,e,l-5),v=Ri(i,e,l+5),d=Ri(i,e,l),u=Math.hypot(v[0]-f[0],v[1]-f[1]);return[d[0]-(v[1]-f[1])/u*c,d[1]+(v[0]-f[0])/u*c]},r}function a1(i,t,e,n,s){let r=new fi({position:3,normal:3,c:3,e:1}),o=new fi({position:3,c:3,t:1,sh:1}),a=Qe("#b9bab4"),l=Qe("#d3d5d1"),c=Qe("#8f9492"),f=Qe("#777c80"),v=Qe("#eceeec"),d=e.s-e.R,u=e.s+e.R,m=D=>.9*Math.min(1,.3+Math.min(D-d,u-D)/9),b=(D,F)=>[13.6,21].some(I=>n(D[0]-fc*(I-F),D[1]-dc*(I-F)))?1:0,x=[],_=Math.round((u-d)/3);for(let D=0;D<=_;D++)x.push(d+(u-d)*D/_);let M=30,C=e.W-.3,y=null;for(let D of x){let F=[];for(let I=0;I<=M;I++){let k=e.pt(D,-C+2*C*I/M),V=e.z(D);F.push(o.v({position:[k[0],V,-k[1]],c:f,t:1,sh:b(k,V)}))}if(y)for(let I=0;I<M;I++)o.quad(y[I],y[I+1],F[I+1],F[I]);y=F}let L=(D,F,I,k)=>{let V=null,z=Math.max(1,Math.ceil((F-D)/3));for(let P=0;P<=z;P++){let U=D+(F-D)*P/z,G=e.z(U)+.02,q=[-1,1].map(at=>{let h=e.pt(U,I+at*k/2);return o.v({position:[h[0],G,-h[1]],c:v,t:5,sh:b(h,G)})});V&&o.quad(V[0],V[1],q[1],q[0]),V=q}};for(let D of[1,-1]){L(d,u,D*(e.W-.8),.16),L(d,u,D*2.2,.16);for(let F=2+Math.floor(d/10)*10;F<u;F+=10)F>=d&&F+5<=u&&L(F,F+5,D*6.47,.14)}let w=new he(qn(o.out()),hp);w.matrixAutoUpdate=!1,w.renderOrder=-7,i.add(w);let p=(D,F,I,k)=>r.v({position:[D[0],F,-D[1]],normal:I,c:k,e:0}),S=(D,F,I,k,V,z,P,U)=>r.quad(p(D,I,P,U),p(F,k,P,U),p(F,z,P,U),p(D,V,P,U));for(let D of[1,-1]){let F=e.s+e.k*D*e.W,I=[F-e.SP,F+e.SP],k=x.concat(I).sort((V,z)=>V-z);for(let V=1;V<k.length;V++){let z=k[V-1],P=k[V];if(P-z<.01)continue;let U=e.pt(z,D*e.W),G=e.pt(P,D*e.W),q=e.pt(z,D*C),at=e.pt(P,D*C),h=e.z(z),et=e.z(P),ft=(z+P)/2>I[0]&&(z+P)/2<I[1],ht=h+m(z),mt=et+m(P),ut=Math.hypot(G[0]-U[0],G[1]-U[1]),Tt=-(G[1]-U[1])/ut*D,Qt=(G[0]-U[0])/ut*D,St=[Tt,0,-Qt],jt=[-Tt,0,Qt];S(U,G,ft?h-e.TH:0,ft?et-e.TH:0,h-.12,et-.12,St,ft?c:a),S(U,G,h-.12,et-.12,ht,mt,St,l),S(q,at,h,et,ht,mt,jt,l),r.quad(p(q,ht,[0,1,0],l),p(at,mt,[0,1,0],l),p(G,mt,[0,1,0],l),p(U,ht,[0,1,0],l));let de=[e.pt(z,D*(e.W-.15)),e.pt(P,D*(e.W-.15))];s.push([de[0][0],de[0][1],de[1][0],de[1][1],ft?2:1]),D<0&&t.quad(...[[U,0],[G,0],[G,mt],[U,ht]].map(Zt=>t.v({position:[Zt[0][0]+fc*Zt[1],0,-(Zt[0][1]+dc*Zt[1])]})))}for(let V of[d,u])S(e.pt(V,D*e.W),e.pt(V,D*C),0,0,m(V),m(V),[0,0,V===d?1:-1],Qe("#e6b93c"));for(let V of[-1,1]){let z=e.pt(F+V*e.SP,D*e.W),P=e.pt(e.s+e.k*D*24+V*e.SP,D*24),U=Math.hypot(P[0]-z[0],P[1]-z[1]),G=Math.atan2(P[1]-z[1],P[0]-z[0]);s.push([z[0],z[1],P[0],P[1],4]);for(let[q,at,h]of[[.35,.1,l],[.72,.1,l],[1.1,.16,Qe("#e6b93c")]])Rr(r,(z[0]+P[0])/2,(z[1]+P[1])/2,q,G,U,.07,at,h);for(let q=0;q<=6;q++)Rr(r,z[0]+(P[0]-z[0])*q/6,z[1]+(P[1]-z[1])*q/6,0,G,.1,.1,1.24,Qe("#9aa0a2"))}}let N=(D,F)=>e.pt(e.s+e.k*D*e.W+F*e.SP,D*e.W),A=e.H-e.TH;for(let D of[-1,1]){let F=N(1,D),I=N(-1,D);S(F,I,0,0,A,A,[0,0,D],Qe("#a5a7a2")),s.push([F[0],F[1],I[0],I[1],3])}r.quad(...[N(1,-1),N(-1,-1),N(-1,1),N(1,1)].map(D=>p(D,A,[0,-1,0],c)));let O=new he(qn(r.out()),di());O.matrixAutoUpdate=!1,i.add(O)}var Sp=i=>{let t=[],e=[0,0,0,0];for(let n=0;n+3<i.length;n+=4){for(let s=0;s<4;s++)e[s]+=i[n+s];t.push(e.map(s=>s/10))}return t};function wp(i,t){let e=t.dk.map((y,L)=>({p:Sp(y),k:0,nm:t.dn[L][0],mm:t.dn[L][1]})),n={p:Sp(t.mt),k:1,nm:2,mm:0};e.push(n);let s=16,r=new Map,o=(y,L)=>y*8192+L;e.forEach((y,L)=>{y.n=y.p.map((w,p)=>{let S=y.p[Math.max(0,p-1)],N=y.p[Math.min(y.p.length-1,p+1)],A=Math.hypot(N[0]-S[0],N[1]-S[1])||1;return[(N[0]-S[0])/A,(N[1]-S[1])/A]});for(let w=1;w<y.p.length;w++){let p=y.p[w-1],S=y.p[w],N=Math.max(p[3],S[3])+1.5;for(let A=Math.floor((Math.min(p[0],S[0])-N)/s);A<=Math.floor((Math.max(p[0],S[0])+N)/s);A++)for(let O=Math.floor((Math.min(p[1],S[1])-N)/s);O<=Math.floor((Math.max(p[1],S[1])+N)/s);O++){let D=o(A,O),F=r.get(D);F||r.set(D,F=[]),F.push([L,w])}}});function a(y,L){let w=r.get(o(Math.floor(y/s),Math.floor(L/s)));if(!w)return null;let p=new Map;for(let[S,N]of w){let A=e[S].p[N-1],O=e[S].p[N],D=O[0]-A[0],F=O[1]-A[1],I=D*D+F*F,k=Kt(((y-A[0])*D+(L-A[1])*F)/I,0,1),V=y-A[0]-D*k,z=L-A[1]-F*k,P=Math.hypot(V,z),U=A[3]+(O[3]-A[3])*k;if(P>U)continue;let G=p.get(S);(!G||P<Math.abs(G[1]))&&p.set(S,[A[2]+(O[2]-A[2])*k,D*z-F*V<0?-P:P,U,S,N,k])}return p.size?[...p.values()]:null}let l=(y,L,w,p)=>{let S=a(y,L);return!!S&&S.some(N=>N[3]!==p&&Math.abs(N[0]-w)<1.5&&Math.abs(N[1])<N[2]-.5)},c=(y,L,w,p)=>{let S=a(y,L);return!!S&&S.some(N=>N[3]!==p&&N[0]>w+2.5)},f=di(),v=.16,d=Qe("#b4b6b3"),u=Qe("#8f9492"),m=Qe("#c9cecd"),b=[Qe("#6b6f72"),Qe("#8b857c")],x=[Qe("#e9ebea"),Qe("#c3c8cb")],_=y=>y%25===0&&y;e.forEach((y,L)=>{let w=null,p=null,S=null,N=y.p.length,A=()=>{if(w&&w.n){let O=new he(qn(w.out()),y.k?f:du);O.geometry.computeBoundingSphere(),O.matrixAutoUpdate=!1,i.add(O),y.m=y.m||[],y.m.push(O);let D=new he(qn(p.out()),uu);D.geometry.computeBoundingSphere(),D.matrixAutoUpdate=!1,D.renderOrder=-9,D.sh=!0,i.add(D),(y.s=y.s||[]).push(D)}w=new fi({position:3,normal:3,c:3,e:1}),p=new fi({position:3}),S=null};A();for(let O=0;O<N;O++){let D=I=>{let k=y.p[O],[V,z]=y.n[O],P=-z,U=V,G=k[3],q=k[2],at=y.k?1.05:1.25,h=!y.k&&l(k[0]-P*G,k[1]-U*G,q,L),et=!y.k&&l(k[0]+P*G,k[1]+U*G,q,L),ft=y.k?1.3:1.7,ht=y.k||c(k[0],k[1],q,L)?0:1,mt=[[-G,q+(h?-.05:at),m],[-G,q-.1,m],[-G*.62,q-ft,u],[G*.62,q-ft,u],[G,q-.1,m],[G,q+(et?-.05:at),m]],ut=[],Tt=(Qt,St,jt,de,Zt=0)=>ut.push(I.v({position:[k[0]+P*Qt,St,-(k[1]+U*Qt)],normal:jt,c:de,e:Zt}));for(let Qt=0;Qt+1<mt.length;Qt++){let St=mt[Qt],jt=mt[Qt+1],de=jt[0]-St[0],Zt=jt[1]-St[1],Ae=Math.hypot(de,Zt)||1,ve=[P*Zt/Ae,-de/Ae,-U*Zt/Ae],Ge=St[2]===jt[2]?St[2]:u;Tt(St[0],St[1],ve,Ge),Tt(jt[0],jt[1],ve,Ge)}Tt(-G,q,[0,1,0],b[y.k],ht),Tt(G,q,[0,1,0],b[y.k],ht);for(let Qt of y.k?[-2.42,-1.35,1.35,2.42]:[-G+.55,G-.7,-v/2])Tt(Qt,q+.04,[0,1,0],x[y.k],ht*2),Tt(Qt+.15,q+.04,[0,1,0],x[y.k],ht*2);return ut},F=D(w);if(S){for(let P=0;P<F.length-(!y.k&&O%2?2:0);P+=2)w.quad(S[P],S[P+1],F[P+1],F[P]);let I=y.p[O-1],k=y.p[O],V=y.n[O-1],z=y.n[O];p.quad(...[[I[0]+V[1]*I[3],I[1]-V[0]*I[3],I[2]],[I[0]-V[1]*I[3],I[1]+V[0]*I[3],I[2]],[k[0]-z[1]*k[3],k[1]+z[0]*k[3],k[2]],[k[0]+z[1]*k[3],k[1]-z[0]*k[3],k[2]]].map(P=>p.v({position:[P[0]+fc*P[2],0,-(P[1]+dc*P[2])]})))}S=F,_(O)&&(A(),O<N-1&&(S=D(w)))}A()});let M={},C=[];for(let y of t.pi){let L=y[0]/10,w=y[1]/10,p=y[2]*Math.PI/180,S=y[4]/10,N=y[5]/10,A=y[6]/10,O=Math.floor(L/400)+","+Math.floor(w/400),D=M[O]||(M[O]=new fi({position:3,normal:3,c:3,e:1})),F=Math.cos(p),I=Math.sin(p),k=q=>[L-I*q,w+F*q],V=1.2,z=1.35,P=[L,w],U=(q,at,h,et,ft)=>{let ht=k(q);Rr(D,ht[0],ht[1],at,p,h,et,ft,d)};if(y[3]===1){for(let q of[-1,1])U(q*2.7,0,1.15,1.15,N-1.9);U(0,N-2.3,1.4,7.4,1.05),V=.6,z=3.3}else if(y[3]===2){let q=y[7]/10;P=k(q),U(q,0,2.3,2.6,N-2.6),U(0,N-2.9,2.3,S,1.25),A-N>.6&&U(y[8]*S*.27,N-1.8,1.8,S*.3,A-N)}else{U(0,0,2.3,2.6,N-2.6);for(let q of[N,A]){U(0,q-2.9,2.3,S*1.5,1.25);for(let at of[-1,1])U(at*(S*.75+.6),q-2.9,2.1,S*.55,1.25)}for(let q of[-1,1])U(q*(S+.9),N-2.9,1.7,1.2,A-N+1.25)}let G=[[-V,-z],[V,-z],[V,z],[-V,z]].map(q=>[P[0]+F*q[0]-I*q[1],P[1]+I*q[0]+F*q[1]]);for(let q=0;q<4;q++)C.push([...G[q],...G[(q+1)%4],0])}for(let y in M){let L=new he(qn(M[y].out()),f);L.geometry.computeBoundingSphere(),L.matrixAutoUpdate=!1,i.add(L)}{let y=new fi({position:3,normal:3,c:3,e:1}),L=Qe("#dfe3e2");for(let w of t.tg||[]){let p=w[0]/10,S=w[1]/10,N=p-1.1,A=Yi(w,2),O=A.length,D=(z,P,U,G=0)=>y.v({position:[z[0],P,-z[1]],normal:U,c:L,e:G}),F=0,I=0,k=0;for(let z=0;z<O;z++){let P=A[(z+1)%O];F+=A[z][0]*P[1]-P[0]*A[z][1],I+=A[z][0]/O,k+=A[z][1]/O}let V=F>0?1:-1;for(let z=0;z<O;z++){let P=A[z],U=A[(z+1)%O],G=Math.hypot(U[0]-P[0],U[1]-P[1])||1,q=[(U[1]-P[1])/G*V,0,(U[0]-P[0])/G*V];y.quad(D(P,N,q),D(U,N,q),D(U,p,q),D(P,p,q)),G>4&&Rr(y,P[0]+(I-P[0])*.1,P[1]+(k-P[1])*.1,S,0,.45,.45,N-S,d)}for(let[z,P,U]of[[p,1,1],[N,-1,0]]){let G=D([I,k],z,[0,P,0],U);for(let q=0;q<O;q++){let at=D(A[q],z,[0,P,0],U),h=D(A[(q+1)%O],z,[0,P,0],U);y.quad(G,at,h,h)}}}if(y.n){let w=new he(qn(y.out()),du);w.geometry.computeBoundingSphere(),w.matrixAutoUpdate=!1,i.add(w)}}return{D:e,MT:n,find:a,segs:C,over:(y,L)=>!!a(y,L),shadow(y){for(let L of e)for(let w of L.s||[])w.visible=y}}}function Ap(i,t,e,n){let s=new fi({position:3});a1(i,s,t,e.over,n);let r=new he(qn(s.out()),uu);return r.geometry.computeBoundingSphere(),r.matrixAutoUpdate=!1,r.renderOrder=-9,i.add(r),r}function Tp(i){let t=new Float32Array(i.length*5),e=new Map,n=new Int32Array(i.length),s=0;return i.forEach((r,o)=>{t.set([r[0],r[1],r[2],r[3],r[4]||0],o*5);for(let a=Math.floor(Math.min(r[0],r[2])/vn);a<=Math.floor(Math.max(r[0],r[2])/vn);a++)for(let l=Math.floor(Math.min(r[1],r[3])/vn);l<=Math.floor(Math.max(r[1],r[3])/vn);l++){let c=a*8192+l,f=e.get(c);f||e.set(c,f=[]),f.push(o)}}),(r,o,a,l,c)=>{s++;for(let f=Math.floor(r/vn);f<=Math.floor(a/vn);f++)for(let v=Math.floor(o/vn);v<=Math.floor(l/vn);v++){let d=e.get(f*8192+v);if(d)for(let u of d)n[u]!==s&&(n[u]=s,c(t,u*5))}}}function Tu(i,t){let e=ps(i),n=e[e.length-1],s=60,r=new Map;for(let a=1;a<i.length;a++){let l=i[a-1],c=i[a];for(let f=Math.floor((Math.min(l[0],c[0])-40)/s);f<=Math.floor((Math.max(l[0],c[0])+40)/s);f++)for(let v=Math.floor((Math.min(l[1],c[1])-40)/s);v<=Math.floor((Math.max(l[1],c[1])+40)/s);v++){let d=f*8192+v,u=r.get(d);u||r.set(d,u=[]),u.push(a)}}return{p:i,L:e,T:n,near:(a,l,c)=>{let f=999,v=0,d=c?i.map((u,m)=>m).slice(1):r.get(Math.floor(a/s)*8192+Math.floor(l/s));if(d)for(let u of d){let m=i[u-1],b=i[u][0]-m[0],x=i[u][1]-m[1],_=b*b+x*x,M=Kt(((a-m[0])*b+(l-m[1])*x)/_,0,1),C=Math.hypot(m[0]+b*M-a,m[1]+x*M-l);C<f&&(f=C,v=e[u-1]+Math.sqrt(_)*M)}return[v,f]},z:t||(()=>0),at:a=>Ri(i,e,a)}}var Pi=new On;function Eu(i,t,e){let s=e.nc,r=s*20,o=[],a=(()=>{let v=[ge(new Ee(19.3,2.35,2.8).translate(0,2.35,0),"#d5dadc"),ge(new Ee(19.3,.35,2.4).translate(0,3.7,0),"#aab1b4"),ge(new Ee(18.6,.55,2.2).translate(0,.85,0),"#4a4f53"),ge(new Ee(19.34,.16,2.84).translate(0,1.72,0),e.c)];for(let d=0;d<4;d++)for(let u of[1,-1])v.push(ge(new Ee(1.5,1.75,.04).translate(-7.2+d*4.8,2.2,u*1.41),"#b9c0c3")),v.push(ge(new Ee(1.1,.8,.05).translate(-7.2+d*4.8,2.6,u*1.42),"#34424b",.95));for(let d=0;d<3;d++)for(let u of[1,-1])v.push(ge(new Ee(2.6,.85,.05).translate(-4.8+d*4.8,2.6,u*1.41),"#34424b",.95));for(let d of[1,-1])v.push(ge(new Ee(.05,1,1.9).translate(d*9.66,2.75,0),"#263138",.5));return $n(v)})(),l=di();for(let v of[1,-1])for(let d=0;d<e.n;d++){let u=new os(a,l,s);u.frustumCulled=!1,u.visible=!1,i.add(u),o.push({dir:v,m:u,s:(d+(v>0?.35:.8))*t.T/e.n,v:14,wait:0,nx:null,lv:0})}let c=v=>{let d=null;for(let u of e.st){let m=u+v.dir*r/2,b=(m-v.s)*v.dir;b>1&&(d===null||b<(d-v.s)*v.dir)&&(d=m)}return d===null?v.dir*1e9:d};function f(v,d,u){for(let m of o){m.nx===null&&(m.nx=c(m));let b=17,x=(m.nx-m.s)*m.dir;x<150&&(b=Math.max(1.2,Math.sqrt(2*.95*Math.max(0,x))),x<.8&&m.wait<=0&&(m.wait=13,m.nx=null)),m.wait>0&&(m.wait-=v,b=0,m.v=0,m.wait<=0&&(m.nx=c(m)));for(let L of o)if(L!==m&&L.dir===m.dir){let w=(L.s-m.s)*m.dir-r;w>-r&&w<140&&(b=Math.min(b,Math.max(0,(w-40)*.2)))}let _=u(t);if(_!==null){let L=(_-m.s)*m.dir;L>-2&&L<46&&(b=0,L<9&&(m.v=0))}m.v+=Kt(b-m.v,-3.2*v,.9*v),m.s+=m.v*m.dir*v,(m.dir>0?m.s>t.T+r:m.s<-r)&&(m.s=m.dir>0?0:t.T,m.nx=null);let M=t.at(Kt(m.s-m.dir*r/2,0,t.T)),C=Math.hypot(M[0]-d.x,M[1]-d.y)<1500;if(m.m.visible=C,!C)continue;let y=1.9*m.dir;for(let L=0;L<s;L++){let w=m.s-m.dir*(10+L*20);if(w<8||w>t.T-8)Pi.scale.setScalar(0),Pi.position.set(0,-50,0),Pi.rotation.set(0,0,0);else{let p=t.at(w+7),S=t.at(w-7),N=p[0]-p[3]*y,A=p[1]+p[2]*y,O=S[0]-S[3]*y,D=S[1]+S[2]*y,F=t.z(w+7),I=t.z(w-7);Pi.scale.setScalar(1),Pi.position.set((N+O)/2,(F+I)/2,-(A+D)/2),Pi.rotation.order="YZX",Pi.rotation.y=Math.atan2(A-D,N-O),Pi.rotation.z=Math.atan2(F-I,14)}Pi.updateMatrix(),m.m.setMatrixAt(L,Pi.matrix)}m.m.instanceMatrix.needsUpdate=!0}}return{list:o,run:f,LEN:r,tr:t}}function Ep(i,t,e){let n=[];for(let v=0;v<8;v++)n.push(ge(new In(.075,.075,.4,6).translate(0,.2+v*.4,0),v%2?"#2b2b2b":"#f0c02c"));let s=$n(n.concat([ge(new Ee(.1,.2,1.3).rotateX(.75).translate(0,3.1,0),"#f0c02c"),ge(new Ee(.1,.2,1.3).rotateX(-.75).translate(.02,3.1,0),"#2b2b2b"),ge(new Ee(.16,.34,1.1).translate(0,2.3,0),"#2b2b2b")])),r=di(),o=[0,1].map(()=>di());o.forEach(v=>{v.uniforms=Object.assign({},oe,{uBrake:{value:0}})});let a=new fi({position:3,normal:3,c:3,e:1}),l=t.map(v=>{let d=e.near(v[0]/10,v[1]/10),u=e.at(d[0]),m=[u[0],u[1]],b=v[2]/10,x=v[3]*Math.PI/180,_=Math.cos(x),M=Math.sin(x),C=[],y=new pn;Rr(a,m[0],m[1],0,Math.atan2(u[3],u[2]),b+1.2,7.2,.03,Qe("#7a7468"));for(let L of[1,-1]){let w=L*M,p=-L*_,S=m[0]+_*L*6.4+w*(b/2+.45),N=m[1]+M*L*6.4+p*(b/2+.45),A=new he(s,r);A.position.set(S,0,-N),A.rotation.y=Math.atan2(-L*M,-L*_),y.add(A);for(let D of[0,1]){let F=new he(ge(new as(.15,8,6),"#e8231c",2),o[D]);F.position.set(-.12,2.3,D?.36:-.36),A.add(F)}let O=new he($n([0,1,2,3,4,5].map(D=>ge(new Ee(.09,.11,(b+.6)/6).translate(0,0,(b+.6)/6*(D+.5)),D%2?"#2b2b2b":"#f0c02c"))),r);O.position.set(0,.95,0),A.add(O),C.push(O),O.seg=[S,N,S-w*(b+.9),N-p*(b+.9),0]}return i.add(y),{q:m,s:d[0],arms:C,d:0,on:!1,g:y}}),c=new he(qn(a.out()),r);c.matrixAutoUpdate=!1,i.add(c);function f(v,d,u,m){let b=!1;for(let _ of l){_.g.visible=Math.abs(_.q[0]-u.x)+Math.abs(_.q[1]-u.y)<900,_.on=m.list.some(C=>{let y=(_.s-C.s)*C.dir,L=y+m.LEN;return y<(C.wait>2?0:130)&&L>-6&&!(C.wait>2&&y>0)}),_.d=Kt(_.d+(_.on?v/2.6:-v/2),0,1),b=b||_.on;let M=_.d*_.d*(3-2*_.d);_.arms.forEach(C=>{C.rotation.x=-(1-M)*1.45})}let x=Math.floor(d*2.2)%2;o[0].uniforms.uBrake.value=b&&x?1:0,o[1].uniforms.uBrake.value=b&&!x?1:0}return{C:l,run:f}}var _c=["#f26a1b","#f7b500","#8f3400","#7a5200"],l1=i=>{let t=0,e=0,n=[];for(let s=0;s+1<i.length;s+=2)t+=i[s],e+=i[s+1],n.push([t,e]);return n},c1=(i,t)=>i.some(e=>e[0]<t[0]+t[2]&&t[0]<e[0]+e[2]&&e[1]<t[1]+t[3]&&t[1]<e[1]+e[3]);function Cp(i,t,e){let n=t.filter(u=>u.k<2).map(u=>({n:u.n.replace("\u65B0\u5927\u5BAE\u30D0\u30A4\u30D1\u30B9","\u65B0\u5927\u5BAEBP"),no:u.no,k:u.k,p:u.p,id:u.n||u.no})),s=e.filter(u=>u.mm).map(u=>u.p.filter((m,b)=>b%3===0||b===u.p.length-1)),r=i.t.map(u=>({n:u[0],c:u[1],sub:u[2],ps:u[3].map(m=>({p:l1(m[0]),sh:m[1]?[...m[1]].map(x=>x/9):null,ug:m[2]?[...m[2]].map(Number):null}))})),o=i.s.map(u=>({n:u[0],v:u[1]})),a=new Map,l=new Map,c=0,f=(u,m,b)=>{if(!u.o||u.ok!==m){u.ok=m;let x=u.n==="\u526F\u90FD\u5FC3\u7DDA"?-1:1;u.o=u.ps.map(_=>{if(!_.sh)return _.p;let M=zo(_.p,x*b/m);return _.p.map((C,y)=>[C[0]+(M[y][0]-C[0])*_.sh[y],C[1]+(M[y][1]-C[1])*_.sh[y]])})}return u.o};function v(u,m,b,x){let _=b>=200,M=(_?1:.8)*(x>.17?1.35:x<.08?.8:1),C=A=>(A-m.x)*x,y=A=>(m.y-A)*x,L=b/2+12,w=[5.4*M,4.4*M],p=3*M,S=L/x+40;c=x;let N=(A,O,D,F,I)=>{u.beginPath();let k=!1;for(let V=1;V<A.length;V++){let z=A[V-1],P=A[V];if(I&&!I(V)||Math.min(z[0],P[0])>m.x+S||Math.max(z[0],P[0])<m.x-S||Math.min(z[1],P[1])>m.y+S||Math.max(z[1],P[1])<m.y-S){k=!1;continue}k||(u.moveTo(C(z[0]),y(z[1])),k=!0),u.lineTo(C(P[0]),y(P[1]))}u.lineWidth=O,u.strokeStyle=D,u.setLineDash(F||[]),u.stroke()};u.save(),u.lineCap="round",u.lineJoin="round",u.beginPath(),u.arc(0,0,L,0,6.2832),u.clip();for(let A of n)N(A.p,w[A.k]+2.4,"rgba(255,255,255,.95)");for(let A of[1,0])for(let O of n)O.k===A&&N(O.p,w[A],_c[A]);for(let A of s)N(A,1.7*M,"#0b7a4b");u.lineCap="butt";for(let A of r)f(A,x,(w[0]+p)/2+1.2).forEach((O,D)=>{let F=A.ps[D].ug;N(O,p+2.2,"#fff"),F?(N(O,p,A.c,[6*M,2.6*M],I=>F[I]),N(O,p,A.c,null,I=>!F[I])):N(O,p,A.c)});u.setLineDash([]),u.restore();{let A=i.wp;u.save(),u.beginPath(),u.arc(0,0,L,0,6.2832),u.clip(),N(A,2.2*M,"rgba(20,82,58,.8)",[7*M,4*M]),u.restore(),u.setLineDash([])}}function d(u,m,b,x,_){let M=b>=200,C=b/2,y=I=>(I-m.x)*x,L=I=>(m.y-I)*x,w=M?12:10.5,p=C/x,S=(I,k,V,z)=>{if(Math.hypot(Math.abs(I)+V,Math.abs(k)+z)>C-2)return null;let P=[I-V,k-z,V*2,z*2];return c1(_,P)?null:P},N=(I,k,V,z,P)=>{let U=a.get(I),G=U&&S(y(U[0]),L(U[1]),V,z);if(!G){U=null;let q=1e9;for(let at of k){if(Math.abs(at[0]-m.x)>p||Math.abs(at[1]-m.y)>p)continue;let h=y(at[0]),et=L(at[1]),ft=Math.abs(Math.hypot(h,et)-P*C);if(ft<q){let ht=S(h,et,V,z);ht&&(q=ft,U=at,G=ht)}}U?a.set(I,U):a.delete(I)}return G?(_.push(G),[G[0]+V,G[1]+z]):null},A=(I,k,V,z,P)=>{u.font="700 "+P+'px "Noto Sans JP","Hiragino Sans",sans-serif',u.textAlign="center",u.textBaseline="middle",u.lineJoin="round",u.lineWidth=3.4,u.strokeStyle="#fff",u.strokeText(I,k,V+.5),u.fillStyle=z,u.fillText(I,k,V+.5)},O=(I,k)=>{let V=l.get(I);return V||(V=[].concat(...k.map(z=>ms(z,30))),l.set(I,V)),V},D=I=>[...I].reduce((k,V)=>k+(V.charCodeAt(0)<256?.62:1),0),F=[];for(let I of o){let k=0,V=0;if(!(Math.abs(I.v[0][1]-m.x)>p||Math.abs(I.v[0][2]-m.y)>p)){for(let z of I.v){let P=r[z[0]],U=y(z[1]),G=L(z[2]),q=1e9;if(P.sub&&P.o)for(let at of P.o)for(let h=1;h<at.length;h++){let et=at[h-1],ft=at[h][0]-et[0],ht=at[h][1]-et[1],mt=Math.max(0,Math.min(1,((z[1]-et[0])*ft+(z[2]-et[1])*ht)/(ft*ft+ht*ht||1))),ut=et[0]+ft*mt,Tt=et[1]+ht*mt,Qt=Math.hypot(ut-z[1],Tt-z[2]);Qt<q&&(q=Qt,U=y(ut),G=L(Tt))}k+=U/I.v.length,V+=G/I.v.length}Math.hypot(k,V)<C-5&&(F.push([I,k,V]),_.push([k-4,V-4,8,8]))}}n.forEach(I=>{if(I.n){let k=N("r"+I.id,O("r"+I.id,[I.p]),D(I.n)*w/2+2,w/2+1,.62);k&&A(I.n,k[0],k[1],_c[2+I.k],w)}}),r.forEach(I=>{let k=N("t"+I.n,I.pk===c?I.pt:(I.pk=c,I.pt=[].concat(...(I.o||[]).map(V=>ms(V,30)))),D(I.n)*w/2+2,w/2+1,.6);k&&A(I.n,k[0],k[1],I.c,w)}),n.forEach(I=>{if(!/^\d+$/.test(I.no))return;let k=M?9:7.5,V=N("n"+I.id,O("r"+I.id,[I.p]),k,k*.92,.4);V&&h1(u,V[0],V[1],k,I.no)});for(let[I,k,V]of F){let z=r[I.v[0][0]];u.beginPath(),u.arc(k,V,M?3.7:3,0,6.2832),u.fillStyle="#fff",u.fill(),u.lineWidth=M?2.2:1.8,u.strokeStyle=z.c,u.stroke()}if(M)for(let[I,k,V]of F){let P=I.n.length*11/2+1;for(let[U,G]of[[P+6,0],[-P-6,0],[0,-12],[0,12]]){let q=S(k+U,V+G,P,6);if(q){_.push(q),A(I.n,k+U,V+G,"#1c342c",11);break}}}}return{lines:v,names:d}}function h1(i,t,e,n,s){i.beginPath(),i.moveTo(t-n*.62,e-n*.86),i.quadraticCurveTo(t,e-n*1.02,t+n*.62,e-n*.86),i.quadraticCurveTo(t+n*1.1,e-n*.72,t+n*.9,e-n*.2),i.quadraticCurveTo(t+n*.6,e+n*.62,t+n*.22,e+n*.86),i.quadraticCurveTo(t,e+n,t-n*.22,e+n*.86),i.quadraticCurveTo(t-n*.6,e+n*.62,t-n*.9,e-n*.2),i.quadraticCurveTo(t-n*1.1,e-n*.72,t-n*.62,e-n*.86),i.closePath(),i.lineWidth=2.6,i.lineJoin="round",i.strokeStyle="#fff",i.stroke(),i.fillStyle="#1f4f9e",i.fill(),i.font="700 "+(n*(s.length>2?.86:1.06)).toFixed(1)+"px Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",i.fillText(s,t,e-n*.12)}function Rp(i,t,e,n,s,r,o,a){let c={},f=new xe,v=[],d=.35,u=p=>{f.set(p),f.r+f.g+f.b<1.1&&f.offsetHSL(0,0,.18)},m=(p,S)=>{let N=Math.floor(p[0][0]/600)+","+Math.floor(p[0][1]/600),A=c[N]||(c[N]={P:[],C:[],A:[],S:[]}),O=p[0][2]===void 0&&p.some(D=>a(D[0],D[1]))?0:1;for(let D of[0,1,2,0,2,3]){let F=p[D];A.P.push(F[0],(F[2]===void 0?o(F[0],F[1]):F[2])+d,-F[1]),A.C.push(f.r,f.g,f.b),A.A.push(S),A.S.push(O)}},b=(p,S,N,A,O,D,F)=>{let I=zo(p,S),k=zo(p,N);for(let V=1;V<p.length;V++){if(O&&p[V][2]%(O+D)>O)continue;let z=F?[F[V-1],F[V]]:[void 0,void 0];m([[I[V-1][0],I[V-1][1],z[0]],[k[V-1][0],k[V-1][1],z[0]],[k[V][0],k[V][1],z[1]],[I[V][0],I[V][1],z[1]]],A)}},x=(p,S,N,A,O,D)=>v.push({n:p,sub:S,c:N,ink:A,p:ms(O,24).map(F=>[F[0],F[1],D===void 0?o(F[0],F[1]):D])});for(let p of t){if(p.k>1)continue;let S=ms(p.p,9),N=p.h;f.set(_c[p.k]),b(S,-N,N,.34),b(S,N-1.5,N+.5,.96),b(S,-N-.5,-N+1.5,.96),p.n&&x(p.n,p.no?"\u56FD\u9053"+p.no+"\u53F7":"",_c[p.k],p.k?"#2b2000":"#fff",p.p)}let _=(p,S,N)=>{u(S),b(p,-4.4,4.4,.45,0,0,N),b(p,3.2,4.9,1,0,0,N),b(p,-4.9,-3.2,1,0,0,N)};_(ms(e,9),"#004098"),x("\u6771\u6B66\u6771\u4E0A\u7DDA","","#004098","#fff",e);for(let p of r)_(ms(p,9),"#00ac9b"),x("JR\u57FC\u4EAC\u7DDA","","#00907f","#fff",p);{let p=n.p.map((N,A)=>[N[0],N[1],A*8]),S=n.p.map(N=>N[2]+.05);_(p,"#0079c2",S),x("\u90FD\u55B6\u4E09\u7530\u7DDA","\u9AD8\u67B6","#0079c2","#fff",n.p,9)}for(let p of s){let S=ms(p.p,7.67);u(p.c),b(zo(S,p.off),-2.1,2.1,1,15,8),(p.off<=0||!s.some(N=>N!==p&&N.off<0&&Bo(N.p[N.p.length>>1],p.p)<60))&&x(p.off<0?"\u6709\u697D\u753A\u7DDA\u30FB\u526F\u90FD\u5FC3\u7DDA":p.n,"\u5730\u4E0B",p.c,"#fff",p.p)}let M={value:0},C=(p,S)=>new cn({uniforms:{uO:M,uK:{value:p},uS:{value:S===Ts?1:0}},transparent:!0,depthWrite:!1,depthFunc:S,side:Xe,vertexShader:"attribute vec3 c; attribute float a; attribute float s; uniform float uS; varying vec3 vC; varying float vA; varying float vD; void main(){ vC=c; vA=a*mix(1.,s,uS); vec4 p=viewMatrix*vec4(position,1.); vD=length(p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform float uO; uniform float uK; varying vec3 vC; varying float vA; varying float vD; void main(){ gl_FragColor=vec4(vC, vA*uO*uK*(1.-smoothstep(560.,1050.,vD))); }"}),y=C(.24,Ts),L=C(1,ns),w=[];for(let p in c){let S=new ke,N=c[p];S.setAttribute("position",new Ue(new Float32Array(N.P),3)),S.setAttribute("c",new Ue(new Float32Array(N.C),3)),S.setAttribute("a",new Ue(new Float32Array(N.A),1)),S.setAttribute("s",new Ue(new Float32Array(N.S),1)),S.computeBoundingSphere();for(let[A,O]of[[y,2.4],[L,2.6]]){let D=new he(S,A);D.renderOrder=O,D.matrixAutoUpdate=!1,D.visible=!1,i.add(D),w.push(D)}}return{names:v,set(p){M.value=p},get:()=>M.value,show(p,S){for(let N of w){let A=N.geometry.boundingSphere;N.visible=M.value>.01&&Math.hypot(A.center.x-p,-A.center.z-S)<A.radius+1100}}}}var Cu=null;try{Cu=window.parent!==window?window.parent.__itb3d:null}catch{Cu=null}var fn=window.__d3||Cu||{},Pp=fn.url||(i=>"3d/"+i);be.enabled=!1;var $t=i=>document.querySelector(i),Ru=i=>{let t=$t("#load");t.hidden=!1,t.querySelector("p").textContent=i,t.classList.add("ng")},u1=()=>{fn.close?fn.close(null):history.back()};$t("#lx").addEventListener("click",u1);fetch(Pp("base.json")).then(i=>{if(!i.ok)throw new Error("base "+i.status);return i.json()}).then(f1).catch(i=>{console.error(i),Ru("3D\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u306E\u72B6\u614B\u3092\u78BA\u304B\u3081\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")});function f1(i){let t=fn.touch!==void 0?fn.touch:matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches;document.documentElement.classList.toggle("touch",t);let e;try{e=new ac({canvas:$t("#gl"),antialias:!0,stencil:!0,powerPreference:"high-performance"})}catch(g){throw Ru("\u304A\u4F7F\u3044\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u30013D\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3002"),g}e.outputColorSpace=Cs,e.autoClear=!0;let n=Math.min(window.devicePixelRatio||1,2),s=n,r=new Gi,o=new Pn(60,1,.5,4200);function a(){let g=fn.inset&&fn.inset();g&&["t","rr","b","l"].forEach((R,H)=>document.documentElement.style.setProperty("--"+R,"max(env(safe-area-inset-"+["top","right","bottom","left"][H]+", 0px), "+(g[H]||0)+"px)"))}function l(){a();let g=innerWidth,R=innerHeight;document.documentElement.classList.toggle("sm",g<900||R<480),e.setPixelRatio(s),e.setSize(g,R,!1),o.aspect=g/R,o.fov=g<R?72:56,o.updateProjectionMatrix()}let c=!1;addEventListener("resize",()=>{c=!0}),l();let f=new he(new as(500,24,12),fp);f.frustumCulled=!1,f.renderOrder=-20,r.add(f);let v=new he(new li(9e3,9e3).rotateX(-Math.PI/2),lp);v.frustumCulled=!1,v.renderOrder=-10,r.add(v);let d=i.main.map((g,R)=>{let H=Yi(g,7);return{n:g[0],no:g[1],k:g[2],f:g[3]/10,h:g[4]/10,md:g[6],lanes:g[5],p:H,bb:pc(H),L:ps(H),un:i.un.filter(X=>X[0]===R).map(X=>[X[1],X[2]])}}),u=Yi(i.tj,0),m=Tu(u),b=d.findIndex(g=>g.n==="\u5C71\u624B\u901A\u308A"),x=bp(d[b].p,u),_=wp(r,i),M=(()=>{let g=_.MT,R=g.p.map(X=>[X[0],X[1]]),H=ps(R);return Tu(R,X=>{let Y=Kt(Math.floor(X/8),0,g.p.length-2),Q=Kt((X-H[Y])/(H[Y+1]-H[Y]||1),0,1);return g.p[Y][2]+(g.p[Y+1][2]-g.p[Y][2])*Q})})(),C=_.segs.slice(),y=Ap(r,x,_,C),L=Tp(C),w=Ep(r,i.x,m),p=w.C;{let g=0,R=0;i.wp=[];for(let H=0;H<i.ward.length;H+=2)g+=i.ward[H],R+=i.ward[H+1],i.wp.push([g,R])}let S=(g,R)=>x.in(g,R)?x.z(x.uv(g,R)[0]):0,N=Rp(r,d,u,_.MT,i.ug.map(g=>({n:g[0],c:g[1],off:g[2],p:Yi(g,3)})),i.se.map(g=>Yi(g,0)),S,_.over),A=!0,O=i.lm,D=new Map;t&&ap();let F=_p(e,r,t),I=vp(r,g=>Pp("w/"+g+".json"),i,d.map(g=>({p:g.p,f:g.f,h:g.h,n:g.lanes,md:g.md,un:g.un})),[u],{m:b,s:x.s,R:x.R},{tree:dp(),pole:pp()},(g,R)=>{if(F.dirt(),!R){for(let X of D.get(g.k)||[])r.remove(X),X.geometry.dispose();D.delete(g.k);return}let H=[];for(let[,X,Y]of g.ed||[]){let Q=[],dt=Y.length,vt=0;for(let j=0;j<dt;j++){let K=Y[(j+1)%dt];vt+=Y[j][0]*K[1]-K[0]*Y[j][1]}let xt=vt>0?1:-1;for(let j=0;j<dt;j++){let K=Y[j],gt=Y[(j+1)%dt],Dt=Math.hypot(gt[0]-K[0],gt[1]-K[1])||1,Yt=-(gt[1]-K[1])/Dt*xt*1.5,le=(gt[0]-K[0])/Dt*xt*1.5,kt=(gt[0]-K[0])/Dt*.3,Jt=(gt[1]-K[1])/Dt*.3,Ot=[[K[0]-kt,K[1]-Jt],[gt[0]+kt,gt[1]+Jt],[gt[0]+kt+Yt,gt[1]+Jt+le],[K[0]-kt+Yt,K[1]-Jt+le]].map(te=>[te[0],X,-te[1]]);Q.push(...Ot[0],...Ot[1],...Ot[2],...Ot[0],...Ot[2],...Ot[3])}let bt=new ke;bt.setAttribute("position",new Ue(new Float32Array(Q),3));let st=new he(bt,k);st.matrixAutoUpdate=!1,st.renderOrder=2,r.add(st),H.push(st)}H.length&&D.set(g.k,H)}),k=new ai({color:16763176,side:2}),V=i.wp;function z(g,R){let H=!1,X=1e9,Y=0,Q=0;for(let dt=0,vt=V.length-1;dt<V.length;vt=dt++){let xt=V[dt],bt=V[vt];xt[1]>R!=bt[1]>R&&g<(bt[0]-xt[0])*(R-xt[1])/(bt[1]-xt[1])+xt[0]&&(H=!H);let st=bt[0]-xt[0],j=bt[1]-xt[1],K=Kt(((g-xt[0])*st+(R-xt[1])*j)/(st*st+j*j||1),0,1),gt=xt[0]+st*K,Dt=xt[1]+j*K,Yt=Math.hypot(g-gt,R-Dt);Yt<X&&(X=Yt,Y=gt,Q=Dt)}return H||X<=200?null:[Y+(g-Y)/X*199.5,Q+(R-Q)/X*199.5]}let P=[0,0,0,0,0];function U(g,R,H,X){let Y=(Q,dt)=>{P[0]=Q[dt],P[1]=Q[dt+1],P[2]=Q[dt+2],P[3]=Q[dt+3],P[4]=Q[dt+4],X(P)};I.segsAt(g-H,R-H,g+H,R+H,Y),L(g-H,R-H,g+H,R+H,Y)}function G(g,R,H,X){let Y=H-g,Q=X-R,dt=Math.hypot(Y,Q)||1,vt=Math.max(1,Math.ceil(dt/20)),xt=1,bt=(st,j)=>{let K=st[j+4];if(K&&(h.lv||K===2||K===4))return;let gt=st[j+2]-st[j],Dt=st[j+3]-st[j+1],Yt=Y*Dt-Q*gt;if(Math.abs(Yt)<1e-9)return;let le=((st[j]-g)*Dt-(st[j+1]-R)*gt)/Yt,kt=((st[j]-g)*Q-(st[j+1]-R)*Y)/Yt;le>0&&le<xt&&kt>=0&&kt<=1&&(xt=le)};for(let st=0;st<vt;st++){let j=g+Y*st/vt,K=R+Q*st/vt,gt=g+Y*(st+1)/vt,Dt=R+Q*(st+1)/vt,Yt=[Math.min(j,gt)-.1,Math.min(K,Dt)-.1,Math.max(j,gt)+.1,Math.max(K,Dt)+.1];if(I.segsAt(Yt[0],Yt[1],Yt[2],Yt[3],bt),L(Yt[0],Yt[1],Yt[2],Yt[3],bt),xt<(st+1)/vt)break}return xt}function q(g,R,H){let X=I.hAt(g,R),Y=_.find(g,R);if(Y)for(let Q of Y){let dt=Q[0]+(Q[2]-Math.abs(Q[1])<.9&&!Y.some(vt=>vt!==Q&&Math.abs(vt[0]-Q[0])<1.5&&vt[2]-Math.abs(vt[1])>=.9)?_.D[Q[3]].k?1.05:1.25:.02);dt>X&&H>dt-3&&(X=dt)}if(X<7&&x.in(g,R)){let Q=x.z(x.uv(g,R)[0]);H>Q-2&&(X=Math.max(X,Q))}return X}function at(g,R,H,X=999){let Y=q(g,R,X);for(let Q=0;Q<8;Q++)Y=Math.max(Y,q(g+Math.cos(Q*Xi/8)*H,R+Math.sin(Q*Xi/8)*H,X));return Y}let h={x:0,y:0,a:0,v:0,s:0,h:70,vh:0,w:0,hit:0,auto:0,g:0,rot:1,mode:0,roof:!1,st:0,lv:0,z:0,pz:0,inn:!1,tm:9},et=.42,ft=new pn,ht=new pn;ft.add(ht),ft.scale.setScalar(et),r.add(ft);let mt=new pn,ut=[];mt.rotation.order="YZX",mt.visible=!1,r.add(mt);function Tt(g){if(Math.abs(h.x-x.c[0])>40||Math.abs(h.y-x.c[1])>x.R+8){h.lv=h.z=h.pz=0,h.inn=!1;return}let R=x.uv(h.x,h.y),H=Math.abs(R[1])<x.W&&Math.abs(R[0]-x.s)<x.R;if(H?(g||!h.inn)&&(h.lv=g||Math.abs(R[0]-x.s-x.k*R[1])>x.SP?1:0):h.lv=0,h.inn=H,h.lv){let X=Ri(x.p,x.L,R[0]),Y=(x.z(R[0]+1)-x.z(R[0]-1))/2;h.z=x.z(R[0]),h.pz=Math.atan(Y*(Math.cos(h.a)*X[2]+Math.sin(h.a)*X[3]))}else h.z=h.pz=0}let Qt=(g,R)=>h.lv?x.z(x.uv(g,R)[0]):0;(function(){let g="#d9482b",R="#23282c",H="#2f3d47",X=[],Y=(xt,bt,st,j,K)=>{let gt=new ke,Dt=[],Yt=xt.length,le=(kt,Jt)=>{let Ot=xt[kt%Yt];return[Ot[0],Ot[1],Jt*(Ot[2]===void 0?bt:Ot[2])]};for(let kt=0;kt<Yt;kt++){let Jt=le(kt,1),Ot=le(kt+1,1),te=le(kt+1,-1),nn=le(kt,-1);Dt.push(...Jt,...nn,...te,...Jt,...te,...Ot)}for(let kt of[1,-1])for(let Jt=1;Jt+1<Yt;Jt++){let Ot=[le(0,kt),le(Jt,kt),le(Jt+1,kt)];kt<0&&Ot.reverse(),Dt.push(...Ot[0],...Ot[1],...Ot[2])}return gt.setAttribute("position",new Ue(new Float32Array(Dt),3)),gt.computeVertexNormals(),ge(Object.assign(gt),j,K)};X.push(Y([[1.86,.3,.74],[1.92,.52,.8],[1.84,.8,.8],[.98,.95,.8],[-1.62,.98,.8],[-1.8,.9,.8],[-1.86,.52,.8],[-1.8,.3,.76]],.8,.8,g)),X.push(Y([[1.02,.94,.74],[.36,1.46,.62],[-1.3,1.5,.62],[-1.66,.96,.74]],.7,.6,H)),X.push(Y([[.34,1.45,.64],[.26,1.545,.6],[-1.22,1.58,.6],[-1.36,1.49,.64]],.6,.6,"#f4f1ea"));for(let xt of[1,-1])X.push(ge(new Ee(.07,.52,.05).rotateZ(-.05).translate(-.42,1.2,xt*.7).rotateX(0),"#f4f1ea")),X.push(ge(new Ee(.13,.12,.16).translate(.74,1.02,xt*.86),g));X.push(ge(new Ee(3.3,.12,1.5).translate(0,.27,0),R)),X.push(ge(new Ee(.06,.16,.9).translate(1.9,.47,0),R));for(let xt of[1,-1])X.push(ge(new Ee(.1,.15,.34).translate(1.86,.68,xt*.56),"#fff6dc",1)),X.push(ge(new Ee(.08,.2,.28).translate(-1.83,.76,xt*.6),"#e01b1b",2));X.push(ge(new Ee(.03,.17,.34).translate(-1.87,.52,0),"#f3c72f")),X.push(ge(new Ee(.03,.17,.34).translate(1.935,.34,0),"#f3c72f"));let Q=di({defines:{CAR:1}}),dt=new he($n(X),Q);mt.add(dt);let vt=$n([ge(new In(.31,.31,.21,16).rotateX(Math.PI/2),"#1d1f21"),ge(new In(.18,.18,.22,10).rotateX(Math.PI/2),"#c9ced1"),ge(new Ee(.05,.3,.225),"#8a9094")]);for(let[xt,bt]of[[1.2,.72],[1.2,-.72],[-1.18,.72],[-1.18,-.72]]){let st=new pn,j=new he(vt,Q);st.position.set(xt,.31,bt),st.add(j),mt.add(st),ut.push([st,j,xt>0])}})();let St=new pn,jt=new pn,de=new ai({color:1778214,transparent:!0,opacity:.16,depthWrite:!1,side:2});(function(){let g="#d9482b",R="#f4f1ea",H="#2a3034",X="#31434f",Y=[],Q=(st,j,K,gt,Dt,Yt,le,kt)=>Y.push(ge(new as(1,18,12).scale(gt,Dt,Yt).translate(st,j,K),le,kt)),dt=(st,j,K,gt,Dt,Yt,le,kt)=>Y.push(ge(new Ee(gt,Dt,Yt).translate(st,j,K),le,kt));Q(.3,1.55,0,2.35,1.02,1,g),Q(.1,1.2,0,2.2,.72,.98,R),Q(1.35,1.72,0,1.32,.8,.9,X),Q(-.6,2.35,0,1.25,.42,.56,g),Y.push(ge(new In(.17,.4,4.6,12).rotateZ(Math.PI/2).translate(-4.1,1.9,0),g)),Y.push(ge(new In(.182,.215,.6,12).rotateZ(Math.PI/2).translate(-5.4,1.9,0),R));{let st=new Ps;st.moveTo(-6,1.75),st.lineTo(-6.75,3.15),st.lineTo(-7.2,3.15),st.lineTo(-6.75,1.75),st.lineTo(-6.95,1.05),st.lineTo(-6.6,1.05),st.closePath();for(let j of[-.05,.05]){let K=new xr(st).translate(0,0,j);Y.push(ge(K,g))}}dt(-5.3,1.95,0,.55,.06,1.9,R),dt(-.35,2.75,0,.16,.5,.16,H);for(let st of[.95,-.95])dt(.2,.06,st,3.9,.09,.09,H),dt(2.25,.16,st,.42,.09,.09,H),dt(1.1,.42,st*.85,.09,.75,.09,H),dt(-.8,.42,st*.85,.09,.75,.09,H),dt(-.05,1.62,st*1.02,.95,.62,.05,X);Q(-7.05,3.1,0,.1,.1,.1,"#e01b1b",1),Q(.6,.55,0,.12,.12,.12,"#fff6dc",1);let vt=di({defines:{CAR:1}});ht.add(new he($n(Y),vt));let xt=[];for(let st=0;st<3;st++)xt.push(ge(new Ee(4.9,.045,.27).translate(2.55,0,0).rotateY(st*Xi/3),"#33393d"));xt.push(ge(new In(.2,.24,.2,10),H)),St.add(new he($n(xt),vt));let bt=new he(new dr(5,40).rotateX(-Math.PI/2),de);bt.renderOrder=6,St.add(bt),St.position.set(-.35,3.02,0),ht.add(St),jt.add(new he($n([ge(new Ee(1.5,.12,.03),"#33393d"),ge(new Ee(.12,1.5,.03),"#33393d")]),vt)),jt.position.set(-6.85,2.45,.17),ht.add(jt),ht.position.y=-.02})();for(let g of[ft,mt])g.traverse(R=>{R.isMesh&&!R.material.transparent&&(R.material.transparent=!0,R.renderOrder=3)});let Zt=new he(new dr(1,28).rotateX(-Math.PI/2),new ai({color:660496,transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));Zt.renderOrder=4,r.add(Zt);let Ae=(g,R)=>i.s.filter(H=>H[1].some(X=>X[0]===R)).map(H=>{let X=H[1].find(Q=>Q[0]===R),Y=g.near(X[1],X[2],!0);return H[0]==="\u5927\u5C71"?p[0].s-112:Y[1]<60?Y[0]:null}).filter(H=>H!==null),ve=Eu(r,m,{nc:10,c:"#3f7f8c",st:Ae(m,0),n:5}),Ge=Eu(r,M,{nc:8,c:"#0079c2",st:Ae(M,1),n:2}),Ce=(g,R)=>m.near(g,R),sn=()=>{let g=Ce(h.x,h.y);return g[1]<4.4&&h.h<5&&!h.lv?g[0]:null},Ye=()=>{let g=M.near(h.x,h.y);return g[1]<4.4&&Math.abs(h.h-M.z(g[0]))<3?g[0]:null};function _n(g){ve.run(g,h,sn),Ge.run(g,h,Ye)}function Tn(g,R){w.run(g,R,h,ve)}let Re={f:0,s:0,u:0},J={},yn=400,Fe=.35;function Ve(g){let R=_.D[g[3]].n[g[4]],H=Math.atan2(R[1],R[0]),X=Kt(g[1],-(g[2]-2.6),g[2]-2.6)-g[1],Y=Math.cos(H-h.a)<0?Math.PI:0;return{x:h.x-R[1]*X,y:h.y+R[0]*X,a:H+Y,ok:!0}}function Rt(g,R,H){let X=_.find(g,R),Y=null;if(X)for(let Q of X)Math.abs(Q[0]-H)<1.6&&(!Y||Q[2]-Math.abs(Q[1])>Y[2]-Math.abs(Y[1]))&&(Y=Q);return Y}let ae=null,ne=g=>{let R=Kt(g,0,1);return R*R*(3-2*R)};function pe(g){if(!ae){let X=I.hAt(h.x,h.y),Y=_.find(h.x,h.y),Q=Y?Y.filter(K=>K[0]>X&&K[0]<h.h+1).sort((K,gt)=>gt[0]-K[0])[0]:null,dt=Q&&Rt(h.x,h.y,Q[0]),vt=dt?Ve(dt):ie(h.x,h.y,h.a,X>.5?150:25),xt=vt.ok?vt:h,bt=Math.hypot(xt.x-h.x,xt.y-h.y),st=0;for(let K=0;K<=12;K++)st=Math.max(st,I.hAt(h.x+(xt.x-h.x)*K/12,h.y+(xt.y-h.y)*K/12));let j=x.in(xt.x,xt.y)?x.z(x.uv(xt.x,xt.y)[0]):0;ae={x0:h.x,y0:h.y,a0:h.a,h0:h.h,x:xt.x,y:xt.y,a:Math.atan2(Math.sin(xt.a-h.a),Math.cos(xt.a-h.a)),h:dt?q(xt.x,xt.y,dt[0]+1):vt.ok?j:q(h.x,h.y,h.h),m:!dt&&bt>2&&st>.5?Math.min(h.h,st+2):null,k:0,T:Kt(.5+(h.h-h.g)*.0022+bt*.004,.55,1.2)}}ae.k+=g/ae.T;let R=ae.k,H=ne(R/(ae.m===null?.8:.6));h.x=ae.x0+(ae.x-ae.x0)*H,h.y=ae.y0+(ae.y-ae.y0)*H,h.a=ae.a0+ae.a*H,h.v*=Math.exp(-g*8),h.s*=Math.exp(-g*8),h.vh=0,h.w=0,h.h=ae.m===null?ae.h0+(ae.h-ae.h0)*ne(R):R<.5?ae.h0+(ae.m-ae.h0)*ne(R/.5):ae.m+(ae.h-ae.m)*ne((R-.5)/.5),R>=1&&(h.h=ae.h,ae=null,_t())}function B(g){h.tm+=g,h.mode?Wt(g):T(g)}function T(g){let R=Ot=>J[Ot]?1:0,H=Kt(Re.f+R("up")-R("dn"),-1,1),X=Kt(Re.s+R("rt")-R("lf"),-1,1),Y=R("sr")-R("sl"),Q=Kt(Re.u+R("hi")-R("lo"),-1,1);h.g=at(h.x,h.y,Fe,h.h);let dt=h.h-h.g;if((Q<0&&h.auto!==1||Q>0&&h.auto!==2)&&(h.auto=0),h.auto===1){pe(g);return}ae=null,h.auto===2&&(Q=Kt((h.up-h.h)/9,.2,1),h.h>h.up-.6&&(h.auto=0));let vt=Kt(dt/3,.15,1),xt=(30+Math.min(h.h,300)*.22)*vt,bt=(Ot,te,nn,ti)=>Ot+Kt(te-Ot,-ti*g,nn*g),st=H>0?H*xt:H*13*vt,j=Y*13*vt,K=h.v>0&&H<=0&&H<0?30:13;h.v=bt(h.v,st,h.v<0?18:14,K),h.s=bt(h.s,j,12,12),h.w+=(-X*1.25/(1+Math.abs(h.v)*.012)-h.w)*Math.min(1,g*4.5),h.a+=h.w*g;{let Ot=Q>0?Q*(16+Math.min(h.h,200)*.05):Q*(14+dt*1.7);h.vh=bt(h.vh,Ot,h.vh<0?160:34,120),h.h=h.vh<0?Math.max(h.g,h.h+h.vh*g):h.h+h.vh*g}if(h.h>yn&&(h.h=yn,h.vh=0),h.vh<=0&&h.h-h.g<.12&&h.auto!==2&&Q<0){_t();return}h.h<=h.g&&(h.h=Math.min(h.g,h.h+Math.max(0,-h.vh)*g+15*g),h.vh=Math.max(0,h.vh));let gt=Math.cos(h.a),Dt=Math.sin(h.a),Yt=(gt*h.v+Dt*h.s)*g,le=(Dt*h.v-gt*h.s)*g,kt=(Ot,te)=>at(Ot,te,Fe,h.h)<=h.h+.25;if(kt(h.x+Yt,h.y+le))h.x+=Yt,h.y+=le;else{let Ot=Math.hypot(h.v,h.s);Ot>5&&(h.hit=Math.min(1,Ot/22)),kt(h.x+Yt,h.y)?h.x+=Yt:kt(h.x,h.y+le)&&(h.y+=le);let te=Math.exp(-g*7);h.v*=te,h.s*=te,h.wall=performance.now()}let Jt=z(h.x,h.y);Jt&&(h.x=Jt[0],h.y=Jt[1],h.v*=1-3*g,h.s*=1-3*g,h.edge=!0)}let nt=.45,yt=[1.12,0,-1.12];function pt(g,R,H){if(g[4]===2&&!h.lv||g[4]===3&&h.lv)return;let X=h.x+Math.cos(h.a)*yt[R],Y=h.y+Math.sin(h.a)*yt[R],Q=g[2]-g[0],dt=g[3]-g[1],vt=Kt(((X-g[0])*Q+(Y-g[1])*dt)/(Q*Q+dt*dt||1),0,1),xt=X-(g[0]+Q*vt),bt=Y-(g[1]+dt*vt),st=Math.hypot(xt,bt);st<nt&&st>1e-4&&H(xt/st,bt/st,nt-st,R)}let Et=g=>g[4]===2&&!h.lv||g[4]===3&&h.lv;function Ct(g,R){let H=!1,X=Math.hypot(R[0]-g[0],R[1]-g[1])/2+.1;return U((g[0]+R[0])/2,(g[1]+R[1])/2,X,Y=>{if(H||Et(Y))return;let Q=(xt,bt,st,j)=>(bt[0]-xt[0])*(j-xt[1])-(bt[1]-xt[1])*(st-xt[0]),dt=[Y[0],Y[1]],vt=[Y[2],Y[3]];Q(g,R,Y[0],Y[1])*Q(g,R,Y[2],Y[3])<0&&Q(dt,vt,g[0],g[1])*Q(dt,vt,R[0],R[1])<0&&(H=!0)}),H}let lt=(g,R,H)=>[1.12,0,-1.12].map(X=>[g+Math.cos(H)*X,R+Math.sin(H)*X]),ct=(g,R)=>I.inB(g,R);function Pt(){let g=(Y,Q)=>{let dt=Q[2]-Q[0],vt=Q[3]-Q[1],xt=Kt(((Y[0]-Q[0])*dt+(Y[1]-Q[1])*vt)/(dt*dt+vt*vt||1),0,1);return Math.hypot(Y[0]-Q[0]-dt*xt,Y[1]-Q[1]-vt*xt)},R=(Y,Q,dt)=>{let vt=lt(Y,Q,dt);if(Ct(vt[0],vt[2]))return!1;let xt=9;return U(Y,Q,3.2,bt=>{Et(bt)||(xt=Math.min(xt,g(vt[0],bt),g(vt[1],bt),g(vt[2],bt),g([bt[0],bt[1]],[...vt[0],...vt[2]]),g([bt[2],bt[3]],[...vt[0],...vt[2]])))}),xt>.8},H=ct(h.x,h.y);if(!H&&R(h.x,h.y,h.a))return;for(let Y=0;Y<13;Y+=.7)for(let Q=0;Q<(Y?18:1);Q++){let dt=h.x+Math.cos(Q*Xi/18)*Y,vt=h.y+Math.sin(Q*Xi/18)*Y;if(!(H?ct(dt,vt):Y&&Ct([h.x,h.y],[dt,vt]))){for(let xt of[0,1,-1,2,-2,3,-3,4])if(R(dt,vt,h.a+xt*Math.PI/8)){h.x=dt,h.y=vt,h.a+=xt*Math.PI/8;return}}}let X=ie(h.x,h.y,h.a);h.x=X.x,h.y=X.y,h.a=X.a}function Wt(g){if((J.hi||Re.u>0)&&h.tm>.5){At();return}let R=Math.max(Re.f,J.up?1:0,0),H=Math.max(-Re.f,J.dn?1:0,0),X=Kt(Re.s+(J.rt?1:0)-(J.lf?1:0),-1,1);h.st+=(X-h.st)*Math.min(1,g*(Math.abs(X)<.05?9:6));let Y=0,Q=h.v;R&&(Y+=Q<-.2?9*R:5.2*R*(1-Math.pow(Math.max(0,Q)/17,2))),H&&(Y-=Q>.25?10.5*H:3*H*(Q>-4.4?1:0));let dt=(R||H&&Q<.25?.25:1.15)+.006*Q*Q,vt=Q+Y*g;h.v=Math.abs(vt)<dt*g&&!R&&!H?0:vt-Math.sign(vt)*dt*g;let xt=.6/(1+Math.pow(Math.abs(h.v)/8.2,2)*.95),bt=h.st*xt,st=h.x,j=h.y,K=h.a;if(h.a-=h.v*Math.tan(bt)/2.45*g,h.x+=Math.cos(h.a)*h.v*g,h.y+=Math.sin(h.a)*h.v*g,h.roof){let kt=Math.cos(h.a),Jt=Math.sin(h.a),Ot=(te,nn)=>Math.max(q(te+kt*1.5,nn+Jt*1.5,h.h),q(te-kt*1.5,nn-Jt*1.5,h.h),q(te,nn,h.h))>h.h+.6;if(Ot(h.x,h.y)&&!Ot(st,j)&&(Ot(h.x,j)?Ot(st,h.y)?(h.x=st,h.y=j):h.x=st:h.y=j,Math.abs(h.v)>4&&(h.hit=.4),h.v*=Math.exp(-g*9)),h.g=q(h.x,h.y,h.h),h.h>h.g+.02&&(h.vh-=16*g,h.h+=h.vh*g),h.h<=h.g+.02&&(h.vh<-5&&(h.hit=Math.min(1,-h.vh/20)),h.h=h.g,h.vh=0,h.g<7&&(h.g<.1||x.in(h.x,h.y))&&(h.roof=!1,Tt(!0),h.h=h.z,Pt(),Tt(!0),h.h=h.z)),z(h.x,h.y)){let te=z(st,j);h.x=te?te[0]:st,h.y=te?te[1]:j,h.v=0,h.edge=!0}h.pz=0;return}h.v-=9.8*Math.sin(h.pz)*g*.35,Tt(),h.h=h.g=h.z;let gt=0,Dt=Math.cos(h.a),Yt=Math.sin(h.a),le=(kt,Jt,Ot,te)=>{h.x+=kt*Ot,h.y+=Jt*Ot;let nn=Dt*Jt-Yt*kt;te!==1&&(h.a+=Kt(nn*Ot*(te===0?1:-1)*.55,-.05,.05));let ti=-(kt*Dt+Jt*Yt)*Math.sign(h.v||1);ti>.15?(gt=Math.max(gt,ti*Math.abs(h.v)),h.v*=1-Kt(ti*ti*1.15,0,.96)):h.v*=1-.5*g};for(let kt=0;kt<2;kt++)for(let Jt=0;Jt<3;Jt++)U(h.x,h.y,3.2,Ot=>pt(Ot,Jt,le));if(Ce(h.x,h.y)[1]>5)for(let kt of p)kt.d>.6&&Math.abs(kt.q[0]-h.x)+Math.abs(kt.q[1]-h.y)<30&&kt.arms.forEach(Jt=>{for(let Ot=0;Ot<3;Ot++)pt(Jt.seg,Ot,le)});for(let kt of ve.list){if(!kt.m.visible||h.lv)continue;let Jt=Ce(h.x,h.y);if(Jt[1]>5)continue;let Ot=(kt.s-Jt[0])*kt.dir;if(Ot>-1.5&&Ot<ve.LEN+1.5){let te=m.at(Jt[0]),nn=1.9*kt.dir,ti=te[0]-te[3]*nn,Ys=te[1]+te[2]*nn,Qo=(h.x-ti)*-te[3]+(h.y-Ys)*te[2];if(Math.abs(Qo)<3){let nf=Qo>=0?1:-1;h.x+=-te[3]*nf*(3-Math.abs(Qo)),h.y+=te[2]*nf*(3-Math.abs(Qo)),h.v*=.9}}}{let kt=lt(st,j,K),Jt=lt(h.x,h.y,h.a);(Ct(Jt[0],Jt[2])||kt.some((Ot,te)=>Ct(Ot,Jt[te])))&&(gt=Math.max(gt,Math.abs(h.v)),h.x=st,h.y=j,h.a=K,h.v*=-.15)}{let kt=z(h.x,h.y);kt&&(h.x=kt[0],h.y=kt[1],h.v*=.9,h.edge=!0)}gt>1.2&&(h.hit=Math.min(1,gt/9))}let W=null;function ot(){h.tm=0,h.w=0,W=wt?null:[o.position.clone(),He.clone()]}function _t(){ot(),h.mode=1,h.auto=0,ae=null,h.vh=0,h.s=0,h.st=0,h.v=Kt(h.v,-3,9),h.h=h.g=q(h.x,h.y,h.h+.5);{let g=Rt(h.x,h.y,h.h);if(g&&Math.abs(g[1])>g[2]-2.4){let R=_.D[g[3]],H=R.n[g[4]],X=(Math.abs(g[1])-(g[2]-2.4))*Math.sign(g[1]);h.x+=H[1]*X,h.y-=H[0]*X,h.h=h.g=q(h.x,h.y,h.h+2)}}h.roof=h.g>.1&&!(h.g<7&&x.in(h.x,h.y)),h.lv=h.z=h.pz=0,h.roof||(Tt(!0),h.h=h.z,Pt(),Tt(!0),h.h=h.z),Hs(t?"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002\u300C\u96E2\u9678\u300D\u3067\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059":"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002W\u30AD\u30FC\u3067\u96E2\u9678\u3057\u3066\u3001\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059",2600),Nt()}function At(){ot(),h.mode=0,h.roof=!1,h.v=Kt(h.v,-6,12),h.g=q(h.x,h.y,h.h),h.h+=.12,h.vh=9,h.auto=2,h.up=Math.min(yn,Math.max(h.h+14,at(h.x,h.y,5)+6)),h.lv=0,Nt()}function Nt(){$t("#gt").textContent=h.mode?"\u96E2\u9678":"\u4E0A\u6607",$t("#brk").style.visibility=h.mode?"hidden":"",$t("#bk b").textContent=h.mode?"\u96E2\u9678":"\u7740\u9678",document.documentElement.classList.toggle("drv",!!h.mode)}function Ut(g,R){if(ct(g,R))return!1;let H=!0;return U(g,R,1.5,X=>{let Y=X[2]-X[0],Q=X[3]-X[1],dt=Kt(((g-X[0])*Y+(R-X[1])*Q)/(Y*Y+Q*Q||1),0,1);Math.hypot(X[0]+Y*dt-g,X[1]+Q*dt-R)<1.15&&(H=!1)}),H}function ie(g,R,H,X=260){let Y=[],Q=(st,j,K)=>{let gt=ps(st);for(let Dt=1;Dt<gt[gt.length-1]-1;Dt+=2){let Yt=Ri(st,gt,Dt),le=Math.hypot(Yt[0]-g,Yt[1]-R)-(K?K.h:0);le<X&&Y.push({d:le,a:Yt,m:K,w:j})}};for(let st of d)Cr(st.bb,g,R,X+20)&&Bo([g,R],st.p)<X+st.h&&Q(st.p,0,st);for(let st of I.CK.values())if(st.rd&&Math.abs((st.i+.5)*ue-g)<ue&&Math.abs((st.j+.5)*ue-R)<ue)for(let j of st.rd)j.w>=3.4&&Cr(j.b||(j.b=pc(j.p)),g,R,X)&&Q(j.p,j.w,null);Y.sort((st,j)=>st.d-j.d);let dt=Y.slice(0,300).find(st=>(st.m||!x.in(st.a[0],st.a[1]))&&!z(st.a[0],st.a[1])&&Ut(st.a[0],st.a[1]))||(X<200?null:Y[0]);if(!dt)return{x:g,y:R,a:H||0,ok:!1};let vt=Math.atan2(dt.a[3],dt.a[2]);H!==void 0&&Math.cos(vt-H)<0&&(vt+=Math.PI);let xt=dt.a[0],bt=dt.a[1];if(dt.m){let st=dt.m===d[b]?8.1:Math.max(2,dt.m.h-5.2);xt-=Math.sin(vt)*st,bt+=Math.cos(vt)*st}return{x:xt,y:bt,a:vt,ok:!0}}function Mt(g){h.x=g.x,h.y=g.y,h.a=g.a,h.v=h.s=h.vh=h.w=h.st=0,h.auto=0,h.mode=0,h.roof=!1,h.lv=0,ae=null,Nt(),h.g=at(g.x,g.y,Fe),h.h=Math.max(g.h===void 0?70:g.h,at(g.x,g.y,6)+(g.h===void 0?14:0)),Bt=g.a,wt=!0}let qt=0,Bt=0,wt=!0,fe=new $,Ze=new $,He=new $,Bs=0,Ln=7;function zs(){if(!W)return;let g=Kt(1-h.tm/.42,0,1),R=g*g*(3-2*g);if(!R){W=null;return}o.position.lerp(W[0],R),He.lerp(W[1],R),o.lookAt(He)}function ko(g){let R=h.a-Bt;R=Math.atan2(Math.sin(R),Math.cos(R)),Bt+=R*(wt?1:1-Math.exp(-g*(3+Math.abs(h.v)*.12)));let H=Math.cos(h.a),X=Math.sin(h.a),Y=o.aspect<1,Q=(le,kt)=>h.roof?h.h:Qt(le,kt);if(o.up.set(0,1,0),mt.visible=qt!==1,qt===1){o.position.set(h.x+H*.25,h.h+1.28,-(h.y+X*.25)),He.set(h.x+H*12,Q(h.x+H*12,h.y+X*12)+1.05,-(h.y+X*12)),o.lookAt(He),wt=!1;return}if(qt===2){let le=Zi(),kt=le/Math.tan(Gs());fe.set(h.x-Math.cos(Bt)*kt,h.h+le,-(h.y-Math.sin(Bt)*kt)),wt||h.tm<.9?o.position.copy(fe):o.position.lerp(fe,1-Math.exp(-g*6)),He.set(h.x,h.h,-h.y),o.lookAt(He),zs(),wt=!1;return}let dt=Math.cos(Bt),vt=Math.sin(Bt),xt=Kt(Nn,.7,2.4),bt=((Y?12:10.8)+Math.abs(h.v)*.1)*xt,st=h.roof?1:G(h.x,h.y,h.x-dt*(bt+.6),h.y-vt*(bt+.6)),j=Math.max(1.4,st*(bt+.6)-.6);(wt||!(Ln>.5&&Ln<40))&&(Ln=Math.min(bt,j)),Ln+=(Math.min(bt,j)-Ln)*(j<Ln?1-Math.exp(-g*14):(1-Math.exp(-g*4.2))*.6);let K=3.7*xt+(bt-Ln)*.5,gt=h.x-dt*Ln,Dt=h.y-vt*Ln,Yt=(h.h+Q(gt,Dt))/2;o.position.set(gt,Yt+K,-Dt),He.set(h.x+dt*5.5,Q(h.x+dt*5.5,h.y+vt*5.5)+1.15,-(h.y+vt*5.5)),o.lookAt(He),zs(),h.hit>.01&&(o.position.y+=Math.sin(performance.now()*.06)*.1*h.hit,h.hit*=Math.exp(-g*7)),wt=!1}function Go(g){if(ft.visible=!h.mode,mt.visible=!!h.mode,h.mode){ko(g);return}let R=h.a-Bt;R=Math.atan2(Math.sin(R),Math.cos(R)),Bt+=R*(wt?1:1-Math.exp(-g*3.4));let H=Math.cos(h.a),X=Math.sin(h.a),Y=Math.cos(Bt),Q=Math.sin(Bt),dt=o.aspect<1,vt=wt?1:1-Math.exp(-g*9);if(o.up.set(0,1,0),ht.visible=qt!==1,qt===1){let Dt=Math.sin(ht.rotation.z)*26;o.position.set(h.x+H*.8,h.h+.9,-(h.y+X*.8)),o.lookAt(h.x+H*42,h.h+1.7-Math.min(h.h*.26,15)+Dt*.35,-(h.y+X*42)),o.rotateZ(-ht.rotation.x*.55),wt=!1;return}if(qt===2){let Dt=Zi(),Yt=Dt/Math.tan(Gs());fe.set(h.x-Y*Yt,h.h+Dt,-(h.y-Q*Yt)),o.position.lerp(fe,wt||h.tm<.9?1:1-Math.exp(-g*6)),He.set(h.x,h.h,-h.y),o.lookAt(He),zs(),wt=!1;return}let xt=Kt(Nn,.55,3),bt=(dt?25:20)*xt,st=h.x-Y*bt,j=h.y-Q*bt,K=6.6*xt;K=Math.max(K,Math.min(26,at(st,j,2)+2.5-h.h)),Bs+=(K-Bs)*(wt?1:1-Math.exp(-g*5));let gt=h.auto===1;fe.set(st,h.h+Bs,-j),o.position.lerp(fe,wt||h.tm<.9?1:1-Math.exp(-g*(gt?45:12))),Ze.set(h.x+Y*30,h.h+3-Math.min(h.h*.21,20),-(h.y+Q*30)),He.lerp(Ze,h.tm<.9?1:gt?1-Math.exp(-g*45):vt),o.lookAt(He),zs(),h.hit>.01&&(o.position.y+=Math.sin(performance.now()*.05)*.35*h.hit,h.hit*=Math.exp(-g*6)),wt=!1}let En=0,Nn=1,vs=1,Xn=!1,ks=["\u5199\u771F","\u7D75"],Zi=()=>(o.aspect<1?128:98)*Nn,Gs=()=>Kt(.8+Math.log(Nn)*.36,.55,1.36),Cn=_u(e,18,t?10:14,6,oe.uPh,oe.uPm),jn=_u(e,15,6,3,oe.uPf,oe.uPn),Ji=(function(){let g=new pn,R=(X,Y,Q,dt)=>{let vt=new he(X.rotateX(-Math.PI/2),new ai({color:Y,transparent:!0,opacity:Q,depthTest:!1,depthWrite:!1}));vt.renderOrder=dt,vt.frustumCulled=!1,g.add(vt)},H=X=>{let Y=new Ps;return Y.moveTo(1.62+X,0),Y.lineTo(1.08-X*.6,.36+X),Y.lineTo(1.08-X*.6,-.36-X),Y.closePath(),new xr(Y)};return R(new gr(.8,1.06,48),16777215,.95,20),R(new gr(.86,1,48),14239787,1,21),R(H(.07),16777215,.95,20),R(H(0),14239787,1,21),g.visible=!1,r.add(g),g})();function Vs(g){En=g,$t("#ph b").textContent=ks[g],Ki()}function Ki(){$t("#zi").hidden=$t("#zo").hidden=qt===1;let g=$t("#cr");g.hidden=En!==0&&!Xn&&!Ho,g.classList.toggle("ng",Xn);let R=Xn?"\u822A\u7A7A\u5199\u771F\u3092\u8AAD\u307F\u8FBC\u3081\u3066\u3044\u307E\u305B\u3093":(En?"\u5730\u56F3":Ho?"\u822A\u7A7A\u5199\u771F\u30FB\u5730\u56F3":"\u822A\u7A7A\u5199\u771F")+"\uFF1A\u56FD\u571F\u5730\u7406\u9662\uFF08\u5730\u7406\u9662\u30BF\u30A4\u30EB\uFF09";g.textContent!==R&&(g.textContent=R)}function Ii(g){vs=Kt(vs*g,.42,3.6)}let Rn=g=>'<svg viewBox="0 0 24 24" fill="none" stroke="#14523a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+g+"</svg>",Li={tree:Rn('<path d="M12 21v-7M12 14c-4 0-6-2.400-6-5.200C6 5.900 8.500 3 12 3s6 2.900 6 5.800C18 11.600 16 14 12 14zM12 11l2.500-2"/>'),muse:Rn('<path d="M4 9l8-5 8 5M5 9h14M6.500 9v8M10.200 9v8M13.800 9v8M17.500 9v8M4.500 20h15M5 17h14"/>'),book:Rn('<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500v13"/>'),hist:Rn('<path d="M4 7c3 1 13 1 16 0M5.500 11h13M7.500 7.500V20M16.500 7.500V20"/>'),sport:Rn('<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17M5 6.500c3.500 3 3.500 8 0 11M19 6.500c-3.500 3-3.500 8 0 11"/>'),onsen:Rn('<path d="M5 14c-2.500 5 16.500 5 14 0M9 4c-1.500 2 1.500 3 0 5.500M12.500 3c-1.500 2.500 1.500 4 0 7M16 4c-1.500 2 1.500 3 0 5.500"/>'),eki:Rn('<rect x="5.5" y="3" width="13" height="13.5" rx="3"/><path d="M5.5 10h13M9 13.4h.01M15 13.4h.01M8.5 20.5l2-4M15.5 20.5l-2-4"/>'),gov:Rn('<path d="M4 20h16M6 20V9h12v11M9 9V5h6v4M9.5 12.5h.01M14.5 12.5h.01M10.5 20v-4h3v4"/>'),hall:Rn('<path d="M4 20h16M5 20V10l7-5 7 5v10M9 20v-6M12 20v-6M15 20v-6"/>'),hosp:Rn('<rect x="5" y="4" width="14" height="16.5" rx="1.5"/><path d="M9.5 8v7M14.5 8v7M9.5 11.5h5"/>'),shop:Rn('<path d="M4 9l1.5-4.5h13L20 9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M5.5 12v8h13v-8M10 20v-5h4v5"/>'),zoo:Rn('<ellipse cx="12" cy="15.5" rx="4.2" ry="3.6"/><path d="M6.2 11.5v.01M9.6 7.6v.01M14.4 7.6v.01M17.8 11.5v.01" stroke-width="4"/>'),jct:Rn('<path d="M9 21L10.5 13C10.5 9 8 8 5.5 5M15 21l-1.5-8c0-4 2.5-5 5-8M12 20v-2M12 14.5v-1.5"/>')};for(let g in O.ic)Li[g]='<svg viewBox="0 0 48 48">'+O.ic[g]+"</svg>";let E={};for(let g in Li){let R=new Image;R.src="data:image/svg+xml,"+encodeURIComponent(Li[g].replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')),E[g]=R}let Z=(g,R)=>[...g].reduce((H,X)=>H+(X.charCodeAt(0)<256?.6:1),0)*R,rt=g=>g<995?Math.max(10,Math.round(g/10)*10)+"m":(g/1e3).toFixed(1)+"km",tt=O.in.map(g=>{let R=document.createElement("button");R.type="button",R.className="lm",R.innerHTML="<span>"+Li[g[5]]+"</span><b>"+g[0]+"</b><i></i>",$t("#lb").appendChild(R);let H={n:g[0],id:g[1],x:g[2],y:g[3],h:g[4]+2,k:g[5],sub:g[6],b:g[7],e:R,w:Z(g[0],15)+84,d:0,on:!1};return R.addEventListener("click",()=>Ac(Je.get(H.id)||{n:H.n,k:{eki:"\u99C5",hosp:"\u75C5\u9662",jct:"\u9AD8\u901F\u9053\u8DEF",shop:"\u8CB7\u3044\u7269"}[H.k]||"\u76EE\u5370",svg:Li[H.k],t:H.sub})),H}),it=O.out.map(g=>({n:g[0],x:g[1],y:g[2],k:g[3],o:1})),It=tt.filter(g=>g.k==="eki"||["\u6771\u4EAC\u5927\u4ECF","\u677F\u6A4B\u533A\u5F79\u6240","\u57CE\u5317\u4E2D\u592E\u516C\u5712","\u90FD\u7ACB\u6D6E\u9593\u516C\u5712"].includes(g.n)).map(g=>({n:g.n,x:g.x,y:g.y,k:g.k,o:0})),Gt=[];for(let g=0;g<8;g++){let R=document.createElement("div");R.className="fm",R.innerHTML="<span></span><b></b><i></i>",$t("#lb").appendChild(R),Gt.push({e:R,l:null})}let Lt=it,Ft=()=>t&&innerWidth<innerHeight,ee=()=>64,se=()=>Ft()?218:innerHeight<480?152:142,_e=()=>innerHeight-(t?210:90),Xt=(g,R)=>g.some(H=>H[0]<R[0]+R[2]&&R[0]<H[0]+H[2]&&H[1]<R[1]+R[3]&&R[1]<H[1]+H[3]),ye=N.names.map(g=>{let R=document.createElement("div");return R.className="rt",R.innerHTML="<b>"+g.n+"</b>"+(g.sub?"<i>"+g.sub+"</i>":""),R.style.background=g.c,R.style.color=g.ink,$t("#lb").appendChild(R),{p:g.p,b:pc(g.p),e:R,w:Z(g.n,14)+(g.sub?Z(g.sub,11)+5:0)+18,at:null}});function We(g){let R=o.position;for(let H=1;H<26;H++){let X=H/26,Y=R.y+(g[2]+1-R.y)*X;if(I.hAt(R.x+(g[0]-R.x)*X,-R.z+(g[1]+R.z)*X)>Y)return!1}return!0}function Oe(g){let R=N.get()>.4,H=innerWidth,X=se()+8,Y=_e()-4;for(let Q of ye){let dt=null;if(R&&(Q.at||Cr(Q.b,h.x,h.y,600))){let vt=bt=>{let st=Math.hypot(bt[0]-h.x,bt[1]-h.y);if(st>560)return null;let j=_s({x:bt[0],y:bt[1],h:bt[2]+.5});if(!j||j[0]<Q.w/2+8||j[0]>H-Q.w/2-Fr()||j[1]<X||j[1]>Y)return null;let K=[j[0]-Q.w/2-4,j[1]-14,Q.w+8,28];return Xt(g,K)?null:[K,st,j]},xt=Q.at&&vt(Q.at);if(xt&&We(Q.at))dt=Q.at;else{xt=null;let bt=[];for(let st of Q.p){let j=vt(st);j&&bt.push([Math.abs(j[1]-170)+Math.abs(j[2][0]-H/2)*.25,st,j])}bt.sort((st,j)=>st[0]-j[0]);for(let st of bt.slice(0,10))if(We(st[1])){dt=st[1],xt=st[2];break}}dt&&g.push(xt[0])}!dt!=!Q.at&&Q.e.classList.toggle("on",!!dt),Q.at=dt}}function De(g){let R=innerWidth,H=h.mode&&!h.roof&&qt!==2,X=700+h.h*2.2,Y=tt.filter(j=>(j.d=Math.hypot(j.x-h.x,j.y-h.y),j.d<X?!0:(j.on&&(j.on=!1,j.e.classList.remove("on")),!1))).sort((j,K)=>j.d-K.d),Q=0;for(let j of Y){let K=!1,gt=(j.x-h.x)*Math.cos(h.a)+(j.y-h.y)*Math.sin(h.a);if(Q<(H?3:6)&&(!H||gt>12&&j.d>18&&j.d<500)){let Dt=_s({x:j.x,y:j.y,h:j.h});if(Dt&&Dt[0]>30&&Dt[0]<R-30&&Dt[1]>-40&&Dt[1]<_e()-10){let Yt=Kt(Dt[1],se(),_e()),le=Kt(Dt[0],j.w/2+6,R-j.w/2-Fr()),kt=[le-j.w/2,Yt-42,j.w,42];Xt(g,kt)||(K=!0,g.push(kt),Q++)}}K!==j.on&&(j.on=K,j.e.classList.toggle("on",K)),K&&(j.e.lastChild.textContent=rt(j.d))}Oe(g);let dt=[],[,vt]=$i(),xt=Ft()||innerHeight<480,bt=j=>Math.hypot(j.x-h.x,j.y-h.y);Lt=it.concat(It.filter(j=>{let K=bt(j);return K>750&&K<4500}).sort((j,K)=>bt(j)-bt(K)).slice(0,14));let st=[];if(!xt)for(let j of Lt){if(st.length>=Gt.length)break;let K=h.a-Math.atan2(j.y-h.y,j.x-h.x);K=Math.atan2(Math.sin(K),Math.cos(K));let gt=Z(j.n,13)+76;if(Math.abs(K)<tn*.96){let Dt=[R/2+K/tn*vt-gt/2-4,0,gt+8,1];Xt(dt,Dt)||(dt.push(Dt),st.push(j))}}for(let j of Gt)j.l&&st.indexOf(j.l)<0&&(j.l=null,j.e.classList.remove("on"));for(let j of st){let K=Gt.find(gt=>gt.l===j);K||(K=Gt.find(gt=>!gt.l),K.l=j,K.e.children[0].innerHTML=Li[j.k],K.e.children[1].textContent=j.n,K.e.classList.add("on")),K.e.lastChild.textContent=rt(bt(j))}}let tn=Math.PI*110/180,Ht=$t("#cp"),dn=Ht.getContext("2d"),Ie=0,pi="",rn=[0,0];function $i(){let g=innerWidth,R=Yn.clientWidth||112,H=Ft()?0:$t(".top").offsetWidth,X=g+"/"+innerHeight+"/"+R+"/"+H;return X!==pi&&(pi=X,rn=Ft()?[126,Math.min(118,g/2-74)]:[8,Kt(Math.min(g/2-H-30,g/2-R-34),110,420)],Ht.style.top="calc("+rn[0]+"px + var(--t))",Ht.style.width=rn[1]*2+"px"),rn}let mi=["\u5317","\u5317\u6771","\u6771","\u5357\u6771","\u5357","\u5357\u897F","\u897F","\u5317\u897F"];function Ni(){let[,g]=$i(),R=g*2,H=48,X=Math.min(3,Math.max(1,window.devicePixelRatio||1));Ie!==R*X&&(Ie=R*X,Ht.width=Math.round(R*X),Ht.height=Math.round(H*X));let Y=dn,Q=90-h.a*180/Math.PI,dt=g/110,vt=g>300;Y.setTransform(X,0,0,X,0,0),Y.clearRect(0,0,R,H);let xt=Y.createLinearGradient(0,0,R,0);xt.addColorStop(0,"rgba(12,26,21,0)"),xt.addColorStop(.1,"rgba(12,26,21,.7)"),xt.addColorStop(.9,"rgba(12,26,21,.7)"),xt.addColorStop(1,"rgba(12,26,21,0)"),Y.fillStyle=xt,Y.fillRect(0,0,R,36),Y.textAlign="center",Y.textBaseline="middle";for(let bt=Math.ceil((Q-110)/5)*5;bt<=Q+110;bt+=5){let st=g+(bt-Q)*dt,j=(bt%360+360)%360,K=Kt((1-Math.abs(bt-Q)/110)*7,0,1);if(K<=0)continue;Y.globalAlpha=K;let gt=j%90===0,Dt=j%45===0;if(gt||Dt)Y.fillStyle=j===0?"#ff8a6b":"#fff",Y.font="700 "+(gt?vt?21:19:vt?14:12)+'px "Noto Sans JP","Hiragino Sans",sans-serif',Y.fillText(mi[j/45],st,14),Y.fillRect(st-(gt?1.25:.75),26,gt?2.5:1.5,gt?10:8);else{Y.fillStyle="rgba(255,255,255,.88)";let Yt=j%15===0;Y.fillRect(st-.6,Yt?27:30,1.2,Yt?9:6)}}if(Y.globalAlpha=1,Ft()||innerHeight<480)for(let bt of it){let st=h.a-Math.atan2(bt.y-h.y,bt.x-h.x);if(st=Math.atan2(Math.sin(st),Math.cos(st)),Math.abs(st)>tn*.9)continue;let j=E[bt.k],K=g+st/tn*g;j.complete&&j.naturalWidth&&Math.abs(K-g)>14&&Y.drawImage(j,K-9,31,18,18)}Y.beginPath(),Y.moveTo(g,33),Y.lineTo(g+9,47),Y.lineTo(g-9,47),Y.closePath(),Y.lineWidth=3,Y.lineJoin="round",Y.strokeStyle="#fff",Y.stroke(),Y.fillStyle="#d9482b",Y.fill()}function Pe(){Ni();for(let g of ye)if(g.at){let R=_s({x:g.at[0],y:g.at[1],h:g.at[2]+.5});g.e.style.transform=R?"translate("+R[0].toFixed(1)+"px,"+R[1].toFixed(1)+"px) translate(-50%,-50%)":"translate(-999px,0)"}{let g=$i()[1];for(let R of Gt){let H=R.l;if(H){let X=h.a-Math.atan2(H.y-h.y,H.x-h.x);X=Math.atan2(Math.sin(X),Math.cos(X)),R.e.style.transform="translate("+(innerWidth/2+X/tn*g).toFixed(1)+"px,"+ee()+"px) translateX(-50%)"}}}for(let g of tt){if(!g.on)continue;let R=_s({x:g.x,y:g.y,h:g.h});g.e.style.transform=R?"translate("+Kt(R[0],g.w/2+6,innerWidth-g.w/2-Fr()).toFixed(1)+"px,"+Kt(R[1],se(),_e()).toFixed(1)+"px) translate(-50%,-100%)":"translate(-999px,0)"}}let Je=new Map,Mn=[],Be=null,en=0,an=fn.id||"",Vo=/手続き|図書館|史跡|寺|神社|集会|児童館|商店街|銭湯|動物|ひろば|公園|学校|病院|名所|文化/,Ip=new Set(tt.map(g=>g.id).filter(Boolean));function Lp(){if(!fn.items)return;let g=fn.items();if(!(!g||g===Be)){Be=g,Mn=[];for(let R of g){let H=Je.get(R.i);if(!H){let[X,Y]=vu(R.la,R.lo);H=Object.assign({x:X,y:Y,far:Vo.test(R.k)?125:52,w:Math.min(190,R.n.length*12.5+38),h:4},R),Je.set(R.i,H)}R.i===an&&(H.far=400),Ip.has(R.i)||Mn.push(H)}}}function Pu(g){let R=I.at4(g.x,g.y,60)[0];if(!R)return;let H=null,X=Y=>{for(let Q=1;Q<Y.length;Q++){let dt=Y[Q-1],vt=Y[Q][0]-dt[0],xt=Y[Q][1]-dt[1],bt=Kt(((g.x-dt[0])*vt+(g.y-dt[1])*xt)/(vt*vt+xt*xt||1),0,1),st=dt[0]+vt*bt,j=dt[1]+xt*bt,K=Math.hypot(st-g.x,j-g.y);(!H||K<H[0])&&(H=[K,st,j])}};for(let Y of R.rd)X(Y.p);for(let Y of d)Cr(Y.bb,g.x,g.y,40)&&X(Y.p);return H}function Np(g){if(g.fx!==void 0)return;let R=Pu(g);if(R===void 0)return;if(!R||R[0]>60){g.fx=g.x,g.fy=g.y;return}let H=Math.max(0,G(R[1],R[2],g.x,g.y)-.7/Math.max(R[0],.7));g.fx=R[1]+(g.x-R[1])*H,g.fy=R[2]+(g.y-R[2])*H}let Iu=Mp(r,t,I,(g,R)=>Pu({x:g,y:R})),Lu=0,Dp=$t("#lb"),Dr=[],Nu=t?7:12,Du=[],Ur=new $;for(let g=0;g<Nu;g++){let R=document.createElement("button");R.type="button",R.className="lb",R.innerHTML='<span class="lb-i"></span><b></b>',R.addEventListener("click",()=>{R._p&&Ac(R._p)}),Dp.appendChild(R),Dr.push(R)}function _s(g){return Ur.set(g.x,g.h,-g.y).project(o),Ur.z>1||Ur.z<-1?null:[(Ur.x+1)/2*innerWidth,(1-Ur.y)/2*innerHeight]}let Uu=0,Fr=()=>t?innerWidth<innerHeight?72:10:74,Fu=(g,R)=>R?{x:g.fx,y:g.fy,h:4.6}:g,Ou=!1;function Up(){let g=Ou=!!(h.mode&&!h.roof&&qt!==2),R=[],H=qt===2?0:Kt(h.h*.9,25,110),X=h.x+Math.cos(h.a)*H,Y=h.y+Math.sin(h.a)*H,Q=Kt(50+h.h*.55,60,130)*(qt===2?Kt(Nn,1,1.6):1);for(let K of Mn){if(g){let kt=K.i===an?420:130;if(Math.abs(K.x-h.x)>kt||Math.abs(K.y-h.y)>kt||(Np(K),K.fx===void 0))continue;let Jt=K.fx-h.x,Ot=K.fy-h.y,te=Math.hypot(Jt,Ot),nn=Jt*Math.cos(h.a)+Ot*Math.sin(h.a);te<K.far&&nn>-4&&R.push([K.i===an?-1:te+(nn<3?10:0),K]);continue}let gt=K.x-X,Dt=K.y-Y,Yt=K.i===an?420:210;if(Math.abs(gt)>Yt||Math.abs(Dt)>Yt)continue;let le=Math.hypot(gt,Dt);le<Math.max(Q,K.far*.8)&&R.push([K.i===an?-1:le,K])}R.sort((K,gt)=>K[0]-gt[0]);let dt=[],vt=[];if(qt!==1&&!g){let K=_s({x:h.x,y:h.y,h:h.h+.8});if(K){let gt=qt?40:52,Dt=qt?34:38;vt.push([K[0]-gt,K[1]-Dt,gt*2,Dt*2])}}{let K=Yn.clientWidth||112;vt.push([innerWidth-K-20,0,K+20,K+22])}De(vt);let xt=Math.min(Nu,h.mode?9:7),bt=se(),st=_e(),j=0;for(let[,K]of R){if(dt.length>=xt)break;g||(K.h=Math.max(4,I.hAt(K.x,K.y))+1);let gt=_s(Fu(K,g));if(!gt||gt[0]<20||gt[0]>innerWidth-20||!g&&gt[1]>st+12||g&&(j++>40||G(h.x,h.y,K.fx,K.fy)<.985))continue;let Dt=Kt(gt[1],bt,st),Yt=[Kt(gt[0],K.w/2+6,innerWidth-K.w/2-Fr())-K.w/2,Dt-32,K.w,32];Xt(vt,Yt)||(vt.push(Yt),dt.push(K))}Du=dt,Dr.forEach(K=>{K._p&&dt.indexOf(K._p)<0&&(K._p=null,K.classList.remove("on"))});for(let K of dt){if(Dr.some(Dt=>Dt._p===K))continue;let gt=Dr.find(Dt=>!Dt._p);gt&&(gt._p=K,gt.style.setProperty("--c",K.c),gt.firstChild.innerHTML=K.svg,gt.lastChild.textContent=K.n,gt.setAttribute("aria-label",K.n+"\uFF08"+K.k+"\uFF09"),gt.classList.add("on"),gt.classList.toggle("fo",K.i===an))}}function Fp(){Pe();let g=se(),R=_e();for(let H of Dr){if(!H._p)continue;let X=_s(Fu(H._p,Ou));if(!X){H.style.transform="translate(-999px,0)";continue}let Y=H._p.w/2;H.style.transform="translate("+Kt(X[0],Y+6,innerWidth-Y-Fr()).toFixed(1)+"px,"+Kt(X[1],g,R).toFixed(1)+"px) translate(-50%,-100%)"}}let Yn=$t("#mm"),Se=Yn.getContext("2d"),Or=new Map,Bu=Cp(i,d,_.D),yc=0,Ho=0,Di=14,Mc=(Yn.clientWidth||112)<140?[13,12,14]:[14,13,15];Di=Mc[0],Yn.addEventListener("click",()=>{Di=Mc[(Mc.indexOf(Di)+1)%3]});function Op(g,R){let H=Di+"/"+g+"/"+R,X=Or.get(H);if(!X){X={im:new Image,ok:!1,n:0};let Y=()=>{X.im.src="https://cyberjapandata.gsi.go.jp/xyz/pale/"+H+".png"};X.im.onload=()=>{X.ok=!0,Ho++,Ki()},X.im.onerror=()=>{++X.n<3&&setTimeout(Y,1500*X.n)},Y(),Or.set(H,X),Or.size>160&&Or.delete(Or.keys().next().value)}return X}function zu(){let g=Yn.clientWidth||112,R=Math.min(3,Math.max(1,window.devicePixelRatio||1));yc!==g*R&&(yc=g*R,Yn.width=Yn.height=Math.round(yc));let H=g>=200?1:g>=160?.85:.7,X=2**(18-Di),Y=xs(h.x)/X,Q=gs(h.y)/X,dt=256,vt=g/2/H/dt,xt=(xs(1)-xs(0))/X*dt;Se.setTransform(R*H,0,0,R*H,Yn.width/2,Yn.height/2),Se.imageSmoothingQuality="high",Se.fillStyle="#e4e8df",Se.fillRect(-g/H,-g/H,2*g/H,2*g/H);let bt=[];for(let Jt=Math.floor(Y-vt);Jt<=Math.floor(Y+vt);Jt++)for(let Ot=Math.floor(Q-vt);Ot<=Math.floor(Q+vt);Ot++){let te=Op(Jt,Ot);te.ok&&bt.push([te.im,Jt,Ot])}for(let[Jt,Ot,te]of bt)Se.drawImage(Jt,(Ot-Y)*dt,(te-Q)*dt,dt+.4,dt+.4);Se.setTransform(R,0,0,R,Yn.width/2,Yn.height/2);let st=H*xt,j=g/2,K=g>=160,gt=K?8.5:7,Dt=j-gt-1.5;Bu.lines(Se,h,g,st);let Yt=[[-13,-13,26,26],[-9,-j+3,18,19]],le=(Jt,Ot,te,nn)=>{let ti=[Jt-gt-1,Ot-gt-1,gt*2+2,gt*2+2];if(Xt(Yt,ti))return!1;Yt.push(ti),Se.beginPath(),Se.arc(Jt,Ot,gt,0,Xi),Se.fillStyle=nn?"#ffe9a6":"#fff",Se.fill(),Se.lineWidth=1.6,Se.strokeStyle="#14523a",Se.stroke();let Ys=nn?gt*1.75:gt*1.55;return E[te].complete&&E[te].naturalWidth&&Se.drawImage(E[te],Jt-Ys/2,Ot-Ys/2,Ys,Ys),!0},kt=0;for(let Jt of it.concat(It.filter(Ot=>Ot.k!=="eki")).sort((Ot,te)=>te.o-Ot.o||Math.hypot(Ot.x-h.x,Ot.y-h.y)-Math.hypot(te.x-h.x,te.y-h.y))){let Ot=(Jt.x-h.x)*st,te=-(Jt.y-h.y)*st,nn=Math.hypot(Ot,te);nn<=Dt?le(Ot,te,Jt.k,!0):kt<(K?7:3)&&le(Ot/nn*Dt,te/nn*Dt,Jt.k,!0)&&kt++}Bu.names(Se,h,g,st,Yt),kt=0;for(let Jt of tt){if(Jt.k==="eki"||kt>=(Di>14?8:Di>13?4:0)||Math.abs(Jt.x-h.x)>j/st||Math.abs(Jt.y-h.y)>j/st)continue;let Ot=(Jt.x-h.x)*st,te=-(Jt.y-h.y)*st;Math.hypot(Ot,te)<=Dt&&le(Ot,te,Jt.k,!1)&&kt++}Se.font='700 13px "Noto Sans JP","Hiragino Sans",sans-serif',Se.textAlign="center",Se.textBaseline="middle",Se.lineWidth=3.5,Se.strokeStyle="#fff",Se.fillStyle="#c23a1f",Se.lineJoin="round",Se.strokeText("\u5317",0,-g/2+13),Se.fillText("\u5317",0,-g/2+13),Se.rotate(Math.PI/2-h.a),K||Se.scale(.8,.8),Se.fillStyle="#d9482b",Se.strokeStyle="#fff",Se.lineWidth=3,Se.beginPath(),Se.moveTo(0,-11),Se.lineTo(7.5,7.5),Se.lineTo(0,3.6),Se.lineTo(-7.5,7.5),Se.closePath(),Se.stroke(),Se.fill()}let Bp=["\u9996\u90FD\u9AD85\u53F7\u6C60\u888B\u7DDA","\u9996\u90FD\u9AD8\u4E2D\u592E\u74B0\u72B6\u7DDA","\u90FD\u55B6\u4E09\u7530\u7DDA"];function zp(){if(h.mode&&h.h>5){let g=Rt(h.x,h.y,h.h);if(g)return Bp[_.D[g[3]].nm]}for(let g of d)if(g.n&&Cr(g.bb,h.x,h.y,30)&&Bo([h.x,h.y],g.p)<g.h)return g.n;return null}let ku=0,Gu="";function kp(g,R){let H=(Y,Q)=>{let dt=Math.floor(Y/ue),vt=Math.floor(Q/ue),xt=I.CK.get(I.key(dt,vt));if(!xt||!xt.AG)return null;let bt=xt.AG[(124-Kt(Math.floor((Q-vt*ue)/4),0,124))*125+Kt(Math.floor((Y-dt*ue)/4),0,124)];return bt<0?null:xt.an[bt]},X=H(g,R);for(let Y=1;X===null&&Y<=15;Y++)for(let Q=0;Q<16&&X===null;Q++)X=H(g+Math.cos(Q*Xi/16)*Y*4,R+Math.sin(Q*Xi/16)*Y*4);return X}function Gp(){let g=kp(h.x,h.y),R=g?g.split("|"):null,H=zp(),X=(R?(R[2]?R[2]:"")+R[0]+"<b>"+R[1]+"\u756A</b>":"")+(H?"<i>"+H+"</i>":"");X!==Gu&&(Gu=X,$t("#ad").innerHTML=X,$t("#ad").style.visibility=X?"":"hidden")}let Wo={ArrowUp:"up",ArrowDown:"dn",ArrowLeft:"lf",ArrowRight:"rt",KeyW:"hi",KeyS:"lo",KeyA:"sl",KeyD:"sr",Space:"hi",ShiftLeft:"lo",ShiftRight:"lo"};addEventListener("keydown",g=>{if(!(g.metaKey||g.ctrlKey||g.altKey))if(Wo[g.code])Sn||(J[Wo[g.code]]=1,g.preventDefault());else{if(g.repeat)return;g.code==="KeyC"?qo((qt+1)%3):g.code==="KeyR"?Yo():!Sn&&g.code==="KeyP"?(Wu(),Vs(Xn?0:1-En),Xn=!1):qt!==1&&!Sn&&(g.key==="+"||g.key===";"||g.key==="=")?Ii(1/1.25):qt!==1&&!Sn&&g.key==="-"?Ii(1.25):g.code==="KeyN"?bc(!Sc):!Sn&&g.code==="KeyL"?Vu(!A):g.code==="Escape"&&(Sn?ys():Xu())}}),addEventListener("keyup",g=>{Wo[g.code]&&(J[Wo[g.code]]=0)}),addEventListener("blur",()=>{for(let g in J)J[g]=0;Re.f=Re.s=Re.u=0}),(function(){let g=$t("#wh"),R=$t("#kn"),H=null,X=0,Y=0,Q=46,dt=j=>Math.sign(j)*Math.max(0,Math.abs(j)-.12)/.88,vt=j=>{if(j.pointerId!==H)return;let K=(j.clientX-X)/Q,gt=(j.clientY-Y)/Q,Dt=Math.hypot(K,gt);Dt>1&&(K/=Dt,gt/=Dt),Re.s=dt(K),Re.f=-dt(gt),R.style.transform="translate("+(K*Q).toFixed(1)+"px,"+(gt*Q).toFixed(1)+"px)"};g.addEventListener("pointerdown",j=>{if(j.preventDefault(),H!==null)return;H=j.pointerId;try{g.setPointerCapture(H)}catch{}let K=g.getBoundingClientRect();X=K.left+K.width/2,Y=K.top+K.height/2,R.style.transition="none",vt(j)}),g.addEventListener("pointermove",vt);let xt=j=>{j.pointerId===H&&(H=null,Re.s=Re.f=0,R.style.transition="",R.style.transform="")};g.addEventListener("pointerup",xt),g.addEventListener("pointercancel",xt),g.addEventListener("lostpointercapture",xt);let bt={u:0,d:0},st=(j,K)=>{let gt=new Set,Dt=()=>{bt[K]=gt.size?1:0,Re.u=bt.u-bt.d,j.classList.toggle("on",gt.size>0)};j.addEventListener("pointerdown",le=>{le.preventDefault(),gt.add(le.pointerId);try{j.setPointerCapture(le.pointerId)}catch{}Dt()});let Yt=le=>{gt.delete(le.pointerId),Dt()};j.addEventListener("pointerup",Yt),j.addEventListener("pointercancel",Yt),j.addEventListener("lostpointercapture",Yt)};st($t("#gas"),"u"),st($t("#brk"),"d"),["touchstart","touchmove","gesturestart","contextmenu","dblclick"].forEach(j=>document.addEventListener(j,K=>{if(!K.target.closest(".scr")&&(K.preventDefault(),j==="touchstart")){let gt=K.target.closest("button,a,#mm");gt&&!gt.closest(".ctl")&&(gt._t=1)}},{passive:!1})),document.addEventListener("touchend",j=>{let K=j.target.closest("button,a,#mm");K&&K._t&&!K.closest(".scr")&&(K._t=0,K.click())})})();let Vp=["\u5F8C\u308D\u304B\u3089","\u64CD\u7E26\u5E2D","\u4E0A\u304B\u3089"];function qo(g){qt=g,wt=!0,$t("#vw b").textContent=Vp[g],Ki()}let Sc=!1,Xo=0,Hp=new xe("#cdd9e2"),Wp=new xe("#1b2433");function bc(g){Sc=g,Xo=g?1:0,$t("#nt b").textContent=g?"\u591C":"\u663C",$t("#nt").classList.toggle("n",g),document.documentElement.classList.toggle("night",g)}function Vu(g){A=g,$t("#ln").checked=g,Hs(g?"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306B\u8272\u3092\u4ED8\u3051\u307E\u3057\u305F":"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306E\u8272\u3092\u6D88\u3057\u307E\u3057\u305F")}function Yo(){h.mode?(At(),Hs("\u96E2\u9678\u3057\u307E\u3059")):h.auto!==1&&(h.auto=1,ae=null)}let Hu=0;function Hs(g,R){let H=$t("#tip");H.textContent=g,H.classList.add("on"),clearTimeout(Hu),Hu=setTimeout(()=>H.classList.remove("on"),R||2200)}function Wu(){Cn.retry(),jn.retry()}let Sn=null,Ws=["\u5927\u5C71\u99C5","\u677F\u6A4B\u533A\u5F79\u6240","\u9AD8\u5CF6\u5E73\u99C5","\u6210\u5897\u99C5","\u3068\u304D\u308F\u53F0\u99C5","\u6771\u4EAC\u5927\u4ECF","\u5FD7\u6751\u5742\u4E0A\u99C5","\u4E0A\u677F\u6A4B\u99C5","\u4E0B\u8D64\u585A\u99C5","\u84EE\u6839\u99C5","\u6D6E\u9593\u821F\u6E21\u99C5","\u57CE\u5317\u4E2D\u592E\u516C\u5712"].map(g=>tt.find(R=>R.n===g));function ys(){Sn&&(Sn.classList.remove("on"),Sn=null,document.documentElement.classList.remove("ov"),Tc=performance.now())}function qu(g){Sn&&Sn.classList.remove("on"),Sn=g,g.classList.add("on"),document.documentElement.classList.add("ov");for(let R in J)J[R]=0;Re.f=Re.s=Re.u=0}function qp(){$t("#fps").textContent=Jo?"\u6BCE\u79D2"+Math.round(Jo)+"\u30B3\u30DE":"\u2015",qu($t("#mn"))}function Xu(){fn.close&&fn.close([mp(h.y),gp(h.x)])}$t("#sp").innerHTML=Ws.map((g,R)=>'<button type="button" data-s="'+R+'">'+g.n+"</button>").join("");let Qn=null,Yu=Math.PI/2,Zo=(g,R,H)=>wc(g,R-110,Yu,Math.max(80,(H||0)+45));function wc(g,R,H,X){let Y=z(g,R);Y&&(g=Y[0],R=Y[1]),h.x=g,h.y=R,h.v=h.s=h.vh=0,Qn={x:g,y:R,a:H,h:X,t:performance.now()},$t("#load").hidden=!1,$t("#load").classList.add("mv")}if($t("#sp").addEventListener("click",g=>{let R=g.target.closest("[data-s]");if(R){let H=Ws[R.dataset.s];ys(),Zo(H.x,H.y,H.h)}}),$t("#mb").addEventListener("click",qp),$t("#ln").addEventListener("change",g=>{A=g.target.checked}),$t("#mx").addEventListener("click",ys),$t("#vw").addEventListener("click",()=>qo((qt+1)%3)),$t("#nt").addEventListener("click",()=>bc(!Sc)),t){let g=$t("#bk");$t("#ped").prepend(g),g.addEventListener("pointerdown",R=>{R.preventDefault(),Yo()})}else $t("#bk").addEventListener("click",Yo);$t("#qt").addEventListener("click",Xu),$t("#ph").addEventListener("click",()=>{Wu(),Vs(Xn?0:1-En),Xn=!1,Ki()}),$t("#zi").addEventListener("click",()=>Ii(1/1.35)),$t("#zo").addEventListener("click",()=>Ii(1.35)),$t("#gl").addEventListener("wheel",g=>{g.preventDefault(),qt!==1&&Ii(Math.exp(Kt(g.deltaY,-60,60)*.004))},{passive:!1});{let g=new Map,R=0,H=$t("#gl"),X=()=>{let[Y,Q]=[...g.values()];return Math.hypot(Y[0]-Q[0],Y[1]-Q[1])};H.addEventListener("pointerdown",Y=>{g.set(Y.pointerId,[Y.clientX,Y.clientY]),g.size===2&&(R=X())}),H.addEventListener("pointermove",Y=>{if(g.has(Y.pointerId)&&(g.set(Y.pointerId,[Y.clientX,Y.clientY]),g.size===2&&qt!==1)){let Q=X();R>10&&Q>10&&Ii(R/Q),R=Q}});for(let Y of["pointerup","pointercancel","pointerleave"])H.addEventListener(Y,Q=>g.delete(Q.pointerId))}let Br=g=>String(g).replace(/[&<>"]/g,R=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[R]);function Ac(g){$t("#cd-b").innerHTML='<div class="cd-h"><span class="cd-i" style="--c:'+Br(g.c||"#14523a")+'">'+g.svg+'</span><div><span class="cd-k">'+Br(g.k)+"</span><h2>"+Br(g.n)+"</h2></div></div>"+(g.t?"<p>"+Br(g.t)+"</p>":"")+(g.ad?"<dl><dt>\u4F4F\u6240</dt><dd>"+Br(g.ad)+"</dd></dl>":"")+(g.i&&fn.open?'<button type="button" class="go">\u5730\u56F3\u3067\u8A73\u3057\u304F\u898B\u308B</button>':"");let R=$t("#cd-b .go");R&&R.addEventListener("click",()=>fn.open(g.i)),qu($t("#cd"))}$t("#cx").addEventListener("click",ys),$t("#cd").addEventListener("click",g=>{g.target.id==="cd"&&ys()}),$t("#cd").addEventListener("touchend",g=>{g.target.id==="cd"&&ys()});let Zu=0,Tc=performance.now(),Ec=0,Jo=0,Ko=0,Cc=0,qs=0,Rc=0,zr=0,Ju=0,Ku=0,$u=0;function Xp(g){if(g>25){Rc=0,qs++,s>.9&&qs>1?(s=Math.max(.9,s-.25),c=!0,qs=0):s<=.9&&g>27&&qs>2&&($o.set(120,Math.max(300,$o.y-80)),qs=0);return}qs=0,g<18.5&&s<n&&$u<3&&++Rc>7&&(Rc=0,$u++,s=Math.min(n,s+.25),c=!0)}let $o=oe.uFogR.value.clone();function ju(g){for(Ec+=g;Ec>=1/90;)B(1/90),Ec-=1/90;_n(g),Tn(g,zr)}let Pc=0,jo=0,Xs=0,Yp=0;function Ic(g){Nn+=(vs-Nn)*(wt?1:1-Math.exp(-g*9));let R=En===0&&Cn.start()&&jn.start(),H=qt===2,X=h.h,Y=h.mode&&h.roof&&Rt(h.x,h.y,X)?1:1-Kt((X-5)/16,0,1),Q=X+(H?Zi():0),dt=$o.y/620;if(oe.uCut.value=qt===1||h.mode&&!H?0:1,oe.uLow.value+=(Y-oe.uLow.value)*(wt?1:Math.min(1,g*5)),oe.uPho.value+=((R?1:0)-oe.uPho.value)*Math.min(1,g*6),oe.uFogR.value.set((300+Q*1.8)*dt,(820+Q*3)*dt),R){if(Pc-=g,Pc<=0){Pc=.12;let K=H?Zi()*.4:Math.min(260,110+X*.7);jo=h.x+Math.cos(Bt)*K,Xs=h.y+Math.sin(Bt)*K,Cn.near(jo,Xs,Math.min(Cn.R,(260+Q*1.5)*(h.v>45?.6:1))),jn.near(jo,Xs,Math.min(jn.R,900+Q*4));let[gt,Dt]=Cn.count(),[Yt]=jn.count();!Xn&&gt+Yt===0&&Dt>=5&&(Xn=!0,Ki())}Cn.flush(4),jn.flush(3),Cn.pos(Xs),jn.pos(Xs),oe.uPc.value.set(jo,-Xs,Cn.R,jn.R)}if(Ji.visible=H&&Nn>1.5,Ji.visible){Ji.position.set(h.x,X,-h.y),Ji.rotation.y=h.a;let K=Zi()/Math.sin(Gs())*(o.aspect<1?.03:.024);Ji.scale.set(K,1,K)}{let K=A?qt===2?1:h.mode?0:Kt((h.h-9)/16,0,1):0;N.set(N.get()+(K-N.get())*Math.min(1,g*5))}let vt=Kt(h.tm/.28,.25,1);if(ft.scale.setScalar(et*vt),mt.scale.setScalar(vt),h.mode){mt.position.set(h.x,X,-h.y),mt.rotation.y=h.a,mt.rotation.z=h.pz;let K=mt.children[0];K.rotation.x+=(Kt(h.st*h.v*.0055,-.05,.05)-K.rotation.x)*.12;for(let[gt,Dt,Yt]of ut)Yt&&(gt.rotation.y=-h.st*.5),Dt.rotation.z-=h.v*g/.31}ft.position.set(h.x,X,-h.y),ft.rotation.y=h.a;let xt=Math.min(1,g*5),bt=Kt(Re.f+(J.up?1:0)-(J.dn?1:0),-1,1),st=X-h.g>.3;ht.rotation.z+=((st?-h.v*.0055-bt*.075:0)-ht.rotation.z)*xt,ht.rotation.x+=((st?-h.w*(.06+Math.abs(h.v)*.0075)+h.s*.014:0)-ht.rotation.x)*xt,ht.position.y=st?Math.sin(zr*1.7)*.07:0,h.rot+=((st||h.auto===2||h.vh>0?1:.6)-h.rot)*Math.min(1,g*.9),St.rotation.y+=g*27*h.rot,jt.rotation.z+=g*40*h.rot,de.opacity=.17*h.rot;{let K=h.g,gt=1.5+Math.min(3,(X-K)*.025);Zt.position.set(h.x,h.mode?X+.05:K+.3,-h.y),Zt.rotation.set(0,h.mode?h.a:0,0),h.mode?Zt.scale.set(2.05,1,.98):Zt.scale.set(gt,1,gt),Zt.material.opacity=(.4-Math.min(.2,(X-K)*.0016))*(1-oe.uN.value*.6)}Go(g),f.position.copy(o.position),v.position.set(Math.round(o.position.x/50)*50,0,Math.round(o.position.z/50)*50),oe.uCar.value.set(h.x,X,-h.y),oe.uDir.value.set(Math.cos(h.a),-Math.sin(h.a)),oe.uTime.value=zr;{let K=7+X*.6;oe.uSpot.value.set(h.x+Math.cos(h.a)*K,-(h.y+Math.sin(h.a)*K),8+X*.24,h.mode?-1:Kt(1.25-X/260,.3,1)),oe.uBrake.value=h.mode&&(J.dn||Re.f<-.2)?1:0}let j=oe.uN.value+(Xo-oe.uN.value)*Math.min(1,g*2.5);oe.uN.value=Math.abs(j-Xo)<.004?Xo:j,oe.uFog.value.copy(Hp).lerp(Wp,oe.uN.value);{let K=(oe.uPho.value<.5||Y>.4)&&oe.uN.value<.98;(Yp++&7)===0&&(I.show(o.position.x,-o.position.z,o.position.y,h.x,h.y,oe.uCut.value>.5),_.shadow(K),y.visible=K,N.show(o.position.x,-o.position.z))}{let K=H?0:Math.min(180,40+X*.6);F.run(h.x+Math.cos(Bt)*K,-(h.y+Math.sin(Bt)*K),performance.now(),h.mode&&!H)}e.render(r,o)}function Qu(g,R){$t("#kmh").textContent=Math.round(Math.hypot(h.v,h.mode?0:h.s)*3.6),$t("#alt").textContent=Math.round(h.h),g-Uu>170&&(Uu=g,Up()),Fp(),g-ku>260&&(ku=g,Gp()),g>en&&(en=g+2500,Lp()),g>Lu&&(Lu=g+400,Iu.run([...Je.values()],h.x+Math.cos(h.a)*Math.min(60,h.h),h.y+Math.sin(h.a)*Math.min(60,h.h),h.h<130?210:0)),g>Zu&&(Zu=g+(t?48:24),zu()),g>Ju&&h.edge&&(Ju=g+6e3,Hs("3D\u3067\u898B\u3089\u308C\u308B\u306E\u306F\u3001\u677F\u6A4B\u533A\u306E\u4E2D\u3067\u3059",2600)),h.edge=!1,!h.mode&&g>Ku&&h.wall&&g-h.wall<200&&(Re.f||J.up)&&(Ku=g+7e3,Hs(t?"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002\u300C\u4E0A\u6607\u300D\u3067\u8D8A\u3048\u3089\u308C\u307E\u3059":"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002W\u30AD\u30FC\u3067\u4E0A\u6607\u3059\u308B\u3068\u8D8A\u3048\u3089\u308C\u307E\u3059",3e3))}function tf(g){if(Lc)return;requestAnimationFrame(tf);let R=Math.max(0,g-Tc);Tc=g;let H=Math.min(.05,R/1e3);if(zr+=H,ef(H),Qn&&Dc(),c&&(c=!1,l(),Sn===$t("#cd")&&Ic(0)),Sn!==$t("#cd")&&(!Sn&&!Qn?ju(H):(_n(H),Tn(H,zr)),Ic(H),Qu(g,H)),R<400&&(Ko+=R,Cc++,Ko>1e3)){let X=Ko/Cc;Jo=1e3/X,!Sn&&!Qn&&!document.hidden&&!window.__noq&&Xp(X),Ko=0,Cc=0}}let Lc=!1,Nc=0,Zp=t?620:860;function ef(g){if(Nc-=g,Nc<=0){Nc=.15;let R=Math.min(1,Math.abs(h.v)/40);I.want(h.x,h.y,(Zp+Math.min(h.h,300)*(t?.5:1.1))*Kt($o.y/620,.6,1),Math.cos(h.a)*R,Math.sin(h.a)*R)}I.step(Qn?6:1)}function Dc(){let g=[[0,0],[170,0],[-170,0],[0,170],[0,-170]],R=g.filter(Y=>I.ready(Qn.x+Y[0],Qn.y+Y[1])).length;if($t("#load p").textContent="\u8857\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u2026 "+Math.round(R/g.length*100)+"%",R<g.length&&performance.now()-Qn.t<2e4)return;let H=Qn;Qn=null;let X=H.a===void 0?ie(H.x,H.y):{x:H.x,y:H.y,a:H.a};Mt({x:X.x,y:X.y,a:X.a,h:H.h}),$t("#load").hidden=!0,Dc.t||(Dc.t=1,qo(0),Hs(t?"\u5DE6\u4E0B\u306E\u4E38\u3092\u52D5\u304B\u3057\u305F\u65B9\u3078\u98DB\u3073\u307E\u3059\u3002\u300C\u7740\u9678\u300D\u3092\u62BC\u3059\u3068\u3001\u3059\u3050\u964D\u308A\u3066\u8ECA\u306B\u306A\u308A\u307E\u3059":"\u2191 \u524D\u3078\u3001\u2190 \u2192 \u5411\u304D\u3001W \u4E0A\u6607\u3001S \u4E0B\u964D\u3002R\u30AD\u30FC\u3067\u3059\u3050\u7740\u9678\u3057\u3066\u3001\u8ECA\u306B\u306A\u308A\u307E\u3059",6500),fn.go&&fn.go())}window.__quit=()=>{Lc=!0;try{I.end(),e.dispose(),e.forceContextLoss()}catch{}},$t("#gl").addEventListener("webglcontextlost",g=>{g.preventDefault(),Lc||Ru("3D\u306E\u8868\u793A\u304C\u6B62\u307E\u308A\u307E\u3057\u305F\u3002\u5730\u56F3\u306B\u623B\u3063\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}),Ki();{let g=fn.at,R=g?vu(g[0],g[1]):null;if(R&&!z(R[0],R[1])){let H=an||fn.z===void 0||fn.z>=15?null:tt.filter(X=>X.k==="eki").sort((X,Y)=>Math.hypot(X.x-R[0],X.y-R[1])-Math.hypot(Y.x-R[0],Y.y-R[1]))[0];H?Zo(H.x,H.y,H.h):an?Zo(R[0],R[1],0):wc(R[0],R[1],Yu,90)}else an="",Zo(Ws[0].x,Ws[0].y,Ws[0].h)}requestAnimationFrame(tf),window.__d={SG:Iu,scene:r,car:h,inp:Re,key:J,put:Mt,snap:ie,setView:qo,night:bc,close:ys,card:Ac,segs0:C,CROSS:p,TA:ve,TB:Ge,U:oe,cam:o,R:e,sim:ju,draw:Ic,hud:Qu,stream:ef,jump:wc,step:B,back:Yo,shown:()=>Du,ray:G,near2:Ce,BR:x,DK:_,WD:I,top:at,SPOT:Ws,P1:Cn,P2:jn,toCar:_t,toHeli:At,surf:q,inB:ct,cross:Ct,spine:lt,ST:N,RN:ye,lines:Vu,gz:g=>g?Di=g:Di,setPhoto:Vs,zoom:Ii,LS:tt,FE:Gt,gOk:()=>Ho,zset:g=>{vs=Nn=g},pm:()=>En,fps:()=>Jo,pr:()=>s,go:()=>Qn,base:i,main:d,fence:z,open0:Ut,MT:M,TJ:m,minimap:zu,items:()=>Mn}}})();
