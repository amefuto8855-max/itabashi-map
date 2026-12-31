/* three.js r188, MIT License, Copyright 2010-2026 three.js authors (https://threejs.org) */
(()=>{var kf=0,mh=1,Gf=2;var So=1,Vf=2,vr=3,bi=0,xn=1,Ye=2,Jn=0,_r=1,gh=2,xh=3,vh=4,bo=5;var Ls=100,Hf=101,Wf=102,Xf=103,qf=104,wo=200,Ao=201,Yf=202,Zf=203,yr=204,Mr=205,Jf=206,Kf=207,$f=208,jf=209,Qf=210,td=211,ed=212,nd=213,id=214,Ia=0,La=1,Na=2,es=3,Da=4,Ua=5,As=6,Fa=7,_h=0,sd=1,rd=2,wi=0,yh=1,Mh=2,Sh=3,bh=4,wh=5,Ah=6,Th=7;var Eh=300,Hi=301,hs=302,To=303,Eo=304,Ts=1e3,xi=1001,Oa=1002,je=1003,gl=1004;var Ch=1005;var Qe=1006,od=1007;var li=1008;var kn=1009,Rh=1010,Ph=1011,Sr=1012,xl=1013,ci=1014,Gn=1015,Vn=1016,vl=1017,_l=1018,Ns=1020,Ih=35902,Lh=35899,Nh=1021,Dh=1022,hi=1023,_i=1026,Ai=1027,yl=1028,Ml=1029,us=1030,Sl=1031;var bl=1033,Co=33776,Ro=33777,Po=33778,Io=33779,wl=35840,Al=35841,Tl=35842,El=35843,Cl=36196,Rl=37492,Pl=37496,Il=37488,Ll=37489,Lo=37490,Nl=37491,Dl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,zl=37813,kl=37814,Gl=37815,Vl=37816,Hl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Zl=36492,Jl=36494,Kl=36495,$l=36283,jl=36284,No=36285,Ql=36286;var Jr=2300,Ba=2301,Ra=2302,oh=2303,ah=2400,lh=2401,ch=2402;var ad=3200;var Uh=0,ld=1,Wi="",Fn="srgb",Es="srgb-linear",Kr="linear",De="srgb";var Pa=7680;var cd=519,hd=512,ud=513,fd=514,Fh=515,dd=516,pd=517,Oh=518,Bh=519,md=35044;var zh="300 es",Zn=2e3,$r=2001;function Yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Zp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Zp.Float16Array=Float16Array);function Jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gd(){let i=jr("canvas");return i.style.display="block",i}var nf={},cr=null;function kh(...i){let t="THREE."+i.shift();cr?cr("log",t,...i):console.log(t,...i)}function xd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=xd(i);let t="THREE."+i.shift();if(cr)cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=xd(i);let t="THREE."+i.shift();if(cr)cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vi(...i){let t=i.join(" ");t in nf||(nf[t]=!0,re(...i))}function vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _d={[Ia]:Ia,[Na]:As,[Da]:Da,[es]:Ua,[La]:La,[As]:Na,[Fa]:Fa,[Ua]:es},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nc=Math.PI/180,za=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Kp(i,t){return(i%t+t)%t}function Dc(i,t,e){return(1-e)*i+e*t}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $p(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jp(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Yh=class Yh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yh.prototype.isVector2=!0;var Vt=Yh,Mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],v=n[s+3],d=r[o+0],u=r[o+1],m=r[o+2],b=r[o+3];if(v!==b||l!==d||c!==u||f!==m){let x=l*d+c*u+f*m+v*b;x<0&&(d=-d,u=-u,m=-m,b=-b,x=-x);let _=1-a;if(x<.9995){let M=Math.acos(x),C=Math.sin(M);_=Math.sin(_*M)/C,a=Math.sin(a*M)/C,l=l*_+d*a,c=c*_+u*a,f=f*_+m*a,v=v*_+b*a}else{l=l*_+d*a,c=c*_+u*a,f=f*_+m*a,v=v*_+b*a;let M=1/Math.sqrt(l*l+c*c+f*f+v*v);l*=M,c*=M,f*=M,v*=M}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],v=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+f*v+l*u-c*d,t[e+1]=l*m+f*d+c*v-a*u,t[e+2]=c*m+f*u+a*d-l*v,t[e+3]=f*m-a*v-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),v=a(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*f*v+c*u*m,this._y=c*u*v-d*f*m,this._z=c*f*m+d*u*v,this._w=c*f*v-d*u*m;break;case"YXZ":this._x=d*f*v+c*u*m,this._y=c*u*v-d*f*m,this._z=c*f*m-d*u*v,this._w=c*f*v+d*u*m;break;case"ZXY":this._x=d*f*v-c*u*m,this._y=c*u*v+d*f*m,this._z=c*f*m+d*u*v,this._w=c*f*v-d*u*m;break;case"ZYX":this._x=d*f*v-c*u*m,this._y=c*u*v+d*f*m,this._z=c*f*m-d*u*v,this._w=c*f*v+d*u*m;break;case"YZX":this._x=d*f*v+c*u*m,this._y=c*u*v+d*f*m,this._z=c*f*m-d*u*v,this._w=c*f*v-d*u*m;break;case"XZY":this._x=d*f*v-c*u*m,this._y=c*u*v-d*f*m,this._z=c*f*m+d*u*v,this._w=c*f*v+d*u*m;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],v=e[10],d=n+a+v;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>v){let u=2*Math.sqrt(1+n-a-v);this._w=(f-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>v){let u=2*Math.sqrt(1+a-n-v);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+v-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zh=class Zh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),v=2*(r*n-o*e);return this.x=e+l*c+o*v-a*f,this.y=n+l*f+a*c-r*v,this.z=s+l*v+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zh.prototype.isVector3=!0;var $=Zh,Uc=new $,sf=new Mi,Jh=class Jh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],v=n[7],d=n[2],u=n[5],m=n[8],b=s[0],x=s[3],_=s[6],M=s[1],C=s[4],y=s[7],L=s[2],w=s[5],p=s[8];return r[0]=o*b+a*M+l*L,r[3]=o*x+a*C+l*w,r[6]=o*_+a*y+l*p,r[1]=c*b+f*M+v*L,r[4]=c*x+f*C+v*w,r[7]=c*_+f*y+v*p,r[2]=d*b+u*M+m*L,r[5]=d*x+u*C+m*w,r[8]=d*_+u*y+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],v=f*o-a*c,d=a*l-f*r,u=c*r-o*l,m=e*v+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return t[0]=v*b,t[1]=(s*c-f*n)*b,t[2]=(a*n-s*o)*b,t[3]=d*b,t[4]=(f*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=u*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Jh.prototype.isMatrix3=!0;var me=Jh,Fc=new me,rf=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:rf,fromXYZ:of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:De,toXYZ:rf,fromXYZ:of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var be=Qp();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ys===void 0&&(Ys=jr("canvas")),Ys.width=t.width,Ys.height=t.height;let s=Ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tm=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var em=0,Bc=new $,mn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=Qe,o=li,a=hi,l=kn,c=i.DEFAULT_ANISOTROPY,f=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=br(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Eh;mn.DEFAULT_ANISOTROPY=1;var Kh=class Kh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],v=l[8],d=l[1],u=l[5],m=l[9],b=l[2],x=l[6],_=l[10];if(Math.abs(f-d)<.01&&Math.abs(v-b)<.01&&Math.abs(m-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(v+b)<.1&&Math.abs(m+x)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,y=(u+1)/2,L=(_+1)/2,w=(f+d)/4,p=(v+b)/4,S=(m+x)/4;return C>y&&C>L?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=w/n,r=p/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=p/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-m)*(x-m)+(v-b)*(v-b)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(x-m)/M,this.y=(v-b)/M,this.z=(d-f)/M,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kh.prototype.isVector4=!0;var Te=Kh,Ga=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ml=class ml{constructor(t,e,n,s,r,o,a,l,c,f,v,d,u,m,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,v,d,u,m,b,x)}set(t,e,n,s,r,o,a,l,c,f,v,d,u,m,b,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=f,_[10]=v,_[14]=d,_[3]=u,_[7]=m,_[11]=b,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),o=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let d=o*f,u=o*v,m=a*f,b=a*v;e[0]=l*f,e[4]=-l*v,e[8]=c,e[1]=u+m*c,e[5]=d-b*c,e[9]=-a*l,e[2]=b-d*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,u=l*v,m=c*f,b=c*v;e[0]=d+b*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*v,e[5]=o*f,e[9]=-a,e[2]=u*a-m,e[6]=b+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,u=l*v,m=c*f,b=c*v;e[0]=d-b*a,e[4]=-o*v,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*f,e[9]=b-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,u=o*v,m=a*f,b=a*v;e[0]=l*f,e[4]=m*c-u,e[8]=d*c+b,e[1]=l*v,e[5]=b*c+d,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,m=a*l,b=a*c;e[0]=l*f,e[4]=b-d*v,e[8]=m*v+u,e[1]=v,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*v+m,e[10]=d-b*v}else if(t.order==="XZY"){let d=o*l,u=o*c,m=a*l,b=a*c;e[0]=l*f,e[4]=-v,e[8]=c*f,e[1]=d*v+b,e[5]=o*f,e[9]=u*v-m,e[2]=m*v-u,e[6]=a*f,e[10]=b*v+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nm,t,im)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),$i.crossVectors(n,Dn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),$i.crossVectors(n,Dn)),$i.normalize(),Qo.crossVectors(Dn,$i),s[0]=$i.x,s[4]=Qo.x,s[8]=Dn.x,s[1]=$i.y,s[5]=Qo.y,s[9]=Dn.y,s[2]=$i.z,s[6]=Qo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],v=n[5],d=n[9],u=n[13],m=n[2],b=n[6],x=n[10],_=n[14],M=n[3],C=n[7],y=n[11],L=n[15],w=s[0],p=s[4],S=s[8],N=s[12],A=s[1],O=s[5],D=s[9],F=s[13],I=s[2],k=s[6],V=s[10],B=s[14],P=s[3],U=s[7],G=s[11],X=s[15];return r[0]=o*w+a*A+l*I+c*P,r[4]=o*p+a*O+l*k+c*U,r[8]=o*S+a*D+l*V+c*G,r[12]=o*N+a*F+l*B+c*X,r[1]=f*w+v*A+d*I+u*P,r[5]=f*p+v*O+d*k+u*U,r[9]=f*S+v*D+d*V+u*G,r[13]=f*N+v*F+d*B+u*X,r[2]=m*w+b*A+x*I+_*P,r[6]=m*p+b*O+x*k+_*U,r[10]=m*S+b*D+x*V+_*G,r[14]=m*N+b*F+x*B+_*X,r[3]=M*w+C*A+y*I+L*P,r[7]=M*p+C*O+y*k+L*U,r[11]=M*S+C*D+y*V+L*G,r[15]=M*N+C*F+y*B+L*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],v=t[6],d=t[10],u=t[14],m=t[3],b=t[7],x=t[11],_=t[15],M=l*u-c*d,C=a*u-c*v,y=a*d-l*v,L=o*u-c*f,w=o*d-l*f,p=o*v-a*f;return e*(b*M-x*C+_*y)-n*(m*M-x*L+_*w)+s*(m*C-b*L+_*p)-r*(m*y-b*w+x*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],v=t[9],d=t[10],u=t[11],m=t[12],b=t[13],x=t[14],_=t[15],M=e*a-n*o,C=e*l-s*o,y=e*c-r*o,L=n*l-s*a,w=n*c-r*a,p=s*c-r*l,S=f*b-v*m,N=f*x-d*m,A=f*_-u*m,O=v*x-d*b,D=v*_-u*b,F=d*_-u*x,I=M*F-C*D+y*O+L*A-w*N+p*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return t[0]=(a*F-l*D+c*O)*k,t[1]=(s*D-n*F-r*O)*k,t[2]=(b*p-x*w+_*L)*k,t[3]=(d*w-v*p-u*L)*k,t[4]=(l*A-o*F-c*N)*k,t[5]=(e*F-s*A+r*N)*k,t[6]=(x*y-m*p-_*C)*k,t[7]=(f*p-d*y+u*C)*k,t[8]=(o*D-a*A+c*S)*k,t[9]=(n*A-e*D-r*S)*k,t[10]=(m*w-b*y+_*M)*k,t[11]=(v*y-f*w-u*M)*k,t[12]=(a*N-o*O-l*S)*k,t[13]=(e*O-n*N+s*S)*k,t[14]=(b*C-m*L-x*M)*k,t[15]=(f*L-v*C+d*M)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,v=a+a,d=r*c,u=r*f,m=r*v,b=o*f,x=o*v,_=a*v,M=l*c,C=l*f,y=l*v,L=n.x,w=n.y,p=n.z;return s[0]=(1-(b+_))*L,s[1]=(u+y)*L,s[2]=(m-C)*L,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(d+_))*w,s[6]=(x+M)*w,s[7]=0,s[8]=(m+C)*p,s[9]=(x-M)*p,s[10]=(1-(d+b))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let c=1/o,f=1/a,v=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=f,ti.elements[5]*=f,ti.elements[6]*=f,ti.elements[8]*=v,ti.elements[9]*=v,ti.elements[10]*=v,e.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Zn,l=!1){let c=this.elements,f=2*r/(e-t),v=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),m,b;if(l)m=r/(o-r),b=o*r/(o-r);else if(a===Zn)m=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===$r)m=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=v,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn,l=!1){let c=this.elements,f=2/(e-t),v=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),m,b;if(l)m=1/(o-r),b=o/(o-r);else if(a===Zn)m=-2/(o-r),b=-(o+r)/(o-r);else if(a===$r)m=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=v,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ml.prototype.isMatrix4=!0;var ke=ml,Zs=new $,ti=new ke,nm=new $(0,0,0),im=new $(1,1,1),$i=new $,Qo=new $,Dn=new $,af=new ke,lf=new Mi,ns=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],v=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-v,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(af,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lf.setFromEuler(this),this.setFromQuaternion(lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sm=0,cf=new $,Js=new Mi,Di=new ke,ta=new $,zr=new $,rm=new $,om=new Mi,hf=new $(1,0,0),uf=new $(0,1,0),ff=new $(0,0,1),df={type:"added"},am={type:"removed"},Ks={type:"childadded",child:null},zc={type:"childremoved",child:null},kc=!0,Gc=!0,On=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new ns,n=new Mi,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new me}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=kc,this.matrixWorldAutoUpdate=Gc,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(hf,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return cf.copy(t).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hf,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(zr,ta,this.up):Di.lookAt(ta,zr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Di),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(df),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(am),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(df),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,om,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let v=l[c];r(t.shapes,v)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),v=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),v.length>0&&(n.shapes=v),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc=t}};On.DEFAULT_UP=new $(0,1,0);var pn=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let x=e.getJointPose(b,n),_=this._getHandJoint(c,b);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let f=c.joints["index-finger-tip"],v=c.joints["thumb-tip"],d=f.position.distanceTo(v.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Kp(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vc(o,r,t+1/3),this.g=Vc(o,r,t),this.b=Vc(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return be.workingToColorSpace(wn.copy(this),t),Math.round(we(wn.r*255,0,255))*65536+Math.round(we(wn.g*255,0,255))*256+Math.round(we(wn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let v=o-a;switch(c=f<=.5?v/(o+a):v/(2-o-a),o){case n:l=(s-r)/v+(s<r?6:0);break;case s:l=(r-n)/v+2;break;case r:l=(n-s)/v+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Fn){be.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(ys),ei.s===0&&(ei.h=ys.h),ys.s===0&&(ys.h=ei.h);let n=Dc(ei.h,ys.h,e),s=Dc(ei.s,ys.s,e),r=Dc(ei.l,ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new xe;xe.NAMES=yd;var ki=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new $,Ui=new $,Hc=new $,Fi=new $,$s=new $,js=new $,pf=new $,Wc=new $,Xc=new $,qc=new $,Yc=new Te,Zc=new Te,Jc=new Te,eo=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Ui.subVectors(n,e),Hc.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(Ui),l=ni.dot(Hc),c=Ui.dot(Ui),f=Ui.dot(Hc),v=o*c-a*a;if(v===0)return r.set(0,0,0),null;let d=1/v,u=(c*l-a*f)*d,m=(o*f-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yc.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),Yc.fromBufferAttribute(t,e),Zc.fromBufferAttribute(t,n),Jc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Ui.subVectors(t,e),ni.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ni.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,n),js.subVectors(r,n),Wc.subVectors(t,n);let l=$s.dot(Wc),c=js.dot(Wc);if(l<=0&&c<=0)return e.copy(n);Xc.subVectors(t,s);let f=$s.dot(Xc),v=js.dot(Xc);if(f>=0&&v<=f)return e.copy(s);let d=l*v-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector($s,o);qc.subVectors(t,r);let u=$s.dot(qc),m=js.dot(qc);if(m>=0&&u<=m)return e.copy(r);let b=u*c-l*m;if(b<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(js,a);let x=f*m-u*v;if(x<=0&&v-f>=0&&u-m>=0)return pf.subVectors(r,s),a=(v-f)/(v-f+(u-m)),e.copy(s).addScaledVector(pf,a);let _=1/(x+b+d);return o=b*_,a=d*_,e.copy(n).addScaledVector($s,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),na.subVectors(this.max,kr),Qs.subVectors(t.a,kr),tr.subVectors(t.b,kr),er.subVectors(t.c,kr),!Kc(cm,Qs,tr,er,na)))return!1;ji.subVectors(tr,Qs),Qi.subVectors(er,tr),Ms.subVectors(Qs,er);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];return Kc(e,Qs,tr,er,na)?(ia.crossVectors(ji,Qi),e=[ia.x,ia.y,ia.z],Kc(e,Qs,tr,er,na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new $,new $,new $,new $,new $,new $,new $,new $],ii=new $,ea=new Si,Qs=new $,tr=new $,er=new $,ji=new $,Qi=new $,Ms=new $,kr=new $,na=new $,ia=new $,Ss=new $,cm=[1,0,0,0,1,0,0,0,1];function Kc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),f=n.dot(Ss);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var cn=new $,sa=new Vt,hm=0,Fe=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=md,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?Gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jp(t,this.array)}};var no=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var io=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},um=new Si,Gr=new $,$c=new $,ri=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):um.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add($c)),this.expandByPoint(Gr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fm=0,Yn=new ke,jc=new On,nr=new $,Un=new Si,Vr=new Si,mi=new $,ra=new $,oa=new $,Ge=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yp(t)?io:no)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return jc.lookAt(t),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,Un.min),oa.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(ra.addVectors(Un.min,Vr.min),oa.addVectors(Un.max,Vr.max),Un.expandByPoint(ra),Un.expandByPoint(oa)):(Un.expandByPoint(Vr.min),Un.expandByPoint(Vr.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)mi.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(t,c),mi.add(nr)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new $,l[N]=new $;let f=new $,v=new $,d=new $,u=new Vt,m=new Vt,b=new Vt,x=new $,_=new $;function M(N,A,O){c[N]=c[A]=c[O]=1,f.fromBufferAttribute(n,N),v.fromBufferAttribute(n,A),d.fromBufferAttribute(n,O),u.fromBufferAttribute(r,N),m.fromBufferAttribute(r,A),b.fromBufferAttribute(r,O),v.sub(f),d.sub(f),m.sub(u),b.sub(u);let D=1/(m.x*b.y-b.x*m.y);isFinite(D)&&(x.copy(v).multiplyScalar(b.y).addScaledVector(d,-m.y).multiplyScalar(D),_.copy(d).multiplyScalar(m.x).addScaledVector(v,-b.x).multiplyScalar(D),a[N].add(x),a[A].add(x),a[O].add(x),l[N].add(_),l[A].add(_),l[O].add(_))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let N=0,A=C.length;N<A;++N){let O=C[N],D=O.start,F=O.count;for(let I=D,k=Math.min(t.count,D+F);I<k;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new $,L=new $,w=new $,p=new $;function S(N){w.fromBufferAttribute(s,N),p.copy(w);let A=a[N];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),L.crossVectors(p,A);let D=L.dot(l[N])<0?-1:1;o.setXYZW(N,y.x,y.y,y.z,D)}for(let N=0,A=n.count;N<A;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,f=new $,v=new $;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),b=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,x),f.subVectors(o,r),v.subVectors(s,r),f.cross(v),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,x),a.add(f),l.add(f),c.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),v.subVectors(s,r),f.cross(v),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,v=a.normalized,d=new c.constructor(l.length*f),u=0,m=0;for(let b=0,x=l.length;b<x;b++){a.isInterleavedBufferAttribute?u=l[b]*a.data.stride+a.offset:u=l[b]*f;for(let _=0;_<f;_++)d[m++]=c[u++]}return new Fe(d,f,v)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,v=c.length;f<v;f++){let d=c[f],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let v=0,d=c.length;v<d;v++){let u=c[v];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],v=r[c];for(let d=0,u=v.length;d<u;d++)f.push(v[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let v=o[c];this.addGroup(v.start,v.count,v.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qc=new $,dm=new $,pm=new me,si=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qc.subVectors(n,e).cross(dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pm.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,is=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=br(),this.name="",this.type="Material",this.blending=_r,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yr,this.blendDst=Mr,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new $,th=new $,aa=new $,la=new $,so=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){th.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),la.copy(this.origin).sub(th);let r=t.distanceTo(e)*.5,o=-this.direction.dot(aa),a=la.dot(this.direction),l=-la.dot(aa),c=la.lengthSq(),f=Math.abs(1-o*o),v,d,u,m;if(f>0)if(v=o*l-a,d=o*a-l,m=r*f,v>=0)if(d>=-m)if(d<=m){let b=1/f;v*=b,d*=b,u=v*(v+o*d+2*a)+d*(o*v+d+2*l)+c}else d=r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;else d=-r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;else d<=-m?(v=Math.max(0,-(-o*r+a)),d=v>0?-r:Math.min(Math.max(-r,-l),r),u=-v*v+d*(d+2*l)+c):d<=m?(v=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(v=Math.max(0,-(o*r+a)),d=v>0?r:Math.min(Math.max(-r,-l),r),u=-v*v+d*(d+2*l)+c);else d=o>0?-r:r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(th).addScaledVector(aa,d),u}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,v=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),v>=0?(a=(t.min.z-d.z)*v,l=(t.max.z-d.z)*v):(a=(t.max.z-d.z)*v,l=(t.min.z-d.z)*v),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,v=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=e.x-o.x,b=e.y-o.y,x=e.z-o.z,_=n.x-o.x,M=n.y-o.y,C=n.z-o.z,y=Math.abs(l),L=Math.abs(c),w=Math.abs(f),p,S,N,A,O,D,F,I,k,V,B,P;if(y>=L&&y>=w?(N=l,D=v,k=m,P=_,l>=0?(p=c,S=f,A=d,O=u,F=b,I=x,V=M,B=C):(p=f,S=c,A=u,O=d,F=x,I=b,V=C,B=M)):L>=w?(N=c,D=d,k=b,P=M,c>=0?(p=f,S=l,A=u,O=v,F=x,I=m,V=C,B=_):(p=l,S=f,A=v,O=u,F=m,I=x,V=_,B=C)):(N=f,D=u,k=x,P=C,f>=0?(p=l,S=c,A=v,O=d,F=m,I=b,V=_,B=M):(p=c,S=l,A=d,O=v,F=b,I=m,V=M,B=_)),N===0)return null;let U=p/N,G=S/N,X=1/N,lt=A-U*D,h=O-G*D,tt=F-U*k,ht=I-G*k,dt=V-U*P,gt=B-G*P,ut=dt*ht-gt*tt,Tt=lt*gt-h*dt,Qt=tt*h-ht*lt;if(s){if(ut<0||Tt<0||Qt<0)return null}else if((ut<0||Tt<0||Qt<0)&&(ut>0||Tt>0||Qt>0))return null;let St=ut+Tt+Qt;if(St===0)return null;let jt=X*(ut*D+Tt*k+Qt*P);return(St>0?jt<0:jt>0)?null:this.at(jt/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mf=new ke,bs=new so,ca=new ri,gf=new $,ha=new $,ua=new $,fa=new $,xf=new $,vf=new $,_f=new $,da=new Vt,pa=new Vt,ma=new Vt,eh=new Te,ga=new Te,yf=new $,xa=new $,he=class extends On{constructor(t=new Ge,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ga.setScalar(0);for(let c=0,f=o.length;c<f;c++){let v=l[c];v!==0&&(eh.fromBufferAttribute(o[c],e),a?ga.addScaledVector(eh,v):ga.addScaledVector(eh.sub(n),v))}n.add(ga)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(ca.containsPoint(bs.origin)===!1&&(bs.intersectSphere(ca,gf)===null||bs.origin.distanceToSquared(gf)>(t.far-t.near)**2))&&(mf.copy(r).invert(),bs.copy(t.ray).applyMatrix4(mf),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,v=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,b=d.length;m<b;m++){let x=d[m],_=o[x.materialIndex],M=Math.max(x.start,u.start),C=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let y=M,L=C;y<L;y+=3){let w=a.getX(y),p=a.getX(y+1),S=a.getX(y+2);s=va(this,_,t,n,c,f,v,w,p,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),b=Math.min(a.count,u.start+u.count);for(let x=m,_=b;x<_;x+=3){let M=a.getX(x),C=a.getX(x+1),y=a.getX(x+2);s=va(this,o,t,n,c,f,v,M,C,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,b=d.length;m<b;m++){let x=d[m],_=o[x.materialIndex],M=Math.max(x.start,u.start),C=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let y=M,L=C;y<L;y+=3){let w=y,p=y+1,S=y+2;s=va(this,_,t,n,c,f,v,w,p,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),b=Math.min(l.count,u.start+u.count);for(let x=m,_=b;x<_;x+=3){let M=x,C=x+1,y=x+2;s=va(this,o,t,n,c,f,v,M,C,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function gm(i,t,e,n,s,r,o,a){let l;if(t.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;xa.copy(a),xa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xa);return c<e.near||c>e.far?null:{distance:c,point:xa.clone(),object:i}}function va(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ha),i.getVertexAttribute("position",l,ua),i.getVertexAttribute("position",c,fa);let f=gm(i,t,e,n,ha,ua,fa,yf);if(f){let v=new $;eo.getBarycoord(yf,ha,ua,fa,v),s&&(i.getVertexAttribute("uv",a,da),i.getVertexAttribute("uv",l,pa),i.getVertexAttribute("uv",c,ma),f.uv=new Vt().addScaledVector(da,v.x).addScaledVector(pa,v.y).addScaledVector(ma,v.z)),r&&(i.getVertexAttribute("uv1",a,da),i.getVertexAttribute("uv1",l,pa),i.getVertexAttribute("uv1",c,ma),f.uv1=new Vt().addScaledVector(da,v.x).addScaledVector(pa,v.y).addScaledVector(ma,v.z)),o&&(i.getVertexAttribute("normal",a,xf),i.getVertexAttribute("normal",l,vf),i.getVertexAttribute("normal",c,_f),f.normal=new $().addScaledVector(xf,v.x).addScaledVector(vf,v.y).addScaledVector(_f,v.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new $,materialIndex:0};eo.getNormal(ha,ua,fa,d.normal),f.face=d,f.barycoord=v}return f}var ro=class extends mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=je,f=je,v,d){super(null,o,a,l,c,f,s,r,v,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new ke,Mf=new ke,_a=[],Sf=new Si,xm=new ke,Hr=new he,Wr=new ri,rs=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Sf.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(Sf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Wr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),Mf.multiplyMatrices(n,ir),Hr.matrixWorld=Mf,Hr.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(s*this.count),s,this.count,yl,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new ri,vm=new Vt(.5,.5),ya=new $,Cs=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],v=r[5],d=r[6],u=r[7],m=r[8],b=r[9],x=r[10],_=r[11],M=r[12],C=r[13],y=r[14],L=r[15];if(s[0].setComponents(c-o,u-f,_-m,L-M).normalize(),s[1].setComponents(c+o,u+f,_+m,L+M).normalize(),s[2].setComponents(c+a,u+v,_+b,L+C).normalize(),s[3].setComponents(c-a,u-v,_-b,L-C).normalize(),n)s[4].setComponents(l,d,x,y).normalize(),s[5].setComponents(c-l,u-d,_-x,L-y).normalize();else if(s[4].setComponents(c-l,u-d,_-x,L-y).normalize(),e===Zn)s[5].setComponents(c+l,u+d,_+x,L+y).normalize();else if(e===$r)s[5].setComponents(l,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=vm.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bf=new ke,Ha=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(bf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wa=class extends is{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xa=new $,qa=new $,wf=new ke,Xr=new so,Ma=new ri,nh=new $,Af=new $,Ya=class extends On{constructor(t=new Ge,e=new Wa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xa.fromBufferAttribute(e,s-1),qa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xa.distanceTo(qa);t.setAttribute("lineDistance",new Le(n,1))}else re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;wf.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(wf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let b=u,x=m-1;b<x;b+=c){let _=f.getX(b),M=f.getX(b+1),C=Sa(this,t,Xr,l,_,M,b);C&&e.push(C)}if(this.isLineLoop){let b=f.getX(m-1),x=f.getX(u),_=Sa(this,t,Xr,l,b,x,m-1);_&&e.push(_)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let b=u,x=m-1;b<x;b+=c){let _=Sa(this,t,Xr,l,b,b+1,b);_&&e.push(_)}if(this.isLineLoop){let b=Sa(this,t,Xr,l,m-1,u,m-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Xa.fromBufferAttribute(a,s),qa.fromBufferAttribute(a,r),e.distanceSqToSegment(Xa,qa,nh,Af)>n)return;nh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nh);if(!(c<t.near||c>t.far))return{distance:c,point:Af.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Tf=new $,Ef=new $,oo=class extends Ya{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Tf.fromBufferAttribute(e,s),Ef.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tf.distanceTo(Ef);t.setAttribute("lineDistance",new Le(n,1))}else re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ao=class extends mn{constructor(t=[],e=Hi,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lo=class extends mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends mn{constructor(t,e,n=ci,s,r,o,a=je,l=je,c,f=_i,v=1){if(f!==_i&&f!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:v};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},co=class extends Gi{constructor(t,e=ci,n=Hi,s,r,o=je,a=je,l,c=_i){let f={width:t,height:t,depth:1},v=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ee=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],v=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(v,2));function m(b,x,_,M,C,y,L,w,p,S,N){let A=y/p,O=L/S,D=y/2,F=L/2,I=w/2,k=p+1,V=S+1,B=0,P=0,U=new $;for(let G=0;G<V;G++){let X=G*O-F;for(let lt=0;lt<k;lt++){let h=lt*A-D;U[b]=h*M,U[x]=X*C,U[_]=I,c.push(U.x,U.y,U.z),U[b]=0,U[x]=0,U[_]=w>0?1:-1,f.push(U.x,U.y,U.z),v.push(lt/p),v.push(1-G/S),B+=1}}for(let G=0;G<S;G++)for(let X=0;X<p;X++){let lt=d+X+k*G,h=d+X+k*(G+1),tt=d+(X+1)+k*(G+1),ht=d+(X+1)+k*G;l.push(lt,h,ht),l.push(h,tt,ht),P+=6}a.addGroup(u,P,N),u+=P,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fr=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,f=new Vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let v=0,d=3;v<=e;v++,d+=3){let u=n+v/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let v=1;v<=e;v++)r.push(v,v+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},In=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],v=[],d=[],u=[],m=0,b=[],x=n/2,_=0;M(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new Le(v,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function M(){let y=new $,L=new $,w=0,p=(e-t)/n;for(let S=0;S<=r;S++){let N=[],A=S/r,O=A*(e-t)+t;for(let D=0;D<=s;D++){let F=D/s,I=F*l+a,k=Math.sin(I),V=Math.cos(I);L.x=O*k,L.y=-A*n+x,L.z=O*V,v.push(L.x,L.y,L.z),y.set(k,p,V).normalize(),d.push(y.x,y.y,y.z),u.push(F,1-A),N.push(m++)}b.push(N)}for(let S=0;S<s;S++)for(let N=0;N<r;N++){let A=b[N][S],O=b[N+1][S],D=b[N+1][S+1],F=b[N][S+1];(t>0||N!==0)&&(f.push(A,O,F),w+=3),(e>0||N!==r-1)&&(f.push(O,D,F),w+=3)}c.addGroup(_,w,0),_+=w}function C(y){let L=m,w=new Vt,p=new $,S=0,N=y===!0?t:e,A=y===!0?1:-1;for(let D=1;D<=s;D++)v.push(0,x*A,0),d.push(0,A,0),u.push(.5,.5),m++;let O=m;for(let D=0;D<=s;D++){let I=D/s*l+a,k=Math.cos(I),V=Math.sin(I);p.x=N*V,p.y=x*A,p.z=N*k,v.push(p.x,p.y,p.z),d.push(0,A,0),w.x=k*.5+.5,w.y=V*.5*A+.5,u.push(w.x,w.y),m++}for(let D=0;D<s;D++){let F=L+D,I=O+D;y===!0?f.push(I,I+1,F):f.push(I+1,I,F),S+=3}c.addGroup(_,S,y===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Za=class i extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let C=new $,y=new $,L=new $;for(let w=0;w<e.length;w+=3)u(e[w+0],C),u(e[w+1],y),u(e[w+2],L),l(C,y,L,M)}function l(M,C,y,L){let w=L+1,p=[];for(let S=0;S<=w;S++){p[S]=[];let N=M.clone().lerp(y,S/w),A=C.clone().lerp(y,S/w),O=w-S;for(let D=0;D<=O;D++)D===0&&S===w?p[S][D]=N:p[S][D]=N.clone().lerp(A,D/O)}for(let S=0;S<w;S++)for(let N=0;N<2*(w-S)-1;N++){let A=Math.floor(N/2);N%2===0?(d(p[S][A+1]),d(p[S+1][A]),d(p[S][A])):(d(p[S][A+1]),d(p[S+1][A+1]),d(p[S+1][A]))}}function c(M){let C=new $;for(let y=0;y<r.length;y+=3)C.x=r[y+0],C.y=r[y+1],C.z=r[y+2],C.normalize().multiplyScalar(M),r[y+0]=C.x,r[y+1]=C.y,r[y+2]=C.z}function f(){let M=new $;for(let C=0;C<r.length;C+=3){M.x=r[C+0],M.y=r[C+1],M.z=r[C+2];let y=x(M)/2/Math.PI+.5,L=_(M)/Math.PI+.5;o.push(y,1-L)}m(),v()}function v(){for(let M=0;M<o.length;M+=6){let C=o[M+0],y=o[M+2],L=o[M+4],w=Math.max(C,y,L),p=Math.min(C,y,L);w>.9&&p<.1&&(C<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,C){let y=M*3;C.x=t[y+0],C.y=t[y+1],C.z=t[y+2]}function m(){let M=new $,C=new $,y=new $,L=new $,w=new Vt,p=new Vt,S=new Vt;for(let N=0,A=0;N<r.length;N+=9,A+=6){M.set(r[N+0],r[N+1],r[N+2]),C.set(r[N+3],r[N+4],r[N+5]),y.set(r[N+6],r[N+7],r[N+8]),w.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),L.copy(M).add(C).add(y).divideScalar(3);let O=x(L);b(w,A+0,M,O),b(p,A+2,C,O),b(S,A+4,y,O)}}function b(M,C,y,L){L<0&&M.x===1&&(o[C]=M.x-1),y.x===0&&y.z===0&&(o[C]=L/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Vt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],o=[],a=new $,l=new ke;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),v=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),v<=c&&(c=v,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(we(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(we(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),v=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*f-u*v+this.aX,c=d*v+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ja=class extends dr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,v){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+v)+(l-a)/v;d*=f,u*=f,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Cf=new $,Rf=new $,ih=new Vh,sh=new Vh,rh=new Vh,Ka=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Rf.subVectors(s[0],s[1]).add(s[0]),c=Rf);let v=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Cf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Cf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(v),u),b=Math.pow(v.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u);b<1e-4&&(b=1),m<1e-4&&(m=b),x<1e-4&&(x=b),ih.initNonuniformCatmullRom(c.x,v.x,d.x,f.x,m,b,x),sh.initNonuniformCatmullRom(c.y,v.y,d.y,f.y,m,b,x),rh.initNonuniformCatmullRom(c.z,v.z,d.z,f.z,m,b,x)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,v.x,d.x,f.x,this.tension),sh.initCatmullRom(c.y,v.y,d.y,f.y,this.tension),rh.initCatmullRom(c.z,v.z,d.z,f.z,this.tension));return n.set(ih.calc(l),sh.calc(l),rh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function _m(i,t){let e=1-i;return e*e*t}function ym(i,t){return 2*(1-i)*i*t}function Mm(i,t){return i*i*t}function Yr(i,t,e,n){return _m(i,t)+ym(i,e)+Mm(i,n)}function Sm(i,t){let e=1-i;return e*e*e*t}function bm(i,t){let e=1-i;return 3*e*e*i*t}function wm(i,t){return 3*(1-i)*i*i*t}function Am(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return Sm(i,t)+bm(i,e)+wm(i,n)+Am(i,s)}var uo=class extends Bn{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$a=class extends Bn{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y),Zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends Bn{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Bn{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Bn{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends Bn{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y),Yr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],v=s[o>s.length-3?s.length-1:o+2];return n.set(Pf(a,l.x,c.x,f.x,v.x),Pf(a,l.y,c.y,f.y,v.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}},If=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Ka,CubicBezierCurve:uo,CubicBezierCurve3:$a,EllipseCurve:dr,LineCurve:fo,LineCurve3:ja,QuadraticBezierCurve:po,QuadraticBezierCurve3:Qa,SplineCurve:mo}),tl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new If[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new If[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},go=class extends tl{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fo(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new po(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new uo(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s),new Vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new dr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let v=c.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rs=class extends go{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}};function Tm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Md(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Im(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let f=a,v=l;for(let d=e;d<s;d+=e){let u=i[d],m=i[d+1];u<a&&(a=u),m<l&&(l=m),u>f&&(f=u),m>v&&(v=m)}c=Math.max(f-a,v-l),c=c!==0?32767/c:0}return xo(r,o,e,a,l,c,0),o}function Md(i,t,e,n,s){let r;if(s===Vm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Lf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Lf(o/n|0,i[o],i[o+1],r);return r&&pr(r,r.next)&&(_o(r),r=r.next),r}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pr(e,e.next)||$e(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Fm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Cm(i,n,s,r):Em(i)){t.push(l.i,i.i,c.i),_o(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Rm(Ps(i),t),xo(i,t,e,n,s,r,2)):o===2&&Pm(i,t,e,n,s,r):xo(Ps(i),t,e,n,s,r,1);break}}}function Em(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),v=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=d&&m.y>=v&&m.y<=u&&qr(s,a,r,l,o,c,m.x,m.y)&&$e(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cm(i,t,e,n){let s=i.prev,r=i,o=i.next;if($e(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,v=r.y,d=o.y,u=Math.min(a,l,c),m=Math.min(f,v,d),b=Math.max(a,l,c),x=Math.max(f,v,d),_=hh(u,m,t,e,n),M=hh(b,x,t,e,n),C=i.prevZ,y=i.nextZ;for(;C&&C.z>=_&&y&&y.z<=M;){if(C.x>=u&&C.x<=b&&C.y>=m&&C.y<=x&&C!==s&&C!==o&&qr(a,f,l,v,c,d,C.x,C.y)&&$e(C.prev,C,C.next)>=0||(C=C.prevZ,y.x>=u&&y.x<=b&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&qr(a,f,l,v,c,d,y.x,y.y)&&$e(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;C&&C.z>=_;){if(C.x>=u&&C.x<=b&&C.y>=m&&C.y<=x&&C!==s&&C!==o&&qr(a,f,l,v,c,d,C.x,C.y)&&$e(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;y&&y.z<=M;){if(y.x>=u&&y.x<=b&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&qr(a,f,l,v,c,d,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Rm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!pr(n,s)&&bd(n,e,e.next,s)&&vo(n,s)&&vo(s,n)&&(t.push(n.i,e.i,s.i),_o(e),_o(e.next),e=i=s),e=e.next}while(e!==i);return Ps(e)}function Pm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zm(o,a)){let l=wd(o,a);o=Ps(o,o.next),l=Ps(l,l.next),xo(o,t,e,n,s,r,0),xo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Im(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Md(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bm(c))}s.sort(Lm);for(let r=0;r<s.length;r++)e=Nm(s[r],e);return e}function Lm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Nm(i,t){let e=Dm(i,t);if(!e)return t;let n=wd(e,i);return Ps(n,n.next),Ps(e,e.next)}function Dm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(pr(i,e))return e;do{if(pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let v=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(v<=n&&v>r&&(r=v,o=e.x<e.next.x?e:e.next,v===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Sd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let v=Math.abs(s-e.y)/(n-e.x);vo(e,i)&&(v<f||v===f&&(e.x>o.x||e.x===o.x&&Um(o,e)))&&(o=e,f=v)}e=e.next}while(e!==a);return o}function Um(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function Fm(i,t,e,n){let s=i;do s.z===0&&(s.z=hh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Om(s)}function Om(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function hh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Sd(i,t,e,n,s,r,o,a)}function zm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!km(i,t)&&(vo(i,t)&&vo(t,i)&&Gm(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||pr(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pr(i,t){return i.x===t.x&&i.y===t.y}function bd(i,t,e,n){let s=wa($e(i,t,e)),r=wa($e(i,t,n)),o=wa($e(e,n,i)),a=wa($e(e,n,t));return!!(s!==r&&o!==a||s===0&&ba(i,e,t)||r===0&&ba(i,n,t)||o===0&&ba(e,i,n)||a===0&&ba(e,t,n))}function ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wa(i){return i>0?1:i<0?-1:0}function km(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vo(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function Gm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wd(i,t){let e=uh(i.i,i.x,i.y),n=uh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lf(i,t,e,n){let s=uh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fh=class{static triangulate(t,e,n=2){return Tm(t,e,n)}},lr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nf(t),Df(n,t);let o=t.length;e.forEach(Nf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Df(n,e[l]);let a=fh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Df(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Is=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ai=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,v=t/a,d=e/l,u=[],m=[],b=[],x=[];for(let _=0;_<f;_++){let M=_*d-o;for(let C=0;C<c;C++){let y=C*v-r;m.push(y,-M,0),b.push(0,0,1),x.push(C/a),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<a;M++){let C=M+c*_,y=M+c*(_+1),L=M+1+c*(_+1),w=M+1+c*_;u.push(C,y,w),u.push(y,L,w)}this.setIndex(u),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(b,3)),this.setAttribute("uv",new Le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mr=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],v=t,d=(e-t)/s,u=new $,m=new Vt;for(let b=0;b<=s;b++){for(let x=0;x<=n;x++){let _=r+x/n*o;u.x=v*Math.cos(_),u.y=v*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,f.push(m.x,m.y)}v+=d}for(let b=0;b<s;b++){let x=b*(n+1);for(let _=0;_<n;_++){let M=_+x,C=M,y=M+n+1,L=M+n+2,w=M+1;a.push(C,y,w),a.push(y,L,w)}}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gr=class i extends Ge{constructor(t=new Rs([new Vt(0,.5),new Vt(-.5,-.5),new Vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(o,2));function c(f){let v=s.length/3,d=f.extractPoints(e),u=d.shape,m=d.holes;lr.isClockWise(u)===!1&&(u=u.reverse());for(let x=0,_=m.length;x<_;x++){let M=m[x];lr.isClockWise(M)===!0&&(m[x]=M.reverse())}let b=lr.triangulateShape(u,m);for(let x=0,_=m.length;x<_;x++){let M=m[x];u=u.concat(M)}for(let x=0,_=u.length;x<_;x++){let M=u[x];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let x=0,_=b.length;x<_;x++){let M=b[x],C=M[0]+v,y=M[1]+v,L=M[2]+v;n.push(C,y,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Hm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Hm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var os=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],v=new $,d=new $,u=[],m=[],b=[],x=[];for(let _=0;_<=n;_++){let M=[],C=_/n,y=o+C*a,L=t*Math.cos(y),w=Math.sqrt(t*t-L*L),p=0;_===0&&o===0?p=.5/e:_===n&&l===Math.PI&&(p=-.5/e);for(let S=0;S<=e;S++){let N=S/e,A=s+N*r;v.x=-w*Math.cos(A),v.y=L,v.z=w*Math.sin(A),m.push(v.x,v.y,v.z),d.copy(v).normalize(),b.push(d.x,d.y,d.z),x.push(N+p,1-C),M.push(c++)}f.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let C=f[_][M+1],y=f[_][M],L=f[_+1][M],w=f[_+1][M+1];(_!==0||o>0)&&u.push(C,y,w),(_!==n-1||l<Math.PI)&&u.push(y,L,w)}this.setIndex(u),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(b,3)),this.setAttribute("uv",new Le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uf(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Uf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Ad={clone:Ds,merge:An},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},el=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nl=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=t,a=2*e-n;break;case ch:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:o=t,l=2*n-e;break;case ch:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,v=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),b=m*m,x=b*m,_=-d*x+2*d*b-d*m,M=(1+d)*x+(-1.5-2*d)*b+(-.5+d)*m+1,C=(-1-u)*x+(1.5+u)*b+.5*m,y=u*x-u*b;for(let L=0;L!==a;++L)r[L]=_*o[f+L]+M*o[c+L]+C*o[l+L]+y*o[v+L];return r}},rl=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),v=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*v+o[l+d]*f;return r}},ol=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends as{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,v=this.outTangents;if(!f||!v){let m=(n-e)/(s-e),b=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*b+o[l+x]*m;return r}let d=a*2,u=t-1;for(let m=0;m!==a;++m){let b=o[c+m],x=o[l+m],_=u*d+m*2,M=v[_],C=v[_+1],y=t*d+m*2,L=f[y],w=f[y+1],p=Zm(n,e,M,L,s);r[m]=Td(p,b,C,w,x)}return r}};function Td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ym(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Zm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Td(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ym(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Aa(t.settings)&&(n.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Aa(this.settings)&&(Ff(this.settings.inTangents,t),Ff(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Aa(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Jp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let v=a*n,d=v-n,u=v+n;for(let m=0;m!==n;++m){let b=e[v+m];if(b!==e[d+m]||b!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let v=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[v+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ff(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ba;var ls=class extends zn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Jr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)Mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},yo=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends zn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Jr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="vector";var fl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,v){return c.push(f,v),this},this.removeHandler=function(f){let v=c.indexOf(f);return v!==-1&&c.splice(v,2),this},this.getHandler=function(f){for(let v=0,d=c.length;v<d;v+=2){let u=c[v],m=c[v+1];if(u.global&&(u.lastIndex=0),u.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new fl,dl=class{constructor(t){this.manager=t!==void 0?t:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=new $,Ea=new Mi,gi=new $,Mo=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ta,Ea,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ta,Ea,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new $,Bf=new Vt,zf=new Vt,Pn=class extends Mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Bf,zf),e.subVectors(zf,Bf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vi=class extends Mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var rr=-90,or=1,xr=class extends On{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new Pn(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new Pn(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new Pn(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new Pn(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new Pn(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,v=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(v,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pl=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wh="\\[\\]\\.:\\/",Jm=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",Km="[^"+Wh.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",Xh),jm=/(WCOD+)?/.source.replace("WCOD",Km),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),e0=new RegExp("^"+$m+jm+Qm+t0+"$"),n0=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],dh=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(t){let e=e0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);n0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(e.objectIndex)||Ca.includes(s)||Ca.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=dh;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u1=new Float32Array(1);var $h=class $h{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};$h.prototype.isMatrix2=!0;var ph=$h;function qh(i,t,e,n){let s=i0(n);switch(e){case Nh:return i*t;case yl:return i*t/s.components*s.byteLength;case Ml:return i*t/s.components*s.byteLength;case us:return i*t*2/s.components*s.byteLength;case Sl:return i*t*2/s.components*s.byteLength;case Dh:return i*t*3/s.components*s.byteLength;case hi:return i*t*4/s.components*s.byteLength;case bl:return i*t*4/s.components*s.byteLength;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case El:return Math.max(i,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Cl:case Rl:case Il:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Lo:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case No:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i0(i){switch(i){case kn:case Rh:return{byteLength:1,components:1};case Sr:case Ph:case Vn:return{byteLength:2,components:1};case vl:case _l:return{byteLength:2,components:4};case ci:case xl:case Gn:return{byteLength:4,components:1};case Ih:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function r0(i){let t=new WeakMap;function e(l,c){let f=l.array,v=l.usage,d=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,v),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let v=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,v);else{d.sort(s);let u=0;for(let m=1;m<d.length;m++){let b=d[u],x=d[m];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++u,d[u]=x)}d.length=u+1;for(let m=0,b=d.length;m<b;m++){let x=d[m];i.bufferSubData(f,x.start*v.BYTES_PER_ELEMENT,v,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let v=t.get(l);(!v||v.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ANISOTROPY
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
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
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Rx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:_0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:w0,color_fragment:A0,color_pars_fragment:T0,color_pars_vertex:E0,color_vertex:C0,common:R0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:N0,emissivemap_pars_fragment:D0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:$0,envmap_vertex:G0,fog_vertex:V0,fog_pars_vertex:H0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:K0,lights_toon_fragment:j0,lights_toon_pars_fragment:Q0,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:og,lightprobes_pars_fragment:ag,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:fg,map_pars_fragment:dg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:vg,morphcolor_vertex:_g,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:bg,normal_fragment_maps:wg,normal_pars_fragment:Ag,normal_pars_vertex:Tg,normal_vertex:Eg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Lg,opaque_fragment:Ng,packing:Dg,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:Jg,specularmap_pars_fragment:Kg,tonemapping_fragment:$g,tonemapping_pars_fragment:jg,transmission_fragment:Qg,transmission_pars_fragment:tx,uv_pars_fragment:ex,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ox,backgroundCube_vert:ax,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:fx,distance_vert:dx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:vx,meshbasic_vert:_x,meshbasic_frag:yx,meshlambert_vert:Mx,meshlambert_frag:Sx,meshmatcap_vert:bx,meshmatcap_frag:wx,meshnormal_vert:Ax,meshnormal_frag:Tx,meshphong_vert:Ex,meshphong_frag:Cx,meshphysical_vert:Rx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Lx,points_vert:Nx,points_frag:Dx,shadow_vert:Ux,shadow_frag:Fx,sprite_vert:Ox,sprite_frag:Bx},Fo=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Jn});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===li&&(e.minFilter=Qe),new xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new he(new Ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Hi||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(i,t,e){return new Fo(i,{minFilter:li,generateMipmaps:t,type:Vn,colorSpace:Es,depthBuffer:e})}function Ar(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:xn,blending:Jn,depthTest:!1,depthWrite:!1})}function Cd(i){return Ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(i){return Ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zx=256,Pd=256,kx=512,tu=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(tc(6/r),16),zx),a=Math.min(2*o,Pd),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=sc(o,!1,!1),n.texture.minFilter=Qe);let v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gx());let d=this._blurMaterial.uniforms;return d.envMap.value=v.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(v.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hi||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tc(s),Pd),kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gx(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Ei={basic:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:An([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:An([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new xe(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:An([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:An([zt.points,zt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:An([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:An([zt.common,zt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:An([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:An([zt.sprite,zt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:An([zt.common,zt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:An([zt.lights,zt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Ei.physical={uniforms:An([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var ec={r:0,b:0,g:0},Vx=new ke,Kd=new me;Kd.set(-1,0,0,0,1,0,0,0,1);function Hx(i,t,e,n,s,r){let o=new xe(0),a=s===!0?0:1,l,c,f=null,v=0,d=null,u=new WeakMap,m=null;function b(L){let w=L.isScene===!0?L.background:null;if(w&&w.isTexture){let p=w.mapping;(p===Hi||p===hs||p===To||p===Eo)&&L.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=x(L):w=t.get(w)}return w}function x(L){let w=L.background,p=u.get(L);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(L,p));let S=L.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==S){let N=w.image;if(!(N&&(w.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;m===null&&(m=new tu(i)),p.renderTarget=m.fromTexture(w,S,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function _(L){let w=!1,p=b(L);p===null?C(o,a):p&&p.isColor&&(C(p,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(L,w){let p=b(w);p&&p.isCubeTexture?(c===void 0&&(c=new he(new Ee(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Ds(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,N,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kd),c.material.toneMapped=be.getTransfer(p.colorSpace)!==De,(f!==p||v!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=p,v=p.version,d=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new he(new ai(2,2),new Ne({name:"BackgroundMaterial",uniforms:Ds(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=be.getTransfer(p.colorSpace)!==De,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||v!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=p,v=p.version,d=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function C(L,w){L.getRGB(ec,Hh(i)),e.buffers.color.setClear(ec.r,ec.g,ec.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(L,w=1){o.set(L),a=w,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(L){a=L,C(o,a)},render:_,addToRenderList:M,dispose:y}}function Wx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(O,D,F,I,k){let V=!1,B=v(O,I,F,D);r!==B&&(r=B,c(r.object)),V=u(O,I,F,k),V&&m(O,I,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(O,D,F,I),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function f(O){return i.deleteVertexArray(O)}function v(O,D,F,I){let k=I.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let B=O.isInstancedMesh===!0?O.id:0,P=V[B];P===void 0&&(P={},V[B]=P);let U=P[F.id];U===void 0&&(U={},P[F.id]=U);let G=U[k];return G===void 0&&(G=d(l()),U[k]=G),G}function d(O){let D=[],F=[],I=[];for(let k=0;k<e;k++)D[k]=0,F[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:I,object:O,attributes:{},index:null}}function u(O,D,F,I){let k=r.attributes,V=D.attributes,B=0,P=F.getAttributes();for(let U in P)if(P[U].location>=0){let X=k[U],lt=V[U];if(lt===void 0&&(U==="instanceMatrix"&&O.instanceMatrix&&(lt=O.instanceMatrix),U==="instanceColor"&&O.instanceColor&&(lt=O.instanceColor)),X===void 0||X.attribute!==lt||lt&&X.data!==lt.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function m(O,D,F,I){let k={},V=D.attributes,B=0,P=F.getAttributes();for(let U in P)if(P[U].location>=0){let X=V[U];X===void 0&&(U==="instanceMatrix"&&O.instanceMatrix&&(X=O.instanceMatrix),U==="instanceColor"&&O.instanceColor&&(X=O.instanceColor));let lt={};lt.attribute=X,X&&X.data&&(lt.data=X.data),k[U]=lt,B++}r.attributes=k,r.attributesNum=B,r.index=I}function b(){let O=r.newAttributes;for(let D=0,F=O.length;D<F;D++)O[D]=0}function x(O){_(O,0)}function _(O,D){let F=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;F[O]=1,I[O]===0&&(i.enableVertexAttribArray(O),I[O]=1),k[O]!==D&&(i.vertexAttribDivisor(O,D),k[O]=D)}function M(){let O=r.newAttributes,D=r.enabledAttributes;for(let F=0,I=D.length;F<I;F++)D[F]!==O[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function C(O,D,F,I,k,V,B){B===!0?i.vertexAttribIPointer(O,D,F,k,V):i.vertexAttribPointer(O,D,F,I,k,V)}function y(O,D,F,I){b();let k=I.attributes,V=F.getAttributes(),B=D.defaultAttributeValues;for(let P in V){let U=V[P];if(U.location>=0){let G=k[P];if(G===void 0&&(P==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),P==="instanceColor"&&O.instanceColor&&(G=O.instanceColor)),G!==void 0){let X=G.normalized,lt=G.itemSize,h=t.get(G);if(h===void 0)continue;let tt=h.buffer,ht=h.type,dt=h.bytesPerElement,gt=ht===i.INT||ht===i.UNSIGNED_INT||G.gpuType===xl;if(G.isInterleavedBufferAttribute){let ut=G.data,Tt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Qt=G.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let St=0;St<U.locationSize;St++)_(U.location+St,ut.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let St=0;St<U.locationSize;St++)x(U.location+St);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let St=0;St<U.locationSize;St++)C(U.location+St,lt/U.locationSize,ht,X,Tt*dt,(Qt+lt/U.locationSize*St)*dt,gt)}else{if(G.isInstancedBufferAttribute){for(let ut=0;ut<U.locationSize;ut++)_(U.location+ut,G.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ut=0;ut<U.locationSize;ut++)x(U.location+ut);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let ut=0;ut<U.locationSize;ut++)C(U.location+ut,lt/U.locationSize,ht,X,lt*dt,lt/U.locationSize*ut*dt,gt)}}else if(B!==void 0){let X=B[P];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}M()}function L(){N();for(let O in n){let D=n[O];for(let F in D){let I=D[F];for(let k in I){let V=I[k];for(let B in V)f(V[B].object),delete V[B];delete I[k]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let D=n[O.id];for(let F in D){let I=D[F];for(let k in I){let V=I[k];for(let B in V)f(V[B].object),delete V[B];delete I[k]}}delete n[O.id]}function p(O){for(let D in n){let F=n[D];for(let I in F){let k=F[I];if(k[O.id]===void 0)continue;let V=k[O.id];for(let B in V)f(V[B].object),delete V[B];delete k[O.id]}}}function S(O){for(let D in n){let F=n[D],I=O.isInstancedMesh===!0?O.id:0,k=F[I];if(k!==void 0){for(let V in k){let B=k[V];for(let P in B)f(B[P].object),delete B[P];delete k[V]}delete F[I],Object.keys(F).length===0&&delete n[D]}}}function N(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:x,disableUnusedAttributes:M}}function Xx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let u=0;u<f;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==hi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let S=p===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==kn&&p!==Gn&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(re("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:v,maxTextures:u,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:y,maxSamples:L,samples:w}}function Yx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,d){let u=v.length!==0||d||n!==0||s;return s=d,n=v.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,d){e=f(v,d,0)},this.setState=function(v,d,u){let m=v.clippingPlanes,b=v.clipIntersection,x=v.clipShadows,_=i.get(v);if(!s||m===null||m.length===0||r&&!x)r?f(null):c();else{let M=r?0:n,C=M*4,y=_.clippingState||null;l.value=y,y=f(m,d,C,u);for(let L=0;L!==C;++L)y[L]=e[L];_.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(v,d,u,m){let b=v!==null?v.length:0,x=null;if(b!==0){if(x=l.value,m!==!0||x===null){let _=u+b*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<_)&&(x=new Float32Array(_));for(let C=0,y=u;C!==b;++C,y+=4)o.copy(v[C]).applyMatrix4(M,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,x}}var Id=256,Zx=3,Jx=20,$d=256,jd=16,Kx=3,$x=new $,jx=new xe,rc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=$x}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let v=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(jx));let x=new xr(n,s,f);return x.position.copy(a),x.update(l,t),l.autoClear=v,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=b,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Id,tc(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===hs?this._setSize(t.image.length===0?Id:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-Zx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qx(),this._integrationMaterial=tv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Kx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/($d*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ev());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Qx(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$d}u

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
	`)}function tv(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jd}},`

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
	`)}function ev(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jx}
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
	`)}function nv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===To||u===Eo)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let b=new Fo(m.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===To||u===Eo,b=u===Hi||u===hs;if(m||b){let x=e.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new rc(i)),x=m?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let M=d.image;return m&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new rc(i)),x=m?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",f),x.texture):null}}}return d}function a(d,u){return u===To?d.mapping=Hi:u===Eo&&(d.mapping=hs),d}function l(d){let u=0,m=6;for(let b=0;b<m;b++)d[b]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(d){let u=d.target;u.removeEventListener("dispose",f);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function iv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function sv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let b=r.get(m);b&&(t.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function f(m){let b=m.attributes;for(let x in b)t.update(b[x],i.ARRAY_BUFFER)}function v(m){let b=m.index,x=m.attributes.position,_=0;if(x===void 0)return;let M=b!==null?b.count:x.count-1,C=x.count>=65535?io:no,y=new C(Math.ceil(M/3)*6,1),L=y.array;if(b!==null){let p=b.array;_=b.version;for(let S=0,N=0;S<M;S+=3){let A=p[S+0],O=p[S+1],D=p[S+2];L[N++]=A,L[N++]=O,L[N++]=O,L[N++]=D,L[N++]=D,L[N++]=A}}else{_=x.version;for(let p=0,S=0;p<M;p+=3){let N=p+0,A=p+1,O=p+2;L[S++]=N,L[S++]=A,L[S++]=A,L[S++]=O,L[S++]=O,L[S++]=N}}y.version=_;let w=r.get(m);w&&t.remove(w),r.set(m,y)}function d(m){let b=r.get(m);if(b){let x=m.index;x!==null&&b.version<x.version&&v(m)}else v(m);return r.get(m)}function u(){for(let m in s){let b=s[m].deref();b!==void 0&&l(b)}}return{get:c,update:f,getWireframeAttribute:d,dispose:u}}function rv(i,t,e){let n;function s(v){n=v}let r,o;function a(v){r=v.type,o=v.bytesPerElement}function l(v,d){i.drawElements(n,d,r,v*o),e.update(d,n,1)}function c(v,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,v*o,u),e.update(d,n,u))}function f(v,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,v,0,u);let b=0;for(let x=0;x<u;x++)b+=d[x];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function ov(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function av(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,v=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==v){let N=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],C=0;u===!0&&(C=1),m===!0&&(C=2),b===!0&&(C=3);let y=a.attributes.position.count*C,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*L*4*v),p=new Qr(w,y,L,v);p.type=Gn,p.needsUpdate=!0;let S=C*4;for(let A=0;A<v;A++){let O=x[A],D=_[A],F=M[A],I=y*L*4*A;for(let k=0;k<O.count;k++){let V=k*S;u===!0&&(s.fromBufferAttribute(O,k),w[I+V+0]=s.x,w[I+V+1]=s.y,w[I+V+2]=s.z,w[I+V+3]=0),m===!0&&(s.fromBufferAttribute(D,k),w[I+V+4]=s.x,w[I+V+5]=s.y,w[I+V+6]=s.z,w[I+V+7]=0),b===!0&&(s.fromBufferAttribute(F,k),w[I+V+8]=s.x,w[I+V+9]=s.y,w[I+V+10]=s.z,w[I+V+11]=F.itemSize===4?s.w:1)}}d={count:v,texture:p,size:new Vt(y,L)},n.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let b=0;b<c.length;b++)u+=c[b];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function lv(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,v=c.geometry,d=t.get(c,v);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var cv={[yh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function hv(i,t,e,n,s,r){let o=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new Ge;f.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Le([0,2,0,0,2,0],2));let v=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new he(f,v),u=new Vi(-1,1,1,-1,0,1),m=null,b=null,x=!1,_,M=null,C=[],y=!1,L=performance.now();this.setSize=function(w,p){o.setSize(w,p),a!==null&&a.setSize(w,p),l!==null&&l.setSize(w,p);for(let S=0;S<C.length;S++){let N=C[S];N.setSize&&N.setSize(w,p)}},this.setEffects=function(w){C=w,y=C.length>0&&C[0].isRenderPass===!0;let p=o.width,S=o.height;C.length>0&&a===null&&(a=new gn(p,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(p,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&C.some(A=>A.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&c===null&&(c=new Gi(p,S),r===!0&&(c.format=Ai,c.type=Ns)),o.dispose(),o.depthTexture=N?c:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let A=0;A<C.length;A++){let O=C[A];O.setSize&&O.setSize(p,S),N&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,p){if(x||w.toneMapping===wi&&C.length===0)return!1;if(M=p,p!==null){let S=p.width,N=p.height;(o.width!==S||o.height!==N)&&this.setSize(S,N)}return y===!1&&w.setRenderTarget(o),_=w.toneMapping,w.toneMapping=wi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=_,x=!0;let p=performance.now(),S=(p-L)/1e3;L=p;let N=o,A=a;for(let O=0;O<C.length;O++){let D=C[O];D.enabled!==!1&&(D.render(w,A,N,S),D.needsSwap!==!1&&(N=A,A=A===a?l:a))}if(m!==w.outputColorSpace||b!==w.toneMapping){m=w.outputColorSpace,b=w.toneMapping,v.defines={},be.getTransfer(m)===De&&(v.defines.SRGB_TRANSFER="");let O=cv[b];O&&(v.defines[O]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(M),w.render(d,u),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),v.dispose()}}var Qd=new mn,tp=new Gi(1,1),ep=new co(1),np=new Qr,ip=new Va,sp=new ao,Ld=[],Nd=[],Dd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ld[s];if(r===void 0&&(r=new Float32Array(s),Ld[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),un(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),un(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Dd.set(n),i.uniformMatrix4fv(this.addr,!1,Dd),un(e,n)}}function vv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function lc(i){return i.version===0&&(i.compareFunction=Bh,i.needsUpdate=!0),i}function Tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(tp):r=Qd,e.setTexture2D(t||r,s)}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ip,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(ep):r=sp,e.setTextureCube(t||r,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||np,s)}function Pv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return vv;case 35667:case 35671:return _v;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:return Sv;case 36294:return bv;case 36295:return wv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Rv}}function Iv(i,t){i.uniform1fv(this.addr,t)}function Lv(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Nv(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function Dv(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function Uv(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fv(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ov(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bv(i,t){i.uniform1iv(this.addr,t)}function zv(i,t){i.uniform2iv(this.addr,t)}function kv(i,t){i.uniform3iv(this.addr,t)}function Gv(i,t){i.uniform4iv(this.addr,t)}function Vv(i,t){i.uniform1uiv(this.addr,t)}function Hv(i,t){i.uniform2uiv(this.addr,t)}function Wv(i,t){i.uniform3uiv(this.addr,t)}function Xv(i,t){i.uniform4uiv(this.addr,t)}function qv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=lc(tp):o=Qd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Yv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ip,r[o])}function Zv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lc(ep):o=sp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Jv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||np,r[o])}function Kv(i){switch(i){case 5126:return Iv;case 35664:return Lv;case 35665:return Nv;case 35666:return Dv;case 35674:return Uv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return kv;case 35669:case 35673:return Gv;case 5125:return Vv;case 36294:return Hv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Jv}}var eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pv(e.type)}},nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kv(e.type)}},iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},jh=/(\w+)(\])?(\[|\.)?/g;function Od(i,t){i.seq.push(t),i.map[t.id]=t}function $v(i,t,e){let n=i.name,s=n.length;for(jh.lastIndex=0;;){let r=jh.exec(n),o=jh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Od(e,c===void 0?new eu(a,i,t):new nu(a,i,t));break}else{let v=e.map[a];v===void 0&&(v=new iu(a),Od(e,v)),e=v}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);$v(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Bd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jv=37297,Qv=0;function t_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zd=new me;function e_(i){be._getMatrix(zd,be.workingColorSpace,i);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+t_(i.getShaderSource(t),a)}else return r}function n_(i,t){let e=e_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i_={[yh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[bh]:"ACESFilmic",[Ah]:"AgX",[Th]:"Neutral",[wh]:"Custom"};function s_(i,t){let e=i_[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new $;function r_(){be.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function a_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Uo(i){return i!==""}function Gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(i){return i.replace(c_,h_)}function h_(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return su(e)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(u_,f_)}function f_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var d_={[So]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function p_(i){return d_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m_={[hs]:"ENVMAP_MODE_REFRACTION"};function g_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x_={[_h]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function v_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x_[i.combine]||"ENVMAP_BLENDING_NONE"}function __(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=p_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=g_(e),v=v_(e),d=o_(e),u=a_(r),m=s.createProgram(),b,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Uo).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Uo).join(`
`),x.length>0&&(x+=`
`)):(b=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),x=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Me.tonemapping_pars_fragment:"",e.toneMapping!==wi?s_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),r_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=su(o),o=Gd(o,e),o=Vd(o,e),a=su(a),a=Gd(a,e),a=Vd(a,e),o=Hd(o),a=Hd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=_+b+o,C=_+x+a,y=Bd(s,s.VERTEX_SHADER,M),L=Bd(s,s.FRAGMENT_SHADER,C);s.attachShader(m,y),s.attachShader(m,L),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(L)||"",I=O.trim(),k=D.trim(),V=F.trim(),B=!0,P=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,L);else{let U=kd(s,y,"vertex"),G=kd(s,L,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+U+`
`+G)}else I!==""?re("WebGLProgram: Program Info Log:",I):(k===""||V==="")&&(P=!1);P&&(A.diagnostics={runnable:B,programLog:I,vertexShader:{log:k,prefix:b},fragmentShader:{log:V,prefix:x}})}s.deleteShader(y),s.deleteShader(L),p=new wr(s,m),S=l_(s,m)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,jv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=L,this}var y_=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ou(t),e.set(t,n)),n}},ou=class{constructor(t){this.id=y_++,this.code=t,this.usedTimes=0}};function M_(i){return i===us||i===Lo||i===No}function S_(i,t,e,n,s,r){let o=new to,a=new ru,l=new Set,c=[],f=new Map,v=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,S,N,A,O,D){let F=A.fog,I=O.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=t.get(p.envMap||k,V),P=d[p.type],U=n.precision;p.precision!==null&&(U=n.getMaxPrecision(p.precision),U!==p.precision&&re("WebGLProgram.getParameters:",p.precision,"not supported, using",U,"instead."));let G=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,X=G!==void 0?G.length:0,lt=0;I.morphAttributes.position!==void 0&&(lt=1),I.morphAttributes.normal!==void 0&&(lt=2),I.morphAttributes.color!==void 0&&(lt=3);let h,tt,ht,dt;if(P){let wt=Ei[P];h=wt.vertexShader,tt=wt.fragmentShader}else{h=p.vertexShader,tt=p.fragmentShader;let wt=a.getVertexShaderStage(p),fe=a.getFragmentShaderStage(p);a.update(p,wt,fe),ht=wt.id,dt=fe.id}let gt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Tt=O.isInstancedMesh===!0,Qt=O.isBatchedMesh===!0,St=!!p.map,jt=!!p.matcap,de=!!B,Zt=de&&B.isPMREMTexture===!0,Ae=!!p.aoMap,ve=!!p.lightMap,Ve=!!p.bumpMap&&p.wireframe===!1,Ce=!!p.normalMap,rn=!!p.displacementMap,Ze=!!p.emissiveMap,_n=!!p.metalnessMap,Tn=!!p.roughnessMap,Re=p.anisotropy>0,J=p.clearcoat>0,yn=p.diffuseRoughness>0,Oe=p.dispersion>0,He=p.retroreflectivity>0,Rt=p.iridescence>0,oe=p.sheen>0,ne=p.transmission>0,pe=Re&&!!p.anisotropyMap,z=J&&!!p.clearcoatMap,T=J&&!!p.clearcoatNormalMap,nt=J&&!!p.clearcoatRoughnessMap,yt=yn&&!!p.diffuseRoughnessMap,pt=Rt&&!!p.iridescenceMap,Et=Rt&&!!p.iridescenceThicknessMap,Ct=oe&&!!p.sheenColorMap,at=oe&&!!p.sheenRoughnessMap,ct=!!p.specularMap,Pt=!!p.specularColorMap,Wt=!!p.specularIntensityMap,H=ne&&!!p.transmissionMap,ot=ne&&!!p.thicknessMap,_t=!!p.gradientMap,At=!!p.alphaMap,Nt=p.alphaTest>0,Ut=!!p.alphaHash,ie=!!p.extensions,Mt=wi;p.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Xt=Zt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Bt={shaderID:P,shaderType:p.type,shaderName:p.name,vertexShader:h,fragmentShader:tt,defines:p.defines,customVertexShaderID:ht,customFragmentShaderID:dt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:U,batching:Qt,batchingColor:Qt&&O._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&O.instanceColor!==null,instancingMorph:Tt&&O.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:St,matcap:jt,envMap:de,envMapMode:de&&B.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Xt.length-1:null,envMapSize:Zt?Xt[0].width:null,aoMap:Ae,lightMap:ve,bumpMap:Ve,normalMap:Ce,displacementMap:rn,emissiveMap:Ze,normalMapObjectSpace:Ce&&p.normalMapType===ld,normalMapTangentSpace:Ce&&p.normalMapType===Uh,packedNormalMap:Ce&&p.normalMapType===Uh&&M_(p.normalMap.format),metalnessMap:_n,roughnessMap:Tn,anisotropy:Re,anisotropyMap:pe,clearcoat:J,clearcoatMap:z,clearcoatNormalMap:T,clearcoatRoughnessMap:nt,diffuseRoughness:yn,diffuseRoughnessMap:yt,dispersion:Oe,retroreflection:He,iridescence:Rt,iridescenceMap:pt,iridescenceThicknessMap:Et,sheen:oe,sheenColorMap:Ct,sheenRoughnessMap:at,specularMap:ct,specularColorMap:Pt,specularIntensityMap:Wt,transmission:ne,transmissionMap:H,thicknessMap:ot,gradientMap:_t,opaque:p.transparent===!1&&p.blending===_r&&p.alphaToCoverage===!1,alphaMap:At,alphaTest:Nt,alphaHash:Ut,combine:p.combine,mapUv:St&&u(p.map.channel),aoMapUv:Ae&&u(p.aoMap.channel),lightMapUv:ve&&u(p.lightMap.channel),bumpMapUv:Ve&&u(p.bumpMap.channel),normalMapUv:Ce&&u(p.normalMap.channel),displacementMapUv:rn&&u(p.displacementMap.channel),emissiveMapUv:Ze&&u(p.emissiveMap.channel),metalnessMapUv:_n&&u(p.metalnessMap.channel),roughnessMapUv:Tn&&u(p.roughnessMap.channel),anisotropyMapUv:pe&&u(p.anisotropyMap.channel),clearcoatMapUv:z&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:at&&u(p.sheenRoughnessMap.channel),specularMapUv:ct&&u(p.specularMap.channel),specularColorMapUv:Pt&&u(p.specularColorMap.channel),specularIntensityMapUv:Wt&&u(p.specularIntensityMap.channel),transmissionMapUv:H&&u(p.transmissionMap.channel),thicknessMapUv:ot&&u(p.thicknessMap.channel),alphaMapUv:At&&u(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ce||Re),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(St||At),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&Ce===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:ut,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:St&&p.map.isVideoTexture===!0&&be.getTransfer(p.map.colorSpace)===De,decodeVideoTextureEmissive:Ze&&p.emissiveMap.isVideoTexture===!0&&be.getTransfer(p.emissiveMap.colorSpace)===De,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ye,flipSided:p.side===xn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ie&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&p.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function b(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)S.push(N),S.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(x(S,p),_(S,p)),S.push(p.customProgramCacheKey),S.join()}function x(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function _(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let S=d[p.type],N;if(S){let A=Ei[S];N=Ad.clone(A.uniforms)}else N=p.uniforms;return N}function C(p,S){let N=f.get(S);return N!==void 0?++N.usedTimes:(N=new __(i,S,p,s),c.push(N),f.set(S,N)),N}function y(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function L(p){a.remove(p)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:M,acquireProgram:C,releaseProgram:y,releaseShaderCache:L,programs:c,dispose:w}}function b_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,b,x,_){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:x,group:_},i[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=m,M.materialVariant=o(d),M.groupOrder=b,M.renderOrder=d.renderOrder,M.z=x,M.group=_),t++,M}function l(d,u,m,b,x,_,M){M.reversedDepth===!0&&(x=-x);let C=a(d,u,m,b,x,_);m.transmission>0?n.push(C):m.transparent===!0?s.push(C):e.push(C)}function c(d,u,m,b,x,_){let M=a(d,u,m,b,x,_);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function f(d,u){e.length>1&&e.sort(d||w_),n.length>1&&n.sort(u||Xd),s.length>1&&s.sort(u||Xd)}function v(){for(let d=t,u=i.length;d<u;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:v,sort:f}}function A_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new qd,i.set(n,[o])):s>=r.length?(o=new qd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new xe};break;case"SpotLight":e={position:new $,direction:new $,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function E_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var C_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P_(i){let t=new T_,e=E_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new ke,o=new ke;function a(c){let f=0,v=0,d=0,u=0,m=0,b=0,x=0,_=0,M=0,C=0,y=0,L=0,w=0,p=0,S=0,N=0;c.sort(R_);for(let O=0,D=c.length;O<D;O++){let F=c[O],I=F.color,k=F.intensity,V=F.distance,B=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===us?B=F.shadow.map.texture:B=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=I.r*k,v+=I.g*k,d+=I.b*k;else if(F.isSunLight){let P=t.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let U=F.shadow,G=e.get(F);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[m]=G,n.sunShadowMap[m]=B;let X=U.getViewportCount();for(let lt=0;lt<X;lt++)n.sunShadowMatrix[b+lt]=U.getMatrix(lt),n.sunShadowCascade[b+lt]=U._cascadeData[lt];b+=X,m++}n.sun[u]=P,u++}else if(F.isDirectionalLight){let P=t.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let U=F.shadow,G=e.get(F);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,n.directionalShadow[x]=G,n.directionalShadowMap[x]=B,n.directionalShadowMatrix[x]=F.shadow.matrix,L++}n.directional[x]=P,x++}else if(F.isSpotLight){let P=t.get(F);P.position.setFromMatrixPosition(F.matrixWorld),P.color.copy(I).multiplyScalar(k),P.distance=V,P.coneCos=Math.cos(F.angle),P.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),P.decay=F.decay,n.spot[M]=P;let U=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,U.updateMatrices(F),F.castShadow&&N++),n.spotLightMatrix[M]=U.matrix,F.castShadow){let G=e.get(F);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,n.spotShadow[M]=G,n.spotShadowMap[M]=B,p++}M++}else if(F.isRectAreaLight){let P=t.get(F);P.color.copy(I).multiplyScalar(k),P.halfWidth.set(F.width*.5,0,0),P.halfHeight.set(0,F.height*.5,0),n.rectArea[C]=P,C++}else if(F.isPointLight){let P=t.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),P.distance=F.distance,P.decay=F.decay,F.castShadow){let U=F.shadow,G=e.get(F);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,G.shadowCameraNear=U.camera.near,G.shadowCameraFar=U.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=F.shadow.matrix,w++}n.point[_]=P,_++}else if(F.isHemisphereLight){let P=t.get(F);P.skyColor.copy(F.color).multiplyScalar(k),P.groundColor.copy(F.groundColor).multiplyScalar(k),n.hemi[y]=P,y++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=v,n.ambient[2]=d;let A=n.hash;(A.sunLength!==u||A.directionalLength!==x||A.pointLength!==_||A.spotLength!==M||A.rectAreaLength!==C||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==L||A.numPointShadows!==w||A.numSpotShadows!==p||A.numSpotMaps!==S)&&(n.sun.length=u,n.directional.length=x,n.spot.length=M,n.rectArea.length=C,n.point.length=_,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-N,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=N,A.sunLength=u,A.directionalLength=x,A.pointLength=_,A.spotLength=M,A.rectAreaLength=C,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=L,A.numPointShadows=w,A.numSpotShadows=p,A.numSpotMaps=S,n.version=C_++)}function l(c,f){let v=0,d=0,u=0,m=0,b=0,x=0,_=f.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let y=c[M];if(y.isSunLight){let L=n.sun[v];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(_),v++}else if(y.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),d++}else if(y.isSpotLight){let L=n.spot[m];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),m++}else if(y.isRectAreaLight){let L=n.rectArea[b];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),L.halfWidth.set(y.width*.5,0,0),L.halfHeight.set(0,y.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),b++}else if(y.isPointLight){let L=n.point[u];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(_),u++}else if(y.isHemisphereLight){let L=n.hemi[x];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(_),x++}}}return{setup:a,setupView:l,state:n}}function Yd(i){let t=new P_(i),e=[],n=[],s=[];function r(v){f.camera=v,e.length=0,n.length=0,s.length=0}function o(v){v.isLightProbeGrid?s.push(v):e.push(v)}function a(v){n.push(v)}function l(){t.setup(e),s.sort((v,d)=>v.priority-d.priority||v.id-d.id)}function c(v){t.setupView(e,v)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function I_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Yd(i),t.set(s,[a])):r>=o.length?(a=new Yd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`,D_=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],U_=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Zd=new ke,Do=new $,Qh=new $;function F_(i,t,e){let n=new Cs,s=new Vt,r=new Vt,o=new Te,a=new nl,l=new il,c={},f=e.maxTextureSize,v={[bi]:xn,[xn]:bi,[Ye]:Ye},d=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:L_,fragmentShader:N_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Ge;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new he(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let _=this.type;this.render=function(w,p,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===Vf&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=So);let N=i.getRenderTarget(),A=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Jn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=_!==this.type;F&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=w.length;I<k;I++){let V=w[I],B=V.shadow;if(B===void 0){re("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let P=B.getFrameExtents();s.multiply(P),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/P.x),s.x=r.x*P.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/P.y),s.y=r.y*P.y,B.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=U,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===vr){if(V.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new gn(s.x,s.y,{format:us,type:Vn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Gi(s.x,s.y,Gn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=_i,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=je,B.map.depthTexture.magFilter=je}else V.isPointLight?(B.map=new Fo(s.x),B.map.depthTexture=new co(s.x,ci)):(B.map=new gn(s.x,s.y),B.map.depthTexture=new Gi(s.x,s.y,ci)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=_i,this.type===So?(B.map.depthTexture.compareFunction=U?Oh:Fh,B.map.depthTexture.minFilter=Qe,B.map.depthTexture.magFilter=Qe):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=je,B.map.depthTexture.magFilter=je);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let G=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,S);let X=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let lt=0;lt<G;lt++){let h=B.getCamera(lt);if(V.isPointLight){let tt=B.camera,ht=B.matrix,dt=V.distance||tt.far;dt!==tt.far&&(tt.far=dt,tt.updateProjectionMatrix()),Do.setFromMatrixPosition(V.matrixWorld),tt.position.copy(Do),Qh.copy(tt.position),Qh.add(D_[lt]),tt.up.copy(U_[lt]),tt.lookAt(Qh),tt.updateMatrixWorld(),ht.makeTranslation(-Do.x,-Do.y,-Do.z),Zd.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Zd,tt.coordinateSystem,tt.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(B.map),i.clear());let tt=B.getViewport(lt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),D.viewport(o)}n=B.getFrustum(lt),y(p,S,h,V,X,this.type)}B.isPointLightShadow!==!0&&this.type===vr&&M(B,S),B.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(N,A,O)};function M(w,p){let S=t.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new gn(s.x,s.y,{format:us,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,S,d,b,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,S,u,b,null)}function C(w,p,S,N){let A=null,O=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)A=O;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=A.uuid,F=p.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let k=I[F];k===void 0&&(k=A.clone(),I[F]=k,p.addEventListener("dispose",L)),A=k}if(A.visible=p.visible,A.wireframe=p.wireframe,N===vr?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:v[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=S}return A}function y(w,p,S,N,A,O){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===vr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let I=t.update(w),k=w.material;if(Array.isArray(k)){let V=I.groups;for(let B=0,P=V.length;B<P;B++){let U=V[B],G=k[U.materialIndex];if(G&&G.visible){let X=C(w,G,N,O);w.onBeforeShadow(i,w,p,S,I,X,U),i.renderBufferDirect(S,null,I,X,w,U),w.onAfterShadow(i,w,p,S,I,X,U)}}}else if(k.visible){let V=C(w,k,N,O);w.onBeforeShadow(i,w,p,S,I,V,null),i.renderBufferDirect(S,null,I,V,w,null),w.onAfterShadow(i,w,p,S,I,V,null)}}let F=w.children;for(let I=0,k=F.length;I<k;I++)y(F[I],p,S,N,A,O)}function L(w){w.target.removeEventListener("dispose",L);for(let S in c){let N=c[S],A=w.target.uuid;A in N&&(N[A].dispose(),delete N[A])}}}function O_(i,t){function e(){let H=!1,ot=new Te,_t=null,At=new Te(0,0,0,0);return{setMask:function(Nt){_t!==Nt&&!H&&(i.colorMask(Nt,Nt,Nt,Nt),_t=Nt)},setLocked:function(Nt){H=Nt},setClear:function(Nt,Ut,ie,Mt,Xt){Xt===!0&&(Nt*=Mt,Ut*=Mt,ie*=Mt),ot.set(Nt,Ut,ie,Mt),At.equals(ot)===!1&&(i.clearColor(Nt,Ut,ie,Mt),At.copy(ot))},reset:function(){H=!1,_t=null,At.set(-1,0,0,0)}}}function n(){let H=!1,ot=!1,_t=null,At=null,Nt=null;return{setReversed:function(Ut){if(ot!==Ut){let ie=t.get("EXT_clip_control");Ut?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ot=Ut;let Mt=Nt;Nt=null,this.setClear(Mt)}},getReversed:function(){return ot},setTest:function(Ut){Ut?ut(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Ut){_t!==Ut&&!H&&(i.depthMask(Ut),_t=Ut)},setFunc:function(Ut){if(ot&&(Ut=_d[Ut]),At!==Ut){switch(Ut){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case As:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Ut}},setLocked:function(Ut){H=Ut},setClear:function(Ut){Nt!==Ut&&(Nt=Ut,ot&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){H=!1,_t=null,At=null,Nt=null,ot=!1}}}function s(){let H=!1,ot=null,_t=null,At=null,Nt=null,Ut=null,ie=null,Mt=null,Xt=null;return{setTest:function(Bt){H||(Bt?ut(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Bt){ot!==Bt&&!H&&(i.stencilMask(Bt),ot=Bt)},setFunc:function(Bt,wt,fe){(_t!==Bt||At!==wt||Nt!==fe)&&(i.stencilFunc(Bt,wt,fe),_t=Bt,At=wt,Nt=fe)},setOp:function(Bt,wt,fe){(Ut!==Bt||ie!==wt||Mt!==fe)&&(i.stencilOp(Bt,wt,fe),Ut=Bt,ie=wt,Mt=fe)},setLocked:function(Bt){H=Bt},setClear:function(Bt){Xt!==Bt&&(i.clearStencil(Bt),Xt=Bt)},reset:function(){H=!1,ot=null,_t=null,At=null,Nt=null,Ut=null,ie=null,Mt=null,Xt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,f={},v={},d={},u=new WeakMap,m=[],b=null,x=!1,_=null,M=null,C=null,y=null,L=null,w=null,p=null,S=new xe(0,0,0),N=0,A=!1,O=null,D=null,F=null,I=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,P=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(U)[1]),B=P>=1):U.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),B=P>=2);let G=null,X={},lt=i.getParameter(i.SCISSOR_BOX),h=i.getParameter(i.VIEWPORT),tt=new Te().fromArray(lt),ht=new Te().fromArray(h);function dt(H,ot,_t,At){let Nt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(H,Ut),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<_t;ie++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(ot+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Ut}let gt={};gt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(es),Ce(!1),rn(mh),ut(i.CULL_FACE),ve(Jn);function ut(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function Tt(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function Qt(H,ot){return H===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ot&&d[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),d[i.DRAW_FRAMEBUFFER]=ot,d[i.READ_FRAMEBUFFER]=ot,!0):d[H]===ot?!1:(i.bindFramebuffer(H,ot),d[H]=ot,!0)}function St(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),d[H]||null}function jt(H,ot){let _t=m,At=!1;if(H){_t=u.get(ot),_t===void 0&&(_t=[],u.set(ot,_t));let Nt=H.textures;if(_t.length!==Nt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,ie=Nt.length;Ut<ie;Ut++)_t[Ut]=i.COLOR_ATTACHMENT0+Ut;_t.length=Nt.length,At=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,At=!0);At&&i.drawBuffers(_t)}function de(H){return b!==H?(i.useProgram(H),b=H,!0):!1}let Zt={[Ls]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};Zt[Xf]=i.MIN,Zt[qf]=i.MAX;let Ae={[wo]:i.ZERO,[Ao]:i.ONE,[Yf]:i.SRC_COLOR,[yr]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[$f]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[Mr]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[ed]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(H,ot,_t,At,Nt,Ut,ie,Mt,Xt,Bt){if(H===Jn){x===!0&&(Tt(i.BLEND),x=!1);return}if(x===!1&&(ut(i.BLEND),x=!0),H!==bo){if(H!==_||Bt!==A){if((M!==Ls||L!==Ls)&&(i.blendEquation(i.FUNC_ADD),M=Ls,L=Ls),Bt)switch(H){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gh:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",H);break}else switch(H){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xh:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",H);break}C=null,y=null,w=null,p=null,S.set(0,0,0),N=0,_=H,A=Bt}return}Nt=Nt||ot,Ut=Ut||_t,ie=ie||At,(ot!==M||Nt!==L)&&(i.blendEquationSeparate(Zt[ot],Zt[Nt]),M=ot,L=Nt),(_t!==C||At!==y||Ut!==w||ie!==p)&&(i.blendFuncSeparate(Ae[_t],Ae[At],Ae[Ut],Ae[ie]),C=_t,y=At,w=Ut,p=ie),(Mt.equals(S)===!1||Xt!==N)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Xt),S.copy(Mt),N=Xt),_=H,A=!1}function Ve(H,ot){H.side===Ye?Tt(i.CULL_FACE):ut(i.CULL_FACE);let _t=H.side===xn;ot&&(_t=!_t),Ce(_t),H.blending===_r&&H.transparent===!1?ve(Jn):ve(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let At=H.stencilWrite;a.setTest(At),At&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),_n(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(H){O!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),O=H)}function rn(H){H!==kf?(ut(i.CULL_FACE),H!==D&&(H===mh?i.cullFace(i.BACK):H===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),D=H}function Ze(H){H!==F&&(B&&i.lineWidth(H),F=H)}function _n(H,ot,_t){H?(ut(i.POLYGON_OFFSET_FILL),(I!==ot||k!==_t)&&(I=ot,k=_t,o.getReversed()&&(ot=-ot,_t=-_t),i.polygonOffset(ot,_t))):Tt(i.POLYGON_OFFSET_FILL)}function Tn(H){H?ut(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function Re(H){H===void 0&&(H=i.TEXTURE0+V-1),G!==H&&(i.activeTexture(H),G=H)}function J(H,ot,_t){_t===void 0&&(G===null?_t=i.TEXTURE0+V-1:_t=G);let At=X[_t];At===void 0&&(At={type:void 0,texture:void 0},X[_t]=At),(At.type!==H||At.texture!==ot)&&(G!==_t&&(i.activeTexture(_t),G=_t),i.bindTexture(H,ot||gt[H]),At.type=H,At.texture=ot)}function yn(){let H=X[G];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Oe(){try{i.compressedTexImage2D(...arguments)}catch(H){ce("WebGLState:",H)}}function He(){try{i.compressedTexImage3D(...arguments)}catch(H){ce("WebGLState:",H)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(H){ce("WebGLState:",H)}}function oe(){try{i.texSubImage3D(...arguments)}catch(H){ce("WebGLState:",H)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(H){ce("WebGLState:",H)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){ce("WebGLState:",H)}}function z(){try{i.texStorage2D(...arguments)}catch(H){ce("WebGLState:",H)}}function T(){try{i.texStorage3D(...arguments)}catch(H){ce("WebGLState:",H)}}function nt(){try{i.texImage2D(...arguments)}catch(H){ce("WebGLState:",H)}}function yt(){try{i.texImage3D(...arguments)}catch(H){ce("WebGLState:",H)}}function pt(H){return v[H]!==void 0?v[H]:i.getParameter(H)}function Et(H,ot){v[H]!==ot&&(i.pixelStorei(H,ot),v[H]=ot)}function Ct(H){tt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),tt.copy(H))}function at(H){ht.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ht.copy(H))}function ct(H,ot){let _t=c.get(ot);_t===void 0&&(_t=new WeakMap,c.set(ot,_t));let At=_t.get(H);At===void 0&&(At=i.getUniformBlockIndex(ot,H.name),i.uniformBlockBinding(ot,At,At),_t.set(H,At))}function Pt(H,ot,_t){let Nt=c.get(ot).get(H);l[Nt]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,_t),l[Nt]=_t)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},v={},G=null,X={},d={},l={},u=new WeakMap,m=[],b=null,x=!1,_=null,M=null,C=null,y=null,L=null,w=null,p=null,S=new xe(0,0,0),N=0,A=!1,O=null,D=null,F=null,I=null,k=null,tt.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Tt,bindFramebuffer:Qt,getBoundFramebuffer:St,drawBuffers:jt,useProgram:de,setBlending:ve,setMaterial:Ve,setFlipSided:Ce,setCullFace:rn,setLineWidth:Ze,setPolygonOffset:_n,setScissorTest:Tn,activeTexture:Re,bindTexture:J,unbindTexture:yn,compressedTexImage2D:Oe,compressedTexImage3D:He,texImage2D:nt,texImage3D:yt,pixelStorei:Et,getParameter:pt,updateUBOMapping:ct,uniformBlockBinding:Pt,texStorage2D:z,texStorage3D:T,texSubImage2D:Rt,texSubImage3D:oe,compressedTexSubImage2D:ne,compressedTexSubImage3D:pe,scissor:Ct,viewport:at,reset:Wt}}function B_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,f=new WeakMap,v=new Set,d,u=new WeakMap,m=new Set,b=new FinalizationRegistry(z=>m.delete(z)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(z,T){return x?new OffscreenCanvas(z,T):jr("canvas")}function M(z,T,nt){let yt=1,pt=pe(z);if((pt.width>nt||pt.height>nt)&&(yt=nt/Math.max(pt.width,pt.height)),yt<1)if(typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&z instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&z instanceof ImageBitmap||typeof VideoFrame!="undefined"&&z instanceof VideoFrame){let Et=Math.floor(yt*pt.width),Ct=Math.floor(yt*pt.height);d===void 0&&(d=_(Et,Ct));let at=T?_(Et,Ct):d;return at.width=Et,at.height=Ct,at.getContext("2d").drawImage(z,0,0,Et,Ct),re("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Et+"x"+Ct+")."),at}else return"data"in z&&re("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),z;return z}function C(z){return z.type===Gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function y(z){i.generateMipmap(z)}function L(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(z,T,nt,yt,pt,Et=!1){if(z!==null){if(i[z]!==void 0)return i[z];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ct;yt&&(Ct=t.get("EXT_texture_norm16"),Ct||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=T;if(T===i.RED&&(nt===i.FLOAT&&(at=i.R32F),nt===i.HALF_FLOAT&&(at=i.R16F),nt===i.UNSIGNED_BYTE&&(at=i.R8),nt===i.UNSIGNED_SHORT&&Ct&&(at=Ct.R16_EXT),nt===i.SHORT&&Ct&&(at=Ct.R16_SNORM_EXT)),T===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(at=i.R8UI),nt===i.UNSIGNED_SHORT&&(at=i.R16UI),nt===i.UNSIGNED_INT&&(at=i.R32UI),nt===i.BYTE&&(at=i.R8I),nt===i.SHORT&&(at=i.R16I),nt===i.INT&&(at=i.R32I)),T===i.RG&&(nt===i.FLOAT&&(at=i.RG32F),nt===i.HALF_FLOAT&&(at=i.RG16F),nt===i.UNSIGNED_BYTE&&(at=i.RG8),nt===i.UNSIGNED_SHORT&&Ct&&(at=Ct.RG16_EXT),nt===i.SHORT&&Ct&&(at=Ct.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(at=i.RG8UI),nt===i.UNSIGNED_SHORT&&(at=i.RG16UI),nt===i.UNSIGNED_INT&&(at=i.RG32UI),nt===i.BYTE&&(at=i.RG8I),nt===i.SHORT&&(at=i.RG16I),nt===i.INT&&(at=i.RG32I)),T===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(at=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(at=i.RGB16UI),nt===i.UNSIGNED_INT&&(at=i.RGB32UI),nt===i.BYTE&&(at=i.RGB8I),nt===i.SHORT&&(at=i.RGB16I),nt===i.INT&&(at=i.RGB32I)),T===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),nt===i.UNSIGNED_INT&&(at=i.RGBA32UI),nt===i.BYTE&&(at=i.RGBA8I),nt===i.SHORT&&(at=i.RGBA16I),nt===i.INT&&(at=i.RGBA32I)),T===i.RGB&&(nt===i.UNSIGNED_SHORT&&Ct&&(at=Ct.RGB16_EXT),nt===i.SHORT&&Ct&&(at=Ct.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),T===i.RGBA){let ct=Et?Kr:be.getTransfer(pt);nt===i.FLOAT&&(at=i.RGBA32F),nt===i.HALF_FLOAT&&(at=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(at=ct===De?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Ct&&(at=Ct.RGBA16_EXT),nt===i.SHORT&&Ct&&(at=Ct.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function p(z,T){let nt;return z?T===null||T===ci||T===Ns?nt=i.DEPTH24_STENCIL8:T===Gn?nt=i.DEPTH32F_STENCIL8:T===Sr&&(nt=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ci||T===Ns?nt=i.DEPTH_COMPONENT24:T===Gn?nt=i.DEPTH_COMPONENT32F:T===Sr&&(nt=i.DEPTH_COMPONENT16),nt}function S(z,T){return C(z)===!0||z.isFramebufferTexture&&z.minFilter!==je&&z.minFilter!==Qe?Math.log2(Math.max(T.width,T.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?T.mipmaps.length:1}function N(z){let T=new WeakRef(z);n.get(z).__ref=T,m.add(T),b.register(z,T,T)}function A(z){let T=n.get(z).__ref;T!==void 0&&(m.delete(T),b.unregister(T))}function O(z){F(z.target)}function D(z){I(z.target)}function F(z){z.removeEventListener("dispose",O),A(z),V(z),z.isVideoTexture&&f.delete(z),z.isHTMLTexture&&v.delete(z)}function I(z){z.removeEventListener("dispose",D),A(z),P(z)}function k(){for(let z of m){let T=z.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):F(T))}m.clear(),v.clear()}function V(z){let T=n.get(z);if(T.__webglInit===void 0)return;let nt=z.source,yt=u.get(nt);if(yt){let pt=yt[T.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&B(z),Object.keys(yt).length===0&&u.delete(nt)}n.remove(z)}function B(z){let T=n.get(z);i.deleteTexture(T.__webglTexture);let nt=z.source,yt=u.get(nt);delete yt[T.__cacheKey],o.memory.textures--}function P(z){let T=n.get(z);T.__depthDisposeCallback&&T.__depthDisposeCallback();let nt=z.depthTexture;if(nt&&nt.renderTarget===z&&F(nt),z.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(T.__webglFramebuffer[pt]))for(let Et=0;Et<T.__webglFramebuffer[pt].length;Et++)i.deleteFramebuffer(T.__webglFramebuffer[pt][Et]);else i.deleteFramebuffer(T.__webglFramebuffer[pt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[pt])}else{if(Array.isArray(T.__webglFramebuffer))for(let pt=0;pt<T.__webglFramebuffer.length;pt++)i.deleteFramebuffer(T.__webglFramebuffer[pt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pt=0;pt<T.__webglColorRenderbuffer.length;pt++)T.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[pt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let yt=z.textures;for(let pt=0,Et=yt.length;pt<Et;pt++){let Ct=n.get(yt[pt]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(yt[pt])}n.remove(z)}let U=0;function G(){U=0}function X(){return U}function lt(z){U=z}function h(){let z=U;return z>=s.maxTextures&&re("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,z}function tt(z){let T=[];return T.push(z.wrapS),T.push(z.wrapT),T.push(z.wrapR||0),T.push(z.magFilter),T.push(z.minFilter),T.push(z.anisotropy),T.push(z.internalFormat),T.push(z.format),T.push(z.type),T.push(z.generateMipmaps),T.push(z.mipmapsAutoUpdate),T.push(z.premultiplyAlpha),T.push(z.flipY),T.push(z.unpackAlignment),T.push(z.colorSpace),T.join()}function ht(z,T){let nt=n.get(z);if(z.isVideoTexture&&oe(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&nt.__version!==z.version){let yt=z.image;if(yt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(nt,z,T);return}}else z.isExternalTexture&&(nt.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+T)}function dt(z,T){let nt=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&nt.__version!==z.version){ve(nt,z,T);return}else z.isExternalTexture&&(nt.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+T)}function gt(z,T){let nt=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&nt.__version!==z.version){ve(nt,z,T);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+T)}function ut(z,T){let nt=n.get(z);if(z.version>0&&nt.__version!==z.version){Ve(nt,z,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+T)}let Tt={[Ts]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},Qt={[je]:i.NEAREST,[gl]:i.NEAREST_MIPMAP_NEAREST,[Ch]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[od]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},St={[hd]:i.NEVER,[Bh]:i.ALWAYS,[ud]:i.LESS,[Fh]:i.LEQUAL,[fd]:i.EQUAL,[Oh]:i.GEQUAL,[dd]:i.GREATER,[pd]:i.NOTEQUAL};function jt(z,T){let nt=T.magFilter,yt=T.minFilter;if(T.type===Gn&&T.format!==_i&&T.format!==Ai&&t.has("OES_texture_float_linear")===!1&&((nt!==je||yt!==je&&yt!==gl)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=je,yt=yt!==je&&yt!==Qe&&T.mipmaps.length>0?gl:je),i.texParameteri(z,i.TEXTURE_WRAP_S,Tt[T.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Tt[T.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Tt[T.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Qt[nt]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Qt[yt]),T.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,St[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===je||T.minFilter!==Ch&&T.minFilter!==li||T.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function de(z,T){let nt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,T.addEventListener("dispose",O),N(T));let yt=T.source,pt=u.get(yt);pt===void 0&&(pt={},u.set(yt,pt));let Et=tt(T);if(Et!==z.__cacheKey){pt[Et]===void 0&&(pt[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),pt[Et].usedTimes++;let Ct=pt[z.__cacheKey];Ct!==void 0&&(pt[z.__cacheKey].usedTimes--,Ct.usedTimes===0&&B(T)),z.__cacheKey=Et,z.__webglTexture=pt[Et].texture}return nt}function Zt(z,T,nt){return Math.floor(Math.floor(z/nt)/T)}function Ae(z,T,nt,yt){let Et=z.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,nt,yt,T.data);else{Et.sort((Wt,H)=>Wt.start-H.start);let Ct=0;for(let Wt=1;Wt<Et.length;Wt++){let H=Et[Ct],ot=Et[Wt],_t=H.start+H.count,At=Zt(ot.start,T.width,4),Nt=Zt(H.start,T.width,4);ot.start<=_t+1&&At===Nt&&Zt(ot.start+ot.count-1,T.width,4)===At?H.count=Math.max(H.count,ot.start+ot.count-H.start):(++Ct,Et[Ct]=ot)}Et.length=Ct+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Wt=0,H=Et.length;Wt<H;Wt++){let ot=Et[Wt],_t=Math.floor(ot.start/4),At=Math.ceil(ot.count/4),Nt=_t%T.width,Ut=Math.floor(_t/T.width),ie=At,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Ut,ie,Mt,nt,yt,T.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function ve(z,T,nt){let yt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(yt=i.TEXTURE_3D);let pt=de(z,T),Et=T.source;e.bindTexture(yt,z.__webglTexture,i.TEXTURE0+nt);let Ct=n.get(Et);if(Et.version!==Ct.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let Mt=be.getPrimaries(be.workingColorSpace),Xt=T.colorSpace===Wi?null:be.getPrimaries(T.colorSpace),Bt=T.colorSpace===Wi||Mt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=M(T.image,!1,s.maxTextureSize);ct=ne(T,ct);let Pt=r.convert(T.format,T.colorSpace),Wt=r.convert(T.type),H=w(T.internalFormat,Pt,Wt,T.normalized,T.colorSpace,T.isVideoTexture);jt(yt,T);let ot,_t=T.mipmaps,At=T.isVideoTexture!==!0,Nt=Ct.__version===void 0||pt===!0,Ut=Et.dataReady,ie=S(T,ct);if(T.isDepthTexture)H=p(T.format===Ai,T.type),Nt&&(At?e.texStorage2D(i.TEXTURE_2D,1,H,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,H,ct.width,ct.height,0,Pt,Wt,null));else if(T.isDataTexture)if(_t.length>0){At&&Nt&&e.texStorage2D(i.TEXTURE_2D,ie,H,_t[0].width,_t[0].height);for(let Mt=0,Xt=_t.length;Mt<Xt;Mt++)ot=_t[Mt],At?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Pt,Wt,ot.data):e.texImage2D(i.TEXTURE_2D,Mt,H,ot.width,ot.height,0,Pt,Wt,ot.data);T.generateMipmaps=!1}else At?(Nt&&e.texStorage2D(i.TEXTURE_2D,ie,H,ct.width,ct.height),Ut&&Ae(T,ct,Pt,Wt)):e.texImage2D(i.TEXTURE_2D,0,H,ct.width,ct.height,0,Pt,Wt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){At&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,H,_t[0].width,_t[0].height,ct.depth);for(let Mt=0,Xt=_t.length;Mt<Xt;Mt++)if(ot=_t[Mt],T.format!==hi)if(Pt!==null)if(At){if(Ut)if(T.layerUpdates.size>0){let Bt=qh(ot.width,ot.height,T.format,T.type);for(let wt of T.layerUpdates){let fe=ot.data.subarray(wt*Bt/ot.data.BYTES_PER_ELEMENT,(wt+1)*Bt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,wt,ot.width,ot.height,1,Pt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,ct.depth,Pt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,H,ot.width,ot.height,ct.depth,0,ot.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,ct.depth,Pt,Wt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,H,ot.width,ot.height,ct.depth,0,Pt,Wt,ot.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{At&&Nt&&e.texStorage2D(i.TEXTURE_2D,ie,H,_t[0].width,_t[0].height);for(let Mt=0,Xt=_t.length;Mt<Xt;Mt++)ot=_t[Mt],T.format!==hi?Pt!==null?At?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Pt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,H,ot.width,ot.height,0,ot.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Pt,Wt,ot.data):e.texImage2D(i.TEXTURE_2D,Mt,H,ot.width,ot.height,0,Pt,Wt,ot.data)}else if(T.isDataArrayTexture)if(At){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,H,ct.width,ct.height,ct.depth),Ut)if(T.layerUpdates.size>0){let Mt=qh(ct.width,ct.height,T.format,T.type);for(let Xt of T.layerUpdates){let Bt=ct.data.subarray(Xt*Mt/ct.data.BYTES_PER_ELEMENT,(Xt+1)*Mt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,ct.width,ct.height,1,Pt,Wt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Pt,Wt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,ct.width,ct.height,ct.depth,0,Pt,Wt,ct.data);else if(T.isData3DTexture)At?(Nt&&e.texStorage3D(i.TEXTURE_3D,ie,H,ct.width,ct.height,ct.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Pt,Wt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,H,ct.width,ct.height,ct.depth,0,Pt,Wt,ct.data);else if(T.isFramebufferTexture){if(Nt)if(At)e.texStorage2D(i.TEXTURE_2D,ie,H,ct.width,ct.height);else{let Mt=ct.width,Xt=ct.height;for(let Bt=0;Bt<ie;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,H,Mt,Xt,0,Pt,Wt,null),Mt>>=1,Xt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==Mt){Mt.appendChild(ct),v.add(T),Mt.onpaint=fe=>{let Je=fe.changedElements;for(let We of v)Je.includes(We.image)&&(We.needsUpdate=!0)},Mt.requestPaint();return}let Xt;try{Xt=Mt.getElementImageDefaultSize(ct)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;Mt.requestPaint();return}let Bt=Math.ceil(Xt.width),wt=Math.ceil(Xt.height);if(Bt===0||wt===0)return;(Nt||z.__width!==Bt||z.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=Bt,z.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Bt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(At&&Nt){let Mt=pe(_t[0]);e.texStorage2D(i.TEXTURE_2D,ie,H,Mt.width,Mt.height)}for(let Mt=0,Xt=_t.length;Mt<Xt;Mt++)ot=_t[Mt],At?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Pt,Wt,ot):e.texImage2D(i.TEXTURE_2D,Mt,H,Pt,Wt,ot);T.generateMipmaps=!1}else if(At){if(Nt){let Mt=pe(ct);e.texStorage2D(i.TEXTURE_2D,ie,H,Mt.width,Mt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Wt,ct)}else e.texImage2D(i.TEXTURE_2D,0,H,Pt,Wt,ct);C(T)&&T.mipmapsAutoUpdate===!0&&y(yt),Ct.__version=Et.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function Ve(z,T,nt){if(T.image.length!==6)return;let yt=de(z,T),pt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+nt);let Et=n.get(pt);if(pt.version!==Et.__version||yt===!0){e.activeTexture(i.TEXTURE0+nt);let Ct=be.getPrimaries(be.workingColorSpace),at=T.colorSpace===Wi?null:be.getPrimaries(T.colorSpace),ct=T.colorSpace===Wi||Ct===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Wt=T.image[0]&&T.image[0].isDataTexture,H=[];for(let wt=0;wt<6;wt++)!Pt&&!Wt?H[wt]=M(T.image[wt],!0,s.maxCubemapSize):H[wt]=Wt?T.image[wt].image:T.image[wt],H[wt]=ne(T,H[wt]);let ot=H[0],_t=r.convert(T.format,T.colorSpace),At=r.convert(T.type),Nt=w(T.internalFormat,_t,At,T.normalized,T.colorSpace),Ut=T.isVideoTexture!==!0,ie=Et.__version===void 0||yt===!0,Mt=pt.dataReady,Xt=S(T,ot);jt(i.TEXTURE_CUBE_MAP,T);let Bt;if(T.isDepthTexture){if(Nt=p(T.format===Ai,T.type),ie)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,ot.width,ot.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Nt,ot.width,ot.height,0,_t,At,null)}else if(Pt){Ut&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Nt,ot.width,ot.height);for(let wt=0;wt<6;wt++){Bt=H[wt].mipmaps;for(let fe=0;fe<Bt.length;fe++){let Je=Bt[fe];T.format!==hi?_t!==null?Ut?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,0,0,Je.width,Je.height,_t,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,Nt,Je.width,Je.height,0,Je.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,0,0,Je.width,Je.height,_t,At,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,Nt,Je.width,Je.height,0,_t,At,Je.data)}}}else{if(Bt=T.mipmaps,Ut&&ie){Bt.length>0&&Xt++;let wt=pe(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Nt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Wt){Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,H[wt].width,H[wt].height,_t,At,H[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Nt,H[wt].width,H[wt].height,0,_t,At,H[wt].data);for(let fe=0;fe<Bt.length;fe++){let We=Bt[fe].image[wt].image;Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,0,0,We.width,We.height,_t,At,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,Nt,We.width,We.height,0,_t,At,We.data)}}else{Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,_t,At,H[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Nt,_t,At,H[wt]);for(let fe=0;fe<Bt.length;fe++){let Je=Bt[fe];Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,0,0,_t,At,Je.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,Nt,_t,At,Je.image[wt])}}}C(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Et.__version=pt.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function Ce(z,T,nt,yt,pt,Et){let Ct=r.convert(nt.format,nt.colorSpace),at=r.convert(nt.type),ct=w(nt.internalFormat,Ct,at,nt.normalized,nt.colorSpace),Pt=n.get(T),Wt=n.get(nt);if(Wt.__renderTarget=T,!Pt.__hasExternalTextures){let H=Math.max(1,T.width>>Et),ot=Math.max(1,T.height>>Et);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Et,ct,H,ot,T.depth,0,Ct,at,null):e.texImage2D(pt,Et,ct,H,ot,0,Ct,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),Rt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,pt,Wt.__webglTexture,0,He(T)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,pt,Wt.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(z,T,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,z),T.depthBuffer){let yt=T.depthTexture,pt=yt&&yt.isDepthTexture?yt.type:null,Et=p(T.stencilBuffer,pt),Ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(T),Et,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(T),Et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Et,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,z)}else{let yt=T.textures;for(let pt=0;pt<yt.length;pt++){let Et=yt[pt],Ct=r.convert(Et.format,Et.colorSpace),at=r.convert(Et.type),ct=w(Et.internalFormat,Ct,at,Et.normalized,Et.colorSpace);Rt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(T),ct,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(T),ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ct,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(z,T,nt){let yt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(T.depthTexture);pt.__renderTarget=T;let Et=yt?T.depthTexture.image[0]:T.depthTexture.image;(!pt.__webglTexture||Et.width!==T.width||Et.height!==T.height)&&(Et.width=T.width,Et.height=T.height,T.depthTexture.needsUpdate=!0),yt?ut(T.depthTexture,0):ht(T.depthTexture,0);let Ct=pt.__webglTexture,at=He(T),ct=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,Pt=T.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===_i)Rt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ct,Ct,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ct,Ct,0);else if(T.depthTexture.format===Ai)Rt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ct,Ct,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ct,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(z){let T=n.get(z),nt=z.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==z.depthTexture){let yt=z.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),yt){let pt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,yt.removeEventListener("dispose",pt)};yt.addEventListener("dispose",pt),T.__depthDisposeCallback=pt}T.__boundDepthTexture=yt}if(z.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let yt=0;yt<6;yt++)Ze(T.__webglFramebuffer[yt],z,yt);else z.texture.mipmaps.length>0?Ze(T.__webglFramebuffer[0],z,0):Ze(T.__webglFramebuffer,z,0);else if(nt){T.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[yt]),T.__webglDepthbuffer[yt]===void 0)T.__webglDepthbuffer[yt]=i.createRenderbuffer(),rn(T.__webglDepthbuffer[yt],z,!1);else{let pt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Et)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),rn(T.__webglDepthbuffer,z,!1);else{let pt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(z,T,nt){let yt=n.get(z);T!==void 0&&Ce(yt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&_n(z)}function Re(z){let T=z.texture,nt=n.get(z),yt=n.get(T);z.addEventListener("dispose",D),N(z);let pt=z.textures,Et=z.isWebGLCubeRenderTarget===!0,Ct=pt.length>1;if(Ct||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=T.version,o.memory.textures++),Et){nt.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps.length>0){nt.__webglFramebuffer[at]=[];for(let ct=0;ct<T.mipmaps.length;ct++)nt.__webglFramebuffer[at][ct]=i.createFramebuffer()}else nt.__webglFramebuffer[at]=i.createFramebuffer()}else{if(T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)nt.__webglFramebuffer[at]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let at=0,ct=pt.length;at<ct;at++){let Pt=n.get(pt[at]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Rt(z)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let at=0;at<pt.length;at++){let ct=pt[at];nt.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[at]);let Pt=r.convert(ct.format,ct.colorSpace),Wt=r.convert(ct.type),H=w(ct.internalFormat,Pt,Wt,ct.normalized,ct.colorSpace,z.isXRRenderTarget===!0),ot=He(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,H,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,nt.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(nt.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),jt(i.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)Ce(nt.__webglFramebuffer[at][ct],z,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ct);else Ce(nt.__webglFramebuffer[at],z,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);C(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let at=0,ct=pt.length;at<ct;at++){let Pt=pt[at],Wt=n.get(Pt),H=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(H=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,Wt.__webglTexture),jt(H,Pt),Ce(nt.__webglFramebuffer,z,Pt,i.COLOR_ATTACHMENT0+at,H,0),C(Pt)&&y(H)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(at=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,yt.__webglTexture),jt(at,T),T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)Ce(nt.__webglFramebuffer[ct],z,T,i.COLOR_ATTACHMENT0,at,ct);else Ce(nt.__webglFramebuffer,z,T,i.COLOR_ATTACHMENT0,at,0);C(T)?y(at):T.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&_n(z)}function J(z){let T=z.textures;for(let nt=0,yt=T.length;nt<yt;nt++){let pt=T[nt];if(C(pt)&&pt.mipmapsAutoUpdate===!0){let Et=L(z),Ct=n.get(pt).__webglTexture;e.bindTexture(Et,Ct),y(Et),e.unbindTexture()}}}let yn=[];function Oe(z){if(z.samples>0){if(Rt(z)===!1){let T=z.textures,nt=z.width,yt=z.height,pt=i.COLOR_BUFFER_BIT,Et=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(z),at=T.length>1;if(at)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);let Wt=n.get(T[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,nt,yt,0,0,nt,yt,pt,i.NEAREST),l===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+Pt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&yn.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);let Wt=n.get(T[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let T=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function He(z){return Math.min(s.maxSamples,z.samples)}function Rt(z){let T=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function oe(z){let T=o.render.frame;f.get(z)!==T&&(f.set(z,T),z.update())}function ne(z,T){let nt=z.colorSpace,yt=z.format,pt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||nt!==Es&&nt!==Wi&&(be.getTransfer(nt)===De?(yt!==hi||pt!==kn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",nt)),T}function pe(z){return typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame!="undefined"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=h,this.resetTextureUnits=G,this.getTextureUnits=X,this.setTextureUnits=lt,this.setTexture2D=ht,this.setTexture2DArray=dt,this.setTexture3D=gt,this.setTextureCube=ut,this.rebindTextures=Tn,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Rt,this.dispose=k}function z_(i,t){function e(n,s=Wi){let r,o=be.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ph)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===xl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Dh)return i.RGB;if(n===hi)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===us)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Co||n===Ro||n===Po||n===Io)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Al||n===Tl||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Lo||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Rl)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===jl||n===No||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:k_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,v=null,d=null,u=null,m=null,b=typeof XRWebGLBinding!="undefined",x=new au,_={},M=e.getContextAttributes(),C=null,y=null,L=[],w=[],p=new Vt,S=null,N=null,A=new Pn;A.viewport=new Te;let O=new Pn;O.viewport=new Te;let D=[A,O],F=new pl,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ht=L[tt];return ht===void 0&&(ht=new ur,L[tt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(tt){let ht=L[tt];return ht===void 0&&(ht=new ur,L[tt]=ht),ht.getGripSpace()},this.getHand=function(tt){let ht=L[tt];return ht===void 0&&(ht=new ur,L[tt]=ht),ht.getHandSpace()};function V(tt){let ht=w.indexOf(tt.inputSource);if(ht===-1)return;let dt=L[ht];dt!==void 0&&(dt.update(tt.inputSource,tt.frame,c||o),dt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",P);for(let tt=0;tt<L.length;tt++){let ht=w[tt];ht!==null&&(w[tt]=null,L[tt].disconnect(ht))}I=null,k=null,x.reset();for(let tt in _)delete _[tt];if(t.setRenderTarget(C),u=null,d=null,v=null,s=null,y=null,h.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(p.width,p.height,!1),N!==null){let tt=N.camera;tt.fov=N.fov,tt.zoom=N.zoom,tt.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return v===null&&b&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",P),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,gt=null,ut=null;M.depth&&(ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=M.stencil?Ai:_i,gt=M.stencil?Ns:ci);let Tt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};v=this.getBinding(),d=v.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:hi,type:kn,depthTexture:new Gi(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new gn(u.framebufferWidth,u.framebufferHeight,{format:hi,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),h.setContext(s),h.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(tt){for(let ht=0;ht<tt.removed.length;ht++){let dt=tt.removed[ht],gt=w.indexOf(dt);gt>=0&&(w[gt]=null,L[gt].disconnect(dt))}for(let ht=0;ht<tt.added.length;ht++){let dt=tt.added[ht],gt=w.indexOf(dt);if(gt===-1){for(let Tt=0;Tt<L.length;Tt++)if(Tt>=w.length){w.push(dt),gt=Tt;break}else if(w[Tt]===null){w[Tt]=dt,gt=Tt;break}if(gt===-1)break}let ut=L[gt];ut&&ut.connect(dt)}}function U(tt,ht){ht===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ht.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ht=tt.near,dt=tt.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),F.near=O.near=A.near=ht,F.far=O.far=A.far=dt,(I!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,k=F.far),F.layers.mask=tt.layers.mask|6,A.layers.mask=F.layers.mask&-5,O.layers.mask=F.layers.mask&-3;let gt=tt.parent,ut=F.cameras;U(F,gt);for(let Tt=0;Tt<ut.length;Tt++)U(ut[Tt],gt);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),N===null&&tt.isPerspectiveCamera&&(N={camera:tt,fov:tt.fov,zoom:tt.zoom}),G(tt,F,gt)};function G(tt,ht,dt){dt===null?tt.matrix.copy(ht.matrixWorld):(tt.matrix.copy(dt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ht.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ht.projectionMatrix),tt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=za*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function(tt){return _[tt]};let X=null;function lt(tt,ht){if(f=ht.getViewerPose(c||o),m=ht,f!==null){let dt=f.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let gt=!1;dt.length!==F.cameras.length&&(F.cameras.length=0,gt=!0);for(let St=0;St<dt.length;St++){let jt=dt[St],de=null;if(u!==null)de=u.getViewport(jt);else{let Ae=v.getViewSubImage(d,jt);de=Ae.viewport,St===0&&(t.setRenderTargetTextures(y,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(y))}let Zt=D[St];Zt===void 0&&(Zt=new Pn,Zt.layers.enable(St),Zt.viewport=new Te,D[St]=Zt),Zt.matrix.fromArray(jt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(jt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(de.x,de.y,de.width,de.height),St===0&&(F.matrix.copy(Zt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),gt===!0&&F.cameras.push(Zt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){v=n.getBinding();let St=v.getDepthInformation(dt[0]);St&&St.isValid&&St.texture&&x.init(St,s.renderState)}if(ut&&ut.includes("camera-access")&&b){t.state.unbindTexture(),v=n.getBinding();for(let St=0;St<dt.length;St++){let jt=dt[St].camera;if(jt){let de=_[jt];de||(de=new ho,_[jt]=de);let Zt=v.getCameraImage(jt);de.sourceTexture=Zt}}}}for(let dt=0;dt<L.length;dt++){let gt=w[dt],ut=L[dt];gt!==null&&ut!==void 0&&ut.update(gt,ht,c||o)}X&&X(tt,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let h=new Jd;h.setAnimationLoop(lt),this.setAnimationLoop=function(tt){X=tt},this.dispose=function(){}}},V_=new ke,rp=new me;rp.set(-1,0,0,0,1,0,0,0,1);function H_(i,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,Hh(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,M,C,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),v(x,_)):_.isMeshPhongMaterial?(r(x,_),f(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),d(x,_),_.isMeshPhysicalMaterial&&u(x,_,y)):_.isMeshMatcapMaterial?(r(x,_),m(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),b(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(o(x,_),_.isLineDashedMaterial&&a(x,_)):_.isPointsMaterial?l(x,_,M,C):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===xn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===xn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let M=t.get(_),C=M.envMap,y=M.envMapRotation;C&&(x.envMap.value=C,x.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(rp),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function o(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function a(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,M,C){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*M,x.scale.value=C*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function f(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function v(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function u(x,_,M){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===xn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,_){_.matcap&&(x.matcap.value=_.matcap)}function b(x,_){let M=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W_(i,t,e,n){let s={},r={};function o(M,C){let y=C.program;n.uniformBlockBinding(M,y,s[M.id])}function a(M,C){let y=s[M.id];y===void 0&&(m(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",x));let L=C.program;n.updateUBOMapping(M,L);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let C=i.createBuffer(),y=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,y,L),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],y=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let w=0,p=y.length;w<p;w++){let S=y[w];if(Array.isArray(S))for(let N=0,A=S.length;N<A;N++)f(S[N],w,N,L);else f(S,w,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,C,y,L){if(d(M,C,y,L)===!0){let w=M.__offset,p=M.value;if(Array.isArray(p)){let S=0;for(let N=0;N<p.length;N++){let A=p[N],O=b(A,!0);v(A,M.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else v(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function v(M,C,y){typeof M=="number"||typeof M=="boolean"?C[y]=M:M.isMatrix3?(C[y]=M.elements[0],C[y+1]=M.elements[1],C[y+2]=M.elements[2],C[y+3]=0,C[y+4]=M.elements[3],C[y+5]=M.elements[4],C[y+6]=M.elements[5],C[y+7]=0,C[y+8]=M.elements[6],C[y+9]=M.elements[7],C[y+10]=M.elements[8],C[y+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-y),y):M.toArray(C,y)}function d(M,C,y,L){let w=M.value,p=C+"_"+y;if(Array.isArray(w)){L[p]===void 0&&(L[p]=[]);let S=L[p],N=!1;for(let A=0;A<w.length;A++)u(w[A],S,A)===!0&&(N=!0);return N}return u(w,L,p)}function u(M,C,y){if(C[y]===void 0)return typeof M=="number"||typeof M=="boolean"?C[y]=M:ArrayBuffer.isView(M)?C[y]=M.slice():C[y]=M.clone(),!0;{let L=C[y];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return C[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function m(M){let C=M.uniforms,y=0,L=16;for(let p=0,S=C.length;p<S;p++){let N=Array.isArray(C[p])?C[p]:[C[p]];for(let A=0,O=N.length;A<O;A++){let D=N[A],F=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(C[p])||Array.isArray(D.value),k=y;for(let B=0,P=F.length;B<P;B++){let U=F[B],G=b(U,I),X=y%L,lt=X%G.boundary,h=X+lt;y+=lt,h!==0&&L-h<G.storage&&(y+=L-h),B===0&&(k=y),y+=G.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((y-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let w=y%L;return w>0&&(y+=L-w),M.__size=y,M.__cache={},this}function b(M,C){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):re("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(M){let C=M.target;C.removeEventListener("dispose",x),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:_}}var X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function q_(){return Ti===null&&(Ti=new ro(X_,16,16,us,Vn),Ti.name="DFG_LUT",Ti.minFilter=Qe,Ti.magFilter=Qe,Ti.wrapS=xi,Ti.wrapT=xi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var oc=class{constructor(t={}){let{canvas:e=gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:d=!1,outputBufferType:u=kn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let b=u,x=new Set([bl,Sl,Ml]),_=new Set([kn,ci,Sr,Ns,vl,_l]),M=new Uint32Array(4),C=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,w=null,p=[],S=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,O=!1,D=null,F=null,I=null,k=null;this._outputColorSpace=Fn;let V=0,B=0,P=null,U=-1,G=null,X=new Te,lt=new Te,h=null,tt=new xe(0),ht=0,dt=e.width,gt=e.height,ut=1,Tt=null,Qt=null,St=new Te(0,0,dt,gt),jt=new Te(0,0,dt,gt),de=!1,Zt=new Cs,Ae=new Ha,ve=!1,Ve=!1,Ce=new ke,rn=new $,Ze=new Te,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tn=!1;function Re(){return P===null?ut:1}let J=n;function yn(E,Z){return e.getContext(E,Z)}let Oe,He,Rt,oe,ne,pe,z,T,nt,yt,pt,Et,Ct,at,ct,Pt,Wt,H,ot,_t,At,Nt,Ut;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),J===null){let Z="webgl2";if(J=yn(Z,E),J===null)throw yn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(E){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),ce("WebGLRenderer: "+E.message),E}function ie(){Oe=new iv(J),Oe.init(),At=new z_(J,Oe),He=new qx(J,Oe,t,At),Rt=new O_(J,Oe),He.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),F=J.createFramebuffer(),I=J.createFramebuffer(),k=J.createFramebuffer(),oe=new ov(J),ne=new b_,pe=new B_(J,Oe,Rt,ne,He,At,oe),z=new nv(A),T=new r0(J),Nt=new Wx(J,T),nt=new sv(J,T,oe,Nt),yt=new lv(J,nt,T,Nt,oe),H=new av(J,He,pe),ct=new Yx(ne),pt=new S_(A,z,Oe,He,Nt,ct),Et=new H_(A,ne),Ct=new A_,at=new I_(Oe),Wt=new Hx(A,z,Rt,yt,m,l),Pt=new F_(A,yt,He),Ut=new W_(J,oe,He,Rt),ot=new Xx(J,Oe,oe),_t=new rv(J,Oe,oe),oe.programs=pt.programs,A.capabilities=He,A.extensions=Oe,A.properties=ne,A.renderLists=Ct,A.shadowMap=Pt,A.state=Rt,A.info=oe}b!==kn&&(N=new hv(b,e.width,e.height,a,s,r));let Mt=new lu(A,J);this.xr=Mt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let E=Oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(E){E===void 0||E===ut||(ut=E,this.setSize(dt,gt,!1))},this.getSize=function(E){return E.set(dt,gt)},this.setSize=function(E,Z,rt=!0){if(Mt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=E,gt=Z,e.width=Math.floor(E*ut),e.height=Math.floor(Z*ut),rt===!0&&(e.style.width=E+"px",e.style.height=Z+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(dt*ut,gt*ut).floor()},this.setDrawingBufferSize=function(E,Z,rt){dt=E,gt=Z,ut=rt,e.width=Math.floor(E*rt),e.height=Math.floor(Z*rt),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.setEffects=function(E){if(b===kn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Z=0;Z<E.length;Z++)if(E[Z].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(X)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,Z,rt,et){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,Z,rt,et),Rt.viewport(X.copy(St).multiplyScalar(Re()).round())},this.getScissor=function(E){return E.copy(jt)},this.setScissor=function(E,Z,rt,et){E.isVector4?jt.set(E.x,E.y,E.z,E.w):jt.set(E,Z,rt,et),Rt.scissor(lt.copy(jt).multiplyScalar(Re()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(E){Rt.setScissorTest(de=E)},this.setOpaqueSort=function(E){Tt=E},this.setTransparentSort=function(E){Qt=E},this.getClearColor=function(E){return E.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(E=!0,Z=!0,rt=!0){let et=0;if(E){let it=!1;if(P!==null){let It=P.texture.format;it=x.has(It)}if(it){let It=P.texture.type,Gt=_.has(It),Lt=Wt.getClearColor(),Ft=Wt.getClearAlpha(),ee=Lt.r,se=Lt.g,_e=Lt.b;Gt?(M[0]=ee,M[1]=se,M[2]=_e,M[3]=Ft,J.clearBufferuiv(J.COLOR,0,M)):(C[0]=ee,C[1]=se,C[2]=_e,C[3]=Ft,J.clearBufferiv(J.COLOR,0,C))}else et|=J.COLOR_BUFFER_BIT}Z&&(et|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(et|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&J.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),N!==null&&N.dispose(),Wt.dispose(),Ct.dispose(),at.dispose(),pe.dispose(),ne.dispose(),z.dispose(),yt.dispose(),nt.dispose(),Nt.dispose(),Ut.dispose(),pt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",zo),Mt.removeEventListener("sessionend",ko),En.stop()};function Xt(E){E.preventDefault(),kh("WebGLRenderer: Context Lost."),O=!0}function Bt(){kh("WebGLRenderer: Context Restored."),O=!1;let E=oe.autoReset,Z=Pt.enabled,rt=Pt.autoUpdate,et=Pt.needsUpdate,it=Pt.type;ie(),oe.autoReset=E,Pt.enabled=Z,Pt.autoUpdate=rt,Pt.needsUpdate=et,Pt.type=it}function wt(E){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function fe(E){let Z=E.target;Z.removeEventListener("dispose",fe),Je(Z)}function Je(E){We(E),ne.remove(E)}function We(E){let Z=ne.get(E).programs;Z!==void 0&&(Z.forEach(function(rt){pt.releaseProgram(rt)}),(E.isShaderMaterial||E.isNodeMaterial)&&pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,rt,et,it,It){Z===null&&(Z=_n);let Gt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Lt=Ji(E,Z,rt,et,it);Rt.setMaterial(et,Gt);let Ft=rt.index,ee=1;if(et.wireframe===!0){if(Ft=nt.getWireframeAttribute(rt),Ft===void 0)return;ee=2}let se=rt.drawRange,_e=rt.attributes.position,qt=se.start*ee,ye=(se.start+se.count)*ee;It!==null&&(qt=Math.max(qt,It.start*ee),ye=Math.min(ye,(It.start+It.count)*ee)),Ft!==null?(qt=Math.max(qt,0),ye=Math.min(ye,Ft.count)):_e!=null&&(qt=Math.max(qt,0),ye=Math.min(ye,_e.count));let Xe=ye-qt;if(Xe<0||Xe===1/0)return;Nt.setup(it,et,Lt,rt,Ft);let Be,Ue=ot;if(Ft!==null&&(Be=T.get(Ft),Ue=_t,Ue.setIndex(Be)),it.isMesh)et.wireframe===!0?(Rt.setLineWidth(et.wireframeLinewidth*Re()),Ue.setMode(J.LINES)):Ue.setMode(J.TRIANGLES);else if(it.isLine){let en=et.linewidth;en===void 0&&(en=1),Rt.setLineWidth(en*Re()),it.isLineSegments?Ue.setMode(J.LINES):it.isLineLoop?Ue.setMode(J.LINE_LOOP):Ue.setMode(J.LINE_STRIP)}else it.isPoints?Ue.setMode(J.POINTS):it.isSprite&&Ue.setMode(J.TRIANGLES);if(it.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Ue.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let en=it._multiDrawStarts,Ht=it._multiDrawCounts,dn=it._multiDrawCount,Ie=Ft?T.get(Ft).bytesPerElement:1,di=ne.get(et).currentProgram.getUniforms();for(let on=0;on<dn;on++)di.setValue(J,"_gl_DrawID",on),Ue.render(en[on]/Ie,Ht[on])}else if(it.isInstancedMesh)Ue.renderInstances(qt,Xe,it.count);else if(rt.isInstancedBufferGeometry){let en=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ht=Math.min(rt.instanceCount,en);Ue.renderInstances(qt,Xe,Ht)}else Ue.render(qt,Xe)};function Os(E,Z,rt,et){D!==null&&E.isNodeMaterial&&D.setObject(et,E),ve===!0&&ct.setState(E,rt,!1),E.transparent===!0&&E.side===Ye&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,Cn(E,Z,et),E.side=bi,E.needsUpdate=!0,Cn(E,Z,et),E.side=Ye):Cn(E,Z,et)}this.compile=function(E,Z,rt=null){rt===null&&(rt=E),D!==null&&D.renderStart(E,Z,rt),w=at.get(rt),w.init(Z),S.push(w),rt.traverseVisible(function(it){it.isLight&&it.layers.test(Z.layers)&&(w.pushLight(it),it.castShadow&&w.pushShadow(it))}),E!==rt&&E.traverseVisible(function(it){it.isLight&&it.layers.test(Z.layers)&&(w.pushLight(it),it.castShadow&&w.pushShadow(it))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Ve=this.localClippingEnabled,ve=ct.init(this.clippingPlanes,Ve),ve===!0&&ct.setGlobalState(this.clippingPlanes,Z),D!==null&&Pt.render(w.state.shadowsArray,rt,Z);let et=new Set;return E.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let It=it.material;if(It)if(Array.isArray(It))for(let Gt=0;Gt<It.length;Gt++){let Lt=It[Gt];Os(Lt,rt,Z,it),et.add(Lt)}else Os(It,rt,Z,it),et.add(It)}),w=S.pop(),D!==null&&D.renderEnd(),et},this.compileAsync=function(E,Z,rt=null){let et=this.compile(E,Z,rt);return new Promise(it=>{function It(){if(et.forEach(function(Gt){let Ft=ne.get(Gt).currentProgram;(Ft===void 0||Ft.isReady())&&et.delete(Gt)}),et.size===0){it(E);return}setTimeout(It,10)}Oe.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ln=null;function Bs(E){Ln&&Ln(E)}function zo(){En.stop()}function ko(){En.start()}let En=new Jd;En.setAnimationLoop(Bs),typeof self!="undefined"&&En.setContext(self),this.setAnimationLoop=function(E){Ln=E,Mt.setAnimationLoop(E),E===null?En.stop():En.start()},Mt.addEventListener("sessionstart",zo),Mt.addEventListener("sessionend",ko),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;D!==null&&D.renderStart(E,Z);let rt=Mt.enabled===!0&&Mt.isPresenting===!0,et=N!==null&&(P===null||rt)&&N.begin(A,P);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(Z),Z=Mt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,Z,P),w=at.get(E,S.length),w.init(Z),w.state.textureUnits=pe.getTextureUnits(),S.push(w),Ce.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Ae.setFromArrayCamera(Z):Zt.setFromProjectionMatrix(Ce,Zn,Z.reversedDepth),Ve=this.localClippingEnabled,ve=ct.init(this.clippingPlanes,Ve),L=Ct.get(E,p.length),L.init(),p.push(L),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Gt=A.xr.getDepthSensingMesh();Gt!==null&&Nn(Gt,Z,-1/0,A.sortObjects)}Nn(E,Z,0,A.sortObjects),L.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&L.sort(Tt,Qt),Tn=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Tn&&Wt.addToRenderList(L,E),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ct.beginShadows();let it=w.state.shadowsArray;if(Pt.render(it,E,Z),ve===!0&&ct.endShadows(),(et&&N.hasRenderPass())===!1){let Gt=L.opaque,Lt=L.transmissive;if(w.setupLights(),Z.isArrayCamera){let Ft=Z.cameras;if(Lt.length>0)for(let ee=0,se=Ft.length;ee<se;ee++){let _e=Ft[ee];Xn(Gt,Lt,E,_e)}Tn&&Wt.render(E);for(let ee=0,se=Ft.length;ee<se;ee++){let _e=Ft[ee];xs(L,E,_e,_e.viewport)}}else Lt.length>0&&Xn(Gt,Lt,E,Z),Tn&&Wt.render(E),xs(L,E,Z)}P!==null&&B===0&&(pe.updateMultisampleRenderTarget(P),pe.updateRenderTargetMipmap(P)),et&&N.end(A),E.isScene===!0&&E.onAfterRender(A,E,Z),Nt.resetDefaultState(),U=-1,G=null,S.pop(),S.length>0?(w=S[S.length-1],pe.setTextureUnits(w.state.textureUnits),ve===!0&&ct.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?L=p[p.length-1]:L=null,D!==null&&D.renderEnd()};function Nn(E,Z,rt,et){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)rt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Gt=Z.isArrayCamera?Ae:Zt;if(!E.frustumCulled||E.intersectsFrustum(Gt)){et&&Ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ce);let Lt=yt.update(E),Ft=E.material;Ft.visible&&L.push(E,Lt,Ft,rt,Ze.z,null,Z)}}else if(E.isMesh||E.isLine||E.isPoints){let Gt=Z.isArrayCamera?Ae:Zt;if(!E.frustumCulled||E.intersectsFrustum(Gt)){let Lt=yt.update(E),Ft=E.material;if(et&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ze.copy(E.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ze.copy(Lt.boundingSphere.center)),Ze.applyMatrix4(E.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ft)){let ee=Lt.groups;for(let se=0,_e=ee.length;se<_e;se++){let qt=ee[se],ye=Ft[qt.materialIndex];ye&&ye.visible&&L.push(E,Lt,ye,rt,Ze.z,qt,Z)}}else Ft.visible&&L.push(E,Lt,Ft,rt,Ze.z,null,Z)}}}let It=E.children;for(let Gt=0,Lt=It.length;Gt<Lt;Gt++)Nn(It[Gt],Z,rt,et)}function xs(E,Z,rt,et){let{opaque:it,transmissive:It,transparent:Gt}=E;w.setupLightsView(rt),ve===!0&&ct.setGlobalState(A.clippingPlanes,rt),et&&Rt.viewport(X.copy(et)),it.length>0&&zs(it,Z,rt),It.length>0&&zs(It,Z,rt),Gt.length>0&&zs(Gt,Z,rt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Xn(E,Z,rt,et){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[et.id]===void 0){let qt=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[et.id]=new gn(1,1,{generateMipmaps:!0,type:qt?Vn:kn,minFilter:li,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let It=w.state.transmissionRenderTarget[et.id],Gt=et.viewport||X;It.setSize(Gt.z*A.transmissionResolutionScale,Gt.w*A.transmissionResolutionScale);let Lt=A.getRenderTarget(),Ft=A.getActiveCubeFace(),ee=A.getActiveMipmapLevel();A.setRenderTarget(It),A.getClearColor(tt),ht=A.getClearAlpha(),ht<1&&A.setClearColor(16777215,.5),A.clear(),Tn&&Wt.render(rt);let se=A.toneMapping;A.toneMapping=wi;let _e=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),w.setupLightsView(et),ve===!0&&ct.setGlobalState(A.clippingPlanes,et),zs(E,rt,et),pe.updateMultisampleRenderTarget(It),pe.updateRenderTargetMipmap(It),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ye=0,Xe=Z.length;ye<Xe;ye++){let Be=Z[ye],{object:Ue,geometry:en,material:Ht,group:dn}=Be;if(Ht.side===Ye&&Ue.layers.test(et.layers)){let Ie=Ht.side;Ht.side=xn,Ht.needsUpdate=!0,Yi(Ue,rt,et,en,Ht,dn),Ht.side=Ie,Ht.needsUpdate=!0,qt=!0}}qt===!0&&(pe.updateMultisampleRenderTarget(It),pe.updateRenderTargetMipmap(It))}A.setRenderTarget(Lt,Ft,ee),A.setClearColor(tt,ht),_e!==void 0&&(et.viewport=_e),A.toneMapping=se}function zs(E,Z,rt){let et=Z.isScene===!0?Z.overrideMaterial:null;for(let it=0,It=E.length;it<It;it++){let Gt=E[it],{object:Lt,geometry:Ft,group:ee}=Gt,se=Gt.material;se.allowOverride===!0&&et!==null&&(se=et),Lt.layers.test(rt.layers)&&Yi(Lt,Z,rt,Ft,se,ee)}}function Yi(E,Z,rt,et,it,It){D!==null&&it.isNodeMaterial&&D.setObject(E,it),E.onBeforeRender(A,Z,rt,et,it,It),E.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),it.onBeforeRender(A,Z,rt,et,E,It),it.transparent===!0&&it.side===Ye&&it.forceSinglePass===!1?(it.side=xn,it.needsUpdate=!0,A.renderBufferDirect(rt,Z,et,it,E,It),it.side=bi,it.needsUpdate=!0,A.renderBufferDirect(rt,Z,et,it,E,It),it.side=Ye):A.renderBufferDirect(rt,Z,et,it,E,It),E.onAfterRender(A,Z,rt,et,it,It)}function ks(E){let Z=0;for(let rt of E)rt.texture!==null&&Z++;return Z}function Cn(E,Z,rt){Z.isScene!==!0&&(Z=_n);let et=ne.get(E),it=w.state.lights,It=w.state.shadowsArray,Gt=it.state.version,Lt=pt.getParameters(E,it.state,It,Z,rt,w.state.lightProbeGridArray),Ft=pt.getProgramCacheKey(Lt),ee=et.programs;et.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Z.environment:null,et.fog=Z.fog;let se=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;et.envMap=z.get(E.envMap||et.environment,se),et.envMapRotation=et.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,ee===void 0&&(E.addEventListener("dispose",fe),ee=new Map,et.programs=ee,et.programVariants=new Map);let _e=ee.get(Ft);if(_e!==void 0){if(et.currentProgram===_e&&et.lightsStateVersion===Gt)return Gs(E,Lt),_e}else Lt.uniforms=pt.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,rt,Lt),E.onBeforeCompile(Lt,A),_e=pt.acquireProgram(Lt,Ft),ee.set(Ft,_e),et.uniforms=Lt.uniforms;let qt=et.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=ct.uniform),Gs(E,Lt),et.needsLights=Rn(E),et.lightsStateVersion=Gt,et.needsLights&&(qt.ambientLightColor.value=it.state.ambient,qt.sunLights.value=it.state.sun,qt.sunLightShadows.value=it.state.sunShadow,qt.directionalLights.value=it.state.directional,qt.directionalLightShadows.value=it.state.directionalShadow,qt.spotLights.value=it.state.spot,qt.spotLightShadows.value=it.state.spotShadow,qt.rectAreaLights.value=it.state.rectArea,qt.ltc_1.value=it.state.rectAreaLTC1,qt.ltc_2.value=it.state.rectAreaLTC2,qt.pointLights.value=it.state.point,qt.pointLightShadows.value=it.state.pointShadow,qt.hemisphereLights.value=it.state.hemi,qt.sunShadowMatrix.value=it.state.sunShadowMatrix,qt.sunShadowCascade.value=it.state.sunShadowCascade,qt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,qt.spotLightMatrix.value=it.state.spotLightMatrix,qt.spotLightMap.value=it.state.spotLightMap,qt.pointShadowMatrix.value=it.state.pointShadowMatrix),et.numLightProbeGrids=ks(w.state.lightProbeGridArray),et.currentProgram=_e,et.uniformsList=null,_e}function $n(E,Z,rt,et,it){let It=ne.get(E),Gt=It.currentProgram.id+","+et+","+it,Lt=It.programVariants.get(Gt);return Lt===void 0?(Lt=Cn(E,Z,rt),It.programVariants.set(Gt,Lt)):(It.currentProgram=Lt,It.uniformsList=null,It.outputColorSpace=et,It.toneMapping=it),Lt}function Zi(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=wr.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function Gs(E,Z){let rt=ne.get(E);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function Ji(E,Z,rt,et,it){Z.isScene!==!0&&(Z=_n),pe.resetTextureUnits();let It=Z.fog,Gt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?Z.environment:null,Lt=P===null?A.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:be.workingColorSpace,Ft=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,ee=z.get(et.envMap||Gt,Ft),se=et.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,_e=!!rt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),qt=!!rt.morphAttributes.position,ye=!!rt.morphAttributes.normal,Xe=!!rt.morphAttributes.color,Be=wi;et.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Be=A.toneMapping);let Ue=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,en=Ue!==void 0?Ue.length:0,Ht=ne.get(et),dn=w.state.lights;if(ve===!0&&(Ve===!0||E!==G)){let ze=E===G&&et.id===U;ct.setState(et,E,ze)}let Ie=!1,di=!1;et.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==dn.state.version||it.isBatchedMesh&&Ht.batching===!1||!it.isBatchedMesh&&Ht.batching===!0||it.isBatchedMesh&&Ht.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Ht.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Ht.instancing===!1||!it.isInstancedMesh&&Ht.instancing===!0||it.isSkinnedMesh&&Ht.skinning===!1||!it.isSkinnedMesh&&Ht.skinning===!0||it.isInstancedMesh&&Ht.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ht.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Ht.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Ht.instancingMorph===!1&&it.morphTexture!==null||Ht.envMap!==ee||et.fog===!0&&Ht.fog!==It||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ct.numPlanes||Ht.numIntersection!==ct.numIntersection)||Ht.vertexAlphas!==se||Ht.vertexTangents!==_e||Ht.morphTargets!==qt||Ht.morphNormals!==ye||Ht.morphColors!==Xe||Ht.morphTargetsCount!==en||Ht.numLightProbeGrids!==ks(w.state.lightProbeGridArray)?Ie=!0:(Ht.outputColorSpace!==Lt||Ht.toneMapping!==Be)&&(di=!0):(Ie=!0,Ht.__version=et.version);let on=Ht.currentProgram;(Ie===!0||di===!0)&&(on=di===!0?$n(et,Z,it,Lt,Be):Cn(et,Z,it),D&&et.isNodeMaterial&&D.onUpdateProgram(et,on,Ht));let Ki=!1,pi=!1,Li=!1,Pe=on.getUniforms(),Ke=Ht.uniforms;if(Rt.useProgram(on.program)&&(Ki=!0,pi=!0,Li=!0),et.id!==U&&(U=et.id,pi=!0),Ki||G!==E){Rt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pe.setValue(J,"projectionMatrix",E.projectionMatrix),Pe.setValue(J,"viewMatrix",E.matrixWorldInverse);let nn=Pe.map.cameraPosition;nn!==void 0&&nn.setValue(J,rn.setFromMatrixPosition(E.matrixWorld)),He.logarithmicDepthBuffer&&Pe.setValue(J,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Pe.setValue(J,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,pi=!0,Li=!0)}if(Ht.needsLights&&(dn.state.sunShadowMap.length>0&&Pe.setValue(J,"sunShadowMap",dn.state.sunShadowMap,pe),dn.state.directionalShadowMap.length>0&&Pe.setValue(J,"directionalShadowMap",dn.state.directionalShadowMap,pe),dn.state.spotShadowMap.length>0&&Pe.setValue(J,"spotShadowMap",dn.state.spotShadowMap,pe),dn.state.pointShadowMap.length>0&&Pe.setValue(J,"pointShadowMap",dn.state.pointShadowMap,pe)),it.isSkinnedMesh){Pe.setOptional(J,it,"bindMatrix"),Pe.setOptional(J,it,"bindMatrixInverse");let ze=it.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Pe.setValue(J,"boneTexture",ze.boneTexture,pe))}it.isBatchedMesh&&(Pe.setOptional(J,it,"batchingTexture"),Pe.setValue(J,"batchingTexture",it._matricesTexture,pe),Pe.setOptional(J,it,"batchingIdTexture"),Pe.setValue(J,"batchingIdTexture",it._indirectTexture,pe),Pe.setOptional(J,it,"batchingColorTexture"),it._colorsTexture!==null&&Pe.setValue(J,"batchingColorTexture",it._colorsTexture,pe));let Mn=rt.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&H.update(it,rt,on),(pi||Ht.receiveShadow!==it.receiveShadow)&&(Ht.receiveShadow=it.receiveShadow,Pe.setValue(J,"receiveShadow",it.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&Z.environment!==null&&(Ke.envMapIntensity.value=Z.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=q_()),pi){if(Pe.setValue(J,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&Pi(Ke,Li),It&&et.fog===!0&&Et.refreshFogUniforms(Ke,It),Et.refreshMaterialUniforms(Ke,et,ut,gt,w.state.transmissionRenderTarget[E.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let ze=y,nn=0;for(let ln of w.state.lightProbeGridArray)ln.texture!==null&&(ze.textures[nn]=ln.texture,ze.min[nn]=ln.boundingBox.min,ze.max[nn]=ln.boundingBox.max,ze.resolution[nn]=ln.resolution,ze.intensity[nn]=ln.intensity,nn++);for(let ln in ze)ze[ln].length=nn;Ke.probesSH.value=ze.textures,Ke.probesMin.value=ze.min,Ke.probesMax.value=ze.max,Ke.probesResolution.value=ze.resolution,Ke.probesIntensity.value=ze.intensity}wr.upload(J,Zi(Ht),Ke,pe)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(wr.upload(J,Zi(Ht),Ke,pe),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Pe.setValue(J,"center",it.center),Pe.setValue(J,"modelViewMatrix",it.modelViewMatrix),Pe.setValue(J,"normalMatrix",it.normalMatrix),Pe.setValue(J,"modelMatrix",it.matrixWorld),et.uniformsGroups!==void 0){let ze=et.uniformsGroups;for(let nn=0,ln=ze.length;nn<ln;nn++){let Go=ze[nn];Ut.update(Go,on),Ut.bind(Go,on)}}return on}function Pi(E,Z){E.ambientLightColor.needsUpdate=Z,E.sunLights.needsUpdate=Z,E.sunLightShadows.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function Rn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,Z,rt){let et=ne.get(E);et.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ne.get(E.texture).__webglTexture=Z,ne.get(E.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:rt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Z){let rt=ne.get(E);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,rt=0){P=E,V=Z,B=rt;let et=null,it=!1,It=!1;if(E){let Lt=ne.get(E);if(Lt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(J.FRAMEBUFFER,Lt.__webglFramebuffer),X.copy(E.viewport),lt.copy(E.scissor),h=E.scissorTest,Rt.viewport(X),Rt.scissor(lt),Rt.setScissorTest(h),U=-1;return}else if(Lt.__webglFramebuffer===void 0)pe.setupRenderTarget(E);else if(Lt.__hasExternalTextures)pe.rebindTextures(E,ne.get(E.texture).__webglTexture,ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let se=E.depthTexture;if(Lt.__boundDepthTexture!==se){if(se!==null&&ne.has(se)&&(E.width!==se.image.width||E.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(It=!0);let ee=ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ee[Z])?et=ee[Z][rt]:et=ee[Z],it=!0):E.samples>0&&pe.useMultisampledRTT(E)===!1?et=ne.get(E).__webglMultisampledFramebuffer:Array.isArray(ee)?et=ee[rt]:et=ee,X.copy(E.viewport),lt.copy(E.scissor),h=E.scissorTest}else X.copy(St).multiplyScalar(ut).round(),lt.copy(jt).multiplyScalar(ut).round(),h=de;if(rt!==0&&(et=F),Rt.bindFramebuffer(J.FRAMEBUFFER,et)&&Rt.drawBuffers(E,et),Rt.viewport(X),Rt.scissor(lt),Rt.setScissorTest(h),it){let Lt=ne.get(E.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Lt.__webglTexture,rt)}else if(It){let Lt=Z;for(let Ft=0;Ft<E.textures.length;Ft++){let ee=ne.get(E.textures[Ft]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Ft,ee.__webglTexture,rt,Lt)}}else if(E!==null&&rt!==0){let Lt=ne.get(E.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Lt.__webglTexture,rt)}U=-1};function Ii(E){let Z=ne.get(E);return(Z.__readFormat!==E.format||Z.__readType!==E.type)&&(Z.__readFormat=E.format,Z.__readType=E.type,Z.__formatReadable=He.textureFormatReadable(E.format),Z.__typeReadable=He.textureTypeReadable(E.type)),Z}this.readRenderTargetPixels=function(E,Z,rt,et,it,It,Gt,Lt=0){if(!(E&&E.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let ee=Rt.getBoundFramebuffer(J.READ_FRAMEBUFFER);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,Ft);try{let se=E.textures[Lt],_e=se.format,qt=se.type;E.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Lt);let ye=Ii(se);if(ye.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-et&&rt>=0&&rt<=E.height-it&&J.readPixels(Z,rt,et,it,At.convert(_e),At.convert(qt),It)}finally{Rt.bindFramebuffer(J.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(E,Z,rt,et,it,It,Gt,Lt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(Z>=0&&Z<=E.width-et&&rt>=0&&rt<=E.height-it){let ee=Rt.getBoundFramebuffer(J.READ_FRAMEBUFFER);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,Ft);let se=E.textures[Lt],_e=se.format,qt=se.type;E.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Lt);let ye=Ii(se);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Xe),J.bufferData(J.PIXEL_PACK_BUFFER,It.byteLength,J.STREAM_READ),J.readPixels(Z,rt,et,it,At.convert(_e),At.convert(qt),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(J.READ_FRAMEBUFFER,ee);let Be=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await vd(J,Be,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Xe),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,It),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Xe),J.deleteSync(Be),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Z=null,rt=0){let et=Math.pow(2,-rt),it=Math.floor(E.image.width*et),It=Math.floor(E.image.height*et),Gt=Z!==null?Z.x:0,Lt=Z!==null?Z.y:0;pe.setTexture2D(E,0),Rt.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,rt,0,0,Gt,Lt,it,It),Rt.unbindTexture()},this.copyTextureToTexture=function(E,Z,rt=null,et=null,it=0,It=0){let Gt,Lt,Ft,ee,se,_e,qt,ye,Xe,Be=E.isCompressedTexture?E.mipmaps[It]:E.image;if(rt!==null)Gt=rt.max.x-rt.min.x,Lt=rt.max.y-rt.min.y,Ft=rt.isBox3?rt.max.z-rt.min.z:1,ee=rt.min.x,se=rt.min.y,_e=rt.isBox3?rt.min.z:0;else{let Pe=Math.pow(2,-it);Gt=Math.floor(E.width*Pe),Lt=Math.floor(E.height*Pe),E.isDataArrayTexture?Ft=Be.depth:E.isData3DTexture?Ft=Math.floor(Be.depth*Pe):Ft=1,ee=0,se=0,_e=0}et!==null?(qt=et.x,ye=et.y,Xe=et.z):(qt=0,ye=0,Xe=0);let Ue=At.convert(Z.format),en=At.convert(Z.type),Ht;Z.isData3DTexture?(pe.setTexture3D(Z,0),Ht=J.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(pe.setTexture2DArray(Z,0),Ht=J.TEXTURE_2D_ARRAY):(pe.setTexture2D(Z,0),Ht=J.TEXTURE_2D),Rt.activeTexture(J.TEXTURE0),Rt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,Z.flipY),Rt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Rt.pixelStorei(J.UNPACK_ALIGNMENT,Z.unpackAlignment);let dn=Rt.getParameter(J.UNPACK_ROW_LENGTH),Ie=Rt.getParameter(J.UNPACK_IMAGE_HEIGHT),di=Rt.getParameter(J.UNPACK_SKIP_PIXELS),on=Rt.getParameter(J.UNPACK_SKIP_ROWS),Ki=Rt.getParameter(J.UNPACK_SKIP_IMAGES);Rt.pixelStorei(J.UNPACK_ROW_LENGTH,Be.width),Rt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Be.height),Rt.pixelStorei(J.UNPACK_SKIP_PIXELS,ee),Rt.pixelStorei(J.UNPACK_SKIP_ROWS,se),Rt.pixelStorei(J.UNPACK_SKIP_IMAGES,_e);let pi=E.isDataArrayTexture||E.isData3DTexture,Li=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isDepthTexture){let Pe=ne.get(E),Ke=ne.get(Z),Mn=ne.get(Pe.__renderTarget),ze=ne.get(Ke.__renderTarget);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let nn=0;nn<Ft;nn++)pi&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ne.get(E).__webglTexture,it,_e+nn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ne.get(Z).__webglTexture,It,Xe+nn)),J.blitFramebuffer(ee,se,ee+Gt,se+Lt,qt,ye,qt+Gt,ye+Lt,J.DEPTH_BUFFER_BIT,J.NEAREST);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(it!==0||E.isRenderTargetTexture||ne.has(E)){let Pe=ne.get(E),Ke=ne.get(Z);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,I),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,k);for(let Mn=0;Mn<Ft;Mn++)pi?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Pe.__webglTexture,it,_e+Mn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Pe.__webglTexture,it),Li?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ke.__webglTexture,It,Xe+Mn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ke.__webglTexture,It),it!==0?J.blitFramebuffer(ee,se,ee+Gt,se+Lt,qt,ye,qt+Gt,ye+Lt,J.COLOR_BUFFER_BIT,J.NEAREST):Li?J.copyTexSubImage3D(Ht,It,qt,ye,Xe+Mn,ee,se,Gt,Lt):J.copyTexSubImage2D(Ht,It,qt,ye,ee,se,Gt,Lt);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Li?E.isDataTexture||E.isData3DTexture?J.texSubImage3D(Ht,It,qt,ye,Xe,Gt,Lt,Ft,Ue,en,Be.data):Z.isCompressedArrayTexture?J.compressedTexSubImage3D(Ht,It,qt,ye,Xe,Be.width,Be.height,Ft,Ue,Be.data):J.texSubImage3D(Ht,It,qt,ye,Xe,Gt,Lt,Ft,Ue,en,Be):E.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,It,qt,ye,Gt,Lt,Ue,en,Be.data):E.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,It,qt,ye,Be.width,Be.height,Ue,Be.data):J.texSubImage2D(J.TEXTURE_2D,It,qt,ye,Gt,Lt,Ue,en,Be);Rt.pixelStorei(J.UNPACK_ROW_LENGTH,dn),Rt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ie),Rt.pixelStorei(J.UNPACK_SKIP_PIXELS,di),Rt.pixelStorei(J.UNPACK_SKIP_ROWS,on),Rt.pixelStorei(J.UNPACK_SKIP_IMAGES,Ki),It===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&J.generateMipmap(Ht),Rt.unbindTexture()},this.initRenderTarget=function(E){ne.get(E).__webglFramebuffer===void 0&&pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?pe.setTextureCube(E,0):E.isData3DTexture?pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?pe.setTexture2DArray(E,0):pe.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){V=0,B=0,P=null,Rt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Xi=Math.PI*2,ue=500,an=60,vn=12,fs=Math.ceil((ue+an*2)/vn),hc=ue+an*2,cc=(()=>{let i=Math.hypot(-.08,1,.98);return{x:-.08/i,y:1/i,z:.98/i}})(),uc=-cc.x/cc.y,fc=cc.z/cc.y,Kt=(i,t,e)=>Math.max(t,Math.min(e,i)),qi=(i,t,e=0,n=0)=>{let s=[],r=0,o=0;for(;t+1<i.length;t+=2)r+=i[t],o+=i[t+1],s.push([r/10+e,o/10+n]);return s},tn=i=>{let t=parseInt(i.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]};function ds(i){let t=0,e=[0];for(let n=1;n<i.length;n++)t+=Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1]),e.push(t);return e}function Ci(i,t,e){let n=1,s=i.length-1;for(;n<s;){let f=n+s>>1;t[f]<e?n=f+1:s=f}let r=n,o=t[r]-t[r-1]||1,a=(e-t[r-1])/o,l=i[r-1],c=i[r];return[l[0]+(c[0]-l[0])*a,l[1]+(c[1]-l[1])*a,(c[0]-l[0])/o,(c[1]-l[1])/o]}function Oo(i,t){let e=1e9;for(let n=1;n<t.length;n++){let s=t[n-1][0],r=t[n-1][1],o=t[n][0]-s,a=t[n][1]-r,l=o*o+a*a||1,c=Kt(((i[0]-s)*o+(i[1]-r)*a)/l,0,1),f=Math.hypot(s+o*c-i[0],r+a*c-i[1]);f<e&&(e=f)}return e}function ps(i,t){let e=ds(i),n=e[e.length-1],s=Math.max(1,Math.round(n/t)),r=[];for(let o=0;o<=s;o++){let a=Ci(i,e,n*o/s);r.push([a[0],a[1],n*o/s])}return r}function Bo(i,t){return i.map((e,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],o=Math.hypot(r[0]-s[0],r[1]-s[1])||1;return[e[0]-(r[1]-s[1])/o*t,e[1]+(r[0]-s[0])/o*t,e[2]||0]})}var Er=(i,t,e,n)=>t>i[0]-n&&t<i[2]+n&&e>i[1]-n&&e<i[3]+n,dc=i=>{let t=[1e9,1e9,-1e9,-1e9];for(let e of i)t[0]=Math.min(t[0],e[0]),t[1]=Math.min(t[1],e[1]),t[2]=Math.max(t[2],e[0]),t[3]=Math.max(t[3],e[1]);return t},Y_={c:1,cc:1},ui=class{constructor(t){this.sz=t,this.d={};for(let e in t)this.d[e]=[];this.i=[],this.n=0}v(t){for(let e in this.sz){let n=t[e];if(this.sz[e]===1)this.d[e].push(n);else for(let s=0;s<this.sz[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}out(){let t={n:this.n,at:{}};for(let e in this.sz){let n=this.d[e];if(Y_[e]){let s=this.sz[e],r=new Uint8Array(this.n*4);for(let o=0;o<this.n;o++)for(let a=0;a<s;a++)r[o*4+a]=Math.round(Kt(n[o*s+a],0,1)*255);t.at[e]=[r,4,1]}else t.at[e]=[new Float32Array(n),this.sz[e],0]}return t.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),t}};function Cr(i,t,e,n,s,r,o,a,l,c=0){let f=Math.cos(s),v=Math.sin(s),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(u=>[t+f*u[0]*r/2-v*u[1]*o/2,e+v*u[0]*r/2+f*u[1]*o/2]);for(let u=0;u<4;u++){let m=d[u],b=d[(u+1)%4],x=Math.hypot(b[0]-m[0],b[1]-m[1]),_=[(b[1]-m[1])/x,0,(b[0]-m[0])/x],M=[[m,n],[b,n],[b,n+a],[m,n+a]].map(C=>i.v({position:[C[0][0],C[1],-C[0][1]],normal:_,c:l,e:c}));i.quad(...M)}i.quad(...d.map(u=>i.v({position:[u[0],n+a,-u[1]],normal:[0,1,0],c:l,e:c})))}var Us=new $(-.08,1,.98).normalize(),ae={uN:{value:0},uSun:{value:Us},uFog:{value:new xe("#cdd9e2")},uFogR:{value:new Vt(240,620)},uCar:{value:new $},uDir:{value:new Vt(1,0)},uTime:{value:0},uBrake:{value:0},uSpot:{value:new Te(0,0,10,1)},uPho:{value:0},uLow:{value:0},uPh:{value:null},uPf:{value:null},uPm:{value:new Te},uPn:{value:new Te},uPc:{value:new Te(0,0,1,1)},uS0:{value:null},uS1:{value:null},uA0:{value:null},uSc:{value:new Te(0,0,1,0)},uSd:{value:new Te(0,0,1,0)},uSe:{value:new Te(0,1,1,0)},uCut:{value:0}},Hn=`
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
vec3 fog(vec3 c, vec3 w){ float d=distance(w,cameraPosition); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.10); c=clamp(c,0.,1.); c=mix(c,c*c*(3.-2.*c),.16); float f=max(smoothstep(uFogR.x,uFogR.y,d),.16*(1.-exp(-d/700.))); return mix(c,uFog,f); }
// \u5F71\u306E\u7D75\u3092\u8AAD\u3080\u3002b = \u81EA\u5206\u306E\u9762\u3092\u5F71\u3068\u6570\u3048\u306A\u3044\u305F\u3081\u306E\u4F59\u88D5\u30021 = \u65E5\u306A\u305F\u30010 = \u65E5\u304B\u3052
vec2 sUV(vec2 q, vec4 c){ vec2 r=q-c.xy; return vec2(dot(r,vec2(-uSe.y,uSe.x)),dot(r,uSe.xy))*c.z+.5; }
float sunAt(vec3 P, float b){
  vec2 u=sUV(P.xz,uSc), m=min(u,1.-u); float k=uSc.w*smoothstep(.0,.05,m.x)*smoothstep(.0,.05,u.y)*smoothstep(.10,.18,1.-u.y), a=1., f=1.;
  if(k<.99&&uSd.w>.5){ vec2 v=sUV(P.xz,uSd), e=min(v,1.-v); f=mix(1.,1.-smoothstep(-.4,1.4,texture2D(uS1,v).r-P.y-b-.5),step(0.,min(e.x,e.y))); }
  if(k>.01) a=1.-smoothstep(-.10,.28,texture2D(uS0,u).r-P.y-b);
  return mix(f,a,k); }
// \u307E\u308F\u308A\u306E\u5EFA\u7269\u306B\u56F2\u307E\u308C\u3066\u6697\u304F\u306A\u308B\u5EA6\u5408\u3044\u30021 = \u958B\u3051\u3066\u3044\u308B
float aoAt(vec3 P){ vec2 u=sUV(P.xz,uSc), m=min(u,1.-u); float k=uSc.w*smoothstep(0.,.05,min(m.x,m.y)); if(k<.01) return 1.; float h=texture2D(uA0,u).r-P.y; return 1.-k*.50*smoothstep(-.5,7.5,h); }
// \u9762\u306B\u5F53\u305F\u308B\u5149\u3002s = \u592A\u967D\uFF08\u9762\u306E\u50BE\u304D\u3068\u5F71\u3092\u304B\u3051\u305F\u3082\u306E\uFF09\u3001a = \u7A7A\u3068\u7167\u308A\u8FD4\u3057\u3002\u3082\u3068\u306E\u8272\u306B\u639B\u3051\u308B
vec3 E(float s, float a){ return sqrt(vec3(.95,.91,.85)*s+vec3(.300,.312,.332)*a); }
vec3 EW(float s, float a){ return sqrt(vec3(.93,.895,.84)*s+vec3(.445,.448,.450)*a); }
`,pc=`uniform sampler2D uPh; uniform sampler2D uPf; uniform vec4 uPm; uniform vec4 uPn; uniform vec4 uPc; uniform float uPho; uniform float uLow;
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
`,op=new Ne({uniforms:ae,depthTest:!1,depthWrite:!1,side:Ye,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Hn+pc+`varying vec3 vP;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), px=max(fwidth(q.x),fwidth(q.y)); vec3 c=vec3(.66,.65,.61); c*=.92+.16*vn(q*.35); float s=sunAt(vP,0.); c*=E(.714*s*(1.-uN),1.);
    vec4 f=phG(q), n=phB(q,d,px); vec3 h=f.rgb; h=mix(h,n.rgb,n.a); h=fine(h,q,px); h=sh2(h,mix(1.,s,(1.-uN)*.92)); c=mix(c,h,max(f.a,n.a)); gl_FragColor=vec4(fog(light(c,vP),vP),1.); }`}),ap=new Ne({uniforms:ae,depthTest:!1,depthWrite:!1,side:Ye,transparent:!1,blending:bo,blendSrc:yr,blendDst:Mr,blendSrcAlpha:wo,blendDstAlpha:Ao,vertexShader:`attribute vec3 c; attribute float t; attribute float k; varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
  void main(){ vC=c; vT=t; vK=k; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Hn+pc+`varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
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
    float s=sunAt(vP,0.), o=mix(1.,aoAt(vP),.55); c*=E(.714*s*(1.-uN),o); c=light(c,vP); gl_FragColor=vec4(fog(c,vP),a); }`}),lp=new Ne({uniforms:ae,side:Ye,vertexShader:`attribute vec3 c; attribute float t; attribute float sh; varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vC=c; vT=t; vH=sh; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Hn+`varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz;
    if(vT<1.5){ c*=1.10*(.96+.08*vn(q*.22)); c*=1.+nr*(.10*(h21(floor(q*34.))-.5)); }
    c*=E(.714*(1.-uN)*(1.-smoothstep(.3,.7,vH)),1.); c=light(c,vP); gl_FragColor=vec4(fog(c,vP),1.); }`}),cu=new Ne({uniforms:ae,depthTest:!1,depthWrite:!1,transparent:!1,blending:bo,blendSrc:yr,blendDst:Mr,blendSrcAlpha:wo,blendDstAlpha:Ao,side:Ye,stencilWrite:!0,stencilRef:1,stencilFunc:517,stencilZPass:7681,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Hn+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); float a=.38*(1.-uN)*(1.-smoothstep(uFogR.x*.6,uFogR.y*.8,d)); gl_FragColor=vec4(.10,.14,.24,a); }"});function fi(i){return new Ne(Object.assign({uniforms:ae,side:Ye,defines:{},vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN; varying float vT;
    void main(){ mat4 m=modelMatrix; vC=c; vT=0.;
      #ifdef USE_INSTANCING
        m=m*instanceMatrix;
      #endif
      #ifdef USE_INSTANCING_COLOR
        if(c.r>.989&&c.g<.012&&c.b>.989){ vC=instanceColor; vT=1.; }
      #endif
      vE=e; vN=normalize(mat3(m)*normal); vec4 p=m*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Hn+`varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN; varying float vT;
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
      c=mix(c,vC*1.12,e); gl_FragColor=vec4(fog(c,vP),1.); }`},i||{}))}var cp=new Ne({uniforms:ae,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Hn+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); gl_FragColor=vec4(mix(vec3(.09,.10,.11),vec3(.02),uN),.70*(1.-smoothstep(50.,130.,d))); }"}),hp=new Ne({uniforms:ae,side:xn,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p; }",fragmentShader:Hn+`varying vec3 vD; float fb(vec2 p){ return vn(p)*.50+vn(p*2.1+5.)*.26+vn(p*4.3+11.)*.14+vn(p*8.9+23.)*.07+vn(p*18.+31.)*.03; }
  void main(){ vec3 d=normalize(vD); float h=clamp(d.y,0.,1.), su=max(dot(d,uSun),0.);
    vec3 day=mix(uFog,vec3(.56,.72,.88),smoothstep(0.,.22,h)); day=mix(day,vec3(.27,.47,.75),smoothstep(.12,.85,h)); day+=vec3(.30,.26,.18)*pow(su,6.)*.35+vec3(1.,.97,.9)*smoothstep(.9994,.9998,su);
    vec2 q=d.xz/(d.y+.16)*vec2(1.,1.35)+uTime*.0012; float c=fb(q*1.25), c2=fb(q*1.25+vec2(uSe.x,uSe.y)*.16); float a=smoothstep(.50,.72,c)*smoothstep(.015,.16,h); vec3 cl=mix(vec3(.72,.76,.82),vec3(1.,.995,.98),clamp(.62+(c-c2)*3.2,0.,1.)); day=mix(day,cl,a*.90);
    vec3 ngt=mix(uFog,vec3(.03,.045,.10),pow(h,.5)); float st=step(.9975,h21(floor(d.xz/(d.y+.3)*190.)))*smoothstep(.08,.4,h); ngt+=st*.55;
    gl_FragColor=vec4(mix(day,ngt,uN),1.); }`}),hu=i=>new Ne({uniforms:ae,side:Ye,defines:i,vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; flat varying vec3 vN; uniform float uPho;
  void main(){ vC=c; vE=e; vN=normal; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=e>.0001&&e<.001&&uPho>.5?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*p; }`,fragmentShader:Hn+pc+`varying vec3 vC; varying float vE; varying vec3 vP; flat varying vec3 vN;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), px=max(fwidth(q.x),fwidth(q.y)); vec4 n=uPho>.01?phS(q,d,px):vec4(0.); 
    #ifdef CUT
    cut(vP);
    #endif
    vec3 N=normalize(vN); if(N.y<0.) N=-N; bool fl=N.y>.985, up=N.y>.3;
    vec2 sd=normalize(N.xz+vec2(1e-5,0.)); float r=dot(q,sd)/max(N.y,.3), t=dot(q,vec2(-sd.y,sd.x)); float day=1.-uN;
    float a1=1.-smoothstep(.10,.34,px), a2=1.-smoothstep(.03,.10,px);
    // \u5C4B\u6839\u6750\uFF1A\u74E6\u30FB\u30B9\u30EC\u30FC\u30C8\u306E\u6BB5\u3068\u7D99\u304E\u76EE\u3002\u5E73\u3089\u306A\u5C4B\u6839\u306F\u9632\u6C34\u306E\u7D99\u304E\u76EE
    float det=1.; if(!fl&&up){ float f1=fract(r/.27), rw=floor(r/.27); det=1.-.12*smoothstep(.72,.98,f1)*a1+.04*(1.-f1)*a1; det*=1.-.05*smoothstep(.40,.49,abs(fract(t/.30+.5*mod(rw,2.))-.5))*a2; det*=1.+(h21(vec2(floor(t/.30+.5*mod(rw,2.)),rw))-.5)*.10*a2; }
    else if(fl){ det=1.-.07*a1*max(smoothstep(.485,.5,abs(fract(t/2.4)-.5)),smoothstep(.485,.5,abs(fract(r/2.4)-.5))); }
    bool rm=vE>.002&&vE<.0035; float s=sunAt(vP+N*.12,rm?.70:fl?.10:.75); if(rm) n.a=0.; else if(vE>.0035&&vE<.005) s=0.;
    vec3 g=vC*(.93+.10*vn(q*1.3)+.08*(vn(q*7.)-.5)*a2)*det*E(max(dot(N,uSun),0.)*s*day,.80+.20*N.y);
    vec3 ph=fine(n.rgb,q,px)*mix(1.,det,.75); ph=sh2(ph,mix(1.,s,day*.92));
    vec3 c=light(up?mix(g,ph,n.a):g,vP); float e=vE>.01?min(vE,1.)*uN:0.; gl_FragColor=vec4(fog(mix(c,vC*1.12,e),vP),1.); }`}),uu=new Ne({uniforms:ae,side:Ye,vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN;
  void main(){ vC=c; vE=e; vN=normal; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Hn+pc+`varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN;
  void main(){ cut(vP); vec3 N=normalize(vN); float d=distance(vP,cameraPosition), s=sunAt(vP+N*.3,.4); vec3 b=vC*E(max(dot(N,uSun),0.)*s*(1.-uN),.78+.22*N.y); if(vE>.5&&uPho>.01){ vec4 f=phG(vP.xz), n=phS(vP.xz,d,max(fwidth(vP.x),fwidth(vP.z))); float w=1.-uLow*(1.-smoothstep(28.,72.,d)); if(vE>1.5){ if(max(f.a,n.a)*w>.5) discard; } else { b=mix(b,f.rgb,f.a*w); b=mix(b,n.rgb,n.a*w); } } gl_FragColor=vec4(fog(light(b,vP),vP),1.); }`});function ge(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Float32Array(n),o=typeof t=="string"?tn(t):t;for(let a=0;a<n;a++)s.set(o,a*3),r[a]=e||0;return i.setAttribute("c",new Fe(s,3)),i.setAttribute("e",new Fe(r,1)),i.deleteAttribute("uv"),i}function Kn(i){let t={position:[],normal:[],c:[],e:[]},e=[],n=0;for(let r of i){for(let a in t){let l=r.attributes[a].array;for(let c=0;c<l.length;c++)t[a].push(l[c])}let o=r.attributes.position.count;if(r.index)for(let a of r.index.array)e.push(a+n);else for(let a=0;a<o;a++)e.push(a+n);n+=o}let s=new Ge;for(let r in t)s.setAttribute(r,new Fe(new Float32Array(t[r]),r==="e"?1:3));return s.setIndex(e),s}var fu=[1,0,1],Z_="#a3a29c",up=()=>Kn([ge(new In(.018,.028,.45,5).translate(0,.22,0),"#6b5a48"),ge(new Is(.3,1).scale(1,.95,1).translate(.02,.66,0),fu),ge(new Is(.22,1).translate(-.14,.5,.1),fu),ge(new Is(.2,1).translate(.16,.52,-.08),fu)]),fp=()=>Kn([ge(new In(.11,.16,9.2,7).translate(0,4.6,0),Z_),ge(new Ee(.1,.1,1.7).translate(0,8.7,0),"#7d8186"),ge(new Ee(.1,.1,1.3).translate(0,7.9,0),"#7d8186"),ge(new In(.24,.24,.75,8).translate(.38,7.1,0),"#8d9396"),ge(new Ee(.19,1.5,.36).translate(0,2.4,0),"#d8d3c4")]);var Fs=256,mc=35.75,du=139.706,pu=Math.cos(mc*Math.PI/180)*111319.49,mu=110940,dp=i=>mc+i/mu,pp=i=>du+i/pu,gu=(i,t)=>[(t-du)*pu,(i-mc)*mu],gs=(i,t=18)=>(du+i/pu+180)/360*2**t,ms=(i,t=18)=>(1-Math.asinh(Math.tan((mc+i/mu)*Math.PI/180))/Math.PI)/2*2**t,J_="https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/",Rr=(i,t)=>(i%t+t)%t;function xu(i,t,e,n,s,r){let o=1/Math.abs(ms(1,t)-ms(0,t)),a=null,l=new ki,c=new Vi(-1,1,1,-1,0,1),f=new oi({depthTest:!1,depthWrite:!1}),v=new he(new ai(2,2),f);v.frustumCulled=!1,l.add(v);let d=new Array(e*e).fill(null),u=[],m=[],b=new Map,x=0,_=0,M=0,C=0,y=()=>{if(a)return!0;if(i.capabilities.maxTextureSize<e*Fs)return!1;a=new gn(e*Fs,e*Fs,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:li,magFilter:Qe,wrapS:Ts,wrapT:Ts,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())});let N=i.getRenderTarget();return i.setRenderTarget(a),i.setClearColor(0,0),i.clear(),i.setRenderTarget(N),s.value=a.texture,!0};function L(N){let A=(gs(500,t)-gs(-500,t))/1e3,O=(ms(N-400,t)-ms(N+400,t))/800,D=gs(0,t)/e,F=ms(N,t)+O*N,I=-F/e;r.value.set(A/e,D-Math.floor(D),-O/e,I-Math.floor(I))}function w(N,A,O){let D=gs(N,t),F=ms(A,t),I=Math.min(O/o,e/2-1),k=[];for(let V=Math.floor(D-I);V<=Math.floor(D+I);V++)for(let B=Math.floor(F-I);B<=Math.floor(F+I);B++){let P=d[Rr(B,e)*e+Rr(V,e)],U=V+"/"+B;(!P||P.id!==U)&&(b.get(U)||0)<3&&k.push([Math.hypot(V+.5-D,B+.5-F),V,B,U])}k.sort((V,B)=>V[0]-B[0]),C=k.length+x;for(let[,V,B,P]of k){if(x>=n)break;let U={id:P},G=Rr(B,e)*e+Rr(V,e);d[G]&&m.push([V,B]),d[G]=U,x++;let X=new Image;X.crossOrigin="anonymous",X.decoding="async",X.onload=()=>{x--,b.delete(P),d[G]===U&&u.push([X,V,B,U,G])},X.onerror=()=>{x--,M++,b.set(P,(b.get(P)||0)+1),d[G]===U&&(d[G]=null)},X.src=J_+t+"/"+V+"/"+B+".jpg"}}let p=()=>{b.clear(),M=0};function S(N){if(!u.length&&!m.length)return!1;let A=i.getRenderTarget(),O=i.autoClear,D=[];i.autoClear=!1;let F=(I,k)=>{a.viewport.set(Rr(I,e)*Fs,Rr(-k-1,e)*Fs,Fs,Fs),a.scissor.copy(a.viewport),a.scissorTest=!0};for(;u.length&&D.length<N;){let I=u.shift();d[I[4]]===I[3]&&D.push(I)}if(m.length){i.setClearColor(0,0);for(let[I,k]of m.splice(0))F(I,k),i.setRenderTarget(a),i.clear(!0,!1,!1)}return D.forEach(([I,k,V],B)=>{let P=new mn(I);P.generateMipmaps=!1,P.minFilter=P.magFilter=Qe,P.needsUpdate=!0,f.map=P,f.needsUpdate=!0,F(k,V),a.texture.generateMipmaps=B===D.length-1,i.setRenderTarget(a),i.render(l,c),P.dispose(),_++}),a.texture.generateMipmaps=!0,i.setRenderTarget(A),i.autoClear=O,!0}return{start:y,pos:L,near:w,flush:S,retry:p,m1:o,R:(e/2-1)*o,left:()=>C,count:()=>[_,M]}}var K_=`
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
  if(of>.5){ float dn=c1<.30?s.y:c1<.72?s.y*(.25+.5*h11(id*9.)):0.; cu=smoothstep(s.y-dn-f.y,s.y-dn+f.y,q.y)*step(.01,dn); in1=mix(mix(vec3(.13,.14,.15),vec3(.30,.30,.28),smoothstep(s.y*.35,s.y,q.y)),vec3(.56,.58,.58)*(1.-.22*ln(q.y,.05,.016,f.y)),cu); fr=max(1.-bx(q.x,.03,s.x-.03,f.x)*bx(q.y,.04,s.y-.04,f.y),0.); c1=.9; }
  else if(c1<.40){ cu=1.; in1=vec3(.78,.78,.75)*(.95+.05*sin(q.x*62.+2.*vn(q*vec2(2.,.4)))*(1.-smoothstep(.012,.04,f.x))); }
  else if(c1<.58){ float w=s.x*(.16+.20*h11(id*5.1)); cu=1.-bx(q.x,w,s.x-w,f.x+.02); vec3 k=c1<.46?vec3(.62,.55,.45):c1<.52?vec3(.45,.50,.52):vec3(.70,.66,.58); in1=mix(vec3(.12,.13,.14),k*(.90+.10*sin(q.x*52.)*(1.-smoothstep(.012,.045,f.x))),cu); }
  else if(c1<.64){ cu=1.; in1=vec3(.62,.63,.63)*(1.-.22*ln(q.y,.09,.02,f.y)); fr*=.4; } // \u4E0B\u308D\u3057\u305F\u30B7\u30E3\u30C3\u30BF\u30FC
  else in1=mix(vec3(.13,.14,.15),vec3(.30,.30,.28),smoothstep(s.y*.3,s.y,q.y)*h11(id*3.3));
  in1*=EW(sn*.80*cu,am*(.55+.45*cu));
  float ndv=max(-dot(rd,n),0.), F=.07+.93*pow(1.-ndv,5.); if(c1>=.58&&c1<.64) F*=.08; vec3 rf=refl(rd,n,h11(id*17.+hf)); vec3 c=in1*(1.-F)*.84+rf*mix(F,1.,of>.5?.30:.21);
  float lit=step(h11(id*31.),.46); em+=vec3(1.,.80,.50)*lit*(1.-fr)*(.42+.42*h11(id*13.))*(c1<.40?.9:1.);
  vec3 fc=vec3(g)*EW(sn,am); return mix(c,fc,fr); }
`,vu={},_u=i=>new Ne({uniforms:ae,side:bi,defines:Object.assign(i,vu),vertexShader:`
  attribute vec2 a; attribute vec4 w; attribute vec3 c; attribute vec2 n2;
  varying vec2 vA; flat varying vec4 vW; flat varying vec3 vNN; varying vec3 vC; varying vec3 vP;
  void main(){ vA=a; vW=w; vC=c; vNN=vec3(n2.x,0.,n2.y); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Hn+K_+`
  void main(){
    #ifdef CUT
    cut(vP);
    #endif
    float L=vW.x, H=vW.y, k=floor(vW.z+.5), sd=vW.w, bb=0.; if(k>19.5){ k-=20.; bb=1.; } bool shop=k>9.5; if(shop) k-=10.; // bb = \u5E87\u306E\u3042\u308B\u5BB6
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
        if(r1<.17){ z=vec3(.70,.71,.70)*(1.-.30*ln(q0.y,.105,.028,f.y))*EW(sn*.95,am*.9); } // \u9589\u307E\u3063\u305F\u30B7\u30E3\u30C3\u30BF\u30FC
        else { float D=.35; vec4 h=hole(clamp(q0,r.xy+.001,r.zw-.001),r,D,v); vec2 q=h.xy, e=q+l.xy/max(l.z,.04)*h.z; float si=l.z>.02?sn*bx(e.x,r.x,r.z,.04)*(1.-smoothstep(r.w-.04,r.w+.04,e.y)):0., ai=am*.72;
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
        if(r1>.17&&hu>.40&&hu<.75){ float a=bx(q0.y,2.22,2.55,f.y); vec3 st=mix(bc*.9,vec3(.90,.88,.83),step(.5,fract(q0.x/.44))); z=mix(z*(1.-.25*bx(q0.y,1.75,2.22,.10)),st*EW(sn,am),a); } // \u65E5\u3088\u3051
        c=mix(c,z,op); em*=op; }
      float sg=bx(q0.x,.08,w2-.08,f.x)*bx(q0.y,2.66,3.42,f.y); vec3 sc=bc*(1.-.18*(1.-bx(q0.x,.14,w2-.14,f.x)*bx(q0.y,2.72,3.36,f.y))); float sbk=sg; c=mix(c,sc*EW(sn,am),sbk); em=mix(em,sc*.62*step(.3,r1),sbk); c*=1.-.35*bx(q0.y,2.56,2.66,f.y+.01); }
    // \u4E0A\u306E\u3075\u3061\uFF1A\u9678\u5C4B\u6839\u306F\u7B20\u6728\u3001\u5E87\u306E\u3042\u308B\u5BB6\u306F\u5E87\u306E\u5F71
    if(bb>.5){ float t=H-vA.y; c*=1.-(sn>.02?.46:.24)*(1.-smoothstep(.26,.44+f.y,t))*(1.-far*.5); } else { float t=bx(vA.y,H-.10,H+1.,f.y); c=mix(c,vec3(.74,.75,.75)*EW(sn,am),t*.75); c*=1.-.22*bx(vA.y,H-.16,H-.10,f.y); }
    c=light(c,vP)+em*uN; gl_FragColor=vec4(fog(c,vP),1.);
  }`});var mp=`(()=>{function Kt(t,e,n=2){let o=e&&e.length,r=o?e[0]*n:t.length,c=tn(t,0,r,n,!0),f=[];if(!c||c.next===c.prev)return f;let i,u,l;if(o&&(c=Hn(t,e,c,n)),t.length>80*n){i=t[0],u=t[1];let x=i,a=u;for(let v=n;v<r;v+=n){let g=t[v],b=t[v+1];g<i&&(i=g),b<u&&(u=b),g>x&&(x=g),b>a&&(a=b)}l=Math.max(x-i,a-u),l=l!==0?32767/l:0}return pt(c,f,n,i,u,l,0),f}function tn(t,e,n,o,r){let c;if(r===On(t,e,n,o)>0)for(let f=e;f<n;f+=o)c=qt(f/o|0,t[f],t[f+1],c);else for(let f=n-o;f>=e;f-=o)c=qt(f/o|0,t[f],t[f+1],c);return c&&it(c,c.next)&&(yt(c),c=c.next),c}function rt(t,e){if(!t)return t;e||(e=t);let n=t,o;do if(o=!1,!n.steiner&&(it(n,n.next)||W(n.prev,n,n.next)===0)){if(yt(n),n=e=n.prev,n===n.next)break;o=!0}else n=n.next;while(o||n!==e);return e}function pt(t,e,n,o,r,c,f){if(!t)return;!f&&c&&Gn(t,o,r,c);let i=t;for(;t.prev!==t.next;){let u=t.prev,l=t.next;if(c?Ln(t,o,r,c):Fn(t)){e.push(u.i,t.i,l.i),yt(t),t=l.next,i=l.next;continue}if(t=l,t===i){f?f===1?(t=Tn(rt(t),e),pt(t,e,n,o,r,c,2)):f===2&&En(t,e,n,o,r,c):pt(rt(t),e,n,o,r,c,1);break}}}function Fn(t){let e=t.prev,n=t,o=t.next;if(W(e,n,o)>=0)return!1;let r=e.x,c=n.x,f=o.x,i=e.y,u=n.y,l=o.y,x=Math.min(r,c,f),a=Math.min(i,u,l),v=Math.max(r,c,f),g=Math.max(i,u,l),b=o.next;for(;b!==e;){if(b.x>=x&&b.x<=v&&b.y>=a&&b.y<=g&&at(r,i,c,u,f,l,b.x,b.y)&&W(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function Ln(t,e,n,o){let r=t.prev,c=t,f=t.next;if(W(r,c,f)>=0)return!1;let i=r.x,u=c.x,l=f.x,x=r.y,a=c.y,v=f.y,g=Math.min(i,u,l),b=Math.min(x,a,v),L=Math.max(i,u,l),P=Math.max(x,a,v),Z=Wt(g,b,e,n,o),k=Wt(L,P,e,n,o),M=t.prevZ,d=t.nextZ;for(;M&&M.z>=Z&&d&&d.z<=k;){if(M.x>=g&&M.x<=L&&M.y>=b&&M.y<=P&&M!==r&&M!==f&&at(i,x,u,a,l,v,M.x,M.y)&&W(M.prev,M,M.next)>=0||(M=M.prevZ,d.x>=g&&d.x<=L&&d.y>=b&&d.y<=P&&d!==r&&d!==f&&at(i,x,u,a,l,v,d.x,d.y)&&W(d.prev,d,d.next)>=0))return!1;d=d.nextZ}for(;M&&M.z>=Z;){if(M.x>=g&&M.x<=L&&M.y>=b&&M.y<=P&&M!==r&&M!==f&&at(i,x,u,a,l,v,M.x,M.y)&&W(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;d&&d.z<=k;){if(d.x>=g&&d.x<=L&&d.y>=b&&d.y<=P&&d!==r&&d!==f&&at(i,x,u,a,l,v,d.x,d.y)&&W(d.prev,d,d.next)>=0)return!1;d=d.nextZ}return!0}function Tn(t,e){let n=t;do{let o=n.prev,r=n.next.next;!it(o,r)&&en(o,n,n.next,r)&&Mt(o,r)&&Mt(r,o)&&(e.push(o.i,n.i,r.i),yt(n),yt(n.next),n=t=r),n=n.next}while(n!==t);return rt(n)}function En(t,e,n,o,r,c){let f=t;do{let i=f.next.next;for(;i!==f.prev;){if(f.i!==i.i&&Wn(f,i)){let u=on(f,i);f=rt(f,f.next),u=rt(u,u.next),pt(f,e,n,o,r,c,0),pt(u,e,n,o,r,c,0);return}i=i.next}f=f.next}while(f!==t)}function Hn(t,e,n,o){let r=[];for(let c=0,f=e.length;c<f;c++){let i=e[c]*o,u=c<f-1?e[c+1]*o:t.length,l=tn(t,i,u,o,!1);l===l.next&&(l.steiner=!0),r.push(Cn(l))}r.sort(zn);for(let c=0;c<r.length;c++)n=Pn(r[c],n);return n}function zn(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let o=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=o-r}return n}function Pn(t,e){let n=Rn(t,e);if(!n)return e;let o=on(n,t);return rt(o,o.next),rt(n,n.next)}function Rn(t,e){let n=e,o=t.x,r=t.y,c=-1/0,f;if(it(t,n))return n;do{if(it(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let a=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(a<=o&&a>c&&(c=a,f=n.x<n.next.x?n:n.next,a===o))return f}n=n.next}while(n!==e);if(!f)return null;let i=f,u=f.x,l=f.y,x=1/0;n=f;do{if(o>=n.x&&n.x>=u&&o!==n.x&&nn(r<l?o:c,r,u,l,r<l?c:o,r,n.x,n.y)){let a=Math.abs(r-n.y)/(o-n.x);Mt(n,t)&&(a<x||a===x&&(n.x>f.x||n.x===f.x&&Un(f,n)))&&(f=n,x=a)}n=n.next}while(n!==i);return f}function Un(t,e){return W(t.prev,t,e.prev)<0&&W(e.next,t,t.next)<0}function Gn(t,e,n,o){let r=t;do r.z===0&&(r.z=Wt(r.x,r.y,e,n,o)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,In(r)}function In(t){let e,n=1;do{let o=t,r;t=null;let c=null;for(e=0;o;){e++;let f=o,i=0;for(let l=0;l<n&&(i++,f=f.nextZ,!!f);l++);let u=n;for(;i>0||u>0&&f;)i!==0&&(u===0||!f||o.z<=f.z)?(r=o,o=o.nextZ,i--):(r=f,f=f.nextZ,u--),c?c.nextZ=r:t=r,r.prevZ=c,c=r;o=f}c.nextZ=null,n*=2}while(e>1);return t}function Wt(t,e,n,o,r){return t=(t-n)*r|0,e=(e-o)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Cn(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function nn(t,e,n,o,r,c,f,i){return(r-f)*(e-i)>=(t-f)*(c-i)&&(t-f)*(o-i)>=(n-f)*(e-i)&&(n-f)*(c-i)>=(r-f)*(o-i)}function at(t,e,n,o,r,c,f,i){return!(t===f&&e===i)&&nn(t,e,n,o,r,c,f,i)}function Wn(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!jn(t,e)&&(Mt(t,e)&&Mt(e,t)&&Kn(t,e)&&(W(t.prev,t,e.prev)||W(t,e.prev,e))||it(t,e)&&W(t.prev,t,t.next)>0&&W(e.prev,e,e.next)>0)}function W(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function it(t,e){return t.x===e.x&&t.y===e.y}function en(t,e,n,o){let r=Tt(W(t,e,n)),c=Tt(W(t,e,o)),f=Tt(W(n,o,t)),i=Tt(W(n,o,e));return!!(r!==c&&f!==i||r===0&&Lt(t,n,e)||c===0&&Lt(t,o,e)||f===0&&Lt(n,t,o)||i===0&&Lt(n,e,o))}function Lt(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Tt(t){return t>0?1:t<0?-1:0}function jn(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&en(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Mt(t,e){return W(t.prev,t,t.next)<0?W(t,e,t.next)>=0&&W(t,t.prev,e)>=0:W(t,e,t.prev)<0||W(t,t.next,e)<0}function Kn(t,e){let n=t,o=!1,r=(t.x+e.x)/2,c=(t.y+e.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&r<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(o=!o),n=n.next;while(n!==t);return o}function on(t,e){let n=jt(t.i,t.x,t.y),o=jt(e.i,e.x,e.y),r=t.next,c=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,o.next=n,n.prev=o,c.next=o,o.prev=c,o}function qt(t,e,n,o){let r=jt(t,e,n);return o?(r.next=o.next,r.prev=o,o.next.prev=r,o.next=r):(r.prev=r,r.next=r),r}function yt(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function jt(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function On(t,e,n,o){let r=0;for(let c=e,f=n-o;c<n;c+=o)r+=(t[f]-t[c])*(t[c+1]+t[f+1]),f=c;return r}var rn=Math.PI*2,ct=500,mt=60,gt=12,sn=Math.ceil((ct+mt*2)/gt),lt=ct+mt*2,Et=(()=>{let t=Math.hypot(-.08,1,.98);return{x:-.08/t,y:1/t,z:.98/t}})(),cn=-Et.x/Et.y,fn=Et.z/Et.y,vt=(t,e,n)=>Math.max(e,Math.min(n,t)),bt=(t,e,n=0,o=0)=>{let r=[],c=0,f=0;for(;e+1<t.length;e+=2)c+=t[e],f+=t[e+1],r.push([c/10+n,f/10+o]);return r},U=t=>{let e=parseInt(t.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]};function Ht(t){let e=0,n=[0];for(let o=1;o<t.length;o++)e+=Math.hypot(t[o][0]-t[o-1][0],t[o][1]-t[o-1][1]),n.push(e);return n}function ut(t,e,n){let o=1,r=t.length-1;for(;o<r;){let x=o+r>>1;e[x]<n?o=x+1:r=x}let c=o,f=e[c]-e[c-1]||1,i=(n-e[c-1])/f,u=t[c-1],l=t[c];return[u[0]+(l[0]-u[0])*i,u[1]+(l[1]-u[1])*i,(l[0]-u[0])/f,(l[1]-u[1])/f]}var Ot=(t,e)=>t.map((n,o)=>{let r=t[Math.max(0,o-1)],c=t[Math.min(t.length-1,o+1)],f=-(c[1]-r[1]),i=c[0]-r[0],u=Math.hypot(f,i)||1;f/=u,i/=u;let l=1;if(o&&o<t.length-1){let x=Math.hypot(n[0]-r[0],n[1]-r[1])||1,a=(-(n[1]-r[1])*f+(n[0]-r[0])*i)/x;l=1/Math.max(.6,a)}return[n[0]+f*e*l,n[1]+i*e*l]});function zt(t,e){let n=1e9;for(let o=1;o<e.length;o++){let r=e[o-1][0],c=e[o-1][1],f=e[o][0]-r,i=e[o][1]-c,u=f*f+i*i||1,l=vt(((t[0]-r)*f+(t[1]-c)*i)/u,0,1),x=Math.hypot(r+f*l-t[0],c+i*l-t[1]);x<n&&(n=x)}return n}var dt=(t,e,n,o)=>e>t[0]-o&&e<t[2]+o&&n>t[1]-o&&n<t[3]+o,ln=t=>{let e=[1e9,1e9,-1e9,-1e9];for(let n of t)e[0]=Math.min(e[0],n[0]),e[1]=Math.min(e[1],n[1]),e[2]=Math.max(e[2],n[0]),e[3]=Math.max(e[3],n[1]);return e},Sn={c:1,cc:1},st=class{constructor(e){this.sz=e,this.d={};for(let n in e)this.d[n]=[];this.i=[],this.n=0}v(e){for(let n in this.sz){let o=e[n];if(this.sz[n]===1)this.d[n].push(o);else for(let r=0;r<this.sz[n];r++)this.d[n].push(o[r])}return this.n++}tri(e,n,o){this.i.push(e,n,o)}quad(e,n,o,r){this.i.push(e,n,o,e,o,r)}out(){let e={n:this.n,at:{}};for(let n in this.sz){let o=this.d[n];if(Sn[n]){let r=this.sz[n],c=new Uint8Array(this.n*4);for(let f=0;f<this.n;f++)for(let i=0;i<r;i++)c[f*4+i]=Math.round(vt(o[f*r+i],0,1)*255);e.at[n]=[c,4,1]}else e.at[n]=[new Float32Array(o),this.sz[n],0]}return e.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),e}};function St(t,e,n,o,r,c,f,i,u,l=0){let x=Math.cos(r),a=Math.sin(r),v=[[-1,-1],[1,-1],[1,1],[-1,1]].map(g=>[e+x*g[0]*c/2-a*g[1]*f/2,n+a*g[0]*c/2+x*g[1]*f/2]);for(let g=0;g<4;g++){let b=v[g],L=v[(g+1)%4],P=Math.hypot(L[0]-b[0],L[1]-b[1]),Z=[(L[1]-b[1])/P,0,(L[0]-b[0])/P],k=[[b,o],[L,o],[L,o+i],[b,o+i]].map(M=>t.v({position:[M[0][0],M[1],-M[0][1]],normal:Z,c:u,e:l}));t.quad(...k)}t.quad(...v.map(g=>t.v({position:[g[0],o+i,-g[1]],normal:[0,1,0],c:u,e:l})))}function un(t,e,n,o,r){let c=new Uint32Array(r*r+1),f=x=>vt(x,0,r-1),i=x=>{let a=x*5;return[f(Math.floor((Math.min(t[a],t[a+2])-n)/gt)),f(Math.floor((Math.max(t[a],t[a+2])-n)/gt)),f(Math.floor((Math.min(t[a+1],t[a+3])-o)/gt)),f(Math.floor((Math.max(t[a+1],t[a+3])-o)/gt))]};for(let x=0;x<e;x++){let a=i(x);for(let v=a[0];v<=a[1];v++)for(let g=a[2];g<=a[3];g++)c[v*r+g+1]++}for(let x=0;x<r*r;x++)c[x+1]+=c[x];let u=c.slice(),l=new Uint32Array(c[r*r]);for(let x=0;x<e;x++){let a=i(x);for(let v=a[0];v<=a[1];v++)for(let g=a[2];g<=a[3];g++)l[u[v*r+g]++]=x}return[c,l]}var Rt=1,Bt=()=>(Rt=Rt*16807%2147483647,Rt/2147483647),Pt=t=>t[Math.floor(Bt()*t.length)],Vn=["#e9e4da","#dcd6c8","#cfc8bb","#f0eee9","#c9bfae","#b9b2a6","#d8cbb5","#a89f94","#e3ddd6","#8f877e","#d3d8d6"].map(U),Bn=["#e8e6e1","#d9d4cb","#c8a98c","#b98c6e","#dcdad6","#a7a39d","#cfc3b2","#e2dccf","#9f7f6a"].map(U),Xn=["#dfe1e2","#cfd2d4","#c9b8a6","#b7bcc0","#e6e0d6"].map(U),Jn=["#dedbd3","#cfccc4","#e6e2d8"].map(U),hn=["#4c5157","#5d5550","#6b4a3f","#3f4a57","#59605a","#7a6a5d","#454545","#51606b","#6d625a"].map(U),xn=["#b9bcbb","#a9adac","#9fb0a6","#c4c3be","#aeb4b0"].map(U),Xt=t=>{let e=[];for(let r of t)e.push(r[0],r[1]);let n=Kt(e,null,2),o=[];for(let r=0;r<n.length;r+=3)o.push([n[r],n[r+1],n[r+2]]);return o},D=null;function Qn(t,e,n,o,r,c,f,i,u){let l=e[0],x=e[1],a=e[2]/10*Math.PI/180,v=Math.cos(a),g=Math.sin(a),b=(z,G)=>[l+v*z-g*G,x+g*z+v*G],L=.32,P=(o-n)/(c/2),Z=n-L*P,k=r/2+L,M=c/2+L,d=f===1?k:Math.max(.05,r/2-c*.42),B=(z,G)=>{let O=z.map(j=>{let N=b(j[0],j[1]);return t.v({position:[N[0],j[2],-N[1]],normal:G,c:u,e:0})});for(let j=1;j+1<O.length;j++)t.tri(O[0],O[j],O[j+1])},J=(z,G)=>{let O=[v*z-g*G,g*z+v*G],j=Math.hypot(1,P);return[O[0]*P/j,1/j,-O[1]*P/j]};B([[-d,0,o],[d,0,o],[k,M,Z],[-k,M,Z]],J(0,1)),B([[-d,0,o],[d,0,o],[k,-M,Z],[-k,-M,Z]],J(0,-1));let X=(z,G,O)=>{let j=[v*O[0]-g*O[1],0,-(g*O[0]+v*O[1])],N=u.map(nt=>nt*.55+.3),ft=[z,G,[G[0],G[1],G[2]-.17],[z[0],z[1],z[2]-.17]].map(nt=>{let wt=b(nt[0],nt[1]);return t.v({position:[wt[0],nt[2],-wt[1]],normal:j,c:N,e:.003})});t.quad(...ft)};X([-k,M,Z],[k,M,Z],[0,1]),X([-k,-M,Z],[k,-M,Z],[0,-1]);for(let z of[1,-1])f===2?X([z*k,-M,Z],[z*k,M,Z],[z,0]):(X([z*k,-M,Z],[z*k,0,o],[z,0]),X([z*k,0,o],[z*k,M,Z],[z,0]));if(f===2)B([[d,0,o],[k,M,Z],[k,-M,Z]],J(1,0)),B([[-d,0,o],[-k,M,Z],[-k,-M,Z]],J(-1,0));else for(let z of[1,-1]){let G=[[z*r/2,c/2,n],[z*r/2,-c/2,n],[z*r/2,0,o]],O=[v*z,0,-g*z],j=G.map(N=>{let ft=b(N[0],N[1]);return t.v({position:[ft[0],N[2],-ft[1]],normal:O,c:i,e:0})});t.tri(j[0],j[1],j[2])}}var an=(t,e)=>t===0?e>5?.3:0:e>6?.55:.3;function _n(t,e,n,o,r){let c=e.length,f=.22,i=r.map(l=>l*.6+.32),u=e.map((l,x)=>{let a=e[(x+c-1)%c],v=e[(x+1)%c],g=l[0]-a[0],b=l[1]-a[1],L=v[0]-l[0],P=v[1]-l[1],Z=Math.hypot(g,b)||1,k=Math.hypot(L,P)||1;g/=Z,b/=Z,L/=k,P/=k;let M=-b-P,d=g+L,B=Math.hypot(M,d)||1;M/=B,d/=B;let J=f/Math.max(.5,-b*M+g*d);return[l[0]+M*J,l[1]+d*J]});for(let l=0;l<c;l++){let x=(l+1)%c,a=e[l],v=e[x],g=u[l],b=u[x],L=Math.hypot(v[0]-a[0],v[1]-a[1]);if(L<.4)continue;let P=[-(v[1]-a[1])/L,0,-(v[0]-a[0])/L],Z=(B,J,X,z)=>t.v({position:[B[0],J,-B[1]],normal:X,c:i,e:z}),k=[0,1,0];t.quad(Z(a,n,k,.003),Z(v,n,k,.003),Z(b,n,k,.003),Z(g,n,k,.003)),t.quad(Z(g,n,P,.003),Z(b,n,P,.003),Z(b,n-o,P,.003),Z(g,n-o,P,.003));let M=cn*o,d=fn*o;if(P[0]*M-P[2]*d>.12*o){let B=n-o+.03;t.quad(Z(g,B,k,.004),Z(b,B,k,.004),Z([b[0]+M,b[1]+d],B,k,.004),Z([g[0]+M,g[1]+d],B,k,.004))}}}function $n(t,e,n){let o=U("#8e979b"),r=5.2,c=Xt(t),f=U("#a9a7a0");for(let[i,u]of[[r+.35,o],[r,U("#d9dcdc")],[1.05,f]]){let l=t.map(x=>n.v({position:[x[0],i,-x[1]],normal:[0,i===r?-1:1,0],c:u,e:i===r?.8:0}));for(let x of c)n.tri(l[x[0]],l[x[1]],l[x[2]])}for(let i=0;i<t.length;i++){let u=t[i],l=t[(i+1)%t.length],x=Math.hypot(l[0]-u[0],l[1]-u[1]),a=[(l[1]-u[1])/x,0,(l[0]-u[0])/x];for(let[v,g,b]of[[r,r+.35,U("#6d7a80")],[0,1.05,f]])n.quad(...[[u,v],[l,v],[l,g],[u,g]].map(L=>n.v({position:[L[0][0],L[1],-L[0][1]],normal:a,c:b,e:0})));for(let v=3;v<x;v+=9)St(n,u[0]+(l[0]-u[0])*v/x-a[0]*.9,u[1]+(l[1]-u[1])*v/x+a[2]*.9,1,0,.22,.22,r-1,U("#77868c"))}}function Vt(t,e){let n=Ht(t),o=[],r=null,c=0;for(let f=1;f<t.length;f++){let i=t[f-1],u=t[f],l=u[0]-i[0],x=u[1]-i[1],a=0,v=1,g=!0;for(let[L,P,Z]of[[l,e[0]-i[0],e[2]-i[0]],[x,e[1]-i[1],e[3]-i[1]]]){if(Math.abs(L)<1e-9){(P>0||Z<0)&&(g=!1);continue}let k=P/L,M=Z/L;if(k>M){let d=k;k=M,M=d}a=Math.max(a,k),v=Math.min(v,M)}if(!g||a>=v){r&&(o.push([r,c]),r=null);continue}let b=L=>[i[0]+l*L,i[1]+x*L];r||(r=[b(a)],c=n[f-1]+a*(n[f]-n[f-1])),r.push(b(v)),v<1&&(o.push([r,c]),r=null)}return r&&o.push([r,c]),o.filter(f=>f[0].length>1)}function Nn(t,e,n){let o=t*ct,r=e*ct,c=[o,r,o+ct,r+ct],f=o-mt,i=r-mt;Rt=((t*7919+e*104729)%2147483646+2147483646)%2147483646+1;let u=new st({position:3,a:2,w:4,c:3,n2:2}),l=new st({position:3,normal:3,c:3,e:1}),x=new st({position:3,c:3,t:1,k:1}),a=new st({position:3,normal:3,c:3,e:1}),v=[],g=(n.r||[]).map(s=>({w:s[0]/10,p:bt(s,1,o,r)})),b=g.concat((n.r2||[]).map(s=>({w:s[0]/10,p:bt(s,1,o,r)}))),L=D.main.filter(s=>s.b[0]<c[2]+40&&s.b[2]>c[0]-40&&s.b[1]<c[3]+40&&s.b[3]>c[1]-40),P=new Map,Z=(s,h,p)=>{let m=Math.ceil(Math.hypot(h[0]-s[0],h[1]-s[1])/10);for(let T=0;T<=m;T++){let R=Math.floor((s[0]+(h[0]-s[0])*T/m)/20)*4096+Math.floor((s[1]+(h[1]-s[1])*T/m)/20),y=P.get(R);y||P.set(R,y=[]),(y[y.length-1]===void 0||y[y.length-1][0]!==s||y[y.length-1][1]!==h)&&y.push([s,h,p])}};for(let s of b)for(let h=1;h<s.p.length;h++)Z(s.p[h-1],s.p[h],s.w/2);for(let s of L)for(let h=1;h<s.p.length;h++){let p=s.p[h-1],m=s.p[h];Math.min(p[0],m[0])<c[2]+40&&Math.max(p[0],m[0])>c[0]-40&&Math.min(p[1],m[1])<c[3]+40&&Math.max(p[1],m[1])>c[1]-40&&Z(p,m,s.f)}let k=(s,h,p,m)=>{let T=Math.floor(s/20),R=Math.floor(h/20),y=5.5,F=!1;for(let A=T-1;A<=T+1;A++)for(let w=R-1;w<=R+1;w++){let E=P.get(A*4096+w);if(E)for(let[H,q,ht]of E){let et=q[0]-H[0],ot=q[1]-H[1],xt=vt(((s-H[0])*et+(h-H[1])*ot)/(et*et+ot*ot||1),0,1),kt=H[0]+et*xt-s,Q=H[1]+ot*xt-h,K=Math.hypot(kt,Q)||1;K-ht<y&&(y=K-ht,F=(kt*p+Q*m)/K>.6)}}return F},M=new Uint16Array(lt*lt),d=new Map((n.L||[]).map(s=>[s[1],s[0]])),B=[];(n.b||[]).forEach((s,h)=>{let p=s[0]/10,m=s[1]%10,T=Math.floor(s[1]/10)%10,R=s[1]>=100,y=bt(s,T?7:2,o,r),F=T?[s[2]/10+o,s[3]/10+r,s[4],s[5]/10,s[6]/10]:null;{let Q=y.length,K=Math.round((p-(T||m===4?0:an(m,p)))*10),_=1e9,Y=-1e9;for(let I of y)_=Math.min(_,I[1]),Y=Math.max(Y,I[1]);for(let I=Math.max(0,Math.floor(_-i));I<Math.min(lt,Y-i);I++){let S=I+.5+i,V=[];for(let C=0;C<Q;C++){let $=y[C],tt=y[(C+1)%Q];$[1]>S!=tt[1]>S&&V.push($[0]+(S-$[1])/(tt[1]-$[1])*(tt[0]-$[0]))}V.sort((C,$)=>C-$);for(let C=0;C+1<V.length;C+=2)for(let $=Math.max(0,Math.round(V[C]-f));$<Math.min(lt,V[C+1]-f);$++){let tt=I*lt+$;M[tt]<K&&(M[tt]=K)}}}if(m===4){$n(y,p,l);return}let A=Pt(m===0?Vn:m===1?Bn:m===2?Xn:Jn),w=Bt(),E=p,H,q,ht=0;F&&(H=F[3],q=F[4],ht=Math.min(2.4,q*.27,p*.34),E=p-ht);let et=m===2?w>.22:m===1&&p>7.5&&w>.4,ot=0,xt=0;if(et){let Q=0;for(let K=0;K<y.length;K++){let _=y[K],Y=y[(K+1)%y.length],I=Y[0]-_[0],S=Y[1]-_[1],V=Math.hypot(I,S);if(V<3)continue;let C=Math.min(V,34)*(.35+Math.max(-.25,I/V));C>Q&&(Q=C,ot=S/V,xt=-I/V)}}for(let Q=0;Q<y.length;Q++){let K=y[Q],_=y[(Q+1)%y.length],Y=_[0]-K[0],I=_[1]-K[1],S=Math.hypot(Y,I);if(S<.05)continue;let V=I/S,C=-Y/S,$=S>2.2&&k((K[0]+_[0])/2,(K[1]+_[1])/2,V,C),tt=V*ot+C*xt,Ct=m===0?$||C<-.6&&S>5&&w>.35?1:0:et?tt>.86&&S>2.4?2:tt<-.86&&S>4.5?5:6:m===1?$||S>9?3:6:m===2?3:4;$&&(R||m===1&&p>15&&w<.3||m===2&&w<.4)&&S>2.6&&(Ct+=10),F&&(Ct+=20);let An=[S,E,Ct,w],Zn=[V,-C],Ft=(Yt,kn,Dt)=>u.v({position:[Yt[0],Dt,-Yt[1]],a:[kn,Dt],w:An,c:A,n2:Zn});u.quad(Ft(K,0,0),Ft(_,S,0),Ft(_,S,E),Ft(K,0,E)),v.push(K[0],K[1],_[0],_[1],0)}let kt=Xt(y);if(F)Qn(l,F,E,p,H,q,T,A,Pt(hn));else{let Q=an(m,p),K=p-Q;Q&&_n(l,y,p,Q,A);let _=Pt(m===0&&Bt()<.55?hn:xn),Y=y.map(I=>l.v({position:[I[0],K,-I[1]],normal:[0,1,0],c:_,e:0}));for(let I of kt)l.tri(Y[I[0]],Y[I[1]],Y[I[2]]);if(m===1&&p>13||m===2){let I=y.reduce((V,C)=>V+C[0],0)/y.length,S=y.reduce((V,C)=>V+C[1],0)/y.length;St(l,I,S,p,Math.atan2(y[1][1]-y[0][1],y[1][0]-y[0][0]),3.4,2.6,2.5,A,2e-4)}}d.has(h)&&B.push([d.get(h),p+.5,y])});let J=(s,h,p,m,T)=>x.v({position:[s,0,-h],c:p,t:m,k:T}),X=(s,h,p,m,T,R=0)=>{let y=Ot(s,h),F=Ot(s,p),A=J(y[0][0],y[0][1],m,T,R),w=J(F[0][0],F[0][1],m,T,R);for(let E=1;E<s.length;E++){let H=J(y[E][0],y[E][1],m,T,R),q=J(F[E][0],F[E][1],m,T,R);x.quad(A,w,q,H),A=H,w=q}},z=s=>Math.abs(s[0]-c[0])<.12||Math.abs(s[0]-c[2])<.12||Math.abs(s[1]-c[1])<.12||Math.abs(s[1]-c[3])<.12,G=(s,h,p,m,T=0)=>{if(z(s))return;let R=J(s[0],s[1],p,m,T),y=-1;for(let F=0;F<=10;F++){let A=F/10*rn,w=J(s[0]+Math.cos(A)*h,s[1]+Math.sin(A)*h,p,m,T);y>=0&&x.tri(R,y,w),y=w}},O=U("#83878a"),j=U("#777c80"),N=U("#eceeec"),ft=U("#9fb37d"),nt=U("#b7ae98"),wt=U("#cbc7bd"),pn=U("#d9d6cd"),Mn=U("#7fa6b8");for(let s of n.o||[]){let h=bt(s,1,o,r),p=h.map(m=>J(m[0],m[1],s[0]?ft:nt,s[0]?2:0,2));for(let m of Xt(h))x.tri(p[m[0]],p[m[1]],p[m[2]])}for(let[s,h]of D.riv)for(let[p]of Vt(h,c))X(p,-s/2,s/2,Mn,6,2);let Jt=(s,h)=>s.un.some(p=>h>=p[0]&&h<=p[1]),At=[];for(let s of L)for(let[h,p]of Vt(s.p,c)){let m=Ht(h),T=m[m.length-1],R=[0,T];for(let y of s.un)for(let F of y)F-p>.5&&F-p<T-.5&&R.push(F-p);R.sort((y,F)=>y-F);for(let y=1;y<R.length;y++){let F=R[y-1],A=R[y],w=[ut(h,m,F).slice(0,2)];for(let E=0;E<h.length;E++)m[E]>F+.01&&m[E]<A-.01&&w.push(h[E]);w.push(ut(h,m,A).slice(0,2)),At.push([s,w,p+F,Jt(s,p+(F+A)/2)?1:0])}}for(let[s,h,,p]of At)X(h,-s.f,s.f,wt,3,p),X(h,-s.h-.22,s.h+.22,pn,3,p);for(let s of g)X(s.p,-s.w/2,s.w/2,O,1),G(s.p[0],s.w/2,O,1),G(s.p[s.p.length-1],s.w/2,O,1);for(let s of g)if(s.w>=4.3){let h=s.w/2-.42;X(s.p,-h,h,N,5),G(s.p[0],h,N,5),G(s.p[s.p.length-1],h,N,5)}for(let s of g){let h=s.w>=4.3?s.w/2-.56:s.w/2-.3;X(s.p,-h,h,O,1),G(s.p[0],h,O,1),G(s.p[s.p.length-1],h,O,1)}for(let[s,h,,p]of At)X(h,-s.h,s.h,j,1,p),G(s.p[0],dt(c,s.p[0][0],s.p[0][1],0)?s.h:0,j,1),G(s.p[s.p.length-1],dt(c,s.p[s.p.length-1][0],s.p[s.p.length-1][1],0)?s.h:0,j,1);let yn=(s,h,p)=>L.some(m=>m!==h&&zt(s,m.p)<m.h+p),Zt=(s,h,p,m,T,R)=>{let y=h[h.length-1],F=T+R;for(let A=2;A<y-2;A+=F){let w=ut(s.p,h,A);if(!dt(c,w[0],w[1],0))continue;let E=ut(s.p,h,Math.min(y,A+T)),H=[w[0]-w[3]*p,w[1]+w[2]*p];yn(H,s,1.5)||X([H,[E[0]-E[3]*p,E[1]+E[2]*p]],-m/2,m/2,N,5,Jt(s,A)?1:0)}};for(let s of L){if(!At.some(A=>A[0]===s))continue;let h=s.L,p=s.md?s.h>12?2.1:.9:0,m=(s.h-p-.9)/s.n;for(let A of[1,-1]){Zt(s,h,A*(s.h-.7),.16,4,0);for(let w=1;w<s.n;w++)Zt(s,h,A*(p+.2+m*w),.14,5,5);p&&Zt(s,h,A*(p+.1),.16,4,0)}if(p||Zt(s,h,0,.16,5,5),!s.md)continue;let T=h[h.length-1],R=s.h>12?1.7:.55,y=[],F=()=>{y.length>2&&Yn(a,y,R),y=[]};for(let A=0;A<=T;A+=3){let w=ut(s.p,h,A);if(!dt(c,w[0],w[1],3)){F();continue}if(D.br&&s===D.main[D.br.m]&&Math.abs(A-D.br.s)<D.br.R+2){F();continue}L.some(H=>H!==s&&zt(w,H.p)<H.h+5)||b.some(H=>H.w>4.6&&Math.min(Math.hypot(H.p[0][0]-w[0],H.p[0][1]-w[1]),Math.hypot(H.p[H.p.length-1][0]-w[0],H.p[H.p.length-1][1]-w[1]))<H.w/2+4.5)||D.rail.some(H=>zt(w,H)<8)?F():y.push(w)}F()}let gn=U("#8d8378"),mn=U("#b9bec2");for(let s of D.rail)for(let[h]of Vt(s,c)){X(h,-4.6,4.6,gn,4,1);for(let p of[-2.42,-1.35,1.35,2.42])X(h,p-.05,p+.05,mn,5,1)}let Qt=new Int16Array(15625).fill(-1);{let s=0,h=n.ag||[];for(let p=0;p<h.length;p+=2)Qt.fill(h[p],s,s+h[p+1]),s+=h[p+1]}let _t=(s,h)=>{let p=new Float32Array(s.length*16);return s.forEach((m,T)=>{let[R,y,F,A,w]=h(m),E=Math.cos(F),H=Math.sin(F);p.set([E*A,0,-H*A,0,0,w,0,0,H*A,0,E*A,0,R,0,-y,1],T*16)}),p},Ut=n.t||[],Gt=n.e||[],vn=_t(Ut,s=>[s[0]/10+o,s[1]/10+r,s[0],s[2]/10*.95,s[2]/10]),bn=_t(Gt,s=>[s[0]/10+o,s[1]/10+r,s[2]*Math.PI/180,1,1]),$t=[];for(let s of Gt){if(s[3]<0)continue;let h=Gt[s[3]];for(let[p,m]of[[-.75,8.8],[0,8.8],[.75,8.8],[.5,7.95],[0,6.2]]){let T=A=>{let w=A[2]*Math.PI/180;return[A[0]/10+o-Math.sin(w)*p,A[1]/10+r+Math.cos(w)*p]},R=T(h),y=T(s),F=null;for(let A=0;A<=5;A++){let w=A/5,E=[R[0]+(y[0]-R[0])*w,m-(m<7?.55:.4)*4*w*(1-w),-(R[1]+(y[1]-R[1])*w)];F&&$t.push(...F,...E),F=E}}}let Nt=new Uint8Array(Ut.length);Ut.forEach((s,h)=>{Nt[h]=(Math.abs(s[0])+Math.abs(s[1]))%5});let It=new Float32Array(v),[dn,wn]=un(It,It.length/5,f,i,sn);return{i:t,j:e,W:u.out(),R:l.out(),g:x.out(),pr:a.n?a.out():null,seg:It,gs:dn,gi:wn,HT:M,AG:Qt,an:n.an||[],tm:vn,tc:Nt,pm:bn,lp:new Float32Array($t),rd:g,ed:B,nb:(n.b||[]).length}}function Yn(t,e,n){let o=U("#c8c6be"),r=U("#5f7a4e"),c=null;e.forEach(f=>{let i=-f[3],u=f[2],l=(a,v,g,b)=>t.v({position:[f[0]+i*a,v,-(f[1]+u*a)],normal:g,c:b,e:0}),x=[l(-n,0,[-i,0,u],o),l(-n,.22,[-i,0,u],o),l(-n,.22,[0,1,0],o),l(n,.22,[0,1,0],o),l(n,.22,[i,0,-u],o),l(n,0,[i,0,-u],o)];if(n>1&&x.push(l(-n*.72,.62,[0,1,0],r),l(n*.72,.62,[0,1,0],r),l(-n*.72,.2,[-i,.3,u],r),l(-n*.72,.62,[-i,.3,u],r),l(n*.72,.2,[i,.3,-u],r),l(n*.72,.62,[i,.3,-u],r)),c)for(let a=0;a<x.length;a+=2)t.quad(c[a],c[a+1],x[a+1],x[a]);c=x})}self.onmessage=t=>{let e=t.data;if(e.init){D=e.init,D.main.forEach(o=>{o.b=ln(o.p),o.L=Ht(o.p),o.un=o.un||[]});return}let n=o=>fetch(e.url).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(r=>{let c=Nn(e.i,e.j,r),f=[c.seg.buffer,c.gs.buffer,c.gi.buffer,c.HT.buffer,c.AG.buffer,c.tm.buffer,c.tc.buffer,c.pm.buffer,c.lp.buffer];for(let i of["W","R","g","pr"])if(c[i]){f.push(c[i].ix.buffer);for(let u in c[i].at)f.push(c[i].at[u][0].buffer)}self.postMessage(c,f)}).catch(r=>{o<3?setTimeout(()=>n(o+1),700*o):self.postMessage({i:e.i,j:e.j,err:String(r)})});n(1)};})();
`;var j_=new Float32Array(0);function Q_(){this.array=j_}var yu=(i,t,e)=>{let n=new Fe(i,t,!!e);return n.onUpload(Q_),n};function Wn(i){let t=new Ge;for(let e in i.at){let[n,s,r]=i.at[e];t.setAttribute(e,yu(n,s,r))}return t.setIndex(yu(i.ix,1)),t}var t1=["#5f8a4a","#6c9450","#517a45","#7d9a55","#a59a4e"].map(i=>new xe(...tn(i)));function gp(i,t,e,n,s,r,o,a){let l=[_u({}),_u({CUT:1})],c=[hu({}),hu({CUT:1})],f=new Map,v=new Set,d=(P,U)=>P+"_"+U,u=fi();for(let P=0;P<e.keys.length;P+=2)v.add(d(e.keys[P],e.keys[P+1]));let m=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-1)),b=URL.createObjectURL(new Blob([mp],{type:"text/javascript"})),x=[],_=0,M=[],C=[];for(let P=0;P<m;P++){let U=new Worker(b);U.postMessage({init:{main:n,rail:s,riv:e.riv.map(G=>[G[0],qi(G,1).map(X=>[X[0]*10,X[1]*10])]),br:r}}),U.onmessage=G=>{U.n--,_--;let X=G.data,lt=f.get(d(X.i,X.j));if(lt){if(X.err){lt.st=0,lt.bad=(lt.bad||0)+1,lt.t=performance.now();return}lt.o=X,lt.st=2,M.push(lt)}},U.n=0,x.push(U)}let y=(P,U,G)=>Math.hypot(Math.max(P.i*ue-U,0,U-P.i*ue-ue),Math.max(P.j*ue-G,0,G-P.j*ue-ue));function L(P,U,G,X,lt){let h=[],tt=Math.floor((P-G)/ue),ht=Math.floor((P+G)/ue),dt=Math.floor((U-G)/ue),gt=Math.floor((U+G)/ue);for(let ut=tt;ut<=ht;ut++)for(let Tt=dt;Tt<=gt;Tt++){let Qt=d(ut,Tt);if(!v.has(Qt))continue;let St=f.get(Qt),jt=y({i:ut,j:Tt},P,U);jt>G||(St||(St={i:ut,j:Tt,k:Qt,st:0,m:[]},f.set(Qt,St)),St.st===0&&!(St.bad>4&&performance.now()-St.t<15e3)&&h.push([jt-.35*((ut+.5)*ue-P)*X-.35*((Tt+.5)*ue-U)*lt,St]))}h.sort((ut,Tt)=>ut[0]-Tt[0]);for(let[,ut]of h){if(_>=m*2)break;let Tt=x.reduce((Qt,St)=>St.n<Qt.n?St:Qt);Tt.n++,_++,ut.st=1,Tt.postMessage({i:ut.i,j:ut.j,url:new URL(t(ut.k),document.baseURI).href})}for(let ut of f.values())y(ut,P,U)>G+420&&w(ut);return h.length+_}function w(P){f.delete(P.k);let U=M.indexOf(P);U>=0&&M.splice(U,1);for(let G of P.m)i.remove(G),C.push(G);P.m=[],a(P,!1)}function p(P){for(let U=0;U<2&&C.length;U++){let G=C.pop();G.geometry.dispose(),G.isInstancedMesh&&G.dispose()}for(;P-- >0&&M.length;){let U=M[0];A(U)||(M.shift(),U.st=3,U.o=null,a(U,!0))}return M.length}let S=P=>new ri(new $((P.i+.5)*ue,30,-(P.j+.5)*ue),ue*.86);function N(P,U,G,X){return U.matrixAutoUpdate=!1,U.geometry.boundingSphere=S(P),U.renderOrder=G,U.near=X,i.add(U),P.m.push(U),U}function A(P){let U=P.o,G=P.p=(P.p||0)+1;if(G===1)return Object.assign(P,{seg:U.seg,gs:U.gs,gi:U.gi,HT:U.HT,AG:U.AG,an:U.an,rd:U.rd,seen:new Int32Array(U.seg.length/5),nb:U.nb,ed:U.ed}),U.g.n&&N(P,new he(Wn(U.g),ap),-9.6),!0;if(G===2)return U.W.n&&(N(P,new he(Wn(U.W),l[0]),0).mt=l),!0;if(G===3){if(U.R.n){let X=N(P,new he(Wn(U.R),c[0]),0);X.mt=c,X.layers.enable(1)}return!0}if(G===4)return U.pr&&N(P,new he(Wn(U.pr),u),0,700),!0;if(G===5){if(U.tm.length){let X=U.tm.length/16,lt=new rs(o.tree,u,X);lt.instanceMatrix=new ss(U.tm,16);for(let h=0;h<X;h++)lt.setColorAt(h,t1[U.tc[h]]);lt.boundingSphere=S(P),N(P,lt,0,620).layers.enable(1)}if(U.pm.length){let X=new rs(o.pole,u,U.pm.length/16);X.instanceMatrix=new ss(U.pm,16),X.boundingSphere=S(P),N(P,X,0,260).layers.enable(1)}if(U.lp.length){let X=new Ge;X.setAttribute("position",yu(U.lp,3)),N(P,new oo(X,cp),5,160)}return!0}return!1}function O(P,U,G,X,lt,h){for(let tt of f.values()){let ht=Math.hypot(y(tt,P,U),G),dt=h&&Math.min(y(tt,P,U),y(tt,X,lt))<30?1:0;for(let gt of tt.m)gt.visible=!gt.near||ht<gt.near,gt.mt&&(gt.material=gt.mt[dt])}}let D=[];function F(P,U,G){D.length=0;let X=Math.floor((P-an+G)/ue),lt=Math.floor((P+an-G)/ue),h=Math.floor((U-an+G)/ue),tt=Math.floor((U+an-G)/ue);for(let ht=X;ht<=lt;ht++)for(let dt=h;dt<=tt;dt++){let gt=f.get(d(ht,dt));gt&&gt.HT&&D.push(gt)}return D}function I(P,U){let G=0,X=Math.floor((P-an)/ue),lt=Math.floor((P+an)/ue),h=Math.floor((U-an)/ue),tt=Math.floor((U+an)/ue);for(let ht=X;ht<=lt;ht++)for(let dt=h;dt<=tt;dt++){let gt=f.get(d(ht,dt));if(!gt||!gt.HT)continue;let ut=Math.floor(P-ht*ue+an),Tt=Math.floor(U-dt*ue+an);if(ut>=0&&Tt>=0&&ut<hc&&Tt<hc){let Qt=gt.HT[Tt*hc+ut];Qt>G&&(G=Qt)}}return G/10}let k=0;function V(P,U,G,X,lt){k++;let h=Math.floor((P-an)/ue),tt=Math.floor((G+an)/ue),ht=Math.floor((U-an)/ue),dt=Math.floor((X+an)/ue);for(let gt=h;gt<=tt;gt++)for(let ut=ht;ut<=dt;ut++){let Tt=f.get(d(gt,ut));if(!Tt||!Tt.seg)continue;let Qt=gt*ue-an,St=ut*ue-an,jt=Math.floor((P-Qt)/vn),de=Math.floor((G-Qt)/vn),Zt=Math.floor((U-St)/vn),Ae=Math.floor((X-St)/vn);for(let ve=Math.max(0,jt);ve<=Math.min(fs-1,de);ve++)for(let Ve=Math.max(0,Zt);Ve<=Math.min(fs-1,Ae);Ve++){let Ce=ve*fs+Ve;for(let rn=Tt.gs[Ce];rn<Tt.gs[Ce+1];rn++){let Ze=Tt.gi[rn];Tt.seen[Ze]!==k&&(Tt.seen[Ze]=k,lt(Tt.seg,Ze*5))}}}}function B(P,U){if(I(P,U)<=0&&I(P+1,U)<=0&&I(P-1,U)<=0&&I(P,U+1)<=0&&I(P,U-1)<=0)return!1;for(let G of F(P,U,0)){k++;let X=0,lt=Kt(Math.floor((U-G.j*ue+an)/vn),0,fs-1),h=G.seg;for(let tt=Kt(Math.floor((P-G.i*ue+an)/vn),0,fs-1);tt<fs;tt++){let ht=tt*fs+lt;for(let dt=G.gs[ht];dt<G.gs[ht+1];dt++){let gt=G.gi[dt],ut=gt*5;G.seen[gt]!==k&&(G.seen[gt]=k,h[ut+1]>U!=h[ut+3]>U&&P<h[ut]+(U-h[ut+1])/(h[ut+3]-h[ut+1])*(h[ut+2]-h[ut])&&X++)}}if(X&1)return!0}return!1}return{want:L,step:p,show:O,hAt:I,segsAt:V,inB:B,CK:f,at4:F,key:d,ready:(P,U)=>{let G=f.get(d(Math.floor(P/ue),Math.floor(U/ue)));return!v.has(d(Math.floor(P/ue),Math.floor(U/ue)))||!!(G&&G.st===3)},left:()=>_+M.length,loaded:()=>[...f.values()].filter(P=>P.st===3).length,end:()=>{x.forEach(P=>P.terminate()),URL.revokeObjectURL(b)}}}var bu=Math.hypot(Us.x,Us.z),Ir=Us.x/bu,Lr=Us.z/bu,Su=Us.y/bu;ae.uSe.value.set(Ir,Lr,Su,0);var e1=new Ne({side:Ye,blending:Jn,vertexShader:`attribute float e; varying float vY; varying float vE; void main(){ mat4 m=modelMatrix;
    #ifdef USE_INSTANCING
      m=m*instanceMatrix;
    #endif
    vec4 p=m*vec4(position,1.); vY=p.y; vE=e; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:"precision highp float; varying float vY; varying float vE; void main(){ if(vE>.0001&&vE<.005) discard; gl_FragColor=vec4(vY,vY,0.,1.); }"}),wu="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",gc=new Ne({depthTest:!1,depthWrite:!1,blending:Jn,uniforms:{t:{value:null},o:{value:new Te}},vertexShader:wu,fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; void main(){ vec4 a=texture2D(t,vU); float v=vU.y+o.x, b=v>1.?0.:texture2D(t,vec2(vU.x,v)).r; gl_FragColor=vec4(max(a.r,b-o.y),a.g,0.,1.); }"}),Mu=new Ne({depthTest:!1,depthWrite:!1,blending:Jn,uniforms:{t:{value:null},o:{value:new Te}},vertexShader:wu,fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; void main(){ vec4 c=texture2D(t,vU); float s=c.r, w=1.; for(int i=1;i<=4;i++){ float d=float(i), k=1.-d*.2, lim=o.y*(d+.6); float a=texture2D(t,vU+vec2(o.x*d,0.)).r, b=texture2D(t,vU-vec2(o.x*d,0.)).r; float p=k*step(abs(a-c.r),lim), q=k*step(abs(b-c.r),lim); s+=a*p+b*q; w+=p+q; } gl_FragColor=vec4(s/w,c.g,0.,1.); }"}),Pr=new Ne({depthTest:!1,depthWrite:!1,blending:Jn,uniforms:{t:{value:null},o:{value:new Te}},vertexShader:wu,fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; float g(float k){ vec4 c=texture2D(t,vU+o.xy*k); return min(o.z>.5?c.g:c.r,40.); } void main(){ float s=g(0.)*.20+(g(-1.)+g(1.))*.165+(g(-2.)+g(2.))*.115+(g(-3.)+g(3.))*.075+(g(-4.)+g(4.))*.045; gl_FragColor=vec4(s,s,0.,1.); }"});function xp(i,t,e){let n=new ki,s=new Vi(-1,1,1,-1,0,1),r=new he(new ai(2,2),gc);r.frustumCulled=!1,n.add(r);let o=new xe,a=(u,m)=>new gn(u,u,{type:Vn,minFilter:Qe,magFilter:Qe,depthBuffer:m,stencilBuffer:!1,generateMipmaps:!1}),l=(u,m)=>{r.material=u,i.setRenderTarget(m),i.render(n,s)};function c(u,m,b,x,_){let M=a(u,!0),C=a(u,!0),y=m/u,L=new Vi(-m/2,m/2,m/2,-m/2,1,700),w=_?[a(_,!1),a(_,!1)]:null;L.layers.set(1),L.up.set(Ir,0,Lr);let p=1e9,S=1e9,N=!0,A=-1e9,O=Math.min(10,Math.ceil(Math.log2(130/y+1)));function D(F,I,k){let V=y*8,B=Math.round((-F*Lr+I*Ir)/V)*V,P=Math.round((F*Ir+I*Lr+m*.1)/V)*V;if(!(Math.max(Math.abs(B-p),Math.abs(P-S))>m*.1||N&&k-A>220))return!1;p=B,S=P,N=!1,A=k;let U=-B*Lr+P*Ir,G=B*Ir+P*Lr;L.position.set(U,500,G),L.lookAt(U,0,G),L.updateMatrixWorld(!0);let X=i.getRenderTarget(),lt=i.getClearAlpha(),h=i.autoClear;i.getClearColor(o),i.setClearColor(0,1),i.autoClear=!0,t.overrideMaterial=e1,i.setRenderTarget(M),i.render(t,L),t.overrideMaterial=null,w&&(Pr.uniforms.t.value=M.texture,Pr.uniforms.o.value.set(1/_,0,1,0),l(Pr,w[0]),Pr.uniforms.t.value=w[0].texture,Pr.uniforms.o.value.set(0,1/_,0,0),l(Pr,w[1]),ae.uA0.value=w[1].texture);for(let tt=0;tt<O;tt++){let ht=2**tt;gc.uniforms.t.value=M.texture,gc.uniforms.o.value.set(ht/u,ht*y*Su,0,0),l(gc,C);let dt=M;M=C,C=dt}Mu.uniforms.t.value=M.texture,Mu.uniforms.o.value.set(1/u,y*Su*1.05,0,0),l(Mu,C);{let tt=M;M=C,C=tt}return b.value=M.texture,x.value.set(U,G,1/m,1),i.setRenderTarget(X),i.setClearColor(o,lt),i.autoClear=h,!0}return{run:D,dirt:()=>{N=!0},end:()=>{M.dispose(),C.dispose(),w&&w.forEach(F=>F.dispose())}}}let f=c(e?1024:2048,e?420:560,ae.uS0,ae.uSc,e?192:256),v=c(e?768:1024,e?1500:2300,ae.uS1,ae.uSd,0),d=0;return{run:(u,m,b)=>{(!f.run(u,m,b)||d++<4)&&v.run(u,m,b)},dirt:()=>{f.dirt(),v.dirt()},end:()=>{f.end(),v.end()}}}var n1=/商店街|公園|広場|緑地|庭園|農園|遊び場|グラウンド|コート|図書館|児童館|集会|会議|手続き|相談|史跡|文化財|寺|神社|名所|ホール|美術館|博物館|動物園|学校|病院|保育|配達/,i1=/そば|うどん|寿司|すし|和食|和菓子|割烹|鮨|懐石|茶/,vp=[["#a3281c","#fff"],["#1d5a3c","#fff"],["#1f3a68","#fff"],["#f3efe4","#2a2622"],["#f6f4ee","#8c1f1f"],["#c77b1e","#fff"],["#3a2c25","#f3e6c8"],["#24282c","#fff"],["#efe6cf","#23402f"],["#6b2331","#fff"],["#2b5f73","#fff"],["#e9e9e6","#1f3a68"]],s1=i=>{let t=7;for(let e=0;e<i.length;e++)t=(t*31+i.charCodeAt(e))%1000003;return t};function _p(i,t,e,n){let s=t?24:48,r=1024,o=t?1024:2048,a=512,l=Math.floor(o/Math.ceil(s/2)),c=document.createElement("canvas");c.width=r,c.height=o;let f=c.getContext("2d"),v=new lo(c);v.minFilter=li,v.magFilter=Qe,v.anisotropy=8,v.flipY=!1;let d=new Float32Array(s*12),u=new Float32Array(s*8),m=new Float32Array(s*12),b=[];for(let A=0;A<s;A++){let O=A*4;b.push(O,O+1,O+2,O,O+2,O+3)}let x=new Ge;x.setAttribute("position",new Fe(d,3)),x.setAttribute("uv",new Fe(u,2)),x.setAttribute("n3",new Fe(m,3)),x.setIndex(b);let _=new Ne({uniforms:Object.assign({tx:{value:v}},ae),side:Ye,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:"attribute vec3 n3; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ vU=uv; vN=n3; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Hn+"uniform sampler2D tx; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ cut(vP); vec3 c=texture2D(tx,vU).rgb; float s=max(dot(vN,uSun),0.)*sunAt(vP+vN*.5,0.)*(1.-uN); vec3 b=c*EW(s,.86*aoAt(vP+vN*1.8)); b=light(b,vP)+c*.62*uN; gl_FragColor=vec4(fog(b,vP),1.); }"}),M=new he(x,_);M.frustumCulled=!1,M.renderOrder=1,i.add(M);let C=new Array(s).fill(null),y=new Map,L=0;function w(A,O){let[D,F]=vp[s1(O.n)%vp.length],I=(A&1)*a,k=(A>>1)*l,V=O.sg.w,B=V/O.sg.h,P=Math.min(a-8,(l-8)*B),U=P/B,G=U*.6,X=i1.test(O.k+O.n);O.sg.uv=[I+4,k+4,P,U],f.fillStyle=D,f.fillRect(I,k,a,l),f.strokeStyle="rgba(0,0,0,.35)",f.lineWidth=2,f.strokeRect(I+5,k+5,P-2,U-2),f.fillStyle=F,f.textAlign="center",f.textBaseline="middle",f.font=X?"700 "+G+'px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","Noto Serif CJK JP",serif':"800 "+G+'px "Hiragino Sans","Noto Sans JP","Noto Sans CJK JP",sans-serif',f.fillText(O.sg.nm,I+4+P/2,k+4+U*.53,P*.92)}function p(A){A.sg=null;let O=A.n.replace(/[（(][^）)]*[）)]/g,"").replace(/\u3000/g," ").trim();if(n1.test(A.k)||!O||O.length>24)return;let D=n(A.x,A.y);if(!D||D[0]>42)return;let F=A.x-D[1],I=A.y-D[2],k=Math.hypot(F,I);if(k<.5)return;F/=k,I/=k;let V=k+9,B=D[1]+F*V,P=D[2]+I*V,U=V,G=null;if(e.segsAt(Math.min(D[1],B),Math.min(D[2],P),Math.max(D[1],B),Math.max(D[2],P),(St,jt)=>{let de=St[jt],Zt=St[jt+1],Ae=St[jt+2]-de,ve=St[jt+3]-Zt,Ve=F*ve-I*Ae;if(Math.abs(Ve)<1e-9)return;let Ce=((de-D[1])*ve-(Zt-D[2])*Ae)/Ve,rn=((de-D[1])*I-(Zt-D[2])*F)/Ve;Ce>.3&&Ce<U&&rn>=0&&rn<=1&&(U=Ce,G=[de,Zt,de+Ae,Zt+ve,rn])}),!G)return;let X=Math.hypot(G[2]-G[0],G[3]-G[1]);if(X<1.7)return;let lt=(G[2]-G[0])/X,h=(G[3]-G[1])/X,tt=h,ht=-lt;if(tt*F+ht*I>-.25)return;let dt=.62,gt=Math.min(X-.3,Math.max(1.3,Math.min(5.2,[...O].reduce((St,jt)=>St+(jt.charCodeAt(0)<256?.24:.42),.5)))),ut=G.slice(0,4).map(St=>St.toFixed(1)).join(),Tt=e.hAt(D[1]+F*(U+1),D[2]+I*(U+1)),Qt=y.get(ut);Qt||y.set(ut,Qt=[]);for(let St=0;St<5;St++){let jt=2.74+St*2.9;if(St&&jt+dt>Tt-.4)break;let de=Math.max(gt/2+.12,Math.min(X-gt/2-.12,G[4]*X));for(let Zt of[0,gt+.2,-gt-.2,gt/2,-gt/2]){let Ae=de+Zt;if(!(Ae<gt/2+.05||Ae>X-gt/2-.05||Qt.some(ve=>ve[2]===St&&Math.abs(ve[0]-Ae)<(ve[1]+gt)/2+.08))){Qt.push([Ae,gt,St]),A.sg={nm:O,x:G[0]+lt*Ae+tt*.07,y:G[1]+h*Ae+ht*.07,tx:lt,ty:h,nx:tt,ny:ht,w:gt,h:dt,z:jt};return}}}}function S(A,O){let D=O.sg,F=A*12,I=D.w/2,k=[[-I,D.z],[I,D.z],[I,D.z+D.h],[-I,D.z+D.h]],[V,B,P,U]=D.uv;k.forEach((G,X)=>{d[F+X*3]=D.x+D.tx*G[0],d[F+X*3+1]=G[1],d[F+X*3+2]=-(D.y+D.ty*G[0]),m[F+X*3]=D.nx,m[F+X*3+1]=0,m[F+X*3+2]=-D.ny,u[A*8+X*2]=(V+(X===1||X===2?P:0))/r,u[A*8+X*2+1]=(B+(X<2?U:0))/o})}function N(A,O,D,F){let I=[];if(F>0)for(let P of A){let U=Math.abs(P.x-O)+Math.abs(P.y-D);if(U<F){if(P.sg===void 0){if(!e.ready(P.x,P.y))continue;p(P)}P.sg&&I.push([U,P])}}I.sort((P,U)=>P[0]-U[0]);let k=I.slice(0,s).map(P=>P[1]),V=!1;for(let P=0;P<s;P++)C[P]&&k.indexOf(C[P])<0&&(C[P]=null,d.fill(0,P*12,P*12+12),V=!0);let B=!1;for(let P of k){if(C.indexOf(P)>=0)continue;let U=C.indexOf(null);if(U<0)break;C[U]=P,w(U,P),S(U,P),V=B=!0}if(V)for(let P of["position","uv","n3"])x.attributes[P].needsUpdate=!0;B&&(v.needsUpdate=!0),L=k.length}return{run:N,count:()=>L}}function Mp(i,t){let e=ds(i),n=0,s=0;for(let l=1;l<i.length;l++)for(let c=1;c<t.length;c++){let f=i[l-1],v=i[l],d=t[c-1],u=t[c],m=v[0]-f[0],b=v[1]-f[1],x=u[0]-d[0],_=u[1]-d[1],M=m*_-b*x;if(Math.abs(M)<1e-9)continue;let C=((d[0]-f[0])*_-(d[1]-f[1])*x)/M,y=((d[0]-f[0])*b-(d[1]-f[1])*m)/M;C<0||C>1||y<0||y>1||(n=e[l-1]+C*(e[l]-e[l-1]),s=(x*m+_*b)/(-x*b+_*m))}let r={p:i,L:e,s:n,k:s,H:6.1,R:132,TOP:13,W:10.2,SP:6.6,TH:1.25};r.z=l=>{let c=Math.abs(l-r.s);return c>=r.R?0:c<=r.TOP?r.H:r.H*(.5+.5*Math.cos(Math.PI*(c-r.TOP)/(r.R-r.TOP)))};let o=[];for(let l=1;l<i.length;l++)e[l]>n-r.R-60&&e[l-1]<n+r.R+60&&o.push(l);r.uv=(l,c)=>{let f=1e9,v=0,d=0;for(let u of o){let m=i[u-1],b=i[u][0]-m[0],x=i[u][1]-m[1],_=Math.hypot(b,x),M=Kt(((l-m[0])*b+(c-m[1])*x)/_/_,0,1),C=Math.hypot(m[0]+b*M-l,m[1]+x*M-c);C<f&&(f=C,v=e[u-1]+M*_,d=((c-m[1])*b-(l-m[0])*x)/_)}return[v,d]};let a=Ci(i,e,n);return r.c=[a[0],a[1]],r.in=(l,c)=>{if(Math.abs(l-r.c[0])>40||Math.abs(c-r.c[1])>r.R+6)return!1;let f=r.uv(l,c);return Math.abs(f[1])<r.W&&Math.abs(f[0]-r.s)<r.R},r.pt=(l,c)=>{let f=Ci(i,e,l-5),v=Ci(i,e,l+5),d=Ci(i,e,l),u=Math.hypot(v[0]-f[0],v[1]-f[1]);return[d[0]-(v[1]-f[1])/u*c,d[1]+(v[0]-f[0])/u*c]},r}function r1(i,t,e,n,s){let r=new ui({position:3,normal:3,c:3,e:1}),o=new ui({position:3,c:3,t:1,sh:1}),a=tn("#b9bab4"),l=tn("#d3d5d1"),c=tn("#8f9492"),f=tn("#777c80"),v=tn("#eceeec"),d=e.s-e.R,u=e.s+e.R,m=D=>.9*Math.min(1,.3+Math.min(D-d,u-D)/9),b=(D,F)=>[13.6,21].some(I=>n(D[0]-uc*(I-F),D[1]-fc*(I-F)))?1:0,x=[],_=Math.round((u-d)/3);for(let D=0;D<=_;D++)x.push(d+(u-d)*D/_);let M=30,C=e.W-.3,y=null;for(let D of x){let F=[];for(let I=0;I<=M;I++){let k=e.pt(D,-C+2*C*I/M),V=e.z(D);F.push(o.v({position:[k[0],V,-k[1]],c:f,t:1,sh:b(k,V)}))}if(y)for(let I=0;I<M;I++)o.quad(y[I],y[I+1],F[I+1],F[I]);y=F}let L=(D,F,I,k)=>{let V=null,B=Math.max(1,Math.ceil((F-D)/3));for(let P=0;P<=B;P++){let U=D+(F-D)*P/B,G=e.z(U)+.02,X=[-1,1].map(lt=>{let h=e.pt(U,I+lt*k/2);return o.v({position:[h[0],G,-h[1]],c:v,t:5,sh:b(h,G)})});V&&o.quad(V[0],V[1],X[1],X[0]),V=X}};for(let D of[1,-1]){L(d,u,D*(e.W-.8),.16),L(d,u,D*2.2,.16);for(let F=2+Math.floor(d/10)*10;F<u;F+=10)F>=d&&F+5<=u&&L(F,F+5,D*6.47,.14)}let w=new he(Wn(o.out()),lp);w.matrixAutoUpdate=!1,w.renderOrder=-7,i.add(w);let p=(D,F,I,k)=>r.v({position:[D[0],F,-D[1]],normal:I,c:k,e:0}),S=(D,F,I,k,V,B,P,U)=>r.quad(p(D,I,P,U),p(F,k,P,U),p(F,B,P,U),p(D,V,P,U));for(let D of[1,-1]){let F=e.s+e.k*D*e.W,I=[F-e.SP,F+e.SP],k=x.concat(I).sort((V,B)=>V-B);for(let V=1;V<k.length;V++){let B=k[V-1],P=k[V];if(P-B<.01)continue;let U=e.pt(B,D*e.W),G=e.pt(P,D*e.W),X=e.pt(B,D*C),lt=e.pt(P,D*C),h=e.z(B),tt=e.z(P),ht=(B+P)/2>I[0]&&(B+P)/2<I[1],dt=h+m(B),gt=tt+m(P),ut=Math.hypot(G[0]-U[0],G[1]-U[1]),Tt=-(G[1]-U[1])/ut*D,Qt=(G[0]-U[0])/ut*D,St=[Tt,0,-Qt],jt=[-Tt,0,Qt];S(U,G,ht?h-e.TH:0,ht?tt-e.TH:0,h-.12,tt-.12,St,ht?c:a),S(U,G,h-.12,tt-.12,dt,gt,St,l),S(X,lt,h,tt,dt,gt,jt,l),r.quad(p(X,dt,[0,1,0],l),p(lt,gt,[0,1,0],l),p(G,gt,[0,1,0],l),p(U,dt,[0,1,0],l));let de=[e.pt(B,D*(e.W-.15)),e.pt(P,D*(e.W-.15))];s.push([de[0][0],de[0][1],de[1][0],de[1][1],ht?2:1]),D<0&&t.quad(...[[U,0],[G,0],[G,gt],[U,dt]].map(Zt=>t.v({position:[Zt[0][0]+uc*Zt[1],0,-(Zt[0][1]+fc*Zt[1])]})))}for(let V of[d,u])S(e.pt(V,D*e.W),e.pt(V,D*C),0,0,m(V),m(V),[0,0,V===d?1:-1],tn("#e6b93c"));for(let V of[-1,1]){let B=e.pt(F+V*e.SP,D*e.W),P=e.pt(e.s+e.k*D*24+V*e.SP,D*24),U=Math.hypot(P[0]-B[0],P[1]-B[1]),G=Math.atan2(P[1]-B[1],P[0]-B[0]);s.push([B[0],B[1],P[0],P[1],4]);for(let[X,lt,h]of[[.35,.1,l],[.72,.1,l],[1.1,.16,tn("#e6b93c")]])Cr(r,(B[0]+P[0])/2,(B[1]+P[1])/2,X,G,U,.07,lt,h);for(let X=0;X<=6;X++)Cr(r,B[0]+(P[0]-B[0])*X/6,B[1]+(P[1]-B[1])*X/6,0,G,.1,.1,1.24,tn("#9aa0a2"))}}let N=(D,F)=>e.pt(e.s+e.k*D*e.W+F*e.SP,D*e.W),A=e.H-e.TH;for(let D of[-1,1]){let F=N(1,D),I=N(-1,D);S(F,I,0,0,A,A,[0,0,D],tn("#a5a7a2")),s.push([F[0],F[1],I[0],I[1],3])}r.quad(...[N(1,-1),N(-1,-1),N(-1,1),N(1,1)].map(D=>p(D,A,[0,-1,0],c)));let O=new he(Wn(r.out()),fi());O.matrixAutoUpdate=!1,i.add(O)}var yp=i=>{let t=[],e=[0,0,0,0];for(let n=0;n+3<i.length;n+=4){for(let s=0;s<4;s++)e[s]+=i[n+s];t.push(e.map(s=>s/10))}return t};function Sp(i,t){let e=t.dk.map((y,L)=>({p:yp(y),k:0,nm:t.dn[L][0],mm:t.dn[L][1]})),n={p:yp(t.mt),k:1,nm:2,mm:0};e.push(n);let s=16,r=new Map,o=(y,L)=>y*8192+L;e.forEach((y,L)=>{y.n=y.p.map((w,p)=>{let S=y.p[Math.max(0,p-1)],N=y.p[Math.min(y.p.length-1,p+1)],A=Math.hypot(N[0]-S[0],N[1]-S[1])||1;return[(N[0]-S[0])/A,(N[1]-S[1])/A]});for(let w=1;w<y.p.length;w++){let p=y.p[w-1],S=y.p[w],N=Math.max(p[3],S[3])+1.5;for(let A=Math.floor((Math.min(p[0],S[0])-N)/s);A<=Math.floor((Math.max(p[0],S[0])+N)/s);A++)for(let O=Math.floor((Math.min(p[1],S[1])-N)/s);O<=Math.floor((Math.max(p[1],S[1])+N)/s);O++){let D=o(A,O),F=r.get(D);F||r.set(D,F=[]),F.push([L,w])}}});function a(y,L){let w=r.get(o(Math.floor(y/s),Math.floor(L/s)));if(!w)return null;let p=new Map;for(let[S,N]of w){let A=e[S].p[N-1],O=e[S].p[N],D=O[0]-A[0],F=O[1]-A[1],I=D*D+F*F,k=Kt(((y-A[0])*D+(L-A[1])*F)/I,0,1),V=y-A[0]-D*k,B=L-A[1]-F*k,P=Math.hypot(V,B),U=A[3]+(O[3]-A[3])*k;if(P>U)continue;let G=p.get(S);(!G||P<Math.abs(G[1]))&&p.set(S,[A[2]+(O[2]-A[2])*k,D*B-F*V<0?-P:P,U,S,N,k])}return p.size?[...p.values()]:null}let l=(y,L,w,p)=>{let S=a(y,L);return!!S&&S.some(N=>N[3]!==p&&Math.abs(N[0]-w)<1.5&&Math.abs(N[1])<N[2]-.5)},c=(y,L,w,p)=>{let S=a(y,L);return!!S&&S.some(N=>N[3]!==p&&N[0]>w+2.5)},f=fi(),v=.16,d=tn("#b4b6b3"),u=tn("#8f9492"),m=tn("#c9cecd"),b=[tn("#6b6f72"),tn("#8b857c")],x=[tn("#e9ebea"),tn("#c3c8cb")],_=y=>y%25===0&&y;e.forEach((y,L)=>{let w=null,p=null,S=null,N=y.p.length,A=()=>{if(w&&w.n){let O=new he(Wn(w.out()),y.k?f:uu);O.geometry.computeBoundingSphere(),O.matrixAutoUpdate=!1,i.add(O),y.m=y.m||[],y.m.push(O);let D=new he(Wn(p.out()),cu);D.geometry.computeBoundingSphere(),D.matrixAutoUpdate=!1,D.renderOrder=-9,D.sh=!0,i.add(D),(y.s=y.s||[]).push(D)}w=new ui({position:3,normal:3,c:3,e:1}),p=new ui({position:3}),S=null};A();for(let O=0;O<N;O++){let D=I=>{let k=y.p[O],[V,B]=y.n[O],P=-B,U=V,G=k[3],X=k[2],lt=y.k?1.05:1.25,h=!y.k&&l(k[0]-P*G,k[1]-U*G,X,L),tt=!y.k&&l(k[0]+P*G,k[1]+U*G,X,L),ht=y.k?1.3:1.7,dt=y.k||c(k[0],k[1],X,L)?0:1,gt=[[-G,X+(h?-.05:lt),m],[-G,X-.1,m],[-G*.62,X-ht,u],[G*.62,X-ht,u],[G,X-.1,m],[G,X+(tt?-.05:lt),m]],ut=[],Tt=(Qt,St,jt,de,Zt=0)=>ut.push(I.v({position:[k[0]+P*Qt,St,-(k[1]+U*Qt)],normal:jt,c:de,e:Zt}));for(let Qt=0;Qt+1<gt.length;Qt++){let St=gt[Qt],jt=gt[Qt+1],de=jt[0]-St[0],Zt=jt[1]-St[1],Ae=Math.hypot(de,Zt)||1,ve=[P*Zt/Ae,-de/Ae,-U*Zt/Ae],Ve=St[2]===jt[2]?St[2]:u;Tt(St[0],St[1],ve,Ve),Tt(jt[0],jt[1],ve,Ve)}Tt(-G,X,[0,1,0],b[y.k],dt),Tt(G,X,[0,1,0],b[y.k],dt);for(let Qt of y.k?[-2.42,-1.35,1.35,2.42]:[-G+.55,G-.7,-v/2])Tt(Qt,X+.04,[0,1,0],x[y.k],dt*2),Tt(Qt+.15,X+.04,[0,1,0],x[y.k],dt*2);return ut},F=D(w);if(S){for(let P=0;P<F.length-(!y.k&&O%2?2:0);P+=2)w.quad(S[P],S[P+1],F[P+1],F[P]);let I=y.p[O-1],k=y.p[O],V=y.n[O-1],B=y.n[O];p.quad(...[[I[0]+V[1]*I[3],I[1]-V[0]*I[3],I[2]],[I[0]-V[1]*I[3],I[1]+V[0]*I[3],I[2]],[k[0]-B[1]*k[3],k[1]+B[0]*k[3],k[2]],[k[0]+B[1]*k[3],k[1]-B[0]*k[3],k[2]]].map(P=>p.v({position:[P[0]+uc*P[2],0,-(P[1]+fc*P[2])]})))}S=F,_(O)&&(A(),O<N-1&&(S=D(w)))}A()});let M={},C=[];for(let y of t.pi){let L=y[0]/10,w=y[1]/10,p=y[2]*Math.PI/180,S=y[4]/10,N=y[5]/10,A=y[6]/10,O=Math.floor(L/400)+","+Math.floor(w/400),D=M[O]||(M[O]=new ui({position:3,normal:3,c:3,e:1})),F=Math.cos(p),I=Math.sin(p),k=X=>[L-I*X,w+F*X],V=1.2,B=1.35,P=[L,w],U=(X,lt,h,tt,ht)=>{let dt=k(X);Cr(D,dt[0],dt[1],lt,p,h,tt,ht,d)};if(y[3]===1){for(let X of[-1,1])U(X*2.7,0,1.15,1.15,N-1.9);U(0,N-2.3,1.4,7.4,1.05),V=.6,B=3.3}else if(y[3]===2){let X=y[7]/10;P=k(X),U(X,0,2.3,2.6,N-2.6),U(0,N-2.9,2.3,S,1.25),A-N>.6&&U(y[8]*S*.27,N-1.8,1.8,S*.3,A-N)}else{U(0,0,2.3,2.6,N-2.6);for(let X of[N,A]){U(0,X-2.9,2.3,S*1.5,1.25);for(let lt of[-1,1])U(lt*(S*.75+.6),X-2.9,2.1,S*.55,1.25)}for(let X of[-1,1])U(X*(S+.9),N-2.9,1.7,1.2,A-N+1.25)}let G=[[-V,-B],[V,-B],[V,B],[-V,B]].map(X=>[P[0]+F*X[0]-I*X[1],P[1]+I*X[0]+F*X[1]]);for(let X=0;X<4;X++)C.push([...G[X],...G[(X+1)%4],0])}for(let y in M){let L=new he(Wn(M[y].out()),f);L.geometry.computeBoundingSphere(),L.matrixAutoUpdate=!1,i.add(L)}{let y=new ui({position:3,normal:3,c:3,e:1}),L=tn("#dfe3e2");for(let w of t.tg||[]){let p=w[0]/10,S=w[1]/10,N=p-1.1,A=qi(w,2),O=A.length,D=(B,P,U,G=0)=>y.v({position:[B[0],P,-B[1]],normal:U,c:L,e:G}),F=0,I=0,k=0;for(let B=0;B<O;B++){let P=A[(B+1)%O];F+=A[B][0]*P[1]-P[0]*A[B][1],I+=A[B][0]/O,k+=A[B][1]/O}let V=F>0?1:-1;for(let B=0;B<O;B++){let P=A[B],U=A[(B+1)%O],G=Math.hypot(U[0]-P[0],U[1]-P[1])||1,X=[(U[1]-P[1])/G*V,0,(U[0]-P[0])/G*V];y.quad(D(P,N,X),D(U,N,X),D(U,p,X),D(P,p,X)),G>4&&Cr(y,P[0]+(I-P[0])*.1,P[1]+(k-P[1])*.1,S,0,.45,.45,N-S,d)}for(let[B,P,U]of[[p,1,1],[N,-1,0]]){let G=D([I,k],B,[0,P,0],U);for(let X=0;X<O;X++){let lt=D(A[X],B,[0,P,0],U),h=D(A[(X+1)%O],B,[0,P,0],U);y.quad(G,lt,h,h)}}}if(y.n){let w=new he(Wn(y.out()),uu);w.geometry.computeBoundingSphere(),w.matrixAutoUpdate=!1,i.add(w)}}return{D:e,MT:n,find:a,segs:C,over:(y,L)=>!!a(y,L),shadow(y){for(let L of e)for(let w of L.s||[])w.visible=y}}}function bp(i,t,e,n){let s=new ui({position:3});r1(i,s,t,e.over,n);let r=new he(Wn(s.out()),cu);return r.geometry.computeBoundingSphere(),r.matrixAutoUpdate=!1,r.renderOrder=-9,i.add(r),r}function wp(i){let t=new Float32Array(i.length*5),e=new Map,n=new Int32Array(i.length),s=0;return i.forEach((r,o)=>{t.set([r[0],r[1],r[2],r[3],r[4]||0],o*5);for(let a=Math.floor(Math.min(r[0],r[2])/vn);a<=Math.floor(Math.max(r[0],r[2])/vn);a++)for(let l=Math.floor(Math.min(r[1],r[3])/vn);l<=Math.floor(Math.max(r[1],r[3])/vn);l++){let c=a*8192+l,f=e.get(c);f||e.set(c,f=[]),f.push(o)}}),(r,o,a,l,c)=>{s++;for(let f=Math.floor(r/vn);f<=Math.floor(a/vn);f++)for(let v=Math.floor(o/vn);v<=Math.floor(l/vn);v++){let d=e.get(f*8192+v);if(d)for(let u of d)n[u]!==s&&(n[u]=s,c(t,u*5))}}}function Au(i,t){let e=ds(i),n=e[e.length-1],s=60,r=new Map;for(let a=1;a<i.length;a++){let l=i[a-1],c=i[a];for(let f=Math.floor((Math.min(l[0],c[0])-40)/s);f<=Math.floor((Math.max(l[0],c[0])+40)/s);f++)for(let v=Math.floor((Math.min(l[1],c[1])-40)/s);v<=Math.floor((Math.max(l[1],c[1])+40)/s);v++){let d=f*8192+v,u=r.get(d);u||r.set(d,u=[]),u.push(a)}}return{p:i,L:e,T:n,near:(a,l,c)=>{let f=999,v=0,d=c?i.map((u,m)=>m).slice(1):r.get(Math.floor(a/s)*8192+Math.floor(l/s));if(d)for(let u of d){let m=i[u-1],b=i[u][0]-m[0],x=i[u][1]-m[1],_=b*b+x*x,M=Kt(((a-m[0])*b+(l-m[1])*x)/_,0,1),C=Math.hypot(m[0]+b*M-a,m[1]+x*M-l);C<f&&(f=C,v=e[u-1]+Math.sqrt(_)*M)}return[v,f]},z:t||(()=>0),at:a=>Ci(i,e,a)}}var Ri=new On;function Tu(i,t,e){let s=e.nc,r=s*20,o=[],a=(()=>{let v=[ge(new Ee(19.3,2.35,2.8).translate(0,2.35,0),"#d5dadc"),ge(new Ee(19.3,.35,2.4).translate(0,3.7,0),"#aab1b4"),ge(new Ee(18.6,.55,2.2).translate(0,.85,0),"#4a4f53"),ge(new Ee(19.34,.16,2.84).translate(0,1.72,0),e.c)];for(let d=0;d<4;d++)for(let u of[1,-1])v.push(ge(new Ee(1.5,1.75,.04).translate(-7.2+d*4.8,2.2,u*1.41),"#b9c0c3")),v.push(ge(new Ee(1.1,.8,.05).translate(-7.2+d*4.8,2.6,u*1.42),"#34424b",.95));for(let d=0;d<3;d++)for(let u of[1,-1])v.push(ge(new Ee(2.6,.85,.05).translate(-4.8+d*4.8,2.6,u*1.41),"#34424b",.95));for(let d of[1,-1])v.push(ge(new Ee(.05,1,1.9).translate(d*9.66,2.75,0),"#263138",.5));return Kn(v)})(),l=fi();for(let v of[1,-1])for(let d=0;d<e.n;d++){let u=new rs(a,l,s);u.frustumCulled=!1,u.visible=!1,i.add(u),o.push({dir:v,m:u,s:(d+(v>0?.35:.8))*t.T/e.n,v:14,wait:0,nx:null,lv:0})}let c=v=>{let d=null;for(let u of e.st){let m=u+v.dir*r/2,b=(m-v.s)*v.dir;b>1&&(d===null||b<(d-v.s)*v.dir)&&(d=m)}return d===null?v.dir*1e9:d};function f(v,d,u){for(let m of o){m.nx===null&&(m.nx=c(m));let b=17,x=(m.nx-m.s)*m.dir;x<150&&(b=Math.max(1.2,Math.sqrt(2*.95*Math.max(0,x))),x<.8&&m.wait<=0&&(m.wait=13,m.nx=null)),m.wait>0&&(m.wait-=v,b=0,m.v=0,m.wait<=0&&(m.nx=c(m)));for(let L of o)if(L!==m&&L.dir===m.dir){let w=(L.s-m.s)*m.dir-r;w>-r&&w<140&&(b=Math.min(b,Math.max(0,(w-40)*.2)))}let _=u(t);if(_!==null){let L=(_-m.s)*m.dir;L>-2&&L<46&&(b=0,L<9&&(m.v=0))}m.v+=Kt(b-m.v,-3.2*v,.9*v),m.s+=m.v*m.dir*v,(m.dir>0?m.s>t.T+r:m.s<-r)&&(m.s=m.dir>0?0:t.T,m.nx=null);let M=t.at(Kt(m.s-m.dir*r/2,0,t.T)),C=Math.hypot(M[0]-d.x,M[1]-d.y)<1500;if(m.m.visible=C,!C)continue;let y=1.9*m.dir;for(let L=0;L<s;L++){let w=m.s-m.dir*(10+L*20);if(w<8||w>t.T-8)Ri.scale.setScalar(0),Ri.position.set(0,-50,0),Ri.rotation.set(0,0,0);else{let p=t.at(w+7),S=t.at(w-7),N=p[0]-p[3]*y,A=p[1]+p[2]*y,O=S[0]-S[3]*y,D=S[1]+S[2]*y,F=t.z(w+7),I=t.z(w-7);Ri.scale.setScalar(1),Ri.position.set((N+O)/2,(F+I)/2,-(A+D)/2),Ri.rotation.order="YZX",Ri.rotation.y=Math.atan2(A-D,N-O),Ri.rotation.z=Math.atan2(F-I,14)}Ri.updateMatrix(),m.m.setMatrixAt(L,Ri.matrix)}m.m.instanceMatrix.needsUpdate=!0}}return{list:o,run:f,LEN:r,tr:t}}function Ap(i,t,e){let n=[];for(let v=0;v<8;v++)n.push(ge(new In(.075,.075,.4,6).translate(0,.2+v*.4,0),v%2?"#2b2b2b":"#f0c02c"));let s=Kn(n.concat([ge(new Ee(.1,.2,1.3).rotateX(.75).translate(0,3.1,0),"#f0c02c"),ge(new Ee(.1,.2,1.3).rotateX(-.75).translate(.02,3.1,0),"#2b2b2b"),ge(new Ee(.16,.34,1.1).translate(0,2.3,0),"#2b2b2b")])),r=fi(),o=[0,1].map(()=>fi());o.forEach(v=>{v.uniforms=Object.assign({},ae,{uBrake:{value:0}})});let a=new ui({position:3,normal:3,c:3,e:1}),l=t.map(v=>{let d=e.near(v[0]/10,v[1]/10),u=e.at(d[0]),m=[u[0],u[1]],b=v[2]/10,x=v[3]*Math.PI/180,_=Math.cos(x),M=Math.sin(x),C=[],y=new pn;Cr(a,m[0],m[1],0,Math.atan2(u[3],u[2]),b+1.2,7.2,.03,tn("#7a7468"));for(let L of[1,-1]){let w=L*M,p=-L*_,S=m[0]+_*L*6.4+w*(b/2+.45),N=m[1]+M*L*6.4+p*(b/2+.45),A=new he(s,r);A.position.set(S,0,-N),A.rotation.y=Math.atan2(-L*M,-L*_),y.add(A);for(let D of[0,1]){let F=new he(ge(new os(.15,8,6),"#e8231c",2),o[D]);F.position.set(-.12,2.3,D?.36:-.36),A.add(F)}let O=new he(Kn([0,1,2,3,4,5].map(D=>ge(new Ee(.09,.11,(b+.6)/6).translate(0,0,(b+.6)/6*(D+.5)),D%2?"#2b2b2b":"#f0c02c"))),r);O.position.set(0,.95,0),A.add(O),C.push(O),O.seg=[S,N,S-w*(b+.9),N-p*(b+.9),0]}return i.add(y),{q:m,s:d[0],arms:C,d:0,on:!1,g:y}}),c=new he(Wn(a.out()),r);c.matrixAutoUpdate=!1,i.add(c);function f(v,d,u,m){let b=!1;for(let _ of l){_.g.visible=Math.abs(_.q[0]-u.x)+Math.abs(_.q[1]-u.y)<900,_.on=m.list.some(C=>{let y=(_.s-C.s)*C.dir,L=y+m.LEN;return y<(C.wait>2?0:130)&&L>-6&&!(C.wait>2&&y>0)}),_.d=Kt(_.d+(_.on?v/2.6:-v/2),0,1),b=b||_.on;let M=_.d*_.d*(3-2*_.d);_.arms.forEach(C=>{C.rotation.x=-(1-M)*1.45})}let x=Math.floor(d*2.2)%2;o[0].uniforms.uBrake.value=b&&x?1:0,o[1].uniforms.uBrake.value=b&&!x?1:0}return{C:l,run:f}}var xc=["#f26a1b","#f7b500","#8f3400","#7a5200"],o1=i=>{let t=0,e=0,n=[];for(let s=0;s+1<i.length;s+=2)t+=i[s],e+=i[s+1],n.push([t,e]);return n},a1=(i,t)=>i.some(e=>e[0]<t[0]+t[2]&&t[0]<e[0]+e[2]&&e[1]<t[1]+t[3]&&t[1]<e[1]+e[3]);function Tp(i,t,e){let n=t.filter(u=>u.k<2).map(u=>({n:u.n.replace("\u65B0\u5927\u5BAE\u30D0\u30A4\u30D1\u30B9","\u65B0\u5927\u5BAEBP"),no:u.no,k:u.k,p:u.p,id:u.n||u.no})),s=e.filter(u=>u.mm).map(u=>u.p.filter((m,b)=>b%3===0||b===u.p.length-1)),r=i.t.map(u=>({n:u[0],c:u[1],sub:u[2],ps:u[3].map(m=>({p:o1(m[0]),sh:m[1]?[...m[1]].map(x=>x/9):null,ug:m[2]?[...m[2]].map(Number):null}))})),o=i.s.map(u=>({n:u[0],v:u[1]})),a=new Map,l=new Map,c=0,f=(u,m,b)=>{if(!u.o||u.ok!==m){u.ok=m;let x=u.n==="\u526F\u90FD\u5FC3\u7DDA"?-1:1;u.o=u.ps.map(_=>{if(!_.sh)return _.p;let M=Bo(_.p,x*b/m);return _.p.map((C,y)=>[C[0]+(M[y][0]-C[0])*_.sh[y],C[1]+(M[y][1]-C[1])*_.sh[y]])})}return u.o};function v(u,m,b,x){let _=b>=200,M=(_?1:.8)*(x>.17?1.35:x<.08?.8:1),C=A=>(A-m.x)*x,y=A=>(m.y-A)*x,L=b/2+12,w=[5.4*M,4.4*M],p=3*M,S=L/x+40;c=x;let N=(A,O,D,F,I)=>{u.beginPath();let k=!1;for(let V=1;V<A.length;V++){let B=A[V-1],P=A[V];if(I&&!I(V)||Math.min(B[0],P[0])>m.x+S||Math.max(B[0],P[0])<m.x-S||Math.min(B[1],P[1])>m.y+S||Math.max(B[1],P[1])<m.y-S){k=!1;continue}k||(u.moveTo(C(B[0]),y(B[1])),k=!0),u.lineTo(C(P[0]),y(P[1]))}u.lineWidth=O,u.strokeStyle=D,u.setLineDash(F||[]),u.stroke()};u.save(),u.lineCap="round",u.lineJoin="round",u.beginPath(),u.arc(0,0,L,0,6.2832),u.clip();for(let A of n)N(A.p,w[A.k]+2.4,"rgba(255,255,255,.95)");for(let A of[1,0])for(let O of n)O.k===A&&N(O.p,w[A],xc[A]);for(let A of s)N(A,1.7*M,"#0b7a4b");u.lineCap="butt";for(let A of r)f(A,x,(w[0]+p)/2+1.2).forEach((O,D)=>{let F=A.ps[D].ug;N(O,p+2.2,"#fff"),F?(N(O,p,A.c,[6*M,2.6*M],I=>F[I]),N(O,p,A.c,null,I=>!F[I])):N(O,p,A.c)});u.setLineDash([]),u.restore();{let A=i.wp;u.save(),u.beginPath(),u.arc(0,0,L,0,6.2832),u.clip(),N(A,2.2*M,"rgba(20,82,58,.8)",[7*M,4*M]),u.restore(),u.setLineDash([])}}function d(u,m,b,x,_){let M=b>=200,C=b/2,y=I=>(I-m.x)*x,L=I=>(m.y-I)*x,w=M?12:10.5,p=C/x,S=(I,k,V,B)=>{if(Math.hypot(Math.abs(I)+V,Math.abs(k)+B)>C-2)return null;let P=[I-V,k-B,V*2,B*2];return a1(_,P)?null:P},N=(I,k,V,B,P)=>{let U=a.get(I),G=U&&S(y(U[0]),L(U[1]),V,B);if(!G){U=null;let X=1e9;for(let lt of k){if(Math.abs(lt[0]-m.x)>p||Math.abs(lt[1]-m.y)>p)continue;let h=y(lt[0]),tt=L(lt[1]),ht=Math.abs(Math.hypot(h,tt)-P*C);if(ht<X){let dt=S(h,tt,V,B);dt&&(X=ht,U=lt,G=dt)}}U?a.set(I,U):a.delete(I)}return G?(_.push(G),[G[0]+V,G[1]+B]):null},A=(I,k,V,B,P)=>{u.font="700 "+P+'px "Noto Sans JP","Hiragino Sans",sans-serif',u.textAlign="center",u.textBaseline="middle",u.lineJoin="round",u.lineWidth=3.4,u.strokeStyle="#fff",u.strokeText(I,k,V+.5),u.fillStyle=B,u.fillText(I,k,V+.5)},O=(I,k)=>{let V=l.get(I);return V||(V=[].concat(...k.map(B=>ps(B,30))),l.set(I,V)),V},D=I=>[...I].reduce((k,V)=>k+(V.charCodeAt(0)<256?.62:1),0),F=[];for(let I of o){let k=0,V=0;if(!(Math.abs(I.v[0][1]-m.x)>p||Math.abs(I.v[0][2]-m.y)>p)){for(let B of I.v){let P=r[B[0]],U=y(B[1]),G=L(B[2]),X=1e9;if(P.sub&&P.o)for(let lt of P.o)for(let h=1;h<lt.length;h++){let tt=lt[h-1],ht=lt[h][0]-tt[0],dt=lt[h][1]-tt[1],gt=Math.max(0,Math.min(1,((B[1]-tt[0])*ht+(B[2]-tt[1])*dt)/(ht*ht+dt*dt||1))),ut=tt[0]+ht*gt,Tt=tt[1]+dt*gt,Qt=Math.hypot(ut-B[1],Tt-B[2]);Qt<X&&(X=Qt,U=y(ut),G=L(Tt))}k+=U/I.v.length,V+=G/I.v.length}Math.hypot(k,V)<C-5&&(F.push([I,k,V]),_.push([k-4,V-4,8,8]))}}n.forEach(I=>{if(I.n){let k=N("r"+I.id,O("r"+I.id,[I.p]),D(I.n)*w/2+2,w/2+1,.62);k&&A(I.n,k[0],k[1],xc[2+I.k],w)}}),r.forEach(I=>{let k=N("t"+I.n,I.pk===c?I.pt:(I.pk=c,I.pt=[].concat(...(I.o||[]).map(V=>ps(V,30)))),D(I.n)*w/2+2,w/2+1,.6);k&&A(I.n,k[0],k[1],I.c,w)}),n.forEach(I=>{if(!/^\d+$/.test(I.no))return;let k=M?9:7.5,V=N("n"+I.id,O("r"+I.id,[I.p]),k,k*.92,.4);V&&l1(u,V[0],V[1],k,I.no)});for(let[I,k,V]of F){let B=r[I.v[0][0]];u.beginPath(),u.arc(k,V,M?3.7:3,0,6.2832),u.fillStyle="#fff",u.fill(),u.lineWidth=M?2.2:1.8,u.strokeStyle=B.c,u.stroke()}if(M)for(let[I,k,V]of F){let P=I.n.length*11/2+1;for(let[U,G]of[[P+6,0],[-P-6,0],[0,-12],[0,12]]){let X=S(k+U,V+G,P,6);if(X){_.push(X),A(I.n,k+U,V+G,"#1c342c",11);break}}}}return{lines:v,names:d}}function l1(i,t,e,n,s){i.beginPath(),i.moveTo(t-n*.62,e-n*.86),i.quadraticCurveTo(t,e-n*1.02,t+n*.62,e-n*.86),i.quadraticCurveTo(t+n*1.1,e-n*.72,t+n*.9,e-n*.2),i.quadraticCurveTo(t+n*.6,e+n*.62,t+n*.22,e+n*.86),i.quadraticCurveTo(t,e+n,t-n*.22,e+n*.86),i.quadraticCurveTo(t-n*.6,e+n*.62,t-n*.9,e-n*.2),i.quadraticCurveTo(t-n*1.1,e-n*.72,t-n*.62,e-n*.86),i.closePath(),i.lineWidth=2.6,i.lineJoin="round",i.strokeStyle="#fff",i.stroke(),i.fillStyle="#1f4f9e",i.fill(),i.font="700 "+(n*(s.length>2?.86:1.06)).toFixed(1)+"px Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",i.fillText(s,t,e-n*.12)}function Ep(i,t,e,n,s,r,o,a){let c={},f=new xe,v=[],d=.35,u=p=>{f.set(p),f.r+f.g+f.b<1.1&&f.offsetHSL(0,0,.18)},m=(p,S)=>{let N=Math.floor(p[0][0]/600)+","+Math.floor(p[0][1]/600),A=c[N]||(c[N]={P:[],C:[],A:[],S:[]}),O=p[0][2]===void 0&&p.some(D=>a(D[0],D[1]))?0:1;for(let D of[0,1,2,0,2,3]){let F=p[D];A.P.push(F[0],(F[2]===void 0?o(F[0],F[1]):F[2])+d,-F[1]),A.C.push(f.r,f.g,f.b),A.A.push(S),A.S.push(O)}},b=(p,S,N,A,O,D,F)=>{let I=Bo(p,S),k=Bo(p,N);for(let V=1;V<p.length;V++){if(O&&p[V][2]%(O+D)>O)continue;let B=F?[F[V-1],F[V]]:[void 0,void 0];m([[I[V-1][0],I[V-1][1],B[0]],[k[V-1][0],k[V-1][1],B[0]],[k[V][0],k[V][1],B[1]],[I[V][0],I[V][1],B[1]]],A)}},x=(p,S,N,A,O,D)=>v.push({n:p,sub:S,c:N,ink:A,p:ps(O,24).map(F=>[F[0],F[1],D===void 0?o(F[0],F[1]):D])});for(let p of t){if(p.k>1)continue;let S=ps(p.p,9),N=p.h;f.set(xc[p.k]),b(S,-N,N,.34),b(S,N-1.5,N+.5,.96),b(S,-N-.5,-N+1.5,.96),p.n&&x(p.n,p.no?"\u56FD\u9053"+p.no+"\u53F7":"",xc[p.k],p.k?"#2b2000":"#fff",p.p)}let _=(p,S,N)=>{u(S),b(p,-4.4,4.4,.45,0,0,N),b(p,3.2,4.9,1,0,0,N),b(p,-4.9,-3.2,1,0,0,N)};_(ps(e,9),"#004098"),x("\u6771\u6B66\u6771\u4E0A\u7DDA","","#004098","#fff",e);for(let p of r)_(ps(p,9),"#00ac9b"),x("JR\u57FC\u4EAC\u7DDA","","#00907f","#fff",p);{let p=n.p.map((N,A)=>[N[0],N[1],A*8]),S=n.p.map(N=>N[2]+.05);_(p,"#0079c2",S),x("\u90FD\u55B6\u4E09\u7530\u7DDA","\u9AD8\u67B6","#0079c2","#fff",n.p,9)}for(let p of s){let S=ps(p.p,7.67);u(p.c),b(Bo(S,p.off),-2.1,2.1,1,15,8),(p.off<=0||!s.some(N=>N!==p&&N.off<0&&Oo(N.p[N.p.length>>1],p.p)<60))&&x(p.off<0?"\u6709\u697D\u753A\u7DDA\u30FB\u526F\u90FD\u5FC3\u7DDA":p.n,"\u5730\u4E0B",p.c,"#fff",p.p)}let M={value:0},C=(p,S)=>new Ne({uniforms:{uO:M,uK:{value:p},uS:{value:S===As?1:0}},transparent:!0,depthWrite:!1,depthFunc:S,side:Ye,vertexShader:"attribute vec3 c; attribute float a; attribute float s; uniform float uS; varying vec3 vC; varying float vA; varying float vD; void main(){ vC=c; vA=a*mix(1.,s,uS); vec4 p=viewMatrix*vec4(position,1.); vD=length(p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform float uO; uniform float uK; varying vec3 vC; varying float vA; varying float vD; void main(){ gl_FragColor=vec4(vC, vA*uO*uK*(1.-smoothstep(560.,1050.,vD))); }"}),y=C(.24,As),L=C(1,es),w=[];for(let p in c){let S=new Ge,N=c[p];S.setAttribute("position",new Fe(new Float32Array(N.P),3)),S.setAttribute("c",new Fe(new Float32Array(N.C),3)),S.setAttribute("a",new Fe(new Float32Array(N.A),1)),S.setAttribute("s",new Fe(new Float32Array(N.S),1)),S.computeBoundingSphere();for(let[A,O]of[[y,2.4],[L,2.6]]){let D=new he(S,A);D.renderOrder=O,D.matrixAutoUpdate=!1,D.visible=!1,i.add(D),w.push(D)}}return{names:v,set(p){M.value=p},get:()=>M.value,show(p,S){for(let N of w){let A=N.geometry.boundingSphere;N.visible=M.value>.01&&Math.hypot(A.center.x-p,-A.center.z-S)<A.radius+1100}}}}var Eu=null;try{Eu=window.parent!==window?window.parent.__itb3d:null}catch{Eu=null}var fn=window.__d3||Eu||{},Cp=fn.url||(i=>"3d/"+i);be.enabled=!1;var $t=i=>document.querySelector(i),Cu=i=>{let t=$t("#load");t.hidden=!1,t.querySelector("p").textContent=i,t.classList.add("ng")},c1=()=>{fn.close?fn.close(null):history.back()};$t("#lx").addEventListener("click",c1);fetch(Cp("base.json")).then(i=>{if(!i.ok)throw new Error("base "+i.status);return i.json()}).then(h1).catch(i=>{console.error(i),Cu("3D\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u306E\u72B6\u614B\u3092\u78BA\u304B\u3081\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")});function h1(i){let t=fn.touch!==void 0?fn.touch:matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches;document.documentElement.classList.toggle("touch",t);let e;try{e=new oc({canvas:$t("#gl"),antialias:!0,stencil:!0,powerPreference:"high-performance"})}catch(g){throw Cu("\u304A\u4F7F\u3044\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u30013D\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3002"),g}e.outputColorSpace=Es,e.autoClear=!0;let n=Math.min(window.devicePixelRatio||1,2),s=n,r=new ki,o=new Pn(60,1,.5,4200);function a(){let g=fn.inset&&fn.inset();g&&["t","rr","b","l"].forEach((R,W)=>document.documentElement.style.setProperty("--"+R,"max(env(safe-area-inset-"+["top","right","bottom","left"][W]+", 0px), "+(g[W]||0)+"px)"))}function l(){a();let g=innerWidth,R=innerHeight;document.documentElement.classList.toggle("sm",g<900||R<480),e.setPixelRatio(s),e.setSize(g,R,!1),o.aspect=g/R,o.fov=g<R?72:56,o.updateProjectionMatrix()}let c=!1;addEventListener("resize",()=>{c=!0}),l();let f=new he(new os(500,24,12),hp);f.frustumCulled=!1,f.renderOrder=-20,r.add(f);let v=new he(new ai(9e3,9e3).rotateX(-Math.PI/2),op);v.frustumCulled=!1,v.renderOrder=-10,r.add(v);let d=i.main.map((g,R)=>{let W=qi(g,7);return{n:g[0],no:g[1],k:g[2],f:g[3]/10,h:g[4]/10,md:g[6],lanes:g[5],p:W,bb:dc(W),L:ds(W),un:i.un.filter(q=>q[0]===R).map(q=>[q[1],q[2]])}}),u=qi(i.tj,0),m=Au(u),b=d.findIndex(g=>g.n==="\u5C71\u624B\u901A\u308A"),x=Mp(d[b].p,u),_=Sp(r,i),M=(()=>{let g=_.MT,R=g.p.map(q=>[q[0],q[1]]),W=ds(R);return Au(R,q=>{let Y=Kt(Math.floor(q/8),0,g.p.length-2),Q=Kt((q-W[Y])/(W[Y+1]-W[Y]||1),0,1);return g.p[Y][2]+(g.p[Y+1][2]-g.p[Y][2])*Q})})(),C=_.segs.slice(),y=bp(r,x,_,C),L=wp(C),w=Ap(r,i.x,m),p=w.C;{let g=0,R=0;i.wp=[];for(let W=0;W<i.ward.length;W+=2)g+=i.ward[W],R+=i.ward[W+1],i.wp.push([g,R])}let S=(g,R)=>x.in(g,R)?x.z(x.uv(g,R)[0]):0,N=Ep(r,d,u,_.MT,i.ug.map(g=>({n:g[0],c:g[1],off:g[2],p:qi(g,3)})),i.se.map(g=>qi(g,0)),S,_.over),A=!0,O=i.lm,D=new Map;t&&(vu.LITE=1);let F=xp(e,r,t),I=gp(r,g=>Cp("w/"+g+".json"),i,d.map(g=>({p:g.p,f:g.f,h:g.h,n:g.lanes,md:g.md,un:g.un})),[u],{m:b,s:x.s,R:x.R},{tree:up(),pole:fp()},(g,R)=>{if(F.dirt(),!R){for(let q of D.get(g.k)||[])r.remove(q),q.geometry.dispose();D.delete(g.k);return}let W=[];for(let[,q,Y]of g.ed||[]){let Q=[],ft=Y.length,vt=0;for(let j=0;j<ft;j++){let K=Y[(j+1)%ft];vt+=Y[j][0]*K[1]-K[0]*Y[j][1]}let xt=vt>0?1:-1;for(let j=0;j<ft;j++){let K=Y[j],mt=Y[(j+1)%ft],Dt=Math.hypot(mt[0]-K[0],mt[1]-K[1])||1,Yt=-(mt[1]-K[1])/Dt*xt*1.5,le=(mt[0]-K[0])/Dt*xt*1.5,kt=(mt[0]-K[0])/Dt*.3,Jt=(mt[1]-K[1])/Dt*.3,Ot=[[K[0]-kt,K[1]-Jt],[mt[0]+kt,mt[1]+Jt],[mt[0]+kt+Yt,mt[1]+Jt+le],[K[0]-kt+Yt,K[1]-Jt+le]].map(te=>[te[0],q,-te[1]]);Q.push(...Ot[0],...Ot[1],...Ot[2],...Ot[0],...Ot[2],...Ot[3])}let bt=new Ge;bt.setAttribute("position",new Fe(new Float32Array(Q),3));let st=new he(bt,k);st.matrixAutoUpdate=!1,st.renderOrder=2,r.add(st),W.push(st)}W.length&&D.set(g.k,W)}),k=new oi({color:16763176,side:2}),V=i.wp;function B(g,R){let W=!1,q=1e9,Y=0,Q=0;for(let ft=0,vt=V.length-1;ft<V.length;vt=ft++){let xt=V[ft],bt=V[vt];xt[1]>R!=bt[1]>R&&g<(bt[0]-xt[0])*(R-xt[1])/(bt[1]-xt[1])+xt[0]&&(W=!W);let st=bt[0]-xt[0],j=bt[1]-xt[1],K=Kt(((g-xt[0])*st+(R-xt[1])*j)/(st*st+j*j||1),0,1),mt=xt[0]+st*K,Dt=xt[1]+j*K,Yt=Math.hypot(g-mt,R-Dt);Yt<q&&(q=Yt,Y=mt,Q=Dt)}return W||q<=200?null:[Y+(g-Y)/q*199.5,Q+(R-Q)/q*199.5]}let P=[0,0,0,0,0];function U(g,R,W,q){let Y=(Q,ft)=>{P[0]=Q[ft],P[1]=Q[ft+1],P[2]=Q[ft+2],P[3]=Q[ft+3],P[4]=Q[ft+4],q(P)};I.segsAt(g-W,R-W,g+W,R+W,Y),L(g-W,R-W,g+W,R+W,Y)}function G(g,R,W,q){let Y=W-g,Q=q-R,ft=Math.hypot(Y,Q)||1,vt=Math.max(1,Math.ceil(ft/20)),xt=1,bt=(st,j)=>{let K=st[j+4];if(K&&(h.lv||K===2||K===4))return;let mt=st[j+2]-st[j],Dt=st[j+3]-st[j+1],Yt=Y*Dt-Q*mt;if(Math.abs(Yt)<1e-9)return;let le=((st[j]-g)*Dt-(st[j+1]-R)*mt)/Yt,kt=((st[j]-g)*Q-(st[j+1]-R)*Y)/Yt;le>0&&le<xt&&kt>=0&&kt<=1&&(xt=le)};for(let st=0;st<vt;st++){let j=g+Y*st/vt,K=R+Q*st/vt,mt=g+Y*(st+1)/vt,Dt=R+Q*(st+1)/vt,Yt=[Math.min(j,mt)-.1,Math.min(K,Dt)-.1,Math.max(j,mt)+.1,Math.max(K,Dt)+.1];if(I.segsAt(Yt[0],Yt[1],Yt[2],Yt[3],bt),L(Yt[0],Yt[1],Yt[2],Yt[3],bt),xt<(st+1)/vt)break}return xt}function X(g,R,W){let q=I.hAt(g,R),Y=_.find(g,R);if(Y)for(let Q of Y){let ft=Q[0]+(Q[2]-Math.abs(Q[1])<.9&&!Y.some(vt=>vt!==Q&&Math.abs(vt[0]-Q[0])<1.5&&vt[2]-Math.abs(vt[1])>=.9)?_.D[Q[3]].k?1.05:1.25:.02);ft>q&&W>ft-3&&(q=ft)}if(q<7&&x.in(g,R)){let Q=x.z(x.uv(g,R)[0]);W>Q-2&&(q=Math.max(q,Q))}return q}function lt(g,R,W,q=999){let Y=X(g,R,q);for(let Q=0;Q<8;Q++)Y=Math.max(Y,X(g+Math.cos(Q*Xi/8)*W,R+Math.sin(Q*Xi/8)*W,q));return Y}let h={x:0,y:0,a:0,v:0,s:0,h:70,vh:0,w:0,hit:0,auto:0,g:0,rot:1,mode:0,roof:!1,st:0,lv:0,z:0,pz:0,inn:!1,tm:9},tt=.42,ht=new pn,dt=new pn;ht.add(dt),ht.scale.setScalar(tt),r.add(ht);let gt=new pn,ut=[];gt.rotation.order="YZX",gt.visible=!1,r.add(gt);function Tt(g){if(Math.abs(h.x-x.c[0])>40||Math.abs(h.y-x.c[1])>x.R+8){h.lv=h.z=h.pz=0,h.inn=!1;return}let R=x.uv(h.x,h.y),W=Math.abs(R[1])<x.W&&Math.abs(R[0]-x.s)<x.R;if(W?(g||!h.inn)&&(h.lv=g||Math.abs(R[0]-x.s-x.k*R[1])>x.SP?1:0):h.lv=0,h.inn=W,h.lv){let q=Ci(x.p,x.L,R[0]),Y=(x.z(R[0]+1)-x.z(R[0]-1))/2;h.z=x.z(R[0]),h.pz=Math.atan(Y*(Math.cos(h.a)*q[2]+Math.sin(h.a)*q[3]))}else h.z=h.pz=0}let Qt=(g,R)=>h.lv?x.z(x.uv(g,R)[0]):0;(function(){let g="#d9482b",R="#23282c",W="#2f3d47",q=[],Y=(xt,bt,st,j,K)=>{let mt=new Ge,Dt=[],Yt=xt.length,le=(kt,Jt)=>{let Ot=xt[kt%Yt];return[Ot[0],Ot[1],Jt*(Ot[2]===void 0?bt:Ot[2])]};for(let kt=0;kt<Yt;kt++){let Jt=le(kt,1),Ot=le(kt+1,1),te=le(kt+1,-1),sn=le(kt,-1);Dt.push(...Jt,...sn,...te,...Jt,...te,...Ot)}for(let kt of[1,-1])for(let Jt=1;Jt+1<Yt;Jt++){let Ot=[le(0,kt),le(Jt,kt),le(Jt+1,kt)];kt<0&&Ot.reverse(),Dt.push(...Ot[0],...Ot[1],...Ot[2])}return mt.setAttribute("position",new Fe(new Float32Array(Dt),3)),mt.computeVertexNormals(),ge(Object.assign(mt),j,K)};q.push(Y([[1.86,.3,.74],[1.92,.52,.8],[1.84,.8,.8],[.98,.95,.8],[-1.62,.98,.8],[-1.8,.9,.8],[-1.86,.52,.8],[-1.8,.3,.76]],.8,.8,g)),q.push(Y([[1.02,.94,.74],[.36,1.46,.62],[-1.3,1.5,.62],[-1.66,.96,.74]],.7,.6,W)),q.push(Y([[.34,1.45,.64],[.26,1.545,.6],[-1.22,1.58,.6],[-1.36,1.49,.64]],.6,.6,"#f4f1ea"));for(let xt of[1,-1])q.push(ge(new Ee(.07,.52,.05).rotateZ(-.05).translate(-.42,1.2,xt*.7).rotateX(0),"#f4f1ea")),q.push(ge(new Ee(.13,.12,.16).translate(.74,1.02,xt*.86),g));q.push(ge(new Ee(3.3,.12,1.5).translate(0,.27,0),R)),q.push(ge(new Ee(.06,.16,.9).translate(1.9,.47,0),R));for(let xt of[1,-1])q.push(ge(new Ee(.1,.15,.34).translate(1.86,.68,xt*.56),"#fff6dc",1)),q.push(ge(new Ee(.08,.2,.28).translate(-1.83,.76,xt*.6),"#e01b1b",2));q.push(ge(new Ee(.03,.17,.34).translate(-1.87,.52,0),"#f3c72f")),q.push(ge(new Ee(.03,.17,.34).translate(1.935,.34,0),"#f3c72f"));let Q=fi({defines:{CAR:1}}),ft=new he(Kn(q),Q);gt.add(ft);let vt=Kn([ge(new In(.31,.31,.21,16).rotateX(Math.PI/2),"#1d1f21"),ge(new In(.18,.18,.22,10).rotateX(Math.PI/2),"#c9ced1"),ge(new Ee(.05,.3,.225),"#8a9094")]);for(let[xt,bt]of[[1.2,.72],[1.2,-.72],[-1.18,.72],[-1.18,-.72]]){let st=new pn,j=new he(vt,Q);st.position.set(xt,.31,bt),st.add(j),gt.add(st),ut.push([st,j,xt>0])}})();let St=new pn,jt=new pn,de=new oi({color:1778214,transparent:!0,opacity:.16,depthWrite:!1,side:2});(function(){let g="#d9482b",R="#f4f1ea",W="#2a3034",q="#31434f",Y=[],Q=(st,j,K,mt,Dt,Yt,le,kt)=>Y.push(ge(new os(1,18,12).scale(mt,Dt,Yt).translate(st,j,K),le,kt)),ft=(st,j,K,mt,Dt,Yt,le,kt)=>Y.push(ge(new Ee(mt,Dt,Yt).translate(st,j,K),le,kt));Q(.3,1.55,0,2.35,1.02,1,g),Q(.1,1.2,0,2.2,.72,.98,R),Q(1.35,1.72,0,1.32,.8,.9,q),Q(-.6,2.35,0,1.25,.42,.56,g),Y.push(ge(new In(.17,.4,4.6,12).rotateZ(Math.PI/2).translate(-4.1,1.9,0),g)),Y.push(ge(new In(.182,.215,.6,12).rotateZ(Math.PI/2).translate(-5.4,1.9,0),R));{let st=new Rs;st.moveTo(-6,1.75),st.lineTo(-6.75,3.15),st.lineTo(-7.2,3.15),st.lineTo(-6.75,1.75),st.lineTo(-6.95,1.05),st.lineTo(-6.6,1.05),st.closePath();for(let j of[-.05,.05]){let K=new gr(st).translate(0,0,j);Y.push(ge(K,g))}}ft(-5.3,1.95,0,.55,.06,1.9,R),ft(-.35,2.75,0,.16,.5,.16,W);for(let st of[.95,-.95])ft(.2,.06,st,3.9,.09,.09,W),ft(2.25,.16,st,.42,.09,.09,W),ft(1.1,.42,st*.85,.09,.75,.09,W),ft(-.8,.42,st*.85,.09,.75,.09,W),ft(-.05,1.62,st*1.02,.95,.62,.05,q);Q(-7.05,3.1,0,.1,.1,.1,"#e01b1b",1),Q(.6,.55,0,.12,.12,.12,"#fff6dc",1);let vt=fi({defines:{CAR:1}});dt.add(new he(Kn(Y),vt));let xt=[];for(let st=0;st<3;st++)xt.push(ge(new Ee(4.9,.045,.27).translate(2.55,0,0).rotateY(st*Xi/3),"#33393d"));xt.push(ge(new In(.2,.24,.2,10),W)),St.add(new he(Kn(xt),vt));let bt=new he(new fr(5,40).rotateX(-Math.PI/2),de);bt.renderOrder=6,St.add(bt),St.position.set(-.35,3.02,0),dt.add(St),jt.add(new he(Kn([ge(new Ee(1.5,.12,.03),"#33393d"),ge(new Ee(.12,1.5,.03),"#33393d")]),vt)),jt.position.set(-6.85,2.45,.17),dt.add(jt),dt.position.y=-.02})();for(let g of[ht,gt])g.traverse(R=>{R.isMesh&&!R.material.transparent&&(R.material.transparent=!0,R.renderOrder=3)});let Zt=new he(new fr(1,28).rotateX(-Math.PI/2),new oi({color:660496,transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));Zt.renderOrder=4,r.add(Zt);let Ae=(g,R)=>i.s.filter(W=>W[1].some(q=>q[0]===R)).map(W=>{let q=W[1].find(Q=>Q[0]===R),Y=g.near(q[1],q[2],!0);return W[0]==="\u5927\u5C71"?p[0].s-112:Y[1]<60?Y[0]:null}).filter(W=>W!==null),ve=Tu(r,m,{nc:10,c:"#3f7f8c",st:Ae(m,0),n:5}),Ve=Tu(r,M,{nc:8,c:"#0079c2",st:Ae(M,1),n:2}),Ce=(g,R)=>m.near(g,R),rn=()=>{let g=Ce(h.x,h.y);return g[1]<4.4&&h.h<5&&!h.lv?g[0]:null},Ze=()=>{let g=M.near(h.x,h.y);return g[1]<4.4&&Math.abs(h.h-M.z(g[0]))<3?g[0]:null};function _n(g){ve.run(g,h,rn),Ve.run(g,h,Ze)}function Tn(g,R){w.run(g,R,h,ve)}let Re={f:0,s:0,u:0},J={},yn=400,Oe=.35;function He(g){let R=_.D[g[3]].n[g[4]],W=Math.atan2(R[1],R[0]),q=Kt(g[1],-(g[2]-2.6),g[2]-2.6)-g[1],Y=Math.cos(W-h.a)<0?Math.PI:0;return{x:h.x-R[1]*q,y:h.y+R[0]*q,a:W+Y,ok:!0}}function Rt(g,R,W){let q=_.find(g,R),Y=null;if(q)for(let Q of q)Math.abs(Q[0]-W)<1.6&&(!Y||Q[2]-Math.abs(Q[1])>Y[2]-Math.abs(Y[1]))&&(Y=Q);return Y}let oe=null,ne=g=>{let R=Kt(g,0,1);return R*R*(3-2*R)};function pe(g){if(!oe){let q=I.hAt(h.x,h.y),Y=_.find(h.x,h.y),Q=Y?Y.filter(K=>K[0]>q&&K[0]<h.h+1).sort((K,mt)=>mt[0]-K[0])[0]:null,ft=Q&&Rt(h.x,h.y,Q[0]),vt=ft?He(ft):ie(h.x,h.y,h.a,q>.5?150:25),xt=vt.ok?vt:h,bt=Math.hypot(xt.x-h.x,xt.y-h.y),st=0;for(let K=0;K<=12;K++)st=Math.max(st,I.hAt(h.x+(xt.x-h.x)*K/12,h.y+(xt.y-h.y)*K/12));let j=x.in(xt.x,xt.y)?x.z(x.uv(xt.x,xt.y)[0]):0;oe={x0:h.x,y0:h.y,a0:h.a,h0:h.h,x:xt.x,y:xt.y,a:Math.atan2(Math.sin(xt.a-h.a),Math.cos(xt.a-h.a)),h:ft?X(xt.x,xt.y,ft[0]+1):vt.ok?j:X(h.x,h.y,h.h),m:!ft&&bt>2&&st>.5?Math.min(h.h,st+2):null,k:0,T:Kt(.5+(h.h-h.g)*.0022+bt*.004,.55,1.2)}}oe.k+=g/oe.T;let R=oe.k,W=ne(R/(oe.m===null?.8:.6));h.x=oe.x0+(oe.x-oe.x0)*W,h.y=oe.y0+(oe.y-oe.y0)*W,h.a=oe.a0+oe.a*W,h.v*=Math.exp(-g*8),h.s*=Math.exp(-g*8),h.vh=0,h.w=0,h.h=oe.m===null?oe.h0+(oe.h-oe.h0)*ne(R):R<.5?oe.h0+(oe.m-oe.h0)*ne(R/.5):oe.m+(oe.h-oe.m)*ne((R-.5)/.5),R>=1&&(h.h=oe.h,oe=null,_t())}function z(g){h.tm+=g,h.mode?Wt(g):T(g)}function T(g){let R=Ot=>J[Ot]?1:0,W=Kt(Re.f+R("up")-R("dn"),-1,1),q=Kt(Re.s+R("rt")-R("lf"),-1,1),Y=R("sr")-R("sl"),Q=Kt(Re.u+R("hi")-R("lo"),-1,1);h.g=lt(h.x,h.y,Oe,h.h);let ft=h.h-h.g;if((Q<0&&h.auto!==1||Q>0&&h.auto!==2)&&(h.auto=0),h.auto===1){pe(g);return}oe=null,h.auto===2&&(Q=Kt((h.up-h.h)/9,.2,1),h.h>h.up-.6&&(h.auto=0));let vt=Kt(ft/3,.15,1),xt=(30+Math.min(h.h,300)*.22)*vt,bt=(Ot,te,sn,Qn)=>Ot+Kt(te-Ot,-Qn*g,sn*g),st=W>0?W*xt:W*13*vt,j=Y*13*vt,K=h.v>0&&W<=0&&W<0?30:13;h.v=bt(h.v,st,h.v<0?18:14,K),h.s=bt(h.s,j,12,12),h.w+=(-q*1.25/(1+Math.abs(h.v)*.012)-h.w)*Math.min(1,g*4.5),h.a+=h.w*g;{let Ot=Q>0?Q*(16+Math.min(h.h,200)*.05):Q*(14+ft*1.7);h.vh=bt(h.vh,Ot,h.vh<0?160:34,120),h.h=h.vh<0?Math.max(h.g,h.h+h.vh*g):h.h+h.vh*g}if(h.h>yn&&(h.h=yn,h.vh=0),h.vh<=0&&h.h-h.g<.12&&h.auto!==2&&Q<0){_t();return}h.h<=h.g&&(h.h=Math.min(h.g,h.h+Math.max(0,-h.vh)*g+15*g),h.vh=Math.max(0,h.vh));let mt=Math.cos(h.a),Dt=Math.sin(h.a),Yt=(mt*h.v+Dt*h.s)*g,le=(Dt*h.v-mt*h.s)*g,kt=(Ot,te)=>lt(Ot,te,Oe,h.h)<=h.h+.25;if(kt(h.x+Yt,h.y+le))h.x+=Yt,h.y+=le;else{let Ot=Math.hypot(h.v,h.s);Ot>5&&(h.hit=Math.min(1,Ot/22)),kt(h.x+Yt,h.y)?h.x+=Yt:kt(h.x,h.y+le)&&(h.y+=le);let te=Math.exp(-g*7);h.v*=te,h.s*=te,h.wall=performance.now()}let Jt=B(h.x,h.y);Jt&&(h.x=Jt[0],h.y=Jt[1],h.v*=1-3*g,h.s*=1-3*g,h.edge=!0)}let nt=.45,yt=[1.12,0,-1.12];function pt(g,R,W){if(g[4]===2&&!h.lv||g[4]===3&&h.lv)return;let q=h.x+Math.cos(h.a)*yt[R],Y=h.y+Math.sin(h.a)*yt[R],Q=g[2]-g[0],ft=g[3]-g[1],vt=Kt(((q-g[0])*Q+(Y-g[1])*ft)/(Q*Q+ft*ft||1),0,1),xt=q-(g[0]+Q*vt),bt=Y-(g[1]+ft*vt),st=Math.hypot(xt,bt);st<nt&&st>1e-4&&W(xt/st,bt/st,nt-st,R)}let Et=g=>g[4]===2&&!h.lv||g[4]===3&&h.lv;function Ct(g,R){let W=!1,q=Math.hypot(R[0]-g[0],R[1]-g[1])/2+.1;return U((g[0]+R[0])/2,(g[1]+R[1])/2,q,Y=>{if(W||Et(Y))return;let Q=(xt,bt,st,j)=>(bt[0]-xt[0])*(j-xt[1])-(bt[1]-xt[1])*(st-xt[0]),ft=[Y[0],Y[1]],vt=[Y[2],Y[3]];Q(g,R,Y[0],Y[1])*Q(g,R,Y[2],Y[3])<0&&Q(ft,vt,g[0],g[1])*Q(ft,vt,R[0],R[1])<0&&(W=!0)}),W}let at=(g,R,W)=>[1.12,0,-1.12].map(q=>[g+Math.cos(W)*q,R+Math.sin(W)*q]),ct=(g,R)=>I.inB(g,R);function Pt(){let g=(Y,Q)=>{let ft=Q[2]-Q[0],vt=Q[3]-Q[1],xt=Kt(((Y[0]-Q[0])*ft+(Y[1]-Q[1])*vt)/(ft*ft+vt*vt||1),0,1);return Math.hypot(Y[0]-Q[0]-ft*xt,Y[1]-Q[1]-vt*xt)},R=(Y,Q,ft)=>{let vt=at(Y,Q,ft);if(Ct(vt[0],vt[2]))return!1;let xt=9;return U(Y,Q,3.2,bt=>{Et(bt)||(xt=Math.min(xt,g(vt[0],bt),g(vt[1],bt),g(vt[2],bt),g([bt[0],bt[1]],[...vt[0],...vt[2]]),g([bt[2],bt[3]],[...vt[0],...vt[2]])))}),xt>.8},W=ct(h.x,h.y);if(!W&&R(h.x,h.y,h.a))return;for(let Y=0;Y<13;Y+=.7)for(let Q=0;Q<(Y?18:1);Q++){let ft=h.x+Math.cos(Q*Xi/18)*Y,vt=h.y+Math.sin(Q*Xi/18)*Y;if(!(W?ct(ft,vt):Y&&Ct([h.x,h.y],[ft,vt]))){for(let xt of[0,1,-1,2,-2,3,-3,4])if(R(ft,vt,h.a+xt*Math.PI/8)){h.x=ft,h.y=vt,h.a+=xt*Math.PI/8;return}}}let q=ie(h.x,h.y,h.a);h.x=q.x,h.y=q.y,h.a=q.a}function Wt(g){if((J.hi||Re.u>0)&&h.tm>.5){At();return}let R=Math.max(Re.f,J.up?1:0,0),W=Math.max(-Re.f,J.dn?1:0,0),q=Kt(Re.s+(J.rt?1:0)-(J.lf?1:0),-1,1);h.st+=(q-h.st)*Math.min(1,g*(Math.abs(q)<.05?9:6));let Y=0,Q=h.v;R&&(Y+=Q<-.2?9*R:5.2*R*(1-Math.pow(Math.max(0,Q)/17,2))),W&&(Y-=Q>.25?10.5*W:3*W*(Q>-4.4?1:0));let ft=(R||W&&Q<.25?.25:1.15)+.006*Q*Q,vt=Q+Y*g;h.v=Math.abs(vt)<ft*g&&!R&&!W?0:vt-Math.sign(vt)*ft*g;let xt=.6/(1+Math.pow(Math.abs(h.v)/8.2,2)*.95),bt=h.st*xt,st=h.x,j=h.y,K=h.a;if(h.a-=h.v*Math.tan(bt)/2.45*g,h.x+=Math.cos(h.a)*h.v*g,h.y+=Math.sin(h.a)*h.v*g,h.roof){let kt=Math.cos(h.a),Jt=Math.sin(h.a),Ot=(te,sn)=>Math.max(X(te+kt*1.5,sn+Jt*1.5,h.h),X(te-kt*1.5,sn-Jt*1.5,h.h),X(te,sn,h.h))>h.h+.6;if(Ot(h.x,h.y)&&!Ot(st,j)&&(Ot(h.x,j)?Ot(st,h.y)?(h.x=st,h.y=j):h.x=st:h.y=j,Math.abs(h.v)>4&&(h.hit=.4),h.v*=Math.exp(-g*9)),h.g=X(h.x,h.y,h.h),h.h>h.g+.02&&(h.vh-=16*g,h.h+=h.vh*g),h.h<=h.g+.02&&(h.vh<-5&&(h.hit=Math.min(1,-h.vh/20)),h.h=h.g,h.vh=0,h.g<7&&(h.g<.1||x.in(h.x,h.y))&&(h.roof=!1,Tt(!0),h.h=h.z,Pt(),Tt(!0),h.h=h.z)),B(h.x,h.y)){let te=B(st,j);h.x=te?te[0]:st,h.y=te?te[1]:j,h.v=0,h.edge=!0}h.pz=0;return}h.v-=9.8*Math.sin(h.pz)*g*.35,Tt(),h.h=h.g=h.z;let mt=0,Dt=Math.cos(h.a),Yt=Math.sin(h.a),le=(kt,Jt,Ot,te)=>{h.x+=kt*Ot,h.y+=Jt*Ot;let sn=Dt*Jt-Yt*kt;te!==1&&(h.a+=Kt(sn*Ot*(te===0?1:-1)*.55,-.05,.05));let Qn=-(kt*Dt+Jt*Yt)*Math.sign(h.v||1);Qn>.15?(mt=Math.max(mt,Qn*Math.abs(h.v)),h.v*=1-Kt(Qn*Qn*1.15,0,.96)):h.v*=1-.5*g};for(let kt=0;kt<2;kt++)for(let Jt=0;Jt<3;Jt++)U(h.x,h.y,3.2,Ot=>pt(Ot,Jt,le));if(Ce(h.x,h.y)[1]>5)for(let kt of p)kt.d>.6&&Math.abs(kt.q[0]-h.x)+Math.abs(kt.q[1]-h.y)<30&&kt.arms.forEach(Jt=>{for(let Ot=0;Ot<3;Ot++)pt(Jt.seg,Ot,le)});for(let kt of ve.list){if(!kt.m.visible||h.lv)continue;let Jt=Ce(h.x,h.y);if(Jt[1]>5)continue;let Ot=(kt.s-Jt[0])*kt.dir;if(Ot>-1.5&&Ot<ve.LEN+1.5){let te=m.at(Jt[0]),sn=1.9*kt.dir,Qn=te[0]-te[3]*sn,qs=te[1]+te[2]*sn,jo=(h.x-Qn)*-te[3]+(h.y-qs)*te[2];if(Math.abs(jo)<3){let ef=jo>=0?1:-1;h.x+=-te[3]*ef*(3-Math.abs(jo)),h.y+=te[2]*ef*(3-Math.abs(jo)),h.v*=.9}}}{let kt=at(st,j,K),Jt=at(h.x,h.y,h.a);(Ct(Jt[0],Jt[2])||kt.some((Ot,te)=>Ct(Ot,Jt[te])))&&(mt=Math.max(mt,Math.abs(h.v)),h.x=st,h.y=j,h.a=K,h.v*=-.15)}{let kt=B(h.x,h.y);kt&&(h.x=kt[0],h.y=kt[1],h.v*=.9,h.edge=!0)}mt>1.2&&(h.hit=Math.min(1,mt/9))}let H=null;function ot(){h.tm=0,h.w=0,H=wt?null:[o.position.clone(),We.clone()]}function _t(){ot(),h.mode=1,h.auto=0,oe=null,h.vh=0,h.s=0,h.st=0,h.v=Kt(h.v,-3,9),h.h=h.g=X(h.x,h.y,h.h+.5);{let g=Rt(h.x,h.y,h.h);if(g&&Math.abs(g[1])>g[2]-2.4){let R=_.D[g[3]],W=R.n[g[4]],q=(Math.abs(g[1])-(g[2]-2.4))*Math.sign(g[1]);h.x+=W[1]*q,h.y-=W[0]*q,h.h=h.g=X(h.x,h.y,h.h+2)}}h.roof=h.g>.1&&!(h.g<7&&x.in(h.x,h.y)),h.lv=h.z=h.pz=0,h.roof||(Tt(!0),h.h=h.z,Pt(),Tt(!0),h.h=h.z),Vs(t?"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002\u300C\u96E2\u9678\u300D\u3067\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059":"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002W\u30AD\u30FC\u3067\u96E2\u9678\u3057\u3066\u3001\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059",2600),Nt()}function At(){ot(),h.mode=0,h.roof=!1,h.v=Kt(h.v,-6,12),h.g=X(h.x,h.y,h.h),h.h+=.12,h.vh=9,h.auto=2,h.up=Math.min(yn,Math.max(h.h+14,lt(h.x,h.y,5)+6)),h.lv=0,Nt()}function Nt(){$t("#gt").textContent=h.mode?"\u96E2\u9678":"\u4E0A\u6607",$t("#brk").style.visibility=h.mode?"hidden":"",$t("#bk b").textContent=h.mode?"\u96E2\u9678":"\u7740\u9678",document.documentElement.classList.toggle("drv",!!h.mode)}function Ut(g,R){if(ct(g,R))return!1;let W=!0;return U(g,R,1.5,q=>{let Y=q[2]-q[0],Q=q[3]-q[1],ft=Kt(((g-q[0])*Y+(R-q[1])*Q)/(Y*Y+Q*Q||1),0,1);Math.hypot(q[0]+Y*ft-g,q[1]+Q*ft-R)<1.15&&(W=!1)}),W}function ie(g,R,W,q=260){let Y=[],Q=(st,j,K)=>{let mt=ds(st);for(let Dt=1;Dt<mt[mt.length-1]-1;Dt+=2){let Yt=Ci(st,mt,Dt),le=Math.hypot(Yt[0]-g,Yt[1]-R)-(K?K.h:0);le<q&&Y.push({d:le,a:Yt,m:K,w:j})}};for(let st of d)Er(st.bb,g,R,q+20)&&Oo([g,R],st.p)<q+st.h&&Q(st.p,0,st);for(let st of I.CK.values())if(st.rd&&Math.abs((st.i+.5)*ue-g)<ue&&Math.abs((st.j+.5)*ue-R)<ue)for(let j of st.rd)j.w>=3.4&&Er(j.b||(j.b=dc(j.p)),g,R,q)&&Q(j.p,j.w,null);Y.sort((st,j)=>st.d-j.d);let ft=Y.slice(0,300).find(st=>(st.m||!x.in(st.a[0],st.a[1]))&&!B(st.a[0],st.a[1])&&Ut(st.a[0],st.a[1]))||(q<200?null:Y[0]);if(!ft)return{x:g,y:R,a:W||0,ok:!1};let vt=Math.atan2(ft.a[3],ft.a[2]);W!==void 0&&Math.cos(vt-W)<0&&(vt+=Math.PI);let xt=ft.a[0],bt=ft.a[1];if(ft.m){let st=ft.m===d[b]?8.1:Math.max(2,ft.m.h-5.2);xt-=Math.sin(vt)*st,bt+=Math.cos(vt)*st}return{x:xt,y:bt,a:vt,ok:!0}}function Mt(g){h.x=g.x,h.y=g.y,h.a=g.a,h.v=h.s=h.vh=h.w=h.st=0,h.auto=0,h.mode=0,h.roof=!1,h.lv=0,oe=null,Nt(),h.g=lt(g.x,g.y,Oe),h.h=Math.max(g.h===void 0?70:g.h,lt(g.x,g.y,6)+(g.h===void 0?14:0)),Bt=g.a,wt=!0}let Xt=0,Bt=0,wt=!0,fe=new $,Je=new $,We=new $,Os=0,Ln=7;function Bs(){if(!H)return;let g=Kt(1-h.tm/.42,0,1),R=g*g*(3-2*g);if(!R){H=null;return}o.position.lerp(H[0],R),We.lerp(H[1],R),o.lookAt(We)}function zo(g){let R=h.a-Bt;R=Math.atan2(Math.sin(R),Math.cos(R)),Bt+=R*(wt?1:1-Math.exp(-g*(3+Math.abs(h.v)*.12)));let W=Math.cos(h.a),q=Math.sin(h.a),Y=o.aspect<1,Q=(le,kt)=>h.roof?h.h:Qt(le,kt);if(o.up.set(0,1,0),gt.visible=Xt!==1,Xt===1){o.position.set(h.x+W*.25,h.h+1.28,-(h.y+q*.25)),We.set(h.x+W*12,Q(h.x+W*12,h.y+q*12)+1.05,-(h.y+q*12)),o.lookAt(We),wt=!1;return}if(Xt===2){let le=Yi(),kt=le/Math.tan(ks());fe.set(h.x-Math.cos(Bt)*kt,h.h+le,-(h.y-Math.sin(Bt)*kt)),wt||h.tm<.9?o.position.copy(fe):o.position.lerp(fe,1-Math.exp(-g*6)),We.set(h.x,h.h,-h.y),o.lookAt(We),Bs(),wt=!1;return}let ft=Math.cos(Bt),vt=Math.sin(Bt),xt=Kt(Nn,.7,2.4),bt=((Y?12:10.8)+Math.abs(h.v)*.1)*xt,st=h.roof?1:G(h.x,h.y,h.x-ft*(bt+.6),h.y-vt*(bt+.6)),j=Math.max(1.4,st*(bt+.6)-.6);(wt||!(Ln>.5&&Ln<40))&&(Ln=Math.min(bt,j)),Ln+=(Math.min(bt,j)-Ln)*(j<Ln?1-Math.exp(-g*14):(1-Math.exp(-g*4.2))*.6);let K=3.7*xt+(bt-Ln)*.5,mt=h.x-ft*Ln,Dt=h.y-vt*Ln,Yt=(h.h+Q(mt,Dt))/2;o.position.set(mt,Yt+K,-Dt),We.set(h.x+ft*5.5,Q(h.x+ft*5.5,h.y+vt*5.5)+1.15,-(h.y+vt*5.5)),o.lookAt(We),Bs(),h.hit>.01&&(o.position.y+=Math.sin(performance.now()*.06)*.1*h.hit,h.hit*=Math.exp(-g*7)),wt=!1}function ko(g){if(ht.visible=!h.mode,gt.visible=!!h.mode,h.mode){zo(g);return}let R=h.a-Bt;R=Math.atan2(Math.sin(R),Math.cos(R)),Bt+=R*(wt?1:1-Math.exp(-g*3.4));let W=Math.cos(h.a),q=Math.sin(h.a),Y=Math.cos(Bt),Q=Math.sin(Bt),ft=o.aspect<1,vt=wt?1:1-Math.exp(-g*9);if(o.up.set(0,1,0),dt.visible=Xt!==1,Xt===1){let Dt=Math.sin(dt.rotation.z)*26;o.position.set(h.x+W*.8,h.h+.9,-(h.y+q*.8)),o.lookAt(h.x+W*42,h.h+1.7-Math.min(h.h*.26,15)+Dt*.35,-(h.y+q*42)),o.rotateZ(-dt.rotation.x*.55),wt=!1;return}if(Xt===2){let Dt=Yi(),Yt=Dt/Math.tan(ks());fe.set(h.x-Y*Yt,h.h+Dt,-(h.y-Q*Yt)),o.position.lerp(fe,wt||h.tm<.9?1:1-Math.exp(-g*6)),We.set(h.x,h.h,-h.y),o.lookAt(We),Bs(),wt=!1;return}let xt=Kt(Nn,.55,3),bt=(ft?25:20)*xt,st=h.x-Y*bt,j=h.y-Q*bt,K=6.6*xt;K=Math.max(K,Math.min(26,lt(st,j,2)+2.5-h.h)),Os+=(K-Os)*(wt?1:1-Math.exp(-g*5));let mt=h.auto===1;fe.set(st,h.h+Os,-j),o.position.lerp(fe,wt||h.tm<.9?1:1-Math.exp(-g*(mt?45:12))),Je.set(h.x+Y*30,h.h+3-Math.min(h.h*.21,20),-(h.y+Q*30)),We.lerp(Je,h.tm<.9?1:mt?1-Math.exp(-g*45):vt),o.lookAt(We),Bs(),h.hit>.01&&(o.position.y+=Math.sin(performance.now()*.05)*.35*h.hit,h.hit*=Math.exp(-g*6)),wt=!1}let En=0,Nn=1,xs=1,Xn=!1,zs=["\u5199\u771F","\u7D75"],Yi=()=>(o.aspect<1?128:98)*Nn,ks=()=>Kt(.8+Math.log(Nn)*.36,.55,1.36),Cn=xu(e,18,t?10:14,6,ae.uPh,ae.uPm),$n=xu(e,15,6,3,ae.uPf,ae.uPn),Zi=(function(){let g=new pn,R=(q,Y,Q,ft)=>{let vt=new he(q.rotateX(-Math.PI/2),new oi({color:Y,transparent:!0,opacity:Q,depthTest:!1,depthWrite:!1}));vt.renderOrder=ft,vt.frustumCulled=!1,g.add(vt)},W=q=>{let Y=new Rs;return Y.moveTo(1.62+q,0),Y.lineTo(1.08-q*.6,.36+q),Y.lineTo(1.08-q*.6,-.36-q),Y.closePath(),new gr(Y)};return R(new mr(.8,1.06,48),16777215,.95,20),R(new mr(.86,1,48),14239787,1,21),R(W(.07),16777215,.95,20),R(W(0),14239787,1,21),g.visible=!1,r.add(g),g})();function Gs(g){En=g,$t("#ph b").textContent=zs[g],Ji()}function Ji(){$t("#zi").hidden=$t("#zo").hidden=Xt===1;let g=$t("#cr");g.hidden=En!==0&&!Xn&&!Vo,g.classList.toggle("ng",Xn);let R=Xn?"\u822A\u7A7A\u5199\u771F\u3092\u8AAD\u307F\u8FBC\u3081\u3066\u3044\u307E\u305B\u3093":(En?"\u5730\u56F3":Vo?"\u822A\u7A7A\u5199\u771F\u30FB\u5730\u56F3":"\u822A\u7A7A\u5199\u771F")+"\uFF1A\u56FD\u571F\u5730\u7406\u9662\uFF08\u5730\u7406\u9662\u30BF\u30A4\u30EB\uFF09";g.textContent!==R&&(g.textContent=R)}function Pi(g){xs=Kt(xs*g,.42,3.6)}let Rn=g=>'<svg viewBox="0 0 24 24" fill="none" stroke="#14523a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+g+"</svg>",Ii={tree:Rn('<path d="M12 21v-7M12 14c-4 0-6-2.400-6-5.200C6 5.900 8.500 3 12 3s6 2.900 6 5.800C18 11.600 16 14 12 14zM12 11l2.500-2"/>'),muse:Rn('<path d="M4 9l8-5 8 5M5 9h14M6.500 9v8M10.200 9v8M13.800 9v8M17.500 9v8M4.500 20h15M5 17h14"/>'),book:Rn('<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500v13"/>'),hist:Rn('<path d="M4 7c3 1 13 1 16 0M5.500 11h13M7.500 7.500V20M16.500 7.500V20"/>'),sport:Rn('<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17M5 6.500c3.500 3 3.500 8 0 11M19 6.500c-3.500 3-3.500 8 0 11"/>'),onsen:Rn('<path d="M5 14c-2.500 5 16.500 5 14 0M9 4c-1.500 2 1.500 3 0 5.500M12.500 3c-1.500 2.500 1.500 4 0 7M16 4c-1.500 2 1.500 3 0 5.500"/>'),eki:Rn('<rect x="5.5" y="3" width="13" height="13.5" rx="3"/><path d="M5.5 10h13M9 13.4h.01M15 13.4h.01M8.5 20.5l2-4M15.5 20.5l-2-4"/>'),gov:Rn('<path d="M4 20h16M6 20V9h12v11M9 9V5h6v4M9.5 12.5h.01M14.5 12.5h.01M10.5 20v-4h3v4"/>'),hall:Rn('<path d="M4 20h16M5 20V10l7-5 7 5v10M9 20v-6M12 20v-6M15 20v-6"/>'),hosp:Rn('<rect x="5" y="4" width="14" height="16.5" rx="1.5"/><path d="M9.5 8v7M14.5 8v7M9.5 11.5h5"/>'),shop:Rn('<path d="M4 9l1.5-4.5h13L20 9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M5.5 12v8h13v-8M10 20v-5h4v5"/>'),zoo:Rn('<ellipse cx="12" cy="15.5" rx="4.2" ry="3.6"/><path d="M6.2 11.5v.01M9.6 7.6v.01M14.4 7.6v.01M17.8 11.5v.01" stroke-width="4"/>'),jct:Rn('<path d="M9 21L10.5 13C10.5 9 8 8 5.5 5M15 21l-1.5-8c0-4 2.5-5 5-8M12 20v-2M12 14.5v-1.5"/>')};for(let g in O.ic)Ii[g]='<svg viewBox="0 0 48 48">'+O.ic[g]+"</svg>";let E={};for(let g in Ii){let R=new Image;R.src="data:image/svg+xml,"+encodeURIComponent(Ii[g].replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')),E[g]=R}let Z=(g,R)=>[...g].reduce((W,q)=>W+(q.charCodeAt(0)<256?.6:1),0)*R,rt=g=>g<995?Math.max(10,Math.round(g/10)*10)+"m":(g/1e3).toFixed(1)+"km",et=O.in.map(g=>{let R=document.createElement("button");R.type="button",R.className="lm",R.innerHTML="<span>"+Ii[g[5]]+"</span><b>"+g[0]+"</b><i></i>",$t("#lb").appendChild(R);let W={n:g[0],id:g[1],x:g[2],y:g[3],h:g[4]+2,k:g[5],sub:g[6],b:g[7],e:R,w:Z(g[0],15)+84,d:0,on:!1};return R.addEventListener("click",()=>bc(Ke.get(W.id)||{n:W.n,k:{eki:"\u99C5",hosp:"\u75C5\u9662",jct:"\u9AD8\u901F\u9053\u8DEF",shop:"\u8CB7\u3044\u7269"}[W.k]||"\u76EE\u5370",svg:Ii[W.k],t:W.sub})),W}),it=O.out.map(g=>({n:g[0],x:g[1],y:g[2],k:g[3],o:1})),It=et.filter(g=>g.k==="eki"||["\u6771\u4EAC\u5927\u4ECF","\u677F\u6A4B\u533A\u5F79\u6240","\u57CE\u5317\u4E2D\u592E\u516C\u5712","\u90FD\u7ACB\u6D6E\u9593\u516C\u5712"].includes(g.n)).map(g=>({n:g.n,x:g.x,y:g.y,k:g.k,o:0})),Gt=[];for(let g=0;g<8;g++){let R=document.createElement("div");R.className="fm",R.innerHTML="<span></span><b></b><i></i>",$t("#lb").appendChild(R),Gt.push({e:R,l:null})}let Lt=it,Ft=()=>t&&innerWidth<innerHeight,ee=()=>64,se=()=>Ft()?218:innerHeight<480?152:142,_e=()=>innerHeight-(t?210:90),qt=(g,R)=>g.some(W=>W[0]<R[0]+R[2]&&R[0]<W[0]+W[2]&&W[1]<R[1]+R[3]&&R[1]<W[1]+W[3]),ye=N.names.map(g=>{let R=document.createElement("div");return R.className="rt",R.innerHTML="<b>"+g.n+"</b>"+(g.sub?"<i>"+g.sub+"</i>":""),R.style.background=g.c,R.style.color=g.ink,$t("#lb").appendChild(R),{p:g.p,b:dc(g.p),e:R,w:Z(g.n,14)+(g.sub?Z(g.sub,11)+5:0)+18,at:null}});function Xe(g){let R=o.position;for(let W=1;W<26;W++){let q=W/26,Y=R.y+(g[2]+1-R.y)*q;if(I.hAt(R.x+(g[0]-R.x)*q,-R.z+(g[1]+R.z)*q)>Y)return!1}return!0}function Be(g){let R=N.get()>.4,W=innerWidth,q=se()+8,Y=_e()-4;for(let Q of ye){let ft=null;if(R&&(Q.at||Er(Q.b,h.x,h.y,600))){let vt=bt=>{let st=Math.hypot(bt[0]-h.x,bt[1]-h.y);if(st>560)return null;let j=vs({x:bt[0],y:bt[1],h:bt[2]+.5});if(!j||j[0]<Q.w/2+8||j[0]>W-Q.w/2-Ur()||j[1]<q||j[1]>Y)return null;let K=[j[0]-Q.w/2-4,j[1]-14,Q.w+8,28];return qt(g,K)?null:[K,st,j]},xt=Q.at&&vt(Q.at);if(xt&&Xe(Q.at))ft=Q.at;else{xt=null;let bt=[];for(let st of Q.p){let j=vt(st);j&&bt.push([Math.abs(j[1]-170)+Math.abs(j[2][0]-W/2)*.25,st,j])}bt.sort((st,j)=>st[0]-j[0]);for(let st of bt.slice(0,10))if(Xe(st[1])){ft=st[1],xt=st[2];break}}ft&&g.push(xt[0])}!ft!=!Q.at&&Q.e.classList.toggle("on",!!ft),Q.at=ft}}function Ue(g){let R=innerWidth,W=h.mode&&!h.roof&&Xt!==2,q=700+h.h*2.2,Y=et.filter(j=>(j.d=Math.hypot(j.x-h.x,j.y-h.y),j.d<q?!0:(j.on&&(j.on=!1,j.e.classList.remove("on")),!1))).sort((j,K)=>j.d-K.d),Q=0;for(let j of Y){let K=!1,mt=(j.x-h.x)*Math.cos(h.a)+(j.y-h.y)*Math.sin(h.a);if(Q<(W?3:6)&&(!W||mt>12&&j.d>18&&j.d<500)){let Dt=vs({x:j.x,y:j.y,h:j.h});if(Dt&&Dt[0]>30&&Dt[0]<R-30&&Dt[1]>-40&&Dt[1]<_e()-10){let Yt=Kt(Dt[1],se(),_e()),le=Kt(Dt[0],j.w/2+6,R-j.w/2-Ur()),kt=[le-j.w/2,Yt-42,j.w,42];qt(g,kt)||(K=!0,g.push(kt),Q++)}}K!==j.on&&(j.on=K,j.e.classList.toggle("on",K)),K&&(j.e.lastChild.textContent=rt(j.d))}Be(g);let ft=[],[,vt]=Ki(),xt=Ft()||innerHeight<480,bt=j=>Math.hypot(j.x-h.x,j.y-h.y);Lt=it.concat(It.filter(j=>{let K=bt(j);return K>750&&K<4500}).sort((j,K)=>bt(j)-bt(K)).slice(0,14));let st=[];if(!xt)for(let j of Lt){if(st.length>=Gt.length)break;let K=h.a-Math.atan2(j.y-h.y,j.x-h.x);K=Math.atan2(Math.sin(K),Math.cos(K));let mt=Z(j.n,13)+76;if(Math.abs(K)<en*.96){let Dt=[R/2+K/en*vt-mt/2-4,0,mt+8,1];qt(ft,Dt)||(ft.push(Dt),st.push(j))}}for(let j of Gt)j.l&&st.indexOf(j.l)<0&&(j.l=null,j.e.classList.remove("on"));for(let j of st){let K=Gt.find(mt=>mt.l===j);K||(K=Gt.find(mt=>!mt.l),K.l=j,K.e.children[0].innerHTML=Ii[j.k],K.e.children[1].textContent=j.n,K.e.classList.add("on")),K.e.lastChild.textContent=rt(bt(j))}}let en=Math.PI*110/180,Ht=$t("#cp"),dn=Ht.getContext("2d"),Ie=0,di="",on=[0,0];function Ki(){let g=innerWidth,R=qn.clientWidth||112,W=Ft()?0:$t(".top").offsetWidth,q=g+"/"+innerHeight+"/"+R+"/"+W;return q!==di&&(di=q,on=Ft()?[126,Math.min(118,g/2-74)]:[8,Kt(Math.min(g/2-W-30,g/2-R-34),110,420)],Ht.style.top="calc("+on[0]+"px + var(--t))",Ht.style.width=on[1]*2+"px"),on}let pi=["\u5317","\u5317\u6771","\u6771","\u5357\u6771","\u5357","\u5357\u897F","\u897F","\u5317\u897F"];function Li(){let[,g]=Ki(),R=g*2,W=48,q=Math.min(3,Math.max(1,window.devicePixelRatio||1));Ie!==R*q&&(Ie=R*q,Ht.width=Math.round(R*q),Ht.height=Math.round(W*q));let Y=dn,Q=90-h.a*180/Math.PI,ft=g/110,vt=g>300;Y.setTransform(q,0,0,q,0,0),Y.clearRect(0,0,R,W);let xt=Y.createLinearGradient(0,0,R,0);xt.addColorStop(0,"rgba(12,26,21,0)"),xt.addColorStop(.1,"rgba(12,26,21,.7)"),xt.addColorStop(.9,"rgba(12,26,21,.7)"),xt.addColorStop(1,"rgba(12,26,21,0)"),Y.fillStyle=xt,Y.fillRect(0,0,R,36),Y.textAlign="center",Y.textBaseline="middle";for(let bt=Math.ceil((Q-110)/5)*5;bt<=Q+110;bt+=5){let st=g+(bt-Q)*ft,j=(bt%360+360)%360,K=Kt((1-Math.abs(bt-Q)/110)*7,0,1);if(K<=0)continue;Y.globalAlpha=K;let mt=j%90===0,Dt=j%45===0;if(mt||Dt)Y.fillStyle=j===0?"#ff8a6b":"#fff",Y.font="700 "+(mt?vt?21:19:vt?14:12)+'px "Noto Sans JP","Hiragino Sans",sans-serif',Y.fillText(pi[j/45],st,14),Y.fillRect(st-(mt?1.25:.75),26,mt?2.5:1.5,mt?10:8);else{Y.fillStyle="rgba(255,255,255,.88)";let Yt=j%15===0;Y.fillRect(st-.6,Yt?27:30,1.2,Yt?9:6)}}if(Y.globalAlpha=1,Ft()||innerHeight<480)for(let bt of it){let st=h.a-Math.atan2(bt.y-h.y,bt.x-h.x);if(st=Math.atan2(Math.sin(st),Math.cos(st)),Math.abs(st)>en*.9)continue;let j=E[bt.k],K=g+st/en*g;j.complete&&j.naturalWidth&&Math.abs(K-g)>14&&Y.drawImage(j,K-9,31,18,18)}Y.beginPath(),Y.moveTo(g,33),Y.lineTo(g+9,47),Y.lineTo(g-9,47),Y.closePath(),Y.lineWidth=3,Y.lineJoin="round",Y.strokeStyle="#fff",Y.stroke(),Y.fillStyle="#d9482b",Y.fill()}function Pe(){Li();for(let g of ye)if(g.at){let R=vs({x:g.at[0],y:g.at[1],h:g.at[2]+.5});g.e.style.transform=R?"translate("+R[0].toFixed(1)+"px,"+R[1].toFixed(1)+"px) translate(-50%,-50%)":"translate(-999px,0)"}{let g=Ki()[1];for(let R of Gt){let W=R.l;if(W){let q=h.a-Math.atan2(W.y-h.y,W.x-h.x);q=Math.atan2(Math.sin(q),Math.cos(q)),R.e.style.transform="translate("+(innerWidth/2+q/en*g).toFixed(1)+"px,"+ee()+"px) translateX(-50%)"}}}for(let g of et){if(!g.on)continue;let R=vs({x:g.x,y:g.y,h:g.h});g.e.style.transform=R?"translate("+Kt(R[0],g.w/2+6,innerWidth-g.w/2-Ur()).toFixed(1)+"px,"+Kt(R[1],se(),_e()).toFixed(1)+"px) translate(-50%,-100%)":"translate(-999px,0)"}}let Ke=new Map,Mn=[],ze=null,nn=0,ln=fn.id||"",Go=/手続き|図書館|史跡|寺|神社|集会|児童館|商店街|銭湯|動物|ひろば|公園|学校|病院|名所|文化/,Rp=new Set(et.map(g=>g.id).filter(Boolean));function Pp(){if(!fn.items)return;let g=fn.items();if(!(!g||g===ze)){ze=g,Mn=[];for(let R of g){let W=Ke.get(R.i);if(!W){let[q,Y]=gu(R.la,R.lo);W=Object.assign({x:q,y:Y,far:Go.test(R.k)?125:52,w:Math.min(190,R.n.length*12.5+38),h:4},R),Ke.set(R.i,W)}R.i===ln&&(W.far=400),Rp.has(R.i)||Mn.push(W)}}}function Ru(g){let R=I.at4(g.x,g.y,60)[0];if(!R)return;let W=null,q=Y=>{for(let Q=1;Q<Y.length;Q++){let ft=Y[Q-1],vt=Y[Q][0]-ft[0],xt=Y[Q][1]-ft[1],bt=Kt(((g.x-ft[0])*vt+(g.y-ft[1])*xt)/(vt*vt+xt*xt||1),0,1),st=ft[0]+vt*bt,j=ft[1]+xt*bt,K=Math.hypot(st-g.x,j-g.y);(!W||K<W[0])&&(W=[K,st,j])}};for(let Y of R.rd)q(Y.p);for(let Y of d)Er(Y.bb,g.x,g.y,40)&&q(Y.p);return W}function Ip(g){if(g.fx!==void 0)return;let R=Ru(g);if(R===void 0)return;if(!R||R[0]>60){g.fx=g.x,g.fy=g.y;return}let W=Math.max(0,G(R[1],R[2],g.x,g.y)-.7/Math.max(R[0],.7));g.fx=R[1]+(g.x-R[1])*W,g.fy=R[2]+(g.y-R[2])*W}let Pu=_p(r,t,I,(g,R)=>Ru({x:g,y:R})),Iu=0,Lp=$t("#lb"),Nr=[],Lu=t?7:12,Nu=[],Dr=new $;for(let g=0;g<Lu;g++){let R=document.createElement("button");R.type="button",R.className="lb",R.innerHTML='<span class="lb-i"></span><b></b>',R.addEventListener("click",()=>{R._p&&bc(R._p)}),Lp.appendChild(R),Nr.push(R)}function vs(g){return Dr.set(g.x,g.h,-g.y).project(o),Dr.z>1||Dr.z<-1?null:[(Dr.x+1)/2*innerWidth,(1-Dr.y)/2*innerHeight]}let Du=0,Ur=()=>t?innerWidth<innerHeight?72:10:74,Uu=(g,R)=>R?{x:g.fx,y:g.fy,h:4.6}:g,Fu=!1;function Np(){let g=Fu=!!(h.mode&&!h.roof&&Xt!==2),R=[],W=Xt===2?0:Kt(h.h*.9,25,110),q=h.x+Math.cos(h.a)*W,Y=h.y+Math.sin(h.a)*W,Q=Kt(50+h.h*.55,60,130)*(Xt===2?Kt(Nn,1,1.6):1);for(let K of Mn){if(g){let kt=K.i===ln?420:130;if(Math.abs(K.x-h.x)>kt||Math.abs(K.y-h.y)>kt||(Ip(K),K.fx===void 0))continue;let Jt=K.fx-h.x,Ot=K.fy-h.y,te=Math.hypot(Jt,Ot),sn=Jt*Math.cos(h.a)+Ot*Math.sin(h.a);te<K.far&&sn>-4&&R.push([K.i===ln?-1:te+(sn<3?10:0),K]);continue}let mt=K.x-q,Dt=K.y-Y,Yt=K.i===ln?420:210;if(Math.abs(mt)>Yt||Math.abs(Dt)>Yt)continue;let le=Math.hypot(mt,Dt);le<Math.max(Q,K.far*.8)&&R.push([K.i===ln?-1:le,K])}R.sort((K,mt)=>K[0]-mt[0]);let ft=[],vt=[];if(Xt!==1&&!g){let K=vs({x:h.x,y:h.y,h:h.h+.8});if(K){let mt=Xt?40:52,Dt=Xt?34:38;vt.push([K[0]-mt,K[1]-Dt,mt*2,Dt*2])}}{let K=qn.clientWidth||112;vt.push([innerWidth-K-20,0,K+20,K+22])}Ue(vt);let xt=Math.min(Lu,h.mode?9:7),bt=se(),st=_e(),j=0;for(let[,K]of R){if(ft.length>=xt)break;g||(K.h=Math.max(4,I.hAt(K.x,K.y))+1);let mt=vs(Uu(K,g));if(!mt||mt[0]<20||mt[0]>innerWidth-20||!g&&mt[1]>st+12||g&&(j++>40||G(h.x,h.y,K.fx,K.fy)<.985))continue;let Dt=Kt(mt[1],bt,st),Yt=[Kt(mt[0],K.w/2+6,innerWidth-K.w/2-Ur())-K.w/2,Dt-32,K.w,32];qt(vt,Yt)||(vt.push(Yt),ft.push(K))}Nu=ft,Nr.forEach(K=>{K._p&&ft.indexOf(K._p)<0&&(K._p=null,K.classList.remove("on"))});for(let K of ft){if(Nr.some(Dt=>Dt._p===K))continue;let mt=Nr.find(Dt=>!Dt._p);mt&&(mt._p=K,mt.style.setProperty("--c",K.c),mt.firstChild.innerHTML=K.svg,mt.lastChild.textContent=K.n,mt.setAttribute("aria-label",K.n+"\uFF08"+K.k+"\uFF09"),mt.classList.add("on"),mt.classList.toggle("fo",K.i===ln))}}function Dp(){Pe();let g=se(),R=_e();for(let W of Nr){if(!W._p)continue;let q=vs(Uu(W._p,Fu));if(!q){W.style.transform="translate(-999px,0)";continue}let Y=W._p.w/2;W.style.transform="translate("+Kt(q[0],Y+6,innerWidth-Y-Ur()).toFixed(1)+"px,"+Kt(q[1],g,R).toFixed(1)+"px) translate(-50%,-100%)"}}let qn=$t("#mm"),Se=qn.getContext("2d"),Fr=new Map,Ou=Tp(i,d,_.D),vc=0,Vo=0,Ni=14,_c=(qn.clientWidth||112)<140?[13,12,14]:[14,13,15];Ni=_c[0],qn.addEventListener("click",()=>{Ni=_c[(_c.indexOf(Ni)+1)%3]});function Up(g,R){let W=Ni+"/"+g+"/"+R,q=Fr.get(W);if(!q){q={im:new Image,ok:!1,n:0};let Y=()=>{q.im.src="https://cyberjapandata.gsi.go.jp/xyz/pale/"+W+".png"};q.im.onload=()=>{q.ok=!0,Vo++,Ji()},q.im.onerror=()=>{++q.n<3&&setTimeout(Y,1500*q.n)},Y(),Fr.set(W,q),Fr.size>160&&Fr.delete(Fr.keys().next().value)}return q}function Bu(){let g=qn.clientWidth||112,R=Math.min(3,Math.max(1,window.devicePixelRatio||1));vc!==g*R&&(vc=g*R,qn.width=qn.height=Math.round(vc));let W=g>=200?1:g>=160?.85:.7,q=2**(18-Ni),Y=gs(h.x)/q,Q=ms(h.y)/q,ft=256,vt=g/2/W/ft,xt=(gs(1)-gs(0))/q*ft;Se.setTransform(R*W,0,0,R*W,qn.width/2,qn.height/2),Se.imageSmoothingQuality="high",Se.fillStyle="#e4e8df",Se.fillRect(-g/W,-g/W,2*g/W,2*g/W);let bt=[];for(let Jt=Math.floor(Y-vt);Jt<=Math.floor(Y+vt);Jt++)for(let Ot=Math.floor(Q-vt);Ot<=Math.floor(Q+vt);Ot++){let te=Up(Jt,Ot);te.ok&&bt.push([te.im,Jt,Ot])}for(let[Jt,Ot,te]of bt)Se.drawImage(Jt,(Ot-Y)*ft,(te-Q)*ft,ft+.4,ft+.4);Se.setTransform(R,0,0,R,qn.width/2,qn.height/2);let st=W*xt,j=g/2,K=g>=160,mt=K?8.5:7,Dt=j-mt-1.5;Ou.lines(Se,h,g,st);let Yt=[[-13,-13,26,26],[-9,-j+3,18,19]],le=(Jt,Ot,te,sn)=>{let Qn=[Jt-mt-1,Ot-mt-1,mt*2+2,mt*2+2];if(qt(Yt,Qn))return!1;Yt.push(Qn),Se.beginPath(),Se.arc(Jt,Ot,mt,0,Xi),Se.fillStyle=sn?"#ffe9a6":"#fff",Se.fill(),Se.lineWidth=1.6,Se.strokeStyle="#14523a",Se.stroke();let qs=sn?mt*1.75:mt*1.55;return E[te].complete&&E[te].naturalWidth&&Se.drawImage(E[te],Jt-qs/2,Ot-qs/2,qs,qs),!0},kt=0;for(let Jt of it.concat(It.filter(Ot=>Ot.k!=="eki")).sort((Ot,te)=>te.o-Ot.o||Math.hypot(Ot.x-h.x,Ot.y-h.y)-Math.hypot(te.x-h.x,te.y-h.y))){let Ot=(Jt.x-h.x)*st,te=-(Jt.y-h.y)*st,sn=Math.hypot(Ot,te);sn<=Dt?le(Ot,te,Jt.k,!0):kt<(K?7:3)&&le(Ot/sn*Dt,te/sn*Dt,Jt.k,!0)&&kt++}Ou.names(Se,h,g,st,Yt),kt=0;for(let Jt of et){if(Jt.k==="eki"||kt>=(Ni>14?8:Ni>13?4:0)||Math.abs(Jt.x-h.x)>j/st||Math.abs(Jt.y-h.y)>j/st)continue;let Ot=(Jt.x-h.x)*st,te=-(Jt.y-h.y)*st;Math.hypot(Ot,te)<=Dt&&le(Ot,te,Jt.k,!1)&&kt++}Se.font='700 13px "Noto Sans JP","Hiragino Sans",sans-serif',Se.textAlign="center",Se.textBaseline="middle",Se.lineWidth=3.5,Se.strokeStyle="#fff",Se.fillStyle="#c23a1f",Se.lineJoin="round",Se.strokeText("\u5317",0,-g/2+13),Se.fillText("\u5317",0,-g/2+13),Se.rotate(Math.PI/2-h.a),K||Se.scale(.8,.8),Se.fillStyle="#d9482b",Se.strokeStyle="#fff",Se.lineWidth=3,Se.beginPath(),Se.moveTo(0,-11),Se.lineTo(7.5,7.5),Se.lineTo(0,3.6),Se.lineTo(-7.5,7.5),Se.closePath(),Se.stroke(),Se.fill()}let Fp=["\u9996\u90FD\u9AD85\u53F7\u6C60\u888B\u7DDA","\u9996\u90FD\u9AD8\u4E2D\u592E\u74B0\u72B6\u7DDA","\u90FD\u55B6\u4E09\u7530\u7DDA"];function Op(){if(h.mode&&h.h>5){let g=Rt(h.x,h.y,h.h);if(g)return Fp[_.D[g[3]].nm]}for(let g of d)if(g.n&&Er(g.bb,h.x,h.y,30)&&Oo([h.x,h.y],g.p)<g.h)return g.n;return null}let zu=0,ku="";function Bp(g,R){let W=(Y,Q)=>{let ft=Math.floor(Y/ue),vt=Math.floor(Q/ue),xt=I.CK.get(I.key(ft,vt));if(!xt||!xt.AG)return null;let bt=xt.AG[(124-Kt(Math.floor((Q-vt*ue)/4),0,124))*125+Kt(Math.floor((Y-ft*ue)/4),0,124)];return bt<0?null:xt.an[bt]},q=W(g,R);for(let Y=1;q===null&&Y<=15;Y++)for(let Q=0;Q<16&&q===null;Q++)q=W(g+Math.cos(Q*Xi/16)*Y*4,R+Math.sin(Q*Xi/16)*Y*4);return q}function zp(){let g=Bp(h.x,h.y),R=g?g.split("|"):null,W=Op(),q=(R?(R[2]?R[2]:"")+R[0]+"<b>"+R[1]+"\u756A</b>":"")+(W?"<i>"+W+"</i>":"");q!==ku&&(ku=q,$t("#ad").innerHTML=q,$t("#ad").style.visibility=q?"":"hidden")}let Ho={ArrowUp:"up",ArrowDown:"dn",ArrowLeft:"lf",ArrowRight:"rt",KeyW:"hi",KeyS:"lo",KeyA:"sl",KeyD:"sr",Space:"hi",ShiftLeft:"lo",ShiftRight:"lo"};addEventListener("keydown",g=>{if(!(g.metaKey||g.ctrlKey||g.altKey))if(Ho[g.code])Sn||(J[Ho[g.code]]=1,g.preventDefault());else{if(g.repeat)return;g.code==="KeyC"?Wo((Xt+1)%3):g.code==="KeyR"?qo():!Sn&&g.code==="KeyP"?(Hu(),Gs(Xn?0:1-En),Xn=!1):Xt!==1&&!Sn&&(g.key==="+"||g.key===";"||g.key==="=")?Pi(1/1.25):Xt!==1&&!Sn&&g.key==="-"?Pi(1.25):g.code==="KeyN"?Mc(!yc):!Sn&&g.code==="KeyL"?Gu(!A):g.code==="Escape"&&(Sn?_s():Xu())}}),addEventListener("keyup",g=>{Ho[g.code]&&(J[Ho[g.code]]=0)}),addEventListener("blur",()=>{for(let g in J)J[g]=0;Re.f=Re.s=Re.u=0}),(function(){let g=$t("#wh"),R=$t("#kn"),W=null,q=0,Y=0,Q=46,ft=j=>Math.sign(j)*Math.max(0,Math.abs(j)-.12)/.88,vt=j=>{if(j.pointerId!==W)return;let K=(j.clientX-q)/Q,mt=(j.clientY-Y)/Q,Dt=Math.hypot(K,mt);Dt>1&&(K/=Dt,mt/=Dt),Re.s=ft(K),Re.f=-ft(mt),R.style.transform="translate("+(K*Q).toFixed(1)+"px,"+(mt*Q).toFixed(1)+"px)"};g.addEventListener("pointerdown",j=>{if(j.preventDefault(),W!==null)return;W=j.pointerId;try{g.setPointerCapture(W)}catch{}let K=g.getBoundingClientRect();q=K.left+K.width/2,Y=K.top+K.height/2,R.style.transition="none",vt(j)}),g.addEventListener("pointermove",vt);let xt=j=>{j.pointerId===W&&(W=null,Re.s=Re.f=0,R.style.transition="",R.style.transform="")};g.addEventListener("pointerup",xt),g.addEventListener("pointercancel",xt),g.addEventListener("lostpointercapture",xt);let bt={u:0,d:0},st=(j,K)=>{let mt=new Set,Dt=()=>{bt[K]=mt.size?1:0,Re.u=bt.u-bt.d,j.classList.toggle("on",mt.size>0)};j.addEventListener("pointerdown",le=>{le.preventDefault(),mt.add(le.pointerId);try{j.setPointerCapture(le.pointerId)}catch{}Dt()});let Yt=le=>{mt.delete(le.pointerId),Dt()};j.addEventListener("pointerup",Yt),j.addEventListener("pointercancel",Yt),j.addEventListener("lostpointercapture",Yt)};st($t("#gas"),"u"),st($t("#brk"),"d"),["touchstart","touchmove","gesturestart","contextmenu","dblclick"].forEach(j=>document.addEventListener(j,K=>{if(!K.target.closest(".scr")&&(K.preventDefault(),j==="touchstart")){let mt=K.target.closest("button,a,#mm");mt&&!mt.closest(".ctl")&&(mt._t=1)}},{passive:!1})),document.addEventListener("touchend",j=>{let K=j.target.closest("button,a,#mm");K&&K._t&&!K.closest(".scr")&&(K._t=0,K.click())})})();let kp=["\u5F8C\u308D\u304B\u3089","\u64CD\u7E26\u5E2D","\u4E0A\u304B\u3089"];function Wo(g){Xt=g,wt=!0,$t("#vw b").textContent=kp[g],Ji()}let yc=!1,Xo=0,Gp=new xe("#cdd9e2"),Vp=new xe("#1b2433");function Mc(g){yc=g,Xo=g?1:0,$t("#nt b").textContent=g?"\u591C":"\u663C",$t("#nt").classList.toggle("n",g),document.documentElement.classList.toggle("night",g)}function Gu(g){A=g,$t("#ln").checked=g,Vs(g?"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306B\u8272\u3092\u4ED8\u3051\u307E\u3057\u305F":"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306E\u8272\u3092\u6D88\u3057\u307E\u3057\u305F")}function qo(){h.mode?(At(),Vs("\u96E2\u9678\u3057\u307E\u3059")):h.auto!==1&&(h.auto=1,oe=null)}let Vu=0;function Vs(g,R){let W=$t("#tip");W.textContent=g,W.classList.add("on"),clearTimeout(Vu),Vu=setTimeout(()=>W.classList.remove("on"),R||2200)}function Hu(){Cn.retry(),$n.retry()}let Sn=null,Hs=["\u5927\u5C71\u99C5","\u677F\u6A4B\u533A\u5F79\u6240","\u9AD8\u5CF6\u5E73\u99C5","\u6210\u5897\u99C5","\u3068\u304D\u308F\u53F0\u99C5","\u6771\u4EAC\u5927\u4ECF","\u5FD7\u6751\u5742\u4E0A\u99C5","\u4E0A\u677F\u6A4B\u99C5","\u4E0B\u8D64\u585A\u99C5","\u84EE\u6839\u99C5","\u6D6E\u9593\u821F\u6E21\u99C5","\u57CE\u5317\u4E2D\u592E\u516C\u5712"].map(g=>et.find(R=>R.n===g));function _s(){Sn&&(Sn.classList.remove("on"),Sn=null,document.documentElement.classList.remove("ov"),wc=performance.now())}function Wu(g){Sn&&Sn.classList.remove("on"),Sn=g,g.classList.add("on"),document.documentElement.classList.add("ov");for(let R in J)J[R]=0;Re.f=Re.s=Re.u=0}function Hp(){$t("#fps").textContent=Zo?"\u6BCE\u79D2"+Math.round(Zo)+"\u30B3\u30DE":"\u2015",Wu($t("#mn"))}function Xu(){fn.close&&fn.close([dp(h.y),pp(h.x)])}$t("#sp").innerHTML=Hs.map((g,R)=>'<button type="button" data-s="'+R+'">'+g.n+"</button>").join("");let jn=null,qu=Math.PI/2,Yo=(g,R,W)=>Sc(g,R-110,qu,Math.max(80,(W||0)+45));function Sc(g,R,W,q){let Y=B(g,R);Y&&(g=Y[0],R=Y[1]),h.x=g,h.y=R,h.v=h.s=h.vh=0,jn={x:g,y:R,a:W,h:q,t:performance.now()},$t("#load").hidden=!1,$t("#load").classList.add("mv")}if($t("#sp").addEventListener("click",g=>{let R=g.target.closest("[data-s]");if(R){let W=Hs[R.dataset.s];_s(),Yo(W.x,W.y,W.h)}}),$t("#mb").addEventListener("click",Hp),$t("#ln").addEventListener("change",g=>{A=g.target.checked}),$t("#mx").addEventListener("click",_s),$t("#vw").addEventListener("click",()=>Wo((Xt+1)%3)),$t("#nt").addEventListener("click",()=>Mc(!yc)),t){let g=$t("#bk");$t("#ped").prepend(g),g.addEventListener("pointerdown",R=>{R.preventDefault(),qo()})}else $t("#bk").addEventListener("click",qo);$t("#qt").addEventListener("click",Xu),$t("#ph").addEventListener("click",()=>{Hu(),Gs(Xn?0:1-En),Xn=!1,Ji()}),$t("#zi").addEventListener("click",()=>Pi(1/1.35)),$t("#zo").addEventListener("click",()=>Pi(1.35)),$t("#gl").addEventListener("wheel",g=>{g.preventDefault(),Xt!==1&&Pi(Math.exp(Kt(g.deltaY,-60,60)*.004))},{passive:!1});{let g=new Map,R=0,W=$t("#gl"),q=()=>{let[Y,Q]=[...g.values()];return Math.hypot(Y[0]-Q[0],Y[1]-Q[1])};W.addEventListener("pointerdown",Y=>{g.set(Y.pointerId,[Y.clientX,Y.clientY]),g.size===2&&(R=q())}),W.addEventListener("pointermove",Y=>{if(g.has(Y.pointerId)&&(g.set(Y.pointerId,[Y.clientX,Y.clientY]),g.size===2&&Xt!==1)){let Q=q();R>10&&Q>10&&Pi(R/Q),R=Q}});for(let Y of["pointerup","pointercancel","pointerleave"])W.addEventListener(Y,Q=>g.delete(Q.pointerId))}let Or=g=>String(g).replace(/[&<>"]/g,R=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[R]);function bc(g){$t("#cd-b").innerHTML='<div class="cd-h"><span class="cd-i" style="--c:'+Or(g.c||"#14523a")+'">'+g.svg+'</span><div><span class="cd-k">'+Or(g.k)+"</span><h2>"+Or(g.n)+"</h2></div></div>"+(g.t?"<p>"+Or(g.t)+"</p>":"")+(g.ad?"<dl><dt>\u4F4F\u6240</dt><dd>"+Or(g.ad)+"</dd></dl>":"")+(g.i&&fn.open?'<button type="button" class="go">\u5730\u56F3\u3067\u8A73\u3057\u304F\u898B\u308B</button>':"");let R=$t("#cd-b .go");R&&R.addEventListener("click",()=>fn.open(g.i)),Wu($t("#cd"))}$t("#cx").addEventListener("click",_s),$t("#cd").addEventListener("click",g=>{g.target.id==="cd"&&_s()}),$t("#cd").addEventListener("touchend",g=>{g.target.id==="cd"&&_s()});let Yu=0,wc=performance.now(),Ac=0,Zo=0,Jo=0,Tc=0,Ws=0,Ec=0,Br=0,Zu=0,Ju=0,Ku=0;function Wp(g){if(g>25){Ec=0,Ws++,s>.9&&Ws>1?(s=Math.max(.9,s-.25),c=!0,Ws=0):s<=.9&&g>27&&Ws>2&&(Ko.set(120,Math.max(300,Ko.y-80)),Ws=0);return}Ws=0,g<18.5&&s<n&&Ku<3&&++Ec>7&&(Ec=0,Ku++,s=Math.min(n,s+.25),c=!0)}let Ko=ae.uFogR.value.clone();function $u(g){for(Ac+=g;Ac>=1/90;)z(1/90),Ac-=1/90;_n(g),Tn(g,Br)}let Cc=0,$o=0,Xs=0,Xp=0;function Rc(g){Nn+=(xs-Nn)*(wt?1:1-Math.exp(-g*9));let R=En===0&&Cn.start()&&$n.start(),W=Xt===2,q=h.h,Y=h.mode&&h.roof&&Rt(h.x,h.y,q)?1:1-Kt((q-5)/16,0,1),Q=q+(W?Yi():0),ft=Ko.y/620;if(ae.uCut.value=Xt===1||h.mode&&!W?0:1,ae.uLow.value+=(Y-ae.uLow.value)*(wt?1:Math.min(1,g*5)),ae.uPho.value+=((R?1:0)-ae.uPho.value)*Math.min(1,g*6),ae.uFogR.value.set((300+Q*1.8)*ft,(820+Q*3)*ft),R){if(Cc-=g,Cc<=0){Cc=.12;let K=W?Yi()*.4:Math.min(260,110+q*.7);$o=h.x+Math.cos(Bt)*K,Xs=h.y+Math.sin(Bt)*K,Cn.near($o,Xs,Math.min(Cn.R,(260+Q*1.5)*(h.v>45?.6:1))),$n.near($o,Xs,Math.min($n.R,900+Q*4));let[mt,Dt]=Cn.count(),[Yt]=$n.count();!Xn&&mt+Yt===0&&Dt>=5&&(Xn=!0,Ji())}Cn.flush(4),$n.flush(3),Cn.pos(Xs),$n.pos(Xs),ae.uPc.value.set($o,-Xs,Cn.R,$n.R)}if(Zi.visible=W&&Nn>1.5,Zi.visible){Zi.position.set(h.x,q,-h.y),Zi.rotation.y=h.a;let K=Yi()/Math.sin(ks())*(o.aspect<1?.03:.024);Zi.scale.set(K,1,K)}{let K=A?Xt===2?1:h.mode?0:Kt((h.h-9)/16,0,1):0;N.set(N.get()+(K-N.get())*Math.min(1,g*5))}let vt=Kt(h.tm/.28,.25,1);if(ht.scale.setScalar(tt*vt),gt.scale.setScalar(vt),h.mode){gt.position.set(h.x,q,-h.y),gt.rotation.y=h.a,gt.rotation.z=h.pz;let K=gt.children[0];K.rotation.x+=(Kt(h.st*h.v*.0055,-.05,.05)-K.rotation.x)*.12;for(let[mt,Dt,Yt]of ut)Yt&&(mt.rotation.y=-h.st*.5),Dt.rotation.z-=h.v*g/.31}ht.position.set(h.x,q,-h.y),ht.rotation.y=h.a;let xt=Math.min(1,g*5),bt=Kt(Re.f+(J.up?1:0)-(J.dn?1:0),-1,1),st=q-h.g>.3;dt.rotation.z+=((st?-h.v*.0055-bt*.075:0)-dt.rotation.z)*xt,dt.rotation.x+=((st?-h.w*(.06+Math.abs(h.v)*.0075)+h.s*.014:0)-dt.rotation.x)*xt,dt.position.y=st?Math.sin(Br*1.7)*.07:0,h.rot+=((st||h.auto===2||h.vh>0?1:.6)-h.rot)*Math.min(1,g*.9),St.rotation.y+=g*27*h.rot,jt.rotation.z+=g*40*h.rot,de.opacity=.17*h.rot;{let K=h.g,mt=1.5+Math.min(3,(q-K)*.025);Zt.position.set(h.x,h.mode?q+.05:K+.3,-h.y),Zt.rotation.set(0,h.mode?h.a:0,0),h.mode?Zt.scale.set(2.05,1,.98):Zt.scale.set(mt,1,mt),Zt.material.opacity=(.4-Math.min(.2,(q-K)*.0016))*(1-ae.uN.value*.6)}ko(g),f.position.copy(o.position),v.position.set(Math.round(o.position.x/50)*50,0,Math.round(o.position.z/50)*50),ae.uCar.value.set(h.x,q,-h.y),ae.uDir.value.set(Math.cos(h.a),-Math.sin(h.a)),ae.uTime.value=Br;{let K=7+q*.6;ae.uSpot.value.set(h.x+Math.cos(h.a)*K,-(h.y+Math.sin(h.a)*K),8+q*.24,h.mode?-1:Kt(1.25-q/260,.3,1)),ae.uBrake.value=h.mode&&(J.dn||Re.f<-.2)?1:0}let j=ae.uN.value+(Xo-ae.uN.value)*Math.min(1,g*2.5);ae.uN.value=Math.abs(j-Xo)<.004?Xo:j,ae.uFog.value.copy(Gp).lerp(Vp,ae.uN.value);{let K=(ae.uPho.value<.5||Y>.4)&&ae.uN.value<.98;(Xp++&7)===0&&(I.show(o.position.x,-o.position.z,o.position.y,h.x,h.y,ae.uCut.value>.5),_.shadow(K),y.visible=K,N.show(o.position.x,-o.position.z))}{let K=W?0:Math.min(180,40+q*.6);F.run(h.x+Math.cos(Bt)*K,-(h.y+Math.sin(Bt)*K),performance.now())}e.render(r,o)}function ju(g,R){$t("#kmh").textContent=Math.round(Math.hypot(h.v,h.mode?0:h.s)*3.6),$t("#alt").textContent=Math.round(h.h),g-Du>170&&(Du=g,Np()),Dp(),g-zu>260&&(zu=g,zp()),g>nn&&(nn=g+2500,Pp()),g>Iu&&(Iu=g+400,Pu.run([...Ke.values()],h.x+Math.cos(h.a)*Math.min(60,h.h),h.y+Math.sin(h.a)*Math.min(60,h.h),h.h<130?210:0)),g>Yu&&(Yu=g+(t?48:24),Bu()),g>Zu&&h.edge&&(Zu=g+6e3,Vs("3D\u3067\u898B\u3089\u308C\u308B\u306E\u306F\u3001\u677F\u6A4B\u533A\u306E\u4E2D\u3067\u3059",2600)),h.edge=!1,!h.mode&&g>Ju&&h.wall&&g-h.wall<200&&(Re.f||J.up)&&(Ju=g+7e3,Vs(t?"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002\u300C\u4E0A\u6607\u300D\u3067\u8D8A\u3048\u3089\u308C\u307E\u3059":"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002W\u30AD\u30FC\u3067\u4E0A\u6607\u3059\u308B\u3068\u8D8A\u3048\u3089\u308C\u307E\u3059",3e3))}function Qu(g){if(Pc)return;requestAnimationFrame(Qu);let R=Math.max(0,g-wc);wc=g;let W=Math.min(.05,R/1e3);if(Br+=W,tf(W),jn&&Lc(),c&&(c=!1,l(),Sn===$t("#cd")&&Rc(0)),Sn!==$t("#cd")&&(!Sn&&!jn?$u(W):(_n(W),Tn(W,Br)),Rc(W),ju(g,W)),R<400&&(Jo+=R,Tc++,Jo>1e3)){let q=Jo/Tc;Zo=1e3/q,!Sn&&!jn&&!document.hidden&&!window.__noq&&Wp(q),Jo=0,Tc=0}}let Pc=!1,Ic=0,qp=t?620:860;function tf(g){if(Ic-=g,Ic<=0){Ic=.15;let R=Math.min(1,Math.abs(h.v)/40);I.want(h.x,h.y,(qp+Math.min(h.h,300)*(t?.5:1.1))*Kt(Ko.y/620,.6,1),Math.cos(h.a)*R,Math.sin(h.a)*R)}I.step(jn?6:1)}function Lc(){let g=[[0,0],[170,0],[-170,0],[0,170],[0,-170]],R=g.filter(Y=>I.ready(jn.x+Y[0],jn.y+Y[1])).length;if($t("#load p").textContent="\u8857\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u2026 "+Math.round(R/g.length*100)+"%",R<g.length&&performance.now()-jn.t<2e4)return;let W=jn;jn=null;let q=W.a===void 0?ie(W.x,W.y):{x:W.x,y:W.y,a:W.a};Mt({x:q.x,y:q.y,a:q.a,h:W.h}),$t("#load").hidden=!0,Lc.t||(Lc.t=1,Wo(0),Vs(t?"\u5DE6\u4E0B\u306E\u4E38\u3092\u52D5\u304B\u3057\u305F\u65B9\u3078\u98DB\u3073\u307E\u3059\u3002\u300C\u7740\u9678\u300D\u3092\u62BC\u3059\u3068\u3001\u3059\u3050\u964D\u308A\u3066\u8ECA\u306B\u306A\u308A\u307E\u3059":"\u2191 \u524D\u3078\u3001\u2190 \u2192 \u5411\u304D\u3001W \u4E0A\u6607\u3001S \u4E0B\u964D\u3002R\u30AD\u30FC\u3067\u3059\u3050\u7740\u9678\u3057\u3066\u3001\u8ECA\u306B\u306A\u308A\u307E\u3059",6500),fn.go&&fn.go())}window.__quit=()=>{Pc=!0;try{I.end(),e.dispose(),e.forceContextLoss()}catch{}},$t("#gl").addEventListener("webglcontextlost",g=>{g.preventDefault(),Pc||Cu("3D\u306E\u8868\u793A\u304C\u6B62\u307E\u308A\u307E\u3057\u305F\u3002\u5730\u56F3\u306B\u623B\u3063\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}),Ji();{let g=fn.at,R=g?gu(g[0],g[1]):null;if(R&&!B(R[0],R[1])){let W=ln||fn.z===void 0||fn.z>=15?null:et.filter(q=>q.k==="eki").sort((q,Y)=>Math.hypot(q.x-R[0],q.y-R[1])-Math.hypot(Y.x-R[0],Y.y-R[1]))[0];W?Yo(W.x,W.y,W.h):ln?Yo(R[0],R[1],0):Sc(R[0],R[1],qu,90)}else ln="",Yo(Hs[0].x,Hs[0].y,Hs[0].h)}requestAnimationFrame(Qu),window.__d={SG:Pu,scene:r,car:h,inp:Re,key:J,put:Mt,snap:ie,setView:Wo,night:Mc,close:_s,card:bc,segs0:C,CROSS:p,TA:ve,TB:Ve,U:ae,cam:o,R:e,sim:$u,draw:Rc,hud:ju,stream:tf,jump:Sc,step:z,back:qo,shown:()=>Nu,ray:G,near2:Ce,BR:x,DK:_,WD:I,top:lt,SPOT:Hs,P1:Cn,P2:$n,toCar:_t,toHeli:At,surf:X,inB:ct,cross:Ct,spine:at,ST:N,RN:ye,lines:Gu,gz:g=>g?Ni=g:Ni,setPhoto:Gs,zoom:Pi,LS:et,FE:Gt,gOk:()=>Vo,zset:g=>{xs=Nn=g},pm:()=>En,fps:()=>Zo,pr:()=>s,go:()=>jn,base:i,main:d,fence:B,open0:Ut,MT:M,TJ:m,minimap:Bu,items:()=>Mn}}})();
