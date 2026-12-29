/* three.js r188, MIT License, Copyright 2010-2026 three.js authors (https://threejs.org) */
(()=>{var bf=0,ch=1,wf=2;var xo=1,Tf=2,gr=3,Si=0,pn=1,rn=2,Is=0,xr=1,hh=2,uh=3,fh=4,_o=5;var Ls=100,Af=101,Ef=102,Cf=103,Rf=104,vo=200,yo=201,Pf=202,If=203,_r=204,vr=205,Lf=206,Df=207,Nf=208,Uf=209,Ff=210,Of=211,Bf=212,zf=213,kf=214,Aa=0,Ea=1,Ca=2,ji=3,Ra=4,Pa=5,rr=6,Ia=7,dh=0,Gf=1,Vf=2,bi=0,ph=1,mh=2,gh=3,xh=4,_h=5,vh=6,yh=7;var Mh=300,ki=301,as=302,Mo=303,So=304,ws=1e3,gi=1001,La=1002,qe=1003,ul=1004;var Sh=1005;var fn=1006,Hf=1007;var Gi=1008;var On=1009,bh=1010,wh=1011,yr=1012,fl=1013,ai=1014,Bn=1015,li=1016,dl=1017,pl=1018,Ds=1020,Th=35902,Ah=35899,Eh=1021,Ch=1022,ci=1023,_i=1026,wi=1027,ml=1028,gl=1029,ls=1030,xl=1031;var _l=1033,bo=33776,wo=33777,To=33778,Ao=33779,vl=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,Tl=37496,Al=37488,El=37489,Eo=37490,Cl=37491,Rl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Gl=37820,Vl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Co=36285,Zl=36286;var Xr=2300,Da=2301,wa=2302,th=2303,eh=2400,nh=2401,ih=2402;var Wf=3200;var Rh=0,Xf=1,Vi="",Dn="srgb",Ts="srgb-linear",qr="linear",Ne="srgb";var Ta=7680;var qf=519,Yf=512,Zf=513,Jf=514,Ph=515,Kf=516,$f=517,Ih=518,Lh=519,jf=35044;var Dh="300 es",Yn=2e3,Yr=2001;function Ep(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Cp.Float16Array=Float16Array);function Rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qf(){let i=Zr("canvas");return i.style.display="block",i}var zu={},or=null;function Nh(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function td(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=td(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=td(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xi(...i){let t=i.join(" ");t in zu||(zu[t]=!0,se(...i))}function ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nd={[Aa]:Aa,[Ca]:rr,[Ra]:Ra,[ji]:Pa,[Ea]:Ea,[rr]:Ca,[Ia]:Ia,[Pa]:ji},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,Na=180/Math.PI;function Mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function Pp(i,t){return(i%t+t)%t}function Cc(i,t,e){return(1-e)*i+e*t}function Jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ip(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lp(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gh=class Gh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gh.prototype.isVector2=!0;var zt=Gh,yi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],v=n[s+3],d=r[o+0],u=r[o+1],g=r[o+2],S=r[o+3];if(v!==S||l!==d||c!==u||f!==g){let x=l*d+c*u+f*g+v*S;x<0&&(d=-d,u=-u,g=-g,S=-S,x=-x);let p=1-a;if(x<.9995){let y=Math.acos(x),A=Math.sin(y);p=Math.sin(p*y)/A,a=Math.sin(a*y)/A,l=l*p+d*a,c=c*p+u*a,f=f*p+g*a,v=v*p+S*a}else{l=l*p+d*a,c=c*p+u*a,f=f*p+g*a,v=v*p+S*a;let y=1/Math.sqrt(l*l+c*c+f*f+v*v);l*=y,c*=y,f*=y,v*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],v=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+f*v+l*u-c*d,t[e+1]=l*g+f*d+c*v-a*u,t[e+2]=c*g+f*u+a*d-l*v,t[e+3]=f*g-a*v-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),v=a(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*f*v+c*u*g,this._y=c*u*v-d*f*g,this._z=c*f*g+d*u*v,this._w=c*f*v-d*u*g;break;case"YXZ":this._x=d*f*v+c*u*g,this._y=c*u*v-d*f*g,this._z=c*f*g-d*u*v,this._w=c*f*v+d*u*g;break;case"ZXY":this._x=d*f*v-c*u*g,this._y=c*u*v+d*f*g,this._z=c*f*g+d*u*v,this._w=c*f*v-d*u*g;break;case"ZYX":this._x=d*f*v-c*u*g,this._y=c*u*v+d*f*g,this._z=c*f*g-d*u*v,this._w=c*f*v+d*u*g;break;case"YZX":this._x=d*f*v+c*u*g,this._y=c*u*v+d*f*g,this._z=c*f*g-d*u*v,this._w=c*f*v-d*u*g;break;case"XZY":this._x=d*f*v-c*u*g,this._y=c*u*v-d*f*g,this._z=c*f*g+d*u*v,this._w=c*f*v+d*u*g;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],v=e[10],d=n+a+v;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>v){let u=2*Math.sqrt(1+n-a-v);this._w=(f-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>v){let u=2*Math.sqrt(1+a-n-v);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+v-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vh=class Vh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),v=2*(r*n-o*e);return this.x=e+l*c+o*v-a*f,this.y=n+l*f+a*c-r*v,this.z=s+l*v+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rc.copy(this).projectOnVector(t),this.sub(Rc)}reflect(t){return this.sub(Rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vh.prototype.isVector3=!0;var Y=Vh,Rc=new Y,ku=new yi,Hh=class Hh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],v=n[7],d=n[2],u=n[5],g=n[8],S=s[0],x=s[3],p=s[6],y=s[1],A=s[4],w=s[7],I=s[2],M=s[5],m=s[8];return r[0]=o*S+a*y+l*I,r[3]=o*x+a*A+l*M,r[6]=o*p+a*w+l*m,r[1]=c*S+f*y+v*I,r[4]=c*x+f*A+v*M,r[7]=c*p+f*w+v*m,r[2]=d*S+u*y+g*I,r[5]=d*x+u*A+g*M,r[8]=d*p+u*w+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],v=f*o-a*c,d=a*l-f*r,u=c*r-o*l,g=e*v+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=v*S,t[1]=(s*c-f*n)*S,t[2]=(a*n-s*o)*S,t[3]=d*S,t[4]=(f*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=u*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hh.prototype.isMatrix3=!0;var he=Hh,Pc=new he,Gu=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:t,whitePoint:n,transfer:qr,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var Se=Dp();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=Zr("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Np=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ic(s[o].image)):r.push(Ic(s[o]))}else r=Ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Up=0,Lc=new Y,Mn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=fn,o=Gi,a=ci,l=On,c=i.DEFAULT_ANISOTROPY,f=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Mr(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Mh;Mn.DEFAULT_ANISOTROPY=1;var Wh=class Wh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],v=l[8],d=l[1],u=l[5],g=l[9],S=l[2],x=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(v-S)<.01&&Math.abs(g-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(v+S)<.1&&Math.abs(g+x)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,w=(u+1)/2,I=(p+1)/2,M=(f+d)/4,m=(v+S)/4,b=(g+x)/4;return A>w&&A>I?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=M/n,r=m/n):w>I?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=b/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=m/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-g)*(x-g)+(v-S)*(v-S)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(x-g)/y,this.y=(v-S)/y,this.z=(d-f)/y,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wh.prototype.isVector4=!0;var Ue=Wh,Fa=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var hl=class hl{constructor(t,e,n,s,r,o,a,l,c,f,v,d,u,g,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,v,d,u,g,S,x)}set(t,e,n,s,r,o,a,l,c,f,v,d,u,g,S,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=v,p[14]=d,p[3]=u,p[7]=g,p[11]=S,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let d=o*f,u=o*v,g=a*f,S=a*v;e[0]=l*f,e[4]=-l*v,e[8]=c,e[1]=u+g*c,e[5]=d-S*c,e[9]=-a*l,e[2]=S-d*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,u=l*v,g=c*f,S=c*v;e[0]=d+S*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*v,e[5]=o*f,e[9]=-a,e[2]=u*a-g,e[6]=S+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,u=l*v,g=c*f,S=c*v;e[0]=d-S*a,e[4]=-o*v,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*f,e[9]=S-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,u=o*v,g=a*f,S=a*v;e[0]=l*f,e[4]=g*c-u,e[8]=d*c+S,e[1]=l*v,e[5]=S*c+d,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,g=a*l,S=a*c;e[0]=l*f,e[4]=S-d*v,e[8]=g*v+u,e[1]=v,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*v+g,e[10]=d-S*v}else if(t.order==="XZY"){let d=o*l,u=o*c,g=a*l,S=a*c;e[0]=l*f,e[4]=-v,e[8]=c*f,e[1]=d*v+S,e[5]=o*f,e[9]=u*v-g,e[2]=g*v-u,e[6]=a*f,e[10]=S*v+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Op)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Zi.crossVectors(n,In),Zi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Zi.crossVectors(n,In)),Zi.normalize(),Zo.crossVectors(In,Zi),s[0]=Zi.x,s[4]=Zo.x,s[8]=In.x,s[1]=Zi.y,s[5]=Zo.y,s[9]=In.y,s[2]=Zi.z,s[6]=Zo.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],v=n[5],d=n[9],u=n[13],g=n[2],S=n[6],x=n[10],p=n[14],y=n[3],A=n[7],w=n[11],I=n[15],M=s[0],m=s[4],b=s[8],U=s[12],R=s[1],B=s[5],O=s[9],N=s[13],D=s[2],z=s[6],L=s[10],P=s[14],G=s[3],H=s[7],$=s[11],rt=s[15];return r[0]=o*M+a*R+l*D+c*G,r[4]=o*m+a*B+l*z+c*H,r[8]=o*b+a*O+l*L+c*$,r[12]=o*U+a*N+l*P+c*rt,r[1]=f*M+v*R+d*D+u*G,r[5]=f*m+v*B+d*z+u*H,r[9]=f*b+v*O+d*L+u*$,r[13]=f*U+v*N+d*P+u*rt,r[2]=g*M+S*R+x*D+p*G,r[6]=g*m+S*B+x*z+p*H,r[10]=g*b+S*O+x*L+p*$,r[14]=g*U+S*N+x*P+p*rt,r[3]=y*M+A*R+w*D+I*G,r[7]=y*m+A*B+w*z+I*H,r[11]=y*b+A*O+w*L+I*$,r[15]=y*U+A*N+w*P+I*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],v=t[6],d=t[10],u=t[14],g=t[3],S=t[7],x=t[11],p=t[15],y=l*u-c*d,A=a*u-c*v,w=a*d-l*v,I=o*u-c*f,M=o*d-l*f,m=o*v-a*f;return e*(S*y-x*A+p*w)-n*(g*y-x*I+p*M)+s*(g*A-S*I+p*m)-r*(g*w-S*M+x*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],v=t[9],d=t[10],u=t[11],g=t[12],S=t[13],x=t[14],p=t[15],y=e*a-n*o,A=e*l-s*o,w=e*c-r*o,I=n*l-s*a,M=n*c-r*a,m=s*c-r*l,b=f*S-v*g,U=f*x-d*g,R=f*p-u*g,B=v*x-d*S,O=v*p-u*S,N=d*p-u*x,D=y*N-A*O+w*B+I*R-M*U+m*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return t[0]=(a*N-l*O+c*B)*z,t[1]=(s*O-n*N-r*B)*z,t[2]=(S*m-x*M+p*I)*z,t[3]=(d*M-v*m-u*I)*z,t[4]=(l*R-o*N-c*U)*z,t[5]=(e*N-s*R+r*U)*z,t[6]=(x*w-g*m-p*A)*z,t[7]=(f*m-d*w+u*A)*z,t[8]=(o*O-a*R+c*b)*z,t[9]=(n*R-e*O-r*b)*z,t[10]=(g*M-S*w+p*y)*z,t[11]=(v*w-f*M-u*y)*z,t[12]=(a*U-o*B-l*b)*z,t[13]=(e*B-n*U+s*b)*z,t[14]=(S*A-g*I-x*y)*z,t[15]=(f*I-v*A+d*y)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,v=a+a,d=r*c,u=r*f,g=r*v,S=o*f,x=o*v,p=a*v,y=l*c,A=l*f,w=l*v,I=n.x,M=n.y,m=n.z;return s[0]=(1-(S+p))*I,s[1]=(u+w)*I,s[2]=(g-A)*I,s[3]=0,s[4]=(u-w)*M,s[5]=(1-(d+p))*M,s[6]=(x+y)*M,s[7]=0,s[8]=(g+A)*m,s[9]=(x-y)*m,s[10]=(1-(d+S))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ws.set(s[0],s[1],s[2]).length(),a=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let c=1/o,f=1/a,v=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=f,ti.elements[5]*=f,ti.elements[6]*=f,ti.elements[8]*=v,ti.elements[9]*=v,ti.elements[10]*=v,e.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Yn,l=!1){let c=this.elements,f=2*r/(e-t),v=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Yr)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=v,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,l=!1){let c=this.elements,f=2/(e-t),v=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===Yn)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===Yr)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=v,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};hl.prototype.isMatrix4=!0;var Be=hl,Ws=new Y,ti=new Be,Fp=new Y(0,0,0),Op=new Y(1,1,1),Zi=new Y,Zo=new Y,In=new Y,Hu=new Be,Wu=new yi,Qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],v=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-v,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bp=0,Xu=new Y,Xs=new yi,Li=new Be,Jo=new Y,Ur=new Y,zp=new Y,kp=new yi,qu=new Y(1,0,0),Yu=new Y(0,1,0),Zu=new Y(0,0,1),Ju={type:"added"},Gp={type:"removed"},qs={type:"childadded",child:null},Dc={type:"childremoved",child:null},Nc=!0,Uc=!0,Nn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Qi,n=new yi,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new he}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Nc,this.matrixWorldAutoUpdate=Uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jo.copy(t):Jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Ur,Jo,this.up):Li.lookAt(Jo,Ur,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Li),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),qs.child=t,this.dispatchEvent(qs),qs.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gp),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let v=l[c];r(t.shapes,v)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),v=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),v.length>0&&(n.shapes=v),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc=t}};Nn.DEFAULT_UP=new Y(0,1,0);var dn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let x=e.getJointPose(S,n),p=this._getHandJoint(c,S);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let f=c.joints["index-finger-tip"],v=c.joints["thumb-tip"],d=f.position.distanceTo(v.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Pp(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fc(o,r,t+1/3),this.g=Fc(o,r,t),this.b=Fc(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Se.workingToColorSpace(yn.copy(this),t),Math.round(be(yn.r*255,0,255))*65536+Math.round(be(yn.g*255,0,255))*256+Math.round(be(yn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let v=o-a;switch(c=f<=.5?v/(o+a):v/(2-o-a),o){case n:l=(s-r)/v+(s<r?6:0);break;case s:l=(r-n)/v+2;break;case r:l=(n-s)/v+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Dn){Se.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(vs),ei.s===0&&(ei.h=vs.h),vs.s===0&&(vs.h=ei.h);let n=Cc(ei.h,vs.h,e),s=Cc(ei.s,vs.s,e),r=Cc(ei.l,vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new de;de.NAMES=id;var As=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new Y,Di=new Y,Oc=new Y,Ni=new Y,Ys=new Y,Zs=new Y,Ku=new Y,Bc=new Y,zc=new Y,kc=new Y,Gc=new Ue,Vc=new Ue,Hc=new Ue,$r=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Di.subVectors(n,e),Oc.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(Di),l=ni.dot(Oc),c=Di.dot(Di),f=Di.dot(Oc),v=o*c-a*a;if(v===0)return r.set(0,0,0),null;let d=1/v,u=(c*l-a*f)*d,g=(o*f-a*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gc.setScalar(0),Vc.setScalar(0),Hc.setScalar(0),Gc.fromBufferAttribute(t,e),Vc.fromBufferAttribute(t,n),Hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Vc,r.y),o.addScaledVector(Hc,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Di.subVectors(t,e),ni.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ni.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ys.subVectors(s,n),Zs.subVectors(r,n),Bc.subVectors(t,n);let l=Ys.dot(Bc),c=Zs.dot(Bc);if(l<=0&&c<=0)return e.copy(n);zc.subVectors(t,s);let f=Ys.dot(zc),v=Zs.dot(zc);if(f>=0&&v<=f)return e.copy(s);let d=l*v-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(Ys,o);kc.subVectors(t,r);let u=Ys.dot(kc),g=Zs.dot(kc);if(g>=0&&u<=g)return e.copy(r);let S=u*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Zs,a);let x=f*g-u*v;if(x<=0&&v-f>=0&&u-g>=0)return Ku.subVectors(r,s),a=(v-f)/(v-f+(u-g)),e.copy(s).addScaledVector(Ku,a);let p=1/(x+S+d);return o=S*p,a=d*p,e.copy(n).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),$o.subVectors(this.max,Fr),Js.subVectors(t.a,Fr),Ks.subVectors(t.b,Fr),$s.subVectors(t.c,Fr),!Wc(Hp,Js,Ks,$s,$o)))return!1;Ji.subVectors(Ks,Js),Ki.subVectors($s,Ks),ys.subVectors(Js,$s);let e=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-ys.z,ys.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,ys.z,0,-ys.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-ys.y,ys.x,0];return Wc(e,Js,Ks,$s,$o)?(jo.crossVectors(Ji,Ki),e=[jo.x,jo.y,jo.z],Wc(e,Js,Ks,$s,$o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ii=new Y,Ko=new Mi,Js=new Y,Ks=new Y,$s=new Y,Ji=new Y,Ki=new Y,ys=new Y,Fr=new Y,$o=new Y,jo=new Y,Ms=new Y,Hp=[1,0,0,0,1,0,0,0,1];function Wc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),f=n.dot(Ms);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var sn=new Y,Qo=new zt,Wp=0,We=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jf,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?Uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ip(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lp(t,this.array)}};var jr=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xp=new Mi,Or=new Y,Xc=new Y,ri=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Xc)),this.expandByPoint(Or.copy(t.center).sub(Xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qp=0,qn=new Be,qc=new Nn,js=new Y,Ln=new Mi,Br=new Mi,pi=new Y,ta=new Y,ea=new Y,Ge=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ep(t)?Qr:jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return qc.lookAt(t),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ta.addVectors(this.boundingBox.min,Ln.min),ea.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ta),this.boundingBox.expandByPoint(ea)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(ta.addVectors(Ln.min,Br.min),ea.addVectors(Ln.max,Br.max),Ln.expandByPoint(ta),Ln.expandByPoint(ea)):(Ln.expandByPoint(Br.min),Ln.expandByPoint(Br.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)pi.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(t,c),pi.add(js)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new Y,l[U]=new Y;let f=new Y,v=new Y,d=new Y,u=new zt,g=new zt,S=new zt,x=new Y,p=new Y;function y(U,R,B){c[U]=c[R]=c[B]=1,f.fromBufferAttribute(n,U),v.fromBufferAttribute(n,R),d.fromBufferAttribute(n,B),u.fromBufferAttribute(r,U),g.fromBufferAttribute(r,R),S.fromBufferAttribute(r,B),v.sub(f),d.sub(f),g.sub(u),S.sub(u);let O=1/(g.x*S.y-S.x*g.y);isFinite(O)&&(x.copy(v).multiplyScalar(S.y).addScaledVector(d,-g.y).multiplyScalar(O),p.copy(d).multiplyScalar(g.x).addScaledVector(v,-S.x).multiplyScalar(O),a[U].add(x),a[R].add(x),a[B].add(x),l[U].add(p),l[R].add(p),l[B].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let U=0,R=A.length;U<R;++U){let B=A[U],O=B.start,N=B.count;for(let D=O,z=Math.min(t.count,O+N);D<z;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new Y,I=new Y,M=new Y,m=new Y;function b(U){M.fromBufferAttribute(s,U),m.copy(M);let R=a[U];w.copy(R),w.sub(M.multiplyScalar(M.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),I.crossVectors(m,R);let O=I.dot(l[U])<0?-1:1;o.setXYZW(U,w.x,w.y,w.z,O)}for(let U=0,R=n.count;U<R;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,f=new Y,v=new Y;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),S=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,x),f.subVectors(o,r),v.subVectors(s,r),f.cross(v),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,x),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),v.subVectors(s,r),f.cross(v),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,v=a.normalized,d=new c.constructor(l.length*f),u=0,g=0;for(let S=0,x=l.length;S<x;S++){a.isInterleavedBufferAttribute?u=l[S]*a.data.stride+a.offset:u=l[S]*f;for(let p=0;p<f;p++)d[g++]=c[u++]}return new We(d,f,v)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,v=c.length;f<v;f++){let d=c[f],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let v=0,d=c.length;v<d;v++){let u=c[v];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],v=r[c];for(let d=0,u=v.length;d<u;d++)f.push(v[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let v=o[c];this.addGroup(v.start,v.count,v.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=new Y,Yp=new Y,Zp=new he,si=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yc.subVectors(n,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zp.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jp=0,ts=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=xr,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_r,this.blendDst=vr,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new de().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new Y,Zc=new Y,na=new Y,ia=new Y,to=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zc.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),ia.copy(this.origin).sub(Zc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=ia.dot(this.direction),l=-ia.dot(na),c=ia.lengthSq(),f=Math.abs(1-o*o),v,d,u,g;if(f>0)if(v=o*l-a,d=o*a-l,g=r*f,v>=0)if(d>=-g)if(d<=g){let S=1/f;v*=S,d*=S,u=v*(v+o*d+2*a)+d*(o*v+d+2*l)+c}else d=r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;else d=-r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;else d<=-g?(v=Math.max(0,-(-o*r+a)),d=v>0?-r:Math.min(Math.max(-r,-l),r),u=-v*v+d*(d+2*l)+c):d<=g?(v=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(v=Math.max(0,-(o*r+a)),d=v>0?r:Math.min(Math.max(-r,-l),r),u=-v*v+d*(d+2*l)+c);else d=o>0?-r:r,v=Math.max(0,-(o*d+a)),u=-v*v+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(Zc).addScaledVector(na,d),u}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,v=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),v>=0?(a=(t.min.z-d.z)*v,l=(t.max.z-d.z)*v):(a=(t.max.z-d.z)*v,l=(t.min.z-d.z)*v),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,v=t.x-o.x,d=t.y-o.y,u=t.z-o.z,g=e.x-o.x,S=e.y-o.y,x=e.z-o.z,p=n.x-o.x,y=n.y-o.y,A=n.z-o.z,w=Math.abs(l),I=Math.abs(c),M=Math.abs(f),m,b,U,R,B,O,N,D,z,L,P,G;if(w>=I&&w>=M?(U=l,O=v,z=g,G=p,l>=0?(m=c,b=f,R=d,B=u,N=S,D=x,L=y,P=A):(m=f,b=c,R=u,B=d,N=x,D=S,L=A,P=y)):I>=M?(U=c,O=d,z=S,G=y,c>=0?(m=f,b=l,R=u,B=v,N=x,D=g,L=A,P=p):(m=l,b=f,R=v,B=u,N=g,D=x,L=p,P=A)):(U=f,O=u,z=x,G=A,f>=0?(m=l,b=c,R=v,B=d,N=g,D=S,L=p,P=y):(m=c,b=l,R=d,B=v,N=S,D=g,L=y,P=p)),U===0)return null;let H=m/U,$=b/U,rt=1/U,h=R-H*O,Pt=B-$*O,Q=N-H*z,lt=D-$*z,ot=L-H*G,Mt=P-$*G,xt=ot*lt-Mt*Q,kt=h*Mt-Pt*ot,pe=Q*Pt-lt*h;if(s){if(xt<0||kt<0||pe<0)return null}else if((xt<0||kt<0||pe<0)&&(xt>0||kt>0||pe>0))return null;let Zt=xt+kt+pe;if(Zt===0)return null;let _e=rt*(xt*O+kt*z+pe*G);return(Zt>0?_e<0:_e>0)?null:this.at(_e/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$u=new Be,Ss=new to,sa=new ri,ju=new Y,ra=new Y,oa=new Y,aa=new Y,Qu=new Y,tf=new Y,ef=new Y,la=new zt,ca=new zt,ha=new zt,Jc=new Ue,ua=new Ue,nf=new Y,fa=new Y,fe=class extends Nn{constructor(t=new Ge,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ua.setScalar(0);for(let c=0,f=o.length;c<f;c++){let v=l[c];v!==0&&(Jc.fromBufferAttribute(o[c],e),a?ua.addScaledVector(Jc,v):ua.addScaledVector(Jc.sub(n),v))}n.add(ua)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(sa.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(sa,ju)===null||Ss.origin.distanceToSquared(ju)>(t.far-t.near)**2))&&($u.copy(r).invert(),Ss.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,v=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){let x=d[g],p=o[x.materialIndex],y=Math.max(x.start,u.start),A=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let w=y,I=A;w<I;w+=3){let M=a.getX(w),m=a.getX(w+1),b=a.getX(w+2);s=da(this,p,t,n,c,f,v,M,m,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),S=Math.min(a.count,u.start+u.count);for(let x=g,p=S;x<p;x+=3){let y=a.getX(x),A=a.getX(x+1),w=a.getX(x+2);s=da(this,o,t,n,c,f,v,y,A,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){let x=d[g],p=o[x.materialIndex],y=Math.max(x.start,u.start),A=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let w=y,I=A;w<I;w+=3){let M=w,m=w+1,b=w+2;s=da(this,p,t,n,c,f,v,M,m,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let x=g,p=S;x<p;x+=3){let y=x,A=x+1,w=x+2;s=da(this,o,t,n,c,f,v,y,A,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Kp(i,t,e,n,s,r,o,a){let l;if(t.side===pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Si,a),l===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:i}}function da(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ra),i.getVertexAttribute("position",l,oa),i.getVertexAttribute("position",c,aa);let f=Kp(i,t,e,n,ra,oa,aa,nf);if(f){let v=new Y;$r.getBarycoord(nf,ra,oa,aa,v),s&&(i.getVertexAttribute("uv",a,la),i.getVertexAttribute("uv",l,ca),i.getVertexAttribute("uv",c,ha),f.uv=new zt().addScaledVector(la,v.x).addScaledVector(ca,v.y).addScaledVector(ha,v.z)),r&&(i.getVertexAttribute("uv1",a,la),i.getVertexAttribute("uv1",l,ca),i.getVertexAttribute("uv1",c,ha),f.uv1=new zt().addScaledVector(la,v.x).addScaledVector(ca,v.y).addScaledVector(ha,v.z)),o&&(i.getVertexAttribute("normal",a,Qu),i.getVertexAttribute("normal",l,tf),i.getVertexAttribute("normal",c,ef),f.normal=new Y().addScaledVector(Qu,v.x).addScaledVector(tf,v.y).addScaledVector(ef,v.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new Y,materialIndex:0};$r.getNormal(ra,oa,aa,d.normal),f.face=d,f.barycoord=v}return f}var eo=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=qe,f=qe,v,d){super(null,o,a,l,c,f,s,r,v,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Be,sf=new Be,pa=[],rf=new Mi,$p=new Be,zr=new fe,kr=new ri,ns=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),rf.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),kr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),sf.multiplyMatrices(n,Qs),zr.matrixWorld=sf,zr.raycast(t,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new eo(new Float32Array(s*this.count),s,this.count,ml,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new ri,jp=new zt(.5,.5),ma=new Y,Es=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],v=r[5],d=r[6],u=r[7],g=r[8],S=r[9],x=r[10],p=r[11],y=r[12],A=r[13],w=r[14],I=r[15];if(s[0].setComponents(c-o,u-f,p-g,I-y).normalize(),s[1].setComponents(c+o,u+f,p+g,I+y).normalize(),s[2].setComponents(c+a,u+v,p+S,I+A).normalize(),s[3].setComponents(c-a,u-v,p-S,I-A).normalize(),n)s[4].setComponents(l,d,x,w).normalize(),s[5].setComponents(c-l,u-d,p-x,I-w).normalize();else if(s[4].setComponents(c-l,u-d,p-x,I-w).normalize(),e===Yn)s[5].setComponents(c+l,u+d,p+x,I+w).normalize();else if(e===Yr)s[5].setComponents(l,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=jp.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new Be,Ba=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var za=class extends ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ka=new Y,Ga=new Y,af=new Be,Gr=new to,ga=new ri,Kc=new Y,lf=new Y,Va=class extends Nn{constructor(t=new Ge,e=new za){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ka.fromBufferAttribute(e,s-1),Ga.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ka.distanceTo(Ga);t.setAttribute("lineDistance",new Ie(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;af.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(af);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let S=u,x=g-1;S<x;S+=c){let p=f.getX(S),y=f.getX(S+1),A=xa(this,t,Gr,l,p,y,S);A&&e.push(A)}if(this.isLineLoop){let S=f.getX(g-1),x=f.getX(u),p=xa(this,t,Gr,l,S,x,g-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let S=u,x=g-1;S<x;S+=c){let p=xa(this,t,Gr,l,S,S+1,S);p&&e.push(p)}if(this.isLineLoop){let S=xa(this,t,Gr,l,g-1,u,g-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ka.fromBufferAttribute(a,s),Ga.fromBufferAttribute(a,r),e.distanceSqToSegment(ka,Ga,Kc,lf)>n)return;Kc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kc);if(!(c<t.near||c>t.far))return{distance:c,point:lf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cf=new Y,hf=new Y,no=class extends Va{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cf.fromBufferAttribute(e,s),hf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cf.distanceTo(hf);t.setAttribute("lineDistance",new Ie(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var io=class extends Mn{constructor(t=[],e=ki,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Bi=class extends Mn{constructor(t,e,n=ai,s,r,o,a=qe,l=qe,c,f=_i,v=1){if(f!==_i&&f!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:v};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},so=class extends Bi{constructor(t,e=ai,n=ki,s,r,o=qe,a=qe,l,c=_i){let f={width:t,height:t,depth:1},v=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ro=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},we=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],v=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(v,2));function g(S,x,p,y,A,w,I,M,m,b,U){let R=w/m,B=I/b,O=w/2,N=I/2,D=M/2,z=m+1,L=b+1,P=0,G=0,H=new Y;for(let $=0;$<L;$++){let rt=$*B-N;for(let h=0;h<z;h++){let Pt=h*R-O;H[S]=Pt*y,H[x]=rt*A,H[p]=D,c.push(H.x,H.y,H.z),H[S]=0,H[x]=0,H[p]=M>0?1:-1,f.push(H.x,H.y,H.z),v.push(h/m),v.push(1-$/b),P+=1}}for(let $=0;$<b;$++)for(let rt=0;rt<m;rt++){let h=d+rt+z*$,Pt=d+rt+z*($+1),Q=d+(rt+1)+z*($+1),lt=d+(rt+1)+z*$;l.push(h,Pt,lt),l.push(Pt,Q,lt),G+=6}a.addGroup(u,G,U),u+=G,d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cr=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Y,f=new zt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let v=0,d=3;v<=e;v++,d+=3){let u=n+v/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let v=1;v<=e;v++)r.push(v,v+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},En=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],v=[],d=[],u=[],g=0,S=[],x=n/2,p=0;y(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(u,2));function y(){let w=new Y,I=new Y,M=0,m=(e-t)/n;for(let b=0;b<=r;b++){let U=[],R=b/r,B=R*(e-t)+t;for(let O=0;O<=s;O++){let N=O/s,D=N*l+a,z=Math.sin(D),L=Math.cos(D);I.x=B*z,I.y=-R*n+x,I.z=B*L,v.push(I.x,I.y,I.z),w.set(z,m,L).normalize(),d.push(w.x,w.y,w.z),u.push(N,1-R),U.push(g++)}S.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let R=S[U][b],B=S[U+1][b],O=S[U+1][b+1],N=S[U][b+1];(t>0||U!==0)&&(f.push(R,B,N),M+=3),(e>0||U!==r-1)&&(f.push(B,O,N),M+=3)}c.addGroup(p,M,0),p+=M}function A(w){let I=g,M=new zt,m=new Y,b=0,U=w===!0?t:e,R=w===!0?1:-1;for(let O=1;O<=s;O++)v.push(0,x*R,0),d.push(0,R,0),u.push(.5,.5),g++;let B=g;for(let O=0;O<=s;O++){let D=O/s*l+a,z=Math.cos(D),L=Math.sin(D);m.x=U*L,m.y=x*R,m.z=U*z,v.push(m.x,m.y,m.z),d.push(0,R,0),M.x=z*.5+.5,M.y=L*.5*R+.5,u.push(M.x,M.y),g++}for(let O=0;O<s;O++){let N=I+O,D=B+O;w===!0?f.push(D,D+1,N):f.push(D+1,D,N),b+=3}c.addGroup(p,b,w===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ha=class i extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let A=new Y,w=new Y,I=new Y;for(let M=0;M<e.length;M+=3)u(e[M+0],A),u(e[M+1],w),u(e[M+2],I),l(A,w,I,y)}function l(y,A,w,I){let M=I+1,m=[];for(let b=0;b<=M;b++){m[b]=[];let U=y.clone().lerp(w,b/M),R=A.clone().lerp(w,b/M),B=M-b;for(let O=0;O<=B;O++)O===0&&b===M?m[b][O]=U:m[b][O]=U.clone().lerp(R,O/B)}for(let b=0;b<M;b++)for(let U=0;U<2*(M-b)-1;U++){let R=Math.floor(U/2);U%2===0?(d(m[b][R+1]),d(m[b+1][R]),d(m[b][R])):(d(m[b][R+1]),d(m[b+1][R+1]),d(m[b+1][R]))}}function c(y){let A=new Y;for(let w=0;w<r.length;w+=3)A.x=r[w+0],A.y=r[w+1],A.z=r[w+2],A.normalize().multiplyScalar(y),r[w+0]=A.x,r[w+1]=A.y,r[w+2]=A.z}function f(){let y=new Y;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let w=x(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;o.push(w,1-I)}g(),v()}function v(){for(let y=0;y<o.length;y+=6){let A=o[y+0],w=o[y+2],I=o[y+4],M=Math.max(A,w,I),m=Math.min(A,w,I);M>.9&&m<.1&&(A<.2&&(o[y+0]+=1),w<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,A){let w=y*3;A.x=t[w+0],A.y=t[w+1],A.z=t[w+2]}function g(){let y=new Y,A=new Y,w=new Y,I=new Y,M=new zt,m=new zt,b=new zt;for(let U=0,R=0;U<r.length;U+=9,R+=6){y.set(r[U+0],r[U+1],r[U+2]),A.set(r[U+3],r[U+4],r[U+5]),w.set(r[U+6],r[U+7],r[U+8]),M.set(o[R+0],o[R+1]),m.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),I.copy(y).add(A).add(w).divideScalar(3);let B=x(I);S(M,R+0,y,B),S(m,R+2,A,B),S(b,R+4,w,B)}}function S(y,A,w,I){I<0&&y.x===1&&(o[A]=y.x-1),w.x===0&&w.z===0&&(o[A]=I/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],o=[],a=new Y,l=new Be;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),v=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),v<=c&&(c=v,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(be(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(be(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),v=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*f-u*v+this.aX,c=d*v+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,v){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+v)+(l-a)/v;d*=f,u*=f,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var uf=new Y,ff=new Y,$c=new Fh,jc=new Fh,Qc=new Fh,Xa=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(ff.subVectors(s[0],s[1]).add(s[0]),c=ff);let v=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=uf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(v),u),S=Math.pow(v.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u);S<1e-4&&(S=1),g<1e-4&&(g=S),x<1e-4&&(x=S),$c.initNonuniformCatmullRom(c.x,v.x,d.x,f.x,g,S,x),jc.initNonuniformCatmullRom(c.y,v.y,d.y,f.y,g,S,x),Qc.initNonuniformCatmullRom(c.z,v.z,d.z,f.z,g,S,x)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,v.x,d.x,f.x,this.tension),jc.initCatmullRom(c.y,v.y,d.y,f.y,this.tension),Qc.initCatmullRom(c.z,v.z,d.z,f.z,this.tension));return n.set($c.calc(l),jc.calc(l),Qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function df(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Qp(i,t){let e=1-i;return e*e*t}function tm(i,t){return 2*(1-i)*i*t}function em(i,t){return i*i*t}function Hr(i,t,e,n){return Qp(i,t)+tm(i,e)+em(i,n)}function nm(i,t){let e=1-i;return e*e*e*t}function im(i,t){let e=1-i;return 3*e*e*i*t}function sm(i,t){return 3*(1-i)*i*i*t}function rm(i,t){return i*i*i*t}function Wr(i,t,e,n,s){return nm(i,t)+im(i,e)+sm(i,n)+rm(i,s)}var oo=class extends Un{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends Un{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y),Wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ao=class extends Un{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Un{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Un{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(t,s.x,r.x,o.x),Hr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Un{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(t,s.x,r.x,o.x),Hr(t,s.y,r.y,o.y),Hr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],v=s[o>s.length-3?s.length-1:o+2];return n.set(df(a,l.x,c.x,f.x,v.x),df(a,l.y,c.y,f.y,v.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},pf=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Xa,CubicBezierCurve:oo,CubicBezierCurve3:qa,EllipseCurve:hr,LineCurve:ao,LineCurve3:Ya,QuadraticBezierCurve:lo,QuadraticBezierCurve3:Za,SplineCurve:co}),Ja=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ho=class extends Ja{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ao(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new lo(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new oo(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new co(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new hr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let v=c.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cs=class extends ho{constructor(t){super(t),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ho().fromJSON(s))}return this}};function om(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=um(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let f=a,v=l;for(let d=e;d<s;d+=e){let u=i[d],g=i[d+1];u<a&&(a=u),g<l&&(l=g),u>f&&(f=u),g>v&&(v=g)}c=Math.max(f-a,v-l),c=c!==0?32767/c:0}return uo(r,o,e,a,l,c,0),o}function sd(i,t,e,n,s){let r;if(s===Sm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=mf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=mf(o/n|0,i[o],i[o+1],r);return r&&ur(r,r.next)&&(po(r),r=r.next),r}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Xe(e.prev,e,e.next)===0)){if(po(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function uo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&gm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?lm(i,n,s,r):am(i)){t.push(l.i,i.i,c.i),po(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=cm(Rs(i),t),uo(i,t,e,n,s,r,2)):o===2&&hm(i,t,e,n,s,r):uo(Rs(i),t,e,n,s,r,1);break}}}function am(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),v=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=f&&g.x<=d&&g.y>=v&&g.y<=u&&Vr(s,a,r,l,o,c,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,v=r.y,d=o.y,u=Math.min(a,l,c),g=Math.min(f,v,d),S=Math.max(a,l,c),x=Math.max(f,v,d),p=sh(u,g,t,e,n),y=sh(S,x,t,e,n),A=i.prevZ,w=i.nextZ;for(;A&&A.z>=p&&w&&w.z<=y;){if(A.x>=u&&A.x<=S&&A.y>=g&&A.y<=x&&A!==s&&A!==o&&Vr(a,f,l,v,c,d,A.x,A.y)&&Xe(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=u&&w.x<=S&&w.y>=g&&w.y<=x&&w!==s&&w!==o&&Vr(a,f,l,v,c,d,w.x,w.y)&&Xe(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=p;){if(A.x>=u&&A.x<=S&&A.y>=g&&A.y<=x&&A!==s&&A!==o&&Vr(a,f,l,v,c,d,A.x,A.y)&&Xe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=y;){if(w.x>=u&&w.x<=S&&w.y>=g&&w.y<=x&&w!==s&&w!==o&&Vr(a,f,l,v,c,d,w.x,w.y)&&Xe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function cm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ur(n,s)&&od(n,e,e.next,s)&&fo(n,s)&&fo(s,n)&&(t.push(n.i,e.i,s.i),po(e),po(e.next),e=i=s),e=e.next}while(e!==i);return Rs(e)}function hm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vm(o,a)){let l=ad(o,a);o=Rs(o,o.next),l=Rs(l,l.next),uo(o,t,e,n,s,r,0),uo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function um(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=sd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_m(c))}s.sort(fm);for(let r=0;r<s.length;r++)e=dm(s[r],e);return e}function fm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dm(i,t){let e=pm(i,t);if(!e)return t;let n=ad(e,i);return Rs(n,n.next),Rs(e,e.next)}function pm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ur(i,e))return e;do{if(ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let v=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(v<=n&&v>r&&(r=v,o=e.x<e.next.x?e:e.next,v===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let v=Math.abs(s-e.y)/(n-e.x);fo(e,i)&&(v<f||v===f&&(e.x>o.x||e.x===o.x&&mm(o,e)))&&(o=e,f=v)}e=e.next}while(e!==a);return o}function mm(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function gm(i,t,e,n){let s=i;do s.z===0&&(s.z=sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xm(s)}function xm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _m(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Vr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&rd(i,t,e,n,s,r,o,a)}function vm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ym(i,t)&&(fo(i,t)&&fo(t,i)&&Mm(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||ur(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function od(i,t,e,n){let s=va(Xe(i,t,e)),r=va(Xe(i,t,n)),o=va(Xe(e,n,i)),a=va(Xe(e,n,t));return!!(s!==r&&o!==a||s===0&&_a(i,e,t)||r===0&&_a(i,n,t)||o===0&&_a(e,i,n)||a===0&&_a(e,t,n))}function _a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function va(i){return i>0?1:i<0?-1:0}function ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&od(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fo(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Mm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ad(i,t){let e=rh(i.i,i.x,i.y),n=rh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mf(i,t,e,n){let s=rh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function po(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var oh=class{static triangulate(t,e,n=2){return om(t,e,n)}},sr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gf(t),xf(n,t);let o=t.length;e.forEach(gf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,xf(n,e[l]);let a=oh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ps=class i extends Ha{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zi=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,v=t/a,d=e/l,u=[],g=[],S=[],x=[];for(let p=0;p<f;p++){let y=p*d-o;for(let A=0;A<c;A++){let w=A*v-r;g.push(w,-y,0),S.push(0,0,1),x.push(A/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let A=y+c*p,w=y+c*(p+1),I=y+1+c*(p+1),M=y+1+c*p;u.push(A,w,M),u.push(w,I,M)}this.setIndex(u),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(S,3)),this.setAttribute("uv",new Ie(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},fr=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],v=t,d=(e-t)/s,u=new Y,g=new zt;for(let S=0;S<=s;S++){for(let x=0;x<=n;x++){let p=r+x/n*o;u.x=v*Math.cos(p),u.y=v*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,f.push(g.x,g.y)}v+=d}for(let S=0;S<s;S++){let x=S*(n+1);for(let p=0;p<n;p++){let y=p+x,A=y,w=y+n+1,I=y+n+2,M=y+1;a.push(A,w,M),a.push(w,I,M)}}this.setIndex(a),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},dr=class i extends Ge{constructor(t=new Cs([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(r,3)),this.setAttribute("uv",new Ie(o,2));function c(f){let v=s.length/3,d=f.extractPoints(e),u=d.shape,g=d.holes;sr.isClockWise(u)===!1&&(u=u.reverse());for(let x=0,p=g.length;x<p;x++){let y=g[x];sr.isClockWise(y)===!0&&(g[x]=y.reverse())}let S=sr.triangulateShape(u,g);for(let x=0,p=g.length;x<p;x++){let y=g[x];u=u.concat(y)}for(let x=0,p=u.length;x<p;x++){let y=u[x];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let x=0,p=S.length;x<p;x++){let y=S[x],A=y[0]+v,w=y[1]+v,I=y[2]+v;n.push(A,w,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return bm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function bm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var is=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],v=new Y,d=new Y,u=[],g=[],S=[],x=[];for(let p=0;p<=n;p++){let y=[],A=p/n,w=o+A*a,I=t*Math.cos(w),M=Math.sqrt(t*t-I*I),m=0;p===0&&o===0?m=.5/e:p===n&&l===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let U=b/e,R=s+U*r;v.x=-M*Math.cos(R),v.y=I,v.z=M*Math.sin(R),g.push(v.x,v.y,v.z),d.copy(v).normalize(),S.push(d.x,d.y,d.z),x.push(U+m,1-A),y.push(c++)}f.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let A=f[p][y+1],w=f[p][y],I=f[p+1][y],M=f[p+1][y+1];(p!==0||o>0)&&u.push(A,w,M),(p!==n-1||l<Math.PI)&&u.push(w,I,M)}this.setIndex(u),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(S,3)),this.setAttribute("uv",new Ie(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_f(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_f(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function _f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var ld={clone:Ns,merge:Sn},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new de().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ka=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $a=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:r=t,a=2*e-n;break;case ih:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:o=t,l=2*n-e;break;case ih:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,v=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),S=g*g,x=S*g,p=-d*x+2*d*S-d*g,y=(1+d)*x+(-1.5-2*d)*S+(-.5+d)*g+1,A=(-1-u)*x+(1.5+u)*S+.5*g,w=u*x-u*S;for(let I=0;I!==a;++I)r[I]=p*o[f+I]+y*o[c+I]+A*o[l+I]+w*o[v+I];return r}},tl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),v=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*v+o[l+d]*f;return r}},el=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,v=this.outTangents;if(!f||!v){let g=(n-e)/(s-e),S=1-g;for(let x=0;x!==a;++x)r[x]=o[c+x]*S+o[l+x]*g;return r}let d=a*2,u=t-1;for(let g=0;g!==a;++g){let S=o[c+g],x=o[l+g],p=u*d+g*2,y=v[p],A=v[p+1],w=t*d+g*2,I=f[w],M=f[w+1],m=Cm(n,e,y,I,s);r[g]=cd(m,S,A,M,x)}return r}};function cd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Em(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=cd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Em(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ya(t.settings)&&(n.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ya(this.settings)&&(vf(this.settings.inTangents,t),vf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ya(this.settings)&&(yf(this.settings.inTangents,t),yf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Rp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let v=a*n,d=v-n,u=v+n;for(let g=0;g!==n;++g){let S=e[v+g];if(S!==e[d+g]||S!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let v=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[v+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Da;var rs=class extends Fn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Xr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)yi.slerpFlat(r,0,o,c-a,o,c,l);return r}},mo=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Fn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Xr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,v){return c.push(f,v),this},this.removeHandler=function(f){let v=c.indexOf(f);return v!==-1&&c.splice(v,2),this},this.getHandler=function(f){for(let v=0,d=c.length;v<d;v+=2){let u=c[v],g=c[v+1];if(u.global&&(u.lastIndex=0),u.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hd=new al,ll=class{constructor(t){this.manager=t!==void 0?t:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=new Y,Sa=new yi,mi=new Y,go=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,Sa,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ma,Sa,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new Y,Mf=new zt,Sf=new zt,Tn=class extends go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Mf,Sf),e.subVectors(Sf,Mf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pr=class extends go{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var er=-90,nr=1,mr=class extends Nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(er,nr,t,e);r.layers=this.layers,this.add(r);let o=new Tn(er,nr,t,e);o.layers=this.layers,this.add(o);let a=new Tn(er,nr,t,e);a.layers=this.layers,this.add(a);let l=new Tn(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new Tn(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,v=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(v,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cl=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bh="\\[\\]\\.:\\/",Rm=new RegExp("["+Bh+"]","g"),zh="[^"+Bh+"]",Pm="[^"+Bh.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",zh),Lm=/(WCOD+)?/.source.replace("WCOD",Pm),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),Um=new RegExp("^"+Im+Lm+Dm+Nm+"$"),Fm=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],ah=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rm,"")}static parseTrackName(t){let e=Um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(n)||ba.includes(e.objectIndex)||ba.includes(s)||ba.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=ah;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gv=new Float32Array(1);var Xh=class Xh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Xh.prototype.isMatrix2=!0;var lh=Xh;function kh(i,t,e,n){let s=Om(n);switch(e){case Eh:return i*t;case ml:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case bo:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case vl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case bl:case wl:case Al:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Eo:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Co:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Om(i){switch(i){case On:case bh:return{byteLength:1,components:1};case yr:case wh:case li:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case ai:case fl:case Bn:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ld(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zm(i){let t=new WeakMap;function e(l,c){let f=l.array,v=l.usage,d=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,v),l.onUploadCallback();let g;if(f instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array!="undefined"&&f instanceof Float16Array)g=i.HALF_FLOAT;else if(f instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=i.SHORT;else if(f instanceof Uint32Array)g=i.UNSIGNED_INT;else if(f instanceof Int32Array)g=i.INT;else if(f instanceof Int8Array)g=i.BYTE;else if(f instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let v=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,v);else{d.sort(s);let u=0;for(let g=1;g<d.length;g++){let S=d[u],x=d[g];x.start<=S.start+S.count+1?S.count=Math.max(S.count,x.start+x.count-S.start):(++u,d[u]=x)}d.length=u+1;for(let g=0,S=d.length;g<S;g++){let x=d[g];i.bufferSubData(f,x.start*v.BYTES_PER_ELEMENT,v,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let v=t.get(l);(!v||v.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,I0=`#ifdef USE_ANISOTROPY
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
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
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
#endif`,O0=`uniform sampler2D dfgLUT;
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
}`,B0=`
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,sx=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,ax=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,fx=`#define TOON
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
}`,dx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:km,alphahash_pars_fragment:Gm,alphamap_fragment:Vm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:Km,beginnormal_vertex:$m,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:l0,common:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:f0,emissivemap_fragment:d0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:x0,envmap_common_pars_fragment:_0,envmap_pars_fragment:v0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:I0,envmap_vertex:M0,fog_vertex:S0,fog_pars_vertex:b0,fog_fragment:w0,fog_pars_fragment:T0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:E0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:R0,lights_pars_begin:P0,lights_toon_fragment:L0,lights_toon_pars_fragment:D0,lights_phong_fragment:N0,lights_phong_pars_fragment:U0,lights_physical_fragment:F0,lights_physical_pars_fragment:O0,lights_fragment_begin:B0,lights_fragment_maps:z0,lights_fragment_end:k0,lightprobes_pars_fragment:G0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:$0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:tg,morphtarget_pars_vertex:eg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:_g,roughnessmap_fragment:vg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:bg,shadowmask_pars_fragment:wg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Eg,skinnormal_vertex:Cg,specularmap_fragment:Rg,specularmap_pars_fragment:Pg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ng,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:zg,background_frag:kg,backgroundCube_vert:Gg,backgroundCube_frag:Vg,cube_vert:Hg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distance_vert:Yg,distance_frag:Zg,equirect_vert:Jg,equirect_frag:Kg,linedashed_vert:$g,linedashed_frag:jg,meshbasic_vert:Qg,meshbasic_frag:tx,meshlambert_vert:ex,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ox,meshphong_vert:ax,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:fx,points_vert:dx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:_x},Io=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Is});r.uniforms.tEquirect.value=e;let o=new fe(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=fn),new mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new fe(new we(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ki||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ud(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(i,t,e){return new Io(i,{minFilter:Gi,generateMipmaps:t,type:li,colorSpace:Ts,depthBuffer:e})}function br(i,t,e){return new Ze({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:pn,blending:Is,depthTest:!1,depthWrite:!1})}function ud(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fd(i){return br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vx=256,dd=256,yx=512,Zh=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jl(6/r),16),vx),a=Math.min(2*o,dd),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ql(o,!1,!1),n.texture.minFilter=fn);let v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Mx());let d=this._blurMaterial.uniforms;return d.envMap.value=v.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(v.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ki||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jl(s),dd),yx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Mx(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Ai={basic:{uniforms:Sn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Sn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Sn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Sn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Sn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new de(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Sn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Sn([Ft.points,Ft.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Sn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Sn([Ft.common,Ft.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Sn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Sn([Ft.sprite,Ft.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Sn([Ft.common,Ft.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Sn([Ft.lights,Ft.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Ai.physical={uniforms:Sn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Kl={r:0,b:0,g:0},Sx=new Be,Dd=new he;Dd.set(-1,0,0,0,1,0,0,0,1);function bx(i,t,e,n,s,r){let o=new de(0),a=s===!0?0:1,l,c,f=null,v=0,d=null,u=new WeakMap,g=null;function S(I){let M=I.isScene===!0?I.background:null;if(M&&M.isTexture){let m=M.mapping;(m===ki||m===as||m===Mo||m===So)&&I.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(I):M=t.get(M)}return M}function x(I){let M=I.background,m=u.get(I);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},u.set(I,m));let b=I.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==b){let U=M.image;if(!(U&&(M.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;g===null&&(g=new Zh(i)),m.renderTarget=g.fromTexture(M,b,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function p(I){let M=!1,m=S(I);m===null?A(o,a):m&&m.isColor&&(A(m,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(I,M){let m=S(M);m&&m.isCubeTexture?(c===void 0&&(c=new fe(new we(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Ns(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dd),c.material.toneMapped=Se.getTransfer(m.colorSpace)!==Ne,(f!==m||v!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=m,v=m.version,d=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new fe(new zi(2,2),new Ze({name:"BackgroundMaterial",uniforms:Ns(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Se.getTransfer(m.colorSpace)!==Ne,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||v!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=m,v=m.version,d=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function A(I,M){I.getRGB(Kl,Oh(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,M,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(I,M=1){o.set(I),a=M,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,A(o,a)},render:p,addToRenderList:y,dispose:w}}function wx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(B,O,N,D,z){let L=!1,P=v(B,D,N,O);r!==P&&(r=P,c(r.object)),L=u(B,D,N,z),L&&g(B,D,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,w(B,O,N,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function f(B){return i.deleteVertexArray(B)}function v(B,O,N,D){let z=D.wireframe===!0,L=n[O.id];L===void 0&&(L={},n[O.id]=L);let P=B.isInstancedMesh===!0?B.id:0,G=L[P];G===void 0&&(G={},L[P]=G);let H=G[N.id];H===void 0&&(H={},G[N.id]=H);let $=H[z];return $===void 0&&($=d(l()),H[z]=$),$}function d(B){let O=[],N=[],D=[];for(let z=0;z<e;z++)O[z]=0,N[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:D,object:B,attributes:{},index:null}}function u(B,O,N,D){let z=r.attributes,L=O.attributes,P=0,G=N.getAttributes();for(let H in G)if(G[H].location>=0){let rt=z[H],h=L[H];if(h===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(h=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(h=B.instanceColor)),rt===void 0||rt.attribute!==h||h&&rt.data!==h.data)return!0;P++}return r.attributesNum!==P||r.index!==D}function g(B,O,N,D){let z={},L=O.attributes,P=0,G=N.getAttributes();for(let H in G)if(G[H].location>=0){let rt=L[H];rt===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(rt=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(rt=B.instanceColor));let h={};h.attribute=rt,rt&&rt.data&&(h.data=rt.data),z[H]=h,P++}r.attributes=z,r.attributesNum=P,r.index=D}function S(){let B=r.newAttributes;for(let O=0,N=B.length;O<N;O++)B[O]=0}function x(B){p(B,0)}function p(B,O){let N=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;N[B]=1,D[B]===0&&(i.enableVertexAttribArray(B),D[B]=1),z[B]!==O&&(i.vertexAttribDivisor(B,O),z[B]=O)}function y(){let B=r.newAttributes,O=r.enabledAttributes;for(let N=0,D=O.length;N<D;N++)O[N]!==B[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function A(B,O,N,D,z,L,P){P===!0?i.vertexAttribIPointer(B,O,N,z,L):i.vertexAttribPointer(B,O,N,D,z,L)}function w(B,O,N,D){S();let z=D.attributes,L=N.getAttributes(),P=O.defaultAttributeValues;for(let G in L){let H=L[G];if(H.location>=0){let $=z[G];if($===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&($=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&($=B.instanceColor)),$!==void 0){let rt=$.normalized,h=$.itemSize,Pt=t.get($);if(Pt===void 0)continue;let Q=Pt.buffer,lt=Pt.type,ot=Pt.bytesPerElement,Mt=lt===i.INT||lt===i.UNSIGNED_INT||$.gpuType===fl;if($.isInterleavedBufferAttribute){let xt=$.data,kt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,pe=$.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Zt=0;Zt<H.locationSize;Zt++)p(H.location+Zt,xt.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Zt=0;Zt<H.locationSize;Zt++)x(H.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Zt=0;Zt<H.locationSize;Zt++)A(H.location+Zt,h/H.locationSize,lt,rt,kt*ot,(pe+h/H.locationSize*Zt)*ot,Mt)}else{if($.isInstancedBufferAttribute){for(let xt=0;xt<H.locationSize;xt++)p(H.location+xt,$.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xt=0;xt<H.locationSize;xt++)x(H.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let xt=0;xt<H.locationSize;xt++)A(H.location+xt,h/H.locationSize,lt,rt,h*ot,h/H.locationSize*xt*ot,Mt)}}else if(P!==void 0){let rt=P[G];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(H.location,rt);break;case 3:i.vertexAttrib3fv(H.location,rt);break;case 4:i.vertexAttrib4fv(H.location,rt);break;default:i.vertexAttrib1fv(H.location,rt)}}}}y()}function I(){U();for(let B in n){let O=n[B];for(let N in O){let D=O[N];for(let z in D){let L=D[z];for(let P in L)f(L[P].object),delete L[P];delete D[z]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let O=n[B.id];for(let N in O){let D=O[N];for(let z in D){let L=D[z];for(let P in L)f(L[P].object),delete L[P];delete D[z]}}delete n[B.id]}function m(B){for(let O in n){let N=n[O];for(let D in N){let z=N[D];if(z[B.id]===void 0)continue;let L=z[B.id];for(let P in L)f(L[P].object),delete L[P];delete z[B.id]}}}function b(B){for(let O in n){let N=n[O],D=B.isInstancedMesh===!0?B.id:0,z=N[D];if(z!==void 0){for(let L in z){let P=z[L];for(let G in P)f(P[G].object),delete P[G];delete z[L]}delete N[D],Object.keys(N).length===0&&delete n[O]}}}function U(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:R,dispose:I,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:x,disableUnusedAttributes:y}}function Tx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let u=0;u<f;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ax(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ci&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let b=m===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==On&&m!==Bn&&!b&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(se("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:v,maxTextures:u,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:w,maxSamples:I,samples:M}}function Ex(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,d){let u=v.length!==0||d||n!==0||s;return s=d,n=v.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,d){e=f(v,d,0)},this.setState=function(v,d,u){let g=v.clippingPlanes,S=v.clipIntersection,x=v.clipShadows,p=i.get(v);if(!s||g===null||g.length===0||r&&!x)r?f(null):c();else{let y=r?0:n,A=y*4,w=p.clippingState||null;l.value=w,w=f(g,d,A,u);for(let I=0;I!==A;++I)w[I]=e[I];p.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(v,d,u,g){let S=v!==null?v.length:0,x=null;if(S!==0){if(x=l.value,g!==!0||x===null){let p=u+S*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let A=0,w=u;A!==S;++A,w+=4)o.copy(v[A]).applyMatrix4(y,a),o.normal.toArray(x,w),x[w+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}var pd=256,Cx=3,Rx=20,Nd=256,Ud=16,Px=3,Ix=new Y,Lx=new de,tc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ix}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let v=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Lx));let x=new mr(n,s,f);return x.position.copy(a),x.update(l,t),l.autoClear=v,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,t.background=S,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pd,Jl(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===as?this._setSize(t.image.length===0?pd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ql(t,!1,!1),n=Math.log2(t)-Cx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dx(),this._integrationMaterial=Nx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ud);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Px)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Nd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ux());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Dx(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nd}u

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
	`)}function Nx(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ud}},`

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
	`)}function Ux(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rx}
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
	`)}function Fx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Mo||u===So)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let S=new Io(g.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===Mo||u===So,S=u===ki||u===as;if(g||S){let x=e.get(d),p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new tc(i)),x=g?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let y=d.image;return g&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new tc(i)),x=g?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",f),x.texture):null}}}return d}function a(d,u){return u===Mo?d.mapping=ki:u===So&&(d.mapping=as),d}function l(d){let u=0,g=6;for(let S=0;S<g;S++)d[S]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(d){let u=d.target;u.removeEventListener("dispose",f);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function Ox(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function Bx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let S=r.get(g);S&&(t.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function f(g){let S=g.attributes;for(let x in S)t.update(S[x],i.ARRAY_BUFFER)}function v(g){let S=g.index,x=g.attributes.position,p=0;if(x===void 0)return;let y=S!==null?S.count:x.count-1,A=x.count>=65535?Qr:jr,w=new A(Math.ceil(y/3)*6,1),I=w.array;if(S!==null){let m=S.array;p=S.version;for(let b=0,U=0;b<y;b+=3){let R=m[b+0],B=m[b+1],O=m[b+2];I[U++]=R,I[U++]=B,I[U++]=B,I[U++]=O,I[U++]=O,I[U++]=R}}else{p=x.version;for(let m=0,b=0;m<y;m+=3){let U=m+0,R=m+1,B=m+2;I[b++]=U,I[b++]=R,I[b++]=R,I[b++]=B,I[b++]=B,I[b++]=U}}w.version=p;let M=r.get(g);M&&t.remove(M),r.set(g,w)}function d(g){let S=r.get(g);if(S){let x=g.index;x!==null&&S.version<x.version&&v(g)}else v(g);return r.get(g)}function u(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:d,dispose:u}}function zx(i,t,e){let n;function s(v){n=v}let r,o;function a(v){r=v.type,o=v.bytesPerElement}function l(v,d){i.drawElements(n,d,r,v*o),e.update(d,n,1)}function c(v,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,v*o,u),e.update(d,n,u))}function f(v,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,v,0,u);let S=0;for(let x=0;x<u;x++)S+=d[x];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function kx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gx(i,t,e){let n=new WeakMap,s=new Ue;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,v=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==v){let U=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;u===!0&&(A=1),g===!0&&(A=2),S===!0&&(A=3);let w=a.attributes.position.count*A,I=1;w>t.maxTextureSize&&(I=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*I*4*v),m=new Jr(M,w,I,v);m.type=Bn,m.needsUpdate=!0;let b=A*4;for(let R=0;R<v;R++){let B=x[R],O=p[R],N=y[R],D=w*I*4*R;for(let z=0;z<B.count;z++){let L=z*b;u===!0&&(s.fromBufferAttribute(B,z),M[D+L+0]=s.x,M[D+L+1]=s.y,M[D+L+2]=s.z,M[D+L+3]=0),g===!0&&(s.fromBufferAttribute(O,z),M[D+L+4]=s.x,M[D+L+5]=s.y,M[D+L+6]=s.z,M[D+L+7]=0),S===!0&&(s.fromBufferAttribute(N,z),M[D+L+8]=s.x,M[D+L+9]=s.y,M[D+L+10]=s.z,M[D+L+11]=N.itemSize===4?s.w:1)}}d={count:v,texture:m,size:new zt(w,I)},n.set(a,d),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Vx(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,v=c.geometry,d=t.get(c,v);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var Hx={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function Wx(i,t,e,n,s,r){let o=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new Ge;f.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let v=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new fe(f,v),u=new pr(-1,1,1,-1,0,1),g=null,S=null,x=!1,p,y=null,A=[],w=!1,I=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let b=0;b<A.length;b++){let U=A[b];U.setSize&&U.setSize(M,m)}},this.setEffects=function(M){A=M,w=A.length>0&&A[0].isRenderPass===!0;let m=o.width,b=o.height;A.length>0&&a===null&&(a=new An(m,b,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new An(m,b,{type:li,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&A.some(R=>R.needsDepthTexture===!0);U!==(o.depthTexture!==null)&&(U===!0&&c===null&&(c=new Bi(m,b),r===!0&&(c.format=wi,c.type=Ds)),o.dispose(),o.depthTexture=U?c:null,o.resolveDepthBuffer=U,o.storeMultisampledDepthBuffer=U);for(let R=0;R<A.length;R++){let B=A[R];B.setSize&&B.setSize(m,b),U&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(M,m){if(x||M.toneMapping===bi&&A.length===0)return!1;if(y=m,m!==null){let b=m.width,U=m.height;(o.width!==b||o.height!==U)&&this.setSize(b,U)}return w===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=bi,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=p,x=!0;let m=performance.now(),b=(m-I)/1e3;I=m;let U=o,R=a;for(let B=0;B<A.length;B++){let O=A[B];O.enabled!==!1&&(O.render(M,R,U,b),O.needsSwap!==!1&&(U=R,R=R===a?l:a))}if(g!==M.outputColorSpace||S!==M.toneMapping){g=M.outputColorSpace,S=M.toneMapping,v.defines={},Se.getTransfer(g)===Ne&&(v.defines.SRGB_TRANSFER="");let B=Hx[S];B&&(v.defines[B]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=U.texture,M.setRenderTarget(y),M.render(d,u),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),v.dispose()}}var Fd=new Mn,Od=new Bi(1,1),Bd=new so(1),zd=new Jr,kd=new Oa,Gd=new io,md=[],gd=[],xd=new Float32Array(16),_d=new Float32Array(9),vd=new Float32Array(4);function wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=md[s];if(r===void 0&&(r=new Float32Array(s),md[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nc(i,t){let e=gd[t];e===void 0&&(e=new Int32Array(t),gd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),an(e,n)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;_d.set(n),i.uniformMatrix3fv(this.addr,!1,_d),an(e,n)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;xd.set(n),i.uniformMatrix4fv(this.addr,!1,xd),an(e,n)}}function jx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function ic(i){return i.version===0&&(i.compareFunction=Lh,i.needsUpdate=!0),i}function o_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ic(Od):r=Fd,e.setTexture2D(t||r,s)}function a_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kd,s)}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ic(Bd):r=Gd,e.setTextureCube(t||r,s)}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zd,s)}function h_(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return Jx;case 35675:return Kx;case 35676:return $x;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function u_(i,t){i.uniform1fv(this.addr,t)}function f_(i,t){let e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function d_(i,t){let e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function p_(i,t){let e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function m_(i,t){let e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g_(i,t){let e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x_(i,t){let e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function __(i,t){i.uniform1iv(this.addr,t)}function v_(i,t){i.uniform2iv(this.addr,t)}function y_(i,t){i.uniform3iv(this.addr,t)}function M_(i,t){i.uniform4iv(this.addr,t)}function S_(i,t){i.uniform1uiv(this.addr,t)}function b_(i,t){i.uniform2uiv(this.addr,t)}function w_(i,t){i.uniform3uiv(this.addr,t)}function T_(i,t){i.uniform4uiv(this.addr,t)}function A_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ic(Od):o=Fd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function E_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kd,r[o])}function C_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ic(Bd):o=Gd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function R_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zd,r[o])}function P_(i){switch(i){case 5126:return u_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return b_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return R_}}var Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h_(e.type)}},Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P_(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function yd(i,t){i.seq.push(t),i.map[t.id]=t}function I_(i,t,e){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),o=qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yd(e,c===void 0?new Jh(a,i,t):new Kh(a,i,t));break}else{let v=e.map[a];v===void 0&&(v=new $h(a),yd(e,v)),e=v}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);I_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Md(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L_=37297,D_=0;function N_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Sd=new he;function U_(i){Se._getMatrix(Sd,Se.workingColorSpace,i);let t=`mat3( ${Sd.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case qr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+N_(i.getShaderSource(t),a)}else return r}function F_(i,t){let e=U_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O_={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[xh]:"ACESFilmic",[vh]:"AgX",[yh]:"Neutral",[_h]:"Custom"};function B_(i,t){let e=O_[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new Y;function z_(){Se.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function G_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Po(i){return i!==""}function wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Td(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(H_,W_)}function W_(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(X_,q_)}function q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ed(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Y_={[xo]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function Z_(i){return Y_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J_={[as]:"ENVMAP_MODE_REFRACTION"};function K_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":J_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $_={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Gf]:"ENVMAP_BLENDING_MIX",[Vf]:"ENVMAP_BLENDING_ADD"};function j_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$_[i.combine]||"ENVMAP_BLENDING_NONE"}function Q_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Z_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=K_(e),v=j_(e),d=k_(e),u=G_(r),g=s.createProgram(),S,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Po).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Po).join(`
`),x.length>0&&(x+=`
`)):(S=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),x=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?xe.tonemapping_pars_fragment:"",e.toneMapping!==bi?B_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=jh(o),o=wd(o,e),o=Td(o,e),a=jh(a),a=wd(a,e),a=Td(a,e),o=Ad(o),a=Ad(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=p+S+o,A=p+x+a,w=Md(s,s.VERTEX_SHADER,y),I=Md(s,s.FRAGMENT_SHADER,A);s.attachShader(g,w),s.attachShader(g,I),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(I)||"",D=B.trim(),z=O.trim(),L=N.trim(),P=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,I);else{let H=bd(s,w,"vertex"),$=bd(s,I,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+H+`
`+$)}else D!==""?se("WebGLProgram: Program Info Log:",D):(z===""||L==="")&&(G=!1);G&&(R.diagnostics={runnable:P,programLog:D,vertexShader:{log:z,prefix:S},fragmentShader:{log:L,prefix:x}})}s.deleteShader(w),s.deleteShader(I),m=new Sr(s,g),b=V_(s,g)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,L_)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=I,this}var tv=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tu(t),e.set(t,n)),n}},tu=class{constructor(t){this.id=tv++,this.code=t,this.usedTimes=0}};function ev(i){return i===ls||i===Eo||i===Co}function nv(i,t,e,n,s,r){let o=new Kr,a=new Qh,l=new Set,c=[],f=new Map,v=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,b,U,R,B,O){let N=R.fog,D=B.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,L=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,P=t.get(m.envMap||z,L),G=d[m.type],H=n.precision;m.precision!==null&&(H=n.getMaxPrecision(m.precision),H!==m.precision&&se("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=$!==void 0?$.length:0,h=0;D.morphAttributes.position!==void 0&&(h=1),D.morphAttributes.normal!==void 0&&(h=2),D.morphAttributes.color!==void 0&&(h=3);let Pt,Q,lt,ot;if(G){let Dt=Ai[G];Pt=Dt.vertexShader,Q=Dt.fragmentShader}else{Pt=m.vertexShader,Q=m.fragmentShader;let Dt=a.getVertexShaderStage(m),te=a.getFragmentShaderStage(m);a.update(m,Dt,te),lt=Dt.id,ot=te.id}let Mt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),kt=B.isInstancedMesh===!0,pe=B.isBatchedMesh===!0,Zt=!!m.map,_e=!!m.matcap,ve=!!P,le=ve&&P.isPMREMTexture===!0,Oe=!!m.aoMap,Fe=!!m.lightMap,Ke=!!m.bumpMap&&m.wireframe===!1,Le=!!m.normalMap,Rn=!!m.displacementMap,nn=!!m.emissiveMap,gn=!!m.metalnessMap,Ee=!!m.roughnessMap,De=m.anisotropy>0,Z=m.clearcoat>0,xn=m.diffuseRoughness>0,ze=m.dispersion>0,Qt=m.retroreflectivity>0,Tt=m.iridescence>0,$e=m.sheen>0,ie=m.transmission>0,ce=De&&!!m.anisotropyMap,F=Z&&!!m.clearcoatMap,T=Z&&!!m.clearcoatNormalMap,tt=Z&&!!m.clearcoatRoughnessMap,_t=xn&&!!m.diffuseRoughnessMap,ut=Tt&&!!m.iridescenceMap,bt=Tt&&!!m.iridescenceThicknessMap,At=$e&&!!m.sheenColorMap,ct=$e&&!!m.sheenRoughnessMap,ht=!!m.specularMap,wt=!!m.specularColorMap,Vt=!!m.specularIntensityMap,V=ie&&!!m.transmissionMap,at=ie&&!!m.thicknessMap,gt=!!m.gradientMap,St=!!m.alphaMap,Et=m.alphaTest>0,Lt=!!m.alphaHash,Ot=!!m.extensions,mt=bi;m.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(mt=i.toneMapping);let jt=le?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ht={shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:Pt,fragmentShader:Q,defines:m.defines,customVertexShaderID:lt,customFragmentShaderID:ot,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:pe,batchingColor:pe&&B._colorsTexture!==null,instancing:kt,instancingColor:kt&&B.instanceColor!==null,instancingMorph:kt&&B.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Zt,matcap:_e,envMap:ve,envMapMode:ve&&P.mapping,envMapPMREM:le,envMapMaxLod:le?jt.length-1:null,envMapSize:le?jt[0].width:null,aoMap:Oe,lightMap:Fe,bumpMap:Ke,normalMap:Le,displacementMap:Rn,emissiveMap:nn,normalMapObjectSpace:Le&&m.normalMapType===Xf,normalMapTangentSpace:Le&&m.normalMapType===Rh,packedNormalMap:Le&&m.normalMapType===Rh&&ev(m.normalMap.format),metalnessMap:gn,roughnessMap:Ee,anisotropy:De,anisotropyMap:ce,clearcoat:Z,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:xn,diffuseRoughnessMap:_t,dispersion:ze,retroreflection:Qt,iridescence:Tt,iridescenceMap:ut,iridescenceThicknessMap:bt,sheen:$e,sheenColorMap:At,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:wt,specularIntensityMap:Vt,transmission:ie,transmissionMap:V,thicknessMap:at,gradientMap:gt,opaque:m.transparent===!1&&m.blending===xr&&m.alphaToCoverage===!1,alphaMap:St,alphaTest:Et,alphaHash:Lt,combine:m.combine,mapUv:Zt&&u(m.map.channel),aoMapUv:Oe&&u(m.aoMap.channel),lightMapUv:Fe&&u(m.lightMap.channel),bumpMapUv:Ke&&u(m.bumpMap.channel),normalMapUv:Le&&u(m.normalMap.channel),displacementMapUv:Rn&&u(m.displacementMap.channel),emissiveMapUv:nn&&u(m.emissiveMap.channel),metalnessMapUv:gn&&u(m.metalnessMap.channel),roughnessMapUv:Ee&&u(m.roughnessMap.channel),anisotropyMapUv:ce&&u(m.anisotropyMap.channel),clearcoatMapUv:F&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:At&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:ct&&u(m.sheenRoughnessMap.channel),specularMapUv:ht&&u(m.specularMap.channel),specularColorMapUv:wt&&u(m.specularColorMap.channel),specularIntensityMapUv:Vt&&u(m.specularIntensityMap.channel),transmissionMapUv:V&&u(m.transmissionMap.channel),thicknessMapUv:at&&u(m.thicknessMap.channel),alphaMapUv:St&&u(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Le||De),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(Zt||St),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&Le===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:xt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:h,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Zt&&m.map.isVideoTexture===!0&&Se.getTransfer(m.map.colorSpace)===Ne,decodeVideoTextureEmissive:nn&&m.emissiveMap.isVideoTexture===!0&&Se.getTransfer(m.emissiveMap.colorSpace)===Ne,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===rn,flipSided:m.side===pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ot&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&m.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function S(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let U in m.defines)b.push(U),b.push(m.defines[U]);return m.isRawShaderMaterial===!1&&(x(b,m),p(b,m)),b.push(m.customProgramCacheKey),b.join()}function x(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function p(m,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function y(m){let b=d[m.type],U;if(b){let R=Ai[b];U=ld.clone(R.uniforms)}else U=m.uniforms;return U}function A(m,b){let U=f.get(b);return U!==void 0?++U.usedTimes:(U=new Q_(i,b,m,s),c.push(U),f.set(b,U)),U}function w(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function I(m){a.remove(m)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:y,acquireProgram:A,releaseProgram:w,releaseShaderCache:I,programs:c,dispose:M}}function iv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,g,S,x,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:g,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:x,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=g,y.materialVariant=o(d),y.groupOrder=S,y.renderOrder=d.renderOrder,y.z=x,y.group=p),t++,y}function l(d,u,g,S,x,p,y){y.reversedDepth===!0&&(x=-x);let A=a(d,u,g,S,x,p);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(d,u,g,S,x,p){let y=a(d,u,g,S,x,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function f(d,u){e.length>1&&e.sort(d||sv),n.length>1&&n.sort(u||Cd),s.length>1&&s.sort(u||Cd)}function v(){for(let d=t,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:v,sort:f}}function rv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Rd,i.set(n,[o])):s>=r.length?(o=new Rd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new de};break;case"SpotLight":e={position:new Y,direction:new Y,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lv=0;function cv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hv(i){let t=new ov,e=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Be,o=new Be;function a(c){let f=0,v=0,d=0,u=0,g=0,S=0,x=0,p=0,y=0,A=0,w=0,I=0,M=0,m=0,b=0,U=0;c.sort(cv);for(let B=0,O=c.length;B<O;B++){let N=c[B],D=N.color,z=N.intensity,L=N.distance,P=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ls?P=N.shadow.map.texture:P=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=D.r*z,v+=D.g*z,d+=D.b*z;else if(N.isSunLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,$=e.get(N);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=P;let rt=H.getViewportCount();for(let h=0;h<rt;h++)n.sunShadowMatrix[S+h]=H.getMatrix(h),n.sunShadowCascade[S+h]=H._cascadeData[h];S+=rt,g++}n.sun[u]=G,u++}else if(N.isDirectionalLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,$=e.get(N);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.directionalShadow[x]=$,n.directionalShadowMap[x]=P,n.directionalShadowMatrix[x]=N.shadow.matrix,I++}n.directional[x]=G,x++}else if(N.isSpotLight){let G=t.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(D).multiplyScalar(z),G.distance=L,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,n.spot[y]=G;let H=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,H.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[y]=H.matrix,N.castShadow){let $=e.get(N);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=P,m++}y++}else if(N.isRectAreaLight){let G=t.get(N);G.color.copy(D).multiplyScalar(z),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),n.rectArea[A]=G,A++}else if(N.isPointLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){let H=N.shadow,$=e.get(N);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=N.shadow.matrix,M++}n.point[p]=G,p++}else if(N.isHemisphereLight){let G=t.get(N);G.skyColor.copy(N.color).multiplyScalar(z),G.groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[w]=G,w++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=v,n.ambient[2]=d;let R=n.hash;(R.sunLength!==u||R.directionalLength!==x||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==A||R.hemiLength!==w||R.numSunShadows!==g||R.numDirectionalShadows!==I||R.numPointShadows!==M||R.numSpotShadows!==m||R.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=x,n.spot.length=y,n.rectArea.length=A,n.point.length=p,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,R.sunLength=u,R.directionalLength=x,R.pointLength=p,R.spotLength=y,R.rectAreaLength=A,R.hemiLength=w,R.numSunShadows=g,R.numDirectionalShadows=I,R.numPointShadows=M,R.numSpotShadows=m,R.numSpotMaps=b,n.version=lv++)}function l(c,f){let v=0,d=0,u=0,g=0,S=0,x=0,p=f.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let w=c[y];if(w.isSunLight){let I=n.sun[v];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(p),v++}else if(w.isDirectionalLight){let I=n.directional[d];I.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),d++}else if(w.isSpotLight){let I=n.spot[g];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),S++}else if(w.isPointLight){let I=n.point[u];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(p),u++}else if(w.isHemisphereLight){let I=n.hemi[x];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Pd(i){let t=new hv(i),e=[],n=[],s=[];function r(v){f.camera=v,e.length=0,n.length=0,s.length=0}function o(v){v.isLightProbeGrid?s.push(v):e.push(v)}function a(v){n.push(v)}function l(){t.setup(e),s.sort((v,d)=>v.priority-d.priority||v.id-d.id)}function c(v){t.setupView(e,v)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function uv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pd(i),t.set(s,[a])):r>=o.length?(a=new Pd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`,pv=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],mv=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Id=new Be,Ro=new Y,Yh=new Y;function gv(i,t,e){let n=new Es,s=new zt,r=new zt,o=new Ue,a=new $a,l=new ja,c={},f=e.maxTextureSize,v={[Si]:pn,[pn]:Si,[rn]:rn},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:fv,fragmentShader:dv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new fe(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let p=this.type;this.render=function(M,m,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===Tf&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let U=i.getRenderTarget(),R=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Is),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=p!==this.type;N&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=M.length;D<z;D++){let L=M[D],P=L.shadow;if(P===void 0){se("WebGLShadowMap:",L,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let G=P.getFrameExtents();s.multiply(G),r.copy(P.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/G.x),s.x=r.x*G.x,P.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/G.y),s.y=r.y*G.y,P.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=H,P.map===null||N===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===gr){if(L.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new An(s.x,s.y,{format:ls,type:li,minFilter:fn,magFilter:fn,generateMipmaps:!1}),P.map.texture.name=L.name+".shadowMap",P.map.depthTexture=new Bi(s.x,s.y,Bn),P.map.depthTexture.name=L.name+".shadowMapDepth",P.map.depthTexture.format=_i,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=qe,P.map.depthTexture.magFilter=qe}else L.isPointLight?(P.map=new Io(s.x),P.map.depthTexture=new so(s.x,ai)):(P.map=new An(s.x,s.y),P.map.depthTexture=new Bi(s.x,s.y,ai)),P.map.depthTexture.name=L.name+".shadowMap",P.map.depthTexture.format=_i,this.type===xo?(P.map.depthTexture.compareFunction=H?Ih:Ph,P.map.depthTexture.minFilter=fn,P.map.depthTexture.magFilter=fn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=qe,P.map.depthTexture.magFilter=qe);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let $=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();L.isPointLight!==!0&&P.updateMatrices(L,b);let rt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:b.layers;for(let h=0;h<$;h++){let Pt=P.getCamera(h);if(L.isPointLight){let Q=P.camera,lt=P.matrix,ot=L.distance||Q.far;ot!==Q.far&&(Q.far=ot,Q.updateProjectionMatrix()),Ro.setFromMatrixPosition(L.matrixWorld),Q.position.copy(Ro),Yh.copy(Q.position),Yh.add(pv[h]),Q.up.copy(mv[h]),Q.lookAt(Yh),Q.updateMatrixWorld(),lt.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Id.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Id,Q.coordinateSystem,Q.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,h),i.clear();else{h===0&&(i.setRenderTarget(P.map),i.clear());let Q=P.getViewport(h);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),O.viewport(o)}n=P.getFrustum(h),w(m,b,Pt,L,rt,this.type)}P.isPointLightShadow!==!0&&this.type===gr&&y(P,b),P.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(U,R,B)};function y(M,m){let b=t.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new An(s.x,s.y,{format:ls,type:li}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,b,d,S,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,b,u,S,null)}function A(M,m,b,U){let R=null,B=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)R=B;else if(R=b.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=R.uuid,N=m.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let z=D[N];z===void 0&&(z=R.clone(),D[N]=z,m.addEventListener("dispose",I)),R=z}if(R.visible=m.visible,R.wireframe=m.wireframe,U===gr?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:v[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function w(M,m,b,U,R,B){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===gr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let D=t.update(M),z=M.material;if(Array.isArray(z)){let L=D.groups;for(let P=0,G=L.length;P<G;P++){let H=L[P],$=z[H.materialIndex];if($&&$.visible){let rt=A(M,$,U,B);M.onBeforeShadow(i,M,m,b,D,rt,H),i.renderBufferDirect(b,null,D,rt,M,H),M.onAfterShadow(i,M,m,b,D,rt,H)}}}else if(z.visible){let L=A(M,z,U,B);M.onBeforeShadow(i,M,m,b,D,L,null),i.renderBufferDirect(b,null,D,L,M,null),M.onAfterShadow(i,M,m,b,D,L,null)}}let N=M.children;for(let D=0,z=N.length;D<z;D++)w(N[D],m,b,U,R,B)}function I(M){M.target.removeEventListener("dispose",I);for(let b in c){let U=c[b],R=M.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function xv(i,t){function e(){let V=!1,at=new Ue,gt=null,St=new Ue(0,0,0,0);return{setMask:function(Et){gt!==Et&&!V&&(i.colorMask(Et,Et,Et,Et),gt=Et)},setLocked:function(Et){V=Et},setClear:function(Et,Lt,Ot,mt,jt){jt===!0&&(Et*=mt,Lt*=mt,Ot*=mt),at.set(Et,Lt,Ot,mt),St.equals(at)===!1&&(i.clearColor(Et,Lt,Ot,mt),St.copy(at))},reset:function(){V=!1,gt=null,St.set(-1,0,0,0)}}}function n(){let V=!1,at=!1,gt=null,St=null,Et=null;return{setReversed:function(Lt){if(at!==Lt){let Ot=t.get("EXT_clip_control");Lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),at=Lt;let mt=Et;Et=null,this.setClear(mt)}},getReversed:function(){return at},setTest:function(Lt){Lt?xt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(Lt){gt!==Lt&&!V&&(i.depthMask(Lt),gt=Lt)},setFunc:function(Lt){if(at&&(Lt=nd[Lt]),St!==Lt){switch(Lt){case Aa:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case rr:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Lt}},setLocked:function(Lt){V=Lt},setClear:function(Lt){Et!==Lt&&(Et=Lt,at&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){V=!1,gt=null,St=null,Et=null,at=!1}}}function s(){let V=!1,at=null,gt=null,St=null,Et=null,Lt=null,Ot=null,mt=null,jt=null;return{setTest:function(Ht){V||(Ht?xt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Ht){at!==Ht&&!V&&(i.stencilMask(Ht),at=Ht)},setFunc:function(Ht,Dt,te){(gt!==Ht||St!==Dt||Et!==te)&&(i.stencilFunc(Ht,Dt,te),gt=Ht,St=Dt,Et=te)},setOp:function(Ht,Dt,te){(Lt!==Ht||Ot!==Dt||mt!==te)&&(i.stencilOp(Ht,Dt,te),Lt=Ht,Ot=Dt,mt=te)},setLocked:function(Ht){V=Ht},setClear:function(Ht){jt!==Ht&&(i.clearStencil(Ht),jt=Ht)},reset:function(){V=!1,at=null,gt=null,St=null,Et=null,Lt=null,Ot=null,mt=null,jt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,f={},v={},d={},u=new WeakMap,g=[],S=null,x=!1,p=null,y=null,A=null,w=null,I=null,M=null,m=null,b=new de(0,0,0),U=0,R=!1,B=null,O=null,N=null,D=null,z=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,G=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),P=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),P=G>=2);let $=null,rt={},h=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Q=new Ue().fromArray(h),lt=new Ue().fromArray(Pt);function ot(V,at,gt,St){let Et=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(V,Lt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<gt;Ot++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(at+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Lt}let Mt={};Mt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(ji),Le(!1),Rn(ch),xt(i.CULL_FACE),Fe(Is);function xt(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function kt(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function pe(V,at){return V===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===at&&d[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),d[i.DRAW_FRAMEBUFFER]=at,d[i.READ_FRAMEBUFFER]=at,!0):d[V]===at?!1:(i.bindFramebuffer(V,at),d[V]=at,!0)}function Zt(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),d[V]||null}function _e(V,at){let gt=g,St=!1;if(V){gt=u.get(at),gt===void 0&&(gt=[],u.set(at,gt));let Et=V.textures;if(gt.length!==Et.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Ot=Et.length;Lt<Ot;Lt++)gt[Lt]=i.COLOR_ATTACHMENT0+Lt;gt.length=Et.length,St=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,St=!0);St&&i.drawBuffers(gt)}function ve(V){return S!==V?(i.useProgram(V),S=V,!0):!1}let le={[Ls]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};le[Cf]=i.MIN,le[Rf]=i.MAX;let Oe={[vo]:i.ZERO,[yo]:i.ONE,[Pf]:i.SRC_COLOR,[_r]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[Lf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[vr]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(V,at,gt,St,Et,Lt,Ot,mt,jt,Ht){if(V===Is){x===!0&&(kt(i.BLEND),x=!1);return}if(x===!1&&(xt(i.BLEND),x=!0),V!==_o){if(V!==p||Ht!==R){if((y!==Ls||I!==Ls)&&(i.blendEquation(i.FUNC_ADD),y=Ls,I=Ls),Ht)switch(V){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hh:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",V);break}else switch(V){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",V);break}A=null,w=null,M=null,m=null,b.set(0,0,0),U=0,p=V,R=Ht}return}Et=Et||at,Lt=Lt||gt,Ot=Ot||St,(at!==y||Et!==I)&&(i.blendEquationSeparate(le[at],le[Et]),y=at,I=Et),(gt!==A||St!==w||Lt!==M||Ot!==m)&&(i.blendFuncSeparate(Oe[gt],Oe[St],Oe[Lt],Oe[Ot]),A=gt,w=St,M=Lt,m=Ot),(mt.equals(b)===!1||jt!==U)&&(i.blendColor(mt.r,mt.g,mt.b,jt),b.copy(mt),U=jt),p=V,R=!1}function Ke(V,at){V.side===rn?kt(i.CULL_FACE):xt(i.CULL_FACE);let gt=V.side===pn;at&&(gt=!gt),Le(gt),V.blending===xr&&V.transparent===!1?Fe(Is):Fe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let St=V.stencilWrite;a.setTest(St),St&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),gn(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(V){B!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),B=V)}function Rn(V){V!==bf?(xt(i.CULL_FACE),V!==O&&(V===ch?i.cullFace(i.BACK):V===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),O=V}function nn(V){V!==N&&(P&&i.lineWidth(V),N=V)}function gn(V,at,gt){V?(xt(i.POLYGON_OFFSET_FILL),(D!==at||z!==gt)&&(D=at,z=gt,o.getReversed()&&(at=-at,gt=-gt),i.polygonOffset(at,gt))):kt(i.POLYGON_OFFSET_FILL)}function Ee(V){V?xt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function De(V){V===void 0&&(V=i.TEXTURE0+L-1),$!==V&&(i.activeTexture(V),$=V)}function Z(V,at,gt){gt===void 0&&($===null?gt=i.TEXTURE0+L-1:gt=$);let St=rt[gt];St===void 0&&(St={type:void 0,texture:void 0},rt[gt]=St),(St.type!==V||St.texture!==at)&&($!==gt&&(i.activeTexture(gt),$=gt),i.bindTexture(V,at||Mt[V]),St.type=V,St.texture=at)}function xn(){let V=rt[$];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function $e(){try{i.texSubImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function F(){try{i.texStorage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function T(){try{i.texStorage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function tt(){try{i.texImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function _t(){try{i.texImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function ut(V){return v[V]!==void 0?v[V]:i.getParameter(V)}function bt(V,at){v[V]!==at&&(i.pixelStorei(V,at),v[V]=at)}function At(V){Q.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Q.copy(V))}function ct(V){lt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),lt.copy(V))}function ht(V,at){let gt=c.get(at);gt===void 0&&(gt=new WeakMap,c.set(at,gt));let St=gt.get(V);St===void 0&&(St=i.getUniformBlockIndex(at,V.name),i.uniformBlockBinding(at,St,St),gt.set(V,St))}function wt(V,at,gt){let Et=c.get(at).get(V);l[Et]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,gt),l[Et]=gt)}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},v={},$=null,rt={},d={},l={},u=new WeakMap,g=[],S=null,x=!1,p=null,y=null,A=null,w=null,I=null,M=null,m=null,b=new de(0,0,0),U=0,R=!1,B=null,O=null,N=null,D=null,z=null,Q.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:kt,bindFramebuffer:pe,getBoundFramebuffer:Zt,drawBuffers:_e,useProgram:ve,setBlending:Fe,setMaterial:Ke,setFlipSided:Le,setCullFace:Rn,setLineWidth:nn,setPolygonOffset:gn,setScissorTest:Ee,activeTexture:De,bindTexture:Z,unbindTexture:xn,compressedTexImage2D:ze,compressedTexImage3D:Qt,texImage2D:tt,texImage3D:_t,pixelStorei:bt,getParameter:ut,updateUBOMapping:ht,uniformBlockBinding:wt,texStorage2D:F,texStorage3D:T,texSubImage2D:Tt,texSubImage3D:$e,compressedTexSubImage2D:ie,compressedTexSubImage3D:ce,scissor:At,viewport:ct,reset:Vt}}function _v(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,f=new WeakMap,v=new Set,d,u=new WeakMap,g=new Set,S=new FinalizationRegistry(F=>g.delete(F)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,T){return x?new OffscreenCanvas(F,T):Zr("canvas")}function y(F,T,tt){let _t=1,ut=ce(F);if((ut.width>tt||ut.height>tt)&&(_t=tt/Math.max(ut.width,ut.height)),_t<1)if(typeof HTMLImageElement!="undefined"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&F instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&F instanceof ImageBitmap||typeof VideoFrame!="undefined"&&F instanceof VideoFrame){let bt=Math.floor(_t*ut.width),At=Math.floor(_t*ut.height);d===void 0&&(d=p(bt,At));let ct=T?p(bt,At):d;return ct.width=bt,ct.height=At,ct.getContext("2d").drawImage(F,0,0,bt,At),se("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+bt+"x"+At+")."),ct}else return"data"in F&&se("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),F;return F}function A(F){return F.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function w(F){i.generateMipmap(F)}function I(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,T,tt,_t,ut,bt=!1){if(F!==null){if(i[F]!==void 0)return i[F];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let At;_t&&(At=t.get("EXT_texture_norm16"),At||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=T;if(T===i.RED&&(tt===i.FLOAT&&(ct=i.R32F),tt===i.HALF_FLOAT&&(ct=i.R16F),tt===i.UNSIGNED_BYTE&&(ct=i.R8),tt===i.UNSIGNED_SHORT&&At&&(ct=At.R16_EXT),tt===i.SHORT&&At&&(ct=At.R16_SNORM_EXT)),T===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.R8UI),tt===i.UNSIGNED_SHORT&&(ct=i.R16UI),tt===i.UNSIGNED_INT&&(ct=i.R32UI),tt===i.BYTE&&(ct=i.R8I),tt===i.SHORT&&(ct=i.R16I),tt===i.INT&&(ct=i.R32I)),T===i.RG&&(tt===i.FLOAT&&(ct=i.RG32F),tt===i.HALF_FLOAT&&(ct=i.RG16F),tt===i.UNSIGNED_BYTE&&(ct=i.RG8),tt===i.UNSIGNED_SHORT&&At&&(ct=At.RG16_EXT),tt===i.SHORT&&At&&(ct=At.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.RG8UI),tt===i.UNSIGNED_SHORT&&(ct=i.RG16UI),tt===i.UNSIGNED_INT&&(ct=i.RG32UI),tt===i.BYTE&&(ct=i.RG8I),tt===i.SHORT&&(ct=i.RG16I),tt===i.INT&&(ct=i.RG32I)),T===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),tt===i.UNSIGNED_INT&&(ct=i.RGB32UI),tt===i.BYTE&&(ct=i.RGB8I),tt===i.SHORT&&(ct=i.RGB16I),tt===i.INT&&(ct=i.RGB32I)),T===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),tt===i.UNSIGNED_INT&&(ct=i.RGBA32UI),tt===i.BYTE&&(ct=i.RGBA8I),tt===i.SHORT&&(ct=i.RGBA16I),tt===i.INT&&(ct=i.RGBA32I)),T===i.RGB&&(tt===i.UNSIGNED_SHORT&&At&&(ct=At.RGB16_EXT),tt===i.SHORT&&At&&(ct=At.RGB16_SNORM_EXT),tt===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),T===i.RGBA){let ht=bt?qr:Se.getTransfer(ut);tt===i.FLOAT&&(ct=i.RGBA32F),tt===i.HALF_FLOAT&&(ct=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ct=ht===Ne?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT&&At&&(ct=At.RGBA16_EXT),tt===i.SHORT&&At&&(ct=At.RGBA16_SNORM_EXT),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function m(F,T){let tt;return F?T===null||T===ai||T===Ds?tt=i.DEPTH24_STENCIL8:T===Bn?tt=i.DEPTH32F_STENCIL8:T===yr&&(tt=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ai||T===Ds?tt=i.DEPTH_COMPONENT24:T===Bn?tt=i.DEPTH_COMPONENT32F:T===yr&&(tt=i.DEPTH_COMPONENT16),tt}function b(F,T){return A(F)===!0||F.isFramebufferTexture&&F.minFilter!==qe&&F.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function U(F){let T=new WeakRef(F);n.get(F).__ref=T,g.add(T),S.register(F,T,T)}function R(F){let T=n.get(F).__ref;T!==void 0&&(g.delete(T),S.unregister(T))}function B(F){N(F.target)}function O(F){D(F.target)}function N(F){F.removeEventListener("dispose",B),R(F),L(F),F.isVideoTexture&&f.delete(F),F.isHTMLTexture&&v.delete(F)}function D(F){F.removeEventListener("dispose",O),R(F),G(F)}function z(){for(let F of g){let T=F.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):N(T))}g.clear(),v.clear()}function L(F){let T=n.get(F);if(T.__webglInit===void 0)return;let tt=F.source,_t=u.get(tt);if(_t){let ut=_t[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&P(F),Object.keys(_t).length===0&&u.delete(tt)}n.remove(F)}function P(F){let T=n.get(F);i.deleteTexture(T.__webglTexture);let tt=F.source,_t=u.get(tt);delete _t[T.__cacheKey],o.memory.textures--}function G(F){let T=n.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();let tt=F.depthTexture;if(tt&&tt.renderTarget===F&&N(tt),F.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let bt=0;bt<T.__webglFramebuffer[ut].length;bt++)i.deleteFramebuffer(T.__webglFramebuffer[ut][bt]);else i.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[ut]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let _t=F.textures;for(let ut=0,bt=_t.length;ut<bt;ut++){let At=n.get(_t[ut]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(_t[ut])}n.remove(F)}let H=0;function $(){H=0}function rt(){return H}function h(F){H=F}function Pt(){let F=H;return F>=s.maxTextures&&se("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,F}function Q(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function lt(F,T){let tt=n.get(F);if(F.isVideoTexture&&$e(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&tt.__version!==F.version){let _t=F.image;if(_t===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(tt,F,T);return}}else F.isExternalTexture&&(tt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+T)}function ot(F,T){let tt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&tt.__version!==F.version){Fe(tt,F,T);return}else F.isExternalTexture&&(tt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+T)}function Mt(F,T){let tt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&tt.__version!==F.version){Fe(tt,F,T);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+T)}function xt(F,T){let tt=n.get(F);if(F.version>0&&tt.__version!==F.version){Ke(tt,F,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+T)}let kt={[ws]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},pe={[qe]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[Sh]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Hf]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Zt={[Yf]:i.NEVER,[Lh]:i.ALWAYS,[Zf]:i.LESS,[Ph]:i.LEQUAL,[Jf]:i.EQUAL,[Ih]:i.GEQUAL,[Kf]:i.GREATER,[$f]:i.NOTEQUAL};function _e(F,T){let tt=T.magFilter,_t=T.minFilter;if(T.type===Bn&&T.format!==_i&&T.format!==wi&&t.has("OES_texture_float_linear")===!1&&((tt!==qe||_t!==qe&&_t!==ul)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=qe,_t=_t!==qe&&_t!==fn&&T.mipmaps.length>0?ul:qe),i.texParameteri(F,i.TEXTURE_WRAP_S,kt[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,kt[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,kt[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,pe[tt]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,pe[_t]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Zt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qe||T.minFilter!==Sh&&T.minFilter!==Gi||T.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ve(F,T){let tt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",B),U(T));let _t=T.source,ut=u.get(_t);ut===void 0&&(ut={},u.set(_t,ut));let bt=Q(T);if(bt!==F.__cacheKey){ut[bt]===void 0&&(ut[bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),ut[bt].usedTimes++;let At=ut[F.__cacheKey];At!==void 0&&(ut[F.__cacheKey].usedTimes--,At.usedTimes===0&&P(T)),F.__cacheKey=bt,F.__webglTexture=ut[bt].texture}return tt}function le(F,T,tt){return Math.floor(Math.floor(F/tt)/T)}function Oe(F,T,tt,_t){let bt=F.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,tt,_t,T.data);else{bt.sort((Vt,V)=>Vt.start-V.start);let At=0;for(let Vt=1;Vt<bt.length;Vt++){let V=bt[At],at=bt[Vt],gt=V.start+V.count,St=le(at.start,T.width,4),Et=le(V.start,T.width,4);at.start<=gt+1&&St===Et&&le(at.start+at.count-1,T.width,4)===St?V.count=Math.max(V.count,at.start+at.count-V.start):(++At,bt[At]=at)}bt.length=At+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Vt=0,V=bt.length;Vt<V;Vt++){let at=bt[Vt],gt=Math.floor(at.start/4),St=Math.ceil(at.count/4),Et=gt%T.width,Lt=Math.floor(gt/T.width),Ot=St,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Lt,Ot,mt,tt,_t,T.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function Fe(F,T,tt){let _t=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=i.TEXTURE_3D);let ut=ve(F,T),bt=T.source;e.bindTexture(_t,F.__webglTexture,i.TEXTURE0+tt);let At=n.get(bt);if(bt.version!==At.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+tt),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let mt=Se.getPrimaries(Se.workingColorSpace),jt=T.colorSpace===Vi?null:Se.getPrimaries(T.colorSpace),Ht=T.colorSpace===Vi||mt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ht=y(T.image,!1,s.maxTextureSize);ht=ie(T,ht);let wt=r.convert(T.format,T.colorSpace),Vt=r.convert(T.type),V=M(T.internalFormat,wt,Vt,T.normalized,T.colorSpace,T.isVideoTexture);_e(_t,T);let at,gt=T.mipmaps,St=T.isVideoTexture!==!0,Et=At.__version===void 0||ut===!0,Lt=bt.dataReady,Ot=b(T,ht);if(T.isDepthTexture)V=m(T.format===wi,T.type),Et&&(St?e.texStorage2D(i.TEXTURE_2D,1,V,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,V,ht.width,ht.height,0,wt,Vt,null));else if(T.isDataTexture)if(gt.length>0){St&&Et&&e.texStorage2D(i.TEXTURE_2D,Ot,V,gt[0].width,gt[0].height);for(let mt=0,jt=gt.length;mt<jt;mt++)at=gt[mt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,at.width,at.height,wt,Vt,at.data):e.texImage2D(i.TEXTURE_2D,mt,V,at.width,at.height,0,wt,Vt,at.data);T.generateMipmaps=!1}else St?(Et&&e.texStorage2D(i.TEXTURE_2D,Ot,V,ht.width,ht.height),Lt&&Oe(T,ht,wt,Vt)):e.texImage2D(i.TEXTURE_2D,0,V,ht.width,ht.height,0,wt,Vt,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){St&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,V,gt[0].width,gt[0].height,ht.depth);for(let mt=0,jt=gt.length;mt<jt;mt++)if(at=gt[mt],T.format!==ci)if(wt!==null)if(St){if(Lt)if(T.layerUpdates.size>0){let Ht=kh(at.width,at.height,T.format,T.type);for(let Dt of T.layerUpdates){let te=at.data.subarray(Dt*Ht/at.data.BYTES_PER_ELEMENT,(Dt+1)*Ht/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Dt,at.width,at.height,1,wt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,at.width,at.height,ht.depth,wt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,V,at.width,at.height,ht.depth,0,at.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,at.width,at.height,ht.depth,wt,Vt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,V,at.width,at.height,ht.depth,0,wt,Vt,at.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{St&&Et&&e.texStorage2D(i.TEXTURE_2D,Ot,V,gt[0].width,gt[0].height);for(let mt=0,jt=gt.length;mt<jt;mt++)at=gt[mt],T.format!==ci?wt!==null?St?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,at.width,at.height,wt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,V,at.width,at.height,0,at.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,at.width,at.height,wt,Vt,at.data):e.texImage2D(i.TEXTURE_2D,mt,V,at.width,at.height,0,wt,Vt,at.data)}else if(T.isDataArrayTexture)if(St){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,V,ht.width,ht.height,ht.depth),Lt)if(T.layerUpdates.size>0){let mt=kh(ht.width,ht.height,T.format,T.type);for(let jt of T.layerUpdates){let Ht=ht.data.subarray(jt*mt/ht.data.BYTES_PER_ELEMENT,(jt+1)*mt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,ht.width,ht.height,1,wt,Vt,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,wt,Vt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,ht.width,ht.height,ht.depth,0,wt,Vt,ht.data);else if(T.isData3DTexture)St?(Et&&e.texStorage3D(i.TEXTURE_3D,Ot,V,ht.width,ht.height,ht.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,wt,Vt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,V,ht.width,ht.height,ht.depth,0,wt,Vt,ht.data);else if(T.isFramebufferTexture){if(Et)if(St)e.texStorage2D(i.TEXTURE_2D,Ot,V,ht.width,ht.height);else{let mt=ht.width,jt=ht.height;for(let Ht=0;Ht<Ot;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,V,mt,jt,0,wt,Vt,null),mt>>=1,jt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==mt){mt.appendChild(ht),v.add(T),mt.onpaint=te=>{let Ve=te.changedElements;for(let je of v)Ve.includes(je.image)&&(je.needsUpdate=!0)},mt.requestPaint();return}let jt;try{jt=mt.getElementImageDefaultSize(ht)}catch(te){if(te.name!=="InvalidStateError")throw te;mt.requestPaint();return}let Ht=Math.ceil(jt.width),Dt=Math.ceil(jt.height);if(Ht===0||Dt===0)return;(Et||F.__width!==Ht||F.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Ht,F.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ht,{width:Ht,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(St&&Et){let mt=ce(gt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,V,mt.width,mt.height)}for(let mt=0,jt=gt.length;mt<jt;mt++)at=gt[mt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,wt,Vt,at):e.texImage2D(i.TEXTURE_2D,mt,V,wt,Vt,at);T.generateMipmaps=!1}else if(St){if(Et){let mt=ce(ht);e.texStorage2D(i.TEXTURE_2D,Ot,V,mt.width,mt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Vt,ht)}else e.texImage2D(i.TEXTURE_2D,0,V,wt,Vt,ht);A(T)&&T.mipmapsAutoUpdate===!0&&w(_t),At.__version=bt.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Ke(F,T,tt){if(T.image.length!==6)return;let _t=ve(F,T),ut=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+tt);let bt=n.get(ut);if(ut.version!==bt.__version||_t===!0){e.activeTexture(i.TEXTURE0+tt);let At=Se.getPrimaries(Se.workingColorSpace),ct=T.colorSpace===Vi?null:Se.getPrimaries(T.colorSpace),ht=T.colorSpace===Vi||At===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let wt=T.isCompressedTexture||T.image[0].isCompressedTexture,Vt=T.image[0]&&T.image[0].isDataTexture,V=[];for(let Dt=0;Dt<6;Dt++)!wt&&!Vt?V[Dt]=y(T.image[Dt],!0,s.maxCubemapSize):V[Dt]=Vt?T.image[Dt].image:T.image[Dt],V[Dt]=ie(T,V[Dt]);let at=V[0],gt=r.convert(T.format,T.colorSpace),St=r.convert(T.type),Et=M(T.internalFormat,gt,St,T.normalized,T.colorSpace),Lt=T.isVideoTexture!==!0,Ot=bt.__version===void 0||_t===!0,mt=ut.dataReady,jt=b(T,at);_e(i.TEXTURE_CUBE_MAP,T);let Ht;if(T.isDepthTexture){if(Et=m(T.format===wi,T.type),Ot)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,at.width,at.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,at.width,at.height,0,gt,St,null)}else if(wt){Lt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Et,at.width,at.height);for(let Dt=0;Dt<6;Dt++){Ht=V[Dt].mipmaps;for(let te=0;te<Ht.length;te++){let Ve=Ht[te];T.format!==ci?gt!==null?Lt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te,0,0,Ve.width,Ve.height,gt,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te,Et,Ve.width,Ve.height,0,Ve.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te,0,0,Ve.width,Ve.height,gt,St,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te,Et,Ve.width,Ve.height,0,gt,St,Ve.data)}}}else{if(Ht=T.mipmaps,Lt&&Ot){Ht.length>0&&jt++;let Dt=ce(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Et,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Vt){Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,V[Dt].width,V[Dt].height,gt,St,V[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,V[Dt].width,V[Dt].height,0,gt,St,V[Dt].data);for(let te=0;te<Ht.length;te++){let je=Ht[te].image[Dt].image;Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te+1,0,0,je.width,je.height,gt,St,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te+1,Et,je.width,je.height,0,gt,St,je.data)}}else{Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,gt,St,V[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,gt,St,V[Dt]);for(let te=0;te<Ht.length;te++){let Ve=Ht[te];Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te+1,0,0,gt,St,Ve.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te+1,Et,gt,St,Ve.image[Dt])}}}A(T)&&T.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),bt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Le(F,T,tt,_t,ut,bt){let At=r.convert(tt.format,tt.colorSpace),ct=r.convert(tt.type),ht=M(tt.internalFormat,At,ct,tt.normalized,tt.colorSpace),wt=n.get(T),Vt=n.get(tt);if(Vt.__renderTarget=T,!wt.__hasExternalTextures){let V=Math.max(1,T.width>>bt),at=Math.max(1,T.height>>bt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,bt,ht,V,at,T.depth,0,At,ct,null):e.texImage2D(ut,bt,ht,V,at,0,At,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ut,Vt.__webglTexture,0,Qt(T)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,ut,Vt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(F,T,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){let _t=T.depthTexture,ut=_t&&_t.isDepthTexture?_t.type:null,bt=m(T.stencilBuffer,ut),At=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(T),bt,T.width,T.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(T),bt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,bt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,F)}else{let _t=T.textures;for(let ut=0;ut<_t.length;ut++){let bt=_t[ut],At=r.convert(bt.format,bt.colorSpace),ct=r.convert(bt.type),ht=M(bt.internalFormat,At,ct,bt.normalized,bt.colorSpace);Tt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(T),ht,T.width,T.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(T),ht,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ht,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nn(F,T,tt){let _t=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(T.depthTexture);ut.__renderTarget=T;let bt=_t?T.depthTexture.image[0]:T.depthTexture.image;(!ut.__webglTexture||bt.width!==T.width||bt.height!==T.height)&&(bt.width=T.width,bt.height=T.height,T.depthTexture.needsUpdate=!0),_t?xt(T.depthTexture,0):lt(T.depthTexture,0);let At=ut.__webglTexture,ct=Qt(T),ht=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+tt:i.TEXTURE_2D,wt=T.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===_i)Tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,ht,At,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,wt,ht,At,0);else if(T.depthTexture.format===wi)Tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,ht,At,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,wt,ht,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(F){let T=n.get(F),tt=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let _t=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){let ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",ut)};_t.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=_t}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let _t=0;_t<6;_t++)nn(T.__webglFramebuffer[_t],F,_t);else F.texture.mipmaps.length>0?nn(T.__webglFramebuffer[0],F,0):nn(T.__webglFramebuffer,F,0);else if(tt){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=i.createRenderbuffer(),Rn(T.__webglDepthbuffer[_t],F,!1);else{let ut=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=T.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,bt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Rn(T.__webglDepthbuffer,F,!1);else{let ut=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(F,T,tt){let _t=n.get(F);T!==void 0&&Le(_t.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&gn(F)}function De(F){let T=F.texture,tt=n.get(F),_t=n.get(T);F.addEventListener("dispose",O),U(F);let ut=F.textures,bt=F.isWebGLCubeRenderTarget===!0,At=ut.length>1;if(At||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=T.version,o.memory.textures++),bt){tt.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps.length>0){tt.__webglFramebuffer[ct]=[];for(let ht=0;ht<T.mipmaps.length;ht++)tt.__webglFramebuffer[ct][ht]=i.createFramebuffer()}else tt.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)tt.__webglFramebuffer[ct]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(At)for(let ct=0,ht=ut.length;ct<ht;ct++){let wt=n.get(ut[ct]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Tt(F)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ct=0;ct<ut.length;ct++){let ht=ut[ct];tt.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[ct]);let wt=r.convert(ht.format,ht.colorSpace),Vt=r.convert(ht.type),V=M(ht.internalFormat,wt,Vt,ht.normalized,ht.colorSpace,F.isXRRenderTarget===!0),at=Qt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,V,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,tt.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(tt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),_e(i.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)Le(tt.__webglFramebuffer[ct][ht],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else Le(tt.__webglFramebuffer[ct],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);A(T)?w(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(At){for(let ct=0,ht=ut.length;ct<ht;ct++){let wt=ut[ct],Vt=n.get(wt),V=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(V=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Vt.__webglTexture),_e(V,wt),Le(tt.__webglFramebuffer,F,wt,i.COLOR_ATTACHMENT0+ct,V,0),A(wt)&&w(V)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ct=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,_t.__webglTexture),_e(ct,T),T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)Le(tt.__webglFramebuffer[ht],F,T,i.COLOR_ATTACHMENT0,ct,ht);else Le(tt.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,ct,0);A(T)?w(ct):T.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&gn(F)}function Z(F){let T=F.textures;for(let tt=0,_t=T.length;tt<_t;tt++){let ut=T[tt];if(A(ut)&&ut.mipmapsAutoUpdate===!0){let bt=I(F),At=n.get(ut).__webglTexture;e.bindTexture(bt,At),w(bt),e.unbindTexture()}}}let xn=[];function ze(F){if(F.samples>0){if(Tt(F)===!1){let T=F.textures,tt=F.width,_t=F.height,ut=i.COLOR_BUFFER_BIT,bt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(F),ct=T.length>1;if(ct)for(let wt=0;wt<T.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<T.length;wt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let Vt=n.get(T[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Vt,0)}i.blitFramebuffer(0,0,tt,_t,0,0,tt,_t,ut,i.NEAREST),l===!0&&(xn.length=0,xn.push(i.COLOR_ATTACHMENT0+wt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&xn.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let wt=0;wt<T.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let Vt=n.get(T[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Qt(F){return Math.min(s.maxSamples,F.samples)}function Tt(F){let T=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $e(F){let T=o.render.frame;f.get(F)!==T&&(f.set(F,T),F.update())}function ie(F,T){let tt=F.colorSpace,_t=F.format,ut=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||tt!==Ts&&tt!==Vi&&(Se.getTransfer(tt)===Ne?(_t!==ci||ut!==On)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",tt)),T}function ce(F){return typeof HTMLImageElement!="undefined"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame!="undefined"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=$,this.getTextureUnits=rt,this.setTextureUnits=h,this.setTexture2D=lt,this.setTexture2DArray=ot,this.setTexture3D=Mt,this.setTextureCube=xt,this.rebindTextures=Ee,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Tt,this.dispose=z}function vv(i,t){function e(n,s=Vi){let r,o=Se.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===wh)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Eh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===ci)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===bo||n===wo||n===To||n===Ao)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===yl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===Tl||n===Al||n===El||n===Eo||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===wl)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Co||n===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:yv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,v=null,d=null,u=null,g=null,S=typeof XRWebGLBinding!="undefined",x=new eu,p={},y=e.getContextAttributes(),A=null,w=null,I=[],M=[],m=new zt,b=null,U=null,R=new Tn;R.viewport=new Ue;let B=new Tn;B.viewport=new Ue;let O=[R,B],N=new cl,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let lt=I[Q];return lt===void 0&&(lt=new lr,I[Q]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Q){let lt=I[Q];return lt===void 0&&(lt=new lr,I[Q]=lt),lt.getGripSpace()},this.getHand=function(Q){let lt=I[Q];return lt===void 0&&(lt=new lr,I[Q]=lt),lt.getHandSpace()};function L(Q){let lt=M.indexOf(Q.inputSource);if(lt===-1)return;let ot=I[lt];ot!==void 0&&(ot.update(Q.inputSource,Q.frame,c||o),ot.dispatchEvent({type:Q.type,data:Q.inputSource}))}function P(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",G);for(let Q=0;Q<I.length;Q++){let lt=M[Q];lt!==null&&(M[Q]=null,I[Q].disconnect(lt))}D=null,z=null,x.reset();for(let Q in p)delete p[Q];if(t.setRenderTarget(A),u=null,d=null,v=null,s=null,w=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),U!==null){let Q=U.camera;Q.fov=U.fov,Q.zoom=U.zoom,Q.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return v===null&&S&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",P),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Mt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=y.stencil?wi:_i,Mt=y.stencil?Ds:ai);let kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};v=this.getBinding(),d=v.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new An(d.textureWidth,d.textureHeight,{format:ci,type:On,depthTexture:new Bi(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new An(u.framebufferWidth,u.framebufferHeight,{format:ci,type:On,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(Q){for(let lt=0;lt<Q.removed.length;lt++){let ot=Q.removed[lt],Mt=M.indexOf(ot);Mt>=0&&(M[Mt]=null,I[Mt].disconnect(ot))}for(let lt=0;lt<Q.added.length;lt++){let ot=Q.added[lt],Mt=M.indexOf(ot);if(Mt===-1){for(let kt=0;kt<I.length;kt++)if(kt>=M.length){M.push(ot),Mt=kt;break}else if(M[kt]===null){M[kt]=ot,Mt=kt;break}if(Mt===-1)break}let xt=I[Mt];xt&&xt.connect(ot)}}function H(Q,lt){lt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(lt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let lt=Q.near,ot=Q.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),N.near=B.near=R.near=lt,N.far=B.far=R.far=ot,(D!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,z=N.far),N.layers.mask=Q.layers.mask|6,R.layers.mask=N.layers.mask&-5,B.layers.mask=N.layers.mask&-3;let Mt=Q.parent,xt=N.cameras;H(N,Mt);for(let kt=0;kt<xt.length;kt++)H(xt[kt],Mt);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&Q.isPerspectiveCamera&&(U={camera:Q,fov:Q.fov,zoom:Q.zoom}),$(Q,N,Mt)};function $(Q,lt,ot){ot===null?Q.matrix.copy(lt.matrixWorld):(Q.matrix.copy(ot.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(lt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(lt.projectionMatrix),Q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Na*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(Q){return p[Q]};let rt=null;function h(Q,lt){if(f=lt.getViewerPose(c||o),g=lt,f!==null){let ot=f.views;u!==null&&(t.setRenderTargetFramebuffer(w,u.framebuffer),t.setRenderTarget(w));let Mt=!1;ot.length!==N.cameras.length&&(N.cameras.length=0,Mt=!0);for(let Zt=0;Zt<ot.length;Zt++){let _e=ot[Zt],ve=null;if(u!==null)ve=u.getViewport(_e);else{let Oe=v.getViewSubImage(d,_e);ve=Oe.viewport,Zt===0&&(t.setRenderTargetTextures(w,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(w))}let le=O[Zt];le===void 0&&(le=new Tn,le.layers.enable(Zt),le.viewport=new Ue,O[Zt]=le),le.matrix.fromArray(_e.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(_e.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ve.x,ve.y,ve.width,ve.height),Zt===0&&(N.matrix.copy(le.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Mt===!0&&N.cameras.push(le)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){v=n.getBinding();let Zt=v.getDepthInformation(ot[0]);Zt&&Zt.isValid&&Zt.texture&&x.init(Zt,s.renderState)}if(xt&&xt.includes("camera-access")&&S){t.state.unbindTexture(),v=n.getBinding();for(let Zt=0;Zt<ot.length;Zt++){let _e=ot[Zt].camera;if(_e){let ve=p[_e];ve||(ve=new ro,p[_e]=ve);let le=v.getCameraImage(_e);ve.sourceTexture=le}}}}for(let ot=0;ot<I.length;ot++){let Mt=M[ot],xt=I[ot];Mt!==null&&xt!==void 0&&xt.update(Mt,lt,c||o)}rt&&rt(Q,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Pt=new Ld;Pt.setAnimationLoop(h),this.setAnimationLoop=function(Q){rt=Q},this.dispose=function(){}}},Sv=new Be,Vd=new he;Vd.set(-1,0,0,0,1,0,0,0,1);function bv(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Oh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,y,A,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),v(x,p)):p.isMeshPhongMaterial?(r(x,p),f(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&u(x,p,w)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),S(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,y,A):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===pn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===pn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let y=t.get(p),A=y.envMap,w=y.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Vd),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,y,A){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=A*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function v(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function u(x,p,y){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function S(x,p){let y=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wv(i,t,e,n){let s={},r={};function o(y,A){let w=A.program;n.uniformBlockBinding(y,w,s[y.id])}function a(y,A){let w=s[y.id];w===void 0&&(g(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",x));let I=A.program;n.updateUBOMapping(y,I);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let A=i.createBuffer(),w=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,w,I),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],w=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,m=w.length;M<m;M++){let b=w[M];if(Array.isArray(b))for(let U=0,R=b.length;U<R;U++)f(b[U],M,U,I);else f(b,M,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,A,w,I){if(d(y,A,w,I)===!0){let M=y.__offset,m=y.value;if(Array.isArray(m)){let b=0;for(let U=0;U<m.length;U++){let R=m[U],B=S(R,!0);v(R,y.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else v(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function v(y,A,w){typeof y=="number"||typeof y=="boolean"?A[w]=y:y.isMatrix3?(A[w]=y.elements[0],A[w+1]=y.elements[1],A[w+2]=y.elements[2],A[w+3]=0,A[w+4]=y.elements[3],A[w+5]=y.elements[4],A[w+6]=y.elements[5],A[w+7]=0,A[w+8]=y.elements[6],A[w+9]=y.elements[7],A[w+10]=y.elements[8],A[w+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-w),w):y.toArray(A,w)}function d(y,A,w,I){let M=y.value,m=A+"_"+w;if(Array.isArray(M)){I[m]===void 0&&(I[m]=[]);let b=I[m],U=!1;for(let R=0;R<M.length;R++)u(M[R],b,R)===!0&&(U=!0);return U}return u(M,I,m)}function u(y,A,w){if(A[w]===void 0)return typeof y=="number"||typeof y=="boolean"?A[w]=y:ArrayBuffer.isView(y)?A[w]=y.slice():A[w]=y.clone(),!0;{let I=A[w];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return A[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function g(y){let A=y.uniforms,w=0,I=16;for(let m=0,b=A.length;m<b;m++){let U=Array.isArray(A[m])?A[m]:[A[m]];for(let R=0,B=U.length;R<B;R++){let O=U[R],N=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(A[m])||Array.isArray(O.value),z=w;for(let P=0,G=N.length;P<G;P++){let H=N[P],$=S(H,D),rt=w%I,h=rt%$.boundary,Pt=rt+h;w+=h,Pt!==0&&I-Pt<$.storage&&(w+=I-Pt),P===0&&(z=w),w+=$.storage}let L=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new L((w-z)/Float32Array.BYTES_PER_ELEMENT),O.__offset=z}}let M=w%I;return M>0&&(w+=I-M),y.__size=w,y.__cache={},this}function S(y,A){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):se("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(y){let A=y.target;A.removeEventListener("dispose",x),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function Av(){return Ti===null&&(Ti=new eo(Tv,16,16,ls,li),Ti.name="DFG_LUT",Ti.minFilter=fn,Ti.magFilter=fn,Ti.wrapS=gi,Ti.wrapT=gi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var ec=class{constructor(t={}){let{canvas:e=Qf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:d=!1,outputBufferType:u=On}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let S=u,x=new Set([_l,xl,gl]),p=new Set([On,ai,yr,Ds,dl,pl]),y=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,M=null,m=[],b=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,B=!1,O=null,N=null,D=null,z=null;this._outputColorSpace=Dn;let L=0,P=0,G=null,H=-1,$=null,rt=new Ue,h=new Ue,Pt=null,Q=new de(0),lt=0,ot=e.width,Mt=e.height,xt=1,kt=null,pe=null,Zt=new Ue(0,0,ot,Mt),_e=new Ue(0,0,ot,Mt),ve=!1,le=new Es,Oe=new Ba,Fe=!1,Ke=!1,Le=new Be,Rn=new Y,nn=new Ue,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return G===null?xt:1}let Z=n;function xn(E,W){return e.getContext(E,W)}let ze,Qt,Tt,$e,ie,ce,F,T,tt,_t,ut,bt,At,ct,ht,wt,Vt,V,at,gt,St,Et,Lt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),Z===null){let W="webgl2";if(Z=xn(W,E),Z===null)throw xn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(E){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),oe("WebGLRenderer: "+E.message),E}function Ot(){ze=new Ox(Z),ze.init(),St=new vv(Z,ze),Qt=new Ax(Z,ze,t,St),Tt=new xv(Z,ze),Qt.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),N=Z.createFramebuffer(),D=Z.createFramebuffer(),z=Z.createFramebuffer(),$e=new kx(Z),ie=new iv,ce=new _v(Z,ze,Tt,ie,Qt,St,$e),F=new Fx(R),T=new zm(Z),Et=new wx(Z,T),tt=new Bx(Z,T,$e,Et),_t=new Vx(Z,tt,T,Et,$e),V=new Gx(Z,Qt,ce),ht=new Ex(ie),ut=new nv(R,F,ze,Qt,Et,ht),bt=new bv(R,ie),At=new rv,ct=new uv(ze),Vt=new bx(R,F,Tt,_t,g,l),wt=new gv(R,_t,Qt),Lt=new wv(Z,$e,Qt,Tt),at=new Tx(Z,ze,$e),gt=new zx(Z,ze,$e),$e.programs=ut.programs,R.capabilities=Qt,R.extensions=ze,R.properties=ie,R.renderLists=At,R.shadowMap=wt,R.state=Tt,R.info=$e}S!==On&&(U=new Wx(S,e.width,e.height,a,s,r));let mt=new nu(R,Z);this.xr=mt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let E=ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(E){E===void 0||E===xt||(xt=E,this.setSize(ot,Mt,!1))},this.getSize=function(E){return E.set(ot,Mt)},this.setSize=function(E,W,st=!0){if(mt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=E,Mt=W,e.width=Math.floor(E*xt),e.height=Math.floor(W*xt),st===!0&&(e.style.width=E+"px",e.style.height=W+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(ot*xt,Mt*xt).floor()},this.setDrawingBufferSize=function(E,W,st){ot=E,Mt=W,xt=st,e.width=Math.floor(E*st),e.height=Math.floor(W*st),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,E,W)},this.setEffects=function(E){if(S===On){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let W=0;W<E.length;W++)if(E[W].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(Zt)},this.setViewport=function(E,W,st,et){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,W,st,et),Tt.viewport(rt.copy(Zt).multiplyScalar(De()).round())},this.getScissor=function(E){return E.copy(_e)},this.setScissor=function(E,W,st,et){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,W,st,et),Tt.scissor(h.copy(_e).multiplyScalar(De()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(E){Tt.setScissorTest(ve=E)},this.setOpaqueSort=function(E){kt=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,st=!0){let et=0;if(E){let nt=!1;if(G!==null){let Ct=G.texture.format;nt=x.has(Ct)}if(nt){let Ct=G.texture.type,Gt=p.has(Ct),Rt=Vt.getClearColor(),Nt=Vt.getClearAlpha(),Kt=Rt.r,ee=Rt.g,me=Rt.b;Gt?(y[0]=Kt,y[1]=ee,y[2]=me,y[3]=Nt,Z.clearBufferuiv(Z.COLOR,0,y)):(A[0]=Kt,A[1]=ee,A[2]=me,A[3]=Nt,Z.clearBufferiv(Z.COLOR,0,A))}else et|=Z.COLOR_BUFFER_BIT}W&&(et|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(et|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&Z.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),U!==null&&U.dispose(),Vt.dispose(),At.dispose(),ct.dispose(),ce.dispose(),ie.dispose(),F.dispose(),_t.dispose(),tt.dispose(),Et.dispose(),Lt.dispose(),ut.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ui),mt.removeEventListener("sessionend",kn),Gn.stop()};function jt(E){E.preventDefault(),Nh("WebGLRenderer: Context Lost."),B=!0}function Ht(){Nh("WebGLRenderer: Context Restored."),B=!1;let E=$e.autoReset,W=wt.enabled,st=wt.autoUpdate,et=wt.needsUpdate,nt=wt.type;Ot(),$e.autoReset=E,wt.enabled=W,wt.autoUpdate=st,wt.needsUpdate=et,wt.type=nt}function Dt(E){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function te(E){let W=E.target;W.removeEventListener("dispose",te),Ve(W)}function Ve(E){je(E),ie.remove(E)}function je(E){let W=ie.get(E).programs;W!==void 0&&(W.forEach(function(st){ut.releaseProgram(st)}),(E.isShaderMaterial||E.isNodeMaterial)&&ut.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,st,et,nt,Ct){W===null&&(W=gn);let Gt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Rt=bn(E,W,st,et,nt);Tt.setMaterial(et,Gt);let Nt=st.index,Kt=1;if(et.wireframe===!0){if(Nt=tt.getWireframeAttribute(st),Nt===void 0)return;Kt=2}let ee=st.drawRange,me=st.attributes.position,Yt=ee.start*Kt,ge=(ee.start+ee.count)*Kt;Ct!==null&&(Yt=Math.max(Yt,Ct.start*Kt),ge=Math.min(ge,(Ct.start+Ct.count)*Kt)),Nt!==null?(Yt=Math.max(Yt,0),ge=Math.min(ge,Nt.count)):me!=null&&(Yt=Math.max(Yt,0),ge=Math.min(ge,me.count));let He=ge-Yt;if(He<0||He===1/0)return;Et.setup(nt,et,Rt,st,Nt);let Pe,Re=at;if(Nt!==null&&(Pe=T.get(Nt),Re=gt,Re.setIndex(Pe)),nt.isMesh)et.wireframe===!0?(Tt.setLineWidth(et.wireframeLinewidth*De()),Re.setMode(Z.LINES)):Re.setMode(Z.TRIANGLES);else if(nt.isLine){let cn=et.linewidth;cn===void 0&&(cn=1),Tt.setLineWidth(cn*De()),nt.isLineSegments?Re.setMode(Z.LINES):nt.isLineLoop?Re.setMode(Z.LINE_LOOP):Re.setMode(Z.LINE_STRIP)}else nt.isPoints?Re.setMode(Z.POINTS):nt.isSprite&&Re.setMode(Z.TRIANGLES);if(nt.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Re.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let cn=nt._multiDrawStarts,Wt=nt._multiDrawCounts,hn=nt._multiDrawCount,Ae=Nt?T.get(Nt).bytesPerElement:1,$n=ie.get(et).currentProgram.getUniforms();for(let un=0;un<hn;un++)$n.setValue(Z,"_gl_DrawID",un),Re.render(cn[un]/Ae,Wt[un])}else if(nt.isInstancedMesh)Re.renderInstances(Yt,He,nt.count);else if(st.isInstancedBufferGeometry){let cn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Wt=Math.min(st.instanceCount,cn);Re.renderInstances(Yt,He,Wt)}else Re.render(Yt,He)};function ps(E,W,st,et){O!==null&&E.isNodeMaterial&&O.setObject(et,E),Fe===!0&&ht.setState(E,st,!1),E.transparent===!0&&E.side===rn&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,Kn(E,W,et),E.side=Si,E.needsUpdate=!0,Kn(E,W,et),E.side=rn):Kn(E,W,et)}this.compile=function(E,W,st=null){st===null&&(st=E),O!==null&&O.renderStart(E,W,st),M=ct.get(st),M.init(W),b.push(M),st.traverseVisible(function(nt){nt.isLight&&nt.layers.test(W.layers)&&(M.pushLight(nt),nt.castShadow&&M.pushShadow(nt))}),E!==st&&E.traverseVisible(function(nt){nt.isLight&&nt.layers.test(W.layers)&&(M.pushLight(nt),nt.castShadow&&M.pushShadow(nt))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Ke=this.localClippingEnabled,Fe=ht.init(this.clippingPlanes,Ke),Fe===!0&&ht.setGlobalState(this.clippingPlanes,W),O!==null&&wt.render(M.state.shadowsArray,st,W);let et=new Set;return E.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Ct=nt.material;if(Ct)if(Array.isArray(Ct))for(let Gt=0;Gt<Ct.length;Gt++){let Rt=Ct[Gt];ps(Rt,st,W,nt),et.add(Rt)}else ps(Ct,st,W,nt),et.add(Ct)}),M=b.pop(),O!==null&&O.renderEnd(),et},this.compileAsync=function(E,W,st=null){let et=this.compile(E,W,st);return new Promise(nt=>{function Ct(){if(et.forEach(function(Gt){let Nt=ie.get(Gt).currentProgram;(Nt===void 0||Nt.isReady())&&et.delete(Gt)}),et.size===0){nt(E);return}setTimeout(Ct,10)}ze.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Er=null;function uc(E){Er&&Er(E)}function ui(){Gn.stop()}function kn(){Gn.start()}let Gn=new Ld;Gn.setAnimationLoop(uc),typeof self!="undefined"&&Gn.setContext(self),this.setAnimationLoop=function(E){Er=E,mt.setAnimationLoop(E),E===null?Gn.stop():Gn.start()},mt.addEventListener("sessionstart",ui),mt.addEventListener("sessionend",kn),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;O!==null&&O.renderStart(E,W);let st=mt.enabled===!0&&mt.isPresenting===!0,et=U!==null&&(G===null||st)&&U.begin(R,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,W,G),M=ct.get(E,b.length),M.init(W),M.state.textureUnits=ce.getTextureUnits(),b.push(M),Le.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Oe.setFromArrayCamera(W):le.setFromProjectionMatrix(Le,Yn,W.reversedDepth),Ke=this.localClippingEnabled,Fe=ht.init(this.clippingPlanes,Ke),I=At.get(E,m.length),I.init(),m.push(I),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Gt=R.xr.getDepthSensingMesh();Gt!==null&&Pn(Gt,W,-1/0,R.sortObjects)}Pn(E,W,0,R.sortObjects),I.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&I.sort(kt,pe),Ee=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ee&&Vt.addToRenderList(I,E),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&ht.beginShadows();let nt=M.state.shadowsArray;if(wt.render(nt,E,W),Fe===!0&&ht.endShadows(),(et&&U.hasRenderPass())===!1){let Gt=I.opaque,Rt=I.transmissive;if(M.setupLights(),W.isArrayCamera){let Nt=W.cameras;if(Rt.length>0)for(let Kt=0,ee=Nt.length;Kt<ee;Kt++){let me=Nt[Kt];Xi(Gt,Rt,E,me)}Ee&&Vt.render(E);for(let Kt=0,ee=Nt.length;Kt<ee;Kt++){let me=Nt[Kt];Uo(I,E,me,me.viewport)}}else Rt.length>0&&Xi(Gt,Rt,E,W),Ee&&Vt.render(E),Uo(I,E,W)}G!==null&&P===0&&(ce.updateMultisampleRenderTarget(G),ce.updateRenderTargetMipmap(G)),et&&U.end(R),E.isScene===!0&&E.onAfterRender(R,E,W),Et.resetDefaultState(),H=-1,$=null,b.pop(),b.length>0?(M=b[b.length-1],ce.setTextureUnits(M.state.textureUnits),Fe===!0&&ht.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?I=m[m.length-1]:I=null,O!==null&&O.renderEnd()};function Pn(E,W,st,et){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)st=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Gt=W.isArrayCamera?Oe:le;if(!E.frustumCulled||E.intersectsFrustum(Gt)){et&&nn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Le);let Rt=_t.update(E),Nt=E.material;Nt.visible&&I.push(E,Rt,Nt,st,nn.z,null,W)}}else if(E.isMesh||E.isLine||E.isPoints){let Gt=W.isArrayCamera?Oe:le;if(!E.frustumCulled||E.intersectsFrustum(Gt)){let Rt=_t.update(E),Nt=E.material;if(et&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),nn.copy(E.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),nn.copy(Rt.boundingSphere.center)),nn.applyMatrix4(E.matrixWorld).applyMatrix4(Le)),Array.isArray(Nt)){let Kt=Rt.groups;for(let ee=0,me=Kt.length;ee<me;ee++){let Yt=Kt[ee],ge=Nt[Yt.materialIndex];ge&&ge.visible&&I.push(E,Rt,ge,st,nn.z,Yt,W)}}else Nt.visible&&I.push(E,Rt,Nt,st,nn.z,null,W)}}}let Ct=E.children;for(let Gt=0,Rt=Ct.length;Gt<Rt;Gt++)Pn(Ct[Gt],W,st,et)}function Uo(E,W,st,et){let{opaque:nt,transmissive:Ct,transparent:Gt}=E;M.setupLightsView(st),Fe===!0&&ht.setGlobalState(R.clippingPlanes,st),et&&Tt.viewport(rt.copy(et)),nt.length>0&&qi(nt,W,st),Ct.length>0&&qi(Ct,W,st),Gt.length>0&&qi(Gt,W,st),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Xi(E,W,st,et){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[et.id]===void 0){let Yt=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[et.id]=new An(1,1,{generateMipmaps:!0,type:Yt?li:On,minFilter:Gi,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Ct=M.state.transmissionRenderTarget[et.id],Gt=et.viewport||rt;Ct.setSize(Gt.z*R.transmissionResolutionScale,Gt.w*R.transmissionResolutionScale);let Rt=R.getRenderTarget(),Nt=R.getActiveCubeFace(),Kt=R.getActiveMipmapLevel();R.setRenderTarget(Ct),R.getClearColor(Q),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),Ee&&Vt.render(st);let ee=R.toneMapping;R.toneMapping=bi;let me=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),M.setupLightsView(et),Fe===!0&&ht.setGlobalState(R.clippingPlanes,et),qi(E,st,et),ce.updateMultisampleRenderTarget(Ct),ce.updateRenderTargetMipmap(Ct),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ge=0,He=W.length;ge<He;ge++){let Pe=W[ge],{object:Re,geometry:cn,material:Wt,group:hn}=Pe;if(Wt.side===rn&&Re.layers.test(et.layers)){let Ae=Wt.side;Wt.side=pn,Wt.needsUpdate=!0,Vn(Re,st,et,cn,Wt,hn),Wt.side=Ae,Wt.needsUpdate=!0,Yt=!0}}Yt===!0&&(ce.updateMultisampleRenderTarget(Ct),ce.updateRenderTargetMipmap(Ct))}R.setRenderTarget(Rt,Nt,Kt),R.setClearColor(Q,lt),me!==void 0&&(et.viewport=me),R.toneMapping=ee}function qi(E,W,st){let et=W.isScene===!0?W.overrideMaterial:null;for(let nt=0,Ct=E.length;nt<Ct;nt++){let Gt=E[nt],{object:Rt,geometry:Nt,group:Kt}=Gt,ee=Gt.material;ee.allowOverride===!0&&et!==null&&(ee=et),Rt.layers.test(st.layers)&&Vn(Rt,W,st,Nt,ee,Kt)}}function Vn(E,W,st,et,nt,Ct){O!==null&&nt.isNodeMaterial&&O.setObject(E,nt),E.onBeforeRender(R,W,st,et,nt,Ct),E.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),nt.onBeforeRender(R,W,st,et,E,Ct),nt.transparent===!0&&nt.side===rn&&nt.forceSinglePass===!1?(nt.side=pn,nt.needsUpdate=!0,R.renderBufferDirect(st,W,et,nt,E,Ct),nt.side=Si,nt.needsUpdate=!0,R.renderBufferDirect(st,W,et,nt,E,Ct),nt.side=rn):R.renderBufferDirect(st,W,et,nt,E,Ct),E.onAfterRender(R,W,st,et,nt,Ct)}function Hn(E){let W=0;for(let st of E)st.texture!==null&&W++;return W}function Kn(E,W,st){W.isScene!==!0&&(W=gn);let et=ie.get(E),nt=M.state.lights,Ct=M.state.shadowsArray,Gt=nt.state.version,Rt=ut.getParameters(E,nt.state,Ct,W,st,M.state.lightProbeGridArray),Nt=ut.getProgramCacheKey(Rt),Kt=et.programs;et.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?W.environment:null,et.fog=W.fog;let ee=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;et.envMap=F.get(E.envMap||et.environment,ee),et.envMapRotation=et.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",te),Kt=new Map,et.programs=Kt,et.programVariants=new Map);let me=Kt.get(Nt);if(me!==void 0){if(et.currentProgram===me&&et.lightsStateVersion===Gt)return fi(E,Rt),me}else Rt.uniforms=ut.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,st,Rt),E.onBeforeCompile(Rt,R),me=ut.acquireProgram(Rt,Nt),Kt.set(Nt,me),et.uniforms=Rt.uniforms;let Yt=et.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Yt.clippingPlanes=ht.uniform),fi(E,Rt),et.needsLights=ms(E),et.lightsStateVersion=Gt,et.needsLights&&(Yt.ambientLightColor.value=nt.state.ambient,Yt.sunLights.value=nt.state.sun,Yt.sunLightShadows.value=nt.state.sunShadow,Yt.directionalLights.value=nt.state.directional,Yt.directionalLightShadows.value=nt.state.directionalShadow,Yt.spotLights.value=nt.state.spot,Yt.spotLightShadows.value=nt.state.spotShadow,Yt.rectAreaLights.value=nt.state.rectArea,Yt.ltc_1.value=nt.state.rectAreaLTC1,Yt.ltc_2.value=nt.state.rectAreaLTC2,Yt.pointLights.value=nt.state.point,Yt.pointLightShadows.value=nt.state.pointShadow,Yt.hemisphereLights.value=nt.state.hemi,Yt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Yt.sunShadowCascade.value=nt.state.sunShadowCascade,Yt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Yt.spotLightMatrix.value=nt.state.spotLightMatrix,Yt.spotLightMap.value=nt.state.spotLightMap,Yt.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=Hn(M.state.lightProbeGridArray),et.currentProgram=me,et.uniformsList=null,me}function Cr(E,W,st,et,nt){let Ct=ie.get(E),Gt=Ct.currentProgram.id+","+et+","+nt,Rt=Ct.programVariants.get(Gt);return Rt===void 0?(Rt=Kn(E,W,st),Ct.programVariants.set(Gt,Rt)):(Ct.currentProgram=Rt,Ct.uniformsList=null,Ct.outputColorSpace=et,Ct.toneMapping=nt),Rt}function Pi(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=Sr.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function fi(E,W){let st=ie.get(E);st.outputColorSpace=W.outputColorSpace,st.batching=W.batching,st.batchingColor=W.batchingColor,st.instancing=W.instancing,st.instancingColor=W.instancingColor,st.instancingMorph=W.instancingMorph,st.skinning=W.skinning,st.morphTargets=W.morphTargets,st.morphNormals=W.morphNormals,st.morphColors=W.morphColors,st.morphTargetsCount=W.morphTargetsCount,st.numClippingPlanes=W.numClippingPlanes,st.numIntersection=W.numClipIntersection,st.vertexAlphas=W.vertexAlphas,st.vertexTangents=W.vertexTangents,st.toneMapping=W.toneMapping}function bn(E,W,st,et,nt){W.isScene!==!0&&(W=gn),ce.resetTextureUnits();let Ct=W.fog,Gt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?W.environment:null,Rt=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Se.workingColorSpace,Nt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Kt=F.get(et.envMap||Gt,Nt),ee=et.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,me=!!st.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Yt=!!st.morphAttributes.position,ge=!!st.morphAttributes.normal,He=!!st.morphAttributes.color,Pe=bi;et.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Pe=R.toneMapping);let Re=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,cn=Re!==void 0?Re.length:0,Wt=ie.get(et),hn=M.state.lights;if(Fe===!0&&(Ke===!0||E!==$)){let Ce=E===$&&et.id===H;ht.setState(et,E,Ce)}let Ae=!1,$n=!1;et.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==hn.state.version||nt.isBatchedMesh&&Wt.batching===!1||!nt.isBatchedMesh&&Wt.batching===!0||nt.isBatchedMesh&&Wt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Wt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Wt.instancing===!1||!nt.isInstancedMesh&&Wt.instancing===!0||nt.isSkinnedMesh&&Wt.skinning===!1||!nt.isSkinnedMesh&&Wt.skinning===!0||nt.isInstancedMesh&&Wt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Wt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Wt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Wt.instancingMorph===!1&&nt.morphTexture!==null||Wt.envMap!==Kt||et.fog===!0&&Wt.fog!==Ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ht.numPlanes||Wt.numIntersection!==ht.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==me||Wt.morphTargets!==Yt||Wt.morphNormals!==ge||Wt.morphColors!==He||Wt.morphTargetsCount!==cn||Wt.numLightProbeGrids!==Hn(M.state.lightProbeGridArray)?Ae=!0:(Wt.outputColorSpace!==Rt||Wt.toneMapping!==Pe)&&($n=!0):(Ae=!0,Wt.__version=et.version);let un=Wt.currentProgram;(Ae===!0||$n===!0)&&(un=$n===!0?Cr(et,W,nt,Rt,Pe):Kn(et,W,nt),O&&et.isNodeMaterial&&O.onUpdateProgram(et,un,Wt));let Os=!1,di=!1,jn=!1,ye=un.getUniforms(),Qe=Wt.uniforms;if(Tt.useProgram(un.program)&&(Os=!0,di=!0,jn=!0),et.id!==H&&(H=et.id,di=!0),Os||$!==E){Tt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ye.setValue(Z,"projectionMatrix",E.projectionMatrix),ye.setValue(Z,"viewMatrix",E.matrixWorldInverse);let tn=ye.map.cameraPosition;tn!==void 0&&tn.setValue(Z,Rn.setFromMatrixPosition(E.matrixWorld)),Qt.logarithmicDepthBuffer&&ye.setValue(Z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ye.setValue(Z,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,di=!0,jn=!0)}if(Wt.needsLights&&(hn.state.sunShadowMap.length>0&&ye.setValue(Z,"sunShadowMap",hn.state.sunShadowMap,ce),hn.state.directionalShadowMap.length>0&&ye.setValue(Z,"directionalShadowMap",hn.state.directionalShadowMap,ce),hn.state.spotShadowMap.length>0&&ye.setValue(Z,"spotShadowMap",hn.state.spotShadowMap,ce),hn.state.pointShadowMap.length>0&&ye.setValue(Z,"pointShadowMap",hn.state.pointShadowMap,ce)),nt.isSkinnedMesh){ye.setOptional(Z,nt,"bindMatrix"),ye.setOptional(Z,nt,"bindMatrixInverse");let Ce=nt.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ye.setValue(Z,"boneTexture",Ce.boneTexture,ce))}nt.isBatchedMesh&&(ye.setOptional(Z,nt,"batchingTexture"),ye.setValue(Z,"batchingTexture",nt._matricesTexture,ce),ye.setOptional(Z,nt,"batchingIdTexture"),ye.setValue(Z,"batchingIdTexture",nt._indirectTexture,ce),ye.setOptional(Z,nt,"batchingColorTexture"),nt._colorsTexture!==null&&ye.setValue(Z,"batchingColorTexture",nt._colorsTexture,ce));let Cn=st.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&V.update(nt,st,un),(di||Wt.receiveShadow!==nt.receiveShadow)&&(Wt.receiveShadow=nt.receiveShadow,ye.setValue(Z,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&W.environment!==null&&(Qe.envMapIntensity.value=W.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Av()),di){if(ye.setValue(Z,"toneMappingExposure",R.toneMappingExposure),Wt.needsLights&&Yi(Qe,jn),Ct&&et.fog===!0&&bt.refreshFogUniforms(Qe,Ct),bt.refreshMaterialUniforms(Qe,et,xt,Mt,M.state.transmissionRenderTarget[E.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ce=w,tn=0;for(let Wn of M.state.lightProbeGridArray)Wn.texture!==null&&(Ce.textures[tn]=Wn.texture,Ce.min[tn]=Wn.boundingBox.min,Ce.max[tn]=Wn.boundingBox.max,Ce.resolution[tn]=Wn.resolution,Ce.intensity[tn]=Wn.intensity,tn++);for(let Wn in Ce)Ce[Wn].length=tn;Qe.probesSH.value=Ce.textures,Qe.probesMin.value=Ce.min,Qe.probesMax.value=Ce.max,Qe.probesResolution.value=Ce.resolution,Qe.probesIntensity.value=Ce.intensity}Sr.upload(Z,Pi(Wt),Qe,ce)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Sr.upload(Z,Pi(Wt),Qe,ce),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ye.setValue(Z,"center",nt.center),ye.setValue(Z,"modelViewMatrix",nt.modelViewMatrix),ye.setValue(Z,"normalMatrix",nt.normalMatrix),ye.setValue(Z,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Ce=et.uniformsGroups;for(let tn=0,Wn=Ce.length;tn<Wn;tn++){let Fo=Ce[tn];Lt.update(Fo,un),Lt.bind(Fo,un)}}return un}function Yi(E,W){E.ambientLightColor.needsUpdate=W,E.sunLights.needsUpdate=W,E.sunLightShadows.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function ms(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,W,st){let et=ie.get(E);et.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ie.get(E.texture).__webglTexture=W,ie.get(E.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:st,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){let st=ie.get(E);st.__webglFramebuffer=W,st.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,st=0){G=E,L=W,P=st;let et=null,nt=!1,Ct=!1;if(E){let Rt=ie.get(E);if(Rt.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(Z.FRAMEBUFFER,Rt.__webglFramebuffer),rt.copy(E.viewport),h.copy(E.scissor),Pt=E.scissorTest,Tt.viewport(rt),Tt.scissor(h),Tt.setScissorTest(Pt),H=-1;return}else if(Rt.__webglFramebuffer===void 0)ce.setupRenderTarget(E);else if(Rt.__hasExternalTextures)ce.rebindTextures(E,ie.get(E.texture).__webglTexture,ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ee=E.depthTexture;if(Rt.__boundDepthTexture!==ee){if(ee!==null&&ie.has(ee)&&(E.width!==ee.image.width||E.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(E)}}let Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Ct=!0);let Kt=ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Kt[W])?et=Kt[W][st]:et=Kt[W],nt=!0):E.samples>0&&ce.useMultisampledRTT(E)===!1?et=ie.get(E).__webglMultisampledFramebuffer:Array.isArray(Kt)?et=Kt[st]:et=Kt,rt.copy(E.viewport),h.copy(E.scissor),Pt=E.scissorTest}else rt.copy(Zt).multiplyScalar(xt).round(),h.copy(_e).multiplyScalar(xt).round(),Pt=ve;if(st!==0&&(et=N),Tt.bindFramebuffer(Z.FRAMEBUFFER,et)&&Tt.drawBuffers(E,et),Tt.viewport(rt),Tt.scissor(h),Tt.setScissorTest(Pt),nt){let Rt=ie.get(E.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Rt.__webglTexture,st)}else if(Ct){let Rt=W;for(let Nt=0;Nt<E.textures.length;Nt++){let Kt=ie.get(E.textures[Nt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Nt,Kt.__webglTexture,st,Rt)}}else if(E!==null&&st!==0){let Rt=ie.get(E.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Rt.__webglTexture,st)}H=-1};function gs(E){let W=ie.get(E);return(W.__readFormat!==E.format||W.__readType!==E.type)&&(W.__readFormat=E.format,W.__readType=E.type,W.__formatReadable=Qt.textureFormatReadable(E.format),W.__typeReadable=Qt.textureTypeReadable(E.type)),W}this.readRenderTargetPixels=function(E,W,st,et,nt,Ct,Gt,Rt=0){if(!(E&&E.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Nt=Nt[Gt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Kt=Tt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,Nt);try{let ee=E.textures[Rt],me=ee.format,Yt=ee.type;E.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Rt);let ge=gs(ee);if(ge.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-et&&st>=0&&st<=E.height-nt&&Z.readPixels(W,st,et,nt,St.convert(me),St.convert(Yt),Ct)}finally{Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,W,st,et,nt,Ct,Gt,Rt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Nt=Nt[Gt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(W>=0&&W<=E.width-et&&st>=0&&st<=E.height-nt){let Kt=Tt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,Nt);let ee=E.textures[Rt],me=ee.format,Yt=ee.type;E.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Rt);let ge=gs(ee);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,He),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ct.byteLength,Z.STREAM_READ),Z.readPixels(W,st,et,nt,St.convert(me),St.convert(Yt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,Kt);let Pe=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await ed(Z,Pe,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,He),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ct),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(He),Z.deleteSync(Pe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,W=null,st=0){let et=Math.pow(2,-st),nt=Math.floor(E.image.width*et),Ct=Math.floor(E.image.height*et),Gt=W!==null?W.x:0,Rt=W!==null?W.y:0;ce.setTexture2D(E,0),Tt.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,st,0,0,Gt,Rt,nt,Ct),Tt.unbindTexture()},this.copyTextureToTexture=function(E,W,st=null,et=null,nt=0,Ct=0){let Gt,Rt,Nt,Kt,ee,me,Yt,ge,He,Pe=E.isCompressedTexture?E.mipmaps[Ct]:E.image;if(st!==null)Gt=st.max.x-st.min.x,Rt=st.max.y-st.min.y,Nt=st.isBox3?st.max.z-st.min.z:1,Kt=st.min.x,ee=st.min.y,me=st.isBox3?st.min.z:0;else{let ye=Math.pow(2,-nt);Gt=Math.floor(E.width*ye),Rt=Math.floor(E.height*ye),E.isDataArrayTexture?Nt=Pe.depth:E.isData3DTexture?Nt=Math.floor(Pe.depth*ye):Nt=1,Kt=0,ee=0,me=0}et!==null?(Yt=et.x,ge=et.y,He=et.z):(Yt=0,ge=0,He=0);let Re=St.convert(W.format),cn=St.convert(W.type),Wt;W.isData3DTexture?(ce.setTexture3D(W,0),Wt=Z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ce.setTexture2DArray(W,0),Wt=Z.TEXTURE_2D_ARRAY):(ce.setTexture2D(W,0),Wt=Z.TEXTURE_2D),Tt.activeTexture(Z.TEXTURE0),Tt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,W.flipY),Tt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Tt.pixelStorei(Z.UNPACK_ALIGNMENT,W.unpackAlignment);let hn=Tt.getParameter(Z.UNPACK_ROW_LENGTH),Ae=Tt.getParameter(Z.UNPACK_IMAGE_HEIGHT),$n=Tt.getParameter(Z.UNPACK_SKIP_PIXELS),un=Tt.getParameter(Z.UNPACK_SKIP_ROWS),Os=Tt.getParameter(Z.UNPACK_SKIP_IMAGES);Tt.pixelStorei(Z.UNPACK_ROW_LENGTH,Pe.width),Tt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pe.height),Tt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Kt),Tt.pixelStorei(Z.UNPACK_SKIP_ROWS,ee),Tt.pixelStorei(Z.UNPACK_SKIP_IMAGES,me);let di=E.isDataArrayTexture||E.isData3DTexture,jn=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let ye=ie.get(E),Qe=ie.get(W),Cn=ie.get(ye.__renderTarget),Ce=ie.get(Qe.__renderTarget);Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Tt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let tn=0;tn<Nt;tn++)di&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ie.get(E).__webglTexture,nt,me+tn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ie.get(W).__webglTexture,Ct,He+tn)),Z.blitFramebuffer(Kt,ee,Kt+Gt,ee+Rt,Yt,ge,Yt+Gt,ge+Rt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(nt!==0||E.isRenderTargetTexture||ie.has(E)){let ye=ie.get(E),Qe=ie.get(W);Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,D),Tt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,z);for(let Cn=0;Cn<Nt;Cn++)di?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ye.__webglTexture,nt,me+Cn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ye.__webglTexture,nt),jn?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qe.__webglTexture,Ct,He+Cn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Qe.__webglTexture,Ct),nt!==0?Z.blitFramebuffer(Kt,ee,Kt+Gt,ee+Rt,Yt,ge,Yt+Gt,ge+Rt,Z.COLOR_BUFFER_BIT,Z.NEAREST):jn?Z.copyTexSubImage3D(Wt,Ct,Yt,ge,He+Cn,Kt,ee,Gt,Rt):Z.copyTexSubImage2D(Wt,Ct,Yt,ge,Kt,ee,Gt,Rt);Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else jn?E.isDataTexture||E.isData3DTexture?Z.texSubImage3D(Wt,Ct,Yt,ge,He,Gt,Rt,Nt,Re,cn,Pe.data):W.isCompressedArrayTexture?Z.compressedTexSubImage3D(Wt,Ct,Yt,ge,He,Pe.width,Pe.height,Nt,Re,Pe.data):Z.texSubImage3D(Wt,Ct,Yt,ge,He,Gt,Rt,Nt,Re,cn,Pe):E.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ct,Yt,ge,Gt,Rt,Re,cn,Pe.data):E.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ct,Yt,ge,Pe.width,Pe.height,Re,Pe.data):Z.texSubImage2D(Z.TEXTURE_2D,Ct,Yt,ge,Gt,Rt,Re,cn,Pe);Tt.pixelStorei(Z.UNPACK_ROW_LENGTH,hn),Tt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ae),Tt.pixelStorei(Z.UNPACK_SKIP_PIXELS,$n),Tt.pixelStorei(Z.UNPACK_SKIP_ROWS,un),Tt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Os),Ct===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Z.generateMipmap(Wt),Tt.unbindTexture()},this.initRenderTarget=function(E){ie.get(E).__webglFramebuffer===void 0&&ce.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ce.setTextureCube(E,0):E.isData3DTexture?ce.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ce.setTexture2DArray(E,0):ce.setTexture2D(E,0),Tt.unbindTexture()},this.resetState=function(){L=0,P=0,G=null,Tt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Hi=Math.PI*2,ae=500,en=60,mn=12,cs=Math.ceil((ae+en*2)/mn),rc=ae+en*2,sc=(()=>{let i=Math.hypot(-.5,.74,.58);return{x:-.5/i,y:.74/i,z:.58/i}})(),oc=-sc.x/sc.y,ac=sc.z/sc.y,Jt=(i,t,e)=>Math.max(t,Math.min(e,i)),Us=(i,t,e=0,n=0)=>{let s=[],r=0,o=0;for(;t+1<i.length;t+=2)r+=i[t],o+=i[t+1],s.push([r/10+e,o/10+n]);return s},Je=i=>{let t=parseInt(i.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]};function hs(i){let t=0,e=[0];for(let n=1;n<i.length;n++)t+=Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1]),e.push(t);return e}function Ci(i,t,e){let n=1,s=i.length-1;for(;n<s;){let f=n+s>>1;t[f]<e?n=f+1:s=f}let r=n,o=t[r]-t[r-1]||1,a=(e-t[r-1])/o,l=i[r-1],c=i[r];return[l[0]+(c[0]-l[0])*a,l[1]+(c[1]-l[1])*a,(c[0]-l[0])/o,(c[1]-l[1])/o]}function Lo(i,t){let e=1e9;for(let n=1;n<t.length;n++){let s=t[n-1][0],r=t[n-1][1],o=t[n][0]-s,a=t[n][1]-r,l=o*o+a*a||1,c=Jt(((i[0]-s)*o+(i[1]-r)*a)/l,0,1),f=Math.hypot(s+o*c-i[0],r+a*c-i[1]);f<e&&(e=f)}return e}function us(i,t){let e=hs(i),n=e[e.length-1],s=Math.max(1,Math.round(n/t)),r=[];for(let o=0;o<=s;o++){let a=Ci(i,e,n*o/s);r.push([a[0],a[1],n*o/s])}return r}function Do(i,t){return i.map((e,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],o=Math.hypot(r[0]-s[0],r[1]-s[1])||1;return[e[0]-(r[1]-s[1])/o*t,e[1]+(r[0]-s[0])/o*t,e[2]||0]})}var Tr=(i,t,e,n)=>t>i[0]-n&&t<i[2]+n&&e>i[1]-n&&e<i[3]+n,lc=i=>{let t=[1e9,1e9,-1e9,-1e9];for(let e of i)t[0]=Math.min(t[0],e[0]),t[1]=Math.min(t[1],e[1]),t[2]=Math.max(t[2],e[0]),t[3]=Math.max(t[3],e[1]);return t},Ev={c:1,cc:1},Ei=class{constructor(t){this.sz=t,this.d={};for(let e in t)this.d[e]=[];this.i=[],this.n=0}v(t){for(let e in this.sz){let n=t[e];if(this.sz[e]===1)this.d[e].push(n);else for(let s=0;s<this.sz[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}out(){let t={n:this.n,at:{}};for(let e in this.sz){let n=this.d[e];if(Ev[e]){let s=this.sz[e],r=new Uint8Array(this.n*4);for(let o=0;o<this.n;o++)for(let a=0;a<s;a++)r[o*4+a]=Math.round(Jt(n[o*s+a],0,1)*255);t.at[e]=[r,4,1]}else t.at[e]=[new Float32Array(n),this.sz[e],0]}return t.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),t}};function Zn(i,t,e,n,s,r,o,a,l,c=0){let f=Math.cos(s),v=Math.sin(s),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(u=>[t+f*u[0]*r/2-v*u[1]*o/2,e+v*u[0]*r/2+f*u[1]*o/2]);for(let u=0;u<4;u++){let g=d[u],S=d[(u+1)%4],x=Math.hypot(S[0]-g[0],S[1]-g[1]),p=[(S[1]-g[1])/x,0,(S[0]-g[0])/x],y=[[g,n],[S,n],[S,n+a],[g,n+a]].map(A=>i.v({position:[A[0][0],A[1],-A[0][1]],normal:p,c:l,e:c}));i.quad(...y)}i.quad(...d.map(u=>i.v({position:[u[0],n+a,-u[1]],normal:[0,1,0],c:l,e:c})))}var Cv=new Y(-.5,.74,.58).normalize(),Te={uN:{value:0},uSun:{value:Cv},uFog:{value:new de("#dfe8ec")},uFogR:{value:new zt(240,620)},uCar:{value:new Y},uDir:{value:new zt(1,0)},uTime:{value:0},uBrake:{value:0},uSpot:{value:new Ue(0,0,10,1)},uPho:{value:0},uLow:{value:0},uPh:{value:null},uPf:{value:null},uPm:{value:new Ue},uPn:{value:new Ue},uPc:{value:new Ue(0,0,1,1)},uCut:{value:0}},Wi=`
precision highp float;
uniform float uN; uniform vec3 uSun; uniform vec3 uFog; uniform vec2 uFogR; uniform vec3 uCar; uniform vec2 uDir; uniform float uTime; uniform float uBrake; uniform float uCut; uniform vec4 uSpot;
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float beamC(vec3 w){ vec2 v=w.xz-uCar.xz; float l=length(v); float c=dot(v,uDir)/max(l,.01); return uN*smoothstep(.80,.97,c)*smoothstep(46.,5.,l)*smoothstep(1.2,3.5,l)*smoothstep(7.,1.,w.y-uCar.y)*smoothstep(-3.,-1.4,w.y-uCar.y); }
float beam(vec3 w){ if(uSpot.w<0.) return beamC(w); float l=length(w.xz-uSpot.xy); return uN*uSpot.w*smoothstep(uSpot.z,uSpot.z*.55,l)*step(w.y,uCar.y+1.); }
vec3 light(vec3 c, vec3 w){ vec3 n=c*vec3(.17,.20,.30); return mix(c,n,uN)+c*vec3(1.,.93,.78)*beam(w)*.95; }
void cut(vec3 w){ if(uCut<.5) return; vec3 a=uCar+vec3(0.,1.,0.)-cameraPosition; float L=length(a); a/=L; vec3 v=w-cameraPosition; float t=dot(v,a); if(t>L-1.5) return; float d=length(v-a*t); float k=1.-smoothstep(4.,9.,d); if(k>.98||k>h21(floor(gl_FragCoord.xy))*.999+.001) discard; }
vec3 fog(vec3 c, vec3 w){ float d=distance(w,cameraPosition); float f=smoothstep(uFogR.x,uFogR.y,d); return mix(c,uFog,f); }
`,iu=`uniform sampler2D uPh; uniform sampler2D uPf; uniform vec4 uPm; uniform vec4 uPn; uniform vec4 uPc; uniform float uPho; uniform float uLow;
vec4 phN(vec2 q){ vec4 t=texture2D(uPh,vec2(q.x*uPm.x+uPm.y,q.y*uPm.z+uPm.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.z*.84,uPc.z*.97,distance(q,uPc.xy)))); }
vec4 phF(vec2 q){ vec4 t=texture2D(uPf,vec2(q.x*uPn.x+uPn.y,q.y*uPn.z+uPn.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.w*.86,uPc.w*.98,distance(q,uPc.xy)))); }
`,Hd=new Ze({uniforms:Te,side:Si,vertexShader:`
  attribute vec2 a; attribute vec4 w; attribute vec3 c; attribute vec2 n2;
  varying vec2 vA; flat varying vec4 vW; varying vec3 vC; varying vec3 vP; varying float vS;
  uniform vec3 uSun;
  void main(){ vA=a; vW=w; vC=c; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz;
    float d=n2.x*uSun.x+n2.y*uSun.z; vS=.74+.34*max(d,0.)+.10*min(d,0.); gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Wi+`
  varying vec2 vA; flat varying vec4 vW; varying vec3 vC; varying vec3 vP; varying float vS;
  // \u5E97\u306E\u30AC\u30E9\u30B9\u306E\u4E2D\uFF1A\u68DA\u3068\u3001\u5965\u306E\u660E\u304B\u308A\u3002\u3068\u304D\u3069\u304D\u9589\u307E\u3063\u305F\u30B7\u30E3\u30C3\u30BF\u30FC
  vec3 shopf(float x,float y,float r){ if(r<.16) return vec3(.74,.75,.74)*(.92+.08*step(.5,fract(y*6.)));
    vec3 a=mix(vec3(.52,.60,.65),vec3(.90,.83,.68),.35+.5*fract(r*7.)); float sh=step(.86,fract(y*1.35+r))*step(y,1.9); a*=1.-.28*sh; a*=mix(.78,1.08,smoothstep(.1,2.4,y)); return a*(1.-.25*step(y,.42)); }
  void main(){ cut(vP);
    float L=vW.x, H=vW.y, k=floor(vW.z+.5), sd=vW.w;
    float fh=H<6.?2.7:2.95, fl=floor(vA.y/fh), fv=vA.y/fh-fl, top=step((fl+1.)*fh-.35,H);
    vec3 col=vC; float lum=vS*mix(.80,1.,smoothstep(0.,3.,vA.y));
    vec3 em=vec3(0.);
    float cw= k<.5?3.6 : k<1.5?2.7 : k<2.5?3.4 : k<3.5?2.2 : 5.;
    float n=max(1.,floor(L/cw)); float u=vA.x/L*n; float cu=floor(u), fu=u-cu; float id=h21(vec2(cu+sd*91.,fl+sd*37.));
    vec2 fw=vec2(fwidth(vA.x/L*n),fwidth(vA.y/fh)); float far=smoothstep(.12,.45,max(fw.x,fw.y));
    vec2 aa=max(fw,vec2(.004));
    #define BOX(x,a1,b1,s) (smoothstep(a1-s,a1+s,x)*(1.-smoothstep(b1-s,b1+s,x)))
    float win=0., cov=0.; vec3 glass=mix(vec3(.30,.36,.42),vec3(.58,.67,.73),h11(id*77.)*.55+.18*fv);
    float ok=step(1.6,L)*top;
    if(k<.5){ float p=step(id,.42); win=BOX(fu,.34,.62,aa.x)*BOX(fv,.44,.78,aa.y)*p*ok; cov=.045; }
    else if(k<1.5){ float p=step(id,.86); float g=step(fl,.5); win=BOX(fu,.18,.80,aa.x)*BOX(fv,mix(.34,.06,g*step(id,.35)),.80,aa.y)*p*ok; cov=.26; }
    else if(k<2.5){ // \u96C6\u5408\u4F4F\u5B85\uFF1A\u624B\u3059\u308A\u3068\u3001\u5965\u307E\u3063\u305F\u6383\u304D\u51FA\u3057\u7A93
      float rail=1.-smoothstep(.36-aa.y,.36+aa.y,fv); float rec=BOX(fu,.05,.95,aa.x)*BOX(fv,.38,.90,aa.y)*ok*step(.5,fl);
      col=mix(col,col*1.06,rail*(1.-far)); win=rec*BOX(fu,.12,.88,aa.x)*BOX(fv,.38,.84,aa.y); cov=.34; lum*=mix(1.,.80,rec*(1.-far)); }
    else if(k<3.5){ win=BOX(fu,.07,.93,aa.x)*BOX(fv,.28,.80,aa.y)*ok; cov=.42; }
    else { win=BOX(fu,.05,.95,aa.x)*BOX(fv,.45,.72,aa.y)*ok*step(id,.8); cov=.2; }
    float w=mix(win,cov*ok,far);
    // 1\u968E\u304C\u5E97\uFF1A\u5927\u304D\u3044\u30AC\u30E9\u30B9\u3068\u3001\u4E0A\u306E\u770B\u677F\u306E\u5E2F
    float shop=step(9.5,vW.z);
    if(shop>.5){ k-=10.; }
    vec3 c=mix(col,glass,w);
    float lit=step(id,.46)*win*(1.-far)+far*w*.30; em+=vec3(1.,.80,.48)*lit*(.55+.45*h11(id*13.));
    if(shop>.5 && vA.y<3.7 && H>3.2){
      float sn=max(1.,floor(L/3.)); float su=vA.x/L*sn; float sf=fract(su); float s1=fwidth(su)+.004;
      float g=BOX(sf,.05,.95,s1)*BOX(vA.y,.12,2.62,.03); float band=BOX(vA.y,2.82,3.55,.03);
      float hu=h11(sd*17.+floor(L)); vec3 bc=hu<.16?vec3(.72,.20,.16):hu<.30?vec3(.16,.36,.27):hu<.44?vec3(.17,.29,.46):hu<.58?vec3(.86,.83,.76):hu<.72?vec3(.80,.47,.17):hu<.86?vec3(.36,.26,.21):vec3(.24,.27,.30);
      c=mix(col*.94,shopf(sf,vA.y,h21(vec2(floor(su),sd*9.))),g); c=mix(c,mix(bc,vec3(.86),.22),band); em=vec3(1.,.86,.62)*g*.85+bc*band*.7; lum=mix(lum,max(lum,.82),max(g,band)); }
    c*=lum; c*=1.-.05*step(H-.4,vA.y);
    c=light(c,vP)+em*uN;
    gl_FragColor=vec4(fog(c,vP),1.);
  }`}),Wd=new Ze({uniforms:Te,depthTest:!1,depthWrite:!1,side:rn,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Wi+iu+`varying vec3 vP;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), nr=smoothstep(60.,8.,d); vec3 c=vec3(.812,.796,.749); c*=.95+.10*vn(q*.35); c*=1.-.06*nr*vn(q*3.);
    vec4 f=phF(q), n=phN(q); c=mix(c,f.rgb,f.a); c=mix(c,n.rgb,n.a); gl_FragColor=vec4(fog(light(c,vP),vP),1.); }`}),Xd=new Ze({uniforms:Te,depthTest:!1,depthWrite:!1,side:rn,transparent:!1,blending:_o,blendSrc:_r,blendDst:vr,blendSrcAlpha:vo,blendDstAlpha:yo,vertexShader:`attribute vec3 c; attribute float t; attribute float k; varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
  void main(){ vC=c; vT=t; vK=k; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Wi+iu+`varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz; float a=1.;
    if(uPho>.01&&(vK<.5||vK>1.5)){ float v=max(phN(q).a,phF(q).a); a=vK<.5?mix(1.,uLow*(1.-smoothstep(28.,72.,d)),v):1.-v; if(a<.004) discard; }
    if(vT<.5){ c*=.95+.10*vn(q*.35); c*=1.-.06*nr*vn(q*3.); }
    else if(vT<1.5){ c*=.96+.08*vn(q*.22); c*=1.+nr*(.07*(h21(floor(q*34.))-.5)); }  // \u30A2\u30B9\u30D5\u30A1\u30EB\u30C8
    else if(vT<2.5){ float n=vn(q*.18); c=mix(c,c*vec3(1.10,1.02,.84),smoothstep(.45,.75,n)); c*=.92+.16*vn(q*1.7); } // \u8349\u5730
    else if(vT<3.5){ vec2 g=abs(fract(q*vec2(1.,1.)/ .6)-.5); float l=smoothstep(.47,.5,max(g.x,g.y)); c*=1.-.10*l*nr; }  // \u6B69\u9053\u306E\u6577\u77F3
    else if(vT<4.5){ c*=.85+.3*h21(floor(q*7.))*nr+.15*(1.-nr); }                       // \u7802\u5229
    else if(vT>5.5){ c*=.94+.12*vn(q*.12+uTime*.05); }                                   // \u6C34
    c=light(c,vP); gl_FragColor=vec4(fog(c,vP),a); }`}),qd=new Ze({uniforms:Te,side:rn,vertexShader:`attribute vec3 c; attribute float t; attribute float sh; varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vC=c; vT=t; vH=sh; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Wi+`varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz;
    if(vT<1.5){ c*=.96+.08*vn(q*.22); c*=1.+nr*(.07*(h21(floor(q*34.))-.5)); }
    c=light(c,vP); c=mix(c,vec3(.10,.14,.24),.38*(1.-uN)*smoothstep(.3,.7,vH)); gl_FragColor=vec4(fog(c,vP),1.); }`}),No=new Ze({uniforms:Te,depthTest:!1,depthWrite:!1,transparent:!1,blending:_o,blendSrc:_r,blendDst:vr,blendSrcAlpha:vo,blendDstAlpha:yo,side:rn,stencilWrite:!0,stencilRef:1,stencilFunc:517,stencilZPass:7681,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Wi+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); float a=.38*(1.-uN)*(1.-smoothstep(uFogR.x*.6,uFogR.y*.8,d)); gl_FragColor=vec4(.10,.14,.24,a); }"});function hi(i){return new Ze(Object.assign({uniforms:Te,side:rn,defines:{},vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying vec3 vL;
    uniform vec3 uSun;
    void main(){ mat4 m=modelMatrix; vC=c;
      #ifdef USE_INSTANCING
        m=m*instanceMatrix;
      #endif
      #ifdef USE_INSTANCING_COLOR
        if(c.r>.989&&c.g<.012&&c.b>.989) vC=instanceColor; else vC=c;
      #endif
      vE=e; vL=position; vec3 n=normalize(mat3(m)*normal); float d=dot(n,uSun); vS=.66+.30*max(d,0.)+.14*n.y+.06*min(d,0.);
      vec4 p=m*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Wi+`varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying vec3 vL;
    void main(){ vec3 b=vC*min(vS,1.12); vec3 c=light(b,vP);
      #ifdef CAR
        c=mix(b,b*vec3(.46,.48,.58),uN);
      #endif
      float e=min(vE,1.)*uN*(vE>1.5?0.:1.); if(vE>1.5) e=max(uBrake,.55*uN);
      c=mix(c,vC*1.12,e); gl_FragColor=vec4(fog(c,vP),1.); }`},i||{}))}var Yd=new Ze({uniforms:Te,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Wi+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); gl_FragColor=vec4(mix(vec3(.16,.17,.19),vec3(.02),uN),.62*(1.-smoothstep(50.,130.,d))); }"}),Zd=new Ze({uniforms:Te,side:pn,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p; }",fragmentShader:Wi+`varying vec3 vD; void main(){ vec3 d=normalize(vD); float h=clamp(d.y,0.,1.);
    vec3 day=mix(uFog,vec3(.42,.65,.86),pow(h,.55)); vec2 q=d.xz/(d.y+.18); float cl=vn(q*1.6)*.6+vn(q*3.7+7.)*.3+vn(q*8.)*.1; day=mix(day,vec3(1.),smoothstep(.52,.78,cl)*smoothstep(.02,.25,h)*.75);
    vec3 ngt=mix(uFog,vec3(.03,.045,.10),pow(h,.5)); float st=step(.9975,h21(floor(d.xz/(d.y+.3)*190.)))*smoothstep(.08,.4,h); ngt+=st*.55;
    gl_FragColor=vec4(mix(day,ngt,uN),1.); }`}),Jd=new Ze({uniforms:Te,side:rn,vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying float vY; uniform vec3 uSun;
  void main(){ vC=c; vE=e; vY=normal.y; vS=.66+.30*max(dot(normal,uSun),0.)+.14*normal.y; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Wi+iu+`varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying float vY;
  void main(){ vec4 n=uPho>.01?phN(vP.xz):vec4(0.); if(vE>.0001&&vE<.001&&n.a>.5) discard; cut(vP); vec3 b=vC*min(vS,1.12); vec3 c=light(vY>.3?mix(b,n.rgb,n.a):b,vP); float e=vE>.01?min(vE,1.)*uN:0.; gl_FragColor=vec4(fog(mix(c,vC*1.12,e),vP),1.); }`});function ue(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Float32Array(n),o=typeof t=="string"?Je(t):t;for(let a=0;a<n;a++)s.set(o,a*3),r[a]=e||0;return i.setAttribute("c",new We(s,3)),i.setAttribute("e",new We(r,1)),i.deleteAttribute("uv"),i}function Jn(i){let t={position:[],normal:[],c:[],e:[]},e=[],n=0;for(let r of i){for(let a in t){let l=r.attributes[a].array;for(let c=0;c<l.length;c++)t[a].push(l[c])}let o=r.attributes.position.count;if(r.index)for(let a of r.index.array)e.push(a+n);else for(let a=0;a<o;a++)e.push(a+n);n+=o}let s=new Ge;for(let r in t)s.setAttribute(r,new We(new Float32Array(t[r]),r==="e"?1:3));return s.setIndex(e),s}var su=[1,0,1],Rv="#a3a29c",Kd=()=>Jn([ue(new En(.018,.028,.45,5).translate(0,.22,0),"#6b5a48"),ue(new Ps(.3,1).scale(1,.95,1).translate(.02,.66,0),su),ue(new Ps(.22,1).translate(-.14,.5,.1),su),ue(new Ps(.2,1).translate(.16,.52,-.08),su)]),$d=()=>Jn([ue(new En(.11,.16,9.2,7).translate(0,4.6,0),Rv),ue(new we(.1,.1,1.7).translate(0,8.7,0),"#7d8186"),ue(new we(.1,.1,1.3).translate(0,7.9,0),"#7d8186"),ue(new En(.24,.24,.75,8).translate(.38,7.1,0),"#8d9396"),ue(new we(.19,1.5,.36).translate(0,2.4,0),"#d8d3c4")]);var Fs=256,cc=35.75,ru=139.706,ou=Math.cos(cc*Math.PI/180)*111319.49,au=110940,jd=i=>cc+i/au,Qd=i=>ru+i/ou,lu=(i,t)=>[(t-ru)*ou,(i-cc)*au],ds=(i,t=18)=>(ru+i/ou+180)/360*2**t,fs=(i,t=18)=>(1-Math.asinh(Math.tan((cc+i/au)*Math.PI/180))/Math.PI)/2*2**t,Pv="https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/",Ar=(i,t)=>(i%t+t)%t;function cu(i,t,e,n,s,r){let o=1/Math.abs(fs(1,t)-fs(0,t)),a=null,l=new As,c=new pr(-1,1,1,-1,0,1),f=new oi({depthTest:!1,depthWrite:!1}),v=new fe(new zi(2,2),f);v.frustumCulled=!1,l.add(v);let d=new Array(e*e).fill(null),u=[],g=[],S=new Map,x=0,p=0,y=0,A=0,w=()=>{if(a)return!0;if(i.capabilities.maxTextureSize<e*Fs)return!1;a=new An(e*Fs,e*Fs,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:Gi,magFilter:fn,wrapS:ws,wrapT:ws,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())});let U=i.getRenderTarget();return i.setRenderTarget(a),i.setClearColor(0,0),i.clear(),i.setRenderTarget(U),s.value=a.texture,!0};function I(U){let R=(ds(500,t)-ds(-500,t))/1e3,B=(fs(U-400,t)-fs(U+400,t))/800,O=ds(0,t)/e,N=fs(U,t)+B*U,D=-N/e;r.value.set(R/e,O-Math.floor(O),-B/e,D-Math.floor(D))}function M(U,R,B){let O=ds(U,t),N=fs(R,t),D=Math.min(B/o,e/2-1),z=[];for(let L=Math.floor(O-D);L<=Math.floor(O+D);L++)for(let P=Math.floor(N-D);P<=Math.floor(N+D);P++){let G=d[Ar(P,e)*e+Ar(L,e)],H=L+"/"+P;(!G||G.id!==H)&&(S.get(H)||0)<3&&z.push([Math.hypot(L+.5-O,P+.5-N),L,P,H])}z.sort((L,P)=>L[0]-P[0]),A=z.length+x;for(let[,L,P,G]of z){if(x>=n)break;let H={id:G},$=Ar(P,e)*e+Ar(L,e);d[$]&&g.push([L,P]),d[$]=H,x++;let rt=new Image;rt.crossOrigin="anonymous",rt.decoding="async",rt.onload=()=>{x--,S.delete(G),d[$]===H&&u.push([rt,L,P,H,$])},rt.onerror=()=>{x--,y++,S.set(G,(S.get(G)||0)+1),d[$]===H&&(d[$]=null)},rt.src=Pv+t+"/"+L+"/"+P+".jpg"}}let m=()=>{S.clear(),y=0};function b(U){if(!u.length&&!g.length)return!1;let R=i.getRenderTarget(),B=i.autoClear,O=[];i.autoClear=!1;let N=(D,z)=>{a.viewport.set(Ar(D,e)*Fs,Ar(-z-1,e)*Fs,Fs,Fs),a.scissor.copy(a.viewport),a.scissorTest=!0};for(;u.length&&O.length<U;){let D=u.shift();d[D[4]]===D[3]&&O.push(D)}if(g.length){i.setClearColor(0,0);for(let[D,z]of g.splice(0))N(D,z),i.setRenderTarget(a),i.clear(!0,!1,!1)}return O.forEach(([D,z,L],P)=>{let G=new Mn(D);G.generateMipmaps=!1,G.minFilter=G.magFilter=fn,G.needsUpdate=!0,f.map=G,f.needsUpdate=!0,N(z,L),a.texture.generateMipmaps=P===O.length-1,i.setRenderTarget(a),i.render(l,c),G.dispose(),p++}),a.texture.generateMipmaps=!0,i.setRenderTarget(R),i.autoClear=B,!0}return{start:w,pos:I,near:M,flush:b,retry:m,m1:o,R:(e/2-1)*o,left:()=>A,count:()=>[p,y]}}var tp=`(()=>{function Kt(t,e,n=2){let o=e&&e.length,r=o?e[0]*n:t.length,c=nn(t,0,r,n,!0),f=[];if(!c||c.next===c.prev)return f;let i,p,h;if(o&&(c=En(t,e,c,n)),t.length>80*n){i=t[0],p=t[1];let a=i,u=p;for(let g=n;g<r;g+=n){let v=t[g],m=t[g+1];v<i&&(i=v),m<p&&(p=m),v>a&&(a=v),m>u&&(u=m)}h=Math.max(a-i,u-p),h=h!==0?32767/h:0}return Mt(c,f,n,i,p,h,0),f}function nn(t,e,n,o,r){let c;if(r===Kn(t,e,n,o)>0)for(let f=e;f<n;f+=o)c=tn(f/o|0,t[f],t[f+1],c);else for(let f=n-o;f>=e;f-=o)c=tn(f/o|0,t[f],t[f+1],c);return c&&lt(c,c.next)&&(gt(c),c=c.next),c}function ot(t,e){if(!t)return t;e||(e=t);let n=t,o;do if(o=!1,!n.steiner&&(lt(n,n.next)||G(n.prev,n,n.next)===0)){if(gt(n),n=e=n.prev,n===n.next)break;o=!0}else n=n.next;while(o||n!==e);return e}function Mt(t,e,n,o,r,c,f){if(!t)return;!f&&c&&Gn(t,o,r,c);let i=t;for(;t.prev!==t.next;){let p=t.prev,h=t.next;if(c?Hn(t,o,r,c):kn(t)){e.push(p.i,t.i,h.i),gt(t),t=h.next,i=h.next;continue}if(t=h,t===i){f?f===1?(t=Ln(ot(t),e),Mt(t,e,n,o,r,c,2)):f===2&&Tn(t,e,n,o,r,c):Mt(ot(t),e,n,o,r,c,1);break}}}function kn(t){let e=t.prev,n=t,o=t.next;if(G(e,n,o)>=0)return!1;let r=e.x,c=n.x,f=o.x,i=e.y,p=n.y,h=o.y,a=Math.min(r,c,f),u=Math.min(i,p,h),g=Math.max(r,c,f),v=Math.max(i,p,h),m=o.next;for(;m!==e;){if(m.x>=a&&m.x<=g&&m.y>=u&&m.y<=v&&pt(r,i,c,p,f,h,m.x,m.y)&&G(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hn(t,e,n,o){let r=t.prev,c=t,f=t.next;if(G(r,c,f)>=0)return!1;let i=r.x,p=c.x,h=f.x,a=r.y,u=c.y,g=f.y,v=Math.min(i,p,h),m=Math.min(a,u,g),T=Math.max(i,p,h),R=Math.max(a,u,g),z=St(v,m,e,n,o),C=St(T,R,e,n,o),b=t.prevZ,Z=t.nextZ;for(;b&&b.z>=z&&Z&&Z.z<=C;){if(b.x>=v&&b.x<=T&&b.y>=m&&b.y<=R&&b!==r&&b!==f&&pt(i,a,p,u,h,g,b.x,b.y)&&G(b.prev,b,b.next)>=0||(b=b.prevZ,Z.x>=v&&Z.x<=T&&Z.y>=m&&Z.y<=R&&Z!==r&&Z!==f&&pt(i,a,p,u,h,g,Z.x,Z.y)&&G(Z.prev,Z,Z.next)>=0))return!1;Z=Z.nextZ}for(;b&&b.z>=z;){if(b.x>=v&&b.x<=T&&b.y>=m&&b.y<=R&&b!==r&&b!==f&&pt(i,a,p,u,h,g,b.x,b.y)&&G(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;Z&&Z.z<=C;){if(Z.x>=v&&Z.x<=T&&Z.y>=m&&Z.y<=R&&Z!==r&&Z!==f&&pt(i,a,p,u,h,g,Z.x,Z.y)&&G(Z.prev,Z,Z.next)>=0)return!1;Z=Z.nextZ}return!0}function Ln(t,e){let n=t;do{let o=n.prev,r=n.next.next;!lt(o,r)&&on(o,n,n.next,r)&&yt(o,r)&&yt(r,o)&&(e.push(o.i,n.i,r.i),gt(n),gt(n.next),n=t=r),n=n.next}while(n!==t);return ot(n)}function Tn(t,e,n,o,r,c){let f=t;do{let i=f.next.next;for(;i!==f.prev;){if(f.i!==i.i&&Wn(f,i)){let p=rn(f,i);f=ot(f,f.next),p=ot(p,p.next),Mt(f,e,n,o,r,c,0),Mt(p,e,n,o,r,c,0);return}i=i.next}f=f.next}while(f!==t)}function En(t,e,n,o){let r=[];for(let c=0,f=e.length;c<f;c++){let i=e[c]*o,p=c<f-1?e[c+1]*o:t.length,h=nn(t,i,p,o,!1);h===h.next&&(h.steiner=!0),r.push(In(h))}r.sort(Pn);for(let c=0;c<r.length;c++)n=Rn(r[c],n);return n}function Pn(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let o=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=o-r}return n}function Rn(t,e){let n=zn(t,e);if(!n)return e;let o=rn(n,t);return ot(o,o.next),ot(n,n.next)}function zn(t,e){let n=e,o=t.x,r=t.y,c=-1/0,f;if(lt(t,n))return n;do{if(lt(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=o&&u>c&&(c=u,f=n.x<n.next.x?n:n.next,u===o))return f}n=n.next}while(n!==e);if(!f)return null;let i=f,p=f.x,h=f.y,a=1/0;n=f;do{if(o>=n.x&&n.x>=p&&o!==n.x&&en(r<h?o:c,r,p,h,r<h?c:o,r,n.x,n.y)){let u=Math.abs(r-n.y)/(o-n.x);yt(n,t)&&(u<a||u===a&&(n.x>f.x||n.x===f.x&&Un(f,n)))&&(f=n,a=u)}n=n.next}while(n!==i);return f}function Un(t,e){return G(t.prev,t,e.prev)<0&&G(e.next,t,t.next)<0}function Gn(t,e,n,o){let r=t;do r.z===0&&(r.z=St(r.x,r.y,e,n,o)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Cn(r)}function Cn(t){let e,n=1;do{let o=t,r;t=null;let c=null;for(e=0;o;){e++;let f=o,i=0;for(let h=0;h<n&&(i++,f=f.nextZ,!!f);h++);let p=n;for(;i>0||p>0&&f;)i!==0&&(p===0||!f||o.z<=f.z)?(r=o,o=o.nextZ,i--):(r=f,f=f.nextZ,p--),c?c.nextZ=r:t=r,r.prevZ=c,c=r;o=f}c.nextZ=null,n*=2}while(e>1);return t}function St(t,e,n,o,r){return t=(t-n)*r|0,e=(e-o)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function In(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function en(t,e,n,o,r,c,f,i){return(r-f)*(e-i)>=(t-f)*(c-i)&&(t-f)*(o-i)>=(n-f)*(e-i)&&(n-f)*(c-i)>=(r-f)*(o-i)}function pt(t,e,n,o,r,c,f,i){return!(t===f&&e===i)&&en(t,e,n,o,r,c,f,i)}function Wn(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Sn(t,e)&&(yt(t,e)&&yt(e,t)&&jn(t,e)&&(G(t.prev,t,e.prev)||G(t,e.prev,e))||lt(t,e)&&G(t.prev,t,t.next)>0&&G(e.prev,e,e.next)>0)}function G(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function lt(t,e){return t.x===e.x&&t.y===e.y}function on(t,e,n,o){let r=Pt(G(t,e,n)),c=Pt(G(t,e,o)),f=Pt(G(n,o,t)),i=Pt(G(n,o,e));return!!(r!==c&&f!==i||r===0&&Et(t,n,e)||c===0&&Et(t,o,e)||f===0&&Et(n,t,o)||i===0&&Et(n,e,o))}function Et(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Pt(t){return t>0?1:t<0?-1:0}function Sn(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&on(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function yt(t,e){return G(t.prev,t,t.next)<0?G(t,e,t.next)>=0&&G(t,t.prev,e)>=0:G(t,e,t.prev)<0||G(t,t.next,e)<0}function jn(t,e){let n=t,o=!1,r=(t.x+e.x)/2,c=(t.y+e.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&r<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(o=!o),n=n.next;while(n!==t);return o}function rn(t,e){let n=jt(t.i,t.x,t.y),o=jt(e.i,e.x,e.y),r=t.next,c=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,o.next=n,n.prev=o,c.next=o,o.prev=c,o}function tn(t,e,n,o){let r=jt(t,e,n);return o?(r.next=o.next,r.prev=o,o.next.prev=r,o.next=r):(r.prev=r,r.next=r),r}function gt(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function jt(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kn(t,e,n,o){let r=0;for(let c=e,f=n-o;c<n;c+=o)r+=(t[f]-t[c])*(t[c+1]+t[f+1]),f=c;return r}var Ot=Math.PI*2,rt=500,vt=60,mt=12,sn=Math.ceil((rt+vt*2)/mt),ht=rt+vt*2,Rt=(()=>{let t=Math.hypot(-.5,.74,.58);return{x:-.5/t,y:.74/t,z:.58/t}})(),bt=-Rt.x/Rt.y,dt=Rt.z/Rt.y,wt=(t,e,n)=>Math.max(e,Math.min(n,t)),At=(t,e,n=0,o=0)=>{let r=[],c=0,f=0;for(;e+1<t.length;e+=2)c+=t[e],f+=t[e+1],r.push([c/10+n,f/10+o]);return r},U=t=>{let e=parseInt(t.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]};function zt(t){let e=0,n=[0];for(let o=1;o<t.length;o++)e+=Math.hypot(t[o][0]-t[o-1][0],t[o][1]-t[o-1][1]),n.push(e);return n}function ut(t,e,n){let o=1,r=t.length-1;for(;o<r;){let a=o+r>>1;e[a]<n?o=a+1:r=a}let c=o,f=e[c]-e[c-1]||1,i=(n-e[c-1])/f,p=t[c-1],h=t[c];return[p[0]+(h[0]-p[0])*i,p[1]+(h[1]-p[1])*i,(h[0]-p[0])/f,(h[1]-p[1])/f]}var Bt=(t,e)=>t.map((n,o)=>{let r=t[Math.max(0,o-1)],c=t[Math.min(t.length-1,o+1)],f=-(c[1]-r[1]),i=c[0]-r[0],p=Math.hypot(f,i)||1;f/=p,i/=p;let h=1;if(o&&o<t.length-1){let a=Math.hypot(n[0]-r[0],n[1]-r[1])||1,u=(-(n[1]-r[1])*f+(n[0]-r[0])*i)/a;h=1/Math.max(.6,u)}return[n[0]+f*e*h,n[1]+i*e*h]});function Ut(t,e){let n=1e9;for(let o=1;o<e.length;o++){let r=e[o-1][0],c=e[o-1][1],f=e[o][0]-r,i=e[o][1]-c,p=f*f+i*i||1,h=wt(((t[0]-r)*f+(t[1]-c)*i)/p,0,1),a=Math.hypot(r+f*h-t[0],c+i*h-t[1]);a<n&&(n=a)}return n}var Zt=(t,e,n,o)=>e>t[0]-o&&e<t[2]+o&&n>t[1]-o&&n<t[3]+o,cn=t=>{let e=[1e9,1e9,-1e9,-1e9];for(let n of t)e[0]=Math.min(e[0],n[0]),e[1]=Math.min(e[1],n[1]),e[2]=Math.max(e[2],n[0]),e[3]=Math.max(e[3],n[1]);return e},On={c:1,cc:1},q=class{constructor(e){this.sz=e,this.d={};for(let n in e)this.d[n]=[];this.i=[],this.n=0}v(e){for(let n in this.sz){let o=e[n];if(this.sz[n]===1)this.d[n].push(o);else for(let r=0;r<this.sz[n];r++)this.d[n].push(o[r])}return this.n++}tri(e,n,o){this.i.push(e,n,o)}quad(e,n,o,r){this.i.push(e,n,o,e,o,r)}out(){let e={n:this.n,at:{}};for(let n in this.sz){let o=this.d[n];if(On[n]){let r=this.sz[n],c=new Uint8Array(this.n*4);for(let f=0;f<this.n;f++)for(let i=0;i<r;i++)c[f*4+i]=Math.round(wt(o[f*r+i],0,1)*255);e.at[n]=[c,4,1]}else e.at[n]=[new Float32Array(o),this.sz[n],0]}return e.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),e}};function Vt(t,e,n,o,r,c,f,i,p,h=0){let a=Math.cos(r),u=Math.sin(r),g=[[-1,-1],[1,-1],[1,1],[-1,1]].map(v=>[e+a*v[0]*c/2-u*v[1]*f/2,n+u*v[0]*c/2+a*v[1]*f/2]);for(let v=0;v<4;v++){let m=g[v],T=g[(v+1)%4],R=Math.hypot(T[0]-m[0],T[1]-m[1]),z=[(T[1]-m[1])/R,0,(T[0]-m[0])/R],C=[[m,o],[T,o],[T,o+i],[m,o+i]].map(b=>t.v({position:[b[0][0],b[1],-b[0][1]],normal:z,c:p,e:h}));t.quad(...C)}t.quad(...g.map(v=>t.v({position:[v[0],o+i,-v[1]],normal:[0,1,0],c:p,e:h})))}function fn(t,e,n,o,r){let c=new Uint32Array(r*r+1),f=a=>wt(a,0,r-1),i=a=>{let u=a*5;return[f(Math.floor((Math.min(t[u],t[u+2])-n)/mt)),f(Math.floor((Math.max(t[u],t[u+2])-n)/mt)),f(Math.floor((Math.min(t[u+1],t[u+3])-o)/mt)),f(Math.floor((Math.max(t[u+1],t[u+3])-o)/mt))]};for(let a=0;a<e;a++){let u=i(a);for(let g=u[0];g<=u[1];g++)for(let v=u[2];v<=u[3];v++)c[g*r+v+1]++}for(let a=0;a<r*r;a++)c[a+1]+=c[a];let p=c.slice(),h=new Uint32Array(c[r*r]);for(let a=0;a<e;a++){let u=i(a);for(let g=u[0];g<=u[1];g++)for(let v=u[2];v<=u[3];v++)h[p[g*r+v]++]=a}return[c,h]}var Ct=1,Jt=()=>(Ct=Ct*16807%2147483647,Ct/2147483647),Gt=t=>t[Math.floor(Jt()*t.length)],Bn=["#e9e4da","#dcd6c8","#cfc8bb","#f0eee9","#c9bfae","#b9b2a6","#d8cbb5","#a89f94","#e3ddd6","#8f877e","#d3d8d6"].map(U),Vn=["#e8e6e1","#d9d4cb","#c8a98c","#b98c6e","#dcdad6","#a7a39d","#cfc3b2","#e2dccf","#9f7f6a"].map(U),Xn=["#dfe1e2","#cfd2d4","#c9b8a6","#b7bcc0","#e6e0d6"].map(U),Jn=["#dedbd3","#cfccc4","#e6e2d8"].map(U),ln=["#4c5157","#5d5550","#6b4a3f","#3f4a57","#59605a","#7a6a5d","#454545","#51606b","#6d625a"].map(U),hn=["#b9bcbb","#a9adac","#9fb0a6","#c4c3be","#aeb4b0"].map(U),Qt=t=>{let e=[];for(let r of t)e.push(r[0],r[1]);let n=Kt(e,null,2),o=[];for(let r=0;r<n.length;r+=3)o.push([n[r],n[r+1],n[r+2]]);return o},Q=null;function Qn(t,e,n,o,r,c,f,i,p){let h=e[0],a=e[1],u=e[2]/10*Math.PI/180,g=Math.cos(u),v=Math.sin(u),m=(I,W)=>[h+g*I-v*W,a+v*I+g*W],T=.32,R=(o-n)/(c/2),z=n-T*R,C=r/2+T,b=c/2+T,Z=f===1?C:Math.max(.05,r/2-c*.42),tt=(I,W)=>{let J=I.map(E=>{let X=m(E[0],E[1]);return t.v({position:[X[0],E[2],-X[1]],normal:W,c:p,e:0})});for(let E=1;E+1<J.length;E++)t.tri(J[0],J[E],J[E+1])},nt=(I,W)=>{let J=[g*I-v*W,v*I+g*W],E=Math.hypot(1,R);return[J[0]*R/E,1/E,-J[1]*R/E]};if(tt([[-Z,0,o],[Z,0,o],[C,b,z],[-C,b,z]],nt(0,1)),tt([[-Z,0,o],[Z,0,o],[C,-b,z],[-C,-b,z]],nt(0,-1)),f===2)tt([[Z,0,o],[C,b,z],[C,-b,z]],nt(1,0)),tt([[-Z,0,o],[-C,b,z],[-C,-b,z]],nt(-1,0));else for(let I of[1,-1]){let W=[[I*r/2,c/2,n],[I*r/2,-c/2,n],[I*r/2,0,o]],J=[g*I,0,-v*I],E=W.map(X=>{let st=m(X[0],X[1]);return t.v({position:[st[0],X[2],-st[1]],normal:J,c:i,e:0})});t.tri(E[0],E[1],E[2])}}function _n(t,e,n,o){let r=U("#8e979b"),c=5.2,f=Qt(t),i=U("#a9a7a0");for(let[h,a]of[[c+.35,r],[c,U("#d9dcdc")],[1.05,i]]){let u=t.map(g=>n.v({position:[g[0],h,-g[1]],normal:[0,h===c?-1:1,0],c:a,e:h===c?.8:0}));for(let g of f)n.tri(u[g[0]],u[g[1]],u[g[2]])}for(let h=0;h<t.length;h++){let a=t[h],u=t[(h+1)%t.length],g=Math.hypot(u[0]-a[0],u[1]-a[1]),v=[(u[1]-a[1])/g,0,(u[0]-a[0])/g];for(let[m,T,R]of[[c,c+.35,U("#6d7a80")],[0,1.05,i]])n.quad(...[[a,m],[u,m],[u,T],[a,T]].map(z=>n.v({position:[z[0][0],z[1],-z[0][1]],normal:v,c:R,e:0})));for(let m=3;m<g;m+=9)Vt(n,a[0]+(u[0]-a[0])*m/g-v[0]*.9,a[1]+(u[1]-a[1])*m/g+v[2]*.9,1,0,.22,.22,c-1,U("#77868c"))}let p=t.map(h=>o.v({position:[h[0]+bt*c,0,-(h[1]+dt*c)]}));for(let h of f)o.tri(p[h[0]],p[h[1]],p[h[2]])}function Xt(t,e){let n=zt(t),o=[],r=null,c=0;for(let f=1;f<t.length;f++){let i=t[f-1],p=t[f],h=p[0]-i[0],a=p[1]-i[1],u=0,g=1,v=!0;for(let[T,R,z]of[[h,e[0]-i[0],e[2]-i[0]],[a,e[1]-i[1],e[3]-i[1]]]){if(Math.abs(T)<1e-9){(R>0||z<0)&&(v=!1);continue}let C=R/T,b=z/T;if(C>b){let Z=C;C=b,b=Z}u=Math.max(u,C),g=Math.min(g,b)}if(!v||u>=g){r&&(o.push([r,c]),r=null);continue}let m=T=>[i[0]+h*T,i[1]+a*T];r||(r=[m(u)],c=n[f-1]+u*(n[f]-n[f-1])),r.push(m(g)),g<1&&(o.push([r,c]),r=null)}return r&&o.push([r,c]),o.filter(f=>f[0].length>1)}function $n(t,e,n){let o=t*rt,r=e*rt,c=[o,r,o+rt,r+rt],f=o-vt,i=r-vt;Ct=((t*7919+e*104729)%2147483646+2147483646)%2147483646+1;let p=new q({position:3,a:2,w:4,c:3,n2:2}),h=new q({position:3,normal:3,c:3,e:1}),a=new q({position:3}),u=new q({position:3,c:3,t:1,k:1}),g=new q({position:3,normal:3,c:3,e:1}),v=[],m=(n.r||[]).map(s=>({w:s[0]/10,p:At(s,1,o,r)})),T=m.concat((n.r2||[]).map(s=>({w:s[0]/10,p:At(s,1,o,r)}))),R=Q.main.filter(s=>s.b[0]<c[2]+40&&s.b[2]>c[0]-40&&s.b[1]<c[3]+40&&s.b[3]>c[1]-40),z=new Map,C=(s,l,x)=>{let y=Math.ceil(Math.hypot(l[0]-s[0],l[1]-s[1])/10);for(let F=0;F<=y;F++){let k=Math.floor((s[0]+(l[0]-s[0])*F/y)/20)*4096+Math.floor((s[1]+(l[1]-s[1])*F/y)/20),M=z.get(k);M||z.set(k,M=[]),(M[M.length-1]===void 0||M[M.length-1][0]!==s||M[M.length-1][1]!==l)&&M.push([s,l,x])}};for(let s of T)for(let l=1;l<s.p.length;l++)C(s.p[l-1],s.p[l],s.w/2);for(let s of R)for(let l=1;l<s.p.length;l++){let x=s.p[l-1],y=s.p[l];Math.min(x[0],y[0])<c[2]+40&&Math.max(x[0],y[0])>c[0]-40&&Math.min(x[1],y[1])<c[3]+40&&Math.max(x[1],y[1])>c[1]-40&&C(x,y,s.f)}let b=(s,l,x,y)=>{let F=Math.floor(s/20),k=Math.floor(l/20),M=5.5,A=!1;for(let d=F-1;d<=F+1;d++)for(let w=k-1;w<=k+1;w++){let H=z.get(d*4096+w);if(H)for(let[L,_,ct]of H){let et=_[0]-L[0],Y=_[1]-L[1],ft=wt(((s-L[0])*et+(l-L[1])*Y)/(et*et+Y*Y||1),0,1),xt=L[0]+et*ft-s,it=L[1]+Y*ft-l,S=Math.hypot(xt,it)||1;S-ct<M&&(M=S-ct,A=(xt*x+it*y)/S>.6)}}return A},Z=new Uint16Array(ht*ht),tt=new Map((n.L||[]).map(s=>[s[1],s[0]])),nt=[];(n.b||[]).forEach((s,l)=>{let x=s[0]/10,y=s[1]%10,F=Math.floor(s[1]/10)%10,k=s[1]>=100,M=At(s,F?7:2,o,r),A=F?[s[2]/10+o,s[3]/10+r,s[4],s[5]/10,s[6]/10]:null;{let S=M.length,j=Math.round(x*10),P=1e9,D=-1e9;for(let V of M)P=Math.min(P,V[1]),D=Math.max(D,V[1]);for(let V=Math.max(0,Math.floor(P-i));V<Math.min(ht,D-i);V++){let K=V+.5+i,$=[];for(let B=0;B<S;B++){let O=M[B],N=M[(B+1)%S];O[1]>K!=N[1]>K&&$.push(O[0]+(K-O[1])/(N[1]-O[1])*(N[0]-O[0]))}$.sort((B,O)=>B-O);for(let B=0;B+1<$.length;B+=2)for(let O=Math.max(0,Math.round($[B]-f));O<Math.min(ht,$[B+1]-f);O++){let N=V*ht+O;Z[N]<j&&(Z[N]=j)}}}if(y===4){_n(M,x,h,a);return}let d=Gt(y===0?Bn:y===1?Vn:y===2?Xn:Jn),w=Jt(),H=x,L,_,ct=0;A&&(L=A[3],_=A[4],ct=Math.min(2.4,_*.27,x*.34),H=x-ct);let et=A?x-ct*.5:x,Y=bt*et,ft=dt*et;for(let S=0;S<M.length;S++){let j=M[S],P=M[(S+1)%M.length],D=P[0]-j[0],V=P[1]-j[1],K=Math.hypot(D,V);if(K<.05)continue;let $=V/K,B=-D/K,O=K>2.2&&b((j[0]+P[0])/2,(j[1]+P[1])/2,$,B),N=y===0?O?1:0:y===1?x>14&&(O||w>.45)?w>.3?2:3:O?3:1:y===2?w>.35?2:3:4;O&&(k||y===1&&x>15&&w<.5||y===2)&&K>2.6&&(N+=10);let An=[K,H,N,w],Zn=[$,-B],Tt=(at,Fn,qt)=>p.v({position:[at[0],qt,-at[1]],a:[Fn,qt],w:An,c:d,n2:Zn});p.quad(Tt(j,0,0),Tt(P,K,0),Tt(P,K,H),Tt(j,0,H)),v.push(j[0],j[1],P[0],P[1],0),$*bt+B*dt>0&&a.quad(...[[j[0],j[1]],[P[0],P[1]],[P[0]+Y,P[1]+ft],[j[0]+Y,j[1]+ft]].map(at=>a.v({position:[at[0],0,-at[1]]})))}let xt=Qt(M),it=M.map(S=>a.v({position:[S[0]+Y,0,-(S[1]+ft)]}));for(let S of xt)a.tri(it[S[0]],it[S[1]],it[S[2]]);if(A)Qn(h,A,H,x,L,_,F,d,Gt(ln));else{let S=Gt(y===0&&Jt()<.55?ln:hn),j=M.map(P=>h.v({position:[P[0],x,-P[1]],normal:[0,1,0],c:S,e:0}));for(let P of xt)h.tri(j[P[0]],j[P[1]],j[P[2]]);if(y===1&&x>13||y===2){let P=M.reduce((V,K)=>V+K[0],0)/M.length,D=M.reduce((V,K)=>V+K[1],0)/M.length;Vt(h,P,D,x,Math.atan2(M[1][1]-M[0][1],M[1][0]-M[0][0]),3.4,2.6,2.5,d,2e-4)}}tt.has(l)&&nt.push([tt.get(l),x+.5,M])});let I=(s,l,x,y,F)=>u.v({position:[s,0,-l],c:x,t:y,k:F}),W=(s,l,x,y,F,k=0)=>{let M=Bt(s,l),A=Bt(s,x),d=I(M[0][0],M[0][1],y,F,k),w=I(A[0][0],A[0][1],y,F,k);for(let H=1;H<s.length;H++){let L=I(M[H][0],M[H][1],y,F,k),_=I(A[H][0],A[H][1],y,F,k);u.quad(d,w,_,L),d=L,w=_}},J=s=>Math.abs(s[0]-c[0])<.12||Math.abs(s[0]-c[2])<.12||Math.abs(s[1]-c[1])<.12||Math.abs(s[1]-c[3])<.12,E=(s,l,x,y,F=0)=>{if(J(s))return;let k=I(s[0],s[1],x,y,F),M=-1;for(let A=0;A<=10;A++){let d=A/10*Ot,w=I(s[0]+Math.cos(d)*l,s[1]+Math.sin(d)*l,x,y,F);M>=0&&u.tri(k,M,w),M=w}},X=U("#83878a"),st=U("#777c80"),Ft=U("#eceeec"),un=U("#9fb37d"),xn=U("#b7ae98"),an=U("#cbc7bd"),pn=U("#d9d6cd"),Mn=U("#7fa6b8");for(let s of n.o||[]){let l=At(s,1,o,r),x=l.map(y=>I(y[0],y[1],s[0]?un:xn,s[0]?2:0,2));for(let y of Qt(l))u.tri(x[y[0]],x[y[1]],x[y[2]])}for(let[s,l]of Q.riv)for(let[x]of Xt(l,c))W(x,-s/2,s/2,Mn,6,2);let _t=(s,l)=>s.un.some(x=>l>=x[0]&&l<=x[1]),kt=[];for(let s of R)for(let[l,x]of Xt(s.p,c)){let y=zt(l),F=y[y.length-1],k=[0,F];for(let M of s.un)for(let A of M)A-x>.5&&A-x<F-.5&&k.push(A-x);k.sort((M,A)=>M-A);for(let M=1;M<k.length;M++){let A=k[M-1],d=k[M],w=[ut(l,y,A).slice(0,2)];for(let H=0;H<l.length;H++)y[H]>A+.01&&y[H]<d-.01&&w.push(l[H]);w.push(ut(l,y,d).slice(0,2)),kt.push([s,w,x+A,_t(s,x+(A+d)/2)?1:0])}}for(let[s,l,,x]of kt)W(l,-s.f,s.f,an,3,x),W(l,-s.h-.22,s.h+.22,pn,3,x);for(let s of m)W(s.p,-s.w/2,s.w/2,X,1),E(s.p[0],s.w/2,X,1),E(s.p[s.p.length-1],s.w/2,X,1);for(let s of m)if(s.w>=4.3){let l=s.w/2-.42;W(s.p,-l,l,Ft,5),E(s.p[0],l,Ft,5),E(s.p[s.p.length-1],l,Ft,5)}for(let s of m){let l=s.w>=4.3?s.w/2-.56:s.w/2-.3;W(s.p,-l,l,X,1),E(s.p[0],l,X,1),E(s.p[s.p.length-1],l,X,1)}for(let[s,l,,x]of kt)W(l,-s.h,s.h,st,1,x),E(s.p[0],Zt(c,s.p[0][0],s.p[0][1],0)?s.h:0,st,1),E(s.p[s.p.length-1],Zt(c,s.p[s.p.length-1][0],s.p[s.p.length-1][1],0)?s.h:0,st,1);let yn=(s,l,x)=>R.some(y=>y!==l&&Ut(s,y.p)<y.h+x),Ht=(s,l,x,y,F,k)=>{let M=l[l.length-1],A=F+k;for(let d=2;d<M-2;d+=A){let w=ut(s.p,l,d);if(!Zt(c,w[0],w[1],0))continue;let H=ut(s.p,l,Math.min(M,d+F)),L=[w[0]-w[3]*x,w[1]+w[2]*x];yn(L,s,1.5)||W([L,[H[0]-H[3]*x,H[1]+H[2]*x]],-y/2,y/2,Ft,5,_t(s,d)?1:0)}};for(let s of R){if(!kt.some(d=>d[0]===s))continue;let l=s.L,x=s.md?s.h>12?2.1:.9:0,y=(s.h-x-.9)/s.n;for(let d of[1,-1]){Ht(s,l,d*(s.h-.7),.16,4,0);for(let w=1;w<s.n;w++)Ht(s,l,d*(x+.2+y*w),.14,5,5);x&&Ht(s,l,d*(x+.1),.16,4,0)}if(x||Ht(s,l,0,.16,5,5),!s.md)continue;let F=l[l.length-1],k=s.h>12?1.7:.55,M=[],A=()=>{M.length>2&&Nn(g,M,k),M=[]};for(let d=0;d<=F;d+=3){let w=ut(s.p,l,d);if(!Zt(c,w[0],w[1],3)){A();continue}if(Q.br&&s===Q.main[Q.br.m]&&Math.abs(d-Q.br.s)<Q.br.R+2){A();continue}R.some(L=>L!==s&&Ut(w,L.p)<L.h+5)||T.some(L=>L.w>4.6&&Math.min(Math.hypot(L.p[0][0]-w[0],L.p[0][1]-w[1]),Math.hypot(L.p[L.p.length-1][0]-w[0],L.p[L.p.length-1][1]-w[1]))<L.w/2+4.5)||Q.rail.some(L=>Ut(w,L)<8)?A():M.push(w)}A()}let gn=U("#8d8378"),mn=U("#b9bec2");for(let s of Q.rail)for(let[l]of Xt(s,c)){W(l,-4.6,4.6,gn,4,1);for(let x of[-2.42,-1.35,1.35,2.42])W(l,x-.05,x+.05,mn,5,1)}let $t=new Int16Array(15625).fill(-1);{let s=0,l=n.ag||[];for(let x=0;x<l.length;x+=2)$t.fill(l[x],s,s+l[x+1]),s+=l[x+1]}let Nt=(s,l)=>{let x=new Float32Array(s.length*16);return s.forEach((y,F)=>{let[k,M,A,d,w]=l(y),H=Math.cos(A),L=Math.sin(A);x.set([H*d,0,-L*d,0,0,w,0,0,L*d,0,H*d,0,k,0,-M,1],F*16)}),x},Lt=n.t||[],It=n.e||[],vn=Nt(Lt,s=>[s[0]/10+o,s[1]/10+r,s[0],s[2]/10*.95,s[2]/10]),bn=Nt(It,s=>[s[0]/10+o,s[1]/10+r,s[2]*Math.PI/180,1,1]),Yt=[];for(let s of Lt){let l=s[2]/10,x=s[0]/10+o+bt*l*.6,y=s[1]/10+r+dt*l*.6,F=a.v({position:[x,0,-y]}),k=-1;for(let M=0;M<=8;M++){let A=M/8*Ot,d=a.v({position:[x+Math.cos(A)*l*.32,0,-(y+Math.sin(A)*l*.36)]});k>=0&&a.tri(F,k,d),k=d}}for(let s of It){if(s[3]<0)continue;let l=It[s[3]];for(let[x,y]of[[-.75,8.8],[0,8.8],[.75,8.8],[.5,7.95],[0,6.2]]){let F=d=>{let w=d[2]*Math.PI/180;return[d[0]/10+o-Math.sin(w)*x,d[1]/10+r+Math.cos(w)*x]},k=F(l),M=F(s),A=null;for(let d=0;d<=5;d++){let w=d/5,H=[k[0]+(M[0]-k[0])*w,y-(y<7?.55:.4)*4*w*(1-w),-(k[1]+(M[1]-k[1])*w)];A&&Yt.push(...A,...H),A=H}}}let Dt=new Uint8Array(Lt.length);Lt.forEach((s,l)=>{Dt[l]=(Math.abs(s[0])+Math.abs(s[1]))%5});let Wt=new Float32Array(v),[dn,wn]=fn(Wt,Wt.length/5,f,i,sn);return{i:t,j:e,W:p.out(),R:h.out(),SH:a.out(),g:u.out(),pr:g.n?g.out():null,seg:Wt,gs:dn,gi:wn,HT:Z,AG:$t,an:n.an||[],tm:vn,tc:Dt,pm:bn,lp:new Float32Array(Yt),rd:m,ed:nt,nb:(n.b||[]).length}}function Nn(t,e,n){let o=U("#c8c6be"),r=U("#5f7a4e"),c=null;e.forEach(f=>{let i=-f[3],p=f[2],h=(u,g,v,m)=>t.v({position:[f[0]+i*u,g,-(f[1]+p*u)],normal:v,c:m,e:0}),a=[h(-n,0,[-i,0,p],o),h(-n,.22,[-i,0,p],o),h(-n,.22,[0,1,0],o),h(n,.22,[0,1,0],o),h(n,.22,[i,0,-p],o),h(n,0,[i,0,-p],o)];if(n>1&&a.push(h(-n*.72,.62,[0,1,0],r),h(n*.72,.62,[0,1,0],r),h(-n*.72,.2,[-i,.3,p],r),h(-n*.72,.62,[-i,.3,p],r),h(n*.72,.2,[i,.3,-p],r),h(n*.72,.62,[i,.3,-p],r)),c)for(let u=0;u<a.length;u+=2)t.quad(c[u],c[u+1],a[u+1],a[u]);c=a})}self.onmessage=t=>{let e=t.data;if(e.init){Q=e.init,Q.main.forEach(o=>{o.b=cn(o.p),o.L=zt(o.p),o.un=o.un||[]});return}let n=o=>fetch(e.url).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(r=>{let c=$n(e.i,e.j,r),f=[c.seg.buffer,c.gs.buffer,c.gi.buffer,c.HT.buffer,c.AG.buffer,c.tm.buffer,c.tc.buffer,c.pm.buffer,c.lp.buffer];for(let i of["W","R","SH","g","pr"])if(c[i]){f.push(c[i].ix.buffer);for(let p in c[i].at)f.push(c[i].at[p][0].buffer)}self.postMessage(c,f)}).catch(r=>{o<3?setTimeout(()=>n(o+1),700*o):self.postMessage({i:e.i,j:e.j,err:String(r)})});n(1)};})();
`;var Lv=new Float32Array(0);function Dv(){this.array=Lv}var hu=(i,t,e)=>{let n=new We(i,t,!!e);return n.onUpload(Dv),n};function zn(i){let t=new Ge;for(let e in i.at){let[n,s,r]=i.at[e];t.setAttribute(e,hu(n,s,r))}return t.setIndex(hu(i.ix,1)),t}var Nv=["#5f8a4a","#6c9450","#517a45","#7d9a55","#a59a4e"].map(i=>new de(...Je(i)));function ep(i,t,e,n,s,r,o,a){let l=new Map,c=new Set,f=(L,P)=>L+"_"+P,v=hi();for(let L=0;L<e.keys.length;L+=2)c.add(f(e.keys[L],e.keys[L+1]));let d=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-1)),u=URL.createObjectURL(new Blob([tp],{type:"text/javascript"})),g=[],S=0,x=[],p=[];for(let L=0;L<d;L++){let P=new Worker(u);P.postMessage({init:{main:n,rail:s,riv:e.riv.map(G=>[G[0],Us(G,1).map(H=>[H[0]*10,H[1]*10])]),br:r}}),P.onmessage=G=>{P.n--,S--;let H=G.data,$=l.get(f(H.i,H.j));if($){if(H.err){$.st=0,$.bad=($.bad||0)+1,$.t=performance.now();return}$.o=H,$.st=2,x.push($)}},P.n=0,g.push(P)}let y=(L,P,G)=>Math.hypot(Math.max(L.i*ae-P,0,P-L.i*ae-ae),Math.max(L.j*ae-G,0,G-L.j*ae-ae));function A(L,P,G,H,$){let rt=[],h=Math.floor((L-G)/ae),Pt=Math.floor((L+G)/ae),Q=Math.floor((P-G)/ae),lt=Math.floor((P+G)/ae);for(let ot=h;ot<=Pt;ot++)for(let Mt=Q;Mt<=lt;Mt++){let xt=f(ot,Mt);if(!c.has(xt))continue;let kt=l.get(xt),pe=y({i:ot,j:Mt},L,P);pe>G||(kt||(kt={i:ot,j:Mt,k:xt,st:0,m:[]},l.set(xt,kt)),kt.st===0&&!(kt.bad>4&&performance.now()-kt.t<15e3)&&rt.push([pe-.35*((ot+.5)*ae-L)*H-.35*((Mt+.5)*ae-P)*$,kt]))}rt.sort((ot,Mt)=>ot[0]-Mt[0]);for(let[,ot]of rt){if(S>=d*2)break;let Mt=g.reduce((xt,kt)=>kt.n<xt.n?kt:xt);Mt.n++,S++,ot.st=1,Mt.postMessage({i:ot.i,j:ot.j,url:new URL(t(ot.k),document.baseURI).href})}for(let ot of l.values())y(ot,L,P)>G+420&&w(ot);return rt.length+S}function w(L){l.delete(L.k);let P=x.indexOf(L);P>=0&&x.splice(P,1);for(let G of L.m)i.remove(G),p.push(G);L.m=[],a(L,!1)}function I(L){for(let P=0;P<2&&p.length;P++){let G=p.pop();G.geometry.dispose(),G.isInstancedMesh&&G.dispose()}for(;L-- >0&&x.length;){let P=x[0];b(P)||(x.shift(),P.st=3,P.o=null,a(P,!0))}return x.length}let M=L=>new ri(new Y((L.i+.5)*ae,30,-(L.j+.5)*ae),ae*.86);function m(L,P,G,H){return P.matrixAutoUpdate=!1,P.geometry.boundingSphere=M(L),P.renderOrder=G,P.near=H,i.add(P),L.m.push(P),P}function b(L){let P=L.o,G=L.p=(L.p||0)+1;if(G===1)return Object.assign(L,{seg:P.seg,gs:P.gs,gi:P.gi,HT:P.HT,AG:P.AG,an:P.an,rd:P.rd,seen:new Int32Array(P.seg.length/5),nb:P.nb,ed:P.ed}),P.g.n&&m(L,new fe(zn(P.g),Xd),-9.6),!0;if(G===2)return P.W.n&&m(L,new fe(zn(P.W),Hd),0),!0;if(G===3)return P.R.n&&m(L,new fe(zn(P.R),Jd),0),!0;if(G===4)return P.SH.n&&(L.sh=m(L,new fe(zn(P.SH),No),-9)),P.pr&&m(L,new fe(zn(P.pr),v),0,700),!0;if(G===5){if(P.tm.length){let H=P.tm.length/16,$=new ns(o.tree,v,H);$.instanceMatrix=new es(P.tm,16);for(let rt=0;rt<H;rt++)$.setColorAt(rt,Nv[P.tc[rt]]);$.boundingSphere=M(L),m(L,$,0,620)}if(P.pm.length){let H=new ns(o.pole,v,P.pm.length/16);H.instanceMatrix=new es(P.pm,16),H.boundingSphere=M(L),m(L,H,0,260)}if(P.lp.length){let H=new Ge;H.setAttribute("position",hu(P.lp,3)),m(L,new no(H,Yd),5,160)}return!0}return!1}function U(L,P,G,H){for(let $ of l.values()){let rt=Math.hypot(y($,L,P),G);for(let h of $.m)h.visible=h===$.sh?H:!h.near||rt<h.near}}let R=[];function B(L,P,G){R.length=0;let H=Math.floor((L-en+G)/ae),$=Math.floor((L+en-G)/ae),rt=Math.floor((P-en+G)/ae),h=Math.floor((P+en-G)/ae);for(let Pt=H;Pt<=$;Pt++)for(let Q=rt;Q<=h;Q++){let lt=l.get(f(Pt,Q));lt&&lt.HT&&R.push(lt)}return R}function O(L,P){let G=0,H=Math.floor((L-en)/ae),$=Math.floor((L+en)/ae),rt=Math.floor((P-en)/ae),h=Math.floor((P+en)/ae);for(let Pt=H;Pt<=$;Pt++)for(let Q=rt;Q<=h;Q++){let lt=l.get(f(Pt,Q));if(!lt||!lt.HT)continue;let ot=Math.floor(L-Pt*ae+en),Mt=Math.floor(P-Q*ae+en);if(ot>=0&&Mt>=0&&ot<rc&&Mt<rc){let xt=lt.HT[Mt*rc+ot];xt>G&&(G=xt)}}return G/10}let N=0;function D(L,P,G,H,$){N++;let rt=Math.floor((L-en)/ae),h=Math.floor((G+en)/ae),Pt=Math.floor((P-en)/ae),Q=Math.floor((H+en)/ae);for(let lt=rt;lt<=h;lt++)for(let ot=Pt;ot<=Q;ot++){let Mt=l.get(f(lt,ot));if(!Mt||!Mt.seg)continue;let xt=lt*ae-en,kt=ot*ae-en,pe=Math.floor((L-xt)/mn),Zt=Math.floor((G-xt)/mn),_e=Math.floor((P-kt)/mn),ve=Math.floor((H-kt)/mn);for(let le=Math.max(0,pe);le<=Math.min(cs-1,Zt);le++)for(let Oe=Math.max(0,_e);Oe<=Math.min(cs-1,ve);Oe++){let Fe=le*cs+Oe;for(let Ke=Mt.gs[Fe];Ke<Mt.gs[Fe+1];Ke++){let Le=Mt.gi[Ke];Mt.seen[Le]!==N&&(Mt.seen[Le]=N,$(Mt.seg,Le*5))}}}}function z(L,P){if(O(L,P)<=0&&O(L+1,P)<=0&&O(L-1,P)<=0&&O(L,P+1)<=0&&O(L,P-1)<=0)return!1;for(let G of B(L,P,0)){N++;let H=0,$=Jt(Math.floor((P-G.j*ae+en)/mn),0,cs-1),rt=G.seg;for(let h=Jt(Math.floor((L-G.i*ae+en)/mn),0,cs-1);h<cs;h++){let Pt=h*cs+$;for(let Q=G.gs[Pt];Q<G.gs[Pt+1];Q++){let lt=G.gi[Q],ot=lt*5;G.seen[lt]!==N&&(G.seen[lt]=N,rt[ot+1]>P!=rt[ot+3]>P&&L<rt[ot]+(P-rt[ot+1])/(rt[ot+3]-rt[ot+1])*(rt[ot+2]-rt[ot])&&H++)}}if(H&1)return!0}return!1}return{want:A,step:I,show:U,hAt:O,segsAt:D,inB:z,CK:l,at4:B,key:f,ready:(L,P)=>{let G=l.get(f(Math.floor(L/ae),Math.floor(P/ae)));return!c.has(f(Math.floor(L/ae),Math.floor(P/ae)))||!!(G&&G.st===3)},left:()=>S+x.length,loaded:()=>[...l.values()].filter(L=>L.st===3).length,end:()=>{g.forEach(L=>L.terminate()),URL.revokeObjectURL(u)}}}function ip(i,t){let e=hs(i),n=0,s=0;for(let l=1;l<i.length;l++)for(let c=1;c<t.length;c++){let f=i[l-1],v=i[l],d=t[c-1],u=t[c],g=v[0]-f[0],S=v[1]-f[1],x=u[0]-d[0],p=u[1]-d[1],y=g*p-S*x;if(Math.abs(y)<1e-9)continue;let A=((d[0]-f[0])*p-(d[1]-f[1])*x)/y,w=((d[0]-f[0])*S-(d[1]-f[1])*g)/y;A<0||A>1||w<0||w>1||(n=e[l-1]+A*(e[l]-e[l-1]),s=(x*g+p*S)/(-x*S+p*g))}let r={p:i,L:e,s:n,k:s,H:6.1,R:132,TOP:13,W:10.2,SP:6.6,TH:1.25};r.z=l=>{let c=Math.abs(l-r.s);return c>=r.R?0:c<=r.TOP?r.H:r.H*(.5+.5*Math.cos(Math.PI*(c-r.TOP)/(r.R-r.TOP)))};let o=[];for(let l=1;l<i.length;l++)e[l]>n-r.R-60&&e[l-1]<n+r.R+60&&o.push(l);r.uv=(l,c)=>{let f=1e9,v=0,d=0;for(let u of o){let g=i[u-1],S=i[u][0]-g[0],x=i[u][1]-g[1],p=Math.hypot(S,x),y=Jt(((l-g[0])*S+(c-g[1])*x)/p/p,0,1),A=Math.hypot(g[0]+S*y-l,g[1]+x*y-c);A<f&&(f=A,v=e[u-1]+y*p,d=((c-g[1])*S-(l-g[0])*x)/p)}return[v,d]};let a=Ci(i,e,n);return r.c=[a[0],a[1]],r.in=(l,c)=>{if(Math.abs(l-r.c[0])>40||Math.abs(c-r.c[1])>r.R+6)return!1;let f=r.uv(l,c);return Math.abs(f[1])<r.W&&Math.abs(f[0]-r.s)<r.R},r.pt=(l,c)=>{let f=Ci(i,e,l-5),v=Ci(i,e,l+5),d=Ci(i,e,l),u=Math.hypot(v[0]-f[0],v[1]-f[1]);return[d[0]-(v[1]-f[1])/u*c,d[1]+(v[0]-f[0])/u*c]},r}function Uv(i,t,e,n,s){let r=new Ei({position:3,normal:3,c:3,e:1}),o=new Ei({position:3,c:3,t:1,sh:1}),a=Je("#b9bab4"),l=Je("#d3d5d1"),c=Je("#8f9492"),f=Je("#777c80"),v=Je("#eceeec"),d=e.s-e.R,u=e.s+e.R,g=O=>.9*Math.min(1,.3+Math.min(O-d,u-O)/9),S=(O,N)=>[13.6,21].some(D=>n(O[0]-oc*(D-N),O[1]-ac*(D-N)))?1:0,x=[],p=Math.round((u-d)/3);for(let O=0;O<=p;O++)x.push(d+(u-d)*O/p);let y=30,A=e.W-.3,w=null;for(let O of x){let N=[];for(let D=0;D<=y;D++){let z=e.pt(O,-A+2*A*D/y),L=e.z(O);N.push(o.v({position:[z[0],L,-z[1]],c:f,t:1,sh:S(z,L)}))}if(w)for(let D=0;D<y;D++)o.quad(w[D],w[D+1],N[D+1],N[D]);w=N}let I=(O,N,D,z)=>{let L=null,P=Math.max(1,Math.ceil((N-O)/3));for(let G=0;G<=P;G++){let H=O+(N-O)*G/P,$=e.z(H)+.02,rt=[-1,1].map(h=>{let Pt=e.pt(H,D+h*z/2);return o.v({position:[Pt[0],$,-Pt[1]],c:v,t:5,sh:S(Pt,$)})});L&&o.quad(L[0],L[1],rt[1],rt[0]),L=rt}};for(let O of[1,-1]){I(d,u,O*(e.W-.8),.16),I(d,u,O*2.2,.16);for(let N=2+Math.floor(d/10)*10;N<u;N+=10)N>=d&&N+5<=u&&I(N,N+5,O*6.47,.14)}let M=new fe(zn(o.out()),qd);M.matrixAutoUpdate=!1,M.renderOrder=-7,i.add(M);let m=(O,N,D,z)=>r.v({position:[O[0],N,-O[1]],normal:D,c:z,e:0}),b=(O,N,D,z,L,P,G,H)=>r.quad(m(O,D,G,H),m(N,z,G,H),m(N,P,G,H),m(O,L,G,H));for(let O of[1,-1]){let N=e.s+e.k*O*e.W,D=[N-e.SP,N+e.SP],z=x.concat(D).sort((L,P)=>L-P);for(let L=1;L<z.length;L++){let P=z[L-1],G=z[L];if(G-P<.01)continue;let H=e.pt(P,O*e.W),$=e.pt(G,O*e.W),rt=e.pt(P,O*A),h=e.pt(G,O*A),Pt=e.z(P),Q=e.z(G),lt=(P+G)/2>D[0]&&(P+G)/2<D[1],ot=Pt+g(P),Mt=Q+g(G),xt=Math.hypot($[0]-H[0],$[1]-H[1]),kt=-($[1]-H[1])/xt*O,pe=($[0]-H[0])/xt*O,Zt=[kt,0,-pe],_e=[-kt,0,pe];b(H,$,lt?Pt-e.TH:0,lt?Q-e.TH:0,Pt-.12,Q-.12,Zt,lt?c:a),b(H,$,Pt-.12,Q-.12,ot,Mt,Zt,l),b(rt,h,Pt,Q,ot,Mt,_e,l),r.quad(m(rt,ot,[0,1,0],l),m(h,Mt,[0,1,0],l),m($,Mt,[0,1,0],l),m(H,ot,[0,1,0],l));let ve=[e.pt(P,O*(e.W-.15)),e.pt(G,O*(e.W-.15))];s.push([ve[0][0],ve[0][1],ve[1][0],ve[1][1],lt?2:1]),O<0&&t.quad(...[[H,0],[$,0],[$,Mt],[H,ot]].map(le=>t.v({position:[le[0][0]+oc*le[1],0,-(le[0][1]+ac*le[1])]})))}for(let L of[d,u])b(e.pt(L,O*e.W),e.pt(L,O*A),0,0,g(L),g(L),[0,0,L===d?1:-1],Je("#e6b93c"));for(let L of[-1,1]){let P=e.pt(N+L*e.SP,O*e.W),G=e.pt(e.s+e.k*O*24+L*e.SP,O*24),H=Math.hypot(G[0]-P[0],G[1]-P[1]),$=Math.atan2(G[1]-P[1],G[0]-P[0]);s.push([P[0],P[1],G[0],G[1],4]);for(let[rt,h,Pt]of[[.35,.1,l],[.72,.1,l],[1.1,.16,Je("#e6b93c")]])Zn(r,(P[0]+G[0])/2,(P[1]+G[1])/2,rt,$,H,.07,h,Pt);for(let rt=0;rt<=6;rt++)Zn(r,P[0]+(G[0]-P[0])*rt/6,P[1]+(G[1]-P[1])*rt/6,0,$,.1,.1,1.24,Je("#9aa0a2"))}}let U=(O,N)=>e.pt(e.s+e.k*O*e.W+N*e.SP,O*e.W),R=e.H-e.TH;for(let O of[-1,1]){let N=U(1,O),D=U(-1,O);b(N,D,0,0,R,R,[0,0,O],Je("#a5a7a2")),s.push([N[0],N[1],D[0],D[1],3])}r.quad(...[U(1,-1),U(-1,-1),U(-1,1),U(1,1)].map(O=>m(O,R,[0,-1,0],c)));let B=new fe(zn(r.out()),hi());B.matrixAutoUpdate=!1,i.add(B)}var np=i=>{let t=[],e=[0,0,0,0];for(let n=0;n+3<i.length;n+=4){for(let s=0;s<4;s++)e[s]+=i[n+s];t.push(e.map(s=>s/10))}return t};function sp(i,t){let e=t.dk.map((p,y)=>({p:np(p),k:0,c2:y>1}));e.push({p:np(t.mt),k:1});let n=16,s=new Map,r=(p,y)=>p*8192+y;e.forEach((p,y)=>{p.n=p.p.map((A,w)=>{let I=p.p[Math.max(0,w-1)],M=p.p[Math.min(p.p.length-1,w+1)],m=Math.hypot(M[0]-I[0],M[1]-I[1])||1;return[(M[0]-I[0])/m,(M[1]-I[1])/m]});for(let A=1;A<p.p.length;A++){let w=p.p[A-1],I=p.p[A],M=Math.max(w[3],I[3])+1.5;for(let m=Math.floor((Math.min(w[0],I[0])-M)/n);m<=Math.floor((Math.max(w[0],I[0])+M)/n);m++)for(let b=Math.floor((Math.min(w[1],I[1])-M)/n);b<=Math.floor((Math.max(w[1],I[1])+M)/n);b++){let U=r(m,b),R=s.get(U);R||s.set(U,R=[]),R.push([y,A])}}});function o(p,y){let A=s.get(r(Math.floor(p/n),Math.floor(y/n)));if(!A)return null;let w=new Map;for(let[I,M]of A){let m=e[I].p[M-1],b=e[I].p[M],U=b[0]-m[0],R=b[1]-m[1],B=U*U+R*R,O=Jt(((p-m[0])*U+(y-m[1])*R)/B,0,1),N=p-m[0]-U*O,D=y-m[1]-R*O,z=Math.hypot(N,D),L=m[3]+(b[3]-m[3])*O;if(z>L)continue;let P=w.get(I);(!P||z<Math.abs(P[1]))&&w.set(I,[m[2]+(b[2]-m[2])*O,U*D-R*N<0?-z:z,L,I,M,O])}return w.size?[...w.values()]:null}let a=(p,y,A)=>{let w=o(p,y);return!!w&&w.some(I=>I[3]<2&&Math.abs(I[0]-A)<2.5&&Math.abs(I[1])<I[2]-.2)},l=hi(),c=Je("#b4b6b3"),f=Je("#8f9492"),v=Je("#c9cecd"),d=[Je("#6b6f72"),Je("#8b857c")],u=[Je("#e9ebea"),Je("#c3c8cb")],g=(p,y)=>p%25===0&&p;e.forEach(p=>{let y=null,A=null,w=null,I=p.p.length,M=()=>{if(y&&y.n){let m=new fe(zn(y.out()),l);m.geometry.computeBoundingSphere(),m.matrixAutoUpdate=!1,i.add(m),p.m=p.m||[],p.m.push(m);let b=new fe(zn(A.out()),No);b.geometry.computeBoundingSphere(),b.matrixAutoUpdate=!1,b.renderOrder=-9,b.sh=!0,i.add(b),(p.s=p.s||[]).push(b)}y=new Ei({position:3,normal:3,c:3,e:1}),A=new Ei({position:3}),w=null};M();for(let m=0;m<I;m++){let b=R=>{let B=p.p[m],[O,N]=p.n[m],D=-N,z=O,L=B[3],P=B[2],G=p.k?1.05:1.25,H=p.c2&&a(B[0]-D*L,B[1]-z*L,P),$=p.c2&&a(B[0]+D*L,B[1]+z*L,P),rt=p.k?1.3:1.7,h=[[-L,P+(H?-.05:G),v],[-L,P-.1,v],[-L*.62,P-rt,f],[L*.62,P-rt,f],[L,P-.1,v],[L,P+($?-.05:G),v]],Pt=[],Q=(lt,ot,Mt,xt)=>Pt.push(R.v({position:[B[0]+D*lt,ot,-(B[1]+z*lt)],normal:Mt,c:xt,e:0}));for(let lt=0;lt+1<h.length;lt++){let ot=h[lt],Mt=h[lt+1],xt=Mt[0]-ot[0],kt=Mt[1]-ot[1],pe=Math.hypot(xt,kt)||1,Zt=[D*kt/pe,-xt/pe,-z*kt/pe],_e=ot[2]===Mt[2]?ot[2]:f;Q(ot[0],ot[1],Zt,_e),Q(Mt[0],Mt[1],Zt,_e)}Q(-L,P,[0,1,0],d[p.k]),Q(L,P,[0,1,0],d[p.k]);for(let lt of p.k?[-2.42,-1.35,1.35,2.42]:[-L+.55,L-.7])Q(lt,P+.04,[0,1,0],u[p.k]),Q(lt+.15,P+.04,[0,1,0],u[p.k]);return Pt},U=b(y);if(w){for(let D=0;D<U.length;D+=2)y.quad(w[D],w[D+1],U[D+1],U[D]);let R=p.p[m-1],B=p.p[m],O=p.n[m-1],N=p.n[m];A.quad(...[[R[0]+O[1]*R[3],R[1]-O[0]*R[3],R[2]],[R[0]-O[1]*R[3],R[1]+O[0]*R[3],R[2]],[B[0]-N[1]*B[3],B[1]+N[0]*B[3],B[2]],[B[0]+N[1]*B[3],B[1]-N[0]*B[3],B[2]]].map(D=>A.v({position:[D[0]+oc*D[2],0,-(D[1]+ac*D[2])]})))}w=U,g(m)&&(M(),m<I-1&&(w=b(y)))}M()});let S={},x=[];for(let p of t.pi){let y=p[0]/10,A=p[1]/10,w=p[2]*Math.PI/180,I=p[4]/10,M=p[5]/10,m=p[6]/10,b=Math.floor(y/400)+","+Math.floor(A/400),U=S[b]||(S[b]=new Ei({position:3,normal:3,c:3,e:1})),R=Math.cos(w),B=Math.sin(w),O,N;if(p[3]){for(let z of[-1,1])Zn(U,y-B*z*2.7,A+R*z*2.7,0,w,1.15,1.15,M-1.9,c);Zn(U,y,A,M-2.3,w,1.4,7.4,1.05,c),O=.6,N=3.3}else{let z=m-M>3,L=z?I:I+5;if(Zn(U,y,A,0,w,2.3,2.6,M-2.6,c),Zn(U,y,A,M-2.9,w,2.3,L*1.5,1.25,c),O=1.2,N=1.35,z){Zn(U,y,A,m-2.9,w,2.3,I*1.5,1.25,c);for(let P of[-1,1])Zn(U,y-B*P*(I+.9),A+R*P*(I+.9),M-2.9,w,1.7,1.2,m-M+1.25,c),Zn(U,y-B*P*(I*.75+.6),A+R*P*(I*.75+.6),M-2.9,w,2.1,I*.55,1.25,c),Zn(U,y-B*P*(I*.75+.6),A+R*P*(I*.75+.6),m-2.9,w,2.1,I*.55,1.25,c)}}let D=[[-O,-N],[O,-N],[O,N],[-O,N]].map(z=>[y+R*z[0]-B*z[1],A+B*z[0]+R*z[1]]);for(let z=0;z<4;z++)x.push([...D[z],...D[(z+1)%4],0])}for(let p in S){let y=new fe(zn(S[p].out()),l);y.geometry.computeBoundingSphere(),y.matrixAutoUpdate=!1,i.add(y)}return{D:e,find:o,segs:x,over:(p,y)=>!!o(p,y),shadow(p){for(let y of e)for(let A of y.s||[])A.visible=p}}}function rp(i,t,e,n){let s=new Ei({position:3});Uv(i,s,t,e.over,n);let r=new fe(zn(s.out()),No);return r.geometry.computeBoundingSphere(),r.matrixAutoUpdate=!1,r.renderOrder=-9,i.add(r),r}function op(i){let t=new Float32Array(i.length*5),e=new Map,n=new Int32Array(i.length),s=0;return i.forEach((r,o)=>{t.set([r[0],r[1],r[2],r[3],r[4]||0],o*5);for(let a=Math.floor(Math.min(r[0],r[2])/mn);a<=Math.floor(Math.max(r[0],r[2])/mn);a++)for(let l=Math.floor(Math.min(r[1],r[3])/mn);l<=Math.floor(Math.max(r[1],r[3])/mn);l++){let c=a*8192+l,f=e.get(c);f||e.set(c,f=[]),f.push(o)}}),(r,o,a,l,c)=>{s++;for(let f=Math.floor(r/mn);f<=Math.floor(a/mn);f++)for(let v=Math.floor(o/mn);v<=Math.floor(l/mn);v++){let d=e.get(f*8192+v);if(d)for(let u of d)n[u]!==s&&(n[u]=s,c(t,u*5))}}}function uu(i,t){let e=hs(i),n=e[e.length-1],s=60,r=new Map;for(let a=1;a<i.length;a++){let l=i[a-1],c=i[a];for(let f=Math.floor((Math.min(l[0],c[0])-40)/s);f<=Math.floor((Math.max(l[0],c[0])+40)/s);f++)for(let v=Math.floor((Math.min(l[1],c[1])-40)/s);v<=Math.floor((Math.max(l[1],c[1])+40)/s);v++){let d=f*8192+v,u=r.get(d);u||r.set(d,u=[]),u.push(a)}}return{p:i,L:e,T:n,near:(a,l,c)=>{let f=999,v=0,d=c?i.map((u,g)=>g).slice(1):r.get(Math.floor(a/s)*8192+Math.floor(l/s));if(d)for(let u of d){let g=i[u-1],S=i[u][0]-g[0],x=i[u][1]-g[1],p=S*S+x*x,y=Jt(((a-g[0])*S+(l-g[1])*x)/p,0,1),A=Math.hypot(g[0]+S*y-a,g[1]+x*y-l);A<f&&(f=A,v=e[u-1]+Math.sqrt(p)*y)}return[v,f]},z:t||(()=>0),at:a=>Ci(i,e,a)}}var Ri=new Nn;function fu(i,t,e){let s=e.nc,r=s*20,o=[],a=(()=>{let v=[ue(new we(19.3,2.35,2.8).translate(0,2.35,0),"#d5dadc"),ue(new we(19.3,.35,2.4).translate(0,3.7,0),"#aab1b4"),ue(new we(18.6,.55,2.2).translate(0,.85,0),"#4a4f53"),ue(new we(19.34,.16,2.84).translate(0,1.72,0),e.c)];for(let d=0;d<4;d++)for(let u of[1,-1])v.push(ue(new we(1.5,1.75,.04).translate(-7.2+d*4.8,2.2,u*1.41),"#b9c0c3")),v.push(ue(new we(1.1,.8,.05).translate(-7.2+d*4.8,2.6,u*1.42),"#34424b",.95));for(let d=0;d<3;d++)for(let u of[1,-1])v.push(ue(new we(2.6,.85,.05).translate(-4.8+d*4.8,2.6,u*1.41),"#34424b",.95));for(let d of[1,-1])v.push(ue(new we(.05,1,1.9).translate(d*9.66,2.75,0),"#263138",.5));return Jn(v)})(),l=hi();for(let v of[1,-1])for(let d=0;d<e.n;d++){let u=new ns(a,l,s);u.frustumCulled=!1,u.visible=!1,i.add(u),o.push({dir:v,m:u,s:(d+(v>0?.35:.8))*t.T/e.n,v:14,wait:0,nx:null,lv:0})}let c=v=>{let d=null;for(let u of e.st){let g=u+v.dir*r/2,S=(g-v.s)*v.dir;S>1&&(d===null||S<(d-v.s)*v.dir)&&(d=g)}return d===null?v.dir*1e9:d};function f(v,d,u){for(let g of o){g.nx===null&&(g.nx=c(g));let S=17,x=(g.nx-g.s)*g.dir;x<150&&(S=Math.max(1.2,Math.sqrt(2*.95*Math.max(0,x))),x<.8&&g.wait<=0&&(g.wait=13,g.nx=null)),g.wait>0&&(g.wait-=v,S=0,g.v=0,g.wait<=0&&(g.nx=c(g)));for(let I of o)if(I!==g&&I.dir===g.dir){let M=(I.s-g.s)*g.dir-r;M>-r&&M<140&&(S=Math.min(S,Math.max(0,(M-40)*.2)))}let p=u(t);if(p!==null){let I=(p-g.s)*g.dir;I>-2&&I<46&&(S=0,I<9&&(g.v=0))}g.v+=Jt(S-g.v,-3.2*v,.9*v),g.s+=g.v*g.dir*v,(g.dir>0?g.s>t.T+r:g.s<-r)&&(g.s=g.dir>0?0:t.T,g.nx=null);let y=t.at(Jt(g.s-g.dir*r/2,0,t.T)),A=Math.hypot(y[0]-d.x,y[1]-d.y)<1500;if(g.m.visible=A,!A)continue;let w=1.9*g.dir;for(let I=0;I<s;I++){let M=g.s-g.dir*(10+I*20);if(M<8||M>t.T-8)Ri.scale.setScalar(0),Ri.position.set(0,-50,0),Ri.rotation.set(0,0,0);else{let m=t.at(M+7),b=t.at(M-7),U=m[0]-m[3]*w,R=m[1]+m[2]*w,B=b[0]-b[3]*w,O=b[1]+b[2]*w,N=t.z(M+7),D=t.z(M-7);Ri.scale.setScalar(1),Ri.position.set((U+B)/2,(N+D)/2,-(R+O)/2),Ri.rotation.order="YZX",Ri.rotation.y=Math.atan2(R-O,U-B),Ri.rotation.z=Math.atan2(N-D,14)}Ri.updateMatrix(),g.m.setMatrixAt(I,Ri.matrix)}g.m.instanceMatrix.needsUpdate=!0}}return{list:o,run:f,LEN:r,tr:t}}function ap(i,t,e){let n=[];for(let v=0;v<8;v++)n.push(ue(new En(.075,.075,.4,6).translate(0,.2+v*.4,0),v%2?"#2b2b2b":"#f0c02c"));let s=Jn(n.concat([ue(new we(.1,.2,1.3).rotateX(.75).translate(0,3.1,0),"#f0c02c"),ue(new we(.1,.2,1.3).rotateX(-.75).translate(.02,3.1,0),"#2b2b2b"),ue(new we(.16,.34,1.1).translate(0,2.3,0),"#2b2b2b")])),r=hi(),o=[0,1].map(()=>hi());o.forEach(v=>{v.uniforms=Object.assign({},Te,{uBrake:{value:0}})});let a=new Ei({position:3,normal:3,c:3,e:1}),l=t.map(v=>{let d=e.near(v[0]/10,v[1]/10),u=e.at(d[0]),g=[u[0],u[1]],S=v[2]/10,x=v[3]*Math.PI/180,p=Math.cos(x),y=Math.sin(x),A=[],w=new dn;Zn(a,g[0],g[1],0,Math.atan2(u[3],u[2]),S+1.2,7.2,.03,Je("#7a7468"));for(let I of[1,-1]){let M=I*y,m=-I*p,b=g[0]+p*I*6.4+M*(S/2+.45),U=g[1]+y*I*6.4+m*(S/2+.45),R=new fe(s,r);R.position.set(b,0,-U),R.rotation.y=Math.atan2(-I*y,-I*p),w.add(R);for(let O of[0,1]){let N=new fe(ue(new is(.15,8,6),"#e8231c",2),o[O]);N.position.set(-.12,2.3,O?.36:-.36),R.add(N)}let B=new fe(Jn([0,1,2,3,4,5].map(O=>ue(new we(.09,.11,(S+.6)/6).translate(0,0,(S+.6)/6*(O+.5)),O%2?"#2b2b2b":"#f0c02c"))),r);B.position.set(0,.95,0),R.add(B),A.push(B),B.seg=[b,U,b-M*(S+.9),U-m*(S+.9),0]}return i.add(w),{q:g,s:d[0],arms:A,d:0,on:!1,g:w}}),c=new fe(zn(a.out()),r);c.matrixAutoUpdate=!1,i.add(c);function f(v,d,u,g){let S=!1;for(let p of l){p.g.visible=Math.abs(p.q[0]-u.x)+Math.abs(p.q[1]-u.y)<900,p.on=g.list.some(A=>{let w=(p.s-A.s)*A.dir,I=w+g.LEN;return w<(A.wait>2?0:130)&&I>-6&&!(A.wait>2&&w>0)}),p.d=Jt(p.d+(p.on?v/2.6:-v/2),0,1),S=S||p.on;let y=p.d*p.d*(3-2*p.d);p.arms.forEach(A=>{A.rotation.x=-(1-y)*1.45})}let x=Math.floor(d*2.2)%2;o[0].uniforms.uBrake.value=S&&x?1:0,o[1].uniforms.uBrake.value=S&&!x?1:0}return{C:l,run:f}}var hc=["#f26a1b","#f7b500","#8f3400","#7a5200"],Fv=i=>{let t=0,e=0,n=[];for(let s=0;s+1<i.length;s+=2)t+=i[s],e+=i[s+1],n.push([t,e]);return n},Ov=(i,t)=>i.some(e=>e[0]<t[0]+t[2]&&t[0]<e[0]+e[2]&&e[1]<t[1]+t[3]&&t[1]<e[1]+e[3]);function lp(i,t,e){let n=t.filter(u=>u.k<2).map(u=>({n:u.n.replace("\u65B0\u5927\u5BAE\u30D0\u30A4\u30D1\u30B9","\u65B0\u5927\u5BAEBP"),no:u.no,k:u.k,p:u.p,id:u.n||u.no})),s=[0,2].map(u=>e[u].p.filter((g,S)=>S%4===0)),r=i.t.map(u=>({n:u[0],c:u[1],sub:u[2],ps:u[3].map(g=>({p:Fv(g[0]),sh:g[1]?[...g[1]].map(x=>x/9):null,ug:g[2]?[...g[2]].map(Number):null}))})),o=i.s.map(u=>({n:u[0],v:u[1]})),a=new Map,l=new Map,c=0,f=(u,g,S)=>{if(!u.o||u.ok!==g){u.ok=g;let x=u.n==="\u526F\u90FD\u5FC3\u7DDA"?-1:1;u.o=u.ps.map(p=>{if(!p.sh)return p.p;let y=Do(p.p,x*S/g);return p.p.map((A,w)=>[A[0]+(y[w][0]-A[0])*p.sh[w],A[1]+(y[w][1]-A[1])*p.sh[w]])})}return u.o};function v(u,g,S,x){let p=S>=200,y=(p?1:.8)*(x>.17?1.35:x<.08?.8:1),A=R=>(R-g.x)*x,w=R=>(g.y-R)*x,I=S/2+12,M=[5.4*y,4.4*y],m=3*y,b=I/x+40;c=x;let U=(R,B,O,N,D)=>{u.beginPath();let z=!1;for(let L=1;L<R.length;L++){let P=R[L-1],G=R[L];if(D&&!D(L)||Math.min(P[0],G[0])>g.x+b||Math.max(P[0],G[0])<g.x-b||Math.min(P[1],G[1])>g.y+b||Math.max(P[1],G[1])<g.y-b){z=!1;continue}z||(u.moveTo(A(P[0]),w(P[1])),z=!0),u.lineTo(A(G[0]),w(G[1]))}u.lineWidth=B,u.strokeStyle=O,u.setLineDash(N||[]),u.stroke()};u.save(),u.lineCap="round",u.lineJoin="round",u.beginPath(),u.arc(0,0,I,0,6.2832),u.clip();for(let R of n)U(R.p,M[R.k]+2.4,"rgba(255,255,255,.95)");for(let R of[1,0])for(let B of n)B.k===R&&U(B.p,M[R],hc[R]);for(let R of s)U(R,1.7*y,"#0b7a4b");u.lineCap="butt";for(let R of r)f(R,x,(M[0]+m)/2+1.2).forEach((B,O)=>{let N=R.ps[O].ug;U(B,m+2.2,"#fff"),N?(U(B,m,R.c,[6*y,2.6*y],D=>N[D]),U(B,m,R.c,null,D=>!N[D])):U(B,m,R.c)});u.setLineDash([]),u.restore();{let R=i.wp;u.save(),u.beginPath(),u.arc(0,0,I,0,6.2832),u.clip(),U(R,2.2*y,"rgba(20,82,58,.8)",[7*y,4*y]),u.restore(),u.setLineDash([])}}function d(u,g,S,x,p){let y=S>=200,A=S/2,w=D=>(D-g.x)*x,I=D=>(g.y-D)*x,M=y?12:10.5,m=A/x,b=(D,z,L,P)=>{if(Math.hypot(Math.abs(D)+L,Math.abs(z)+P)>A-2)return null;let G=[D-L,z-P,L*2,P*2];return Ov(p,G)?null:G},U=(D,z,L,P,G)=>{let H=a.get(D),$=H&&b(w(H[0]),I(H[1]),L,P);if(!$){H=null;let rt=1e9;for(let h of z){if(Math.abs(h[0]-g.x)>m||Math.abs(h[1]-g.y)>m)continue;let Pt=w(h[0]),Q=I(h[1]),lt=Math.abs(Math.hypot(Pt,Q)-G*A);if(lt<rt){let ot=b(Pt,Q,L,P);ot&&(rt=lt,H=h,$=ot)}}H?a.set(D,H):a.delete(D)}return $?(p.push($),[$[0]+L,$[1]+P]):null},R=(D,z,L,P,G)=>{u.font="700 "+G+'px "Noto Sans JP","Hiragino Sans",sans-serif',u.textAlign="center",u.textBaseline="middle",u.lineJoin="round",u.lineWidth=3.4,u.strokeStyle="#fff",u.strokeText(D,z,L+.5),u.fillStyle=P,u.fillText(D,z,L+.5)},B=(D,z)=>{let L=l.get(D);return L||(L=[].concat(...z.map(P=>us(P,30))),l.set(D,L)),L},O=D=>[...D].reduce((z,L)=>z+(L.charCodeAt(0)<256?.62:1),0),N=[];for(let D of o){let z=0,L=0;if(!(Math.abs(D.v[0][1]-g.x)>m||Math.abs(D.v[0][2]-g.y)>m)){for(let P of D.v){let G=r[P[0]],H=w(P[1]),$=I(P[2]),rt=1e9;if(G.sub&&G.o)for(let h of G.o)for(let Pt=1;Pt<h.length;Pt++){let Q=h[Pt-1],lt=h[Pt][0]-Q[0],ot=h[Pt][1]-Q[1],Mt=Math.max(0,Math.min(1,((P[1]-Q[0])*lt+(P[2]-Q[1])*ot)/(lt*lt+ot*ot||1))),xt=Q[0]+lt*Mt,kt=Q[1]+ot*Mt,pe=Math.hypot(xt-P[1],kt-P[2]);pe<rt&&(rt=pe,H=w(xt),$=I(kt))}z+=H/D.v.length,L+=$/D.v.length}Math.hypot(z,L)<A-5&&(N.push([D,z,L]),p.push([z-4,L-4,8,8]))}}n.forEach(D=>{if(D.n){let z=U("r"+D.id,B("r"+D.id,[D.p]),O(D.n)*M/2+2,M/2+1,.62);z&&R(D.n,z[0],z[1],hc[2+D.k],M)}}),r.forEach(D=>{let z=U("t"+D.n,D.pk===c?D.pt:(D.pk=c,D.pt=[].concat(...(D.o||[]).map(L=>us(L,30)))),O(D.n)*M/2+2,M/2+1,.6);z&&R(D.n,z[0],z[1],D.c,M)}),n.forEach(D=>{if(!/^\d+$/.test(D.no))return;let z=y?9:7.5,L=U("n"+D.id,B("r"+D.id,[D.p]),z,z*.92,.4);L&&Bv(u,L[0],L[1],z,D.no)});for(let[D,z,L]of N){let P=r[D.v[0][0]];u.beginPath(),u.arc(z,L,y?3.7:3,0,6.2832),u.fillStyle="#fff",u.fill(),u.lineWidth=y?2.2:1.8,u.strokeStyle=P.c,u.stroke()}if(y)for(let[D,z,L]of N){let G=D.n.length*11/2+1;for(let[H,$]of[[G+6,0],[-G-6,0],[0,-12],[0,12]]){let rt=b(z+H,L+$,G,6);if(rt){p.push(rt),R(D.n,z+H,L+$,"#1c342c",11);break}}}}return{lines:v,names:d}}function Bv(i,t,e,n,s){i.beginPath(),i.moveTo(t-n*.62,e-n*.86),i.quadraticCurveTo(t,e-n*1.02,t+n*.62,e-n*.86),i.quadraticCurveTo(t+n*1.1,e-n*.72,t+n*.9,e-n*.2),i.quadraticCurveTo(t+n*.6,e+n*.62,t+n*.22,e+n*.86),i.quadraticCurveTo(t,e+n,t-n*.22,e+n*.86),i.quadraticCurveTo(t-n*.6,e+n*.62,t-n*.9,e-n*.2),i.quadraticCurveTo(t-n*1.1,e-n*.72,t-n*.62,e-n*.86),i.closePath(),i.lineWidth=2.6,i.lineJoin="round",i.strokeStyle="#fff",i.stroke(),i.fillStyle="#1f4f9e",i.fill(),i.font="700 "+(n*(s.length>2?.86:1.06)).toFixed(1)+"px Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",i.fillText(s,t,e-n*.12)}function cp(i,t,e,n,s,r,o){let l={},c=new de,f=[],v=.35,d=M=>{c.set(M),c.r+c.g+c.b<1.1&&c.offsetHSL(0,0,.18)},u=(M,m)=>{let b=Math.floor(M[0][0]/600)+","+Math.floor(M[0][1]/600),U=l[b]||(l[b]={P:[],C:[],A:[]});for(let R of[0,1,2,0,2,3]){let B=M[R];U.P.push(B[0],(B[2]===void 0?o(B[0],B[1]):B[2])+v,-B[1]),U.C.push(c.r,c.g,c.b),U.A.push(m)}},g=(M,m,b,U,R,B,O)=>{let N=Do(M,m),D=Do(M,b);for(let z=1;z<M.length;z++){if(R&&M[z][2]%(R+B)>R)continue;let L=O?[O[z-1],O[z]]:[void 0,void 0];u([[N[z-1][0],N[z-1][1],L[0]],[D[z-1][0],D[z-1][1],L[0]],[D[z][0],D[z][1],L[1]],[N[z][0],N[z][1],L[1]]],U)}},S=(M,m,b,U,R,B)=>f.push({n:M,sub:m,c:b,ink:U,p:us(R,24).map(O=>[O[0],O[1],B===void 0?o(O[0],O[1]):B])});for(let M of t){if(M.k>1)continue;let m=us(M.p,9),b=M.h;c.set(hc[M.k]),g(m,-b,b,.34),g(m,b-1.5,b+.5,.96),g(m,-b-.5,-b+1.5,.96),M.n&&S(M.n,M.no?"\u56FD\u9053"+M.no+"\u53F7":"",hc[M.k],M.k?"#2b2000":"#fff",M.p)}let x=(M,m,b)=>{d(m),g(M,-4.4,4.4,.45,0,0,b),g(M,3.2,4.9,1,0,0,b),g(M,-4.9,-3.2,1,0,0,b)};x(us(e,9),"#004098"),S("\u6771\u6B66\u6771\u4E0A\u7DDA","","#004098","#fff",e);for(let M of r)x(us(M,9),"#00ac9b"),S("JR\u57FC\u4EAC\u7DDA","","#00907f","#fff",M);{let M=n.p.map((b,U)=>[b[0],b[1],U*8]),m=n.p.map(b=>b[2]+.05);x(M,"#0079c2",m),S("\u90FD\u55B6\u4E09\u7530\u7DDA","\u9AD8\u67B6","#0079c2","#fff",n.p,9)}for(let M of s){let m=us(M.p,7.67);d(M.c),g(Do(m,M.off),-2.1,2.1,1,15,8),(M.off<=0||!s.some(b=>b!==M&&b.off<0&&Lo(b.p[b.p.length>>1],M.p)<60))&&S(M.off<0?"\u6709\u697D\u753A\u7DDA\u30FB\u526F\u90FD\u5FC3\u7DDA":M.n,"\u5730\u4E0B",M.c,"#fff",M.p)}let p={value:0},y=(M,m)=>new Ze({uniforms:{uO:p,uK:{value:M}},transparent:!0,depthWrite:!1,depthFunc:m,side:rn,vertexShader:"attribute vec3 c; attribute float a; varying vec3 vC; varying float vA; varying float vD; void main(){ vC=c; vA=a; vec4 p=viewMatrix*vec4(position,1.); vD=length(p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform float uO; uniform float uK; varying vec3 vC; varying float vA; varying float vD; void main(){ gl_FragColor=vec4(vC, vA*uO*uK*(1.-smoothstep(560.,1050.,vD))); }"}),A=y(.24,rr),w=y(1,ji),I=[];for(let M in l){let m=new Ge,b=l[M];m.setAttribute("position",new We(new Float32Array(b.P),3)),m.setAttribute("c",new We(new Float32Array(b.C),3)),m.setAttribute("a",new We(new Float32Array(b.A),1)),m.computeBoundingSphere();for(let[U,R]of[[A,2.4],[w,2.6]]){let B=new fe(m,U);B.renderOrder=R,B.matrixAutoUpdate=!1,B.visible=!1,i.add(B),I.push(B)}}return{names:f,set(M){p.value=M},get:()=>p.value,show(M,m){for(let b of I){let U=b.geometry.boundingSphere;b.visible=p.value>.01&&Math.hypot(U.center.x-M,-U.center.z-m)<U.radius+1100}}}}var du=null;try{du=window.parent!==window?window.parent.__itb3d:null}catch{du=null}var ln=window.__d3||du||{},hp=ln.url||(i=>"3d/"+i);Se.enabled=!1;var $t=i=>document.querySelector(i),pu=i=>{let t=$t("#load");t.hidden=!1,t.querySelector("p").textContent=i,t.classList.add("ng")},zv=()=>{ln.close?ln.close(null):history.back()};$t("#lx").addEventListener("click",zv);fetch(hp("base.json")).then(i=>{if(!i.ok)throw new Error("base "+i.status);return i.json()}).then(kv).catch(i=>{console.error(i),pu("3D\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u306E\u72B6\u614B\u3092\u78BA\u304B\u3081\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")});function kv(i){let t=ln.touch!==void 0?ln.touch:matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches;document.documentElement.classList.toggle("touch",t);let e;try{e=new ec({canvas:$t("#gl"),antialias:!0,stencil:!0,powerPreference:"high-performance"})}catch(_){throw pu("\u304A\u4F7F\u3044\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u30013D\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3002"),_}e.outputColorSpace=Ts,e.autoClear=!0;let n=Math.min(window.devicePixelRatio||1,2),s=n,r=new As,o=new Tn(60,1,.5,4200);function a(){let _=ln.inset&&ln.inset();_&&["t","rr","b","l"].forEach((C,k)=>document.documentElement.style.setProperty("--"+C,"max(env(safe-area-inset-"+["top","right","bottom","left"][k]+", 0px), "+(_[k]||0)+"px)"))}function l(){a();let _=innerWidth,C=innerHeight;document.documentElement.classList.toggle("sm",_<900||C<480),e.setPixelRatio(s),e.setSize(_,C,!1),o.aspect=_/C,o.fov=_<C?72:56,o.updateProjectionMatrix()}let c=!1;addEventListener("resize",()=>{c=!0}),l();let f=new fe(new is(500,24,12),Zd);f.frustumCulled=!1,f.renderOrder=-20,r.add(f);let v=new fe(new zi(9e3,9e3).rotateX(-Math.PI/2),Wd);v.frustumCulled=!1,v.renderOrder=-10,r.add(v);let d=i.main.map((_,C)=>{let k=Us(_,7);return{n:_[0],no:_[1],k:_[2],f:_[3]/10,h:_[4]/10,md:_[6],lanes:_[5],p:k,bb:lc(k),L:hs(k),un:i.un.filter(X=>X[0]===C).map(X=>[X[1],X[2]])}}),u=Us(i.tj,0),g=uu(u),S=d.findIndex(_=>_.n==="\u5C71\u624B\u901A\u308A"),x=ip(d[S].p,u),p=sp(r,i),y=(()=>{let _=p.D[4],C=_.p.map(X=>[X[0],X[1]]),k=hs(C);return uu(C,X=>{let q=Jt(Math.floor(X/8),0,_.p.length-2),j=Jt((X-k[q])/(k[q+1]-k[q]||1),0,1);return _.p[q][2]+(_.p[q+1][2]-_.p[q][2])*j})})(),A=p.segs.slice(),w=rp(r,x,p,A),I=op(A),M=ap(r,i.x,g),m=M.C;{let _=0,C=0;i.wp=[];for(let k=0;k<i.ward.length;k+=2)_+=i.ward[k],C+=i.ward[k+1],i.wp.push([_,C])}let b=(_,C)=>x.in(_,C)?x.z(x.uv(_,C)[0]):0,U=cp(r,d,u,p.D[4],i.ug.map(_=>({n:_[0],c:_[1],off:_[2],p:Us(_,3)})),i.se.map(_=>Us(_,0)),b),R=!0,B=i.lm,O=new Map,N=ep(r,_=>hp("w/"+_+".json"),i,d.map(_=>({p:_.p,f:_.f,h:_.h,n:_.lanes,md:_.md,un:_.un})),[u],{m:S,s:x.s,R:x.R},{tree:Kd(),pole:$d()},(_,C)=>{if(!C){for(let X of O.get(_.k)||[])r.remove(X),X.geometry.dispose();O.delete(_.k);return}let k=[];for(let[,X,q]of _.ed||[]){let j=[],ft=q.length,pt=0;for(let J=0;J<ft;J++){let K=q[(J+1)%ft];pt+=q[J][0]*K[1]-K[0]*q[J][1]}let vt=pt>0?1:-1;for(let J=0;J<ft;J++){let K=q[J],dt=q[(J+1)%ft],It=Math.hypot(dt[0]-K[0],dt[1]-K[1])||1,Xt=-(dt[1]-K[1])/It*vt*1.5,re=(dt[0]-K[0])/It*vt*1.5,Bt=(dt[0]-K[0])/It*.3,qt=(dt[1]-K[1])/It*.3,Ut=[[K[0]-Bt,K[1]-qt],[dt[0]+Bt,dt[1]+qt],[dt[0]+Bt+Xt,dt[1]+qt+re],[K[0]-Bt+Xt,K[1]-qt+re]].map(ne=>[ne[0],X,-ne[1]]);j.push(...Ut[0],...Ut[1],...Ut[2],...Ut[0],...Ut[2],...Ut[3])}let yt=new Ge;yt.setAttribute("position",new We(new Float32Array(j),3));let it=new fe(yt,D);it.matrixAutoUpdate=!1,it.renderOrder=2,r.add(it),k.push(it)}k.length&&O.set(_.k,k)}),D=new oi({color:16763176,side:2}),z=i.wp;function L(_,C){let k=!1,X=1e9,q=0,j=0;for(let ft=0,pt=z.length-1;ft<z.length;pt=ft++){let vt=z[ft],yt=z[pt];vt[1]>C!=yt[1]>C&&_<(yt[0]-vt[0])*(C-vt[1])/(yt[1]-vt[1])+vt[0]&&(k=!k);let it=yt[0]-vt[0],J=yt[1]-vt[1],K=Jt(((_-vt[0])*it+(C-vt[1])*J)/(it*it+J*J||1),0,1),dt=vt[0]+it*K,It=vt[1]+J*K,Xt=Math.hypot(_-dt,C-It);Xt<X&&(X=Xt,q=dt,j=It)}return k||X<=200?null:[q+(_-q)/X*199.5,j+(C-j)/X*199.5]}let P=[0,0,0,0,0];function G(_,C,k,X){let q=(j,ft)=>{P[0]=j[ft],P[1]=j[ft+1],P[2]=j[ft+2],P[3]=j[ft+3],P[4]=j[ft+4],X(P)};N.segsAt(_-k,C-k,_+k,C+k,q),I(_-k,C-k,_+k,C+k,q)}function H(_,C,k,X){let q=k-_,j=X-C,ft=Math.hypot(q,j)||1,pt=Math.max(1,Math.ceil(ft/20)),vt=1,yt=(it,J)=>{let K=it[J+4];if(K&&(h.lv||K===2||K===4))return;let dt=it[J+2]-it[J],It=it[J+3]-it[J+1],Xt=q*It-j*dt;if(Math.abs(Xt)<1e-9)return;let re=((it[J]-_)*It-(it[J+1]-C)*dt)/Xt,Bt=((it[J]-_)*j-(it[J+1]-C)*q)/Xt;re>0&&re<vt&&Bt>=0&&Bt<=1&&(vt=re)};for(let it=0;it<pt;it++){let J=_+q*it/pt,K=C+j*it/pt,dt=_+q*(it+1)/pt,It=C+j*(it+1)/pt,Xt=[Math.min(J,dt)-.1,Math.min(K,It)-.1,Math.max(J,dt)+.1,Math.max(K,It)+.1];if(N.segsAt(Xt[0],Xt[1],Xt[2],Xt[3],yt),I(Xt[0],Xt[1],Xt[2],Xt[3],yt),vt<(it+1)/pt)break}return vt}function $(_,C,k){let X=N.hAt(_,C),q=p.find(_,C);if(q)for(let j of q){let ft=j[0]+(Math.abs(j[1])>j[2]-.9?j[3]===4?1.05:1.25:.02);ft>X&&k>ft-3&&(X=ft)}if(X<7&&x.in(_,C)){let j=x.z(x.uv(_,C)[0]);k>j-2&&(X=Math.max(X,j))}return X}function rt(_,C,k,X=999){let q=$(_,C,X);for(let j=0;j<8;j++)q=Math.max(q,$(_+Math.cos(j*Hi/8)*k,C+Math.sin(j*Hi/8)*k,X));return q}let h={x:0,y:0,a:0,v:0,s:0,h:70,vh:0,w:0,hit:0,auto:0,g:0,rot:1,mode:0,roof:!1,st:0,lv:0,z:0,pz:0,inn:!1,tm:9},Pt=.42,Q=new dn,lt=new dn;Q.add(lt),Q.scale.setScalar(Pt),r.add(Q);let ot=new dn,Mt=[];ot.rotation.order="YZX",ot.visible=!1,r.add(ot);function xt(_){if(Math.abs(h.x-x.c[0])>40||Math.abs(h.y-x.c[1])>x.R+8){h.lv=h.z=h.pz=0,h.inn=!1;return}let C=x.uv(h.x,h.y),k=Math.abs(C[1])<x.W&&Math.abs(C[0]-x.s)<x.R;if(k?(_||!h.inn)&&(h.lv=_||Math.abs(C[0]-x.s-x.k*C[1])>x.SP?1:0):h.lv=0,h.inn=k,h.lv){let X=Ci(x.p,x.L,C[0]),q=(x.z(C[0]+1)-x.z(C[0]-1))/2;h.z=x.z(C[0]),h.pz=Math.atan(q*(Math.cos(h.a)*X[2]+Math.sin(h.a)*X[3]))}else h.z=h.pz=0}let kt=(_,C)=>h.lv?x.z(x.uv(_,C)[0]):0;(function(){let _="#d9482b",C="#23282c",k="#2f3d47",X=[],q=(vt,yt,it,J,K)=>{let dt=new Ge,It=[],Xt=vt.length,re=(Bt,qt)=>{let Ut=vt[Bt%Xt];return[Ut[0],Ut[1],qt*(Ut[2]===void 0?yt:Ut[2])]};for(let Bt=0;Bt<Xt;Bt++){let qt=re(Bt,1),Ut=re(Bt+1,1),ne=re(Bt+1,-1),Ye=re(Bt,-1);It.push(...qt,...Ye,...ne,...qt,...ne,...Ut)}for(let Bt of[1,-1])for(let qt=1;qt+1<Xt;qt++){let Ut=[re(0,Bt),re(qt,Bt),re(qt+1,Bt)];Bt<0&&Ut.reverse(),It.push(...Ut[0],...Ut[1],...Ut[2])}return dt.setAttribute("position",new We(new Float32Array(It),3)),dt.computeVertexNormals(),ue(Object.assign(dt),J,K)};X.push(q([[1.86,.3,.74],[1.92,.52,.8],[1.84,.8,.8],[.98,.95,.8],[-1.62,.98,.8],[-1.8,.9,.8],[-1.86,.52,.8],[-1.8,.3,.76]],.8,.8,_)),X.push(q([[1.02,.94,.74],[.36,1.46,.62],[-1.3,1.5,.62],[-1.66,.96,.74]],.7,.6,k)),X.push(q([[.34,1.45,.64],[.26,1.545,.6],[-1.22,1.58,.6],[-1.36,1.49,.64]],.6,.6,"#f4f1ea"));for(let vt of[1,-1])X.push(ue(new we(.07,.52,.05).rotateZ(-.05).translate(-.42,1.2,vt*.7).rotateX(0),"#f4f1ea")),X.push(ue(new we(.13,.12,.16).translate(.74,1.02,vt*.86),_));X.push(ue(new we(3.3,.12,1.5).translate(0,.27,0),C)),X.push(ue(new we(.06,.16,.9).translate(1.9,.47,0),C));for(let vt of[1,-1])X.push(ue(new we(.1,.15,.34).translate(1.86,.68,vt*.56),"#fff6dc",1)),X.push(ue(new we(.08,.2,.28).translate(-1.83,.76,vt*.6),"#e01b1b",2));X.push(ue(new we(.03,.17,.34).translate(-1.87,.52,0),"#f3c72f")),X.push(ue(new we(.03,.17,.34).translate(1.935,.34,0),"#f3c72f"));let j=hi({defines:{CAR:1}}),ft=new fe(Jn(X),j);ot.add(ft);let pt=Jn([ue(new En(.31,.31,.21,16).rotateX(Math.PI/2),"#1d1f21"),ue(new En(.18,.18,.22,10).rotateX(Math.PI/2),"#c9ced1"),ue(new we(.05,.3,.225),"#8a9094")]);for(let[vt,yt]of[[1.2,.72],[1.2,-.72],[-1.18,.72],[-1.18,-.72]]){let it=new dn,J=new fe(pt,j);it.position.set(vt,.31,yt),it.add(J),ot.add(it),Mt.push([it,J,vt>0])}})();let pe=new dn,Zt=new dn,_e=new oi({color:1778214,transparent:!0,opacity:.16,depthWrite:!1,side:2});(function(){let _="#d9482b",C="#f4f1ea",k="#2a3034",X="#31434f",q=[],j=(it,J,K,dt,It,Xt,re,Bt)=>q.push(ue(new is(1,18,12).scale(dt,It,Xt).translate(it,J,K),re,Bt)),ft=(it,J,K,dt,It,Xt,re,Bt)=>q.push(ue(new we(dt,It,Xt).translate(it,J,K),re,Bt));j(.3,1.55,0,2.35,1.02,1,_),j(.1,1.2,0,2.2,.72,.98,C),j(1.35,1.72,0,1.32,.8,.9,X),j(-.6,2.35,0,1.25,.42,.56,_),q.push(ue(new En(.17,.4,4.6,12).rotateZ(Math.PI/2).translate(-4.1,1.9,0),_)),q.push(ue(new En(.182,.215,.6,12).rotateZ(Math.PI/2).translate(-5.4,1.9,0),C));{let it=new Cs;it.moveTo(-6,1.75),it.lineTo(-6.75,3.15),it.lineTo(-7.2,3.15),it.lineTo(-6.75,1.75),it.lineTo(-6.95,1.05),it.lineTo(-6.6,1.05),it.closePath();for(let J of[-.05,.05]){let K=new dr(it).translate(0,0,J);q.push(ue(K,_))}}ft(-5.3,1.95,0,.55,.06,1.9,C),ft(-.35,2.75,0,.16,.5,.16,k);for(let it of[.95,-.95])ft(.2,.06,it,3.9,.09,.09,k),ft(2.25,.16,it,.42,.09,.09,k),ft(1.1,.42,it*.85,.09,.75,.09,k),ft(-.8,.42,it*.85,.09,.75,.09,k),ft(-.05,1.62,it*1.02,.95,.62,.05,X);j(-7.05,3.1,0,.1,.1,.1,"#e01b1b",1),j(.6,.55,0,.12,.12,.12,"#fff6dc",1);let pt=hi({defines:{CAR:1}});lt.add(new fe(Jn(q),pt));let vt=[];for(let it=0;it<3;it++)vt.push(ue(new we(4.9,.045,.27).translate(2.55,0,0).rotateY(it*Hi/3),"#33393d"));vt.push(ue(new En(.2,.24,.2,10),k)),pe.add(new fe(Jn(vt),pt));let yt=new fe(new cr(5,40).rotateX(-Math.PI/2),_e);yt.renderOrder=6,pe.add(yt),pe.position.set(-.35,3.02,0),lt.add(pe),Zt.add(new fe(Jn([ue(new we(1.5,.12,.03),"#33393d"),ue(new we(.12,1.5,.03),"#33393d")]),pt)),Zt.position.set(-6.85,2.45,.17),lt.add(Zt),lt.position.y=-.02})();for(let _ of[Q,ot])_.traverse(C=>{C.isMesh&&!C.material.transparent&&(C.material.transparent=!0,C.renderOrder=3)});let ve=new fe(new cr(1,28).rotateX(-Math.PI/2),new oi({color:660496,transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));ve.renderOrder=4,r.add(ve);let le=(_,C)=>i.s.filter(k=>k[1].some(X=>X[0]===C)).map(k=>{let X=k[1].find(j=>j[0]===C),q=_.near(X[1],X[2],!0);return k[0]==="\u5927\u5C71"?m[0].s-112:q[1]<60?q[0]:null}).filter(k=>k!==null),Oe=fu(r,g,{nc:10,c:"#3f7f8c",st:le(g,0),n:5}),Fe=fu(r,y,{nc:8,c:"#0079c2",st:le(y,1),n:2}),Ke=(_,C)=>g.near(_,C),Le=()=>{let _=Ke(h.x,h.y);return _[1]<4.4&&h.h<5&&!h.lv?_[0]:null},Rn=()=>{let _=y.near(h.x,h.y);return _[1]<4.4&&Math.abs(h.h-y.z(_[0]))<3?_[0]:null};function nn(_){Oe.run(_,h,Le),Fe.run(_,h,Rn)}function gn(_,C){M.run(_,C,h,Oe)}let Ee={f:0,s:0,u:0},De={},Z=400,xn=.35;function ze(_){let C=p.D[_[3]].n[_[4]],k=Math.atan2(C[1],C[0]),X=Jt(_[1],-(_[2]-2.6),_[2]-2.6)-_[1],q=Math.cos(k-h.a)<0?Math.PI:0;return{x:h.x-C[1]*X,y:h.y+C[0]*X,a:k+q,ok:!0}}let Qt=null,Tt=_=>{let C=Jt(_,0,1);return C*C*(3-2*C)};function $e(_){if(!Qt){let X=N.hAt(h.x,h.y),q=p.find(h.x,h.y),j=q?q.filter(J=>J[0]>X&&J[0]<h.h+1).sort((J,K)=>K[0]-J[0])[0]:null,ft=j?ze(j):Et(h.x,h.y,h.a,X>.5?150:25),pt=ft.ok?ft:h,vt=Math.hypot(pt.x-h.x,pt.y-h.y),yt=0;for(let J=0;J<=12;J++)yt=Math.max(yt,N.hAt(h.x+(pt.x-h.x)*J/12,h.y+(pt.y-h.y)*J/12));let it=x.in(pt.x,pt.y)?x.z(x.uv(pt.x,pt.y)[0]):0;Qt={x0:h.x,y0:h.y,a0:h.a,h0:h.h,x:pt.x,y:pt.y,a:Math.atan2(Math.sin(pt.a-h.a),Math.cos(pt.a-h.a)),h:j?$(pt.x,pt.y,j[0]+1):ft.ok?it:$(h.x,h.y,h.h),m:!j&&vt>2&&yt>.5?Math.min(h.h,yt+2):null,k:0,T:Jt(.5+(h.h-h.g)*.0022+vt*.004,.55,1.2)}}Qt.k+=_/Qt.T;let C=Qt.k,k=Tt(C/(Qt.m===null?.8:.6));h.x=Qt.x0+(Qt.x-Qt.x0)*k,h.y=Qt.y0+(Qt.y-Qt.y0)*k,h.a=Qt.a0+Qt.a*k,h.v*=Math.exp(-_*8),h.s*=Math.exp(-_*8),h.vh=0,h.w=0,h.h=Qt.m===null?Qt.h0+(Qt.h-Qt.h0)*Tt(C):C<.5?Qt.h0+(Qt.m-Qt.h0)*Tt(C/.5):Qt.m+(Qt.h-Qt.m)*Tt((C-.5)/.5),C>=1&&(h.h=Qt.h,Qt=null,V())}function ie(_){h.tm+=_,h.mode?ht(_):ce(_)}function ce(_){let C=Ut=>De[Ut]?1:0,k=Jt(Ee.f+C("up")-C("dn"),-1,1),X=Jt(Ee.s+C("rt")-C("lf"),-1,1),q=C("sr")-C("sl"),j=Jt(Ee.u+C("hi")-C("lo"),-1,1);h.g=rt(h.x,h.y,xn,h.h);let ft=h.h-h.g;if((j<0&&h.auto!==1||j>0&&h.auto!==2)&&(h.auto=0),h.auto===1){$e(_);return}Qt=null,h.auto===2&&(j=Jt((h.up-h.h)/9,.2,1),h.h>h.up-.6&&(h.auto=0));let pt=Jt(ft/3,.15,1),vt=(30+Math.min(h.h,300)*.22)*pt,yt=(Ut,ne,Ye,wn)=>Ut+Jt(ne-Ut,-wn*_,Ye*_),it=k>0?k*vt:k*13*pt,J=q*13*pt,K=h.v>0&&k<=0&&k<0?30:13;h.v=yt(h.v,it,h.v<0?18:14,K),h.s=yt(h.s,J,12,12),h.w+=(-X*1.25/(1+Math.abs(h.v)*.012)-h.w)*Math.min(1,_*4.5),h.a+=h.w*_;{let Ut=j>0?j*(16+Math.min(h.h,200)*.05):j*(14+ft*1.7);h.vh=yt(h.vh,Ut,h.vh<0?160:34,120),h.h=h.vh<0?Math.max(h.g,h.h+h.vh*_):h.h+h.vh*_}if(h.h>Z&&(h.h=Z,h.vh=0),h.vh<=0&&h.h-h.g<.12&&h.auto!==2&&j<0){V();return}h.h<=h.g&&(h.h=Math.min(h.g,h.h+Math.max(0,-h.vh)*_+15*_),h.vh=Math.max(0,h.vh));let dt=Math.cos(h.a),It=Math.sin(h.a),Xt=(dt*h.v+It*h.s)*_,re=(It*h.v-dt*h.s)*_,Bt=(Ut,ne)=>rt(Ut,ne,xn,h.h)<=h.h+.25;if(Bt(h.x+Xt,h.y+re))h.x+=Xt,h.y+=re;else{let Ut=Math.hypot(h.v,h.s);Ut>5&&(h.hit=Math.min(1,Ut/22)),Bt(h.x+Xt,h.y)?h.x+=Xt:Bt(h.x,h.y+re)&&(h.y+=re);let ne=Math.exp(-_*7);h.v*=ne,h.s*=ne,h.wall=performance.now()}let qt=L(h.x,h.y);qt&&(h.x=qt[0],h.y=qt[1],h.v*=1-3*_,h.s*=1-3*_,h.edge=!0)}let F=.45,T=[1.12,0,-1.12];function tt(_,C,k){if(_[4]===2&&!h.lv||_[4]===3&&h.lv)return;let X=h.x+Math.cos(h.a)*T[C],q=h.y+Math.sin(h.a)*T[C],j=_[2]-_[0],ft=_[3]-_[1],pt=Jt(((X-_[0])*j+(q-_[1])*ft)/(j*j+ft*ft||1),0,1),vt=X-(_[0]+j*pt),yt=q-(_[1]+ft*pt),it=Math.hypot(vt,yt);it<F&&it>1e-4&&k(vt/it,yt/it,F-it,C)}let _t=_=>_[4]===2&&!h.lv||_[4]===3&&h.lv;function ut(_,C){let k=!1,X=Math.hypot(C[0]-_[0],C[1]-_[1])/2+.1;return G((_[0]+C[0])/2,(_[1]+C[1])/2,X,q=>{if(k||_t(q))return;let j=(vt,yt,it,J)=>(yt[0]-vt[0])*(J-vt[1])-(yt[1]-vt[1])*(it-vt[0]),ft=[q[0],q[1]],pt=[q[2],q[3]];j(_,C,q[0],q[1])*j(_,C,q[2],q[3])<0&&j(ft,pt,_[0],_[1])*j(ft,pt,C[0],C[1])<0&&(k=!0)}),k}let bt=(_,C,k)=>[1.12,0,-1.12].map(X=>[_+Math.cos(k)*X,C+Math.sin(k)*X]),At=(_,C)=>N.inB(_,C);function ct(){let _=(q,j)=>{let ft=j[2]-j[0],pt=j[3]-j[1],vt=Jt(((q[0]-j[0])*ft+(q[1]-j[1])*pt)/(ft*ft+pt*pt||1),0,1);return Math.hypot(q[0]-j[0]-ft*vt,q[1]-j[1]-pt*vt)},C=(q,j,ft)=>{let pt=bt(q,j,ft);if(ut(pt[0],pt[2]))return!1;let vt=9;return G(q,j,3.2,yt=>{_t(yt)||(vt=Math.min(vt,_(pt[0],yt),_(pt[1],yt),_(pt[2],yt),_([yt[0],yt[1]],[...pt[0],...pt[2]]),_([yt[2],yt[3]],[...pt[0],...pt[2]])))}),vt>.8},k=At(h.x,h.y);if(!k&&C(h.x,h.y,h.a))return;for(let q=0;q<13;q+=.7)for(let j=0;j<(q?18:1);j++){let ft=h.x+Math.cos(j*Hi/18)*q,pt=h.y+Math.sin(j*Hi/18)*q;if(!(k?At(ft,pt):q&&ut([h.x,h.y],[ft,pt]))){for(let vt of[0,1,-1,2,-2,3,-3,4])if(C(ft,pt,h.a+vt*Math.PI/8)){h.x=ft,h.y=pt,h.a+=vt*Math.PI/8;return}}}let X=Et(h.x,h.y,h.a);h.x=X.x,h.y=X.y,h.a=X.a}function ht(_){if((De.hi||Ee.u>0)&&h.tm>.5){at();return}let C=Math.max(Ee.f,De.up?1:0,0),k=Math.max(-Ee.f,De.dn?1:0,0),X=Jt(Ee.s+(De.rt?1:0)-(De.lf?1:0),-1,1);h.st+=(X-h.st)*Math.min(1,_*(Math.abs(X)<.05?9:6));let q=0,j=h.v;C&&(q+=j<-.2?9*C:5.2*C*(1-Math.pow(Math.max(0,j)/17,2))),k&&(q-=j>.25?10.5*k:3*k*(j>-4.4?1:0));let ft=(C||k&&j<.25?.25:1.15)+.006*j*j,pt=j+q*_;h.v=Math.abs(pt)<ft*_&&!C&&!k?0:pt-Math.sign(pt)*ft*_;let vt=.6/(1+Math.pow(Math.abs(h.v)/8.2,2)*.95),yt=h.st*vt,it=h.x,J=h.y,K=h.a;if(h.a-=h.v*Math.tan(yt)/2.45*_,h.x+=Math.cos(h.a)*h.v*_,h.y+=Math.sin(h.a)*h.v*_,h.roof){let Bt=Math.cos(h.a),qt=Math.sin(h.a),Ut=(Ye,wn)=>Math.max($(Ye+Bt*1.5,wn+qt*1.5,h.h),$(Ye-Bt*1.5,wn-qt*1.5,h.h),$(Ye,wn,h.h))>h.h+.6;Ut(h.x,h.y)&&!Ut(it,J)&&(Ut(h.x,J)?Ut(it,h.y)?(h.x=it,h.y=J):h.x=it:h.y=J,Math.abs(h.v)>4&&(h.hit=.4),h.v*=Math.exp(-_*9)),h.g=$(h.x,h.y,h.h),h.h>h.g+.02&&(h.vh-=16*_,h.h+=h.vh*_),h.h<=h.g+.02&&(h.vh<-5&&(h.hit=Math.min(1,-h.vh/20)),h.h=h.g,h.vh=0,h.g<7&&(h.g<.1||x.in(h.x,h.y))&&(h.roof=!1,xt(!0),h.h=h.z,ct(),xt(!0),h.h=h.z));let ne=L(h.x,h.y);ne&&(h.x=ne[0],h.y=ne[1],h.edge=!0),h.pz=0;return}h.v-=9.8*Math.sin(h.pz)*_*.35,xt(),h.h=h.g=h.z;let dt=0,It=Math.cos(h.a),Xt=Math.sin(h.a),re=(Bt,qt,Ut,ne)=>{h.x+=Bt*Ut,h.y+=qt*Ut;let Ye=It*qt-Xt*Bt;ne!==1&&(h.a+=Jt(Ye*Ut*(ne===0?1:-1)*.55,-.05,.05));let wn=-(Bt*It+qt*Xt)*Math.sign(h.v||1);wn>.15?(dt=Math.max(dt,wn*Math.abs(h.v)),h.v*=1-Jt(wn*wn*1.15,0,.96)):h.v*=1-.5*_};for(let Bt=0;Bt<2;Bt++)for(let qt=0;qt<3;qt++)G(h.x,h.y,3.2,Ut=>tt(Ut,qt,re));if(Ke(h.x,h.y)[1]>5)for(let Bt of m)Bt.d>.6&&Math.abs(Bt.q[0]-h.x)+Math.abs(Bt.q[1]-h.y)<30&&Bt.arms.forEach(qt=>{for(let Ut=0;Ut<3;Ut++)tt(qt.seg,Ut,re)});for(let Bt of Oe.list){if(!Bt.m.visible||h.lv)continue;let qt=Ke(h.x,h.y);if(qt[1]>5)continue;let Ut=(Bt.s-qt[0])*Bt.dir;if(Ut>-1.5&&Ut<Oe.LEN+1.5){let ne=g.at(qt[0]),Ye=1.9*Bt.dir,wn=ne[0]-ne[3]*Ye,Vs=ne[1]+ne[2]*Ye,Yo=(h.x-wn)*-ne[3]+(h.y-Vs)*ne[2];if(Math.abs(Yo)<3){let Bu=Yo>=0?1:-1;h.x+=-ne[3]*Bu*(3-Math.abs(Yo)),h.y+=ne[2]*Bu*(3-Math.abs(Yo)),h.v*=.9}}}{let Bt=bt(it,J,K),qt=bt(h.x,h.y,h.a);(ut(qt[0],qt[2])||Bt.some((Ut,ne)=>ut(Ut,qt[ne])))&&(dt=Math.max(dt,Math.abs(h.v)),h.x=it,h.y=J,h.a=K,h.v*=-.15)}{let Bt=L(h.x,h.y);Bt&&(h.x=Bt[0],h.y=Bt[1],h.v*=.9,h.edge=!0)}dt>1.2&&(h.hit=Math.min(1,dt/9))}let wt=null;function Vt(){h.tm=0,h.w=0,wt=jt?null:[o.position.clone(),te.clone()]}function V(){Vt(),h.mode=1,h.auto=0,Qt=null,h.vh=0,h.s=0,h.st=0,h.v=Jt(h.v,-3,9),h.h=h.g=$(h.x,h.y,h.h+.5);{let _=p.find(h.x,h.y),C=_&&_.find(k=>Math.abs(k[0]-h.h)<1.6);if(C&&Math.abs(C[1])>C[2]-2.4){let k=p.D[C[3]],X=k.n[C[4]],q=(Math.abs(C[1])-(C[2]-2.4))*Math.sign(C[1]);h.x+=X[1]*q,h.y-=X[0]*q,h.h=h.g=$(h.x,h.y,h.h+2)}}h.roof=h.g>.1&&!(h.g<7&&x.in(h.x,h.y)),h.lv=h.z=h.pz=0,h.roof||(xt(!0),h.h=h.z,ct(),xt(!0),h.h=h.z),Bs(t?"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002\u300C\u96E2\u9678\u300D\u3067\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059":"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002W\u30AD\u30FC\u3067\u96E2\u9678\u3057\u3066\u3001\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059",2600),gt()}function at(){Vt(),h.mode=0,h.roof=!1,h.v=Jt(h.v,-6,12),h.g=$(h.x,h.y,h.h),h.h+=.12,h.vh=9,h.auto=2,h.up=Math.min(Z,Math.max(h.h+14,rt(h.x,h.y,5)+6)),h.lv=0,gt()}function gt(){$t("#gt").textContent=h.mode?"\u96E2\u9678":"\u4E0A\u6607",$t("#brk").style.visibility=h.mode?"hidden":"",$t("#bk b").textContent=h.mode?"\u96E2\u9678":"\u7740\u9678",document.documentElement.classList.toggle("drv",!!h.mode)}function St(_,C){if(At(_,C))return!1;let k=!0;return G(_,C,1.5,X=>{let q=X[2]-X[0],j=X[3]-X[1],ft=Jt(((_-X[0])*q+(C-X[1])*j)/(q*q+j*j||1),0,1);Math.hypot(X[0]+q*ft-_,X[1]+j*ft-C)<1.15&&(k=!1)}),k}function Et(_,C,k,X=260){let q=[],j=(it,J,K)=>{let dt=hs(it);for(let It=1;It<dt[dt.length-1]-1;It+=2){let Xt=Ci(it,dt,It),re=Math.hypot(Xt[0]-_,Xt[1]-C)-(K?K.h:0);re<X&&q.push({d:re,a:Xt,m:K,w:J})}};for(let it of d)Tr(it.bb,_,C,X+20)&&Lo([_,C],it.p)<X+it.h&&j(it.p,0,it);for(let it of N.CK.values())if(it.rd&&Math.abs((it.i+.5)*ae-_)<ae&&Math.abs((it.j+.5)*ae-C)<ae)for(let J of it.rd)J.w>=3.4&&Tr(J.b||(J.b=lc(J.p)),_,C,X)&&j(J.p,J.w,null);q.sort((it,J)=>it.d-J.d);let ft=q.slice(0,300).find(it=>(it.m||!x.in(it.a[0],it.a[1]))&&!L(it.a[0],it.a[1])&&St(it.a[0],it.a[1]))||(X<200?null:q[0]);if(!ft)return{x:_,y:C,a:k||0,ok:!1};let pt=Math.atan2(ft.a[3],ft.a[2]);k!==void 0&&Math.cos(pt-k)<0&&(pt+=Math.PI);let vt=ft.a[0],yt=ft.a[1];if(ft.m){let it=ft.m===d[S]?8.1:Math.max(2,ft.m.h-5.2);vt-=Math.sin(pt)*it,yt+=Math.cos(pt)*it}return{x:vt,y:yt,a:pt,ok:!0}}function Lt(_){h.x=_.x,h.y=_.y,h.a=_.a,h.v=h.s=h.vh=h.w=h.st=0,h.auto=0,h.mode=0,h.roof=!1,h.lv=0,Qt=null,gt(),h.g=rt(_.x,_.y,xn),h.h=Math.max(_.h===void 0?70:_.h,rt(_.x,_.y,6)+(_.h===void 0?14:0)),mt=_.a,jt=!0}let Ot=0,mt=0,jt=!0,Ht=new Y,Dt=new Y,te=new Y,Ve=0,je=7;function ps(){if(!wt)return;let _=Jt(1-h.tm/.42,0,1),C=_*_*(3-2*_);if(!C){wt=null;return}o.position.lerp(wt[0],C),te.lerp(wt[1],C),o.lookAt(te)}function Er(_){let C=h.a-mt;C=Math.atan2(Math.sin(C),Math.cos(C)),mt+=C*(jt?1:1-Math.exp(-_*(3+Math.abs(h.v)*.12)));let k=Math.cos(h.a),X=Math.sin(h.a),q=o.aspect<1,j=(re,Bt)=>h.roof?h.h:kt(re,Bt);if(o.up.set(0,1,0),ot.visible=Ot!==1,Ot===1){o.position.set(h.x+k*.25,h.h+1.28,-(h.y+X*.25)),te.set(h.x+k*12,j(h.x+k*12,h.y+X*12)+1.05,-(h.y+X*12)),o.lookAt(te),jt=!1;return}if(Ot===2){let re=Xi(),Bt=re/Math.tan(qi());Ht.set(h.x-Math.cos(mt)*Bt,h.h+re,-(h.y-Math.sin(mt)*Bt)),jt||h.tm<.9?o.position.copy(Ht):o.position.lerp(Ht,1-Math.exp(-_*6)),te.set(h.x,h.h,-h.y),o.lookAt(te),ps(),jt=!1;return}let ft=Math.cos(mt),pt=Math.sin(mt),vt=Jt(kn,.7,2.4),yt=((q?12:10.8)+Math.abs(h.v)*.1)*vt,it=h.roof?1:H(h.x,h.y,h.x-ft*(yt+.6),h.y-pt*(yt+.6)),J=Math.max(1.4,it*(yt+.6)-.6);(jt||!(je>.5&&je<40))&&(je=Math.min(yt,J)),je+=(Math.min(yt,J)-je)*(J<je?1-Math.exp(-_*14):(1-Math.exp(-_*4.2))*.6);let K=3.7*vt+(yt-je)*.5,dt=h.x-ft*je,It=h.y-pt*je,Xt=(h.h+j(dt,It))/2;o.position.set(dt,Xt+K,-It),te.set(h.x+ft*5.5,j(h.x+ft*5.5,h.y+pt*5.5)+1.15,-(h.y+pt*5.5)),o.lookAt(te),ps(),h.hit>.01&&(o.position.y+=Math.sin(performance.now()*.06)*.1*h.hit,h.hit*=Math.exp(-_*7)),jt=!1}function uc(_){if(Q.visible=!h.mode,ot.visible=!!h.mode,h.mode){Er(_);return}let C=h.a-mt;C=Math.atan2(Math.sin(C),Math.cos(C)),mt+=C*(jt?1:1-Math.exp(-_*3.4));let k=Math.cos(h.a),X=Math.sin(h.a),q=Math.cos(mt),j=Math.sin(mt),ft=o.aspect<1,pt=jt?1:1-Math.exp(-_*9);if(o.up.set(0,1,0),lt.visible=Ot!==1,Ot===1){let It=Math.sin(lt.rotation.z)*26;o.position.set(h.x+k*.8,h.h+.9,-(h.y+X*.8)),o.lookAt(h.x+k*42,h.h+1.7-Math.min(h.h*.26,15)+It*.35,-(h.y+X*42)),o.rotateZ(-lt.rotation.x*.55),jt=!1;return}if(Ot===2){let It=Xi(),Xt=It/Math.tan(qi());Ht.set(h.x-q*Xt,h.h+It,-(h.y-j*Xt)),o.position.lerp(Ht,jt||h.tm<.9?1:1-Math.exp(-_*6)),te.set(h.x,h.h,-h.y),o.lookAt(te),ps(),jt=!1;return}let vt=Jt(kn,.55,3),yt=(ft?25:20)*vt,it=h.x-q*yt,J=h.y-j*yt,K=6.6*vt;K=Math.max(K,Math.min(26,rt(it,J,2)+2.5-h.h)),Ve+=(K-Ve)*(jt?1:1-Math.exp(-_*5));let dt=h.auto===1;Ht.set(it,h.h+Ve,-J),o.position.lerp(Ht,jt||h.tm<.9?1:1-Math.exp(-_*(dt?45:12))),Dt.set(h.x+q*30,h.h+3-Math.min(h.h*.21,20),-(h.y+j*30)),te.lerp(Dt,h.tm<.9?1:dt?1-Math.exp(-_*45):pt),o.lookAt(te),ps(),h.hit>.01&&(o.position.y+=Math.sin(performance.now()*.05)*.35*h.hit,h.hit*=Math.exp(-_*6)),jt=!1}let ui=0,kn=1,Gn=1,Pn=!1,Uo=["\u5199\u771F","\u7D75"],Xi=()=>(o.aspect<1?128:98)*kn,qi=()=>Jt(.8+Math.log(kn)*.36,.55,1.36),Vn=cu(e,18,t?10:14,6,Te.uPh,Te.uPm),Hn=cu(e,15,6,3,Te.uPf,Te.uPn),Kn=(function(){let _=new dn,C=(X,q,j,ft)=>{let pt=new fe(X.rotateX(-Math.PI/2),new oi({color:q,transparent:!0,opacity:j,depthTest:!1,depthWrite:!1}));pt.renderOrder=ft,pt.frustumCulled=!1,_.add(pt)},k=X=>{let q=new Cs;return q.moveTo(1.62+X,0),q.lineTo(1.08-X*.6,.36+X),q.lineTo(1.08-X*.6,-.36-X),q.closePath(),new dr(q)};return C(new fr(.8,1.06,48),16777215,.95,20),C(new fr(.86,1,48),14239787,1,21),C(k(.07),16777215,.95,20),C(k(0),14239787,1,21),_.visible=!1,r.add(_),_})();function Cr(_){ui=_,$t("#ph b").textContent=Uo[_],Pi()}function Pi(){$t("#zi").hidden=$t("#zo").hidden=Ot===1;let _=$t("#cr");_.hidden=ui!==0&&!Pn&&!Oo,_.classList.toggle("ng",Pn);let C=Pn?"\u822A\u7A7A\u5199\u771F\u3092\u8AAD\u307F\u8FBC\u3081\u3066\u3044\u307E\u305B\u3093":(ui?"\u5730\u56F3":Oo?"\u822A\u7A7A\u5199\u771F\u30FB\u5730\u56F3":"\u822A\u7A7A\u5199\u771F")+"\uFF1A\u56FD\u571F\u5730\u7406\u9662\uFF08\u5730\u7406\u9662\u30BF\u30A4\u30EB\uFF09";_.textContent!==C&&(_.textContent=C)}function fi(_){Gn=Jt(Gn*_,.42,3.6)}let bn=_=>'<svg viewBox="0 0 24 24" fill="none" stroke="#14523a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+_+"</svg>",Yi={tree:bn('<path d="M12 21v-7M12 14c-4 0-6-2.400-6-5.200C6 5.900 8.500 3 12 3s6 2.900 6 5.800C18 11.600 16 14 12 14zM12 11l2.500-2"/>'),muse:bn('<path d="M4 9l8-5 8 5M5 9h14M6.500 9v8M10.200 9v8M13.800 9v8M17.500 9v8M4.500 20h15M5 17h14"/>'),book:bn('<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500v13"/>'),hist:bn('<path d="M4 7c3 1 13 1 16 0M5.500 11h13M7.500 7.500V20M16.500 7.500V20"/>'),sport:bn('<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17M5 6.500c3.500 3 3.500 8 0 11M19 6.500c-3.500 3-3.500 8 0 11"/>'),onsen:bn('<path d="M5 14c-2.500 5 16.500 5 14 0M9 4c-1.500 2 1.500 3 0 5.500M12.500 3c-1.500 2.500 1.500 4 0 7M16 4c-1.500 2 1.500 3 0 5.500"/>'),eki:bn('<rect x="5.5" y="3" width="13" height="13.5" rx="3"/><path d="M5.5 10h13M9 13.4h.01M15 13.4h.01M8.5 20.5l2-4M15.5 20.5l-2-4"/>'),gov:bn('<path d="M4 20h16M6 20V9h12v11M9 9V5h6v4M9.5 12.5h.01M14.5 12.5h.01M10.5 20v-4h3v4"/>'),hall:bn('<path d="M4 20h16M5 20V10l7-5 7 5v10M9 20v-6M12 20v-6M15 20v-6"/>'),hosp:bn('<rect x="5" y="4" width="14" height="16.5" rx="1.5"/><path d="M9.5 8v7M14.5 8v7M9.5 11.5h5"/>'),shop:bn('<path d="M4 9l1.5-4.5h13L20 9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M5.5 12v8h13v-8M10 20v-5h4v5"/>'),zoo:bn('<ellipse cx="12" cy="15.5" rx="4.2" ry="3.6"/><path d="M6.2 11.5v.01M9.6 7.6v.01M14.4 7.6v.01M17.8 11.5v.01" stroke-width="4"/>'),jct:bn('<path d="M9 21L10.5 13C10.5 9 8 8 5.5 5M15 21l-1.5-8c0-4 2.5-5 5-8M12 20v-2M12 14.5v-1.5"/>')};for(let _ in B.ic)Yi[_]='<svg viewBox="0 0 48 48">'+B.ic[_]+"</svg>";let ms={};for(let _ in Yi){let C=new Image;C.src="data:image/svg+xml,"+encodeURIComponent(Yi[_].replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')),ms[_]=C}let gs=(_,C)=>[..._].reduce((k,X)=>k+(X.charCodeAt(0)<256?.6:1),0)*C,E=_=>_<995?Math.max(10,Math.round(_/10)*10)+"m":(_/1e3).toFixed(1)+"km",W=B.in.map(_=>{let C=document.createElement("button");C.type="button",C.className="lm",C.innerHTML="<span>"+Yi[_[5]]+"</span><b>"+_[0]+"</b><i></i>",$t("#lb").appendChild(C);let k={n:_[0],id:_[1],x:_[2],y:_[3],h:_[4]+2,k:_[5],sub:_[6],b:_[7],e:C,w:gs(_[0],15)+84,d:0,on:!1};return C.addEventListener("click",()=>xc(jn.get(k.id)||{n:k.n,k:{eki:"\u99C5",hosp:"\u75C5\u9662",jct:"\u9AD8\u901F\u9053\u8DEF",shop:"\u8CB7\u3044\u7269"}[k.k]||"\u76EE\u5370",svg:Yi[k.k],t:k.sub})),k}),st=B.out.map(_=>({n:_[0],x:_[1],y:_[2],k:_[3],o:1})),et=W.filter(_=>_.k==="eki"||["\u6771\u4EAC\u5927\u4ECF","\u677F\u6A4B\u533A\u5F79\u6240","\u57CE\u5317\u4E2D\u592E\u516C\u5712","\u90FD\u7ACB\u6D6E\u9593\u516C\u5712"].includes(_.n)).map(_=>({n:_.n,x:_.x,y:_.y,k:_.k,o:0})),nt=[];for(let _=0;_<8;_++){let C=document.createElement("div");C.className="fm",C.innerHTML="<span></span><b></b><i></i>",$t("#lb").appendChild(C),nt.push({e:C,l:null})}let Ct=st,Gt=()=>t&&innerWidth<innerHeight,Rt=()=>64,Nt=()=>Gt()?218:innerHeight<480?152:142,Kt=()=>innerHeight-(t?210:90),ee=(_,C)=>_.some(k=>k[0]<C[0]+C[2]&&C[0]<k[0]+k[2]&&k[1]<C[1]+C[3]&&C[1]<k[1]+k[3]),me=U.names.map(_=>{let C=document.createElement("div");return C.className="rt",C.innerHTML="<b>"+_.n+"</b>"+(_.sub?"<i>"+_.sub+"</i>":""),C.style.background=_.c,C.style.color=_.ink,$t("#lb").appendChild(C),{p:_.p,b:lc(_.p),e:C,w:gs(_.n,14)+(_.sub?gs(_.sub,11)+5:0)+18,at:null}});function Yt(_){let C=o.position;for(let k=1;k<26;k++){let X=k/26,q=C.y+(_[2]+1-C.y)*X;if(N.hAt(C.x+(_[0]-C.x)*X,-C.z+(_[1]+C.z)*X)>q)return!1}return!0}function ge(_){let C=U.get()>.4,k=innerWidth,X=Nt()+8,q=Kt()-4;for(let j of me){let ft=null;if(C&&(j.at||Tr(j.b,h.x,h.y,600))){let pt=yt=>{let it=Math.hypot(yt[0]-h.x,yt[1]-h.y);if(it>560)return null;let J=xs({x:yt[0],y:yt[1],h:yt[2]+.5});if(!J||J[0]<j.w/2+8||J[0]>k-j.w/2-Ir()||J[1]<X||J[1]>q)return null;let K=[J[0]-j.w/2-4,J[1]-14,j.w+8,28];return ee(_,K)?null:[K,it,J]},vt=j.at&&pt(j.at);if(vt&&Yt(j.at))ft=j.at;else{vt=null;let yt=[];for(let it of j.p){let J=pt(it);J&&yt.push([Math.abs(J[1]-170)+Math.abs(J[2][0]-k/2)*.25,it,J])}yt.sort((it,J)=>it[0]-J[0]);for(let it of yt.slice(0,10))if(Yt(it[1])){ft=it[1],vt=it[2];break}}ft&&_.push(vt[0])}!ft!=!j.at&&j.e.classList.toggle("on",!!ft),j.at=ft}}function He(_){let C=innerWidth,k=h.mode&&!h.roof&&Ot!==2,X=700+h.h*2.2,q=W.filter(J=>(J.d=Math.hypot(J.x-h.x,J.y-h.y),J.d<X?!0:(J.on&&(J.on=!1,J.e.classList.remove("on")),!1))).sort((J,K)=>J.d-K.d),j=0;for(let J of q){let K=!1,dt=(J.x-h.x)*Math.cos(h.a)+(J.y-h.y)*Math.sin(h.a);if(j<(k?3:6)&&(!k||dt>12&&J.d>18&&J.d<500)){let It=xs({x:J.x,y:J.y,h:J.h});if(It&&It[0]>30&&It[0]<C-30&&It[1]>-40&&It[1]<Kt()-10){let Xt=Jt(It[1],Nt(),Kt()),re=Jt(It[0],J.w/2+6,C-J.w/2-Ir()),Bt=[re-J.w/2,Xt-42,J.w,42];ee(_,Bt)||(K=!0,_.push(Bt),j++)}}K!==J.on&&(J.on=K,J.e.classList.toggle("on",K)),K&&(J.e.lastChild.textContent=E(J.d))}ge(_);let ft=[],[,pt]=$n(),vt=Gt()||innerHeight<480,yt=J=>Math.hypot(J.x-h.x,J.y-h.y);Ct=st.concat(et.filter(J=>{let K=yt(J);return K>750&&K<4500}).sort((J,K)=>yt(J)-yt(K)).slice(0,14));let it=[];if(!vt)for(let J of Ct){if(it.length>=nt.length)break;let K=h.a-Math.atan2(J.y-h.y,J.x-h.x);K=Math.atan2(Math.sin(K),Math.cos(K));let dt=gs(J.n,13)+76;if(Math.abs(K)<Pe*.96){let It=[C/2+K/Pe*pt-dt/2-4,0,dt+8,1];ee(ft,It)||(ft.push(It),it.push(J))}}for(let J of nt)J.l&&it.indexOf(J.l)<0&&(J.l=null,J.e.classList.remove("on"));for(let J of it){let K=nt.find(dt=>dt.l===J);K||(K=nt.find(dt=>!dt.l),K.l=J,K.e.children[0].innerHTML=Yi[J.k],K.e.children[1].textContent=J.n,K.e.classList.add("on")),K.e.lastChild.textContent=E(yt(J))}}let Pe=Math.PI*110/180,Re=$t("#cp"),cn=Re.getContext("2d"),Wt=0,hn="",Ae=[0,0];function $n(){let _=innerWidth,C=Xn.clientWidth||112,k=Gt()?0:$t(".top").offsetWidth,X=_+"/"+innerHeight+"/"+C+"/"+k;return X!==hn&&(hn=X,Ae=Gt()?[126,Math.min(118,_/2-74)]:[8,Jt(Math.min(_/2-k-30,_/2-C-34),110,420)],Re.style.top="calc("+Ae[0]+"px + var(--t))",Re.style.width=Ae[1]*2+"px"),Ae}let un=["\u5317","\u5317\u6771","\u6771","\u5357\u6771","\u5357","\u5357\u897F","\u897F","\u5317\u897F"];function Os(){let[,_]=$n(),C=_*2,k=48,X=Math.min(3,Math.max(1,window.devicePixelRatio||1));Wt!==C*X&&(Wt=C*X,Re.width=Math.round(C*X),Re.height=Math.round(k*X));let q=cn,j=90-h.a*180/Math.PI,ft=_/110,pt=_>300;q.setTransform(X,0,0,X,0,0),q.clearRect(0,0,C,k);let vt=q.createLinearGradient(0,0,C,0);vt.addColorStop(0,"rgba(12,26,21,0)"),vt.addColorStop(.1,"rgba(12,26,21,.7)"),vt.addColorStop(.9,"rgba(12,26,21,.7)"),vt.addColorStop(1,"rgba(12,26,21,0)"),q.fillStyle=vt,q.fillRect(0,0,C,36),q.textAlign="center",q.textBaseline="middle";for(let yt=Math.ceil((j-110)/5)*5;yt<=j+110;yt+=5){let it=_+(yt-j)*ft,J=(yt%360+360)%360,K=Jt((1-Math.abs(yt-j)/110)*7,0,1);if(K<=0)continue;q.globalAlpha=K;let dt=J%90===0,It=J%45===0;if(dt||It)q.fillStyle=J===0?"#ff8a6b":"#fff",q.font="700 "+(dt?pt?21:19:pt?14:12)+'px "Noto Sans JP","Hiragino Sans",sans-serif',q.fillText(un[J/45],it,14),q.fillRect(it-(dt?1.25:.75),26,dt?2.5:1.5,dt?10:8);else{q.fillStyle="rgba(255,255,255,.88)";let Xt=J%15===0;q.fillRect(it-.6,Xt?27:30,1.2,Xt?9:6)}}if(q.globalAlpha=1,Gt()||innerHeight<480)for(let yt of st){let it=h.a-Math.atan2(yt.y-h.y,yt.x-h.x);if(it=Math.atan2(Math.sin(it),Math.cos(it)),Math.abs(it)>Pe*.9)continue;let J=ms[yt.k],K=_+it/Pe*_;J.complete&&J.naturalWidth&&Math.abs(K-_)>14&&q.drawImage(J,K-9,31,18,18)}q.beginPath(),q.moveTo(_,33),q.lineTo(_+9,47),q.lineTo(_-9,47),q.closePath(),q.lineWidth=3,q.lineJoin="round",q.strokeStyle="#fff",q.stroke(),q.fillStyle="#d9482b",q.fill()}function di(){Os();for(let _ of me)if(_.at){let C=xs({x:_.at[0],y:_.at[1],h:_.at[2]+.5});_.e.style.transform=C?"translate("+C[0].toFixed(1)+"px,"+C[1].toFixed(1)+"px) translate(-50%,-50%)":"translate(-999px,0)"}{let _=$n()[1];for(let C of nt){let k=C.l;if(k){let X=h.a-Math.atan2(k.y-h.y,k.x-h.x);X=Math.atan2(Math.sin(X),Math.cos(X)),C.e.style.transform="translate("+(innerWidth/2+X/Pe*_).toFixed(1)+"px,"+Rt()+"px) translateX(-50%)"}}}for(let _ of W){if(!_.on)continue;let C=xs({x:_.x,y:_.y,h:_.h});_.e.style.transform=C?"translate("+Jt(C[0],_.w/2+6,innerWidth-_.w/2-Ir()).toFixed(1)+"px,"+Jt(C[1],Nt(),Kt()).toFixed(1)+"px) translate(-50%,-100%)":"translate(-999px,0)"}}let jn=new Map,ye=[],Qe=null,Cn=0,Ce=ln.id||"",tn=/手続き|図書館|史跡|寺|神社|集会|児童館|商店街|銭湯|動物|ひろば|公園|学校|病院|名所|文化/,Wn=new Set(W.map(_=>_.id).filter(Boolean));function Fo(){if(!ln.items)return;let _=ln.items();if(!(!_||_===Qe)){Qe=_,ye=[];for(let C of _){let k=jn.get(C.i);if(!k){let[X,q]=lu(C.la,C.lo);k=Object.assign({x:X,y:q,far:tn.test(C.k)?125:52,w:Math.min(190,C.n.length*12.5+38),h:4},C),jn.set(C.i,k)}C.i===Ce&&(k.far=400),Wn.has(C.i)||ye.push(k)}}}function up(_){if(_.fx!==void 0)return;let C=N.at4(_.x,_.y,60)[0];if(!C)return;let k=null,X=j=>{for(let ft=1;ft<j.length;ft++){let pt=j[ft-1],vt=j[ft][0]-pt[0],yt=j[ft][1]-pt[1],it=Jt(((_.x-pt[0])*vt+(_.y-pt[1])*yt)/(vt*vt+yt*yt||1),0,1),J=pt[0]+vt*it,K=pt[1]+yt*it,dt=Math.hypot(J-_.x,K-_.y);(!k||dt<k[0])&&(k=[dt,J,K])}};for(let j of C.rd)X(j.p);for(let j of d)Tr(j.bb,_.x,_.y,40)&&X(j.p);if(!k||k[0]>60){_.fx=_.x,_.fy=_.y;return}let q=Math.max(0,H(k[1],k[2],_.x,_.y)-.7/Math.max(k[0],.7));_.fx=k[1]+(_.x-k[1])*q,_.fy=k[2]+(_.y-k[2])*q}let fp=$t("#lb"),Rr=[],mu=t?7:12,gu=[],Pr=new Y;for(let _=0;_<mu;_++){let C=document.createElement("button");C.type="button",C.className="lb",C.innerHTML='<span class="lb-i"></span><b></b>',C.addEventListener("click",()=>{C._p&&xc(C._p)}),fp.appendChild(C),Rr.push(C)}function xs(_){return Pr.set(_.x,_.h,-_.y).project(o),Pr.z>1||Pr.z<-1?null:[(Pr.x+1)/2*innerWidth,(1-Pr.y)/2*innerHeight]}let xu=0,Ir=()=>t?innerWidth<innerHeight?72:10:74,_u=(_,C)=>C?{x:_.fx,y:_.fy,h:4.6}:_,vu=!1;function dp(){let _=vu=!!(h.mode&&!h.roof&&Ot!==2),C=[],k=Ot===2?0:Jt(h.h*.9,25,110),X=h.x+Math.cos(h.a)*k,q=h.y+Math.sin(h.a)*k,j=Jt(50+h.h*.55,60,130)*(Ot===2?Jt(kn,1,1.6):1);for(let K of ye){if(_){let Bt=K.i===Ce?420:130;if(Math.abs(K.x-h.x)>Bt||Math.abs(K.y-h.y)>Bt||(up(K),K.fx===void 0))continue;let qt=K.fx-h.x,Ut=K.fy-h.y,ne=Math.hypot(qt,Ut),Ye=qt*Math.cos(h.a)+Ut*Math.sin(h.a);ne<K.far&&Ye>-4&&C.push([K.i===Ce?-1:ne+(Ye<3?10:0),K]);continue}let dt=K.x-X,It=K.y-q,Xt=K.i===Ce?420:210;if(Math.abs(dt)>Xt||Math.abs(It)>Xt)continue;let re=Math.hypot(dt,It);re<Math.max(j,K.far*.8)&&C.push([K.i===Ce?-1:re,K])}C.sort((K,dt)=>K[0]-dt[0]);let ft=[],pt=[];if(Ot!==1&&!_){let K=xs({x:h.x,y:h.y,h:h.h+.8});if(K){let dt=Ot?40:52,It=Ot?34:38;pt.push([K[0]-dt,K[1]-It,dt*2,It*2])}}{let K=Xn.clientWidth||112;pt.push([innerWidth-K-20,0,K+20,K+22])}He(pt);let vt=Math.min(mu,h.mode?9:7),yt=Nt(),it=Kt(),J=0;for(let[,K]of C){if(ft.length>=vt)break;_||(K.h=Math.max(4,N.hAt(K.x,K.y))+1);let dt=xs(_u(K,_));if(!dt||dt[0]<20||dt[0]>innerWidth-20||!_&&dt[1]>it+12||_&&(J++>40||H(h.x,h.y,K.fx,K.fy)<.985))continue;let It=Jt(dt[1],yt,it),Xt=[Jt(dt[0],K.w/2+6,innerWidth-K.w/2-Ir())-K.w/2,It-32,K.w,32];ee(pt,Xt)||(pt.push(Xt),ft.push(K))}gu=ft,Rr.forEach(K=>{K._p&&ft.indexOf(K._p)<0&&(K._p=null,K.classList.remove("on"))});for(let K of ft){if(Rr.some(It=>It._p===K))continue;let dt=Rr.find(It=>!It._p);dt&&(dt._p=K,dt.style.setProperty("--c",K.c),dt.firstChild.innerHTML=K.svg,dt.lastChild.textContent=K.n,dt.setAttribute("aria-label",K.n+"\uFF08"+K.k+"\uFF09"),dt.classList.add("on"),dt.classList.toggle("fo",K.i===Ce))}}function pp(){di();let _=Nt(),C=Kt();for(let k of Rr){if(!k._p)continue;let X=xs(_u(k._p,vu));if(!X){k.style.transform="translate(-999px,0)";continue}let q=k._p.w/2;k.style.transform="translate("+Jt(X[0],q+6,innerWidth-q-Ir()).toFixed(1)+"px,"+Jt(X[1],_,C).toFixed(1)+"px) translate(-50%,-100%)"}}let Xn=$t("#mm"),Me=Xn.getContext("2d"),Lr=new Map,yu=lp(i,d,p.D),fc=0,Oo=0,Ii=14,dc=(Xn.clientWidth||112)<140?[13,12,14]:[14,13,15];Ii=dc[0],Xn.addEventListener("click",()=>{Ii=dc[(dc.indexOf(Ii)+1)%3]});function mp(_,C){let k=Ii+"/"+_+"/"+C,X=Lr.get(k);if(!X){X={im:new Image,ok:!1,n:0};let q=()=>{X.im.src="https://cyberjapandata.gsi.go.jp/xyz/pale/"+k+".png"};X.im.onload=()=>{X.ok=!0,Oo++,Pi()},X.im.onerror=()=>{++X.n<3&&setTimeout(q,1500*X.n)},q(),Lr.set(k,X),Lr.size>160&&Lr.delete(Lr.keys().next().value)}return X}function Mu(){let _=Xn.clientWidth||112,C=Math.min(3,Math.max(1,window.devicePixelRatio||1));fc!==_*C&&(fc=_*C,Xn.width=Xn.height=Math.round(fc));let k=_>=200?1:_>=160?.85:.7,X=2**(18-Ii),q=ds(h.x)/X,j=fs(h.y)/X,ft=256,pt=_/2/k/ft,vt=(ds(1)-ds(0))/X*ft;Me.setTransform(C*k,0,0,C*k,Xn.width/2,Xn.height/2),Me.imageSmoothingQuality="high",Me.fillStyle="#e4e8df",Me.fillRect(-_/k,-_/k,2*_/k,2*_/k);let yt=[];for(let qt=Math.floor(q-pt);qt<=Math.floor(q+pt);qt++)for(let Ut=Math.floor(j-pt);Ut<=Math.floor(j+pt);Ut++){let ne=mp(qt,Ut);ne.ok&&yt.push([ne.im,qt,Ut])}for(let[qt,Ut,ne]of yt)Me.drawImage(qt,(Ut-q)*ft,(ne-j)*ft,ft+.4,ft+.4);Me.setTransform(C,0,0,C,Xn.width/2,Xn.height/2);let it=k*vt,J=_/2,K=_>=160,dt=K?8.5:7,It=J-dt-1.5;yu.lines(Me,h,_,it);let Xt=[[-13,-13,26,26],[-9,-J+3,18,19]],re=(qt,Ut,ne,Ye)=>{let wn=[qt-dt-1,Ut-dt-1,dt*2+2,dt*2+2];if(ee(Xt,wn))return!1;Xt.push(wn),Me.beginPath(),Me.arc(qt,Ut,dt,0,Hi),Me.fillStyle=Ye?"#ffe9a6":"#fff",Me.fill(),Me.lineWidth=1.6,Me.strokeStyle="#14523a",Me.stroke();let Vs=Ye?dt*1.75:dt*1.55;return ms[ne].complete&&ms[ne].naturalWidth&&Me.drawImage(ms[ne],qt-Vs/2,Ut-Vs/2,Vs,Vs),!0},Bt=0;for(let qt of st.concat(et.filter(Ut=>Ut.k!=="eki")).sort((Ut,ne)=>ne.o-Ut.o||Math.hypot(Ut.x-h.x,Ut.y-h.y)-Math.hypot(ne.x-h.x,ne.y-h.y))){let Ut=(qt.x-h.x)*it,ne=-(qt.y-h.y)*it,Ye=Math.hypot(Ut,ne);Ye<=It?re(Ut,ne,qt.k,!0):Bt<(K?7:3)&&re(Ut/Ye*It,ne/Ye*It,qt.k,!0)&&Bt++}yu.names(Me,h,_,it,Xt),Bt=0;for(let qt of W){if(qt.k==="eki"||Bt>=(Ii>14?8:Ii>13?4:0)||Math.abs(qt.x-h.x)>J/it||Math.abs(qt.y-h.y)>J/it)continue;let Ut=(qt.x-h.x)*it,ne=-(qt.y-h.y)*it;Math.hypot(Ut,ne)<=It&&re(Ut,ne,qt.k,!1)&&Bt++}Me.font='700 13px "Noto Sans JP","Hiragino Sans",sans-serif',Me.textAlign="center",Me.textBaseline="middle",Me.lineWidth=3.5,Me.strokeStyle="#fff",Me.fillStyle="#c23a1f",Me.lineJoin="round",Me.strokeText("\u5317",0,-_/2+13),Me.fillText("\u5317",0,-_/2+13),Me.rotate(Math.PI/2-h.a),K||Me.scale(.8,.8),Me.fillStyle="#d9482b",Me.strokeStyle="#fff",Me.lineWidth=3,Me.beginPath(),Me.moveTo(0,-11),Me.lineTo(7.5,7.5),Me.lineTo(0,3.6),Me.lineTo(-7.5,7.5),Me.closePath(),Me.stroke(),Me.fill()}let gp=["\u9996\u90FD\u9AD85\u53F7\u6C60\u888B\u7DDA","\u9996\u90FD\u9AD85\u53F7\u6C60\u888B\u7DDA","\u9996\u90FD\u9AD8\u4E2D\u592E\u74B0\u72B6\u7DDA","\u9996\u90FD\u9AD8\u4E2D\u592E\u74B0\u72B6\u7DDA","\u90FD\u55B6\u4E09\u7530\u7DDA"];function xp(){if(h.mode&&h.h>5){let _=p.find(h.x,h.y),C=_&&_.find(k=>Math.abs(k[0]-h.h)<1.6);if(C)return gp[C[3]]}for(let _ of d)if(_.n&&Tr(_.bb,h.x,h.y,30)&&Lo([h.x,h.y],_.p)<_.h)return _.n;return null}let Su=0,bu="";function _p(_,C){let k=(q,j)=>{let ft=Math.floor(q/ae),pt=Math.floor(j/ae),vt=N.CK.get(N.key(ft,pt));if(!vt||!vt.AG)return null;let yt=vt.AG[(124-Jt(Math.floor((j-pt*ae)/4),0,124))*125+Jt(Math.floor((q-ft*ae)/4),0,124)];return yt<0?null:vt.an[yt]},X=k(_,C);for(let q=1;X===null&&q<=15;q++)for(let j=0;j<16&&X===null;j++)X=k(_+Math.cos(j*Hi/16)*q*4,C+Math.sin(j*Hi/16)*q*4);return X}function vp(){let _=_p(h.x,h.y),C=_?_.split("|"):null,k=xp(),X=(C?(C[2]?C[2]:"")+C[0]+"<b>"+C[1]+"\u756A</b>":"")+(k?"<i>"+k+"</i>":"");X!==bu&&(bu=X,$t("#ad").innerHTML=X,$t("#ad").style.visibility=X?"":"hidden")}let Bo={ArrowUp:"up",ArrowDown:"dn",ArrowLeft:"lf",ArrowRight:"rt",KeyW:"hi",KeyS:"lo",KeyA:"sl",KeyD:"sr",Space:"hi",ShiftLeft:"lo",ShiftRight:"lo"};addEventListener("keydown",_=>{if(!(_.metaKey||_.ctrlKey||_.altKey))if(Bo[_.code])_n||(De[Bo[_.code]]=1,_.preventDefault());else{if(_.repeat)return;_.code==="KeyC"?zo((Ot+1)%3):_.code==="KeyR"?Go():!_n&&_.code==="KeyP"?(Au(),Cr(Pn?0:1-ui),Pn=!1):Ot!==1&&!_n&&(_.key==="+"||_.key===";"||_.key==="=")?fi(1/1.25):Ot!==1&&!_n&&_.key==="-"?fi(1.25):_.code==="KeyN"?mc(!pc):!_n&&_.code==="KeyL"?wu(!R):_.code==="Escape"&&(_n?_s():Cu())}}),addEventListener("keyup",_=>{Bo[_.code]&&(De[Bo[_.code]]=0)}),addEventListener("blur",()=>{for(let _ in De)De[_]=0;Ee.f=Ee.s=Ee.u=0}),(function(){let _=$t("#wh"),C=$t("#kn"),k=null,X=0,q=0,j=46,ft=J=>Math.sign(J)*Math.max(0,Math.abs(J)-.12)/.88,pt=J=>{if(J.pointerId!==k)return;let K=(J.clientX-X)/j,dt=(J.clientY-q)/j,It=Math.hypot(K,dt);It>1&&(K/=It,dt/=It),Ee.s=ft(K),Ee.f=-ft(dt),C.style.transform="translate("+(K*j).toFixed(1)+"px,"+(dt*j).toFixed(1)+"px)"};_.addEventListener("pointerdown",J=>{if(J.preventDefault(),k!==null)return;k=J.pointerId;try{_.setPointerCapture(k)}catch{}let K=_.getBoundingClientRect();X=K.left+K.width/2,q=K.top+K.height/2,C.style.transition="none",pt(J)}),_.addEventListener("pointermove",pt);let vt=J=>{J.pointerId===k&&(k=null,Ee.s=Ee.f=0,C.style.transition="",C.style.transform="")};_.addEventListener("pointerup",vt),_.addEventListener("pointercancel",vt),_.addEventListener("lostpointercapture",vt);let yt={u:0,d:0},it=(J,K)=>{let dt=new Set,It=()=>{yt[K]=dt.size?1:0,Ee.u=yt.u-yt.d,J.classList.toggle("on",dt.size>0)};J.addEventListener("pointerdown",re=>{re.preventDefault(),dt.add(re.pointerId);try{J.setPointerCapture(re.pointerId)}catch{}It()});let Xt=re=>{dt.delete(re.pointerId),It()};J.addEventListener("pointerup",Xt),J.addEventListener("pointercancel",Xt),J.addEventListener("lostpointercapture",Xt)};it($t("#gas"),"u"),it($t("#brk"),"d"),["touchstart","touchmove","gesturestart","contextmenu","dblclick"].forEach(J=>document.addEventListener(J,K=>{if(!K.target.closest(".scr")&&(K.preventDefault(),J==="touchstart")){let dt=K.target.closest("button,a,#mm");dt&&!dt.closest(".ctl")&&(dt._t=1)}},{passive:!1})),document.addEventListener("touchend",J=>{let K=J.target.closest("button,a,#mm");K&&K._t&&!K.closest(".scr")&&(K._t=0,K.click())})})();let yp=["\u5F8C\u308D\u304B\u3089","\u64CD\u7E26\u5E2D","\u4E0A\u304B\u3089"];function zo(_){Ot=_,jt=!0,$t("#vw b").textContent=yp[_],Pi()}let pc=!1,ko=0,Mp=new de("#dfe8ec"),Sp=new de("#1b2433");function mc(_){pc=_,ko=_?1:0,$t("#nt b").textContent=_?"\u591C":"\u663C",$t("#nt").classList.toggle("n",_),document.documentElement.classList.toggle("night",_)}function wu(_){R=_,$t("#ln").checked=_,Bs(_?"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306B\u8272\u3092\u4ED8\u3051\u307E\u3057\u305F":"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306E\u8272\u3092\u6D88\u3057\u307E\u3057\u305F")}function Go(){h.mode?(at(),Bs("\u96E2\u9678\u3057\u307E\u3059")):h.auto!==1&&(h.auto=1,Qt=null)}let Tu=0;function Bs(_,C){let k=$t("#tip");k.textContent=_,k.classList.add("on"),clearTimeout(Tu),Tu=setTimeout(()=>k.classList.remove("on"),C||2200)}function Au(){Vn.retry(),Hn.retry()}let _n=null,zs=["\u5927\u5C71\u99C5","\u677F\u6A4B\u533A\u5F79\u6240","\u9AD8\u5CF6\u5E73\u99C5","\u6210\u5897\u99C5","\u3068\u304D\u308F\u53F0\u99C5","\u6771\u4EAC\u5927\u4ECF","\u5FD7\u6751\u5742\u4E0A\u99C5","\u4E0A\u677F\u6A4B\u99C5","\u4E0B\u8D64\u585A\u99C5","\u84EE\u6839\u99C5","\u6D6E\u9593\u821F\u6E21\u99C5","\u57CE\u5317\u4E2D\u592E\u516C\u5712"].map(_=>W.find(C=>C.n===_));function _s(){_n&&(_n.classList.remove("on"),_n=null,document.documentElement.classList.remove("ov"),_c=performance.now())}function Eu(_){_n&&_n.classList.remove("on"),_n=_,_.classList.add("on"),document.documentElement.classList.add("ov");for(let C in De)De[C]=0;Ee.f=Ee.s=Ee.u=0}function bp(){$t("#fps").textContent=Ho?"\u6BCE\u79D2"+Math.round(Ho)+"\u30B3\u30DE":"\u2015",Eu($t("#mn"))}function Cu(){ln.close&&ln.close([jd(h.y),Qd(h.x)])}$t("#sp").innerHTML=zs.map((_,C)=>'<button type="button" data-s="'+C+'">'+_.n+"</button>").join("");let Qn=null,Ru=Math.PI/2,Vo=(_,C,k)=>gc(_,C-110,Ru,Math.max(80,(k||0)+45));function gc(_,C,k,X){let q=L(_,C);q&&(_=q[0],C=q[1]),h.x=_,h.y=C,h.v=h.s=h.vh=0,Qn={x:_,y:C,a:k,h:X,t:performance.now()},$t("#load").hidden=!1,$t("#load").classList.add("mv")}if($t("#sp").addEventListener("click",_=>{let C=_.target.closest("[data-s]");if(C){let k=zs[C.dataset.s];_s(),Vo(k.x,k.y,k.h)}}),$t("#mb").addEventListener("click",bp),$t("#ln").addEventListener("change",_=>{R=_.target.checked}),$t("#mx").addEventListener("click",_s),$t("#vw").addEventListener("click",()=>zo((Ot+1)%3)),$t("#nt").addEventListener("click",()=>mc(!pc)),t){let _=$t("#bk");$t("#ped").prepend(_),_.addEventListener("pointerdown",C=>{C.preventDefault(),Go()})}else $t("#bk").addEventListener("click",Go);$t("#qt").addEventListener("click",Cu),$t("#ph").addEventListener("click",()=>{Au(),Cr(Pn?0:1-ui),Pn=!1,Pi()}),$t("#zi").addEventListener("click",()=>fi(1/1.35)),$t("#zo").addEventListener("click",()=>fi(1.35)),$t("#gl").addEventListener("wheel",_=>{_.preventDefault(),Ot!==1&&fi(Math.exp(Jt(_.deltaY,-60,60)*.004))},{passive:!1});{let _=new Map,C=0,k=$t("#gl"),X=()=>{let[q,j]=[..._.values()];return Math.hypot(q[0]-j[0],q[1]-j[1])};k.addEventListener("pointerdown",q=>{_.set(q.pointerId,[q.clientX,q.clientY]),_.size===2&&(C=X())}),k.addEventListener("pointermove",q=>{if(_.has(q.pointerId)&&(_.set(q.pointerId,[q.clientX,q.clientY]),_.size===2&&Ot!==1)){let j=X();C>10&&j>10&&fi(C/j),C=j}});for(let q of["pointerup","pointercancel","pointerleave"])k.addEventListener(q,j=>_.delete(j.pointerId))}let Dr=_=>String(_).replace(/[&<>"]/g,C=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[C]);function xc(_){$t("#cd-b").innerHTML='<div class="cd-h"><span class="cd-i" style="--c:'+Dr(_.c||"#14523a")+'">'+_.svg+'</span><div><span class="cd-k">'+Dr(_.k)+"</span><h2>"+Dr(_.n)+"</h2></div></div>"+(_.t?"<p>"+Dr(_.t)+"</p>":"")+(_.ad?"<dl><dt>\u4F4F\u6240</dt><dd>"+Dr(_.ad)+"</dd></dl>":"")+(_.i&&ln.open?'<button type="button" class="go">\u5730\u56F3\u3067\u8A73\u3057\u304F\u898B\u308B</button>':"");let C=$t("#cd-b .go");C&&C.addEventListener("click",()=>ln.open(_.i)),Eu($t("#cd"))}$t("#cx").addEventListener("click",_s),$t("#cd").addEventListener("click",_=>{_.target.id==="cd"&&_s()}),$t("#cd").addEventListener("touchend",_=>{_.target.id==="cd"&&_s()});let Pu=0,_c=performance.now(),vc=0,Ho=0,Wo=0,yc=0,ks=0,Mc=0,Nr=0,Iu=0,Lu=0,Du=0;function wp(_){if(_>25){Mc=0,ks++,s>.9&&ks>1?(s=Math.max(.9,s-.25),c=!0,ks=0):s<=.9&&_>27&&ks>2&&(Xo.set(120,Math.max(300,Xo.y-80)),ks=0);return}ks=0,_<18.5&&s<n&&Du<3&&++Mc>7&&(Mc=0,Du++,s=Math.min(n,s+.25),c=!0)}let Xo=Te.uFogR.value.clone();function Nu(_){for(vc+=_;vc>=1/90;)ie(1/90),vc-=1/90;nn(_),gn(_,Nr)}let Sc=0,qo=0,Gs=0,Tp=0;function bc(_){kn+=(Gn-kn)*(jt?1:1-Math.exp(-_*9));let C=ui===0&&Vn.start()&&Hn.start(),k=Ot===2,X=h.h,q=1-Jt((X-5)/16,0,1),j=X+(k?Xi():0),ft=Xo.y/620;if(Te.uCut.value=Ot===1||h.mode&&!k?0:1,Te.uLow.value=q,Te.uPho.value+=((C?1:0)-Te.uPho.value)*Math.min(1,_*6),Te.uFogR.value.set((300+j*1.8)*ft,(820+j*3)*ft),C){if(Sc-=_,Sc<=0){Sc=.12;let K=k?Xi()*.4:Math.min(260,110+X*.7);qo=h.x+Math.cos(mt)*K,Gs=h.y+Math.sin(mt)*K,Vn.near(qo,Gs,Math.min(Vn.R,(260+j*1.5)*(h.v>45?.6:1))),Hn.near(qo,Gs,Math.min(Hn.R,900+j*4));let[dt,It]=Vn.count(),[Xt]=Hn.count();!Pn&&dt+Xt===0&&It>=5&&(Pn=!0,Pi())}Vn.flush(4),Hn.flush(3),Vn.pos(Gs),Hn.pos(Gs),Te.uPc.value.set(qo,-Gs,Vn.R,Hn.R)}if(Kn.visible=k&&kn>1.5,Kn.visible){Kn.position.set(h.x,X,-h.y),Kn.rotation.y=h.a;let K=Xi()/Math.sin(qi())*(o.aspect<1?.03:.024);Kn.scale.set(K,1,K)}{let K=R?Ot===2?1:h.mode?0:Jt((h.h-9)/16,0,1):0;U.set(U.get()+(K-U.get())*Math.min(1,_*5))}let pt=Jt(h.tm/.28,.25,1);if(Q.scale.setScalar(Pt*pt),ot.scale.setScalar(pt),h.mode){ot.position.set(h.x,X,-h.y),ot.rotation.y=h.a,ot.rotation.z=h.pz;let K=ot.children[0];K.rotation.x+=(Jt(h.st*h.v*.0055,-.05,.05)-K.rotation.x)*.12;for(let[dt,It,Xt]of Mt)Xt&&(dt.rotation.y=-h.st*.5),It.rotation.z-=h.v*_/.31}Q.position.set(h.x,X,-h.y),Q.rotation.y=h.a;let vt=Math.min(1,_*5),yt=Jt(Ee.f+(De.up?1:0)-(De.dn?1:0),-1,1),it=X-h.g>.3;lt.rotation.z+=((it?-h.v*.0055-yt*.075:0)-lt.rotation.z)*vt,lt.rotation.x+=((it?-h.w*(.06+Math.abs(h.v)*.0075)+h.s*.014:0)-lt.rotation.x)*vt,lt.position.y=it?Math.sin(Nr*1.7)*.07:0,h.rot+=((it||h.auto===2||h.vh>0?1:.6)-h.rot)*Math.min(1,_*.9),pe.rotation.y+=_*27*h.rot,Zt.rotation.z+=_*40*h.rot,_e.opacity=.17*h.rot;{let K=h.g,dt=1.5+Math.min(3,(X-K)*.025);ve.position.set(h.x,h.mode?X+.05:K+.3,-h.y),ve.rotation.set(0,h.mode?h.a:0,0),h.mode?ve.scale.set(2.05,1,.98):ve.scale.set(dt,1,dt),ve.material.opacity=(.4-Math.min(.2,(X-K)*.0016))*(1-Te.uN.value*.6)}uc(_),f.position.copy(o.position),v.position.set(Math.round(o.position.x/50)*50,0,Math.round(o.position.z/50)*50),Te.uCar.value.set(h.x,X,-h.y),Te.uDir.value.set(Math.cos(h.a),-Math.sin(h.a)),Te.uTime.value=Nr;{let K=7+X*.6;Te.uSpot.value.set(h.x+Math.cos(h.a)*K,-(h.y+Math.sin(h.a)*K),8+X*.24,h.mode?-1:Jt(1.25-X/260,.3,1)),Te.uBrake.value=h.mode&&(De.dn||Ee.f<-.2)?1:0}let J=Te.uN.value+(ko-Te.uN.value)*Math.min(1,_*2.5);Te.uN.value=Math.abs(J-ko)<.004?ko:J,Te.uFog.value.copy(Mp).lerp(Sp,Te.uN.value);{let K=(Te.uPho.value<.5||q>.4)&&Te.uN.value<.98;(Tp++&7)===0&&(N.show(o.position.x,-o.position.z,o.position.y,K),p.shadow(K),w.visible=K,U.show(o.position.x,-o.position.z))}e.render(r,o)}function Uu(_,C){$t("#kmh").textContent=Math.round(Math.hypot(h.v,h.mode?0:h.s)*3.6),$t("#alt").textContent=Math.round(h.h),_-xu>170&&(xu=_,dp()),pp(),_-Su>260&&(Su=_,vp()),_>Cn&&(Cn=_+2500,Fo()),_>Pu&&(Pu=_+(t?48:24),Mu()),_>Iu&&h.edge&&(Iu=_+6e3,Bs("3D\u3067\u898B\u3089\u308C\u308B\u306E\u306F\u3001\u677F\u6A4B\u533A\u306E\u4E2D\u3067\u3059",2600)),h.edge=!1,!h.mode&&_>Lu&&h.wall&&_-h.wall<200&&(Ee.f||De.up)&&(Lu=_+7e3,Bs(t?"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002\u300C\u4E0A\u6607\u300D\u3067\u8D8A\u3048\u3089\u308C\u307E\u3059":"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002W\u30AD\u30FC\u3067\u4E0A\u6607\u3059\u308B\u3068\u8D8A\u3048\u3089\u308C\u307E\u3059",3e3))}function Fu(_){if(wc)return;requestAnimationFrame(Fu);let C=Math.max(0,_-_c);_c=_;let k=Math.min(.05,C/1e3);if(Nr+=k,Ou(k),Qn&&Ac(),c&&(c=!1,l(),_n===$t("#cd")&&bc(0)),_n!==$t("#cd")&&(!_n&&!Qn?Nu(k):(nn(k),gn(k,Nr)),bc(k),Uu(_,k)),C<400&&(Wo+=C,yc++,Wo>1e3)){let X=Wo/yc;Ho=1e3/X,!_n&&!Qn&&!document.hidden&&!window.__noq&&wp(X),Wo=0,yc=0}}let wc=!1,Tc=0,Ap=t?620:860;function Ou(_){if(Tc-=_,Tc<=0){Tc=.15;let C=Math.min(1,Math.abs(h.v)/40);N.want(h.x,h.y,(Ap+Math.min(h.h,300)*(t?.5:1.1))*Jt(Xo.y/620,.6,1),Math.cos(h.a)*C,Math.sin(h.a)*C)}N.step(Qn?6:1)}function Ac(){let _=[[0,0],[170,0],[-170,0],[0,170],[0,-170]],C=_.filter(q=>N.ready(Qn.x+q[0],Qn.y+q[1])).length;if($t("#load p").textContent="\u8857\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u2026 "+Math.round(C/_.length*100)+"%",C<_.length&&performance.now()-Qn.t<2e4)return;let k=Qn;Qn=null;let X=k.a===void 0?Et(k.x,k.y):{x:k.x,y:k.y,a:k.a};Lt({x:X.x,y:X.y,a:X.a,h:k.h}),$t("#load").hidden=!0,Ac.t||(Ac.t=1,zo(0),Bs(t?"\u5DE6\u4E0B\u306E\u4E38\u3092\u52D5\u304B\u3057\u305F\u65B9\u3078\u98DB\u3073\u307E\u3059\u3002\u300C\u7740\u9678\u300D\u3092\u62BC\u3059\u3068\u3001\u3059\u3050\u964D\u308A\u3066\u8ECA\u306B\u306A\u308A\u307E\u3059":"\u2191 \u524D\u3078\u3001\u2190 \u2192 \u5411\u304D\u3001W \u4E0A\u6607\u3001S \u4E0B\u964D\u3002R\u30AD\u30FC\u3067\u3059\u3050\u7740\u9678\u3057\u3066\u3001\u8ECA\u306B\u306A\u308A\u307E\u3059",6500),ln.go&&ln.go())}window.__quit=()=>{wc=!0;try{N.end(),e.dispose(),e.forceContextLoss()}catch{}},$t("#gl").addEventListener("webglcontextlost",_=>{_.preventDefault(),wc||pu("3D\u306E\u8868\u793A\u304C\u6B62\u307E\u308A\u307E\u3057\u305F\u3002\u5730\u56F3\u306B\u623B\u3063\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}),Pi();{let _=ln.at,C=_?lu(_[0],_[1]):null;if(C&&!L(C[0],C[1])){let k=Ce||ln.z===void 0||ln.z>=15?null:W.filter(X=>X.k==="eki").sort((X,q)=>Math.hypot(X.x-C[0],X.y-C[1])-Math.hypot(q.x-C[0],q.y-C[1]))[0];k?Vo(k.x,k.y,k.h):Ce?Vo(C[0],C[1],0):gc(C[0],C[1],Ru,90)}else Ce="",Vo(zs[0].x,zs[0].y,zs[0].h)}requestAnimationFrame(Fu),window.__d={scene:r,car:h,inp:Ee,key:De,put:Lt,snap:Et,setView:zo,night:mc,close:_s,card:xc,segs0:A,CROSS:m,TA:Oe,TB:Fe,U:Te,cam:o,R:e,sim:Nu,draw:bc,hud:Uu,stream:Ou,jump:gc,step:ie,back:Go,shown:()=>gu,ray:H,near2:Ke,BR:x,DK:p,WD:N,top:rt,SPOT:zs,P1:Vn,P2:Hn,toCar:V,toHeli:at,surf:$,inB:At,cross:ut,spine:bt,ST:U,RN:me,lines:wu,gz:_=>_?Ii=_:Ii,setPhoto:Cr,zoom:fi,LS:W,FE:nt,gOk:()=>Oo,zset:_=>{Gn=kn=_},pm:()=>ui,fps:()=>Ho,pr:()=>s,go:()=>Qn,base:i,main:d,fence:L,open0:St,MT:y,TJ:g,minimap:Mu,items:()=>ye}}})();
