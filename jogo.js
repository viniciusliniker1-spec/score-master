var f0=Object.defineProperty;var p0=(i,t)=>{for(var e in t)f0(i,e,{get:t[e],enumerable:!0})};var Zd=0,Ph=1,Qd=2;var Ss=1,jd=2,pa=3,_i=0,en=1,De=2,Ts=0,ma=1,Mr=2,Ih=3,Lh=4,tf=5;var ws=100,ef=101,nf=102,sf=103,af=104,rf=200,of=201,lf=202,cf=203,Dh=204,Nh=205,hf=206,uf=207,df=208,ff=209,pf=210,mf=211,gf=212,vf=213,xf=214,zo=0,Bo=1,ko=2,na=3,Go=4,Vo=5,Ho=6,Wo=7,pl=0,_f=1,yf=2,Bn=0,Uh=1,Fh=2,Oh=3,br=4,zh=5,Bh=6,kh=7,Mh="attached",Mf="detached",Gh=300,Li=301,Qi=302,Sr=303,Tr=304,Un=1e3,Jn=1001,qo=1002,Oe=1003,ml=1004;var Vh=1005;var Je=1006,bf=1007;var Di=1008;var En=1009,Hh=1010,Wh=1011,ga=1012,gl=1013,kn=1014,Rn=1015,Cn=1016,vl=1017,xl=1018,As=1020,qh=35902,$h=35899,Xh=1021,Jh=1022,Zn=1023,gi=1026,yi=1027,_l=1028,yl=1029,ji=1030,Ml=1031;var bl=1033,wr=33776,Ar=33777,Er=33778,Rr=33779,Sl=35840,Tl=35841,wl=35842,Al=35843,El=36196,Rl=37492,Cl=37496,Pl=37488,Il=37489,Cr=37490,Ll=37491,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Ol=37812,zl=37813,Bl=37814,kl=37815,Gl=37816,Vl=37817,Hl=37818,Wl=37819,ql=37820,$l=37821,Xl=36492,Jl=36494,Yl=36495,Kl=36283,Zl=36284,Pr=36285,Ql=36286;var Za=2300,$o=2301,Fo=2302,bh=2303,Sh=2400,Th=2401,wh=2402;var Sf=3200;var Ir=0,Tf=1,Tn="",Fe="srgb",Qa="srgb-linear",ja="linear",ye="srgb";var Oo=7680;var wf=519,Af=512,Ef=513,Rf=514,Yh=515,Cf=516,Pf=517,Kh=518,Zh=519,Qh=35044;var jh="300 es",Yn=2e3,ia=2001;function m0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var g0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(g0.Float16Array=Float16Array);function v0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){let i=tr("canvas");return i.style.display="block",i}var md={},sa=null;function er(...i){let t="THREE."+i.shift();sa?sa("log",t,...i):console.log(t,...i)}function Lf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=Lf(i);let t="THREE."+i.shift();if(sa)sa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=Lf(i);let t="THREE."+i.shift();if(sa)sa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mi(...i){let t=i.join(" ");t in md||(md[t]=!0,Ht(...i))}function Df(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}var Nf={[zo]:zo,[ko]:Ho,[Go]:Go,[na]:Vo,[Bo]:Bo,[Ho]:ko,[Wo]:Wo,[Vo]:na},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,Xo=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function x0(i,t){return(i%t+t)%t}function Yc(i,t,e){return(1-e)*i+e*t}function jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ff(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var su=class su{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};su.prototype.isVector2=!0;var It=su,Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=a[r+0],h=a[r+1],p=a[r+2],x=a[r+3];if(f!==x||l!==d||c!==h||u!==p){let m=l*d+c*h+u*p+f*x;m<0&&(d=-d,h=-h,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);g=Math.sin(g*_)/T,o=Math.sin(o*_)/T,l=l*g+d*o,c=c*g+h*o,u=u*g+p*o,f=f*g+x*o}else{l=l*g+d*o,c=c*g+h*o,u=u*g+p*o,f=f*g+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,r){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=a[r],d=a[r+1],h=a[r+2],p=a[r+3];return t[e]=o*p+u*f+l*h-c*d,t[e+1]=l*p+u*d+c*f-o*h,t[e+2]=c*p+u*h+o*d-l*f,t[e+3]=u*p-o*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(a/2),d=l(n/2),h=l(s/2),p=l(a/2);switch(r){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(a-c)*h,this._z=(r-s)*h}else if(n>o&&n>f){let h=2*Math.sqrt(1+n-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(a+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-n-f);this._w=(a-c)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-o);this._w=(r-s)/h,this._x=(a+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-n*c,this._z=a*u+r*c+n*l-s*o,this._w=r*u-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},au=class au{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),u=2*(o*e-a*s),f=2*(a*n-r*e);return this.x=e+l*c+r*f-o*u,this.y=n+l*u+o*c-a*f,this.z=s+l*f+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};au.prototype.isVector3=!0;var G=au,Kc=new G,gd=new Ve,ru=class ru{constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=a,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],T=s[4],M=s[7],S=s[2],y=s[5],v=s[8];return a[0]=r*x+o*_+l*S,a[3]=r*m+o*T+l*y,a[6]=r*g+o*M+l*v,a[1]=c*x+u*_+f*S,a[4]=c*m+u*T+f*y,a[7]=c*g+u*M+f*v,a[2]=d*x+h*_+p*S,a[5]=d*m+h*T+p*y,a[8]=d*g+h*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*a*u+n*o*l+s*a*c-s*r*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*r-o*c,d=o*l-u*a,h=c*a-r*l,p=e*f+n*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*r)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*a-o*e)*x,t[6]=h*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ru.prototype.isMatrix3=!0;var Yt=ru,Zc=new Yt,vd=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _0(){let i={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ye&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tn?ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qa]:{primaries:t,whitePoint:n,transfer:ja,toXYZ:vd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:vd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var le=_0();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ea(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=tr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ii(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},y0=0,aa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Qc(s[r].image)):a.push(Qc(s[r]))}else a=Qc(s);n.url=a}return e||(t.images[this.uuid]=n),n}};function Qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var M0=0,jc=new G,He=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,a=Je,r=Di,o=Zn,l=En,c=i.DEFAULT_ANISOTROPY,u=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ts(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Un:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Un:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Gh;He.DEFAULT_ANISOTROPY=1;var ou=class ou{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(h+1)/2,S=(g+1)/2,y=(u+d)/4,v=(f+x)/4,b=(p+m)/4;return T>M&&T>S?T<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(T),s=y/n,a=v/n):M>S?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=y/s,a=b/s):S<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(S),n=v/a,s=b/a),this.set(n,s,a,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ou.prototype.isVector4=!0;var fe=ou,Yo=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new He({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new aa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends Yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nr=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fl=class fl{constructor(t,e,n,s,a,r,o,l,c,u,f,d,h,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,u,f,d,h,p,x,m)}set(t,e,n,s,a,r,o,l,c,u,f,d,h,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),a=1/zs.setFromMatrixColumn(t,1).length(),r=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let d=r*u,h=r*f,p=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+h*c,e[10]=r*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,p=c*u,x=c*f;e[0]=d+x*o,e[4]=p*o-h,e[8]=r*c,e[1]=r*f,e[5]=r*u,e[9]=-o,e[2]=h*o-p,e[6]=x+d*o,e[10]=r*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,p=c*u,x=c*f;e[0]=d-x*o,e[4]=-r*f,e[8]=p+h*o,e[1]=h+p*o,e[5]=r*u,e[9]=x-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let d=r*u,h=r*f,p=o*u,x=o*f;e[0]=l*u,e[4]=p*c-h,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=h*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,h=r*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-d*f,e[8]=p*f+h,e[1]=f,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=r*l,h=r*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+x,e[5]=r*u,e[9]=h*f-p,e[2]=p*f-h,e[6]=o*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b0,t,S0)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Hi.crossVectors(n,Dn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Hi.crossVectors(n,Dn)),Hi.normalize(),ao.crossVectors(Dn,Hi),s[0]=Hi.x,s[4]=ao.x,s[8]=Dn.x,s[1]=Hi.y,s[5]=ao.y,s[9]=Dn.y,s[2]=Hi.z,s[6]=ao.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],T=n[7],M=n[11],S=n[15],y=s[0],v=s[4],b=s[8],R=s[12],E=s[1],C=s[5],L=s[9],P=s[13],D=s[2],k=s[6],B=s[10],U=s[14],V=s[3],O=s[7],X=s[11],at=s[15];return a[0]=r*y+o*E+l*D+c*V,a[4]=r*v+o*C+l*k+c*O,a[8]=r*b+o*L+l*B+c*X,a[12]=r*R+o*P+l*U+c*at,a[1]=u*y+f*E+d*D+h*V,a[5]=u*v+f*C+d*k+h*O,a[9]=u*b+f*L+d*B+h*X,a[13]=u*R+f*P+d*U+h*at,a[2]=p*y+x*E+m*D+g*V,a[6]=p*v+x*C+m*k+g*O,a[10]=p*b+x*L+m*B+g*X,a[14]=p*R+x*P+m*U+g*at,a[3]=_*y+T*E+M*D+S*V,a[7]=_*v+T*C+M*k+S*O,a[11]=_*b+T*L+M*B+S*X,a[15]=_*R+T*P+M*U+S*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*h-c*d,T=o*h-c*f,M=o*d-l*f,S=r*h-c*u,y=r*d-l*u,v=r*f-o*u;return e*(x*_-m*T+g*M)-n*(p*_-m*S+g*y)+s*(p*T-x*S+g*v)-a*(p*M-x*y+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(r*u-o*c)-n*(a*u-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-n*r,T=e*l-s*r,M=e*c-a*r,S=n*l-s*o,y=n*c-a*o,v=s*c-a*l,b=u*x-f*p,R=u*m-d*p,E=u*g-h*p,C=f*m-d*x,L=f*g-h*x,P=d*g-h*m,D=_*P-T*L+M*C+S*E-y*R+v*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=(o*P-l*L+c*C)*k,t[1]=(s*L-n*P-a*C)*k,t[2]=(x*v-m*y+g*S)*k,t[3]=(d*y-f*v-h*S)*k,t[4]=(l*E-r*P-c*R)*k,t[5]=(e*P-s*E+a*R)*k,t[6]=(m*M-p*v-g*T)*k,t[7]=(u*v-d*M+h*T)*k,t[8]=(r*L-o*E+c*b)*k,t[9]=(n*E-e*L-a*b)*k,t[10]=(p*y-x*M+g*_)*k,t[11]=(f*M-u*y-h*_)*k,t[12]=(o*R-r*C-l*b)*k,t[13]=(e*C-n*R+s*b)*k,t[14]=(x*T-p*S-m*_)*k,t[15]=(u*S-f*T+d*_)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,u=r+r,f=o+o,d=a*c,h=a*u,p=a*f,x=r*u,m=r*f,g=o*f,_=l*c,T=l*u,M=l*f,S=n.x,y=n.y,v=n.z;return s[0]=(1-(x+g))*S,s[1]=(h+M)*S,s[2]=(p-T)*S,s[3]=0,s[4]=(h-M)*y,s[5]=(1-(d+g))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(p+T)*v,s[9]=(m-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();a<0&&(r=-r),si.copy(this);let c=1/r,u=1/o,f=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,e.setFromRotationMatrix(si),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Yn,l=!1){let c=this.elements,u=2*a/(e-t),f=2*a/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),p,x;if(l)p=a/(r-a),x=r*a/(r-a);else if(o===Yn)p=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===ia)p=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Yn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),h=-(n+s)/(n-s),p,x;if(l)p=1/(r-a),x=r/(r-a);else if(o===Yn)p=-2/(r-a),x=-(r+a)/(r-a);else if(o===ia)p=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fl.prototype.isMatrix4=!0;var Jt=fl,zs=new G,si=new Jt,b0=new G(0,0,0),S0=new G(1,1,1),Hi=new G,ao=new G,Dn=new G,_d=new Jt,yd=new Ve,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yd.setFromEuler(this),this.setFromQuaternion(yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},T0=0,Md=new G,Bs=new Ve,Ai=new Jt,ro=new G,ka=new G,w0=new G,A0=new Ve,bd=new G(1,0,0),Sd=new G(0,1,0),Td=new G(0,0,1),wd={type:"added"},E0={type:"removed"},ks={type:"childadded",child:null},th={type:"childremoved",child:null},eh=!0,nh=!0,ln=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new vn,n=new Ve,s=new G(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Yt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=eh,this.matrixWorldAutoUpdate=nh,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(bd,t)}rotateY(t){return this.rotateOnAxis(Sd,t)}rotateZ(t){return this.rotateOnAxis(Td,t)}translateOnAxis(t,e){return Md.copy(t).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bd,t)}translateY(t){return this.translateOnAxis(Sd,t)}translateZ(t){return this.translateOnAxis(Td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(ka,ro,this.up):Ai.lookAt(ro,ka,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),ks.child=t,this.dispatchEvent(ks),ks.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E0),th.child=t,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,w0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,A0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),f=r(t.shapes),d=r(t.skeletons),h=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nh=t}};ln.DEFAULT_UP=new G(0,1,0);var bn=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},R0={type:"move"},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},ds={h:0,s:0,l:0};function ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=x0(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=ih(r,a,t+1/3),this.g=ih(r,a,t),this.b=ih(r,a,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(a){a!==void 0&&parseFloat(a)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=ea(t.r),this.g=ea(t.g),this.b=ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return le.workingToColorSpace(gn.copy(this),t),Math.round(ce(gn.r*255,0,255))*65536+Math.round(ce(gn.g*255,0,255))*256+Math.round(ce(gn.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,a=gn.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=u<=.5?f/(r+o):f/(2-r-o),r){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Fe){le.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(ds),ai.s===0&&(ai.h=ds.h),ds.s===0&&(ds.h=ai.h);let n=Yc(ai.h,ds.h,e),s=Yc(ai.s,ds.s,e),a=Yc(ai.l,ds.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Lt;Lt.NAMES=Of;var sr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fn=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new G,Ei=new G,sh=new G,Ri=new G,Gs=new G,Vs=new G,Ad=new G,ah=new G,rh=new G,oh=new G,lh=new fe,ch=new fe,hh=new fe,oa=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){ri.subVectors(s,e),Ei.subVectors(n,e),sh.subVectors(t,e);let r=ri.dot(ri),o=ri.dot(Ei),l=ri.dot(sh),c=Ei.dot(Ei),u=Ei.dot(sh),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;let d=1/f,h=(c*l-o*u)*d,p=(r*u-o*l)*d;return a.set(1-h-p,p,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ri.x),l.addScaledVector(r,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(t,e),ch.fromBufferAttribute(t,n),hh.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(lh,a.x),r.addScaledVector(ch,a.y),r.addScaledVector(hh,a.z),r}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Ei.subVectors(t,e),ri.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ri.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,a=this.c,r,o;Gs.subVectors(s,n),Vs.subVectors(a,n),ah.subVectors(t,n);let l=Gs.dot(ah),c=Vs.dot(ah);if(l<=0&&c<=0)return e.copy(n);rh.subVectors(t,s);let u=Gs.dot(rh),f=Vs.dot(rh);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),e.copy(n).addScaledVector(Gs,r);oh.subVectors(t,a);let h=Gs.dot(oh),p=Vs.dot(oh);if(p>=0&&h<=p)return e.copy(a);let x=h*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Vs,o);let m=u*p-h*f;if(m<=0&&f-u>=0&&h-p>=0)return Ad.subVectors(a,s),o=(f-u)/(f-u+(h-p)),e.copy(s).addScaledVector(Ad,o);let g=1/(m+x+d);return r=x*g,o=d*g,e.copy(n).addScaledVector(Gs,r).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,oi):oi.fromBufferAttribute(a,r),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ga),lo.subVectors(this.max,Ga),Hs.subVectors(t.a,Ga),Ws.subVectors(t.b,Ga),qs.subVectors(t.c,Ga),!uh(C0,Hs,Ws,qs,lo)))return!1;Wi.subVectors(Ws,Hs),qi.subVectors(qs,Ws),fs.subVectors(Hs,qs);let e=[0,-Wi.z,Wi.y,0,-qi.z,qi.y,0,-fs.z,fs.y,Wi.z,0,-Wi.x,qi.z,0,-qi.x,fs.z,0,-fs.x,-Wi.y,Wi.x,0,-qi.y,qi.x,0,-fs.y,fs.x,0];return uh(e,Hs,Ws,qs,lo)?(co.crossVectors(Wi,qi),e=[co.x,co.y,co.z],uh(e,Hs,Ws,qs,lo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new G,new G,new G,new G,new G,new G,new G,new G],oi=new G,oo=new ci,Hs=new G,Ws=new G,qs=new G,Wi=new G,qi=new G,fs=new G,Ga=new G,lo=new G,co=new G,ps=new G,C0=[1,0,0,0,1,0,0,0,1];function uh(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){ps.fromArray(i,a);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Xe=new G,ho=new It,P0=0,ve=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ff(t,this.array)}};var ar=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},I0=new ci,Va=new G,dh=new G,An=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):I0.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Va.subVectors(t,this.center);let e=Va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Va,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Va.copy(t.center).add(dh)),this.expandByPoint(Va.copy(t.center).sub(dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},L0=0,Xn=new Jt,fh=new ln,$s=new G,Nn=new ci,Ha=new ci,fi=new G,uo=new G,fo=new G,Be=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(m0(t)?rr:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Yt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return fh.lookAt(t),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let a=e[n];Nn.setFromBufferAttribute(a),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,Nn.min),fo.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){let o=e[a];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(uo.addVectors(Nn.min,Ha.min),fo.addVectors(Nn.max,Ha.max),Nn.expandByPoint(uo),Nn.expandByPoint(fo)):(Nn.expandByPoint(Ha.min),Nn.expandByPoint(Ha.max))}Nn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)fi.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(fi));if(e)for(let a=0,r=e.length;a<r;a++){let o=e[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)fi.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),fi.add($s)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,a=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new G,l[R]=new G;let u=new G,f=new G,d=new G,h=new It,p=new It,x=new It,m=new G,g=new G;function _(R,E,C){c[R]=c[E]=c[C]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),h.fromBufferAttribute(a,R),p.fromBufferAttribute(a,E),x.fromBufferAttribute(a,C),f.sub(u),d.sub(u),p.sub(h),x.sub(h);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(L),o[R].add(m),o[E].add(m),o[C].add(m),l[R].add(g),l[E].add(g),l[C].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,E=T.length;R<E;++R){let C=T[R],L=C.start,P=C.count;for(let D=L,k=Math.min(t.count,L+P);D<k;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new G,S=new G,y=new G,v=new G;function b(R){y.fromBufferAttribute(s,R),v.copy(y);let E=o[R];M.copy(E),M.sub(y.multiplyScalar(y.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),S.crossVectors(v,E);let L=S.dot(l[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new G,a=new G,r=new G,o=new G,l=new G,c=new G,u=new G,f=new G;if(t)for(let d=0,h=t.count;d<h;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),h=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[h++]}return new ve(d,u,f)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,n);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let a=t.morphAttributes;for(let c in a){let u=[],f=a[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,u=r.length;c<u;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ed(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ts()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new G,or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?tc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ff(t,this.data.array)}},ph=new G,D0=new G,N0=new Yt,li=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ph.subVectors(n,e).cross(D0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ph),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||N0.getNormalMatrix(t),s=this.coplanarPoint(ph).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},U0=0,hi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=ma,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Nh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(e){let a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},la=class extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xs,Wa=new G,Js=new G,Ys=new G,Ks=new It,qa=new It,zf=new Jt,po=new G,$a=new G,mo=new G,Rd=new It,mh=new It,Cd=new It,lr=class extends ln{constructor(t=new la){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zo(e,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new or(n,3,0,!1)),Xs.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new It(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),zf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ys.z);let n=this.material.rotation,s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));let r=this.center;go(po.set(-.5,-.5,0),Ys,r,Js,s,a),go($a.set(.5,-.5,0),Ys,r,Js,s,a),go(mo.set(.5,.5,0),Ys,r,Js,s,a),Rd.set(0,0),mh.set(1,0),Cd.set(1,1);let o=t.ray.intersectTriangle(po,$a,mo,!1,Wa);if(o===null&&(go($a.set(-.5,.5,0),Ys,r,Js,s,a),mh.set(0,1),o=t.ray.intersectTriangle(po,mo,$a,!1,Wa),o===null))return;let l=t.ray.origin.distanceTo(Wa);l<t.near||l>t.far||e.push({distance:l,point:Wa.clone(),uv:oa.getInterpolation(Wa,po,$a,mo,Rd,mh,Cd,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function go(i,t,e,n,s,a){Ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qa.x=a*Ks.x-s*Ks.y,qa.y=s*Ks.x+a*Ks.y):qa.copy(Ks),i.copy(t),i.x+=qa.x,i.y+=qa.y,i.applyMatrix4(zf)}var Pi=new G,gh=new G,vo=new G,xo=new G,cr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gh.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),xo.copy(this.origin).sub(gh);let a=t.distanceTo(e)*.5,r=-this.direction.dot(vo),o=xo.dot(this.direction),l=-xo.dot(vo),c=xo.lengthSq(),u=Math.abs(1-r*r),f,d,h,p;if(u>0)if(f=r*l-o,d=r*o-l,p=a*u,f>=0)if(d>=-p)if(d<=p){let x=1/u;f*=x,d*=x,h=f*(f+r*d+2*o)+d*(r*f+d+2*l)+c}else d=a,f=Math.max(0,-(r*d+o)),h=-f*f+d*(d+2*l)+c;else d=-a,f=Math.max(0,-(r*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-r*a+o)),d=f>0?-a:Math.min(Math.max(-a,-l),a),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-a,-l),a),h=d*(d+2*l)+c):(f=Math.max(0,-(r*a+o)),d=f>0?a:Math.min(Math.max(-a,-l),a),h=-f*f+d*(d+2*l)+c);else d=r>0?-a:a,f=Math.max(0,-(r*d+o)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gh).addScaledVector(vo,d),h}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(a=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(a=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-r.x,d=t.y-r.y,h=t.z-r.z,p=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=n.x-r.x,_=n.y-r.y,T=n.z-r.z,M=Math.abs(l),S=Math.abs(c),y=Math.abs(u),v,b,R,E,C,L,P,D,k,B,U,V;if(M>=S&&M>=y?(R=l,L=f,k=p,V=g,l>=0?(v=c,b=u,E=d,C=h,P=x,D=m,B=_,U=T):(v=u,b=c,E=h,C=d,P=m,D=x,B=T,U=_)):S>=y?(R=c,L=d,k=x,V=_,c>=0?(v=u,b=l,E=h,C=f,P=m,D=p,B=T,U=g):(v=l,b=u,E=f,C=h,P=p,D=m,B=g,U=T)):(R=u,L=h,k=m,V=T,u>=0?(v=l,b=c,E=f,C=d,P=p,D=x,B=g,U=_):(v=c,b=l,E=d,C=f,P=x,D=p,B=_,U=g)),R===0)return null;let O=v/R,X=b/R,at=1/R,nt=E-O*L,Et=C-X*L,Y=P-O*k,Q=D-X*k,it=B-O*V,Mt=U-X*V,Z=it*Q-Mt*Y,st=nt*Mt-Et*it,ct=Y*Et-Q*nt;if(s){if(Z<0||st<0||ct<0)return null}else if((Z<0||st<0||ct<0)&&(Z>0||st>0||ct>0))return null;let ht=Z+st+ct;if(ht===0)return null;let Vt=at*(Z*L+st*k+ct*V);return(ht>0?Vt<0:Vt>0)?null:this.at(Vt/ht,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pd=new Jt,ms=new cr,_o=new An,Id=new G,yo=new G,Mo=new G,bo=new G,Ld=new G,Dd=new G,Nd=new G,So=new It,To=new It,wo=new It,vh=new fe,Ao=new fe,Ud=new G,Eo=new G,Ut=class extends ln{constructor(t=new Be,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(a,e);let l=this.morphTargetInfluences;if(r&&l){Ao.setScalar(0);for(let c=0,u=r.length;c<u;c++){let f=l[c];f!==0&&(vh.fromBufferAttribute(r[c],e),o?Ao.addScaledVector(vh,f):Ao.addScaledVector(vh.sub(n),f))}n.add(Ao)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(a),ms.copy(t.ray).recast(t.near),!(_o.containsPoint(ms.origin)===!1&&(ms.intersectSphere(_o,Id)===null||ms.origin.distanceToSquared(Id)>(t.far-t.near)**2))&&(Pd.copy(a).invert(),ms.copy(t.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,d=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],_=Math.max(m.start,h.start),T=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,S=T;M<S;M+=3){let y=o.getX(M),v=o.getX(M+1),b=o.getX(M+2);s=Ro(this,g,t,n,c,u,f,y,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=Ro(this,r,t,n,c,u,f,_,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],_=Math.max(m.start,h.start),T=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,S=T;M<S;M+=3){let y=M,v=M+1,b=M+2;s=Ro(this,g,t,n,c,u,f,y,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=p,g=x;m<g;m+=3){let _=m,T=m+1,M=m+2;s=Ro(this,r,t,n,c,u,f,_,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function F0(i,t,e,n,s,a,r,o){let l;if(t.side===en?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===_i,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:i}}function Ro(i,t,e,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,yo),i.getVertexAttribute("position",l,Mo),i.getVertexAttribute("position",c,bo);let u=F0(i,t,e,n,yo,Mo,bo,Ud);if(u){let f=new G;oa.getBarycoord(Ud,yo,Mo,bo,f),s&&(i.getVertexAttribute("uv",o,So),i.getVertexAttribute("uv",l,To),i.getVertexAttribute("uv",c,wo),u.uv=new It().addScaledVector(So,f.x).addScaledVector(To,f.y).addScaledVector(wo,f.z)),a&&(i.getVertexAttribute("uv1",o,So),i.getVertexAttribute("uv1",l,To),i.getVertexAttribute("uv1",c,wo),u.uv1=new It().addScaledVector(So,f.x).addScaledVector(To,f.y).addScaledVector(wo,f.z)),r&&(i.getVertexAttribute("normal",o,Ld),i.getVertexAttribute("normal",l,Dd),i.getVertexAttribute("normal",c,Nd),u.normal=new G().addScaledVector(Ld,f.x).addScaledVector(Dd,f.y).addScaledVector(Nd,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};oa.getNormal(yo,Mo,bo,d.normal),u.face=d,u.barycoord=f}return u}var Xa=new fe,Fd=new fe,Od=new fe,zd=new fe,Ja=new fe,Co=new G,xh=new An,Bd=new Jt,_h=new cr,ca=class extends Ut{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mh,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ci),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Co),this.boundingSphere.expandByPoint(Co)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(s),t.ray.intersectsSphere(xh)!==!1&&(Bd.copy(s).invert(),_h.copy(t.ray).applyMatrix4(Bd),!(this.boundingBox!==null&&_h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_h)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ja.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ja),n.x=Ja.x,n.y=Ja.y,n.z=Ja.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ht("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Fd.fromBufferAttribute(s.attributes.skinIndex,t),Od.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Xa.copy(e),e.set(0,0,0,0)):(Xa.set(e.x,e.y,e.z,1),e.set(0,0,0)),Xa.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=Od.getComponent(a);if(r!==0){let o=Fd.getComponent(a);zd.copy(Xa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(zd,r)}}return e.isVector4&&(e.w=Xa.w),e.applyMatrix4(this.bindMatrixInverse)}},ha=class extends ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},ua=class extends He{constructor(t=null,e=1,n=1,s,a,r,o,l,c=Oe,u=Oe,f,d){super(null,r,o,l,c,u,s,a,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kd=new Jt,O0=new Jt,hr=class i{constructor(t=[],e=[]){this.uuid=ts(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ht("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=t.length;a<r;a++){let o=t[a]?t[a].matrixWorld:O0;kd.multiplyMatrices(o,e[a]),kd.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ua(e,t,t,Zn,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let a=t.bones[n],r=e[a];r===void 0&&(Ht("Skeleton: No bone found with UUID:",a),r=new ha),this.bones.push(r),this.boneInverses.push(new Jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,a=e.length;s<a;s++){let r=e[s];t.bones.push(r.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},vs=class extends ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Jt,Gd=new Jt,Po=[],Vd=new ci,z0=new Jt,Ya=new Ut,Ka=new An,Kn=class extends Ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,z0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Vd.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Ka.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),t.ray.intersectsSphere(Ka)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Zs),Gd.multiplyMatrices(n,Zs),Ya.matrixWorld=Gd,Ya.raycast(t,Po);for(let r=0,o=Po.length;r<o;r++){let l=Po[r];l.instanceId=a,l.object=this,e.push(l)}Po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ua(new Float32Array(s*this.count),s,this.count,_l,Rn));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new An,B0=new It(.5,.5),Io=new G,Xi=class{constructor(t=new li,e=new li,n=new li,s=new li,a=new li,r=new li){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],f=a[5],d=a[6],h=a[7],p=a[8],x=a[9],m=a[10],g=a[11],_=a[12],T=a[13],M=a[14],S=a[15];if(s[0].setComponents(c-r,h-u,g-p,S-_).normalize(),s[1].setComponents(c+r,h+u,g+p,S+_).normalize(),s[2].setComponents(c+o,h+f,g+x,S+T).normalize(),s[3].setComponents(c-o,h-f,g-x,S-T).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,h-d,g-m,S-M).normalize();else if(s[4].setComponents(c-l,h-d,g-m,S-M).normalize(),e===Yn)s[5].setComponents(c+l,h+d,g+m,S+M).normalize();else if(e===ia)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=B0.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hd=new Jt,Qo=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let a=e[s];Hd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(Hd,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ur=class extends He{constructor(t=[],e=Li,n,s,a,r,o,l,c,u){super(t,e,n,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sn=class extends He{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends He{constructor(t,e,n=kn,s,a,r,o=Oe,l=Oe,c,u=gi,f=1){if(u!==gi&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,a,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},dr=class extends ui{constructor(t,e=kn,n=Li,s,a,r=Oe,o=Oe,l,c=gi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,a,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fr=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},On=class i extends Be{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,a,4),p("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function p(x,m,g,_,T,M,S,y,v,b,R){let E=M/v,C=S/b,L=M/2,P=S/2,D=y/2,k=v+1,B=b+1,U=0,V=0,O=new G;for(let X=0;X<B;X++){let at=X*C-P;for(let nt=0;nt<k;nt++){let Et=nt*E-L;O[x]=Et*_,O[m]=at*T,O[g]=D,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[g]=y>0?1:-1,u.push(O.x,O.y,O.z),f.push(nt/v),f.push(1-X/b),U+=1}}for(let X=0;X<b;X++)for(let at=0;at<v;at++){let nt=d+at+k*X,Et=d+at+k*(X+1),Y=d+(at+1)+k*(X+1),Q=d+(at+1)+k*X;l.push(nt,Et,Q),l.push(Et,Y,Q),V+=6}o.addGroup(h,V,R),h+=V,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xs=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let a=[],r=[],o=[],l=[],c=new G,u=new It;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=n+f/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[d]/t+1)/2,u.y=(r[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xi=class i extends Be{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],f=[],d=[],h=[],p=0,x=[],m=n/2,g=0;_(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(h,2));function _(){let M=new G,S=new G,y=0,v=(e-t)/n;for(let b=0;b<=a;b++){let R=[],E=b/a,C=E*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,D=P*l+o,k=Math.sin(D),B=Math.cos(D);S.x=C*k,S.y=-E*n+m,S.z=C*B,f.push(S.x,S.y,S.z),M.set(k,v,B).normalize(),d.push(M.x,M.y,M.z),h.push(P,1-E),R.push(p++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<a;R++){let E=x[R][b],C=x[R+1][b],L=x[R+1][b+1],P=x[R][b+1];(t>0||R!==0)&&(u.push(E,C,P),y+=3),(e>0||R!==a-1)&&(u.push(C,L,P),y+=3)}c.addGroup(g,y,0),g+=y}function T(M){let S=p,y=new It,v=new G,b=0,R=M===!0?t:e,E=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*E,0),d.push(0,E,0),h.push(.5,.5),p++;let C=p;for(let L=0;L<=s;L++){let D=L/s*l+o,k=Math.cos(D),B=Math.sin(D);v.x=R*B,v.y=m*E,v.z=R*k,f.push(v.x,v.y,v.z),d.push(0,E,0),y.x=k*.5+.5,y.y=B*.5*E+.5,h.push(y.x,y.y),p++}for(let L=0;L<s;L++){let P=S+L,D=C+L;M===!0?u.push(D,D+1,P):u.push(D+1,D,P),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pr=class i extends xi{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ke=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,h=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*d-r;for(let T=0;T<c;T++){let M=T*f-a;p.push(M,-_,0),x.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let T=_+c*g,M=_+c*(g+1),S=_+1+c*(g+1),y=_+1+c*g;h.push(T,M,y),h.push(M,S,y)}this.setIndex(h),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mr=class i extends Be{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,d=(e-t)/s,h=new G,p=new It;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=a+m/n*r;h.x=f*Math.cos(g),h.y=f*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,T=_,M=_+n+1,S=_+n+2,y=_+1;o.push(T,M,y),o.push(M,S,y)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _s=class i extends Be{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,u=[],f=new G,d=new G,h=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],T=g/n,M=r+T*o,S=t*Math.cos(M),y=Math.sqrt(t*t-S*S),v=0;g===0&&r===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let R=b/e,E=s+R*a;f.x=-y*Math.cos(E),f.y=S,f.z=y*Math.sin(E),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(R+v,1-T),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let T=u[g][_+1],M=u[g][_],S=u[g+1][_],y=u[g+1][_+1];(g!==0||r>0)&&h.push(T,M,y),(g!==n-1||l<Math.PI)&&h.push(M,S,y)}this.setIndex(h),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gr=class extends hi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Lt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wd(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wd(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function Wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function k0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Bf={clone:Es,merge:xn},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=k0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jo=class extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Te=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ir,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ys=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ir,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tl=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],a=e[n-1];n:{t:{let r;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=e[++n],t<s)break t}r=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=e[--n-1],t>=a)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(s=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)e[r]=n[a+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,n){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Th:a=t,o=2*e-n;break;case wh:a=s.length-2,o=e+s[a]-s[a+1];break;default:a=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:r=t,l=2*n-e;break;case wh:r=1,l=n+s[1]-s[0];break;default:r=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-h)*m+(1.5+h)*x+.5*p,M=h*m-h*x;for(let S=0;S!==o;++S)a[S]=g*r[u+S]+_*r[c+S]+T*r[l+S]+M*r[f+S];return a}},il=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)a[d]=r[c+d]*f+r[l+d]*u;return a}},sl=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends Ji{interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)a[m]=r[c+m]*x+r[l+m]*p;return a}let d=o*2,h=t-1;for(let p=0;p!==o;++p){let x=r[c+p],m=r[l+p],g=h*d+p*2,_=f[g],T=f[g+1],M=t*d+p*2,S=u[M],y=u[M+1],v=W0(n,e,_,S,s);a[p]=kf(v,x,T,y,m)}return a}};function kf(i,t,e,n,s){let a=1-i;return a*a*a*t+3*a*a*i*e+3*a*i*i*n+i*i*i*s}function H0(i,t,e,n,s){let a=1-i;return 3*a*a*(e-t)+6*a*i*(n-e)+3*i*i*(s-n)}function W0(i,t,e,n,s){let a=(i-t)/(s-t);for(let r=0;r<8;r++){let o=kf(a,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=H0(a,t,e,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Lo(t.settings)&&(n.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Za:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case Fo:e=this.InterpolantFactoryMethodSmooth;break;case bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Fo;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Lo(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Lo(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<t;)++a;for(;r!==-1&&n[r]>e;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,a=n.length;a===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){qt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&v0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fo,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[h+p]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let f=o*n,d=r*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++r}}if(a>0){t[r]=t[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function $d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=$o;var Yi=class extends zn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Za;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="color";var ol=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="number";var ll=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ve.slerpFlat(a,0,r,c-o,r,c,l);return a}},vr=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends zn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Za;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,n){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new hl,ul=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,a){n.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ms=class extends da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yh=new Jt,Xd=new G,Jd=new G,xr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xd),Jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yh,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===ia||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Do=new G,No=new Ve,pi=new G,_r=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Do,No,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Do,No,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new G,Yd=new It,Kd=new It,on=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Yd,Kd),e.subVectors(Kd,Yd)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ah=class extends xr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},yr=class extends da{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},bs=class extends _r{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Eh=class extends xr{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Eh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var js=-90,ta=1,fa=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(js,ta,t,e);s.layers=this.layers,this.add(s);let a=new on(js,ta,t,e);a.layers=this.layers,this.add(a);let r=new on(js,ta,t,e);r.layers=this.layers,this.add(r);let o=new on(js,ta,t,e);o.layers=this.layers,this.add(o);let l=new on(js,ta,t,e);l.layers=this.layers,this.add(l);let c=new on(js,ta,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dl=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",q0=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",$0="[^"+eu.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",nu),J0=/(WCOD+)?/.source.replace("WCOD",$0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),Z0=new RegExp("^"+X0+J0+Y0+K0+"$"),Q0=["material","materials","bones","map"],Uo=["__proto__","constructor","prototype"],Rh=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(t){let e=Z0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Q0.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uo.includes(n)||Uo.includes(e.objectIndex)||Uo.includes(s)||Uo.includes(a)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(r[a]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Rh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var lu=class lu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}};lu.prototype.isMatrix2=!0;var Ch=lu;function iu(i,t,e,n){let s=j0(n);switch(e){case Xh:return i*t;case _l:return i*t/s.components*s.byteLength;case yl:return i*t/s.components*s.byteLength;case ji:return i*t*2/s.components*s.byteLength;case Ml:return i*t*2/s.components*s.byteLength;case Jh:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case bl:return i*t*4/s.components*s.byteLength;case wr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Al:return Math.max(i,16)*Math.max(t,8)/4;case Sl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case El:case Rl:case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Cr:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xl:case Jl:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pr:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j0(i){switch(i){case En:case Hh:return{byteLength:1,components:1};case ga:case Wh:case Cn:return{byteLength:2,components:1};case vl:case xl:return{byteLength:2,components:4};case kn:case gl:case Rn:return{byteLength:4,components:1};case qh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cp(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function eg(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,d=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let h=0;for(let p=1;p<d.length;p++){let x=d[h],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++h,d[h]=m)}d.length=h+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:a,remove:r,update:o}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wg=`#define PI 3.141592653589793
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
} // validated`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xg=`#ifdef USE_ANISOTROPY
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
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
#endif`,jg=`uniform sampler2D dfgLUT;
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
}`,tv=`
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uv=`#if defined( USE_POINTS_UV )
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
#endif`,dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mv=`#if defined( USE_MORPHCOLORS )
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
#endif`,gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`#ifdef USE_MORPHTARGETS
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
#endif`,xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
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
#endif`,wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kv=`float getShadowMask() {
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
}`,Gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform float backgroundBlurriness;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,xx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,wx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:ag,alphatest_fragment:rg,alphatest_pars_fragment:og,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:_g,clipping_planes_vertex:yg,color_fragment:Mg,color_pars_fragment:bg,color_pars_vertex:Sg,color_vertex:Tg,common:wg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Eg,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Lg,envmap_fragment:Dg,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Xg,envmap_vertex:Og,fog_vertex:zg,fog_pars_vertex:Bg,fog_fragment:kg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:qg,lights_pars_begin:$g,lights_toon_fragment:Jg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Kg,lights_phong_pars_fragment:Zg,lights_physical_fragment:Qg,lights_physical_pars_fragment:jg,lights_fragment_begin:tv,lights_fragment_maps:ev,lights_fragment_end:nv,lightprobes_pars_fragment:iv,logdepthbuf_fragment:sv,logdepthbuf_pars_fragment:av,logdepthbuf_pars_vertex:rv,logdepthbuf_vertex:ov,map_fragment:lv,map_pars_fragment:cv,map_particle_fragment:hv,map_particle_pars_fragment:uv,metalnessmap_fragment:dv,metalnessmap_pars_fragment:fv,morphinstance_vertex:pv,morphcolor_vertex:mv,morphnormal_vertex:gv,morphtarget_pars_vertex:vv,morphtarget_vertex:xv,normal_fragment_begin:_v,normal_fragment_maps:yv,normal_pars_fragment:Mv,normal_pars_vertex:bv,normal_vertex:Sv,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Av,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:Rv,opaque_fragment:Cv,packing:Pv,premultiplied_alpha_fragment:Iv,project_vertex:Lv,dithering_fragment:Dv,dithering_pars_fragment:Nv,roughnessmap_fragment:Uv,roughnessmap_pars_fragment:Fv,shadowmap_pars_fragment:Ov,shadowmap_pars_vertex:zv,shadowmap_vertex:Bv,shadowmask_pars_fragment:kv,skinbase_vertex:Gv,skinning_pars_vertex:Vv,skinning_vertex:Hv,skinnormal_vertex:Wv,specularmap_fragment:qv,specularmap_pars_fragment:$v,tonemapping_fragment:Xv,tonemapping_pars_fragment:Jv,transmission_fragment:Yv,transmission_pars_fragment:Kv,uv_pars_fragment:Zv,uv_pars_vertex:Qv,uv_vertex:jv,worldpos_vertex:tx,background_vert:ex,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:ax,cube_frag:rx,depth_vert:ox,depth_frag:lx,distance_vert:cx,distance_frag:hx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:fx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:vx,meshlambert_frag:xx,meshmatcap_vert:_x,meshmatcap_frag:yx,meshnormal_vert:Mx,meshnormal_frag:bx,meshphong_vert:Sx,meshphong_frag:Tx,meshphysical_vert:wx,meshphysical_frag:Ax,meshtoon_vert:Ex,meshtoon_frag:Rx,points_vert:Cx,points_frag:Px,shadow_vert:Ix,shadow_frag:Lx,sprite_vert:Dx,sprite_frag:Nx},Nr=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),a=new cn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ts});a.uniforms.tEquirect.value=e;let r=new Ut(s,a),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=Je),new fa(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fa(1,10,null),this._boxMesh=new Ut(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(i,t,e){return new Nr(i,{minFilter:Di,generateMipmaps:t,type:Cn,colorSpace:Qa,depthBuffer:e})}function xa(i,t,e){return new cn({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:en,blending:Ts,depthTest:!1,depthWrite:!1})}function Vf(i){return xa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(i){return xa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ux=256,Wf=256,Fx=512,uu=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(jl(6/a),16),Ux),o=Math.min(2*r,Wf),l=2/o,c=2/r,u=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=sc(r,!1,!1),n.texture.minFilter=Je);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ox());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Li||t.mapping===Qi?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(jl(s),Wf),Fx);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ox(){return xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},bi={basic:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:xn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:xn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:xn([Tt.points,Tt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:xn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:xn([Tt.common,Tt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:xn([Tt.sprite,Tt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:xn([Tt.common,Tt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:xn([Tt.lights,Tt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};bi.physical={uniforms:xn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ec={r:0,b:0,g:0},zx=new Jt,hp=new Yt;hp.set(-1,0,0,0,1,0,0,0,1);function Bx(i,t,e,n,s,a){let r=new Lt(0),o=s===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,p=null;function x(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let v=y.mapping;(v===Li||v===Qi||v===Sr||v===Tr)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(S):y=t.get(y)}return y}function m(S){let y=S.background,v=h.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},h.set(S,v));let b=S.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==b){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new uu(i)),v.renderTarget=p.fromTexture(y,b,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(S){let y=!1,v=x(S);v===null?T(r,o):v&&v.isColor&&(T(v,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,y){let v=x(y);v&&v.isCubeTexture?(c===void 0&&(c=new Ut(new On(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Es(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hp),c.material.toneMapped=le.getTransfer(v.colorSpace)!==ye,(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ut(new ke(2,2),new cn({name:"BackgroundMaterial",uniforms:Es(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=le.getTransfer(v.colorSpace)!==ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,y){S.getRGB(ec,tu(i)),e.buffers.color.setClear(ec.r,ec.g,ec.b,y,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(S,y=1){r.set(S),o=y,T(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,T(r,o)},render:g,addToRenderList:_,dispose:M}}function kx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),a=s,r=!1;function o(C,L,P,D,k){let B=!1,U=f(C,D,P,L);a!==U&&(a=U,c(a.object)),B=h(C,D,P,k),B&&p(C,D,P,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,M(C,L,P,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function f(C,L,P,D){let k=D.wireframe===!0,B=n[L.id];B===void 0&&(B={},n[L.id]=B);let U=C.isInstancedMesh===!0?C.id:0,V=B[U];V===void 0&&(V={},B[U]=V);let O=V[P.id];O===void 0&&(O={},V[P.id]=O);let X=O[k];return X===void 0&&(X=d(l()),O[k]=X),X}function d(C){let L=[],P=[],D=[];for(let k=0;k<e;k++)L[k]=0,P[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:D,object:C,attributes:{},index:null}}function h(C,L,P,D){let k=a.attributes,B=L.attributes,U=0,V=P.getAttributes();for(let O in V)if(V[O].location>=0){let at=k[O],nt=B[O];if(nt===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor)),at===void 0||at.attribute!==nt||nt&&at.data!==nt.data)return!0;U++}return a.attributesNum!==U||a.index!==D}function p(C,L,P,D){let k={},B=L.attributes,U=0,V=P.getAttributes();for(let O in V)if(V[O].location>=0){let at=B[O];at===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(at=C.instanceColor));let nt={};nt.attribute=at,at&&at.data&&(nt.data=at.data),k[O]=nt,U++}a.attributes=k,a.attributesNum=U,a.index=D}function x(){let C=a.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){let P=a.newAttributes,D=a.enabledAttributes,k=a.attributeDivisors;P[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),k[C]!==L&&(i.vertexAttribDivisor(C,L),k[C]=L)}function _(){let C=a.newAttributes,L=a.enabledAttributes;for(let P=0,D=L.length;P<D;P++)L[P]!==C[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function T(C,L,P,D,k,B,U){U===!0?i.vertexAttribIPointer(C,L,P,k,B):i.vertexAttribPointer(C,L,P,D,k,B)}function M(C,L,P,D){x();let k=D.attributes,B=P.getAttributes(),U=L.defaultAttributeValues;for(let V in B){let O=B[V];if(O.location>=0){let X=k[V];if(X===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){let at=X.normalized,nt=X.itemSize,Et=t.get(X);if(Et===void 0)continue;let Y=Et.buffer,Q=Et.type,it=Et.bytesPerElement,Mt=Q===i.INT||Q===i.UNSIGNED_INT||X.gpuType===gl;if(X.isInterleavedBufferAttribute){let Z=X.data,st=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,ct=X.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let ht=0;ht<O.locationSize;ht++)g(O.location+ht,Z.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ht=0;ht<O.locationSize;ht++)m(O.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ht=0;ht<O.locationSize;ht++)T(O.location+ht,nt/O.locationSize,Q,at,st*it,(ct+nt/O.locationSize*ht)*it,Mt)}else{if(X.isInstancedBufferAttribute){for(let Z=0;Z<O.locationSize;Z++)g(O.location+Z,X.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Z=0;Z<O.locationSize;Z++)m(O.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Z=0;Z<O.locationSize;Z++)T(O.location+Z,nt/O.locationSize,Q,at,nt*it,nt/O.locationSize*Z*it,Mt)}}else if(U!==void 0){let at=U[V];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(O.location,at);break;case 3:i.vertexAttrib3fv(O.location,at);break;case 4:i.vertexAttrib4fv(O.location,at);break;default:i.vertexAttrib1fv(O.location,at)}}}}_()}function S(){R();for(let C in n){let L=n[C];for(let P in L){let D=L[P];for(let k in D){let B=D[k];for(let U in B)u(B[U].object),delete B[U];delete D[k]}}delete n[C]}}function y(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let P in L){let D=L[P];for(let k in D){let B=D[k];for(let U in B)u(B[U].object),delete B[U];delete D[k]}}delete n[C.id]}function v(C){for(let L in n){let P=n[L];for(let D in P){let k=P[D];if(k[C.id]===void 0)continue;let B=k[C.id];for(let U in B)u(B[U].object),delete B[U];delete k[C.id]}}}function b(C){for(let L in n){let P=n[L],D=C.isInstancedMesh===!0?C.id:0,k=P[D];if(k!==void 0){for(let B in k){let U=k[B];for(let V in U)u(U[V].object),delete U[V];delete k[B]}delete P[D],Object.keys(P).length===0&&delete n[L]}}}function R(){E(),r=!0,a!==s&&(a=s,c(a.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Gx(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];e.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Vx(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==Zn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==En&&v!==Rn&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:M,maxSamples:S,samples:y}}function Hx(i){let t=this,e=null,n=0,s=!1,a=!1,r=new li,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||a&&!m)a?u(null):c();else{let _=a?0:n,T=_*4,M=g.clippingState||null;l.value=M,M=u(p,d,T,h);for(let S=0;S!==T;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=h+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,M=h;T!==x;++T,M+=4)r.copy(f[T]).applyMatrix4(_,o),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var qf=256,Wx=3,qx=20,up=256,dp=16,$x=3,Xx=new G,Jx=new Lt,es=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){let{size:r=256,position:o=Xx}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Jx));let m=new fa(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qf,jl(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===Qi?this._setSize(t.image.length===0?qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-Wx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=Kx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/dp);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-$x)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(up*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zx());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}};function Yx(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${up}u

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
	`)}function Kx(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dp}},`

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
	`)}function Zx(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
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
	`)}function Qx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?r(d):a(d)}function a(d){if(d&&d.isTexture){let h=d.mapping;if(h===Sr||h===Tr)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Nr(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===Sr||h===Tr,x=h===Li||h===Qi;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new es(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new es(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,h){return h===Sr?d.mapping=Li:h===Tr&&(d.mapping=Qi),d}function l(d){let h=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function jx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function t_(i,t,e,n){let s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);let x=a.get(p);x&&(t.remove(x),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,T=m.count>=65535?rr:ar,M=new T(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,R=0;b<_;b+=3){let E=v[b+0],C=v[b+1],L=v[b+2];S[R++]=E,S[R++]=C,S[R++]=C,S[R++]=L,S[R++]=L,S[R++]=E}}else{g=m.version;for(let v=0,b=0;v<_;v+=3){let R=v+0,E=v+1,C=v+2;S[b++]=R,S[b++]=E,S[b++]=E,S[b++]=C,S[b++]=C,S[b++]=R}}M.version=g;let y=a.get(p);y&&t.remove(y),a.set(p,M)}function d(p){let x=a.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return a.get(p)}function h(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function e_(i,t,e){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,a,f*r),e.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,a,f*r,h),e.update(d,n,h))}function u(f,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,f,0,h);let x=0;for(let m=0;m<h;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function n_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:qt("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i_(i,t,e){let n=new WeakMap,s=new fe;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;h===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let M=o.attributes.position.count*T,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*S*4*f),v=new nr(y,M,S,f);v.type=Rn,v.needsUpdate=!0;let b=T*4;for(let E=0;E<f;E++){let C=m[E],L=g[E],P=_[E],D=M*S*4*E;for(let k=0;k<C.count;k++){let B=k*b;h===!0&&(s.fromBufferAttribute(C,k),y[D+B+0]=s.x,y[D+B+1]=s.y,y[D+B+2]=s.z,y[D+B+3]=0),p===!0&&(s.fromBufferAttribute(L,k),y[D+B+4]=s.x,y[D+B+5]=s.y,y[D+B+6]=s.z,y[D+B+7]=0),x===!0&&(s.fromBufferAttribute(P,k),y[D+B+8]=s.x,y[D+B+9]=s.y,y[D+B+10]=s.z,y[D+B+11]=P.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new It(M,S)},n.set(o,d),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function s_(i,t,e,n,s){let a=new WeakMap;function r(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(a.get(d)!==u&&(t.update(d),a.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;a.get(h)!==u&&(h.update(),a.set(h,u))}return d}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var a_={[Uh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[br]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[zh]:"CUSTOM_TONE_MAPPING"};function r_(i,t,e,n,s,a){let r=new Ye(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Be;u.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Me([0,2,0,0,2,0],2));let f=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ut(u,f),h=new bs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,T=[],M=!1,S=performance.now();this.setSize=function(y,v){r.setSize(y,v),o!==null&&o.setSize(y,v),l!==null&&l.setSize(y,v);for(let b=0;b<T.length;b++){let R=T[b];R.setSize&&R.setSize(y,v)}},this.setEffects=function(y){T=y,M=T.length>0&&T[0].isRenderPass===!0;let v=r.width,b=r.height;T.length>0&&o===null&&(o=new Ye(v,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new Ye(v,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(E=>E.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&c===null&&(c=new ui(v,b),a===!0&&(c.format=yi,c.type=As)),r.dispose(),r.depthTexture=R?c:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let E=0;E<T.length;E++){let C=T[E];C.setSize&&C.setSize(v,b),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(y,v){if(m||y.toneMapping===Bn&&T.length===0)return!1;if(_=v,v!==null){let b=v.width,R=v.height;(r.width!==b||r.height!==R)&&this.setSize(b,R)}return M===!1&&y.setRenderTarget(r),g=y.toneMapping,y.toneMapping=Bn,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=g,m=!0;let v=performance.now(),b=(v-S)/1e3;S=v;let R=r,E=o;for(let C=0;C<T.length;C++){let L=T[C];L.enabled!==!1&&(L.render(y,E,R,b),L.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,f.defines={},le.getTransfer(p)===ye&&(f.defines.SRGB_TRANSFER="");let C=a_[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(_),y.render(d,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var fp=new He,pp=new ui(1,1),mp=new dr(1),gp=new nr,vp=new Ko,xp=new ur,$f=[],Xf=[],Jf=new Float32Array(16),Yf=new Float32Array(9),Kf=new Float32Array(4);function _a(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,a=$f[s];if(a===void 0&&(a=new Float32Array(s),$f[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rc(i,t){let e=Xf[t];e===void 0&&(e=new Int32Array(t),Xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),sn(e,n)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Yf.set(n),i.uniformMatrix3fv(this.addr,!1,Yf),sn(e,n)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),sn(e,n)}}function p_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function x_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function oc(i){return i.version===0&&(i.compareFunction=Zh,i.needsUpdate=!0),i}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=oc(pp):a=fp,e.setTexture2D(t||a,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vp,s)}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oc(mp):a=xp,e.setTextureCube(t||a,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gp,s)}function A_(i){switch(i){case 5126:return o_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return v_;case 5125:return x_;case 36294:return __;case 36295:return y_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return w_}}function E_(i,t){i.uniform1fv(this.addr,t)}function R_(i,t){let e=_a(t,this.size,2);i.uniform2fv(this.addr,e)}function C_(i,t){let e=_a(t,this.size,3);i.uniform3fv(this.addr,e)}function P_(i,t){let e=_a(t,this.size,4);i.uniform4fv(this.addr,e)}function I_(i,t){let e=_a(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L_(i,t){let e=_a(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D_(i,t){let e=_a(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N_(i,t){i.uniform1iv(this.addr,t)}function U_(i,t){i.uniform2iv(this.addr,t)}function F_(i,t){i.uniform3iv(this.addr,t)}function O_(i,t){i.uniform4iv(this.addr,t)}function z_(i,t){i.uniform1uiv(this.addr,t)}function B_(i,t){i.uniform2uiv(this.addr,t)}function k_(i,t){i.uniform3uiv(this.addr,t)}function G_(i,t){i.uniform4uiv(this.addr,t)}function V_(i,t,e){let n=this.cache,s=t.length,a=rc(e,s);nn(n,a)||(i.uniform1iv(this.addr,a),sn(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=oc(pp):r=fp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function H_(i,t,e){let n=this.cache,s=t.length,a=rc(e,s);nn(n,a)||(i.uniform1iv(this.addr,a),sn(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||vp,a[r])}function W_(i,t,e){let n=this.cache,s=t.length,a=rc(e,s);nn(n,a)||(i.uniform1iv(this.addr,a),sn(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oc(mp):r=xp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function q_(i,t,e){let n=this.cache,s=t.length,a=rc(e,s);nn(n,a)||(i.uniform1iv(this.addr,a),sn(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||gp,a[r])}function $_(i){switch(i){case 5126:return E_;case 35664:return R_;case 35665:return C_;case 35666:return P_;case 35674:return I_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return z_;case 36294:return B_;case 36295:return k_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return q_}}var du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$_(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,e[o.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Zf(i,t){i.seq.push(t),i.map[t.id]=t}function X_(i,t,e){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let a=cu.exec(n),r=cu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Zf(e,c===void 0?new du(o,i,t):new fu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new pu(o),Zf(e,f)),e=f}}}var va=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);X_(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){let a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){let o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in e&&n.push(r)}return n}};function Qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J_=37297,Y_=0;function K_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}var jf=new Yt;function Z_(i){le._getMatrix(jf,le.workingColorSpace,i);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case ja:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+K_(i.getShaderSource(t),o)}else return a}function Q_(i,t){let e=Z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j_={[Uh]:"Linear",[Fh]:"Reinhard",[Oh]:"Cineon",[br]:"ACESFilmic",[Bh]:"AgX",[kh]:"Neutral",[zh]:"Custom"};function t1(i,t){let e=j_[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new G;function e1(){le.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function i1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(t,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Dr(i){return i!==""}function ep(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(a1,r1)}function r1(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mu(e)}var o1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(o1,l1)}function l1(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function sp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var c1={[Ss]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function h1(i){return c1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u1={[Qi]:"ENVMAP_MODE_REFRACTION"};function d1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f1={[pl]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function p1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f1[i.combine]||"ENVMAP_BLENDING_NONE"}function m1(i,t,e,n){let s=i.getContext(),a=e.defines,r=e.vertexShader,o=e.fragmentShader,l=h1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=d1(e),f=p1(e),d=n1(e),h=i1(a),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Dr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Dr).join(`
`),m.length>0&&(m+=`
`)):(x=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),m=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Bn?t1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),e1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),r=mu(r),r=ep(r,e),r=np(r,e),o=mu(o),o=ep(o,e),o=np(o,e),r=ip(r),o=ip(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+r,T=g+m+o,M=Qf(s,s.VERTEX_SHADER,_),S=Qf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,M),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",D=C.trim(),k=L.trim(),B=P.trim(),U=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,S);else{let O=tp(s,M,"vertex"),X=tp(s,S,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+O+`
`+X)}else D!==""?Ht("WebGLProgram: Program Info Log:",D):(k===""||B==="")&&(V=!1);V&&(E.diagnostics={runnable:U,programLog:D,vertexShader:{log:k,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(M),s.deleteShader(S),v=new va(s,p),b=s1(s,p)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,J_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var g1=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vu(t),e.set(t,n)),n}},vu=class{constructor(t){this.id=g1++,this.code=t,this.usedTimes=0}};function v1(i){return i===ji||i===Cr||i===Pr}function x1(i,t,e,n,s,a){let r=new ir,o=new gu,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,R,E,C,L){let P=E.fog,D=C.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=t.get(v.envMap||k,B),V=d[v.type],O=n.precision;v.precision!==null&&(O=n.getMaxPrecision(v.precision),O!==v.precision&&Ht("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,at=X!==void 0?X.length:0,nt=0;D.morphAttributes.position!==void 0&&(nt=1),D.morphAttributes.normal!==void 0&&(nt=2),D.morphAttributes.color!==void 0&&(nt=3);let Et,Y,Q,it;if(V){let St=bi[V];Et=St.vertexShader,Y=St.fragmentShader}else{Et=v.vertexShader,Y=v.fragmentShader;let St=o.getVertexShaderStage(v),ee=o.getFragmentShaderStage(v);o.update(v,St,ee),Q=St.id,it=ee.id}let Mt=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),st=C.isInstancedMesh===!0,ct=C.isBatchedMesh===!0,ht=!!v.map,Vt=!!v.matcap,Ft=!!U,Bt=Ft&&U.isPMREMTexture===!0,ue=!!v.aoMap,pe=!!v.lightMap,re=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,me=!!v.displacementMap,be=!!v.emissiveMap,Le=!!v.metalnessMap,qe=!!v.roughnessMap,jt=v.anisotropy>0,z=v.clearcoat>0,je=v.diffuseRoughness>0,we=v.dispersion>0,xe=v.retroreflectivity>0,ut=v.iridescence>0,Se=v.sheen>0,kt=v.transmission>0,Zt=jt&&!!v.anisotropyMap,I=z&&!!v.clearcoatMap,w=z&&!!v.clearcoatNormalMap,H=z&&!!v.clearcoatRoughnessMap,rt=je&&!!v.diffuseRoughnessMap,et=ut&&!!v.iridescenceMap,pt=ut&&!!v.iridescenceThicknessMap,gt=Se&&!!v.sheenColorMap,j=Se&&!!v.sheenRoughnessMap,tt=!!v.specularMap,mt=!!v.specularColorMap,Rt=!!v.specularIntensityMap,N=kt&&!!v.transmissionMap,K=kt&&!!v.thicknessMap,ot=!!v.gradientMap,dt=!!v.alphaMap,_t=v.alphaTest>0,bt=!!v.alphaHash,$t=!!v.extensions,lt=Bn;v.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let te=Bt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Nt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:Et,fragmentShader:Y,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:it,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:ct,batchingColor:ct&&C._colorsTexture!==null,instancing:st,instancingColor:st&&C.instanceColor!==null,instancingMorph:st&&C.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ht,matcap:Vt,envMap:Ft,envMapMode:Ft&&U.mapping,envMapPMREM:Bt,envMapMaxLod:Bt?te.length-1:null,envMapSize:Bt?te[0].width:null,aoMap:ue,lightMap:pe,bumpMap:re,normalMap:de,displacementMap:me,emissiveMap:be,normalMapObjectSpace:de&&v.normalMapType===Tf,normalMapTangentSpace:de&&v.normalMapType===Ir,packedNormalMap:de&&v.normalMapType===Ir&&v1(v.normalMap.format),metalnessMap:Le,roughnessMap:qe,anisotropy:jt,anisotropyMap:Zt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:je,diffuseRoughnessMap:rt,dispersion:we,retroreflection:xe,iridescence:ut,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:Se,sheenColorMap:gt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:mt,specularIntensityMap:Rt,transmission:kt,transmissionMap:N,thicknessMap:K,gradientMap:ot,opaque:v.transparent===!1&&v.blending===ma&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:bt,combine:v.combine,mapUv:ht&&h(v.map.channel),aoMapUv:ue&&h(v.aoMap.channel),lightMapUv:pe&&h(v.lightMap.channel),bumpMapUv:re&&h(v.bumpMap.channel),normalMapUv:de&&h(v.normalMap.channel),displacementMapUv:me&&h(v.displacementMap.channel),emissiveMapUv:be&&h(v.emissiveMap.channel),metalnessMapUv:Le&&h(v.metalnessMap.channel),roughnessMapUv:qe&&h(v.roughnessMap.channel),anisotropyMapUv:Zt&&h(v.anisotropyMap.channel),clearcoatMapUv:I&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&h(v.sheenRoughnessMap.channel),specularMapUv:tt&&h(v.specularMap.channel),specularColorMapUv:mt&&h(v.specularColorMap.channel),specularIntensityMapUv:Rt&&h(v.specularIntensityMap.channel),transmissionMapUv:N&&h(v.transmissionMap.channel),thicknessMapUv:K&&h(v.thicknessMap.channel),alphaMapUv:dt&&h(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(de||jt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(ht||dt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Z,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:nt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(St=>St.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:ht&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:be&&v.emissiveMap.isVideoTexture===!0&&le.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===De,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function _(v){let b=d[v.type],R;if(b){let E=bi[b];R=Bf.clone(E.uniforms)}else R=v.uniforms;return R}function T(v,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new m1(i,b,v,s),c.push(R),u.set(b,R)),R}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:y}}function _1(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function y1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ap(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rp(){let i=[],t=0,e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,p,x,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:h,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=p,_.materialVariant=r(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,h,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let T=o(d,h,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(d,h,p,x,m,g){let _=o(d,h,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(d,h){e.length>1&&e.sort(d||y1),n.length>1&&n.sort(h||ap),s.length>1&&s.sort(h||ap)}function f(){for(let d=t,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:f,sort:u}}function M1(){let i=new WeakMap;function t(n,s){let a=i.get(n),r;return a===void 0?(r=new rp,i.set(n,[r])):s>=a.length?(r=new rp,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function b1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Lt};break;case"SpotLight":e={position:new G,direction:new G,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function S1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var T1=0;function w1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A1(i){let t=new b1,e=S1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,a=new Jt,r=new Jt;function o(c){let u=0,f=0,d=0,h=0,p=0,x=0,m=0,g=0,_=0,T=0,M=0,S=0,y=0,v=0,b=0,R=0;c.sort(w1);for(let C=0,L=c.length;C<L;C++){let P=c[C],D=P.color,k=P.intensity,B=P.distance,U=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ji?U=P.shadow.map.texture:U=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=D.r*k,f+=D.g*k,d+=D.b*k;else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,X=e.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=U;let at=O.getViewportCount();for(let nt=0;nt<at;nt++)n.sunShadowMatrix[x+nt]=O.getMatrix(nt),n.sunShadowCascade[x+nt]=O._cascadeData[nt];x+=at,p++}n.sun[h]=V,h++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,X=e.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=P.shadow.matrix,S++}n.directional[m]=V,m++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(D).multiplyScalar(k),V.distance=B,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;let O=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,O.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=O.matrix,P.castShadow){let X=e.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=U,v++}_++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(D).multiplyScalar(k),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=V,T++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let O=P.shadow,X=e.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=V,g++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(k),V.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[M]=V,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==h||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==T||E.hemiLength!==M||E.numSunShadows!==p||E.numDirectionalShadows!==S||E.numPointShadows!==y||E.numSpotShadows!==v||E.numSpotMaps!==b)&&(n.sun.length=h,n.directional.length=m,n.spot.length=_,n.rectArea.length=T,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=h,E.directionalLength=m,E.pointLength=g,E.spotLength=_,E.rectAreaLength=T,E.hemiLength=M,E.numSunShadows=p,E.numDirectionalShadows=S,E.numPointShadows=y,E.numSpotShadows=v,E.numSpotMaps=b,n.version=T1++)}function l(c,u){let f=0,d=0,h=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let M=c[_];if(M.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){let S=n.point[h];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function op(i){let t=new A1(i),e=[],n=[],s=[];function a(f){u.camera=f,e.length=0,n.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function E1(i){let t=new WeakMap;function e(s,a=0){let r=t.get(s),o;return r===void 0?(o=new op(i),t.set(s,[o])):a>=r.length?(o=new op(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var R1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`,P1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],I1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],lp=new Jt,Lr=new G,hu=new G;function L1(i,t,e){let n=new Xi,s=new It,a=new It,r=new fe,o=new tl,l=new el,c={},u=e.maxTextureSize,f={[_i]:en,[en]:_i,[De]:De},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:R1,fragmentShader:C1}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new Be;p.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ut(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let g=this.type;this.render=function(y,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===jd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ts),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=y.length;D<k;D++){let B=y[D],U=B.shadow;if(U===void 0){Ht("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let V=U.getFrameExtents();s.multiply(V),a.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/V.x),s.x=a.x*V.x,U.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/V.y),s.y=a.y*V.y,U.mapSize.y=a.y));let O=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=O,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===pa){if(B.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ye(s.x,s.y,{format:ji,type:Cn,minFilter:Je,magFilter:Je,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new ui(s.x,s.y,Rn),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=gi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Oe,U.map.depthTexture.magFilter=Oe}else B.isPointLight?(U.map=new Nr(s.x),U.map.depthTexture=new dr(s.x,kn)):(U.map=new Ye(s.x,s.y),U.map.depthTexture=new ui(s.x,s.y,kn)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=gi,this.type===Ss?(U.map.depthTexture.compareFunction=O?Kh:Yh,U.map.depthTexture.minFilter=Je,U.map.depthTexture.magFilter=Je):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Oe,U.map.depthTexture.magFilter=Oe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let X=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,b);let at=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let nt=0;nt<X;nt++){let Et=U.getCamera(nt);if(B.isPointLight){let Y=U.camera,Q=U.matrix,it=B.distance||Y.far;it!==Y.far&&(Y.far=it,Y.updateProjectionMatrix()),Lr.setFromMatrixPosition(B.matrixWorld),Y.position.copy(Lr),hu.copy(Y.position),hu.add(P1[nt]),Y.up.copy(I1[nt]),Y.lookAt(hu),Y.updateMatrixWorld(),Q.makeTranslation(-Lr.x,-Lr.y,-Lr.z),lp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(lp,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(U.map),i.clear());let Y=U.getViewport(nt);r.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),L.viewport(r)}n=U.getFrustum(nt),M(v,b,Et,B,at,this.type)}U.isPointLightShadow!==!0&&this.type===pa&&_(U,b),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,C)};function _(y,v){let b=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ye(s.x,s.y,{format:ji,type:Cn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,b,d,x,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,b,h,x,null)}function T(y,v,b,R){let E=null,C=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)E=C;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=E.uuid,P=v.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let k=D[P];k===void 0&&(k=E.clone(),D[P]=k,v.addEventListener("dispose",S)),E=k}if(E.visible=v.visible,E.wireframe=v.wireframe,R===pa?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:f[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=b}return E}function M(y,v,b,R,E,C){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===pa)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let D=t.update(y),k=y.material;if(Array.isArray(k)){let B=D.groups;for(let U=0,V=B.length;U<V;U++){let O=B[U],X=k[O.materialIndex];if(X&&X.visible){let at=T(y,X,R,C);y.onBeforeShadow(i,y,v,b,D,at,O),i.renderBufferDirect(b,null,D,at,y,O),y.onAfterShadow(i,y,v,b,D,at,O)}}}else if(k.visible){let B=T(y,k,R,C);y.onBeforeShadow(i,y,v,b,D,B,null),i.renderBufferDirect(b,null,D,B,y,null),y.onAfterShadow(i,y,v,b,D,B,null)}}let P=y.children;for(let D=0,k=P.length;D<k;D++)M(P[D],v,b,R,E,C)}function S(y){y.target.removeEventListener("dispose",S);for(let b in c){let R=c[b],E=y.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function D1(i,t){function e(){let N=!1,K=new fe,ot=null,dt=new fe(0,0,0,0);return{setMask:function(_t){ot!==_t&&!N&&(i.colorMask(_t,_t,_t,_t),ot=_t)},setLocked:function(_t){N=_t},setClear:function(_t,bt,$t,lt,te){te===!0&&(_t*=lt,bt*=lt,$t*=lt),K.set(_t,bt,$t,lt),dt.equals(K)===!1&&(i.clearColor(_t,bt,$t,lt),dt.copy(K))},reset:function(){N=!1,ot=null,dt.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,ot=null,dt=null,_t=null;return{setReversed:function(bt){if(K!==bt){let $t=t.get("EXT_clip_control");bt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),K=bt;let lt=_t;_t=null,this.setClear(lt)}},getReversed:function(){return K},setTest:function(bt){bt?Z(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(bt){ot!==bt&&!N&&(i.depthMask(bt),ot=bt)},setFunc:function(bt){if(K&&(bt=Nf[bt]),dt!==bt){switch(bt){case zo:i.depthFunc(i.NEVER);break;case Bo:i.depthFunc(i.ALWAYS);break;case ko:i.depthFunc(i.LESS);break;case na:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=bt}},setLocked:function(bt){N=bt},setClear:function(bt){_t!==bt&&(_t=bt,K&&(bt=1-bt),i.clearDepth(bt))},reset:function(){N=!1,ot=null,dt=null,_t=null,K=!1}}}function s(){let N=!1,K=null,ot=null,dt=null,_t=null,bt=null,$t=null,lt=null,te=null;return{setTest:function(Nt){N||(Nt?Z(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(Nt){K!==Nt&&!N&&(i.stencilMask(Nt),K=Nt)},setFunc:function(Nt,St,ee){(ot!==Nt||dt!==St||_t!==ee)&&(i.stencilFunc(Nt,St,ee),ot=Nt,dt=St,_t=ee)},setOp:function(Nt,St,ee){(bt!==Nt||$t!==St||lt!==ee)&&(i.stencilOp(Nt,St,ee),bt=Nt,$t=St,lt=ee)},setLocked:function(Nt){N=Nt},setClear:function(Nt){te!==Nt&&(i.clearStencil(Nt),te=Nt)},reset:function(){N=!1,K=null,ot=null,dt=null,_t=null,bt=null,$t=null,lt=null,te=null}}}let a=new e,r=new n,o=new s,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],x=null,m=!1,g=null,_=null,T=null,M=null,S=null,y=null,v=null,b=new Lt(0,0,0),R=0,E=!1,C=null,L=null,P=null,D=null,k=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=V>=2);let X=null,at={},nt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Y=new fe().fromArray(nt),Q=new fe().fromArray(Et);function it(N,K,ot,dt){let _t=new Uint8Array(4),bt=i.createTexture();i.bindTexture(N,bt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<ot;$t++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(K+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return bt}let Mt={};Mt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),r.setFunc(na),de(!1),me(Ph),Z(i.CULL_FACE),pe(Ts);function Z(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function st(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function ct(N,K){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[N]===K?!1:(i.bindFramebuffer(N,K),d[N]=K,!0)}function ht(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Vt(N,K){let ot=p,dt=!1;if(N){ot=h.get(K),ot===void 0&&(ot=[],h.set(K,ot));let _t=N.textures;if(ot.length!==_t.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,$t=_t.length;bt<$t;bt++)ot[bt]=i.COLOR_ATTACHMENT0+bt;ot.length=_t.length,dt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,dt=!0);dt&&i.drawBuffers(ot)}function Ft(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Bt={[ws]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};Bt[sf]=i.MIN,Bt[af]=i.MAX;let ue={[rf]:i.ZERO,[of]:i.ONE,[lf]:i.SRC_COLOR,[Dh]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[hf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[Nh]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(N,K,ot,dt,_t,bt,$t,lt,te,Nt){if(N===Ts){m===!0&&(st(i.BLEND),m=!1);return}if(m===!1&&(Z(i.BLEND),m=!0),N!==tf){if(N!==g||Nt!==E){if((_!==ws||S!==ws)&&(i.blendEquation(i.FUNC_ADD),_=ws,S=ws),Nt)switch(N){case ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",N);break}else switch(N){case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ih:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",N);break}T=null,M=null,y=null,v=null,b.set(0,0,0),R=0,g=N,E=Nt}return}_t=_t||K,bt=bt||ot,$t=$t||dt,(K!==_||_t!==S)&&(i.blendEquationSeparate(Bt[K],Bt[_t]),_=K,S=_t),(ot!==T||dt!==M||bt!==y||$t!==v)&&(i.blendFuncSeparate(ue[ot],ue[dt],ue[bt],ue[$t]),T=ot,M=dt,y=bt,v=$t),(lt.equals(b)===!1||te!==R)&&(i.blendColor(lt.r,lt.g,lt.b,te),b.copy(lt),R=te),g=N,E=!1}function re(N,K){N.side===De?st(i.CULL_FACE):Z(i.CULL_FACE);let ot=N.side===en;K&&(ot=!ot),de(ot),N.blending===ma&&N.transparent===!1?pe(Ts):pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let dt=N.stencilWrite;o.setTest(dt),dt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Le(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function me(N){N!==Zd?(Z(i.CULL_FACE),N!==L&&(N===Ph?i.cullFace(i.BACK):N===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),L=N}function be(N){N!==P&&(U&&i.lineWidth(N),P=N)}function Le(N,K,ot){N?(Z(i.POLYGON_OFFSET_FILL),(D!==K||k!==ot)&&(D=K,k=ot,r.getReversed()&&(K=-K,ot=-ot),i.polygonOffset(K,ot))):st(i.POLYGON_OFFSET_FILL)}function qe(N){N?Z(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function jt(N){N===void 0&&(N=i.TEXTURE0+B-1),X!==N&&(i.activeTexture(N),X=N)}function z(N,K,ot){ot===void 0&&(X===null?ot=i.TEXTURE0+B-1:ot=X);let dt=at[ot];dt===void 0&&(dt={type:void 0,texture:void 0},at[ot]=dt),(dt.type!==N||dt.texture!==K)&&(X!==ot&&(i.activeTexture(ot),X=ot),i.bindTexture(N,K||Mt[N]),dt.type=N,dt.texture=K)}function je(){let N=at[X];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function ut(){try{i.texSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function Se(){try{i.texSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function rt(){try{i.texImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function et(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function pt(N,K){f[N]!==K&&(i.pixelStorei(N,K),f[N]=K)}function gt(N){Y.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function j(N){Q.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function tt(N,K){let ot=c.get(K);ot===void 0&&(ot=new WeakMap,c.set(K,ot));let dt=ot.get(N);dt===void 0&&(dt=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,dt,dt),ot.set(N,dt))}function mt(N,K,ot){let _t=c.get(K).get(N);l[_t]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,ot),l[_t]=ot)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,at={},d={},l={},h=new WeakMap,p=[],x=null,m=!1,g=null,_=null,T=null,M=null,S=null,y=null,v=null,b=new Lt(0,0,0),R=0,E=!1,C=null,L=null,P=null,D=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Z,disable:st,bindFramebuffer:ct,getBoundFramebuffer:ht,drawBuffers:Vt,useProgram:Ft,setBlending:pe,setMaterial:re,setFlipSided:de,setCullFace:me,setLineWidth:be,setPolygonOffset:Le,setScissorTest:qe,activeTexture:jt,bindTexture:z,unbindTexture:je,compressedTexImage2D:we,compressedTexImage3D:xe,texImage2D:H,texImage3D:rt,pixelStorei:pt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:mt,texStorage2D:I,texStorage3D:w,texSubImage2D:ut,texSubImage3D:Se,compressedTexSubImage2D:kt,compressedTexSubImage3D:Zt,scissor:gt,viewport:j,reset:Rt}}function N1(i,t,e,n,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):tr("canvas")}function _(I,w,H){let rt=1,et=Zt(I);if((et.width>H||et.height>H)&&(rt=H/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pt=Math.floor(rt*et.width),gt=Math.floor(rt*et.height);d===void 0&&(d=g(pt,gt));let j=w?g(pt,gt):d;return j.width=pt,j.height=gt,j.getContext("2d").drawImage(I,0,0,pt,gt),Ht("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+gt+")."),j}else return"data"in I&&Ht("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function T(I){return I.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,w,H,rt,et,pt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let gt;rt&&(gt=t.get("EXT_texture_norm16"),gt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&gt&&(j=gt.R16_EXT),H===i.SHORT&&gt&&(j=gt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),w===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&gt&&(j=gt.RG16_EXT),H===i.SHORT&&gt&&(j=gt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&gt&&(j=gt.RGB16_EXT),H===i.SHORT&&gt&&(j=gt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let tt=pt?ja:le.getTransfer(et);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=tt===ye?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&gt&&(j=gt.RGBA16_EXT),H===i.SHORT&&gt&&(j=gt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(I,w){let H;return I?w===null||w===kn||w===As?H=i.DEPTH24_STENCIL8:w===Rn?H=i.DEPTH32F_STENCIL8:w===ga&&(H=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===kn||w===As?H=i.DEPTH_COMPONENT24:w===Rn?H=i.DEPTH_COMPONENT32F:w===ga&&(H=i.DEPTH_COMPONENT16),H}function b(I,w){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==Oe&&I.minFilter!==Je?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function R(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),x.register(I,w,w)}function E(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function C(I){P(I.target)}function L(I){D(I.target)}function P(I){I.removeEventListener("dispose",C),E(I),B(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function D(I){I.removeEventListener("dispose",L),E(I),V(I)}function k(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):P(w))}p.clear(),f.clear()}function B(I){let w=n.get(I);if(w.__webglInit===void 0)return;let H=I.source,rt=h.get(H);if(rt){let et=rt[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&U(I),Object.keys(rt).length===0&&h.delete(H)}n.remove(I)}function U(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let H=I.source,rt=h.get(H);delete rt[w.__cacheKey],r.memory.textures--}function V(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&P(H),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let pt=0;pt<w.__webglFramebuffer[et].length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[et][pt]);else i.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)i.deleteFramebuffer(w.__webglFramebuffer[et]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let rt=I.textures;for(let et=0,pt=rt.length;et<pt;et++){let gt=n.get(rt[et]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),r.memory.textures--),n.remove(rt[et])}n.remove(I)}let O=0;function X(){O=0}function at(){return O}function nt(I){O=I}function Et(){let I=O;return I>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function Y(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Q(I,w){let H=n.get(I);if(I.isVideoTexture&&Se(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let rt=I.image;if(rt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(H,I,w);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function it(I,w){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){pe(H,I,w);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function Mt(I,w){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){pe(H,I,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function Z(I,w){let H=n.get(I);if(I.version>0&&H.__version!==I.version){re(H,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let st={[Un]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[qo]:i.MIRRORED_REPEAT},ct={[Oe]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[Vh]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[bf]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},ht={[Af]:i.NEVER,[Zh]:i.ALWAYS,[Ef]:i.LESS,[Yh]:i.LEQUAL,[Rf]:i.EQUAL,[Kh]:i.GEQUAL,[Cf]:i.GREATER,[Pf]:i.NOTEQUAL};function Vt(I,w){let H=w.magFilter,rt=w.minFilter;if(w.type===Rn&&w.format!==gi&&w.format!==yi&&t.has("OES_texture_float_linear")===!1&&((H!==Oe||rt!==Oe&&rt!==ml)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Oe,rt=rt!==Oe&&rt!==Je&&w.mipmaps.length>0?ml:Oe),i.texParameteri(I,i.TEXTURE_WRAP_S,st[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,st[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,st[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ct[H]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ct[rt]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Oe||w.minFilter!==Vh&&w.minFilter!==Di||w.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ft(I,w){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",C),R(w));let rt=w.source,et=h.get(rt);et===void 0&&(et={},h.set(rt,et));let pt=Y(w);if(pt!==I.__cacheKey){et[pt]===void 0&&(et[pt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),et[pt].usedTimes++;let gt=et[I.__cacheKey];gt!==void 0&&(et[I.__cacheKey].usedTimes--,gt.usedTimes===0&&U(w)),I.__cacheKey=pt,I.__webglTexture=et[pt].texture}return H}function Bt(I,w,H){return Math.floor(Math.floor(I/H)/w)}function ue(I,w,H,rt){let pt=I.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,rt,w.data);else{pt.sort((Rt,N)=>Rt.start-N.start);let gt=0;for(let Rt=1;Rt<pt.length;Rt++){let N=pt[gt],K=pt[Rt],ot=N.start+N.count,dt=Bt(K.start,w.width,4),_t=Bt(N.start,w.width,4);K.start<=ot+1&&dt===_t&&Bt(K.start+K.count-1,w.width,4)===dt?N.count=Math.max(N.count,K.start+K.count-N.start):(++gt,pt[gt]=K)}pt.length=gt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Rt=0,N=pt.length;Rt<N;Rt++){let K=pt[Rt],ot=Math.floor(K.start/4),dt=Math.ceil(K.count/4),_t=ot%w.width,bt=Math.floor(ot/w.width),$t=dt,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,_t,bt,$t,lt,H,rt,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function pe(I,w,H){let rt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=i.TEXTURE_3D);let et=Ft(I,w),pt=w.source;e.bindTexture(rt,I.__webglTexture,i.TEXTURE0+H);let gt=n.get(pt);if(pt.version!==gt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let lt=le.getPrimaries(le.workingColorSpace),te=w.colorSpace===Tn?null:le.getPrimaries(w.colorSpace),Nt=w.colorSpace===Tn||lt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let tt=_(w.image,!1,s.maxTextureSize);tt=kt(w,tt);let mt=a.convert(w.format,w.colorSpace),Rt=a.convert(w.type),N=y(w.internalFormat,mt,Rt,w.normalized,w.colorSpace,w.isVideoTexture);Vt(rt,w);let K,ot=w.mipmaps,dt=w.isVideoTexture!==!0,_t=gt.__version===void 0||et===!0,bt=pt.dataReady,$t=b(w,tt);if(w.isDepthTexture)N=v(w.format===yi,w.type),_t&&(dt?e.texStorage2D(i.TEXTURE_2D,1,N,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,mt,Rt,null));else if(w.isDataTexture)if(ot.length>0){dt&&_t&&e.texStorage2D(i.TEXTURE_2D,$t,N,ot[0].width,ot[0].height);for(let lt=0,te=ot.length;lt<te;lt++)K=ot[lt],dt?bt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,mt,Rt,K.data):e.texImage2D(i.TEXTURE_2D,lt,N,K.width,K.height,0,mt,Rt,K.data);w.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(i.TEXTURE_2D,$t,N,tt.width,tt.height),bt&&ue(w,tt,mt,Rt)):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,mt,Rt,tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,N,ot[0].width,ot[0].height,tt.depth);for(let lt=0,te=ot.length;lt<te;lt++)if(K=ot[lt],w.format!==Zn)if(mt!==null)if(dt){if(bt)if(w.layerUpdates.size>0){let Nt=iu(K.width,K.height,w.format,w.type);for(let St of w.layerUpdates){let ee=K.data.subarray(St*Nt/K.data.BYTES_PER_ELEMENT,(St+1)*Nt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,St,K.width,K.height,1,mt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,tt.depth,mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,N,K.width,K.height,tt.depth,0,K.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,tt.depth,mt,Rt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,N,K.width,K.height,tt.depth,0,mt,Rt,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(i.TEXTURE_2D,$t,N,ot[0].width,ot[0].height);for(let lt=0,te=ot.length;lt<te;lt++)K=ot[lt],w.format!==Zn?mt!==null?dt?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,N,K.width,K.height,0,K.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?bt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,mt,Rt,K.data):e.texImage2D(i.TEXTURE_2D,lt,N,K.width,K.height,0,mt,Rt,K.data)}else if(w.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,N,tt.width,tt.height,tt.depth),bt)if(w.layerUpdates.size>0){let lt=iu(tt.width,tt.height,w.format,w.type);for(let te of w.layerUpdates){let Nt=tt.data.subarray(te*lt/tt.data.BYTES_PER_ELEMENT,(te+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,tt.width,tt.height,1,mt,Rt,Nt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,Rt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,tt.width,tt.height,tt.depth,0,mt,Rt,tt.data);else if(w.isData3DTexture)dt?(_t&&e.texStorage3D(i.TEXTURE_3D,$t,N,tt.width,tt.height,tt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,Rt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,N,tt.width,tt.height,tt.depth,0,mt,Rt,tt.data);else if(w.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(i.TEXTURE_2D,$t,N,tt.width,tt.height);else{let lt=tt.width,te=tt.height;for(let Nt=0;Nt<$t;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,N,lt,te,0,mt,Rt,null),lt>>=1,te>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==lt){lt.appendChild(tt),f.add(w),lt.onpaint=ee=>{let $e=ee.changedElements;for(let ni of f)$e.includes(ni.image)&&(ni.needsUpdate=!0)},lt.requestPaint();return}let te;try{te=lt.getElementImageDefaultSize(tt)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;lt.requestPaint();return}let Nt=Math.ceil(te.width),St=Math.ceil(te.height);if(Nt===0||St===0)return;(_t||I.__width!==Nt||I.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Nt,I.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Nt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(dt&&_t){let lt=Zt(ot[0]);e.texStorage2D(i.TEXTURE_2D,$t,N,lt.width,lt.height)}for(let lt=0,te=ot.length;lt<te;lt++)K=ot[lt],dt?bt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,mt,Rt,K):e.texImage2D(i.TEXTURE_2D,lt,N,mt,Rt,K);w.generateMipmaps=!1}else if(dt){if(_t){let lt=Zt(tt);e.texStorage2D(i.TEXTURE_2D,$t,N,lt.width,lt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Rt,tt)}else e.texImage2D(i.TEXTURE_2D,0,N,mt,Rt,tt);T(w)&&w.mipmapsAutoUpdate===!0&&M(rt),gt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function re(I,w,H){if(w.image.length!==6)return;let rt=Ft(I,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let pt=n.get(et);if(et.version!==pt.__version||rt===!0){e.activeTexture(i.TEXTURE0+H);let gt=le.getPrimaries(le.workingColorSpace),j=w.colorSpace===Tn?null:le.getPrimaries(w.colorSpace),tt=w.colorSpace===Tn||gt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let mt=w.isCompressedTexture||w.image[0].isCompressedTexture,Rt=w.image[0]&&w.image[0].isDataTexture,N=[];for(let St=0;St<6;St++)!mt&&!Rt?N[St]=_(w.image[St],!0,s.maxCubemapSize):N[St]=Rt?w.image[St].image:w.image[St],N[St]=kt(w,N[St]);let K=N[0],ot=a.convert(w.format,w.colorSpace),dt=a.convert(w.type),_t=y(w.internalFormat,ot,dt,w.normalized,w.colorSpace),bt=w.isVideoTexture!==!0,$t=pt.__version===void 0||rt===!0,lt=et.dataReady,te=b(w,K);Vt(i.TEXTURE_CUBE_MAP,w);let Nt;if(w.isDepthTexture){if(_t=v(w.format===yi,w.type),$t)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,K.width,K.height,0,ot,dt,null)}else if(mt){bt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,_t,K.width,K.height);for(let St=0;St<6;St++){Nt=N[St].mipmaps;for(let ee=0;ee<Nt.length;ee++){let $e=Nt[ee];w.format!==Zn?ot!==null?bt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,0,0,$e.width,$e.height,ot,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,_t,$e.width,$e.height,0,$e.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,0,0,$e.width,$e.height,ot,dt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,_t,$e.width,$e.height,0,ot,dt,$e.data)}}}else{if(Nt=w.mipmaps,bt&&$t){Nt.length>0&&te++;let St=Zt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,_t,St.width,St.height)}for(let St=0;St<6;St++)if(Rt){bt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,N[St].width,N[St].height,ot,dt,N[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,N[St].width,N[St].height,0,ot,dt,N[St].data);for(let ee=0;ee<Nt.length;ee++){let ni=Nt[ee].image[St].image;bt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,0,0,ni.width,ni.height,ot,dt,ni.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,_t,ni.width,ni.height,0,ot,dt,ni.data)}}else{bt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ot,dt,N[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,ot,dt,N[St]);for(let ee=0;ee<Nt.length;ee++){let $e=Nt[ee];bt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,0,0,ot,dt,$e.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,_t,ot,dt,$e.image[St])}}}T(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pt.__version=et.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function de(I,w,H,rt,et,pt){let gt=a.convert(H.format,H.colorSpace),j=a.convert(H.type),tt=y(H.internalFormat,gt,j,H.normalized,H.colorSpace),mt=n.get(w),Rt=n.get(H);if(Rt.__renderTarget=w,!mt.__hasExternalTextures){let N=Math.max(1,w.width>>pt),K=Math.max(1,w.height>>pt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,pt,tt,N,K,w.depth,0,gt,j,null):e.texImage2D(et,pt,tt,N,K,0,gt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,Rt.__webglTexture,0,xe(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,Rt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(I,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let rt=w.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,pt=v(w.stencilBuffer,et),gt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(w),pt,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(w),pt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,pt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,I)}else{let rt=w.textures;for(let et=0;et<rt.length;et++){let pt=rt[et],gt=a.convert(pt.format,pt.colorSpace),j=a.convert(pt.type),tt=y(pt.internalFormat,gt,j,pt.normalized,pt.colorSpace);ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(w),tt,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(w),tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(I,w,H){let rt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(w.depthTexture);et.__renderTarget=w;let pt=rt?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||pt.width!==w.width||pt.height!==w.height)&&(pt.width=w.width,pt.height=w.height,w.depthTexture.needsUpdate=!0),rt?Z(w.depthTexture,0):Q(w.depthTexture,0);let gt=et.__webglTexture,j=xe(w),tt=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,mt=w.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===gi)ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,tt,gt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,tt,gt,0);else if(w.depthTexture.format===yi)ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,tt,gt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,tt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(I){let w=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let rt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=rt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let rt=0;rt<6;rt++)be(w.__webglFramebuffer[rt],I,rt);else I.texture.mipmaps.length>0?be(w.__webglFramebuffer[0],I,0):be(w.__webglFramebuffer,I,0);else if(H){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=i.createRenderbuffer(),me(w.__webglDepthbuffer[rt],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),me(w.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(I,w,H){let rt=n.get(I);w!==void 0&&de(rt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Le(I)}function jt(I){let w=I.texture,H=n.get(I),rt=n.get(w);I.addEventListener("dispose",L),R(I);let et=I.textures,pt=I.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=w.version,r.memory.textures++),pt){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let tt=0;tt<w.mipmaps.length;tt++)H.__webglFramebuffer[j][tt]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(gt)for(let j=0,tt=et.length;j<tt;j++){let mt=n.get(et[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&ut(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let tt=et[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let mt=a.convert(tt.format,tt.colorSpace),Rt=a.convert(tt.type),N=y(tt.internalFormat,mt,Rt,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),K=xe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),me(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)de(H.__webglFramebuffer[j][tt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else de(H.__webglFramebuffer[j],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let j=0,tt=et.length;j<tt;j++){let mt=et[j],Rt=n.get(mt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Rt.__webglTexture),Vt(N,mt),de(H.__webglFramebuffer,I,mt,i.COLOR_ATTACHMENT0+j,N,0),T(mt)&&M(N)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),Vt(j,w),w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)de(H.__webglFramebuffer[tt],I,w,i.COLOR_ATTACHMENT0,j,tt);else de(H.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,j,0);T(w)?M(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Le(I)}function z(I){let w=I.textures;for(let H=0,rt=w.length;H<rt;H++){let et=w[H];if(T(et)&&et.mipmapsAutoUpdate===!0){let pt=S(I),gt=n.get(et).__webglTexture;e.bindTexture(pt,gt),M(pt),e.unbindTexture()}}}let je=[];function we(I){if(I.samples>0){if(ut(I)===!1){let w=I.textures,H=I.width,rt=I.height,et=i.COLOR_BUFFER_BIT,pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(I),j=w.length>1;if(j)for(let mt=0;mt<w.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let mt=0;mt<w.length;mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let Rt=n.get(w[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,H,rt,0,0,H,rt,et,i.NEAREST),l===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&je.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<w.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let Rt=n.get(w[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function xe(I){return Math.min(s.maxSamples,I.samples)}function ut(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Se(I){let w=r.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function kt(I,w){let H=I.colorSpace,rt=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Qa&&H!==Tn&&(le.getTransfer(H)===ye?(rt!==Zn||et!==En)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",H)),w}function Zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=X,this.getTextureUnits=at,this.setTextureUnits=nt,this.setTexture2D=Q,this.setTexture2DArray=it,this.setTexture3D=Mt,this.setTextureCube=Z,this.rebindTextures=qe,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ut,this.dispose=k}function U1(i,t){function e(n,s=Tn){let a,r=le.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===ga)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Xh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Zn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===wr||n===Ar||n===Er||n===Rr)if(r===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===wr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===wr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===Tl||n===wl||n===Al)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Sl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Cr||n===Ll)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===El||n===Rl)return r===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Cl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return a.COMPRESSED_R11_EAC;if(n===Il)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Cr)return a.COMPRESSED_RG11_EAC;if(n===Ll)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===zl||n===Bl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===ql||n===$l)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Dl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===Jl||n===Yl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Xl)return r===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===Zl||n===Pr||n===Ql)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Kl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:F1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends vi{constructor(t,e){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null,x=typeof XRWebGLBinding<"u",m=new xu,g={},_=e.getContextAttributes(),T=null,M=null,S=[],y=[],v=new It,b=null,R=null,E=new on;E.viewport=new fe;let C=new on;C.viewport=new fe;let L=[E,C],P=new dl,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=S[Y];return Q===void 0&&(Q=new ra,S[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=S[Y];return Q===void 0&&(Q=new ra,S[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=S[Y];return Q===void 0&&(Q=new ra,S[Y]=Q),Q.getHandSpace()};function B(Y){let Q=y.indexOf(Y.inputSource);if(Q===-1)return;let it=S[Q];it!==void 0&&(it.update(Y.inputSource,Y.frame,c||r),it.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<S.length;Y++){let Q=y[Y];Q!==null&&(y[Y]=null,S[Y].disconnect(Q))}D=null,k=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(T),h=null,d=null,f=null,s=null,M=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,Mt=null,Z=null;_.depth&&(Z=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=_.stencil?yi:gi,Mt=_.stencil?As:kn);let st={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(st),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ye(d.textureWidth,d.textureHeight,{format:Zn,type:En,depthTexture:new ui(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let it={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Ye(h.framebufferWidth,h.framebufferHeight,{format:Zn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let Q=0;Q<Y.removed.length;Q++){let it=Y.removed[Q],Mt=y.indexOf(it);Mt>=0&&(y[Mt]=null,S[Mt].disconnect(it))}for(let Q=0;Q<Y.added.length;Q++){let it=Y.added[Q],Mt=y.indexOf(it);if(Mt===-1){for(let st=0;st<S.length;st++)if(st>=y.length){y.push(it),Mt=st;break}else if(y[st]===null){y[st]=it,Mt=st;break}if(Mt===-1)break}let Z=S[Mt];Z&&Z.connect(it)}}function O(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,it=Y.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(it=m.depthFar)),P.near=C.near=E.near=Q,P.far=C.far=E.far=it,(D!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,k=P.far),P.layers.mask=Y.layers.mask|6,E.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Mt=Y.parent,Z=P.cameras;O(P,Mt);for(let st=0;st<Z.length;st++)O(Z[st],Mt);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,P,Mt)};function X(Y,Q,it){it===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(it.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return g[Y]};let at=null;function nt(Y,Q){if(u=Q.getViewerPose(c||r),p=Q,u!==null){let it=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let Mt=!1;it.length!==P.cameras.length&&(P.cameras.length=0,Mt=!0);for(let ht=0;ht<it.length;ht++){let Vt=it[ht],Ft=null;if(h!==null)Ft=h.getViewport(Vt);else{let ue=f.getViewSubImage(d,Vt);Ft=ue.viewport,ht===0&&(t.setRenderTargetTextures(M,ue.colorTexture,ue.depthStencilTexture),t.setRenderTarget(M))}let Bt=L[ht];Bt===void 0&&(Bt=new on,Bt.layers.enable(ht),Bt.viewport=new fe,L[ht]=Bt),Bt.matrix.fromArray(Vt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Vt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),ht===0&&(P.matrix.copy(Bt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Mt===!0&&P.cameras.push(Bt)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ht=f.getDepthInformation(it[0]);ht&&ht.isValid&&ht.texture&&m.init(ht,s.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let ht=0;ht<it.length;ht++){let Vt=it[ht].camera;if(Vt){let Ft=g[Vt];Ft||(Ft=new fr,g[Vt]=Ft);let Bt=f.getCameraImage(Vt);Ft.sourceTexture=Bt}}}}for(let it=0;it<S.length;it++){let Mt=y[it],Z=S[it];Mt!==null&&Z!==void 0&&Z.update(Mt,Q,c||r)}at&&at(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let Et=new cp;Et.setAnimationLoop(nt),this.setAnimationLoop=function(Y){at=Y},this.dispose=function(){}}},z1=new Jt,_p=new Yt;_p.set(-1,0,0,0,1,0,0,0,1);function B1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,tu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),f(m,g)):g.isMeshPhongMaterial?(a(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),d(m,g),g.isMeshPhysicalMaterial&&h(m,g,M)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),x(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),T=_.envMap,M=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(z1.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_p),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k1(i,t,e,n){let s={},a={};function r(_,T){let M=T.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,T){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let S=T.program;n.updateUBOMapping(_,S);let y=t.render.frame;a[_.id]!==y&&(c(_),a[_.id]=y)}function l(_){let T=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,v=M.length;y<v;y++){let b=M[y];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)u(b[R],y,R,S);else u(b,y,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,T,M,S){if(d(_,T,M,S)===!0){let y=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let R=0;R<v.length;R++){let E=v[R],C=x(E,!0);f(E,_.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function f(_,T,M){typeof _=="number"||typeof _=="boolean"?T[M]=_:_.isMatrix3?(T[M]=_.elements[0],T[M+1]=_.elements[1],T[M+2]=_.elements[2],T[M+3]=0,T[M+4]=_.elements[3],T[M+5]=_.elements[4],T[M+6]=_.elements[5],T[M+7]=0,T[M+8]=_.elements[6],T[M+9]=_.elements[7],T[M+10]=_.elements[8],T[M+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-M),M):_.toArray(T,M)}function d(_,T,M,S){let y=_.value,v=T+"_"+M;if(Array.isArray(y)){S[v]===void 0&&(S[v]=[]);let b=S[v],R=!1;for(let E=0;E<y.length;E++)h(y[E],b,E)===!0&&(R=!0);return R}return h(y,S,v)}function h(_,T,M){if(T[M]===void 0)return typeof _=="number"||typeof _=="boolean"?T[M]=_:ArrayBuffer.isView(_)?T[M]=_.slice():T[M]=_.clone(),!0;{let S=T[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return T[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let T=_.uniforms,M=0,S=16;for(let v=0,b=T.length;v<b;v++){let R=Array.isArray(T[v])?T[v]:[T[v]];for(let E=0,C=R.length;E<C;E++){let L=R[E],P=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(T[v])||Array.isArray(L.value),k=M;for(let U=0,V=P.length;U<V;U++){let O=P[U],X=x(O,D),at=M%S,nt=at%X.boundary,Et=at+nt;M+=nt,Et!==0&&S-Et<X.storage&&(M+=S-Et),U===0&&(k=M),M+=X.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((M-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let y=M%S;return y>0&&(M+=S-y),_.__size=M,_.__cache={},this}function x(_,T){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let T=_.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete a[T.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},a={}}return{bind:r,update:o,dispose:g}}var G1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function V1(){return Mi===null&&(Mi=new ua(G1,16,16,ji,Cn),Mi.name="DFG_LUT",Mi.minFilter=Je,Mi.magFilter=Je,Mi.wrapS=Jn,Mi.wrapT=Jn,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var ac=class{constructor(t={}){let{canvas:e=If(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=En}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=h,m=new Set([bl,Ml,yl]),g=new Set([En,kn,ga,As,vl,xl]),_=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,v=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,L=null,P=null,D=null,k=null;this._outputColorSpace=Fe;let B=0,U=0,V=null,O=-1,X=null,at=new fe,nt=new fe,Et=null,Y=new Lt(0),Q=0,it=e.width,Mt=e.height,Z=1,st=null,ct=null,ht=new fe(0,0,it,Mt),Vt=new fe(0,0,it,Mt),Ft=!1,Bt=new Xi,ue=new Qo,pe=!1,re=!1,de=new Jt,me=new G,be=new fe,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function jt(){return V===null?Z:1}let z=n;function je(A,F){return e.getContext(A,F)}let we,xe,ut,Se,kt,Zt,I,w,H,rt,et,pt,gt,j,tt,mt,Rt,N,K,ot,dt,_t,bt;try{let A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",St,!1),z===null){let F="webgl2";if(z=je(F,A),z===null)throw je(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(A){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),qt("WebGLRenderer: "+A.message),A}function $t(){we=new jx(z),we.init(),dt=new U1(z,we),xe=new Vx(z,we,t,dt),ut=new D1(z,we),xe.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),P=z.createFramebuffer(),D=z.createFramebuffer(),k=z.createFramebuffer(),Se=new n_(z),kt=new _1,Zt=new N1(z,we,ut,kt,xe,dt,Se),I=new Qx(E),w=new eg(z),_t=new kx(z,w),H=new t_(z,w,Se,_t),rt=new s_(z,H,w,_t,Se),N=new i_(z,xe,Zt),tt=new Hx(kt),et=new x1(E,I,we,xe,_t,tt),pt=new B1(E,kt),gt=new M1,j=new E1(we),Rt=new Bx(E,I,ut,rt,p,l),mt=new L1(E,rt,xe),bt=new k1(z,Se,xe,ut),K=new Gx(z,we,Se),ot=new e_(z,we,Se),Se.programs=et.programs,E.capabilities=xe,E.extensions=we,E.properties=kt,E.renderLists=gt,E.shadowMap=mt,E.state=ut,E.info=Se}x!==En&&(R=new r_(x,e.width,e.height,o,s,a));let lt=new _u(E,z);this.xr=lt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=we.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=we.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A===void 0||A===Z||(Z=A,this.setSize(it,Mt,!1))},this.getSize=function(A){return A.set(it,Mt)},this.setSize=function(A,F,J=!0){if(lt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}it=A,Mt=F,e.width=Math.floor(A*Z),e.height=Math.floor(F*Z),J===!0&&(e.style.width=A+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(it*Z,Mt*Z).floor()},this.setDrawingBufferSize=function(A,F,J){it=A,Mt=F,Z=J,e.width=Math.floor(A*J),e.height=Math.floor(F*J),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(x===En){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(at)},this.getViewport=function(A){return A.copy(ht)},this.setViewport=function(A,F,J,W){A.isVector4?ht.set(A.x,A.y,A.z,A.w):ht.set(A,F,J,W),ut.viewport(at.copy(ht).multiplyScalar(jt()).round())},this.getScissor=function(A){return A.copy(Vt)},this.setScissor=function(A,F,J,W){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,F,J,W),ut.scissor(nt.copy(Vt).multiplyScalar(jt()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(A){ut.setScissorTest(Ft=A)},this.setOpaqueSort=function(A){st=A},this.setTransparentSort=function(A){ct=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,J=!0){let W=0;if(A){let $=!1;if(V!==null){let vt=V.texture.format;$=m.has(vt)}if($){let vt=V.texture.type,Ct=g.has(vt),xt=Rt.getClearColor(),wt=Rt.getClearAlpha(),Gt=xt.r,Xt=xt.g,oe=xt.b;Ct?(_[0]=Gt,_[1]=Xt,_[2]=oe,_[3]=wt,z.clearBufferuiv(z.COLOR,0,_)):(T[0]=Gt,T[1]=Xt,T[2]=oe,T[3]=wt,z.clearBufferiv(z.COLOR,0,T))}else W|=z.COLOR_BUFFER_BIT}F&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),R!==null&&R.dispose(),Rt.dispose(),gt.dispose(),j.dispose(),Zt.dispose(),kt.dispose(),I.dispose(),rt.dispose(),H.dispose(),_t.dispose(),bt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ad),lt.removeEventListener("sessionend",rd),cs.stop()};function te(A){A.preventDefault(),er("WebGLRenderer: Context Lost."),C=!0}function Nt(){er("WebGLRenderer: Context Restored."),C=!1;let A=Se.autoReset,F=mt.enabled,J=mt.autoUpdate,W=mt.needsUpdate,$=mt.type;$t(),Se.autoReset=A,mt.enabled=F,mt.autoUpdate=J,mt.needsUpdate=W,mt.type=$}function St(A){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){let F=A.target;F.removeEventListener("dispose",ee),$e(F)}function $e(A){ni(A),kt.remove(A)}function ni(A){let F=kt.get(A).programs;F!==void 0&&(F.forEach(function(J){et.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,J,W,$,vt){F===null&&(F=Le);let Ct=$.isMesh&&$.matrixWorld.determinantAffine()<0,xt=h0(A,F,J,W,$);ut.setMaterial(W,Ct);let wt=J.index,Gt=1;if(W.wireframe===!0){if(wt=H.getWireframeAttribute(J),wt===void 0)return;Gt=2}let Xt=J.drawRange,oe=J.attributes.position,Dt=Xt.start*Gt,ne=(Xt.start+Xt.count)*Gt;vt!==null&&(Dt=Math.max(Dt,vt.start*Gt),ne=Math.min(ne,(vt.start+vt.count)*Gt)),wt!==null?(Dt=Math.max(Dt,0),ne=Math.min(ne,wt.count)):oe!=null&&(Dt=Math.max(Dt,0),ne=Math.min(ne,oe.count));let ze=ne-Dt;if(ze<0||ze===1/0)return;_t.setup($,W,xt,J,wt);let Re,Ee=K;if(wt!==null&&(Re=w.get(wt),Ee=ot,Ee.setIndex(Re)),$.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*jt()),Ee.setMode(z.LINES)):Ee.setMode(z.TRIANGLES);else if($.isLine){let fn=W.linewidth;fn===void 0&&(fn=1),ut.setLineWidth(fn*jt()),$.isLineSegments?Ee.setMode(z.LINES):$.isLineLoop?Ee.setMode(z.LINE_LOOP):Ee.setMode(z.LINE_STRIP)}else $.isPoints?Ee.setMode(z.POINTS):$.isSprite&&Ee.setMode(z.TRIANGLES);if($.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Ee.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let fn=$._multiDrawStarts,Pt=$._multiDrawCounts,yn=$._multiDrawCount,_e=wt?w.get(wt).bytesPerElement:1,hs=kt.get(W).currentProgram.getUniforms();for(let pn=0;pn<yn;pn++)hs.setValue(z,"_gl_DrawID",pn),Ee.render(fn[pn]/_e,Pt[pn])}else if($.isInstancedMesh)Ee.renderInstances(Dt,ze,$.count);else if(J.isInstancedBufferGeometry){let fn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pt=Math.min(J.instanceCount,fn);Ee.renderInstances(Dt,ze,Pt)}else Ee.render(Dt,ze)};function sd(A,F,J,W){L!==null&&A.isNodeMaterial&&L.setObject(W,A),pe===!0&&tt.setState(A,J,!1),A.transparent===!0&&A.side===De&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,Ba(A,F,W),A.side=_i,A.needsUpdate=!0,Ba(A,F,W),A.side=De):Ba(A,F,W)}this.compile=function(A,F,J=null){J===null&&(J=A),L!==null&&L.renderStart(A,F,J),y=j.get(J),y.init(F),b.push(y),J.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),A!==J&&A.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),re=this.localClippingEnabled,pe=tt.init(this.clippingPlanes,re),pe===!0&&tt.setGlobalState(this.clippingPlanes,F),L!==null&&mt.render(y.state.shadowsArray,J,F);let W=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let vt=$.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){let xt=vt[Ct];sd(xt,J,F,$),W.add(xt)}else sd(vt,J,F,$),W.add(vt)}),y=b.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(A,F,J=null){let W=this.compile(A,F,J);return new Promise($=>{function vt(){if(W.forEach(function(Ct){let wt=kt.get(Ct).currentProgram;(wt===void 0||wt.isReady())&&W.delete(Ct)}),W.size===0){$(A);return}setTimeout(vt,10)}we.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let $c=null;function l0(A){$c&&$c(A)}function ad(){cs.stop()}function rd(){cs.start()}let cs=new cp;cs.setAnimationLoop(l0),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(A){$c=A,lt.setAnimationLoop(A),A===null?cs.stop():cs.start()},lt.addEventListener("sessionstart",ad),lt.addEventListener("sessionend",rd),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(A,F);let J=lt.enabled===!0&&lt.isPresenting===!0,W=R!==null&&(V===null||J)&&R.begin(E,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,F,V),y=j.get(A,b.length),y.init(F),y.state.textureUnits=Zt.getTextureUnits(),b.push(y),de.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ue.setFromArrayCamera(F):Bt.setFromProjectionMatrix(de,Yn,F.reversedDepth),re=this.localClippingEnabled,pe=tt.init(this.clippingPlanes,re),S=gt.get(A,v.length),S.init(),v.push(S),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Ct=E.xr.getDepthSensingMesh();Ct!==null&&Xc(Ct,F,-1/0,E.sortObjects)}Xc(A,F,0,E.sortObjects),S.finish(),L!==null&&L.updateLights(y.state.lightsArray),E.sortObjects===!0&&S.sort(st,ct),qe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,qe&&Rt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),pe===!0&&tt.beginShadows();let $=y.state.shadowsArray;if(mt.render($,A,F),pe===!0&&tt.endShadows(),(W&&R.hasRenderPass())===!1){let Ct=S.opaque,xt=S.transmissive;if(y.setupLights(),F.isArrayCamera){let wt=F.cameras;if(xt.length>0)for(let Gt=0,Xt=wt.length;Gt<Xt;Gt++){let oe=wt[Gt];ld(Ct,xt,A,oe)}qe&&Rt.render(A);for(let Gt=0,Xt=wt.length;Gt<Xt;Gt++){let oe=wt[Gt];od(S,A,oe,oe.viewport)}}else xt.length>0&&ld(Ct,xt,A,F),qe&&Rt.render(A),od(S,A,F)}V!==null&&U===0&&(Zt.updateMultisampleRenderTarget(V),Zt.updateRenderTargetMipmap(V)),W&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,F),_t.resetDefaultState(),O=-1,X=null,b.pop(),b.length>0?(y=b[b.length-1],Zt.setTextureUnits(y.state.textureUnits),pe===!0&&tt.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,L!==null&&L.renderEnd()};function Xc(A,F,J,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Ct=F.isArrayCamera?ue:Bt;if(!A.frustumCulled||A.intersectsFrustum(Ct)){W&&be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);let xt=rt.update(A),wt=A.material;wt.visible&&S.push(A,xt,wt,J,be.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Ct=F.isArrayCamera?ue:Bt;if(!A.frustumCulled||A.intersectsFrustum(Ct)){let xt=rt.update(A),wt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),be.copy(A.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),be.copy(xt.boundingSphere.center)),be.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(wt)){let Gt=xt.groups;for(let Xt=0,oe=Gt.length;Xt<oe;Xt++){let Dt=Gt[Xt],ne=wt[Dt.materialIndex];ne&&ne.visible&&S.push(A,xt,ne,J,be.z,Dt,F)}}else wt.visible&&S.push(A,xt,wt,J,be.z,null,F)}}}let vt=A.children;for(let Ct=0,xt=vt.length;Ct<xt;Ct++)Xc(vt[Ct],F,J,W)}function od(A,F,J,W){let{opaque:$,transmissive:vt,transparent:Ct}=A;y.setupLightsView(J),pe===!0&&tt.setGlobalState(E.clippingPlanes,J),W&&ut.viewport(at.copy(W)),$.length>0&&io($,F,J),vt.length>0&&io(vt,F,J),Ct.length>0&&io(Ct,F,J),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ld(A,F,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){let Dt=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new Ye(1,1,{generateMipmaps:!0,type:Dt?Cn:En,minFilter:Di,samples:Math.max(4,xe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let vt=y.state.transmissionRenderTarget[W.id],Ct=W.viewport||at;vt.setSize(Ct.z*E.transmissionResolutionScale,Ct.w*E.transmissionResolutionScale);let xt=E.getRenderTarget(),wt=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(vt),E.getClearColor(Y),Q=E.getClearAlpha(),Q<1&&E.setClearColor(16777215,.5),E.clear(),qe&&Rt.render(J);let Xt=E.toneMapping;E.toneMapping=Bn;let oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),pe===!0&&tt.setGlobalState(E.clippingPlanes,W),io(A,J,W),Zt.updateMultisampleRenderTarget(vt),Zt.updateRenderTargetMipmap(vt),we.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ne=0,ze=F.length;ne<ze;ne++){let Re=F[ne],{object:Ee,geometry:fn,material:Pt,group:yn}=Re;if(Pt.side===De&&Ee.layers.test(W.layers)){let _e=Pt.side;Pt.side=en,Pt.needsUpdate=!0,cd(Ee,J,W,fn,Pt,yn),Pt.side=_e,Pt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Zt.updateMultisampleRenderTarget(vt),Zt.updateRenderTargetMipmap(vt))}E.setRenderTarget(xt,wt,Gt),E.setClearColor(Y,Q),oe!==void 0&&(W.viewport=oe),E.toneMapping=Xt}function io(A,F,J){let W=F.isScene===!0?F.overrideMaterial:null;for(let $=0,vt=A.length;$<vt;$++){let Ct=A[$],{object:xt,geometry:wt,group:Gt}=Ct,Xt=Ct.material;Xt.allowOverride===!0&&W!==null&&(Xt=W),xt.layers.test(J.layers)&&cd(xt,F,J,wt,Xt,Gt)}}function cd(A,F,J,W,$,vt){L!==null&&$.isNodeMaterial&&L.setObject(A,$),A.onBeforeRender(E,F,J,W,$,vt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(E,F,J,W,A,vt),$.transparent===!0&&$.side===De&&$.forceSinglePass===!1?($.side=en,$.needsUpdate=!0,E.renderBufferDirect(J,F,W,$,A,vt),$.side=_i,$.needsUpdate=!0,E.renderBufferDirect(J,F,W,$,A,vt),$.side=De):E.renderBufferDirect(J,F,W,$,A,vt),A.onAfterRender(E,F,J,W,$,vt)}function hd(A){let F=0;for(let J of A)J.texture!==null&&F++;return F}function Ba(A,F,J){F.isScene!==!0&&(F=Le);let W=kt.get(A),$=y.state.lights,vt=y.state.shadowsArray,Ct=$.state.version,xt=et.getParameters(A,$.state,vt,F,J,y.state.lightProbeGridArray),wt=et.getProgramCacheKey(xt),Gt=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Xt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=I.get(A.envMap||W.environment,Xt),W.envMapRotation=W.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",ee),Gt=new Map,W.programs=Gt,W.programVariants=new Map);let oe=Gt.get(wt);if(oe!==void 0){if(W.currentProgram===oe&&W.lightsStateVersion===Ct)return dd(A,xt),oe}else xt.uniforms=et.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,J,xt),A.onBeforeCompile(xt,E),oe=et.acquireProgram(xt,wt),Gt.set(wt,oe),W.uniforms=xt.uniforms;let Dt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=tt.uniform),dd(A,xt),W.needsLights=d0(A),W.lightsStateVersion=Ct,W.needsLights&&(Dt.ambientLightColor.value=$.state.ambient,Dt.sunLights.value=$.state.sun,Dt.sunLightShadows.value=$.state.sunShadow,Dt.directionalLights.value=$.state.directional,Dt.directionalLightShadows.value=$.state.directionalShadow,Dt.spotLights.value=$.state.spot,Dt.spotLightShadows.value=$.state.spotShadow,Dt.rectAreaLights.value=$.state.rectArea,Dt.ltc_1.value=$.state.rectAreaLTC1,Dt.ltc_2.value=$.state.rectAreaLTC2,Dt.pointLights.value=$.state.point,Dt.pointLightShadows.value=$.state.pointShadow,Dt.hemisphereLights.value=$.state.hemi,Dt.sunShadowMatrix.value=$.state.sunShadowMatrix,Dt.sunShadowCascade.value=$.state.sunShadowCascade,Dt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Dt.spotLightMatrix.value=$.state.spotLightMatrix,Dt.spotLightMap.value=$.state.spotLightMap,Dt.pointShadowMatrix.value=$.state.pointShadowMatrix),W.numLightProbeGrids=hd(y.state.lightProbeGridArray),W.currentProgram=oe,W.uniformsList=null,oe}function c0(A,F,J,W,$){let vt=kt.get(A),Ct=vt.currentProgram.id+","+W+","+$,xt=vt.programVariants.get(Ct);return xt===void 0?(xt=Ba(A,F,J),vt.programVariants.set(Ct,xt)):(vt.currentProgram=xt,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=$),xt}function ud(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=va.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function dd(A,F){let J=kt.get(A);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function h0(A,F,J,W,$){F.isScene!==!0&&(F=Le),Zt.resetTextureUnits();let vt=F.fog,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,xt=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:le.workingColorSpace,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Gt=I.get(W.envMap||Ct,wt),Xt=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,oe=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!J.morphAttributes.position,ne=!!J.morphAttributes.normal,ze=!!J.morphAttributes.color,Re=Bn;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Re=E.toneMapping);let Ee=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,fn=Ee!==void 0?Ee.length:0,Pt=kt.get(W),yn=y.state.lights;if(pe===!0&&(re===!0||A!==X)){let Pe=A===X&&W.id===O;tt.setState(W,A,Pe)}let _e=!1,hs=!1;W.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==yn.state.version||$.isBatchedMesh&&Pt.batching===!1||!$.isBatchedMesh&&Pt.batching===!0||$.isBatchedMesh&&Pt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Pt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Pt.instancing===!1||!$.isInstancedMesh&&Pt.instancing===!0||$.isSkinnedMesh&&Pt.skinning===!1||!$.isSkinnedMesh&&Pt.skinning===!0||$.isInstancedMesh&&Pt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Pt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Pt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Pt.instancingMorph===!1&&$.morphTexture!==null||Pt.envMap!==Gt||W.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==tt.numPlanes||Pt.numIntersection!==tt.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==oe||Pt.morphTargets!==Dt||Pt.morphNormals!==ne||Pt.morphColors!==ze||Pt.morphTargetsCount!==fn||Pt.numLightProbeGrids!==hd(y.state.lightProbeGridArray)?_e=!0:(Pt.outputColorSpace!==xt||Pt.toneMapping!==Re)&&(hs=!0):(_e=!0,Pt.__version=W.version);let pn=Pt.currentProgram;(_e===!0||hs===!0)&&(pn=hs===!0?c0(W,F,$,xt,Re):Ba(W,F,$),L&&W.isNodeMaterial&&L.onUpdateProgram(W,pn,Pt));let so=!1,Vi=!1,us=!1,ge=pn.getUniforms(),rn=Pt.uniforms;if(ut.useProgram(pn.program)&&(so=!0,Vi=!0,us=!0),W.id!==O&&(O=W.id,Vi=!0),so||X!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ge.setValue(z,"projectionMatrix",A.projectionMatrix),ge.setValue(z,"viewMatrix",A.matrixWorldInverse);let tn=ge.map.cameraPosition;tn!==void 0&&tn.setValue(z,me.setFromMatrixPosition(A.matrixWorld)),xe.logarithmicDepthBuffer&&ge.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ge.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,Vi=!0,us=!0)}if(Pt.needsLights&&(yn.state.sunShadowMap.length>0&&ge.setValue(z,"sunShadowMap",yn.state.sunShadowMap,Zt),yn.state.directionalShadowMap.length>0&&ge.setValue(z,"directionalShadowMap",yn.state.directionalShadowMap,Zt),yn.state.spotShadowMap.length>0&&ge.setValue(z,"spotShadowMap",yn.state.spotShadowMap,Zt),yn.state.pointShadowMap.length>0&&ge.setValue(z,"pointShadowMap",yn.state.pointShadowMap,Zt)),$.isSkinnedMesh){ge.setOptional(z,$,"bindMatrix"),ge.setOptional(z,$,"bindMatrixInverse");let Pe=$.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ge.setValue(z,"boneTexture",Pe.boneTexture,Zt))}$.isBatchedMesh&&(ge.setOptional(z,$,"batchingTexture"),ge.setValue(z,"batchingTexture",$._matricesTexture,Zt),ge.setOptional(z,$,"batchingIdTexture"),ge.setValue(z,"batchingIdTexture",$._indirectTexture,Zt),ge.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&ge.setValue(z,"batchingColorTexture",$._colorsTexture,Zt));let ii=J.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&N.update($,J,pn),(Vi||Pt.receiveShadow!==$.receiveShadow)&&(Pt.receiveShadow=$.receiveShadow,ge.setValue(z,"receiveShadow",$.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=V1()),Vi){if(ge.setValue(z,"toneMappingExposure",E.toneMappingExposure),Pt.needsLights&&u0(rn,us),vt&&W.fog===!0&&pt.refreshFogUniforms(rn,vt),pt.refreshMaterialUniforms(rn,W,Z,Mt,y.state.transmissionRenderTarget[A.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Pe=M,tn=0;for(let di of y.state.lightProbeGridArray)di.texture!==null&&(Pe.textures[tn]=di.texture,Pe.min[tn]=di.boundingBox.min,Pe.max[tn]=di.boundingBox.max,Pe.resolution[tn]=di.resolution,Pe.intensity[tn]=di.intensity,tn++);for(let di in Pe)Pe[di].length=tn;rn.probesSH.value=Pe.textures,rn.probesMin.value=Pe.min,rn.probesMax.value=Pe.max,rn.probesResolution.value=Pe.resolution,rn.probesIntensity.value=Pe.intensity}va.upload(z,ud(Pt),rn,Zt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(va.upload(z,ud(Pt),rn,Zt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ge.setValue(z,"center",$.center),ge.setValue(z,"modelViewMatrix",$.modelViewMatrix),ge.setValue(z,"normalMatrix",$.normalMatrix),ge.setValue(z,"modelMatrix",$.matrixWorld),W.uniformsGroups!==void 0){let Pe=W.uniformsGroups;for(let tn=0,di=Pe.length;tn<di;tn++){let pd=Pe[tn];bt.update(pd,pn),bt.bind(pd,pn)}}return pn}function u0(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function d0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,F,J){let W=kt.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),kt.get(A.texture).__webglTexture=F,kt.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let J=kt.get(A);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,J=0){V=A,B=F,U=J;let W=null,$=!1,vt=!1;if(A){let xt=kt.get(A);if(xt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(z.FRAMEBUFFER,xt.__webglFramebuffer),at.copy(A.viewport),nt.copy(A.scissor),Et=A.scissorTest,ut.viewport(at),ut.scissor(nt),ut.setScissorTest(Et),O=-1;return}else if(xt.__webglFramebuffer===void 0)Zt.setupRenderTarget(A);else if(xt.__hasExternalTextures)Zt.rebindTextures(A,kt.get(A.texture).__webglTexture,kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xt=A.depthTexture;if(xt.__boundDepthTexture!==Xt){if(Xt!==null&&kt.has(Xt)&&(A.width!==Xt.image.width||A.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(A)}}let wt=A.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(vt=!0);let Gt=kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?W=Gt[F][J]:W=Gt[F],$=!0):A.samples>0&&Zt.useMultisampledRTT(A)===!1?W=kt.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?W=Gt[J]:W=Gt,at.copy(A.viewport),nt.copy(A.scissor),Et=A.scissorTest}else at.copy(ht).multiplyScalar(Z).round(),nt.copy(Vt).multiplyScalar(Z).round(),Et=Ft;if(J!==0&&(W=P),ut.bindFramebuffer(z.FRAMEBUFFER,W)&&ut.drawBuffers(A,W),ut.viewport(at),ut.scissor(nt),ut.setScissorTest(Et),$){let xt=kt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,J)}else if(vt){let xt=F;for(let wt=0;wt<A.textures.length;wt++){let Gt=kt.get(A.textures[wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+wt,Gt.__webglTexture,J,xt)}}else if(A!==null&&J!==0){let xt=kt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xt.__webglTexture,J)}O=-1};function fd(A){let F=kt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=xe.textureFormatReadable(A.format),F.__typeReadable=xe.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,J,W,$,vt,Ct,xt=0){if(!(A&&A.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt){let Gt=ut.getBoundFramebuffer(z.READ_FRAMEBUFFER);ut.bindFramebuffer(z.READ_FRAMEBUFFER,wt);try{let Xt=A.textures[xt],oe=Xt.format,Dt=Xt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let ne=fd(Xt);if(ne.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&J>=0&&J<=A.height-$&&z.readPixels(F,J,W,$,dt.convert(oe),dt.convert(Dt),vt)}finally{ut.bindFramebuffer(z.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,F,J,W,$,vt,Ct,xt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt)if(F>=0&&F<=A.width-W&&J>=0&&J<=A.height-$){let Gt=ut.getBoundFramebuffer(z.READ_FRAMEBUFFER);ut.bindFramebuffer(z.READ_FRAMEBUFFER,wt);let Xt=A.textures[xt],oe=Xt.format,Dt=Xt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let ne=fd(Xt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ze),z.bufferData(z.PIXEL_PACK_BUFFER,vt.byteLength,z.STREAM_READ),z.readPixels(F,J,W,$,dt.convert(oe),dt.convert(Dt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(z.READ_FRAMEBUFFER,Gt);let Re=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Df(z,Re,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ze),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,vt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ze),z.deleteSync(Re),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,J=0){let W=Math.pow(2,-J),$=Math.floor(A.image.width*W),vt=Math.floor(A.image.height*W),Ct=F!==null?F.x:0,xt=F!==null?F.y:0;Zt.setTexture2D(A,0),ut.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ct,xt,$,vt),ut.unbindTexture()},this.copyTextureToTexture=function(A,F,J=null,W=null,$=0,vt=0){let Ct,xt,wt,Gt,Xt,oe,Dt,ne,ze,Re=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(J!==null)Ct=J.max.x-J.min.x,xt=J.max.y-J.min.y,wt=J.isBox3?J.max.z-J.min.z:1,Gt=J.min.x,Xt=J.min.y,oe=J.isBox3?J.min.z:0;else{let ge=Math.pow(2,-$);Ct=Math.floor(A.width*ge),xt=Math.floor(A.height*ge),A.isDataArrayTexture?wt=Re.depth:A.isData3DTexture?wt=Math.floor(Re.depth*ge):wt=1,Gt=0,Xt=0,oe=0}W!==null?(Dt=W.x,ne=W.y,ze=W.z):(Dt=0,ne=0,ze=0);let Ee=dt.convert(F.format),fn=dt.convert(F.type),Pt;F.isData3DTexture?(Zt.setTexture3D(F,0),Pt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Zt.setTexture2DArray(F,0),Pt=z.TEXTURE_2D_ARRAY):(Zt.setTexture2D(F,0),Pt=z.TEXTURE_2D),ut.activeTexture(z.TEXTURE0),ut.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),ut.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ut.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let yn=ut.getParameter(z.UNPACK_ROW_LENGTH),_e=ut.getParameter(z.UNPACK_IMAGE_HEIGHT),hs=ut.getParameter(z.UNPACK_SKIP_PIXELS),pn=ut.getParameter(z.UNPACK_SKIP_ROWS),so=ut.getParameter(z.UNPACK_SKIP_IMAGES);ut.pixelStorei(z.UNPACK_ROW_LENGTH,Re.width),ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re.height),ut.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),ut.pixelStorei(z.UNPACK_SKIP_ROWS,Xt),ut.pixelStorei(z.UNPACK_SKIP_IMAGES,oe);let Vi=A.isDataArrayTexture||A.isData3DTexture,us=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let ge=kt.get(A),rn=kt.get(F),ii=kt.get(ge.__renderTarget),Pe=kt.get(rn.__renderTarget);ut.bindFramebuffer(z.READ_FRAMEBUFFER,ii.__webglFramebuffer),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let tn=0;tn<wt;tn++)Vi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(A).__webglTexture,$,oe+tn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(F).__webglTexture,vt,ze+tn)),z.blitFramebuffer(Gt,Xt,Gt+Ct,Xt+xt,Dt,ne,Dt+Ct,ne+xt,z.DEPTH_BUFFER_BIT,z.NEAREST);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||kt.has(A)){let ge=kt.get(A),rn=kt.get(F);ut.bindFramebuffer(z.READ_FRAMEBUFFER,D),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let ii=0;ii<wt;ii++)Vi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ge.__webglTexture,$,oe+ii):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ge.__webglTexture,$),us?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rn.__webglTexture,vt,ze+ii):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,rn.__webglTexture,vt),$!==0?z.blitFramebuffer(Gt,Xt,Gt+Ct,Xt+xt,Dt,ne,Dt+Ct,ne+xt,z.COLOR_BUFFER_BIT,z.NEAREST):us?z.copyTexSubImage3D(Pt,vt,Dt,ne,ze+ii,Gt,Xt,Ct,xt):z.copyTexSubImage2D(Pt,vt,Dt,ne,Gt,Xt,Ct,xt);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else us?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Pt,vt,Dt,ne,ze,Ct,xt,wt,Ee,fn,Re.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Pt,vt,Dt,ne,ze,Re.width,Re.height,wt,Ee,Re.data):z.texSubImage3D(Pt,vt,Dt,ne,ze,Ct,xt,wt,Ee,fn,Re):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,vt,Dt,ne,Ct,xt,Ee,fn,Re.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,vt,Dt,ne,Re.width,Re.height,Ee,Re.data):z.texSubImage2D(z.TEXTURE_2D,vt,Dt,ne,Ct,xt,Ee,fn,Re);ut.pixelStorei(z.UNPACK_ROW_LENGTH,yn),ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_e),ut.pixelStorei(z.UNPACK_SKIP_PIXELS,hs),ut.pixelStorei(z.UNPACK_SKIP_ROWS,pn),ut.pixelStorei(z.UNPACK_SKIP_IMAGES,so),vt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Pt),ut.unbindTexture()},this.initRenderTarget=function(A){kt.get(A).__webglFramebuffer===void 0&&Zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Zt.setTextureCube(A,0):A.isData3DTexture?Zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Zt.setTexture2DArray(A,0):Zt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){B=0,U=0,V=null,ut.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var yu=Math.PI*2,q=(i,t=0,e=1)=>i<t?t:i>e?e:i,ft=(i,t,e)=>i+(t-i)*e,lc=(i,t,e)=>{let n=q((e-i)/(t-i));return n*n*(3-2*n)},Vn=(i,t,e,n)=>ft(i,t,1-Math.exp(-e*n)),cc=(i,t)=>{let e=(t-i)%yu;return e>Math.PI&&(e-=yu),e<-Math.PI&&(e+=yu),e};function ie(i){let t=(typeof i=="string"?hn(i):i)>>>0||1,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.int=(n,s)=>n+Math.floor(e()*(s-n+1)),e.de=n=>n[Math.floor(e()*n.length)],e.faixa=(n,s)=>n+e()*(s-n),e.gauss=()=>{let n=0;for(let s=0;s<4;s++)n+=e();return(n-2)/.58},e.peso=n=>{let s=0;for(let r in n)s+=n[r];let a=e()*s;for(let r in n)if(a-=n[r],a<=0)return r;return Object.keys(n)[0]},e}function hn(i){let t=2166136261;i=""+i;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var Si=i=>new Promise(t=>setTimeout(t,i));function Ur(i){let t=parseInt(i.slice(1),16);return[t>>16,t>>8&255,t&255]}function Ke(i,t,e){let n=Ur(i),s=Ur(t);return"#"+n.map((a,r)=>Math.round(ft(a,s[r],e)).toString(16).padStart(2,"0")).join("")}var ae=i=>{let[t,e,n]=Ur(i);return(t*.3+e*.59+n*.11)/255};var Ze=null;async function yp(i){let t=await fetch(i);if(!t.ok)throw Error("jogador "+t.status);let e=await t.arrayBuffer(),n=new Uint8Array(e);n[0]===31&&n[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let s=new DataView(e),a=s.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,a))),o=8+a,l={I2:Int16Array,U2:Uint16Array,U1:Uint8Array},c=p=>{let x=r.a[p];if(!x)return null;let[m,g,_,T]=x;if(!T)return new l[_](e.slice(o+m,o+m+g*+_[1]));let M=new Uint8Array(e,o+m,g*2),S=new l[_](g);for(let y=0;y<g;y++){let v=M[y]|M[g+y]<<8;S[y]=y>=T?v+S[y-T]:v}return S},u=c("base"),f=new Float32Array(u.length);for(let p=0;p<f.length;p++)f[p]=u[p]*r.q;let d={};for(let p in r.parts){let x=r.parts[p];d[p]={mat:x.mat,nw:x.nw,nr:x.nr,i:c(p+".i"),w:c(p+".w"),m:c(p+".m"),r:c(p+".r"),u:c(p+".u"),s:c(p+".s"),k:c(p+".k"),l:[c(p+".0"),c(p+".1"),c(p+".2")]},d[p].t=c(p+".t")||d[p].l[0]}let h={};return r.morphs.forEach((p,x)=>h[p]=x),Ze={q:r.q,nB:r.nBase,B:f,mo:c("morphs"),ix:h,ossos:r.bones,juntas:r.joints,jOff:r.jointOff,P:d,rect:r.rect}}var Rs=()=>Ze,TT=new Proxy({},{get:(i,t)=>Ze.ossos.findIndex(e=>e[0]===t)});function Mp(i,t){let e={},s=(c,u)=>{u&&Ze.ix[c]!==void 0&&(e[c]=(e[c]||0)+u)},a=q((t-10)/9.5),r=1-a*a*(3-2*a),o=q((t-27)/63)*.92,l=1-r-o;for(let[c,u]of[["child",r],["young",l],["old",o]]){if(u<=0)continue;s(`m.${c}`,u),s(`m.${c}.african`,u*i.af),s(`m.${c}.asian`,u*i.as),s(`m.${c}.caucasian`,u*i.ca);let f=c==="old"?"young":c;s(`m.${f}.${i.peso>0?"gordo":"magro"}`,u*Math.abs(i.peso)),s(`m.${f}.${i.altura>0?"alto":"baixo"}`,u*Math.abs(i.altura)),f==="young"&&s(`m.young.${i.musculo>0?"forte":"fraco"}`,u*Math.abs(i.musculo))}for(let c in i.rosto){let u=i.rosto[c];s(c+(u<0?"-":"+"),Math.abs(u)*(1-.35*r))}if(i.forma)for(let c in i.forma)s("forma."+c,i.forma[c]*(1-.4*r));return e}function bp(i){let t=Ze.nB*3,e=new Float32Array(t);e.set(Ze.B);for(let o in i){let l=i[o]*Ze.q,c=Ze.ix[o]*t,u=Ze.mo;for(let f=0;f<t;f++){let d=u[c+f];d&&(e[f]+=d*l)}}let n=Ze.juntas.map((o,l)=>{let c=0,u=0,f=0;for(let h of o)c+=e[h*3],u+=e[h*3+1],f+=e[h*3+2];let d=Ze.jOff[l]||[0,0,0];return[c/o.length+d[0],u/o.length+d[1],f/o.length+d[2]]}),[s,a,r]=n[0];for(let o=0;o<t;o+=3)e[o]-=s,e[o+1]-=a,e[o+2]-=r;for(let o of n)o[0]-=s,o[1]-=a,o[2]-=r;return{P:e,J:n}}function Mu(i,t,e,n=1,s){let a=t.map(_=>Ze.P[_]).filter(_=>_&&_.l[e].length),r=0,o=0,l=a.map(_=>{let T=_.l[e],M=new Int32Array(_.nr).fill(-1),S=0;for(let v=0;v<T.length;v++)M[T[v]]<0&&(M[T[v]]=S++);let y=r;return r+=S,o+=T.length,{mp:M,c:S,o:y}}),c=new Float32Array(r*3),u=new Int8Array(r*4),f=new Float32Array(r*2),d=new Uint8Array(r*4),h=new Uint8Array(r*4),p=r>65535?new Uint32Array(o):new Uint16Array(o),x=0,m=(s||[]).map(()=>new Float32Array(r*3));a.forEach((_,T)=>{let{mp:M,c:S,o:y}=l[T],v=_.m,b=Ze.q*n,R=new Float32Array(_.nw*3);for(let D=0;D<_.nw;D++){let k=_.w[D*2]/16384,B=_.w[D*2+1]/16384,U=1-k-B,V=_.i[D*3]*3,O=_.i[D*3+1]*3,X=_.i[D*3+2]*3;for(let at=0;at<3;at++)R[D*3+at]=i[V+at]*k+i[O+at]*B+i[X+at]*U+v[D*3+at]*b}let E=new Float32Array(_.nw*3),C=_.t,L=_.r;for(let D=0;D<C.length;D+=3){let k=L[C[D]]*3,B=L[C[D+1]]*3,U=L[C[D+2]]*3,V=R[B]-R[k],O=R[B+1]-R[k+1],X=R[B+2]-R[k+2],at=R[U]-R[k],nt=R[U+1]-R[k+1],Et=R[U+2]-R[k+2],Y=O*Et-X*nt,Q=X*at-V*Et,it=V*nt-O*at;for(let Mt of[k,B,U])E[Mt]+=Y,E[Mt+1]+=Q,E[Mt+2]+=it}for(let D=0;D<_.nr;D++){let k=M[D];if(k<0)continue;let B=y+k,U=L[D],V=Math.hypot(E[U*3],E[U*3+1],E[U*3+2])||1;for(let O=0;O<3;O++)c[B*3+O]=R[U*3+O],u[B*4+O]=Math.round(E[U*3+O]/V*127);f[B*2]=_.u[D*2]/16384,f[B*2+1]=_.u[D*2+1]/16384;for(let O=0;O<4;O++)d[B*4+O]=_.s[U*4+O],h[B*4+O]=_.k[U*4+O];m.forEach((O,X)=>{let at=Ze.ix[s[X]]*Ze.nB*3,nt=_.w[U*2]/16384,Et=_.w[U*2+1]/16384,Y=1-nt-Et;for(let Q=0;Q<3;Q++)O[B*3+Q]=(Ze.mo[at+_.i[U*3]*3+Q]*nt+Ze.mo[at+_.i[U*3+1]*3+Q]*Et+Ze.mo[at+_.i[U*3+2]*3+Q]*Y)*b})}let P=_.l[e];for(let D=0;D<P.length;D++)p[x++]=M[P[D]]+y});let g=new Be;return g.setAttribute("position",new ve(c,3)),g.setAttribute("normal",new ve(u,4,!0)),g.setAttribute("uv",new ve(f,2)),g.setAttribute("skinIndex",new ve(d,4)),g.setAttribute("skinWeight",new ve(h,4,!0)),g.setIndex(new ve(p,1)),m.length&&(g.morphAttributes.position=m.map(_=>new ve(_,3)),g.morphTargetsRelative=!0),g.boundingSphere=new An(new G,2.2),g}function Sp(i){let t=Ze.ossos.map(([e])=>{let n=new ha;return n.name=e,n});return Ze.ossos.forEach(([e,n],s)=>{let a=i[s],r=n>=0?i[n]:[0,0,0];t[s].position.set(a[0]-r[0],a[1]-r[1],a[2]-r[2]),n>=0&&t[n].add(t[s])}),t}var he=null;async function Pp(i){let t=await fetch(i);if(!t.ok)throw Error("movimentos "+t.status);let e=await t.arrayBuffer(),n=new Uint8Array(e);n[0]===31&&n[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let s=new DataView(e).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,s))),r=4+s,o=a.ossos.length;he={nb:o,ossos:a.ossos,c:{},ix:{}},a.ossos.forEach((l,c)=>he.ix[l]=c),he.esp=a.ossos.map(l=>{let c=l.at(-1);return c==="E"&&a.ossos.includes(l.slice(0,-1)+"D")?he.ix[l.slice(0,-1)+"D"]:c==="D"&&a.ossos.includes(l.slice(0,-1)+"E")?he.ix[l.slice(0,-1)+"E"]:he.ix[l]});for(let l in a.clipes){let c=a.clipes[l];he.c[l]={...c,q:new Int16Array(e,r+c.o,c.n*o*4),h:new Int16Array(e,r+c.o+c.n*o*8,c.n*4),dur:(c.l?c.n:c.n-1)/30}}return he}var ns=1/32767,ET=new Float32Array(4);function fc(i,t,e,n,s,a,r,o,l,c,u){e*r+n*o+s*l+a*c<0&&(r=-r,o=-o,l=-l,c=-c);let f=e+(r-e)*u,d=n+(o-n)*u,h=s+(l-s)*u,p=a+(c-a)*u,x=1/Math.sqrt(f*f+d*d+h*h+p*p||1);i[t]=f*x,i[t+1]=d*x,i[t+2]=h*x,i[t+3]=p*x}function ya(i,t,e,n=0){let s=he.c[i],a=t*30;s.l?a=(a%s.n+s.n)%s.n:a=q(a,0,s.n-1.001);let r=Math.floor(a),o=s.l?(r+1)%s.n:Math.min(r+1,s.n-1),l=a-r,c=he.nb,u=s.q,f=s.h,d=n?-1:1;for(let h=0;h<c;h++){let p=(n?he.esp[h]:h)*4,x=(r*c+h)*4,m=(o*c+h)*4;fc(e.q,p,u[x]*ns,u[x+1]*ns*d,u[x+2]*ns*d,u[x+3]*ns,u[m]*ns,u[m+1]*ns*d,u[m+2]*ns*d,u[m+3]*ns,l)}for(let h=0;h<4;h++)e.h[h]=ft(f[r*4+h],f[o*4+h],l)/8192*(h===0?d:1);return e}var dc=()=>({q:new Float32Array(he.nb*4),h:new Float32Array(4)});function hc(i,t,e,n=i,s){for(let a=0;a<he.nb;a++){let r=s?e*s[a]:e,o=a*4;if(r<=0){if(n!==i)for(let l=0;l<4;l++)n.q[o+l]=i.q[o+l];continue}fc(n.q,o,i.q[o],i.q[o+1],i.q[o+2],i.q[o+3],t.q[o],t.q[o+1],t.q[o+2],t.q[o+3],r)}for(let a=0;a<4;a++)n.h[a]=ft(i.h[a],t.h[a],e);return n}var Ma=(i,t,e,n,s,a)=>{let r=i[t],o=i[t+1],l=i[t+2],c=i[t+3];i[t]=c*e+r*a+o*s-l*n,i[t+1]=c*n-r*s+o*a+l*e,i[t+2]=c*s+r*n-o*e+l*a,i[t+3]=c*a-r*e-o*n-l*s},ba=(i,t,e,n,s,a)=>{let r=i[t],o=i[t+1],l=i[t+2],c=i[t+3];i[t]=a*r+e*c+n*l-s*o,i[t+1]=a*o-e*l+n*c+s*r,i[t+2]=a*l+e*o-n*r+s*c,i[t+3]=a*c-e*r-n*o-s*l},H1=(i,t,e)=>{let n=i[t+3],s=1;n<0&&(s=-1,n=-n);let a=Math.acos(q(n,-1,1)),r=Math.sin(a);if(r<1e-4)return;let o=Math.sin(a*e)/r*s;i[t]*=o,i[t+1]*=o,i[t+2]*=o,i[t+3]=Math.cos(a*e)},Qn=(i,t)=>{let e=Math.sin(t/2);return[i===0?e:0,i===1?e:0,i===2?e:0,Math.cos(t/2)]},We=new G,uc=new G,Cs=new G,Tp=new G,un=new Ve,bu=new Ve,RT=new Jt,Pn=new G,wp=new G,Ap=new G,Ep={carrinho:[["quadril",-52,0,0],["lombar",18,0,0],["peito",22,0,0],["cabeca",18,0,0],["coxaD",-58,0,-4],["canelaD",12,0,0],["peD",-18,0,0],["coxaE",-82,0,34],["canelaE",112,0,0],["bracoE",30,0,-34],["bracoD",42,0,34],["antebracoE",-30,0,0],["antebracoD",-24,0,0]],ajoelha:[["quadril",-16,0,0],["lombar",-8,0,0],["peito",-14,0,0],["cabeca",-18,0,0],["coxaE",-22,0,9],["coxaD",-22,0,-9],["canelaE",112,0,0],["canelaD",112,0,0],["peE",52,0,0],["peD",52,0,0],["bracoE",-8,0,36],["bracoD",-8,0,-36],["antebracoE",-18,-20,0],["antebracoD",-18,20,0]],bracos:[["bracoE",-22,0,92],["bracoD",-22,0,-92],["antebracoE",-14,-18,12],["antebracoD",-14,18,-12],["peito",-10,0,0],["cabeca",-10,0,0]],aviao:[["bracoE",0,0,42],["bracoD",0,0,-42],["antebracoE",-4,0,0],["antebracoD",-4,0,0],["peito",10,0,0]],maos:[["bracoE",-62,-46,58],["bracoD",-62,46,-58],["antebracoE",-60,-88,0],["antebracoD",-60,88,0],["cabeca",22,0,0],["peito",10,0,0]],queda:[["quadril",74,0,0],["lombar",-10,0,0],["peito",-12,0,0],["cabeca",-26,0,0],["coxaE",-8,0,6],["coxaD",-26,0,-8],["canelaE",26,0,0],["canelaD",62,0,0],["bracoE",-96,0,40],["bracoD",-96,0,-40],["antebracoE",-52,0,0],["antebracoD",-52,0,0]],esticado:[["quadril",0,0,0],["lombar",-6,0,0],["peito",-8,0,0],["cabeca",-4,0,0],["coxaE",-12,0,3],["coxaD",-34,0,-5],["canelaE",16,0,0],["canelaD",52,0,0],["peE",30,0,0],["peD",26,0,0],["bracoE",-168,0,-12],["bracoD",-168,0,12],["antebracoE",-10,0,0],["antebracoD",-10,0,0]],abraco:[["bracoE",-72,0,10],["bracoD",-78,0,-10],["antebracoE",-52,-24,0],["antebracoD",-56,24,0],["peito",14,0,0],["lombar",8,0,0],["cabeca",12,0,0]]},Fr=null,W1=new vn;function Rp(){if(Fr)return Fr;Fr={};for(let i in Ep){let t=dc();for(let e=0;e<he.nb;e++)t.q[e*4+3]=1;t.m=new Float32Array(he.nb);for(let[e,n,s,a]of Ep[i])un.setFromEuler(W1.set(n*Math.PI/180,s*Math.PI/180,a*Math.PI/180,"ZYX")),t.q.set([un.x,un.y,un.z,un.w],he.ix[e]*4),t.m[he.ix[e]]=1;Fr[i]=t}return Fr}var Ip=()=>Ip.m??=Float32Array.from(he.ossos.map(i=>/torax|peito|pescoco|cabeca|clav|braco|mao/.test(i)?1:i==="lombar"?.5:0)),Sa=class{constructor(t){this.J=t,this.P=dc(),this.A=dc(),this.B=dc(),this.fase=Math.random(),this.t=Math.random()*9,this.pa=0,this.v=0,this.inc=0,this.incL=0,this.ang=0,this.gy=null,this.pis=1+Math.random()*3,this.cabY=0,this.cabP=0;let e=he.ossos.map(r=>t.b[r]);this.os=e;let n=(r,o)=>t.b[o].position.length();this.perna=n("coxaE","canelaE")+n("canelaE","peE");let s=t.J,a=r=>q1(t,r);this.hA=s[a("peE")][1]-t.pe,this.hT=s[a("pontaE")][1]-t.pe,this.rest=t.b.quadril.position.clone(),this.vis=new G}passo(t,e){let{P:n,A:s,B:a,J:r}=this,o=r.grupo,l=r.esc,c=this.perna*l;this.t+=t;let u=Math.hypot(e.vx,e.vz);this.v=Vn(this.v,u,14,t);let f=this.v,d=u>.25?cc(e.yaw,Math.atan2(e.vx,e.vz)):0,h=0;Math.abs(d)>1.75&&(h=1,d=cc(0,d+Math.PI)),this.ang=Vn(this.ang,q(d,-1.2,1.2)*Math.min(1,u/1.2),12,t);let p=he.c,x=p.andar.v*c,m=p.trote.v*c,g=p.correr.v*c,_=p.andar.v*p.andar.dur*c,T=p.trote.v*p.trote.dur*c,M=p.correr.v*p.correr.dur*c,S=q((f-x)/(m-x)),y=q((f-m)/1.6),v=q((f-4.3)/4),b=h?.62*c*1.45:ft(ft(_,T,S),M*(1+.55*v),y);this.fase=(this.fase+(h?-1:1)*0+t*Math.max(f,0)/Math.max(b,.3))%1;let R=this.fase,E=e.tenso>.5?"defesa":"parado";if(ya(E,this.t,n),f>.06){if(h)ya("tras",R*p.tras.dur,s);else if(ya("andar",R*p.andar.dur,s),S>0&&(ya("trote",R*p.trote.dur,a),hc(s,a,S)),y>0&&(ya("correr",R*p.correr.dur,a),hc(s,a,y)),v>0)for(let Z of["coxaE","coxaD","canelaE","canelaD","bracoE","bracoD"])H1(s.q,he.ix[Z]*4,1+(Z[0]==="b"?.25:Z.startsWith("coxa")?.34:.16)*v);hc(n,s,lc(0,.9,f))}if(e.cond&&f>1){for(let[Z,st]of[["bracoE",.22],["bracoD",-.22]])Ma(n.q,he.ix[Z]*4,...Qn(2,st*e.cond));Ma(n.q,he.ix.lombar*4,...Qn(0,.1*e.cond))}if(Math.abs(this.ang)>.01){let Z=he.ix;ba(n.q,Z.quadril*4,...Qn(1,this.ang));for(let st of["lombar","torax","peito"])ba(n.q,Z[st]*4,...Qn(1,-this.ang*.3))}let C=Math.cos(e.yaw),L=Math.sin(e.yaw),P=(e.vx-(this.pvx??e.vx))/Math.max(t,.001),D=(e.vz-(this.pvz??e.vz))/Math.max(t,.001);this.pvx=e.vx,this.pvz=e.vz;let k=P*L+D*C,B=P*C-D*L;this.inc=Vn(this.inc,q(k*.014,-.22,.2)-v*.2,7,t),this.incL=Vn(this.incL,q(-B*.022,-.3,.3),7,t),ba(n.q,he.ix.quadril*4,...Qn(0,this.inc)),ba(n.q,he.ix.quadril*4,...Qn(2,this.incL));let U=e.acao,V=0,O=0,X=0,at=0;this.pa=U?1:Math.max(0,this.pa-t/.22),U&&(this.ua=U);let nt=U||(this.pa>0?this.ua:null);if(nt){let Z=U?lc(0,nt.ent??.12,nt.t-(nt.ini??0)*0)*(nt.peso??1):this.pa*(nt.peso??1);if(nt.clipe){let st=he.c[nt.clipe],ct=(nt.de??0)+nt.t*(nt.vel??1);ya(nt.clipe,ct,a,nt.esp);let ht=st.l?1:1-lc(st.dur-.28,st.dur,ct);hc(n,a,Z*ht,n,nt.cima?Ip():null),nt.raiz&&(V=a.h[0]*c*Z*ht,O=a.h[2]*c*Z*ht)}if(nt.pose){let st=Rp()[nt.pose];for(let ct=0;ct<he.nb;ct++)if(st.m[ct]){let ht=ct*4;fc(n.q,ht,n.q[ht],n.q[ht+1],n.q[ht+2],n.q[ht+3],st.q[ht],st.q[ht+1],st.q[ht+2],st.q[ht+3],Z)}nt.livre&&(X=Z),n.h[3]*=1-Z}if(nt.pose2){let st=Rp()[nt.pose2];for(let ct=0;ct<he.nb;ct++)if(st.m[ct]){let ht=ct*4;fc(n.q,ht,n.q[ht],n.q[ht+1],n.q[ht+2],n.q[ht+3],st.q[ht],st.q[ht+1],st.q[ht+2],st.q[ht+3],Z)}}if(nt.rola&&(at=nt.rola*Z),nt.nod){let st=Math.sin(q((nt.t-nt.nod+.16)/.32)*Math.PI);ba(n.q,he.ix.peito*4,...Qn(0,-.35*Math.cos(q((nt.t-nt.nod+.16)/.32)*Math.PI)*st)),Ma(n.q,he.ix.pescoco*4,...Qn(0,.55*st))}}if(e.olha&&!(nt&&nt.semCabeca)){We.set(e.olha.x-e.x,e.olha.y-1.5,e.olha.z-e.z);let Z=Math.hypot(We.x,We.z),st=cc(e.yaw,Math.atan2(We.x,We.z));st=Math.abs(st)>2.4?0:q(st,-1.15,1.15);let ct=q(-Math.atan2(We.y,Math.max(Z,.6)),-.5,.75);this.cabY=Vn(this.cabY,st,7,t),this.cabP=Vn(this.cabP,ct,7,t)}else this.cabY=Vn(this.cabY,0,5,t),this.cabP=Vn(this.cabP,0,5,t);let Et=nt?.cab??1;for(let[Z,st]of[["peito",.18],["pescoco",.34],["cabeca",.42]])ba(n.q,he.ix[Z]*4,...Qn(1,this.cabY*st*Et)),Ma(n.q,he.ix[Z]*4,...Qn(0,this.cabP*(Z==="peito"?.1:st)*Et*.8));e.ergue&&(Ma(n.q,he.ix.pescoco*4,...Qn(0,-e.ergue*.45)),Ma(n.q,he.ix.cabeca*4,...Qn(0,-e.ergue*.55)));for(let Z=0;Z<he.nb;Z++){let st=Z*4;this.os[Z].quaternion.set(n.q[st],n.q[st+1],n.q[st+2],n.q[st+3])}at&&(un.setFromAxisAngle(We.set(0,0,1),at),r.b.quadril.quaternion.premultiply(un));let Y=e.gol?.12:.42+.25*v;for(let Z of["E","D"]){let st=Z==="E"?1:-1;r.b["dedosA"+Z].quaternion.setFromAxisAngle(We.set(0,.25*st,-1*st).normalize(),Y),r.b["dedosB"+Z].quaternion.setFromAxisAngle(We.set(0,.25*st,-1*st).normalize(),Y*1.2)}let Q=r.b.quadril,it=9;for(let Z of["E","D"])Pn.copy(r.b["coxa"+Z].position).applyQuaternion(Q.quaternion),un.copy(Q.quaternion).multiply(r.b["coxa"+Z].quaternion),Pn.add(We.copy(r.b["canela"+Z].position).applyQuaternion(un)),X&&(it=Math.min(it,Pn.y-.055)),un.multiply(r.b["canela"+Z].quaternion),Pn.add(We.copy(r.b["pe"+Z].position).applyQuaternion(un)),un.multiply(r.b["pe"+Z].quaternion),it=Math.min(it,Pn.y+We.set(0,-this.hA,-.055).applyQuaternion(un).y),Pn.add(We.copy(r.b["ponta"+Z].position).applyQuaternion(un)),un.multiply(r.b["ponta"+Z].quaternion),it=Math.min(it,Pn.y+We.set(0,-this.hT,.055).applyQuaternion(un).y);X&&(it=Math.min(it,-.115),(nt.pose==="queda"||at)&&(it=Math.min(it,-.13)));let Mt=-it+n.h[3]*this.perna*(nt&&nt.clipe&&!nt.semAlt?1:.55);if(this.gy=this.gy===null?Mt:Vn(this.gy,Mt,X?16:40,t),Q.position.set(0,this.gy,0),this.vis.set(e.x+(V*C+O*L),e.y||0,e.z+(-V*L+O*C)),o.position.copy(this.vis),o.rotation.y=e.yaw,this.pis-=t,r.faces){let Z=this.pis<.12?Math.sin(q(this.pis/.12)*Math.PI):0;this.pis<0&&(this.pis=2+Math.random()*4),r.rosto(0,Z),r.rosto(1,this.sor=Vn(this.sor||0,e.sorri||0,5,t)),r.rosto(2,this.esf=Vn(this.esf||0,e.forca||0,8,t)),r.rosto(3,this.esp=Vn(this.esp||0,e.espanto||0,6,t))}}alcanca(t,e,n,s,a,r){if(a<=0)return;let o=this.J,l=o.b[t],c=o.b[e],u=o.b[n];o.grupo.updateMatrixWorld(!0),l.getWorldPosition(Pn),c.getWorldPosition(We),u.getWorldPosition(uc);let f=Pn.distanceTo(We),d=We.distanceTo(uc);Cs.copy(s).sub(Pn);let h=q(Cs.length(),.08,(f+d)*.995);Cs.normalize(),Tp.copy(r).addScaledVector(Cs,-r.dot(Cs)).normalize();let p=q((f*f+h*h-d*d)/(2*f*h),-1,1),x=Math.sqrt(1-p*p);wp.copy(Pn).addScaledVector(Cs,p*f).addScaledVector(Tp,x*f),Ap.copy(Pn).addScaledVector(Cs,h);let m=(g,_,T,M)=>{g.getWorldQuaternion(un),T.normalize(),M.normalize(),bu.setFromUnitVectors(T,M),a<1&&bu.slerp(new Ve,1-a),g.parent.getWorldQuaternion(Cp);let S=bu.multiply(un);g.quaternion.copy(Cp.invert().multiply(S)),g.updateMatrixWorld(!0)};m(l,c,We.clone().sub(Pn),wp.clone().sub(Pn)),c.getWorldPosition(We),u.getWorldPosition(uc),m(c,u,uc.clone().sub(We),Ap.clone().sub(We))}osso(t,e){return this.J.grupo.updateMatrixWorld(!0),this.J.b[t].getWorldPosition(e||new G)}},Cp=new Ve,q1=(i,t)=>Rs().ossos.findIndex(e=>e[0]===t);var Ne=(i,t,e)=>{let n=q((e-i)/(t-i));return n*n*(3-2*n)},Hn={maquina:{n:"M\xE1quina baixa",L:i=>.0045,d:1.5,c:0,k:[5,3,1],v:i=>[0,0,0]},rente:{n:"Rente com degrad\xEA",L:i=>.002+.01*Ne(.18,.55,i.a),d:1.25,c:.15,k:[7,4,2],v:i=>[0,-.2,.35]},degrade:{n:"Degrad\xEA com volume",L:i=>.0015+.03*Ne(.3,.62,i.a)*(1-.25*Ne(110,170,i.f)),d:.95,c:.12,k:[18,6,2],v:i=>[i.lado*.35,.1,.55]},topete:{n:"Topete",L:i=>.002+.046*Ne(.38,.68,i.a)*(1-.45*Ne(70,150,i.f)),d:.85,c:.08,k:[20,7,2],v:i=>[i.x*.5,.55,-.95+.5*Ne(40,0,i.f)]},lateral:{n:"Penteado de lado",L:i=>.004+.034*Ne(.16,.55,i.a),d:.85,c:.05,k:[18,7,2],v:i=>[.95*(i.a>.45?1:.2*Math.sign(i.x)),i.a>.45?-.15:-.8,i.f<70?.25:-.4]},classico:{n:"Cl\xE1ssico",L:i=>.008+.022*Ne(.05,.55,i.a),d:.9,c:.08,k:[18,6,2],v:i=>[i.x*.5,-.55*(1-i.a),i.f<90?.65:-.35]},medio:{n:"M\xE9dio jogado",L:i=>.024+.02*Ne(.1,.6,i.a),d:.8,c:.18,k:[22,7,3],v:i=>[i.x*.9,-1.1*(1-i.a*.75),i.f<75?.35:-.75]},cacheado:{n:"Cachos com degrad\xEA",L:i=>.002+.04*Ne(.26,.58,i.a),d:.62,c:1,k:[20,7,2],v:i=>[i.x*.3,.05,i.f<80?.45:-.1]},cachosCheios:{n:"Cachos cheios",L:i=>.022+.03*Ne(.05,.6,i.a),d:.6,c:1,k:[22,7,3],v:i=>[i.x*.5,-.25*(1-i.a),i.f<80?.35:-.3]},afro:{n:"Black power",L:i=>.052*Ne(0,1.2,i.sd)+.004,d:.75,c:1.3,k:[22,8,3],v:i=>[0,.1,0]},afroCurto:{n:"Crespo curto",L:i=>.006+.012*Ne(.2,.6,i.a),d:1,c:1,k:[9,5,2],v:i=>[0,0,0]},flat:{n:"Flat top",L:i=>.003+Ne(.36,.52,i.a)*q((1.3-i.a*.98)*.112,.026,.075),d:.8,c:1,k:[22,8,3],v:i=>[0,.5,0]},moicano:{n:"Moicano",L:i=>.0022+.044*Ne(.3,.17,Math.abs(i.x))*Ne(.25,.5,i.a+(i.f>120?.35:0)),d:.85,c:.25,k:[20,7,2],v:i=>[-i.x*.6,.45,-.25]},trancas:{n:"Trancinhas",L:i=>.0075,d:1.3,c:.5,k:[8,4,2],tr:1,v:i=>[0,-.1,-.5]},twists:{n:"Twists",L:i=>.003+.036*Ne(.18,.5,i.a),d:.3,c:.7,k:[20,7,2],v:i=>[i.x*.5,-.05,i.f<80?.5:-.35]},ralo:{n:"Entradas",L:i=>(.004+.01*Ne(.1,.4,i.a))*(i.a>.55?Ne(2.2,4.2,i.sd-2.2*(i.f<60?1:0)):1),d:.9,c:.08,k:[9,5,2],v:i=>[i.x*.4,-.3,-.4]},raspado:{n:"Raspado",L:i=>0,d:1.6,c:0,k:[0,0,0],v:i=>[0,0,0]}},Ps=null;async function Or(){if(Ps)return Ps;let[i,t]=await Promise.all([jn("cabelo_mapa"),jn("fios")]),e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0,256,256);let s=(a,r)=>{let o=new He(a);return o.flipY=!1,o.colorSpace=Tn,r&&(o.wrapS=o.wrapT=Un,o.anisotropy=4),o.needsUpdate=!0,o};return Ps={d:n.getImageData(0,0,256,256).data,mapa:s(i),fios:s(t,1)}}var Lp=()=>Ps.mapa,$1=(i,t)=>{let e=q(i*256-.5,0,254.99),n=q(t*256-.5,0,254.99),s=e|0,a=n|0,r=e-s,o=n-a,l=(a*256+s)*4,c=Ps.d,u=f=>((c[l+f]*(1-r)+c[l+4+f]*r)*(1-o)+(c[l+1024+f]*(1-r)+c[l+1028+f]*r)*o)/255;return[(u(0)-.5)*12,u(1),u(2)]};function Dp(i,t,e,n){let s=Hn[t]||Hn.degrade,a=i.attributes.position.array,r=i.attributes.normal.array,o=i.attributes.uv.array,l=a.length/3,c=i.index.array,u=-9,f=-9,d=9;for(let ct=0;ct<l;ct++)a[ct*3+1]>u&&(u=a[ct*3+1]),a[ct*3+2]>f&&(f=a[ct*3+2]),a[ct*3+2]<d&&(d=a[ct*3+2]);let h=u-.098,p=X1(d,f,.4),x=ie(n.semente||1),m=.92+x()*.16,g=(n.entradas||0)*2.2,_=new Float32Array(l),T=new Float32Array(l*3),M=new Float32Array(l*2),S=new Float32Array(l),y=(ct,ht)=>.86+.14*Math.sin(ct*5.1+(n.semente||0))*Math.cos(ht*4.3+1.3*(n.semente||0));for(let ct=0;ct<l;ct++){let[ht,Vt,Ft]=$1(o[ct*2],o[ct*2+1]),Bt=a[ct*3],ue=a[ct*3+1],pe=a[ct*3+2]-p,re=Math.abs(Math.atan2(Bt,pe))*57.3,de=q((Vt*2.5+7.4-8.68)/1.02,-.6,1),me={f:re,a:de,x:Bt/.075,z:pe/.1,lado:n.lado||1,sd:ht-(re<62?g*Ne(62,25,re)+g*.5*Ne(20,45,re):0)},be=s.L(me)*m*y(Bt*22,pe*22);be*=Ne(-.2,me.f<70?1:.6,me.sd),me.sd<-.5&&(be=0);let Le=s.v(me),qe=Bt,jt=ue-h,z=pe+.012,je=Math.hypot(qe,jt,z)||1,we=Math.acos(q(jt/je,-1,1)),xe=Math.atan2(qe,z);if(M[ct*2]=we*Math.sin(xe)*.095,M[ct*2+1]=we*Math.cos(xe)*.095,n.barba>.42&&Ft>.06&&me.sd<.5){let ut=(.0012+.0085*(n.barba-.42)*(.6+.7*Ne(h-.05,h-.13,ue)))*Ne(.15,.8,Ft);ut>be&&(be=ut,S[ct]=1,M[ct*2]=xe*.085,M[ct*2+1]=ue,Le[0]=0,Le[1]=-.5,Le[2]=.15)}_[ct]=be,T[ct*3]=Le[0],T[ct*3+1]=Le[1],T[ct*3+2]=Le[2]}let v=s.k[e]||0,b=n.barba>.42?[6,3,1][e]:0,R=[],E=[];for(let ct=0;ct<c.length;ct+=3){let ht=c[ct],Vt=c[ct+1],Ft=c[ct+2];Math.max(_[ht],_[Vt],_[Ft])<8e-4||(S[ht]+S[Vt]+S[Ft]>1.5?E:R).push(ht,Vt,Ft)}let C=[[R,v,0],[E,b,1]].filter(ct=>ct[1]&&ct[0].length);if(!C.length)return null;let L=0,P=0;for(let ct of C){let ht=new Int32Array(l).fill(-1),Vt=0;for(let Ft of ct[0])ht[Ft]<0&&(ht[Ft]=Vt++);ct.push(ht,Vt),L+=Vt*ct[1],P+=ct[0].length*ct[1]}let D=(ct,ht)=>new ht(L*ct),k=D(3,Float32Array),B=D(4,Int8Array),U=D(2,Float32Array),V=D(2,Float32Array),O=D(3,Float32Array),X=D(4,Uint8Array),at=D(4,Uint8Array),nt=new(L>65535?Uint32Array:Uint16Array)(P),Et=i.attributes.skinIndex.array,Y=i.attributes.skinWeight.array,Q=(i.morphAttributes.position||[]).map(ct=>ct.array),it=Q.map(()=>D(3,Float32Array)),Mt=0,Z=0;for(let[ct,ht,Vt,Ft,Bt]of C)for(let ue=0;ue<ht;ue++){let pe=(ue+1)/ht;for(let re=0;re<l;re++){let de=Ft[re];if(de<0)continue;let me=Mt+de,be=_[re],Le=pe*be,qe=pe*pe*be*.9;for(let jt=0;jt<3;jt++)k[me*3+jt]=a[re*3+jt]+r[re*4+jt]/127*(Le*.92+6e-4)+T[re*3+jt]*qe,B[me*4+jt]=r[re*4+jt];U[me*2]=M[re*2],U[me*2+1]=M[re*2+1],V[me*2]=o[re*2],V[me*2+1]=o[re*2+1],O[me*3]=pe,O[me*3+1]=Vt,O[me*3+2]=be*100;for(let jt=0;jt<4;jt++)X[me*4+jt]=Et[re*4+jt],at[me*4+jt]=Y[re*4+jt];for(let jt=0;jt<Q.length;jt++)for(let z=0;z<3;z++)it[jt][me*3+z]=Q[jt][re*3+z]}for(let re of ct)nt[Z++]=Ft[re]+Mt;Mt+=Bt}let st=new Be;return st.setAttribute("position",new ve(k,3)),st.setAttribute("normal",new ve(B,4,!0)),st.setAttribute("uv",new ve(U,2)),st.setAttribute("uvc",new ve(V,2)),st.setAttribute("inf",new ve(O,3)),st.setAttribute("skinIndex",new ve(X,4)),st.setAttribute("skinWeight",new ve(at,4,!0)),st.setIndex(new ve(nt,1)),it.length&&(st.morphAttributes.position=it.map(ct=>new ve(ct,3)),st.morphTargetsRelative=!0),st.boundingSphere=new An(new G,2.2),st}var X1=(i,t,e)=>i+(t-i)*e;function Np(i,t,e){let n=Hn[t]||Hn.degrade,s=new Te({color:i,roughness:.74,metalness:0,envMapIntensity:.38,side:_i});return s.onBeforeCompile=a=>{e(a),a.uniforms.bordaF={value:.1},Object.assign(a.uniforms,{mapa:{value:Ps.mapa},fios:{value:Ps.fios},dn:{value:n.d*9.5},ca:{value:n.c},tr:{value:n.tr||0}}),a.vertexShader=`attribute vec2 uvc;attribute vec3 inf;varying vec2 vS,vC;varying vec3 vI;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vS=uv;vC=uvc;vI=inf;`),a.fragmentShader=`varying vec2 vS,vC;varying vec3 vI;vec3 fN;uniform sampler2D mapa,fios;uniform float dn,ca,tr;
`+a.fragmentShader.replace("#include <map_fragment>",`
 vec3 mc=texture2D(mapa,vC).rgb;float h=vI.x;vec2 q=vS*mix(dn,14.,vI.y);float fz=texture2D(fios,q*.17).b;float an=fz*18.+h*(5.+3.*fz);q+=ca*mix(.034,.0,vI.y)*vec2(sin(an),cos(an))*h;vec3 fi=texture2D(fios,q).rgb;float lg=clamp(length(fwidth(q))*26.-.35,0.,1.);vec3 f2=texture2D(fios,q*.31+.37).rgb;float n=mix(fi.r,mix(.80,f2.r+.18,.6),lg);float ralo=(1.-smoothstep(.25,1.25,vI.z))*(1.-vI.y);n-=ralo*(.10+.12*fz)*(.6+.6*h);fN=vec3(fi.g,f2.g,f2.r)-.5;
 float bor=mix(smoothstep(.485,.570,mc.r+(fi.g-.5)*.05+(fz-.5)*.03),.72*smoothstep(.22,.85,mc.b+(fi.g-.5)*.40),vI.y);n*=bor;if(tr>.5&&vI.y<.5){float a=atan(vS.x,vS.y);float ln=abs(fract(vS.x*62.+sin(vS.y*30.)*.12)-.5)*2.;n*=smoothstep(.98,.55,ln)*(.82+.18*sin(vS.y*620.));}
 if(n<h*.93+.05)discard;float esc=mix(.30,1.12,smoothstep(0.,1.,h))*(.72+.56*fi.g);diffuseColor.rgb*=esc*(.86+.30*f2.g);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+fN*vec3(.75,.55,.45));`)},s.customProgramCacheKey=()=>"fios",s}var FT=Object.keys(Hn),Ni={preto:"#15110f",castanhoEscuro:"#2c1b12",castanho:"#4e3020",mel:"#7a5230",loiro:"#c09a5c",ruivo:"#8a3a1a",cobre:"#a85a28",grisalho:"#8d8a86",platina:"#e2dccd",azul:"#1f5fa8",rosa:"#c84f86",verde:"#1f8a62",vinho:"#6a1630"};var J1={"cab.larg":"Largura do rosto","cab.alt":"Altura do rosto","cab.gordura":"Bochechas cheias","nariz.larg":"Largura do nariz","nariz.comp":"Comprimento do nariz","nariz.curva":"Curva do nariz","nariz.ponta":"Ponta do nariz","boca.larg":"Largura da boca","boca.sup":"L\xE1bio superior","boca.inf":"L\xE1bio inferior","queixo.larg":"Largura do queixo","queixo.prom":"Proje\xE7\xE3o do queixo","queixo.osso":"Mand\xEDbula",macas:"Ma\xE7\xE3s do rosto","olho.tam":"Tamanho dos olhos","olho.dist":"Dist\xE2ncia dos olhos","olho.canto":"Canto dos olhos","olho.abre":"Abertura dos olhos","sobr.alt":"Altura da sobrancelha","sobr.ang":"\xC2ngulo da sobrancelha",orelha:"Orelhas"},Y1=["nariz.prof","nariz.narina","nariz.pontalarg","boca.alt","boca.canto","queixo.alt","queixo.mand","bochecha","olho.bolsa","testa.alt","testa.prof","orelha.aba","pescoco","ombros"],K1="NGA,GHA,CIV,SEN,CMR,MLI,COD,GUI,BFA,GAB,ANG,JAM,HAI,CPV,GAM,ZAM,ZIM,MOZ,GNB,TOG,BEN,COM,EQG,CUW,SUR".split(","),Z1="JPN,KOR,CHN,UZB".split(","),Q1="MAR,ALG,EGY,TUN,KSA,IRN,QAT,IRQ,JOR,TUR,ISR".split(","),j1="ARG,URU,CHI,PAR,MEX,PER,BOL,VEN,ECU,COL,CRC,HON,PAN".split(","),ty="FRA,ENG,NED,BEL,POR,USA,CAN,SUI,GER,RSA".split(",");function ey(i,t){return K1.includes(i)?"negro":Z1.includes(i)?"asiatico":Q1.includes(i)?t()<.75?"arabe":"pardo":["COL","ECU","VEN","PAN"].includes(i)?t.peso({negro:35,pardo:45,branco:20}):j1.includes(i)?t.peso({branco:i==="ARG"||i==="URU"?80:35,pardo:55,negro:3}):i==="BRA"?t.peso({negro:30,pardo:42,branco:28}):ty.includes(i)?t.peso({negro:i==="FRA"?48:30,pardo:14,branco:i==="FRA"?34:56}):t.peso({branco:92,negro:5,pardo:3})}function Ta(i,t={}){let e=ie(i),n="m",s=t.tipo||ey(t.pais||"BRA",e),a=0,r=0,o=0;s==="negro"?(a=e.faixa(.78,1),o=1-a):s==="pardo"?(a=e.faixa(.3,.62),r=e.faixa(0,.2),o=1-a-r):s==="branco"?(o=e.faixa(.85,1),a=1-o):s==="asiatico"?(r=e.faixa(.8,1),o=1-r):s==="arabe"?(o=e.faixa(.62,.82),r=e.faixa(.05,.12),a=1-o-r):(r=e.faixa(.45,.6),a=e.faixa(.15,.3),o=1-r-a);let l={},c=(g,_)=>{let T=q(e.gauss()*_,-.95,.95);Math.abs(T)>.06&&(l[g]=+T.toFixed(2))};for(let g in J1)c(g,g.startsWith("nariz")?.36:g.startsWith("olho")?.26:.32);for(let g of Y1)c(g,.26);l.ombros=q((l.ombros||0)+.2,-1,1);let u=["oval","round","square","rectangular","triangular","invertedtriangular","diamond"],f={[e.de(u)]:+e.faixa(.15,.6).toFixed(2)},d;a>.6?d=e.peso({preto:74,castanhoEscuro:22,platina:4}):r>.4?d=e.peso({preto:84,castanhoEscuro:16}):o>.8?d=e.peso({castanhoEscuro:22,castanho:28,mel:16,loiro:16,ruivo:9,preto:7,platina:2}):d=e.peso({preto:42,castanhoEscuro:40,castanho:14,platina:3});let h=t.idade||24,p;a>.6?p=e.peso({maquina:16,rente:20,degrade:4,afroCurto:18,cacheado:12,twists:9,trancas:9,afro:5,flat:5,raspado:6,moicano:2}):r>.4&&s==="asiatico"?p=e.peso({classico:24,lateral:20,topete:14,medio:16,degrade:18,rente:8}):s==="pardo"?p=e.peso({degrade:20,rente:18,maquina:9,cacheado:18,cachosCheios:6,topete:8,lateral:5,twists:5,trancas:4,moicano:3,afro:2,raspado:3}):s==="arabe"?p=e.peso({degrade:24,topete:16,classico:14,lateral:12,cacheado:12,rente:12,medio:4}):p=e.peso({degrade:18,topete:16,lateral:17,classico:18,medio:8,rente:10,cachosCheios:6,maquina:4,cacheado:3});let x=q(e.gauss()*.18+.12+(h-26)/38,0,1);h>31&&e()<(h-29)/28&&(p=e.de(["ralo","maquina","raspado","ralo"]));let m=o>.75?e.peso({brown:30,brownlight:24,green:16,blue:16,grey:8,deepblue:6}):o>.4?e.peso({brown:55,brownlight:30,green:12,grey:3}):e.peso({brown:85,brownlight:15});return{af:+a.toFixed(2),as:+r.toFixed(2),ca:+o.toFixed(2),alt:t.alt||Math.round(180+e.gauss()*5),altura:+q(((t.alt||180)-180)/45,-.4,.4).toFixed(2),peso:+q(e.gauss()*.12-.18,-.5,.3).toFixed(2),musculo:+q(e.gauss()*.18+.52,.1,1).toFixed(2),rosto:l,forma:f,tom:+q(e.gauss()*.28,-.8,.8).toFixed(2),cabelo:p,corCabelo:d,entradas:+x.toFixed(2),lado:e()<.5?-1:1,olho:m,sobr:e.de([1,4,6,8]),barba:(t.idade||24)>20?+(e()<.55?e.faixa(.25,.95):e.faixa(0,.15)).toFixed(2):0,sardas:o>.6&&e()<.3?+e.faixa(.3,.8).toFixed(2):0,semente:typeof i=="number"?i:0}}var Up=["M50 4C64 10 80 12 92 11C94 50 86 80 50 97C14 80 6 50 8 11C20 12 36 10 50 4Z","M10 8H90V52C90 76 72 90 50 97C28 90 10 76 10 52Z","M50 3A47 47 0 1 0 50.01 3Z","M50 3L92 20V56C92 78 72 90 50 97C28 90 8 78 8 56V20Z","M14 6C38 14 62 14 86 6C98 30 96 74 50 97C4 74 2 30 14 6Z"],Fp=i=>i||"#888";function Op(i){let t=hn(i.s+i.n),e=Up[t%Up.length],n=Fp(i.c[0]),s=Fp(i.c[1]),a=["topo","diag","pala","meio","coroa"][(t>>4)%5],r=i.c[2],o=a==="meio"?s:n;return Math.abs(ae(r)-ae(o))<.3&&(r=ae(o)>.55?"#14161c":"#ffffff"),{f:e,c1:n,c2:s,faixa:a,tx:r,borda:ae(n)>.82?Ke(n,"#1b2030",.75):Ke(n,"#ffffff",.82),s:i.s}}function ny(i,t){let e=[`<path d="${i.f}" fill="${i.borda}"/>`,`<g clip-path="url(#${t})"><g transform="translate(5 5) scale(.9)"><path d="${i.f}" fill="${i.c1}"/>`];return i.faixa==="topo"&&e.push(`<rect y="0" width="100" height="30" fill="${i.c2}"/>`),i.faixa==="diag"&&e.push(`<path d="M-5 18L20 -5L105 78L82 104Z" fill="${i.c2}"/>`),i.faixa==="pala"&&e.push(`<rect x="0" width="22" height="100" fill="${i.c2}"/><rect x="78" width="22" height="100" fill="${i.c2}"/>`),i.faixa==="meio"&&e.push(`<rect y="36" width="100" height="32" fill="${i.c2}"/>`),i.faixa==="coroa"&&e.push(`<path d="M0 66Q50 46 100 66V100H0Z" fill="${i.c2}"/>`),e.push("</g></g>"),e.join("")}var iy=0;function zr(i,t="esc"){let e=Op(i),n="e"+ ++iy,s=e.faixa==="topo"?66:e.faixa==="coroa"?46:59,a=e.s.length>3?24:30,r=(e.faixa==="diag"||e.faixa==="pala")&&Math.abs(ae(e.tx)-ae(e.c2))<.25&&e.faixa==="diag"?e.c1:e.tx;return`<svg class="${t}" viewBox="0 0 100 100" role="img" aria-label="${i.n}"><clipPath id="${n}"><path transform="translate(5 5) scale(.9)" d="${e.f}"/></clipPath>${ny(e,n)}<text x="50" y="${s}" text-anchor="middle" font-family="Archivo,Arial" font-weight="900" font-size="${a}" fill="${r}" stroke="${Ke(r,ae(r)>.5?"#000000":"#ffffff",.75)}" stroke-width="2.4" paint-order="stroke" stroke-linejoin="round">${e.s}</text></svg>`}function zp(i,t,e,n,s){let a=Op(t),r=l=>new Path2D(l);i.save(),i.translate(e-s/2,n-s/2),i.scale(s/100,s/100),i.fillStyle=a.borda,i.fill(r(a.f)),i.translate(5,5),i.scale(.9,.9),i.clip(r(a.f)),i.fillStyle=a.c1,i.fillRect(0,0,100,100),i.fillStyle=a.c2,a.faixa==="topo"&&i.fillRect(0,0,100,30),a.faixa==="diag"&&i.fill(r("M-5 18L20 -5L105 78L82 104Z")),a.faixa==="pala"&&(i.fillRect(0,0,22,100),i.fillRect(78,0,22,100)),a.faixa==="meio"&&i.fillRect(0,36,100,32),a.faixa==="coroa"&&i.fill(r("M0 66Q50 46 100 66V100H0Z")),i.fillStyle=a.tx,i.font="900 32px Archivo,Arial",i.textAlign="center",i.textBaseline="middle",i.lineWidth=4,i.lineJoin="round",i.strokeStyle=Ke(a.tx,ae(a.tx)>.5?"#000000":"#ffffff",.75);let o=a.faixa==="topo"?62:a.faixa==="coroa"?40:53;i.strokeText(a.s,50,o),i.fillText(a.s,50,o),i.restore()}var Bp={},Hp="assets/tex/",Wp=i=>Hp=i;function jn(i){return Bp[i]||(Bp[i]=new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(Error("textura "+i)),n.src=Hp+i+".webp"}))}var Br=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},Su=null;async function sy(){if(Su)return Su;let i=await jn("mascara"),t=Br(512),e=t.getContext("2d",{willReadFrequently:!0});return e.drawImage(i,0,0,512,512),Su={d:e.getImageData(0,0,512,512).data}}var Tu=null;async function ay(){if(Tu)return Tu;let i=await jn("cabelo_mapa"),t=Br(512),e=t.getContext("2d",{willReadFrequently:!0});return e.drawImage(i,0,0,512,512),Tu=e.getImageData(0,0,512,512).data}async function qp(i,t,e=512){let n=Br(e),s=n.getContext("2d"),a=[["ca",i.ca],["as",i.as],["af",i.af]].filter(C=>C[1]>.04).sort((C,L)=>L[1]-C[1]),r=async(C,L)=>{let P=0;for(let[D,k]of a)P+=k,s.globalAlpha=L*(P===k?1:k/P),s.drawImage(await jn(`pele_${D}_${C}`),0,0,e,e)};await r("jovem",1);let o=q((t-24)/24)*.85,l=q((t-36)/40)*.8;o>.03&&await r("meia",o),l>.03&&await r("velho",l),s.globalAlpha=1;let c=i.tom||0;s.globalCompositeOperation=(c<0,"soft-light"),s.globalAlpha=Math.abs(c)*.7,s.fillStyle=c<0?"#2a1408":"#ffe9d2",s.fillRect(0,0,e,e),s.globalAlpha=1,s.globalCompositeOperation="source-over";let u=(await sy()).d,f=await ay(),d=ie((i.semente||1)+77),h=["platina","azul","rosa","verde"].includes(i.corCabelo)?"#2a1d15":Ni[i.corCabelo]||"#222",[p,x,m]=Ur(h),g=e/512,_=Br(512),T=_.getContext("2d"),M=T.createImageData(512,512),S=M.data,y=t>=16?(i.barba||0)*q((t-15)/6):0,v=(i.entradas||0)*1.4,b=["degrade","topete","cacheado","moicano","flat","twists","rente"].includes(i.cabelo),R=i.cabelo==="raspado"||i.cabelo==="maquina";for(let C=0;C<512*512;C++){let L=(f[C*4]/255-.5)*12,P=f[C*4+1]/255*2.5+7.4,D=f[C*4+2]/255;if(L<-.4&&D<.05)continue;let k=d(),B=q((L-v*.25+.05+k*.3)/.55)*(R?.5+.26*k:.66+.24*k);b&&(B*=.2+.8*q((P-8)/1)),i.cabelo==="trancas"&&(B*=.45),D*y>.02&&(B=Math.max(B,D*q(y*1.05-k*.45,0,.62))),S[C*4]=p*.75,S[C*4+1]=x*.75,S[C*4+2]=m*.75,S[C*4+3]=B*255}if(T.putImageData(M,0,0),s.drawImage(_,0,0,e,e),i.sardas){s.fillStyle=i.af>.4?"#3a1c10":"#8a4a26";for(let C=0;C<900;C++){let L=d.int(150,260),P=d.int(110,400),D=u[(P*512+L)*4+1]/255;d()<D*i.sardas&&(s.globalAlpha=.16+.3*d(),s.beginPath(),s.arc(L*g,P*g,(.5+d()*.9)*g,0,7),s.fill())}s.globalAlpha=1}s.drawImage(await jn("olho_"+i.olho),.56*e,.57*e,.43*e,.43*e),s.globalCompositeOperation="multiply",s.drawImage(await jn("pele_ao"),0,0,e,e),s.globalCompositeOperation="source-over";let E=new Sn(n);return E.flipY=!1,E.colorSpace=Fe,E.anisotropy=4,E}var ry=[[0,.339],[.034,.339],[.181,.346],[.286,.352],[.417,.383],[.522,.371],[.627,.369],[.732,.386],[.837,.398],[.968,.412],[1,.412]],kp=i=>ae(i)>.55;function wu(i,t,e){if(Math.abs(ae(i)-ae(t))>.28)return t;for(let n of e)if(Math.abs(ae(i)-ae(n))>.35)return n;return ae(i)>.5?"#14161c":"#ffffff"}function oy(i,t,e,n,s=0){let[a,r,o]=t.c,l=(u,f,d,h,p)=>{i.fillStyle=u,i.fillRect(f*e,d*n,h*e,p*n)},c=(u,f)=>{i.fillStyle=u,i.beginPath(),f.forEach(([d,h],p)=>i[p?"lineTo":"moveTo"](d*e,h*n)),i.fill()};switch(l(a,0,0,1,1),t.d){case"listras":for(let u=0;u<4;u++)l(r,.125+u*.25-.0625,0,.125,1);break;case"listras3":for(let u=0;u<7;u++)l(u%2?r:a,u/7,0,1/7,1);for(let u=1;u<7;u++)l(ae(a)<.8&&ae(r)<.8?"#ffffff":"#17171b",u/7-.012,0,.024,1);break;case"listrasD":for(let u=-3;u<8;u++)c(r,[[u*.2,0],[u*.2+.1,0],[u*.2+.45,1],[u*.2+.35,1]]);break;case"aros":for(let u=0;u<5;u++)l(r,0,.1+u*.2,1,.1);break;case"metade":l(r,s?0:.5,0,.5,1);break;case"faixa":c(r,s?[[1.02,.02],[.8,-.02],[-.02,.72],[-.02,.92]]:[[-.02,.02],[.2,-.02],[1.02,.72],[1.02,.92]]);break;case"faixaH":l(r,0,.3,1,.17);break;case"faixaH2":l(r,0,.27,1,.055),l(o==="#ffffff"?a:o,0,.325,1,.045),l(o,0,.37,1,.055);break;case"triV":l(r,.36,0,.28,1),l(o,.335,0,.025,1),l(o,.64,0,.025,1);break;case"diag":c(r,s?[[0,0],[1,1],[0,1]]:[[1,0],[1,1],[0,1]]);break;case"cruz":l(r,.42,0,.16,1),l(r,0,.28,1,.12);break;case"chevron":c(r,[[0,.16],[.5,.42],[1,.16],[1,.32],[.5,.58],[0,.32]]);break;case"xadrez":for(let u=0;u<6;u++)for(let f=0;f<8;f++)(u+f)%2&&l(r,u/6,f/8,1/6,1/8);break}}var Gp=[["#7fe03a","#12331a"],["#ff8a1f","#3a1a05"],["#22c7d6","#08323a"],["#e23fa0","#3a0a28"],["#2b2f3a","#c9ff3d"]];function Au(i,t=0){let e=i.c.map(ae),n=Gp.map((r,o)=>[r,Math.abs(ae(r[0])-e[0])+(o+t)%5*.02]).sort((r,o)=>o[1]-r[1]),s=Gp[(t+i.s.length+i.n.length)%5],a=Math.abs(ae(s[0])-e[0])>.12?s:n[0][0];return{...i,d:"liso",c:[a[0],a[1],a[1]],k:a[0],m:a[0],esc:i.esc||i}}var Vp=[["#f5f7fa","#ff3d5a"],["#c9ff3d","#17171b"],["#ff5a1f","#ffe14a"],["#17171b","#c9a24a"],["#2ad4ff","#12203f"],["#ff4fa0","#ffffff"],["#ffffff","#1f6bff"],["#17171b","#ffffff"]];async function $p(i,t,e=512){let n=Rs().rect,s=Br(e),a=s.getContext("2d"),r=e,o=(S,y)=>{let[v,b,R,E]=n[S];a.save(),a.translate(v*r-1,b*r-1),a.beginPath(),a.rect(0,0,(R-v)*r+2,(E-b)*r+2),a.clip(),y((R-v)*r+2,(E-b)*r+2),a.restore()},[l,c,u]=i.c;a.fillStyle=l,a.fillRect(0,0,r,r);let f=["listras","listras3","aros","metade","xadrez","listrasD","triV","diag"].includes(i.d),d=f?ae(l)<.8&&ae(c)<.8?kp(u)?u:"#ffffff":Math.abs(ae(u)-ae(l))+Math.abs(ae(u)-ae(c))>.5&&u!==l&&u!==c?u:"#14161c":wu(l,u,[c,"#ffffff","#14161c"]),h=kp(d)?Ke(l,"#000000",.62):"#ffffff",p=(S,y,v,b,R,E=.1)=>{a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.lineWidth=b*E,a.strokeStyle=h,a.fillStyle=d,(f||Math.abs(ae(d)-ae(l))<.45)&&a.strokeText(S,y,v,R),a.fillText(S,y,v,R)};for(let S of["frente","costas"])o(S,(y,v)=>{let b=S==="costas"?1:0;if(oy(a,i,y,v,b),b){if(f){a.fillStyle=l,a.globalAlpha=1;let E=v*.16;i.d!=="metade"&&i.d!=="xadrez"&&(ae(l)<.8&&ae(c)<.8)}a.font=`700 ${v*.058}px Archivo,"Arial Narrow",sans-serif`;let R=(t.nome||"").toUpperCase();p(R,y/2,v*.215,v*.058,y*.56,.16),a.font=`800 ${v*.3}px Archivo,"Arial Narrow",sans-serif`,p(t.num??"",y/2,v*.42,v*.3,y*.6,.07)}else zp(a,i.esc||i,y*.665,v*.27,y*.115),a.font=`800 ${v*.085}px Archivo,"Arial Narrow",sans-serif`,p(t.num??"",y*.34,v*.27,v*.085,y*.2,.1)});let x=i.d==="mangas"?c:i.d==="metade"?null:l,m=i.d==="mangas"?l:c;for(let S of["bracoE","bracoD"])o(S,(y,v)=>{if(a.fillStyle=x||(S==="bracoE"?c:l),a.fillRect(0,0,y,v),i.d==="aros"&&!t.goleiro){a.fillStyle=c;for(let b=0;b<4;b++)a.fillRect(0,v*(.02+b*.1),y,v*.05)}a.fillStyle=x===l||!x?m:l,x||(a.fillStyle=S==="bracoE"?l:c),a.fillRect(0,v*.386,y,v*.032),t.goleiro&&(a.fillStyle=c,a.fillRect(0,v*.93,y,v*.07)),t.capitao&&S==="bracoE"&&(a.fillStyle="#ffd23f",a.fillRect(0,v*.24,y,v*.09))});let g=wu(i.k,l,[c,"#ffffff"]);for(let S of["pernaE","pernaD"])o(S,(y,v)=>{a.fillStyle=i.k,a.fillRect(0,0,y,v),a.fillStyle=g;for(let b of[-1,1]){let R=(E,C)=>y*(.5+b*(.5-E+C));a.beginPath(),ry.forEach(([E,C],L)=>a[L?"lineTo":"moveTo"](R(C,.055),v*E)),a.lineTo(y*.5,v),a.lineTo(y*.5,0),a.fill()}});o("meia",(S,y)=>{a.fillStyle=i.m,a.fillRect(0,0,S,y),a.fillStyle=wu(i.m,l,[c,i.k,"#ffffff"]),a.fillRect(0,y*.02,S,y*.03),a.fillRect(0,y*.066,S,y*.03)});let _=Vp[(t.chuteira??0)%Vp.length];o("chuteira",(S,y)=>{a.fillStyle=_[0],a.fillRect(0,0,S,y);for(let v of[0,.5]){a.save(),a.translate(0,y*v),a.fillStyle=_[1],a.beginPath(),a.moveTo(S*.34,y*.42),a.quadraticCurveTo(S*.42,y*.24,S*.6,y*.12),a.lineTo(S*.66,y*.15),a.quadraticCurveTo(S*.5,y*.27,S*.45,y*.42),a.fill(),a.fillRect(S*.02,y*.1,S*.1,y*.05),a.fillStyle=Ke(_[1],"#000000",.2),a.fillRect(0,y*.45,S,y*.05),a.fillStyle=Ke(_[0],_[1],.25);for(let b=0;b<6;b++)a.fillRect(S*(.45+b*.045),0,S*.018,y*.1);a.restore()}});let T=(S,y)=>o(S,(v,b)=>{a.fillStyle=y,a.fillRect(0,0,v,b)});T("sola",Ke(_[1],"#101014",.25)),T("trava",Ke(_[0],"#c9ccd4",.5)),T("gola",i.d==="metade"?l:m===l?c:m),T("punho",c),o("luva",(S,y)=>{a.fillStyle="#f3f5f7",a.fillRect(0,0,S,y),a.fillStyle=l,a.fillRect(0,y*.3,S*.5,y*.35),a.fillStyle=c,a.fillRect(0,0,S,y*.2),a.fillStyle="#d8dce2",a.fillRect(S*.5,y*.2,S*.5,y*.8)}),a.globalCompositeOperation="multiply",a.drawImage(await jn("kit_sombra"),0,0,r,r),a.globalCompositeOperation="source-over";let M=new Sn(s);return M.flipY=!1,M.colorSpace=Fe,M.anisotropy=8,M}async function Ui(i,t=!0,e=0){let n=await jn(i),s=new He(n);return s.flipY=!1,s.colorSpace=t?Fe:Tn,e&&(s.wrapS=s.wrapT=Un,s.repeat.set(e,e)),s.anisotropy=4,s.needsUpdate=!0,s}var is=null,ss={value:new It(0,1)},pc={on:0},ly={value:new Lt("#9fc4ff")},kr={value:.34};async function Eu(){if(is)return is;let[i,t,e]=await Promise.all([Ui("kit_normal",!1),Ui("kit_orm",!1),Ui("pele_poros",!1,26)]);return is={n:i,o:t,p:e}}var mc=i=>{i.uniforms.bordaC=ly,i.uniforms.bordaF=kr,i.fragmentShader=`uniform vec3 bordaC;uniform float bordaF;
`+i.fragmentShader.replace("#include <opaque_fragment>",`float bd=pow(1.-saturate(dot(normalize(normal),normalize(vViewPosition))),3.2);outgoingLight+=bordaC*bd*bordaF*(.45+.55*saturate(normal.y+.35));outgoingLight=min(outgoingLight,diffuseColor.rgb*3.3+vec3(.15));
#include <opaque_fragment>`)};function cy(i){let t=new Te({map:i,normalMap:is.p,normalScale:new It(.45,-.45),roughness:.56,metalness:0,envMapIntensity:.55});return t.onBeforeCompile=e=>{mc(e),e.uniforms.altura={value:Lp()},e.fragmentShader=`uniform sampler2D altura;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>","float olho=step(.556,vMapUv.x)*step(.565,vMapUv.y);float roughnessFactor=mix(roughness,.06,olho);").replace("#include <normal_fragment_maps>",`vec3 nLiso=normal;
#include <normal_fragment_maps>
float pesc=step(vMapUv.x,.55)*smoothstep(.22,.12,texture2D(altura,vMapUv).g);normal=normalize(mix(normal,nLiso,max(olho,pesc)));`).replace("#include <lights_physical_pars_fragment>",Qt.lights_physical_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;","float crua=dot(geometryNormal,directLight.direction);vec3 irradiance=(vec3(dotNL)+vec3(.30,.085,.045)*(smoothstep(-.45,.25,crua)*(1.-smoothstep(.0,.75,crua))))*directLight.color;"))},t.customProgramCacheKey=()=>"pele",t}function hy(i){let t=new Te({map:i,normalMap:is.n,normalScale:new It(1.15,-1.15),roughnessMap:is.o,metalnessMap:is.o,aoMap:is.o,roughness:1,metalness:1,aoMapIntensity:.8,envMapIntensity:1,side:De});return t.userData.ar=ss,t.onBeforeCompile=e=>{mc(e),e.uniforms.ar=ss,e.vertexShader=`uniform vec2 ar;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float barra=step(uv.y,.495)*step(uv.x,.715)*smoothstep(.25,.47,uv.y)+step(.505,uv.y)*step(uv.y,.835)*step(uv.x,.495)*smoothstep(.62,.82,uv.y);transformed+=normal*barra*ar.y*.011*(sin(ar.x*17.+position.x*21.+position.y*9.)+.6*sin(ar.x*29.+position.z*33.));`),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef MALHA
vec2 mt=vMapUv*vec2(980.,900.);float ds=clamp(1.-length(fwidth(mt))*1.1,0.,1.);normal=normalize(normal+ds*.10*(sin(mt.x*6.283)*normalize(vec3(1.,0.,.2))+cos(mt.y*6.283)*normalize(vec3(0.,1.,.2))));
#endif`)},t.defines={...t.defines,...pc.on?{MALHA:1}:{}},t.customProgramCacheKey=()=>"kit"+pc.on,t}function uy(i,t){let e=new Te({map:i,color:new Lt(t),roughness:.52,metalness:0,side:De,alphaTest:.3,envMapIntensity:.5});return e.onBeforeCompile=n=>{mc(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);float sob=step(.875,vMapUv.y);float l=tx.r;diffuseColor.rgb*=mix(.28+l*l*2.1,.42,sob);diffuseColor.a*=mix(tx.a,tx.a*1.25,sob);")},e.customProgramCacheKey=()=>"cabelo",e}var dy=["camisa","calcao","meia","tornozelo","chuteira","travas","gola"],wa=class i{static async criar(t){let e=new i;await Eu(),await Or();let n=t.dna;e.o=t;let{P:s,J:a}=bp(Mp(n,t.idade||24));e.J=a,e.grupo=new bn;let r=0,o=Rs().P.chuteira;for(let T=0;T<o.nw;T++){let M=s[o.i[T*3]*3+1];M<r&&(r=M)}e.pe=r-.028,e.altura=0;for(let T=1;T<s.length;T+=3)s[T]>e.altura&&(e.altura=s[T]);e.altura-=e.pe,e.esc=(t.dna.alt||180)/100/(e.altura-.028),e.grupo.scale.setScalar(e.esc);let l=Sp(a);e.ossos=l,e.b={},Rs().ossos.forEach(([T],M)=>e.b[T]=l[M]),l[0].updateMatrixWorld(!0),e.esq=new hr(l),e.grupo.add(l[0]),await Or();let c=Hn[n.cabelo]?n.cabelo:"degrade",u="cab_nada",f=Ni[n.corCabelo]||"#222",d=Math.max(0,((t.idade||24)-33)/14)*.55,[h,p,x]=await Promise.all([t.texPele||qp(n,t.idade||24,t.tamPele||512),t.texKit||$p(t.kit,{num:t.num,nome:t.nome,goleiro:t.goleiro,chuteira:t.chuteira},t.tamKit||512),Ui(u)]),m=Ke(f,"#a9a6a0",d),g=n.corCabelo==="platina"||n.corCabelo==="azul"||n.corCabelo==="rosa"||n.corCabelo==="verde";e.mat={pele:cy(h),kit:hy(p),cabelo:uy(x,g?"#2a1d15":m),fios:Np(m,c,mc)};let _={pele:["cabeca","olhos","pernas","colo",...t.goleiro?[]:["maos","bracos"]],kit:[...dy,...t.goleiro?["mangas","luva"]:[]],cabelo:["sob_"+(n.sobr||1),"cilios"]};e.lods=[],e.expr=t.expr?["ex.piscar","ex.sorriso","ex.esforco","ex.espanto"]:null;for(let T of t.niveis||[1]){let M=new bn;for(let S in _){let y=Mu(s,_[S],T,1,S!=="kit"?e.expr:null);if(!y.index.count)continue;let v=new ca(y,e.mat[S]);v.bind(e.esq,new Jt),v.frustumCulled=!1,v.castShadow=!!t.sombra,v.receiveShadow=!!t.recebe,v.name=S,M.add(v),e.expr&&S!=="kit"&&(v.morphTargetInfluences=[0,0,0,0],(e.faces??=[]).push(v))}{let S=Dp(Mu(s,["cabeca"],T,1,e.expr),c,T,{semente:n.semente,lado:n.lado,entradas:n.entradas,barba:g||(t.idade||24)<17?0:n.barba});if(S){let y=new ca(S,e.mat.fios);y.bind(e.esq,new Jt),y.frustumCulled=!1,y.name="fios",y.receiveShadow=!!t.recebe,M.add(y),e.expr&&(y.morphTargetInfluences=[0,0,0,0],(e.faces??=[]).push(y))}}e.lods.push({n:T,g:M}),e.grupo.add(M)}return e.nivel(0),e}nivel(t){t!==this.at&&(this.at=t,this.lods.forEach((e,n)=>e.g.visible=n===Math.min(t,this.lods.length-1)))}rosto(t,e){if(this.faces)for(let n of this.faces)n.morphTargetInfluences[t]=e}descartar(){this.lods.forEach(t=>t.g.traverse(e=>e.geometry?.dispose()));for(let t in this.mat)this.mat[t].map?.dispose(),this.mat[t].dispose();this.esq.dispose()}};var fy="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",gc=class{constructor(t,e){this.R=t,this.q=e,this.cam=new bs(-1,1,1,-1,0,1),this.qd=new Ut(new ke(2,2)),this.qd.frustumCulled=!1,this.s=new Fn,this.s.add(this.qd),this.on=e>0,this.foco=0,this.dist=8,this.sat=1,this.vin=.3,this.cla=0;let n=(s,a)=>new cn({vertexShader:fy,fragmentShader:s,uniforms:a,depthTest:!1,depthWrite:!1});this.mB=n("varying vec2 u;uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(max(texture2D(t,u+o*p).rgb,vec3(0.)),vec3(8.));}c*=.25;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(k,k*2.2,l);}gl_FragColor=vec4(c,1.);}",{t:{value:null},p:{value:new It},k:{value:0}}),this.mC=n("varying vec2 u;uniform sampler2D t,zz;uniform vec2 p;uniform float nr,fr,fd;float co(vec2 q){float z=texture2D(zz,q).r;float d=nr*fr/(fr-z*(fr-nr));return smoothstep(fd*1.05,fd*1.35,d);}void main(){vec4 c=vec4(0.);for(int i=0;i<4;i++){vec2 q=u+vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*p;float k=co(q)+.0008;c+=vec4(min(max(texture2D(t,q).rgb,vec3(0.)),vec3(8.))*k,k);}gl_FragColor=c*.25;}",{t:{value:null},zz:{value:null},p:{value:new It},nr:{value:.1},fr:{value:400},fd:{value:8}}),this.mD=n("varying vec2 u;uniform sampler2D t;uniform vec2 p;void main(){vec4 c=vec4(0.);float s=0.;for(int i=-4;i<=4;i++){float w=exp(-float(i*i)/7.);c+=texture2D(t,u+p*float(i))*w;s+=w;}gl_FragColor=c/s;}",{t:{value:null},p:{value:new It}}),this.mF=n(`varying vec2 u;uniform sampler2D t,b1,b2,df,zz;uniform float ex,vi,sa,dof,fd,nr,fr,cl,tm;uniform vec2 px;
 vec3 aces(vec3 v){mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=A*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return clamp(B*v,0.,1.);}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec3 c=min(max(texture2D(t,u).rgb,vec3(0.)),vec3(24.));if(dof>0.){float z=texture2D(zz,u).r;float d=nr*fr/(fr-z*(fr-nr));float k=smoothstep(fd*1.08,fd*1.7,d)*dof;vec4 b=texture2D(df,u);k*=smoothstep(.01,.12,b.a);c=mix(c,min(b.rgb/max(b.a,.01),vec3(6.)),k);}
 c+=texture2D(b1,u).rgb*.20+texture2D(b2,u).rgb*.26;c*=ex;c=aces(c*1.5);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sa);c=mix(c,c*c*(3.-2.*c),.22);c*=mix(vec3(.985,1.,1.03),vec3(1.025,1.005,.975),l);vec2 q=u-.5;c*=1.-vi*smoothstep(.25,.95,dot(q,q)*2.);c+=cl;c+=(h(u*px+tm)-.5)*.014;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b1:{value:null},b2:{value:null},df:{value:null},zz:{value:null},ex:{value:1},vi:{value:.3},sa:{value:1.08},dof:{value:0},fd:{value:8},nr:{value:.1},fr:{value:400},cl:{value:0},tm:{value:0},px:{value:new It}})}tamanho(){if(!this.on)return;let t=this.R.getDrawingBufferSize(new It),e=t.x,n=t.y;if(this.w===e&&this.h===n)return;this.w=e,this.h=n;for(let l of["a","m","n","o","p","r"])this[l]?.dispose();let s={type:Cn,minFilter:Je,magFilter:Je,depthBuffer:!1},a=this.q>0?new ui(e,n,kn):null;this.a=new Ye(e,n,{type:Cn,samples:this.q>1?4:2,depthTexture:a});let r=l=>Math.max(2,e/l|0),o=l=>Math.max(2,n/l|0);this.m=new Ye(r(4),o(4),s),this.n=new Ye(r(4),o(4),s),this.o=new Ye(r(16),o(16),s),this.p=new Ye(r(16),o(16),s),this.r=new Ye(r(3),o(3),s)}passa(t,e){this.qd.material=t,this.R.setRenderTarget(e),this.R.render(this.s,this.cam)}desenhar(t,e,n=.016){let s=this.R;if(!this.on){s.setRenderTarget(null),s.render(t,e);return}this.tamanho();let a=s.toneMapping,r=s.toneMappingExposure;s.toneMapping=Bn,s.setRenderTarget(this.a),s.render(t,e);let o=this.mB.uniforms,l=this.mD.uniforms,c=this.mF.uniforms;if(o.t.value=this.a.texture,o.k.value=1.15,o.p.value.set(1/this.w,1/this.h),this.passa(this.mB,this.m),l.t.value=this.m.texture,l.p.value.set(4/this.w,0),this.passa(this.mD,this.n),l.t.value=this.n.texture,l.p.value.set(0,4/this.h),this.passa(this.mD,this.m),o.t.value=this.m.texture,o.k.value=0,o.p.value.set(4/this.w,4/this.h),this.passa(this.mB,this.o),l.t.value=this.o.texture,l.p.value.set(16/this.w,0),this.passa(this.mD,this.p),l.t.value=this.p.texture,l.p.value.set(0,16/this.h),this.passa(this.mD,this.o),this.foco>.01){let u=this.mC.uniforms;u.t.value=this.a.texture,u.zz.value=this.a.depthTexture,u.p.value.set(1.5/this.w,1.5/this.h),u.nr.value=e.near,u.fr.value=e.far,u.fd.value=this.dist,this.passa(this.mC,this.r);let f=this.r2??=this.r.clone();(f.width!==this.r.width||f.height!==this.r.height)&&f.setSize(this.r.width,this.r.height),l.t.value=this.r.texture,l.p.value.set(3/this.w,0),this.passa(this.mD,f),l.t.value=f.texture,l.p.value.set(0,3/this.h),this.passa(this.mD,this.r),c.df.value=this.r.texture,c.zz.value=this.a.depthTexture}c.t.value=this.a.texture,c.b1.value=this.m.texture,c.b2.value=this.o.texture,c.ex.value=r,c.vi.value=this.vin,c.sa.value=this.sat*1.08,c.dof.value=this.a.depthTexture?this.foco:0,c.fd.value=this.dist,c.nr.value=e.near,c.fr.value=e.far,c.cl.value=this.cla,c.tm.value=(c.tm.value+n)%7,c.px.value.set(this.w,this.h),s.toneMapping=Bn,this.passa(this.mF,null),s.toneMapping=a}};var Ae=G;var py=[{nome:"Acanhado",fila:[14],teto:0,cap:9e3},{nome:"M\xE9dio",fila:[20,10],teto:1,cap:26e3},{nome:"Grande",fila:[22,20],teto:1,cap:52e3},{nome:"Monumental",fila:[24,14,24],teto:2,cap:8e4}],Xp=`
float ln(float d,float w){float a=fwidth(d)*.9+.004;return 1.-smoothstep(w-a,w+a,abs(d));}
float cx(vec2 p,vec2 h){vec2 q=abs(p)-h;return max(q.x,q.y);}
float linhas(vec2 p){float w=.06;vec2 a=vec2(p.x,abs(p.y));float o=0.;
 o=max(o,ln(cx(p,vec2(34.,52.5)),w));o=max(o,ln(p.y,w)*step(abs(p.x),34.));float r=length(p);o=max(o,ln(r-9.15,w));o=max(o,1.-smoothstep(.10,.14,r));
 vec2 g=a-vec2(0.,52.5);o=max(o,ln(cx(vec2(p.x,g.y),vec2(20.16,16.5)),w)*step(g.y,.06));o=max(o,ln(cx(vec2(p.x,g.y),vec2(9.16,5.5)),w)*step(g.y,.06));
 float d=length(a-vec2(0.,41.5));o=max(o,1.-smoothstep(.10,.14,d));o=max(o,ln(d-9.15,w)*step(a.y,36.));o=max(o,ln(length(abs(p)-vec2(34.,52.5))-1.,w)*step(abs(p.x),34.)*step(abs(p.y),52.5));return clamp(o,0.,1.);}
`,vc=class i{static async criar(t){let e=new i;return e.o=t,e.g=new bn,e.t={value:0},e.hype={value:.2},e.disp=[],await e.gramado(),e.arquibancada(),await e.torcida(),e.placas(),e.traves(),e.detalhes(),e}mais(t){return this.g.add(t),t}async gramado(){let t=this.o.q,e=await Ui("grama",!1);e.wrapS=e.wrapT=Un,e.anisotropy=t?8:4;let n=new Te({color:"#ffffff",roughness:.88,metalness:0,envMapIntensity:.55}),s=hn(this.o.casa.n)%3;n.onBeforeCompile=o=>{Object.assign(o.uniforms,{gr:{value:e},pd:{value:s},ch:this.ch={value:this.o.chuva?1:0}}),o.vertexShader=`varying vec3 vP;
`+o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vP=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`varying vec3 vP;uniform sampler2D gr;uniform float pd,ch;vec3 gA,gB;float gL;
`+Xp+o.fragmentShader.replace("#include <map_fragment>",`
 vec2 p=vP.xz;gA=texture2D(gr,p*.42).rgb;gB=texture2D(gr,p.yx*.093+.37).rgb;float mac=texture2D(gr,p*.0117).r;float perto=clamp(1.-length(cameraPosition-vP)/34.,0.,1.);
 vec2 vd=normalize(cameraPosition.xz-p+1e-4);float fz=sin(p.y*3.14159/5.25),fx=sin(p.x*3.14159/5.667);float az=clamp(fz*6./(1.+fwidth(p.y)*4.),-1.,1.),ax=clamp(fx*6./(1.+fwidth(p.x)*4.),-1.,1.);float dentro=step(abs(p.x),34.)*step(abs(p.y),52.5);
 float az2=clamp(sin(p.y*3.14159/3.5)*6./(1.+fwidth(p.y)*5.),-1.,1.);float faixa=pd<.5?az:pd<1.5?az*.62+ax*.42:az2;faixa*=mix(.35,1.,dentro);
 float det=mix(.62+.55*(gB.r-.42)*1.2,.40+gA.r*.88,.35+.65*perto);vec3 base=mix(vec3(.050,.122,.026),vec3(.128,.252,.052),clamp(.5+faixa*.46,0.,1.));base*=det*1.62;base*=.90+.42*(mac-.42)*1.3;
 float gast=exp(-dot(vec2(p.x*.16,(abs(p.y)-49.8)*.42),vec2(p.x*.16,(abs(p.y)-49.8)*.42)))*.55+exp(-dot(vec2(p.x,abs(p.y)-41.5),vec2(p.x,abs(p.y)-41.5))*1.6)*.6;gast*=smoothstep(.36,.62,gB.r+.25*gA.r);base=mix(base,vec3(.165,.132,.062)*(.7+.6*gA.r),gast*.55);
 gL=linhas(p)*(.80+.20*smoothstep(.30,.55,gA.r));base=mix(base,vec3(.80,.82,.78)*(.82+.25*gA.r),gL*.93);base*=mix(1.,.72,ch);diffuseColor.rgb=base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.92,.70,gA.r*.6),.42,ch);").replace("#include <normal_fragment_maps>","{vec2 k=(gA.gb-.5)*1.5*perto+(gB.gb-.5)*.55;vec3 nw=normalize(vec3(k.x,1.,k.y));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular*=.35+ch;`)};let a=new Ut(new ke(90,129),n);a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.mais(a),this.gm=n;let r=new Ut(new ke(400,400),new Te({color:"#3b3f45",roughness:1}));if(r.rotation.x=-Math.PI/2,r.position.y=-.06,this.mais(r),t>0){let o=await Ui("tufo");o.wrapS=Jn;let l=new ke(.15,.052);l.translate(0,.022,0);let c=t>1?14e3:6e3,u=new Kn(l,new Te({map:o,alphaTest:.42,side:De,roughness:.9,color:"#ffffff",envMapIntensity:.3}),c);u.frustumCulled=!1,u.receiveShadow=!0;let f=ie(4),d=new Jt,h=new Ve,p=new vn;for(let m=0;m<c;m++){let g=f()*6.283,_=f();h.setFromEuler(p.set(0,f()*6.283,0));let T=.7+f()*.6;d.compose(new Ae(f()*8,0,f()*8),h,new Ae(T,T,T)),u.setMatrixAt(m,d)}let x=this.ce={value:new It(999,999)};u.material.onBeforeCompile=m=>{m.uniforms.ce=x,m.uniforms.tt=this.t,m.vertexShader=`uniform vec2 ce;uniform float tt;varying float vF;varying vec2 vG;
`+m.vertexShader.replace("#include <project_vertex>","vec4 ip=instanceMatrix*vec4(transformed,1.);vec2 o=(instanceMatrix*vec4(0.,0.,0.,1.)).xz;vec2 w=mod(o-ce+4.,8.)-4.+ce;ip.xz+=w-o;ip.x+=sin(tt*1.7+w.x*2.+w.y)*.010*uv.y;float df=length(w-ce)/4.;ip.y*=1.-smoothstep(.65,1.,df);vG=w;vF=uv.y;vec4 mvPosition=modelViewMatrix*ip;gl_Position=projectionMatrix*mvPosition;").replace("#include <worldpos_vertex>","vec4 worldPosition=modelMatrix*ip;").replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <defaultnormal_vertex>","vec3 transformedNormal=normalMatrix*objectNormal;"),m.fragmentShader=`varying float vF;varying vec2 vG;
`+Xp+m.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(vec3(.105,.235,.040)*(.55+lm*2.2)*(.80+.32*vF),vec3(.78),linhas(vG)*.9);`)},this.mais(u),this.tufos=u}}caminho(t,e=26){let n=9+t*.75,s=41+t-n,a=52.5+7+t-n,r=[],o=(c,u,f,d,h,p,x)=>{for(let m=0;m<x;m++)r.push([ft(c,f,m/x),ft(u,d,m/x),h,p])},l=(c,u,f)=>{for(let d=0;d<7;d++){let h=f+d/7*Math.PI/2;r.push([c+Math.cos(h)*n,u+Math.sin(h)*n,Math.cos(h),Math.sin(h)])}};return o(s+n,-a,s+n,a,1,0,e),l(s,a,0),o(s,a+n,-s,a+n,0,1,Math.round(e*.65)),l(-s,a,Math.PI/2),o(-s-n,a,-s-n,-a,-1,0,e),l(-s,-a,Math.PI),o(-s,-a-n,s,-a-n,0,-1,Math.round(e*.65)),l(s,-a,Math.PI*1.5),r}varre(t,e,n){let s=[],a=[],r=[],o=[],l=new Lt,c=this.caminho(0),u=c.length,f=t.map(([h,p])=>this.caminho(h).map(x=>[x[0],p,x[1]]));for(let h=0;h<t.length-1;h++){let p=f[h],x=f[h+1];for(let m=0;m<u;m++){if(n&&n(c[m]))continue;let g=(m+1)%u,_=p[m],T=p[g],M=x[g],S=x[m],y=[T[0]-_[0],T[1]-_[1],T[2]-_[2]],v=[S[0]-_[0],S[1]-_[1],S[2]-_[2]],b=[v[1]*y[2]-v[2]*y[1],v[2]*y[0]-v[0]*y[2],v[0]*y[1]-v[1]*y[0]],R=Math.hypot(...b)||1;b=b.map(C=>C/R);let E=s.length/3;for(let C of[_,T,M,S])s.push(...C),a.push(...b);l.set(typeof e=="function"?e(h,m,u):e);for(let C=0;C<4;C++)r.push(l.r,l.g,l.b);o.push(E,E+2,E+1,E,E+3,E+2)}}let d=new Be;return d.setAttribute("position",new Me(s,3)),d.setAttribute("normal",new Me(a,3)),d.setAttribute("color",new Me(r,3)),d.setIndex(o),d}arquibancada(){let t=this.o,e=py[t.porte],n=t.casa.c[0],s=t.casa.c[1],a=2.2,r=1.1;this.filas=[];let o=new Te({vertexColors:!0,roughness:.86,side:De,envMapIntensity:.4}),l=Ke(ae(n)>.8?"#c9ced6":n,"#20242c",.18),c=Ke(ae(s)>.8?"#dfe3e8":s,"#20242c",.18),u=this.mais(new Ut(this.varre([[1.6,0],[1.6,1.25],[2.2,1.25]],Ke(n,"#1a1d24",.55)),o));if(e.fila.forEach((f,d)=>{let h=[],p=.4+d*.12,x=a,m=[];for(let _=0;_<f;_++)h.push([a,r]),h.push([a,r+p]),this.filas.push({d:a+.45,y:r+p,k:d,i:_,n:f}),r+=p,a+=.84;h.push([a,r]),this.mais(new Ut(this.varre(h,(_,T,M)=>{let S=Math.floor(T/6);return T%6===0?"#6d737c":_%2?(S+d)%4===1?c:l:"#50555e"}),o));let g=this.mais(new Ut(this.varre([[a,r],[a,r+(d<e.fila.length-1?2.7:1.2)],[a+.3,r+(d<e.fila.length-1?2.7:1.2)]],"#2b3038"),o));if(d<e.fila.length-1){let _=r+.5,T=new Te({color:"#0d1420",roughness:.12,metalness:.6,emissive:new Lt("#ffd9a0"),emissiveIntensity:t.hora==="noite"?.55:.12}),M=this.mais(new Ut(this.varre([[a-.02,_],[a-.02,_+1.7]],"#ffffff"),T));a-=1.6,r+=2.9,this.mais(new Ut(this.varre([[a,r-.2],[a-.1,r+.9],[a+.1,r+.9]],Ke(n,"#0f1218",.25)),o)),r+=.4,a+=.2}}),this.topo={d:a,y:r},e.teto){let f=r+(e.teto>1?8.5:6.5),d=a+3,h=a-(e.teto>1?17:13),p=new Te({vertexColors:!0,color:"#ffffff",roughness:.55,metalness:.15,side:De,envMapIntensity:.6});this.mais(new Ut(this.varre([[d,f-1.8],[d-4,f],[h,f+1.6],[h,f+.7],[d-4,f-.9]],R=>R<2?"#dfe4ea":R===2?Ke(n,"#ffffff",.08):"#8f97a3"),p)).castShadow=!1,this.mais(new Ut(this.varre([[a+.2,0],[a+3,f-1.8]],"#c3c9d1"),o));let x=this.caminho(h+.4),m=this.caminho(d-1),g=new xi(.14,.14,1,6);g.rotateX(Math.PI/2);let _=x.length,T=new Kn(g,new Te({color:"#e8ecf1",roughness:.5,metalness:.3}),_*2),M=new Jt,S=new Ve;for(let R=0;R<_;R++){let E=new Ae(x[R][0],f+1.5,x[R][1]),C=new Ae(m[R][0],f+.6,m[R][1]);[[E,C.clone().setY(f+4.2)],[C.clone().setY(f+4.2),C]].forEach(([L,P],D)=>{let k=L.distanceTo(P);S.setFromUnitVectors(new Ae(0,0,1),P.clone().sub(L).normalize()),M.compose(L.clone().add(P).multiplyScalar(.5),S,new Ae(1,1,k)),T.setMatrixAt(R*2+D,M)})}this.mais(T),this.luz=[];let y=this.caminho(h+.2),v=new On(1.5,.5,.25),b=new Kn(v,this.mLuz=new dn({color:new Lt(1,1,1).multiplyScalar(t.hora==="noite"?9:t.hora==="poente"?3.4:1.1)}),y.length);y.forEach((R,E)=>{let C=new vn(.5,Math.atan2(-R[2],-R[3]),0,"YXZ");M.compose(new Ae(R[0],f+.55,R[1]),S.setFromEuler(C),new Ae(1,1,1)),b.setMatrixAt(E,M),E%5===2&&this.luz.push(new Ae(R[0],f+.5,R[1]))}),this.mais(b)}else{this.luz=[];for(let[f,d]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let h=f*(34+a+9),p=d*(52.5+a-2),x=new Te({color:"#aeb6c0",metalness:.5,roughness:.5});this.mais(new Ut(new xi(.35,.7,30,8),x)).position.set(h,15,p);let g=this.mais(new Ut(new On(7,4.6,.5),new dn({color:new Lt(1,1,1).multiplyScalar(t.hora==="noite"?8:t.hora==="poente"?3:1)})));g.position.set(h,31,p),g.lookAt(0,4,0),this.luz.push(g.position.clone())}this.mais(new Ut(this.varre([[a+.2,0],[a+.4,r+2]],Ke(n,"#e6e9ee",.5)),o))}if(this.luz&&t.hora!=="tarde"&&t.hora!=="manha"){let f=document.createElement("canvas");f.width=f.height=128;let d=f.getContext("2d"),h=d.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.12,"rgba(230,240,255,.55)"),h.addColorStop(.45,"rgba(180,205,255,.12)"),h.addColorStop(1,"rgba(160,190,255,0)"),d.fillStyle=h,d.fillRect(0,0,128,128);let p=new Sn(f);for(let x of this.luz){let m=new lr(new la({map:p,blending:Mr,depthWrite:!1,transparent:!0,opacity:t.hora==="noite"?.75:.35,fog:!1}));m.position.copy(x),m.scale.setScalar(e.teto?13:20),this.mais(m)}}}async torcida(){let t=this.o,e=await Ui("torcida");e.anisotropy=4;let n=ie(hn(t.casa.n)+3),s=[],a=t.lado||-1;for(let b of this.filas){let R=this.caminho(b.d,26);for(let E=0;E<R.length;E++){if(E%6===0)continue;let C=R[E],L=R[(E+1)%R.length],P=Math.hypot(L[0]-C[0],L[1]-C[1]),D=Math.max(1,Math.round(P/.62));for(let k=0;k<D;k++){let B=(k+.5)/D,U=ft(C[1],L[1],B),V=ft(C[0],L[0],B),O=U*a>-14;s.push([V,b.y,U,C[2],C[3],O?1:.42,b.k])}}}let r=[7500,12e3,18e3][t.q],o=t.lotacao??.9,l=0;for(let b of s)l+=b[5];let c=Math.min(1,r/(l*o));this.dens=c;let u=s.filter(b=>n()<b[5]*o*c),f=q(1/Math.sqrt(c),1,1.5),d=new ke(.94,1.88);d.translate(0,.72,0);let h=new ys({map:e,side:De}),p=new Kn(d,h,u.length),x=new Float32Array(u.length*4),m=new Jt,g=new Ve,_=new vn,T=new Lt,M=t.casa.c,S=t.fora.c,y=b=>(b*a<0,0),v=b=>b[0]>18&&b[2]*a>30&&t.porte>0;u.forEach((b,R)=>{let E=f*(.94+n()*.12);m.compose(new Ae(b[0],b[1],b[2]),g.setFromEuler(_.set(0,Math.atan2(-b[3],-b[4])+(n()-.5)*.5,0)),new Ae(E,E,E)),p.setMatrixAt(R,m);let C=v(b),L=C?S:M,P=n();T.set(P<.62?L[0]:P<.8?L[1]:P<.9?"#e9ebee":["#22262e","#7d8794","#b9a98a","#3c4a63"][R%4]),p.setColorAt(R,T),x[R*4]=Math.floor(n()*16),x[R*4+1]=n()*6.283,x[R*4+2]=C?1:0,x[R*4+3]=n()}),d.setAttribute("dd",new vs(x,4)),this.hB={value:.1},h.onBeforeCompile=b=>{b.uniforms.tt=this.t,b.uniforms.hA=this.hype,b.uniforms.hB=this.hB,b.vertexShader=`attribute vec4 dd;uniform float tt,hA,hB;varying float vSo;
`+b.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
float hy=mix(hA,hB,dd.z);float alto=step(dd.w,hy*1.15-.08+.10*sin(tt*.6+dd.y));float col=mod(dd.x,8.),lin=floor(dd.x/8.)*2.+alto;vSo=.62+.38*uv.y+.10*sin(dd.y*3.);vMapUv=vec2((col+uv.x*.98+.01)/8.,(lin+1.-uv.y*.985-.008)/4.);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=alto*abs(sin(tt*(6.+dd.w*2.)+dd.y))*(.08+.34*hy);transformed.x+=sin(tt*1.3+dd.y)*.03;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(0.,.55,.8));"),b.fragmentShader=`varying float vSo;
`+b.fragmentShader.replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);if(tx.a<.33)discard;float cam=1.-smoothstep(.64,.92,tx.a);vec3 cc=vColor.rgb;").replace("#include <color_fragment>","diffuseColor.rgb=tx.rgb*mix(vec3(.95),cc*.95+.02,cam)*vSo;")},p.frustumCulled=!1,this.mais(p),this.gente=u.length}placas(){let t=this.o,e=2048,n=64,s=document.createElement("canvas");s.width=e,s.height=n;let a=s.getContext("2d"),r=[["SCORE MASTER","#0b1220","#d7ff3e"],["CAF\xC9 SERRANO","#4a2413","#ffe3b0"],["R\xC1DIO GOLA\xC7O 98.7","#c4122f","#ffffff"],["TINTAS AURORA","#1c2f8c","#ffd23f"],["A\xC7A\xCD DO PORTO","#4b1270","#e9c8ff"],["LUMINA ENERGIA","#ffcf1a","#1b1b1b"],["CHUTEIRAS TROV\xC3O","#0e6b3c","#ffffff"],["BANCO MIRANTE","#0a3d62","#bfe9ff"]],o=r.length,l=e/o;r.forEach(([h,p,x],m)=>{a.fillStyle=p,a.fillRect(m*l,0,l,n),a.fillStyle=x,a.font="800 34px Archivo,Arial",a.textAlign="center",a.textBaseline="middle",a.fillText(h,(m+.5)*l,n/2+2,l*.88)});let c=new Sn(s);c.colorSpace=Fe,c.wrapS=Un,c.anisotropy=8,this.led=c;let u=new dn({map:c,color:new Lt(1,1,1).multiplyScalar(t.hora==="noite"?1.25:1)}),f=new Te({color:"#15181d",roughness:.6}),d=(h,p,x,m)=>{let g=new ke(x,.95),_=g.attributes.uv;for(let S=0;S<_.count;S++)_.setX(S,_.getX(S)*x/52);let T=this.mais(new Ut(g,u));T.position.set(h,.52,p),T.rotation.y=m,T.rotation.x=0;let M=this.mais(new Ut(new On(x,1.02,.14),f));M.position.set(h-Math.sin(m)*.09,.51,p-Math.cos(m)*.09),M.rotation.y=m};d(38.6,0,104,-Math.PI/2),d(-38.6,0,104,Math.PI/2);for(let h of[-1,1])for(let p of[-1,1])d(p*22.5,h*57.6,29,h<0?0:Math.PI);d(0,-57.6,15.5,0),d(0,57.6,15.5,Math.PI)}traves(){let t=new Te({color:"#f6f8fb",roughness:.28,metalness:.05,envMapIntensity:1});this.redes=[];for(let e of[-1,1]){let n=new bn;n.position.z=e*52.5;let s=.06,a=(R,E)=>{let C=new Ae().subVectors(E,R),L=C.length(),P=new Ut(new xi(s,s,L,14),t);P.position.copy(R).addScaledVector(C,.5),P.quaternion.setFromUnitVectors(new Ae(0,1,0),C.normalize()),P.castShadow=!0,n.add(P)},r=3.66+s,o=2.44+s;a(new Ae(-r,0,0),new Ae(-r,o+s,0)),a(new Ae(r,0,0),new Ae(r,o+s,0)),a(new Ae(-r-s,o,0),new Ae(r+s,o,0));let l=30,c=12,u=9,f=2,d=1,h=[],p=[],x=[],m=(R,E,C,L,P,D)=>{let k=h.length/3;for(let B=0;B<=D;B++)for(let U=0;U<=P;U++){let V=U/P,O=B/D,X=Et=>ft(ft(R[Et],E[Et],V),ft(L[Et],C[Et],V),O);h.push(X(0),X(1),X(2));let at=Math.hypot(E[0]-R[0],E[1]-R[1],E[2]-R[2]),nt=Math.hypot(L[0]-R[0],L[1]-R[1],L[2]-R[2]);p.push(V*at/.12,O*nt/.12)}for(let B=0;B<D;B++)for(let U=0;U<P;U++){let V=k+B*(P+1)+U;x.push(V,V+1,V+P+2,V,V+P+2,V+P+1)}},g=0,_=e*f,T=e*d;m([-r,0,_],[r,0,_],[r,o,T],[-r,o,T],l,c),m([-r,o,g],[r,o,g],[r,o,T],[-r,o,T],l,4),m([-r,0,g],[-r,0,_],[-r,o,T],[-r,o,g],u,c),m([r,0,g],[r,0,_],[r,o,T],[r,o,g],u,c);let M=new Be;M.setAttribute("position",new Me(h,3)),M.setAttribute("uv",new Me(p,2)),M.setIndex(x),M.computeVertexNormals();let S={im:{value:new fe(0,0,0,-9)},dr:{value:new Ae(0,0,0)},tt:this.t},y=new Te({color:"#ffffff",side:De,transparent:!0,roughness:.9,depthWrite:!1});y.onBeforeCompile=R=>{Object.assign(R.uniforms,S),R.vertexShader=`uniform vec4 im;uniform vec3 dr;uniform float tt;varying vec2 vR;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=uv;float dt=tt-im.w;if(dt>0.&&dt<4.){float d=length(position-im.xyz);float a=exp(-d*d*.9)*exp(-dt*2.2)*cos(dt*9.)*step(0.,dt)*smoothstep(0.,.05,dt);float b=exp(-d*.55)*exp(-dt*1.7)*sin(dt*13.-d*3.2)*.16;transformed+=dr*(a*.85+b);}transformed.y-=.05*sin(position.x*1.7)*step(.1,abs(position.z))*step(position.y,2.3);`),R.fragmentShader=`varying vec2 vR;
`+R.fragmentShader.replace("#include <map_fragment>","vec2 g=abs(fract(vR)-.5),w=fwidth(vR);float l=max(smoothstep(.5-.075-w.x,.5-.03,g.x),smoothstep(.5-.075-w.y,.5-.03,g.y));float far=clamp(max(w.x,w.y)*1.3,0.,1.);diffuseColor.a*=mix(l*.9,.26,far);if(diffuseColor.a<.02)discard;")};let v=new Ut(M,y);v.renderOrder=3,n.add(v);let b=new Te({color:"#cdd3db",roughness:.4,metalness:.4});for(let R of[-1,1]){let E=(C,L)=>{let P=new Ae().subVectors(L,C),D=P.length(),k=new Ut(new xi(.03,.03,D,8),b);k.position.copy(C).addScaledVector(P,.5),k.quaternion.setFromUnitVectors(new Ae(0,1,0),P.normalize()),n.add(k)};E(new Ae(R*r,o,0),new Ae(R*r,o,e*d)),E(new Ae(R*r,o,e*d),new Ae(R*r,0,e*f)),E(new Ae(R*r,.03,0),new Ae(R*r,.03,e*f))}this.mais(n),this.redes.push({s:e,U:S,G:n})}}balanca(t,e){let n=this.redes.find(a=>a.s===Math.sign(t.z));if(!n)return;n.U.im.value.set(t.x,t.y,t.z-n.G.position.z,this.t.value);let s=q(e.length()/22,.15,1.1);n.U.dr.value.copy(e).normalize().multiplyScalar(s)}detalhes(){let t=this.o,e=s=>new Te({color:s,roughness:.6}),n=(s,a,r,o,l,c,u,f=0)=>{let d=this.mais(new Ut(new On(s,a,r),e(u)));return d.position.set(o,l,c),d.rotation.y=f,d.castShadow=!0,d};for(let s of[-34,34])for(let a of[-52.5,52.5]){this.mais(new Ut(new xi(.022,.022,1.55,6),e("#f3d54a"))).position.set(s,.77,a);let o=new ke(.42,.3,6,1),l=new Te({color:t.casa.c[0],side:De,roughness:.8});l.onBeforeCompile=u=>{u.uniforms.tt=this.t,u.vertexShader=`uniform float tt;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(tt*7.+uv.x*7.)*.05*uv.x;`)},this.mais(new Ut(o,l)).position.set(s+.21,1.38,a)}for(let s of[-1,1]){let a=n(9,.12,1.6,-37.4,2.25,s*13,"#e4e8ed",Math.PI/2);n(9,.5,.6,-37.7,.35,s*13,s>0?t.casa.c[0]:t.fora.c[0],Math.PI/2),n(9,2.2,.08,-38.2,1.15,s*13,"#9fb4c4",Math.PI/2)}for(let[s,a]of[[11,-56],[-11,-56],[16,-56],[-16.5,-56],[11,56],[-11,56]])n(.5,.75,.5,s,.38,a,"#1b1e24"),n(.22,.22,.5,s,.92,a+(a<0?.1:-.1),"#0e1014")}tique(t,e){this.t.value+=t,this.led&&(this.led.offset.x=this.t.value*.03%1),this.ce&&e&&(this.ce.value.set(e.x,e.z),this.tufos.visible=e.perto!==!1)}descartar(){this.g.traverse(t=>{t.geometry?.dispose(),t.material&&(t.material.map?.dispose?.(),t.material.dispose())})}};var my={manha:{nome:"Manh\xE3",ceu:"manha",sol:[-.62,.52,.35],corSol:"#ffe3b8",int:3.3,amb:"#c4dcff",chao:"#5d7a3c",ambI:.62,env:.5,exp:.98,neb:"#d8dfe4",nebD:.0016,ref:0},tarde:{nome:"Tarde",ceu:"tarde",sol:[.52,.78,.3],corSol:"#fff4e0",int:3.7,amb:"#c4dcff",chao:"#5d7a3c",ambI:.62,env:.52,exp:.94,neb:"#cfe0ee",nebD:.0014,ref:0},poente:{nome:"Fim de tarde",ceu:"poente",sol:[.78,.42,-.3],corSol:"#ffb878",int:4.6,amb:"#c4b6ea",chao:"#6a663e",ambI:1.25,env:.9,exp:1.12,neb:"#e2a184",nebD:.0019,ref:.35},noite:{nome:"Noite",ceu:"noite",sol:[-.38,.86,.3],corSol:"#eef4ff",int:3.3,amb:"#9fb6ff",chao:"#3c5a34",ambI:.75,env:.62,exp:1.06,neb:"#141c38",nebD:.002,ref:1}};async function Jp(i,t,e=0){let n=my[t],s=await jn("ceu_"+n.ceu),a=new He(s);a.colorSpace=Tn,a.wrapS=Un,a.minFilter=e?Di:Je,a.generateMipmaps=!!e,a.needsUpdate=!0;let r=new G(...n.sol).normalize(),o=`varying vec3 vD;uniform sampler2D m;uniform float bo,k;void main(){vec3 d=normalize(vD);vec2 u=vec2(atan(d.x,d.z)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);vec3 c=pow(textureLod(m,u,bo).rgb,vec3(2.4))*6.*k;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,l=new cn({side:en,depthWrite:!1,fog:!1,uniforms:{m:{value:a},bo:{value:e},k:{value:t==="noite"?.42:1}},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:o}),c=new _s(1,40,24),u=new Ut(c,l);u.frustumCulled=!1,u.renderOrder=-10;let f=new Fn,d=new Ut(c,l.clone());d.material.uniforms.m.value=a,d.material.vertexShader="varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",d.scale.setScalar(50),f.add(d);let h=new Ut(new xs(60,24),new dn({color:n.chao}));if(h.rotation.x=-Math.PI/2,h.position.y=-1.5,f.add(h),n.ref)for(let[m,g]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let _=new Ut(new ke(9,4),new dn({color:new Lt(6*n.ref,6.4*n.ref,7*n.ref),side:De}));_.position.set(m*24,15,g*24),_.lookAt(0,0,0),f.add(_)}let p=new es(i),x=p.fromScene(f,0,.1,100).texture;return p.dispose(),d.material.dispose(),{C:n,malha:u,env:x,sol:r,descartar(){a.dispose(),x.dispose(),l.dispose(),c.dispose()}}}function Yp(i,t="#0d1b2e",e="#d7ff3e"){let n=(1+Math.sqrt(5))/2,s=[];for(let Q of[-1,1])for(let it of[-n,n])s.push([0,Q,it],[Q,it,0],[it,0,Q]);let a=s.map(Q=>{let it=Math.hypot(...Q);return Q.map(Mt=>Mt/it)}),r=i>1?1024:512,o=r/2,l=document.createElement("canvas");l.width=r,l.height=o;let c=l.getContext("2d"),u=c.createImageData(r,o),f=u.data,d=document.createElement("canvas");d.width=r,d.height=o;let h=d.getContext("2d"),p=h.createImageData(r,o),x=p.data,m=new Lt(t).convertLinearToSRGB(),g=Q=>[parseInt(Q.slice(1,3),16),parseInt(Q.slice(3,5),16),parseInt(Q.slice(5,7),16)],_=g(t),T=g(e),M=new Float32Array(r*o);for(let Q=0;Q<o;Q++){let it=(Q+.5)/o*Math.PI,Mt=Math.cos(it),Z=Math.sin(it);for(let st=0;st<r;st++){let ct=(st+.5)/r*Math.PI*2,ht=-Math.cos(ct)*Z,Vt=Math.sin(ct)*Z,Ft=-2,Bt=-2,ue=0;for(let Se=0;Se<12;Se++){let kt=a[Se][0]*ht+a[Se][1]*Mt+a[Se][2]*Vt;kt>Ft?(Bt=Ft,Ft=kt,ue=Se):kt>Bt&&(Bt=kt)}let pe=.913-Ft,re=Math.min(Math.abs(Ft-Bt)*1,1),de=Math.acos(Math.min(1,Ft)),me=Math.acos(Math.min(1,Bt)),be=Math.abs(de-.352),Le=de>.352?Math.abs(me-de)*.5:1,qe=Math.min(be,Le),jt=246,z=247,je=248;if(de<.352){let Se=de/.352;Se>.8?[jt,z,je]=_:Se>.58?[jt,z,je]=ue%3===0?T:[246,247,248]:[jt,z,je]=_}let xe=.55+.45*Math.min(1,qe/.016),ut=(Q*r+st)*4;f[ut]=jt*xe,f[ut+1]=z*xe,f[ut+2]=je*xe,f[ut+3]=255,M[Q*r+st]=Math.min(1,qe/.03)}}c.putImageData(u,0,0);for(let Q=0;Q<o;Q++)for(let it=0;it<r;it++){let Mt=(st,ct)=>M[Math.max(0,Math.min(o-1,ct))*r+(st+r)%r],Z=(Q*r+it)*4;x[Z]=128-(Mt(it+1,Q)-Mt(it-1,Q))*70,x[Z+1]=128+(Mt(it,Q+1)-Mt(it,Q-1))*70,x[Z+2]=235,x[Z+3]=255}h.putImageData(p,0,0);let S=new Sn(l);S.colorSpace=Fe,S.anisotropy=8;let y=new Sn(d),v=new Ut(new _s(.11,i>1?40:24,i>1?28:16),new Te({map:S,normalMap:y,normalScale:new It(.9,.9),roughness:.36,envMapIntensity:.9}));v.castShadow=!0;let b=new bn;b.add(v);let R=document.createElement("canvas");R.width=R.height=64;let E=R.getContext("2d"),C=E.createRadialGradient(32,32,2,32,32,32);C.addColorStop(0,"rgba(0,0,0,.75)"),C.addColorStop(.5,"rgba(0,0,0,.30)"),C.addColorStop(1,"rgba(0,0,0,0)"),E.fillStyle=C,E.fillRect(0,0,64,64);let L=new Ut(new ke(.5,.5),new dn({map:new Sn(R),transparent:!0,depthWrite:!1}));L.rotation.x=-Math.PI/2,L.renderOrder=2,b.add(L);let P=26,D=new Float32Array(P*2*3),k=new Float32Array(P*2),B=[];for(let Q=0;Q<P-1;Q++)B.push(Q*2,Q*2+1,Q*2+2,Q*2+1,Q*2+3,Q*2+2);let U=new Be;U.setAttribute("position",new ve(D,3)),U.setAttribute("al",new ve(k,1)),U.setIndex(B);let V=new cn({transparent:!0,depthWrite:!1,side:De,uniforms:{c:{value:new Lt(1,1,1)},f:{value:0}},vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;uniform vec3 c;uniform float f;void main(){gl_FragColor=vec4(c,a*f);}"}),O=new Ut(U,V);O.frustumCulled=!1,O.renderOrder=4;let X=[],at=new G,nt=new Ve,Et=new G,Y=new G;return{g:b,m:v,ra:O,rm:V,limpar(){X.length=0},passo(Q,it,Mt,Z,st){v.position.set(it.x,it.y,it.z);let ct=Math.hypot(Mt.x,Mt.y,Mt.z);ct>.01&&Q>0&&(at.set(Mt.x/ct,Mt.y/ct,Mt.z/ct),nt.setFromAxisAngle(at,ct*Q),v.quaternion.premultiply(nt)),L.position.set(it.x,.012,it.z);let ht=Math.max(0,it.y-.11);L.scale.setScalar(1+ht*.9),L.material.opacity=Math.max(.1,.85/(1+ht*2.2)),Q>0&&(X.unshift([it.x,it.y,it.z]),X.length>P&&X.pop());for(let Vt=0;Vt<P;Vt++){let Ft=X[Math.min(Vt,X.length-1)]||[it.x,it.y,it.z],Bt=X[Math.min(Vt+1,X.length-1)]||Ft;Et.set(Bt[0]-Ft[0],Bt[1]-Ft[1],Bt[2]-Ft[2]),Y.copy(Z).sub(Y.set(Ft[0],Ft[1],Ft[2]).clone()),Et.cross(Y),Et.lengthSq()<1e-9?Et.set(0,0,0):Et.normalize();let ue=.1*(1-Vt/P);D.set([Ft[0]+Et.x*ue,Ft[1]+Et.y*ue,Ft[2]+Et.z*ue,Ft[0]-Et.x*ue,Ft[1]-Et.y*ue,Ft[2]-Et.z*ue],Vt*6),k[Vt*2]=k[Vt*2+1]=Math.pow(1-Vt/P,1.6)}U.attributes.position.needsUpdate=!0,U.attributes.al.needsUpdate=!0,V.uniforms.f.value=st}}}var Kp=(i=0,t=0)=>({x:i,y:.11,z:t,vx:0,vy:0,vz:0,s:0,wx:0,wy:0,wz:0,rede:0}),Fi=i=>Math.hypot(i.vx,i.vy,i.vz);function Aa(i,t,e){let n=Fi(i),s=!e&&i.y<=.11+.004&&Math.abs(i.vy)<.5,a=-.0105*n*i.vx,r=-.0105*n*i.vy-9.81,o=-.0105*n*i.vz,l=.0053*i.s;if(a+=l*i.vz,o-=l*i.vx,s){r=0,i.y=.11,i.vy=0;let c=Math.hypot(i.vx,i.vz);if(c>.02){let u=Math.min(1.25+(c<4?.5:0),c/t);a-=i.vx/c*u,o-=i.vz/c*u}i.s*=1-.5*t}if(i.vx+=a*t,i.vy+=r*t,i.vz+=o*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.s*=1-.12*t,!e&&i.y<.11&&i.vy<0){i.y=.11;let c=-i.vy;return i.vy=c>1.1?c*.56:0,c>1.1&&(i.vx*=.84,i.vz*=.84,i.s*=.6),c>1.4?c:0}return 0}function Gr(i,t,e,n,s){let a={x:(t.x-i.x)/e,z:(t.z-i.z)/e,y:s?0:(t.y-i.y)/e+4.905*e},r=Math.max(12,Math.ceil(e*60)),o=e/r;for(let l=0;l<8;l++){let c={x:i.x,y:s?.11:i.y,z:i.z,vx:a.x,vy:a.y,vz:a.z,s:n};for(let h=0;h<r;h++)Aa(c,o,!s);let u=t.x-c.x,f=t.y-c.y,d=t.z-c.z;if(a.x+=u/e,a.z+=d/e,s||(a.y+=f/e),Math.abs(u)+Math.abs(f)*(s?0:1)+Math.abs(d)<.02)break}return a}var Vr=(i,t,e)=>8*i/(t*t*.0053*e);function Zp(i,t){let e=null,n=i.z- -52.5;if(!i.rede&&n<1&&n>-3){let a=(r,o,l,c)=>{let u=Math.hypot(r,o,l);if(u>c||u<1e-6)return!1;let f=r/u,d=o/u,h=l/u,p=i.vx*f+i.vy*d+i.vz*h;return p>=0?!1:(i.vx-=1.62*p*f,i.vy-=1.62*p*d,i.vz-=1.62*p*h,i.x+=f*(c-u),i.y+=d*(c-u),i.z+=h*(c-u),i.s*=.4,-p>1.2)};for(let r of[-1,1])i.y<2.44+.12&&a(i.x-r*(3.66+.06),0,n,.11+.06)&&(e="trave");if(Math.abs(i.x)<3.66+.1&&a(0,i.y-(2.44+.06),n,.11+.06)&&(e="trave"),i.z<-52.5-.11&&t>=-52.5-.11){if(Math.abs(i.x)<3.66&&i.y<2.44)return i.rede=1,"gol";i.rede=-1}}if(i.rede===1){let s=-52.5-(2-Math.min(1,i.y/2.44)*1)+.11+.02;i.z<s&&(i.z=s,i.bt||(i.bt=1,e="rede"),i.vz*=-.1,i.vx*=.35,i.vy*=.4),Math.abs(i.x)>3.66-.11&&(i.x=Math.sign(i.x)*(3.66-.11),i.bt||(i.bt=1,e="rede"),i.vx*=-.12,i.vz*=.5),i.y>2.44-.11&&i.vy>0&&(i.vy*=-.15,i.y=2.44-.11),i.z>-52.5-.3&&i.vz>0&&(i.vz*=-.2)}else i.rede===-1&&i.z<-52.5-.2&&i.z>-52.5-2.1&&Math.abs(i.x)<3.66+.25&&i.y<2.44+.1&&(i.bt||(i.bt=1,e="rede",i.vx*=.15,i.vz*=.15,i.vy*=.3));return e}var Cu=Math.tan,Pu=Math.PI;function Qp(i){let t=[i.a[0]-i.p[0],i.a[1]-i.p[1],i.a[2]-i.p[2]],e=Math.hypot(...t),n=t.map(l=>l/e),s=[-n[2],0,n[0]],a=Math.hypot(...s)||1,r=[s[0]/a,0,s[2]/a],o=[r[1]*n[2]-r[2]*n[1],r[2]*n[0]-r[0]*n[2],r[0]*n[1]-r[1]*n[0]];return{F:n,R:r,U:o}}function Oi(i,t,e){let{F:n,R:s,U:a}=i.b||(i.b=Qp(i)),r=[t.x-i.p[0],(t.y||0)-i.p[1],t.z-i.p[2]],o=Cu(i.f*Pu/360),l=r[0]*n[0]+r[1]*n[1]+r[2]*n[2];return{x:(r[0]*s[0]+r[2]*s[2])/(l*o*e),y:(r[0]*a[0]+r[1]*a[1]+r[2]*a[2])/(l*o),z:l}}function jp(i,t,e,n){let{F:s,R:a,U:r}=i.b||(i.b=Qp(i)),o=Cu(i.f*Pu/360);return[0,1,2].map(l=>s[l]+a[l]*t*o*n+r[l]*e*o)}var Iu=(i,t,e,n,s=0)=>{let a=jp(i,t,e,n);if(a[1]>-1e-4)return null;let r=(s-i.p[1])/a[1];return{x:i.p[0]+a[0]*r,z:i.p[2]+a[2]*r}},tm=(i,t,e,n)=>{let s=jp(i,t,e,n);if(Math.abs(s[2])<1e-4)return null;let a=(-52.5-i.p[2])/s[2];return a<0?null:{x:i.p[0]+s[0]*a,y:i.p[1]+s[1]*a}};function Ru(i,t,e,n,s,a,r){let o=[i.x-t*n,s,i.z-e*n],l=Math.atan2(s-i.y,n),c=l-Math.atan(r*Cu(a*Pu/360));return{p:o,a:[o[0]+t*10*Math.cos(c),s-10*Math.sin(c),o[2]+e*10*Math.cos(c)],f:a}}function em(i,t){let e=t<1,n=i.b,s=i.parada||i.tipoCam,a={x:n.x,y:.2,z:n.z},r=-a.x,o=-52.5-a.z;s==="escanteio"&&(r=-2*Math.sign(a.x)-a.x,o=-52.5+7-a.z);let l=Math.hypot(r,o)||1,c=r/l,u=o/l,f=e?60:38;if(s==="penalti")return Ru(a,c,u,8.4,e?2.7:2.3,e?48:36,e?.5:.62);if(s==="escanteio")return Ru(a,c,u,e?9.5:8.5,e?9:5.2,e?50:34,e?.72:.7);let d=[{x:-3.66,y:0,z:-52.5},{x:3.66,y:0,z:-52.5},{x:0,y:2.5,z:-52.5}],h=i.J.filter(y=>y.eq===0&&y.id!==i.dono&&Math.hypot(y.x-a.x,y.z-a.z)<36&&(y.x-a.x)*c+(y.z-a.z)*u>-3).map(y=>{let v=y.rota?.[0];return{x:y.x+(v?q(v.x-y.x,-2,2):0)*.5,y:1,z:y.z-(v?1:0)}}),p=e?.88:.84,x=e?.62:.64,m=e?.56:.62,g=e?9:7.5,_=e?s==="falta"?13:23:16,T=null,M=-1e9,S=i.camW||0;for(let y=-5;y<=5;y++){let v=y*(e?.1:.07),b=c*Math.cos(v)-u*Math.sin(v),R=c*Math.sin(v)+u*Math.cos(v);for(let E=g;E<=_;E+=1.4)for(let C of e?[.55,.72,.9]:[.38,.5]){let L=C*E+(e?1.4:.9),P=Ru(a,b,R,E,L,f,m),D=0,k=0,B=0;for(let V of d){let O=Oi(P,V,t);B=O.y,O.z>1&&Math.abs(O.x)<p+.08&&O.y<x+.1&&D++}for(let V of h){let O=Oi(P,V,t);O.z>1&&Math.abs(O.x)<p&&O.y<x+.05&&O.y>-.86&&k++}let U=D*1.5+k-E*.035-Math.abs(v)*.7-Math.abs(v-S)*.5-Math.abs(B-(e?.4:.46))*1.3-C*.35;U>M&&(M=U,T=P,T.w=v)}}return i.camW=T.w,T}function nm(i,t,e,n=4){if(!i.p)return i.p=[...t.p],i.a=[...t.a],i.f=t.f,i.b=null,i;let s=1-Math.exp(-e*n);for(let a=0;a<3;a++)i.p[a]+=(t.p[a]-i.p[a])*s,i.a[a]+=(t.a[a]-i.a[a])*s;return i.f+=(t.f-i.f)*s,i.b=null,i}var zi=G,Hr=new zi,im=new zi,gy=new zi(0,1,0),xc=class i{static async criar(t,e,n,s=()=>{}){let a=new i;Object.assign(a,{R:t,I:e,o:n}),a.s=new Fn,a.cam=new on(50,1,.1,500),a.c={},a.J=[],a.pool=new Map,a.hist=[],a.modo="jogo",a.t=0,pc.on=n.q>1?1:0,a.ceu=await Jp(t,n.hora),s(.15);let r=a.ceu.C;a.s.add(a.ceu.malha),a.s.environment=a.ceu.env,a.s.environmentIntensity=r.env,a.s.fog=new sr(r.neb,r.nebD),t.toneMappingExposure=r.exp;let o=a.sol=new Zi(r.corSol,r.int);o.castShadow=!0;let l=[1024,1536,2048][n.q];return o.shadow.mapSize.set(l,l),Object.assign(o.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:130}),o.shadow.bias=-5e-4,o.shadow.normalBias=.035,a.s.add(o,o.target,new Ms(r.amb,r.chao,r.ambI)),a.est=await vc.criar({q:n.q,porte:n.porte,casa:n.casa,fora:n.fora,hora:n.hora,chuva:n.chuva,lotacao:n.lotacao??.9,lado:-1}),a.s.add(a.est.g),s(.4),a.bola=Yp(n.q),a.s.add(a.bola.g,a.bola.ra),a.marcas(),a.kits(),a}kits(){let{casa:t,fora:e}=this.o,n=(o,l)=>Math.abs(ae(o)-ae(l))+(o===l?0:.05),s=(o,l)=>{let c=d=>[1,3,5].map(h=>parseInt(d.slice(h,h+2),16)),u=c(o),f=c(l);return Math.hypot(u[0]-f[0],u[1]-f[1],u[2]-f[2])},a=e;if(s(t.c[0],e.c[0])<120){let o=[{...e,d:"liso",c:[e.c[1],e.c[0],e.c[0]],k:e.c[1],m:e.c[1],esc:e},{...e,d:"liso",c:["#f4f5f7",e.c[0],e.c[0]],k:"#f4f5f7",m:"#f4f5f7",esc:e},{...e,d:"liso",c:["#17191f",e.c[0]==="#17191f"?"#d7dbe2":e.c[0],"#ffffff"],k:"#17191f",m:"#17191f",esc:e}];a=o.find(l=>s(l.c[0],t.c[0])>150)||o[1]}this.kit=[t,a];let r=[Au(t,0),Au(a,1)];this.kitG=r}async jogador(t,e,n,s){let a=e===0?this.o.meu:1-this.o.meu,r=(t.id??t.nome)+"|"+a+"|"+(n?1:0),o=this.pool.get(r);if(o)return o;let l=this.o.q,c=await wa.criar({dna:t.dna||Ta(t.sem??hn(t.nome||"x"),{pais:t.pais,alt:t.alt,idade:t.idade}),idade:t.idade||25,kit:n?this.kitG[a]:this.kit[a],num:t.num??"",nome:t.camisa||t.nome||"",goleiro:n,capitao:t.cap,chuteira:t.chut??hn(t.nome||"a")%8,niveis:t.heroi?l?[0,1]:[1,2]:l>1?[0,1]:[1,2],tamPele:t.heroi&&l?1024:512,tamKit:l>1||t.heroi?1024:512,sombra:!0,recebe:l>1,expr:t.heroi||l>1});return o={j:c,a:new Sa(c),id:r},this.pool.set(r,o),o}marcas(){let t=new mr(.52,.62,40);t.rotateX(-Math.PI/2),this.mk=new Kn(t,new dn({color:"#ffffff",transparent:!0,opacity:.55,depthWrite:!1}),12),this.mk.renderOrder=2,this.mk.frustumCulled=!1,this.mk.count=0,this.s.add(this.mk);let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.strokeStyle="#d7ff3e",n.lineWidth=9,n.setLineDash([26,16]),n.beginPath(),n.arc(64,64,48,0,7),n.stroke(),n.setLineDash([]),n.globalAlpha=.3,n.fillStyle="#d7ff3e",n.beginPath(),n.arc(64,64,40,0,7),n.fill();let s=new Sn(e);this.mh=new Ut(new ke(1.9,1.9),new dn({map:s,transparent:!0,depthWrite:!1})),this.mh.rotation.x=-Math.PI/2,this.mh.position.y=.022,this.mh.renderOrder=2,this.s.add(this.mh);let a=new Ut(new pr(.1,.17,4),new dn({color:"#d7ff3e"}));a.rotation.x=Math.PI,this.seta=a,this.s.add(a)}async montar(t,e=()=>{}){this.S=t;for(let s of this.J)this.s.remove(s.j.grupo);this.J=[];let n=0;for(let s of t.J){let a=await this.jogador(s.ref,s.eq,s.gk);a.s=s,a.a.gy=null,this.J.push(a),this.s.add(a.j.grupo),e(++n/t.J.length),n%2===0&&await new Promise(r=>setTimeout(r))}this.hist.length=0,this.modo="jogo",this.c={},this.tq=0,this.bola.limpar(),this.foto(t);for(let s=0;s<30;s++)this.anima(1/60,this.hist[0]);this.camera(t,0,1)}foto(t){let e=t.b,n={t:t.t,b:[e.x,e.y,e.z,e.vx,e.vy,e.vz,e.wy||0,e.y<=.115?1:0],j:t.J.map(s=>({x:s.x,y:s.y||0,z:s.z,yaw:s.yaw,vx:s.vx,vz:s.vz,voo:s.voo?1:0,ac:s.ac?{...s.ac}:null})),dono:t.dono,con:t.est==="conduz",preso:t.preso};return this.hist.push(n),this.hist.length>900&&this.hist.shift(),n}acao(t,e,n){let s=e.ac;if(this.festaT!=null&&!t.s.gk&&t.s.eq===0){let o=this.festa(t);if(o)return o}if(!s)return null;let a=o=>({chute1:.83,chute2:.8,chute3:.67,passe1:.7,passe2:.67,salto:.77})[o],r=s.pe<0?1:0;switch(s.n){case"passe":{let o=s.alta?"chute2":t.s.id%2?"passe1":"passe2";return{clipe:o,t:Math.max(0,s.t),de:a(o)-s.wu,esp:r,ent:.1,contato:s.wu,pe:r}}case"chute":{let o=(s.f??.5)>.62?"chute1":t.s.id%2?"chute2":"chute1";return{clipe:o,t:Math.max(0,s.t),de:a(o)-s.wu,esp:r,ent:.1,contato:s.wu,pe:r}}case"voleio":return{clipe:"chute3",t:Math.max(0,s.t),de:a("chute3")-s.wu,esp:r,ent:.08,contato:s.wu,pe:r};case"cabeca":return{clipe:"salto",t:Math.max(0,s.t),de:a("salto")-(s.wu||.2),ent:.1,nod:s.wu||.2,semAlt:s.salta?1:0};case"domina":return{clipe:"passe2",t:s.t,de:.46,ent:.08,peso:.42*(1-q((s.t-.2)/.25))};case"peito":return{pose:"bracos",t:s.t,ent:.1,peso:.55*(1-q((s.t-.2)/.3))};case"carrinho":return{pose:"carrinho",t:s.t,livre:1,ent:.14};case"bote":return{clipe:"passe1",t:s.t,de:.46,ent:.08,peso:.85};case"tropeca":return{pose:"queda",t:s.t,ent:.2,peso:.42};case"cai":return{pose:"queda",t:s.t,livre:1,ent:.24};case"salta":return{clipe:"salto3",t:Math.max(0,s.t),de:.32,ent:.06,semAlt:1,pose2:null};case"mergulho":return{pose:"esticado",t:s.t,livre:1,ent:Math.min(.18,s.T*.6),rola:-s.lado*(1.42-.26*q((s.py-.9)/1.4))};case"firme":return s.t<s.T+.5?null:{pose:"abraco",t:s.t-s.T-.5+.2,ent:.2};case"encaixa":return{pose:"abraco",t:s.t,ent:.2}}return null}festa(t){let e=this.festaT-t.s.id*.05,n=this.S;if(e<.35)return null;if(!(n.res?.autor===t.s.id))return e<2.6+t.s.id*.1?{pose:"bracos",t:e-.35,ent:.3,peso:.75+.25*Math.sin(e*5+t.s.id)}:{pose:"bracos",t:9,peso:1};let a=this.festaTipo;return a===0?e<1.9?{pose:"aviao",t:e-.35,ent:.3}:{pose:"ajoelha",t:e-1.9,livre:1,ent:.28}:a===1?e<1.7?{pose:"bracos",t:e-.35,ent:.3,peso:.6}:e<3.1?{clipe:"mortal",t:e-1.7,de:.42,ent:.1}:{pose:"bracos",t:e-3.1,ent:.2}:a===2?{pose:"aviao",t:e-.35,ent:.3}:e<2?{pose:"bracos",t:e-.35,ent:.25,peso:.8}:{pose:"maos",t:e-2,ent:.3}}anima(t,e){let n=e.b,s=im.set(n[0],n[1],n[2]).clone();if(this.J.forEach((l,c)=>{let u=e.j[c],f=l.s,d=u.y,h=this.acao(l,u,e),p=u.ac,x=u.x,m=u.vx,g=u.vz;if(p&&p.n==="mergulho"){let T=q(p.py-.42,0,1.55),M=p.t/p.T;d=M<1?T*Math.sin(Math.PI/2*M):Math.max(0,T-4.9*(p.t-p.T)**2)}else p&&p.n==="firme"&&p.py>2.05&&(d=.45*Math.sin(q(p.t/p.T/2)*Math.PI));if(this.festaT!=null&&f.id===this.S.res?.autor&&this.festaTipo===0&&this.festaT>1.9&&(m*=.2,g*=.2),l.a.passo(t,{x,y:d,z:u.z,yaw:u.yaw,vx:m,vz:g,acao:h,olha:f.eq===0&&this.festaT!=null?null:s,gol:f.gk,tenso:f.gk&&!this.festaT?1:f.eq===1&&Math.hypot(m,g)<1.5?.8:0,cond:e.dono===c&&e.con?1:0,sorri:this.festaT!=null&&f.eq===0?1:0,espanto:this.festaT!=null&&f.eq===1?.4:0,forca:p&&(p.n==="chute"||p.n==="mergulho")?1:0}),h?.contato!=null){let T=Math.exp(-(((p.t-h.contato)/.055)**2));if(T>.05&&Math.hypot(n[0]-u.x,n[2]-u.z)<1.35){let M=h.pe?"E":"D";Hr.set(n[0]-Math.sin(u.yaw)*.1,Math.max(.1,n[1]),n[2]-Math.cos(u.yaw)*.1),l.a.alcanca("coxa"+M,"canela"+M,"pe"+M,Hr,T*.9,new zi(Math.sin(u.yaw),.2,Math.cos(u.yaw)))}}if(p&&(p.n==="mergulho"||p.n==="firme")){let T=q(p.t/(p.T*.7))*(p.t<p.T+.35||e.preso===c?1:Math.max(0,1-(p.t-p.T-.35)*3)),M=Math.hypot(n[0]-p.px,n[1]-p.py,n[2]-p.pz)<1.1&&Math.abs(p.t-p.T)<.25||e.preso===c,S=M?n[0]:p.px,y=Math.max(.12,M?n[1]:p.py),v=M?n[2]:p.pz+.25;for(let b of["E","D"])l.a.alcanca("braco"+b,"antebraco"+b,"mao"+b,Hr.set(S+(b==="E"?.1:-.1)*(p.n==="firme"?1:.4),y+(p.n==="firme"?0:b==="E"?.06:-.06),v+.1),T,new zi(b==="E"?.6:-.6,-.5,.1))}let _=this.cam.position.distanceTo(l.j.grupo.position);l.j.nivel(_<(this.o.q>1?11:7)?0:1)}),e.preso!=null){let l=this.J[e.preso],c=l.a.osso("maoE"),u=l.a.osso("maoD",Hr);c.add(u).multiplyScalar(.5),this.bp??=new zi(n[0],n[1],n[2]),this.bp.lerp(c,Math.min(1,t*16)),this.bola.passo(t,this.bp,{x:0,y:0,z:0},this.cam.position,0);return}this.bp=null;let a=Math.hypot(n[3],n[4],n[5]),r=.11,o=n[7]?{x:n[5]/r,y:0,z:-n[3]/r}:{x:n[5]/r*.35,y:n[6]*.5,z:-n[3]/r*.35};this.bola.passo(t,{x:n[0],y:n[1],z:n[2]},o,this.cam.position,q((a-13)/14)*.55)}camera(t,e,n){let s=this.asp;this.cq=(this.cq||0)-1;let a=t.est==="decide"||!!t.parada,r=t.dono+(t.cheg?"c":"d"),o=this.lb||[99,99],l=t.chute&&t.est==="bola"||t.res;(n||!l&&(a?r!==this.ck||Math.hypot(t.b.x-o[0],t.b.z-o[1])>2.6||this.asp!==this.cas:this.cq<=0))&&(this.cq=8,this.ck=a?r:null,this.lb=[t.b.x,t.b.z],this.cas=s,this.ca=em(t,s));let c=this.ca,u=2.6;if(t.chute&&t.est==="bola"||t.res){let p=t.b,x=q((t.t-(t.chute?.t0??t.t))/.9),m=[...c.p],g=t.res?.r==="gol"?1:x;c={p:[ft(m[0],p.x*.6,g*.3),ft(m[1],2.6,g*.42),ft(m[2],Math.max(p.z,-52.5)+13,g*.42)],a:[ft(c.a[0],p.x*.7,.5*g),ft(c.a[1],1.1,.7*g),ft(c.a[2],-52.5,.7*g)],f:ft(c.f,c.f*.84,g)},u=2.2}n&&(this.c={}),(!this.fixa||n)&&nm(this.c,c,e||1,t.est==="decide"?3.4:u),this.treme>0&&(this.treme=Math.max(0,this.treme-e*2.2));let f=this.c,d=this.cam,h=(this.treme||0)*.09;d.fov=f.f,d.aspect=s,d.position.set(f.p[0]+Math.sin(this.t*61)*h,f.p[1]+Math.sin(this.t*73)*h,f.p[2]),d.up.copy(gy),d.lookAt(f.a[0],f.a[1],f.a[2]),d.updateProjectionMatrix(),d.updateMatrixWorld(),this.I.foco=0}fecha(t,e,n,s,a,r,o=5,l=.9){let c=this.cam,u=Hr.set(t.x+Math.sin(s)*e,n,t.z+Math.cos(s)*e);(o>=99||!this.fx)&&(this.fx={p:u.clone(),a:t.clone(),f:a});let f=1-Math.exp(-r*o);this.fx.p.lerp(u,f),this.fx.a.lerp(t,f),this.fx.f+=(a-this.fx.f)*f,c.position.copy(this.fx.p),c.position.y=Math.max(.25,c.position.y),c.fov=this.fx.f*(this.asp<1?1.25:1),c.aspect=this.asp,c.lookAt(this.fx.a),c.updateProjectionMatrix(),c.updateMatrixWorld(),this.I.foco=this.o.q?l:0,this.I.dist=c.position.distanceTo(this.fx.a)}luz(t,e){let n=Math.max(14,this.modo==="jogo"?22:14),s=this.sol.shadow.camera;this.ls!==n&&(this.ls=n,s.left=s.bottom=-n,s.right=s.top=n,s.updateProjectionMatrix());let a=.25,r=Math.round(t/a)*a,o=Math.round(e/a)*a;this.sol.target.position.set(r,0,o),this.sol.position.set(r,0,o).addScaledVector(this.ceu.sol,62)}marcadores(t,e){let n=new Jt,s=0;if(e)for(let o of t.J)o.eq||o.id===t.dono||o.voo||(n.makeTranslation(o.x,.02,o.z),this.mk.setMatrixAt(s,n),this.mk.setColorAt(s,vy.set(t.impedido(o)?"#ff7a4d":o.heroi?"#d7ff3e":"#ffffff")),s++);this.mk.count=s,this.mk.instanceMatrix.needsUpdate=!0,this.mk.instanceColor&&(this.mk.instanceColor.needsUpdate=!0);let a=t.dono!=null?t.J[t.dono]:null;this.mh.visible=!!(e&&a),a&&(this.mh.position.set(a.x,.022,a.z),this.mh.rotation.z=this.t*.8);let r=t.heroi;this.seta.visible=!!(e&&r),r&&(this.seta.position.set(r.x,2.12+Math.sin(this.t*4)*.05+(r.y||0),r.z),this.seta.rotation.y=this.t*2)}quadro(t,e,n,s){if(this.t+=t,ss.value.x=this.t,n){e.passo(t);let a=this.foto(e);e.res?.r==="gol"?this.festaT=(this.festaT??0)+e.dtS:this.festaT=null,this.anima(Math.max(e.dtS,1e-4),a)}this.marcadores(e,s),this.luz(ft(e.b.x,this.c.a?.[0]??0,.3),e.b.z-8),this.modo==="jogo"&&this.camera(e,t),this.est.tique(t,this.cam.position.y<5?{x:this.cam.position.x+this.cam.matrixWorld.elements[8]*-3,z:this.cam.position.z-this.cam.matrixWorld.elements[10]*3}:{x:e.b.x,z:e.b.z,perto:!1}),kr.value=.22,this.desenha(t)}iniciaReplay(t=3.4){let e=this.hist;if(e.length<20)return!1;let n=e.length-1,s=this.S,a=this.tGol??e[n].t;for(;n>0&&e[n].t>a+.55;)n--;let r=n;for(;r>0&&e[r].t>a-t;)r--;this.rp={i0:r,i1:n,t:e[r].t,ang:0,i:r},this.modo="replay",this.festaT=null,this.fx=null;for(let o of this.J)o.a.gy=null,o.a.pvx=null;return this.bola.limpar(),!0}replay(t,e=.55){let n=this.rp,s=this.hist;this.t+=t,ss.value.x=this.t;let a=this.S,r=this.tGol??s[n.i1].t,o=t*(Math.abs(n.t-r)<.35?e*.5:e);for(n.t+=o;n.i<n.i1&&s[n.i+1].t<n.t;)n.i++;let l=s[n.i],c=s[Math.min(n.i+1,n.i1)],u=q((n.t-l.t)/Math.max(1e-4,c.t-l.t)),f=(m,g)=>m+(g-m)*u,d={...l,b:l.b.map((m,g)=>g>5?m:f(m,c.b[g])),j:l.j.map((m,g)=>{let _=c.j[g];return{...m,x:f(m.x,_.x),y:f(m.y,_.y),z:f(m.z,_.z),yaw:m.yaw,ac:m.ac?{...m.ac,t:m.ac.t+(n.t-l.t)}:null}})};this.anima(o,d);let h=im.set(d.b[0],d.b[1],d.b[2]).clone(),p=a.res?.autor!=null?d.j[a.res.autor]:null,x=n.t>(this.tChute??r)+.1;if(n.cam===1){let m=new zi(ft(h.x,0,.3),Math.max(.9,h.y*.8),h.z);this.fecha(m,Math.max(6,(h.z- -52.5)*.35+7),2.1,Math.PI+.35*Math.sign(h.x||1),30,t,x?7:4,.6),this.cam.position.z<-52.5-5.2&&(this.cam.position.z=-52.5-5.2),this.cam.lookAt(this.fx.a),this.cam.updateMatrixWorld()}else{let m=p&&!x?new zi(p.x,.95,p.z):h,g=Math.sign((p?.x??h.x)||1),_=x?8:3.5;if(x){let T=Math.max(.001,c.t-l.t),M=o/Math.max(t,.001)/_;m.x+=(c.b[0]-l.b[0])/T*M,m.y=Math.max(.7,m.y),m.z+=(c.b[2]-l.b[2])/T*M}this.fecha(m,x?7.8:5.2,x?1.7:1.05,g*1.15+.35,x?33:28,t,_,x?.6:.85)}return this.marcadores(a,!1),this.luz(h.x,h.z),this.est.tique(t,this.cam.position),this.desenha(t),n.t>=s[n.i1].t}comemora(t,e){let n=e.J[e.res.autor??0],s=this.festaT||0;this.t+=t,ss.value.x=this.t,e.passo(t),this.festaT=(this.festaT??0)+e.dtS,this.festaTipo===0&&s>1.9&&(n.tv=Math.max(0,5-(s-1.9)*6)),this.festaTipo===1&&s>1.6&&(n.tv=0),this.festaTipo===3&&s>1.9&&(n.tv=0),this.anima(e.dtS,this.foto(e));let a=new zi(n.x,(this.festaTipo===0&&s>1.9?.75:1.15)+(n.y||0),n.z);a.x+=n.vx*.1,a.z+=n.vz*.1,this.yf=this.fx?this.yf+((n.yaw-this.yf+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,t*2.2):n.yaw,this.fecha(a,3.9+Math.sin(s*.5)*.4,1.35,this.yf+.45+s*.1,30,t,this.fx?10:99,.95),this.marcadores(e,!1),this.luz(n.x,n.z),this.est.tique(t,this.cam.position),this.desenha(t)}desenha(t){this.I.desenhar(this.s,this.cam,t)}tamanho(t,e){this.asp=t/e}esvazia(){for(let t of this.pool.values())this.s.remove(t.j.grupo),t.j.descartar();this.pool.clear(),this.J=[]}descartar(){this.esvazia(),this.est.descartar(),this.ceu.descartar()}},vy=new Lt;var Wt=Math.hypot,Is=Math.PI,xy=16.5,sm=34,am=(i,t,e,n,s,a)=>{let r=s-e,o=a-n,l=r*r+o*o||1e-6,c=q(((i-e)*r+(t-n)*o)/l);return[Wt(i-e-r*c,t-n-o*c),c]},_y={passe:.24,chute:.27,cabeca:.24,voleio:.24},_c=class{constructor(t){this.o=t,this.r=ie(t.semente>>>0||1),this.t=0,this.ev=[],this.est="decide",this.esc=.1,this.J=[],this.b=Kp(),this.toques=[],this.res=null,this.dribles=0,this.mult=1,this.nd=q(t.forca??.5),this.df=t.dif??1,this.tFim=0,this.falta=0,this.preso=null,yy(this,t.tipo),this.focoMax=this.calcFoco(),this.foco=this.focoMax,this.quem=this.dono;for(let e=0;e<8;e++)this.pensa(0,!0);for(let e of this.J)e.yaw=e.eq?Math.atan2(this.b.x-e.x,this.b.z-e.z):Math.atan2(-e.x*.4,-52.5-e.z);if(this.dono!=null){let e=this.J[this.dono];e.yaw=Math.atan2(-e.x*.6,-52.5-e.z),this.parada||this.prende(e,1)}this.grava0=!0}calcFoco(){let t=this.heroi,e=t?t.at.fol:60;return this.parada?99:ft(5.2,9.5,q((e-40)/55))*[1.5,1,.8,.62][this.df]}e(t,e){this.ev.push({t,...e})}add(t,e,n,s={}){let a=t===0?this.o.ataque[s.i??this.J.filter(l=>l.eq===0).length]:s.gk?this.o.goleiro:this.o.defesa[this.J.filter(l=>l.eq===1&&!l.gk).length%this.o.defesa.length],r=a?.at||{},o={id:this.J.length,eq:t,x:e,z:n,y:0,vx:s.vx||0,vz:s.vz||0,yaw:0,gk:!!s.gk,ref:a,nome:a?.nome||"",heroi:!!a?.heroi,at:{vel:60,fin:60,pas:60,dri:60,cur:60,frz:60,cab:60,fol:60,frc:60,des:60,gol:60,...r},rota:s.rota||null,tx:e,tz:n,tv:0,tp:0,ac:null,tonto:0,reac:0,alt:a?.alt||180};return o.vmax=ft(6.7,8.9,q((o.at.vel-40)/58)),o.heroi&&(this.heroi=o),this.J.push(o),o}get port(){return this.dono!=null?this.J[this.dono]:null}linha(){let t=this.J.filter(e=>e.eq===1&&!e.fora).map(e=>e.z).sort((e,n)=>e-n);return Math.min(t[1]??-52.5,this.b.z,0)}impedido(t){return t.z<this.linha()-.5&&!this.semImp}prende(t,e=1){let s=t.x+Math.sin(t.yaw)*.42+Math.cos(t.yaw)*.1,a=t.z+Math.cos(t.yaw)*.42-Math.sin(t.yaw)*.1,r=this.b;r.x=ft(r.x,s,e),r.z=ft(r.z,a,e),r.y=ft(r.y,.11,e),r.vx=t.vx,r.vz=t.vz,r.vy=0,r.s=0,r.rede=0,r.bt=0}podeAgir(){return!this.res&&(this.est==="decide"||this.est==="conduz")&&!this.cmd}chutar(t){return this.podeAgir()?(this.cmd={k:"chute",...t},this.arma(),!0):!1}passar(t){return this.podeAgir()?(this.cmd={k:"passe",...t},this.arma(),!0):!1}conduzir(t){if(!this.podeAgir()||this.parada||this.cheg)return!1;let e=this.port;return this.cam=t.map(n=>({x:n.x,z:n.z})),this.camI=0,this.est="conduz",this.dribles++,this.tCon=0,this.e("conduz",{j:e.id}),!0}pedir(t){let e=this.J[t];if(!e||e.eq||t===this.dono||this.parada==="penalti")return!1;let n=this.linha();return e.rota=[{x:q(e.x*.72+(e.x>0?1.5:-1.5),-26,26),z:Math.max(-52.5+5.5,Math.min(e.z,n)-9)}],e.pediu=1,this.e("pedido",{j:t}),!0}arma(){let t=this.port,e=this.cmd;if(this.cheg){e.primeira=!0;return}let n=!1;if(e.n=e.k==="chute"?"chute":"passe",e.wu=this.parada?.62:_y[e.n],e.t=0,this.est="gesto",!this.parada){let s=this.alvoDe(e);e.yaw=Math.atan2(s.x-t.x,s.z-t.z)}this.gesto(t,e,e.wu)}alvoDe(t){return t.k==="chute"?{x:t.x,z:-52.5}:{x:t.x,z:t.z}}gesto(t,e,n){let s=this.alvoDe(e),a=Math.atan2(s.x-t.x,s.z-t.z),r=t.ref?.pe==="E"?-1:1;t.ref?.pe==="A"&&(r=e.curva>0?-1:1),t.ac={n:e.n,t:0,wu:n,pe:r,f:e.forca??.5,alta:e.alta,yaw:a,dur:n+.55}}escala(){if(this.res)return this.res.r==="gol",1;switch(this.est){case"decide":return this.parada?.35:this.cheg?.115:this.foco>0?.075:q(-this.foco*.55,.075,.62);case"conduz":return .66;case"gesto":return .85;default:return 1}}passo(t){if(this.pausa)return 0;let e=this.escala();this.esc+=(e-this.esc)*Math.min(1,t*(e<this.esc?11:16)),this.est==="decide"&&!this.parada&&!this.res&&(this.foco-=t);let n=t*this.esc*this.mult;this.dtS=n;let s=Math.max(1,Math.ceil(Math.max(n*75,Fi(this.b)*n/.085)));for(let a=0;a<s;a++)this.tique(n/s);return n}tique(t){this.t+=t;let e=this.b,n=this.port;this.res&&(this.tFim+=t),this.tP=(this.tP??0)-t,this.tP<=0&&(this.tP=.09,this.pensa(.09));for(let s of this.J)this.move(s,t);if(this.est==="gesto"){let s=this.cmd;s.t+=t;let a=this.J[this.quemBate??this.dono];this.parada||this.prende(a,Math.min(1,t*18)),s.t>=s.wu&&this.bate(a,s)}else if(n&&!this.cheg&&(this.est==="decide"||this.est==="conduz")){if(!this.parada){if(this.est==="conduz"){let s=Wt(n.vx,n.vz),a=.55+.32*Math.abs(Math.sin(this.t*7)),r=n.x+Math.sin(n.yaw)*a,o=n.z+Math.cos(n.yaw)*a;e.x+=(r-e.x)*Math.min(1,t*14),e.z+=(o-e.z)*Math.min(1,t*14),e.y=.11,e.vx=n.vx,e.vz=n.vz,e.vy=0}else this.prende(n,Math.min(1,t*12));this.disputa(n,t)}}else this.voa(t);this.t>40&&!this.res&&this.fim("tempo")}voa(t){let e=this.b,n=e.z,s=Aa(e,t);s&&this.e("quica",{f:s,x:e.x,z:e.z});let a=Zp(e,n);a==="trave"&&(this.e("trave",{x:e.x,y:e.y,z:e.z,f:Fi(e)}),this.tocouTrave=!0,this.chute&&(this.chute.trave=!0),this.prev=null),a==="rede"&&this.e("rede",{x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,gol:e.rede===1}),a==="gol"&&!this.res&&this.gol(),!this.res&&(this.tV=(this.tV||0)+t,this.goleiroToca(n),!this.res&&(this.contatos(t),!this.res&&(e.rede===-1||Math.abs(e.x)>sm+.2||e.z<-52.5-.3?this.ult?.eq===1&&e.z<-52.5?this.fim("escanteio"):this.fim(this.chute?"fora":"saiu"):Fi(e)<.25&&this.tV>1.2&&!this.J.some(r=>r.eq===0&&Wt(r.x-e.x,r.z-e.z)<6)&&this.fim("perdeu"))))}move(t,e){if(t.ac?(t.ac.t+=e,t.y=t.ac.n==="salta"?Math.max(0,1.75*(t.ac.t/.66)*(1-t.ac.t/.66)):t.ac.salta?Math.max(0,t.ac.salta*Math.sin(q((t.ac.t-t.ac.wu+.3)/.62)*Is)):0,t.ac.t>t.ac.dur&&!t.ac.fica&&(t.ac=null)):t.y=0,t.tonto>0&&(t.tonto-=e),t.voo){let _=t.voo;_.t+=e;let T=q(_.t/_.T),M=T*(2-T);t.x=ft(_.x0,_.x1,M),t.z=ft(_.z0,_.z1,M),t.vx=t.vz=0;return}let n=t.tx,s=t.tz,a=t.tv,r=Wt(n-t.x,s-t.z),o=0,l=0;if(r>.12&&a>0&&t.tonto<=0){let _=Math.min(a,Math.sqrt(12.4*r)+.4);o=(n-t.x)/r*_,l=(s-t.z)/r*_}t.ac&&(t.ac.n==="passe"||t.ac.n==="chute"||t.ac.n==="voleio")&&!this.parada&&(o*=.35,l*=.35);let c=(t.tonto>0?5:t.gk?11:ft(6.5,9,q((t.at.vel-40)/58)))*e,u=o-t.vx,f=l-t.vz,d=Wt(u,f),h=d>c?c/d:1;t.vx+=u*h,t.vz+=f*h,t.x+=t.vx*e,t.z+=t.vz*e;for(let _ of this.J){if(_===t||_.voo)continue;let T=t.x-_.x,M=t.z-_.z,S=T*T+M*M;if(S<.36&&S>1e-5){let y=Math.sqrt(S),v=(.6-y)*.5;t.x+=T/y*v,t.z+=M/y*v}}let p=Wt(t.vx,t.vz),x=t.yaw;t.ac?.yaw!=null?x=t.ac.yaw:t.gk||t.eq===1&&p<3.2?x=Math.atan2(this.b.x-t.x,this.b.z-t.z):p>1.1?x=Math.atan2(t.vx,t.vz):t.id===this.dono?x=Math.atan2(-t.x*.7,-52.5-t.z):x=Math.atan2(this.b.x-t.x,this.b.z-t.z);let m=(x-t.yaw)%(2*Is);m>Is&&(m-=2*Is),m<-Is&&(m+=2*Is);let g=(t.ac?.yaw!=null?16:8.5)*e;t.yaw+=q(m,-g,g)}pensa(t,e){let n=this.b,s=this.linha();for(let a of this.J)a.tp-=t,!a.voo&&(a.gk?this.pGol(a):this.parada&&!this.solta?a.rota&&!e&&this.segue(a):a.eq===0&&this.pAtq(a,s));(!this.parada||this.solta)&&this.pDef()}segue(t){let e=t.rota[0];return e?(t.tx=e.x,t.tz=e.z,t.tv=e.v??t.vmax,Wt(e.x-t.x,e.z-t.z)<.9&&(t.rota.shift(),t.rota.length||(t.rota=null)),!0):(t.rota=null,!1)}pAtq(t,e){if(this.res){this.res.r!=="gol"&&(t.tv=1);return}let n=this.b;if(t.id===this.dono&&!this.cheg&&this.est!=="bola"){if(this.est==="conduz"){let l=this.cam[this.camI];if(l){t.tx=l.x,t.tz=l.z;let c=this.camI===this.cam.length-1;t.tv=t.vmax*(.8+.1*q((t.at.dri-40)/58)),Wt(l.x-t.x,l.z-t.z)<(c?.55:.9)&&this.camI++}(!this.cam[this.camI]||(this.tCon+=.09)>2.6)&&this.novaDecisao(.42)}else if(this.est==="gesto")t.tv=2;else{let l=-t.x*.35;t.tx=t.x+Math.sin(t.yaw)*4,t.tz=t.z+Math.cos(t.yaw)*4,t.tv=t.z<-52.5+9?.6:2.6,(t.tx<-32||t.tx>32)&&(t.tv=.5)}return}if(t.alvoB){let l=this.encontro(t,t.alvoB.alto?2.35:1.35,.04);l?(t.tx=l.x,t.tz=l.z,t.tv=Math.max(1.2,Math.min(t.vmax,Wt(l.x-t.x,l.z-t.z)/Math.max(.08,l.t-.06))),Wt(l.x-t.x,l.z-t.z)<.25&&(t.tv=.6)):(t.tx=n.x+n.vx*.3,t.tz=n.z+n.vz*.3,t.tv=t.vmax);return}if(t.rota&&(this.segue(t),t.rota)){!(this.est==="bola"&&!this.cheg&&this.passe?.para===t.id||this.est==="gesto"&&this.cmd?.para===t.id&&this.cmd.t>this.cmd.wu-.07)&&t.tz<e+.7&&!this.semImp&&(t.tz=e+.7,t.z<=e+2.2&&(t.tx=t.x+Math.sign(t.tx-t.x)*2,t.tv=Math.min(t.tv,4)));return}if(t.z<e-.1&&!this.semImp&&t.tz<e+.6&&(t.tz=e+1,t.tv=6),t.tp>0)return;t.tp=.35+.2*this.r();let s=this.J.filter(l=>l.eq===1&&!l.gk),a=this.J.filter(l=>l.eq===0&&l!==t),r=-1e9;for(let l=0;l<14;l++){let c=l?this.r()*2*Is:0,u=l?3+this.r()*11:0,f=q(t.x+Math.cos(c)*u,-30,30),d=q(t.z+Math.sin(c)*u-(l?2:0),-52.5+4.5,-52.5+48),h=Wt(f*.9,d- -52.5),p=-Math.abs(h-13)*.075-Math.max(0,Math.abs(f)-12)*.05,x=9;for(let g of s)x=Math.min(x,Wt(g.x-f,g.z-d));p+=Math.min(x,6)*.24;let m=5;for(let g of s)m=Math.min(m,am(g.x,g.z,n.x,n.z,f,d)[0]);p+=Math.min(m,2.6)*.32;for(let g of a){let _=Wt(g.tx-f,g.tz-d);_<9&&(p-=(9-_)*.26)}d<e+.6&&!this.semImp&&(p-=3.4+(e-d)*.2),p-=u*.025;{let g=Wt(f-n.x,d-n.z);g<9&&(p-=(9-g)*.3)}{let g=-n.x,_=-52.5-n.z,T=f-n.x,M=d-n.z,S=Math.abs(Math.atan2(g*M-_*T,g*T+_*M));p-=Math.max(0,S-.34)*3}p>r&&(r=p,t.tx=f,t.tz=d)}let o=Wt(t.tx-t.x,t.tz-t.z);t.tv=o>5?t.vmax*.86:o>1.5?4.2:1.4}pDef(){let t=this.b,e=this.port,n=this.J.filter(h=>h.eq===1&&!h.gk&&h.tonto<=0),s=this.J.filter(h=>h.eq===0&&h.id!==this.dono),a=this.nd,r=ft(.8,1,a)*[.86,.95,1,1.05][this.df];if(this.res){for(let h of n)h.tv=1.2;return}if((this.est==="bola"||this.cheg)&&!this.chute){let h=[],p=0;for(let x of n){if(x.reac-=.09,x.reac>0){x.tv*=.9;continue}let m=this.encontro(x,x.salta?2.3:1.75,0,r);m&&p<2?(x.tx=m.x,x.tz=m.z,x.tv=x.vmax*r,p++,h.push(x),x.corta=1):x.corta=0}this.marca(n.filter(x=>!h.includes(x)&&x.reac<=0),s,r);return}if(this.chute&&this.est==="bola"){for(let h of n)h.tx=h.x+(t.x-h.x)*.2,h.tz=h.z,h.tv=2;return}if(!e)return;let o=null,l=1e9;for(let h of n){let p=h.z<e.z+1.5?0:3.5,x=Wt(h.x-e.x,h.z-e.z)+p-(h.press?1.2:0);x<l&&(l=x,o=h)}for(let h of n)h.press=h===o;if(o){o.reac-=.09;let h=Wt(o.x-t.x,o.z-t.z),p=this.est==="conduz"?0:.9,x=-t.x*.35,m=-52.5-t.z,g=Wt(x,m);o.reac>0||(h>3.2||this.foco<=0||this.est==="conduz"?(o.tx=t.x+(e.vx||0)*.22+x/g*p*.3,o.tz=t.z+(e.vz||0)*.22+m/g*p*.3,o.tv=o.vmax*r*(this.est==="conduz"?.94:.9)):(o.tx=t.x+x/g*1.5,o.tz=t.z+m/g*1.5,o.tv=3.4))}let c=n.filter(h=>h!==o),u=null;l=1e9;let f=ft(t.x,0,.28),d=ft(t.z,-52.5,.28);for(let h of c){let p=Wt(h.x-f,h.z-d);p<l&&(l=p,u=h)}u&&c.length>=s.length?(u.tx=f,u.tz=d,u.tv=5.2*r):u=null,this.marca(c.filter(h=>h!==u),s,r)}marca(t,e,n){let s=[...t],a=this.nd,r=[...e].sort((o,l)=>Wt(o.x,o.z- -52.5)-Wt(l.x,l.z- -52.5));for(let o of r){let l=-1,c=1e9;if(s.forEach((T,M)=>{let S=Wt(T.x-o.x,T.z-o.z)+(T.z>o.z+2?4:0);S<c&&(c=S,l=M)}),l<0)break;let u=s.splice(l,1)[0];if(u.reac>0){u.reac-=.09;continue}let f=-o.x,d=-52.5-o.z,h=Wt(f,d)||1,p=ft(3.1,1.6,a)*[1.25,1.08,.92,.8][this.df],x=this.b.x-o.x,m=this.b.z-o.z,g=Wt(x,m)||1;u.tx=o.x+f/h*p+x/g*.7,u.tz=o.z+d/h*p+m/g*.4;let _=Wt(u.tx-u.x,u.tz-u.z);u.tv=(_>4?u.vmax*.93:_>1.2?5:2)*n}for(let o of s)o.tx=ft(this.b.x,0,.5)+(o.id%2?4:-4),o.tz=ft(this.b.z,-52.5,.55),o.tv=4*n}previsao(){if(this.prev&&this.t-this.prevT<.05)return this.prev;let t={...this.b},e=[],n=t.z;for(let s=0;s<150;s++){e.push([t.x,t.y,t.z,s/50]);for(let a=0;a<2;a++)Aa(t,.01);if(t.z<-52.5||Math.abs(t.x)>sm)break}return this.prevT=this.t,this.prev=e}encontro(t,e,n,s=1){let a=this.previsao(),r=t.vmax*s,o=7.2;for(let l=0;l<a.length;l+=2){let[c,u,f,d]=a[l];if(u>e)continue;let h=c-t.x,p=f-t.z,x=Math.max(0,Wt(h,p)-.35),m=x>.01?q((t.vx*h+t.vz*p)/(x+.35),0,r):r,g=(r-m)/o,_=(m+r)/2*g;if((x<=_?(-m+Math.sqrt(m*m+2*o*x))/o:g+(x-_)/r)+n<=d)return{x:c,y:u,z:f,t:d}}return null}disputa(t,e){for(let n of this.J){if(n.eq!==1||n.tonto>0||n.gk)continue;let s=Wt(n.x-this.b.x,n.z-this.b.z);if(s>1.15||(n.tB=(n.tB??.12)-e,n.tB>0))continue;n.tB=.42;let a=this.est==="conduz";if(!a&&this.foco>0&&this.r()<.75)continue;let r=q((t.at.dri-n.at.des)/60,-.5,.5),o=(a?.46:.62)-r*.75+[-.14,0,.07,.13][this.df];if(a){let l=Wt(t.vx,t.vz)||1,c=Wt(n.vx,n.vz)||1,u=Math.abs(t.vx*n.vz-t.vz*n.vx)/(l*c);o-=u*.3*q(c/4),s>.8&&(o-=.12),n.z-t.z>.6&&(o-=.22)}if(n.ac={n:this.r()<.55&&a?"carrinho":"bote",t:0,dur:.95,yaw:Math.atan2(this.b.x-n.x,this.b.z-n.z)},this.r()<o){if(a&&this.r()<.2+(s>.8?.12:0)){this.falta=1;let u=Wt(t.x,t.z- -52.5),f=t.z<-52.5+xy&&Math.abs(t.x)<20.16;t.ac={n:"cai",t:0,dur:2,fica:1},this.e("falta",{j:t.id,por:n.id,pen:f,x:t.x,z:t.z}),this.fim(f?"penalti":u<33?"falta":"faltaLonge",{x:t.x,z:t.z});return}t.tonto=.8,t.ac={n:"tropeca",t:0,dur:.8},this.e("desarme",{j:n.id,de:t.id}),this.dono=null;let c=this.b;c.vx=(this.r()-.5)*5,c.vz=2+this.r()*4,this.est="bola",this.ult=n,this.fim("desarme");return}n.tonto=1.15,n.vx*=.4,n.vz*=.4,a&&this.e("drible",{j:t.id,em:n.id}),this.pontosDrible=(this.pontosDrible||0)+1}}novaDecisao(t){this.est="decide",this.cheg=null,this.foco=Math.min(this.focoMax,Math.max(this.foco,0)+this.focoMax*t),this.e("decide",{j:this.dono})}bate(t,e){let n=this.b,s=this.r,a=e.n==="cabeca",r=e.n==="voleio",o=t.at,l=this.J.reduce((h,p)=>p.eq===1&&!p.gk?h+q(1-(Wt(p.x-t.x,p.z-t.z)-.6)/2.2):h,0),c=q(l*ft(.75,.18,q((o.frz-40)/58)),0,1.2),u=()=>(s()+s()+s()-1.5)*1.15;this.cmd=null;let f=this.parada;this.parada=null,this.solta=!0,this.cheg=null,this.dono=null,this.est="bola",this.tV=0,this.prev=null,this.ult=t,this.toques.push({j:t.id,k:e.k,x:n.x,z:n.z,n:e.n}),n.rede=0,n.bt=0;let d={x:n.x,y:Math.max(.11,n.y),z:n.z};for(let h of this.J)h.alvoB=null,h.barreira&&f==="falta"&&e.k==="chute"&&s()<.8&&(h.ac={n:"salta",t:-.04-.1*s(),dur:.66}),h.eq===1&&(h.reac=ft(.52,.28,this.nd)*[1.35,1.05,.88,.72][this.df]*(.8+.4*s()));if(e.k==="chute"){let h=q(e.forca??.5),p=Wt(d.x-e.x,d.z- -52.5),x=q((o.frc-40)/58),m=a?ft(11,17.5,q((o.cab-40)/58)):ft(19,ft(26,34,x),Math.pow(h,.8))*(r?.94:1);e.cav&&(m=ft(11,14,h));let g=q(p/m,.26,2.2),_=q(((a?o.cab:o.fin)-40)/58),T=ft(.021,.005,_)*(1+h*.55)*(1+c)*(a?1.5:r?1.35:e.primeira?1.15:1)*[.6,1,1.1,1.25][this.df]*(1+Math.max(0,(p-19)/13)**2),M=u()*T*p,S=u()*T*p*.72,y=ft(.055,.125,q((o.cur-40)/58))*p*(1-.45*h)*(a?.15:1),v=q(e.curva||0,-y,y),b={x:e.x+M,y:Math.max(.11+.01,e.y+S),z:-52.5};e.y>.4&&(b.y=Math.max(.2,b.y));let R=q(Vr(v,g,p/g),-140,140),E=Gr(d,b,g,R,!1);n.vx=E.x,n.vy=E.y,n.vz=E.z,n.s=R,d.y+E.y*.2<.11&&E.y<0&&(n.y=.11),n.wy=R;for(let C of this.J)C.imp=!1;this.chute={j:t.id,d:p,V:m,tf:g,t0:this.t,x:d.x,z:d.z,cab:a,vol:r,falta:f,prim:e.primeira,curva:v,alvo:{x:e.x,y:e.y},T:b},this.e("chute",{j:t.id,V:m,d:p,cab:a,vol:r,f:h,par:f}),this.preparaGol(g,f)}else{let h=Wt(d.x-e.x,d.z-e.z),p=q(e.forca??.5),x=e.alta||a,m=q((o.pas-40)/58),g=x?.62+h*ft(.034,.027,p):(.26+h*.05)*ft(1.12,.8,p),_=ft(.03,.006,m)*(1+c*.7)*(x?1.15:1)*(a?1.5:1)*[.5,1,1,1.1][this.df],T={x:e.x+u()*_*h,y:x?e.h??.35:.11,z:e.z+u()*_*h},M=ft(.09,.19,q((o.cur-40)/58))*h,S=q(e.curva||0,-M,M),y=q(Vr(S,g,h/g),-120,120),v=Gr(d,T,g,y,!x);n.vx=v.x,n.vy=v.y,n.vz=v.z,n.s=y,n.wy=y,this.chute=null,this.passe={j:t.id,para:e.para,t0:this.t,tf:g,d:h,alta:x,T};let b=this.linhaNoPasse=Math.min(this.J.filter(C=>C.eq===1).map(C=>C.z).sort((C,L)=>C-L)[1]??-52.5,d.z,0);for(let C of this.J)C.imp=C.eq===0&&C!==t&&C.z<b-.5&&!f&&!this.semImp;this.semImp=!1,this.e("passe",{j:t.id,alta:x,d:h,V:Fi(n),par:f});let R=null,E=1e9;for(let C of this.J){if(C.eq||C===t)continue;let L=this.encontro(C,x?2.35:1.35,0),P=L?L.t:9;e.para===C.id&&(P-=.55),P+=Wt(C.x-T.x,C.z-T.z)*.02,P<E&&(E=P,R=C)}R&&(R.alvoB={alto:x},R.rota=null,this.receb=R.id)}}previa(t,e){let n=this.port;if(!n&&!this.parada)return null;let s=(n||this.heroi||this.J[0]).at,a={x:e.x,y:Math.max(.11,e.y||.11),z:e.z},r=q(t.forca??.5),o,l,c,u=!1;if(t.k==="chute"){let x=Wt(a.x-t.x,a.z- -52.5),m=q((s.frc-40)/58),g=t.cav?ft(11,14,r):ft(19,ft(26,34,m),Math.pow(r,.8));l=q(x/g,.26,2.2);let _=ft(.055,.125,q((s.cur-40)/58))*x*(1-.45*r),T=q(t.curva||0,-_,_);c=q(Vr(T,l,x/l),-140,140),o={x:t.x,y:t.y,z:-52.5}}else{let x=Wt(a.x-t.x,a.z-t.z);u=!t.alta,l=t.alta?.62+x*ft(.034,.027,r):(.26+x*.05)*ft(1.12,.8,r);let m=ft(.09,.19,q((s.cur-40)/58))*x,g=q(t.curva||0,-m,m);c=q(Vr(g,l,x/l),-120,120),o={x:t.x,y:t.alta?t.h??.35:.11,z:t.z}}let f=Gr(a,o,l,c,u),d={...a,vx:f.x,vy:f.y,vz:f.z,s:c},h=[],p=26;u&&(d.y=.11);for(let x=0;x<=p;x++){h.push([d.x,d.y,d.z]);for(let m=0;m<3;m++)Aa(d,l/p/3,!u)}return h}contatos(t){let e=this.b,n=Fi(e);if(!this.cheg){let s=null,a=1e9;for(let r of this.J){if(r.eq||r.tonto>0||this.ult===r&&this.tV<.5||this.chute&&this.tV<.25||this.chute&&e.z<-52.5+1.5)continue;let o=this.contatoDe(r);o&&o.t<a&&(a=o.t,s=[r,o])}if(s&&a<.34){let[r,o]=s;if(r.imp){this.e("impedimento",{j:r.id}),this.fim("impedimento",{j:r.id});return}if(!this.J.some(c=>c.eq===1&&!c.gk&&c.tonto<=0&&this.tocaAntes(c,a))){this.cheg={j:r.id,t:a,y:o.y,k:o.y>1.42?"cabeca":o.y>.5?"voleio":"pe"},this.dono=r.id,this.est="decide",this.chute=null,this.foco=Math.min(this.focoMax,Math.max(0,this.foco)+this.focoMax*.62);for(let c of this.J)c!==r&&(c.alvoB=null);r.alvoB={alto:o.y>1.35},this.e("chega",{j:r.id,k:this.cheg.k})}}}if(this.cheg){let s=this.cheg,a=this.J[s.j];s.t-=t;let r=Wt(a.x-e.x,a.z-e.z),o=s.k;if(this.cmd&&!this.cmd.pre){let l=o==="cabeca"?"cabeca":this.cmd.k==="chute"?o==="voleio"?"voleio":"chute":"passe";this.cmd.n=l,this.cmd.pre=1,this.gesto(a,this.cmd,Math.max(.06,s.t)),l==="cabeca"&&(a.ac.salta=q(e.y-1.65,0,.6))}if(s.t<=0||r<.42&&(o!=="cabeca"||e.y<2.35)){if(this.cmd){let l=this.cmd;a.ac&&(a.ac.t=Math.max(a.ac.t,a.ac.wu)),this.bate(a,l)}else r<1.35&&(e.y<1.55||o!=="cabeca")?(a.alvoB=null,this.cheg=null,this.ult=a,this.est="decide",a.ac={n:e.y>.6?"peito":"domina",t:0,dur:.4},this.toques.push({j:a.id,k:"dominio"}),this.e("dominio",{j:a.id})):(this.cheg=null,this.est="bola",this.dono=null,a.alvoB=null,this.ult=a,this.tV=.4);return}}if(!(this.tV<.07))for(let s of this.J){if(s.eq!==1||s.gk||s.tonto>0||s.jaTocou===this.toques.length)continue;let a=s.ac?.n==="salta"?s.y:0,r=(s.barreira?1.86:1.92)+a+(e.y>1.6&&!s.barreira&&this.tV>.45?.42:0);if(e.y>r)continue;let o=(n>17?.32:.46)+q((s.at.des-50)/50)*.12+(this.chute?.02:.08),l=Wt(s.x-e.x,s.z-e.z);if(!(l>o)){if(s.jaTocou=this.toques.length,this.chute&&n>14){this.e("bloqueio",{j:s.id,x:e.x,y:e.y,z:e.z});let c=(e.x-s.x)/(l||1),u=(this.r()-.5)*1.6;e.vx=(c*.5+Math.sin(u)*.6)*n*.42,e.vz=Math.cos(u)*n*.26,e.vy=1.5+this.r()*3.5,e.s=0,this.ult=s,this.chute=null,this.bloq=1,this.prev=null,this.solto();return}this.e("corte",{j:s.id,x:e.x,z:e.z}),this.ult=s,s.ac={n:e.y>1.5?"cabeca":"domina",t:.1,wu:.1,dur:.5},this.cheg=null,this.dono=null,this.est="bola",e.y>1.2||n>15?(e.vx=e.vx*.2+(this.r()-.5)*6,e.vz=6+this.r()*6,e.vy=3+this.r()*3):(e.vx*=.1,e.vz*=.1,e.vy=0),this.fim("interceptado",{j:s.id});return}}}tocaAntes(t,e){let n=this.previsao();for(let[s,a,r,o]of n){if(o>e)break;if(a<1.9&&Wt(t.x+t.vx*o-s,t.z+t.vz*o-r)<.5)return!0}return!1}contatoDe(t){let e=this.previsao();for(let n=0;n<e.length;n++){let[s,a,r,o]=e[n];if(o>.5)break;if(a>2.4+(t.alt-180)*.01)continue;if(Wt(t.x+t.vx*o-s,t.z+t.vz*o-r)<(t.alvoB?.62:.5))return{t:o,x:s,y:a,z:r}}return null}solto(){this.est="bola",this.dono=null,this.cheg=null,this.passe=null,this.tV=.1;for(let n of this.J)n.alvoB=null,n.imp=!1,n.rota=null;let t=[null,null],e=[9,9];for(let n of this.J){if(n.gk)continue;let s=this.encontro(n,1.6,n.eq?.12:0),a=s?s.t:5+Wt(n.x-this.b.x,n.z-this.b.z)*.1;a<e[n.eq]&&(e[n.eq]=a,t[n.eq]=n)}t[0]&&(t[0].alvoB={alto:!0}),t[1]&&(t[1].reac=.08);for(let n of this.J)n.jaTocou=-1;this.e("rebote",{})}pGol(t){let e=this.b;if(t.voo||this.res)return;if(this.chute&&this.est==="bola"){let c=this.previsao(),u=null;for(let f of c)if(f[2]<=-52.5+.6){u=f;break}u&&u[3]>.45?(t.tx=q(u[0],-3.66,3.66),t.tz=-52.5+.45,t.tv=t.def&&this.t-this.chute.t0<t.def.reac?0:5.6):t.tv=0;return}if(this.parada==="penalti"){t.tx=0,t.tz=-52.5+.15,t.tv=1.2;return}let n=e.x,s=e.z- -52.5,a=Wt(n,s),r=q((a-5)*.13,.35,3.6);this.parada?r=.9:(!this.J.some(u=>u.eq===1&&!u.gk&&u.z<e.z-.5&&am(u.x,u.z,e.x,e.z,0,-52.5)[0]<3.4)&&a<21&&this.dono!=null&&(r=q(a*ft(.26,.42,this.nd),1.2,6.5)),a>34&&(r=q(a*.12,2,6.5)));let o=this.parada==="falta"?-Math.sign(this.barreiraX||0)*.75:0,l=r/a;t.tx=q(n*l,-3.66+.4,3.66-.4)+o,t.tz=-52.5+Math.max(.25,s*l),t.tv=4.6}preparaGol(t,e){let n=this.J.find(r=>r.gk);if(!n)return;let s=q((n.at.gol-42)/54),a=this.chute;if(n.def={reac:e==="penalti"?-.02:(e==="falta"?.13:0)+ft(.31,.17,s)*[1.35,1.14,.98,.84][this.df]*(.85+.3*this.r()),lv:s,ok:!1,feito:!1,k:this.r(),par:e},e==="penalti"){let r=Math.sign(a.T.x||.1),o=q((a.V-17)/14),l=ft(.4,.66,s)+[-.16,-.02,.04,.1][this.df]-o*.1;n.def.pen=this.r()<l?r:this.r()<.22?0:-r}}tempoAte(t){let e=this.previsao();for(let n of e)if(n[2]<=t)return n[3];return 9}goleiroToca(t){let e=this.J.find(o=>o.gk),n=this.b;if(!e)return;if(!this.chute){let o=Fi(n);if(!this.cheg&&e.tonto<=0&&!e.voo&&this.tV>.12&&Wt(e.x-n.x,e.z-n.z)<1&&n.y<2.75&&n.z>-52.5){this.e("segura",{j:e.id}),e.ac={n:"encaixa",t:0,dur:2,fica:1},this.agarra(e),this.fim("goleiro");return}if(this.passe&&!e.voo&&!e.sai){let l=this.encontro(e,2.6,.1+ft(.35,.05,this.nd),.95),c=this.receb!=null?this.J[this.receb]:null;l&&Wt(l.x,l.z- -52.5)<9.5&&(!c||l.t<Wt(c.x-l.x,c.z-l.z)/c.vmax+.25)&&(e.sai=1)}if(e.sai){let l=this.encontro(e,2.6,0);l?(e.tx=l.x,e.tz=l.z,e.tv=7):e.sai=0}return}let s=e.def,a=this.chute;if(!s)return;let r=this.t-a.t0;if(!s.feito&&r>=Math.max(0,s.reac)&&(s.par==="penalti"||this.tempoAte(e.z)<.62+.1*s.lv)){s.feito=!0;let o=ft(.45,.92,s.lv),l={...n,s:n.s*o},c=0,u=Math.min(e.z,n.z-.2);for(;l.z>u&&c<260;)Aa(l,1/120),c++;let f={x:l.x,y:Math.max(.12,l.y),t:c/120};if(s.P=f,s.par==="penalti"&&(f.x=s.pen===0?0:s.pen*(s.pen===Math.sign(a.T.x)?q(Math.abs(a.T.x),1.2,3.1)*ft(.8,1,s.lv):2.5),f.y=s.pen===Math.sign(a.T.x)?ft(.9,a.T.y,.6+.3*s.lv):.8),Math.abs(f.x)>3.66+1.6||f.y>2.44+1.3){e.ac={n:"olha",t:0,dur:1.2},s.P=null;return}let d=f.x-e.x,h=Math.abs(d),p=ft(4.2,6.2,s.lv)*[.84,.94,1.01,1.08][this.df],x=M=>.62+p*Math.max(0,M-.09)+(s.par==="penalti"?.42:0),m=Math.min(ft(2.45,2.95,s.lv)+(s.par==="penalti"?.12:0),x(f.t));s.alc=m,s.V=p;let g=Math.max(0,f.y-1.35)*.9+(f.y<.45?.18:0),_=Wt(h,g),T=Math.min(1,m/Math.max(.01,_));if(h>.55||f.y>1.9){let M=h>.95?1.18:.62,S=Math.max(0,h*T-M)*Math.sign(d);e.ac={n:"mergulho",t:0,dur:1.9,fica:1,lado:Math.sign(d)||1,px:e.x+d*T,py:ft(1.1,f.y,T),pz:e.z,T:Math.max(.16,f.t),am:h,yaw:0},e.voo={x0:e.x,z0:e.z,x1:e.x+S,z1:e.z,t:0,T:Math.max(.2,f.t*1.05)}}else e.ac={n:"firme",t:0,dur:1.4,fica:1,px:f.x,py:f.y,pz:e.z,T:Math.max(.12,f.t),yaw:0}}if(t>=e.z&&n.z<e.z&&!s.ok&&s.P){s.ok=!0;let o=e.ac;if(!o)return;let l=o.n==="firme"?1:q((e.voo?.t??1)/(o.T*.92)),c=ft(e.voo?.x0??e.x,o.px??e.x,l*(2-l)),u=o.n==="firme"?n.y:ft(1.1,o.py,l),f=Wt(n.x-c,(n.y-u)*.85),d=o.n==="firme"?.62:ft(.34,.5,s.lv)*[.85,1,1.05,1.12][this.df],h=Wt(n.x-e.x,0)<.42&&n.y<1.7+(o.n==="mergulho"?-.7:0);if(f<d||h){let p=Fi(n),x=1-f/d;if((o.n==="firme"||x>.62)&&p<ft(19,27,s.lv)&&this.r()<.8)this.e("segura",{j:e.id,x:n.x,y:n.y}),this.agarra(e),this.fim("defesa",{linda:o.n==="mergulho"&&o.am>1.6});else if(x<.16&&!h)this.e("raspa",{j:e.id,x:n.x,y:n.y,z:n.z}),n.vx+=Math.sign(n.x-e.x||1)*(1.5+this.r()*2.5),n.vy+=1+this.r()*1.5,n.vz*=.86,n.s=0,this.prev=null,this.ult=e,this.chute.raspa=1;else{this.e("espalma",{j:e.id,x:n.x,y:n.y,z:n.z,v:p});let m=Math.sign(n.x-e.x||this.r()-.5),g=n.y>1.5&&this.r()<.6;n.vx=m*(3+this.r()*6),n.vy=g?4+this.r()*2:1.2+this.r()*2.5,n.vz=g?-4-this.r()*3:3+this.r()*6,n.s=0,this.ult=e,this.defesas=(this.defesas||0)+1,this.linda=o.am>1.6,this.chute=null,e.def=null,this.prev=null,e.tonto=1.1,this.solto()}}}}agarra(t){let e=this.b;e.vx=e.vy=e.vz=0,e.s=0,this.preso=t.id}gol(){let t=this.chute||{j:this.ult?.eq===0?this.ult.id:null},e=t.j,n=null,s=this.toques;for(let r=s.length-2;r>=0;r--)if(s[r].j!==e&&s[r].k==="passe"){n=s[r].j;break}let a=!!t.d&&(t.d>23||t.vol||Math.abs(t.curva||0)>1.4&&t.d>14||t.trave&&t.d>16);this.festa(e),this.e("gol",{j:e,as:n,golaco:a}),this.fim("gol",{autor:e,assist:n,d:t.d||5,cab:t.cab,vol:t.vol,falta:t.falta,prim:t.prim,trave:t.trave,V:t.V,golaco:a})}festa(t){let e=Math.sign(this.b.x||1),n=t!=null?this.J[t]:null;for(let s of this.J){if(s.alvoB=null,s.rota=null,s.gk||s.eq){s.tx=s.x,s.tz=s.z,s.tv=0;continue}s===n?(s.tx=e*27,s.tz=-52.5+5,s.tv=7):(s.tx=e*24+(s.id%3-1)*1.4,s.tz=-52.5+7+s.id%2*1.6,s.tv=6.2)}this.J.forEach(s=>{s.gk||(s.ac=s.ac?.n==="cai"?s.ac:null)})}fim(t,e={}){this.res||(this.res={r:t,...e,bloq:this.bloq&&!this.receb2?1:0,toques:this.toques.filter(n=>n.k!=="dominio").length,passes:this.toques.filter(n=>n.k==="passe").length,dribles:this.pontosDrible||0,t:this.t},this.cmd=null,this.e("fim",{r:t}))}};function yy(i,t){let e=i.r,n=(h,p)=>h+(p-h)*e(),s=e()<.5?-1:1,a=(h,p,x)=>i.add(0,h*s,p,{...x,rota:x?.rota?.map(m=>({x:m[0]*s,z:m[1]})),vx:(x?.vx||0)*s}),r=(h,p,x)=>i.add(1,h*s,p,{...x,vx:(x?.vx||0)*s}),o=(h=0,p=-52.5+1)=>i.add(1,h,p,{gk:1});i.tipo=t,i.lado=s;let l=h=>-52.5+h,c=i.o.ataque.findIndex(h=>h.heroi),f=i.o.heroiComeca?0:1+Math.floor(e()*.999*Math.min(2,Math.max(1,i.o.ataque.length-1)));if(c>=0&&i.o.ataque.length>1&&c!==f&&!i.o.fixo){let h=i.o.ataque=[...i.o.ataque];[h[c],h[f]]=[h[f],h[c]]}if(i.dono=0,t==="meia"){let h=n(-5,5),p=n(24,31);a(h,l(p),{vz:-2}),a(h+n(5.5,8),l(p-n(6,10)),{rota:[[n(4,7),l(n(9,12))]]}),a(h-n(5.5,8),l(p-n(6,10)),{rota:[[-n(4,7),l(n(8,12))]]}),a(n(-3,3),l(n(14,17)),{}),o(),r(h+n(-1.5,1.5),l(p-n(4,5.5))),r(n(6,9),l(p-n(10,13))),r(-n(6,9),l(p-n(10,13))),r(n(0,3),l(n(12,14))),r(-n(1,4),l(n(13,16)))}else if(t==="ponta"){let h=n(12,21);a(n(14,19),l(h),{vz:-3}),a(n(0,3),l(n(13,17)),{rota:[[n(-1,2.5),l(n(6,8))]]}),a(-n(6,10),l(n(14,18)),{rota:[[-n(3,5),l(n(6,9))]]}),a(n(6,10),l(n(21,26)),{}),o(),r(n(11,14),l(h-n(1.5,3.5))),r(n(1,3),l(n(9,11))),r(-n(2,5),l(n(9,12))),r(n(5,8),l(n(16,19)))}else if(t==="contra"){let h=n(38,46);a(n(-4,4),l(h),{vz:-6}),a(n(6,8.5),l(h-n(6,10)),{vz:-7,rota:[[n(5.5,8),l(n(14,18))]]}),a(-n(6,8.5),l(h-n(4,9)),{vz:-7,rota:[[-n(5,8),l(n(13,18))]]}),o(),r(n(2,4.5),l(h-n(12,15)),{vz:-3}),r(-n(2,5),l(h-n(12,16)),{vz:-3}),r(n(-3,3),l(h+n(2,4)),{vz:-6}),i.nd>.55&&r(n(-2,2),l(h-n(15,18)),{vz:-3})}else if(t==="cara"){let h=n(-6,6),p=n(19,25);a(h,l(p),{vz:-6.5}),a(-Math.sign(h||1)*n(4.5,7),l(p-n(1,4)),{vz:-6,rota:[[-Math.sign(h||1)*n(3,5),l(n(7,9))]]}),o(),r(h+n(1.4,2.4)*(e()<.5?-1:1),l(p+n(1,2.4)),{vz:-6}),r(-Math.sign(h||1)*n(2.5,5),l(p-n(5,8)),{vz:-4})}else if(t==="sobra"){let h=n(-8,8),p=n(14,21);a(h,l(p),{}),a(-n(4,8),l(n(8,12)),{}),a(n(5,9),l(n(9,14)),{}),o(),r(h+n(-2,2),l(p-n(4,6))),r(-n(3,6),l(n(7,9))),r(n(3,6),l(n(7,10)))}else if(t==="lancamento"){let h=n(44,54);a(n(-9,9),l(h),{vz:-1.5}),a(n(4,7),l(n(28,31)),{rota:[[n(2,5),l(n(9,12))]]}),a(-n(4,8),l(n(28,31)),{rota:[[-n(3,6),l(n(10,13))]]}),a(n(-3,3),l(n(37,40)),{}),o(0,-52.5+4),r(n(-4,4),l(h-n(6,8))),r(n(1.5,3.5),l(n(26,27.5))),r(-n(1.5,5),l(n(26,27.5))),r(n(-2,2),l(n(33,36)))}else if(t==="falta"){let h=i.o.onde,p=h?h.x*s:n(-11,11),x=h?q(Wt(h.x,h.z- -52.5),17.5,31):n(18.5,27),m=h?q(h.z- -52.5,8,30):Math.sqrt(Math.max(60,x*x-p*p));i.parada="falta",i.semImp=!1,a(p,l(m),{}),a(n(7,11)*(p>0?-1:1),l(n(11,14)),{}),a(-n(1,4)*(p>0?-1:1),l(n(11,13)),{}),o();let g=x<21?5:x<25?4:3,_=-Math.sign(p||1)*0-p,T=-m,M=Math.sign(p||e()-.5)*2.1,S=M-p,y=-m,v=Wt(S,y),b=p+S/v*9.15,R=m+y/v*9.15,E=-y/v,C=S/v;i.barreiraX=M*s;for(let L=0;L<g;L++){let P=(L-(g-1)/2)*.62,D=r(b+E*P,l(R+C*P),{});D.barreira=1}r(n(4,8)*(p>0?-1:1),l(n(10,12))),r(-n(0,3)*(p>0?-1:1),l(n(9.5,11)))}else t==="penalti"?(i.parada="penalti",a(0,l(11),{}),o(0,-52.5+.1),a(n(5,8),l(18),{}),r(n(1,4),l(18.2)),r(-n(2,6),l(18.3)),a(-n(7,9),l(18.4),{})):t==="escanteio"&&(i.parada="escanteio",i.semImp=!0,a(33.4,l(.4),{}),a(n(1,4),l(n(10,13)),{rota:[[n(1.5,3.5),l(n(5,6.5))]]}),a(-n(1,4),l(n(11,14)),{rota:[[-n(1,3),l(n(6,8.5))]]}),a(n(5,8),l(n(10,13)),{rota:[[n(3.4,5),l(n(5,6.5))]]}),a(n(4,10),l(n(19,22)),{}),o(),r(n(1,3),l(n(5,7))),r(-n(0,3),l(n(6,9))),r(n(3.5,6),l(n(5.5,8))),r(-n(3,6),l(n(8,10))),i.nd>.4&&r(n(0,2),l(n(9,11))));let d=i.J[0];if(i.dono=0,i.b.x=d.x,i.b.z=d.z,i.parada){let h=i.b,p={x:0,z:-52.5},x=(t==="escanteio"?0:p.x)-h.x,m=(t==="escanteio"?-52.5+8:p.z)-h.z,g=Wt(x,m);h.y=.11;let _=d.ref?.pe==="E"?-1:1,T=t==="penalti"?3:2.7;d.x=h.x-x/g*T- -m/g*1.1*_,d.z=h.z-m/g*T-x/g*1.1*_,d.tx=d.x,d.tz=d.z;for(let M of i.J)M.id&&(M.tx=M.x,M.tz=M.z,t!=="escanteio"||(M.rotaD=M.rota),M.rota=null)}if(t==="sobra"){i.dono=null,i.est="bola";let h=i.b,p=e()<.5?-1:1;h.x=d.x+p*n(5,8),h.z=d.z-n(7,10),h.y=n(.8,2);let x=e()<.6,m=n(.75,1),g=Gr(h,{x:d.x+n(-.4,.4),y:x?n(.6,1.05):.11,z:d.z},m,0,!1);h.vx=g.x,h.vy=g.y,h.vz=g.z,d.alvoB={alto:!1},i.tV=0,i.ult={eq:1,id:-1},i.solta=!0;for(let _ of i.J)_.eq&&(_.reac=.35)}}function rm(i){for(let t of i.J)t.rotaD&&(t.rota=t.rotaD,t.rotaD=null)}function om(i,t,e,n,s=0,a=1){if(n.length<2)return null;let r=n[n.length-1],o=i.cheg?{x:i.J[i.cheg.j].x,y:.3,z:i.J[i.cheg.j].z}:i.b,l=Oi(t,{x:o.x,y:o.y,z:o.z},e),c=B=>B*e,u=c(r.x-l.x),f=r.y-l.y,d=Math.hypot(u,f);if(d<.05)return null;let h=0,p=l;for(let B of n)h+=Math.hypot(c(B.x-p.x),B.y-p.y),p=B;let x=Math.max(.06,r.t-n[0].t),m=h/x,g=q((m-1.1)/4.2),_=0;for(let B of n){let U=c(B.x-l.x),V=B.y-l.y,O=(U*f-V*u)/d;Math.abs(O)>Math.abs(_)&&(_=O)}let T=B=>{let U=Oi(t,{x:(o.x+B.x)/2,y:(B.y||0)/2,z:(o.z+B.z)/2},e);return Math.max(1,U.z)*Math.tan(t.f*Math.PI/360)},M=Iu(t,r.x,r.y,e),S=tm(t,r.x,r.y,e),y=null,v=.075;for(let B of i.J){if(B.eq||B.id===i.dono)continue;let U=Oi(t,{x:B.x,y:.1,z:B.z},e),V=Oi(t,{x:B.x,y:1.75,z:B.z},e);if(U.z<1)continue;let O=q((r.y-U.y)/Math.max(.01,V.y-U.y)),X=Math.hypot(c(r.x-(U.x+(V.x-U.x)*O)),r.y-(U.y+(V.y-U.y)*O));X<v&&(v=X,y=B)}let b=Math.hypot(o.x,o.z- -52.5);if(S&&S.y>=-.05&&Math.abs(S.x)<3.66+1.5&&S.y<2.44+1.7&&i.parada!=="escanteio"&&!(y&&v<.045&&b>14)){let B=q(S.y,.13,4),U=_*T({x:S.x,y:B,z:-52.5}),V=s===2&&g<.35&&b<20;return{k:"chute",x:S.x,y:B,curva:U,forca:g,cav:V,d:b,dentro:Math.abs(S.x)<3.66&&S.y<2.44}}let E=M||{x:o.x+u*30,z:o.z-30};S&&S.y>-.05&&(E={x:S.x,z:-52.5+3}),E={x:q(E.x,-33.5,33.5),z:q(E.z,-52.5+.8,30)};let C=Math.hypot(E.x-o.x,E.z-o.z);if(!y&&!i.parada&&!i.cheg&&C<6.8)return{k:"conduz",pts:My(n,t,e,o,E),x:E.x,z:E.z,d:C};let L=null,P=E.x,D=E.z;if(y)L=y.id,P=y.x,D=y.z;else{let B=9;for(let U of i.J){if(U.eq||U.id===i.dono)continue;let V=Math.hypot(U.x-E.x,U.z-E.z);V<B&&(B=V,L=U.id)}}C=Math.hypot(P-o.x,D-o.z);let k=s===2;if(!s){let B=9;for(let V of i.J){if(V.eq!==1||V.gk)continue;let O=P-o.x,X=D-o.z,at=O*O+X*X||1,nt=((V.x-o.x)*O+(V.z-o.z)*X)/at;if(nt<.06||nt>.9)continue;let Et=Math.hypot(V.x-o.x-O*nt,V.z-o.z-X*nt);B=Math.min(B,Et)}let U=Math.abs(_*T({x:P,z:D}));k=i.parada==="escanteio"||C>27||B<.95&&U<1&&C>9}return{k:"passe",x:P,z:D,para:L,alvoJ:!!y,alta:k,forca:g,curva:_*T({x:P,z:D}),d:C,h:i.parada==="escanteio"?1.95:k&&Math.hypot(P,D- -52.5)<13?1.75:.35}}function My(i,t,e,n,s){let a=[],r={x:n.x,z:n.z};for(let o of i){let l=Iu(t,o.x,o.y,e);l&&Math.hypot(l.x-r.x,l.z-r.z)>1.1&&(a.push(l),r=l)}return(!a.length||Math.hypot(a[a.length-1].x-s.x,a[a.length-1].z-s.z)>.5)&&a.push(s),a}function lm(i,t){if(!t)return!1;if(t.k==="chute")return i.chutar(t);if(t.k==="conduz")return i.conduzir(t.pts);let{x:e,z:n}=t,s=t.para!=null?i.J[t.para]:null;if(t.alvoJ&&s&&i.parada!=="escanteio"){let a=t.alta?.62+t.d*.03:.26+t.d*.05,r=s.rota?.[0],o=s.vx,l=s.vz;if(r){let u=Math.hypot(r.x-s.x,r.z-s.z)||1,f=Math.min(s.vmax*.75,u/a);o=(r.x-s.x)/u*f,l=(r.z-s.z)/u*f}let c=Math.min(a,1.5)*.72;e+=o*c,n+=l*c,e=q(e,-33,33),n=Math.max(-52.5+4,n)}return i.passar({...t,x:e,z:n})}var yt=null,Mc,rs,wc,Ti,Sc,pm,Ac,mm,$r={som:.9,mus:.55,voz:1},Wr=null,Ea=null,Lu=i=>440*2**((i-69)/12);function gm(i){if(i&&($r=i),yt){yt.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;yt=new t;let e=yt.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.connect(yt.destination),Mc=yt.createGain(),Mc.connect(e),rs=yt.createGain(),wc=yt.createGain(),rs.connect(Mc),wc.connect(Mc),Uu($r);let n=yt.sampleRate*2;Sc=yt.createBuffer(1,n,yt.sampleRate);let s=Sc.getChannelData(0),a=0;for(let f=0;f<n;f++){let d=Math.random()*2-1;a=.97*a+.03*d,s[f]=d*.5+a*2}Ti=yt.createConvolver();let r=yt.createBuffer(2,yt.sampleRate*2.4,yt.sampleRate);for(let f=0;f<2;f++){let d=r.getChannelData(f);for(let h=0;h<d.length;h++)d[h]=(Math.random()*2-1)*Math.pow(1-h/d.length,2.8)}Ti.buffer=r;let o=yt.createGain();o.gain.value=.5,Ti.connect(o),o.connect(rs);let l=(f,d,h="bandpass")=>{let p=yt.createBufferSource();p.buffer=Sc,p.loop=!0,p.playbackRate.value=.8+Math.random()*.4;let x=yt.createBiquadFilter();x.type=h,x.frequency.value=f,x.Q.value=d;let m=yt.createGain();return m.gain.value=0,p.connect(x),x.connect(m),m.connect(rs),p.start(0,Math.random()*2),{k:x,g:m}};pm=l(500,.7),Ac=l(620,.55),mm=l(1300,1.1);let c=yt.createOscillator(),u=yt.createGain();if(c.frequency.value=.31,u.gain.value=160,c.connect(u),u.connect(Ac.k.frequency),c.start(),Wr){let f=Wr;Wr=null,In(f)}}function Uu(i){$r=i,yt&&(rs.gain.setTargetAtTime(i.som,yt.currentTime,.05),wc.gain.setTargetAtTime(i.mus*.55,yt.currentTime,.1))}var vm=()=>yt?.suspend(),xm=()=>yt?.resume();function se(i,t,e,n,s="sine",a,r){let o=yt.createOscillator(),l=yt.createGain();return o.type=s,o.frequency.setValueAtTime(i,t),a&&o.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+e),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n,t+.004),l.gain.exponentialRampToValueAtTime(4e-4,t+e),o.connect(l),l.connect(r||rs),o.start(t),o.stop(t+e+.05),l}function Ce(i,t,e,n,s,a=1,r="bandpass",o,l=.01){let c=yt.createBufferSource();c.buffer=Sc,c.playbackRate.value=.8+Math.random()*.5;let u=yt.createBiquadFilter();u.type=r,u.Q.value=a,u.frequency.setValueAtTime(n,i),u.frequency.exponentialRampToValueAtTime(s,i+t);let f=yt.createGain();return f.gain.setValueAtTime(0,i),f.gain.linearRampToValueAtTime(e,i+l),f.gain.exponentialRampToValueAtTime(4e-4,i+t),c.connect(u),u.connect(f),f.connect(o||rs),c.start(i,Math.random()),c.stop(i+t+.05),f}var cm={chute(i){let t=yt.currentTime,e=i.f??.5;se(118+e*30,t,.13,.75,"sine",46),Ce(t,.05,.55+e*.35,2100,600,.9),Ce(t+.02,.3,.1+e*.22,900,300,1.2)},passe(){let i=yt.currentTime;se(150,i,.08,.45,"sine",70),Ce(i,.04,.34,1700,600,1)},domina(){let i=yt.currentTime;se(130,i,.07,.3,"sine",80),Ce(i,.04,.16,900,400,1)},cabeca(){let i=yt.currentTime;se(240,i,.07,.5,"triangle",120),Ce(i,.03,.25,1200,500,1)},quica(i){let t=yt.currentTime,e=q((i.f||2)/9)*.4;se(105,t,.07,e,"sine",60),Ce(t,.04,e*.5,800,300,1)},rede(i){let t=yt.currentTime;Ce(t,.42,.75,5200,900,.7,"bandpass",null,.012),Ce(t+.05,.5,.35,2600,500,.9),se(70,t,.12,.4,"sine",40)},trave(){let i=yt.currentTime;for(let[t,e,n]of[[412,.55,.9],[1038,.34,.7],[1770,.2,.45],[2630,.1,.3]])se(t,i,n,e).connect(Ti);Ce(i,.03,.6,3e3,1200,1),Bi(.85)},gol(i){Bi(1.3);let t=yt.currentTime;i.meu&&[523,659,784,1047].forEach((e,n)=>se(e,t+.05+n*.07,.8,.1,"sawtooth").connect(Ti))},defesa(){let i=yt.currentTime;se(140,i,.12,.6,"triangle",66),Ce(i,.09,.5,1300,420,1),Bi(.75)},segura(){let i=yt.currentTime;se(120,i,.1,.5,"triangle",70),Ce(i,.07,.4,900,300,1),Bi(.4)},corte(){let i=yt.currentTime;se(110,i,.12,.55,"square",52),Ce(i,.1,.5,800,200,1),Bi(.35)},falta(){let i=yt.currentTime;Ce(i,.22,.7,700,140,.9),se(84,i,.16,.6,"square",40),Bi(.5)},drible(){let i=yt.currentTime;Ce(i,.26,.3,500,1900,2.4),Bi(.55)},fora(){Bi(.55)},apito(){let i=yt.currentTime;bc(i,.22)},apitoLongo(){let i=yt.currentTime;bc(i,.18),bc(i+.26,.18),bc(i+.52,.75)},foco(){let i=yt.currentTime;se(180,i,.5,.16,"sine",70),Ce(i,.5,.16,2400,260,1.2)},solta(){Ce(yt.currentTime,.22,.2,300,1600,1.6)},pulso(){let i=yt.currentTime;se(58,i,.13,.55,"sine",40),se(52,i+.17,.13,.36,"sine",38)},alvo(){se(1480,yt.currentTime,.035,.05,"triangle")},volta(){let i=yt.currentTime;Ce(i,.7,.4,2600,240,1.6),se(700,i,.6,.12,"sawtooth",120)},toque(){let i=yt.currentTime;se(560,i,.045,.1,"triangle",760)},ok(){let i=yt.currentTime;se(622,i,.1,.13,"triangle"),se(932,i+.055,.18,.13,"triangle")},nao(){se(200,yt.currentTime,.15,.18,"triangle",140)},sobe(){let i=yt.currentTime;[523,659,784,1047].forEach((t,e)=>se(t,i+e*.055,.3,.14,"triangle").connect(Ti))},estrela(i){let t=yt.currentTime,e=[784,988,1319][i.i||0];se(e,t,.6,.18,"triangle").connect(Ti),se(e*2,t+.02,.4,.07,"sine")},moeda(){let i=yt.currentTime;se(1319,i,.07,.1,"square"),se(1760,i+.06,.24,.1,"square")},taca(){let i=yt.currentTime;[392,523,659,784,1047,1319].forEach((t,e)=>se(t,i+e*.09,1.4,.16,"sawtooth").connect(Ti)),Bi(1.2)}},bc=(i,t)=>{for(let e of[2210,2330,2480]){let n=yt.createOscillator(),s=yt.createOscillator(),a=yt.createGain(),r=yt.createGain();n.type="square",n.frequency.value=e,s.frequency.value=38,a.gain.value=70,s.connect(a),a.connect(n.frequency),r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(.075,i+.012),r.gain.setValueAtTime(.075,i+t),r.gain.linearRampToValueAtTime(0,i+t+.04),n.connect(r),r.connect(rs),r.connect(Ti),n.start(i),s.start(i),n.stop(i+t+.1),s.stop(i+t+.1)}};function zt(i,t={}){if(!(!yt||yt.state!=="running"||!cm[i]))try{cm[i](t)}catch{}}var qr=0;function Bi(i){qr=Math.max(qr,i);let t=yt.currentTime;Ce(t,1.6+i,.16+.34*i,700,1100,.8,"bandpass",null,.18),Ce(t+.05,1.4+i,.1+.2*i,1500,900,1.2,"bandpass",null,.25)}function Xr(i,t){if(!yt||yt.state!=="running")return;let e=yt.currentTime;qr=Math.max(0,qr-t*.35);let n=q((i.hype||0)*.7+qr*.7),s=i.abafa?.32:1;if(pm.g.gain.setTargetAtTime(0,e,.2),Ac.g.gain.setTargetAtTime(i.on?(.12+n*.3)*s:0,e,.25),mm.g.gain.setTargetAtTime(i.on?(.03+n*.15)*s*s:0,e,.2),Ac.k.Q.value=i.abafa?1.4:.55,i.on&&(hm-=t)<0){hm=.22727272727272727;let r=um=(um+1)%16,o=(.05+n*.1)*s*(i.porte??1);if([0,3,6,8,11,14].includes(r)&&se(92,e,.18,o*1.5,"sine",52),[4,12].includes(r)&&se(150,e,.1,o,"triangle",90),r%2===1&&Ce(e,.03,o*.35,6200,5200,1.4,"highpass"),n>.35&&[0,2,4,7,8,10,12].includes(r))for(let l=0;l<4;l++)Ce(e+Math.random()*.03,.05,o*.35,1500+Math.random()*900,900,2)}}var hm=0,um=0,by={menu:{bpm:104,esc:[57,60,62,64,67,69,72,74],baixo:[33,0,0,33,0,0,36,0,38,0,0,38,0,0,31,0],ac:[[57,60,64,67],[60,64,67,71],[62,65,69,72],[55,59,62,67]],mel:[-1,-1,4,-1,-1,5,-1,4,-1,-1,2,-1,-1,-1,-1,-1,-1,-1,4,-1,-1,6,-1,5,-1,4,-1,2,-1,-1,-1,-1],v:.6,perc:.9},carreira:{bpm:92,esc:[57,60,62,64,67,69,72,74],baixo:[33,0,0,0,40,0,0,33,36,0,0,0,43,0,0,0],ac:[[57,60,64,67],[60,64,67,71],[53,57,60,64],[55,59,62,65]],mel:[4,-1,-1,-1,-1,-1,5,-1,4,-1,-1,2,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,2,-1,-1,-1,-1,-1,-1,-1,-1,-1],v:.45,perc:.5},vitoria:{bpm:116,esc:[62,64,66,67,69,71,72,74],baixo:[38,0,38,0,45,0,38,0,43,0,43,0,45,0,45,0],ac:[[62,66,69,74],[67,71,74,79],[69,73,76,81],[62,66,69,74]],mel:[0,-1,2,-1,4,-1,-1,4,5,-1,4,-1,2,-1,-1,-1,4,-1,5,-1,7,-1,-1,7,6,-1,5,-1,4,-1,-1,-1],v:.7,perc:1}};function In(i){if(i===Wr&&Ea)return;if(Wr=i,Ea){clearInterval(Ea.i);let o=Ea.g;o.gain.setTargetAtTime(0,yt.currentTime,.35),setTimeout(()=>o.disconnect(),2200),Ea=null}if(!i||!yt)return;let t=by[i],e=yt.createGain();e.gain.value=0,e.gain.setTargetAtTime(1,yt.currentTime,.5),e.connect(wc);let n=60/t.bpm/4,s=0,a=yt.currentTime+.12,r=()=>{if(yt.state==="running")for(a<yt.currentTime-.5&&(a=yt.currentTime+.05);a<yt.currentTime+.32;){let o=s%16,l=Math.floor(s/16)%4,c=t.baixo[o];c&&Sy(Lu(c+(l===1?-2:l===2?5:0)*1),a,n*2.4,.42,e),(o%4===0||o===6||o===14)&&t.ac[l].forEach((h,p)=>Ty(Lu(h),a+p*.004,n*(o%8===0?3.4:1.5),.05*t.v,e));let u=t.mel[s%t.mel.length];u>=0&&(Math.floor(s/64)%2===0||i!=="menu")&&wy(Lu(t.esc[u]+12),a,n*2.6,.13*t.v,e);let f=t.perc;f&&((o===0||o===8)&&dm(a,o?.42*f:.6*f,e),i!=="carreira"&&(o===3||o===6||o===11||o===14)&&dm(a,.3*f,e,95),Ce(a,.035,.05*f*(o%4===2?1.7:1),7800,6200,1,"highpass",e,.002),[0,3,6,10,12].includes(o)&&Ay(a,o%6===0?1:0,.075*f,e),(o===4||o===12)&&Ce(a,.11,.22*f,1900,1200,.7,"bandpass",e,.002),i!=="carreira"&&(o===7||o===15||o===10)&&Ce(a,.05,.1*f,2300,1700,.8,"bandpass",e,.002)),a+=n,s++}};Ea={i:setInterval(r,90),g:e},r()}var Sy=(i,t,e,n,s)=>{let a=yt.createBiquadFilter();a.type="lowpass",a.frequency.value=420,a.connect(s),se(i,t,e,n,"sawtooth",null,a),se(i,t,e,n*.7,"sine",null,s)},Ty=(i,t,e,n,s)=>{let a=yt.createBiquadFilter();a.type="lowpass",a.frequency.value=2400,a.connect(s),se(i,t,e,n,"sawtooth",null,a),se(i*1.005,t,e,n*.8,"square",null,a)},wy=(i,t,e,n,s)=>{se(i,t,e,n,"triangle",null,s).connect(Ti),se(i*2,t,e*.5,n*.18,"sine",null,s),Ce(t,.05,n*.4,i*2,i*2,6,"bandpass",s,.004)},dm=(i,t,e,n=78)=>{se(n*1.8,i,.26,t,"sine",n*.55,e),Ce(i,.03,t*.3,900,300,1,"bandpass",e,.002)},Ay=(i,t,e,n)=>{let s=t?1180:830;se(s,i,.13,e,"triangle",null,n),se(s*1.51,i,.09,e*.5,"square",null,n)},Tc=null,Du=0,Nu=0,fm=()=>{let i=speechSynthesis.getVoices().filter(t=>/^pt/i.test(t.lang));Tc=i.find(t=>/BR/i.test(t.lang)&&/felipe|daniel|antonio|male|google|natural/i.test(t.name))||i.find(t=>/BR/i.test(t.lang))||i[0]||null};if("speechSynthesis"in globalThis)try{fm(),speechSynthesis.onvoiceschanged=fm}catch{}function Fu(i,t=1,e={}){if(!$r.voz||!("speechSynthesis"in globalThis)||!Tc)return!1;let n=performance.now();if(speechSynthesis.speaking){if(t<=Nu)return!1;speechSynthesis.cancel()}else if(t<2&&n-Du<3800)return!1;Nu=t,Du=n;let s=new SpeechSynthesisUtterance(i);return s.voice=Tc,s.lang=Tc.lang,s.rate=e.rate||(t>=3?1.18:1.14),s.pitch=e.pitch||(t>=3?1.22:1.02),s.volume=q($r.voz),s.onend=()=>{Nu=0,Du=performance.now()},speechSynthesis.speak(s),!0}var _m=()=>{try{speechSynthesis.cancel()}catch{}};var ti=(i,t=document)=>t.querySelector(i),ym=i=>(""+i).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),ki=i=>{try{Ra.vibra&&navigator.vibrate?.(i)}catch{}},Ls={meia:"Cria\xE7\xE3o pelo meio",ponta:"Jogada pela ponta",contra:"Contra-ataque",cara:"Cara a cara",falta:"Falta perigosa",penalti:"P\xEAnalti",escanteio:"Escanteio",sobra:"Sobra na entrada",lancamento:"Sa\xEDda longa"},Mm={interceptado:"Cortaram o passe",desarme:"Desarmado",defesa:"O goleiro pegou",goleiro:"Ficou com o goleiro",fora:"Para fora",saiu:"Saiu pela linha",impedimento:"Impedimento",perdeu:"Perdeu a posse",tempo:"Acabou o tempo",escanteio:"Escanteio",falta:"Falta!",faltaLonge:"Falta marcada",penalti:"P\xEAnalti!"},Ra={vibra:!0,narra:!0,altura:0},Ec=class{constructor(t,e){this.app=t,this.cena=e,this.raiz=document.createElement("div"),this.raiz.className="lance",this.raiz.innerHTML='<canvas class="traco"></canvas><header class="placar"></header><p class="meta"></p><div class="aviso" aria-live="polite"></div><div class="dica"></div><footer class="pe"><div class="alt" role="group" aria-label="Altura da bola"><button data-a="0">Auto</button><button data-a="1">Rasteira</button><button data-a="2">Alta</button></div><button class="volta" hidden></button></footer><div class="foco"><i></i></div><button class="pausa" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button><button class="pular" hidden>Pular</button>',t.raiz.append(this.raiz),this.cv=ti(".traco",this.raiz),this.x=this.cv.getContext("2d"),this.alt=0,this.pts=null,this.liga(),this.medida(),this.mostraAlt()}liga(){let t=this.cv,e=s=>{let a=t.getBoundingClientRect();return{px:s.clientX-a.left,py:s.clientY-a.top,x:(s.clientX-a.left)/a.width*2-1,y:1-(s.clientY-a.top)/a.height*2,t:performance.now()/1e3}};t.addEventListener("pointerdown",s=>{let a=this.S;if(!a||this.trava)return;let r=e(s);if(this.fechado){this.pulou=!0;return}if(!a.podeAgir())return;try{t.setPointerCapture(s.pointerId)}catch{}let o=this.naTela(a.cheg?{...a.J[a.cheg.j],y:.4}:a.b),l=Math.hypot(o.px-r.px,o.py-r.py);if(this.pid=s.pointerId,l<Math.max(88,this.w*.2))this.pts=[r],this.tInicio=r.t;else{this.pts=null;let c=this.perto(r);c&&a.pedir(c.id)?(zt("ok"),ki(10),this.diz(`${c.nome} vai para o espa\xE7o`,900)):this.pulsaBola=1}}),t.addEventListener("pointermove",s=>{if(!this.pts||s.pointerId!==this.pid)return;let a=s.getCoalescedEvents?.();for(let r of a?.length?a:[s]){let o=e(r),l=this.pts[this.pts.length-1];Math.hypot(o.px-l.px,o.py-l.py)>2.5&&this.pts.push(o)}});let n=s=>{if(!this.pts||s.pointerId!==this.pid)return;let a=this.pts;if(this.pts=null,this.pv=null,s.type==="pointercancel")return;let r=a[a.length-1],o=a[0];if(Math.hypot(r.px-o.px,r.py-o.py)<18){let c=this.perto(r);c&&this.S.pedir(c.id)&&zt("ok");return}let l=this.le(a);l&&this.S.podeAgir()&&(this.S.parada==="escanteio"&&rm(this.S),lm(this.S,l)&&(this.rastro={pts:a,t:0,g:l},zt("solta"),ki(12),this.feitos=(this.feitos||0)+1))};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),this.raiz.querySelectorAll(".alt button").forEach(s=>s.onclick=()=>{this.alt=+s.dataset.a,zt("toque"),this.mostraAlt()}),ti(".volta",this.raiz).onclick=()=>this.voltar(),ti(".pausa",this.raiz).onclick=()=>{zt("toque"),this.pausa()},ti(".pular",this.raiz).onclick=()=>{this.pulou=!0,zt("toque")}}mostraAlt(){this.raiz.querySelectorAll(".alt button").forEach(t=>t.setAttribute("aria-pressed",+t.dataset.a===this.alt))}le(t){let e=0;for(;e<t.length-2&&Math.hypot(t[e+1].px-t[0].px,t[e+1].py-t[0].py)<8;)e++;let n=t.slice(e);if(n.length<2)return null;let s=n[n.length-1],a=n.length,r=n,o=s.t;for(let l=a-1;l>0;l--)if(Math.hypot(n[l].px-s.px,n[l].py-s.py)>10){o=n[Math.min(a-1,l+1)].t;break}return r=n.map((l,c)=>({...l,t:Math.min(l.t,o)})),om(this.S,this.cena.c,this.asp,r,this.alt)}naTela(t){let e=Oi(this.cena.c,t,this.asp);return{px:(e.x+1)/2*this.w,py:(1-e.y)/2*this.h,z:e.z}}perto(t){let e=null,n=44;for(let s of this.S.J){if(s.eq||s.id===this.S.dono)continue;let a=this.naTela({x:s.x,y:.1,z:s.z}),r=this.naTela({x:s.x,y:1.8,z:s.z}),o=q((t.py-r.py)/Math.max(1,a.py-r.py)),l=Math.hypot(t.px-ft(r.px,a.px,o),t.py-ft(r.py,a.py,o));l<n&&(n=l,e=s)}return e}medida(){let t=this.app.cv.getBoundingClientRect();this.w=t.width,this.h=t.height;let e=Math.min(2,devicePixelRatio||1);this.cv.width=this.w*e,this.cv.height=this.h*e,this.x.setTransform(e,0,0,e,0,0),this.asp=this.w/this.h,this.cena.tamanho(this.w,this.h),this.S&&(this.cena.cq=0)}placar(t){this.p=t;let[e,n]=t.casa?[t.eu,t.ele]:[t.ele,t.eu],[s,a]=t.casa?[t.g[0],t.g[1]]:[t.g[1],t.g[0]];ti(".placar",this.raiz).innerHTML=`<span class="tm">${zr(e,"esc")}<b>${ym(e.s)}</b></span><strong>${s}<em>\u2013</em>${a}</strong><span class="tm"><b>${ym(n.s)}</b>${zr(n,"esc")}</span><i>${t.min}</i>`}diz(t,e=1500,n=""){let s=ti(".aviso",this.raiz);s.textContent=t,s.className="aviso on "+n,clearTimeout(this.ta),this.ta=setTimeout(()=>s.className="aviso "+n,e)}dica(t){let e=ti(".dica",this.raiz);e.dataset.t!==t&&(e.dataset.t=t,t&&(e.innerHTML=t),e.classList.toggle("on",!!t))}async jogar(t){this.o=t,this.voltas=t.voltas??0,this.usou=0,this.falhou=null,this.placar(t.placar),ti(".meta",this.raiz).textContent=t.meta||"",this.raiz.classList.add("on"),this.alt=0,this.mostraAlt();let e;for(;;){if(e=await this.tenta(t),e==="voltar"){this.usou++,this.voltas--;continue}if((e.r==="falta"||e.r==="penalti"||e.r==="escanteio")&&(this.seguidas=(this.seguidas||0)+1)<=2){let n=e;t={...t,lance:{...t.lance,tipo:n.r,semente:t.lance.semente*31+7>>>0,onde:n.r==="falta"?{x:n.x,z:n.z}:null},cont:!0},this.o=t;continue}break}return this.seguidas=0,this.raiz.classList.remove("on"),e.voltas=this.usou,e}async tenta(t){let e=this.S=new _c({...t.lance});return this.trava=!0,this.fechado=!1,this.pulou=!1,this.res=null,this.pts=null,this.rastro=null,this.cena.tGol=null,this.cena.tChute=null,this.cena.festaT=null,this.cena.fx=null,this.cena.festaTipo=t.festa??t.lance.semente%3,this.mostraVolta(),await this.cena.montar(e),this.trava=!1,this.dt0=null,this.app.veu(!1),t.cont?this.diz(Ls[e.tipo],1100,"tit"):this.diz(Ls[e.tipo],1300,"tit"),e.parada&&zt("apito"),this.tutor(),new Promise(n=>{this.fimDo=n,this.fase="jogo",this.app.laco=s=>this.quadro(s)})}mostraVolta(){let t=ti(".volta",this.raiz);t.hidden=!(this.voltas>0),t.innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg>${this.voltas}`,t.setAttribute("aria-label",`Voltar o lance, restam ${this.voltas}`)}voltar(){this.voltas<=0||this.trava||this.fase==="gol"||(zt("volta"),ki([10,40,10]),this.sai("voltar"))}sai(t){if(!this.fimDo)return;let e=this.fimDo;this.fimDo=null,this.app.laco=null,this.trava=!0,e(t)}async pausa(){if(this.trava)return;let t=this.app.laco;if(this.app.laco=null,await this.app.menuPausa(this.o)==="sair"){this.sai({r:"abandono"}),this.raiz.classList.remove("on");return}this.dt0=null,this.app.laco=t}eventos(t){for(let e of t.ev){let n=e.j!=null?t.J[e.j]?.nome:"";switch(e.t){case"passe":zt("passe"),this.hype(.05);break;case"chute":zt(e.cab?"cabeca":"chute",{f:e.f}),ki(18),this.cena.tChute=t.t,this.hype(.35),Ra.narra&&Fu(e.par==="falta"?`${n} bateu!`:e.cab?`${n}, de cabe\xE7a!`:`${n} chutou!`,1);break;case"chega":zt("foco");break;case"dominio":zt("domina");break;case"quica":zt("quica",e);break;case"trave":zt("trave"),ki(40),this.cena.treme=.9,this.hype(.8),this.diz("Na trave!",1e3);break;case"rede":this.cena.est.balanca({x:e.x,y:e.y,z:e.z},new G(e.vx,e.vy,e.vz)),zt("rede");break;case"gol":zt("gol",{meu:1}),ki([30,40,80]),this.cena.treme=1,this.hype(1,1),this.cena.tGol=t.t,this.placar({...this.p,g:[this.p.g[0]+1,this.p.g[1]]}),this.diz(e.golaco?"GOLA\xC7O!":"GOL!",2600,"gol"),this.app.confete?.(this.p.eu.c),Ra.narra&&Fu(e.golaco?`Que gola\xE7o de ${n}!`:`Gol! Gol de ${n}!`,3);break;case"espalma":zt("defesa"),this.hype(.5),this.diz("O goleiro espalmou!",900),ki(20);break;case"raspa":zt("defesa");break;case"segura":zt("segura"),this.hype(-.2);break;case"corte":zt("corte"),this.hype(-.2);break;case"bloqueio":zt("corte"),this.diz("Bloqueado!",800);break;case"drible":zt("drible"),this.hype(.3),this.diz("Passou!",700),ki(14);break;case"desarme":zt("corte"),this.hype(-.3);break;case"falta":zt("falta"),zt("apito"),ki(50);break;case"impedimento":zt("apito");break;case"conduz":zt("passe");break}}t.ev.length=0}hype(t,e){let n=this.cena.est.hype;n.value=q(e?t:n.value+t,.05,1)}quadro(t){let e=this.S,n=this.cena;this.tq=(this.tq||0)+t;let s=n.est.hype;if(s.value=ft(s.value,.3,1-Math.exp(-t*.25)),Xr({on:!0,hype:s.value,abafa:this.fase==="jogo"&&e.est==="decide"&&!e.parada},t),this.fase==="jogo"){let a=e.podeAgir()&&e.est==="decide";if(n.fixa=!!this.pts,n.quadro(t,e,!0,a||e.est==="conduz"),this.eventos(e),n.I.vin=ft(n.I.vin,a&&!e.parada?.62:.3,1-Math.exp(-t*6)),n.I.sat=ft(n.I.sat,a&&!e.parada?.86:1,1-Math.exp(-t*6)),this.desenha(t,a),a&&!e.parada&&e.foco<2.2&&(this.pul=(this.pul||0)-t,this.pul<0&&(zt("pulso"),this.pul=e.foco<1?.45:.75)),e.res)if(e.res.r==="gol")e.tFim>.95&&(this.fase="gol",this.tf=0,n.modo="festa",n.fx=null,this.fechado=!0,ti(".pular",this.raiz).hidden=!1,this.x.clearRect(0,0,this.w,this.h),this.raiz.classList.add("cine"));else{if(!this.avisou){this.avisou=!0;let o=e.res.r==="interceptado"&&e.res.bloq?"A zaga travou":Mm[e.res.r]||"";this.diz(e.res.linda?"Que defesa!":o,1500,["falta","penalti","escanteio"].includes(e.res.r)?"bom":"ruim"),e.res.r==="fora"&&zt("fora")}let r=["falta","penalti","escanteio"].includes(e.res.r);if(e.tFim>(r?1.35:1.9)){if(this.avisou=!1,!r&&this.voltas>0&&!this.espVolta){this.espVolta=!0,this.fase="parado",this.perguntaVolta();return}this.sai(e.res)}}}else if(this.fase==="gol"){this.tf+=t,n.comemora(t,e),this.eventos(e),n.I.vin=.34,n.I.sat=1;let a=[4.4,4.3,3.4,3.9][n.festaTipo]??3.8;(this.pulou||this.tf>a)&&(this.pulou||!n.iniciaReplay()?this.fecha():(this.fase="replay",this.rn=0,n.rp.cam=0,this.diz("Reprise",900,"rep")),this.pulou=!1)}else if(this.fase==="replay"){let a=n.replay(t);if(this.pulou||a)if(!this.pulou&&this.rn++<1){let r=n.iniciaReplay(2.2);n.rp.cam=1}else this.fecha()}else this.fase==="parado"&&n.desenha(t)}fecha(){let t=this.cena;t.modo="jogo",t.I.foco=0,this.raiz.classList.remove("cine"),ti(".pular",this.raiz).hidden=!0,this.fechado=!1,t.est.hype.value=.4,this.sai(this.S.res)}async perguntaVolta(){let t=await this.app.pergunta({tit:Mm[this.S.res.r],txt:`Voc\xEA tem ${this.voltas} ${this.voltas===1?"volta":"voltas"} para refazer lances nesta partida.`,sim:"Voltar o lance",nao:"Seguir o jogo"});this.espVolta=!1,t?this.voltar2():this.sai(this.S.res)}voltar2(){zt("volta"),this.sai("voltar")}desenha(t,e){let n=this.x,s=this.S,a=this.w,r=this.h;n.clearRect(0,0,a,r);let o=ti(".foco",this.raiz);if(o.classList.toggle("on",e&&!s.parada),e&&!s.parada){let l=q(s.foco/s.focoMax);o.firstChild.style.transform=`scaleX(${l})`,o.classList.toggle("fim",l<.28)}if(this.raiz.classList.toggle("dec",!!e),e){let l=s.cheg?{x:s.J[s.cheg.j].x,y:.4,z:s.J[s.cheg.j].z}:s.b,c=this.naTela(l),u=this.tq*1.4%1;n.strokeStyle=`rgba(215,255,62,${.75*(1-u)})`,n.lineWidth=2.5,n.beginPath(),n.arc(c.px,c.py,14+u*22,0,7),n.stroke(),this.pulsaBola>0&&(this.pulsaBola-=t*1.4,n.strokeStyle=`rgba(255,255,255,${this.pulsaBola})`,n.lineWidth=4,n.beginPath(),n.arc(c.px,c.py,20+(1-this.pulsaBola)*46,0,7),n.stroke());for(let f of s.J){if(f.eq||f.id===s.dono)continue;let d=this.naTela({x:f.x,y:2.25,z:f.z});if(d.px<-20||d.px>a+20||d.z<0){s.parada!=="penalti"&&d.z>0&&this.seta(n,f,d);continue}let h=s.impedido(f);n.font="600 11px Archivo",n.textAlign="center",n.textBaseline="alphabetic",n.lineWidth=3,n.strokeStyle="rgba(6,10,18,.7)",n.fillStyle=h?"#ffb199":f.heroi?"#d7ff3e":"#fff";let p=h?"impedido":f.nome;n.strokeText(p,d.px,d.py-(f.heroi?15:2)),n.fillText(p,d.px,d.py-(f.heroi?15:2))}}if(this.pts&&this.pts.length>1&&e){let l=this.le(this.pts);if(this.linha(n,this.pts,1,l),l){this.previa(n,l),this.rotulo(n,l);let c=l.k+(l.para??"")+(l.dentro??"");c!==this.uch&&(this.uch=c,zt("alvo"))}}if(this.rastro){let l=this.rastro;l.t+=t,l.t>.45?this.rastro=null:this.linha(n,l.pts,1-l.t/.45,l.g)}}seta(t,e,n){let s=n.px<0?-1:1,a=s<0?16:this.w-16,r=q(n.py+30,120,this.h-160);t.fillStyle=e.heroi?"#d7ff3e":"rgba(255,255,255,.85)",t.beginPath(),t.moveTo(a+s*7,r),t.lineTo(a-s*5,r-7),t.lineTo(a-s*5,r+7),t.fill()}linha(t,e,n,s){let a=s?.k==="chute"?s.dentro?"215,255,62":"255,122,77":s?.k==="conduz"?"120,220,255":"255,255,255";t.save(),t.lineCap=t.lineJoin="round";let r=e.map(l=>[l.px,l.py]),o=()=>{t.beginPath(),t.moveTo(r[0][0],r[0][1]);for(let l=1;l<r.length-1;l++)t.quadraticCurveTo(r[l][0],r[l][1],(r[l][0]+r[l+1][0])/2,(r[l][1]+r[l+1][1])/2);t.lineTo(r[r.length-1][0],r[r.length-1][1])};o(),t.strokeStyle=`rgba(6,10,18,${.35*n})`,t.lineWidth=11,t.stroke(),o(),t.strokeStyle=`rgba(${a},${.95*n})`,t.lineWidth=5.5,t.stroke(),t.restore()}previa(t,e){let n=this.S,s=n.cheg?{x:n.J[n.cheg.j].x,y:Math.max(.11,n.cheg.y||.11),z:n.J[n.cheg.j].z}:n.b;if(e.k==="conduz")return;let a=n.previa(e,s);if(!a)return;let r=a.map(o=>this.naTela({x:o[0],y:o[1],z:o[2]})).filter(o=>o.z>.5);if(t.save(),t.setLineDash([2,9]),t.lineCap="round",t.lineWidth=3.5,t.strokeStyle="rgba(255,255,255,.85)",t.beginPath(),r.forEach((o,l)=>l?t.lineTo(o.px,o.py):t.moveTo(o.px,o.py)),t.stroke(),t.setLineDash([]),e.k==="chute"){let o=this.naTela({x:e.x,y:e.y,z:-52.5}),l=e.dentro?"#d7ff3e":"#ff7a4d";t.strokeStyle=l,t.lineWidth=2.5,t.beginPath(),t.arc(o.px,o.py,10,0,7),t.stroke(),t.beginPath();for(let[c,u]of[[1,0],[-1,0],[0,1],[0,-1]])t.moveTo(o.px+c*6,o.py+u*6),t.lineTo(o.px+c*15,o.py+u*15);t.stroke()}else{let o=e.para!=null?n.J[e.para]:null;if(o){let l=this.naTela({x:o.x,y:.02,z:o.z});t.strokeStyle="#d7ff3e",t.lineWidth=3,t.beginPath(),t.ellipse(l.px,l.py,20,9,0,0,7),t.stroke()}if(!e.alvoJ){let l=this.naTela({x:e.x,y:.02,z:e.z});t.strokeStyle="rgba(255,255,255,.9)",t.lineWidth=2,t.beginPath(),t.ellipse(l.px,l.py,13,6,0,0,7),t.stroke()}}t.restore()}rotulo(t,e){let n=this.pts[this.pts.length-1],s=this.S,a,r="",o="#fff";if(e.k==="chute")a=e.cav?"Cavadinha":"Chute",r=e.forca>.66?"bomba":e.forca>.3?"firme":"colocado",Math.abs(e.curva)>.7&&(r+=" \xB7 efeito"),e.dentro||(r="para fora"),o=e.dentro?"#d7ff3e":"#ff9a78";else if(e.k==="conduz")a="Drible",o="#8fe0ff";else{let h=e.para!=null?s.J[e.para]:null;a=e.alvoJ&&h?h.nome:"No espa\xE7o",r=e.alta?s.parada==="escanteio"?"cruzamento":"bola alta":"rasteira",h&&s.impedido(h)&&!s.parada&&(r="impedido",o="#ff9a78")}t.save(),t.font="700 15px Archivo";let l=t.measureText(a).width;t.font="500 13px Archivo";let c=r?t.measureText(r).width+8:0,u=l+c+24,f=q(n.px,u/2+8,this.w-u/2-8),d=Math.max(96,n.py-58);t.fillStyle="rgba(8,12,22,.86)",t.beginPath(),t.roundRect(f-u/2,d-15,u,30,9),t.fill(),t.textBaseline="middle",t.textAlign="left",t.fillStyle=o,t.font="700 15px Archivo",t.fillText(a,f-u/2+12,d+1),t.fillStyle="rgba(255,255,255,.78)",t.font="500 13px Archivo",r&&t.fillText(r,f-u/2+12+l+8,d+1),t.restore()}tutor(){let t=this.o.tutor,e=this.app.dicas,n="";t?n=t:this.S.parada==="falta"&&!e.falta?(e.falta=1,n="<b>Falta.</b> Trace por cima ou por fora da barreira. Devagar a bola faz mais curva."):this.S.parada==="penalti"&&!e.pen?(e.pen=1,n="<b>P\xEAnalti.</b> Trace at\xE9 o canto. Tra\xE7o r\xE1pido \xE9 mais forte e menos preciso."):this.S.parada==="escanteio"&&!e.esc?(e.esc=1,n="<b>Escanteio.</b> Trace at\xE9 um companheiro e finalize de cabe\xE7a antes de a bola chegar."):e.passe?!e.dri&&this.feitos>4?(e.dri=1,n="<b>Tra\xE7o curto \xE9 drible.</b> Toque num companheiro para ele correr ao espa\xE7o."):!e.prim&&this.feitos>7&&(e.prim=1,n="<b>De primeira.</b> Trace enquanto a bola ainda est\xE1 chegando."):(e.passe=1,n="<b>Trace a partir da bola.</b> At\xE9 um companheiro \xE9 passe. At\xE9 o gol \xE9 chute."),this.dica(n),n&&(clearTimeout(this.td),this.td=setTimeout(()=>this.dica(""),6500),this.app.salvaDicas?.())}descartar(){this.raiz.remove()}};var Rc=class extends Fn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new On;t.deleteAttribute("uv");let e=new Te({side:en}),n=new Te,s=new yr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new Ut(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new Kn(t,n,6),o=new ln;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let l=new Ut(t,Ca(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ut(t,Ca(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ut(t,Ca(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Ut(t,Ca(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Ut(t,Ca(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new Ut(t,Ca(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ca(i){return new ys({color:0,emissive:16777215,emissiveIntensity:i})}var Cc=class{constructor(t,e){this.R=t,this.q=e;let n=this.s=new Fn,s=new es(t);n.environment=s.fromScene(new Rc,.04).texture,s.dispose(),n.environmentIntensity=.42,this.cam=new on(26,1,.1,60);let a=new Zi("#fff2df",2.5);a.position.set(2.4,4.2,3.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-2,right:2,top:2.6,bottom:-1,far:12}),a.shadow.bias=-4e-4,a.shadow.normalBias=.02,this.con=new Zi("#9fc4ff",1.6),this.con.position.set(-3,2.6,-2.8),n.add(a,this.con,new Ms("#c8d6ea","#2a3038",.55)),this.fu=new Ut(new ke(2,2),new cn({depthWrite:!1,depthTest:!1,uniforms:{a:{value:new Lt("#0b1017")},b:{value:new Lt("#1b2a3c")},as:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 a,b;uniform float as;void main(){vec2 p=(u-vec2(.5,.66))*vec2(as,1.);float d=length(p);vec3 c=mix(b,a,smoothstep(.02,.62,d));float l=step(.5,fract((u.x*as+u.y*.42)*7.))*.035*(1.-smoothstep(.1,.7,d));c+=b*l*3.;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})),this.fu.frustumCulled=!1,this.fu.renderOrder=-5,n.add(this.fu);let r=new Ut(new xs(3,40),new gr({opacity:.42}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,n.add(r),this.t=0,this.giro=0,this.vg=0,this.modo="corpo"}cor(t){this.fu.material.uniforms.b.value.set(t);let e={};this.fu.material.uniforms.b.value.getHSL(e),this.fu.material.uniforms.b.value.setHSL(e.h,Math.min(e.s,.62),q(e.l,.1,.26))}async mostra(t){let e=JSON.stringify([t.dna,t.kit?.n,t.num,t.nome,t.idade,t.gol,t.chuteira]);if(this.k===e)return;this.k=e;let n=this.ver=(this.ver||0)+1,s=await wa.criar({dna:t.dna,idade:t.idade||20,kit:t.kit,num:t.num,nome:t.nome,goleiro:t.gol,chuteira:t.chuteira??hn(t.nome||"a")%8,niveis:[0],tamPele:1024,tamKit:1024,sombra:!0,recebe:!0,expr:!0});if(n!==this.ver){s.descartar();return}this.j&&(this.s.remove(this.j.grupo),this.j.descartar()),this.j=s,this.a=new Sa(s),this.s.add(s.grupo);for(let a=0;a<40;a++)this.a.passo(1/60,this.e());t.kit&&this.cor(t.kit.c[0])}e(){return{x:0,y:0,z:0,yaw:this.giro,vx:0,vz:0,sorri:this.modo==="rosto"?.25:.1,olha:null,ergue:.46,acao:this.ac&&this.ac.t<this.ac.dur?this.ac:null}}vibra(){this.ac={pose:"bracos",t:0,dur:1.6,ent:.25}}quadro(t,e,n){this.t+=t,ss.value.x=this.t,kr.value=.16;let s=this.cam,a=e/n;s.aspect=a,this.fu.material.uniforms.as.value=a;let r=this.modo==="rosto",o=r?a<1?2:1.8:a<1?5.9:5.2,l=r?a<1?1.4:1.62:a<1?.6:.86;this.cd=this.cd===void 0?o:this.cd+(o-this.cd)*Math.min(1,t*5),this.cy=this.cy===void 0?l:this.cy+(l-this.cy)*Math.min(1,t*5);let c=a>1.2?this.lado??0:0;s.position.set(c,this.cy+(r?.03:.42),this.cd),s.lookAt(c,this.cy,0),s.updateProjectionMatrix(),this.seg||(this.giro+=this.vg*t,this.vg*=Math.exp(-t*3),this.giro+=(Math.sin(this.t*.35)*.22-this.giro)*Math.min(1,t*.7)),this.ac&&(this.ac.t+=t),this.a&&this.a.passo(t,this.e());let u=this.R;u.setRenderTarget(null),u.toneMapping=br,u.toneMappingExposure=1.02,u.render(this.s,s)}arrasta(t){let e=0;t.addEventListener("pointerdown",s=>{this.seg=!0,e=s.clientX,t.setPointerCapture?.(s.pointerId)}),t.addEventListener("pointermove",s=>{if(!this.seg)return;let a=(s.clientX-e)*.012;e=s.clientX,this.giro+=a,this.vg=a*30});let n=()=>this.seg=!1;t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}};var Hc={};p0(Hc,{ajustes:()=>Vc,casa:()=>t0,clube:()=>i0,desafios:()=>tM,fimCarreira:()=>jy,fimTemporada:()=>Zy,historia:()=>qy,jogador:()=>n0,mercado:()=>Qy,nova:()=>jm,pos:()=>Ky,pre:()=>$y,rapido:()=>Gc,tabela:()=>e0,titulo:()=>nd,treina:()=>r0,treino:()=>a0});var Ry={br:["Caio,Igor,Wesley,Matheus,Kau\xE3,Luan,Davi,Ruan,Breno,Yago,Thiago,Victor,Jo\xE3o Pedro,Gustavo,Renan,Pablo,Vin\xEDcius,Rodrigo,Felipe,Everton,Murilo,\xCDtalo,Kaique,Alan,Leandro,Samuel,Enzo,Ot\xE1vio,Rafael,Danilo,Wendel,Bruno,Marcos,Emerson,Hugo,Nathan,Lucas,Arthur,Ryan,Erick","Silva,Santos,Oliveira,Souza,Lima,Pereira,Ferreira,Costa,Rodrigues,Almeida,Nascimento,Alves,Carvalho,Ara\xFAjo,Ribeiro,Barbosa,Rocha,Dias,Moreira,Cardoso,Teixeira,Correia,Cavalcanti,Batista,Freitas,Vieira,Monteiro,Mendes,Barros,Nunes,Moura,Ramos,Campos,Azevedo,Pinheiro,Brand\xE3o,Siqueira,Tavares,Bezerra,Fontes"],es:["Mateo,Santiago,Lautaro,Facundo,Nicol\xE1s,Thiago,Bruno,Joaqu\xEDn,Agust\xEDn,Tom\xE1s,Franco,Gonzalo,Iv\xE1n,Emiliano,Rodrigo,Sebasti\xE1n,Mat\xEDas,Ramiro,Lucas,Juan,Diego,\xC1lvaro,Pablo,Sergio,Hugo,Adri\xE1n,Marcos,\xC1ngel,Kevin,Brian","Gonz\xE1lez,Rodr\xEDguez,Fern\xE1ndez,L\xF3pez,Mart\xEDnez,Sosa,Romero,D\xEDaz,\xC1lvarez,Ben\xEDtez,Acosta,Medina,Herrera,Su\xE1rez,Aguirre,Gim\xE9nez,Guti\xE9rrez,Pereyra,Rojas,Molina,Castro,Ortiz,Silva,N\xFA\xF1ez,Luna,Cabrera,R\xEDos,Morales,Godoy,Peralta,Vera,Quiroga,Navarro,Ibarra,Vargas,Paredes"],pt:["Tiago,Jo\xE3o,Diogo,R\xFAben,Gon\xE7alo,Francisco,Tom\xE1s,Afonso,Rodrigo,Pedro,Nuno,Miguel,Andr\xE9,Bernardo,Duarte,Martim,Rafael,Vasco,Sim\xE3o,H\xE9lder","Silva,Santos,Ferreira,Pereira,Costa,Martins,Sousa,Fernandes,Gomes,Lopes,Marques,Almeida,Pinto,Teixeira,Moreira,Neves,Matos,Fonseca,Coelho,Rocha,Esteves,Leit\xE3o,Vaz,Carri\xE7o"],en:["Jack,Harry,Oliver,George,Charlie,Alfie,Mason,Callum,Reece,Jude,Tyler,Liam,Connor,Lewis,Ethan,Noah,Kieran,Jamie,Ben,Aaron,Marcus,Jordan,Declan,Cole,Dylan,Isaac","Smith,Jones,Taylor,Brown,Williams,Wilson,Johnson,Davies,Walker,Wright,Thompson,Evans,White,Hughes,Edwards,Green,Hall,Wood,Harris,Clarke,Turner,Cooper,Ward,Morris,Baker,Palmer,Bennett,Foster,Reid,Marsh"],fr:["Lucas,Hugo,Th\xE9o,Enzo,Mathis,Nathan,Adrien,Kylian,Yanis,Ibrahim,Moussa,K\xE9vin,Antoine,Maxence,Bradley,Warren,Rayan,Axel,Lo\xEFc,Amadou,Jules,D\xE9sir\xE9","Martin,Bernard,Dubois,Thomas,Robert,Petit,Durand,Leroy,Moreau,Simon,Laurent,Michel,Garcia,Traor\xE9,Diallo,Kon\xE9,Camara,Diarra,Fofana,Mendy,Bamba,Lacroix,Girard,Fontaine,Chevalier,Barbier"],de:["Lukas,Jonas,Leon,Finn,Paul,Felix,Maximilian,Niklas,Tim,Julian,Moritz,Florian,Jan,Tom,Nico,Marvin,Kai,Robin,Dennis,Emre","M\xFCller,Schmidt,Schneider,Fischer,Weber,Wagner,Becker,Schulz,Hoffmann,Koch,Richter,Klein,Wolf,Neumann,Schwarz,Braun,Kr\xFCger,Hartmann,Lange,Werner,Krause,Lehmann,Kaiser,Vogt"],it:["Lorenzo,Matteo,Alessandro,Federico,Davide,Nicol\xF2,Riccardo,Simone,Andrea,Marco,Luca,Tommaso,Gabriele,Giacomo,Samuele,Filippo,Edoardo,Pietro","Rossi,Russo,Ferrari,Esposito,Bianchi,Romano,Colombo,Ricci,Marino,Greco,Bruno,Gallo,Conti,De Luca,Mancini,Costa,Giordano,Rizzo,Lombardi,Moretti,Barbieri,Fontana,Santoro,Mariani"],ar:["Mohammed,Abdullah,Salem,Fahad,Khalid,Yasser,Omar,Hassan,Ali,Nawaf,Saud,Turki,Youssef,Karim,Ayoub,Achraf,Bilal,Hamza","Al-Dawsari,Al-Shehri,Al-Ghamdi,Al-Qahtani,Al-Harbi,Al-Otaibi,Al-Zahrani,Al-Faraj,Benali,Haddad,Mansouri,Amrani,Ziani,Saidi,Bouzid,Tahiri,Khalil,Nasser"],af:["Emmanuel,Samuel,Ibrahim,Moses,Victor,Kelechi,Chidera,Kwame,Kofi,Sadio,Cheikh,Mamadou,Ousmane,Wilfried,Serge,Franck,Joel,Abdoulaye","Okafor,Adeyemi,Mensah,Boateng,Diop,Ndiaye,Traor\xE9,Kon\xE9,Osei,Balogun,Eze,Tour\xE9,Keita,Sarr,Mbemba,Onana,Kouassi,Owusu,Sow,Ciss\xE9"],ln:["Daan,Sem,Lars,Milan,Jesper,Emil,Oskar,Viktor,Mikkel,Erik,Jakob,Nils,Filip,Luka,Marko,Ivan,Dejan,Tom\xE1\u0161,Jan,Piotr","de Jong,Jansen,Visser,Bakker,Hansen,Nielsen,Larsen,Johansson,Lindberg,Berg,Kova\u010D,Petrovi\u0107,Horvat,Nov\xE1k,Kowalski,Nowak,Mari\u0107,Babi\u0107,Svensson,Andersen"],as:["Takumi,Ren,Haruto,Yuki,Kaoru,Daichi,Sota,Min-jae,Ji-sung,Seung-ho,Woo-young,Jun-ho,Tae-yang,Hiroki,Shun","Tanaka,Suzuki,Sato,Yamada,Ito,Nakamura,Kobayashi,Kato,Kim,Lee,Park,Choi,Jung,Hwang,Cho,Mori,Endo"]},Ou={BRA:"br",POR:"pt",ANG:"pt",CPV:"pt",ENG:"en",USA:"en",CAN:"en",SCO:"en",WAL:"en",IRL:"en",AUS:"en",NIR:"en",FRA:"fr",BEL:"fr",GER:"de",AUT:"de",SUI:"de",ITA:"it",KSA:"ar",EGY:"ar",MAR:"ar",ALG:"ar",TUN:"ar",QAT:"ar",IRN:"ar",NGA:"af",GHA:"af",CIV:"af",SEN:"af",CMR:"af",MLI:"af",COD:"af",RSA:"af",JPN:"as",KOR:"as",CHN:"as",NED:"ln",DEN:"ln",SWE:"ln",NOR:"ln",POL:"ln",CZE:"ln",CRO:"ln",SRB:"ln",UKR:"ln",TUR:"ar",GRE:"it"};function bm(i,t){let[e,n]=Ry[Ou[i]||"es"],s=t.de(e.split(",")),a=t.de(n.split(","));return(Ou[i]==="br"||Ou[i]==="pt")&&t()<.42?[s+" "+a,(t()<.6,s)]:[s+" "+a,a]}var os={BRA:"Brasil",ARG:"Argentina",FRA:"Fran\xE7a",ENG:"Inglaterra",ESP:"Espanha",POR:"Portugal",GER:"Alemanha",ITA:"It\xE1lia",NED:"Holanda",BEL:"B\xE9lgica",CRO:"Cro\xE1cia",URU:"Uruguai",COL:"Col\xF4mbia",MAR:"Marrocos",SEN:"Senegal",JPN:"Jap\xE3o",KOR:"Coreia do Sul",USA:"Estados Unidos",MEX:"M\xE9xico",SUI:"Su\xED\xE7a",DEN:"Dinamarca",SWE:"Su\xE9cia",NOR:"Noruega",POL:"Pol\xF4nia",AUT:"\xC1ustria",TUR:"Turquia",UKR:"Ucr\xE2nia",SRB:"S\xE9rvia",NGA:"Nig\xE9ria",GHA:"Gana",CIV:"Costa do Marfim",ALG:"Arg\xE9lia",EGY:"Egito",CMR:"Camar\xF5es",ECU:"Equador",PAR:"Paraguai",CHI:"Chile",PER:"Peru",VEN:"Venezuela",BOL:"Bol\xEDvia",AUS:"Austr\xE1lia",CAN:"Canad\xE1",SCO:"Esc\xF3cia",WAL:"Pa\xEDs de Gales",CZE:"Tch\xE9quia",GRE:"Gr\xE9cia",KSA:"Ar\xE1bia Saudita",TUN:"Tun\xEDsia",COD:"RD Congo",MLI:"Mali",RSA:"\xC1frica do Sul",IRL:"Irlanda"};var Pa=2027,zu=["GOL","LD","ZAG","ZAG","LE","VOL","MC","MEI","PD","PE","ATA"],ei={GOL:0,LD:1,LE:1,ZAG:1,VOL:2,MC:2,MEI:2,PD:3,PE:3,ATA:3},Bu={GOL:"Goleiro",LD:"Lateral direito",LE:"Lateral esquerdo",ZAG:"Zagueiro",VOL:"Volante",MC:"Meio-campista",MEI:"Meia",PD:"Ponta direita",PE:"Ponta esquerda",ATA:"Atacante"},Cy={BRA2:63,SUL:69,ENG1:74,ESP1:74,GER1:74,FRA1:73,POR1:70};var Py={BRA1:"BRA",BRA2:"BRA",ENG1:"ENG",ESP1:"ESP",ITA1:"ITA",GER1:"GER",FRA1:"FRA",POR1:"POR",ARG1:"ARG",SAU1:"KSA",USA1:"USA"},Iy={PEN:"URU",NAC:"URU",OLI:"PAR",CCP:"PAR",LIB:"PAR",UCH:"CHI",LDU:"ECU",IDV:"ECU",BSC:"ECU",BOL:"BOL",STR:"BOL",UNI:"PER",ALI:"PER",AJA:"NED",PSV:"NED",FEY:"NED",CLB:"BEL",GAL:"TUR",FEN:"TUR",BES:"TUR",TRA:"TUR",CEL:"SCO",AEK:"GRE",OLY:"GRE",SAL:"AUT",KOB:"DEN",SLP:"CZE",DZG:"CRO",EST:"SRB",SHK:"UKR",YBO:"SUI"},Ia=class{constructor(t,e=7){this.D=t,this.sem=e,this.ano=Pa,this.id=0,this.el=new Map,this.ligaDe={},this.ligas={};for(let s of t.ligas){this.ligas[s.id]={...s,clubes:[...s.clubes]};for(let a of s.clubes)this.ligaDe[a]=s.id}let n=ie(e);for(let s of t.ligas)for(let a of s.clubes){let r=(t.j[a]||[]).map((c,u)=>this.real(c,a,u)),o=this.paisDe(a),l=r.length>=11?null:(Cy[s.id]||70)+n.gauss()*2.4+(r.length,0);this.el.set(a,r),this.completa(a,r,o,l,n)}this.medias(),this.f0={...this.fo}}paisDe(t){return Py[this.ligaDe[t]]||Iy[this.D.clubes[t].s]||(this.ligaDe[t]==="SUL"?"COL":"NED")}real(t,e,n){let[s,a,r,o,l,c,u,f,d]=t,h=ie(hn(s+l+e)),p=Pa-l,x=p<19?h.faixa(5,17):p<22?h.faixa(2,11):p<25?h.faixa(0,6):0;return{id:e+"-"+n,n:s,c:a||ku(s),p:r,u:o,a:l,h:c||181,e:u||"D",f,t:Math.min(95,f+x),num:d,real:1,sem:hn(s+l)}}novo(t,e,n,s,a,r,o){let[l,c]=bm(n,o),u="n"+this.id++;return{id:u,n:l,c,p:e,u:n,a:r,h:Math.round((e==="GOL"||e==="ZAG"?187:e==="ATA"?183:177)+o.gauss()*4),e:o()<(e==="LE"||e==="PE"?.7:.18)?"E":"D",f:Math.round(s),t:Math.round(Math.max(s,a)),sem:hn(l+r+u)}}completa(t,e,n,s,a){let r={};for(let c of[...zu,"GOL","ZAG","MC","ATA","PD","VOL","LD","MEI","PE","LE","ZAG"])r[c]=(r[c]||0)+1;for(let c of e)r[c.p]&&r[c.p]--;let o=s??this.mediaDe(e),l=0;for(let c in r){let u=s==null&&e.filter(f=>ei[f.p]===ei[c]).length>=[2,7,6,5][ei[c]]?0:r[c];for(let f=0;f<u;f++){let d=f===0,h=a.int(18,33),p=o+a.gauss()*2.6-(d?0:4.5)-(h<21?3:0);e.push(this.novo(t,c,a()<.82?n:a.de(["ARG","URU","COL","BRA","POR","ESP","FRA","NGA","PAR"]),q(p,48,88),p+(h<23?a.faixa(2,11):0),this.ano-h,a)),l++}}return l}mediaDe(t){let e=t.map(n=>n.f).sort((n,s)=>s-n).slice(0,14);return e.length?e.reduce((n,s)=>n+s,0)/e.length:66}onze(t,e){let n=[...this.el.get(t)].filter(a=>a.id!==e).sort((a,r)=>r.f-a.f),s=[];for(let a of zu){let r=n.findIndex(l=>l.p===a);r<0&&(r=n.findIndex(l=>ei[l.p]===ei[a])),r<0&&(r=n.findIndex(l=>l.p!=="GOL")),r<0&&(r=0);let o=n.splice(r,1)[0];o&&s.push({...o,vaga:a})}return s}medias(){this.fo={};for(let t of this.el.keys()){let e=this.onze(t);this.fo[t]=e.reduce((n,s)=>n+s.f,0)/Math.max(1,e.length)}}forca(t){return this.fo[t]??70}avanca(){let t=ie(this.sem*131+this.ano*7919);this.ano++;let e=this.ano;for(let[a,r]of this.el){let o=this.f0[a]*.6+this.mediaDe(r)*.4-1.5,l=this.paisDe(a);for(let c=0;c<r.length;c++){let u=r[c],f=e-u.a;if(f>=40||f>=34&&t()<(f-33)*.17+(u.p==="GOL"?-.12:0)){let d=t.int(17,19),h=o-t.faixa(9,15);r[c]=this.novo(a,u.p,t()<.84?l:t.de(["BRA","ARG","FRA","POR","NGA","SEN","ESP","COL","NED","CRO"]),q(h,46,78),q(o+t.gauss()*4.6+(t()<.04?6:0),50,95),e-d,t);continue}f<=24?u.f+=(u.t-u.f)*t.faixa(.14,.3):f<=30?u.f+=t.gauss()*.6+(u.t-u.f)*.12:u.f-=t.faixa(.3,1.5)*(1+(f-31)*.18)*(u.p==="GOL"?.55:1),u.f=q(u.f,45,95)}}this.medias();let n=[...this.el.keys()],s=[];for(let a of n)for(let r of this.el.get(a))e-r.a<33&&r.f>this.fo[a]+3.2&&t()<.42&&s.push([r,a]);s.sort((a,r)=>r[0].f-a[0].f),this.mov=[];for(let[a,r]of s.slice(0,190)){let o=n.filter(d=>d!==r&&this.fo[d]>a.f-3.5&&this.fo[d]<a.f+3&&this.fo[d]>this.fo[r]+1.5&&!["BRA2"].includes(this.ligaDe[d]));if(!o.length)continue;let l=t.de(o),c=this.el.get(l),u=c.filter(d=>d.p===a.p).sort((d,h)=>d.f-h.f)[0];if(!u||u.f>a.f)continue;let f=this.el.get(r);c[c.indexOf(u)]=a,f[f.indexOf(a)]=u,delete a.num,delete u.num,this.mov.length<40&&this.mov.push([a.n,r,l,Math.round(a.f)])}this.medias()}ate(t,e){for(;this.ano<t;){let n=e?.[this.ano];n&&this.troca(n),this.avanca()}}troca([t,e]){let n=this.ligas.BRA1.clubes,s=this.ligas.BRA2.clubes;for(let a=0;a<t.length;a++){let r=t[a],o=e[a];!n.includes(o)||!s.includes(r)||(n[n.indexOf(o)]=r,s[s.indexOf(r)]=o,this.ligaDe[r]="BRA1",this.ligaDe[o]="BRA2")}}selecao(t){let e=[];for(let[a,r]of this.el)for(let o of r)o.u===t&&e.push({...o,cl:a});e.sort((a,r)=>r.f-a.f);let n=[],s={GOL:2,LD:2,LE:2,ZAG:4,VOL:2,MC:3,MEI:2,PD:2,PE:2,ATA:3};for(let a of e)s[a.p]>0&&(s[a.p]--,n.push(a));return n}forcaSel(t){this.fs??={};let e=t+this.ano;if(this.fs[e])return this.fs[e];let n=this.selecao(t),s=[...n],a=[];for(let o of zu){let l=s.findIndex(c=>c.p===o);l>=0&&a.push(s.splice(l,1)[0])}let r=a.length>=8?a.reduce((o,l)=>o+l.f,0)/a.length-(11-a.length)*.8:66+hn(t)%6;return this.fs[e]=r}};function ku(i){let t=i.split(" ");return t.length<2?i:t[t.length-1]}function Sm(i){let t=i.f,e=ei[i.p],n=ie(i.sem||1),s=a=>q(Math.round(t+a+n.gauss()*3),30,99);return e===0?{gol:Math.round(t),vel:s(-22),fin:s(-40),pas:s(-14),dri:s(-34),cur:s(-34),frz:s(-4),cab:s(-24),fol:60,frc:s(-10),des:s(-40)}:e===1?{vel:s(i.p==="ZAG"?-7:2),fin:s(-24),pas:s(-6),dri:s(i.p==="ZAG"?-16:-5),cur:s(-14),frz:s(-6),cab:s(i.p==="ZAG"?3:-10),fol:65,frc:s(-8),des:s(3),gol:20}:e===2?{vel:s(-6),fin:s(-9),pas:s(4),dri:s(-1),cur:s(0),frz:s(-2),cab:s(-10),fol:68,frc:s(-3),des:s(i.p==="VOL"?2:-10),gol:20}:{vel:s(3),fin:s(i.p==="ATA"?4:-1),pas:s(-5),dri:s(i.p==="ATA"?-1:4),cur:s(0),frz:s(1),cab:s(i.p==="ATA"?2:-12),fol:70,frc:s(1),des:s(-28),gol:20}}function La(i,t,e,n){let s=(i-t)*.052+(e?.16:0),a=r=>{let o=0,l=Math.exp(-r),c=l,u=n();for(;u>c&&o<9;)o++,l*=r/o,c+=l;return o};return[a(1.32*Math.exp(s)),a(1.18*Math.exp(-s))]}function Gu(i,t=1){let e=[...i];e.length%2&&e.push(null);let n=e.length,s=[];for(let a=0;a<n-1;a++){let r=[];for(let o=0;o<n/2;o++){let l=e[o],c=e[n-1-o];l&&c&&r.push((a+o)%2?[l,c]:[c,l])}s.push(r),e.splice(1,0,e.pop())}return t>1?[...s,...s.map(a=>a.map(([r,o])=>[o,r]))]:s}var Da=()=>[0,0,0,0,0,0,0];function Pc(i,t,e,n,s){let a=i[t]??=Da(),r=i[e]??=Da();a[1]++,r[1]++,a[5]+=n,a[6]+=s,r[5]+=s,r[6]+=n,n>s?(a[0]+=3,a[2]++,r[4]++):n<s?(r[0]+=3,r[2]++,a[4]++):(a[0]++,r[0]++,a[3]++,r[3]++)}var Ds=i=>Object.keys(i).sort((t,e)=>{let n=i[t],s=i[e];return s[0]-n[0]||s[2]-n[2]||s[5]-s[6]-(n[5]-n[6])||s[5]-n[5]||(t<e?-1:1)});function Na(i,t,e){let n=0,s=0,a=(i-t)*.004;for(let r=0;r<5;r++)e()<.75+a&&n++,e()<.75-a&&s++;for(;n===s;)e()<.74+a&&n++,e()<.74-a&&s++;return[n,s]}function Tm(i,t,e,n,s=!0){let[a,r]=La(e(i),e(t),!s,n);if(a!==r)return{v:a>r?i:t,g:[a,r]};let o=Na(e(i),e(t),n);return{v:o[0]>o[1]?i:t,g:[a,r],p:o}}function Ic(i,t){let e=[...i];for(let n=e.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}function Vu(i,t,e,n){let s=[...i].sort((r,o)=>e(o)-e(r)),a=Array.from({length:t},()=>[]);for(let r=0;r<s.length/t;r++)Ic(s.slice(r*t,r*t+t),n).forEach((o,l)=>a[l].push(o));return a}var Jr=[[[0,3],[1,2]],[[0,2],[3,1]],[[1,0],[2,3]]];function Hu(i,t){let e=i.map(Ds),n=[...e.map(a=>a[0]),...e.map(a=>a[1])],s=e.map((a,r)=>[a[2],i[r][a[2]]]).sort((a,r)=>r[1][0]-a[1][0]||r[1][5]-r[1][6]-(a[1][5]-a[1][6])||r[1][5]-a[1][5]);for(let a of s){if(n.length>=t)break;n.push(a[0])}return n.slice(0,t)}function Wu(i,t){let e=[...i],n=e.length,s=[];for(let a=0;a<n/2;a++)s.push([e[a],e[n-1-a]]);return s}var Ns=i=>({32:"16 avos de final",16:"Oitavas de final",8:"Quartas de final",4:"Semifinal",2:"Final"})[i]||"Primeira fase";var Us={fin:"Finaliza\xE7\xE3o",frc:"For\xE7a do chute",cur:"Efeito",pas:"Passe",dri:"Drible",vel:"Velocidade",cab:"Cabeceio",frz:"Frieza",fol:"Foco"},Lm={fin:"Menos erro na dire\xE7\xE3o do chute",frc:"Bola mais r\xE1pida, goleiro com menos tempo",cur:"Mais curva poss\xEDvel no chute e no passe",pas:"Passe chega onde voc\xEA tra\xE7ou",dri:"Mais chance de passar pelo marcador",vel:"Arrancadas e corridas mais r\xE1pidas",cab:"Cabe\xE7ada mais forte e precisa",frz:"Erra menos com marcador por perto",fol:"Mais tempo de c\xE2mera lenta"},ls={ATA:{fin:.28,cab:.12,vel:.14,frz:.14,frc:.1,dri:.08,pas:.06,cur:.04,fol:.04},PD:{vel:.22,dri:.22,fin:.14,cur:.12,pas:.12,frz:.08,frc:.05,cab:.01,fol:.04},MEI:{pas:.26,cur:.13,dri:.15,frz:.14,fin:.11,fol:.08,vel:.07,frc:.05,cab:.01},MC:{pas:.3,frz:.14,fol:.12,dri:.12,vel:.1,frc:.08,fin:.07,cur:.06,cab:.01},LD:{vel:.25,pas:.22,cur:.17,dri:.14,fol:.08,frz:.07,frc:.04,fin:.02,cab:.01}};ls.PE=ls.PD;ls.LE=ls.LD;var Dm=["ATA","PE","PD","MEI","MC","LE","LD"],Ly=(i,t)=>{let e=ls[t],n=0;for(let s in e)n+=i[s]*e[s];return Math.round(n)},Zr=i=>i<60?1:i<70?2:i<80?3:i<88?5:i<94?8:12,Nc=["F\xE1cil","Normal","Dif\xEDcil","Lenda"],wm={BRA:"Copa do Brasil",ENG:"Copa da Inglaterra",ESP:"Copa do Rei",ITA:"Copa da It\xE1lia",GER:"Copa da Alemanha",FRA:"Copa da Fran\xE7a",POR:"Ta\xE7a de Portugal",ARG:"Copa Argentina",KSA:"Copa Saudita",USA:"Copa dos Estados Unidos"},Kr={SA:"Libertadores",EU:"Liga dos Campe\xF5es"},Yr={SA:{BRA1:7,ARG1:7,SUL:18},EU:{ENG1:5,ESP1:4,ITA1:4,GER1:4,FRA1:3,POR1:2,EUR:10}},Nm=i=>["BRA1","BRA2","ARG1","SUL"].includes(i)?"SA":["SAU1","USA1"].includes(i)?null:"EU",Fa=i=>"S:"+i;function Um(i){let t=ie(i.sem),e=ls[i.pos],n={},s=Math.max(...Object.values(e));for(let r in Us)n[r]=Math.round(45+e[r]/s*9+t.faixa(-2,2)+(i.legado||0));n.fol+=4;let a={v:1,sem:i.sem,ano:Pa,dif:i.dif??1,curta:i.curta!==!1,eu:{nome:i.nome,camisa:i.camisa||ku(i.nome),pais:i.pais,pos:i.pos,pe:i.pe||"D",alt:i.alt||178,nasc:Pa-16,dna:i.dna,at:n,num:i.num||19,chut:i.chut??0},clube:i.clube,contrato:{ate:Pa+2,sal:0},pe:4,moral:55,energia:100,forma:0,din:0,voltas:3,equipe:{fisio:0,treino:0,mente:0},rep:4,hist:[],trofeus:[],premios:[],avisos:[],sd:{},tot:{j:0,g:0,a:0,sel:0,sg:0},gan:i.legado?{legado:i.legado}:{},legado:i.legado||0};return a.contrato.sal=$u(a),a}var Qe=i=>i.ano-i.eu.nasc,Ln=i=>Ly(i.eu.at,i.eu.pos),$u=i=>Math.round(9*Math.exp((Ln(i)-50)*.108)*(1+(i.rep||0)*.006))*1e3,Oa=i=>i>=1e6?`R$ ${(i/1e6).toFixed(i>=1e7?0:1).replace(".",",")} mi`:i<1e3?"R$ 0":`R$ ${Math.round(i/1e3)} mil`;function Uc(i,t){let e=new Ia(i,t.sem%1e5);return e.ate(t.ano,t.sd),e}var Wn=(i,t)=>t.startsWith?.("S:")?os[t.slice(2)]||t.slice(2):i.D.clubes[t].n,qn=(i,t)=>t.startsWith?.("S:")?i.D.sel[t.slice(2)]:i.D.clubes[t],wn=(i,t)=>t.startsWith?.("S:")?i.forcaSel(t.slice(2)):i.forca(t);function Fs(i,t){let e=Ln(i)-t.forca(i.clube)+(i.moral-55)*.06;return e<-11?0:e<-4?1:e<3?2:3}var Xu=["Promessa","Rota\xE7\xE3o","Titular","Craque do time"];function Am(i,t){let e=i.eu.pais;if(!t.D.sel[e])return!1;let n=t.selecao(e).filter(a=>ei[a.p]===ei[i.eu.pos]),s=Math.min(...n.map(a=>a.f),90);return n.length<4||Ln(i)>=s-1.5}function Ju(i,t){let e=ie(i.sem+i.ano*37),n=t.ligaDe[i.clube],s=t.ligas[n].clubes,a=d=>wn(t,d),r=i.T={liga:n,tab:{},rd:0,copa:null,cont:null,sel:null,art:{},est:{j:0,g:0,a:0,n:0,nn:0,mv:0},ix:0,cal:[],res:[]};for(let d of s)r.tab[d]=Da();let o=i.curta||s.length>22?1:2,l=(s.length%2?s.length:s.length-1)*o;r.turnos=o,r.N=l;for(let d=0;d<l;d++)r.cal.push({t:"liga",r:d,q:(d+.5)/l});let c=t.ligas[n].pais,u=t.paisDe(i.clube);if(wm[u]){let d=[...s];u==="BRA"&&(d=[...t.ligas.BRA1.clubes,...t.ligas.BRA2.clubes]);let h=d.length>=32?32:16;d.sort((x,m)=>(m===i.clube)-(x===i.clube)||a(m)-a(x)),d=Ic(d.slice(0,h),e),r.copa={n:wm[u],at:d,fase:h,vivo:!0,h:[]},(h===32?[.1,.27,.47,.7,.93]:[.18,.4,.66,.93]).forEach((x,m)=>r.cal.push({t:"copa",f:m,q:x}))}let f=Nm(n);if(f){let d=Dy(i,t,f);if(d.includes(i.clube)){let h=Vu(d,8,a,e);r.cont={n:Kr[f],re:f,G:h,tab:h.map(p=>Object.fromEntries(p.map(x=>[x,Da()]))),fase:"g",vivo:!0,at:null,h:[]},[.14,.24,.34].forEach((p,x)=>r.cal.push({t:"cont",f:x,q:p})),[.55,.64,.78,.97].forEach((p,x)=>r.cal.push({t:"contM",f:x,q:p}))}}if(t.D.sel[i.eu.pais]){[.2,.6].forEach((h,p)=>r.cal.push({t:"amis",f:p,q:h}));let d=i.ano%4===2?"copa":i.ano%4===0?"cont":null;d&&[1.01,1.02,1.03,1.04,1.05,1.06,1.07,1.08].slice(0,d==="copa"?8:6).forEach((h,p)=>r.cal.push({t:"selT",f:p,q:h,tor:d}))}return r.cal.sort((d,h)=>d.q-h.q),i}function Dy(i,t,e){let n=i.vagas?.[e];if(n)return n;let s=[];for(let a in Yr[e])s.push(...[...t.ligas[a].clubes].sort((r,o)=>t.forca(o)-t.forca(r)).slice(0,Yr[e][a]));return s}var Em=["BRA","ARG","URU","COL","CHI","PAR","PER","ECU","VEN","BOL","USA","MEX","CAN"],Rm=["FRA","ENG","ESP","POR","GER","ITA","NED","BEL","CRO","SUI","DEN","SWE","NOR","POL","AUT","TUR","UKR","SRB","SCO","WAL","CZE","GRE","IRL"],Cm=["MAR","SEN","NGA","GHA","CIV","ALG","EGY","CMR","TUN","COD","MLI","RSA"],Pm=["JPN","KOR","AUS","KSA"];function Ny(i,t,e){let n=i.eu.pais,s=ie(i.sem+i.ano*91),a=u=>wn(t,u),r,o;if(e==="copa")r=[...Em,...Rm,...Cm,...Pm].filter(u=>t.D.sel[u]),o="Copa do Mundo";else{let u=[["Copa Am\xE9rica",Em],["Eurocopa",Rm],["Copa Africana",Cm],["Copa da \xC1sia",[...Pm]]].find(f=>f[1].includes(n));o=u[0],r=u[1].filter(f=>t.D.sel[f])}let l=r.length>=48?48:r.length>=24?24:r.length>=16?16:r.length>=12?12:4;r.sort((u,f)=>(f===n)-(u===n)||t.forcaSel(f)-t.forcaSel(u)),r=r.slice(0,l).map(Fa);let c=Vu(r,l/4,a,s);return{n:o,tor:e,G:c,tab:c.map(u=>Object.fromEntries(u.map(f=>[f,Da()]))),fase:"g",vivo:!0,at:null,h:[],passa:l===48?32:l===24?16:l===16||l===12?8:2}}var Ua=(i,t)=>i.find(e=>e.includes(t));function Fm(i,t){let e=i.T;for(;;){let n=e.cal[e.ix];if(!n)return null;let s=i.clube,a=Fa(i.eu.pais),r=null;if(n.t==="liga"){let o=Gu(t.ligas[e.liga].clubes.length?Om(i,t):[],e.turnos)[n.r],l=Ua(o,s);if(l)r={comp:t.ligas[e.liga].nome,fase:`Rodada ${n.r+1} de ${e.N}`,casa:l[0]===s,adv:l[0]===s?l[1]:l[0],peso:1+(n.r>=e.N-3?.3:0)};else{qu(i,t,null);continue}}else if(n.t==="copa"){let o=e.copa.vivo?Ua(Lc(e.copa),s):null;o&&(r={comp:e.copa.n,fase:Ns(e.copa.at.length),casa:o[0]===s,adv:o[0]===s?o[1]:o[0],mata:!0,neutro:e.copa.at.length===2,peso:1.2+n.f*.15})}else if(n.t==="cont"){let o=e.cont.G.findIndex(c=>c.includes(s)),l=Ua(Jr[n.f].map(([c,u])=>[e.cont.G[o][c],e.cont.G[o][u]]),s);r={comp:e.cont.n,fase:`Grupo ${"ABCDEFGHIJKL"[o]} \xB7 jogo ${n.f+1}`,casa:l[0]===s,adv:l[0]===s?l[1]:l[0],peso:1.4}}else if(n.t==="contM"){let o=e.cont.vivo&&e.cont.at?Ua(Lc(e.cont),s):null;o&&(r={comp:e.cont.n,fase:Ns(e.cont.at.length),casa:o[0]===s,adv:o[0]===s?o[1]:o[0],mata:!0,neutro:e.cont.at.length===2,peso:1.5+n.f*.2})}else if(n.t==="amis"){if(Am(i,t)){let o=ie(i.sem+i.ano*13+n.f),l=Object.keys(t.D.sel).filter(c=>c!==i.eu.pais).sort((c,u)=>t.forcaSel(u)-t.forcaSel(c)).slice(0,30);r={comp:"Amistoso da sele\xE7\xE3o",fase:"Data FIFA",casa:n.f===0,adv:Fa(o.de(l)),sel:!0,peso:.9}}}else if(n.t==="selT"&&(e.sel||(n.f===0&&(e.sel=Ny(i,t,n.tor)),e.selEu=n.f===0?Am(i,t):!1),e.sel)){if(e.sel.fase==="g"&&n.f<3){let o=e.sel.G.findIndex(l=>l.includes(a));if(o>=0&&e.selEu){let l=Ua(Jr[n.f].map(([c,u])=>[e.sel.G[o][c],e.sel.G[o][u]]),a);r={comp:e.sel.n,fase:`Grupo ${"ABCDEFGHIJKL"[o]} \xB7 jogo ${n.f+1}`,casa:l[0]===a,adv:l[0]===a?l[1]:l[0],neutro:!0,sel:!0,peso:1.8}}}else if(e.sel.at){let o=e.selEu&&e.sel.vivo?Ua(Lc(e.sel),a):null;o&&(r={comp:e.sel.n,fase:Ns(e.sel.at.length),casa:o[0]===a,adv:o[0]===a?o[1]:o[0],mata:!0,neutro:!0,sel:!0,peso:2+n.f*.15})}}if(r)return r.eu=r.sel?a:s,r.id=i.ano*100+e.ix,r.ev=n,r;qu(i,t,null)}}var Om=(i,t)=>Ic(t.ligas[i.T.liga].clubes,ie(i.sem+i.ano*5)),Lc=i=>{let t=[];for(let e=0;e<i.at.length;e+=2)t.push([i.at[e],i.at[e+1]]);return t};function qu(i,t,e,n){let s=i.T,a=s.cal[s.ix],r=ie(i.sem+i.ano*1009+s.ix*31),o=h=>wn(t,h);s.ix++;let l={},c=n?.eu,u=(h,p,x)=>e&&(h===c||p===c)?h===c?e.g:[e.g[1],e.g[0]]:La(o(h),o(p),!x,r),f=(h,p,x)=>e&&(h===c||p===c)?{v:(e.g[0]!==e.g[1]?e.g[0]>e.g[1]:e.p[0]>e.p[1])?c:h===c?p:h,g:h===c?e.g:[e.g[1],e.g[0]],p:e.p&&(h===c?e.p:[e.p[1],e.p[0]])}:Tm(h,p,o,r,x),d=(h,p)=>{let x=[],m=h.at.length;for(let[_,T]of Lc(h)){let M=f(_,T,m===2);x.push(M.v),m<=8&&h.h.push([m,_,T,...M.g,...M.p||[]])}let g=c&&h.at.includes(c)&&!x.includes(c);h.at=x,g&&(h.vivo=!1,l.elim=!0),x.length===1&&(h.camp=x[0],x[0]===c&&(l.titulo=h.n),h.fim=!0)};if(a.t==="liga"){let h=Gu(Om(i,t),s.turnos)[a.r];for(let[p,x]of h){let[m,g]=u(p,x);Pc(s.tab,p,x,m,g),Im(i,t,p,m-(p===i.clube&&e&&e.meus||0),r),Im(i,t,x,g-(x===i.clube&&e&&e.meus||0),r)}s.rd=a.r+1,s.rd===s.N&&Ds(s.tab)[0]===i.clube&&(l.titulo=t.ligas[s.liga].nome)}else if(a.t==="copa")s.copa.fim||d(s.copa);else if(a.t==="cont"){if(s.cont.G.forEach((h,p)=>{for(let[x,m]of Jr[a.f]){let[g,_]=u(h[x],h[m]);Pc(s.cont.tab[p],h[x],h[m],g,_)}}),a.f===2){s.cont.fase="m";let h=Hu(s.cont.tab,16);s.cont.at=Wu(h,o).flat(),h.includes(i.clube)?l.classificou=!0:(s.cont.vivo=!1,l.elim=!0)}}else if(a.t==="contM")s.cont.at&&!s.cont.fim&&d(s.cont);else if(a.t==="selT"&&s.sel)if(a.f<3){if(s.sel.G.forEach((h,p)=>{for(let[x,m]of Jr[a.f]){let[g,_]=u(h[x],h[m],!0);Pc(s.sel.tab[p],h[x],h[m],g,_)}}),a.f===2){s.sel.fase="m";let h=Hu(s.sel.tab,s.sel.passa);s.sel.at=Wu(h,o).flat(),h.includes(Fa(i.eu.pais))?l.classificou=!0:(s.sel.vivo=!1,s.selEu&&(l.elim=!0))}}else s.sel.at&&!s.sel.fim&&d(s.sel);return l.titulo&&(i.trofeus.push({n:l.titulo,ano:i.ano,t:n?.eu||i.clube}),i.rep=q(i.rep+(n?.sel?9:l.titulo===Kr.SA||l.titulo===Kr.EU?8:4),0,100)),l}function Im(i,t,e,n,s){if(n<=0)return;let a=i.T,r=t.onze(e),o=r.map(c=>({GOL:0,LD:.5,LE:.5,ZAG:.7,VOL:.7,MC:1.5,MEI:3.2,PD:4,PE:4,ATA:7}[c.p]||1)*Math.pow(c.f/75,4)),l=o.reduce((c,u)=>c+u,0);for(let c=0;c<n;c++){let u=s()*l,f=0;for(;f<o.length-1&&(u-=o[f])>0;)f++;let d=r[f].id;a.art[d]=(a.art[d]||0)+1}}function Yu(i,t,e=10){let n=i.T,s={};for(let r of t.ligas[n.liga].clubes)for(let o of t.el.get(r))s[o.id]=[o.c,r];let a=Object.entries(n.art).filter(([r])=>s[r]).map(([r,o])=>({n:s[r][0],c:s[r][1],g:o}));return a.push({n:i.eu.camisa,c:i.clube,g:n.est.gl||0,eu:1}),a.sort((r,o)=>o.g-r.g||(o.eu?1:0)-(r.eu?1:0)).slice(0,e)}function Fc(i,t,e,n){let s=i.T,a=qu(i,t,{g:n.g,p:n.p,meus:n.meus||0},e),r=n.g[0]>n.g[1]||n.p&&n.p[0]>n.p[1],o=!r&&n.g[0]===n.g[1]&&!n.p;s.res.unshift([e.adv,n.g[0],n.g[1],e.comp,n.meus||0,n.assist||0,n.jogou?+n.nota.toFixed(1):0]),s.res.length>12&&s.res.pop();let l=0;if(n.jogou){s.est.j++,s.est.g+=n.meus,s.est.a+=n.assist,s.est.n+=n.nota,s.est.nn++,n.nota>=8&&s.est.mv++,e.ev.t==="liga"&&(s.est.gl=(s.est.gl||0)+n.meus),i.tot.j++,i.tot.g+=n.meus,i.tot.a+=n.assist,e.sel&&(i.tot.sel++,i.tot.sg+=n.meus);let u=[1,1.15,1.3,1.5][i.equipe.treino],f=Qe(i)<=20?1.35:Qe(i)<=24?1.1:Qe(i)>=31?.8:1;l=Math.max(1,Math.round((1+(n.estrelas||0)*1.1+Math.max(0,n.nota-6.5)*.7)*u*f*(n.simulado?.55:1)*(i.curta?1.35:1))),i.pe+=l,i.energia=q(i.energia-(n.simulado?11:14)*(i.curta?.9:.75),0,100),i.moral=q(i.moral+(n.nota-[5.9,6.15,6.4,6.5][Fs(i,t)])*3+(r?1.5:o?0:-1),5,100),i.forma=ft(i.forma,(n.nota-6.5)*.8,.35),i.rep=q(i.rep+(n.nota-6.6)*.35*e.peso+n.meus*.12,0,100),!n.simulado&&n.estrelas===3&&(i.voltas=Math.min(9,i.voltas+1))}else i.moral=q(i.moral-2.5,5,100);let c=n.jogou?Math.round(i.contrato.sal*(1+.25*n.meus+.15*n.assist)*(e.sel?.5:1)):Math.round(i.contrato.sal*.7);return i.din+=c,i.energia=q(i.energia+[10,12.5,15,18][i.equipe.fisio]*(i.curta?1:.85),0,100),{...a,pe:l,din:c,v:r,em:o}}function zm(i,t,e){let n=ie(e.id*7+i.sem),s=l=>wn(t,l),[a,r]=La(s(e.eu),s(e.adv),e.casa&&!e.neutro,n),o={g:[a,r],jogou:!1,nota:0,meus:0,assist:0};return e.mata&&a===r&&(o.p=Na(s(e.eu),s(e.adv),n)),i.energia=q(i.energia+22,0,100),[o,Fc(i,t,e,o)]}function Ku(i,t,e){let n=ie(e.id*13+i.sem),s=m=>wn(t,m),a=Fs(i,t),r=Ln(i)-s(e.adv)+i.forma*2,o=s(e.eu)+(e.sel?0:q((Ln(i)-s(e.eu))*.12,-1.5,2.5)),[l,c]=La(o,s(e.adv),e.casa&&!e.neutro,n),u={ATA:.34,PD:.24,PE:.24,MEI:.2,MC:.11,LD:.05,LE:.05}[i.eu.pos]*[.45,.75,1,1.22][a]*Math.exp(r*.022),f={ATA:.12,PD:.24,PE:.24,MEI:.28,MC:.2,LD:.18,LE:.18}[i.eu.pos]*[.5,.8,1,1.2][a]*Math.exp(r*.018),d=0,h=0;for(let m=0;m<l;m++){let g=n();g<u?d++:g<u+f&&h++}let p=q(6.1+d*1.15+h*.75+(l>c?.45:l<c?-.45:0)+n.gauss()*.45+r*.012,3.5,10),x={g:[l,c],jogou:!0,simulado:!0,meus:d,assist:h,nota:p,estrelas:0};return e.mata&&l===c&&(x.p=Na(o,s(e.adv),n)),[x,Fc(i,t,e,x)]}function Bm(i,t){let e=Zr(i.eu.at[t]);return i.pe<e||i.eu.at[t]>=99?!1:(i.pe-=e,i.eu.at[t]++,!0)}var Oc={fisio:{n:"Fisioterapeuta",d:"Recupera mais energia entre os jogos"},treino:{n:"Preparador",d:"Mais pontos de evolu\xE7\xE3o por partida"},mente:{n:"Psic\xF3logo",d:"Mais tempo de foco nos lances"}},Dc=i=>[15e4,12e5,8e6][i];function km(i,t){let e=i.equipe[t];return e>=3||i.din<Dc(e)?!1:(i.din-=Dc(e),i.equipe[t]++,!0)}function Zu(i,t){let e=i.T,n=Ds(e.tab),s=ie(i.sem+i.ano*777),a=n.indexOf(i.clube)+1,r=Yu(i,t,3),o=e.est,l=o.nn?o.n/o.nn:0,c=t.ligas[e.liga],u=[];r[0]?.eu&&r[0].g>=5&&u.push(`Artilheiro: ${c.nome}`),l>=7.6&&o.nn>=e.N*.5&&a<=6&&u.push(`Craque: ${c.nome}`);let f=0;for(let[M,S]of t.el)for(let y of S)y.f>f&&(f=y.f);let d=Ln(i)+o.g*.1+o.a*.06+(l-7)*3+i.trofeus.filter(M=>M.ano===i.ano).reduce((M,S)=>M+(S.n==="Copa do Mundo"?6:S.n===Kr.EU?4:S.n===Kr.SA?2.5:1.2),0)+(["ENG1","ESP1","ITA1","GER1","FRA1"].includes(e.liga)?1.5:-1.5),h=f+3+s()*4,p=d>=h?1:d>=h-3?2+Math.floor(s()*2):d>=h-7?4+Math.floor(s()*7):d>=h-11?11+Math.floor(s()*20):0;p===1&&u.push("Melhor do Mundo");for(let M of u)i.premios.push({n:M,ano:i.ano});i.rep=q(i.rep*.94+(p===1?8:p&&p<=10?4:0),0,100);let x={ano:i.ano,cl:i.clube,liga:e.liga,pos:a,j:o.j,g:o.g,a:o.a,n:+l.toFixed(2),ov:Ln(i),tr:i.trofeus.filter(M=>M.ano===i.ano).map(M=>M.n),pr:u,rk:p};i.hist.push(x);let m=ie(i.sem+i.ano*55),g=M=>[...t.ligas[M].clubes].map(S=>[S,t.forca(S)+m.gauss()*3]).sort((S,y)=>y[1]-S[1]).map(S=>S[0]),_=e.liga==="BRA1"?n:g("BRA1"),T=e.liga==="BRA2"?n:g("BRA2");i.sd[i.ano]=[T.slice(0,4),_.slice(-4)],x.sobe=e.liga==="BRA2"&&a<=4,x.cai=e.liga==="BRA1"&&a>16,i.vagas={};for(let M in Yr){let S=[];for(let y in Yr[M])S.push(...(y===e.liga?n:g(y)).slice(0,Yr[M][y]));e.copa?.camp===i.clube&&M===Nm(e.liga)&&!S.includes(i.clube)&&(S[S.length-1]=i.clube),i.vagas[M]=S}return x}function Gm(i,t){let e=ie(i.sem+i.ano*333),n=Ln(i)+i.forma*1.2+(i.rep-20)*.05+(Qe(i)<22?3:0)-(Qe(i)>33?3:0),s=[],a=[...t.el.keys()].filter(o=>o!==i.clube).map(o=>{let l=t.forca(o),c=n-l;return[o,c>-9&&c<9?Math.exp(-(c*c/25))*(1+(["ENG1","ESP1"].includes(t.ligaDe[o])?.5:0)+(t.ligaDe[o]==="SAU1"&&Qe(i)>29?1.4:0)+(["SUL","EUR"].includes(t.ligaDe[o])?-1:0)):0]}).filter(o=>o[1]>.05),r=i.rep<8?2:i.rep<30?3:4;for(let o=0;o<r&&a.length;o++){let l=a.reduce((d,h)=>d+h[1],0)*e(),c=0;for(;c<a.length-1&&(l-=a[c][1])>0;)c++;let[u]=a.splice(c,1)[0],f=t.forca(u);s.push({c:u,sal:Math.round($u(i)*(1+q((f-t.forca(i.clube))*.02,-.15,.5)+(t.ligaDe[u]==="SAU1"?1.6:0)+e()*.25)/1e3)*1e3,anos:e.int(2,Qe(i)>32?2:4)})}return s.sort((o,l)=>t.forca(l.c)-t.forca(o.c))}function Vm(i){let t=Math.round($u(i)*1.12/1e3)*1e3;return{c:i.clube,sal:Math.max(t,i.contrato.sal),anos:3}}function Hm(i,t){let e=t.c!==i.clube;i.clube=t.c,i.contrato={ate:i.ano+t.anos,sal:t.sal},e&&(i.moral=60,i.forma=0)}function Wm(i,t){let e=ie(i.sem+i.ano*19);i.ano++;let n=Qe(i),s={};if(n>=31){let a=(n-30)*.42;for(let r in i.eu.at){let l=Math.floor(a*(r==="vel"?1.7:r==="frc"||r==="dri"?1:r==="cab"?.7:r==="frz"||r==="pas"?.2:.5)*.62+e());l>0&&(i.eu.at[r]=Math.max(35,i.eu.at[r]-l),s[r]=l)}}return i.energia=100,i.voltas=Math.max(i.voltas,3),t.ate(i.ano,i.sd),Ju(i,t),s}function Qu(i){let t=i.trofeus.length,e=i.premios,n=e.filter(s=>s.n==="Melhor do Mundo").length;return Math.round(i.tot.g*1+i.tot.a*.7+t*22+n*90+e.length*12+i.tot.sel*1.5+Math.max(...i.hist.map(s=>s.ov),0)*2)}var ju=i=>i>=2600?"Eterno":i>=1700?"Lenda":i>=1100?"\xCDdolo":i>=650?"Grande nome":i>=350?"Bom profissional":"Oper\xE1rio da bola",qm=[{t:"Coletiva",q:"Um rep\xF3rter pergunta se voc\xEA \xE9 melhor que os companheiros.",a:["Elogiar o grupo",{moral:6},"O vesti\xE1rio gostou."],b:["Dizer que vai provar em campo",{rep:3,moral:-4},"A frase virou manchete."]},{t:"Treino extra",q:"O preparador oferece uma semana puxada de finaliza\xE7\xE3o.",a:["Topar",{energia:-18,pe:4},"Cansou, mas evoluiu."],b:["Descansar",{energia:12},"Pernas leves para o pr\xF3ximo jogo."]},{t:"Patroc\xEDnio",q:"Uma marca quer voc\xEA numa campanha no dia de folga.",a:["Gravar",{din:3,energia:-10,rep:2},"O cach\xEA caiu na conta."],b:["Recusar",{moral:3,energia:6},"Dia de folga aproveitado."]},{t:"Escolinha",q:"O bairro onde voc\xEA cresceu pediu uma visita.",a:["Visitar as crian\xE7as",{moral:7,rep:2},"Voc\xEA voltou renovado."],b:["Mandar camisas",{rep:1},"As camisas fizeram sucesso."]},{t:"Banco",q:"O t\xE9cnico avisou que quer mais entrega sem a bola.",a:["Conversar e ajustar",{moral:8},"A conversa funcionou."],b:["Responder com gols",{moral:-5,pe:3},"Voc\xEA treinou com raiva."]},{t:"Redes sociais",q:"Um v\xEDdeo seu errando um gol viralizou.",a:["Rir de si mesmo",{moral:4,rep:2},"A torcida abra\xE7ou."],b:["Sair das redes",{moral:2,pe:2},"Mais tempo para treinar."]},{t:"Dor muscular",q:"A coxa est\xE1 pesada. O m\xE9dico deixa com voc\xEA.",a:["Tratar com calma",{energia:16},"Recupera\xE7\xE3o completa."],b:["Jogar assim mesmo",{energia:-12,moral:5},"O grupo viu o esfor\xE7o."]},{t:"Conselho",q:"Um veterano se oferece para treinar faltas com voc\xEA.",a:["Aprender com ele",{at:"cur"},"Efeito subiu 1 ponto."],b:["Treinar cabeceio",{at:"cab"},"Cabeceio subiu 1 ponto."]}];function $m(i,t){let e=t[1];return e.moral&&(i.moral=q(i.moral+e.moral,5,100)),e.energia&&(i.energia=q(i.energia+e.energia,0,100)),e.rep&&(i.rep=q(i.rep+e.rep,0,100)),e.pe&&(i.pe+=e.pe),e.din&&(i.din+=e.din*i.contrato.sal),e.at&&(i.eu.at[e.at]=Math.min(99,i.eu.at[e.at]+1)),t[2]}var Uy={GOL:1,LD:2,ZAG:3,LE:6,VOL:5,MC:8,MEI:10,PD:7,PE:11,ATA:9},Fy=(i,t,e)=>({id:i.id,nome:i.c,camisa:i.c,pais:i.u,alt:i.h,pe:i.e,idade:t-i.a,at:Sm(i),num:e,sem:i.sem,pos:i.p,f:i.f});function td(i){let t=i.eu;return{id:"eu",nome:t.camisa,camisa:t.camisa,pais:t.pais,alt:t.alt,pe:t.pe,idade:Qe(i),at:Oy(i),num:t.num,dna:t.dna,chut:t.chut,heroi:!0,pos:t.pos}}function Oy(i){let t={...i.eu.at},e=q((i.energia-30)/45),n=ft(.9,1,e);for(let a of["vel","dri","frc"])t[a]=Math.round(t[a]*n);let s=q(i.forma,-2,2.5)*1.1;for(let a of["fin","pas","frz"])t[a]=Math.round(t[a]+s);return t.fol=Math.round(t.fol*ft(.86,1,e)+[0,6,12,19][i.equipe.mente]),t.des=40,t.gol=10,t}function Gi(i,t,e,n,s){let a=t.startsWith?.("S:")?i.selecao(t.slice(2)):[...i.el.get(t)].sort((u,f)=>f.f-u.f),r=new Set(s?[s]:[]),o=[],l=["GOL","ATA","PE","PD","MEI","MC","VOL","ZAG","ZAG","LD","LE","ATA"],c=[...a];for(let u of l){let f=c.findIndex(p=>p.p===u);if(f<0&&(f=c.findIndex(p=>ei[p.p]===ei[u])),f<0&&(f=c.findIndex(p=>p.p!=="GOL")),f<0)continue;let d=c.splice(f,1)[0],h=d.num&&!r.has(d.num)?d.num:Uy[u];for(;r.has(h)||!h;)h=(h||12)+1+h%7;r.add(h),o.push({...Fy(d,e,h),vaga:u})}return o}var Qr={ATA:{cara:20,meia:14,contra:16,sobra:16,ponta:14,escanteio:8,falta:6,lancamento:6},PD:{ponta:26,contra:20,cara:14,meia:12,sobra:8,lancamento:8,falta:6,escanteio:6},MEI:{meia:28,falta:14,contra:14,sobra:12,lancamento:10,ponta:8,cara:8,escanteio:6},MC:{lancamento:22,meia:26,sobra:16,contra:14,falta:10,ponta:6,escanteio:6},LD:{ponta:34,lancamento:18,contra:18,escanteio:12,falta:8,meia:10}};Qr.PE=Qr.PD;Qr.LE=Qr.LD;var zy={ATA:.45,PD:.6,PE:.6,MEI:.7,MC:.8,LD:.8,LE:.8};function Jm(i,t,e){let n=ie(hn(e.id+"|"+i.sem)),s=e.sel?Math.min(3,Math.max(1,Ln(i)>=wn(t,e.eu)-2?3:2)):Fs(i,t),a=wn(t,e.eu),r=wn(t,e.adv),o=(a-r)*.045+(e.neutro?0:e.casa?.14:-.14),l=[2,3,4,5][s]+(e.peso>=1.6?1:0),c=[58,36,3,3][s],u=[],f=!0;for(let v=0;v<l;v++){let b=ft(c,90,v/l),R=ft(c,90,(v+1)/l);u.push(Math.round(ft(b+1,R-1,n())))}let d={...Qr[i.eu.pos]},h=u.map((v,b)=>{let R=n.peso(d);return d[R]*=.35,{min:v,tipo:n()<.05?"penalti":R,semente:e.id*97+b*7717+i.sem>>>0,comeca:n()<zy[i.eu.pos]}}),p=v=>{let b=0,R=Math.exp(-v),E=R,C=n();for(;C>E&&b<8;)b++,R*=v/b,E+=R;return b},x=p(1.1*Math.exp(-o)*[.78,.95,1.1,1.22][i.dif]),m=p(1.35*Math.exp(o)*[.62,.52,.42,.34][s]),g=[],_=()=>{let v;do v=n.int(2,92);while(u.includes(v)||g.some(b=>b.min===v));return v};for(let v=0;v<x;v++)g.push({min:_(),lado:1});for(let v=0;v<m;v++)g.push({min:_(),lado:0});let T=Gi(t,e.eu,i.ano,null,i.eu.num),M=Gi(t,e.adv,i.ano),S=v=>({ATA:6,PE:4,PD:4,MEI:3,MC:1.5,VOL:.8,ZAG:.8,LD:.6,LE:.6,GOL:0})[v.vaga];for(let v of g){let b=v.lado?M:T,R=b.reduce((C,L)=>C+S(L),0)*n(),E=0;for(;E<b.length-1&&(R-=S(b[E]))>0;)E++;v.quem=b[E].nome}let y=Gy(n,e,g,u,Wn(t,e.eu),Wn(t,e.adv),T,M);return{jogo:e,papel:s,entra:s<2?c:0,lances:h,fundo:g,txt:y,E0:T,A0:M,forca:q((r-58)/33),objetivos:ky(i,n,s,e),g:[0,0],est:{g:0,a:0,passes:0,dribles:0,fora:0,prim:0,cab:0,voltas:0,perdas:0,tiros:0,falta:0,nota:6}}}var jr={ATA:[["g",1,"Marque 1 gol"],["g",2,"Marque 2 gols"],["part",2,"Participe de 2 gols"]],PD:[["part",1,"Participe de 1 gol"],["dribles",2,"Passe por 2 marcadores"],["a",1,"D\xEA 1 assist\xEAncia"],["g",1,"Marque 1 gol"]],MEI:[["a",1,"D\xEA 1 assist\xEAncia"],["part",2,"Participe de 2 gols"],["g",1,"Marque 1 gol"]],MC:[["a",1,"D\xEA 1 assist\xEAncia"],["passes",6,"Acerte 6 passes nos lances"],["part",1,"Participe de 1 gol"]],LD:[["a",1,"D\xEA 1 assist\xEAncia"],["passes",5,"Acerte 5 passes nos lances"],["part",1,"Participe de 1 gol"]]};jr.PE=jr.PD;jr.LE=jr.LD;var By=[["prim",1,"Finalize um gol de primeira"],["fora",1,"Gol de fora da \xE1rea"],["semvolta",1,"N\xE3o volte nenhum lance"],["dribles",1,"Passe por 1 marcador"],["efeito",1,"Gol com efeito"],["perdas",1,"Perca a bola no m\xE1ximo 1 vez"]];function ky(i,t,e,n){let s=jr[i.eu.pos].filter(o=>e>1||o[1]<2||o[0]==="passes"),a=t.de(s),r=t.de(By.filter(o=>!(e<2&&o[0]==="fora")));return[{k:"vence",n:1,t:n.mata?"Passe de fase":"Ven\xE7a a partida"},{k:a[0],n:a[0]==="passes"&&e<2?3:a[1],t:a[0]==="passes"&&e<2?"Acerte 3 passes nos lances":a[2]},{k:r[0],n:r[1],t:r[2]}]}function ed(i,t){let e=i.est;switch(t.k){case"vence":return i.g[0]>i.g[1]||!!(i.p&&i.p[0]>i.p[1]);case"part":return e.g+e.a>=t.n;case"semvolta":return e.voltas===0;case"perdas":return e.perdas<=t.n;default:return(e[t.k]||0)>=t.n}}function Ym(i,t,e,n){let s=i.est,a=n.heroi?.id;s.passes+=e.passes||0,s.dribles+=e.dribles||0,s.voltas+=e.voltas||0,e.r==="gol"?(i.g[0]++,e.autor===a?(s.g++,s.nota+=1.15+(e.golaco?.35:0),e.d>17.5&&(s.fora=1),(e.prim||e.cab||e.vol)&&(s.prim=1),Math.abs(n.chuteCurva||0)>.7&&(s.efeito=1)):e.assist===a?(s.a++,s.nota+=.85):s.nota+=.35,t.gol={quem:n.J[e.autor]?.nome,eu:e.autor===a,as:e.assist===a,golaco:e.golaco}):["interceptado","desarme","perdeu","impedimento","saiu"].includes(e.r)?(s.perdas++,s.nota-=.28):e.r==="defesa"?s.nota+=.05:s.nota-=.1,s.nota+=(e.dribles||0)*.12+(e.passes||0)*.04,t.res=e.r}function Km(i){let t=i.g[0]-i.g[1];return i.est.nota=q(i.est.nota+(t>0?.35:t<0?-.35:0),3.5,10),i.estrelas=i.objetivos.map(e=>ed(i,e)),{g:i.g,p:i.p||null,meus:i.est.g,assist:i.est.a,nota:i.est.nota,estrelas:i.estrelas.filter(Boolean).length,jogou:!0}}function Gy(i,t,e,n,s,a,r,o){let l=[],c=[(f,d)=>`${f} roda a bola e espera o espa\xE7o.`,(f,d,h)=>`${h} arrisca de longe. Por cima.`,(f,d,h)=>`${h} tenta o cruzamento, a zaga afasta.`,(f,d)=>"Jogo preso no meio-campo.",(f,d)=>`${d} aperta a sa\xEDda de bola.`,(f,d,h)=>`Boa chegada de ${h}, para fora.`,(f,d,h)=>`${h} leva o cart\xE3o amarelo.`,(f,d,h)=>`Escanteio para ${f}. ${h} sobe, sem dire\xE7\xE3o.`,(f,d)=>`A torcida empurra ${f}.`,(f,d,h)=>`${h} sente, mas segue em campo.`],u=new Set([...n,...e.map(f=>f.min)]);for(let f=0;f<7;f++){let d,h=0;do d=i.int(2,89);while(u.has(d)&&h++<20);u.add(d);let p=i()<.5,x=p?r:o,m,g=0;do m=i.int(0,c.length-1);while(l.some(_=>_.i===m)&&g++<12);l.push({min:d,i:m,t:c[m](p?s:a,p?a:s,i.de(x.slice(1)).nome)})}return l}var Ot=i=>(""+(i??"")).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),Zm={volta:"M15 5l-7 7 7 7",jogo:"M4 6h16v12H4zM12 6v12M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",tabela:"M4 6h16M4 12h16M4 18h16M9 4v16",jogador:"M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5 20c.6-4 3.400-6 7-6s6.400 2 7 6",clube:"M5 4h14v7c0 5-3 7.500-7 9-4-1.500-7-4-7-9z",hist:"M7 4h10v5a5 5 0 0 1-10 0zM9 20h6M12 14v6M7 5H4c0 3 1 5 3 5M17 5h3c0 3-1 5-3 5",mais:"M12 5v14M5 12h14",raio:"M13 3L5 14h6l-1 7 8-11h-6z",estrela:"M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6L3.400 9.800l6-.8z",seta:"M9 5l7 7-7 7",eng:"M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100",fecha:"M6 6l12 12M18 6L6 18",dado:"M5 5h14v14H5zM9 9h.01M15 15h.01M12 12h.01"},za=(i,t="")=>`<svg class="ico ${t}" viewBox="0 0 24 24" aria-hidden="true"><path d="${Zm[i]}"/></svg>`,Ge=(i,t="")=>zr(i,"esc "+t),zc=(i,t=100,e="")=>`<span class="bar ${e}"><i style="width:${Math.max(0,Math.min(100,i/t*100))}%"></i></span>`,Bc=(i,t="")=>`<span class="est ${t}" aria-label="${i.filter(Boolean).length} de ${i.length} estrelas">${i.map(e=>`<svg viewBox="0 0 24 24" class="${e?"on":""}"><path d="${Zm.estrela}"/></svg>`).join("")}</span>`,$n=(i,t=!0,e="")=>`<header class="topo">${t?`<button class="iv" data-volta aria-label="Voltar">${za("volta")}</button>`:""}<h1>${i}</h1>${e}</header>`;function Qm(i,t){let e=ls[i.eu.pos];return`<ul class="atr">${Object.keys(Us).sort((s,a)=>e[a]-e[s]).map(s=>{let a=i.eu.at[s],r=Zr(a);return`<li><div><b>${Us[s]}</b><small>${Lm[s]}</small></div><strong class="${a>=80?"alto":a>=65?"med":""}">${a}</strong>${t?`<button data-sobe="${s}" ${i.pe<r||a>=99?"disabled":""} aria-label="Evoluir ${Us[s]} por ${r} pontos">+1<small>${r} pt</small></button>`:""}${zc(a-30,69)}</li>`}).join("")}</ul>`}var Kt=i=>i.r==="gol",kc=[{n:"Primeiro toque",d:"Marque pelo meio",t:"meia",at:66,f:.25,ok:i=>Kt(i),e:["Marque",Kt,"Em at\xE9 4 passes",i=>Kt(i)&&i.passes<=4,"Com um \xFAnico passe",i=>Kt(i)&&i.passes<=1]},{n:"Frente a frente",d:"S\xF3 o goleiro pela frente",t:"cara",at:68,f:.3,e:["Marque",Kt,"Drible 1 marcador",i=>Kt(i)&&i.dribles>=1,"Sem passar a bola",i=>Kt(i)&&i.passes===0]},{n:"Onze metros",d:"P\xEAnalti, sem rebote",t:"penalti",at:70,f:.35,e:["Marque",Kt,"Direto, sem rebote",i=>Kt(i)&&i.passes===0&&!i.reb,"Bata acima de 95 km/h",i=>Kt(i)&&i.V*3.6>=95]},{n:"Pela ponta",d:"Cruze ou corte para dentro",t:"ponta",at:70,f:.35,e:["Marque",Kt,"De primeira ou de cabe\xE7a",i=>Kt(i)&&(i.prim||i.cab||i.vol),"De cabe\xE7a",i=>Kt(i)&&i.cab]},{n:"Tr\xEAs contra dois",d:"Contra-ataque veloz",t:"contra",at:72,f:.4,e:["Marque",Kt,"Em at\xE9 2 passes",i=>Kt(i)&&i.passes<=2,"Em menos de 9 segundos",i=>Kt(i)&&i.t<9]},{n:"Bola parada",d:"Falta a pouco mais de 20 metros",t:"falta",at:76,f:.4,e:["Marque",Kt,"Direto da falta",i=>Kt(i)&&i.falta==="falta","Com efeito",i=>Kt(i)&&i.falta==="falta"&&Math.abs(i.curva||0)>.8]},{n:"Sobra viva",d:"A bola vem quicando",t:"sobra",at:74,f:.45,e:["Marque",Kt,"De primeira",i=>Kt(i)&&(i.prim||i.vol),"De voleio",i=>Kt(i)&&i.vol]},{n:"Na \xE1rea",d:"Escanteio com a \xE1rea cheia",t:"escanteio",at:75,f:.45,e:["Marque",Kt,"De cabe\xE7a",i=>Kt(i)&&i.cab,"Com um s\xF3 cruzamento",i=>Kt(i)&&i.passes<=1]},{n:"Lan\xE7amento",d:"Da defesa at\xE9 o gol",t:"lancamento",at:76,f:.5,e:["Marque",Kt,"Em at\xE9 3 passes",i=>Kt(i)&&i.passes<=3,"Em at\xE9 2 passes",i=>Kt(i)&&i.passes<=2]},{n:"De fora",d:"Gol de longe vale mais",t:"meia",at:80,f:.5,e:["Marque",Kt,"De fora da \xE1rea",i=>Kt(i)&&i.d>17.5,"A mais de 23 metros",i=>Kt(i)&&i.d>23]},{n:"Muralha",d:"Defesa de elite pelo meio",t:"meia",at:80,f:.8,e:["Marque",Kt,"Drible 1 marcador",i=>Kt(i)&&i.dribles>=1,"Em at\xE9 3 passes",i=>Kt(i)&&i.passes<=3]},{n:"Noite de gala",d:"Contra-ataque diante dos melhores",t:"contra",at:84,f:.9,e:["Marque",Kt,"De primeira",i=>Kt(i)&&(i.prim||i.vol||i.cab),"De fora da \xE1rea",i=>Kt(i)&&i.d>17.5]},{n:"Canto fechado",d:"Falta contra goleiro de sele\xE7\xE3o",t:"falta",at:86,f:.95,e:["Marque",Kt,"Direto da falta",i=>Kt(i)&&i.falta==="falta","Na trave e dentro",i=>Kt(i)&&i.trave]},{n:"\xDAltimo homem",d:"Cara a cara, zagueiro colado",t:"cara",at:84,f:1,e:["Marque",Kt,"Passe por 2 marcadores",i=>Kt(i)&&i.dribles>=2,"A mais de 100 km/h",i=>Kt(i)&&i.V*3.6>=100]},{n:"Obra completa",d:"Sa\xEDda longa contra a melhor defesa",t:"lancamento",at:88,f:1,e:["Marque",Kt,"Em at\xE9 3 passes",i=>Kt(i)&&i.passes<=3,"De primeira",i=>Kt(i)&&(i.prim||i.vol||i.cab)]}];var an=(i,t,e="")=>{let n=document.createElement("section");return n.className="tl "+e,n.innerHTML=t,i.troca(n),n.addEventListener("click",s=>{let a=s.target.closest("button");a&&!a.disabled&&!a.dataset.mudo&&zt("toque")}),n},Ue=(i,t,e)=>i.querySelectorAll(t).forEach(n=>n.addEventListener("click",()=>e(n))),to=i=>(""+i).replace(".",",");function nd(i){let t=i.C;In("menu"),i.vit.modo="corpo",i.vit.lado=-.85;let e=t?t.eu:null,n=t?i.W.D.clubes[t.clube]:i.D.clubes[i.vitClube];i.vit.mostra(e?{dna:e.dna,kit:n,num:e.num,nome:e.camisa,idade:Qe(t),chuteira:e.chut}:{dna:Ta(i.vitSem,{pais:"BRA",alt:181}),kit:n,num:10,nome:"",idade:23});let s=an(i,`<div class="vao" data-gira></div><div class="in"><h1 class="marca">Score<em>Master</em></h1>${t?`<button class="cont" data-ir="casa">${Ge(n)}<div><b>${Ot(e.camisa)}</b><span>${Qe(t)} anos \xB7 ${Ot(n.n)} \xB7 geral ${Ln(t)}</span></div>${za("seta")}</button><div class="lin tres"><button class="bt" data-ir="rapido">Amistoso</button><button class="bt" data-ir="desafios">Desafios</button><button class="bt" data-ir="treino">Treino</button></div><div class="lin"><button class="bt v" data-ir="nova">Nova carreira</button><button class="bt v" data-ir="ajustes">Ajustes</button></div>`:'<button class="bt p" data-ir="nova">Come\xE7ar carreira</button><div class="lin tres"><button class="bt" data-ir="rapido">Amistoso</button><button class="bt" data-ir="desafios">Desafios</button><button class="bt" data-ir="treino">Treino</button></div><button class="bt v" data-ir="ajustes">Ajustes</button>'}</div>`,"titulo");i.vit.arrasta(s.querySelector("[data-gira]")),Ue(s,"[data-ir]",async a=>{a.dataset.ir==="nova"&&t&&!t.fim&&!await i.pergunta({tit:"Come\xE7ar de novo?",txt:`A carreira de ${Ot(e.camisa)} ser\xE1 apagada deste aparelho.`,sim:"Nova carreira",nao:"Manter a atual"})||i.ir(a.dataset.ir)})}function jm(i,t){let e=i.N=i.N||{passo:0,sem:Math.random()*1e9|0,nome:"",camisa:"",pais:"BRA",pos:"ATA",pe:"D",alt:178,num:19,liga:"BRA1",clube:null,dif:1,curta:!0,legado:t?.legado||0,dna:null,filho:t?.filho};e.dna||(e.dna=Ta(e.sem,{pais:e.pais,alt:e.alt,idade:16}),e.dna.barba=0);let n=["Quem \xE9 voc\xEA","Sua cara","Seu primeiro clube","O tamanho do desafio"][e.passo],s=()=>i.vit.mostra({dna:{...e.dna,alt:e.alt},kit:i.D.clubes[e.clube||"614"],num:e.num,nome:e.camisa||e.nome.split(" ").pop()||"",idade:18,chuteira:0});s(),i.vit.lado=.62,i.vit.modo=e.passo===1?"rosto":"corpo";let a=(d,h,p=e[d])=>`<div class="op" data-k="${d}">${h.map(([x,m])=>`<button data-v="${x}" aria-pressed="${x==p}">${m}</button>`).join("")}</div>`,r="";if(e.passo===0){let d=Object.keys(os).sort((h,p)=>os[h].localeCompare(os[p],"pt"));r=`<div class="pil"><label class="campo"><span>Nome completo</span><input id="nome" maxlength="28" autocomplete="off" value="${Ot(e.nome)}" placeholder="Seu nome"></label><div class="lin"><label class="campo"><span>Nome na camisa</span><input id="camisa" maxlength="13" autocomplete="off" value="${Ot(e.camisa)}" placeholder="Apelido"></label><label class="campo" style="flex:.5"><span>N\xFAmero</span><input id="num" inputmode="numeric" maxlength="2" value="${e.num}"></label></div><label class="campo"><span>Pa\xEDs</span><select id="pais">${d.map(h=>`<option value="${h}" ${h===e.pais?"selected":""}>${os[h]}</option>`).join("")}</select></label><div class="campo"><span>Posi\xE7\xE3o</span><div class="pos">${Dm.map(h=>`<button data-pos="${h}" aria-pressed="${h===e.pos}">${h}<small>${Bu[h].replace("Meio-campista","Meio-campo").replace("Lateral ","Lat. ")}</small></button>`).join("")}</div></div><div class="lin"><div class="campo"><span>P\xE9 bom</span>${a("pe",[["D","Direito"],["E","Esquerdo"]])}</div><div class="campo"><span>Altura</span>${a("alt",[[170,"1,70"],[178,"1,78"],[187,"1,87"]])}</div></div></div>`}if(e.passo===1){let d=e.dna;r=`<div class="pil"><button class="bt" data-sorteia>${za("dado")}Sortear rosto</button><div class="campo"><span>Tom de pele</span><div class="op" data-pele>${[[".02","#f0c9ae"],[".22","#d9a883"],[".45","#b07c56"],[".70","#7d5038"],[".95","#4a2d22"]].map(([h,p])=>`<button class="cor" style="--k:${p}" data-v="${h}" aria-label="Tom de pele" aria-pressed="${Math.abs(d.af-h)<.12}"></button>`).join("")}</div></div><div class="campo"><span>Corte</span><div class="op" data-cab>${Object.keys(Hn).map(h=>`<button data-v="${h}" aria-pressed="${h===d.cabelo}">${Hn[h].n}</button>`).join("")}</div></div><div class="campo"><span>Cor do cabelo</span><div class="op" data-cor>${Object.keys(Ni).map(h=>`<button class="cor" style="--k:${Ni[h]}" data-v="${h}" aria-label="${h}" aria-pressed="${h===d.corCabelo}"></button>`).join("")}</div></div><div class="campo"><span>Barba quando adulto</span><div class="op" data-barba>${[[0,"Sem"],[.35,"Rala"],[.62,"Curta"],[.95,"Cheia"]].map(([h,p])=>`<button data-v="${h}" aria-pressed="${Math.abs((e.barba||0)-h)<.1}">${p}</button>`).join("")}</div></div></div>`}if(e.passo===2){let d=i.D.ligas.filter(x=>x.div>0||x.id==="SUL"||x.id==="EUR"),h=i.W0,p=[...d.find(x=>x.id===e.liga).clubes].sort((x,m)=>h.forca(m)-h.forca(x));r=`<label class="campo"><span>Liga</span><select id="liga">${d.map(x=>`<option value="${x.id}" ${x.id===e.liga?"selected":""}>${Ot(x.nome)}</option>`).join("")}</select></label><div class="li" style="margin-top:8px">${p.map(x=>`<button data-clube="${x}" aria-pressed="${x===e.clube}">${Ge(i.D.clubes[x])}<div><b>${Ot(i.D.clubes[x].n)}</b><small>For\xE7a ${Math.round(h.forca(x))}</small></div><span class="d">${x===e.clube?'<span class="tag li">Escolhido</span>':""}</span></button>`).join("")}</div>`}e.passo===3&&(r=`<div class="pil"><div class="campo"><span>Dificuldade dos lances</span>${a("dif",Nc.map((d,h)=>[h,d]))}<p class="mu pq">${["Marca\xE7\xE3o frouxa e goleiro lento. Bom para aprender os gestos.","Equilibrado. A defesa corta passes \xF3bvios.","Pouco espa\xE7o e pouco tempo de foco.","Defesas de elite. Cada tra\xE7o precisa ser exato."][e.dif]}</p></div><div class="campo"><span>Temporada</span>${a("curta",[[!0,"Curta"],[!1,"Completa"]])}<p class="mu pq">${e.curta?"Turno \xFAnico na liga, cerca de 30 jogos por ano.":"Turno e returno, at\xE9 50 jogos por ano."} D\xE1 para simular qualquer partida.</p></div>${e.legado?`<p class="cx">Voc\xEA herda o legado da carreira anterior: +${e.legado} em todos os atributos.</p>`:""}<p class="mu pq">Voc\xEA come\xE7a com 16 anos e pode jogar at\xE9 os 40. Desempenho rende pontos de evolu\xE7\xE3o, contratos, convoca\xE7\xF5es e propostas.</p></div>`);let o=an(i,`${$n(n)}<div class="passos">${[0,1,2,3].map(d=>`<i class="${d<=e.passo?"on":""}"></i>`).join("")}</div><div class="vao" data-gira style="min-height:120px"></div><div class="meio"><div class="rola">${r}</div><div class="pes"><button class="bt p" data-vai>${e.passo<3?"Continuar":"Assinar o primeiro contrato"}</button></div></div>`);i.vit.arrasta(o.querySelector("[data-gira]"));let l=()=>jm(i),c=o.querySelector(".rola");i.rolN&&i.rolN[0]===e.passo&&(c.scrollTop=i.rolN[1]),c.addEventListener("scroll",()=>i.rolN=[e.passo,c.scrollTop]);let u=()=>{let d=h=>o.querySelector(h);d("#nome")&&(e.nome=d("#nome").value.trim(),e.camisa=d("#camisa").value.trim(),e.num=q(parseInt(d("#num").value)||19,1,99))};o.querySelector("[data-volta]").onclick=()=>{u(),e.passo===0?(i.N=null,i.ir("titulo")):(e.passo--,l())},Ue(o,".op[data-k] button",d=>{u();let h=d.parentNode.dataset.k,p=d.dataset.v;e[h]=h==="pe"?p:h==="curta"?p==="true":+p,l()}),Ue(o,"[data-pos]",d=>{u(),e.pos=d.dataset.pos,l()}),Ue(o,"[data-clube]",d=>{e.clube=d.dataset.clube,l()});let f=(d,h)=>o.querySelector(d)?.addEventListener("change",p=>{u(),h(p.target.value),l()});f("#pais",d=>{e.pais=d,e.dna=null,e.sem++}),f("#liga",d=>{e.liga=d,e.clube=null}),o.querySelector("#camisa")?.addEventListener("change",()=>{u(),s()}),o.querySelector("#num")?.addEventListener("change",()=>{u(),s()}),Ue(o,"[data-sorteia]",()=>{e.sem=e.sem*7+13|0;let d=e.dna;e.dna={...Ta(e.sem,{pais:e.pais,alt:e.alt,idade:16}),cabelo:d.cabelo,corCabelo:d.corCabelo,af:d.af,as:d.as,ca:d.ca,barba:0},l()}),Ue(o,"[data-pele] button",d=>{let h=+d.dataset.v;e.dna.af=h,e.dna.as=0,e.dna.ca=1-h,l()}),Ue(o,"[data-cab] button",d=>{e.dna.cabelo=d.dataset.v,l()}),Ue(o,"[data-cor] button",d=>{e.dna.corCabelo=d.dataset.v,l()}),Ue(o,"[data-barba] button",d=>{e.barba=+d.dataset.v,l()}),o.querySelector("[data-vai]").onclick=()=>{if(u(),e.passo===0&&e.nome.length<2){zt("nao"),o.querySelector("#nome").focus(),i.nota("Escreva seu nome para continuar");return}if(e.passo===2&&!e.clube){zt("nao"),i.nota("Escolha um clube da lista");return}if(e.passo<3){e.passo++,zt("ok"),l();return}e.dna.alt=e.alt,e.dna.barba=e.barba||0;let d=Um({...e});i.C=d,i.W=Uc(i.D,d),Ju(d,i.W),i.N=null,i.salva(),zt("sobe"),i.vit.vibra(),i.ir("casa")}}var eo=(i,t)=>{let e=i.C.pe;return`<nav class="nav" aria-label="Carreira">${[["casa","jogo","Jogo"],["tabela","tabela","Tabelas"],["jogador","jogador","Jogador"],["clube","clube","Clube"],["historia","hist","Hist\xF3ria"]].map(([n,s,a],r)=>`<button data-nav="${n}" ${r===t?'aria-current="page"':""}>${za(s)}${a}${r===2&&e>0?`<i>${e}</i>`:""}</button>`).join("")}</nav>`},no=(i,t)=>Ue(t,"[data-nav]",e=>i.ir(e.dataset.nav));async function t0(i){let{C:t,W:e}=i;if(t.fim)return i.ir("fimCarreira");In("carreira");let n=Fm(t,e);if(i.salva(),!n)return i.ir("fimTemporada");let s=e.D.clubes[t.clube],a=t.eu;i.vit.modo="corpo",i.vit.lado=.62,i.vit.mostra({dna:a.dna,kit:n.sel?e.D.sel[a.pais]:s,num:a.num,nome:a.camisa,idade:Qe(t),chuteira:a.chut});let r=qn(e,n.eu),o=qn(e,n.adv),l=n.casa?[r,o]:[o,r],c=[l[0].n,l[1].n],u=t.T,f=Ds(u.tab).indexOf(t.clube)+1,d=an(i,`<div class="cab">${Ge(s)}<div><b>${Ot(a.camisa)}</b><span>${t.ano} \xB7 ${Qe(t)} anos \xB7 ${Xu[Fs(t,e)]}</span></div><div class="ovr"><strong>${Ln(t)}</strong><span>geral</span></div></div><div class="vao" data-gira></div><div class="folha"><div class="comp"><b>${Ot(n.comp)}</b><span>${Ot(n.fase)}</span></div><div class="duel"><div>${Ge(l[0])}<b>${Ot(c[0])}</b><small>for\xE7a ${Math.round(wn(e,n.casa?n.eu:n.adv))}</small></div><i>\xD7</i><div>${Ge(l[1])}<b>${Ot(c[1])}</b><small>for\xE7a ${Math.round(wn(e,n.casa?n.adv:n.eu))}</small></div></div><div class="med"><div><span>Energia <b>${Math.round(t.energia)}%</b></span>${zc(t.energia,100,t.energia<35?"ver":"li")}</div><div><span>Confian\xE7a do t\xE9cnico <b>${Math.round(t.moral)}</b></span>${zc(t.moral)}</div></div><button class="bt p" data-joga>Jogar partida</button><div class="lin"><button class="bt" data-sim>Simular</button><button class="bt" data-des>Descansar</button></div></div>${eo(i,0)}`);if(i.vit.arrasta(d.querySelector("[data-gira]")),no(i,d),d.querySelector("[data-joga]").onclick=()=>{zt("ok"),i.ir("pre",n)},d.querySelector("[data-sim]").onclick=()=>{let[h,p]=Ku(t,e,n);i.ir("pos",{j:n,R:h,i:p})},d.querySelector("[data-des]").onclick=()=>{let[h,p]=zm(t,e,n);i.ir("pos",{j:n,R:h,i:p})},u.ix>2&&t.vidaEm!==u.ix&&ie(t.sem+t.ano*50+u.ix)()<.16){t.vidaEm=u.ix;let h=ie(t.sem+t.ano*51+u.ix).de(qm),p=await i.pergunta({tit:h.t,txt:h.q,sim:h.a[0],nao:h.b[0],par:!0});i.nota($m(t,p?h.a:h.b)),i.salva(),i.tela===d&&t0(i)}}function e0(i,t){let{C:e,W:n}=i,s=e.T,a=[["liga",n.ligas[s.liga].nome]];s.copa&&a.push(["copa",s.copa.n]),s.cont&&a.push(["cont",s.cont.n]),s.sel&&a.push(["sel",s.sel.n]),a.push(["art","Artilheiros"],["res","Resultados"]);let r=a.some(h=>h[0]===t)?t:"liga",o=e.clube,l=Fa(e.eu.pais),c=(h,p=()=>"")=>`<table><thead><tr><th></th><th>Time</th><th>J</th><th>V</th><th>SG</th><th>P</th></tr></thead><tbody>${Ds(h).map((x,m)=>`<tr class="${x===o||x===l?"eu":""} ${p(m)}"><td>${m+1}</td><td><span class="tt">${Ge(qn(n,x))}${Ot(Wn(n,x))}</span></td><td>${h[x][1]}</td><td>${h[x][2]}</td><td>${h[x][5]-h[x][6]}</td><td>${h[x][0]}</td></tr>`).join("")}</tbody></table>`,u=h=>{let p={};for(let g of h.h)(p[g[0]]??=[]).push(g);let x=Object.keys(p).map(Number).sort((g,_)=>g-_),m="";return h.at&&h.at.length>1&&(m+=`<div class="sec"><h2>Pr\xF3xima fase: ${Ns(h.at.length)}</h2><div class="chave">${Hy(h.at).slice(0,8).map(([g,_])=>`<div class="${[g,_].some(T=>T===o||T===l)?"meu":""}"><span>${Ot(Wn(n,g))}</span><b></b><b></b><span>${Ot(Wn(n,_))}</span></div>`).join("")}</div></div>`),h.camp&&(m+=`<div class="cx centro sec"><p class="mu">Campe\xE3o</p><h2>${Ot(Wn(n,h.camp))}</h2></div>`),m+x.map(g=>`<div class="sec"><h2>${Ns(g)}</h2><div class="chave">${p[g].map(([,_,T,M,S,y,v])=>`<div class="${[_,T].some(b=>b===o||b===l)?"meu":""}"><span>${Ot(Wn(n,_))}</span><b>${M}${y!=null?` (${y})`:""}</b><b>${S}${v!=null?` (${v})`:""}</b><span>${Ot(Wn(n,T))}</span></div>`).join("")}</div></div>`).join("")||m||'<p class="mu">Os confrontos aparecem aqui quando a fase come\xE7ar.</p>'},f="";if(r==="liga"){let h=s.liga,p=n.ligas[h].clubes.length;f=`<p class="mu pq">Rodada ${s.rd} de ${s.N}</p>`+c(s.tab,x=>h==="BRA2"?x<4?"z1":"":x<(h==="BRA1"?7:4)?"z1":h==="BRA1"&&x>=p-4?"z2":"")}else if(r==="copa")f=u(s.copa);else if(r==="cont"||r==="sel"){let h=r==="cont"?s.cont:s.sel,p=h.G.findIndex(x=>x.includes(r==="cont"?o:l));f=(h.fase==="m"?u(h):"")+(p>=0?`<div class="sec"><h2>Seu grupo</h2>${c(h.tab[p],x=>x<2?"z1":"")}</div>`:"")+h.tab.map((x,m)=>m===p?"":`<div class="sec"><h2>Grupo ${"ABCDEFGHIJKL"[m]}</h2>${c(x,g=>g<2?"z1":"")}</div>`).join("")}else r==="art"?f=`<table><thead><tr><th></th><th>Jogador</th><th>Gols</th></tr></thead><tbody>${Yu(e,n,20).map((h,p)=>`<tr class="${h.eu?"eu":""}"><td>${p+1}</td><td><span class="tt">${Ge(n.D.clubes[h.c])}${Ot(h.n)}</span></td><td>${h.g}</td></tr>`).join("")}</tbody></table>`:f=s.res.length?`<ul class="li">${s.res.map(([h,p,x,m,g,_,T])=>`<li>${Ge(qn(n,h))}<div><b>${p} a ${x} ${Ot(Wn(n,h))}</b><small>${Ot(m)}${g?` \xB7 ${g} ${g>1?"gols":"gol"}`:""}${_?` \xB7 ${_} assist.`:""}</small></div><span class="d"><span class="tag ${p>x?"li":""}">${T?to(T):"fora"}</span></span></li>`).join("")}</ul>`:'<p class="mu">Seus jogos desta temporada aparecem aqui.</p>';let d=an(i,`${$n("Tabelas",!1)}<div class="abas">${a.map(([h,p])=>`<button data-aba="${h}" aria-pressed="${h===r}">${Ot(p)}</button>`).join("")}</div><div class="rola">${f}</div>${eo(i,1)}`,"cheia");Ue(d,"[data-aba]",h=>e0(i,h.dataset.aba)),no(i,d)}var Hy=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e],i[e+1]]);return t};function n0(i){let{C:t,W:e}=i,n=t.T.est,s=an(i,`${$n(Ot(t.eu.nome),!1,`<strong style="font-size:2rem;font-weight:820;font-stretch:80%">${Ln(t)}</strong>`)}<div class="rola"><p class="mu">${Bu[t.eu.pos]} \xB7 p\xE9 ${t.eu.pe==="E"?"esquerdo":"direito"} \xB7 ${to((t.eu.alt/100).toFixed(2))} m \xB7 ${os[t.eu.pais]}</p><div class="nums sec"><div><strong>${n.j}</strong><span>jogos</span></div><div><strong>${n.g}</strong><span>gols</span></div><div><strong>${n.a}</strong><span>assist.</span></div><div><strong>${n.nn?to((n.n/n.nn).toFixed(1)):"\u2013"}</strong><span>nota</span></div></div><div class="cx sec" style="display:flex;align-items:center;gap:14px"><strong style="font-size:2.2rem;font-weight:820;font-stretch:80%;color:var(--li)">${t.pe}</strong><p>${t.pe?"pontos de evolu\xE7\xE3o para gastar":"pontos de evolu\xE7\xE3o. Jogue bem para ganhar mais."}</p></div><div class="sec">${Qm(t,!0)}</div><div class="sec"><h2>Visual</h2><div class="lin"><button class="bt" data-vis>Mudar cabelo e barba</button></div></div></div>${eo(i,2)}`,"cheia");no(i,s);let a=s.querySelector(".rola");a.scrollTop=i.rolJ||0,Ue(s,"[data-sobe]",r=>{Bm(t,r.dataset.sobe)&&(zt("sobe"),i.rolJ=a.scrollTop,i.salva(),n0(i),i.rolJ=0)}),s.querySelector("[data-vis]").onclick=()=>Wy(i)}function Wy(i){let{C:t,W:e}=i,n=t.eu.dna;i.vit.modo="rosto",i.vit.lado=.62;let s=()=>i.vit.mostra({dna:n,kit:e.D.clubes[t.clube],num:t.eu.num,nome:t.eu.camisa,idade:Qe(t),chuteira:t.eu.chut});s();let a=an(i,`${$n("Visual")}<div class="vao" data-gira></div><div class="meio"><div class="rola pil"><div class="campo"><span>Corte</span><div class="op" data-cab>${Object.keys(Hn).map(o=>`<button data-v="${o}" aria-pressed="${o===n.cabelo}">${Hn[o].n}</button>`).join("")}</div></div><div class="campo"><span>Cor</span><div class="op" data-cor>${Object.keys(Ni).map(o=>`<button class="cor" style="--k:${Ni[o]}" data-v="${o}" aria-label="${o}" aria-pressed="${o===n.corCabelo}"></button>`).join("")}</div></div><div class="campo"><span>Barba</span><div class="op" data-barba>${[[0,"Sem"],[.35,"Rala"],[.62,"Curta"],[.95,"Cheia"]].map(([o,l])=>`<button data-v="${o}" aria-pressed="${Math.abs((n.barba||0)-o)<.1}">${l}</button>`).join("")}</div></div><div class="campo"><span>Chuteira</span><div class="op" data-chut>${["#f5f7fa","#c9ff3d","#ff5a1f","#17171b","#2ad4ff","#ff4fa0","#1f6bff","#50555e"].map((o,l)=>`<button class="cor" style="--k:${o}" data-v="${l}" aria-label="Chuteira ${l+1}" aria-pressed="${l===t.eu.chut}"></button>`).join("")}</div></div></div></div>`);i.vit.arrasta(a.querySelector("[data-gira]")),a.querySelector("[data-volta]").onclick=()=>{i.salva(),i.ir("jogador")};let r=(o,l)=>Ue(a,o+" button",c=>{l(c.dataset.v),a.querySelectorAll(o+" button").forEach(u=>u.setAttribute("aria-pressed",u===c)),s()});r("[data-cab]",o=>n.cabelo=o),r("[data-cor]",o=>n.corCabelo=o),r("[data-barba]",o=>n.barba=+o),r("[data-chut]",o=>{t.eu.chut=+o,i.vit.modo="corpo"})}function i0(i){let{C:t,W:e}=i,n=e.D.clubes[t.clube],s=[...e.el.get(t.clube)].sort((r,o)=>o.f-r.f).slice(0,18),a=an(i,`${$n(Ot(n.n),!1,Ge(n).replace('class="','style="width:38px;height:44px" class="'))}<div class="rola"><div class="cx"><div class="comp"><span>Sal\xE1rio por jogo</span><b>${Oa(t.contrato.sal)}</b></div><div class="comp"><span>Contrato at\xE9</span><b>${t.contrato.ate}</b></div><div class="comp"><span>Saldo</span><b>${Oa(t.din)}</b></div><div class="comp"><span>Papel no time</span><b>${Xu[Fs(t,e)]}</b></div><div class="comp"><span>Fama</span><b>${Math.round(t.rep)}</b></div></div><div class="sec"><h2>Sua equipe</h2><ul class="li">${Object.keys(Oc).map(r=>{let o=t.equipe[r],l=Dc(o);return`<li><div><b>${Oc[r].n} \xB7 n\xEDvel ${o}</b><small>${Oc[r].d}</small></div><span class="d">${o<3?`<button class="bt" style="min-height:46px;padding:8px 14px" data-eq="${r}" ${t.din<l?"disabled":""}>${Oa(l)}</button>`:'<span class="tag li">M\xE1ximo</span>'}</span></li>`}).join("")}</ul></div><div class="sec"><h2>Elenco</h2><table><thead><tr><th></th><th>Jogador</th><th>Idade</th><th>Geral</th></tr></thead><tbody>${s.map(r=>`<tr><td>${r.p}</td><td>${Ot(r.c)}</td><td>${e.ano-r.a}</td><td>${Math.round(r.f)}</td></tr>`).join("")}</tbody></table></div></div>${eo(i,3)}`,"cheia");no(i,a),Ue(a,"[data-eq]",r=>{km(t,r.dataset.eq)&&(zt("moeda"),i.salva(),i0(i))})}function qy(i){let{C:t,W:e}=i,n={};for(let r of t.trofeus)(n[r.n]??=[]).push(r.ano);let s=Qu(t),a=an(i,`${$n("Hist\xF3ria",!1)}<div class="rola"><div class="nums"><div><strong>${t.tot.j}</strong><span>jogos</span></div><div><strong>${t.tot.g}</strong><span>gols</span></div><div><strong>${t.tot.a}</strong><span>assist.</span></div><div><strong>${t.tot.sel}</strong><span>sele\xE7\xE3o</span></div></div><div class="cx sec"><div class="comp"><span>Legado</span><b>${ju(s)} \xB7 ${s}</b></div></div><div class="sec"><h2>T\xEDtulos</h2>${Object.keys(n).length?`<ul class="li">${Object.entries(n).map(([r,o])=>`<li><div><b>${Ot(r)}</b><small>${o.join(", ")}</small></div><strong class="d">${o.length}</strong></li>`).join("")}</ul>`:'<p class="mu">A primeira ta\xE7a vai aparecer aqui.</p>'}</div>${t.premios.length?`<div class="sec"><h2>Pr\xEAmios</h2><ul class="li">${t.premios.map(r=>`<li><div><b>${Ot(r.n)}</b></div><span class="d mu">${r.ano}</span></li>`).join("")}</ul></div>`:""}<div class="sec"><h2>Temporadas</h2>${t.hist.length?`<table><thead><tr><th>Ano</th><th>Clube</th><th>J</th><th>G</th><th>A</th><th>Geral</th></tr></thead><tbody>${[...t.hist].reverse().map(r=>`<tr><td>${r.ano}</td><td><span class="tt">${Ge(e.D.clubes[r.cl])}${Ot(e.D.clubes[r.cl].n)}</span></td><td>${r.j}</td><td>${r.g}</td><td>${r.a}</td><td>${r.ov}</td></tr>`).join("")}</tbody></table>`:'<p class="mu">Sua primeira temporada ainda est\xE1 em andamento.</p>'}</div><div class="sec pil"><button class="bt v" data-ir="titulo">Menu principal</button>${Qe(t)>=33?'<button class="bt v r" data-apos>Anunciar aposentadoria</button>':""}</div></div>${eo(i,4)}`,"cheia");no(i,a),Ue(a,"[data-ir]",r=>i.ir(r.dataset.ir)),a.querySelector("[data-apos]")?.addEventListener("click",async()=>{await i.pergunta({tit:"Encerrar a carreira?",txt:"Esta temporada termina agora e voc\xEA n\xE3o joga mais com este atleta.",sim:"Pendurar as chuteiras",nao:"Continuar jogando"})&&(Zu(t,e),t.fim=!0,i.salva(),i.ir("fimCarreira"))})}var s0=(i,t)=>`<ul class="obj">${i.objetivos.map((e,n)=>`<li class="${t&&t[n]?"on":""}"><svg viewBox="0 0 24 24"><path d="M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6L3.400 9.800l6-.8z"/></svg>${e.t}</li>`).join("")}</ul>`;function $y(i,t){let{C:e,W:n}=i,s=i.P=Jm(e,n,t),a=an(i,`${$n("Antes do jogo")}<div class="rola"><div class="cx"><div class="comp"><b>${Ot(t.comp)}</b><span>${Ot(t.fase)}</span></div><div class="duel" style="margin-top:14px"><div>${Ge(qn(n,t.casa?t.eu:t.adv))}<b>${Ot(Wn(n,t.casa?t.eu:t.adv))}</b></div><i>\xD7</i><div>${Ge(qn(n,t.casa?t.adv:t.eu))}<b>${Ot(Wn(n,t.casa?t.adv:t.eu))}</b></div></div></div><div class="cx"><h2>Objetivos</h2>${s0(s)}</div><div class="cx"><div class="comp"><span>Seu papel hoje</span><b>${s.entra?`Entra aos ${s.entra}'`:"Titular"}</b></div><div class="comp"><span>Lances decisivos</span><b>${s.lances.length}</b></div><div class="comp"><span>Voltas de lance</span><b>${Math.min(2,e.voltas)} de ${e.voltas}</b></div>${e.energia<45?'<p style="color:var(--ver);margin-top:8px">Cansado: velocidade, drible e foco caem hoje.</p>':""}</div></div><div class="pes"><button class="bt p" data-vai>Entrar em campo</button></div>`,"cheia");a.querySelector("[data-volta]").onclick=()=>i.ir("casa"),a.querySelector("[data-vai]").onclick=()=>{zt("ok"),Jy(i,t,s)}}var Xy=(i,t,e,n)=>{let s=qn(e,t.casa?t.eu:t.adv),a=qn(e,t.casa?t.adv:t.eu),r=wn(e,t.casa?t.eu:t.adv),o=ie(t.id+3);return{casa:s,fora:a,meu:t.casa?0:1,hora:o.de(["tarde","noite","poente","noite","manha","tarde"]),porte:t.peso>=1.6||r>82?3:r>74?2:r>66?1:0,lotacao:q(.62+t.peso*.2+o()*.12,.5,.99)}};async function Jy(i,t,e){let{C:n,W:s}=i,a=qn(s,t.eu),r=qn(s,t.adv),o=t.casa?[a,r]:[r,a],l=()=>t.casa?e.g:[e.g[1],e.g[0]],u=Math.min(2,n.voltas),f=!1;In(null);let d=an(i,`<div class="tplac"><div>${Ge(o[0])}<b>${Ot(o[0].n)}</b></div><strong></strong><div>${Ge(o[1])}<b>${Ot(o[1].n)}</b></div></div><p class="tmin">0'</p><div class="tbar"><i></i>${e.lances.map(E=>`<u style="left:${E.min/93*100}%"></u>`).join("")}</div><ol class="feed" aria-live="polite"></ol><div class="pes"><button class="bt" data-ac>Acelerar</button></div>`,"cheia trans"),h=d.querySelector(".feed"),p=(E,C,L="")=>{let P=document.createElement("li");for(P.className=L,P.innerHTML=`<b>${E}'</b><span>${C}</span>`,h.prepend(P);h.children.length>14;)h.lastChild.remove()},x=()=>{let[E,C]=l();d.querySelector(".tplac strong").innerHTML=`${E}<em>\u2013</em>${C}`};x(),d.querySelector("[data-ac]").onclick=()=>{f=!0};let m=i.cenaPara(Xy(i,t,s,n));m.catch(()=>{});let g=td(n),_=[...e.fundo.map(E=>({...E,k:"gol"})),...e.txt.map(E=>({...E,k:"txt"})),...e.lances.map((E,C)=>({...E,k:"lance",i:C}))].sort((E,C)=>E.min-C.min);e.entra&&_.push({min:e.entra,k:"entra"}),_.sort((E,C)=>E.min-C.min),p(0,"Come\xE7a o jogo."),zt("apito");let T=0,M=0;i.emJogo=!0;let S=performance.now(),y=d.querySelector(".tmin"),v=d.querySelector(".tbar i");for(i.laco=E=>{Xr({on:!0,hype:.25,porte:.7},E)};T<93||M<_.length;){await Si(30);let E=performance.now(),C=Math.min(.1,(E-S)/1e3);if(S=E,i.tela!==d&&!i.noLance)return;let L=_[M];for(T+=C*(f?75:15),L&&T>=L.min&&(T=L.min),y.textContent=Math.min(90,Math.floor(T))+(T>90?"+'":"'"),v.style.width=T/93*100+"%";M<_.length&&_[M].min<=T;){let P=_[M++];if(P.k==="txt")p(P.min,Ot(P.t));else if(P.k==="entra")p(P.min,`<strong>${Ot(n.eu.camisa)}</strong> entra em campo.`);else if(P.k==="gol")e.g[P.lado]++,x(),zt("gol",{meu:!P.lado}),p(P.min,`Gol de ${Ot(P.quem)}! ${Ot(P.lado?r.n:a.n)}.`,P.lado?"gc":"gl"),await Si(f?250:850);else{p(P.min,"<strong>Lance decisivo.</strong>"),i.veu(!0,Ls[P.tipo],`${P.min}' \xB7 ${l().join(" a ")}`),i.noLance=!0;let D=await m,k=i.jogoPara(D),B=[g,...e.E0.filter(O=>O.vaga!=="GOL").slice(0,5)],U=await k.jogar({lance:{semente:P.semente,tipo:P.tipo,ataque:B,defesa:e.A0.filter(O=>["ZAG","LD","LE","VOL","MC"].includes(O.vaga)),goleiro:e.A0[0],forca:e.forca,dif:n.dif,heroiComeca:P.comeca},placar:{eu:a,ele:r,casa:t.casa,g:e.g,min:P.min+"'"},meta:e.objetivos.filter((O,X)=>!ed(e,O)).slice(-2).map(O=>O.t).join(" \xB7 "),voltas:u});if(i.noLance=!1,U.r==="abandono"){i.emJogo=!1;let[O,X]=Ku(n,s,t);i.laco=null,i.ir("pos",{j:t,R:O,i:X});return}k.S.chuteCurva=k.S.chute?.curva||0,Ym(e,e.lances[P.i],U,k.S),u-=U.voltas||0,n.voltas-=U.voltas||0,i.troca(d),i.laco=O=>Xr({on:!0,hype:.25,porte:.7},O);let V=e.lances[P.i].gol;d.querySelectorAll(".tbar u")[P.i].classList.toggle("f",!!V),x(),V?p(P.min,`Gol de ${Ot(V.quem||a.n)}!${V.golaco?" Gola\xE7o.":""}`,"gl"):p(P.min,{interceptado:"A defesa cortou.",desarme:"Perdeu na dividida.",defesa:"O goleiro salvou.",goleiro:"Bola com o goleiro.",fora:"Para fora.",impedimento:"Impedimento."}[U.r]||"O lance n\xE3o deu em nada."),S=performance.now()}}if(T>=93&&M>=_.length)break}zt("apitoLongo"),p(90,"Fim de jogo."),t.mata&&e.g[0]===e.g[1]&&(await Si(900),e.p=await Yy(i,t,e,g,await m,a,r),e.p||(e.p=Na(wn(s,t.eu),wn(s,t.adv),ie(t.id)))),i.emJogo=!1,await Si(f?300:1100);let b=Km(e),R=Fc(n,s,t,b);i.salva(),i.laco=null,i.ir("pos",{j:t,R:b,i:R,p:e})}async function Yy(i,t,e,n,s,a,r){let o=ie(t.id*3+1),l=0,c=0,u=0,f="",d=()=>t.casa?`${l} a ${c}`:`${c} a ${l}`,h=[n,...e.E0.filter(p=>p.vaga!=="GOL").slice(0,5)];for(;;){u++,i.veu(!0,`P\xEAnaltis: ${d()}`,`${f}${u}\xAA cobran\xE7a`),u>1&&await Si(1100),i.noLance=!0;let p=i.jogoPara(s),x=[...h],m=(u-1)%6;[x[0],x[m]]=[x[m],x[0]];let g=await p.jogar({lance:{semente:t.id*11+u*37>>>0,tipo:"penalti",ataque:x.slice(0,3).map((M,S)=>({...M,heroi:M.id==="eu"})),defesa:e.A0.filter(M=>M.vaga!=="GOL"),goleiro:e.A0[0],forca:e.forca,dif:i.C?.dif??1,heroiComeca:m===0,fixo:!0,soUm:!0},placar:{eu:a,ele:r,casa:t.casa,g:[l,c],min:"P\xEAn."},meta:"S\xF3 a primeira batida vale",voltas:0});if(i.noLance=!1,g.r==="abandono")return null;g.r==="gol"&&l++;let _=o()<.76;_&&c++,f=_?`${Ot(r.n)} marcou. `:`${Ot(r.n)} perdeu. `;let T=Math.max(0,5-u);if(u>=5?l!==c:l-c>T||c-l>T)break;if(u>12){l++;break}}return i.veu(!0,`P\xEAnaltis: ${d()}`,l>c?"Classifica\xE7\xE3o garantida!":"N\xE3o deu desta vez."),await Si(1900),i.veu(!1),[l,c]}function Ky(i,{j:t,R:e,i:n,p:s}){let{C:a,W:r}=i,o=qn(r,t.eu),l=qn(r,t.adv),c=t.casa?[o,l]:[l,o],u=t.casa?e.g:[e.g[1],e.g[0]],f=n.titulo?"Campe\xE3o!":n.v?"Vit\xF3ria":n.em?"Empate":"Derrota";In(n.titulo?"vitoria":"carreira"),n.titulo&&zt("taca");let d=an(i,`<div class="rola" style="padding-top:26px"><h1 class="centro" style="font-size:2rem">${f}</h1>${n.titulo?`<p class="centro" style="font-size:1.1rem;color:var(--ouro);margin-top:6px">${Ot(n.titulo)} ${a.ano}</p>`:""}<div class="res"><div class="pl">${Ge(c[0])}<strong>${u[0]}\u2013${u[1]}</strong>${Ge(c[1])}</div>${e.p?`<p class="mu">P\xEAnaltis: ${t.casa?e.p[0]:e.p[1]} a ${t.casa?e.p[1]:e.p[0]}</p>`:""}<p class="mu">${Ot(t.comp)} \xB7 ${Ot(t.fase)}</p></div>${s?`<div class="centro" style="margin:14px 0">${Bc(s.estrelas,"g")}</div><div class="cx">${s0(s,s.estrelas)}</div>`:""}${e.jogou?`<div class="nums sec"><div><strong>${to(e.nota.toFixed(1))}</strong><span>nota</span></div><div><strong>${e.meus}</strong><span>gols</span></div><div><strong>${e.assist}</strong><span>assist.</span></div><div><strong style="color:var(--li)">+${n.pe}</strong><span>evolu\xE7\xE3o</span></div></div>`:`<p class="cx centro">Voc\xEA descansou. Energia em ${Math.round(a.energia)}%.</p>`}<div class="cx sec"><div class="comp"><span>Cach\xEA</span><b>${Oa(n.din)}</b></div>${n.elim?`<div class="comp"><span>${Ot(t.comp)}</span><b style="color:var(--ver)">Eliminado</b></div>`:""}${n.classificou?`<div class="comp"><span>${Ot(t.comp)}</span><b style="color:var(--li)">Classificado</b></div>`:""}</div></div><div class="pes"><button class="bt p" data-vai>Continuar</button>${a.pe>=Zr(Math.min(...Object.values(a.eu.at)))&&e.jogou?`<button class="bt v" data-ev>Evoluir atributos (${a.pe})</button>`:""}</div>`,"cheia");s&&s.estrelas.forEach((h,p)=>h&&setTimeout(()=>zt("estrela",{i:p}),180*p+80)),n.titulo&&i.confete(o.c),i.salva(),d.querySelector("[data-vai]").onclick=()=>i.ir("casa"),d.querySelector("[data-ev]")?.addEventListener("click",()=>i.ir("jogador"))}function Zy(i){let{C:t,W:e}=i,n=t.hist.at(-1);(!n||n.ano!==t.ano)&&(n=Zu(t,e),t.prop=Gm(t,e),i.salva()),In(n.tr.length||n.pr.length?"vitoria":"carreira");let s=e.D.clubes[n.cl],a=an(i,`<div class="rola" style="padding-top:26px"><p class="mu centro">Temporada ${n.ano}</p><h1 class="centro" style="font-size:2rem;margin:4px 0 16px">${n.pos}\xBA lugar</h1><p class="centro" style="margin:-10px 0 16px">${Ot(e.D.ligas.find(r=>r.id===n.liga).nome)}</p><div class="nums"><div><strong>${n.j}</strong><span>jogos</span></div><div><strong>${n.g}</strong><span>gols</span></div><div><strong>${n.a}</strong><span>assist.</span></div><div><strong>${to(n.n)}</strong><span>nota</span></div></div>${n.sobe?'<p class="cx sec" style="color:var(--li)">Acesso \xE0 S\xE9rie A garantido.</p>':n.cai?'<p class="cx sec" style="color:var(--ver)">O clube foi rebaixado.</p>':""}${n.tr.length?`<div class="cx sec"><h2>T\xEDtulos</h2><ul class="li">${n.tr.map(r=>`<li><b>${Ot(r)}</b></li>`).join("")}</ul></div>`:""}${n.pr.length||n.rk?`<div class="cx sec"><h2>Pr\xEAmios</h2><ul class="li">${n.pr.map(r=>`<li><b>${Ot(r)}</b></li>`).join("")}${n.rk>1?`<li><div><b>${n.rk}\xBA na elei\xE7\xE3o de Melhor do Mundo</b></div></li>`:""}</ul></div>`:""}</div><div class="pes"><button class="bt p" data-vai>${Qe(t)>=40?"Encerrar a carreira":"Ver propostas"}</button></div>`,"cheia");n.tr.length&&i.confete(s.c),a.querySelector("[data-vai]").onclick=()=>{Qe(t)>=40?(t.fim=!0,i.salva(),i.ir("fimCarreira")):i.ir("mercado")}}function Qy(i){let{C:t,W:e}=i,n=t.contrato.ate<=t.ano,s=Vm(t),a=t.prop||[],r=(c,u)=>{let f=e.D.clubes[c.c];return`<div class="cx">${Ge(f)}<div><b style="font-size:1.08rem">${Ot(f.n)}</b><p class="mu pq">${Ot(e.ligas[e.ligaDe[c.c]].nome)}</p></div><dl><div><dt>Sal\xE1rio por jogo</dt><dd>${Oa(c.sal)}</dd></div><div><dt>Contrato</dt><dd>${c.anos} anos</dd></div><div><dt>For\xE7a do time</dt><dd>${Math.round(e.forca(c.c))}</dd></div></dl><button class="bt ${u?"":"p"}" data-as="${c.c}">${u?"Renovar":"Assinar"}</button></div>`},o=an(i,`${$n("Propostas",!1)}<div class="rola"><p class="mu" style="margin-bottom:12px">${n?"Seu contrato acabou. Escolha onde jogar.":`Seu contrato vai at\xE9 ${t.contrato.ate}. D\xE1 para sair agora ou ficar.`}</p><div class="prop">${r(s,!0)}${a.map(c=>r(c)).join("")}</div></div>${n?"":'<div class="pes"><button class="bt v" data-fica>Cumprir o contrato atual</button></div>'}`,"cheia"),l=()=>{let c=Wm(t,e);t.prop=null,i.salva();let u=Object.keys(c);i.ir("casa"),u.length&&i.nota(`A idade pesa: ${u.slice(0,3).map(f=>Us[f].toLowerCase()+" \u2212"+c[f]).join(", ")}`)};Ue(o,"[data-as]",c=>{let u=[s,...a].find(f=>f.c===c.dataset.as);Hm(t,u),zt("sobe"),l()}),o.querySelector("[data-fica]")?.addEventListener("click",l)}function jy(i){let{C:t,W:e}=i,n=Qu(t);In("vitoria");let s=[...t.hist].sort((o,l)=>l.g+l.a-o.g-o.a)[0],a=[...new Set(t.hist.map(o=>o.cl))],r=an(i,`<div class="rola" style="padding-top:30px"><p class="mu centro">Fim de carreira aos ${Qe(t)}</p><h1 class="centro" style="font-size:2.3rem">${Ot(t.eu.nome)}</h1><p class="centro grande" style="color:var(--li);margin:16px 0 4px">${n}</p><p class="centro">${ju(n)}</p><div class="nums sec"><div><strong>${t.tot.j}</strong><span>jogos</span></div><div><strong>${t.tot.g}</strong><span>gols</span></div><div><strong>${t.tot.a}</strong><span>assist.</span></div><div><strong>${t.trofeus.length}</strong><span>t\xEDtulos</span></div></div><div class="cx sec"><div class="comp"><span>Sele\xE7\xE3o</span><b>${t.tot.sel} jogos, ${t.tot.sg} gols</b></div>${s?`<div class="comp"><span>Melhor ano</span><b>${s.ano}: ${s.g} gols</b></div>`:""}<div class="comp"><span>Melhor geral</span><b>${Math.max(...t.hist.map(o=>o.ov))}</b></div></div><div class="cx"><h2>Clubes</h2><ul class="li">${a.map(o=>`<li>${Ge(e.D.clubes[o])}<div><b>${Ot(e.D.clubes[o].n)}</b><small>${t.hist.filter(l=>l.cl===o).map(l=>l.ano).join(", ")}</small></div></li>`).join("")}</ul></div></div><div class="pes"><button class="bt p" data-leg>Seguir com a pr\xF3xima gera\xE7\xE3o (+${Math.min(6,1+Math.floor(n/450))})</button><button class="bt v" data-ir="titulo">Menu principal</button></div>`,"cheia");Ue(r,"[data-ir]",o=>i.ir("titulo")),r.querySelector("[data-leg]").onclick=()=>{i.N=null;let o=t.eu.nome.split(" ").slice(-1)[0];i.ir("nova",{legado:Math.min(6,1+Math.floor(n/450)),filho:o})}}function Gc(i){let t=i.Q=i.Q||{a:"614",b:"1023",la:"BRA1",lb:"BRA1",dif:1,hora:"noite"},e=i.D.ligas,n=i.W0;In("menu");let s=(r,o)=>`<div class="cx"><div style="display:flex;gap:14px;align-items:center;margin-bottom:12px">${Ge(i.D.clubes[t[r]]).replace('class="','style="width:50px;height:58px" class="')}<div><h2>${Ot(i.D.clubes[t[r]].n)}</h2><p class="mu pq">${r==="a"?"Voc\xEA":"Advers\xE1rio"} \xB7 for\xE7a ${Math.round(n.forca(t[r]))}</p></div></div><div class="lin"><label class="campo"><span>Liga</span><select data-l="${o}">${e.map(l=>`<option value="${l.id}" ${l.id===t[o]?"selected":""}>${Ot(l.nome)}</option>`).join("")}</select></label><label class="campo"><span>Time</span><select data-t="${r}">${[...e.find(l=>l.id===t[o]).clubes].sort((l,c)=>i.D.clubes[l].n.localeCompare(i.D.clubes[c].n,"pt")).map(l=>`<option value="${l}" ${l===t[r]?"selected":""}>${Ot(i.D.clubes[l].n)}</option>`).join("")}</select></label></div></div>`,a=an(i,`${$n("Amistoso")}<div class="rola">${s("a","la")}${s("b","lb")}<div class="cx pil"><div class="campo"><span>Dificuldade</span><div class="op" data-dif>${Nc.map((r,o)=>`<button data-v="${o}" aria-pressed="${o===t.dif}">${r}</button>`).join("")}</div></div><div class="campo"><span>Hor\xE1rio</span><div class="op" data-hora>${[["manha","Manh\xE3"],["tarde","Tarde"],["poente","Fim de tarde"],["noite","Noite"]].map(([r,o])=>`<button data-v="${r}" aria-pressed="${r===t.hora}">${o}</button>`).join("")}</div></div></div></div><div class="pes"><button class="bt p" data-vai>Jogar 5 lances</button></div>`,"cheia");a.querySelector("[data-volta]").onclick=()=>i.ir("titulo"),a.querySelectorAll("select").forEach(r=>r.onchange=()=>{r.dataset.l?(t[r.dataset.l]=r.value,t[r.dataset.l==="la"?"a":"b"]=e.find(o=>o.id===r.value).clubes[0]):t[r.dataset.t]=r.value,Gc(i)}),Ue(a,"[data-dif] button",r=>{t.dif=+r.dataset.v,Gc(i)}),Ue(a,"[data-hora] button",r=>{t.hora=r.dataset.v,Gc(i)}),a.querySelector("[data-vai]").onclick=async()=>{if(t.a===t.b){zt("nao"),i.nota("Escolha dois times diferentes");return}zt("ok");let r=i.D.clubes[t.a],o=i.D.clubes[t.b],l=Gi(n,t.a,n.ano),c=Gi(n,t.b,n.ano),u=Math.random()*1e9|0,f=ie(u),d=[0,0],h=f.peso;In(null),i.veu(!0,`${r.n} \xD7 ${o.n}`,"Preparando o est\xE1dio"),i.noLance=!0;let p=n.forca(t.a),x=await i.cenaPara({casa:r,fora:o,meu:0,hora:t.hora,porte:p>82?3:p>74?2:p>66?1:0,lotacao:.95}),m=i.jogoPara(x),g=["meia","contra","ponta","cara","sobra","falta","escanteio","lancamento"],_=l.filter(M=>M.vaga!=="GOL").slice(0,6).map((M,S)=>({...M,heroi:S===0}));for(let M=0;M<5;M++){let S=g.splice(f.int(0,g.length-1),1)[0],y=[14,31,52,70,86][M];M&&i.veu(!0,Ls[S],`${y}' \xB7 ${d.join(" a ")}`),M&&f()<q(.24+(n.forca(t.b)-p)*.02,.08,.5)&&(d[1]++,i.nota(`${o.n} marcou no intervalo entre os lances`));let v=await m.jogar({lance:{semente:u+M*991,tipo:S,ataque:_,defesa:c.filter(b=>["ZAG","LD","LE","VOL","MC"].includes(b.vaga)),goleiro:c[0],forca:q((n.forca(t.b)-58)/33),dif:t.dif,heroiComeca:f()<.5},placar:{eu:r,ele:o,casa:!0,g:d,min:y+"'"},meta:`Lance ${M+1} de 5`,voltas:M===0?1:0});if(v.r==="abandono"){i.noLance=!1,i.ir("titulo");return}v.r==="gol"&&d[0]++}i.noLance=!1;let T=an(i,`<div class="rola" style="padding-top:60px"><h1 class="centro" style="font-size:2rem">${d[0]>d[1]?"Vit\xF3ria":d[0]<d[1]?"Derrota":"Empate"}</h1><div class="res"><div class="pl">${Ge(r)}<strong>${d[0]}\u2013${d[1]}</strong>${Ge(o)}</div></div></div><div class="pes"><button class="bt p" data-de>Jogar de novo</button><button class="bt v" data-me>Menu principal</button></div>`,"cheia");T.querySelector("[data-de]").onclick=()=>i.ir("rapido"),T.querySelector("[data-me]").onclick=()=>i.ir("titulo")}}function tM(i){let t=i.des;In("menu");let e=Object.values(t).reduce((s,a)=>s+a.filter(Boolean).length,0),n=an(i,`${$n("Desafios",!0,`<span class="tag">${e} de ${kc.length*3} estrelas</span>`)}<div class="rola"><div class="gradeD">${kc.map((s,a)=>{let r=a===0||e>=a*1.2;return`<button data-i="${a}" class="${r?"":"fechado"}" ${r?"":"disabled"}><span class="nx">${a+1}</span><b>${s.n}</b><small>${r?s.d:`Abre com ${Math.ceil(a*1.2)} estrelas`}</small>${Bc(t[a]||[0,0,0])}</button>`}).join("")}</div></div>`,"cheia");n.querySelector("[data-volta]").onclick=()=>i.ir("titulo"),Ue(n,"[data-i]",s=>eM(i,+s.dataset.i))}async function eM(i,t){let e=kc[t];zt("ok");let n=[0,1,2].map(a=>[e.e[a*2],e.e[a*2+1]]);In(null);let s=0;for(;;){i.veu(!0,e.n,n.map(_=>_[0]).join(" \xB7 ")),i.noLance=!0;let a=["131","418","281","583","614","1023"],r=i.D.clubes[a[t%6]]||i.D.clubes[614],o=i.D.clubes[a[(t+3)%6]]||i.D.clubes[1023],l=_=>({vel:_,fin:_,pas:_,dri:_,cur:_,frz:_,cab:_,fol:_,frc:_,des:_,gol:_}),c=await i.cenaPara({casa:r,fora:o,meu:0,hora:["tarde","noite","poente","manha"][t%4],porte:Math.min(3,1+(t/5|0)),lotacao:.95}),u=i.W0,f=Gi(u,Object.keys(i.D.clubes).find(_=>i.D.clubes[_]===r),u.ano).filter(_=>_.vaga!=="GOL").slice(0,6).map((_,T)=>({..._,at:l(e.at),heroi:T===0})),d=Gi(u,Object.keys(i.D.clubes).find(_=>i.D.clubes[_]===o),u.ano).map(_=>({..._,at:l(Math.round(58+e.f*34))})),h=i.jogoPara(c),p=await h.jogar({lance:{semente:t*1e3+7+s*31,tipo:e.t,ataque:f,defesa:d.filter(_=>["ZAG","LD","LE","VOL","MC"].includes(_.vaga)),goleiro:d[0],forca:e.f,dif:1,heroiComeca:e.t!=="sobra"},placar:{eu:r,ele:o,casa:!0,g:[0,0],min:"90'"},meta:n.map(_=>_[0]).join(" \xB7 "),voltas:0});if(i.noLance=!1,p.r==="abandono")return i.ir("desafios");p.curva=h.S.chute?.curva,p.reb=(h.S.defesas||0)>0;let x=n.map(_=>!!_[1](p)),m=i.des[t]||[0,0,0];i.des[t]=m.map((_,T)=>_||x[T]?1:0),i.salvaDes(),x[0]&&x.forEach((_,T)=>_&&setTimeout(()=>zt("estrela",{i:T}),180*T));let g=await i.pergunta({tit:x[0]?"Desafio cumprido":"N\xE3o foi desta vez",html:`<div class="centro">${Bc(x,"g")}</div><ul class="obj">${n.map((_,T)=>`<li class="${x[T]?"on":""}"><svg viewBox="0 0 24 24"><path d="M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6L3.400 9.800l6-.8z"/></svg>${_[0]}</li>`).join("")}</ul>`,sim:"Tentar de novo",nao:"Voltar aos desafios",par:!0});if(s++,!g)return i.ir("desafios")}}function a0(i){let t=i.C;In("menu");let e=an(i,`${$n("Treino livre")}<div class="rola"><p class="mu" style="margin-bottom:14px">Repita um tipo de lance quantas vezes quiser. ${t?"Seu jogador entra com os atributos atuais.":""}</p><div class="op" data-dif style="margin-bottom:16px">${Nc.map((n,s)=>`<button data-v="${s}" aria-pressed="${s===(i.trD??0)}">${n}</button>`).join("")}</div><div class="li">${Object.entries(Ls).map(([n,s])=>`<button data-t="${n}"><div><b>${s}</b></div><span class="d">${za("seta")}</span></button>`).join("")}</div></div>`,"cheia");e.querySelector("[data-volta]").onclick=()=>i.ir("titulo"),Ue(e,"[data-dif] button",n=>{i.trD=+n.dataset.v,a0(i)}),Ue(e,"[data-t]",n=>r0(i,n.dataset.t))}async function r0(i,t,e=Math.random()*1e9|0,n){zt("ok"),In(null);let s=i.C,a=s?i.W:i.W0,r=s?s.clube:"614",o=r==="1023"?"614":"1023",l=i.D.clubes[r],c=i.D.clubes[o];i.veu(!0,Ls[t],"Treino livre"),i.noLance=!0;let u=await i.cenaPara({casa:l,fora:c,meu:0,hora:n||"tarde",porte:2,lotacao:.8}),f=i.jogoPara(u),d=Gi(a,r,a.ano).filter(g=>g.vaga!=="GOL").slice(0,6),h=s?[td(s),...d.slice(0,5)]:d.map((g,_)=>({...g,heroi:_===0})),p=Gi(a,o,a.ano),x=0,m=0;for(;;){let g=await f.jogar({lance:{semente:e+m*7919,tipo:t,ataque:h,defesa:p.filter(_=>["ZAG","LD","LE","VOL","MC"].includes(_.vaga)),goleiro:p[0],forca:.55,dif:i.trD??0,heroiComeca:m%2===0},placar:{eu:l,ele:c,casa:!0,g:[x,0],min:"Treino"},meta:m?`${x} de ${m} convertidos`:"",voltas:0});if(g.r==="abandono")return i.noLance=!1,i.ir("treino");m++,g.r==="gol"&&x++}}function Vc(i){let t=i.cfg,e=(a,r)=>`<div class="aj"><span>${r}</span><button class="lig" role="switch" aria-label="${r}" aria-checked="${!!t[a]}" data-lig="${a}"></button></div>`,n=an(i,`${$n("Ajustes")}<div class="rola"><div class="cx"><h2>Imagem</h2><div class="campo" style="margin-top:12px"><div class="op" data-q>${[[-1,"Autom\xE1tica"],[0,"Leve"],[1,"M\xE9dia"],[2,"Alta"]].map(([a,r])=>`<button data-v="${a}" aria-pressed="${a===t.q}">${r}</button>`).join("")}</div><p class="mu pq">Em uso: ${["leve","m\xE9dia","alta"][i.q]}. Mudar aqui reinicia o est\xE1dio.</p></div></div><div class="cx"><h2>Som</h2><div class="aj"><label for="vs">Efeitos e torcida</label><input id="vs" type="range" min="0" max="100" value="${t.som*100}"></div><div class="aj"><label for="vm">M\xFAsica</label><input id="vm" type="range" min="0" max="100" value="${t.mus*100}"></div>${e("voz","Narra\xE7\xE3o em portugu\xEAs")}${e("vib","Vibra\xE7\xE3o")}</div><div class="cx"><h2>Dados e cr\xE9ditos</h2><p class="mu pq" style="margin-top:8px">Nomes, idades e clubes v\xEAm de bases p\xFAblicas, com o retrato de meados de 2026 e as transfer\xEAncias conhecidas at\xE9 dezembro. As notas s\xE3o c\xE1lculo pr\xF3prio do jogo. Escudos e rostos s\xE3o desenhos do jogo, sem v\xEDnculo com clubes, ligas ou atletas. Lista completa em CREDITOS.md no reposit\xF3rio.</p></div><div class="cx pil"><button class="bt v" data-dicas>Ver as dicas de novo</button>${i.C?'<button class="bt v r" data-apaga>Apagar a carreira</button>':""}</div></div>`,"cheia");n.querySelector("[data-volta]").onclick=()=>i.ir("titulo"),Ue(n,"[data-lig]",a=>{t[a.dataset.lig]=t[a.dataset.lig]?0:1,i.salvaCfg(),Vc(i)}),Ue(n,"[data-q] button",a=>{t.q=+a.dataset.v,i.salvaCfg(),i.defineQ(),Vc(i)});let s=(a,r)=>n.querySelector(a).oninput=o=>{t[r]=o.target.value/100,i.salvaCfg()};s("#vs","som"),s("#vm","mus"),n.querySelector("[data-dicas]").onclick=()=>{i.dicas={},i.salvaDicas(),i.nota("As dicas voltam no pr\xF3ximo lance")},n.querySelector("[data-apaga]")?.addEventListener("click",async()=>{await i.pergunta({tit:"Apagar a carreira?",txt:"N\xE3o d\xE1 para desfazer.",sim:"Apagar",nao:"Cancelar"})&&(i.C=null,i.W=null,localStorage.removeItem("scoremaster.v1"),Vc(i))})}var wi=i=>document.querySelector(i),Wc=(i,t)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},qc=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},id=class{constructor(){this.tela=null,this.raiz=wi("#raiz"),this.cv=wi("#tela"),this.tela2=this.cv,this.cfg={som:.9,mus:.5,voz:1,vib:1,q:-1,...Wc("scoremaster.cfg",{})},this.dicas=Wc("scoremaster.dicas",{}),this.des=Wc("scoremaster.desafios",{}),this.C=null,this.laco=null,this.vitSem=[11,42,77,105,203][new Date().getDate()%5],this.vitClube=["614","1023","199","131","418","221"][new Date().getDate()%6]}async iniciar(){let t=wi("#abertura .barra i"),e=(l,c)=>{t.style.width=l*100+"%",c&&(wi("#abertura p").textContent=c)},n=this.R=new ac({canvas:this.cv,antialias:!0,powerPreference:"high-performance",stencil:!1});n.info.autoReset=!1,n.shadowMap.enabled=!0,n.shadowMap.type=Ss,n.outputColorSpace=Fe,this.cv.addEventListener("webglcontextlost",l=>{l.preventDefault(),location.reload()}),this.defineQ(),e(.08);let s=[document.fonts.load("800 20px Archivo").catch(()=>{}),yp("assets/jogador.bin"),Pp("assets/movimentos.bin"),Eu(),Or(),fetch("assets/dados.json").then(l=>{if(!l.ok)throw Error("dados");return l.json()}).then(l=>this.D=l)],a=0;s.forEach(l=>l.then(()=>e(.08+.72*(++a/s.length)))),await Promise.all(s),e(.85,"Montando elencos"),await Si(20),this.W0=new Ia(this.D,7);let r=Wc("scoremaster.v1",null);if(r&&r.v===1&&r.T)try{this.C=r,this.W=Uc(this.D,r)}catch(l){console.error(l),this.C=null}e(.95),this.vit=new Cc(n,this.q),this.mede(),addEventListener("resize",()=>this.mede()),screen.orientation?.addEventListener?.("change",()=>setTimeout(()=>this.mede(),150));let o=()=>{gm({som:this.cfg.som,mus:this.cfg.mus,voz:this.cfg.voz})};addEventListener("pointerdown",o,{passive:!0}),addEventListener("keydown",o),document.addEventListener("visibilitychange",()=>{document.hidden?(vm(),this.salva()):(xm(),this.ult=0)}),this.salvaCfg(),this.ir(new URLSearchParams(location.search).get("tela")||"titulo"),await Si(60),wi("#abertura")?.remove(),requestAnimationFrame(l=>this.gira(l)),"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").then(l=>{l.addEventListener("updatefound",()=>{let c=l.installing;c?.addEventListener("statechange",()=>{c.state==="installed"&&navigator.serviceWorker.controller&&(this.nova=c,this.nota("Vers\xE3o nova pronta. Reabra o jogo para usar."))})})}).catch(()=>{}),this.instala()}instala(){addEventListener("beforeinstallprompt",t=>{t.preventDefault(),this.inst=t})}defineQ(){let t=this.cfg.q;if(t<0){let e=navigator.deviceMemory||4,n=navigator.hardwareConcurrency||4,s=this.gpu??=(()=>{try{let r=this.R.getContext(),o=r.getExtension("WEBGL_debug_renderer_info");return o?r.getParameter(o.UNMASKED_RENDERER_WEBGL):""}catch{return""}})();t=/Adreno.*(7[3-9]\d|8\d\d)|Apple|Mali-G7[1-9]\d|Immortalis|RTX|GTX|Radeon/i.test(s)&&e>=6?2:e<=3||n<=4?0:1}t!==this.q&&(this.q=t,this.limpaCena()),this.px=Math.min(devicePixelRatio||1,[1.25,1.6,2][t]),this.esc=1,this.I=new gc(this.R,t),this.mede()}get telaBox(){return this.cv}mede(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.R.setPixelRatio(this.px*this.esc),this.R.setSize(t,e,!1),this.jogo?.medida()}gira(t){if(requestAnimationFrame(s=>this.gira(s)),document.hidden)return;let e=Math.min(.05,this.ult?(t-this.ult)/1e3:.016),n=this.ult?t-this.ult:16;if(this.ult=t,!this.congela){try{this.R.info.reset(),this.laco&&this.laco(e);let s=this.tela?.classList.contains("cheia");!this.noLance&&!s?this.vit.quadro(e,this.w,this.h):!this.laco&&!s&&this.vit.quadro(e,this.w,this.h)}catch(s){this.errou||(this.errou=1,console.error(s))}this.noLance&&this.laco&&n<200&&(this.mt=(this.mt??16)*.94+n*.06,this.ct=(this.ct||0)+1,this.ct>45&&(this.mt>24&&this.esc>.55?(this.esc=Math.max(.55,this.esc-.12),this.ct=0,this.mede()):this.mt<17.5&&this.esc<1&&this.ct>240&&(this.esc=Math.min(1,this.esc+.08),this.ct=0,this.mede())))}}ir(t,e){_m(),(Hc[t]||nd)(this,e)}troca(t){this.tela&&this.tela!==t&&this.tela.remove(),this.tela=t,t.style.display="",t.isConnected||this.raiz.prepend(t)}limpaCena(){this.jogo&&(this.jogo.descartar(),this.jogo=null),this.cena&&(this.cena.descartar(),this.cena=null,this.cenaK=null)}async cenaPara(t){let e=[t.casa.n,t.fora.n,t.meu,t.hora,t.porte,this.q].join();if(this.cenaK===e&&this.cena)return this.cena;this.limpaCena(),this.cenaK=e;let n=await xc.criar(this.R,this.I,{...t,q:this.q},s=>this.prog(s*.7));return this.cenaK!==e?(n.descartar(),this.cena):this.cena=n}jogoPara(t){return this.tela&&this.tela.remove(),this.jogo&&this.jogo.cena===t?(this.jogo.medida(),this.jogo):(this.jogo?.descartar(),this.jogo=new Ec(this,t))}get telaEl(){return this.cv}veu(t,e="",n=""){let s=wi(".veu");t?(s||(s=document.createElement("div"),s.className="veu off",this.raiz.append(s),s.offsetWidth),s.innerHTML=`<h2>${e}</h2><p class="mu">${n}</p><div class="barra"><i></i></div>`,s.classList.remove("off")):s&&(s.classList.add("off"),setTimeout(()=>s.classList.contains("off")&&s.remove(),300))}prog(t){let e=wi(".veu .barra i");e&&(e.style.width=t*100+"%")}pergunta({tit:t,txt:e="",html:n="",sim:s,nao:a,par:r}){return new Promise(o=>{let l=document.createElement("div");l.className="modal",l.innerHTML=`<div role="dialog" aria-modal="true"><h2>${t}</h2>${e?`<p>${e}</p>`:""}${n}<button class="bt p" data-s>${s}</button><button class="bt ${r?"":"v"}" data-n>${a}</button></div>`,this.raiz.append(l);let c=u=>{zt("toque"),l.remove(),o(u)};l.querySelector("[data-s]").onclick=()=>c(!0),l.querySelector("[data-n]").onclick=()=>c(!1)})}menuPausa(t){return this.congela=!0,new Promise(e=>{let n=a=>{this.congela=!1,e(a)},s=document.createElement("div");s.className="modal",s.innerHTML=`<div role="dialog" aria-modal="true"><h2>Pausa</h2><p>${t.meta||""}</p><button class="bt p" data-c>Continuar</button><button class="bt v r" data-s>${this.emJogo?"Sair e simular o resto":"Sair"}</button></div>`,this.raiz.append(s),s.querySelector("[data-c]").onclick=()=>{s.remove(),n("")},s.querySelector("[data-s]").onclick=()=>{s.remove(),n("sair")}})}nota(t){let e=wi(".nota");e||(e=document.createElement("div"),e.className="nota",e.setAttribute("role","status"),this.raiz.append(e)),e.textContent=t,e.classList.add("on"),clearTimeout(this.tn),this.tn=setTimeout(()=>e.classList.remove("on"),3200)}confete(t){let e=wi(".confete");e?.remove(),e=document.createElement("canvas"),e.className="confete",this.raiz.append(e);let n=e.width=this.w,s=e.height=this.h,a=e.getContext("2d"),r=Array.from({length:110},()=>({x:Math.random()*n,y:-Math.random()*s*.6,v:120+Math.random()*190,a:Math.random()*7,r:2+Math.random()*5,l:5+Math.random()*8,c:t[Math.random()*t.length|0],s:Math.random()*2-1})),o=performance.now(),l=o,c=u=>{let f=Math.min(.05,(u-l)/1e3);l=u,a.clearRect(0,0,n,s);for(let d of r)d.y+=d.v*f,d.x+=Math.sin(u/400+d.a)*34*f,d.a+=f*5,a.save(),a.translate(d.x,d.y),a.rotate(d.a),a.fillStyle=d.c,a.fillRect(-d.r,-d.l/2*Math.abs(Math.cos(d.a*1.3)),d.r*2,d.l*Math.abs(Math.cos(d.a*1.3))),a.restore();u-o<4200?requestAnimationFrame(c):e.remove()};requestAnimationFrame(c)}salva(){this.C&&qc("scoremaster.v1",this.C)}salvaCfg(){qc("scoremaster.cfg",this.cfg),Uu({som:this.cfg.som,mus:this.cfg.mus,voz:this.cfg.voz}),Ra.vibra=!!this.cfg.vib,Ra.narra=!!this.cfg.voz}salvaDicas(){qc("scoremaster.dicas",this.dicas)}salvaDes(){qc("scoremaster.desafios",this.des)}};Object.assign(globalThis,{__telas:Hc});Wp("assets/tex/");var o0=new id;window.__app=o0;o0.iniciar().catch(i=>{console.error(i);let t=wi("#abertura p");t&&(t.textContent="N\xE3o abriu: "+i.message+". Recarregue a p\xE1gina.")});
