/* three.js r188, MIT License, Copyright 2010-2026 three.js authors (https://threejs.org) */
(()=>{var Pd=0,ou=1,Id=2;var Zo=1,Ld=2,Xr=3,Ni=0,Un=1,pn=2,rr=0,qr=1,au=2,lu=3,cu=4,Jo=5;var or=100,Dd=101,Nd=102,Ud=103,Fd=104,Ko=200,$o=201,Od=202,Bd=203,Yr=204,Zr=205,zd=206,kd=207,Gd=208,Hd=209,Vd=210,Wd=211,Xd=212,qd=213,Yd=214,ul=0,fl=1,dl=2,Is=3,pl=4,ml=5,Js=6,gl=7,hu=0,Zd=1,Jd=2,ji=0,uu=1,fu=2,du=3,pu=4,mu=5,gu=6,xu=7;var vu=300,xs=301,zs=302,jo=303,Qo=304,Ks=1e3,Xi=1001,xl=1002,on=1003,Kl=1004;var _u=1005;var vn=1006,Kd=1007;var vs=1008;var hi=1009,yu=1010,Mu=1011,Jr=1012,$l=1013,Ui=1014,ui=1015,fi=1016,jl=1017,Ql=1018,ar=1020,Su=35902,bu=35899,wu=1021,Au=1022,Fi=1023,Yi=1026,Qi=1027,lr=1028,tc=1029,Oi=1030,ec=1031;var nc=1033,ta=33776,ea=33777,na=33778,ia=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37488,uc=37489,sa=37490,fc=37491,dc=37808,pc=37809,mc=37810,gc=37811,xc=37812,vc=37813,_c=37814,yc=37815,Mc=37816,Sc=37817,bc=37818,wc=37819,Ac=37820,Tc=37821,Ec=36492,Cc=36494,Rc=36495,Pc=36283,Ic=36284,ra=36285,Lc=36286;var bo=2300,vl=2301,cl=2302,$h=2303,jh=2400,Qh=2401,tu=2402;var $d=3200;var Tu=0,jd=1,_s="",ri="srgb",$s="srgb-linear",wo="linear",Ze="srgb";var hl=7680;var Qd=519,tp=512,ep=513,np=514,Eu=515,ip=516,sp=517,Cu=518,Ru=519,rp=35044,Pu=35048;var Iu="300 es",Mi=2e3,Ao=2001;function Jm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Km={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Km.Float16Array=Float16Array);function $m(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function To(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){let i=To("canvas");return i.style.display="block",i}var Yf={},Fr=null;function Lu(...i){let t="THREE."+i.shift();Fr?Fr("log",t,...i):console.log(t,...i)}function ap(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _e(...i){i=ap(i);let t="THREE."+i.shift();if(Fr)Fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Se(...i){i=ap(i);let t="THREE."+i.shift();if(Fr)Fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qi(...i){let t=i.join(" ");t in Yf||(Yf[t]=!0,_e(...i))}function lp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cp={[ul]:ul,[dl]:Js,[pl]:pl,[Is]:ml,[fl]:fl,[Js]:dl,[gl]:gl,[ml]:Is},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wh=Math.PI/180,_l=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function jm(i,t){return(i%t+t)%t}function Ah(i,t,e){return(1-e)*i+e*t}function Dc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Du(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qm(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function t0(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zu=class zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var jt=zu,Ji=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],u=n[s+2],m=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(m!==y||l!==f||h!==p||u!==g){let x=l*f+h*p+u*g+m*y;x<0&&(f=-f,p=-p,g=-g,y=-y,x=-x);let v=1-a;if(x<.9995){let M=Math.acos(x),T=Math.sin(M);v=Math.sin(v*M)/T,a=Math.sin(a*M)/T,l=l*v+f*a,h=h*v+p*a,u=u*v+g*a,m=m*v+y*a}else{l=l*v+f*a,h=h*v+p*a,u=u*v+g*a,m=m*v+y*a;let M=1/Math.sqrt(l*l+h*h+u*u+m*m);l*=M,h*=M,u*=M,m*=M}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],u=n[s+3],m=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*m+l*p-h*f,t[e+1]=l*g+u*f+h*m-a*p,t[e+2]=h*g+u*p+a*f-l*m,t[e+3]=u*g-a*m-l*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),u=a(s/2),m=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*m+h*p*g,this._y=h*p*m-f*u*g,this._z=h*u*g+f*p*m,this._w=h*u*m-f*p*g;break;case"YXZ":this._x=f*u*m+h*p*g,this._y=h*p*m-f*u*g,this._z=h*u*g-f*p*m,this._w=h*u*m+f*p*g;break;case"ZXY":this._x=f*u*m-h*p*g,this._y=h*p*m+f*u*g,this._z=h*u*g+f*p*m,this._w=h*u*m-f*p*g;break;case"ZYX":this._x=f*u*m-h*p*g,this._y=h*p*m+f*u*g,this._z=h*u*g-f*p*m,this._w=h*u*m+f*p*g;break;case"YZX":this._x=f*u*m+h*p*g,this._y=h*p*m+f*u*g,this._z=h*u*g-f*p*m,this._w=h*u*m-f*p*g;break;case"XZY":this._x=f*u*m-h*p*g,this._y=h*p*m-f*u*g,this._z=h*u*g+f*p*m,this._w=h*u*m+f*p*g;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],u=e[6],m=e[10],f=n+a+m;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>m){let p=2*Math.sqrt(1+n-a-m);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>m){let p=2*Math.sqrt(1+a-n-m);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+m-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+o*a+s*h-r*l,this._y=s*u+o*l+r*a-n*h,this._z=r*u+o*h+n*l-s*a,this._w=o*u-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ku=class ku{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),u=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*h+o*m-a*u,this.y=n+l*u+a*h-r*m,this.z=s+l*m+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Th.copy(this).projectOnVector(t),this.sub(Th)}reflect(t){return this.sub(Th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ku.prototype.isVector3=!0;var tt=ku,Th=new tt,Zf=new Ji,Gu=class Gu{constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],u=n[4],m=n[7],f=n[2],p=n[5],g=n[8],y=s[0],x=s[3],v=s[6],M=s[1],T=s[4],S=s[7],D=s[2],A=s[5],_=s[8];return r[0]=o*y+a*M+l*D,r[3]=o*x+a*T+l*A,r[6]=o*v+a*S+l*_,r[1]=h*y+u*M+m*D,r[4]=h*x+u*T+m*A,r[7]=h*v+u*S+m*_,r[2]=f*y+p*M+g*D,r[5]=f*x+p*T+g*A,r[8]=f*v+p*S+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-n*r*u+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],m=u*o-a*h,f=a*l-u*r,p=h*r-o*l,g=e*m+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=m*y,t[1]=(s*h-u*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-h*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(t,e)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-t)),this}translate(t,e){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gu.prototype.isMatrix3=!0;var be=Gu,Eh=new be,Jf=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let i={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ze&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ze&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$s]:{primaries:t,whitePoint:n,transfer:wo,toXYZ:Jf,fromXYZ:Kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:t,whitePoint:n,transfer:Ze,toXYZ:Jf,fromXYZ:Kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),i}var Ne=e0();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=To("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=To("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n0=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ch(s[o].image)):r.push(Ch(s[o]))}else r=Ch(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ch(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var i0=0,Rh=new tt,Gn=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=vn,o=vs,a=Fi,l=hi,h=i.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Kr(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=vu;Gn.DEFAULT_ANISOTROPY=1;var Hu=class Hu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],m=l[8],f=l[1],p=l[5],g=l[9],y=l[2],x=l[6],v=l[10];if(Math.abs(u-f)<.01&&Math.abs(m-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(m+y)<.1&&Math.abs(g+x)<.1&&Math.abs(h+p+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(h+1)/2,S=(p+1)/2,D=(v+1)/2,A=(u+f)/4,_=(m+y)/4,b=(g+x)/4;return T>S&&T>D?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=_/n):S>D?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=b/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=_/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-g)*(x-g)+(m-y)*(m-y)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(m-y)/M,this.z=(f-u)/M,this.w=Math.acos((h+p+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hu.prototype.isVector4=!0;var qe=Hu,Ml=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Eo=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jl=class Jl{constructor(t,e,n,s,r,o,a,l,h,u,m,f,p,g,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,u,m,f,p,g,y,x)}set(t,e,n,s,r,o,a,l,h,u,m,f,p,g,y,x){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=h,v[6]=u,v[10]=m,v[14]=f,v[3]=p,v[7]=g,v[11]=y,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*m,g=a*u,y=a*m;e[0]=l*u,e[4]=-l*m,e[8]=h,e[1]=p+g*h,e[5]=f-y*h,e[9]=-a*l,e[2]=y-f*h,e[6]=g+p*h,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,p=l*m,g=h*u,y=h*m;e[0]=f+y*a,e[4]=g*a-p,e[8]=o*h,e[1]=o*m,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,p=l*m,g=h*u,y=h*m;e[0]=f-y*a,e[4]=-o*m,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=y-f*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,p=o*m,g=a*u,y=a*m;e[0]=l*u,e[4]=g*h-p,e[8]=f*h+y,e[1]=l*m,e[5]=y*h+f,e[9]=p*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*h,g=a*l,y=a*h;e[0]=l*u,e[4]=y-f*m,e[8]=g*m+p,e[1]=m,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=p*m+g,e[10]=f-y*m}else if(t.order==="XZY"){let f=o*l,p=o*h,g=a*l,y=a*h;e[0]=l*u,e[4]=-m,e[8]=h*u,e[1]=f*m+y,e[5]=o*u,e[9]=p*m-g,e[2]=g*m-p,e[6]=a*u,e[10]=y*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s0,t,r0)}lookAt(t,e,n){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Es.crossVectors(n,ii),Es.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Es.crossVectors(n,ii)),Es.normalize(),Da.crossVectors(ii,Es),s[0]=Es.x,s[4]=Da.x,s[8]=ii.x,s[1]=Es.y,s[5]=Da.y,s[9]=ii.y,s[2]=Es.z,s[6]=Da.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],u=n[1],m=n[5],f=n[9],p=n[13],g=n[2],y=n[6],x=n[10],v=n[14],M=n[3],T=n[7],S=n[11],D=n[15],A=s[0],_=s[4],b=s[8],I=s[12],R=s[1],F=s[5],L=s[9],N=s[13],P=s[2],O=s[6],V=s[10],B=s[14],q=s[3],K=s[7],k=s[11],W=s[15];return r[0]=o*A+a*R+l*P+h*q,r[4]=o*_+a*F+l*O+h*K,r[8]=o*b+a*L+l*V+h*k,r[12]=o*I+a*N+l*B+h*W,r[1]=u*A+m*R+f*P+p*q,r[5]=u*_+m*F+f*O+p*K,r[9]=u*b+m*L+f*V+p*k,r[13]=u*I+m*N+f*B+p*W,r[2]=g*A+y*R+x*P+v*q,r[6]=g*_+y*F+x*O+v*K,r[10]=g*b+y*L+x*V+v*k,r[14]=g*I+y*N+x*B+v*W,r[3]=M*A+T*R+S*P+D*q,r[7]=M*_+T*F+S*O+D*K,r[11]=M*b+T*L+S*V+D*k,r[15]=M*I+T*N+S*B+D*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],u=t[2],m=t[6],f=t[10],p=t[14],g=t[3],y=t[7],x=t[11],v=t[15],M=l*p-h*f,T=a*p-h*m,S=a*f-l*m,D=o*p-h*u,A=o*f-l*u,_=o*m-a*u;return e*(y*M-x*T+v*S)-n*(g*M-x*D+v*A)+s*(g*T-y*D+v*_)-r*(g*S-y*A+x*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],u=t[10];return e*(o*u-a*h)-n*(r*u-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],m=t[9],f=t[10],p=t[11],g=t[12],y=t[13],x=t[14],v=t[15],M=e*a-n*o,T=e*l-s*o,S=e*h-r*o,D=n*l-s*a,A=n*h-r*a,_=s*h-r*l,b=u*y-m*g,I=u*x-f*g,R=u*v-p*g,F=m*x-f*y,L=m*v-p*y,N=f*v-p*x,P=M*N-T*L+S*F+D*R-A*I+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(a*N-l*L+h*F)*O,t[1]=(s*L-n*N-r*F)*O,t[2]=(y*_-x*A+v*D)*O,t[3]=(f*A-m*_-p*D)*O,t[4]=(l*R-o*N-h*I)*O,t[5]=(e*N-s*R+r*I)*O,t[6]=(x*S-g*_-v*T)*O,t[7]=(u*_-f*S+p*T)*O,t[8]=(o*L-a*R+h*b)*O,t[9]=(n*R-e*L-r*b)*O,t[10]=(g*A-y*S+v*M)*O,t[11]=(m*S-u*A-p*M)*O,t[12]=(a*I-o*F-l*b)*O,t[13]=(e*F-n*I+s*b)*O,t[14]=(y*T-g*D-x*M)*O,t[15]=(u*D-m*T+f*M)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+n,u*l-s*o,0,h*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,u=o+o,m=a+a,f=r*h,p=r*u,g=r*m,y=o*u,x=o*m,v=a*m,M=l*h,T=l*u,S=l*m,D=n.x,A=n.y,_=n.z;return s[0]=(1-(y+v))*D,s[1]=(p+S)*D,s[2]=(g-T)*D,s[3]=0,s[4]=(p-S)*A,s[5]=(1-(f+v))*A,s[6]=(x+M)*A,s[7]=0,s[8]=(g+T)*_,s[9]=(x-M)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let h=1/o,u=1/a,m=1/l;return Ei.elements[0]*=h,Ei.elements[1]*=h,Ei.elements[2]*=h,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=m,Ei.elements[9]*=m,Ei.elements[10]*=m,e.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Mi,l=!1){let h=this.elements,u=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Mi)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ao)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=m,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mi,l=!1){let h=this.elements,u=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Mi)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ao)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=m,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jl.prototype.isMatrix4=!0;var Qe=Jl,Mr=new tt,Ei=new Qe,s0=new tt(0,0,0),r0=new tt(1,1,1),Es=new tt,Da=new tt,ii=new tt,$f=new Qe,jf=new Ji,Ls=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],u=s[9],m=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $f.makeRotationFromQuaternion(t),this.setFromRotationMatrix($f,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jf.setFromEuler(this),this.setFromQuaternion(jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ls.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o0=0,Qf=new tt,Sr=new Ji,hs=new Qe,Na=new tt,fo=new tt,a0=new tt,l0=new Ji,td=new tt(1,0,0),ed=new tt(0,1,0),nd=new tt(0,0,1),id={type:"added"},c0={type:"removed"},br={type:"childadded",child:null},Ph={type:"childremoved",child:null},Ih=!0,Lh=!0,oi=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new Ls,n=new Ji,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new be}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Ih,this.matrixWorldAutoUpdate=Lh,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(td,t)}rotateY(t){return this.rotateOnAxis(ed,t)}rotateZ(t){return this.rotateOnAxis(nd,t)}translateOnAxis(t,e){return Qf.copy(t).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(td,t)}translateY(t){return this.translateOnAxis(ed,t)}translateZ(t){return this.translateOnAxis(nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(fo,Na,this.up):hs.lookAt(Na,fo,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(hs),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(id),br.child=t,this.dispatchEvent(br),br.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c0),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(id),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,l0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let m=l[h];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),u=o(t.images),m=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ih=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh=t}};oi.DEFAULT_UP=new tt(0,1,0);var Nn=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),v=this._getHandJoint(h,y);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let u=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],f=u.position.distanceTo(m.position),p=.02,g=.005;h.inputState.pinching&&f>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=jm(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dh(o,r,t+1/3),this.g=Dh(o,r,t),this.b=Dh(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=ri){function n(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ri){let n=hp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ri){return Ne.workingToColorSpace(kn.copy(this),t),Math.round(Ue(kn.r*255,0,255))*65536+Math.round(Ue(kn.g*255,0,255))*256+Math.round(Ue(kn.b*255,0,255))}getHexString(t=ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(kn.copy(this),e);let n=kn.r,s=kn.g,r=kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let m=o-a;switch(h=u<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=ri){Ne.workingToColorSpace(kn.copy(this),t);let e=kn.r,n=kn.g,s=kn.b;return t!==ri?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Ws),Ci.s===0&&(Ci.h=Ws.h),Ws.s===0&&(Ws.h=Ci.h);let n=Ah(Ci.h,Ws.h,e),s=Ah(Ci.s,Ws.s,e),r=Ah(Ci.l,Ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Ce;Ce.NAMES=hp;var js=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new tt,us=new tt,Nh=new tt,fs=new tt,wr=new tt,Ar=new tt,sd=new tt,Uh=new tt,Fh=new tt,Oh=new tt,Bh=new qe,zh=new qe,kh=new qe,Ro=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ri.subVectors(s,e),us.subVectors(n,e),Nh.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(us),l=Ri.dot(Nh),h=us.dot(us),u=us.dot(Nh),m=o*h-a*a;if(m===0)return r.set(0,0,0),null;let f=1/m,p=(h*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(o,fs.y),l.addScaledVector(a,fs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Bh.setScalar(0),zh.setScalar(0),kh.setScalar(0),Bh.fromBufferAttribute(t,e),zh.fromBufferAttribute(t,n),kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(zh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(t,e,n,s){return Ri.subVectors(n,e),us.subVectors(t,e),Ri.cross(us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ri.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Ar.subVectors(r,n),Uh.subVectors(t,n);let l=wr.dot(Uh),h=Ar.dot(Uh);if(l<=0&&h<=0)return e.copy(n);Fh.subVectors(t,s);let u=wr.dot(Fh),m=Ar.dot(Fh);if(u>=0&&m<=u)return e.copy(s);let f=l*m-u*h;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(wr,o);Oh.subVectors(t,r);let p=wr.dot(Oh),g=Ar.dot(Oh);if(g>=0&&p<=g)return e.copy(r);let y=p*h-l*g;if(y<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Ar,a);let x=u*g-p*m;if(x<=0&&m-u>=0&&p-g>=0)return sd.subVectors(r,s),a=(m-u)/(m-u+(p-g)),e.copy(s).addScaledVector(sd,a);let v=1/(x+y+f);return o=y*v,a=f*v,e.copy(n).addScaledVector(wr,o).addScaledVector(Ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ki=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(po),Fa.subVectors(this.max,po),Tr.subVectors(t.a,po),Er.subVectors(t.b,po),Cr.subVectors(t.c,po),!Gh(u0,Tr,Er,Cr,Fa)))return!1;Cs.subVectors(Er,Tr),Rs.subVectors(Cr,Er),Xs.subVectors(Tr,Cr);let e=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-Xs.z,Xs.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,Xs.z,0,-Xs.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-Xs.y,Xs.x,0];return Gh(e,Tr,Er,Cr,Fa)?(Oa.crossVectors(Cs,Rs),e=[Oa.x,Oa.y,Oa.z],Gh(e,Tr,Er,Cr,Fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Pi=new tt,Ua=new Ki,Tr=new tt,Er=new tt,Cr=new tt,Cs=new tt,Rs=new tt,Xs=new tt,po=new tt,Fa=new tt,Oa=new tt,qs=new tt,u0=[1,0,0,0,1,0,0,0,1];function Gh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),h=e.dot(qs),u=n.dot(qs);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var xn=new tt,Ba=new jt,f0=0,Ee=class extends Zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rp,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=t!==void 0?Du(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):t0(t,this.array)}};var Po=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Io=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},d0=new Ki,mo=new tt,Hh=new tt,Li=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):d0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mo.subVectors(t,this.center);let e=mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mo.copy(t.center).add(Hh)),this.expandByPoint(mo.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},p0=0,yi=new Qe,Vh=new oi,Rr=new tt,si=new Ki,go=new Ki,Vi=new tt,za=new tt,ka=new tt,Ye=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jm(t)?Io:Po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return Vh.lookAt(t),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,si.min),ka.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(ka)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(za.addVectors(si.min,go.min),ka.addVectors(si.max,go.max),si.expandByPoint(za),si.expandByPoint(ka)):(si.expandByPoint(go.min),si.expandByPoint(go.max))}si.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Vi.fromBufferAttribute(a,h),l&&(Rr.fromBufferAttribute(t,h),Vi.add(Rr)),s=Math.max(s,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new tt,l[I]=new tt;let u=new tt,m=new tt,f=new tt,p=new jt,g=new jt,y=new jt,x=new tt,v=new tt;function M(I,R,F){h[I]=h[R]=h[F]=1,u.fromBufferAttribute(n,I),m.fromBufferAttribute(n,R),f.fromBufferAttribute(n,F),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,F),m.sub(u),f.sub(u),g.sub(p),y.sub(p);let L=1/(g.x*y.y-y.x*g.y);isFinite(L)&&(x.copy(m).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(L),v.copy(f).multiplyScalar(g.x).addScaledVector(m,-y.x).multiplyScalar(L),a[I].add(x),a[R].add(x),a[F].add(x),l[I].add(v),l[R].add(v),l[F].add(v))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,R=T.length;I<R;++I){let F=T[I],L=F.start,N=F.count;for(let P=L,O=Math.min(t.count,L+N);P<O;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new tt,D=new tt,A=new tt,_=new tt;function b(I){A.fromBufferAttribute(s,I),_.copy(A);let R=a[I];S.copy(R),S.sub(A.multiplyScalar(A.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),D.crossVectors(_,R);let L=D.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,L)}for(let I=0,R=n.count;I<R;++I)h[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new tt,r=new tt,o=new tt,a=new tt,l=new tt,h=new tt,u=new tt,m=new tt;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),y=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,x),u.subVectors(o,r),m.subVectors(s,r),u.cross(m),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,x),a.add(u),l.add(u),h.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),m.subVectors(s,r),u.cross(m),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(a,l){let h=a.array,u=a.itemSize,m=a.normalized,f=new h.constructor(l.length*u),p=0,g=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let v=0;v<u;v++)f[g++]=h[p++]}return new Ee(f,u,m)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,m=h.length;u<m;u++){let f=h[u],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let m=0,f=h.length;m<f;m++){let p=h[m];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],m=r[h];for(let f=0,p=m.length;f<p;f++)u.push(m[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let m=o[h];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wh=new tt,m0=new tt,g0=new be,Ii=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wh.subVectors(n,e).cross(m0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||g0.getNormalMatrix(t),s=this.coplanarPoint(Wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},x0=0,Ds=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=qr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yr,this.blendDst=Zr,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ps=new tt,Xh=new tt,Ga=new tt,Ha=new tt,Lo=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xh.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Ha.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ga),a=Ha.dot(this.direction),l=-Ha.dot(Ga),h=Ha.lengthSq(),u=Math.abs(1-o*o),m,f,p,g;if(u>0)if(m=o*l-a,f=o*a-l,g=r*u,m>=0)if(f>=-g)if(f<=g){let y=1/u;m*=y,f*=y,p=m*(m+o*f+2*a)+f*(o*m+f+2*l)+h}else f=r,m=Math.max(0,-(o*f+a)),p=-m*m+f*(f+2*l)+h;else f=-r,m=Math.max(0,-(o*f+a)),p=-m*m+f*(f+2*l)+h;else f<=-g?(m=Math.max(0,-(-o*r+a)),f=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+f*(f+2*l)+h):f<=g?(m=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+h):(m=Math.max(0,-(o*r+a)),f=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+f*(f+2*l)+h);else f=o>0?-r:r,m=Math.max(0,-(o*f+a)),p=-m*m+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Xh).addScaledVector(Ga,f),p}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(a=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,u=a.z,m=t.x-o.x,f=t.y-o.y,p=t.z-o.z,g=e.x-o.x,y=e.y-o.y,x=e.z-o.z,v=n.x-o.x,M=n.y-o.y,T=n.z-o.z,S=Math.abs(l),D=Math.abs(h),A=Math.abs(u),_,b,I,R,F,L,N,P,O,V,B,q;if(S>=D&&S>=A?(I=l,L=m,O=g,q=v,l>=0?(_=h,b=u,R=f,F=p,N=y,P=x,V=M,B=T):(_=u,b=h,R=p,F=f,N=x,P=y,V=T,B=M)):D>=A?(I=h,L=f,O=y,q=M,h>=0?(_=u,b=l,R=p,F=m,N=x,P=g,V=T,B=v):(_=l,b=u,R=m,F=p,N=g,P=x,V=v,B=T)):(I=u,L=p,O=x,q=T,u>=0?(_=l,b=h,R=m,F=f,N=g,P=y,V=v,B=M):(_=h,b=l,R=f,F=m,N=y,P=g,V=M,B=v)),I===0)return null;let K=_/I,k=b/I,W=1/I,Q=R-K*L,mt=F-k*L,it=N-K*O,dt=P-k*O,z=V-K*q,c=B-k*q,et=z*dt-c*it,lt=Q*c-mt*z,ut=it*mt-dt*Q;if(s){if(et<0||lt<0||ut<0)return null}else if((et<0||lt<0||ut<0)&&(et>0||lt>0||ut>0))return null;let nt=et+lt+ut;if(nt===0)return null;let bt=W*(et*L+lt*O+ut*q);return(nt>0?bt<0:bt>0)?null:this.at(bt/nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Di=class extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rd=new Qe,Ys=new Lo,Va=new Li,od=new tt,Wa=new tt,Xa=new tt,qa=new tt,ad=new tt,ld=new tt,cd=new tt,Ya=new jt,Za=new jt,Ja=new jt,qh=new qe,Ka=new qe,hd=new tt,$a=new tt,me=class extends oi{constructor(t=new Ye,e=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ka.setScalar(0);for(let h=0,u=o.length;h<u;h++){let m=l[h];m!==0&&(qh.fromBufferAttribute(o[h],e),a?Ka.addScaledVector(qh,m):Ka.addScaledVector(qh.sub(n),m))}n.add(Ka)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(Va.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Va,od)===null||Ys.origin.distanceToSquared(od)>(t.far-t.near)**2))&&(rd.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(rd),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let x=f[g],v=o[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let S=M,D=T;S<D;S+=3){let A=a.getX(S),_=a.getX(S+1),b=a.getX(S+2);s=ja(this,v,t,n,h,u,m,A,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let x=g,v=y;x<v;x+=3){let M=a.getX(x),T=a.getX(x+1),S=a.getX(x+2);s=ja(this,o,t,n,h,u,m,M,T,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let x=f[g],v=o[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let S=M,D=T;S<D;S+=3){let A=S,_=S+1,b=S+2;s=ja(this,v,t,n,h,u,m,A,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let x=g,v=y;x<v;x+=3){let M=x,T=x+1,S=x+2;s=ja(this,o,t,n,h,u,m,M,T,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function v0(i,t,e,n,s,r,o,a){let l;if(t.side===Un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;$a.copy(a),$a.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo($a);return h<e.near||h>e.far?null:{distance:h,point:$a.clone(),object:i}}function ja(i,t,e,n,s,r,o,a,l,h){i.getVertexAttribute("position",a,Wa),i.getVertexAttribute("position",l,Xa),i.getVertexAttribute("position",h,qa);let u=v0(i,t,e,n,Wa,Xa,qa,hd);if(u){let m=new tt;Ro.getBarycoord(hd,Wa,Xa,qa,m),s&&(i.getVertexAttribute("uv",a,Ya),i.getVertexAttribute("uv",l,Za),i.getVertexAttribute("uv",h,Ja),u.uv=new jt().addScaledVector(Ya,m.x).addScaledVector(Za,m.y).addScaledVector(Ja,m.z)),r&&(i.getVertexAttribute("uv1",a,Ya),i.getVertexAttribute("uv1",l,Za),i.getVertexAttribute("uv1",h,Ja),u.uv1=new jt().addScaledVector(Ya,m.x).addScaledVector(Za,m.y).addScaledVector(Ja,m.z)),o&&(i.getVertexAttribute("normal",a,ad),i.getVertexAttribute("normal",l,ld),i.getVertexAttribute("normal",h,cd),u.normal=new tt().addScaledVector(ad,m.x).addScaledVector(ld,m.y).addScaledVector(cd,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c:h,normal:new tt,materialIndex:0};Ro.getNormal(Wa,Xa,qa,f.normal),u.face=f,u.barycoord=m}return u}var Qs=class extends Gn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=on,u=on,m,f){super(null,o,a,l,h,u,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new Qe,ud=new Qe,Qa=[],fd=new Ki,_0=new Qe,xo=new me,vo=new Li,Ns=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),fd.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),vo.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(n),t.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),ud.multiplyMatrices(n,Pr),xo.matrixWorld=ud,xo.raycast(t,Qa);for(let o=0,a=Qa.length;o<a;o++){let l=Qa[o];l.instanceId=r,l.object=this,e.push(l)}Qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,lr,ui));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zs=new Li,y0=new jt(.5,.5),tl=new tt,tr=class{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],u=r[4],m=r[5],f=r[6],p=r[7],g=r[8],y=r[9],x=r[10],v=r[11],M=r[12],T=r[13],S=r[14],D=r[15];if(s[0].setComponents(h-o,p-u,v-g,D-M).normalize(),s[1].setComponents(h+o,p+u,v+g,D+M).normalize(),s[2].setComponents(h+a,p+m,v+y,D+T).normalize(),s[3].setComponents(h-a,p-m,v-y,D-T).normalize(),n)s[4].setComponents(l,f,x,S).normalize(),s[5].setComponents(h-l,p-f,v-x,D-S).normalize();else if(s[4].setComponents(h-l,p-f,v-x,D-S).normalize(),e===Mi)s[5].setComponents(h+l,p+f,v+x,D+S).normalize();else if(e===Ao)s[5].setComponents(l,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=y0.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new Qe,bl=class i{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new tr),n[s].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new tr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wl=class extends Ds{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Al=new tt,Tl=new tt,pd=new Qe,_o=new Lo,el=new Li,Yh=new tt,md=new tt,El=class extends oi{constructor(t=new Ye,e=new wl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Al.fromBufferAttribute(e,s-1),Tl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Al.distanceTo(Tl);t.setAttribute("lineDistance",new He(n,1))}else _e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;pd.copy(s).invert(),_o.copy(t.ray).applyMatrix4(pd);let a=r/s.getMaxScaleOnAxis(),l=a*a,h=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,x=g-1;y<x;y+=h){let v=u.getX(y),M=u.getX(y+1),T=nl(this,t,_o,l,v,M,y);T&&e.push(T)}if(this.isLineLoop){let y=u.getX(g-1),x=u.getX(p),v=nl(this,t,_o,l,y,x,g-1);v&&e.push(v)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=p,x=g-1;y<x;y+=h){let v=nl(this,t,_o,l,y,y+1,y);v&&e.push(v)}if(this.isLineLoop){let y=nl(this,t,_o,l,g-1,p,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Al.fromBufferAttribute(a,s),Tl.fromBufferAttribute(a,r),e.distanceSqToSegment(Al,Tl,Yh,md)>n)return;Yh.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Yh);if(!(h<t.near||h>t.far))return{distance:h,point:md.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var gd=new tt,xd=new tt,Do=class extends El{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)gd.fromBufferAttribute(e,s),xd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gd.distanceTo(xd);t.setAttribute("lineDistance",new He(n,1))}else _e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var No=class extends Gn{constructor(t=[],e=xs,n,s,r,o,a,l,h,u){super(t,e,n,s,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var gs=class extends Gn{constructor(t,e,n=Ui,s,r,o,a=on,l=on,h,u=Yi,m=1){if(u!==Yi&&u!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,o,a,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Uo=class extends gs{constructor(t,e=Ui,n=xs,s,r,o=on,a=on,l,h=Yi){let u={width:t,height:t,depth:1},m=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fo=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Be=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],m=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(h,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(m,2));function g(y,x,v,M,T,S,D,A,_,b,I){let R=S/_,F=D/b,L=S/2,N=D/2,P=A/2,O=_+1,V=b+1,B=0,q=0,K=new tt;for(let k=0;k<V;k++){let W=k*F-N;for(let Q=0;Q<O;Q++){let mt=Q*R-L;K[y]=mt*M,K[x]=W*T,K[v]=P,h.push(K.x,K.y,K.z),K[y]=0,K[x]=0,K[v]=A>0?1:-1,u.push(K.x,K.y,K.z),m.push(Q/_),m.push(1-k/b),B+=1}}for(let k=0;k<b;k++)for(let W=0;W<_;W++){let Q=f+W+O*k,mt=f+W+O*(k+1),it=f+(W+1)+O*(k+1),dt=f+(W+1)+O*k;l.push(Q,mt,dt),l.push(mt,it,dt),q+=6}a.addGroup(p,q,I),p+=q,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Us=class i extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new tt,u=new jt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,f=3;m<=e;m++,f+=3){let p=n+m/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],f=[],p=[],g=0,y=[],x=n/2,v=0;M(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(p,2));function M(){let S=new tt,D=new tt,A=0,_=(e-t)/n;for(let b=0;b<=r;b++){let I=[],R=b/r,F=R*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,P=N*l+a,O=Math.sin(P),V=Math.cos(P);D.x=F*O,D.y=-R*n+x,D.z=F*V,m.push(D.x,D.y,D.z),S.set(O,_,V).normalize(),f.push(S.x,S.y,S.z),p.push(N,1-R),I.push(g++)}y.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=y[I][b],F=y[I+1][b],L=y[I+1][b+1],N=y[I][b+1];(t>0||I!==0)&&(u.push(R,F,N),A+=3),(e>0||I!==r-1)&&(u.push(F,L,N),A+=3)}h.addGroup(v,A,0),v+=A}function T(S){let D=g,A=new jt,_=new tt,b=0,I=S===!0?t:e,R=S===!0?1:-1;for(let L=1;L<=s;L++)m.push(0,x*R,0),f.push(0,R,0),p.push(.5,.5),g++;let F=g;for(let L=0;L<=s;L++){let P=L/s*l+a,O=Math.cos(P),V=Math.sin(P);_.x=I*V,_.y=x*R,_.z=I*O,m.push(_.x,_.y,_.z),f.push(0,R,0),A.x=O*.5+.5,A.y=V*.5*R+.5,p.push(A.x,A.y),g++}for(let L=0;L<s;L++){let N=D+L,P=F+L;S===!0?u.push(P,P+1,N):u.push(P+1,P,N),b+=3}h.addGroup(v,b,S===!0?1:2),v+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cl=class i extends Ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new tt,S=new tt,D=new tt;for(let A=0;A<e.length;A+=3)p(e[A+0],T),p(e[A+1],S),p(e[A+2],D),l(T,S,D,M)}function l(M,T,S,D){let A=D+1,_=[];for(let b=0;b<=A;b++){_[b]=[];let I=M.clone().lerp(S,b/A),R=T.clone().lerp(S,b/A),F=A-b;for(let L=0;L<=F;L++)L===0&&b===A?_[b][L]=I:_[b][L]=I.clone().lerp(R,L/F)}for(let b=0;b<A;b++)for(let I=0;I<2*(A-b)-1;I++){let R=Math.floor(I/2);I%2===0?(f(_[b][R+1]),f(_[b+1][R]),f(_[b][R])):(f(_[b][R+1]),f(_[b+1][R+1]),f(_[b+1][R]))}}function h(M){let T=new tt;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(M),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function u(){let M=new tt;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let S=x(M)/2/Math.PI+.5,D=v(M)/Math.PI+.5;o.push(S,1-D)}g(),m()}function m(){for(let M=0;M<o.length;M+=6){let T=o[M+0],S=o[M+2],D=o[M+4],A=Math.max(T,S,D),_=Math.min(T,S,D);A>.9&&_<.1&&(T<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),D<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,T){let S=M*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function g(){let M=new tt,T=new tt,S=new tt,D=new tt,A=new jt,_=new jt,b=new jt;for(let I=0,R=0;I<r.length;I+=9,R+=6){M.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),A.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),D.copy(M).add(T).add(S).divideScalar(3);let F=x(D);y(A,R+0,M,F),y(_,R+2,T,F),y(b,R+4,S,F)}}function y(M,T,S,D){D<0&&M.x===1&&(o[T]=M.x-1),S.x===0&&S.z===0&&(o[T]=D/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function v(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new jt:new tt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new tt,s=[],r=[],o=[],a=new tt,l=new Qe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new tt)}r[0]=new tt,o[0]=new tt;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ue(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ue(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends li{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,p=h-this.aY;l=f*u-p*m+this.aX,h=f*m+p*u+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rl=class extends zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,u,m){let f=(o-r)/h-(a-r)/(h+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+m)+(l-a)/m;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vd=new tt,_d=new tt,Zh=new Nu,Jh=new Nu,Kh=new Nu,Pl=class extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new tt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(_d.subVectors(s[0],s[1]).add(s[0]),h=_d);let m=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(m),p),y=Math.pow(m.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),x<1e-4&&(x=y),Zh.initNonuniformCatmullRom(h.x,m.x,f.x,u.x,g,y,x),Jh.initNonuniformCatmullRom(h.y,m.y,f.y,u.y,g,y,x),Kh.initNonuniformCatmullRom(h.z,m.z,f.z,u.z,g,y,x)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(h.x,m.x,f.x,u.x,this.tension),Jh.initCatmullRom(h.y,m.y,f.y,u.y,this.tension),Kh.initCatmullRom(h.z,m.z,f.z,u.z,this.tension));return n.set(Zh.calc(l),Jh.calc(l),Kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function M0(i,t){let e=1-i;return e*e*t}function S0(i,t){return 2*(1-i)*i*t}function b0(i,t){return i*i*t}function Mo(i,t,e,n){return M0(i,t)+S0(i,e)+b0(i,n)}function w0(i,t){let e=1-i;return e*e*e*t}function A0(i,t){let e=1-i;return 3*e*e*i*t}function T0(i,t){return 3*(1-i)*i*i*t}function E0(i,t){return i*i*i*t}function So(i,t,e,n,s){return w0(i,t)+A0(i,e)+T0(i,n)+E0(i,s)}var Oo=class extends li{constructor(t=new jt,e=new jt,n=new jt,s=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(So(t,s.x,r.x,o.x,a.x),So(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Il=class extends li{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(So(t,s.x,r.x,o.x,a.x),So(t,s.y,r.y,o.y,a.y),So(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends li{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends li{constructor(t=new tt,e=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends li{constructor(t=new jt,e=new jt,n=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,s.x,r.x,o.x),Mo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends li{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,s.x,r.x,o.x),Mo(t,s.y,r.y,o.y),Mo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(yd(a,l.x,h.x,u.x,m.x),yd(a,l.y,h.y,u.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new jt().fromArray(s))}return this}},Md=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Pl,CubicBezierCurve:Oo,CubicBezierCurve3:Il,EllipseCurve:zr,LineCurve:Bo,LineCurve3:Ll,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Dl,SplineCurve:ko}),Nl=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Md[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let u=l[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Md[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Go=class extends Nl{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Bo(this.currentPoint.clone(),new jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zo(this.currentPoint.clone(),new jt(t,e),new jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Oo(this.currentPoint.clone(),new jt(t,e),new jt(n,s),new jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ko(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let h=new zr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},er=class extends Go{constructor(t){super(t),this.uuid=Kr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Go().fromJSON(s))}return this}};function C0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=up(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=D0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,m=l;for(let f=e;f<s;f+=e){let p=i[f],g=i[f+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>m&&(m=g)}h=Math.max(u-a,m-l),h=h!==0?32767/h:0}return Ho(r,o,e,a,l,h,0),o}function up(i,t,e,n,s){let r;if(s===W0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Sd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Sd(o/n|0,i[o],i[o+1],r);return r&&kr(r,r.next)&&(Wo(r),r=r.next),r}function nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(kr(e,e.next)||rn(e.prev,e,e.next)===0)){if(Wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ho(i,t,e,n,s,r,o){if(!i)return;!o&&r&&B0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?P0(i,n,s,r):R0(i)){t.push(l.i,i.i,h.i),Wo(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=I0(nr(i),t),Ho(i,t,e,n,s,r,2)):o===2&&L0(i,t,e,n,s,r):Ho(nr(i),t,e,n,s,r,1);break}}}function R0(i){let t=i.prev,e=i,n=i.next;if(rn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,u=Math.min(s,r,o),m=Math.min(a,l,h),f=Math.max(s,r,o),p=Math.max(a,l,h),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=m&&g.y<=p&&yo(s,a,r,l,o,h,g.x,g.y)&&rn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function P0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,u=s.y,m=r.y,f=o.y,p=Math.min(a,l,h),g=Math.min(u,m,f),y=Math.max(a,l,h),x=Math.max(u,m,f),v=eu(p,g,t,e,n),M=eu(y,x,t,e,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=v&&S&&S.z<=M;){if(T.x>=p&&T.x<=y&&T.y>=g&&T.y<=x&&T!==s&&T!==o&&yo(a,u,l,m,h,f,T.x,T.y)&&rn(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=p&&S.x<=y&&S.y>=g&&S.y<=x&&S!==s&&S!==o&&yo(a,u,l,m,h,f,S.x,S.y)&&rn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=v;){if(T.x>=p&&T.x<=y&&T.y>=g&&T.y<=x&&T!==s&&T!==o&&yo(a,u,l,m,h,f,T.x,T.y)&&rn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=M;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=x&&S!==s&&S!==o&&yo(a,u,l,m,h,f,S.x,S.y)&&rn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function I0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!kr(n,s)&&dp(n,e,e.next,s)&&Vo(n,s)&&Vo(s,n)&&(t.push(n.i,e.i,s.i),Wo(e),Wo(e.next),e=i=s),e=e.next}while(e!==i);return nr(e)}function L0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&G0(o,a)){let l=pp(o,a);o=nr(o,o.next),l=nr(l,l.next),Ho(o,t,e,n,s,r,0),Ho(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function D0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=up(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(k0(h))}s.sort(N0);for(let r=0;r<s.length;r++)e=U0(s[r],e);return e}function N0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function U0(i,t){let e=F0(i,t);if(!e)return t;let n=pp(e,i);return nr(n,n.next),nr(e,e.next)}function F0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(kr(i,e))return e;do{if(kr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,h=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fp(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);Vo(e,i)&&(m<u||m===u&&(e.x>o.x||e.x===o.x&&O0(o,e)))&&(o=e,u=m)}e=e.next}while(e!==a);return o}function O0(i,t){return rn(i.prev,i,t.prev)<0&&rn(t.next,i,i.next)<0}function B0(i,t,e,n){let s=i;do s.z===0&&(s.z=eu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,z0(s)}function z0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function eu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function k0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function yo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&fp(i,t,e,n,s,r,o,a)}function G0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!H0(i,t)&&(Vo(i,t)&&Vo(t,i)&&V0(i,t)&&(rn(i.prev,i,t.prev)||rn(i,t.prev,t))||kr(i,t)&&rn(i.prev,i,i.next)>0&&rn(t.prev,t,t.next)>0)}function rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function kr(i,t){return i.x===t.x&&i.y===t.y}function dp(i,t,e,n){let s=sl(rn(i,t,e)),r=sl(rn(i,t,n)),o=sl(rn(e,n,i)),a=sl(rn(e,n,t));return!!(s!==r&&o!==a||s===0&&il(i,e,t)||r===0&&il(i,n,t)||o===0&&il(e,i,n)||a===0&&il(e,t,n))}function il(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sl(i){return i>0?1:i<0?-1:0}function H0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vo(i,t){return rn(i.prev,i,i.next)<0?rn(i,t,i.next)>=0&&rn(i,i.prev,t)>=0:rn(i,t,i.prev)<0||rn(i,i.next,t)<0}function V0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pp(i,t){let e=nu(i.i,i.x,i.y),n=nu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sd(i,t,e,n){let s=nu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function W0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var iu=class{static triangulate(t,e,n=2){return C0(t,e,n)}},Ur=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bd(t),wd(n,t);let o=t.length;e.forEach(bd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,wd(n,e[l]);let a=iu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ir=class i extends Cl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var sr=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,u=l+1,m=t/a,f=e/l,p=[],g=[],y=[],x=[];for(let v=0;v<u;v++){let M=v*f-o;for(let T=0;T<h;T++){let S=T*m-r;g.push(S,-M,0),y.push(0,0,1),x.push(T/a),x.push(1-v/l)}}for(let v=0;v<l;v++)for(let M=0;M<a;M++){let T=M+h*v,S=M+h*(v+1),D=M+1+h*(v+1),A=M+1+h*v;p.push(T,S,A),p.push(S,D,A)}this.setIndex(p),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gr=class i extends Ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],h=[],u=[],m=t,f=(e-t)/s,p=new tt,g=new jt;for(let y=0;y<=s;y++){for(let x=0;x<=n;x++){let v=r+x/n*o;p.x=m*Math.cos(v),p.y=m*Math.sin(v),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,u.push(g.x,g.y)}m+=f}for(let y=0;y<s;y++){let x=y*(n+1);for(let v=0;v<n;v++){let M=v+x,T=M,S=M+n+1,D=M+n+2,A=M+1;a.push(T,S,A),a.push(S,D,A)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hr=class i extends Ye{constructor(t=new er([new jt(0,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function h(u){let m=s.length/3,f=u.extractPoints(e),p=f.shape,g=f.holes;Ur.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,v=g.length;x<v;x++){let M=g[x];Ur.isClockWise(M)===!0&&(g[x]=M.reverse())}let y=Ur.triangulateShape(p,g);for(let x=0,v=g.length;x<v;x++){let M=g[x];p=p.concat(M)}for(let x=0,v=p.length;x<v;x++){let M=p[x];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let x=0,v=y.length;x<v;x++){let M=y[x],T=M[0]+m,S=M[1]+m,D=M[2]+m;n.push(T,S,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return X0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function X0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var $i=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,u=[],m=new tt,f=new tt,p=[],g=[],y=[],x=[];for(let v=0;v<=n;v++){let M=[],T=v/n,S=o+T*a,D=t*Math.cos(S),A=Math.sqrt(t*t-D*D),_=0;v===0&&o===0?_=.5/e:v===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let I=b/e,R=s+I*r;m.x=-A*Math.cos(R),m.y=D,m.z=A*Math.sin(R),g.push(m.x,m.y,m.z),f.copy(m).normalize(),y.push(f.x,f.y,f.z),x.push(I+_,1-T),M.push(h++)}u.push(M)}for(let v=0;v<n;v++)for(let M=0;M<e;M++){let T=u[v][M+1],S=u[v][M],D=u[v+1][M],A=u[v+1][M+1];(v!==0||o>0)&&p.push(T,S,A),(v!==n-1||l<Math.PI)&&p.push(S,D,A)}this.setIndex(p),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ad(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function q0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var mp={clone:cr,merge:Hn},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ul=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fl=class extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ol=class extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ir(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,a=2*e-n;break;case tu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:o=t,l=2*n-e;break;case tu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,x=y*g,v=-f*x+2*f*y-f*g,M=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*g+1,T=(-1-p)*x+(1.5+p)*y+.5*g,S=p*x-p*y;for(let D=0;D!==a;++D)r[D]=v*o[u+D]+M*o[h+D]+T*o[l+D]+S*o[m+D];return r}},zl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=(n-e)/(s-e),m=1-u;for(let f=0;f!==a;++f)r[f]=o[h+f]*m+o[l+f]*u;return r}},kl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gl=class extends Fs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this.inTangents,m=this.outTangents;if(!u||!m){let g=(n-e)/(s-e),y=1-g;for(let x=0;x!==a;++x)r[x]=o[h+x]*y+o[l+x]*g;return r}let f=a*2,p=t-1;for(let g=0;g!==a;++g){let y=o[h+g],x=o[l+g],v=p*f+g*2,M=m[v],T=m[v+1],S=t*f+g*2,D=u[S],A=u[S+1],_=K0(n,e,M,D,s);r[g]=gp(_,y,T,A,x)}return r}};function gp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function J0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function K0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=gp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=J0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ir(e,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ir(t.times,Array),values:Ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),rl(t.settings)&&(n.settings={inTangents:Ir(t.settings.inTangents,Array),outTangents:Ir(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bo:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case $h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;rl(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;rl(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$m(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){Se("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)l=!0;else{let m=a*n,f=m-n,p=m+n;for(let g=0;g!==n;++g){let y=e[m+g];if(y!==e[f+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[m+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=vl;var Os=class extends ci{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=bo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="color";var Vl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="number";var Wl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Ji.slerpFlat(r,0,o,h-a,o,h,l);return r}},Xo=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends ci{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=bo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="vector";var ql=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return h.push(u,m),this},this.removeHandler=function(u){let m=h.indexOf(u);return m!==-1&&h.splice(m,2),this},this.getHandler=function(u){for(let m=0,f=h.length;m<f;m+=2){let p=h[m],g=h[m+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xp=new ql,Yl=class{constructor(t){this.manager=t!==void 0?t:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ol=new tt,al=new Ji,Wi=new tt,qo=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,al,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ol,al,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ps=new tt,Cd=new jt,Rd=new jt,Zn=class extends qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,Cd,Rd),e.subVectors(Rd,Cd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vr=class extends qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Yo=class extends Ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lr=-90,Dr=1,Wr=class extends oi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new Zn(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let o=new Zn(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new Zn(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let l=new Zn(Lr,Dr,t,e);l.layers=this.layers,this.add(l);let h=new Zn(Lr,Dr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(m,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zl=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fu="\\[\\]\\.:\\/",$0=new RegExp("["+Fu+"]","g"),Ou="[^"+Fu+"]",j0="[^"+Fu.replace("\\.","")+"]",Q0=/((?:WC+[\/:])*)/.source.replace("WC",Ou),tg=/(WCOD+)?/.source.replace("WCOD",j0),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),ig=new RegExp("^"+Q0+tg+eg+ng+"$"),sg=["material","materials","bones","map"],ll=["__proto__","constructor","prototype"],su=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($0,"")}static parseTrackName(t){let e=ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(ll.includes(n)||ll.includes(e.objectIndex)||ll.includes(s)||ll.includes(r)){Se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;Se("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=su;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cy=new Float32Array(1);var Vu=class Vu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vu.prototype.isMatrix2=!0;var ru=Vu;function Bu(i,t,e,n){let s=rg(n);switch(e){case wu:return i*t;case lr:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case Au:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(t,8)/2;case ac:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:case sa:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ra:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rg(i){switch(i){case hi:case yu:return{byteLength:1,components:1};case Jr:case Mu:case fi:return{byteLength:2,components:1};case jl:case Ql:return{byteLength:2,components:4};case Ui:case $l:case ui:return{byteLength:4,components:1};case Su:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ag(i){let t=new WeakMap;function e(l,h){let u=l.array,m=l.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,m),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,u){let m=h.array,f=h.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,m);else{f.sort(s);let p=0;for(let g=1;g<f.length;g++){let y=f[p],x=f[g];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++p,f[p]=x)}f.length=p+1;for(let g=0,y=f.length;g<y;g++){let x=f[g];i.bufferSubData(u,x.start*m.BYTES_PER_ELEMENT,m,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:r,remove:o,update:a}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ig=`#define PI 3.141592653589793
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
} // validated`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qg=`#ifdef USE_ANISOTROPY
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sx=`PhysicalMaterial material;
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
#endif`,rx=`uniform sampler2D dfgLUT;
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
}`,ox=`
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xx=`#if defined( USE_POINTS_UV )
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
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Px=`#ifdef USE_NORMALMAP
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
#endif`,Ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qx=`float getShadowMask() {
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
}`,Yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform float backgroundBlurriness;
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`uniform float scale;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,Sv=`uniform vec3 diffuse;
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
}`,bv=`#define LAMBERT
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
}`,wv=`#define LAMBERT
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
}`,Av=`#define MATCAP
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
}`,Tv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Cv=`#define NORMAL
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
}`,Rv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Uv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,zv=`uniform float rotation;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:hg,alphamap_pars_fragment:ug,alphatest_fragment:fg,alphatest_pars_fragment:dg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:vg,beginnormal_vertex:_g,bsdfs:yg,iridescence_fragment:Mg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:bg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Tg,color_fragment:Eg,color_pars_fragment:Cg,color_pars_vertex:Rg,color_vertex:Pg,common:Ig,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Dg,displacementmap_vertex:Ng,emissivemap_fragment:Ug,emissivemap_pars_fragment:Fg,colorspace_fragment:Og,colorspace_pars_fragment:Bg,envmap_fragment:zg,envmap_common_pars_fragment:kg,envmap_pars_fragment:Gg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Qg,envmap_vertex:Vg,fog_vertex:Wg,fog_pars_vertex:Xg,fog_fragment:qg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Jg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:$g,lights_pars_begin:jg,lights_toon_fragment:tx,lights_toon_pars_fragment:ex,lights_phong_fragment:nx,lights_phong_pars_fragment:ix,lights_physical_fragment:sx,lights_physical_pars_fragment:rx,lights_fragment_begin:ox,lights_fragment_maps:ax,lights_fragment_end:lx,lightprobes_pars_fragment:cx,logdepthbuf_fragment:hx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:dx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:xx,metalnessmap_fragment:vx,metalnessmap_pars_fragment:_x,morphinstance_vertex:yx,morphcolor_vertex:Mx,morphnormal_vertex:Sx,morphtarget_pars_vertex:bx,morphtarget_vertex:wx,normal_fragment_begin:Ax,normal_fragment_maps:Tx,normal_pars_fragment:Ex,normal_pars_vertex:Cx,normal_vertex:Rx,normalmap_pars_fragment:Px,clearcoat_normal_fragment_begin:Ix,clearcoat_normal_fragment_maps:Lx,clearcoat_pars_fragment:Dx,iridescence_pars_fragment:Nx,opaque_fragment:Ux,packing:Fx,premultiplied_alpha_fragment:Ox,project_vertex:Bx,dithering_fragment:zx,dithering_pars_fragment:kx,roughnessmap_fragment:Gx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Wx,shadowmap_vertex:Xx,shadowmask_pars_fragment:qx,skinbase_vertex:Yx,skinning_pars_vertex:Zx,skinning_vertex:Jx,skinnormal_vertex:Kx,specularmap_fragment:$x,specularmap_pars_fragment:jx,tonemapping_fragment:Qx,tonemapping_pars_fragment:tv,transmission_fragment:ev,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:ov,background_vert:av,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:hv,cube_vert:uv,cube_frag:fv,depth_vert:dv,depth_frag:pv,distance_vert:mv,distance_frag:gv,equirect_vert:xv,equirect_frag:vv,linedashed_vert:_v,linedashed_frag:yv,meshbasic_vert:Mv,meshbasic_frag:Sv,meshlambert_vert:bv,meshlambert_frag:wv,meshmatcap_vert:Av,meshmatcap_frag:Tv,meshnormal_vert:Ev,meshnormal_frag:Cv,meshphong_vert:Rv,meshphong_frag:Pv,meshphysical_vert:Iv,meshphysical_frag:Lv,meshtoon_vert:Dv,meshtoon_frag:Nv,points_vert:Uv,points_frag:Fv,shadow_vert:Ov,shadow_frag:Bv,sprite_vert:zv,sprite_frag:kv},la=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new No(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:rr});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=vn),new Wr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new me(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xs||t.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oc(i,t,e){return new la(i,{minFilter:vs,generateMipmaps:t,type:fi,colorSpace:$s,depthBuffer:e})}function jr(i,t,e){return new nn({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Un,blending:rr,depthTest:!1,depthWrite:!1})}function vp(i){return jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _p(i){return jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gv=256,yp=256,Hv=512,qu=class{constructor(t){this._cubeMapGenerator=new Fc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Dc(6/r),16),Gv),a=Math.min(2*o,yp),l=2/a,h=2/o,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Oc(o,!1,!1),n.texture.minFilter=vn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Vv());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(m.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xs||t.mapping===zs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dc(s),yp),Hv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Vv(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},es={basic:{uniforms:Hn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Hn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Hn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Hn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Hn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Hn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Hn([qt.points,qt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Hn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Hn([qt.common,qt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Hn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Hn([qt.sprite,qt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Hn([qt.common,qt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Hn([qt.lights,qt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};es.physical={uniforms:Hn([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Nc={r:0,b:0,g:0},Wv=new Qe,kp=new be;kp.set(-1,0,0,0,1,0,0,0,1);function Xv(i,t,e,n,s,r){let o=new Ce(0),a=s===!0?0:1,l,h,u=null,m=0,f=null,p=new WeakMap,g=null;function y(D){let A=D.isScene===!0?D.background:null;if(A&&A.isTexture){let _=A.mapping;(_===xs||_===zs||_===jo||_===Qo)&&D.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=x(D):A=t.get(A)}return A}function x(D){let A=D.background,_=p.get(D);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(D,_));let b=D.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==b){let I=A.image;if(!(I&&(A.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new qu(i)),_.renderTarget=g.fromTexture(A,b,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function v(D){let A=!1,_=y(D);_===null?T(o,a):_&&_.isColor&&(T(_,1),A=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(D,A){let _=y(A);_&&_.isCubeTexture?(h===void 0&&(h=new me(new Be(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:cr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(kp),h.material.toneMapped=Ne.getTransfer(_.colorSpace)!==Ze,(u!==_||m!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,m=_.version,f=i.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new me(new sr(2,2),new nn({name:"BackgroundMaterial",uniforms:cr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(_.colorSpace)!==Ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||m!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,m=_.version,f=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function T(D,A){D.getRGB(Nc,Uu(i)),e.buffers.color.setClear(Nc.r,Nc.g,Nc.b,A,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(D,A=1){o.set(D),a=A,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,T(o,a)},render:v,addToRenderList:M,dispose:S}}function qv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(F,L,N,P,O){let V=!1,B=m(F,P,N,L);r!==B&&(r=B,h(r.object)),V=p(F,P,N,O),V&&g(F,P,N,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(F,L,N,P),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function h(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function m(F,L,N,P){let O=P.wireframe===!0,V=n[L.id];V===void 0&&(V={},n[L.id]=V);let B=F.isInstancedMesh===!0?F.id:0,q=V[B];q===void 0&&(q={},V[B]=q);let K=q[N.id];K===void 0&&(K={},q[N.id]=K);let k=K[O];return k===void 0&&(k=f(l()),K[O]=k),k}function f(F){let L=[],N=[],P=[];for(let O=0;O<e;O++)L[O]=0,N[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:P,object:F,attributes:{},index:null}}function p(F,L,N,P){let O=r.attributes,V=L.attributes,B=0,q=N.getAttributes();for(let K in q)if(q[K].location>=0){let W=O[K],Q=V[K];if(Q===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),W===void 0||W.attribute!==Q||Q&&W.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(F,L,N,P){let O={},V=L.attributes,B=0,q=N.getAttributes();for(let K in q)if(q[K].location>=0){let W=V[K];W===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(W=F.instanceColor));let Q={};Q.attribute=W,W&&W.data&&(Q.data=W.data),O[K]=Q,B++}r.attributes=O,r.attributesNum=B,r.index=P}function y(){let F=r.newAttributes;for(let L=0,N=F.length;L<N;L++)F[L]=0}function x(F){v(F,0)}function v(F,L){let N=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;N[F]=1,P[F]===0&&(i.enableVertexAttribArray(F),P[F]=1),O[F]!==L&&(i.vertexAttribDivisor(F,L),O[F]=L)}function M(){let F=r.newAttributes,L=r.enabledAttributes;for(let N=0,P=L.length;N<P;N++)L[N]!==F[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function T(F,L,N,P,O,V,B){B===!0?i.vertexAttribIPointer(F,L,N,O,V):i.vertexAttribPointer(F,L,N,P,O,V)}function S(F,L,N,P){y();let O=P.attributes,V=N.getAttributes(),B=L.defaultAttributeValues;for(let q in V){let K=V[q];if(K.location>=0){let k=O[q];if(k===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(k=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(k=F.instanceColor)),k!==void 0){let W=k.normalized,Q=k.itemSize,mt=t.get(k);if(mt===void 0)continue;let it=mt.buffer,dt=mt.type,z=mt.bytesPerElement,c=dt===i.INT||dt===i.UNSIGNED_INT||k.gpuType===$l;if(k.isInterleavedBufferAttribute){let et=k.data,lt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,ut=k.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let nt=0;nt<K.locationSize;nt++)v(K.location+nt,et.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let nt=0;nt<K.locationSize;nt++)x(K.location+nt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let nt=0;nt<K.locationSize;nt++)T(K.location+nt,Q/K.locationSize,dt,W,lt*z,(ut+Q/K.locationSize*nt)*z,c)}else{if(k.isInstancedBufferAttribute){for(let et=0;et<K.locationSize;et++)v(K.location+et,k.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let et=0;et<K.locationSize;et++)x(K.location+et);i.bindBuffer(i.ARRAY_BUFFER,it);for(let et=0;et<K.locationSize;et++)T(K.location+et,Q/K.locationSize,dt,W,Q*z,Q/K.locationSize*et*z,c)}}else if(B!==void 0){let W=B[q];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(K.location,W);break;case 3:i.vertexAttrib3fv(K.location,W);break;case 4:i.vertexAttrib4fv(K.location,W);break;default:i.vertexAttrib1fv(K.location,W)}}}}M()}function D(){I();for(let F in n){let L=n[F];for(let N in L){let P=L[N];for(let O in P){let V=P[O];for(let B in V)u(V[B].object),delete V[B];delete P[O]}}delete n[F]}}function A(F){if(n[F.id]===void 0)return;let L=n[F.id];for(let N in L){let P=L[N];for(let O in P){let V=P[O];for(let B in V)u(V[B].object),delete V[B];delete P[O]}}delete n[F.id]}function _(F){for(let L in n){let N=n[L];for(let P in N){let O=N[P];if(O[F.id]===void 0)continue;let V=O[F.id];for(let B in V)u(V[B].object),delete V[B];delete O[F.id]}}}function b(F){for(let L in n){let N=n[L],P=F.isInstancedMesh===!0?F.id:0,O=N[P];if(O!==void 0){for(let V in O){let B=O[V];for(let q in B)u(B[q].object),delete B[q];delete O[V]}delete N[P],Object.keys(N).length===0&&delete n[L]}}}function I(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:x,disableUnusedAttributes:M}}function Yv(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Zv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==hi&&_!==ui&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(_e("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:D,samples:A}}function Jv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ii,a=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let p=m.length!==0||f||n!==0||s;return s=f,n=m.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=u(m,f,0)},this.setState=function(m,f,p){let g=m.clippingPlanes,y=m.clipIntersection,x=m.clipShadows,v=i.get(m);if(!s||g===null||g.length===0||r&&!x)r?u(null):h();else{let M=r?0:n,T=M*4,S=v.clippingState||null;l.value=S,S=u(g,f,T,p);for(let D=0;D!==T;++D)S[D]=e[D];v.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(m,f,p,g){let y=m!==null?m.length:0,x=null;if(y!==0){if(x=l.value,g!==!0||x===null){let v=p+y*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<v)&&(x=new Float32Array(v));for(let T=0,S=p;T!==y;++T,S+=4)o.copy(m[T]).applyMatrix4(M,a),o.normal.toArray(x,S),x[S+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var Mp=256,Kv=3,$v=20,Gp=256,Hp=16,jv=3,Qv=new tt,t_=new Ce,Bc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qv}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(t_));let x=new Wr(n,s,u);return x.position.copy(a),x.update(l,t),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mp,Dc(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===zs?this._setSize(t.image.length===0?Mp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oc(t,!1,!1),n=Math.log2(t)-Kv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=n_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-jv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Gp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=i_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function e_(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gp}u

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
	`)}function n_(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hp}},`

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
	`)}function i_(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$v}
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
	`)}function s_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===jo||p===Qo)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new la(g.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",h),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===jo||p===Qo,y=p===xs||p===zs;if(g||y){let x=e.get(f),v=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Bc(i)),x=g?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let M=f.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Bc(i)),x=g?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}function a(f,p){return p===jo?f.mapping=xs:p===Qo&&(f.mapping=zs),f}function l(f){let p=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&p++;return p===g}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function r_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function o_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function h(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function u(g){let y=g.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function m(g){let y=g.index,x=g.attributes.position,v=0;if(x===void 0)return;let M=y!==null?y.count:x.count-1,T=x.count>=65535?Io:Po,S=new T(Math.ceil(M/3)*6,1),D=S.array;if(y!==null){let _=y.array;v=y.version;for(let b=0,I=0;b<M;b+=3){let R=_[b+0],F=_[b+1],L=_[b+2];D[I++]=R,D[I++]=F,D[I++]=F,D[I++]=L,D[I++]=L,D[I++]=R}}else{v=x.version;for(let _=0,b=0;_<M;_+=3){let I=_+0,R=_+1,F=_+2;D[b++]=I,D[b++]=R,D[b++]=R,D[b++]=F,D[b++]=F,D[b++]=I}}S.version=v;let A=r.get(g);A&&t.remove(A),r.set(g,S)}function f(g){let y=r.get(g);if(y){let x=g.index;x!==null&&y.version<x.version&&m(g)}else m(g);return r.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:h,update:u,getWireframeAttribute:f,dispose:p}}function a_(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*o),e.update(f,n,1)}function h(m,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,m*o,p),e.update(f,n,p))}function u(m,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,p);let y=0;for(let x=0;x<p;x++)y+=f[x];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function l_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function c_(i,t,e){let n=new WeakMap,s=new qe;function r(o,a,l){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==m){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let S=a.attributes.position.count*T,D=1;S>t.maxTextureSize&&(D=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*D*4*m),_=new Eo(A,S,D,m);_.type=ui,_.needsUpdate=!0;let b=T*4;for(let R=0;R<m;R++){let F=x[R],L=v[R],N=M[R],P=S*D*4*R;for(let O=0;O<F.count;O++){let V=O*b;p===!0&&(s.fromBufferAttribute(F,O),A[P+V+0]=s.x,A[P+V+1]=s.y,A[P+V+2]=s.z,A[P+V+3]=0),g===!0&&(s.fromBufferAttribute(L,O),A[P+V+4]=s.x,A[P+V+5]=s.y,A[P+V+6]=s.z,A[P+V+7]=0),y===!0&&(s.fromBufferAttribute(N,O),A[P+V+8]=s.x,A[P+V+9]=s.y,A[P+V+10]=s.z,A[P+V+11]=N.itemSize===4?s.w:1)}}f={count:m,texture:_,size:new jt(S,D)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<h.length;y++)p+=h[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function h_(i,t,e,n,s){let r=new WeakMap;function o(h){let u=s.render.frame,m=h.geometry,f=t.get(h,m);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let p=h.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var u_={[uu]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function f_(i,t,e,n,s,r){let o=new Jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,u=new Ye;u.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new He([0,2,0,0,2,0],2));let m=new Ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new me(u,m),p=new Vr(-1,1,1,-1,0,1),g=null,y=null,x=!1,v,M=null,T=[],S=!1,D=performance.now();this.setSize=function(A,_){o.setSize(A,_),a!==null&&a.setSize(A,_),l!==null&&l.setSize(A,_);for(let b=0;b<T.length;b++){let I=T[b];I.setSize&&I.setSize(A,_)}},this.setEffects=function(A){T=A,S=T.length>0&&T[0].isRenderPass===!0;let _=o.width,b=o.height;T.length>0&&a===null&&(a=new Jn(_,b,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(_,b,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&h===null&&(h=new gs(_,b),r===!0&&(h.format=Qi,h.type=ar)),o.dispose(),o.depthTexture=I?h:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<T.length;R++){let F=T[R];F.setSize&&F.setSize(_,b),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(h)}},this.begin=function(A,_){if(x||A.toneMapping===ji&&T.length===0)return!1;if(M=_,_!==null){let b=_.width,I=_.height;(o.width!==b||o.height!==I)&&this.setSize(b,I)}return S===!1&&A.setRenderTarget(o),v=A.toneMapping,A.toneMapping=ji,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=v,x=!0;let _=performance.now(),b=(_-D)/1e3;D=_;let I=o,R=a;for(let F=0;F<T.length;F++){let L=T[F];L.enabled!==!1&&(L.render(A,R,I,b),L.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(g!==A.outputColorSpace||y!==A.toneMapping){g=A.outputColorSpace,y=A.toneMapping,m.defines={},Ne.getTransfer(g)===Ze&&(m.defines.SRGB_TRANSFER="");let F=u_[y];F&&(m.defines[F]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=I.texture,A.setRenderTarget(M),A.render(f,p),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),m.dispose()}}var Vp=new Gn,Wp=new gs(1,1),Xp=new Uo(1),qp=new Eo,Yp=new Sl,Zp=new No,Sp=[],bp=[],wp=new Float32Array(16),Ap=new Float32Array(9),Tp=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sp[s];if(r===void 0&&(r=new Float32Array(s),Sp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kc(i,t){let e=bp[t];e===void 0&&(e=new Int32Array(t),bp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Tp.set(n),i.uniformMatrix2fv(this.addr,!1,Tp),Mn(e,n)}}function v_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),Mn(e,n)}}function __(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;wp.set(n),i.uniformMatrix4fv(this.addr,!1,wp),Mn(e,n)}}function y_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function w_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function Gc(i){return i.version===0&&(i.compareFunction=Ru,i.needsUpdate=!0),i}function C_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gc(Wp):r=Vp,e.setTexture2D(t||r,s)}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yp,s)}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gc(Xp):r=Zp,e.setTextureCube(t||r,s)}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qp,s)}function L_(i){switch(i){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return v_;case 35676:return __;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return w_;case 36294:return A_;case 36295:return T_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}function D_(i,t){i.uniform1fv(this.addr,t)}function N_(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function U_(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function F_(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function O_(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B_(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z_(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k_(i,t){i.uniform1iv(this.addr,t)}function G_(i,t){i.uniform2iv(this.addr,t)}function H_(i,t){i.uniform3iv(this.addr,t)}function V_(i,t){i.uniform4iv(this.addr,t)}function W_(i,t){i.uniform1uiv(this.addr,t)}function X_(i,t){i.uniform2uiv(this.addr,t)}function q_(i,t){i.uniform3uiv(this.addr,t)}function Y_(i,t){i.uniform4uiv(this.addr,t)}function Z_(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gc(Wp):o=Vp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function J_(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yp,r[o])}function K_(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gc(Xp):o=Zp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $_(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qp,r[o])}function j_(i){switch(i){case 5126:return D_;case 35664:return N_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return G_;case 35668:case 35672:return H_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return $_}}var Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L_(e.type)}},Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j_(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function Ep(i,t){i.seq.push(t),i.map[t.id]=t}function Q_(i,t,e){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),o=Wu.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Ep(e,h===void 0?new Yu(a,i,t):new Zu(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Ju(a),Ep(e,m)),e=m}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Q_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Cp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t1=37297,e1=0;function n1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Rp=new be;function i1(i){Ne._getMatrix(Rp,Ne.workingColorSpace,i);let t=`mat3( ${Rp.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case wo:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+n1(i.getShaderSource(t),a)}else return r}function s1(i,t){let e=i1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r1={[uu]:"Linear",[fu]:"Reinhard",[du]:"Cineon",[pu]:"ACESFilmic",[gu]:"AgX",[xu]:"Neutral",[mu]:"Custom"};function o1(i,t){let e=r1[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uc=new tt;function a1(){Ne.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function c1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function aa(i){return i!==""}function Ip(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(i){return i.replace(u1,f1)}function f1(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ku(e)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(i){return i.replace(d1,p1)}function p1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Np(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var m1={[Zo]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function g1(i){return m1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x1={[zs]:"ENVMAP_MODE_REFRACTION"};function v1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _1={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function y1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_1[i.combine]||"ENVMAP_BLENDING_NONE"}function M1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=g1(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=v1(e),m=y1(e),f=l1(e),p=c1(r),g=s.createProgram(),y,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(aa).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(aa).join(`
`),x.length>0&&(x+=`
`)):(y=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),x=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?Ie.tonemapping_pars_fragment:"",e.toneMapping!==ji?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,s1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),o=Ku(o),o=Ip(o,e),o=Lp(o,e),a=Ku(a),a=Ip(a,e),a=Lp(a,e),o=Dp(o),a=Dp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=v+y+o,T=v+x+a,S=Cp(s,s.VERTEX_SHADER,M),D=Cp(s,s.FRAGMENT_SHADER,T);s.attachShader(g,S),s.attachShader(g,D),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(D)||"",P=F.trim(),O=L.trim(),V=N.trim(),B=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,D);else{let K=Pp(s,S,"vertex"),k=Pp(s,D,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+K+`
`+k)}else P!==""?_e("WebGLProgram: Program Info Log:",P):(O===""||V==="")&&(q=!1);q&&(R.diagnostics={runnable:B,programLog:P,vertexShader:{log:O,prefix:y},fragmentShader:{log:V,prefix:x}})}s.deleteShader(S),s.deleteShader(D),_=new $r(s,g),b=h1(s,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,t1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=D,this}var S1=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ju(t),e.set(t,n)),n}},ju=class{constructor(t){this.id=S1++,this.code=t,this.usedTimes=0}};function b1(i){return i===Oi||i===sa||i===ra}function w1(i,t,e,n,s,r){let o=new Co,a=new $u,l=new Set,h=[],u=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,I,R,F,L){let N=R.fog,P=F.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||O,V),q=f[_.type],K=n.precision;_.precision!==null&&(K=n.getMaxPrecision(_.precision),K!==_.precision&&_e("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));let k=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,W=k!==void 0?k.length:0,Q=0;P.morphAttributes.position!==void 0&&(Q=1),P.morphAttributes.normal!==void 0&&(Q=2),P.morphAttributes.color!==void 0&&(Q=3);let mt,it,dt,z;if(q){let Ht=es[q];mt=Ht.vertexShader,it=Ht.fragmentShader}else{mt=_.vertexShader,it=_.fragmentShader;let Ht=a.getVertexShaderStage(_),Ae=a.getFragmentShaderStage(_);a.update(_,Ht,Ae),dt=Ht.id,z=Ae.id}let c=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),lt=F.isInstancedMesh===!0,ut=F.isBatchedMesh===!0,nt=!!_.map,bt=!!_.matcap,Lt=!!B,Pt=Lt&&B.isPMREMTexture===!0,kt=!!_.aoMap,re=!!_.lightMap,ve=!!_.bumpMap&&_.wireframe===!1,ie=!!_.normalMap,ce=!!_.displacementMap,fe=!!_.emissiveMap,de=!!_.metalnessMap,Le=!!_.roughnessMap,he=_.anisotropy>0,j=_.clearcoat>0,Ve=_.diffuseRoughness>0,Te=_.dispersion>0,Fe=_.retroreflectivity>0,It=_.iridescence>0,Ke=_.sheen>0,ue=_.transmission>0,Jt=he&&!!_.anisotropyMap,U=j&&!!_.clearcoatMap,E=j&&!!_.clearcoatNormalMap,ot=j&&!!_.clearcoatRoughnessMap,Et=Ve&&!!_.diffuseRoughnessMap,yt=It&&!!_.iridescenceMap,wt=It&&!!_.iridescenceThicknessMap,Ft=Ke&&!!_.sheenColorMap,xt=Ke&&!!_.sheenRoughnessMap,vt=!!_.specularMap,Ot=!!_.specularColorMap,ee=!!_.specularIntensityMap,X=ue&&!!_.transmissionMap,gt=ue&&!!_.thicknessMap,Tt=!!_.gradientMap,Rt=!!_.alphaMap,zt=_.alphaTest>0,Gt=!!_.alphaHash,xe=!!_.extensions,Ct=ji;_.toneMapped&&(c===null||c.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let ye=Pt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ae={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:mt,fragmentShader:it,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:ut,batchingColor:ut&&F._colorsTexture!==null,instancing:lt,instancingColor:lt&&F.instanceColor!==null,instancingMorph:lt&&F.morphTexture!==null,outputColorSpace:c===null?i.outputColorSpace:c.isXRRenderTarget===!0?c.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:nt,matcap:bt,envMap:Lt,envMapMode:Lt&&B.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?ye.length-1:null,envMapSize:Pt?ye[0].width:null,aoMap:kt,lightMap:re,bumpMap:ve,normalMap:ie,displacementMap:ce,emissiveMap:fe,normalMapObjectSpace:ie&&_.normalMapType===jd,normalMapTangentSpace:ie&&_.normalMapType===Tu,packedNormalMap:ie&&_.normalMapType===Tu&&b1(_.normalMap.format),metalnessMap:de,roughnessMap:Le,anisotropy:he,anisotropyMap:Jt,clearcoat:j,clearcoatMap:U,clearcoatNormalMap:E,clearcoatRoughnessMap:ot,diffuseRoughness:Ve,diffuseRoughnessMap:Et,dispersion:Te,retroreflection:Fe,iridescence:It,iridescenceMap:yt,iridescenceThicknessMap:wt,sheen:Ke,sheenColorMap:Ft,sheenRoughnessMap:xt,specularMap:vt,specularColorMap:Ot,specularIntensityMap:ee,transmission:ue,transmissionMap:X,thicknessMap:gt,gradientMap:Tt,opaque:_.transparent===!1&&_.blending===qr&&_.alphaToCoverage===!1,alphaMap:Rt,alphaTest:zt,alphaHash:Gt,combine:_.combine,mapUv:nt&&p(_.map.channel),aoMapUv:kt&&p(_.aoMap.channel),lightMapUv:re&&p(_.lightMap.channel),bumpMapUv:ve&&p(_.bumpMap.channel),normalMapUv:ie&&p(_.normalMap.channel),displacementMapUv:ce&&p(_.displacementMap.channel),emissiveMapUv:fe&&p(_.emissiveMap.channel),metalnessMapUv:de&&p(_.metalnessMap.channel),roughnessMapUv:Le&&p(_.roughnessMap.channel),anisotropyMapUv:Jt&&p(_.anisotropyMap.channel),clearcoatMapUv:U&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:xt&&p(_.sheenRoughnessMap.channel),specularMapUv:vt&&p(_.specularMap.channel),specularColorMapUv:Ot&&p(_.specularColorMap.channel),specularIntensityMapUv:ee&&p(_.specularIntensityMap.channel),transmissionMapUv:X&&p(_.transmissionMap.channel),thicknessMapUv:gt&&p(_.thicknessMap.channel),alphaMapUv:Rt&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ie||he),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(nt||Rt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ie===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:et,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:nt&&_.map.isVideoTexture===!0&&Ne.getTransfer(_.map.colorSpace)===Ze,decodeVideoTextureEmissive:fe&&_.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(_.emissiveMap.colorSpace)===Ze,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pn,flipSided:_.side===Un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:xe&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&_.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function y(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(x(b,_),v(b,_)),b.push(_.customProgramCacheKey),b.join()}function x(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function v(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let b=f[_.type],I;if(b){let R=es[b];I=mp.clone(R.uniforms)}else I=_.uniforms;return I}function T(_,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new M1(i,b,_,s),h.push(I),u.set(b,I)),I}function S(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),u.delete(_.cacheKey),_.destroy()}}function D(_){a.remove(_)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:D,programs:h,dispose:A}}function A1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Up(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,y,x,v){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:v},i[t]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=g,M.materialVariant=o(f),M.groupOrder=y,M.renderOrder=f.renderOrder,M.z=x,M.group=v),t++,M}function l(f,p,g,y,x,v,M){M.reversedDepth===!0&&(x=-x);let T=a(f,p,g,y,x,v);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function h(f,p,g,y,x,v){let M=a(f,p,g,y,x,v);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function u(f,p){e.length>1&&e.sort(f||T1),n.length>1&&n.sort(p||Up),s.length>1&&s.sort(p||Up)}function m(){for(let f=t,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:m,sort:u}}function E1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Fp,i.set(n,[o])):s>=r.length?(o=new Fp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function C1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new Ce};break;case"SpotLight":e={position:new tt,direction:new tt,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":e={color:new Ce,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function R1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var P1=0;function I1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L1(i){let t=new C1,e=R1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new Qe,o=new Qe;function a(h){let u=0,m=0,f=0,p=0,g=0,y=0,x=0,v=0,M=0,T=0,S=0,D=0,A=0,_=0,b=0,I=0;h.sort(I1);for(let F=0,L=h.length;F<L;F++){let N=h[F],P=N.color,O=N.intensity,V=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Oi?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=P.r*O,m+=P.g*O,f+=P.b*O;else if(N.isSunLight){let q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,k=e.get(N);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=k,n.sunShadowMap[g]=B;let W=K.getViewportCount();for(let Q=0;Q<W;Q++)n.sunShadowMatrix[y+Q]=K.getMatrix(Q),n.sunShadowCascade[y+Q]=K._cascadeData[Q];y+=W,g++}n.sun[p]=q,p++}else if(N.isDirectionalLight){let q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,k=e.get(N);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[x]=k,n.directionalShadowMap[x]=B,n.directionalShadowMatrix[x]=N.shadow.matrix,D++}n.directional[x]=q,x++}else if(N.isSpotLight){let q=t.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(P).multiplyScalar(O),q.distance=V,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,n.spot[M]=q;let K=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,K.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[M]=K.matrix,N.castShadow){let k=e.get(N);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[M]=k,n.spotShadowMap[M]=B,_++}M++}else if(N.isRectAreaLight){let q=t.get(N);q.color.copy(P).multiplyScalar(O),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=q,T++}else if(N.isPointLight){let q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){let K=N.shadow,k=e.get(N);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=B,n.pointShadowMatrix[v]=N.shadow.matrix,A++}n.point[v]=q,v++}else if(N.isHemisphereLight){let q=t.get(N);q.skyColor.copy(N.color).multiplyScalar(O),q.groundColor.copy(N.groundColor).multiplyScalar(O),n.hemi[S]=q,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=f;let R=n.hash;(R.sunLength!==p||R.directionalLength!==x||R.pointLength!==v||R.spotLength!==M||R.rectAreaLength!==T||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==D||R.numPointShadows!==A||R.numSpotShadows!==_||R.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=x,n.spot.length=M,n.rectArea.length=T,n.point.length=v,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,R.sunLength=p,R.directionalLength=x,R.pointLength=v,R.spotLength=M,R.rectAreaLength=T,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=D,R.numPointShadows=A,R.numSpotShadows=_,R.numSpotMaps=b,n.version=P1++)}function l(h,u){let m=0,f=0,p=0,g=0,y=0,x=0,v=u.matrixWorldInverse;for(let M=0,T=h.length;M<T;M++){let S=h[M];if(S.isSunLight){let D=n.sun[m];D.direction.setFromMatrixPosition(S.matrixWorld),D.direction.transformDirection(v),m++}else if(S.isDirectionalLight){let D=n.directional[f];D.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(v),f++}else if(S.isSpotLight){let D=n.spot[g];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(v),D.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(v),g++}else if(S.isRectAreaLight){let D=n.rectArea[y];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(v),o.identity(),r.copy(S.matrixWorld),r.premultiply(v),o.extractRotation(r),D.halfWidth.set(S.width*.5,0,0),D.halfHeight.set(0,S.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let D=n.point[p];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(v),p++}else if(S.isHemisphereLight){let D=n.hemi[x];D.direction.setFromMatrixPosition(S.matrixWorld),D.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:n}}function Op(i){let t=new L1(i),e=[],n=[],s=[];function r(m){u.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function h(m){t.setupView(e,m)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function D1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Op(i),t.set(s,[a])):r>=o.length?(a=new Op(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
}`,F1=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],O1=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Bp=new Qe,oa=new tt,Xu=new tt;function B1(i,t,e){let n=new tr,s=new jt,r=new jt,o=new qe,a=new Fl,l=new Ol,h={},u=e.maxTextureSize,m={[Ni]:Un,[Un]:Ni,[pn]:pn},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:N1,fragmentShader:U1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new me(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zo;let v=this.type;this.render=function(A,_,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===Ld&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zo);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),L=i.state;L.setBlending(rr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=v!==this.type;N&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=A.length;P<O;P++){let V=A[P],B=V.shadow;if(B===void 0){_e("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=K,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Xr){if(V.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Jn(s.x,s.y,{format:Oi,type:fi,minFilter:vn,magFilter:vn,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new gs(s.x,s.y,ui),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Yi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=on,B.map.depthTexture.magFilter=on}else V.isPointLight?(B.map=new la(s.x),B.map.depthTexture=new Uo(s.x,Ui)):(B.map=new Jn(s.x,s.y),B.map.depthTexture=new gs(s.x,s.y,Ui)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Yi,this.type===Zo?(B.map.depthTexture.compareFunction=K?Cu:Eu,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=on,B.map.depthTexture.magFilter=on);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let k=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,b);let W=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Q=0;Q<k;Q++){let mt=B.getCamera(Q);if(V.isPointLight){let it=B.camera,dt=B.matrix,z=V.distance||it.far;z!==it.far&&(it.far=z,it.updateProjectionMatrix()),oa.setFromMatrixPosition(V.matrixWorld),it.position.copy(oa),Xu.copy(it.position),Xu.add(F1[Q]),it.up.copy(O1[Q]),it.lookAt(Xu),it.updateMatrixWorld(),dt.makeTranslation(-oa.x,-oa.y,-oa.z),Bp.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Bp,it.coordinateSystem,it.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(B.map),i.clear());let it=B.getViewport(Q);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),L.viewport(o)}n=B.getFrustum(Q),S(_,b,mt,V,W,this.type)}B.isPointLightShadow!==!0&&this.type===Xr&&M(B,b),B.needsUpdate=!1}v=this.type,x.needsUpdate=!1,i.setRenderTarget(I,R,F)};function M(A,_){let b=t.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Jn(s.x,s.y,{format:Oi,type:fi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,b,f,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,b,p,y,null)}function T(A,_,b,I){let R=null,F=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)R=F;else if(R=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=R.uuid,N=_.uuid,P=h[L];P===void 0&&(P={},h[L]=P);let O=P[N];O===void 0&&(O=R.clone(),P[N]=O,_.addEventListener("dispose",D)),R=O}if(R.visible=_.visible,R.wireframe=_.wireframe,I===Xr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:m[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=b}return R}function S(A,_,b,I,R,F){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===Xr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let P=t.update(A),O=A.material;if(Array.isArray(O)){let V=P.groups;for(let B=0,q=V.length;B<q;B++){let K=V[B],k=O[K.materialIndex];if(k&&k.visible){let W=T(A,k,I,F);A.onBeforeShadow(i,A,_,b,P,W,K),i.renderBufferDirect(b,null,P,W,A,K),A.onAfterShadow(i,A,_,b,P,W,K)}}}else if(O.visible){let V=T(A,O,I,F);A.onBeforeShadow(i,A,_,b,P,V,null),i.renderBufferDirect(b,null,P,V,A,null),A.onAfterShadow(i,A,_,b,P,V,null)}}let N=A.children;for(let P=0,O=N.length;P<O;P++)S(N[P],_,b,I,R,F)}function D(A){A.target.removeEventListener("dispose",D);for(let b in h){let I=h[b],R=A.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function z1(i,t){function e(){let X=!1,gt=new qe,Tt=null,Rt=new qe(0,0,0,0);return{setMask:function(zt){Tt!==zt&&!X&&(i.colorMask(zt,zt,zt,zt),Tt=zt)},setLocked:function(zt){X=zt},setClear:function(zt,Gt,xe,Ct,ye){ye===!0&&(zt*=Ct,Gt*=Ct,xe*=Ct),gt.set(zt,Gt,xe,Ct),Rt.equals(gt)===!1&&(i.clearColor(zt,Gt,xe,Ct),Rt.copy(gt))},reset:function(){X=!1,Tt=null,Rt.set(-1,0,0,0)}}}function n(){let X=!1,gt=!1,Tt=null,Rt=null,zt=null;return{setReversed:function(Gt){if(gt!==Gt){let xe=t.get("EXT_clip_control");Gt?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),gt=Gt;let Ct=zt;zt=null,this.setClear(Ct)}},getReversed:function(){return gt},setTest:function(Gt){Gt?et(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Gt){Tt!==Gt&&!X&&(i.depthMask(Gt),Tt=Gt)},setFunc:function(Gt){if(gt&&(Gt=cp[Gt]),Rt!==Gt){switch(Gt){case ul:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case Js:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Gt}},setLocked:function(Gt){X=Gt},setClear:function(Gt){zt!==Gt&&(zt=Gt,gt&&(Gt=1-Gt),i.clearDepth(Gt))},reset:function(){X=!1,Tt=null,Rt=null,zt=null,gt=!1}}}function s(){let X=!1,gt=null,Tt=null,Rt=null,zt=null,Gt=null,xe=null,Ct=null,ye=null;return{setTest:function(ae){X||(ae?et(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(ae){gt!==ae&&!X&&(i.stencilMask(ae),gt=ae)},setFunc:function(ae,Ht,Ae){(Tt!==ae||Rt!==Ht||zt!==Ae)&&(i.stencilFunc(ae,Ht,Ae),Tt=ae,Rt=Ht,zt=Ae)},setOp:function(ae,Ht,Ae){(Gt!==ae||xe!==Ht||Ct!==Ae)&&(i.stencilOp(ae,Ht,Ae),Gt=ae,xe=Ht,Ct=Ae)},setLocked:function(ae){X=ae},setClear:function(ae){ye!==ae&&(i.clearStencil(ae),ye=ae)},reset:function(){X=!1,gt=null,Tt=null,Rt=null,zt=null,Gt=null,xe=null,Ct=null,ye=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,u={},m={},f={},p=new WeakMap,g=[],y=null,x=!1,v=null,M=null,T=null,S=null,D=null,A=null,_=null,b=new Ce(0,0,0),I=0,R=!1,F=null,L=null,N=null,P=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(K)[1]),B=q>=1):K.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),B=q>=2);let k=null,W={},Q=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),it=new qe().fromArray(Q),dt=new qe().fromArray(mt);function z(X,gt,Tt,Rt){let zt=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(X,Gt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<Tt;xe++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(gt+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Gt}let c={};c[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),c[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),c[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),c[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Is),ie(!1),ce(ou),et(i.CULL_FACE),re(rr);function et(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function lt(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function ut(X,gt){return X===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===gt&&f[i.READ_FRAMEBUFFER]===gt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,gt),f[i.DRAW_FRAMEBUFFER]=gt,f[i.READ_FRAMEBUFFER]=gt,!0):f[X]===gt?!1:(i.bindFramebuffer(X,gt),f[X]=gt,!0)}function nt(X){return X===i.FRAMEBUFFER&&(X=i.DRAW_FRAMEBUFFER),f[X]||null}function bt(X,gt){let Tt=g,Rt=!1;if(X){Tt=p.get(gt),Tt===void 0&&(Tt=[],p.set(gt,Tt));let zt=X.textures;if(Tt.length!==zt.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,xe=zt.length;Gt<xe;Gt++)Tt[Gt]=i.COLOR_ATTACHMENT0+Gt;Tt.length=zt.length,Rt=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(Tt)}function Lt(X){return y!==X?(i.useProgram(X),y=X,!0):!1}let Pt={[or]:i.FUNC_ADD,[Dd]:i.FUNC_SUBTRACT,[Nd]:i.FUNC_REVERSE_SUBTRACT};Pt[Ud]=i.MIN,Pt[Fd]=i.MAX;let kt={[Ko]:i.ZERO,[$o]:i.ONE,[Od]:i.SRC_COLOR,[Yr]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[zd]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[Zr]:i.ONE_MINUS_SRC_ALPHA,[Hd]:i.ONE_MINUS_DST_COLOR,[kd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function re(X,gt,Tt,Rt,zt,Gt,xe,Ct,ye,ae){if(X===rr){x===!0&&(lt(i.BLEND),x=!1);return}if(x===!1&&(et(i.BLEND),x=!0),X!==Jo){if(X!==v||ae!==R){if((M!==or||D!==or)&&(i.blendEquation(i.FUNC_ADD),M=or,D=or),ae)switch(X){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case au:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Se("WebGLState: Invalid blending: ",X);break}else switch(X){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case au:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lu:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",X);break}T=null,S=null,A=null,_=null,b.set(0,0,0),I=0,v=X,R=ae}return}zt=zt||gt,Gt=Gt||Tt,xe=xe||Rt,(gt!==M||zt!==D)&&(i.blendEquationSeparate(Pt[gt],Pt[zt]),M=gt,D=zt),(Tt!==T||Rt!==S||Gt!==A||xe!==_)&&(i.blendFuncSeparate(kt[Tt],kt[Rt],kt[Gt],kt[xe]),T=Tt,S=Rt,A=Gt,_=xe),(Ct.equals(b)===!1||ye!==I)&&(i.blendColor(Ct.r,Ct.g,Ct.b,ye),b.copy(Ct),I=ye),v=X,R=!1}function ve(X,gt){X.side===pn?lt(i.CULL_FACE):et(i.CULL_FACE);let Tt=X.side===Un;gt&&(Tt=!Tt),ie(Tt),X.blending===qr&&X.transparent===!1?re(rr):re(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Rt=X.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),de(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(X){F!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),F=X)}function ce(X){X!==Pd?(et(i.CULL_FACE),X!==L&&(X===ou?i.cullFace(i.BACK):X===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),L=X}function fe(X){X!==N&&(B&&i.lineWidth(X),N=X)}function de(X,gt,Tt){X?(et(i.POLYGON_OFFSET_FILL),(P!==gt||O!==Tt)&&(P=gt,O=Tt,o.getReversed()&&(gt=-gt,Tt=-Tt),i.polygonOffset(gt,Tt))):lt(i.POLYGON_OFFSET_FILL)}function Le(X){X?et(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function he(X){X===void 0&&(X=i.TEXTURE0+V-1),k!==X&&(i.activeTexture(X),k=X)}function j(X,gt,Tt){Tt===void 0&&(k===null?Tt=i.TEXTURE0+V-1:Tt=k);let Rt=W[Tt];Rt===void 0&&(Rt={type:void 0,texture:void 0},W[Tt]=Rt),(Rt.type!==X||Rt.texture!==gt)&&(k!==Tt&&(i.activeTexture(Tt),k=Tt),i.bindTexture(X,gt||c[X]),Rt.type=X,Rt.texture=gt)}function Ve(){let X=W[k];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(X){Se("WebGLState:",X)}}function Fe(){try{i.compressedTexImage3D(...arguments)}catch(X){Se("WebGLState:",X)}}function It(){try{i.texSubImage2D(...arguments)}catch(X){Se("WebGLState:",X)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(X){Se("WebGLState:",X)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(X){Se("WebGLState:",X)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(X){Se("WebGLState:",X)}}function U(){try{i.texStorage2D(...arguments)}catch(X){Se("WebGLState:",X)}}function E(){try{i.texStorage3D(...arguments)}catch(X){Se("WebGLState:",X)}}function ot(){try{i.texImage2D(...arguments)}catch(X){Se("WebGLState:",X)}}function Et(){try{i.texImage3D(...arguments)}catch(X){Se("WebGLState:",X)}}function yt(X){return m[X]!==void 0?m[X]:i.getParameter(X)}function wt(X,gt){m[X]!==gt&&(i.pixelStorei(X,gt),m[X]=gt)}function Ft(X){it.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),it.copy(X))}function xt(X){dt.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),dt.copy(X))}function vt(X,gt){let Tt=h.get(gt);Tt===void 0&&(Tt=new WeakMap,h.set(gt,Tt));let Rt=Tt.get(X);Rt===void 0&&(Rt=i.getUniformBlockIndex(gt,X.name),i.uniformBlockBinding(gt,Rt,Rt),Tt.set(X,Rt))}function Ot(X,gt,Tt){let zt=h.get(gt).get(X);l[zt]!==Tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,zt,Tt),l[zt]=Tt)}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},k=null,W={},f={},l={},p=new WeakMap,g=[],y=null,x=!1,v=null,M=null,T=null,S=null,D=null,A=null,_=null,b=new Ce(0,0,0),I=0,R=!1,F=null,L=null,N=null,P=null,O=null,it.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:lt,bindFramebuffer:ut,getBoundFramebuffer:nt,drawBuffers:bt,useProgram:Lt,setBlending:re,setMaterial:ve,setFlipSided:ie,setCullFace:ce,setLineWidth:fe,setPolygonOffset:de,setScissorTest:Le,activeTexture:he,bindTexture:j,unbindTexture:Ve,compressedTexImage2D:Te,compressedTexImage3D:Fe,texImage2D:ot,texImage3D:Et,pixelStorei:wt,getParameter:yt,updateUBOMapping:vt,uniformBlockBinding:Ot,texStorage2D:U,texStorage3D:E,texSubImage2D:It,texSubImage3D:Ke,compressedTexSubImage2D:ue,compressedTexSubImage3D:Jt,scissor:Ft,viewport:xt,reset:ee}}function k1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new jt,u=new WeakMap,m=new Set,f,p=new WeakMap,g=new Set,y=new FinalizationRegistry(U=>g.delete(U)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,E){return x?new OffscreenCanvas(U,E):To("canvas")}function M(U,E,ot){let Et=1,yt=Jt(U);if((yt.width>ot||yt.height>ot)&&(Et=ot/Math.max(yt.width,yt.height)),Et<1)if(typeof HTMLImageElement!="undefined"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&U instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&U instanceof ImageBitmap||typeof VideoFrame!="undefined"&&U instanceof VideoFrame){let wt=Math.floor(Et*yt.width),Ft=Math.floor(Et*yt.height);f===void 0&&(f=v(wt,Ft));let xt=E?v(wt,Ft):f;return xt.width=wt,xt.height=Ft,xt.getContext("2d").drawImage(U,0,0,wt,Ft),_e("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+wt+"x"+Ft+")."),xt}else return"data"in U&&_e("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),U;return U}function T(U){return U.type===ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function S(U){i.generateMipmap(U)}function D(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(U,E,ot,Et,yt,wt=!1){if(U!==null){if(i[U]!==void 0)return i[U];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ft;Et&&(Ft=t.get("EXT_texture_norm16"),Ft||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=E;if(E===i.RED&&(ot===i.FLOAT&&(xt=i.R32F),ot===i.HALF_FLOAT&&(xt=i.R16F),ot===i.UNSIGNED_BYTE&&(xt=i.R8),ot===i.UNSIGNED_SHORT&&Ft&&(xt=Ft.R16_EXT),ot===i.SHORT&&Ft&&(xt=Ft.R16_SNORM_EXT)),E===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(xt=i.R8UI),ot===i.UNSIGNED_SHORT&&(xt=i.R16UI),ot===i.UNSIGNED_INT&&(xt=i.R32UI),ot===i.BYTE&&(xt=i.R8I),ot===i.SHORT&&(xt=i.R16I),ot===i.INT&&(xt=i.R32I)),E===i.RG&&(ot===i.FLOAT&&(xt=i.RG32F),ot===i.HALF_FLOAT&&(xt=i.RG16F),ot===i.UNSIGNED_BYTE&&(xt=i.RG8),ot===i.UNSIGNED_SHORT&&Ft&&(xt=Ft.RG16_EXT),ot===i.SHORT&&Ft&&(xt=Ft.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(xt=i.RG8UI),ot===i.UNSIGNED_SHORT&&(xt=i.RG16UI),ot===i.UNSIGNED_INT&&(xt=i.RG32UI),ot===i.BYTE&&(xt=i.RG8I),ot===i.SHORT&&(xt=i.RG16I),ot===i.INT&&(xt=i.RG32I)),E===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(xt=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(xt=i.RGB16UI),ot===i.UNSIGNED_INT&&(xt=i.RGB32UI),ot===i.BYTE&&(xt=i.RGB8I),ot===i.SHORT&&(xt=i.RGB16I),ot===i.INT&&(xt=i.RGB32I)),E===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(xt=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(xt=i.RGBA16UI),ot===i.UNSIGNED_INT&&(xt=i.RGBA32UI),ot===i.BYTE&&(xt=i.RGBA8I),ot===i.SHORT&&(xt=i.RGBA16I),ot===i.INT&&(xt=i.RGBA32I)),E===i.RGB&&(ot===i.UNSIGNED_SHORT&&Ft&&(xt=Ft.RGB16_EXT),ot===i.SHORT&&Ft&&(xt=Ft.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(xt=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(xt=i.R11F_G11F_B10F)),E===i.RGBA){let vt=wt?wo:Ne.getTransfer(yt);ot===i.FLOAT&&(xt=i.RGBA32F),ot===i.HALF_FLOAT&&(xt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(xt=vt===Ze?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&Ft&&(xt=Ft.RGBA16_EXT),ot===i.SHORT&&Ft&&(xt=Ft.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(xt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(xt=i.RGB5_A1)}return(xt===i.R16F||xt===i.R32F||xt===i.RG16F||xt===i.RG32F||xt===i.RGBA16F||xt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function _(U,E){let ot;return U?E===null||E===Ui||E===ar?ot=i.DEPTH24_STENCIL8:E===ui?ot=i.DEPTH32F_STENCIL8:E===Jr&&(ot=i.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ui||E===ar?ot=i.DEPTH_COMPONENT24:E===ui?ot=i.DEPTH_COMPONENT32F:E===Jr&&(ot=i.DEPTH_COMPONENT16),ot}function b(U,E){return T(U)===!0||U.isFramebufferTexture&&U.minFilter!==on&&U.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function I(U){let E=new WeakRef(U);n.get(U).__ref=E,g.add(E),y.register(U,E,E)}function R(U){let E=n.get(U).__ref;E!==void 0&&(g.delete(E),y.unregister(E))}function F(U){N(U.target)}function L(U){P(U.target)}function N(U){U.removeEventListener("dispose",F),R(U),V(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&m.delete(U)}function P(U){U.removeEventListener("dispose",L),R(U),q(U)}function O(){for(let U of g){let E=U.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):N(E))}g.clear(),m.clear()}function V(U){let E=n.get(U);if(E.__webglInit===void 0)return;let ot=U.source,Et=p.get(ot);if(Et){let yt=Et[E.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&B(U),Object.keys(Et).length===0&&p.delete(ot)}n.remove(U)}function B(U){let E=n.get(U);i.deleteTexture(E.__webglTexture);let ot=U.source,Et=p.get(ot);delete Et[E.__cacheKey],o.memory.textures--}function q(U){let E=n.get(U);E.__depthDisposeCallback&&E.__depthDisposeCallback();let ot=U.depthTexture;if(ot&&ot.renderTarget===U&&N(ot),U.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(E.__webglFramebuffer[yt]))for(let wt=0;wt<E.__webglFramebuffer[yt].length;wt++)i.deleteFramebuffer(E.__webglFramebuffer[yt][wt]);else i.deleteFramebuffer(E.__webglFramebuffer[yt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[yt])}else{if(Array.isArray(E.__webglFramebuffer))for(let yt=0;yt<E.__webglFramebuffer.length;yt++)i.deleteFramebuffer(E.__webglFramebuffer[yt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let yt=0;yt<E.__webglColorRenderbuffer.length;yt++)E.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[yt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Et=U.textures;for(let yt=0,wt=Et.length;yt<wt;yt++){let Ft=n.get(Et[yt]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),o.memory.textures--),n.remove(Et[yt])}n.remove(U)}let K=0;function k(){K=0}function W(){return K}function Q(U){K=U}function mt(){let U=K;return U>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,U}function it(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.mipmapsAutoUpdate),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function dt(U,E){let ot=n.get(U);if(U.isVideoTexture&&Ke(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ot.__version!==U.version){let Et=U.image;if(Et===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{re(ot,U,E);return}}else U.isExternalTexture&&(ot.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+E)}function z(U,E){let ot=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ot.__version!==U.version){re(ot,U,E);return}else U.isExternalTexture&&(ot.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+E)}function c(U,E){let ot=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ot.__version!==U.version){re(ot,U,E);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+E)}function et(U,E){let ot=n.get(U);if(U.version>0&&ot.__version!==U.version){ve(ot,U,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+E)}let lt={[Ks]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},ut={[on]:i.NEAREST,[Kl]:i.NEAREST_MIPMAP_NEAREST,[_u]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Kd]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},nt={[tp]:i.NEVER,[Ru]:i.ALWAYS,[ep]:i.LESS,[Eu]:i.LEQUAL,[np]:i.EQUAL,[Cu]:i.GEQUAL,[ip]:i.GREATER,[sp]:i.NOTEQUAL};function bt(U,E){let ot=E.magFilter,Et=E.minFilter;if(E.type===ui&&E.format!==Yi&&E.format!==Qi&&t.has("OES_texture_float_linear")===!1&&((ot!==on||Et!==on&&Et!==Kl)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=on,Et=Et!==on&&Et!==vn&&E.mipmaps.length>0?Kl:on),i.texParameteri(U,i.TEXTURE_WRAP_S,lt[E.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,lt[E.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,lt[E.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ut[ot]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ut[Et]),E.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,nt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===on||E.minFilter!==_u&&E.minFilter!==vs||E.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let yt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Lt(U,E){let ot=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",F),I(E));let Et=E.source,yt=p.get(Et);yt===void 0&&(yt={},p.set(Et,yt));let wt=it(E);if(wt!==U.__cacheKey){yt[wt]===void 0&&(yt[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),yt[wt].usedTimes++;let Ft=yt[U.__cacheKey];Ft!==void 0&&(yt[U.__cacheKey].usedTimes--,Ft.usedTimes===0&&B(E)),U.__cacheKey=wt,U.__webglTexture=yt[wt].texture}return ot}function Pt(U,E,ot){return Math.floor(Math.floor(U/ot)/E)}function kt(U,E,ot,Et){let wt=U.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,ot,Et,E.data);else{wt.sort((ee,X)=>ee.start-X.start);let Ft=0;for(let ee=1;ee<wt.length;ee++){let X=wt[Ft],gt=wt[ee],Tt=X.start+X.count,Rt=Pt(gt.start,E.width,4),zt=Pt(X.start,E.width,4);gt.start<=Tt+1&&Rt===zt&&Pt(gt.start+gt.count-1,E.width,4)===Rt?X.count=Math.max(X.count,gt.start+gt.count-X.start):(++Ft,wt[Ft]=gt)}wt.length=Ft+1;let xt=e.getParameter(i.UNPACK_ROW_LENGTH),vt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ee=0,X=wt.length;ee<X;ee++){let gt=wt[ee],Tt=Math.floor(gt.start/4),Rt=Math.ceil(gt.count/4),zt=Tt%E.width,Gt=Math.floor(Tt/E.width),xe=Rt,Ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,zt,Gt,xe,Ct,ot,Et,E.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,xt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function re(U,E,ot){let Et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Et=i.TEXTURE_3D);let yt=Lt(U,E),wt=E.source;e.bindTexture(Et,U.__webglTexture,i.TEXTURE0+ot);let Ft=n.get(wt);if(wt.version!==Ft.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let Ct=Ne.getPrimaries(Ne.workingColorSpace),ye=E.colorSpace===_s?null:Ne.getPrimaries(E.colorSpace),ae=E.colorSpace===_s||Ct===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let vt=M(E.image,!1,s.maxTextureSize);vt=ue(E,vt);let Ot=r.convert(E.format,E.colorSpace),ee=r.convert(E.type),X=A(E.internalFormat,Ot,ee,E.normalized,E.colorSpace,E.isVideoTexture);bt(Et,E);let gt,Tt=E.mipmaps,Rt=E.isVideoTexture!==!0,zt=Ft.__version===void 0||yt===!0,Gt=wt.dataReady,xe=b(E,vt);if(E.isDepthTexture)X=_(E.format===Qi,E.type),zt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,X,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,X,vt.width,vt.height,0,Ot,ee,null));else if(E.isDataTexture)if(Tt.length>0){Rt&&zt&&e.texStorage2D(i.TEXTURE_2D,xe,X,Tt[0].width,Tt[0].height);for(let Ct=0,ye=Tt.length;Ct<ye;Ct++)gt=Tt[Ct],Rt?Gt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,gt.width,gt.height,Ot,ee,gt.data):e.texImage2D(i.TEXTURE_2D,Ct,X,gt.width,gt.height,0,Ot,ee,gt.data);E.generateMipmaps=!1}else Rt?(zt&&e.texStorage2D(i.TEXTURE_2D,xe,X,vt.width,vt.height),Gt&&kt(E,vt,Ot,ee)):e.texImage2D(i.TEXTURE_2D,0,X,vt.width,vt.height,0,Ot,ee,vt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Rt&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xe,X,Tt[0].width,Tt[0].height,vt.depth);for(let Ct=0,ye=Tt.length;Ct<ye;Ct++)if(gt=Tt[Ct],E.format!==Fi)if(Ot!==null)if(Rt){if(Gt)if(E.layerUpdates.size>0){let ae=Bu(gt.width,gt.height,E.format,E.type);for(let Ht of E.layerUpdates){let Ae=gt.data.subarray(Ht*ae/gt.data.BYTES_PER_ELEMENT,(Ht+1)*ae/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,Ht,gt.width,gt.height,1,Ot,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,gt.width,gt.height,vt.depth,Ot,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,X,gt.width,gt.height,vt.depth,0,gt.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,gt.width,gt.height,vt.depth,Ot,ee,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,X,gt.width,gt.height,vt.depth,0,Ot,ee,gt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Rt&&zt&&e.texStorage2D(i.TEXTURE_2D,xe,X,Tt[0].width,Tt[0].height);for(let Ct=0,ye=Tt.length;Ct<ye;Ct++)gt=Tt[Ct],E.format!==Fi?Ot!==null?Rt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,gt.width,gt.height,Ot,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,X,gt.width,gt.height,0,gt.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Gt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,gt.width,gt.height,Ot,ee,gt.data):e.texImage2D(i.TEXTURE_2D,Ct,X,gt.width,gt.height,0,Ot,ee,gt.data)}else if(E.isDataArrayTexture)if(Rt){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xe,X,vt.width,vt.height,vt.depth),Gt)if(E.layerUpdates.size>0){let Ct=Bu(vt.width,vt.height,E.format,E.type);for(let ye of E.layerUpdates){let ae=vt.data.subarray(ye*Ct/vt.data.BYTES_PER_ELEMENT,(ye+1)*Ct/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,vt.width,vt.height,1,Ot,ee,ae)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ot,ee,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,X,vt.width,vt.height,vt.depth,0,Ot,ee,vt.data);else if(E.isData3DTexture)Rt?(zt&&e.texStorage3D(i.TEXTURE_3D,xe,X,vt.width,vt.height,vt.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ot,ee,vt.data)):e.texImage3D(i.TEXTURE_3D,0,X,vt.width,vt.height,vt.depth,0,Ot,ee,vt.data);else if(E.isFramebufferTexture){if(zt)if(Rt)e.texStorage2D(i.TEXTURE_2D,xe,X,vt.width,vt.height);else{let Ct=vt.width,ye=vt.height;for(let ae=0;ae<xe;ae++)e.texImage2D(i.TEXTURE_2D,ae,X,Ct,ye,0,Ot,ee,null),Ct>>=1,ye>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ct=i.canvas;if(Ct.getAttribute("content")!=="drawable"&&Ct.setAttribute("content","drawable"),vt.hasAttribute("drawable")||vt.setAttribute("drawable",""),vt.parentNode!==Ct){Ct.appendChild(vt),m.add(E),Ct.onpaint=Ae=>{let sn=Ae.changedElements;for(let jn of m)sn.includes(jn.image)&&(jn.needsUpdate=!0)},Ct.requestPaint();return}let ye;try{ye=Ct.getElementImageDefaultSize(vt)}catch(Ae){if(Ae.name!=="InvalidStateError")throw Ae;Ct.requestPaint();return}let ae=Math.ceil(ye.width),Ht=Math.ceil(ye.height);if(ae===0||Ht===0)return;(zt||U.__width!==ae||U.__height!==Ht)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ae,Ht,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=ae,U.__height=Ht),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,vt,{width:ae,height:Ht}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(Rt&&zt){let Ct=Jt(Tt[0]);e.texStorage2D(i.TEXTURE_2D,xe,X,Ct.width,Ct.height)}for(let Ct=0,ye=Tt.length;Ct<ye;Ct++)gt=Tt[Ct],Rt?Gt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,Ot,ee,gt):e.texImage2D(i.TEXTURE_2D,Ct,X,Ot,ee,gt);E.generateMipmaps=!1}else if(Rt){if(zt){let Ct=Jt(vt);e.texStorage2D(i.TEXTURE_2D,xe,X,Ct.width,Ct.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,ee,vt)}else e.texImage2D(i.TEXTURE_2D,0,X,Ot,ee,vt);T(E)&&E.mipmapsAutoUpdate===!0&&S(Et),Ft.__version=wt.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function ve(U,E,ot){if(E.image.length!==6)return;let Et=Lt(U,E),yt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+ot);let wt=n.get(yt);if(yt.version!==wt.__version||Et===!0){e.activeTexture(i.TEXTURE0+ot);let Ft=Ne.getPrimaries(Ne.workingColorSpace),xt=E.colorSpace===_s?null:Ne.getPrimaries(E.colorSpace),vt=E.colorSpace===_s||Ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Ot=E.isCompressedTexture||E.image[0].isCompressedTexture,ee=E.image[0]&&E.image[0].isDataTexture,X=[];for(let Ht=0;Ht<6;Ht++)!Ot&&!ee?X[Ht]=M(E.image[Ht],!0,s.maxCubemapSize):X[Ht]=ee?E.image[Ht].image:E.image[Ht],X[Ht]=ue(E,X[Ht]);let gt=X[0],Tt=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),zt=A(E.internalFormat,Tt,Rt,E.normalized,E.colorSpace),Gt=E.isVideoTexture!==!0,xe=wt.__version===void 0||Et===!0,Ct=yt.dataReady,ye=b(E,gt);bt(i.TEXTURE_CUBE_MAP,E);let ae;if(E.isDepthTexture){if(zt=_(E.format===Qi,E.type),xe)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,zt,gt.width,gt.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,zt,gt.width,gt.height,0,Tt,Rt,null)}else if(Ot){Gt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ye,zt,gt.width,gt.height);for(let Ht=0;Ht<6;Ht++){ae=X[Ht].mipmaps;for(let Ae=0;Ae<ae.length;Ae++){let sn=ae[Ae];E.format!==Fi?Tt!==null?Gt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ae,0,0,sn.width,sn.height,Tt,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ae,zt,sn.width,sn.height,0,sn.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ae,0,0,sn.width,sn.height,Tt,Rt,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ae,zt,sn.width,sn.height,0,Tt,Rt,sn.data)}}}else{if(ae=E.mipmaps,Gt&&xe){ae.length>0&&ye++;let Ht=Jt(X[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ye,zt,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(ee){Gt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,X[Ht].width,X[Ht].height,Tt,Rt,X[Ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,zt,X[Ht].width,X[Ht].height,0,Tt,Rt,X[Ht].data);for(let Ae=0;Ae<ae.length;Ae++){let jn=ae[Ae].image[Ht].image;Gt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ae+1,0,0,jn.width,jn.height,Tt,Rt,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ae+1,zt,jn.width,jn.height,0,Tt,Rt,jn.data)}}else{Gt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,Tt,Rt,X[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,zt,Tt,Rt,X[Ht]);for(let Ae=0;Ae<ae.length;Ae++){let sn=ae[Ae];Gt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ae+1,0,0,Tt,Rt,sn.image[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ae+1,zt,Tt,Rt,sn.image[Ht])}}}T(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),wt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function ie(U,E,ot,Et,yt,wt){let Ft=r.convert(ot.format,ot.colorSpace),xt=r.convert(ot.type),vt=A(ot.internalFormat,Ft,xt,ot.normalized,ot.colorSpace),Ot=n.get(E),ee=n.get(ot);if(ee.__renderTarget=E,!Ot.__hasExternalTextures){let X=Math.max(1,E.width>>wt),gt=Math.max(1,E.height>>wt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,wt,vt,X,gt,E.depth,0,Ft,xt,null):e.texImage2D(yt,wt,vt,X,gt,0,Ft,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),It(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,yt,ee.__webglTexture,0,Fe(E)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,yt,ee.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(U,E,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,U),E.depthBuffer){let Et=E.depthTexture,yt=Et&&Et.isDepthTexture?Et.type:null,wt=_(E.stencilBuffer,yt),Ft=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;It(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(E),wt,E.width,E.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(E),wt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,wt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,U)}else{let Et=E.textures;for(let yt=0;yt<Et.length;yt++){let wt=Et[yt],Ft=r.convert(wt.format,wt.colorSpace),xt=r.convert(wt.type),vt=A(wt.internalFormat,Ft,xt,wt.normalized,wt.colorSpace);It(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(E),vt,E.width,E.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(E),vt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,vt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(U,E,ot){let Et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(E.depthTexture);yt.__renderTarget=E;let wt=Et?E.depthTexture.image[0]:E.depthTexture.image;(!yt.__webglTexture||wt.width!==E.width||wt.height!==E.height)&&(wt.width=E.width,wt.height=E.height,E.depthTexture.needsUpdate=!0),Et?et(E.depthTexture,0):dt(E.depthTexture,0);let Ft=yt.__webglTexture,xt=Fe(E),vt=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,Ot=E.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Yi)It(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,vt,Ft,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,vt,Ft,0);else if(E.depthTexture.format===Qi)It(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,vt,Ft,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,vt,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(U){let E=n.get(U),ot=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){let Et=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Et){let yt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Et.removeEventListener("dispose",yt)};Et.addEventListener("dispose",yt),E.__depthDisposeCallback=yt}E.__boundDepthTexture=Et}if(U.depthTexture&&!E.__autoAllocateDepthBuffer)if(ot)for(let Et=0;Et<6;Et++)fe(E.__webglFramebuffer[Et],U,Et);else U.texture.mipmaps.length>0?fe(E.__webglFramebuffer[0],U,0):fe(E.__webglFramebuffer,U,0);else if(ot){E.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Et]),E.__webglDepthbuffer[Et]===void 0)E.__webglDepthbuffer[Et]=i.createRenderbuffer(),ce(E.__webglDepthbuffer[Et],U,!1);else{let yt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,wt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ce(E.__webglDepthbuffer,U,!1);else{let yt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(U,E,ot){let Et=n.get(U);E!==void 0&&ie(Et.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&de(U)}function he(U){let E=U.texture,ot=n.get(U),Et=n.get(E);U.addEventListener("dispose",L),I(U);let yt=U.textures,wt=U.isWebGLCubeRenderTarget===!0,Ft=yt.length>1;if(Ft||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=E.version,o.memory.textures++),wt){ot.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(E.mipmaps.length>0){ot.__webglFramebuffer[xt]=[];for(let vt=0;vt<E.mipmaps.length;vt++)ot.__webglFramebuffer[xt][vt]=i.createFramebuffer()}else ot.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){ot.__webglFramebuffer=[];for(let xt=0;xt<E.mipmaps.length;xt++)ot.__webglFramebuffer[xt]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let xt=0,vt=yt.length;xt<vt;xt++){let Ot=n.get(yt[xt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&It(U)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let xt=0;xt<yt.length;xt++){let vt=yt[xt];ot.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[xt]);let Ot=r.convert(vt.format,vt.colorSpace),ee=r.convert(vt.type),X=A(vt.internalFormat,Ot,ee,vt.normalized,vt.colorSpace,U.isXRRenderTarget===!0),gt=Fe(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,X,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(ot.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),bt(i.TEXTURE_CUBE_MAP,E);for(let xt=0;xt<6;xt++)if(E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)ie(ot.__webglFramebuffer[xt][vt],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,vt);else ie(ot.__webglFramebuffer[xt],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);T(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let xt=0,vt=yt.length;xt<vt;xt++){let Ot=yt[xt],ee=n.get(Ot),X=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(X=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,ee.__webglTexture),bt(X,Ot),ie(ot.__webglFramebuffer,U,Ot,i.COLOR_ATTACHMENT0+xt,X,0),T(Ot)&&S(X)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(xt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,Et.__webglTexture),bt(xt,E),E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)ie(ot.__webglFramebuffer[vt],U,E,i.COLOR_ATTACHMENT0,xt,vt);else ie(ot.__webglFramebuffer,U,E,i.COLOR_ATTACHMENT0,xt,0);T(E)?S(xt):E.mipmaps.length>0&&i.texParameteri(xt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&de(U)}function j(U){let E=U.textures;for(let ot=0,Et=E.length;ot<Et;ot++){let yt=E[ot];if(T(yt)&&yt.mipmapsAutoUpdate===!0){let wt=D(U),Ft=n.get(yt).__webglTexture;e.bindTexture(wt,Ft),S(wt),e.unbindTexture()}}}let Ve=[];function Te(U){if(U.samples>0){if(It(U)===!1){let E=U.textures,ot=U.width,Et=U.height,yt=i.COLOR_BUFFER_BIT,wt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(U),xt=E.length>1;if(xt)for(let Ot=0;Ot<E.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Ot=0;Ot<E.length;Ot++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ot]);let ee=n.get(E[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,ot,Et,0,0,ot,Et,yt,i.NEAREST),l===!0&&(Ve.length=0,Ve.push(i.COLOR_ATTACHMENT0+Ot),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ve.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Ot=0;Ot<E.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ot]);let ee=n.get(E[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let E=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Fe(U){return Math.min(s.maxSamples,U.samples)}function It(U){let E=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ke(U){let E=o.render.frame;u.get(U)!==E&&(u.set(U,E),U.update())}function ue(U,E){let ot=U.colorSpace,Et=U.format,yt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ot!==$s&&ot!==_s&&(Ne.getTransfer(ot)===Ze?(Et!==Fi||yt!==hi)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",ot)),E}function Jt(U){return typeof HTMLImageElement!="undefined"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame!="undefined"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=mt,this.resetTextureUnits=k,this.getTextureUnits=W,this.setTextureUnits=Q,this.setTexture2D=dt,this.setTexture2DArray=z,this.setTexture3D=c,this.setTextureCube=et,this.rebindTextures=Le,this.setupRenderTarget=he,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=It,this.dispose=O}function G1(i,t){function e(n,s=_s){let r,o=Ne.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return i.BYTE;if(n===Mu)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===$l)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Au)return i.RGB;if(n===Fi)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===lr)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===sa||n===fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===lc)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sa)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Ac||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Cc||n===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===ra||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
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

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:H1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tf=class extends Zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,m=null,f=null,p=null,g=null,y=typeof XRWebGLBinding!="undefined",x=new Qu,v={},M=e.getContextAttributes(),T=null,S=null,D=[],A=[],_=new jt,b=null,I=null,R=new Zn;R.viewport=new qe;let F=new Zn;F.viewport=new qe;let L=[R,F],N=new Zl,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let dt=D[it];return dt===void 0&&(dt=new Br,D[it]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(it){let dt=D[it];return dt===void 0&&(dt=new Br,D[it]=dt),dt.getGripSpace()},this.getHand=function(it){let dt=D[it];return dt===void 0&&(dt=new Br,D[it]=dt),dt.getHandSpace()};function V(it){let dt=A.indexOf(it.inputSource);if(dt===-1)return;let z=D[dt];z!==void 0&&(z.update(it.inputSource,it.frame,h||o),z.dispatchEvent({type:it.type,data:it.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let it=0;it<D.length;it++){let dt=A[it];dt!==null&&(A[it]=null,D[it].disconnect(dt))}P=null,O=null,x.reset();for(let it in v)delete v[it];if(t.setRenderTarget(T),p=null,f=null,m=null,s=null,S=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),I!==null){let it=I.camera;it.fov=I.fov,it.zoom=I.zoom,it.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(it){h=it},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,c=null,et=null;M.depth&&(et=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=M.stencil?Qi:Yi,c=M.stencil?ar:Ui);let lt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Jn(f.textureWidth,f.textureHeight,{format:Fi,type:hi,depthTexture:new gs(f.textureWidth,f.textureHeight,c,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Jn(p.framebufferWidth,p.framebufferHeight,{format:Fi,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(it){for(let dt=0;dt<it.removed.length;dt++){let z=it.removed[dt],c=A.indexOf(z);c>=0&&(A[c]=null,D[c].disconnect(z))}for(let dt=0;dt<it.added.length;dt++){let z=it.added[dt],c=A.indexOf(z);if(c===-1){for(let lt=0;lt<D.length;lt++)if(lt>=A.length){A.push(z),c=lt;break}else if(A[lt]===null){A[lt]=z,c=lt;break}if(c===-1)break}let et=D[c];et&&et.connect(z)}}function K(it,dt){dt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(dt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let dt=it.near,z=it.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(z=x.depthFar)),N.near=F.near=R.near=dt,N.far=F.far=R.far=z,(P!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,O=N.far),N.layers.mask=it.layers.mask|6,R.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let c=it.parent,et=N.cameras;K(N,c);for(let lt=0;lt<et.length;lt++)K(et[lt],c);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&it.isPerspectiveCamera&&(I={camera:it,fov:it.fov,zoom:it.zoom}),k(it,N,c)};function k(it,dt,z){z===null?it.matrix.copy(dt.matrixWorld):(it.matrix.copy(z.matrixWorld),it.matrix.invert(),it.matrix.multiply(dt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(dt.projectionMatrix),it.projectionMatrixInverse.copy(dt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=_l*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=it)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(it){return v[it]};let W=null;function Q(it,dt){if(u=dt.getViewerPose(h||o),g=dt,u!==null){let z=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let c=!1;z.length!==N.cameras.length&&(N.cameras.length=0,c=!0);for(let nt=0;nt<z.length;nt++){let bt=z[nt],Lt=null;if(p!==null)Lt=p.getViewport(bt);else{let kt=m.getViewSubImage(f,bt);Lt=kt.viewport,nt===0&&(t.setRenderTargetTextures(S,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(S))}let Pt=L[nt];Pt===void 0&&(Pt=new Zn,Pt.layers.enable(nt),Pt.viewport=new qe,L[nt]=Pt),Pt.matrix.fromArray(bt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(bt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),nt===0&&(N.matrix.copy(Pt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),c===!0&&N.cameras.push(Pt)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let nt=m.getDepthInformation(z[0]);nt&&nt.isValid&&nt.texture&&x.init(nt,s.renderState)}if(et&&et.includes("camera-access")&&y){t.state.unbindTexture(),m=n.getBinding();for(let nt=0;nt<z.length;nt++){let bt=z[nt].camera;if(bt){let Lt=v[bt];Lt||(Lt=new Fo,v[bt]=Lt);let Pt=m.getCameraImage(bt);Lt.sourceTexture=Pt}}}}for(let z=0;z<D.length;z++){let c=A[z],et=D[z];c!==null&&et!==void 0&&et.update(c,dt,h||o)}W&&W(it,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}let mt=new zp;mt.setAnimationLoop(Q),this.setAnimationLoop=function(it){W=it},this.dispose=function(){}}},W1=new Qe,Jp=new be;Jp.set(-1,0,0,0,1,0,0,0,1);function X1(i,t){function e(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function n(x,v){v.color.getRGB(x.fogColor.value,Uu(i)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function s(x,v,M,T,S){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(x,v):v.isMeshLambertMaterial?(r(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(x,v),m(x,v)):v.isMeshPhongMaterial?(r(x,v),u(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(x,v),f(x,v),v.isMeshPhysicalMaterial&&p(x,v,S)):v.isMeshMatcapMaterial?(r(x,v),g(x,v)):v.isMeshDepthMaterial?r(x,v):v.isMeshDistanceMaterial?(r(x,v),y(x,v)):v.isMeshNormalMaterial?r(x,v):v.isLineBasicMaterial?(o(x,v),v.isLineDashedMaterial&&a(x,v)):v.isPointsMaterial?l(x,v,M,T):v.isSpriteMaterial?h(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,e(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,e(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===Un&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,e(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===Un&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,e(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,e(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let M=t.get(v),T=M.envMap,S=M.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Jp),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,x.aoMapTransform))}function o(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,e(v.map,x.mapTransform))}function a(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function l(x,v,M,T){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*M,x.scale.value=T*.5,v.map&&(x.map.value=v.map,e(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function h(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,e(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function u(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function m(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function f(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function p(x,v,M){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Un&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,v){v.matcap&&(x.matcap.value=v.matcap)}function y(x,v){let M=t.get(v).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q1(i,t,e,n){let s={},r={};function o(M,T){let S=T.program;n.uniformBlockBinding(M,S,s[M.id])}function a(M,T){let S=s[M.id];S===void 0&&(g(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",x));let D=T.program;n.updateUBOMapping(M,D);let A=t.render.frame;r[M.id]!==A&&(h(M),r[M.id]=A)}function l(M){let T=i.createBuffer(),S=M.__size,D=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,D),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function h(M){let T=s[M.id],S=M.uniforms,D=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,_=S.length;A<_;A++){let b=S[A];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)u(b[I],A,I,D);else u(b,A,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,S,D){if(f(M,T,S,D)===!0){let A=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let I=0;I<_.length;I++){let R=_[I],F=y(R,!0);m(R,M.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}function m(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function f(M,T,S,D){let A=M.value,_=T+"_"+S;if(Array.isArray(A)){D[_]===void 0&&(D[_]=[]);let b=D[_],I=!1;for(let R=0;R<A.length;R++)p(A[R],b,R)===!0&&(I=!0);return I}return p(A,D,_)}function p(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let D=T[S];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(D.equals(M)===!1)return D.copy(M),!0}}return!1}function g(M){let T=M.uniforms,S=0,D=16;for(let _=0,b=T.length;_<b;_++){let I=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,F=I.length;R<F;R++){let L=I[R],N=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(T[_])||Array.isArray(L.value),O=S;for(let B=0,q=N.length;B<q;B++){let K=N[B],k=y(K,P),W=S%D,Q=W%k.boundary,mt=W+Q;S+=Q,mt!==0&&D-mt<k.storage&&(S+=D-mt),B===0&&(O=S),S+=k.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((S-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let A=S%D;return A>0&&(S+=D-A),M.__size=S,M.__cache={},this}function y(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(M){let T=M.target;T.removeEventListener("dispose",x),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function v(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:v}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function Z1(){return ts===null&&(ts=new Qs(Y1,16,16,Oi,fi),ts.name="DFG_LUT",ts.minFilter=vn,ts.magFilter=vn,ts.wrapS=Xi,ts.wrapT=Xi,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var zc=class{constructor(t={}){let{canvas:e=op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:p=hi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=p,x=new Set([nc,ec,tc]),v=new Set([hi,Ui,Jr,ar,jl,Ql]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,A=null,_=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,L=null,N=null,P=null,O=null;this._outputColorSpace=ri;let V=0,B=0,q=null,K=-1,k=null,W=new qe,Q=new qe,mt=null,it=new Ce(0),dt=0,z=e.width,c=e.height,et=1,lt=null,ut=null,nt=new qe(0,0,z,c),bt=new qe(0,0,z,c),Lt=!1,Pt=new tr,kt=new bl,re=!1,ve=!1,ie=new Qe,ce=new tt,fe=new qe,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function he(){return q===null?et:1}let j=n;function Ve(C,$){return e.getContext(C,$)}let Te,Fe,It,Ke,ue,Jt,U,E,ot,Et,yt,wt,Ft,xt,vt,Ot,ee,X,gt,Tt,Rt,zt,Gt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ye,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),j===null){let $="webgl2";if(j=Ve($,C),j===null)throw Ve($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(C){throw e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),Se("WebGLRenderer: "+C.message),C}function xe(){Te=new r_(j),Te.init(),Rt=new G1(j,Te),Fe=new Zv(j,Te,t,Rt),It=new z1(j,Te),Fe.reversedDepthBuffer&&f&&It.buffers.depth.setReversed(!0),N=j.createFramebuffer(),P=j.createFramebuffer(),O=j.createFramebuffer(),Ke=new l_(j),ue=new A1,Jt=new k1(j,Te,It,ue,Fe,Rt,Ke),U=new s_(R),E=new ag(j),zt=new qv(j,E),ot=new o_(j,E,Ke,zt),Et=new h_(j,ot,E,zt,Ke),X=new c_(j,Fe,Jt),vt=new Jv(ue),yt=new w1(R,U,Te,Fe,zt,vt),wt=new X1(R,ue),Ft=new E1,xt=new D1(Te),ee=new Xv(R,U,It,Et,g,l),Ot=new B1(R,Et,Fe),Gt=new q1(j,Ke,Fe,It),gt=new Yv(j,Te,Ke),Tt=new a_(j,Te,Ke),Ke.programs=yt.programs,R.capabilities=Fe,R.extensions=Te,R.properties=ue,R.renderLists=Ft,R.shadowMap=Ot,R.state=It,R.info=Ke}y!==hi&&(I=new f_(y,e.width,e.height,a,s,r));let Ct=new tf(R,j);this.xr=Ct,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let C=Te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(C){C===void 0||C===et||(et=C,this.setSize(z,c,!1))},this.getSize=function(C){return C.set(z,c)},this.setSize=function(C,$,ht=!0){if(Ct.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,c=$,e.width=Math.floor(C*et),e.height=Math.floor($*et),ht===!0&&(e.style.width=C+"px",e.style.height=$+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(z*et,c*et).floor()},this.setDrawingBufferSize=function(C,$,ht){z=C,c=$,et=ht,e.width=Math.floor(C*ht),e.height=Math.floor($*ht),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(y===hi){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(nt)},this.setViewport=function(C,$,ht,rt){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,$,ht,rt),It.viewport(W.copy(nt).multiplyScalar(he()).round())},this.getScissor=function(C){return C.copy(bt)},this.setScissor=function(C,$,ht,rt){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,$,ht,rt),It.scissor(Q.copy(bt).multiplyScalar(he()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(C){It.setScissorTest(Lt=C)},this.setOpaqueSort=function(C){lt=C},this.setTransparentSort=function(C){ut=C},this.getClearColor=function(C){return C.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,ht=!0){let rt=0;if(C){let at=!1;if(q!==null){let Bt=q.texture.format;at=x.has(Bt)}if(at){let Bt=q.texture.type,Qt=v.has(Bt),Dt=ee.getClearColor(),Nt=ee.getClearAlpha(),le=Dt.r,pe=Dt.g,Re=Dt.b;Qt?(M[0]=le,M[1]=pe,M[2]=Re,M[3]=Nt,j.clearBufferuiv(j.COLOR,0,M)):(T[0]=le,T[1]=pe,T[2]=Re,T[3]=Nt,j.clearBufferiv(j.COLOR,0,T))}else rt|=j.COLOR_BUFFER_BIT}$&&(rt|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(rt|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&j.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),I!==null&&I.dispose(),ee.dispose(),Ft.dispose(),xt.dispose(),Jt.dispose(),ue.dispose(),U.dispose(),Et.dispose(),ot.dispose(),zt.dispose(),Gt.dispose(),yt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",bn),Ct.removeEventListener("sessionend",$e),Vn.stop()};function ye(C){C.preventDefault(),Lu("WebGLRenderer: Context Lost."),F=!0}function ae(){Lu("WebGLRenderer: Context Restored."),F=!1;let C=Ke.autoReset,$=Ot.enabled,ht=Ot.autoUpdate,rt=Ot.needsUpdate,at=Ot.type;xe(),Ke.autoReset=C,Ot.enabled=$,Ot.autoUpdate=ht,Ot.needsUpdate=rt,Ot.type=at}function Ht(C){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ae(C){let $=C.target;$.removeEventListener("dispose",Ae),sn($)}function sn(C){jn(C),ue.remove(C)}function jn(C){let $=ue.get(C).programs;$!==void 0&&($.forEach(function(ht){yt.releaseProgram(ht)}),(C.isShaderMaterial||C.isNodeMaterial)&&yt.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,ht,rt,at,Bt){$===null&&($=de);let Qt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Dt=Hi(C,$,ht,rt,at);It.setMaterial(rt,Qt);let Nt=ht.index,le=1;if(rt.wireframe===!0){if(Nt=ot.getWireframeAttribute(ht),Nt===void 0)return;le=2}let pe=ht.drawRange,Re=ht.attributes.position,oe=pe.start*le,Me=(pe.start+pe.count)*le;Bt!==null&&(oe=Math.max(oe,Bt.start*le),Me=Math.min(Me,(Bt.start+Bt.count)*le)),Nt!==null?(oe=Math.max(oe,0),Me=Math.min(Me,Nt.count)):Re!=null&&(oe=Math.max(oe,0),Me=Math.min(Me,Re.count));let je=Me-oe;if(je<0||je===1/0)return;zt.setup(at,rt,Dt,ht,Nt);let Je,ke=gt;if(Nt!==null&&(Je=E.get(Nt),ke=Tt,ke.setIndex(Je)),at.isMesh)rt.wireframe===!0?(It.setLineWidth(rt.wireframeLinewidth*he()),ke.setMode(j.LINES)):ke.setMode(j.TRIANGLES);else if(at.isLine){let _n=rt.linewidth;_n===void 0&&(_n=1),It.setLineWidth(_n*he()),at.isLineSegments?ke.setMode(j.LINES):at.isLineLoop?ke.setMode(j.LINE_LOOP):ke.setMode(j.LINE_STRIP)}else at.isPoints?ke.setMode(j.POINTS):at.isSprite&&ke.setMode(j.TRIANGLES);if(at.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))ke.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let _n=at._multiDrawStarts,Kt=at._multiDrawCounts,In=at._multiDrawCount,Oe=Nt?E.get(Nt).bytesPerElement:1,ti=ue.get(rt).currentProgram.getUniforms();for(let cn=0;cn<In;cn++)ti.setValue(j,"_gl_DrawID",cn),ke.render(_n[cn]/Oe,Kt[cn])}else if(at.isInstancedMesh)ke.renderInstances(oe,je,at.count);else if(ht.isInstancedBufferGeometry){let _n=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Kt=Math.min(ht.instanceCount,_n);ke.renderInstances(oe,je,Kt)}else ke.render(oe,je)};function ki(C,$,ht,rt){L!==null&&C.isNodeMaterial&&L.setObject(rt,C),re===!0&&vt.setState(C,ht,!1),C.transparent===!0&&C.side===pn&&C.forceSinglePass===!1?(C.side=Un,C.needsUpdate=!0,Gi(C,$,rt),C.side=Ni,C.needsUpdate=!0,Gi(C,$,rt),C.side=pn):Gi(C,$,rt)}this.compile=function(C,$,ht=null){ht===null&&(ht=C),L!==null&&L.renderStart(C,$,ht),A=xt.get(ht),A.init($),b.push(A),ht.traverseVisible(function(at){at.isLight&&at.layers.test($.layers)&&(A.pushLight(at),at.castShadow&&A.pushShadow(at))}),C!==ht&&C.traverseVisible(function(at){at.isLight&&at.layers.test($.layers)&&(A.pushLight(at),at.castShadow&&A.pushShadow(at))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),ve=this.localClippingEnabled,re=vt.init(this.clippingPlanes,ve),re===!0&&vt.setGlobalState(this.clippingPlanes,$),L!==null&&Ot.render(A.state.shadowsArray,ht,$);let rt=new Set;return C.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Bt=at.material;if(Bt)if(Array.isArray(Bt))for(let Qt=0;Qt<Bt.length;Qt++){let Dt=Bt[Qt];ki(Dt,ht,$,at),rt.add(Dt)}else ki(Bt,ht,$,at),rt.add(Bt)}),A=b.pop(),L!==null&&L.renderEnd(),rt},this.compileAsync=function(C,$,ht=null){let rt=this.compile(C,$,ht);return new Promise(at=>{function Bt(){if(rt.forEach(function(Qt){let Nt=ue.get(Qt).currentProgram;(Nt===void 0||Nt.isReady())&&rt.delete(Qt)}),rt.size===0){at(C);return}setTimeout(Bt,10)}Te.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let dr=null;function tn(C){dr&&dr(C)}function bn(){Vn.stop()}function $e(){Vn.start()}let Vn=new zp;Vn.setAnimationLoop(tn),typeof self!="undefined"&&Vn.setContext(self),this.setAnimationLoop=function(C){dr=C,Ct.setAnimationLoop(C),C===null?Vn.stop():Vn.start()},Ct.addEventListener("sessionstart",bn),Ct.addEventListener("sessionend",$e),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;L!==null&&L.renderStart(C,$);let ht=Ct.enabled===!0&&Ct.isPresenting===!0,rt=I!==null&&(q===null||ht)&&I.begin(R,q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera($),$=Ct.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,$,q),A=xt.get(C,b.length),A.init($),A.state.textureUnits=Jt.getTextureUnits(),b.push(A),ie.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?kt.setFromArrayCamera($):Pt.setFromProjectionMatrix(ie,Mi,$.reversedDepth),ve=this.localClippingEnabled,re=vt.init(this.clippingPlanes,ve),D=Ft.get(C,_.length),D.init(),_.push(D),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let Qt=R.xr.getDepthSensingMesh();Qt!==null&&pr(Qt,$,-1/0,R.sortObjects)}pr(C,$,0,R.sortObjects),D.finish(),L!==null&&L.updateLights(A.state.lightsArray),R.sortObjects===!0&&D.sort(lt,ut),Le=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Le&&ee.addToRenderList(D,C),this.info.autoReset===!0&&this.info.reset(),re===!0&&vt.beginShadows();let at=A.state.shadowsArray;if(Ot.render(at,C,$),re===!0&&vt.endShadows(),(rt&&I.hasRenderPass())===!1){let Qt=D.opaque,Dt=D.transmissive;if(A.setupLights(),$.isArrayCamera){let Nt=$.cameras;if(Dt.length>0)for(let le=0,pe=Nt.length;le<pe;le++){let Re=Nt[le];mr(Qt,Dt,C,Re)}Le&&ee.render(C);for(let le=0,pe=Nt.length;le<pe;le++){let Re=Nt[le];wn(D,C,Re,Re.viewport)}}else Dt.length>0&&mr(Qt,Dt,C,$),Le&&ee.render(C),wn(D,C,$)}q!==null&&B===0&&(Jt.updateMultisampleRenderTarget(q),Jt.updateRenderTargetMipmap(q)),rt&&I.end(R),C.isScene===!0&&C.onAfterRender(R,C,$),zt.resetDefaultState(),K=-1,k=null,b.pop(),b.length>0?(A=b[b.length-1],Jt.setTextureUnits(A.state.textureUnits),re===!0&&vt.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?D=_[_.length-1]:D=null,L!==null&&L.renderEnd()};function pr(C,$,ht,rt){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)ht=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)A.pushLight(C),C.castShadow&&A.pushShadow(C);else if(C.isSprite){let Qt=$.isArrayCamera?kt:Pt;if(!C.frustumCulled||C.intersectsFrustum(Qt)){rt&&fe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ie);let Dt=Et.update(C),Nt=C.material;Nt.visible&&D.push(C,Dt,Nt,ht,fe.z,null,$)}}else if(C.isMesh||C.isLine||C.isPoints){let Qt=$.isArrayCamera?kt:Pt;if(!C.frustumCulled||C.intersectsFrustum(Qt)){let Dt=Et.update(C),Nt=C.material;if(rt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),fe.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),fe.copy(Dt.boundingSphere.center)),fe.applyMatrix4(C.matrixWorld).applyMatrix4(ie)),Array.isArray(Nt)){let le=Dt.groups;for(let pe=0,Re=le.length;pe<Re;pe++){let oe=le[pe],Me=Nt[oe.materialIndex];Me&&Me.visible&&D.push(C,Dt,Me,ht,fe.z,oe,$)}}else Nt.visible&&D.push(C,Dt,Nt,ht,fe.z,null,$)}}}let Bt=C.children;for(let Qt=0,Dt=Bt.length;Qt<Dt;Qt++)pr(Bt[Qt],$,ht,rt)}function wn(C,$,ht,rt){let{opaque:at,transmissive:Bt,transparent:Qt}=C;A.setupLightsView(ht),re===!0&&vt.setGlobalState(R.clippingPlanes,ht),rt&&It.viewport(W.copy(rt)),at.length>0&&Qn(at,$,ht),Bt.length>0&&Qn(Bt,$,ht),Qt.length>0&&Qn(Qt,$,ht),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function mr(C,$,ht,rt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[rt.id]===void 0){let oe=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[rt.id]=new Jn(1,1,{generateMipmaps:!0,type:oe?fi:hi,minFilter:vs,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Bt=A.state.transmissionRenderTarget[rt.id],Qt=rt.viewport||W;Bt.setSize(Qt.z*R.transmissionResolutionScale,Qt.w*R.transmissionResolutionScale);let Dt=R.getRenderTarget(),Nt=R.getActiveCubeFace(),le=R.getActiveMipmapLevel();R.setRenderTarget(Bt),R.getClearColor(it),dt=R.getClearAlpha(),dt<1&&R.setClearColor(16777215,.5),R.clear(),Le&&ee.render(ht);let pe=R.toneMapping;R.toneMapping=ji;let Re=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),A.setupLightsView(rt),re===!0&&vt.setGlobalState(R.clippingPlanes,rt),Qn(C,ht,rt),Jt.updateMultisampleRenderTarget(Bt),Jt.updateRenderTargetMipmap(Bt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Me=0,je=$.length;Me<je;Me++){let Je=$[Me],{object:ke,geometry:_n,material:Kt,group:In}=Je;if(Kt.side===pn&&ke.layers.test(rt.layers)){let Oe=Kt.side;Kt.side=Un,Kt.needsUpdate=!0,gi(ke,ht,rt,_n,Kt,In),Kt.side=Oe,Kt.needsUpdate=!0,oe=!0}}oe===!0&&(Jt.updateMultisampleRenderTarget(Bt),Jt.updateRenderTargetMipmap(Bt))}R.setRenderTarget(Dt,Nt,le),R.setClearColor(it,dt),Re!==void 0&&(rt.viewport=Re),R.toneMapping=pe}function Qn(C,$,ht){let rt=$.isScene===!0?$.overrideMaterial:null;for(let at=0,Bt=C.length;at<Bt;at++){let Qt=C[at],{object:Dt,geometry:Nt,group:le}=Qt,pe=Qt.material;pe.allowOverride===!0&&rt!==null&&(pe=rt),Dt.layers.test(ht.layers)&&gi(Dt,$,ht,Nt,pe,le)}}function gi(C,$,ht,rt,at,Bt){L!==null&&at.isNodeMaterial&&L.setObject(C,at),C.onBeforeRender(R,$,ht,rt,at,Bt),C.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),at.onBeforeRender(R,$,ht,rt,C,Bt),at.transparent===!0&&at.side===pn&&at.forceSinglePass===!1?(at.side=Un,at.needsUpdate=!0,R.renderBufferDirect(ht,$,rt,at,C,Bt),at.side=Ni,at.needsUpdate=!0,R.renderBufferDirect(ht,$,rt,at,C,Bt),at.side=pn):R.renderBufferDirect(ht,$,rt,at,C,Bt),C.onAfterRender(R,$,ht,rt,at,Bt)}function xi(C){let $=0;for(let ht of C)ht.texture!==null&&$++;return $}function Gi(C,$,ht){$.isScene!==!0&&($=de);let rt=ue.get(C),at=A.state.lights,Bt=A.state.shadowsArray,Qt=at.state.version,Dt=yt.getParameters(C,at.state,Bt,$,ht,A.state.lightProbeGridArray),Nt=yt.getProgramCacheKey(Dt),le=rt.programs;rt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,rt.fog=$.fog;let pe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;rt.envMap=U.get(C.envMap||rt.environment,pe),rt.envMapRotation=rt.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,le===void 0&&(C.addEventListener("dispose",Ae),le=new Map,rt.programs=le,rt.programVariants=new Map);let Re=le.get(Nt);if(Re!==void 0){if(rt.currentProgram===Re&&rt.lightsStateVersion===Qt)return Wn(C,Dt),Re}else Dt.uniforms=yt.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,ht,Dt),C.onBeforeCompile(Dt,R),Re=yt.acquireProgram(Dt,Nt),le.set(Nt,Re),rt.uniforms=Dt.uniforms;let oe=rt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(oe.clippingPlanes=vt.uniform),Wn(C,Dt),rt.needsLights=Xn(C),rt.lightsStateVersion=Qt,rt.needsLights&&(oe.ambientLightColor.value=at.state.ambient,oe.sunLights.value=at.state.sun,oe.sunLightShadows.value=at.state.sunShadow,oe.directionalLights.value=at.state.directional,oe.directionalLightShadows.value=at.state.directionalShadow,oe.spotLights.value=at.state.spot,oe.spotLightShadows.value=at.state.spotShadow,oe.rectAreaLights.value=at.state.rectArea,oe.ltc_1.value=at.state.rectAreaLTC1,oe.ltc_2.value=at.state.rectAreaLTC2,oe.pointLights.value=at.state.point,oe.pointLightShadows.value=at.state.pointShadow,oe.hemisphereLights.value=at.state.hemi,oe.sunShadowMatrix.value=at.state.sunShadowMatrix,oe.sunShadowCascade.value=at.state.sunShadowCascade,oe.directionalShadowMatrix.value=at.state.directionalShadowMatrix,oe.spotLightMatrix.value=at.state.spotLightMatrix,oe.spotLightMap.value=at.state.spotLightMap,oe.pointShadowMatrix.value=at.state.pointShadowMatrix),rt.numLightProbeGrids=xi(A.state.lightProbeGridArray),rt.currentProgram=Re,rt.uniformsList=null,Re}function Qc(C,$,ht,rt,at){let Bt=ue.get(C),Qt=Bt.currentProgram.id+","+rt+","+at,Dt=Bt.programVariants.get(Qt);return Dt===void 0?(Dt=Gi(C,$,ht),Bt.programVariants.set(Qt,Dt)):(Bt.currentProgram=Dt,Bt.uniformsList=null,Bt.outputColorSpace=rt,Bt.toneMapping=at),Dt}function pa(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=$r.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Wn(C,$){let ht=ue.get(C);ht.outputColorSpace=$.outputColorSpace,ht.batching=$.batching,ht.batchingColor=$.batchingColor,ht.instancing=$.instancing,ht.instancingColor=$.instancingColor,ht.instancingMorph=$.instancingMorph,ht.skinning=$.skinning,ht.morphTargets=$.morphTargets,ht.morphNormals=$.morphNormals,ht.morphColors=$.morphColors,ht.morphTargetsCount=$.morphTargetsCount,ht.numClippingPlanes=$.numClippingPlanes,ht.numIntersection=$.numClipIntersection,ht.vertexAlphas=$.vertexAlphas,ht.vertexTangents=$.vertexTangents,ht.toneMapping=$.toneMapping}function Hi(C,$,ht,rt,at){$.isScene!==!0&&($=de),Jt.resetTextureUnits();let Bt=$.fog,Qt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?$.environment:null,Dt=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ne.workingColorSpace,Nt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,le=U.get(rt.envMap||Qt,Nt),pe=rt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Re=!!ht.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),oe=!!ht.morphAttributes.position,Me=!!ht.morphAttributes.normal,je=!!ht.morphAttributes.color,Je=ji;rt.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Je=R.toneMapping);let ke=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,_n=ke!==void 0?ke.length:0,Kt=ue.get(rt),In=A.state.lights;if(re===!0&&(ve===!0||C!==k)){let We=C===k&&rt.id===K;vt.setState(rt,C,We)}let Oe=!1,ti=!1;rt.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==In.state.version||at.isBatchedMesh&&Kt.batching===!1||!at.isBatchedMesh&&Kt.batching===!0||at.isBatchedMesh&&Kt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Kt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Kt.instancing===!1||!at.isInstancedMesh&&Kt.instancing===!0||at.isSkinnedMesh&&Kt.skinning===!1||!at.isSkinnedMesh&&Kt.skinning===!0||at.isInstancedMesh&&Kt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Kt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Kt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Kt.instancingMorph===!1&&at.morphTexture!==null||Kt.envMap!==le||rt.fog===!0&&Kt.fog!==Bt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==vt.numPlanes||Kt.numIntersection!==vt.numIntersection)||Kt.vertexAlphas!==pe||Kt.vertexTangents!==Re||Kt.morphTargets!==oe||Kt.morphNormals!==Me||Kt.morphColors!==je||Kt.morphTargetsCount!==_n||Kt.numLightProbeGrids!==xi(A.state.lightProbeGridArray)?Oe=!0:(Kt.outputColorSpace!==Dt||Kt.toneMapping!==Je)&&(ti=!0):(Oe=!0,Kt.__version=rt.version);let cn=Kt.currentProgram;(Oe===!0||ti===!0)&&(cn=ti===!0?Qc(rt,$,at,Dt,Je):Gi(rt,$,at),L&&rt.isNodeMaterial&&L.onUpdateProgram(rt,cn,Kt));let Ss=!1,Ai=!1,vi=!1,Ge=cn.getUniforms(),gn=Kt.uniforms;if(It.useProgram(cn.program)&&(Ss=!0,Ai=!0,vi=!0),rt.id!==K&&(K=rt.id,Ai=!0),Ss||k!==C){It.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ge.setValue(j,"projectionMatrix",C.projectionMatrix),Ge.setValue(j,"viewMatrix",C.matrixWorldInverse);let dn=Ge.map.cameraPosition;dn!==void 0&&dn.setValue(j,ce.setFromMatrixPosition(C.matrixWorld)),Fe.logarithmicDepthBuffer&&Ge.setValue(j,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ge.setValue(j,"isOrthographic",C.isOrthographicCamera===!0),k!==C&&(k=C,Ai=!0,vi=!0)}if(Kt.needsLights&&(In.state.sunShadowMap.length>0&&Ge.setValue(j,"sunShadowMap",In.state.sunShadowMap,Jt),In.state.directionalShadowMap.length>0&&Ge.setValue(j,"directionalShadowMap",In.state.directionalShadowMap,Jt),In.state.spotShadowMap.length>0&&Ge.setValue(j,"spotShadowMap",In.state.spotShadowMap,Jt),In.state.pointShadowMap.length>0&&Ge.setValue(j,"pointShadowMap",In.state.pointShadowMap,Jt)),at.isSkinnedMesh){Ge.setOptional(j,at,"bindMatrix"),Ge.setOptional(j,at,"bindMatrixInverse");let We=at.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ge.setValue(j,"boneTexture",We.boneTexture,Jt))}at.isBatchedMesh&&(Ge.setOptional(j,at,"batchingTexture"),Ge.setValue(j,"batchingTexture",at._matricesTexture,Jt),Ge.setOptional(j,at,"batchingIdTexture"),Ge.setValue(j,"batchingIdTexture",at._indirectTexture,Jt),Ge.setOptional(j,at,"batchingColorTexture"),at._colorsTexture!==null&&Ge.setValue(j,"batchingColorTexture",at._colorsTexture,Jt));let Ln=ht.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&X.update(at,ht,cn),(Ai||Kt.receiveShadow!==at.receiveShadow)&&(Kt.receiveShadow=at.receiveShadow,Ge.setValue(j,"receiveShadow",at.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&$.environment!==null&&(gn.envMapIntensity.value=$.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=Z1()),Ai){if(Ge.setValue(j,"toneMappingExposure",R.toneMappingExposure),Kt.needsLights&&gr(gn,vi),Bt&&rt.fog===!0&&wt.refreshFogUniforms(gn,Bt),wt.refreshMaterialUniforms(gn,rt,et,c,A.state.transmissionRenderTarget[C.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let We=S,dn=0;for(let ei of A.state.lightProbeGridArray)ei.texture!==null&&(We.textures[dn]=ei.texture,We.min[dn]=ei.boundingBox.min,We.max[dn]=ei.boundingBox.max,We.resolution[dn]=ei.resolution,We.intensity[dn]=ei.intensity,dn++);for(let ei in We)We[ei].length=dn;gn.probesSH.value=We.textures,gn.probesMin.value=We.min,gn.probesMax.value=We.max,gn.probesResolution.value=We.resolution,gn.probesIntensity.value=We.intensity}$r.upload(j,pa(Kt),gn,Jt)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&($r.upload(j,pa(Kt),gn,Jt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ge.setValue(j,"center",at.center),Ge.setValue(j,"modelViewMatrix",at.modelViewMatrix),Ge.setValue(j,"normalMatrix",at.normalMatrix),Ge.setValue(j,"modelMatrix",at.matrixWorld),rt.uniformsGroups!==void 0){let We=rt.uniformsGroups;for(let dn=0,ei=We.length;dn<ei;dn++){let so=We[dn];Gt.update(so,cn),Gt.bind(so,cn)}}return cn}function gr(C,$){C.ambientLightColor.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function Xn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(C,$,ht){let rt=ue.get(C);rt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ue.get(C.texture).__webglTexture=$,ue.get(C.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ht,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){let ht=ue.get(C);ht.__webglFramebuffer=$,ht.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,ht=0){q=C,V=$,B=ht;let rt=null,at=!1,Bt=!1;if(C){let Dt=ue.get(C);if(Dt.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(j.FRAMEBUFFER,Dt.__webglFramebuffer),W.copy(C.viewport),Q.copy(C.scissor),mt=C.scissorTest,It.viewport(W),It.scissor(Q),It.setScissorTest(mt),K=-1;return}else if(Dt.__webglFramebuffer===void 0)Jt.setupRenderTarget(C);else if(Dt.__hasExternalTextures)Jt.rebindTextures(C,ue.get(C.texture).__webglTexture,ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let pe=C.depthTexture;if(Dt.__boundDepthTexture!==pe){if(pe!==null&&ue.has(pe)&&(C.width!==pe.image.width||C.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(C)}}let Nt=C.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Bt=!0);let le=ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(le[$])?rt=le[$][ht]:rt=le[$],at=!0):C.samples>0&&Jt.useMultisampledRTT(C)===!1?rt=ue.get(C).__webglMultisampledFramebuffer:Array.isArray(le)?rt=le[ht]:rt=le,W.copy(C.viewport),Q.copy(C.scissor),mt=C.scissorTest}else W.copy(nt).multiplyScalar(et).round(),Q.copy(bt).multiplyScalar(et).round(),mt=Lt;if(ht!==0&&(rt=N),It.bindFramebuffer(j.FRAMEBUFFER,rt)&&It.drawBuffers(C,rt),It.viewport(W),It.scissor(Q),It.setScissorTest(mt),at){let Dt=ue.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+$,Dt.__webglTexture,ht)}else if(Bt){let Dt=$;for(let Nt=0;Nt<C.textures.length;Nt++){let le=ue.get(C.textures[Nt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Nt,le.__webglTexture,ht,Dt)}}else if(C!==null&&ht!==0){let Dt=ue.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Dt.__webglTexture,ht)}K=-1};function ma(C){let $=ue.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=Fe.textureFormatReadable(C.format),$.__typeReadable=Fe.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,ht,rt,at,Bt,Qt,Dt=0){if(!(C&&C.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qt!==void 0&&(Nt=Nt[Qt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let le=It.getBoundFramebuffer(j.READ_FRAMEBUFFER);It.bindFramebuffer(j.READ_FRAMEBUFFER,Nt);try{let pe=C.textures[Dt],Re=pe.format,oe=pe.type;C.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Dt);let Me=ma(pe);if(Me.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-rt&&ht>=0&&ht<=C.height-at&&j.readPixels($,ht,rt,at,Rt.convert(Re),Rt.convert(oe),Bt)}finally{It.bindFramebuffer(j.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(C,$,ht,rt,at,Bt,Qt,Dt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qt!==void 0&&(Nt=Nt[Qt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if($>=0&&$<=C.width-rt&&ht>=0&&ht<=C.height-at){let le=It.getBoundFramebuffer(j.READ_FRAMEBUFFER);It.bindFramebuffer(j.READ_FRAMEBUFFER,Nt);let pe=C.textures[Dt],Re=pe.format,oe=pe.type;C.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Dt);let Me=ma(pe);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,je),j.bufferData(j.PIXEL_PACK_BUFFER,Bt.byteLength,j.STREAM_READ),j.readPixels($,ht,rt,at,Rt.convert(Re),Rt.convert(oe),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),It.bindFramebuffer(j.READ_FRAMEBUFFER,le);let Je=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await lp(j,Je,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,je),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Bt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(je),j.deleteSync(Je),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,ht=0){let rt=Math.pow(2,-ht),at=Math.floor(C.image.width*rt),Bt=Math.floor(C.image.height*rt),Qt=$!==null?$.x:0,Dt=$!==null?$.y:0;Jt.setTexture2D(C,0),It.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,ht,0,0,Qt,Dt,at,Bt),It.unbindTexture()},this.copyTextureToTexture=function(C,$,ht=null,rt=null,at=0,Bt=0){let Qt,Dt,Nt,le,pe,Re,oe,Me,je,Je=C.isCompressedTexture?C.mipmaps[Bt]:C.image;if(ht!==null)Qt=ht.max.x-ht.min.x,Dt=ht.max.y-ht.min.y,Nt=ht.isBox3?ht.max.z-ht.min.z:1,le=ht.min.x,pe=ht.min.y,Re=ht.isBox3?ht.min.z:0;else{let Ge=Math.pow(2,-at);Qt=Math.floor(C.width*Ge),Dt=Math.floor(C.height*Ge),C.isDataArrayTexture?Nt=Je.depth:C.isData3DTexture?Nt=Math.floor(Je.depth*Ge):Nt=1,le=0,pe=0,Re=0}rt!==null?(oe=rt.x,Me=rt.y,je=rt.z):(oe=0,Me=0,je=0);let ke=Rt.convert($.format),_n=Rt.convert($.type),Kt;$.isData3DTexture?(Jt.setTexture3D($,0),Kt=j.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Jt.setTexture2DArray($,0),Kt=j.TEXTURE_2D_ARRAY):(Jt.setTexture2D($,0),Kt=j.TEXTURE_2D),It.activeTexture(j.TEXTURE0),It.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,$.flipY),It.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),It.pixelStorei(j.UNPACK_ALIGNMENT,$.unpackAlignment);let In=It.getParameter(j.UNPACK_ROW_LENGTH),Oe=It.getParameter(j.UNPACK_IMAGE_HEIGHT),ti=It.getParameter(j.UNPACK_SKIP_PIXELS),cn=It.getParameter(j.UNPACK_SKIP_ROWS),Ss=It.getParameter(j.UNPACK_SKIP_IMAGES);It.pixelStorei(j.UNPACK_ROW_LENGTH,Je.width),It.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Je.height),It.pixelStorei(j.UNPACK_SKIP_PIXELS,le),It.pixelStorei(j.UNPACK_SKIP_ROWS,pe),It.pixelStorei(j.UNPACK_SKIP_IMAGES,Re);let Ai=C.isDataArrayTexture||C.isData3DTexture,vi=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){let Ge=ue.get(C),gn=ue.get($),Ln=ue.get(Ge.__renderTarget),We=ue.get(gn.__renderTarget);It.bindFramebuffer(j.READ_FRAMEBUFFER,Ln.__webglFramebuffer),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let dn=0;dn<Nt;dn++)Ai&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ue.get(C).__webglTexture,at,Re+dn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ue.get($).__webglTexture,Bt,je+dn)),j.blitFramebuffer(le,pe,le+Qt,pe+Dt,oe,Me,oe+Qt,Me+Dt,j.DEPTH_BUFFER_BIT,j.NEAREST);It.bindFramebuffer(j.READ_FRAMEBUFFER,null),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(at!==0||C.isRenderTargetTexture||ue.has(C)){let Ge=ue.get(C),gn=ue.get($);It.bindFramebuffer(j.READ_FRAMEBUFFER,P),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,O);for(let Ln=0;Ln<Nt;Ln++)Ai?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ge.__webglTexture,at,Re+Ln):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ge.__webglTexture,at),vi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,gn.__webglTexture,Bt,je+Ln):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,gn.__webglTexture,Bt),at!==0?j.blitFramebuffer(le,pe,le+Qt,pe+Dt,oe,Me,oe+Qt,Me+Dt,j.COLOR_BUFFER_BIT,j.NEAREST):vi?j.copyTexSubImage3D(Kt,Bt,oe,Me,je+Ln,le,pe,Qt,Dt):j.copyTexSubImage2D(Kt,Bt,oe,Me,le,pe,Qt,Dt);It.bindFramebuffer(j.READ_FRAMEBUFFER,null),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else vi?C.isDataTexture||C.isData3DTexture?j.texSubImage3D(Kt,Bt,oe,Me,je,Qt,Dt,Nt,ke,_n,Je.data):$.isCompressedArrayTexture?j.compressedTexSubImage3D(Kt,Bt,oe,Me,je,Je.width,Je.height,Nt,ke,Je.data):j.texSubImage3D(Kt,Bt,oe,Me,je,Qt,Dt,Nt,ke,_n,Je):C.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Bt,oe,Me,Qt,Dt,ke,_n,Je.data):C.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Bt,oe,Me,Je.width,Je.height,ke,Je.data):j.texSubImage2D(j.TEXTURE_2D,Bt,oe,Me,Qt,Dt,ke,_n,Je);It.pixelStorei(j.UNPACK_ROW_LENGTH,In),It.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Oe),It.pixelStorei(j.UNPACK_SKIP_PIXELS,ti),It.pixelStorei(j.UNPACK_SKIP_ROWS,cn),It.pixelStorei(j.UNPACK_SKIP_IMAGES,Ss),Bt===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&j.generateMipmap(Kt),It.unbindTexture()},this.initRenderTarget=function(C){ue.get(C).__webglFramebuffer===void 0&&Jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Jt.setTextureCube(C,0):C.isData3DTexture?Jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Jt.setTexture2DArray(C,0):Jt.setTexture2D(C,0),It.unbindTexture()},this.resetState=function(){V=0,B=0,q=null,It.reset(),zt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var di=Math.PI*2,Yt=500,mn=60,Fn=12,ks=Math.ceil((Yt+mn*2)/Fn),Vc=Yt+mn*2,Hc=(()=>{let i=Math.hypot(-.5,.74,.58);return{x:-.5/i,y:.74/i,z:.58/i}})(),Wc=-Hc.x/Hc.y,Xc=Hc.z/Hc.y,Wt=(i,t,e)=>Math.max(t,Math.min(e,i)),qc=35.75,ef=139.706,nf=Math.cos(qc*Math.PI/180)*111319.49,sf=110940,Kp=i=>qc+i/sf,$p=i=>ef+i/nf,Yc=(i,t)=>[(t-ef)*nf,(i-qc)*sf],Rn=(i,t=18)=>(ef+i/nf+180)/360*2**t,Sn=(i,t=18)=>(1-Math.asinh(Math.tan((qc+i/sf)*Math.PI/180))/Math.PI)/2*2**t,ys=-9600,Ms=-3200,Pn=8,On=1600,is=1360,ca=64,to=On*Pn/ca,rf=is*Pn/ca,Bi=(i,t,e=0,n=0)=>{let s=[],r=0,o=0;for(;t+1<i.length;t+=2)r+=i[t],o+=i[t+1],s.push([r/10+e,o/10+n]);return s},an=i=>{let t=parseInt(i.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]};function ss(i){let t=0,e=[0];for(let n=1;n<i.length;n++)t+=Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1]),e.push(t);return e}function Si(i,t,e){let n=1,s=i.length-1;for(;n<s;){let u=n+s>>1;t[u]<e?n=u+1:s=u}let r=n,o=t[r]-t[r-1]||1,a=(e-t[r-1])/o,l=i[r-1],h=i[r];return[l[0]+(h[0]-l[0])*a,l[1]+(h[1]-l[1])*a,(h[0]-l[0])/o,(h[1]-l[1])/o]}function ha(i,t){let e=1e9;for(let n=1;n<t.length;n++){let s=t[n-1][0],r=t[n-1][1],o=t[n][0]-s,a=t[n][1]-r,l=o*o+a*a||1,h=Wt(((i[0]-s)*o+(i[1]-r)*a)/l,0,1),u=Math.hypot(s+o*h-i[0],r+a*h-i[1]);u<e&&(e=u)}return e}function zi(i,t){let e=ss(i),n=e[e.length-1],s=Math.max(1,Math.round(n/t)),r=[];for(let o=0;o<=s;o++){let a=Si(i,e,n*o/s);r.push([a[0],a[1],n*o/s])}return r}function hr(i,t){return i.map((e,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],o=Math.hypot(r[0]-s[0],r[1]-s[1])||1;return[e[0]-(r[1]-s[1])/o*t,e[1]+(r[0]-s[0])/o*t,e[2]||0]})}var eo=(i,t,e,n)=>t>i[0]-n&&t<i[2]+n&&e>i[1]-n&&e<i[3]+n,Zc=i=>{let t=[1e9,1e9,-1e9,-1e9];for(let e of i)t[0]=Math.min(t[0],e[0]),t[1]=Math.min(t[1],e[1]),t[2]=Math.max(t[2],e[0]),t[3]=Math.max(t[3],e[1]);return t},J1={c:1,cc:1},ns=class{constructor(t){this.sz=t,this.df={},this.d={};for(let e in t)this.d[e]=[];this.i=[],this.n=0}v(t){for(let e in this.sz){let n=t[e]===void 0?this.df[e]:t[e];if(this.sz[e]===1)this.d[e].push(n);else for(let s=0;s<this.sz[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}out(){let t={n:this.n,at:{}};for(let e in this.sz){let n=this.d[e];if(J1[e]){let s=this.sz[e],r=new Uint8Array(this.n*4);for(let o=0;o<this.n;o++)for(let a=0;a<s;a++)r[o*4+a]=Math.round(Wt(n[o*s+a],0,1)*255);t.at[e]=[r,4,1]}else t.at[e]=[new Float32Array(n),this.sz[e],0]}return t.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),t}};function ur(i,t,e,n,s,r,o,a,l,h=0){let u=Math.cos(s),m=Math.sin(s),f=[[-1,-1],[1,-1],[1,1],[-1,1]].map(p=>[t+u*p[0]*r/2-m*p[1]*o/2,e+m*p[0]*r/2+u*p[1]*o/2]);for(let p=0;p<4;p++){let g=f[p],y=f[(p+1)%4],x=Math.hypot(y[0]-g[0],y[1]-g[1]),v=[(y[1]-g[1])/x,0,(y[0]-g[0])/x],M=[[g,n],[y,n],[y,n+a],[g,n+a]].map(T=>i.v({position:[T[0][0],T[1],-T[0][1]],normal:v,c:l,e:h}));i.quad(...M)}i.quad(...f.map(p=>i.v({position:[p[0],n+a,-p[1]],normal:[0,1,0],c:l,e:h})))}var K1=new tt(-.5,.74,.58).normalize(),ge={uN:{value:0},uSun:{value:K1},uFog:{value:new Ce("#dfe8ec")},uFogR:{value:new jt(240,620)},uCar:{value:new tt},uDir:{value:new jt(1,0)},uTime:{value:0},uBrake:{value:0},uSpot:{value:new qe(0,0,10,1)},uPho:{value:0},uLow:{value:0},uPh:{value:null},uPf:{value:null},uPm:{value:new qe},uPn:{value:new qe},uPc:{value:new qe(0,0,1,1)},uCut:{value:0},uG:{value:null},uD:{value:null},uC:{value:new qe}},bi=`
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
`,pi=i=>i.toFixed(1),mi=`uniform highp sampler2D uG; uniform highp sampler2D uD;
float gh(vec2 q){ return texture2D(uG,vec2((q.x-(${pi(ys-Pn/2)}))/${pi(On*Pn)},(-q.y-(${pi(Ms-Pn/2)}))/${pi(is*Pn)})).r; }
float gt(vec2 q){ vec2 p=clamp(vec2(q.x-(${pi(ys)}),-q.y-(${pi(Ms)}))/${pi(Pn)},vec2(0.),vec2(${pi(On-2)},${pi(is-2)})), i=floor(p), f=p-i; ivec2 k=ivec2(i); float a=texelFetch(uG,k,0).r, d=texelFetch(uG,k+ivec2(1,1),0).r; if(f.x>=f.y){ float b=texelFetch(uG,k+ivec2(1,0),0).r; return a+(b-a)*f.x+(d-b)*f.y; } float c=texelFetch(uG,k+ivec2(0,1),0).r; return a+(c-a)*f.y+(d-c)*f.x; }
float gl(vec2 q,float g){ vec2 n=vec2(gh(q-vec2(g,0.))-gh(q+vec2(g,0.)),gh(q-vec2(0.,g))-gh(q+vec2(0.,g)))/(2.*g); vec3 u=normalize(vec3(-.5,.74,.58)); return dot(normalize(vec3(n.x,1.,n.y)),u)-u.y; }
float gd(vec3 a){ vec2 t=texture2D(uD,vec2((a.x-(${pi(ys)}))/${pi(On*Pn)},(-a.y-(${pi(Ms)}))/${pi(is*Pn)})).rg; return mix(gh(a.xy),a.z>0.?t.x:t.y,smoothstep(1.5,7.,abs(a.z))); }
`,jp="c*=clamp(1.+vG*mix(1.5,.95,uPho),.62,1.28);",Qp=i=>`gl_Position.z+=projectionMatrix[3][2]*${(i/(1-i)).toFixed(4)};`,Jc=`uniform sampler2D uPh; uniform sampler2D uPf; uniform vec4 uPm; uniform vec4 uPn; uniform vec4 uPc; uniform float uPho; uniform float uLow;
vec4 phN(vec2 q){ vec4 t=texture2D(uPh,vec2(q.x*uPm.x+uPm.y,q.y*uPm.z+uPm.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.z*.84,uPc.z*.97,distance(q,uPc.xy)))); }
vec4 phF(vec2 q){ vec4 t=texture2D(uPf,vec2(q.x*uPn.x+uPn.y,q.y*uPn.z+uPn.w)); return vec4(t.rgb/max(t.a,.004),t.a*uPho*(1.-smoothstep(uPc.w*.86,uPc.w*.98,distance(q,uPc.xy)))); }
`,tm=new nn({uniforms:ge,side:Ni,vertexShader:mi+`
  attribute vec2 a; attribute vec4 w; attribute vec3 c; attribute vec2 n2; attribute vec2 r;
  varying vec2 vA; flat varying vec4 vW; varying vec3 vC; varying vec3 vP; varying float vS;
  uniform vec3 uSun;
  void main(){ vW=w; vC=c; vec4 p=vec4(position,1.); float b=gh(r); p.y=a.y>0.?b+p.y:min(b,gh(p.xz))-2.; vA=vec2(a.x,p.y-b); vP=p.xyz; // r = \u5EFA\u7269\u306E\u9AD8\u3055\u306E\u57FA\u6E96\u306B\u3059\u308B\u6240\uFF08\u9053\u306B\u9762\u3057\u305F\u58C1\u306E\u524D\uFF09\u3002\u58C1\u306E\u4E0B\u306F\u3001\u5742\u306E\u4E0B\u306E\u5730\u9762\u307E\u3067\u306E\u3070\u3059
    float d=n2.x*uSun.x+n2.y*uSun.z; vS=.74+.34*max(d,0.)+.10*min(d,0.); gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:bi+`
  varying vec2 vA; flat varying vec4 vW; varying vec3 vC; varying vec3 vP; varying float vS;
  // \u5E97\u306E\u30AC\u30E9\u30B9\u306E\u4E2D\uFF1A\u68DA\u3068\u3001\u5965\u306E\u660E\u304B\u308A\u3002\u3068\u304D\u3069\u304D\u9589\u307E\u3063\u305F\u30B7\u30E3\u30C3\u30BF\u30FC
  vec3 shopf(float x,float y,float r){ if(r<.16) return vec3(.74,.75,.74)*(.92+.08*step(.5,fract(y*6.)));
    vec3 a=mix(vec3(.52,.60,.65),vec3(.90,.83,.68),.35+.5*fract(r*7.)); float sh=step(.86,fract(y*1.35+r))*step(y,1.9); a*=1.-.28*sh; a*=mix(.78,1.08,smoothstep(.1,2.4,y)); return a*(1.-.25*step(y,.42)); }
  void main(){ cut(vP);
    float L=vW.x, H=vW.y, k=floor(vW.z+.5), sd=vW.w;
    float fh=H<6.?2.7:2.95, fl=floor(vA.y/fh), fv=vA.y/fh-fl, top=step((fl+1.)*fh-.35,H);
    vec3 col=mix(vC,vec3(.66,.65,.62),step(vA.y,0.)); float lum=vS*mix(.80,1.,smoothstep(0.,3.,vA.y));
    vec3 em=vec3(0.);
    float cw= k<.5?3.6 : k<1.5?2.7 : k<2.5?3.4 : k<3.5?2.2 : 5.;
    float n=max(1.,floor(L/cw)); float u=vA.x/L*n; float cu=floor(u), fu=u-cu; float id=h21(vec2(cu+sd*91.,fl+sd*37.));
    vec2 fw=vec2(fwidth(vA.x/L*n),fwidth(vA.y/fh)); float far=smoothstep(.12,.45,max(fw.x,fw.y));
    vec2 aa=max(fw,vec2(.004));
    #define BOX(x,a1,b1,s) (smoothstep(a1-s,a1+s,x)*(1.-smoothstep(b1-s,b1+s,x)))
    float win=0., cov=0.; vec3 glass=mix(vec3(.30,.36,.42),vec3(.58,.67,.73),h11(id*77.)*.55+.18*fv);
    float ok=step(1.6,L)*top*step(0.,vA.y);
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
  }`}),em=new nn({uniforms:ge,side:Ni,vertexShader:mi+`attribute vec3 e; uniform vec4 uC; varying vec3 vP; varying float vG;
  void main(){ vec2 q=position.xz+uC.xy; float d=max(abs(q.x-uC.z),abs(q.y-uC.w)), m=clamp((d-30.*e.z)/(8.*e.z),0.,1.), h=gh(q); if(m>0.&&(e.x!=0.||e.y!=0.)) h=mix(h,.5*(gh(q+e.xy)+gh(q-e.xy)),m);
    vG=gl(q,max(e.z,8.)); vP=vec3(q.x,h,q.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:bi+Jc+`varying vec3 vP; varying float vG;
  void main(){ vec2 q=vP.xz; float d=distance(vP,cameraPosition), nr=smoothstep(60.,8.,d); vec3 c=vec3(.812,.796,.749); c*=.95+.10*vn(q*.35); c*=1.-.06*nr*vn(q*3.);
    vec4 f=phF(q), n=phN(q); c=mix(c,f.rgb,f.a); c=mix(c,n.rgb,n.a); ${jp} gl_FragColor=vec4(fog(light(c,vP),vP),1.); }`}),nm=new nn({uniforms:ge,depthWrite:!1,side:pn,transparent:!1,blending:Jo,blendSrc:Yr,blendDst:Zr,blendSrcAlpha:Ko,blendDstAlpha:$o,vertexShader:mi+`attribute vec3 c; attribute float t; attribute float k; varying vec3 vC; varying float vT; varying float vK; varying vec3 vP; varying float vG;
  void main(){ vC=c; vT=t; vK=k; vec4 p=vec4(position,1.); p.y+=gh(p.xz); vG=gl(p.xz,8.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; ${Qp(.06)} }`,fragmentShader:bi+Jc+`varying vec3 vC; varying float vT; varying float vK; varying vec3 vP; varying float vG;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz; float a=1.;
    if(uPho>.01&&(vK<.5||vK>1.5)){ float v=max(phN(q).a,phF(q).a); a=vK<.5?mix(1.,uLow*(1.-smoothstep(28.,72.,d)),v):1.-v; if(a<.004) discard; }
    if(vT<.5){ c*=.95+.10*vn(q*.35); c*=1.-.06*nr*vn(q*3.); }
    else if(vT<1.5){ c*=.96+.08*vn(q*.22); c*=1.+nr*(.07*(h21(floor(q*34.))-.5)); }  // \u30A2\u30B9\u30D5\u30A1\u30EB\u30C8
    else if(vT<2.5){ float n=vn(q*.18); c=mix(c,c*vec3(1.10,1.02,.84),smoothstep(.45,.75,n)); c*=.92+.16*vn(q*1.7); } // \u8349\u5730
    else if(vT<3.5){ vec2 g=abs(fract(q*vec2(1.,1.)/ .6)-.5); float l=smoothstep(.47,.5,max(g.x,g.y)); c*=1.-.10*l*nr; }  // \u6B69\u9053\u306E\u6577\u77F3
    else if(vT<4.5){ c*=.85+.3*h21(floor(q*7.))*nr+.15*(1.-nr); }                       // \u7802\u5229
    else if(vT>5.5){ c*=.94+.12*vn(q*.12+uTime*.05); }                                   // \u6C34
    ${jp} c=light(c,vP); gl_FragColor=vec4(fog(c,vP),a); }`}),im=new nn({uniforms:ge,side:pn,vertexShader:mi+`attribute vec3 c; attribute float t; attribute float sh; varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vC=c; vT=t; vH=sh; vec4 p=vec4(position,1.); p.y+=gt(p.xz); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:bi+`varying vec3 vC; varying float vT; varying float vH; varying vec3 vP;
  void main(){ vec3 c=vC; float d=distance(vP,cameraPosition); float nr=smoothstep(60.,8.,d); vec2 q=vP.xz;
    if(vT<1.5){ c*=.96+.08*vn(q*.22); c*=1.+nr*(.07*(h21(floor(q*34.))-.5)); }
    c=light(c,vP); c=mix(c,vec3(.10,.14,.24),.38*(1.-uN)*smoothstep(.3,.7,vH)); gl_FragColor=vec4(fog(c,vP),1.); }`}),sm=i=>new nn({defines:i,uniforms:ge,depthWrite:!1,transparent:!1,blending:Jo,blendSrc:Yr,blendDst:Zr,blendSrcAlpha:Ko,blendDstAlpha:$o,side:pn,stencilWrite:!0,stencilRef:1,stencilFunc:517,stencilZPass:7681,vertexShader:mi+`varying vec3 vP;
  #ifdef WOOD
    attribute vec4 iA; // \u6728\u306E\u5F71\uFF1A\u5834\u6240\uFF08x, z\uFF09\u30FB\u9AD8\u3055\u30FB\u679D\u306E\u5E83\u3055
    void main(){ float h=iA.z, d=distance(iA.xy,cameraPosition.xz); vec2 q=iA.xy+vec2(.6757,-.7838)*vec2(1.,1.)*h*.62+position.xz*iA.w*1.05*(1.-smoothstep(100.,122.,d)); vec4 p=vec4(q.x,gh(q),q.y,1.);
  #else
    void main(){ vec4 p=vec4(position,1.); p.y+=gh(p.xz);
  #endif
    vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; ${Qp(.17)} }`,fragmentShader:bi+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); float a=.38*(1.-uN)*(1.-smoothstep(uFogR.x*.6,uFogR.y*.8,d)); gl_FragColor=vec4(.10,.14,.24,a); }"}),no=sm({}),rm=sm({WOOD:1});function Kn(i){return new nn(Object.assign({uniforms:ge,side:pn,defines:{},vertexShader:mi+`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying vec3 vL;
    #ifdef GA
      attribute vec3 ax;
    #endif
    uniform vec3 uSun;
    void main(){ mat4 m=modelMatrix; vC=c;
      #ifdef USE_INSTANCING
        m=m*instanceMatrix;
      #endif
      #ifdef USE_INSTANCING_COLOR
        if(c.r>.989&&c.g<.012&&c.b>.989) vC=instanceColor; else vC=c;
      #endif
      vE=e; vL=position; vec3 n=normalize(mat3(m)*normal); float d=dot(n,uSun); vS=.66+.30*max(d,0.)+.14*n.y+.06*min(d,0.);
      vec4 p=m*vec4(position,1.);
      #ifdef GI
        p.y+=gh(m[3].xz);
      #endif
      #ifdef GO
        p.y+=gt(p.xz);
      #endif
      #ifdef GA
        #ifdef GF
          if(position.y<.01) p.y=gh(p.xz)-1.; else
        #endif
        p.y+=gd(ax);
      #endif
      vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:bi+`varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying vec3 vL;
    void main(){ vec3 b=vC*min(vS,1.12); vec3 c=light(b,vP);
      #ifdef CAR
        c=mix(b,b*vec3(.46,.48,.58),uN);
      #endif
      float e=min(vE,1.)*uN*(vE>1.5?0.:1.); if(vE>1.5) e=max(uBrake,.55*uN);
      c=mix(c,vC*1.12,e); gl_FragColor=vec4(fog(c,vP),1.); }`},i||{}))}var om=new nn({uniforms:ge,transparent:!0,depthWrite:!1,vertexShader:mi+"attribute vec4 q; varying vec3 vP; void main(){ vec4 p=vec4(position,1.); vec2 d=q.zw-q.xy; p.y+=mix(gh(q.xy),gh(q.zw),clamp(dot(p.xz-q.xy,d)/max(dot(d,d),.01),0.,1.)); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:bi+"varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); gl_FragColor=vec4(mix(vec3(.16,.17,.19),vec3(.02),uN),.62*(1.-smoothstep(50.,130.,d))); }"}),am=new nn({uniforms:ge,side:Un,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p; }",fragmentShader:bi+`varying vec3 vD; void main(){ vec3 d=normalize(vD); float h=clamp(d.y,0.,1.);
    vec3 day=mix(uFog,vec3(.42,.65,.86),pow(h,.55)); vec2 q=d.xz/(d.y+.18); float cl=vn(q*1.6)*.6+vn(q*3.7+7.)*.3+vn(q*8.)*.1; day=mix(day,vec3(1.),smoothstep(.52,.78,cl)*smoothstep(.02,.25,h)*.75);
    vec3 ngt=mix(uFog,vec3(.03,.045,.10),pow(h,.5)); float st=step(.9975,h21(floor(d.xz/(d.y+.3)*190.)))*smoothstep(.08,.4,h); ngt+=st*.55;
    gl_FragColor=vec4(mix(day,ngt,uN),1.); }`}),lm=new nn({uniforms:ge,side:pn,vertexShader:mi+`attribute vec3 c; attribute float e; attribute vec2 r; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying float vY; uniform vec3 uSun;
  void main(){ vC=c; vE=e; vY=normal.y; vS=.66+.30*max(dot(normal,uSun),0.)+.14*normal.y; vec4 p=vec4(position,1.); p.y+=gh(r); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:bi+Jc+`varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; varying float vY;
  void main(){ vec4 n=uPho>.01?phN(vP.xz):vec4(0.); if(vE>.0001&&vE<.001&&n.a>.5) discard; cut(vP); vec3 b=vC*min(vS,1.12); vec3 c=light(vY>.3?mix(b,n.rgb,n.a):b,vP); float e=vE>.01?min(vE,1.)*uN:0.; gl_FragColor=vec4(fog(mix(c,vC*1.12,e),vP),1.); }`}),cm=i=>new nn({uniforms:ge,side:pn,defines:i,vertexShader:mi+`attribute vec3 c; attribute float e; varying vec3 vC; varying float vE; varying vec3 vP; varying float vS; uniform vec3 uSun;
  #ifndef SPAN
    attribute vec3 ax;
  #endif
  void main(){ vC=c; vE=e; vS=.66+.30*max(dot(normal,uSun),0.)+.14*normal.y; vec4 p=vec4(position,1.);
    #ifndef SPAN
      p.y+=gd(ax);
    #endif
    vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:bi+Jc+`varying vec3 vC; varying float vE; varying vec3 vP; varying float vS;
  void main(){ cut(vP); vec3 b=vC*min(vS,1.12); if(vE>.5&&uPho>.01){ vec4 f=phF(vP.xz), n=phN(vP.xz); float w=1.-uLow*(1.-smoothstep(28.,72.,distance(vP,cameraPosition))); if(vE>1.5){ if(max(f.a,n.a)*w>.5) discard; } else { b=mix(b,f.rgb,f.a*w); b=mix(b,n.rgb,n.a*w); } } gl_FragColor=vec4(fog(light(b,vP),vP),1.); }`}),of=cm({}),hm=cm({SPAN:1});function we(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Float32Array(n),o=typeof t=="string"?an(t):t;for(let a=0;a<n;a++)s.set(o,a*3),r[a]=e||0;return i.setAttribute("c",new Ee(s,3)),i.setAttribute("e",new Ee(r,1)),i.deleteAttribute("uv"),i}function wi(i){let t={position:[],normal:[],c:[],e:[]},e=[],n=0;for(let r of i){for(let a in t){let l=r.attributes[a].array;for(let h=0;h<l.length;h++)t[a].push(l[h])}let o=r.attributes.position.count;if(r.index)for(let a of r.index.array)e.push(a+n);else for(let a=0;a<o;a++)e.push(a+n);n+=o}let s=new Ye;for(let r in t)s.setAttribute(r,new Ee(new Float32Array(t[r]),r==="e"?1:3));return s.setIndex(e),s}var af=[1,0,1],$1="#a3a29c",um=()=>wi([we(new Cn(.018,.028,.45,5).translate(0,.22,0),"#6b5a48"),we(new ir(.3,1).scale(1,.95,1).translate(.02,.66,0),af),we(new ir(.22,1).translate(-.14,.5,.1),af),we(new ir(.2,1).translate(.16,.52,-.08),af)]),fm=()=>wi([we(new Cn(.11,.16,9.2,7).translate(0,4.6,0),$1),we(new Be(.1,.1,1.7).translate(0,8.7,0),"#7d8186"),we(new Be(.1,.1,1.3).translate(0,7.9,0),"#7d8186"),we(new Cn(.24,.24,.75,8).translate(.38,7.1,0),"#8d9396"),we(new Be(.19,1.5,.36).translate(0,2.4,0),"#d8d3c4")]);var fr=256,lf="https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/",io=(i,t)=>(i%t+t)%t;function cf(i,t,e,n,s,r){let o=1/Math.abs(Sn(1,t)-Sn(0,t)),a=null,l=new js,h=new Vr(-1,1,1,-1,0,1),u=new Di({depthTest:!1,depthWrite:!1}),m=new me(new sr(2,2),u);m.frustumCulled=!1,l.add(m);let f=new Array(e*e).fill(null),p=[],g=[],y=new Map,x=0,v=0,M=0,T=0,S=()=>{if(a)return!0;if(i.capabilities.maxTextureSize<e*fr)return!1;a=new Jn(e*fr,e*fr,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:vs,magFilter:vn,wrapS:Ks,wrapT:Ks,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())});let I=i.getRenderTarget();return i.setRenderTarget(a),i.setClearColor(0,0),i.clear(),i.setRenderTarget(I),s.value=a.texture,!0};function D(I){let R=(Rn(500,t)-Rn(-500,t))/1e3,F=(Sn(I-400,t)-Sn(I+400,t))/800,L=Rn(0,t)/e,N=Sn(I,t)+F*I,P=-N/e;r.value.set(R/e,L-Math.floor(L),-F/e,P-Math.floor(P))}function A(I,R,F){let L=Rn(I,t),N=Sn(R,t),P=Math.min(F/o,e/2-1),O=[];for(let V=Math.floor(L-P);V<=Math.floor(L+P);V++)for(let B=Math.floor(N-P);B<=Math.floor(N+P);B++){let q=f[io(B,e)*e+io(V,e)],K=V+"/"+B;(!q||q.id!==K)&&(y.get(K)||0)<3&&O.push([Math.hypot(V+.5-L,B+.5-N),V,B,K])}O.sort((V,B)=>V[0]-B[0]),T=O.length+x;for(let[,V,B,q]of O){if(x>=n)break;let K={id:q},k=io(B,e)*e+io(V,e);f[k]&&g.push([V,B]),f[k]=K,x++;let W=new Image;W.crossOrigin="anonymous",W.decoding="async",W.onload=()=>{x--,y.delete(q),f[k]===K&&p.push([W,V,B,K,k])},W.onerror=()=>{x--,M++,y.set(q,(y.get(q)||0)+1),f[k]===K&&(f[k]=null)},W.src=lf+t+"/"+V+"/"+B+".jpg"}}let _=()=>{y.clear(),M=0};function b(I){if(!p.length&&!g.length)return!1;let R=i.getRenderTarget(),F=i.autoClear,L=[];i.autoClear=!1;let N=(P,O)=>{a.viewport.set(io(P,e)*fr,io(-O-1,e)*fr,fr,fr),a.scissor.copy(a.viewport),a.scissorTest=!0};for(;p.length&&L.length<I;){let P=p.shift();f[P[4]]===P[3]&&L.push(P)}if(g.length){i.setClearColor(0,0);for(let[P,O]of g.splice(0))N(P,O),i.setRenderTarget(a),i.clear(!0,!1,!1)}return L.forEach(([P,O,V],B)=>{let q=new Gn(P);q.generateMipmaps=!1,q.minFilter=q.magFilter=vn,q.needsUpdate=!0,u.map=q,u.needsUpdate=!0,N(O,V),a.texture.generateMipmaps=B===L.length-1,i.setRenderTarget(a),i.render(l,h),q.dispose(),v++}),a.texture.generateMipmaps=!0,i.setRenderTarget(R),i.autoClear=F,!0}return{start:S,pos:D,near:A,flush:b,retry:_,m1:o,R:(e/2-1)*o,left:()=>T,count:()=>[v,M]}}var dm=`(()=>{function zn(t,e,n=2){let o=e&&e.length,r=o?e[0]*n:t.length,s=ae(t,0,r,n,!0),l=[];if(!s||s.next===s.prev)return l;let c,h,i;if(o&&(s=De(t,e,s,n)),t.length>80*n){c=t[0],h=t[1];let x=c,p=h;for(let u=n;u<r;u+=n){let m=t[u],y=t[u+1];m<c&&(c=m),y<h&&(h=y),m>x&&(x=m),y>p&&(p=y)}i=Math.max(x-c,p-h),i=i!==0?32767/i:0}return en(s,l,n,c,h,i,0),l}function ae(t,e,n,o,r){let s;if(r===to(t,e,n,o)>0)for(let l=e;l<n;l+=o)s=ie(l/o|0,t[l],t[l+1],s);else for(let l=n-o;l>=e;l-=o)s=ie(l/o|0,t[l],t[l+1],s);return s&&Jt(s,s.next)&&(rn(s),s=s.next),s}function Dt(t,e){if(!t)return t;e||(e=t);let n=t,o;do if(o=!1,!n.steiner&&(Jt(n,n.next)||nt(n.prev,n,n.next)===0)){if(rn(n),n=e=n.prev,n===n.next)break;o=!0}else n=n.next;while(o||n!==e);return e}function en(t,e,n,o,r,s,l){if(!t)return;!l&&s&&Ve(t,o,r,s);let c=t;for(;t.prev!==t.next;){let h=t.prev,i=t.next;if(s?Ne(t,o,r,s):Ce(t)){e.push(h.i,t.i,i.i),rn(t),t=i.next,c=i.next;continue}if(t=i,t===c){l?l===1?(t=Ie(Dt(t),e),en(t,e,n,o,r,s,2)):l===2&&Ke(t,e,n,o,r,s):en(Dt(t),e,n,o,r,s,1);break}}}function Ce(t){let e=t.prev,n=t,o=t.next;if(nt(e,n,o)>=0)return!1;let r=e.x,s=n.x,l=o.x,c=e.y,h=n.y,i=o.y,x=Math.min(r,s,l),p=Math.min(c,h,i),u=Math.max(r,s,l),m=Math.max(c,h,i),y=o.next;for(;y!==e;){if(y.x>=x&&y.x<=u&&y.y>=p&&y.y<=m&&nn(r,c,s,h,l,i,y.x,y.y)&&nt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Ne(t,e,n,o){let r=t.prev,s=t,l=t.next;if(nt(r,s,l)>=0)return!1;let c=r.x,h=s.x,i=l.x,x=r.y,p=s.y,u=l.y,m=Math.min(c,h,i),y=Math.min(x,p,u),w=Math.max(c,h,i),L=Math.max(x,p,u),F=jn(m,y,e,n,o),b=jn(w,L,e,n,o),a=t.prevZ,M=t.nextZ;for(;a&&a.z>=F&&M&&M.z<=b;){if(a.x>=m&&a.x<=w&&a.y>=y&&a.y<=L&&a!==r&&a!==l&&nn(c,x,h,p,i,u,a.x,a.y)&&nt(a.prev,a,a.next)>=0||(a=a.prevZ,M.x>=m&&M.x<=w&&M.y>=y&&M.y<=L&&M!==r&&M!==l&&nn(c,x,h,p,i,u,M.x,M.y)&&nt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;a&&a.z>=F;){if(a.x>=m&&a.x<=w&&a.y>=y&&a.y<=L&&a!==r&&a!==l&&nn(c,x,h,p,i,u,a.x,a.y)&&nt(a.prev,a,a.next)>=0)return!1;a=a.prevZ}for(;M&&M.z<=b;){if(M.x>=m&&M.x<=w&&M.y>=y&&M.y<=L&&M!==r&&M!==l&&nn(c,x,h,p,i,u,M.x,M.y)&&nt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ie(t,e){let n=t;do{let o=n.prev,r=n.next.next;!Jt(o,r)&&ue(o,n,n.next,r)&&on(o,r)&&on(r,o)&&(e.push(o.i,n.i,r.i),rn(n),rn(n.next),n=t=r),n=n.next}while(n!==t);return Dt(n)}function Ke(t,e,n,o,r,s){let l=t;do{let c=l.next.next;for(;c!==l.prev;){if(l.i!==c.i&&Je(l,c)){let h=xe(l,c);l=Dt(l,l.next),h=Dt(h,h.next),en(l,e,n,o,r,s,0),en(h,e,n,o,r,s,0);return}c=c.next}l=l.next}while(l!==t)}function De(t,e,n,o){let r=[];for(let s=0,l=e.length;s<l;s++){let c=e[s]*o,h=s<l-1?e[s+1]*o:t.length,i=ae(t,c,h,o,!1);i===i.next&&(i.steiner=!0),r.push(Ye(i))}r.sort(Oe);for(let s=0;s<r.length;s++)n=Qe(r[s],n);return n}function Oe(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let o=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=o-r}return n}function Qe(t,e){let n=We(t,e);if(!n)return e;let o=xe(n,t);return Dt(o,o.next),Dt(n,n.next)}function We(t,e){let n=e,o=t.x,r=t.y,s=-1/0,l;if(Jt(t,n))return n;do{if(Jt(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let p=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=o&&p>s&&(s=p,l=n.x<n.next.x?n:n.next,p===o))return l}n=n.next}while(n!==e);if(!l)return null;let c=l,h=l.x,i=l.y,x=1/0;n=l;do{if(o>=n.x&&n.x>=h&&o!==n.x&&he(r<i?o:s,r,h,i,r<i?s:o,r,n.x,n.y)){let p=Math.abs(r-n.y)/(o-n.x);on(n,t)&&(p<x||p===x&&(n.x>l.x||n.x===l.x&&Xe(l,n)))&&(l=n,x=p)}n=n.next}while(n!==c);return l}function Xe(t,e){return nt(t.prev,t,e.prev)<0&&nt(e.next,t,t.next)<0}function Ve(t,e,n,o){let r=t;do r.z===0&&(r.z=jn(r.x,r.y,e,n,o)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,_e(r)}function _e(t){let e,n=1;do{let o=t,r;t=null;let s=null;for(e=0;o;){e++;let l=o,c=0;for(let i=0;i<n&&(c++,l=l.nextZ,!!l);i++);let h=n;for(;c>0||h>0&&l;)c!==0&&(h===0||!l||o.z<=l.z)?(r=o,o=o.nextZ,c--):(r=l,l=l.nextZ,h--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;o=l}s.nextZ=null,n*=2}while(e>1);return t}function jn(t,e,n,o,r){return t=(t-n)*r|0,e=(e-o)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Ye(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function he(t,e,n,o,r,s,l,c){return(r-l)*(e-c)>=(t-l)*(s-c)&&(t-l)*(o-c)>=(n-l)*(e-c)&&(n-l)*(s-c)>=(r-l)*(o-c)}function nn(t,e,n,o,r,s,l,c){return!(t===l&&e===c)&&he(t,e,n,o,r,s,l,c)}function Je(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!$e(t,e)&&(on(t,e)&&on(e,t)&&qe(t,e)&&(nt(t.prev,t,e.prev)||nt(t,e.prev,e))||Jt(t,e)&&nt(t.prev,t,t.next)>0&&nt(e.prev,e,e.next)>0)}function nt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Jt(t,e){return t.x===e.x&&t.y===e.y}function ue(t,e,n,o){let r=vn(nt(t,e,n)),s=vn(nt(t,e,o)),l=vn(nt(n,o,t)),c=vn(nt(n,o,e));return!!(r!==s&&l!==c||r===0&&dn(t,n,e)||s===0&&dn(t,o,e)||l===0&&dn(n,t,o)||c===0&&dn(n,e,o))}function dn(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function vn(t){return t>0?1:t<0?-1:0}function $e(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&ue(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function on(t,e){return nt(t.prev,t,t.next)<0?nt(t,e,t.next)>=0&&nt(t,t.prev,e)>=0:nt(t,e,t.prev)<0||nt(t,t.next,e)<0}function qe(t,e){let n=t,o=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(o=!o),n=n.next;while(n!==t);return o}function xe(t,e){let n=Sn(t.i,t.x,t.y),o=Sn(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,o.next=n,n.prev=o,s.next=o,o.prev=s,o}function ie(t,e,n,o){let r=Sn(t,e,n);return o?(r.next=o.next,r.prev=o,o.next.prev=r,o.next=r):(r.prev=r,r.next=r),r}function rn(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Sn(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function to(t,e,n,o){let r=0;for(let s=e,l=n-o;s<n;s+=o)r+=(t[l]-t[s])*(t[s+1]+t[l+1]),l=s;return r}var fn=Math.PI*2,Ut=500,ln=60,sn=12,pe=Math.ceil((Ut+ln*2)/sn),Gt=Ut+ln*2,An=(()=>{let t=Math.hypot(-.5,.74,.58);return{x:-.5/t,y:.74/t,z:.58/t}})(),cn=-An.x/An.y,an=An.z/An.y,W=(t,e,n)=>Math.max(e,Math.min(n,t)),Me=35.75,no=139.706,eo=Math.cos(Me*Math.PI/180)*111319.49,oo=110940;var ye=(t,e=18)=>(no+t/eo+180)/360*2**e,ge=(t,e=18)=>(1-Math.asinh(Math.tan((Me+t/oo)*Math.PI/180))/Math.PI)/2*2**e,gt=-9600,mt=-3200,D=8,Rt=1600,$t=1360,kn=64,Fn=Rt*D/kn,Bn=$t*D/kn,hn=(t,e,n=0,o=0)=>{let r=[],s=0,l=0;for(;e+1<t.length;e+=2)s+=t[e],l+=t[e+1],r.push([s/10+n,l/10+o]);return r},_=t=>{let e=parseInt(t.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]};function Ot(t){let e=0,n=[0];for(let o=1;o<t.length;o++)e+=Math.hypot(t[o][0]-t[o-1][0],t[o][1]-t[o-1][1]),n.push(e);return n}function vt(t,e,n){let o=1,r=t.length-1;for(;o<r;){let x=o+r>>1;e[x]<n?o=x+1:r=x}let s=o,l=e[s]-e[s-1]||1,c=(n-e[s-1])/l,h=t[s-1],i=t[s];return[h[0]+(i[0]-h[0])*c,h[1]+(i[1]-h[1])*c,(i[0]-h[0])/l,(i[1]-h[1])/l]}var Cn=(t,e)=>t.map((n,o)=>{let r=t[Math.max(0,o-1)],s=t[Math.min(t.length-1,o+1)],l=-(s[1]-r[1]),c=s[0]-r[0],h=Math.hypot(l,c)||1;l/=h,c/=h;let i=1;if(o&&o<t.length-1){let x=Math.hypot(n[0]-r[0],n[1]-r[1])||1,p=(-(n[1]-r[1])*l+(n[0]-r[0])*c)/x;i=1/Math.max(.6,p)}return[n[0]+l*e*i,n[1]+c*e*i]});function un(t,e){let n=1e9;for(let o=1;o<e.length;o++){let r=e[o-1][0],s=e[o-1][1],l=e[o][0]-r,c=e[o][1]-s,h=l*l+c*c||1,i=W(((t[0]-r)*l+(t[1]-s)*c)/h,0,1),x=Math.hypot(r+l*i-t[0],s+c*i-t[1]);x<n&&(n=x)}return n}function Nn(t,e){let n=Ot(t),o=n[n.length-1],r=Math.max(1,Math.round(o/e)),s=[];for(let l=0;l<=r;l++){let c=vt(t,n,o*l/r);s.push([c[0],c[1],o*l/r])}return s}var xn=(t,e,n,o)=>e>t[0]-o&&e<t[2]+o&&n>t[1]-o&&n<t[3]+o,In=t=>{let e=[1e9,1e9,-1e9,-1e9];for(let n of t)e[0]=Math.min(e[0],n[0]),e[1]=Math.min(e[1],n[1]),e[2]=Math.max(e[2],n[0]),e[3]=Math.max(e[3],n[1]);return e},ro={c:1,cc:1},Et=class{constructor(e){this.sz=e,this.df={},this.d={};for(let n in e)this.d[n]=[];this.i=[],this.n=0}v(e){for(let n in this.sz){let o=e[n]===void 0?this.df[n]:e[n];if(this.sz[n]===1)this.d[n].push(o);else for(let r=0;r<this.sz[n];r++)this.d[n].push(o[r])}return this.n++}tri(e,n,o){this.i.push(e,n,o)}quad(e,n,o,r){this.i.push(e,n,o,e,o,r)}out(){let e={n:this.n,at:{}};for(let n in this.sz){let o=this.d[n];if(ro[n]){let r=this.sz[n],s=new Uint8Array(this.n*4);for(let l=0;l<this.n;l++)for(let c=0;c<r;c++)s[l*4+c]=Math.round(W(o[l*r+c],0,1)*255);e.at[n]=[s,4,1]}else e.at[n]=[new Float32Array(o),this.sz[n],0]}return e.ix=this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i),e}};function Kn(t,e,n,o,r,s,l,c,h,i=0){let x=Math.cos(r),p=Math.sin(r),u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(m=>[e+x*m[0]*s/2-p*m[1]*l/2,n+p*m[0]*s/2+x*m[1]*l/2]);for(let m=0;m<4;m++){let y=u[m],w=u[(m+1)%4],L=Math.hypot(w[0]-y[0],w[1]-y[1]),F=[(w[1]-y[1])/L,0,(w[0]-y[0])/L],b=[[y,o],[w,o],[w,o+c],[y,o+c]].map(a=>t.v({position:[a[0][0],a[1],-a[0][1]],normal:F,c:h,e:i}));t.quad(...b)}t.quad(...u.map(m=>t.v({position:[m[0],o+c,-m[1]],normal:[0,1,0],c:h,e:i})))}function me(t,e,n,o,r){let s=new Uint32Array(r*r+1),l=x=>W(x,0,r-1),c=x=>{let p=x*5;return[l(Math.floor((Math.min(t[p],t[p+2])-n)/sn)),l(Math.floor((Math.max(t[p],t[p+2])-n)/sn)),l(Math.floor((Math.min(t[p+1],t[p+3])-o)/sn)),l(Math.floor((Math.max(t[p+1],t[p+3])-o)/sn))]};for(let x=0;x<e;x++){let p=c(x);for(let u=p[0];u<=p[1];u++)for(let m=p[2];m<=p[3];m++)s[u*r+m+1]++}for(let x=0;x<r*r;x++)s[x+1]+=s[x];let h=s.slice(),i=new Uint32Array(s[r*r]);for(let x=0;x<e;x++){let p=c(x);for(let u=p[0];u<=p[1];u++)for(let m=p[2];m<=p[3];m++)i[h[u*r+m]++]=x}return[s,i]}var we=["https://cyberjapandata.gsi.go.jp/xyz/dem5a_png/14/","https://cyberjapandata.gsi.go.jp/xyz/dem_png/14/"],be=14,lt=256,so=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],fo=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],lo=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],co=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],io=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];function pn(t){let e=new Uint16Array(16),n=new Uint16Array(16),o=new Uint16Array(t.length);for(let r of t)e[r]++;e[0]=0;for(let r=1;r<16;r++)n[r]=n[r-1]+e[r-1];return t.forEach((r,s)=>{r&&(o[n[r]++]=s)}),[e,o]}var Dn=null;function ao(t,e){let n=0,o=0,r=0,s=0,l=0,c=i=>{for(;r<i;){if(n>=t.length)throw new Error("png short");o|=t[n++]<<r,r+=8}let x=o&(1<<i)-1;return o>>>=i,r-=i,x},h=i=>{let x=i[0],p=0,u=0,m=0;for(let y=1;y<16;y++){if(!r){if(n>=t.length)throw new Error("png short");o=t[n++],r=8}p|=o&1,o>>>=1,r--;let w=x[y];if(p-w<u)return i[1][m+p-u];m+=w,u=u+w<<1,p<<=1}throw new Error("png code")};for(;!l;){l=c(1);let i=c(2);if(i===0){o=r=0;let u=t[n]|t[n+1]<<8;n+=4,e.set(t.subarray(n,n+u),s),n+=u,s+=u;continue}if(i===3)throw new Error("png block");let x,p;if(i===1){if(!Dn){let u=[];for(let m=0;m<288;m++)u.push(m<144?8:m<256?9:m<280?7:8);Dn=[pn(u),pn(new Array(30).fill(5))]}[x,p]=Dn}else{let u=c(5)+257,m=c(5)+1,y=c(4)+4,w=new Array(19).fill(0);for(let b=0;b<y;b++)w[io[b]]=c(3);let L=pn(w),F=[];for(;F.length<u+m;){let b=h(L);if(b<16)F.push(b);else{let a=b===16?F[F.length-1]:0;for(let M=b===16?3+c(2):b===17?3+c(3):11+c(7);M>0;M--)F.push(a)}}x=pn(F.slice(0,u)),p=pn(F.slice(u))}for(;;){let u=h(x);if(u<256)e[s++]=u;else{if(u===256)break;{let m=so[u-257]+c(fo[u-257]),y=h(p),w=s-lo[y]-c(co[y]);for(;m-- >0;)e[s++]=e[w++]}}}}return s}var _n=-32768;function ho(t){let e=new Uint8Array(t),n=u=>(e[u]<<24|e[u+1]<<16|e[u+2]<<8|e[u+3])>>>0;if(n(0)!==2303741511)throw new Error("not png");let o=8,r=0,s=[];for(;o<e.length;){let u=n(o),m=n(o+4),y=o+8;if(m===1229472850){if(r=e[y+9]===2?3:e[y+9]===6?4:0,n(y)!==lt||n(y+4)!==lt||e[y+8]!==8||!r||e[y+12])throw new Error("png kind")}else if(m===1229209940)s.push(e.subarray(y,y+u));else if(m===1229278788)break;o=y+u+4}let l=new Uint8Array(s.reduce((u,m)=>u+m.length,0));{let u=0;for(let m of s)l.set(m,u),u+=m.length}let c=lt*r,h=new Uint8Array((c+1)*lt);if(ao(l.subarray(2),h)!==h.length)throw new Error("png size");let i=new Int16Array(lt*lt),x=new Uint8Array(c),p=new Uint8Array(c);for(let u=0;u<lt;u++){let m=u*(c+1),y=h[m];for(let w=0;w<c;w++){let L=w<r?0:p[w-r],F=x[w],b=0;if(y===1)b=L;else if(y===2)b=F;else if(y===3)b=L+F>>1;else if(y===4){let a=w<r?0:x[w-r],M=L+F-a,T=Math.abs(M-L),Z=Math.abs(M-F),E=Math.abs(M-a);b=T<=Z&&T<=E?L:Z<=E?F:a}p[w]=h[m+1+w]+b}for(let w=0;w<lt;w++){let L=w*r,F=p[L]*65536+p[L+1]*256+p[L+2];F===8388608?F=_n:(F>8388608&&(F-=16777216),(F<-1e3||F>6500)&&(F=_n)),i[u*lt+w]=F}x.set(p)}return i}var Un=Rt*$t,Ae=2e9,ke=1e9,Yn=1,Ln=null,K=null,pt=null,Pt=null,Jn=new Map,Fe=[],Te=[],Qt=[];function Ue(t,e,n){Qt=n?Nn(n[0],D).map(o=>[o[0],o[1],n[1].some(r=>o[2]>r[0]&&o[2]<r[1])?1:0]):[],Fe=t||[],Te=(e||[]).map(([o,r,s])=>[o,Nn(r,D).map(l=>[l[0],l[1],s.some(c=>l[2]>c[0]&&l[2]<c[1])?1:0])])}function uo(t,e){let n=w=>ye(gt+w*D,be)*lt-.5,o=w=>ge(mt+w*D,be)*lt-.5,r=1/(n(1)-n(0)),s=1/(o(1)-o(0)),l=Math.max(0,Math.floor((t*lt-1-n(0))*r)),c=Math.min(Rt-1,Math.ceil(((t+1)*lt+1-n(0))*r)),h=Math.max(0,Math.floor(((e+1)*lt+1-o(0))*s)-4),i=Math.min($t-1,Math.ceil((e*lt-1-o(0))*s)+4);dt[0]=Math.min(dt[0],l),dt[1]=Math.min(dt[1],h),dt[2]=Math.max(dt[2],c),dt[3]=Math.max(dt[3],i);let x=Jn.get(t+"/"+e),p=(w,L)=>{let F=w>>8===t&&L>>8===e?x:Jn.get((w>>8)+"/"+(L>>8));return F?F[(L&255)*lt+(w&255)]:null},u=n(0),m=n(1)-u,y=[0,0,0,0];for(let w=h;w<=i;w++){let L=o(w),F=Math.floor(L),b=L-F;for(let a=l;a<=c;a++){let M=u+m*a,T=Math.floor(M),Z=M-T,E=0,v=0,G=0,P=0;y[0]=(1-Z)*(1-b),y[1]=Z*(1-b),y[2]=(1-Z)*b,y[3]=Z*b;for(let S=0;S<4;S++){let C=p(T+(S&1),F+(S>>1)),N=y[S];C===null?P+=N:C===_n?G+=N:(E+=C*N,v+=N)}P>.999||(Ln[w*Rt+a]=v>0&&v>=.5*(v+G)?E/v/100:ke)}}}var yn=new Uint16Array(8192);{let t=new Float32Array(1),e=new Uint32Array(t.buffer);for(let n=0;n<8192;n++){t[0]=(n-1024)/32;let o=e[0],r=o>>>23&255;yn[n]=r<113?0:o>>>16&32768|r-112<<10|o>>>13&1023}}function xo(t,e,n){for(let o=1;o<t.length;o++){let[r,s]=t[o-1],[l,c]=t[o],h=l-r,i=c-s,x=h*h+i*i||1;for(let p=Math.ceil((Math.min(s,c)-e-mt)/D);p<=Math.floor((Math.max(s,c)+e-mt)/D);p++)for(let u=Math.ceil((Math.min(r,l)-e-gt)/D);u<=Math.floor((Math.max(r,l)+e-gt)/D);u++){let m=gt+u*D-r,y=mt+p*D-s,w=W((m*h+y*i)/x,0,1);Math.hypot(m-h*w,y-i*w)<=e&&n(u,p)}}}var po=.06,zt=null,On=null,Bt=null,Mn=null;function Mo(t,e,n,o){(!zt||zt.length<K.length)&&(zt=new Float32Array(K.length).fill(1e9),On=new Float32Array(K.length),Bt=new Float32Array(K.length).fill(1e9),Mn=new Uint8Array(K.length));let r=[];for(let h=1;h<Qt.length;h++){let[i,x]=Qt[h-1],p=Qt[h][0]-i,u=Qt[h][1]-x,m=p*p+u*u||1;for(let y=Math.max(0,Math.ceil((Math.min(x,x+u)-24-mt)/D)-e);y<=Math.min(o-1,Math.floor((Math.max(x,x+u)+24-mt)/D)-e);y++)for(let w=Math.max(0,Math.ceil((Math.min(i,i+p)-24-gt)/D)-t);w<=Math.min(n-1,Math.floor((Math.max(i,i+p)+24-gt)/D)-t);w++){let L=gt+(w+t)*D-i,F=mt+(y+e)*D-x,b=W((L*p+F*u)/m,0,1),a=Math.hypot(L-p*b,F-u*b),M=y*n+w;a<24&&(Bt[M]>1e8&&r.push(M),a<Bt[M]&&(Bt[M]=a,Mn[M]=Qt[h][2]&Qt[h-1][2]))}}let s=(h,i)=>{let x=(h-gt)/D-t,p=(i-mt)/D-e,u=Math.floor(x),m=Math.floor(p);if(u<0||m<0||u>=n-1||m>=o-1)return NaN;let y=m*n+u,w=x-u,L=p-m;for(let F of[y,y+1,y+n,y+n+1])if(pt[F]===2||pt[F]===1&&K[F]<=Yn)return NaN;return(K[y]*(1-w)+K[y+1]*w)*(1-L)+(K[y+n]*(1-w)+K[y+n+1]*w)*L},l=(h,i,x)=>h.map((p,u)=>{let m=h[u];for(let y=Math.max(0,u-i);y<=Math.min(h.length-1,u+i);y++)m=x(m,h[y]);return m}),c=po*D;for(let h of[!1,!0])for(let[i,x]of Te){let p=x.length,u=x.map(w=>w[2]?NaN:s(w[0],w[1])),m=[],y=i+28;for(let w=0;w<p;w++){if(u[w]!==u[w])continue;let L=w;for(;L<p&&u[L]===u[L];)L++;let F=u.slice(w,L),b=F.length,a=w;if(w=L,b<6)continue;let M=l(l(F,2,Math.max),2,Math.min),T=M.slice(),Z=M.slice();for(let v=1;v<b;v++)T[v]=Math.max(T[v],T[v-1]-c),Z[v]=Math.min(Z[v],Z[v-1]+c);for(let v=b-2;v>=0;v--)T[v]=Math.max(T[v],T[v+1]-c),Z[v]=Math.min(Z[v],Z[v+1]+c);let E=F.map((v,G)=>{let P=x[a+G],S=(Math.round((P[1]-mt)/D)-e)*n+Math.round((P[0]-gt)/D)-t,C=Mn[S]&&Bt[S]<24?1-(Bt[S]/24)**2:0;return v+((T[G]+Z[G])/2-v)*Math.min(1,G/3,(b-1-G)/3)-.9*C});for(let v=1;v<b;v++){if(!h&&Math.abs(E[v-1]-F[v-1])<.1&&Math.abs(E[v]-F[v])<.1)continue;let[G,P]=x[a+v-1],[S,C]=x[a+v],N=S-G,Y=C-P,O=N*N+Y*Y||1,et=y*y,ct=v===1,Lt=v===b-1,Wt=E[v-1],Xt=E[v]-Wt;for(let At=Math.max(0,Math.ceil((Math.min(P,C)-y-mt)/D)-e);At<=Math.min(o-1,Math.floor((Math.max(P,C)+y-mt)/D)-e);At++)for(let kt=Math.max(0,Math.ceil((Math.min(G,S)-y-gt)/D)-t);kt<=Math.min(n-1,Math.floor((Math.max(G,S)+y-gt)/D)-t);kt++){let Vt=gt+(kt+t)*D-G,qt=mt+(At+e)*D-P,Ft=(Vt*N+qt*Y)/O;if(ct&&Ft<0||Lt&&Ft>1)continue;let _t=Ft<0?0:Ft>1?1:Ft,mn=Vt-N*_t,Nt=qt-Y*_t,tn=mn*mn+Nt*Nt,It=At*n+kt;tn>=zt[It]||tn>et||(zt[It]>1e8&&m.push(It),zt[It]=tn,On[It]=Wt+Xt*_t)}}}for(let w of m){if(pt[w]!==1){let L=On[w]-K[w],F=Math.sqrt(zt[w])-i,b=1-W((F-4)/W(6*Math.abs(L),8,24),0,1),a=Math.max(W((Bt[w]-8)/16,0,1),Mn[w]?1-W((F-2)/8,0,1):0);K[w]+=L*b*b*(3-2*b)*a*a*(3-2*a)}zt[w]=1e9}}for(let h of r)Bt[h]=1e9,Mn[h]=0}var dt=[Rt,$t,0,0];function yo(){let t=kn/D,e=Math.max(0,Math.floor((dt[0]-64)/t)*t),n=Math.max(0,Math.floor((dt[1]-64)/t)*t),o=Math.min(Rt,Math.ceil((dt[2]+65)/t)*t),r=Math.min($t,Math.ceil((dt[3]+65)/t)*t),s=o-e,l=r-n,c=s*l;(!K||K.length<c)&&(K=new Float32Array(c),pt=new Uint8Array(c),Pt=new Float32Array(c));let h=0,i=0;for(let b=0,a=0;b<l;b++)for(let M=(b+n)*Rt+e,T=M+s;M<T;M++,a++){let Z=Ln[M];Z>=Ae?(pt[a]=2,K[a]=0):Z>=ke?(pt[a]=1,K[a]=0):(pt[a]=0,K[a]=Z,h+=Z,i++)}let x=i?h/i:0;for(let[b,a]of Fe)xo(a,b,(M,T)=>{if(M>=e&&M<o&&T>=n&&T<r){let Z=(T-n)*s+M-e;pt[Z]<2&&(pt[Z]=3,K[Z]=0)}});{let b=[{w:s,h:l,v:K,n:null}];for(let a=b[0];a.w>1||a.h>1;){let M=a.w+1>>1,T=a.h+1>>1,Z=new Float32Array(M*T),E=new Float32Array(M*T);for(let v=0,G=0;v<a.h;v++){let P=(v>>1)*M;for(let S=0;S<a.w;S++,G++){let C=a.n?a.n[G]:pt[G]?0:1;if(C){let N=P+(S>>1);Z[N]+=a.v[G]*C,E[N]+=C}}}for(let v=0;v<Z.length;v++)E[v]&&(Z[v]/=E[v],E[v]=Math.min(1,E[v]));a={w:M,h:T,v:Z,n:E},b.push(a)}for(let a=b.length-2;a>=0;a--){let M=b[a],T=b[a+1],Z=T.v,E=T.w;for(let v=0,G=0;v<M.h;v++){let P=(v>>1)*E,S=W((v>>1)+(v&1?1:-1),0,T.h-1)*E;for(let C=0;C<M.w;C++,G++){if(M.n?M.n[G]:!pt[G])continue;let N=C>>1,Y=W(N+(C&1?1:-1),0,E-1);M.v[G]=(9*Z[P+N]+3*Z[P+Y]+3*Z[S+N]+Z[S+Y])/16}}}}{let b=[];for(let a=1;a<l-1;a++)for(let M=1;M<s-1;M++){let T=a*s+M;pt[T]&1&&b.push(T)}for(let a=0;a<60;a++)for(let M of b)K[M]=(K[M-1]+K[M+1]+K[M-s]+K[M+s])/4}for(let b=0;b<c;b++)pt[b]===1&&K[b]<8&&K[b]>Yn&&(K[b]=Yn);Mo(e,n,s,l);for(let b=0;b<l;b++){let a=b*s,M=a+s-1;Pt[a]=K[a],Pt[M]=K[M];for(let T=a+1;T<M;T++)Pt[T]=(K[T-1]+2*K[T]+K[T+1])/4}K.set(Pt.subarray(0,s)),K.set(Pt.subarray(c-s,c),c-s);for(let b=s;b<c-s;b++)K[b]=(Pt[b-s]+2*Pt[b]+Pt[b+s])/4;let p=new Int16Array(Un),u=new Uint16Array(Un),m=W(Math.round(x*32),-1024,7e3);c<Un&&(p.fill(m<<1),u.fill(yn[m+1024]));for(let b=0,a=0;b<l;b++)for(let M=(b+n)*Rt+e,T=M+s;M<T;M++,a++){let Z=W(Math.round(K[a]*32),-1024,7e3);p[M]=Z<<1|(pt[a]===1?1:0),u[M]=yn[Z+1024]}let y=s/t,w=l/t,L=new Float32Array(Fn*Bn*2).fill(m/32),F=new Uint16Array(Fn*Bn*2).fill(yn[m+1024]);for(let b of[0,1]){let a=new Float32Array(y*w).fill(b?1e9:-1e9);for(let T=0,Z=0;T<l;T++){let E=Math.floor(T/t)*y;for(let v=0;v<s;v++,Z++){let G=E+(v/t|0),P=K[Z];(b?P<a[G]:P>a[G])&&(a[G]=P)}}let M=(T,Z)=>{for(let E of[0,1]){let v=new Float32Array(a.length);for(let G=0;G<w;G++)for(let P=0;P<y;P++){let S=Z?b?1e9:-1e9:0;for(let C=-T;C<=T;C++){let N=E?a[W(G+C,0,w-1)*y+P]:a[G*y+W(P+C,0,y-1)];Z?(b?N<S:N>S)&&(S=N):S+=N/(2*T+1)}v[G*y+P]=S}a=v}};M(1,1),M(2,0),M(2,0),M(2,0);for(let T=0;T<w;T++)for(let Z=0;Z<y;Z++){let E=((T+n/t)*Fn+Z+e/t)*2+b,v=W(Math.round(a[T*y+Z]*32),-1024,7e3);L[E]=v/32,F[E]=yn[v+1024]}}return{a:p,hf:u,dv:L,dh:F}}var Qn=[],Wn=new Map,Tn=0,Xn=!1,Vn=0,de=[],ve=[];function Le(t,e){Ln||(Ln=new Float32Array(Un).fill(Ae));for(let s of t)Wn.has(s)||(Wn.set(s,0),Qn.push(s));let n=()=>{Vn=0;let s={dem:1,ok:de.splice(0),ng:ve.splice(0)},l=[];Xn&&(Xn=!1,Object.assign(s,yo()),l.push(s.a.buffer,s.hf.buffer,s.dv.buffer,s.dh.buffer)),e(s,l)},o=()=>{Vn||(Vn=setTimeout(n,Tn?70:0))},r=()=>{for(;Tn<3&&Qn.length;){let s=Qn.shift(),[l,c]=s.split("/").map(Number);Tn++;let h=x=>{Tn--,(x?de:ve).push(s),x||Wn.delete(s),o(),r()},i=(x,p)=>fetch(we[p]+s+".png").then(u=>{if(u.status===404&&p<we.length-1)return i(x,p+1);if(!u.ok)throw new Error(u.status);return u.arrayBuffer().then(m=>{Jn.set(s,ho(m)),uo(l,c),Xn=!0,h(!0)})}).catch(u=>{if(x<3)return new Promise(m=>setTimeout(m,700*x)).then(()=>i(x+1,0));h(!1)});i(1,0)}};r()}var it=100,jt=5,Ct=(t,e,n)=>{let o=Math.imul(t+4e4,73856093)^Math.imul(e+4e4,19349663)^Math.imul(n,83492791);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296};function Ze(t){let e=t.w,n=t.h,o=new Uint8ClampedArray(t.px),r=(e+1)*(n+1),s=new Uint32Array(r),l=new Uint32Array(r),c=new Float64Array(r),h=new Uint32Array(r),i=new Uint32Array(r),x=new Uint32Array(r),p=[s,l,c,h,i,x];for(let a=0;a<n;a++){let M=0,T=0,Z=0,E=0,v=0,G=0;for(let P=0;P<e;P++){let S=(a*e+P)*4,C=o[S],N=o[S+1],Y=o[S+2],O=.3*C+.59*N+.11*Y,et=(a+1)*(e+1)+P+1,ct=et-e-1;(2*N-C-Y)/(C+N+Y+1)>.045&&O<126&&M++,T+=O|0,Z+=O*O,E+=C,v+=N,G+=Y,s[et]=s[ct]+M,l[et]=l[ct]+T,c[et]=c[ct]+Z,h[et]=h[ct]+E,i[et]=i[ct]+v,x[et]=x[ct]+G}}let u=it+2,m=new Uint8Array(u*u),y=new Float32Array(u*u*3),w=0;for(let a=0;a<u;a++)for(let M=0;M<u;M++){let T=Math.floor(t.X+(M-.5)*jt*t.kx),Z=Math.floor(t.Y-(a-.5)*jt*t.ky),E=W(T-3,0,e),v=W(T+4,0,e),G=W(Z-3,0,n),P=W(Z+4,0,n),S=(v-E)*(P-G);if(S<30)continue;let C=O=>O[P*(e+1)+v]-O[G*(e+1)+v]-O[P*(e+1)+E]+O[G*(e+1)+E];if(C(s)/S<.45)continue;let N=C(l)/S,Y=Math.sqrt(Math.max(0,C(c)/S-N*N));if(N<108||N<121&&Y>14){let O=a*u+M;m[O]=1,w++,y[O*3]=C(h)/S,y[O*3+1]=C(i)/S,y[O*3+2]=C(x)/S}}let L=[];if(w)for(let a=0;a<it;a++)for(let M=0;M<it;M++){let T=(a+1)*u+M+1,Z=(a*it+M)*2;if(!m[T]||t.tp[Z]===-128)continue;let E=0;for(let kt of[-u-1,-u,-u+1,-1,0,1,u-1,u,u+1])E+=m[T+kt];let v=t.i*it+M,G=t.j*it+a,P=Ct(v,G,1),S=Ct(v,G,2);if(E===9&&v+G&1)continue;let C=E===9?10.5+P*5:E>5?7.5+P*3.5:E>2?5.6+P*2.6:4.2+P*1.8,N=E===9?4.5+S*1:E>5?3.3+S*.9:E>2?2.5+S*.8:1.9+S*.6,Y=y[T*3],O=y[T*3+1],et=y[T*3+2],ct=.3*Y+.59*O+.11*et,Lt=Math.max(1.16,94/ct)*(.9+.18*Ct(v,G,3)),Wt=ct*Lt,Xt=Ct(v,G,5),At=(kt,Vt)=>kt*Lt*.36+Wt*Vt*.64;Y=At(Y,.82+.17*Xt),O=At(O,1.12-.05*Xt),et=At(et,.62),L.push([M*jt+jt/2+t.tp[Z]/10,a*jt+jt/2+t.tp[Z+1]/10,C,N,W(Y,0,255),W(O,0,255),W(et,0,255),Math.floor(Ct(v,G,4)*256)])}L.sort((a,M)=>M[3]-a[3]);let F=new Float32Array(L.length*4),b=new Uint8Array(L.length*4);return L.forEach((a,M)=>{F.set([t.i*Ut+a[0],-(t.j*Ut+a[1]),a[2],a[3]],M*4),b.set(a.slice(4),M*4)}),{scan:1,i:t.i,j:t.j,a:F,c:b}}var En=1,$n=()=>(En=En*16807%2147483647,En/2147483647),Zn=t=>t[Math.floor($n()*t.length)],go=["#e9e4da","#dcd6c8","#cfc8bb","#f0eee9","#c9bfae","#b9b2a6","#d8cbb5","#a89f94","#e3ddd6","#8f877e","#d3d8d6"].map(_),mo=["#e8e6e1","#d9d4cb","#c8a98c","#b98c6e","#dcdad6","#a7a39d","#cfc3b2","#e2dccf","#9f7f6a"].map(_),wo=["#dfe1e2","#cfd2d4","#c9b8a6","#b7bcc0","#e6e0d6"].map(_),bo=["#dedbd3","#cfccc4","#e6e2d8"].map(_),He=["#4c5157","#5d5550","#6b4a3f","#3f4a57","#59605a","#7a6a5d","#454545","#51606b","#6d625a"].map(_),Ee=["#b9bcbb","#a9adac","#9fb0a6","#c4c3be","#aeb4b0"].map(_),gn=t=>{let e=[];for(let r of t)e.push(r[0],r[1]);let n=zn(e,null,2),o=[];for(let r=0;r<n.length;r+=3)o.push([n[r],n[r+1],n[r+2]]);return o},wt=null;function qn(t,e,n){let o=In(t);if(o[2]-o[0]<e*.9&&o[3]-o[1]<e*.9){n(t);return}let r=(s,l,c,h)=>{let i=[];for(let x=0;x<s.length;x++){let p=s[x],u=s[(x+1)%s.length],m=(p[l]-c)*h,y=(u[l]-c)*h;if(m>=0&&i.push(p),m>=0!=y>=0){let w=m/(m-y);i.push([p[0]+(u[0]-p[0])*w,p[1]+(u[1]-p[1])*w])}}return i};for(let s=Math.floor(o[0]/e)*e;s<o[2];s+=e){let l=r(r(t,0,s,1),0,s+e,-1);if(!(l.length<3))for(let c=Math.floor(o[1]/e)*e;c<o[3];c+=e){let h=r(r(l,1,c,1),1,c+e,-1);if(h.length>2){let i=0;for(let x=0;x<h.length;x++){let p=h[(x+1)%h.length];i+=h[x][0]*p[1]-p[0]*h[x][1]}Math.abs(i)>.05&&n(h)}}}}function vo(t,e,n,o,r,s,l,c,h){let i=e[0],x=e[1],p=e[2]/10*Math.PI/180,u=Math.cos(p),m=Math.sin(p),y=(E,v)=>[i+u*E-m*v,x+m*E+u*v],w=.32,L=(o-n)/(s/2),F=n-w*L,b=r/2+w,a=s/2+w,M=l===1?b:Math.max(.05,r/2-s*.42),T=(E,v)=>{let G=E.map(P=>{let S=y(P[0],P[1]);return t.v({position:[S[0],P[2],-S[1]],normal:v,c:h,e:0})});for(let P=1;P+1<G.length;P++)t.tri(G[0],G[P],G[P+1])},Z=(E,v)=>{let G=[u*E-m*v,m*E+u*v],P=Math.hypot(1,L);return[G[0]*L/P,1/P,-G[1]*L/P]};if(T([[-M,0,o],[M,0,o],[b,a,F],[-b,a,F]],Z(0,1)),T([[-M,0,o],[M,0,o],[b,-a,F],[-b,-a,F]],Z(0,-1)),l===2)T([[M,0,o],[b,a,F],[b,-a,F]],Z(1,0)),T([[-M,0,o],[-b,a,F],[-b,-a,F]],Z(-1,0));else for(let E of[1,-1]){let v=[[E*r/2,s/2,n],[E*r/2,-s/2,n],[E*r/2,0,o]],G=[u*E,0,-m*E],P=v.map(S=>{let C=y(S[0],S[1]);return t.v({position:[C[0],S[2],-C[1]],normal:G,c,e:0})});t.tri(P[0],P[1],P[2])}}function Ao(t,e,n,o){let r=_("#8e979b"),s=5.2,l=gn(t),c=_("#a9a7a0");for(let[h,i]of[[s+.35,r],[s,_("#d9dcdc")],[1.05,c]]){let x=t.map(p=>n.v({position:[p[0],h,-p[1]],normal:[0,h===s?-1:1,0],c:i,e:h===s?.8:0}));for(let p of l)n.tri(x[p[0]],x[p[1]],x[p[2]])}for(let h=0;h<t.length;h++){let i=t[h],x=t[(h+1)%t.length],p=Math.hypot(x[0]-i[0],x[1]-i[1]),u=[(x[1]-i[1])/p,0,(x[0]-i[0])/p];for(let[m,y,w]of[[s,s+.35,_("#6d7a80")],[0,1.05,c]])n.quad(...[[i,m],[x,m],[x,y],[i,y]].map(L=>n.v({position:[L[0][0],L[1],-L[0][1]],normal:u,c:w,e:0})));for(let m=3;m<p;m+=9)Kn(n,i[0]+(x[0]-i[0])*m/p-u[0]*.9,i[1]+(x[1]-i[1])*m/p+u[2]*.9,1,0,.22,.22,s-1,_("#77868c"))}qn(t,16,h=>{let i=h.map(x=>o.v({position:[x[0]+cn*s,0,-(x[1]+an*s)]}));for(let x of gn(h))o.tri(i[x[0]],i[x[1]],i[x[2]])})}function Hn(t,e){let n=Ot(t),o=[],r=null,s=0;for(let l=1;l<t.length;l++){let c=t[l-1],h=t[l],i=h[0]-c[0],x=h[1]-c[1],p=0,u=1,m=!0;for(let[w,L,F]of[[i,e[0]-c[0],e[2]-c[0]],[x,e[1]-c[1],e[3]-c[1]]]){if(Math.abs(w)<1e-9){(L>0||F<0)&&(m=!1);continue}let b=L/w,a=F/w;if(b>a){let M=b;b=a,a=M}p=Math.max(p,b),u=Math.min(u,a)}if(!m||p>=u){r&&(o.push([r,s]),r=null);continue}let y=w=>[c[0]+i*w,c[1]+x*w];r||(r=[y(p)],s=n[l-1]+p*(n[l]-n[l-1])),r.push(y(u)),u<1&&(o.push([r,s]),r=null)}return r&&o.push([r,s]),o.filter(l=>l[0].length>1)}function ko(t,e,n){let o=Ot(t),s=[[0,o[o.length-1]]];for(let[l,c]of n)s=s.flatMap(([h,i])=>[[h,Math.min(i,l-e)],[Math.max(h,c-e),i]]).filter(h=>h[1]-h[0]>.2);return s.map(([l,c])=>[[vt(t,o,l).slice(0,2),...t.filter((h,i)=>o[i]>l+.01&&o[i]<c-.01),vt(t,o,c).slice(0,2)],e+l])}function Fo(t,e,n){let o=t*Ut,r=e*Ut,s=[o,r,o+Ut,r+Ut],l=o-ln,c=r-ln;En=((t*7919+e*104729)%2147483646+2147483646)%2147483646+1;let h=new Et({position:3,a:2,w:4,c:3,n2:2,r:2}),i=new Et({position:3,normal:3,c:3,e:1,r:2}),x=new Et({position:3}),p=new Et({position:3}),u=new Et({position:3,c:3,t:1,k:1}),m=new Et({position:3,normal:3,c:3,e:1}),y=[],w=[s[0]-.06,s[1]-.06,s[2]+.06,s[3]+.06],L=f=>{for(let[g,d]of[[0,1],[f.length-1,f.length-2]]){let k=f[g],z=f[d];if(z&&(Math.abs(k[0]-s[0])<.12||Math.abs(k[0]-s[2])<.12||Math.abs(k[1]-s[1])<.12||Math.abs(k[1]-s[3])<.12)){let I=Math.hypot(k[0]-z[0],k[1]-z[1])||1;f[g]=[k[0]+(k[0]-z[0])/I*.05,k[1]+(k[1]-z[1])/I*.05]}}return f},F=(n.r||[]).map(f=>({w:f[0]/10,p:L(hn(f,1,o,r))})),b=F.concat((n.r2||[]).map(f=>({w:f[0]/10,p:hn(f,1,o,r)}))),a=wt.main.filter(f=>f.b[0]<s[2]+40&&f.b[2]>s[0]-40&&f.b[1]<s[3]+40&&f.b[3]>s[1]-40),M=new Map,T=(f,g,d,k)=>{let z=Math.ceil(Math.hypot(g[0]-f[0],g[1]-f[1])/10);for(let I=0;I<=z;I++){let A=Math.floor((f[0]+(g[0]-f[0])*I/z)/20)*4096+Math.floor((f[1]+(g[1]-f[1])*I/z)/20),U=M.get(A);U||M.set(A,U=[]),(U[U.length-1]===void 0||U[U.length-1][0]!==f||U[U.length-1][1]!==g)&&U.push([f,g,d,k])}};for(let f of b)for(let g=1;g<f.p.length;g++)T(f.p[g-1],f.p[g],f.w/2,f.w/2);for(let f of a)for(let g=1;g<f.p.length;g++){let d=f.p[g-1],k=f.p[g];Math.min(d[0],k[0])<s[2]+40&&Math.max(d[0],k[0])>s[0]-40&&Math.min(d[1],k[1])<s[3]+40&&Math.max(d[1],k[1])>s[1]-40&&T(d,k,f.f,f.h)}let Z=(f,g,d,k)=>{let z=Math.floor(f/20),I=Math.floor(g/20),A=5.5,U=!1;for(let R=z-1;R<=z+1;R++)for(let H=I-1;H<=I+1;H++){let B=M.get(R*4096+H);if(B)for(let[j,X,ot]of B){let J=X[0]-j[0],st=X[1]-j[1],Mt=W(((f-j[0])*J+(g-j[1])*st)/(J*J+st*st||1),0,1),$=j[0]+J*Mt-f,yt=j[1]+st*Mt-g,Yt=Math.hypot($,yt)||1;Yt-ot<A&&(A=Yt-ot,U=($*d+yt*k)/Yt>.6)}}return U},E=new Uint16Array(Gt*Gt),v=[0],G=[0,0],P=new Map((n.L||[]).map(f=>[f[1],f[0]])),S=[];(n.b||[]).forEach((f,g)=>{let d=f[0]/10,k=f[1]%10,z=Math.floor(f[1]/10)%10,I=f[1]>=100,A=hn(f,z?7:2,o,r),U=z?[f[2]/10+o,f[3]/10+r,f[4],f[5]/10,f[6]/10]:null,R=v.length;v.push(Math.round(d*10));{let q=A.length,V=v[R],Q=1e9,at=-1e9;for(let rt of A)Q=Math.min(Q,rt[1]),at=Math.max(at,rt[1]);for(let rt=Math.max(0,Math.floor(Q-c));rt<Math.min(Gt,at-c);rt++){let tt=rt+.5+c,St=[];for(let ht=0;ht<q;ht++){let ft=A[ht],Zt=A[(ht+1)%q];ft[1]>tt!=Zt[1]>tt&&St.push(ft[0]+(tt-ft[1])/(Zt[1]-ft[1])*(Zt[0]-ft[0]))}St.sort((ht,ft)=>ht-ft);for(let ht=0;ht+1<St.length;ht+=2)for(let ft=Math.max(0,Math.round(St[ht]-l));ft<Math.min(Gt,St[ht+1]-l);ft++){let Zt=rt*Gt+ft;v[E[Zt]]<V&&(E[Zt]=R)}}}let H=A.map((q,V)=>{let Q=A[(V+1)%A.length],at=Q[0]-q[0],rt=Q[1]-q[1],tt=Math.hypot(at,rt);return tt>2.2&&k!==4&&Z((q[0]+Q[0])/2,(q[1]+Q[1])/2,rt/tt,-at/tt)?tt:0}),B=H.indexOf(Math.max(...H)),j=H[B]?[(A[B][0]+A[(B+1)%A.length][0])/2,(A[B][1]+A[(B+1)%A.length][1])/2]:[A.reduce((q,V)=>q+V[0],0)/A.length,A.reduce((q,V)=>q+V[1],0)/A.length];if(G.push(j[0],j[1]),h.df.r=i.df.r=[j[0],-j[1]],k===4){Ao(A,d,i,x);return}let X=Zn(k===0?go:k===1?mo:k===2?wo:bo),ot=$n(),J=d,st,Mt,$=0;U&&(st=U[3],Mt=U[4],$=Math.min(2.4,Mt*.27,d*.34),J=d-$);let yt=U?d-$*.5:d,Yt=cn*yt,fe=an*yt;for(let q=0;q<A.length;q++){let V=A[q],Q=A[(q+1)%A.length],at=Q[0]-V[0],rt=Q[1]-V[1],tt=Math.hypot(at,rt);if(tt<.05)continue;let St=rt/tt,ht=-at/tt,ft=H[q]>0,Zt=k===0?ft?1:0:k===1?d>14&&(ft||ot>.45)?ot>.3?2:3:ft?3:1:k===2?ot>.35?2:3:4;ft&&(I||k===1&&d>15&&ot<.5||k===2)&&tt>2.6&&(Zt+=10);let ze=[tt,J,Zt,ot],Be=[St,-ht],bn=(ut,xt,bt)=>h.v({position:[ut[0],bt,-ut[1]],a:[xt,bt],w:ze,c:X,n2:Be});{let ut=tt>20?Math.ceil(tt/14):1;for(let xt=0;xt<ut;xt++){let bt=tt*xt/ut,Ht=tt*(xt+1)/ut,Kt=[V[0]+at*xt/ut,V[1]+rt*xt/ut],ce=[V[0]+at*(xt+1)/ut,V[1]+rt*(xt+1)/ut];h.quad(bn(Kt,bt,0),bn(ce,Ht,0),bn(ce,Ht,J),bn(Kt,bt,J))}}if(y.push(V[0],V[1],Q[0],Q[1],0),St*cn+ht*an>0){let ut=Math.ceil(tt/13),xt=Math.ceil(yt/13);for(let bt=0;bt<ut;bt++)for(let Ht=0;Ht<xt;Ht++)x.quad(...[[bt,Ht],[bt+1,Ht],[bt+1,Ht+1],[bt,Ht+1]].map(Kt=>x.v({position:[V[0]+at*Kt[0]/ut+Yt*Kt[1]/xt,0,-(V[1]+rt*Kt[0]/ut+fe*Kt[1]/xt)]})))}}let le=gn(A);if(qn(A,20,q=>{let V=q.map(Q=>x.v({position:[Q[0]+Yt,0,-(Q[1]+fe)]}));for(let Q of q===A?le:gn(q))x.tri(V[Q[0]],V[Q[1]],V[Q[2]])}),U)vo(i,U,J,d,st,Mt,z,X,Zn(He));else{let q=Zn(k===0&&$n()<.55?He:Ee),V=A.map(Q=>i.v({position:[Q[0],d,-Q[1]],normal:[0,1,0],c:q,e:0}));for(let Q of le)i.tri(V[Q[0]],V[Q[1]],V[Q[2]]);if(k===1&&d>13||k===2){let Q=A.reduce((rt,tt)=>rt+tt[0],0)/A.length,at=A.reduce((rt,tt)=>rt+tt[1],0)/A.length;Kn(i,Q,at,d,Math.atan2(A[1][1]-A[0][1],A[1][0]-A[0][0]),3.4,2.6,2.5,X,2e-4)}}P.has(g)&&S.push([P.get(g),d+.5,A,j])});let C=(f,g,d,k,z)=>u.v({position:[f,0,-g],c:d,t:k,k:z}),N=(f,g,d,k,z,I=0)=>{let A=Cn(f,g),U=Cn(f,d),R=z===6?16:8,H=Math.max(1,Math.ceil(Math.abs(d-g)/(z===6?16:9))),B=(X,ot)=>{let J=[];for(let st=0;st<=H;st++)J.push(C(X[0]+(ot[0]-X[0])*st/H,X[1]+(ot[1]-X[1])*st/H,k,z,I));return J},j=B(A[0],U[0]);for(let X=1;X<f.length;X++){let ot=Math.max(1,Math.ceil(Math.hypot(f[X][0]-f[X-1][0],f[X][1]-f[X-1][1])/R-.05));for(let J=1;J<=ot;J++){let st=$=>[$[X-1][0]+($[X][0]-$[X-1][0])*J/ot,$[X-1][1]+($[X][1]-$[X-1][1])*J/ot],Mt=B(st(A),st(U));for(let $=0;$<H;$++)u.quad(j[$],j[$+1],Mt[$+1],Mt[$]);j=Mt}}},Y=f=>Math.abs(f[0]-s[0])<.2||Math.abs(f[0]-s[2])<.2||Math.abs(f[1]-s[1])<.2||Math.abs(f[1]-s[3])<.2,O=(f,g,d,k,z=0)=>{if(g<=0||Y(f))return;let I=C(f[0],f[1],d,k,z),A=-1;for(let U=0;U<=10;U++){let R=U/10*fn,H=C(f[0]+Math.cos(R)*g,f[1]+Math.sin(R)*g,d,k,z);A>=0&&u.tri(I,A,H),A=H}},et=_("#83878a"),ct=_("#777c80"),Lt=_("#eceeec"),Wt=_("#9fb37d"),Xt=_("#b7ae98"),At=_("#cbc7bd"),kt=_("#d9d6cd"),Vt=_("#7fa6b8");for(let f of n.o||[])qn(hn(f,1,o,r),16,g=>{let d=g.map(k=>C(k[0],k[1],f[0]?Wt:Xt,f[0]?2:0,2));for(let k of gn(g))u.tri(d[k[0]],d[k[1]],d[k[2]])});for(let[f,g]of wt.riv)for(let[d]of Hn(g,w))N(d,-f/2,f/2,Vt,6,2);let qt=(f,g)=>f.un.some(d=>g>=d[0]&&g<=d[1]),Ft=[];for(let f of a)for(let[g,d]of Hn(f.p,w)){let k=Ot(g),z=k[k.length-1],I=[0,z];for(let A of f.un)for(let U of A)U-d>.5&&U-d<z-.5&&I.push(U-d);I.sort((A,U)=>A-U);for(let A=1;A<I.length;A++){let U=I[A-1],R=I[A],H=[vt(g,k,U).slice(0,2)];for(let B=0;B<g.length;B++)k[B]>U+.01&&k[B]<R-.01&&H.push(g[B]);H.push(vt(g,k,R).slice(0,2)),Ft.push([f,H,d+U,qt(f,d+(U+R)/2)?1:0])}}let _t=f=>{let g=Ot(f),d=g[g.length-1],k=Y(f[0])?.09:0,z=d-(Y(f[f.length-1])?.09:0);return z-k<.3||!k&&z===d?f:[vt(f,g,k).slice(0,2),...f.filter((I,A)=>g[A]>k+.01&&g[A]<z-.01),vt(f,g,z).slice(0,2)]};for(let[f,g,,d]of Ft){let k=_t(g);N(k,-f.f,f.f,At,3,d),N(k,-f.h-.22,f.h+.22,kt,3,d)}for(let f of F)N(f.p,-f.w/2,f.w/2,et,1),O(f.p[0],f.w/2,et,1),O(f.p[f.p.length-1],f.w/2,et,1);for(let f of F)if(f.w>=4.3){let g=f.w/2-.42;N(_t(f.p),-g,g,Lt,5),O(f.p[0],g,Lt,5),O(f.p[f.p.length-1],g,Lt,5)}for(let f of F){let g=f.w>=4.3?f.w/2-.56:f.w/2-.3;N(f.p,-g,g,et,1),O(f.p[0],g,et,1),O(f.p[f.p.length-1],g,et,1)}for(let[f,g,,d]of Ft)N(g,-f.h,f.h,ct,1,d),O(f.p[0],xn(s,f.p[0][0],f.p[0][1],0)?f.h:0,ct,1),O(f.p[f.p.length-1],xn(s,f.p[f.p.length-1][0],f.p[f.p.length-1][1],0)?f.h:0,ct,1);let mn=(f,g,d)=>a.some(k=>k!==g&&un(f,k.p)<k.h+d),Nt=(f,g,d,k,z,I)=>{let A=g[g.length-1],U=z+I;for(let R=2;R<A-2;R+=U){let H=vt(f.p,g,R);if(!xn(s,H[0],H[1],0))continue;let B=vt(f.p,g,Math.min(A,R+z)),j=[H[0]-H[3]*d,H[1]+H[2]*d];mn(j,f,1.5)||N([j,[B[0]-B[3]*d,B[1]+B[2]*d]],-k/2,k/2,Lt,5,qt(f,R)?1:0)}};for(let f of a){if(!Ft.some(R=>R[0]===f))continue;let g=f.L,d=f.md?f.h>12?2.1:.9:0,k=(f.h-d-.9)/f.n;for(let R of[1,-1]){Nt(f,g,R*(f.h-.7),.16,4,0);for(let H=1;H<f.n;H++)Nt(f,g,R*(d+.2+k*H),.14,5,5);d&&Nt(f,g,R*(d+.1),.16,4,0)}if(d||Nt(f,g,0,.16,5,5),!f.md)continue;let z=g[g.length-1],I=f.h>12?1.7:.55,A=[],U=()=>{A.length>2&&To(m,A,I),A=[]};for(let R=0;R<=z;R+=3){let H=vt(f.p,g,R);if(!xn(s,H[0],H[1],3)){U();continue}if(wt.br&&f===wt.main[wt.br.m]&&Math.abs(R-wt.br.s)<wt.br.R+2){U();continue}a.some(j=>j!==f&&un(H,j.p)<j.h+5)||b.some(j=>j.w>4.6&&Math.min(Math.hypot(j.p[0][0]-H[0],j.p[0][1]-H[1]),Math.hypot(j.p[j.p.length-1][0]-H[0],j.p[j.p.length-1][1]-H[1]))<j.w/2+4.5)||wt.rail.some(j=>un(H,j)<8)?U():A.push(H)}U()}let tn=_("#8d8378"),It=_("#b9bec2");for(let f of wt.rail)for(let[g]of Hn(f,w).flatMap(([d,k])=>ko(d,k,wt.rs||[]))){N(g,-4.6,4.6,tn,4,1);for(let d of[-2.42,-1.35,1.35,2.42])N(g,d-.05,d+.05,It,5,1)}let te=new Int16Array(15625).fill(-1);{let f=0,g=n.ag||[];for(let d=0;d<g.length;d+=2)te.fill(g[d],f,f+g[d+1]),f+=g[d+1]}let ne=(f,g)=>{let d=new Float32Array(f.length*16);return f.forEach((k,z)=>{let[I,A,U,R,H]=g(k),B=Math.cos(U),j=Math.sin(U);d.set([B*R,0,-j*R,0,0,H,0,0,j*R,0,B*R,0,I,0,-A,1],z*16)}),d},wn=n.t||[],Gn=n.e||[],Ge=ne(wn,f=>[f[0]/10+o,f[1]/10+r,f[0],f[2]/10*.95,f[2]/10]),Re=ne(Gn,f=>[f[0]/10+o,f[1]/10+r,f[2]*Math.PI/180,1,1]),ee=[],oe=[];for(let f of wn){let g=f[2]/10,d=f[0]/10+o+cn*g*.6,k=f[1]/10+r+an*g*.6,z=p.v({position:[d,0,-k]}),I=-1;for(let A=0;A<=8;A++){let U=A/8*fn,R=p.v({position:[d+Math.cos(U)*g*.32,0,-(k+Math.sin(U)*g*.36)]});I>=0&&p.tri(z,I,R),I=R}}for(let f of Gn){if(f[3]<0)continue;let g=Gn[f[3]];for(let[d,k]of[[-.75,8.8],[0,8.8],[.75,8.8],[.5,7.95],[0,6.2]]){let z=R=>{let H=R[2]*Math.PI/180;return[R[0]/10+o-Math.sin(H)*d,R[1]/10+r+Math.cos(H)*d]},I=z(g),A=z(f),U=null;for(let R=0;R<=5;R++){let H=R/5,B=[I[0]+(A[0]-I[0])*H,k-(k<7?.55:.4)*4*H*(1-H),-(I[1]+(A[1]-I[1])*H)];if(U){ee.push(...U,...B);let j=[g[0]/10+o,-(g[1]/10+r),f[0]/10+o,-(f[1]/10+r)];oe.push(...j,...j)}U=B}}}let re=new Uint8Array(wn.length);wn.forEach((f,g)=>{re[g]=(Math.abs(f[0])+Math.abs(f[1]))%5});let Rn=new Int8Array(it*it*2).fill(-128),Pe=wt.rail.flatMap(f=>Hn(f,[s[0]-9,s[1]-9,s[2]+9,s[3]+9]).map(g=>g[0])),Tt=(f,g)=>{let d=Math.floor(f-l),k=Math.floor(g-c);return d>=0&&k>=0&&d<Gt&&k<Gt&&E[k*Gt+d]>0},se=(f,g)=>{let d=Math.floor(f/20),k=Math.floor(g/20),z=1e9,I=0,A=0;for(let U=d-1;U<=d+1;U++)for(let R=k-1;R<=k+1;R++){let H=M.get(U*4096+R);if(H)for(let[B,j,,X]of H){let ot=j[0]-B[0],J=j[1]-B[1],st=W(((f-B[0])*ot+(g-B[1])*J)/(ot*ot+J*J||1),0,1),Mt=f-B[0]-ot*st,$=g-B[1]-J*st,yt=Math.hypot(Mt,$);yt-X<z&&(z=yt-X,I=yt>.05?Mt/yt:0,A=yt>.05?$/yt:0)}}return[z,I,A]};for(let f=0;f<it;f++)for(let g=0;g<it;g++){let d=o+(g+.5)*jt,k=r+(f+.5)*jt,z=t*it+g,I=e*it+f,A=d+(Ct(z,I,7)-.5)*2.8,U=k+(Ct(z,I,8)-.5)*2.8,R=!0;for(let H=0;H<2&&R;H++){let B=se(A,U);if(B[0]<.7){let j=.8-B[0];j>3.8||!B[1]&&!B[2]?R=!1:(A+=B[1]*j,U+=B[2]*j)}}if(R){if(Tt(A,U)||Tt(A+1,U)||Tt(A-1,U)||Tt(A,U+1)||Tt(A,U-1)){R=!1;for(let H=0;H<8&&!R;H++){let B=A+Math.cos(H*fn/8)*2.2,j=U+Math.sin(H*fn/8)*2.2;!Tt(B,j)&&!Tt(B+.8,j)&&!Tt(B-.8,j)&&!Tt(B,j+.8)&&!Tt(B,j-.8)&&(R=!0,A=B,U=j)}}!R||se(A,U)[0]<.3||Pe.some(H=>un([A,U],H)<5.5)||Math.abs(A-d)>6||Math.abs(U-k)>6||(Rn[(f*it+g)*2]=Math.round((A-d)*10),Rn[(f*it+g)*2+1]=Math.round((U-k)*10))}}let Pn=new Float32Array(y),[je,Se]=me(Pn,Pn.length/5,l,c,pe);return{i:t,j:e,W:h.out(),R:i.out(),SH:x.out(),ST:p.n?p.out():null,g:u.out(),pr:m.n?m.out():null,seg:Pn,gs:je,gi:Se,HT:E,BH:new Uint16Array(v),BR:new Float32Array(G),TP:Rn,AG:te,an:n.an||[],tm:Ge,tc:re,pm:Re,lp:new Float32Array(ee),lq:new Float32Array(oe),rd:F,ed:S,nb:(n.b||[]).length}}function To(t,e,n){let o=_("#c8c6be"),r=_("#5f7a4e"),s=null;e.forEach(l=>{let c=-l[3],h=l[2],i=(p,u,m,y)=>t.v({position:[l[0]+c*p,u,-(l[1]+h*p)],normal:m,c:y,e:0}),x=[i(-n,0,[-c,0,h],o),i(-n,.22,[-c,0,h],o),i(-n,.22,[0,1,0],o),i(n,.22,[0,1,0],o),i(n,.22,[c,0,-h],o),i(n,0,[c,0,-h],o)];if(n>1&&x.push(i(-n*.72,.62,[0,1,0],r),i(n*.72,.62,[0,1,0],r),i(-n*.72,.2,[-c,.3,h],r),i(-n*.72,.62,[-c,.3,h],r),i(n*.72,.2,[c,.3,-h],r),i(n*.72,.62,[c,.3,-h],r)),s)for(let p=0;p<x.length;p+=2)t.quad(s[p],s[p+1],x[p+1],x[p]);s=x})}self.onmessage=t=>{let e=t.data;if(e.dem){e.dem===1?Ue(e.fl,e.rd,e.rw):Le(e.ids,(o,r)=>self.postMessage(o,r));return}if(e.scan){let o=Ze(e);self.postMessage(o,[o.a.buffer,o.c.buffer]);return}if(e.init){wt=e.init,wt.main.forEach(o=>{o.b=In(o.p),o.L=Ot(o.p),o.un=o.un||[]});return}let n=o=>fetch(e.url).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(r=>{let s=Fo(e.i,e.j,r),l=[s.seg.buffer,s.gs.buffer,s.gi.buffer,s.HT.buffer,s.BH.buffer,s.BR.buffer,s.TP.buffer,s.AG.buffer,s.tm.buffer,s.tc.buffer,s.pm.buffer,s.lp.buffer,s.lq.buffer];for(let c of["W","R","SH","ST","g","pr"])if(s[c]){l.push(s[c].ix.buffer);for(let h in s[c].at)l.push(s[c].at[h][0].buffer)}self.postMessage(s,l)}).catch(r=>{o<3?setTimeout(()=>n(o+1),700*o):self.postMessage({i:e.i,j:e.j,err:String(r)})});n(1)};})();
`;var ua=null,Kc=()=>new Worker(ua||(ua=URL.createObjectURL(new Blob([dm],{type:"text/javascript"})))),pm=()=>{ua&&(URL.revokeObjectURL(ua),ua=null)};var $c=(i,t,e,n)=>{let s=new Qs(i,t,e,n,fi);return s.minFilter=s.magFilter=vn,s.needsUpdate=!0,s};ge.uG.value=$c(new Uint16Array(1),1,1,lr);ge.uD.value=$c(new Uint16Array(2),1,1,Oi);function mm(i,t,e,n,s){let r=Kc(),o=new Map,a={ver:0,W:r},l=null,h=null,u=0,m=!1;r.postMessage({dem:1,fl:t,rd:e,rw:n}),r.addEventListener("message",T=>{let S=T.data;if(!S.dem||m)return;for(let A of S.ok)o.set(A,1);for(let A of S.ng)o.set(A,-1);if(!S.a)return;let D=l?[l,h]:null;s(()=>{if(l=S.a,h=S.dv,a.ver++,!D)ge.uG.value=$c(S.hf,On,is,lr),ge.uD.value=$c(S.dh,to,rf,Oi);else for(let[A,_]of[[ge.uG,S.hf],[ge.uD,S.dh]])A.value.image.data=_,A.value.needsUpdate=!0})}),a.G=(T,S)=>{if(!l)return 0;let D=Wt((T-ys)/Pn,0,On-1.001),A=Wt((S-Ms)/Pn,0,is-1.001),_=D|0,b=A|0,I=D-_,R=A-b,F=b*On+_,L=l[F]>>1,N=l[F+On+1]>>1;if(I>=R){let O=l[F+1]>>1;return(L+(O-L)*I+(N-O)*R)/32}let P=l[F+On]>>1;return(L+(P-L)*R+(N-P)*I)/32},a.B=(T,S)=>{if(!l)return 0;let D=Wt((T-ys)/Pn,0,On-1.001),A=Wt((S-Ms)/Pn,0,is-1.001),_=D|0,b=A|0,I=D-_,R=A-b,F=b*On+_;return((l[F]>>1)*(1-I)*(1-R)+(l[F+1]>>1)*I*(1-R)+(l[F+On]>>1)*(1-I)*R+(l[F+On+1]>>1)*I*R)/32},a.D=(T,S,D,A)=>{if(!l)return 0;let _=Wt((T-ys)/ca-.5,0,to-1.001),b=Wt((S-Ms)/ca-.5,0,rf-1.001),I=_|0,R=b|0,F=_-I,L=b-R,N=(R*to+I)*2+D,P=h[N]*(1-F)*(1-L)+h[N+2]*F*(1-L)+h[N+to*2]*(1-F)*L+h[N+to*2+2]*F*L,O=Wt((A-1.5)/5.5,0,1),V=O*O*(3-2*O);return V<1?a.B(T,S)*(1-V)+P*V:P},a.wat=(T,S)=>{if(!l)return!1;let D=Wt(Math.round((T-ys)/Pn),0,On-1),A=Wt(Math.round((S-Ms)/Pn),0,is-1);return!!(l[A*On+D]&1)},a.sl=(T,S,D=1.2)=>[(a.G(T+D,S)-a.G(T-D,S))/2/D,(a.G(T,S+D)-a.G(T,S-D))/2/D];let f=(T,S,D)=>{let A=[],_=Math.abs(1/(Sn(1,14)-Sn(0,14))),b=Rn(T,14),I=Sn(S,14),R=D/_;for(let F=Math.floor(b-R);F<=Math.floor(b+R);F++)for(let L=Math.floor(I-R);L<=Math.floor(I+R);L++){let N=Math.hypot(Math.max(F-b,0,b-F-1),Math.max(L-I,0,I-L-1));N<R&&A.push([N,F+"/"+L])}return A.sort((F,L)=>F[0]-L[0]).map(F=>F[1])};a.want=(T,S,D)=>{let A=f(T,S,D).filter(_=>!o.has(_));if(A.length){u||(u=performance.now());for(let _ of A)o.set(_,0);r.postMessage({dem:2,ids:A})}},a.retry=()=>{for(let[T,S]of o)S<0&&o.delete(T)},a.ready=(T,S,D=520)=>f(T,S,D).every(A=>o.get(A)),a.has=()=>!!l,a.ok=(T,S)=>o.get(Math.floor(Rn(T,14))+"/"+Math.floor(Sn(S,14)))===1,a.count=()=>{let T=0,S=0;for(let D of o.values())D===1?T++:D<0&&S++;return[T,S,o.size]},a.end=()=>{m=!0,r.terminate()};let p=[],g=[],y=[],x=0;for(let T=0;T<4;T++){let S=Pn*2**T,D=48,A=new Map,_=(b,I)=>{let R=(b+99)*200+I,F=A.get(R);if(F===void 0){F=x++,A.set(R,F),p.push(b*S,0,-I*S);let L=T<3,N=L&&b&1?S:0,P=L&&I&1?S:0;g.push(N,-P,S)}return F};for(let b=-D;b<D;b++)for(let I=-D;I<D;I++){if(T&&b>=-D/2&&b<D/2&&I>=-D/2&&I<D/2)continue;let R=_(b,I),F=_(b+1,I),L=_(b+1,I+1),N=_(b,I+1);y.push(R,F,L,R,L,N)}}let v=new Ye;v.setAttribute("position",new Ee(new Float32Array(p),3)),v.setAttribute("e",new Ee(new Float32Array(g),3)),v.setIndex(new Ee(new Uint16Array(y),1));let M=new me(v,em);return M.frustumCulled=!1,M.matrixAutoUpdate=!1,M.renderOrder=-10,i.add(M),a.at=(T,S)=>{ge.uC.value.set(Math.round(T/64)*64,-Math.round(S/64)*64,T,-S)},a.at(0,0),a.mesh=M,a.nv=x,a}var rs=16,os=256,fa=112,gm=i=>new nn({uniforms:Object.assign({uAge:{value:1}},ge),side:pn,defines:i?{NEAR:1}:{},vertexShader:mi+`attribute vec4 iA; attribute vec4 iC; attribute float k; uniform vec3 uSun; uniform float uAge; varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vK; varying float vH;
  void main(){ float b=gh(iA.xy), d=distance(vec3(iA.x,b+iA.z*.5,iA.y),cameraPosition);
    #ifdef NEAR
      float s=1.-smoothstep(${(fa-14).toFixed(1)},${fa.toFixed(1)},d);
    #else
      float s=smoothstep(${(fa-20).toFixed(1)},${(fa-4).toFixed(1)},d)*(1.-smoothstep(.8,1.,d/mix(430.,1250.,smoothstep(2.4,3.4,iA.w))))*uAge;
    #endif
    if(s<.02){ gl_Position=vec4(2.,2.,2.,1.); return; }
    float a=iC.w*6.2832, c=cos(a), e=sin(a); mat2 r=mat2(c,e,-e,c); vec3 q=position; q.xz=r*q.xz; vec3 p=vec3(iA.x+q.x*iA.w*s,b+q.y*iA.z*s,iA.y+q.z*iA.w*s);
    vN=normalize(vec3(r*normal.xz,normal.y*iA.w/iA.z*2.)); vK=k; vH=clamp((q.y-.26)/.74,0.,1.); vC=k>.5?iC.rgb:vec3(.40,.33,.27); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:bi+`float h3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
  float v3(vec3 p){ vec3 i=floor(p), f=p-i; f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1.,0.,0.)),f.x),mix(h3(i+vec3(0.,1.,0.)),h3(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h3(i+vec3(0.,0.,1.)),h3(i+vec3(1.,0.,1.)),f.x),mix(h3(i+vec3(0.,1.,1.)),h3(i+vec3(1.)),f.x),f.y),f.z); }
  varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vK; varying float vH;
  void main(){ vec3 n=normalize(vN), v=vP-cameraPosition; float L=length(v);
    #ifdef NEAR
      float g=v3(vP*2.1), g2=v3(vP*5.6+7.);
      if(vK>.5&&abs(dot(n,v))/L<.20+.42*(g*.45+g2*.55-.35)) discard; // \u679D\u5148\u306E\u3075\u3061\u3092\u3001\u8449\u306E\u5F62\u306B\u3061\u304E\u308B
      float z=1.-smoothstep(2.5,6.5,L); vec3 a=uCar+vec3(0.,1.,0.)-cameraPosition; float M=length(a); if(M>1.5){ a/=M; float t=dot(v,a); if(t<M+1.) z=max(z,1.-smoothstep(mix(1.5,4.,uCut),mix(3.4,8.,uCut),length(v-a*t))); }
      if(z>.02&&z>h21(floor(gl_FragCoord.xy))*.98+.01) discard; // \u81EA\u6A5F\u3092\u96A0\u3059\u8449\u306F\u3001\u3059\u304B\u3059
    #else
      cut(vP); float f=1.-smoothstep(160.,620.,L), g=mix(.5,v3(vP*.95),.45+.55*f), g2=mix(.5,v3(vP*2.6+7.),f);
    #endif
    float b=.66+.36*max(dot(n,uSun),0.)+.10*n.y; vec3 c=vC*b; if(vK>.5) c*=mix(.80,1.10,vH)*mix(.64,1.20,smoothstep(.18,.82,g*.52+g2*.48)); gl_FragColor=vec4(fog(light(c,vP),vP),1.); }`}),_m=i=>{let t=[],e=[],n=[],s=[];for(let[r,o]of i){let a=t.length/3,l=r.attributes.position.array,h=r.attributes.normal.array;for(let u=0;u<l.length;u++)t.push(l[u]),e.push(h[u]);for(let u=0;u<l.length/3;u++)n.push(o);for(let u of r.index.array)s.push(u+a)}return{position:new Ee(new Float32Array(t),3),normal:new Ee(new Float32Array(e),3),k:new Ee(new Float32Array(n),1),I:new Ee(new Uint16Array(s),1)}};function xm(i,t,e){let n=[],s=[],r=[],o=7,a=()=>(o=o*16807%2147483647,o/2147483647-.5);i.forEach(([h,u])=>{let m=[];for(let f=0;f<(u?t:1);f++){let p=(f+(h>.6?.5:0))/t*di,g=u*(1+a()*.26);m.push(n.length/3),n.push(Math.cos(p)*g,h+(u?a()*.07:0),Math.sin(p)*g)}r.push(m)});for(let h=0;h+1<i.length;h++){let u=r[h],m=r[h+1];for(let f=0;f<t;f++){let p=(f+1)%t;u.length===1?s.push(u[0],m[f],m[p]):m.length===1?s.push(u[f],m[0],u[p]):s.push(u[f],m[f],u[p],u[p],m[f],m[p])}}let l=new Ye;return l.setAttribute("position",new Ee(new Float32Array(n),3)),l.setAttribute("normal",new Ee(new Float32Array(n.map((h,u)=>u%3===1?(h-.6)*2.4:h)),3)),l.setIndex(s),_m(e?[[l,1],[new Cn(.035,.055,.42,3,1,!0).translate(0,.15,0),0]]:[[l,1]])}function Q1(){let i=[[new Cn(.026,.05,.62,6,1,!0).translate(0,.22,0),0]];for(let[t,e,n,s,r]of[[0,.64,0,.78,.29],[.44,.55,.12,.56,.19],[-.3,.53,.42,.58,.19],[-.24,.6,-.46,.55,.2],[.26,.74,-.34,.5,.17],[.04,.84,.1,.52,.16]]){let o=new $i(1,7,5).scale(s,r,s).translate(t,e,n),a=o.attributes.position,l=o.attributes.normal;for(let h=0;h<a.count;h++){let u=a.getX(h),m=(a.getY(h)-.55)*2.4,f=a.getZ(h),p=Math.hypot(u,m,f)||1;l.setXYZ(h,l.getX(h)*.55+u/p*.45,l.getY(h)*.55+m/p*.45,l.getZ(h)*.55+f/p*.45)}i.push([o,1])}return _m(i)}var vm=i=>new Ee(i.array,i.itemSize),hf=(i,t,e,n)=>{let s=new Yo;for(let r of["position","normal","k"])i[r]&&s.setAttribute(r,vm(i[r]));return s.setIndex(vm(i.I)),s.setAttribute("iA",t),e&&s.setAttribute("iC",e),s.instanceCount=n,s};function ym(i,t,e,n,s){let r=gm(!1),o=xm([[.27,0],[.42,.8],[.68,1],[.9,.66],[1,0]],6,!0),a=xm([[.28,0],[.5,.92],[.8,.86],[.99,0]],5,!1),l=300,h=s?170:300,u=new Map,m=document.createElement("canvas"),f=m.getContext("2d",{willReadFrequently:!0}),p=(Rn(1,rs)-Rn(0,rs))*os,g=0,y=0,x=0,v=new ai(new Float32Array(h*4),4),M=new ai(new Uint8Array(h*4),4,!0);v.usage=M.usage=Pu;let T=new me(hf(Q1(),v,M,0),gm(!0));{let L=new Us(1,9).rotateX(-Math.PI/2),N=new me(hf({position:L.attributes.position,I:L.index},v,null,0),rm);N.renderOrder=-9;for(let P of[T,N])P.frustumCulled=!1,P.matrixAutoUpdate=!1,i.add(P);T.sh=N}let S=L=>{let N=u.get(L);if(N)return N;if(N={im:null,st:0,n:0},u.set(L,N),u.size>48){for(let[O,V]of u)if(V.st&&O!==L){u.delete(O);break}}let P=()=>{let O=new Image;O.crossOrigin="anonymous",O.decoding="async",O.onload=()=>{N.im=O,N.st=1,g--},O.onerror=()=>{++N.n<3?setTimeout(P,900*N.n):(N.st=-1,g--)},O.src=lf+rs+"/"+L+".jpg"};return g++,P(),N},D=L=>{let N=Math.floor(Rn(L.i*Yt,rs)*os)-9,P=Math.ceil(Rn((L.i+1)*Yt,rs)*os)+9,O=Math.floor(Sn((L.j+1)*Yt,rs)*os)-9,V=Math.ceil(Sn(L.j*Yt,rs)*os)+9,B=[];for(let q=N>>8;q<=P-1>>8;q++)for(let K=O>>8;K<=V-1>>8;K++)B.push([q,K]);return{X0:N,Y0:O,w:P-N,h:V-O,L:B}};function A(L,N,P){let O=[];for(let B of t.CK.values()){if(B.st!==3||B.wd)continue;let q=Math.hypot((B.i+.5)*Yt-L,(B.j+.5)*Yt-N);q<P+Yt*.7&&O.push([q,B])}O.sort((B,q)=>B[0]-q[0]);let V=0;for(let[,B]of O.slice(0,6)){if(!e.ready((B.i+.5)*Yt,(B.j+.5)*Yt,300))continue;let q=B.wb||(B.wb=D(B)),K=[];for(let[mt,it]of q.L){let dt=mt+"/"+it,z=u.get(dt)||(g<5?S(dt):null);K.push(z)}if(K.some(mt=>mt&&mt.st<0)){B.wd="ng";continue}if(V||!K.every(mt=>mt&&mt.st===1))continue;V=1,B.wd="scan",(m.width<q.w||m.height<q.h)&&(m.width=Math.max(m.width,q.w),m.height=Math.max(m.height,q.h)),q.L.forEach(([mt,it],dt)=>f.drawImage(K[dt].im,mt*os-q.X0,it*os-q.Y0));let k;try{k=f.getImageData(0,0,q.w,q.h).data}catch{B.wd="ng";continue}let W=Sn(B.j*Yt,rs)*os,Q=B.TP.slice();B.onScan=mt=>_(B,mt),t.scan(B,{px:k.buffer,w:q.w,h:q.h,X:Rn(B.i*Yt,rs)*os-q.X0,Y:W-q.Y0,kx:p,ky:(W-Sn((B.j+1)*Yt,rs)*os)/Yt,tp:Q},[k.buffer,Q.buffer])}}function _(L,N){L.onScan=null,L.wb=null,L.wd="ok";let P=0,O=N.a,V=N.c;for(let Q=0;Q<O.length;Q+=4)e.wat(O[Q],-O[Q+1])||n(O[Q],-O[Q+1])||(P!==Q&&(O.copyWithin(P,Q,Q+4),V.copyWithin(P,Q,Q+4)),P+=4);if(P/=4,L.wa=O.subarray(0,P*4),L.wc=V.subarray(0,P*4),x+=P,!P)return;let B=0;for(;B<P&&O[B*4+3]>2.45;)B++;L.wn=[P,B];let q=new ai(O.slice(0,P*4),4),K=new ai(V.slice(0,P*4),4,!0),k=y,W=()=>{let Q=Math.min(1,(y-k)/.7);r.uniforms.uAge.value=Q*(2-Q),r.uniformsNeedUpdate=!0};L.wm=[o,a].map(Q=>{let mt=new me(hf(Q,q,K,P),r);return mt.onBeforeRender=W,t.add(L,mt,0),mt.visible=!1,mt})}function b(L,N,P){for(let O of t.CK.values()){if(!O.wm)continue;let V=Math.hypot(Math.max(O.i*Yt-L,0,L-O.i*Yt-Yt),Math.max(O.j*Yt-N,0,N-O.j*Yt-Yt)),B=V>l;O.wm[0].visible=P&&!B,O.wm[1].visible=P&&B,O.wm[1].geometry.instanceCount=V>440?O.wn[1]:O.wn[0]}}let I=0;function R(L,N,P,O){if(y+=N,T.visible=P,T.sh.visible=P&&O,I-=N,!P||I>0)return;I=.22;let V=fa+14,B=L.x,q=-L.z,K=[];for(let k of t.CK.values()){if(!k.wa||Math.max(k.i*Yt-B,B-k.i*Yt-Yt,k.j*Yt-q,q-k.j*Yt-Yt)>V)continue;let W=k.wa;for(let Q=0;Q<W.length;Q+=4){let mt=W[Q]-B,it=W[Q+1]-L.z;if(Math.abs(mt)<V&&Math.abs(it)<V){let dt=L.y-e.B(W[Q],-W[Q+1])-W[Q+2]/2,z=mt*mt+it*it+dt*dt;z<V*V&&K.push([z,k,Q])}}}K.length>h&&(K.sort((k,W)=>k[0]-W[0]),K.length=h),K.forEach(([,k,W],Q)=>{for(let mt=0;mt<4;mt++)v.array[Q*4+mt]=k.wa[W+mt],M.array[Q*4+mt]=k.wc[W+mt]}),v.needsUpdate=M.needsUpdate=!0,T.geometry.instanceCount=T.sh.geometry.instanceCount=K.length}return{want:A,near:R,show:b,retry:()=>{for(let L of t.CK.values())L.wd==="ng"&&(L.wd=null);for(let[L,N]of u)N.st<0&&u.delete(L)},num:()=>x,NM:T,FM:r}}var ty=new Float32Array(0);function ey(){this.array=ty}var jc=(i,t,e)=>{let n=new Ee(i,t,!!e);return n.onUpload(ey),n};function $n(i){let t=new Ye;for(let n in i.at){let[s,r,o]=i.at[n];t.setAttribute(n,jc(s,r,o))}t.setIndex(jc(i.ix,1)),t.computeBoundingSphere();let e=t.boundingSphere;return e.center.y+=15,e.radius+=45,t}var ny=["#5f8a4a","#6c9450","#517a45","#7d9a55","#a59a4e"].map(i=>new Ce(...an(i)));function Mm(i,t,e,n,s,r,o,a,l){let h=new Map,u=new Set,m=(k,W)=>k+"_"+W,f=Kn({defines:{GI:1}}),p=Kn({defines:{GO:1}});for(let k=0;k<e.keys.length;k+=2)u.add(m(e.keys[k],e.keys[k+1]));let g=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-1)),y=[],x=0,v=[],M=[];for(let k=0;k<g;k++){let W=Kc();W.postMessage({init:{main:n,rail:s,rs:e.rs,riv:e.riv.map(Q=>[Q[0],Bi(Q,1).map(mt=>[mt[0]*10,mt[1]*10])]),br:r}}),W.onmessage=Q=>{let mt=Q.data,it=h.get(m(mt.i,mt.j));if(W.n--,mt.scan){it&&it.onScan&&it.onScan(mt);return}if(x--,!!it){if(mt.err){it.st=0,it.bad=(it.bad||0)+1,it.t=performance.now();return}it.o=mt,it.st=2,v.push(it)}},W.n=0,y.push(W)}let T=(k,W,Q)=>Math.hypot(Math.max(k.i*Yt-W,0,W-k.i*Yt-Yt),Math.max(k.j*Yt-Q,0,Q-k.j*Yt-Yt));function S(k,W,Q,mt,it){let dt=[],z=Math.floor((k-Q)/Yt),c=Math.floor((k+Q)/Yt),et=Math.floor((W-Q)/Yt),lt=Math.floor((W+Q)/Yt);for(let ut=z;ut<=c;ut++)for(let nt=et;nt<=lt;nt++){let bt=m(ut,nt);if(!u.has(bt))continue;let Lt=h.get(bt),Pt=T({i:ut,j:nt},k,W);Pt>Q||(Lt||(Lt={i:ut,j:nt,k:bt,st:0,m:[]},h.set(bt,Lt)),Lt.st===0&&!(Lt.bad>4&&performance.now()-Lt.t<15e3)&&dt.push([Pt-.35*((ut+.5)*Yt-k)*mt-.35*((nt+.5)*Yt-W)*it,Lt]))}dt.sort((ut,nt)=>ut[0]-nt[0]);for(let[,ut]of dt){if(x>=g*2)break;let nt=y.reduce((bt,Lt)=>Lt.n<bt.n?Lt:bt);nt.n++,x++,ut.st=1,nt.postMessage({i:ut.i,j:ut.j,url:new URL(t(ut.k),document.baseURI).href})}for(let ut of h.values())T(ut,k,W)>Q+420&&D(ut);return dt.length+x}function D(k){h.delete(k.k);let W=v.indexOf(k);W>=0&&v.splice(W,1);for(let Q of k.m)i.remove(Q),M.push(Q);k.m=[],l(k,!1)}function A(k){for(let W=0;W<2&&M.length;W++){let Q=M.pop();Q.geometry.dispose(),Q.isInstancedMesh&&Q.dispose()}for(;k-- >0&&v.length;){let W=v[0];I(W)||(v.shift(),W.st=3,W.o=null,l(W,!0))}return v.length}let _=k=>new Li(new tt((k.i+.5)*Yt,30,-(k.j+.5)*Yt),Yt*.86);function b(k,W,Q,mt){return W.matrixAutoUpdate=!1,W.geometry.boundingSphere=_(k),W.renderOrder=Q,W.near=mt,i.add(W),k.m.push(W),W}function I(k){let W=k.o,Q=k.p=(k.p||0)+1;if(Q===1)return Object.assign(k,{seg:W.seg,gs:W.gs,gi:W.gi,HT:W.HT,BH:W.BH,BR:W.BR,BB:null,bv:-1,TP:W.TP,AG:W.AG,an:W.an,rd:W.rd,seen:new Int32Array(W.seg.length/5),nb:W.nb,ed:W.ed}),W.g.n&&b(k,new me($n(W.g),nm),-9.6),!0;if(Q===2)return W.W.n&&b(k,new me($n(W.W),tm),0),!0;if(Q===3)return W.R.n&&b(k,new me($n(W.R),lm),0),!0;if(Q===4)return W.SH.n&&(k.sh=b(k,new me($n(W.SH),no),-9)),W.ST&&(k.ts=b(k,new me($n(W.ST),no),-9)),W.pr&&b(k,new me($n(W.pr),p),0,700),!0;if(Q===5){if(W.tm.length){let mt=W.tm.length/16,it=new Ns(o.tree,f,mt);it.instanceMatrix=new ai(W.tm,16);for(let dt=0;dt<mt;dt++)it.setColorAt(dt,ny[W.tc[dt]]);it.boundingSphere=_(k),k.tt=b(k,it,0,620)}if(W.pm.length){let mt=new Ns(o.pole,f,W.pm.length/16);mt.instanceMatrix=new ai(W.pm,16),mt.boundingSphere=_(k),b(k,mt,0,260)}if(W.lp.length){let mt=new Ye;mt.setAttribute("position",jc(W.lp,3)),mt.setAttribute("q",jc(W.lq,4)),b(k,new Do(mt,om),5,160)}return!0}return!1}function R(k,W,Q,mt,it){for(let dt of h.values()){let z=Math.hypot(T(dt,k,W),Q),c=!it||dt.wd==="ng";for(let et of dt.m)et.visible=et===dt.sh?mt:et===dt.ts?mt&&c:dt.wm&&dt.wm.includes(et)?et.visible:(!et.near||z<et.near)&&(et!==dt.tt||c)}}function F(k,W,Q){let mt=y.reduce((it,dt)=>dt.n<it.n?dt:it);mt.n++,mt.postMessage(Object.assign({scan:1,i:k.i,j:k.j},W),Q)}let L=[];function N(k,W,Q){L.length=0;let mt=Math.floor((k-mn+Q)/Yt),it=Math.floor((k+mn-Q)/Yt),dt=Math.floor((W-mn+Q)/Yt),z=Math.floor((W+mn-Q)/Yt);for(let c=mt;c<=it;c++)for(let et=dt;et<=z;et++){let lt=h.get(m(c,et));lt&&lt.HT&&L.push(lt)}return L}let P=(k,W)=>{k.bv!==a.ver&&(k.BB=new Float32Array(k.BH.length).fill(NaN),k.bv=a.ver);let Q=k.BB[W];return Q!==Q&&(Q=k.BB[W]=a.B(k.BR[W*2],k.BR[W*2+1])),Q};function O(k,W){let Q=-1e9,mt=Math.floor((k-mn)/Yt),it=Math.floor((k+mn)/Yt),dt=Math.floor((W-mn)/Yt),z=Math.floor((W+mn)/Yt);for(let c=mt;c<=it;c++)for(let et=dt;et<=z;et++){let lt=h.get(m(c,et));if(!lt||!lt.HT)continue;let ut=Math.floor(k-c*Yt+mn),nt=Math.floor(W-et*Yt+mn);if(ut>=0&&nt>=0&&ut<Vc&&nt<Vc){let bt=lt.HT[nt*Vc+ut];bt&&(Q=Math.max(Q,P(lt,bt)+lt.BH[bt]/10))}}return Q}function V(k,W){let Q=O(k,W);return Q<-1e8?0:Math.max(0,Q-a.G(k,W))}let B=0;function q(k,W,Q,mt,it){B++;let dt=Math.floor((k-mn)/Yt),z=Math.floor((Q+mn)/Yt),c=Math.floor((W-mn)/Yt),et=Math.floor((mt+mn)/Yt);for(let lt=dt;lt<=z;lt++)for(let ut=c;ut<=et;ut++){let nt=h.get(m(lt,ut));if(!nt||!nt.seg)continue;let bt=lt*Yt-mn,Lt=ut*Yt-mn,Pt=Math.floor((k-bt)/Fn),kt=Math.floor((Q-bt)/Fn),re=Math.floor((W-Lt)/Fn),ve=Math.floor((mt-Lt)/Fn);for(let ie=Math.max(0,Pt);ie<=Math.min(ks-1,kt);ie++)for(let ce=Math.max(0,re);ce<=Math.min(ks-1,ve);ce++){let fe=ie*ks+ce;for(let de=nt.gs[fe];de<nt.gs[fe+1];de++){let Le=nt.gi[de];nt.seen[Le]!==B&&(nt.seen[Le]=B,it(nt.seg,Le*5))}}}}function K(k,W){if(O(k,W)<-1e8&&O(k+1,W)<-1e8&&O(k-1,W)<-1e8&&O(k,W+1)<-1e8&&O(k,W-1)<-1e8)return!1;for(let Q of N(k,W,0)){B++;let mt=0,it=Wt(Math.floor((W-Q.j*Yt+mn)/Fn),0,ks-1),dt=Q.seg;for(let z=Wt(Math.floor((k-Q.i*Yt+mn)/Fn),0,ks-1);z<ks;z++){let c=z*ks+it;for(let et=Q.gs[c];et<Q.gs[c+1];et++){let lt=Q.gi[et],ut=lt*5;Q.seen[lt]!==B&&(Q.seen[lt]=B,dt[ut+1]>W!=dt[ut+3]>W&&k<dt[ut]+(W-dt[ut+1])/(dt[ut+3]-dt[ut+1])*(dt[ut+2]-dt[ut])&&mt++)}}if(mt&1)return!0}return!1}return{want:S,step:A,show:R,scan:F,sph:_,add:b,hAt:V,roofA:O,foot:P,segsAt:q,inB:K,CK:h,at4:N,key:m,ready:(k,W)=>{let Q=h.get(m(Math.floor(k/Yt),Math.floor(W/Yt)));return!u.has(m(Math.floor(k/Yt),Math.floor(W/Yt)))||!!(Q&&Q.st===3)},left:()=>x+v.length,loaded:()=>[...h.values()].filter(k=>k.st===3).length,end:()=>{y.forEach(k=>k.terminate())}}}function bm(i,t){let e=ss(i),n=0,s=0;for(let l=1;l<i.length;l++)for(let h=1;h<t.length;h++){let u=i[l-1],m=i[l],f=t[h-1],p=t[h],g=m[0]-u[0],y=m[1]-u[1],x=p[0]-f[0],v=p[1]-f[1],M=g*v-y*x;if(Math.abs(M)<1e-9)continue;let T=((f[0]-u[0])*v-(f[1]-u[1])*x)/M,S=((f[0]-u[0])*y-(f[1]-u[1])*g)/M;T<0||T>1||S<0||S>1||(n=e[l-1]+T*(e[l]-e[l-1]),s=(x*g+v*y)/(-x*y+v*g))}let r={p:i,L:e,s:n,k:s,H:6.1,R:132,TOP:13,W:10.2,SP:6.6,TH:1.25};r.z=l=>{let h=Math.abs(l-r.s);return h>=r.R?0:h<=r.TOP?r.H:r.H*(.5+.5*Math.cos(Math.PI*(h-r.TOP)/(r.R-r.TOP)))};let o=[];for(let l=1;l<i.length;l++)e[l]>n-r.R-60&&e[l-1]<n+r.R+60&&o.push(l);r.uv=(l,h)=>{let u=1e9,m=0,f=0;for(let p of o){let g=i[p-1],y=i[p][0]-g[0],x=i[p][1]-g[1],v=Math.hypot(y,x),M=Wt(((l-g[0])*y+(h-g[1])*x)/v/v,0,1),T=Math.hypot(g[0]+y*M-l,g[1]+x*M-h);T<u&&(u=T,m=e[p-1]+M*v,f=((h-g[1])*y-(l-g[0])*x)/v)}return[m,f]};let a=Si(i,e,n);return r.c=[a[0],a[1]],r.in=(l,h)=>{if(Math.abs(l-r.c[0])>40||Math.abs(h-r.c[1])>r.R+6)return!1;let u=r.uv(l,h);return Math.abs(u[1])<r.W&&Math.abs(u[0]-r.s)<r.R},r.pt=(l,h)=>{let u=Si(i,e,l-5),m=Si(i,e,l+5),f=Si(i,e,l),p=Math.hypot(m[0]-u[0],m[1]-u[1]);return[f[0]-(m[1]-u[1])/p*h,f[1]+(m[0]-u[0])/p*h]},r}function iy(i,t,e,n,s){let r=new ns({position:3,normal:3,c:3,e:1}),o=new ns({position:3,c:3,t:1,sh:1}),a=an("#b9bab4"),l=an("#d3d5d1"),h=an("#8f9492"),u=an("#777c80"),m=an("#eceeec"),f=e.s-e.R,p=e.s+e.R,g=L=>.9*Math.min(1,.3+Math.min(L-f,p-L)/9),y=(L,N)=>[13.6,21].some(P=>n(L[0]-Wc*(P-N),L[1]-Xc*(P-N)))?1:0,x=[],v=Math.round((p-f)/3);for(let L=0;L<=v;L++)x.push(f+(p-f)*L/v);let M=30,T=e.W-.3,S=null;for(let L of x){let N=[];for(let P=0;P<=M;P++){let O=e.pt(L,-T+2*T*P/M),V=e.z(L);N.push(o.v({position:[O[0],V,-O[1]],c:u,t:1,sh:y(O,V)}))}if(S)for(let P=0;P<M;P++)o.quad(S[P],S[P+1],N[P+1],N[P]);S=N}let D=(L,N,P,O)=>{let V=null,B=Math.max(1,Math.ceil((N-L)/3));for(let q=0;q<=B;q++){let K=L+(N-L)*q/B,k=e.z(K)+.02,W=[-1,1].map(Q=>{let mt=e.pt(K,P+Q*O/2);return o.v({position:[mt[0],k,-mt[1]],c:m,t:5,sh:y(mt,k)})});V&&o.quad(V[0],V[1],W[1],W[0]),V=W}};for(let L of[1,-1]){D(f,p,L*(e.W-.8),.16),D(f,p,L*2.2,.16);for(let N=2+Math.floor(f/10)*10;N<p;N+=10)N>=f&&N+5<=p&&D(N,N+5,L*6.47,.14)}let A=new me($n(o.out()),im);A.matrixAutoUpdate=!1,A.frustumCulled=!1,A.renderOrder=-7,i.add(A);let _=(L,N,P,O)=>r.v({position:[L[0],N,-L[1]],normal:P,c:O,e:0}),b=(L,N,P,O,V,B,q,K)=>r.quad(_(L,P,q,K),_(N,O,q,K),_(N,B,q,K),_(L,V,q,K));for(let L of[1,-1]){let N=e.s+e.k*L*e.W,P=[N-e.SP,N+e.SP],O=x.concat(P).sort((V,B)=>V-B);for(let V=1;V<O.length;V++){let B=O[V-1],q=O[V];if(q-B<.01)continue;let K=e.pt(B,L*e.W),k=e.pt(q,L*e.W),W=e.pt(B,L*T),Q=e.pt(q,L*T),mt=e.z(B),it=e.z(q),dt=(B+q)/2>P[0]&&(B+q)/2<P[1],z=mt+g(B),c=it+g(q),et=Math.hypot(k[0]-K[0],k[1]-K[1]),lt=-(k[1]-K[1])/et*L,ut=(k[0]-K[0])/et*L,nt=[lt,0,-ut],bt=[-lt,0,ut];b(K,k,dt?mt-e.TH:-1,dt?it-e.TH:-1,mt-.12,it-.12,nt,dt?h:a),b(K,k,mt-.12,it-.12,z,c,nt,l),b(W,Q,mt,it,z,c,bt,l),r.quad(_(W,z,[0,1,0],l),_(Q,c,[0,1,0],l),_(k,c,[0,1,0],l),_(K,z,[0,1,0],l));let Lt=[e.pt(B,L*(e.W-.15)),e.pt(q,L*(e.W-.15))];s.push([Lt[0][0],Lt[0][1],Lt[1][0],Lt[1][1],dt?2:1]),L<0&&t.quad(...[[K,0],[k,0],[k,c],[K,z]].map(Pt=>t.v({position:[Pt[0][0]+Wc*Pt[1],0,-(Pt[0][1]+Xc*Pt[1])]})))}for(let V of[f,p])b(e.pt(V,L*e.W),e.pt(V,L*T),0,0,g(V),g(V),[0,0,V===f?1:-1],an("#e6b93c"));for(let V of[-1,1]){let B=e.pt(N+V*e.SP,L*e.W),q=e.pt(e.s+e.k*L*24+V*e.SP,L*24),K=Math.hypot(q[0]-B[0],q[1]-B[1]),k=Math.atan2(q[1]-B[1],q[0]-B[0]);s.push([B[0],B[1],q[0],q[1],4]);for(let[W,Q,mt]of[[.35,.1,l],[.72,.1,l],[1.1,.16,an("#e6b93c")]])ur(r,(B[0]+q[0])/2,(B[1]+q[1])/2,W,k,K,.07,Q,mt);for(let W=0;W<=6;W++)ur(r,B[0]+(q[0]-B[0])*W/6,B[1]+(q[1]-B[1])*W/6,0,k,.1,.1,1.24,an("#9aa0a2"))}}let I=(L,N)=>e.pt(e.s+e.k*L*e.W+N*e.SP,L*e.W),R=e.H-e.TH;for(let L of[-1,1]){let N=I(1,L),P=I(-1,L);b(N,P,-1,-1,R,R,[0,0,L],an("#a5a7a2")),s.push([N[0],N[1],P[0],P[1],3])}r.quad(...[I(1,-1),I(-1,-1),I(-1,1),I(1,1)].map(L=>_(L,R,[0,-1,0],h)));let F=new me($n(r.out()),Kn({defines:{GO:1}}));F.matrixAutoUpdate=!1,F.frustumCulled=!1,i.add(F)}var Sm=i=>{let t=[],e=[0,0,0,0];for(let n=0;n+3<i.length;n+=4){for(let s=0;s<4;s++)e[s]+=i[n+s];t.push(e.map(s=>s/10))}return t};function wm(i,t,e,n,s){let r=t.dk.map((z,c)=>({p:Sm(z),k:0,y:0,nm:t.dn[c][0],mm:t.dn[c][1]})),o={p:Sm(t.mt),k:1,y:1,nm:2,mm:0};r.push(o);let a=ss(n),l=(z,c)=>[Si(n,a,z).slice(0,2),...n.filter((et,lt)=>a[lt]>z+.1&&a[lt]<c-.1),Si(n,a,c).slice(0,2)],h=(t.rs||[]).map(([z,c])=>{let et={p:zi(l(z,c),6).map(lt=>[lt[0],lt[1],0,4.9]),y:1,sp:1,s0:z,s1:c,nm:-1,mm:0};return r.push(et),et});for(let z of t.sp||[]){let c=zi(z.p,8),et=ss(z.p);r.push({p:c.map(lt=>[lt[0],lt[1],0,z.w]),y:0,sp:1,nm:-1,mm:0,rd:z.m,T:et[et.length-1],kn:z.p.map((lt,ut)=>lt.length>2?[et[ut],lt[0],lt[1],lt[2]]:null).filter(Boolean)})}for(let z of h){let c=z.p.length-1;z.T=z.s1-z.s0,z.kn=[[0,z.p[0][0],z.p[0][1],0],[z.T,z.p[c][0],z.p[c][1],0]]}let u=16,m=new Map,f=(z,c)=>z*8192+c;r.forEach((z,c)=>{z.n=z.p.map((et,lt)=>{let ut=z.p[Math.max(0,lt-1)],nt=z.p[Math.min(z.p.length-1,lt+1)],bt=Math.hypot(nt[0]-ut[0],nt[1]-ut[1])||1;return[(nt[0]-ut[0])/bt,(nt[1]-ut[1])/bt]});for(let et=1;et<z.p.length;et++){let lt=z.p[et-1],ut=z.p[et],nt=Math.max(lt[3],ut[3])+1.5;for(let bt=Math.floor((Math.min(lt[0],ut[0])-nt)/u);bt<=Math.floor((Math.max(lt[0],ut[0])+nt)/u);bt++)for(let Lt=Math.floor((Math.min(lt[1],ut[1])-nt)/u);Lt<=Math.floor((Math.max(lt[1],ut[1])+nt)/u);Lt++){let Pt=f(bt,Lt),kt=m.get(Pt);kt||m.set(Pt,kt=[]),kt.push([c,et])}}});function p(z,c,et){if(z.sp)return z.hs?z.hs[c-1]+(z.hs[c]-z.hs[c-1])*et:-1e6;let lt=z.p[c-1],ut=z.p[c],nt=lt[2]+(ut[2]-lt[2])*et;return nt+e.D(lt[0]+(ut[0]-lt[0])*et,lt[1]+(ut[1]-lt[1])*et,z.k,nt)}function g(z,c,et){let lt=m.get(f(Math.floor(z/u),Math.floor(c/u)));if(!lt)return null;let ut=new Map;for(let[bt,Lt]of lt){if(et&&!et(r[bt]))continue;let Pt=r[bt].p[Lt-1],kt=r[bt].p[Lt],re=kt[0]-Pt[0],ve=kt[1]-Pt[1],ie=re*re+ve*ve,ce=((z-Pt[0])*re+(c-Pt[1])*ve)/ie,fe=Wt(ce,0,1),de=r[bt].sp&&(Lt===1&&ce<0||Lt===r[bt].p.length-1&&ce>1),Le=z-Pt[0]-re*fe,he=c-Pt[1]-ve*fe,j=Math.hypot(Le,he),Ve=Pt[3]+(kt[3]-Pt[3])*fe;if(j>Ve)continue;let Te=ut.get(bt);(!Te||j<Math.abs(Te[1]))&&ut.set(bt,[Pt[2]+(kt[2]-Pt[2])*fe,re*he-ve*Le<0?-j:j,Ve,bt,Lt,fe,de])}let nt=[...ut.values()].filter(bt=>!bt[6]);return nt.length?nt:null}let y=(z,c,et)=>{let lt=g(z,c,et);if(!lt)return null;let ut=e.G(z,c);for(let nt of lt)nt[0]=p(r[nt[3]],nt[4],nt[5])-ut;return lt},x=(z,c)=>{let et=g(z,c,nt=>nt.sp);if(!et)return null;let lt=et.sort((nt,bt)=>Math.abs(nt[1])-Math.abs(bt[1]))[0],ut=p(r[lt[3]],lt[4],lt[5]);return ut<-1e5?null:[ut,lt[3],lt[4]]},v=z=>!z.sp,M=(z,c,et,lt)=>{let ut=g(z,c,v);return!!ut&&ut.some(nt=>nt[3]!==lt&&Math.abs(nt[0]-et)<1.5&&Math.abs(nt[1])<nt[2]-.5)},T=(z,c,et,lt)=>{let ut=g(z,c,v);return!!ut&&ut.some(nt=>nt[3]!==lt&&nt[0]>et+2.5)},S=Kn({defines:{GA:1}}),D=Kn({defines:{GA:1,GF:1}}),A=Kn(),_=.16,b=an("#b4b6b3"),I=an("#8f9492"),R=an("#c9cecd"),F=[an("#6b6f72"),an("#8b857c")],L=[an("#e9ebea"),an("#c3c8cb")],N=z=>z%25===0&&z,P=(z,c,et,lt,ut)=>{let nt=z.p[et],[bt,Lt]=z.n[et],Pt=-Lt,kt=bt,re=nt[3],ve=!!z.sp,ie=z.y||ve?1.05:1.25,ce=!z.y&&!ve&&M(nt[0]-Pt*re,nt[1]-kt*re,ut,c),fe=!z.y&&!ve&&M(nt[0]+Pt*re,nt[1]+kt*re,ut,c),de=z.y&&ve?.8:z.y||ve?1.3:1.7,Le=z.y||!ve&&T(nt[0],nt[1],ut,c)?0:1;ve||(lt.df.ax=[nt[0],-nt[1],z.k?-ut:ut]);let he=[[-re,ut+(ce?-.05:ie),R],[-re,ut-.1,R],[-re*.62,ut-de,I],[re*.62,ut-de,I],[re,ut-.1,R],[re,ut+(fe?-.05:ie),R]],j=[],Ve=(Te,Fe,It,Ke,ue=0)=>j.push(lt.v({position:[nt[0]+Pt*Te,Fe,-(nt[1]+kt*Te)],normal:It,c:Ke,e:ue}));for(let Te=0;Te+1<he.length;Te++){let Fe=he[Te],It=he[Te+1],Ke=It[0]-Fe[0],ue=It[1]-Fe[1],Jt=Math.hypot(Ke,ue)||1,U=[Pt*ue/Jt,-Ke/Jt,-kt*ue/Jt],E=Fe[2]===It[2]?Fe[2]:I;Ve(Fe[0],Fe[1],U,E),Ve(It[0],It[1],U,E)}Ve(-re,ut,[0,1,0],F[z.y],Le),Ve(re,ut,[0,1,0],F[z.y],Le);for(let Te of z.y?[-2.42,-1.35,1.35,2.42]:ve?[-re+.7,re-.85,-_/2]:[-re+.55,re-.7,-_/2])Ve(Te,ut+.04,[0,1,0],L[z.y],Le*2),Ve(Te+.15,ut+.04,[0,1,0],L[z.y],Le*2);return j},O=z=>new ns(z?{position:3,normal:3,c:3,e:1}:{position:3,normal:3,c:3,e:1,ax:3}),V=(z,c,et,lt,ut)=>{for(let nt=0;nt<ut.length-(!c.y&&et%2?2:0);nt+=2)z.quad(lt[nt],lt[nt+1],ut[nt+1],ut[nt])},B=(z,c,et,lt,ut)=>{let nt=c.p[et-1],bt=c.p[et],Lt=c.n[et-1],Pt=c.n[et];z.quad(...[[nt[0]+Lt[1]*nt[3],nt[1]-Lt[0]*nt[3],lt],[nt[0]-Lt[1]*nt[3],nt[1]+Lt[0]*nt[3],lt],[bt[0]-Pt[1]*bt[3],bt[1]+Pt[0]*bt[3],ut],[bt[0]+Pt[1]*bt[3],bt[1]-Pt[0]*bt[3],ut]].map(kt=>z.v({position:[kt[0]+Wc*kt[2],0,-(kt[1]+Xc*kt[2])]})))},q=(z,c,et,lt)=>{let ut=new me($n(c.out()),lt);ut.matrixAutoUpdate=!1,i.add(ut),(z.m=z.m||[]).push(ut);let nt=new me($n(et.out()),no);nt.matrixAutoUpdate=!1,nt.renderOrder=-9,nt.sh=!0,i.add(nt),(z.s=z.s||[]).push(nt)};r.forEach((z,c)=>{if(z.sp)return;let et=null,lt=null,ut=null,nt=z.p.length,bt=()=>{et&&et.n&&q(z,et,lt,z.k?S:of),et=O(!1),lt=new ns({position:3}),ut=null};bt();for(let Lt=0;Lt<nt;Lt++){let Pt=P(z,c,Lt,et,z.p[Lt][2]);ut&&(V(et,z,Lt,ut,Pt),B(lt,z,Lt,z.p[Lt-1][2],z.p[Lt][2])),ut=Pt,N(Lt)&&(bt(),Lt<nt-1&&(ut=P(z,c,Lt,et,z.p[Lt][2])))}bt()});function K(){e.has()&&r.forEach((z,c)=>{if(!z.sp)return;let et=z.p.length,lt=z.kn.map(kt=>[kt[0],e.B(kt[1],kt[2])+kt[3]]),ut=lt.join()+z.kn.map(kt=>e.ok(kt[1],kt[2])).join();if(z.key===ut)return;z.key=ut;let nt=z.y||lt.length>2?0:Math.min(1.1,z.T/90);z.hs=z.p.map((kt,re)=>{let ve=z.T*re/(et-1),ie=1;for(;ie<lt.length-1&&lt[ie][0]<ve;)ie++;let ce=Wt((ve-lt[ie-1][0])/(lt[ie][0]-lt[ie-1][0]),0,1);return Math.max(lt[ie-1][1]+(lt[ie][1]-lt[ie-1][1])*ce+nt*4*ce*(1-ce),e.G(kt[0],kt[1])+(z.y?0:.03))}),s&&s(z);for(let kt of[...z.m||[],...z.s||[]])i.remove(kt),kt.geometry.dispose();z.m=[],z.s=[];let bt=O(!0),Lt=new ns({position:3}),Pt=null;for(let kt=0;kt<et;kt++){let re=P(z,c,kt,bt,z.hs[kt]),ve=z.p[kt];if(Pt){V(bt,z,kt,Pt,re);let ie=ce=>Wt(z.hs[ce]-e.G(z.p[ce][0],z.p[ce][1]),0,20);B(Lt,z,kt,ie(kt-1),ie(kt))}if(Pt=re,kt&&kt<et-1&&kt%4===2){let ie=e.G(ve[0],ve[1]);z.hs[kt]-ie>2.6&&ur(bt,ve[0],ve[1],ie-1,Math.atan2(z.n[kt][1],z.n[kt][0]),1.5,ve[3]*1.3,z.hs[kt]-1.2-ie+1,b)}}q(z,bt,Lt,z.y?A:hm);for(let kt of z.s)kt.visible=k})}let k=!0,W={},Q=[];for(let z of t.pi){let c=z[0]/10,et=z[1]/10,lt=z[2]*Math.PI/180,ut=z[4]/10,nt=z[5]/10,bt=z[6]/10,Lt=Math.floor(c/400)+","+Math.floor(et/400),Pt=W[Lt]||(W[Lt]=O(!1)),kt=Math.cos(lt),re=Math.sin(lt),ve=he=>[c-re*he,et+kt*he],ie=1.2,ce=1.35,fe=[c,et];Pt.df.ax=[c,-et,z[3]===1?-nt:nt];let de=(he,j,Ve,Te,Fe)=>{let It=ve(he);ur(Pt,It[0],It[1],j,lt,Ve,Te,Fe,b)};if(z[3]===1){for(let he of[-1,1])de(he*2.7,0,1.15,1.15,nt-1.9);de(0,nt-2.3,1.4,7.4,1.05),ie=.6,ce=3.3}else if(z[3]===2){let he=z[7]/10;fe=ve(he),de(he,0,2.3,2.6,nt-2.6),de(0,nt-2.9,2.3,ut,1.25),bt-nt>.6&&de(z[8]*ut*.27,nt-1.8,1.8,ut*.3,bt-nt)}else{de(0,0,2.3,2.6,nt-2.6);for(let he of[nt,bt]){de(0,he-2.9,2.3,ut*1.5,1.25);for(let j of[-1,1])de(j*(ut*.75+.6),he-2.9,2.1,ut*.55,1.25)}for(let he of[-1,1])de(he*(ut+.9),nt-2.9,1.7,1.2,bt-nt+1.25)}let Le=[[-ie,-ce],[ie,-ce],[ie,ce],[-ie,ce]].map(he=>[fe[0]+kt*he[0]-re*he[1],fe[1]+re*he[0]+kt*he[1]]);for(let he=0;he<4;he++)Q.push([...Le[he],...Le[(he+1)%4],0])}for(let z in W){let c=new me($n(W[z].out()),D);c.matrixAutoUpdate=!1,i.add(c)}{let z=O(!1),c=an("#dfe3e2");for(let et of t.tg||[]){let lt=et[0]/10,ut=et[1]/10,nt=lt-1.1,bt=Bi(et,2),Lt=bt.length,Pt=(ce,fe,de,Le=0)=>z.v({position:[ce[0],fe,-ce[1]],normal:de,c,e:Le}),kt=0,re=0,ve=0;for(let ce=0;ce<Lt;ce++){let fe=bt[(ce+1)%Lt];kt+=bt[ce][0]*fe[1]-fe[0]*bt[ce][1],re+=bt[ce][0]/Lt,ve+=bt[ce][1]/Lt}let ie=kt>0?1:-1;z.df.ax=[re,-ve,ut];for(let ce=0;ce<Lt;ce++){let fe=bt[ce],de=bt[(ce+1)%Lt],Le=Math.hypot(de[0]-fe[0],de[1]-fe[1])||1,he=[(de[1]-fe[1])/Le*ie,0,(de[0]-fe[0])/Le*ie];z.quad(Pt(fe,nt,he),Pt(de,nt,he),Pt(de,lt,he),Pt(fe,lt,he)),Le>4&&ur(z,fe[0]+(re-fe[0])*.1,fe[1]+(ve-fe[1])*.1,ut,0,.45,.45,nt-ut,b)}for(let[ce,fe,de]of[[lt,1,1],[nt,-1,0]]){let Le=Pt([re,ve],ce,[0,fe,0],de);for(let he=0;he<Lt;he++){let j=Pt(bt[he],ce,[0,fe,0],de),Ve=Pt(bt[(he+1)%Lt],ce,[0,fe,0],de);z.quad(Le,j,Ve,Ve)}}}if(z.n){let et=new me($n(z.out()),of);et.matrixAutoUpdate=!1,i.add(et)}}let mt=ss(o.p);return{D:r,MT:o,find:y,find0:g,span:x,abs:p,segs:Q,lift:K,rz:z=>{let c=h.find(lt=>lt.hs&&z>lt.s0&&z<lt.s1);if(c){let lt=c.p.length-1,ut=(z-c.s0)/(c.s1-c.s0)*lt,nt=Math.min(lt-1,Math.floor(ut));return c.hs[nt]+(c.hs[nt+1]-c.hs[nt])*(ut-nt)}let et=Si(n,a,z);return e.G(et[0],et[1])},mz:z=>{let c=Wt(Math.floor(z/8),0,o.p.length-2);return p(o,c+1,Wt((z-mt[c])/(mt[c+1]-mt[c]||1),0,1))},over:(z,c)=>!!g(z,c,v),shadow(z){k=z;for(let c of r)for(let et of c.s||[])et.visible=z}}}function Am(i,t,e,n){let s=new ns({position:3});iy(i,s,t,e.over,n);let r=new me($n(s.out()),no);return r.matrixAutoUpdate=!1,r.renderOrder=-9,i.add(r),r}function Tm(i){let t=new Float32Array(i.length*5),e=new Map,n=new Int32Array(i.length),s=0;return i.forEach((r,o)=>{t.set([r[0],r[1],r[2],r[3],r[4]||0],o*5);for(let a=Math.floor(Math.min(r[0],r[2])/Fn);a<=Math.floor(Math.max(r[0],r[2])/Fn);a++)for(let l=Math.floor(Math.min(r[1],r[3])/Fn);l<=Math.floor(Math.max(r[1],r[3])/Fn);l++){let h=a*8192+l,u=e.get(h);u||e.set(h,u=[]),u.push(o)}}),(r,o,a,l,h)=>{s++;for(let u=Math.floor(r/Fn);u<=Math.floor(a/Fn);u++)for(let m=Math.floor(o/Fn);m<=Math.floor(l/Fn);m++){let f=e.get(u*8192+m);if(f)for(let p of f)n[p]!==s&&(n[p]=s,h(t,p*5))}}}function uf(i,t){let e=ss(i),n=e[e.length-1],s=60,r=new Map;for(let a=1;a<i.length;a++){let l=i[a-1],h=i[a];for(let u=Math.floor((Math.min(l[0],h[0])-40)/s);u<=Math.floor((Math.max(l[0],h[0])+40)/s);u++)for(let m=Math.floor((Math.min(l[1],h[1])-40)/s);m<=Math.floor((Math.max(l[1],h[1])+40)/s);m++){let f=u*8192+m,p=r.get(f);p||r.set(f,p=[]),p.push(a)}}return{p:i,L:e,T:n,near:(a,l,h)=>{let u=999,m=0,f=h?i.map((p,g)=>g).slice(1):r.get(Math.floor(a/s)*8192+Math.floor(l/s));if(f)for(let p of f){let g=i[p-1],y=i[p][0]-g[0],x=i[p][1]-g[1],v=y*y+x*x,M=Wt(((a-g[0])*y+(l-g[1])*x)/v,0,1),T=Math.hypot(g[0]+y*M-a,g[1]+x*M-l);T<u&&(u=T,m=e[p-1]+Math.sqrt(v)*M)}return[m,u]},z:t||(()=>0),at:a=>Si(i,e,a)}}var as=new oi;function ff(i,t,e){let s=e.nc,r=s*20,o=[],a=(()=>{let m=[we(new Be(19.3,2.35,2.8).translate(0,2.35,0),"#d5dadc"),we(new Be(19.3,.35,2.4).translate(0,3.7,0),"#aab1b4"),we(new Be(18.6,.55,2.2).translate(0,.85,0),"#4a4f53"),we(new Be(19.34,.16,2.84).translate(0,1.72,0),e.c)];for(let f=0;f<4;f++)for(let p of[1,-1])m.push(we(new Be(1.5,1.75,.04).translate(-7.2+f*4.8,2.2,p*1.41),"#b9c0c3")),m.push(we(new Be(1.1,.8,.05).translate(-7.2+f*4.8,2.6,p*1.42),"#34424b",.95));for(let f=0;f<3;f++)for(let p of[1,-1])m.push(we(new Be(2.6,.85,.05).translate(-4.8+f*4.8,2.6,p*1.41),"#34424b",.95));for(let f of[1,-1])m.push(we(new Be(.05,1,1.9).translate(f*9.66,2.75,0),"#263138",.5));return wi(m)})(),l=Kn();for(let m of[1,-1])for(let f=0;f<e.n;f++){let p=new Ns(a,l,s);p.frustumCulled=!1,p.visible=!1,i.add(p),o.push({dir:m,m:p,s:(f+(m>0?.35:.8))*t.T/e.n,v:14,wait:0,nx:null,lv:0})}let h=m=>{let f=null;for(let p of e.st){let g=p+m.dir*r/2,y=(g-m.s)*m.dir;y>1&&(f===null||y<(f-m.s)*m.dir)&&(f=g)}return f===null?m.dir*1e9:f};function u(m,f,p){for(let g of o){g.nx===null&&(g.nx=h(g));let y=17,x=(g.nx-g.s)*g.dir;x<150&&(y=Math.max(1.2,Math.sqrt(2*.95*Math.max(0,x))),x<.8&&g.wait<=0&&(g.wait=13,g.nx=null)),g.wait>0&&(g.wait-=m,y=0,g.v=0,g.wait<=0&&(g.nx=h(g)));for(let D of o)if(D!==g&&D.dir===g.dir){let A=(D.s-g.s)*g.dir-r;A>-r&&A<140&&(y=Math.min(y,Math.max(0,(A-40)*.2)))}let v=p(t);if(v!==null){let D=(v-g.s)*g.dir;D>-2&&D<46&&(y=0,D<9&&(g.v=0))}g.v+=Wt(y-g.v,-3.2*m,.9*m),g.s+=g.v*g.dir*m,(g.dir>0?g.s>t.T+r:g.s<-r)&&(g.s=g.dir>0?0:t.T,g.nx=null);let M=t.at(Wt(g.s-g.dir*r/2,0,t.T)),T=Math.hypot(M[0]-f.x,M[1]-f.y)<1500;if(g.m.visible=T,!T)continue;let S=1.9*g.dir;for(let D=0;D<s;D++){let A=g.s-g.dir*(10+D*20);if(A<8||A>t.T-8)as.scale.setScalar(0),as.position.set(0,-50,0),as.rotation.set(0,0,0);else{let _=t.at(A+7),b=t.at(A-7),I=_[0]-_[3]*S,R=_[1]+_[2]*S,F=b[0]-b[3]*S,L=b[1]+b[2]*S,N=t.z(A+7),P=t.z(A-7);as.scale.setScalar(1),as.position.set((I+F)/2,(N+P)/2,-(R+L)/2),as.rotation.order="YZX",as.rotation.y=Math.atan2(R-L,I-F),as.rotation.z=Math.atan2(N-P,14)}as.updateMatrix(),g.m.setMatrixAt(D,as.matrix)}g.m.instanceMatrix.needsUpdate=!0}}return{list:o,run:u,LEN:r,tr:t}}function Em(i,t,e){let n=[];for(let f=0;f<8;f++)n.push(we(new Cn(.075,.075,.4,6).translate(0,.2+f*.4,0),f%2?"#2b2b2b":"#f0c02c"));let s=wi(n.concat([we(new Be(.1,.2,1.3).rotateX(.75).translate(0,3.1,0),"#f0c02c"),we(new Be(.1,.2,1.3).rotateX(-.75).translate(.02,3.1,0),"#2b2b2b"),we(new Be(.16,.34,1.1).translate(0,2.3,0),"#2b2b2b")])),r=Kn(),o=[],a=[0,1].map(()=>Kn());a.forEach(f=>{f.uniforms=Object.assign({},ge,{uBrake:{value:0}})});let l=new ns({position:3,normal:3,c:3,e:1}),h=t.map(f=>{let p=e.near(f[0]/10,f[1]/10),g=e.at(p[0]),y=[g[0],g[1]],x=f[2]/10,v=f[3]*Math.PI/180,M=Math.cos(v),T=Math.sin(v),S=[],D=new Nn;ur(l,y[0],y[1],0,Math.atan2(g[3],g[2]),x+1.2,7.2,.06,an("#7a7468"));for(let A of[1,-1]){let _=A*T,b=-A*M,I=y[0]+M*A*6.4+_*(x/2+.45),R=y[1]+T*A*6.4+b*(x/2+.45),F=new me(s,r);F.position.set(I,0,-R),F.rotation.y=Math.atan2(-A*T,-A*M),D.add(F),o.push([F,I,R]);for(let N of[0,1]){let P=new me(we(new $i(.15,8,6),"#e8231c",2),a[N]);P.position.set(-.12,2.3,N?.36:-.36),F.add(P)}let L=new me(wi([0,1,2,3,4,5].map(N=>we(new Be(.09,.11,(x+.6)/6).translate(0,0,(x+.6)/6*(N+.5)),N%2?"#2b2b2b":"#f0c02c"))),r);L.position.set(0,.95,0),F.add(L),S.push(L),L.seg=[I,R,I-_*(x+.9),R-b*(x+.9),0]}return i.add(D),{q:y,s:p[0],arms:S,d:0,on:!1,g:D}}),u=new me($n(l.out()),Kn({defines:{GO:1}}));u.matrixAutoUpdate=!1,i.add(u);function m(f,p,g,y){let x=!1;for(let M of h){M.g.visible=Math.abs(M.q[0]-g.x)+Math.abs(M.q[1]-g.y)<900,M.on=y.list.some(S=>{let D=(M.s-S.s)*S.dir,A=D+y.LEN;return D<(S.wait>2?0:130)&&A>-6&&!(S.wait>2&&D>0)}),M.d=Wt(M.d+(M.on?f/2.6:-f/2),0,1),x=x||M.on;let T=M.d*M.d*(3-2*M.d);M.arms.forEach(S=>{S.rotation.x=-(1-T)*1.45})}let v=Math.floor(p*2.2)%2;a[0].uniforms.uBrake.value=x&&v?1:0,a[1].uniforms.uBrake.value=x&&!v?1:0}return{C:h,run:m,lift(f){for(let[p,g,y]of o)p.position.y=f.G(g,y)}}}var da=["#f26a1b","#f7b500","#8f3400","#7a5200"],sy=i=>{let t=0,e=0,n=[];for(let s=0;s+1<i.length;s+=2)t+=i[s],e+=i[s+1],n.push([t,e]);return n},ry=(i,t)=>i.some(e=>e[0]<t[0]+t[2]&&t[0]<e[0]+e[2]&&e[1]<t[1]+t[3]&&t[1]<e[1]+e[3]);function Cm(i,t,e){let n=t.filter(p=>p.k<2).map(p=>({n:p.n.replace("\u65B0\u5927\u5BAE\u30D0\u30A4\u30D1\u30B9","\u65B0\u5927\u5BAEBP"),no:p.no,k:p.k,p:p.p,id:p.n||p.no})),s=e.filter(p=>p.mm).map(p=>p.p.filter((g,y)=>y%3===0||y===p.p.length-1)),r=i.t.map(p=>({n:p[0],c:p[1],sub:p[2],ps:p[3].map(g=>({p:sy(g[0]),sh:g[1]?[...g[1]].map(x=>x/9):null,ug:g[2]?[...g[2]].map(Number):null}))})),o=i.s.map(p=>({n:p[0],v:p[1]})),a=new Map,l=new Map,h=0,u=(p,g,y)=>{if(!p.o||p.ok!==g){p.ok=g;let x=p.n==="\u526F\u90FD\u5FC3\u7DDA"?-1:1;p.o=p.ps.map(v=>{if(!v.sh)return v.p;let M=hr(v.p,x*y/g);return v.p.map((T,S)=>[T[0]+(M[S][0]-T[0])*v.sh[S],T[1]+(M[S][1]-T[1])*v.sh[S]])})}return p.o};function m(p,g,y,x){let v=y>=200,M=(v?1:.8)*(x>.17?1.35:x<.08?.8:1),T=R=>(R-g.x)*x,S=R=>(g.y-R)*x,D=y/2+12,A=[5.4*M,4.4*M],_=3*M,b=D/x+40;h=x;let I=(R,F,L,N,P)=>{p.beginPath();let O=!1;for(let V=1;V<R.length;V++){let B=R[V-1],q=R[V];if(P&&!P(V)||Math.min(B[0],q[0])>g.x+b||Math.max(B[0],q[0])<g.x-b||Math.min(B[1],q[1])>g.y+b||Math.max(B[1],q[1])<g.y-b){O=!1;continue}O||(p.moveTo(T(B[0]),S(B[1])),O=!0),p.lineTo(T(q[0]),S(q[1]))}p.lineWidth=F,p.strokeStyle=L,p.setLineDash(N||[]),p.stroke()};p.save(),p.lineCap="round",p.lineJoin="round",p.beginPath(),p.arc(0,0,D,0,6.2832),p.clip();for(let R of n)I(R.p,A[R.k]+2.4,"rgba(255,255,255,.95)");for(let R of[1,0])for(let F of n)F.k===R&&I(F.p,A[R],da[R]);for(let R of s)I(R,1.7*M,"#0b7a4b");p.lineCap="butt";for(let R of r)u(R,x,(A[0]+_)/2+1.2).forEach((F,L)=>{let N=R.ps[L].ug;I(F,_+2.2,"#fff"),N?(I(F,_,R.c,[6*M,2.6*M],P=>N[P]),I(F,_,R.c,null,P=>!N[P])):I(F,_,R.c)});p.setLineDash([]),p.restore();{let R=i.wp;p.save(),p.beginPath(),p.arc(0,0,D,0,6.2832),p.clip(),I(R,2.2*M,"rgba(20,82,58,.8)",[7*M,4*M]),p.restore(),p.setLineDash([])}}function f(p,g,y,x,v){let M=y>=200,T=y/2,S=P=>(P-g.x)*x,D=P=>(g.y-P)*x,A=M?12:10.5,_=T/x,b=(P,O,V,B)=>{if(Math.hypot(Math.abs(P)+V,Math.abs(O)+B)>T-2)return null;let q=[P-V,O-B,V*2,B*2];return ry(v,q)?null:q},I=(P,O,V,B,q)=>{let K=a.get(P),k=K&&b(S(K[0]),D(K[1]),V,B);if(!k){K=null;let W=1e9;for(let Q of O){if(Math.abs(Q[0]-g.x)>_||Math.abs(Q[1]-g.y)>_)continue;let mt=S(Q[0]),it=D(Q[1]),dt=Math.abs(Math.hypot(mt,it)-q*T);if(dt<W){let z=b(mt,it,V,B);z&&(W=dt,K=Q,k=z)}}K?a.set(P,K):a.delete(P)}return k?(v.push(k),[k[0]+V,k[1]+B]):null},R=(P,O,V,B,q)=>{p.font="700 "+q+'px "Noto Sans JP","Hiragino Sans",sans-serif',p.textAlign="center",p.textBaseline="middle",p.lineJoin="round",p.lineWidth=3.4,p.strokeStyle="#fff",p.strokeText(P,O,V+.5),p.fillStyle=B,p.fillText(P,O,V+.5)},F=(P,O)=>{let V=l.get(P);return V||(V=[].concat(...O.map(B=>zi(B,30))),l.set(P,V)),V},L=P=>[...P].reduce((O,V)=>O+(V.charCodeAt(0)<256?.62:1),0),N=[];for(let P of o){let O=0,V=0;if(!(Math.abs(P.v[0][1]-g.x)>_||Math.abs(P.v[0][2]-g.y)>_)){for(let B of P.v){let q=r[B[0]],K=S(B[1]),k=D(B[2]),W=1e9;if(q.sub&&q.o)for(let Q of q.o)for(let mt=1;mt<Q.length;mt++){let it=Q[mt-1],dt=Q[mt][0]-it[0],z=Q[mt][1]-it[1],c=Math.max(0,Math.min(1,((B[1]-it[0])*dt+(B[2]-it[1])*z)/(dt*dt+z*z||1))),et=it[0]+dt*c,lt=it[1]+z*c,ut=Math.hypot(et-B[1],lt-B[2]);ut<W&&(W=ut,K=S(et),k=D(lt))}O+=K/P.v.length,V+=k/P.v.length}Math.hypot(O,V)<T-5&&(N.push([P,O,V]),v.push([O-4,V-4,8,8]))}}n.forEach(P=>{if(P.n){let O=I("r"+P.id,F("r"+P.id,[P.p]),L(P.n)*A/2+2,A/2+1,.62);O&&R(P.n,O[0],O[1],da[2+P.k],A)}}),r.forEach(P=>{let O=I("t"+P.n,P.pk===h?P.pt:(P.pk=h,P.pt=[].concat(...(P.o||[]).map(V=>zi(V,30)))),L(P.n)*A/2+2,A/2+1,.6);O&&R(P.n,O[0],O[1],P.c,A)}),n.forEach(P=>{if(!/^\d+$/.test(P.no))return;let O=M?9:7.5,V=I("n"+P.id,F("r"+P.id,[P.p]),O,O*.92,.4);V&&oy(p,V[0],V[1],O,P.no)});for(let[P,O,V]of N){let B=r[P.v[0][0]];p.beginPath(),p.arc(O,V,M?3.7:3,0,6.2832),p.fillStyle="#fff",p.fill(),p.lineWidth=M?2.2:1.8,p.strokeStyle=B.c,p.stroke()}if(M)for(let[P,O,V]of N){let q=P.n.length*11/2+1;for(let[K,k]of[[q+6,0],[-q-6,0],[0,-12],[0,12]]){let W=b(O+K,V+k,q,6);if(W){v.push(W),R(P.n,O+K,V+k,"#1c342c",11);break}}}}return{lines:m,names:f}}function oy(i,t,e,n,s){i.beginPath(),i.moveTo(t-n*.62,e-n*.86),i.quadraticCurveTo(t,e-n*1.02,t+n*.62,e-n*.86),i.quadraticCurveTo(t+n*1.1,e-n*.72,t+n*.9,e-n*.2),i.quadraticCurveTo(t+n*.6,e+n*.62,t+n*.22,e+n*.86),i.quadraticCurveTo(t,e+n,t-n*.22,e+n*.86),i.quadraticCurveTo(t-n*.6,e+n*.62,t-n*.9,e-n*.2),i.quadraticCurveTo(t-n*1.1,e-n*.72,t-n*.62,e-n*.86),i.closePath(),i.lineWidth=2.6,i.lineJoin="round",i.strokeStyle="#fff",i.stroke(),i.fillStyle="#1f4f9e",i.fill(),i.font="700 "+(n*(s.length>2?.86:1.06)).toFixed(1)+"px Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",i.fillText(s,t,e-n*.12)}function Rm(i,t,e,n,s,r,o,a){let h={},u=new Ce,m=[],f=.35,p=I=>{u.set(I),u.r+u.g+u.b<1.1&&u.offsetHSL(0,0,.18)},g=(I,R)=>{let F=Math.floor(I[0][0]/600)+","+Math.floor(I[0][1]/600),L=h[F]||(h[F]={P:[],C:[],A:[],S:[],B:[]}),N=I[0][2]===void 0&&I.some(P=>a(P[0],P[1]))?0:1;for(let P of[0,1,2,0,2,3]){let O=I[P];L.P.push(O[0],(O[2]===void 0?o(O[0],O[1]):O[2])+f,-O[1]),L.C.push(u.r,u.g,u.b),L.A.push(R),L.S.push(N),L.B.push(O[2]===void 0?0:-Math.max(.01,O[2]))}},y=(I,R,F,L,N,P,O)=>{let V=hr(I,R),B=hr(I,F);for(let q=1;q<I.length;q++){if(N&&I[q][2]%(N+P)>N)continue;let K=O?[O[q-1],O[q]]:[void 0,void 0];g([[V[q-1][0],V[q-1][1],K[0]],[B[q-1][0],B[q-1][1],K[0]],[B[q][0],B[q][1],K[1]],[V[q][0],V[q][1],K[1]]],L)}},x=(I,R,F,L,N,P)=>m.push({n:I,sub:R,c:F,ink:L,p:zi(N,24).map(O=>[O[0],O[1],P===void 0?o(O[0],O[1]):P])});for(let I of t){if(I.k>1)continue;let R=zi(I.p,9),F=I.h;u.set(da[I.k]),y(R,-F,F,.34),y(R,F-1.5,F+.5,.96),y(R,-F-.5,-F+1.5,.96),I.n&&x(I.n,I.no?"\u56FD\u9053"+I.no+"\u53F7":"",da[I.k],I.k?"#2b2000":"#fff",I.p)}let v=(I,R,F)=>{p(R),y(I,-4.4,4.4,.45,0,0,F),y(I,3.2,4.9,1,0,0,F),y(I,-4.9,-3.2,1,0,0,F)};v(zi(e,9),"#004098"),x("\u6771\u6B66\u6771\u4E0A\u7DDA","","#004098","#fff",e);for(let I of r)v(zi(I,9),"#00ac9b"),x("JR\u57FC\u4EAC\u7DDA","","#00907f","#fff",I);{let I=n.p.map((F,L)=>[F[0],F[1],L*8]),R=n.p.map(F=>F[2]+.05);v(I,"#0079c2",R),x("\u90FD\u55B6\u4E09\u7530\u7DDA","\u9AD8\u67B6","#0079c2","#fff",n.p,9),m[m.length-1].mt=!0}for(let I of s){let R=zi(I.p,7.67);p(I.c),y(hr(R,I.off),-2.1,2.1,1,15,8),(I.off<=0||!s.some(F=>F!==I&&F.off<0&&ha(F.p[F.p.length>>1],I.p)<60))&&x(I.off<0?"\u6709\u697D\u753A\u7DDA\u30FB\u526F\u90FD\u5FC3\u7DDA":I.n,"\u5730\u4E0B",I.c,"#fff",I.p)}let M={value:0},T=(I,R)=>new nn({uniforms:{uO:M,uK:{value:I},uS:{value:R===Js?1:0},uG:ge.uG,uD:ge.uD},transparent:!0,depthWrite:!1,depthFunc:R,side:pn,vertexShader:mi+"attribute vec3 c; attribute float a; attribute float s; attribute float b; uniform float uS; varying vec3 vC; varying float vA; varying float vD; void main(){ vC=c; vA=a*mix(1.,s,uS); vec3 w=position; w.y+=b<0.?gd(vec3(w.xz,b)):b>.5?0.:gh(w.xz); vec4 p=viewMatrix*vec4(w,1.); vD=length(p.xyz); gl_Position=projectionMatrix*p; gl_Position.z+=projectionMatrix[3][2]*.05; }",fragmentShader:"uniform float uO; uniform float uK; varying vec3 vC; varying float vA; varying float vD; void main(){ gl_FragColor=vec4(vC, vA*uO*uK*(1.-smoothstep(560.,1050.,vD))); }"}),S=T(.24,Js),D=T(1,Is),A=[];for(let I in h){let R=new Ye,F=h[I];R.setAttribute("position",new Ee(new Float32Array(F.P),3)),R.setAttribute("c",new Ee(new Float32Array(F.C),3)),R.setAttribute("a",new Ee(new Float32Array(F.A),1)),R.setAttribute("s",new Ee(new Float32Array(F.S),1)),R.setAttribute("b",new Ee(new Float32Array(F.B),1)),R.computeBoundingSphere(),R.boundingSphere.radius+=50;for(let[L,N]of[[S,2.4],[D,2.6]]){let P=new me(R,L);P.renderOrder=N,P.matrixAutoUpdate=!1,P.visible=!1,i.add(P),A.push(P)}}let _=new Map;function b(I,R,F,L,N){let P=_.get(I);P&&(i.remove(P),A.splice(A.indexOf(P),1),P.geometry.dispose()),u.set(da[N]);let O=[],V=[],B=[],q=R.length;for(let[W,Q,mt]of[[-L,L,.34],[L-2,L,.96],[-L,-L+2,.96]]){let it=hr(R,W),dt=hr(R,Q);for(let z=1;z<q;z++)for(let[c,et]of[[it,z-1],[dt,z-1],[dt,z],[it,z-1],[dt,z],[it,z]])O.push(c[et][0],F[et]+f,-c[et][1]),V.push(u.r,u.g,u.b),B.push(mt)}let K=new Ye;K.setAttribute("position",new Ee(new Float32Array(O),3)),K.setAttribute("c",new Ee(new Float32Array(V),3)),K.setAttribute("a",new Ee(new Float32Array(B),1)),K.setAttribute("s",new Ee(new Float32Array(B.length).fill(1),1)),K.setAttribute("b",new Ee(new Float32Array(B.length).fill(1),1)),K.computeBoundingSphere();let k=new me(K,D);k.renderOrder=2.7,k.matrixAutoUpdate=!1,k.visible=!1,i.add(k),A.push(k),_.set(I,k)}return{names:m,bridge:b,set(I){M.value=I},get:()=>M.value,show(I,R){for(let F of A){let L=F.geometry.boundingSphere;F.visible=M.value>.01&&Math.hypot(L.center.x-I,-L.center.z-R)<L.radius+1100}}}}var df=null;try{df=window.parent!==window?window.parent.__itb3d:null}catch{df=null}var ln=window.__d3||df||{},Pm=ln.url||(i=>"3d/"+i);Ne.enabled=!1;var Xt=i=>document.querySelector(i),pf=i=>{let t=Xt("#load");t.hidden=!1,t.querySelector("p").textContent=i,t.classList.add("ng")},ay=()=>{ln.close?ln.close(null):history.back()};Xt("#lx").addEventListener("click",ay);fetch(Pm("base.json")).then(i=>{if(!i.ok)throw new Error("base "+i.status);return i.json()}).then(ly).catch(i=>{console.error(i),pf("3D\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u306E\u72B6\u614B\u3092\u78BA\u304B\u3081\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")});function ly(i){let t=ln.touch!==void 0?ln.touch:matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches;document.documentElement.classList.toggle("touch",t);let e;try{e=new zc({canvas:Xt("#gl"),antialias:!0,stencil:!0,powerPreference:"high-performance"})}catch(d){throw pf("\u304A\u4F7F\u3044\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u30013D\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3002"),d}e.outputColorSpace=$s,e.autoClear=!0;let n=Math.min(window.devicePixelRatio||1,2),s=n,r=new js,o=new Zn(60,1,.5,4200);function a(){let d=ln.inset&&ln.inset();d&&["t","rr","b","l"].forEach((w,G)=>document.documentElement.style.setProperty("--"+w,"max(env(safe-area-inset-"+["top","right","bottom","left"][G]+", 0px), "+(d[G]||0)+"px)"))}function l(){a();let d=innerWidth,w=innerHeight;document.documentElement.classList.toggle("sm",d<900||w<480),e.setPixelRatio(s),e.setSize(d,w,!1),o.aspect=d/w,o.fov=d<w?72:56,o.updateProjectionMatrix()}let h=!1;addEventListener("resize",()=>{h=!0}),l();let u=new me(new $i(500,24,12),am);u.frustumCulled=!1,u.renderOrder=-20,r.add(u);let m=i.main.map((d,w)=>{let G=Bi(d,7);return{n:d[0],no:d[1],k:d[2],f:d[3]/10,h:d[4]/10,md:d[6],lanes:d[5],p:G,bb:Zc(G),L:ss(G),un:i.un.filter(Y=>Y[0]===w).map(Y=>[Y[1],Y[2]])}}),f=mm(r,(i.fl||[]).map(d=>[d[0],Bi(d,1).map(w=>[w[0]*10,w[1]*10])]),m.map((d,w)=>[d.f,d.p,(i.gs||[]).filter(G=>G[0]===w).map(G=>[G[1],G[2]])]),[Bi(i.tj,0),i.rs||[]],d=>{let w=f.G(c.x,c.y);d();let G=f.G(c.x,c.y)-w;o.position.y+=G,wn.y+=G,ye&&(ye[0].y+=G,ye[1].y+=G),x.lift(),A.lift(f);for(let Y of L.values())Y.forEach(N)}),p=Bi(i.tj,0),g=m.findIndex(d=>d.n==="\u5C71\u624B\u901A\u308A"),y=bm(m[g].p,p),x=wm(r,i,f,p,d=>{d.rd!==void 0&&I.bridge(d,d.p,d.hs,d.p[0][3]-.6,m[d.rd].k)}),v=uf(p,x.rz),M=uf(x.MT.p.map(d=>[d[0],d[1]]),x.mz),T=x.segs.slice(),S=Am(r,y,x,T),D=Tm(T),A=Em(r,i.x,v),_=A.C;{let d=0,w=0;i.wp=[];for(let G=0;G<i.ward.length;G+=2)d+=i.ward[G],w+=i.ward[G+1],i.wp.push([d,w])}let b=(d,w)=>y.in(d,w)?y.z(y.uv(d,w)[0]):0,I=Rm(r,m,p,x.MT,i.ug.map(d=>({n:d[0],c:d[1],off:d[2],p:Bi(d,3)})),i.se.map(d=>Bi(d,0)),b,x.over),R=!0,F=i.lm,L=new Map,N=d=>{d.position.y=f.B(d.rf[0],d.rf[1]),d.updateMatrix()},P=Mm(r,d=>Pm("w/"+d+".json"),i,m.map(d=>({p:d.p,f:d.f,h:d.h,n:d.lanes,md:d.md,un:d.un})),[p],{m:g,s:y.s,R:y.R},{tree:um(),pole:fm()},f,(d,w)=>{if(!w){for(let Y of L.get(d.k)||[])r.remove(Y),Y.geometry.dispose();L.delete(d.k);return}let G=[];for(let[,Y,H,J]of d.ed||[]){let ct=[],ft=H.length,st=0;for(let Mt=0;Mt<ft;Mt++){let _t=H[(Mt+1)%ft];st+=H[Mt][0]*_t[1]-_t[0]*H[Mt][1]}let St=st>0?1:-1;for(let Mt=0;Mt<ft;Mt++){let _t=H[Mt],Vt=H[(Mt+1)%ft],Zt=Math.hypot(Vt[0]-_t[0],Vt[1]-_t[1])||1,se=-(Vt[1]-_t[1])/Zt*St*1.5,Ut=(Vt[0]-_t[0])/Zt*St*1.5,$t=(Vt[0]-_t[0])/Zt*.3,te=(Vt[1]-_t[1])/Zt*.3,ne=[[_t[0]-$t,_t[1]-te],[Vt[0]+$t,Vt[1]+te],[Vt[0]+$t+se,Vt[1]+te+Ut],[_t[0]-$t+se,_t[1]-te+Ut]].map(Pe=>[Pe[0],Y,-Pe[1]]);ct.push(...ne[0],...ne[1],...ne[2],...ne[0],...ne[2],...ne[3])}let pt=new Ye;pt.setAttribute("position",new Ee(new Float32Array(ct),3));let Z=new me(pt,O);Z.rf=J,N(Z),Z.matrixAutoUpdate=!1,Z.renderOrder=2,r.add(Z),G.push(Z)}G.length&&L.set(d.k,G)}),O=new Di({color:16763176,side:2}),V=ym(r,P,f,x.over,t),B=i.wp;function q(d,w){let G=!1,Y=1e9,H=0,J=0;for(let ct=0,ft=B.length-1;ct<B.length;ft=ct++){let st=B[ct],St=B[ft];st[1]>w!=St[1]>w&&d<(St[0]-st[0])*(w-st[1])/(St[1]-st[1])+st[0]&&(G=!G);let pt=St[0]-st[0],Z=St[1]-st[1],Mt=Wt(((d-st[0])*pt+(w-st[1])*Z)/(pt*pt+Z*Z||1),0,1),_t=st[0]+pt*Mt,Vt=st[1]+Z*Mt,Zt=Math.hypot(d-_t,w-Vt);Zt<Y&&(Y=Zt,H=_t,J=Vt)}return G||Y<=200?null:[H+(d-H)/Y*199.5,J+(w-J)/Y*199.5]}let K=[0,0,0,0,0];function k(d,w,G,Y){let H=(J,ct)=>{K[0]=J[ct],K[1]=J[ct+1],K[2]=J[ct+2],K[3]=J[ct+3],K[4]=J[ct+4],Y(K)};P.segsAt(d-G,w-G,d+G,w+G,H),D(d-G,w-G,d+G,w+G,H)}function W(d,w,G,Y){let H=G-d,J=Y-w,ct=Math.hypot(H,J)||1,ft=Math.max(1,Math.ceil(ct/20)),st=1,St=(pt,Z)=>{let Mt=pt[Z+4];if(Mt&&(c.lv||Mt===2||Mt===4))return;let _t=pt[Z+2]-pt[Z],Vt=pt[Z+3]-pt[Z+1],Zt=H*Vt-J*_t;if(Math.abs(Zt)<1e-9)return;let se=((pt[Z]-d)*Vt-(pt[Z+1]-w)*_t)/Zt,Ut=((pt[Z]-d)*J-(pt[Z+1]-w)*H)/Zt;se>0&&se<st&&Ut>=0&&Ut<=1&&(st=se)};for(let pt=0;pt<ft;pt++){let Z=d+H*pt/ft,Mt=w+J*pt/ft,_t=d+H*(pt+1)/ft,Vt=w+J*(pt+1)/ft,Zt=[Math.min(Z,_t)-.1,Math.min(Mt,Vt)-.1,Math.max(Z,_t)+.1,Math.max(Mt,Vt)+.1];if(P.segsAt(Zt[0],Zt[1],Zt[2],Zt[3],St),D(Zt[0],Zt[1],Zt[2],Zt[3],St),st<(pt+1)/ft)break}return st}function Q(d,w,G){let Y=f.G(d,w),H=Math.max(Y,P.roofA(d,w)),J=x.find(d,w);if(J)for(let ct of J){let ft=Y+ct[0]+(ct[2]-Math.abs(ct[1])<.9&&!J.some(st=>st!==ct&&Math.abs(st[0]-ct[0])<1.5&&st[2]-Math.abs(st[1])>=.9)?x.D[ct[3]].y||x.D[ct[3]].sp?1.05:1.25:.02);ft>H&&G>ft-3&&(H=ft)}if(H<Y+7&&y.in(d,w)){let ct=Y+y.z(y.uv(d,w)[0]);G>ct-2&&(H=Math.max(H,ct))}return H}let mt=(d,w,G)=>{let Y=f.G(d,w);return Q(d,w,Y+G)-Y};function it(d,w,G,Y=1e9){let H=Q(d,w,Y);for(let J=0;J<8;J++)H=Math.max(H,Q(d+Math.cos(J*di/8)*G,w+Math.sin(J*di/8)*G,Y));return H}let dt=(d,w,G,Y=999)=>{let H=f.G(d,w);return it(d,w,G,H+Y)-H};function z(d,w,G,Y){let H=-1e9;for(let J=0;J<9;J++){let ct=J?d+Math.cos(J*di/8)*G:d,ft=J?w+Math.sin(J*di/8)*G:w,st=Q(ct,ft,Y);st>f.G(ct,ft)+.3&&(H=Math.max(H,st))}return H}let c={x:0,y:0,a:0,v:0,s:0,h:70,vh:0,w:0,hit:0,auto:0,g:0,rot:1,mode:0,roof:!1,st:0,lv:0,z:0,pz:0,rl:0,inn:!1,tm:9},et=()=>f.G(c.x,c.y)+c.h,lt=.42,ut=new Nn,nt=new Nn;ut.add(nt),ut.scale.setScalar(lt),r.add(ut);let bt=new Nn,Lt=[];bt.rotation.order="YZX",bt.visible=!1,r.add(bt);function Pt(d){if(Math.abs(c.x-y.c[0])>40||Math.abs(c.y-y.c[1])>y.R+8){c.lv=c.z=0,c.inn=!1;return}let w=y.uv(c.x,c.y),G=Math.abs(w[1])<y.W&&Math.abs(w[0]-y.s)<y.R;G?(d||!c.inn)&&(c.lv=d||Math.abs(w[0]-y.s-y.k*w[1])>y.SP?1:0):c.lv=0,c.inn=G,c.z=c.lv?y.z(w[0]):0}function kt(d,w){let G=Math.cos(c.a),Y=Math.sin(c.a),H=(w(c.x+G*1.25,c.y+Y*1.25)-w(c.x-G*1.25,c.y-Y*1.25))/2.5,J=(w(c.x-Y*.72,c.y+G*.72)-w(c.x+Y*.72,c.y-G*.72))/1.44,ct=d?1-Math.exp(-d*13):1;c.pz+=(Wt(Math.atan(Math.abs(H)>1.2?0:H),-.6,.6)-c.pz)*ct,c.rl+=(Wt(Math.atan(Math.abs(J)>1.2?0:J),-.5,.5)-c.rl)*ct}let re=(d,w)=>c.lv?y.z(y.uv(d,w)[0]):0,ve=(d,w)=>f.G(d,w)+re(d,w);(function(){let d="#d9482b",w="#23282c",G="#2f3d47",Y=[],H=(st,St,pt,Z,Mt)=>{let _t=new Ye,Vt=[],Zt=st.length,se=(Ut,$t)=>{let te=st[Ut%Zt];return[te[0],te[1],$t*(te[2]===void 0?St:te[2])]};for(let Ut=0;Ut<Zt;Ut++){let $t=se(Ut,1),te=se(Ut+1,1),ne=se(Ut+1,-1),Pe=se(Ut,-1);Vt.push(...$t,...Pe,...ne,...$t,...ne,...te)}for(let Ut of[1,-1])for(let $t=1;$t+1<Zt;$t++){let te=[se(0,Ut),se($t,Ut),se($t+1,Ut)];Ut<0&&te.reverse(),Vt.push(...te[0],...te[1],...te[2])}return _t.setAttribute("position",new Ee(new Float32Array(Vt),3)),_t.computeVertexNormals(),we(Object.assign(_t),Z,Mt)};Y.push(H([[1.86,.3,.74],[1.92,.52,.8],[1.84,.8,.8],[.98,.95,.8],[-1.62,.98,.8],[-1.8,.9,.8],[-1.86,.52,.8],[-1.8,.3,.76]],.8,.8,d)),Y.push(H([[1.02,.94,.74],[.36,1.46,.62],[-1.3,1.5,.62],[-1.66,.96,.74]],.7,.6,G)),Y.push(H([[.34,1.45,.64],[.26,1.545,.6],[-1.22,1.58,.6],[-1.36,1.49,.64]],.6,.6,"#f4f1ea"));for(let st of[1,-1])Y.push(we(new Be(.07,.52,.05).rotateZ(-.05).translate(-.42,1.2,st*.7).rotateX(0),"#f4f1ea")),Y.push(we(new Be(.13,.12,.16).translate(.74,1.02,st*.86),d));Y.push(we(new Be(3.3,.12,1.5).translate(0,.27,0),w)),Y.push(we(new Be(.06,.16,.9).translate(1.9,.47,0),w));for(let st of[1,-1])Y.push(we(new Be(.1,.15,.34).translate(1.86,.68,st*.56),"#fff6dc",1)),Y.push(we(new Be(.08,.2,.28).translate(-1.83,.76,st*.6),"#e01b1b",2));Y.push(we(new Be(.03,.17,.34).translate(-1.87,.52,0),"#f3c72f")),Y.push(we(new Be(.03,.17,.34).translate(1.935,.34,0),"#f3c72f"));let J=Kn({defines:{CAR:1}}),ct=new me(wi(Y),J);bt.add(ct);let ft=wi([we(new Cn(.31,.31,.21,16).rotateX(Math.PI/2),"#1d1f21"),we(new Cn(.18,.18,.22,10).rotateX(Math.PI/2),"#c9ced1"),we(new Be(.05,.3,.225),"#8a9094")]);for(let[st,St]of[[1.2,.72],[1.2,-.72],[-1.18,.72],[-1.18,-.72]]){let pt=new Nn,Z=new me(ft,J);pt.position.set(st,.31,St),pt.add(Z),bt.add(pt),Lt.push([pt,Z,st>0])}})();let ie=new Nn,ce=new Nn,fe=new Di({color:1778214,transparent:!0,opacity:.16,depthWrite:!1,side:2});(function(){let d="#d9482b",w="#f4f1ea",G="#2a3034",Y="#31434f",H=[],J=(pt,Z,Mt,_t,Vt,Zt,se,Ut)=>H.push(we(new $i(1,18,12).scale(_t,Vt,Zt).translate(pt,Z,Mt),se,Ut)),ct=(pt,Z,Mt,_t,Vt,Zt,se,Ut)=>H.push(we(new Be(_t,Vt,Zt).translate(pt,Z,Mt),se,Ut));J(.3,1.55,0,2.35,1.02,1,d),J(.1,1.2,0,2.2,.72,.98,w),J(1.35,1.72,0,1.32,.8,.9,Y),J(-.6,2.35,0,1.25,.42,.56,d),H.push(we(new Cn(.17,.4,4.6,12).rotateZ(Math.PI/2).translate(-4.1,1.9,0),d)),H.push(we(new Cn(.182,.215,.6,12).rotateZ(Math.PI/2).translate(-5.4,1.9,0),w));{let pt=new er;pt.moveTo(-6,1.75),pt.lineTo(-6.75,3.15),pt.lineTo(-7.2,3.15),pt.lineTo(-6.75,1.75),pt.lineTo(-6.95,1.05),pt.lineTo(-6.6,1.05),pt.closePath();for(let Z of[-.05,.05]){let Mt=new Hr(pt).translate(0,0,Z);H.push(we(Mt,d))}}ct(-5.3,1.95,0,.55,.06,1.9,w),ct(-.35,2.75,0,.16,.5,.16,G);for(let pt of[.95,-.95])ct(.2,.06,pt,3.9,.09,.09,G),ct(2.25,.16,pt,.42,.09,.09,G),ct(1.1,.42,pt*.85,.09,.75,.09,G),ct(-.8,.42,pt*.85,.09,.75,.09,G),ct(-.05,1.62,pt*1.02,.95,.62,.05,Y);J(-7.05,3.1,0,.1,.1,.1,"#e01b1b",1),J(.6,.55,0,.12,.12,.12,"#fff6dc",1);let ft=Kn({defines:{CAR:1}});nt.add(new me(wi(H),ft));let st=[];for(let pt=0;pt<3;pt++)st.push(we(new Be(4.9,.045,.27).translate(2.55,0,0).rotateY(pt*di/3),"#33393d"));st.push(we(new Cn(.2,.24,.2,10),G)),ie.add(new me(wi(st),ft));let St=new me(new Us(5,40).rotateX(-Math.PI/2),fe);St.renderOrder=6,ie.add(St),ie.position.set(-.35,3.02,0),nt.add(ie),ce.add(new me(wi([we(new Be(1.5,.12,.03),"#33393d"),we(new Be(.12,1.5,.03),"#33393d")]),ft)),ce.position.set(-6.85,2.45,.17),nt.add(ce),nt.position.y=-.02})();for(let d of[ut,bt])d.traverse(w=>{w.isMesh&&!w.material.transparent&&(w.material.transparent=!0,w.renderOrder=3)});let de=new me(new Us(1,28).rotateX(-Math.PI/2),new Di({color:660496,transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));de.renderOrder=4,r.add(de);let Le=(d,w)=>i.s.filter(G=>G[1].some(Y=>Y[0]===w)).map(G=>{let Y=G[1].find(J=>J[0]===w),H=d.near(Y[1],Y[2],!0);return G[0]==="\u5927\u5C71"?_[0].s-112:H[1]<60?H[0]:null}).filter(G=>G!==null),he=ff(r,v,{nc:10,c:"#3f7f8c",st:Le(v,0),n:5}),j=ff(r,M,{nc:8,c:"#0079c2",st:Le(M,1),n:2}),Ve=(d,w)=>v.near(d,w),Te=d=>{let w=d.near(c.x,c.y);return w[1]<4.4&&Math.abs(et()-d.z(w[0]))<3.2?w[0]:null},Fe=()=>c.lv?null:Te(v),It=()=>Te(M);function Ke(d){he.run(d,c,Fe),j.run(d,c,It)}function ue(d,w){A.run(d,w,c,he)}let Jt={f:0,s:0,u:0},U={},E=400,ot=.35;function Et(d){let w=x.D[d[3]].n[d[4]],G=Math.atan2(w[1],w[0]),Y=Wt(d[1],-(d[2]-2.6),d[2]-2.6)-d[1],H=Math.cos(G-c.a)<0?Math.PI:0;return{x:c.x-w[1]*Y,y:c.y+w[0]*Y,a:G+H,ok:!0}}function yt(d,w,G){let Y=x.find(d,w),H=null;if(Y)for(let J of Y)Math.abs(J[0]-G)<1.6&&(!H||J[2]-Math.abs(J[1])>H[2]-Math.abs(H[1]))&&(H=J);return H}let wt=null,Ft=d=>{let w=Wt(d,0,1);return w*w*(3-2*w)};function xt(d){if(!wt){let H=f.G(c.x,c.y),J=H+c.h,ct=P.hAt(c.x,c.y),ft=x.find(c.x,c.y),st=ft?ft.filter(se=>se[0]>ct&&se[0]<c.h+1).sort((se,Ut)=>Ut[0]-se[0])[0]:null,St=st&&yt(c.x,c.y,st[0]),pt=St?Et(St):ki(c.x,c.y,c.a,ct>.5?150:25),Z=pt.ok?pt:c,Mt=Math.hypot(Z.x-c.x,Z.y-c.y),_t=-1e9;for(let se=0;se<=12;se++)_t=Math.max(_t,P.roofA(c.x+(Z.x-c.x)*se/12,c.y+(Z.y-c.y)*se/12));let Vt=x.span(Z.x,Z.y),Zt=Vt?Vt[0]:f.G(Z.x,Z.y)+(y.in(Z.x,Z.y)?y.z(y.uv(Z.x,Z.y)[0]):0);wt={x0:c.x,y0:c.y,a0:c.a,A0:J,x:Z.x,y:Z.y,a:Math.atan2(Math.sin(Z.a-c.a),Math.cos(Z.a-c.a)),A1:St?Q(Z.x,Z.y,H+St[0]+1.5):pt.ok?Zt:Q(c.x,c.y,J),m:!St&&Mt>2&&_t>H+.5?Math.min(J,_t+2):null,k:0,T:Wt(.5+(c.h-c.g)*.0022+Mt*.004,.55,1.2)}}wt.k+=d/wt.T;let w=wt.k,G=Ft(w/(wt.m===null?.8:.6));c.x=wt.x0+(wt.x-wt.x0)*G,c.y=wt.y0+(wt.y-wt.y0)*G,c.a=wt.a0+wt.a*G,c.v*=Math.exp(-d*8),c.s*=Math.exp(-d*8),c.vh=0,c.w=0;let Y=wt.m===null?wt.A0+(wt.A1-wt.A0)*Ft(w):w<.5?wt.A0+(wt.m-wt.A0)*Ft(w/.5):wt.m+(wt.A1-wt.m)*Ft((w-.5)/.5);c.h=Math.max(0,Y-f.G(c.x,c.y)),w>=1&&(c.h=Math.max(0,wt.A1-f.G(c.x,c.y)),wt=null,Ht())}function vt(d){c.tm+=d,c.mode?Ct(d):Ot(d)}function Ot(d){let w=Pe=>U[Pe]?1:0,G=Wt(Jt.f+w("up")-w("dn"),-1,1),Y=Wt(Jt.s+w("rt")-w("lf"),-1,1),H=w("sr")-w("sl"),J=Wt(Jt.u+w("hi")-w("lo"),-1,1);c.g=dt(c.x,c.y,ot,c.h);let ct=c.h-c.g;if((J<0&&c.auto!==1||J>0&&c.auto!==2)&&(c.auto=0),c.auto===1){xt(d);return}wt=null,c.auto===2&&(J=Wt((c.up-c.h)/9,.2,1),c.h>c.up-.6&&(c.auto=0));let ft=Wt(ct/3,.15,1),st=(30+Math.min(c.h,300)*.22)*ft,St=(Pe,hn,Bn,un)=>Pe+Wt(hn-Pe,-un*d,Bn*d),pt=G>0?G*st:G*13*ft,Z=H*13*ft,Mt=c.v>0&&G<=0&&G<0?30:13;c.v=St(c.v,pt,c.v<0?18:14,Mt),c.s=St(c.s,Z,12,12),c.w+=(-Y*1.25/(1+Math.abs(c.v)*.012)-c.w)*Math.min(1,d*4.5),c.a+=c.w*d;{let Pe=J>0?J*(16+Math.min(c.h,200)*.05):J*(14+ct*1.7);c.vh=St(c.vh,Pe,c.vh<0?160:34,120),c.h=c.vh<0?Math.max(c.g,c.h+c.vh*d):c.h+c.vh*d}if(c.h>E&&(c.h=E,c.vh=0),c.vh<=0&&c.h-c.g<.12&&c.auto!==2&&J<0){Ht();return}c.h<=c.g&&(c.h=Math.min(c.g,c.h+Math.max(0,-c.vh)*d+15*d),c.vh=Math.max(0,c.vh));let _t=Math.cos(c.a),Vt=Math.sin(c.a),Zt=(_t*c.v+Vt*c.s)*d,se=(Vt*c.v-_t*c.s)*d,Ut=et(),$t=Math.min(c.h,2),te=(Pe,hn)=>z(Pe,hn,ot,Ut)<=Ut+.25;if(te(c.x+Zt,c.y+se))c.x+=Zt,c.y+=se;else{let Pe=Math.hypot(c.v,c.s);Pe>5&&(c.hit=Math.min(1,Pe/22)),te(c.x+Zt,c.y)?c.x+=Zt:te(c.x,c.y+se)&&(c.y+=se);let hn=Math.exp(-d*7);c.v*=hn,c.s*=hn,c.wall=performance.now()}c.h=Math.max($t,Ut-f.G(c.x,c.y));let ne=q(c.x,c.y);ne&&(c.x=ne[0],c.y=ne[1],c.h=Math.max($t,Ut-f.G(c.x,c.y)),c.v*=1-3*d,c.s*=1-3*d,c.edge=!0)}let ee=.45,X=[1.12,0,-1.12];function gt(d,w,G){if(d[4]===2&&!c.lv||d[4]===3&&c.lv)return;let Y=c.x+Math.cos(c.a)*X[w],H=c.y+Math.sin(c.a)*X[w],J=d[2]-d[0],ct=d[3]-d[1],ft=Wt(((Y-d[0])*J+(H-d[1])*ct)/(J*J+ct*ct||1),0,1),st=Y-(d[0]+J*ft),St=H-(d[1]+ct*ft),pt=Math.hypot(st,St);pt<ee&&pt>1e-4&&G(st/pt,St/pt,ee-pt,w)}let Tt=d=>d[4]===2&&!c.lv||d[4]===3&&c.lv;function Rt(d,w){let G=!1,Y=Math.hypot(w[0]-d[0],w[1]-d[1])/2+.1;return k((d[0]+w[0])/2,(d[1]+w[1])/2,Y,H=>{if(G||Tt(H))return;let J=(st,St,pt,Z)=>(St[0]-st[0])*(Z-st[1])-(St[1]-st[1])*(pt-st[0]),ct=[H[0],H[1]],ft=[H[2],H[3]];J(d,w,H[0],H[1])*J(d,w,H[2],H[3])<0&&J(ct,ft,d[0],d[1])*J(ct,ft,w[0],w[1])<0&&(G=!0)}),G}let zt=(d,w,G)=>[1.12,0,-1.12].map(Y=>[d+Math.cos(G)*Y,w+Math.sin(G)*Y]),Gt=(d,w)=>P.inB(d,w);function xe(){let d=(H,J)=>{let ct=J[2]-J[0],ft=J[3]-J[1],st=Wt(((H[0]-J[0])*ct+(H[1]-J[1])*ft)/(ct*ct+ft*ft||1),0,1);return Math.hypot(H[0]-J[0]-ct*st,H[1]-J[1]-ft*st)},w=(H,J,ct)=>{let ft=zt(H,J,ct);if(Rt(ft[0],ft[2]))return!1;let st=9;return k(H,J,3.2,St=>{Tt(St)||(st=Math.min(st,d(ft[0],St),d(ft[1],St),d(ft[2],St),d([St[0],St[1]],[...ft[0],...ft[2]]),d([St[2],St[3]],[...ft[0],...ft[2]])))}),st>.8},G=Gt(c.x,c.y);if(!G&&w(c.x,c.y,c.a))return;for(let H=0;H<13;H+=.7)for(let J=0;J<(H?18:1);J++){let ct=c.x+Math.cos(J*di/18)*H,ft=c.y+Math.sin(J*di/18)*H;if(!(G?Gt(ct,ft):H&&Rt([c.x,c.y],[ct,ft]))){for(let st of[0,1,-1,2,-2,3,-3,4])if(w(ct,ft,c.a+st*Math.PI/8)){c.x=ct,c.y=ft,c.a+=st*Math.PI/8;return}}}let Y=ki(c.x,c.y,c.a);c.x=Y.x,c.y=Y.y,c.a=Y.a}function Ct(d){if((U.hi||Jt.u>0)&&c.tm>.5){Ae();return}let w=Math.max(Jt.f,U.up?1:0,0),G=Math.max(-Jt.f,U.dn?1:0,0),Y=Wt(Jt.s+(U.rt?1:0)-(U.lf?1:0),-1,1);c.st+=(Y-c.st)*Math.min(1,d*(Math.abs(Y)<.05?9:6));let H=0,J=c.v;w&&(H+=J<-.2?9*w:5.2*w*(1-Math.pow(Math.max(0,J)/17,2))),G&&(H-=J>.25?10.5*G:3*G*(J>-4.4?1:0));let ct=(w||G&&J<.25?.25:1.15)+.006*J*J,ft=J+H*d;c.v=Math.abs(ft)<ct*d&&!w&&!G?0:ft-Math.sign(ft)*ct*d;let st=.6/(1+Math.pow(Math.abs(c.v)/8.2,2)*.95),St=c.st*st,pt=c.x,Z=c.y,Mt=c.a;if(c.a-=c.v*Math.tan(St)/2.45*d,c.x+=Math.cos(c.a)*c.v*d,c.y+=Math.sin(c.a)*c.v*d,c.roof){let Ut=f.G(pt,Z)+c.h,$t=Math.cos(c.a),te=Math.sin(c.a),ne=(un,qn)=>{let Ts=Q(un,qn,Ut);return Ts>Ut+.6&&Ts>f.G(un,qn)+.3},Pe=(un,qn)=>ne(un+$t*1.5,qn+te*1.5)||ne(un-$t*1.5,qn-te*1.5)||ne(un,qn);Pe(c.x,c.y)&&!Pe(pt,Z)&&(Pe(c.x,Z)?Pe(pt,c.y)?(c.x=pt,c.y=Z):c.x=pt:c.y=Z,Math.abs(c.v)>4&&(c.hit=.4),c.v*=Math.exp(-d*9));let hn=f.G(c.x,c.y),Bn=Q(c.x,c.y,Ut);if(c.g=Bn-hn,Ut>Bn+(c.vh<-.5?.02:.3)?(c.vh-=16*d,Ut=Math.max(Bn,Ut+c.vh*d)):(c.vh<-5&&(c.hit=Math.min(1,-c.vh/20)),Ut=Bn,c.vh=0),c.h=Ut-hn,Ut===Bn&&c.g<7&&(c.g<.1||y.in(c.x,c.y))&&!x.span(c.x,c.y)&&(c.roof=!1,Pt(!0),c.h=c.z,xe(),Pt(!0),c.h=c.z),q(c.x,c.y)){let un=q(pt,Z);c.x=un?un[0]:pt,c.y=un?un[1]:Z,c.v=0,c.edge=!0}if(c.roof){let un=f.G(c.x,c.y)+c.h+.4;c.v-=9.8*Math.sin(c.pz)*d*.35,kt(d,(qn,Ts)=>Q(qn,Ts,un))}return}{let Ut=x.span(c.x,c.y);if(Ut&&Math.abs(Ut[0]-ve(pt,Z))<1.3){c.roof=!0,c.vh=0,c.h=c.g=Ut[0]-f.G(c.x,c.y);return}}c.v-=9.8*Math.sin(c.pz)*d*.35,Pt(),c.h=c.g=c.z,kt(d,ve);let _t=0,Vt=Math.cos(c.a),Zt=Math.sin(c.a),se=(Ut,$t,te,ne)=>{c.x+=Ut*te,c.y+=$t*te;let Pe=Vt*$t-Zt*Ut;ne!==1&&(c.a+=Wt(Pe*te*(ne===0?1:-1)*.55,-.05,.05));let hn=-(Ut*Vt+$t*Zt)*Math.sign(c.v||1);hn>.15?(_t=Math.max(_t,hn*Math.abs(c.v)),c.v*=1-Wt(hn*hn*1.15,0,.96)):c.v*=1-.5*d};for(let Ut=0;Ut<2;Ut++)for(let $t=0;$t<3;$t++)k(c.x,c.y,3.2,te=>gt(te,$t,se));if(Ve(c.x,c.y)[1]>5)for(let Ut of _)Ut.d>.6&&Math.abs(Ut.q[0]-c.x)+Math.abs(Ut.q[1]-c.y)<30&&Ut.arms.forEach($t=>{for(let te=0;te<3;te++)gt($t.seg,te,se)});for(let Ut of he.list){if(!Ut.m.visible||c.lv)continue;let $t=Ve(c.x,c.y);if($t[1]>5||Math.abs(et()-v.z($t[0]))>3.2)continue;let te=(Ut.s-$t[0])*Ut.dir;if(te>-1.5&&te<he.LEN+1.5){let ne=v.at($t[0]),Pe=1.9*Ut.dir,hn=ne[0]-ne[3]*Pe,Bn=ne[1]+ne[2]*Pe,un=(c.x-hn)*-ne[3]+(c.y-Bn)*ne[2];if(Math.abs(un)<3){let qn=un>=0?1:-1;c.x+=-ne[3]*qn*(3-Math.abs(un)),c.y+=ne[2]*qn*(3-Math.abs(un)),c.v*=.9}}}{let Ut=zt(pt,Z,Mt),$t=zt(c.x,c.y,c.a);(Rt($t[0],$t[2])||Ut.some((te,ne)=>Rt(te,$t[ne])))&&(_t=Math.max(_t,Math.abs(c.v)),c.x=pt,c.y=Z,c.a=Mt,c.v*=-.15)}{let Ut=q(c.x,c.y);Ut&&(c.x=Ut[0],c.y=Ut[1],c.v*=.9,c.edge=!0)}_t>1.2&&(c.hit=Math.min(1,_t/9))}let ye=null;function ae(){c.tm=0,c.w=0,ye=$e?null:[o.position.clone(),wn.clone()]}function Ht(d){ae(),c.mode=1,c.auto=0,wt=null,c.vh=0,c.s=0,c.st=0,c.v=Wt(c.v,-3,9),c.h=c.g=mt(c.x,c.y,c.h+.5);{let w=yt(c.x,c.y,c.h);if(w&&Math.abs(w[1])>w[2]-2.4){let G=x.D[w[3]],Y=G.n[w[4]],H=(Math.abs(w[1])-(w[2]-2.4))*Math.sign(w[1]),J=et();c.x+=Y[1]*H,c.y-=Y[0]*H,c.h=c.g=Q(c.x,c.y,J+2)-f.G(c.x,c.y)}}c.roof=c.g>.1&&!(c.g<7&&y.in(c.x,c.y))||!!x.span(c.x,c.y),c.lv=c.z=c.pz=c.rl=0,c.roof||(Pt(!0),c.h=c.z,xe(),Pt(!0),c.h=c.z);{let w=et()+.4;kt(0,c.roof?(G,Y)=>Q(G,Y,w):ve)}d||Hs(t?"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002\u300C\u96E2\u9678\u300D\u3067\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059":"\u8ECA\u306B\u306A\u308A\u307E\u3057\u305F\u3002W\u30AD\u30FC\u3067\u96E2\u9678\u3057\u3066\u3001\u30D8\u30EA\u306B\u623B\u308A\u307E\u3059",2600),sn()}function Ae(){ae(),c.mode=0,c.roof=!1,c.v=Wt(c.v,-6,12),c.g=mt(c.x,c.y,c.h),c.h+=.12,c.vh=9,c.auto=2,c.up=Math.min(E,Math.max(c.h+14,dt(c.x,c.y,5)+6)),c.lv=0,sn()}function sn(){Xt("#gt").textContent=c.mode?"\u96E2\u9678":"\u4E0A\u6607",Xt("#brk").style.visibility=c.mode?"hidden":"",Xt("#bk b").textContent=c.mode?"\u96E2\u9678":"\u7740\u9678",document.documentElement.classList.toggle("drv",!!c.mode)}function jn(d,w){if(Gt(d,w))return!1;let G=!0;return k(d,w,1.5,Y=>{let H=Y[2]-Y[0],J=Y[3]-Y[1],ct=Wt(((d-Y[0])*H+(w-Y[1])*J)/(H*H+J*J||1),0,1);Math.hypot(Y[0]+H*ct-d,Y[1]+J*ct-w)<1.15&&(G=!1)}),G}function ki(d,w,G,Y=260,H=null){let J=[],ct=(Z,Mt,_t)=>{let Vt=ss(Z);for(let Zt=1;Zt<Vt[Vt.length-1]-1;Zt+=2){let se=Si(Z,Vt,Zt),Ut=Math.hypot(se[0]-d,se[1]-w)-(_t?_t.h:0);Ut<Y&&J.push({d:Ut,a:se,m:_t,w:Mt})}};for(let Z of m)eo(Z.bb,d,w,Y+20)&&ha([d,w],Z.p)<Y+Z.h&&ct(Z.p,0,Z);for(let Z of P.CK.values())if(Z.rd&&Math.abs((Z.i+.5)*Yt-d)<Yt&&Math.abs((Z.j+.5)*Yt-w)<Yt)for(let Mt of Z.rd)Mt.w>=3.4&&eo(Mt.b||(Mt.b=Zc(Mt.p)),d,w,Y)&&ct(Mt.p,Mt.w,null);J.sort((Z,Mt)=>Z.d-Mt.d);let ft=J.slice(0,H?2400:300).find(Z=>(Z.m||!y.in(Z.a[0],Z.a[1]))&&!q(Z.a[0],Z.a[1])&&(!H||H(Z.a[0],Z.a[1]))&&jn(Z.a[0],Z.a[1]))||(Y<200||H?null:J[0]);if(!ft)return{x:d,y:w,a:G||0,ok:!1};let st=Math.atan2(ft.a[3],ft.a[2]);G!==void 0&&Math.cos(st-G)<0&&(st+=Math.PI);let St=ft.a[0],pt=ft.a[1];if(ft.m){let Z=ft.m===m[g]?8.1:Math.max(2,ft.m.h-5.2);St-=Math.sin(st)*Z,pt+=Math.cos(st)*Z}return{x:St,y:pt,a:st,ok:!0}}function dr(d){c.x=d.x,c.y=d.y,c.a=d.a,c.v=c.s=c.vh=c.w=c.st=0,c.auto=0,c.mode=0,c.roof=!1,c.lv=0,wt=null,sn(),c.g=dt(d.x,d.y,ot),c.h=Math.max(d.h===void 0?70:d.h,dt(d.x,d.y,6)+(d.h===void 0?14:0)),bn=d.a,$e=!0}let tn=0,bn=0,$e=!0,Vn=new tt,pr=new tt,wn=new tt,mr=0,Qn=0,gi=0,xi=7;function Gi(){if(!ye)return;let d=Wt(1-c.tm/.42,0,1),w=d*d*(3-2*d);if(!w){ye=null;return}o.position.lerp(ye[0],w),wn.lerp(ye[1],w),o.lookAt(wn)}function Qc(d){let w=c.a-bn;w=Math.atan2(Math.sin(w),Math.cos(w)),bn+=w*($e?1:1-Math.exp(-d*(3+Math.abs(c.v)*.12)));let G=Math.cos(c.a),Y=Math.sin(c.a),H=o.aspect<1,J=et(),ct=(ne,Pe)=>c.roof?J+Math.tan(c.pz)*((ne-c.x)*G+(Pe-c.y)*Y):ve(ne,Pe),ft=$e?1:1-Math.exp(-d*11);if(o.up.set(0,1,0),bt.visible=tn!==1,tn===1){Qn+=(J+1.28-Qn)*($e?1:1-Math.exp(-d*26)),o.position.set(c.x+G*.25,Qn,-(c.y+Y*.25));{let ne=Qn-.23+Math.tan(c.pz)*12;gi=$e?ne:gi+(ne-gi)*ft}wn.set(c.x+G*12,gi,-(c.y+Y*12)),o.lookAt(wn),$e=!1;return}if(tn===2){let ne=C(),Pe=ne/Math.tan($());Vn.set(c.x-Math.cos(bn)*Pe,J+ne,-(c.y-Math.sin(bn)*Pe)),$e||c.tm<.9?o.position.copy(Vn):o.position.lerp(Vn,1-Math.exp(-d*6)),wn.set(c.x,J,-c.y),o.lookAt(wn),Gi(),$e=!1;return}let st=Math.cos(bn),St=Math.sin(bn),pt=Wt(Hi,.7,2.4),Z=((H?12:10.8)+Math.abs(c.v)*.1)*pt,Mt=c.roof?1:W(c.x,c.y,c.x-st*(Z+.6),c.y-St*(Z+.6)),_t=Math.max(1.4,Mt*(Z+.6)-.6);($e||!(xi>.5&&xi<40))&&(xi=Math.min(Z,_t)),xi+=(Math.min(Z,_t)-xi)*(_t<xi?1-Math.exp(-d*14):(1-Math.exp(-d*4.2))*.6);let Vt=3.7*pt+(Z-xi)*.5,Zt=c.x-st*xi,se=c.y-St*xi,Ut=(J+ct(Zt,se))/2,$t=Math.max(Ut+Vt,f.G(Zt,se)+1.5),te=(J+ct(c.x+st*9,c.y+St*9))/2+1.15;Qn=$e?$t:Qn+($t-Qn)*ft,gi=$e?te:gi+(te-gi)*ft,o.position.set(Zt,Qn,-se),wn.set(c.x+st*5.5,gi,-(c.y+St*5.5)),o.lookAt(wn),Gi(),c.hit>.01&&(o.position.y+=Math.sin(performance.now()*.06)*.1*c.hit,c.hit*=Math.exp(-d*7)),$e=!1}function pa(d){if(ut.visible=!c.mode,bt.visible=!!c.mode,c.mode){Qc(d);return}let w=c.a-bn;w=Math.atan2(Math.sin(w),Math.cos(w)),bn+=w*($e?1:1-Math.exp(-d*3.4));let G=Math.cos(c.a),Y=Math.sin(c.a),H=Math.cos(bn),J=Math.sin(bn),ct=o.aspect<1,ft=$e?1:1-Math.exp(-d*9),st=et();if(Qn=o.position.y,gi=wn.y,o.up.set(0,1,0),nt.visible=tn!==1,tn===1){let Zt=Math.sin(nt.rotation.z)*26;o.position.set(c.x+G*.8,st+.9,-(c.y+Y*.8)),o.lookAt(c.x+G*42,st+1.7-Math.min(c.h*.26,15)+Zt*.35,-(c.y+Y*42)),o.rotateZ(-nt.rotation.x*.55),$e=!1;return}if(tn===2){let Zt=C(),se=Zt/Math.tan($());Vn.set(c.x-H*se,st+Zt,-(c.y-J*se)),o.position.lerp(Vn,$e||c.tm<.9?1:1-Math.exp(-d*6)),wn.set(c.x,st,-c.y),o.lookAt(wn),Gi(),$e=!1;return}let St=Wt(Hi,.55,3),pt=(ct?25:20)*St,Z=c.x-H*pt,Mt=c.y-J*pt,_t=6.6*St;_t=Math.max(_t,Math.min(26,it(Z,Mt,2)+2.5-st),f.G(Z,Mt)+3-st),mr+=(_t-mr)*($e?1:1-Math.exp(-d*5));let Vt=c.auto===1;Vn.set(Z,st+mr,-Mt),o.position.lerp(Vn,$e||c.tm<.9?1:1-Math.exp(-d*(Vt?45:12))),pr.set(c.x+H*30,st+3-Math.min(c.h*.21,20),-(c.y+J*30)),wn.lerp(pr,c.tm<.9?1:Vt?1-Math.exp(-d*45):ft),o.lookAt(wn),Gi(),c.hit>.01&&(o.position.y+=Math.sin(performance.now()*.05)*.35*c.hit,c.hit*=Math.exp(-d*6)),$e=!1}let Wn=0,Hi=1,gr=1,Xn=!1,ma=["\u5199\u771F","\u7D75"],C=()=>(o.aspect<1?128:98)*Hi,$=()=>Wt(.8+Math.log(Hi)*.36,.55,1.36),ht=cf(e,18,t?10:14,6,ge.uPh,ge.uPm),rt=cf(e,15,6,3,ge.uPf,ge.uPn),at=(function(){let d=new Nn,w=(Y,H,J,ct)=>{let ft=new me(Y.rotateX(-Math.PI/2),new Di({color:H,transparent:!0,opacity:J,depthTest:!1,depthWrite:!1}));ft.renderOrder=ct,ft.frustumCulled=!1,d.add(ft)},G=Y=>{let H=new er;return H.moveTo(1.62+Y,0),H.lineTo(1.08-Y*.6,.36+Y),H.lineTo(1.08-Y*.6,-.36-Y),H.closePath(),new Hr(H)};return w(new Gr(.8,1.06,48),16777215,.95,20),w(new Gr(.86,1,48),14239787,1,21),w(G(.07),16777215,.95,20),w(G(0),14239787,1,21),d.visible=!1,r.add(d),d})();function Bt(d){Wn=d,Xt("#ph b").textContent=ma[d],Qt()}function Qt(){Xt("#zi").hidden=Xt("#zo").hidden=tn===1;let d=Xt("#cr");d.hidden=Wn!==0&&!Xn&&!Ma&&!f.has(),d.classList.toggle("ng",Xn);let w=Xn?"\u822A\u7A7A\u5199\u771F\u3092\u8AAD\u307F\u8FBC\u3081\u3066\u3044\u307E\u305B\u3093":[Wn?"":"\u822A\u7A7A\u5199\u771F",Ma||Wn?"\u5730\u56F3":"",f.has()?"\u6A19\u9AD8":""].filter(Boolean).join("\u30FB")+"\uFF1A\u56FD\u571F\u5730\u7406\u9662\uFF08\u5730\u7406\u9662\u30BF\u30A4\u30EB\uFF09"+(!f.has()&&f.count()[1]?"\uFF5C\u6A19\u9AD8\u306F\u8AAD\u307F\u8FBC\u3081\u3066\u3044\u307E\u305B\u3093":"");d.textContent!==w&&(d.textContent=w)}function Dt(d){gr=Wt(gr*d,.42,3.6)}let Nt=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="#14523a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+d+"</svg>",le={tree:Nt('<path d="M12 21v-7M12 14c-4 0-6-2.400-6-5.200C6 5.900 8.500 3 12 3s6 2.900 6 5.800C18 11.600 16 14 12 14zM12 11l2.500-2"/>'),muse:Nt('<path d="M4 9l8-5 8 5M5 9h14M6.500 9v8M10.200 9v8M13.800 9v8M17.500 9v8M4.500 20h15M5 17h14"/>'),book:Nt('<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500v13"/>'),hist:Nt('<path d="M4 7c3 1 13 1 16 0M5.500 11h13M7.500 7.500V20M16.500 7.500V20"/>'),sport:Nt('<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17M5 6.500c3.500 3 3.500 8 0 11M19 6.500c-3.500 3-3.500 8 0 11"/>'),onsen:Nt('<path d="M5 14c-2.500 5 16.500 5 14 0M9 4c-1.500 2 1.500 3 0 5.500M12.500 3c-1.500 2.500 1.500 4 0 7M16 4c-1.500 2 1.500 3 0 5.500"/>'),eki:Nt('<rect x="5.5" y="3" width="13" height="13.5" rx="3"/><path d="M5.5 10h13M9 13.4h.01M15 13.4h.01M8.5 20.5l2-4M15.5 20.5l-2-4"/>'),gov:Nt('<path d="M4 20h16M6 20V9h12v11M9 9V5h6v4M9.5 12.5h.01M14.5 12.5h.01M10.5 20v-4h3v4"/>'),hall:Nt('<path d="M4 20h16M5 20V10l7-5 7 5v10M9 20v-6M12 20v-6M15 20v-6"/>'),hosp:Nt('<rect x="5" y="4" width="14" height="16.5" rx="1.5"/><path d="M9.5 8v7M14.5 8v7M9.5 11.5h5"/>'),shop:Nt('<path d="M4 9l1.5-4.5h13L20 9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M5.5 12v8h13v-8M10 20v-5h4v5"/>'),zoo:Nt('<ellipse cx="12" cy="15.5" rx="4.2" ry="3.6"/><path d="M6.2 11.5v.01M9.6 7.6v.01M14.4 7.6v.01M17.8 11.5v.01" stroke-width="4"/>'),jct:Nt('<path d="M9 21L10.5 13C10.5 9 8 8 5.5 5M15 21l-1.5-8c0-4 2.5-5 5-8M12 20v-2M12 14.5v-1.5"/>')};for(let d in F.ic)le[d]='<svg viewBox="0 0 48 48">'+F.ic[d]+"</svg>";let pe={};for(let d in le){let w=new Image;w.src="data:image/svg+xml,"+encodeURIComponent(le[d].replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')),pe[d]=w}let Re=(d,w)=>[...d].reduce((G,Y)=>G+(Y.charCodeAt(0)<256?.6:1),0)*w,oe=d=>d<995?Math.max(10,Math.round(d/10)*10)+"m":(d/1e3).toFixed(1)+"km",Me=F.in.map(d=>{let w=document.createElement("button");w.type="button",w.className="lm",w.innerHTML="<span>"+le[d[5]]+"</span><b>"+d[0]+"</b><i></i>",Xt("#lb").appendChild(w);let G={n:d[0],id:d[1],x:d[2],y:d[3],h:d[4]+2,k:d[5],sub:d[6],b:d[7],e:w,w:Re(d[0],15)+84,d:0,on:!1};return w.addEventListener("click",()=>dh(eh.get(G.id)||{n:G.n,k:{eki:"\u99C5",hosp:"\u75C5\u9662",jct:"\u9AD8\u901F\u9053\u8DEF",shop:"\u8CB7\u3044\u7269"}[G.k]||"\u76EE\u5370",svg:le[G.k],t:G.sub})),G}),je=F.out.map(d=>({n:d[0],x:d[1],y:d[2],k:d[3],o:1})),Je=Me.filter(d=>d.k==="eki"||["\u6771\u4EAC\u5927\u4ECF","\u677F\u6A4B\u533A\u5F79\u6240","\u57CE\u5317\u4E2D\u592E\u516C\u5712","\u90FD\u7ACB\u6D6E\u9593\u516C\u5712"].includes(d.n)).map(d=>({n:d.n,x:d.x,y:d.y,k:d.k,o:0})),ke=[];for(let d=0;d<8;d++){let w=document.createElement("div");w.className="fm",w.innerHTML="<span></span><b></b><i></i>",Xt("#lb").appendChild(w),ke.push({e:w,l:null})}let _n=je,Kt=()=>t&&innerWidth<innerHeight,In=()=>64,Oe=()=>Kt()?218:innerHeight<480?152:142,ti=()=>innerHeight-(t?210:90),cn=(d,w)=>d.some(G=>G[0]<w[0]+w[2]&&w[0]<G[0]+G[2]&&G[1]<w[1]+w[3]&&w[1]<G[1]+G[3]),Ss=I.names.map(d=>{let w=document.createElement("div");return w.className="rt",w.innerHTML="<b>"+d.n+"</b>"+(d.sub?"<i>"+d.sub+"</i>":""),w.style.background=d.c,w.style.color=d.ink,Xt("#lb").appendChild(w),{p:d.p,mt:d.mt,b:Zc(d.p),e:w,w:Re(d.n,14)+(d.sub?Re(d.sub,11)+5:0)+18,at:null}});function Ai(d,w){let G=o.position,Y=f.G(d[0],d[1])+w+1;for(let H=1;H<26;H++){let J=H/26,ct=G.y+(Y-G.y)*J,ft=G.x+(d[0]-G.x)*J,st=-G.z+(d[1]+G.z)*J;if(P.roofA(ft,st)>ct||f.G(ft,st)>ct+1)return!1}return!0}let vi=(d,w)=>(d.mt?M.z(M.near(w[0],w[1])[0])-f.G(w[0],w[1]):w[2])+.5;function Ge(d){let w=I.get()>.4,G=innerWidth,Y=Oe()+8,H=ti()-4;for(let J of Ss){let ct=null;if(w&&(J.at||eo(J.b,c.x,c.y,600))){let ft=St=>{let pt=Math.hypot(St[0]-c.x,St[1]-c.y);if(pt>560)return null;let Z=ws({x:St[0],y:St[1],h:vi(J,St)});if(!Z||Z[0]<J.w/2+8||Z[0]>G-J.w/2-xr()||Z[1]<Y||Z[1]>H)return null;let Mt=[Z[0]-J.w/2-4,Z[1]-14,J.w+8,28];return cn(d,Mt)?null:[Mt,pt,Z]},st=J.at&&ft(J.at);if(st&&Ai(J.at,vi(J,J.at)))ct=J.at;else{st=null;let St=[];for(let pt of J.p){let Z=ft(pt);Z&&St.push([Math.abs(Z[1]-170)+Math.abs(Z[2][0]-G/2)*.25,pt,Z])}St.sort((pt,Z)=>pt[0]-Z[0]);for(let pt of St.slice(0,10))if(Ai(pt[1],vi(J,pt[1]))){ct=pt[1],st=pt[2];break}}ct&&d.push(st[0])}!ct!=!J.at&&J.e.classList.toggle("on",!!ct),J.at=ct}}function gn(d){let w=innerWidth,G=c.mode&&!c.roof&&tn!==2,Y=700+c.h*2.2,H=Me.filter(Z=>(Z.d=Math.hypot(Z.x-c.x,Z.y-c.y),Z.d<Y?!0:(Z.on&&(Z.on=!1,Z.e.classList.remove("on")),!1))).sort((Z,Mt)=>Z.d-Mt.d),J=0;for(let Z of H){let Mt=!1,_t=(Z.x-c.x)*Math.cos(c.a)+(Z.y-c.y)*Math.sin(c.a);if(J<(G?3:6)&&(!G||_t>12&&Z.d>18&&Z.d<500)){let Vt=ws({x:Z.x,y:Z.y,h:Z.h});if(Vt&&Vt[0]>30&&Vt[0]<w-30&&Vt[1]>-40&&Vt[1]<ti()-10){let Zt=Wt(Vt[1],Oe(),ti()),se=Wt(Vt[0],Z.w/2+6,w-Z.w/2-xr()),Ut=[se-Z.w/2,Zt-42,Z.w,42];cn(d,Ut)||(Mt=!0,d.push(Ut),J++)}}Mt!==Z.on&&(Z.on=Mt,Z.e.classList.toggle("on",Mt)),Mt&&(Z.e.lastChild.textContent=oe(Z.d))}Ge(d);let ct=[],[,ft]=th(),st=Kt()||innerHeight<480,St=Z=>Math.hypot(Z.x-c.x,Z.y-c.y);_n=je.concat(Je.filter(Z=>{let Mt=St(Z);return Mt>750&&Mt<4500}).sort((Z,Mt)=>St(Z)-St(Mt)).slice(0,14));let pt=[];if(!st)for(let Z of _n){if(pt.length>=ke.length)break;let Mt=c.a-Math.atan2(Z.y-c.y,Z.x-c.x);Mt=Math.atan2(Math.sin(Mt),Math.cos(Mt));let _t=Re(Z.n,13)+76;if(Math.abs(Mt)<Ln*.96){let Vt=[w/2+Mt/Ln*ft-_t/2-4,0,_t+8,1];cn(ct,Vt)||(ct.push(Vt),pt.push(Z))}}for(let Z of ke)Z.l&&pt.indexOf(Z.l)<0&&(Z.l=null,Z.e.classList.remove("on"));for(let Z of pt){let Mt=ke.find(_t=>_t.l===Z);Mt||(Mt=ke.find(_t=>!_t.l),Mt.l=Z,Mt.e.children[0].innerHTML=le[Z.k],Mt.e.children[1].textContent=Z.n,Mt.e.classList.add("on")),Mt.e.lastChild.textContent=oe(St(Z))}}let Ln=Math.PI*110/180,We=Xt("#cp"),dn=We.getContext("2d"),ei=0,so="",ga=[0,0];function th(){let d=innerWidth,w=_i.clientWidth||112,G=Kt()?0:Xt(".top").offsetWidth,Y=d+"/"+innerHeight+"/"+w+"/"+G;return Y!==so&&(so=Y,ga=Kt()?[126,Math.min(118,d/2-74)]:[8,Wt(Math.min(d/2-G-30,d/2-w-34),110,420)],We.style.top="calc("+ga[0]+"px + var(--t))",We.style.width=ga[1]*2+"px"),ga}let Im=["\u5317","\u5317\u6771","\u6771","\u5357\u6771","\u5357","\u5357\u897F","\u897F","\u5317\u897F"];function Lm(){let[,d]=th(),w=d*2,G=48,Y=Math.min(3,Math.max(1,window.devicePixelRatio||1));ei!==w*Y&&(ei=w*Y,We.width=Math.round(w*Y),We.height=Math.round(G*Y));let H=dn,J=90-c.a*180/Math.PI,ct=d/110,ft=d>300;H.setTransform(Y,0,0,Y,0,0),H.clearRect(0,0,w,G);let st=H.createLinearGradient(0,0,w,0);st.addColorStop(0,"rgba(12,26,21,0)"),st.addColorStop(.1,"rgba(12,26,21,.7)"),st.addColorStop(.9,"rgba(12,26,21,.7)"),st.addColorStop(1,"rgba(12,26,21,0)"),H.fillStyle=st,H.fillRect(0,0,w,36),H.textAlign="center",H.textBaseline="middle";for(let St=Math.ceil((J-110)/5)*5;St<=J+110;St+=5){let pt=d+(St-J)*ct,Z=(St%360+360)%360,Mt=Wt((1-Math.abs(St-J)/110)*7,0,1);if(Mt<=0)continue;H.globalAlpha=Mt;let _t=Z%90===0,Vt=Z%45===0;if(_t||Vt)H.fillStyle=Z===0?"#ff8a6b":"#fff",H.font="700 "+(_t?ft?21:19:ft?14:12)+'px "Noto Sans JP","Hiragino Sans",sans-serif',H.fillText(Im[Z/45],pt,14),H.fillRect(pt-(_t?1.25:.75),26,_t?2.5:1.5,_t?10:8);else{H.fillStyle="rgba(255,255,255,.88)";let Zt=Z%15===0;H.fillRect(pt-.6,Zt?27:30,1.2,Zt?9:6)}}if(H.globalAlpha=1,Kt()||innerHeight<480)for(let St of je){let pt=c.a-Math.atan2(St.y-c.y,St.x-c.x);if(pt=Math.atan2(Math.sin(pt),Math.cos(pt)),Math.abs(pt)>Ln*.9)continue;let Z=pe[St.k],Mt=d+pt/Ln*d;Z.complete&&Z.naturalWidth&&Math.abs(Mt-d)>14&&H.drawImage(Z,Mt-9,31,18,18)}H.beginPath(),H.moveTo(d,33),H.lineTo(d+9,47),H.lineTo(d-9,47),H.closePath(),H.lineWidth=3,H.lineJoin="round",H.strokeStyle="#fff",H.stroke(),H.fillStyle="#d9482b",H.fill()}function Dm(){Lm();for(let d of Ss)if(d.at){let w=ws({x:d.at[0],y:d.at[1],h:vi(d,d.at)});d.e.style.transform=w?"translate("+w[0].toFixed(1)+"px,"+w[1].toFixed(1)+"px) translate(-50%,-50%)":"translate(-999px,0)"}{let d=th()[1];for(let w of ke){let G=w.l;if(G){let Y=c.a-Math.atan2(G.y-c.y,G.x-c.x);Y=Math.atan2(Math.sin(Y),Math.cos(Y)),w.e.style.transform="translate("+(innerWidth/2+Y/Ln*d).toFixed(1)+"px,"+In()+"px) translateX(-50%)"}}}for(let d of Me){if(!d.on)continue;let w=ws({x:d.x,y:d.y,h:d.h});d.e.style.transform=w?"translate("+Wt(w[0],d.w/2+6,innerWidth-d.w/2-xr()).toFixed(1)+"px,"+Wt(w[1],Oe(),ti()).toFixed(1)+"px) translate(-50%,-100%)":"translate(-999px,0)"}}let eh=new Map,xa=[],mf=null,gf=0,bs=ln.id||"",Nm=/手続き|図書館|史跡|寺|神社|集会|児童館|商店街|銭湯|動物|ひろば|公園|学校|病院|名所|文化/,Um=new Set(Me.map(d=>d.id).filter(Boolean));function Fm(){if(!ln.items)return;let d=ln.items();if(!(!d||d===mf)){mf=d,xa=[];for(let w of d){let G=eh.get(w.i);if(!G){let[Y,H]=Yc(w.la,w.lo);G=Object.assign({x:Y,y:H,far:Nm.test(w.k)?125:52,w:Math.min(190,w.n.length*12.5+38),h:4},w),eh.set(w.i,G)}w.i===bs&&(G.far=400),Um.has(w.i)||xa.push(G)}}}function Om(d){if(d.fx!==void 0)return;let w=P.at4(d.x,d.y,60)[0];if(!w)return;let G=null,Y=J=>{for(let ct=1;ct<J.length;ct++){let ft=J[ct-1],st=J[ct][0]-ft[0],St=J[ct][1]-ft[1],pt=Wt(((d.x-ft[0])*st+(d.y-ft[1])*St)/(st*st+St*St||1),0,1),Z=ft[0]+st*pt,Mt=ft[1]+St*pt,_t=Math.hypot(Z-d.x,Mt-d.y);(!G||_t<G[0])&&(G=[_t,Z,Mt])}};for(let J of w.rd)Y(J.p);for(let J of m)eo(J.bb,d.x,d.y,40)&&Y(J.p);if(!G||G[0]>60){d.fx=d.x,d.fy=d.y;return}let H=Math.max(0,W(G[1],G[2],d.x,d.y)-.7/Math.max(G[0],.7));d.fx=G[1]+(d.x-G[1])*H,d.fy=G[2]+(d.y-G[2])*H}let va=Xt("#lb"),_a=[],Gs=t&&Math.min(innerWidth,innerHeight)<600,ya=Gs?4:t?8:11,nh=Gs?48:t?66:95,xf=Gs?25:28,vf=[],ro=new tt;va.style.setProperty("--ps",xf+"px");for(let d=0;d<ya+nh;d++){let w=document.createElement("button");w.type="button",w.className="lb",w.innerHTML='<span class="lb-i"></span><b></b>',w.addEventListener("click",()=>{w._p&&dh(w._p)}),va.appendChild(w),_a.push(w)}function ws(d){return ro.set(d.x,f.G(d.x,d.y)+d.h,-d.y).project(o),ro.z>1||ro.z<-1?null:[(ro.x+1)/2*innerWidth,(1-ro.y)/2*innerHeight]}let _f=0,xr=()=>t?innerWidth<innerHeight?72:10:74,ih={x:0,y:0,h:4.6},sh=(d,w)=>w&&d.vis?(ih.x=d.fx,ih.y=d.fy,ih):d;function yf(d){if(d.rh===void 0){let w=P.hAt(d.x,d.y);if(!P.ready(d.x,d.y))return w;d.rh=w}return d.rh}let Mf=!1,Sf=0;function bf(){let d=Mf=!!(c.mode&&!c.roof&&tn!==2),w=tn===2,G=++Sf,Y=[],H=Math.cos(c.a),J=Math.sin(c.a),ct=innerWidth,ft=Oe(),st=ti(),St=d||w?0:Wt(c.h*2.2,60,330),pt=c.x+H*St,Z=c.y+J*St,Mt=d?340:w?C()*2.4+c.h:Wt(200+c.h*2.2,240,640),_t=0,Vt=0,Zt=d||w?c.x:c.x+H*Wt(c.h*.9,25,110),se=d||w?c.y:c.y+J*Wt(c.h*.9,25,110);for(let At of xa){let ze=At.i===bs,Xe=ze?Math.max(Mt,420):Mt,fn=At.x-pt,Yn=At.y-Z;if(Math.abs(fn)>Xe||Math.abs(Yn)>Xe)continue;let Dn=Math.hypot(fn,Yn);if(!(Dn>Xe)){if(d){if(fn*H+Yn*J<-12)continue;if(At.fx===void 0&&_t<24&&(_t++,Om(At)),At.vis=!1,At.fx!==void 0){let cs=At.fx-c.x,Vs=At.fy-c.y,ni=Math.hypot(cs,Vs),uo=cs*H+Vs*J;ni<Math.max(At.far,100)&&uo>-4&&((At.rn===void 0||G-At.rn>2)&&Vt<90&&(Vt++,At.rn=G,At.rv=W(c.x,c.y,At.fx,At.fy)>=.985),At.rv&&(At.vis=!0,Dn=ni+(uo<3?10:0),fn=cs,Yn=Vs))}if(!At.vis){if(fn*H+Yn*J<14&&!ze)continue;At.h=Math.min(Math.min(yf(At),13)+1.6,3.2+Dn*(Kt()?.14:.21)),Dn+=45}}else At.h=Math.max(4,yf(At))+1,Dn=Math.hypot(At.x-Zt,At.y-se);At.d=Dn,Y.push([ze?-1:Dn,At])}}Y.sort((At,ze)=>At[0]-ze[0]);let Ut=[],$t=[];if(tn!==1&&!d){let At=ws({x:c.x,y:c.y,h:c.h+.8});if(At){let ze=tn?40:Gs?36:52,Xe=tn?34:Gs?27:38;$t.push([At[0]-ze,At[1]-Xe,ze*2,Xe*2])}}{let At=_i.clientWidth||112;$t.push([ct-At-20,0,At+20,At+22])}gn($t);let te=(At,ze,Xe,fn,Yn,Dn,cs)=>{let Vs=ni=>{if(ni&&Xe-ni<Dn)return!1;let uo=cs(ni);return cn($t,uo)?!1:($t.push(uo),!0)};if(!fn)return Vs(0)?0:-1;if(ze&&ze<=Yn&&Vs(ze*fn))return At.lv=ze,ze*fn;for(let ni=0;ni<=Yn;ni++)if(ni!==ze&&Vs(ni*fn))return At.lv=ni,ni*fn;return-1},ne=G-1,Pe=Y.filter(At=>At[1].full===ne),hn=Y.filter(At=>At[1].full!==ne),Bn=Y.filter(At=>At[1].on===ne&&At[1].full!==ne),un=Y.filter(At=>At[1].on!==ne||At[1].full===ne),qn=0,Ts=ft-(Kt()?34:6),Xf=(At,ze)=>{if(d&&!At.vis&&At.i!==bs)return;let Xe=ws(sh(At,d));if(!Xe||Xe[0]<20||Xe[0]>ct-20||!d&&Xe[1]>st+12)return;let fn=Wt(Xe[1],ft,st),Yn=Wt(Xe[0],At.w/2+6,ct-At.w/2-xr())-At.w/2,Dn=te(At,ze?At.lv:0,fn,fn===Xe[1]?36:0,2,Ts+30,cs=>[Yn,fn-cs-34,At.w,36]);Dn<0||(At.up=Dn,At.zy=fn-Dn,At.on=At.full=G,Ut.push(At),qn++)};for(let[,At]of Pe)qn<ya&&Xf(At,!0);for(let At=0;At<hn.length&&At<ya*5&&qn<ya;At++)Xf(hn[At][1],!1);let bh=0,Zm=ct-xr()-8,qf=(At,ze)=>{if(At.full===G)return;let Xe=ws(sh(At,d));if(!Xe||Xe[0]<14||Xe[0]>Zm||Xe[1]<Ts||Xe[1]>st+12)return;let fn=Wt(1.12-Math.hypot(At.x-c.x,At.y-c.y)/(d?640:1100),Gs?.8:t?.76:.66,1),Yn=xf*fn,Dn=te(At,ze?At.lv:0,Xe[1],30*fn,Gs?7:4,Ts,cs=>[Xe[0]-Yn/2,Xe[1]-cs-Yn-6,Yn,Yn+3]);Dn<0||(At.up=Dn,At.zy=Xe[1]-Dn,At.on=G,At.sc=fn,Ut.push(At),bh++)};for(let[,At]of Bn)bh<nh&&qf(At,!0);for(let[,At]of un){if(bh>=nh)break;qf(At,!1)}vf=Ut;for(let At of _a)At._p&&At._p.on!==G&&(At._p.el=null,At._p=null,At.classList.remove("on"));for(let At of Ut){let ze=At.el;if(!ze){if(ze=_a.find(fn=>!fn._p),!ze){At.on=0;continue}ze._p=At,At.el=ze,At.u=At.up,ze.style.setProperty("--c",At.c),ze.firstChild.innerHTML=At.svg,ze.lastChild.textContent=At.n,ze.setAttribute("aria-label",At.n+"\uFF08"+At.k+"\uFF09"),ze.classList.add("on"),ze.classList.toggle("fo",At.i===bs)}let Xe=At.full===G;ze.classList.toggle("s",!Xe),ze.classList.toggle("bk",d&&!At.vis),ze.tabIndex=Xe?0:-1,ze.style.setProperty("--u",(At.up/(Xe?1:At.sc)).toFixed(0)+"px"),ze.style.zIndex=At.i===bs?930:Math.round(Xe?800+Wt(At.zy/14,0,120):Wt(At.zy/2,1,790))}}function wf(){Dm();let d=Oe(),w=ti();for(let G of _a){let Y=G._p;if(!Y)continue;let H=ws(sh(Y,Mf));if(!H){G.style.transform="translate(-999px,0)";continue}if(Y.u+=(Y.up-Y.u)*.25,H[1]-=Y.u,Y.full!==Sf){G.style.transform="translate("+H[0].toFixed(1)+"px,"+H[1].toFixed(1)+"px) translate(-50%,-100%) scale("+Y.sc.toFixed(2)+")";continue}let J=Y.w/2;G.style.transform="translate("+Wt(H[0],J+6,innerWidth-J-xr()).toFixed(1)+"px,"+Wt(H[1],d-Y.u,w).toFixed(1)+"px) translate(-50%,-100%)"}}let _i=Xt("#mm"),De=_i.getContext("2d"),oo=new Map,Af=Cm(i,m,x.D),rh=0,Ma=0,ls=14,oh=(_i.clientWidth||112)<140?[13,12,14]:[14,13,15];ls=oh[0],_i.addEventListener("click",()=>{ls=oh[(oh.indexOf(ls)+1)%3]});function Bm(d,w){let G=ls+"/"+d+"/"+w,Y=oo.get(G);if(!Y){Y={im:new Image,ok:!1,n:0};let H=()=>{Y.im.src="https://cyberjapandata.gsi.go.jp/xyz/pale/"+G+".png"};Y.im.onload=()=>{Y.ok=!0,Ma++,Qt()},Y.im.onerror=()=>{++Y.n<3&&setTimeout(H,1500*Y.n)},H(),oo.set(G,Y),oo.size>160&&oo.delete(oo.keys().next().value)}return Y}function Tf(){let d=_i.clientWidth||112,w=Math.min(3,Math.max(1,window.devicePixelRatio||1));rh!==d*w&&(rh=d*w,_i.width=_i.height=Math.round(rh));let G=d>=200?1:d>=160?.85:.7,Y=2**(18-ls),H=Rn(c.x)/Y,J=Sn(c.y)/Y,ct=256,ft=d/2/G/ct,st=(Rn(1)-Rn(0))/Y*ct;De.setTransform(w*G,0,0,w*G,_i.width/2,_i.height/2),De.imageSmoothingQuality="high",De.fillStyle="#e4e8df",De.fillRect(-d/G,-d/G,2*d/G,2*d/G);let St=[];for(let $t=Math.floor(H-ft);$t<=Math.floor(H+ft);$t++)for(let te=Math.floor(J-ft);te<=Math.floor(J+ft);te++){let ne=Bm($t,te);ne.ok&&St.push([ne.im,$t,te])}for(let[$t,te,ne]of St)De.drawImage($t,(te-H)*ct,(ne-J)*ct,ct+.4,ct+.4);De.setTransform(w,0,0,w,_i.width/2,_i.height/2);let pt=G*st,Z=d/2,Mt=d>=160,_t=Mt?8.5:7,Vt=Z-_t-1.5;Af.lines(De,c,d,pt);let Zt=[[-13,-13,26,26],[-9,-Z+3,18,19]],se=($t,te,ne,Pe)=>{let hn=[$t-_t-1,te-_t-1,_t*2+2,_t*2+2];if(cn(Zt,hn))return!1;Zt.push(hn),De.beginPath(),De.arc($t,te,_t,0,di),De.fillStyle=Pe?"#ffe9a6":"#fff",De.fill(),De.lineWidth=1.6,De.strokeStyle="#14523a",De.stroke();let Bn=Pe?_t*1.75:_t*1.55;return pe[ne].complete&&pe[ne].naturalWidth&&De.drawImage(pe[ne],$t-Bn/2,te-Bn/2,Bn,Bn),!0},Ut=0;for(let $t of je.concat(Je.filter(te=>te.k!=="eki")).sort((te,ne)=>ne.o-te.o||Math.hypot(te.x-c.x,te.y-c.y)-Math.hypot(ne.x-c.x,ne.y-c.y))){let te=($t.x-c.x)*pt,ne=-($t.y-c.y)*pt,Pe=Math.hypot(te,ne);Pe<=Vt?se(te,ne,$t.k,!0):Ut<(Mt?7:3)&&se(te/Pe*Vt,ne/Pe*Vt,$t.k,!0)&&Ut++}Af.names(De,c,d,pt,Zt),Ut=0;for(let $t of Me){if($t.k==="eki"||Ut>=(ls>14?8:ls>13?4:0)||Math.abs($t.x-c.x)>Z/pt||Math.abs($t.y-c.y)>Z/pt)continue;let te=($t.x-c.x)*pt,ne=-($t.y-c.y)*pt;Math.hypot(te,ne)<=Vt&&se(te,ne,$t.k,!1)&&Ut++}De.font='700 13px "Noto Sans JP","Hiragino Sans",sans-serif',De.textAlign="center",De.textBaseline="middle",De.lineWidth=3.5,De.strokeStyle="#fff",De.fillStyle="#c23a1f",De.lineJoin="round",De.strokeText("\u5317",0,-d/2+13),De.fillText("\u5317",0,-d/2+13),De.rotate(Math.PI/2-c.a),Mt||De.scale(.8,.8),De.fillStyle="#d9482b",De.strokeStyle="#fff",De.lineWidth=3,De.beginPath(),De.moveTo(0,-11),De.lineTo(7.5,7.5),De.lineTo(0,3.6),De.lineTo(-7.5,7.5),De.closePath(),De.stroke(),De.fill()}let Ef=["\u9996\u90FD\u9AD85\u53F7\u6C60\u888B\u7DDA","\u9996\u90FD\u9AD8\u4E2D\u592E\u74B0\u72B6\u7DDA","\u90FD\u55B6\u4E09\u7530\u7DDA"];function zm(){if(c.mode&&c.h>5){let d=yt(c.x,c.y,c.h);if(d&&Ef[x.D[d[3]].nm])return Ef[x.D[d[3]].nm]}for(let d of m)if(d.n&&eo(d.bb,c.x,c.y,30)&&ha([c.x,c.y],d.p)<d.h)return d.n;return null}let Cf=0,Rf="";function Pf(d,w){let G=(H,J)=>{let ct=Math.floor(H/Yt),ft=Math.floor(J/Yt),st=P.CK.get(P.key(ct,ft));if(!st||!st.AG)return null;let St=st.AG[(124-Wt(Math.floor((J-ft*Yt)/4),0,124))*125+Wt(Math.floor((H-ct*Yt)/4),0,124)];return St<0?null:st.an[St]},Y=G(d,w);for(let H=1;Y===null&&H<=15;H++)for(let J=0;J<16&&Y===null;J++)Y=G(d+Math.cos(J*di/16)*H*4,w+Math.sin(J*di/16)*H*4);return Y}function km(){let d=Pf(c.x,c.y),w=d?d.split("|"):null,G=zm(),Y=(w?(w[2]?w[2]:"")+w[0]+"<b>"+w[1]+"\u756A</b>":"")+(G?"<i>"+G+"</i>":"");Y!==Rf&&(Rf=Y,Xt("#ad").innerHTML=Y,Xt("#ad").style.visibility=Y?"":"hidden")}let Sa={ArrowUp:"up",ArrowDown:"dn",ArrowLeft:"lf",ArrowRight:"rt",KeyW:"hi",KeyS:"lo",KeyA:"sl",KeyD:"sr",Space:"hi",ShiftLeft:"lo",ShiftRight:"lo"};addEventListener("keydown",d=>{if(!(d.metaKey||d.ctrlKey||d.altKey||d.isComposing||d.target.id==="fq"&&d.code!=="Escape"))if(Sa[d.code])An||(U[Sa[d.code]]=1,d.preventDefault());else{if(d.repeat)return;d.code==="KeyC"?ba((tn+1)%3):!An&&!Tn&&d.code==="KeyT"?(d.preventDefault(),uh()):d.code==="KeyR"?Aa():!An&&d.code==="KeyP"?(Df(),Bt(Xn?0:1-Wn),Xn=!1):tn!==1&&!An&&(d.key==="+"||d.key===";"||d.key==="=")?Dt(1/1.25):tn!==1&&!An&&d.key==="-"?Dt(1.25):d.code==="KeyN"?lh(!ah):!An&&d.code==="KeyL"?If(!R):d.code==="Escape"&&(An?As():Nf())}}),addEventListener("keyup",d=>{Sa[d.code]&&(U[Sa[d.code]]=0)}),addEventListener("blur",()=>{for(let d in U)U[d]=0;Jt.f=Jt.s=Jt.u=0}),(function(){let d=Xt("#wh"),w=Xt("#kn"),G=null,Y=0,H=0,J=46,ct=Z=>Math.sign(Z)*Math.max(0,Math.abs(Z)-.12)/.88,ft=Z=>{if(Z.pointerId!==G)return;let Mt=(Z.clientX-Y)/J,_t=(Z.clientY-H)/J,Vt=Math.hypot(Mt,_t);Vt>1&&(Mt/=Vt,_t/=Vt),Jt.s=ct(Mt),Jt.f=-ct(_t),w.style.transform="translate("+(Mt*J).toFixed(1)+"px,"+(_t*J).toFixed(1)+"px)"};d.addEventListener("pointerdown",Z=>{if(Z.preventDefault(),G!==null)return;G=Z.pointerId;try{d.setPointerCapture(G)}catch{}let Mt=d.getBoundingClientRect();Y=Mt.left+Mt.width/2,H=Mt.top+Mt.height/2,w.style.transition="none",ft(Z)}),d.addEventListener("pointermove",ft);let st=Z=>{Z.pointerId===G&&(G=null,Jt.s=Jt.f=0,w.style.transition="",w.style.transform="")};d.addEventListener("pointerup",st),d.addEventListener("pointercancel",st),d.addEventListener("lostpointercapture",st);let St={u:0,d:0},pt=(Z,Mt)=>{let _t=new Set,Vt=()=>{St[Mt]=_t.size?1:0,Jt.u=St.u-St.d,Z.classList.toggle("on",_t.size>0)};Z.addEventListener("pointerdown",se=>{se.preventDefault(),_t.add(se.pointerId);try{Z.setPointerCapture(se.pointerId)}catch{}Vt()});let Zt=se=>{_t.delete(se.pointerId),Vt()};Z.addEventListener("pointerup",Zt),Z.addEventListener("pointercancel",Zt),Z.addEventListener("lostpointercapture",Zt)};pt(Xt("#gas"),"u"),pt(Xt("#brk"),"d"),["touchstart","touchmove","gesturestart","contextmenu","dblclick"].forEach(Z=>document.addEventListener(Z,Mt=>{if(!Mt.target.closest(".scr")&&(Mt.preventDefault(),Z==="touchstart")){let _t=Mt.target.closest("button,a,#mm");_t&&!_t.closest(".ctl")&&(_t._t=1)}},{passive:!1})),document.addEventListener("touchend",Z=>{let Mt=Z.target.closest("button,a,#mm");Mt&&Mt._t&&!Mt.closest(".scr")&&(Mt._t=0,Mt.click())})})();let Gm=["\u5F8C\u308D\u304B\u3089","\u64CD\u7E26\u5E2D","\u4E0A\u304B\u3089"];function ba(d){tn=d,$e=!0,Xt("#vw b").textContent=Gm[d],Qt()}let ah=!1,wa=0,Hm=new Ce("#dfe8ec"),Vm=new Ce("#1b2433");function lh(d){ah=d,wa=d?1:0,Xt("#nt b").textContent=d?"\u591C":"\u663C",Xt("#nt").classList.toggle("n",d),document.documentElement.classList.toggle("night",d)}function If(d){R=d,Xt("#ln").checked=d,Hs(d?"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306B\u8272\u3092\u4ED8\u3051\u307E\u3057\u305F":"\u7DDA\u8DEF\u3068\u5927\u901A\u308A\u306E\u8272\u3092\u6D88\u3057\u307E\u3057\u305F")}function Aa(){c.mode?(Ae(),Hs("\u96E2\u9678\u3057\u307E\u3059")):c.auto!==1&&(c.auto=1,wt=null)}let Lf=0;function Hs(d,w){let G=Xt("#tip");G.textContent=d,G.classList.add("on"),clearTimeout(Lf),Lf=setTimeout(()=>G.classList.remove("on"),w||2200)}function Df(){ht.retry(),rt.retry(),V.retry(),f.retry()}let Ti=d=>String(d).replace(/[&<>"]/g,w=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[w]),An=null,Ta=["\u5927\u5C71\u99C5","\u677F\u6A4B\u533A\u5F79\u6240","\u9AD8\u5CF6\u5E73\u99C5","\u6210\u5897\u99C5","\u3068\u304D\u308F\u53F0\u99C5","\u6771\u4EAC\u5927\u4ECF","\u5FD7\u6751\u5742\u4E0A\u99C5","\u4E0A\u677F\u6A4B\u99C5","\u4E0B\u8D64\u585A\u99C5","\u84EE\u6839\u99C5","\u6D6E\u9593\u821F\u6E21\u99C5","\u57CE\u5317\u4E2D\u592E\u516C\u5712"].map(d=>Me.find(w=>w.n===d));function As(){An&&(An.classList.remove("on"),An=null,document.documentElement.classList.remove("ov"),ph=performance.now())}function ch(d){An&&An.classList.remove("on"),An=d,d.classList.add("on"),document.documentElement.classList.add("ov");for(let w in U)U[w]=0;Jt.f=Jt.s=Jt.u=0}function Wm(){Xt("#fps").textContent=Ra?"\u6BCE\u79D2"+Math.round(Ra)+"\u30B3\u30DE":"\u2015",ch(Xt("#mn"))}function Nf(){ln.close&&ln.close([Kp(c.y),$p(c.x)])}let Tn=null,hh=Math.PI/2,Ea=(d,w,G)=>ao(d,w-110,hh,Math.max(80,(G||0)+45));function ao(d,w,G,Y){let H=q(d,w);H&&(d=H[0],w=H[1]),c.x=d,c.y=w,c.v=c.s=c.vh=0,Tn={x:d,y:w,a:G,h:Y,t:performance.now()},Xt("#load").hidden=!1,Xt("#load").classList.add("mv")}let En={p:null,tab:"st",g:[]},Uf=d=>d.normalize("NFKC").toLowerCase().replace(/\s+/g,""),Xm=new Map(Me.map(d=>[d.n,d]));function lo(d,w,G,Y){let H=Y&&Xm.get(d),[J,ct]=H?[H.x,H.y]:Yc(w,G);return q(J,ct)?null:{n:d,x:J,y:ct,h:H?H.h:0,f:!!Y}}function Ca(d,w,G){return En.g.push(d),'<button type="button"'+(G?' class="'+G+'"':"")+' data-f="'+(En.g.length-1)+'"'+(w!==d.n?' aria-label="'+Ti(d.n)+'"':"")+">"+Ti(w)+"</button>"}function co(){let d=Xt("#fb"),w=Xt("#fq").value.trim(),G=En.p;En.g=[];for(let ct of Xt("#ft-t").children)ct.setAttribute("aria-pressed",ct.dataset.t===En.tab&&!w?"true":"false");if(w){let ct=Uf(w),ft=(ln.find?ln.find(w):[]).map(st=>[lo(st.n,st.la,st.lo,st.st),st.s]).filter(st=>st[0]).concat(Me.filter(st=>st.k!=="eki"&&Uf(st.n).includes(ct)).map(st=>[{n:st.n,x:st.x,y:st.y,h:st.h,f:!0},"\u76EE\u5370"])).slice(0,24);d.innerHTML=ft.length?'<div class="fl">'+ft.map(([st,St])=>(En.g.push(st),'<button type="button" data-f="'+(En.g.length-1)+'"><b>'+Ti(st.n)+"</b><small>"+Ti(St)+"</small></button>")).join("")+"</div>":'<p class="ld">\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u30023D\u3067\u884C\u3051\u308B\u306E\u306F\u3001\u677F\u6A4B\u533A\u306E\u4E2D\u306E\u99C5\u30FB\u753A\u30FB\u76EE\u5370\u3067\u3059\u3002</p>';return}if(En.tab==="lm"){d.innerHTML='<div class="fr">'+Me.filter(ct=>ct.k!=="eki").map(ct=>Ca({n:ct.n,x:ct.x,y:ct.y,h:ct.h,f:!0},ct.n)).join("")+"</div>";return}if(!G){d.innerHTML='<p class="ld" role="status">'+(G===null?"\u4E00\u89A7\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u3044\u307E\u3059\u2026":"\u99C5\u3068\u753A\u306E\u4E00\u89A7\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u300C\u76EE\u5370\u300D\u304B\u3089\u306F\u9078\u3079\u307E\u3059\u3002")+"</p>";return}if(En.tab==="st"){d.innerHTML=G.l.map(ct=>{let ft=ct.s.map(st=>lo(st.n,st.la,st.lo,1)).filter(Boolean);return ft.length?'<p class="fh"><i style="background:'+Ti(ct.c)+'"></i>'+Ti(ct.n)+'</p><div class="fr">'+ft.map(st=>Ca(st,st.n.replace(/駅$/,""))).join("")+"</div>":""}).join("");return}let Y="",H=[],J=G.t.map(ct=>{let ft=lo(ct.n,ct.la,ct.lo),st="\u3042\u304B\u3055\u305F\u306A\u306F\u307E\u3084\u3089\u308F".split("").filter(pt=>pt<=ct.y[0]||pt==="\u3042").pop(),St=ft&&st!==Y?'<p class="fk" data-h="'+st+'">'+st+"</p>":"";return St&&(Y=st,H.push(st)),ft?St+'<div class="ft">'+Ca(ft,ct.n,"n")+"<span>"+ct.c.map(pt=>{let Z=lo(pt.m,pt.la,pt.lo);return Z?Ca(Z,String(pt.n),"c"):""}).join("")+"</span></div>":""}).join("");d.innerHTML='<p class="fn">\u753A\u306E\u540D\u524D\u3092\u62BC\u3059\u3068\u3001\u753A\u306E\u771F\u3093\u4E2D\u3078\u3002\u6570\u5B57\u3092\u62BC\u3059\u3068\u3001\u62BC\u3057\u305F\u756A\u53F7\u306E\u4E01\u76EE\u3078\u79FB\u308A\u307E\u3059\u3002</p><div class="fr" role="group" aria-label="\u753A\u306E\u540D\u524D\u306E\u6700\u521D\u306E\u6587\u5B57">'+H.map(ct=>'<button type="button" class="k" data-j="'+ct+'">'+ct+"</button>").join("")+"</div>"+J}function uh(){Xt("#fq").value="",co(),ch(Xt("#fv")),Xt("#fv .scr").scrollTop=0,t||Xt("#fq").focus({preventScroll:!0}),En.p||(ln.places?(En.p=null,ln.places(d=>{En.p=d||void 0,An===Xt("#fv")&&co()})):(En.p=void 0,co()))}function fh(d){if(!d)return;let w=c.mode&&!c.roof;As(),document.activeElement&&document.activeElement.blur(),w?ao(d.x,d.y):d.f?Ea(d.x,d.y,d.h):ao(d.x,d.y-45,hh,100),Tn.to=d,Tn.car=w}if(Xt("#tb").addEventListener("click",uh),Xt("#fx").addEventListener("click",As),Xt("#fq").addEventListener("input",co),Xt("#fq").addEventListener("keydown",d=>{d.key==="Enter"&&!d.isComposing&&d.keyCode!==229&&Xt("#fq").value.trim()&&En.g[0]&&(d.preventDefault(),fh(En.g[0]))}),Xt("#ft-t").addEventListener("click",d=>{let w=d.target.closest("[data-t]");w&&(En.tab=w.dataset.t,Xt("#fq").value="",co())}),Xt("#fb").addEventListener("click",d=>{let w=d.target.closest("[data-f]"),G=d.target.closest("[data-j]");if(w)fh(En.g[w.dataset.f]);else if(G){let Y=Xt("#fv .scr"),H=Xt('#fb [data-h="'+G.dataset.j+'"]');Y.scrollTop+=H.getBoundingClientRect().top-Y.getBoundingClientRect().top-8}}),Xt("#mb").addEventListener("click",Wm),Xt("#ln").addEventListener("change",d=>{R=d.target.checked}),Xt("#mx").addEventListener("click",As),Xt("#vw").addEventListener("click",()=>ba((tn+1)%3)),Xt("#nt").addEventListener("click",()=>lh(!ah)),t){let d=Xt("#bk");Xt("#ped").prepend(d),d.addEventListener("pointerdown",w=>{w.preventDefault(),Aa()})}else Xt("#bk").addEventListener("click",Aa);Xt("#qt").addEventListener("click",Nf),Xt("#ph").addEventListener("click",()=>{Df(),Bt(Xn?0:1-Wn),Xn=!1,Qt()}),Xt("#zi").addEventListener("click",()=>Dt(1/1.35)),Xt("#zo").addEventListener("click",()=>Dt(1.35));for(let d of[Xt("#gl"),va])d.addEventListener("wheel",w=>{w.preventDefault(),tn!==1&&Dt(Math.exp(Wt(w.deltaY,-60,60)*.004))},{passive:!1});{let d=new Map,w=0;for(let G of[Xt("#gl"),va]){let Y=()=>{let[H,J]=[...d.values()];return Math.hypot(H[0]-J[0],H[1]-J[1])};G.addEventListener("pointerdown",H=>{d.set(H.pointerId,[H.clientX,H.clientY]),d.size===2&&(w=Y())}),G.addEventListener("pointermove",H=>{if(d.has(H.pointerId)&&(d.set(H.pointerId,[H.clientX,H.clientY]),d.size===2&&tn!==1)){let J=Y();w>10&&J>10&&Dt(w/J),w=J}});for(let H of["pointerup","pointercancel","pointerleave"])G.addEventListener(H,J=>d.delete(J.pointerId))}}function dh(d){Xt("#cd-b").innerHTML='<div class="cd-h"><span class="cd-i" style="--c:'+Ti(d.c||"#14523a")+'">'+d.svg+'</span><div><span class="cd-k">'+Ti(d.k)+"</span><h2>"+Ti(d.n)+"</h2></div></div>"+(d.t?"<p>"+Ti(d.t)+"</p>":"")+(d.ad?"<dl><dt>\u4F4F\u6240</dt><dd>"+Ti(d.ad)+"</dd></dl>":"")+(d.i&&ln.open?'<button type="button" class="go">\u5730\u56F3\u3067\u8A73\u3057\u304F\u898B\u308B</button>':"");let w=Xt("#cd-b .go");w&&w.addEventListener("click",()=>ln.open(d.i)),ch(Xt("#cd"))}Xt("#cx").addEventListener("click",As),Xt("#cd").addEventListener("click",d=>{d.target.id==="cd"&&As()}),Xt("#cd").addEventListener("touchend",d=>{d.target.id==="cd"&&As()});let Ff=0,ph=performance.now(),mh=0,Ra=0,Pa=0,gh=0,vr=0,xh=0,ho=0,Of=0,Bf=0,zf=0;function qm(d){if(d>25){xh=0,vr++,s>.9&&vr>1?(s=Math.max(.9,s-.25),h=!0,vr=0):s<=.9&&d>27&&vr>2&&(Ia.set(120,Math.max(300,Ia.y-80)),vr=0);return}vr=0,d<18.5&&s<n&&zf<3&&++xh>7&&(xh=0,zf++,s=Math.min(n,s+.25),h=!0)}let Ia=ge.uFogR.value.clone();function kf(d){for(mh+=d;mh>=1/90;)vt(1/90),mh-=1/90;Ke(d),ue(d,ho)}let vh=0,La=0,_r=0,Ym=0;function _h(d){Hi+=(gr-Hi)*($e?1:1-Math.exp(-d*9));let w=Wn===0&&ht.start()&&rt.start(),G=tn===2,Y=c.h,H=c.mode&&c.roof&&yt(c.x,c.y,Y)?1:1-Wt((Y-5)/16,0,1),J=Y+(G?C():0),ct=Ia.y/620;if(ge.uCut.value=tn===1||c.mode&&!G?0:1,ge.uLow.value+=(H-ge.uLow.value)*($e?1:Math.min(1,d*5)),ge.uPho.value+=((w?1:0)-ge.uPho.value)*Math.min(1,d*6),ge.uFogR.value.set((300+J*1.8)*ct,(820+J*3)*ct),w){if(vh-=d,vh<=0){vh=.12;let _t=G?C()*.4:Math.min(260,110+Y*.7);La=c.x+Math.cos(bn)*_t,_r=c.y+Math.sin(bn)*_t,ht.near(La,_r,Math.min(ht.R,(260+J*1.5)*(c.v>45?.6:1))),rt.near(La,_r,Math.min(rt.R,900+J*4));let[Vt,Zt]=ht.count(),[se]=rt.count();!Xn&&Vt+se===0&&Zt>=5&&(Xn=!0,Qt())}ht.flush(4),rt.flush(3),ht.pos(_r),rt.pos(_r),ge.uPc.value.set(La,-_r,ht.R,rt.R)}if(at.visible=G&&Hi>1.5,at.visible){at.position.set(c.x,et(),-c.y),at.rotation.y=c.a;let _t=C()/Math.sin($())*(o.aspect<1?.03:.024);at.scale.set(_t,1,_t)}{let _t=R?tn===2?1:c.mode?0:Wt((c.h-9)/16,0,1):0;I.set(I.get()+(_t-I.get())*Math.min(1,d*5))}let ft=Wt(c.tm/.28,.25,1);ut.scale.setScalar(lt*ft),bt.scale.setScalar(ft);let st=et();if(f.at(c.x,c.y),c.mode){bt.position.set(c.x,st,-c.y),bt.rotation.y=c.a,bt.rotation.z=c.pz,bt.rotation.x=-c.rl;let _t=bt.children[0];_t.rotation.x+=(Wt(c.st*c.v*.0055,-.05,.05)-_t.rotation.x)*.12;for(let[Vt,Zt,se]of Lt)se&&(Vt.rotation.y=-c.st*.5),Zt.rotation.z-=c.v*d/.31}ut.position.set(c.x,st,-c.y),ut.rotation.y=c.a;let St=Math.min(1,d*5),pt=Wt(Jt.f+(U.up?1:0)-(U.dn?1:0),-1,1),Z=Y-c.g>.3;nt.rotation.z+=((Z?-c.v*.0055-pt*.075:0)-nt.rotation.z)*St,nt.rotation.x+=((Z?-c.w*(.06+Math.abs(c.v)*.0075)+c.s*.014:0)-nt.rotation.x)*St,nt.position.y=Z?Math.sin(ho*1.7)*.07:0,c.rot+=((Z||c.auto===2||c.vh>0?1:.6)-c.rot)*Math.min(1,d*.9),ie.rotation.y+=d*27*c.rot,ce.rotation.z+=d*40*c.rot,fe.opacity=.17*c.rot;{let _t=c.g,Vt=1.5+Math.min(3,(Y-_t)*.025);if(de.position.set(c.x,c.mode?st+.05:st-Y+_t+.3,-c.y),c.mode)de.rotation.set(-c.rl,c.a,c.pz,"YZX");else{let Zt=_t<.4?f.sl(c.x,c.y,Vt):[0,0];de.rotation.set(Math.atan(Zt[1]),0,Math.atan(Zt[0]),"YZX")}c.mode?de.scale.set(2.05,1,.98):de.scale.set(Vt,1,Vt),de.material.opacity=(.4-Math.min(.2,(Y-_t)*.0016))*(1-ge.uN.value*.6)}pa(d),u.position.copy(o.position),ge.uCar.value.set(c.x,st,-c.y),ge.uDir.value.set(Math.cos(c.a),-Math.sin(c.a)),ge.uTime.value=ho;{let _t=7+Y*.6;ge.uSpot.value.set(c.x+Math.cos(c.a)*_t,-(c.y+Math.sin(c.a)*_t),8+Y*.24,c.mode?-1:Wt(1.25-Y/260,.3,1)),ge.uBrake.value=c.mode&&(U.dn||Jt.f<-.2)?1:0}let Mt=ge.uN.value+(wa-ge.uN.value)*Math.min(1,d*2.5);ge.uN.value=Math.abs(Mt-wa)<.004?wa:Mt,ge.uFog.value.copy(Hm).lerp(Vm,ge.uN.value);{let _t=(ge.uPho.value<.5||H>.4)&&ge.uN.value<.98;V.near(o.position,d,Wn===0&&!Xn,_t&&H>.4),(Ym++&7)===0&&(P.show(o.position.x,-o.position.z,Math.max(0,o.position.y-f.G(o.position.x,-o.position.z)),_t,Wn===0&&!Xn),V.show(o.position.x,-o.position.z,Wn===0&&!Xn),x.shadow(_t),S.visible=_t,I.show(o.position.x,-o.position.z))}e.render(r,o)}function Gf(d,w){Xt("#kmh").textContent=Math.round(Math.hypot(c.v,c.mode?0:c.s)*3.6),Xt("#alt").textContent=Math.round(c.h),d-_f>170&&(_f=d,bf()),wf(),d-Cf>260&&(Cf=d,km()),d>gf&&(gf=d+2500,Fm()),d>Ff&&(Ff=d+(t?48:24),Tf()),d>Of&&c.edge&&(Of=d+6e3,Hs("3D\u3067\u898B\u3089\u308C\u308B\u306E\u306F\u3001\u677F\u6A4B\u533A\u306E\u4E2D\u3067\u3059",2600)),c.edge=!1,!c.mode&&d>Bf&&c.wall&&d-c.wall<200&&(Jt.f||U.up)&&(Bf=d+7e3,Hs(t?"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002\u300C\u4E0A\u6607\u300D\u3067\u8D8A\u3048\u3089\u308C\u307E\u3059":"\u5EFA\u7269\u306B\u5F53\u305F\u3063\u3066\u3044\u307E\u3059\u3002W\u30AD\u30FC\u3067\u4E0A\u6607\u3059\u308B\u3068\u8D8A\u3048\u3089\u308C\u307E\u3059",3e3))}function Hf(d){if(yh)return;requestAnimationFrame(Hf);let w=Math.max(0,d-ph);ph=d;let G=Math.min(.05,w/1e3);if(ho+=G,Wf(G),Tn&&Sh(),h&&(h=!1,l(),An===Xt("#cd")&&_h(0)),An!==Xt("#cd")&&(!An&&!Tn?kf(G):(Ke(G),ue(G,ho)),_h(G),Gf(d,G)),w<400&&(Pa+=w,gh++,Pa>1e3)){let Y=Pa/gh;Ra=1e3/Y,!An&&!Tn&&!document.hidden&&!window.__noq&&qm(Y),Pa=0,gh=0}}let yh=!1,Mh=0,Vf=t?620:860;function Wf(d){if(Mh-=d,Mh<=0){Mh=.15;let w=Math.min(1,Math.abs(c.v)/40);P.want(c.x,c.y,(Vf+Math.min(c.h,300)*(t?.5:1.1))*Wt(Ia.y/620,.6,1),Math.cos(c.a)*w,Math.sin(c.a)*w),f.want(c.x,c.y,Math.min(3e3,ge.uFogR.value.y+300)),Wn===0&&!Xn&&V.want(c.x+Math.cos(bn)*150,c.y+Math.sin(bn)*150,Vf+100)}P.step(Tn?6:1)}function Sh(){let d=[[0,0],[170,0],[-170,0],[0,170],[0,-170]],w=performance.now()-Tn.t,G=f.ready(Tn.x,Tn.y)||w>9e3,Y=d.filter(st=>P.ready(Tn.x+st[0],Tn.y+st[1])).length+(G?1:0);if(Xt("#load p").textContent=(Tn.to?Tn.to.n+"\u3078\u79FB\u3063\u3066\u3044\u307E\u3059\u2026 ":"\u8857\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u2026 ")+Math.round(Y/(d.length+1)*100)+"%",Y<=d.length&&w<2e4)return;let H=Tn;Tn=null;let J=H.to&&!H.to.f?H.to:null,ct=J?(st,St)=>(Pf(st,St)||"").startsWith(J.n):null,ft={x:H.x,y:H.y,a:H.a};if(H.a===void 0){ft=ct?ki(H.x,H.y,void 0,260,ct):null;let st=ft&&ft.ok?ct:null;if(st||(ft=ki(H.x,H.y)),H.car&&ft.ok&&(H.to.x-ft.x)*Math.cos(ft.a)+(H.to.y-ft.y)*Math.sin(ft.a)<-3){let St=ki(H.x,H.y,ft.a+Math.PI,260,st);St.ok&&(ft=St)}if(st&&!st(ft.x,ft.y)){let St=ki(H.x,H.y,ft.a+Math.PI,260,st);St.ok&&st(St.x,St.y)&&(ft=St)}}else if(ct){let st=[45,30,15,0].find(St=>ct(J.x,J.y-St));ft.y=J.y-(st===void 0?45:st)}dr({x:ft.x,y:ft.y,a:ft.a,h:H.h}),H.car&&ft.ok&&(c.h=.5,Ht(1)),Xt("#load").hidden=!0,H.to&&Hs(H.to.n+"\u306B\u7740\u304D\u307E\u3057\u305F"+(H.car&&!ft.ok?"\u3002\u8FD1\u304F\u306B\u8ECA\u306E\u5165\u308C\u308B\u9053\u304C\u306A\u3044\u306E\u3067\u3001\u30D8\u30EA\u306B\u66FF\u3048\u307E\u3057\u305F":""),2800),Sh.t||(Sh.t=1,ba(0),Hs(t?"\u5DE6\u4E0B\u306E\u4E38\u3092\u52D5\u304B\u3057\u305F\u65B9\u3078\u98DB\u3073\u307E\u3059\u3002\u300C\u7740\u9678\u300D\u3092\u62BC\u3059\u3068\u3001\u3059\u3050\u964D\u308A\u3066\u8ECA\u306B\u306A\u308A\u307E\u3059":"\u2191 \u524D\u3078\u3001\u2190 \u2192 \u5411\u304D\u3001W \u4E0A\u6607\u3001S \u4E0B\u964D\u3002R\u30AD\u30FC\u3067\u3059\u3050\u7740\u9678\u3057\u3066\u3001\u8ECA\u306B\u306A\u308A\u307E\u3059",6500),ln.go&&ln.go())}window.__quit=()=>{yh=!0;try{P.end(),f.end(),pm(),e.dispose(),e.forceContextLoss()}catch{}},Xt("#gl").addEventListener("webglcontextlost",d=>{d.preventDefault(),yh||pf("3D\u306E\u8868\u793A\u304C\u6B62\u307E\u308A\u307E\u3057\u305F\u3002\u5730\u56F3\u306B\u623B\u3063\u3066\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}),Qt();{let d=ln.at,w=d?Yc(d[0],d[1]):null;if(w&&!q(w[0],w[1])){let G=bs||ln.z===void 0||ln.z>=15?null:Me.filter(Y=>Y.k==="eki").sort((Y,H)=>Math.hypot(Y.x-w[0],Y.y-w[1])-Math.hypot(H.x-w[0],H.y-w[1]))[0];G?Ea(G.x,G.y,G.h):bs?Ea(w[0],w[1],0):ao(w[0],w[1],hh,90)}else bs="",Ea(Ta[0].x,Ta[0].y,Ta[0].h)}requestAnimationFrame(Hf),window.__d={HG:f,WO:V,alt:et,surfA:Q,fv:uh,travel:fh,FV:En,goal:lo,pick:bf,mv:wf,scene:r,car:c,inp:Jt,key:U,put:dr,snap:ki,setView:ba,night:lh,close:As,card:dh,segs0:T,CROSS:_,TA:he,TB:j,U:ge,cam:o,R:e,sim:kf,draw:_h,hud:Gf,stream:Wf,jump:ao,step:vt,back:Aa,shown:()=>vf,ray:W,near2:Ve,BR:y,DK:x,WD:P,top:dt,SPOT:Ta,P1:ht,P2:rt,toCar:Ht,toHeli:Ae,surf:mt,inB:Gt,cross:Rt,spine:zt,ST:I,RN:Ss,lines:If,gz:d=>d?ls=d:ls,setPhoto:Bt,zoom:Dt,LS:Me,FE:ke,gOk:()=>Ma,zset:d=>{gr=Hi=d},pm:()=>Wn,fps:()=>Ra,pr:()=>s,go:()=>Tn,base:i,main:m,fence:q,open0:jn,MT:M,TJ:v,minimap:Tf,items:()=>xa}}})();
