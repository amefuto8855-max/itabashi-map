/* three.js r188, MIT License, Copyright 2010-2026 three.js authors (https://threejs.org) */
(()=>{var wf=0,hh=1,Af=2;var go=1,Tf=2,gr=3,yi=0,pn=1,on=2,Is=0,xr=1,uh=2,fh=3,dh=4,xo=5;var Ls=100,Ef=101,Cf=102,Rf=103,Pf=104,_o=200,vo=201,If=202,Lf=203,_r=204,vr=205,Df=206,Nf=207,Uf=208,Ff=209,Of=210,Bf=211,zf=212,kf=213,Gf=214,Ta=0,Ea=1,Ca=2,Qi=3,Ra=4,Pa=5,bs=6,Ia=7,ph=0,Vf=1,Hf=2,Mi=0,mh=1,gh=2,xh=3,_h=4,vh=5,yh=6,Mh=7;var Sh=300,ki=301,ls=302,yo=303,Mo=304,ws=1e3,pi=1001,La=1002,Ke=1003,ul=1004;var bh=1005;var un=1006,Wf=1007;var Gi=1008;var Bn=1009,wh=1010,Ah=1011,yr=1012,fl=1013,si=1014,zn=1015,ri=1016,dl=1017,pl=1018,Ds=1020,Th=35902,Eh=35899,Ch=1021,Rh=1022,oi=1023,gi=1026,Si=1027,ml=1028,gl=1029,cs=1030,xl=1031;var _l=1033,So=33776,bo=33777,wo=33778,Ao=33779,vl=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,Al=37496,Tl=37488,El=37489,To=37490,Cl=37491,Rl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Gl=37820,Vl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Eo=36285,Zl=36286;var Wr=2300,Da=2301,wa=2302,eh=2303,nh=2400,ih=2401,sh=2402;var Xf=3200;var Ph=0,qf=1,Vi="",Nn="srgb",As="srgb-linear",Xr="linear",Ne="srgb";var Aa=7680;var Yf=519,Zf=512,Jf=513,Kf=514,Ih=515,$f=516,jf=517,Lh=518,Dh=519,Qf=35044;var Nh="300 es",Yn=2e3,qr=2001;function Rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Pp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Pp.Float16Array=Float16Array);function Ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function td(){let i=Yr("canvas");return i.style.display="block",i}var ku={},or=null;function Uh(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function ed(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=ed(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=ed(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mi(...i){let t=i.join(" ");t in ku||(ku[t]=!0,ie(...i))}function nd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var id={[Ta]:Ta,[Ca]:bs,[Ra]:Ra,[Qi]:Pa,[Ea]:Ea,[bs]:Ca,[Ia]:Ia,[Pa]:Qi},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Na=180/Math.PI;function Mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function Lp(i,t){return(i%t+t)%t}function Rc(i,t,e){return(1-e)*i+e*t}function Jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dp(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Np(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vh=class Vh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vh.prototype.isVector2=!0;var kt=Vh,_i=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],_=n[s+3],p=r[o+0],u=r[o+1],x=r[o+2],S=r[o+3];if(_!==S||l!==p||c!==u||f!==x){let g=l*p+c*u+f*x+_*S;g<0&&(p=-p,u=-u,x=-x,S=-S,g=-g);let v=1-a;if(g<.9995){let b=Math.acos(g),R=Math.sin(b);v=Math.sin(v*b)/R,a=Math.sin(a*b)/R,l=l*v+p*a,c=c*v+u*a,f=f*v+x*a,_=_*v+S*a}else{l=l*v+p*a,c=c*v+u*a,f=f*v+x*a,_=_*v+S*a;let b=1/Math.sqrt(l*l+c*c+f*f+_*_);l*=b,c*=b,f*=b,_*=b}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=_}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],_=r[o],p=r[o+1],u=r[o+2],x=r[o+3];return t[e]=a*x+f*_+l*u-c*p,t[e+1]=l*x+f*p+c*_-a*u,t[e+2]=c*x+f*u+a*p-l*_,t[e+3]=f*x-a*_-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),_=a(r/2),p=l(n/2),u=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=p*f*_+c*u*x,this._y=c*u*_-p*f*x,this._z=c*f*x+p*u*_,this._w=c*f*_-p*u*x;break;case"YXZ":this._x=p*f*_+c*u*x,this._y=c*u*_-p*f*x,this._z=c*f*x-p*u*_,this._w=c*f*_+p*u*x;break;case"ZXY":this._x=p*f*_-c*u*x,this._y=c*u*_+p*f*x,this._z=c*f*x+p*u*_,this._w=c*f*_-p*u*x;break;case"ZYX":this._x=p*f*_-c*u*x,this._y=c*u*_+p*f*x,this._z=c*f*x-p*u*_,this._w=c*f*_+p*u*x;break;case"YZX":this._x=p*f*_+c*u*x,this._y=c*u*_+p*f*x,this._z=c*f*x-p*u*_,this._w=c*f*_-p*u*x;break;case"XZY":this._x=p*f*_-c*u*x,this._y=c*u*_-p*f*x,this._z=c*f*x+p*u*_,this._w=c*f*_+p*u*x;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],_=e[10],p=n+a+_;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>_){let u=2*Math.sqrt(1+n-a-_);this._w=(f-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>_){let u=2*Math.sqrt(1+a-n-_);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+_-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),_=2*(r*n-o*e);return this.x=e+l*c+o*_-a*f,this.y=n+l*f+a*c-r*_,this.z=s+l*_+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var Z=Hh,Pc=new Z,Gu=new _i,Wh=class Wh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],_=n[7],p=n[2],u=n[5],x=n[8],S=s[0],g=s[3],v=s[6],b=s[1],R=s[4],y=s[7],I=s[2],w=s[5],d=s[8];return r[0]=o*S+a*b+l*I,r[3]=o*g+a*R+l*w,r[6]=o*v+a*y+l*d,r[1]=c*S+f*b+_*I,r[4]=c*g+f*R+_*w,r[7]=c*v+f*y+_*d,r[2]=p*S+u*b+x*I,r[5]=p*g+u*R+x*w,r[8]=p*v+u*y+x*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],_=f*o-a*c,p=a*l-f*r,u=c*r-o*l,x=e*_+n*p+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=_*S,t[1]=(s*c-f*n)*S,t[2]=(a*n-s*o)*S,t[3]=p*S,t[4]=(f*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=u*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wh.prototype.isMatrix3=!0;var ce=Wh,Ic=new ce,Vu=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var Me=Up();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=Yr("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var Op=0,Dc=new Z,Mn=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=un,o=Gi,a=oi,l=Bn,c=i.DEFAULT_ANISOTROPY,f=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Mr(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Sh;Mn.DEFAULT_ANISOTROPY=1;var Xh=class Xh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],_=l[8],p=l[1],u=l[5],x=l[9],S=l[2],g=l[6],v=l[10];if(Math.abs(f-p)<.01&&Math.abs(_-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+p)<.1&&Math.abs(_+S)<.1&&Math.abs(x+g)<.1&&Math.abs(c+u+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,y=(u+1)/2,I=(v+1)/2,w=(f+p)/4,d=(_+S)/4,M=(x+g)/4;return R>y&&R>I?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=d/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=M/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=d/r,s=M/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-x)*(g-x)+(_-S)*(_-S)+(p-f)*(p-f));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(_-S)/b,this.z=(p-f)/b,this.w=Math.acos((c+u+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xh.prototype.isVector4=!0;var Ue=Xh,Fa=class extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var hl=class hl{constructor(t,e,n,s,r,o,a,l,c,f,_,p,u,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,_,p,u,x,S,g)}set(t,e,n,s,r,o,a,l,c,f,_,p,u,x,S,g){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=f,v[10]=_,v[14]=p,v[3]=u,v[7]=x,v[11]=S,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),_=Math.sin(r);if(t.order==="XYZ"){let p=o*f,u=o*_,x=a*f,S=a*_;e[0]=l*f,e[4]=-l*_,e[8]=c,e[1]=u+x*c,e[5]=p-S*c,e[9]=-a*l,e[2]=S-p*c,e[6]=x+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*f,u=l*_,x=c*f,S=c*_;e[0]=p+S*a,e[4]=x*a-u,e[8]=o*c,e[1]=o*_,e[5]=o*f,e[9]=-a,e[2]=u*a-x,e[6]=S+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*f,u=l*_,x=c*f,S=c*_;e[0]=p-S*a,e[4]=-o*_,e[8]=x+u*a,e[1]=u+x*a,e[5]=o*f,e[9]=S-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*f,u=o*_,x=a*f,S=a*_;e[0]=l*f,e[4]=x*c-u,e[8]=p*c+S,e[1]=l*_,e[5]=S*c+p,e[9]=u*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,x=a*l,S=a*c;e[0]=l*f,e[4]=S-p*_,e[8]=x*_+u,e[1]=_,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*_+x,e[10]=p-S*_}else if(t.order==="XZY"){let p=o*l,u=o*c,x=a*l,S=a*c;e[0]=l*f,e[4]=-_,e[8]=c*f,e[1]=p*_+S,e[5]=o*f,e[9]=u*_-x,e[2]=x*_-u,e[6]=a*f,e[10]=S*_+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,zp)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ji.crossVectors(n,Ln),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ji.crossVectors(n,Ln)),Ji.normalize(),Zo.crossVectors(Ln,Ji),s[0]=Ji.x,s[4]=Zo.x,s[8]=Ln.x,s[1]=Ji.y,s[5]=Zo.y,s[9]=Ln.y,s[2]=Ji.z,s[6]=Zo.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],_=n[5],p=n[9],u=n[13],x=n[2],S=n[6],g=n[10],v=n[14],b=n[3],R=n[7],y=n[11],I=n[15],w=s[0],d=s[4],M=s[8],L=s[12],C=s[1],z=s[5],U=s[9],N=s[13],F=s[2],k=s[6],D=s[10],E=s[14],B=s[3],G=s[7],X=s[11],$=s[15];return r[0]=o*w+a*C+l*F+c*B,r[4]=o*d+a*z+l*k+c*G,r[8]=o*M+a*U+l*D+c*X,r[12]=o*L+a*N+l*E+c*$,r[1]=f*w+_*C+p*F+u*B,r[5]=f*d+_*z+p*k+u*G,r[9]=f*M+_*U+p*D+u*X,r[13]=f*L+_*N+p*E+u*$,r[2]=x*w+S*C+g*F+v*B,r[6]=x*d+S*z+g*k+v*G,r[10]=x*M+S*U+g*D+v*X,r[14]=x*L+S*N+g*E+v*$,r[3]=b*w+R*C+y*F+I*B,r[7]=b*d+R*z+y*k+I*G,r[11]=b*M+R*U+y*D+I*X,r[15]=b*L+R*N+y*E+I*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],_=t[6],p=t[10],u=t[14],x=t[3],S=t[7],g=t[11],v=t[15],b=l*u-c*p,R=a*u-c*_,y=a*p-l*_,I=o*u-c*f,w=o*p-l*f,d=o*_-a*f;return e*(S*b-g*R+v*y)-n*(x*b-g*I+v*w)+s*(x*R-S*I+v*d)-r*(x*y-S*w+g*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],_=t[9],p=t[10],u=t[11],x=t[12],S=t[13],g=t[14],v=t[15],b=e*a-n*o,R=e*l-s*o,y=e*c-r*o,I=n*l-s*a,w=n*c-r*a,d=s*c-r*l,M=f*S-_*x,L=f*g-p*x,C=f*v-u*x,z=_*g-p*S,U=_*v-u*S,N=p*v-u*g,F=b*N-R*U+y*z+I*C-w*L+d*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return t[0]=(a*N-l*U+c*z)*k,t[1]=(s*U-n*N-r*z)*k,t[2]=(S*d-g*w+v*I)*k,t[3]=(p*w-_*d-u*I)*k,t[4]=(l*C-o*N-c*L)*k,t[5]=(e*N-s*C+r*L)*k,t[6]=(g*y-x*d-v*R)*k,t[7]=(f*d-p*y+u*R)*k,t[8]=(o*U-a*C+c*M)*k,t[9]=(n*C-e*U-r*M)*k,t[10]=(x*w-S*y+v*b)*k,t[11]=(_*y-f*w-u*b)*k,t[12]=(a*L-o*z-l*M)*k,t[13]=(e*z-n*L+s*M)*k,t[14]=(S*R-x*I-g*b)*k,t[15]=(f*I-_*R+p*b)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,_=a+a,p=r*c,u=r*f,x=r*_,S=o*f,g=o*_,v=a*_,b=l*c,R=l*f,y=l*_,I=n.x,w=n.y,d=n.z;return s[0]=(1-(S+v))*I,s[1]=(u+y)*I,s[2]=(x-R)*I,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(p+v))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(x+R)*d,s[9]=(g-b)*d,s[10]=(1-(p+S))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xs.set(s[0],s[1],s[2]).length(),a=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let c=1/o,f=1/a,_=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=f,$n.elements[5]*=f,$n.elements[6]*=f,$n.elements[8]*=_,$n.elements[9]*=_,$n.elements[10]*=_,e.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Yn,l=!1){let c=this.elements,f=2*r/(e-t),_=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),x,S;if(l)x=r/(o-r),S=o*r/(o-r);else if(a===Yn)x=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===qr)x=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=_,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,l=!1){let c=this.elements,f=2/(e-t),_=2/(n-s),p=-(e+t)/(e-t),u=-(n+s)/(n-s),x,S;if(l)x=1/(o-r),S=o/(o-r);else if(a===Yn)x=-2/(o-r),S=-(o+r)/(o-r);else if(a===qr)x=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=_,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};hl.prototype.isMatrix4=!0;var ke=hl,Xs=new Z,$n=new ke,Bp=new Z(0,0,0),zp=new Z(1,1,1),Ji=new Z,Zo=new Z,Ln=new Z,Wu=new ke,Xu=new _i,ts=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],_=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-_,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kp=0,qu=new Z,qs=new _i,Li=new ke,Jo=new Z,Nr=new Z,Gp=new Z,Vp=new _i,Yu=new Z(1,0,0),Zu=new Z(0,1,0),Ju=new Z(0,0,1),Ku={type:"added"},Hp={type:"removed"},Ys={type:"childadded",child:null},Nc={type:"childremoved",child:null},Uc=!0,Fc=!0,Un=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new ts,n=new _i,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new ce}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis(Ju,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis(Ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jo.copy(t):Jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Nr,Jo,this.up):Li.lookAt(Jo,Nr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Li),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let _=l[c];r(t.shapes,_)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),_=o(t.shapes),p=o(t.skeletons),u=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),_.length>0&&(n.shapes=_),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc=t}};Un.DEFAULT_UP=new Z(0,1,0);var dn=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wp={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),v=this._getHandJoint(c,S);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let f=c.joints["index-finger-tip"],_=c.joints["thumb-tip"],p=f.position.distanceTo(_.position),u=.02,x=.005;c.inputState.pinching&&p>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=Lp(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Oc(o,r,t+1/3),this.g=Oc(o,r,t),this.b=Oc(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Me.workingToColorSpace(yn.copy(this),t),Math.round(Se(yn.r*255,0,255))*65536+Math.round(Se(yn.g*255,0,255))*256+Math.round(Se(yn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let _=o-a;switch(c=f<=.5?_/(o+a):_/(2-o-a),o){case n:l=(s-r)/_+(s<r?6:0);break;case s:l=(r-n)/_+2;break;case r:l=(n-s)/_+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Nn){Me.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(_s),jn.s===0&&(jn.h=_s.h),_s.s===0&&(_s.h=jn.h);let n=Rc(jn.h,_s.h,e),s=Rc(jn.s,_s.s,e),r=Rc(jn.l,_s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new me;me.NAMES=sd;var Ts=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new Z,Di=new Z,Bc=new Z,Ni=new Z,Zs=new Z,Js=new Z,$u=new Z,zc=new Z,kc=new Z,Gc=new Z,Vc=new Ue,Hc=new Ue,Wc=new Ue,Kr=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Di.subVectors(n,e),Bc.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Di),l=Qn.dot(Bc),c=Di.dot(Di),f=Di.dot(Bc),_=o*c-a*a;if(_===0)return r.set(0,0,0),null;let p=1/_,u=(c*l-a*f)*p,x=(o*f-a*l)*p;return r.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Vc.setScalar(0),Hc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,n),Wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Hc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Di.subVectors(t,e),Qn.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Qn.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Zs.subVectors(s,n),Js.subVectors(r,n),zc.subVectors(t,n);let l=Zs.dot(zc),c=Js.dot(zc);if(l<=0&&c<=0)return e.copy(n);kc.subVectors(t,s);let f=Zs.dot(kc),_=Js.dot(kc);if(f>=0&&_<=f)return e.copy(s);let p=l*_-f*c;if(p<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(Zs,o);Gc.subVectors(t,r);let u=Zs.dot(Gc),x=Js.dot(Gc);if(x>=0&&u<=x)return e.copy(r);let S=u*c-l*x;if(S<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Js,a);let g=f*x-u*_;if(g<=0&&_-f>=0&&u-x>=0)return $u.subVectors(r,s),a=(_-f)/(_-f+(u-x)),e.copy(s).addScaledVector($u,a);let v=1/(g+S+p);return o=S*v,a=p*v,e.copy(n).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ur),$o.subVectors(this.max,Ur),Ks.subVectors(t.a,Ur),$s.subVectors(t.b,Ur),js.subVectors(t.c,Ur),!Xc(Xp,Ks,$s,js,$o)))return!1;Ki.subVectors($s,Ks),$i.subVectors(js,$s),vs.subVectors(Ks,js);let e=[0,-Ki.z,Ki.y,0,-$i.z,$i.y,0,-vs.z,vs.y,Ki.z,0,-Ki.x,$i.z,0,-$i.x,vs.z,0,-vs.x,-Ki.y,Ki.x,0,-$i.y,$i.x,0,-vs.y,vs.x,0];return Xc(e,Ks,$s,js,$o)?(jo.crossVectors(Ki,$i),e=[jo.x,jo.y,jo.z],Xc(e,Ks,$s,js,$o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ti=new Z,Ko=new vi,Ks=new Z,$s=new Z,js=new Z,Ki=new Z,$i=new Z,vs=new Z,Ur=new Z,$o=new Z,jo=new Z,ys=new Z,Xp=[1,0,0,0,1,0,0,0,1];function Xc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),f=n.dot(ys);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var rn=new Z,Qo=new kt,qp=0,He=class extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Np(t,this.array)}};var $r=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yp=new vi,Fr=new Z,qc=new Z,ni=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(qc)),this.expandByPoint(Fr.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zp=0,qn=new ke,Yc=new Un,Qs=new Z,Dn=new vi,Or=new vi,fi=new Z,ta=new Z,ea=new Z,We=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?jr:$r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ta.addVectors(this.boundingBox.min,Dn.min),ea.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(ta),this.boundingBox.expandByPoint(ea)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(ta.addVectors(Dn.min,Or.min),ea.addVectors(Dn.max,Or.max),Dn.expandByPoint(ta),Dn.expandByPoint(ea)):(Dn.expandByPoint(Or.min),Dn.expandByPoint(Or.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)fi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)fi.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),fi.add(Qs)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new Z,l[L]=new Z;let f=new Z,_=new Z,p=new Z,u=new kt,x=new kt,S=new kt,g=new Z,v=new Z;function b(L,C,z){c[L]=c[C]=c[z]=1,f.fromBufferAttribute(n,L),_.fromBufferAttribute(n,C),p.fromBufferAttribute(n,z),u.fromBufferAttribute(r,L),x.fromBufferAttribute(r,C),S.fromBufferAttribute(r,z),_.sub(f),p.sub(f),x.sub(u),S.sub(u);let U=1/(x.x*S.y-S.x*x.y);isFinite(U)&&(g.copy(_).multiplyScalar(S.y).addScaledVector(p,-x.y).multiplyScalar(U),v.copy(p).multiplyScalar(x.x).addScaledVector(_,-S.x).multiplyScalar(U),a[L].add(g),a[C].add(g),a[z].add(g),l[L].add(v),l[C].add(v),l[z].add(v))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let L=0,C=R.length;L<C;++L){let z=R[L],U=z.start,N=z.count;for(let F=U,k=Math.min(t.count,U+N);F<k;F+=3)b(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new Z,I=new Z,w=new Z,d=new Z;function M(L){w.fromBufferAttribute(s,L),d.copy(w);let C=a[L];y.copy(C),y.sub(w.multiplyScalar(w.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(d.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(d,y).normalize()),I.crossVectors(d,C);let U=I.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,U)}for(let L=0,C=n.count;L<C;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,f=new Z,_=new Z;if(t)for(let p=0,u=t.count;p<u;p+=3){let x=t.getX(p+0),S=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,g),f.subVectors(o,r),_.subVectors(s,r),f.cross(_),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),a.add(f),l.add(f),c.add(f),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),_.subVectors(s,r),f.cross(_),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,_=a.normalized,p=new c.constructor(l.length*f),u=0,x=0;for(let S=0,g=l.length;S<g;S++){a.isInterleavedBufferAttribute?u=l[S]*a.data.stride+a.offset:u=l[S]*f;for(let v=0;v<f;v++)p[x++]=c[u++]}return new He(p,f,_)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,_=c.length;f<_;f++){let p=c[f],u=t(p,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let _=0,p=c.length;_<p;_++){let u=c[_];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],_=r[c];for(let p=0,u=_.length;p<u;p++)f.push(_[p].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let _=o[c];this.addGroup(_.start,_.count,_.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zc=new Z,Jp=new Z,Kp=new ce,ei=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zc.subVectors(n,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$p=0,es=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=xr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_r,this.blendDst=vr,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new Z,Jc=new Z,na=new Z,ia=new Z,Qr=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),ia.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=ia.dot(this.direction),l=-ia.dot(na),c=ia.lengthSq(),f=Math.abs(1-o*o),_,p,u,x;if(f>0)if(_=o*l-a,p=o*a-l,x=r*f,_>=0)if(p>=-x)if(p<=x){let S=1/f;_*=S,p*=S,u=_*(_+o*p+2*a)+p*(o*_+p+2*l)+c}else p=r,_=Math.max(0,-(o*p+a)),u=-_*_+p*(p+2*l)+c;else p=-r,_=Math.max(0,-(o*p+a)),u=-_*_+p*(p+2*l)+c;else p<=-x?(_=Math.max(0,-(-o*r+a)),p=_>0?-r:Math.min(Math.max(-r,-l),r),u=-_*_+p*(p+2*l)+c):p<=x?(_=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(_=Math.max(0,-(o*r+a)),p=_>0?r:Math.min(Math.max(-r,-l),r),u=-_*_+p*(p+2*l)+c);else p=o>0?-r:r,_=Math.max(0,-(o*p+a)),u=-_*_+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(Jc).addScaledVector(na,p),u}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,_=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),_>=0?(a=(t.min.z-p.z)*_,l=(t.max.z-p.z)*_):(a=(t.max.z-p.z)*_,l=(t.min.z-p.z)*_),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,_=t.x-o.x,p=t.y-o.y,u=t.z-o.z,x=e.x-o.x,S=e.y-o.y,g=e.z-o.z,v=n.x-o.x,b=n.y-o.y,R=n.z-o.z,y=Math.abs(l),I=Math.abs(c),w=Math.abs(f),d,M,L,C,z,U,N,F,k,D,E,B;if(y>=I&&y>=w?(L=l,U=_,k=x,B=v,l>=0?(d=c,M=f,C=p,z=u,N=S,F=g,D=b,E=R):(d=f,M=c,C=u,z=p,N=g,F=S,D=R,E=b)):I>=w?(L=c,U=p,k=S,B=b,c>=0?(d=f,M=l,C=u,z=_,N=g,F=x,D=R,E=v):(d=l,M=f,C=_,z=u,N=x,F=g,D=v,E=R)):(L=f,U=u,k=g,B=R,f>=0?(d=l,M=c,C=_,z=p,N=x,F=S,D=v,E=b):(d=c,M=l,C=p,z=_,N=S,F=x,D=b,E=v)),L===0)return null;let G=d/L,X=M/L,$=1/L,h=C-G*U,Rt=z-X*U,tt=N-G*k,ut=F-X*k,at=D-G*B,bt=E-X*B,yt=at*ut-bt*tt,zt=h*bt-Rt*at,ae=tt*Rt-ut*h;if(s){if(yt<0||zt<0||ae<0)return null}else if((yt<0||zt<0||ae<0)&&(yt>0||zt>0||ae>0))return null;let Vt=yt+zt+ae;if(Vt===0)return null;let fe=$*(yt*U+zt*k+ae*B);return(Vt>0?fe<0:fe>0)?null:this.at(fe/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ju=new ke,Ms=new Qr,sa=new ni,Qu=new Z,ra=new Z,oa=new Z,aa=new Z,tf=new Z,ef=new Z,nf=new Z,la=new kt,ca=new kt,ha=new kt,Kc=new Ue,ua=new Ue,sf=new Z,fa=new Z,he=class extends Un{constructor(t=new We,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ua.setScalar(0);for(let c=0,f=o.length;c<f;c++){let _=l[c];_!==0&&(Kc.fromBufferAttribute(o[c],e),a?ua.addScaledVector(Kc,_):ua.addScaledVector(Kc.sub(n),_))}n.add(ua)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(sa.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(sa,Qu)===null||Ms.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(ju.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(ju),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,_=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,S=p.length;x<S;x++){let g=p[x],v=o[g.materialIndex],b=Math.max(g.start,u.start),R=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=b,I=R;y<I;y+=3){let w=a.getX(y),d=a.getX(y+1),M=a.getX(y+2);s=da(this,v,t,n,c,f,_,w,d,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),S=Math.min(a.count,u.start+u.count);for(let g=x,v=S;g<v;g+=3){let b=a.getX(g),R=a.getX(g+1),y=a.getX(g+2);s=da(this,o,t,n,c,f,_,b,R,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,S=p.length;x<S;x++){let g=p[x],v=o[g.materialIndex],b=Math.max(g.start,u.start),R=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=b,I=R;y<I;y+=3){let w=y,d=y+1,M=y+2;s=da(this,v,t,n,c,f,_,w,d,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let g=x,v=S;g<v;g+=3){let b=g,R=g+1,y=g+2;s=da(this,o,t,n,c,f,_,b,R,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function jp(i,t,e,n,s,r,o,a){let l;if(t.side===pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===yi,a),l===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:i}}function da(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ra),i.getVertexAttribute("position",l,oa),i.getVertexAttribute("position",c,aa);let f=jp(i,t,e,n,ra,oa,aa,sf);if(f){let _=new Z;Kr.getBarycoord(sf,ra,oa,aa,_),s&&(i.getVertexAttribute("uv",a,la),i.getVertexAttribute("uv",l,ca),i.getVertexAttribute("uv",c,ha),f.uv=new kt().addScaledVector(la,_.x).addScaledVector(ca,_.y).addScaledVector(ha,_.z)),r&&(i.getVertexAttribute("uv1",a,la),i.getVertexAttribute("uv1",l,ca),i.getVertexAttribute("uv1",c,ha),f.uv1=new kt().addScaledVector(la,_.x).addScaledVector(ca,_.y).addScaledVector(ha,_.z)),o&&(i.getVertexAttribute("normal",a,tf),i.getVertexAttribute("normal",l,ef),i.getVertexAttribute("normal",c,nf),f.normal=new Z().addScaledVector(tf,_.x).addScaledVector(ef,_.y).addScaledVector(nf,_.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new Z,materialIndex:0};Kr.getNormal(ra,oa,aa,p.normal),f.face=p,f.barycoord=_}return f}var to=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ke,f=Ke,_,p){super(null,o,a,l,c,f,s,r,_,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new ke,rf=new ke,pa=[],of=new vi,Qp=new ke,Br=new he,zr=new ni,is=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),of.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(of)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),zr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),rf.multiplyMatrices(n,tr),Br.matrixWorld=rf,Br.raycast(t,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new to(new Float32Array(s*this.count),s,this.count,ml,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ss=new ni,tm=new kt(.5,.5),ma=new Z,Es=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],_=r[5],p=r[6],u=r[7],x=r[8],S=r[9],g=r[10],v=r[11],b=r[12],R=r[13],y=r[14],I=r[15];if(s[0].setComponents(c-o,u-f,v-x,I-b).normalize(),s[1].setComponents(c+o,u+f,v+x,I+b).normalize(),s[2].setComponents(c+a,u+_,v+S,I+R).normalize(),s[3].setComponents(c-a,u-_,v-S,I-R).normalize(),n)s[4].setComponents(l,p,g,y).normalize(),s[5].setComponents(c-l,u-p,v-g,I-y).normalize();else if(s[4].setComponents(c-l,u-p,v-g,I-y).normalize(),e===Yn)s[5].setComponents(c+l,u+p,v+g,I+y).normalize();else if(e===qr)s[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=tm.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new ke,Ba=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var za=class extends es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ka=new Z,Ga=new Z,lf=new ke,kr=new Qr,ga=new ni,$c=new Z,cf=new Z,Va=class extends Un{constructor(t=new We,e=new za){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ka.fromBufferAttribute(e,s-1),Ga.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ka.distanceTo(Ga);t.setAttribute("lineDistance",new Re(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;lf.copy(s).invert(),kr.copy(t.ray).applyMatrix4(lf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,f=n.index,p=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let S=u,g=x-1;S<g;S+=c){let v=f.getX(S),b=f.getX(S+1),R=xa(this,t,kr,l,v,b,S);R&&e.push(R)}if(this.isLineLoop){let S=f.getX(x-1),g=f.getX(u),v=xa(this,t,kr,l,S,g,x-1);v&&e.push(v)}}else{let u=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let S=u,g=x-1;S<g;S+=c){let v=xa(this,t,kr,l,S,S+1,S);v&&e.push(v)}if(this.isLineLoop){let S=xa(this,t,kr,l,x-1,u,x-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ka.fromBufferAttribute(a,s),Ga.fromBufferAttribute(a,r),e.distanceSqToSegment(ka,Ga,$c,cf)>n)return;$c.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($c);if(!(c<t.near||c>t.far))return{distance:c,point:cf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var hf=new Z,uf=new Z,eo=class extends Va{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)hf.fromBufferAttribute(e,s),uf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hf.distanceTo(uf);t.setAttribute("lineDistance",new Re(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var no=class extends Mn{constructor(t=[],e=ki,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Bi=class extends Mn{constructor(t,e,n=si,s,r,o,a=Ke,l=Ke,c,f=gi,_=1){if(f!==gi&&f!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:_};super(p,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},io=class extends Bi{constructor(t,e=si,n=ki,s,r,o=Ke,a=Ke,l,c=gi){let f={width:t,height:t,depth:1},_=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},so=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},we=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],_=[],p=0,u=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(_,2));function x(S,g,v,b,R,y,I,w,d,M,L){let C=y/d,z=I/M,U=y/2,N=I/2,F=w/2,k=d+1,D=M+1,E=0,B=0,G=new Z;for(let X=0;X<D;X++){let $=X*z-N;for(let h=0;h<k;h++){let Rt=h*C-U;G[S]=Rt*b,G[g]=$*R,G[v]=F,c.push(G.x,G.y,G.z),G[S]=0,G[g]=0,G[v]=w>0?1:-1,f.push(G.x,G.y,G.z),_.push(h/d),_.push(1-X/M),E+=1}}for(let X=0;X<M;X++)for(let $=0;$<d;$++){let h=p+$+k*X,Rt=p+$+k*(X+1),tt=p+($+1)+k*(X+1),ut=p+($+1)+k*X;l.push(h,Rt,ut),l.push(Rt,tt,ut),B+=6}a.addGroup(u,B,L),u+=B,p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cr=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Z,f=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let _=0,p=3;_<=e;_++,p+=3){let u=n+_/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[p]/t+1)/2,f.y=(o[p+1]/t+1)/2,l.push(f.x,f.y)}for(let _=1;_<=e;_++)r.push(_,_+1,0);this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(a,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],_=[],p=[],u=[],x=0,S=[],g=n/2,v=0;b(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(p,3)),this.setAttribute("uv",new Re(u,2));function b(){let y=new Z,I=new Z,w=0,d=(e-t)/n;for(let M=0;M<=r;M++){let L=[],C=M/r,z=C*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,F=N*l+a,k=Math.sin(F),D=Math.cos(F);I.x=z*k,I.y=-C*n+g,I.z=z*D,_.push(I.x,I.y,I.z),y.set(k,d,D).normalize(),p.push(y.x,y.y,y.z),u.push(N,1-C),L.push(x++)}S.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let C=S[L][M],z=S[L+1][M],U=S[L+1][M+1],N=S[L][M+1];(t>0||L!==0)&&(f.push(C,z,N),w+=3),(e>0||L!==r-1)&&(f.push(z,U,N),w+=3)}c.addGroup(v,w,0),v+=w}function R(y){let I=x,w=new kt,d=new Z,M=0,L=y===!0?t:e,C=y===!0?1:-1;for(let U=1;U<=s;U++)_.push(0,g*C,0),p.push(0,C,0),u.push(.5,.5),x++;let z=x;for(let U=0;U<=s;U++){let F=U/s*l+a,k=Math.cos(F),D=Math.sin(F);d.x=L*D,d.y=g*C,d.z=L*k,_.push(d.x,d.y,d.z),p.push(0,C,0),w.x=k*.5+.5,w.y=D*.5*C+.5,u.push(w.x,w.y),x++}for(let U=0;U<s;U++){let N=I+U,F=z+U;y===!0?f.push(F,F+1,N):f.push(F+1,F,N),M+=3}c.addGroup(v,M,y===!0?1:2),v+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ha=class i extends We{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let R=new Z,y=new Z,I=new Z;for(let w=0;w<e.length;w+=3)u(e[w+0],R),u(e[w+1],y),u(e[w+2],I),l(R,y,I,b)}function l(b,R,y,I){let w=I+1,d=[];for(let M=0;M<=w;M++){d[M]=[];let L=b.clone().lerp(y,M/w),C=R.clone().lerp(y,M/w),z=w-M;for(let U=0;U<=z;U++)U===0&&M===w?d[M][U]=L:d[M][U]=L.clone().lerp(C,U/z)}for(let M=0;M<w;M++)for(let L=0;L<2*(w-M)-1;L++){let C=Math.floor(L/2);L%2===0?(p(d[M][C+1]),p(d[M+1][C]),p(d[M][C])):(p(d[M][C+1]),p(d[M+1][C+1]),p(d[M+1][C]))}}function c(b){let R=new Z;for(let y=0;y<r.length;y+=3)R.x=r[y+0],R.y=r[y+1],R.z=r[y+2],R.normalize().multiplyScalar(b),r[y+0]=R.x,r[y+1]=R.y,r[y+2]=R.z}function f(){let b=new Z;for(let R=0;R<r.length;R+=3){b.x=r[R+0],b.y=r[R+1],b.z=r[R+2];let y=g(b)/2/Math.PI+.5,I=v(b)/Math.PI+.5;o.push(y,1-I)}x(),_()}function _(){for(let b=0;b<o.length;b+=6){let R=o[b+0],y=o[b+2],I=o[b+4],w=Math.max(R,y,I),d=Math.min(R,y,I);w>.9&&d<.1&&(R<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function p(b){r.push(b.x,b.y,b.z)}function u(b,R){let y=b*3;R.x=t[y+0],R.y=t[y+1],R.z=t[y+2]}function x(){let b=new Z,R=new Z,y=new Z,I=new Z,w=new kt,d=new kt,M=new kt;for(let L=0,C=0;L<r.length;L+=9,C+=6){b.set(r[L+0],r[L+1],r[L+2]),R.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),w.set(o[C+0],o[C+1]),d.set(o[C+2],o[C+3]),M.set(o[C+4],o[C+5]),I.copy(b).add(R).add(y).divideScalar(3);let z=g(I);S(w,C+0,b,z),S(d,C+2,R,z),S(M,C+4,y,z)}}function S(b,R,y,I){I<0&&b.x===1&&(o[R]=b.x-1),y.x===0&&y.z===0&&(o[R]=I/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function v(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],p=n[s+1]-f,u=(o-f)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new kt:new Z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],o=[],a=new Z,l=new ke;for(let u=0;u<=t;u++){let x=u/t;s[u]=this.getTangentAt(x,new Z)}r[0]=new Z,o[0]=new Z;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),_=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),_<=c&&(c=_,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,x))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],u*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),_=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*f-u*_+this.aX,c=p*_+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,_){let p=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+_)+(l-a)/_;p*=f,u*=f,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ff=new Z,df=new Z,jc=new Oh,Qc=new Oh,th=new Oh,Xa=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(df.subVectors(s[0],s[1]).add(s[0]),c=df);let _=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(ff.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ff),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(_),u),S=Math.pow(_.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(f),u);S<1e-4&&(S=1),x<1e-4&&(x=S),g<1e-4&&(g=S),jc.initNonuniformCatmullRom(c.x,_.x,p.x,f.x,x,S,g),Qc.initNonuniformCatmullRom(c.y,_.y,p.y,f.y,x,S,g),th.initNonuniformCatmullRom(c.z,_.z,p.z,f.z,x,S,g)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,_.x,p.x,f.x,this.tension),Qc.initCatmullRom(c.y,_.y,p.y,f.y,this.tension),th.initCatmullRom(c.z,_.z,p.z,f.z,this.tension));return n.set(jc.calc(l),Qc.calc(l),th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function em(i,t){let e=1-i;return e*e*t}function nm(i,t){return 2*(1-i)*i*t}function im(i,t){return i*i*t}function Vr(i,t,e,n){return em(i,t)+nm(i,e)+im(i,n)}function sm(i,t){let e=1-i;return e*e*e*t}function rm(i,t){let e=1-i;return 3*e*e*i*t}function om(i,t){return 3*(1-i)*i*i*t}function am(i,t){return i*i*i*t}function Hr(i,t,e,n,s){return sm(i,t)+rm(i,e)+om(i,n)+am(i,s)}var ro=class extends Fn{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(t,s.x,r.x,o.x,a.x),Hr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends Fn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(t,s.x,r.x,o.x,a.x),Hr(t,s.y,r.y,o.y,a.y),Hr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends Fn{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Fn{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Fn{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Fn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y),Vr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],_=s[o>s.length-3?s.length-1:o+2];return n.set(pf(a,l.x,c.x,f.x,_.x),pf(a,l.y,c.y,f.y,_.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},mf=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Xa,CubicBezierCurve:ro,CubicBezierCurve3:qa,EllipseCurve:hr,LineCurve:oo,LineCurve3:Ya,QuadraticBezierCurve:ao,QuadraticBezierCurve3:Za,SplineCurve:lo}),Ja=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new mf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},co=class extends Ja{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new oo(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ao(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ro(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new hr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let _=c.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cs=class extends co{constructor(t){super(t),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new co().fromJSON(s))}return this}};function lm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=dm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let f=a,_=l;for(let p=e;p<s;p+=e){let u=i[p],x=i[p+1];u<a&&(a=u),x<l&&(l=x),u>f&&(f=u),x>_&&(_=x)}c=Math.max(f-a,_-l),c=c!==0?32767/c:0}return ho(r,o,e,a,l,c,0),o}function rd(i,t,e,n,s){let r;if(s===wm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=gf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=gf(o/n|0,i[o],i[o+1],r);return r&&ur(r,r.next)&&(fo(r),r=r.next),r}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Je(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ho(i,t,e,n,s,r,o){if(!i)return;!o&&r&&_m(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hm(i,n,s,r):cm(i)){t.push(l.i,i.i,c.i),fo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=um(Rs(i),t),ho(i,t,e,n,s,r,2)):o===2&&fm(i,t,e,n,s,r):ho(Rs(i),t,e,n,s,r,1);break}}}function cm(i){let t=i.prev,e=i,n=i.next;if(Je(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),_=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),x=n.next;for(;x!==t;){if(x.x>=f&&x.x<=p&&x.y>=_&&x.y<=u&&Gr(s,a,r,l,o,c,x.x,x.y)&&Je(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function hm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,_=r.y,p=o.y,u=Math.min(a,l,c),x=Math.min(f,_,p),S=Math.max(a,l,c),g=Math.max(f,_,p),v=rh(u,x,t,e,n),b=rh(S,g,t,e,n),R=i.prevZ,y=i.nextZ;for(;R&&R.z>=v&&y&&y.z<=b;){if(R.x>=u&&R.x<=S&&R.y>=x&&R.y<=g&&R!==s&&R!==o&&Gr(a,f,l,_,c,p,R.x,R.y)&&Je(R.prev,R,R.next)>=0||(R=R.prevZ,y.x>=u&&y.x<=S&&y.y>=x&&y.y<=g&&y!==s&&y!==o&&Gr(a,f,l,_,c,p,y.x,y.y)&&Je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;R&&R.z>=v;){if(R.x>=u&&R.x<=S&&R.y>=x&&R.y<=g&&R!==s&&R!==o&&Gr(a,f,l,_,c,p,R.x,R.y)&&Je(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;y&&y.z<=b;){if(y.x>=u&&y.x<=S&&y.y>=x&&y.y<=g&&y!==s&&y!==o&&Gr(a,f,l,_,c,p,y.x,y.y)&&Je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function um(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ur(n,s)&&ad(n,e,e.next,s)&&uo(n,s)&&uo(s,n)&&(t.push(n.i,e.i,s.i),fo(e),fo(e.next),e=i=s),e=e.next}while(e!==i);return Rs(e)}function fm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mm(o,a)){let l=ld(o,a);o=Rs(o,o.next),l=Rs(l,l.next),ho(o,t,e,n,s,r,0),ho(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=rd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ym(c))}s.sort(pm);for(let r=0;r<s.length;r++)e=mm(s[r],e);return e}function pm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mm(i,t){let e=gm(i,t);if(!e)return t;let n=ld(e,i);return Rs(n,n.next),Rs(e,e.next)}function gm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ur(i,e))return e;do{if(ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let _=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=n&&_>r&&(r=_,o=e.x<e.next.x?e:e.next,_===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&od(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let _=Math.abs(s-e.y)/(n-e.x);uo(e,i)&&(_<f||_===f&&(e.x>o.x||e.x===o.x&&xm(o,e)))&&(o=e,f=_)}e=e.next}while(e!==a);return o}function xm(i,t){return Je(i.prev,i,t.prev)<0&&Je(t.next,i,i.next)<0}function _m(i,t,e,n){let s=i;do s.z===0&&(s.z=rh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vm(s)}function vm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function rh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ym(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function od(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Gr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&od(i,t,e,n,s,r,o,a)}function Mm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sm(i,t)&&(uo(i,t)&&uo(t,i)&&bm(i,t)&&(Je(i.prev,i,t.prev)||Je(i,t.prev,t))||ur(i,t)&&Je(i.prev,i,i.next)>0&&Je(t.prev,t,t.next)>0)}function Je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function ad(i,t,e,n){let s=va(Je(i,t,e)),r=va(Je(i,t,n)),o=va(Je(e,n,i)),a=va(Je(e,n,t));return!!(s!==r&&o!==a||s===0&&_a(i,e,t)||r===0&&_a(i,n,t)||o===0&&_a(e,i,n)||a===0&&_a(e,t,n))}function _a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function va(i){return i>0?1:i<0?-1:0}function Sm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ad(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function uo(i,t){return Je(i.prev,i,i.next)<0?Je(i,t,i.next)>=0&&Je(i,i.prev,t)>=0:Je(i,t,i.prev)<0||Je(i,i.next,t)<0}function bm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ld(i,t){let e=oh(i.i,i.x,i.y),n=oh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gf(i,t,e,n){let s=oh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ah=class{static triangulate(t,e,n=2){return lm(t,e,n)}},rr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xf(t),_f(n,t);let o=t.length;e.forEach(xf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_f(n,e[l]);let a=ah.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _f(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ps=class i extends Ha{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zi=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,_=t/a,p=e/l,u=[],x=[],S=[],g=[];for(let v=0;v<f;v++){let b=v*p-o;for(let R=0;R<c;R++){let y=R*_-r;x.push(y,-b,0),S.push(0,0,1),g.push(R/a),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let b=0;b<a;b++){let R=b+c*v,y=b+c*(v+1),I=b+1+c*(v+1),w=b+1+c*v;u.push(R,y,w),u.push(y,I,w)}this.setIndex(u),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(S,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},fr=class i extends We{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],_=t,p=(e-t)/s,u=new Z,x=new kt;for(let S=0;S<=s;S++){for(let g=0;g<=n;g++){let v=r+g/n*o;u.x=_*Math.cos(v),u.y=_*Math.sin(v),l.push(u.x,u.y,u.z),c.push(0,0,1),x.x=(u.x/e+1)/2,x.y=(u.y/e+1)/2,f.push(x.x,x.y)}_+=p}for(let S=0;S<s;S++){let g=S*(n+1);for(let v=0;v<n;v++){let b=v+g,R=b,y=b+n+1,I=b+n+2,w=b+1;a.push(R,y,w),a.push(y,I,w)}}this.setIndex(a),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},dr=class i extends We{constructor(t=new Cs([new kt(0,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(o,2));function c(f){let _=s.length/3,p=f.extractPoints(e),u=p.shape,x=p.holes;rr.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,v=x.length;g<v;g++){let b=x[g];rr.isClockWise(b)===!0&&(x[g]=b.reverse())}let S=rr.triangulateShape(u,x);for(let g=0,v=x.length;g<v;g++){let b=x[g];u=u.concat(b)}for(let g=0,v=u.length;g<v;g++){let b=u[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,v=S.length;g<v;g++){let b=S[g],R=b[0]+_,y=b[1]+_,I=b[2]+_;n.push(R,y,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Am(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Am(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ss=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],_=new Z,p=new Z,u=[],x=[],S=[],g=[];for(let v=0;v<=n;v++){let b=[],R=v/n,y=o+R*a,I=t*Math.cos(y),w=Math.sqrt(t*t-I*I),d=0;v===0&&o===0?d=.5/e:v===n&&l===Math.PI&&(d=-.5/e);for(let M=0;M<=e;M++){let L=M/e,C=s+L*r;_.x=-w*Math.cos(C),_.y=I,_.z=w*Math.sin(C),x.push(_.x,_.y,_.z),p.copy(_).normalize(),S.push(p.x,p.y,p.z),g.push(L+d,1-R),b.push(c++)}f.push(b)}for(let v=0;v<n;v++)for(let b=0;b<e;b++){let R=f[v][b+1],y=f[v][b],I=f[v+1][b],w=f[v+1][b+1];(v!==0||o>0)&&u.push(R,y,w),(v!==n-1||l<Math.PI)&&u.push(y,I,w)}this.setIndex(u),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(S,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vf(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function vf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var cd={clone:Ns,merge:Sn},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new me().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ka=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $a=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=t,a=2*e-n;break;case sh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=t,l=2*n-e;break;case sh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,_=this._offsetNext,p=this._weightPrev,u=this._weightNext,x=(n-e)/(s-e),S=x*x,g=S*x,v=-p*g+2*p*S-p*x,b=(1+p)*g+(-1.5-2*p)*S+(-.5+p)*x+1,R=(-1-u)*g+(1.5+u)*S+.5*x,y=u*g-u*S;for(let I=0;I!==a;++I)r[I]=v*o[f+I]+b*o[c+I]+R*o[l+I]+y*o[_+I];return r}},tl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),_=1-f;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*f;return r}},el=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends rs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,_=this.outTangents;if(!f||!_){let x=(n-e)/(s-e),S=1-x;for(let g=0;g!==a;++g)r[g]=o[c+g]*S+o[l+g]*x;return r}let p=a*2,u=t-1;for(let x=0;x!==a;++x){let S=o[c+x],g=o[l+x],v=u*p+x*2,b=_[v],R=_[v+1],y=t*p+x*2,I=f[y],w=f[y+1],d=Pm(n,e,b,I,s);r[x]=hd(d,S,R,w,g)}return r}};function hd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Rm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=hd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Rm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ya(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ya(this.settings)&&(yf(this.settings.inTangents,t),yf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ya(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ip(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let _=a*n,p=_-n,u=_+n;for(let x=0;x!==n;++x){let S=e[_+x];if(S!==e[p+x]||S!==e[u+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let _=a*n,p=o*n;for(let u=0;u!==n;++u)e[p+u]=e[_+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Da;var os=class extends On{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Wr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)_i.slerpFlat(r,0,o,c-a,o,c,l);return r}},po=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends On{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Wr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,_){return c.push(f,_),this},this.removeHandler=function(f){let _=c.indexOf(f);return _!==-1&&c.splice(_,2),this},this.getHandler=function(f){for(let _=0,p=c.length;_<p;_+=2){let u=c[_],x=c[_+1];if(u.global&&(u.lastIndex=0),u.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new al,ll=class{constructor(t){this.manager=t!==void 0?t:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=new Z,Sa=new _i,di=new Z,mo=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,Sa,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ma,Sa,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new Z,Sf=new kt,bf=new kt,Tn=class extends mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Sf,bf),e.subVectors(bf,Sf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pr=class extends mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var nr=-90,ir=1,mr=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new Tn(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new Tn(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new Tn(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new Tn(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new Tn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,_=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(_,p,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},cl=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zh="\\[\\]\\.:\\/",Im=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",Lm="[^"+zh.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",kh),Nm=/(WCOD+)?/.source.replace("WCOD",Lm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),Om=new RegExp("^"+Dm+Nm+Um+Fm+"$"),Bm=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],lh=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(t){let e=Om.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(n)||ba.includes(e.objectIndex)||ba.includes(s)||ba.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=lh;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);var qh=class qh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};qh.prototype.isMatrix2=!0;var ch=qh;function Gh(i,t,e,n){let s=zm(n);switch(e){case Ch:return i*t;case ml:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case cs:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case oi:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case vl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case bl:case wl:case Tl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Al:case To:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Eo:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(i){switch(i){case Bn:case wh:return{byteLength:1,components:1};case yr:case Ah:case ri:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case si:case fl:case zn:return{byteLength:4,components:1};case Th:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gm(i){let t=new WeakMap;function e(l,c){let f=l.array,_=l.usage,p=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,_),l.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array!="undefined"&&f instanceof Float16Array)x=i.HALF_FLOAT;else if(f instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,f){let _=c.array,p=c.updateRanges;if(i.bindBuffer(f,l),p.length===0)i.bufferSubData(f,0,_);else{p.sort(s);let u=0;for(let x=1;x<p.length;x++){let S=p[u],g=p[x];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++u,p[u]=g)}p.length=u+1;for(let x=0,S=p.length;x<S;x++){let g=p[x];i.bufferSubData(f,g.start*_.BYTES_PER_ELEMENT,_,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let _=t.get(l);(!_||_.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,D0=`#ifdef USE_ANISOTROPY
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`uniform sampler2D dfgLUT;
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
}`,k0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform float backgroundBlurriness;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,Kg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,ax=`#define NORMAL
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
}`,lx=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,hx=`#define PHONG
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
}`,ux=`#define STANDARD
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
}`,fx=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,vx=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Vm,alphahash_pars_fragment:Hm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Jm,batching_pars_vertex:Km,batching_vertex:$m,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:l0,color_pars_vertex:c0,color_vertex:h0,common:u0,defaultnormal_vertex:f0,displacementmap_pars_vertex:d0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:_0,envmap_fragment:v0,envmap_common_pars_fragment:y0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:D0,envmap_vertex:b0,fog_vertex:w0,fog_pars_vertex:A0,fog_fragment:T0,fog_pars_fragment:E0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:R0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:I0,lights_pars_begin:L0,lights_toon_fragment:N0,lights_toon_pars_fragment:U0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:k0,lights_fragment_maps:G0,lights_fragment_end:V0,lightprobes_pars_fragment:H0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:Y0,map_fragment:Z0,map_pars_fragment:J0,map_particle_fragment:K0,map_particle_pars_fragment:$0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:dg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:xg,project_vertex:_g,dithering_fragment:vg,dithering_pars_fragment:yg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:wg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Tg,skinbase_vertex:Eg,skinning_pars_vertex:Cg,skinning_vertex:Rg,skinnormal_vertex:Pg,specularmap_fragment:Ig,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ng,transmission_fragment:Ug,transmission_pars_fragment:Fg,uv_pars_fragment:Og,uv_pars_vertex:Bg,uv_vertex:zg,worldpos_vertex:kg,background_vert:Gg,background_frag:Vg,backgroundCube_vert:Hg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:Zg,distance_vert:Jg,distance_frag:Kg,equirect_vert:$g,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ox,meshnormal_vert:ax,meshnormal_frag:lx,meshphong_vert:cx,meshphong_frag:hx,meshphysical_vert:ux,meshphysical_frag:fx,meshtoon_vert:dx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:xx,shadow_frag:_x,sprite_vert:vx,sprite_frag:yx},Po=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new no(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Is});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=un),new mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new he(new we(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ki||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(i,t,e){return new Po(i,{minFilter:Gi,generateMipmaps:t,type:ri,colorSpace:As,depthBuffer:e})}function br(i,t,e){return new $e({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:pn,blending:Is,depthTest:!1,depthWrite:!1})}function fd(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dd(i){return br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mx=256,pd=256,Sx=512,Jh=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jl(6/r),16),Mx),a=Math.min(2*o,pd),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ql(o,!1,!1),n.texture.minFilter=un);let _=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=bx());let p=this._blurMaterial.uniforms;return p.envMap.value=_.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(_.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ki||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jl(s),pd),Sx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function bx(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},wi={basic:{uniforms:Sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Sn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Sn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Sn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Sn([Ot.points,Ot.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Sn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Sn([Ot.common,Ot.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Sn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Sn([Ot.sprite,Ot.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Sn([Ot.common,Ot.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Sn([Ot.lights,Ot.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};wi.physical={uniforms:Sn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Kl={r:0,b:0,g:0},wx=new ke,Nd=new ce;Nd.set(-1,0,0,0,1,0,0,0,1);function Ax(i,t,e,n,s,r){let o=new me(0),a=s===!0?0:1,l,c,f=null,_=0,p=null,u=new WeakMap,x=null;function S(I){let w=I.isScene===!0?I.background:null;if(w&&w.isTexture){let d=w.mapping;(d===ki||d===ls||d===yo||d===Mo)&&I.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(I):w=t.get(w)}return w}function g(I){let w=I.background,d=u.get(I);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},u.set(I,d));let M=I.backgroundBlurriness;if(d.texture!==w||d.version!==w.pmremVersion||d.blurriness!==M){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new Jh(i)),d.renderTarget=x.fromTexture(w,M,d.renderTarget),d.texture!==w&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),w.addEventListener("dispose",d.onTextureDispose),d.texture=w),d.version=w.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function v(I){let w=!1,d=S(I);d===null?R(o,a):d&&d.isColor&&(R(d,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(I,w){let d=S(w);d&&d.isCubeTexture?(c===void 0&&(c=new he(new we(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Ns(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(w.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nd),c.material.toneMapped=Me.getTransfer(d.colorSpace)!==Ne,(f!==d||_!==d.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=d,_=d.version,p=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new he(new zi(2,2),new $e({name:"BackgroundMaterial",uniforms:Ns(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Me.getTransfer(d.colorSpace)!==Ne,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||_!==d.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,_=d.version,p=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function R(I,w){I.getRGB(Kl,Bh(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(I,w=1){o.set(I),a=w,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,R(o,a)},render:v,addToRenderList:b,dispose:y}}function Tx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(z,U,N,F,k){let D=!1,E=_(z,F,N,U);r!==E&&(r=E,c(r.object)),D=u(z,F,N,k),D&&x(z,F,N,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(z,U,N,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function f(z){return i.deleteVertexArray(z)}function _(z,U,N,F){let k=F.wireframe===!0,D=n[U.id];D===void 0&&(D={},n[U.id]=D);let E=z.isInstancedMesh===!0?z.id:0,B=D[E];B===void 0&&(B={},D[E]=B);let G=B[N.id];G===void 0&&(G={},B[N.id]=G);let X=G[k];return X===void 0&&(X=p(l()),G[k]=X),X}function p(z){let U=[],N=[],F=[];for(let k=0;k<e;k++)U[k]=0,N[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:F,object:z,attributes:{},index:null}}function u(z,U,N,F){let k=r.attributes,D=U.attributes,E=0,B=N.getAttributes();for(let G in B)if(B[G].location>=0){let $=k[G],h=D[G];if(h===void 0&&(G==="instanceMatrix"&&z.instanceMatrix&&(h=z.instanceMatrix),G==="instanceColor"&&z.instanceColor&&(h=z.instanceColor)),$===void 0||$.attribute!==h||h&&$.data!==h.data)return!0;E++}return r.attributesNum!==E||r.index!==F}function x(z,U,N,F){let k={},D=U.attributes,E=0,B=N.getAttributes();for(let G in B)if(B[G].location>=0){let $=D[G];$===void 0&&(G==="instanceMatrix"&&z.instanceMatrix&&($=z.instanceMatrix),G==="instanceColor"&&z.instanceColor&&($=z.instanceColor));let h={};h.attribute=$,$&&$.data&&(h.data=$.data),k[G]=h,E++}r.attributes=k,r.attributesNum=E,r.index=F}function S(){let z=r.newAttributes;for(let U=0,N=z.length;U<N;U++)z[U]=0}function g(z){v(z,0)}function v(z,U){let N=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;N[z]=1,F[z]===0&&(i.enableVertexAttribArray(z),F[z]=1),k[z]!==U&&(i.vertexAttribDivisor(z,U),k[z]=U)}function b(){let z=r.newAttributes,U=r.enabledAttributes;for(let N=0,F=U.length;N<F;N++)U[N]!==z[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function R(z,U,N,F,k,D,E){E===!0?i.vertexAttribIPointer(z,U,N,k,D):i.vertexAttribPointer(z,U,N,F,k,D)}function y(z,U,N,F){S();let k=F.attributes,D=N.getAttributes(),E=U.defaultAttributeValues;for(let B in D){let G=D[B];if(G.location>=0){let X=k[B];if(X===void 0&&(B==="instanceMatrix"&&z.instanceMatrix&&(X=z.instanceMatrix),B==="instanceColor"&&z.instanceColor&&(X=z.instanceColor)),X!==void 0){let $=X.normalized,h=X.itemSize,Rt=t.get(X);if(Rt===void 0)continue;let tt=Rt.buffer,ut=Rt.type,at=Rt.bytesPerElement,bt=ut===i.INT||ut===i.UNSIGNED_INT||X.gpuType===fl;if(X.isInterleavedBufferAttribute){let yt=X.data,zt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,ae=X.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Vt=0;Vt<G.locationSize;Vt++)v(G.location+Vt,yt.meshPerAttribute);z.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Vt=0;Vt<G.locationSize;Vt++)g(G.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Vt=0;Vt<G.locationSize;Vt++)R(G.location+Vt,h/G.locationSize,ut,$,zt*at,(ae+h/G.locationSize*Vt)*at,bt)}else{if(X.isInstancedBufferAttribute){for(let yt=0;yt<G.locationSize;yt++)v(G.location+yt,X.meshPerAttribute);z.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let yt=0;yt<G.locationSize;yt++)g(G.location+yt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let yt=0;yt<G.locationSize;yt++)R(G.location+yt,h/G.locationSize,ut,$,h*at,h/G.locationSize*yt*at,bt)}}else if(E!==void 0){let $=E[B];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(G.location,$);break;case 3:i.vertexAttrib3fv(G.location,$);break;case 4:i.vertexAttrib4fv(G.location,$);break;default:i.vertexAttrib1fv(G.location,$)}}}}b()}function I(){L();for(let z in n){let U=n[z];for(let N in U){let F=U[N];for(let k in F){let D=F[k];for(let E in D)f(D[E].object),delete D[E];delete F[k]}}delete n[z]}}function w(z){if(n[z.id]===void 0)return;let U=n[z.id];for(let N in U){let F=U[N];for(let k in F){let D=F[k];for(let E in D)f(D[E].object),delete D[E];delete F[k]}}delete n[z.id]}function d(z){for(let U in n){let N=n[U];for(let F in N){let k=N[F];if(k[z.id]===void 0)continue;let D=k[z.id];for(let E in D)f(D[E].object),delete D[E];delete k[z.id]}}}function M(z){for(let U in n){let N=n[U],F=z.isInstancedMesh===!0?z.id:0,k=N[F];if(k!==void 0){for(let D in k){let E=k[D];for(let B in E)f(E[B].object),delete E[B];delete k[D]}delete N[F],Object.keys(N).length===0&&delete n[U]}}}function L(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:S,enableAttribute:g,disableUnusedAttributes:b}}function Ex(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let p=0;for(let u=0;u<f;u++)p+=c[u];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Cx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==oi&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let M=d===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Bn&&d!==zn&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(ie("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:_,maxTextures:u,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:y,maxSamples:I,samples:w}}function Rx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ei,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(_,p){let u=_.length!==0||p||n!==0||s;return s=p,n=_.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,p){e=f(_,p,0)},this.setState=function(_,p,u){let x=_.clippingPlanes,S=_.clipIntersection,g=_.clipShadows,v=i.get(_);if(!s||x===null||x.length===0||r&&!g)r?f(null):c();else{let b=r?0:n,R=b*4,y=v.clippingState||null;l.value=y,y=f(x,p,R,u);for(let I=0;I!==R;++I)y[I]=e[I];v.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(_,p,u,x){let S=_!==null?_.length:0,g=null;if(S!==0){if(g=l.value,x!==!0||g===null){let v=u+S*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<v)&&(g=new Float32Array(v));for(let R=0,y=u;R!==S;++R,y+=4)o.copy(_[R]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var md=256,Px=3,Ix=20,Ud=256,Fd=16,Lx=3,Dx=new Z,Nx=new me,tc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let _=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,x=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Nx));let g=new mr(n,s,f);return g.position.copy(a),g.update(l,t),l.autoClear=_,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=x,t.background=S,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(md,Jl(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===ls?this._setSize(t.image.length===0?md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ql(t,!1,!1),n=Math.log2(t)-Px;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ux(),this._integrationMaterial=Fx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Lx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ud*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ox());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ux(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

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
	`)}function Fx(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fd}},`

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
	`)}function Ox(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ix}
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
	`)}function Bx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===yo||u===Mo)if(t.has(p)){let x=t.get(p).texture;return a(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let S=new Po(x.height);return S.fromEquirectangularTexture(i,p),t.set(p,S),p.addEventListener("dispose",c),a(S.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,x=u===yo||u===Mo,S=u===ki||u===ls;if(x||S){let g=e.get(p),v=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==v)return n===null&&(n=new tc(i)),g=x?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let b=p.image;return x&&b&&b.height>0||S&&b&&l(b)?(n===null&&(n=new tc(i)),g=x?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",f),g.texture):null}}}return p}function a(p,u){return u===yo?p.mapping=ki:u===Mo&&(p.mapping=ls),p}function l(p){let u=0,x=6;for(let S=0;S<x;S++)p[S]!==void 0&&u++;return u===x}function c(p){let u=p.target;u.removeEventListener("dispose",c);let x=t.get(u);x!==void 0&&(t.delete(u),x.dispose())}function f(p){let u=p.target;u.removeEventListener("dispose",f);let x=e.get(u);x!==void 0&&(e.delete(u),x.dispose())}function _(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function zx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function f(x){let S=x.attributes;for(let g in S)t.update(S[g],i.ARRAY_BUFFER)}function _(x){let S=x.index,g=x.attributes.position,v=0;if(g===void 0)return;let b=S!==null?S.count:g.count-1,R=g.count>=65535?jr:$r,y=new R(Math.ceil(b/3)*6,1),I=y.array;if(S!==null){let d=S.array;v=S.version;for(let M=0,L=0;M<b;M+=3){let C=d[M+0],z=d[M+1],U=d[M+2];I[L++]=C,I[L++]=z,I[L++]=z,I[L++]=U,I[L++]=U,I[L++]=C}}else{v=g.version;for(let d=0,M=0;d<b;d+=3){let L=d+0,C=d+1,z=d+2;I[M++]=L,I[M++]=C,I[M++]=C,I[M++]=z,I[M++]=z,I[M++]=L}}y.version=v;let w=r.get(x);w&&t.remove(w),r.set(x,y)}function p(x){let S=r.get(x);if(S){let g=x.index;g!==null&&S.version<g.version&&_(x)}else _(x);return r.get(x)}function u(){for(let x in s){let S=s[x].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:p,dispose:u}}function Gx(i,t,e){let n;function s(_){n=_}let r,o;function a(_){r=_.type,o=_.bytesPerElement}function l(_,p){i.drawElements(n,p,r,_*o),e.update(p,n,1)}function c(_,p,u){u!==0&&(i.drawElementsInstanced(n,p,r,_*o,u),e.update(p,n,u))}function f(_,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,_,0,u);let S=0;for(let g=0;g<u;g++)S+=p[g];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Vx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,t,e){let n=new WeakMap,s=new Ue;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,_=f!==void 0?f.length:0,p=n.get(a);if(p===void 0||p.count!==_){let L=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],R=0;u===!0&&(R=1),x===!0&&(R=2),S===!0&&(R=3);let y=a.attributes.position.count*R,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*I*4*_),d=new Zr(w,y,I,_);d.type=zn,d.needsUpdate=!0;let M=R*4;for(let C=0;C<_;C++){let z=g[C],U=v[C],N=b[C],F=y*I*4*C;for(let k=0;k<z.count;k++){let D=k*M;u===!0&&(s.fromBufferAttribute(z,k),w[F+D+0]=s.x,w[F+D+1]=s.y,w[F+D+2]=s.z,w[F+D+3]=0),x===!0&&(s.fromBufferAttribute(U,k),w[F+D+4]=s.x,w[F+D+5]=s.y,w[F+D+6]=s.z,w[F+D+7]=0),S===!0&&(s.fromBufferAttribute(N,k),w[F+D+8]=s.x,w[F+D+9]=s.y,w[F+D+10]=s.z,w[F+D+11]=N.itemSize===4?s.w:1)}}p={count:_,texture:d,size:new kt(y,I)},n.set(a,p),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];let x=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Wx(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,_=c.geometry,p=t.get(c,_);if(r.get(p)!==f&&(t.update(p),r.set(p,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return p}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var Xx={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[xh]:"CINEON_TONE_MAPPING",[_h]:"ACES_FILMIC_TONE_MAPPING",[yh]:"AGX_TONE_MAPPING",[Mh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function qx(i,t,e,n,s,r){let o=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new We;f.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Re([0,2,0,0,2,0],2));let _=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new he(f,_),u=new pr(-1,1,1,-1,0,1),x=null,S=null,g=!1,v,b=null,R=[],y=!1,I=performance.now();this.setSize=function(w,d){o.setSize(w,d),a!==null&&a.setSize(w,d),l!==null&&l.setSize(w,d);for(let M=0;M<R.length;M++){let L=R[M];L.setSize&&L.setSize(w,d)}},this.setEffects=function(w){R=w,y=R.length>0&&R[0].isRenderPass===!0;let d=o.width,M=o.height;R.length>0&&a===null&&(a=new En(d,M,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new En(d,M,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&R.some(C=>C.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Bi(d,M),r===!0&&(c.format=Si,c.type=Ds)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let C=0;C<R.length;C++){let z=R[C];z.setSize&&z.setSize(d,M),L&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(w,d){if(g||w.toneMapping===Mi&&R.length===0)return!1;if(b=d,d!==null){let M=d.width,L=d.height;(o.width!==M||o.height!==L)&&this.setSize(M,L)}return y===!1&&w.setRenderTarget(o),v=w.toneMapping,w.toneMapping=Mi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=v,g=!0;let d=performance.now(),M=(d-I)/1e3;I=d;let L=o,C=a;for(let z=0;z<R.length;z++){let U=R[z];U.enabled!==!1&&(U.render(w,C,L,M),U.needsSwap!==!1&&(L=C,C=C===a?l:a))}if(x!==w.outputColorSpace||S!==w.toneMapping){x=w.outputColorSpace,S=w.toneMapping,_.defines={},Me.getTransfer(x)===Ne&&(_.defines.SRGB_TRANSFER="");let z=Xx[S];z&&(_.defines[z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(b),w.render(p,u),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),_.dispose()}}var Od=new Mn,Bd=new Bi(1,1),zd=new io(1),kd=new Zr,Gd=new Oa,Vd=new no,gd=[],xd=[],_d=new Float32Array(16),vd=new Float32Array(9),yd=new Float32Array(4);function wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nc(i,t){let e=xd[t];e===void 0&&(e=new Int32Array(t),xd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;yd.set(n),i.uniformMatrix2fv(this.addr,!1,yd),ln(e,n)}}function jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;vd.set(n),i.uniformMatrix3fv(this.addr,!1,vd),ln(e,n)}}function Qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;_d.set(n),i.uniformMatrix4fv(this.addr,!1,_d),ln(e,n)}}function t_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function ic(i){return i.version===0&&(i.compareFunction=Dh,i.needsUpdate=!0),i}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ic(Bd):r=Od,e.setTexture2D(t||r,s)}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gd,s)}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ic(zd):r=Vd,e.setTextureCube(t||r,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kd,s)}function f_(i){switch(i){case 5126:return Yx;case 35664:return Zx;case 35665:return Jx;case 35666:return Kx;case 35674:return $x;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function d_(i,t){i.uniform1fv(this.addr,t)}function p_(i,t){let e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function m_(i,t){let e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function g_(i,t){let e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function x_(i,t){let e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function __(i,t){let e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v_(i,t){let e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y_(i,t){i.uniform1iv(this.addr,t)}function M_(i,t){i.uniform2iv(this.addr,t)}function S_(i,t){i.uniform3iv(this.addr,t)}function b_(i,t){i.uniform4iv(this.addr,t)}function w_(i,t){i.uniform1uiv(this.addr,t)}function A_(i,t){i.uniform2uiv(this.addr,t)}function T_(i,t){i.uniform3uiv(this.addr,t)}function E_(i,t){i.uniform4uiv(this.addr,t)}function C_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ic(Bd):o=Od;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function R_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gd,r[o])}function P_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ic(zd):o=Vd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function I_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kd,r[o])}function L_(i){switch(i){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return w_;case 36294:return A_;case 36295:return T_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}var Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=f_(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L_(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function Md(i,t){i.seq.push(t),i.map[t.id]=t}function D_(i,t,e){let n=i.name,s=n.length;for(Yh.lastIndex=0;;){let r=Yh.exec(n),o=Yh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Md(e,c===void 0?new Kh(a,i,t):new $h(a,i,t));break}else{let _=e.map[a];_===void 0&&(_=new jh(a),Md(e,_)),e=_}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);D_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N_=37297,U_=0;function F_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bd=new ce;function O_(i){Me._getMatrix(bd,Me.workingColorSpace,i);let t=`mat3( ${bd.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+F_(i.getShaderSource(t),a)}else return r}function B_(i,t){let e=O_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z_={[mh]:"Linear",[gh]:"Reinhard",[xh]:"Cineon",[_h]:"ACESFilmic",[yh]:"AgX",[Mh]:"Neutral",[vh]:"Custom"};function k_(i,t){let e=z_[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new Z;function G_(){Me.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function H_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ro(i){return i!==""}function Ad(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Td(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(i){return i.replace(X_,q_)}function q_(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qh(e)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ed(i){return i.replace(Y_,Z_)}function Z_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var J_={[go]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function K_(i){return J_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[ls]:"ENVMAP_MODE_REFRACTION"};function j_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q_={[ph]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q_[i.combine]||"ENVMAP_BLENDING_NONE"}function ev(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=K_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=j_(e),_=tv(e),p=V_(e),u=H_(r),x=s.createProgram(),S,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ro).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ro).join(`
`),g.length>0&&(g+=`
`)):(S=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),g=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?_e.tonemapping_pars_fragment:"",e.toneMapping!==Mi?k_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,B_("linearToOutputTexel",e.outputColorSpace),G_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),o=Qh(o),o=Ad(o,e),o=Td(o,e),a=Qh(a),a=Ad(a,e),a=Td(a,e),o=Ed(o),a=Ed(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,S=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=v+S+o,R=v+g+a,y=Sd(s,s.VERTEX_SHADER,b),I=Sd(s,s.FRAGMENT_SHADER,R);s.attachShader(x,y),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(C){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(I)||"",F=z.trim(),k=U.trim(),D=N.trim(),E=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(E=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,I);else{let G=wd(s,y,"vertex"),X=wd(s,I,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+G+`
`+X)}else F!==""?ie("WebGLProgram: Program Info Log:",F):(k===""||D==="")&&(B=!1);B&&(C.diagnostics={runnable:E,programLog:F,vertexShader:{log:k,prefix:S},fragmentShader:{log:D,prefix:g}})}s.deleteShader(y),s.deleteShader(I),d=new Sr(s,x),M=W_(s,x)}let d;this.getUniforms=function(){return d===void 0&&w(this),d};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,N_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=I,this}var nv=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eu(t),e.set(t,n)),n}},eu=class{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}};function iv(i){return i===cs||i===To||i===Eo}function sv(i,t,e,n,s,r){let o=new Jr,a=new tu,l=new Set,c=[],f=new Map,_=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(d){return l.add(d),d===0?"uv":`uv${d}`}function x(d,M,L,C,z,U){let N=C.fog,F=z.geometry,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,D=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,E=t.get(d.envMap||k,D),B=p[d.type],G=n.precision;d.precision!==null&&(G=n.getMaxPrecision(d.precision),G!==d.precision&&ie("WebGLProgram.getParameters:",d.precision,"not supported, using",G,"instead."));let X=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=X!==void 0?X.length:0,h=0;F.morphAttributes.position!==void 0&&(h=1),F.morphAttributes.normal!==void 0&&(h=2),F.morphAttributes.color!==void 0&&(h=3);let Rt,tt,ut,at;if(B){let Pt=wi[B];Rt=Pt.vertexShader,tt=Pt.fragmentShader}else{Rt=d.vertexShader,tt=d.fragmentShader;let Pt=a.getVertexShaderStage(d),pe=a.getFragmentShaderStage(d);a.update(d,Pt,pe),ut=Pt.id,at=pe.id}let bt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),zt=z.isInstancedMesh===!0,ae=z.isBatchedMesh===!0,Vt=!!d.map,fe=!!d.matcap,de=!!E,te=de&&E.isPMREMTexture===!0,Pe=!!d.aoMap,Ie=!!d.lightMap,Xe=!!d.bumpMap&&d.wireframe===!1,Le=!!d.normalMap,In=!!d.displacementMap,nn=!!d.emissiveMap,gn=!!d.metalnessMap,Ae=!!d.roughnessMap,De=d.anisotropy>0,K=d.clearcoat>0,xn=d.diffuseRoughness>0,Ge=d.dispersion>0,Fe=d.retroreflectivity>0,xt=d.iridescence>0,qe=d.sheen>0,ne=d.transmission>0,le=De&&!!d.anisotropyMap,O=K&&!!d.clearcoatMap,A=K&&!!d.clearcoatNormalMap,nt=K&&!!d.clearcoatRoughnessMap,vt=xn&&!!d.diffuseRoughnessMap,dt=xt&&!!d.iridescenceMap,wt=xt&&!!d.iridescenceThicknessMap,Et=qe&&!!d.sheenColorMap,lt=qe&&!!d.sheenRoughnessMap,ct=!!d.specularMap,Ct=!!d.specularColorMap,Gt=!!d.specularIntensityMap,H=ne&&!!d.transmissionMap,ot=ne&&!!d.thicknessMap,_t=!!d.gradientMap,St=!!d.alphaMap,It=d.alphaTest>0,Lt=!!d.alphaHash,ee=!!d.extensions,ht=Mi;d.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let jt=te?E.isCompressedCubeTexture?E.image[0].mipmaps:E.mipmaps:null,Nt={shaderID:B,shaderType:d.type,shaderName:d.name,vertexShader:Rt,fragmentShader:tt,defines:d.defines,customVertexShaderID:ut,customFragmentShaderID:at,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:G,batching:ae,batchingColor:ae&&z._colorsTexture!==null,instancing:zt,instancingColor:zt&&z.instanceColor!==null,instancingMorph:zt&&z.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Vt,matcap:fe,envMap:de,envMapMode:de&&E.mapping,envMapPMREM:te,envMapMaxLod:te?jt.length-1:null,envMapSize:te?jt[0].width:null,aoMap:Pe,lightMap:Ie,bumpMap:Xe,normalMap:Le,displacementMap:In,emissiveMap:nn,normalMapObjectSpace:Le&&d.normalMapType===qf,normalMapTangentSpace:Le&&d.normalMapType===Ph,packedNormalMap:Le&&d.normalMapType===Ph&&iv(d.normalMap.format),metalnessMap:gn,roughnessMap:Ae,anisotropy:De,anisotropyMap:le,clearcoat:K,clearcoatMap:O,clearcoatNormalMap:A,clearcoatRoughnessMap:nt,diffuseRoughness:xn,diffuseRoughnessMap:vt,dispersion:Ge,retroreflection:Fe,iridescence:xt,iridescenceMap:dt,iridescenceThicknessMap:wt,sheen:qe,sheenColorMap:Et,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Ct,specularIntensityMap:Gt,transmission:ne,transmissionMap:H,thicknessMap:ot,gradientMap:_t,opaque:d.transparent===!1&&d.blending===xr&&d.alphaToCoverage===!1,alphaMap:St,alphaTest:It,alphaHash:Lt,combine:d.combine,mapUv:Vt&&u(d.map.channel),aoMapUv:Pe&&u(d.aoMap.channel),lightMapUv:Ie&&u(d.lightMap.channel),bumpMapUv:Xe&&u(d.bumpMap.channel),normalMapUv:Le&&u(d.normalMap.channel),displacementMapUv:In&&u(d.displacementMap.channel),emissiveMapUv:nn&&u(d.emissiveMap.channel),metalnessMapUv:gn&&u(d.metalnessMap.channel),roughnessMapUv:Ae&&u(d.roughnessMap.channel),anisotropyMapUv:le&&u(d.anisotropyMap.channel),clearcoatMapUv:O&&u(d.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&u(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&u(d.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&u(d.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&u(d.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&u(d.sheenColorMap.channel),sheenRoughnessMapUv:lt&&u(d.sheenRoughnessMap.channel),specularMapUv:ct&&u(d.specularMap.channel),specularColorMapUv:Ct&&u(d.specularColorMap.channel),specularIntensityMapUv:Gt&&u(d.specularIntensityMap.channel),transmissionMapUv:H&&u(d.transmissionMap.channel),thicknessMapUv:ot&&u(d.thicknessMap.channel),alphaMapUv:St&&u(d.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Le||De),vertexNormals:!!F.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!F.attributes.uv&&(Vt||St),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||F.attributes.normal===void 0&&Le===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:yt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:h,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Vt&&d.map.isVideoTexture===!0&&Me.getTransfer(d.map.colorSpace)===Ne,decodeVideoTextureEmissive:nn&&d.emissiveMap.isVideoTexture===!0&&Me.getTransfer(d.emissiveMap.colorSpace)===Ne,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===on,flipSided:d.side===pn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ee&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&d.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function S(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let L in d.defines)M.push(L),M.push(d.defines[L]);return d.isRawShaderMaterial===!1&&(g(M,d),v(M,d)),M.push(d.customProgramCacheKey),M.join()}function g(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function v(d,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function b(d){let M=p[d.type],L;if(M){let C=wi[M];L=cd.clone(C.uniforms)}else L=d.uniforms;return L}function R(d,M){let L=f.get(M);return L!==void 0?++L.usedTimes:(L=new ev(i,M,d,s),c.push(L),f.set(M,L)),L}function y(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),f.delete(d.cacheKey),d.destroy()}}function I(d){a.remove(d)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:b,acquireProgram:R,releaseProgram:y,releaseShaderCache:I,programs:c,dispose:w}}function rv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,x,S,g,v){let b=i[t];return b===void 0?(b={id:p.id,object:p,geometry:u,material:x,materialVariant:o(p),groupOrder:S,renderOrder:p.renderOrder,z:g,group:v},i[t]=b):(b.id=p.id,b.object=p,b.geometry=u,b.material=x,b.materialVariant=o(p),b.groupOrder=S,b.renderOrder=p.renderOrder,b.z=g,b.group=v),t++,b}function l(p,u,x,S,g,v,b){b.reversedDepth===!0&&(g=-g);let R=a(p,u,x,S,g,v);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):e.push(R)}function c(p,u,x,S,g,v){let b=a(p,u,x,S,g,v);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function f(p,u){e.length>1&&e.sort(p||ov),n.length>1&&n.sort(u||Rd),s.length>1&&s.sort(u||Rd)}function _(){for(let p=t,u=i.length;p<u;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:_,sort:f}}function av(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pd,i.set(n,[o])):s>=r.length?(o=new Pd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new me};break;case"SpotLight":e={position:new Z,direction:new Z,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hv=0;function uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fv(i){let t=new lv,e=cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new ke,o=new ke;function a(c){let f=0,_=0,p=0,u=0,x=0,S=0,g=0,v=0,b=0,R=0,y=0,I=0,w=0,d=0,M=0,L=0;c.sort(uv);for(let z=0,U=c.length;z<U;z++){let N=c[z],F=N.color,k=N.intensity,D=N.distance,E=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===cs?E=N.shadow.map.texture:E=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=F.r*k,_+=F.g*k,p+=F.b*k;else if(N.isSunLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,X=e.get(N);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=X,n.sunShadowMap[x]=E;let $=G.getViewportCount();for(let h=0;h<$;h++)n.sunShadowMatrix[S+h]=G.getMatrix(h),n.sunShadowCascade[S+h]=G._cascadeData[h];S+=$,x++}n.sun[u]=B,u++}else if(N.isDirectionalLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,X=e.get(N);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=E,n.directionalShadowMatrix[g]=N.shadow.matrix,I++}n.directional[g]=B,g++}else if(N.isSpotLight){let B=t.get(N);B.position.setFromMatrixPosition(N.matrixWorld),B.color.copy(F).multiplyScalar(k),B.distance=D,B.coneCos=Math.cos(N.angle),B.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),B.decay=N.decay,n.spot[b]=B;let G=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,G.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[b]=G.matrix,N.castShadow){let X=e.get(N);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,n.spotShadow[b]=X,n.spotShadowMap[b]=E,d++}b++}else if(N.isRectAreaLight){let B=t.get(N);B.color.copy(F).multiplyScalar(k),B.halfWidth.set(N.width*.5,0,0),B.halfHeight.set(0,N.height*.5,0),n.rectArea[R]=B,R++}else if(N.isPointLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),B.distance=N.distance,B.decay=N.decay,N.castShadow){let G=N.shadow,X=e.get(N);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,n.pointShadow[v]=X,n.pointShadowMap[v]=E,n.pointShadowMatrix[v]=N.shadow.matrix,w++}n.point[v]=B,v++}else if(N.isHemisphereLight){let B=t.get(N);B.skyColor.copy(N.color).multiplyScalar(k),B.groundColor.copy(N.groundColor).multiplyScalar(k),n.hemi[y]=B,y++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=_,n.ambient[2]=p;let C=n.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==v||C.spotLength!==b||C.rectAreaLength!==R||C.hemiLength!==y||C.numSunShadows!==x||C.numDirectionalShadows!==I||C.numPointShadows!==w||C.numSpotShadows!==d||C.numSpotMaps!==M)&&(n.sun.length=u,n.directional.length=g,n.spot.length=b,n.rectArea.length=R,n.point.length=v,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,C.sunLength=u,C.directionalLength=g,C.pointLength=v,C.spotLength=b,C.rectAreaLength=R,C.hemiLength=y,C.numSunShadows=x,C.numDirectionalShadows=I,C.numPointShadows=w,C.numSpotShadows=d,C.numSpotMaps=M,n.version=hv++)}function l(c,f){let _=0,p=0,u=0,x=0,S=0,g=0,v=f.matrixWorldInverse;for(let b=0,R=c.length;b<R;b++){let y=c[b];if(y.isSunLight){let I=n.sun[_];I.direction.setFromMatrixPosition(y.matrixWorld),I.direction.transformDirection(v),_++}else if(y.isDirectionalLight){let I=n.directional[p];I.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(v),p++}else if(y.isSpotLight){let I=n.spot[x];I.position.setFromMatrixPosition(y.matrixWorld),I.position.applyMatrix4(v),I.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(v),x++}else if(y.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(y.matrixWorld),I.position.applyMatrix4(v),o.identity(),r.copy(y.matrixWorld),r.premultiply(v),o.extractRotation(r),I.halfWidth.set(y.width*.5,0,0),I.halfHeight.set(0,y.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),S++}else if(y.isPointLight){let I=n.point[u];I.position.setFromMatrixPosition(y.matrixWorld),I.position.applyMatrix4(v),u++}else if(y.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(y.matrixWorld),I.direction.transformDirection(v),g++}}}return{setup:a,setupView:l,state:n}}function Id(i){let t=new fv(i),e=[],n=[],s=[];function r(_){f.camera=_,e.length=0,n.length=0,s.length=0}function o(_){_.isLightProbeGrid?s.push(_):e.push(_)}function a(_){n.push(_)}function l(){t.setup(e),s.sort((_,p)=>_.priority-p.priority||_.id-p.id)}function c(_){t.setupView(e,_)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Id(i),t.set(s,[a])):r>=o.length?(a=new Id(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`,gv=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],xv=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Ld=new ke,Co=new Z,Zh=new Z;function _v(i,t,e){let n=new Es,s=new kt,r=new kt,o=new Ue,a=new $a,l=new ja,c={},f=e.maxTextureSize,_={[yi]:pn,[pn]:yi,[on]:on},p=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let x=new We;x.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new he(x,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let v=this.type;this.render=function(w,d,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Tf&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=go);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Is),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=v!==this.type;N&&d.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=w.length;F<k;F++){let D=w[F],E=D.shadow;if(E===void 0){ie("WebGLShadowMap:",D,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let B=E.getFrameExtents();s.multiply(B),r.copy(E.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/B.x),s.x=r.x*B.x,E.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/B.y),s.y=r.y*B.y,E.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(E.camera._reversedDepth=G,E.map===null||N===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===gr){if(D.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new En(s.x,s.y,{format:cs,type:ri,minFilter:un,magFilter:un,generateMipmaps:!1}),E.map.texture.name=D.name+".shadowMap",E.map.depthTexture=new Bi(s.x,s.y,zn),E.map.depthTexture.name=D.name+".shadowMapDepth",E.map.depthTexture.format=gi,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Ke,E.map.depthTexture.magFilter=Ke}else D.isPointLight?(E.map=new Po(s.x),E.map.depthTexture=new io(s.x,si)):(E.map=new En(s.x,s.y),E.map.depthTexture=new Bi(s.x,s.y,si)),E.map.depthTexture.name=D.name+".shadowMap",E.map.depthTexture.format=gi,this.type===go?(E.map.depthTexture.compareFunction=G?Lh:Ih,E.map.depthTexture.minFilter=un,E.map.depthTexture.magFilter=un):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Ke,E.map.depthTexture.magFilter=Ke);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==s.x||E.map.height!==s.y)&&E.map.setSize(s.x,s.y);let X=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();D.isPointLight!==!0&&E.updateMatrices(D,M);let $=(E.camera.layers.mask&4294967294)!==0?E.camera.layers:M.layers;for(let h=0;h<X;h++){let Rt=E.getCamera(h);if(D.isPointLight){let tt=E.camera,ut=E.matrix,at=D.distance||tt.far;at!==tt.far&&(tt.far=at,tt.updateProjectionMatrix()),Co.setFromMatrixPosition(D.matrixWorld),tt.position.copy(Co),Zh.copy(tt.position),Zh.add(gv[h]),tt.up.copy(xv[h]),tt.lookAt(Zh),tt.updateMatrixWorld(),ut.makeTranslation(-Co.x,-Co.y,-Co.z),Ld.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),E._frustum.setFromProjectionMatrix(Ld,tt.coordinateSystem,tt.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)i.setRenderTarget(E.map,h),i.clear();else{h===0&&(i.setRenderTarget(E.map),i.clear());let tt=E.getViewport(h);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),U.viewport(o)}n=E.getFrustum(h),y(d,M,Rt,D,$,this.type)}E.isPointLightShadow!==!0&&this.type===gr&&b(E,M),E.needsUpdate=!1}v=this.type,g.needsUpdate=!1,i.setRenderTarget(L,C,z)};function b(w,d){let M=t.update(S);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new En(s.x,s.y,{format:cs,type:ri}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(d,null,M,p,S,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(d,null,M,u,S,null)}function R(w,d,M,L){let C=null,z=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)C=z;else if(C=M.isPointLight===!0?l:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let U=C.uuid,N=d.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let k=F[N];k===void 0&&(k=C.clone(),F[N]=k,d.addEventListener("dispose",I)),C=k}if(C.visible=d.visible,C.wireframe=d.wireframe,L===gr?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:_[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=M}return C}function y(w,d,M,L,C,z){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===gr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let F=t.update(w),k=w.material;if(Array.isArray(k)){let D=F.groups;for(let E=0,B=D.length;E<B;E++){let G=D[E],X=k[G.materialIndex];if(X&&X.visible){let $=R(w,X,L,z);w.onBeforeShadow(i,w,d,M,F,$,G),i.renderBufferDirect(M,null,F,$,w,G),w.onAfterShadow(i,w,d,M,F,$,G)}}}else if(k.visible){let D=R(w,k,L,z);w.onBeforeShadow(i,w,d,M,F,D,null),i.renderBufferDirect(M,null,F,D,w,null),w.onAfterShadow(i,w,d,M,F,D,null)}}let N=w.children;for(let F=0,k=N.length;F<k;F++)y(N[F],d,M,L,C,z)}function I(w){w.target.removeEventListener("dispose",I);for(let M in c){let L=c[M],C=w.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function vv(i,t){function e(){let H=!1,ot=new Ue,_t=null,St=new Ue(0,0,0,0);return{setMask:function(It){_t!==It&&!H&&(i.colorMask(It,It,It,It),_t=It)},setLocked:function(It){H=It},setClear:function(It,Lt,ee,ht,jt){jt===!0&&(It*=ht,Lt*=ht,ee*=ht),ot.set(It,Lt,ee,ht),St.equals(ot)===!1&&(i.clearColor(It,Lt,ee,ht),St.copy(ot))},reset:function(){H=!1,_t=null,St.set(-1,0,0,0)}}}function n(){let H=!1,ot=!1,_t=null,St=null,It=null;return{setReversed:function(Lt){if(ot!==Lt){let ee=t.get("EXT_clip_control");Lt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),ot=Lt;let ht=It;It=null,this.setClear(ht)}},getReversed:function(){return ot},setTest:function(Lt){Lt?yt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(Lt){_t!==Lt&&!H&&(i.depthMask(Lt),_t=Lt)},setFunc:function(Lt){if(ot&&(Lt=id[Lt]),St!==Lt){switch(Lt){case Ta:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case bs:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Lt}},setLocked:function(Lt){H=Lt},setClear:function(Lt){It!==Lt&&(It=Lt,ot&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){H=!1,_t=null,St=null,It=null,ot=!1}}}function s(){let H=!1,ot=null,_t=null,St=null,It=null,Lt=null,ee=null,ht=null,jt=null;return{setTest:function(Nt){H||(Nt?yt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Nt){ot!==Nt&&!H&&(i.stencilMask(Nt),ot=Nt)},setFunc:function(Nt,Pt,pe){(_t!==Nt||St!==Pt||It!==pe)&&(i.stencilFunc(Nt,Pt,pe),_t=Nt,St=Pt,It=pe)},setOp:function(Nt,Pt,pe){(Lt!==Nt||ee!==Pt||ht!==pe)&&(i.stencilOp(Nt,Pt,pe),Lt=Nt,ee=Pt,ht=pe)},setLocked:function(Nt){H=Nt},setClear:function(Nt){jt!==Nt&&(i.clearStencil(Nt),jt=Nt)},reset:function(){H=!1,ot=null,_t=null,St=null,It=null,Lt=null,ee=null,ht=null,jt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,f={},_={},p={},u=new WeakMap,x=[],S=null,g=!1,v=null,b=null,R=null,y=null,I=null,w=null,d=null,M=new me(0,0,0),L=0,C=!1,z=null,U=null,N=null,F=null,k=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,B=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(G)[1]),E=B>=1):G.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),E=B>=2);let X=null,$={},h=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),tt=new Ue().fromArray(h),ut=new Ue().fromArray(Rt);function at(H,ot,_t,St){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(H,Lt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<_t;ee++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(ot+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let bt={};bt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Qi),Le(!1),In(hh),yt(i.CULL_FACE),Ie(Is);function yt(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function zt(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function ae(H,ot){return H===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===ot&&p[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),p[i.DRAW_FRAMEBUFFER]=ot,p[i.READ_FRAMEBUFFER]=ot,!0):p[H]===ot?!1:(i.bindFramebuffer(H,ot),p[H]=ot,!0)}function Vt(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),p[H]||null}function fe(H,ot){let _t=x,St=!1;if(H){_t=u.get(ot),_t===void 0&&(_t=[],u.set(ot,_t));let It=H.textures;if(_t.length!==It.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,ee=It.length;Lt<ee;Lt++)_t[Lt]=i.COLOR_ATTACHMENT0+Lt;_t.length=It.length,St=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,St=!0);St&&i.drawBuffers(_t)}function de(H){return S!==H?(i.useProgram(H),S=H,!0):!1}let te={[Ls]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[Cf]:i.FUNC_REVERSE_SUBTRACT};te[Rf]=i.MIN,te[Pf]=i.MAX;let Pe={[_o]:i.ZERO,[vo]:i.ONE,[If]:i.SRC_COLOR,[_r]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Df]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[vr]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(H,ot,_t,St,It,Lt,ee,ht,jt,Nt){if(H===Is){g===!0&&(zt(i.BLEND),g=!1);return}if(g===!1&&(yt(i.BLEND),g=!0),H!==xo){if(H!==v||Nt!==C){if((b!==Ls||I!==Ls)&&(i.blendEquation(i.FUNC_ADD),b=Ls,I=Ls),Nt)switch(H){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uh:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",H);break}else switch(H){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",H);break}R=null,y=null,w=null,d=null,M.set(0,0,0),L=0,v=H,C=Nt}return}It=It||ot,Lt=Lt||_t,ee=ee||St,(ot!==b||It!==I)&&(i.blendEquationSeparate(te[ot],te[It]),b=ot,I=It),(_t!==R||St!==y||Lt!==w||ee!==d)&&(i.blendFuncSeparate(Pe[_t],Pe[St],Pe[Lt],Pe[ee]),R=_t,y=St,w=Lt,d=ee),(ht.equals(M)===!1||jt!==L)&&(i.blendColor(ht.r,ht.g,ht.b,jt),M.copy(ht),L=jt),v=H,C=!1}function Xe(H,ot){H.side===on?zt(i.CULL_FACE):yt(i.CULL_FACE);let _t=H.side===pn;ot&&(_t=!_t),Le(_t),H.blending===xr&&H.transparent===!1?Ie(Is):Ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let St=H.stencilWrite;a.setTest(St),St&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),gn(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(H){z!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),z=H)}function In(H){H!==wf?(yt(i.CULL_FACE),H!==U&&(H===hh?i.cullFace(i.BACK):H===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),U=H}function nn(H){H!==N&&(E&&i.lineWidth(H),N=H)}function gn(H,ot,_t){H?(yt(i.POLYGON_OFFSET_FILL),(F!==ot||k!==_t)&&(F=ot,k=_t,o.getReversed()&&(ot=-ot,_t=-_t),i.polygonOffset(ot,_t))):zt(i.POLYGON_OFFSET_FILL)}function Ae(H){H?yt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function De(H){H===void 0&&(H=i.TEXTURE0+D-1),X!==H&&(i.activeTexture(H),X=H)}function K(H,ot,_t){_t===void 0&&(X===null?_t=i.TEXTURE0+D-1:_t=X);let St=$[_t];St===void 0&&(St={type:void 0,texture:void 0},$[_t]=St),(St.type!==H||St.texture!==ot)&&(X!==_t&&(i.activeTexture(_t),X=_t),i.bindTexture(H,ot||bt[H]),St.type=H,St.texture=ot)}function xn(){let H=$[X];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ge(){try{i.compressedTexImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function Fe(){try{i.compressedTexImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function xt(){try{i.texSubImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function qe(){try{i.texSubImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function O(){try{i.texStorage2D(...arguments)}catch(H){re("WebGLState:",H)}}function A(){try{i.texStorage3D(...arguments)}catch(H){re("WebGLState:",H)}}function nt(){try{i.texImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function vt(){try{i.texImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function dt(H){return _[H]!==void 0?_[H]:i.getParameter(H)}function wt(H,ot){_[H]!==ot&&(i.pixelStorei(H,ot),_[H]=ot)}function Et(H){tt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),tt.copy(H))}function lt(H){ut.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ut.copy(H))}function ct(H,ot){let _t=c.get(ot);_t===void 0&&(_t=new WeakMap,c.set(ot,_t));let St=_t.get(H);St===void 0&&(St=i.getUniformBlockIndex(ot,H.name),i.uniformBlockBinding(ot,St,St),_t.set(H,St))}function Ct(H,ot,_t){let It=c.get(ot).get(H);l[It]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,_t),l[It]=_t)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},_={},X=null,$={},p={},l={},u=new WeakMap,x=[],S=null,g=!1,v=null,b=null,R=null,y=null,I=null,w=null,d=null,M=new me(0,0,0),L=0,C=!1,z=null,U=null,N=null,F=null,k=null,tt.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:zt,bindFramebuffer:ae,getBoundFramebuffer:Vt,drawBuffers:fe,useProgram:de,setBlending:Ie,setMaterial:Xe,setFlipSided:Le,setCullFace:In,setLineWidth:nn,setPolygonOffset:gn,setScissorTest:Ae,activeTexture:De,bindTexture:K,unbindTexture:xn,compressedTexImage2D:Ge,compressedTexImage3D:Fe,texImage2D:nt,texImage3D:vt,pixelStorei:wt,getParameter:dt,updateUBOMapping:ct,uniformBlockBinding:Ct,texStorage2D:O,texStorage3D:A,texSubImage2D:xt,texSubImage3D:qe,compressedTexSubImage2D:ne,compressedTexSubImage3D:le,scissor:Et,viewport:lt,reset:Gt}}function yv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,f=new WeakMap,_=new Set,p,u=new WeakMap,x=new Set,S=new FinalizationRegistry(O=>x.delete(O)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(O,A){return g?new OffscreenCanvas(O,A):Yr("canvas")}function b(O,A,nt){let vt=1,dt=le(O);if((dt.width>nt||dt.height>nt)&&(vt=nt/Math.max(dt.width,dt.height)),vt<1)if(typeof HTMLImageElement!="undefined"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&O instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&O instanceof ImageBitmap||typeof VideoFrame!="undefined"&&O instanceof VideoFrame){let wt=Math.floor(vt*dt.width),Et=Math.floor(vt*dt.height);p===void 0&&(p=v(wt,Et));let lt=A?v(wt,Et):p;return lt.width=wt,lt.height=Et,lt.getContext("2d").drawImage(O,0,0,wt,Et),ie("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+wt+"x"+Et+")."),lt}else return"data"in O&&ie("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),O;return O}function R(O){return O.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function y(O){i.generateMipmap(O)}function I(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(O,A,nt,vt,dt,wt=!1){if(O!==null){if(i[O]!==void 0)return i[O];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Et;vt&&(Et=t.get("EXT_texture_norm16"),Et||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=A;if(A===i.RED&&(nt===i.FLOAT&&(lt=i.R32F),nt===i.HALF_FLOAT&&(lt=i.R16F),nt===i.UNSIGNED_BYTE&&(lt=i.R8),nt===i.UNSIGNED_SHORT&&Et&&(lt=Et.R16_EXT),nt===i.SHORT&&Et&&(lt=Et.R16_SNORM_EXT)),A===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.R8UI),nt===i.UNSIGNED_SHORT&&(lt=i.R16UI),nt===i.UNSIGNED_INT&&(lt=i.R32UI),nt===i.BYTE&&(lt=i.R8I),nt===i.SHORT&&(lt=i.R16I),nt===i.INT&&(lt=i.R32I)),A===i.RG&&(nt===i.FLOAT&&(lt=i.RG32F),nt===i.HALF_FLOAT&&(lt=i.RG16F),nt===i.UNSIGNED_BYTE&&(lt=i.RG8),nt===i.UNSIGNED_SHORT&&Et&&(lt=Et.RG16_EXT),nt===i.SHORT&&Et&&(lt=Et.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(lt=i.RG16UI),nt===i.UNSIGNED_INT&&(lt=i.RG32UI),nt===i.BYTE&&(lt=i.RG8I),nt===i.SHORT&&(lt=i.RG16I),nt===i.INT&&(lt=i.RG32I)),A===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),nt===i.UNSIGNED_INT&&(lt=i.RGB32UI),nt===i.BYTE&&(lt=i.RGB8I),nt===i.SHORT&&(lt=i.RGB16I),nt===i.INT&&(lt=i.RGB32I)),A===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(lt=i.RGBA32UI),nt===i.BYTE&&(lt=i.RGBA8I),nt===i.SHORT&&(lt=i.RGBA16I),nt===i.INT&&(lt=i.RGBA32I)),A===i.RGB&&(nt===i.UNSIGNED_SHORT&&Et&&(lt=Et.RGB16_EXT),nt===i.SHORT&&Et&&(lt=Et.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),A===i.RGBA){let ct=wt?Xr:Me.getTransfer(dt);nt===i.FLOAT&&(lt=i.RGBA32F),nt===i.HALF_FLOAT&&(lt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(lt=ct===Ne?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Et&&(lt=Et.RGBA16_EXT),nt===i.SHORT&&Et&&(lt=Et.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function d(O,A){let nt;return O?A===null||A===si||A===Ds?nt=i.DEPTH24_STENCIL8:A===zn?nt=i.DEPTH32F_STENCIL8:A===yr&&(nt=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===si||A===Ds?nt=i.DEPTH_COMPONENT24:A===zn?nt=i.DEPTH_COMPONENT32F:A===yr&&(nt=i.DEPTH_COMPONENT16),nt}function M(O,A){return R(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ke&&O.minFilter!==un?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function L(O){let A=new WeakRef(O);n.get(O).__ref=A,x.add(A),S.register(O,A,A)}function C(O){let A=n.get(O).__ref;A!==void 0&&(x.delete(A),S.unregister(A))}function z(O){N(O.target)}function U(O){F(O.target)}function N(O){O.removeEventListener("dispose",z),C(O),D(O),O.isVideoTexture&&f.delete(O),O.isHTMLTexture&&_.delete(O)}function F(O){O.removeEventListener("dispose",U),C(O),B(O)}function k(){for(let O of x){let A=O.deref();A!==void 0&&(A.isRenderTarget===!0?F(A):N(A))}x.clear(),_.clear()}function D(O){let A=n.get(O);if(A.__webglInit===void 0)return;let nt=O.source,vt=u.get(nt);if(vt){let dt=vt[A.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&E(O),Object.keys(vt).length===0&&u.delete(nt)}n.remove(O)}function E(O){let A=n.get(O);i.deleteTexture(A.__webglTexture);let nt=O.source,vt=u.get(nt);delete vt[A.__cacheKey],o.memory.textures--}function B(O){let A=n.get(O);A.__depthDisposeCallback&&A.__depthDisposeCallback();let nt=O.depthTexture;if(nt&&nt.renderTarget===O&&N(nt),O.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(A.__webglFramebuffer[dt]))for(let wt=0;wt<A.__webglFramebuffer[dt].length;wt++)i.deleteFramebuffer(A.__webglFramebuffer[dt][wt]);else i.deleteFramebuffer(A.__webglFramebuffer[dt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[dt])}else{if(Array.isArray(A.__webglFramebuffer))for(let dt=0;dt<A.__webglFramebuffer.length;dt++)i.deleteFramebuffer(A.__webglFramebuffer[dt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let dt=0;dt<A.__webglColorRenderbuffer.length;dt++)A.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[dt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let vt=O.textures;for(let dt=0,wt=vt.length;dt<wt;dt++){let Et=n.get(vt[dt]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(vt[dt])}n.remove(O)}let G=0;function X(){G=0}function $(){return G}function h(O){G=O}function Rt(){let O=G;return O>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,O}function tt(O){let A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.mipmapsAutoUpdate),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function ut(O,A){let nt=n.get(O);if(O.isVideoTexture&&qe(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&nt.__version!==O.version){let vt=O.image;if(vt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(nt,O,A);return}}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+A)}function at(O,A){let nt=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){Ie(nt,O,A);return}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+A)}function bt(O,A){let nt=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){Ie(nt,O,A);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+A)}function yt(O,A){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){Xe(nt,O,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+A)}let zt={[ws]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},ae={[Ke]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[bh]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Wf]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Vt={[Zf]:i.NEVER,[Dh]:i.ALWAYS,[Jf]:i.LESS,[Ih]:i.LEQUAL,[Kf]:i.EQUAL,[Lh]:i.GEQUAL,[$f]:i.GREATER,[jf]:i.NOTEQUAL};function fe(O,A){let nt=A.magFilter,vt=A.minFilter;if(A.type===zn&&A.format!==gi&&A.format!==Si&&t.has("OES_texture_float_linear")===!1&&((nt!==Ke||vt!==Ke&&vt!==ul)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=Ke,vt=vt!==Ke&&vt!==un&&A.mipmaps.length>0?ul:Ke),i.texParameteri(O,i.TEXTURE_WRAP_S,zt[A.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,zt[A.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,zt[A.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,ae[nt]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,ae[vt]),A.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ke||A.minFilter!==bh&&A.minFilter!==Gi||A.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function de(O,A){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",z),L(A));let vt=A.source,dt=u.get(vt);dt===void 0&&(dt={},u.set(vt,dt));let wt=tt(A);if(wt!==O.__cacheKey){dt[wt]===void 0&&(dt[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),dt[wt].usedTimes++;let Et=dt[O.__cacheKey];Et!==void 0&&(dt[O.__cacheKey].usedTimes--,Et.usedTimes===0&&E(A)),O.__cacheKey=wt,O.__webglTexture=dt[wt].texture}return nt}function te(O,A,nt){return Math.floor(Math.floor(O/nt)/A)}function Pe(O,A,nt,vt){let wt=O.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,nt,vt,A.data);else{wt.sort((Gt,H)=>Gt.start-H.start);let Et=0;for(let Gt=1;Gt<wt.length;Gt++){let H=wt[Et],ot=wt[Gt],_t=H.start+H.count,St=te(ot.start,A.width,4),It=te(H.start,A.width,4);ot.start<=_t+1&&St===It&&te(ot.start+ot.count-1,A.width,4)===St?H.count=Math.max(H.count,ot.start+ot.count-H.start):(++Et,wt[Et]=ot)}wt.length=Et+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Gt=0,H=wt.length;Gt<H;Gt++){let ot=wt[Gt],_t=Math.floor(ot.start/4),St=Math.ceil(ot.count/4),It=_t%A.width,Lt=Math.floor(_t/A.width),ee=St,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,It,Lt,ee,ht,nt,vt,A.data)}O.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function Ie(O,A,nt){let vt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(vt=i.TEXTURE_3D);let dt=de(O,A),wt=A.source;e.bindTexture(vt,O.__webglTexture,i.TEXTURE0+nt);let Et=n.get(wt);if(wt.version!==Et.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let ht=Me.getPrimaries(Me.workingColorSpace),jt=A.colorSpace===Vi?null:Me.getPrimaries(A.colorSpace),Nt=A.colorSpace===Vi||ht===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ct=b(A.image,!1,s.maxTextureSize);ct=ne(A,ct);let Ct=r.convert(A.format,A.colorSpace),Gt=r.convert(A.type),H=w(A.internalFormat,Ct,Gt,A.normalized,A.colorSpace,A.isVideoTexture);fe(vt,A);let ot,_t=A.mipmaps,St=A.isVideoTexture!==!0,It=Et.__version===void 0||dt===!0,Lt=wt.dataReady,ee=M(A,ct);if(A.isDepthTexture)H=d(A.format===Si,A.type),It&&(St?e.texStorage2D(i.TEXTURE_2D,1,H,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,H,ct.width,ct.height,0,Ct,Gt,null));else if(A.isDataTexture)if(_t.length>0){St&&It&&e.texStorage2D(i.TEXTURE_2D,ee,H,_t[0].width,_t[0].height);for(let ht=0,jt=_t.length;ht<jt;ht++)ot=_t[ht],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,ot.width,ot.height,Ct,Gt,ot.data):e.texImage2D(i.TEXTURE_2D,ht,H,ot.width,ot.height,0,Ct,Gt,ot.data);A.generateMipmaps=!1}else St?(It&&e.texStorage2D(i.TEXTURE_2D,ee,H,ct.width,ct.height),Lt&&Pe(A,ct,Ct,Gt)):e.texImage2D(i.TEXTURE_2D,0,H,ct.width,ct.height,0,Ct,Gt,ct.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){St&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,H,_t[0].width,_t[0].height,ct.depth);for(let ht=0,jt=_t.length;ht<jt;ht++)if(ot=_t[ht],A.format!==oi)if(Ct!==null)if(St){if(Lt)if(A.layerUpdates.size>0){let Nt=Gh(ot.width,ot.height,A.format,A.type);for(let Pt of A.layerUpdates){let pe=ot.data.subarray(Pt*Nt/ot.data.BYTES_PER_ELEMENT,(Pt+1)*Nt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Pt,ot.width,ot.height,1,Ct,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,ot.width,ot.height,ct.depth,Ct,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,H,ot.width,ot.height,ct.depth,0,ot.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,ot.width,ot.height,ct.depth,Ct,Gt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,H,ot.width,ot.height,ct.depth,0,Ct,Gt,ot.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{St&&It&&e.texStorage2D(i.TEXTURE_2D,ee,H,_t[0].width,_t[0].height);for(let ht=0,jt=_t.length;ht<jt;ht++)ot=_t[ht],A.format!==oi?Ct!==null?St?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,ot.width,ot.height,Ct,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,H,ot.width,ot.height,0,ot.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Lt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,ot.width,ot.height,Ct,Gt,ot.data):e.texImage2D(i.TEXTURE_2D,ht,H,ot.width,ot.height,0,Ct,Gt,ot.data)}else if(A.isDataArrayTexture)if(St){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,H,ct.width,ct.height,ct.depth),Lt)if(A.layerUpdates.size>0){let ht=Gh(ct.width,ct.height,A.format,A.type);for(let jt of A.layerUpdates){let Nt=ct.data.subarray(jt*ht/ct.data.BYTES_PER_ELEMENT,(jt+1)*ht/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,ct.width,ct.height,1,Ct,Gt,Nt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Gt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,ct.width,ct.height,ct.depth,0,Ct,Gt,ct.data);else if(A.isData3DTexture)St?(It&&e.texStorage3D(i.TEXTURE_3D,ee,H,ct.width,ct.height,ct.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Gt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,H,ct.width,ct.height,ct.depth,0,Ct,Gt,ct.data);else if(A.isFramebufferTexture){if(It)if(St)e.texStorage2D(i.TEXTURE_2D,ee,H,ct.width,ct.height);else{let ht=ct.width,jt=ct.height;for(let Nt=0;Nt<ee;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,H,ht,jt,0,Ct,Gt,null),ht>>=1,jt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==ht){ht.appendChild(ct),_.add(A),ht.onpaint=pe=>{let Te=pe.changedElements;for(let bn of _)Te.includes(bn.image)&&(bn.needsUpdate=!0)},ht.requestPaint();return}let jt;try{jt=ht.getElementImageDefaultSize(ct)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ht.requestPaint();return}let Nt=Math.ceil(jt.width),Pt=Math.ceil(jt.height);if(Nt===0||Pt===0)return;(It||O.__width!==Nt||O.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=Nt,O.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Nt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(St&&It){let ht=le(_t[0]);e.texStorage2D(i.TEXTURE_2D,ee,H,ht.width,ht.height)}for(let ht=0,jt=_t.length;ht<jt;ht++)ot=_t[ht],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Ct,Gt,ot):e.texImage2D(i.TEXTURE_2D,ht,H,Ct,Gt,ot);A.generateMipmaps=!1}else if(St){if(It){let ht=le(ct);e.texStorage2D(i.TEXTURE_2D,ee,H,ht.width,ht.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Gt,ct)}else e.texImage2D(i.TEXTURE_2D,0,H,Ct,Gt,ct);R(A)&&A.mipmapsAutoUpdate===!0&&y(vt),Et.__version=wt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Xe(O,A,nt){if(A.image.length!==6)return;let vt=de(O,A),dt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+nt);let wt=n.get(dt);if(dt.version!==wt.__version||vt===!0){e.activeTexture(i.TEXTURE0+nt);let Et=Me.getPrimaries(Me.workingColorSpace),lt=A.colorSpace===Vi?null:Me.getPrimaries(A.colorSpace),ct=A.colorSpace===Vi||Et===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Ct=A.isCompressedTexture||A.image[0].isCompressedTexture,Gt=A.image[0]&&A.image[0].isDataTexture,H=[];for(let Pt=0;Pt<6;Pt++)!Ct&&!Gt?H[Pt]=b(A.image[Pt],!0,s.maxCubemapSize):H[Pt]=Gt?A.image[Pt].image:A.image[Pt],H[Pt]=ne(A,H[Pt]);let ot=H[0],_t=r.convert(A.format,A.colorSpace),St=r.convert(A.type),It=w(A.internalFormat,_t,St,A.normalized,A.colorSpace),Lt=A.isVideoTexture!==!0,ee=wt.__version===void 0||vt===!0,ht=dt.dataReady,jt=M(A,ot);fe(i.TEXTURE_CUBE_MAP,A);let Nt;if(A.isDepthTexture){if(It=d(A.format===Si,A.type),ee)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,ot.width,ot.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,ot.width,ot.height,0,_t,St,null)}else if(Ct){Lt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,It,ot.width,ot.height);for(let Pt=0;Pt<6;Pt++){Nt=H[Pt].mipmaps;for(let pe=0;pe<Nt.length;pe++){let Te=Nt[pe];A.format!==oi?_t!==null?Lt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,0,0,Te.width,Te.height,_t,Te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,It,Te.width,Te.height,0,Te.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,0,0,Te.width,Te.height,_t,St,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,It,Te.width,Te.height,0,_t,St,Te.data)}}}else{if(Nt=A.mipmaps,Lt&&ee){Nt.length>0&&jt++;let Pt=le(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,It,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Gt){Lt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,H[Pt].width,H[Pt].height,_t,St,H[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,H[Pt].width,H[Pt].height,0,_t,St,H[Pt].data);for(let pe=0;pe<Nt.length;pe++){let bn=Nt[pe].image[Pt].image;Lt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,0,0,bn.width,bn.height,_t,St,bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,It,bn.width,bn.height,0,_t,St,bn.data)}}else{Lt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,_t,St,H[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,_t,St,H[Pt]);for(let pe=0;pe<Nt.length;pe++){let Te=Nt[pe];Lt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,0,0,_t,St,Te.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,It,_t,St,Te.image[Pt])}}}R(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),wt.__version=dt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Le(O,A,nt,vt,dt,wt){let Et=r.convert(nt.format,nt.colorSpace),lt=r.convert(nt.type),ct=w(nt.internalFormat,Et,lt,nt.normalized,nt.colorSpace),Ct=n.get(A),Gt=n.get(nt);if(Gt.__renderTarget=A,!Ct.__hasExternalTextures){let H=Math.max(1,A.width>>wt),ot=Math.max(1,A.height>>wt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,wt,ct,H,ot,A.depth,0,Et,lt,null):e.texImage2D(dt,wt,ct,H,ot,0,Et,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),xt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,dt,Gt.__webglTexture,0,Fe(A)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,dt,Gt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(O,A,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),A.depthBuffer){let vt=A.depthTexture,dt=vt&&vt.isDepthTexture?vt.type:null,wt=d(A.stencilBuffer,dt),Et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(A),wt,A.width,A.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(A),wt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,wt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,O)}else{let vt=A.textures;for(let dt=0;dt<vt.length;dt++){let wt=vt[dt],Et=r.convert(wt.format,wt.colorSpace),lt=r.convert(wt.type),ct=w(wt.internalFormat,Et,lt,wt.normalized,wt.colorSpace);xt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(A),ct,A.width,A.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(A),ct,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ct,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nn(O,A,nt){let vt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(A.depthTexture);dt.__renderTarget=A;let wt=vt?A.depthTexture.image[0]:A.depthTexture.image;(!dt.__webglTexture||wt.width!==A.width||wt.height!==A.height)&&(wt.width=A.width,wt.height=A.height,A.depthTexture.needsUpdate=!0),vt?yt(A.depthTexture,0):ut(A.depthTexture,0);let Et=dt.__webglTexture,lt=Fe(A),ct=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,Ct=A.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===gi)xt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ct,Et,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ct,Et,0);else if(A.depthTexture.format===Si)xt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ct,Et,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ct,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(O){let A=n.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){let vt=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),vt){let dt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,vt.removeEventListener("dispose",dt)};vt.addEventListener("dispose",dt),A.__depthDisposeCallback=dt}A.__boundDepthTexture=vt}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if(nt)for(let vt=0;vt<6;vt++)nn(A.__webglFramebuffer[vt],O,vt);else O.texture.mipmaps.length>0?nn(A.__webglFramebuffer[0],O,0):nn(A.__webglFramebuffer,O,0);else if(nt){A.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[vt]),A.__webglDepthbuffer[vt]===void 0)A.__webglDepthbuffer[vt]=i.createRenderbuffer(),In(A.__webglDepthbuffer[vt],O,!1);else{let dt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=A.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,wt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),In(A.__webglDepthbuffer,O,!1);else{let dt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(O,A,nt){let vt=n.get(O);A!==void 0&&Le(vt.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&gn(O)}function De(O){let A=O.texture,nt=n.get(O),vt=n.get(A);O.addEventListener("dispose",U),L(O);let dt=O.textures,wt=O.isWebGLCubeRenderTarget===!0,Et=dt.length>1;if(Et||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=A.version,o.memory.textures++),wt){nt.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps.length>0){nt.__webglFramebuffer[lt]=[];for(let ct=0;ct<A.mipmaps.length;ct++)nt.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else nt.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)nt.__webglFramebuffer[lt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Et)for(let lt=0,ct=dt.length;lt<ct;lt++){let Ct=n.get(dt[lt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&xt(O)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let lt=0;lt<dt.length;lt++){let ct=dt[lt];nt.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[lt]);let Ct=r.convert(ct.format,ct.colorSpace),Gt=r.convert(ct.type),H=w(ct.internalFormat,Ct,Gt,ct.normalized,ct.colorSpace,O.isXRRenderTarget===!0),ot=Fe(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,H,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),In(nt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),fe(i.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps.length>0)for(let ct=0;ct<A.mipmaps.length;ct++)Le(nt.__webglFramebuffer[lt][ct],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else Le(nt.__webglFramebuffer[lt],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);R(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let lt=0,ct=dt.length;lt<ct;lt++){let Ct=dt[lt],Gt=n.get(Ct),H=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(H=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,Gt.__webglTexture),fe(H,Ct),Le(nt.__webglFramebuffer,O,Ct,i.COLOR_ATTACHMENT0+lt,H,0),R(Ct)&&y(H)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(lt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,vt.__webglTexture),fe(lt,A),A.mipmaps.length>0)for(let ct=0;ct<A.mipmaps.length;ct++)Le(nt.__webglFramebuffer[ct],O,A,i.COLOR_ATTACHMENT0,lt,ct);else Le(nt.__webglFramebuffer,O,A,i.COLOR_ATTACHMENT0,lt,0);R(A)?y(lt):A.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&gn(O)}function K(O){let A=O.textures;for(let nt=0,vt=A.length;nt<vt;nt++){let dt=A[nt];if(R(dt)&&dt.mipmapsAutoUpdate===!0){let wt=I(O),Et=n.get(dt).__webglTexture;e.bindTexture(wt,Et),y(wt),e.unbindTexture()}}}let xn=[];function Ge(O){if(O.samples>0){if(xt(O)===!1){let A=O.textures,nt=O.width,vt=O.height,dt=i.COLOR_BUFFER_BIT,wt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(O),lt=A.length>1;if(lt)for(let Ct=0;Ct<A.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ct=0;Ct<A.length;Ct++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Ct]);let Gt=n.get(A[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,nt,vt,0,0,nt,vt,dt,i.NEAREST),l===!0&&(xn.length=0,xn.push(i.COLOR_ATTACHMENT0+Ct),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&xn.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Ct=0;Ct<A.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Ct]);let Gt=n.get(A[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let A=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Fe(O){return Math.min(s.maxSamples,O.samples)}function xt(O){let A=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qe(O){let A=o.render.frame;f.get(O)!==A&&(f.set(O,A),O.update())}function ne(O,A){let nt=O.colorSpace,vt=O.format,dt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==As&&nt!==Vi&&(Me.getTransfer(nt)===Ne?(vt!==oi||dt!==Bn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",nt)),A}function le(O){return typeof HTMLImageElement!="undefined"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame!="undefined"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=h,this.setTexture2D=ut,this.setTexture2DArray=at,this.setTexture3D=bt,this.setTextureCube=yt,this.rebindTextures=Ae,this.setupRenderTarget=De,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=xt,this.dispose=k}function Mv(i,t){function e(n,s=Vi){let r,o=Me.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Ah)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Rh)return i.RGB;if(n===oi)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===So||n===bo||n===wo||n===Ao)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===yl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===Al||n===Tl||n===El||n===To||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===wl)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===To)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Eo||n===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new so(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Sv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,_=null,p=null,u=null,x=null,S=typeof XRWebGLBinding!="undefined",g=new nu,v={},b=e.getContextAttributes(),R=null,y=null,I=[],w=[],d=new kt,M=null,L=null,C=new Tn;C.viewport=new Ue;let z=new Tn;z.viewport=new Ue;let U=[C,z],N=new cl,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ut=I[tt];return ut===void 0&&(ut=new lr,I[tt]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(tt){let ut=I[tt];return ut===void 0&&(ut=new lr,I[tt]=ut),ut.getGripSpace()},this.getHand=function(tt){let ut=I[tt];return ut===void 0&&(ut=new lr,I[tt]=ut),ut.getHandSpace()};function D(tt){let ut=w.indexOf(tt.inputSource);if(ut===-1)return;let at=I[ut];at!==void 0&&(at.update(tt.inputSource,tt.frame,c||o),at.dispatchEvent({type:tt.type,data:tt.inputSource}))}function E(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",B);for(let tt=0;tt<I.length;tt++){let ut=w[tt];ut!==null&&(w[tt]=null,I[tt].disconnect(ut))}F=null,k=null,g.reset();for(let tt in v)delete v[tt];if(t.setRenderTarget(R),u=null,p=null,_=null,s=null,y=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(d.width,d.height,!1),L!==null){let tt=L.camera;tt.fov=L.fov,tt.zoom=L.zoom,tt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return _===null&&S&&(_=new XRWebGLBinding(s,e)),_},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",E),s.addEventListener("inputsourceschange",B),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(d),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,bt=null,yt=null;b.depth&&(yt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=b.stencil?Si:gi,bt=b.stencil?Ds:si);let zt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};_=this.getBinding(),p=_.createProjectionLayer(zt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new En(p.textureWidth,p.textureHeight,{format:oi,type:Bn,depthTexture:new Bi(p.textureWidth,p.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let at={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new En(u.framebufferWidth,u.framebufferHeight,{format:oi,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(tt){for(let ut=0;ut<tt.removed.length;ut++){let at=tt.removed[ut],bt=w.indexOf(at);bt>=0&&(w[bt]=null,I[bt].disconnect(at))}for(let ut=0;ut<tt.added.length;ut++){let at=tt.added[ut],bt=w.indexOf(at);if(bt===-1){for(let zt=0;zt<I.length;zt++)if(zt>=w.length){w.push(at),bt=zt;break}else if(w[zt]===null){w[zt]=at,bt=zt;break}if(bt===-1)break}let yt=I[bt];yt&&yt.connect(at)}}function G(tt,ut){ut===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ut.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ut=tt.near,at=tt.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(at=g.depthFar)),N.near=z.near=C.near=ut,N.far=z.far=C.far=at,(F!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,k=N.far),N.layers.mask=tt.layers.mask|6,C.layers.mask=N.layers.mask&-5,z.layers.mask=N.layers.mask&-3;let bt=tt.parent,yt=N.cameras;G(N,bt);for(let zt=0;zt<yt.length;zt++)G(yt[zt],bt);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&tt.isPerspectiveCamera&&(L={camera:tt,fov:tt.fov,zoom:tt.zoom}),X(tt,N,bt)};function X(tt,ut,at){at===null?tt.matrix.copy(ut.matrixWorld):(tt.matrix.copy(at.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ut.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ut.projectionMatrix),tt.projectionMatrixInverse.copy(ut.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Na*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(tt){l=tt,p!==null&&(p.fixedFoveation=tt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(tt){return v[tt]};let $=null;function h(tt,ut){if(f=ut.getViewerPose(c||o),x=ut,f!==null){let at=f.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let bt=!1;at.length!==N.cameras.length&&(N.cameras.length=0,bt=!0);for(let Vt=0;Vt<at.length;Vt++){let fe=at[Vt],de=null;if(u!==null)de=u.getViewport(fe);else{let Pe=_.getViewSubImage(p,fe);de=Pe.viewport,Vt===0&&(t.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(y))}let te=U[Vt];te===void 0&&(te=new Tn,te.layers.enable(Vt),te.viewport=new Ue,U[Vt]=te),te.matrix.fromArray(fe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(fe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(de.x,de.y,de.width,de.height),Vt===0&&(N.matrix.copy(te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),bt===!0&&N.cameras.push(te)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){_=n.getBinding();let Vt=_.getDepthInformation(at[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,s.renderState)}if(yt&&yt.includes("camera-access")&&S){t.state.unbindTexture(),_=n.getBinding();for(let Vt=0;Vt<at.length;Vt++){let fe=at[Vt].camera;if(fe){let de=v[fe];de||(de=new so,v[fe]=de);let te=_.getCameraImage(fe);de.sourceTexture=te}}}}for(let at=0;at<I.length;at++){let bt=w[at],yt=I[at];bt!==null&&yt!==void 0&&yt.update(bt,ut,c||o)}$&&$(tt,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),x=null}let Rt=new Dd;Rt.setAnimationLoop(h),this.setAnimationLoop=function(tt){$=tt},this.dispose=function(){}}},wv=new ke,Hd=new ce;Hd.set(-1,0,0,0,1,0,0,0,1);function Av(i,t){function e(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,Bh(i)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,b,R,y){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),_(g,v)):v.isMeshPhongMaterial?(r(g,v),f(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),p(g,v),v.isMeshPhysicalMaterial&&u(g,v,y)):v.isMeshMatcapMaterial?(r(g,v),x(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),S(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(o(g,v),v.isLineDashedMaterial&&a(g,v)):v.isPointsMaterial?l(g,v,b,R):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,e(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===pn&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,e(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===pn&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,e(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,e(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let b=t.get(v),R=b.envMap,y=b.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(y)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hd),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,g.aoMapTransform))}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform))}function a(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,b,R){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*b,g.scale.value=R*.5,v.map&&(g.map.value=v.map,e(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function f(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function _(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function p(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function u(g,v,b){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===pn&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,v){v.matcap&&(g.matcap.value=v.matcap)}function S(g,v){let b=t.get(v).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tv(i,t,e,n){let s={},r={};function o(b,R){let y=R.program;n.uniformBlockBinding(b,y,s[b.id])}function a(b,R){let y=s[b.id];y===void 0&&(x(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",g));let I=R.program;n.updateUBOMapping(b,I);let w=t.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let R=i.createBuffer(),y=b.__size,I=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,y,I),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(b){let R=s[b.id],y=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,d=y.length;w<d;w++){let M=y[w];if(Array.isArray(M))for(let L=0,C=M.length;L<C;L++)f(M[L],w,L,I);else f(M,w,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,R,y,I){if(p(b,R,y,I)===!0){let w=b.__offset,d=b.value;if(Array.isArray(d)){let M=0;for(let L=0;L<d.length;L++){let C=d[L],z=S(C,!0);_(C,b.__data,M),M+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else _(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function _(b,R,y){typeof b=="number"||typeof b=="boolean"?R[y]=b:b.isMatrix3?(R[y]=b.elements[0],R[y+1]=b.elements[1],R[y+2]=b.elements[2],R[y+3]=0,R[y+4]=b.elements[3],R[y+5]=b.elements[4],R[y+6]=b.elements[5],R[y+7]=0,R[y+8]=b.elements[6],R[y+9]=b.elements[7],R[y+10]=b.elements[8],R[y+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-y),y):b.toArray(R,y)}function p(b,R,y,I){let w=b.value,d=R+"_"+y;if(Array.isArray(w)){I[d]===void 0&&(I[d]=[]);let M=I[d],L=!1;for(let C=0;C<w.length;C++)u(w[C],M,C)===!0&&(L=!0);return L}return u(w,I,d)}function u(b,R,y){if(R[y]===void 0)return typeof b=="number"||typeof b=="boolean"?R[y]=b:ArrayBuffer.isView(b)?R[y]=b.slice():R[y]=b.clone(),!0;{let I=R[y];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return R[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(I.equals(b)===!1)return I.copy(b),!0}}return!1}function x(b){let R=b.uniforms,y=0,I=16;for(let d=0,M=R.length;d<M;d++){let L=Array.isArray(R[d])?R[d]:[R[d]];for(let C=0,z=L.length;C<z;C++){let U=L[C],N=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(R[d])||Array.isArray(U.value),k=y;for(let E=0,B=N.length;E<B;E++){let G=N[E],X=S(G,F),$=y%I,h=$%X.boundary,Rt=$+h;y+=h,Rt!==0&&I-Rt<X.storage&&(y+=I-Rt),E===0&&(k=y),y+=X.storage}let D=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new D((y-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let w=y%I;return w>0&&(y+=I-w),b.__size=y,b.__cache={},this}function S(b,R){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(b){let R=b.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function v(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:v}}var Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function Cv(){return bi===null&&(bi=new to(Ev,16,16,cs,ri),bi.name="DFG_LUT",bi.minFilter=un,bi.magFilter=un,bi.wrapS=pi,bi.wrapT=pi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var ec=class{constructor(t={}){let{canvas:e=td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Bn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let S=u,g=new Set([_l,xl,gl]),v=new Set([Bn,si,yr,Ds,dl,pl]),b=new Uint32Array(4),R=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,w=null,d=[],M=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,U=null,N=null,F=null,k=null;this._outputColorSpace=Nn;let D=0,E=0,B=null,G=-1,X=null,$=new Ue,h=new Ue,Rt=null,tt=new me(0),ut=0,at=e.width,bt=e.height,yt=1,zt=null,ae=null,Vt=new Ue(0,0,at,bt),fe=new Ue(0,0,at,bt),de=!1,te=new Es,Pe=new Ba,Ie=!1,Xe=!1,Le=new ke,In=new Z,nn=new Ue,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function De(){return B===null?yt:1}let K=n;function xn(T,q){return e.getContext(T,q)}let Ge,Fe,xt,qe,ne,le,O,A,nt,vt,dt,wt,Et,lt,ct,Ct,Gt,H,ot,_t,St,It,Lt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),K===null){let q="webgl2";if(K=xn(q,T),K===null)throw xn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(T){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),re("WebGLRenderer: "+T.message),T}function ee(){Ge=new zx(K),Ge.init(),St=new Mv(K,Ge),Fe=new Cx(K,Ge,t,St),xt=new vv(K,Ge),Fe.reversedDepthBuffer&&p&&xt.buffers.depth.setReversed(!0),N=K.createFramebuffer(),F=K.createFramebuffer(),k=K.createFramebuffer(),qe=new Vx(K),ne=new rv,le=new yv(K,Ge,xt,ne,Fe,St,qe),O=new Bx(C),A=new Gm(K),It=new Tx(K,A),nt=new kx(K,A,qe,It),vt=new Wx(K,nt,A,It,qe),H=new Hx(K,Fe,le),ct=new Rx(ne),dt=new sv(C,O,Ge,Fe,It,ct),wt=new Av(C,ne),Et=new av,lt=new dv(Ge),Gt=new Ax(C,O,xt,vt,x,l),Ct=new _v(C,vt,Fe),Lt=new Tv(K,qe,Fe,xt),ot=new Ex(K,Ge,qe),_t=new Gx(K,Ge,qe),qe.programs=dt.programs,C.capabilities=Fe,C.extensions=Ge,C.properties=ne,C.renderLists=Et,C.shadowMap=Ct,C.state=xt,C.info=qe}S!==Bn&&(L=new qx(S,e.width,e.height,a,s,r));let ht=new iu(C,K);this.xr=ht,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let T=Ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(T){T===void 0||T===yt||(yt=T,this.setSize(at,bt,!1))},this.getSize=function(T){return T.set(at,bt)},this.setSize=function(T,q,rt=!0){if(ht.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}at=T,bt=q,e.width=Math.floor(T*yt),e.height=Math.floor(q*yt),rt===!0&&(e.style.width=T+"px",e.style.height=q+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(at*yt,bt*yt).floor()},this.setDrawingBufferSize=function(T,q,rt){at=T,bt=q,yt=rt,e.width=Math.floor(T*rt),e.height=Math.floor(q*rt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.setEffects=function(T){if(S===Bn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let q=0;q<T.length;q++)if(T[q].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(Vt)},this.setViewport=function(T,q,rt,et){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,q,rt,et),xt.viewport($.copy(Vt).multiplyScalar(De()).round())},this.getScissor=function(T){return T.copy(fe)},this.setScissor=function(T,q,rt,et){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,q,rt,et),xt.scissor(h.copy(fe).multiplyScalar(De()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){xt.setScissorTest(de=T)},this.setOpaqueSort=function(T){zt=T},this.setTransparentSort=function(T){ae=T},this.getClearColor=function(T){return T.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(T=!0,q=!0,rt=!0){let et=0;if(T){let st=!1;if(B!==null){let At=B.texture.format;st=g.has(At)}if(st){let At=B.texture.type,Ht=v.has(At),Tt=Gt.getClearColor(),Ft=Gt.getClearAlpha(),Kt=Tt.r,Qt=Tt.g,ge=Tt.b;Ht?(b[0]=Kt,b[1]=Qt,b[2]=ge,b[3]=Ft,K.clearBufferuiv(K.COLOR,0,b)):(R[0]=Kt,R[1]=Qt,R[2]=ge,R[3]=Ft,K.clearBufferiv(K.COLOR,0,R))}else et|=K.COLOR_BUFFER_BIT}q&&(et|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(et|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&K.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),L!==null&&L.dispose(),Gt.dispose(),Et.dispose(),lt.dispose(),le.dispose(),ne.dispose(),O.dispose(),vt.dispose(),nt.dispose(),It.dispose(),Lt.dispose(),dt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",No),ht.removeEventListener("sessionend",ci),fn.stop()};function jt(T){T.preventDefault(),Uh("WebGLRenderer: Context Lost."),z=!0}function Nt(){Uh("WebGLRenderer: Context Restored."),z=!1;let T=qe.autoReset,q=Ct.enabled,rt=Ct.autoUpdate,et=Ct.needsUpdate,st=Ct.type;ee(),qe.autoReset=T,Ct.enabled=q,Ct.autoUpdate=rt,Ct.needsUpdate=et,Ct.type=st}function Pt(T){re("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pe(T){let q=T.target;q.removeEventListener("dispose",pe),Te(q)}function Te(T){bn(T),ne.remove(T)}function bn(T){let q=ne.get(T).programs;q!==void 0&&(q.forEach(function(rt){dt.releaseProgram(rt)}),(T.isShaderMaterial||T.isNodeMaterial)&&dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,rt,et,st,At){q===null&&(q=gn);let Ht=st.isMesh&&st.matrixWorld.determinantAffine()<0,Tt=Ri(T,q,rt,et,st);xt.setMaterial(et,Ht);let Ft=rt.index,Kt=1;if(et.wireframe===!0){if(Ft=nt.getWireframeAttribute(rt),Ft===void 0)return;Kt=2}let Qt=rt.drawRange,ge=rt.attributes.position,Yt=Qt.start*Kt,xe=(Qt.start+Qt.count)*Kt;At!==null&&(Yt=Math.max(Yt,At.start*Kt),xe=Math.min(xe,(At.start+At.count)*Kt)),Ft!==null?(Yt=Math.max(Yt,0),xe=Math.min(xe,Ft.count)):ge!=null&&(Yt=Math.max(Yt,0),xe=Math.min(xe,ge.count));let Ye=xe-Yt;if(Ye<0||Ye===1/0)return;It.setup(st,et,Tt,rt,Ft);let Be,Ce=ot;if(Ft!==null&&(Be=A.get(Ft),Ce=_t,Ce.setIndex(Be)),st.isMesh)et.wireframe===!0?(xt.setLineWidth(et.wireframeLinewidth*De()),Ce.setMode(K.LINES)):Ce.setMode(K.TRIANGLES);else if(st.isLine){let Qe=et.linewidth;Qe===void 0&&(Qe=1),xt.setLineWidth(Qe*De()),st.isLineSegments?Ce.setMode(K.LINES):st.isLineLoop?Ce.setMode(K.LINE_LOOP):Ce.setMode(K.LINE_STRIP)}else st.isPoints?Ce.setMode(K.POINTS):st.isSprite&&Ce.setMode(K.TRIANGLES);if(st.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))Ce.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let Qe=st._multiDrawStarts,Xt=st._multiDrawCounts,hn=st._multiDrawCount,Ee=Ft?A.get(Ft).bytesPerElement:1,Hn=ne.get(et).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)Hn.setValue(K,"_gl_DrawID",sn),Ce.render(Qe[sn]/Ee,Xt[sn])}else if(st.isInstancedMesh)Ce.renderInstances(Yt,Ye,st.count);else if(rt.isInstancedBufferGeometry){let Qe=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Xt=Math.min(rt.instanceCount,Qe);Ce.renderInstances(Yt,Ye,Xt)}else Ce.render(Yt,Ye)};function kn(T,q,rt,et){U!==null&&T.isNodeMaterial&&U.setObject(et,T),Ie===!0&&ct.setState(T,rt,!1),T.transparent===!0&&T.side===on&&T.forceSinglePass===!1?(T.side=pn,T.needsUpdate=!0,wn(T,q,et),T.side=yi,T.needsUpdate=!0,wn(T,q,et),T.side=on):wn(T,q,et)}this.compile=function(T,q,rt=null){rt===null&&(rt=T),U!==null&&U.renderStart(T,q,rt),w=lt.get(rt),w.init(q),M.push(w),rt.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(w.pushLight(st),st.castShadow&&w.pushShadow(st))}),T!==rt&&T.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(w.pushLight(st),st.castShadow&&w.pushShadow(st))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Xe=this.localClippingEnabled,Ie=ct.init(this.clippingPlanes,Xe),Ie===!0&&ct.setGlobalState(this.clippingPlanes,q),U!==null&&Ct.render(w.state.shadowsArray,rt,q);let et=new Set;return T.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let At=st.material;if(At)if(Array.isArray(At))for(let Ht=0;Ht<At.length;Ht++){let Tt=At[Ht];kn(Tt,rt,q,st),et.add(Tt)}else kn(At,rt,q,st),et.add(At)}),w=M.pop(),U!==null&&U.renderEnd(),et},this.compileAsync=function(T,q,rt=null){let et=this.compile(T,q,rt);return new Promise(st=>{function At(){if(et.forEach(function(Ht){let Ft=ne.get(Ht).currentProgram;(Ft===void 0||Ft.isReady())&&et.delete(Ht)}),et.size===0){st(T);return}setTimeout(At,10)}Ge.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Xi=null;function fc(T){Xi&&Xi(T)}function No(){fn.stop()}function ci(){fn.start()}let fn=new Dd;fn.setAnimationLoop(fc),typeof self!="undefined"&&fn.setContext(self),this.setAnimationLoop=function(T){Xi=T,ht.setAnimationLoop(T),T===null?fn.stop():fn.start()},ht.addEventListener("sessionstart",No),ht.addEventListener("sessionend",ci),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;U!==null&&U.renderStart(T,q);let rt=ht.enabled===!0&&ht.isPresenting===!0,et=L!==null&&(B===null||rt)&&L.begin(C,B);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(q),q=ht.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,q,B),w=lt.get(T,M.length),w.init(q),w.state.textureUnits=le.getTextureUnits(),M.push(w),Le.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Pe.setFromArrayCamera(q):te.setFromProjectionMatrix(Le,Yn,q.reversedDepth),Xe=this.localClippingEnabled,Ie=ct.init(this.clippingPlanes,Xe),I=Et.get(T,d.length),I.init(),d.push(I),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Ht=C.xr.getDepthSensingMesh();Ht!==null&&qi(Ht,q,-1/0,C.sortObjects)}qi(T,q,0,C.sortObjects),I.finish(),U!==null&&U.updateLights(w.state.lightsArray),C.sortObjects===!0&&I.sort(zt,ae),Ae=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Ae&&Gt.addToRenderList(I,T),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&ct.beginShadows();let st=w.state.shadowsArray;if(Ct.render(st,T,q),Ie===!0&&ct.endShadows(),(et&&L.hasRenderPass())===!1){let Ht=I.opaque,Tt=I.transmissive;if(w.setupLights(),q.isArrayCamera){let Ft=q.cameras;if(Tt.length>0)for(let Kt=0,Qt=Ft.length;Kt<Qt;Kt++){let ge=Ft[Kt];Uo(Ht,Tt,T,ge)}Ae&&Gt.render(T);for(let Kt=0,Qt=Ft.length;Kt<Qt;Kt++){let ge=Ft[Kt];Gn(I,T,ge,ge.viewport)}}else Tt.length>0&&Uo(Ht,Tt,T,q),Ae&&Gt.render(T),Gn(I,T,q)}B!==null&&E===0&&(le.updateMultisampleRenderTarget(B),le.updateRenderTargetMipmap(B)),et&&L.end(C),T.isScene===!0&&T.onAfterRender(C,T,q),It.resetDefaultState(),G=-1,X=null,M.pop(),M.length>0?(w=M[M.length-1],le.setTextureUnits(w.state.textureUnits),Ie===!0&&ct.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,d.pop(),d.length>0?I=d[d.length-1]:I=null,U!==null&&U.renderEnd()};function qi(T,q,rt,et){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)rt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ht=q.isArrayCamera?Pe:te;if(!T.frustumCulled||T.intersectsFrustum(Ht)){et&&nn.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Le);let Tt=vt.update(T),Ft=T.material;Ft.visible&&I.push(T,Tt,Ft,rt,nn.z,null,q)}}else if(T.isMesh||T.isLine||T.isPoints){let Ht=q.isArrayCamera?Pe:te;if(!T.frustumCulled||T.intersectsFrustum(Ht)){let Tt=vt.update(T),Ft=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),nn.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),nn.copy(Tt.boundingSphere.center)),nn.applyMatrix4(T.matrixWorld).applyMatrix4(Le)),Array.isArray(Ft)){let Kt=Tt.groups;for(let Qt=0,ge=Kt.length;Qt<ge;Qt++){let Yt=Kt[Qt],xe=Ft[Yt.materialIndex];xe&&xe.visible&&I.push(T,Tt,xe,rt,nn.z,Yt,q)}}else Ft.visible&&I.push(T,Tt,Ft,rt,nn.z,null,q)}}}let At=T.children;for(let Ht=0,Tt=At.length;Ht<Tt;Ht++)qi(At[Ht],q,rt,et)}function Gn(T,q,rt,et){let{opaque:st,transmissive:At,transparent:Ht}=T;w.setupLightsView(rt),Ie===!0&&ct.setGlobalState(C.clippingPlanes,rt),et&&xt.viewport($.copy(et)),st.length>0&&hi(st,q,rt),At.length>0&&hi(At,q,rt),Ht.length>0&&hi(Ht,q,rt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Uo(T,q,rt,et){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[et.id]===void 0){let Yt=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[et.id]=new En(1,1,{generateMipmaps:!0,type:Yt?ri:Bn,minFilter:Gi,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let At=w.state.transmissionRenderTarget[et.id],Ht=et.viewport||$;At.setSize(Ht.z*C.transmissionResolutionScale,Ht.w*C.transmissionResolutionScale);let Tt=C.getRenderTarget(),Ft=C.getActiveCubeFace(),Kt=C.getActiveMipmapLevel();C.setRenderTarget(At),C.getClearColor(tt),ut=C.getClearAlpha(),ut<1&&C.setClearColor(16777215,.5),C.clear(),Ae&&Gt.render(rt);let Qt=C.toneMapping;C.toneMapping=Mi;let ge=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),w.setupLightsView(et),Ie===!0&&ct.setGlobalState(C.clippingPlanes,et),hi(T,rt,et),le.updateMultisampleRenderTarget(At),le.updateRenderTargetMipmap(At),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let xe=0,Ye=q.length;xe<Ye;xe++){let Be=q[xe],{object:Ce,geometry:Qe,material:Xt,group:hn}=Be;if(Xt.side===on&&Ce.layers.test(et.layers)){let Ee=Xt.side;Xt.side=pn,Xt.needsUpdate=!0,Fs(Ce,rt,et,Qe,Xt,hn),Xt.side=Ee,Xt.needsUpdate=!0,Yt=!0}}Yt===!0&&(le.updateMultisampleRenderTarget(At),le.updateRenderTargetMipmap(At))}C.setRenderTarget(Tt,Ft,Kt),C.setClearColor(tt,ut),ge!==void 0&&(et.viewport=ge),C.toneMapping=Qt}function hi(T,q,rt){let et=q.isScene===!0?q.overrideMaterial:null;for(let st=0,At=T.length;st<At;st++){let Ht=T[st],{object:Tt,geometry:Ft,group:Kt}=Ht,Qt=Ht.material;Qt.allowOverride===!0&&et!==null&&(Qt=et),Tt.layers.test(rt.layers)&&Fs(Tt,q,rt,Ft,Qt,Kt)}}function Fs(T,q,rt,et,st,At){U!==null&&st.isNodeMaterial&&U.setObject(T,st),T.onBeforeRender(C,q,rt,et,st,At),T.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),st.onBeforeRender(C,q,rt,et,T,At),st.transparent===!0&&st.side===on&&st.forceSinglePass===!1?(st.side=pn,st.needsUpdate=!0,C.renderBufferDirect(rt,q,et,st,T,At),st.side=yi,st.needsUpdate=!0,C.renderBufferDirect(rt,q,et,st,T,At),st.side=on):C.renderBufferDirect(rt,q,et,st,T,At),T.onAfterRender(C,q,rt,et,st,At)}function Vn(T){let q=0;for(let rt of T)rt.texture!==null&&q++;return q}function wn(T,q,rt){q.isScene!==!0&&(q=gn);let et=ne.get(T),st=w.state.lights,At=w.state.shadowsArray,Ht=st.state.version,Tt=dt.getParameters(T,st.state,At,q,rt,w.state.lightProbeGridArray),Ft=dt.getProgramCacheKey(Tt),Kt=et.programs;et.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?q.environment:null,et.fog=q.fog;let Qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;et.envMap=O.get(T.envMap||et.environment,Qt),et.envMapRotation=et.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,Kt===void 0&&(T.addEventListener("dispose",pe),Kt=new Map,et.programs=Kt,et.programVariants=new Map);let ge=Kt.get(Ft);if(ge!==void 0){if(et.currentProgram===ge&&et.lightsStateVersion===Ht)return Ci(T,Tt),ge}else Tt.uniforms=dt.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,rt,Tt),T.onBeforeCompile(Tt,C),ge=dt.acquireProgram(Tt,Ft),Kt.set(Ft,ge),et.uniforms=Tt.uniforms;let Yt=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Yt.clippingPlanes=ct.uniform),Ci(T,Tt),et.needsLights=Yi(T),et.lightsStateVersion=Ht,et.needsLights&&(Yt.ambientLightColor.value=st.state.ambient,Yt.sunLights.value=st.state.sun,Yt.sunLightShadows.value=st.state.sunShadow,Yt.directionalLights.value=st.state.directional,Yt.directionalLightShadows.value=st.state.directionalShadow,Yt.spotLights.value=st.state.spot,Yt.spotLightShadows.value=st.state.spotShadow,Yt.rectAreaLights.value=st.state.rectArea,Yt.ltc_1.value=st.state.rectAreaLTC1,Yt.ltc_2.value=st.state.rectAreaLTC2,Yt.pointLights.value=st.state.point,Yt.pointLightShadows.value=st.state.pointShadow,Yt.hemisphereLights.value=st.state.hemi,Yt.sunShadowMatrix.value=st.state.sunShadowMatrix,Yt.sunShadowCascade.value=st.state.sunShadowCascade,Yt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Yt.spotLightMatrix.value=st.state.spotLightMatrix,Yt.spotLightMap.value=st.state.spotLightMap,Yt.pointShadowMatrix.value=st.state.pointShadowMatrix),et.numLightProbeGrids=Vn(w.state.lightProbeGridArray),et.currentProgram=ge,et.uniformsList=null,ge}function ms(T,q,rt,et,st){let At=ne.get(T),Ht=At.currentProgram.id+","+et+","+st,Tt=At.programVariants.get(Ht);return Tt===void 0?(Tt=wn(T,q,rt),At.programVariants.set(Ht,Tt)):(At.currentProgram=Tt,At.uniformsList=null,At.outputColorSpace=et,At.toneMapping=st),Tt}function Os(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=Sr.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function Ci(T,q){let rt=ne.get(T);rt.outputColorSpace=q.outputColorSpace,rt.batching=q.batching,rt.batchingColor=q.batchingColor,rt.instancing=q.instancing,rt.instancingColor=q.instancingColor,rt.instancingMorph=q.instancingMorph,rt.skinning=q.skinning,rt.morphTargets=q.morphTargets,rt.morphNormals=q.morphNormals,rt.morphColors=q.morphColors,rt.morphTargetsCount=q.morphTargetsCount,rt.numClippingPlanes=q.numClippingPlanes,rt.numIntersection=q.numClipIntersection,rt.vertexAlphas=q.vertexAlphas,rt.vertexTangents=q.vertexTangents,rt.toneMapping=q.toneMapping}function Ri(T,q,rt,et,st){q.isScene!==!0&&(q=gn),le.resetTextureUnits();let At=q.fog,Ht=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?q.environment:null,Tt=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Me.workingColorSpace,Ft=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Kt=O.get(et.envMap||Ht,Ft),Qt=et.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ge=!!rt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Yt=!!rt.morphAttributes.position,xe=!!rt.morphAttributes.normal,Ye=!!rt.morphAttributes.color,Be=Mi;et.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Be=C.toneMapping);let Ce=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Qe=Ce!==void 0?Ce.length:0,Xt=ne.get(et),hn=w.state.lights;if(Ie===!0&&(Xe===!0||T!==X)){let ze=T===X&&et.id===G;ct.setState(et,T,ze)}let Ee=!1,Hn=!1;et.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==hn.state.version||st.isBatchedMesh&&Xt.batching===!1||!st.isBatchedMesh&&Xt.batching===!0||st.isBatchedMesh&&Xt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Xt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Xt.instancing===!1||!st.isInstancedMesh&&Xt.instancing===!0||st.isSkinnedMesh&&Xt.skinning===!1||!st.isSkinnedMesh&&Xt.skinning===!0||st.isInstancedMesh&&Xt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Xt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Xt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Xt.instancingMorph===!1&&st.morphTexture!==null||Xt.envMap!==Kt||et.fog===!0&&Xt.fog!==At||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ct.numPlanes||Xt.numIntersection!==ct.numIntersection)||Xt.vertexAlphas!==Qt||Xt.vertexTangents!==ge||Xt.morphTargets!==Yt||Xt.morphNormals!==xe||Xt.morphColors!==Ye||Xt.morphTargetsCount!==Qe||Xt.numLightProbeGrids!==Vn(w.state.lightProbeGridArray)?Ee=!0:(Xt.outputColorSpace!==Tt||Xt.toneMapping!==Be)&&(Hn=!0):(Ee=!0,Xt.__version=et.version);let sn=Xt.currentProgram;(Ee===!0||Hn===!0)&&(sn=Hn===!0?ms(et,q,st,Tt,Be):wn(et,q,st),U&&et.isNodeMaterial&&U.onUpdateProgram(et,sn,Xt));let Bs=!1,ui=!1,Pi=!1,be=sn.getUniforms(),Ze=Xt.uniforms;if(xt.useProgram(sn.program)&&(Bs=!0,ui=!0,Pi=!0),et.id!==G&&(G=et.id,ui=!0),Bs||X!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),be.setValue(K,"projectionMatrix",T.projectionMatrix),be.setValue(K,"viewMatrix",T.matrixWorldInverse);let Oe=be.map.cameraPosition;Oe!==void 0&&Oe.setValue(K,In.setFromMatrixPosition(T.matrixWorld)),Fe.logarithmicDepthBuffer&&be.setValue(K,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&be.setValue(K,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,ui=!0,Pi=!0)}if(Xt.needsLights&&(hn.state.sunShadowMap.length>0&&be.setValue(K,"sunShadowMap",hn.state.sunShadowMap,le),hn.state.directionalShadowMap.length>0&&be.setValue(K,"directionalShadowMap",hn.state.directionalShadowMap,le),hn.state.spotShadowMap.length>0&&be.setValue(K,"spotShadowMap",hn.state.spotShadowMap,le),hn.state.pointShadowMap.length>0&&be.setValue(K,"pointShadowMap",hn.state.pointShadowMap,le)),st.isSkinnedMesh){be.setOptional(K,st,"bindMatrix"),be.setOptional(K,st,"bindMatrixInverse");let ze=st.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),be.setValue(K,"boneTexture",ze.boneTexture,le))}st.isBatchedMesh&&(be.setOptional(K,st,"batchingTexture"),be.setValue(K,"batchingTexture",st._matricesTexture,le),be.setOptional(K,st,"batchingIdTexture"),be.setValue(K,"batchingIdTexture",st._indirectTexture,le),be.setOptional(K,st,"batchingColorTexture"),st._colorsTexture!==null&&be.setValue(K,"batchingColorTexture",st._colorsTexture,le));let Rn=rt.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&H.update(st,rt,sn),(ui||Xt.receiveShadow!==st.receiveShadow)&&(Xt.receiveShadow=st.receiveShadow,be.setValue(K,"receiveShadow",st.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&q.environment!==null&&(Ze.envMapIntensity.value=q.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Cv()),ui){if(be.setValue(K,"toneMappingExposure",C.toneMappingExposure),Xt.needsLights&&An(Ze,Pi),At&&et.fog===!0&&wt.refreshFogUniforms(Ze,At),wt.refreshMaterialUniforms(Ze,et,yt,bt,w.state.transmissionRenderTarget[T.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let ze=y,Oe=0;for(let Wn of w.state.lightProbeGridArray)Wn.texture!==null&&(ze.textures[Oe]=Wn.texture,ze.min[Oe]=Wn.boundingBox.min,ze.max[Oe]=Wn.boundingBox.max,ze.resolution[Oe]=Wn.resolution,ze.intensity[Oe]=Wn.intensity,Oe++);for(let Wn in ze)ze[Wn].length=Oe;Ze.probesSH.value=ze.textures,Ze.probesMin.value=ze.min,Ze.probesMax.value=ze.max,Ze.probesResolution.value=ze.resolution,Ze.probesIntensity.value=ze.intensity}Sr.upload(K,Os(Xt),Ze,le)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Sr.upload(K,Os(Xt),Ze,le),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&be.setValue(K,"center",st.center),be.setValue(K,"modelViewMatrix",st.modelViewMatrix),be.setValue(K,"normalMatrix",st.normalMatrix),be.setValue(K,"modelMatrix",st.matrixWorld),et.uniformsGroups!==void 0){let ze=et.uniformsGroups;for(let Oe=0,Wn=ze.length;Oe<Wn;Oe++){let Fo=ze[Oe];Lt.update(Fo,sn),Lt.bind(Fo,sn)}}return sn}function An(T,q){T.ambientLightColor.needsUpdate=q,T.sunLights.needsUpdate=q,T.sunLightShadows.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function Yi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,q,rt){let et=ne.get(T);et.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ne.get(T.texture).__webglTexture=q,ne.get(T.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:rt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,q){let rt=ne.get(T);rt.__webglFramebuffer=q,rt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,rt=0){B=T,D=q,E=rt;let et=null,st=!1,At=!1;if(T){let Tt=ne.get(T);if(Tt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(K.FRAMEBUFFER,Tt.__webglFramebuffer),$.copy(T.viewport),h.copy(T.scissor),Rt=T.scissorTest,xt.viewport($),xt.scissor(h),xt.setScissorTest(Rt),G=-1;return}else if(Tt.__webglFramebuffer===void 0)le.setupRenderTarget(T);else if(Tt.__hasExternalTextures)le.rebindTextures(T,ne.get(T.texture).__webglTexture,ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qt=T.depthTexture;if(Tt.__boundDepthTexture!==Qt){if(Qt!==null&&ne.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(T)}}let Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(At=!0);let Kt=ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[q])?et=Kt[q][rt]:et=Kt[q],st=!0):T.samples>0&&le.useMultisampledRTT(T)===!1?et=ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?et=Kt[rt]:et=Kt,$.copy(T.viewport),h.copy(T.scissor),Rt=T.scissorTest}else $.copy(Vt).multiplyScalar(yt).round(),h.copy(fe).multiplyScalar(yt).round(),Rt=de;if(rt!==0&&(et=N),xt.bindFramebuffer(K.FRAMEBUFFER,et)&&xt.drawBuffers(T,et),xt.viewport($),xt.scissor(h),xt.setScissorTest(Rt),st){let Tt=ne.get(T.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+q,Tt.__webglTexture,rt)}else if(At){let Tt=q;for(let Ft=0;Ft<T.textures.length;Ft++){let Kt=ne.get(T.textures[Ft]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ft,Kt.__webglTexture,rt,Tt)}}else if(T!==null&&rt!==0){let Tt=ne.get(T.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Tt.__webglTexture,rt)}G=-1};function Zi(T){let q=ne.get(T);return(q.__readFormat!==T.format||q.__readType!==T.type)&&(q.__readFormat=T.format,q.__readType=T.type,q.__formatReadable=Fe.textureFormatReadable(T.format),q.__typeReadable=Fe.textureTypeReadable(T.type)),q}this.readRenderTargetPixels=function(T,q,rt,et,st,At,Ht,Tt=0){if(!(T&&T.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Kt=xt.getBoundFramebuffer(K.READ_FRAMEBUFFER);xt.bindFramebuffer(K.READ_FRAMEBUFFER,Ft);try{let Qt=T.textures[Tt],ge=Qt.format,Yt=Qt.type;T.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Tt);let xe=Zi(Qt);if(xe.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-et&&rt>=0&&rt<=T.height-st&&K.readPixels(q,rt,et,st,St.convert(ge),St.convert(Yt),At)}finally{xt.bindFramebuffer(K.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(T,q,rt,et,st,At,Ht,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(q>=0&&q<=T.width-et&&rt>=0&&rt<=T.height-st){let Kt=xt.getBoundFramebuffer(K.READ_FRAMEBUFFER);xt.bindFramebuffer(K.READ_FRAMEBUFFER,Ft);let Qt=T.textures[Tt],ge=Qt.format,Yt=Qt.type;T.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Tt);let xe=Zi(Qt);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Ye),K.bufferData(K.PIXEL_PACK_BUFFER,At.byteLength,K.STREAM_READ),K.readPixels(q,rt,et,st,St.convert(ge),St.convert(Yt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(K.READ_FRAMEBUFFER,Kt);let Be=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await nd(K,Be,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Ye),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,At),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Ye),K.deleteSync(Be),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,q=null,rt=0){let et=Math.pow(2,-rt),st=Math.floor(T.image.width*et),At=Math.floor(T.image.height*et),Ht=q!==null?q.x:0,Tt=q!==null?q.y:0;le.setTexture2D(T,0),xt.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,rt,0,0,Ht,Tt,st,At),xt.unbindTexture()},this.copyTextureToTexture=function(T,q,rt=null,et=null,st=0,At=0){let Ht,Tt,Ft,Kt,Qt,ge,Yt,xe,Ye,Be=T.isCompressedTexture?T.mipmaps[At]:T.image;if(rt!==null)Ht=rt.max.x-rt.min.x,Tt=rt.max.y-rt.min.y,Ft=rt.isBox3?rt.max.z-rt.min.z:1,Kt=rt.min.x,Qt=rt.min.y,ge=rt.isBox3?rt.min.z:0;else{let be=Math.pow(2,-st);Ht=Math.floor(T.width*be),Tt=Math.floor(T.height*be),T.isDataArrayTexture?Ft=Be.depth:T.isData3DTexture?Ft=Math.floor(Be.depth*be):Ft=1,Kt=0,Qt=0,ge=0}et!==null?(Yt=et.x,xe=et.y,Ye=et.z):(Yt=0,xe=0,Ye=0);let Ce=St.convert(q.format),Qe=St.convert(q.type),Xt;q.isData3DTexture?(le.setTexture3D(q,0),Xt=K.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(le.setTexture2DArray(q,0),Xt=K.TEXTURE_2D_ARRAY):(le.setTexture2D(q,0),Xt=K.TEXTURE_2D),xt.activeTexture(K.TEXTURE0),xt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,q.flipY),xt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),xt.pixelStorei(K.UNPACK_ALIGNMENT,q.unpackAlignment);let hn=xt.getParameter(K.UNPACK_ROW_LENGTH),Ee=xt.getParameter(K.UNPACK_IMAGE_HEIGHT),Hn=xt.getParameter(K.UNPACK_SKIP_PIXELS),sn=xt.getParameter(K.UNPACK_SKIP_ROWS),Bs=xt.getParameter(K.UNPACK_SKIP_IMAGES);xt.pixelStorei(K.UNPACK_ROW_LENGTH,Be.width),xt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Be.height),xt.pixelStorei(K.UNPACK_SKIP_PIXELS,Kt),xt.pixelStorei(K.UNPACK_SKIP_ROWS,Qt),xt.pixelStorei(K.UNPACK_SKIP_IMAGES,ge);let ui=T.isDataArrayTexture||T.isData3DTexture,Pi=q.isDataArrayTexture||q.isData3DTexture;if(T.isDepthTexture){let be=ne.get(T),Ze=ne.get(q),Rn=ne.get(be.__renderTarget),ze=ne.get(Ze.__renderTarget);xt.bindFramebuffer(K.READ_FRAMEBUFFER,Rn.__webglFramebuffer),xt.bindFramebuffer(K.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Oe=0;Oe<Ft;Oe++)ui&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ne.get(T).__webglTexture,st,ge+Oe),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ne.get(q).__webglTexture,At,Ye+Oe)),K.blitFramebuffer(Kt,Qt,Kt+Ht,Qt+Tt,Yt,xe,Yt+Ht,xe+Tt,K.DEPTH_BUFFER_BIT,K.NEAREST);xt.bindFramebuffer(K.READ_FRAMEBUFFER,null),xt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(st!==0||T.isRenderTargetTexture||ne.has(T)){let be=ne.get(T),Ze=ne.get(q);xt.bindFramebuffer(K.READ_FRAMEBUFFER,F),xt.bindFramebuffer(K.DRAW_FRAMEBUFFER,k);for(let Rn=0;Rn<Ft;Rn++)ui?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,be.__webglTexture,st,ge+Rn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,be.__webglTexture,st),Pi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ze.__webglTexture,At,Ye+Rn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ze.__webglTexture,At),st!==0?K.blitFramebuffer(Kt,Qt,Kt+Ht,Qt+Tt,Yt,xe,Yt+Ht,xe+Tt,K.COLOR_BUFFER_BIT,K.NEAREST):Pi?K.copyTexSubImage3D(Xt,At,Yt,xe,Ye+Rn,Kt,Qt,Ht,Tt):K.copyTexSubImage2D(Xt,At,Yt,xe,Kt,Qt,Ht,Tt);xt.bindFramebuffer(K.READ_FRAMEBUFFER,null),xt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Pi?T.isDataTexture||T.isData3DTexture?K.texSubImage3D(Xt,At,Yt,xe,Ye,Ht,Tt,Ft,Ce,Qe,Be.data):q.isCompressedArrayTexture?K.compressedTexSubImage3D(Xt,At,Yt,xe,Ye,Be.width,Be.height,Ft,Ce,Be.data):K.texSubImage3D(Xt,At,Yt,xe,Ye,Ht,Tt,Ft,Ce,Qe,Be):T.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,At,Yt,xe,Ht,Tt,Ce,Qe,Be.data):T.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,At,Yt,xe,Be.width,Be.height,Ce,Be.data):K.texSubImage2D(K.TEXTURE_2D,At,Yt,xe,Ht,Tt,Ce,Qe,Be);xt.pixelStorei(K.UNPACK_ROW_LENGTH,hn),xt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ee),xt.pixelStorei(K.UNPACK_SKIP_PIXELS,Hn),xt.pixelStorei(K.UNPACK_SKIP_ROWS,sn),xt.pixelStorei(K.UNPACK_SKIP_IMAGES,Bs),At===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&K.generateMipmap(Xt),xt.unbindTexture()},this.initRenderTarget=function(T){ne.get(T).__webglFramebuffer===void 0&&le.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?le.setTextureCube(T,0):T.isData3DTexture?le.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?le.setTexture2DArray(T,0):le.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){D=0,E=0,B=null,xt.reset(),It.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Hi=Math.PI*2,oe=500,en=60,mn=12,hs=Math.ceil((oe+en*2)/mn),rc=oe+en*2,sc=(()=>{let i=Math.hypot(-.5,.74,.58);return{x:-.5/i,y:.74/i,z:.58/i}})(),oc=-sc.x/sc.y,ac=sc.z/sc.y,Zt=(i,t,e)=>Math.max(t,Math.min(e,i)),Wi=(i,t,e=0,n=0)=>{let s=[],r=0,o=0;for(;t+1<i.length;t+=2)r+=i[t],o+=i[t+1],s.push([r/10+e,o/10+n]);return s},je=i=>{let t=parseInt(i.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]};function us(i){let t=0,e=[0];for(let n=1;n<i.length;n++)t+=Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1]),e.push(t);return e}function Ai(i,t,e){let n=1,s=i.length-1;for(;n<s;){let f=n+s>>1;t[f]<e?n=f+1:s=f}let r=n,o=t[r]-t[r-1]||1,a=(e-t[r-1])/o,l=i[r-1],c=i[r];return[l[0]+(c[0]-l[0])*a,l[1]+(c[1]-l[1])*a,(c[0]-l[0])/o,(c[1]-l[1])/o]}function Io(i,t){let e=1e9;for(let n=1;n<t.length;n++){let s=t[n-1][0],r=t[n-1][1],o=t[n][0]-s,a=t[n][1]-r,l=o*o+a*a||1,c=Zt(((i[0]-s)*o+(i[1]-r)*a)/l,0,1),f=Math.hypot(s+o*c-i[0],r+a*c-i[1]);f<e&&(e=f)}return e}function fs(i,t){let e=us(i),n=e[e.length-1],s=Math.max(1,Math.round(n/t)),r=[];for(let o=0;o<=s;o++){let a=Ai(i,e,n*o/s);r.push([a[0],a[1],n*o/s])}return r}function Lo(i,t){return i.map((e,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],o=Math.hypot(r[0]-s[0],r[1]-s[1])||1;return[e[0]-(r[1]-s[1])/o*t,e[1]+(r[0]-s[0])/o*t,e[2]||0]})}var Ar=(i,t,e,n)=>t>i[0]-n&&t<i[2]+n&&e>i[1]-n&&e<i[3]+n,lc=i=>{let t=[1e9,1e9,-1e9,-1e9];for(let e of i)t[0]=Math.min(t[0],e[0]),t[1]=Math.min(t[1],e[1]),t[2]=Math.max(t[2],e[0]),t[3]=Math.max(t[3],e[1]);return t},Rv={c:1,cc:1},ai=class{constructor(t){this.sz=t,this.d={};for(let e in t)this.d[e]=[];this.i=[],this.n=0}v(t){for(let e in this.sz){let n=t[e];if(this.sz[e]===1)this.d[e].push(n);else for(let s=0;s<this.sz[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}out(){let t={n:this.n,at:{}};for(let e in this.sz){let n=this.d[e];if(Rv[e]){let s=this.sz[e],r=new Uint8Array(this.n*4);for(let o=0;o<this.n;o++)for(let a=0;a<s;a++)r[o*4+a]=Math.round(Zt(n[o*s+a],0,1)*255);t.at[e]=[r,4,1]}else t.at[e]=[new Float32Array(n),this.sz[e],0]}return t.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),t}};function Tr(i,t,e,n,s,r,o,a,l,c=0){let f=Math.cos(s),_=Math.sin(s),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(u=>[t+f*u[0]*r/2-_*u[1]*o/2,e+_*u[0]*r/2+f*u[1]*o/2]);for(let u=0;u<4;u++){let x=p[u],S=p[(u+1)%4],g=Math.hypot(S[0]-x[0],S[1]-x[1]),v=[(S[1]-x[1])/g,0,(S[0]-x[0])/g],b=[[x,n],[S,n],[S,n+a],[x,n+a]].map(R=>i.v({position:[R[0][0],R[1],-R[0][1]],normal:v,c:l,e:c}));i.quad(...b)}i.quad(...p.map(u=>i.v({position:[u[0],n+a,-u[1]],normal:[0,1,0],c:l,e:c})))}var Pv=new Z(-.5,.74,.58).normalize(),ve={uN:{value:0},uSun:{value:Pv},uFog:{value:new me("#dfe8ec")},uFogR:{value:new kt(240,620)},uCar:{value:new Z},uDir:{value:new kt(1,0)},uTime:{value:0},uBrake:{value:0},uSpot:{value:new Ue(0,0,10,1)},uPho:{value:0},uLow:{value:0},uPh:{value:null},uPf:{value:null},uPm:{value:new Ue},uPn:{value:new Ue},uPc:{value:new Ue(0,0,1,1)},uCut:{value:0}},Ti=`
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
`,cc=`uniform sampler2D uPh; uniform sampler2D uPf; uniform vec4 uPm; uniform vec4 uPn; uniform vec4 uPc; uniform float uPho; uniform float uLow;
vec4 phN(vec2 q){ vec4 t=texture2D(uPh,vec2(q.x*uPm.x+uPm.y,q.y*uPm.z+uPm.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.z*.84,uPc.z*.97,distance(q,uPc.xy)))); }
vec4 phF(vec2 q){ vec4 t=texture2D(uPf,vec2(q.x*uPn.x+uPn.y,q.y*uPn.z+uPn.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.w*.86,uPc.w*.98,distance(q,uPc.xy)))); }
`,Wd=new $e({uniforms:ve,side:yi,vertexShader:`
  attribute vec2 a; attribute vec4 w; attribute vec3 c; attribute vec2 n2;
  varying vec2 vA; flat varying vec4 vW; varying vec3 vC; varying vec3 vP; varying float vS;
  uniform vec3 uSun;
  void main(){ vA=a; vW=w; vC=c; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz;
    float d=n2.x*uSun.x+n2.y*uSun.z; vS=.74+.34*max(d,0.)+.10*min(d,0.); gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Ti+`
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
  }`}),Xd=new $e({uniforms:ve,depthTest:!1,depthWrite:!1,side:on,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Ti+cc+`varying vec3 vP;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), nr=smoothstep(60.,8.,d); vec3 c=vec3(.812,.796,.749); c*=.95+.10*vn(q*.35); c*=1.-.06*nr*vn(q*3.);
    vec4 f=phF(q), n=phN(q); c=mix(c,f.rgb,f.a); c=mix(c,n.rgb,n.a); gl_FragColor=vec4(fog(light(c,vP),vP),1.); }`}),qd=new $e({uniforms:ve,depthTest:!1,depthWrite:!1,side:on,transparent:!1,blending:xo,blendSrc:_r,blendDst:vr,blendSrcAlpha:_o,blendDstAlpha:vo,vertexShader:`attribute vec3 c; attribute float t; attribute float k; varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
  void main(){ vC=c; vT=t; vK=k; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Ti+cc+`varying vec3 vC; varying float vT; varying float vK; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz; float a=1.;
    if(uPho>.01&&(vK<.5||vK>1.5)){ float v=max(phN(q).a,phF(q).a); a=vK<.5?mix(1.,uLow*(1.-smoothstep(28.,72.,d)),v):1.-v; if(a<.004) discard; }
    if(vT<.5){ c*=.95+.10*vn(q*.35); c*=1.-.06*nr*vn(q*3.); }
    else if(vT<1.5){ c*=.96+.08*vn(q*.22); c*=1.+nr*(.07*(h21(floor(q*34.))-.5)); }  // \u30A2\u30B9\u30D5\u30A1\u30EB\u30C8
    else if(vT<2.5){ float n=vn(q*.18); c=mix(c,c*vec3(1.10,1.02,.84),smoothstep(.45,.75,n)); c*=.92+.16*vn(q*1.7); } // \u8349\u5730
    else if(vT<3.5){ vec2 g=abs(fract(q*vec2(1.,1.)/ .6)-.5); float l=smoothstep(.47,.5,max(g.x,g.y)); c*=1.-.10*l*nr; }  // \u6B69\u9053\u306E\u6577\u77F3
    else if(vT<4.5){ c*=.85+.3*h21(floor(q*7.))*nr+.15*(1.-nr); }                       // \u7802\u5229
    else if(vT>5.5){ c*=.94+.12*vn(q*.12+uTime*.05); }                                   // \u6C34
    c=light(c,vP); gl_FragColor=vec4(fog(c,vP),a); }`}),Yd=new $e({uniforms:ve,side:on,vertexShader:`attribute vec3 c; attribute float t; attribute float sh; varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vC=c; vT=t; vH=sh; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Ti+`varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz;
    if(vT<1.5){ c*=.96+.08*vn(q*.22); c*=1.+nr*(.07*(h21(floor(q*34.))-.5)); }
    c=light(c,vP); c=mix(c,vec3(.10,.14,.24),.38*(1.-uN)*smoothstep(.3,.7,vH)); gl_FragColor=vec4(fog(c,vP),1.); }`}),Do=new $e({uniforms:ve,depthTest:!1,depthWrite:!1,transparent:!1,blending:xo,blendSrc:_r,blendDst:vr,blendSrcAlpha:_o,blendDstAlpha:vo,side:on,stencilWrite:!0,stencilRef:1,stencilFunc:517,stencilZPass:7681,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Ti+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); float a=.38*(1.-uN)*(1.-smoothstep(uFogR.x*.6,uFogR.y*.8,d)); gl_FragColor=vec4(.10,.14,.24,a); }"});function li(i){return new $e(Object.assign({uniforms:ve,side:on,defines:{},vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying vec3 vL;
    uniform vec3 uSun;
    void main(){ mat4 m=modelMatrix; vC=c;
      #ifdef USE_INSTANCING
        m=m*instanceMatrix;
      #endif
      #ifdef USE_INSTANCING_COLOR
        if(c.r>.989&&c.g<.012&&c.b>.989) vC=instanceColor; else vC=c;
      #endif
      vE=e; vL=position; vec3 n=normalize(mat3(m)*normal); float d=dot(n,uSun); vS=.66+.30*max(d,0.)+.14*n.y+.06*min(d,0.);
      vec4 p=m*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Ti+`varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying vec3 vL;
    void main(){ vec3 b=vC*min(vS,1.12); vec3 c=light(b,vP);
      #ifdef CAR
        c=mix(b,b*vec3(.46,.48,.58),uN);
      #endif
      float e=min(vE,1.)*uN*(vE>1.5?0.:1.); if(vE>1.5) e=max(uBrake,.55*uN);
      c=mix(c,vC*1.12,e); gl_FragColor=vec4(fog(c,vP),1.); }`},i||{}))}var Zd=new $e({uniforms:ve,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:Ti+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); gl_FragColor=vec4(mix(vec3(.16,.17,.19),vec3(.02),uN),.62*(1.-smoothstep(50.,130.,d))); }"}),Jd=new $e({uniforms:ve,side:pn,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p; }",fragmentShader:Ti+`varying vec3 vD; void main(){ vec3 d=normalize(vD); float h=clamp(d.y,0.,1.);
    vec3 day=mix(uFog,vec3(.42,.65,.86),pow(h,.55)); vec2 q=d.xz/(d.y+.18); float cl=vn(q*1.6)*.6+vn(q*3.7+7.)*.3+vn(q*8.)*.1; day=mix(day,vec3(1.),smoothstep(.52,.78,cl)*smoothstep(.02,.25,h)*.75);
    vec3 ngt=mix(uFog,vec3(.03,.045,.10),pow(h,.5)); float st=step(.9975,h21(floor(d.xz/(d.y+.3)*190.)))*smoothstep(.08,.4,h); ngt+=st*.55;
    gl_FragColor=vec4(mix(day,ngt,uN),1.); }`}),Kd=new $e({uniforms:ve,side:on,vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying float vY; uniform vec3 uSun;
  void main(){ vC=c; vE=e; vY=normal.y; vS=.66+.30*max(dot(normal,uSun),0.)+.14*normal.y; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Ti+cc+`varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying float vY;
  void main(){ vec4 n=uPho>.01?phN(vP.xz):vec4(0.); if(vE>.0001&&vE<.001&&n.a>.5) discard; cut(vP); vec3 b=vC*min(vS,1.12); vec3 c=light(vY>.3?mix(b,n.rgb,n.a):b,vP); float e=vE>.01?min(vE,1.)*uN:0.; gl_FragColor=vec4(fog(mix(c,vC*1.12,e),vP),1.); }`}),su=new $e({uniforms:ve,side:on,vertexShader:`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; uniform vec3 uSun;
  void main(){ vC=c; vE=e; vS=.66+.30*max(dot(normal,uSun),0.)+.14*normal.y; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:Ti+cc+`varying vec3 vC; varying float vE; varying vec3 vP; varying float vS;
  void main(){ cut(vP); vec3 b=vC*min(vS,1.12); if(vE>.5&&uPho>.01){ vec4 f=phF(vP.xz), n=phN(vP.xz); float w=1.-uLow*(1.-smoothstep(28.,72.,distance(vP,cameraPosition))); if(vE>1.5){ if(max(f.a,n.a)*w>.5) discard; } else { b=mix(b,f.rgb,f.a*w); b=mix(b,n.rgb,n.a*w); } } gl_FragColor=vec4(fog(light(b,vP),vP),1.); }`});function ue(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Float32Array(n),o=typeof t=="string"?je(t):t;for(let a=0;a<n;a++)s.set(o,a*3),r[a]=e||0;return i.setAttribute("c",new He(s,3)),i.setAttribute("e",new He(r,1)),i.deleteAttribute("uv"),i}function Zn(i){let t={position:[],normal:[],c:[],e:[]},e=[],n=0;for(let r of i){for(let a in t){let l=r.attributes[a].array;for(let c=0;c<l.length;c++)t[a].push(l[c])}let o=r.attributes.position.count;if(r.index)for(let a of r.index.array)e.push(a+n);else for(let a=0;a<o;a++)e.push(a+n);n+=o}let s=new We;for(let r in t)s.setAttribute(r,new He(new Float32Array(t[r]),r==="e"?1:3));return s.setIndex(e),s}var ru=[1,0,1],Iv="#a3a29c",$d=()=>Zn([ue(new Cn(.018,.028,.45,5).translate(0,.22,0),"#6b5a48"),ue(new Ps(.3,1).scale(1,.95,1).translate(.02,.66,0),ru),ue(new Ps(.22,1).translate(-.14,.5,.1),ru),ue(new Ps(.2,1).translate(.16,.52,-.08),ru)]),jd=()=>Zn([ue(new Cn(.11,.16,9.2,7).translate(0,4.6,0),Iv),ue(new we(.1,.1,1.7).translate(0,8.7,0),"#7d8186"),ue(new we(.1,.1,1.3).translate(0,7.9,0),"#7d8186"),ue(new Cn(.24,.24,.75,8).translate(.38,7.1,0),"#8d9396"),ue(new we(.19,1.5,.36).translate(0,2.4,0),"#d8d3c4")]);var Us=256,hc=35.75,ou=139.706,au=Math.cos(hc*Math.PI/180)*111319.49,lu=110940,Qd=i=>hc+i/lu,tp=i=>ou+i/au,cu=(i,t)=>[(t-ou)*au,(i-hc)*lu],ps=(i,t=18)=>(ou+i/au+180)/360*2**t,ds=(i,t=18)=>(1-Math.asinh(Math.tan((hc+i/lu)*Math.PI/180))/Math.PI)/2*2**t,Lv="https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/",Er=(i,t)=>(i%t+t)%t;function hu(i,t,e,n,s,r){let o=1/Math.abs(ds(1,t)-ds(0,t)),a=null,l=new Ts,c=new pr(-1,1,1,-1,0,1),f=new ii({depthTest:!1,depthWrite:!1}),_=new he(new zi(2,2),f);_.frustumCulled=!1,l.add(_);let p=new Array(e*e).fill(null),u=[],x=[],S=new Map,g=0,v=0,b=0,R=0,y=()=>{if(a)return!0;if(i.capabilities.maxTextureSize<e*Us)return!1;a=new En(e*Us,e*Us,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:Gi,magFilter:un,wrapS:ws,wrapT:ws,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())});let L=i.getRenderTarget();return i.setRenderTarget(a),i.setClearColor(0,0),i.clear(),i.setRenderTarget(L),s.value=a.texture,!0};function I(L){let C=(ps(500,t)-ps(-500,t))/1e3,z=(ds(L-400,t)-ds(L+400,t))/800,U=ps(0,t)/e,N=ds(L,t)+z*L,F=-N/e;r.value.set(C/e,U-Math.floor(U),-z/e,F-Math.floor(F))}function w(L,C,z){let U=ps(L,t),N=ds(C,t),F=Math.min(z/o,e/2-1),k=[];for(let D=Math.floor(U-F);D<=Math.floor(U+F);D++)for(let E=Math.floor(N-F);E<=Math.floor(N+F);E++){let B=p[Er(E,e)*e+Er(D,e)],G=D+"/"+E;(!B||B.id!==G)&&(S.get(G)||0)<3&&k.push([Math.hypot(D+.5-U,E+.5-N),D,E,G])}k.sort((D,E)=>D[0]-E[0]),R=k.length+g;for(let[,D,E,B]of k){if(g>=n)break;let G={id:B},X=Er(E,e)*e+Er(D,e);p[X]&&x.push([D,E]),p[X]=G,g++;let $=new Image;$.crossOrigin="anonymous",$.decoding="async",$.onload=()=>{g--,S.delete(B),p[X]===G&&u.push([$,D,E,G,X])},$.onerror=()=>{g--,b++,S.set(B,(S.get(B)||0)+1),p[X]===G&&(p[X]=null)},$.src=Lv+t+"/"+D+"/"+E+".jpg"}}let d=()=>{S.clear(),b=0};function M(L){if(!u.length&&!x.length)return!1;let C=i.getRenderTarget(),z=i.autoClear,U=[];i.autoClear=!1;let N=(F,k)=>{a.viewport.set(Er(F,e)*Us,Er(-k-1,e)*Us,Us,Us),a.scissor.copy(a.viewport),a.scissorTest=!0};for(;u.length&&U.length<L;){let F=u.shift();p[F[4]]===F[3]&&U.push(F)}if(x.length){i.setClearColor(0,0);for(let[F,k]of x.splice(0))N(F,k),i.setRenderTarget(a),i.clear(!0,!1,!1)}return U.forEach(([F,k,D],E)=>{let B=new Mn(F);B.generateMipmaps=!1,B.minFilter=B.magFilter=un,B.needsUpdate=!0,f.map=B,f.needsUpdate=!0,N(k,D),a.texture.generateMipmaps=E===U.length-1,i.setRenderTarget(a),i.render(l,c),B.dispose(),v++}),a.texture.generateMipmaps=!0,i.setRenderTarget(C),i.autoClear=z,!0}return{start:y,pos:I,near:w,flush:M,retry:d,m1:o,R:(e/2-1)*o,left:()=>R,count:()=>[v,b]}}var ep=`(()=>{function Kt(t,e,n=2){let o=e&&e.length,r=o?e[0]*n:t.length,c=nn(t,0,r,n,!0),f=[];if(!c||c.next===c.prev)return f;let i,p,h;if(o&&(c=En(t,e,c,n)),t.length>80*n){i=t[0],p=t[1];let a=i,u=p;for(let g=n;g<r;g+=n){let v=t[g],m=t[g+1];v<i&&(i=v),m<p&&(p=m),v>a&&(a=v),m>u&&(u=m)}h=Math.max(a-i,u-p),h=h!==0?32767/h:0}return Mt(c,f,n,i,p,h,0),f}function nn(t,e,n,o,r){let c;if(r===Kn(t,e,n,o)>0)for(let f=e;f<n;f+=o)c=tn(f/o|0,t[f],t[f+1],c);else for(let f=n-o;f>=e;f-=o)c=tn(f/o|0,t[f],t[f+1],c);return c&&lt(c,c.next)&&(gt(c),c=c.next),c}function ot(t,e){if(!t)return t;e||(e=t);let n=t,o;do if(o=!1,!n.steiner&&(lt(n,n.next)||G(n.prev,n,n.next)===0)){if(gt(n),n=e=n.prev,n===n.next)break;o=!0}else n=n.next;while(o||n!==e);return e}function Mt(t,e,n,o,r,c,f){if(!t)return;!f&&c&&Gn(t,o,r,c);let i=t;for(;t.prev!==t.next;){let p=t.prev,h=t.next;if(c?Hn(t,o,r,c):kn(t)){e.push(p.i,t.i,h.i),gt(t),t=h.next,i=h.next;continue}if(t=h,t===i){f?f===1?(t=Ln(ot(t),e),Mt(t,e,n,o,r,c,2)):f===2&&Tn(t,e,n,o,r,c):Mt(ot(t),e,n,o,r,c,1);break}}}function kn(t){let e=t.prev,n=t,o=t.next;if(G(e,n,o)>=0)return!1;let r=e.x,c=n.x,f=o.x,i=e.y,p=n.y,h=o.y,a=Math.min(r,c,f),u=Math.min(i,p,h),g=Math.max(r,c,f),v=Math.max(i,p,h),m=o.next;for(;m!==e;){if(m.x>=a&&m.x<=g&&m.y>=u&&m.y<=v&&pt(r,i,c,p,f,h,m.x,m.y)&&G(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hn(t,e,n,o){let r=t.prev,c=t,f=t.next;if(G(r,c,f)>=0)return!1;let i=r.x,p=c.x,h=f.x,a=r.y,u=c.y,g=f.y,v=Math.min(i,p,h),m=Math.min(a,u,g),T=Math.max(i,p,h),R=Math.max(a,u,g),z=St(v,m,e,n,o),C=St(T,R,e,n,o),b=t.prevZ,Z=t.nextZ;for(;b&&b.z>=z&&Z&&Z.z<=C;){if(b.x>=v&&b.x<=T&&b.y>=m&&b.y<=R&&b!==r&&b!==f&&pt(i,a,p,u,h,g,b.x,b.y)&&G(b.prev,b,b.next)>=0||(b=b.prevZ,Z.x>=v&&Z.x<=T&&Z.y>=m&&Z.y<=R&&Z!==r&&Z!==f&&pt(i,a,p,u,h,g,Z.x,Z.y)&&G(Z.prev,Z,Z.next)>=0))return!1;Z=Z.nextZ}for(;b&&b.z>=z;){if(b.x>=v&&b.x<=T&&b.y>=m&&b.y<=R&&b!==r&&b!==f&&pt(i,a,p,u,h,g,b.x,b.y)&&G(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;Z&&Z.z<=C;){if(Z.x>=v&&Z.x<=T&&Z.y>=m&&Z.y<=R&&Z!==r&&Z!==f&&pt(i,a,p,u,h,g,Z.x,Z.y)&&G(Z.prev,Z,Z.next)>=0)return!1;Z=Z.nextZ}return!0}function Ln(t,e){let n=t;do{let o=n.prev,r=n.next.next;!lt(o,r)&&on(o,n,n.next,r)&&yt(o,r)&&yt(r,o)&&(e.push(o.i,n.i,r.i),gt(n),gt(n.next),n=t=r),n=n.next}while(n!==t);return ot(n)}function Tn(t,e,n,o,r,c){let f=t;do{let i=f.next.next;for(;i!==f.prev;){if(f.i!==i.i&&Wn(f,i)){let p=rn(f,i);f=ot(f,f.next),p=ot(p,p.next),Mt(f,e,n,o,r,c,0),Mt(p,e,n,o,r,c,0);return}i=i.next}f=f.next}while(f!==t)}function En(t,e,n,o){let r=[];for(let c=0,f=e.length;c<f;c++){let i=e[c]*o,p=c<f-1?e[c+1]*o:t.length,h=nn(t,i,p,o,!1);h===h.next&&(h.steiner=!0),r.push(In(h))}r.sort(Pn);for(let c=0;c<r.length;c++)n=Rn(r[c],n);return n}function Pn(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let o=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=o-r}return n}function Rn(t,e){let n=zn(t,e);if(!n)return e;let o=rn(n,t);return ot(o,o.next),ot(n,n.next)}function zn(t,e){let n=e,o=t.x,r=t.y,c=-1/0,f;if(lt(t,n))return n;do{if(lt(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=o&&u>c&&(c=u,f=n.x<n.next.x?n:n.next,u===o))return f}n=n.next}while(n!==e);if(!f)return null;let i=f,p=f.x,h=f.y,a=1/0;n=f;do{if(o>=n.x&&n.x>=p&&o!==n.x&&en(r<h?o:c,r,p,h,r<h?c:o,r,n.x,n.y)){let u=Math.abs(r-n.y)/(o-n.x);yt(n,t)&&(u<a||u===a&&(n.x>f.x||n.x===f.x&&Un(f,n)))&&(f=n,a=u)}n=n.next}while(n!==i);return f}function Un(t,e){return G(t.prev,t,e.prev)<0&&G(e.next,t,t.next)<0}function Gn(t,e,n,o){let r=t;do r.z===0&&(r.z=St(r.x,r.y,e,n,o)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Cn(r)}function Cn(t){let e,n=1;do{let o=t,r;t=null;let c=null;for(e=0;o;){e++;let f=o,i=0;for(let h=0;h<n&&(i++,f=f.nextZ,!!f);h++);let p=n;for(;i>0||p>0&&f;)i!==0&&(p===0||!f||o.z<=f.z)?(r=o,o=o.nextZ,i--):(r=f,f=f.nextZ,p--),c?c.nextZ=r:t=r,r.prevZ=c,c=r;o=f}c.nextZ=null,n*=2}while(e>1);return t}function St(t,e,n,o,r){return t=(t-n)*r|0,e=(e-o)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function In(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function en(t,e,n,o,r,c,f,i){return(r-f)*(e-i)>=(t-f)*(c-i)&&(t-f)*(o-i)>=(n-f)*(e-i)&&(n-f)*(c-i)>=(r-f)*(o-i)}function pt(t,e,n,o,r,c,f,i){return!(t===f&&e===i)&&en(t,e,n,o,r,c,f,i)}function Wn(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Sn(t,e)&&(yt(t,e)&&yt(e,t)&&jn(t,e)&&(G(t.prev,t,e.prev)||G(t,e.prev,e))||lt(t,e)&&G(t.prev,t,t.next)>0&&G(e.prev,e,e.next)>0)}function G(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function lt(t,e){return t.x===e.x&&t.y===e.y}function on(t,e,n,o){let r=Pt(G(t,e,n)),c=Pt(G(t,e,o)),f=Pt(G(n,o,t)),i=Pt(G(n,o,e));return!!(r!==c&&f!==i||r===0&&Et(t,n,e)||c===0&&Et(t,o,e)||f===0&&Et(n,t,o)||i===0&&Et(n,e,o))}function Et(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Pt(t){return t>0?1:t<0?-1:0}function Sn(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&on(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function yt(t,e){return G(t.prev,t,t.next)<0?G(t,e,t.next)>=0&&G(t,t.prev,e)>=0:G(t,e,t.prev)<0||G(t,t.next,e)<0}function jn(t,e){let n=t,o=!1,r=(t.x+e.x)/2,c=(t.y+e.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&r<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(o=!o),n=n.next;while(n!==t);return o}function rn(t,e){let n=jt(t.i,t.x,t.y),o=jt(e.i,e.x,e.y),r=t.next,c=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,o.next=n,n.prev=o,c.next=o,o.prev=c,o}function tn(t,e,n,o){let r=jt(t,e,n);return o?(r.next=o.next,r.prev=o,o.next.prev=r,o.next=r):(r.prev=r,r.next=r),r}function gt(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function jt(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kn(t,e,n,o){let r=0;for(let c=e,f=n-o;c<n;c+=o)r+=(t[f]-t[c])*(t[c+1]+t[f+1]),f=c;return r}var Ot=Math.PI*2,rt=500,vt=60,mt=12,sn=Math.ceil((rt+vt*2)/mt),ht=rt+vt*2,Rt=(()=>{let t=Math.hypot(-.5,.74,.58);return{x:-.5/t,y:.74/t,z:.58/t}})(),bt=-Rt.x/Rt.y,dt=Rt.z/Rt.y,wt=(t,e,n)=>Math.max(e,Math.min(n,t)),At=(t,e,n=0,o=0)=>{let r=[],c=0,f=0;for(;e+1<t.length;e+=2)c+=t[e],f+=t[e+1],r.push([c/10+n,f/10+o]);return r},U=t=>{let e=parseInt(t.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]};function zt(t){let e=0,n=[0];for(let o=1;o<t.length;o++)e+=Math.hypot(t[o][0]-t[o-1][0],t[o][1]-t[o-1][1]),n.push(e);return n}function ut(t,e,n){let o=1,r=t.length-1;for(;o<r;){let a=o+r>>1;e[a]<n?o=a+1:r=a}let c=o,f=e[c]-e[c-1]||1,i=(n-e[c-1])/f,p=t[c-1],h=t[c];return[p[0]+(h[0]-p[0])*i,p[1]+(h[1]-p[1])*i,(h[0]-p[0])/f,(h[1]-p[1])/f]}var Bt=(t,e)=>t.map((n,o)=>{let r=t[Math.max(0,o-1)],c=t[Math.min(t.length-1,o+1)],f=-(c[1]-r[1]),i=c[0]-r[0],p=Math.hypot(f,i)||1;f/=p,i/=p;let h=1;if(o&&o<t.length-1){let a=Math.hypot(n[0]-r[0],n[1]-r[1])||1,u=(-(n[1]-r[1])*f+(n[0]-r[0])*i)/a;h=1/Math.max(.6,u)}return[n[0]+f*e*h,n[1]+i*e*h]});function Ut(t,e){let n=1e9;for(let o=1;o<e.length;o++){let r=e[o-1][0],c=e[o-1][1],f=e[o][0]-r,i=e[o][1]-c,p=f*f+i*i||1,h=wt(((t[0]-r)*f+(t[1]-c)*i)/p,0,1),a=Math.hypot(r+f*h-t[0],c+i*h-t[1]);a<n&&(n=a)}return n}var Zt=(t,e,n,o)=>e>t[0]-o&&e<t[2]+o&&n>t[1]-o&&n<t[3]+o,cn=t=>{let e=[1e9,1e9,-1e9,-1e9];for(let n of t)e[0]=Math.min(e[0],n[0]),e[1]=Math.min(e[1],n[1]),e[2]=Math.max(e[2],n[0]),e[3]=Math.max(e[3],n[1]);return e},On={c:1,cc:1},q=class{constructor(e){this.sz=e,this.d={};for(let n in e)this.d[n]=[];this.i=[],this.n=0}v(e){for(let n in this.sz){let o=e[n];if(this.sz[n]===1)this.d[n].push(o);else for(let r=0;r<this.sz[n];r++)this.d[n].push(o[r])}return this.n++}tri(e,n,o){this.i.push(e,n,o)}quad(e,n,o,r){this.i.push(e,n,o,e,o,r)}out(){let e={n:this.n,at:{}};for(let n in this.sz){let o=this.d[n];if(On[n]){let r=this.sz[n],c=new Uint8Array(this.n*4);for(let f=0;f<this.n;f++)for(let i=0;i<r;i++)c[f*4+i]=Math.round(wt(o[f*r+i],0,1)*255);e.at[n]=[c,4,1]}else e.at[n]=[new Float32Array(o),this.sz[n],0]}return e.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),e}};function Vt(t,e,n,o,r,c,f,i,p,h=0){let a=Math.cos(r),u=Math.sin(r),g=[[-1,-1],[1,-1],[1,1],[-1,1]].map(v=>[e+a*v[0]*c/2-u*v[1]*f/2,n+u*v[0]*c/2+a*v[1]*f/2]);for(let v=0;v<4;v++){let m=g[v],T=g[(v+1)%4],R=Math.hypot(T[0]-m[0],T[1]-m[1]),z=[(T[1]-m[1])/R,0,(T[0]-m[0])/R],C=[[m,o],[T,o],[T,o+i],[m,o+i]].map(b=>t.v({position:[b[0][0],b[1],-b[0][1]],normal:z,c:p,e:h}));t.quad(...C)}t.quad(...g.map(v=>t.v({position:[v[0],o+i,-v[1]],normal:[0,1,0],c:p,e:h})))}function fn(t,e,n,o,r){let c=new Uint32Array(r*r+1),f=a=>wt(a,0,r-1),i=a=>{let u=a*5;return[f(Math.floor((Math.min(t[u],t[u+2])-n)/mt)),f(Math.floor((Math.max(t[u],t[u+2])-n)/mt)),f(Math.floor((Math.min(t[u+1],t[u+3])-o)/mt)),f(Math.floor((Math.max(t[u+1],t[u+3])-o)/mt))]};for(let a=0;a<e;a++){let u=i(a);for(let g=u[0];g<=u[1];g++)for(let v=u[2];v<=u[3];v++)c[g*r+v+1]++}for(let a=0;a<r*r;a++)c[a+1]+=c[a];let p=c.slice(),h=new Uint32Array(c[r*r]);for(let a=0;a<e;a++){let u=i(a);for(let g=u[0];g<=u[1];g++)for(let v=u[2];v<=u[3];v++)h[p[g*r+v]++]=a}return[c,h]}var Ct=1,Jt=()=>(Ct=Ct*16807%2147483647,Ct/2147483647),Gt=t=>t[Math.floor(Jt()*t.length)],Bn=["#e9e4da","#dcd6c8","#cfc8bb","#f0eee9","#c9bfae","#b9b2a6","#d8cbb5","#a89f94","#e3ddd6","#8f877e","#d3d8d6"].map(U),Vn=["#e8e6e1","#d9d4cb","#c8a98c","#b98c6e","#dcdad6","#a7a39d","#cfc3b2","#e2dccf","#9f7f6a"].map(U),Xn=["#dfe1e2","#cfd2d4","#c9b8a6","#b7bcc0","#e6e0d6"].map(U),Jn=["#dedbd3","#cfccc4","#e6e2d8"].map(U),ln=["#4c5157","#5d5550","#6b4a3f","#3f4a57","#59605a","#7a6a5d","#454545","#51606b","#6d625a"].map(U),hn=["#b9bcbb","#a9adac","#9fb0a6","#c4c3be","#aeb4b0"].map(U),Qt=t=>{let e=[];for(let r of t)e.push(r[0],r[1]);let n=Kt(e,null,2),o=[];for(let r=0;r<n.length;r+=3)o.push([n[r],n[r+1],n[r+2]]);return o},Q=null;function Qn(t,e,n,o,r,c,f,i,p){let h=e[0],a=e[1],u=e[2]/10*Math.PI/180,g=Math.cos(u),v=Math.sin(u),m=(I,W)=>[h+g*I-v*W,a+v*I+g*W],T=.32,R=(o-n)/(c/2),z=n-T*R,C=r/2+T,b=c/2+T,Z=f===1?C:Math.max(.05,r/2-c*.42),tt=(I,W)=>{let J=I.map(E=>{let X=m(E[0],E[1]);return t.v({position:[X[0],E[2],-X[1]],normal:W,c:p,e:0})});for(let E=1;E+1<J.length;E++)t.tri(J[0],J[E],J[E+1])},nt=(I,W)=>{let J=[g*I-v*W,v*I+g*W],E=Math.hypot(1,R);return[J[0]*R/E,1/E,-J[1]*R/E]};if(tt([[-Z,0,o],[Z,0,o],[C,b,z],[-C,b,z]],nt(0,1)),tt([[-Z,0,o],[Z,0,o],[C,-b,z],[-C,-b,z]],nt(0,-1)),f===2)tt([[Z,0,o],[C,b,z],[C,-b,z]],nt(1,0)),tt([[-Z,0,o],[-C,b,z],[-C,-b,z]],nt(-1,0));else for(let I of[1,-1]){let W=[[I*r/2,c/2,n],[I*r/2,-c/2,n],[I*r/2,0,o]],J=[g*I,0,-v*I],E=W.map(X=>{let st=m(X[0],X[1]);return t.v({position:[st[0],X[2],-st[1]],normal:J,c:i,e:0})});t.tri(E[0],E[1],E[2])}}function _n(t,e,n,o){let r=U("#8e979b"),c=5.2,f=Qt(t),i=U("#a9a7a0");for(let[h,a]of[[c+.35,r],[c,U("#d9dcdc")],[1.05,i]]){let u=t.map(g=>n.v({position:[g[0],h,-g[1]],normal:[0,h===c?-1:1,0],c:a,e:h===c?.8:0}));for(let g of f)n.tri(u[g[0]],u[g[1]],u[g[2]])}for(let h=0;h<t.length;h++){let a=t[h],u=t[(h+1)%t.length],g=Math.hypot(u[0]-a[0],u[1]-a[1]),v=[(u[1]-a[1])/g,0,(u[0]-a[0])/g];for(let[m,T,R]of[[c,c+.35,U("#6d7a80")],[0,1.05,i]])n.quad(...[[a,m],[u,m],[u,T],[a,T]].map(z=>n.v({position:[z[0][0],z[1],-z[0][1]],normal:v,c:R,e:0})));for(let m=3;m<g;m+=9)Vt(n,a[0]+(u[0]-a[0])*m/g-v[0]*.9,a[1]+(u[1]-a[1])*m/g+v[2]*.9,1,0,.22,.22,c-1,U("#77868c"))}let p=t.map(h=>o.v({position:[h[0]+bt*c,0,-(h[1]+dt*c)]}));for(let h of f)o.tri(p[h[0]],p[h[1]],p[h[2]])}function Xt(t,e){let n=zt(t),o=[],r=null,c=0;for(let f=1;f<t.length;f++){let i=t[f-1],p=t[f],h=p[0]-i[0],a=p[1]-i[1],u=0,g=1,v=!0;for(let[T,R,z]of[[h,e[0]-i[0],e[2]-i[0]],[a,e[1]-i[1],e[3]-i[1]]]){if(Math.abs(T)<1e-9){(R>0||z<0)&&(v=!1);continue}let C=R/T,b=z/T;if(C>b){let Z=C;C=b,b=Z}u=Math.max(u,C),g=Math.min(g,b)}if(!v||u>=g){r&&(o.push([r,c]),r=null);continue}let m=T=>[i[0]+h*T,i[1]+a*T];r||(r=[m(u)],c=n[f-1]+u*(n[f]-n[f-1])),r.push(m(g)),g<1&&(o.push([r,c]),r=null)}return r&&o.push([r,c]),o.filter(f=>f[0].length>1)}function $n(t,e,n){let o=t*rt,r=e*rt,c=[o,r,o+rt,r+rt],f=o-vt,i=r-vt;Ct=((t*7919+e*104729)%2147483646+2147483646)%2147483646+1;let p=new q({position:3,a:2,w:4,c:3,n2:2}),h=new q({position:3,normal:3,c:3,e:1}),a=new q({position:3}),u=new q({position:3,c:3,t:1,k:1}),g=new q({position:3,normal:3,c:3,e:1}),v=[],m=(n.r||[]).map(s=>({w:s[0]/10,p:At(s,1,o,r)})),T=m.concat((n.r2||[]).map(s=>({w:s[0]/10,p:At(s,1,o,r)}))),R=Q.main.filter(s=>s.b[0]<c[2]+40&&s.b[2]>c[0]-40&&s.b[1]<c[3]+40&&s.b[3]>c[1]-40),z=new Map,C=(s,l,x)=>{let y=Math.ceil(Math.hypot(l[0]-s[0],l[1]-s[1])/10);for(let F=0;F<=y;F++){let k=Math.floor((s[0]+(l[0]-s[0])*F/y)/20)*4096+Math.floor((s[1]+(l[1]-s[1])*F/y)/20),M=z.get(k);M||z.set(k,M=[]),(M[M.length-1]===void 0||M[M.length-1][0]!==s||M[M.length-1][1]!==l)&&M.push([s,l,x])}};for(let s of T)for(let l=1;l<s.p.length;l++)C(s.p[l-1],s.p[l],s.w/2);for(let s of R)for(let l=1;l<s.p.length;l++){let x=s.p[l-1],y=s.p[l];Math.min(x[0],y[0])<c[2]+40&&Math.max(x[0],y[0])>c[0]-40&&Math.min(x[1],y[1])<c[3]+40&&Math.max(x[1],y[1])>c[1]-40&&C(x,y,s.f)}let b=(s,l,x,y)=>{let F=Math.floor(s/20),k=Math.floor(l/20),M=5.5,A=!1;for(let d=F-1;d<=F+1;d++)for(let w=k-1;w<=k+1;w++){let H=z.get(d*4096+w);if(H)for(let[L,_,ct]of H){let et=_[0]-L[0],Y=_[1]-L[1],ft=wt(((s-L[0])*et+(l-L[1])*Y)/(et*et+Y*Y||1),0,1),xt=L[0]+et*ft-s,it=L[1]+Y*ft-l,S=Math.hypot(xt,it)||1;S-ct<M&&(M=S-ct,A=(xt*x+it*y)/S>.6)}}return A},Z=new Uint16Array(ht*ht),tt=new Map((n.L||[]).map(s=>[s[1],s[0]])),nt=[];(n.b||[]).forEach((s,l)=>{let x=s[0]/10,y=s[1]%10,F=Math.floor(s[1]/10)%10,k=s[1]>=100,M=At(s,F?7:2,o,r),A=F?[s[2]/10+o,s[3]/10+r,s[4],s[5]/10,s[6]/10]:null;{let S=M.length,j=Math.round(x*10),P=1e9,D=-1e9;for(let V of M)P=Math.min(P,V[1]),D=Math.max(D,V[1]);for(let V=Math.max(0,Math.floor(P-i));V<Math.min(ht,D-i);V++){let K=V+.5+i,$=[];for(let B=0;B<S;B++){let O=M[B],N=M[(B+1)%S];O[1]>K!=N[1]>K&&$.push(O[0]+(K-O[1])/(N[1]-O[1])*(N[0]-O[0]))}$.sort((B,O)=>B-O);for(let B=0;B+1<$.length;B+=2)for(let O=Math.max(0,Math.round($[B]-f));O<Math.min(ht,$[B+1]-f);O++){let N=V*ht+O;Z[N]<j&&(Z[N]=j)}}}if(y===4){_n(M,x,h,a);return}let d=Gt(y===0?Bn:y===1?Vn:y===2?Xn:Jn),w=Jt(),H=x,L,_,ct=0;A&&(L=A[3],_=A[4],ct=Math.min(2.4,_*.27,x*.34),H=x-ct);let et=A?x-ct*.5:x,Y=bt*et,ft=dt*et;for(let S=0;S<M.length;S++){let j=M[S],P=M[(S+1)%M.length],D=P[0]-j[0],V=P[1]-j[1],K=Math.hypot(D,V);if(K<.05)continue;let $=V/K,B=-D/K,O=K>2.2&&b((j[0]+P[0])/2,(j[1]+P[1])/2,$,B),N=y===0?O?1:0:y===1?x>14&&(O||w>.45)?w>.3?2:3:O?3:1:y===2?w>.35?2:3:4;O&&(k||y===1&&x>15&&w<.5||y===2)&&K>2.6&&(N+=10);let An=[K,H,N,w],Zn=[$,-B],Tt=(at,Fn,qt)=>p.v({position:[at[0],qt,-at[1]],a:[Fn,qt],w:An,c:d,n2:Zn});p.quad(Tt(j,0,0),Tt(P,K,0),Tt(P,K,H),Tt(j,0,H)),v.push(j[0],j[1],P[0],P[1],0),$*bt+B*dt>0&&a.quad(...[[j[0],j[1]],[P[0],P[1]],[P[0]+Y,P[1]+ft],[j[0]+Y,j[1]+ft]].map(at=>a.v({position:[at[0],0,-at[1]]})))}let xt=Qt(M),it=M.map(S=>a.v({position:[S[0]+Y,0,-(S[1]+ft)]}));for(let S of xt)a.tri(it[S[0]],it[S[1]],it[S[2]]);if(A)Qn(h,A,H,x,L,_,F,d,Gt(ln));else{let S=Gt(y===0&&Jt()<.55?ln:hn),j=M.map(P=>h.v({position:[P[0],x,-P[1]],normal:[0,1,0],c:S,e:0}));for(let P of xt)h.tri(j[P[0]],j[P[1]],j[P[2]]);if(y===1&&x>13||y===2){let P=M.reduce((V,K)=>V+K[0],0)/M.length,D=M.reduce((V,K)=>V+K[1],0)/M.length;Vt(h,P,D,x,Math.atan2(M[1][1]-M[0][1],M[1][0]-M[0][0]),3.4,2.6,2.5,d,2e-4)}}tt.has(l)&&nt.push([tt.get(l),x+.5,M])});let I=(s,l,x,y,F)=>u.v({position:[s,0,-l],c:x,t:y,k:F}),W=(s,l,x,y,F,k=0)=>{let M=Bt(s,l),A=Bt(s,x),d=I(M[0][0],M[0][1],y,F,k),w=I(A[0][0],A[0][1],y,F,k);for(let H=1;H<s.length;H++){let L=I(M[H][0],M[H][1],y,F,k),_=I(A[H][0],A[H][1],y,F,k);u.quad(d,w,_,L),d=L,w=_}},J=s=>Math.abs(s[0]-c[0])<.12||Math.abs(s[0]-c[2])<.12||Math.abs(s[1]-c[1])<.12||Math.abs(s[1]-c[3])<.12,E=(s,l,x,y,F=0)=>{if(J(s))return;let k=I(s[0],s[1],x,y,F),M=-1;for(let A=0;A<=10;A++){let d=A/10*Ot,w=I(s[0]+Math.cos(d)*l,s[1]+Math.sin(d)*l,x,y,F);M>=0&&u.tri(k,M,w),M=w}},X=U("#83878a"),st=U("#777c80"),Ft=U("#eceeec"),un=U("#9fb37d"),xn=U("#b7ae98"),an=U("#cbc7bd"),pn=U("#d9d6cd"),Mn=U("#7fa6b8");for(let s of n.o||[]){let l=At(s,1,o,r),x=l.map(y=>I(y[0],y[1],s[0]?un:xn,s[0]?2:0,2));for(let y of Qt(l))u.tri(x[y[0]],x[y[1]],x[y[2]])}for(let[s,l]of Q.riv)for(let[x]of Xt(l,c))W(x,-s/2,s/2,Mn,6,2);let _t=(s,l)=>s.un.some(x=>l>=x[0]&&l<=x[1]),kt=[];for(let s of R)for(let[l,x]of Xt(s.p,c)){let y=zt(l),F=y[y.length-1],k=[0,F];for(let M of s.un)for(let A of M)A-x>.5&&A-x<F-.5&&k.push(A-x);k.sort((M,A)=>M-A);for(let M=1;M<k.length;M++){let A=k[M-1],d=k[M],w=[ut(l,y,A).slice(0,2)];for(let H=0;H<l.length;H++)y[H]>A+.01&&y[H]<d-.01&&w.push(l[H]);w.push(ut(l,y,d).slice(0,2)),kt.push([s,w,x+A,_t(s,x+(A+d)/2)?1:0])}}for(let[s,l,,x]of kt)W(l,-s.f,s.f,an,3,x),W(l,-s.h-.22,s.h+.22,pn,3,x);for(let s of m)W(s.p,-s.w/2,s.w/2,X,1),E(s.p[0],s.w/2,X,1),E(s.p[s.p.length-1],s.w/2,X,1);for(let s of m)if(s.w>=4.3){let l=s.w/2-.42;W(s.p,-l,l,Ft,5),E(s.p[0],l,Ft,5),E(s.p[s.p.length-1],l,Ft,5)}for(let s of m){let l=s.w>=4.3?s.w/2-.56:s.w/2-.3;W(s.p,-l,l,X,1),E(s.p[0],l,X,1),E(s.p[s.p.length-1],l,X,1)}for(let[s,l,,x]of kt)W(l,-s.h,s.h,st,1,x),E(s.p[0],Zt(c,s.p[0][0],s.p[0][1],0)?s.h:0,st,1),E(s.p[s.p.length-1],Zt(c,s.p[s.p.length-1][0],s.p[s.p.length-1][1],0)?s.h:0,st,1);let yn=(s,l,x)=>R.some(y=>y!==l&&Ut(s,y.p)<y.h+x),Ht=(s,l,x,y,F,k)=>{let M=l[l.length-1],A=F+k;for(let d=2;d<M-2;d+=A){let w=ut(s.p,l,d);if(!Zt(c,w[0],w[1],0))continue;let H=ut(s.p,l,Math.min(M,d+F)),L=[w[0]-w[3]*x,w[1]+w[2]*x];yn(L,s,1.5)||W([L,[H[0]-H[3]*x,H[1]+H[2]*x]],-y/2,y/2,Ft,5,_t(s,d)?1:0)}};for(let s of R){if(!kt.some(d=>d[0]===s))continue;let l=s.L,x=s.md?s.h>12?2.1:.9:0,y=(s.h-x-.9)/s.n;for(let d of[1,-1]){Ht(s,l,d*(s.h-.7),.16,4,0);for(let w=1;w<s.n;w++)Ht(s,l,d*(x+.2+y*w),.14,5,5);x&&Ht(s,l,d*(x+.1),.16,4,0)}if(x||Ht(s,l,0,.16,5,5),!s.md)continue;let F=l[l.length-1],k=s.h>12?1.7:.55,M=[],A=()=>{M.length>2&&Nn(g,M,k),M=[]};for(let d=0;d<=F;d+=3){let w=ut(s.p,l,d);if(!Zt(c,w[0],w[1],3)){A();continue}if(Q.br&&s===Q.main[Q.br.m]&&Math.abs(d-Q.br.s)<Q.br.R+2){A();continue}R.some(L=>L!==s&&Ut(w,L.p)<L.h+5)||T.some(L=>L.w>4.6&&Math.min(Math.hypot(L.p[0][0]-w[0],L.p[0][1]-w[1]),Math.hypot(L.p[L.p.length-1][0]-w[0],L.p[L.p.length-1][1]-w[1]))<L.w/2+4.5)||Q.rail.some(L=>Ut(w,L)<8)?A():M.push(w)}A()}let gn=U("#8d8378"),mn=U("#b9bec2");for(let s of Q.rail)for(let[l]of Xt(s,c)){W(l,-4.6,4.6,gn,4,1);for(let x of[-2.42,-1.35,1.35,2.42])W(l,x-.05,x+.05,mn,5,1)}let $t=new Int16Array(15625).fill(-1);{let s=0,l=n.ag||[];for(let x=0;x<l.length;x+=2)$t.fill(l[x],s,s+l[x+1]),s+=l[x+1]}let Nt=(s,l)=>{let x=new Float32Array(s.length*16);return s.forEach((y,F)=>{let[k,M,A,d,w]=l(y),H=Math.cos(A),L=Math.sin(A);x.set([H*d,0,-L*d,0,0,w,0,0,L*d,0,H*d,0,k,0,-M,1],F*16)}),x},Lt=n.t||[],It=n.e||[],vn=Nt(Lt,s=>[s[0]/10+o,s[1]/10+r,s[0],s[2]/10*.95,s[2]/10]),bn=Nt(It,s=>[s[0]/10+o,s[1]/10+r,s[2]*Math.PI/180,1,1]),Yt=[];for(let s of Lt){let l=s[2]/10,x=s[0]/10+o+bt*l*.6,y=s[1]/10+r+dt*l*.6,F=a.v({position:[x,0,-y]}),k=-1;for(let M=0;M<=8;M++){let A=M/8*Ot,d=a.v({position:[x+Math.cos(A)*l*.32,0,-(y+Math.sin(A)*l*.36)]});k>=0&&a.tri(F,k,d),k=d}}for(let s of It){if(s[3]<0)continue;let l=It[s[3]];for(let[x,y]of[[-.75,8.8],[0,8.8],[.75,8.8],[.5,7.95],[0,6.2]]){let F=d=>{let w=d[2]*Math.PI/180;return[d[0]/10+o-Math.sin(w)*x,d[1]/10+r+Math.cos(w)*x]},k=F(l),M=F(s),A=null;for(let d=0;d<=5;d++){let w=d/5,H=[k[0]+(M[0]-k[0])*w,y-(y<7?.55:.4)*4*w*(1-w),-(k[1]+(M[1]-k[1])*w)];A&&Yt.push(...A,...H),A=H}}}let Dt=new Uint8Array(Lt.length);Lt.forEach((s,l)=>{Dt[l]=(Math.abs(s[0])+Math.abs(s[1]))%5});let Wt=new Float32Array(v),[dn,wn]=fn(Wt,Wt.length/5,f,i,sn);return{i:t,j:e,W:p.out(),R:h.out(),SH:a.out(),g:u.out(),pr:g.n?g.out():null,seg:Wt,gs:dn,gi:wn,HT:Z,AG:$t,an:n.an||[],tm:vn,tc:Dt,pm:bn,lp:new Float32Array(Yt),rd:m,ed:nt,nb:(n.b||[]).length}}function Nn(t,e,n){let o=U("#c8c6be"),r=U("#5f7a4e"),c=null;e.forEach(f=>{let i=-f[3],p=f[2],h=(u,g,v,m)=>t.v({position:[f[0]+i*u,g,-(f[1]+p*u)],normal:v,c:m,e:0}),a=[h(-n,0,[-i,0,p],o),h(-n,.22,[-i,0,p],o),h(-n,.22,[0,1,0],o),h(n,.22,[0,1,0],o),h(n,.22,[i,0,-p],o),h(n,0,[i,0,-p],o)];if(n>1&&a.push(h(-n*.72,.62,[0,1,0],r),h(n*.72,.62,[0,1,0],r),h(-n*.72,.2,[-i,.3,p],r),h(-n*.72,.62,[-i,.3,p],r),h(n*.72,.2,[i,.3,-p],r),h(n*.72,.62,[i,.3,-p],r)),c)for(let u=0;u<a.length;u+=2)t.quad(c[u],c[u+1],a[u+1],a[u]);c=a})}self.onmessage=t=>{let e=t.data;if(e.init){Q=e.init,Q.main.forEach(o=>{o.b=cn(o.p),o.L=zt(o.p),o.un=o.un||[]});return}let n=o=>fetch(e.url).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(r=>{let c=$n(e.i,e.j,r),f=[c.seg.buffer,c.gs.buffer,c.gi.buffer,c.HT.buffer,c.AG.buffer,c.tm.buffer,c.tc.buffer,c.pm.buffer,c.lp.buffer];for(let i of["W","R","SH","g","pr"])if(c[i]){f.push(c[i].ix.buffer);for(let p in c[i].at)f.push(c[i].at[p][0].buffer)}self.postMessage(c,f)}).catch(r=>{o<3?setTimeout(()=>n(o+1),700*o):self.postMessage({i:e.i,j:e.j,err:String(r)})});n(1)};})();
`;var Nv=new Float32Array(0);function Uv(){this.array=Nv}var uu=(i,t,e)=>{let n=new He(i,t,!!e);return n.onUpload(Uv),n};function Pn(i){let t=new We;for(let e in i.at){let[n,s,r]=i.at[e];t.setAttribute(e,uu(n,s,r))}return t.setIndex(uu(i.ix,1)),t}var Fv=["#5f8a4a","#6c9450","#517a45","#7d9a55","#a59a4e"].map(i=>new me(...je(i)));function np(i,t,e,n,s,r,o,a){let l=new Map,c=new Set,f=(D,E)=>D+"_"+E,_=li();for(let D=0;D<e.keys.length;D+=2)c.add(f(e.keys[D],e.keys[D+1]));let p=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-1)),u=URL.createObjectURL(new Blob([ep],{type:"text/javascript"})),x=[],S=0,g=[],v=[];for(let D=0;D<p;D++){let E=new Worker(u);E.postMessage({init:{main:n,rail:s,riv:e.riv.map(B=>[B[0],Wi(B,1).map(G=>[G[0]*10,G[1]*10])]),br:r}}),E.onmessage=B=>{E.n--,S--;let G=B.data,X=l.get(f(G.i,G.j));if(X){if(G.err){X.st=0,X.bad=(X.bad||0)+1,X.t=performance.now();return}X.o=G,X.st=2,g.push(X)}},E.n=0,x.push(E)}let b=(D,E,B)=>Math.hypot(Math.max(D.i*oe-E,0,E-D.i*oe-oe),Math.max(D.j*oe-B,0,B-D.j*oe-oe));function R(D,E,B,G,X){let $=[],h=Math.floor((D-B)/oe),Rt=Math.floor((D+B)/oe),tt=Math.floor((E-B)/oe),ut=Math.floor((E+B)/oe);for(let at=h;at<=Rt;at++)for(let bt=tt;bt<=ut;bt++){let yt=f(at,bt);if(!c.has(yt))continue;let zt=l.get(yt),ae=b({i:at,j:bt},D,E);ae>B||(zt||(zt={i:at,j:bt,k:yt,st:0,m:[]},l.set(yt,zt)),zt.st===0&&!(zt.bad>4&&performance.now()-zt.t<15e3)&&$.push([ae-.35*((at+.5)*oe-D)*G-.35*((bt+.5)*oe-E)*X,zt]))}$.sort((at,bt)=>at[0]-bt[0]);for(let[,at]of $){if(S>=p*2)break;let bt=x.reduce((yt,zt)=>zt.n<yt.n?zt:yt);bt.n++,S++,at.st=1,bt.postMessage({i:at.i,j:at.j,url:new URL(t(at.k),document.baseURI).href})}for(let at of l.values())b(at,D,E)>B+420&&y(at);return $.length+S}function y(D){l.delete(D.k);let E=g.indexOf(D);E>=0&&g.splice(E,1);for(let B of D.m)i.remove(B),v.push(B);D.m=[],a(D,!1)}function I(D){for(let E=0;E<2&&v.length;E++){let B=v.pop();B.geometry.dispose(),B.isInstancedMesh&&B.dispose()}for(;D-- >0&&g.length;){let E=g[0];M(E)||(g.shift(),E.st=3,E.o=null,a(E,!0))}return g.length}let w=D=>new ni(new Z((D.i+.5)*oe,30,-(D.j+.5)*oe),oe*.86);function d(D,E,B,G){return E.matrixAutoUpdate=!1,E.geometry.boundingSphere=w(D),E.renderOrder=B,E.near=G,i.add(E),D.m.push(E),E}function M(D){let E=D.o,B=D.p=(D.p||0)+1;if(B===1)return Object.assign(D,{seg:E.seg,gs:E.gs,gi:E.gi,HT:E.HT,AG:E.AG,an:E.an,rd:E.rd,seen:new Int32Array(E.seg.length/5),nb:E.nb,ed:E.ed}),E.g.n&&d(D,new he(Pn(E.g),qd),-9.6),!0;if(B===2)return E.W.n&&d(D,new he(Pn(E.W),Wd),0),!0;if(B===3)return E.R.n&&d(D,new he(Pn(E.R),Kd),0),!0;if(B===4)return E.SH.n&&(D.sh=d(D,new he(Pn(E.SH),Do),-9)),E.pr&&d(D,new he(Pn(E.pr),_),0,700),!0;if(B===5){if(E.tm.length){let G=E.tm.length/16,X=new is(o.tree,_,G);X.instanceMatrix=new ns(E.tm,16);for(let $=0;$<G;$++)X.setColorAt($,Fv[E.tc[$]]);X.boundingSphere=w(D),d(D,X,0,620)}if(E.pm.length){let G=new is(o.pole,_,E.pm.length/16);G.instanceMatrix=new ns(E.pm,16),G.boundingSphere=w(D),d(D,G,0,260)}if(E.lp.length){let G=new We;G.setAttribute("position",uu(E.lp,3)),d(D,new eo(G,Zd),5,160)}return!0}return!1}function L(D,E,B,G){for(let X of l.values()){let $=Math.hypot(b(X,D,E),B);for(let h of X.m)h.visible=h===X.sh?G:!h.near||$<h.near}}let C=[];function z(D,E,B){C.length=0;let G=Math.floor((D-en+B)/oe),X=Math.floor((D+en-B)/oe),$=Math.floor((E-en+B)/oe),h=Math.floor((E+en-B)/oe);for(let Rt=G;Rt<=X;Rt++)for(let tt=$;tt<=h;tt++){let ut=l.get(f(Rt,tt));ut&&ut.HT&&C.push(ut)}return C}function U(D,E){let B=0,G=Math.floor((D-en)/oe),X=Math.floor((D+en)/oe),$=Math.floor((E-en)/oe),h=Math.floor((E+en)/oe);for(let Rt=G;Rt<=X;Rt++)for(let tt=$;tt<=h;tt++){let ut=l.get(f(Rt,tt));if(!ut||!ut.HT)continue;let at=Math.floor(D-Rt*oe+en),bt=Math.floor(E-tt*oe+en);if(at>=0&&bt>=0&&at<rc&&bt<rc){let yt=ut.HT[bt*rc+at];yt>B&&(B=yt)}}return B/10}let N=0;function F(D,E,B,G,X){N++;let $=Math.floor((D-en)/oe),h=Math.floor((B+en)/oe),Rt=Math.floor((E-en)/oe),tt=Math.floor((G+en)/oe);for(let ut=$;ut<=h;ut++)for(let at=Rt;at<=tt;at++){let bt=l.get(f(ut,at));if(!bt||!bt.seg)continue;let yt=ut*oe-en,zt=at*oe-en,ae=Math.floor((D-yt)/mn),Vt=Math.floor((B-yt)/mn),fe=Math.floor((E-zt)/mn),de=Math.floor((G-zt)/mn);for(let te=Math.max(0,ae);te<=Math.min(hs-1,Vt);te++)for(let Pe=Math.max(0,fe);Pe<=Math.min(hs-1,de);Pe++){let Ie=te*hs+Pe;for(let Xe=bt.gs[Ie];Xe<bt.gs[Ie+1];Xe++){let Le=bt.gi[Xe];bt.seen[Le]!==N&&(bt.seen[Le]=N,X(bt.seg,Le*5))}}}}function k(D,E){if(U(D,E)<=0&&U(D+1,E)<=0&&U(D-1,E)<=0&&U(D,E+1)<=0&&U(D,E-1)<=0)return!1;for(let B of z(D,E,0)){N++;let G=0,X=Zt(Math.floor((E-B.j*oe+en)/mn),0,hs-1),$=B.seg;for(let h=Zt(Math.floor((D-B.i*oe+en)/mn),0,hs-1);h<hs;h++){let Rt=h*hs+X;for(let tt=B.gs[Rt];tt<B.gs[Rt+1];tt++){let ut=B.gi[tt],at=ut*5;B.seen[ut]!==N&&(B.seen[ut]=N,$[at+1]>E!=$[at+3]>E&&D<$[at]+(E-$[at+1])/($[at+3]-$[at+1])*($[at+2]-$[at])&&G++)}}if(G&1)return!0}return!1}return{want:R,step:I,show:L,hAt:U,segsAt:F,inB:k,CK:l,at4:z,key:f,ready:(D,E)=>{let B=l.get(f(Math.floor(D/oe),Math.floor(E/oe)));return!c.has(f(Math.floor(D/oe),Math.floor(E/oe)))||!!(B&&B.st===3)},left:()=>S+g.length,loaded:()=>[...l.values()].filter(D=>D.st===3).length,end:()=>{x.forEach(D=>D.terminate()),URL.revokeObjectURL(u)}}}function sp(i,t){let e=us(i),n=0,s=0;for(let l=1;l<i.length;l++)for(let c=1;c<t.length;c++){let f=i[l-1],_=i[l],p=t[c-1],u=t[c],x=_[0]-f[0],S=_[1]-f[1],g=u[0]-p[0],v=u[1]-p[1],b=x*v-S*g;if(Math.abs(b)<1e-9)continue;let R=((p[0]-f[0])*v-(p[1]-f[1])*g)/b,y=((p[0]-f[0])*S-(p[1]-f[1])*x)/b;R<0||R>1||y<0||y>1||(n=e[l-1]+R*(e[l]-e[l-1]),s=(g*x+v*S)/(-g*S+v*x))}let r={p:i,L:e,s:n,k:s,H:6.1,R:132,TOP:13,W:10.2,SP:6.6,TH:1.25};r.z=l=>{let c=Math.abs(l-r.s);return c>=r.R?0:c<=r.TOP?r.H:r.H*(.5+.5*Math.cos(Math.PI*(c-r.TOP)/(r.R-r.TOP)))};let o=[];for(let l=1;l<i.length;l++)e[l]>n-r.R-60&&e[l-1]<n+r.R+60&&o.push(l);r.uv=(l,c)=>{let f=1e9,_=0,p=0;for(let u of o){let x=i[u-1],S=i[u][0]-x[0],g=i[u][1]-x[1],v=Math.hypot(S,g),b=Zt(((l-x[0])*S+(c-x[1])*g)/v/v,0,1),R=Math.hypot(x[0]+S*b-l,x[1]+g*b-c);R<f&&(f=R,_=e[u-1]+b*v,p=((c-x[1])*S-(l-x[0])*g)/v)}return[_,p]};let a=Ai(i,e,n);return r.c=[a[0],a[1]],r.in=(l,c)=>{if(Math.abs(l-r.c[0])>40||Math.abs(c-r.c[1])>r.R+6)return!1;let f=r.uv(l,c);return Math.abs(f[1])<r.W&&Math.abs(f[0]-r.s)<r.R},r.pt=(l,c)=>{let f=Ai(i,e,l-5),_=Ai(i,e,l+5),p=Ai(i,e,l),u=Math.hypot(_[0]-f[0],_[1]-f[1]);return[p[0]-(_[1]-f[1])/u*c,p[1]+(_[0]-f[0])/u*c]},r}function Ov(i,t,e,n,s){let r=new ai({position:3,normal:3,c:3,e:1}),o=new ai({position:3,c:3,t:1,sh:1}),a=je("#b9bab4"),l=je("#d3d5d1"),c=je("#8f9492"),f=je("#777c80"),_=je("#eceeec"),p=e.s-e.R,u=e.s+e.R,x=U=>.9*Math.min(1,.3+Math.min(U-p,u-U)/9),S=(U,N)=>[13.6,21].some(F=>n(U[0]-oc*(F-N),U[1]-ac*(F-N)))?1:0,g=[],v=Math.round((u-p)/3);for(let U=0;U<=v;U++)g.push(p+(u-p)*U/v);let b=30,R=e.W-.3,y=null;for(let U of g){let N=[];for(let F=0;F<=b;F++){let k=e.pt(U,-R+2*R*F/b),D=e.z(U);N.push(o.v({position:[k[0],D,-k[1]],c:f,t:1,sh:S(k,D)}))}if(y)for(let F=0;F<b;F++)o.quad(y[F],y[F+1],N[F+1],N[F]);y=N}let I=(U,N,F,k)=>{let D=null,E=Math.max(1,Math.ceil((N-U)/3));for(let B=0;B<=E;B++){let G=U+(N-U)*B/E,X=e.z(G)+.02,$=[-1,1].map(h=>{let Rt=e.pt(G,F+h*k/2);return o.v({position:[Rt[0],X,-Rt[1]],c:_,t:5,sh:S(Rt,X)})});D&&o.quad(D[0],D[1],$[1],$[0]),D=$}};for(let U of[1,-1]){I(p,u,U*(e.W-.8),.16),I(p,u,U*2.2,.16);for(let N=2+Math.floor(p/10)*10;N<u;N+=10)N>=p&&N+5<=u&&I(N,N+5,U*6.47,.14)}let w=new he(Pn(o.out()),Yd);w.matrixAutoUpdate=!1,w.renderOrder=-7,i.add(w);let d=(U,N,F,k)=>r.v({position:[U[0],N,-U[1]],normal:F,c:k,e:0}),M=(U,N,F,k,D,E,B,G)=>r.quad(d(U,F,B,G),d(N,k,B,G),d(N,E,B,G),d(U,D,B,G));for(let U of[1,-1]){let N=e.s+e.k*U*e.W,F=[N-e.SP,N+e.SP],k=g.concat(F).sort((D,E)=>D-E);for(let D=1;D<k.length;D++){let E=k[D-1],B=k[D];if(B-E<.01)continue;let G=e.pt(E,U*e.W),X=e.pt(B,U*e.W),$=e.pt(E,U*R),h=e.pt(B,U*R),Rt=e.z(E),tt=e.z(B),ut=(E+B)/2>F[0]&&(E+B)/2<F[1],at=Rt+x(E),bt=tt+x(B),yt=Math.hypot(X[0]-G[0],X[1]-G[1]),zt=-(X[1]-G[1])/yt*U,ae=(X[0]-G[0])/yt*U,Vt=[zt,0,-ae],fe=[-zt,0,ae];M(G,X,ut?Rt-e.TH:0,ut?tt-e.TH:0,Rt-.12,tt-.12,Vt,ut?c:a),M(G,X,Rt-.12,tt-.12,at,bt,Vt,l),M($,h,Rt,tt,at,bt,fe,l),r.quad(d($,at,[0,1,0],l),d(h,bt,[0,1,0],l),d(X,bt,[0,1,0],l),d(G,at,[0,1,0],l));let de=[e.pt(E,U*(e.W-.15)),e.pt(B,U*(e.W-.15))];s.push([de[0][0],de[0][1],de[1][0],de[1][1],ut?2:1]),U<0&&t.quad(...[[G,0],[X,0],[X,bt],[G,at]].map(te=>t.v({position:[te[0][0]+oc*te[1],0,-(te[0][1]+ac*te[1])]})))}for(let D of[p,u])M(e.pt(D,U*e.W),e.pt(D,U*R),0,0,x(D),x(D),[0,0,D===p?1:-1],je("#e6b93c"));for(let D of[-1,1]){let E=e.pt(N+D*e.SP,U*e.W),B=e.pt(e.s+e.k*U*24+D*e.SP,U*24),G=Math.hypot(B[0]-E[0],B[1]-E[1]),X=Math.atan2(B[1]-E[1],B[0]-E[0]);s.push([E[0],E[1],B[0],B[1],4]);for(let[$,h,Rt]of[[.35,.1,l],[.72,.1,l],[1.1,.16,je("#e6b93c")]])Tr(r,(E[0]+B[0])/2,(E[1]+B[1])/2,$,X,G,.07,h,Rt);for(let $=0;$<=6;$++)Tr(r,E[0]+(B[0]-E[0])*$/6,E[1]+(B[1]-E[1])*$/6,0,X,.1,.1,1.24,je("#9aa0a2"))}}let L=(U,N)=>e.pt(e.s+e.k*U*e.W+N*e.SP,U*e.W),C=e.H-e.TH;for(let U of[-1,1]){let N=L(1,U),F=L(-1,U);M(N,F,0,0,C,C,[0,0,U],je("#a5a7a2")),s.push([N[0],N[1],F[0],F[1],3])}r.quad(...[L(1,-1),L(-1,-1),L(-1,1),L(1,1)].map(U=>d(U,C,[0,-1,0],c)));let z=new he(Pn(r.out()),li());z.matrixAutoUpdate=!1,i.add(z)}var ip=i=>{let t=[],e=[0,0,0,0];for(let n=0;n+3<i.length;n+=4){for(let s=0;s<4;s++)e[s]+=i[n+s];t.push(e.map(s=>s/10))}return t};function rp(i,t){let e=t.dk.map((y,I)=>({p:ip(y),k:0,nm:t.dn[I][0],mm:t.dn[I][1]})),n={p:ip(t.mt),k:1,nm:2,mm:0};e.push(n);let s=16,r=new Map,o=(y,I)=>y*8192+I;e.forEach((y,I)=>{y.n=y.p.map((w,d)=>{let M=y.p[Math.max(0,d-1)],L=y.p[Math.min(y.p.length-1,d+1)],C=Math.hypot(L[0]-M[0],L[1]-M[1])||1;return[(L[0]-M[0])/C,(L[1]-M[1])/C]});for(let w=1;w<y.p.length;w++){let d=y.p[w-1],M=y.p[w],L=Math.max(d[3],M[3])+1.5;for(let C=Math.floor((Math.min(d[0],M[0])-L)/s);C<=Math.floor((Math.max(d[0],M[0])+L)/s);C++)for(let z=Math.floor((Math.min(d[1],M[1])-L)/s);z<=Math.floor((Math.max(d[1],M[1])+L)/s);z++){let U=o(C,z),N=r.get(U);N||r.set(U,N=[]),N.push([I,w])}}});function a(y,I){let w=r.get(o(Math.floor(y/s),Math.floor(I/s)));if(!w)return null;let d=new Map;for(let[M,L]of w){let C=e[M].p[L-1],z=e[M].p[L],U=z[0]-C[0],N=z[1]-C[1],F=U*U+N*N,k=Zt(((y-C[0])*U+(I-C[1])*N)/F,0,1),D=y-C[0]-U*k,E=I-C[1]-N*k,B=Math.hypot(D,E),G=C[3]+(z[3]-C[3])*k;if(B>G)continue;let X=d.get(M);(!X||B<Math.abs(X[1]))&&d.set(M,[C[2]+(z[2]-C[2])*k,U*E-N*D<0?-B:B,G,M,L,k])}return d.size?[...d.values()]:null}let l=(y,I,w,d)=>{let M=a(y,I);return!!M&&M.some(L=>L[3]!==d&&Math.abs(L[0]-w)<1.5&&Math.abs(L[1])<L[2]-.5)},c=(y,I,w,d)=>{let M=a(y,I);return!!M&&M.some(L=>L[3]!==d&&L[0]>w+2.5)},f=li(),_=.16,p=je("#b4b6b3"),u=je("#8f9492"),x=je("#c9cecd"),S=[je("#6b6f72"),je("#8b857c")],g=[je("#e9ebea"),je("#c3c8cb")],v=y=>y%25===0&&y;e.forEach((y,I)=>{let w=null,d=null,M=null,L=y.p.length,C=()=>{if(w&&w.n){let z=new he(Pn(w.out()),y.k?f:su);z.geometry.computeBoundingSphere(),z.matrixAutoUpdate=!1,i.add(z),y.m=y.m||[],y.m.push(z);let U=new he(Pn(d.out()),Do);U.geometry.computeBoundingSphere(),U.matrixAutoUpdate=!1,U.renderOrder=-9,U.sh=!0,i.add(U),(y.s=y.s||[]).push(U)}w=new ai({position:3,normal:3,c:3,e:1}),d=new ai({position:3}),M=null};C();for(let z=0;z<L;z++){let U=F=>{let k=y.p[z],[D,E]=y.n[z],B=-E,G=D,X=k[3],$=k[2],h=y.k?1.05:1.25,Rt=!y.k&&l(k[0]-B*X,k[1]-G*X,$,I),tt=!y.k&&l(k[0]+B*X,k[1]+G*X,$,I),ut=y.k?1.3:1.7,at=y.k||c(k[0],k[1],$,I)?0:1,bt=[[-X,$+(Rt?-.05:h),x],[-X,$-.1,x],[-X*.62,$-ut,u],[X*.62,$-ut,u],[X,$-.1,x],[X,$+(tt?-.05:h),x]],yt=[],zt=(ae,Vt,fe,de,te=0)=>yt.push(F.v({position:[k[0]+B*ae,Vt,-(k[1]+G*ae)],normal:fe,c:de,e:te}));for(let ae=0;ae+1<bt.length;ae++){let Vt=bt[ae],fe=bt[ae+1],de=fe[0]-Vt[0],te=fe[1]-Vt[1],Pe=Math.hypot(de,te)||1,Ie=[B*te/Pe,-de/Pe,-G*te/Pe],Xe=Vt[2]===fe[2]?Vt[2]:u;zt(Vt[0],Vt[1],Ie,Xe),zt(fe[0],fe[1],Ie,Xe)}zt(-X,$,[0,1,0],S[y.k],at),zt(X,$,[0,1,0],S[y.k],at);for(let ae of y.k?[-2.42,-1.35,1.35,2.42]:[-X+.55,X-.7,-_/2])zt(ae,$+.04,[0,1,0],g[y.k],at*2),zt(ae+.15,$+.04,[0,1,0],g[y.k],at*2);return yt},N=U(w);if(M){for(let B=0;B<N.length-(!y.k&&z%2?2:0);B+=2)w.quad(M[B],M[B+1],N[B+1],N[B]);let F=y.p[z-1],k=y.p[z],D=y.n[z-1],E=y.n[z];d.quad(...[[F[0]+D[1]*F[3],F[1]-D[0]*F[3],F[2]],[F[0]-D[1]*F[3],F[1]+D[0]*F[3],F[2]],[k[0]-E[1]*k[3],k[1]+E[0]*k[3],k[2]],[k[0]+E[1]*k[3],k[1]-E[0]*k[3],k[2]]].map(B=>d.v({position:[B[0]+oc*B[2],0,-(B[1]+ac*B[2])]})))}M=N,v(z)&&(C(),z<L-1&&(M=U(w)))}C()});let b={},R=[];for(let y of t.pi){let I=y[0]/10,w=y[1]/10,d=y[2]*Math.PI/180,M=y[4]/10,L=y[5]/10,C=y[6]/10,z=Math.floor(I/400)+","+Math.floor(w/400),U=b[z]||(b[z]=new ai({position:3,normal:3,c:3,e:1})),N=Math.cos(d),F=Math.sin(d),k=$=>[I-F*$,w+N*$],D=1.2,E=1.35,B=[I,w],G=($,h,Rt,tt,ut)=>{let at=k($);Tr(U,at[0],at[1],h,d,Rt,tt,ut,p)};if(y[3]===1){for(let $ of[-1,1])G($*2.7,0,1.15,1.15,L-1.9);G(0,L-2.3,1.4,7.4,1.05),D=.6,E=3.3}else if(y[3]===2){let $=y[7]/10;B=k($),G($,0,2.3,2.6,L-2.6),G(0,L-2.9,2.3,M,1.25),C-L>.6&&G(y[8]*M*.27,L-1.8,1.8,M*.3,C-L)}else{G(0,0,2.3,2.6,L-2.6);for(let $ of[L,C]){G(0,$-2.9,2.3,M*1.5,1.25);for(let h of[-1,1])G(h*(M*.75+.6),$-2.9,2.1,M*.55,1.25)}for(let $ of[-1,1])G($*(M+.9),L-2.9,1.7,1.2,C-L+1.25)}let X=[[-D,-E],[D,-E],[D,E],[-D,E]].map($=>[B[0]+N*$[0]-F*$[1],B[1]+F*$[0]+N*$[1]]);for(let $=0;$<4;$++)R.push([...X[$],...X[($+1)%4],0])}for(let y in b){let I=new he(Pn(b[y].out()),f);I.geometry.computeBoundingSphere(),I.matrixAutoUpdate=!1,i.add(I)}{let y=new ai({position:3,normal:3,c:3,e:1}),I=je("#dfe3e2");for(let w of t.tg||[]){let d=w[0]/10,M=w[1]/10,L=d-1.1,C=Wi(w,2),z=C.length,U=(E,B,G,X=0)=>y.v({position:[E[0],B,-E[1]],normal:G,c:I,e:X}),N=0,F=0,k=0;for(let E=0;E<z;E++){let B=C[(E+1)%z];N+=C[E][0]*B[1]-B[0]*C[E][1],F+=C[E][0]/z,k+=C[E][1]/z}let D=N>0?1:-1;for(let E=0;E<z;E++){let B=C[E],G=C[(E+1)%z],X=Math.hypot(G[0]-B[0],G[1]-B[1])||1,$=[(G[1]-B[1])/X*D,0,(G[0]-B[0])/X*D];y.quad(U(B,L,$),U(G,L,$),U(G,d,$),U(B,d,$)),X>4&&Tr(y,B[0]+(F-B[0])*.1,B[1]+(k-B[1])*.1,M,0,.45,.45,L-M,p)}for(let[E,B,G]of[[d,1,1],[L,-1,0]]){let X=U([F,k],E,[0,B,0],G);for(let $=0;$<z;$++){let h=U(C[$],E,[0,B,0],G),Rt=U(C[($+1)%z],E,[0,B,0],G);y.quad(X,h,Rt,Rt)}}}if(y.n){let w=new he(Pn(y.out()),su);w.geometry.computeBoundingSphere(),w.matrixAutoUpdate=!1,i.add(w)}}return{D:e,MT:n,find:a,segs:R,over:(y,I)=>!!a(y,I),shadow(y){for(let I of e)for(let w of I.s||[])w.visible=y}}}function op(i,t,e,n){let s=new ai({position:3});Ov(i,s,t,e.over,n);let r=new he(Pn(s.out()),Do);return r.geometry.computeBoundingSphere(),r.matrixAutoUpdate=!1,r.renderOrder=-9,i.add(r),r}function ap(i){let t=new Float32Array(i.length*5),e=new Map,n=new Int32Array(i.length),s=0;return i.forEach((r,o)=>{t.set([r[0],r[1],r[2],r[3],r[4]||0],o*5);for(let a=Math.floor(Math.min(r[0],r[2])/mn);a<=Math.floor(Math.max(r[0],r[2])/mn);a++)for(let l=Math.floor(Math.min(r[1],r[3])/mn);l<=Math.floor(Math.max(r[1],r[3])/mn);l++){let c=a*8192+l,f=e.get(c);f||e.set(c,f=[]),f.push(o)}}),(r,o,a,l,c)=>{s++;for(let f=Math.floor(r/mn);f<=Math.floor(a/mn);f++)for(let _=Math.floor(o/mn);_<=Math.floor(l/mn);_++){let p=e.get(f*8192+_);if(p)for(let u of p)n[u]!==s&&(n[u]=s,c(t,u*5))}}}function fu(i,t){let e=us(i),n=e[e.length-1],s=60,r=new Map;for(let a=1;a<i.length;a++){let l=i[a-1],c=i[a];for(let f=Math.floor((Math.min(l[0],c[0])-40)/s);f<=Math.floor((Math.max(l[0],c[0])+40)/s);f++)for(let _=Math.floor((Math.min(l[1],c[1])-40)/s);_<=Math.floor((Math.max(l[1],c[1])+40)/s);_++){let p=f*8192+_,u=r.get(p);u||r.set(p,u=[]),u.push(a)}}return{p:i,L:e,T:n,near:(a,l,c)=>{let f=999,_=0,p=c?i.map((u,x)=>x).slice(1):r.get(Math.floor(a/s)*8192+Math.floor(l/s));if(p)for(let u of p){let x=i[u-1],S=i[u][0]-x[0],g=i[u][1]-x[1],v=S*S+g*g,b=Zt(((a-x[0])*S+(l-x[1])*g)/v,0,1),R=Math.hypot(x[0]+S*b-a,x[1]+g*b-l);R<f&&(f=R,_=e[u-1]+Math.sqrt(v)*b)}return[_,f]},z:t||(()=>0),at:a=>Ai(i,e,a)}}var Ei=new Un;function du(i,t,e){let s=e.nc,r=s*20,o=[],a=(()=>{let _=[ue(new we(19.3,2.35,2.8).translate(0,2.35,0),"#d5dadc"),ue(new we(19.3,.35,2.4).translate(0,3.7,0),"#aab1b4"),ue(new we(18.6,.55,2.2).translate(0,.85,0),"#4a4f53"),ue(new we(19.34,.16,2.84).translate(0,1.72,0),e.c)];for(let p=0;p<4;p++)for(let u of[1,-1])_.push(ue(new we(1.5,1.75,.04).translate(-7.2+p*4.8,2.2,u*1.41),"#b9c0c3")),_.push(ue(new we(1.1,.8,.05).translate(-7.2+p*4.8,2.6,u*1.42),"#34424b",.95));for(let p=0;p<3;p++)for(let u of[1,-1])_.push(ue(new we(2.6,.85,.05).translate(-4.8+p*4.8,2.6,u*1.41),"#34424b",.95));for(let p of[1,-1])_.push(ue(new we(.05,1,1.9).translate(p*9.66,2.75,0),"#263138",.5));return Zn(_)})(),l=li();for(let _ of[1,-1])for(let p=0;p<e.n;p++){let u=new is(a,l,s);u.frustumCulled=!1,u.visible=!1,i.add(u),o.push({dir:_,m:u,s:(p+(_>0?.35:.8))*t.T/e.n,v:14,wait:0,nx:null,lv:0})}let c=_=>{let p=null;for(let u of e.st){let x=u+_.dir*r/2,S=(x-_.s)*_.dir;S>1&&(p===null||S<(p-_.s)*_.dir)&&(p=x)}return p===null?_.dir*1e9:p};function f(_,p,u){for(let x of o){x.nx===null&&(x.nx=c(x));let S=17,g=(x.nx-x.s)*x.dir;g<150&&(S=Math.max(1.2,Math.sqrt(2*.95*Math.max(0,g))),g<.8&&x.wait<=0&&(x.wait=13,x.nx=null)),x.wait>0&&(x.wait-=_,S=0,x.v=0,x.wait<=0&&(x.nx=c(x)));for(let I of o)if(I!==x&&I.dir===x.dir){let w=(I.s-x.s)*x.dir-r;w>-r&&w<140&&(S=Math.min(S,Math.max(0,(w-40)*.2)))}let v=u(t);if(v!==null){let I=(v-x.s)*x.dir;I>-2&&I<46&&(S=0,I<9&&(x.v=0))}x.v+=Zt(S-x.v,-3.2*_,.9*_),x.s+=x.v*x.dir*_,(x.dir>0?x.s>t.T+r:x.s<-r)&&(x.s=x.dir>0?0:t.T,x.nx=null);let b=t.at(Zt(x.s-x.dir*r/2,0,t.T)),R=Math.hypot(b[0]-p.x,b[1]-p.y)<1500;if(x.m.visible=R,!R)continue;let y=1.9*x.dir;for(let I=0;I<s;I++){let w=x.s-x.dir*(10+I*20);if(w<8||w>t.T-8)Ei.scale.setScalar(0),Ei.position.set(0,-50,0),Ei.rotation.set(0,0,0);else{let d=t.at(w+7),M=t.at(w-7),L=d[0]-d[3]*y,C=d[1]+d[2]*y,z=M[0]-M[3]*y,U=M[1]+M[2]*y,N=t.z(w+7),F=t.z(w-7);Ei.scale.setScalar(1),Ei.position.set((L+z)/2,(N+F)/2,-(C+U)/2),Ei.rotation.order="YZX",Ei.rotation.y=Math.atan2(C-U,L-z),Ei.rotation.z=Math.atan2(N-F,14)}Ei.updateMatrix(),x.m.setMatrixAt(I,Ei.matrix)}x.m.instanceMatrix.needsUpdate=!0}}return{list:o,run:f,LEN:r,tr:t}}function lp(i,t,e){let n=[];for(let _=0;_<8;_++)n.push(ue(new Cn(.075,.075,.4,6).translate(0,.2+_*.4,0),_%2?"#2b2b2b":"#f0c02c"));let s=Zn(n.concat([ue(new we(.1,.2,1.3).rotateX(.75).translate(0,3.1,0),"#f0c02c"),ue(new we(.1,.2,1.3).rotateX(-.75).translate(.02,3.1,0),"#2b2b2b"),ue(new we(.16,.34,1.1).translate(0,2.3,0),"#2b2b2b")])),r=li(),o=[0,1].map(()=>li());o.forEach(_=>{_.uniforms=Object.assign({},ve,{uBrake:{value:0}})});let a=new ai({position:3,normal:3,c:3,e:1}),l=t.map(_=>{let p=e.near(_[0]/10,_[1]/10),u=e.at(p[0]),x=[u[0],u[1]],S=_[2]/10,g=_[3]*Math.PI/180,v=Math.cos(g),b=Math.sin(g),R=[],y=new dn;Tr(a,x[0],x[1],0,Math.atan2(u[3],u[2]),S+1.2,7.2,.03,je("#7a7468"));for(let I of[1,-1]){let w=I*b,d=-I*v,M=x[0]+v*I*6.4+w*(S/2+.45),L=x[1]+b*I*6.4+d*(S/2+.45),C=new he(s,r);C.position.set(M,0,-L),C.rotation.y=Math.atan2(-I*b,-I*v),y.add(C);for(let U of[0,1]){let N=new he(ue(new ss(.15,8,6),"#e8231c",2),o[U]);N.position.set(-.12,2.3,U?.36:-.36),C.add(N)}let z=new he(Zn([0,1,2,3,4,5].map(U=>ue(new we(.09,.11,(S+.6)/6).translate(0,0,(S+.6)/6*(U+.5)),U%2?"#2b2b2b":"#f0c02c"))),r);z.position.set(0,.95,0),C.add(z),R.push(z),z.seg=[M,L,M-w*(S+.9),L-d*(S+.9),0]}return i.add(y),{q:x,s:p[0],arms:R,d:0,on:!1,g:y}}),c=new he(Pn(a.out()),r);c.matrixAutoUpdate=!1,i.add(c);function f(_,p,u,x){let S=!1;for(let v of l){v.g.visible=Math.abs(v.q[0]-u.x)+Math.abs(v.q[1]-u.y)<900,v.on=x.list.some(R=>{let y=(v.s-R.s)*R.dir,I=y+x.LEN;return y<(R.wait>2?0:130)&&I>-6&&!(R.wait>2&&y>0)}),v.d=Zt(v.d+(v.on?_/2.6:-_/2),0,1),S=S||v.on;let b=v.d*v.d*(3-2*v.d);v.arms.forEach(R=>{R.rotation.x=-(1-b)*1.45})}let g=Math.floor(p*2.2)%2;o[0].uniforms.uBrake.value=S&&g?1:0,o[1].uniforms.uBrake.value=S&&!g?1:0}return{C:l,run:f}}var uc=["#f26a1b","#f7b500","#8f3400","#7a5200"],Bv=i=>{let t=0,e=0,n=[];for(let s=0;s+1<i.length;s+=2)t+=i[s],e+=i[s+1],n.push([t,e]);return n},zv=(i,t)=>i.some(e=>e[0]<t[0]+t[2]&&t[0]<e[0]+e[2]&&e[1]<t[1]+t[3]&&t[1]<e[1]+e[3]);function cp(i,t,e){let n=t.filter(u=>u.k<2).map(u=>({n:u.n.replace("\u65B0\u5927\u5BAE\u30D0\u30A4\u30D1\u30B9","\u65B0\u5927\u5BAEBP"),no:u.no,k:u.k,p:u.p,id:u.n||u.no})),s=e.filter(u=>u.mm).map(u=>u.p.filter((x,S)=>S%3===0||S===u.p.length-1)),r=i.t.map(u=>({n:u[0],c:u[1],sub:u[2],ps:u[3].map(x=>({p:Bv(x[0]),sh:x[1]?[...x[1]].map(g=>g/9):null,ug:x[2]?[...x[2]].map(Number):null}))})),o=i.s.map(u=>({n:u[0],v:u[1]})),a=new Map,l=new Map,c=0,f=(u,x,S)=>{if(!u.o||u.ok!==x){u.ok=x;let g=u.n==="\u526F\u90FD\u5FC3\u7DDA"?-1:1;u.o=u.ps.map(v=>{if(!v.sh)return v.p;let b=Lo(v.p,g*S/x);return v.p.map((R,y)=>[R[0]+(b[y][0]-R[0])*v.sh[y],R[1]+(b[y][1]-R[1])*v.sh[y]])})}return u.o};function _(u,x,S,g){let v=S>=200,b=(v?1:.8)*(g>.17?1.35:g<.08?.8:1),R=C=>(C-x.x)*g,y=C=>(x.y-C)*g,I=S/2+12,w=[5.4*b,4.4*b],d=3*b,M=I/g+40;c=g;let L=(C,z,U,N,F)=>{u.beginPath();let k=!1;for(let D=1;D<C.length;D++){let E=C[D-1],B=C[D];if(F&&!F(D)||Math.min(E[0],B[0])>x.x+M||Math.max(E[0],B[0])<x.x-M||Math.min(E[1],B[1])>x.y+M||Math.max(E[1],B[1])<x.y-M){k=!1;continue}k||(u.moveTo(R(E[0]),y(E[1])),k=!0),u.lineTo(R(B[0]),y(B[1]))}u.lineWidth=z,u.strokeStyle=U,u.setLineDash(N||[]),u.stroke()};u.save(),u.lineCap="round",u.lineJoin="round",u.beginPath(),u.arc(0,0,I,0,6.2832),u.clip();for(let C of n)L(C.p,w[C.k]+2.4,"rgba(255,255,255,.95)");for(let C of[1,0])for(let z of n)z.k===C&&L(z.p,w[C],uc[C]);for(let C of s)L(C,1.7*b,"#0b7a4b");u.lineCap="butt";for(let C of r)f(C,g,(w[0]+d)/2+1.2).forEach((z,U)=>{let N=C.ps[U].ug;L(z,d+2.2,"#fff"),N?(L(z,d,C.c,[6*b,2.6*b],F=>N[F]),L(z,d,C.c,null,F=>!N[F])):L(z,d,C.c)});u.setLineDash([]),u.restore();{let C=i.wp;u.save(),u.beginPath(),u.arc(0,0,I,0,6.2832),u.clip(),L(C,2.2*b,"rgba(20,82,58,.8)",[7*b,4*b]),u.restore(),u.setLineDash([])}}function p(u,x,S,g,v){let b=S>=200,R=S/2,y=F=>(F-x.x)*g,I=F=>(x.y-F)*g,w=b?12:10.5,d=R/g,M=(F,k,D,E)=>{if(Math.hypot(Math.abs(F)+D,Math.abs(k)+E)>R-2)return null;let B=[F-D,k-E,D*2,E*2];return zv(v,B)?null:B},L=(F,k,D,E,B)=>{let G=a.get(F),X=G&&M(y(G[0]),I(G[1]),D,E);if(!X){G=null;let $=1e9;for(let h of k){if(Math.abs(h[0]-x.x)>d||Math.abs(h[1]-x.y)>d)continue;let Rt=y(h[0]),tt=I(h[1]),ut=Math.abs(Math.hypot(Rt,tt)-B*R);if(ut<$){let at=M(Rt,tt,D,E);at&&($=ut,G=h,X=at)}}G?a.set(F,G):a.delete(F)}return X?(v.push(X),[X[0]+D,X[1]+E]):null},C=(F,k,D,E,B)=>{u.font="700 "+B+'px "Noto Sans JP","Hiragino Sans",sans-serif',u.textAlign="center",u.textBaseline="middle",u.lineJoin="round",u.lineWidth=3.4,u.strokeStyle="#fff",u.strokeText(F,k,D+.5),u.fillStyle=E,u.fillText(F,k,D+.5)},z=(F,k)=>{let D=l.get(F);return D||(D=[].concat(...k.map(E=>fs(E,30))),l.set(F,D)),D},U=F=>[...F].reduce((k,D)=>k+(D.charCodeAt(0)<256?.62:1),0),N=[];for(let F of o){let k=0,D=0;if(!(Math.abs(F.v[0][1]-x.x)>d||Math.abs(F.v[0][2]-x.y)>d)){for(let E of F.v){let B=r[E[0]],G=y(E[1]),X=I(E[2]),$=1e9;if(B.sub&&B.o)for(let h of B.o)for(let Rt=1;Rt<h.length;Rt++){let tt=h[Rt-1],ut=h[Rt][0]-tt[0],at=h[Rt][1]-tt[1],bt=Math.max(0,Math.min(1,((E[1]-tt[0])*ut+(E[2]-tt[1])*at)/(ut*ut+at*at||1))),yt=tt[0]+ut*bt,zt=tt[1]+at*bt,ae=Math.hypot(yt-E[1],zt-E[2]);ae<$&&($=ae,G=y(yt),X=I(zt))}k+=G/F.v.length,D+=X/F.v.length}Math.hypot(k,D)<R-5&&(N.push([F,k,D]),v.push([k-4,D-4,8,8]))}}n.forEach(F=>{if(F.n){let k=L("r"+F.id,z("r"+F.id,[F.p]),U(F.n)*w/2+2,w/2+1,.62);k&&C(F.n,k[0],k[1],uc[2+F.k],w)}}),r.forEach(F=>{let k=L("t"+F.n,F.pk===c?F.pt:(F.pk=c,F.pt=[].concat(...(F.o||[]).map(D=>fs(D,30)))),U(F.n)*w/2+2,w/2+1,.6);k&&C(F.n,k[0],k[1],F.c,w)}),n.forEach(F=>{if(!/^\d+$/.test(F.no))return;let k=b?9:7.5,D=L("n"+F.id,z("r"+F.id,[F.p]),k,k*.92,.4);D&&kv(u,D[0],D[1],k,F.no)});for(let[F,k,D]of N){let E=r[F.v[0][0]];u.beginPath(),u.arc(k,D,b?3.7:3,0,6.2832),u.fillStyle="#fff",u.fill(),u.lineWidth=b?2.2:1.8,u.strokeStyle=E.c,u.stroke()}if(b)for(let[F,k,D]of N){let B=F.n.length*11/2+1;for(let[G,X]of[[B+6,0],[-B-6,0],[0,-12],[0,12]]){let $=M(k+G,D+X,B,6);if($){v.push($),C(F.n,k+G,D+X,"#1c342c",11);break}}}}return{lines:_,names:p}}function kv(i,t,e,n,s){i.beginPath(),i.moveTo(t-n*.62,e-n*.86),i.quadraticCurveTo(t,e-n*1.02,t+n*.62,e-n*.86),i.quadraticCurveTo(t+n*1.1,e-n*.72,t+n*.9,e-n*.2),i.quadraticCurveTo(t+n*.6,e+n*.62,t+n*.22,e+n*.86),i.quadraticCurveTo(t,e+n,t-n*.22,e+n*.86),i.quadraticCurveTo(t-n*.6,e+n*.62,t-n*.9,e-n*.2),i.quadraticCurveTo(t-n*1.1,e-n*.72,t-n*.62,e-n*.86),i.closePath(),i.lineWidth=2.6,i.lineJoin="round",i.strokeStyle="#fff",i.stroke(),i.fillStyle="#1f4f9e",i.fill(),i.font="700 "+(n*(s.length>2?.86:1.06)).toFixed(1)+"px Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",i.fillText(s,t,e-n*.12)}function hp(i,t,e,n,s,r,o,a){let c={},f=new me,_=[],p=.35,u=d=>{f.set(d),f.r+f.g+f.b<1.1&&f.offsetHSL(0,0,.18)},x=(d,M)=>{let L=Math.floor(d[0][0]/600)+","+Math.floor(d[0][1]/600),C=c[L]||(c[L]={P:[],C:[],A:[],S:[]}),z=d[0][2]===void 0&&d.some(U=>a(U[0],U[1]))?0:1;for(let U of[0,1,2,0,2,3]){let N=d[U];C.P.push(N[0],(N[2]===void 0?o(N[0],N[1]):N[2])+p,-N[1]),C.C.push(f.r,f.g,f.b),C.A.push(M),C.S.push(z)}},S=(d,M,L,C,z,U,N)=>{let F=Lo(d,M),k=Lo(d,L);for(let D=1;D<d.length;D++){if(z&&d[D][2]%(z+U)>z)continue;let E=N?[N[D-1],N[D]]:[void 0,void 0];x([[F[D-1][0],F[D-1][1],E[0]],[k[D-1][0],k[D-1][1],E[0]],[k[D][0],k[D][1],E[1]],[F[D][0],F[D][1],E[1]]],C)}},g=(d,M,L,C,z,U)=>_.push({n:d,sub:M,c:L,ink:C,p:fs(z,24).map(N=>[N[0],N[1],U===void 0?o(N[0],N[1]):U])});for(let d of t){if(d.k>1)continue;let M=fs(d.p,9),L=d.h;f.set(uc[d.k]),S(M,-L,L,.34),S(M,L-1.5,L+.5,.96),S(M,-L-.5,-L+1.5,.96),d.n&&g(d.n,d.no?"\u56FD\u9053"+d.no+"\u53F7":"",uc[d.k],d.k?"#2b2000":"#fff",d.p)}let v=(d,M,L)=>{u(M),S(d,-4.4,4.4,.45,0,0,L),S(d,3.2,4.9,1,0,0,L),S(d,-4.9,-3.2,1,0,0,L)};v(fs(e,9),"#004098"),g("\u6771\u6B66\u6771\u4E0A\u7DDA","","#004098","#fff",e);for(let d of r)v(fs(d,9),"#00ac9b"),g("JR\u57FC\u4EAC\u7DDA","","#00907f","#fff",d);{let d=n.p.map((L,C)=>[L[0],L[1],C*8]),M=n.p.map(L=>L[2]+.05);v(d,"#0079c2",M),g("\u90FD\u55B6\u4E09\u7530\u7DDA","\u9AD8\u67B6","#0079c2","#fff",n.p,9)}for(let d of s){let M=fs(d.p,7.67);u(d.c),S(Lo(M,d.off),-2.1,2.1,1,15,8),(d.off<=0||!s.some(L=>L!==d&&L.off<0&&Io(L.p[L.p.length>>1],d.p)<60))&&g(d.off<0?"\u6709\u697D\u753A\u7DDA\u30FB\u526F\u90FD\u5FC3\u7DDA":d.n,"\u5730\u4E0B",d.c,"#fff",d.p)}let b={value:0},R=(d,M)=>new $e({uniforms:{uO:b,uK:{value:d},uS:{value:M===bs?1:0}},transparent:!0,depthWrite:!1,depthFunc:M,side:on,vertexShader:"attribute vec3 c; attribute float a; attribute float s; uniform float uS; varying vec3 vC; varying float vA; varying float vD; void main(){ vC=c; vA=a*mix(1.,s,uS); vec4 p=viewMatrix*vec4(position,1.); vD=length(p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform float uO; uniform float uK; varying vec3 vC; varying float vA; varying float vD; void main(){ gl_FragColor=vec4(vC, vA*uO*uK*(1.-smoothstep(560.,1050.,vD))); }"}),y=R(.24,bs),I=R(1,Qi),w=[];for(let d in c){let M=new We,L=c[d];M.setAttribute("position",new He(new Float32Array(L.P),3)),M.setAttribute("c",new He(new Float32Array(L.C),3)),M.setAttribute("a",new He(new Float32Array(L.A),1)),M.setAttribute("s",new He(new Float32Array(L.S),1)),M.computeBoundingSphere();for(let[C,z]of[[y,2.4],[I,2.6]]){let U=new he(M,C);U.renderOrder=z,U.matrixAutoUpdate=!1,U.visible=!1,i.add(U),w.push(U)}}return{names:_,set(d){b.value=d},get:()=>b.value,show(d,M){for(let L of w){let C=L.geometry.boundingSphere;L.visible=b.value>.01&&Math.hypot(C.center.x-d,-C.center.z-M)<C.radius+1100}}}}var pu=null;try{pu=window.parent!==window?window.parent.__itb3d:null}catch{pu=null}var cn=window.__d3||pu||{},up=cn.url||(i=>"3d/"+i);Me.enabled=!1;var Jt=i=>document.querySelector(i),mu=i=>{let t=Jt("#load");t.hidden=!1,t.querySelector("p").textContent=i,t.classList.add("ng")},Gv=()=>{cn.close?cn.close(null):history.back()};Jt("#lx").addEventListener("click",Gv);fetch(up("base.json")).then(i=>{if(!i.ok)throw new Error("base "+i.status);return i.json()}).then(Vv).catch(i=>{console.error(i),mu("3D\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u306E\u72B6\u614B\u3092\u78BA\u304B\u3081\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")});function Vv(i){let t=cn.touch!==void 0?cn.touch:matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches;document.documentElement.classList.toggle("touch",t);let e;try{e=new ec({canvas:Jt("#gl"),antialias:!0,stencil:!0,powerPreference:"high-performance"})}catch(m){throw mu("\u304A\u4F7F\u3044\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u30013D\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3002"),m}e.outputColorSpace=As,e.autoClear=!0;let n=Math.min(window.devicePixelRatio||1,2),s=n,r=new Ts,o=new Tn(60,1,.5,4200);function a(){let m=cn.inset&&cn.inset();m&&["t","rr","b","l"].forEach((P,V)=>document.documentElement.style.setProperty("--"+P,"max(env(safe-area-inset-"+["top","right","bottom","left"][V]+", 0px), "+(m[V]||0)+"px)"))}function l(){a();let m=innerWidth,P=innerHeight;document.documentElement.classList.toggle("sm",m<900||P<480),e.setPixelRatio(s),e.setSize(m,P,!1),o.aspect=m/P,o.fov=m<P?72:56,o.updateProjectionMatrix()}let c=!1;addEventListener("resize",()=>{c=!0}),l();let f=new he(new ss(500,24,12),Jd);f.frustumCulled=!1,f.renderOrder=-20,r.add(f);let _=new he(new zi(9e3,9e3).rotateX(-Math.PI/2),Xd);_.frustumCulled=!1,_.renderOrder=-10,r.add(_);let p=i.main.map((m,P)=>{let V=Wi(m,7);return{n:m[0],no:m[1],k:m[2],f:m[3]/10,h:m[4]/10,md:m[6],lanes:m[5],p:V,bb:lc(V),L:us(V),un:i.un.filter(W=>W[0]===P).map(W=>[W[1],W[2]])}}),u=Wi(i.tj,0),x=fu(u),S=p.findIndex(m=>m.n==="\u5C71\u624B\u901A\u308A"),g=sp(p[S].p,u),v=rp(r,i),b=(()=>{let m=v.MT,P=m.p.map(W=>[W[0],W[1]]),V=us(P);return fu(P,W=>{let Y=Zt(Math.floor(W/8),0,m.p.length-2),Q=Zt((W-V[Y])/(V[Y+1]-V[Y]||1),0,1);return m.p[Y][2]+(m.p[Y+1][2]-m.p[Y][2])*Q})})(),R=v.segs.slice(),y=op(r,g,v,R),I=ap(R),w=lp(r,i.x,x),d=w.C;{let m=0,P=0;i.wp=[];for(let V=0;V<i.ward.length;V+=2)m+=i.ward[V],P+=i.ward[V+1],i.wp.push([m,P])}let M=(m,P)=>g.in(m,P)?g.z(g.uv(m,P)[0]):0,L=hp(r,p,u,v.MT,i.ug.map(m=>({n:m[0],c:m[1],off:m[2],p:Wi(m,3)})),i.se.map(m=>Wi(m,0)),M,v.over),C=!0,z=i.lm,U=new Map,N=np(r,m=>up("w/"+m+".json"),i,p.map(m=>({p:m.p,f:m.f,h:m.h,n:m.lanes,md:m.md,un:m.un})),[u],{m:S,s:g.s,R:g.R},{tree:$d(),pole:jd()},(m,P)=>{if(!P){for(let W of U.get(m.k)||[])r.remove(W),W.geometry.dispose();U.delete(m.k);return}let V=[];for(let[,W,Y]of m.ed||[]){let Q=[],ft=Y.length,gt=0;for(let j=0;j<ft;j++){let J=Y[(j+1)%ft];gt+=Y[j][0]*J[1]-J[0]*Y[j][1]}let mt=gt>0?1:-1;for(let j=0;j<ft;j++){let J=Y[j],pt=Y[(j+1)%ft],Dt=Math.hypot(pt[0]-J[0],pt[1]-J[1])||1,Wt=-(pt[1]-J[1])/Dt*mt*1.5,se=(pt[0]-J[0])/Dt*mt*1.5,Bt=(pt[0]-J[0])/Dt*.3,qt=(pt[1]-J[1])/Dt*.3,Ut=[[J[0]-Bt,J[1]-qt],[pt[0]+Bt,pt[1]+qt],[pt[0]+Bt+Wt,pt[1]+qt+se],[J[0]-Bt+Wt,J[1]-qt+se]].map($t=>[$t[0],W,-$t[1]]);Q.push(...Ut[0],...Ut[1],...Ut[2],...Ut[0],...Ut[2],...Ut[3])}let Mt=new We;Mt.setAttribute("position",new He(new Float32Array(Q),3));let it=new he(Mt,F);it.matrixAutoUpdate=!1,it.renderOrder=2,r.add(it),V.push(it)}V.length&&U.set(m.k,V)}),F=new ii({color:16763176,side:2}),k=i.wp;function D(m,P){let V=!1,W=1e9,Y=0,Q=0;for(let ft=0,gt=k.length-1;ft<k.length;gt=ft++){let mt=k[ft],Mt=k[gt];mt[1]>P!=Mt[1]>P&&m<(Mt[0]-mt[0])*(P-mt[1])/(Mt[1]-mt[1])+mt[0]&&(V=!V);let it=Mt[0]-mt[0],j=Mt[1]-mt[1],J=Zt(((m-mt[0])*it+(P-mt[1])*j)/(it*it+j*j||1),0,1),pt=mt[0]+it*J,Dt=mt[1]+j*J,Wt=Math.hypot(m-pt,P-Dt);Wt<W&&(W=Wt,Y=pt,Q=Dt)}return V||W<=200?null:[Y+(m-Y)/W*199.5,Q+(P-Q)/W*199.5]}let E=[0,0,0,0,0];function B(m,P,V,W){let Y=(Q,ft)=>{E[0]=Q[ft],E[1]=Q[ft+1],E[2]=Q[ft+2],E[3]=Q[ft+3],E[4]=Q[ft+4],W(E)};N.segsAt(m-V,P-V,m+V,P+V,Y),I(m-V,P-V,m+V,P+V,Y)}function G(m,P,V,W){let Y=V-m,Q=W-P,ft=Math.hypot(Y,Q)||1,gt=Math.max(1,Math.ceil(ft/20)),mt=1,Mt=(it,j)=>{let J=it[j+4];if(J&&(h.lv||J===2||J===4))return;let pt=it[j+2]-it[j],Dt=it[j+3]-it[j+1],Wt=Y*Dt-Q*pt;if(Math.abs(Wt)<1e-9)return;let se=((it[j]-m)*Dt-(it[j+1]-P)*pt)/Wt,Bt=((it[j]-m)*Q-(it[j+1]-P)*Y)/Wt;se>0&&se<mt&&Bt>=0&&Bt<=1&&(mt=se)};for(let it=0;it<gt;it++){let j=m+Y*it/gt,J=P+Q*it/gt,pt=m+Y*(it+1)/gt,Dt=P+Q*(it+1)/gt,Wt=[Math.min(j,pt)-.1,Math.min(J,Dt)-.1,Math.max(j,pt)+.1,Math.max(J,Dt)+.1];if(N.segsAt(Wt[0],Wt[1],Wt[2],Wt[3],Mt),I(Wt[0],Wt[1],Wt[2],Wt[3],Mt),mt<(it+1)/gt)break}return mt}function X(m,P,V){let W=N.hAt(m,P),Y=v.find(m,P);if(Y)for(let Q of Y){let ft=Q[0]+(Q[2]-Math.abs(Q[1])<.9&&!Y.some(gt=>gt!==Q&&Math.abs(gt[0]-Q[0])<1.5&&gt[2]-Math.abs(gt[1])>=.9)?v.D[Q[3]].k?1.05:1.25:.02);ft>W&&V>ft-3&&(W=ft)}if(W<7&&g.in(m,P)){let Q=g.z(g.uv(m,P)[0]);V>Q-2&&(W=Math.max(W,Q))}return W}function $(m,P,V,W=999){let Y=X(m,P,W);for(let Q=0;Q<8;Q++)Y=Math.max(Y,X(m+Math.cos(Q*Hi/8)*V,P+Math.sin(Q*Hi/8)*V,W));return Y}let h={x:0,y:0,a:0,v:0,s:0,h:70,vh:0,w:0,hit:0,auto:0,g:0,rot:1,mode:0,roof:!1,st:0,lv:0,z:0,pz:0,inn:!1,tm:9},Rt=.42,tt=new dn,ut=new dn;tt.add(ut),tt.scale.setScalar(Rt),r.add(tt);let at=new dn,bt=[];at.rotation.order="YZX",at.visible=!1,r.add(at);function yt(m){if(Math.abs(h.x-g.c[0])>40||Math.abs(h.y-g.c[1])>g.R+8){h.lv=h.z=h.pz=0,h.inn=!1;return}let P=g.uv(h.x,h.y),V=Math.abs(P[1])<g.W&&Math.abs(P[0]-g.s)<g.R;if(V?(m||!h.inn)&&(h.lv=m||Math.abs(P[0]-g.s-g.k*P[1])>g.SP?1:0):h.lv=0,h.inn=V,h.lv){let W=Ai(g.p,g.L,P[0]),Y=(g.z(P[0]+1)-g.z(P[0]-1))/2;h.z=g.z(P[0]),h.pz=Math.atan(Y*(Math.cos(h.a)*W[2]+Math.sin(h.a)*W[3]))}else h.z=h.pz=0}let zt=(m,P)=>h.lv?g.z(g.uv(m,P)[0]):0;(function(){let m="#d9482b",P="#23282c",V="#2f3d47",W=[],Y=(mt,Mt,it,j,J)=>{let pt=new We,Dt=[],Wt=mt.length,se=(Bt,qt)=>{let Ut=mt[Bt%Wt];return[Ut[0],Ut[1],qt*(Ut[2]===void 0?Mt:Ut[2])]};for(let Bt=0;Bt<Wt;Bt++){let qt=se(Bt,1),Ut=se(Bt+1,1),$t=se(Bt+1,-1),tn=se(Bt,-1);Dt.push(...qt,...tn,...$t,...qt,...$t,...Ut)}for(let Bt of[1,-1])for(let qt=1;qt+1<Wt;qt++){let Ut=[se(0,Bt),se(qt,Bt),se(qt+1,Bt)];Bt<0&&Ut.reverse(),Dt.push(...Ut[0],...Ut[1],...Ut[2])}return pt.setAttribute("position",new He(new Float32Array(Dt),3)),pt.computeVertexNormals(),ue(Object.assign(pt),j,J)};W.push(Y([[1.86,.3,.74],[1.92,.52,.8],[1.84,.8,.8],[.98,.95,.8],[-1.62,.98,.8],[-1.8,.9,.8],[-1.86,.52,.8],[-1.8,.3,.76]],.8,.8,m)),W.push(Y([[1.02,.94,.74],[.36,1.46,.62],[-1.3,1.5,.62],[-1.66,.96,.74]],.7,.6,V)),W.push(Y([[.34,1.45,.64],[.26,1.545,.6],[-1.22,1.58,.6],[-1.36,1.49,.64]],.6,.6,"#f4f1ea"));for(let mt of[1,-1])W.push(ue(new we(.07,.52,.05).rotateZ(-.05).translate(-.42,1.2,mt*.7).rotateX(0),"#f4f1ea")),W.push(ue(new we(.13,.12,.16).translate(.74,1.02,mt*.86),m));W.push(ue(new we(3.3,.12,1.5).translate(0,.27,0),P)),W.push(ue(new we(.06,.16,.9).translate(1.9,.47,0),P));for(let mt of[1,-1])W.push(ue(new we(.1,.15,.34).translate(1.86,.68,mt*.56),"#fff6dc",1)),W.push(ue(new we(.08,.2,.28).translate(-1.83,.76,mt*.6),"#e01b1b",2));W.push(ue(new we(.03,.17,.34).translate(-1.87,.52,0),"#f3c72f")),W.push(ue(new we(.03,.17,.34).translate(1.935,.34,0),"#f3c72f"));let Q=li({defines:{CAR:1}}),ft=new he(Zn(W),Q);at.add(ft);let gt=Zn([ue(new Cn(.31,.31,.21,16).rotateX(Math.PI/2),"#1d1f21"),ue(new Cn(.18,.18,.22,10).rotateX(Math.PI/2),"#c9ced1"),ue(new we(.05,.3,.225),"#8a9094")]);for(let[mt,Mt]of[[1.2,.72],[1.2,-.72],[-1.18,.72],[-1.18,-.72]]){let it=new dn,j=new he(gt,Q);it.position.set(mt,.31,Mt),it.add(j),at.add(it),bt.push([it,j,mt>0])}})();let ae=new dn,Vt=new dn,fe=new ii({color:1778214,transparent:!0,opacity:.16,depthWrite:!1,side:2});(function(){let m="#d9482b",P="#f4f1ea",V="#2a3034",W="#31434f",Y=[],Q=(it,j,J,pt,Dt,Wt,se,Bt)=>Y.push(ue(new ss(1,18,12).scale(pt,Dt,Wt).translate(it,j,J),se,Bt)),ft=(it,j,J,pt,Dt,Wt,se,Bt)=>Y.push(ue(new we(pt,Dt,Wt).translate(it,j,J),se,Bt));Q(.3,1.55,0,2.35,1.02,1,m),Q(.1,1.2,0,2.2,.72,.98,P),Q(1.35,1.72,0,1.32,.8,.9,W),Q(-.6,2.35,0,1.25,.42,.56,m),Y.push(ue(new Cn(.17,.4,4.6,12).rotateZ(Math.PI/2).translate(-4.1,1.9,0),m)),Y.push(ue(new Cn(.182,.215,.6,12).rotateZ(Math.PI/2).translate(-5.4,1.9,0),P));{let it=new Cs;it.moveTo(-6,1.75),it.lineTo(-6.75,3.15),it.lineTo(-7.2,3.15),it.lineTo(-6.75,1.75),it.lineTo(-6.95,1.05),it.lineTo(-6.6,1.05),it.closePath();for(let j of[-.05,.05]){let J=new dr(it).translate(0,0,j);Y.push(ue(J,m))}}ft(-5.3,1.95,0,.55,.06,1.9,P),ft(-.35,2.75,0,.16,.5,.16,V);for(let it of[.95,-.95])ft(.2,.06,it,3.9,.09,.09,V),ft(2.25,.16,it,.42,.09,.09,V),ft(1.1,.42,it*.85,.09,.75,.09,V),ft(-.8,.42,it*.85,.09,.75,.09,V),ft(-.05,1.62,it*1.02,.95,.62,.05,W);Q(-7.05,3.1,0,.1,.1,.1,"#e01b1b",1),Q(.6,.55,0,.12,.12,.12,"#fff6dc",1);let gt=li({defines:{CAR:1}});ut.add(new he(Zn(Y),gt));let mt=[];for(let it=0;it<3;it++)mt.push(ue(new we(4.9,.045,.27).translate(2.55,0,0).rotateY(it*Hi/3),"#33393d"));mt.push(ue(new Cn(.2,.24,.2,10),V)),ae.add(new he(Zn(mt),gt));let Mt=new he(new cr(5,40).rotateX(-Math.PI/2),fe);Mt.renderOrder=6,ae.add(Mt),ae.position.set(-.35,3.02,0),ut.add(ae),Vt.add(new he(Zn([ue(new we(1.5,.12,.03),"#33393d"),ue(new we(.12,1.5,.03),"#33393d")]),gt)),Vt.position.set(-6.85,2.45,.17),ut.add(Vt),ut.position.y=-.02})();for(let m of[tt,at])m.traverse(P=>{P.isMesh&&!P.material.transparent&&(P.material.transparent=!0,P.renderOrder=3)});let de=new he(new cr(1,28).rotateX(-Math.PI/2),new ii({color:660496,transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));de.renderOrder=4,r.add(de);let te=(m,P)=>i.s.filter(V=>V[1].some(W=>W[0]===P)).map(V=>{let W=V[1].find(Q=>Q[0]===P),Y=m.near(W[1],W[2],!0);return V[0]==="\u5927\u5C71"?d[0].s-112:Y[1]<60?Y[0]:null}).filter(V=>V!==null),Pe=du(r,x,{nc:10,c:"#3f7f8c",st:te(x,0),n:5}),Ie=du(r,b,{nc:8,c:"#0079c2",st:te(b,1),n:2}),Xe=(m,P)=>x.near(m,P),Le=()=>{let m=Xe(h.x,h.y);return m[1]<4.4&&h.h<5&&!h.lv?m[0]:null},In=()=>{let m=b.near(h.x,h.y);return m[1]<4.4&&Math.abs(h.h-b.z(m[0]))<3?m[0]:null};function nn(m){Pe.run(m,h,Le),Ie.run(m,h,In)}function gn(m,P){w.run(m,P,h,Pe)}let Ae={f:0,s:0,u:0},De={},K=400,xn=.35;function Ge(m){let P=v.D[m[3]].n[m[4]],V=Math.atan2(P[1],P[0]),W=Zt(m[1],-(m[2]-2.6),m[2]-2.6)-m[1],Y=Math.cos(V-h.a)<0?Math.PI:0;return{x:h.x-P[1]*W,y:h.y+P[0]*W,a:V+Y,ok:!0}}function Fe(m,P,V){let W=v.find(m,P),Y=null;if(W)for(let Q of W)Math.abs(Q[0]-V)<1.6&&(!Y||Q[2]-Math.abs(Q[1])>Y[2]-Math.abs(Y[1]))&&(Y=Q);return Y}let xt=null,qe=m=>{let P=Zt(m,0,1);return P*P*(3-2*P)};function ne(m){if(!xt){let W=N.hAt(h.x,h.y),Y=v.find(h.x,h.y),Q=Y?Y.filter(J=>J[0]>W&&J[0]<h.h+1).sort((J,pt)=>pt[0]-J[0])[0]:null,ft=Q&&Fe(h.x,h.y,Q[0]),gt=ft?Ge(ft):Lt(h.x,h.y,h.a,W>.5?150:25),mt=gt.ok?gt:h,Mt=Math.hypot(mt.x-h.x,mt.y-h.y),it=0;for(let J=0;J<=12;J++)it=Math.max(it,N.hAt(h.x+(mt.x-h.x)*J/12,h.y+(mt.y-h.y)*J/12));let j=g.in(mt.x,mt.y)?g.z(g.uv(mt.x,mt.y)[0]):0;xt={x0:h.x,y0:h.y,a0:h.a,h0:h.h,x:mt.x,y:mt.y,a:Math.atan2(Math.sin(mt.a-h.a),Math.cos(mt.a-h.a)),h:ft?X(mt.x,mt.y,ft[0]+1):gt.ok?j:X(h.x,h.y,h.h),m:!ft&&Mt>2&&it>.5?Math.min(h.h,it+2):null,k:0,T:Zt(.5+(h.h-h.g)*.0022+Mt*.004,.55,1.2)}}xt.k+=m/xt.T;let P=xt.k,V=qe(P/(xt.m===null?.8:.6));h.x=xt.x0+(xt.x-xt.x0)*V,h.y=xt.y0+(xt.y-xt.y0)*V,h.a=xt.a0+xt.a*V,h.v*=Math.exp(-m*8),h.s*=Math.exp(-m*8),h.vh=0,h.w=0,h.h=xt.m===null?xt.h0+(xt.h-xt.h0)*qe(P):P<.5?xt.h0+(xt.m-xt.h0)*qe(P/.5):xt.m+(xt.h-xt.m)*qe((P-.5)/.5),P>=1&&(h.h=xt.h,xt=null,ot())}function le(m){h.tm+=m,h.mode?Ct(m):O(m)}function O(m){let P=Ut=>De[Ut]?1:0,V=Zt(Ae.f+P("up")-P("dn"),-1,1),W=Zt(Ae.s+P("rt")-P("lf"),-1,1),Y=P("sr")-P("sl"),Q=Zt(Ae.u+P("hi")-P("lo"),-1,1);h.g=$(h.x,h.y,xn,h.h);let ft=h.h-h.g;if((Q<0&&h.auto!==1||Q>0&&h.auto!==2)&&(h.auto=0),h.auto===1){ne(m);return}xt=null,h.auto===2&&(Q=Zt((h.up-h.h)/9,.2,1),h.h>h.up-.6&&(h.auto=0));let gt=Zt(ft/3,.15,1),mt=(30+Math.min(h.h,300)*.22)*gt,Mt=(Ut,$t,tn,Kn)=>Ut+Zt($t-Ut,-Kn*m,tn*m),it=V>0?V*mt:V*13*gt,j=Y*13*gt,J=h.v>0&&V<=0&&V<0?30:13;h.v=Mt(h.v,it,h.v<0?18:14,J),h.s=Mt(h.s,j,12,12),h.w+=(-W*1.25/(1+Math.abs(h.v)*.012)-h.w)*Math.min(1,m*4.5),h.a+=h.w*m;{let Ut=Q>0?Q*(16+Math.min(h.h,200)*.05):Q*(14+ft*1.7);h.vh=Mt(h.vh,Ut,h.vh<0?160:34,120),h.h=h.vh<0?Math.max(h.g,h.h+h.vh*m):h.h+h.vh*m}if(h.h>K&&(h.h=K,h.vh=0),h.vh<=0&&h.h-h.g<.12&&h.auto!==2&&Q<0){ot();return}h.h<=h.g&&(h.h=Math.min(h.g,h.h+Math.max(0,-h.vh)*m+15*m),h.vh=Math.max(0,h.vh));let pt=Math.cos(h.a),Dt=Math.sin(h.a),Wt=(pt*h.v+Dt*h.s)*m,se=(Dt*h.v-pt*h.s)*m,Bt=(Ut,$t)=>$(Ut,$t,xn,h.h)<=h.h+.25;if(Bt(h.x+Wt,h.y+se))h.x+=Wt,h.y+=se;else{let Ut=Math.hypot(h.v,h.s);Ut>5&&(h.hit=Math.min(1,Ut/22)),Bt(h.x+Wt,h.y)?h.x+=Wt:Bt(h.x,h.y+se)&&(h.y+=se);let $t=Math.exp(-m*7);h.v*=$t,h.s*=$t,h.wall=performance.now()}let qt=D(h.x,h.y);qt&&(h.x=qt[0],h.y=qt[1],h.v*=1-3*m,h.s*=1-3*m,h.edge=!0)}let A=.45,nt=[1.12,0,-1.12];function vt(m,P,V){if(m[4]===2&&!h.lv||m[4]===3&&h.lv)return;let W=h.x+Math.cos(h.a)*nt[P],Y=h.y+Math.sin(h.a)*nt[P],Q=m[2]-m[0],ft=m[3]-m[1],gt=Zt(((W-m[0])*Q+(Y-m[1])*ft)/(Q*Q+ft*ft||1),0,1),mt=W-(m[0]+Q*gt),Mt=Y-(m[1]+ft*gt),it=Math.hypot(mt,Mt);it<A&&it>1e-4&&V(mt/it,Mt/it,A-it,P)}let dt=m=>m[4]===2&&!h.lv||m[4]===3&&h.lv;function wt(m,P){let V=!1,W=Math.hypot(P[0]-m[0],P[1]-m[1])/2+.1;return B((m[0]+P[0])/2,(m[1]+P[1])/2,W,Y=>{if(V||dt(Y))return;let Q=(mt,Mt,it,j)=>(Mt[0]-mt[0])*(j-mt[1])-(Mt[1]-mt[1])*(it-mt[0]),ft=[Y[0],Y[1]],gt=[Y[2],Y[3]];Q(m,P,Y[0],Y[1])*Q(m,P,Y[2],Y[3])<0&&Q(ft,gt,m[0],m[1])*Q(ft,gt,P[0],P[1])<0&&(V=!0)}),V}let Et=(m,P,V)=>[1.12,0,-1.12].map(W=>[m+Math.cos(V)*W,P+Math.sin(V)*W]),lt=(m,P)=>N.inB(m,P);function ct(){let m=(Y,Q)=>{let ft=Q[2]-Q[0],gt=Q[3]-Q[1],mt=Zt(((Y[0]-Q[0])*ft+(Y[1]-Q[1])*gt)/(ft*ft+gt*gt||1),0,1);return Math.hypot(Y[0]-Q[0]-ft*mt,Y[1]-Q[1]-gt*mt)},P=(Y,Q,ft)=>{let gt=Et(Y,Q,ft);if(wt(gt[0],gt[2]))return!1;let mt=9;return B(Y,Q,3.2,Mt=>{dt(Mt)||(mt=Math.min(mt,m(gt[0],Mt),m(gt[1],Mt),m(gt[2],Mt),m([Mt[0],Mt[1]],[...gt[0],...gt[2]]),m([Mt[2],Mt[3]],[...gt[0],...gt[2]])))}),mt>.8},V=lt(h.x,h.y);if(!V&&P(h.x,h.y,h.a))return;for(let Y=0;Y<13;Y+=.7)for(let Q=0;Q<(Y?18:1);Q++){let ft=h.x+Math.cos(Q*Hi/18)*Y,gt=h.y+Math.sin(Q*Hi/18)*Y;if(!(V?lt(ft,gt):Y&&wt([h.x,h.y],[ft,gt]))){for(let mt of[0,1,-1,2,-2,3,-3,4])if(P(ft,gt,h.a+mt*Math.PI/8)){h.x=ft,h.y=gt,h.a+=mt*Math.PI/8;return}}}let W=Lt(h.x,h.y,h.a);h.x=W.x,h.y=W.y,h.a=W.a}function Ct(m){if((De.hi||Ae.u>0)&&h.tm>.5){_t();return}let P=Math.max(Ae.f,De.up?1:0,0),V=Math.max(-Ae.f,De.dn?1:0,0),W=Zt(Ae.s+(De.rt?1:0)-(De.lf?1:0),-1,1);h.st+=(W-h.st)*Math.min(1,m*(Math.abs(W)<.05?9:6));let Y=0,Q=h.v;P&&(Y+=Q<-.2?9*P:5.2*P*(1-Math.pow(Math.max(0,Q)/17,2))),V&&(Y-=Q>.25?10.5*V:3*V*(Q>-4.4?1:0));let ft=(P||V&&Q<.25?.25:1.15)+.006*Q*Q,gt=Q+Y*m;h.v=Math.abs(gt)<ft*m&&!P&&!V?0:gt-Math.sign(gt)*ft*m;let mt=.6/(1+Math.pow(Math.abs(h.v)/8.2,2)*.95),Mt=h.st*mt,it=h.x,j=h.y,J=h.a;if(h.a-=h.v*Math.tan(Mt)/2.45*m,h.x+=Math.cos(h.a)*h.v*m,h.y+=Math.sin(h.a)*h.v*m,h.roof){let Bt=Math.cos(h.a),qt=Math.sin(h.a),Ut=($t,tn)=>Math.max(X($t+Bt*1.5,tn+qt*1.5,h.h),X($t-Bt*1.5,tn-qt*1.5,h.h),X($t,tn,h.h))>h.h+.6;if(Ut(h.x,h.y)&&!Ut(it,j)&&(Ut(h.x,j)?Ut(it,h.y)?(h.x=it,h.y=j):h.x=it:h.y=j,Math.abs(h.v)>4&&(h.hit=.4),h.v*=Math.exp(-m*9)),h.g=X(h.x,h.y,h.h),h.h>h.g+.02&&(h.vh-=16*m,h.h+=h.vh*m),h.h<=h.g+.02&&(h.vh<-5&&(h.hit=Math.min(1,-h.vh/20)),h.h=h.g,h.vh=0,h.g<7&&(h.g<.1||g.in(h.x,h.y))&&(h.roof=!1,yt(!0),h.h=h.z,ct(),yt(!0),h.h=h.z)),D(h.x,h.y)){let $t=D(it,j);h.x=$t?$t[0]:it,h.y=$t?$t[1]:j,h.v=0,h.edge=!0}h.pz=0;return}h.v-=9.8*Math.sin(h.pz)*m*.35,yt(),h.h=h.g=h.z;let pt=0,Dt=Math.cos(h.a),Wt=Math.sin(h.a),se=(Bt,qt,Ut,$t)=>{h.x+=Bt*Ut,h.y+=qt*Ut;let tn=Dt*qt-Wt*Bt;$t!==1&&(h.a+=Zt(tn*Ut*($t===0?1:-1)*.55,-.05,.05));let Kn=-(Bt*Dt+qt*Wt)*Math.sign(h.v||1);Kn>.15?(pt=Math.max(pt,Kn*Math.abs(h.v)),h.v*=1-Zt(Kn*Kn*1.15,0,.96)):h.v*=1-.5*m};for(let Bt=0;Bt<2;Bt++)for(let qt=0;qt<3;qt++)B(h.x,h.y,3.2,Ut=>vt(Ut,qt,se));if(Xe(h.x,h.y)[1]>5)for(let Bt of d)Bt.d>.6&&Math.abs(Bt.q[0]-h.x)+Math.abs(Bt.q[1]-h.y)<30&&Bt.arms.forEach(qt=>{for(let Ut=0;Ut<3;Ut++)vt(qt.seg,Ut,se)});for(let Bt of Pe.list){if(!Bt.m.visible||h.lv)continue;let qt=Xe(h.x,h.y);if(qt[1]>5)continue;let Ut=(Bt.s-qt[0])*Bt.dir;if(Ut>-1.5&&Ut<Pe.LEN+1.5){let $t=x.at(qt[0]),tn=1.9*Bt.dir,Kn=$t[0]-$t[3]*tn,Hs=$t[1]+$t[2]*tn,Yo=(h.x-Kn)*-$t[3]+(h.y-Hs)*$t[2];if(Math.abs(Yo)<3){let zu=Yo>=0?1:-1;h.x+=-$t[3]*zu*(3-Math.abs(Yo)),h.y+=$t[2]*zu*(3-Math.abs(Yo)),h.v*=.9}}}{let Bt=Et(it,j,J),qt=Et(h.x,h.y,h.a);(wt(qt[0],qt[2])||Bt.some((Ut,$t)=>wt(Ut,qt[$t])))&&(pt=Math.max(pt,Math.abs(h.v)),h.x=it,h.y=j,h.a=J,h.v*=-.15)}{let Bt=D(h.x,h.y);Bt&&(h.x=Bt[0],h.y=Bt[1],h.v*=.9,h.edge=!0)}pt>1.2&&(h.hit=Math.min(1,pt/9))}let Gt=null;function H(){h.tm=0,h.w=0,Gt=Nt?null:[o.position.clone(),Te.clone()]}function ot(){H(),h.mode=1,h.auto=0,xt=null,h.vh=0,h.s=0,h.st=0,h.v=Zt(h.v,-3,9),h.h=h.g=X(h.x,h.y,h.h+.5);{let m=Fe(h.x,h.y,h.h);if(m&&Math.abs(m[1])>m[2]-2.4){let P=v.D[m[3]],V=P.n[m[4]],W=(Math.abs(m[1])-(m[2]-2.4))*Math.sign(m[1]);h.x+=V[1]*W,h.y-=V[0]*W,h.h=h.g=X(h.x,h.y,h.h+2)}}h.roof=h.g>.1&&!(h.g<7&&g.in(h.x,h.y)),h.lv=h.z=h.pz=0,h.roof||(yt(!0),h.h=h.z,ct(),yt(!0),h.h=h.z),zs(t?"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002\u300C\u96E2\u9678\u300D\u3067\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059":"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002W\u30AD\u30FC\u3067\u96E2\u9678\u3057\u3066\u3001\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059",2600),St()}function _t(){H(),h.mode=0,h.roof=!1,h.v=Zt(h.v,-6,12),h.g=X(h.x,h.y,h.h),h.h+=.12,h.vh=9,h.auto=2,h.up=Math.min(K,Math.max(h.h+14,$(h.x,h.y,5)+6)),h.lv=0,St()}function St(){Jt("#gt").textContent=h.mode?"\u96E2\u9678":"\u4E0A\u6607",Jt("#brk").style.visibility=h.mode?"hidden":"",Jt("#bk b").textContent=h.mode?"\u96E2\u9678":"\u7740\u9678",document.documentElement.classList.toggle("drv",!!h.mode)}function It(m,P){if(lt(m,P))return!1;let V=!0;return B(m,P,1.5,W=>{let Y=W[2]-W[0],Q=W[3]-W[1],ft=Zt(((m-W[0])*Y+(P-W[1])*Q)/(Y*Y+Q*Q||1),0,1);Math.hypot(W[0]+Y*ft-m,W[1]+Q*ft-P)<1.15&&(V=!1)}),V}function Lt(m,P,V,W=260){let Y=[],Q=(it,j,J)=>{let pt=us(it);for(let Dt=1;Dt<pt[pt.length-1]-1;Dt+=2){let Wt=Ai(it,pt,Dt),se=Math.hypot(Wt[0]-m,Wt[1]-P)-(J?J.h:0);se<W&&Y.push({d:se,a:Wt,m:J,w:j})}};for(let it of p)Ar(it.bb,m,P,W+20)&&Io([m,P],it.p)<W+it.h&&Q(it.p,0,it);for(let it of N.CK.values())if(it.rd&&Math.abs((it.i+.5)*oe-m)<oe&&Math.abs((it.j+.5)*oe-P)<oe)for(let j of it.rd)j.w>=3.4&&Ar(j.b||(j.b=lc(j.p)),m,P,W)&&Q(j.p,j.w,null);Y.sort((it,j)=>it.d-j.d);let ft=Y.slice(0,300).find(it=>(it.m||!g.in(it.a[0],it.a[1]))&&!D(it.a[0],it.a[1])&&It(it.a[0],it.a[1]))||(W<200?null:Y[0]);if(!ft)return{x:m,y:P,a:V||0,ok:!1};let gt=Math.atan2(ft.a[3],ft.a[2]);V!==void 0&&Math.cos(gt-V)<0&&(gt+=Math.PI);let mt=ft.a[0],Mt=ft.a[1];if(ft.m){let it=ft.m===p[S]?8.1:Math.max(2,ft.m.h-5.2);mt-=Math.sin(gt)*it,Mt+=Math.cos(gt)*it}return{x:mt,y:Mt,a:gt,ok:!0}}function ee(m){h.x=m.x,h.y=m.y,h.a=m.a,h.v=h.s=h.vh=h.w=h.st=0,h.auto=0,h.mode=0,h.roof=!1,h.lv=0,xt=null,St(),h.g=$(m.x,m.y,xn),h.h=Math.max(m.h===void 0?70:m.h,$(m.x,m.y,6)+(m.h===void 0?14:0)),jt=m.a,Nt=!0}let ht=0,jt=0,Nt=!0,Pt=new Z,pe=new Z,Te=new Z,bn=0,kn=7;function Xi(){if(!Gt)return;let m=Zt(1-h.tm/.42,0,1),P=m*m*(3-2*m);if(!P){Gt=null;return}o.position.lerp(Gt[0],P),Te.lerp(Gt[1],P),o.lookAt(Te)}function fc(m){let P=h.a-jt;P=Math.atan2(Math.sin(P),Math.cos(P)),jt+=P*(Nt?1:1-Math.exp(-m*(3+Math.abs(h.v)*.12)));let V=Math.cos(h.a),W=Math.sin(h.a),Y=o.aspect<1,Q=(se,Bt)=>h.roof?h.h:zt(se,Bt);if(o.up.set(0,1,0),at.visible=ht!==1,ht===1){o.position.set(h.x+V*.25,h.h+1.28,-(h.y+W*.25)),Te.set(h.x+V*12,Q(h.x+V*12,h.y+W*12)+1.05,-(h.y+W*12)),o.lookAt(Te),Nt=!1;return}if(ht===2){let se=hi(),Bt=se/Math.tan(Fs());Pt.set(h.x-Math.cos(jt)*Bt,h.h+se,-(h.y-Math.sin(jt)*Bt)),Nt||h.tm<.9?o.position.copy(Pt):o.position.lerp(Pt,1-Math.exp(-m*6)),Te.set(h.x,h.h,-h.y),o.lookAt(Te),Xi(),Nt=!1;return}let ft=Math.cos(jt),gt=Math.sin(jt),mt=Zt(fn,.7,2.4),Mt=((Y?12:10.8)+Math.abs(h.v)*.1)*mt,it=h.roof?1:G(h.x,h.y,h.x-ft*(Mt+.6),h.y-gt*(Mt+.6)),j=Math.max(1.4,it*(Mt+.6)-.6);(Nt||!(kn>.5&&kn<40))&&(kn=Math.min(Mt,j)),kn+=(Math.min(Mt,j)-kn)*(j<kn?1-Math.exp(-m*14):(1-Math.exp(-m*4.2))*.6);let J=3.7*mt+(Mt-kn)*.5,pt=h.x-ft*kn,Dt=h.y-gt*kn,Wt=(h.h+Q(pt,Dt))/2;o.position.set(pt,Wt+J,-Dt),Te.set(h.x+ft*5.5,Q(h.x+ft*5.5,h.y+gt*5.5)+1.15,-(h.y+gt*5.5)),o.lookAt(Te),Xi(),h.hit>.01&&(o.position.y+=Math.sin(performance.now()*.06)*.1*h.hit,h.hit*=Math.exp(-m*7)),Nt=!1}function No(m){if(tt.visible=!h.mode,at.visible=!!h.mode,h.mode){fc(m);return}let P=h.a-jt;P=Math.atan2(Math.sin(P),Math.cos(P)),jt+=P*(Nt?1:1-Math.exp(-m*3.4));let V=Math.cos(h.a),W=Math.sin(h.a),Y=Math.cos(jt),Q=Math.sin(jt),ft=o.aspect<1,gt=Nt?1:1-Math.exp(-m*9);if(o.up.set(0,1,0),ut.visible=ht!==1,ht===1){let Dt=Math.sin(ut.rotation.z)*26;o.position.set(h.x+V*.8,h.h+.9,-(h.y+W*.8)),o.lookAt(h.x+V*42,h.h+1.7-Math.min(h.h*.26,15)+Dt*.35,-(h.y+W*42)),o.rotateZ(-ut.rotation.x*.55),Nt=!1;return}if(ht===2){let Dt=hi(),Wt=Dt/Math.tan(Fs());Pt.set(h.x-Y*Wt,h.h+Dt,-(h.y-Q*Wt)),o.position.lerp(Pt,Nt||h.tm<.9?1:1-Math.exp(-m*6)),Te.set(h.x,h.h,-h.y),o.lookAt(Te),Xi(),Nt=!1;return}let mt=Zt(fn,.55,3),Mt=(ft?25:20)*mt,it=h.x-Y*Mt,j=h.y-Q*Mt,J=6.6*mt;J=Math.max(J,Math.min(26,$(it,j,2)+2.5-h.h)),bn+=(J-bn)*(Nt?1:1-Math.exp(-m*5));let pt=h.auto===1;Pt.set(it,h.h+bn,-j),o.position.lerp(Pt,Nt||h.tm<.9?1:1-Math.exp(-m*(pt?45:12))),pe.set(h.x+Y*30,h.h+3-Math.min(h.h*.21,20),-(h.y+Q*30)),Te.lerp(pe,h.tm<.9?1:pt?1-Math.exp(-m*45):gt),o.lookAt(Te),Xi(),h.hit>.01&&(o.position.y+=Math.sin(performance.now()*.05)*.35*h.hit,h.hit*=Math.exp(-m*6)),Nt=!1}let ci=0,fn=1,qi=1,Gn=!1,Uo=["\u5199\u771F","\u7D75"],hi=()=>(o.aspect<1?128:98)*fn,Fs=()=>Zt(.8+Math.log(fn)*.36,.55,1.36),Vn=hu(e,18,t?10:14,6,ve.uPh,ve.uPm),wn=hu(e,15,6,3,ve.uPf,ve.uPn),ms=(function(){let m=new dn,P=(W,Y,Q,ft)=>{let gt=new he(W.rotateX(-Math.PI/2),new ii({color:Y,transparent:!0,opacity:Q,depthTest:!1,depthWrite:!1}));gt.renderOrder=ft,gt.frustumCulled=!1,m.add(gt)},V=W=>{let Y=new Cs;return Y.moveTo(1.62+W,0),Y.lineTo(1.08-W*.6,.36+W),Y.lineTo(1.08-W*.6,-.36-W),Y.closePath(),new dr(Y)};return P(new fr(.8,1.06,48),16777215,.95,20),P(new fr(.86,1,48),14239787,1,21),P(V(.07),16777215,.95,20),P(V(0),14239787,1,21),m.visible=!1,r.add(m),m})();function Os(m){ci=m,Jt("#ph b").textContent=Uo[m],Ci()}function Ci(){Jt("#zi").hidden=Jt("#zo").hidden=ht===1;let m=Jt("#cr");m.hidden=ci!==0&&!Gn&&!Oo,m.classList.toggle("ng",Gn);let P=Gn?"\u822A\u7A7A\u5199\u771F\u3092\u8AAD\u307F\u8FBC\u3081\u3066\u3044\u307E\u305B\u3093":(ci?"\u5730\u56F3":Oo?"\u822A\u7A7A\u5199\u771F\u30FB\u5730\u56F3":"\u822A\u7A7A\u5199\u771F")+"\uFF1A\u56FD\u571F\u5730\u7406\u9662\uFF08\u5730\u7406\u9662\u30BF\u30A4\u30EB\uFF09";m.textContent!==P&&(m.textContent=P)}function Ri(m){qi=Zt(qi*m,.42,3.6)}let An=m=>'<svg viewBox="0 0 24 24" fill="none" stroke="#14523a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+m+"</svg>",Yi={tree:An('<path d="M12 21v-7M12 14c-4 0-6-2.400-6-5.200C6 5.900 8.500 3 12 3s6 2.900 6 5.800C18 11.600 16 14 12 14zM12 11l2.500-2"/>'),muse:An('<path d="M4 9l8-5 8 5M5 9h14M6.500 9v8M10.200 9v8M13.800 9v8M17.500 9v8M4.500 20h15M5 17h14"/>'),book:An('<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500v13"/>'),hist:An('<path d="M4 7c3 1 13 1 16 0M5.500 11h13M7.500 7.500V20M16.500 7.500V20"/>'),sport:An('<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17M5 6.500c3.500 3 3.500 8 0 11M19 6.500c-3.500 3-3.500 8 0 11"/>'),onsen:An('<path d="M5 14c-2.500 5 16.500 5 14 0M9 4c-1.500 2 1.500 3 0 5.500M12.500 3c-1.500 2.500 1.500 4 0 7M16 4c-1.500 2 1.500 3 0 5.500"/>'),eki:An('<rect x="5.5" y="3" width="13" height="13.5" rx="3"/><path d="M5.5 10h13M9 13.4h.01M15 13.4h.01M8.5 20.5l2-4M15.5 20.5l-2-4"/>'),gov:An('<path d="M4 20h16M6 20V9h12v11M9 9V5h6v4M9.5 12.5h.01M14.5 12.5h.01M10.5 20v-4h3v4"/>'),hall:An('<path d="M4 20h16M5 20V10l7-5 7 5v10M9 20v-6M12 20v-6M15 20v-6"/>'),hosp:An('<rect x="5" y="4" width="14" height="16.5" rx="1.5"/><path d="M9.5 8v7M14.5 8v7M9.5 11.5h5"/>'),shop:An('<path d="M4 9l1.5-4.5h13L20 9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M5.5 12v8h13v-8M10 20v-5h4v5"/>'),zoo:An('<ellipse cx="12" cy="15.5" rx="4.2" ry="3.6"/><path d="M6.2 11.5v.01M9.6 7.6v.01M14.4 7.6v.01M17.8 11.5v.01" stroke-width="4"/>'),jct:An('<path d="M9 21L10.5 13C10.5 9 8 8 5.5 5M15 21l-1.5-8c0-4 2.5-5 5-8M12 20v-2M12 14.5v-1.5"/>')};for(let m in z.ic)Yi[m]='<svg viewBox="0 0 48 48">'+z.ic[m]+"</svg>";let Zi={};for(let m in Yi){let P=new Image;P.src="data:image/svg+xml,"+encodeURIComponent(Yi[m].replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')),Zi[m]=P}let T=(m,P)=>[...m].reduce((V,W)=>V+(W.charCodeAt(0)<256?.6:1),0)*P,q=m=>m<995?Math.max(10,Math.round(m/10)*10)+"m":(m/1e3).toFixed(1)+"km",rt=z.in.map(m=>{let P=document.createElement("button");P.type="button",P.className="lm",P.innerHTML="<span>"+Yi[m[5]]+"</span><b>"+m[0]+"</b><i></i>",Jt("#lb").appendChild(P);let V={n:m[0],id:m[1],x:m[2],y:m[3],h:m[4]+2,k:m[5],sub:m[6],b:m[7],e:P,w:T(m[0],15)+84,d:0,on:!1};return P.addEventListener("click",()=>_c(be.get(V.id)||{n:V.n,k:{eki:"\u99C5",hosp:"\u75C5\u9662",jct:"\u9AD8\u901F\u9053\u8DEF",shop:"\u8CB7\u3044\u7269"}[V.k]||"\u76EE\u5370",svg:Yi[V.k],t:V.sub})),V}),et=z.out.map(m=>({n:m[0],x:m[1],y:m[2],k:m[3],o:1})),st=rt.filter(m=>m.k==="eki"||["\u6771\u4EAC\u5927\u4ECF","\u677F\u6A4B\u533A\u5F79\u6240","\u57CE\u5317\u4E2D\u592E\u516C\u5712","\u90FD\u7ACB\u6D6E\u9593\u516C\u5712"].includes(m.n)).map(m=>({n:m.n,x:m.x,y:m.y,k:m.k,o:0})),At=[];for(let m=0;m<8;m++){let P=document.createElement("div");P.className="fm",P.innerHTML="<span></span><b></b><i></i>",Jt("#lb").appendChild(P),At.push({e:P,l:null})}let Ht=et,Tt=()=>t&&innerWidth<innerHeight,Ft=()=>64,Kt=()=>Tt()?218:innerHeight<480?152:142,Qt=()=>innerHeight-(t?210:90),ge=(m,P)=>m.some(V=>V[0]<P[0]+P[2]&&P[0]<V[0]+V[2]&&V[1]<P[1]+P[3]&&P[1]<V[1]+V[3]),Yt=L.names.map(m=>{let P=document.createElement("div");return P.className="rt",P.innerHTML="<b>"+m.n+"</b>"+(m.sub?"<i>"+m.sub+"</i>":""),P.style.background=m.c,P.style.color=m.ink,Jt("#lb").appendChild(P),{p:m.p,b:lc(m.p),e:P,w:T(m.n,14)+(m.sub?T(m.sub,11)+5:0)+18,at:null}});function xe(m){let P=o.position;for(let V=1;V<26;V++){let W=V/26,Y=P.y+(m[2]+1-P.y)*W;if(N.hAt(P.x+(m[0]-P.x)*W,-P.z+(m[1]+P.z)*W)>Y)return!1}return!0}function Ye(m){let P=L.get()>.4,V=innerWidth,W=Kt()+8,Y=Qt()-4;for(let Q of Yt){let ft=null;if(P&&(Q.at||Ar(Q.b,h.x,h.y,600))){let gt=Mt=>{let it=Math.hypot(Mt[0]-h.x,Mt[1]-h.y);if(it>560)return null;let j=gs({x:Mt[0],y:Mt[1],h:Mt[2]+.5});if(!j||j[0]<Q.w/2+8||j[0]>V-Q.w/2-Pr()||j[1]<W||j[1]>Y)return null;let J=[j[0]-Q.w/2-4,j[1]-14,Q.w+8,28];return ge(m,J)?null:[J,it,j]},mt=Q.at&&gt(Q.at);if(mt&&xe(Q.at))ft=Q.at;else{mt=null;let Mt=[];for(let it of Q.p){let j=gt(it);j&&Mt.push([Math.abs(j[1]-170)+Math.abs(j[2][0]-V/2)*.25,it,j])}Mt.sort((it,j)=>it[0]-j[0]);for(let it of Mt.slice(0,10))if(xe(it[1])){ft=it[1],mt=it[2];break}}ft&&m.push(mt[0])}!ft!=!Q.at&&Q.e.classList.toggle("on",!!ft),Q.at=ft}}function Be(m){let P=innerWidth,V=h.mode&&!h.roof&&ht!==2,W=700+h.h*2.2,Y=rt.filter(j=>(j.d=Math.hypot(j.x-h.x,j.y-h.y),j.d<W?!0:(j.on&&(j.on=!1,j.e.classList.remove("on")),!1))).sort((j,J)=>j.d-J.d),Q=0;for(let j of Y){let J=!1,pt=(j.x-h.x)*Math.cos(h.a)+(j.y-h.y)*Math.sin(h.a);if(Q<(V?3:6)&&(!V||pt>12&&j.d>18&&j.d<500)){let Dt=gs({x:j.x,y:j.y,h:j.h});if(Dt&&Dt[0]>30&&Dt[0]<P-30&&Dt[1]>-40&&Dt[1]<Qt()-10){let Wt=Zt(Dt[1],Kt(),Qt()),se=Zt(Dt[0],j.w/2+6,P-j.w/2-Pr()),Bt=[se-j.w/2,Wt-42,j.w,42];ge(m,Bt)||(J=!0,m.push(Bt),Q++)}}J!==j.on&&(j.on=J,j.e.classList.toggle("on",J)),J&&(j.e.lastChild.textContent=q(j.d))}Ye(m);let ft=[],[,gt]=sn(),mt=Tt()||innerHeight<480,Mt=j=>Math.hypot(j.x-h.x,j.y-h.y);Ht=et.concat(st.filter(j=>{let J=Mt(j);return J>750&&J<4500}).sort((j,J)=>Mt(j)-Mt(J)).slice(0,14));let it=[];if(!mt)for(let j of Ht){if(it.length>=At.length)break;let J=h.a-Math.atan2(j.y-h.y,j.x-h.x);J=Math.atan2(Math.sin(J),Math.cos(J));let pt=T(j.n,13)+76;if(Math.abs(J)<Ce*.96){let Dt=[P/2+J/Ce*gt-pt/2-4,0,pt+8,1];ge(ft,Dt)||(ft.push(Dt),it.push(j))}}for(let j of At)j.l&&it.indexOf(j.l)<0&&(j.l=null,j.e.classList.remove("on"));for(let j of it){let J=At.find(pt=>pt.l===j);J||(J=At.find(pt=>!pt.l),J.l=j,J.e.children[0].innerHTML=Yi[j.k],J.e.children[1].textContent=j.n,J.e.classList.add("on")),J.e.lastChild.textContent=q(Mt(j))}}let Ce=Math.PI*110/180,Qe=Jt("#cp"),Xt=Qe.getContext("2d"),hn=0,Ee="",Hn=[0,0];function sn(){let m=innerWidth,P=Xn.clientWidth||112,V=Tt()?0:Jt(".top").offsetWidth,W=m+"/"+innerHeight+"/"+P+"/"+V;return W!==Ee&&(Ee=W,Hn=Tt()?[126,Math.min(118,m/2-74)]:[8,Zt(Math.min(m/2-V-30,m/2-P-34),110,420)],Qe.style.top="calc("+Hn[0]+"px + var(--t))",Qe.style.width=Hn[1]*2+"px"),Hn}let Bs=["\u5317","\u5317\u6771","\u6771","\u5357\u6771","\u5357","\u5357\u897F","\u897F","\u5317\u897F"];function ui(){let[,m]=sn(),P=m*2,V=48,W=Math.min(3,Math.max(1,window.devicePixelRatio||1));hn!==P*W&&(hn=P*W,Qe.width=Math.round(P*W),Qe.height=Math.round(V*W));let Y=Xt,Q=90-h.a*180/Math.PI,ft=m/110,gt=m>300;Y.setTransform(W,0,0,W,0,0),Y.clearRect(0,0,P,V);let mt=Y.createLinearGradient(0,0,P,0);mt.addColorStop(0,"rgba(12,26,21,0)"),mt.addColorStop(.1,"rgba(12,26,21,.7)"),mt.addColorStop(.9,"rgba(12,26,21,.7)"),mt.addColorStop(1,"rgba(12,26,21,0)"),Y.fillStyle=mt,Y.fillRect(0,0,P,36),Y.textAlign="center",Y.textBaseline="middle";for(let Mt=Math.ceil((Q-110)/5)*5;Mt<=Q+110;Mt+=5){let it=m+(Mt-Q)*ft,j=(Mt%360+360)%360,J=Zt((1-Math.abs(Mt-Q)/110)*7,0,1);if(J<=0)continue;Y.globalAlpha=J;let pt=j%90===0,Dt=j%45===0;if(pt||Dt)Y.fillStyle=j===0?"#ff8a6b":"#fff",Y.font="700 "+(pt?gt?21:19:gt?14:12)+'px "Noto Sans JP","Hiragino Sans",sans-serif',Y.fillText(Bs[j/45],it,14),Y.fillRect(it-(pt?1.25:.75),26,pt?2.5:1.5,pt?10:8);else{Y.fillStyle="rgba(255,255,255,.88)";let Wt=j%15===0;Y.fillRect(it-.6,Wt?27:30,1.2,Wt?9:6)}}if(Y.globalAlpha=1,Tt()||innerHeight<480)for(let Mt of et){let it=h.a-Math.atan2(Mt.y-h.y,Mt.x-h.x);if(it=Math.atan2(Math.sin(it),Math.cos(it)),Math.abs(it)>Ce*.9)continue;let j=Zi[Mt.k],J=m+it/Ce*m;j.complete&&j.naturalWidth&&Math.abs(J-m)>14&&Y.drawImage(j,J-9,31,18,18)}Y.beginPath(),Y.moveTo(m,33),Y.lineTo(m+9,47),Y.lineTo(m-9,47),Y.closePath(),Y.lineWidth=3,Y.lineJoin="round",Y.strokeStyle="#fff",Y.stroke(),Y.fillStyle="#d9482b",Y.fill()}function Pi(){ui();for(let m of Yt)if(m.at){let P=gs({x:m.at[0],y:m.at[1],h:m.at[2]+.5});m.e.style.transform=P?"translate("+P[0].toFixed(1)+"px,"+P[1].toFixed(1)+"px) translate(-50%,-50%)":"translate(-999px,0)"}{let m=sn()[1];for(let P of At){let V=P.l;if(V){let W=h.a-Math.atan2(V.y-h.y,V.x-h.x);W=Math.atan2(Math.sin(W),Math.cos(W)),P.e.style.transform="translate("+(innerWidth/2+W/Ce*m).toFixed(1)+"px,"+Ft()+"px) translateX(-50%)"}}}for(let m of rt){if(!m.on)continue;let P=gs({x:m.x,y:m.y,h:m.h});m.e.style.transform=P?"translate("+Zt(P[0],m.w/2+6,innerWidth-m.w/2-Pr()).toFixed(1)+"px,"+Zt(P[1],Kt(),Qt()).toFixed(1)+"px) translate(-50%,-100%)":"translate(-999px,0)"}}let be=new Map,Ze=[],Rn=null,ze=0,Oe=cn.id||"",Wn=/手続き|図書館|史跡|寺|神社|集会|児童館|商店街|銭湯|動物|ひろば|公園|学校|病院|名所|文化/,Fo=new Set(rt.map(m=>m.id).filter(Boolean));function fp(){if(!cn.items)return;let m=cn.items();if(!(!m||m===Rn)){Rn=m,Ze=[];for(let P of m){let V=be.get(P.i);if(!V){let[W,Y]=cu(P.la,P.lo);V=Object.assign({x:W,y:Y,far:Wn.test(P.k)?125:52,w:Math.min(190,P.n.length*12.5+38),h:4},P),be.set(P.i,V)}P.i===Oe&&(V.far=400),Fo.has(P.i)||Ze.push(V)}}}function dp(m){if(m.fx!==void 0)return;let P=N.at4(m.x,m.y,60)[0];if(!P)return;let V=null,W=Q=>{for(let ft=1;ft<Q.length;ft++){let gt=Q[ft-1],mt=Q[ft][0]-gt[0],Mt=Q[ft][1]-gt[1],it=Zt(((m.x-gt[0])*mt+(m.y-gt[1])*Mt)/(mt*mt+Mt*Mt||1),0,1),j=gt[0]+mt*it,J=gt[1]+Mt*it,pt=Math.hypot(j-m.x,J-m.y);(!V||pt<V[0])&&(V=[pt,j,J])}};for(let Q of P.rd)W(Q.p);for(let Q of p)Ar(Q.bb,m.x,m.y,40)&&W(Q.p);if(!V||V[0]>60){m.fx=m.x,m.fy=m.y;return}let Y=Math.max(0,G(V[1],V[2],m.x,m.y)-.7/Math.max(V[0],.7));m.fx=V[1]+(m.x-V[1])*Y,m.fy=V[2]+(m.y-V[2])*Y}let pp=Jt("#lb"),Cr=[],gu=t?7:12,xu=[],Rr=new Z;for(let m=0;m<gu;m++){let P=document.createElement("button");P.type="button",P.className="lb",P.innerHTML='<span class="lb-i"></span><b></b>',P.addEventListener("click",()=>{P._p&&_c(P._p)}),pp.appendChild(P),Cr.push(P)}function gs(m){return Rr.set(m.x,m.h,-m.y).project(o),Rr.z>1||Rr.z<-1?null:[(Rr.x+1)/2*innerWidth,(1-Rr.y)/2*innerHeight]}let _u=0,Pr=()=>t?innerWidth<innerHeight?72:10:74,vu=(m,P)=>P?{x:m.fx,y:m.fy,h:4.6}:m,yu=!1;function mp(){let m=yu=!!(h.mode&&!h.roof&&ht!==2),P=[],V=ht===2?0:Zt(h.h*.9,25,110),W=h.x+Math.cos(h.a)*V,Y=h.y+Math.sin(h.a)*V,Q=Zt(50+h.h*.55,60,130)*(ht===2?Zt(fn,1,1.6):1);for(let J of Ze){if(m){let Bt=J.i===Oe?420:130;if(Math.abs(J.x-h.x)>Bt||Math.abs(J.y-h.y)>Bt||(dp(J),J.fx===void 0))continue;let qt=J.fx-h.x,Ut=J.fy-h.y,$t=Math.hypot(qt,Ut),tn=qt*Math.cos(h.a)+Ut*Math.sin(h.a);$t<J.far&&tn>-4&&P.push([J.i===Oe?-1:$t+(tn<3?10:0),J]);continue}let pt=J.x-W,Dt=J.y-Y,Wt=J.i===Oe?420:210;if(Math.abs(pt)>Wt||Math.abs(Dt)>Wt)continue;let se=Math.hypot(pt,Dt);se<Math.max(Q,J.far*.8)&&P.push([J.i===Oe?-1:se,J])}P.sort((J,pt)=>J[0]-pt[0]);let ft=[],gt=[];if(ht!==1&&!m){let J=gs({x:h.x,y:h.y,h:h.h+.8});if(J){let pt=ht?40:52,Dt=ht?34:38;gt.push([J[0]-pt,J[1]-Dt,pt*2,Dt*2])}}{let J=Xn.clientWidth||112;gt.push([innerWidth-J-20,0,J+20,J+22])}Be(gt);let mt=Math.min(gu,h.mode?9:7),Mt=Kt(),it=Qt(),j=0;for(let[,J]of P){if(ft.length>=mt)break;m||(J.h=Math.max(4,N.hAt(J.x,J.y))+1);let pt=gs(vu(J,m));if(!pt||pt[0]<20||pt[0]>innerWidth-20||!m&&pt[1]>it+12||m&&(j++>40||G(h.x,h.y,J.fx,J.fy)<.985))continue;let Dt=Zt(pt[1],Mt,it),Wt=[Zt(pt[0],J.w/2+6,innerWidth-J.w/2-Pr())-J.w/2,Dt-32,J.w,32];ge(gt,Wt)||(gt.push(Wt),ft.push(J))}xu=ft,Cr.forEach(J=>{J._p&&ft.indexOf(J._p)<0&&(J._p=null,J.classList.remove("on"))});for(let J of ft){if(Cr.some(Dt=>Dt._p===J))continue;let pt=Cr.find(Dt=>!Dt._p);pt&&(pt._p=J,pt.style.setProperty("--c",J.c),pt.firstChild.innerHTML=J.svg,pt.lastChild.textContent=J.n,pt.setAttribute("aria-label",J.n+"\uFF08"+J.k+"\uFF09"),pt.classList.add("on"),pt.classList.toggle("fo",J.i===Oe))}}function gp(){Pi();let m=Kt(),P=Qt();for(let V of Cr){if(!V._p)continue;let W=gs(vu(V._p,yu));if(!W){V.style.transform="translate(-999px,0)";continue}let Y=V._p.w/2;V.style.transform="translate("+Zt(W[0],Y+6,innerWidth-Y-Pr()).toFixed(1)+"px,"+Zt(W[1],m,P).toFixed(1)+"px) translate(-50%,-100%)"}}let Xn=Jt("#mm"),ye=Xn.getContext("2d"),Ir=new Map,Mu=cp(i,p,v.D),dc=0,Oo=0,Ii=14,pc=(Xn.clientWidth||112)<140?[13,12,14]:[14,13,15];Ii=pc[0],Xn.addEventListener("click",()=>{Ii=pc[(pc.indexOf(Ii)+1)%3]});function xp(m,P){let V=Ii+"/"+m+"/"+P,W=Ir.get(V);if(!W){W={im:new Image,ok:!1,n:0};let Y=()=>{W.im.src="https://cyberjapandata.gsi.go.jp/xyz/pale/"+V+".png"};W.im.onload=()=>{W.ok=!0,Oo++,Ci()},W.im.onerror=()=>{++W.n<3&&setTimeout(Y,1500*W.n)},Y(),Ir.set(V,W),Ir.size>160&&Ir.delete(Ir.keys().next().value)}return W}function Su(){let m=Xn.clientWidth||112,P=Math.min(3,Math.max(1,window.devicePixelRatio||1));dc!==m*P&&(dc=m*P,Xn.width=Xn.height=Math.round(dc));let V=m>=200?1:m>=160?.85:.7,W=2**(18-Ii),Y=ps(h.x)/W,Q=ds(h.y)/W,ft=256,gt=m/2/V/ft,mt=(ps(1)-ps(0))/W*ft;ye.setTransform(P*V,0,0,P*V,Xn.width/2,Xn.height/2),ye.imageSmoothingQuality="high",ye.fillStyle="#e4e8df",ye.fillRect(-m/V,-m/V,2*m/V,2*m/V);let Mt=[];for(let qt=Math.floor(Y-gt);qt<=Math.floor(Y+gt);qt++)for(let Ut=Math.floor(Q-gt);Ut<=Math.floor(Q+gt);Ut++){let $t=xp(qt,Ut);$t.ok&&Mt.push([$t.im,qt,Ut])}for(let[qt,Ut,$t]of Mt)ye.drawImage(qt,(Ut-Y)*ft,($t-Q)*ft,ft+.4,ft+.4);ye.setTransform(P,0,0,P,Xn.width/2,Xn.height/2);let it=V*mt,j=m/2,J=m>=160,pt=J?8.5:7,Dt=j-pt-1.5;Mu.lines(ye,h,m,it);let Wt=[[-13,-13,26,26],[-9,-j+3,18,19]],se=(qt,Ut,$t,tn)=>{let Kn=[qt-pt-1,Ut-pt-1,pt*2+2,pt*2+2];if(ge(Wt,Kn))return!1;Wt.push(Kn),ye.beginPath(),ye.arc(qt,Ut,pt,0,Hi),ye.fillStyle=tn?"#ffe9a6":"#fff",ye.fill(),ye.lineWidth=1.6,ye.strokeStyle="#14523a",ye.stroke();let Hs=tn?pt*1.75:pt*1.55;return Zi[$t].complete&&Zi[$t].naturalWidth&&ye.drawImage(Zi[$t],qt-Hs/2,Ut-Hs/2,Hs,Hs),!0},Bt=0;for(let qt of et.concat(st.filter(Ut=>Ut.k!=="eki")).sort((Ut,$t)=>$t.o-Ut.o||Math.hypot(Ut.x-h.x,Ut.y-h.y)-Math.hypot($t.x-h.x,$t.y-h.y))){let Ut=(qt.x-h.x)*it,$t=-(qt.y-h.y)*it,tn=Math.hypot(Ut,$t);tn<=Dt?se(Ut,$t,qt.k,!0):Bt<(J?7:3)&&se(Ut/tn*Dt,$t/tn*Dt,qt.k,!0)&&Bt++}Mu.names(ye,h,m,it,Wt),Bt=0;for(let qt of rt){if(qt.k==="eki"||Bt>=(Ii>14?8:Ii>13?4:0)||Math.abs(qt.x-h.x)>j/it||Math.abs(qt.y-h.y)>j/it)continue;let Ut=(qt.x-h.x)*it,$t=-(qt.y-h.y)*it;Math.hypot(Ut,$t)<=Dt&&se(Ut,$t,qt.k,!1)&&Bt++}ye.font='700 13px "Noto Sans JP","Hiragino Sans",sans-serif',ye.textAlign="center",ye.textBaseline="middle",ye.lineWidth=3.5,ye.strokeStyle="#fff",ye.fillStyle="#c23a1f",ye.lineJoin="round",ye.strokeText("\u5317",0,-m/2+13),ye.fillText("\u5317",0,-m/2+13),ye.rotate(Math.PI/2-h.a),J||ye.scale(.8,.8),ye.fillStyle="#d9482b",ye.strokeStyle="#fff",ye.lineWidth=3,ye.beginPath(),ye.moveTo(0,-11),ye.lineTo(7.5,7.5),ye.lineTo(0,3.6),ye.lineTo(-7.5,7.5),ye.closePath(),ye.stroke(),ye.fill()}let _p=["\u9996\u90FD\u9AD85\u53F7\u6C60\u888B\u7DDA","\u9996\u90FD\u9AD8\u4E2D\u592E\u74B0\u72B6\u7DDA","\u90FD\u55B6\u4E09\u7530\u7DDA"];function vp(){if(h.mode&&h.h>5){let m=Fe(h.x,h.y,h.h);if(m)return _p[v.D[m[3]].nm]}for(let m of p)if(m.n&&Ar(m.bb,h.x,h.y,30)&&Io([h.x,h.y],m.p)<m.h)return m.n;return null}let bu=0,wu="";function yp(m,P){let V=(Y,Q)=>{let ft=Math.floor(Y/oe),gt=Math.floor(Q/oe),mt=N.CK.get(N.key(ft,gt));if(!mt||!mt.AG)return null;let Mt=mt.AG[(124-Zt(Math.floor((Q-gt*oe)/4),0,124))*125+Zt(Math.floor((Y-ft*oe)/4),0,124)];return Mt<0?null:mt.an[Mt]},W=V(m,P);for(let Y=1;W===null&&Y<=15;Y++)for(let Q=0;Q<16&&W===null;Q++)W=V(m+Math.cos(Q*Hi/16)*Y*4,P+Math.sin(Q*Hi/16)*Y*4);return W}function Mp(){let m=yp(h.x,h.y),P=m?m.split("|"):null,V=vp(),W=(P?(P[2]?P[2]:"")+P[0]+"<b>"+P[1]+"\u756A</b>":"")+(V?"<i>"+V+"</i>":"");W!==wu&&(wu=W,Jt("#ad").innerHTML=W,Jt("#ad").style.visibility=W?"":"hidden")}let Bo={ArrowUp:"up",ArrowDown:"dn",ArrowLeft:"lf",ArrowRight:"rt",KeyW:"hi",KeyS:"lo",KeyA:"sl",KeyD:"sr",Space:"hi",ShiftLeft:"lo",ShiftRight:"lo"};addEventListener("keydown",m=>{if(!(m.metaKey||m.ctrlKey||m.altKey))if(Bo[m.code])_n||(De[Bo[m.code]]=1,m.preventDefault());else{if(m.repeat)return;m.code==="KeyC"?zo((ht+1)%3):m.code==="KeyR"?Go():!_n&&m.code==="KeyP"?(Eu(),Os(Gn?0:1-ci),Gn=!1):ht!==1&&!_n&&(m.key==="+"||m.key===";"||m.key==="=")?Ri(1/1.25):ht!==1&&!_n&&m.key==="-"?Ri(1.25):m.code==="KeyN"?gc(!mc):!_n&&m.code==="KeyL"?Au(!C):m.code==="Escape"&&(_n?xs():Ru())}}),addEventListener("keyup",m=>{Bo[m.code]&&(De[Bo[m.code]]=0)}),addEventListener("blur",()=>{for(let m in De)De[m]=0;Ae.f=Ae.s=Ae.u=0}),(function(){let m=Jt("#wh"),P=Jt("#kn"),V=null,W=0,Y=0,Q=46,ft=j=>Math.sign(j)*Math.max(0,Math.abs(j)-.12)/.88,gt=j=>{if(j.pointerId!==V)return;let J=(j.clientX-W)/Q,pt=(j.clientY-Y)/Q,Dt=Math.hypot(J,pt);Dt>1&&(J/=Dt,pt/=Dt),Ae.s=ft(J),Ae.f=-ft(pt),P.style.transform="translate("+(J*Q).toFixed(1)+"px,"+(pt*Q).toFixed(1)+"px)"};m.addEventListener("pointerdown",j=>{if(j.preventDefault(),V!==null)return;V=j.pointerId;try{m.setPointerCapture(V)}catch{}let J=m.getBoundingClientRect();W=J.left+J.width/2,Y=J.top+J.height/2,P.style.transition="none",gt(j)}),m.addEventListener("pointermove",gt);let mt=j=>{j.pointerId===V&&(V=null,Ae.s=Ae.f=0,P.style.transition="",P.style.transform="")};m.addEventListener("pointerup",mt),m.addEventListener("pointercancel",mt),m.addEventListener("lostpointercapture",mt);let Mt={u:0,d:0},it=(j,J)=>{let pt=new Set,Dt=()=>{Mt[J]=pt.size?1:0,Ae.u=Mt.u-Mt.d,j.classList.toggle("on",pt.size>0)};j.addEventListener("pointerdown",se=>{se.preventDefault(),pt.add(se.pointerId);try{j.setPointerCapture(se.pointerId)}catch{}Dt()});let Wt=se=>{pt.delete(se.pointerId),Dt()};j.addEventListener("pointerup",Wt),j.addEventListener("pointercancel",Wt),j.addEventListener("lostpointercapture",Wt)};it(Jt("#gas"),"u"),it(Jt("#brk"),"d"),["touchstart","touchmove","gesturestart","contextmenu","dblclick"].forEach(j=>document.addEventListener(j,J=>{if(!J.target.closest(".scr")&&(J.preventDefault(),j==="touchstart")){let pt=J.target.closest("button,a,#mm");pt&&!pt.closest(".ctl")&&(pt._t=1)}},{passive:!1})),document.addEventListener("touchend",j=>{let J=j.target.closest("button,a,#mm");J&&J._t&&!J.closest(".scr")&&(J._t=0,J.click())})})();let Sp=["\u5F8C\u308D\u304B\u3089","\u64CD\u7E26\u5E2D","\u4E0A\u304B\u3089"];function zo(m){ht=m,Nt=!0,Jt("#vw b").textContent=Sp[m],Ci()}let mc=!1,ko=0,bp=new me("#dfe8ec"),wp=new me("#1b2433");function gc(m){mc=m,ko=m?1:0,Jt("#nt b").textContent=m?"\u591C":"\u663C",Jt("#nt").classList.toggle("n",m),document.documentElement.classList.toggle("night",m)}function Au(m){C=m,Jt("#ln").checked=m,zs(m?"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306B\u8272\u3092\u4ED8\u3051\u307E\u3057\u305F":"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306E\u8272\u3092\u6D88\u3057\u307E\u3057\u305F")}function Go(){h.mode?(_t(),zs("\u96E2\u9678\u3057\u307E\u3059")):h.auto!==1&&(h.auto=1,xt=null)}let Tu=0;function zs(m,P){let V=Jt("#tip");V.textContent=m,V.classList.add("on"),clearTimeout(Tu),Tu=setTimeout(()=>V.classList.remove("on"),P||2200)}function Eu(){Vn.retry(),wn.retry()}let _n=null,ks=["\u5927\u5C71\u99C5","\u677F\u6A4B\u533A\u5F79\u6240","\u9AD8\u5CF6\u5E73\u99C5","\u6210\u5897\u99C5","\u3068\u304D\u308F\u53F0\u99C5","\u6771\u4EAC\u5927\u4ECF","\u5FD7\u6751\u5742\u4E0A\u99C5","\u4E0A\u677F\u6A4B\u99C5","\u4E0B\u8D64\u585A\u99C5","\u84EE\u6839\u99C5","\u6D6E\u9593\u821F\u6E21\u99C5","\u57CE\u5317\u4E2D\u592E\u516C\u5712"].map(m=>rt.find(P=>P.n===m));function xs(){_n&&(_n.classList.remove("on"),_n=null,document.documentElement.classList.remove("ov"),vc=performance.now())}function Cu(m){_n&&_n.classList.remove("on"),_n=m,m.classList.add("on"),document.documentElement.classList.add("ov");for(let P in De)De[P]=0;Ae.f=Ae.s=Ae.u=0}function Ap(){Jt("#fps").textContent=Ho?"\u6BCE\u79D2"+Math.round(Ho)+"\u30B3\u30DE":"\u2015",Cu(Jt("#mn"))}function Ru(){cn.close&&cn.close([Qd(h.y),tp(h.x)])}Jt("#sp").innerHTML=ks.map((m,P)=>'<button type="button" data-s="'+P+'">'+m.n+"</button>").join("");let Jn=null,Pu=Math.PI/2,Vo=(m,P,V)=>xc(m,P-110,Pu,Math.max(80,(V||0)+45));function xc(m,P,V,W){let Y=D(m,P);Y&&(m=Y[0],P=Y[1]),h.x=m,h.y=P,h.v=h.s=h.vh=0,Jn={x:m,y:P,a:V,h:W,t:performance.now()},Jt("#load").hidden=!1,Jt("#load").classList.add("mv")}if(Jt("#sp").addEventListener("click",m=>{let P=m.target.closest("[data-s]");if(P){let V=ks[P.dataset.s];xs(),Vo(V.x,V.y,V.h)}}),Jt("#mb").addEventListener("click",Ap),Jt("#ln").addEventListener("change",m=>{C=m.target.checked}),Jt("#mx").addEventListener("click",xs),Jt("#vw").addEventListener("click",()=>zo((ht+1)%3)),Jt("#nt").addEventListener("click",()=>gc(!mc)),t){let m=Jt("#bk");Jt("#ped").prepend(m),m.addEventListener("pointerdown",P=>{P.preventDefault(),Go()})}else Jt("#bk").addEventListener("click",Go);Jt("#qt").addEventListener("click",Ru),Jt("#ph").addEventListener("click",()=>{Eu(),Os(Gn?0:1-ci),Gn=!1,Ci()}),Jt("#zi").addEventListener("click",()=>Ri(1/1.35)),Jt("#zo").addEventListener("click",()=>Ri(1.35)),Jt("#gl").addEventListener("wheel",m=>{m.preventDefault(),ht!==1&&Ri(Math.exp(Zt(m.deltaY,-60,60)*.004))},{passive:!1});{let m=new Map,P=0,V=Jt("#gl"),W=()=>{let[Y,Q]=[...m.values()];return Math.hypot(Y[0]-Q[0],Y[1]-Q[1])};V.addEventListener("pointerdown",Y=>{m.set(Y.pointerId,[Y.clientX,Y.clientY]),m.size===2&&(P=W())}),V.addEventListener("pointermove",Y=>{if(m.has(Y.pointerId)&&(m.set(Y.pointerId,[Y.clientX,Y.clientY]),m.size===2&&ht!==1)){let Q=W();P>10&&Q>10&&Ri(P/Q),P=Q}});for(let Y of["pointerup","pointercancel","pointerleave"])V.addEventListener(Y,Q=>m.delete(Q.pointerId))}let Lr=m=>String(m).replace(/[&<>"]/g,P=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[P]);function _c(m){Jt("#cd-b").innerHTML='<div class="cd-h"><span class="cd-i" style="--c:'+Lr(m.c||"#14523a")+'">'+m.svg+'</span><div><span class="cd-k">'+Lr(m.k)+"</span><h2>"+Lr(m.n)+"</h2></div></div>"+(m.t?"<p>"+Lr(m.t)+"</p>":"")+(m.ad?"<dl><dt>\u4F4F\u6240</dt><dd>"+Lr(m.ad)+"</dd></dl>":"")+(m.i&&cn.open?'<button type="button" class="go">\u5730\u56F3\u3067\u8A73\u3057\u304F\u898B\u308B</button>':"");let P=Jt("#cd-b .go");P&&P.addEventListener("click",()=>cn.open(m.i)),Cu(Jt("#cd"))}Jt("#cx").addEventListener("click",xs),Jt("#cd").addEventListener("click",m=>{m.target.id==="cd"&&xs()}),Jt("#cd").addEventListener("touchend",m=>{m.target.id==="cd"&&xs()});let Iu=0,vc=performance.now(),yc=0,Ho=0,Wo=0,Mc=0,Gs=0,Sc=0,Dr=0,Lu=0,Du=0,Nu=0;function Tp(m){if(m>25){Sc=0,Gs++,s>.9&&Gs>1?(s=Math.max(.9,s-.25),c=!0,Gs=0):s<=.9&&m>27&&Gs>2&&(Xo.set(120,Math.max(300,Xo.y-80)),Gs=0);return}Gs=0,m<18.5&&s<n&&Nu<3&&++Sc>7&&(Sc=0,Nu++,s=Math.min(n,s+.25),c=!0)}let Xo=ve.uFogR.value.clone();function Uu(m){for(yc+=m;yc>=1/90;)le(1/90),yc-=1/90;nn(m),gn(m,Dr)}let bc=0,qo=0,Vs=0,Ep=0;function wc(m){fn+=(qi-fn)*(Nt?1:1-Math.exp(-m*9));let P=ci===0&&Vn.start()&&wn.start(),V=ht===2,W=h.h,Y=h.mode&&h.roof&&Fe(h.x,h.y,W)?1:1-Zt((W-5)/16,0,1),Q=W+(V?hi():0),ft=Xo.y/620;if(ve.uCut.value=ht===1||h.mode&&!V?0:1,ve.uLow.value+=(Y-ve.uLow.value)*(Nt?1:Math.min(1,m*5)),ve.uPho.value+=((P?1:0)-ve.uPho.value)*Math.min(1,m*6),ve.uFogR.value.set((300+Q*1.8)*ft,(820+Q*3)*ft),P){if(bc-=m,bc<=0){bc=.12;let J=V?hi()*.4:Math.min(260,110+W*.7);qo=h.x+Math.cos(jt)*J,Vs=h.y+Math.sin(jt)*J,Vn.near(qo,Vs,Math.min(Vn.R,(260+Q*1.5)*(h.v>45?.6:1))),wn.near(qo,Vs,Math.min(wn.R,900+Q*4));let[pt,Dt]=Vn.count(),[Wt]=wn.count();!Gn&&pt+Wt===0&&Dt>=5&&(Gn=!0,Ci())}Vn.flush(4),wn.flush(3),Vn.pos(Vs),wn.pos(Vs),ve.uPc.value.set(qo,-Vs,Vn.R,wn.R)}if(ms.visible=V&&fn>1.5,ms.visible){ms.position.set(h.x,W,-h.y),ms.rotation.y=h.a;let J=hi()/Math.sin(Fs())*(o.aspect<1?.03:.024);ms.scale.set(J,1,J)}{let J=C?ht===2?1:h.mode?0:Zt((h.h-9)/16,0,1):0;L.set(L.get()+(J-L.get())*Math.min(1,m*5))}let gt=Zt(h.tm/.28,.25,1);if(tt.scale.setScalar(Rt*gt),at.scale.setScalar(gt),h.mode){at.position.set(h.x,W,-h.y),at.rotation.y=h.a,at.rotation.z=h.pz;let J=at.children[0];J.rotation.x+=(Zt(h.st*h.v*.0055,-.05,.05)-J.rotation.x)*.12;for(let[pt,Dt,Wt]of bt)Wt&&(pt.rotation.y=-h.st*.5),Dt.rotation.z-=h.v*m/.31}tt.position.set(h.x,W,-h.y),tt.rotation.y=h.a;let mt=Math.min(1,m*5),Mt=Zt(Ae.f+(De.up?1:0)-(De.dn?1:0),-1,1),it=W-h.g>.3;ut.rotation.z+=((it?-h.v*.0055-Mt*.075:0)-ut.rotation.z)*mt,ut.rotation.x+=((it?-h.w*(.06+Math.abs(h.v)*.0075)+h.s*.014:0)-ut.rotation.x)*mt,ut.position.y=it?Math.sin(Dr*1.7)*.07:0,h.rot+=((it||h.auto===2||h.vh>0?1:.6)-h.rot)*Math.min(1,m*.9),ae.rotation.y+=m*27*h.rot,Vt.rotation.z+=m*40*h.rot,fe.opacity=.17*h.rot;{let J=h.g,pt=1.5+Math.min(3,(W-J)*.025);de.position.set(h.x,h.mode?W+.05:J+.3,-h.y),de.rotation.set(0,h.mode?h.a:0,0),h.mode?de.scale.set(2.05,1,.98):de.scale.set(pt,1,pt),de.material.opacity=(.4-Math.min(.2,(W-J)*.0016))*(1-ve.uN.value*.6)}No(m),f.position.copy(o.position),_.position.set(Math.round(o.position.x/50)*50,0,Math.round(o.position.z/50)*50),ve.uCar.value.set(h.x,W,-h.y),ve.uDir.value.set(Math.cos(h.a),-Math.sin(h.a)),ve.uTime.value=Dr;{let J=7+W*.6;ve.uSpot.value.set(h.x+Math.cos(h.a)*J,-(h.y+Math.sin(h.a)*J),8+W*.24,h.mode?-1:Zt(1.25-W/260,.3,1)),ve.uBrake.value=h.mode&&(De.dn||Ae.f<-.2)?1:0}let j=ve.uN.value+(ko-ve.uN.value)*Math.min(1,m*2.5);ve.uN.value=Math.abs(j-ko)<.004?ko:j,ve.uFog.value.copy(bp).lerp(wp,ve.uN.value);{let J=(ve.uPho.value<.5||Y>.4)&&ve.uN.value<.98;(Ep++&7)===0&&(N.show(o.position.x,-o.position.z,o.position.y,J),v.shadow(J),y.visible=J,L.show(o.position.x,-o.position.z))}e.render(r,o)}function Fu(m,P){Jt("#kmh").textContent=Math.round(Math.hypot(h.v,h.mode?0:h.s)*3.6),Jt("#alt").textContent=Math.round(h.h),m-_u>170&&(_u=m,mp()),gp(),m-bu>260&&(bu=m,Mp()),m>ze&&(ze=m+2500,fp()),m>Iu&&(Iu=m+(t?48:24),Su()),m>Lu&&h.edge&&(Lu=m+6e3,zs("3D\u3067\u898B\u3089\u308C\u308B\u306E\u306F\u3001\u677F\u6A4B\u533A\u306E\u4E2D\u3067\u3059",2600)),h.edge=!1,!h.mode&&m>Du&&h.wall&&m-h.wall<200&&(Ae.f||De.up)&&(Du=m+7e3,zs(t?"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002\u300C\u4E0A\u6607\u300D\u3067\u8D8A\u3048\u3089\u308C\u307E\u3059":"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002W\u30AD\u30FC\u3067\u4E0A\u6607\u3059\u308B\u3068\u8D8A\u3048\u3089\u308C\u307E\u3059",3e3))}function Ou(m){if(Ac)return;requestAnimationFrame(Ou);let P=Math.max(0,m-vc);vc=m;let V=Math.min(.05,P/1e3);if(Dr+=V,Bu(V),Jn&&Ec(),c&&(c=!1,l(),_n===Jt("#cd")&&wc(0)),_n!==Jt("#cd")&&(!_n&&!Jn?Uu(V):(nn(V),gn(V,Dr)),wc(V),Fu(m,V)),P<400&&(Wo+=P,Mc++,Wo>1e3)){let W=Wo/Mc;Ho=1e3/W,!_n&&!Jn&&!document.hidden&&!window.__noq&&Tp(W),Wo=0,Mc=0}}let Ac=!1,Tc=0,Cp=t?620:860;function Bu(m){if(Tc-=m,Tc<=0){Tc=.15;let P=Math.min(1,Math.abs(h.v)/40);N.want(h.x,h.y,(Cp+Math.min(h.h,300)*(t?.5:1.1))*Zt(Xo.y/620,.6,1),Math.cos(h.a)*P,Math.sin(h.a)*P)}N.step(Jn?6:1)}function Ec(){let m=[[0,0],[170,0],[-170,0],[0,170],[0,-170]],P=m.filter(Y=>N.ready(Jn.x+Y[0],Jn.y+Y[1])).length;if(Jt("#load p").textContent="\u8857\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u2026 "+Math.round(P/m.length*100)+"%",P<m.length&&performance.now()-Jn.t<2e4)return;let V=Jn;Jn=null;let W=V.a===void 0?Lt(V.x,V.y):{x:V.x,y:V.y,a:V.a};ee({x:W.x,y:W.y,a:W.a,h:V.h}),Jt("#load").hidden=!0,Ec.t||(Ec.t=1,zo(0),zs(t?"\u5DE6\u4E0B\u306E\u4E38\u3092\u52D5\u304B\u3057\u305F\u65B9\u3078\u98DB\u3073\u307E\u3059\u3002\u300C\u7740\u9678\u300D\u3092\u62BC\u3059\u3068\u3001\u3059\u3050\u964D\u308A\u3066\u8ECA\u306B\u306A\u308A\u307E\u3059":"\u2191 \u524D\u3078\u3001\u2190 \u2192 \u5411\u304D\u3001W \u4E0A\u6607\u3001S \u4E0B\u964D\u3002R\u30AD\u30FC\u3067\u3059\u3050\u7740\u9678\u3057\u3066\u3001\u8ECA\u306B\u306A\u308A\u307E\u3059",6500),cn.go&&cn.go())}window.__quit=()=>{Ac=!0;try{N.end(),e.dispose(),e.forceContextLoss()}catch{}},Jt("#gl").addEventListener("webglcontextlost",m=>{m.preventDefault(),Ac||mu("3D\u306E\u8868\u793A\u304C\u6B62\u307E\u308A\u307E\u3057\u305F\u3002\u5730\u56F3\u306B\u623B\u3063\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}),Ci();{let m=cn.at,P=m?cu(m[0],m[1]):null;if(P&&!D(P[0],P[1])){let V=Oe||cn.z===void 0||cn.z>=15?null:rt.filter(W=>W.k==="eki").sort((W,Y)=>Math.hypot(W.x-P[0],W.y-P[1])-Math.hypot(Y.x-P[0],Y.y-P[1]))[0];V?Vo(V.x,V.y,V.h):Oe?Vo(P[0],P[1],0):xc(P[0],P[1],Pu,90)}else Oe="",Vo(ks[0].x,ks[0].y,ks[0].h)}requestAnimationFrame(Ou),window.__d={scene:r,car:h,inp:Ae,key:De,put:ee,snap:Lt,setView:zo,night:gc,close:xs,card:_c,segs0:R,CROSS:d,TA:Pe,TB:Ie,U:ve,cam:o,R:e,sim:Uu,draw:wc,hud:Fu,stream:Bu,jump:xc,step:le,back:Go,shown:()=>xu,ray:G,near2:Xe,BR:g,DK:v,WD:N,top:$,SPOT:ks,P1:Vn,P2:wn,toCar:ot,toHeli:_t,surf:X,inB:lt,cross:wt,spine:Et,ST:L,RN:Yt,lines:Au,gz:m=>m?Ii=m:Ii,setPhoto:Os,zoom:Ri,LS:rt,FE:At,gOk:()=>Oo,zset:m=>{qi=fn=m},pm:()=>ci,fps:()=>Ho,pr:()=>s,go:()=>Jn,base:i,main:p,fence:D,open0:It,MT:b,TJ:x,minimap:Su,items:()=>Ze}}})();
