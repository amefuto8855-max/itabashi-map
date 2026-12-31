/* three.js r188, MIT License, Copyright 2010-2026 three.js authors (https://threejs.org) */
(()=>{var Bf=0,gh=1,zf=2;var So=1,kf=2,vr=3,bi=0,xn=1,Ye=2,Jn=0,_r=1,xh=2,vh=3,_h=4,bo=5;var Ls=100,Gf=101,Vf=102,Hf=103,Wf=104,wo=200,Ao=201,Xf=202,qf=203,yr=204,Mr=205,Yf=206,Zf=207,Jf=208,Kf=209,$f=210,jf=211,Qf=212,td=213,ed=214,Ia=0,La=1,Na=2,es=3,Da=4,Ua=5,As=6,Fa=7,yh=0,nd=1,id=2,wi=0,Mh=1,Sh=2,bh=3,wh=4,Ah=5,Th=6,Eh=7;var Ch=300,Hi=301,hs=302,To=303,Eo=304,Ts=1e3,xi=1001,Oa=1002,$e=1003,gl=1004;var Rh=1005;var je=1006,sd=1007;var li=1008;var kn=1009,Ph=1010,Ih=1011,Sr=1012,xl=1013,ci=1014,Gn=1015,Vn=1016,vl=1017,_l=1018,Ns=1020,Lh=35902,Nh=35899,Dh=1021,Uh=1022,hi=1023,_i=1026,Ai=1027,yl=1028,Ml=1029,us=1030,Sl=1031;var bl=1033,Co=33776,Ro=33777,Po=33778,Io=33779,wl=35840,Al=35841,Tl=35842,El=35843,Cl=36196,Rl=37492,Pl=37496,Il=37488,Ll=37489,Lo=37490,Nl=37491,Dl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,zl=37813,kl=37814,Gl=37815,Vl=37816,Hl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Zl=36492,Jl=36494,Kl=36495,$l=36283,jl=36284,No=36285,Ql=36286;var Jr=2300,Ba=2301,Ra=2302,ah=2303,lh=2400,ch=2401,hh=2402;var rd=3200;var Fh=0,od=1,Wi="",Fn="srgb",Es="srgb-linear",Kr="linear",De="srgb";var Pa=7680;var ad=519,ld=512,cd=513,hd=514,Oh=515,ud=516,fd=517,Bh=518,zh=519,dd=35044;var kh="300 es",Zn=2e3,$r=2001;function qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Yp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Yp.Float16Array=Float16Array);function Zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){let i=jr("canvas");return i.style.display="block",i}var tf={},cr=null;function Gh(...i){let t="THREE."+i.shift();cr?cr("log",t,...i):console.log(t,...i)}function md(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=md(i);let t="THREE."+i.shift();if(cr)cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=md(i);let t="THREE."+i.shift();if(cr)cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vi(...i){let t=i.join(" ");t in tf||(tf[t]=!0,se(...i))}function gd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xd={[Ia]:Ia,[Na]:As,[Da]:Da,[es]:Ua,[La]:La,[As]:Na,[Fa]:Fa,[Ua]:es},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dc=Math.PI/180,za=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function Jp(i,t){return(i%t+t)%t}function Uc(i,t,e){return(1-e)*i+e*t}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kp(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $p(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Zh=class Zh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zh.prototype.isVector2=!0;var Vt=Zh,Mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],v=n[s+3],d=r[o+0],u=r[o+1],m=r[o+2],b=r[o+3];if(v!==b||l!==d||c!==u||f!==m){let g=l*d+c*u+f*m+v*b;g<0&&(d=-d,u=-u,m=-m,b=-b,g=-g);let _=1-a;if(g<.9995){let M=Math.acos(g),R=Math.sin(M);_=Math.sin(_*M)/R,a=Math.sin(a*M)/R,l=l*_+d*a,c=c*_+u*a,f=f*_+m*a,v=v*_+b*a}else{l=l*_+d*a,c=c*_+u*a,f=f*_+m*a,v=v*_+b*a;let M=1/Math.sqrt(l*l+c*c+f*f+v*v);l*=M,c*=M,f*=M,v*=M}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],v=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+f*v+l*u-c*d,t[e+1]=l*m+f*d+c*v-a*u,t[e+2]=c*m+f*u+a*d-l*v,t[e+3]=f*m-a*v-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),v=a(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*f*v+c*u*m,this._y=c*u*v-d*f*m,this._z=c*f*m+d*u*v,this._w=c*f*v-d*u*m;break;case"YXZ":this._x=d*f*v+c*u*m,this._y=c*u*v-d*f*m,this._z=c*f*m-d*u*v,this._w=c*f*v+d*u*m;break;case"ZXY":this._x=d*f*v-c*u*m,this._y=c*u*v+d*f*m,this._z=c*f*m+d*u*v,this._w=c*f*v-d*u*m;break;case"ZYX":this._x=d*f*v-c*u*m,this._y=c*u*v+d*f*m,this._z=c*f*m-d*u*v,this._w=c*f*v+d*u*m;break;case"YZX":this._x=d*f*v+c*u*m,this._y=c*u*v+d*f*m,this._z=c*f*m-d*u*v,this._w=c*f*v-d*u*m;break;case"XZY":this._x=d*f*v-c*u*m,this._y=c*u*v-d*f*m,this._z=c*f*m+d*u*v,this._w=c*f*v+d*u*m;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],v=e[10],d=n+a+v;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>v){let u=2*Math.sqrt(1+n-a-v);this._w=(f-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>v){let u=2*Math.sqrt(1+a-n-v);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+v-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jh=class Jh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),v=2*(r*n-o*e);return this.x=e+l*c+o*v-a*f,this.y=n+l*f+a*c-r*v,this.z=s+l*v+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fc.copy(this).projectOnVector(t),this.sub(Fc)}reflect(t){return this.sub(Fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jh.prototype.isVector3=!0;var $=Jh,Fc=new $,ef=new Mi,Kh=class Kh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],v=n[7],d=n[2],u=n[5],m=n[8],b=s[0],g=s[3],_=s[6],M=s[1],R=s[4],y=s[7],L=s[2],w=s[5],p=s[8];return r[0]=o*b+a*M+l*L,r[3]=o*g+a*R+l*w,r[6]=o*_+a*y+l*p,r[1]=c*b+f*M+v*L,r[4]=c*g+f*R+v*w,r[7]=c*_+f*y+v*p,r[2]=d*b+u*M+m*L,r[5]=d*g+u*R+m*w,r[8]=d*_+u*y+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],v=f*o-a*c,d=a*l-f*r,u=c*r-o*l,m=e*v+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return t[0]=v*b,t[1]=(s*c-f*n)*b,t[2]=(a*n-s*o)*b,t[3]=d*b,t[4]=(f*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=u*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oc.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oc.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Kh.prototype.isMatrix3=!0;var me=Kh,Oc=new me,nf=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:De,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var we=jp();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ys===void 0&&(Ys=jr("canvas")),Ys.width=t.width,Ys.height=t.height;let s=Ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bc(s[o].image)):r.push(Bc(s[o]))}else r=Bc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var tm=0,zc=new $,mn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=je,o=li,a=hi,l=kn,c=i.DEFAULT_ANISOTROPY,f=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=br(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ch;mn.DEFAULT_ANISOTROPY=1;var $h=class $h{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],v=l[8],d=l[1],u=l[5],m=l[9],b=l[2],g=l[6],_=l[10];if(Math.abs(f-d)<.01&&Math.abs(v-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(v+b)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,y=(u+1)/2,L=(_+1)/2,w=(f+d)/4,p=(v+b)/4,S=(m+g)/4;return R>y&&R>L?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=p/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=p/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(v-b)*(v-b)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(v-b)/M,this.z=(d-f)/M,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$h.prototype.isVector4=!0;var Ee=$h,Ga=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ml=class ml{constructor(t,e,n,s,r,o,a,l,c,f,v,d,u,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,v,d,u,m,b,g)}set(t,e,n,s,r,o,a,l,c,f,v,d,u,m,b,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=f,_[10]=v,_[14]=d,_[3]=u,_[7]=m,_[11]=b,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),o=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let d=o*f,u=o*v,m=a*f,b=a*v;e[0]=l*f,e[4]=-l*v,e[8]=c,e[1]=u+m*c,e[5]=d-b*c,e[9]=-a*l,e[2]=b-d*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,u=l*v,m=c*f,b=c*v;e[0]=d+b*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*v,e[5]=o*f,e[9]=-a,e[2]=u*a-m,e[6]=b+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,u=l*v,m=c*f,b=c*v;e[0]=d-b*a,e[4]=-o*v,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*f,e[9]=b-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,u=o*v,m=a*f,b=a*v;e[0]=l*f,e[4]=m*c-u,e[8]=d*c+b,e[1]=l*v,e[5]=b*c+d,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,m=a*l,b=a*c;e[0]=l*f,e[4]=b-d*v,e[8]=m*v+u,e[1]=v,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*v+m,e[10]=d-b*v}else if(t.order==="XZY"){let d=o*l,u=o*c,m=a*l,b=a*c;e[0]=l*f,e[4]=-v,e[8]=c*f,e[1]=d*v+b,e[5]=o*f,e[9]=u*v-m,e[2]=m*v-u,e[6]=a*f,e[10]=b*v+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),$i.crossVectors(n,Dn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),$i.crossVectors(n,Dn)),$i.normalize(),Qo.crossVectors(Dn,$i),s[0]=$i.x,s[4]=Qo.x,s[8]=Dn.x,s[1]=$i.y,s[5]=Qo.y,s[9]=Dn.y,s[2]=$i.z,s[6]=Qo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],v=n[5],d=n[9],u=n[13],m=n[2],b=n[6],g=n[10],_=n[14],M=n[3],R=n[7],y=n[11],L=n[15],w=s[0],p=s[4],S=s[8],D=s[12],A=s[1],B=s[5],N=s[9],O=s[13],I=s[2],G=s[6],U=s[10],T=s[14],F=s[3],k=s[7],W=s[11],X=s[15];return r[0]=o*w+a*A+l*I+c*F,r[4]=o*p+a*B+l*G+c*k,r[8]=o*S+a*N+l*U+c*W,r[12]=o*D+a*O+l*T+c*X,r[1]=f*w+v*A+d*I+u*F,r[5]=f*p+v*B+d*G+u*k,r[9]=f*S+v*N+d*U+u*W,r[13]=f*D+v*O+d*T+u*X,r[2]=m*w+b*A+g*I+_*F,r[6]=m*p+b*B+g*G+_*k,r[10]=m*S+b*N+g*U+_*W,r[14]=m*D+b*O+g*T+_*X,r[3]=M*w+R*A+y*I+L*F,r[7]=M*p+R*B+y*G+L*k,r[11]=M*S+R*N+y*U+L*W,r[15]=M*D+R*O+y*T+L*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],v=t[6],d=t[10],u=t[14],m=t[3],b=t[7],g=t[11],_=t[15],M=l*u-c*d,R=a*u-c*v,y=a*d-l*v,L=o*u-c*f,w=o*d-l*f,p=o*v-a*f;return e*(b*M-g*R+_*y)-n*(m*M-g*L+_*w)+s*(m*R-b*L+_*p)-r*(m*y-b*w+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],v=t[9],d=t[10],u=t[11],m=t[12],b=t[13],g=t[14],_=t[15],M=e*a-n*o,R=e*l-s*o,y=e*c-r*o,L=n*l-s*a,w=n*c-r*a,p=s*c-r*l,S=f*b-v*m,D=f*g-d*m,A=f*_-u*m,B=v*g-d*b,N=v*_-u*b,O=d*_-u*g,I=M*O-R*N+y*B+L*A-w*D+p*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/I;return t[0]=(a*O-l*N+c*B)*G,t[1]=(s*N-n*O-r*B)*G,t[2]=(b*p-g*w+_*L)*G,t[3]=(d*w-v*p-u*L)*G,t[4]=(l*A-o*O-c*D)*G,t[5]=(e*O-s*A+r*D)*G,t[6]=(g*y-m*p-_*R)*G,t[7]=(f*p-d*y+u*R)*G,t[8]=(o*N-a*A+c*S)*G,t[9]=(n*A-e*N-r*S)*G,t[10]=(m*w-b*y+_*M)*G,t[11]=(v*y-f*w-u*M)*G,t[12]=(a*D-o*B-l*S)*G,t[13]=(e*B-n*D+s*S)*G,t[14]=(b*R-m*L-g*M)*G,t[15]=(f*L-v*R+d*M)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,v=a+a,d=r*c,u=r*f,m=r*v,b=o*f,g=o*v,_=a*v,M=l*c,R=l*f,y=l*v,L=n.x,w=n.y,p=n.z;return s[0]=(1-(b+_))*L,s[1]=(u+y)*L,s[2]=(m-R)*L,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(d+_))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(m+R)*p,s[9]=(g-M)*p,s[10]=(1-(d+b))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let c=1/o,f=1/a,v=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=f,ti.elements[5]*=f,ti.elements[6]*=f,ti.elements[8]*=v,ti.elements[9]*=v,ti.elements[10]*=v,e.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Zn,l=!1){let c=this.elements,f=2*r/(e-t),v=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),m,b;if(l)m=r/(o-r),b=o*r/(o-r);else if(a===Zn)m=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===$r)m=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=v,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn,l=!1){let c=this.elements,f=2/(e-t),v=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),m,b;if(l)m=1/(o-r),b=o/(o-r);else if(a===Zn)m=-2/(o-r),b=-(o+r)/(o-r);else if(a===$r)m=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=v,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ml.prototype.isMatrix4=!0;var ke=ml,Zs=new $,ti=new ke,em=new $(0,0,0),nm=new $(1,1,1),$i=new $,Qo=new $,Dn=new $,rf=new ke,of=new Mi,ns=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],v=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-v,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,af=new $,Js=new Mi,Di=new ke,ta=new $,zr=new $,sm=new $,rm=new Mi,lf=new $(1,0,0),cf=new $(0,1,0),hf=new $(0,0,1),uf={type:"added"},om={type:"removed"},Ks={type:"childadded",child:null},kc={type:"childremoved",child:null},Gc=!0,Vc=!0,On=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new ns,n=new Mi,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new me}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Gc,this.matrixWorldAutoUpdate=Vc,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(cf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(cf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(zr,ta,this.up):Di.lookAt(ta,zr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Di),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let v=l[c];r(t.shapes,v)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),v=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),v.length>0&&(n.shapes=v),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc=t}};On.DEFAULT_UP=new $(0,1,0);var pn=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},am={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),_=this._getHandJoint(c,b);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let f=c.joints["index-finger-tip"],v=c.joints["thumb-tip"],d=f.position.distanceTo(v.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(am)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Jp(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Hc(o,r,t+1/3),this.g=Hc(o,r,t),this.b=Hc(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return we.workingToColorSpace(wn.copy(this),t),Math.round(Ae(wn.r*255,0,255))*65536+Math.round(Ae(wn.g*255,0,255))*256+Math.round(Ae(wn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let v=o-a;switch(c=f<=.5?v/(o+a):v/(2-o-a),o){case n:l=(s-r)/v+(s<r?6:0);break;case s:l=(r-n)/v+2;break;case r:l=(n-s)/v+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Fn){we.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(ys),ei.s===0&&(ei.h=ys.h),ys.s===0&&(ys.h=ei.h);let n=Uc(ei.h,ys.h,e),s=Uc(ei.s,ys.s,e),r=Uc(ei.l,ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new xe;xe.NAMES=vd;var ki=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new $,Ui=new $,Wc=new $,Fi=new $,$s=new $,js=new $,ff=new $,Xc=new $,qc=new $,Yc=new $,Zc=new Ee,Jc=new Ee,Kc=new Ee,eo=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Ui.subVectors(n,e),Wc.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(Ui),l=ni.dot(Wc),c=Ui.dot(Ui),f=Ui.dot(Wc),v=o*c-a*a;if(v===0)return r.set(0,0,0),null;let d=1/v,u=(c*l-a*f)*d,m=(o*f-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zc.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),Zc.fromBufferAttribute(t,e),Jc.fromBufferAttribute(t,n),Kc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector(Jc,r.y),o.addScaledVector(Kc,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Ui.subVectors(t,e),ni.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ni.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,n),js.subVectors(r,n),Xc.subVectors(t,n);let l=$s.dot(Xc),c=js.dot(Xc);if(l<=0&&c<=0)return e.copy(n);qc.subVectors(t,s);let f=$s.dot(qc),v=js.dot(qc);if(f>=0&&v<=f)return e.copy(s);let d=l*v-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector($s,o);Yc.subVectors(t,r);let u=$s.dot(Yc),m=js.dot(Yc);if(m>=0&&u<=m)return e.copy(r);let b=u*c-l*m;if(b<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(js,a);let g=f*m-u*v;if(g<=0&&v-f>=0&&u-m>=0)return ff.subVectors(r,s),a=(v-f)/(v-f+(u-m)),e.copy(s).addScaledVector(ff,a);let _=1/(g+b+d);return o=b*_,a=d*_,e.copy(n).addScaledVector($s,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),na.subVectors(this.max,kr),Qs.subVectors(t.a,kr),tr.subVectors(t.b,kr),er.subVectors(t.c,kr),!$c(lm,Qs,tr,er,na)))return!1;ji.subVectors(tr,Qs),Qi.subVectors(er,tr),Ms.subVectors(Qs,er);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];return $c(e,Qs,tr,er,na)?(ia.crossVectors(ji,Qi),e=[ia.x,ia.y,ia.z],$c(e,Qs,tr,er,na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new $,new $,new $,new $,new $,new $,new $,new $],ii=new $,ea=new Si,Qs=new $,tr=new $,er=new $,ji=new $,Qi=new $,Ms=new $,kr=new $,na=new $,ia=new $,Ss=new $,lm=[1,0,0,0,1,0,0,0,1];function $c(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),f=n.dot(Ss);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var an=new $,sa=new Vt,cm=0,Fe=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?Vh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$p(t,this.array)}};var no=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var io=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},hm=new Si,Gr=new $,jc=new $,ri=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(jc)),this.expandByPoint(Gr.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},um=0,Yn=new ke,Qc=new On,nr=new $,Un=new Si,Vr=new Si,mi=new $,ra=new $,oa=new $,Ge=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qp(t)?io:no)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,Un.min),oa.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(ra.addVectors(Un.min,Vr.min),oa.addVectors(Un.max,Vr.max),Un.expandByPoint(ra),Un.expandByPoint(oa)):(Un.expandByPoint(Vr.min),Un.expandByPoint(Vr.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)mi.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(t,c),mi.add(nr)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new $,l[D]=new $;let f=new $,v=new $,d=new $,u=new Vt,m=new Vt,b=new Vt,g=new $,_=new $;function M(D,A,B){c[D]=c[A]=c[B]=1,f.fromBufferAttribute(n,D),v.fromBufferAttribute(n,A),d.fromBufferAttribute(n,B),u.fromBufferAttribute(r,D),m.fromBufferAttribute(r,A),b.fromBufferAttribute(r,B),v.sub(f),d.sub(f),m.sub(u),b.sub(u);let N=1/(m.x*b.y-b.x*m.y);isFinite(N)&&(g.copy(v).multiplyScalar(b.y).addScaledVector(d,-m.y).multiplyScalar(N),_.copy(d).multiplyScalar(m.x).addScaledVector(v,-b.x).multiplyScalar(N),a[D].add(g),a[A].add(g),a[B].add(g),l[D].add(_),l[A].add(_),l[B].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let D=0,A=R.length;D<A;++D){let B=R[D],N=B.start,O=B.count;for(let I=N,G=Math.min(t.count,N+O);I<G;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new $,L=new $,w=new $,p=new $;function S(D){w.fromBufferAttribute(s,D),p.copy(w);let A=a[D];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),L.crossVectors(p,A);let N=L.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,N)}for(let D=0,A=n.count;D<A;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,f=new $,v=new $;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),b=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,g),f.subVectors(o,r),v.subVectors(s,r),f.cross(v),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),a.add(f),l.add(f),c.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),v.subVectors(s,r),f.cross(v),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,v=a.normalized,d=new c.constructor(l.length*f),u=0,m=0;for(let b=0,g=l.length;b<g;b++){a.isInterleavedBufferAttribute?u=l[b]*a.data.stride+a.offset:u=l[b]*f;for(let _=0;_<f;_++)d[m++]=c[u++]}return new Fe(d,f,v)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,v=c.length;f<v;f++){let d=c[f],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let v=0,d=c.length;v<d;v++){let u=c[v];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],v=r[c];for(let d=0,u=v.length;d<u;d++)f.push(v[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let v=o[c];this.addGroup(v.start,v.count,v.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var th=new $,fm=new $,dm=new me,si=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=th.subVectors(n,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dm.getNormalMatrix(t),s=this.coplanarPoint(th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pm=0,is=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=br(),this.name="",this.type="Material",this.blending=_r,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yr,this.blendDst=Mr,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new $,eh=new $,aa=new $,la=new $,so=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){eh.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),la.copy(this.origin).sub(eh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(aa),a=la.dot(this.direction),l=-la.dot(aa),c=la.lengthSq(),f=Math.abs(1-o*o),v,d,u,m;if(f>0)if(v=o*l-a,d=o*a-l,m=r*f,v>=0)if(d>=-m)if(d<=m){let b=1/f;v*=b,d*=b,u=v*(v+o*d+2*a)+d*(o*v+d+2*l)+c}else d=r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;else d=-r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;else d<=-m?(v=Math.max(0,-(-o*r+a)),d=v>0?-r:Math.min(Math.max(-r,-l),r),u=-v*v+d*(d+2*l)+c):d<=m?(v=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(v=Math.max(0,-(o*r+a)),d=v>0?r:Math.min(Math.max(-r,-l),r),u=-v*v+d*(d+2*l)+c);else d=o>0?-r:r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(eh).addScaledVector(aa,d),u}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,v=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),v>=0?(a=(t.min.z-d.z)*v,l=(t.max.z-d.z)*v):(a=(t.max.z-d.z)*v,l=(t.min.z-d.z)*v),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,v=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=e.x-o.x,b=e.y-o.y,g=e.z-o.z,_=n.x-o.x,M=n.y-o.y,R=n.z-o.z,y=Math.abs(l),L=Math.abs(c),w=Math.abs(f),p,S,D,A,B,N,O,I,G,U,T,F;if(y>=L&&y>=w?(D=l,N=v,G=m,F=_,l>=0?(p=c,S=f,A=d,B=u,O=b,I=g,U=M,T=R):(p=f,S=c,A=u,B=d,O=g,I=b,U=R,T=M)):L>=w?(D=c,N=d,G=b,F=M,c>=0?(p=f,S=l,A=u,B=v,O=g,I=m,U=R,T=_):(p=l,S=f,A=v,B=u,O=m,I=g,U=_,T=R)):(D=f,N=u,G=g,F=R,f>=0?(p=l,S=c,A=v,B=d,O=m,I=b,U=_,T=M):(p=c,S=l,A=d,B=v,O=b,I=m,U=M,T=_)),D===0)return null;let k=p/D,W=S/D,X=1/D,pt=A-k*N,h=B-W*N,tt=O-k*G,ht=I-W*G,ot=U-k*F,mt=T-W*F,Mt=ot*ht-mt*tt,Ft=pt*mt-h*ot,oe=tt*h-ht*pt;if(s){if(Mt<0||Ft<0||oe<0)return null}else if((Mt<0||Ft<0||oe<0)&&(Mt>0||Ft>0||oe>0))return null;let Rt=Mt+Ft+oe;if(Rt===0)return null;let Qt=X*(Mt*N+Ft*G+oe*F);return(Rt>0?Qt<0:Qt>0)?null:this.at(Qt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},df=new ke,bs=new so,ca=new ri,pf=new $,ha=new $,ua=new $,fa=new $,mf=new $,gf=new $,xf=new $,da=new Vt,pa=new Vt,ma=new Vt,nh=new Ee,ga=new Ee,vf=new $,xa=new $,ce=class extends On{constructor(t=new Ge,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ga.setScalar(0);for(let c=0,f=o.length;c<f;c++){let v=l[c];v!==0&&(nh.fromBufferAttribute(o[c],e),a?ga.addScaledVector(nh,v):ga.addScaledVector(nh.sub(n),v))}n.add(ga)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(ca.containsPoint(bs.origin)===!1&&(bs.intersectSphere(ca,pf)===null||bs.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(df.copy(r).invert(),bs.copy(t.ray).applyMatrix4(df),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,v=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,b=d.length;m<b;m++){let g=d[m],_=o[g.materialIndex],M=Math.max(g.start,u.start),R=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=M,L=R;y<L;y+=3){let w=a.getX(y),p=a.getX(y+1),S=a.getX(y+2);s=va(this,_,t,n,c,f,v,w,p,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),b=Math.min(a.count,u.start+u.count);for(let g=m,_=b;g<_;g+=3){let M=a.getX(g),R=a.getX(g+1),y=a.getX(g+2);s=va(this,o,t,n,c,f,v,M,R,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,b=d.length;m<b;m++){let g=d[m],_=o[g.materialIndex],M=Math.max(g.start,u.start),R=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=M,L=R;y<L;y+=3){let w=y,p=y+1,S=y+2;s=va(this,_,t,n,c,f,v,w,p,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),b=Math.min(l.count,u.start+u.count);for(let g=m,_=b;g<_;g+=3){let M=g,R=g+1,y=g+2;s=va(this,o,t,n,c,f,v,M,R,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function mm(i,t,e,n,s,r,o,a){let l;if(t.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;xa.copy(a),xa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xa);return c<e.near||c>e.far?null:{distance:c,point:xa.clone(),object:i}}function va(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ha),i.getVertexAttribute("position",l,ua),i.getVertexAttribute("position",c,fa);let f=mm(i,t,e,n,ha,ua,fa,vf);if(f){let v=new $;eo.getBarycoord(vf,ha,ua,fa,v),s&&(i.getVertexAttribute("uv",a,da),i.getVertexAttribute("uv",l,pa),i.getVertexAttribute("uv",c,ma),f.uv=new Vt().addScaledVector(da,v.x).addScaledVector(pa,v.y).addScaledVector(ma,v.z)),r&&(i.getVertexAttribute("uv1",a,da),i.getVertexAttribute("uv1",l,pa),i.getVertexAttribute("uv1",c,ma),f.uv1=new Vt().addScaledVector(da,v.x).addScaledVector(pa,v.y).addScaledVector(ma,v.z)),o&&(i.getVertexAttribute("normal",a,mf),i.getVertexAttribute("normal",l,gf),i.getVertexAttribute("normal",c,xf),f.normal=new $().addScaledVector(mf,v.x).addScaledVector(gf,v.y).addScaledVector(xf,v.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new $,materialIndex:0};eo.getNormal(ha,ua,fa,d.normal),f.face=d,f.barycoord=v}return f}var ro=class extends mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=$e,f=$e,v,d){super(null,o,a,l,c,f,s,r,v,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new ke,_f=new ke,_a=[],yf=new Si,gm=new ke,Hr=new ce,Wr=new ri,rs=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),yf.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Wr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),_f.multiplyMatrices(n,ir),Hr.matrixWorld=_f,Hr.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(s*this.count),s,this.count,yl,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new ri,xm=new Vt(.5,.5),ya=new $,Cs=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],v=r[5],d=r[6],u=r[7],m=r[8],b=r[9],g=r[10],_=r[11],M=r[12],R=r[13],y=r[14],L=r[15];if(s[0].setComponents(c-o,u-f,_-m,L-M).normalize(),s[1].setComponents(c+o,u+f,_+m,L+M).normalize(),s[2].setComponents(c+a,u+v,_+b,L+R).normalize(),s[3].setComponents(c-a,u-v,_-b,L-R).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,u-d,_-g,L-y).normalize();else if(s[4].setComponents(c-l,u-d,_-g,L-y).normalize(),e===Zn)s[5].setComponents(c+l,u+d,_+g,L+y).normalize();else if(e===$r)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=xm.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mf=new ke,Ha=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(Mf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wa=class extends is{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xa=new $,qa=new $,Sf=new ke,Xr=new so,Ma=new ri,ih=new $,bf=new $,Ya=class extends On{constructor(t=new Ge,e=new Wa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xa.fromBufferAttribute(e,s-1),qa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xa.distanceTo(qa);t.setAttribute("lineDistance",new Le(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;Sf.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(Sf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let b=u,g=m-1;b<g;b+=c){let _=f.getX(b),M=f.getX(b+1),R=Sa(this,t,Xr,l,_,M,b);R&&e.push(R)}if(this.isLineLoop){let b=f.getX(m-1),g=f.getX(u),_=Sa(this,t,Xr,l,b,g,m-1);_&&e.push(_)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let b=u,g=m-1;b<g;b+=c){let _=Sa(this,t,Xr,l,b,b+1,b);_&&e.push(_)}if(this.isLineLoop){let b=Sa(this,t,Xr,l,m-1,u,m-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Xa.fromBufferAttribute(a,s),qa.fromBufferAttribute(a,r),e.distanceSqToSegment(Xa,qa,ih,bf)>n)return;ih.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ih);if(!(c<t.near||c>t.far))return{distance:c,point:bf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var wf=new $,Af=new $,oo=class extends Ya{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)wf.fromBufferAttribute(e,s),Af.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wf.distanceTo(Af);t.setAttribute("lineDistance",new Le(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ao=class extends mn{constructor(t=[],e=Hi,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lo=class extends mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends mn{constructor(t,e,n=ci,s,r,o,a=$e,l=$e,c,f=_i,v=1){if(f!==_i&&f!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:v};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},co=class extends Gi{constructor(t,e=ci,n=Hi,s,r,o=$e,a=$e,l,c=_i){let f={width:t,height:t,depth:1},v=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ce=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],v=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(v,2));function m(b,g,_,M,R,y,L,w,p,S,D){let A=y/p,B=L/S,N=y/2,O=L/2,I=w/2,G=p+1,U=S+1,T=0,F=0,k=new $;for(let W=0;W<U;W++){let X=W*B-O;for(let pt=0;pt<G;pt++){let h=pt*A-N;k[b]=h*M,k[g]=X*R,k[_]=I,c.push(k.x,k.y,k.z),k[b]=0,k[g]=0,k[_]=w>0?1:-1,f.push(k.x,k.y,k.z),v.push(pt/p),v.push(1-W/S),T+=1}}for(let W=0;W<S;W++)for(let X=0;X<p;X++){let pt=d+X+G*W,h=d+X+G*(W+1),tt=d+(X+1)+G*(W+1),ht=d+(X+1)+G*W;l.push(pt,h,ht),l.push(h,tt,ht),F+=6}a.addGroup(u,F,D),u+=F,d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fr=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,f=new Vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let v=0,d=3;v<=e;v++,d+=3){let u=n+v/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let v=1;v<=e;v++)r.push(v,v+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},In=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],v=[],d=[],u=[],m=0,b=[],g=n/2,_=0;M(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new Le(v,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function M(){let y=new $,L=new $,w=0,p=(e-t)/n;for(let S=0;S<=r;S++){let D=[],A=S/r,B=A*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,I=O*l+a,G=Math.sin(I),U=Math.cos(I);L.x=B*G,L.y=-A*n+g,L.z=B*U,v.push(L.x,L.y,L.z),y.set(G,p,U).normalize(),d.push(y.x,y.y,y.z),u.push(O,1-A),D.push(m++)}b.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let A=b[D][S],B=b[D+1][S],N=b[D+1][S+1],O=b[D][S+1];(t>0||D!==0)&&(f.push(A,B,O),w+=3),(e>0||D!==r-1)&&(f.push(B,N,O),w+=3)}c.addGroup(_,w,0),_+=w}function R(y){let L=m,w=new Vt,p=new $,S=0,D=y===!0?t:e,A=y===!0?1:-1;for(let N=1;N<=s;N++)v.push(0,g*A,0),d.push(0,A,0),u.push(.5,.5),m++;let B=m;for(let N=0;N<=s;N++){let I=N/s*l+a,G=Math.cos(I),U=Math.sin(I);p.x=D*U,p.y=g*A,p.z=D*G,v.push(p.x,p.y,p.z),d.push(0,A,0),w.x=G*.5+.5,w.y=U*.5*A+.5,u.push(w.x,w.y),m++}for(let N=0;N<s;N++){let O=L+N,I=B+N;y===!0?f.push(I,I+1,O):f.push(I+1,I,O),S+=3}c.addGroup(_,S,y===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Za=class i extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let R=new $,y=new $,L=new $;for(let w=0;w<e.length;w+=3)u(e[w+0],R),u(e[w+1],y),u(e[w+2],L),l(R,y,L,M)}function l(M,R,y,L){let w=L+1,p=[];for(let S=0;S<=w;S++){p[S]=[];let D=M.clone().lerp(y,S/w),A=R.clone().lerp(y,S/w),B=w-S;for(let N=0;N<=B;N++)N===0&&S===w?p[S][N]=D:p[S][N]=D.clone().lerp(A,N/B)}for(let S=0;S<w;S++)for(let D=0;D<2*(w-S)-1;D++){let A=Math.floor(D/2);D%2===0?(d(p[S][A+1]),d(p[S+1][A]),d(p[S][A])):(d(p[S][A+1]),d(p[S+1][A+1]),d(p[S+1][A]))}}function c(M){let R=new $;for(let y=0;y<r.length;y+=3)R.x=r[y+0],R.y=r[y+1],R.z=r[y+2],R.normalize().multiplyScalar(M),r[y+0]=R.x,r[y+1]=R.y,r[y+2]=R.z}function f(){let M=new $;for(let R=0;R<r.length;R+=3){M.x=r[R+0],M.y=r[R+1],M.z=r[R+2];let y=g(M)/2/Math.PI+.5,L=_(M)/Math.PI+.5;o.push(y,1-L)}m(),v()}function v(){for(let M=0;M<o.length;M+=6){let R=o[M+0],y=o[M+2],L=o[M+4],w=Math.max(R,y,L),p=Math.min(R,y,L);w>.9&&p<.1&&(R<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,R){let y=M*3;R.x=t[y+0],R.y=t[y+1],R.z=t[y+2]}function m(){let M=new $,R=new $,y=new $,L=new $,w=new Vt,p=new Vt,S=new Vt;for(let D=0,A=0;D<r.length;D+=9,A+=6){M.set(r[D+0],r[D+1],r[D+2]),R.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),w.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),L.copy(M).add(R).add(y).divideScalar(3);let B=g(L);b(w,A+0,M,B),b(p,A+2,R,B),b(S,A+4,y,B)}}function b(M,R,y,L){L<0&&M.x===1&&(o[R]=M.x-1),y.x===0&&y.z===0&&(o[R]=L/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Vt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],o=[],a=new $,l=new ke;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),v=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),v<=c&&(c=v,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ae(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ae(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),v=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*f-u*v+this.aX,c=d*v+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ja=class extends dr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,v){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+v)+(l-a)/v;d*=f,u*=f,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Tf=new $,Ef=new $,sh=new Hh,rh=new Hh,oh=new Hh,Ka=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Ef.subVectors(s[0],s[1]).add(s[0]),c=Ef);let v=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Tf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Tf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(v),u),b=Math.pow(v.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),sh.initNonuniformCatmullRom(c.x,v.x,d.x,f.x,m,b,g),rh.initNonuniformCatmullRom(c.y,v.y,d.y,f.y,m,b,g),oh.initNonuniformCatmullRom(c.z,v.z,d.z,f.z,m,b,g)}else this.curveType==="catmullrom"&&(sh.initCatmullRom(c.x,v.x,d.x,f.x,this.tension),rh.initCatmullRom(c.y,v.y,d.y,f.y,this.tension),oh.initCatmullRom(c.z,v.z,d.z,f.z,this.tension));return n.set(sh.calc(l),rh.calc(l),oh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function vm(i,t){let e=1-i;return e*e*t}function _m(i,t){return 2*(1-i)*i*t}function ym(i,t){return i*i*t}function Yr(i,t,e,n){return vm(i,t)+_m(i,e)+ym(i,n)}function Mm(i,t){let e=1-i;return e*e*e*t}function Sm(i,t){let e=1-i;return 3*e*e*i*t}function bm(i,t){return 3*(1-i)*i*i*t}function wm(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return Mm(i,t)+Sm(i,e)+bm(i,n)+wm(i,s)}var uo=class extends Bn{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$a=class extends Bn{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y),Zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends Bn{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Bn{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Bn{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends Bn{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y),Yr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],v=s[o>s.length-3?s.length-1:o+2];return n.set(Cf(a,l.x,c.x,f.x,v.x),Cf(a,l.y,c.y,f.y,v.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}},Rf=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Ka,CubicBezierCurve:uo,CubicBezierCurve3:$a,EllipseCurve:dr,LineCurve:fo,LineCurve3:ja,QuadraticBezierCurve:po,QuadraticBezierCurve3:Qa,SplineCurve:mo}),tl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Rf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},go=class extends tl{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fo(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new po(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new uo(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s),new Vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new dr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let v=c.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rs=class extends go{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}};function Am(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_d(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Pm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let f=a,v=l;for(let d=e;d<s;d+=e){let u=i[d],m=i[d+1];u<a&&(a=u),m<l&&(l=m),u>f&&(f=u),m>v&&(v=m)}c=Math.max(f-a,v-l),c=c!==0?32767/c:0}return xo(r,o,e,a,l,c,0),o}function _d(i,t,e,n,s){let r;if(s===Gm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Pf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Pf(o/n|0,i[o],i[o+1],r);return r&&pr(r,r.next)&&(_o(r),r=r.next),r}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Um(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Em(i,n,s,r):Tm(i)){t.push(l.i,i.i,c.i),_o(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Cm(Ps(i),t),xo(i,t,e,n,s,r,2)):o===2&&Rm(i,t,e,n,s,r):xo(Ps(i),t,e,n,s,r,1);break}}}function Tm(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),v=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=d&&m.y>=v&&m.y<=u&&qr(s,a,r,l,o,c,m.x,m.y)&&Ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Em(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,v=r.y,d=o.y,u=Math.min(a,l,c),m=Math.min(f,v,d),b=Math.max(a,l,c),g=Math.max(f,v,d),_=uh(u,m,t,e,n),M=uh(b,g,t,e,n),R=i.prevZ,y=i.nextZ;for(;R&&R.z>=_&&y&&y.z<=M;){if(R.x>=u&&R.x<=b&&R.y>=m&&R.y<=g&&R!==s&&R!==o&&qr(a,f,l,v,c,d,R.x,R.y)&&Ke(R.prev,R,R.next)>=0||(R=R.prevZ,y.x>=u&&y.x<=b&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&qr(a,f,l,v,c,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;R&&R.z>=_;){if(R.x>=u&&R.x<=b&&R.y>=m&&R.y<=g&&R!==s&&R!==o&&qr(a,f,l,v,c,d,R.x,R.y)&&Ke(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;y&&y.z<=M;){if(y.x>=u&&y.x<=b&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&qr(a,f,l,v,c,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!pr(n,s)&&Md(n,e,e.next,s)&&vo(n,s)&&vo(s,n)&&(t.push(n.i,e.i,s.i),_o(e),_o(e.next),e=i=s),e=e.next}while(e!==i);return Ps(e)}function Rm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bm(o,a)){let l=Sd(o,a);o=Ps(o,o.next),l=Ps(l,l.next),xo(o,t,e,n,s,r,0),xo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=_d(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Om(c))}s.sort(Im);for(let r=0;r<s.length;r++)e=Lm(s[r],e);return e}function Im(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Lm(i,t){let e=Nm(i,t);if(!e)return t;let n=Sd(e,i);return Ps(n,n.next),Ps(e,e.next)}function Nm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(pr(i,e))return e;do{if(pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let v=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(v<=n&&v>r&&(r=v,o=e.x<e.next.x?e:e.next,v===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&yd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let v=Math.abs(s-e.y)/(n-e.x);vo(e,i)&&(v<f||v===f&&(e.x>o.x||e.x===o.x&&Dm(o,e)))&&(o=e,f=v)}e=e.next}while(e!==a);return o}function Dm(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function Um(i,t,e,n){let s=i;do s.z===0&&(s.z=uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fm(s)}function Fm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Om(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&yd(i,t,e,n,s,r,o,a)}function Bm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zm(i,t)&&(vo(i,t)&&vo(t,i)&&km(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||pr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pr(i,t){return i.x===t.x&&i.y===t.y}function Md(i,t,e,n){let s=wa(Ke(i,t,e)),r=wa(Ke(i,t,n)),o=wa(Ke(e,n,i)),a=wa(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&ba(i,e,t)||r===0&&ba(i,n,t)||o===0&&ba(e,i,n)||a===0&&ba(e,t,n))}function ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wa(i){return i>0?1:i<0?-1:0}function zm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Md(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vo(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function km(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sd(i,t){let e=fh(i.i,i.x,i.y),n=fh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pf(i,t,e,n){let s=fh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var dh=class{static triangulate(t,e,n=2){return Am(t,e,n)}},lr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];If(t),Lf(n,t);let o=t.length;e.forEach(If);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Lf(n,e[l]);let a=dh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function If(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Is=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ai=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,v=t/a,d=e/l,u=[],m=[],b=[],g=[];for(let _=0;_<f;_++){let M=_*d-o;for(let R=0;R<c;R++){let y=R*v-r;m.push(y,-M,0),b.push(0,0,1),g.push(R/a),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<a;M++){let R=M+c*_,y=M+c*(_+1),L=M+1+c*(_+1),w=M+1+c*_;u.push(R,y,w),u.push(y,L,w)}this.setIndex(u),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(b,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mr=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],v=t,d=(e-t)/s,u=new $,m=new Vt;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){let _=r+g/n*o;u.x=v*Math.cos(_),u.y=v*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,f.push(m.x,m.y)}v+=d}for(let b=0;b<s;b++){let g=b*(n+1);for(let _=0;_<n;_++){let M=_+g,R=M,y=M+n+1,L=M+n+2,w=M+1;a.push(R,y,w),a.push(y,L,w)}}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gr=class i extends Ge{constructor(t=new Rs([new Vt(0,.5),new Vt(-.5,-.5),new Vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(o,2));function c(f){let v=s.length/3,d=f.extractPoints(e),u=d.shape,m=d.holes;lr.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,_=m.length;g<_;g++){let M=m[g];lr.isClockWise(M)===!0&&(m[g]=M.reverse())}let b=lr.triangulateShape(u,m);for(let g=0,_=m.length;g<_;g++){let M=m[g];u=u.concat(M)}for(let g=0,_=u.length;g<_;g++){let M=u[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,_=b.length;g<_;g++){let M=b[g],R=M[0]+v,y=M[1]+v,L=M[2]+v;n.push(R,y,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Vm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var os=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],v=new $,d=new $,u=[],m=[],b=[],g=[];for(let _=0;_<=n;_++){let M=[],R=_/n,y=o+R*a,L=t*Math.cos(y),w=Math.sqrt(t*t-L*L),p=0;_===0&&o===0?p=.5/e:_===n&&l===Math.PI&&(p=-.5/e);for(let S=0;S<=e;S++){let D=S/e,A=s+D*r;v.x=-w*Math.cos(A),v.y=L,v.z=w*Math.sin(A),m.push(v.x,v.y,v.z),d.copy(v).normalize(),b.push(d.x,d.y,d.z),g.push(D+p,1-R),M.push(c++)}f.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let R=f[_][M+1],y=f[_][M],L=f[_+1][M],w=f[_+1][M+1];(_!==0||o>0)&&u.push(R,y,w),(_!==n-1||l<Math.PI)&&u.push(y,L,w)}this.setIndex(u),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(b,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nf(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Nf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var bd={clone:Ds,merge:An},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},el=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nl=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:r=t,a=2*e-n;break;case hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:o=t,l=2*n-e;break;case hh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,v=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),b=m*m,g=b*m,_=-d*g+2*d*b-d*m,M=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,R=(-1-u)*g+(1.5+u)*b+.5*m,y=u*g-u*b;for(let L=0;L!==a;++L)r[L]=_*o[f+L]+M*o[c+L]+R*o[l+L]+y*o[v+L];return r}},rl=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),v=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*v+o[l+d]*f;return r}},ol=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends as{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,v=this.outTangents;if(!f||!v){let m=(n-e)/(s-e),b=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*b+o[l+g]*m;return r}let d=a*2,u=t-1;for(let m=0;m!==a;++m){let b=o[c+m],g=o[l+m],_=u*d+m*2,M=v[_],R=v[_+1],y=t*d+m*2,L=f[y],w=f[y+1],p=Ym(n,e,M,L,s);r[m]=wd(p,b,R,w,g)}return r}};function wd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ym(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=wd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=qm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Aa(t.settings)&&(n.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Aa(this.settings)&&(Df(this.settings.inTangents,t),Df(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Aa(this.settings)&&(Uf(this.settings.inTangents,t),Uf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){le("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let v=a*n,d=v-n,u=v+n;for(let m=0;m!==n;++m){let b=e[v+m];if(b!==e[d+m]||b!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let v=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[v+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Df(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ba;var ls=class extends zn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Jr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)Mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},yo=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends zn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Jr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="vector";var fl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,v){return c.push(f,v),this},this.removeHandler=function(f){let v=c.indexOf(f);return v!==-1&&c.splice(v,2),this},this.getHandler=function(f){for(let v=0,d=c.length;v<d;v+=2){let u=c[v],m=c[v+1];if(u.global&&(u.lastIndex=0),u.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new fl,dl=class{constructor(t){this.manager=t!==void 0?t:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=new $,Ea=new Mi,gi=new $,Mo=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ta,Ea,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ta,Ea,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new $,Ff=new Vt,Of=new Vt,Pn=class extends Mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Ff,Of),e.subVectors(Of,Ff)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vi=class extends Mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var rr=-90,or=1,xr=class extends On{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new Pn(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new Pn(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new Pn(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new Pn(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new Pn(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,v=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(v,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pl=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xh="\\[\\]\\.:\\/",Zm=new RegExp("["+Xh+"]","g"),qh="[^"+Xh+"]",Jm="[^"+Xh.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",qh),$m=/(WCOD+)?/.source.replace("WCOD",Jm),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),t0=new RegExp("^"+Km+$m+jm+Qm+"$"),e0=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],ph=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(t){let e=t0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(e.objectIndex)||Ca.includes(s)||Ca.includes(r)){le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=ph;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);var jh=class jh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};jh.prototype.isMatrix2=!0;var mh=jh;function Yh(i,t,e,n){let s=n0(n);switch(e){case Dh:return i*t;case yl:return i*t/s.components*s.byteLength;case Ml:return i*t/s.components*s.byteLength;case us:return i*t*2/s.components*s.byteLength;case Sl:return i*t*2/s.components*s.byteLength;case Uh:return i*t*3/s.components*s.byteLength;case hi:return i*t*4/s.components*s.byteLength;case bl:return i*t*4/s.components*s.byteLength;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case El:return Math.max(i,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Cl:case Rl:case Il:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Lo:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case No:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n0(i){switch(i){case kn:case Ph:return{byteLength:1,components:1};case Sr:case Ih:case Vn:return{byteLength:2,components:1};case vl:case _l:return{byteLength:2,components:4};case ci:case xl:case Gn:return{byteLength:4,components:1};case Lh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function s0(i){let t=new WeakMap;function e(l,c){let f=l.array,v=l.usage,d=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,v),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let v=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,v);else{d.sort(s);let u=0;for(let m=1;m<d.length;m++){let b=d[u],g=d[m];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++u,d[u]=g)}d.length=u+1;for(let m=0,b=d.length;m<b;m++){let g=d[m];i.bufferSubData(f,g.start*v.BYTES_PER_ELEMENT,v,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let v=t.get(l);(!v||v.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,R0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ANISOTROPY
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eg=`PhysicalMaterial material;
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
#endif`,ng=`uniform sampler2D dfgLUT;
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
}`,ig=`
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rx=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform float backgroundBlurriness;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`#include <common>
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
}`,ux=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,dx=`#define DISTANCE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`uniform float scale;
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#define LAMBERT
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,bx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Ix=`#define TOON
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
}`,Lx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,Fx=`uniform float rotation;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:r0,alphahash_pars_fragment:o0,alphamap_fragment:a0,alphamap_pars_fragment:l0,alphatest_fragment:c0,alphatest_pars_fragment:h0,aomap_fragment:u0,aomap_pars_fragment:f0,batching_pars_vertex:d0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:x0,iridescence_fragment:v0,bumpmap_pars_fragment:_0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:b0,color_fragment:w0,color_pars_fragment:A0,color_pars_vertex:T0,color_vertex:E0,common:C0,defaultnormal_vertex:R0,displacementmap_pars_vertex:P0,displacementmap_vertex:I0,emissivemap_fragment:L0,emissivemap_pars_fragment:N0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:F0,envmap_common_pars_fragment:O0,envmap_pars_fragment:B0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:K0,envmap_vertex:k0,fog_vertex:G0,fog_pars_vertex:V0,fog_fragment:H0,fog_pars_fragment:W0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:q0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:Z0,lights_pars_begin:J0,lights_toon_fragment:$0,lights_toon_pars_fragment:j0,lights_phong_fragment:Q0,lights_phong_pars_fragment:tg,lights_physical_fragment:eg,lights_physical_pars_fragment:ng,lights_fragment_begin:ig,lights_fragment_maps:sg,lights_fragment_end:rg,lightprobes_pars_fragment:og,logdepthbuf_fragment:ag,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:hg,map_fragment:ug,map_pars_fragment:fg,map_particle_fragment:dg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:xg,morphcolor_vertex:vg,morphnormal_vertex:_g,morphtarget_pars_vertex:yg,morphtarget_vertex:Mg,normal_fragment_begin:Sg,normal_fragment_maps:bg,normal_pars_fragment:wg,normal_pars_vertex:Ag,normal_vertex:Tg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Ig,opaque_fragment:Lg,packing:Ng,premultiplied_alpha_fragment:Dg,project_vertex:Ug,dithering_fragment:Fg,dithering_pars_fragment:Og,roughnessmap_fragment:Bg,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Hg,skinbase_vertex:Wg,skinning_pars_vertex:Xg,skinning_vertex:qg,skinnormal_vertex:Yg,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:Kg,tonemapping_pars_fragment:$g,transmission_fragment:jg,transmission_pars_fragment:Qg,uv_pars_fragment:tx,uv_pars_vertex:ex,uv_vertex:nx,worldpos_vertex:ix,background_vert:sx,background_frag:rx,backgroundCube_vert:ox,backgroundCube_frag:ax,cube_vert:lx,cube_frag:cx,depth_vert:hx,depth_frag:ux,distance_vert:fx,distance_frag:dx,equirect_vert:px,equirect_frag:mx,linedashed_vert:gx,linedashed_frag:xx,meshbasic_vert:vx,meshbasic_frag:_x,meshlambert_vert:yx,meshlambert_frag:Mx,meshmatcap_vert:Sx,meshmatcap_frag:bx,meshnormal_vert:wx,meshnormal_frag:Ax,meshphong_vert:Tx,meshphong_frag:Ex,meshphysical_vert:Cx,meshphysical_frag:Rx,meshtoon_vert:Px,meshtoon_frag:Ix,points_vert:Lx,points_frag:Nx,shadow_vert:Dx,shadow_frag:Ux,sprite_vert:Fx,sprite_frag:Ox},Fo=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Jn});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===li&&(e.minFilter=je),new xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new ce(new Ce(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Hi||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(i,t,e){return new Fo(i,{minFilter:li,generateMipmaps:t,type:Vn,colorSpace:Es,depthBuffer:e})}function Ar(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:xn,blending:Jn,depthTest:!1,depthWrite:!1})}function Td(i){return Ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(i){return Ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bx=256,Cd=256,zx=512,eu=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(tc(6/r),16),Bx),a=Math.min(2*o,Cd),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=sc(o,!1,!1),n.texture.minFilter=je);let v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=kx());let d=this._blurMaterial.uniforms;return d.envMap.value=v.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(v.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hi||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tc(s),Cd),zx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function kx(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Ei={basic:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:An([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:An([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new xe(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:An([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:An([zt.points,zt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:An([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:An([zt.common,zt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:An([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:An([zt.sprite,zt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:An([zt.common,zt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:An([zt.lights,zt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Ei.physical={uniforms:An([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var ec={r:0,b:0,g:0},Gx=new ke,Zd=new me;Zd.set(-1,0,0,0,1,0,0,0,1);function Vx(i,t,e,n,s,r){let o=new xe(0),a=s===!0?0:1,l,c,f=null,v=0,d=null,u=new WeakMap,m=null;function b(L){let w=L.isScene===!0?L.background:null;if(w&&w.isTexture){let p=w.mapping;(p===Hi||p===hs||p===To||p===Eo)&&L.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(L):w=t.get(w)}return w}function g(L){let w=L.background,p=u.get(L);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(L,p));let S=L.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==S){let D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new eu(i)),p.renderTarget=m.fromTexture(w,S,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function _(L){let w=!1,p=b(L);p===null?R(o,a):p&&p.isColor&&(R(p,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(L,w){let p=b(w);p&&p.isCubeTexture?(c===void 0&&(c=new ce(new Ce(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Ds(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zd),c.material.toneMapped=we.getTransfer(p.colorSpace)!==De,(f!==p||v!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=p,v=p.version,d=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ce(new ai(2,2),new Ne({name:"BackgroundMaterial",uniforms:Ds(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=we.getTransfer(p.colorSpace)!==De,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||v!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=p,v=p.version,d=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function R(L,w){L.getRGB(ec,Wh(i)),e.buffers.color.setClear(ec.r,ec.g,ec.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(L,w=1){o.set(L),a=w,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(L){a=L,R(o,a)},render:_,addToRenderList:M,dispose:y}}function Hx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(B,N,O,I,G){let U=!1,T=v(B,I,O,N);r!==T&&(r=T,c(r.object)),U=u(B,I,O,G),U&&m(B,I,O,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(B,N,O,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function f(B){return i.deleteVertexArray(B)}function v(B,N,O,I){let G=I.wireframe===!0,U=n[N.id];U===void 0&&(U={},n[N.id]=U);let T=B.isInstancedMesh===!0?B.id:0,F=U[T];F===void 0&&(F={},U[T]=F);let k=F[O.id];k===void 0&&(k={},F[O.id]=k);let W=k[G];return W===void 0&&(W=d(l()),k[G]=W),W}function d(B){let N=[],O=[],I=[];for(let G=0;G<e;G++)N[G]=0,O[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:I,object:B,attributes:{},index:null}}function u(B,N,O,I){let G=r.attributes,U=N.attributes,T=0,F=O.getAttributes();for(let k in F)if(F[k].location>=0){let X=G[k],pt=U[k];if(pt===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(pt=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(pt=B.instanceColor)),X===void 0||X.attribute!==pt||pt&&X.data!==pt.data)return!0;T++}return r.attributesNum!==T||r.index!==I}function m(B,N,O,I){let G={},U=N.attributes,T=0,F=O.getAttributes();for(let k in F)if(F[k].location>=0){let X=U[k];X===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(X=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(X=B.instanceColor));let pt={};pt.attribute=X,X&&X.data&&(pt.data=X.data),G[k]=pt,T++}r.attributes=G,r.attributesNum=T,r.index=I}function b(){let B=r.newAttributes;for(let N=0,O=B.length;N<O;N++)B[N]=0}function g(B){_(B,0)}function _(B,N){let O=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;O[B]=1,I[B]===0&&(i.enableVertexAttribArray(B),I[B]=1),G[B]!==N&&(i.vertexAttribDivisor(B,N),G[B]=N)}function M(){let B=r.newAttributes,N=r.enabledAttributes;for(let O=0,I=N.length;O<I;O++)N[O]!==B[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function R(B,N,O,I,G,U,T){T===!0?i.vertexAttribIPointer(B,N,O,G,U):i.vertexAttribPointer(B,N,O,I,G,U)}function y(B,N,O,I){b();let G=I.attributes,U=O.getAttributes(),T=N.defaultAttributeValues;for(let F in U){let k=U[F];if(k.location>=0){let W=G[F];if(W===void 0&&(F==="instanceMatrix"&&B.instanceMatrix&&(W=B.instanceMatrix),F==="instanceColor"&&B.instanceColor&&(W=B.instanceColor)),W!==void 0){let X=W.normalized,pt=W.itemSize,h=t.get(W);if(h===void 0)continue;let tt=h.buffer,ht=h.type,ot=h.bytesPerElement,mt=ht===i.INT||ht===i.UNSIGNED_INT||W.gpuType===xl;if(W.isInterleavedBufferAttribute){let Mt=W.data,Ft=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,oe=W.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Rt=0;Rt<k.locationSize;Rt++)_(k.location+Rt,Mt.meshPerAttribute);B.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Rt=0;Rt<k.locationSize;Rt++)g(k.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Rt=0;Rt<k.locationSize;Rt++)R(k.location+Rt,pt/k.locationSize,ht,X,Ft*ot,(oe+pt/k.locationSize*Rt)*ot,mt)}else{if(W.isInstancedBufferAttribute){for(let Mt=0;Mt<k.locationSize;Mt++)_(k.location+Mt,W.meshPerAttribute);B.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Mt=0;Mt<k.locationSize;Mt++)g(k.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Mt=0;Mt<k.locationSize;Mt++)R(k.location+Mt,pt/k.locationSize,ht,X,pt*ot,pt/k.locationSize*Mt*ot,mt)}}else if(T!==void 0){let X=T[F];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(k.location,X);break;case 3:i.vertexAttrib3fv(k.location,X);break;case 4:i.vertexAttrib4fv(k.location,X);break;default:i.vertexAttrib1fv(k.location,X)}}}}M()}function L(){D();for(let B in n){let N=n[B];for(let O in N){let I=N[O];for(let G in I){let U=I[G];for(let T in U)f(U[T].object),delete U[T];delete I[G]}}delete n[B]}}function w(B){if(n[B.id]===void 0)return;let N=n[B.id];for(let O in N){let I=N[O];for(let G in I){let U=I[G];for(let T in U)f(U[T].object),delete U[T];delete I[G]}}delete n[B.id]}function p(B){for(let N in n){let O=n[N];for(let I in O){let G=O[I];if(G[B.id]===void 0)continue;let U=G[B.id];for(let T in U)f(U[T].object),delete U[T];delete G[B.id]}}}function S(B){for(let N in n){let O=n[N],I=B.isInstancedMesh===!0?B.id:0,G=O[I];if(G!==void 0){for(let U in G){let T=G[U];for(let F in T)f(T[F].object),delete T[F];delete G[U]}delete O[I],Object.keys(O).length===0&&delete n[N]}}}function D(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:g,disableUnusedAttributes:M}}function Wx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let u=0;u<f;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==hi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let S=p===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==kn&&p!==Gn&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(se("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:v,maxTextures:u,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:y,maxSamples:L,samples:w}}function qx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,d){let u=v.length!==0||d||n!==0||s;return s=d,n=v.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,d){e=f(v,d,0)},this.setState=function(v,d,u){let m=v.clippingPlanes,b=v.clipIntersection,g=v.clipShadows,_=i.get(v);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let M=r?0:n,R=M*4,y=_.clippingState||null;l.value=y,y=f(m,d,R,u);for(let L=0;L!==R;++L)y[L]=e[L];_.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(v,d,u,m){let b=v!==null?v.length:0,g=null;if(b!==0){if(g=l.value,m!==!0||g===null){let _=u+b*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<_)&&(g=new Float32Array(_));for(let R=0,y=u;R!==b;++R,y+=4)o.copy(v[R]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}var Rd=256,Yx=3,Zx=20,Jd=256,Kd=16,Jx=3,Kx=new $,$x=new xe,rc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Kx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let v=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor($x));let g=new xr(n,s,f);return g.position.copy(a),g.update(l,t),l.autoClear=v,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=b,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rd,tc(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===hs?this._setSize(t.image.length===0?Rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-Yx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jx(),this._integrationMaterial=Qx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Jx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Jd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function jx(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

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
	`)}function Qx(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function tv(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zx}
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
	`)}function ev(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===To||u===Eo)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let b=new Fo(m.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===To||u===Eo,b=u===Hi||u===hs;if(m||b){let g=e.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new rc(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return m&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new rc(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function a(d,u){return u===To?d.mapping=Hi:u===Eo&&(d.mapping=hs),d}function l(d){let u=0,m=6;for(let b=0;b<m;b++)d[b]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(d){let u=d.target;u.removeEventListener("dispose",f);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function nv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function iv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let b=r.get(m);b&&(t.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function f(m){let b=m.attributes;for(let g in b)t.update(b[g],i.ARRAY_BUFFER)}function v(m){let b=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let M=b!==null?b.count:g.count-1,R=g.count>=65535?io:no,y=new R(Math.ceil(M/3)*6,1),L=y.array;if(b!==null){let p=b.array;_=b.version;for(let S=0,D=0;S<M;S+=3){let A=p[S+0],B=p[S+1],N=p[S+2];L[D++]=A,L[D++]=B,L[D++]=B,L[D++]=N,L[D++]=N,L[D++]=A}}else{_=g.version;for(let p=0,S=0;p<M;p+=3){let D=p+0,A=p+1,B=p+2;L[S++]=D,L[S++]=A,L[S++]=A,L[S++]=B,L[S++]=B,L[S++]=D}}y.version=_;let w=r.get(m);w&&t.remove(w),r.set(m,y)}function d(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&v(m)}else v(m);return r.get(m)}function u(){for(let m in s){let b=s[m].deref();b!==void 0&&l(b)}}return{get:c,update:f,getWireframeAttribute:d,dispose:u}}function sv(i,t,e){let n;function s(v){n=v}let r,o;function a(v){r=v.type,o=v.bytesPerElement}function l(v,d){i.drawElements(n,d,r,v*o),e.update(d,n,1)}function c(v,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,v*o,u),e.update(d,n,u))}function f(v,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,v,0,u);let b=0;for(let g=0;g<u;g++)b+=d[g];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function rv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:le("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ov(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,v=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==v){let D=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],R=0;u===!0&&(R=1),m===!0&&(R=2),b===!0&&(R=3);let y=a.attributes.position.count*R,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*L*4*v),p=new Qr(w,y,L,v);p.type=Gn,p.needsUpdate=!0;let S=R*4;for(let A=0;A<v;A++){let B=g[A],N=_[A],O=M[A],I=y*L*4*A;for(let G=0;G<B.count;G++){let U=G*S;u===!0&&(s.fromBufferAttribute(B,G),w[I+U+0]=s.x,w[I+U+1]=s.y,w[I+U+2]=s.z,w[I+U+3]=0),m===!0&&(s.fromBufferAttribute(N,G),w[I+U+4]=s.x,w[I+U+5]=s.y,w[I+U+6]=s.z,w[I+U+7]=0),b===!0&&(s.fromBufferAttribute(O,G),w[I+U+8]=s.x,w[I+U+9]=s.y,w[I+U+10]=s.z,w[I+U+11]=O.itemSize===4?s.w:1)}}d={count:v,texture:p,size:new Vt(y,L)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let b=0;b<c.length;b++)u+=c[b];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function av(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,v=c.geometry,d=t.get(c,v);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var lv={[Mh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[wh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Eh]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function cv(i,t,e,n,s,r){let o=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new Ge;f.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Le([0,2,0,0,2,0],2));let v=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ce(f,v),u=new Vi(-1,1,1,-1,0,1),m=null,b=null,g=!1,_,M=null,R=[],y=!1,L=performance.now();this.setSize=function(w,p){o.setSize(w,p),a!==null&&a.setSize(w,p),l!==null&&l.setSize(w,p);for(let S=0;S<R.length;S++){let D=R[S];D.setSize&&D.setSize(w,p)}},this.setEffects=function(w){R=w,y=R.length>0&&R[0].isRenderPass===!0;let p=o.width,S=o.height;R.length>0&&a===null&&(a=new gn(p,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(p,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&R.some(A=>A.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Gi(p,S),r===!0&&(c.format=Ai,c.type=Ns)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let A=0;A<R.length;A++){let B=R[A];B.setSize&&B.setSize(p,S),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(w,p){if(g||w.toneMapping===wi&&R.length===0)return!1;if(M=p,p!==null){let S=p.width,D=p.height;(o.width!==S||o.height!==D)&&this.setSize(S,D)}return y===!1&&w.setRenderTarget(o),_=w.toneMapping,w.toneMapping=wi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=_,g=!0;let p=performance.now(),S=(p-L)/1e3;L=p;let D=o,A=a;for(let B=0;B<R.length;B++){let N=R[B];N.enabled!==!1&&(N.render(w,A,D,S),N.needsSwap!==!1&&(D=A,A=A===a?l:a))}if(m!==w.outputColorSpace||b!==w.toneMapping){m=w.outputColorSpace,b=w.toneMapping,v.defines={},we.getTransfer(m)===De&&(v.defines.SRGB_TRANSFER="");let B=lv[b];B&&(v.defines[B]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(M),w.render(d,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),v.dispose()}}var $d=new mn,jd=new Gi(1,1),Qd=new co(1),tp=new Qr,ep=new Va,np=new ao,Pd=[],Id=[],Ld=new Float32Array(16),Nd=new Float32Array(9),Dd=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pd[s];if(r===void 0&&(r=new Float32Array(s),Pd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=Id[t];e===void 0&&(e=new Int32Array(t),Id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Dd.set(n),i.uniformMatrix2fv(this.addr,!1,Dd),hn(e,n)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Nd.set(n),i.uniformMatrix3fv(this.addr,!1,Nd),hn(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Ld.set(n),i.uniformMatrix4fv(this.addr,!1,Ld),hn(e,n)}}function xv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function Mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function lc(i){return i.version===0&&(i.compareFunction=zh,i.needsUpdate=!0),i}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(jd):r=$d,e.setTexture2D(t||r,s)}function Tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ep,s)}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(Qd):r=np,e.setTextureCube(t||r,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tp,s)}function Rv(i){switch(i){case 5126:return hv;case 35664:return uv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return vv;case 35668:case 35672:return _v;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return Sv;case 36295:return bv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(i,t){i.uniform1fv(this.addr,t)}function Iv(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Lv(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function Nv(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function Dv(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Uv(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fv(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ov(i,t){i.uniform1iv(this.addr,t)}function Bv(i,t){i.uniform2iv(this.addr,t)}function zv(i,t){i.uniform3iv(this.addr,t)}function kv(i,t){i.uniform4iv(this.addr,t)}function Gv(i,t){i.uniform1uiv(this.addr,t)}function Vv(i,t){i.uniform2uiv(this.addr,t)}function Hv(i,t){i.uniform3uiv(this.addr,t)}function Wv(i,t){i.uniform4uiv(this.addr,t)}function Xv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=lc(jd):o=$d;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function qv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ep,r[o])}function Yv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lc(Qd):o=np;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Zv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tp,r[o])}function Jv(i){switch(i){case 5126:return Pv;case 35664:return Iv;case 35665:return Lv;case 35666:return Nv;case 35674:return Dv;case 35675:return Uv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return zv;case 35669:case 35673:return kv;case 5125:return Gv;case 36294:return Vv;case 36295:return Hv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}var nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rv(e.type)}},iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jv(e.type)}},su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function Ud(i,t){i.seq.push(t),i.map[t.id]=t}function Kv(i,t,e){let n=i.name,s=n.length;for(Qh.lastIndex=0;;){let r=Qh.exec(n),o=Qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ud(e,c===void 0?new nu(a,i,t):new iu(a,i,t));break}else{let v=e.map[a];v===void 0&&(v=new su(a),Ud(e,v)),e=v}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Kv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $v=37297,jv=0;function Qv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Od=new me;function t_(i){we._getMatrix(Od,we.workingColorSpace,i);let t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qv(i.getShaderSource(t),a)}else return r}function e_(i,t){let e=t_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n_={[Mh]:"Linear",[Sh]:"Reinhard",[bh]:"Cineon",[wh]:"ACESFilmic",[Th]:"AgX",[Eh]:"Neutral",[Ah]:"Custom"};function i_(i,t){let e=n_[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new $;function s_(){we.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function o_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Uo(i){return i!==""}function zd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(i){return i.replace(l_,c_)}function c_(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ru(e)}var h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(i){return i.replace(h_,u_)}function u_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var f_={[So]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function d_(i){return f_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p_={[hs]:"ENVMAP_MODE_REFRACTION"};function m_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":p_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g_={[yh]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function x_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":g_[i.combine]||"ENVMAP_BLENDING_NONE"}function v_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=d_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=m_(e),v=x_(e),d=r_(e),u=o_(r),m=s.createProgram(),b,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Uo).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Uo).join(`
`),g.length>0&&(g+=`
`)):(b=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),g=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Me.tonemapping_pars_fragment:"",e.toneMapping!==wi?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,e_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=ru(o),o=zd(o,e),o=kd(o,e),a=ru(a),a=zd(a,e),a=kd(a,e),o=Gd(o),a=Gd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=_+b+o,R=_+g+a,y=Fd(s,s.VERTEX_SHADER,M),L=Fd(s,s.FRAGMENT_SHADER,R);s.attachShader(m,y),s.attachShader(m,L),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(L)||"",I=B.trim(),G=N.trim(),U=O.trim(),T=!0,F=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(T=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,L);else{let k=Bd(s,y,"vertex"),W=Bd(s,L,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+k+`
`+W)}else I!==""?se("WebGLProgram: Program Info Log:",I):(G===""||U==="")&&(F=!1);F&&(A.diagnostics={runnable:T,programLog:I,vertexShader:{log:G,prefix:b},fragmentShader:{log:U,prefix:g}})}s.deleteShader(y),s.deleteShader(L),p=new wr(s,m),S=a_(s,m)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,$v)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=L,this}var __=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new au(t),e.set(t,n)),n}},au=class{constructor(t){this.id=__++,this.code=t,this.usedTimes=0}};function y_(i){return i===us||i===Lo||i===No}function M_(i,t,e,n,s,r){let o=new to,a=new ou,l=new Set,c=[],f=new Map,v=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,S,D,A,B,N){let O=A.fog,I=B.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,T=t.get(p.envMap||G,U),F=d[p.type],k=n.precision;p.precision!==null&&(k=n.getMaxPrecision(p.precision),k!==p.precision&&se("WebGLProgram.getParameters:",p.precision,"not supported, using",k,"instead."));let W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,X=W!==void 0?W.length:0,pt=0;I.morphAttributes.position!==void 0&&(pt=1),I.morphAttributes.normal!==void 0&&(pt=2),I.morphAttributes.color!==void 0&&(pt=3);let h,tt,ht,ot;if(F){let bt=Ei[F];h=bt.vertexShader,tt=bt.fragmentShader}else{h=p.vertexShader,tt=p.fragmentShader;let bt=a.getVertexShaderStage(p),fe=a.getFragmentShaderStage(p);a.update(p,bt,fe),ht=bt.id,ot=fe.id}let mt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ft=B.isInstancedMesh===!0,oe=B.isBatchedMesh===!0,Rt=!!p.map,Qt=!!p.matcap,de=!!T,Wt=de&&T.isPMREMTexture===!0,Se=!!p.aoMap,_e=!!p.lightMap,Ve=!!p.bumpMap&&p.wireframe===!1,Te=!!p.normalMap,fn=!!p.displacementMap,ln=!!p.emissiveMap,_n=!!p.metalnessMap,Tn=!!p.roughnessMap,Re=p.anisotropy>0,J=p.clearcoat>0,yn=p.diffuseRoughness>0,Oe=p.dispersion>0,He=p.retroreflectivity>0,Et=p.iridescence>0,re=p.sheen>0,ee=p.transmission>0,pe=Re&&!!p.anisotropyMap,z=J&&!!p.clearcoatMap,E=J&&!!p.clearcoatNormalMap,nt=J&&!!p.clearcoatRoughnessMap,_t=yn&&!!p.diffuseRoughnessMap,ft=Et&&!!p.iridescenceMap,At=Et&&!!p.iridescenceThicknessMap,Tt=re&&!!p.sheenColorMap,lt=re&&!!p.sheenRoughnessMap,ct=!!p.specularMap,Ct=!!p.specularColorMap,Xt=!!p.specularIntensityMap,V=ee&&!!p.transmissionMap,at=ee&&!!p.thicknessMap,vt=!!p.gradientMap,wt=!!p.alphaMap,Lt=p.alphaTest>0,Dt=!!p.alphaHash,ne=!!p.extensions,yt=wi;p.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let qt=Wt?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,Bt={shaderID:F,shaderType:p.type,shaderName:p.name,vertexShader:h,fragmentShader:tt,defines:p.defines,customVertexShaderID:ht,customFragmentShaderID:ot,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:k,batching:oe,batchingColor:oe&&B._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&B.instanceColor!==null,instancingMorph:Ft&&B.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Rt,matcap:Qt,envMap:de,envMapMode:de&&T.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?qt.length-1:null,envMapSize:Wt?qt[0].width:null,aoMap:Se,lightMap:_e,bumpMap:Ve,normalMap:Te,displacementMap:fn,emissiveMap:ln,normalMapObjectSpace:Te&&p.normalMapType===od,normalMapTangentSpace:Te&&p.normalMapType===Fh,packedNormalMap:Te&&p.normalMapType===Fh&&y_(p.normalMap.format),metalnessMap:_n,roughnessMap:Tn,anisotropy:Re,anisotropyMap:pe,clearcoat:J,clearcoatMap:z,clearcoatNormalMap:E,clearcoatRoughnessMap:nt,diffuseRoughness:yn,diffuseRoughnessMap:_t,dispersion:Oe,retroreflection:He,iridescence:Et,iridescenceMap:ft,iridescenceThicknessMap:At,sheen:re,sheenColorMap:Tt,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Ct,specularIntensityMap:Xt,transmission:ee,transmissionMap:V,thicknessMap:at,gradientMap:vt,opaque:p.transparent===!1&&p.blending===_r&&p.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:Dt,combine:p.combine,mapUv:Rt&&u(p.map.channel),aoMapUv:Se&&u(p.aoMap.channel),lightMapUv:_e&&u(p.lightMap.channel),bumpMapUv:Ve&&u(p.bumpMap.channel),normalMapUv:Te&&u(p.normalMap.channel),displacementMapUv:fn&&u(p.displacementMap.channel),emissiveMapUv:ln&&u(p.emissiveMap.channel),metalnessMapUv:_n&&u(p.metalnessMap.channel),roughnessMapUv:Tn&&u(p.roughnessMap.channel),anisotropyMapUv:pe&&u(p.anisotropyMap.channel),clearcoatMapUv:z&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:At&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:lt&&u(p.sheenRoughnessMap.channel),specularMapUv:ct&&u(p.specularMap.channel),specularColorMapUv:Ct&&u(p.specularColorMap.channel),specularIntensityMapUv:Xt&&u(p.specularIntensityMap.channel),transmissionMapUv:V&&u(p.transmissionMap.channel),thicknessMapUv:at&&u(p.thicknessMap.channel),alphaMapUv:wt&&u(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||Re),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!I.attributes.uv&&(Rt||wt),fog:!!O,useFog:p.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:pt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Rt&&p.map.isVideoTexture===!0&&we.getTransfer(p.map.colorSpace)===De,decodeVideoTextureEmissive:ln&&p.emissiveMap.isVideoTexture===!0&&we.getTransfer(p.emissiveMap.colorSpace)===De,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ye,flipSided:p.side===xn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ne&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&p.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function b(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)S.push(D),S.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(g(S,p),_(S,p)),S.push(p.customProgramCacheKey),S.join()}function g(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function _(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let S=d[p.type],D;if(S){let A=Ei[S];D=bd.clone(A.uniforms)}else D=p.uniforms;return D}function R(p,S){let D=f.get(S);return D!==void 0?++D.usedTimes:(D=new v_(i,S,p,s),c.push(D),f.set(S,D)),D}function y(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function L(p){a.remove(p)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:M,acquireProgram:R,releaseProgram:y,releaseShaderCache:L,programs:c,dispose:w}}function S_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,b,g,_){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:_},i[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=m,M.materialVariant=o(d),M.groupOrder=b,M.renderOrder=d.renderOrder,M.z=g,M.group=_),t++,M}function l(d,u,m,b,g,_,M){M.reversedDepth===!0&&(g=-g);let R=a(d,u,m,b,g,_);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):e.push(R)}function c(d,u,m,b,g,_){let M=a(d,u,m,b,g,_);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function f(d,u){e.length>1&&e.sort(d||b_),n.length>1&&n.sort(u||Hd),s.length>1&&s.sort(u||Hd)}function v(){for(let d=t,u=i.length;d<u;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:v,sort:f}}function w_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wd,i.set(n,[o])):s>=r.length?(o=new Wd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new xe};break;case"SpotLight":e={position:new $,direction:new $,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var E_=0;function C_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function R_(i){let t=new A_,e=T_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new ke,o=new ke;function a(c){let f=0,v=0,d=0,u=0,m=0,b=0,g=0,_=0,M=0,R=0,y=0,L=0,w=0,p=0,S=0,D=0;c.sort(C_);for(let B=0,N=c.length;B<N;B++){let O=c[B],I=O.color,G=O.intensity,U=O.distance,T=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===us?T=O.shadow.map.texture:T=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=I.r*G,v+=I.g*G,d+=I.b*G;else if(O.isSunLight){let F=t.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let k=O.shadow,W=e.get(O);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=T;let X=k.getViewportCount();for(let pt=0;pt<X;pt++)n.sunShadowMatrix[b+pt]=k.getMatrix(pt),n.sunShadowCascade[b+pt]=k._cascadeData[pt];b+=X,m++}n.sun[u]=F,u++}else if(O.isDirectionalLight){let F=t.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let k=O.shadow,W=e.get(O);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=T,n.directionalShadowMatrix[g]=O.shadow.matrix,L++}n.directional[g]=F,g++}else if(O.isSpotLight){let F=t.get(O);F.position.setFromMatrixPosition(O.matrixWorld),F.color.copy(I).multiplyScalar(G),F.distance=U,F.coneCos=Math.cos(O.angle),F.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),F.decay=O.decay,n.spot[M]=F;let k=O.shadow;if(O.map&&(n.spotLightMap[S]=O.map,S++,k.updateMatrices(O),O.castShadow&&D++),n.spotLightMatrix[M]=k.matrix,O.castShadow){let W=e.get(O);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=T,p++}M++}else if(O.isRectAreaLight){let F=t.get(O);F.color.copy(I).multiplyScalar(G),F.halfWidth.set(O.width*.5,0,0),F.halfHeight.set(0,O.height*.5,0),n.rectArea[R]=F,R++}else if(O.isPointLight){let F=t.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity),F.distance=O.distance,F.decay=O.decay,O.castShadow){let k=O.shadow,W=e.get(O);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=T,n.pointShadowMatrix[_]=O.shadow.matrix,w++}n.point[_]=F,_++}else if(O.isHemisphereLight){let F=t.get(O);F.skyColor.copy(O.color).multiplyScalar(G),F.groundColor.copy(O.groundColor).multiplyScalar(G),n.hemi[y]=F,y++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=v,n.ambient[2]=d;let A=n.hash;(A.sunLength!==u||A.directionalLength!==g||A.pointLength!==_||A.spotLength!==M||A.rectAreaLength!==R||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==L||A.numPointShadows!==w||A.numSpotShadows!==p||A.numSpotMaps!==S)&&(n.sun.length=u,n.directional.length=g,n.spot.length=M,n.rectArea.length=R,n.point.length=_,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,A.sunLength=u,A.directionalLength=g,A.pointLength=_,A.spotLength=M,A.rectAreaLength=R,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=L,A.numPointShadows=w,A.numSpotShadows=p,A.numSpotMaps=S,n.version=E_++)}function l(c,f){let v=0,d=0,u=0,m=0,b=0,g=0,_=f.matrixWorldInverse;for(let M=0,R=c.length;M<R;M++){let y=c[M];if(y.isSunLight){let L=n.sun[v];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(_),v++}else if(y.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),d++}else if(y.isSpotLight){let L=n.spot[m];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),m++}else if(y.isRectAreaLight){let L=n.rectArea[b];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),L.halfWidth.set(y.width*.5,0,0),L.halfHeight.set(0,y.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),b++}else if(y.isPointLight){let L=n.point[u];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(_),u++}else if(y.isHemisphereLight){let L=n.hemi[g];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(_),g++}}}return{setup:a,setupView:l,state:n}}function Xd(i){let t=new R_(i),e=[],n=[],s=[];function r(v){f.camera=v,e.length=0,n.length=0,s.length=0}function o(v){v.isLightProbeGrid?s.push(v):e.push(v)}function a(v){n.push(v)}function l(){t.setup(e),s.sort((v,d)=>v.priority-d.priority||v.id-d.id)}function c(v){t.setupView(e,v)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function P_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xd(i),t.set(s,[a])):r>=o.length?(a=new Xd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`,N_=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],D_=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],qd=new ke,Do=new $,tu=new $;function U_(i,t,e){let n=new Cs,s=new Vt,r=new Vt,o=new Ee,a=new nl,l=new il,c={},f=e.maxTextureSize,v={[bi]:xn,[xn]:bi,[Ye]:Ye},d=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:I_,fragmentShader:L_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Ge;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ce(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let _=this.type;this.render=function(w,p,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===kf&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=So);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Jn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=_!==this.type;O&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=w.length;I<G;I++){let U=w[I],T=U.shadow;if(T===void 0){se("WebGLShadowMap:",U,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let F=T.getFrameExtents();s.multiply(F),r.copy(T.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/F.x),s.x=r.x*F.x,T.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/F.y),s.y=r.y*F.y,T.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(T.camera._reversedDepth=k,T.map===null||O===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===vr){if(U.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new gn(s.x,s.y,{format:us,type:Vn,minFilter:je,magFilter:je,generateMipmaps:!1}),T.map.texture.name=U.name+".shadowMap",T.map.depthTexture=new Gi(s.x,s.y,Gn),T.map.depthTexture.name=U.name+".shadowMapDepth",T.map.depthTexture.format=_i,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=$e,T.map.depthTexture.magFilter=$e}else U.isPointLight?(T.map=new Fo(s.x),T.map.depthTexture=new co(s.x,ci)):(T.map=new gn(s.x,s.y),T.map.depthTexture=new Gi(s.x,s.y,ci)),T.map.depthTexture.name=U.name+".shadowMap",T.map.depthTexture.format=_i,this.type===So?(T.map.depthTexture.compareFunction=k?Bh:Oh,T.map.depthTexture.minFilter=je,T.map.depthTexture.magFilter=je):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=$e,T.map.depthTexture.magFilter=$e);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);let W=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();U.isPointLight!==!0&&T.updateMatrices(U,S);let X=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:S.layers;for(let pt=0;pt<W;pt++){let h=T.getCamera(pt);if(U.isPointLight){let tt=T.camera,ht=T.matrix,ot=U.distance||tt.far;ot!==tt.far&&(tt.far=ot,tt.updateProjectionMatrix()),Do.setFromMatrixPosition(U.matrixWorld),tt.position.copy(Do),tu.copy(tt.position),tu.add(N_[pt]),tt.up.copy(D_[pt]),tt.lookAt(tu),tt.updateMatrixWorld(),ht.makeTranslation(-Do.x,-Do.y,-Do.z),qd.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),T._frustum.setFromProjectionMatrix(qd,tt.coordinateSystem,tt.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)i.setRenderTarget(T.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(T.map),i.clear());let tt=T.getViewport(pt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),N.viewport(o)}n=T.getFrustum(pt),y(p,S,h,U,X,this.type)}T.isPointLightShadow!==!0&&this.type===vr&&M(T,S),T.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(D,A,B)};function M(w,p){let S=t.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new gn(s.x,s.y,{format:us,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,S,d,b,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,S,u,b,null)}function R(w,p,S,D){let A=null,B=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)A=B;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let N=A.uuid,O=p.uuid,I=c[N];I===void 0&&(I={},c[N]=I);let G=I[O];G===void 0&&(G=A.clone(),I[O]=G,p.addEventListener("dispose",L)),A=G}if(A.visible=p.visible,A.wireframe=p.wireframe,D===vr?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:v[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=S}return A}function y(w,p,S,D,A,B){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===vr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let I=t.update(w),G=w.material;if(Array.isArray(G)){let U=I.groups;for(let T=0,F=U.length;T<F;T++){let k=U[T],W=G[k.materialIndex];if(W&&W.visible){let X=R(w,W,D,B);w.onBeforeShadow(i,w,p,S,I,X,k),i.renderBufferDirect(S,null,I,X,w,k),w.onAfterShadow(i,w,p,S,I,X,k)}}}else if(G.visible){let U=R(w,G,D,B);w.onBeforeShadow(i,w,p,S,I,U,null),i.renderBufferDirect(S,null,I,U,w,null),w.onAfterShadow(i,w,p,S,I,U,null)}}let O=w.children;for(let I=0,G=O.length;I<G;I++)y(O[I],p,S,D,A,B)}function L(w){w.target.removeEventListener("dispose",L);for(let S in c){let D=c[S],A=w.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function F_(i,t){function e(){let V=!1,at=new Ee,vt=null,wt=new Ee(0,0,0,0);return{setMask:function(Lt){vt!==Lt&&!V&&(i.colorMask(Lt,Lt,Lt,Lt),vt=Lt)},setLocked:function(Lt){V=Lt},setClear:function(Lt,Dt,ne,yt,qt){qt===!0&&(Lt*=yt,Dt*=yt,ne*=yt),at.set(Lt,Dt,ne,yt),wt.equals(at)===!1&&(i.clearColor(Lt,Dt,ne,yt),wt.copy(at))},reset:function(){V=!1,vt=null,wt.set(-1,0,0,0)}}}function n(){let V=!1,at=!1,vt=null,wt=null,Lt=null;return{setReversed:function(Dt){if(at!==Dt){let ne=t.get("EXT_clip_control");Dt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),at=Dt;let yt=Lt;Lt=null,this.setClear(yt)}},getReversed:function(){return at},setTest:function(Dt){Dt?Mt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(Dt){vt!==Dt&&!V&&(i.depthMask(Dt),vt=Dt)},setFunc:function(Dt){if(at&&(Dt=xd[Dt]),wt!==Dt){switch(Dt){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case As:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Dt}},setLocked:function(Dt){V=Dt},setClear:function(Dt){Lt!==Dt&&(Lt=Dt,at&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){V=!1,vt=null,wt=null,Lt=null,at=!1}}}function s(){let V=!1,at=null,vt=null,wt=null,Lt=null,Dt=null,ne=null,yt=null,qt=null;return{setTest:function(Bt){V||(Bt?Mt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Bt){at!==Bt&&!V&&(i.stencilMask(Bt),at=Bt)},setFunc:function(Bt,bt,fe){(vt!==Bt||wt!==bt||Lt!==fe)&&(i.stencilFunc(Bt,bt,fe),vt=Bt,wt=bt,Lt=fe)},setOp:function(Bt,bt,fe){(Dt!==Bt||ne!==bt||yt!==fe)&&(i.stencilOp(Bt,bt,fe),Dt=Bt,ne=bt,yt=fe)},setLocked:function(Bt){V=Bt},setClear:function(Bt){qt!==Bt&&(i.clearStencil(Bt),qt=Bt)},reset:function(){V=!1,at=null,vt=null,wt=null,Lt=null,Dt=null,ne=null,yt=null,qt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,f={},v={},d={},u=new WeakMap,m=[],b=null,g=!1,_=null,M=null,R=null,y=null,L=null,w=null,p=null,S=new xe(0,0,0),D=0,A=!1,B=null,N=null,O=null,I=null,G=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,F=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),T=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),T=F>=2);let W=null,X={},pt=i.getParameter(i.SCISSOR_BOX),h=i.getParameter(i.VIEWPORT),tt=new Ee().fromArray(pt),ht=new Ee().fromArray(h);function ot(V,at,vt,wt){let Lt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(V,Dt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<vt;ne++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(at+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Dt}let mt={};mt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(es),Te(!1),fn(gh),Mt(i.CULL_FACE),_e(Jn);function Mt(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function Ft(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function oe(V,at){return V===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===at&&d[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),d[i.DRAW_FRAMEBUFFER]=at,d[i.READ_FRAMEBUFFER]=at,!0):d[V]===at?!1:(i.bindFramebuffer(V,at),d[V]=at,!0)}function Rt(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),d[V]||null}function Qt(V,at){let vt=m,wt=!1;if(V){vt=u.get(at),vt===void 0&&(vt=[],u.set(at,vt));let Lt=V.textures;if(vt.length!==Lt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,ne=Lt.length;Dt<ne;Dt++)vt[Dt]=i.COLOR_ATTACHMENT0+Dt;vt.length=Lt.length,wt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(vt)}function de(V){return b!==V?(i.useProgram(V),b=V,!0):!1}let Wt={[Ls]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};Wt[Hf]=i.MIN,Wt[Wf]=i.MAX;let Se={[wo]:i.ZERO,[Ao]:i.ONE,[Xf]:i.SRC_COLOR,[yr]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[Mr]:i.ONE_MINUS_SRC_ALPHA,[Kf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[Qf]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(V,at,vt,wt,Lt,Dt,ne,yt,qt,Bt){if(V===Jn){g===!0&&(Ft(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),V!==bo){if(V!==_||Bt!==A){if((M!==Ls||L!==Ls)&&(i.blendEquation(i.FUNC_ADD),M=Ls,L=Ls),Bt)switch(V){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xh:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",V);break}else switch(V){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vh:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",V);break}R=null,y=null,w=null,p=null,S.set(0,0,0),D=0,_=V,A=Bt}return}Lt=Lt||at,Dt=Dt||vt,ne=ne||wt,(at!==M||Lt!==L)&&(i.blendEquationSeparate(Wt[at],Wt[Lt]),M=at,L=Lt),(vt!==R||wt!==y||Dt!==w||ne!==p)&&(i.blendFuncSeparate(Se[vt],Se[wt],Se[Dt],Se[ne]),R=vt,y=wt,w=Dt,p=ne),(yt.equals(S)===!1||qt!==D)&&(i.blendColor(yt.r,yt.g,yt.b,qt),S.copy(yt),D=qt),_=V,A=!1}function Ve(V,at){V.side===Ye?Ft(i.CULL_FACE):Mt(i.CULL_FACE);let vt=V.side===xn;at&&(vt=!vt),Te(vt),V.blending===_r&&V.transparent===!1?_e(Jn):_e(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let wt=V.stencilWrite;a.setTest(wt),wt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),_n(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(V){B!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),B=V)}function fn(V){V!==Bf?(Mt(i.CULL_FACE),V!==N&&(V===gh?i.cullFace(i.BACK):V===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),N=V}function ln(V){V!==O&&(T&&i.lineWidth(V),O=V)}function _n(V,at,vt){V?(Mt(i.POLYGON_OFFSET_FILL),(I!==at||G!==vt)&&(I=at,G=vt,o.getReversed()&&(at=-at,vt=-vt),i.polygonOffset(at,vt))):Ft(i.POLYGON_OFFSET_FILL)}function Tn(V){V?Mt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function Re(V){V===void 0&&(V=i.TEXTURE0+U-1),W!==V&&(i.activeTexture(V),W=V)}function J(V,at,vt){vt===void 0&&(W===null?vt=i.TEXTURE0+U-1:vt=W);let wt=X[vt];wt===void 0&&(wt={type:void 0,texture:void 0},X[vt]=wt),(wt.type!==V||wt.texture!==at)&&(W!==vt&&(i.activeTexture(vt),W=vt),i.bindTexture(V,at||mt[V]),wt.type=V,wt.texture=at)}function yn(){let V=X[W];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Oe(){try{i.compressedTexImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function He(){try{i.compressedTexImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function Et(){try{i.texSubImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function re(){try{i.texSubImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function z(){try{i.texStorage2D(...arguments)}catch(V){le("WebGLState:",V)}}function E(){try{i.texStorage3D(...arguments)}catch(V){le("WebGLState:",V)}}function nt(){try{i.texImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function _t(){try{i.texImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function ft(V){return v[V]!==void 0?v[V]:i.getParameter(V)}function At(V,at){v[V]!==at&&(i.pixelStorei(V,at),v[V]=at)}function Tt(V){tt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),tt.copy(V))}function lt(V){ht.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ht.copy(V))}function ct(V,at){let vt=c.get(at);vt===void 0&&(vt=new WeakMap,c.set(at,vt));let wt=vt.get(V);wt===void 0&&(wt=i.getUniformBlockIndex(at,V.name),i.uniformBlockBinding(at,wt,wt),vt.set(V,wt))}function Ct(V,at,vt){let Lt=c.get(at).get(V);l[Lt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,vt),l[Lt]=vt)}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},v={},W=null,X={},d={},l={},u=new WeakMap,m=[],b=null,g=!1,_=null,M=null,R=null,y=null,L=null,w=null,p=null,S=new xe(0,0,0),D=0,A=!1,B=null,N=null,O=null,I=null,G=null,tt.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Ft,bindFramebuffer:oe,getBoundFramebuffer:Rt,drawBuffers:Qt,useProgram:de,setBlending:_e,setMaterial:Ve,setFlipSided:Te,setCullFace:fn,setLineWidth:ln,setPolygonOffset:_n,setScissorTest:Tn,activeTexture:Re,bindTexture:J,unbindTexture:yn,compressedTexImage2D:Oe,compressedTexImage3D:He,texImage2D:nt,texImage3D:_t,pixelStorei:At,getParameter:ft,updateUBOMapping:ct,uniformBlockBinding:Ct,texStorage2D:z,texStorage3D:E,texSubImage2D:Et,texSubImage3D:re,compressedTexSubImage2D:ee,compressedTexSubImage3D:pe,scissor:Tt,viewport:lt,reset:Xt}}function O_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,f=new WeakMap,v=new Set,d,u=new WeakMap,m=new Set,b=new FinalizationRegistry(z=>m.delete(z)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(z,E){return g?new OffscreenCanvas(z,E):jr("canvas")}function M(z,E,nt){let _t=1,ft=pe(z);if((ft.width>nt||ft.height>nt)&&(_t=nt/Math.max(ft.width,ft.height)),_t<1)if(typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&z instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&z instanceof ImageBitmap||typeof VideoFrame!="undefined"&&z instanceof VideoFrame){let At=Math.floor(_t*ft.width),Tt=Math.floor(_t*ft.height);d===void 0&&(d=_(At,Tt));let lt=E?_(At,Tt):d;return lt.width=At,lt.height=Tt,lt.getContext("2d").drawImage(z,0,0,At,Tt),se("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+At+"x"+Tt+")."),lt}else return"data"in z&&se("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),z;return z}function R(z){return z.type===Gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function y(z){i.generateMipmap(z)}function L(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(z,E,nt,_t,ft,At=!1){if(z!==null){if(i[z]!==void 0)return i[z];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Tt;_t&&(Tt=t.get("EXT_texture_norm16"),Tt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=E;if(E===i.RED&&(nt===i.FLOAT&&(lt=i.R32F),nt===i.HALF_FLOAT&&(lt=i.R16F),nt===i.UNSIGNED_BYTE&&(lt=i.R8),nt===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.R16_EXT),nt===i.SHORT&&Tt&&(lt=Tt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.R8UI),nt===i.UNSIGNED_SHORT&&(lt=i.R16UI),nt===i.UNSIGNED_INT&&(lt=i.R32UI),nt===i.BYTE&&(lt=i.R8I),nt===i.SHORT&&(lt=i.R16I),nt===i.INT&&(lt=i.R32I)),E===i.RG&&(nt===i.FLOAT&&(lt=i.RG32F),nt===i.HALF_FLOAT&&(lt=i.RG16F),nt===i.UNSIGNED_BYTE&&(lt=i.RG8),nt===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.RG16_EXT),nt===i.SHORT&&Tt&&(lt=Tt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(lt=i.RG16UI),nt===i.UNSIGNED_INT&&(lt=i.RG32UI),nt===i.BYTE&&(lt=i.RG8I),nt===i.SHORT&&(lt=i.RG16I),nt===i.INT&&(lt=i.RG32I)),E===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),nt===i.UNSIGNED_INT&&(lt=i.RGB32UI),nt===i.BYTE&&(lt=i.RGB8I),nt===i.SHORT&&(lt=i.RGB16I),nt===i.INT&&(lt=i.RGB32I)),E===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(lt=i.RGBA32UI),nt===i.BYTE&&(lt=i.RGBA8I),nt===i.SHORT&&(lt=i.RGBA16I),nt===i.INT&&(lt=i.RGBA32I)),E===i.RGB&&(nt===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.RGB16_EXT),nt===i.SHORT&&Tt&&(lt=Tt.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),E===i.RGBA){let ct=At?Kr:we.getTransfer(ft);nt===i.FLOAT&&(lt=i.RGBA32F),nt===i.HALF_FLOAT&&(lt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(lt=ct===De?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.RGBA16_EXT),nt===i.SHORT&&Tt&&(lt=Tt.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function p(z,E){let nt;return z?E===null||E===ci||E===Ns?nt=i.DEPTH24_STENCIL8:E===Gn?nt=i.DEPTH32F_STENCIL8:E===Sr&&(nt=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ci||E===Ns?nt=i.DEPTH_COMPONENT24:E===Gn?nt=i.DEPTH_COMPONENT32F:E===Sr&&(nt=i.DEPTH_COMPONENT16),nt}function S(z,E){return R(z)===!0||z.isFramebufferTexture&&z.minFilter!==$e&&z.minFilter!==je?Math.log2(Math.max(E.width,E.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?E.mipmaps.length:1}function D(z){let E=new WeakRef(z);n.get(z).__ref=E,m.add(E),b.register(z,E,E)}function A(z){let E=n.get(z).__ref;E!==void 0&&(m.delete(E),b.unregister(E))}function B(z){O(z.target)}function N(z){I(z.target)}function O(z){z.removeEventListener("dispose",B),A(z),U(z),z.isVideoTexture&&f.delete(z),z.isHTMLTexture&&v.delete(z)}function I(z){z.removeEventListener("dispose",N),A(z),F(z)}function G(){for(let z of m){let E=z.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):O(E))}m.clear(),v.clear()}function U(z){let E=n.get(z);if(E.__webglInit===void 0)return;let nt=z.source,_t=u.get(nt);if(_t){let ft=_t[E.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&T(z),Object.keys(_t).length===0&&u.delete(nt)}n.remove(z)}function T(z){let E=n.get(z);i.deleteTexture(E.__webglTexture);let nt=z.source,_t=u.get(nt);delete _t[E.__cacheKey],o.memory.textures--}function F(z){let E=n.get(z);E.__depthDisposeCallback&&E.__depthDisposeCallback();let nt=z.depthTexture;if(nt&&nt.renderTarget===z&&O(nt),z.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(E.__webglFramebuffer[ft]))for(let At=0;At<E.__webglFramebuffer[ft].length;At++)i.deleteFramebuffer(E.__webglFramebuffer[ft][At]);else i.deleteFramebuffer(E.__webglFramebuffer[ft]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ft])}else{if(Array.isArray(E.__webglFramebuffer))for(let ft=0;ft<E.__webglFramebuffer.length;ft++)i.deleteFramebuffer(E.__webglFramebuffer[ft]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ft=0;ft<E.__webglColorRenderbuffer.length;ft++)E.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ft]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let _t=z.textures;for(let ft=0,At=_t.length;ft<At;ft++){let Tt=n.get(_t[ft]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(_t[ft])}n.remove(z)}let k=0;function W(){k=0}function X(){return k}function pt(z){k=z}function h(){let z=k;return z>=s.maxTextures&&se("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,z}function tt(z){let E=[];return E.push(z.wrapS),E.push(z.wrapT),E.push(z.wrapR||0),E.push(z.magFilter),E.push(z.minFilter),E.push(z.anisotropy),E.push(z.internalFormat),E.push(z.format),E.push(z.type),E.push(z.generateMipmaps),E.push(z.mipmapsAutoUpdate),E.push(z.premultiplyAlpha),E.push(z.flipY),E.push(z.unpackAlignment),E.push(z.colorSpace),E.join()}function ht(z,E){let nt=n.get(z);if(z.isVideoTexture&&re(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&nt.__version!==z.version){let _t=z.image;if(_t===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(nt,z,E);return}}else z.isExternalTexture&&(nt.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+E)}function ot(z,E){let nt=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&nt.__version!==z.version){_e(nt,z,E);return}else z.isExternalTexture&&(nt.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+E)}function mt(z,E){let nt=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&nt.__version!==z.version){_e(nt,z,E);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+E)}function Mt(z,E){let nt=n.get(z);if(z.version>0&&nt.__version!==z.version){Ve(nt,z,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+E)}let Ft={[Ts]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},oe={[$e]:i.NEAREST,[gl]:i.NEAREST_MIPMAP_NEAREST,[Rh]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[sd]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Rt={[ld]:i.NEVER,[zh]:i.ALWAYS,[cd]:i.LESS,[Oh]:i.LEQUAL,[hd]:i.EQUAL,[Bh]:i.GEQUAL,[ud]:i.GREATER,[fd]:i.NOTEQUAL};function Qt(z,E){let nt=E.magFilter,_t=E.minFilter;if(E.type===Gn&&E.format!==_i&&E.format!==Ai&&t.has("OES_texture_float_linear")===!1&&((nt!==$e||_t!==$e&&_t!==gl)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=$e,_t=_t!==$e&&_t!==je&&E.mipmaps.length>0?gl:$e),i.texParameteri(z,i.TEXTURE_WRAP_S,Ft[E.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Ft[E.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Ft[E.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,oe[nt]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,oe[_t]),E.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Rt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$e||E.minFilter!==Rh&&E.minFilter!==li||E.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function de(z,E){let nt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,E.addEventListener("dispose",B),D(E));let _t=E.source,ft=u.get(_t);ft===void 0&&(ft={},u.set(_t,ft));let At=tt(E);if(At!==z.__cacheKey){ft[At]===void 0&&(ft[At]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),ft[At].usedTimes++;let Tt=ft[z.__cacheKey];Tt!==void 0&&(ft[z.__cacheKey].usedTimes--,Tt.usedTimes===0&&T(E)),z.__cacheKey=At,z.__webglTexture=ft[At].texture}return nt}function Wt(z,E,nt){return Math.floor(Math.floor(z/nt)/E)}function Se(z,E,nt,_t){let At=z.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,nt,_t,E.data);else{At.sort((Xt,V)=>Xt.start-V.start);let Tt=0;for(let Xt=1;Xt<At.length;Xt++){let V=At[Tt],at=At[Xt],vt=V.start+V.count,wt=Wt(at.start,E.width,4),Lt=Wt(V.start,E.width,4);at.start<=vt+1&&wt===Lt&&Wt(at.start+at.count-1,E.width,4)===wt?V.count=Math.max(V.count,at.start+at.count-V.start):(++Tt,At[Tt]=at)}At.length=Tt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Xt=0,V=At.length;Xt<V;Xt++){let at=At[Xt],vt=Math.floor(at.start/4),wt=Math.ceil(at.count/4),Lt=vt%E.width,Dt=Math.floor(vt/E.width),ne=wt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Dt,ne,yt,nt,_t,E.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function _e(z,E,nt){let _t=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=i.TEXTURE_3D);let ft=de(z,E),At=E.source;e.bindTexture(_t,z.__webglTexture,i.TEXTURE0+nt);let Tt=n.get(At);if(At.version!==Tt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let yt=we.getPrimaries(we.workingColorSpace),qt=E.colorSpace===Wi?null:we.getPrimaries(E.colorSpace),Bt=E.colorSpace===Wi||yt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ct=M(E.image,!1,s.maxTextureSize);ct=ee(E,ct);let Ct=r.convert(E.format,E.colorSpace),Xt=r.convert(E.type),V=w(E.internalFormat,Ct,Xt,E.normalized,E.colorSpace,E.isVideoTexture);Qt(_t,E);let at,vt=E.mipmaps,wt=E.isVideoTexture!==!0,Lt=Tt.__version===void 0||ft===!0,Dt=At.dataReady,ne=S(E,ct);if(E.isDepthTexture)V=p(E.format===Ai,E.type),Lt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,V,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,V,ct.width,ct.height,0,Ct,Xt,null));else if(E.isDataTexture)if(vt.length>0){wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ne,V,vt[0].width,vt[0].height);for(let yt=0,qt=vt.length;yt<qt;yt++)at=vt[yt],wt?Dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,at.width,at.height,Ct,Xt,at.data):e.texImage2D(i.TEXTURE_2D,yt,V,at.width,at.height,0,Ct,Xt,at.data);E.generateMipmaps=!1}else wt?(Lt&&e.texStorage2D(i.TEXTURE_2D,ne,V,ct.width,ct.height),Dt&&Se(E,ct,Ct,Xt)):e.texImage2D(i.TEXTURE_2D,0,V,ct.width,ct.height,0,Ct,Xt,ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){wt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,V,vt[0].width,vt[0].height,ct.depth);for(let yt=0,qt=vt.length;yt<qt;yt++)if(at=vt[yt],E.format!==hi)if(Ct!==null)if(wt){if(Dt)if(E.layerUpdates.size>0){let Bt=Yh(at.width,at.height,E.format,E.type);for(let bt of E.layerUpdates){let fe=at.data.subarray(bt*Bt/at.data.BYTES_PER_ELEMENT,(bt+1)*Bt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,bt,at.width,at.height,1,Ct,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,at.width,at.height,ct.depth,Ct,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,V,at.width,at.height,ct.depth,0,at.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,at.width,at.height,ct.depth,Ct,Xt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,V,at.width,at.height,ct.depth,0,Ct,Xt,at.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ne,V,vt[0].width,vt[0].height);for(let yt=0,qt=vt.length;yt<qt;yt++)at=vt[yt],E.format!==hi?Ct!==null?wt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,at.width,at.height,Ct,at.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,V,at.width,at.height,0,at.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,at.width,at.height,Ct,Xt,at.data):e.texImage2D(i.TEXTURE_2D,yt,V,at.width,at.height,0,Ct,Xt,at.data)}else if(E.isDataArrayTexture)if(wt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,V,ct.width,ct.height,ct.depth),Dt)if(E.layerUpdates.size>0){let yt=Yh(ct.width,ct.height,E.format,E.type);for(let qt of E.layerUpdates){let Bt=ct.data.subarray(qt*yt/ct.data.BYTES_PER_ELEMENT,(qt+1)*yt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,ct.width,ct.height,1,Ct,Xt,Bt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Xt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,ct.width,ct.height,ct.depth,0,Ct,Xt,ct.data);else if(E.isData3DTexture)wt?(Lt&&e.texStorage3D(i.TEXTURE_3D,ne,V,ct.width,ct.height,ct.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Xt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,V,ct.width,ct.height,ct.depth,0,Ct,Xt,ct.data);else if(E.isFramebufferTexture){if(Lt)if(wt)e.texStorage2D(i.TEXTURE_2D,ne,V,ct.width,ct.height);else{let yt=ct.width,qt=ct.height;for(let Bt=0;Bt<ne;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,V,yt,qt,0,Ct,Xt,null),yt>>=1,qt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==yt){yt.appendChild(ct),v.add(E),yt.onpaint=fe=>{let Ze=fe.changedElements;for(let We of v)Ze.includes(We.image)&&(We.needsUpdate=!0)},yt.requestPaint();return}let qt;try{qt=yt.getElementImageDefaultSize(ct)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;yt.requestPaint();return}let Bt=Math.ceil(qt.width),bt=Math.ceil(qt.height);if(Bt===0||bt===0)return;(Lt||z.__width!==Bt||z.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=Bt,z.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Bt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(wt&&Lt){let yt=pe(vt[0]);e.texStorage2D(i.TEXTURE_2D,ne,V,yt.width,yt.height)}for(let yt=0,qt=vt.length;yt<qt;yt++)at=vt[yt],wt?Dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ct,Xt,at):e.texImage2D(i.TEXTURE_2D,yt,V,Ct,Xt,at);E.generateMipmaps=!1}else if(wt){if(Lt){let yt=pe(ct);e.texStorage2D(i.TEXTURE_2D,ne,V,yt.width,yt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Xt,ct)}else e.texImage2D(i.TEXTURE_2D,0,V,Ct,Xt,ct);R(E)&&E.mipmapsAutoUpdate===!0&&y(_t),Tt.__version=At.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function Ve(z,E,nt){if(E.image.length!==6)return;let _t=de(z,E),ft=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+nt);let At=n.get(ft);if(ft.version!==At.__version||_t===!0){e.activeTexture(i.TEXTURE0+nt);let Tt=we.getPrimaries(we.workingColorSpace),lt=E.colorSpace===Wi?null:we.getPrimaries(E.colorSpace),ct=E.colorSpace===Wi||Tt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Ct=E.isCompressedTexture||E.image[0].isCompressedTexture,Xt=E.image[0]&&E.image[0].isDataTexture,V=[];for(let bt=0;bt<6;bt++)!Ct&&!Xt?V[bt]=M(E.image[bt],!0,s.maxCubemapSize):V[bt]=Xt?E.image[bt].image:E.image[bt],V[bt]=ee(E,V[bt]);let at=V[0],vt=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),Lt=w(E.internalFormat,vt,wt,E.normalized,E.colorSpace),Dt=E.isVideoTexture!==!0,ne=At.__version===void 0||_t===!0,yt=ft.dataReady,qt=S(E,at);Qt(i.TEXTURE_CUBE_MAP,E);let Bt;if(E.isDepthTexture){if(Lt=p(E.format===Ai,E.type),ne)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,at.width,at.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Lt,at.width,at.height,0,vt,wt,null)}else if(Ct){Dt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,Lt,at.width,at.height);for(let bt=0;bt<6;bt++){Bt=V[bt].mipmaps;for(let fe=0;fe<Bt.length;fe++){let Ze=Bt[fe];E.format!==hi?vt!==null?Dt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,0,0,Ze.width,Ze.height,vt,Ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,Lt,Ze.width,Ze.height,0,Ze.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,0,0,Ze.width,Ze.height,vt,wt,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,Lt,Ze.width,Ze.height,0,vt,wt,Ze.data)}}}else{if(Bt=E.mipmaps,Dt&&ne){Bt.length>0&&qt++;let bt=pe(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,Lt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Xt){Dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,V[bt].width,V[bt].height,vt,wt,V[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Lt,V[bt].width,V[bt].height,0,vt,wt,V[bt].data);for(let fe=0;fe<Bt.length;fe++){let We=Bt[fe].image[bt].image;Dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,0,0,We.width,We.height,vt,wt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,Lt,We.width,We.height,0,vt,wt,We.data)}}else{Dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,vt,wt,V[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Lt,vt,wt,V[bt]);for(let fe=0;fe<Bt.length;fe++){let Ze=Bt[fe];Dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,0,0,vt,wt,Ze.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,Lt,vt,wt,Ze.image[bt])}}}R(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),At.__version=ft.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function Te(z,E,nt,_t,ft,At){let Tt=r.convert(nt.format,nt.colorSpace),lt=r.convert(nt.type),ct=w(nt.internalFormat,Tt,lt,nt.normalized,nt.colorSpace),Ct=n.get(E),Xt=n.get(nt);if(Xt.__renderTarget=E,!Ct.__hasExternalTextures){let V=Math.max(1,E.width>>At),at=Math.max(1,E.height>>At);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,At,ct,V,at,E.depth,0,Tt,lt,null):e.texImage2D(ft,At,ct,V,at,0,Tt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ft,Xt.__webglTexture,0,He(E)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,ft,Xt.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fn(z,E,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,z),E.depthBuffer){let _t=E.depthTexture,ft=_t&&_t.isDepthTexture?_t.type:null,At=p(E.stencilBuffer,ft),Tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(E),At,E.width,E.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(E),At,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,At,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,z)}else{let _t=E.textures;for(let ft=0;ft<_t.length;ft++){let At=_t[ft],Tt=r.convert(At.format,At.colorSpace),lt=r.convert(At.type),ct=w(At.internalFormat,Tt,lt,At.normalized,At.colorSpace);Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(E),ct,E.width,E.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(E),ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ct,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ln(z,E,nt){let _t=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(E.depthTexture);ft.__renderTarget=E;let At=_t?E.depthTexture.image[0]:E.depthTexture.image;(!ft.__webglTexture||At.width!==E.width||At.height!==E.height)&&(At.width=E.width,At.height=E.height,E.depthTexture.needsUpdate=!0),_t?Mt(E.depthTexture,0):ht(E.depthTexture,0);let Tt=ft.__webglTexture,lt=He(E),ct=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,Ct=E.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===_i)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ct,Tt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ct,Tt,0);else if(E.depthTexture.format===Ai)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ct,Tt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ct,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(z){let E=n.get(z),nt=z.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==z.depthTexture){let _t=z.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){let ft=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",ft)};_t.addEventListener("dispose",ft),E.__depthDisposeCallback=ft}E.__boundDepthTexture=_t}if(z.depthTexture&&!E.__autoAllocateDepthBuffer)if(nt)for(let _t=0;_t<6;_t++)ln(E.__webglFramebuffer[_t],z,_t);else z.texture.mipmaps.length>0?ln(E.__webglFramebuffer[0],z,0):ln(E.__webglFramebuffer,z,0);else if(nt){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=i.createRenderbuffer(),fn(E.__webglDepthbuffer[_t],z,!1);else{let ft=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=E.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,At)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),fn(E.__webglDepthbuffer,z,!1);else{let ft=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(z,E,nt){let _t=n.get(z);E!==void 0&&Te(_t.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&_n(z)}function Re(z){let E=z.texture,nt=n.get(z),_t=n.get(E);z.addEventListener("dispose",N),D(z);let ft=z.textures,At=z.isWebGLCubeRenderTarget===!0,Tt=ft.length>1;if(Tt||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=E.version,o.memory.textures++),At){nt.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(E.mipmaps.length>0){nt.__webglFramebuffer[lt]=[];for(let ct=0;ct<E.mipmaps.length;ct++)nt.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else nt.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){nt.__webglFramebuffer=[];for(let lt=0;lt<E.mipmaps.length;lt++)nt.__webglFramebuffer[lt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let lt=0,ct=ft.length;lt<ct;lt++){let Ct=n.get(ft[lt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Et(z)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let lt=0;lt<ft.length;lt++){let ct=ft[lt];nt.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[lt]);let Ct=r.convert(ct.format,ct.colorSpace),Xt=r.convert(ct.type),V=w(ct.internalFormat,Ct,Xt,ct.normalized,ct.colorSpace,z.isXRRenderTarget===!0),at=He(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,V,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),fn(nt.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,E);for(let lt=0;lt<6;lt++)if(E.mipmaps.length>0)for(let ct=0;ct<E.mipmaps.length;ct++)Te(nt.__webglFramebuffer[lt][ct],z,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else Te(nt.__webglFramebuffer[lt],z,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);R(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let lt=0,ct=ft.length;lt<ct;lt++){let Ct=ft[lt],Xt=n.get(Ct),V=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(V=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Xt.__webglTexture),Qt(V,Ct),Te(nt.__webglFramebuffer,z,Ct,i.COLOR_ATTACHMENT0+lt,V,0),R(Ct)&&y(V)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(lt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,_t.__webglTexture),Qt(lt,E),E.mipmaps.length>0)for(let ct=0;ct<E.mipmaps.length;ct++)Te(nt.__webglFramebuffer[ct],z,E,i.COLOR_ATTACHMENT0,lt,ct);else Te(nt.__webglFramebuffer,z,E,i.COLOR_ATTACHMENT0,lt,0);R(E)?y(lt):E.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&_n(z)}function J(z){let E=z.textures;for(let nt=0,_t=E.length;nt<_t;nt++){let ft=E[nt];if(R(ft)&&ft.mipmapsAutoUpdate===!0){let At=L(z),Tt=n.get(ft).__webglTexture;e.bindTexture(At,Tt),y(At),e.unbindTexture()}}}let yn=[];function Oe(z){if(z.samples>0){if(Et(z)===!1){let E=z.textures,nt=z.width,_t=z.height,ft=i.COLOR_BUFFER_BIT,At=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(z),lt=E.length>1;if(lt)for(let Ct=0;Ct<E.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ct=0;Ct<E.length;Ct++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ct]);let Xt=n.get(E[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,nt,_t,0,0,nt,_t,ft,i.NEAREST),l===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+Ct),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&yn.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Ct=0;Ct<E.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ct]);let Xt=n.get(E[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let E=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function He(z){return Math.min(s.maxSamples,z.samples)}function Et(z){let E=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function re(z){let E=o.render.frame;f.get(z)!==E&&(f.set(z,E),z.update())}function ee(z,E){let nt=z.colorSpace,_t=z.format,ft=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||nt!==Es&&nt!==Wi&&(we.getTransfer(nt)===De?(_t!==hi||ft!==kn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",nt)),E}function pe(z){return typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame!="undefined"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=h,this.resetTextureUnits=W,this.getTextureUnits=X,this.setTextureUnits=pt,this.setTexture2D=ht,this.setTexture2DArray=ot,this.setTexture3D=mt,this.setTextureCube=Mt,this.rebindTextures=Tn,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Et,this.dispose=G}function B_(i,t){function e(n,s=Wi){let r,o=we.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ph)return i.BYTE;if(n===Ih)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===xl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===hi)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===us)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Co||n===Ro||n===Po||n===Io)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Al||n===Tl||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Lo||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Rl)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===jl||n===No||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,v=null,d=null,u=null,m=null,b=typeof XRWebGLBinding!="undefined",g=new lu,_={},M=e.getContextAttributes(),R=null,y=null,L=[],w=[],p=new Vt,S=null,D=null,A=new Pn;A.viewport=new Ee;let B=new Pn;B.viewport=new Ee;let N=[A,B],O=new pl,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ht=L[tt];return ht===void 0&&(ht=new ur,L[tt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(tt){let ht=L[tt];return ht===void 0&&(ht=new ur,L[tt]=ht),ht.getGripSpace()},this.getHand=function(tt){let ht=L[tt];return ht===void 0&&(ht=new ur,L[tt]=ht),ht.getHandSpace()};function U(tt){let ht=w.indexOf(tt.inputSource);if(ht===-1)return;let ot=L[ht];ot!==void 0&&(ot.update(tt.inputSource,tt.frame,c||o),ot.dispatchEvent({type:tt.type,data:tt.inputSource}))}function T(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",F);for(let tt=0;tt<L.length;tt++){let ht=w[tt];ht!==null&&(w[tt]=null,L[tt].disconnect(ht))}I=null,G=null,g.reset();for(let tt in _)delete _[tt];if(t.setRenderTarget(R),u=null,d=null,v=null,s=null,y=null,h.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(p.width,p.height,!1),D!==null){let tt=D.camera;tt.fov=D.fov,tt.zoom=D.zoom,tt.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return v===null&&b&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",T),s.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,mt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=M.stencil?Ai:_i,mt=M.stencil?Ns:ci);let Ft={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};v=this.getBinding(),d=v.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:hi,type:kn,depthTexture:new Gi(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new gn(u.framebufferWidth,u.framebufferHeight,{format:hi,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),h.setContext(s),h.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(tt){for(let ht=0;ht<tt.removed.length;ht++){let ot=tt.removed[ht],mt=w.indexOf(ot);mt>=0&&(w[mt]=null,L[mt].disconnect(ot))}for(let ht=0;ht<tt.added.length;ht++){let ot=tt.added[ht],mt=w.indexOf(ot);if(mt===-1){for(let Ft=0;Ft<L.length;Ft++)if(Ft>=w.length){w.push(ot),mt=Ft;break}else if(w[Ft]===null){w[Ft]=ot,mt=Ft;break}if(mt===-1)break}let Mt=L[mt];Mt&&Mt.connect(ot)}}function k(tt,ht){ht===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ht.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ht=tt.near,ot=tt.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),O.near=B.near=A.near=ht,O.far=B.far=A.far=ot,(I!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,G=O.far),O.layers.mask=tt.layers.mask|6,A.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let mt=tt.parent,Mt=O.cameras;k(O,mt);for(let Ft=0;Ft<Mt.length;Ft++)k(Mt[Ft],mt);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&tt.isPerspectiveCamera&&(D={camera:tt,fov:tt.fov,zoom:tt.zoom}),W(tt,O,mt)};function W(tt,ht,ot){ot===null?tt.matrix.copy(ht.matrixWorld):(tt.matrix.copy(ot.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ht.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ht.projectionMatrix),tt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=za*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(tt){return _[tt]};let X=null;function pt(tt,ht){if(f=ht.getViewerPose(c||o),m=ht,f!==null){let ot=f.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let mt=!1;ot.length!==O.cameras.length&&(O.cameras.length=0,mt=!0);for(let Rt=0;Rt<ot.length;Rt++){let Qt=ot[Rt],de=null;if(u!==null)de=u.getViewport(Qt);else{let Se=v.getViewSubImage(d,Qt);de=Se.viewport,Rt===0&&(t.setRenderTargetTextures(y,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(y))}let Wt=N[Rt];Wt===void 0&&(Wt=new Pn,Wt.layers.enable(Rt),Wt.viewport=new Ee,N[Rt]=Wt),Wt.matrix.fromArray(Qt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Qt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(de.x,de.y,de.width,de.height),Rt===0&&(O.matrix.copy(Wt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),mt===!0&&O.cameras.push(Wt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){v=n.getBinding();let Rt=v.getDepthInformation(ot[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(Rt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&b){t.state.unbindTexture(),v=n.getBinding();for(let Rt=0;Rt<ot.length;Rt++){let Qt=ot[Rt].camera;if(Qt){let de=_[Qt];de||(de=new ho,_[Qt]=de);let Wt=v.getCameraImage(Qt);de.sourceTexture=Wt}}}}for(let ot=0;ot<L.length;ot++){let mt=w[ot],Mt=L[ot];mt!==null&&Mt!==void 0&&Mt.update(mt,ht,c||o)}X&&X(tt,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let h=new Yd;h.setAnimationLoop(pt),this.setAnimationLoop=function(tt){X=tt},this.dispose=function(){}}},G_=new ke,ip=new me;ip.set(-1,0,0,0,1,0,0,0,1);function V_(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Wh(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,M,R,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),v(g,_)):_.isMeshPhongMaterial?(r(g,_),f(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),d(g,_),_.isMeshPhysicalMaterial&&u(g,_,y)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),b(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(o(g,_),_.isLineDashedMaterial&&a(g,_)):_.isPointsMaterial?l(g,_,M,R):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===xn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===xn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let M=t.get(_),R=M.envMap,y=M.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(y)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ip),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function o(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function a(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,M,R){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*M,g.scale.value=R*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function f(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function v(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function u(g,_,M){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===xn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function b(g,_){let M=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H_(i,t,e,n){let s={},r={};function o(M,R){let y=R.program;n.uniformBlockBinding(M,y,s[M.id])}function a(M,R){let y=s[M.id];y===void 0&&(m(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",g));let L=R.program;n.updateUBOMapping(M,L);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let R=i.createBuffer(),y=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,y,L),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(M){let R=s[M.id],y=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,p=y.length;w<p;w++){let S=y[w];if(Array.isArray(S))for(let D=0,A=S.length;D<A;D++)f(S[D],w,D,L);else f(S,w,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,R,y,L){if(d(M,R,y,L)===!0){let w=M.__offset,p=M.value;if(Array.isArray(p)){let S=0;for(let D=0;D<p.length;D++){let A=p[D],B=b(A,!0);v(A,M.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else v(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function v(M,R,y){typeof M=="number"||typeof M=="boolean"?R[y]=M:M.isMatrix3?(R[y]=M.elements[0],R[y+1]=M.elements[1],R[y+2]=M.elements[2],R[y+3]=0,R[y+4]=M.elements[3],R[y+5]=M.elements[4],R[y+6]=M.elements[5],R[y+7]=0,R[y+8]=M.elements[6],R[y+9]=M.elements[7],R[y+10]=M.elements[8],R[y+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-y),y):M.toArray(R,y)}function d(M,R,y,L){let w=M.value,p=R+"_"+y;if(Array.isArray(w)){L[p]===void 0&&(L[p]=[]);let S=L[p],D=!1;for(let A=0;A<w.length;A++)u(w[A],S,A)===!0&&(D=!0);return D}return u(w,L,p)}function u(M,R,y){if(R[y]===void 0)return typeof M=="number"||typeof M=="boolean"?R[y]=M:ArrayBuffer.isView(M)?R[y]=M.slice():R[y]=M.clone(),!0;{let L=R[y];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return R[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function m(M){let R=M.uniforms,y=0,L=16;for(let p=0,S=R.length;p<S;p++){let D=Array.isArray(R[p])?R[p]:[R[p]];for(let A=0,B=D.length;A<B;A++){let N=D[A],O=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(R[p])||Array.isArray(N.value),G=y;for(let T=0,F=O.length;T<F;T++){let k=O[T],W=b(k,I),X=y%L,pt=X%W.boundary,h=X+pt;y+=pt,h!==0&&L-h<W.storage&&(y+=L-h),T===0&&(G=y),y+=W.storage}let U=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new U((y-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let w=y%L;return w>0&&(y+=L-w),M.__size=y,M.__cache={},this}function b(M,R){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):se("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(M){let R=M.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:_}}var W_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function X_(){return Ti===null&&(Ti=new ro(W_,16,16,us,Vn),Ti.name="DFG_LUT",Ti.minFilter=je,Ti.magFilter=je,Ti.wrapS=xi,Ti.wrapT=xi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var oc=class{constructor(t={}){let{canvas:e=pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:d=!1,outputBufferType:u=kn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let b=u,g=new Set([bl,Sl,Ml]),_=new Set([kn,ci,Sr,Ns,vl,_l]),M=new Uint32Array(4),R=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,w=null,p=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,B=!1,N=null,O=null,I=null,G=null;this._outputColorSpace=Fn;let U=0,T=0,F=null,k=-1,W=null,X=new Ee,pt=new Ee,h=null,tt=new xe(0),ht=0,ot=e.width,mt=e.height,Mt=1,Ft=null,oe=null,Rt=new Ee(0,0,ot,mt),Qt=new Ee(0,0,ot,mt),de=!1,Wt=new Cs,Se=new Ha,_e=!1,Ve=!1,Te=new ke,fn=new $,ln=new Ee,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tn=!1;function Re(){return F===null?Mt:1}let J=n;function yn(C,Z){return e.getContext(C,Z)}let Oe,He,Et,re,ee,pe,z,E,nt,_t,ft,At,Tt,lt,ct,Ct,Xt,V,at,vt,wt,Lt,Dt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),J===null){let Z="webgl2";if(J=yn(Z,C),J===null)throw yn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(C){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),le("WebGLRenderer: "+C.message),C}function ne(){Oe=new nv(J),Oe.init(),wt=new B_(J,Oe),He=new Xx(J,Oe,t,wt),Et=new F_(J,Oe),He.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),O=J.createFramebuffer(),I=J.createFramebuffer(),G=J.createFramebuffer(),re=new rv(J),ee=new S_,pe=new O_(J,Oe,Et,ee,He,wt,re),z=new ev(A),E=new s0(J),Lt=new Hx(J,E),nt=new iv(J,E,re,Lt),_t=new av(J,nt,E,Lt,re),V=new ov(J,He,pe),ct=new qx(ee),ft=new M_(A,z,Oe,He,Lt,ct),At=new V_(A,ee),Tt=new w_,lt=new P_(Oe),Xt=new Vx(A,z,Et,_t,m,l),Ct=new U_(A,_t,He),Dt=new H_(J,re,He,Et),at=new Wx(J,Oe,re),vt=new sv(J,Oe,re),re.programs=ft.programs,A.capabilities=He,A.extensions=Oe,A.properties=ee,A.renderLists=Tt,A.shadowMap=Ct,A.state=Et,A.info=re}b!==kn&&(D=new cv(b,e.width,e.height,a,s,r));let yt=new cu(A,J);this.xr=yt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let C=Oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(C){C===void 0||C===Mt||(Mt=C,this.setSize(ot,mt,!1))},this.getSize=function(C){return C.set(ot,mt)},this.setSize=function(C,Z,rt=!0){if(yt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=C,mt=Z,e.width=Math.floor(C*Mt),e.height=Math.floor(Z*Mt),rt===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(ot*Mt,mt*Mt).floor()},this.setDrawingBufferSize=function(C,Z,rt){ot=C,mt=Z,Mt=rt,e.width=Math.floor(C*rt),e.height=Math.floor(Z*rt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(b===kn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(X)},this.getViewport=function(C){return C.copy(Rt)},this.setViewport=function(C,Z,rt,et){C.isVector4?Rt.set(C.x,C.y,C.z,C.w):Rt.set(C,Z,rt,et),Et.viewport(X.copy(Rt).multiplyScalar(Re()).round())},this.getScissor=function(C){return C.copy(Qt)},this.setScissor=function(C,Z,rt,et){C.isVector4?Qt.set(C.x,C.y,C.z,C.w):Qt.set(C,Z,rt,et),Et.scissor(pt.copy(Qt).multiplyScalar(Re()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(C){Et.setScissorTest(de=C)},this.setOpaqueSort=function(C){Ft=C},this.setTransparentSort=function(C){oe=C},this.getClearColor=function(C){return C.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,rt=!0){let et=0;if(C){let it=!1;if(F!==null){let Pt=F.texture.format;it=g.has(Pt)}if(it){let Pt=F.texture.type,Gt=_.has(Pt),It=Xt.getClearColor(),Ut=Xt.getClearAlpha(),te=It.r,ie=It.g,ve=It.b;Gt?(M[0]=te,M[1]=ie,M[2]=ve,M[3]=Ut,J.clearBufferuiv(J.COLOR,0,M)):(R[0]=te,R[1]=ie,R[2]=ve,R[3]=Ut,J.clearBufferiv(J.COLOR,0,R))}else et|=J.COLOR_BUFFER_BIT}Z&&(et|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(et|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&J.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),D!==null&&D.dispose(),Xt.dispose(),Tt.dispose(),lt.dispose(),pe.dispose(),ee.dispose(),z.dispose(),_t.dispose(),nt.dispose(),Lt.dispose(),Dt.dispose(),ft.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",zo),yt.removeEventListener("sessionend",ko),En.stop()};function qt(C){C.preventDefault(),Gh("WebGLRenderer: Context Lost."),B=!0}function Bt(){Gh("WebGLRenderer: Context Restored."),B=!1;let C=re.autoReset,Z=Ct.enabled,rt=Ct.autoUpdate,et=Ct.needsUpdate,it=Ct.type;ne(),re.autoReset=C,Ct.enabled=Z,Ct.autoUpdate=rt,Ct.needsUpdate=et,Ct.type=it}function bt(C){le("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function fe(C){let Z=C.target;Z.removeEventListener("dispose",fe),Ze(Z)}function Ze(C){We(C),ee.remove(C)}function We(C){let Z=ee.get(C).programs;Z!==void 0&&(Z.forEach(function(rt){ft.releaseProgram(rt)}),(C.isShaderMaterial||C.isNodeMaterial)&&ft.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,rt,et,it,Pt){Z===null&&(Z=_n);let Gt=it.isMesh&&it.matrixWorld.determinantAffine()<0,It=Ji(C,Z,rt,et,it);Et.setMaterial(et,Gt);let Ut=rt.index,te=1;if(et.wireframe===!0){if(Ut=nt.getWireframeAttribute(rt),Ut===void 0)return;te=2}let ie=rt.drawRange,ve=rt.attributes.position,Yt=ie.start*te,ye=(ie.start+ie.count)*te;Pt!==null&&(Yt=Math.max(Yt,Pt.start*te),ye=Math.min(ye,(Pt.start+Pt.count)*te)),Ut!==null?(Yt=Math.max(Yt,0),ye=Math.min(ye,Ut.count)):ve!=null&&(Yt=Math.max(Yt,0),ye=Math.min(ye,ve.count));let Xe=ye-Yt;if(Xe<0||Xe===1/0)return;Lt.setup(it,et,It,rt,Ut);let Be,Ue=at;if(Ut!==null&&(Be=E.get(Ut),Ue=vt,Ue.setIndex(Be)),it.isMesh)et.wireframe===!0?(Et.setLineWidth(et.wireframeLinewidth*Re()),Ue.setMode(J.LINES)):Ue.setMode(J.TRIANGLES);else if(it.isLine){let tn=et.linewidth;tn===void 0&&(tn=1),Et.setLineWidth(tn*Re()),it.isLineSegments?Ue.setMode(J.LINES):it.isLineLoop?Ue.setMode(J.LINE_LOOP):Ue.setMode(J.LINE_STRIP)}else it.isPoints?Ue.setMode(J.POINTS):it.isSprite&&Ue.setMode(J.TRIANGLES);if(it.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Ue.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let tn=it._multiDrawStarts,Ht=it._multiDrawCounts,dn=it._multiDrawCount,Ie=Ut?E.get(Ut).bytesPerElement:1,di=ee.get(et).currentProgram.getUniforms();for(let sn=0;sn<dn;sn++)di.setValue(J,"_gl_DrawID",sn),Ue.render(tn[sn]/Ie,Ht[sn])}else if(it.isInstancedMesh)Ue.renderInstances(Yt,Xe,it.count);else if(rt.isInstancedBufferGeometry){let tn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ht=Math.min(rt.instanceCount,tn);Ue.renderInstances(Yt,Xe,Ht)}else Ue.render(Yt,Xe)};function Os(C,Z,rt,et){N!==null&&C.isNodeMaterial&&N.setObject(et,C),_e===!0&&ct.setState(C,rt,!1),C.transparent===!0&&C.side===Ye&&C.forceSinglePass===!1?(C.side=xn,C.needsUpdate=!0,Cn(C,Z,et),C.side=bi,C.needsUpdate=!0,Cn(C,Z,et),C.side=Ye):Cn(C,Z,et)}this.compile=function(C,Z,rt=null){rt===null&&(rt=C),N!==null&&N.renderStart(C,Z,rt),w=lt.get(rt),w.init(Z),S.push(w),rt.traverseVisible(function(it){it.isLight&&it.layers.test(Z.layers)&&(w.pushLight(it),it.castShadow&&w.pushShadow(it))}),C!==rt&&C.traverseVisible(function(it){it.isLight&&it.layers.test(Z.layers)&&(w.pushLight(it),it.castShadow&&w.pushShadow(it))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Ve=this.localClippingEnabled,_e=ct.init(this.clippingPlanes,Ve),_e===!0&&ct.setGlobalState(this.clippingPlanes,Z),N!==null&&Ct.render(w.state.shadowsArray,rt,Z);let et=new Set;return C.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Pt=it.material;if(Pt)if(Array.isArray(Pt))for(let Gt=0;Gt<Pt.length;Gt++){let It=Pt[Gt];Os(It,rt,Z,it),et.add(It)}else Os(Pt,rt,Z,it),et.add(Pt)}),w=S.pop(),N!==null&&N.renderEnd(),et},this.compileAsync=function(C,Z,rt=null){let et=this.compile(C,Z,rt);return new Promise(it=>{function Pt(){if(et.forEach(function(Gt){let Ut=ee.get(Gt).currentProgram;(Ut===void 0||Ut.isReady())&&et.delete(Gt)}),et.size===0){it(C);return}setTimeout(Pt,10)}Oe.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ln=null;function Bs(C){Ln&&Ln(C)}function zo(){En.stop()}function ko(){En.start()}let En=new Yd;En.setAnimationLoop(Bs),typeof self!="undefined"&&En.setContext(self),this.setAnimationLoop=function(C){Ln=C,yt.setAnimationLoop(C),C===null?En.stop():En.start()},yt.addEventListener("sessionstart",zo),yt.addEventListener("sessionend",ko),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;N!==null&&N.renderStart(C,Z);let rt=yt.enabled===!0&&yt.isPresenting===!0,et=D!==null&&(F===null||rt)&&D.begin(A,F);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(Z),Z=yt.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Z,F),w=lt.get(C,S.length),w.init(Z),w.state.textureUnits=pe.getTextureUnits(),S.push(w),Te.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Se.setFromArrayCamera(Z):Wt.setFromProjectionMatrix(Te,Zn,Z.reversedDepth),Ve=this.localClippingEnabled,_e=ct.init(this.clippingPlanes,Ve),L=Tt.get(C,p.length),L.init(),p.push(L),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Gt=A.xr.getDepthSensingMesh();Gt!==null&&Nn(Gt,Z,-1/0,A.sortObjects)}Nn(C,Z,0,A.sortObjects),L.finish(),N!==null&&N.updateLights(w.state.lightsArray),A.sortObjects===!0&&L.sort(Ft,oe),Tn=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Tn&&Xt.addToRenderList(L,C),this.info.autoReset===!0&&this.info.reset(),_e===!0&&ct.beginShadows();let it=w.state.shadowsArray;if(Ct.render(it,C,Z),_e===!0&&ct.endShadows(),(et&&D.hasRenderPass())===!1){let Gt=L.opaque,It=L.transmissive;if(w.setupLights(),Z.isArrayCamera){let Ut=Z.cameras;if(It.length>0)for(let te=0,ie=Ut.length;te<ie;te++){let ve=Ut[te];Xn(Gt,It,C,ve)}Tn&&Xt.render(C);for(let te=0,ie=Ut.length;te<ie;te++){let ve=Ut[te];xs(L,C,ve,ve.viewport)}}else It.length>0&&Xn(Gt,It,C,Z),Tn&&Xt.render(C),xs(L,C,Z)}F!==null&&T===0&&(pe.updateMultisampleRenderTarget(F),pe.updateRenderTargetMipmap(F)),et&&D.end(A),C.isScene===!0&&C.onAfterRender(A,C,Z),Lt.resetDefaultState(),k=-1,W=null,S.pop(),S.length>0?(w=S[S.length-1],pe.setTextureUnits(w.state.textureUnits),_e===!0&&ct.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?L=p[p.length-1]:L=null,N!==null&&N.renderEnd()};function Nn(C,Z,rt,et){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Gt=Z.isArrayCamera?Se:Wt;if(!C.frustumCulled||C.intersectsFrustum(Gt)){et&&ln.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Te);let It=_t.update(C),Ut=C.material;Ut.visible&&L.push(C,It,Ut,rt,ln.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){let Gt=Z.isArrayCamera?Se:Wt;if(!C.frustumCulled||C.intersectsFrustum(Gt)){let It=_t.update(C),Ut=C.material;if(et&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ln.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ln.copy(It.boundingSphere.center)),ln.applyMatrix4(C.matrixWorld).applyMatrix4(Te)),Array.isArray(Ut)){let te=It.groups;for(let ie=0,ve=te.length;ie<ve;ie++){let Yt=te[ie],ye=Ut[Yt.materialIndex];ye&&ye.visible&&L.push(C,It,ye,rt,ln.z,Yt,Z)}}else Ut.visible&&L.push(C,It,Ut,rt,ln.z,null,Z)}}}let Pt=C.children;for(let Gt=0,It=Pt.length;Gt<It;Gt++)Nn(Pt[Gt],Z,rt,et)}function xs(C,Z,rt,et){let{opaque:it,transmissive:Pt,transparent:Gt}=C;w.setupLightsView(rt),_e===!0&&ct.setGlobalState(A.clippingPlanes,rt),et&&Et.viewport(X.copy(et)),it.length>0&&zs(it,Z,rt),Pt.length>0&&zs(Pt,Z,rt),Gt.length>0&&zs(Gt,Z,rt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Xn(C,Z,rt,et){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[et.id]===void 0){let Yt=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[et.id]=new gn(1,1,{generateMipmaps:!0,type:Yt?Vn:kn,minFilter:li,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Pt=w.state.transmissionRenderTarget[et.id],Gt=et.viewport||X;Pt.setSize(Gt.z*A.transmissionResolutionScale,Gt.w*A.transmissionResolutionScale);let It=A.getRenderTarget(),Ut=A.getActiveCubeFace(),te=A.getActiveMipmapLevel();A.setRenderTarget(Pt),A.getClearColor(tt),ht=A.getClearAlpha(),ht<1&&A.setClearColor(16777215,.5),A.clear(),Tn&&Xt.render(rt);let ie=A.toneMapping;A.toneMapping=wi;let ve=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),w.setupLightsView(et),_e===!0&&ct.setGlobalState(A.clippingPlanes,et),zs(C,rt,et),pe.updateMultisampleRenderTarget(Pt),pe.updateRenderTargetMipmap(Pt),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ye=0,Xe=Z.length;ye<Xe;ye++){let Be=Z[ye],{object:Ue,geometry:tn,material:Ht,group:dn}=Be;if(Ht.side===Ye&&Ue.layers.test(et.layers)){let Ie=Ht.side;Ht.side=xn,Ht.needsUpdate=!0,Yi(Ue,rt,et,tn,Ht,dn),Ht.side=Ie,Ht.needsUpdate=!0,Yt=!0}}Yt===!0&&(pe.updateMultisampleRenderTarget(Pt),pe.updateRenderTargetMipmap(Pt))}A.setRenderTarget(It,Ut,te),A.setClearColor(tt,ht),ve!==void 0&&(et.viewport=ve),A.toneMapping=ie}function zs(C,Z,rt){let et=Z.isScene===!0?Z.overrideMaterial:null;for(let it=0,Pt=C.length;it<Pt;it++){let Gt=C[it],{object:It,geometry:Ut,group:te}=Gt,ie=Gt.material;ie.allowOverride===!0&&et!==null&&(ie=et),It.layers.test(rt.layers)&&Yi(It,Z,rt,Ut,ie,te)}}function Yi(C,Z,rt,et,it,Pt){N!==null&&it.isNodeMaterial&&N.setObject(C,it),C.onBeforeRender(A,Z,rt,et,it,Pt),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),it.onBeforeRender(A,Z,rt,et,C,Pt),it.transparent===!0&&it.side===Ye&&it.forceSinglePass===!1?(it.side=xn,it.needsUpdate=!0,A.renderBufferDirect(rt,Z,et,it,C,Pt),it.side=bi,it.needsUpdate=!0,A.renderBufferDirect(rt,Z,et,it,C,Pt),it.side=Ye):A.renderBufferDirect(rt,Z,et,it,C,Pt),C.onAfterRender(A,Z,rt,et,it,Pt)}function ks(C){let Z=0;for(let rt of C)rt.texture!==null&&Z++;return Z}function Cn(C,Z,rt){Z.isScene!==!0&&(Z=_n);let et=ee.get(C),it=w.state.lights,Pt=w.state.shadowsArray,Gt=it.state.version,It=ft.getParameters(C,it.state,Pt,Z,rt,w.state.lightProbeGridArray),Ut=ft.getProgramCacheKey(It),te=et.programs;et.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,et.fog=Z.fog;let ie=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;et.envMap=z.get(C.envMap||et.environment,ie),et.envMapRotation=et.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",fe),te=new Map,et.programs=te,et.programVariants=new Map);let ve=te.get(Ut);if(ve!==void 0){if(et.currentProgram===ve&&et.lightsStateVersion===Gt)return Gs(C,It),ve}else It.uniforms=ft.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,rt,It),C.onBeforeCompile(It,A),ve=ft.acquireProgram(It,Ut),te.set(Ut,ve),et.uniforms=It.uniforms;let Yt=et.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Yt.clippingPlanes=ct.uniform),Gs(C,It),et.needsLights=Rn(C),et.lightsStateVersion=Gt,et.needsLights&&(Yt.ambientLightColor.value=it.state.ambient,Yt.sunLights.value=it.state.sun,Yt.sunLightShadows.value=it.state.sunShadow,Yt.directionalLights.value=it.state.directional,Yt.directionalLightShadows.value=it.state.directionalShadow,Yt.spotLights.value=it.state.spot,Yt.spotLightShadows.value=it.state.spotShadow,Yt.rectAreaLights.value=it.state.rectArea,Yt.ltc_1.value=it.state.rectAreaLTC1,Yt.ltc_2.value=it.state.rectAreaLTC2,Yt.pointLights.value=it.state.point,Yt.pointLightShadows.value=it.state.pointShadow,Yt.hemisphereLights.value=it.state.hemi,Yt.sunShadowMatrix.value=it.state.sunShadowMatrix,Yt.sunShadowCascade.value=it.state.sunShadowCascade,Yt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Yt.spotLightMatrix.value=it.state.spotLightMatrix,Yt.spotLightMap.value=it.state.spotLightMap,Yt.pointShadowMatrix.value=it.state.pointShadowMatrix),et.numLightProbeGrids=ks(w.state.lightProbeGridArray),et.currentProgram=ve,et.uniformsList=null,ve}function $n(C,Z,rt,et,it){let Pt=ee.get(C),Gt=Pt.currentProgram.id+","+et+","+it,It=Pt.programVariants.get(Gt);return It===void 0?(It=Cn(C,Z,rt),Pt.programVariants.set(Gt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=et,Pt.toneMapping=it),It}function Zi(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=wr.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Gs(C,Z){let rt=ee.get(C);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function Ji(C,Z,rt,et,it){Z.isScene!==!0&&(Z=_n),pe.resetTextureUnits();let Pt=Z.fog,Gt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?Z.environment:null,It=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:we.workingColorSpace,Ut=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,te=z.get(et.envMap||Gt,Ut),ie=et.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ve=!!rt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Yt=!!rt.morphAttributes.position,ye=!!rt.morphAttributes.normal,Xe=!!rt.morphAttributes.color,Be=wi;et.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Be=A.toneMapping);let Ue=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,tn=Ue!==void 0?Ue.length:0,Ht=ee.get(et),dn=w.state.lights;if(_e===!0&&(Ve===!0||C!==W)){let ze=C===W&&et.id===k;ct.setState(et,C,ze)}let Ie=!1,di=!1;et.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==dn.state.version||it.isBatchedMesh&&Ht.batching===!1||!it.isBatchedMesh&&Ht.batching===!0||it.isBatchedMesh&&Ht.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Ht.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Ht.instancing===!1||!it.isInstancedMesh&&Ht.instancing===!0||it.isSkinnedMesh&&Ht.skinning===!1||!it.isSkinnedMesh&&Ht.skinning===!0||it.isInstancedMesh&&Ht.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ht.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Ht.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Ht.instancingMorph===!1&&it.morphTexture!==null||Ht.envMap!==te||et.fog===!0&&Ht.fog!==Pt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ct.numPlanes||Ht.numIntersection!==ct.numIntersection)||Ht.vertexAlphas!==ie||Ht.vertexTangents!==ve||Ht.morphTargets!==Yt||Ht.morphNormals!==ye||Ht.morphColors!==Xe||Ht.morphTargetsCount!==tn||Ht.numLightProbeGrids!==ks(w.state.lightProbeGridArray)?Ie=!0:(Ht.outputColorSpace!==It||Ht.toneMapping!==Be)&&(di=!0):(Ie=!0,Ht.__version=et.version);let sn=Ht.currentProgram;(Ie===!0||di===!0)&&(sn=di===!0?$n(et,Z,it,It,Be):Cn(et,Z,it),N&&et.isNodeMaterial&&N.onUpdateProgram(et,sn,Ht));let Ki=!1,pi=!1,Li=!1,Pe=sn.getUniforms(),Je=Ht.uniforms;if(Et.useProgram(sn.program)&&(Ki=!0,pi=!0,Li=!0),et.id!==k&&(k=et.id,pi=!0),Ki||W!==C){Et.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pe.setValue(J,"projectionMatrix",C.projectionMatrix),Pe.setValue(J,"viewMatrix",C.matrixWorldInverse);let en=Pe.map.cameraPosition;en!==void 0&&en.setValue(J,fn.setFromMatrixPosition(C.matrixWorld)),He.logarithmicDepthBuffer&&Pe.setValue(J,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Pe.setValue(J,"isOrthographic",C.isOrthographicCamera===!0),W!==C&&(W=C,pi=!0,Li=!0)}if(Ht.needsLights&&(dn.state.sunShadowMap.length>0&&Pe.setValue(J,"sunShadowMap",dn.state.sunShadowMap,pe),dn.state.directionalShadowMap.length>0&&Pe.setValue(J,"directionalShadowMap",dn.state.directionalShadowMap,pe),dn.state.spotShadowMap.length>0&&Pe.setValue(J,"spotShadowMap",dn.state.spotShadowMap,pe),dn.state.pointShadowMap.length>0&&Pe.setValue(J,"pointShadowMap",dn.state.pointShadowMap,pe)),it.isSkinnedMesh){Pe.setOptional(J,it,"bindMatrix"),Pe.setOptional(J,it,"bindMatrixInverse");let ze=it.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Pe.setValue(J,"boneTexture",ze.boneTexture,pe))}it.isBatchedMesh&&(Pe.setOptional(J,it,"batchingTexture"),Pe.setValue(J,"batchingTexture",it._matricesTexture,pe),Pe.setOptional(J,it,"batchingIdTexture"),Pe.setValue(J,"batchingIdTexture",it._indirectTexture,pe),Pe.setOptional(J,it,"batchingColorTexture"),it._colorsTexture!==null&&Pe.setValue(J,"batchingColorTexture",it._colorsTexture,pe));let Mn=rt.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&V.update(it,rt,sn),(pi||Ht.receiveShadow!==it.receiveShadow)&&(Ht.receiveShadow=it.receiveShadow,Pe.setValue(J,"receiveShadow",it.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&Z.environment!==null&&(Je.envMapIntensity.value=Z.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=X_()),pi){if(Pe.setValue(J,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&Pi(Je,Li),Pt&&et.fog===!0&&At.refreshFogUniforms(Je,Pt),At.refreshMaterialUniforms(Je,et,Mt,mt,w.state.transmissionRenderTarget[C.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let ze=y,en=0;for(let on of w.state.lightProbeGridArray)on.texture!==null&&(ze.textures[en]=on.texture,ze.min[en]=on.boundingBox.min,ze.max[en]=on.boundingBox.max,ze.resolution[en]=on.resolution,ze.intensity[en]=on.intensity,en++);for(let on in ze)ze[on].length=en;Je.probesSH.value=ze.textures,Je.probesMin.value=ze.min,Je.probesMax.value=ze.max,Je.probesResolution.value=ze.resolution,Je.probesIntensity.value=ze.intensity}wr.upload(J,Zi(Ht),Je,pe)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(wr.upload(J,Zi(Ht),Je,pe),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Pe.setValue(J,"center",it.center),Pe.setValue(J,"modelViewMatrix",it.modelViewMatrix),Pe.setValue(J,"normalMatrix",it.normalMatrix),Pe.setValue(J,"modelMatrix",it.matrixWorld),et.uniformsGroups!==void 0){let ze=et.uniformsGroups;for(let en=0,on=ze.length;en<on;en++){let Go=ze[en];Dt.update(Go,sn),Dt.bind(Go,sn)}}return sn}function Pi(C,Z){C.ambientLightColor.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Rn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,Z,rt){let et=ee.get(C);et.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ee.get(C.texture).__webglTexture=Z,ee.get(C.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:rt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let rt=ee.get(C);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,rt=0){F=C,U=Z,T=rt;let et=null,it=!1,Pt=!1;if(C){let It=ee.get(C);if(It.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(J.FRAMEBUFFER,It.__webglFramebuffer),X.copy(C.viewport),pt.copy(C.scissor),h=C.scissorTest,Et.viewport(X),Et.scissor(pt),Et.setScissorTest(h),k=-1;return}else if(It.__webglFramebuffer===void 0)pe.setupRenderTarget(C);else if(It.__hasExternalTextures)pe.rebindTextures(C,ee.get(C.texture).__webglTexture,ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ie=C.depthTexture;if(It.__boundDepthTexture!==ie){if(ie!==null&&ee.has(ie)&&(C.width!==ie.image.width||C.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(C)}}let Ut=C.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Pt=!0);let te=ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(te[Z])?et=te[Z][rt]:et=te[Z],it=!0):C.samples>0&&pe.useMultisampledRTT(C)===!1?et=ee.get(C).__webglMultisampledFramebuffer:Array.isArray(te)?et=te[rt]:et=te,X.copy(C.viewport),pt.copy(C.scissor),h=C.scissorTest}else X.copy(Rt).multiplyScalar(Mt).round(),pt.copy(Qt).multiplyScalar(Mt).round(),h=de;if(rt!==0&&(et=O),Et.bindFramebuffer(J.FRAMEBUFFER,et)&&Et.drawBuffers(C,et),Et.viewport(X),Et.scissor(pt),Et.setScissorTest(h),it){let It=ee.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Z,It.__webglTexture,rt)}else if(Pt){let It=Z;for(let Ut=0;Ut<C.textures.length;Ut++){let te=ee.get(C.textures[Ut]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Ut,te.__webglTexture,rt,It)}}else if(C!==null&&rt!==0){let It=ee.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,It.__webglTexture,rt)}k=-1};function Ii(C){let Z=ee.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=He.textureFormatReadable(C.format),Z.__typeReadable=He.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,rt,et,it,Pt,Gt,It=0){if(!(C&&C.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let te=Et.getBoundFramebuffer(J.READ_FRAMEBUFFER);Et.bindFramebuffer(J.READ_FRAMEBUFFER,Ut);try{let ie=C.textures[It],ve=ie.format,Yt=ie.type;C.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+It);let ye=Ii(ie);if(ye.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-et&&rt>=0&&rt<=C.height-it&&J.readPixels(Z,rt,et,it,wt.convert(ve),wt.convert(Yt),Pt)}finally{Et.bindFramebuffer(J.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(C,Z,rt,et,it,Pt,Gt,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(Z>=0&&Z<=C.width-et&&rt>=0&&rt<=C.height-it){let te=Et.getBoundFramebuffer(J.READ_FRAMEBUFFER);Et.bindFramebuffer(J.READ_FRAMEBUFFER,Ut);let ie=C.textures[It],ve=ie.format,Yt=ie.type;C.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+It);let ye=Ii(ie);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Xe),J.bufferData(J.PIXEL_PACK_BUFFER,Pt.byteLength,J.STREAM_READ),J.readPixels(Z,rt,et,it,wt.convert(ve),wt.convert(Yt),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(J.READ_FRAMEBUFFER,te);let Be=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await gd(J,Be,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Xe),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Pt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Xe),J.deleteSync(Be),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,rt=0){let et=Math.pow(2,-rt),it=Math.floor(C.image.width*et),Pt=Math.floor(C.image.height*et),Gt=Z!==null?Z.x:0,It=Z!==null?Z.y:0;pe.setTexture2D(C,0),Et.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,rt,0,0,Gt,It,it,Pt),Et.unbindTexture()},this.copyTextureToTexture=function(C,Z,rt=null,et=null,it=0,Pt=0){let Gt,It,Ut,te,ie,ve,Yt,ye,Xe,Be=C.isCompressedTexture?C.mipmaps[Pt]:C.image;if(rt!==null)Gt=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,Ut=rt.isBox3?rt.max.z-rt.min.z:1,te=rt.min.x,ie=rt.min.y,ve=rt.isBox3?rt.min.z:0;else{let Pe=Math.pow(2,-it);Gt=Math.floor(C.width*Pe),It=Math.floor(C.height*Pe),C.isDataArrayTexture?Ut=Be.depth:C.isData3DTexture?Ut=Math.floor(Be.depth*Pe):Ut=1,te=0,ie=0,ve=0}et!==null?(Yt=et.x,ye=et.y,Xe=et.z):(Yt=0,ye=0,Xe=0);let Ue=wt.convert(Z.format),tn=wt.convert(Z.type),Ht;Z.isData3DTexture?(pe.setTexture3D(Z,0),Ht=J.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(pe.setTexture2DArray(Z,0),Ht=J.TEXTURE_2D_ARRAY):(pe.setTexture2D(Z,0),Ht=J.TEXTURE_2D),Et.activeTexture(J.TEXTURE0),Et.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,Z.flipY),Et.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Et.pixelStorei(J.UNPACK_ALIGNMENT,Z.unpackAlignment);let dn=Et.getParameter(J.UNPACK_ROW_LENGTH),Ie=Et.getParameter(J.UNPACK_IMAGE_HEIGHT),di=Et.getParameter(J.UNPACK_SKIP_PIXELS),sn=Et.getParameter(J.UNPACK_SKIP_ROWS),Ki=Et.getParameter(J.UNPACK_SKIP_IMAGES);Et.pixelStorei(J.UNPACK_ROW_LENGTH,Be.width),Et.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Be.height),Et.pixelStorei(J.UNPACK_SKIP_PIXELS,te),Et.pixelStorei(J.UNPACK_SKIP_ROWS,ie),Et.pixelStorei(J.UNPACK_SKIP_IMAGES,ve);let pi=C.isDataArrayTexture||C.isData3DTexture,Li=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let Pe=ee.get(C),Je=ee.get(Z),Mn=ee.get(Pe.__renderTarget),ze=ee.get(Je.__renderTarget);Et.bindFramebuffer(J.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let en=0;en<Ut;en++)pi&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ee.get(C).__webglTexture,it,ve+en),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ee.get(Z).__webglTexture,Pt,Xe+en)),J.blitFramebuffer(te,ie,te+Gt,ie+It,Yt,ye,Yt+Gt,ye+It,J.DEPTH_BUFFER_BIT,J.NEAREST);Et.bindFramebuffer(J.READ_FRAMEBUFFER,null),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(it!==0||C.isRenderTargetTexture||ee.has(C)){let Pe=ee.get(C),Je=ee.get(Z);Et.bindFramebuffer(J.READ_FRAMEBUFFER,I),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,G);for(let Mn=0;Mn<Ut;Mn++)pi?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Pe.__webglTexture,it,ve+Mn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Pe.__webglTexture,it),Li?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Je.__webglTexture,Pt,Xe+Mn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Je.__webglTexture,Pt),it!==0?J.blitFramebuffer(te,ie,te+Gt,ie+It,Yt,ye,Yt+Gt,ye+It,J.COLOR_BUFFER_BIT,J.NEAREST):Li?J.copyTexSubImage3D(Ht,Pt,Yt,ye,Xe+Mn,te,ie,Gt,It):J.copyTexSubImage2D(Ht,Pt,Yt,ye,te,ie,Gt,It);Et.bindFramebuffer(J.READ_FRAMEBUFFER,null),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Li?C.isDataTexture||C.isData3DTexture?J.texSubImage3D(Ht,Pt,Yt,ye,Xe,Gt,It,Ut,Ue,tn,Be.data):Z.isCompressedArrayTexture?J.compressedTexSubImage3D(Ht,Pt,Yt,ye,Xe,Be.width,Be.height,Ut,Ue,Be.data):J.texSubImage3D(Ht,Pt,Yt,ye,Xe,Gt,It,Ut,Ue,tn,Be):C.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Pt,Yt,ye,Gt,It,Ue,tn,Be.data):C.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Pt,Yt,ye,Be.width,Be.height,Ue,Be.data):J.texSubImage2D(J.TEXTURE_2D,Pt,Yt,ye,Gt,It,Ue,tn,Be);Et.pixelStorei(J.UNPACK_ROW_LENGTH,dn),Et.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ie),Et.pixelStorei(J.UNPACK_SKIP_PIXELS,di),Et.pixelStorei(J.UNPACK_SKIP_ROWS,sn),Et.pixelStorei(J.UNPACK_SKIP_IMAGES,Ki),Pt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&J.generateMipmap(Ht),Et.unbindTexture()},this.initRenderTarget=function(C){ee.get(C).__webglFramebuffer===void 0&&pe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?pe.setTextureCube(C,0):C.isData3DTexture?pe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?pe.setTexture2DArray(C,0):pe.setTexture2D(C,0),Et.unbindTexture()},this.resetState=function(){U=0,T=0,F=null,Et.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Xi=Math.PI*2,he=500,rn=60,vn=12,fs=Math.ceil((he+rn*2)/vn),hc=he+rn*2,cc=(()=>{let i=Math.hypot(-.08,1,.98);return{x:-.08/i,y:1/i,z:.98/i}})(),uc=-cc.x/cc.y,fc=cc.z/cc.y,Kt=(i,t,e)=>Math.max(t,Math.min(e,i)),qi=(i,t,e=0,n=0)=>{let s=[],r=0,o=0;for(;t+1<i.length;t+=2)r+=i[t],o+=i[t+1],s.push([r/10+e,o/10+n]);return s},Qe=i=>{let t=parseInt(i.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]};function ds(i){let t=0,e=[0];for(let n=1;n<i.length;n++)t+=Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1]),e.push(t);return e}function Ci(i,t,e){let n=1,s=i.length-1;for(;n<s;){let f=n+s>>1;t[f]<e?n=f+1:s=f}let r=n,o=t[r]-t[r-1]||1,a=(e-t[r-1])/o,l=i[r-1],c=i[r];return[l[0]+(c[0]-l[0])*a,l[1]+(c[1]-l[1])*a,(c[0]-l[0])/o,(c[1]-l[1])/o]}function Oo(i,t){let e=1e9;for(let n=1;n<t.length;n++){let s=t[n-1][0],r=t[n-1][1],o=t[n][0]-s,a=t[n][1]-r,l=o*o+a*a||1,c=Kt(((i[0]-s)*o+(i[1]-r)*a)/l,0,1),f=Math.hypot(s+o*c-i[0],r+a*c-i[1]);f<e&&(e=f)}return e}function ps(i,t){let e=ds(i),n=e[e.length-1],s=Math.max(1,Math.round(n/t)),r=[];for(let o=0;o<=s;o++){let a=Ci(i,e,n*o/s);r.push([a[0],a[1],n*o/s])}return r}function Bo(i,t){return i.map((e,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],o=Math.hypot(r[0]-s[0],r[1]-s[1])||1;return[e[0]-(r[1]-s[1])/o*t,e[1]+(r[0]-s[0])/o*t,e[2]||0]})}var Er=(i,t,e,n)=>t>i[0]-n&&t<i[2]+n&&e>i[1]-n&&e<i[3]+n,dc=i=>{let t=[1e9,1e9,-1e9,-1e9];for(let e of i)t[0]=Math.min(t[0],e[0]),t[1]=Math.min(t[1],e[1]),t[2]=Math.max(t[2],e[0]),t[3]=Math.max(t[3],e[1]);return t},q_={c:1,cc:1},ui=class{constructor(t){this.sz=t,this.d={};for(let e in t)this.d[e]=[];this.i=[],this.n=0}v(t){for(let e in this.sz){let n=t[e];if(this.sz[e]===1)this.d[e].push(n);else for(let s=0;s<this.sz[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}out(){let t={n:this.n,at:{}};for(let e in this.sz){let n=this.d[e];if(q_[e]){let s=this.sz[e],r=new Uint8Array(this.n*4);for(let o=0;o<this.n;o++)for(let a=0;a<s;a++)r[o*4+a]=Math.round(Kt(n[o*s+a],0,1)*255);t.at[e]=[r,4,1]}else t.at[e]=[new Float32Array(n),this.sz[e],0]}return t.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),t}};function Cr(i,t,e,n,s,r,o,a,l,c=0){let f=Math.cos(s),v=Math.sin(s),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(u=>[t+f*u[0]*r/2-v*u[1]*o/2,e+v*u[0]*r/2+f*u[1]*o/2]);for(let u=0;u<4;u++){let m=d[u],b=d[(u+1)%4],g=Math.hypot(b[0]-m[0],b[1]-m[1]),_=[(b[1]-m[1])/g,0,(b[0]-m[0])/g],M=[[m,n],[b,n],[b,n+a],[m,n+a]].map(R=>i.v({position:[R[0][0],R[1],-R[0][1]],normal:_,c:l,e:c}));i.quad(...M)}i.quad(...d.map(u=>i.v({position:[u[0],n+a,-u[1]],normal:[0,1,0],c:l,e:c})))}var Us=new $(-.08,1,.98).normalize(),ue={uN:{value:0},uSun:{value:Us},uFog:{value:new xe("#cdd9e2")},uFogR:{value:new Vt(240,620)},uCar:{value:new $},uDir:{value:new Vt(1,0)},uTime:{value:0},uBrake:{value:0},uSpot:{value:new Ee(0,0,10,1)},uPho:{value:0},uLow:{value:0},uPh:{value:null},uPf:{value:null},uPm:{value:new Ee},uPn:{value:new Ee},uPc:{value:new Ee(0,0,1,1)},uS0:{value:null},uS1:{value:null},uA0:{value:null},uSc:{value:new Ee(0,0,1,0)},uSd:{value:new Ee(0,0,1,0)},uSe:{value:new Ee(0,1,1,0)},uCut:{value:0}},Hn=`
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
`,sp=new Ne({uniforms:ue,depthTest:!1,depthWrite:!1,side:Ye,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Hn+pc+`varying vec3 vP;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), px=max(fwidth(q.x),fwidth(q.y)); vec3 c=vec3(.66,.65,.61); c*=.92+.16*vn(q*.35); float s=sunAt(vP,0.); c*=E(.714*s*(1.-uN),1.);
    vec4 f=phG(q), n=phB(q,d,px); vec3 h=f.rgb; h=mix(h,n.rgb,n.a); h=fine(h,q,px); h=sh2(h,mix(1.,s,(1.-uN)*.92)); c=mix(c,h,max(f.a,n.a)); gl_FragColor=vec4(fog(light(c,vP),vP),1.); }`}),rp=new Ne({uniforms:ue,depthTest:!1,depthWrite:!1,side:Ye,transparent:!1,blending:bo,blendSrc:yr,blendDst:Mr,blendSrcAlpha:wo,blendDstAlpha:Ao,vertexShader:`attribute vec3 c; attribute float t; attribute float k; varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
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
    float s=sunAt(vP,0.), o=mix(1.,aoAt(vP),.55); c*=E(.714*s*(1.-uN),o); c=light(c,vP); gl_FragColor=vec4(fog(c,vP),a); }`}),op=new Ne({uniforms:ue,side:Ye,vertexShader:`attribute vec3 c; attribute float t; attribute float sh; varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vC=c; vT=t; vH=sh; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Hn+`varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz;
    if(vT<1.5){ c*=1.10*(.96+.08*vn(q*.22)); c*=1.+nr*(.10*(h21(floor(q*34.))-.5)); }
    c*=E(.714*(1.-uN)*(1.-smoothstep(.3,.7,vH)),1.); c=light(c,vP); gl_FragColor=vec4(fog(c,vP),1.); }`}),hu=new Ne({uniforms:ue,depthTest:!1,depthWrite:!1,transparent:!1,blending:bo,blendSrc:yr,blendDst:Mr,blendSrcAlpha:wo,blendDstAlpha:Ao,side:Ye,stencilWrite:!0,stencilRef:1,stencilFunc:517,stencilZPass:7681,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Hn+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); float a=.38*(1.-uN)*(1.-smoothstep(uFogR.x*.6,uFogR.y*.8,d)); gl_FragColor=vec4(.10,.14,.24,a); }"});function fi(i){return new Ne(Object.assign({uniforms:ue,side:Ye,defines:{},vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN; varying float vT;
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
      if(vT>.5){ float fp=fwidth(vP.x)+fwidth(vP.y)+fwidth(vP.z), q=1.-smoothstep(.12,.40,fp), q2=1.-smoothstep(.05,.18,fp), q3=1.-smoothstep(.02,.07,fp); // \u8449\u306E\u304B\u305F\u307E\u308A\uFF1A3\u3064\u306E\u7D30\u304B\u3055\u306E\u7ACB\u4F53\u306E\u6A21\u69D8\u3067\u3001\u660E\u308B\u3044\u8449\u5148\u3068\u6697\u3044\u3059\u304D\u9593\u3092\u4F5C\u308A\u3001\u3075\u3061\u3092\u6B20\u3051\u3055\u305B\u308B
        float t=.5+(vn3(vP*1.7)-.5)*.9*q+(vn3(vP*4.6+9.)-.5)*.75*q2+(vn3(vP*13.+3.)-.5)*.55*q3, rim=1.-abs(dot(n,normalize(vP-cameraPosition))); if(q2>.15&&t<.62*smoothstep(.42,1.,rim)-.02) discard;
        t=clamp(t,0.,1.); a*=mix(vec3(.92),mix(vec3(.30,.36,.34),vec3(1.32,1.24,1.02),t),q); g=g*.62+.50*(t-.30); am*=.50+.62*smoothstep(-.7,.9,n.y); } // \u8449\u306E\u304B\u305F\u307E\u308A
      float s=max(g,0.)*sunAt(P,.15)*(1.-uN); vec3 b=a*EW(s,am), c=light(b,vP);
      #ifdef CAR
        { vec3 v=normalize(vP-cameraPosition), r=reflect(v,n); float F=.05+.55*pow(1.-max(-dot(v,n),0.),4.); vec3 k=mix(vec3(.45,.46,.47),mix(vec3(.80,.86,.91),vec3(.40,.58,.80),smoothstep(.0,.8,r.y)),smoothstep(-.05,.10,r.y)); b=mix(b,k,F*(1.-uN)); b+=vec3(1.,.95,.85)*pow(max(dot(r,uSun),0.),60.)*.7*sunAt(P,.15)*(1.-uN); c=mix(b,b*vec3(.46,.48,.58),uN); }
      #endif
      float e=min(vE,1.)*uN*(vE>1.5?0.:1.); if(vE>1.5) e=max(uBrake,.55*uN);
      c=mix(c,vC*1.12,e); gl_FragColor=vec4(fog(c,vP),1.); }`},i||{}))}var ap=new Ne({uniforms:ue,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Hn+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); gl_FragColor=vec4(mix(vec3(.09,.10,.11),vec3(.02),uN),.70*(1.-smoothstep(50.,130.,d))); }"}),lp=new Ne({uniforms:ue,side:xn,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p; }",fragmentShader:Hn+`varying vec3 vD; float fb(vec2 p){ return vn(p)*.50+vn(p*2.1+5.)*.26+vn(p*4.3+11.)*.14+vn(p*8.9+23.)*.07+vn(p*18.+31.)*.03; }
  void main(){ vec3 d=normalize(vD); float h=clamp(d.y,0.,1.), su=max(dot(d,uSun),0.);
    vec3 day=mix(uFog,vec3(.56,.72,.88),smoothstep(0.,.22,h)); day=mix(day,vec3(.27,.47,.75),smoothstep(.12,.85,h)); day+=vec3(.30,.26,.18)*pow(su,6.)*.35+vec3(1.,.97,.9)*smoothstep(.9994,.9998,su);
    vec2 q=d.xz/(d.y+.16)*vec2(1.,1.35)+uTime*.0012; float c=fb(q*1.25), c2=fb(q*1.25+vec2(uSe.x,uSe.y)*.16); float a=smoothstep(.50,.72,c)*smoothstep(.015,.16,h); vec3 cl=mix(vec3(.72,.76,.82),vec3(1.,.995,.98),clamp(.62+(c-c2)*3.2,0.,1.)); day=mix(day,cl,a*.90);
    vec3 ngt=mix(uFog,vec3(.03,.045,.10),pow(h,.5)); float st=step(.9975,h21(floor(d.xz/(d.y+.3)*190.)))*smoothstep(.08,.4,h); ngt+=st*.55;
    gl_FragColor=vec4(mix(day,ngt,uN),1.); }`}),cp=new Ne({uniforms:ue,side:Ye,vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; flat varying vec3 vN;
  void main(){ vC=c; vE=e; vN=normal; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Hn+pc+`varying vec3 vC; varying float vE; varying vec3 vP; flat varying vec3 vN;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), px=max(fwidth(q.x),fwidth(q.y)); vec4 n=uPho>.01?phS(q,d,px):vec4(0.); if(vE>.0001&&vE<.001&&n.a>.5) discard; cut(vP); vec3 N=normalize(vN); if(N.y<0.) N=-N; bool fl=N.y>.985, up=N.y>.3;
    vec2 sd=normalize(N.xz+vec2(1e-5,0.)); float r=dot(q,sd)/max(N.y,.3), t=dot(q,vec2(-sd.y,sd.x)); float day=1.-uN;
    float a1=1.-smoothstep(.10,.34,px), a2=1.-smoothstep(.03,.10,px);
    // \u5C4B\u6839\u6750\uFF1A\u74E6\u30FB\u30B9\u30EC\u30FC\u30C8\u306E\u6BB5\u3068\u7D99\u304E\u76EE\u3002\u5E73\u3089\u306A\u5C4B\u6839\u306F\u9632\u6C34\u306E\u7D99\u304E\u76EE
    float det=1.; if(!fl&&up){ float f1=fract(r/.27), rw=floor(r/.27); det=1.-.12*smoothstep(.72,.98,f1)*a1+.04*(1.-f1)*a1; det*=1.-.05*smoothstep(.40,.49,abs(fract(t/.30+.5*mod(rw,2.))-.5))*a2; det*=1.+(h21(vec2(floor(t/.30+.5*mod(rw,2.)),rw))-.5)*.10*a2; }
    else if(fl){ det=1.-.07*a1*max(smoothstep(.485,.5,abs(fract(t/2.4)-.5)),smoothstep(.485,.5,abs(fract(r/2.4)-.5))); }
    bool rm=vE>.002&&vE<.0035; float s=sunAt(vP+N*.12,rm?.70:fl?.10:.75); if(rm) n.a=0.; else if(vE>.0035&&vE<.005) s=0.;
    vec3 g=vC*(.93+.10*vn(q*1.3)+.08*(vn(q*7.)-.5)*a2)*det*E(max(dot(N,uSun),0.)*s*day,.80+.20*N.y);
    vec3 ph=fine(n.rgb,q,px)*mix(1.,det,.75); ph=sh2(ph,mix(1.,s,day*.92));
    vec3 c=light(up?mix(g,ph,n.a):g,vP); float e=vE>.01?min(vE,1.)*uN:0.; gl_FragColor=vec4(fog(mix(c,vC*1.12,e),vP),1.); }`}),uu=new Ne({uniforms:ue,side:Ye,vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN;
  void main(){ vC=c; vE=e; vN=normal; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Hn+pc+`varying vec3 vC; varying float vE; varying vec3 vP; varying vec3 vN;
  void main(){ cut(vP); vec3 N=normalize(vN); float d=distance(vP,cameraPosition), s=sunAt(vP+N*.3,.4); vec3 b=vC*E(max(dot(N,uSun),0.)*s*(1.-uN),.78+.22*N.y); if(vE>.5&&uPho>.01){ vec4 f=phG(vP.xz), n=phS(vP.xz,d,max(fwidth(vP.x),fwidth(vP.z))); float w=1.-uLow*(1.-smoothstep(28.,72.,d)); if(vE>1.5){ if(max(f.a,n.a)*w>.5) discard; } else { b=mix(b,f.rgb,f.a*w); b=mix(b,n.rgb,n.a*w); } } gl_FragColor=vec4(fog(light(b,vP),vP),1.); }`});function ge(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Float32Array(n),o=typeof t=="string"?Qe(t):t;for(let a=0;a<n;a++)s.set(o,a*3),r[a]=e||0;return i.setAttribute("c",new Fe(s,3)),i.setAttribute("e",new Fe(r,1)),i.deleteAttribute("uv"),i}function Kn(i){let t={position:[],normal:[],c:[],e:[]},e=[],n=0;for(let r of i){for(let a in t){let l=r.attributes[a].array;for(let c=0;c<l.length;c++)t[a].push(l[c])}let o=r.attributes.position.count;if(r.index)for(let a of r.index.array)e.push(a+n);else for(let a=0;a<o;a++)e.push(a+n);n+=o}let s=new Ge;for(let r in t)s.setAttribute(r,new Fe(new Float32Array(t[r]),r==="e"?1:3));return s.setIndex(e),s}var fu=[1,0,1],Y_="#a3a29c",hp=()=>Kn([ge(new In(.018,.028,.45,5).translate(0,.22,0),"#6b5a48"),ge(new Is(.3,1).scale(1,.95,1).translate(.02,.66,0),fu),ge(new Is(.22,1).translate(-.14,.5,.1),fu),ge(new Is(.2,1).translate(.16,.52,-.08),fu)]),up=()=>Kn([ge(new In(.11,.16,9.2,7).translate(0,4.6,0),Y_),ge(new Ce(.1,.1,1.7).translate(0,8.7,0),"#7d8186"),ge(new Ce(.1,.1,1.3).translate(0,7.9,0),"#7d8186"),ge(new In(.24,.24,.75,8).translate(.38,7.1,0),"#8d9396"),ge(new Ce(.19,1.5,.36).translate(0,2.4,0),"#d8d3c4")]);var Fs=256,mc=35.75,du=139.706,pu=Math.cos(mc*Math.PI/180)*111319.49,mu=110940,fp=i=>mc+i/mu,dp=i=>du+i/pu,gu=(i,t)=>[(t-du)*pu,(i-mc)*mu],gs=(i,t=18)=>(du+i/pu+180)/360*2**t,ms=(i,t=18)=>(1-Math.asinh(Math.tan((mc+i/mu)*Math.PI/180))/Math.PI)/2*2**t,Z_="https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/",Rr=(i,t)=>(i%t+t)%t;function xu(i,t,e,n,s,r){let o=1/Math.abs(ms(1,t)-ms(0,t)),a=null,l=new ki,c=new Vi(-1,1,1,-1,0,1),f=new oi({depthTest:!1,depthWrite:!1}),v=new ce(new ai(2,2),f);v.frustumCulled=!1,l.add(v);let d=new Array(e*e).fill(null),u=[],m=[],b=new Map,g=0,_=0,M=0,R=0,y=()=>{if(a)return!0;if(i.capabilities.maxTextureSize<e*Fs)return!1;a=new gn(e*Fs,e*Fs,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:li,magFilter:je,wrapS:Ts,wrapT:Ts,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())});let D=i.getRenderTarget();return i.setRenderTarget(a),i.setClearColor(0,0),i.clear(),i.setRenderTarget(D),s.value=a.texture,!0};function L(D){let A=(gs(500,t)-gs(-500,t))/1e3,B=(ms(D-400,t)-ms(D+400,t))/800,N=gs(0,t)/e,O=ms(D,t)+B*D,I=-O/e;r.value.set(A/e,N-Math.floor(N),-B/e,I-Math.floor(I))}function w(D,A,B){let N=gs(D,t),O=ms(A,t),I=Math.min(B/o,e/2-1),G=[];for(let U=Math.floor(N-I);U<=Math.floor(N+I);U++)for(let T=Math.floor(O-I);T<=Math.floor(O+I);T++){let F=d[Rr(T,e)*e+Rr(U,e)],k=U+"/"+T;(!F||F.id!==k)&&(b.get(k)||0)<3&&G.push([Math.hypot(U+.5-N,T+.5-O),U,T,k])}G.sort((U,T)=>U[0]-T[0]),R=G.length+g;for(let[,U,T,F]of G){if(g>=n)break;let k={id:F},W=Rr(T,e)*e+Rr(U,e);d[W]&&m.push([U,T]),d[W]=k,g++;let X=new Image;X.crossOrigin="anonymous",X.decoding="async",X.onload=()=>{g--,b.delete(F),d[W]===k&&u.push([X,U,T,k,W])},X.onerror=()=>{g--,M++,b.set(F,(b.get(F)||0)+1),d[W]===k&&(d[W]=null)},X.src=Z_+t+"/"+U+"/"+T+".jpg"}}let p=()=>{b.clear(),M=0};function S(D){if(!u.length&&!m.length)return!1;let A=i.getRenderTarget(),B=i.autoClear,N=[];i.autoClear=!1;let O=(I,G)=>{a.viewport.set(Rr(I,e)*Fs,Rr(-G-1,e)*Fs,Fs,Fs),a.scissor.copy(a.viewport),a.scissorTest=!0};for(;u.length&&N.length<D;){let I=u.shift();d[I[4]]===I[3]&&N.push(I)}if(m.length){i.setClearColor(0,0);for(let[I,G]of m.splice(0))O(I,G),i.setRenderTarget(a),i.clear(!0,!1,!1)}return N.forEach(([I,G,U],T)=>{let F=new mn(I);F.generateMipmaps=!1,F.minFilter=F.magFilter=je,F.needsUpdate=!0,f.map=F,f.needsUpdate=!0,O(G,U),a.texture.generateMipmaps=T===N.length-1,i.setRenderTarget(a),i.render(l,c),F.dispose(),_++}),a.texture.generateMipmaps=!0,i.setRenderTarget(A),i.autoClear=B,!0}return{start:y,pos:L,near:w,flush:S,retry:p,m1:o,R:(e/2-1)*o,left:()=>R,count:()=>[_,M]}}var J_=`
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
`,gc=new Ne({uniforms:ue,side:bi,defines:{},vertexShader:`
  attribute vec2 a; attribute vec4 w; attribute vec3 c; attribute vec2 n2;
  varying vec2 vA; flat varying vec4 vW; flat varying vec3 vNN; varying vec3 vC; varying vec3 vP;
  void main(){ vA=a; vW=w; vC=c; vNN=vec3(n2.x,0.,n2.y); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Hn+J_+`
  void main(){ cut(vP);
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
  }`});var pp=`(()=>{function Kt(t,e,n=2){let o=e&&e.length,r=o?e[0]*n:t.length,c=tn(t,0,r,n,!0),f=[];if(!c||c.next===c.prev)return f;let i,u,l;if(o&&(c=Hn(t,e,c,n)),t.length>80*n){i=t[0],u=t[1];let x=i,a=u;for(let v=n;v<r;v+=n){let g=t[v],b=t[v+1];g<i&&(i=g),b<u&&(u=b),g>x&&(x=g),b>a&&(a=b)}l=Math.max(x-i,a-u),l=l!==0?32767/l:0}return pt(c,f,n,i,u,l,0),f}function tn(t,e,n,o,r){let c;if(r===On(t,e,n,o)>0)for(let f=e;f<n;f+=o)c=qt(f/o|0,t[f],t[f+1],c);else for(let f=n-o;f>=e;f-=o)c=qt(f/o|0,t[f],t[f+1],c);return c&&it(c,c.next)&&(yt(c),c=c.next),c}function rt(t,e){if(!t)return t;e||(e=t);let n=t,o;do if(o=!1,!n.steiner&&(it(n,n.next)||W(n.prev,n,n.next)===0)){if(yt(n),n=e=n.prev,n===n.next)break;o=!0}else n=n.next;while(o||n!==e);return e}function pt(t,e,n,o,r,c,f){if(!t)return;!f&&c&&Gn(t,o,r,c);let i=t;for(;t.prev!==t.next;){let u=t.prev,l=t.next;if(c?Ln(t,o,r,c):Fn(t)){e.push(u.i,t.i,l.i),yt(t),t=l.next,i=l.next;continue}if(t=l,t===i){f?f===1?(t=Tn(rt(t),e),pt(t,e,n,o,r,c,2)):f===2&&En(t,e,n,o,r,c):pt(rt(t),e,n,o,r,c,1);break}}}function Fn(t){let e=t.prev,n=t,o=t.next;if(W(e,n,o)>=0)return!1;let r=e.x,c=n.x,f=o.x,i=e.y,u=n.y,l=o.y,x=Math.min(r,c,f),a=Math.min(i,u,l),v=Math.max(r,c,f),g=Math.max(i,u,l),b=o.next;for(;b!==e;){if(b.x>=x&&b.x<=v&&b.y>=a&&b.y<=g&&at(r,i,c,u,f,l,b.x,b.y)&&W(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function Ln(t,e,n,o){let r=t.prev,c=t,f=t.next;if(W(r,c,f)>=0)return!1;let i=r.x,u=c.x,l=f.x,x=r.y,a=c.y,v=f.y,g=Math.min(i,u,l),b=Math.min(x,a,v),L=Math.max(i,u,l),P=Math.max(x,a,v),Z=Wt(g,b,e,n,o),k=Wt(L,P,e,n,o),M=t.prevZ,d=t.nextZ;for(;M&&M.z>=Z&&d&&d.z<=k;){if(M.x>=g&&M.x<=L&&M.y>=b&&M.y<=P&&M!==r&&M!==f&&at(i,x,u,a,l,v,M.x,M.y)&&W(M.prev,M,M.next)>=0||(M=M.prevZ,d.x>=g&&d.x<=L&&d.y>=b&&d.y<=P&&d!==r&&d!==f&&at(i,x,u,a,l,v,d.x,d.y)&&W(d.prev,d,d.next)>=0))return!1;d=d.nextZ}for(;M&&M.z>=Z;){if(M.x>=g&&M.x<=L&&M.y>=b&&M.y<=P&&M!==r&&M!==f&&at(i,x,u,a,l,v,M.x,M.y)&&W(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;d&&d.z<=k;){if(d.x>=g&&d.x<=L&&d.y>=b&&d.y<=P&&d!==r&&d!==f&&at(i,x,u,a,l,v,d.x,d.y)&&W(d.prev,d,d.next)>=0)return!1;d=d.nextZ}return!0}function Tn(t,e){let n=t;do{let o=n.prev,r=n.next.next;!it(o,r)&&en(o,n,n.next,r)&&Mt(o,r)&&Mt(r,o)&&(e.push(o.i,n.i,r.i),yt(n),yt(n.next),n=t=r),n=n.next}while(n!==t);return rt(n)}function En(t,e,n,o,r,c){let f=t;do{let i=f.next.next;for(;i!==f.prev;){if(f.i!==i.i&&Wn(f,i)){let u=on(f,i);f=rt(f,f.next),u=rt(u,u.next),pt(f,e,n,o,r,c,0),pt(u,e,n,o,r,c,0);return}i=i.next}f=f.next}while(f!==t)}function Hn(t,e,n,o){let r=[];for(let c=0,f=e.length;c<f;c++){let i=e[c]*o,u=c<f-1?e[c+1]*o:t.length,l=tn(t,i,u,o,!1);l===l.next&&(l.steiner=!0),r.push(Cn(l))}r.sort(zn);for(let c=0;c<r.length;c++)n=Pn(r[c],n);return n}function zn(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let o=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=o-r}return n}function Pn(t,e){let n=Rn(t,e);if(!n)return e;let o=on(n,t);return rt(o,o.next),rt(n,n.next)}function Rn(t,e){let n=e,o=t.x,r=t.y,c=-1/0,f;if(it(t,n))return n;do{if(it(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let a=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(a<=o&&a>c&&(c=a,f=n.x<n.next.x?n:n.next,a===o))return f}n=n.next}while(n!==e);if(!f)return null;let i=f,u=f.x,l=f.y,x=1/0;n=f;do{if(o>=n.x&&n.x>=u&&o!==n.x&&nn(r<l?o:c,r,u,l,r<l?c:o,r,n.x,n.y)){let a=Math.abs(r-n.y)/(o-n.x);Mt(n,t)&&(a<x||a===x&&(n.x>f.x||n.x===f.x&&Un(f,n)))&&(f=n,x=a)}n=n.next}while(n!==i);return f}function Un(t,e){return W(t.prev,t,e.prev)<0&&W(e.next,t,t.next)<0}function Gn(t,e,n,o){let r=t;do r.z===0&&(r.z=Wt(r.x,r.y,e,n,o)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,In(r)}function In(t){let e,n=1;do{let o=t,r;t=null;let c=null;for(e=0;o;){e++;let f=o,i=0;for(let l=0;l<n&&(i++,f=f.nextZ,!!f);l++);let u=n;for(;i>0||u>0&&f;)i!==0&&(u===0||!f||o.z<=f.z)?(r=o,o=o.nextZ,i--):(r=f,f=f.nextZ,u--),c?c.nextZ=r:t=r,r.prevZ=c,c=r;o=f}c.nextZ=null,n*=2}while(e>1);return t}function Wt(t,e,n,o,r){return t=(t-n)*r|0,e=(e-o)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Cn(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function nn(t,e,n,o,r,c,f,i){return(r-f)*(e-i)>=(t-f)*(c-i)&&(t-f)*(o-i)>=(n-f)*(e-i)&&(n-f)*(c-i)>=(r-f)*(o-i)}function at(t,e,n,o,r,c,f,i){return!(t===f&&e===i)&&nn(t,e,n,o,r,c,f,i)}function Wn(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!jn(t,e)&&(Mt(t,e)&&Mt(e,t)&&Kn(t,e)&&(W(t.prev,t,e.prev)||W(t,e.prev,e))||it(t,e)&&W(t.prev,t,t.next)>0&&W(e.prev,e,e.next)>0)}function W(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function it(t,e){return t.x===e.x&&t.y===e.y}function en(t,e,n,o){let r=Tt(W(t,e,n)),c=Tt(W(t,e,o)),f=Tt(W(n,o,t)),i=Tt(W(n,o,e));return!!(r!==c&&f!==i||r===0&&Lt(t,n,e)||c===0&&Lt(t,o,e)||f===0&&Lt(n,t,o)||i===0&&Lt(n,e,o))}function Lt(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Tt(t){return t>0?1:t<0?-1:0}function jn(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&en(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Mt(t,e){return W(t.prev,t,t.next)<0?W(t,e,t.next)>=0&&W(t,t.prev,e)>=0:W(t,e,t.prev)<0||W(t,t.next,e)<0}function Kn(t,e){let n=t,o=!1,r=(t.x+e.x)/2,c=(t.y+e.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&r<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(o=!o),n=n.next;while(n!==t);return o}function on(t,e){let n=jt(t.i,t.x,t.y),o=jt(e.i,e.x,e.y),r=t.next,c=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,o.next=n,n.prev=o,c.next=o,o.prev=c,o}function qt(t,e,n,o){let r=jt(t,e,n);return o?(r.next=o.next,r.prev=o,o.next.prev=r,o.next=r):(r.prev=r,r.next=r),r}function yt(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function jt(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function On(t,e,n,o){let r=0;for(let c=e,f=n-o;c<n;c+=o)r+=(t[f]-t[c])*(t[c+1]+t[f+1]),f=c;return r}var rn=Math.PI*2,ct=500,mt=60,gt=12,sn=Math.ceil((ct+mt*2)/gt),lt=ct+mt*2,Et=(()=>{let t=Math.hypot(-.08,1,.98);return{x:-.08/t,y:1/t,z:.98/t}})(),cn=-Et.x/Et.y,fn=Et.z/Et.y,vt=(t,e,n)=>Math.max(e,Math.min(n,t)),bt=(t,e,n=0,o=0)=>{let r=[],c=0,f=0;for(;e+1<t.length;e+=2)c+=t[e],f+=t[e+1],r.push([c/10+n,f/10+o]);return r},U=t=>{let e=parseInt(t.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]};function Ht(t){let e=0,n=[0];for(let o=1;o<t.length;o++)e+=Math.hypot(t[o][0]-t[o-1][0],t[o][1]-t[o-1][1]),n.push(e);return n}function ut(t,e,n){let o=1,r=t.length-1;for(;o<r;){let x=o+r>>1;e[x]<n?o=x+1:r=x}let c=o,f=e[c]-e[c-1]||1,i=(n-e[c-1])/f,u=t[c-1],l=t[c];return[u[0]+(l[0]-u[0])*i,u[1]+(l[1]-u[1])*i,(l[0]-u[0])/f,(l[1]-u[1])/f]}var Ot=(t,e)=>t.map((n,o)=>{let r=t[Math.max(0,o-1)],c=t[Math.min(t.length-1,o+1)],f=-(c[1]-r[1]),i=c[0]-r[0],u=Math.hypot(f,i)||1;f/=u,i/=u;let l=1;if(o&&o<t.length-1){let x=Math.hypot(n[0]-r[0],n[1]-r[1])||1,a=(-(n[1]-r[1])*f+(n[0]-r[0])*i)/x;l=1/Math.max(.6,a)}return[n[0]+f*e*l,n[1]+i*e*l]});function zt(t,e){let n=1e9;for(let o=1;o<e.length;o++){let r=e[o-1][0],c=e[o-1][1],f=e[o][0]-r,i=e[o][1]-c,u=f*f+i*i||1,l=vt(((t[0]-r)*f+(t[1]-c)*i)/u,0,1),x=Math.hypot(r+f*l-t[0],c+i*l-t[1]);x<n&&(n=x)}return n}var dt=(t,e,n,o)=>e>t[0]-o&&e<t[2]+o&&n>t[1]-o&&n<t[3]+o,ln=t=>{let e=[1e9,1e9,-1e9,-1e9];for(let n of t)e[0]=Math.min(e[0],n[0]),e[1]=Math.min(e[1],n[1]),e[2]=Math.max(e[2],n[0]),e[3]=Math.max(e[3],n[1]);return e},Sn={c:1,cc:1},st=class{constructor(e){this.sz=e,this.d={};for(let n in e)this.d[n]=[];this.i=[],this.n=0}v(e){for(let n in this.sz){let o=e[n];if(this.sz[n]===1)this.d[n].push(o);else for(let r=0;r<this.sz[n];r++)this.d[n].push(o[r])}return this.n++}tri(e,n,o){this.i.push(e,n,o)}quad(e,n,o,r){this.i.push(e,n,o,e,o,r)}out(){let e={n:this.n,at:{}};for(let n in this.sz){let o=this.d[n];if(Sn[n]){let r=this.sz[n],c=new Uint8Array(this.n*4);for(let f=0;f<this.n;f++)for(let i=0;i<r;i++)c[f*4+i]=Math.round(vt(o[f*r+i],0,1)*255);e.at[n]=[c,4,1]}else e.at[n]=[new Float32Array(o),this.sz[n],0]}return e.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),e}};function St(t,e,n,o,r,c,f,i,u,l=0){let x=Math.cos(r),a=Math.sin(r),v=[[-1,-1],[1,-1],[1,1],[-1,1]].map(g=>[e+x*g[0]*c/2-a*g[1]*f/2,n+a*g[0]*c/2+x*g[1]*f/2]);for(let g=0;g<4;g++){let b=v[g],L=v[(g+1)%4],P=Math.hypot(L[0]-b[0],L[1]-b[1]),Z=[(L[1]-b[1])/P,0,(L[0]-b[0])/P],k=[[b,o],[L,o],[L,o+i],[b,o+i]].map(M=>t.v({position:[M[0][0],M[1],-M[0][1]],normal:Z,c:u,e:l}));t.quad(...k)}t.quad(...v.map(g=>t.v({position:[g[0],o+i,-g[1]],normal:[0,1,0],c:u,e:l})))}function un(t,e,n,o,r){let c=new Uint32Array(r*r+1),f=x=>vt(x,0,r-1),i=x=>{let a=x*5;return[f(Math.floor((Math.min(t[a],t[a+2])-n)/gt)),f(Math.floor((Math.max(t[a],t[a+2])-n)/gt)),f(Math.floor((Math.min(t[a+1],t[a+3])-o)/gt)),f(Math.floor((Math.max(t[a+1],t[a+3])-o)/gt))]};for(let x=0;x<e;x++){let a=i(x);for(let v=a[0];v<=a[1];v++)for(let g=a[2];g<=a[3];g++)c[v*r+g+1]++}for(let x=0;x<r*r;x++)c[x+1]+=c[x];let u=c.slice(),l=new Uint32Array(c[r*r]);for(let x=0;x<e;x++){let a=i(x);for(let v=a[0];v<=a[1];v++)for(let g=a[2];g<=a[3];g++)l[u[v*r+g]++]=x}return[c,l]}var Rt=1,Bt=()=>(Rt=Rt*16807%2147483647,Rt/2147483647),Pt=t=>t[Math.floor(Bt()*t.length)],Vn=["#e9e4da","#dcd6c8","#cfc8bb","#f0eee9","#c9bfae","#b9b2a6","#d8cbb5","#a89f94","#e3ddd6","#8f877e","#d3d8d6"].map(U),Bn=["#e8e6e1","#d9d4cb","#c8a98c","#b98c6e","#dcdad6","#a7a39d","#cfc3b2","#e2dccf","#9f7f6a"].map(U),Xn=["#dfe1e2","#cfd2d4","#c9b8a6","#b7bcc0","#e6e0d6"].map(U),Jn=["#dedbd3","#cfccc4","#e6e2d8"].map(U),hn=["#4c5157","#5d5550","#6b4a3f","#3f4a57","#59605a","#7a6a5d","#454545","#51606b","#6d625a"].map(U),xn=["#b9bcbb","#a9adac","#9fb0a6","#c4c3be","#aeb4b0"].map(U),Xt=t=>{let e=[];for(let r of t)e.push(r[0],r[1]);let n=Kt(e,null,2),o=[];for(let r=0;r<n.length;r+=3)o.push([n[r],n[r+1],n[r+2]]);return o},D=null;function Qn(t,e,n,o,r,c,f,i,u){let l=e[0],x=e[1],a=e[2]/10*Math.PI/180,v=Math.cos(a),g=Math.sin(a),b=(z,G)=>[l+v*z-g*G,x+g*z+v*G],L=.32,P=(o-n)/(c/2),Z=n-L*P,k=r/2+L,M=c/2+L,d=f===1?k:Math.max(.05,r/2-c*.42),B=(z,G)=>{let O=z.map(j=>{let N=b(j[0],j[1]);return t.v({position:[N[0],j[2],-N[1]],normal:G,c:u,e:0})});for(let j=1;j+1<O.length;j++)t.tri(O[0],O[j],O[j+1])},J=(z,G)=>{let O=[v*z-g*G,g*z+v*G],j=Math.hypot(1,P);return[O[0]*P/j,1/j,-O[1]*P/j]};B([[-d,0,o],[d,0,o],[k,M,Z],[-k,M,Z]],J(0,1)),B([[-d,0,o],[d,0,o],[k,-M,Z],[-k,-M,Z]],J(0,-1));let X=(z,G,O)=>{let j=[v*O[0]-g*O[1],0,-(g*O[0]+v*O[1])],N=u.map(nt=>nt*.55+.3),ft=[z,G,[G[0],G[1],G[2]-.17],[z[0],z[1],z[2]-.17]].map(nt=>{let wt=b(nt[0],nt[1]);return t.v({position:[wt[0],nt[2],-wt[1]],normal:j,c:N,e:.003})});t.quad(...ft)};X([-k,M,Z],[k,M,Z],[0,1]),X([-k,-M,Z],[k,-M,Z],[0,-1]);for(let z of[1,-1])f===2?X([z*k,-M,Z],[z*k,M,Z],[z,0]):(X([z*k,-M,Z],[z*k,0,o],[z,0]),X([z*k,0,o],[z*k,M,Z],[z,0]));if(f===2)B([[d,0,o],[k,M,Z],[k,-M,Z]],J(1,0)),B([[-d,0,o],[-k,M,Z],[-k,-M,Z]],J(-1,0));else for(let z of[1,-1]){let G=[[z*r/2,c/2,n],[z*r/2,-c/2,n],[z*r/2,0,o]],O=[v*z,0,-g*z],j=G.map(N=>{let ft=b(N[0],N[1]);return t.v({position:[ft[0],N[2],-ft[1]],normal:O,c:i,e:0})});t.tri(j[0],j[1],j[2])}}var an=(t,e)=>t===0?e>5?.3:0:e>6?.55:.3;function _n(t,e,n,o,r){let c=e.length,f=.22,i=r.map(l=>l*.6+.32),u=e.map((l,x)=>{let a=e[(x+c-1)%c],v=e[(x+1)%c],g=l[0]-a[0],b=l[1]-a[1],L=v[0]-l[0],P=v[1]-l[1],Z=Math.hypot(g,b)||1,k=Math.hypot(L,P)||1;g/=Z,b/=Z,L/=k,P/=k;let M=-b-P,d=g+L,B=Math.hypot(M,d)||1;M/=B,d/=B;let J=f/Math.max(.5,-b*M+g*d);return[l[0]+M*J,l[1]+d*J]});for(let l=0;l<c;l++){let x=(l+1)%c,a=e[l],v=e[x],g=u[l],b=u[x],L=Math.hypot(v[0]-a[0],v[1]-a[1]);if(L<.4)continue;let P=[-(v[1]-a[1])/L,0,-(v[0]-a[0])/L],Z=(B,J,X,z)=>t.v({position:[B[0],J,-B[1]],normal:X,c:i,e:z}),k=[0,1,0];t.quad(Z(a,n,k,.003),Z(v,n,k,.003),Z(b,n,k,.003),Z(g,n,k,.003)),t.quad(Z(g,n,P,.003),Z(b,n,P,.003),Z(b,n-o,P,.003),Z(g,n-o,P,.003));let M=cn*o,d=fn*o;if(P[0]*M-P[2]*d>.12*o){let B=n-o+.03;t.quad(Z(g,B,k,.004),Z(b,B,k,.004),Z([b[0]+M,b[1]+d],B,k,.004),Z([g[0]+M,g[1]+d],B,k,.004))}}}function $n(t,e,n){let o=U("#8e979b"),r=5.2,c=Xt(t),f=U("#a9a7a0");for(let[i,u]of[[r+.35,o],[r,U("#d9dcdc")],[1.05,f]]){let l=t.map(x=>n.v({position:[x[0],i,-x[1]],normal:[0,i===r?-1:1,0],c:u,e:i===r?.8:0}));for(let x of c)n.tri(l[x[0]],l[x[1]],l[x[2]])}for(let i=0;i<t.length;i++){let u=t[i],l=t[(i+1)%t.length],x=Math.hypot(l[0]-u[0],l[1]-u[1]),a=[(l[1]-u[1])/x,0,(l[0]-u[0])/x];for(let[v,g,b]of[[r,r+.35,U("#6d7a80")],[0,1.05,f]])n.quad(...[[u,v],[l,v],[l,g],[u,g]].map(L=>n.v({position:[L[0][0],L[1],-L[0][1]],normal:a,c:b,e:0})));for(let v=3;v<x;v+=9)St(n,u[0]+(l[0]-u[0])*v/x-a[0]*.9,u[1]+(l[1]-u[1])*v/x+a[2]*.9,1,0,.22,.22,r-1,U("#77868c"))}}function Vt(t,e){let n=Ht(t),o=[],r=null,c=0;for(let f=1;f<t.length;f++){let i=t[f-1],u=t[f],l=u[0]-i[0],x=u[1]-i[1],a=0,v=1,g=!0;for(let[L,P,Z]of[[l,e[0]-i[0],e[2]-i[0]],[x,e[1]-i[1],e[3]-i[1]]]){if(Math.abs(L)<1e-9){(P>0||Z<0)&&(g=!1);continue}let k=P/L,M=Z/L;if(k>M){let d=k;k=M,M=d}a=Math.max(a,k),v=Math.min(v,M)}if(!g||a>=v){r&&(o.push([r,c]),r=null);continue}let b=L=>[i[0]+l*L,i[1]+x*L];r||(r=[b(a)],c=n[f-1]+a*(n[f]-n[f-1])),r.push(b(v)),v<1&&(o.push([r,c]),r=null)}return r&&o.push([r,c]),o.filter(f=>f[0].length>1)}function Nn(t,e,n){let o=t*ct,r=e*ct,c=[o,r,o+ct,r+ct],f=o-mt,i=r-mt;Rt=((t*7919+e*104729)%2147483646+2147483646)%2147483646+1;let u=new st({position:3,a:2,w:4,c:3,n2:2}),l=new st({position:3,normal:3,c:3,e:1}),x=new st({position:3,c:3,t:1,k:1}),a=new st({position:3,normal:3,c:3,e:1}),v=[],g=(n.r||[]).map(s=>({w:s[0]/10,p:bt(s,1,o,r)})),b=g.concat((n.r2||[]).map(s=>({w:s[0]/10,p:bt(s,1,o,r)}))),L=D.main.filter(s=>s.b[0]<c[2]+40&&s.b[2]>c[0]-40&&s.b[1]<c[3]+40&&s.b[3]>c[1]-40),P=new Map,Z=(s,h,p)=>{let m=Math.ceil(Math.hypot(h[0]-s[0],h[1]-s[1])/10);for(let T=0;T<=m;T++){let R=Math.floor((s[0]+(h[0]-s[0])*T/m)/20)*4096+Math.floor((s[1]+(h[1]-s[1])*T/m)/20),y=P.get(R);y||P.set(R,y=[]),(y[y.length-1]===void 0||y[y.length-1][0]!==s||y[y.length-1][1]!==h)&&y.push([s,h,p])}};for(let s of b)for(let h=1;h<s.p.length;h++)Z(s.p[h-1],s.p[h],s.w/2);for(let s of L)for(let h=1;h<s.p.length;h++){let p=s.p[h-1],m=s.p[h];Math.min(p[0],m[0])<c[2]+40&&Math.max(p[0],m[0])>c[0]-40&&Math.min(p[1],m[1])<c[3]+40&&Math.max(p[1],m[1])>c[1]-40&&Z(p,m,s.f)}let k=(s,h,p,m)=>{let T=Math.floor(s/20),R=Math.floor(h/20),y=5.5,F=!1;for(let A=T-1;A<=T+1;A++)for(let w=R-1;w<=R+1;w++){let E=P.get(A*4096+w);if(E)for(let[H,q,ht]of E){let et=q[0]-H[0],ot=q[1]-H[1],xt=vt(((s-H[0])*et+(h-H[1])*ot)/(et*et+ot*ot||1),0,1),kt=H[0]+et*xt-s,Q=H[1]+ot*xt-h,K=Math.hypot(kt,Q)||1;K-ht<y&&(y=K-ht,F=(kt*p+Q*m)/K>.6)}}return F},M=new Uint16Array(lt*lt),d=new Map((n.L||[]).map(s=>[s[1],s[0]])),B=[];(n.b||[]).forEach((s,h)=>{let p=s[0]/10,m=s[1]%10,T=Math.floor(s[1]/10)%10,R=s[1]>=100,y=bt(s,T?7:2,o,r),F=T?[s[2]/10+o,s[3]/10+r,s[4],s[5]/10,s[6]/10]:null;{let Q=y.length,K=Math.round((p-(T||m===4?0:an(m,p)))*10),_=1e9,Y=-1e9;for(let I of y)_=Math.min(_,I[1]),Y=Math.max(Y,I[1]);for(let I=Math.max(0,Math.floor(_-i));I<Math.min(lt,Y-i);I++){let S=I+.5+i,V=[];for(let C=0;C<Q;C++){let $=y[C],tt=y[(C+1)%Q];$[1]>S!=tt[1]>S&&V.push($[0]+(S-$[1])/(tt[1]-$[1])*(tt[0]-$[0]))}V.sort((C,$)=>C-$);for(let C=0;C+1<V.length;C+=2)for(let $=Math.max(0,Math.round(V[C]-f));$<Math.min(lt,V[C+1]-f);$++){let tt=I*lt+$;M[tt]<K&&(M[tt]=K)}}}if(m===4){$n(y,p,l);return}let A=Pt(m===0?Vn:m===1?Bn:m===2?Xn:Jn),w=Bt(),E=p,H,q,ht=0;F&&(H=F[3],q=F[4],ht=Math.min(2.4,q*.27,p*.34),E=p-ht);let et=m===2?w>.22:m===1&&p>7.5&&w>.4,ot=0,xt=0;if(et){let Q=0;for(let K=0;K<y.length;K++){let _=y[K],Y=y[(K+1)%y.length],I=Y[0]-_[0],S=Y[1]-_[1],V=Math.hypot(I,S);if(V<3)continue;let C=Math.min(V,34)*(.35+Math.max(-.25,I/V));C>Q&&(Q=C,ot=S/V,xt=-I/V)}}for(let Q=0;Q<y.length;Q++){let K=y[Q],_=y[(Q+1)%y.length],Y=_[0]-K[0],I=_[1]-K[1],S=Math.hypot(Y,I);if(S<.05)continue;let V=I/S,C=-Y/S,$=S>2.2&&k((K[0]+_[0])/2,(K[1]+_[1])/2,V,C),tt=V*ot+C*xt,Ct=m===0?$||C<-.6&&S>5&&w>.35?1:0:et?tt>.86&&S>2.4?2:tt<-.86&&S>4.5?5:6:m===1?$||S>9?3:6:m===2?3:4;$&&(R||m===1&&p>15&&w<.3||m===2&&w<.4)&&S>2.6&&(Ct+=10),F&&(Ct+=20);let An=[S,E,Ct,w],Zn=[V,-C],Ft=(Yt,kn,Dt)=>u.v({position:[Yt[0],Dt,-Yt[1]],a:[kn,Dt],w:An,c:A,n2:Zn});u.quad(Ft(K,0,0),Ft(_,S,0),Ft(_,S,E),Ft(K,0,E)),v.push(K[0],K[1],_[0],_[1],0)}let kt=Xt(y);if(F)Qn(l,F,E,p,H,q,T,A,Pt(hn));else{let Q=an(m,p),K=p-Q;Q&&_n(l,y,p,Q,A);let _=Pt(m===0&&Bt()<.55?hn:xn),Y=y.map(I=>l.v({position:[I[0],K,-I[1]],normal:[0,1,0],c:_,e:0}));for(let I of kt)l.tri(Y[I[0]],Y[I[1]],Y[I[2]]);if(m===1&&p>13||m===2){let I=y.reduce((V,C)=>V+C[0],0)/y.length,S=y.reduce((V,C)=>V+C[1],0)/y.length;St(l,I,S,p,Math.atan2(y[1][1]-y[0][1],y[1][0]-y[0][0]),3.4,2.6,2.5,A,2e-4)}}d.has(h)&&B.push([d.get(h),p+.5,y])});let J=(s,h,p,m,T)=>x.v({position:[s,0,-h],c:p,t:m,k:T}),X=(s,h,p,m,T,R=0)=>{let y=Ot(s,h),F=Ot(s,p),A=J(y[0][0],y[0][1],m,T,R),w=J(F[0][0],F[0][1],m,T,R);for(let E=1;E<s.length;E++){let H=J(y[E][0],y[E][1],m,T,R),q=J(F[E][0],F[E][1],m,T,R);x.quad(A,w,q,H),A=H,w=q}},z=s=>Math.abs(s[0]-c[0])<.12||Math.abs(s[0]-c[2])<.12||Math.abs(s[1]-c[1])<.12||Math.abs(s[1]-c[3])<.12,G=(s,h,p,m,T=0)=>{if(z(s))return;let R=J(s[0],s[1],p,m,T),y=-1;for(let F=0;F<=10;F++){let A=F/10*rn,w=J(s[0]+Math.cos(A)*h,s[1]+Math.sin(A)*h,p,m,T);y>=0&&x.tri(R,y,w),y=w}},O=U("#83878a"),j=U("#777c80"),N=U("#eceeec"),ft=U("#9fb37d"),nt=U("#b7ae98"),wt=U("#cbc7bd"),pn=U("#d9d6cd"),Mn=U("#7fa6b8");for(let s of n.o||[]){let h=bt(s,1,o,r),p=h.map(m=>J(m[0],m[1],s[0]?ft:nt,s[0]?2:0,2));for(let m of Xt(h))x.tri(p[m[0]],p[m[1]],p[m[2]])}for(let[s,h]of D.riv)for(let[p]of Vt(h,c))X(p,-s/2,s/2,Mn,6,2);let Jt=(s,h)=>s.un.some(p=>h>=p[0]&&h<=p[1]),At=[];for(let s of L)for(let[h,p]of Vt(s.p,c)){let m=Ht(h),T=m[m.length-1],R=[0,T];for(let y of s.un)for(let F of y)F-p>.5&&F-p<T-.5&&R.push(F-p);R.sort((y,F)=>y-F);for(let y=1;y<R.length;y++){let F=R[y-1],A=R[y],w=[ut(h,m,F).slice(0,2)];for(let E=0;E<h.length;E++)m[E]>F+.01&&m[E]<A-.01&&w.push(h[E]);w.push(ut(h,m,A).slice(0,2)),At.push([s,w,p+F,Jt(s,p+(F+A)/2)?1:0])}}for(let[s,h,,p]of At)X(h,-s.f,s.f,wt,3,p),X(h,-s.h-.22,s.h+.22,pn,3,p);for(let s of g)X(s.p,-s.w/2,s.w/2,O,1),G(s.p[0],s.w/2,O,1),G(s.p[s.p.length-1],s.w/2,O,1);for(let s of g)if(s.w>=4.3){let h=s.w/2-.42;X(s.p,-h,h,N,5),G(s.p[0],h,N,5),G(s.p[s.p.length-1],h,N,5)}for(let s of g){let h=s.w>=4.3?s.w/2-.56:s.w/2-.3;X(s.p,-h,h,O,1),G(s.p[0],h,O,1),G(s.p[s.p.length-1],h,O,1)}for(let[s,h,,p]of At)X(h,-s.h,s.h,j,1,p),G(s.p[0],dt(c,s.p[0][0],s.p[0][1],0)?s.h:0,j,1),G(s.p[s.p.length-1],dt(c,s.p[s.p.length-1][0],s.p[s.p.length-1][1],0)?s.h:0,j,1);let yn=(s,h,p)=>L.some(m=>m!==h&&zt(s,m.p)<m.h+p),Zt=(s,h,p,m,T,R)=>{let y=h[h.length-1],F=T+R;for(let A=2;A<y-2;A+=F){let w=ut(s.p,h,A);if(!dt(c,w[0],w[1],0))continue;let E=ut(s.p,h,Math.min(y,A+T)),H=[w[0]-w[3]*p,w[1]+w[2]*p];yn(H,s,1.5)||X([H,[E[0]-E[3]*p,E[1]+E[2]*p]],-m/2,m/2,N,5,Jt(s,A)?1:0)}};for(let s of L){if(!At.some(A=>A[0]===s))continue;let h=s.L,p=s.md?s.h>12?2.1:.9:0,m=(s.h-p-.9)/s.n;for(let A of[1,-1]){Zt(s,h,A*(s.h-.7),.16,4,0);for(let w=1;w<s.n;w++)Zt(s,h,A*(p+.2+m*w),.14,5,5);p&&Zt(s,h,A*(p+.1),.16,4,0)}if(p||Zt(s,h,0,.16,5,5),!s.md)continue;let T=h[h.length-1],R=s.h>12?1.7:.55,y=[],F=()=>{y.length>2&&Yn(a,y,R),y=[]};for(let A=0;A<=T;A+=3){let w=ut(s.p,h,A);if(!dt(c,w[0],w[1],3)){F();continue}if(D.br&&s===D.main[D.br.m]&&Math.abs(A-D.br.s)<D.br.R+2){F();continue}L.some(H=>H!==s&&zt(w,H.p)<H.h+5)||b.some(H=>H.w>4.6&&Math.min(Math.hypot(H.p[0][0]-w[0],H.p[0][1]-w[1]),Math.hypot(H.p[H.p.length-1][0]-w[0],H.p[H.p.length-1][1]-w[1]))<H.w/2+4.5)||D.rail.some(H=>zt(w,H)<8)?F():y.push(w)}F()}let gn=U("#8d8378"),mn=U("#b9bec2");for(let s of D.rail)for(let[h]of Vt(s,c)){X(h,-4.6,4.6,gn,4,1);for(let p of[-2.42,-1.35,1.35,2.42])X(h,p-.05,p+.05,mn,5,1)}let Qt=new Int16Array(15625).fill(-1);{let s=0,h=n.ag||[];for(let p=0;p<h.length;p+=2)Qt.fill(h[p],s,s+h[p+1]),s+=h[p+1]}let _t=(s,h)=>{let p=new Float32Array(s.length*16);return s.forEach((m,T)=>{let[R,y,F,A,w]=h(m),E=Math.cos(F),H=Math.sin(F);p.set([E*A,0,-H*A,0,0,w,0,0,H*A,0,E*A,0,R,0,-y,1],T*16)}),p},Ut=n.t||[],Gt=n.e||[],vn=_t(Ut,s=>[s[0]/10+o,s[1]/10+r,s[0],s[2]/10*.95,s[2]/10]),bn=_t(Gt,s=>[s[0]/10+o,s[1]/10+r,s[2]*Math.PI/180,1,1]),$t=[];for(let s of Gt){if(s[3]<0)continue;let h=Gt[s[3]];for(let[p,m]of[[-.75,8.8],[0,8.8],[.75,8.8],[.5,7.95],[0,6.2]]){let T=A=>{let w=A[2]*Math.PI/180;return[A[0]/10+o-Math.sin(w)*p,A[1]/10+r+Math.cos(w)*p]},R=T(h),y=T(s),F=null;for(let A=0;A<=5;A++){let w=A/5,E=[R[0]+(y[0]-R[0])*w,m-(m<7?.55:.4)*4*w*(1-w),-(R[1]+(y[1]-R[1])*w)];F&&$t.push(...F,...E),F=E}}}let Nt=new Uint8Array(Ut.length);Ut.forEach((s,h)=>{Nt[h]=(Math.abs(s[0])+Math.abs(s[1]))%5});let It=new Float32Array(v),[dn,wn]=un(It,It.length/5,f,i,sn);return{i:t,j:e,W:u.out(),R:l.out(),g:x.out(),pr:a.n?a.out():null,seg:It,gs:dn,gi:wn,HT:M,AG:Qt,an:n.an||[],tm:vn,tc:Nt,pm:bn,lp:new Float32Array($t),rd:g,ed:B,nb:(n.b||[]).length}}function Yn(t,e,n){let o=U("#c8c6be"),r=U("#5f7a4e"),c=null;e.forEach(f=>{let i=-f[3],u=f[2],l=(a,v,g,b)=>t.v({position:[f[0]+i*a,v,-(f[1]+u*a)],normal:g,c:b,e:0}),x=[l(-n,0,[-i,0,u],o),l(-n,.22,[-i,0,u],o),l(-n,.22,[0,1,0],o),l(n,.22,[0,1,0],o),l(n,.22,[i,0,-u],o),l(n,0,[i,0,-u],o)];if(n>1&&x.push(l(-n*.72,.62,[0,1,0],r),l(n*.72,.62,[0,1,0],r),l(-n*.72,.2,[-i,.3,u],r),l(-n*.72,.62,[-i,.3,u],r),l(n*.72,.2,[i,.3,-u],r),l(n*.72,.62,[i,.3,-u],r)),c)for(let a=0;a<x.length;a+=2)t.quad(c[a],c[a+1],x[a+1],x[a]);c=x})}self.onmessage=t=>{let e=t.data;if(e.init){D=e.init,D.main.forEach(o=>{o.b=ln(o.p),o.L=Ht(o.p),o.un=o.un||[]});return}let n=o=>fetch(e.url).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(r=>{let c=Nn(e.i,e.j,r),f=[c.seg.buffer,c.gs.buffer,c.gi.buffer,c.HT.buffer,c.AG.buffer,c.tm.buffer,c.tc.buffer,c.pm.buffer,c.lp.buffer];for(let i of["W","R","g","pr"])if(c[i]){f.push(c[i].ix.buffer);for(let u in c[i].at)f.push(c[i].at[u][0].buffer)}self.postMessage(c,f)}).catch(r=>{o<3?setTimeout(()=>n(o+1),700*o):self.postMessage({i:e.i,j:e.j,err:String(r)})});n(1)};})();
`;var $_=new Float32Array(0);function j_(){this.array=$_}var vu=(i,t,e)=>{let n=new Fe(i,t,!!e);return n.onUpload(j_),n};function Wn(i){let t=new Ge;for(let e in i.at){let[n,s,r]=i.at[e];t.setAttribute(e,vu(n,s,r))}return t.setIndex(vu(i.ix,1)),t}var Q_=["#5f8a4a","#6c9450","#517a45","#7d9a55","#a59a4e"].map(i=>new xe(...Qe(i)));function mp(i,t,e,n,s,r,o,a){let l=new Map,c=new Set,f=(U,T)=>U+"_"+T,v=fi();for(let U=0;U<e.keys.length;U+=2)c.add(f(e.keys[U],e.keys[U+1]));let d=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-1)),u=URL.createObjectURL(new Blob([pp],{type:"text/javascript"})),m=[],b=0,g=[],_=[];for(let U=0;U<d;U++){let T=new Worker(u);T.postMessage({init:{main:n,rail:s,riv:e.riv.map(F=>[F[0],qi(F,1).map(k=>[k[0]*10,k[1]*10])]),br:r}}),T.onmessage=F=>{T.n--,b--;let k=F.data,W=l.get(f(k.i,k.j));if(W){if(k.err){W.st=0,W.bad=(W.bad||0)+1,W.t=performance.now();return}W.o=k,W.st=2,g.push(W)}},T.n=0,m.push(T)}let M=(U,T,F)=>Math.hypot(Math.max(U.i*he-T,0,T-U.i*he-he),Math.max(U.j*he-F,0,F-U.j*he-he));function R(U,T,F,k,W){let X=[],pt=Math.floor((U-F)/he),h=Math.floor((U+F)/he),tt=Math.floor((T-F)/he),ht=Math.floor((T+F)/he);for(let ot=pt;ot<=h;ot++)for(let mt=tt;mt<=ht;mt++){let Mt=f(ot,mt);if(!c.has(Mt))continue;let Ft=l.get(Mt),oe=M({i:ot,j:mt},U,T);oe>F||(Ft||(Ft={i:ot,j:mt,k:Mt,st:0,m:[]},l.set(Mt,Ft)),Ft.st===0&&!(Ft.bad>4&&performance.now()-Ft.t<15e3)&&X.push([oe-.35*((ot+.5)*he-U)*k-.35*((mt+.5)*he-T)*W,Ft]))}X.sort((ot,mt)=>ot[0]-mt[0]);for(let[,ot]of X){if(b>=d*2)break;let mt=m.reduce((Mt,Ft)=>Ft.n<Mt.n?Ft:Mt);mt.n++,b++,ot.st=1,mt.postMessage({i:ot.i,j:ot.j,url:new URL(t(ot.k),document.baseURI).href})}for(let ot of l.values())M(ot,U,T)>F+420&&y(ot);return X.length+b}function y(U){l.delete(U.k);let T=g.indexOf(U);T>=0&&g.splice(T,1);for(let F of U.m)i.remove(F),_.push(F);U.m=[],a(U,!1)}function L(U){for(let T=0;T<2&&_.length;T++){let F=_.pop();F.geometry.dispose(),F.isInstancedMesh&&F.dispose()}for(;U-- >0&&g.length;){let T=g[0];S(T)||(g.shift(),T.st=3,T.o=null,a(T,!0))}return g.length}let w=U=>new ri(new $((U.i+.5)*he,30,-(U.j+.5)*he),he*.86);function p(U,T,F,k){return T.matrixAutoUpdate=!1,T.geometry.boundingSphere=w(U),T.renderOrder=F,T.near=k,i.add(T),U.m.push(T),T}function S(U){let T=U.o,F=U.p=(U.p||0)+1;if(F===1)return Object.assign(U,{seg:T.seg,gs:T.gs,gi:T.gi,HT:T.HT,AG:T.AG,an:T.an,rd:T.rd,seen:new Int32Array(T.seg.length/5),nb:T.nb,ed:T.ed}),T.g.n&&p(U,new ce(Wn(T.g),rp),-9.6),!0;if(F===2)return T.W.n&&p(U,new ce(Wn(T.W),gc),0),!0;if(F===3)return T.R.n&&p(U,new ce(Wn(T.R),cp),0).layers.enable(1),!0;if(F===4)return T.pr&&p(U,new ce(Wn(T.pr),v),0,700),!0;if(F===5){if(T.tm.length){let k=T.tm.length/16,W=new rs(o.tree,v,k);W.instanceMatrix=new ss(T.tm,16);for(let X=0;X<k;X++)W.setColorAt(X,Q_[T.tc[X]]);W.boundingSphere=w(U),p(U,W,0,620).layers.enable(1)}if(T.pm.length){let k=new rs(o.pole,v,T.pm.length/16);k.instanceMatrix=new ss(T.pm,16),k.boundingSphere=w(U),p(U,k,0,260).layers.enable(1)}if(T.lp.length){let k=new Ge;k.setAttribute("position",vu(T.lp,3)),p(U,new oo(k,ap),5,160)}return!0}return!1}function D(U,T,F){for(let k of l.values()){let W=Math.hypot(M(k,U,T),F);for(let X of k.m)X.visible=!X.near||W<X.near}}let A=[];function B(U,T,F){A.length=0;let k=Math.floor((U-rn+F)/he),W=Math.floor((U+rn-F)/he),X=Math.floor((T-rn+F)/he),pt=Math.floor((T+rn-F)/he);for(let h=k;h<=W;h++)for(let tt=X;tt<=pt;tt++){let ht=l.get(f(h,tt));ht&&ht.HT&&A.push(ht)}return A}function N(U,T){let F=0,k=Math.floor((U-rn)/he),W=Math.floor((U+rn)/he),X=Math.floor((T-rn)/he),pt=Math.floor((T+rn)/he);for(let h=k;h<=W;h++)for(let tt=X;tt<=pt;tt++){let ht=l.get(f(h,tt));if(!ht||!ht.HT)continue;let ot=Math.floor(U-h*he+rn),mt=Math.floor(T-tt*he+rn);if(ot>=0&&mt>=0&&ot<hc&&mt<hc){let Mt=ht.HT[mt*hc+ot];Mt>F&&(F=Mt)}}return F/10}let O=0;function I(U,T,F,k,W){O++;let X=Math.floor((U-rn)/he),pt=Math.floor((F+rn)/he),h=Math.floor((T-rn)/he),tt=Math.floor((k+rn)/he);for(let ht=X;ht<=pt;ht++)for(let ot=h;ot<=tt;ot++){let mt=l.get(f(ht,ot));if(!mt||!mt.seg)continue;let Mt=ht*he-rn,Ft=ot*he-rn,oe=Math.floor((U-Mt)/vn),Rt=Math.floor((F-Mt)/vn),Qt=Math.floor((T-Ft)/vn),de=Math.floor((k-Ft)/vn);for(let Wt=Math.max(0,oe);Wt<=Math.min(fs-1,Rt);Wt++)for(let Se=Math.max(0,Qt);Se<=Math.min(fs-1,de);Se++){let _e=Wt*fs+Se;for(let Ve=mt.gs[_e];Ve<mt.gs[_e+1];Ve++){let Te=mt.gi[Ve];mt.seen[Te]!==O&&(mt.seen[Te]=O,W(mt.seg,Te*5))}}}}function G(U,T){if(N(U,T)<=0&&N(U+1,T)<=0&&N(U-1,T)<=0&&N(U,T+1)<=0&&N(U,T-1)<=0)return!1;for(let F of B(U,T,0)){O++;let k=0,W=Kt(Math.floor((T-F.j*he+rn)/vn),0,fs-1),X=F.seg;for(let pt=Kt(Math.floor((U-F.i*he+rn)/vn),0,fs-1);pt<fs;pt++){let h=pt*fs+W;for(let tt=F.gs[h];tt<F.gs[h+1];tt++){let ht=F.gi[tt],ot=ht*5;F.seen[ht]!==O&&(F.seen[ht]=O,X[ot+1]>T!=X[ot+3]>T&&U<X[ot]+(T-X[ot+1])/(X[ot+3]-X[ot+1])*(X[ot+2]-X[ot])&&k++)}}if(k&1)return!0}return!1}return{want:R,step:L,show:D,hAt:N,segsAt:I,inB:G,CK:l,at4:B,key:f,ready:(U,T)=>{let F=l.get(f(Math.floor(U/he),Math.floor(T/he)));return!c.has(f(Math.floor(U/he),Math.floor(T/he)))||!!(F&&F.st===3)},left:()=>b+g.length,loaded:()=>[...l.values()].filter(U=>U.st===3).length,end:()=>{m.forEach(U=>U.terminate()),URL.revokeObjectURL(u)}}}var Mu=Math.hypot(Us.x,Us.z),Ir=Us.x/Mu,Lr=Us.z/Mu,yu=Us.y/Mu;ue.uSe.value.set(Ir,Lr,yu,0);var ty=new Ne({side:Ye,blending:Jn,vertexShader:`attribute float e; varying float vY; varying float vE; void main(){ mat4 m=modelMatrix;
    #ifdef USE_INSTANCING
      m=m*instanceMatrix;
    #endif
    vec4 p=m*vec4(position,1.); vY=p.y; vE=e; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:"precision highp float; varying float vY; varying float vE; void main(){ if(vE>.0001&&vE<.005) discard; gl_FragColor=vec4(vY,vY,0.,1.); }"}),Su="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",xc=new Ne({depthTest:!1,depthWrite:!1,blending:Jn,uniforms:{t:{value:null},o:{value:new Ee}},vertexShader:Su,fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; void main(){ vec4 a=texture2D(t,vU); float v=vU.y+o.x, b=v>1.?0.:texture2D(t,vec2(vU.x,v)).r; gl_FragColor=vec4(max(a.r,b-o.y),a.g,0.,1.); }"}),_u=new Ne({depthTest:!1,depthWrite:!1,blending:Jn,uniforms:{t:{value:null},o:{value:new Ee}},vertexShader:Su,fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; void main(){ vec4 c=texture2D(t,vU); float s=c.r, w=1.; for(int i=1;i<=4;i++){ float d=float(i), k=1.-d*.2, lim=o.y*(d+.6); float a=texture2D(t,vU+vec2(o.x*d,0.)).r, b=texture2D(t,vU-vec2(o.x*d,0.)).r; float p=k*step(abs(a-c.r),lim), q=k*step(abs(b-c.r),lim); s+=a*p+b*q; w+=p+q; } gl_FragColor=vec4(s/w,c.g,0.,1.); }"}),Pr=new Ne({depthTest:!1,depthWrite:!1,blending:Jn,uniforms:{t:{value:null},o:{value:new Ee}},vertexShader:Su,fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec4 o; float g(float k){ vec4 c=texture2D(t,vU+o.xy*k); return min(o.z>.5?c.g:c.r,40.); } void main(){ float s=g(0.)*.20+(g(-1.)+g(1.))*.165+(g(-2.)+g(2.))*.115+(g(-3.)+g(3.))*.075+(g(-4.)+g(4.))*.045; gl_FragColor=vec4(s,s,0.,1.); }"});function gp(i,t,e){let n=new ki,s=new Vi(-1,1,1,-1,0,1),r=new ce(new ai(2,2),xc);r.frustumCulled=!1,n.add(r);let o=new xe,a=(u,m)=>new gn(u,u,{type:Vn,minFilter:je,magFilter:je,depthBuffer:m,stencilBuffer:!1,generateMipmaps:!1}),l=(u,m)=>{r.material=u,i.setRenderTarget(m),i.render(n,s)};function c(u,m,b,g,_){let M=a(u,!0),R=a(u,!0),y=m/u,L=new Vi(-m/2,m/2,m/2,-m/2,1,700),w=_?[a(_,!1),a(_,!1)]:null;L.layers.set(1),L.up.set(Ir,0,Lr);let p=1e9,S=1e9,D=!0,A=-1e9,B=Math.min(10,Math.ceil(Math.log2(130/y+1)));function N(O,I,G){let U=y*8,T=Math.round((-O*Lr+I*Ir)/U)*U,F=Math.round((O*Ir+I*Lr+m*.1)/U)*U;if(!(Math.max(Math.abs(T-p),Math.abs(F-S))>m*.1||D&&G-A>220))return!1;p=T,S=F,D=!1,A=G;let k=-T*Lr+F*Ir,W=T*Ir+F*Lr;L.position.set(k,500,W),L.lookAt(k,0,W),L.updateMatrixWorld(!0);let X=i.getRenderTarget(),pt=i.getClearAlpha(),h=i.autoClear;i.getClearColor(o),i.setClearColor(0,1),i.autoClear=!0,t.overrideMaterial=ty,i.setRenderTarget(M),i.render(t,L),t.overrideMaterial=null,w&&(Pr.uniforms.t.value=M.texture,Pr.uniforms.o.value.set(1/_,0,1,0),l(Pr,w[0]),Pr.uniforms.t.value=w[0].texture,Pr.uniforms.o.value.set(0,1/_,0,0),l(Pr,w[1]),ue.uA0.value=w[1].texture);for(let tt=0;tt<B;tt++){let ht=2**tt;xc.uniforms.t.value=M.texture,xc.uniforms.o.value.set(ht/u,ht*y*yu,0,0),l(xc,R);let ot=M;M=R,R=ot}_u.uniforms.t.value=M.texture,_u.uniforms.o.value.set(1/u,y*yu*1.05,0,0),l(_u,R);{let tt=M;M=R,R=tt}return b.value=M.texture,g.value.set(k,W,1/m,1),i.setRenderTarget(X),i.setClearColor(o,pt),i.autoClear=h,!0}return{run:N,dirt:()=>{D=!0},end:()=>{M.dispose(),R.dispose(),w&&w.forEach(O=>O.dispose())}}}let f=c(e?1024:2048,e?420:560,ue.uS0,ue.uSc,e?192:256),v=c(e?768:1024,e?1500:2300,ue.uS1,ue.uSd,0),d=0;return{run:(u,m,b)=>{(!f.run(u,m,b)||d++<4)&&v.run(u,m,b)},dirt:()=>{f.dirt(),v.dirt()},end:()=>{f.end(),v.end()}}}var ey=/商店街|公園|広場|緑地|庭園|農園|遊び場|グラウンド|コート|図書館|児童館|集会|会議|手続き|相談|史跡|文化財|寺|神社|名所|ホール|美術館|博物館|動物園|学校|病院|保育|配達/,ny=/そば|うどん|寿司|すし|和食|和菓子|割烹|鮨|懐石|茶/,xp=[["#a3281c","#fff"],["#1d5a3c","#fff"],["#1f3a68","#fff"],["#f3efe4","#2a2622"],["#f6f4ee","#8c1f1f"],["#c77b1e","#fff"],["#3a2c25","#f3e6c8"],["#24282c","#fff"],["#efe6cf","#23402f"],["#6b2331","#fff"],["#2b5f73","#fff"],["#e9e9e6","#1f3a68"]],iy=i=>{let t=7;for(let e=0;e<i.length;e++)t=(t*31+i.charCodeAt(e))%1000003;return t};function vp(i,t,e,n){let s=t?24:48,r=1024,o=t?1024:2048,a=512,l=Math.floor(o/Math.ceil(s/2)),c=document.createElement("canvas");c.width=r,c.height=o;let f=c.getContext("2d"),v=new lo(c);v.minFilter=li,v.magFilter=je,v.anisotropy=8,v.flipY=!1;let d=new Float32Array(s*12),u=new Float32Array(s*8),m=new Float32Array(s*12),b=[];for(let A=0;A<s;A++){let B=A*4;b.push(B,B+1,B+2,B,B+2,B+3)}let g=new Ge;g.setAttribute("position",new Fe(d,3)),g.setAttribute("uv",new Fe(u,2)),g.setAttribute("n3",new Fe(m,3)),g.setIndex(b);let _=new Ne({uniforms:Object.assign({tx:{value:v}},ue),side:Ye,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:"attribute vec3 n3; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ vU=uv; vN=n3; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Hn+"uniform sampler2D tx; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ cut(vP); vec3 c=texture2D(tx,vU).rgb; float s=max(dot(vN,uSun),0.)*sunAt(vP+vN*.5,0.)*(1.-uN); vec3 b=c*EW(s,.86*aoAt(vP+vN*1.8)); b=light(b,vP)+c*.62*uN; gl_FragColor=vec4(fog(b,vP),1.); }"}),M=new ce(g,_);M.frustumCulled=!1,M.renderOrder=1,i.add(M);let R=new Array(s).fill(null),y=new Map,L=0;function w(A,B){let[N,O]=xp[iy(B.n)%xp.length],I=(A&1)*a,G=(A>>1)*l,U=B.sg.w,T=U/B.sg.h,F=Math.min(a-8,(l-8)*T),k=F/T,W=k*.6,X=ny.test(B.k+B.n);B.sg.uv=[I+4,G+4,F,k],f.fillStyle=N,f.fillRect(I,G,a,l),f.strokeStyle="rgba(0,0,0,.35)",f.lineWidth=2,f.strokeRect(I+5,G+5,F-2,k-2),f.fillStyle=O,f.textAlign="center",f.textBaseline="middle",f.font=X?"700 "+W+'px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","Noto Serif CJK JP",serif':"800 "+W+'px "Hiragino Sans","Noto Sans JP","Noto Sans CJK JP",sans-serif',f.fillText(B.sg.nm,I+4+F/2,G+4+k*.53,F*.92)}function p(A){A.sg=null;let B=A.n.replace(/[（(][^）)]*[）)]/g,"").replace(/\u3000/g," ").trim();if(ey.test(A.k)||!B||B.length>24)return;let N=n(A.x,A.y);if(!N||N[0]>42)return;let O=A.x-N[1],I=A.y-N[2],G=Math.hypot(O,I);if(G<.5)return;O/=G,I/=G;let U=G+9,T=N[1]+O*U,F=N[2]+I*U,k=U,W=null;if(e.segsAt(Math.min(N[1],T),Math.min(N[2],F),Math.max(N[1],T),Math.max(N[2],F),(Rt,Qt)=>{let de=Rt[Qt],Wt=Rt[Qt+1],Se=Rt[Qt+2]-de,_e=Rt[Qt+3]-Wt,Ve=O*_e-I*Se;if(Math.abs(Ve)<1e-9)return;let Te=((de-N[1])*_e-(Wt-N[2])*Se)/Ve,fn=((de-N[1])*I-(Wt-N[2])*O)/Ve;Te>.3&&Te<k&&fn>=0&&fn<=1&&(k=Te,W=[de,Wt,de+Se,Wt+_e,fn])}),!W)return;let X=Math.hypot(W[2]-W[0],W[3]-W[1]);if(X<1.7)return;let pt=(W[2]-W[0])/X,h=(W[3]-W[1])/X,tt=h,ht=-pt;if(tt*O+ht*I>-.25)return;let ot=.62,mt=Math.min(X-.3,Math.max(1.3,Math.min(5.2,[...B].reduce((Rt,Qt)=>Rt+(Qt.charCodeAt(0)<256?.24:.42),.5)))),Mt=W.slice(0,4).map(Rt=>Rt.toFixed(1)).join(),Ft=e.hAt(N[1]+O*(k+1),N[2]+I*(k+1)),oe=y.get(Mt);oe||y.set(Mt,oe=[]);for(let Rt=0;Rt<5;Rt++){let Qt=2.74+Rt*2.9;if(Rt&&Qt+ot>Ft-.4)break;let de=Math.max(mt/2+.12,Math.min(X-mt/2-.12,W[4]*X));for(let Wt of[0,mt+.2,-mt-.2,mt/2,-mt/2]){let Se=de+Wt;if(!(Se<mt/2+.05||Se>X-mt/2-.05||oe.some(_e=>_e[2]===Rt&&Math.abs(_e[0]-Se)<(_e[1]+mt)/2+.08))){oe.push([Se,mt,Rt]),A.sg={nm:B,x:W[0]+pt*Se+tt*.07,y:W[1]+h*Se+ht*.07,tx:pt,ty:h,nx:tt,ny:ht,w:mt,h:ot,z:Qt};return}}}}function S(A,B){let N=B.sg,O=A*12,I=N.w/2,G=[[-I,N.z],[I,N.z],[I,N.z+N.h],[-I,N.z+N.h]],[U,T,F,k]=N.uv;G.forEach((W,X)=>{d[O+X*3]=N.x+N.tx*W[0],d[O+X*3+1]=W[1],d[O+X*3+2]=-(N.y+N.ty*W[0]),m[O+X*3]=N.nx,m[O+X*3+1]=0,m[O+X*3+2]=-N.ny,u[A*8+X*2]=(U+(X===1||X===2?F:0))/r,u[A*8+X*2+1]=(T+(X<2?k:0))/o})}function D(A,B,N,O){let I=[];if(O>0)for(let F of A){let k=Math.abs(F.x-B)+Math.abs(F.y-N);if(k<O){if(F.sg===void 0){if(!e.ready(F.x,F.y))continue;p(F)}F.sg&&I.push([k,F])}}I.sort((F,k)=>F[0]-k[0]);let G=I.slice(0,s).map(F=>F[1]),U=!1;for(let F=0;F<s;F++)R[F]&&G.indexOf(R[F])<0&&(R[F]=null,d.fill(0,F*12,F*12+12),U=!0);let T=!1;for(let F of G){if(R.indexOf(F)>=0)continue;let k=R.indexOf(null);if(k<0)break;R[k]=F,w(k,F),S(k,F),U=T=!0}if(U)for(let F of["position","uv","n3"])g.attributes[F].needsUpdate=!0;T&&(v.needsUpdate=!0),L=G.length}return{run:D,count:()=>L}}function yp(i,t){let e=ds(i),n=0,s=0;for(let l=1;l<i.length;l++)for(let c=1;c<t.length;c++){let f=i[l-1],v=i[l],d=t[c-1],u=t[c],m=v[0]-f[0],b=v[1]-f[1],g=u[0]-d[0],_=u[1]-d[1],M=m*_-b*g;if(Math.abs(M)<1e-9)continue;let R=((d[0]-f[0])*_-(d[1]-f[1])*g)/M,y=((d[0]-f[0])*b-(d[1]-f[1])*m)/M;R<0||R>1||y<0||y>1||(n=e[l-1]+R*(e[l]-e[l-1]),s=(g*m+_*b)/(-g*b+_*m))}let r={p:i,L:e,s:n,k:s,H:6.1,R:132,TOP:13,W:10.2,SP:6.6,TH:1.25};r.z=l=>{let c=Math.abs(l-r.s);return c>=r.R?0:c<=r.TOP?r.H:r.H*(.5+.5*Math.cos(Math.PI*(c-r.TOP)/(r.R-r.TOP)))};let o=[];for(let l=1;l<i.length;l++)e[l]>n-r.R-60&&e[l-1]<n+r.R+60&&o.push(l);r.uv=(l,c)=>{let f=1e9,v=0,d=0;for(let u of o){let m=i[u-1],b=i[u][0]-m[0],g=i[u][1]-m[1],_=Math.hypot(b,g),M=Kt(((l-m[0])*b+(c-m[1])*g)/_/_,0,1),R=Math.hypot(m[0]+b*M-l,m[1]+g*M-c);R<f&&(f=R,v=e[u-1]+M*_,d=((c-m[1])*b-(l-m[0])*g)/_)}return[v,d]};let a=Ci(i,e,n);return r.c=[a[0],a[1]],r.in=(l,c)=>{if(Math.abs(l-r.c[0])>40||Math.abs(c-r.c[1])>r.R+6)return!1;let f=r.uv(l,c);return Math.abs(f[1])<r.W&&Math.abs(f[0]-r.s)<r.R},r.pt=(l,c)=>{let f=Ci(i,e,l-5),v=Ci(i,e,l+5),d=Ci(i,e,l),u=Math.hypot(v[0]-f[0],v[1]-f[1]);return[d[0]-(v[1]-f[1])/u*c,d[1]+(v[0]-f[0])/u*c]},r}function sy(i,t,e,n,s){let r=new ui({position:3,normal:3,c:3,e:1}),o=new ui({position:3,c:3,t:1,sh:1}),a=Qe("#b9bab4"),l=Qe("#d3d5d1"),c=Qe("#8f9492"),f=Qe("#777c80"),v=Qe("#eceeec"),d=e.s-e.R,u=e.s+e.R,m=N=>.9*Math.min(1,.3+Math.min(N-d,u-N)/9),b=(N,O)=>[13.6,21].some(I=>n(N[0]-uc*(I-O),N[1]-fc*(I-O)))?1:0,g=[],_=Math.round((u-d)/3);for(let N=0;N<=_;N++)g.push(d+(u-d)*N/_);let M=30,R=e.W-.3,y=null;for(let N of g){let O=[];for(let I=0;I<=M;I++){let G=e.pt(N,-R+2*R*I/M),U=e.z(N);O.push(o.v({position:[G[0],U,-G[1]],c:f,t:1,sh:b(G,U)}))}if(y)for(let I=0;I<M;I++)o.quad(y[I],y[I+1],O[I+1],O[I]);y=O}let L=(N,O,I,G)=>{let U=null,T=Math.max(1,Math.ceil((O-N)/3));for(let F=0;F<=T;F++){let k=N+(O-N)*F/T,W=e.z(k)+.02,X=[-1,1].map(pt=>{let h=e.pt(k,I+pt*G/2);return o.v({position:[h[0],W,-h[1]],c:v,t:5,sh:b(h,W)})});U&&o.quad(U[0],U[1],X[1],X[0]),U=X}};for(let N of[1,-1]){L(d,u,N*(e.W-.8),.16),L(d,u,N*2.2,.16);for(let O=2+Math.floor(d/10)*10;O<u;O+=10)O>=d&&O+5<=u&&L(O,O+5,N*6.47,.14)}let w=new ce(Wn(o.out()),op);w.matrixAutoUpdate=!1,w.renderOrder=-7,i.add(w);let p=(N,O,I,G)=>r.v({position:[N[0],O,-N[1]],normal:I,c:G,e:0}),S=(N,O,I,G,U,T,F,k)=>r.quad(p(N,I,F,k),p(O,G,F,k),p(O,T,F,k),p(N,U,F,k));for(let N of[1,-1]){let O=e.s+e.k*N*e.W,I=[O-e.SP,O+e.SP],G=g.concat(I).sort((U,T)=>U-T);for(let U=1;U<G.length;U++){let T=G[U-1],F=G[U];if(F-T<.01)continue;let k=e.pt(T,N*e.W),W=e.pt(F,N*e.W),X=e.pt(T,N*R),pt=e.pt(F,N*R),h=e.z(T),tt=e.z(F),ht=(T+F)/2>I[0]&&(T+F)/2<I[1],ot=h+m(T),mt=tt+m(F),Mt=Math.hypot(W[0]-k[0],W[1]-k[1]),Ft=-(W[1]-k[1])/Mt*N,oe=(W[0]-k[0])/Mt*N,Rt=[Ft,0,-oe],Qt=[-Ft,0,oe];S(k,W,ht?h-e.TH:0,ht?tt-e.TH:0,h-.12,tt-.12,Rt,ht?c:a),S(k,W,h-.12,tt-.12,ot,mt,Rt,l),S(X,pt,h,tt,ot,mt,Qt,l),r.quad(p(X,ot,[0,1,0],l),p(pt,mt,[0,1,0],l),p(W,mt,[0,1,0],l),p(k,ot,[0,1,0],l));let de=[e.pt(T,N*(e.W-.15)),e.pt(F,N*(e.W-.15))];s.push([de[0][0],de[0][1],de[1][0],de[1][1],ht?2:1]),N<0&&t.quad(...[[k,0],[W,0],[W,mt],[k,ot]].map(Wt=>t.v({position:[Wt[0][0]+uc*Wt[1],0,-(Wt[0][1]+fc*Wt[1])]})))}for(let U of[d,u])S(e.pt(U,N*e.W),e.pt(U,N*R),0,0,m(U),m(U),[0,0,U===d?1:-1],Qe("#e6b93c"));for(let U of[-1,1]){let T=e.pt(O+U*e.SP,N*e.W),F=e.pt(e.s+e.k*N*24+U*e.SP,N*24),k=Math.hypot(F[0]-T[0],F[1]-T[1]),W=Math.atan2(F[1]-T[1],F[0]-T[0]);s.push([T[0],T[1],F[0],F[1],4]);for(let[X,pt,h]of[[.35,.1,l],[.72,.1,l],[1.1,.16,Qe("#e6b93c")]])Cr(r,(T[0]+F[0])/2,(T[1]+F[1])/2,X,W,k,.07,pt,h);for(let X=0;X<=6;X++)Cr(r,T[0]+(F[0]-T[0])*X/6,T[1]+(F[1]-T[1])*X/6,0,W,.1,.1,1.24,Qe("#9aa0a2"))}}let D=(N,O)=>e.pt(e.s+e.k*N*e.W+O*e.SP,N*e.W),A=e.H-e.TH;for(let N of[-1,1]){let O=D(1,N),I=D(-1,N);S(O,I,0,0,A,A,[0,0,N],Qe("#a5a7a2")),s.push([O[0],O[1],I[0],I[1],3])}r.quad(...[D(1,-1),D(-1,-1),D(-1,1),D(1,1)].map(N=>p(N,A,[0,-1,0],c)));let B=new ce(Wn(r.out()),fi());B.matrixAutoUpdate=!1,i.add(B)}var _p=i=>{let t=[],e=[0,0,0,0];for(let n=0;n+3<i.length;n+=4){for(let s=0;s<4;s++)e[s]+=i[n+s];t.push(e.map(s=>s/10))}return t};function Mp(i,t){let e=t.dk.map((y,L)=>({p:_p(y),k:0,nm:t.dn[L][0],mm:t.dn[L][1]})),n={p:_p(t.mt),k:1,nm:2,mm:0};e.push(n);let s=16,r=new Map,o=(y,L)=>y*8192+L;e.forEach((y,L)=>{y.n=y.p.map((w,p)=>{let S=y.p[Math.max(0,p-1)],D=y.p[Math.min(y.p.length-1,p+1)],A=Math.hypot(D[0]-S[0],D[1]-S[1])||1;return[(D[0]-S[0])/A,(D[1]-S[1])/A]});for(let w=1;w<y.p.length;w++){let p=y.p[w-1],S=y.p[w],D=Math.max(p[3],S[3])+1.5;for(let A=Math.floor((Math.min(p[0],S[0])-D)/s);A<=Math.floor((Math.max(p[0],S[0])+D)/s);A++)for(let B=Math.floor((Math.min(p[1],S[1])-D)/s);B<=Math.floor((Math.max(p[1],S[1])+D)/s);B++){let N=o(A,B),O=r.get(N);O||r.set(N,O=[]),O.push([L,w])}}});function a(y,L){let w=r.get(o(Math.floor(y/s),Math.floor(L/s)));if(!w)return null;let p=new Map;for(let[S,D]of w){let A=e[S].p[D-1],B=e[S].p[D],N=B[0]-A[0],O=B[1]-A[1],I=N*N+O*O,G=Kt(((y-A[0])*N+(L-A[1])*O)/I,0,1),U=y-A[0]-N*G,T=L-A[1]-O*G,F=Math.hypot(U,T),k=A[3]+(B[3]-A[3])*G;if(F>k)continue;let W=p.get(S);(!W||F<Math.abs(W[1]))&&p.set(S,[A[2]+(B[2]-A[2])*G,N*T-O*U<0?-F:F,k,S,D,G])}return p.size?[...p.values()]:null}let l=(y,L,w,p)=>{let S=a(y,L);return!!S&&S.some(D=>D[3]!==p&&Math.abs(D[0]-w)<1.5&&Math.abs(D[1])<D[2]-.5)},c=(y,L,w,p)=>{let S=a(y,L);return!!S&&S.some(D=>D[3]!==p&&D[0]>w+2.5)},f=fi(),v=.16,d=Qe("#b4b6b3"),u=Qe("#8f9492"),m=Qe("#c9cecd"),b=[Qe("#6b6f72"),Qe("#8b857c")],g=[Qe("#e9ebea"),Qe("#c3c8cb")],_=y=>y%25===0&&y;e.forEach((y,L)=>{let w=null,p=null,S=null,D=y.p.length,A=()=>{if(w&&w.n){let B=new ce(Wn(w.out()),y.k?f:uu);B.geometry.computeBoundingSphere(),B.matrixAutoUpdate=!1,i.add(B),y.m=y.m||[],y.m.push(B);let N=new ce(Wn(p.out()),hu);N.geometry.computeBoundingSphere(),N.matrixAutoUpdate=!1,N.renderOrder=-9,N.sh=!0,i.add(N),(y.s=y.s||[]).push(N)}w=new ui({position:3,normal:3,c:3,e:1}),p=new ui({position:3}),S=null};A();for(let B=0;B<D;B++){let N=I=>{let G=y.p[B],[U,T]=y.n[B],F=-T,k=U,W=G[3],X=G[2],pt=y.k?1.05:1.25,h=!y.k&&l(G[0]-F*W,G[1]-k*W,X,L),tt=!y.k&&l(G[0]+F*W,G[1]+k*W,X,L),ht=y.k?1.3:1.7,ot=y.k||c(G[0],G[1],X,L)?0:1,mt=[[-W,X+(h?-.05:pt),m],[-W,X-.1,m],[-W*.62,X-ht,u],[W*.62,X-ht,u],[W,X-.1,m],[W,X+(tt?-.05:pt),m]],Mt=[],Ft=(oe,Rt,Qt,de,Wt=0)=>Mt.push(I.v({position:[G[0]+F*oe,Rt,-(G[1]+k*oe)],normal:Qt,c:de,e:Wt}));for(let oe=0;oe+1<mt.length;oe++){let Rt=mt[oe],Qt=mt[oe+1],de=Qt[0]-Rt[0],Wt=Qt[1]-Rt[1],Se=Math.hypot(de,Wt)||1,_e=[F*Wt/Se,-de/Se,-k*Wt/Se],Ve=Rt[2]===Qt[2]?Rt[2]:u;Ft(Rt[0],Rt[1],_e,Ve),Ft(Qt[0],Qt[1],_e,Ve)}Ft(-W,X,[0,1,0],b[y.k],ot),Ft(W,X,[0,1,0],b[y.k],ot);for(let oe of y.k?[-2.42,-1.35,1.35,2.42]:[-W+.55,W-.7,-v/2])Ft(oe,X+.04,[0,1,0],g[y.k],ot*2),Ft(oe+.15,X+.04,[0,1,0],g[y.k],ot*2);return Mt},O=N(w);if(S){for(let F=0;F<O.length-(!y.k&&B%2?2:0);F+=2)w.quad(S[F],S[F+1],O[F+1],O[F]);let I=y.p[B-1],G=y.p[B],U=y.n[B-1],T=y.n[B];p.quad(...[[I[0]+U[1]*I[3],I[1]-U[0]*I[3],I[2]],[I[0]-U[1]*I[3],I[1]+U[0]*I[3],I[2]],[G[0]-T[1]*G[3],G[1]+T[0]*G[3],G[2]],[G[0]+T[1]*G[3],G[1]-T[0]*G[3],G[2]]].map(F=>p.v({position:[F[0]+uc*F[2],0,-(F[1]+fc*F[2])]})))}S=O,_(B)&&(A(),B<D-1&&(S=N(w)))}A()});let M={},R=[];for(let y of t.pi){let L=y[0]/10,w=y[1]/10,p=y[2]*Math.PI/180,S=y[4]/10,D=y[5]/10,A=y[6]/10,B=Math.floor(L/400)+","+Math.floor(w/400),N=M[B]||(M[B]=new ui({position:3,normal:3,c:3,e:1})),O=Math.cos(p),I=Math.sin(p),G=X=>[L-I*X,w+O*X],U=1.2,T=1.35,F=[L,w],k=(X,pt,h,tt,ht)=>{let ot=G(X);Cr(N,ot[0],ot[1],pt,p,h,tt,ht,d)};if(y[3]===1){for(let X of[-1,1])k(X*2.7,0,1.15,1.15,D-1.9);k(0,D-2.3,1.4,7.4,1.05),U=.6,T=3.3}else if(y[3]===2){let X=y[7]/10;F=G(X),k(X,0,2.3,2.6,D-2.6),k(0,D-2.9,2.3,S,1.25),A-D>.6&&k(y[8]*S*.27,D-1.8,1.8,S*.3,A-D)}else{k(0,0,2.3,2.6,D-2.6);for(let X of[D,A]){k(0,X-2.9,2.3,S*1.5,1.25);for(let pt of[-1,1])k(pt*(S*.75+.6),X-2.9,2.1,S*.55,1.25)}for(let X of[-1,1])k(X*(S+.9),D-2.9,1.7,1.2,A-D+1.25)}let W=[[-U,-T],[U,-T],[U,T],[-U,T]].map(X=>[F[0]+O*X[0]-I*X[1],F[1]+I*X[0]+O*X[1]]);for(let X=0;X<4;X++)R.push([...W[X],...W[(X+1)%4],0])}for(let y in M){let L=new ce(Wn(M[y].out()),f);L.geometry.computeBoundingSphere(),L.matrixAutoUpdate=!1,i.add(L)}{let y=new ui({position:3,normal:3,c:3,e:1}),L=Qe("#dfe3e2");for(let w of t.tg||[]){let p=w[0]/10,S=w[1]/10,D=p-1.1,A=qi(w,2),B=A.length,N=(T,F,k,W=0)=>y.v({position:[T[0],F,-T[1]],normal:k,c:L,e:W}),O=0,I=0,G=0;for(let T=0;T<B;T++){let F=A[(T+1)%B];O+=A[T][0]*F[1]-F[0]*A[T][1],I+=A[T][0]/B,G+=A[T][1]/B}let U=O>0?1:-1;for(let T=0;T<B;T++){let F=A[T],k=A[(T+1)%B],W=Math.hypot(k[0]-F[0],k[1]-F[1])||1,X=[(k[1]-F[1])/W*U,0,(k[0]-F[0])/W*U];y.quad(N(F,D,X),N(k,D,X),N(k,p,X),N(F,p,X)),W>4&&Cr(y,F[0]+(I-F[0])*.1,F[1]+(G-F[1])*.1,S,0,.45,.45,D-S,d)}for(let[T,F,k]of[[p,1,1],[D,-1,0]]){let W=N([I,G],T,[0,F,0],k);for(let X=0;X<B;X++){let pt=N(A[X],T,[0,F,0],k),h=N(A[(X+1)%B],T,[0,F,0],k);y.quad(W,pt,h,h)}}}if(y.n){let w=new ce(Wn(y.out()),uu);w.geometry.computeBoundingSphere(),w.matrixAutoUpdate=!1,i.add(w)}}return{D:e,MT:n,find:a,segs:R,over:(y,L)=>!!a(y,L),shadow(y){for(let L of e)for(let w of L.s||[])w.visible=y}}}function Sp(i,t,e,n){let s=new ui({position:3});sy(i,s,t,e.over,n);let r=new ce(Wn(s.out()),hu);return r.geometry.computeBoundingSphere(),r.matrixAutoUpdate=!1,r.renderOrder=-9,i.add(r),r}function bp(i){let t=new Float32Array(i.length*5),e=new Map,n=new Int32Array(i.length),s=0;return i.forEach((r,o)=>{t.set([r[0],r[1],r[2],r[3],r[4]||0],o*5);for(let a=Math.floor(Math.min(r[0],r[2])/vn);a<=Math.floor(Math.max(r[0],r[2])/vn);a++)for(let l=Math.floor(Math.min(r[1],r[3])/vn);l<=Math.floor(Math.max(r[1],r[3])/vn);l++){let c=a*8192+l,f=e.get(c);f||e.set(c,f=[]),f.push(o)}}),(r,o,a,l,c)=>{s++;for(let f=Math.floor(r/vn);f<=Math.floor(a/vn);f++)for(let v=Math.floor(o/vn);v<=Math.floor(l/vn);v++){let d=e.get(f*8192+v);if(d)for(let u of d)n[u]!==s&&(n[u]=s,c(t,u*5))}}}function bu(i,t){let e=ds(i),n=e[e.length-1],s=60,r=new Map;for(let a=1;a<i.length;a++){let l=i[a-1],c=i[a];for(let f=Math.floor((Math.min(l[0],c[0])-40)/s);f<=Math.floor((Math.max(l[0],c[0])+40)/s);f++)for(let v=Math.floor((Math.min(l[1],c[1])-40)/s);v<=Math.floor((Math.max(l[1],c[1])+40)/s);v++){let d=f*8192+v,u=r.get(d);u||r.set(d,u=[]),u.push(a)}}return{p:i,L:e,T:n,near:(a,l,c)=>{let f=999,v=0,d=c?i.map((u,m)=>m).slice(1):r.get(Math.floor(a/s)*8192+Math.floor(l/s));if(d)for(let u of d){let m=i[u-1],b=i[u][0]-m[0],g=i[u][1]-m[1],_=b*b+g*g,M=Kt(((a-m[0])*b+(l-m[1])*g)/_,0,1),R=Math.hypot(m[0]+b*M-a,m[1]+g*M-l);R<f&&(f=R,v=e[u-1]+Math.sqrt(_)*M)}return[v,f]},z:t||(()=>0),at:a=>Ci(i,e,a)}}var Ri=new On;function wu(i,t,e){let s=e.nc,r=s*20,o=[],a=(()=>{let v=[ge(new Ce(19.3,2.35,2.8).translate(0,2.35,0),"#d5dadc"),ge(new Ce(19.3,.35,2.4).translate(0,3.7,0),"#aab1b4"),ge(new Ce(18.6,.55,2.2).translate(0,.85,0),"#4a4f53"),ge(new Ce(19.34,.16,2.84).translate(0,1.72,0),e.c)];for(let d=0;d<4;d++)for(let u of[1,-1])v.push(ge(new Ce(1.5,1.75,.04).translate(-7.2+d*4.8,2.2,u*1.41),"#b9c0c3")),v.push(ge(new Ce(1.1,.8,.05).translate(-7.2+d*4.8,2.6,u*1.42),"#34424b",.95));for(let d=0;d<3;d++)for(let u of[1,-1])v.push(ge(new Ce(2.6,.85,.05).translate(-4.8+d*4.8,2.6,u*1.41),"#34424b",.95));for(let d of[1,-1])v.push(ge(new Ce(.05,1,1.9).translate(d*9.66,2.75,0),"#263138",.5));return Kn(v)})(),l=fi();for(let v of[1,-1])for(let d=0;d<e.n;d++){let u=new rs(a,l,s);u.frustumCulled=!1,u.visible=!1,i.add(u),o.push({dir:v,m:u,s:(d+(v>0?.35:.8))*t.T/e.n,v:14,wait:0,nx:null,lv:0})}let c=v=>{let d=null;for(let u of e.st){let m=u+v.dir*r/2,b=(m-v.s)*v.dir;b>1&&(d===null||b<(d-v.s)*v.dir)&&(d=m)}return d===null?v.dir*1e9:d};function f(v,d,u){for(let m of o){m.nx===null&&(m.nx=c(m));let b=17,g=(m.nx-m.s)*m.dir;g<150&&(b=Math.max(1.2,Math.sqrt(2*.95*Math.max(0,g))),g<.8&&m.wait<=0&&(m.wait=13,m.nx=null)),m.wait>0&&(m.wait-=v,b=0,m.v=0,m.wait<=0&&(m.nx=c(m)));for(let L of o)if(L!==m&&L.dir===m.dir){let w=(L.s-m.s)*m.dir-r;w>-r&&w<140&&(b=Math.min(b,Math.max(0,(w-40)*.2)))}let _=u(t);if(_!==null){let L=(_-m.s)*m.dir;L>-2&&L<46&&(b=0,L<9&&(m.v=0))}m.v+=Kt(b-m.v,-3.2*v,.9*v),m.s+=m.v*m.dir*v,(m.dir>0?m.s>t.T+r:m.s<-r)&&(m.s=m.dir>0?0:t.T,m.nx=null);let M=t.at(Kt(m.s-m.dir*r/2,0,t.T)),R=Math.hypot(M[0]-d.x,M[1]-d.y)<1500;if(m.m.visible=R,!R)continue;let y=1.9*m.dir;for(let L=0;L<s;L++){let w=m.s-m.dir*(10+L*20);if(w<8||w>t.T-8)Ri.scale.setScalar(0),Ri.position.set(0,-50,0),Ri.rotation.set(0,0,0);else{let p=t.at(w+7),S=t.at(w-7),D=p[0]-p[3]*y,A=p[1]+p[2]*y,B=S[0]-S[3]*y,N=S[1]+S[2]*y,O=t.z(w+7),I=t.z(w-7);Ri.scale.setScalar(1),Ri.position.set((D+B)/2,(O+I)/2,-(A+N)/2),Ri.rotation.order="YZX",Ri.rotation.y=Math.atan2(A-N,D-B),Ri.rotation.z=Math.atan2(O-I,14)}Ri.updateMatrix(),m.m.setMatrixAt(L,Ri.matrix)}m.m.instanceMatrix.needsUpdate=!0}}return{list:o,run:f,LEN:r,tr:t}}function wp(i,t,e){let n=[];for(let v=0;v<8;v++)n.push(ge(new In(.075,.075,.4,6).translate(0,.2+v*.4,0),v%2?"#2b2b2b":"#f0c02c"));let s=Kn(n.concat([ge(new Ce(.1,.2,1.3).rotateX(.75).translate(0,3.1,0),"#f0c02c"),ge(new Ce(.1,.2,1.3).rotateX(-.75).translate(.02,3.1,0),"#2b2b2b"),ge(new Ce(.16,.34,1.1).translate(0,2.3,0),"#2b2b2b")])),r=fi(),o=[0,1].map(()=>fi());o.forEach(v=>{v.uniforms=Object.assign({},ue,{uBrake:{value:0}})});let a=new ui({position:3,normal:3,c:3,e:1}),l=t.map(v=>{let d=e.near(v[0]/10,v[1]/10),u=e.at(d[0]),m=[u[0],u[1]],b=v[2]/10,g=v[3]*Math.PI/180,_=Math.cos(g),M=Math.sin(g),R=[],y=new pn;Cr(a,m[0],m[1],0,Math.atan2(u[3],u[2]),b+1.2,7.2,.03,Qe("#7a7468"));for(let L of[1,-1]){let w=L*M,p=-L*_,S=m[0]+_*L*6.4+w*(b/2+.45),D=m[1]+M*L*6.4+p*(b/2+.45),A=new ce(s,r);A.position.set(S,0,-D),A.rotation.y=Math.atan2(-L*M,-L*_),y.add(A);for(let N of[0,1]){let O=new ce(ge(new os(.15,8,6),"#e8231c",2),o[N]);O.position.set(-.12,2.3,N?.36:-.36),A.add(O)}let B=new ce(Kn([0,1,2,3,4,5].map(N=>ge(new Ce(.09,.11,(b+.6)/6).translate(0,0,(b+.6)/6*(N+.5)),N%2?"#2b2b2b":"#f0c02c"))),r);B.position.set(0,.95,0),A.add(B),R.push(B),B.seg=[S,D,S-w*(b+.9),D-p*(b+.9),0]}return i.add(y),{q:m,s:d[0],arms:R,d:0,on:!1,g:y}}),c=new ce(Wn(a.out()),r);c.matrixAutoUpdate=!1,i.add(c);function f(v,d,u,m){let b=!1;for(let _ of l){_.g.visible=Math.abs(_.q[0]-u.x)+Math.abs(_.q[1]-u.y)<900,_.on=m.list.some(R=>{let y=(_.s-R.s)*R.dir,L=y+m.LEN;return y<(R.wait>2?0:130)&&L>-6&&!(R.wait>2&&y>0)}),_.d=Kt(_.d+(_.on?v/2.6:-v/2),0,1),b=b||_.on;let M=_.d*_.d*(3-2*_.d);_.arms.forEach(R=>{R.rotation.x=-(1-M)*1.45})}let g=Math.floor(d*2.2)%2;o[0].uniforms.uBrake.value=b&&g?1:0,o[1].uniforms.uBrake.value=b&&!g?1:0}return{C:l,run:f}}var vc=["#f26a1b","#f7b500","#8f3400","#7a5200"],ry=i=>{let t=0,e=0,n=[];for(let s=0;s+1<i.length;s+=2)t+=i[s],e+=i[s+1],n.push([t,e]);return n},oy=(i,t)=>i.some(e=>e[0]<t[0]+t[2]&&t[0]<e[0]+e[2]&&e[1]<t[1]+t[3]&&t[1]<e[1]+e[3]);function Ap(i,t,e){let n=t.filter(u=>u.k<2).map(u=>({n:u.n.replace("\u65B0\u5927\u5BAE\u30D0\u30A4\u30D1\u30B9","\u65B0\u5927\u5BAEBP"),no:u.no,k:u.k,p:u.p,id:u.n||u.no})),s=e.filter(u=>u.mm).map(u=>u.p.filter((m,b)=>b%3===0||b===u.p.length-1)),r=i.t.map(u=>({n:u[0],c:u[1],sub:u[2],ps:u[3].map(m=>({p:ry(m[0]),sh:m[1]?[...m[1]].map(g=>g/9):null,ug:m[2]?[...m[2]].map(Number):null}))})),o=i.s.map(u=>({n:u[0],v:u[1]})),a=new Map,l=new Map,c=0,f=(u,m,b)=>{if(!u.o||u.ok!==m){u.ok=m;let g=u.n==="\u526F\u90FD\u5FC3\u7DDA"?-1:1;u.o=u.ps.map(_=>{if(!_.sh)return _.p;let M=Bo(_.p,g*b/m);return _.p.map((R,y)=>[R[0]+(M[y][0]-R[0])*_.sh[y],R[1]+(M[y][1]-R[1])*_.sh[y]])})}return u.o};function v(u,m,b,g){let _=b>=200,M=(_?1:.8)*(g>.17?1.35:g<.08?.8:1),R=A=>(A-m.x)*g,y=A=>(m.y-A)*g,L=b/2+12,w=[5.4*M,4.4*M],p=3*M,S=L/g+40;c=g;let D=(A,B,N,O,I)=>{u.beginPath();let G=!1;for(let U=1;U<A.length;U++){let T=A[U-1],F=A[U];if(I&&!I(U)||Math.min(T[0],F[0])>m.x+S||Math.max(T[0],F[0])<m.x-S||Math.min(T[1],F[1])>m.y+S||Math.max(T[1],F[1])<m.y-S){G=!1;continue}G||(u.moveTo(R(T[0]),y(T[1])),G=!0),u.lineTo(R(F[0]),y(F[1]))}u.lineWidth=B,u.strokeStyle=N,u.setLineDash(O||[]),u.stroke()};u.save(),u.lineCap="round",u.lineJoin="round",u.beginPath(),u.arc(0,0,L,0,6.2832),u.clip();for(let A of n)D(A.p,w[A.k]+2.4,"rgba(255,255,255,.95)");for(let A of[1,0])for(let B of n)B.k===A&&D(B.p,w[A],vc[A]);for(let A of s)D(A,1.7*M,"#0b7a4b");u.lineCap="butt";for(let A of r)f(A,g,(w[0]+p)/2+1.2).forEach((B,N)=>{let O=A.ps[N].ug;D(B,p+2.2,"#fff"),O?(D(B,p,A.c,[6*M,2.6*M],I=>O[I]),D(B,p,A.c,null,I=>!O[I])):D(B,p,A.c)});u.setLineDash([]),u.restore();{let A=i.wp;u.save(),u.beginPath(),u.arc(0,0,L,0,6.2832),u.clip(),D(A,2.2*M,"rgba(20,82,58,.8)",[7*M,4*M]),u.restore(),u.setLineDash([])}}function d(u,m,b,g,_){let M=b>=200,R=b/2,y=I=>(I-m.x)*g,L=I=>(m.y-I)*g,w=M?12:10.5,p=R/g,S=(I,G,U,T)=>{if(Math.hypot(Math.abs(I)+U,Math.abs(G)+T)>R-2)return null;let F=[I-U,G-T,U*2,T*2];return oy(_,F)?null:F},D=(I,G,U,T,F)=>{let k=a.get(I),W=k&&S(y(k[0]),L(k[1]),U,T);if(!W){k=null;let X=1e9;for(let pt of G){if(Math.abs(pt[0]-m.x)>p||Math.abs(pt[1]-m.y)>p)continue;let h=y(pt[0]),tt=L(pt[1]),ht=Math.abs(Math.hypot(h,tt)-F*R);if(ht<X){let ot=S(h,tt,U,T);ot&&(X=ht,k=pt,W=ot)}}k?a.set(I,k):a.delete(I)}return W?(_.push(W),[W[0]+U,W[1]+T]):null},A=(I,G,U,T,F)=>{u.font="700 "+F+'px "Noto Sans JP","Hiragino Sans",sans-serif',u.textAlign="center",u.textBaseline="middle",u.lineJoin="round",u.lineWidth=3.4,u.strokeStyle="#fff",u.strokeText(I,G,U+.5),u.fillStyle=T,u.fillText(I,G,U+.5)},B=(I,G)=>{let U=l.get(I);return U||(U=[].concat(...G.map(T=>ps(T,30))),l.set(I,U)),U},N=I=>[...I].reduce((G,U)=>G+(U.charCodeAt(0)<256?.62:1),0),O=[];for(let I of o){let G=0,U=0;if(!(Math.abs(I.v[0][1]-m.x)>p||Math.abs(I.v[0][2]-m.y)>p)){for(let T of I.v){let F=r[T[0]],k=y(T[1]),W=L(T[2]),X=1e9;if(F.sub&&F.o)for(let pt of F.o)for(let h=1;h<pt.length;h++){let tt=pt[h-1],ht=pt[h][0]-tt[0],ot=pt[h][1]-tt[1],mt=Math.max(0,Math.min(1,((T[1]-tt[0])*ht+(T[2]-tt[1])*ot)/(ht*ht+ot*ot||1))),Mt=tt[0]+ht*mt,Ft=tt[1]+ot*mt,oe=Math.hypot(Mt-T[1],Ft-T[2]);oe<X&&(X=oe,k=y(Mt),W=L(Ft))}G+=k/I.v.length,U+=W/I.v.length}Math.hypot(G,U)<R-5&&(O.push([I,G,U]),_.push([G-4,U-4,8,8]))}}n.forEach(I=>{if(I.n){let G=D("r"+I.id,B("r"+I.id,[I.p]),N(I.n)*w/2+2,w/2+1,.62);G&&A(I.n,G[0],G[1],vc[2+I.k],w)}}),r.forEach(I=>{let G=D("t"+I.n,I.pk===c?I.pt:(I.pk=c,I.pt=[].concat(...(I.o||[]).map(U=>ps(U,30)))),N(I.n)*w/2+2,w/2+1,.6);G&&A(I.n,G[0],G[1],I.c,w)}),n.forEach(I=>{if(!/^\d+$/.test(I.no))return;let G=M?9:7.5,U=D("n"+I.id,B("r"+I.id,[I.p]),G,G*.92,.4);U&&ay(u,U[0],U[1],G,I.no)});for(let[I,G,U]of O){let T=r[I.v[0][0]];u.beginPath(),u.arc(G,U,M?3.7:3,0,6.2832),u.fillStyle="#fff",u.fill(),u.lineWidth=M?2.2:1.8,u.strokeStyle=T.c,u.stroke()}if(M)for(let[I,G,U]of O){let F=I.n.length*11/2+1;for(let[k,W]of[[F+6,0],[-F-6,0],[0,-12],[0,12]]){let X=S(G+k,U+W,F,6);if(X){_.push(X),A(I.n,G+k,U+W,"#1c342c",11);break}}}}return{lines:v,names:d}}function ay(i,t,e,n,s){i.beginPath(),i.moveTo(t-n*.62,e-n*.86),i.quadraticCurveTo(t,e-n*1.02,t+n*.62,e-n*.86),i.quadraticCurveTo(t+n*1.1,e-n*.72,t+n*.9,e-n*.2),i.quadraticCurveTo(t+n*.6,e+n*.62,t+n*.22,e+n*.86),i.quadraticCurveTo(t,e+n,t-n*.22,e+n*.86),i.quadraticCurveTo(t-n*.6,e+n*.62,t-n*.9,e-n*.2),i.quadraticCurveTo(t-n*1.1,e-n*.72,t-n*.62,e-n*.86),i.closePath(),i.lineWidth=2.6,i.lineJoin="round",i.strokeStyle="#fff",i.stroke(),i.fillStyle="#1f4f9e",i.fill(),i.font="700 "+(n*(s.length>2?.86:1.06)).toFixed(1)+"px Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",i.fillText(s,t,e-n*.12)}function Tp(i,t,e,n,s,r,o,a){let c={},f=new xe,v=[],d=.35,u=p=>{f.set(p),f.r+f.g+f.b<1.1&&f.offsetHSL(0,0,.18)},m=(p,S)=>{let D=Math.floor(p[0][0]/600)+","+Math.floor(p[0][1]/600),A=c[D]||(c[D]={P:[],C:[],A:[],S:[]}),B=p[0][2]===void 0&&p.some(N=>a(N[0],N[1]))?0:1;for(let N of[0,1,2,0,2,3]){let O=p[N];A.P.push(O[0],(O[2]===void 0?o(O[0],O[1]):O[2])+d,-O[1]),A.C.push(f.r,f.g,f.b),A.A.push(S),A.S.push(B)}},b=(p,S,D,A,B,N,O)=>{let I=Bo(p,S),G=Bo(p,D);for(let U=1;U<p.length;U++){if(B&&p[U][2]%(B+N)>B)continue;let T=O?[O[U-1],O[U]]:[void 0,void 0];m([[I[U-1][0],I[U-1][1],T[0]],[G[U-1][0],G[U-1][1],T[0]],[G[U][0],G[U][1],T[1]],[I[U][0],I[U][1],T[1]]],A)}},g=(p,S,D,A,B,N)=>v.push({n:p,sub:S,c:D,ink:A,p:ps(B,24).map(O=>[O[0],O[1],N===void 0?o(O[0],O[1]):N])});for(let p of t){if(p.k>1)continue;let S=ps(p.p,9),D=p.h;f.set(vc[p.k]),b(S,-D,D,.34),b(S,D-1.5,D+.5,.96),b(S,-D-.5,-D+1.5,.96),p.n&&g(p.n,p.no?"\u56FD\u9053"+p.no+"\u53F7":"",vc[p.k],p.k?"#2b2000":"#fff",p.p)}let _=(p,S,D)=>{u(S),b(p,-4.4,4.4,.45,0,0,D),b(p,3.2,4.9,1,0,0,D),b(p,-4.9,-3.2,1,0,0,D)};_(ps(e,9),"#004098"),g("\u6771\u6B66\u6771\u4E0A\u7DDA","","#004098","#fff",e);for(let p of r)_(ps(p,9),"#00ac9b"),g("JR\u57FC\u4EAC\u7DDA","","#00907f","#fff",p);{let p=n.p.map((D,A)=>[D[0],D[1],A*8]),S=n.p.map(D=>D[2]+.05);_(p,"#0079c2",S),g("\u90FD\u55B6\u4E09\u7530\u7DDA","\u9AD8\u67B6","#0079c2","#fff",n.p,9)}for(let p of s){let S=ps(p.p,7.67);u(p.c),b(Bo(S,p.off),-2.1,2.1,1,15,8),(p.off<=0||!s.some(D=>D!==p&&D.off<0&&Oo(D.p[D.p.length>>1],p.p)<60))&&g(p.off<0?"\u6709\u697D\u753A\u7DDA\u30FB\u526F\u90FD\u5FC3\u7DDA":p.n,"\u5730\u4E0B",p.c,"#fff",p.p)}let M={value:0},R=(p,S)=>new Ne({uniforms:{uO:M,uK:{value:p},uS:{value:S===As?1:0}},transparent:!0,depthWrite:!1,depthFunc:S,side:Ye,vertexShader:"attribute vec3 c; attribute float a; attribute float s; uniform float uS; varying vec3 vC; varying float vA; varying float vD; void main(){ vC=c; vA=a*mix(1.,s,uS); vec4 p=viewMatrix*vec4(position,1.); vD=length(p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform float uO; uniform float uK; varying vec3 vC; varying float vA; varying float vD; void main(){ gl_FragColor=vec4(vC, vA*uO*uK*(1.-smoothstep(560.,1050.,vD))); }"}),y=R(.24,As),L=R(1,es),w=[];for(let p in c){let S=new Ge,D=c[p];S.setAttribute("position",new Fe(new Float32Array(D.P),3)),S.setAttribute("c",new Fe(new Float32Array(D.C),3)),S.setAttribute("a",new Fe(new Float32Array(D.A),1)),S.setAttribute("s",new Fe(new Float32Array(D.S),1)),S.computeBoundingSphere();for(let[A,B]of[[y,2.4],[L,2.6]]){let N=new ce(S,A);N.renderOrder=B,N.matrixAutoUpdate=!1,N.visible=!1,i.add(N),w.push(N)}}return{names:v,set(p){M.value=p},get:()=>M.value,show(p,S){for(let D of w){let A=D.geometry.boundingSphere;D.visible=M.value>.01&&Math.hypot(A.center.x-p,-A.center.z-S)<A.radius+1100}}}}var Au=null;try{Au=window.parent!==window?window.parent.__itb3d:null}catch{Au=null}var un=window.__d3||Au||{},Ep=un.url||(i=>"3d/"+i);we.enabled=!1;var $t=i=>document.querySelector(i),Tu=i=>{let t=$t("#load");t.hidden=!1,t.querySelector("p").textContent=i,t.classList.add("ng")},ly=()=>{un.close?un.close(null):history.back()};$t("#lx").addEventListener("click",ly);fetch(Ep("base.json")).then(i=>{if(!i.ok)throw new Error("base "+i.status);return i.json()}).then(cy).catch(i=>{console.error(i),Tu("3D\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u306E\u72B6\u614B\u3092\u78BA\u304B\u3081\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")});function cy(i){let t=un.touch!==void 0?un.touch:matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches;document.documentElement.classList.toggle("touch",t);let e;try{e=new oc({canvas:$t("#gl"),antialias:!0,stencil:!0,powerPreference:"high-performance"})}catch(x){throw Tu("\u304A\u4F7F\u3044\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u30013D\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3002"),x}e.outputColorSpace=Es,e.autoClear=!0;let n=Math.min(window.devicePixelRatio||1,2),s=n,r=new ki,o=new Pn(60,1,.5,4200);function a(){let x=un.inset&&un.inset();x&&["t","rr","b","l"].forEach((P,H)=>document.documentElement.style.setProperty("--"+P,"max(env(safe-area-inset-"+["top","right","bottom","left"][H]+", 0px), "+(x[H]||0)+"px)"))}function l(){a();let x=innerWidth,P=innerHeight;document.documentElement.classList.toggle("sm",x<900||P<480),e.setPixelRatio(s),e.setSize(x,P,!1),o.aspect=x/P,o.fov=x<P?72:56,o.updateProjectionMatrix()}let c=!1;addEventListener("resize",()=>{c=!0}),l();let f=new ce(new os(500,24,12),lp);f.frustumCulled=!1,f.renderOrder=-20,r.add(f);let v=new ce(new ai(9e3,9e3).rotateX(-Math.PI/2),sp);v.frustumCulled=!1,v.renderOrder=-10,r.add(v);let d=i.main.map((x,P)=>{let H=qi(x,7);return{n:x[0],no:x[1],k:x[2],f:x[3]/10,h:x[4]/10,md:x[6],lanes:x[5],p:H,bb:dc(H),L:ds(H),un:i.un.filter(q=>q[0]===P).map(q=>[q[1],q[2]])}}),u=qi(i.tj,0),m=bu(u),b=d.findIndex(x=>x.n==="\u5C71\u624B\u901A\u308A"),g=yp(d[b].p,u),_=Mp(r,i),M=(()=>{let x=_.MT,P=x.p.map(q=>[q[0],q[1]]),H=ds(P);return bu(P,q=>{let Y=Kt(Math.floor(q/8),0,x.p.length-2),Q=Kt((q-H[Y])/(H[Y+1]-H[Y]||1),0,1);return x.p[Y][2]+(x.p[Y+1][2]-x.p[Y][2])*Q})})(),R=_.segs.slice(),y=Sp(r,g,_,R),L=bp(R),w=wp(r,i.x,m),p=w.C;{let x=0,P=0;i.wp=[];for(let H=0;H<i.ward.length;H+=2)x+=i.ward[H],P+=i.ward[H+1],i.wp.push([x,P])}let S=(x,P)=>g.in(x,P)?g.z(g.uv(x,P)[0]):0,D=Tp(r,d,u,_.MT,i.ug.map(x=>({n:x[0],c:x[1],off:x[2],p:qi(x,3)})),i.se.map(x=>qi(x,0)),S,_.over),A=!0,B=i.lm,N=new Map;t&&(gc.defines.LITE=1);let O=gp(e,r,t),I=mp(r,x=>Ep("w/"+x+".json"),i,d.map(x=>({p:x.p,f:x.f,h:x.h,n:x.lanes,md:x.md,un:x.un})),[u],{m:b,s:g.s,R:g.R},{tree:hp(),pole:up()},(x,P)=>{if(O.dirt(),!P){for(let q of N.get(x.k)||[])r.remove(q),q.geometry.dispose();N.delete(x.k);return}let H=[];for(let[,q,Y]of x.ed||[]){let Q=[],ut=Y.length,xt=0;for(let j=0;j<ut;j++){let K=Y[(j+1)%ut];xt+=Y[j][0]*K[1]-K[0]*Y[j][1]}let gt=xt>0?1:-1;for(let j=0;j<ut;j++){let K=Y[j],dt=Y[(j+1)%ut],Nt=Math.hypot(dt[0]-K[0],dt[1]-K[1])||1,Zt=-(dt[1]-K[1])/Nt*gt*1.5,ae=(dt[0]-K[0])/Nt*gt*1.5,kt=(dt[0]-K[0])/Nt*.3,Jt=(dt[1]-K[1])/Nt*.3,Ot=[[K[0]-kt,K[1]-Jt],[dt[0]+kt,dt[1]+Jt],[dt[0]+kt+Zt,dt[1]+Jt+ae],[K[0]-kt+Zt,K[1]-Jt+ae]].map(jt=>[jt[0],q,-jt[1]]);Q.push(...Ot[0],...Ot[1],...Ot[2],...Ot[0],...Ot[2],...Ot[3])}let St=new Ge;St.setAttribute("position",new Fe(new Float32Array(Q),3));let st=new ce(St,G);st.matrixAutoUpdate=!1,st.renderOrder=2,r.add(st),H.push(st)}H.length&&N.set(x.k,H)}),G=new oi({color:16763176,side:2}),U=i.wp;function T(x,P){let H=!1,q=1e9,Y=0,Q=0;for(let ut=0,xt=U.length-1;ut<U.length;xt=ut++){let gt=U[ut],St=U[xt];gt[1]>P!=St[1]>P&&x<(St[0]-gt[0])*(P-gt[1])/(St[1]-gt[1])+gt[0]&&(H=!H);let st=St[0]-gt[0],j=St[1]-gt[1],K=Kt(((x-gt[0])*st+(P-gt[1])*j)/(st*st+j*j||1),0,1),dt=gt[0]+st*K,Nt=gt[1]+j*K,Zt=Math.hypot(x-dt,P-Nt);Zt<q&&(q=Zt,Y=dt,Q=Nt)}return H||q<=200?null:[Y+(x-Y)/q*199.5,Q+(P-Q)/q*199.5]}let F=[0,0,0,0,0];function k(x,P,H,q){let Y=(Q,ut)=>{F[0]=Q[ut],F[1]=Q[ut+1],F[2]=Q[ut+2],F[3]=Q[ut+3],F[4]=Q[ut+4],q(F)};I.segsAt(x-H,P-H,x+H,P+H,Y),L(x-H,P-H,x+H,P+H,Y)}function W(x,P,H,q){let Y=H-x,Q=q-P,ut=Math.hypot(Y,Q)||1,xt=Math.max(1,Math.ceil(ut/20)),gt=1,St=(st,j)=>{let K=st[j+4];if(K&&(h.lv||K===2||K===4))return;let dt=st[j+2]-st[j],Nt=st[j+3]-st[j+1],Zt=Y*Nt-Q*dt;if(Math.abs(Zt)<1e-9)return;let ae=((st[j]-x)*Nt-(st[j+1]-P)*dt)/Zt,kt=((st[j]-x)*Q-(st[j+1]-P)*Y)/Zt;ae>0&&ae<gt&&kt>=0&&kt<=1&&(gt=ae)};for(let st=0;st<xt;st++){let j=x+Y*st/xt,K=P+Q*st/xt,dt=x+Y*(st+1)/xt,Nt=P+Q*(st+1)/xt,Zt=[Math.min(j,dt)-.1,Math.min(K,Nt)-.1,Math.max(j,dt)+.1,Math.max(K,Nt)+.1];if(I.segsAt(Zt[0],Zt[1],Zt[2],Zt[3],St),L(Zt[0],Zt[1],Zt[2],Zt[3],St),gt<(st+1)/xt)break}return gt}function X(x,P,H){let q=I.hAt(x,P),Y=_.find(x,P);if(Y)for(let Q of Y){let ut=Q[0]+(Q[2]-Math.abs(Q[1])<.9&&!Y.some(xt=>xt!==Q&&Math.abs(xt[0]-Q[0])<1.5&&xt[2]-Math.abs(xt[1])>=.9)?_.D[Q[3]].k?1.05:1.25:.02);ut>q&&H>ut-3&&(q=ut)}if(q<7&&g.in(x,P)){let Q=g.z(g.uv(x,P)[0]);H>Q-2&&(q=Math.max(q,Q))}return q}function pt(x,P,H,q=999){let Y=X(x,P,q);for(let Q=0;Q<8;Q++)Y=Math.max(Y,X(x+Math.cos(Q*Xi/8)*H,P+Math.sin(Q*Xi/8)*H,q));return Y}let h={x:0,y:0,a:0,v:0,s:0,h:70,vh:0,w:0,hit:0,auto:0,g:0,rot:1,mode:0,roof:!1,st:0,lv:0,z:0,pz:0,inn:!1,tm:9},tt=.42,ht=new pn,ot=new pn;ht.add(ot),ht.scale.setScalar(tt),r.add(ht);let mt=new pn,Mt=[];mt.rotation.order="YZX",mt.visible=!1,r.add(mt);function Ft(x){if(Math.abs(h.x-g.c[0])>40||Math.abs(h.y-g.c[1])>g.R+8){h.lv=h.z=h.pz=0,h.inn=!1;return}let P=g.uv(h.x,h.y),H=Math.abs(P[1])<g.W&&Math.abs(P[0]-g.s)<g.R;if(H?(x||!h.inn)&&(h.lv=x||Math.abs(P[0]-g.s-g.k*P[1])>g.SP?1:0):h.lv=0,h.inn=H,h.lv){let q=Ci(g.p,g.L,P[0]),Y=(g.z(P[0]+1)-g.z(P[0]-1))/2;h.z=g.z(P[0]),h.pz=Math.atan(Y*(Math.cos(h.a)*q[2]+Math.sin(h.a)*q[3]))}else h.z=h.pz=0}let oe=(x,P)=>h.lv?g.z(g.uv(x,P)[0]):0;(function(){let x="#d9482b",P="#23282c",H="#2f3d47",q=[],Y=(gt,St,st,j,K)=>{let dt=new Ge,Nt=[],Zt=gt.length,ae=(kt,Jt)=>{let Ot=gt[kt%Zt];return[Ot[0],Ot[1],Jt*(Ot[2]===void 0?St:Ot[2])]};for(let kt=0;kt<Zt;kt++){let Jt=ae(kt,1),Ot=ae(kt+1,1),jt=ae(kt+1,-1),nn=ae(kt,-1);Nt.push(...Jt,...nn,...jt,...Jt,...jt,...Ot)}for(let kt of[1,-1])for(let Jt=1;Jt+1<Zt;Jt++){let Ot=[ae(0,kt),ae(Jt,kt),ae(Jt+1,kt)];kt<0&&Ot.reverse(),Nt.push(...Ot[0],...Ot[1],...Ot[2])}return dt.setAttribute("position",new Fe(new Float32Array(Nt),3)),dt.computeVertexNormals(),ge(Object.assign(dt),j,K)};q.push(Y([[1.86,.3,.74],[1.92,.52,.8],[1.84,.8,.8],[.98,.95,.8],[-1.62,.98,.8],[-1.8,.9,.8],[-1.86,.52,.8],[-1.8,.3,.76]],.8,.8,x)),q.push(Y([[1.02,.94,.74],[.36,1.46,.62],[-1.3,1.5,.62],[-1.66,.96,.74]],.7,.6,H)),q.push(Y([[.34,1.45,.64],[.26,1.545,.6],[-1.22,1.58,.6],[-1.36,1.49,.64]],.6,.6,"#f4f1ea"));for(let gt of[1,-1])q.push(ge(new Ce(.07,.52,.05).rotateZ(-.05).translate(-.42,1.2,gt*.7).rotateX(0),"#f4f1ea")),q.push(ge(new Ce(.13,.12,.16).translate(.74,1.02,gt*.86),x));q.push(ge(new Ce(3.3,.12,1.5).translate(0,.27,0),P)),q.push(ge(new Ce(.06,.16,.9).translate(1.9,.47,0),P));for(let gt of[1,-1])q.push(ge(new Ce(.1,.15,.34).translate(1.86,.68,gt*.56),"#fff6dc",1)),q.push(ge(new Ce(.08,.2,.28).translate(-1.83,.76,gt*.6),"#e01b1b",2));q.push(ge(new Ce(.03,.17,.34).translate(-1.87,.52,0),"#f3c72f")),q.push(ge(new Ce(.03,.17,.34).translate(1.935,.34,0),"#f3c72f"));let Q=fi({defines:{CAR:1}}),ut=new ce(Kn(q),Q);mt.add(ut);let xt=Kn([ge(new In(.31,.31,.21,16).rotateX(Math.PI/2),"#1d1f21"),ge(new In(.18,.18,.22,10).rotateX(Math.PI/2),"#c9ced1"),ge(new Ce(.05,.3,.225),"#8a9094")]);for(let[gt,St]of[[1.2,.72],[1.2,-.72],[-1.18,.72],[-1.18,-.72]]){let st=new pn,j=new ce(xt,Q);st.position.set(gt,.31,St),st.add(j),mt.add(st),Mt.push([st,j,gt>0])}})();let Rt=new pn,Qt=new pn,de=new oi({color:1778214,transparent:!0,opacity:.16,depthWrite:!1,side:2});(function(){let x="#d9482b",P="#f4f1ea",H="#2a3034",q="#31434f",Y=[],Q=(st,j,K,dt,Nt,Zt,ae,kt)=>Y.push(ge(new os(1,18,12).scale(dt,Nt,Zt).translate(st,j,K),ae,kt)),ut=(st,j,K,dt,Nt,Zt,ae,kt)=>Y.push(ge(new Ce(dt,Nt,Zt).translate(st,j,K),ae,kt));Q(.3,1.55,0,2.35,1.02,1,x),Q(.1,1.2,0,2.2,.72,.98,P),Q(1.35,1.72,0,1.32,.8,.9,q),Q(-.6,2.35,0,1.25,.42,.56,x),Y.push(ge(new In(.17,.4,4.6,12).rotateZ(Math.PI/2).translate(-4.1,1.9,0),x)),Y.push(ge(new In(.182,.215,.6,12).rotateZ(Math.PI/2).translate(-5.4,1.9,0),P));{let st=new Rs;st.moveTo(-6,1.75),st.lineTo(-6.75,3.15),st.lineTo(-7.2,3.15),st.lineTo(-6.75,1.75),st.lineTo(-6.95,1.05),st.lineTo(-6.6,1.05),st.closePath();for(let j of[-.05,.05]){let K=new gr(st).translate(0,0,j);Y.push(ge(K,x))}}ut(-5.3,1.95,0,.55,.06,1.9,P),ut(-.35,2.75,0,.16,.5,.16,H);for(let st of[.95,-.95])ut(.2,.06,st,3.9,.09,.09,H),ut(2.25,.16,st,.42,.09,.09,H),ut(1.1,.42,st*.85,.09,.75,.09,H),ut(-.8,.42,st*.85,.09,.75,.09,H),ut(-.05,1.62,st*1.02,.95,.62,.05,q);Q(-7.05,3.1,0,.1,.1,.1,"#e01b1b",1),Q(.6,.55,0,.12,.12,.12,"#fff6dc",1);let xt=fi({defines:{CAR:1}});ot.add(new ce(Kn(Y),xt));let gt=[];for(let st=0;st<3;st++)gt.push(ge(new Ce(4.9,.045,.27).translate(2.55,0,0).rotateY(st*Xi/3),"#33393d"));gt.push(ge(new In(.2,.24,.2,10),H)),Rt.add(new ce(Kn(gt),xt));let St=new ce(new fr(5,40).rotateX(-Math.PI/2),de);St.renderOrder=6,Rt.add(St),Rt.position.set(-.35,3.02,0),ot.add(Rt),Qt.add(new ce(Kn([ge(new Ce(1.5,.12,.03),"#33393d"),ge(new Ce(.12,1.5,.03),"#33393d")]),xt)),Qt.position.set(-6.85,2.45,.17),ot.add(Qt),ot.position.y=-.02})();for(let x of[ht,mt])x.traverse(P=>{P.isMesh&&!P.material.transparent&&(P.material.transparent=!0,P.renderOrder=3)});let Wt=new ce(new fr(1,28).rotateX(-Math.PI/2),new oi({color:660496,transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));Wt.renderOrder=4,r.add(Wt);let Se=(x,P)=>i.s.filter(H=>H[1].some(q=>q[0]===P)).map(H=>{let q=H[1].find(Q=>Q[0]===P),Y=x.near(q[1],q[2],!0);return H[0]==="\u5927\u5C71"?p[0].s-112:Y[1]<60?Y[0]:null}).filter(H=>H!==null),_e=wu(r,m,{nc:10,c:"#3f7f8c",st:Se(m,0),n:5}),Ve=wu(r,M,{nc:8,c:"#0079c2",st:Se(M,1),n:2}),Te=(x,P)=>m.near(x,P),fn=()=>{let x=Te(h.x,h.y);return x[1]<4.4&&h.h<5&&!h.lv?x[0]:null},ln=()=>{let x=M.near(h.x,h.y);return x[1]<4.4&&Math.abs(h.h-M.z(x[0]))<3?x[0]:null};function _n(x){_e.run(x,h,fn),Ve.run(x,h,ln)}function Tn(x,P){w.run(x,P,h,_e)}let Re={f:0,s:0,u:0},J={},yn=400,Oe=.35;function He(x){let P=_.D[x[3]].n[x[4]],H=Math.atan2(P[1],P[0]),q=Kt(x[1],-(x[2]-2.6),x[2]-2.6)-x[1],Y=Math.cos(H-h.a)<0?Math.PI:0;return{x:h.x-P[1]*q,y:h.y+P[0]*q,a:H+Y,ok:!0}}function Et(x,P,H){let q=_.find(x,P),Y=null;if(q)for(let Q of q)Math.abs(Q[0]-H)<1.6&&(!Y||Q[2]-Math.abs(Q[1])>Y[2]-Math.abs(Y[1]))&&(Y=Q);return Y}let re=null,ee=x=>{let P=Kt(x,0,1);return P*P*(3-2*P)};function pe(x){if(!re){let q=I.hAt(h.x,h.y),Y=_.find(h.x,h.y),Q=Y?Y.filter(K=>K[0]>q&&K[0]<h.h+1).sort((K,dt)=>dt[0]-K[0])[0]:null,ut=Q&&Et(h.x,h.y,Q[0]),xt=ut?He(ut):ne(h.x,h.y,h.a,q>.5?150:25),gt=xt.ok?xt:h,St=Math.hypot(gt.x-h.x,gt.y-h.y),st=0;for(let K=0;K<=12;K++)st=Math.max(st,I.hAt(h.x+(gt.x-h.x)*K/12,h.y+(gt.y-h.y)*K/12));let j=g.in(gt.x,gt.y)?g.z(g.uv(gt.x,gt.y)[0]):0;re={x0:h.x,y0:h.y,a0:h.a,h0:h.h,x:gt.x,y:gt.y,a:Math.atan2(Math.sin(gt.a-h.a),Math.cos(gt.a-h.a)),h:ut?X(gt.x,gt.y,ut[0]+1):xt.ok?j:X(h.x,h.y,h.h),m:!ut&&St>2&&st>.5?Math.min(h.h,st+2):null,k:0,T:Kt(.5+(h.h-h.g)*.0022+St*.004,.55,1.2)}}re.k+=x/re.T;let P=re.k,H=ee(P/(re.m===null?.8:.6));h.x=re.x0+(re.x-re.x0)*H,h.y=re.y0+(re.y-re.y0)*H,h.a=re.a0+re.a*H,h.v*=Math.exp(-x*8),h.s*=Math.exp(-x*8),h.vh=0,h.w=0,h.h=re.m===null?re.h0+(re.h-re.h0)*ee(P):P<.5?re.h0+(re.m-re.h0)*ee(P/.5):re.m+(re.h-re.m)*ee((P-.5)/.5),P>=1&&(h.h=re.h,re=null,vt())}function z(x){h.tm+=x,h.mode?Xt(x):E(x)}function E(x){let P=Ot=>J[Ot]?1:0,H=Kt(Re.f+P("up")-P("dn"),-1,1),q=Kt(Re.s+P("rt")-P("lf"),-1,1),Y=P("sr")-P("sl"),Q=Kt(Re.u+P("hi")-P("lo"),-1,1);h.g=pt(h.x,h.y,Oe,h.h);let ut=h.h-h.g;if((Q<0&&h.auto!==1||Q>0&&h.auto!==2)&&(h.auto=0),h.auto===1){pe(x);return}re=null,h.auto===2&&(Q=Kt((h.up-h.h)/9,.2,1),h.h>h.up-.6&&(h.auto=0));let xt=Kt(ut/3,.15,1),gt=(30+Math.min(h.h,300)*.22)*xt,St=(Ot,jt,nn,Qn)=>Ot+Kt(jt-Ot,-Qn*x,nn*x),st=H>0?H*gt:H*13*xt,j=Y*13*xt,K=h.v>0&&H<=0&&H<0?30:13;h.v=St(h.v,st,h.v<0?18:14,K),h.s=St(h.s,j,12,12),h.w+=(-q*1.25/(1+Math.abs(h.v)*.012)-h.w)*Math.min(1,x*4.5),h.a+=h.w*x;{let Ot=Q>0?Q*(16+Math.min(h.h,200)*.05):Q*(14+ut*1.7);h.vh=St(h.vh,Ot,h.vh<0?160:34,120),h.h=h.vh<0?Math.max(h.g,h.h+h.vh*x):h.h+h.vh*x}if(h.h>yn&&(h.h=yn,h.vh=0),h.vh<=0&&h.h-h.g<.12&&h.auto!==2&&Q<0){vt();return}h.h<=h.g&&(h.h=Math.min(h.g,h.h+Math.max(0,-h.vh)*x+15*x),h.vh=Math.max(0,h.vh));let dt=Math.cos(h.a),Nt=Math.sin(h.a),Zt=(dt*h.v+Nt*h.s)*x,ae=(Nt*h.v-dt*h.s)*x,kt=(Ot,jt)=>pt(Ot,jt,Oe,h.h)<=h.h+.25;if(kt(h.x+Zt,h.y+ae))h.x+=Zt,h.y+=ae;else{let Ot=Math.hypot(h.v,h.s);Ot>5&&(h.hit=Math.min(1,Ot/22)),kt(h.x+Zt,h.y)?h.x+=Zt:kt(h.x,h.y+ae)&&(h.y+=ae);let jt=Math.exp(-x*7);h.v*=jt,h.s*=jt,h.wall=performance.now()}let Jt=T(h.x,h.y);Jt&&(h.x=Jt[0],h.y=Jt[1],h.v*=1-3*x,h.s*=1-3*x,h.edge=!0)}let nt=.45,_t=[1.12,0,-1.12];function ft(x,P,H){if(x[4]===2&&!h.lv||x[4]===3&&h.lv)return;let q=h.x+Math.cos(h.a)*_t[P],Y=h.y+Math.sin(h.a)*_t[P],Q=x[2]-x[0],ut=x[3]-x[1],xt=Kt(((q-x[0])*Q+(Y-x[1])*ut)/(Q*Q+ut*ut||1),0,1),gt=q-(x[0]+Q*xt),St=Y-(x[1]+ut*xt),st=Math.hypot(gt,St);st<nt&&st>1e-4&&H(gt/st,St/st,nt-st,P)}let At=x=>x[4]===2&&!h.lv||x[4]===3&&h.lv;function Tt(x,P){let H=!1,q=Math.hypot(P[0]-x[0],P[1]-x[1])/2+.1;return k((x[0]+P[0])/2,(x[1]+P[1])/2,q,Y=>{if(H||At(Y))return;let Q=(gt,St,st,j)=>(St[0]-gt[0])*(j-gt[1])-(St[1]-gt[1])*(st-gt[0]),ut=[Y[0],Y[1]],xt=[Y[2],Y[3]];Q(x,P,Y[0],Y[1])*Q(x,P,Y[2],Y[3])<0&&Q(ut,xt,x[0],x[1])*Q(ut,xt,P[0],P[1])<0&&(H=!0)}),H}let lt=(x,P,H)=>[1.12,0,-1.12].map(q=>[x+Math.cos(H)*q,P+Math.sin(H)*q]),ct=(x,P)=>I.inB(x,P);function Ct(){let x=(Y,Q)=>{let ut=Q[2]-Q[0],xt=Q[3]-Q[1],gt=Kt(((Y[0]-Q[0])*ut+(Y[1]-Q[1])*xt)/(ut*ut+xt*xt||1),0,1);return Math.hypot(Y[0]-Q[0]-ut*gt,Y[1]-Q[1]-xt*gt)},P=(Y,Q,ut)=>{let xt=lt(Y,Q,ut);if(Tt(xt[0],xt[2]))return!1;let gt=9;return k(Y,Q,3.2,St=>{At(St)||(gt=Math.min(gt,x(xt[0],St),x(xt[1],St),x(xt[2],St),x([St[0],St[1]],[...xt[0],...xt[2]]),x([St[2],St[3]],[...xt[0],...xt[2]])))}),gt>.8},H=ct(h.x,h.y);if(!H&&P(h.x,h.y,h.a))return;for(let Y=0;Y<13;Y+=.7)for(let Q=0;Q<(Y?18:1);Q++){let ut=h.x+Math.cos(Q*Xi/18)*Y,xt=h.y+Math.sin(Q*Xi/18)*Y;if(!(H?ct(ut,xt):Y&&Tt([h.x,h.y],[ut,xt]))){for(let gt of[0,1,-1,2,-2,3,-3,4])if(P(ut,xt,h.a+gt*Math.PI/8)){h.x=ut,h.y=xt,h.a+=gt*Math.PI/8;return}}}let q=ne(h.x,h.y,h.a);h.x=q.x,h.y=q.y,h.a=q.a}function Xt(x){if((J.hi||Re.u>0)&&h.tm>.5){wt();return}let P=Math.max(Re.f,J.up?1:0,0),H=Math.max(-Re.f,J.dn?1:0,0),q=Kt(Re.s+(J.rt?1:0)-(J.lf?1:0),-1,1);h.st+=(q-h.st)*Math.min(1,x*(Math.abs(q)<.05?9:6));let Y=0,Q=h.v;P&&(Y+=Q<-.2?9*P:5.2*P*(1-Math.pow(Math.max(0,Q)/17,2))),H&&(Y-=Q>.25?10.5*H:3*H*(Q>-4.4?1:0));let ut=(P||H&&Q<.25?.25:1.15)+.006*Q*Q,xt=Q+Y*x;h.v=Math.abs(xt)<ut*x&&!P&&!H?0:xt-Math.sign(xt)*ut*x;let gt=.6/(1+Math.pow(Math.abs(h.v)/8.2,2)*.95),St=h.st*gt,st=h.x,j=h.y,K=h.a;if(h.a-=h.v*Math.tan(St)/2.45*x,h.x+=Math.cos(h.a)*h.v*x,h.y+=Math.sin(h.a)*h.v*x,h.roof){let kt=Math.cos(h.a),Jt=Math.sin(h.a),Ot=(jt,nn)=>Math.max(X(jt+kt*1.5,nn+Jt*1.5,h.h),X(jt-kt*1.5,nn-Jt*1.5,h.h),X(jt,nn,h.h))>h.h+.6;if(Ot(h.x,h.y)&&!Ot(st,j)&&(Ot(h.x,j)?Ot(st,h.y)?(h.x=st,h.y=j):h.x=st:h.y=j,Math.abs(h.v)>4&&(h.hit=.4),h.v*=Math.exp(-x*9)),h.g=X(h.x,h.y,h.h),h.h>h.g+.02&&(h.vh-=16*x,h.h+=h.vh*x),h.h<=h.g+.02&&(h.vh<-5&&(h.hit=Math.min(1,-h.vh/20)),h.h=h.g,h.vh=0,h.g<7&&(h.g<.1||g.in(h.x,h.y))&&(h.roof=!1,Ft(!0),h.h=h.z,Ct(),Ft(!0),h.h=h.z)),T(h.x,h.y)){let jt=T(st,j);h.x=jt?jt[0]:st,h.y=jt?jt[1]:j,h.v=0,h.edge=!0}h.pz=0;return}h.v-=9.8*Math.sin(h.pz)*x*.35,Ft(),h.h=h.g=h.z;let dt=0,Nt=Math.cos(h.a),Zt=Math.sin(h.a),ae=(kt,Jt,Ot,jt)=>{h.x+=kt*Ot,h.y+=Jt*Ot;let nn=Nt*Jt-Zt*kt;jt!==1&&(h.a+=Kt(nn*Ot*(jt===0?1:-1)*.55,-.05,.05));let Qn=-(kt*Nt+Jt*Zt)*Math.sign(h.v||1);Qn>.15?(dt=Math.max(dt,Qn*Math.abs(h.v)),h.v*=1-Kt(Qn*Qn*1.15,0,.96)):h.v*=1-.5*x};for(let kt=0;kt<2;kt++)for(let Jt=0;Jt<3;Jt++)k(h.x,h.y,3.2,Ot=>ft(Ot,Jt,ae));if(Te(h.x,h.y)[1]>5)for(let kt of p)kt.d>.6&&Math.abs(kt.q[0]-h.x)+Math.abs(kt.q[1]-h.y)<30&&kt.arms.forEach(Jt=>{for(let Ot=0;Ot<3;Ot++)ft(Jt.seg,Ot,ae)});for(let kt of _e.list){if(!kt.m.visible||h.lv)continue;let Jt=Te(h.x,h.y);if(Jt[1]>5)continue;let Ot=(kt.s-Jt[0])*kt.dir;if(Ot>-1.5&&Ot<_e.LEN+1.5){let jt=m.at(Jt[0]),nn=1.9*kt.dir,Qn=jt[0]-jt[3]*nn,qs=jt[1]+jt[2]*nn,jo=(h.x-Qn)*-jt[3]+(h.y-qs)*jt[2];if(Math.abs(jo)<3){let Qu=jo>=0?1:-1;h.x+=-jt[3]*Qu*(3-Math.abs(jo)),h.y+=jt[2]*Qu*(3-Math.abs(jo)),h.v*=.9}}}{let kt=lt(st,j,K),Jt=lt(h.x,h.y,h.a);(Tt(Jt[0],Jt[2])||kt.some((Ot,jt)=>Tt(Ot,Jt[jt])))&&(dt=Math.max(dt,Math.abs(h.v)),h.x=st,h.y=j,h.a=K,h.v*=-.15)}{let kt=T(h.x,h.y);kt&&(h.x=kt[0],h.y=kt[1],h.v*=.9,h.edge=!0)}dt>1.2&&(h.hit=Math.min(1,dt/9))}let V=null;function at(){h.tm=0,h.w=0,V=bt?null:[o.position.clone(),We.clone()]}function vt(){at(),h.mode=1,h.auto=0,re=null,h.vh=0,h.s=0,h.st=0,h.v=Kt(h.v,-3,9),h.h=h.g=X(h.x,h.y,h.h+.5);{let x=Et(h.x,h.y,h.h);if(x&&Math.abs(x[1])>x[2]-2.4){let P=_.D[x[3]],H=P.n[x[4]],q=(Math.abs(x[1])-(x[2]-2.4))*Math.sign(x[1]);h.x+=H[1]*q,h.y-=H[0]*q,h.h=h.g=X(h.x,h.y,h.h+2)}}h.roof=h.g>.1&&!(h.g<7&&g.in(h.x,h.y)),h.lv=h.z=h.pz=0,h.roof||(Ft(!0),h.h=h.z,Ct(),Ft(!0),h.h=h.z),Vs(t?"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002\u300C\u96E2\u9678\u300D\u3067\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059":"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002W\u30AD\u30FC\u3067\u96E2\u9678\u3057\u3066\u3001\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059",2600),Lt()}function wt(){at(),h.mode=0,h.roof=!1,h.v=Kt(h.v,-6,12),h.g=X(h.x,h.y,h.h),h.h+=.12,h.vh=9,h.auto=2,h.up=Math.min(yn,Math.max(h.h+14,pt(h.x,h.y,5)+6)),h.lv=0,Lt()}function Lt(){$t("#gt").textContent=h.mode?"\u96E2\u9678":"\u4E0A\u6607",$t("#brk").style.visibility=h.mode?"hidden":"",$t("#bk b").textContent=h.mode?"\u96E2\u9678":"\u7740\u9678",document.documentElement.classList.toggle("drv",!!h.mode)}function Dt(x,P){if(ct(x,P))return!1;let H=!0;return k(x,P,1.5,q=>{let Y=q[2]-q[0],Q=q[3]-q[1],ut=Kt(((x-q[0])*Y+(P-q[1])*Q)/(Y*Y+Q*Q||1),0,1);Math.hypot(q[0]+Y*ut-x,q[1]+Q*ut-P)<1.15&&(H=!1)}),H}function ne(x,P,H,q=260){let Y=[],Q=(st,j,K)=>{let dt=ds(st);for(let Nt=1;Nt<dt[dt.length-1]-1;Nt+=2){let Zt=Ci(st,dt,Nt),ae=Math.hypot(Zt[0]-x,Zt[1]-P)-(K?K.h:0);ae<q&&Y.push({d:ae,a:Zt,m:K,w:j})}};for(let st of d)Er(st.bb,x,P,q+20)&&Oo([x,P],st.p)<q+st.h&&Q(st.p,0,st);for(let st of I.CK.values())if(st.rd&&Math.abs((st.i+.5)*he-x)<he&&Math.abs((st.j+.5)*he-P)<he)for(let j of st.rd)j.w>=3.4&&Er(j.b||(j.b=dc(j.p)),x,P,q)&&Q(j.p,j.w,null);Y.sort((st,j)=>st.d-j.d);let ut=Y.slice(0,300).find(st=>(st.m||!g.in(st.a[0],st.a[1]))&&!T(st.a[0],st.a[1])&&Dt(st.a[0],st.a[1]))||(q<200?null:Y[0]);if(!ut)return{x,y:P,a:H||0,ok:!1};let xt=Math.atan2(ut.a[3],ut.a[2]);H!==void 0&&Math.cos(xt-H)<0&&(xt+=Math.PI);let gt=ut.a[0],St=ut.a[1];if(ut.m){let st=ut.m===d[b]?8.1:Math.max(2,ut.m.h-5.2);gt-=Math.sin(xt)*st,St+=Math.cos(xt)*st}return{x:gt,y:St,a:xt,ok:!0}}function yt(x){h.x=x.x,h.y=x.y,h.a=x.a,h.v=h.s=h.vh=h.w=h.st=0,h.auto=0,h.mode=0,h.roof=!1,h.lv=0,re=null,Lt(),h.g=pt(x.x,x.y,Oe),h.h=Math.max(x.h===void 0?70:x.h,pt(x.x,x.y,6)+(x.h===void 0?14:0)),Bt=x.a,bt=!0}let qt=0,Bt=0,bt=!0,fe=new $,Ze=new $,We=new $,Os=0,Ln=7;function Bs(){if(!V)return;let x=Kt(1-h.tm/.42,0,1),P=x*x*(3-2*x);if(!P){V=null;return}o.position.lerp(V[0],P),We.lerp(V[1],P),o.lookAt(We)}function zo(x){let P=h.a-Bt;P=Math.atan2(Math.sin(P),Math.cos(P)),Bt+=P*(bt?1:1-Math.exp(-x*(3+Math.abs(h.v)*.12)));let H=Math.cos(h.a),q=Math.sin(h.a),Y=o.aspect<1,Q=(ae,kt)=>h.roof?h.h:oe(ae,kt);if(o.up.set(0,1,0),mt.visible=qt!==1,qt===1){o.position.set(h.x+H*.25,h.h+1.28,-(h.y+q*.25)),We.set(h.x+H*12,Q(h.x+H*12,h.y+q*12)+1.05,-(h.y+q*12)),o.lookAt(We),bt=!1;return}if(qt===2){let ae=Yi(),kt=ae/Math.tan(ks());fe.set(h.x-Math.cos(Bt)*kt,h.h+ae,-(h.y-Math.sin(Bt)*kt)),bt||h.tm<.9?o.position.copy(fe):o.position.lerp(fe,1-Math.exp(-x*6)),We.set(h.x,h.h,-h.y),o.lookAt(We),Bs(),bt=!1;return}let ut=Math.cos(Bt),xt=Math.sin(Bt),gt=Kt(Nn,.7,2.4),St=((Y?12:10.8)+Math.abs(h.v)*.1)*gt,st=h.roof?1:W(h.x,h.y,h.x-ut*(St+.6),h.y-xt*(St+.6)),j=Math.max(1.4,st*(St+.6)-.6);(bt||!(Ln>.5&&Ln<40))&&(Ln=Math.min(St,j)),Ln+=(Math.min(St,j)-Ln)*(j<Ln?1-Math.exp(-x*14):(1-Math.exp(-x*4.2))*.6);let K=3.7*gt+(St-Ln)*.5,dt=h.x-ut*Ln,Nt=h.y-xt*Ln,Zt=(h.h+Q(dt,Nt))/2;o.position.set(dt,Zt+K,-Nt),We.set(h.x+ut*5.5,Q(h.x+ut*5.5,h.y+xt*5.5)+1.15,-(h.y+xt*5.5)),o.lookAt(We),Bs(),h.hit>.01&&(o.position.y+=Math.sin(performance.now()*.06)*.1*h.hit,h.hit*=Math.exp(-x*7)),bt=!1}function ko(x){if(ht.visible=!h.mode,mt.visible=!!h.mode,h.mode){zo(x);return}let P=h.a-Bt;P=Math.atan2(Math.sin(P),Math.cos(P)),Bt+=P*(bt?1:1-Math.exp(-x*3.4));let H=Math.cos(h.a),q=Math.sin(h.a),Y=Math.cos(Bt),Q=Math.sin(Bt),ut=o.aspect<1,xt=bt?1:1-Math.exp(-x*9);if(o.up.set(0,1,0),ot.visible=qt!==1,qt===1){let Nt=Math.sin(ot.rotation.z)*26;o.position.set(h.x+H*.8,h.h+.9,-(h.y+q*.8)),o.lookAt(h.x+H*42,h.h+1.7-Math.min(h.h*.26,15)+Nt*.35,-(h.y+q*42)),o.rotateZ(-ot.rotation.x*.55),bt=!1;return}if(qt===2){let Nt=Yi(),Zt=Nt/Math.tan(ks());fe.set(h.x-Y*Zt,h.h+Nt,-(h.y-Q*Zt)),o.position.lerp(fe,bt||h.tm<.9?1:1-Math.exp(-x*6)),We.set(h.x,h.h,-h.y),o.lookAt(We),Bs(),bt=!1;return}let gt=Kt(Nn,.55,3),St=(ut?25:20)*gt,st=h.x-Y*St,j=h.y-Q*St,K=6.6*gt;K=Math.max(K,Math.min(26,pt(st,j,2)+2.5-h.h)),Os+=(K-Os)*(bt?1:1-Math.exp(-x*5));let dt=h.auto===1;fe.set(st,h.h+Os,-j),o.position.lerp(fe,bt||h.tm<.9?1:1-Math.exp(-x*(dt?45:12))),Ze.set(h.x+Y*30,h.h+3-Math.min(h.h*.21,20),-(h.y+Q*30)),We.lerp(Ze,h.tm<.9?1:dt?1-Math.exp(-x*45):xt),o.lookAt(We),Bs(),h.hit>.01&&(o.position.y+=Math.sin(performance.now()*.05)*.35*h.hit,h.hit*=Math.exp(-x*6)),bt=!1}let En=0,Nn=1,xs=1,Xn=!1,zs=["\u5199\u771F","\u7D75"],Yi=()=>(o.aspect<1?128:98)*Nn,ks=()=>Kt(.8+Math.log(Nn)*.36,.55,1.36),Cn=xu(e,18,t?10:14,6,ue.uPh,ue.uPm),$n=xu(e,15,6,3,ue.uPf,ue.uPn),Zi=(function(){let x=new pn,P=(q,Y,Q,ut)=>{let xt=new ce(q.rotateX(-Math.PI/2),new oi({color:Y,transparent:!0,opacity:Q,depthTest:!1,depthWrite:!1}));xt.renderOrder=ut,xt.frustumCulled=!1,x.add(xt)},H=q=>{let Y=new Rs;return Y.moveTo(1.62+q,0),Y.lineTo(1.08-q*.6,.36+q),Y.lineTo(1.08-q*.6,-.36-q),Y.closePath(),new gr(Y)};return P(new mr(.8,1.06,48),16777215,.95,20),P(new mr(.86,1,48),14239787,1,21),P(H(.07),16777215,.95,20),P(H(0),14239787,1,21),x.visible=!1,r.add(x),x})();function Gs(x){En=x,$t("#ph b").textContent=zs[x],Ji()}function Ji(){$t("#zi").hidden=$t("#zo").hidden=qt===1;let x=$t("#cr");x.hidden=En!==0&&!Xn&&!Vo,x.classList.toggle("ng",Xn);let P=Xn?"\u822A\u7A7A\u5199\u771F\u3092\u8AAD\u307F\u8FBC\u3081\u3066\u3044\u307E\u305B\u3093":(En?"\u5730\u56F3":Vo?"\u822A\u7A7A\u5199\u771F\u30FB\u5730\u56F3":"\u822A\u7A7A\u5199\u771F")+"\uFF1A\u56FD\u571F\u5730\u7406\u9662\uFF08\u5730\u7406\u9662\u30BF\u30A4\u30EB\uFF09";x.textContent!==P&&(x.textContent=P)}function Pi(x){xs=Kt(xs*x,.42,3.6)}let Rn=x=>'<svg viewBox="0 0 24 24" fill="none" stroke="#14523a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+x+"</svg>",Ii={tree:Rn('<path d="M12 21v-7M12 14c-4 0-6-2.400-6-5.200C6 5.900 8.500 3 12 3s6 2.900 6 5.800C18 11.600 16 14 12 14zM12 11l2.500-2"/>'),muse:Rn('<path d="M4 9l8-5 8 5M5 9h14M6.500 9v8M10.200 9v8M13.800 9v8M17.500 9v8M4.500 20h15M5 17h14"/>'),book:Rn('<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500v13"/>'),hist:Rn('<path d="M4 7c3 1 13 1 16 0M5.500 11h13M7.500 7.500V20M16.500 7.500V20"/>'),sport:Rn('<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17M5 6.500c3.500 3 3.500 8 0 11M19 6.500c-3.500 3-3.500 8 0 11"/>'),onsen:Rn('<path d="M5 14c-2.500 5 16.500 5 14 0M9 4c-1.500 2 1.500 3 0 5.500M12.500 3c-1.500 2.500 1.500 4 0 7M16 4c-1.500 2 1.500 3 0 5.500"/>'),eki:Rn('<rect x="5.5" y="3" width="13" height="13.5" rx="3"/><path d="M5.5 10h13M9 13.4h.01M15 13.4h.01M8.5 20.5l2-4M15.5 20.5l-2-4"/>'),gov:Rn('<path d="M4 20h16M6 20V9h12v11M9 9V5h6v4M9.5 12.5h.01M14.5 12.5h.01M10.5 20v-4h3v4"/>'),hall:Rn('<path d="M4 20h16M5 20V10l7-5 7 5v10M9 20v-6M12 20v-6M15 20v-6"/>'),hosp:Rn('<rect x="5" y="4" width="14" height="16.5" rx="1.5"/><path d="M9.5 8v7M14.5 8v7M9.5 11.5h5"/>'),shop:Rn('<path d="M4 9l1.5-4.5h13L20 9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M5.5 12v8h13v-8M10 20v-5h4v5"/>'),zoo:Rn('<ellipse cx="12" cy="15.5" rx="4.2" ry="3.6"/><path d="M6.2 11.5v.01M9.6 7.6v.01M14.4 7.6v.01M17.8 11.5v.01" stroke-width="4"/>'),jct:Rn('<path d="M9 21L10.5 13C10.5 9 8 8 5.5 5M15 21l-1.5-8c0-4 2.5-5 5-8M12 20v-2M12 14.5v-1.5"/>')};for(let x in B.ic)Ii[x]='<svg viewBox="0 0 48 48">'+B.ic[x]+"</svg>";let C={};for(let x in Ii){let P=new Image;P.src="data:image/svg+xml,"+encodeURIComponent(Ii[x].replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')),C[x]=P}let Z=(x,P)=>[...x].reduce((H,q)=>H+(q.charCodeAt(0)<256?.6:1),0)*P,rt=x=>x<995?Math.max(10,Math.round(x/10)*10)+"m":(x/1e3).toFixed(1)+"km",et=B.in.map(x=>{let P=document.createElement("button");P.type="button",P.className="lm",P.innerHTML="<span>"+Ii[x[5]]+"</span><b>"+x[0]+"</b><i></i>",$t("#lb").appendChild(P);let H={n:x[0],id:x[1],x:x[2],y:x[3],h:x[4]+2,k:x[5],sub:x[6],b:x[7],e:P,w:Z(x[0],15)+84,d:0,on:!1};return P.addEventListener("click",()=>wc(Je.get(H.id)||{n:H.n,k:{eki:"\u99C5",hosp:"\u75C5\u9662",jct:"\u9AD8\u901F\u9053\u8DEF",shop:"\u8CB7\u3044\u7269"}[H.k]||"\u76EE\u5370",svg:Ii[H.k],t:H.sub})),H}),it=B.out.map(x=>({n:x[0],x:x[1],y:x[2],k:x[3],o:1})),Pt=et.filter(x=>x.k==="eki"||["\u6771\u4EAC\u5927\u4ECF","\u677F\u6A4B\u533A\u5F79\u6240","\u57CE\u5317\u4E2D\u592E\u516C\u5712","\u90FD\u7ACB\u6D6E\u9593\u516C\u5712"].includes(x.n)).map(x=>({n:x.n,x:x.x,y:x.y,k:x.k,o:0})),Gt=[];for(let x=0;x<8;x++){let P=document.createElement("div");P.className="fm",P.innerHTML="<span></span><b></b><i></i>",$t("#lb").appendChild(P),Gt.push({e:P,l:null})}let It=it,Ut=()=>t&&innerWidth<innerHeight,te=()=>64,ie=()=>Ut()?218:innerHeight<480?152:142,ve=()=>innerHeight-(t?210:90),Yt=(x,P)=>x.some(H=>H[0]<P[0]+P[2]&&P[0]<H[0]+H[2]&&H[1]<P[1]+P[3]&&P[1]<H[1]+H[3]),ye=D.names.map(x=>{let P=document.createElement("div");return P.className="rt",P.innerHTML="<b>"+x.n+"</b>"+(x.sub?"<i>"+x.sub+"</i>":""),P.style.background=x.c,P.style.color=x.ink,$t("#lb").appendChild(P),{p:x.p,b:dc(x.p),e:P,w:Z(x.n,14)+(x.sub?Z(x.sub,11)+5:0)+18,at:null}});function Xe(x){let P=o.position;for(let H=1;H<26;H++){let q=H/26,Y=P.y+(x[2]+1-P.y)*q;if(I.hAt(P.x+(x[0]-P.x)*q,-P.z+(x[1]+P.z)*q)>Y)return!1}return!0}function Be(x){let P=D.get()>.4,H=innerWidth,q=ie()+8,Y=ve()-4;for(let Q of ye){let ut=null;if(P&&(Q.at||Er(Q.b,h.x,h.y,600))){let xt=St=>{let st=Math.hypot(St[0]-h.x,St[1]-h.y);if(st>560)return null;let j=vs({x:St[0],y:St[1],h:St[2]+.5});if(!j||j[0]<Q.w/2+8||j[0]>H-Q.w/2-Ur()||j[1]<q||j[1]>Y)return null;let K=[j[0]-Q.w/2-4,j[1]-14,Q.w+8,28];return Yt(x,K)?null:[K,st,j]},gt=Q.at&&xt(Q.at);if(gt&&Xe(Q.at))ut=Q.at;else{gt=null;let St=[];for(let st of Q.p){let j=xt(st);j&&St.push([Math.abs(j[1]-170)+Math.abs(j[2][0]-H/2)*.25,st,j])}St.sort((st,j)=>st[0]-j[0]);for(let st of St.slice(0,10))if(Xe(st[1])){ut=st[1],gt=st[2];break}}ut&&x.push(gt[0])}!ut!=!Q.at&&Q.e.classList.toggle("on",!!ut),Q.at=ut}}function Ue(x){let P=innerWidth,H=h.mode&&!h.roof&&qt!==2,q=700+h.h*2.2,Y=et.filter(j=>(j.d=Math.hypot(j.x-h.x,j.y-h.y),j.d<q?!0:(j.on&&(j.on=!1,j.e.classList.remove("on")),!1))).sort((j,K)=>j.d-K.d),Q=0;for(let j of Y){let K=!1,dt=(j.x-h.x)*Math.cos(h.a)+(j.y-h.y)*Math.sin(h.a);if(Q<(H?3:6)&&(!H||dt>12&&j.d>18&&j.d<500)){let Nt=vs({x:j.x,y:j.y,h:j.h});if(Nt&&Nt[0]>30&&Nt[0]<P-30&&Nt[1]>-40&&Nt[1]<ve()-10){let Zt=Kt(Nt[1],ie(),ve()),ae=Kt(Nt[0],j.w/2+6,P-j.w/2-Ur()),kt=[ae-j.w/2,Zt-42,j.w,42];Yt(x,kt)||(K=!0,x.push(kt),Q++)}}K!==j.on&&(j.on=K,j.e.classList.toggle("on",K)),K&&(j.e.lastChild.textContent=rt(j.d))}Be(x);let ut=[],[,xt]=Ki(),gt=Ut()||innerHeight<480,St=j=>Math.hypot(j.x-h.x,j.y-h.y);It=it.concat(Pt.filter(j=>{let K=St(j);return K>750&&K<4500}).sort((j,K)=>St(j)-St(K)).slice(0,14));let st=[];if(!gt)for(let j of It){if(st.length>=Gt.length)break;let K=h.a-Math.atan2(j.y-h.y,j.x-h.x);K=Math.atan2(Math.sin(K),Math.cos(K));let dt=Z(j.n,13)+76;if(Math.abs(K)<tn*.96){let Nt=[P/2+K/tn*xt-dt/2-4,0,dt+8,1];Yt(ut,Nt)||(ut.push(Nt),st.push(j))}}for(let j of Gt)j.l&&st.indexOf(j.l)<0&&(j.l=null,j.e.classList.remove("on"));for(let j of st){let K=Gt.find(dt=>dt.l===j);K||(K=Gt.find(dt=>!dt.l),K.l=j,K.e.children[0].innerHTML=Ii[j.k],K.e.children[1].textContent=j.n,K.e.classList.add("on")),K.e.lastChild.textContent=rt(St(j))}}let tn=Math.PI*110/180,Ht=$t("#cp"),dn=Ht.getContext("2d"),Ie=0,di="",sn=[0,0];function Ki(){let x=innerWidth,P=qn.clientWidth||112,H=Ut()?0:$t(".top").offsetWidth,q=x+"/"+innerHeight+"/"+P+"/"+H;return q!==di&&(di=q,sn=Ut()?[126,Math.min(118,x/2-74)]:[8,Kt(Math.min(x/2-H-30,x/2-P-34),110,420)],Ht.style.top="calc("+sn[0]+"px + var(--t))",Ht.style.width=sn[1]*2+"px"),sn}let pi=["\u5317","\u5317\u6771","\u6771","\u5357\u6771","\u5357","\u5357\u897F","\u897F","\u5317\u897F"];function Li(){let[,x]=Ki(),P=x*2,H=48,q=Math.min(3,Math.max(1,window.devicePixelRatio||1));Ie!==P*q&&(Ie=P*q,Ht.width=Math.round(P*q),Ht.height=Math.round(H*q));let Y=dn,Q=90-h.a*180/Math.PI,ut=x/110,xt=x>300;Y.setTransform(q,0,0,q,0,0),Y.clearRect(0,0,P,H);let gt=Y.createLinearGradient(0,0,P,0);gt.addColorStop(0,"rgba(12,26,21,0)"),gt.addColorStop(.1,"rgba(12,26,21,.7)"),gt.addColorStop(.9,"rgba(12,26,21,.7)"),gt.addColorStop(1,"rgba(12,26,21,0)"),Y.fillStyle=gt,Y.fillRect(0,0,P,36),Y.textAlign="center",Y.textBaseline="middle";for(let St=Math.ceil((Q-110)/5)*5;St<=Q+110;St+=5){let st=x+(St-Q)*ut,j=(St%360+360)%360,K=Kt((1-Math.abs(St-Q)/110)*7,0,1);if(K<=0)continue;Y.globalAlpha=K;let dt=j%90===0,Nt=j%45===0;if(dt||Nt)Y.fillStyle=j===0?"#ff8a6b":"#fff",Y.font="700 "+(dt?xt?21:19:xt?14:12)+'px "Noto Sans JP","Hiragino Sans",sans-serif',Y.fillText(pi[j/45],st,14),Y.fillRect(st-(dt?1.25:.75),26,dt?2.5:1.5,dt?10:8);else{Y.fillStyle="rgba(255,255,255,.88)";let Zt=j%15===0;Y.fillRect(st-.6,Zt?27:30,1.2,Zt?9:6)}}if(Y.globalAlpha=1,Ut()||innerHeight<480)for(let St of it){let st=h.a-Math.atan2(St.y-h.y,St.x-h.x);if(st=Math.atan2(Math.sin(st),Math.cos(st)),Math.abs(st)>tn*.9)continue;let j=C[St.k],K=x+st/tn*x;j.complete&&j.naturalWidth&&Math.abs(K-x)>14&&Y.drawImage(j,K-9,31,18,18)}Y.beginPath(),Y.moveTo(x,33),Y.lineTo(x+9,47),Y.lineTo(x-9,47),Y.closePath(),Y.lineWidth=3,Y.lineJoin="round",Y.strokeStyle="#fff",Y.stroke(),Y.fillStyle="#d9482b",Y.fill()}function Pe(){Li();for(let x of ye)if(x.at){let P=vs({x:x.at[0],y:x.at[1],h:x.at[2]+.5});x.e.style.transform=P?"translate("+P[0].toFixed(1)+"px,"+P[1].toFixed(1)+"px) translate(-50%,-50%)":"translate(-999px,0)"}{let x=Ki()[1];for(let P of Gt){let H=P.l;if(H){let q=h.a-Math.atan2(H.y-h.y,H.x-h.x);q=Math.atan2(Math.sin(q),Math.cos(q)),P.e.style.transform="translate("+(innerWidth/2+q/tn*x).toFixed(1)+"px,"+te()+"px) translateX(-50%)"}}}for(let x of et){if(!x.on)continue;let P=vs({x:x.x,y:x.y,h:x.h});x.e.style.transform=P?"translate("+Kt(P[0],x.w/2+6,innerWidth-x.w/2-Ur()).toFixed(1)+"px,"+Kt(P[1],ie(),ve()).toFixed(1)+"px) translate(-50%,-100%)":"translate(-999px,0)"}}let Je=new Map,Mn=[],ze=null,en=0,on=un.id||"",Go=/手続き|図書館|史跡|寺|神社|集会|児童館|商店街|銭湯|動物|ひろば|公園|学校|病院|名所|文化/,Cp=new Set(et.map(x=>x.id).filter(Boolean));function Rp(){if(!un.items)return;let x=un.items();if(!(!x||x===ze)){ze=x,Mn=[];for(let P of x){let H=Je.get(P.i);if(!H){let[q,Y]=gu(P.la,P.lo);H=Object.assign({x:q,y:Y,far:Go.test(P.k)?125:52,w:Math.min(190,P.n.length*12.5+38),h:4},P),Je.set(P.i,H)}P.i===on&&(H.far=400),Cp.has(P.i)||Mn.push(H)}}}function Eu(x){let P=I.at4(x.x,x.y,60)[0];if(!P)return;let H=null,q=Y=>{for(let Q=1;Q<Y.length;Q++){let ut=Y[Q-1],xt=Y[Q][0]-ut[0],gt=Y[Q][1]-ut[1],St=Kt(((x.x-ut[0])*xt+(x.y-ut[1])*gt)/(xt*xt+gt*gt||1),0,1),st=ut[0]+xt*St,j=ut[1]+gt*St,K=Math.hypot(st-x.x,j-x.y);(!H||K<H[0])&&(H=[K,st,j])}};for(let Y of P.rd)q(Y.p);for(let Y of d)Er(Y.bb,x.x,x.y,40)&&q(Y.p);return H}function Pp(x){if(x.fx!==void 0)return;let P=Eu(x);if(P===void 0)return;if(!P||P[0]>60){x.fx=x.x,x.fy=x.y;return}let H=Math.max(0,W(P[1],P[2],x.x,x.y)-.7/Math.max(P[0],.7));x.fx=P[1]+(x.x-P[1])*H,x.fy=P[2]+(x.y-P[2])*H}let Cu=vp(r,t,I,(x,P)=>Eu({x,y:P})),Ru=0,Ip=$t("#lb"),Nr=[],Pu=t?7:12,Iu=[],Dr=new $;for(let x=0;x<Pu;x++){let P=document.createElement("button");P.type="button",P.className="lb",P.innerHTML='<span class="lb-i"></span><b></b>',P.addEventListener("click",()=>{P._p&&wc(P._p)}),Ip.appendChild(P),Nr.push(P)}function vs(x){return Dr.set(x.x,x.h,-x.y).project(o),Dr.z>1||Dr.z<-1?null:[(Dr.x+1)/2*innerWidth,(1-Dr.y)/2*innerHeight]}let Lu=0,Ur=()=>t?innerWidth<innerHeight?72:10:74,Nu=(x,P)=>P?{x:x.fx,y:x.fy,h:4.6}:x,Du=!1;function Lp(){let x=Du=!!(h.mode&&!h.roof&&qt!==2),P=[],H=qt===2?0:Kt(h.h*.9,25,110),q=h.x+Math.cos(h.a)*H,Y=h.y+Math.sin(h.a)*H,Q=Kt(50+h.h*.55,60,130)*(qt===2?Kt(Nn,1,1.6):1);for(let K of Mn){if(x){let kt=K.i===on?420:130;if(Math.abs(K.x-h.x)>kt||Math.abs(K.y-h.y)>kt||(Pp(K),K.fx===void 0))continue;let Jt=K.fx-h.x,Ot=K.fy-h.y,jt=Math.hypot(Jt,Ot),nn=Jt*Math.cos(h.a)+Ot*Math.sin(h.a);jt<K.far&&nn>-4&&P.push([K.i===on?-1:jt+(nn<3?10:0),K]);continue}let dt=K.x-q,Nt=K.y-Y,Zt=K.i===on?420:210;if(Math.abs(dt)>Zt||Math.abs(Nt)>Zt)continue;let ae=Math.hypot(dt,Nt);ae<Math.max(Q,K.far*.8)&&P.push([K.i===on?-1:ae,K])}P.sort((K,dt)=>K[0]-dt[0]);let ut=[],xt=[];if(qt!==1&&!x){let K=vs({x:h.x,y:h.y,h:h.h+.8});if(K){let dt=qt?40:52,Nt=qt?34:38;xt.push([K[0]-dt,K[1]-Nt,dt*2,Nt*2])}}{let K=qn.clientWidth||112;xt.push([innerWidth-K-20,0,K+20,K+22])}Ue(xt);let gt=Math.min(Pu,h.mode?9:7),St=ie(),st=ve(),j=0;for(let[,K]of P){if(ut.length>=gt)break;x||(K.h=Math.max(4,I.hAt(K.x,K.y))+1);let dt=vs(Nu(K,x));if(!dt||dt[0]<20||dt[0]>innerWidth-20||!x&&dt[1]>st+12||x&&(j++>40||W(h.x,h.y,K.fx,K.fy)<.985))continue;let Nt=Kt(dt[1],St,st),Zt=[Kt(dt[0],K.w/2+6,innerWidth-K.w/2-Ur())-K.w/2,Nt-32,K.w,32];Yt(xt,Zt)||(xt.push(Zt),ut.push(K))}Iu=ut,Nr.forEach(K=>{K._p&&ut.indexOf(K._p)<0&&(K._p=null,K.classList.remove("on"))});for(let K of ut){if(Nr.some(Nt=>Nt._p===K))continue;let dt=Nr.find(Nt=>!Nt._p);dt&&(dt._p=K,dt.style.setProperty("--c",K.c),dt.firstChild.innerHTML=K.svg,dt.lastChild.textContent=K.n,dt.setAttribute("aria-label",K.n+"\uFF08"+K.k+"\uFF09"),dt.classList.add("on"),dt.classList.toggle("fo",K.i===on))}}function Np(){Pe();let x=ie(),P=ve();for(let H of Nr){if(!H._p)continue;let q=vs(Nu(H._p,Du));if(!q){H.style.transform="translate(-999px,0)";continue}let Y=H._p.w/2;H.style.transform="translate("+Kt(q[0],Y+6,innerWidth-Y-Ur()).toFixed(1)+"px,"+Kt(q[1],x,P).toFixed(1)+"px) translate(-50%,-100%)"}}let qn=$t("#mm"),be=qn.getContext("2d"),Fr=new Map,Uu=Ap(i,d,_.D),_c=0,Vo=0,Ni=14,yc=(qn.clientWidth||112)<140?[13,12,14]:[14,13,15];Ni=yc[0],qn.addEventListener("click",()=>{Ni=yc[(yc.indexOf(Ni)+1)%3]});function Dp(x,P){let H=Ni+"/"+x+"/"+P,q=Fr.get(H);if(!q){q={im:new Image,ok:!1,n:0};let Y=()=>{q.im.src="https://cyberjapandata.gsi.go.jp/xyz/pale/"+H+".png"};q.im.onload=()=>{q.ok=!0,Vo++,Ji()},q.im.onerror=()=>{++q.n<3&&setTimeout(Y,1500*q.n)},Y(),Fr.set(H,q),Fr.size>160&&Fr.delete(Fr.keys().next().value)}return q}function Fu(){let x=qn.clientWidth||112,P=Math.min(3,Math.max(1,window.devicePixelRatio||1));_c!==x*P&&(_c=x*P,qn.width=qn.height=Math.round(_c));let H=x>=200?1:x>=160?.85:.7,q=2**(18-Ni),Y=gs(h.x)/q,Q=ms(h.y)/q,ut=256,xt=x/2/H/ut,gt=(gs(1)-gs(0))/q*ut;be.setTransform(P*H,0,0,P*H,qn.width/2,qn.height/2),be.imageSmoothingQuality="high",be.fillStyle="#e4e8df",be.fillRect(-x/H,-x/H,2*x/H,2*x/H);let St=[];for(let Jt=Math.floor(Y-xt);Jt<=Math.floor(Y+xt);Jt++)for(let Ot=Math.floor(Q-xt);Ot<=Math.floor(Q+xt);Ot++){let jt=Dp(Jt,Ot);jt.ok&&St.push([jt.im,Jt,Ot])}for(let[Jt,Ot,jt]of St)be.drawImage(Jt,(Ot-Y)*ut,(jt-Q)*ut,ut+.4,ut+.4);be.setTransform(P,0,0,P,qn.width/2,qn.height/2);let st=H*gt,j=x/2,K=x>=160,dt=K?8.5:7,Nt=j-dt-1.5;Uu.lines(be,h,x,st);let Zt=[[-13,-13,26,26],[-9,-j+3,18,19]],ae=(Jt,Ot,jt,nn)=>{let Qn=[Jt-dt-1,Ot-dt-1,dt*2+2,dt*2+2];if(Yt(Zt,Qn))return!1;Zt.push(Qn),be.beginPath(),be.arc(Jt,Ot,dt,0,Xi),be.fillStyle=nn?"#ffe9a6":"#fff",be.fill(),be.lineWidth=1.6,be.strokeStyle="#14523a",be.stroke();let qs=nn?dt*1.75:dt*1.55;return C[jt].complete&&C[jt].naturalWidth&&be.drawImage(C[jt],Jt-qs/2,Ot-qs/2,qs,qs),!0},kt=0;for(let Jt of it.concat(Pt.filter(Ot=>Ot.k!=="eki")).sort((Ot,jt)=>jt.o-Ot.o||Math.hypot(Ot.x-h.x,Ot.y-h.y)-Math.hypot(jt.x-h.x,jt.y-h.y))){let Ot=(Jt.x-h.x)*st,jt=-(Jt.y-h.y)*st,nn=Math.hypot(Ot,jt);nn<=Nt?ae(Ot,jt,Jt.k,!0):kt<(K?7:3)&&ae(Ot/nn*Nt,jt/nn*Nt,Jt.k,!0)&&kt++}Uu.names(be,h,x,st,Zt),kt=0;for(let Jt of et){if(Jt.k==="eki"||kt>=(Ni>14?8:Ni>13?4:0)||Math.abs(Jt.x-h.x)>j/st||Math.abs(Jt.y-h.y)>j/st)continue;let Ot=(Jt.x-h.x)*st,jt=-(Jt.y-h.y)*st;Math.hypot(Ot,jt)<=Nt&&ae(Ot,jt,Jt.k,!1)&&kt++}be.font='700 13px "Noto Sans JP","Hiragino Sans",sans-serif',be.textAlign="center",be.textBaseline="middle",be.lineWidth=3.5,be.strokeStyle="#fff",be.fillStyle="#c23a1f",be.lineJoin="round",be.strokeText("\u5317",0,-x/2+13),be.fillText("\u5317",0,-x/2+13),be.rotate(Math.PI/2-h.a),K||be.scale(.8,.8),be.fillStyle="#d9482b",be.strokeStyle="#fff",be.lineWidth=3,be.beginPath(),be.moveTo(0,-11),be.lineTo(7.5,7.5),be.lineTo(0,3.6),be.lineTo(-7.5,7.5),be.closePath(),be.stroke(),be.fill()}let Up=["\u9996\u90FD\u9AD85\u53F7\u6C60\u888B\u7DDA","\u9996\u90FD\u9AD8\u4E2D\u592E\u74B0\u72B6\u7DDA","\u90FD\u55B6\u4E09\u7530\u7DDA"];function Fp(){if(h.mode&&h.h>5){let x=Et(h.x,h.y,h.h);if(x)return Up[_.D[x[3]].nm]}for(let x of d)if(x.n&&Er(x.bb,h.x,h.y,30)&&Oo([h.x,h.y],x.p)<x.h)return x.n;return null}let Ou=0,Bu="";function Op(x,P){let H=(Y,Q)=>{let ut=Math.floor(Y/he),xt=Math.floor(Q/he),gt=I.CK.get(I.key(ut,xt));if(!gt||!gt.AG)return null;let St=gt.AG[(124-Kt(Math.floor((Q-xt*he)/4),0,124))*125+Kt(Math.floor((Y-ut*he)/4),0,124)];return St<0?null:gt.an[St]},q=H(x,P);for(let Y=1;q===null&&Y<=15;Y++)for(let Q=0;Q<16&&q===null;Q++)q=H(x+Math.cos(Q*Xi/16)*Y*4,P+Math.sin(Q*Xi/16)*Y*4);return q}function Bp(){let x=Op(h.x,h.y),P=x?x.split("|"):null,H=Fp(),q=(P?(P[2]?P[2]:"")+P[0]+"<b>"+P[1]+"\u756A</b>":"")+(H?"<i>"+H+"</i>":"");q!==Bu&&(Bu=q,$t("#ad").innerHTML=q,$t("#ad").style.visibility=q?"":"hidden")}let Ho={ArrowUp:"up",ArrowDown:"dn",ArrowLeft:"lf",ArrowRight:"rt",KeyW:"hi",KeyS:"lo",KeyA:"sl",KeyD:"sr",Space:"hi",ShiftLeft:"lo",ShiftRight:"lo"};addEventListener("keydown",x=>{if(!(x.metaKey||x.ctrlKey||x.altKey))if(Ho[x.code])Sn||(J[Ho[x.code]]=1,x.preventDefault());else{if(x.repeat)return;x.code==="KeyC"?Wo((qt+1)%3):x.code==="KeyR"?qo():!Sn&&x.code==="KeyP"?(Gu(),Gs(Xn?0:1-En),Xn=!1):qt!==1&&!Sn&&(x.key==="+"||x.key===";"||x.key==="=")?Pi(1/1.25):qt!==1&&!Sn&&x.key==="-"?Pi(1.25):x.code==="KeyN"?Sc(!Mc):!Sn&&x.code==="KeyL"?zu(!A):x.code==="Escape"&&(Sn?_s():Hu())}}),addEventListener("keyup",x=>{Ho[x.code]&&(J[Ho[x.code]]=0)}),addEventListener("blur",()=>{for(let x in J)J[x]=0;Re.f=Re.s=Re.u=0}),(function(){let x=$t("#wh"),P=$t("#kn"),H=null,q=0,Y=0,Q=46,ut=j=>Math.sign(j)*Math.max(0,Math.abs(j)-.12)/.88,xt=j=>{if(j.pointerId!==H)return;let K=(j.clientX-q)/Q,dt=(j.clientY-Y)/Q,Nt=Math.hypot(K,dt);Nt>1&&(K/=Nt,dt/=Nt),Re.s=ut(K),Re.f=-ut(dt),P.style.transform="translate("+(K*Q).toFixed(1)+"px,"+(dt*Q).toFixed(1)+"px)"};x.addEventListener("pointerdown",j=>{if(j.preventDefault(),H!==null)return;H=j.pointerId;try{x.setPointerCapture(H)}catch{}let K=x.getBoundingClientRect();q=K.left+K.width/2,Y=K.top+K.height/2,P.style.transition="none",xt(j)}),x.addEventListener("pointermove",xt);let gt=j=>{j.pointerId===H&&(H=null,Re.s=Re.f=0,P.style.transition="",P.style.transform="")};x.addEventListener("pointerup",gt),x.addEventListener("pointercancel",gt),x.addEventListener("lostpointercapture",gt);let St={u:0,d:0},st=(j,K)=>{let dt=new Set,Nt=()=>{St[K]=dt.size?1:0,Re.u=St.u-St.d,j.classList.toggle("on",dt.size>0)};j.addEventListener("pointerdown",ae=>{ae.preventDefault(),dt.add(ae.pointerId);try{j.setPointerCapture(ae.pointerId)}catch{}Nt()});let Zt=ae=>{dt.delete(ae.pointerId),Nt()};j.addEventListener("pointerup",Zt),j.addEventListener("pointercancel",Zt),j.addEventListener("lostpointercapture",Zt)};st($t("#gas"),"u"),st($t("#brk"),"d"),["touchstart","touchmove","gesturestart","contextmenu","dblclick"].forEach(j=>document.addEventListener(j,K=>{if(!K.target.closest(".scr")&&(K.preventDefault(),j==="touchstart")){let dt=K.target.closest("button,a,#mm");dt&&!dt.closest(".ctl")&&(dt._t=1)}},{passive:!1})),document.addEventListener("touchend",j=>{let K=j.target.closest("button,a,#mm");K&&K._t&&!K.closest(".scr")&&(K._t=0,K.click())})})();let zp=["\u5F8C\u308D\u304B\u3089","\u64CD\u7E26\u5E2D","\u4E0A\u304B\u3089"];function Wo(x){qt=x,bt=!0,$t("#vw b").textContent=zp[x],Ji()}let Mc=!1,Xo=0,kp=new xe("#cdd9e2"),Gp=new xe("#1b2433");function Sc(x){Mc=x,Xo=x?1:0,$t("#nt b").textContent=x?"\u591C":"\u663C",$t("#nt").classList.toggle("n",x),document.documentElement.classList.toggle("night",x)}function zu(x){A=x,$t("#ln").checked=x,Vs(x?"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306B\u8272\u3092\u4ED8\u3051\u307E\u3057\u305F":"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306E\u8272\u3092\u6D88\u3057\u307E\u3057\u305F")}function qo(){h.mode?(wt(),Vs("\u96E2\u9678\u3057\u307E\u3059")):h.auto!==1&&(h.auto=1,re=null)}let ku=0;function Vs(x,P){let H=$t("#tip");H.textContent=x,H.classList.add("on"),clearTimeout(ku),ku=setTimeout(()=>H.classList.remove("on"),P||2200)}function Gu(){Cn.retry(),$n.retry()}let Sn=null,Hs=["\u5927\u5C71\u99C5","\u677F\u6A4B\u533A\u5F79\u6240","\u9AD8\u5CF6\u5E73\u99C5","\u6210\u5897\u99C5","\u3068\u304D\u308F\u53F0\u99C5","\u6771\u4EAC\u5927\u4ECF","\u5FD7\u6751\u5742\u4E0A\u99C5","\u4E0A\u677F\u6A4B\u99C5","\u4E0B\u8D64\u585A\u99C5","\u84EE\u6839\u99C5","\u6D6E\u9593\u821F\u6E21\u99C5","\u57CE\u5317\u4E2D\u592E\u516C\u5712"].map(x=>et.find(P=>P.n===x));function _s(){Sn&&(Sn.classList.remove("on"),Sn=null,document.documentElement.classList.remove("ov"),Ac=performance.now())}function Vu(x){Sn&&Sn.classList.remove("on"),Sn=x,x.classList.add("on"),document.documentElement.classList.add("ov");for(let P in J)J[P]=0;Re.f=Re.s=Re.u=0}function Vp(){$t("#fps").textContent=Zo?"\u6BCE\u79D2"+Math.round(Zo)+"\u30B3\u30DE":"\u2015",Vu($t("#mn"))}function Hu(){un.close&&un.close([fp(h.y),dp(h.x)])}$t("#sp").innerHTML=Hs.map((x,P)=>'<button type="button" data-s="'+P+'">'+x.n+"</button>").join("");let jn=null,Wu=Math.PI/2,Yo=(x,P,H)=>bc(x,P-110,Wu,Math.max(80,(H||0)+45));function bc(x,P,H,q){let Y=T(x,P);Y&&(x=Y[0],P=Y[1]),h.x=x,h.y=P,h.v=h.s=h.vh=0,jn={x,y:P,a:H,h:q,t:performance.now()},$t("#load").hidden=!1,$t("#load").classList.add("mv")}if($t("#sp").addEventListener("click",x=>{let P=x.target.closest("[data-s]");if(P){let H=Hs[P.dataset.s];_s(),Yo(H.x,H.y,H.h)}}),$t("#mb").addEventListener("click",Vp),$t("#ln").addEventListener("change",x=>{A=x.target.checked}),$t("#mx").addEventListener("click",_s),$t("#vw").addEventListener("click",()=>Wo((qt+1)%3)),$t("#nt").addEventListener("click",()=>Sc(!Mc)),t){let x=$t("#bk");$t("#ped").prepend(x),x.addEventListener("pointerdown",P=>{P.preventDefault(),qo()})}else $t("#bk").addEventListener("click",qo);$t("#qt").addEventListener("click",Hu),$t("#ph").addEventListener("click",()=>{Gu(),Gs(Xn?0:1-En),Xn=!1,Ji()}),$t("#zi").addEventListener("click",()=>Pi(1/1.35)),$t("#zo").addEventListener("click",()=>Pi(1.35)),$t("#gl").addEventListener("wheel",x=>{x.preventDefault(),qt!==1&&Pi(Math.exp(Kt(x.deltaY,-60,60)*.004))},{passive:!1});{let x=new Map,P=0,H=$t("#gl"),q=()=>{let[Y,Q]=[...x.values()];return Math.hypot(Y[0]-Q[0],Y[1]-Q[1])};H.addEventListener("pointerdown",Y=>{x.set(Y.pointerId,[Y.clientX,Y.clientY]),x.size===2&&(P=q())}),H.addEventListener("pointermove",Y=>{if(x.has(Y.pointerId)&&(x.set(Y.pointerId,[Y.clientX,Y.clientY]),x.size===2&&qt!==1)){let Q=q();P>10&&Q>10&&Pi(P/Q),P=Q}});for(let Y of["pointerup","pointercancel","pointerleave"])H.addEventListener(Y,Q=>x.delete(Q.pointerId))}let Or=x=>String(x).replace(/[&<>"]/g,P=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[P]);function wc(x){$t("#cd-b").innerHTML='<div class="cd-h"><span class="cd-i" style="--c:'+Or(x.c||"#14523a")+'">'+x.svg+'</span><div><span class="cd-k">'+Or(x.k)+"</span><h2>"+Or(x.n)+"</h2></div></div>"+(x.t?"<p>"+Or(x.t)+"</p>":"")+(x.ad?"<dl><dt>\u4F4F\u6240</dt><dd>"+Or(x.ad)+"</dd></dl>":"")+(x.i&&un.open?'<button type="button" class="go">\u5730\u56F3\u3067\u8A73\u3057\u304F\u898B\u308B</button>':"");let P=$t("#cd-b .go");P&&P.addEventListener("click",()=>un.open(x.i)),Vu($t("#cd"))}$t("#cx").addEventListener("click",_s),$t("#cd").addEventListener("click",x=>{x.target.id==="cd"&&_s()}),$t("#cd").addEventListener("touchend",x=>{x.target.id==="cd"&&_s()});let Xu=0,Ac=performance.now(),Tc=0,Zo=0,Jo=0,Ec=0,Ws=0,Cc=0,Br=0,qu=0,Yu=0,Zu=0;function Hp(x){if(x>25){Cc=0,Ws++,s>.9&&Ws>1?(s=Math.max(.9,s-.25),c=!0,Ws=0):s<=.9&&x>27&&Ws>2&&(Ko.set(120,Math.max(300,Ko.y-80)),Ws=0);return}Ws=0,x<18.5&&s<n&&Zu<3&&++Cc>7&&(Cc=0,Zu++,s=Math.min(n,s+.25),c=!0)}let Ko=ue.uFogR.value.clone();function Ju(x){for(Tc+=x;Tc>=1/90;)z(1/90),Tc-=1/90;_n(x),Tn(x,Br)}let Rc=0,$o=0,Xs=0,Wp=0;function Pc(x){Nn+=(xs-Nn)*(bt?1:1-Math.exp(-x*9));let P=En===0&&Cn.start()&&$n.start(),H=qt===2,q=h.h,Y=h.mode&&h.roof&&Et(h.x,h.y,q)?1:1-Kt((q-5)/16,0,1),Q=q+(H?Yi():0),ut=Ko.y/620;if(ue.uCut.value=qt===1||h.mode&&!H?0:1,ue.uLow.value+=(Y-ue.uLow.value)*(bt?1:Math.min(1,x*5)),ue.uPho.value+=((P?1:0)-ue.uPho.value)*Math.min(1,x*6),ue.uFogR.value.set((300+Q*1.8)*ut,(820+Q*3)*ut),P){if(Rc-=x,Rc<=0){Rc=.12;let K=H?Yi()*.4:Math.min(260,110+q*.7);$o=h.x+Math.cos(Bt)*K,Xs=h.y+Math.sin(Bt)*K,Cn.near($o,Xs,Math.min(Cn.R,(260+Q*1.5)*(h.v>45?.6:1))),$n.near($o,Xs,Math.min($n.R,900+Q*4));let[dt,Nt]=Cn.count(),[Zt]=$n.count();!Xn&&dt+Zt===0&&Nt>=5&&(Xn=!0,Ji())}Cn.flush(4),$n.flush(3),Cn.pos(Xs),$n.pos(Xs),ue.uPc.value.set($o,-Xs,Cn.R,$n.R)}if(Zi.visible=H&&Nn>1.5,Zi.visible){Zi.position.set(h.x,q,-h.y),Zi.rotation.y=h.a;let K=Yi()/Math.sin(ks())*(o.aspect<1?.03:.024);Zi.scale.set(K,1,K)}{let K=A?qt===2?1:h.mode?0:Kt((h.h-9)/16,0,1):0;D.set(D.get()+(K-D.get())*Math.min(1,x*5))}let xt=Kt(h.tm/.28,.25,1);if(ht.scale.setScalar(tt*xt),mt.scale.setScalar(xt),h.mode){mt.position.set(h.x,q,-h.y),mt.rotation.y=h.a,mt.rotation.z=h.pz;let K=mt.children[0];K.rotation.x+=(Kt(h.st*h.v*.0055,-.05,.05)-K.rotation.x)*.12;for(let[dt,Nt,Zt]of Mt)Zt&&(dt.rotation.y=-h.st*.5),Nt.rotation.z-=h.v*x/.31}ht.position.set(h.x,q,-h.y),ht.rotation.y=h.a;let gt=Math.min(1,x*5),St=Kt(Re.f+(J.up?1:0)-(J.dn?1:0),-1,1),st=q-h.g>.3;ot.rotation.z+=((st?-h.v*.0055-St*.075:0)-ot.rotation.z)*gt,ot.rotation.x+=((st?-h.w*(.06+Math.abs(h.v)*.0075)+h.s*.014:0)-ot.rotation.x)*gt,ot.position.y=st?Math.sin(Br*1.7)*.07:0,h.rot+=((st||h.auto===2||h.vh>0?1:.6)-h.rot)*Math.min(1,x*.9),Rt.rotation.y+=x*27*h.rot,Qt.rotation.z+=x*40*h.rot,de.opacity=.17*h.rot;{let K=h.g,dt=1.5+Math.min(3,(q-K)*.025);Wt.position.set(h.x,h.mode?q+.05:K+.3,-h.y),Wt.rotation.set(0,h.mode?h.a:0,0),h.mode?Wt.scale.set(2.05,1,.98):Wt.scale.set(dt,1,dt),Wt.material.opacity=(.4-Math.min(.2,(q-K)*.0016))*(1-ue.uN.value*.6)}ko(x),f.position.copy(o.position),v.position.set(Math.round(o.position.x/50)*50,0,Math.round(o.position.z/50)*50),ue.uCar.value.set(h.x,q,-h.y),ue.uDir.value.set(Math.cos(h.a),-Math.sin(h.a)),ue.uTime.value=Br;{let K=7+q*.6;ue.uSpot.value.set(h.x+Math.cos(h.a)*K,-(h.y+Math.sin(h.a)*K),8+q*.24,h.mode?-1:Kt(1.25-q/260,.3,1)),ue.uBrake.value=h.mode&&(J.dn||Re.f<-.2)?1:0}let j=ue.uN.value+(Xo-ue.uN.value)*Math.min(1,x*2.5);ue.uN.value=Math.abs(j-Xo)<.004?Xo:j,ue.uFog.value.copy(kp).lerp(Gp,ue.uN.value);{let K=(ue.uPho.value<.5||Y>.4)&&ue.uN.value<.98;(Wp++&7)===0&&(I.show(o.position.x,-o.position.z,o.position.y),_.shadow(K),y.visible=K,D.show(o.position.x,-o.position.z))}{let K=H?0:Math.min(180,40+q*.6);O.run(h.x+Math.cos(Bt)*K,-(h.y+Math.sin(Bt)*K),performance.now())}e.render(r,o)}function Ku(x,P){$t("#kmh").textContent=Math.round(Math.hypot(h.v,h.mode?0:h.s)*3.6),$t("#alt").textContent=Math.round(h.h),x-Lu>170&&(Lu=x,Lp()),Np(),x-Ou>260&&(Ou=x,Bp()),x>en&&(en=x+2500,Rp()),x>Ru&&(Ru=x+400,Cu.run([...Je.values()],h.x+Math.cos(h.a)*Math.min(60,h.h),h.y+Math.sin(h.a)*Math.min(60,h.h),h.h<130?210:0)),x>Xu&&(Xu=x+(t?48:24),Fu()),x>qu&&h.edge&&(qu=x+6e3,Vs("3D\u3067\u898B\u3089\u308C\u308B\u306E\u306F\u3001\u677F\u6A4B\u533A\u306E\u4E2D\u3067\u3059",2600)),h.edge=!1,!h.mode&&x>Yu&&h.wall&&x-h.wall<200&&(Re.f||J.up)&&(Yu=x+7e3,Vs(t?"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002\u300C\u4E0A\u6607\u300D\u3067\u8D8A\u3048\u3089\u308C\u307E\u3059":"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002W\u30AD\u30FC\u3067\u4E0A\u6607\u3059\u308B\u3068\u8D8A\u3048\u3089\u308C\u307E\u3059",3e3))}function $u(x){if(Ic)return;requestAnimationFrame($u);let P=Math.max(0,x-Ac);Ac=x;let H=Math.min(.05,P/1e3);if(Br+=H,ju(H),jn&&Nc(),c&&(c=!1,l(),Sn===$t("#cd")&&Pc(0)),Sn!==$t("#cd")&&(!Sn&&!jn?Ju(H):(_n(H),Tn(H,Br)),Pc(H),Ku(x,H)),P<400&&(Jo+=P,Ec++,Jo>1e3)){let q=Jo/Ec;Zo=1e3/q,!Sn&&!jn&&!document.hidden&&!window.__noq&&Hp(q),Jo=0,Ec=0}}let Ic=!1,Lc=0,Xp=t?620:860;function ju(x){if(Lc-=x,Lc<=0){Lc=.15;let P=Math.min(1,Math.abs(h.v)/40);I.want(h.x,h.y,(Xp+Math.min(h.h,300)*(t?.5:1.1))*Kt(Ko.y/620,.6,1),Math.cos(h.a)*P,Math.sin(h.a)*P)}I.step(jn?6:1)}function Nc(){let x=[[0,0],[170,0],[-170,0],[0,170],[0,-170]],P=x.filter(Y=>I.ready(jn.x+Y[0],jn.y+Y[1])).length;if($t("#load p").textContent="\u8857\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u2026 "+Math.round(P/x.length*100)+"%",P<x.length&&performance.now()-jn.t<2e4)return;let H=jn;jn=null;let q=H.a===void 0?ne(H.x,H.y):{x:H.x,y:H.y,a:H.a};yt({x:q.x,y:q.y,a:q.a,h:H.h}),$t("#load").hidden=!0,Nc.t||(Nc.t=1,Wo(0),Vs(t?"\u5DE6\u4E0B\u306E\u4E38\u3092\u52D5\u304B\u3057\u305F\u65B9\u3078\u98DB\u3073\u307E\u3059\u3002\u300C\u7740\u9678\u300D\u3092\u62BC\u3059\u3068\u3001\u3059\u3050\u964D\u308A\u3066\u8ECA\u306B\u306A\u308A\u307E\u3059":"\u2191 \u524D\u3078\u3001\u2190 \u2192 \u5411\u304D\u3001W \u4E0A\u6607\u3001S \u4E0B\u964D\u3002R\u30AD\u30FC\u3067\u3059\u3050\u7740\u9678\u3057\u3066\u3001\u8ECA\u306B\u306A\u308A\u307E\u3059",6500),un.go&&un.go())}window.__quit=()=>{Ic=!0;try{I.end(),e.dispose(),e.forceContextLoss()}catch{}},$t("#gl").addEventListener("webglcontextlost",x=>{x.preventDefault(),Ic||Tu("3D\u306E\u8868\u793A\u304C\u6B62\u307E\u308A\u307E\u3057\u305F\u3002\u5730\u56F3\u306B\u623B\u3063\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}),Ji();{let x=un.at,P=x?gu(x[0],x[1]):null;if(P&&!T(P[0],P[1])){let H=on||un.z===void 0||un.z>=15?null:et.filter(q=>q.k==="eki").sort((q,Y)=>Math.hypot(q.x-P[0],q.y-P[1])-Math.hypot(Y.x-P[0],Y.y-P[1]))[0];H?Yo(H.x,H.y,H.h):on?Yo(P[0],P[1],0):bc(P[0],P[1],Wu,90)}else on="",Yo(Hs[0].x,Hs[0].y,Hs[0].h)}requestAnimationFrame($u),window.__d={SG:Cu,scene:r,car:h,inp:Re,key:J,put:yt,snap:ne,setView:Wo,night:Sc,close:_s,card:wc,segs0:R,CROSS:p,TA:_e,TB:Ve,U:ue,cam:o,R:e,sim:Ju,draw:Pc,hud:Ku,stream:ju,jump:bc,step:z,back:qo,shown:()=>Iu,ray:W,near2:Te,BR:g,DK:_,WD:I,top:pt,SPOT:Hs,P1:Cn,P2:$n,toCar:vt,toHeli:wt,surf:X,inB:ct,cross:Tt,spine:lt,ST:D,RN:ye,lines:zu,gz:x=>x?Ni=x:Ni,setPhoto:Gs,zoom:Pi,LS:et,FE:Gt,gOk:()=>Vo,zset:x=>{xs=Nn=x},pm:()=>En,fps:()=>Zo,pr:()=>s,go:()=>jn,base:i,main:d,fence:T,open0:Dt,MT:M,TJ:m,minimap:Fu,items:()=>Mn}}})();
