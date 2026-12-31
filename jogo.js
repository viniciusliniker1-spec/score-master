var F0=Object.defineProperty;var z0=(i,t)=>{for(var e in t)F0(i,e,{get:t[e],enumerable:!0})};var Af=0,iu=1,Ef=2;var Ks=1,Rf=2,Ba=3,Oi=0,rn=1,Re=2,Zs=0,ka=1,Xr=2,su=3,au=4,Cf=5;var Qs=100,Pf=101,If=102,Lf=103,Df=104,Nf=200,Uf=201,Ff=202,zf=203,ru=204,ou=205,Of=206,Bf=207,kf=208,Gf=209,Vf=210,Hf=211,Wf=212,$f=213,qf=214,ol=0,ll=1,cl=2,Ra=3,hl=4,ul=5,dl=6,fl=7,Ol=0,Xf=1,Jf=2,Qn=0,lu=1,cu=2,hu=3,Ga=4,uu=5,du=6,fu=7,Jh="attached",Yf="detached",pu=300,es=301,Ss=302,Jr=303,Yr=304,Dn=1e3,ci=1001,pl=1002,Ge=1003,Bl=1004;var mu=1005;var nn=1006,Kf=1007;var ns=1008;var Gn=1009,gu=1010,vu=1011,Va=1012,kl=1013,jn=1014,Vn=1015,Hn=1016,Gl=1017,Vl=1018,js=1020,xu=35902,_u=35899,yu=1021,Mu=1022,ui=1023,Ni=1026,Bi=1027,Hl=1028,Wl=1029,Ts=1030,$l=1031;var ql=1033,Kr=33776,Zr=33777,Qr=33778,jr=33779,Xl=35840,Jl=35841,Yl=35842,Kl=35843,Zl=36196,Ql=37492,jl=37496,tc=37488,ec=37489,to=37490,nc=37491,ic=37808,sc=37809,ac=37810,rc=37811,oc=37812,lc=37813,cc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,vc=36492,xc=36494,_c=36495,yc=36283,Mc=36284,eo=36285,bc=36286;var br=2300,ml=2301,al=2302,Yh=2303,Kh=2400,Zh=2401,Qh=2402;var Zf=3200;var no=0,Qf=1,Un="",Ue="srgb",Sr="srgb-linear",Tr="linear",we="srgb";var rl=7680;var jf=519,tp=512,ep=513,np=514,bu=515,ip=516,sp=517,Su=518,Tu=519,wu=35044;var Au="300 es",hi=2e3,Ca=2001;function O0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var B0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(B0.Float16Array=Float16Array);function k0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=wr("canvas");return i.style.display="block",i}var Gd={},Pa=null;function Ar(...i){let t="THREE."+i.shift();Pa?Pa("log",t,...i):console.log(t,...i)}function rp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=rp(i);let t="THREE."+i.shift();if(Pa)Pa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=rp(i);let t="THREE."+i.shift();if(Pa)Pa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Di(...i){let t=i.join(" ");t in Gd||(Gd[t]=!0,Wt(...i))}function op(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}var lp={[ol]:ol,[cl]:dl,[hl]:hl,[Ra]:ul,[ll]:ll,[dl]:cl,[fl]:fl,[ul]:Ra},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xh=Math.PI/180,gl=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function G0(i,t){return(i%t+t)%t}function _h(i,t,e){return(1-e)*i+e*t}function Sc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Lu=class Lu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lu.prototype.isVector2=!0;var Lt=Lu,Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=a[r+0],h=a[r+1],p=a[r+2],v=a[r+3];if(f!==v||l!==d||c!==h||u!==p){let m=l*d+c*h+u*p+f*v;m<0&&(d=-d,h=-h,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+d*o,c=c*g+h*o,u=u*g+p*o,f=f*g+v*o}else{l=l*g+d*o,c=c*g+h*o,u=u*g+p*o,f=f*g+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,r){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=a[r],d=a[r+1],h=a[r+2],p=a[r+3];return t[e]=o*p+u*f+l*h-c*d,t[e+1]=l*p+u*d+c*f-o*h,t[e+2]=c*p+u*h+o*d-l*f,t[e+3]=u*p-o*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(a/2),d=l(n/2),h=l(s/2),p=l(a/2);switch(r){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(a-c)*h,this._z=(r-s)*h}else if(n>o&&n>f){let h=2*Math.sqrt(1+n-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(a+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-n-f);this._w=(a-c)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-o);this._w=(r-s)/h,this._x=(a+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-n*c,this._z=a*u+r*c+n*l-s*o,this._w=r*u-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Du=class Du{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),u=2*(o*e-a*s),f=2*(a*n-r*e);return this.x=e+l*c+r*f-o*u,this.y=n+l*u+o*c-a*f,this.z=s+l*f+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Du.prototype.isVector3=!0;var k=Du,yh=new k,Vd=new Ve,Nu=class Nu{constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=a,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],S=s[4],M=s[7],T=s[2],y=s[5],x=s[8];return a[0]=r*v+o*_+l*T,a[3]=r*m+o*S+l*y,a[6]=r*g+o*M+l*x,a[1]=c*v+u*_+f*T,a[4]=c*m+u*S+f*y,a[7]=c*g+u*M+f*x,a[2]=d*v+h*_+p*T,a[5]=d*m+h*S+p*y,a[8]=d*g+h*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*a*u+n*o*l+s*a*c-s*r*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*r-o*c,d=o*l-u*a,h=c*a-r*l,p=e*f+n*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*r)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*a-o*e)*v,t[6]=h*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nu.prototype.isMatrix3=!0;var te=Nu,Mh=new te,Hd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===we&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===we&&(s.r=Ea(s.r),s.g=Ea(s.g),s.b=Ea(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:t,whitePoint:n,transfer:Tr,toXYZ:Hd,fromXYZ:Wd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Hd,fromXYZ:Wd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}var xe=V0();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ea(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ca,vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ca===void 0&&(ca=wr("canvas")),ca.width=t.width,ca.height=t.height;let s=ca.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ca}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ji(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H0=0,Ia=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(bh(s[r].image)):a.push(bh(s[r]))}else a=bh(s);n.url=a}return e||(t.images[this.uuid]=n),n}};function bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var W0=0,Sh=new k,Ke=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,a=nn,r=ns,o=ui,l=Gn,c=i.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ws(),this.name="",this.source=new Ia(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=pu;Ke.DEFAULT_ANISOTROPY=1;var Uu=class Uu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(h+1)/2,T=(g+1)/2,y=(u+d)/4,x=(f+v)/4,b=(p+m)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(S),s=y/n,a=x/n):M>T?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=y/s,a=b/s):T<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),n=x/a,s=b/a),this.set(n,s,a,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-v)/_,this.z=(d-u)/_,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uu.prototype.isVector4=!0;var ye=Uu,xl=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Ke({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ia(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Er=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zl=class zl{constructor(t,e,n,s,a,r,o,l,c,u,f,d,h,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,u,f,d,h,p,v,m)}set(t,e,n,s,a,r,o,l,c,u,f,d,h,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ha.setFromMatrixColumn(t,0).length(),a=1/ha.setFromMatrixColumn(t,1).length(),r=1/ha.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let d=r*u,h=r*f,p=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+p*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=p+h*c,e[10]=r*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,p=c*u,v=c*f;e[0]=d+v*o,e[4]=p*o-h,e[8]=r*c,e[1]=r*f,e[5]=r*u,e[9]=-o,e[2]=h*o-p,e[6]=v+d*o,e[10]=r*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,p=c*u,v=c*f;e[0]=d-v*o,e[4]=-r*f,e[8]=p+h*o,e[1]=h+p*o,e[5]=r*u,e[9]=v-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let d=r*u,h=r*f,p=o*u,v=o*f;e[0]=l*u,e[4]=p*c-h,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=h*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,h=r*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-d*f,e[8]=p*f+h,e[1]=f,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*f+p,e[10]=d-v*f}else if(t.order==="XZY"){let d=r*l,h=r*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+v,e[5]=r*u,e[9]=h*f-p,e[2]=p*f-h,e[6]=o*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($0,t,q0)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ps.crossVectors(n,Jn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ps.crossVectors(n,Jn)),ps.normalize(),Co.crossVectors(Jn,ps),s[0]=ps.x,s[4]=Co.x,s[8]=Jn.x,s[1]=ps.y,s[5]=Co.y,s[9]=Jn.y,s[2]=ps.z,s[6]=Co.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],S=n[7],M=n[11],T=n[15],y=s[0],x=s[4],b=s[8],R=s[12],A=s[1],C=s[5],D=s[9],P=s[13],N=s[2],U=s[6],L=s[10],F=s[14],O=s[3],H=s[7],G=s[11],q=s[15];return a[0]=r*y+o*A+l*N+c*O,a[4]=r*x+o*C+l*U+c*H,a[8]=r*b+o*D+l*L+c*G,a[12]=r*R+o*P+l*F+c*q,a[1]=u*y+f*A+d*N+h*O,a[5]=u*x+f*C+d*U+h*H,a[9]=u*b+f*D+d*L+h*G,a[13]=u*R+f*P+d*F+h*q,a[2]=p*y+v*A+m*N+g*O,a[6]=p*x+v*C+m*U+g*H,a[10]=p*b+v*D+m*L+g*G,a[14]=p*R+v*P+m*F+g*q,a[3]=_*y+S*A+M*N+T*O,a[7]=_*x+S*C+M*U+T*H,a[11]=_*b+S*D+M*L+T*G,a[15]=_*R+S*P+M*F+T*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*h-c*d,S=o*h-c*f,M=o*d-l*f,T=r*h-c*u,y=r*d-l*u,x=r*f-o*u;return e*(v*_-m*S+g*M)-n*(p*_-m*T+g*y)+s*(p*S-v*T+g*x)-a*(p*M-v*y+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(r*u-o*c)-n*(a*u-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*r,S=e*l-s*r,M=e*c-a*r,T=n*l-s*o,y=n*c-a*o,x=s*c-a*l,b=u*v-f*p,R=u*m-d*p,A=u*g-h*p,C=f*m-d*v,D=f*g-h*v,P=d*g-h*m,N=_*P-S*D+M*C+T*A-y*R+x*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(o*P-l*D+c*C)*U,t[1]=(s*D-n*P-a*C)*U,t[2]=(v*x-m*y+g*T)*U,t[3]=(d*y-f*x-h*T)*U,t[4]=(l*A-r*P-c*R)*U,t[5]=(e*P-s*A+a*R)*U,t[6]=(m*M-p*x-g*S)*U,t[7]=(u*x-d*M+h*S)*U,t[8]=(r*D-o*A+c*b)*U,t[9]=(n*A-e*D-a*b)*U,t[10]=(p*y-v*M+g*_)*U,t[11]=(f*M-u*y-h*_)*U,t[12]=(o*R-r*C-l*b)*U,t[13]=(e*C-n*R+s*b)*U,t[14]=(v*S-p*T-m*_)*U,t[15]=(u*T-f*S+d*_)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,u=r+r,f=o+o,d=a*c,h=a*u,p=a*f,v=r*u,m=r*f,g=o*f,_=l*c,S=l*u,M=l*f,T=n.x,y=n.y,x=n.z;return s[0]=(1-(v+g))*T,s[1]=(h+M)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(h-M)*y,s[5]=(1-(d+g))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(p+S)*x,s[9]=(m-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=ha.set(s[0],s[1],s[2]).length(),o=ha.set(s[4],s[5],s[6]).length(),l=ha.set(s[8],s[9],s[10]).length();a<0&&(r=-r),yi.copy(this);let c=1/r,u=1/o,f=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,e.setFromRotationMatrix(yi),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=hi,l=!1){let c=this.elements,u=2*a/(e-t),f=2*a/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),p,v;if(l)p=a/(r-a),v=r*a/(r-a);else if(o===hi)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Ca)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=hi,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),h=-(n+s)/(n-s),p,v;if(l)p=1/(r-a),v=r/(r-a);else if(o===hi)p=-2/(r-a),v=-(r+a)/(r-a);else if(o===Ca)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zl.prototype.isMatrix4=!0;var Xt=zl,ha=new k,yi=new Xt,$0=new k(0,0,0),q0=new k(1,1,1),ps=new k,Co=new k,Jn=new k,$d=new Xt,qd=new Ve,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qd.setFromEuler(this),this.setFromQuaternion(qd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X0=0,Xd=new k,ua=new Ve,Ji=new Xt,Po=new k,ur=new k,J0=new k,Y0=new Ve,Jd=new k(1,0,0),Yd=new k(0,1,0),Kd=new k(0,0,1),Zd={type:"added"},K0={type:"removed"},da={type:"childadded",child:null},Th={type:"childremoved",child:null},wh=!0,Ah=!0,fn=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Tn,n=new Ve,s=new k(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new te}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=wh,this.matrixWorldAutoUpdate=Ah,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ua.setFromAxisAngle(t,e),this.quaternion.multiply(ua),this}rotateOnWorldAxis(t,e){return ua.setFromAxisAngle(t,e),this.quaternion.premultiply(ua),this}rotateX(t){return this.rotateOnAxis(Jd,t)}rotateY(t){return this.rotateOnAxis(Yd,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return Xd.copy(t).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jd,t)}translateY(t){return this.translateOnAxis(Yd,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ur,Po,this.up):Ji.lookAt(Po,ur,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),ua.setFromRotationMatrix(Ji),this.quaternion.premultiply(ua.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zd),da.child=t,this.dispatchEvent(da),da.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(K0),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zd),da.child=t,this.dispatchEvent(da),da.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,J0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),f=r(t.shapes),d=r(t.skeletons),h=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah=t}};fn.DEFAULT_UP=new k(0,1,0);var Ln=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=G0(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Eh(r,a,t+1/3),this.g=Eh(r,a,t),this.b=Eh(r,a,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function n(a){a!==void 0&&parseFloat(a)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Ea(t.r),this.g=Ea(t.g),this.b=Ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return xe.workingToColorSpace(Sn.copy(this),t),Math.round(pe(Sn.r*255,0,255))*65536+Math.round(pe(Sn.g*255,0,255))*256+Math.round(pe(Sn.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,a=Sn.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=u<=.5?f/(r+o):f/(2-r-o),r){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Ue){xe.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(ks),Mi.s===0&&(Mi.h=ks.h),ks.s===0&&(ks.h=Mi.h);let n=_h(Mi.h,ks.h,e),s=_h(Mi.s,ks.s,e),a=_h(Mi.l,ks.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ut;Ut.NAMES=up;var Cr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kn=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new k,Yi=new k,Rh=new k,Ki=new k,fa=new k,pa=new k,Qd=new k,Ch=new k,Ph=new k,Ih=new k,Lh=new ye,Dh=new ye,Nh=new ye,Da=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bi.subVectors(t,e),s.cross(bi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){bi.subVectors(s,e),Yi.subVectors(n,e),Rh.subVectors(t,e);let r=bi.dot(bi),o=bi.dot(Yi),l=bi.dot(Rh),c=Yi.dot(Yi),u=Yi.dot(Rh),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;let d=1/f,h=(c*l-o*u)*d,p=(r*u-o*l)*d;return a.set(1-h-p,p,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ki.x),l.addScaledVector(r,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,n),Nh.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Lh,a.x),r.addScaledVector(Dh,a.y),r.addScaledVector(Nh,a.z),r}static isFrontFacing(t,e,n,s){return bi.subVectors(n,e),Yi.subVectors(t,e),bi.cross(Yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),bi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,a=this.c,r,o;fa.subVectors(s,n),pa.subVectors(a,n),Ch.subVectors(t,n);let l=fa.dot(Ch),c=pa.dot(Ch);if(l<=0&&c<=0)return e.copy(n);Ph.subVectors(t,s);let u=fa.dot(Ph),f=pa.dot(Ph);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),e.copy(n).addScaledVector(fa,r);Ih.subVectors(t,a);let h=fa.dot(Ih),p=pa.dot(Ih);if(p>=0&&h<=p)return e.copy(a);let v=h*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(pa,o);let m=u*p-h*f;if(m<=0&&f-u>=0&&h-p>=0)return Qd.subVectors(a,s),o=(f-u)/(f-u+(h-p)),e.copy(s).addScaledVector(Qd,o);let g=1/(m+v+d);return r=v*g,o=d*g,e.copy(n).addScaledVector(fa,r).addScaledVector(pa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Si):Si.fromBufferAttribute(a,r),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dr),Lo.subVectors(this.max,dr),ma.subVectors(t.a,dr),ga.subVectors(t.b,dr),va.subVectors(t.c,dr),!Uh(Q0,ma,ga,va,Lo)))return!1;ms.subVectors(ga,ma),gs.subVectors(va,ga),Gs.subVectors(ma,va);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Gs.z,Gs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Gs.z,0,-Gs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Gs.y,Gs.x,0];return Uh(e,ma,ga,va,Lo)?(Do.crossVectors(ms,gs),e=[Do.x,Do.y,Do.z],Uh(e,ma,ga,va,Lo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new k,new k,new k,new k,new k,new k,new k,new k],Si=new k,Io=new wi,ma=new k,ga=new k,va=new k,ms=new k,gs=new k,Gs=new k,dr=new k,Lo=new k,Do=new k,Vs=new k,Q0=[1,0,0,0,1,0,0,0,1];function Uh(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Vs.fromArray(i,a);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),u=n.dot(Vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var en=new k,No=new Lt,j0=0,ae=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?Tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hp(t,this.array)}};var Pr=class extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ir=class extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},tg=new wi,fr=new k,Fh=new k,wn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tg.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(Fh)),this.expandByPoint(fr.copy(t.center).sub(Fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},eg=0,li=new Xt,zh=new fn,xa=new k,Yn=new wi,pr=new wi,Ii=new k,Uo=new k,Fo=new k,Be=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(O0(t)?Ir:Pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new te().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let a=e[n];Yn.setFromBufferAttribute(a),this.morphTargetsRelative?(Uo.addVectors(this.boundingBox.min,Yn.min),Fo.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Uo),this.boundingBox.expandByPoint(Fo)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){let o=e[a];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Uo.addVectors(Yn.min,pr.min),Fo.addVectors(Yn.max,pr.max),Yn.expandByPoint(Uo),Yn.expandByPoint(Fo)):(Yn.expandByPoint(pr.min),Yn.expandByPoint(pr.max))}Yn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Ii.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Ii));if(e)for(let a=0,r=e.length;a<r;a++){let o=e[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ii.fromBufferAttribute(o,c),l&&(xa.fromBufferAttribute(t,c),Ii.add(xa)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,a=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new k,l[R]=new k;let u=new k,f=new k,d=new k,h=new Lt,p=new Lt,v=new Lt,m=new k,g=new k;function _(R,A,C){c[R]=c[A]=c[C]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,C),h.fromBufferAttribute(a,R),p.fromBufferAttribute(a,A),v.fromBufferAttribute(a,C),f.sub(u),d.sub(u),p.sub(h),v.sub(h);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(D),o[R].add(m),o[A].add(m),o[C].add(m),l[R].add(g),l[A].add(g),l[C].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,A=S.length;R<A;++R){let C=S[R],D=C.start,P=C.count;for(let N=D,U=Math.min(t.count,D+P);N<U;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new k,T=new k,y=new k,x=new k;function b(R){y.fromBufferAttribute(s,R),x.copy(y);let A=o[R];M.copy(A),M.sub(y.multiplyScalar(y.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,A);let D=T.dot(l[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,A=n.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new k,a=new k,r=new k,o=new k,l=new k,c=new k,u=new k,f=new k;if(t)for(let d=0,h=t.count;d<h;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),h=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*u;for(let g=0;g<u;g++)d[p++]=c[h++]}return new ae(d,u,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,n);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let a=t.morphAttributes;for(let c in a){let u=[],f=a[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,u=r.length;c<u;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ws()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var In=new k,Lr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Tc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Ar("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ar("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hp(t,this.data.array)}},Oh=new k,ng=new k,ig=new te,Ti=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oh.subVectors(n,e).cross(ng.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oh),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ig.getNormalMatrix(t),s=this.coplanarPoint(Oh).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sg=0,Ai=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=ka,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(e){let a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Na=class extends Ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_a,mr=new k,ya=new k,Ma=new k,ba=new Lt,gr=new Lt,dp=new Xt,zo=new k,vr=new k,Oo=new k,tf=new Lt,Bh=new Lt,ef=new Lt,Dr=class extends fn{constructor(t=new Na){if(super(),this.isSprite=!0,this.type="Sprite",_a===void 0){_a=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yl(e,5);_a.setIndex([0,1,2,0,2,3]),_a.setAttribute("position",new Lr(n,3,0,!1)),_a.setAttribute("uv",new Lr(n,2,3,!1))}this.geometry=_a,this.material=t,this.center=new Lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ya.setFromMatrixScale(this.matrixWorld),dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ma.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ya.multiplyScalar(-Ma.z);let n=this.material.rotation,s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));let r=this.center;Bo(zo.set(-.5,-.5,0),Ma,r,ya,s,a),Bo(vr.set(.5,-.5,0),Ma,r,ya,s,a),Bo(Oo.set(.5,.5,0),Ma,r,ya,s,a),tf.set(0,0),Bh.set(1,0),ef.set(1,1);let o=t.ray.intersectTriangle(zo,vr,Oo,!1,mr);if(o===null&&(Bo(vr.set(-.5,.5,0),Ma,r,ya,s,a),Bh.set(0,1),o=t.ray.intersectTriangle(zo,Oo,vr,!1,mr),o===null))return;let l=t.ray.origin.distanceTo(mr);l<t.near||l>t.far||e.push({distance:l,point:mr.clone(),uv:Da.getInterpolation(mr,zo,vr,Oo,tf,Bh,ef,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Bo(i,t,e,n,s,a){ba.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(gr.x=a*ba.x-s*ba.y,gr.y=s*ba.x+a*ba.y):gr.copy(ba),i.copy(t),i.x+=gr.x,i.y+=gr.y,i.applyMatrix4(dp)}var Qi=new k,kh=new k,ko=new k,Go=new k,Nr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kh.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Go.copy(this.origin).sub(kh);let a=t.distanceTo(e)*.5,r=-this.direction.dot(ko),o=Go.dot(this.direction),l=-Go.dot(ko),c=Go.lengthSq(),u=Math.abs(1-r*r),f,d,h,p;if(u>0)if(f=r*l-o,d=r*o-l,p=a*u,f>=0)if(d>=-p)if(d<=p){let v=1/u;f*=v,d*=v,h=f*(f+r*d+2*o)+d*(r*f+d+2*l)+c}else d=a,f=Math.max(0,-(r*d+o)),h=-f*f+d*(d+2*l)+c;else d=-a,f=Math.max(0,-(r*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-r*a+o)),d=f>0?-a:Math.min(Math.max(-a,-l),a),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-a,-l),a),h=d*(d+2*l)+c):(f=Math.max(0,-(r*a+o)),d=f>0?a:Math.min(Math.max(-a,-l),a),h=-f*f+d*(d+2*l)+c);else d=r>0?-a:a,f=Math.max(0,-(r*d+o)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(kh).addScaledVector(ko,d),h}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(a=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(a=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-r.x,d=t.y-r.y,h=t.z-r.z,p=e.x-r.x,v=e.y-r.y,m=e.z-r.z,g=n.x-r.x,_=n.y-r.y,S=n.z-r.z,M=Math.abs(l),T=Math.abs(c),y=Math.abs(u),x,b,R,A,C,D,P,N,U,L,F,O;if(M>=T&&M>=y?(R=l,D=f,U=p,O=g,l>=0?(x=c,b=u,A=d,C=h,P=v,N=m,L=_,F=S):(x=u,b=c,A=h,C=d,P=m,N=v,L=S,F=_)):T>=y?(R=c,D=d,U=v,O=_,c>=0?(x=u,b=l,A=h,C=f,P=m,N=p,L=S,F=g):(x=l,b=u,A=f,C=h,P=p,N=m,L=g,F=S)):(R=u,D=h,U=m,O=S,u>=0?(x=l,b=c,A=f,C=d,P=p,N=v,L=g,F=_):(x=c,b=l,A=d,C=f,P=v,N=p,L=_,F=g)),R===0)return null;let H=x/R,G=b/R,q=1/R,W=A-H*D,at=C-G*D,X=P-H*U,J=N-G*U,j=L-H*O,ot=F-G*O,rt=j*J-ot*X,gt=W*ot-at*j,Ft=X*at-J*W;if(s){if(rt<0||gt<0||Ft<0)return null}else if((rt<0||gt<0||Ft<0)&&(rt>0||gt>0||Ft>0))return null;let mt=rt+gt+Ft;if(mt===0)return null;let st=q*(rt*D+gt*U+Ft*O);return(mt>0?st<0:st>0)?null:this.at(st/mt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nf=new Xt,Hs=new Nr,Vo=new wn,sf=new k,Ho=new k,Wo=new k,$o=new k,af=new k,rf=new k,of=new k,qo=new Lt,Xo=new Lt,Jo=new Lt,Gh=new ye,Yo=new ye,lf=new k,Ko=new k,Bt=class extends fn{constructor(t=new Be,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(a,e);let l=this.morphTargetInfluences;if(r&&l){Yo.setScalar(0);for(let c=0,u=r.length;c<u;c++){let f=l[c];f!==0&&(Gh.fromBufferAttribute(r[c],e),o?Yo.addScaledVector(Gh,f):Yo.addScaledVector(Gh.sub(n),f))}n.add(Yo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(a),Hs.copy(t.ray).recast(t.near),!(Vo.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Vo,sf)===null||Hs.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(a).invert(),Hs.copy(t.ray).applyMatrix4(nf),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,d=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=r[m.materialIndex],_=Math.max(m.start,h.start),S=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,T=S;M<T;M+=3){let y=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=Zo(this,g,t,n,c,u,f,y,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Zo(this,r,t,n,c,u,f,_,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=r[m.materialIndex],_=Math.max(m.start,h.start),S=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,T=S;M<T;M+=3){let y=M,x=M+1,b=M+2;s=Zo(this,g,t,n,c,u,f,y,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){let _=m,S=m+1,M=m+2;s=Zo(this,r,t,n,c,u,f,_,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ag(i,t,e,n,s,a,r,o){let l;if(t.side===rn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Oi,o),l===null)return null;Ko.copy(o),Ko.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ko);return c<e.near||c>e.far?null:{distance:c,point:Ko.clone(),object:i}}function Zo(i,t,e,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,Ho),i.getVertexAttribute("position",l,Wo),i.getVertexAttribute("position",c,$o);let u=ag(i,t,e,n,Ho,Wo,$o,lf);if(u){let f=new k;Da.getBarycoord(lf,Ho,Wo,$o,f),s&&(i.getVertexAttribute("uv",o,qo),i.getVertexAttribute("uv",l,Xo),i.getVertexAttribute("uv",c,Jo),u.uv=new Lt().addScaledVector(qo,f.x).addScaledVector(Xo,f.y).addScaledVector(Jo,f.z)),a&&(i.getVertexAttribute("uv1",o,qo),i.getVertexAttribute("uv1",l,Xo),i.getVertexAttribute("uv1",c,Jo),u.uv1=new Lt().addScaledVector(qo,f.x).addScaledVector(Xo,f.y).addScaledVector(Jo,f.z)),r&&(i.getVertexAttribute("normal",o,af),i.getVertexAttribute("normal",l,rf),i.getVertexAttribute("normal",c,of),u.normal=new k().addScaledVector(af,f.x).addScaledVector(rf,f.y).addScaledVector(of,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};Da.getNormal(Ho,Wo,$o,d.normal),u.face=d,u.barycoord=f}return u}var xr=new ye,cf=new ye,hf=new ye,uf=new ye,_r=new ye,Qo=new k,Vh=new wn,df=new Xt,Hh=new Nr,$s=class extends Bt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jh,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qo),this.boundingSphere.expandByPoint(Qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(s),t.ray.intersectsSphere(Vh)!==!1&&(df.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(df),!(this.boundingBox!==null&&Hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(_r.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,_r),n.x=_r.x,n.y=_r.y,n.z=_r.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;cf.fromBufferAttribute(s.attributes.skinIndex,t),hf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(xr.copy(e),e.set(0,0,0,0)):(xr.set(e.x,e.y,e.z,1),e.set(0,0,0)),xr.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=hf.getComponent(a);if(r!==0){let o=cf.getComponent(a);uf.copy(xr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(uf,r)}}return e.isVector4&&(e.w=xr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ua=class extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fa=class extends Ke{constructor(t=null,e=1,n=1,s,a,r,o,l,c=Ge,u=Ge,f,d){super(null,r,o,l,c,u,s,a,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ff=new Xt,rg=new Xt,Ur=class i{constructor(t=[],e=[]){this.uuid=ws(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Xt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=t.length;a<r;a++){let o=t[a]?t[a].matrixWorld:rg;ff.multiplyMatrices(o,e[a]),ff.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Fa(e,t,t,ui,Vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let a=t.bones[n],r=e[a];r===void 0&&(Wt("Skeleton: No bone found with UUID:",a),r=new Ua),this.bones.push(r),this.boneInverses.push(new Xt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,a=e.length;s<a;s++){let r=e[s];t.bones.push(r.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ts=class extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sa=new Xt,pf=new Xt,jo=[],mf=new wi,og=new Xt,yr=new Bt,Mr=new wn,Nn=class extends Bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,og)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sa),mf.copy(t.boundingBox).applyMatrix4(Sa),this.boundingBox.union(mf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sa),Mr.copy(t.boundingSphere).applyMatrix4(Sa),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Sa),pf.multiplyMatrices(n,Sa),yr.matrixWorld=pf,yr.raycast(t,jo);for(let r=0,o=jo.length;r<o;r++){let l=jo[r];l.instanceId=a,l.object=this,e.push(l)}jo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(s*this.count),s,this.count,Hl,Vn));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new wn,lg=new Lt(.5,.5),tl=new k,xs=class{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,a=new Ti,r=new Ti){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],f=a[5],d=a[6],h=a[7],p=a[8],v=a[9],m=a[10],g=a[11],_=a[12],S=a[13],M=a[14],T=a[15];if(s[0].setComponents(c-r,h-u,g-p,T-_).normalize(),s[1].setComponents(c+r,h+u,g+p,T+_).normalize(),s[2].setComponents(c+o,h+f,g+v,T+S).normalize(),s[3].setComponents(c-o,h-f,g-v,T-S).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,h-d,g-m,T-M).normalize();else if(s[4].setComponents(c-l,h-d,g-m,T-M).normalize(),e===hi)s[5].setComponents(c+l,h+d,g+m,T+M).normalize();else if(e===Ca)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=lg.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gf=new Xt,Ml=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let a=e[s];gf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new xs),n[s].setFromProjectionMatrix(gf,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fr=class extends Ke{constructor(t=[],e=es,n,s,a,r,o,l,c,u){super(t,e,n,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xn=class extends Ke{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends Ke{constructor(t,e,n=jn,s,a,r,o=Ge,l=Ge,c,u=Ni,f=1){if(u!==Ni&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,a,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ia(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zr=class extends Ei{constructor(t,e=jn,n=es,s,a,r=Ge,o=Ge,l,c=Ni){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,a,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class i extends Be{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,a,4),p("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(f,2));function p(v,m,g,_,S,M,T,y,x,b,R){let A=M/x,C=T/b,D=M/2,P=T/2,N=y/2,U=x+1,L=b+1,F=0,O=0,H=new k;for(let G=0;G<L;G++){let q=G*C-P;for(let W=0;W<U;W++){let at=W*A-D;H[v]=at*_,H[m]=q*S,H[g]=N,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[g]=y>0?1:-1,u.push(H.x,H.y,H.z),f.push(W/x),f.push(1-G/b),F+=1}}for(let G=0;G<b;G++)for(let q=0;q<x;q++){let W=d+q+U*G,at=d+q+U*(G+1),X=d+(q+1)+U*(G+1),J=d+(q+1)+U*G;l.push(W,at,J),l.push(at,X,J),O+=6}o.addGroup(h,O,R),h+=O,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qs=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let a=[],r=[],o=[],l=[],c=new k,u=new Lt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=n+f/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[d]/t+1)/2,u.y=(r[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fi=class i extends Be{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],f=[],d=[],h=[],p=0,v=[],m=n/2,g=0;_(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(h,2));function _(){let M=new k,T=new k,y=0,x=(e-t)/n;for(let b=0;b<=a;b++){let R=[],A=b/a,C=A*(e-t)+t;for(let D=0;D<=s;D++){let P=D/s,N=P*l+o,U=Math.sin(N),L=Math.cos(N);T.x=C*U,T.y=-A*n+m,T.z=C*L,f.push(T.x,T.y,T.z),M.set(U,x,L).normalize(),d.push(M.x,M.y,M.z),h.push(P,1-A),R.push(p++)}v.push(R)}for(let b=0;b<s;b++)for(let R=0;R<a;R++){let A=v[R][b],C=v[R+1][b],D=v[R+1][b+1],P=v[R][b+1];(t>0||R!==0)&&(u.push(A,C,P),y+=3),(e>0||R!==a-1)&&(u.push(C,D,P),y+=3)}c.addGroup(g,y,0),g+=y}function S(M){let T=p,y=new Lt,x=new k,b=0,R=M===!0?t:e,A=M===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*A,0),d.push(0,A,0),h.push(.5,.5),p++;let C=p;for(let D=0;D<=s;D++){let N=D/s*l+o,U=Math.cos(N),L=Math.sin(N);x.x=R*L,x.y=m*A,x.z=R*U,f.push(x.x,x.y,x.z),d.push(0,A,0),y.x=U*.5+.5,y.y=L*.5*A+.5,h.push(y.x,y.y),p++}for(let D=0;D<s;D++){let P=T+D,N=C+D;M===!0?u.push(N,N+1,P):u.push(N+1,N,P),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class i extends Fi{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,a=n.length,r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);let u=n[s],d=n[s+1]-u,h=(r-u)/d;return(s+h)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=e||(r.isVector2?new Lt:new k);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],a=[],r=[],o=new k,l=new Xt;for(let h=0;h<=t;h++){let p=h/t;s[h]=this.getTangentAt(p,new k)}a[0]=new k,r[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let h=1;h<=t;h++){if(a[h]=a[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(pe(s[h-1].dot(s[h]),-1,1));a[h].applyMatrix4(l.makeRotationAxis(o,p))}r[h].crossVectors(s[h],a[h])}if(e===!0){let h=Math.acos(pe(a[0].dot(a[t]),-1,1));h/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(h=-h);for(let p=1;p<=t;p++)a[p].applyMatrix4(l.makeRotationAxis(s[p],h*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Eu(){let i=0,t=0,e=0,n=0;function s(a,r,o,l){i=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,f){let d=(r-a)/c-(o-a)/(c+u)+(o-r)/u,h=(o-r)/u-(l-r)/(u+f)+(l-o)/f;d*=u,h*=u,s(r,o,d,h)},calc:function(a){let r=a*a,o=r*a;return i+t*a+e*r+n*o}}}var vf=new k,xf=new k,Wh=new Eu,$h=new Eu,qh=new Eu,kr=class extends bl{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(xf.subVectors(s[0],s[1]).add(s[0]),c=xf);let f=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(vf.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=vf),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Wh.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,v,m),$h.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,v,m),qh.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),$h.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),qh.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Wh.calc(l),$h.calc(l),qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Fe=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,h=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*d-r;for(let S=0;S<c;S++){let M=S*f-a;p.push(M,-_,0),v.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+c*g,M=_+c*(g+1),T=_+1+c*(g+1),y=_+1+c*g;h.push(S,M,y),h.push(M,T,y)}this.setIndex(h),this.setAttribute("position",new Ae(p,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gr=class i extends Be{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,d=(e-t)/s,h=new k,p=new Lt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=a+m/n*r;h.x=f*Math.cos(g),h.y=f*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,S=_,M=_+n+1,T=_+n+2,y=_+1;o.push(S,M,y),o.push(M,T,y)}}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xs=class i extends Be{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,u=[],f=new k,d=new k,h=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],S=g/n,M=r+S*o,T=t*Math.cos(M),y=Math.sqrt(t*t-T*T),x=0;g===0&&r===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let R=b/e,A=s+R*a;f.x=-y*Math.cos(A),f.y=T,f.z=y*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(R+x,1-S),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let S=u[g][_+1],M=u[g][_],T=u[g+1][_],y=u[g+1][_+1];(g!==0||r>0)&&h.push(S,M,y),(g!==n-1||l<Math.PI)&&h.push(M,T,y)}this.setIndex(h),this.setAttribute("position",new Ae(p,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vr=class extends Ai{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ut(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ta(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_f(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_f(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=ta(i[e]);for(let s in n)t[s]=n[s]}return t}function _f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var fp={clone:ta,merge:An},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ta(t.uniforms),this.uniformsGroups=cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sl=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Se=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zi=class extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tl=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ta(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],a=e[n-1];n:{t:{let r;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=e[++n],t<s)break t}r=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=e[--n-1],t>=a)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(s=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)e[r]=n[a+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends _s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Zh:a=t,o=2*e-n;break;case Qh:a=s.length-2,o=e+s[a]-s[a+1];break;default:a=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:r=t,l=2*n-e;break;case Qh:r=1,l=n+s[1]-s[0];break;default:r=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,S=(-1-h)*m+(1.5+h)*v+.5*p,M=h*m-h*v;for(let T=0;T!==o;++T)a[T]=g*r[u+T]+_*r[c+T]+S*r[l+T]+M*r[f+T];return a}},El=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)a[d]=r[c+d]*f+r[l+d]*u;return a}},Rl=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends _s{interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)a[m]=r[c+m]*v+r[l+m]*p;return a}let d=o*2,h=t-1;for(let p=0;p!==o;++p){let v=r[c+p],m=r[l+p],g=h*d+p*2,_=f[g],S=f[g+1],M=t*d+p*2,T=u[M],y=u[M+1],x=fg(n,e,_,T,s);a[p]=pp(x,v,S,y,m)}return a}};function pp(i,t,e,n,s){let a=1-i;return a*a*a*t+3*a*a*i*e+3*a*i*i*n+i*i*i*s}function dg(i,t,e,n,s){let a=1-i;return 3*a*a*(e-t)+6*a*i*(n-e)+3*i*i*(s-n)}function fg(i,t,e,n,s){let a=(i-t)/(s-t);for(let r=0;r<8;r++){let o=pp(a,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=dg(a,t,e,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ta(e,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ta(t.times,Array),values:Ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),el(t.settings)&&(n.settings={inTangents:Ta(t.settings.inTangents,Array),outTangents:Ta(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case al:e=this.InterpolantFactoryMethodSmooth;break;case Yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return al;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;el(this.settings)&&(yf(this.settings.inTangents,t),yf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;el(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<t;)++a;for(;r!==-1&&n[r]>e;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,a=n.length;a===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&k0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[d+p]||v!==e[h+p]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let f=o*n,d=r*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++r}}if(a>0){t[r]=t[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=ml;var ys=class extends Zn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=br;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Pl.prototype.ValueTypeName="color";var Il=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="number";var Ll=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ve.slerpFlat(a,0,r,c-o,r,c,l);return a}},Hr=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Zn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=br;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="vector";var Nl=class{constructor(t,e,n){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mp=new Nl,Ul=class{constructor(t){this.manager=t!==void 0?t:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,a){n.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Js=class extends za{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xh=new Xt,bf=new k,Sf=new k,Wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(bf),Sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xh,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Ca||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nl=new k,il=new Ve,Li=new k,$r=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nl,il,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(nl,il,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vs=new k,Tf=new Lt,wf=new Lt,dn=class extends $r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,wf),e.subVectors(wf,Tf)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var jh=class extends Wr{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},qr=class extends za{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ys=class extends $r{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends Wr{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var wa=-90,Aa=1,Oa=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(wa,Aa,t,e);s.layers=this.layers,this.add(s);let a=new dn(wa,Aa,t,e);a.layers=this.layers,this.add(a);let r=new dn(wa,Aa,t,e);r.layers=this.layers,this.add(r);let o=new dn(wa,Aa,t,e);o.layers=this.layers,this.add(o);let l=new dn(wa,Aa,t,e);l.layers=this.layers,this.add(l);let c=new dn(wa,Aa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Cu="\\[\\]\\.:\\/",pg=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",mg="[^"+Cu.replace("\\.","")+"]",gg=/((?:WC+[\/:])*)/.source.replace("WC",Pu),vg=/(WCOD+)?/.source.replace("WCOD",mg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),yg=new RegExp("^"+gg+vg+xg+_g+"$"),Mg=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],eu=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(t){let e=yg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Mg.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(n)||sl.includes(e.objectIndex)||sl.includes(s)||sl.includes(a)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(r[a]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=eu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kM=new Float32Array(1);var Fu=class Fu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}};Fu.prototype.isMatrix2=!0;var nu=Fu;function Iu(i,t,e,n){let s=bg(n);switch(e){case yu:return i*t;case Hl:return i*t/s.components*s.byteLength;case Wl:return i*t/s.components*s.byteLength;case Ts:return i*t*2/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case ql:return i*t*4/s.components*s.byteLength;case Kr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:case Kl:return Math.max(i,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(i,8)*Math.max(t,8)/2;case Zl:case Ql:case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jl:case to:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vc:case xc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case eo:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(i){switch(i){case Gn:case gu:return{byteLength:1,components:1};case Va:case vu:case Hn:return{byteLength:2,components:1};case Gl:case Vl:return{byteLength:2,components:4};case jn:case kl:case Vn:return{byteLength:4,components:1};case xu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zp(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Tg(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,d=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let h=0;for(let p=1;p<d.length;p++){let v=d[h],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++h,d[h]=m)}d.length=h+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:a,remove:r,update:o}}var wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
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
#endif`,Lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Og=`#ifdef USE_IRIDESCENCE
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
#endif`,Bg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uv=`#ifdef USE_GRADIENTMAP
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
}`,dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gv=`#ifdef USE_ANISOTROPY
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
#endif`,vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mv=`PhysicalMaterial material;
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
#endif`,bv=`uniform sampler2D dfgLUT;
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
}`,Sv=`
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,wv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Av=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nv=`#if defined( USE_POINTS_UV )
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
#endif`,Uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kv=`#ifdef USE_MORPHTARGETS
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
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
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
#endif`,Jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,kx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,$x=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,Jx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,n1=`uniform float rotation;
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
}`,i1=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:wg,alphahash_pars_fragment:Ag,alphamap_fragment:Eg,alphamap_pars_fragment:Rg,alphatest_fragment:Cg,alphatest_pars_fragment:Pg,aomap_fragment:Ig,aomap_pars_fragment:Lg,batching_pars_vertex:Dg,batching_vertex:Ng,begin_vertex:Ug,beginnormal_vertex:Fg,bsdfs:zg,iridescence_fragment:Og,bumpmap_pars_fragment:Bg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Hg,color_fragment:Wg,color_pars_fragment:$g,color_pars_vertex:qg,color_vertex:Xg,common:Jg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Zg,emissivemap_fragment:Qg,emissivemap_pars_fragment:jg,colorspace_fragment:tv,colorspace_pars_fragment:ev,envmap_fragment:nv,envmap_common_pars_fragment:iv,envmap_pars_fragment:sv,envmap_pars_vertex:av,envmap_physical_pars_fragment:gv,envmap_vertex:rv,fog_vertex:ov,fog_pars_vertex:lv,fog_fragment:cv,fog_pars_fragment:hv,gradientmap_pars_fragment:uv,lightmap_pars_fragment:dv,lights_lambert_fragment:fv,lights_lambert_pars_fragment:pv,lights_pars_begin:mv,lights_toon_fragment:vv,lights_toon_pars_fragment:xv,lights_phong_fragment:_v,lights_phong_pars_fragment:yv,lights_physical_fragment:Mv,lights_physical_pars_fragment:bv,lights_fragment_begin:Sv,lights_fragment_maps:Tv,lights_fragment_end:wv,lightprobes_pars_fragment:Av,logdepthbuf_fragment:Ev,logdepthbuf_pars_fragment:Rv,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:Pv,map_fragment:Iv,map_pars_fragment:Lv,map_particle_fragment:Dv,map_particle_pars_fragment:Nv,metalnessmap_fragment:Uv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:zv,morphcolor_vertex:Ov,morphnormal_vertex:Bv,morphtarget_pars_vertex:kv,morphtarget_vertex:Gv,normal_fragment_begin:Vv,normal_fragment_maps:Hv,normal_pars_fragment:Wv,normal_pars_vertex:$v,normal_vertex:qv,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:Jv,clearcoat_normal_fragment_maps:Yv,clearcoat_pars_fragment:Kv,iridescence_pars_fragment:Zv,opaque_fragment:Qv,packing:jv,premultiplied_alpha_fragment:tx,project_vertex:ex,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:sx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ox,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:hx,skinning_pars_vertex:ux,skinning_vertex:dx,skinnormal_vertex:fx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:vx,transmission_fragment:xx,transmission_pars_fragment:_x,uv_pars_fragment:yx,uv_pars_vertex:Mx,uv_vertex:bx,worldpos_vertex:Sx,background_vert:Tx,background_frag:wx,backgroundCube_vert:Ax,backgroundCube_frag:Ex,cube_vert:Rx,cube_frag:Cx,depth_vert:Px,depth_frag:Ix,distance_vert:Lx,distance_frag:Dx,equirect_vert:Nx,equirect_frag:Ux,linedashed_vert:Fx,linedashed_frag:zx,meshbasic_vert:Ox,meshbasic_frag:Bx,meshlambert_vert:kx,meshlambert_frag:Gx,meshmatcap_vert:Vx,meshmatcap_frag:Hx,meshnormal_vert:Wx,meshnormal_frag:$x,meshphong_vert:qx,meshphong_frag:Xx,meshphysical_vert:Jx,meshphysical_frag:Yx,meshtoon_vert:Kx,meshtoon_frag:Zx,points_vert:Qx,points_frag:jx,shadow_vert:t1,shadow_frag:e1,sprite_vert:n1,sprite_frag:i1},ao=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),a=new pn({name:"CubemapFromEquirect",uniforms:ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Zs});a.uniforms.tEquirect.value=e;let r=new Bt(s,a),o=e.minFilter;return e.minFilter===ns&&(e.minFilter=nn),new Oa(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}},Ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Oa(1,10,null),this._boxMesh=new Bt(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===es||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rc(i,t,e){return new ao(i,{minFilter:ns,generateMipmaps:t,type:Hn,colorSpace:Sr,depthBuffer:e})}function Wa(i,t,e){return new pn({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:rn,blending:Zs,depthTest:!1,depthWrite:!1})}function gp(i){return Wa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vp(i){return Wa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s1=256,xp=256,a1=512,Bu=class{constructor(t){this._cubeMapGenerator=new Ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Sc(6/a),16),s1),o=Math.min(2*r,xp),l=2/o,c=2/r,u=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Rc(r,!1,!1),n.texture.minFilter=nn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=r1());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===es||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(Sc(s),xp),a1);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rc(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function r1(){return Wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gi={basic:{uniforms:An([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:An([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:An([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:An([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:An([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ut(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:An([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:An([At.points,At.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:An([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:An([At.common,At.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:An([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:An([At.sprite,At.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:An([At.common,At.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:An([At.lights,At.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Gi.physical={uniforms:An([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var wc={r:0,b:0,g:0},o1=new Xt,Op=new te;Op.set(-1,0,0,0,1,0,0,0,1);function l1(i,t,e,n,s,a){let r=new Ut(0),o=s===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,p=null;function v(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let x=y.mapping;(x===es||x===Ss||x===Jr||x===Yr)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(T):y=t.get(y)}return y}function m(T){let y=T.background,x=h.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},h.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==b){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Bu(i)),x.renderTarget=p.fromTexture(y,b,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(T){let y=!1,x=v(T);x===null?S(r,o):x&&x.isColor&&(S(x,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,y){let x=v(y);x&&x.isCubeTexture?(c===void 0&&(c=new Bt(new kn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:ta(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(o1.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Op),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==we,(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Bt(new Fe(2,2),new pn({name:"BackgroundMaterial",uniforms:ta(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,y){T.getRGB(wc,Ru(i)),e.buffers.color.setClear(wc.r,wc.g,wc.b,y,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(T,y=1){r.set(T),o=y,S(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(r,o)},render:g,addToRenderList:_,dispose:M}}function c1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),a=s,r=!1;function o(C,D,P,N,U){let L=!1,F=f(C,N,P,D);a!==F&&(a=F,c(a.object)),L=h(C,N,P,U),L&&p(C,N,P,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,M(C,D,P,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function f(C,D,P,N){let U=N.wireframe===!0,L=n[D.id];L===void 0&&(L={},n[D.id]=L);let F=C.isInstancedMesh===!0?C.id:0,O=L[F];O===void 0&&(O={},L[F]=O);let H=O[P.id];H===void 0&&(H={},O[P.id]=H);let G=H[U];return G===void 0&&(G=d(l()),H[U]=G),G}function d(C){let D=[],P=[],N=[];for(let U=0;U<e;U++)D[U]=0,P[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:N,object:C,attributes:{},index:null}}function h(C,D,P,N){let U=a.attributes,L=D.attributes,F=0,O=P.getAttributes();for(let H in O)if(O[H].location>=0){let q=U[H],W=L[H];if(W===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),q===void 0||q.attribute!==W||W&&q.data!==W.data)return!0;F++}return a.attributesNum!==F||a.index!==N}function p(C,D,P,N){let U={},L=D.attributes,F=0,O=P.getAttributes();for(let H in O)if(O[H].location>=0){let q=L[H];q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));let W={};W.attribute=q,q&&q.data&&(W.data=q.data),U[H]=W,F++}a.attributes=U,a.attributesNum=F,a.index=N}function v(){let C=a.newAttributes;for(let D=0,P=C.length;D<P;D++)C[D]=0}function m(C){g(C,0)}function g(C,D){let P=a.newAttributes,N=a.enabledAttributes,U=a.attributeDivisors;P[C]=1,N[C]===0&&(i.enableVertexAttribArray(C),N[C]=1),U[C]!==D&&(i.vertexAttribDivisor(C,D),U[C]=D)}function _(){let C=a.newAttributes,D=a.enabledAttributes;for(let P=0,N=D.length;P<N;P++)D[P]!==C[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function S(C,D,P,N,U,L,F){F===!0?i.vertexAttribIPointer(C,D,P,U,L):i.vertexAttribPointer(C,D,P,N,U,L)}function M(C,D,P,N){v();let U=N.attributes,L=P.getAttributes(),F=D.defaultAttributeValues;for(let O in L){let H=L[O];if(H.location>=0){let G=U[O];if(G===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),G!==void 0){let q=G.normalized,W=G.itemSize,at=t.get(G);if(at===void 0)continue;let X=at.buffer,J=at.type,j=at.bytesPerElement,ot=J===i.INT||J===i.UNSIGNED_INT||G.gpuType===kl;if(G.isInterleavedBufferAttribute){let rt=G.data,gt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Ft=G.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let mt=0;mt<H.locationSize;mt++)g(H.location+mt,rt.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let mt=0;mt<H.locationSize;mt++)m(H.location+mt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let mt=0;mt<H.locationSize;mt++)S(H.location+mt,W/H.locationSize,J,q,gt*j,(Ft+W/H.locationSize*mt)*j,ot)}else{if(G.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)g(H.location+rt,G.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let rt=0;rt<H.locationSize;rt++)m(H.location+rt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let rt=0;rt<H.locationSize;rt++)S(H.location+rt,W/H.locationSize,J,q,W*j,W/H.locationSize*rt*j,ot)}}else if(F!==void 0){let q=F[O];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(H.location,q);break;case 3:i.vertexAttrib3fv(H.location,q);break;case 4:i.vertexAttrib4fv(H.location,q);break;default:i.vertexAttrib1fv(H.location,q)}}}}_()}function T(){R();for(let C in n){let D=n[C];for(let P in D){let N=D[P];for(let U in N){let L=N[U];for(let F in L)u(L[F].object),delete L[F];delete N[U]}}delete n[C]}}function y(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let P in D){let N=D[P];for(let U in N){let L=N[U];for(let F in L)u(L[F].object),delete L[F];delete N[U]}}delete n[C.id]}function x(C){for(let D in n){let P=n[D];for(let N in P){let U=P[N];if(U[C.id]===void 0)continue;let L=U[C.id];for(let F in L)u(L[F].object),delete L[F];delete U[C.id]}}}function b(C){for(let D in n){let P=n[D],N=C.isInstancedMesh===!0?C.id:0,U=P[N];if(U!==void 0){for(let L in U){let F=U[L];for(let O in F)u(F[O].object),delete F[O];delete U[L]}delete P[N],Object.keys(P).length===0&&delete n[D]}}}function R(){A(),r=!0,a!==s&&(a=s,c(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function h1(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];e.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function u1(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(x){return!(x!==ui&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==Vn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:y}}function d1(i){let t=this,e=null,n=0,s=!1,a=!1,r=new Ti,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||a&&!m)a?u(null):c();else{let _=a?0:n,S=_*4,M=g.clippingState||null;l.value=M,M=u(p,d,S,h);for(let T=0;T!==S;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=h+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=h;S!==v;++S,M+=4)r.copy(f[S]).applyMatrix4(_,o),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var _p=256,f1=3,p1=20,Bp=256,kp=16,m1=3,g1=new k,v1=new Ut,As=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){let{size:r=256,position:o=g1}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(v1));let m=new Oa(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_p,Sc(t))}_fromTexture(t,e){t.mapping===es||t.mapping===Ss?this._setSize(t.image.length===0?_p:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rc(t,!1,!1),n=Math.log2(t)-f1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=_1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/kp);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-m1)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=y1());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}};function x1(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function _1(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kp}},`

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
	`)}function y1(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p1}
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
	`)}function M1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?r(d):a(d)}function a(d){if(d&&d.isTexture){let h=d.mapping;if(h===Jr||h===Yr)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new ao(p.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===Jr||h===Yr,v=h===es||h===Ss;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new As(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new As(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,h){return h===Jr?d.mapping=es:h===Yr&&(d.mapping=Ss),d}function l(d){let h=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function b1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function S1(i,t,e,n){let s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);let v=a.get(p);v&&(t.remove(v),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,S=m.count>=65535?Ir:Pr,M=new S(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){let x=v.array;g=v.version;for(let b=0,R=0;b<_;b+=3){let A=x[b+0],C=x[b+1],D=x[b+2];T[R++]=A,T[R++]=C,T[R++]=C,T[R++]=D,T[R++]=D,T[R++]=A}}else{g=m.version;for(let x=0,b=0;x<_;x+=3){let R=x+0,A=x+1,C=x+2;T[b++]=R,T[b++]=A,T[b++]=A,T[b++]=C,T[b++]=C,T[b++]=R}}M.version=g;let y=a.get(p);y&&t.remove(y),a.set(p,M)}function d(p){let v=a.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return a.get(p)}function h(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function T1(i,t,e){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,a,f*r),e.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,a,f*r,h),e.update(d,n,h))}function u(f,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,f,0,h);let v=0;for(let m=0;m<h;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function w1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:Kt("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,t,e){let n=new WeakMap,s=new ye;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;h===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*T*4*f),x=new Er(y,M,T,f);x.type=Vn,x.needsUpdate=!0;let b=S*4;for(let A=0;A<f;A++){let C=m[A],D=g[A],P=_[A],N=M*T*4*A;for(let U=0;U<C.count;U++){let L=U*b;h===!0&&(s.fromBufferAttribute(C,U),y[N+L+0]=s.x,y[N+L+1]=s.y,y[N+L+2]=s.z,y[N+L+3]=0),p===!0&&(s.fromBufferAttribute(D,U),y[N+L+4]=s.x,y[N+L+5]=s.y,y[N+L+6]=s.z,y[N+L+7]=0),v===!0&&(s.fromBufferAttribute(P,U),y[N+L+8]=s.x,y[N+L+9]=s.y,y[N+L+10]=s.z,y[N+L+11]=P.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new Lt(M,T)},n.set(o,d),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function E1(i,t,e,n,s){let a=new WeakMap;function r(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(a.get(d)!==u&&(t.update(d),a.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;a.get(h)!==u&&(h.update(),a.set(h,u))}return d}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var R1={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[Ga]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function C1(i,t,e,n,s,a){let r=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Be;u.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let f=new Sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(u,f),h=new Ys(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,S=[],M=!1,T=performance.now();this.setSize=function(y,x){r.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(y,x)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;let x=r.width,b=r.height;S.length>0&&o===null&&(o=new sn(x,b,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(x,b,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(A=>A.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ei(x,b),a===!0&&(c.format=Bi,c.type=js)),r.dispose(),r.depthTexture=R?c:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let A=0;A<S.length;A++){let C=S[A];C.setSize&&C.setSize(x,b),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(y,x){if(m||y.toneMapping===Qn&&S.length===0)return!1;if(_=x,x!==null){let b=x.width,R=x.height;(r.width!==b||r.height!==R)&&this.setSize(b,R)}return M===!1&&y.setRenderTarget(r),g=y.toneMapping,y.toneMapping=Qn,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=g,m=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let R=r,A=o;for(let C=0;C<S.length;C++){let D=S[C];D.enabled!==!1&&(D.render(y,A,R,b),D.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(p!==y.outputColorSpace||v!==y.toneMapping){p=y.outputColorSpace,v=y.toneMapping,f.defines={},xe.getTransfer(p)===we&&(f.defines.SRGB_TRANSFER="");let C=R1[v];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(_),y.render(d,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Gp=new Ke,Vp=new Ei(1,1),Hp=new zr(1),Wp=new Er,$p=new _l,qp=new Fr,yp=[],Mp=[],bp=new Float32Array(16),Sp=new Float32Array(9),Tp=new Float32Array(4);function $a(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,a=yp[s];if(a===void 0&&(a=new Float32Array(s),yp[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pc(i,t){let e=Mp[t];e===void 0&&(e=new Int32Array(t),Mp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function N1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Tp.set(n),i.uniformMatrix2fv(this.addr,!1,Tp),ln(e,n)}}function U1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Sp.set(n),i.uniformMatrix3fv(this.addr,!1,Sp),ln(e,n)}}function F1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;bp.set(n),i.uniformMatrix4fv(this.addr,!1,bp),ln(e,n)}}function z1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function G1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Ic(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Ic(Vp):a=Gp,e.setTexture2D(t||a,s)}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$p,s)}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ic(Hp):a=qp,e.setTextureCube(t||a,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wp,s)}function Y1(i){switch(i){case 5126:return P1;case 35664:return I1;case 35665:return L1;case 35666:return D1;case 35674:return N1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return z1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return k1;case 5125:return G1;case 36294:return V1;case 36295:return H1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return J1}}function K1(i,t){i.uniform1fv(this.addr,t)}function Z1(i,t){let e=$a(t,this.size,2);i.uniform2fv(this.addr,e)}function Q1(i,t){let e=$a(t,this.size,3);i.uniform3fv(this.addr,e)}function j1(i,t){let e=$a(t,this.size,4);i.uniform4fv(this.addr,e)}function t_(i,t){let e=$a(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e_(i,t){let e=$a(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n_(i,t){let e=$a(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i_(i,t){i.uniform1iv(this.addr,t)}function s_(i,t){i.uniform2iv(this.addr,t)}function a_(i,t){i.uniform3iv(this.addr,t)}function r_(i,t){i.uniform4iv(this.addr,t)}function o_(i,t){i.uniform1uiv(this.addr,t)}function l_(i,t){i.uniform2uiv(this.addr,t)}function c_(i,t){i.uniform3uiv(this.addr,t)}function h_(i,t){i.uniform4uiv(this.addr,t)}function u_(i,t,e){let n=this.cache,s=t.length,a=Pc(e,s);on(n,a)||(i.uniform1iv(this.addr,a),ln(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(Vp):r=Gp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function d_(i,t,e){let n=this.cache,s=t.length,a=Pc(e,s);on(n,a)||(i.uniform1iv(this.addr,a),ln(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||$p,a[r])}function f_(i,t,e){let n=this.cache,s=t.length,a=Pc(e,s);on(n,a)||(i.uniform1iv(this.addr,a),ln(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(Hp):r=qp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function p_(i,t,e){let n=this.cache,s=t.length,a=Pc(e,s);on(n,a)||(i.uniform1iv(this.addr,a),ln(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Wp,a[r])}function m_(i){switch(i){case 5126:return K1;case 35664:return Z1;case 35665:return Q1;case 35666:return j1;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return a_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}var ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y1(e.type)}},Gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m_(e.type)}},Vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,e[o.id],n)}}},zu=/(\w+)(\])?(\[|\.)?/g;function wp(i,t){i.seq.push(t),i.map[t.id]=t}function g_(i,t,e){let n=i.name,s=n.length;for(zu.lastIndex=0;;){let a=zu.exec(n),r=zu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){wp(e,c===void 0?new ku(o,i,t):new Gu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Vu(o),wp(e,f)),e=f}}}var Ha=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);g_(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){let a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){let o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in e&&n.push(r)}return n}};function Ap(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v_=37297,x_=0;function __(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}var Ep=new te;function y_(i){xe._getMatrix(Ep,xe.workingColorSpace,i);let t=`mat3( ${Ep.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Tr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+__(i.getShaderSource(t),o)}else return a}function M_(i,t){let e=y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b_={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[Ga]:"ACESFilmic",[du]:"AgX",[fu]:"Neutral",[uu]:"Custom"};function S_(i,t){let e=b_[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ac=new k;function T_(){xe.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function A_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(t,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function so(i){return i!==""}function Cp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(R_,C_)}function C_(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hu(e)}var P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(i){return i.replace(P_,I_)}function I_(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Lp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var L_={[Ks]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};function D_(i){return L_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N_={[Ss]:"ENVMAP_MODE_REFRACTION"};function U_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F_={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Xf]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function z_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F_[i.combine]||"ENVMAP_BLENDING_NONE"}function O_(i,t,e,n){let s=i.getContext(),a=e.defines,r=e.vertexShader,o=e.fragmentShader,l=D_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=U_(e),f=z_(e),d=w_(e),h=A_(a),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(so).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(so).join(`
`),m.length>0&&(m+=`
`)):(v=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),m=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?re.tonemapping_pars_fragment:"",e.toneMapping!==Qn?S_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,M_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),r=Hu(r),r=Cp(r,e),r=Pp(r,e),o=Hu(o),o=Cp(o,e),o=Pp(o,e),r=Ip(r),o=Ip(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+r,S=g+m+o,M=Ap(s,s.VERTEX_SHADER,_),T=Ap(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(T)||"",N=C.trim(),U=D.trim(),L=P.trim(),F=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let H=Rp(s,M,"vertex"),G=Rp(s,T,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+H+`
`+G)}else N!==""?Wt("WebGLProgram: Program Info Log:",N):(U===""||L==="")&&(O=!1);O&&(A.diagnostics={runnable:F,programLog:N,vertexShader:{log:U,prefix:v},fragmentShader:{log:L,prefix:m}})}s.deleteShader(M),s.deleteShader(T),x=new Ha(s,p),b=E_(s,p)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,v_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var B_=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $u(t),e.set(t,n)),n}},$u=class{constructor(t){this.id=B_++,this.code=t,this.usedTimes=0}};function k_(i){return i===Ts||i===to||i===eo}function G_(i,t,e,n,s,a){let r=new Rr,o=new Wu,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,R,A,C,D){let P=A.fog,N=C.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||U,L),O=d[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let G=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=G!==void 0?G.length:0,W=0;N.morphAttributes.position!==void 0&&(W=1),N.morphAttributes.normal!==void 0&&(W=2),N.morphAttributes.color!==void 0&&(W=3);let at,X,J,j;if(O){let Tt=Gi[O];at=Tt.vertexShader,X=Tt.fragmentShader}else{at=x.vertexShader,X=x.fragmentShader;let Tt=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,Tt,ce),J=Tt.id,j=ce.id}let ot=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),gt=C.isInstancedMesh===!0,Ft=C.isBatchedMesh===!0,mt=!!x.map,st=!!x.matcap,wt=!!F,Ct=wt&&F.isPMREMTexture===!0,Yt=!!x.aoMap,_e=!!x.lightMap,We=!!x.bumpMap&&x.wireframe===!1,ne=!!x.normalMap,Zt=!!x.displacementMap,ge=!!x.emissiveMap,Qt=!!x.metalnessMap,Gt=!!x.roughnessMap,Le=x.anisotropy>0,V=x.clearcoat>0,ie=x.diffuseRoughness>0,ue=x.dispersion>0,de=x.retroreflectivity>0,dt=x.iridescence>0,le=x.sheen>0,kt=x.transmission>0,$t=Le&&!!x.anisotropyMap,I=V&&!!x.clearcoatMap,w=V&&!!x.clearcoatNormalMap,Y=V&&!!x.clearcoatRoughnessMap,ct=ie&&!!x.diffuseRoughnessMap,it=dt&&!!x.iridescenceMap,pt=dt&&!!x.iridescenceThicknessMap,vt=le&&!!x.sheenColorMap,et=le&&!!x.sheenRoughnessMap,nt=!!x.specularMap,xt=!!x.specularColorMap,It=!!x.specularIntensityMap,z=kt&&!!x.transmissionMap,tt=kt&&!!x.thicknessMap,lt=!!x.gradientMap,ft=!!x.alphaMap,_t=x.alphaTest>0,St=!!x.alphaHash,qt=!!x.extensions,ht=Qn;x.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ht=i.toneMapping);let se=Ct?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,zt={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:at,fragmentShader:X,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:Ft,batchingColor:Ft&&C._colorsTexture!==null,instancing:gt,instancingColor:gt&&C.instanceColor!==null,instancingMorph:gt&&C.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:mt,matcap:st,envMap:wt,envMapMode:wt&&F.mapping,envMapPMREM:Ct,envMapMaxLod:Ct?se.length-1:null,envMapSize:Ct?se[0].width:null,aoMap:Yt,lightMap:_e,bumpMap:We,normalMap:ne,displacementMap:Zt,emissiveMap:ge,normalMapObjectSpace:ne&&x.normalMapType===Qf,normalMapTangentSpace:ne&&x.normalMapType===no,packedNormalMap:ne&&x.normalMapType===no&&k_(x.normalMap.format),metalnessMap:Qt,roughnessMap:Gt,anisotropy:Le,anisotropyMap:$t,clearcoat:V,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:ie,diffuseRoughnessMap:ct,dispersion:ue,retroreflection:de,iridescence:dt,iridescenceMap:it,iridescenceThicknessMap:pt,sheen:le,sheenColorMap:vt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:xt,specularIntensityMap:It,transmission:kt,transmissionMap:z,thicknessMap:tt,gradientMap:lt,opaque:x.transparent===!1&&x.blending===ka&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:_t,alphaHash:St,combine:x.combine,mapUv:mt&&h(x.map.channel),aoMapUv:Yt&&h(x.aoMap.channel),lightMapUv:_e&&h(x.lightMap.channel),bumpMapUv:We&&h(x.bumpMap.channel),normalMapUv:ne&&h(x.normalMap.channel),displacementMapUv:Zt&&h(x.displacementMap.channel),emissiveMapUv:ge&&h(x.emissiveMap.channel),metalnessMapUv:Qt&&h(x.metalnessMap.channel),roughnessMapUv:Gt&&h(x.roughnessMap.channel),anisotropyMapUv:$t&&h(x.anisotropyMap.channel),clearcoatMapUv:I&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&h(x.sheenRoughnessMap.channel),specularMapUv:nt&&h(x.specularMap.channel),specularColorMapUv:xt&&h(x.specularColorMap.channel),specularIntensityMapUv:It&&h(x.specularIntensityMap.channel),transmissionMapUv:z&&h(x.transmissionMap.channel),thicknessMapUv:tt&&h(x.thicknessMap.channel),alphaMapUv:ft&&h(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ne||Le),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(mt||ft),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:W,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:mt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:ge&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Re,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function _(x){let b=d[x.type],R;if(b){let A=Gi[b];R=fp.clone(A.uniforms)}else R=x.uniforms;return R}function S(x,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new O_(i,b,x,s),c.push(R),u.set(b,R)),R}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:y}}function V_(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function H_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Np(){let i=[],t=0,e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,p,v,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:h,material:p,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=p,_.materialVariant=r(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,h,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let S=o(d,h,p,v,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,h,p,v,m,g){let _=o(d,h,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(d,h){e.length>1&&e.sort(d||H_),n.length>1&&n.sort(h||Dp),s.length>1&&s.sort(h||Dp)}function f(){for(let d=t,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:f,sort:u}}function W_(){let i=new WeakMap;function t(n,s){let a=i.get(n),r;return a===void 0?(r=new Np,i.set(n,[r])):s>=a.length?(r=new Np,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function $_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ut};break;case"SpotLight":e={position:new k,direction:new k,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var X_=0;function J_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y_(i){let t=new $_,e=q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,a=new Xt,r=new Xt;function o(c){let u=0,f=0,d=0,h=0,p=0,v=0,m=0,g=0,_=0,S=0,M=0,T=0,y=0,x=0,b=0,R=0;c.sort(J_);for(let C=0,D=c.length;C<D;C++){let P=c[C],N=P.color,U=P.intensity,L=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ts?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=N.r*U,f+=N.g*U,d+=N.b*U;else if(P.isSunLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,G=e.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=F;let q=H.getViewportCount();for(let W=0;W<q;W++)n.sunShadowMatrix[v+W]=H.getMatrix(W),n.sunShadowCascade[v+W]=H._cascadeData[W];v+=q,p++}n.sun[h]=O,h++}else if(P.isDirectionalLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,G=e.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=O,m++}else if(P.isSpotLight){let O=t.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(N).multiplyScalar(U),O.distance=L,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[_]=O;let H=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,H.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=H.matrix,P.castShadow){let G=e.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=F,x++}_++}else if(P.isRectAreaLight){let O=t.get(P);O.color.copy(N).multiplyScalar(U),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=O,S++}else if(P.isPointLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let H=P.shadow,G=e.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=O,g++}else if(P.isHemisphereLight){let O=t.get(P);O.skyColor.copy(P.color).multiplyScalar(U),O.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[M]=O,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.sunLength!==h||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(n.sun.length=h,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,A.sunLength=h,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=b,n.version=X_++)}function l(c,u){let f=0,d=0,h=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let M=c[_];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Up(i){let t=new Y_(i),e=[],n=[],s=[];function a(f){u.camera=f,e.length=0,n.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function K_(i){let t=new WeakMap;function e(s,a=0){let r=t.get(s),o;return r===void 0?(o=new Up(i),t.set(s,[o])):a>=r.length?(o=new Up(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`,j_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],ty=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Fp=new Xt,io=new k,Ou=new k;function ey(i,t,e){let n=new xs,s=new Lt,a=new Lt,r=new ye,o=new Tl,l=new wl,c={},u=e.maxTextureSize,f={[Oi]:rn,[rn]:Oi,[Re]:Re},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Z_,fragmentShader:Q_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new Be;p.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let g=this.type;this.render=function(y,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Rf&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Zs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=y.length;N<U;N++){let L=y[N],F=L.shadow;if(F===void 0){Wt("WebGLShadowMap:",L,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let O=F.getFrameExtents();s.multiply(O),a.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/O.x),s.x=a.x*O.x,F.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/O.y),s.y=a.y*O.y,F.mapSize.y=a.y));let H=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ba){if(L.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new sn(s.x,s.y,{format:Ts,type:Hn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),F.map.texture.name=L.name+".shadowMap",F.map.depthTexture=new Ei(s.x,s.y,Vn),F.map.depthTexture.name=L.name+".shadowMapDepth",F.map.depthTexture.format=Ni,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ge,F.map.depthTexture.magFilter=Ge}else L.isPointLight?(F.map=new ao(s.x),F.map.depthTexture=new zr(s.x,jn)):(F.map=new sn(s.x,s.y),F.map.depthTexture=new Ei(s.x,s.y,jn)),F.map.depthTexture.name=L.name+".shadowMap",F.map.depthTexture.format=Ni,this.type===Ks?(F.map.depthTexture.compareFunction=H?Su:bu,F.map.depthTexture.minFilter=nn,F.map.depthTexture.magFilter=nn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ge,F.map.depthTexture.magFilter=Ge);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let G=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();L.isPointLight!==!0&&F.updateMatrices(L,b);let q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let W=0;W<G;W++){let at=F.getCamera(W);if(L.isPointLight){let X=F.camera,J=F.matrix,j=L.distance||X.far;j!==X.far&&(X.far=j,X.updateProjectionMatrix()),io.setFromMatrixPosition(L.matrixWorld),X.position.copy(io),Ou.copy(X.position),Ou.add(j_[W]),X.up.copy(ty[W]),X.lookAt(Ou),X.updateMatrixWorld(),J.makeTranslation(-io.x,-io.y,-io.z),Fp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Fp,X.coordinateSystem,X.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,W),i.clear();else{W===0&&(i.setRenderTarget(F.map),i.clear());let X=F.getViewport(W);r.set(a.x*X.x,a.y*X.y,a.x*X.z,a.y*X.w),D.viewport(r)}n=F.getFrustum(W),M(x,b,at,L,q,this.type)}F.isPointLightShadow!==!0&&this.type===Ba&&_(F,b),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,C)};function _(y,x){let b=t.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new sn(s.x,s.y,{format:Ts,type:Hn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,v,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,b,h,v,null)}function S(y,x,b,R){let A=null,C=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)A=C;else if(A=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=A.uuid,P=x.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let U=N[P];U===void 0&&(U=A.clone(),N[P]=U,x.addEventListener("dispose",T)),A=U}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Ba?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=b}return A}function M(y,x,b,R,A,C){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===Ba)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let N=t.update(y),U=y.material;if(Array.isArray(U)){let L=N.groups;for(let F=0,O=L.length;F<O;F++){let H=L[F],G=U[H.materialIndex];if(G&&G.visible){let q=S(y,G,R,C);y.onBeforeShadow(i,y,x,b,N,q,H),i.renderBufferDirect(b,null,N,q,y,H),y.onAfterShadow(i,y,x,b,N,q,H)}}}else if(U.visible){let L=S(y,U,R,C);y.onBeforeShadow(i,y,x,b,N,L,null),i.renderBufferDirect(b,null,N,L,y,null),y.onAfterShadow(i,y,x,b,N,L,null)}}let P=y.children;for(let N=0,U=P.length;N<U;N++)M(P[N],x,b,R,A,C)}function T(y){y.target.removeEventListener("dispose",T);for(let b in c){let R=c[b],A=y.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function ny(i,t){function e(){let z=!1,tt=new ye,lt=null,ft=new ye(0,0,0,0);return{setMask:function(_t){lt!==_t&&!z&&(i.colorMask(_t,_t,_t,_t),lt=_t)},setLocked:function(_t){z=_t},setClear:function(_t,St,qt,ht,se){se===!0&&(_t*=ht,St*=ht,qt*=ht),tt.set(_t,St,qt,ht),ft.equals(tt)===!1&&(i.clearColor(_t,St,qt,ht),ft.copy(tt))},reset:function(){z=!1,lt=null,ft.set(-1,0,0,0)}}}function n(){let z=!1,tt=!1,lt=null,ft=null,_t=null;return{setReversed:function(St){if(tt!==St){let qt=t.get("EXT_clip_control");St?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),tt=St;let ht=_t;_t=null,this.setClear(ht)}},getReversed:function(){return tt},setTest:function(St){St?rt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(St){lt!==St&&!z&&(i.depthMask(St),lt=St)},setFunc:function(St){if(tt&&(St=lp[St]),ft!==St){switch(St){case ol:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case Ra:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=St}},setLocked:function(St){z=St},setClear:function(St){_t!==St&&(_t=St,tt&&(St=1-St),i.clearDepth(St))},reset:function(){z=!1,lt=null,ft=null,_t=null,tt=!1}}}function s(){let z=!1,tt=null,lt=null,ft=null,_t=null,St=null,qt=null,ht=null,se=null;return{setTest:function(zt){z||(zt?rt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(zt){tt!==zt&&!z&&(i.stencilMask(zt),tt=zt)},setFunc:function(zt,Tt,ce){(lt!==zt||ft!==Tt||_t!==ce)&&(i.stencilFunc(zt,Tt,ce),lt=zt,ft=Tt,_t=ce)},setOp:function(zt,Tt,ce){(St!==zt||qt!==Tt||ht!==ce)&&(i.stencilOp(zt,Tt,ce),St=zt,qt=Tt,ht=ce)},setLocked:function(zt){z=zt},setClear:function(zt){se!==zt&&(i.clearStencil(zt),se=zt)},reset:function(){z=!1,tt=null,lt=null,ft=null,_t=null,St=null,qt=null,ht=null,se=null}}}let a=new e,r=new n,o=new s,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],v=null,m=!1,g=null,_=null,S=null,M=null,T=null,y=null,x=null,b=new Ut(0,0,0),R=0,A=!1,C=null,D=null,P=null,N=null,U=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,O=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=O>=1):H.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=O>=2);let G=null,q={},W=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),X=new ye().fromArray(W),J=new ye().fromArray(at);function j(z,tt,lt,ft){let _t=new Uint8Array(4),St=i.createTexture();i.bindTexture(z,St),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<lt;qt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(tt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return St}let ot={};ot[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),r.setFunc(Ra),ne(!1),Zt(iu),rt(i.CULL_FACE),_e(Zs);function rt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function gt(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Ft(z,tt){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===tt&&d[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),d[i.DRAW_FRAMEBUFFER]=tt,d[i.READ_FRAMEBUFFER]=tt,!0):d[z]===tt?!1:(i.bindFramebuffer(z,tt),d[z]=tt,!0)}function mt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function st(z,tt){let lt=p,ft=!1;if(z){lt=h.get(tt),lt===void 0&&(lt=[],h.set(tt,lt));let _t=z.textures;if(lt.length!==_t.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,qt=_t.length;St<qt;St++)lt[St]=i.COLOR_ATTACHMENT0+St;lt.length=_t.length,ft=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(lt)}function wt(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let Ct={[Qs]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[If]:i.FUNC_REVERSE_SUBTRACT};Ct[Lf]=i.MIN,Ct[Df]=i.MAX;let Yt={[Nf]:i.ZERO,[Uf]:i.ONE,[Ff]:i.SRC_COLOR,[ru]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[ou]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Wf]:i.ONE_MINUS_CONSTANT_COLOR,[$f]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(z,tt,lt,ft,_t,St,qt,ht,se,zt){if(z===Zs){m===!0&&(gt(i.BLEND),m=!1);return}if(m===!1&&(rt(i.BLEND),m=!0),z!==Cf){if(z!==g||zt!==A){if((_!==Qs||T!==Qs)&&(i.blendEquation(i.FUNC_ADD),_=Qs,T=Qs),zt)switch(z){case ka:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",z);break}else switch(z){case ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case su:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",z);break}S=null,M=null,y=null,x=null,b.set(0,0,0),R=0,g=z,A=zt}return}_t=_t||tt,St=St||lt,qt=qt||ft,(tt!==_||_t!==T)&&(i.blendEquationSeparate(Ct[tt],Ct[_t]),_=tt,T=_t),(lt!==S||ft!==M||St!==y||qt!==x)&&(i.blendFuncSeparate(Yt[lt],Yt[ft],Yt[St],Yt[qt]),S=lt,M=ft,y=St,x=qt),(ht.equals(b)===!1||se!==R)&&(i.blendColor(ht.r,ht.g,ht.b,se),b.copy(ht),R=se),g=z,A=!1}function We(z,tt){z.side===Re?gt(i.CULL_FACE):rt(i.CULL_FACE);let lt=z.side===rn;tt&&(lt=!lt),ne(lt),z.blending===ka&&z.transparent===!1?_e(Zs):_e(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),a.setMask(z.colorWrite);let ft=z.stencilWrite;o.setTest(ft),ft&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Qt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(z){C!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),C=z)}function Zt(z){z!==Af?(rt(i.CULL_FACE),z!==D&&(z===iu?i.cullFace(i.BACK):z===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),D=z}function ge(z){z!==P&&(F&&i.lineWidth(z),P=z)}function Qt(z,tt,lt){z?(rt(i.POLYGON_OFFSET_FILL),(N!==tt||U!==lt)&&(N=tt,U=lt,r.getReversed()&&(tt=-tt,lt=-lt),i.polygonOffset(tt,lt))):gt(i.POLYGON_OFFSET_FILL)}function Gt(z){z?rt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Le(z){z===void 0&&(z=i.TEXTURE0+L-1),G!==z&&(i.activeTexture(z),G=z)}function V(z,tt,lt){lt===void 0&&(G===null?lt=i.TEXTURE0+L-1:lt=G);let ft=q[lt];ft===void 0&&(ft={type:void 0,texture:void 0},q[lt]=ft),(ft.type!==z||ft.texture!==tt)&&(G!==lt&&(i.activeTexture(lt),G=lt),i.bindTexture(z,tt||ot[z]),ft.type=z,ft.texture=tt)}function ie(){let z=q[G];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(z){Kt("WebGLState:",z)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(z){Kt("WebGLState:",z)}}function dt(){try{i.texSubImage2D(...arguments)}catch(z){Kt("WebGLState:",z)}}function le(){try{i.texSubImage3D(...arguments)}catch(z){Kt("WebGLState:",z)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Kt("WebGLState:",z)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Kt("WebGLState:",z)}}function I(){try{i.texStorage2D(...arguments)}catch(z){Kt("WebGLState:",z)}}function w(){try{i.texStorage3D(...arguments)}catch(z){Kt("WebGLState:",z)}}function Y(){try{i.texImage2D(...arguments)}catch(z){Kt("WebGLState:",z)}}function ct(){try{i.texImage3D(...arguments)}catch(z){Kt("WebGLState:",z)}}function it(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function pt(z,tt){f[z]!==tt&&(i.pixelStorei(z,tt),f[z]=tt)}function vt(z){X.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),X.copy(z))}function et(z){J.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function nt(z,tt){let lt=c.get(tt);lt===void 0&&(lt=new WeakMap,c.set(tt,lt));let ft=lt.get(z);ft===void 0&&(ft=i.getUniformBlockIndex(tt,z.name),i.uniformBlockBinding(tt,ft,ft),lt.set(z,ft))}function xt(z,tt,lt){let _t=c.get(tt).get(z);l[_t]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,lt),l[_t]=lt)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},G=null,q={},d={},l={},h=new WeakMap,p=[],v=null,m=!1,g=null,_=null,S=null,M=null,T=null,y=null,x=null,b=new Ut(0,0,0),R=0,A=!1,C=null,D=null,P=null,N=null,U=null,X.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:rt,disable:gt,bindFramebuffer:Ft,getBoundFramebuffer:mt,drawBuffers:st,useProgram:wt,setBlending:_e,setMaterial:We,setFlipSided:ne,setCullFace:Zt,setLineWidth:ge,setPolygonOffset:Qt,setScissorTest:Gt,activeTexture:Le,bindTexture:V,unbindTexture:ie,compressedTexImage2D:ue,compressedTexImage3D:de,texImage2D:Y,texImage3D:ct,pixelStorei:pt,getParameter:it,updateUBOMapping:nt,uniformBlockBinding:xt,texStorage2D:I,texStorage3D:w,texSubImage2D:dt,texSubImage3D:le,compressedTexSubImage2D:kt,compressedTexSubImage3D:$t,scissor:vt,viewport:et,reset:It}}function iy(i,t,e,n,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,v=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):wr("canvas")}function _(I,w,Y){let ct=1,it=$t(I);if((it.width>Y||it.height>Y)&&(ct=Y/Math.max(it.width,it.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pt=Math.floor(ct*it.width),vt=Math.floor(ct*it.height);d===void 0&&(d=g(pt,vt));let et=w?g(pt,vt):d;return et.width=pt,et.height=vt,et.getContext("2d").drawImage(I,0,0,pt,vt),Wt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+pt+"x"+vt+")."),et}else return"data"in I&&Wt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function S(I){return I.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,w,Y,ct,it,pt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt;ct&&(vt=t.get("EXT_texture_norm16"),vt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===i.RED&&(Y===i.FLOAT&&(et=i.R32F),Y===i.HALF_FLOAT&&(et=i.R16F),Y===i.UNSIGNED_BYTE&&(et=i.R8),Y===i.UNSIGNED_SHORT&&vt&&(et=vt.R16_EXT),Y===i.SHORT&&vt&&(et=vt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.R8UI),Y===i.UNSIGNED_SHORT&&(et=i.R16UI),Y===i.UNSIGNED_INT&&(et=i.R32UI),Y===i.BYTE&&(et=i.R8I),Y===i.SHORT&&(et=i.R16I),Y===i.INT&&(et=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(et=i.RG32F),Y===i.HALF_FLOAT&&(et=i.RG16F),Y===i.UNSIGNED_BYTE&&(et=i.RG8),Y===i.UNSIGNED_SHORT&&vt&&(et=vt.RG16_EXT),Y===i.SHORT&&vt&&(et=vt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RG8UI),Y===i.UNSIGNED_SHORT&&(et=i.RG16UI),Y===i.UNSIGNED_INT&&(et=i.RG32UI),Y===i.BYTE&&(et=i.RG8I),Y===i.SHORT&&(et=i.RG16I),Y===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Y===i.UNSIGNED_INT&&(et=i.RGB32UI),Y===i.BYTE&&(et=i.RGB8I),Y===i.SHORT&&(et=i.RGB16I),Y===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Y===i.UNSIGNED_INT&&(et=i.RGBA32UI),Y===i.BYTE&&(et=i.RGBA8I),Y===i.SHORT&&(et=i.RGBA16I),Y===i.INT&&(et=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&vt&&(et=vt.RGB16_EXT),Y===i.SHORT&&vt&&(et=vt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),w===i.RGBA){let nt=pt?Tr:xe.getTransfer(it);Y===i.FLOAT&&(et=i.RGBA32F),Y===i.HALF_FLOAT&&(et=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(et=nt===we?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&vt&&(et=vt.RGBA16_EXT),Y===i.SHORT&&vt&&(et=vt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(I,w){let Y;return I?w===null||w===jn||w===js?Y=i.DEPTH24_STENCIL8:w===Vn?Y=i.DEPTH32F_STENCIL8:w===Va&&(Y=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===jn||w===js?Y=i.DEPTH_COMPONENT24:w===Vn?Y=i.DEPTH_COMPONENT32F:w===Va&&(Y=i.DEPTH_COMPONENT16),Y}function b(I,w){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ge&&I.minFilter!==nn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function R(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),v.register(I,w,w)}function A(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function C(I){P(I.target)}function D(I){N(I.target)}function P(I){I.removeEventListener("dispose",C),A(I),L(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function N(I){I.removeEventListener("dispose",D),A(I),O(I)}function U(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):P(w))}p.clear(),f.clear()}function L(I){let w=n.get(I);if(w.__webglInit===void 0)return;let Y=I.source,ct=h.get(Y);if(ct){let it=ct[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&F(I),Object.keys(ct).length===0&&h.delete(Y)}n.remove(I)}function F(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let Y=I.source,ct=h.get(Y);delete ct[w.__cacheKey],r.memory.textures--}function O(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&P(Y),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let pt=0;pt<w.__webglFramebuffer[it].length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[it][pt]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ct=I.textures;for(let it=0,pt=ct.length;it<pt;it++){let vt=n.get(ct[it]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),r.memory.textures--),n.remove(ct[it])}n.remove(I)}let H=0;function G(){H=0}function q(){return H}function W(I){H=I}function at(){let I=H;return I>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function X(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function J(I,w){let Y=n.get(I);if(I.isVideoTexture&&le(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let ct=I.image;if(ct===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(Y,I,w);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function j(I,w){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){_e(Y,I,w);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function ot(I,w){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){_e(Y,I,w);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function rt(I,w){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){We(Y,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let gt={[Dn]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[pl]:i.MIRRORED_REPEAT},Ft={[Ge]:i.NEAREST,[Bl]:i.NEAREST_MIPMAP_NEAREST,[mu]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Kf]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},mt={[tp]:i.NEVER,[Tu]:i.ALWAYS,[ep]:i.LESS,[bu]:i.LEQUAL,[np]:i.EQUAL,[Su]:i.GEQUAL,[ip]:i.GREATER,[sp]:i.NOTEQUAL};function st(I,w){let Y=w.magFilter,ct=w.minFilter;if(w.type===Vn&&w.format!==Ni&&w.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((Y!==Ge||ct!==Ge&&ct!==Bl)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ge,ct=ct!==Ge&&ct!==nn&&w.mipmaps.length>0?Bl:Ge),i.texParameteri(I,i.TEXTURE_WRAP_S,gt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,gt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,gt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ft[Y]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ft[ct]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ge||w.minFilter!==mu&&w.minFilter!==ns||w.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function wt(I,w){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",C),R(w));let ct=w.source,it=h.get(ct);it===void 0&&(it={},h.set(ct,it));let pt=X(w);if(pt!==I.__cacheKey){it[pt]===void 0&&(it[pt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),it[pt].usedTimes++;let vt=it[I.__cacheKey];vt!==void 0&&(it[I.__cacheKey].usedTimes--,vt.usedTimes===0&&F(w)),I.__cacheKey=pt,I.__webglTexture=it[pt].texture}return Y}function Ct(I,w,Y){return Math.floor(Math.floor(I/Y)/w)}function Yt(I,w,Y,ct){let pt=I.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,ct,w.data);else{pt.sort((It,z)=>It.start-z.start);let vt=0;for(let It=1;It<pt.length;It++){let z=pt[vt],tt=pt[It],lt=z.start+z.count,ft=Ct(tt.start,w.width,4),_t=Ct(z.start,w.width,4);tt.start<=lt+1&&ft===_t&&Ct(tt.start+tt.count-1,w.width,4)===ft?z.count=Math.max(z.count,tt.start+tt.count-z.start):(++vt,pt[vt]=tt)}pt.length=vt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let It=0,z=pt.length;It<z;It++){let tt=pt[It],lt=Math.floor(tt.start/4),ft=Math.ceil(tt.count/4),_t=lt%w.width,St=Math.floor(lt/w.width),qt=ft,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,_t,St,qt,ht,Y,ct,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function _e(I,w,Y){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);let it=wt(I,w),pt=w.source;e.bindTexture(ct,I.__webglTexture,i.TEXTURE0+Y);let vt=n.get(pt);if(pt.version!==vt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ht=xe.getPrimaries(xe.workingColorSpace),se=w.colorSpace===Un?null:xe.getPrimaries(w.colorSpace),zt=w.colorSpace===Un||ht===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=_(w.image,!1,s.maxTextureSize);nt=kt(w,nt);let xt=a.convert(w.format,w.colorSpace),It=a.convert(w.type),z=y(w.internalFormat,xt,It,w.normalized,w.colorSpace,w.isVideoTexture);st(ct,w);let tt,lt=w.mipmaps,ft=w.isVideoTexture!==!0,_t=vt.__version===void 0||it===!0,St=pt.dataReady,qt=b(w,nt);if(w.isDepthTexture)z=x(w.format===Bi,w.type),_t&&(ft?e.texStorage2D(i.TEXTURE_2D,1,z,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,z,nt.width,nt.height,0,xt,It,null));else if(w.isDataTexture)if(lt.length>0){ft&&_t&&e.texStorage2D(i.TEXTURE_2D,qt,z,lt[0].width,lt[0].height);for(let ht=0,se=lt.length;ht<se;ht++)tt=lt[ht],ft?St&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,tt.width,tt.height,xt,It,tt.data):e.texImage2D(i.TEXTURE_2D,ht,z,tt.width,tt.height,0,xt,It,tt.data);w.generateMipmaps=!1}else ft?(_t&&e.texStorage2D(i.TEXTURE_2D,qt,z,nt.width,nt.height),St&&Yt(w,nt,xt,It)):e.texImage2D(i.TEXTURE_2D,0,z,nt.width,nt.height,0,xt,It,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,z,lt[0].width,lt[0].height,nt.depth);for(let ht=0,se=lt.length;ht<se;ht++)if(tt=lt[ht],w.format!==ui)if(xt!==null)if(ft){if(St)if(w.layerUpdates.size>0){let zt=Iu(tt.width,tt.height,w.format,w.type);for(let Tt of w.layerUpdates){let ce=tt.data.subarray(Tt*zt/tt.data.BYTES_PER_ELEMENT,(Tt+1)*zt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Tt,tt.width,tt.height,1,xt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,tt.width,tt.height,nt.depth,xt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,z,tt.width,tt.height,nt.depth,0,tt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,tt.width,tt.height,nt.depth,xt,It,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,z,tt.width,tt.height,nt.depth,0,xt,It,tt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&_t&&e.texStorage2D(i.TEXTURE_2D,qt,z,lt[0].width,lt[0].height);for(let ht=0,se=lt.length;ht<se;ht++)tt=lt[ht],w.format!==ui?xt!==null?ft?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,tt.width,tt.height,xt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,z,tt.width,tt.height,0,tt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?St&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,tt.width,tt.height,xt,It,tt.data):e.texImage2D(i.TEXTURE_2D,ht,z,tt.width,tt.height,0,xt,It,tt.data)}else if(w.isDataArrayTexture)if(ft){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,z,nt.width,nt.height,nt.depth),St)if(w.layerUpdates.size>0){let ht=Iu(nt.width,nt.height,w.format,w.type);for(let se of w.layerUpdates){let zt=nt.data.subarray(se*ht/nt.data.BYTES_PER_ELEMENT,(se+1)*ht/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,nt.width,nt.height,1,xt,It,zt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,It,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,nt.width,nt.height,nt.depth,0,xt,It,nt.data);else if(w.isData3DTexture)ft?(_t&&e.texStorage3D(i.TEXTURE_3D,qt,z,nt.width,nt.height,nt.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,It,nt.data)):e.texImage3D(i.TEXTURE_3D,0,z,nt.width,nt.height,nt.depth,0,xt,It,nt.data);else if(w.isFramebufferTexture){if(_t)if(ft)e.texStorage2D(i.TEXTURE_2D,qt,z,nt.width,nt.height);else{let ht=nt.width,se=nt.height;for(let zt=0;zt<qt;zt++)e.texImage2D(i.TEXTURE_2D,zt,z,ht,se,0,xt,It,null),ht>>=1,se>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ht){ht.appendChild(nt),f.add(w),ht.onpaint=ce=>{let Ye=ce.changedElements;for(let si of f)Ye.includes(si.image)&&(si.needsUpdate=!0)},ht.requestPaint();return}let se;try{se=ht.getElementImageDefaultSize(nt)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;ht.requestPaint();return}let zt=Math.ceil(se.width),Tt=Math.ceil(se.height);if(zt===0||Tt===0)return;(_t||I.__width!==zt||I.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=zt,I.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:zt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ft&&_t){let ht=$t(lt[0]);e.texStorage2D(i.TEXTURE_2D,qt,z,ht.width,ht.height)}for(let ht=0,se=lt.length;ht<se;ht++)tt=lt[ht],ft?St&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,xt,It,tt):e.texImage2D(i.TEXTURE_2D,ht,z,xt,It,tt);w.generateMipmaps=!1}else if(ft){if(_t){let ht=$t(nt);e.texStorage2D(i.TEXTURE_2D,qt,z,ht.width,ht.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,It,nt)}else e.texImage2D(i.TEXTURE_2D,0,z,xt,It,nt);S(w)&&w.mipmapsAutoUpdate===!0&&M(ct),vt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function We(I,w,Y){if(w.image.length!==6)return;let ct=wt(I,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let pt=n.get(it);if(it.version!==pt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Y);let vt=xe.getPrimaries(xe.workingColorSpace),et=w.colorSpace===Un?null:xe.getPrimaries(w.colorSpace),nt=w.colorSpace===Un||vt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=w.isCompressedTexture||w.image[0].isCompressedTexture,It=w.image[0]&&w.image[0].isDataTexture,z=[];for(let Tt=0;Tt<6;Tt++)!xt&&!It?z[Tt]=_(w.image[Tt],!0,s.maxCubemapSize):z[Tt]=It?w.image[Tt].image:w.image[Tt],z[Tt]=kt(w,z[Tt]);let tt=z[0],lt=a.convert(w.format,w.colorSpace),ft=a.convert(w.type),_t=y(w.internalFormat,lt,ft,w.normalized,w.colorSpace),St=w.isVideoTexture!==!0,qt=pt.__version===void 0||ct===!0,ht=it.dataReady,se=b(w,tt);st(i.TEXTURE_CUBE_MAP,w);let zt;if(w.isDepthTexture){if(_t=x(w.format===Bi,w.type),qt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,tt.width,tt.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,_t,tt.width,tt.height,0,lt,ft,null)}else if(xt){St&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,_t,tt.width,tt.height);for(let Tt=0;Tt<6;Tt++){zt=z[Tt].mipmaps;for(let ce=0;ce<zt.length;ce++){let Ye=zt[ce];w.format!==ui?lt!==null?St?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,0,0,Ye.width,Ye.height,lt,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,_t,Ye.width,Ye.height,0,Ye.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,0,0,Ye.width,Ye.height,lt,ft,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,_t,Ye.width,Ye.height,0,lt,ft,Ye.data)}}}else{if(zt=w.mipmaps,St&&qt){zt.length>0&&se++;let Tt=$t(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,_t,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(It){St?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,z[Tt].width,z[Tt].height,lt,ft,z[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,_t,z[Tt].width,z[Tt].height,0,lt,ft,z[Tt].data);for(let ce=0;ce<zt.length;ce++){let si=zt[ce].image[Tt].image;St?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,0,0,si.width,si.height,lt,ft,si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,_t,si.width,si.height,0,lt,ft,si.data)}}else{St?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,lt,ft,z[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,_t,lt,ft,z[Tt]);for(let ce=0;ce<zt.length;ce++){let Ye=zt[ce];St?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,0,0,lt,ft,Ye.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,_t,lt,ft,Ye.image[Tt])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pt.__version=it.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ne(I,w,Y,ct,it,pt){let vt=a.convert(Y.format,Y.colorSpace),et=a.convert(Y.type),nt=y(Y.internalFormat,vt,et,Y.normalized,Y.colorSpace),xt=n.get(w),It=n.get(Y);if(It.__renderTarget=w,!xt.__hasExternalTextures){let z=Math.max(1,w.width>>pt),tt=Math.max(1,w.height>>pt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,pt,nt,z,tt,w.depth,0,vt,et,null):e.texImage2D(it,pt,nt,z,tt,0,vt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,it,It.__webglTexture,0,de(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,it,It.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(I,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ct=w.depthTexture,it=ct&&ct.isDepthTexture?ct.type:null,pt=x(w.stencilBuffer,it),vt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(w),pt,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(w),pt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,pt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,I)}else{let ct=w.textures;for(let it=0;it<ct.length;it++){let pt=ct[it],vt=a.convert(pt.format,pt.colorSpace),et=a.convert(pt.type),nt=y(pt.internalFormat,vt,et,pt.normalized,pt.colorSpace);dt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(w),nt,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(w),nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(I,w,Y){let ct=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(w.depthTexture);it.__renderTarget=w;let pt=ct?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||pt.width!==w.width||pt.height!==w.height)&&(pt.width=w.width,pt.height=w.height,w.depthTexture.needsUpdate=!0),ct?rt(w.depthTexture,0):J(w.depthTexture,0);let vt=it.__webglTexture,et=de(w),nt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,xt=w.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ni)dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,vt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,vt,0);else if(w.depthTexture.format===Bi)dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,vt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(I){let w=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",it)};ct.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=ct}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ct=0;ct<6;ct++)ge(w.__webglFramebuffer[ct],I,ct);else I.texture.mipmaps.length>0?ge(w.__webglFramebuffer[0],I,0):ge(w.__webglFramebuffer,I,0);else if(Y){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=i.createRenderbuffer(),Zt(w.__webglDepthbuffer[ct],I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,pt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Zt(w.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(I,w,Y){let ct=n.get(I);w!==void 0&&ne(ct.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Qt(I)}function Le(I){let w=I.texture,Y=n.get(I),ct=n.get(w);I.addEventListener("dispose",D),R(I);let it=I.textures,pt=I.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,r.memory.textures++),pt){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let nt=0;nt<w.mipmaps.length;nt++)Y.__webglFramebuffer[et][nt]=i.createFramebuffer()}else Y.__webglFramebuffer[et]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)Y.__webglFramebuffer[et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(vt)for(let et=0,nt=it.length;et<nt;et++){let xt=n.get(it[et]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&dt(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<it.length;et++){let nt=it[et];Y.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let xt=a.convert(nt.format,nt.colorSpace),It=a.convert(nt.type),z=y(nt.internalFormat,xt,It,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),tt=de(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,z,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),st(i.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)ne(Y.__webglFramebuffer[et][nt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else ne(Y.__webglFramebuffer[et],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let et=0,nt=it.length;et<nt;et++){let xt=it[et],It=n.get(xt),z=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,It.__webglTexture),st(z,xt),ne(Y.__webglFramebuffer,I,xt,i.COLOR_ATTACHMENT0+et,z,0),S(xt)&&M(z)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ct.__webglTexture),st(et,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)ne(Y.__webglFramebuffer[nt],I,w,i.COLOR_ATTACHMENT0,et,nt);else ne(Y.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,et,0);S(w)?M(et):w.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Qt(I)}function V(I){let w=I.textures;for(let Y=0,ct=w.length;Y<ct;Y++){let it=w[Y];if(S(it)&&it.mipmapsAutoUpdate===!0){let pt=T(I),vt=n.get(it).__webglTexture;e.bindTexture(pt,vt),M(pt),e.unbindTexture()}}}let ie=[];function ue(I){if(I.samples>0){if(dt(I)===!1){let w=I.textures,Y=I.width,ct=I.height,it=i.COLOR_BUFFER_BIT,pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(I),et=w.length>1;if(et)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let It=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,Y,ct,0,0,Y,ct,it,i.NEAREST),l===!0&&(ie.length=0,ie.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ie.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let It=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function de(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function le(I){let w=r.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function kt(I,w){let Y=I.colorSpace,ct=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Sr&&Y!==Un&&(xe.getTransfer(Y)===we?(ct!==ui||it!==Gn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",Y)),w}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=G,this.getTextureUnits=q,this.setTextureUnits=W,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=ot,this.setTextureCube=rt,this.rebindTextures=Gt,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=dt,this.dispose=U}function sy(i,t){function e(n,s=Un){let a,r=xe.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===vu)return i.SHORT;if(n===Va)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===ui)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===Kr||n===Zr||n===Qr||n===jr)if(r===we)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Kr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Kr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===Jl||n===Yl||n===Kl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Xl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Ql||n===jl||n===tc||n===ec||n===to||n===nc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Zl||n===Ql)return r===we?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===jl)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return a.COMPRESSED_R11_EAC;if(n===ec)return a.COMPRESSED_SIGNED_R11_EAC;if(n===to)return a.COMPRESSED_RG11_EAC;if(n===nc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===ac||n===rc||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===ic)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===xc||n===_c)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===vc)return r===we?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Mc||n===eo||n===bc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===yc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:ay,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends Ui{constructor(t,e){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null,v=typeof XRWebGLBinding<"u",m=new qu,g={},_=e.getContextAttributes(),S=null,M=null,T=[],y=[],x=new Lt,b=null,R=null,A=new dn;A.viewport=new ye;let C=new dn;C.viewport=new ye;let D=[A,C],P=new Fl,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=T[X];return J===void 0&&(J=new La,T[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=T[X];return J===void 0&&(J=new La,T[X]=J),J.getGripSpace()},this.getHand=function(X){let J=T[X];return J===void 0&&(J=new La,T[X]=J),J.getHandSpace()};function L(X){let J=y.indexOf(X.inputSource);if(J===-1)return;let j=T[J];j!==void 0&&(j.update(X.inputSource,X.frame,c||r),j.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",O);for(let X=0;X<T.length;X++){let J=y[X];J!==null&&(y[X]=null,T[X].disconnect(J))}N=null,U=null,m.reset();for(let X in g)delete g[X];if(t.setRenderTarget(S),h=null,d=null,f=null,s=null,M=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ot=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=_.stencil?Bi:Ni,ot=_.stencil?js:jn);let gt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new sn(d.textureWidth,d.textureHeight,{format:ui,type:Gn,depthTexture:new Ei(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new sn(h.framebufferWidth,h.framebufferHeight,{format:ui,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(X){for(let J=0;J<X.removed.length;J++){let j=X.removed[J],ot=y.indexOf(j);ot>=0&&(y[ot]=null,T[ot].disconnect(j))}for(let J=0;J<X.added.length;J++){let j=X.added[J],ot=y.indexOf(j);if(ot===-1){for(let gt=0;gt<T.length;gt++)if(gt>=y.length){y.push(j),ot=gt;break}else if(y[gt]===null){y[gt]=j,ot=gt;break}if(ot===-1)break}let rt=T[ot];rt&&rt.connect(j)}}function H(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,j=X.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(j=m.depthFar)),P.near=C.near=A.near=J,P.far=C.far=A.far=j,(N!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,U=P.far),P.layers.mask=X.layers.mask|6,A.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let ot=X.parent,rt=P.cameras;H(P,ot);for(let gt=0;gt<rt.length;gt++)H(rt[gt],ot);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),G(X,P,ot)};function G(X,J,j){j===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(j.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(X){return g[X]};let q=null;function W(X,J){if(u=J.getViewerPose(c||r),p=J,u!==null){let j=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let ot=!1;j.length!==P.cameras.length&&(P.cameras.length=0,ot=!0);for(let mt=0;mt<j.length;mt++){let st=j[mt],wt=null;if(h!==null)wt=h.getViewport(st);else{let Yt=f.getViewSubImage(d,st);wt=Yt.viewport,mt===0&&(t.setRenderTargetTextures(M,Yt.colorTexture,Yt.depthStencilTexture),t.setRenderTarget(M))}let Ct=D[mt];Ct===void 0&&(Ct=new dn,Ct.layers.enable(mt),Ct.viewport=new ye,D[mt]=Ct),Ct.matrix.fromArray(st.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(st.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(wt.x,wt.y,wt.width,wt.height),mt===0&&(P.matrix.copy(Ct.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ot===!0&&P.cameras.push(Ct)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let mt=f.getDepthInformation(j[0]);mt&&mt.isValid&&mt.texture&&m.init(mt,s.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let mt=0;mt<j.length;mt++){let st=j[mt].camera;if(st){let wt=g[st];wt||(wt=new Or,g[st]=wt);let Ct=f.getCameraImage(st);wt.sourceTexture=Ct}}}}for(let j=0;j<T.length;j++){let ot=y[j],rt=T[j];ot!==null&&rt!==void 0&&rt.update(ot,J,c||r)}q&&q(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let at=new zp;at.setAnimationLoop(W),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}},oy=new Xt,Xp=new te;Xp.set(-1,0,0,0,1,0,0,0,1);function ly(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ru(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),f(m,g)):g.isMeshPhongMaterial?(a(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),d(m,g),g.isMeshPhysicalMaterial&&h(m,g,M)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),v(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,M=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cy(i,t,e,n){let s={},a={};function r(_,S){let M=S.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,S){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(_,T);let y=t.render.frame;a[_.id]!==y&&(c(_),a[_.id]=y)}function l(_){let S=i.createBuffer(),M=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,x=M.length;y<x;y++){let b=M[y];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)u(b[R],y,R,T);else u(b,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,S,M,T){if(d(_,S,M,T)===!0){let y=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let A=x[R],C=v(A,!0);f(A,_.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function f(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function d(_,S,M,T){let y=_.value,x=S+"_"+M;if(Array.isArray(y)){T[x]===void 0&&(T[x]=[]);let b=T[x],R=!1;for(let A=0;A<y.length;A++)h(y[A],b,A)===!0&&(R=!0);return R}return h(y,T,x)}function h(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let T=S[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let S=_.uniforms,M=0,T=16;for(let x=0,b=S.length;x<b;x++){let R=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,C=R.length;A<C;A++){let D=R[A],P=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(S[x])||Array.isArray(D.value),U=M;for(let F=0,O=P.length;F<O;F++){let H=P[F],G=v(H,N),q=M%T,W=q%G.boundary,at=q+W;M+=W,at!==0&&T-at<G.storage&&(M+=T-at),F===0&&(U=M),M+=G.storage}let L=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new L((M-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let y=M%T;return y>0&&(M+=T-y),_.__size=M,_.__cache={},this}function v(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},a={}}return{bind:r,update:o,dispose:g}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function uy(){return ki===null&&(ki=new Fa(hy,16,16,Ts,Hn),ki.name="DFG_LUT",ki.minFilter=nn,ki.magFilter=nn,ki.wrapS=ci,ki.wrapT=ci,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Cc=class{constructor(t={}){let{canvas:e=ap(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let v=h,m=new Set([ql,$l,Wl]),g=new Set([Gn,jn,Va,js,Gl,Vl]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,x=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,D=null,P=null,N=null,U=null;this._outputColorSpace=Ue;let L=0,F=0,O=null,H=-1,G=null,q=new ye,W=new ye,at=null,X=new Ut(0),J=0,j=e.width,ot=e.height,rt=1,gt=null,Ft=null,mt=new ye(0,0,j,ot),st=new ye(0,0,j,ot),wt=!1,Ct=new xs,Yt=new Ml,_e=!1,We=!1,ne=new Xt,Zt=new k,ge=new ye,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Le(){return O===null?rt:1}let V=n;function ie(E,B){return e.getContext(E,B)}let ue,de,dt,le,kt,$t,I,w,Y,ct,it,pt,vt,et,nt,xt,It,z,tt,lt,ft,_t,St;try{let E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),V===null){let B="webgl2";if(V=ie(B,E),V===null)throw ie(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(E){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Kt("WebGLRenderer: "+E.message),E}function qt(){ue=new b1(V),ue.init(),ft=new sy(V,ue),de=new u1(V,ue,t,ft),dt=new ny(V,ue),de.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),P=V.createFramebuffer(),N=V.createFramebuffer(),U=V.createFramebuffer(),le=new w1(V),kt=new V_,$t=new iy(V,ue,dt,kt,de,ft,le),I=new M1(A),w=new Tg(V),_t=new c1(V,w),Y=new S1(V,w,le,_t),ct=new E1(V,Y,w,_t,le),z=new A1(V,de,$t),nt=new d1(kt),it=new G_(A,I,ue,de,_t,nt),pt=new ly(A,kt),vt=new W_,et=new K_(ue),It=new l1(A,I,dt,ct,p,l),xt=new ey(A,ct,de),St=new cy(V,le,de,dt),tt=new h1(V,ue,le),lt=new T1(V,ue,le),le.programs=it.programs,A.capabilities=de,A.extensions=ue,A.properties=kt,A.renderLists=vt,A.shadowMap=xt,A.state=dt,A.info=le}v!==Gn&&(R=new C1(v,e.width,e.height,o,s,a));let ht=new Xu(A,V);this.xr=ht,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let E=ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(E){E===void 0||E===rt||(rt=E,this.setSize(j,ot,!1))},this.getSize=function(E){return E.set(j,ot)},this.setSize=function(E,B,Q=!0){if(ht.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=E,ot=B,e.width=Math.floor(E*rt),e.height=Math.floor(B*rt),Q===!0&&(e.style.width=E+"px",e.style.height=B+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(j*rt,ot*rt).floor()},this.setDrawingBufferSize=function(E,B,Q){j=E,ot=B,rt=Q,e.width=Math.floor(E*Q),e.height=Math.floor(B*Q),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(v===Gn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(q)},this.getViewport=function(E){return E.copy(mt)},this.setViewport=function(E,B,Q,K){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,B,Q,K),dt.viewport(q.copy(mt).multiplyScalar(Le()).round())},this.getScissor=function(E){return E.copy(st)},this.setScissor=function(E,B,Q,K){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,B,Q,K),dt.scissor(W.copy(st).multiplyScalar(Le()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(E){dt.setScissorTest(wt=E)},this.setOpaqueSort=function(E){gt=E},this.setTransparentSort=function(E){Ft=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Q=!0){let K=0;if(E){let Z=!1;if(O!==null){let yt=O.texture.format;Z=m.has(yt)}if(Z){let yt=O.texture.type,Dt=g.has(yt),Mt=It.getClearColor(),Et=It.getClearAlpha(),Ht=Mt.r,jt=Mt.g,ve=Mt.b;Dt?(_[0]=Ht,_[1]=jt,_[2]=ve,_[3]=Et,V.clearBufferuiv(V.COLOR,0,_)):(S[0]=Ht,S[1]=jt,S[2]=ve,S[3]=Et,V.clearBufferiv(V.COLOR,0,S))}else K|=V.COLOR_BUFFER_BIT}B&&(K|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),R!==null&&R.dispose(),It.dispose(),vt.dispose(),et.dispose(),$t.dispose(),kt.dispose(),I.dispose(),ct.dispose(),Y.dispose(),_t.dispose(),St.dispose(),it.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",gn),ht.removeEventListener("sessionend",ai),On.stop()};function se(E){E.preventDefault(),Ar("WebGLRenderer: Context Lost."),C=!0}function zt(){Ar("WebGLRenderer: Context Restored."),C=!1;let E=le.autoReset,B=xt.enabled,Q=xt.autoUpdate,K=xt.needsUpdate,Z=xt.type;qt(),le.autoReset=E,xt.enabled=B,xt.autoUpdate=Q,xt.needsUpdate=K,xt.type=Z}function Tt(E){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let B=E.target;B.removeEventListener("dispose",ce),Ye(B)}function Ye(E){si(E),kt.remove(E)}function si(E){let B=kt.get(E).programs;B!==void 0&&(B.forEach(function(Q){it.releaseProgram(Q)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Q,K,Z,yt){B===null&&(B=Qt);let Dt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Mt=la(E,B,Q,K,Z);dt.setMaterial(K,Dt);let Et=Q.index,Ht=1;if(K.wireframe===!0){if(Et=Y.getWireframeAttribute(Q),Et===void 0)return;Ht=2}let jt=Q.drawRange,ve=Q.attributes.position,Ot=jt.start*Ht,fe=(jt.start+jt.count)*Ht;yt!==null&&(Ot=Math.max(Ot,yt.start*Ht),fe=Math.min(fe,(yt.start+yt.count)*Ht)),Et!==null?(Ot=Math.max(Ot,0),fe=Math.min(fe,Et.count)):ve!=null&&(Ot=Math.max(Ot,0),fe=Math.min(fe,ve.count));let $e=fe-Ot;if($e<0||$e===1/0)return;_t.setup(Z,K,Mt,Q,Et);let Pe,Ce=tt;if(Et!==null&&(Pe=w.get(Et),Ce=lt,Ce.setIndex(Pe)),Z.isMesh)K.wireframe===!0?(dt.setLineWidth(K.wireframeLinewidth*Le()),Ce.setMode(V.LINES)):Ce.setMode(V.TRIANGLES);else if(Z.isLine){let yn=K.linewidth;yn===void 0&&(yn=1),dt.setLineWidth(yn*Le()),Z.isLineSegments?Ce.setMode(V.LINES):Z.isLineLoop?Ce.setMode(V.LINE_LOOP):Ce.setMode(V.LINE_STRIP)}else Z.isPoints?Ce.setMode(V.POINTS):Z.isSprite&&Ce.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let yn=Z._multiDrawStarts,Nt=Z._multiDrawCounts,Pn=Z._multiDrawCount,Te=Et?w.get(Et).bytesPerElement:1,Os=kt.get(K).currentProgram.getUniforms();for(let Mn=0;Mn<Pn;Mn++)Os.setValue(V,"_gl_DrawID",Mn),Ce.render(yn[Mn]/Te,Nt[Mn])}else if(Z.isInstancedMesh)Ce.renderInstances(Ot,$e,Z.count);else if(Q.isInstancedBufferGeometry){let yn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Nt=Math.min(Q.instanceCount,yn);Ce.renderInstances(Ot,$e,Nt)}else Ce.render(Ot,$e)};function ra(E,B,Q,K){D!==null&&E.isNodeMaterial&&D.setObject(K,E),_e===!0&&nt.setState(E,Q,!1),E.transparent===!0&&E.side===Re&&E.forceSinglePass===!1?(E.side=rn,E.needsUpdate=!0,Xi(E,B,K),E.side=Oi,E.needsUpdate=!0,Xi(E,B,K),E.side=Re):Xi(E,B,K)}this.compile=function(E,B,Q=null){Q===null&&(Q=E),D!==null&&D.renderStart(E,B,Q),y=et.get(Q),y.init(B),b.push(y),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),E!==Q&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),We=this.localClippingEnabled,_e=nt.init(this.clippingPlanes,We),_e===!0&&nt.setGlobalState(this.clippingPlanes,B),D!==null&&xt.render(y.state.shadowsArray,Q,B);let K=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let yt=Z.material;if(yt)if(Array.isArray(yt))for(let Dt=0;Dt<yt.length;Dt++){let Mt=yt[Dt];ra(Mt,Q,B,Z),K.add(Mt)}else ra(yt,Q,B,Z),K.add(yt)}),y=b.pop(),D!==null&&D.renderEnd(),K},this.compileAsync=function(E,B,Q=null){let K=this.compile(E,B,Q);return new Promise(Z=>{function yt(){if(K.forEach(function(Dt){let Et=kt.get(Dt).currentProgram;(Et===void 0||Et.isReady())&&K.delete(Dt)}),K.size===0){Z(E);return}setTimeout(yt,10)}ue.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Ee=null;function je(E){Ee&&Ee(E)}function gn(){On.stop()}function ai(){On.start()}let On=new zp;On.setAnimationLoop(je),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(E){Ee=E,ht.setAnimationLoop(E),E===null?On.stop():On.start()},ht.addEventListener("sessionstart",gn),ht.addEventListener("sessionend",ai),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(E,B);let Q=ht.enabled===!0&&ht.isPresenting===!0,K=R!==null&&(O===null||Q)&&R.begin(A,O);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(B),B=ht.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,O),y=et.get(E,b.length),y.init(B),y.state.textureUnits=$t.getTextureUnits(),b.push(y),ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Yt.setFromArrayCamera(B):Ct.setFromProjectionMatrix(ne,hi,B.reversedDepth),We=this.localClippingEnabled,_e=nt.init(this.clippingPlanes,We),T=vt.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Dt=A.xr.getDepthSensingMesh();Dt!==null&&ri(Dt,B,-1/0,A.sortObjects)}ri(E,B,0,A.sortObjects),T.finish(),D!==null&&D.updateLights(y.state.lightsArray),A.sortObjects===!0&&T.sort(gt,Ft),Gt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Gt&&It.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),_e===!0&&nt.beginShadows();let Z=y.state.shadowsArray;if(xt.render(Z,E,B),_e===!0&&nt.endShadows(),(K&&R.hasRenderPass())===!1){let Dt=T.opaque,Mt=T.transmissive;if(y.setupLights(),B.isArrayCamera){let Et=B.cameras;if(Mt.length>0)for(let Ht=0,jt=Et.length;Ht<jt;Ht++){let ve=Et[Ht];oi(Dt,Mt,E,ve)}Gt&&It.render(E);for(let Ht=0,jt=Et.length;Ht<jt;Ht++){let ve=Et[Ht];gi(T,E,ve,ve.viewport)}}else Mt.length>0&&oi(Dt,Mt,E,B),Gt&&It.render(E),gi(T,E,B)}O!==null&&F===0&&($t.updateMultisampleRenderTarget(O),$t.updateRenderTargetMipmap(O)),K&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),_t.resetDefaultState(),H=-1,G=null,b.pop(),b.length>0?(y=b[b.length-1],$t.setTextureUnits(y.state.textureUnits),_e===!0&&nt.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,D!==null&&D.renderEnd()};function ri(E,B,Q,K){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Dt=B.isArrayCamera?Yt:Ct;if(!E.frustumCulled||E.intersectsFrustum(Dt)){K&&ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);let Mt=ct.update(E),Et=E.material;Et.visible&&T.push(E,Mt,Et,Q,ge.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Dt=B.isArrayCamera?Yt:Ct;if(!E.frustumCulled||E.intersectsFrustum(Dt)){let Mt=ct.update(E),Et=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ge.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ge.copy(Mt.boundingSphere.center)),ge.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(Et)){let Ht=Mt.groups;for(let jt=0,ve=Ht.length;jt<ve;jt++){let Ot=Ht[jt],fe=Et[Ot.materialIndex];fe&&fe.visible&&T.push(E,Mt,fe,Q,ge.z,Ot,B)}}else Et.visible&&T.push(E,Mt,Et,Q,ge.z,null,B)}}}let yt=E.children;for(let Dt=0,Mt=yt.length;Dt<Mt;Dt++)ri(yt[Dt],B,Q,K)}function gi(E,B,Q,K){let{opaque:Z,transmissive:yt,transparent:Dt}=E;y.setupLightsView(Q),_e===!0&&nt.setGlobalState(A.clippingPlanes,Q),K&&dt.viewport(q.copy(K)),Z.length>0&&tn(Z,B,Q),yt.length>0&&tn(yt,B,Q),Dt.length>0&&tn(Dt,B,Q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function oi(E,B,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){let Ot=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new sn(1,1,{generateMipmaps:!0,type:Ot?Hn:Gn,minFilter:ns,samples:Math.max(4,de.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let yt=y.state.transmissionRenderTarget[K.id],Dt=K.viewport||q;yt.setSize(Dt.z*A.transmissionResolutionScale,Dt.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),Et=A.getActiveCubeFace(),Ht=A.getActiveMipmapLevel();A.setRenderTarget(yt),A.getClearColor(X),J=A.getClearAlpha(),J<1&&A.setClearColor(16777215,.5),A.clear(),Gt&&It.render(Q);let jt=A.toneMapping;A.toneMapping=Qn;let ve=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),_e===!0&&nt.setGlobalState(A.clippingPlanes,K),tn(E,Q,K),$t.updateMultisampleRenderTarget(yt),$t.updateRenderTargetMipmap(yt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let fe=0,$e=B.length;fe<$e;fe++){let Pe=B[fe],{object:Ce,geometry:yn,material:Nt,group:Pn}=Pe;if(Nt.side===Re&&Ce.layers.test(K.layers)){let Te=Nt.side;Nt.side=rn,Nt.needsUpdate=!0,vi(Ce,Q,K,yn,Nt,Pn),Nt.side=Te,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&($t.updateMultisampleRenderTarget(yt),$t.updateRenderTargetMipmap(yt))}A.setRenderTarget(Mt,Et,Ht),A.setClearColor(X,J),ve!==void 0&&(K.viewport=ve),A.toneMapping=jt}function tn(E,B,Q){let K=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,yt=E.length;Z<yt;Z++){let Dt=E[Z],{object:Mt,geometry:Et,group:Ht}=Dt,jt=Dt.material;jt.allowOverride===!0&&K!==null&&(jt=K),Mt.layers.test(Q.layers)&&vi(Mt,B,Q,Et,jt,Ht)}}function vi(E,B,Q,K,Z,yt){D!==null&&Z.isNodeMaterial&&D.setObject(E,Z),E.onBeforeRender(A,B,Q,K,Z,yt),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(A,B,Q,K,E,yt),Z.transparent===!0&&Z.side===Re&&Z.forceSinglePass===!1?(Z.side=rn,Z.needsUpdate=!0,A.renderBufferDirect(Q,B,K,Z,E,yt),Z.side=Oi,Z.needsUpdate=!0,A.renderBufferDirect(Q,B,K,Z,E,yt),Z.side=Re):A.renderBufferDirect(Q,B,K,Z,E,yt),E.onAfterRender(A,B,Q,K,Z,yt)}function xi(E){let B=0;for(let Q of E)Q.texture!==null&&B++;return B}function Xi(E,B,Q){B.isScene!==!0&&(B=Qt);let K=kt.get(E),Z=y.state.lights,yt=y.state.shadowsArray,Dt=Z.state.version,Mt=it.getParameters(E,Z.state,yt,B,Q,y.state.lightProbeGridArray),Et=it.getProgramCacheKey(Mt),Ht=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,K.fog=B.fog;let jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=I.get(E.envMap||K.environment,jt),K.envMapRotation=K.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",ce),Ht=new Map,K.programs=Ht,K.programVariants=new Map);let ve=Ht.get(Et);if(ve!==void 0){if(K.currentProgram===ve&&K.lightsStateVersion===Dt)return zs(E,Mt),ve}else Mt.uniforms=it.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,Q,Mt),E.onBeforeCompile(Mt,A),ve=it.acquireProgram(Mt,Et),Ht.set(Et,ve),K.uniforms=Mt.uniforms;let Ot=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ot.clippingPlanes=nt.uniform),zs(E,Mt),K.needsLights=cr(E),K.lightsStateVersion=Dt,K.needsLights&&(Ot.ambientLightColor.value=Z.state.ambient,Ot.sunLights.value=Z.state.sun,Ot.sunLightShadows.value=Z.state.sunShadow,Ot.directionalLights.value=Z.state.directional,Ot.directionalLightShadows.value=Z.state.directionalShadow,Ot.spotLights.value=Z.state.spot,Ot.spotLightShadows.value=Z.state.spotShadow,Ot.rectAreaLights.value=Z.state.rectArea,Ot.ltc_1.value=Z.state.rectAreaLTC1,Ot.ltc_2.value=Z.state.rectAreaLTC2,Ot.pointLights.value=Z.state.point,Ot.pointLightShadows.value=Z.state.pointShadow,Ot.hemisphereLights.value=Z.state.hemi,Ot.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ot.sunShadowCascade.value=Z.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Z.state.spotLightMatrix,Ot.spotLightMap.value=Z.state.spotLightMap,Ot.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=xi(y.state.lightProbeGridArray),K.currentProgram=ve,K.uniformsList=null,ve}function oa(E,B,Q,K,Z){let yt=kt.get(E),Dt=yt.currentProgram.id+","+K+","+Z,Mt=yt.programVariants.get(Dt);return Mt===void 0?(Mt=Xi(E,B,Q),yt.programVariants.set(Dt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=K,yt.toneMapping=Z),Mt}function Fs(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Ha.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function zs(E,B){let Q=kt.get(E);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function la(E,B,Q,K,Z){B.isScene!==!0&&(B=Qt),$t.resetTextureUnits();let yt=B.fog,Dt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?B.environment:null,Mt=O===null?A.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:xe.workingColorSpace,Et=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ht=I.get(K.envMap||Dt,Et),jt=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ve=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ot=!!Q.morphAttributes.position,fe=!!Q.morphAttributes.normal,$e=!!Q.morphAttributes.color,Pe=Qn;K.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Pe=A.toneMapping);let Ce=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,yn=Ce!==void 0?Ce.length:0,Nt=kt.get(K),Pn=y.state.lights;if(_e===!0&&(We===!0||E!==G)){let De=E===G&&K.id===H;nt.setState(K,E,De)}let Te=!1,Os=!1;K.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Pn.state.version||Z.isBatchedMesh&&Nt.batching===!1||!Z.isBatchedMesh&&Nt.batching===!0||Z.isBatchedMesh&&Nt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Nt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Nt.instancing===!1||!Z.isInstancedMesh&&Nt.instancing===!0||Z.isSkinnedMesh&&Nt.skinning===!1||!Z.isSkinnedMesh&&Nt.skinning===!0||Z.isInstancedMesh&&Nt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Nt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Nt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Nt.instancingMorph===!1&&Z.morphTexture!==null||Nt.envMap!==Ht||K.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==nt.numPlanes||Nt.numIntersection!==nt.numIntersection)||Nt.vertexAlphas!==jt||Nt.vertexTangents!==ve||Nt.morphTargets!==Ot||Nt.morphNormals!==fe||Nt.morphColors!==$e||Nt.morphTargetsCount!==yn||Nt.numLightProbeGrids!==xi(y.state.lightProbeGridArray)?Te=!0:(Nt.outputColorSpace!==Mt||Nt.toneMapping!==Pe)&&(Os=!0):(Te=!0,Nt.__version=K.version);let Mn=Nt.currentProgram;(Te===!0||Os===!0)&&(Mn=Os===!0?oa(K,B,Z,Mt,Pe):Xi(K,B,Z),D&&K.isNodeMaterial&&D.onUpdateProgram(K,Mn,Nt));let Ro=!1,fs=!1,Bs=!1,be=Mn.getUniforms(),un=Nt.uniforms;if(dt.useProgram(Mn.program)&&(Ro=!0,fs=!0,Bs=!0),K.id!==H&&(H=K.id,fs=!0),Ro||G!==E){dt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),be.setValue(V,"projectionMatrix",E.projectionMatrix),be.setValue(V,"viewMatrix",E.matrixWorldInverse);let an=be.map.cameraPosition;an!==void 0&&an.setValue(V,Zt.setFromMatrixPosition(E.matrixWorld)),de.logarithmicDepthBuffer&&be.setValue(V,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&be.setValue(V,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,fs=!0,Bs=!0)}if(Nt.needsLights&&(Pn.state.sunShadowMap.length>0&&be.setValue(V,"sunShadowMap",Pn.state.sunShadowMap,$t),Pn.state.directionalShadowMap.length>0&&be.setValue(V,"directionalShadowMap",Pn.state.directionalShadowMap,$t),Pn.state.spotShadowMap.length>0&&be.setValue(V,"spotShadowMap",Pn.state.spotShadowMap,$t),Pn.state.pointShadowMap.length>0&&be.setValue(V,"pointShadowMap",Pn.state.pointShadowMap,$t)),Z.isSkinnedMesh){be.setOptional(V,Z,"bindMatrix"),be.setOptional(V,Z,"bindMatrixInverse");let De=Z.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),be.setValue(V,"boneTexture",De.boneTexture,$t))}Z.isBatchedMesh&&(be.setOptional(V,Z,"batchingTexture"),be.setValue(V,"batchingTexture",Z._matricesTexture,$t),be.setOptional(V,Z,"batchingIdTexture"),be.setValue(V,"batchingIdTexture",Z._indirectTexture,$t),be.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&be.setValue(V,"batchingColorTexture",Z._colorsTexture,$t));let _i=Q.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&z.update(Z,Q,Mn),(fs||Nt.receiveShadow!==Z.receiveShadow)&&(Nt.receiveShadow=Z.receiveShadow,be.setValue(V,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&B.environment!==null&&(un.envMapIntensity.value=B.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=uy()),fs){if(be.setValue(V,"toneMappingExposure",A.toneMappingExposure),Nt.needsLights&&Bn(un,Bs),yt&&K.fog===!0&&pt.refreshFogUniforms(un,yt),pt.refreshMaterialUniforms(un,K,rt,ot,y.state.transmissionRenderTarget[E.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let De=M,an=0;for(let Pi of y.state.lightProbeGridArray)Pi.texture!==null&&(De.textures[an]=Pi.texture,De.min[an]=Pi.boundingBox.min,De.max[an]=Pi.boundingBox.max,De.resolution[an]=Pi.resolution,De.intensity[an]=Pi.intensity,an++);for(let Pi in De)De[Pi].length=an;un.probesSH.value=De.textures,un.probesMin.value=De.min,un.probesMax.value=De.max,un.probesResolution.value=De.resolution,un.probesIntensity.value=De.intensity}Ha.upload(V,Fs(Nt),un,$t)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ha.upload(V,Fs(Nt),un,$t),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&be.setValue(V,"center",Z.center),be.setValue(V,"modelViewMatrix",Z.modelViewMatrix),be.setValue(V,"normalMatrix",Z.normalMatrix),be.setValue(V,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){let De=K.uniformsGroups;for(let an=0,Pi=De.length;an<Pi;an++){let kd=De[an];St.update(kd,Mn),St.bind(kd,Mn)}}return Mn}function Bn(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function cr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(E,B,Q){let K=kt.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),kt.get(E.texture).__webglTexture=B,kt.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Q=kt.get(E);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Q=0){O=E,L=B,F=Q;let K=null,Z=!1,yt=!1;if(E){let Mt=kt.get(E);if(Mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(V.FRAMEBUFFER,Mt.__webglFramebuffer),q.copy(E.viewport),W.copy(E.scissor),at=E.scissorTest,dt.viewport(q),dt.scissor(W),dt.setScissorTest(at),H=-1;return}else if(Mt.__webglFramebuffer===void 0)$t.setupRenderTarget(E);else if(Mt.__hasExternalTextures)$t.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let jt=E.depthTexture;if(Mt.__boundDepthTexture!==jt){if(jt!==null&&kt.has(jt)&&(E.width!==jt.image.width||E.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(E)}}let Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(yt=!0);let Ht=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[B])?K=Ht[B][Q]:K=Ht[B],Z=!0):E.samples>0&&$t.useMultisampledRTT(E)===!1?K=kt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?K=Ht[Q]:K=Ht,q.copy(E.viewport),W.copy(E.scissor),at=E.scissorTest}else q.copy(mt).multiplyScalar(rt).round(),W.copy(st).multiplyScalar(rt).round(),at=wt;if(Q!==0&&(K=P),dt.bindFramebuffer(V.FRAMEBUFFER,K)&&dt.drawBuffers(E,K),dt.viewport(q),dt.scissor(W),dt.setScissorTest(at),Z){let Mt=kt.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,Q)}else if(yt){let Mt=B;for(let Et=0;Et<E.textures.length;Et++){let Ht=kt.get(E.textures[Et]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Et,Ht.__webglTexture,Q,Mt)}}else if(E!==null&&Q!==0){let Mt=kt.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mt.__webglTexture,Q)}H=-1};function hr(E){let B=kt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=de.textureFormatReadable(E.format),B.__typeReadable=de.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Q,K,Z,yt,Dt,Mt=0){if(!(E&&E.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ht=dt.getBoundFramebuffer(V.READ_FRAMEBUFFER);dt.bindFramebuffer(V.READ_FRAMEBUFFER,Et);try{let jt=E.textures[Mt],ve=jt.format,Ot=jt.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);let fe=hr(jt);if(fe.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-K&&Q>=0&&Q<=E.height-Z&&V.readPixels(B,Q,K,Z,ft.convert(ve),ft.convert(Ot),yt)}finally{dt.bindFramebuffer(V.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,B,Q,K,Z,yt,Dt,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(B>=0&&B<=E.width-K&&Q>=0&&Q<=E.height-Z){let Ht=dt.getBoundFramebuffer(V.READ_FRAMEBUFFER);dt.bindFramebuffer(V.READ_FRAMEBUFFER,Et);let jt=E.textures[Mt],ve=jt.format,Ot=jt.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);let fe=hr(jt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,$e),V.bufferData(V.PIXEL_PACK_BUFFER,yt.byteLength,V.STREAM_READ),V.readPixels(B,Q,K,Z,ft.convert(ve),ft.convert(Ot),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(V.READ_FRAMEBUFFER,Ht);let Pe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await op(V,Pe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,$e),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,yt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer($e),V.deleteSync(Pe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Q=0){let K=Math.pow(2,-Q),Z=Math.floor(E.image.width*K),yt=Math.floor(E.image.height*K),Dt=B!==null?B.x:0,Mt=B!==null?B.y:0;$t.setTexture2D(E,0),dt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Dt,Mt,Z,yt),dt.unbindTexture()},this.copyTextureToTexture=function(E,B,Q=null,K=null,Z=0,yt=0){let Dt,Mt,Et,Ht,jt,ve,Ot,fe,$e,Pe=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(Q!==null)Dt=Q.max.x-Q.min.x,Mt=Q.max.y-Q.min.y,Et=Q.isBox3?Q.max.z-Q.min.z:1,Ht=Q.min.x,jt=Q.min.y,ve=Q.isBox3?Q.min.z:0;else{let be=Math.pow(2,-Z);Dt=Math.floor(E.width*be),Mt=Math.floor(E.height*be),E.isDataArrayTexture?Et=Pe.depth:E.isData3DTexture?Et=Math.floor(Pe.depth*be):Et=1,Ht=0,jt=0,ve=0}K!==null?(Ot=K.x,fe=K.y,$e=K.z):(Ot=0,fe=0,$e=0);let Ce=ft.convert(B.format),yn=ft.convert(B.type),Nt;B.isData3DTexture?($t.setTexture3D(B,0),Nt=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($t.setTexture2DArray(B,0),Nt=V.TEXTURE_2D_ARRAY):($t.setTexture2D(B,0),Nt=V.TEXTURE_2D),dt.activeTexture(V.TEXTURE0),dt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),dt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),dt.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let Pn=dt.getParameter(V.UNPACK_ROW_LENGTH),Te=dt.getParameter(V.UNPACK_IMAGE_HEIGHT),Os=dt.getParameter(V.UNPACK_SKIP_PIXELS),Mn=dt.getParameter(V.UNPACK_SKIP_ROWS),Ro=dt.getParameter(V.UNPACK_SKIP_IMAGES);dt.pixelStorei(V.UNPACK_ROW_LENGTH,Pe.width),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pe.height),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ht),dt.pixelStorei(V.UNPACK_SKIP_ROWS,jt),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,ve);let fs=E.isDataArrayTexture||E.isData3DTexture,Bs=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let be=kt.get(E),un=kt.get(B),_i=kt.get(be.__renderTarget),De=kt.get(un.__renderTarget);dt.bindFramebuffer(V.READ_FRAMEBUFFER,_i.__webglFramebuffer),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let an=0;an<Et;an++)fs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,kt.get(E).__webglTexture,Z,ve+an),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,kt.get(B).__webglTexture,yt,$e+an)),V.blitFramebuffer(Ht,jt,Ht+Dt,jt+Mt,Ot,fe,Ot+Dt,fe+Mt,V.DEPTH_BUFFER_BIT,V.NEAREST);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||kt.has(E)){let be=kt.get(E),un=kt.get(B);dt.bindFramebuffer(V.READ_FRAMEBUFFER,N),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let _i=0;_i<Et;_i++)fs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,be.__webglTexture,Z,ve+_i):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,Z),Bs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,un.__webglTexture,yt,$e+_i):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,un.__webglTexture,yt),Z!==0?V.blitFramebuffer(Ht,jt,Ht+Dt,jt+Mt,Ot,fe,Ot+Dt,fe+Mt,V.COLOR_BUFFER_BIT,V.NEAREST):Bs?V.copyTexSubImage3D(Nt,yt,Ot,fe,$e+_i,Ht,jt,Dt,Mt):V.copyTexSubImage2D(Nt,yt,Ot,fe,Ht,jt,Dt,Mt);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Bs?E.isDataTexture||E.isData3DTexture?V.texSubImage3D(Nt,yt,Ot,fe,$e,Dt,Mt,Et,Ce,yn,Pe.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Nt,yt,Ot,fe,$e,Pe.width,Pe.height,Et,Ce,Pe.data):V.texSubImage3D(Nt,yt,Ot,fe,$e,Dt,Mt,Et,Ce,yn,Pe):E.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,yt,Ot,fe,Dt,Mt,Ce,yn,Pe.data):E.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,yt,Ot,fe,Pe.width,Pe.height,Ce,Pe.data):V.texSubImage2D(V.TEXTURE_2D,yt,Ot,fe,Dt,Mt,Ce,yn,Pe);dt.pixelStorei(V.UNPACK_ROW_LENGTH,Pn),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Te),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,Os),dt.pixelStorei(V.UNPACK_SKIP_ROWS,Mn),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,Ro),yt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Nt),dt.unbindTexture()},this.initRenderTarget=function(E){kt.get(E).__webglFramebuffer===void 0&&$t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$t.setTextureCube(E,0):E.isData3DTexture?$t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$t.setTexture2DArray(E,0):$t.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){L=0,F=0,O=null,dt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Ju=Math.PI*2,$=(i,t=0,e=1)=>i<t?t:i>e?e:i,ut=(i,t,e)=>i+(t-i)*e,Es=(i,t,e)=>{let n=$((e-i)/(t-i));return n*n*(3-2*n)},En=(i,t,e,n)=>ut(i,t,1-Math.exp(-e*n)),Yu=(i,t)=>{let e=(t-i)%Ju;return e>Math.PI&&(e-=Ju),e<-Math.PI&&(e+=Ju),e};function he(i){let t=(typeof i=="string"?cn(i):i)>>>0||1,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.int=(n,s)=>n+Math.floor(e()*(s-n+1)),e.de=n=>n[Math.floor(e()*n.length)],e.faixa=(n,s)=>n+e()*(s-n),e.gauss=()=>{let n=0;for(let s=0;s<4;s++)n+=e();return(n-2)/.58},e.peso=n=>{let s=0;for(let r in n)s+=n[r];let a=e()*s;for(let r in n)if(a-=n[r],a<=0)return r;return Object.keys(n)[0]},e}function cn(i){let t=2166136261;i=""+i;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var Vi=i=>new Promise(t=>setTimeout(t,i));function ro(i){let t=parseInt(i.slice(1),16);return[t>>16,t>>8&255,t&255]}function ze(i,t,e){let n=ro(i),s=ro(t);return"#"+n.map((a,r)=>Math.round(ut(a,s[r],e)).toString(16).padStart(2,"0")).join("")}var oe=i=>{let[t,e,n]=ro(i);return(t*.3+e*.59+n*.11)/255};var He=null;async function Jp(i){let t=await fetch(i);if(!t.ok)throw Error("jogador "+t.status);let e=await t.arrayBuffer(),n=new Uint8Array(e);n[0]===31&&n[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let s=new DataView(e),a=s.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,a))),o=8+a,l={I2:Int16Array,U2:Uint16Array,U1:Uint8Array},c=p=>{let v=r.a[p];if(!v)return null;let[m,g,_,S]=v;if(!S)return new l[_](e.slice(o+m,o+m+g*+_[1]));let M=new Uint8Array(e,o+m,g*2),T=new l[_](g);for(let y=0;y<g;y++){let x=M[y]|M[g+y]<<8;T[y]=y>=S?x+T[y-S]:x}return T},u=c("base"),f=new Float32Array(u.length);for(let p=0;p<f.length;p++)f[p]=u[p]*r.q;let d={};for(let p in r.parts){let v=r.parts[p];d[p]={mat:v.mat,nw:v.nw,nr:v.nr,i:c(p+".i"),w:c(p+".w"),m:c(p+".m"),r:c(p+".r"),u:c(p+".u"),s:c(p+".s"),k:c(p+".k"),l:[c(p+".0"),c(p+".1"),c(p+".2")]},d[p].t=c(p+".t")||d[p].l[0]}let h={};return r.morphs.forEach((p,v)=>h[p]=v),He={q:r.q,nB:r.nBase,B:f,mo:c("morphs"),ix:h,ossos:r.bones,juntas:r.joints,jOff:r.jointOff,P:d,rect:r.rect}}var ea=()=>He,dy=new Proxy({},{get:(i,t)=>He.ossos.findIndex(e=>e[0]===t)});function Yp(i,t){let e={},s=(c,u)=>{u&&He.ix[c]!==void 0&&(e[c]=(e[c]||0)+u)},a=$((t-10)/9.5),r=1-a*a*(3-2*a),o=$((t-27)/63)*.92,l=1-r-o;for(let[c,u]of[["child",r],["young",l],["old",o]]){if(u<=0)continue;s(`m.${c}`,u),s(`m.${c}.african`,u*i.af),s(`m.${c}.asian`,u*i.as),s(`m.${c}.caucasian`,u*i.ca);let f=c==="old"?"young":c;s(`m.${f}.${i.peso>0?"gordo":"magro"}`,u*Math.abs(i.peso)),s(`m.${f}.${i.altura>0?"alto":"baixo"}`,u*Math.abs(i.altura)),f==="young"&&s(`m.young.${i.musculo>0?"forte":"fraco"}`,u*Math.abs(i.musculo))}for(let c in i.rosto){let u=i.rosto[c];s(c+(u<0?"-":"+"),Math.abs(u)*(1-.35*r))}if(i.forma)for(let c in i.forma)s("forma."+c,i.forma[c]*(1-.4*r));return e}function Kp(i){let t=He.nB*3,e=new Float32Array(t);e.set(He.B);for(let o in i){let l=i[o]*He.q,c=He.ix[o]*t,u=He.mo;for(let f=0;f<t;f++){let d=u[c+f];d&&(e[f]+=d*l)}}let n=He.juntas.map((o,l)=>{let c=0,u=0,f=0;for(let h of o)c+=e[h*3],u+=e[h*3+1],f+=e[h*3+2];let d=He.jOff[l]||[0,0,0];return[c/o.length+d[0],u/o.length+d[1],f/o.length+d[2]]}),[s,a,r]=n[0];for(let o=0;o<t;o+=3)e[o]-=s,e[o+1]-=a,e[o+2]-=r;for(let o of n)o[0]-=s,o[1]-=a,o[2]-=r;return{P:e,J:n}}function fy(i){let t=["peE","peD"].map(e=>{let n=He.juntas[dy[e]],s=0,a=0,r=0;for(let o of n)s+=i[o*3],a+=i[o*3+1],r+=i[o*3+2];return[s/n.length,a/n.length,r/n.length]});return(e,n)=>{let s=e[n*3],a=s<0==t[0][0]<0?t[0]:t[1];return e[n*3+2]-a[2]>.072||e[n*3+1]-a[1]<-.024}}function Ku(i,t,e,n=1,s){let a=t.map(_=>He.P[_]).filter(_=>_&&_.l[e].length),r=0,o=0,l=a.map(_=>{let S=_.l[e],M=new Int32Array(_.nr).fill(-1),T=0;for(let x=0;x<S.length;x++)M[S[x]]<0&&(M[S[x]]=T++);let y=r;return r+=T,o+=S.length,{mp:M,c:T,o:y}}),c=new Float32Array(r*3),u=new Int8Array(r*4),f=new Float32Array(r*2),d=new Uint8Array(r*4),h=new Uint8Array(r*4),p=r>65535?new Uint32Array(o):new Uint16Array(o),v=0,m=(s||[]).map(()=>new Float32Array(r*3));a.forEach((_,S)=>{let{mp:M,c:T,o:y}=l[S],x=_.m,b=He.q*n,R=new Float32Array(_.nw*3);for(let U=0;U<_.nw;U++){let L=_.w[U*2]/16384,F=_.w[U*2+1]/16384,O=1-L-F,H=_.i[U*3]*3,G=_.i[U*3+1]*3,q=_.i[U*3+2]*3;for(let W=0;W<3;W++)R[U*3+W]=i[H+W]*L+i[G+W]*F+i[q+W]*O+x[U*3+W]*b}let A=new Float32Array(_.nw*3),C=_.t,D=_.r;for(let U=0;U<C.length;U+=3){let L=D[C[U]]*3,F=D[C[U+1]]*3,O=D[C[U+2]]*3,H=R[F]-R[L],G=R[F+1]-R[L+1],q=R[F+2]-R[L+2],W=R[O]-R[L],at=R[O+1]-R[L+1],X=R[O+2]-R[L+2],J=G*X-q*at,j=q*W-H*X,ot=H*at-G*W;for(let rt of[L,F,O])A[rt]+=J,A[rt+1]+=j,A[rt+2]+=ot}for(let U=0;U<_.nr;U++){let L=M[U];if(L<0)continue;let F=y+L,O=D[U],H=Math.hypot(A[O*3],A[O*3+1],A[O*3+2])||1;for(let G=0;G<3;G++)c[F*3+G]=R[O*3+G],u[F*4+G]=Math.round(A[O*3+G]/H*127);f[F*2]=_.u[U*2]/16384,f[F*2+1]=_.u[U*2+1]/16384;for(let G=0;G<4;G++)d[F*4+G]=_.s[O*4+G],h[F*4+G]=_.k[O*4+G];m.forEach((G,q)=>{let W=He.ix[s[q]]*He.nB*3,at=_.w[O*2]/16384,X=_.w[O*2+1]/16384,J=1-at-X;for(let j=0;j<3;j++)G[F*3+j]=(He.mo[W+_.i[O*3]*3+j]*at+He.mo[W+_.i[O*3+1]*3+j]*X+He.mo[W+_.i[O*3+2]*3+j]*J)*b})}let P=_.l[e],N=_===He.P.tornozelo||_===He.P.meia?fy(i):null;for(let U=0;U<P.length;U+=3){let L=M[P[U]]+y,F=M[P[U+1]]+y,O=M[P[U+2]]+y;N&&N(c,L)&&N(c,F)&&N(c,O)||(p[v++]=L,p[v++]=F,p[v++]=O)}});let g=new Be;return g.setAttribute("position",new ae(c,3)),g.setAttribute("normal",new ae(u,4,!0)),g.setAttribute("uv",new ae(f,2)),g.setAttribute("skinIndex",new ae(d,4)),g.setAttribute("skinWeight",new ae(h,4,!0)),g.setIndex(new ae(v<o?p.slice(0,v):p,1)),m.length&&(g.morphAttributes.position=m.map(_=>new ae(_,3)),g.morphTargetsRelative=!0),g.boundingSphere=new wn(new k,2.2),g}function Zp(i){let t=He.ossos.map(([e])=>{let n=new Ua;return n.name=e,n});return He.ossos.forEach(([e,n],s)=>{let a=i[s],r=n>=0?i[n]:[0,0,0];t[s].position.set(a[0]-r[0],a[1]-r[1],a[2]-r[2]),n>=0&&t[n].add(t[s])}),t}var Ze=null;async function nm(i){let t=await fetch(i);if(!t.ok)throw Error("movimentos "+t.status);let e=await t.arrayBuffer(),n=new Uint8Array(e);n[0]===31&&n[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let s=new DataView(e).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,s))),r=4+s,o=a.ossos.length;Ze={nb:o,ossos:a.ossos,c:{},ix:{}},a.ossos.forEach((l,c)=>Ze.ix[l]=c),Ze.esp=a.ossos.map(l=>{let c=l.at(-1);return c==="E"&&a.ossos.includes(l.slice(0,-1)+"D")?Ze.ix[l.slice(0,-1)+"D"]:c==="D"&&a.ossos.includes(l.slice(0,-1)+"E")?Ze.ix[l.slice(0,-1)+"E"]:Ze.ix[l]});for(let l in a.clipes){let c=a.clipes[l];Ze.c[l]={...c,q:new Int16Array(e,r+c.o,c.n*o*4),h:new Int16Array(e,r+c.o+c.n*o*8,c.n*4),dur:(c.l?c.n:c.n-1)/30}}return Ze}var im=()=>Ze,Rs=1/32767,oT=new Float32Array(4);function sm(i,t,e,n,s,a,r,o,l,c,u){e*r+n*o+s*l+a*c<0&&(r=-r,o=-o,l=-l,c=-c);let f=e+(r-e)*u,d=n+(o-n)*u,h=s+(l-s)*u,p=a+(c-a)*u,v=1/Math.sqrt(f*f+d*d+h*h+p*p||1);i[t]=f*v,i[t+1]=d*v,i[t+2]=h*v,i[t+3]=p*v}function qa(i,t,e,n=0){let s=Ze.c[i],a=t*30;s.l?a=(a%s.n+s.n)%s.n:a=$(a,0,s.n-1.001);let r=Math.floor(a),o=s.l?(r+1)%s.n:Math.min(r+1,s.n-1),l=a-r,c=Ze.nb,u=s.q,f=s.h,d=n?-1:1;for(let h=0;h<c;h++){let p=(n?Ze.esp[h]:h)*4,v=(r*c+h)*4,m=(o*c+h)*4;sm(e.q,p,u[v]*Rs,u[v+1]*Rs*d,u[v+2]*Rs*d,u[v+3]*Rs,u[m]*Rs,u[m+1]*Rs*d,u[m+2]*Rs*d,u[m+3]*Rs,l)}for(let h=0;h<4;h++)e.h[h]=ut(f[r*4+h],f[o*4+h],l)/8192*(h===0?d:1);return e}var Lc=()=>({q:new Float32Array(Ze.nb*4),h:new Float32Array(4)});function Xa(i,t,e,n=i,s){for(let a=0;a<Ze.nb;a++){let r=s?e*s[a]:e,o=a*4;if(r<=0){if(n!==i)for(let l=0;l<4;l++)n.q[o+l]=i.q[o+l];continue}sm(n.q,o,i.q[o],i.q[o+1],i.q[o+2],i.q[o+3],t.q[o],t.q[o+1],t.q[o+2],t.q[o+3],r)}for(let a=0;a<4;a++)n.h[a]=ut(i.h[a],t.h[a],e);return n}var Dc=(i,t,e,n,s,a)=>{let r=i[t],o=i[t+1],l=i[t+2],c=i[t+3];i[t]=c*e+r*a+o*s-l*n,i[t+1]=c*n-r*s+o*a+l*e,i[t+2]=c*s+r*n-o*e+l*a,i[t+3]=c*a-r*e-o*n-l*s},is=(i,t,e,n,s,a)=>{let r=i[t],o=i[t+1],l=i[t+2],c=i[t+3];i[t]=a*r+e*c+n*l-s*o,i[t+1]=a*o-e*l+n*c+s*r,i[t+2]=a*l+e*o-n*r+s*c,i[t+3]=a*c-e*r-n*o-s*l},py=(i,t,e)=>{let n=i[t+3],s=1;n<0&&(s=-1,n=-n);let a=Math.acos($(n,-1,1)),r=Math.sin(a);if(r<1e-4)return;let o=Math.sin(a*e)/r*s;i[t]*=o,i[t+1]*=o,i[t+2]*=o,i[t+3]=Math.cos(a*e)},ti=(i,t)=>{let e=Math.sin(t/2);return[i===0?e:0,i===1?e:0,i===2?e:0,Math.cos(t/2)]},qe=new k,Nc=new k,na=new k,Qp=new k,di=new Ve,Zu=new Ve,lT=new Xt,$n=new k,jp=new k,tm=new k,am=()=>am.m??=Float32Array.from(Ze.ossos.map(i=>/torax|peito|pescoco|cabeca|clav|braco|mao/.test(i)?1:i==="lombar"?.5:0)),Uc=[["andar",1.25],["trote",3],["correr",5.7],["sprint",8.3]],Ja=class{constructor(t){this.J=t,this.P=Lc(),this.A=Lc(),this.B=Lc(),this.X=Lc(),this.xk=0,this.fase=Math.random(),this.t=Math.random()*9,this.pa=0,this.v=0,this.inc=0,this.incL=0,this.ang=0,this.lat=0,this.re=0,this.gy=null,this.pis=1+Math.random()*3,this.cabY=0,this.cabP=0,this.wa=0;let e=t.o?.dna?.semente||Math.random()*1e6|0,n=o=>{let l=Math.sin(e*12.9898+o*78.233)*43758.5453;return l-Math.floor(l)};this.jeito={braco:.9+.3*n(1),tronco:(n(2)-.5)*.07,perna:.96+.1*n(3),abre:(n(4)-.4)*.14,cab:(n(5)-.5)*.1,par:n(6)<.5?"parado":"parado2"},this.os=Ze.ossos.map(o=>t.b[o]);let s=(o,l)=>t.b[l].position.length();this.perna=s("coxaE","canelaE")+s("canelaE","peE");let a=t.J,r=o=>my(t,o);this.hA=a[r("peE")][1]-t.pe,this.hT=a[r("pontaE")][1]-t.pe,this.rest=t.b.quadril.position.clone(),this.vis=new k}anda(t,e,n,s){let{A:a,B:r}=this,o=Ze.c,l=this.perna*this.J.esc,c=Math.abs(n),u=this.jeito,f=0;for(;f<Uc.length-2&&e>Uc[f+1][1];)f++;let[d,h]=Uc[f],[p,v]=Uc[f+1],m=$((e-h)/(v-h),0,1.25),g=ut(o[d].passo,o[p].passo,m)*l*(e<h?$(e/h,.62,1):1),_=this.wl=En(this.wl||0,c>1&&c<2.2?1:0,9,t),S=this.wt=En(this.wt||0,c>=2.2?1:0,9,t),M=n>0?"ladoE":"ladoD",T=o[M].passo*l,y=o.tras.passo*l*ut(1,1.5,$((e-1)/2)),x=ut(ut(g,T,_),y,S);this.fase=(this.fase+t*Math.min(e/Math.max(x,.3),2.7))%1;let b=this.fase;if(qa(d,b*o[d].dur,a),m>0&&(qa(p,b*o[p].dur,r),Xa(a,r,Math.min(m,1))),u.braco!==1)for(let R of["bracoE","bracoD"])py(a.q,Ze.ix[R]*4,ut(1,u.braco,.6));_>.01&&(qa(M,b*o[M].dur,r),Xa(a,r,_)),S>.01&&(qa("tras",b*o.tras.dur,r),Xa(a,r,S)),Xa(s,a,Es(.05,.75,e))}passo(t,e){let{P:n,A:s,B:a,J:r}=this,o=r.grupo,l=r.esc,c=this.perna*l,u=this.jeito,f=Ze.ix;this.t+=t;let d=Math.hypot(e.vx,e.vz);this.v=En(this.v,d,12,t);let h=this.v,p=d>.25?Yu(e.yaw,Math.atan2(e.vx,e.vz)):0,v=Math.abs(p),m=e.base||(e.gol?"guarda":e.tenso>.5?"pronto":u.par);qa(m,this.t*(e.gol?1.1:1),n),h>.06&&this.anda(t,h,p,n);let g=v<=1?p:v<2.2?p-Math.sign(p)*Math.PI/2:p-Math.sign(p)*Math.PI;if(this.ang=En(this.ang,$(g,-1,1)*Math.min(1,d/1.4),9,t),Math.abs(this.ang)>.01){is(n.q,f.quadril*4,...ti(1,this.ang));for(let W of["lombar","torax","peito"])is(n.q,f[W]*4,...ti(1,-this.ang*.27))}let _=Math.cos(e.yaw),S=Math.sin(e.yaw),M=Math.max(t,.001),T=$((e.vx-(this.pvx??e.vx))/M,-12,12),y=$((e.vz-(this.pvz??e.vz))/M,-12,12);this.pvx=e.vx,this.pvz=e.vz;let x=T*S+y*_,b=T*_-y*S;this.inc=En(this.inc,$(x*.022,-.2,.16),6,t),this.incL=En(this.incL,$(-b*.03,-.26,.26),6,t);let R=this.inc+u.tronco*$(h/3);is(n.q,f.quadril*4,...ti(0,R*.55));for(let W of["E","D"])is(n.q,f["coxa"+W]*4,...ti(0,-R*.42));if(is(n.q,f.lombar*4,...ti(0,R*.45)),is(n.q,f.quadril*4,...ti(2,this.incL)),is(n.q,f.torax*4,...ti(2,-this.incL*.35)),e.cond&&h>1){for(let[W,at]of[["bracoE",.16],["bracoD",-.16]])is(n.q,f[W]*4,...ti(2,at*e.cond));Dc(n.q,f.lombar*4,...ti(0,.05*e.cond))}let A=e.acao,C=0,D=0,P=0,N=0;A?((!this.ua||this.ua.clipe!==A.clipe||A.t<this.ua.t-.05)&&this.pa>.2&&(this.X.q.set(this.Y||n.q),this.xk=1),this.ua=A,this.pa=1,this.tu=A.t):this.pa>0&&(this.pa=Math.max(0,this.pa-t/(this.ua?.sai??.24)),this.tu+=t);let U=A||(this.pa>0?this.ua:null),L=0;if(this.anc=null,U){let W=Ze.c[U.clipe],at=(U.de??0)+(A?A.t:this.tu)*(U.vel??1);if(W&&at>=0){qa(U.clipe,at,a,U.esp);let X=W.l||U.fica?1:1-Es(W.dur-(U.sai??.24),W.dur,at);L=(A?Es(0,U.ent??.1,at-Math.max(0,U.de??0)):Es(0,1,this.pa))*X*(U.peso??1);let J=U.cima?am():null,j=n.h[3];if(Xa(n,a,L,n,J),J&&(n.h[3]=j),U.semAlt&&(n.h[3]=ut(n.h[3],0,L)),J||(P=a.h[0]*c*L,N=a.h[2]*c*L,W.abs&&(C=L,D=a.h[1]*this.perna)),U.anc){let ot=U.anc,rt=W.pe?W.pe[0]*(U.esp?-1:1)*c:0,gt=W.pe?W.pe[2]*c:0,Ft=(A?Es(0,1,$(at-Math.max(0,U.de??0),0,9)/Math.max(.05,(W.tc-Math.max(0,U.de??0))*.92)):1)*X*(A?1:Es(0,1,this.pa));this.anc={x:ot.x-(rt*_+gt*S),z:ot.z-(-rt*S+gt*_),w:Ft}}}}if(this.xk>0&&(this.xk=Math.max(0,this.xk-t/.16),Xa(n,this.X,Es(0,1,this.xk),n)),(this.Y??=new Float32Array(n.q.length)).set(n.q),e.olha&&!(U&&U.semCabeca)){qe.set(e.olha.x-e.x,e.olha.y-1.5,e.olha.z-e.z);let W=Math.hypot(qe.x,qe.z),at=Yu(e.yaw,Math.atan2(qe.x,qe.z));at=Math.abs(at)>2.3?0:$(at,-1.05,1.05);let X=$(-Math.atan2(qe.y,Math.max(W,1)),-.45,.42);this.cabY=En(this.cabY,at,6,t),this.cabP=En(this.cabP,X,6,t)}else this.cabY=En(this.cabY,0,5,t),this.cabP=En(this.cabP,0,5,t);let F=(U&&!U.cima?ut(1,.35,L):1)*(U?.cab??1);for(let[W,at]of[["peito",.16],["pescoco",.36],["cabeca",.44]])is(n.q,f[W]*4,...ti(1,this.cabY*at*F)),Dc(n.q,f[W]*4,...ti(0,this.cabP*(W==="peito"?.08:at)*F*.8));e.ergue&&(Dc(n.q,f.pescoco*4,...ti(0,-e.ergue*.45)),Dc(n.q,f.cabeca*4,...ti(0,-e.ergue*.55)));for(let W=0;W<Ze.nb;W++){let at=W*4;this.os[W].quaternion.set(n.q[at],n.q[at+1],n.q[at+2],n.q[at+3])}let O=En(this.mao??.5,e.gol?.16:U&&!U.cima&&U.maos!=null?U.maos:.4+.77*$((h-.8)/2.4),8,t);this.mao=O;for(let W of["E","D"]){let at=W==="E"?1:-1;r.b["dedosA"+W].quaternion.setFromAxisAngle(qe.set(0,.25*at,-1*at).normalize(),O),r.b["dedosB"+W].quaternion.setFromAxisAngle(qe.set(0,.25*at,-1*at).normalize(),O*1.35),r.b["polegar"+W]&&r.b["polegar"+W].quaternion.setFromAxisAngle(qe.set(0,-at,0),O*.45)}let H=r.b.quadril,G=9;for(let W of["E","D"])$n.copy(r.b["coxa"+W].position).applyQuaternion(H.quaternion),di.copy(H.quaternion).multiply(r.b["coxa"+W].quaternion),$n.add(qe.copy(r.b["canela"+W].position).applyQuaternion(di)),di.multiply(r.b["canela"+W].quaternion),$n.add(qe.copy(r.b["pe"+W].position).applyQuaternion(di)),di.multiply(r.b["pe"+W].quaternion),G=Math.min(G,$n.y+qe.set(0,-this.hA,-.055).applyQuaternion(di).y),$n.add(qe.copy(r.b["ponta"+W].position).applyQuaternion(di)),di.multiply(r.b["ponta"+W].quaternion),G=Math.min(G,$n.y+qe.set(0,-this.hT,0).applyQuaternion(di).y,$n.y+qe.set(0,-this.hT,.075).applyQuaternion(di).y);let q=ut(-G+n.h[3]*this.perna,D,C);if(this.gy=this.gy===null?q:En(this.gy,q,C>.01?26:38,t),H.position.set(P/l,this.gy,N/l),this.vis.set(e.x,e.y||0,e.z),this.anc&&this.anc.w>0){let W=this.anc;this.vis.x=ut(e.x,W.x,W.w),this.vis.z=ut(e.z,W.z,W.w)}if(o.position.copy(this.vis),o.rotation.y=e.yaw,this.pis-=t,r.faces){let W=this.pis<.12?Math.sin($(this.pis/.12)*Math.PI):0;this.pis<0&&(this.pis=2+Math.random()*4),r.rosto(0,W),r.rosto(1,this.sor=En(this.sor||0,e.sorri||0,5,t)),r.rosto(2,this.esf=En(this.esf||0,e.forca||0,8,t)),r.rosto(3,this.esp=En(this.esp||0,e.espanto||0,6,t))}}alcanca(t,e,n,s,a,r){if(a<=0)return;let o=this.J,l=o.b[t],c=o.b[e],u=o.b[n];o.grupo.updateMatrixWorld(!0),l.getWorldPosition($n),c.getWorldPosition(qe),u.getWorldPosition(Nc);let f=$n.distanceTo(qe),d=qe.distanceTo(Nc);na.copy(s).sub($n);let h=$(na.length(),.08,(f+d)*.995);na.normalize(),Qp.copy(r).addScaledVector(na,-r.dot(na)).normalize();let p=$((f*f+h*h-d*d)/(2*f*h),-1,1),v=Math.sqrt(1-p*p);jp.copy($n).addScaledVector(na,p*f).addScaledVector(Qp,v*f),tm.copy($n).addScaledVector(na,h);let m=(g,_,S,M)=>{g.getWorldQuaternion(di),S.normalize(),M.normalize(),Zu.setFromUnitVectors(S,M),a<1&&Zu.slerp(new Ve,1-a),g.parent.getWorldQuaternion(em);let T=Zu.multiply(di);g.quaternion.copy(em.invert().multiply(T)),g.updateMatrixWorld(!0)};m(l,c,qe.clone().sub($n),jp.clone().sub($n)),c.getWorldPosition(qe),u.getWorldPosition(Nc),m(c,u,Nc.clone().sub(qe),tm.clone().sub(qe))}osso(t,e){return this.J.grupo.updateMatrixWorld(!0),this.J.b[t].getWorldPosition(e||new k)}},em=new Ve,my=(i,t)=>ea().ossos.findIndex(e=>e[0]===t);var Xe=(i,t,e)=>{let n=$((e-i)/(t-i));return n*n*(3-2*n)},gy=(i,t,e)=>i+(t-i)*e,Fc={degrade:{n:560,onde:i=>Xe(.36,.56,i.a),m:i=>.026,alto:i=>.011+.01*Xe(.5,.9,i.a),d:i=>[i.lado*.3-i.x*.1,.05,.9],w:.0125,col:[0,1,2,3],jit:.55,seg:3},topete:{n:560,onde:i=>Xe(.36,.58,i.a),m:i=>.052-.022*Xe(40,130,i.f),alto:i=>.04-.026*Xe(25,110,i.f),d:i=>[i.x*.35+i.lado*.12,.12,-1],w:.0135,col:[0,1,2],jit:.16,seg:4},lateral:{n:600,onde:i=>Xe(.2,.42,i.a),m:i=>i.a>.5?.06:.034,alto:i=>i.a>.5?.017:.006,d:i=>i.a>.42||i.x*i.lado<0&&i.a>.3?[i.lado*.95,-.1,i.f<70?.3:-.35]:[i.x*.2,-.75,-.55],w:.0135,col:[0,1,2],jit:.14,seg:4},classico:{n:600,onde:i=>Xe(.1,.3,i.a),m:i=>.036,alto:i=>.01+.006*Xe(.4,.9,i.a),d:i=>[i.x*.45+i.lado*.25,-.55*(1-i.a),i.f<95?.8:-.5],w:.0125,col:[0,1,2,3],jit:.24,seg:3},medio:{n:720,onde:i=>Xe(0,.16,i.a),m:i=>.074,alto:i=>.013+.01*Xe(.4,.9,i.a),d:i=>[i.x*1+Math.sign(i.x||1)*.25,-.95*(1-i.a*.8),i.f<60?-.15:-.75],w:.015,col:[4,5,0],jit:.22,seg:5},cacheado:{n:330,onde:i=>Xe(.34,.54,i.a),m:i=>.036,alto:i=>.03,d:i=>[i.x*.55,.1,i.f<85?.55:-.35],w:.0085,col:[0,1],cacho:{r:.0058,v:2.1},jit:.7,seg:11},cachosCheios:{n:460,onde:i=>Xe(.02,.22,i.a),m:i=>.05,alto:i=>.036,d:i=>[i.x*.9,-.35*(1-i.a),i.f<80?.4:-.45],w:.0095,col:[0,1],cacho:{r:.0068,v:2.4},jit:.6,seg:12},afro:{n:1150,onde:i=>Xe(-.02,.2,i.a)*Xe(-.1,.7,i.sd),m:i=>.01,alto:i=>.012+.04*Xe(0,.85,i.a),d:i=>[i.x*.2,.05,.1],w:.024,col:[6],jit:3,seg:3,frouxo:1},flat:{n:900,onde:i=>Xe(.4,.52,i.a),m:i=>.004,alto:i=>$((1.3-i.a*.98)*.112,.026,.07),d:i=>[0,.3,0],w:.019,col:[6],jit:.5,seg:3,frouxo:1},moicano:{n:380,onde:i=>Xe(.34,.16,Math.abs(i.x))*Xe(.25,.5,i.a+(i.f>120?.35:0)),m:i=>.034,alto:i=>.036,d:i=>[-i.x*.4,.2,-.75],w:.0125,col:[0,1,2],jit:.22,seg:4},twists:{n:150,onde:i=>Xe(.2,.42,i.a),m:i=>.036,alto:i=>.028,d:i=>[i.x*.75,-.15,i.f<85?.65:-.45],w:.0085,col:[7],jit:.45,seg:5,rolo:1},trancas:{linhas:9,col:[7]},ralo:{n:320,onde:i=>Xe(.12,.35,i.a)*(i.a>.55?Xe(2.2,4.2,i.sd-2.2*(i.f<60?1:0)):1),m:i=>.024,alto:i=>.007,d:i=>[i.x*.3,-.35,-.6],w:.0115,col:[3,2],jit:.2,seg:3}},vy={n:760,m:i=>.0105,alto:i=>.003,w:.007,col:[3,2,1],jit:.55,seg:2},xy=(i,t,e,n)=>Math.sin(i*61+n)*Math.cos(e*53+n*1.7)*.6+Math.sin(t*47+i*39+n*2.3)*.4;function rm(i,t,e,n,s){let a=Fc[t],r=i.attributes.position.array,o=i.attributes.normal.array,l=i.index.array,c=he((n.semente||1)+909),u=[],f=[],d=[],h=[],p=[],v=[],m=[],{q:g,ba:_,cy:S,cz:M}=s,T=(n.semente||1)%97,y=[1,.42,0][e];if(!y)return null;let x=e?1.75:1,b=(L,F,O)=>{let H=[],G=[],q=0;for(let X=0;X<l.length;X+=3){let J=l[X],j=l[X+1],ot=l[X+2],rt=(F(J)+F(j)+F(ot))/3;if(rt<.04)continue;let gt=r[j*3]-r[J*3],Ft=r[j*3+1]-r[J*3+1],mt=r[j*3+2]-r[J*3+2],st=r[ot*3]-r[J*3],wt=r[ot*3+1]-r[J*3+1],Ct=r[ot*3+2]-r[J*3+2];q+=Math.hypot(Ft*Ct-mt*wt,mt*st-gt*Ct,gt*wt-Ft*st)*rt,H.push(q),G.push(X)}if(!G.length)return;let W=Math.round(L.n*y*(O?.4+.6*n.barba:1)),at=e?Math.min(L.seg,L.cacho?7:2):L.seg;for(let X=0;X<W;X++){let J=(X+c())/W*q,j=0,ot=H.length-1;for(;j<ot;){let Ee=j+ot>>1;H[Ee]<J?j=Ee+1:ot=Ee}let rt=G[j],gt=c(),Ft=c();gt+Ft>1&&(gt=1-gt,Ft=1-Ft);let mt=l[rt],st=l[rt+1],wt=l[rt+2],Ct=1-gt-Ft,Yt=(Ee,je,gn,ai=1)=>(Ee[mt*je+gn]*Ct+Ee[st*je+gn]*gt+Ee[wt*je+gn]*Ft)*ai,_e=Yt(r,3,0),We=Yt(r,3,1),ne=Yt(r,3,2),Zt=Yt(o,4,0),ge=Yt(o,4,1),Qt=Yt(o,4,2),Gt=Math.hypot(Zt,ge,Qt)||1;Zt/=Gt,ge/=Gt,Qt/=Gt;let Le=g[mt],V=g[st],ie=g[wt],ue={};for(let Ee of["f","a","x","z","sd"])ue[Ee]=Le[Ee]*Ct+V[Ee]*gt+ie[Ee]*Ft;ue.lado=n.lado||1;let[de,dt,le]=O?[ue.x*.25,-1,.3]:L.d(ue),kt=de*Zt+dt*ge+le*Qt;de-=Zt*kt,dt-=ge*kt,le-=Qt*kt,Gt=Math.hypot(de,dt,le),Gt<.001&&(de=1,dt=0,le=0,Gt=1),de/=Gt,dt/=Gt,le/=Gt;let $t=ge*le-Qt*dt,I=Qt*de-Zt*le,w=Zt*dt-ge*de,Y=L.jit*(xy(_e*.55,We*.55,ne*.55,T)*1.1+(c()-.5)*.7),ct=Math.cos(Y),it=Math.sin(Y),pt=de*ct+$t*it,vt=dt*ct+I*it,et=le*ct+w*it;$t=ge*et-Qt*vt,I=Qt*pt-Zt*et,w=Zt*vt-ge*pt;let nt=L.m(ue)*(.72+.5*c()),xt=L.alto(ue)*(L.frouxo?.55+.5*Math.sqrt(c()):.7+.42*c()),It=L.w*x*(.75+.5*c()),z=(c()-.5)*(L.frouxo||L.cacho?6.2:1.15),tt=Math.cos(z),lt=Math.sin(z),ft=L.col[Math.floor(c()*L.col.length)],_t=ft/8+.006,St=(ft+1)/8-.006,qt=.84+.3*c(),ht=X/W,se=u.length/3,zt=c()*6.28,Tt=c()<.5?-1:1,ce,Ye,si,ra=Ee=>{let je=nt*Ee,gn=L.frouxo?xt*Ee:xt*(1-(1-Ee)**2.4),ai=je*je/(2*.098)*.92,On=_e+pt*je+Zt*(gn-ai),ri=We+vt*je+ge*(gn-ai),gi=ne+et*je+Qt*(gn-ai);if(L.cacho){let oi=L.cacho.r*Math.min(1,Ee*3.2)*(1-.25*Ee),tn=zt+Tt*Ee*L.cacho.v*6.283;On+=($t*Math.cos(tn)+Zt*Math.sin(tn))*oi,ri+=(I*Math.cos(tn)+ge*Math.sin(tn))*oi,gi+=(w*Math.cos(tn)+Qt*Math.sin(tn))*oi}return[On,ri,gi]};for(let Ee=0;Ee<=at;Ee++){let je=Ee/at,gn=ra(je),ai=ra(Math.min(1,je+.04)),On=ra(Math.max(0,je-.04)),ri=ai[0]-On[0],gi=ai[1]-On[1],oi=ai[2]-On[2];Gt=Math.hypot(ri,gi,oi)||1,ri/=Gt,gi/=Gt,oi/=Gt;let tn,vi,xi;L.frouxo?(tn=$t*tt+pt*lt,vi=I*tt+vt*lt,xi=w*tt+et*lt):(tn=$t*tt+Zt*lt,vi=I*tt+ge*lt,xi=w*tt+Qt*lt);let Xi=tn*ri+vi*gi+xi*oi;tn-=ri*Xi,vi-=gi*Xi,xi-=oi*Xi,Gt=Math.hypot(tn,vi,xi)||1;let oa=It*.5*(L.rolo?1-.35*je:L.cacho?1:1-.42*je*je);tn*=oa/Gt,vi*=oa/Gt,xi*=oa/Gt;let Fs=gn[0],zs=gn[1]-S,la=gn[2]-M;Gt=Math.hypot(Fs,zs,la)||1,Fs=Fs/Gt*.62+Zt*.38,zs=zs/Gt*.62+ge*.38,la=la/Gt*.62+Qt*.38;for(let Bn of[-1,1]){u.push(gn[0]+tn*Bn,gn[1]+vi*Bn,gn[2]+xi*Bn);let cr=.34*Bn/oa,hr=Fs+tn*cr,E=zs+vi*cr,B=la+xi*cr;Gt=Math.hypot(hr,E,B)||1,f.push(hr/Gt*127,E/Gt*127,B/Gt*127,0),d.push(Bn<0?_t:St,je*.985),h.push(ri*127,gi*127,oi*127,0),p.push(je,qt,O?1:0),m.push(mt)}if(Ee<at){let Bn=se+Ee*2;v.push(Bn,Bn+2,Bn+1,Bn+1,Bn+2,Bn+3)}}}};if(a?.n&&b(a,L=>a.onde(g[L])*(g[L].sd>.02?1:0),0),a?.linhas){let L=[];for(let O=0;O<g.length;O++)g[O].sd>.05&&L.push(O);let F=(O,H)=>{let G=[0,Math.cos(H),Math.sin(H)],q=-1,W=9;for(let at of L){let X=r[at*3]-O,J=r[at*3+1]-S,j=r[at*3+2]-M,ot=J*G[1]+j*G[2];if(ot<.02)continue;let rt=Math.hypot(X,J-G[1]*ot,j-G[2]*ot);rt<W&&(W=rt,q=at)}return W<.011?q:-1};for(let O=0;O<a.linhas;O++){let H=(O-(a.linhas-1)/2)*.0158,G=[];for(let J=0;J<=26;J++){let j=gy(1.12,-2.05,J/26),ot=F(H,j);ot>=0&&(!G.length||G.at(-1)!==ot)&&G.push(ot)}if(G.length<5)continue;let q=new kr(G.map(J=>new k(r[J*3]*.35+H*.65*(Math.abs(r[J*3])>.02,1),r[J*3+1],r[J*3+2]).addScaledVector(new k(o[J*4],o[J*4+1],o[J*4+2]).divideScalar(127),.0028))),W=q.getLength(),at=e?14:34,X=u.length/3;for(let J=0;J<=at;J++){let j=J/at,ot=q.getPoint(j),rt=q.getTangent(j),gt=new k(ot.x,ot.y-S,ot.z-M).normalize(),Ft=new k().crossVectors(rt,gt).normalize(),mt=G[Math.min(G.length-1,Math.round(j*(G.length-1)))];for(let st of[-1,0,1]){let wt=st?-.0016:.0042,Ct=st*.0062;u.push(ot.x+Ft.x*Ct+gt.x*wt,ot.y+Ft.y*Ct+gt.y*wt,ot.z+Ft.z*Ct+gt.z*wt);let Yt=gt.clone().addScaledVector(Ft,st*.9).normalize();f.push(Yt.x*127,Yt.y*127,Yt.z*127,0),d.push((7+.02+(st+1)/2*.96)/8,j*W/.075%1*0+j*W/.08),h.push(rt.x*127,rt.y*127,rt.z*127,0),p.push(.75,1,0),m.push(mt)}if(J<at){let st=X+J*3;v.push(st,st+3,st+1,st+1,st+3,st+4,st+1,st+4,st+2,st+2,st+4,st+5)}}}}if((n.barba||0)>.55&&b(vy,L=>g[L].sd<.4?Xe(.26,.7,_[L]):0,1),!v.length)return null;let R=m.length,A=new Be;A.setAttribute("position",new ae(new Float32Array(u),3)),A.setAttribute("normal",new ae(new Int8Array(f),4,!0)),A.setAttribute("uv",new ae(new Float32Array(d),2)),A.setAttribute("tg",new ae(new Int8Array(h),4,!0)),A.setAttribute("inf",new ae(new Float32Array(p),3));let C=i.attributes.skinIndex.array,D=i.attributes.skinWeight.array,P=new Uint8Array(R*4),N=new Uint8Array(R*4);for(let L=0;L<R;L++)for(let F=0;F<4;F++)P[L*4+F]=C[m[L]*4+F],N[L*4+F]=D[m[L]*4+F];A.setAttribute("skinIndex",new ae(P,4)),A.setAttribute("skinWeight",new ae(N,4,!0)),A.setIndex(new ae(R>65535?new Uint32Array(v):new Uint16Array(v),1));let U=(i.morphAttributes.position||[]).map(L=>L.array);return U.length&&(A.morphAttributes.position=U.map(L=>{let F=new Float32Array(R*3);for(let O=0;O<R;O++)for(let H=0;H<3;H++)F[O*3+H]=L[m[O]*3+H];return new ae(F,3)}),A.morphTargetsRelative=!0),A.boundingSphere=new wn(new k,2.2),A}function om(i,t){let e=new Se({map:i,color:t,roughness:.62,metalness:0,envMapIntensity:.45,side:Re,alphaTest:.42,alphaToCoverage:!0});return e.onBeforeCompile=n=>{n.vertexShader=`attribute vec3 tg;attribute vec3 inf;varying vec3 vT,vI;
`+n.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
vec3 tgo=tg;
#ifdef USE_SKINNING
tgo=vec4(skinMatrix*vec4(tgo,0.)).xyz;
#endif
vT=(modelViewMatrix*vec4(tgo,0.)).xyz;vI=inf;`),n.fragmentShader=`varying vec3 vT,vI;float hB,hT;
`+n.fragmentShader.replace("#include <map_fragment>",`vec4 hx=texture2D(map,vMapUv);vec2 fw=fwidth(vMapUv*vec2(1024.,512.));float ml=max(0.,log2(max(fw.x,fw.y*.5)));diffuseColor.a*=clamp(hx.a*(1.+ml*.42),0.,1.);hB=hx.r;hT=hx.g;
 float raiz=mix(.34,1.,smoothstep(.0,.55,vI.x));raiz=mix(raiz,1.,vI.z*.6);diffuseColor.rgb*=(.50+.95*hB)*(.84+.32*hT)*raiz*vI.y;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 #if NUM_DIR_LIGHTS>0
 {vec3 L=directionalLights[0].direction,V=normalize(vViewPosition),Tg=normalize(vT)+normal*((hT-.5)*.35-.10);Tg=normalize(Tg);vec3 Hv=normalize(L+V);float th=dot(Tg,Hv),sn=sqrt(max(0.,1.-th*th)),ate=smoothstep(-.35,.5,dot(normal,L));vec3 lc=directionalLights[0].color;reflectedLight.directSpecular*=.25;reflectedLight.directSpecular+=lc*ate*raiz*(pow(sn,95.)*.055+pow(sn,22.)*.13*diffuseColor.rgb*3.)*(.35+.9*hB);}
 #endif`)},e.customProgramCacheKey=()=>"mechas",e}var Je=(i,t,e)=>{let n=$((e-i)/(t-i));return n*n*(3-2*n)},ei={maquina:{n:"M\xE1quina baixa",L:i=>.0045,d:1.5,c:0,k:[5,3,1],v:i=>[0,0,0]},rente:{n:"Rente com degrad\xEA",L:i=>.002+.01*Je(.18,.55,i.a),d:1.25,c:.15,k:[7,4,2],v:i=>[0,-.2,.35]},degrade:{n:"Degrad\xEA com volume",L:i=>.0015+.03*Je(.3,.62,i.a)*(1-.25*Je(110,170,i.f)),d:.95,c:.12,k:[18,6,2],v:i=>[i.lado*.35,.1,.55]},topete:{n:"Topete",L:i=>.002+.046*Je(.38,.68,i.a)*(1-.45*Je(70,150,i.f)),d:.85,c:.08,k:[20,7,2],v:i=>[i.x*.5,.55,-.95+.5*Je(40,0,i.f)]},lateral:{n:"Penteado de lado",L:i=>.004+.034*Je(.16,.55,i.a),d:.85,c:.05,k:[18,7,2],v:i=>[.95*(i.a>.45?1:.2*Math.sign(i.x)),i.a>.45?-.15:-.8,i.f<70?.25:-.4]},classico:{n:"Cl\xE1ssico",L:i=>.008+.022*Je(.05,.55,i.a),d:.9,c:.08,k:[18,6,2],v:i=>[i.x*.5,-.55*(1-i.a),i.f<90?.65:-.35]},medio:{n:"M\xE9dio jogado",L:i=>.024+.02*Je(.1,.6,i.a),d:.8,c:.18,k:[22,7,3],v:i=>[i.x*.9,-1.1*(1-i.a*.75),i.f<75?.35:-.75]},cacheado:{n:"Cachos com degrad\xEA",L:i=>.002+.04*Je(.26,.58,i.a),d:.62,c:1,k:[20,7,2],v:i=>[i.x*.3,.05,i.f<80?.45:-.1]},cachosCheios:{n:"Cachos cheios",L:i=>.022+.03*Je(.05,.6,i.a),d:.6,c:1,k:[22,7,3],v:i=>[i.x*.5,-.25*(1-i.a),i.f<80?.35:-.3]},afro:{n:"Black power",L:i=>.052*Je(0,1.2,i.sd)+.004,d:.75,c:1.3,k:[22,8,3],v:i=>[0,.1,0]},afroCurto:{n:"Crespo curto",L:i=>.006+.012*Je(.2,.6,i.a),d:1,c:1,k:[9,5,2],v:i=>[0,0,0]},flat:{n:"Flat top",L:i=>.003+Je(.36,.52,i.a)*$((1.3-i.a*.98)*.112,.026,.075),d:.8,c:1,k:[22,8,3],v:i=>[0,.5,0]},moicano:{n:"Moicano",L:i=>.0022+.044*Je(.3,.17,Math.abs(i.x))*Je(.25,.5,i.a+(i.f>120?.35:0)),d:.85,c:.25,k:[20,7,2],v:i=>[-i.x*.6,.45,-.25]},trancas:{n:"Trancinhas",L:i=>.0075,d:1.3,c:.5,k:[8,4,2],tr:1,v:i=>[0,-.1,-.5]},twists:{n:"Twists",L:i=>.003+.036*Je(.18,.5,i.a),d:.3,c:.7,k:[20,7,2],v:i=>[i.x*.5,-.05,i.f<80?.5:-.35]},ralo:{n:"Entradas",L:i=>(.004+.01*Je(.1,.4,i.a))*(i.a>.55?Je(2.2,4.2,i.sd-2.2*(i.f<60?1:0)):1),d:.9,c:.08,k:[9,5,2],v:i=>[i.x*.4,-.3,-.4]},raspado:{n:"Raspado",L:i=>0,d:1.6,c:0,k:[0,0,0],v:i=>[0,0,0]}},ia=null;async function oo(){if(ia)return ia;let[i,t]=await Promise.all([fi("cabelo_mapa"),fi("fios")]),e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0,256,256);let s=(a,r)=>{let o=new Ke(a);return o.flipY=!1,o.colorSpace=Un,r&&(o.wrapS=o.wrapT=Dn,o.anisotropy=4),o.needsUpdate=!0,o};return ia={d:n.getImageData(0,0,256,256).data,mapa:s(i),fios:s(t,1)}}var lm=()=>ia.mapa,_y=(i,t)=>{let e=$(i*256-.5,0,254.99),n=$(t*256-.5,0,254.99),s=e|0,a=n|0,r=e-s,o=n-a,l=(a*256+s)*4,c=ia.d,u=f=>((c[l+f]*(1-r)+c[l+4+f]*r)*(1-o)+(c[l+1024+f]*(1-r)+c[l+1028+f]*r)*o)/255;return[(u(0)-.5)*12,u(1),u(2)]};function cm(i,t,e,n){let s=ei[t]||ei.degrade,a=i.attributes.position.array,r=i.attributes.normal.array,o=i.attributes.uv.array,l=a.length/3,c=i.index.array,u=-9,f=-9,d=9;for(let st=0;st<l;st++)a[st*3+1]>u&&(u=a[st*3+1]),a[st*3+2]>f&&(f=a[st*3+2]),a[st*3+2]<d&&(d=a[st*3+2]);let h=u-.098,p=yy(d,f,.4),v=he(n.semente||1),m=.92+v()*.16,g=(n.entradas||0)*2.2,_=[],S=new Float32Array(l),M=new Float32Array(l),T=new Float32Array(l*3),y=new Float32Array(l*2),x=new Float32Array(l),b=(st,wt)=>.86+.14*Math.sin(st*5.1+(n.semente||0))*Math.cos(wt*4.3+1.3*(n.semente||0));for(let st=0;st<l;st++){let[wt,Ct,Yt]=_y(o[st*2],o[st*2+1]),_e=a[st*3],We=a[st*3+1],ne=a[st*3+2]-p,Zt=Math.abs(Math.atan2(_e,ne))*57.3,ge=$((Ct*2.5+7.4-8.68)/1.02,-.6,1),Qt={f:Zt,a:ge,x:_e/.075,z:ne/.1,lado:n.lado||1,sd:wt-(Zt<62?g*Je(62,25,Zt)+g*.5*Je(20,45,Zt):0)},Gt=s.L(Qt)*m*b(_e*22,ne*22);Gt*=Je(-.2,Qt.f<70?1:.6,Qt.sd),Qt.sd<-.5&&(Gt=0);let Le=s.v(Qt),V=_e,ie=We-h,ue=ne+.012,de=Math.hypot(V,ie,ue)||1,dt=Math.acos($(ie/de,-1,1)),le=Math.atan2(V,ue);y[st*2]=dt*Math.sin(le)*.095,y[st*2+1]=dt*Math.cos(le)*.095,_[st]=Qt,S[st]=Yt,!n.semMechas&&Fc[t]&&e<2&&t!=="trancas"&&(Gt=x[st]?Math.min(Gt,.0035):Math.min(Gt,.0065)),M[st]=Gt,T[st*3]=Le[0]*(Gt>.007?1:.4),T[st*3+1]=Le[1]*(Gt>.007?1:.4),T[st*3+2]=Le[2]*(Gt>.007?1:.4)}n.campo&&(n.campo.q=_,n.campo.ba=S,n.campo.cy=h,n.campo.cz=p);let R=Math.min(s.k[e]||0,!n.semMechas&&Fc[t]&&e<2?[6,3][e]:99),A=0,C=[],D=[];for(let st=0;st<c.length;st+=3){let wt=c[st],Ct=c[st+1],Yt=c[st+2];Math.max(M[wt],M[Ct],M[Yt])<8e-4||(x[wt]+x[Ct]+x[Yt]>1.5?D:C).push(wt,Ct,Yt)}let P=[[C,R,0],[D,A,1]].filter(st=>st[1]&&st[0].length);if(!P.length)return null;let N=0,U=0;for(let st of P){let wt=new Int32Array(l).fill(-1),Ct=0;for(let Yt of st[0])wt[Yt]<0&&(wt[Yt]=Ct++);st.push(wt,Ct),N+=Ct*st[1],U+=st[0].length*st[1]}let L=(st,wt)=>new wt(N*st),F=L(3,Float32Array),O=L(4,Int8Array),H=L(2,Float32Array),G=L(2,Float32Array),q=L(3,Float32Array),W=L(4,Uint8Array),at=L(4,Uint8Array),X=new(N>65535?Uint32Array:Uint16Array)(U),J=i.attributes.skinIndex.array,j=i.attributes.skinWeight.array,ot=(i.morphAttributes.position||[]).map(st=>st.array),rt=ot.map(()=>L(3,Float32Array)),gt=0,Ft=0;for(let[st,wt,Ct,Yt,_e]of P)for(let We=0;We<wt;We++){let ne=(We+1)/wt;for(let Zt=0;Zt<l;Zt++){let ge=Yt[Zt];if(ge<0)continue;let Qt=gt+ge,Gt=M[Zt],Le=ne*Gt,V=ne*ne*Gt*.9;for(let ie=0;ie<3;ie++)F[Qt*3+ie]=a[Zt*3+ie]+r[Zt*4+ie]/127*(Le*.92+6e-4)+T[Zt*3+ie]*V,O[Qt*4+ie]=r[Zt*4+ie];H[Qt*2]=y[Zt*2],H[Qt*2+1]=y[Zt*2+1],G[Qt*2]=o[Zt*2],G[Qt*2+1]=o[Zt*2+1],q[Qt*3]=ne,q[Qt*3+1]=Ct,q[Qt*3+2]=Gt*100;for(let ie=0;ie<4;ie++)W[Qt*4+ie]=J[Zt*4+ie],at[Qt*4+ie]=j[Zt*4+ie];for(let ie=0;ie<ot.length;ie++)for(let ue=0;ue<3;ue++)rt[ie][Qt*3+ue]=ot[ie][Zt*3+ue]}for(let Zt of st)X[Ft++]=Yt[Zt]+gt;gt+=_e}let mt=new Be;return mt.setAttribute("position",new ae(F,3)),mt.setAttribute("normal",new ae(O,4,!0)),mt.setAttribute("uv",new ae(H,2)),mt.setAttribute("uvc",new ae(G,2)),mt.setAttribute("inf",new ae(q,3)),mt.setAttribute("skinIndex",new ae(W,4)),mt.setAttribute("skinWeight",new ae(at,4,!0)),mt.setIndex(new ae(X,1)),rt.length&&(mt.morphAttributes.position=rt.map(st=>new ae(st,3)),mt.morphTargetsRelative=!0),mt.boundingSphere=new wn(new k,2.2),mt}var yy=(i,t,e)=>i+(t-i)*e;function hm(i,t,e){let n=ei[t]||ei.degrade,s=new Se({color:i,roughness:.74,metalness:0,envMapIntensity:.38,side:Oi});return s.onBeforeCompile=a=>{e(a),a.uniforms.bordaF={value:.1},Object.assign(a.uniforms,{mapa:{value:ia.mapa},fios:{value:ia.fios},dn:{value:n.d*9.5},ca:{value:n.c},tr:{value:n.tr||0}}),a.vertexShader=`attribute vec2 uvc;attribute vec3 inf;varying vec2 vS,vC;varying vec3 vI;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vS=uv;vC=uvc;vI=inf;`),a.fragmentShader=`varying vec2 vS,vC;varying vec3 vI;vec3 fN;uniform sampler2D mapa,fios;uniform float dn,ca,tr;
`+a.fragmentShader.replace("#include <map_fragment>",`
 vec3 mc=texture2D(mapa,vC).rgb;float h=vI.x;vec2 q=vS*mix(dn,14.,vI.y);float fz=texture2D(fios,q*.17).b;float an=fz*18.+h*(5.+3.*fz);q+=ca*mix(.034,.0,vI.y)*vec2(sin(an),cos(an))*h;vec3 fi=texture2D(fios,q).rgb;float lg=clamp(length(fwidth(q))*26.-.35,0.,1.);vec3 f2=texture2D(fios,q*.31+.37).rgb;float n=mix(fi.r,mix(.80,f2.r+.18,.6),lg);float ralo=(1.-smoothstep(.25,1.25,vI.z))*(1.-vI.y);n-=ralo*(.10+.12*fz)*(.6+.6*h);fN=vec3(fi.g,f2.g,f2.r)-.5;
 float bor=mix(smoothstep(.485,.570,mc.r+(fi.g-.5)*.05+(fz-.5)*.03),.72*smoothstep(.22,.85,mc.b+(fi.g-.5)*.40),vI.y);n*=bor;if(tr>.5&&vI.y<.5){float a=atan(vS.x,vS.y);float ln=abs(fract(vS.x*62.+sin(vS.y*30.)*.12)-.5)*2.;n*=smoothstep(.98,.55,ln)*(.82+.18*sin(vS.y*620.));}
 if(n<h*.93+.05)discard;float curto=1.-smoothstep(.45,1.1,vI.z);float esc=mix(mix(.30,1.12,smoothstep(0.,1.,h)),.92,curto*.75)*mix(.72+.56*fi.g,.92+.16*fi.g,curto);diffuseColor.rgb*=esc*(.86+.30*f2.g);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+fN*vec3(.75,.55,.45));`)},s.customProgramCacheKey=()=>"fios",s}var _T=Object.keys(ei),ss={preto:"#15110f",castanhoEscuro:"#2c1b12",castanho:"#4e3020",mel:"#7a5230",loiro:"#c09a5c",ruivo:"#8a3a1a",cobre:"#a85a28",grisalho:"#8d8a86",platina:"#e2dccd",azul:"#1f5fa8",rosa:"#c84f86",verde:"#1f8a62",vinho:"#6a1630"};var My={"cab.larg":"Largura do rosto","cab.alt":"Altura do rosto","cab.gordura":"Bochechas cheias","nariz.larg":"Largura do nariz","nariz.comp":"Comprimento do nariz","nariz.curva":"Curva do nariz","nariz.ponta":"Ponta do nariz","boca.larg":"Largura da boca","boca.sup":"L\xE1bio superior","boca.inf":"L\xE1bio inferior","queixo.larg":"Largura do queixo","queixo.prom":"Proje\xE7\xE3o do queixo","queixo.osso":"Mand\xEDbula",macas:"Ma\xE7\xE3s do rosto","olho.tam":"Tamanho dos olhos","olho.dist":"Dist\xE2ncia dos olhos","olho.canto":"Canto dos olhos","olho.abre":"Abertura dos olhos","sobr.alt":"Altura da sobrancelha","sobr.ang":"\xC2ngulo da sobrancelha",orelha:"Orelhas"},by=["nariz.prof","nariz.narina","nariz.pontalarg","boca.alt","boca.canto","queixo.alt","queixo.mand","bochecha","olho.bolsa","testa.alt","testa.prof","orelha.aba","pescoco","ombros"],Sy="NGA,GHA,CIV,SEN,CMR,MLI,COD,GUI,BFA,GAB,ANG,JAM,HAI,CPV,GAM,ZAM,ZIM,MOZ,GNB,TOG,BEN,COM,EQG,CUW,SUR".split(","),Ty="JPN,KOR,CHN,UZB".split(","),wy="MAR,ALG,EGY,TUN,KSA,IRN,QAT,IRQ,JOR,TUR,ISR".split(","),Ay="ARG,URU,CHI,PAR,MEX,PER,BOL,VEN,ECU,COL,CRC,HON,PAN".split(","),Ey="FRA,ENG,NED,BEL,POR,USA,CAN,SUI,GER,RSA".split(",");function Ry(i,t){return Sy.includes(i)?"negro":Ty.includes(i)?"asiatico":wy.includes(i)?t()<.75?"arabe":"pardo":["COL","ECU","VEN","PAN"].includes(i)?t.peso({negro:35,pardo:45,branco:20}):Ay.includes(i)?t.peso({branco:i==="ARG"||i==="URU"?80:35,pardo:55,negro:3}):i==="BRA"?t.peso({negro:30,pardo:42,branco:28}):Ey.includes(i)?t.peso({negro:i==="FRA"?48:30,pardo:14,branco:i==="FRA"?34:56}):t.peso({branco:92,negro:5,pardo:3})}function Ya(i,t={}){let e=he(i),n="m",s=t.tipo||Ry(t.pais||"BRA",e),a=0,r=0,o=0;s==="negro"?(a=e.faixa(.78,1),o=1-a):s==="pardo"?(a=e.faixa(.3,.62),r=e.faixa(0,.2),o=1-a-r):s==="branco"?(o=e.faixa(.85,1),a=1-o):s==="asiatico"?(r=e.faixa(.8,1),o=1-r):s==="arabe"?(o=e.faixa(.62,.82),r=e.faixa(.05,.12),a=1-o-r):(r=e.faixa(.45,.6),a=e.faixa(.15,.3),o=1-r-a);let l={},c=(g,_)=>{let S=$(e.gauss()*_,-.95,.95);Math.abs(S)>.06&&(l[g]=+S.toFixed(2))};for(let g in My)c(g,g.startsWith("nariz")?.36:g.startsWith("olho")?.26:.32);for(let g of by)c(g,.26);l["sobr.ang"]=$((l["sobr.ang"]||0)*.6+(t.ang??.45),-1,1),l["sobr.alt"]=$((l["sobr.alt"]||0)*.7+.2,-1,1),l["boca.canto"]=$((l["boca.canto"]||0)*.6+.25,-1,1),l.ombros=$((l.ombros||0)+.2,-1,1);let u=["oval","round","square","rectangular","triangular","invertedtriangular","diamond"],f={[e.de(u)]:+e.faixa(.15,.6).toFixed(2)},d;a>.6?d=e.peso({preto:74,castanhoEscuro:22,platina:4}):r>.4?d=e.peso({preto:84,castanhoEscuro:16}):o>.8?d=e.peso({castanhoEscuro:22,castanho:28,mel:16,loiro:16,ruivo:9,preto:7,platina:2}):d=e.peso({preto:42,castanhoEscuro:40,castanho:14,platina:3});let h=t.idade||24,p;a>.6?p=e.peso({maquina:16,rente:20,degrade:4,afroCurto:18,cacheado:12,twists:9,trancas:9,afro:5,flat:5,raspado:6,moicano:2}):r>.4&&s==="asiatico"?p=e.peso({classico:24,lateral:20,topete:14,medio:16,degrade:18,rente:8}):s==="pardo"?p=e.peso({degrade:20,rente:18,maquina:9,cacheado:18,cachosCheios:6,topete:8,lateral:5,twists:5,trancas:4,moicano:3,afro:2,raspado:3}):s==="arabe"?p=e.peso({degrade:24,topete:16,classico:14,lateral:12,cacheado:12,rente:12,medio:4}):p=e.peso({degrade:18,topete:16,lateral:17,classico:18,medio:8,rente:10,cachosCheios:6,maquina:4,cacheado:3});let v=$(e.gauss()*.18+.12+(h-26)/38,0,1);h>31&&e()<(h-29)/28&&(p=e.de(["ralo","maquina","raspado","ralo"]));let m=o>.75?e.peso({brown:30,brownlight:24,green:16,blue:16,grey:8,deepblue:6}):o>.4?e.peso({brown:55,brownlight:30,green:12,grey:3}):e.peso({brown:85,brownlight:15});return{af:+a.toFixed(2),as:+r.toFixed(2),ca:+o.toFixed(2),alt:t.alt||Math.round(180+e.gauss()*5),altura:+$(((t.alt||180)-180)/45,-.4,.4).toFixed(2),peso:+$(e.gauss()*.12-.18,-.5,.3).toFixed(2),musculo:+$(e.gauss()*.18+.52,.1,1).toFixed(2),rosto:l,forma:f,tom:+$(e.gauss()*.28,-.8,.8).toFixed(2),cabelo:p,corCabelo:d,entradas:+v.toFixed(2),lado:e()<.5?-1:1,olho:m,sobr:e.de([1,4,6,8]),barba:(t.idade||24)>20?+(e()<.55?e.faixa(.25,.95):e.faixa(0,.15)).toFixed(2):0,sardas:o>.6&&e()<.3?+e.faixa(.3,.8).toFixed(2):0,semente:typeof i=="number"?i:0}}var um=["M50 4C64 10 80 12 92 11C94 50 86 80 50 97C14 80 6 50 8 11C20 12 36 10 50 4Z","M10 8H90V52C90 76 72 90 50 97C28 90 10 76 10 52Z","M50 3A47 47 0 1 0 50.01 3Z","M50 3L92 20V56C92 78 72 90 50 97C28 90 8 78 8 56V20Z","M14 6C38 14 62 14 86 6C98 30 96 74 50 97C4 74 2 30 14 6Z"],dm=i=>i||"#888";function fm(i){let t=cn(i.s+i.n),e=um[t%um.length],n=dm(i.c[0]),s=dm(i.c[1]),a=["topo","diag","pala","meio","coroa"][(t>>4)%5],r=i.c[2],o=a==="meio"?s:n;return Math.abs(oe(r)-oe(o))<.3&&(r=oe(o)>.55?"#14161c":"#ffffff"),{f:e,c1:n,c2:s,faixa:a,tx:r,borda:oe(n)>.82?ze(n,"#1b2030",.75):ze(n,"#ffffff",.82),s:i.s}}function Cy(i,t){let e=[`<path d="${i.f}" fill="${i.borda}"/>`,`<g clip-path="url(#${t})"><g transform="translate(5 5) scale(.9)"><path d="${i.f}" fill="${i.c1}"/>`];return i.faixa==="topo"&&e.push(`<rect y="0" width="100" height="30" fill="${i.c2}"/>`),i.faixa==="diag"&&e.push(`<path d="M-5 18L20 -5L105 78L82 104Z" fill="${i.c2}"/>`),i.faixa==="pala"&&e.push(`<rect x="0" width="22" height="100" fill="${i.c2}"/><rect x="78" width="22" height="100" fill="${i.c2}"/>`),i.faixa==="meio"&&e.push(`<rect y="36" width="100" height="32" fill="${i.c2}"/>`),i.faixa==="coroa"&&e.push(`<path d="M0 66Q50 46 100 66V100H0Z" fill="${i.c2}"/>`),e.push("</g></g>"),e.join("")}var Py=0;function lo(i,t="esc"){let e=fm(i),n="e"+ ++Py,s=e.faixa==="topo"?66:e.faixa==="coroa"?46:59,a=e.s.length>3?24:30,r=(e.faixa==="diag"||e.faixa==="pala")&&Math.abs(oe(e.tx)-oe(e.c2))<.25&&e.faixa==="diag"?e.c1:e.tx;return`<svg class="${t}" viewBox="0 0 100 100" role="img" aria-label="${i.n}"><clipPath id="${n}"><path transform="translate(5 5) scale(.9)" d="${e.f}"/></clipPath>${Cy(e,n)}<text x="50" y="${s}" text-anchor="middle" font-family="Archivo,Arial" font-weight="900" font-size="${a}" fill="${r}" stroke="${ze(r,oe(r)>.5?"#000000":"#ffffff",.75)}" stroke-width="2.4" paint-order="stroke" stroke-linejoin="round">${e.s}</text></svg>`}function pm(i,t,e,n,s){let a=fm(t),r=l=>new Path2D(l);i.save(),i.translate(e-s/2,n-s/2),i.scale(s/100,s/100),i.fillStyle=a.borda,i.fill(r(a.f)),i.translate(5,5),i.scale(.9,.9),i.clip(r(a.f)),i.fillStyle=a.c1,i.fillRect(0,0,100,100),i.fillStyle=a.c2,a.faixa==="topo"&&i.fillRect(0,0,100,30),a.faixa==="diag"&&i.fill(r("M-5 18L20 -5L105 78L82 104Z")),a.faixa==="pala"&&(i.fillRect(0,0,22,100),i.fillRect(78,0,22,100)),a.faixa==="meio"&&i.fillRect(0,36,100,32),a.faixa==="coroa"&&i.fill(r("M0 66Q50 46 100 66V100H0Z")),i.fillStyle=a.tx,i.font="900 32px Archivo,Arial",i.textAlign="center",i.textBaseline="middle",i.lineWidth=4,i.lineJoin="round",i.strokeStyle=ze(a.tx,oe(a.tx)>.5?"#000000":"#ffffff",.75);let o=a.faixa==="topo"?62:a.faixa==="coroa"?40:53;i.strokeText(a.s,50,o),i.fillText(a.s,50,o),i.restore()}var mm={},_m="assets/tex/",ym=i=>_m=i;function fi(i){return mm[i]||(mm[i]=new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(Error("textura "+i)),n.src=_m+i+".webp"}))}var co=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},Qu=null;async function Iy(){if(Qu)return Qu;let i=await fi("mascara"),t=co(512),e=t.getContext("2d",{willReadFrequently:!0});return e.drawImage(i,0,0,512,512),Qu={d:e.getImageData(0,0,512,512).data}}var ju=null;async function Ly(){if(ju)return ju;let i=await fi("cabelo_mapa"),t=co(512),e=t.getContext("2d",{willReadFrequently:!0});return e.drawImage(i,0,0,512,512),ju=e.getImageData(0,0,512,512).data}async function Mm(i,t,e=512){let n=co(e),s=n.getContext("2d"),a=[["ca",i.ca],["as",i.as],["af",i.af]].filter(C=>C[1]>.04).sort((C,D)=>D[1]-C[1]),r=async(C,D)=>{let P=0;for(let[N,U]of a)P+=U,s.globalAlpha=D*(P===U?1:U/P),s.drawImage(await fi(`pele_${N}_${C}`),0,0,e,e)};await r("jovem",1);let o=$((t-24)/24)*.85,l=$((t-36)/40)*.8;o>.03&&await r("meia",o),l>.03&&await r("velho",l),s.globalAlpha=1;let c=i.tom||0;s.globalCompositeOperation=(c<0,"soft-light"),s.globalAlpha=Math.abs(c)*.7,s.fillStyle=c<0?"#2a1408":"#ffe9d2",s.fillRect(0,0,e,e),s.globalAlpha=1,s.globalCompositeOperation="source-over";let u=(await Iy()).d,f=await Ly(),d=he((i.semente||1)+77),h=["platina","azul","rosa","verde"].includes(i.corCabelo)?"#2a1d15":ss[i.corCabelo]||"#222",[p,v,m]=ro(h),g=e/512,_=co(512),S=_.getContext("2d"),M=S.createImageData(512,512),T=M.data,y=t>=16?(i.barba||0)*$((t-15)/6):0,x=(i.entradas||0)*1.4,b=["degrade","topete","cacheado","moicano","flat","twists","rente"].includes(i.cabelo),R=i.cabelo==="raspado"||i.cabelo==="maquina";for(let C=0;C<512*512;C++){let D=(f[C*4]/255-.5)*12,P=f[C*4+1]/255*2.5+7.4,N=f[C*4+2]/255;if(D<-.4&&N<.05)continue;let U=d(),L=$((D-x*.25+.05+U*.3)/.55)*(R?.5+.26*U:.66+.24*U);b&&(L*=.2+.8*$((P-8)/1)),i.cabelo==="trancas"&&(L*=.45),N*y>.02&&(L=Math.max(L,$(N*1.35)*$(y*1.15-U*.42*(1-y*.6),0,.8))),T[C*4]=p*.75,T[C*4+1]=v*.75,T[C*4+2]=m*.75,T[C*4+3]=L*255}if(S.putImageData(M,0,0),s.drawImage(_,0,0,e,e),i.sardas){s.fillStyle=i.af>.4?"#3a1c10":"#8a4a26";for(let C=0;C<900;C++){let D=d.int(150,260),P=d.int(110,400),N=u[(P*512+D)*4+1]/255;d()<N*i.sardas&&(s.globalAlpha=.16+.3*d(),s.beginPath(),s.arc(D*g,P*g,(.5+d()*.9)*g,0,7),s.fill())}s.globalAlpha=1}s.drawImage(await fi("olho_"+i.olho),.56*e,.57*e,.43*e,.43*e),s.globalCompositeOperation="multiply",s.drawImage(await fi("pele_ao"),0,0,e,e),s.globalCompositeOperation="source-over";let A=new xn(n);return A.flipY=!1,A.colorSpace=Ue,A.anisotropy=4,A}var Dy=[[0,.339],[.034,.339],[.181,.346],[.286,.352],[.417,.383],[.522,.371],[.627,.369],[.732,.386],[.837,.398],[.968,.412],[1,.412]],gm=i=>oe(i)>.55;function td(i,t,e){if(Math.abs(oe(i)-oe(t))>.28)return t;for(let n of e)if(Math.abs(oe(i)-oe(n))>.35)return n;return oe(i)>.5?"#14161c":"#ffffff"}function Ny(i,t,e,n,s=0){let[a,r,o]=t.c,l=(u,f,d,h,p)=>{i.fillStyle=u,i.fillRect(f*e,d*n,h*e,p*n)},c=(u,f)=>{i.fillStyle=u,i.beginPath(),f.forEach(([d,h],p)=>i[p?"lineTo":"moveTo"](d*e,h*n)),i.fill()};switch(l(a,0,0,1,1),t.d){case"listras":for(let u=0;u<4;u++)l(r,.125+u*.25-.0625,0,.125,1);break;case"listras3":for(let u=0;u<7;u++)l(u%2?r:a,u/7,0,1/7,1);for(let u=1;u<7;u++)l(oe(a)<.8&&oe(r)<.8?"#ffffff":"#17171b",u/7-.012,0,.024,1);break;case"listrasD":for(let u=-3;u<8;u++)c(r,[[u*.2,0],[u*.2+.1,0],[u*.2+.45,1],[u*.2+.35,1]]);break;case"aros":for(let u=0;u<5;u++)l(r,0,.1+u*.2,1,.1);break;case"metade":l(r,s?0:.5,0,.5,1);break;case"faixa":c(r,s?[[1.02,.02],[.8,-.02],[-.02,.72],[-.02,.92]]:[[-.02,.02],[.2,-.02],[1.02,.72],[1.02,.92]]);break;case"faixaH":l(r,0,.3,1,.17);break;case"faixaH2":l(r,0,.27,1,.055),l(o==="#ffffff"?a:o,0,.325,1,.045),l(o,0,.37,1,.055);break;case"triV":l(r,.36,0,.28,1),l(o,.335,0,.025,1),l(o,.64,0,.025,1);break;case"diag":c(r,s?[[0,0],[1,1],[0,1]]:[[1,0],[1,1],[0,1]]);break;case"cruz":l(r,.42,0,.16,1),l(r,0,.28,1,.12);break;case"chevron":c(r,[[0,.16],[.5,.42],[1,.16],[1,.32],[.5,.58],[0,.32]]);break;case"xadrez":for(let u=0;u<6;u++)for(let f=0;f<8;f++)(u+f)%2&&l(r,u/6,f/8,1/6,1/8);break}}var vm=[["#7fe03a","#12331a"],["#ff8a1f","#3a1a05"],["#22c7d6","#08323a"],["#e23fa0","#3a0a28"],["#2b2f3a","#c9ff3d"]];function ed(i,t=0){let e=i.c.map(oe),n=vm.map((r,o)=>[r,Math.abs(oe(r[0])-e[0])+(o+t)%5*.02]).sort((r,o)=>o[1]-r[1]),s=vm[(t+i.s.length+i.n.length)%5],a=Math.abs(oe(s[0])-e[0])>.12?s:n[0][0];return{...i,d:"liso",c:[a[0],a[1],a[1]],k:a[0],m:a[0],esc:i.esc||i}}var xm=[["#f5f7fa","#ff3d5a"],["#c9ff3d","#17171b"],["#ff5a1f","#ffe14a"],["#17171b","#c9a24a"],["#2ad4ff","#12203f"],["#ff4fa0","#ffffff"],["#ffffff","#1f6bff"],["#17171b","#ffffff"]];async function bm(i,t,e=512){let n=ea().rect,s=co(e),a=s.getContext("2d"),r=e,o=(T,y)=>{let[x,b,R,A]=n[T];a.save(),a.translate(x*r-1,b*r-1),a.beginPath(),a.rect(0,0,(R-x)*r+2,(A-b)*r+2),a.clip(),y((R-x)*r+2,(A-b)*r+2),a.restore()},[l,c,u]=i.c;a.fillStyle=l,a.fillRect(0,0,r,r);let f=["listras","listras3","aros","metade","xadrez","listrasD","triV","diag"].includes(i.d),d=f?oe(l)<.8&&oe(c)<.8?gm(u)?u:"#ffffff":Math.abs(oe(u)-oe(l))+Math.abs(oe(u)-oe(c))>.5&&u!==l&&u!==c?u:"#14161c":td(l,u,[c,"#ffffff","#14161c"]),h=gm(d)?ze(l,"#000000",.62):"#ffffff",p=(T,y,x,b,R,A=.1)=>{a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.lineWidth=b*A,a.strokeStyle=h,a.fillStyle=d,(f||Math.abs(oe(d)-oe(l))<.45)&&a.strokeText(T,y,x,R),a.fillText(T,y,x,R)};for(let T of["frente","costas"])o(T,(y,x)=>{let b=T==="costas"?1:0;if(Ny(a,i,y,x,b),b){if(f){a.fillStyle=l,a.globalAlpha=1;let A=x*.16;i.d!=="metade"&&i.d!=="xadrez"&&(oe(l)<.8&&oe(c)<.8)}a.font=`700 ${x*.058}px Archivo,"Arial Narrow",sans-serif`;let R=(t.nome||"").toUpperCase();p(R,y/2,x*.215,x*.058,y*.56,.16),a.font=`800 ${x*.3}px Archivo,"Arial Narrow",sans-serif`,p(t.num??"",y/2,x*.42,x*.3,y*.6,.07)}else pm(a,i.esc||i,y*.665,x*.27,y*.115),a.font=`800 ${x*.085}px Archivo,"Arial Narrow",sans-serif`,p(t.num??"",y*.34,x*.27,x*.085,y*.2,.1)});let v=i.d==="mangas"?c:i.d==="metade"?null:l,m=i.d==="mangas"?l:c;for(let T of["bracoE","bracoD"])o(T,(y,x)=>{if(a.fillStyle=v||(T==="bracoE"?c:l),a.fillRect(0,0,y,x),i.d==="aros"&&!t.goleiro){a.fillStyle=c;for(let b=0;b<4;b++)a.fillRect(0,x*(.02+b*.1),y,x*.05)}a.fillStyle=v===l||!v?m:l,v||(a.fillStyle=T==="bracoE"?l:c),a.fillRect(0,x*.386,y,x*.032),t.goleiro&&(a.fillStyle=c,a.fillRect(0,x*.93,y,x*.07)),t.capitao&&T==="bracoE"&&(a.fillStyle="#ffd23f",a.fillRect(0,x*.24,y,x*.09))});let g=td(i.k,l,[c,"#ffffff"]);for(let T of["pernaE","pernaD"])o(T,(y,x)=>{a.fillStyle=i.k,a.fillRect(0,0,y,x),a.fillStyle=g;for(let b of[-1,1]){let R=(A,C)=>y*(.5+b*(.5-A+C));a.beginPath(),Dy.forEach(([A,C],D)=>a[D?"lineTo":"moveTo"](R(C,.055),x*A)),a.lineTo(y*.5,x),a.lineTo(y*.5,0),a.fill()}});o("meia",(T,y)=>{a.fillStyle=i.m,a.fillRect(0,0,T,y),a.fillStyle=td(i.m,l,[c,i.k,"#ffffff"]),a.fillRect(0,y*.02,T,y*.03),a.fillRect(0,y*.066,T,y*.03)});let _=xm[(t.chuteira??0)%xm.length];o("chuteira",(T,y)=>{a.fillStyle=_[0],a.fillRect(0,0,T,y);for(let x of[0,.5]){a.save(),a.translate(0,y*x),a.fillStyle=_[1],a.beginPath(),a.moveTo(T*.34,y*.42),a.quadraticCurveTo(T*.42,y*.24,T*.6,y*.12),a.lineTo(T*.66,y*.15),a.quadraticCurveTo(T*.5,y*.27,T*.45,y*.42),a.fill(),a.fillRect(T*.02,y*.1,T*.1,y*.05),a.fillStyle=ze(_[1],"#000000",.2),a.fillRect(0,y*.45,T,y*.05),a.fillStyle=ze(_[0],_[1],.25);for(let b=0;b<6;b++)a.fillRect(T*(.45+b*.045),0,T*.018,y*.1);a.restore()}});let S=(T,y)=>o(T,(x,b)=>{a.fillStyle=y,a.fillRect(0,0,x,b)});S("sola",ze(_[1],"#101014",.25)),S("trava",ze(_[0],"#c9ccd4",.5)),S("gola",i.d==="metade"?l:m===l?c:m),S("punho",c),o("luva",(T,y)=>{a.fillStyle="#f3f5f7",a.fillRect(0,0,T,y),a.fillStyle=l,a.fillRect(0,y*.3,T*.5,y*.35),a.fillStyle=c,a.fillRect(0,0,T,y*.2),a.fillStyle="#d8dce2",a.fillRect(T*.5,y*.2,T*.5,y*.8)}),a.globalCompositeOperation="multiply",a.drawImage(await fi("kit_sombra"),0,0,r,r),a.globalCompositeOperation="source-over";let M=new xn(s);return M.flipY=!1,M.colorSpace=Ue,M.anisotropy=8,M}async function Ri(i,t=!0,e=0){let n=await fi(i),s=new Ke(n);return s.flipY=!1,s.colorSpace=t?Ue:Un,e&&(s.wrapS=s.wrapT=Dn,s.repeat.set(e,e)),s.anisotropy=4,s.needsUpdate=!0,s}var as=null,Cs={value:new Lt(0,1)},zc={on:0},Uy={value:new Ut("#9fc4ff")},ho={value:.34};async function nd(){if(as)return as;let[i,t,e,n]=await Promise.all([Ri("kit_normal",!1),Ri("kit_orm",!1),Ri("pele_poros",!1,26),Ri("mechas",!0)]);return n.wrapT=Dn,n.anisotropy=4,as={n:i,o:t,p:e,h:n}}var Oc=i=>{i.uniforms.bordaC=Uy,i.uniforms.bordaF=ho,i.fragmentShader=`uniform vec3 bordaC;uniform float bordaF;
`+i.fragmentShader.replace("#include <opaque_fragment>",`float bd=pow(1.-saturate(dot(normalize(normal),normalize(vViewPosition))),3.2);outgoingLight+=bordaC*bd*bordaF*(.45+.55*saturate(normal.y+.35));outgoingLight=min(outgoingLight,diffuseColor.rgb*3.3+vec3(.15));
#include <opaque_fragment>`)};function Fy(i){let t=new Se({map:i,normalMap:as.p,normalScale:new Lt(.16,-.16),roughness:.6,metalness:0,envMapIntensity:.55});return t.onBeforeCompile=e=>{Oc(e),e.uniforms.altura={value:lm()},e.fragmentShader=`uniform sampler2D altura;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>","float olho=step(.556,vMapUv.x)*step(.565,vMapUv.y);float roughnessFactor=mix(roughness,.06,olho);").replace("#include <normal_fragment_maps>",`vec3 nLiso=normal;
#include <normal_fragment_maps>
float pesc=step(vMapUv.x,.55)*smoothstep(.22,.12,texture2D(altura,vMapUv).g);normal=normalize(mix(normal,nLiso,max(olho,pesc)));`).replace("#include <lights_physical_pars_fragment>",re.lights_physical_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;","float crua=dot(geometryNormal,directLight.direction);vec3 irradiance=(vec3(dotNL)+vec3(.30,.085,.045)*(smoothstep(-.45,.25,crua)*(1.-smoothstep(.0,.75,crua))))*directLight.color;"))},t.customProgramCacheKey=()=>"pele",t}function zy(i){let t=new Se({map:i,normalMap:as.n,normalScale:new Lt(.8,-.8),roughnessMap:as.o,metalnessMap:as.o,aoMap:as.o,roughness:1,metalness:1,aoMapIntensity:.8,envMapIntensity:1,side:Re});return t.userData.ar=Cs,t.onBeforeCompile=e=>{Oc(e),e.uniforms.ar=Cs,e.vertexShader=`uniform vec2 ar;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float barra=step(uv.y,.495)*step(uv.x,.715)*smoothstep(.25,.47,uv.y)+step(.505,uv.y)*step(uv.y,.835)*step(uv.x,.495)*smoothstep(.62,.82,uv.y);transformed+=normal*barra*ar.y*.011*(sin(ar.x*17.+position.x*21.+position.y*9.)+.6*sin(ar.x*29.+position.z*33.));`),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef MALHA
vec2 mt=vMapUv*vec2(980.,900.);float ds=clamp(1.-length(fwidth(mt))*4.2,0.,1.);normal=normalize(normal+ds*.07*(sin(mt.x*6.283)*normalize(vec3(1.,0.,.2))+cos(mt.y*6.283)*normalize(vec3(0.,1.,.2))));
#endif`)},t.defines={...t.defines,...zc.on?{MALHA:1}:{}},t.customProgramCacheKey=()=>"kit"+zc.on,t}function Oy(i,t){let e=new Se({map:i,color:new Ut(t),roughness:.52,metalness:0,side:Re,alphaTest:.3,envMapIntensity:.5});return e.onBeforeCompile=n=>{Oc(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);float sob=step(.875,vMapUv.y);float l=tx.r;diffuseColor.rgb*=mix(.28+l*l*2.1,.42,sob);diffuseColor.a*=mix(tx.a,tx.a*1.25,sob);")},e.customProgramCacheKey=()=>"cabelo",e}var By=["camisa","calcao","meia","tornozelo","chuteira","travas","gola"],Ka=class i{static async criar(t){let e=new i;await nd(),await oo();let n=t.dna;e.o=t;let{P:s,J:a}=Kp(Yp(n,t.idade||24));e.J=a,e.grupo=new Ln;let r=0,o=ea().P.chuteira;for(let S=0;S<o.nw;S++){let M=s[o.i[S*3]*3+1];M<r&&(r=M)}e.pe=r-.028,e.altura=0;for(let S=1;S<s.length;S+=3)s[S]>e.altura&&(e.altura=s[S]);e.altura-=e.pe,e.esc=(t.dna.alt||180)/100/(e.altura-.028),e.grupo.scale.setScalar(e.esc);let l=Zp(a);e.ossos=l,e.b={},ea().ossos.forEach(([S],M)=>e.b[S]=l[M]),l[0].updateMatrixWorld(!0),e.esq=new Ur(l),e.grupo.add(l[0]),await oo();let c=ei[n.cabelo]?n.cabelo:"degrade",u="cab_nada",f=ss[n.corCabelo]||"#222",d=Math.max(0,((t.idade||24)-33)/14)*.55,[h,p,v]=await Promise.all([t.texPele||Mm(n,t.idade||24,t.tamPele||512),t.texKit||bm(t.kit,{num:t.num,nome:t.nome,goleiro:t.goleiro,chuteira:t.chuteira},t.tamKit||512),Ri(u)]),m=ze(f,"#a9a6a0",d),g=n.corCabelo==="platina"||n.corCabelo==="azul"||n.corCabelo==="rosa"||n.corCabelo==="verde";e.mat={pele:Fy(h),kit:zy(p),cabelo:Oy(v,g?"#2a1d15":m),fios:hm(m,c,Oc),mechas:om(as.h,m)};let _={pele:["cabeca","olhos","pernas","colo",...t.goleiro?[]:["maos","bracos"]],kit:[...By,...t.goleiro?["mangas","luva"]:[]],cabelo:["sob_"+(n.sobr||1),"cilios"]};e.lods=[],e.expr=t.expr?["ex.piscar","ex.sorriso","ex.esforco","ex.espanto"]:null;for(let S of t.niveis||[1]){let M=new Ln;for(let T in _){let y=Ku(s,_[T],S,1,T!=="kit"?e.expr:null);if(!y.index.count)continue;let x=new $s(y,e.mat[T]);x.bind(e.esq,new Xt),x.frustumCulled=!1,x.castShadow=!!t.sombra,x.receiveShadow=!!t.recebe,x.name=T,M.add(x),e.expr&&T!=="kit"&&(x.morphTargetInfluences=[0,0,0,0],(e.faces??=[]).push(x))}{let T=Ku(s,["cabeca"],S,1,e.expr),y={semente:n.semente,lado:n.lado,entradas:n.entradas,barba:g||(t.idade||24)<17?0:n.barba,campo:{}},x=cm(T,c,S,y),b=S<2?rm(T,c,S,y,y.campo):null;if(b){let R=new $s(b,e.mat.mechas);R.bind(e.esq,new Xt),R.frustumCulled=!1,R.name="mechas",R.castShadow=!!t.sombra,R.receiveShadow=!1,M.add(R),e.expr&&(R.morphTargetInfluences=[0,0,0,0],(e.faces??=[]).push(R))}if(x){let R=new $s(x,e.mat.fios);R.bind(e.esq,new Xt),R.frustumCulled=!1,R.name="fios",R.receiveShadow=!!t.recebe,M.add(R),e.expr&&(R.morphTargetInfluences=[0,0,0,0],(e.faces??=[]).push(R))}}e.lods.push({n:S,g:M}),e.grupo.add(M)}return e.nivel(0),e}nivel(t){t!==this.at&&(this.at=t,this.lods.forEach((e,n)=>e.g.visible=n===Math.min(t,this.lods.length-1)))}rosto(t,e){if(this.faces)for(let n of this.faces)n.morphTargetInfluences[t]=e}descartar(){this.lods.forEach(t=>t.g.traverse(e=>e.geometry?.dispose()));for(let t in this.mat)this.mat[t].map?.dispose(),this.mat[t].dispose();this.esq.dispose()}};var ky="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Bc=class{constructor(t,e){this.R=t,this.q=e,this.cam=new Ys(-1,1,1,-1,0,1),this.qd=new Bt(new Fe(2,2)),this.qd.frustumCulled=!1,this.s=new Kn,this.s.add(this.qd),this.on=e>0,this.foco=0,this.dist=8,this.sat=1,this.vin=.3,this.cla=0;let n=(s,a)=>new pn({vertexShader:ky,fragmentShader:s,uniforms:a,depthTest:!1,depthWrite:!1});this.mB=n("varying vec2 u;uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(max(texture2D(t,u+o*p).rgb,vec3(0.)),vec3(8.));}c*=.25;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(k,k*2.2,l);}gl_FragColor=vec4(c,1.);}",{t:{value:null},p:{value:new Lt},k:{value:0}}),this.mC=n("varying vec2 u;uniform sampler2D t,zz;uniform vec2 p;uniform float nr,fr,fd;float co(vec2 q){float z=texture2D(zz,q).r;float d=nr*fr/(fr-z*(fr-nr));return smoothstep(fd*1.05,fd*1.35,d);}void main(){vec4 c=vec4(0.);for(int i=0;i<4;i++){vec2 q=u+vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*p;float k=co(q)+.0008;c+=vec4(min(max(texture2D(t,q).rgb,vec3(0.)),vec3(8.))*k,k);}gl_FragColor=c*.25;}",{t:{value:null},zz:{value:null},p:{value:new Lt},nr:{value:.1},fr:{value:400},fd:{value:8}}),this.mD=n("varying vec2 u;uniform sampler2D t;uniform vec2 p;void main(){vec4 c=vec4(0.);float s=0.;for(int i=-4;i<=4;i++){float w=exp(-float(i*i)/7.);c+=texture2D(t,u+p*float(i))*w;s+=w;}gl_FragColor=c/s;}",{t:{value:null},p:{value:new Lt}}),this.mF=n(`varying vec2 u;uniform sampler2D t,b1,b2,df,zz;uniform float ex,vi,sa,dof,fd,nr,fr,cl,tm;uniform vec2 px;uniform float ni;
 vec3 aces(vec3 v){mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=A*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return clamp(B*v,0.,1.);}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 vec3 tn(vec2 q){vec3 c=min(max(texture2D(t,q).rgb,vec3(0.)),vec3(24.));return c/(1.+max(c.r,max(c.g,c.b)));}
 void main(){vec2 e=1./px;vec3 c0=tn(u),vz=(tn(u+vec2(e.x,0.))+tn(u-vec2(e.x,0.))+tn(u+vec2(0.,e.y))+tn(u-vec2(0.,e.y)))*.25;c0=clamp(c0+(c0-vz)*ni,vec3(0.),vec3(.985));vec3 c=c0/(1.-max(c0.r,max(c0.g,c0.b)));if(dof>0.){float z=texture2D(zz,u).r;float d=nr*fr/(fr-z*(fr-nr));float k=smoothstep(fd*1.08,fd*1.7,d)*dof;vec4 b=texture2D(df,u);k*=smoothstep(.01,.12,b.a);c=mix(c,min(b.rgb/max(b.a,.01),vec3(6.)),k);}
 c+=texture2D(b1,u).rgb*.14+texture2D(b2,u).rgb*.16;c*=ex;c=aces(c*1.62);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sa);c=mix(c,c*c*(3.-2.*c),.26);c*=mix(vec3(.985,1.,1.03),vec3(1.025,1.005,.975),l);vec2 q=u-.5;c*=1.-vi*smoothstep(.25,.95,dot(q,q)*2.);c+=cl;c+=(h(u*px+tm)-.5)*.014;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b1:{value:null},b2:{value:null},df:{value:null},zz:{value:null},ex:{value:1},vi:{value:.3},sa:{value:1.08},dof:{value:0},fd:{value:8},nr:{value:.1},fr:{value:400},cl:{value:0},tm:{value:0},px:{value:new Lt},ni:{value:.42}})}tamanho(){if(!this.on)return;let t=this.R.getDrawingBufferSize(new Lt),e=t.x,n=t.y;if(this.w===e&&this.h===n)return;this.w=e,this.h=n;for(let l of["a","m","n","o","p","r"])this[l]?.dispose();let s={type:Hn,minFilter:nn,magFilter:nn,depthBuffer:!1},a=this.q>0?new Ei(e,n,jn):null;this.a=new sn(e,n,{type:Hn,samples:this.q>1?4:2,depthTexture:a});let r=l=>Math.max(2,e/l|0),o=l=>Math.max(2,n/l|0);this.m=new sn(r(4),o(4),s),this.n=new sn(r(4),o(4),s),this.o=new sn(r(16),o(16),s),this.p=new sn(r(16),o(16),s),this.r=new sn(r(3),o(3),s)}passa(t,e){this.qd.material=t,this.R.setRenderTarget(e),this.R.render(this.s,this.cam)}desenhar(t,e,n=.016){let s=this.R;if(!this.on){s.setRenderTarget(null),s.render(t,e);return}this.tamanho();let a=s.toneMapping,r=s.toneMappingExposure;s.toneMapping=Qn,s.setRenderTarget(this.a),s.render(t,e);let o=this.mB.uniforms,l=this.mD.uniforms,c=this.mF.uniforms;if(o.t.value=this.a.texture,o.k.value=1.15,o.p.value.set(1/this.w,1/this.h),this.passa(this.mB,this.m),l.t.value=this.m.texture,l.p.value.set(4/this.w,0),this.passa(this.mD,this.n),l.t.value=this.n.texture,l.p.value.set(0,4/this.h),this.passa(this.mD,this.m),o.t.value=this.m.texture,o.k.value=0,o.p.value.set(4/this.w,4/this.h),this.passa(this.mB,this.o),l.t.value=this.o.texture,l.p.value.set(16/this.w,0),this.passa(this.mD,this.p),l.t.value=this.p.texture,l.p.value.set(0,16/this.h),this.passa(this.mD,this.o),this.foco>.01){let u=this.mC.uniforms;u.t.value=this.a.texture,u.zz.value=this.a.depthTexture,u.p.value.set(1.5/this.w,1.5/this.h),u.nr.value=e.near,u.fr.value=e.far,u.fd.value=this.dist,this.passa(this.mC,this.r);let f=this.r2??=this.r.clone();(f.width!==this.r.width||f.height!==this.r.height)&&f.setSize(this.r.width,this.r.height),l.t.value=this.r.texture,l.p.value.set(3/this.w,0),this.passa(this.mD,f),l.t.value=f.texture,l.p.value.set(0,3/this.h),this.passa(this.mD,this.r),c.df.value=this.r.texture,c.zz.value=this.a.depthTexture}c.t.value=this.a.texture,c.b1.value=this.m.texture,c.b2.value=this.o.texture,c.ex.value=r,c.vi.value=this.vin,c.sa.value=this.sat*1.06,c.dof.value=this.a.depthTexture?this.foco:0,c.fd.value=this.dist,c.nr.value=e.near,c.fr.value=e.far,c.cl.value=this.cla,c.tm.value=(c.tm.value+n)%7,c.px.value.set(this.w,this.h),s.toneMapping=Qn,this.passa(this.mF,null),s.toneMapping=a}};var Gy={"Brasileir\xE3o S\xE9rie A":["#0b8f4d","#ffd23f","salva","Brasileir\xE3o"],"Brasileir\xE3o S\xE9rie B":["#1769c2","#c9e4ff","salva","S\xE9rie B"],"Premier League":["#5a2490","#ff7ab0","coroa"],"La Liga":["#e2452f","#ffd64a","coroa"],"Serie A":["#0b57b8","#5fe0ff","torre","Serie A (It\xE1lia)"],Bundesliga:["#c4142c","#f1f3f6","salva"],"Ligue 1":["#122a6b","#dfff4a","torre"],"Primeira Liga":["#0d7340","#ff6a4a","coroa"],"Liga Argentina":["#2f8fdc","#ffffff","taca"],"Liga Saudita":["#0a6b45","#ead79a","torre"],MLS:["#1a2f60","#ff6161","calice"],"Copa do Brasil":["#0f6b7c","#ffe08a","taca"],"Copa da Inglaterra":["#a01228","#f2f4f7","taca"],"Copa do Rei":["#7a1540","#ffd98a","calice"],"Copa da It\xE1lia":["#0a7a4a","#ffd9d2","taca"],"Copa da Alemanha":["#1c1f27","#ffcf3a","calice"],"Copa da Fran\xE7a":["#1b3fae","#ff8d8d","taca"],"Ta\xE7a de Portugal":["#8a1020","#c8f08a","taca"],"Copa Argentina":["#1f6fb8","#ffe08a","calice"],"Copa Saudita":["#13523a","#f3e3b0","taca"],"Copa dos Estados Unidos":["#8c1d2f","#cfe0ff","calice"],Libertadores:["#8f0f1c","#ffc94a","torre"],"Liga dos Campe\xF5es":["#141f7a","#cfdcff","orelha"],"Copa do Mundo":["#5c1a8f","#ffd54a","globo"],"Copa Am\xE9rica":["#0a4fa0","#ffd54a","torre"],Eurocopa:["#0d3a8c","#e8edf5","orelha"],"Copa Africana":["#0c6b35","#ffb52e","globo"],"Copa da \xC1sia":["#a3121f","#ffd98a","calice"],"Amistoso da sele\xE7\xE3o":["#2c4a3a","#e9f3ec","bola","Sele\xE7\xE3o"],Amistoso:["#24435c","#d8ecff","bola"],Treino:["#2b3542","#d7ff3e","bola"],Desafio:["#6a4a05","#ffc94a","calice"]};function mn(i){let t=Gy[i]||["#24435c","#ffe08a","taca"];return{n:i,c:t[0],o:t[1],f:t[2],curto:t[3]||i}}var Vy={taca:"M19 8h26v13c0 10-5 16-13 18-8-2-13-8-13-18zM19 12h-8c0 9 4 14 10 15M45 12h8c0 9-4 14-10 15",coroa:"M20 20h24v8c0 8-5 13-12 15-7-2-12-7-12-15zM19 17l-2-10 8 5 7-8 7 8 8-5-2 10z",calice:"M22 14h20l-3 14c-1 6-3 9-7 11-4-2-6-5-7-11zM32 2l2.200 4.500 5 .7-3.600 3.500.8 4.900L32 13.300l-4.400 2.300.8-4.900L24.800 7.200l5-.7z",torre:"M24 14h16l-3 25H27zM32 3a5 5 0 1 0 .01 0zM24 16c-7 0-10 5-9 12 3-4 6-5 10-5M40 16c7 0 10 5 9 12-3-4-6-5-10-5",orelha:"M22 9h20c1 14-3 25-10 30-7-5-11-16-10-30zM22 11C9 8 8 26 25 31M42 11c13-3 14 15-3 20",globo:"M32 5a12 12 0 1 0 .01 0zM17 16c0 12 7 14 11 23M47 16c0 12-7 14-11 23"},Hy=0;function ni(i,t="tc"){let e=i.o,n="t"+ ++Hy,s=ze(e,"#ffffff",.55),a=e,r=ze(e,"#000000",.38),o=ze(e,"#000000",.55),l=`<linearGradient id="${n}" x1="0" x2="1" y1="0" y2=".35"><stop offset="0" stop-color="${r}"/><stop offset=".28" stop-color="${s}"/><stop offset=".55" stop-color="${a}"/><stop offset="1" stop-color="${r}"/></linearGradient>`;return i.f==="bola"?`<svg class="${t}" viewBox="0 0 64 64" aria-hidden="true">${l}<circle cx="32" cy="32" r="25" fill="url(#${n})"/><path d="M32 20l11 8-4 13H25l-4-13zM32 20V8M43 28l12-3M39 41l7 11M25 41l-7 11M21 28L9 25" fill="${o}" stroke="${o}" stroke-width="2.500"/></svg>`:i.f==="salva"?`<svg class="${t}" viewBox="0 0 64 64" aria-hidden="true">${l}<circle cx="32" cy="28" r="24" fill="url(#${n})"/><circle cx="32" cy="28" r="17" fill="none" stroke="${o}" stroke-width="1.600" opacity=".7"/><path d="M32 16l3.700 7.600 8.300 1.200-6 5.900 1.400 8.300L32 35l-7.400 4 1.400-8.300-6-5.900 8.300-1.200z" fill="${o}" opacity=".85"/><path d="M20 52h24l3 8H17z" fill="url(#${n})"/></svg>`:`<svg class="${t}" viewBox="0 0 64 64" aria-hidden="true">${l}<path d="${Vy[i.f]}" fill="url(#${n})" stroke="url(#${n})" stroke-width="3.200" stroke-linejoin="round" fill-rule="nonzero"/><path d="M29 38h6l1.500 9h-9z" fill="${r}"/><path d="M21 47h22l2.500 12h-27z" fill="url(#${n})"/><path d="M22 51.500h20" stroke="${o}" stroke-width="2" opacity=".6"/></svg>`}var Me=k;var id=[{nome:"Acanhado",fila:[14],teto:0,cap:9e3},{nome:"M\xE9dio",fila:[20,10],teto:1,cap:26e3},{nome:"Grande",fila:[22,20],teto:1,cap:52e3},{nome:"Monumental",fila:[24,14,24],teto:2,cap:8e4}],Sm=`
float ln(float d,float w){float a=fwidth(d)*.9+.004;return 1.-smoothstep(w-a,w+a,abs(d));}
float cx(vec2 p,vec2 h){vec2 q=abs(p)-h;return max(q.x,q.y);}
float linhas(vec2 p){float w=.06;vec2 a=vec2(p.x,abs(p.y));float o=0.;
 o=max(o,ln(cx(p,vec2(34.,52.5)),w));o=max(o,ln(p.y,w)*step(abs(p.x),34.));float r=length(p);o=max(o,ln(r-9.15,w));o=max(o,1.-smoothstep(.10,.14,r));
 vec2 g=a-vec2(0.,52.5);o=max(o,ln(cx(vec2(p.x,g.y),vec2(20.16,16.5)),w)*step(g.y,.06));o=max(o,ln(cx(vec2(p.x,g.y),vec2(9.16,5.5)),w)*step(g.y,.06));
 float d=length(a-vec2(0.,41.5));o=max(o,1.-smoothstep(.10,.14,d));o=max(o,ln(d-9.15,w)*step(a.y,36.));o=max(o,ln(length(abs(p)-vec2(34.,52.5))-1.,w)*step(abs(p.x),34.)*step(abs(p.y),52.5));return clamp(o,0.,1.);}
`,kc=class i{static async criar(t){let e=new i;return e.o=t,e.g=new Ln,e.t={value:0},e.hype={value:.2},e.disp=[],await e.gramado(),e.arquibancada(),await e.torcida(),await e.festa(),e.placas(),e.traves(),e.detalhes(),e}mais(t){return this.g.add(t),t}async gramado(){let t=this.o.q,e=await Ri("grama",!1);e.wrapS=e.wrapT=Dn,e.anisotropy=t?8:4;let n=new Se({color:"#ffffff",roughness:.88,metalness:0,envMapIntensity:.55}),s=cn(this.o.casa.n)%3;n.onBeforeCompile=o=>{Object.assign(o.uniforms,{gr:{value:e},pd:{value:s},ch:this.ch={value:this.o.chuva?1:0}}),o.vertexShader=`varying vec3 vP;
`+o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vP=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`varying vec3 vP;uniform sampler2D gr;uniform float pd,ch;vec3 gA,gB;float gL;
`+Sm+o.fragmentShader.replace("#include <map_fragment>",`
 vec2 p=vP.xz;gA=texture2D(gr,p*.42).rgb;gB=texture2D(gr,p.yx*.093+.37).rgb;float mac=texture2D(gr,p*.0117).r;float perto=clamp(1.-length(cameraPosition-vP)/34.,0.,1.);
 vec2 vd=normalize(cameraPosition.xz-p+1e-4);float fz=sin(p.y*3.14159/5.25),fx=sin(p.x*3.14159/5.667);float az=clamp(fz*6./(1.+fwidth(p.y)*4.),-1.,1.),ax=clamp(fx*6./(1.+fwidth(p.x)*4.),-1.,1.);float dentro=step(abs(p.x),34.)*step(abs(p.y),52.5);
 float az2=clamp(sin(p.y*3.14159/3.5)*6./(1.+fwidth(p.y)*5.),-1.,1.);float faixa=pd<.5?az:pd<1.5?az*.62+ax*.42:az2;faixa*=mix(.35,1.,dentro);
 float det=mix(.62+.55*(gB.r-.42)*1.2,.40+gA.r*.88,.35+.65*perto);vec3 base=mix(vec3(.036,.118,.026),vec3(.084,.190,.044),clamp(.5+faixa*.46,0.,1.));base*=mix(1.,det*1.62,.80);base*=.95+.26*(mac-.42)*1.2;float brilho=pow(clamp(1.-abs(dot(vd,vec2(0.,1.)))*.35,0.,1.),2.)*(.5+.5*faixa);base+=vec3(.010,.020,.004)*brilho;
 float gast=exp(-dot(vec2(p.x*.16,(abs(p.y)-49.8)*.42),vec2(p.x*.16,(abs(p.y)-49.8)*.42)))*.55+exp(-dot(vec2(p.x,abs(p.y)-41.5),vec2(p.x,abs(p.y)-41.5))*1.6)*.6;gast*=smoothstep(.36,.62,gB.r+.25*gA.r);base=mix(base,vec3(.120,.128,.050)*(.7+.6*gA.r),gast*.42);
 gL=linhas(p)*(.80+.20*smoothstep(.30,.55,gA.r));base=mix(base,vec3(.90,.92,.89)*(.86+.20*gA.r),gL*.96);base*=mix(1.,.72,ch);diffuseColor.rgb=base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.92,.70,gA.r*.6),.42,ch);").replace("#include <normal_fragment_maps>","{vec2 k=(gA.gb-.5)*1.5*perto+(gB.gb-.5)*.55;vec3 nw=normalize(vec3(k.x,1.,k.y));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular*=.35+ch;`)};let a=new Bt(new Fe(90,129),n);a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.mais(a),this.gm=n;let r=new Bt(new Fe(400,400),new Se({color:"#3b3f45",roughness:1}));if(r.rotation.x=-Math.PI/2,r.position.y=-.06,this.mais(r),t>0){let o=await Ri("tufo");o.wrapS=ci;let l=new Fe(.15,.052);l.translate(0,.022,0);let c=t>1?14e3:6e3,u=new Nn(l,new Se({map:o,alphaTest:.42,side:Re,roughness:.9,color:"#ffffff",envMapIntensity:.3}),c);u.frustumCulled=!1,u.receiveShadow=!0;let f=he(4),d=new Xt,h=new Ve,p=new Tn;for(let m=0;m<c;m++){let g=f()*6.283,_=f();h.setFromEuler(p.set(0,f()*6.283,0));let S=.7+f()*.6;d.compose(new Me(f()*8,0,f()*8),h,new Me(S,S,S)),u.setMatrixAt(m,d)}let v=this.ce={value:new Lt(999,999)};u.material.onBeforeCompile=m=>{m.uniforms.ce=v,m.uniforms.tt=this.t,m.vertexShader=`uniform vec2 ce;uniform float tt;varying float vF;varying vec2 vG;
`+m.vertexShader.replace("#include <project_vertex>","vec4 ip=instanceMatrix*vec4(transformed,1.);vec2 o=(instanceMatrix*vec4(0.,0.,0.,1.)).xz;vec2 w=mod(o-ce+4.,8.)-4.+ce;ip.xz+=w-o;ip.x+=sin(tt*1.7+w.x*2.+w.y)*.010*uv.y;float df=length(w-ce)/4.;ip.y*=1.-smoothstep(.65,1.,df);vG=w;vF=uv.y;vec4 mvPosition=modelViewMatrix*ip;gl_Position=projectionMatrix*mvPosition;").replace("#include <worldpos_vertex>","vec4 worldPosition=modelMatrix*ip;").replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <defaultnormal_vertex>","vec3 transformedNormal=normalMatrix*objectNormal;"),m.fragmentShader=`varying float vF;varying vec2 vG;
`+Sm+m.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(vec3(.066,.185,.034)*(.55+lm*2.2)*(.80+.32*vF),vec3(.86),linhas(vG)*.9);`)},this.mais(u),this.tufos=u}}caminho(t,e=26){let n=9+t*.75,s=41+t-n,a=52.5+7+t-n,r=[],o=(c,u,f,d,h,p,v)=>{for(let m=0;m<v;m++)r.push([ut(c,f,m/v),ut(u,d,m/v),h,p])},l=(c,u,f)=>{for(let d=0;d<7;d++){let h=f+d/7*Math.PI/2;r.push([c+Math.cos(h)*n,u+Math.sin(h)*n,Math.cos(h),Math.sin(h)])}};return o(s+n,-a,s+n,a,1,0,e),l(s,a,0),o(s,a+n,-s,a+n,0,1,Math.round(e*.65)),l(-s,a,Math.PI/2),o(-s-n,a,-s-n,-a,-1,0,e),l(-s,-a,Math.PI),o(-s,-a-n,s,-a-n,0,-1,Math.round(e*.65)),l(s,-a,Math.PI*1.5),r}varre(t,e,n){let s=[],a=[],r=[],o=[],l=new Ut,c=this.caminho(0),u=c.length,f=t.map(([h,p])=>this.caminho(h).map(v=>[v[0],p,v[1]]));for(let h=0;h<t.length-1;h++){let p=f[h],v=f[h+1];for(let m=0;m<u;m++){if(n&&n(c[m]))continue;let g=(m+1)%u,_=p[m],S=p[g],M=v[g],T=v[m],y=[S[0]-_[0],S[1]-_[1],S[2]-_[2]],x=[T[0]-_[0],T[1]-_[1],T[2]-_[2]],b=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],R=Math.hypot(...b)||1;b=b.map(C=>C/R);let A=s.length/3;for(let C of[_,S,M,T])s.push(...C),a.push(...b);l.set(typeof e=="function"?e(h,m,u):e);for(let C=0;C<4;C++)r.push(l.r,l.g,l.b);o.push(A,A+2,A+1,A,A+3,A+2)}}let d=new Be;return d.setAttribute("position",new Ae(s,3)),d.setAttribute("normal",new Ae(a,3)),d.setAttribute("color",new Ae(r,3)),d.setIndex(o),d}arquibancada(){let t=this.o,e=id[t.porte],n=t.casa.c[0],s=t.casa.c[1],a=2.2,r=1.1;this.filas=[];let o=new Se({vertexColors:!0,roughness:.86,side:Re,envMapIntensity:.4}),l=ze(oe(n)>.8?"#c9ced6":n,"#20242c",.18),c=ze(oe(s)>.8?"#dfe3e8":s,"#20242c",.18),u=this.mais(new Bt(this.varre([[1.6,0],[1.6,1.25],[2.2,1.25]],ze(n,"#1a1d24",.55)),o));if(e.fila.forEach((f,d)=>{let h=[],p=.4+d*.12,v=a,m=[];for(let _=0;_<f;_++)h.push([a,r]),h.push([a,r+p]),this.filas.push({d:a+.45,y:r+p,k:d,i:_,n:f}),r+=p,a+=.84;h.push([a,r]),this.mais(new Bt(this.varre(h,(_,S,M)=>{let T=Math.floor(S/6);return _%2?"#23262c":ze((T+d)%4===1?c:l,"#12141a",.42)}),o));let g=this.mais(new Bt(this.varre([[a,r],[a,r+(d<e.fila.length-1?2.7:1.2)],[a+.3,r+(d<e.fila.length-1?2.7:1.2)]],"#2b3038"),o));if(d<e.fila.length-1){let _=r+.5,S=new Se({color:"#0d1420",roughness:.12,metalness:.6,emissive:new Ut("#ffd9a0"),emissiveIntensity:t.hora==="noite"?.55:.12}),M=this.mais(new Bt(this.varre([[a-.02,_],[a-.02,_+1.7]],"#ffffff"),S));a-=1.6,r+=2.9,this.mais(new Bt(this.varre([[a,r-.2],[a-.1,r+.9],[a+.1,r+.9]],ze(n,"#0f1218",.25)),o)),r+=.4,a+=.2}}),this.topo={d:a,y:r},e.teto){let f=r+(e.teto>1?8.5:6.5),d=a+3,h=a-(e.teto>1?17:13),p=new Se({vertexColors:!0,color:"#ffffff",roughness:.55,metalness:.15,side:Re,envMapIntensity:.6});this.mais(new Bt(this.varre([[d,f-1.8],[d-4,f],[h,f+1.6],[h,f+.7],[d-4,f-.9]],R=>R<2?"#dfe4ea":R===2?ze(n,"#ffffff",.08):"#8f97a3"),p)).castShadow=!1,this.mais(new Bt(this.varre([[a+.2,0],[a+3,f-1.8]],"#c3c9d1"),o));let v=this.caminho(h+.4),m=this.caminho(d-1),g=new Fi(.14,.14,1,6);g.rotateX(Math.PI/2);let _=v.length,S=new Nn(g,new Se({color:"#e8ecf1",roughness:.5,metalness:.3}),_*2),M=new Xt,T=new Ve;for(let R=0;R<_;R++){let A=new Me(v[R][0],f+1.5,v[R][1]),C=new Me(m[R][0],f+.6,m[R][1]);[[A,C.clone().setY(f+4.2)],[C.clone().setY(f+4.2),C]].forEach(([D,P],N)=>{let U=D.distanceTo(P);T.setFromUnitVectors(new Me(0,0,1),P.clone().sub(D).normalize()),M.compose(D.clone().add(P).multiplyScalar(.5),T,new Me(1,1,U)),S.setMatrixAt(R*2+N,M)})}this.mais(S),this.luz=[];let y=this.caminho(h+.2),x=new kn(1.5,.5,.25),b=new Nn(x,this.mLuz=new vn({color:new Ut(1,1,1).multiplyScalar(t.hora==="noite"?9:t.hora==="poente"?3.4:1.1)}),y.length);y.forEach((R,A)=>{let C=new Tn(.5,Math.atan2(-R[2],-R[3]),0,"YXZ");M.compose(new Me(R[0],f+.55,R[1]),T.setFromEuler(C),new Me(1,1,1)),b.setMatrixAt(A,M),A%5===2&&this.luz.push(new Me(R[0],f+.5,R[1]))}),this.mais(b)}else{this.luz=[];for(let[f,d]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let h=f*(34+a+9),p=d*(52.5+a-2),v=new Se({color:"#aeb6c0",metalness:.5,roughness:.5});this.mais(new Bt(new Fi(.35,.7,30,8),v)).position.set(h,15,p);let g=this.mais(new Bt(new kn(7,4.6,.5),new vn({color:new Ut(1,1,1).multiplyScalar(t.hora==="noite"?8:t.hora==="poente"?3:1)})));g.position.set(h,31,p),g.lookAt(0,4,0),this.luz.push(g.position.clone())}this.mais(new Bt(this.varre([[a+.2,0],[a+.4,r+2]],ze(n,"#e6e9ee",.5)),o))}if(this.luz&&t.hora!=="tarde"&&t.hora!=="manha"){let f=document.createElement("canvas");f.width=f.height=128;let d=f.getContext("2d"),h=d.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.12,"rgba(230,240,255,.55)"),h.addColorStop(.45,"rgba(180,205,255,.12)"),h.addColorStop(1,"rgba(160,190,255,0)"),d.fillStyle=h,d.fillRect(0,0,128,128);let p=new xn(f);for(let v of this.luz){let m=new Dr(new Na({map:p,blending:Xr,depthWrite:!1,transparent:!0,opacity:t.hora==="noite"?.75:.35,fog:!1}));m.position.copy(v),m.scale.setScalar(e.teto?13:20),this.mais(m)}}}async torcida(){let t=this.o,e=await Ri("torcida");this.escadas(),e.anisotropy=4;let n=he(cn(t.casa.n)+3),s=[],a=t.lado||-1;for(let b of this.filas){let R=this.caminho(b.d,26);for(let A=0;A<R.length;A++){let C=R[A],D=R[(A+1)%R.length],P=Math.hypot(D[0]-C[0],D[1]-C[1]),N=Math.max(1,Math.round(P/.56));for(let U=0;U<N;U++){let L=(U+.5)/N;if(A%6===0&&L*P<1.5)continue;let F=ut(C[1],D[1],L),O=ut(C[0],D[0],L),H=F*a>-14;s.push([O,b.y,F,C[2],C[3],H?1:.3,b.k,b.i/b.n])}}}let r=[8500,14e3,2e4][t.q],o=t.lotacao??.9,l=0;for(let b of s)l+=b[5];let c=Math.min(1,r/(l*o));this.dens=c;let u=s.filter(b=>n()<b[5]*o*c),f=$(1/Math.sqrt(c),1,1.5),d=new Fe(.94,1.88);d.translate(0,.72,0);let h=new zi({map:e,side:Re}),p=new Nn(d,h,u.length),v=new Float32Array(u.length*4),m=new Xt,g=new Ve,_=new Tn,S=new Ut,M=t.casa.c,T=t.fora.c,y=b=>(b*a<0,0),x=b=>b[0]>18&&b[2]*a>30&&t.porte>0;u.forEach((b,R)=>{let A=f*(.94+n()*.12);m.compose(new Me(b[0],b[1],b[2]),g.setFromEuler(_.set(0,Math.atan2(-b[3],-b[4])+(n()-.5)*.5,0)),new Me(A,A,A)),p.setMatrixAt(R,m);let C=x(b),D=C?T:M,P=n();!C&&b[2]*a>50&&b[6]===0&&t.porte>1&&P<.9?S.set(Math.floor((b[0]+300)/5.2)%2?D[0]:D[1]):S.set(P<.62?D[0]:P<.8?D[1]:P<.9?"#e9ebee":["#22262e","#7d8794","#b9a98a","#3c4a63"][R%4]);let U=id[t.porte].teto?ut(1.06,.66,b[7]):1;S.multiplyScalar(U),p.setColorAt(R,S),v[R*4]=Math.floor(n()*16),v[R*4+1]=n()*6.283,v[R*4+2]=C?1:0,v[R*4+3]=n()}),d.setAttribute("dd",new ts(v,4)),this.hB={value:.1},h.onBeforeCompile=b=>{b.uniforms.tt=this.t,b.uniforms.hA=this.hype,b.uniforms.hB=this.hB,b.vertexShader=`attribute vec4 dd;uniform float tt,hA,hB;varying float vSo;
`+b.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
float hy=mix(hA,hB,dd.z);float alto=step(dd.w,hy*1.15-.08+.10*sin(tt*.6+dd.y));float col=mod(dd.x,8.),lin=floor(dd.x/8.)*2.+alto;vSo=.62+.38*uv.y+.10*sin(dd.y*3.);vMapUv=vec2((col+uv.x*.98+.01)/8.,(lin+1.-uv.y*.985-.008)/4.);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=alto*abs(sin(tt*(6.+dd.w*2.)+dd.y))*(.08+.34*hy);transformed.x+=sin(tt*1.3+dd.y)*.03;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(0.,.55,.8));"),b.fragmentShader=`varying float vSo;
`+b.fragmentShader.replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);if(tx.a<.33)discard;float cam=1.-smoothstep(.64,.92,tx.a);vec3 cc=vColor.rgb;").replace("#include <color_fragment>","diffuseColor.rgb=tx.rgb*mix(vec3(.95),cc*1.02+.025,cam)*vSo*1.42;")},p.frustumCulled=!1,this.mais(p),this.gente=u.length}escadas(){let t=[];for(let r of this.filas){let o=this.caminho(r.d-.45,26),l=o.length;for(let c=0;c<l;c+=6){let u=o[c],f=o[(c+1)%l],d=Math.hypot(f[0]-u[0],f[1]-u[1])||1,h=.72/d;t.push([ut(u[0],f[0],h)+u[2]*.42,r.y,ut(u[1],f[1],h)+u[3]*.42,Math.atan2(u[2],u[3])])}}let e=new Nn(new kn(1.25,.44,.86),new Se({color:"#8d949d",roughness:.9,envMapIntensity:.3}),t.length),n=new Xt,s=new Ve,a=new Tn;t.forEach((r,o)=>{n.compose(new Me(r[0],r[1]-.2,r[2]),s.setFromEuler(a.set(0,r[3],0)),new Me(1,1,1)),e.setMatrixAt(o,n)}),e.frustumCulled=!1,this.mais(e)}async festa(){let t=this.o,e=t.casa,[n,s]=e.c,a=oe(n)>.55?oe(s)<.5?s:"#14161c":oe(s)>.45?s:"#ffffff",r=(e.n||"").toUpperCase(),o=[r,"SEMPRE COM VOC\xCA",`AQUI \xC9 ${r}`,"JOGA COM RA\xC7A","A CASA \xC9 NOSSA",`TORCIDA ${e.s||""}`,"NUNCA ESTAR\xC1 S\xD3","PRA CIMA!"],l=document.createElement("canvas");l.width=1024,l.height=1024;let c=l.getContext("2d");o.forEach((q,W)=>{let at=W*128,X=W%3===1,J=X?a:n,j=X?n:a;c.fillStyle=J,c.fillRect(0,at,1024,128),c.fillStyle=j,c.fillRect(0,at+6,1024,7),c.fillRect(0,at+115,1024,7),c.font="900 78px Archivo,Arial",c.textAlign="center",c.textBaseline="middle",c.fillText(q,512,at+68,960),c.fillStyle="rgba(0,0,0,.10)";for(let ot=0;ot<26;ot++)c.fillRect((ot*173+W*61)%1024,at,10+ot%3*8,128)});let u=new xn(l);u.colorSpace=Ue,u.anisotropy=8;let f=new zi({map:u,side:Re});f.onBeforeCompile=q=>{q.uniforms.tt=this.t,q.vertexShader=`uniform float tt;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*1.9+tt*1.6+modelMatrix[3].x)*.035;`)};let d=he(cn(e.n)+9),h=(q,W,at,X,J,j,ot)=>{let rt=new Fe(J,j,14,1),gt=rt.attributes.uv;for(let mt=0;mt<gt.count;mt++)gt.setXY(mt,gt.getX(mt),1-(ot+1-gt.getY(mt))/8);let Ft=this.mais(new Bt(rt,f));Ft.position.set(q,W,at),Ft.rotation.y=X},p=id[t.porte],v=[[1.52,.72,1.02]];if(p.fila.length>1){let q=this.filas.filter(W=>W.k===1)[0];q&&v.push([q.d-.62,q.y-.25,1.5])}v.forEach(([q,W,at],X)=>{let J=this.caminho(q,26),j=J.length,ot=0,rt=d.int(0,7);for(let gt=0;gt<j;gt++){let Ft=J[gt],mt=J[(gt+1)%j],st=Math.hypot(mt[0]-Ft[0],mt[1]-Ft[1]);if(ot-=st,ot>0||st<2.6)continue;let wt=Math.min(st*1.55,X?11:8.5);h((Ft[0]+mt[0])/2-Ft[2]*.03,W,(Ft[1]+mt[1])/2-Ft[3]*.03,Math.atan2(-Ft[2],-Ft[3]),wt,at,rt%8),rt++,ot=wt+d()*5}});let m=document.createElement("canvas");m.width=512,m.height=256;let g=m.getContext("2d"),_=(q,W)=>{g.save(),g.beginPath(),g.rect(q%2*256,(q>>1)*128,256,128),g.clip(),g.translate(q%2*256,(q>>1)*128),W(),g.restore()},S=(q,...W)=>{g.fillStyle=q,g.fillRect(...W)};_(0,()=>{for(let q=0;q<5;q++)S(q%2?s:n,0,q*25.6,256,26)}),_(1,()=>{S(n,0,0,256,128),g.fillStyle=a,g.beginPath(),g.moveTo(0,0),g.lineTo(70,0),g.lineTo(256,128),g.lineTo(186,128),g.fill()}),_(2,()=>{S(n,0,0,128,128),S(s,128,0,128,128)}),_(3,()=>{S(a,0,0,256,128),g.fillStyle=n,g.font="900 92px Archivo,Arial",g.textAlign="center",g.textBaseline="middle",g.fillText(e.s||"",128,70,230)});let M=new xn(m);M.colorSpace=Ue;let T=this.filas.filter(q=>q.k===0&&q.i>2&&q.i<q.n-1),y=[16,26,34][t.q],x=new Fe(3.4,2.1,10,4);x.translate(1.7,0,0);let b=new zi({map:M,side:Re}),R=new Nn(x,b,y),A=new Float32Array(y*2),C=new Xt,D=new Ve,P=new Tn,N=[];for(let q=0;q<y;q++){let W=d.de(T),at=this.caminho(W.d,26),X=at.filter(ot=>ot[1]*(t.lado||-1)>30),J=d.de(X.length&&d()<.72?X:at),j=.75+d()*.6;C.compose(new Me(J[0]+d()*3,W.y+2.5+d()*.8,J[1]),D.setFromEuler(P.set(0,Math.atan2(-J[2],-J[3])+(d()-.5)*.7,(d()-.5)*.5)),new Me(j,j,j)),R.setMatrixAt(q,C),A[q*2]=d()*6.28,A[q*2+1]=d.int(0,3)}x.setAttribute("fd",new ts(A,2)),b.onBeforeCompile=q=>{q.uniforms.tt=this.t,q.uniforms.hA=this.hype,q.vertexShader=`attribute vec2 fd;uniform float tt,hA;
`+q.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((mod(fd.y,2.)+uv.x)*.5,1.-(floor(fd.y/2.)+1.-uv.y)*.5);`).replace("#include <begin_vertex>",`#include <begin_vertex>
float vv=tt*(3.2+hA*2.4)+fd.x;transformed.z+=sin(vv*1.6-position.x*2.1)*.30*uv.x;transformed.y+=sin(vv*.9)*.22*uv.x+sin(vv*1.6-position.x*2.4+1.)*.10*uv.x;`)},R.frustumCulled=!1,this.mais(R);let U=await Ri("torcida"),L=[];for(let q=-46;q<=46;q+=11.5)for(let W of[-1,1])L.push([W*39.7,q+W*2,-W,0]);for(let q of[-1,1])for(let W of[-26,-18,-9.5,9.5,18,26])L.push([W,q*58.5,0,-q]);let F=new Fe(.94,1.88);F.translate(0,.8,0);let O=new zi({map:U,side:Re}),H=new Nn(F,O,L.length),G=new Float32Array(L.length);L.forEach((q,W)=>{C.compose(new Me(q[0],.06,q[1]),D.setFromEuler(P.set(0,Math.atan2(q[2],q[3]),0)),new Me(1.02,1.02,1.02)),H.setMatrixAt(W,C),H.setColorAt(W,new Ut(W%3===2?"#ff7a1a":"#d6ff2e")),G[W]=W*5%16}),F.setAttribute("sd",new ts(G,1)),O.onBeforeCompile=q=>{q.vertexShader=`attribute float sd;
`+q.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((mod(sd,8.)+uv.x*.98+.01)/8.,(floor(sd/8.)*2.+1.-uv.y*.985-.008)/4.);`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(0.,.55,.8));"),q.fragmentShader=q.fragmentShader.replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);if(tx.a<.33)discard;float cam=1.-smoothstep(.64,.92,tx.a);vec3 cc=vColor.rgb;").replace("#include <color_fragment>","diffuseColor.rgb=tx.rgb*mix(vec3(.95),cc,cam);")},H.frustumCulled=!1,this.mais(H)}placas(){let t=this.o,e=2048,n=64,s=document.createElement("canvas");s.width=e,s.height=n;let a=s.getContext("2d"),r=[["SCORE MASTER","#0b1220","#d7ff3e"],["CAF\xC9 SERRANO","#4a2413","#ffe3b0"],["R\xC1DIO GOLA\xC7O 98.7","#c4122f","#ffffff"],["TINTAS AURORA","#1c2f8c","#ffd23f"],["A\xC7A\xCD DO PORTO","#4b1270","#e9c8ff"],["LUMINA ENERGIA","#ffcf1a","#1b1b1b"],["CHUTEIRAS TROV\xC3O","#0e6b3c","#ffffff"],["BANCO MIRANTE","#0a3d62","#bfe9ff"]];if(t.comp){let h=mn(t.comp),p=[h.n.toUpperCase(),h.c,oe(h.o)>.4?h.o:"#ffffff"];r[2]=p,r[4]=p,r[6]=p,r[7]=r[3],r[3]=["R\xC1DIO GOLA\xC7O 98.7","#c4122f","#ffffff"]}let o=r.length,l=e/o;r.forEach(([h,p,v],m)=>{a.fillStyle=p,a.fillRect(m*l,0,l,n),a.fillStyle=v,a.font="800 34px Archivo,Arial",a.textAlign="center",a.textBaseline="middle",a.fillText(h,(m+.5)*l,n/2+2,l*.88)});let c=new xn(s);c.colorSpace=Ue,c.wrapS=Dn,c.anisotropy=8,this.led=c;let u=new vn({map:c,color:new Ut(1,1,1).multiplyScalar(t.hora==="noite"?1.25:1)}),f=new Se({color:"#15181d",roughness:.6}),d=(h,p,v,m)=>{let g=new Fe(v,.95),_=g.attributes.uv;for(let T=0;T<_.count;T++)_.setX(T,_.getX(T)*v/52);let S=this.mais(new Bt(g,u));S.position.set(h,.52,p),S.rotation.y=m,S.rotation.x=0;let M=this.mais(new Bt(new kn(v,1.02,.14),f));M.position.set(h-Math.sin(m)*.09,.51,p-Math.cos(m)*.09),M.rotation.y=m};d(38.6,0,104,-Math.PI/2),d(-38.6,0,104,Math.PI/2);for(let h of[-1,1])for(let p of[-1,1])d(p*22.5,h*57.6,29,h<0?0:Math.PI);d(0,-57.6,15.5,0),d(0,57.6,15.5,Math.PI)}traves(){let t=new Se({color:"#f6f8fb",roughness:.28,metalness:.05,envMapIntensity:1});this.redes=[];for(let e of[-1,1]){let n=new Ln;n.position.z=e*52.5;let s=.06,a=(R,A)=>{let C=new Me().subVectors(A,R),D=C.length(),P=new Bt(new Fi(s,s,D,14),t);P.position.copy(R).addScaledVector(C,.5),P.quaternion.setFromUnitVectors(new Me(0,1,0),C.normalize()),P.castShadow=!0,n.add(P)},r=3.66+s,o=2.44+s;a(new Me(-r,0,0),new Me(-r,o+s,0)),a(new Me(r,0,0),new Me(r,o+s,0)),a(new Me(-r-s,o,0),new Me(r+s,o,0));let l=30,c=12,u=9,f=2,d=1,h=[],p=[],v=[],m=(R,A,C,D,P,N)=>{let U=h.length/3;for(let L=0;L<=N;L++)for(let F=0;F<=P;F++){let O=F/P,H=L/N,G=at=>ut(ut(R[at],A[at],O),ut(D[at],C[at],O),H);h.push(G(0),G(1),G(2));let q=Math.hypot(A[0]-R[0],A[1]-R[1],A[2]-R[2]),W=Math.hypot(D[0]-R[0],D[1]-R[1],D[2]-R[2]);p.push(O*q/.12,H*W/.12)}for(let L=0;L<N;L++)for(let F=0;F<P;F++){let O=U+L*(P+1)+F;v.push(O,O+1,O+P+2,O,O+P+2,O+P+1)}},g=0,_=e*f,S=e*d;m([-r,0,_],[r,0,_],[r,o,S],[-r,o,S],l,c),m([-r,o,g],[r,o,g],[r,o,S],[-r,o,S],l,4),m([-r,0,g],[-r,0,_],[-r,o,S],[-r,o,g],u,c),m([r,0,g],[r,0,_],[r,o,S],[r,o,g],u,c);let M=new Be;M.setAttribute("position",new Ae(h,3)),M.setAttribute("uv",new Ae(p,2)),M.setIndex(v),M.computeVertexNormals();let T={im:{value:new ye(0,0,0,-9)},dr:{value:new Me(0,0,0)},tt:this.t},y=new Se({color:"#ffffff",side:Re,transparent:!0,roughness:.9,depthWrite:!1});y.onBeforeCompile=R=>{Object.assign(R.uniforms,T),R.vertexShader=`uniform vec4 im;uniform vec3 dr;uniform float tt;varying vec2 vR;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=uv;float dt=tt-im.w;if(dt>0.&&dt<4.){float d=length(position-im.xyz);float a=exp(-d*d*.9)*exp(-dt*2.2)*cos(dt*9.)*step(0.,dt)*smoothstep(0.,.05,dt);float b=exp(-d*.55)*exp(-dt*1.7)*sin(dt*13.-d*3.2)*.16;transformed+=dr*(a*.85+b);}transformed.y-=.05*sin(position.x*1.7)*step(.1,abs(position.z))*step(position.y,2.3);`),R.fragmentShader=`varying vec2 vR;
`+R.fragmentShader.replace("#include <map_fragment>","vec2 g=abs(fract(vR)-.5),w=fwidth(vR);float l=max(smoothstep(.5-.075-w.x,.5-.03,g.x),smoothstep(.5-.075-w.y,.5-.03,g.y));float far=clamp(max(w.x,w.y)*1.3,0.,1.);diffuseColor.a*=mix(l*.9,.26,far);if(diffuseColor.a<.02)discard;")};let x=new Bt(M,y);x.renderOrder=3,n.add(x);let b=new Se({color:"#cdd3db",roughness:.4,metalness:.4});for(let R of[-1,1]){let A=(C,D)=>{let P=new Me().subVectors(D,C),N=P.length(),U=new Bt(new Fi(.03,.03,N,8),b);U.position.copy(C).addScaledVector(P,.5),U.quaternion.setFromUnitVectors(new Me(0,1,0),P.normalize()),n.add(U)};A(new Me(R*r,o,0),new Me(R*r,o,e*d)),A(new Me(R*r,o,e*d),new Me(R*r,0,e*f)),A(new Me(R*r,.03,0),new Me(R*r,.03,e*f))}this.mais(n),this.redes.push({s:e,U:T,G:n})}}balanca(t,e){let n=this.redes.find(a=>a.s===Math.sign(t.z));if(!n)return;n.U.im.value.set(t.x,t.y,t.z-n.G.position.z,this.t.value);let s=$(e.length()/22,.15,1.1);n.U.dr.value.copy(e).normalize().multiplyScalar(s)}detalhes(){let t=this.o,e=s=>new Se({color:s,roughness:.6}),n=(s,a,r,o,l,c,u,f=0)=>{let d=this.mais(new Bt(new kn(s,a,r),e(u)));return d.position.set(o,l,c),d.rotation.y=f,d.castShadow=!0,d};for(let s of[-34,34])for(let a of[-52.5,52.5]){this.mais(new Bt(new Fi(.022,.022,1.55,6),e("#f3d54a"))).position.set(s,.77,a);let o=new Fe(.42,.3,6,1),l=new Se({color:t.casa.c[0],side:Re,roughness:.8});l.onBeforeCompile=u=>{u.uniforms.tt=this.t,u.vertexShader=`uniform float tt;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(tt*7.+uv.x*7.)*.05*uv.x;`)},this.mais(new Bt(o,l)).position.set(s+.21,1.38,a)}for(let s of[-1,1]){let a=n(9,.12,1.6,-37.4,2.25,s*13,"#e4e8ed",Math.PI/2);n(9,.5,.6,-37.7,.35,s*13,s>0?t.casa.c[0]:t.fora.c[0],Math.PI/2),n(9,2.2,.08,-38.2,1.15,s*13,"#9fb4c4",Math.PI/2)}for(let[s,a]of[[11,-56],[-11,-56],[16,-56],[-16.5,-56],[11,56],[-11,56]])n(.5,.75,.5,s,.38,a,"#1b1e24"),n(.22,.22,.5,s,.92,a+(a<0?.1:-.1),"#0e1014")}tique(t,e){this.t.value+=t,this.led&&(this.led.offset.x=this.t.value*.03%1),this.ce&&e&&(this.ce.value.set(e.x,e.z),this.tufos.visible=e.perto!==!1)}descartar(){this.g.traverse(t=>{t.geometry?.dispose(),t.material&&(t.material.map?.dispose?.(),t.material.dispose())})}};var Wy={manha:{nome:"Manh\xE3",ceu:"manha",sol:[-.62,.52,.35],corSol:"#ffe3b8",int:3.3,amb:"#c4dcff",chao:"#5d7a3c",ambI:.62,env:.5,exp:.98,neb:"#d8dfe4",nebD:.0016,ref:0},tarde:{nome:"Tarde",ceu:"tarde",sol:[.52,.78,.3],corSol:"#fff4e0",int:3.7,amb:"#c4dcff",chao:"#5d7a3c",ambI:.62,env:.52,exp:.94,neb:"#cfe0ee",nebD:.0014,ref:0},poente:{nome:"Fim de tarde",ceu:"poente",sol:[.78,.42,-.3],corSol:"#ffd2a0",int:4.5,amb:"#c2c4ec",chao:"#5f7440",ambI:1.25,env:.86,exp:1.14,neb:"#e2a184",nebD:.0019,ref:.35},noite:{nome:"Noite",ceu:"noite",sol:[-.38,.86,.3],corSol:"#eef4ff",int:3.3,amb:"#9fb6ff",chao:"#3c5a34",ambI:.75,env:.62,exp:1.06,neb:"#141c38",nebD:.002,ref:1}};async function Tm(i,t,e=0){let n=Wy[t],s=await fi("ceu_"+n.ceu),a=new Ke(s);a.colorSpace=Un,a.wrapS=Dn,a.minFilter=e?ns:nn,a.generateMipmaps=!!e,a.needsUpdate=!0;let r=new k(...n.sol).normalize(),o=`varying vec3 vD;uniform sampler2D m;uniform float bo,k;void main(){vec3 d=normalize(vD);vec2 u=vec2(atan(d.x,d.z)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);vec3 c=pow(textureLod(m,u,bo).rgb,vec3(2.4))*6.*k;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,l=new pn({side:rn,depthWrite:!1,fog:!1,uniforms:{m:{value:a},bo:{value:e},k:{value:t==="noite"?.42:1}},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:o}),c=new Xs(1,40,24),u=new Bt(c,l);u.frustumCulled=!1,u.renderOrder=-10;let f=new Kn,d=new Bt(c,l.clone());d.material.uniforms.m.value=a,d.material.vertexShader="varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",d.scale.setScalar(50),f.add(d);let h=new Bt(new qs(60,24),new vn({color:n.chao}));if(h.rotation.x=-Math.PI/2,h.position.y=-1.5,f.add(h),n.ref)for(let[m,g]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let _=new Bt(new Fe(9,4),new vn({color:new Ut(6*n.ref,6.4*n.ref,7*n.ref),side:Re}));_.position.set(m*24,15,g*24),_.lookAt(0,0,0),f.add(_)}let p=new As(i),v=p.fromScene(f,0,.1,100).texture;return p.dispose(),d.material.dispose(),{C:n,malha:u,env:v,sol:r,descartar(){a.dispose(),v.dispose(),l.dispose(),c.dispose()}}}function wm(i,t="#0d1b2e",e="#d7ff3e"){let n=(1+Math.sqrt(5))/2,s=[];for(let J of[-1,1])for(let j of[-n,n])s.push([0,J,j],[J,j,0],[j,0,J]);let a=s.map(J=>{let j=Math.hypot(...J);return J.map(ot=>ot/j)}),r=i>1?1024:512,o=r/2,l=document.createElement("canvas");l.width=r,l.height=o;let c=l.getContext("2d"),u=c.createImageData(r,o),f=u.data,d=document.createElement("canvas");d.width=r,d.height=o;let h=d.getContext("2d"),p=h.createImageData(r,o),v=p.data,m=new Ut(t).convertLinearToSRGB(),g=J=>[parseInt(J.slice(1,3),16),parseInt(J.slice(3,5),16),parseInt(J.slice(5,7),16)],_=g(t),S=g(e),M=new Float32Array(r*o);for(let J=0;J<o;J++){let j=(J+.5)/o*Math.PI,ot=Math.cos(j),rt=Math.sin(j);for(let gt=0;gt<r;gt++){let Ft=(gt+.5)/r*Math.PI*2,mt=-Math.cos(Ft)*rt,st=Math.sin(Ft)*rt,wt=-2,Ct=-2,Yt=0;for(let le=0;le<12;le++){let kt=a[le][0]*mt+a[le][1]*ot+a[le][2]*st;kt>wt?(Ct=wt,wt=kt,Yt=le):kt>Ct&&(Ct=kt)}let _e=.913-wt,We=Math.min(Math.abs(wt-Ct)*1,1),ne=Math.acos(Math.min(1,wt)),Zt=Math.acos(Math.min(1,Ct)),ge=Math.abs(ne-.352),Qt=ne>.352?Math.abs(Zt-ne)*.5:1,Gt=Math.min(ge,Qt),Le=246,V=247,ie=248;if(ne<.352){let le=ne/.352;le>.8?[Le,V,ie]=_:le>.58?[Le,V,ie]=Yt%3===0?S:[246,247,248]:[Le,V,ie]=_}let de=.55+.45*Math.min(1,Gt/.016),dt=(J*r+gt)*4;f[dt]=Le*de,f[dt+1]=V*de,f[dt+2]=ie*de,f[dt+3]=255,M[J*r+gt]=Math.min(1,Gt/.03)}}c.putImageData(u,0,0);for(let J=0;J<o;J++)for(let j=0;j<r;j++){let ot=(gt,Ft)=>M[Math.max(0,Math.min(o-1,Ft))*r+(gt+r)%r],rt=(J*r+j)*4;v[rt]=128-(ot(j+1,J)-ot(j-1,J))*70,v[rt+1]=128+(ot(j,J+1)-ot(j,J-1))*70,v[rt+2]=235,v[rt+3]=255}h.putImageData(p,0,0);let T=new xn(l);T.colorSpace=Ue,T.anisotropy=8;let y=new xn(d),x=new Bt(new Xs(.11,i>1?40:24,i>1?28:16),new Se({map:T,normalMap:y,normalScale:new Lt(.9,.9),roughness:.36,envMapIntensity:.9}));x.castShadow=!0;let b=new Ln;b.add(x);let R=document.createElement("canvas");R.width=R.height=64;let A=R.getContext("2d"),C=A.createRadialGradient(32,32,2,32,32,32);C.addColorStop(0,"rgba(0,0,0,.75)"),C.addColorStop(.5,"rgba(0,0,0,.30)"),C.addColorStop(1,"rgba(0,0,0,0)"),A.fillStyle=C,A.fillRect(0,0,64,64);let D=new Bt(new Fe(.5,.5),new vn({map:new xn(R),transparent:!0,depthWrite:!1}));D.rotation.x=-Math.PI/2,D.renderOrder=2,b.add(D);let P=26,N=new Float32Array(P*2*3),U=new Float32Array(P*2),L=[];for(let J=0;J<P-1;J++)L.push(J*2,J*2+1,J*2+2,J*2+1,J*2+3,J*2+2);let F=new Be;F.setAttribute("position",new ae(N,3)),F.setAttribute("al",new ae(U,1)),F.setIndex(L);let O=new pn({transparent:!0,depthWrite:!1,side:Re,uniforms:{c:{value:new Ut(1,1,1)},f:{value:0}},vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;uniform vec3 c;uniform float f;void main(){gl_FragColor=vec4(c,a*f);}"}),H=new Bt(F,O);H.frustumCulled=!1,H.renderOrder=4;let G=[],q=new k,W=new Ve,at=new k,X=new k;return{g:b,m:x,ra:H,rm:O,limpar(){G.length=0},passo(J,j,ot,rt,gt){x.position.set(j.x,j.y,j.z);let Ft=Math.hypot(ot.x,ot.y,ot.z);Ft>.01&&J>0&&(q.set(ot.x/Ft,ot.y/Ft,ot.z/Ft),W.setFromAxisAngle(q,Ft*J),x.quaternion.premultiply(W)),D.position.set(j.x,.012,j.z);let mt=Math.max(0,j.y-.11);D.scale.setScalar(1+mt*.9),D.material.opacity=Math.max(.1,.85/(1+mt*2.2)),J>0&&(G.unshift([j.x,j.y,j.z]),G.length>P&&G.pop());for(let st=0;st<P;st++){let wt=G[Math.min(st,G.length-1)]||[j.x,j.y,j.z],Ct=G[Math.min(st+1,G.length-1)]||wt;at.set(Ct[0]-wt[0],Ct[1]-wt[1],Ct[2]-wt[2]),X.copy(rt).sub(X.set(wt[0],wt[1],wt[2]).clone()),at.cross(X),at.lengthSq()<1e-9?at.set(0,0,0):at.normalize();let Yt=.1*(1-st/P);N.set([wt[0]+at.x*Yt,wt[1]+at.y*Yt,wt[2]+at.z*Yt,wt[0]-at.x*Yt,wt[1]-at.y*Yt,wt[2]-at.z*Yt],st*6),U[st*2]=U[st*2+1]=Math.pow(1-st/P,1.6)}F.attributes.position.needsUpdate=!0,F.attributes.al.needsUpdate=!0,O.uniforms.f.value=gt}}}var Am=(i=0,t=0)=>({x:i,y:.11,z:t,vx:0,vy:0,vz:0,s:0,wx:0,wy:0,wz:0,rede:0}),rs=i=>Math.hypot(i.vx,i.vy,i.vz);function Za(i,t,e){let n=rs(i),s=!e&&i.y<=.11+.004&&Math.abs(i.vy)<.5,a=-.0105*n*i.vx,r=-.0105*n*i.vy-9.81,o=-.0105*n*i.vz,l=.0053*i.s;if(a+=l*i.vz,o-=l*i.vx,s){r=0,i.y=.11,i.vy=0;let c=Math.hypot(i.vx,i.vz);if(c>.02){let u=Math.min(1.25+(c<4?.5:0),c/t);a-=i.vx/c*u,o-=i.vz/c*u}i.s*=1-.5*t}if(i.vx+=a*t,i.vy+=r*t,i.vz+=o*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.s*=1-.12*t,!e&&i.y<.11&&i.vy<0){i.y=.11;let c=-i.vy;return i.vy=c>1.1?c*.56:0,c>1.1&&(i.vx*=.84,i.vz*=.84,i.s*=.6),c>1.4?c:0}return 0}function uo(i,t,e,n,s){let a={x:(t.x-i.x)/e,z:(t.z-i.z)/e,y:s?0:(t.y-i.y)/e+4.905*e},r=Math.max(12,Math.ceil(e*60)),o=e/r;for(let l=0;l<8;l++){let c={x:i.x,y:s?.11:i.y,z:i.z,vx:a.x,vy:a.y,vz:a.z,s:n};for(let h=0;h<r;h++)Za(c,o,!s);let u=t.x-c.x,f=t.y-c.y,d=t.z-c.z;if(a.x+=u/e,a.z+=d/e,s||(a.y+=f/e),Math.abs(u)+Math.abs(f)*(s?0:1)+Math.abs(d)<.02)break}return a}var fo=(i,t,e)=>8*i/(t*t*.0053*e);function Em(i,t){let e=null,n=i.z- -52.5;if(!i.rede&&n<1&&n>-3){let a=(r,o,l,c)=>{let u=Math.hypot(r,o,l);if(u>c||u<1e-6)return!1;let f=r/u,d=o/u,h=l/u,p=i.vx*f+i.vy*d+i.vz*h;return p>=0?!1:(i.vx-=1.62*p*f,i.vy-=1.62*p*d,i.vz-=1.62*p*h,i.x+=f*(c-u),i.y+=d*(c-u),i.z+=h*(c-u),i.s*=.4,-p>1.2)};for(let r of[-1,1])i.y<2.44+.12&&a(i.x-r*(3.66+.06),0,n,.11+.06)&&(e="trave");if(Math.abs(i.x)<3.66+.1&&a(0,i.y-(2.44+.06),n,.11+.06)&&(e="trave"),i.z<-52.5-.11&&t>=-52.5-.11){if(Math.abs(i.x)<3.66&&i.y<2.44)return i.rede=1,"gol";i.rede=-1}}if(i.rede===1){let s=-52.5-(2-Math.min(1,i.y/2.44)*1)+.11+.02;i.z<s&&(i.z=s,i.bt||(i.bt=1,e="rede"),i.vz*=-.1,i.vx*=.35,i.vy*=.4),Math.abs(i.x)>3.66-.11&&(i.x=Math.sign(i.x)*(3.66-.11),i.bt||(i.bt=1,e="rede"),i.vx*=-.12,i.vz*=.5),i.y>2.44-.11&&i.vy>0&&(i.vy*=-.15,i.y=2.44-.11),i.z>-52.5-.3&&i.vz>0&&(i.vz*=-.2)}else i.rede===-1&&i.z<-52.5-.2&&i.z>-52.5-2.1&&Math.abs(i.x)<3.66+.25&&i.y<2.44+.1&&(i.bt||(i.bt=1,e="rede",i.vx*=.15,i.vz*=.15,i.vy*=.3));return e}var ad=Math.tan,rd=Math.PI;function Rm(i){let t=[i.a[0]-i.p[0],i.a[1]-i.p[1],i.a[2]-i.p[2]],e=Math.hypot(...t),n=t.map(l=>l/e),s=[-n[2],0,n[0]],a=Math.hypot(...s)||1,r=[s[0]/a,0,s[2]/a],o=[r[1]*n[2]-r[2]*n[1],r[2]*n[0]-r[0]*n[2],r[0]*n[1]-r[1]*n[0]];return{F:n,R:r,U:o}}function os(i,t,e){let{F:n,R:s,U:a}=i.b||(i.b=Rm(i)),r=[t.x-i.p[0],(t.y||0)-i.p[1],t.z-i.p[2]],o=ad(i.f*rd/360),l=r[0]*n[0]+r[1]*n[1]+r[2]*n[2];return{x:(r[0]*s[0]+r[2]*s[2])/(l*o*e),y:(r[0]*a[0]+r[1]*a[1]+r[2]*a[2])/(l*o),z:l}}function Cm(i,t,e,n){let{F:s,R:a,U:r}=i.b||(i.b=Rm(i)),o=ad(i.f*rd/360);return[0,1,2].map(l=>s[l]+a[l]*t*o*n+r[l]*e*o)}var od=(i,t,e,n,s=0)=>{let a=Cm(i,t,e,n);if(a[1]>-1e-4)return null;let r=(s-i.p[1])/a[1];return{x:i.p[0]+a[0]*r,z:i.p[2]+a[2]*r}},Pm=(i,t,e,n)=>{let s=Cm(i,t,e,n);if(Math.abs(s[2])<1e-4)return null;let a=(-52.5-i.p[2])/s[2];return a<0?null:{x:i.p[0]+s[0]*a,y:i.p[1]+s[1]*a}};function sd(i,t,e,n,s,a,r){let o=[i.x-t*n,s,i.z-e*n],l=Math.atan2(s-i.y,n),c=l-Math.atan(r*ad(a*rd/360));return{p:o,a:[o[0]+t*10*Math.cos(c),s-10*Math.sin(c),o[2]+e*10*Math.cos(c)],f:a}}function Im(i,t){let e=t<1,n=i.b,s=i.parada||i.tipoCam,a={x:n.x,y:.2,z:n.z},r=-a.x,o=-52.5-a.z;s==="escanteio"&&(r=-2*Math.sign(a.x)-a.x,o=-52.5+7-a.z);let l=Math.hypot(r,o)||1,c=r/l,u=o/l,f=e?60:38;if(s==="penalti")return sd(a,c,u,8.4,e?2.7:2.3,e?48:36,e?.5:.62);if(s==="escanteio")return sd(a,c,u,e?9.5:8.5,e?9:5.2,e?50:34,e?.72:.7);let d=[{x:-3.66,y:0,z:-52.5},{x:3.66,y:0,z:-52.5},{x:0,y:2.5,z:-52.5}],h=i.J.filter(x=>x.eq===0&&x.id!==i.dono&&Math.hypot(x.x-a.x,x.z-a.z)<36&&(x.x-a.x)*c+(x.z-a.z)*u>-3).map(x=>{let b=x.rota?.[0];return{x:x.x+(b?$(b.x-x.x,-2,2):0)*.5,y:1,z:x.z-(b?1:0)}}),p=e?.88:.84,v=e?.62:.64,m=e?.63:.62,g=e?8:7.5,_=e?s==="falta"?13:23:16,S=i.tipo==="cara"?.062:l<20?.01:.002,M=null,T=-1e9,y=i.camW||0;for(let x=-5;x<=5;x++){let b=x*(e?.1:.07),R=c*Math.cos(b)-u*Math.sin(b),A=c*Math.sin(b)+u*Math.cos(b);for(let C=g;C<=_;C+=1.4)for(let D of e?[.55,.72,.9]:[.38,.5]){let P=D*C+(e?1.4:.9),N=sd(a,R,A,C,P,f,m),U=0,L=0,F=0;for(let H of d){let G=os(N,H,t);F=G.y,G.z>1&&Math.abs(G.x)<p+.08&&G.y<v+.1&&U++}for(let H of h){let G=os(N,H,t);G.z>1&&Math.abs(G.x)<p&&G.y<v+.05&&G.y>-.86&&L++}let O=U*1.5+L-C*S-Math.abs(b)*.7-Math.abs(b-y)*.5-Math.abs(F-(e?.4:.46))*1.3-D*.35;O>T&&(T=O,M=N,M.w=b)}}return i.camW=M.w,M}function Lm(i,t,e,n=4){if(!i.p)return i.p=[...t.p],i.a=[...t.a],i.f=t.f,i.b=null,i;let s=1-Math.exp(-e*n);for(let a=0;a<3;a++)i.p[a]+=(t.p[a]-i.p[a])*s,i.a[a]+=(t.a[a]-i.a[a])*s;return i.f+=(t.f-i.f)*s,i.b=null,i}var ls=k,po=new ls,Dm=new ls,$y=new ls(0,1,0),Gc=class i{static async criar(t,e,n,s=()=>{}){let a=new i;Object.assign(a,{R:t,I:e,o:n}),a.s=new Kn,a.cam=new dn(50,1,.1,500),a.c={},a.J=[],a.pool=new Map,a.hist=[],a.modo="jogo",a.t=0,zc.on=n.q>1?1:0,a.ceu=await Tm(t,n.hora),s(.15);let r=a.ceu.C;a.s.add(a.ceu.malha),a.s.environment=a.ceu.env,a.s.environmentIntensity=r.env,a.s.fog=new Cr(r.neb,r.nebD),t.toneMappingExposure=r.exp;let o=a.sol=new bs(r.corSol,r.int);o.castShadow=!0;let l=[1024,1536,2048][n.q];return o.shadow.mapSize.set(l,l),Object.assign(o.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:130}),o.shadow.bias=-5e-4,o.shadow.normalBias=.035,a.s.add(o,o.target,new Js(r.amb,r.chao,r.ambI)),a.est=await kc.criar({q:n.q,porte:n.porte,casa:n.casa,fora:n.fora,comp:n.comp,hora:n.hora,chuva:n.chuva,lotacao:n.lotacao??.9,lado:-1}),a.s.add(a.est.g),s(.4),a.bola=wm(n.q),a.s.add(a.bola.g,a.bola.ra),a.marcas(),a.kits(),a}kits(){let{casa:t,fora:e}=this.o,n=(o,l)=>Math.abs(oe(o)-oe(l))+(o===l?0:.05),s=(o,l)=>{let c=d=>[1,3,5].map(h=>parseInt(d.slice(h,h+2),16)),u=c(o),f=c(l);return Math.hypot(u[0]-f[0],u[1]-f[1],u[2]-f[2])},a=e;if(s(t.c[0],e.c[0])<120){let o=[{...e,d:"liso",c:[e.c[1],e.c[0],e.c[0]],k:e.c[1],m:e.c[1],esc:e},{...e,d:"liso",c:["#f4f5f7",e.c[0],e.c[0]],k:"#f4f5f7",m:"#f4f5f7",esc:e},{...e,d:"liso",c:["#17191f",e.c[0]==="#17191f"?"#d7dbe2":e.c[0],"#ffffff"],k:"#17191f",m:"#17191f",esc:e}];a=o.find(l=>s(l.c[0],t.c[0])>150)||o[1]}this.kit=[t,a];let r=[ed(t,0),ed(a,1)];this.kitG=r}async jogador(t,e,n,s){let a=e===0?this.o.meu:1-this.o.meu,r=(t.id??t.nome)+"|"+a+"|"+(n?1:0),o=this.pool.get(r);if(o)return o;let l=this.o.q,c=await Ka.criar({dna:t.dna||Ya(t.sem??cn(t.nome||"x"),{pais:t.pais,alt:t.alt,idade:t.idade}),idade:t.idade||25,kit:n?this.kitG[a]:this.kit[a],num:t.num??"",nome:t.camisa||t.nome||"",goleiro:n,capitao:t.cap,chuteira:t.chut??cn(t.nome||"a")%8,niveis:t.heroi?l?[0,1]:[1,2]:l>1?[0,1]:[1,2],tamPele:t.heroi&&l?1024:512,tamKit:l>1||t.heroi?1024:512,sombra:!0,recebe:l>1,expr:t.heroi||l>1});return o={j:c,a:new Ja(c),id:r},this.pool.set(r,o),o}marcas(){let t=new Gr(.52,.62,40);t.rotateX(-Math.PI/2),this.mk=new Nn(t,new vn({color:"#ffffff",transparent:!0,opacity:.55,depthWrite:!1}),12),this.mk.renderOrder=2,this.mk.frustumCulled=!1,this.mk.count=0,this.s.add(this.mk);let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.strokeStyle="#d7ff3e",n.lineWidth=9,n.setLineDash([26,16]),n.beginPath(),n.arc(64,64,48,0,7),n.stroke(),n.setLineDash([]),n.globalAlpha=.3,n.fillStyle="#d7ff3e",n.beginPath(),n.arc(64,64,40,0,7),n.fill();let s=new xn(e);this.mh=new Bt(new Fe(1.9,1.9),new vn({map:s,transparent:!0,depthWrite:!1})),this.mh.rotation.x=-Math.PI/2,this.mh.position.y=.022,this.mh.renderOrder=2,this.s.add(this.mh);let a=new Bt(new Br(.1,.17,4),new vn({color:"#d7ff3e"}));a.rotation.x=Math.PI,this.seta=a,this.s.add(a)}async montar(t,e=()=>{}){this.S=t;for(let s of this.J)this.s.remove(s.j.grupo);this.J=[];let n=0;for(let s of t.J){let a=await this.jogador(s.ref,s.eq,s.gk);a.s=s,a.a.gy=null,this.J.push(a),this.s.add(a.j.grupo),e(++n/t.J.length),n%2===0&&await new Promise(r=>setTimeout(r))}this.hist.length=0,this.modo="jogo",this.c={},this.tq=0,this.bola.limpar(),this.foto(t);for(let s=0;s<30;s++)this.anima(1/60,this.hist[0]);this.camera(t,0,1)}foto(t){let e=t.b,n={t:t.t,b:[e.x,e.y,e.z,e.vx,e.vy,e.vz,e.wy||0,e.y<=.115?1:0],j:t.J.map(s=>({x:s.x,y:s.y||0,z:s.z,yaw:s.yaw,vx:s.vx,vz:s.vz,voo:s.voo?1:0,ac:s.ac?{...s.ac}:null})),dono:t.dono,con:t.est==="conduz",preso:t.preso};return this.hist.push(n),this.hist.length>900&&this.hist.shift(),n}acao(t,e,n,s){let a=e.ac,r=this.S;if(this.festaT!=null&&!t.s.gk&&t.s.eq===0){let u=this.festa(t);if(u)return u}if(!a)return t.B=null,this.reage(t,e,n,s);let o=u=>im().c[u].tc||0,l=a.pe<0?1:0,c=()=>{if(a.t<=a.wu+.001){let u=Math.max(0,a.wu-a.t);t.B={x:n.b[0]+n.b[3]*u,z:n.b[2]+n.b[5]*u}}return t.B};switch(a.n){case"passe":{let u=a.alta?"lanca":"passe";return{clipe:u,t:Math.max(0,a.t),de:o(u)-a.wu,esp:l,ent:.1,anc:c(),pe:l,wu:a.wu}}case"chute":{let u=(a.f??.5)>.46?"chute":"chapa";return{clipe:u,t:Math.max(0,a.t),de:o(u)-a.wu,esp:l,ent:.1,anc:c(),pe:l,wu:a.wu}}case"voleio":return{clipe:"voleio",t:Math.max(0,a.t),de:o("voleio")-a.wu,esp:l,ent:.08,anc:c(),contato:a.wu,pe:l,wu:a.wu};case"cabeca":{let u=a.salta>.06?"cabeca":"cabecaPe";return{clipe:u,t:Math.max(0,a.t),de:o(u)-(a.wu||.2),ent:.08,semAlt:a.salta>.06?1:0}}case"domina":return{clipe:"domina",t:a.t,de:.05,ent:.07,esp:t.s.ref?.pe==="E"?1:0};case"peito":return{clipe:"peito",t:a.t,de:.06,ent:.07};case"carrinho":return{clipe:"carrinho",t:a.t,ent:.1,esp:t.s.id%2,sai:.22};case"bote":return{clipe:"bote",t:a.t,ent:.1,esp:t.s.id%2};case"tropeca":return{clipe:"tropeca",t:a.t,ent:.12};case"cai":return{clipe:"cai",t:a.t,ent:.1,fica:1};case"salta":return{clipe:"salta",t:Math.max(0,a.t),de:.06,ent:.05,semAlt:1};case"mergulho":{let u=a.py>1.2?"mergulhoA":"mergulhoB";return{clipe:u,t:a.t,de:o(u)-a.T,ent:.06,esp:a.lado>0?1:0,fica:1,maos:.12}}case"firme":return{clipe:"firme",t:a.t,de:o("firme")-a.T,ent:.06,fica:1,maos:.35};case"encaixa":return{clipe:"segura",t:a.t,ent:.18,fica:1,maos:.35}}return null}reage(t,e,n,s){let a=this.S,r=t.s;if(r.gk)return n.preso===s?{clipe:"segura",t:n.t,ent:.2,fica:1,maos:.35}:null;let o=a.res;if(o&&o.r!=="gol"){if(r.eq!==0||a.tFim<.35||!a.chute&&!["fora","defesa","trave","goleiro"].includes(o.r))return null;let l=a.tFim-.35-r.id%3*.12;return l<0?null:a.ult===r||a.chute?.j===r.id?{clipe:"maos",t:l,ent:.35,cima:Math.hypot(e.vx,e.vz)>.8?1:0,fica:1}:r.id%2?{clipe:"lamenta2",t:l,ent:.4,cima:1}:null}return r.eq===0&&s!==n.dono&&!o&&(a.est==="decide"||a.est==="conduz")&&!a.parada&&!a.impedido(r)&&(r.pediu||(r.id*7+a.toques.length*3)%5<2)?{clipe:"pede",t:this.t,ent:.3,sai:.35,cima:1,esp:r.x>a.b.x?0:1}:null}festa(t){let e=this.festaT-t.s.id*.05,n=this.S;if(e<.35)return null;let s=n.res?.autor===t.s.id,a=this.festaTipo;return s?a===0?e<1.7?{clipe:"aviao",t:e-.35,ent:.3,cima:1}:{clipe:"ajoelha",t:e-1.7,ent:.1,fica:1}:a===1?e<1.5?{clipe:"vibra1",t:e-.35,ent:.3,cima:1}:e<4?{clipe:"mortal",t:e-1.5,ent:.12}:{clipe:"punho",t:e-4,ent:.2}:a===2?{clipe:"aviao",t:e-.35,ent:.3,cima:1}:a===4?e<1.6?{clipe:"aviao",t:e-.35,ent:.3,cima:1}:{clipe:"ceu",t:e-1.6,ent:.35}:e<1.3?{clipe:"vibra1",t:e-.35,ent:.25,cima:1}:{clipe:"punho",t:e-1.3,ent:.2}:{clipe:["vibra","vibra1","palmas","punho"][(t.s.id+a)%4],t:e-.35,ent:.3,cima:Math.hypot(t.s.vx,t.s.vz)>.8?1:0,sai:.3}}anima(t,e){let n=e.b,s=Dm.set(n[0],n[1],n[2]).clone();if(this.J.forEach((l,c)=>{let u=e.j[c],f=l.s,d=u.y,h=this.acao(l,u,e,c),p=u.ac,v=u.x,m=u.vx,g=u.vz;if(p&&p.n==="mergulho"){let S=$(p.py-.42,0,1.55),M=p.t/p.T;d=M<1?S*Math.sin(Math.PI/2*M):Math.max(0,S-4.9*(p.t-p.T)**2)}else p&&p.n==="firme"&&p.py>2.05&&(d=.45*Math.sin($(p.t/p.T/2)*Math.PI));if(l.a.passo(t,{x:v,y:d,z:u.z,yaw:u.yaw,vx:m,vz:g,acao:h,base:f.barreira&&(this.S.parada==="falta"||this.S.solta&&this.S.tV<.25)?"barreira":null,olha:f.eq===0&&this.festaT!=null?null:s,gol:f.gk,tenso:f.gk&&!this.festaT?1:f.eq===1&&Math.hypot(m,g)<1.5?.8:0,cond:e.dono===c&&e.con?1:0,sorri:this.festaT!=null&&f.eq===0?1:0,espanto:this.festaT!=null&&f.eq===1?.4:0,forca:p&&(p.n==="chute"||p.n==="mergulho")?1:0}),h?.contato!=null&&n[1]>.3){let S=Math.exp(-(((p.t-h.contato)/.055)**2));if(S>.05&&Math.hypot(n[0]-u.x,n[2]-u.z)<1.35){let M=h.pe?"E":"D";po.set(n[0]-Math.sin(u.yaw)*.12,Math.max(.1,n[1]),n[2]-Math.cos(u.yaw)*.12),l.a.alcanca("coxa"+M,"canela"+M,"pe"+M,po,S*.8,new ls(Math.sin(u.yaw),.2,Math.cos(u.yaw)))}}if(p&&(p.n==="mergulho"||p.n==="firme")){let S=$(p.t/(p.T*.7))*(p.t<p.T+.35||e.preso===c?1:Math.max(0,1-(p.t-p.T-.35)*3)),M=Math.hypot(n[0]-p.px,n[1]-p.py,n[2]-p.pz)<1.1&&Math.abs(p.t-p.T)<.25||e.preso===c,T=M?n[0]:p.px,y=Math.max(.12,M?n[1]:p.py),x=M?n[2]:p.pz+.25;for(let b of["E","D"])l.a.alcanca("braco"+b,"antebraco"+b,"mao"+b,po.set(T+(b==="E"?.1:-.1)*(p.n==="firme"?1:.4),y+(p.n==="firme"?0:b==="E"?.06:-.06),x+.1),S,new ls(b==="E"?.6:-.6,-.5,.1))}let _=this.cam.position.distanceTo(l.j.grupo.position);l.j.nivel(_<(this.o.q>1?11:7)?0:1)}),e.preso!=null){let l=this.J[e.preso],c=l.a.osso("maoE"),u=l.a.osso("maoD",po);c.add(u).multiplyScalar(.5),this.bp??=new ls(n[0],n[1],n[2]),this.bp.lerp(c,Math.min(1,t*16)),this.bola.passo(t,this.bp,{x:0,y:0,z:0},this.cam.position,0);return}this.bp=null;let a=Math.hypot(n[3],n[4],n[5]),r=.11,o=n[7]?{x:n[5]/r,y:0,z:-n[3]/r}:{x:n[5]/r*.35,y:n[6]*.5,z:-n[3]/r*.35};this.bola.passo(t,{x:n[0],y:n[1],z:n[2]},o,this.cam.position,$((a-13)/14)*.55)}camera(t,e,n){let s=this.asp;this.cq=(this.cq||0)-1;let a=t.est==="decide"||!!t.parada,r=t.dono+(t.cheg?"c":"d"),o=this.lb||[99,99],l=t.chute&&t.est==="bola"||t.res;(n||!l&&(a?r!==this.ck||Math.hypot(t.b.x-o[0],t.b.z-o[1])>2.6||this.asp!==this.cas:this.cq<=0))&&(this.cq=8,this.ck=a?r:null,this.lb=[t.b.x,t.b.z],this.cas=s,this.ca=Im(t,s));let c=this.ca,u=2.6;if(t.chute&&t.est==="bola"||t.res){let p=t.b,v=$((t.t-(t.chute?.t0??t.t))/.9),m=[...c.p],g=t.res?.r==="gol"?1:v;c={p:[ut(m[0],p.x*.6,g*.3),ut(m[1],2.6,g*.42),ut(m[2],Math.max(p.z,-52.5)+13,g*.42)],a:[ut(c.a[0],p.x*.7,.5*g),ut(c.a[1],1.1,.7*g),ut(c.a[2],-52.5,.7*g)],f:ut(c.f,c.f*.84,g)},u=2.2}n&&(this.c={}),(!this.fixa||n)&&Lm(this.c,c,e||1,t.est==="decide"?3.4:u),this.treme>0&&(this.treme=Math.max(0,this.treme-e*2.2));let f=this.c,d=this.cam,h=(this.treme||0)*.09;d.fov=f.f,d.aspect=s,d.position.set(f.p[0]+Math.sin(this.t*61)*h,f.p[1]+Math.sin(this.t*73)*h,f.p[2]),d.up.copy($y),d.lookAt(f.a[0],f.a[1],f.a[2]),d.updateProjectionMatrix(),d.updateMatrixWorld(),this.I.foco=0}fecha(t,e,n,s,a,r,o=5,l=.9){let c=this.cam,u=po.set(t.x+Math.sin(s)*e,n,t.z+Math.cos(s)*e);(o>=99||!this.fx)&&(this.fx={p:u.clone(),a:t.clone(),f:a});let f=1-Math.exp(-r*o);this.fx.p.lerp(u,f),this.fx.a.lerp(t,f),this.fx.f+=(a-this.fx.f)*f,c.position.copy(this.fx.p),c.position.y=Math.max(.25,c.position.y),c.fov=this.fx.f*(this.asp<1?1.25:1),c.aspect=this.asp,c.lookAt(this.fx.a),c.updateProjectionMatrix(),c.updateMatrixWorld(),this.I.foco=this.o.q?l:0,this.I.dist=c.position.distanceTo(this.fx.a)}luz(t,e){let n=Math.max(14,this.modo==="jogo"?22:14),s=this.sol.shadow.camera;this.ls!==n&&(this.ls=n,s.left=s.bottom=-n,s.right=s.top=n,s.updateProjectionMatrix());let a=.25,r=Math.round(t/a)*a,o=Math.round(e/a)*a;this.sol.target.position.set(r,0,o),this.sol.position.set(r,0,o).addScaledVector(this.ceu.sol,62)}marcadores(t,e){let n=new Xt,s=0;if(e)for(let o of t.J)o.eq||o.id===t.dono||o.voo||(n.makeTranslation(o.x,.02,o.z),this.mk.setMatrixAt(s,n),this.mk.setColorAt(s,qy.set(t.impedido(o)?"#ff7a4d":o.heroi?"#d7ff3e":"#ffffff")),s++);this.mk.count=s,this.mk.instanceMatrix.needsUpdate=!0,this.mk.instanceColor&&(this.mk.instanceColor.needsUpdate=!0);let a=t.dono!=null?t.J[t.dono]:null;this.mh.visible=!!(e&&a),a&&(this.mh.position.set(a.x,.022,a.z),this.mh.rotation.z=this.t*.8);let r=t.heroi;this.seta.visible=!!(e&&r),r&&(this.seta.position.set(r.x,2.12+Math.sin(this.t*4)*.05+(r.y||0),r.z),this.seta.rotation.y=this.t*2)}quadro(t,e,n,s){if(this.t+=t,Cs.value.x=this.t,n){e.passo(t);let a=this.foto(e);e.res?.r==="gol"?this.festaT=(this.festaT??0)+e.dtS:this.festaT=null,this.anima(Math.max(e.dtS,1e-4),a)}this.marcadores(e,s),this.luz(ut(e.b.x,this.c.a?.[0]??0,.3),e.b.z-8),this.modo==="jogo"&&this.camera(e,t),this.est.tique(t,this.cam.position.y<5?{x:this.cam.position.x+this.cam.matrixWorld.elements[8]*-3,z:this.cam.position.z-this.cam.matrixWorld.elements[10]*3}:{x:e.b.x,z:e.b.z,perto:!1}),ho.value=.22,this.desenha(t)}iniciaReplay(t=3.4){let e=this.hist;if(e.length<20)return!1;let n=e.length-1,s=this.S,a=this.tGol??e[n].t;for(;n>0&&e[n].t>a+.55;)n--;let r=n;for(;r>0&&e[r].t>a-t;)r--;this.rp={i0:r,i1:n,t:e[r].t,ang:0,i:r},this.modo="replay",this.festaT=null,this.fx=null;for(let o of this.J)o.a.gy=null,o.a.pvx=null;return this.bola.limpar(),!0}replay(t,e=.55){let n=this.rp,s=this.hist;this.t+=t,Cs.value.x=this.t;let a=this.S,r=this.tGol??s[n.i1].t,o=t*(Math.abs(n.t-r)<.35?e*.5:e);for(n.t+=o;n.i<n.i1&&s[n.i+1].t<n.t;)n.i++;let l=s[n.i],c=s[Math.min(n.i+1,n.i1)],u=$((n.t-l.t)/Math.max(1e-4,c.t-l.t)),f=(m,g)=>m+(g-m)*u,d={...l,b:l.b.map((m,g)=>g>5?m:f(m,c.b[g])),j:l.j.map((m,g)=>{let _=c.j[g];return{...m,x:f(m.x,_.x),y:f(m.y,_.y),z:f(m.z,_.z),yaw:m.yaw,ac:m.ac?{...m.ac,t:m.ac.t+(n.t-l.t)}:null}})};this.anima(o,d);let h=Dm.set(d.b[0],d.b[1],d.b[2]).clone(),p=a.res?.autor!=null?d.j[a.res.autor]:null,v=n.t>(this.tChute??r)+.1;if(n.cam===1){let m=new ls(ut(h.x,0,.3),Math.max(.9,h.y*.8),h.z);this.fecha(m,Math.max(6,(h.z- -52.5)*.35+7),2.1,Math.PI+.35*Math.sign(h.x||1),30,t,v?7:4,.6),this.cam.position.z<-52.5-5.2&&(this.cam.position.z=-52.5-5.2),this.cam.lookAt(this.fx.a),this.cam.updateMatrixWorld()}else{let m=p&&!v?new ls(p.x,.95,p.z):h,g=Math.sign((p?.x??h.x)||1),_=v?8:3.5;if(v){let S=Math.max(.001,c.t-l.t),M=o/Math.max(t,.001)/_;m.x+=(c.b[0]-l.b[0])/S*M,m.y=Math.max(.7,m.y),m.z+=(c.b[2]-l.b[2])/S*M}this.fecha(m,v?7.8:5.2,v?1.7:1.05,g*1.15+.35,v?33:28,t,_,v?.6:.85)}return this.marcadores(a,!1),this.luz(h.x,h.z),this.est.tique(t,this.cam.position),this.desenha(t),n.t>=s[n.i1].t}comemora(t,e){let n=e.J[e.res.autor??0],s=this.festaT||0;this.t+=t,Cs.value.x=this.t,e.passo(t),this.festaT=(this.festaT??0)+e.dtS,this.festaTipo===0&&s>1.7&&(n.tv=Math.max(0,5-(s-1.7)*6)),this.festaTipo===1&&s>1.35&&(n.tv=0),this.festaTipo===3&&s>1.2&&(n.tv=0),this.festaTipo===4&&s>1.5&&(n.tv=0),this.anima(e.dtS,this.foto(e));let a=new ls(n.x,(this.festaTipo===0&&s>1.8?.75:1.15)+(n.y||0),n.z);a.x+=n.vx*.1,a.z+=n.vz*.1,this.yf=this.fx?this.yf+((n.yaw-this.yf+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,t*2.2):n.yaw,this.fecha(a,3.9+Math.sin(s*.5)*.4,1.35,this.yf+.45+s*.1,30,t,this.fx?10:99,.95),this.marcadores(e,!1),this.luz(n.x,n.z),this.est.tique(t,this.cam.position),this.desenha(t)}desenha(t){this.I.desenhar(this.s,this.cam,t)}tamanho(t,e){this.asp=t/e}esvazia(){for(let t of this.pool.values())this.s.remove(t.j.grupo),t.j.descartar();this.pool.clear(),this.J=[]}descartar(){this.esvazia(),this.est.descartar(),this.ceu.descartar()}},qy=new Ut;var Jt=Math.hypot,_n=Math.PI,Xy=16.5,Nm=34,Um=(i,t,e,n,s,a)=>{let r=s-e,o=a-n,l=r*r+o*o||1e-6,c=$(((i-e)*r+(t-n)*o)/l);return[Jt(i-e-r*c,t-n-o*c),c]},Jy={passe:.24,chute:.27,cabeca:.24,voleio:.24},Yy=1,Vc=class{constructor(t){this.o=t,this.r=he(t.semente>>>0||1),this.t=0,this.ev=[],this.est="decide",this.esc=.1,this.J=[],this.b=Am(),this.toques=[],this.res=null,this.dribles=0,this.mult=1,this.nd=$(t.forca??.5),this.df=t.dif??1,this.tFim=0,this.falta=0,this.preso=null,Ky(this,t.tipo),this.focoMax=this.calcFoco(),this.foco=this.focoMax,this.quem=this.dono;for(let e=0;e<8;e++)this.pensa(0,!0);for(let e of this.J)e.yaw=e.eq?Math.atan2(this.b.x-e.x,this.b.z-e.z):Math.atan2(-e.x*.4,-52.5-e.z);if(this.dono!=null){let e=this.J[this.dono];e.yaw=Math.atan2(-e.x*.6,-52.5-e.z),this.parada||this.prende(e,1)}this.grava0=!0}calcFoco(){let t=this.heroi,e=t?t.at.fol:60;return this.parada?99:ut(5.2,9.5,$((e-40)/55))*[1.5,1,.8,.62][this.df]}e(t,e){this.ev.push({t,...e})}add(t,e,n,s={}){let a=t===0?this.o.ataque[s.i??this.J.filter(l=>l.eq===0).length]:s.gk?this.o.goleiro:this.o.defesa[this.J.filter(l=>l.eq===1&&!l.gk).length%this.o.defesa.length],r=a?.at||{},o={id:this.J.length,eq:t,x:e,z:n,y:0,vx:s.vx||0,vz:s.vz||0,yaw:0,gk:!!s.gk,ref:a,nome:a?.nome||"",heroi:!!a?.heroi,at:{vel:60,fin:60,pas:60,dri:60,cur:60,frz:60,cab:60,fol:60,frc:60,des:60,gol:60,...r},rota:s.rota||null,tx:e,tz:n,tv:0,tp:0,ac:null,tonto:0,reac:0,alt:a?.alt||180};return o.vmax=ut(6.7,8.9,$((o.at.vel-40)/58)),o.heroi&&(this.heroi=o),this.J.push(o),o}get port(){return this.dono!=null?this.J[this.dono]:null}linha(){let t=this.J.filter(e=>e.eq===1&&!e.fora).map(e=>e.z).sort((e,n)=>e-n);return Math.min(t[1]??-52.5,this.b.z,0)}impedido(t){return t.z<this.linha()-.5&&!this.semImp}prende(t,e=1){let s=t.ref?.pe==="E"?.12:-.12,a=t.x+Math.sin(t.yaw)*.42+Math.cos(t.yaw)*s,r=t.z+Math.cos(t.yaw)*.42-Math.sin(t.yaw)*s,o=this.b;o.x=ut(o.x,a,e),o.z=ut(o.z,r,e),o.y=ut(o.y,.11,e),o.vx=t.vx,o.vz=t.vz,o.vy=0,o.s=0,o.rede=0,o.bt=0}podeAgir(){return!this.res&&(this.est==="decide"||this.est==="conduz")&&!this.cmd}chutar(t){return this.podeAgir()?(this.cmd={k:"chute",...t},this.arma(),!0):!1}passar(t){return this.podeAgir()?(this.cmd={k:"passe",...t},this.arma(),!0):!1}conduzir(t){if(!this.podeAgir()||this.parada||this.cheg)return!1;let e=this.port;return this.cam=t.map(n=>({x:n.x,z:n.z})),this.camI=0,this.est="conduz",this.dribles++,this.tCon=0,this.e("conduz",{j:e.id}),!0}pedir(t){let e=this.J[t];if(!e||e.eq||t===this.dono||this.parada==="penalti")return!1;let n=this.linha();return e.rota=[{x:$(e.x*.72+(e.x>0?1.5:-1.5),-26,26),z:Math.max(-52.5+5.5,Math.min(e.z,n)-9)}],e.pediu=1,this.e("pedido",{j:t}),!0}arma(){let t=this.port,e=this.cmd;if(this.cheg){e.primeira=!0;return}let n=!1;if(e.n=e.k==="chute"?"chute":"passe",e.wu=this.parada?Yy:Jy[e.n],e.t=0,this.est="gesto",!this.parada){let s=this.alvoDe(e);e.yaw=Math.atan2(s.x-t.x,s.z-t.z)}this.gesto(t,e,e.wu)}alvoDe(t){return t.k==="chute"?{x:t.x,z:-52.5}:{x:t.x,z:t.z}}gesto(t,e,n){let s=this.alvoDe(e),a=Math.atan2(s.x-t.x,s.z-t.z),r=t.ref?.pe==="E"?-1:1;if(t.ref?.pe==="A"&&(r=e.curva>0?-1:1),t.ac={n:e.n,t:0,wu:n,pe:r,f:e.forca??.5,alta:e.alta,yaw:a,dur:n+.62},this.parada){let o=this.b,l=Math.atan2(s.x-o.x,s.z-o.z),c=r<0?.12:-.12;t.ac.yaw=l,t.ac.corre={x0:t.x,z0:t.z,x1:o.x-Math.sin(l)*.42-Math.cos(l)*c,z1:o.z-Math.cos(l)*.42+Math.sin(l)*c}}}escala(){if(this.res)return this.res.r==="gol",1;switch(this.est){case"decide":return this.parada?.35:this.cheg?.115:this.foco>0?.075:$(-this.foco*.55,.075,.62);case"conduz":return .66;case"gesto":return .85;default:return 1}}passo(t){if(this.pausa)return 0;let e=this.escala();this.esc+=(e-this.esc)*Math.min(1,t*(e<this.esc?11:16)),this.est==="decide"&&!this.parada&&!this.res&&(this.foco-=t);let n=t*this.esc*this.mult;this.dtS=n;let s=Math.max(1,Math.ceil(Math.max(n*75,rs(this.b)*n/.085)));for(let a=0;a<s;a++)this.tique(n/s);return n}tique(t){this.t+=t;let e=this.b,n=this.port;this.res&&(this.tFim+=t),this.tP=(this.tP??0)-t,this.tP<=0&&(this.tP=.09,this.pensa(.09));for(let s of this.J)this.move(s,t);if(this.est==="gesto"){let s=this.cmd;s.t+=t;let a=this.J[this.quemBate??this.dono];this.parada||this.prende(a,Math.min(1,t*18)),s.t>=s.wu&&this.bate(a,s)}else if(n&&!this.cheg&&(this.est==="decide"||this.est==="conduz")){if(!this.parada){if(this.est==="conduz"){let s=Jt(n.vx,n.vz),a=.55+.32*Math.abs(Math.sin(this.t*7)),r=n.x+Math.sin(n.yaw)*a,o=n.z+Math.cos(n.yaw)*a;e.x+=(r-e.x)*Math.min(1,t*14),e.z+=(o-e.z)*Math.min(1,t*14),e.y=.11,e.vx=n.vx,e.vz=n.vz,e.vy=0}else this.prende(n,Math.min(1,t*12));this.disputa(n,t)}}else this.voa(t);this.t>40&&!this.res&&this.fim("tempo")}voa(t){let e=this.b,n=e.z,s=Za(e,t);s&&this.e("quica",{f:s,x:e.x,z:e.z});let a=Em(e,n);a==="trave"&&(this.e("trave",{x:e.x,y:e.y,z:e.z,f:rs(e)}),this.tocouTrave=!0,this.chute&&(this.chute.trave=!0),this.prev=null),a==="rede"&&this.e("rede",{x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,gol:e.rede===1}),a==="gol"&&!this.res&&this.gol(),!this.res&&(this.tV=(this.tV||0)+t,this.goleiroToca(n),!this.res&&(this.contatos(t),!this.res&&(e.rede===-1||Math.abs(e.x)>Nm+.2||e.z<-52.5-.3?this.ult?.eq===1&&e.z<-52.5?this.fim("escanteio"):this.fim(this.chute?"fora":"saiu"):rs(e)<.25&&this.tV>1.2&&!this.J.some(r=>r.eq===0&&Jt(r.x-e.x,r.z-e.z)<6)&&this.fim("perdeu"))))}move(t,e){if(t.ac?(t.ac.t+=e,t.y=t.ac.n==="salta"?Math.max(0,1.75*(t.ac.t/.66)*(1-t.ac.t/.66)):t.ac.salta?Math.max(0,t.ac.salta*Math.sin($((t.ac.t-t.ac.wu+.3)/.62)*_n)):0,t.ac.t>t.ac.dur&&!t.ac.fica&&(t.ac=null)):t.y=0,t.tonto>0&&(t.tonto-=e),t.voo){let _=t.voo;_.t+=e;let S=$(_.t/_.T),M=S*(2-S);t.x=ut(_.x0,_.x1,M),t.z=ut(_.z0,_.z1,M),t.vx=t.vz=0;return}if(t.ac?.corre&&t.ac.t<=t.ac.wu){let _=t.ac.corre,S=$(t.ac.t/t.ac.wu),M=D=>D*D*(1.55-.55*D),T=ut(_.x0,_.x1,M(S)),y=ut(_.z0,_.z1,M(S));t.vx=(T-t.x)/Math.max(e,1e-4),t.vz=(y-t.z)/Math.max(e,1e-4),t.x=T,t.z=y;let x=Math.atan2(_.x1-_.x0,_.z1-_.z0),b=$((S-.45)/.4),R=(t.ac.yaw-x)%(2*_n);R>_n&&(R-=2*_n),R<-_n&&(R+=2*_n);let C=(x+R*b*b*(3-2*b)-t.yaw)%(2*_n);C>_n&&(C-=2*_n),C<-_n&&(C+=2*_n),t.yaw+=$(C,-12*e,12*e);return}let n=t.tx,s=t.tz,a=t.tv,r=Jt(n-t.x,s-t.z),o=0,l=0;if(r>.12&&a>0&&t.tonto<=0){let _=Math.min(a,Math.sqrt(12.4*r)+.4);o=(n-t.x)/r*_,l=(s-t.z)/r*_}if(t.ac&&(t.ac.n==="passe"||t.ac.n==="chute"||t.ac.n==="voleio")&&!this.parada&&(o*=.35,l*=.35),t.ac&&t.ac.wu&&t.ac.t>t.ac.wu&&(t.ac.n==="chute"||t.ac.n==="passe")){let _=Math.exp(-e*2.6);o=t.vx*_,l=t.vz*_}let c=(t.tonto>0?5:t.gk?11:ut(6.5,9,$((t.at.vel-40)/58)))*e,u=o-t.vx,f=l-t.vz,d=Jt(u,f),h=d>c?c/d:1;t.vx+=u*h,t.vz+=f*h,t.x+=t.vx*e,t.z+=t.vz*e;for(let _ of this.J){if(_===t||_.voo)continue;let S=t.x-_.x,M=t.z-_.z,T=S*S+M*M;if(T<.36&&T>1e-5){let y=Math.sqrt(T),x=(.6-y)*.5;t.x+=S/y*x,t.z+=M/y*x}}let p=Jt(t.vx,t.vz),v=t.yaw;t.ac?.yaw!=null?v=t.ac.yaw:t.gk||t.eq===1&&p<3.2?v=Math.atan2(this.b.x-t.x,this.b.z-t.z):p>1.1?v=Math.atan2(t.vx,t.vz):t.id===this.dono?v=Math.atan2(-t.x*.7,-52.5-t.z):v=Math.atan2(this.b.x-t.x,this.b.z-t.z);let m=(v-t.yaw)%(2*_n);m>_n&&(m-=2*_n),m<-_n&&(m+=2*_n);let g=(t.ac?.yaw!=null?16:8.5)*e;t.yaw+=$(m,-g,g)}pensa(t,e){let n=this.b,s=this.linha();for(let a of this.J)a.tp-=t,!a.voo&&(a.gk?this.pGol(a):this.parada&&!this.solta?a.rota&&!e&&this.segue(a):a.eq===0&&this.pAtq(a,s));(!this.parada||this.solta)&&this.pDef()}segue(t){let e=t.rota[0];return e?(t.tx=e.x,t.tz=e.z,t.tv=e.v??t.vmax,Jt(e.x-t.x,e.z-t.z)<.9&&(t.rota.shift(),t.rota.length||(t.rota=null)),!0):(t.rota=null,!1)}pAtq(t,e){if(this.res){this.res.r!=="gol"&&(t.tv=1);return}let n=this.b;if(t.id===this.dono&&!this.cheg&&this.est!=="bola"){if(this.est==="conduz"){let l=this.cam[this.camI];if(l){t.tx=l.x,t.tz=l.z;let c=this.camI===this.cam.length-1;t.tv=t.vmax*(.8+.1*$((t.at.dri-40)/58)),Jt(l.x-t.x,l.z-t.z)<(c?.55:.9)&&this.camI++}(!this.cam[this.camI]||(this.tCon+=.09)>2.6)&&this.novaDecisao(.42)}else if(this.est==="gesto")t.tv=2;else{let l=-t.x*.35;t.tx=t.x+Math.sin(t.yaw)*4,t.tz=t.z+Math.cos(t.yaw)*4,t.tv=t.z<-52.5+9?.6:2.6,(t.tx<-32||t.tx>32)&&(t.tv=.5)}return}if(t.alvoB){let l=this.encontro(t,t.alvoB.alto?2.35:1.35,.04);l?(t.tx=l.x,t.tz=l.z,t.tv=Math.max(1.2,Math.min(t.vmax,Jt(l.x-t.x,l.z-t.z)/Math.max(.08,l.t-.06))),Jt(l.x-t.x,l.z-t.z)<.25&&(t.tv=.6)):(t.tx=n.x+n.vx*.3,t.tz=n.z+n.vz*.3,t.tv=t.vmax);return}if(t.rota&&(this.segue(t),t.rota)){!(this.est==="bola"&&!this.cheg&&this.passe?.para===t.id||this.est==="gesto"&&this.cmd?.para===t.id&&this.cmd.t>this.cmd.wu-.07)&&t.tz<e+.7&&!this.semImp&&(t.tz=e+.7,t.z<=e+2.2&&(t.tx=t.x+Math.sign(t.tx-t.x)*2,t.tv=Math.min(t.tv,4)));return}if(t.z<e-.1&&!this.semImp&&t.tz<e+.6&&(t.tz=e+1,t.tv=6),t.tp>0)return;t.tp=.35+.2*this.r();let s=this.J.filter(l=>l.eq===1&&!l.gk),a=this.J.filter(l=>l.eq===0&&l!==t),r=-1e9;for(let l=0;l<14;l++){let c=l?this.r()*2*_n:0,u=l?3+this.r()*11:0,f=$(t.x+Math.cos(c)*u,-30,30),d=$(t.z+Math.sin(c)*u-(l?2:0),-52.5+4.5,-52.5+48),h=Jt(f*.9,d- -52.5),p=-Math.abs(h-13)*.075-Math.max(0,Math.abs(f)-12)*.05,v=9;for(let g of s)v=Math.min(v,Jt(g.x-f,g.z-d));p+=Math.min(v,6)*.24;let m=5;for(let g of s)m=Math.min(m,Um(g.x,g.z,n.x,n.z,f,d)[0]);p+=Math.min(m,2.6)*.32;for(let g of a){let _=Jt(g.tx-f,g.tz-d);_<9&&(p-=(9-_)*.26)}d<e+.6&&!this.semImp&&(p-=3.4+(e-d)*.2),p-=u*.025;{let g=Jt(f-n.x,d-n.z);g<9&&(p-=(9-g)*.3)}{let g=-n.x,_=-52.5-n.z,S=f-n.x,M=d-n.z,T=Math.abs(Math.atan2(g*M-_*S,g*S+_*M));p-=Math.max(0,T-.34)*3}p>r&&(r=p,t.tx=f,t.tz=d)}let o=Jt(t.tx-t.x,t.tz-t.z);t.tv=o>5?t.vmax*.86:o>1.5?4.2:1.4}pDef(){let t=this.b,e=this.port,n=this.J.filter(h=>h.eq===1&&!h.gk&&h.tonto<=0),s=this.J.filter(h=>h.eq===0&&h.id!==this.dono),a=this.nd,r=ut(.8,1,a)*[.86,.95,1,1.05][this.df];if(this.res){for(let h of n)h.tv=1.2;return}if((this.est==="bola"||this.cheg)&&!this.chute){let h=[],p=0;for(let v of n){if(v.reac-=.09,v.reac>0){v.tv*=.9;continue}let m=this.encontro(v,v.salta?2.3:1.75,0,r);m&&p<2?(v.tx=m.x,v.tz=m.z,v.tv=v.vmax*r,p++,h.push(v),v.corta=1):v.corta=0}this.marca(n.filter(v=>!h.includes(v)&&v.reac<=0),s,r);return}if(this.chute&&this.est==="bola"){for(let h of n)h.tx=h.x+(t.x-h.x)*.2,h.tz=h.z,h.tv=2;return}if(!e)return;let o=null,l=1e9;for(let h of n){let p=h.z<e.z+1.5?0:3.5,v=Jt(h.x-e.x,h.z-e.z)+p-(h.press?1.2:0);v<l&&(l=v,o=h)}for(let h of n)h.press=h===o;if(o){o.reac-=.09;let h=Jt(o.x-t.x,o.z-t.z),p=this.est==="conduz"?0:.9,v=-t.x*.35,m=-52.5-t.z,g=Jt(v,m);o.reac>0||(h>3.2||this.foco<=0||this.est==="conduz"?(o.tx=t.x+(e.vx||0)*.22+v/g*p*.3,o.tz=t.z+(e.vz||0)*.22+m/g*p*.3,o.tv=o.vmax*r*(this.est==="conduz"?.94:.9)):(o.tx=t.x+v/g*1.5,o.tz=t.z+m/g*1.5,o.tv=3.4))}let c=n.filter(h=>h!==o),u=null;l=1e9;let f=ut(t.x,0,.28),d=ut(t.z,-52.5,.28);for(let h of c){let p=Jt(h.x-f,h.z-d);p<l&&(l=p,u=h)}u&&c.length>=s.length?(u.tx=f,u.tz=d,u.tv=5.2*r):u=null,this.marca(c.filter(h=>h!==u),s,r)}marca(t,e,n){let s=[...t],a=this.nd,r=[...e].sort((o,l)=>Jt(o.x,o.z- -52.5)-Jt(l.x,l.z- -52.5));for(let o of r){let l=-1,c=1e9;if(s.forEach((S,M)=>{let T=Jt(S.x-o.x,S.z-o.z)+(S.z>o.z+2?4:0);T<c&&(c=T,l=M)}),l<0)break;let u=s.splice(l,1)[0];if(u.reac>0){u.reac-=.09;continue}let f=-o.x,d=-52.5-o.z,h=Jt(f,d)||1,p=ut(3.1,1.6,a)*[1.25,1.08,.92,.8][this.df],v=this.b.x-o.x,m=this.b.z-o.z,g=Jt(v,m)||1;u.tx=o.x+f/h*p+v/g*.7,u.tz=o.z+d/h*p+m/g*.4;let _=Jt(u.tx-u.x,u.tz-u.z);u.tv=(_>4?u.vmax*.93:_>1.2?5:2)*n}for(let o of s)o.tx=ut(this.b.x,0,.5)+(o.id%2?4:-4),o.tz=ut(this.b.z,-52.5,.55),o.tv=4*n}previsao(){if(this.prev&&this.t-this.prevT<.05)return this.prev;let t={...this.b},e=[],n=t.z;for(let s=0;s<150;s++){e.push([t.x,t.y,t.z,s/50]);for(let a=0;a<2;a++)Za(t,.01);if(t.z<-52.5||Math.abs(t.x)>Nm)break}return this.prevT=this.t,this.prev=e}encontro(t,e,n,s=1){let a=this.previsao(),r=t.vmax*s,o=7.2;for(let l=0;l<a.length;l+=2){let[c,u,f,d]=a[l];if(u>e)continue;let h=c-t.x,p=f-t.z,v=Math.max(0,Jt(h,p)-.35),m=v>.01?$((t.vx*h+t.vz*p)/(v+.35),0,r):r,g=(r-m)/o,_=(m+r)/2*g;if((v<=_?(-m+Math.sqrt(m*m+2*o*v))/o:g+(v-_)/r)+n<=d)return{x:c,y:u,z:f,t:d}}return null}disputa(t,e){for(let n of this.J){if(n.eq!==1||n.tonto>0||n.gk)continue;let s=Jt(n.x-this.b.x,n.z-this.b.z);if(s>1.15||(n.tB=(n.tB??.12)-e,n.tB>0))continue;n.tB=.42;let a=this.est==="conduz";if(!a&&this.foco>0&&this.r()<.75)continue;let r=$((t.at.dri-n.at.des)/60,-.5,.5),o=(a?.46:.62)-r*.75+[-.14,0,.07,.13][this.df];if(a){let l=Jt(t.vx,t.vz)||1,c=Jt(n.vx,n.vz)||1,u=Math.abs(t.vx*n.vz-t.vz*n.vx)/(l*c);o-=u*.3*$(c/4),s>.8&&(o-=.12),n.z-t.z>.6&&(o-=.22)}if(n.ac={n:this.r()<.55&&a?"carrinho":"bote",t:0,dur:.95,yaw:Math.atan2(this.b.x-n.x,this.b.z-n.z)},this.r()<o){if(a&&this.r()<.2+(s>.8?.12:0)){this.falta=1;let u=Jt(t.x,t.z- -52.5),f=t.z<-52.5+Xy&&Math.abs(t.x)<20.16;t.ac={n:"cai",t:0,dur:2,fica:1},this.e("falta",{j:t.id,por:n.id,pen:f,x:t.x,z:t.z}),this.fim(f?"penalti":u<33?"falta":"faltaLonge",{x:t.x,z:t.z});return}t.tonto=.8,t.ac={n:"tropeca",t:0,dur:.8},this.e("desarme",{j:n.id,de:t.id}),this.dono=null;let c=this.b;c.vx=(this.r()-.5)*5,c.vz=2+this.r()*4,this.est="bola",this.ult=n,this.fim("desarme");return}n.tonto=1.15,n.vx*=.4,n.vz*=.4,a&&this.e("drible",{j:t.id,em:n.id}),this.pontosDrible=(this.pontosDrible||0)+1}}novaDecisao(t){this.est="decide",this.cheg=null,this.foco=Math.min(this.focoMax,Math.max(this.foco,0)+this.focoMax*t),this.e("decide",{j:this.dono})}bate(t,e){let n=this.b,s=this.r,a=e.n==="cabeca",r=e.n==="voleio",o=t.at,l=this.J.reduce((h,p)=>p.eq===1&&!p.gk?h+$(1-(Jt(p.x-t.x,p.z-t.z)-.6)/2.2):h,0),c=$(l*ut(.75,.18,$((o.frz-40)/58)),0,1.2),u=()=>(s()+s()+s()-1.5)*1.15;this.cmd=null;let f=this.parada;this.parada=null,this.solta=!0,this.cheg=null,this.dono=null,this.est="bola",this.tV=0,this.prev=null,this.ult=t,this.toques.push({j:t.id,k:e.k,x:n.x,z:n.z,n:e.n}),n.rede=0,n.bt=0;let d={x:n.x,y:Math.max(.11,n.y),z:n.z};for(let h of this.J)h.alvoB=null,h.barreira&&f==="falta"&&e.k==="chute"&&s()<.8&&(h.ac={n:"salta",t:-.04-.1*s(),dur:.66}),h.eq===1&&(h.reac=ut(.52,.28,this.nd)*[1.35,1.05,.88,.72][this.df]*(.8+.4*s()));if(e.k==="chute"){let h=$(e.forca??.5),p=Jt(d.x-e.x,d.z- -52.5),v=$((o.frc-40)/58),m=a?ut(11,17.5,$((o.cab-40)/58)):ut(19,ut(26,34,v),Math.pow(h,.8))*(r?.94:1);e.cav&&(m=ut(11,14,h));let g=$(p/m,.26,2.2),_=$(((a?o.cab:o.fin)-40)/58),S=ut(.021,.005,_)*(1+h*.55)*(1+c)*(a?1.5:r?1.35:e.primeira?1.15:1)*[.6,1,1.1,1.25][this.df]*(1+Math.max(0,(p-19)/13)**2),M=u()*S*p,T=u()*S*p*.72,y=ut(.055,.125,$((o.cur-40)/58))*p*(1-.45*h)*(a?.15:1),x=$(e.curva||0,-y,y),b={x:e.x+M,y:Math.max(.11+.01,e.y+T),z:-52.5};e.y>.4&&(b.y=Math.max(.2,b.y));let R=$(fo(x,g,p/g),-140,140),A=uo(d,b,g,R,!1);n.vx=A.x,n.vy=A.y,n.vz=A.z,n.s=R,d.y+A.y*.2<.11&&A.y<0&&(n.y=.11),n.wy=R;for(let C of this.J)C.imp=!1;this.chute={j:t.id,d:p,V:m,tf:g,t0:this.t,x:d.x,z:d.z,cab:a,vol:r,falta:f,prim:e.primeira,curva:x,alvo:{x:e.x,y:e.y},T:b},this.e("chute",{j:t.id,V:m,d:p,cab:a,vol:r,f:h,par:f}),this.preparaGol(g,f)}else{let h=Jt(d.x-e.x,d.z-e.z),p=$(e.forca??.5),v=e.alta||a,m=$((o.pas-40)/58),g=v?.62+h*ut(.034,.027,p):(.26+h*.05)*ut(1.12,.8,p),_=ut(.03,.006,m)*(1+c*.7)*(v?1.15:1)*(a?1.5:1)*[.5,1,1,1.1][this.df],S={x:e.x+u()*_*h,y:v?e.h??.35:.11,z:e.z+u()*_*h},M=ut(.09,.19,$((o.cur-40)/58))*h,T=$(e.curva||0,-M,M),y=$(fo(T,g,h/g),-120,120),x=uo(d,S,g,y,!v);n.vx=x.x,n.vy=x.y,n.vz=x.z,n.s=y,n.wy=y,this.chute=null,this.passe={j:t.id,para:e.para,t0:this.t,tf:g,d:h,alta:v,T:S};let b=this.linhaNoPasse=Math.min(this.J.filter(C=>C.eq===1).map(C=>C.z).sort((C,D)=>C-D)[1]??-52.5,d.z,0);for(let C of this.J)C.imp=C.eq===0&&C!==t&&C.z<b-.5&&!f&&!this.semImp;this.semImp=!1,this.e("passe",{j:t.id,alta:v,d:h,V:rs(n),par:f});let R=null,A=1e9;for(let C of this.J){if(C.eq||C===t)continue;let D=this.encontro(C,v?2.35:1.35,0),P=D?D.t:9;e.para===C.id&&(P-=.55),P+=Jt(C.x-S.x,C.z-S.z)*.02,P<A&&(A=P,R=C)}R&&(R.alvoB={alto:v},R.rota=null,this.receb=R.id)}}previa(t,e){let n=this.port;if(!n&&!this.parada)return null;let s=(n||this.heroi||this.J[0]).at,a={x:e.x,y:Math.max(.11,e.y||.11),z:e.z},r=$(t.forca??.5),o,l,c,u=!1;if(t.k==="chute"){let v=Jt(a.x-t.x,a.z- -52.5),m=$((s.frc-40)/58),g=t.cav?ut(11,14,r):ut(19,ut(26,34,m),Math.pow(r,.8));l=$(v/g,.26,2.2);let _=ut(.055,.125,$((s.cur-40)/58))*v*(1-.45*r),S=$(t.curva||0,-_,_);c=$(fo(S,l,v/l),-140,140),o={x:t.x,y:t.y,z:-52.5}}else{let v=Jt(a.x-t.x,a.z-t.z);u=!t.alta,l=t.alta?.62+v*ut(.034,.027,r):(.26+v*.05)*ut(1.12,.8,r);let m=ut(.09,.19,$((s.cur-40)/58))*v,g=$(t.curva||0,-m,m);c=$(fo(g,l,v/l),-120,120),o={x:t.x,y:t.alta?t.h??.35:.11,z:t.z}}let f=uo(a,o,l,c,u),d={...a,vx:f.x,vy:f.y,vz:f.z,s:c},h=[],p=26;u&&(d.y=.11);for(let v=0;v<=p;v++){h.push([d.x,d.y,d.z]);for(let m=0;m<3;m++)Za(d,l/p/3,!u)}return h}contatos(t){let e=this.b,n=rs(e);if(!this.cheg){let s=null,a=1e9;for(let r of this.J){if(r.eq||r.tonto>0||this.ult===r&&this.tV<.5||this.chute&&this.tV<.25||this.chute&&e.z<-52.5+1.5)continue;let o=this.contatoDe(r);o&&o.t<a&&(a=o.t,s=[r,o])}if(s&&a<.34){let[r,o]=s;if(r.imp){this.e("impedimento",{j:r.id}),this.fim("impedimento",{j:r.id});return}if(!this.J.some(c=>c.eq===1&&!c.gk&&c.tonto<=0&&this.tocaAntes(c,a))){this.cheg={j:r.id,t:a,y:o.y,k:o.y>1.42?"cabeca":o.y>.5?"voleio":"pe"},this.dono=r.id,this.est="decide",this.chute=null,this.foco=Math.min(this.focoMax,Math.max(0,this.foco)+this.focoMax*.62);for(let c of this.J)c!==r&&(c.alvoB=null);r.alvoB={alto:o.y>1.35},this.e("chega",{j:r.id,k:this.cheg.k})}}}if(this.cheg){let s=this.cheg,a=this.J[s.j];s.t-=t;let r=Jt(a.x-e.x,a.z-e.z),o=s.k;if(this.cmd&&!this.cmd.pre){let l=o==="cabeca"?"cabeca":this.cmd.k==="chute"?o==="voleio"?"voleio":"chute":"passe";this.cmd.n=l,this.cmd.pre=1,this.gesto(a,this.cmd,Math.max(.06,s.t)),l==="cabeca"&&(a.ac.salta=$(e.y-1.65,0,.6))}if(s.t<=0||r<.42&&(o!=="cabeca"||e.y<2.35)){if(this.cmd){let l=this.cmd;a.ac&&(a.ac.t=Math.max(a.ac.t,a.ac.wu)),this.bate(a,l)}else r<1.35&&(e.y<1.55||o!=="cabeca")?(a.alvoB=null,this.cheg=null,this.ult=a,this.est="decide",a.ac={n:e.y>.6?"peito":"domina",t:0,dur:.4},this.toques.push({j:a.id,k:"dominio"}),this.e("dominio",{j:a.id})):(this.cheg=null,this.est="bola",this.dono=null,a.alvoB=null,this.ult=a,this.tV=.4);return}}if(!(this.tV<.07))for(let s of this.J){if(s.eq!==1||s.gk||s.tonto>0||s.jaTocou===this.toques.length)continue;let a=s.ac?.n==="salta"?s.y:0,r=(s.barreira?1.86:1.92)+a+(e.y>1.6&&!s.barreira&&this.tV>.45?.42:0);if(e.y>r)continue;let o=(n>17?.32:.46)+$((s.at.des-50)/50)*.12+(this.chute?.02:.08),l=Jt(s.x-e.x,s.z-e.z);if(!(l>o)){if(s.jaTocou=this.toques.length,this.chute&&n>14){this.e("bloqueio",{j:s.id,x:e.x,y:e.y,z:e.z});let c=(e.x-s.x)/(l||1),u=(this.r()-.5)*1.6;e.vx=(c*.5+Math.sin(u)*.6)*n*.42,e.vz=Math.cos(u)*n*.26,e.vy=1.5+this.r()*3.5,e.s=0,this.ult=s,this.chute=null,this.bloq=1,this.prev=null,this.solto();return}this.e("corte",{j:s.id,x:e.x,z:e.z}),this.ult=s,s.ac={n:e.y>1.5?"cabeca":"domina",t:.1,wu:.1,dur:.5},this.cheg=null,this.dono=null,this.est="bola",e.y>1.2||n>15?(e.vx=e.vx*.2+(this.r()-.5)*6,e.vz=6+this.r()*6,e.vy=3+this.r()*3):(e.vx*=.1,e.vz*=.1,e.vy=0),this.fim("interceptado",{j:s.id});return}}}tocaAntes(t,e){let n=this.previsao();for(let[s,a,r,o]of n){if(o>e)break;if(a<1.9&&Jt(t.x+t.vx*o-s,t.z+t.vz*o-r)<.5)return!0}return!1}contatoDe(t){let e=this.previsao();for(let n=0;n<e.length;n++){let[s,a,r,o]=e[n];if(o>.5)break;if(a>2.4+(t.alt-180)*.01)continue;if(Jt(t.x+t.vx*o-s,t.z+t.vz*o-r)<(t.alvoB?.62:.5))return{t:o,x:s,y:a,z:r}}return null}solto(){this.est="bola",this.dono=null,this.cheg=null,this.passe=null,this.tV=.1;for(let n of this.J)n.alvoB=null,n.imp=!1,n.rota=null;let t=[null,null],e=[9,9];for(let n of this.J){if(n.gk)continue;let s=this.encontro(n,1.6,n.eq?.12:0),a=s?s.t:5+Jt(n.x-this.b.x,n.z-this.b.z)*.1;a<e[n.eq]&&(e[n.eq]=a,t[n.eq]=n)}t[0]&&(t[0].alvoB={alto:!0}),t[1]&&(t[1].reac=.08);for(let n of this.J)n.jaTocou=-1;this.e("rebote",{})}pGol(t){let e=this.b;if(t.voo||this.res)return;if(this.chute&&this.est==="bola"){let c=this.previsao(),u=null;for(let f of c)if(f[2]<=-52.5+.6){u=f;break}u&&u[3]>.45?(t.tx=$(u[0],-3.66,3.66),t.tz=-52.5+.45,t.tv=t.def&&this.t-this.chute.t0<t.def.reac?0:5.6):t.tv=0;return}if(this.parada==="penalti"){t.tx=0,t.tz=-52.5+.15,t.tv=1.2;return}let n=e.x,s=e.z- -52.5,a=Jt(n,s),r=$((a-5)*.13,.35,3.6);this.parada?r=.9:(!this.J.some(u=>u.eq===1&&!u.gk&&u.z<e.z-.5&&Um(u.x,u.z,e.x,e.z,0,-52.5)[0]<3.4)&&a<21&&this.dono!=null&&(r=$(a*ut(.26,.42,this.nd),1.2,6.5)),a>34&&(r=$(a*.12,2,6.5)));let o=this.parada==="falta"?-Math.sign(this.barreiraX||0)*.75:0,l=r/a;t.tx=$(n*l,-3.66+.4,3.66-.4)+o,t.tz=-52.5+Math.max(.25,s*l),t.tv=4.6}preparaGol(t,e){let n=this.J.find(r=>r.gk);if(!n)return;let s=$((n.at.gol-42)/54),a=this.chute;if(n.def={reac:e==="penalti"?-.02:(e==="falta"?.13:0)+ut(.31,.17,s)*[1.35,1.14,.98,.84][this.df]*(.85+.3*this.r()),lv:s,ok:!1,feito:!1,k:this.r(),par:e},e==="penalti"){let r=Math.sign(a.T.x||.1),o=$((a.V-17)/14),l=ut(.4,.66,s)+[-.16,-.02,.04,.1][this.df]-o*.1;n.def.pen=this.r()<l?r:this.r()<.22?0:-r}}tempoAte(t){let e=this.previsao();for(let n of e)if(n[2]<=t)return n[3];return 9}goleiroToca(t){let e=this.J.find(o=>o.gk),n=this.b;if(!e)return;if(!this.chute){let o=rs(n);if(!this.cheg&&e.tonto<=0&&!e.voo&&this.tV>.12&&Jt(e.x-n.x,e.z-n.z)<1&&n.y<2.75&&n.z>-52.5){this.e("segura",{j:e.id}),e.ac={n:"encaixa",t:0,dur:2,fica:1},this.agarra(e),this.fim("goleiro");return}if(this.passe&&!e.voo&&!e.sai){let l=this.encontro(e,2.6,.1+ut(.35,.05,this.nd),.95),c=this.receb!=null?this.J[this.receb]:null;l&&Jt(l.x,l.z- -52.5)<9.5&&(!c||l.t<Jt(c.x-l.x,c.z-l.z)/c.vmax+.25)&&(e.sai=1)}if(e.sai){let l=this.encontro(e,2.6,0);l?(e.tx=l.x,e.tz=l.z,e.tv=7):e.sai=0}return}let s=e.def,a=this.chute;if(!s)return;let r=this.t-a.t0;if(!s.feito&&r>=Math.max(0,s.reac)&&(s.par==="penalti"||this.tempoAte(e.z)<.62+.1*s.lv)){s.feito=!0;let o=ut(.45,.92,s.lv),l={...n,s:n.s*o},c=0,u=Math.min(e.z,n.z-.2);for(;l.z>u&&c<260;)Za(l,1/120),c++;let f={x:l.x,y:Math.max(.12,l.y),t:c/120};if(s.P=f,s.par==="penalti"&&(f.x=s.pen===0?0:s.pen*(s.pen===Math.sign(a.T.x)?$(Math.abs(a.T.x),1.2,3.1)*ut(.8,1,s.lv):2.5),f.y=s.pen===Math.sign(a.T.x)?ut(.9,a.T.y,.6+.3*s.lv):.8),Math.abs(f.x)>3.66+1.6||f.y>2.44+1.3){e.ac={n:"olha",t:0,dur:1.2},s.P=null;return}let d=f.x-e.x,h=Math.abs(d),p=ut(4.2,6.2,s.lv)*[.84,.94,1.01,1.08][this.df],v=M=>.62+p*Math.max(0,M-.09)+(s.par==="penalti"?.42:0),m=Math.min(ut(2.45,2.95,s.lv)+(s.par==="penalti"?.12:0),v(f.t));s.alc=m,s.V=p;let g=Math.max(0,f.y-1.35)*.9+(f.y<.45?.18:0),_=Jt(h,g),S=Math.min(1,m/Math.max(.01,_));if(h>.55||f.y>1.9){let M=h>.95?1.18:.62,T=Math.max(0,h*S-M)*Math.sign(d);e.ac={n:"mergulho",t:0,dur:1.9,fica:1,lado:Math.sign(d)||1,px:e.x+d*S,py:ut(1.1,f.y,S),pz:e.z,T:Math.max(.16,f.t),am:h,yaw:0},e.voo={x0:e.x,z0:e.z,x1:e.x+T,z1:e.z,t:0,T:Math.max(.2,f.t*1.05)}}else e.ac={n:"firme",t:0,dur:1.4,fica:1,px:f.x,py:f.y,pz:e.z,T:Math.max(.12,f.t),yaw:0}}if(t>=e.z&&n.z<e.z&&!s.ok&&s.P){s.ok=!0;let o=e.ac;if(!o)return;let l=o.n==="firme"?1:$((e.voo?.t??1)/(o.T*.92)),c=ut(e.voo?.x0??e.x,o.px??e.x,l*(2-l)),u=o.n==="firme"?n.y:ut(1.1,o.py,l),f=Jt(n.x-c,(n.y-u)*.85),d=o.n==="firme"?.62:ut(.34,.5,s.lv)*[.85,1,1.05,1.12][this.df],h=Jt(n.x-e.x,0)<.42&&n.y<1.7+(o.n==="mergulho"?-.7:0);if(f<d||h){let p=rs(n),v=1-f/d;if((o.n==="firme"||v>.62)&&p<ut(19,27,s.lv)&&this.r()<.8)this.e("segura",{j:e.id,x:n.x,y:n.y}),this.agarra(e),this.fim("defesa",{linda:o.n==="mergulho"&&o.am>1.6});else if(v<.16&&!h)this.e("raspa",{j:e.id,x:n.x,y:n.y,z:n.z}),n.vx+=Math.sign(n.x-e.x||1)*(1.5+this.r()*2.5),n.vy+=1+this.r()*1.5,n.vz*=.86,n.s=0,this.prev=null,this.ult=e,this.chute.raspa=1;else{this.e("espalma",{j:e.id,x:n.x,y:n.y,z:n.z,v:p});let m=Math.sign(n.x-e.x||this.r()-.5),g=n.y>1.5&&this.r()<.6;n.vx=m*(3+this.r()*6),n.vy=g?4+this.r()*2:1.2+this.r()*2.5,n.vz=g?-4-this.r()*3:3+this.r()*6,n.s=0,this.ult=e,this.defesas=(this.defesas||0)+1,this.linda=o.am>1.6,this.chute=null,e.def=null,this.prev=null,e.tonto=1.1,this.solto()}}}}agarra(t){let e=this.b;e.vx=e.vy=e.vz=0,e.s=0,this.preso=t.id}gol(){let t=this.chute||{j:this.ult?.eq===0?this.ult.id:null},e=t.j,n=null,s=this.toques;for(let r=s.length-2;r>=0;r--)if(s[r].j!==e&&s[r].k==="passe"){n=s[r].j;break}let a=!!t.d&&(t.d>23||t.vol||Math.abs(t.curva||0)>1.4&&t.d>14||t.trave&&t.d>16);this.festa(e),this.e("gol",{j:e,as:n,golaco:a}),this.fim("gol",{autor:e,assist:n,d:t.d||5,cab:t.cab,vol:t.vol,falta:t.falta,prim:t.prim,trave:t.trave,V:t.V,golaco:a})}festa(t){let e=Math.sign(this.b.x||1),n=t!=null?this.J[t]:null;for(let s of this.J){if(s.alvoB=null,s.rota=null,s.gk||s.eq){s.tx=s.x,s.tz=s.z,s.tv=0;continue}s===n?(s.tx=e*27,s.tz=-52.5+5,s.tv=7):(s.tx=e*24+(s.id%3-1)*1.4,s.tz=-52.5+7+s.id%2*1.6,s.tv=6.2)}this.J.forEach(s=>{s.gk||(s.ac=s.ac?.n==="cai"?s.ac:null)})}fim(t,e={}){this.res||(this.res={r:t,...e,bloq:this.bloq&&!this.receb2?1:0,toques:this.toques.filter(n=>n.k!=="dominio").length,passes:this.toques.filter(n=>n.k==="passe").length,dribles:this.pontosDrible||0,t:this.t},this.cmd=null,this.e("fim",{r:t}))}};function Ky(i,t){let e=i.r,n=(h,p)=>h+(p-h)*e(),s=e()<.5?-1:1,a=(h,p,v)=>i.add(0,h*s,p,{...v,rota:v?.rota?.map(m=>({x:m[0]*s,z:m[1]})),vx:(v?.vx||0)*s}),r=(h,p,v)=>i.add(1,h*s,p,{...v,vx:(v?.vx||0)*s}),o=(h=0,p=-52.5+1)=>i.add(1,h,p,{gk:1});i.tipo=t,i.lado=s;let l=h=>-52.5+h,c=i.o.ataque.findIndex(h=>h.heroi),f=i.o.heroiComeca?0:1+Math.floor(e()*.999*Math.min(2,Math.max(1,i.o.ataque.length-1)));if(c>=0&&i.o.ataque.length>1&&c!==f&&!i.o.fixo){let h=i.o.ataque=[...i.o.ataque];[h[c],h[f]]=[h[f],h[c]]}if(i.dono=0,t==="meia"){let h=n(-5,5),p=n(24,31);a(h,l(p),{vz:-2}),a(h+n(5.5,8),l(p-n(6,10)),{rota:[[n(4,7),l(n(9,12))]]}),a(h-n(5.5,8),l(p-n(6,10)),{rota:[[-n(4,7),l(n(8,12))]]}),a(n(-3,3),l(n(14,17)),{}),o(),r(h+n(-1.5,1.5),l(p-n(4,5.5))),r(n(6,9),l(p-n(10,13))),r(-n(6,9),l(p-n(10,13))),r(n(0,3),l(n(12,14))),r(-n(1,4),l(n(13,16)))}else if(t==="ponta"){let h=n(12,21);a(n(14,19),l(h),{vz:-3}),a(n(0,3),l(n(13,17)),{rota:[[n(-1,2.5),l(n(6,8))]]}),a(-n(6,10),l(n(14,18)),{rota:[[-n(3,5),l(n(6,9))]]}),a(n(6,10),l(n(21,26)),{}),o(),r(n(11,14),l(h-n(1.5,3.5))),r(n(1,3),l(n(9,11))),r(-n(2,5),l(n(9,12))),r(n(5,8),l(n(16,19)))}else if(t==="contra"){let h=n(38,46);a(n(-4,4),l(h),{vz:-6}),a(n(6,8.5),l(h-n(6,10)),{vz:-7,rota:[[n(5.5,8),l(n(14,18))]]}),a(-n(6,8.5),l(h-n(4,9)),{vz:-7,rota:[[-n(5,8),l(n(13,18))]]}),o(),r(n(2,4.5),l(h-n(12,15)),{vz:-3}),r(-n(2,5),l(h-n(12,16)),{vz:-3}),r(n(-3,3),l(h+n(2,4)),{vz:-6}),i.nd>.55&&r(n(-2,2),l(h-n(15,18)),{vz:-3})}else if(t==="cara"){let h=n(-6,6),p=n(19,25);a(h,l(p),{vz:-6.5}),a(-Math.sign(h||1)*n(4.5,7),l(p-n(1,4)),{vz:-6,rota:[[-Math.sign(h||1)*n(3,5),l(n(7,9))]]}),o(),r(h+n(1.4,2.4)*(e()<.5?-1:1),l(p+n(1,2.4)),{vz:-6}),r(-Math.sign(h||1)*n(2.5,5),l(p-n(5,8)),{vz:-4})}else if(t==="sobra"){let h=n(-8,8),p=n(14,21);a(h,l(p),{}),a(-n(4,8),l(n(8,12)),{}),a(n(5,9),l(n(9,14)),{}),o(),r(h+n(-2,2),l(p-n(4,6))),r(-n(3,6),l(n(7,9))),r(n(3,6),l(n(7,10)))}else if(t==="lancamento"){let h=n(44,54);a(n(-9,9),l(h),{vz:-1.5}),a(n(4,7),l(n(28,31)),{rota:[[n(2,5),l(n(9,12))]]}),a(-n(4,8),l(n(28,31)),{rota:[[-n(3,6),l(n(10,13))]]}),a(n(-3,3),l(n(37,40)),{}),o(0,-52.5+4),r(n(-4,4),l(h-n(6,8))),r(n(1.5,3.5),l(n(26,27.5))),r(-n(1.5,5),l(n(26,27.5))),r(n(-2,2),l(n(33,36)))}else if(t==="falta"){let h=i.o.onde,p=h?h.x*s:n(-11,11),v=h?$(Jt(h.x,h.z- -52.5),17.5,31):n(18.5,27),m=h?$(h.z- -52.5,8,30):Math.sqrt(Math.max(60,v*v-p*p));i.parada="falta",i.semImp=!1,a(p,l(m),{}),a(n(7,11)*(p>0?-1:1),l(n(11,14)),{}),a(-n(1,4)*(p>0?-1:1),l(n(11,13)),{}),o();let g=v<21?5:v<25?4:3,_=-Math.sign(p||1)*0-p,S=-m,M=Math.sign(p||e()-.5)*2.1,T=M-p,y=-m,x=Jt(T,y),b=p+T/x*9.15,R=m+y/x*9.15,A=-y/x,C=T/x;i.barreiraX=M*s;for(let D=0;D<g;D++){let P=(D-(g-1)/2)*.62,N=r(b+A*P,l(R+C*P),{});N.barreira=1}r(n(4,8)*(p>0?-1:1),l(n(10,12))),r(-n(0,3)*(p>0?-1:1),l(n(9.5,11)))}else t==="penalti"?(i.parada="penalti",a(0,l(11),{}),o(0,-52.5+.1),a(n(5,8),l(18),{}),r(n(1,4),l(18.2)),r(-n(2,6),l(18.3)),a(-n(7,9),l(18.4),{})):t==="escanteio"&&(i.parada="escanteio",i.semImp=!0,a(33.4,l(.4),{}),a(n(1,4),l(n(10,13)),{rota:[[n(1.5,3.5),l(n(5,6.5))]]}),a(-n(1,4),l(n(11,14)),{rota:[[-n(1,3),l(n(6,8.5))]]}),a(n(5,8),l(n(10,13)),{rota:[[n(3.4,5),l(n(5,6.5))]]}),a(n(4,10),l(n(19,22)),{}),o(),r(n(1,3),l(n(5,7))),r(-n(0,3),l(n(6,9))),r(n(3.5,6),l(n(5.5,8))),r(-n(3,6),l(n(8,10))),i.nd>.4&&r(n(0,2),l(n(9,11))));let d=i.J[0];if(i.dono=0,i.b.x=d.x,i.b.z=d.z,i.parada){let h=i.b,p={x:0,z:-52.5},v=(t==="escanteio"?0:p.x)-h.x,m=(t==="escanteio"?-52.5+8:p.z)-h.z,g=Jt(v,m);h.y=.11;let _=d.ref?.pe==="E"?-1:1,S=t==="penalti"?3:2.7;d.x=h.x-v/g*S- -m/g*1.1*_,d.z=h.z-m/g*S-v/g*1.1*_,d.tx=d.x,d.tz=d.z;for(let M of i.J)M.id&&(M.tx=M.x,M.tz=M.z,t!=="escanteio"||(M.rotaD=M.rota),M.rota=null)}if(t==="sobra"){i.dono=null,i.est="bola";let h=i.b,p=e()<.5?-1:1;h.x=d.x+p*n(5,8),h.z=d.z-n(7,10),h.y=n(.8,2);let v=e()<.6,m=n(.75,1),g=uo(h,{x:d.x+n(-.4,.4),y:v?n(.6,1.05):.11,z:d.z},m,0,!1);h.vx=g.x,h.vy=g.y,h.vz=g.z,d.alvoB={alto:!1},i.tV=0,i.ult={eq:1,id:-1},i.solta=!0;for(let _ of i.J)_.eq&&(_.reac=.35)}}function Fm(i){for(let t of i.J)t.rotaD&&(t.rota=t.rotaD,t.rotaD=null)}function zm(i,t,e,n,s=0,a=1){if(n.length<2)return null;let r=n[n.length-1],o=i.cheg?{x:i.J[i.cheg.j].x,y:.3,z:i.J[i.cheg.j].z}:i.b,l=os(t,{x:o.x,y:o.y,z:o.z},e),c=L=>L*e,u=c(r.x-l.x),f=r.y-l.y,d=Math.hypot(u,f);if(d<.05)return null;let h=0,p=l;for(let L of n)h+=Math.hypot(c(L.x-p.x),L.y-p.y),p=L;let v=Math.max(.06,r.t-n[0].t),m=h/v,g=$((m-1.1)/4.2),_=0;for(let L of n){let F=c(L.x-l.x),O=L.y-l.y,H=(F*f-O*u)/d;Math.abs(H)>Math.abs(_)&&(_=H)}let S=L=>{let F=os(t,{x:(o.x+L.x)/2,y:(L.y||0)/2,z:(o.z+L.z)/2},e);return Math.max(1,F.z)*Math.tan(t.f*Math.PI/360)},M=od(t,r.x,r.y,e),T=Pm(t,r.x,r.y,e),y=null,x=.075;for(let L of i.J){if(L.eq||L.id===i.dono)continue;let F=os(t,{x:L.x,y:.1,z:L.z},e),O=os(t,{x:L.x,y:1.75,z:L.z},e);if(F.z<1)continue;let H=$((r.y-F.y)/Math.max(.01,O.y-F.y)),G=Math.hypot(c(r.x-(F.x+(O.x-F.x)*H)),r.y-(F.y+(O.y-F.y)*H));G<x&&(x=G,y=L)}let b=Math.hypot(o.x,o.z- -52.5);if(T&&T.y>=-.05&&Math.abs(T.x)<3.66+1.5&&T.y<2.44+1.7&&i.parada!=="escanteio"&&!(y&&x<.045&&b>14)){let L=$(T.y,.13,4),F=_*S({x:T.x,y:L,z:-52.5}),O=s===2&&g<.35&&b<20;return{k:"chute",x:T.x,y:L,curva:F,forca:g,cav:O,d:b,dentro:Math.abs(T.x)<3.66&&T.y<2.44}}let A=M||{x:o.x+u*30,z:o.z-30};T&&T.y>-.05&&(A={x:T.x,z:-52.5+3}),A={x:$(A.x,-33.5,33.5),z:$(A.z,-52.5+.8,30)};let C=Math.hypot(A.x-o.x,A.z-o.z);if(!y&&!i.parada&&!i.cheg&&C<6.8)return{k:"conduz",pts:Zy(n,t,e,o,A),x:A.x,z:A.z,d:C};let D=null,P=A.x,N=A.z;if(y)D=y.id,P=y.x,N=y.z;else{let L=9;for(let F of i.J){if(F.eq||F.id===i.dono)continue;let O=Math.hypot(F.x-A.x,F.z-A.z);O<L&&(L=O,D=F.id)}}C=Math.hypot(P-o.x,N-o.z);let U=s===2;if(!s){let L=9;for(let O of i.J){if(O.eq!==1||O.gk)continue;let H=P-o.x,G=N-o.z,q=H*H+G*G||1,W=((O.x-o.x)*H+(O.z-o.z)*G)/q;if(W<.06||W>.9)continue;let at=Math.hypot(O.x-o.x-H*W,O.z-o.z-G*W);L=Math.min(L,at)}let F=Math.abs(_*S({x:P,z:N}));U=i.parada==="escanteio"||C>27||L<.95&&F<1&&C>9}return{k:"passe",x:P,z:N,para:D,alvoJ:!!y,alta:U,forca:g,curva:_*S({x:P,z:N}),d:C,h:i.parada==="escanteio"?1.95:U&&Math.hypot(P,N- -52.5)<13?1.75:.35}}function Zy(i,t,e,n,s){let a=[],r={x:n.x,z:n.z};for(let o of i){let l=od(t,o.x,o.y,e);l&&Math.hypot(l.x-r.x,l.z-r.z)>1.1&&(a.push(l),r=l)}return(!a.length||Math.hypot(a[a.length-1].x-s.x,a[a.length-1].z-s.z)>.5)&&a.push(s),a}function Om(i,t){if(!t)return!1;if(t.k==="chute")return i.chutar(t);if(t.k==="conduz")return i.conduzir(t.pts);let{x:e,z:n}=t,s=t.para!=null?i.J[t.para]:null;if(t.alvoJ&&s&&i.parada!=="escanteio"){let a=t.alta?.62+t.d*.03:.26+t.d*.05,r=s.rota?.[0],o=s.vx,l=s.vz;if(r){let u=Math.hypot(r.x-s.x,r.z-s.z)||1,f=Math.min(s.vmax*.75,u/a);o=(r.x-s.x)/u*f,l=(r.z-s.z)/u*f}let c=Math.min(a,1.5)*.72;e+=o*c,n+=l*c,e=$(e,-33,33),n=Math.max(-52.5+4,n)}return i.passar({...t,x:e,z:n})}var bt=null,Wc,Is,Jc,Hi,qc,Wm,Yc,$m,vo={som:.9,mus:.55,voz:1},mo=null,Qa=null,ld=i=>440*2**((i-69)/12);function qm(i){if(i&&(vo=i),bt){bt.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;bt=new t;let e=bt.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.connect(bt.destination),Wc=bt.createGain(),Wc.connect(e),Is=bt.createGain(),Jc=bt.createGain(),Is.connect(Wc),Jc.connect(Wc),ud(vo);let n=bt.sampleRate*2;qc=bt.createBuffer(1,n,bt.sampleRate);let s=qc.getChannelData(0),a=0;for(let f=0;f<n;f++){let d=Math.random()*2-1;a=.97*a+.03*d,s[f]=d*.5+a*2}Hi=bt.createConvolver();let r=bt.createBuffer(2,bt.sampleRate*2.4,bt.sampleRate);for(let f=0;f<2;f++){let d=r.getChannelData(f);for(let h=0;h<d.length;h++)d[h]=(Math.random()*2-1)*Math.pow(1-h/d.length,2.8)}Hi.buffer=r;let o=bt.createGain();o.gain.value=.5,Hi.connect(o),o.connect(Is);let l=(f,d,h="bandpass")=>{let p=bt.createBufferSource();p.buffer=qc,p.loop=!0,p.playbackRate.value=.8+Math.random()*.4;let v=bt.createBiquadFilter();v.type=h,v.frequency.value=f,v.Q.value=d;let m=bt.createGain();return m.gain.value=0,p.connect(v),v.connect(m),m.connect(Is),p.start(0,Math.random()*2),{k:v,g:m}};Wm=l(500,.7),Yc=l(620,.55),$m=l(1300,1.1);let c=bt.createOscillator(),u=bt.createGain();if(c.frequency.value=.31,u.gain.value=160,c.connect(u),u.connect(Yc.k.frequency),c.start(),mo){let f=mo;mo=null,qn(f)}}function ud(i){vo=i,bt&&(Is.gain.setTargetAtTime(i.som,bt.currentTime,.05),Jc.gain.setTargetAtTime(i.mus*.55,bt.currentTime,.1))}var Xm=()=>bt?.suspend(),Jm=()=>bt?.resume();function me(i,t,e,n,s="sine",a,r){let o=bt.createOscillator(),l=bt.createGain();return o.type=s,o.frequency.setValueAtTime(i,t),a&&o.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+e),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n,t+.004),l.gain.exponentialRampToValueAtTime(4e-4,t+e),o.connect(l),l.connect(r||Is),o.start(t),o.stop(t+e+.05),l}function Ie(i,t,e,n,s,a=1,r="bandpass",o,l=.01){let c=bt.createBufferSource();c.buffer=qc,c.playbackRate.value=.8+Math.random()*.5;let u=bt.createBiquadFilter();u.type=r,u.Q.value=a,u.frequency.setValueAtTime(n,i),u.frequency.exponentialRampToValueAtTime(s,i+t);let f=bt.createGain();return f.gain.setValueAtTime(0,i),f.gain.linearRampToValueAtTime(e,i+l),f.gain.exponentialRampToValueAtTime(4e-4,i+t),c.connect(u),u.connect(f),f.connect(o||Is),c.start(i,Math.random()),c.stop(i+t+.05),f}var Bm={chute(i){let t=bt.currentTime,e=i.f??.5;me(118+e*30,t,.13,.75,"sine",46),Ie(t,.05,.55+e*.35,2100,600,.9),Ie(t+.02,.3,.1+e*.22,900,300,1.2)},passe(){let i=bt.currentTime;me(150,i,.08,.45,"sine",70),Ie(i,.04,.34,1700,600,1)},domina(){let i=bt.currentTime;me(130,i,.07,.3,"sine",80),Ie(i,.04,.16,900,400,1)},cabeca(){let i=bt.currentTime;me(240,i,.07,.5,"triangle",120),Ie(i,.03,.25,1200,500,1)},quica(i){let t=bt.currentTime,e=$((i.f||2)/9)*.4;me(105,t,.07,e,"sine",60),Ie(t,.04,e*.5,800,300,1)},rede(i){let t=bt.currentTime;Ie(t,.42,.75,5200,900,.7,"bandpass",null,.012),Ie(t+.05,.5,.35,2600,500,.9),me(70,t,.12,.4,"sine",40)},trave(){let i=bt.currentTime;for(let[t,e,n]of[[412,.55,.9],[1038,.34,.7],[1770,.2,.45],[2630,.1,.3]])me(t,i,n,e).connect(Hi);Ie(i,.03,.6,3e3,1200,1),cs(.85)},gol(i){cs(1.3);let t=bt.currentTime;i.meu&&[523,659,784,1047].forEach((e,n)=>me(e,t+.05+n*.07,.8,.1,"sawtooth").connect(Hi))},defesa(){let i=bt.currentTime;me(140,i,.12,.6,"triangle",66),Ie(i,.09,.5,1300,420,1),cs(.75)},segura(){let i=bt.currentTime;me(120,i,.1,.5,"triangle",70),Ie(i,.07,.4,900,300,1),cs(.4)},corte(){let i=bt.currentTime;me(110,i,.12,.55,"square",52),Ie(i,.1,.5,800,200,1),cs(.35)},falta(){let i=bt.currentTime;Ie(i,.22,.7,700,140,.9),me(84,i,.16,.6,"square",40),cs(.5)},drible(){let i=bt.currentTime;Ie(i,.26,.3,500,1900,2.4),cs(.55)},fora(){cs(.55)},apito(){let i=bt.currentTime;$c(i,.22)},apitoLongo(){let i=bt.currentTime;$c(i,.18),$c(i+.26,.18),$c(i+.52,.75)},foco(){let i=bt.currentTime;me(180,i,.5,.16,"sine",70),Ie(i,.5,.16,2400,260,1.2)},solta(){Ie(bt.currentTime,.22,.2,300,1600,1.6)},pulso(){let i=bt.currentTime;me(58,i,.13,.55,"sine",40),me(52,i+.17,.13,.36,"sine",38)},alvo(){me(1480,bt.currentTime,.035,.05,"triangle")},volta(){let i=bt.currentTime;Ie(i,.7,.4,2600,240,1.6),me(700,i,.6,.12,"sawtooth",120)},toque(){let i=bt.currentTime;me(560,i,.045,.1,"triangle",760)},ok(){let i=bt.currentTime;me(622,i,.1,.13,"triangle"),me(932,i+.055,.18,.13,"triangle")},nao(){me(200,bt.currentTime,.15,.18,"triangle",140)},sobe(){let i=bt.currentTime;[523,659,784,1047].forEach((t,e)=>me(t,i+e*.055,.3,.14,"triangle").connect(Hi))},estrela(i){let t=bt.currentTime,e=[784,988,1319][i.i||0];me(e,t,.6,.18,"triangle").connect(Hi),me(e*2,t+.02,.4,.07,"sine")},moeda(){let i=bt.currentTime;me(1319,i,.07,.1,"square"),me(1760,i+.06,.24,.1,"square")},taca(){let i=bt.currentTime;[392,523,659,784,1047,1319].forEach((t,e)=>me(t,i+e*.09,1.4,.16,"sawtooth").connect(Hi)),cs(1.2)}},$c=(i,t)=>{for(let e of[2210,2330,2480]){let n=bt.createOscillator(),s=bt.createOscillator(),a=bt.createGain(),r=bt.createGain();n.type="square",n.frequency.value=e,s.frequency.value=38,a.gain.value=70,s.connect(a),a.connect(n.frequency),r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(.075,i+.012),r.gain.setValueAtTime(.075,i+t),r.gain.linearRampToValueAtTime(0,i+t+.04),n.connect(r),r.connect(Is),r.connect(Hi),n.start(i),s.start(i),n.stop(i+t+.1),s.stop(i+t+.1)}};function Vt(i,t={}){if(!(!bt||bt.state!=="running"||!Bm[i]))try{Bm[i](t)}catch{}}var go=0;function cs(i){go=Math.max(go,i);let t=bt.currentTime;Ie(t,1.6+i,.16+.34*i,700,1100,.8,"bandpass",null,.18),Ie(t+.05,1.4+i,.1+.2*i,1500,900,1.2,"bandpass",null,.25)}function xo(i,t){if(!bt||bt.state!=="running")return;let e=bt.currentTime;go=Math.max(0,go-t*.35);let n=$((i.hype||0)*.7+go*.7),s=i.abafa?.32:1;if(Wm.g.gain.setTargetAtTime(0,e,.2),Yc.g.gain.setTargetAtTime(i.on?(.12+n*.3)*s:0,e,.25),$m.g.gain.setTargetAtTime(i.on?(.03+n*.15)*s*s:0,e,.2),Yc.k.Q.value=i.abafa?1.4:.55,i.on&&(km-=t)<0){km=.22727272727272727;let r=Gm=(Gm+1)%16,o=(.05+n*.1)*s*(i.porte??1);if([0,3,6,8,11,14].includes(r)&&me(92,e,.18,o*1.5,"sine",52),[4,12].includes(r)&&me(150,e,.1,o,"triangle",90),r%2===1&&Ie(e,.03,o*.35,6200,5200,1.4,"highpass"),n>.35&&[0,2,4,7,8,10,12].includes(r))for(let l=0;l<4;l++)Ie(e+Math.random()*.03,.05,o*.35,1500+Math.random()*900,900,2)}}var km=0,Gm=0,Qy={menu:{bpm:104,esc:[57,60,62,64,67,69,72,74],baixo:[33,0,0,33,0,0,36,0,38,0,0,38,0,0,31,0],ac:[[57,60,64,67],[60,64,67,71],[62,65,69,72],[55,59,62,67]],mel:[-1,-1,4,-1,-1,5,-1,4,-1,-1,2,-1,-1,-1,-1,-1,-1,-1,4,-1,-1,6,-1,5,-1,4,-1,2,-1,-1,-1,-1],v:.6,perc:.9},carreira:{bpm:92,esc:[57,60,62,64,67,69,72,74],baixo:[33,0,0,0,40,0,0,33,36,0,0,0,43,0,0,0],ac:[[57,60,64,67],[60,64,67,71],[53,57,60,64],[55,59,62,65]],mel:[4,-1,-1,-1,-1,-1,5,-1,4,-1,-1,2,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,2,-1,-1,-1,-1,-1,-1,-1,-1,-1],v:.45,perc:.5},vitoria:{bpm:116,esc:[62,64,66,67,69,71,72,74],baixo:[38,0,38,0,45,0,38,0,43,0,43,0,45,0,45,0],ac:[[62,66,69,74],[67,71,74,79],[69,73,76,81],[62,66,69,74]],mel:[0,-1,2,-1,4,-1,-1,4,5,-1,4,-1,2,-1,-1,-1,4,-1,5,-1,7,-1,-1,7,6,-1,5,-1,4,-1,-1,-1],v:.7,perc:1}};function qn(i){if(i===mo&&Qa)return;if(mo=i,Qa){clearInterval(Qa.i);let o=Qa.g;o.gain.setTargetAtTime(0,bt.currentTime,.35),setTimeout(()=>o.disconnect(),2200),Qa=null}if(!i||!bt)return;let t=Qy[i],e=bt.createGain();e.gain.value=0,e.gain.setTargetAtTime(1,bt.currentTime,.5),e.connect(Jc);let n=60/t.bpm/4,s=0,a=bt.currentTime+.12,r=()=>{if(bt.state==="running")for(a<bt.currentTime-.5&&(a=bt.currentTime+.05);a<bt.currentTime+.32;){let o=s%16,l=Math.floor(s/16)%4,c=t.baixo[o];c&&jy(ld(c+(l===1?-2:l===2?5:0)*1),a,n*2.4,.42,e),(o%4===0||o===6||o===14)&&t.ac[l].forEach((h,p)=>tM(ld(h),a+p*.004,n*(o%8===0?3.4:1.5),.05*t.v,e));let u=t.mel[s%t.mel.length];u>=0&&(Math.floor(s/64)%2===0||i!=="menu")&&eM(ld(t.esc[u]+12),a,n*2.6,.13*t.v,e);let f=t.perc;f&&((o===0||o===8)&&Vm(a,o?.42*f:.6*f,e),i!=="carreira"&&(o===3||o===6||o===11||o===14)&&Vm(a,.3*f,e,95),Ie(a,.035,.05*f*(o%4===2?1.7:1),7800,6200,1,"highpass",e,.002),[0,3,6,10,12].includes(o)&&nM(a,o%6===0?1:0,.075*f,e),(o===4||o===12)&&Ie(a,.11,.22*f,1900,1200,.7,"bandpass",e,.002),i!=="carreira"&&(o===7||o===15||o===10)&&Ie(a,.05,.1*f,2300,1700,.8,"bandpass",e,.002)),a+=n,s++}};Qa={i:setInterval(r,90),g:e},r()}var jy=(i,t,e,n,s)=>{let a=bt.createBiquadFilter();a.type="lowpass",a.frequency.value=420,a.connect(s),me(i,t,e,n,"sawtooth",null,a),me(i,t,e,n*.7,"sine",null,s)},tM=(i,t,e,n,s)=>{let a=bt.createBiquadFilter();a.type="lowpass",a.frequency.value=2400,a.connect(s),me(i,t,e,n,"sawtooth",null,a),me(i*1.005,t,e,n*.8,"square",null,a)},eM=(i,t,e,n,s)=>{me(i,t,e,n,"triangle",null,s).connect(Hi),me(i*2,t,e*.5,n*.18,"sine",null,s),Ie(t,.05,n*.4,i*2,i*2,6,"bandpass",s,.004)},Vm=(i,t,e,n=78)=>{me(n*1.8,i,.26,t,"sine",n*.55,e),Ie(i,.03,t*.3,900,300,1,"bandpass",e,.002)},nM=(i,t,e,n)=>{let s=t?1180:830;me(s,i,.13,e,"triangle",null,n),me(s*1.51,i,.09,e*.5,"square",null,n)},Xc=null,cd=0,hd=0,Hm=()=>{let i=speechSynthesis.getVoices().filter(t=>/^pt/i.test(t.lang));Xc=i.find(t=>/BR/i.test(t.lang)&&/felipe|daniel|antonio|male|google|natural/i.test(t.name))||i.find(t=>/BR/i.test(t.lang))||i[0]||null};if("speechSynthesis"in globalThis)try{Hm(),speechSynthesis.onvoiceschanged=Hm}catch{}function _o(i,t=1,e={}){if(!vo.voz||!("speechSynthesis"in globalThis)||!Xc)return!1;let n=performance.now();if(speechSynthesis.speaking){if(t<=hd)return!1;speechSynthesis.cancel()}else if(t<2&&n-cd<3800)return!1;hd=t,cd=n;let s=new SpeechSynthesisUtterance(i);return s.voice=Xc,s.lang=Xc.lang,s.rate=e.rate||(t>=3?1.18:1.14),s.pitch=e.pitch||(t>=3?1.22:1.02),s.volume=$(vo.voz),s.onend=()=>{hd=0,cd=performance.now()},speechSynthesis.speak(s),!0}var Ym=()=>{try{speechSynthesis.cancel()}catch{}};var ii=(i,t=document)=>t.querySelector(i),Kc=i=>(""+i).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),hs=i=>{try{ja.vibra&&navigator.vibrate?.(i)}catch{}},Ls={meia:"Cria\xE7\xE3o pelo meio",ponta:"Jogada pela ponta",contra:"Contra-ataque",cara:"Cara a cara",falta:"Falta perigosa",penalti:"P\xEAnalti",escanteio:"Escanteio",sobra:"Sobra na entrada",lancamento:"Sa\xEDda longa"},Km={interceptado:"Cortaram o passe",desarme:"Desarmado",defesa:"O goleiro pegou",goleiro:"Ficou com o goleiro",fora:"Para fora",saiu:"Saiu pela linha",impedimento:"Impedimento",perdeu:"Perdeu a posse",tempo:"Acabou o tempo",escanteio:"Escanteio",falta:"Falta!",faltaLonge:"Falta marcada",penalti:"P\xEAnalti!"},ja={vibra:!0,narra:!0,altura:0},Zc=class{constructor(t,e){this.app=t,this.cena=e,this.raiz=document.createElement("div"),this.raiz.className="lance",this.raiz.innerHTML='<canvas class="traco"></canvas><header class="placar"></header><div class="comp3"></div><p class="meta"></p><div class="aviso" aria-live="polite"></div><div class="dica"></div><footer class="pe"><div class="alt" role="group" aria-label="Altura da bola"><button data-a="0">Auto</button><button data-a="1">Rasteira</button><button data-a="2">Alta</button></div><button class="volta" hidden></button></footer><div class="foco"><i></i></div><button class="pausa" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button><button class="pular" hidden>Pular</button>',t.raiz.append(this.raiz),this.cv=ii(".traco",this.raiz),this.x=this.cv.getContext("2d"),this.alt=0,this.pts=null,this.liga(),this.medida(),this.mostraAlt()}liga(){let t=this.cv,e=s=>{let a=t.getBoundingClientRect();return{px:s.clientX-a.left,py:s.clientY-a.top,x:(s.clientX-a.left)/a.width*2-1,y:1-(s.clientY-a.top)/a.height*2,t:performance.now()/1e3}};t.addEventListener("pointerdown",s=>{let a=this.S;if(!a||this.trava)return;let r=e(s);if(this.fechado){this.pulou=!0;return}if(!a.podeAgir())return;try{t.setPointerCapture(s.pointerId)}catch{}let o=this.naTela(a.cheg?{...a.J[a.cheg.j],y:.4}:a.b),l=Math.hypot(o.px-r.px,o.py-r.py);if(this.pid=s.pointerId,l<Math.max(88,this.w*.2))this.pts=[r],this.tInicio=r.t;else{this.pts=null;let c=this.perto(r);c&&a.pedir(c.id)?(Vt("ok"),hs(10),this.diz(`${c.nome} vai para o espa\xE7o`,900)):this.pulsaBola=1}}),t.addEventListener("pointermove",s=>{if(!this.pts||s.pointerId!==this.pid)return;let a=s.getCoalescedEvents?.();for(let r of a?.length?a:[s]){let o=e(r),l=this.pts[this.pts.length-1];Math.hypot(o.px-l.px,o.py-l.py)>2.5&&this.pts.push(o)}});let n=s=>{if(!this.pts||s.pointerId!==this.pid)return;let a=this.pts;if(this.pts=null,this.pv=null,s.type==="pointercancel")return;let r=a[a.length-1],o=a[0];if(Math.hypot(r.px-o.px,r.py-o.py)<18){let c=this.perto(r);c&&this.S.pedir(c.id)&&Vt("ok");return}let l=this.le(a);l&&this.S.podeAgir()&&(this.S.parada==="escanteio"&&Fm(this.S),Om(this.S,l)&&(this.rastro={pts:a,t:0,g:l},Vt("solta"),hs(12),this.feitos=(this.feitos||0)+1))};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),this.raiz.querySelectorAll(".alt button").forEach(s=>s.onclick=()=>{this.alt=+s.dataset.a,Vt("toque"),this.mostraAlt()}),ii(".volta",this.raiz).onclick=()=>this.voltar(),ii(".pausa",this.raiz).onclick=()=>{Vt("toque"),this.pausa()},ii(".pular",this.raiz).onclick=()=>{this.pulou=!0,Vt("toque")}}mostraAlt(){this.raiz.querySelectorAll(".alt button").forEach(t=>t.setAttribute("aria-pressed",+t.dataset.a===this.alt))}le(t){let e=0;for(;e<t.length-2&&Math.hypot(t[e+1].px-t[0].px,t[e+1].py-t[0].py)<8;)e++;let n=t.slice(e);if(n.length<2)return null;let s=n[n.length-1],a=n.length,r=n,o=s.t;for(let l=a-1;l>0;l--)if(Math.hypot(n[l].px-s.px,n[l].py-s.py)>10){o=n[Math.min(a-1,l+1)].t;break}return r=n.map((l,c)=>({...l,t:Math.min(l.t,o)})),zm(this.S,this.cena.c,this.asp,r,this.alt)}naTela(t){let e=os(this.cena.c,t,this.asp);return{px:(e.x+1)/2*this.w,py:(1-e.y)/2*this.h,z:e.z}}perto(t){let e=null,n=44;for(let s of this.S.J){if(s.eq||s.id===this.S.dono)continue;let a=this.naTela({x:s.x,y:.1,z:s.z}),r=this.naTela({x:s.x,y:1.8,z:s.z}),o=$((t.py-r.py)/Math.max(1,a.py-r.py)),l=Math.hypot(t.px-ut(r.px,a.px,o),t.py-ut(r.py,a.py,o));l<n&&(n=l,e=s)}return e}medida(){let t=this.app.cv.getBoundingClientRect();this.w=t.width,this.h=t.height;let e=Math.min(2,devicePixelRatio||1);this.cv.width=this.w*e,this.cv.height=this.h*e,this.x.setTransform(e,0,0,e,0,0),this.asp=this.w/this.h,this.cena.tamanho(this.w,this.h),this.S&&(this.cena.cq=0)}placar(t){this.p=t;let[e,n]=t.casa?[t.eu,t.ele]:[t.ele,t.eu],[s,a]=t.casa?[t.g[0],t.g[1]]:[t.g[1],t.g[0]];ii(".placar",this.raiz).innerHTML=`<span class="tm">${lo(e,"esc")}<b>${Kc(e.s)}</b></span><strong>${s}<em>\u2013</em>${a}</strong><span class="tm"><b>${Kc(n.s)}</b>${lo(n,"esc")}</span><i>${t.min}</i>`;let r=ii(".comp3",this.raiz);if(t.comp){let o=mn(t.comp.n);r.hidden=!1,r.style.setProperty("--c",o.c),r.style.setProperty("--o",o.o),r.innerHTML=`${ni(o,"tc")}<b>${Kc(o.curto)}</b>${t.comp.fase?`<span>${Kc(t.comp.fase)}</span>`:""}`}else r.hidden=!0}diz(t,e=1500,n=""){let s=ii(".aviso",this.raiz);s.textContent=t,s.className="aviso on "+n,clearTimeout(this.ta),this.ta=setTimeout(()=>s.className="aviso "+n,e)}dica(t){let e=ii(".dica",this.raiz);e.dataset.t!==t&&(e.dataset.t=t,t&&(e.innerHTML=t),e.classList.toggle("on",!!t))}async jogar(t){this.o=t,this.voltas=t.voltas??0,this.usou=0,this.falhou=null,this.placar(t.placar),ii(".meta",this.raiz).textContent=t.meta||"",this.raiz.classList.add("on"),this.alt=0,this.mostraAlt();let e;for(;;){if(e=await this.tenta(t),e==="voltar"){this.usou++,this.voltas--;continue}if((e.r==="falta"||e.r==="penalti"||e.r==="escanteio")&&(this.seguidas=(this.seguidas||0)+1)<=2){let n=e;t={...t,lance:{...t.lance,tipo:n.r,semente:t.lance.semente*31+7>>>0,onde:n.r==="falta"?{x:n.x,z:n.z}:null},cont:!0},this.o=t;continue}break}return this.seguidas=0,this.raiz.classList.remove("on"),e.voltas=this.usou,e}async tenta(t){let e=this.S=new Vc({...t.lance});return this.trava=!0,this.fechado=!1,this.pulou=!1,this.res=null,this.pts=null,this.rastro=null,this.cena.tGol=null,this.cena.tChute=null,this.cena.festaT=null,this.cena.fx=null,this.cena.festaTipo=t.festa??t.lance.semente%5,this.mostraVolta(),await this.cena.montar(e),this.trava=!1,this.dt0=null,this.app.veu(!1),t.cont?this.diz(Ls[e.tipo],1100,"tit"):this.diz(Ls[e.tipo],1300,"tit"),e.parada&&Vt("apito"),this.tutor(),new Promise(n=>{this.fimDo=n,this.fase="jogo",this.app.laco=s=>this.quadro(s)})}mostraVolta(){let t=ii(".volta",this.raiz);t.hidden=!(this.voltas>0),t.innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg>${this.voltas}`,t.setAttribute("aria-label",`Voltar o lance, restam ${this.voltas}`)}voltar(){this.voltas<=0||this.trava||this.fase==="gol"||(Vt("volta"),hs([10,40,10]),this.sai("voltar"))}sai(t){if(!this.fimDo)return;let e=this.fimDo;this.fimDo=null,this.app.laco=null,this.trava=!0,e(t)}async pausa(){if(this.trava)return;let t=this.app.laco;if(this.app.laco=null,await this.app.menuPausa(this.o)==="sair"){this.sai({r:"abandono"}),this.raiz.classList.remove("on");return}this.dt0=null,this.app.laco=t}eventos(t){for(let e of t.ev){let n=e.j!=null?t.J[e.j]?.nome:"";switch(e.t){case"passe":Vt("passe"),this.hype(.05);break;case"chute":Vt(e.cab?"cabeca":"chute",{f:e.f}),hs(18),this.cena.tChute=t.t,this.hype(.35),ja.narra&&_o(e.par==="falta"?`${n} bateu!`:e.cab?`${n}, de cabe\xE7a!`:`${n} chutou!`,1);break;case"chega":Vt("foco");break;case"dominio":Vt("domina");break;case"quica":Vt("quica",e);break;case"trave":Vt("trave"),hs(40),this.cena.treme=.9,this.hype(.8),this.diz("Na trave!",1e3);break;case"rede":this.cena.est.balanca({x:e.x,y:e.y,z:e.z},new k(e.vx,e.vy,e.vz)),Vt("rede");break;case"gol":Vt("gol",{meu:1}),hs([30,40,80]),this.cena.treme=1,this.hype(1,1),this.cena.tGol=t.t,this.placar({...this.p,g:[this.p.g[0]+1,this.p.g[1]]}),this.diz(e.golaco?"GOLA\xC7O!":"GOL!",2600,"gol"),this.app.confete?.(this.p.eu.c),ja.narra&&_o(e.golaco?`Que gola\xE7o de ${n}!`:`Gol! Gol de ${n}!`,3);break;case"espalma":Vt("defesa"),this.hype(.5),this.diz("O goleiro espalmou!",900),hs(20);break;case"raspa":Vt("defesa");break;case"segura":Vt("segura"),this.hype(-.2);break;case"corte":Vt("corte"),this.hype(-.2);break;case"bloqueio":Vt("corte"),this.diz("Bloqueado!",800);break;case"drible":Vt("drible"),this.hype(.3),this.diz("Passou!",700),hs(14);break;case"desarme":Vt("corte"),this.hype(-.3);break;case"falta":Vt("falta"),Vt("apito"),hs(50);break;case"impedimento":Vt("apito");break;case"conduz":Vt("passe");break}}t.ev.length=0}hype(t,e){let n=this.cena.est.hype;n.value=$(e?t:n.value+t,.05,1)}quadro(t){let e=this.S,n=this.cena;this.tq=(this.tq||0)+t;let s=n.est.hype;if(s.value=ut(s.value,.3,1-Math.exp(-t*.25)),xo({on:!0,hype:s.value,abafa:this.fase==="jogo"&&e.est==="decide"&&!e.parada},t),this.fase==="jogo"){let a=e.podeAgir()&&e.est==="decide";if(n.fixa=!!this.pts,n.quadro(t,e,!0,a||e.est==="conduz"),this.eventos(e),n.I.vin=ut(n.I.vin,a&&!e.parada?.2:.12,1-Math.exp(-t*6)),n.I.sat=ut(n.I.sat,1,1-Math.exp(-t*6)),this.desenha(t,a),a&&!e.parada&&e.foco<2.2&&(this.pul=(this.pul||0)-t,this.pul<0&&(Vt("pulso"),this.pul=e.foco<1?.45:.75)),e.res)if(e.res.r==="gol")e.tFim>.95&&(this.fase="gol",this.tf=0,n.modo="festa",n.fx=null,this.fechado=!0,ii(".pular",this.raiz).hidden=!1,this.x.clearRect(0,0,this.w,this.h),this.raiz.classList.add("cine"));else{if(!this.avisou){this.avisou=!0;let o=e.res.r==="interceptado"&&e.res.bloq?"A zaga travou":Km[e.res.r]||"";this.diz(e.res.linda?"Que defesa!":o,1500,["falta","penalti","escanteio"].includes(e.res.r)?"bom":"ruim"),e.res.r==="fora"&&Vt("fora")}let r=["falta","penalti","escanteio"].includes(e.res.r);if(e.tFim>(r?1.35:1.9)){if(this.avisou=!1,!r&&this.voltas>0&&!this.espVolta){this.espVolta=!0,this.fase="parado",this.perguntaVolta();return}this.sai(e.res)}}}else if(this.fase==="gol"){this.tf+=t,n.comemora(t,e),this.eventos(e),n.I.vin=.18,n.I.sat=1;let a=[4.4,5,3.4,3.9,4.4][n.festaTipo]??3.8;(this.pulou||this.tf>a)&&(this.pulou||!n.iniciaReplay()?this.fecha():(this.fase="replay",this.rn=0,n.rp.cam=0,this.diz("Reprise",900,"rep")),this.pulou=!1)}else if(this.fase==="replay"){let a=n.replay(t);if(this.pulou||a)if(!this.pulou&&this.rn++<1){let r=n.iniciaReplay(2.2);n.rp.cam=1}else this.fecha()}else this.fase==="parado"&&n.desenha(t)}fecha(){let t=this.cena;t.modo="jogo",t.I.foco=0,this.raiz.classList.remove("cine"),ii(".pular",this.raiz).hidden=!0,this.fechado=!1,t.est.hype.value=.4,this.sai(this.S.res)}async perguntaVolta(){let t=await this.app.pergunta({tit:Km[this.S.res.r],txt:`Voc\xEA tem ${this.voltas} ${this.voltas===1?"volta":"voltas"} para refazer lances nesta partida.`,sim:"Voltar o lance",nao:"Seguir o jogo"});this.espVolta=!1,t?this.voltar2():this.sai(this.S.res)}voltar2(){Vt("volta"),this.sai("voltar")}desenha(t,e){let n=this.x,s=this.S,a=this.w,r=this.h;n.clearRect(0,0,a,r);let o=ii(".foco",this.raiz);if(o.classList.toggle("on",e&&!s.parada),e&&!s.parada){let l=$(s.foco/s.focoMax);o.firstChild.style.transform=`scaleX(${l})`,o.classList.toggle("fim",l<.28)}if(this.raiz.classList.toggle("dec",!!e),e){let l=s.cheg?{x:s.J[s.cheg.j].x,y:.4,z:s.J[s.cheg.j].z}:s.b,c=this.naTela(l),u=this.tq*1.4%1;n.strokeStyle=`rgba(215,255,62,${.75*(1-u)})`,n.lineWidth=2.5,n.beginPath(),n.arc(c.px,c.py,14+u*22,0,7),n.stroke(),this.pulsaBola>0&&(this.pulsaBola-=t*1.4,n.strokeStyle=`rgba(255,255,255,${this.pulsaBola})`,n.lineWidth=4,n.beginPath(),n.arc(c.px,c.py,20+(1-this.pulsaBola)*46,0,7),n.stroke());for(let f of s.J){if(f.eq||f.id===s.dono)continue;let d=this.naTela({x:f.x,y:2.25,z:f.z});if(d.px<-20||d.px>a+20||d.z<0){s.parada!=="penalti"&&d.z>0&&this.seta(n,f,d);continue}let h=s.impedido(f);n.font="600 11px Archivo",n.textAlign="center",n.textBaseline="alphabetic",n.lineWidth=3,n.strokeStyle="rgba(6,10,18,.7)",n.fillStyle=h?"#ffb199":f.heroi?"#d7ff3e":"#fff";let p=h?"impedido":f.nome;n.strokeText(p,d.px,d.py-(f.heroi?15:2)),n.fillText(p,d.px,d.py-(f.heroi?15:2))}}if(this.pts&&this.pts.length>1&&e){let l=this.le(this.pts);if(this.linha(n,this.pts,1,l),l){this.previa(n,l),this.rotulo(n,l);let c=l.k+(l.para??"")+(l.dentro??"");c!==this.uch&&(this.uch=c,Vt("alvo"))}}if(this.rastro){let l=this.rastro;l.t+=t,l.t>.45?this.rastro=null:this.linha(n,l.pts,1-l.t/.45,l.g)}}seta(t,e,n){let s=n.px<0?-1:1,a=s<0?16:this.w-16,r=$(n.py+30,120,this.h-160);t.fillStyle=e.heroi?"#d7ff3e":"rgba(255,255,255,.85)",t.beginPath(),t.moveTo(a+s*7,r),t.lineTo(a-s*5,r-7),t.lineTo(a-s*5,r+7),t.fill()}linha(t,e,n,s){let a=s?.k==="chute"?s.dentro?"215,255,62":"255,122,77":s?.k==="conduz"?"120,220,255":"255,255,255";t.save(),t.lineCap=t.lineJoin="round";let r=e.map(l=>[l.px,l.py]),o=()=>{t.beginPath(),t.moveTo(r[0][0],r[0][1]);for(let l=1;l<r.length-1;l++)t.quadraticCurveTo(r[l][0],r[l][1],(r[l][0]+r[l+1][0])/2,(r[l][1]+r[l+1][1])/2);t.lineTo(r[r.length-1][0],r[r.length-1][1])};o(),t.strokeStyle=`rgba(6,10,18,${.35*n})`,t.lineWidth=11,t.stroke(),o(),t.strokeStyle=`rgba(${a},${.95*n})`,t.lineWidth=5.5,t.stroke(),t.restore()}previa(t,e){let n=this.S,s=n.cheg?{x:n.J[n.cheg.j].x,y:Math.max(.11,n.cheg.y||.11),z:n.J[n.cheg.j].z}:n.b;if(e.k==="conduz")return;let a=n.previa(e,s);if(!a)return;let r=a.map(o=>this.naTela({x:o[0],y:o[1],z:o[2]})).filter(o=>o.z>.5);if(t.save(),t.setLineDash([2,9]),t.lineCap="round",t.lineWidth=3.5,t.strokeStyle="rgba(255,255,255,.85)",t.beginPath(),r.forEach((o,l)=>l?t.lineTo(o.px,o.py):t.moveTo(o.px,o.py)),t.stroke(),t.setLineDash([]),e.k==="chute"){let o=this.naTela({x:e.x,y:e.y,z:-52.5}),l=e.dentro?"#d7ff3e":"#ff7a4d";t.strokeStyle=l,t.lineWidth=2.5,t.beginPath(),t.arc(o.px,o.py,10,0,7),t.stroke(),t.beginPath();for(let[c,u]of[[1,0],[-1,0],[0,1],[0,-1]])t.moveTo(o.px+c*6,o.py+u*6),t.lineTo(o.px+c*15,o.py+u*15);t.stroke()}else{let o=e.para!=null?n.J[e.para]:null;if(o){let l=this.naTela({x:o.x,y:.02,z:o.z});t.strokeStyle="#d7ff3e",t.lineWidth=3,t.beginPath(),t.ellipse(l.px,l.py,20,9,0,0,7),t.stroke()}if(!e.alvoJ){let l=this.naTela({x:e.x,y:.02,z:e.z});t.strokeStyle="rgba(255,255,255,.9)",t.lineWidth=2,t.beginPath(),t.ellipse(l.px,l.py,13,6,0,0,7),t.stroke()}}t.restore()}rotulo(t,e){let n=this.pts[this.pts.length-1],s=this.S,a,r="",o="#fff";if(e.k==="chute")a=e.cav?"Cavadinha":"Chute",r=e.forca>.66?"bomba":e.forca>.3?"firme":"colocado",Math.abs(e.curva)>.7&&(r+=" \xB7 efeito"),e.dentro||(r="para fora"),o=e.dentro?"#d7ff3e":"#ff9a78";else if(e.k==="conduz")a="Drible",o="#8fe0ff";else{let h=e.para!=null?s.J[e.para]:null;a=e.alvoJ&&h?h.nome:"No espa\xE7o",r=e.alta?s.parada==="escanteio"?"cruzamento":"bola alta":"rasteira",h&&s.impedido(h)&&!s.parada&&(r="impedido",o="#ff9a78")}t.save(),t.font="700 15px Archivo";let l=t.measureText(a).width;t.font="500 13px Archivo";let c=r?t.measureText(r).width+8:0,u=l+c+24,f=$(n.px,u/2+8,this.w-u/2-8),d=Math.max(96,n.py-58);t.fillStyle="rgba(8,12,22,.86)",t.beginPath(),t.roundRect(f-u/2,d-15,u,30,9),t.fill(),t.textBaseline="middle",t.textAlign="left",t.fillStyle=o,t.font="700 15px Archivo",t.fillText(a,f-u/2+12,d+1),t.fillStyle="rgba(255,255,255,.78)",t.font="500 13px Archivo",r&&t.fillText(r,f-u/2+12+l+8,d+1),t.restore()}tutor(){let t=this.o.tutor,e=this.app.dicas,n="";t?n=t:this.S.parada==="falta"&&!e.falta?(e.falta=1,n="<b>Falta.</b> Trace por cima ou por fora da barreira. Devagar a bola faz mais curva."):this.S.parada==="penalti"&&!e.pen?(e.pen=1,n="<b>P\xEAnalti.</b> Trace at\xE9 o canto. Tra\xE7o r\xE1pido \xE9 mais forte e menos preciso."):this.S.parada==="escanteio"&&!e.esc?(e.esc=1,n="<b>Escanteio.</b> Trace at\xE9 um companheiro e finalize de cabe\xE7a antes de a bola chegar."):e.passe?!e.dri&&this.feitos>4?(e.dri=1,n="<b>Tra\xE7o curto \xE9 drible.</b> Toque num companheiro para ele correr ao espa\xE7o."):!e.prim&&this.feitos>7&&(e.prim=1,n="<b>De primeira.</b> Trace enquanto a bola ainda est\xE1 chegando."):(e.passe=1,n="<b>Trace a partir da bola.</b> At\xE9 um companheiro \xE9 passe. At\xE9 o gol \xE9 chute."),this.dica(n),n&&(clearTimeout(this.td),this.td=setTimeout(()=>this.dica(""),6500),this.app.salvaDicas?.())}descartar(){this.raiz.remove()}};var Qc=class extends Kn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new kn;t.deleteAttribute("uv");let e=new Se({side:rn}),n=new Se,s=new qr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new Bt(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new Nn(t,n,6),o=new fn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let l=new Bt(t,tr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Bt(t,tr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Bt(t,tr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Bt(t,tr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Bt(t,tr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new Bt(t,tr(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function tr(i){return new zi({color:0,emissive:16777215,emissiveIntensity:i})}var jc=class{constructor(t,e){this.R=t,this.q=e;let n=this.s=new Kn,s=new As(t);n.environment=s.fromScene(new Qc,.04).texture,s.dispose(),n.environmentIntensity=.42,this.cam=new dn(26,1,.1,60);let a=new bs("#fff2df",2.5);a.position.set(2.4,4.2,3.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-2,right:2,top:2.6,bottom:-1,far:12}),a.shadow.bias=-4e-4,a.shadow.normalBias=.02,this.con=new bs("#9fc4ff",1.6),this.con.position.set(-3,2.6,-2.8),n.add(a,this.con,new Js("#c8d6ea","#2a3038",.55)),this.fu=new Bt(new Fe(2,2),new pn({depthWrite:!1,depthTest:!1,uniforms:{a:{value:new Ut("#0b1017")},b:{value:new Ut("#1b2a3c")},as:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 a,b;uniform float as;void main(){vec2 p=(u-vec2(.5,.66))*vec2(as,1.);float d=length(p);vec3 c=mix(b,a,smoothstep(.02,.62,d));float l=step(.5,fract((u.x*as+u.y*.42)*7.))*.035*(1.-smoothstep(.1,.7,d));c+=b*l*3.;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})),this.fu.frustumCulled=!1,this.fu.renderOrder=-5,n.add(this.fu);let r=new Bt(new qs(3,40),new Vr({opacity:.42}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,n.add(r),this.t=0,this.giro=0,this.vg=0,this.modo="corpo"}cor(t){this.fu.material.uniforms.b.value.set(t);let e={};this.fu.material.uniforms.b.value.getHSL(e),this.fu.material.uniforms.b.value.setHSL(e.h,Math.min(e.s,.62),$(e.l,.1,.26))}mostra(t){let e=JSON.stringify([t.dna,t.kit?.n,t.num,t.nome,t.idade,t.gol,t.chuteira]);return this.k===e?(t.cor&&this.cor(t.cor),this.pronto):(this.k=e,this.pronto=this.troca(t))}async troca(t){this.ac=null;let e=this.ver=(this.ver||0)+1,n=await Ka.criar({dna:t.dna,idade:t.idade||20,kit:t.kit,num:t.num,nome:t.nome,goleiro:t.gol,chuteira:t.chuteira??cn(t.nome||"a")%8,niveis:[0],tamPele:1024,tamKit:1024,sombra:!0,recebe:!0,expr:!0});if(e!==this.ver){n.descartar();return}this.j&&(this.s.remove(this.j.grupo),this.j.descartar()),this.j=n,this.a=new Ja(n),this.s.add(n.grupo);for(let s=0;s<40;s++)this.a.passo(1/60,this.e());t.kit&&this.cor(t.cor||t.kit.c[0])}async retrato(t,e=168){if(await this.mostra(t),!this.j)return null;let n=this.k+(t.cor||"");if(this.fk===n)return this.fr;let s=this.R,a=s.domElement,r=s.getPixelRatio(),o=this.cam,l=this.giro;this.giro=-.22;for(let d=0;d<30;d++)this.a.passo(1/60,{...this.e(),sorri:.35});let c=this.j.b.cabeca.getWorldPosition(new k);o.aspect=1,o.position.set(c.x,c.y+.1,c.z+1.06),o.lookAt(c.x,c.y+.085,c.z),o.updateProjectionMatrix(),t.cor&&this.cor(t.cor),s.setRenderTarget(null),s.toneMapping=Ga,s.toneMappingExposure=1.08;let u=Math.min(e,a.width,a.height);s.setViewport(0,0,u/r,u/r),s.setScissor(0,0,u/r,u/r),s.setScissorTest(!0),this.fu.material.uniforms.as.value=1,s.render(this.s,o);let f=document.createElement("canvas");return f.width=f.height=e,f.getContext("2d").drawImage(a,0,a.height-u,u,u,0,0,e,e),s.setScissorTest(!1),s.setViewport(0,0,a.width/r,a.height/r),this.giro=l,this.cd=this.cy=void 0,this.fk=n,this.fr=f.toDataURL("image/webp",.86)}e(){return{x:0,y:0,z:0,yaw:this.giro,vx:0,vz:0,sorri:this.modo==="rosto"?.25:.1,olha:null,ergue:.04,acao:this.ac&&this.ac.t<this.ac.dur?this.ac:null}}vibra(){this.ac={clipe:"vibra",t:0,dur:1.55,ent:.2}}quadro(t,e,n){this.t+=t,Cs.value.x=this.t,ho.value=.16;let s=this.cam,a=e/n;s.aspect=a,this.fu.material.uniforms.as.value=a;let r=this.modo==="rosto",o=this.modo==="busto"&&a<1,l=o?4.6:r?a<1?2:1.8:a<1?5.9:5.2,c=o?.98:r?a<1?1.4:1.62:a<1?.6:.86;this.cd=this.cd===void 0?l:this.cd+(l-this.cd)*Math.min(1,t*5),this.cy=this.cy===void 0?c:this.cy+(c-this.cy)*Math.min(1,t*5);let u=a>1.2?this.lado??0:0;s.position.set(u,this.cy+(r?.03:.42),this.cd),s.lookAt(u,this.cy,0),s.updateProjectionMatrix(),this.seg||(this.giro+=this.vg*t,this.vg*=Math.exp(-t*3),this.giro+=(Math.sin(this.t*.35)*.22-this.giro)*Math.min(1,t*.7)),this.ac&&(this.ac.t+=t),this.a&&this.a.passo(t,this.e());let f=this.R;f.setRenderTarget(null),f.toneMapping=Ga,f.toneMappingExposure=1.02,f.render(this.s,s)}arrasta(t){let e=0;t.addEventListener("pointerdown",s=>{this.seg=!0,e=s.clientX,t.setPointerCapture?.(s.pointerId)}),t.addEventListener("pointermove",s=>{if(!this.seg)return;let a=(s.clientX-e)*.012;e=s.clientX,this.giro+=a,this.vg=a*30});let n=()=>this.seg=!1;t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}};var mh={};z0(mh,{ajustes:()=>ph,casa:()=>R0,clube:()=>I0,desafios:()=>zM,fimCarreira:()=>FM,fimTemporada:()=>NM,historia:()=>RM,jogador:()=>P0,mercado:()=>UM,nova:()=>E0,pos:()=>DM,pre:()=>CM,rapido:()=>fh,tabela:()=>C0,titulo:()=>Od,treina:()=>N0,treino:()=>D0});var sM={br:["Caio,Igor,Wesley,Matheus,Kau\xE3,Luan,Davi,Ruan,Breno,Yago,Thiago,Victor,Jo\xE3o Pedro,Gustavo,Renan,Pablo,Vin\xEDcius,Rodrigo,Felipe,Everton,Murilo,\xCDtalo,Kaique,Alan,Leandro,Samuel,Enzo,Ot\xE1vio,Rafael,Danilo,Wendel,Bruno,Marcos,Emerson,Hugo,Nathan,Lucas,Arthur,Ryan,Erick","Silva,Santos,Oliveira,Souza,Lima,Pereira,Ferreira,Costa,Rodrigues,Almeida,Nascimento,Alves,Carvalho,Ara\xFAjo,Ribeiro,Barbosa,Rocha,Dias,Moreira,Cardoso,Teixeira,Correia,Cavalcanti,Batista,Freitas,Vieira,Monteiro,Mendes,Barros,Nunes,Moura,Ramos,Campos,Azevedo,Pinheiro,Brand\xE3o,Siqueira,Tavares,Bezerra,Fontes"],es:["Mateo,Santiago,Lautaro,Facundo,Nicol\xE1s,Thiago,Bruno,Joaqu\xEDn,Agust\xEDn,Tom\xE1s,Franco,Gonzalo,Iv\xE1n,Emiliano,Rodrigo,Sebasti\xE1n,Mat\xEDas,Ramiro,Lucas,Juan,Diego,\xC1lvaro,Pablo,Sergio,Hugo,Adri\xE1n,Marcos,\xC1ngel,Kevin,Brian","Gonz\xE1lez,Rodr\xEDguez,Fern\xE1ndez,L\xF3pez,Mart\xEDnez,Sosa,Romero,D\xEDaz,\xC1lvarez,Ben\xEDtez,Acosta,Medina,Herrera,Su\xE1rez,Aguirre,Gim\xE9nez,Guti\xE9rrez,Pereyra,Rojas,Molina,Castro,Ortiz,Silva,N\xFA\xF1ez,Luna,Cabrera,R\xEDos,Morales,Godoy,Peralta,Vera,Quiroga,Navarro,Ibarra,Vargas,Paredes"],pt:["Tiago,Jo\xE3o,Diogo,R\xFAben,Gon\xE7alo,Francisco,Tom\xE1s,Afonso,Rodrigo,Pedro,Nuno,Miguel,Andr\xE9,Bernardo,Duarte,Martim,Rafael,Vasco,Sim\xE3o,H\xE9lder","Silva,Santos,Ferreira,Pereira,Costa,Martins,Sousa,Fernandes,Gomes,Lopes,Marques,Almeida,Pinto,Teixeira,Moreira,Neves,Matos,Fonseca,Coelho,Rocha,Esteves,Leit\xE3o,Vaz,Carri\xE7o"],en:["Jack,Harry,Oliver,George,Charlie,Alfie,Mason,Callum,Reece,Jude,Tyler,Liam,Connor,Lewis,Ethan,Noah,Kieran,Jamie,Ben,Aaron,Marcus,Jordan,Declan,Cole,Dylan,Isaac","Smith,Jones,Taylor,Brown,Williams,Wilson,Johnson,Davies,Walker,Wright,Thompson,Evans,White,Hughes,Edwards,Green,Hall,Wood,Harris,Clarke,Turner,Cooper,Ward,Morris,Baker,Palmer,Bennett,Foster,Reid,Marsh"],fr:["Lucas,Hugo,Th\xE9o,Enzo,Mathis,Nathan,Adrien,Kylian,Yanis,Ibrahim,Moussa,K\xE9vin,Antoine,Maxence,Bradley,Warren,Rayan,Axel,Lo\xEFc,Amadou,Jules,D\xE9sir\xE9","Martin,Bernard,Dubois,Thomas,Robert,Petit,Durand,Leroy,Moreau,Simon,Laurent,Michel,Garcia,Traor\xE9,Diallo,Kon\xE9,Camara,Diarra,Fofana,Mendy,Bamba,Lacroix,Girard,Fontaine,Chevalier,Barbier"],de:["Lukas,Jonas,Leon,Finn,Paul,Felix,Maximilian,Niklas,Tim,Julian,Moritz,Florian,Jan,Tom,Nico,Marvin,Kai,Robin,Dennis,Emre","M\xFCller,Schmidt,Schneider,Fischer,Weber,Wagner,Becker,Schulz,Hoffmann,Koch,Richter,Klein,Wolf,Neumann,Schwarz,Braun,Kr\xFCger,Hartmann,Lange,Werner,Krause,Lehmann,Kaiser,Vogt"],it:["Lorenzo,Matteo,Alessandro,Federico,Davide,Nicol\xF2,Riccardo,Simone,Andrea,Marco,Luca,Tommaso,Gabriele,Giacomo,Samuele,Filippo,Edoardo,Pietro","Rossi,Russo,Ferrari,Esposito,Bianchi,Romano,Colombo,Ricci,Marino,Greco,Bruno,Gallo,Conti,De Luca,Mancini,Costa,Giordano,Rizzo,Lombardi,Moretti,Barbieri,Fontana,Santoro,Mariani"],ar:["Mohammed,Abdullah,Salem,Fahad,Khalid,Yasser,Omar,Hassan,Ali,Nawaf,Saud,Turki,Youssef,Karim,Ayoub,Achraf,Bilal,Hamza","Al-Dawsari,Al-Shehri,Al-Ghamdi,Al-Qahtani,Al-Harbi,Al-Otaibi,Al-Zahrani,Al-Faraj,Benali,Haddad,Mansouri,Amrani,Ziani,Saidi,Bouzid,Tahiri,Khalil,Nasser"],af:["Emmanuel,Samuel,Ibrahim,Moses,Victor,Kelechi,Chidera,Kwame,Kofi,Sadio,Cheikh,Mamadou,Ousmane,Wilfried,Serge,Franck,Joel,Abdoulaye","Okafor,Adeyemi,Mensah,Boateng,Diop,Ndiaye,Traor\xE9,Kon\xE9,Osei,Balogun,Eze,Tour\xE9,Keita,Sarr,Mbemba,Onana,Kouassi,Owusu,Sow,Ciss\xE9"],ln:["Daan,Sem,Lars,Milan,Jesper,Emil,Oskar,Viktor,Mikkel,Erik,Jakob,Nils,Filip,Luka,Marko,Ivan,Dejan,Tom\xE1\u0161,Jan,Piotr","de Jong,Jansen,Visser,Bakker,Hansen,Nielsen,Larsen,Johansson,Lindberg,Berg,Kova\u010D,Petrovi\u0107,Horvat,Nov\xE1k,Kowalski,Nowak,Mari\u0107,Babi\u0107,Svensson,Andersen"],as:["Takumi,Ren,Haruto,Yuki,Kaoru,Daichi,Sota,Min-jae,Ji-sung,Seung-ho,Woo-young,Jun-ho,Tae-yang,Hiroki,Shun","Tanaka,Suzuki,Sato,Yamada,Ito,Nakamura,Kobayashi,Kato,Kim,Lee,Park,Choi,Jung,Hwang,Cho,Mori,Endo"]},dd={BRA:"br",POR:"pt",ANG:"pt",CPV:"pt",ENG:"en",USA:"en",CAN:"en",SCO:"en",WAL:"en",IRL:"en",AUS:"en",NIR:"en",FRA:"fr",BEL:"fr",GER:"de",AUT:"de",SUI:"de",ITA:"it",KSA:"ar",EGY:"ar",MAR:"ar",ALG:"ar",TUN:"ar",QAT:"ar",IRN:"ar",NGA:"af",GHA:"af",CIV:"af",SEN:"af",CMR:"af",MLI:"af",COD:"af",RSA:"af",JPN:"as",KOR:"as",CHN:"as",NED:"ln",DEN:"ln",SWE:"ln",NOR:"ln",POL:"ln",CZE:"ln",CRO:"ln",SRB:"ln",UKR:"ln",TUR:"ar",GRE:"it"};function Zm(i,t){let[e,n]=sM[dd[i]||"es"],s=t.de(e.split(",")),a=t.de(n.split(","));return(dd[i]==="br"||dd[i]==="pt")&&t()<.42?[s+" "+a,(t()<.6,s)]:[s+" "+a,a]}var Ds={BRA:"Brasil",ARG:"Argentina",FRA:"Fran\xE7a",ENG:"Inglaterra",ESP:"Espanha",POR:"Portugal",GER:"Alemanha",ITA:"It\xE1lia",NED:"Holanda",BEL:"B\xE9lgica",CRO:"Cro\xE1cia",URU:"Uruguai",COL:"Col\xF4mbia",MAR:"Marrocos",SEN:"Senegal",JPN:"Jap\xE3o",KOR:"Coreia do Sul",USA:"Estados Unidos",MEX:"M\xE9xico",SUI:"Su\xED\xE7a",DEN:"Dinamarca",SWE:"Su\xE9cia",NOR:"Noruega",POL:"Pol\xF4nia",AUT:"\xC1ustria",TUR:"Turquia",UKR:"Ucr\xE2nia",SRB:"S\xE9rvia",NGA:"Nig\xE9ria",GHA:"Gana",CIV:"Costa do Marfim",ALG:"Arg\xE9lia",EGY:"Egito",CMR:"Camar\xF5es",ECU:"Equador",PAR:"Paraguai",CHI:"Chile",PER:"Peru",VEN:"Venezuela",BOL:"Bol\xEDvia",AUS:"Austr\xE1lia",CAN:"Canad\xE1",SCO:"Esc\xF3cia",WAL:"Pa\xEDs de Gales",CZE:"Tch\xE9quia",GRE:"Gr\xE9cia",KSA:"Ar\xE1bia Saudita",TUN:"Tun\xEDsia",COD:"RD Congo",MLI:"Mali",RSA:"\xC1frica do Sul",IRL:"Irlanda"};var er=2027,fd=["GOL","LD","ZAG","ZAG","LE","VOL","MC","MEI","PD","PE","ATA"],pi={GOL:0,LD:1,LE:1,ZAG:1,VOL:2,MC:2,MEI:2,PD:3,PE:3,ATA:3},pd={GOL:"Goleiro",LD:"Lateral direito",LE:"Lateral esquerdo",ZAG:"Zagueiro",VOL:"Volante",MC:"Meio-campista",MEI:"Meia",PD:"Ponta direita",PE:"Ponta esquerda",ATA:"Atacante"},aM={BRA2:63,SUL:69,ENG1:74,ESP1:74,GER1:74,FRA1:73,POR1:70};var rM={BRA1:"BRA",BRA2:"BRA",ENG1:"ENG",ESP1:"ESP",ITA1:"ITA",GER1:"GER",FRA1:"FRA",POR1:"POR",ARG1:"ARG",SAU1:"KSA",USA1:"USA"},oM={PEN:"URU",NAC:"URU",OLI:"PAR",CCP:"PAR",LIB:"PAR",UCH:"CHI",LDU:"ECU",IDV:"ECU",BSC:"ECU",BOL:"BOL",STR:"BOL",UNI:"PER",ALI:"PER",AJA:"NED",PSV:"NED",FEY:"NED",CLB:"BEL",GAL:"TUR",FEN:"TUR",BES:"TUR",TRA:"TUR",CEL:"SCO",AEK:"GRE",OLY:"GRE",SAL:"AUT",KOB:"DEN",SLP:"CZE",DZG:"CRO",EST:"SRB",SHK:"UKR",YBO:"SUI"},nr=class{constructor(t,e=7){this.D=t,this.sem=e,this.ano=er,this.id=0,this.el=new Map,this.ligaDe={},this.ligas={};for(let s of t.ligas){this.ligas[s.id]={...s,clubes:[...s.clubes]};for(let a of s.clubes)this.ligaDe[a]=s.id}let n=he(e);for(let s of t.ligas)for(let a of s.clubes){let r=(t.j[a]||[]).map((c,u)=>this.real(c,a,u)),o=this.paisDe(a),l=r.length>=11?null:(aM[s.id]||70)+n.gauss()*2.4+(r.length,0);this.el.set(a,r),this.completa(a,r,o,l,n)}this.medias(),this.f0={...this.fo}}paisDe(t){return rM[this.ligaDe[t]]||oM[this.D.clubes[t].s]||(this.ligaDe[t]==="SUL"?"COL":"NED")}real(t,e,n){let[s,a,r,o,l,c,u,f,d]=t,h=he(cn(s+l+e)),p=er-l,v=p<19?h.faixa(5,17):p<22?h.faixa(2,11):p<25?h.faixa(0,6):0;return{id:e+"-"+n,n:s,c:a||md(s),p:r,u:o,a:l,h:c||181,e:u||"D",f,t:Math.min(95,f+v),num:d,real:1,sem:cn(s+l)}}novo(t,e,n,s,a,r,o){let[l,c]=Zm(n,o),u="n"+this.id++;return{id:u,n:l,c,p:e,u:n,a:r,h:Math.round((e==="GOL"||e==="ZAG"?187:e==="ATA"?183:177)+o.gauss()*4),e:o()<(e==="LE"||e==="PE"?.7:.18)?"E":"D",f:Math.round(s),t:Math.round(Math.max(s,a)),sem:cn(l+r+u)}}completa(t,e,n,s,a){let r={};for(let c of[...fd,"GOL","ZAG","MC","ATA","PD","VOL","LD","MEI","PE","LE","ZAG"])r[c]=(r[c]||0)+1;for(let c of e)r[c.p]&&r[c.p]--;let o=s??this.mediaDe(e),l=0;for(let c in r){let u=s==null&&e.filter(f=>pi[f.p]===pi[c]).length>=[2,7,6,5][pi[c]]?0:r[c];for(let f=0;f<u;f++){let d=f===0,h=a.int(18,33),p=o+a.gauss()*2.6-(d?0:4.5)-(h<21?3:0);e.push(this.novo(t,c,a()<.82?n:a.de(["ARG","URU","COL","BRA","POR","ESP","FRA","NGA","PAR"]),$(p,48,88),p+(h<23?a.faixa(2,11):0),this.ano-h,a)),l++}}return l}mediaDe(t){let e=t.map(n=>n.f).sort((n,s)=>s-n).slice(0,14);return e.length?e.reduce((n,s)=>n+s,0)/e.length:66}onze(t,e){let n=[...this.el.get(t)].filter(a=>a.id!==e).sort((a,r)=>r.f-a.f),s=[];for(let a of fd){let r=n.findIndex(l=>l.p===a);r<0&&(r=n.findIndex(l=>pi[l.p]===pi[a])),r<0&&(r=n.findIndex(l=>l.p!=="GOL")),r<0&&(r=0);let o=n.splice(r,1)[0];o&&s.push({...o,vaga:a})}return s}medias(){this.fo={};for(let t of this.el.keys()){let e=this.onze(t);this.fo[t]=e.reduce((n,s)=>n+s.f,0)/Math.max(1,e.length)}}forca(t){return this.fo[t]??70}avanca(){let t=he(this.sem*131+this.ano*7919);this.ano++;let e=this.ano;for(let[a,r]of this.el){let o=this.f0[a]*.6+this.mediaDe(r)*.4-1.5,l=this.paisDe(a);for(let c=0;c<r.length;c++){let u=r[c],f=e-u.a;if(f>=40||f>=34&&t()<(f-33)*.17+(u.p==="GOL"?-.12:0)){let d=t.int(17,19),h=o-t.faixa(9,15);r[c]=this.novo(a,u.p,t()<.84?l:t.de(["BRA","ARG","FRA","POR","NGA","SEN","ESP","COL","NED","CRO"]),$(h,46,78),$(o+t.gauss()*4.6+(t()<.04?6:0),50,95),e-d,t);continue}f<=24?u.f+=(u.t-u.f)*t.faixa(.14,.3):f<=30?u.f+=t.gauss()*.6+(u.t-u.f)*.12:u.f-=t.faixa(.3,1.5)*(1+(f-31)*.18)*(u.p==="GOL"?.55:1),u.f=$(u.f,45,95)}}this.medias();let n=[...this.el.keys()],s=[];for(let a of n)for(let r of this.el.get(a))e-r.a<33&&r.f>this.fo[a]+3.2&&t()<.42&&s.push([r,a]);s.sort((a,r)=>r[0].f-a[0].f),this.mov=[];for(let[a,r]of s.slice(0,190)){let o=n.filter(d=>d!==r&&this.fo[d]>a.f-3.5&&this.fo[d]<a.f+3&&this.fo[d]>this.fo[r]+1.5&&!["BRA2"].includes(this.ligaDe[d]));if(!o.length)continue;let l=t.de(o),c=this.el.get(l),u=c.filter(d=>d.p===a.p).sort((d,h)=>d.f-h.f)[0];if(!u||u.f>a.f)continue;let f=this.el.get(r);c[c.indexOf(u)]=a,f[f.indexOf(a)]=u,delete a.num,delete u.num,this.mov.length<40&&this.mov.push([a.n,r,l,Math.round(a.f)])}this.medias()}ate(t,e){for(;this.ano<t;){let n=e?.[this.ano];n&&this.troca(n),this.avanca()}}troca([t,e]){let n=this.ligas.BRA1.clubes,s=this.ligas.BRA2.clubes;for(let a=0;a<t.length;a++){let r=t[a],o=e[a];!n.includes(o)||!s.includes(r)||(n[n.indexOf(o)]=r,s[s.indexOf(r)]=o,this.ligaDe[r]="BRA1",this.ligaDe[o]="BRA2")}}selecao(t){let e=[];for(let[a,r]of this.el)for(let o of r)o.u===t&&e.push({...o,cl:a});e.sort((a,r)=>r.f-a.f);let n=[],s={GOL:2,LD:2,LE:2,ZAG:4,VOL:2,MC:3,MEI:2,PD:2,PE:2,ATA:3};for(let a of e)s[a.p]>0&&(s[a.p]--,n.push(a));return n}forcaSel(t){this.fs??={};let e=t+this.ano;if(this.fs[e])return this.fs[e];let n=this.selecao(t),s=[...n],a=[];for(let o of fd){let l=s.findIndex(c=>c.p===o);l>=0&&a.push(s.splice(l,1)[0])}let r=a.length>=8?a.reduce((o,l)=>o+l.f,0)/a.length-(11-a.length)*.8:66+cn(t)%6;return this.fs[e]=r}};function md(i){let t=i.split(" ");return t.length<2?i:t[t.length-1]}function Qm(i){let t=i.f,e=pi[i.p],n=he(i.sem||1),s=a=>$(Math.round(t+a+n.gauss()*3),30,99);return e===0?{gol:Math.round(t),vel:s(-22),fin:s(-40),pas:s(-14),dri:s(-34),cur:s(-34),frz:s(-4),cab:s(-24),fol:60,frc:s(-10),des:s(-40)}:e===1?{vel:s(i.p==="ZAG"?-7:2),fin:s(-24),pas:s(-6),dri:s(i.p==="ZAG"?-16:-5),cur:s(-14),frz:s(-6),cab:s(i.p==="ZAG"?3:-10),fol:65,frc:s(-8),des:s(3),gol:20}:e===2?{vel:s(-6),fin:s(-9),pas:s(4),dri:s(-1),cur:s(0),frz:s(-2),cab:s(-10),fol:68,frc:s(-3),des:s(i.p==="VOL"?2:-10),gol:20}:{vel:s(3),fin:s(i.p==="ATA"?4:-1),pas:s(-5),dri:s(i.p==="ATA"?-1:4),cur:s(0),frz:s(1),cab:s(i.p==="ATA"?2:-12),fol:70,frc:s(1),des:s(-28),gol:20}}function ir(i,t,e,n){let s=(i-t)*.052+(e?.16:0),a=r=>{let o=0,l=Math.exp(-r),c=l,u=n();for(;u>c&&o<9;)o++,l*=r/o,c+=l;return o};return[a(1.32*Math.exp(s)),a(1.18*Math.exp(-s))]}function th(i,t=1){let e=[...i];e.length%2&&e.push(null);let n=e.length,s=[];for(let a=0;a<n-1;a++){let r=[];for(let o=0;o<n/2;o++){let l=e[o],c=e[n-1-o];l&&c&&r.push((a+o)%2?[l,c]:[c,l])}s.push(r),e.splice(1,0,e.pop())}return t>1?[...s,...s.map(a=>a.map(([r,o])=>[o,r]))]:s}var sr=()=>[0,0,0,0,0,0,0];function eh(i,t,e,n,s){let a=i[t]??=sr(),r=i[e]??=sr();a[1]++,r[1]++,a[5]+=n,a[6]+=s,r[5]+=s,r[6]+=n,n>s?(a[0]+=3,a[2]++,r[4]++):n<s?(r[0]+=3,r[2]++,a[4]++):(a[0]++,r[0]++,a[3]++,r[3]++)}var Wi=i=>Object.keys(i).sort((t,e)=>{let n=i[t],s=i[e];return s[0]-n[0]||s[2]-n[2]||s[5]-s[6]-(n[5]-n[6])||s[5]-n[5]||(t<e?-1:1)});function ar(i,t,e){let n=0,s=0,a=(i-t)*.004;for(let r=0;r<5;r++)e()<.75+a&&n++,e()<.75-a&&s++;for(;n===s;)e()<.74+a&&n++,e()<.74-a&&s++;return[n,s]}function jm(i,t,e,n,s=!0){let[a,r]=ir(e(i),e(t),!s,n);if(a!==r)return{v:a>r?i:t,g:[a,r]};let o=ar(e(i),e(t),n);return{v:o[0]>o[1]?i:t,g:[a,r],p:o}}function nh(i,t){let e=[...i];for(let n=e.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}function gd(i,t,e,n){let s=[...i].sort((r,o)=>e(o)-e(r)),a=Array.from({length:t},()=>[]);for(let r=0;r<s.length/t;r++)nh(s.slice(r*t,r*t+t),n).forEach((o,l)=>a[l].push(o));return a}var rr=[[[0,3],[1,2]],[[0,2],[3,1]],[[1,0],[2,3]]];function vd(i,t){let e=i.map(Wi),n=[...e.map(a=>a[0]),...e.map(a=>a[1])],s=e.map((a,r)=>[a[2],i[r][a[2]]]).sort((a,r)=>r[1][0]-a[1][0]||r[1][5]-r[1][6]-(a[1][5]-a[1][6])||r[1][5]-a[1][5]);for(let a of s){if(n.length>=t)break;n.push(a[0])}return n.slice(0,t)}function xd(i,t){let e=[...i],n=e.length,s=[];for(let a=0;a<n/2;a++)s.push([e[a],e[n-1-a]]);return s}var Ci=i=>({32:"16 avos de final",16:"Oitavas de final",8:"Quartas de final",4:"Semifinal",2:"Final"})[i]||"Primeira fase";var sa={fin:"Finaliza\xE7\xE3o",frc:"For\xE7a do chute",cur:"Efeito",pas:"Passe",dri:"Drible",vel:"Velocidade",cab:"Cabeceio",frz:"Frieza",fol:"Foco"},i0={fin:"Menos erro na dire\xE7\xE3o do chute",frc:"Bola mais r\xE1pida, goleiro com menos tempo",cur:"Mais curva poss\xEDvel no chute e no passe",pas:"Passe chega onde voc\xEA tra\xE7ou",dri:"Mais chance de passar pelo marcador",vel:"Arrancadas e corridas mais r\xE1pidas",cab:"Cabe\xE7ada mais forte e precisa",frz:"Erra menos com marcador por perto",fol:"Mais tempo de c\xE2mera lenta"},Ns={ATA:{fin:.28,cab:.12,vel:.14,frz:.14,frc:.1,dri:.08,pas:.06,cur:.04,fol:.04},PD:{vel:.22,dri:.22,fin:.14,cur:.12,pas:.12,frz:.08,frc:.05,cab:.01,fol:.04},MEI:{pas:.26,cur:.13,dri:.15,frz:.14,fin:.11,fol:.08,vel:.07,frc:.05,cab:.01},MC:{pas:.3,frz:.14,fol:.12,dri:.12,vel:.1,frc:.08,fin:.07,cur:.06,cab:.01},LD:{vel:.25,pas:.22,cur:.17,dri:.14,fol:.08,frz:.07,frc:.04,fin:.02,cab:.01}};Ns.PE=Ns.PD;Ns.LE=Ns.LD;var s0=["ATA","PE","PD","MEI","MC","LE","LD"],lM=(i,t)=>{let e=Ns[t],n=0;for(let s in e)n+=i[s]*e[s];return Math.round(n)},bo=i=>i<60?1:i<70?2:i<80?3:i<88?5:i<94?8:12,sh=["F\xE1cil","Normal","Dif\xEDcil","Lenda"],t0={BRA:"Copa do Brasil",ENG:"Copa da Inglaterra",ESP:"Copa do Rei",ITA:"Copa da It\xE1lia",GER:"Copa da Alemanha",FRA:"Copa da Fran\xE7a",POR:"Ta\xE7a de Portugal",ARG:"Copa Argentina",KSA:"Copa Saudita",USA:"Copa dos Estados Unidos"},Mo={SA:"Libertadores",EU:"Liga dos Campe\xF5es"},yo={SA:{BRA1:7,ARG1:7,SUL:18},EU:{ENG1:5,ESP1:4,ITA1:4,GER1:4,FRA1:3,POR1:2,EUR:10}},ah=i=>["BRA1","BRA2","ARG1","SUL"].includes(i)?"SA":["SAU1","USA1"].includes(i)?null:"EU",Us=i=>"S:"+i;function a0(i){let t=he(i.sem),e=Ns[i.pos],n={},s=Math.max(...Object.values(e));for(let r in sa)n[r]=Math.round(45+e[r]/s*9+t.faixa(-2,2)+(i.legado||0));n.fol+=4;let a={v:1,sem:i.sem,ano:er,dif:i.dif??1,curta:i.curta!==!1,eu:{nome:i.nome,camisa:i.camisa||md(i.nome),pais:i.pais,pos:i.pos,pe:i.pe||"D",alt:i.alt||178,nasc:er-16,dna:i.dna,at:n,num:i.num||19,chut:i.chut??0},clube:i.clube,contrato:{ate:er+2,sal:0},pe:4,moral:55,energia:100,forma:0,din:0,voltas:3,equipe:{fisio:0,treino:0,mente:0},rep:4,hist:[],trofeus:[],premios:[],avisos:[],sd:{},tot:{j:0,g:0,a:0,sel:0,sg:0},gan:i.legado?{legado:i.legado}:{},legado:i.legado||0};return a.contrato.sal=Td(a),a}var Qe=i=>i.ano-i.eu.nasc,Xn=i=>lM(i.eu.at,i.eu.pos),Td=i=>Math.round(9*Math.exp((Xn(i)-50)*.108)*(1+(i.rep||0)*.006))*1e3,lr=i=>i>=1e6?`R$ ${(i/1e6).toFixed(i>=1e7?0:1).replace(".",",")} mi`:i<1e3?"R$ 0":`R$ ${Math.round(i/1e3)} mil`;function rh(i,t){let e=new nr(i,t.sem%1e5);return e.ate(t.ano,t.sd),e}var Cn=(i,t)=>t.startsWith?.("S:")?Ds[t.slice(2)]||t.slice(2):i.D.clubes[t].n,Fn=(i,t)=>t.startsWith?.("S:")?i.D.sel[t.slice(2)]:i.D.clubes[t],zn=(i,t)=>t.startsWith?.("S:")?i.forcaSel(t.slice(2)):i.forca(t);function aa(i,t){let e=Xn(i)-t.forca(i.clube)+(i.moral-55)*.06;return e<-11?0:e<-4?1:e<3?2:3}var wd=["Promessa","Rota\xE7\xE3o","Titular","Craque do time"];function e0(i,t){let e=i.eu.pais;if(!t.D.sel[e])return!1;let n=t.selecao(e).filter(a=>pi[a.p]===pi[i.eu.pos]),s=Math.min(...n.map(a=>a.f),90);return n.length<4||Xn(i)>=s-1.5}function Ad(i,t){let e=he(i.sem+i.ano*37),n=t.ligaDe[i.clube],s=t.ligas[n].clubes,a=d=>zn(t,d),r=i.T={liga:n,tab:{},rd:0,copa:null,cont:null,sel:null,art:{},est:{j:0,g:0,a:0,n:0,nn:0,mv:0},ix:0,cal:[],res:[]};for(let d of s)r.tab[d]=sr();let o=i.curta||s.length>22?1:2,l=(s.length%2?s.length:s.length-1)*o;r.turnos=o,r.N=l;for(let d=0;d<l;d++)r.cal.push({t:"liga",r:d,q:(d+.5)/l});let c=t.ligas[n].pais,u=t.paisDe(i.clube);if(t0[u]){let d=[...s];u==="BRA"&&(d=[...t.ligas.BRA1.clubes,...t.ligas.BRA2.clubes]);let h=d.length>=32?32:16;d.sort((v,m)=>(m===i.clube)-(v===i.clube)||a(m)-a(v)),d=nh(d.slice(0,h),e),r.copa={n:t0[u],at:d,fase:h,vivo:!0,h:[]},(h===32?[.1,.27,.47,.7,.93]:[.18,.4,.66,.93]).forEach((v,m)=>r.cal.push({t:"copa",f:m,q:v}))}let f=ah(n);if(f){let d=cM(i,t,f);if(d.includes(i.clube)){let h=gd(d,8,a,e);r.cont={n:Mo[f],re:f,G:h,tab:h.map(p=>Object.fromEntries(p.map(v=>[v,sr()]))),fase:"g",vivo:!0,at:null,h:[]},[.14,.24,.34].forEach((p,v)=>r.cal.push({t:"cont",f:v,q:p})),[.55,.64,.78,.97].forEach((p,v)=>r.cal.push({t:"contM",f:v,q:p}))}}if(t.D.sel[i.eu.pais]){[.2,.6].forEach((h,p)=>r.cal.push({t:"amis",f:p,q:h}));let d=i.ano%4===2?"copa":i.ano%4===0?"cont":null;d&&[1.01,1.02,1.03,1.04,1.05,1.06,1.07,1.08].slice(0,d==="copa"?8:6).forEach((h,p)=>r.cal.push({t:"selT",f:p,q:h,tor:d}))}return r.cal.sort((d,h)=>d.q-h.q),i}function cM(i,t,e){let n=i.vagas?.[e];if(n)return n;let s=[];for(let a in yo[e])s.push(...[...t.ligas[a].clubes].sort((r,o)=>t.forca(o)-t.forca(r)).slice(0,yo[e][a]));return s}var _d=["BRA","ARG","URU","COL","CHI","PAR","PER","ECU","VEN","BOL","USA","MEX","CAN"],yd=["FRA","ENG","ESP","POR","GER","ITA","NED","BEL","CRO","SUI","DEN","SWE","NOR","POL","AUT","TUR","UKR","SRB","SCO","WAL","CZE","GRE","IRL"],Md=["MAR","SEN","NGA","GHA","CIV","ALG","EGY","CMR","TUN","COD","MLI","RSA"],bd=["JPN","KOR","AUS","KSA"];function hM(i,t,e){let n=i.eu.pais,s=he(i.sem+i.ano*91),a=u=>zn(t,u),r,o;if(e==="copa")r=[..._d,...yd,...Md,...bd].filter(u=>t.D.sel[u]),o="Copa do Mundo";else{let u=[["Copa Am\xE9rica",_d],["Eurocopa",yd],["Copa Africana",Md],["Copa da \xC1sia",[...bd]]].find(f=>f[1].includes(n));o=u[0],r=u[1].filter(f=>t.D.sel[f])}let l=r.length>=48?48:r.length>=24?24:r.length>=16?16:r.length>=12?12:4;r.sort((u,f)=>(f===n)-(u===n)||t.forcaSel(f)-t.forcaSel(u)),r=r.slice(0,l).map(Us);let c=gd(r,l/4,a,s);return{n:o,tor:e,G:c,tab:c.map(u=>Object.fromEntries(u.map(f=>[f,sr()]))),fase:"g",vivo:!0,at:null,h:[],passa:l===48?32:l===24?16:l===16||l===12?8:2}}var $i=(i,t)=>i.find(e=>e.includes(t));function r0(i,t){let e=i.T;for(;;){let n=e.cal[e.ix];if(!n)return null;let s=i.clube,a=Us(i.eu.pais),r=null;if(n.t==="liga"){let o=th(t.ligas[e.liga].clubes.length?Ed(i,t):[],e.turnos)[n.r],l=$i(o,s);if(l)r={comp:t.ligas[e.liga].nome,fase:`Rodada ${n.r+1} de ${e.N}`,casa:l[0]===s,adv:l[0]===s?l[1]:l[0],peso:1+(n.r>=e.N-3?.3:0)};else{Sd(i,t,null);continue}}else if(n.t==="copa"){let o=e.copa.vivo?$i(or(e.copa),s):null;o&&(r={comp:e.copa.n,fase:Ci(e.copa.at.length),casa:o[0]===s,adv:o[0]===s?o[1]:o[0],mata:!0,neutro:e.copa.at.length===2,peso:1.2+n.f*.15})}else if(n.t==="cont"){let o=e.cont.G.findIndex(c=>c.includes(s)),l=$i(rr[n.f].map(([c,u])=>[e.cont.G[o][c],e.cont.G[o][u]]),s);r={comp:e.cont.n,fase:`Grupo ${"ABCDEFGHIJKL"[o]} \xB7 jogo ${n.f+1}`,casa:l[0]===s,adv:l[0]===s?l[1]:l[0],peso:1.4}}else if(n.t==="contM"){let o=e.cont.vivo&&e.cont.at?$i(or(e.cont),s):null;o&&(r={comp:e.cont.n,fase:Ci(e.cont.at.length),casa:o[0]===s,adv:o[0]===s?o[1]:o[0],mata:!0,neutro:e.cont.at.length===2,peso:1.5+n.f*.2})}else if(n.t==="amis"){if(e0(i,t)){let o=he(i.sem+i.ano*13+n.f),l=Object.keys(t.D.sel).filter(c=>c!==i.eu.pais).sort((c,u)=>t.forcaSel(u)-t.forcaSel(c)).slice(0,30);r={comp:"Amistoso da sele\xE7\xE3o",fase:"Data FIFA",casa:n.f===0,adv:Us(o.de(l)),sel:!0,peso:.9}}}else if(n.t==="selT"&&(e.sel||(n.f===0&&(e.sel=hM(i,t,n.tor)),e.selEu=n.f===0?e0(i,t):!1),e.sel)){if(e.sel.fase==="g"&&n.f<3){let o=e.sel.G.findIndex(l=>l.includes(a));if(o>=0&&e.selEu){let l=$i(rr[n.f].map(([c,u])=>[e.sel.G[o][c],e.sel.G[o][u]]),a);r={comp:e.sel.n,fase:`Grupo ${"ABCDEFGHIJKL"[o]} \xB7 jogo ${n.f+1}`,casa:l[0]===a,adv:l[0]===a?l[1]:l[0],neutro:!0,sel:!0,peso:1.8}}}else if(e.sel.at){let o=e.selEu&&e.sel.vivo?$i(or(e.sel),a):null;o&&(r={comp:e.sel.n,fase:Ci(e.sel.at.length),casa:o[0]===a,adv:o[0]===a?o[1]:o[0],mata:!0,neutro:!0,sel:!0,peso:2+n.f*.15})}}if(r)return r.eu=r.sel?a:s,r.id=i.ano*100+e.ix,r.ev=n,r;Sd(i,t,null)}}var Ed=(i,t)=>nh(t.ligas[i.T.liga].clubes,he(i.sem+i.ano*5)),or=i=>{let t=[];for(let e=0;e<i.at.length;e+=2)t.push([i.at[e],i.at[e+1]]);return t};function o0(i,t,e=null){let n=i.T,s=i.clube,a=Us(i.eu.pais),r=th(Ed(i,t),n.turnos),o=[],l=n.tl||{};return n.cal.forEach((c,u)=>{let f=l[u]||null,d=u<n.ix,h={ix:u,t:c.t,pas:d,atual:u===n.ix,res:f,adv:f?f[0]:null,casa:!0},p=(v,m)=>{v&&(h.adv=v[0]===m?v[1]:v[0],h.casa=v[0]===m)};if(c.t==="liga"){let v=$i(r[c.r],s);if(!v)return;p(v,s),h.comp=t.ligas[n.liga].nome,h.fase=`Rodada ${c.r+1}`}else{if(d&&!f)return;if(c.t==="copa"){if(!d&&!n.copa.vivo)return;let v=n.copa.fase>>c.f;h.comp=n.copa.n,h.fase=Ci(v),h.fim=v===2,h.mata=1,!d&&n.copa.at.length===v&&p($i(or(n.copa),s),s)}else if(c.t==="cont"){let v=n.cont.G.findIndex(m=>m.includes(s));h.comp=n.cont.n,h.fase=`Grupo ${"ABCDEFGH"[v]} \xB7 jogo ${c.f+1}`,p($i(rr[c.f].map(([m,g])=>[n.cont.G[v][m],n.cont.G[v][g]]),s),s)}else if(c.t==="contM"){if(!d&&!n.cont.vivo)return;let v=16>>c.f;h.comp=n.cont.n,h.fase=Ci(v),h.fim=v===2,h.mata=1,!d&&n.cont.at?.length===v&&p($i(or(n.cont),s),s)}else if(c.t==="amis")h.comp="Amistoso da sele\xE7\xE3o",h.fase="Data FIFA",h.sel=1,h.talvez=!d;else if(c.t==="selT"){if(!d&&n.sel&&(!n.selEu||!n.sel.vivo))return;let v=n.sel?n.sel.passa>>c.f-3:32>>c.f-3;if(c.f>=3&&v<2)return;h.comp=n.sel?.n||(c.tor==="copa"?"Copa do Mundo":uM(i.eu.pais)),h.fase=c.f<3?`Grupo \xB7 jogo ${c.f+1}`:Ci(v),h.fim=c.f>=3&&v===2,h.sel=1,h.talvez=!n.sel,h.mata=c.f>=3?1:0}}f?h.adv=f[0]:e&&h.atual&&(h.adv=e.adv,h.casa=e.casa,h.comp=e.comp,h.fase=e.fase,h.talvez=!1),o.push(h)}),o}var uM=i=>[["Copa Am\xE9rica",_d],["Eurocopa",yd],["Copa Africana",Md],["Copa da \xC1sia",bd]].find(t=>t[1].includes(i))?.[0]||"Copa do Mundo";function l0(i,t){let e=i.T,n=[],s=Wi(e.tab);n.push({comp:t.ligas[e.liga].nome,s:e.rd?`${s.indexOf(i.clube)+1}\xBA \xB7 rodada ${e.rd}/${e.N}`:`${e.N} rodadas`,aba:"liga"});let a=(r,o,l,c)=>{if(!r)return;let u;if(r.camp)u=r.camp===c?"Campe\xE3o":"Encerrada";else if(!r.vivo)u="Eliminado";else if(r.fase==="g"){let f=r.G.findIndex(h=>h.includes(c)),d=r.tab[f];u=d&&Object.values(d).some(h=>h[1])?`${Wi(d).indexOf(c)+1}\xBA do grupo`:"Fase de grupos"}else u=Ci(r.at.length);n.push({comp:o,s:u,aba:l,fora:u==="Eliminado"||u==="Encerrada"})};return a(e.copa,e.copa?.n,"copa",i.clube),a(e.cont,e.cont?.n,"cont",i.clube),e.sel&&e.selEu&&a(e.sel,e.sel.n,"sel",Us(i.eu.pais)),n}function Rd(i,t,e){let n=i.T;if(e.mata){let s=(e.sel?n.sel:e.ev.t==="copa"?n.copa:n.cont).at.length;return s===2?"Vale a ta\xE7a":`Quem vencer vai para ${{4:"a final",8:"a semifinal",16:"as quartas",32:"as oitavas"}[s]||"a pr\xF3xima fase"}`}if(e.ev.t==="liga"){let s=Wi(n.tab),a=s.indexOf(i.clube)+1,r=n.tab[s[0]][0]-n.tab[i.clube][0],o=s.indexOf(e.adv)+1;return n.rd?a===1?`Voc\xEA lidera com ${n.tab[i.clube][0]} pontos`:`Voc\xEA \xE9 ${a}\xBA, ${r===0?"empatado com o l\xEDder":`a ${r} ${r===1?"ponto":"pontos"} do l\xEDder`} \xB7 advers\xE1rio em ${o}\xBA`:"Estreia no campeonato"}if(e.ev.t==="cont"||e.ev.t==="selT"){let s=e.sel?n.sel:n.cont,a=s.G.findIndex(o=>o.includes(e.eu)),r=s.tab[a];return Object.values(r).some(o=>o[1])?`${Wi(r).indexOf(e.eu)+1}\xBA do grupo com ${r[e.eu][0]} ${r[e.eu][0]===1?"ponto":"pontos"}. Passam os dois primeiros`:"Estreia na fase de grupos. Passam os dois primeiros"}return"Teste com a camisa da sele\xE7\xE3o"}function Sd(i,t,e,n){let s=i.T,a=s.cal[s.ix],r=he(i.sem+i.ano*1009+s.ix*31),o=h=>zn(t,h);s.ix++;let l={},c=n?.eu,u=(h,p,v)=>e&&(h===c||p===c)?h===c?e.g:[e.g[1],e.g[0]]:ir(o(h),o(p),!v,r),f=(h,p,v)=>e&&(h===c||p===c)?{v:(e.g[0]!==e.g[1]?e.g[0]>e.g[1]:e.p[0]>e.p[1])?c:h===c?p:h,g:h===c?e.g:[e.g[1],e.g[0]],p:e.p&&(h===c?e.p:[e.p[1],e.p[0]])}:jm(h,p,o,r,v),d=(h,p)=>{let v=[],m=h.at.length;for(let[_,S]of or(h)){let M=f(_,S,m===2);v.push(M.v),m<=8&&h.h.push([m,_,S,...M.g,...M.p||[]])}let g=c&&h.at.includes(c)&&!v.includes(c);h.at=v,g&&(h.vivo=!1,l.elim=!0),v.length===1&&(h.camp=v[0],v[0]===c&&(l.titulo=h.n),h.fim=!0)};if(a.t==="liga"){let h=th(Ed(i,t),s.turnos)[a.r];for(let[p,v]of h){let[m,g]=u(p,v);eh(s.tab,p,v,m,g),n0(i,t,p,m-(p===i.clube&&e&&e.meus||0),r),n0(i,t,v,g-(v===i.clube&&e&&e.meus||0),r)}s.rd=a.r+1,s.rd===s.N&&Wi(s.tab)[0]===i.clube&&(l.titulo=t.ligas[s.liga].nome)}else if(a.t==="copa")s.copa.fim||d(s.copa);else if(a.t==="cont"){if(s.cont.G.forEach((h,p)=>{for(let[v,m]of rr[a.f]){let[g,_]=u(h[v],h[m]);eh(s.cont.tab[p],h[v],h[m],g,_)}}),a.f===2){s.cont.fase="m";let h=vd(s.cont.tab,16);s.cont.at=xd(h,o).flat(),h.includes(i.clube)?l.classificou=!0:(s.cont.vivo=!1,l.elim=!0)}}else if(a.t==="contM")s.cont.at&&!s.cont.fim&&d(s.cont);else if(a.t==="selT"&&s.sel)if(a.f<3){if(s.sel.G.forEach((h,p)=>{for(let[v,m]of rr[a.f]){let[g,_]=u(h[v],h[m],!0);eh(s.sel.tab[p],h[v],h[m],g,_)}}),a.f===2){s.sel.fase="m";let h=vd(s.sel.tab,s.sel.passa);s.sel.at=xd(h,o).flat(),h.includes(Us(i.eu.pais))?l.classificou=!0:(s.sel.vivo=!1,s.selEu&&(l.elim=!0))}}else s.sel.at&&!s.sel.fim&&d(s.sel);return l.titulo&&(i.trofeus.push({n:l.titulo,ano:i.ano,t:n?.eu||i.clube}),i.rep=$(i.rep+(n?.sel?9:l.titulo===Mo.SA||l.titulo===Mo.EU?8:4),0,100)),l}function n0(i,t,e,n,s){if(n<=0)return;let a=i.T,r=t.onze(e),o=r.map(c=>({GOL:0,LD:.5,LE:.5,ZAG:.7,VOL:.7,MC:1.5,MEI:3.2,PD:4,PE:4,ATA:7}[c.p]||1)*Math.pow(c.f/75,4)),l=o.reduce((c,u)=>c+u,0);for(let c=0;c<n;c++){let u=s()*l,f=0;for(;f<o.length-1&&(u-=o[f])>0;)f++;let d=r[f].id;a.art[d]=(a.art[d]||0)+1}}function Cd(i,t,e=10){let n=i.T,s={};for(let r of t.ligas[n.liga].clubes)for(let o of t.el.get(r))s[o.id]=[o.c,r];let a=Object.entries(n.art).filter(([r])=>s[r]).map(([r,o])=>({n:s[r][0],c:s[r][1],g:o}));return a.push({n:i.eu.camisa,c:i.clube,g:n.est.gl||0,eu:1}),a.sort((r,o)=>o.g-r.g||(o.eu?1:0)-(r.eu?1:0)).slice(0,e)}function oh(i,t,e,n){let s=i.T,a=Sd(i,t,{g:n.g,p:n.p,meus:n.meus||0},e),r=n.g[0]>n.g[1]||n.p&&n.p[0]>n.p[1],o=!r&&n.g[0]===n.g[1]&&!n.p;s.res.unshift([e.adv,n.g[0],n.g[1],e.comp,n.meus||0,n.assist||0,n.jogou?+n.nota.toFixed(1):0]),s.res.length>12&&s.res.pop(),(s.tl??={})[s.ix-1]=[e.adv,n.g[0],n.g[1],n.estrelas||0,n.jogou?n.simulado?1:2:0,r?1:o?0:-1,n.p?`${n.p[0]}-${n.p[1]}`:0];let l=0;if(n.jogou){s.est.j++,s.est.g+=n.meus,s.est.a+=n.assist,s.est.n+=n.nota,s.est.nn++,n.nota>=8&&s.est.mv++,e.ev.t==="liga"&&(s.est.gl=(s.est.gl||0)+n.meus),i.tot.j++,i.tot.g+=n.meus,i.tot.a+=n.assist,e.sel&&(i.tot.sel++,i.tot.sg+=n.meus);let u=[1,1.15,1.3,1.5][i.equipe.treino],f=Qe(i)<=20?1.35:Qe(i)<=24?1.1:Qe(i)>=31?.8:1;l=Math.max(1,Math.round((1+(n.estrelas||0)*1.1+Math.max(0,n.nota-6.5)*.7)*u*f*(n.simulado?.55:1)*(i.curta?1.35:1))),i.pe+=l,i.energia=$(i.energia-(n.simulado?11:14)*(i.curta?.9:.75),0,100),i.moral=$(i.moral+(n.nota-[5.9,6.15,6.4,6.5][aa(i,t)])*3+(r?1.5:o?0:-1),5,100),i.forma=ut(i.forma,(n.nota-6.5)*.8,.35),i.rep=$(i.rep+(n.nota-6.6)*.35*e.peso+n.meus*.12,0,100),!n.simulado&&n.estrelas===3&&(i.voltas=Math.min(9,i.voltas+1))}else i.moral=$(i.moral-2.5,5,100);let c=n.jogou?Math.round(i.contrato.sal*(1+.25*n.meus+.15*n.assist)*(e.sel?.5:1)):Math.round(i.contrato.sal*.7);return i.din+=c,i.energia=$(i.energia+[10,12.5,15,18][i.equipe.fisio]*(i.curta?1:.85),0,100),{...a,pe:l,din:c,v:r,em:o}}function c0(i,t,e){let n=he(e.id*7+i.sem),s=l=>zn(t,l),[a,r]=ir(s(e.eu),s(e.adv),e.casa&&!e.neutro,n),o={g:[a,r],jogou:!1,nota:0,meus:0,assist:0};return e.mata&&a===r&&(o.p=ar(s(e.eu),s(e.adv),n)),i.energia=$(i.energia+22,0,100),[o,oh(i,t,e,o)]}function Pd(i,t,e){let n=he(e.id*13+i.sem),s=m=>zn(t,m),a=aa(i,t),r=Xn(i)-s(e.adv)+i.forma*2,o=s(e.eu)+(e.sel?0:$((Xn(i)-s(e.eu))*.12,-1.5,2.5)),[l,c]=ir(o,s(e.adv),e.casa&&!e.neutro,n),u={ATA:.34,PD:.24,PE:.24,MEI:.2,MC:.11,LD:.05,LE:.05}[i.eu.pos]*[.45,.75,1,1.22][a]*Math.exp(r*.022),f={ATA:.12,PD:.24,PE:.24,MEI:.28,MC:.2,LD:.18,LE:.18}[i.eu.pos]*[.5,.8,1,1.2][a]*Math.exp(r*.018),d=0,h=0;for(let m=0;m<l;m++){let g=n();g<u?d++:g<u+f&&h++}let p=$(6.1+d*1.15+h*.75+(l>c?.45:l<c?-.45:0)+n.gauss()*.45+r*.012,3.5,10),v={g:[l,c],jogou:!0,simulado:!0,meus:d,assist:h,nota:p,estrelas:0};return e.mata&&l===c&&(v.p=ar(o,s(e.adv),n)),[v,oh(i,t,e,v)]}function h0(i,t){let e=bo(i.eu.at[t]);return i.pe<e||i.eu.at[t]>=99?!1:(i.pe-=e,i.eu.at[t]++,!0)}var lh={fisio:{n:"Fisioterapeuta",d:"Recupera mais energia entre os jogos"},treino:{n:"Preparador",d:"Mais pontos de evolu\xE7\xE3o por partida"},mente:{n:"Psic\xF3logo",d:"Mais tempo de foco nos lances"}},ih=i=>[15e4,12e5,8e6][i];function u0(i,t){let e=i.equipe[t];return e>=3||i.din<ih(e)?!1:(i.din-=ih(e),i.equipe[t]++,!0)}function Id(i,t){let e=i.T,n=Wi(e.tab),s=he(i.sem+i.ano*777),a=n.indexOf(i.clube)+1,r=Cd(i,t,3),o=e.est,l=o.nn?o.n/o.nn:0,c=t.ligas[e.liga],u=[];r[0]?.eu&&r[0].g>=5&&u.push(`Artilheiro: ${c.nome}`),l>=7.6&&o.nn>=e.N*.5&&a<=6&&u.push(`Craque: ${c.nome}`);let f=0;for(let[M,T]of t.el)for(let y of T)y.f>f&&(f=y.f);let d=Xn(i)+o.g*.1+o.a*.06+(l-7)*3+i.trofeus.filter(M=>M.ano===i.ano).reduce((M,T)=>M+(T.n==="Copa do Mundo"?6:T.n===Mo.EU?4:T.n===Mo.SA?2.5:1.2),0)+(["ENG1","ESP1","ITA1","GER1","FRA1"].includes(e.liga)?1.5:-1.5),h=f+3+s()*4,p=d>=h?1:d>=h-3?2+Math.floor(s()*2):d>=h-7?4+Math.floor(s()*7):d>=h-11?11+Math.floor(s()*20):0;p===1&&u.push("Melhor do Mundo");for(let M of u)i.premios.push({n:M,ano:i.ano});i.rep=$(i.rep*.94+(p===1?8:p&&p<=10?4:0),0,100);let v={ano:i.ano,cl:i.clube,liga:e.liga,pos:a,j:o.j,g:o.g,a:o.a,n:+l.toFixed(2),ov:Xn(i),tr:i.trofeus.filter(M=>M.ano===i.ano).map(M=>M.n),pr:u,rk:p};i.hist.push(v);let m=he(i.sem+i.ano*55),g=M=>[...t.ligas[M].clubes].map(T=>[T,t.forca(T)+m.gauss()*3]).sort((T,y)=>y[1]-T[1]).map(T=>T[0]),_=e.liga==="BRA1"?n:g("BRA1"),S=e.liga==="BRA2"?n:g("BRA2");i.sd[i.ano]=[S.slice(0,4),_.slice(-4)],v.sobe=e.liga==="BRA2"&&a<=4,v.cai=e.liga==="BRA1"&&a>16,i.vagas={};for(let M in yo){let T=[];for(let y in yo[M])T.push(...(y===e.liga?n:g(y)).slice(0,yo[M][y]));e.copa?.camp===i.clube&&M===ah(e.liga)&&!T.includes(i.clube)&&(T[T.length-1]=i.clube),i.vagas[M]=T}return v}function d0(i,t){let e=he(i.sem+i.ano*333),n=Xn(i)+i.forma*1.2+(i.rep-20)*.05+(Qe(i)<22?3:0)-(Qe(i)>33?3:0),s=[],a=[...t.el.keys()].filter(o=>o!==i.clube).map(o=>{let l=t.forca(o),c=n-l;return[o,c>-9&&c<9?Math.exp(-(c*c/25))*(1+(["ENG1","ESP1"].includes(t.ligaDe[o])?.5:0)+(t.ligaDe[o]==="SAU1"&&Qe(i)>29?1.4:0)+(["SUL","EUR"].includes(t.ligaDe[o])?-1:0)):0]}).filter(o=>o[1]>.05),r=i.rep<8?2:i.rep<30?3:4;for(let o=0;o<r&&a.length;o++){let l=a.reduce((d,h)=>d+h[1],0)*e(),c=0;for(;c<a.length-1&&(l-=a[c][1])>0;)c++;let[u]=a.splice(c,1)[0],f=t.forca(u);s.push({c:u,sal:Math.round(Td(i)*(1+$((f-t.forca(i.clube))*.02,-.15,.5)+(t.ligaDe[u]==="SAU1"?1.6:0)+e()*.25)/1e3)*1e3,anos:e.int(2,Qe(i)>32?2:4)})}return s.sort((o,l)=>t.forca(l.c)-t.forca(o.c))}function f0(i){let t=Math.round(Td(i)*1.12/1e3)*1e3;return{c:i.clube,sal:Math.max(t,i.contrato.sal),anos:3}}function p0(i,t){let e=t.c!==i.clube;i.clube=t.c,i.contrato={ate:i.ano+t.anos,sal:t.sal},e&&(i.moral=60,i.forma=0)}function m0(i,t){let e=he(i.sem+i.ano*19);i.ano++;let n=Qe(i),s={};if(n>=31){let a=(n-30)*.42;for(let r in i.eu.at){let l=Math.floor(a*(r==="vel"?1.7:r==="frc"||r==="dri"?1:r==="cab"?.7:r==="frz"||r==="pas"?.2:.5)*.62+e());l>0&&(i.eu.at[r]=Math.max(35,i.eu.at[r]-l),s[r]=l)}}return i.energia=100,i.voltas=Math.max(i.voltas,3),t.ate(i.ano,i.sd),Ad(i,t),s}function Ld(i){let t=i.trofeus.length,e=i.premios,n=e.filter(s=>s.n==="Melhor do Mundo").length;return Math.round(i.tot.g*1+i.tot.a*.7+t*22+n*90+e.length*12+i.tot.sel*1.5+Math.max(...i.hist.map(s=>s.ov),0)*2)}var Dd=i=>i>=2600?"Eterno":i>=1700?"Lenda":i>=1100?"\xCDdolo":i>=650?"Grande nome":i>=350?"Bom profissional":"Oper\xE1rio da bola",g0=[{t:"Coletiva",q:"Um rep\xF3rter pergunta se voc\xEA \xE9 melhor que os companheiros.",a:["Elogiar o grupo",{moral:6},"O vesti\xE1rio gostou."],b:["Dizer que vai provar em campo",{rep:3,moral:-4},"A frase virou manchete."]},{t:"Treino extra",q:"O preparador oferece uma semana puxada de finaliza\xE7\xE3o.",a:["Topar",{energia:-18,pe:4},"Cansou, mas evoluiu."],b:["Descansar",{energia:12},"Pernas leves para o pr\xF3ximo jogo."]},{t:"Patroc\xEDnio",q:"Uma marca quer voc\xEA numa campanha no dia de folga.",a:["Gravar",{din:3,energia:-10,rep:2},"O cach\xEA caiu na conta."],b:["Recusar",{moral:3,energia:6},"Dia de folga aproveitado."]},{t:"Escolinha",q:"O bairro onde voc\xEA cresceu pediu uma visita.",a:["Visitar as crian\xE7as",{moral:7,rep:2},"Voc\xEA voltou renovado."],b:["Mandar camisas",{rep:1},"As camisas fizeram sucesso."]},{t:"Banco",q:"O t\xE9cnico avisou que quer mais entrega sem a bola.",a:["Conversar e ajustar",{moral:8},"A conversa funcionou."],b:["Responder com gols",{moral:-5,pe:3},"Voc\xEA treinou com raiva."]},{t:"Redes sociais",q:"Um v\xEDdeo seu errando um gol viralizou.",a:["Rir de si mesmo",{moral:4,rep:2},"A torcida abra\xE7ou."],b:["Sair das redes",{moral:2,pe:2},"Mais tempo para treinar."]},{t:"Dor muscular",q:"A coxa est\xE1 pesada. O m\xE9dico deixa com voc\xEA.",a:["Tratar com calma",{energia:16},"Recupera\xE7\xE3o completa."],b:["Jogar assim mesmo",{energia:-12,moral:5},"O grupo viu o esfor\xE7o."]},{t:"Conselho",q:"Um veterano se oferece para treinar faltas com voc\xEA.",a:["Aprender com ele",{at:"cur"},"Efeito subiu 1 ponto."],b:["Treinar cabeceio",{at:"cab"},"Cabeceio subiu 1 ponto."]}];function v0(i,t){let e=t[1];return e.moral&&(i.moral=$(i.moral+e.moral,5,100)),e.energia&&(i.energia=$(i.energia+e.energia,0,100)),e.rep&&(i.rep=$(i.rep+e.rep,0,100)),e.pe&&(i.pe+=e.pe),e.din&&(i.din+=e.din*i.contrato.sal),e.at&&(i.eu.at[e.at]=Math.min(99,i.eu.at[e.at]+1)),t[2]}var dM={GOL:1,LD:2,ZAG:3,LE:6,VOL:5,MC:8,MEI:10,PD:7,PE:11,ATA:9},fM=(i,t,e)=>({id:i.id,nome:i.c,camisa:i.c,pais:i.u,alt:i.h,pe:i.e,idade:t-i.a,at:Qm(i),num:e,sem:i.sem,pos:i.p,f:i.f});function Ud(i){let t=i.eu;return{id:"eu",nome:t.camisa,camisa:t.camisa,pais:t.pais,alt:t.alt,pe:t.pe,idade:Qe(i),at:pM(i),num:t.num,dna:t.dna,chut:t.chut,heroi:!0,pos:t.pos}}function pM(i){let t={...i.eu.at},e=$((i.energia-30)/45),n=ut(.9,1,e);for(let a of["vel","dri","frc"])t[a]=Math.round(t[a]*n);let s=$(i.forma,-2,2.5)*1.1;for(let a of["fin","pas","frz"])t[a]=Math.round(t[a]+s);return t.fol=Math.round(t.fol*ut(.86,1,e)+[0,6,12,19][i.equipe.mente]),t.des=40,t.gol=10,t}function us(i,t,e,n,s){let a=t.startsWith?.("S:")?i.selecao(t.slice(2)):[...i.el.get(t)].sort((u,f)=>f.f-u.f),r=new Set(s?[s]:[]),o=[],l=["GOL","ATA","PE","PD","MEI","MC","VOL","ZAG","ZAG","LD","LE","ATA"],c=[...a];for(let u of l){let f=c.findIndex(p=>p.p===u);if(f<0&&(f=c.findIndex(p=>pi[p.p]===pi[u])),f<0&&(f=c.findIndex(p=>p.p!=="GOL")),f<0)continue;let d=c.splice(f,1)[0],h=d.num&&!r.has(d.num)?d.num:dM[u];for(;r.has(h)||!h;)h=(h||12)+1+h%7;r.add(h),o.push({...fM(d,e,h),vaga:u})}return o}var So={ATA:{cara:20,meia:14,contra:16,sobra:16,ponta:14,escanteio:8,falta:6,lancamento:6},PD:{ponta:26,contra:20,cara:14,meia:12,sobra:8,lancamento:8,falta:6,escanteio:6},MEI:{meia:28,falta:14,contra:14,sobra:12,lancamento:10,ponta:8,cara:8,escanteio:6},MC:{lancamento:22,meia:26,sobra:16,contra:14,falta:10,ponta:6,escanteio:6},LD:{ponta:34,lancamento:18,contra:18,escanteio:12,falta:8,meia:10}};So.PE=So.PD;So.LE=So.LD;var mM={ATA:.45,PD:.6,PE:.6,MEI:.7,MC:.8,LD:.8,LE:.8};function x0(i,t,e){let n=he(cn(e.id+"|"+i.sem)),s=e.sel?Math.min(3,Math.max(1,Xn(i)>=zn(t,e.eu)-2?3:2)):aa(i,t),a=zn(t,e.eu),r=zn(t,e.adv),o=(a-r)*.045+(e.neutro?0:e.casa?.14:-.14),l=[2,3,4,5][s]+(e.peso>=1.6?1:0),c=[58,36,3,3][s],u=[],f=!0;for(let x=0;x<l;x++){let b=ut(c,90,x/l),R=ut(c,90,(x+1)/l);u.push(Math.round(ut(b+1,R-1,n())))}let d={...So[i.eu.pos]},h=u.map((x,b)=>{let R=n.peso(d);return d[R]*=.35,{min:x,tipo:n()<.05?"penalti":R,semente:e.id*97+b*7717+i.sem>>>0,comeca:n()<mM[i.eu.pos]}}),p=x=>{let b=0,R=Math.exp(-x),A=R,C=n();for(;C>A&&b<8;)b++,R*=x/b,A+=R;return b},v=p(1.1*Math.exp(-o)*[.78,.95,1.1,1.22][i.dif]),m=p(1.35*Math.exp(o)*[.62,.52,.42,.34][s]),g=[],_=()=>{let x;do x=n.int(2,92);while(u.includes(x)||g.some(b=>b.min===x));return x};for(let x=0;x<v;x++)g.push({min:_(),lado:1});for(let x=0;x<m;x++)g.push({min:_(),lado:0});let S=us(t,e.eu,i.ano,null,i.eu.num),M=us(t,e.adv,i.ano),T=x=>({ATA:6,PE:4,PD:4,MEI:3,MC:1.5,VOL:.8,ZAG:.8,LD:.6,LE:.6,GOL:0})[x.vaga];for(let x of g){let b=x.lado?M:S,R=b.reduce((C,D)=>C+T(D),0)*n(),A=0;for(;A<b.length-1&&(R-=T(b[A]))>0;)A++;x.quem=b[A].nome}let y=xM(n,e,g,u,Cn(t,e.eu),Cn(t,e.adv),S,M);return{jogo:e,papel:s,entra:s<2?c:0,lances:h,fundo:g,txt:y,E0:S,A0:M,forca:$((r-58)/33),objetivos:vM(i,n,s,e),g:[0,0],est:{g:0,a:0,passes:0,dribles:0,fora:0,prim:0,cab:0,voltas:0,perdas:0,tiros:0,falta:0,nota:6}}}var To={ATA:[["g",1,"Marque 1 gol"],["g",2,"Marque 2 gols"],["part",2,"Participe de 2 gols"]],PD:[["part",1,"Participe de 1 gol"],["dribles",2,"Passe por 2 marcadores"],["a",1,"D\xEA 1 assist\xEAncia"],["g",1,"Marque 1 gol"]],MEI:[["a",1,"D\xEA 1 assist\xEAncia"],["part",2,"Participe de 2 gols"],["g",1,"Marque 1 gol"]],MC:[["a",1,"D\xEA 1 assist\xEAncia"],["passes",6,"Acerte 6 passes nos lances"],["part",1,"Participe de 1 gol"]],LD:[["a",1,"D\xEA 1 assist\xEAncia"],["passes",5,"Acerte 5 passes nos lances"],["part",1,"Participe de 1 gol"]]};To.PE=To.PD;To.LE=To.LD;var gM=[["prim",1,"Finalize um gol de primeira"],["fora",1,"Gol de fora da \xE1rea"],["semvolta",1,"N\xE3o volte nenhum lance"],["dribles",1,"Passe por 1 marcador"],["efeito",1,"Gol com efeito"],["perdas",1,"Perca a bola no m\xE1ximo 1 vez"]];function vM(i,t,e,n){let s=To[i.eu.pos].filter(o=>e>1||o[1]<2||o[0]==="passes"),a=t.de(s),r=t.de(gM.filter(o=>!(e<2&&o[0]==="fora")));return[{k:"vence",n:1,t:n.mata?"Passe de fase":"Ven\xE7a a partida"},{k:a[0],n:a[0]==="passes"&&e<2?3:a[1],t:a[0]==="passes"&&e<2?"Acerte 3 passes nos lances":a[2]},{k:r[0],n:r[1],t:r[2]}]}function Fd(i,t){let e=i.est;switch(t.k){case"vence":return i.g[0]>i.g[1]||!!(i.p&&i.p[0]>i.p[1]);case"part":return e.g+e.a>=t.n;case"semvolta":return e.voltas===0;case"perdas":return e.perdas<=t.n;default:return(e[t.k]||0)>=t.n}}function _0(i,t,e,n){let s=i.est,a=n.heroi?.id;s.passes+=e.passes||0,s.dribles+=e.dribles||0,s.voltas+=e.voltas||0,e.r==="gol"?(i.g[0]++,e.autor===a?(s.g++,s.nota+=1.15+(e.golaco?.35:0),e.d>17.5&&(s.fora=1),(e.prim||e.cab||e.vol)&&(s.prim=1),Math.abs(n.chuteCurva||0)>.7&&(s.efeito=1)):e.assist===a?(s.a++,s.nota+=.85):s.nota+=.35,t.gol={quem:n.J[e.autor]?.nome,eu:e.autor===a,as:e.assist===a,golaco:e.golaco}):["interceptado","desarme","perdeu","impedimento","saiu"].includes(e.r)?(s.perdas++,s.nota-=.28):e.r==="defesa"?s.nota+=.05:s.nota-=.1,s.nota+=(e.dribles||0)*.12+(e.passes||0)*.04,t.res=e.r}function y0(i){let t=i.g[0]-i.g[1];return i.est.nota=$(i.est.nota+(t>0?.35:t<0?-.35:0),3.5,10),i.estrelas=i.objetivos.map(e=>Fd(i,e)),{g:i.g,p:i.p||null,meus:i.est.g,assist:i.est.a,nota:i.est.nota,estrelas:i.estrelas.filter(Boolean).length,jogou:!0}}function xM(i,t,e,n,s,a,r,o){let l=[],c=[(f,d)=>`${f} roda a bola e espera o espa\xE7o.`,(f,d,h)=>`${h} arrisca de longe. Por cima.`,(f,d,h)=>`${h} tenta o cruzamento, a zaga afasta.`,(f,d)=>"Jogo preso no meio-campo.",(f,d)=>`${d} aperta a sa\xEDda de bola.`,(f,d,h)=>`Boa chegada de ${h}, para fora.`,(f,d,h)=>`${h} leva o cart\xE3o amarelo.`,(f,d,h)=>`Escanteio para ${f}. ${h} sobe, sem dire\xE7\xE3o.`,(f,d)=>`A torcida empurra ${f}.`,(f,d,h)=>`${h} sente, mas segue em campo.`],u=new Set([...n,...e.map(f=>f.min)]);for(let f=0;f<7;f++){let d,h=0;do d=i.int(2,89);while(u.has(d)&&h++<20);u.add(d);let p=i()<.5,v=p?r:o,m,g=0;do m=i.int(0,c.length-1);while(l.some(_=>_.i===m)&&g++<12);l.push({min:d,i:m,t:c[m](p?s:a,p?a:s,i.de(v.slice(1)).nome)})}return l}var Rt=i=>(""+(i??"")).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),M0={volta:"M15 5l-7 7 7 7",jogo:"M4 6h16v12H4zM12 6v12M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",tabela:"M4 6h16M4 12h16M4 18h16M9 4v16",jogador:"M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5 20c.6-4 3.400-6 7-6s6.400 2 7 6",clube:"M5 4h14v7c0 5-3 7.500-7 9-4-1.500-7-4-7-9z",hist:"M7 4h10v5a5 5 0 0 1-10 0zM9 20h6M12 14v6M7 5H4c0 3 1 5 3 5M17 5h3c0 3-1 5-3 5",mais:"M12 5v14M5 12h14",raio:"M13 3L5 14h6l-1 7 8-11h-6z",estrela:"M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6L3.400 9.800l6-.8z",seta:"M9 5l7 7-7 7",eng:"M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100",fecha:"M6 6l12 12M18 6L6 18",dado:"M5 5h14v14H5zM9 9h.01M15 15h.01M12 12h.01"},ds=(i,t="")=>`<svg class="ico ${t}" viewBox="0 0 24 24" aria-hidden="true"><path d="${M0[i]}"/></svg>`,ke=(i,t="")=>lo(i,"esc "+t),ch=(i,t=100,e="")=>`<span class="bar ${e}"><i style="width:${Math.max(0,Math.min(100,i/t*100))}%"></i></span>`,hh=(i,t="")=>`<span class="est ${t}" aria-label="${i.filter(Boolean).length} de ${i.length} estrelas">${i.map(e=>`<svg viewBox="0 0 24 24" class="${e?"on":""}"><path d="${M0.estrela}"/></svg>`).join("")}</span>`,mi=(i,t=!0,e="")=>`<header class="topo">${t?`<button class="iv" data-volta aria-label="Voltar">${ds("volta")}</button>`:""}<h1>${i}</h1>${e}</header>`;function b0(i,t){let e=Ns[i.eu.pos];return`<ul class="atr">${Object.keys(sa).sort((s,a)=>e[a]-e[s]).map(s=>{let a=i.eu.at[s],r=bo(a);return`<li><div><b>${sa[s]}</b><small>${i0[s]}</small></div><strong class="${a>=80?"alto":a>=65?"med":""}">${a}</strong>${t?`<button data-sobe="${s}" ${i.pe<r||a>=99?"disabled":""} aria-label="Evoluir ${sa[s]} por ${r} pontos">+1<small>${r} pt</small></button>`:""}${ch(a-30,69)}</li>`}).join("")}</ul>`}var ee=i=>i.r==="gol",uh=[{n:"Primeiro toque",d:"Marque pelo meio",t:"meia",at:66,f:.25,ok:i=>ee(i),e:["Marque",ee,"Em at\xE9 4 passes",i=>ee(i)&&i.passes<=4,"Com um \xFAnico passe",i=>ee(i)&&i.passes<=1]},{n:"Frente a frente",d:"S\xF3 o goleiro pela frente",t:"cara",at:68,f:.3,e:["Marque",ee,"Drible 1 marcador",i=>ee(i)&&i.dribles>=1,"Sem passar a bola",i=>ee(i)&&i.passes===0]},{n:"Onze metros",d:"P\xEAnalti, sem rebote",t:"penalti",at:70,f:.35,e:["Marque",ee,"Direto, sem rebote",i=>ee(i)&&i.passes===0&&!i.reb,"Bata acima de 95 km/h",i=>ee(i)&&i.V*3.6>=95]},{n:"Pela ponta",d:"Cruze ou corte para dentro",t:"ponta",at:70,f:.35,e:["Marque",ee,"De primeira ou de cabe\xE7a",i=>ee(i)&&(i.prim||i.cab||i.vol),"De cabe\xE7a",i=>ee(i)&&i.cab]},{n:"Tr\xEAs contra dois",d:"Contra-ataque veloz",t:"contra",at:72,f:.4,e:["Marque",ee,"Em at\xE9 2 passes",i=>ee(i)&&i.passes<=2,"Em menos de 9 segundos",i=>ee(i)&&i.t<9]},{n:"Bola parada",d:"Falta a pouco mais de 20 metros",t:"falta",at:76,f:.4,e:["Marque",ee,"Direto da falta",i=>ee(i)&&i.falta==="falta","Com efeito",i=>ee(i)&&i.falta==="falta"&&Math.abs(i.curva||0)>.8]},{n:"Sobra viva",d:"A bola vem quicando",t:"sobra",at:74,f:.45,e:["Marque",ee,"De primeira",i=>ee(i)&&(i.prim||i.vol),"De voleio",i=>ee(i)&&i.vol]},{n:"Na \xE1rea",d:"Escanteio com a \xE1rea cheia",t:"escanteio",at:75,f:.45,e:["Marque",ee,"De cabe\xE7a",i=>ee(i)&&i.cab,"Com um s\xF3 cruzamento",i=>ee(i)&&i.passes<=1]},{n:"Lan\xE7amento",d:"Da defesa at\xE9 o gol",t:"lancamento",at:76,f:.5,e:["Marque",ee,"Em at\xE9 3 passes",i=>ee(i)&&i.passes<=3,"Em at\xE9 2 passes",i=>ee(i)&&i.passes<=2]},{n:"De fora",d:"Gol de longe vale mais",t:"meia",at:80,f:.5,e:["Marque",ee,"De fora da \xE1rea",i=>ee(i)&&i.d>17.5,"A mais de 23 metros",i=>ee(i)&&i.d>23]},{n:"Muralha",d:"Defesa de elite pelo meio",t:"meia",at:80,f:.8,e:["Marque",ee,"Drible 1 marcador",i=>ee(i)&&i.dribles>=1,"Em at\xE9 3 passes",i=>ee(i)&&i.passes<=3]},{n:"Noite de gala",d:"Contra-ataque diante dos melhores",t:"contra",at:84,f:.9,e:["Marque",ee,"De primeira",i=>ee(i)&&(i.prim||i.vol||i.cab),"De fora da \xE1rea",i=>ee(i)&&i.d>17.5]},{n:"Canto fechado",d:"Falta contra goleiro de sele\xE7\xE3o",t:"falta",at:86,f:.95,e:["Marque",ee,"Direto da falta",i=>ee(i)&&i.falta==="falta","Na trave e dentro",i=>ee(i)&&i.trave]},{n:"\xDAltimo homem",d:"Cara a cara, zagueiro colado",t:"cara",at:84,f:1,e:["Marque",ee,"Passe por 2 marcadores",i=>ee(i)&&i.dribles>=2,"A mais de 100 km/h",i=>ee(i)&&i.V*3.6>=100]},{n:"Obra completa",d:"Sa\xEDda longa contra a melhor defesa",t:"lancamento",at:88,f:1,e:["Marque",ee,"Em at\xE9 3 passes",i=>ee(i)&&i.passes<=3,"De primeira",i=>ee(i)&&(i.prim||i.vol||i.cab)]}];var zd=94,S0=96,yM=170,MM=74,bM=["Fevereiro","Mar\xE7o","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"],SM=["Agosto","Setembro","Outubro","Novembro","Dezembro","Janeiro","Fevereiro","Mar\xE7o","Abril","Maio","Junho"],TM='<svg viewBox="0 0 24 24"><path d="M12 2.500l2.900 6.100 6.600.9-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.200 1.200-6.600L2.500 9.500l6.600-.9z"/></svg>',dh=(i,t,e="",n="")=>{let s=mn(i);return`<div class="fx ${n}" style="--c:${s.c};--o:${s.o}">${ni(s,"tc")}<div><b>${Rt(i)}</b><span>${Rt(t)}</span>${e?`<small>${Rt(e)}</small>`:""}</div></div>`},T0=(i,t="")=>{let e=mn(i);return`<span class="selo ${t}" style="--c:${e.c};--o:${e.o}">${ni(e,"tc")}</span>`};function w0(i,t){return`<div class="chips">${l0(i,t).map(e=>{let n=mn(e.comp);return`<button data-aba="${e.aba}" class="${e.fora?"fora":""}" style="--c:${n.c};--o:${n.o}">${ni(n,"tc")}<span><b>${Rt(n.curto)}</b><small>${Rt(e.s)}</small></span></button>`}).join("")}</div>`}var wM=i=>i.replace(" de final","").replace("jogo ","").replace(/^Grupo ([A-L]) · /,"Grupo $1, jogo ");function A0(i,t,e){let{C:n,W:s}=i,a=o0(n,s,t),r=a.length,o=a.findIndex(S=>S.atual),l=yM+S0+(r-1)*zd+46,c=ah(n.T.liga)==="EU"||n.T.liga==="SAU1",u=c?SM:bM,f=S=>Math.round(Math.sin(S*.92+.7)*MM+Math.sin(S*.37)*10),d=S=>l-S0-S*zd-(o>=0&&S>o?46:0),h=a.map((S,M)=>[200+f(M),d(M)]),p=(S,M)=>{if(M<=S)return"";let T=`M${h[S]}`;for(let y=S;y<M;y++){let[x,b]=h[y],[R,A]=h[y+1],C=(b-A)*.52;T+=`C${x},${b-C} ${R},${A+C} ${R},${A}`}return T},v=-1,m="";a.forEach((S,M)=>{let T=mn(S.comp),y=f(M),x=y<0,b=S.t==="liga",R=n.T.cal[S.ix].q,A=R>1?99:Math.min(10,Math.floor(R*11));A!==v&&(v=A,m+=`<i class="mes ${x?"e":"d"}" style="top:${d(M)+zd*.5}px">${A===99?Rt(S.comp):u[A]}</i>`);let C=S.res,D=[S.pas?"pas":S.atual?"at":"fut",x?"dir":"esq",b?"lg":"cp",S.fim?"fin":"",S.talvez?"tal":"",C?C[5]>0?"v":C[5]<0?"d":"e":""].join(" "),P=S.adv?Cn(s,S.adv):S.fim?"Vale a ta\xE7a":S.sel?"Se convocado":"A definir",N=S.adv?ke(Fn(s,S.adv)):ni(T,"tc g"),U=S.pas&&C&&C[4]===2?`<span class="es">${[0,1,2].map(L=>`<i class="${L<C[3]?"on":""}">${TM}</i>`).join("")}</span>`:"";m+=`<button class="no ${D}" data-i="${M}" style="left:calc(50% + ${y}px);top:${d(M)}px;--c:${T.c};--o:${T.o}" aria-label="${Rt(`${S.comp}, ${S.fase}, ${P}`)}"><span class="ds">${N}</span>${S.adv||S.pas?`<span class="sl">${ni(T,"tc")}</span>`:""}${U}<span class="rt">${C?`<b><em>${C[1]}\u2013${C[2]}</em>${Rt(P)}</b>`:`<b>${Rt(P)}</b>`}<small>${b?Rt(S.fase):`${Rt(T.curto)} \xB7 ${Rt(wM(S.fase))}`}</small></span></button>`});let g=`<svg class="cam" width="400" height="${l}" viewBox="0 0 400 ${l}" aria-hidden="true"><path class="s" d="${p(0,r-1)}"/><path class="f" d="${p(Math.max(0,o),r-1)}"/><path class="p" d="${p(0,Math.max(0,o))}"/></svg>`;return{html:`<div class="tri" tabindex="0" aria-label="Trilha da temporada ${n.ano}"><div class="tin" style="height:${l}px">${g}<div class="fimT" style="left:calc(50% + ${f(r-1)*.3|0}px)">${ds("hist")}<b>Fim de ${n.ano}</b></div>${m}${o>=0?`<div class="pino" style="left:calc(50% + ${f(o)}px);top:${d(o)}px"><span><img alt="" ${e?`src="${e}"`:"hidden"}></span></div>`:""}</div></div>`,L:a,at:o,liga(S,M){let T=S.querySelector(".tri"),y=S.querySelector(".pino"),x=S.querySelector(".fundoT"),b=(C,D)=>{let P=T.getBoundingClientRect(),N=S.querySelector(".chips").getBoundingClientRect(),U=S.querySelector(".folha").getBoundingClientRect(),L=N.bottom-P.top,F=U.left>P.left+40?P.height:U.top-P.top,O=d(C)-(L+(F-L)*(F-L<330?.66:.6)+8);T.scrollTo({top:O,behavior:D?"smooth":"auto"})},R=()=>{if(x){let C=Math.max(1,T.scrollHeight-T.clientHeight);x.style.transform=`translate3d(0,${(-(T.scrollTop/C)*12).toFixed(2)}%,0)`}};T.addEventListener("scroll",R,{passive:!0});let A=i.triIx!=null&&i.triAno===n.ano?a.findIndex(C=>C.ix===i.triIx):-1;y&&A>=0&&A<o?(y.style.left=`calc(50% + ${f(A)}px)`,y.style.top=d(A)+"px",b(A),setTimeout(()=>{y.isConnected&&(y.classList.add("vai"),y.style.left=`calc(50% + ${f(o)}px)`,y.style.top=d(o)+"px",b(o,!0))},420)):b(o<0?r-1:o),i.triIx=o>=0?a[o].ix:null,i.triAno=n.ano,R(),S.querySelectorAll(".no").forEach(C=>C.addEventListener("click",()=>{let D=a[+C.dataset.i];if(D.atual)return M();let P=D.res,N=D.adv?Cn(s,D.adv):"";i.nota(P?`${D.comp}, ${D.fase}: ${P[1]} a ${P[2]} ${P[6]?`(${P[6].replace("-"," a ")} nos p\xEAnaltis) `:""}contra ${N}`:`${D.comp}, ${D.fase}${N?`: ${D.casa?"em casa":"fora"} contra ${N}`:D.talvez?": s\xF3 se voc\xEA for convocado":": advers\xE1rio a definir"}`)}))},poe(S,M){let T=S.querySelector(".pino img");T&&M&&(T.src=M,T.hidden=!1)}}}var hn=(i,t,e="")=>{let n=document.createElement("section");return n.className="tl "+e,n.innerHTML=t,i.troca(n),n.addEventListener("click",s=>{let a=s.target.closest("button");a&&!a.disabled&&!a.dataset.mudo&&Vt("toque")}),n},Oe=(i,t,e)=>i.querySelectorAll(t).forEach(n=>n.addEventListener("click",()=>e(n))),wo=i=>(""+i).replace(".",",");function Od(i){let t=i.C;qn("menu"),i.vit.modo="corpo",i.vit.lado=-.85;let e=t?t.eu:null,n=t?i.W.D.clubes[t.clube]:i.D.clubes[i.vitClube];i.vit.mostra(e?{dna:e.dna,kit:n,num:e.num,nome:e.camisa,idade:Qe(t),chuteira:e.chut}:{dna:Ya(i.vitSem,{pais:"BRA",alt:181}),kit:n,num:10,nome:"",idade:23});let s=hn(i,`<div class="vao" data-gira></div><div class="in"><h1 class="marca">Score<em>Master</em></h1>${t?`<button class="cont" data-ir="casa">${ke(n)}<div><b>${Rt(e.camisa)}</b><span>${Qe(t)} anos \xB7 ${Rt(n.n)} \xB7 geral ${Xn(t)}</span></div>${ds("seta")}</button><div class="lin tres"><button class="bt" data-ir="rapido">Amistoso</button><button class="bt" data-ir="desafios">Desafios</button><button class="bt" data-ir="treino">Treino</button></div><div class="lin"><button class="bt v" data-ir="nova">Nova carreira</button><button class="bt v" data-ir="ajustes">Ajustes</button></div>`:'<button class="bt p" data-ir="nova">Come\xE7ar carreira</button><div class="lin tres"><button class="bt" data-ir="rapido">Amistoso</button><button class="bt" data-ir="desafios">Desafios</button><button class="bt" data-ir="treino">Treino</button></div><button class="bt v" data-ir="ajustes">Ajustes</button>'}</div>`,"titulo");i.vit.arrasta(s.querySelector("[data-gira]")),Oe(s,"[data-ir]",async a=>{a.dataset.ir==="nova"&&t&&!t.fim&&!await i.pergunta({tit:"Come\xE7ar de novo?",txt:`A carreira de ${Rt(e.camisa)} ser\xE1 apagada deste aparelho.`,sim:"Nova carreira",nao:"Manter a atual"})||i.ir(a.dataset.ir)})}function E0(i,t){let e=i.N=i.N||{passo:0,sem:Math.random()*1e9|0,nome:"",camisa:"",pais:"BRA",pos:"ATA",pe:"D",alt:178,num:19,liga:"BRA1",clube:null,dif:1,curta:!0,legado:t?.legado||0,dna:null,filho:t?.filho};e.dna||(e.dna=Ya(e.sem,{pais:e.pais,alt:e.alt,idade:16}),e.dna.barba=0);let n=["Quem \xE9 voc\xEA","Sua cara","Seu primeiro clube","O tamanho do desafio"][e.passo],s=()=>i.vit.mostra({dna:{...e.dna,alt:e.alt},kit:i.D.clubes[e.clube||"614"],num:e.num,nome:e.camisa||e.nome.split(" ").pop()||"",idade:18,chuteira:0});s(),i.vit.lado=.62,i.vit.modo=e.passo===1?"rosto":"corpo";let a=(d,h,p=e[d])=>`<div class="op" data-k="${d}">${h.map(([v,m])=>`<button data-v="${v}" aria-pressed="${v==p}">${m}</button>`).join("")}</div>`,r="";if(e.passo===0){let d=Object.keys(Ds).sort((h,p)=>Ds[h].localeCompare(Ds[p],"pt"));r=`<div class="pil"><label class="campo"><span>Nome completo</span><input id="nome" maxlength="28" autocomplete="off" value="${Rt(e.nome)}" placeholder="Seu nome"></label><div class="lin"><label class="campo"><span>Nome na camisa</span><input id="camisa" maxlength="13" autocomplete="off" value="${Rt(e.camisa)}" placeholder="Apelido"></label><label class="campo" style="flex:.5"><span>N\xFAmero</span><input id="num" inputmode="numeric" maxlength="2" value="${e.num}"></label></div><label class="campo"><span>Pa\xEDs</span><select id="pais">${d.map(h=>`<option value="${h}" ${h===e.pais?"selected":""}>${Ds[h]}</option>`).join("")}</select></label><div class="campo"><span>Posi\xE7\xE3o</span><div class="pos">${s0.map(h=>`<button data-pos="${h}" aria-pressed="${h===e.pos}">${h}<small>${pd[h].replace("Meio-campista","Meio-campo").replace("Lateral ","Lat. ")}</small></button>`).join("")}</div></div><div class="lin"><div class="campo"><span>P\xE9 bom</span>${a("pe",[["D","Direito"],["E","Esquerdo"]])}</div><div class="campo"><span>Altura</span>${a("alt",[[170,"1,70"],[178,"1,78"],[187,"1,87"]])}</div></div></div>`}if(e.passo===1){let d=e.dna;r=`<div class="pil"><button class="bt" data-sorteia>${ds("dado")}Sortear rosto</button><div class="campo"><span>Tom de pele</span><div class="op" data-pele>${[[".02","#f0c9ae"],[".22","#d9a883"],[".45","#b07c56"],[".70","#7d5038"],[".95","#4a2d22"]].map(([h,p])=>`<button class="cor" style="--k:${p}" data-v="${h}" aria-label="Tom de pele" aria-pressed="${Math.abs(d.af-h)<.12}"></button>`).join("")}</div></div><div class="campo"><span>Corte</span><div class="op" data-cab>${Object.keys(ei).map(h=>`<button data-v="${h}" aria-pressed="${h===d.cabelo}">${ei[h].n}</button>`).join("")}</div></div><div class="campo"><span>Cor do cabelo</span><div class="op" data-cor>${Object.keys(ss).map(h=>`<button class="cor" style="--k:${ss[h]}" data-v="${h}" aria-label="${h}" aria-pressed="${h===d.corCabelo}"></button>`).join("")}</div></div><div class="campo"><span>Barba quando adulto</span><div class="op" data-barba>${[[0,"Sem"],[.35,"Rala"],[.62,"Curta"],[.95,"Cheia"]].map(([h,p])=>`<button data-v="${h}" aria-pressed="${Math.abs((e.barba||0)-h)<.1}">${p}</button>`).join("")}</div></div></div>`}if(e.passo===2){let d=i.D.ligas.filter(v=>v.div>0||v.id==="SUL"||v.id==="EUR"),h=i.W0,p=[...d.find(v=>v.id===e.liga).clubes].sort((v,m)=>h.forca(m)-h.forca(v));r=`<label class="campo"><span>Liga</span><select id="liga">${d.map(v=>`<option value="${v.id}" ${v.id===e.liga?"selected":""}>${Rt(v.nome)}</option>`).join("")}</select></label><div class="li" style="margin-top:8px">${p.map(v=>`<button data-clube="${v}" aria-pressed="${v===e.clube}">${ke(i.D.clubes[v])}<div><b>${Rt(i.D.clubes[v].n)}</b><small>For\xE7a ${Math.round(h.forca(v))}</small></div><span class="d">${v===e.clube?'<span class="tag li">Escolhido</span>':""}</span></button>`).join("")}</div>`}e.passo===3&&(r=`<div class="pil"><div class="campo"><span>Dificuldade dos lances</span>${a("dif",sh.map((d,h)=>[h,d]))}<p class="mu pq">${["Marca\xE7\xE3o frouxa e goleiro lento. Bom para aprender os gestos.","Equilibrado. A defesa corta passes \xF3bvios.","Pouco espa\xE7o e pouco tempo de foco.","Defesas de elite. Cada tra\xE7o precisa ser exato."][e.dif]}</p></div><div class="campo"><span>Temporada</span>${a("curta",[[!0,"Curta"],[!1,"Completa"]])}<p class="mu pq">${e.curta?"Turno \xFAnico na liga, cerca de 30 jogos por ano.":"Turno e returno, at\xE9 50 jogos por ano."} D\xE1 para simular qualquer partida.</p></div>${e.legado?`<p class="cx">Voc\xEA herda o legado da carreira anterior: +${e.legado} em todos os atributos.</p>`:""}<p class="mu pq">Voc\xEA come\xE7a com 16 anos e pode jogar at\xE9 os 40. Desempenho rende pontos de evolu\xE7\xE3o, contratos, convoca\xE7\xF5es e propostas.</p></div>`);let o=hn(i,`${mi(n)}<div class="passos">${[0,1,2,3].map(d=>`<i class="${d<=e.passo?"on":""}"></i>`).join("")}</div><div class="vao" data-gira style="min-height:120px"></div><div class="meio"><div class="rola">${r}</div><div class="pes"><button class="bt p" data-vai>${e.passo<3?"Continuar":"Assinar o primeiro contrato"}</button></div></div>`);i.vit.arrasta(o.querySelector("[data-gira]"));let l=()=>E0(i),c=o.querySelector(".rola");i.rolN&&i.rolN[0]===e.passo&&(c.scrollTop=i.rolN[1]),c.addEventListener("scroll",()=>i.rolN=[e.passo,c.scrollTop]);let u=()=>{let d=h=>o.querySelector(h);d("#nome")&&(e.nome=d("#nome").value.trim(),e.camisa=d("#camisa").value.trim(),e.num=$(parseInt(d("#num").value)||19,1,99))};o.querySelector("[data-volta]").onclick=()=>{u(),e.passo===0?(i.N=null,i.ir("titulo")):(e.passo--,l())},Oe(o,".op[data-k] button",d=>{u();let h=d.parentNode.dataset.k,p=d.dataset.v;e[h]=h==="pe"?p:h==="curta"?p==="true":+p,l()}),Oe(o,"[data-pos]",d=>{u(),e.pos=d.dataset.pos,l()}),Oe(o,"[data-clube]",d=>{e.clube=d.dataset.clube,l()});let f=(d,h)=>o.querySelector(d)?.addEventListener("change",p=>{u(),h(p.target.value),l()});f("#pais",d=>{e.pais=d,e.dna=null,e.sem++}),f("#liga",d=>{e.liga=d,e.clube=null}),o.querySelector("#camisa")?.addEventListener("change",()=>{u(),s()}),o.querySelector("#num")?.addEventListener("change",()=>{u(),s()}),Oe(o,"[data-sorteia]",()=>{e.sem=e.sem*7+13|0;let d=e.dna;e.dna={...Ya(e.sem,{pais:e.pais,alt:e.alt,idade:16}),cabelo:d.cabelo,corCabelo:d.corCabelo,af:d.af,as:d.as,ca:d.ca,barba:0},l()}),Oe(o,"[data-pele] button",d=>{let h=+d.dataset.v;e.dna.af=h,e.dna.as=0,e.dna.ca=1-h,l()}),Oe(o,"[data-cab] button",d=>{e.dna.cabelo=d.dataset.v,l()}),Oe(o,"[data-cor] button",d=>{e.dna.corCabelo=d.dataset.v,l()}),Oe(o,"[data-barba] button",d=>{e.barba=+d.dataset.v,l()}),o.querySelector("[data-vai]").onclick=()=>{if(u(),e.passo===0&&e.nome.length<2){Vt("nao"),o.querySelector("#nome").focus(),i.nota("Escreva seu nome para continuar");return}if(e.passo===2&&!e.clube){Vt("nao"),i.nota("Escolha um clube da lista");return}if(e.passo<3){e.passo++,Vt("ok"),l();return}e.dna.alt=e.alt,e.dna.barba=e.barba||0;let d=a0({...e});i.C=d,i.W=rh(i.D,d),Ad(d,i.W),i.N=null,i.salva(),Vt("sobe"),i.vit.vibra(),i.ir("casa")}}var Ao=(i,t)=>{let e=i.C.pe;return`<nav class="nav" aria-label="Carreira">${[["casa","jogo","Jogo"],["tabela","tabela","Tabelas"],["jogador","jogador","Jogador"],["clube","clube","Clube"],["historia","hist","Hist\xF3ria"]].map(([n,s,a],r)=>`<button data-nav="${n}" ${r===t?'aria-current="page"':""}>${ds(s)}${a}${r===2&&e>0?`<i>${e}</i>`:""}</button>`).join("")}</nav>`},Eo=(i,t)=>Oe(t,"[data-nav]",e=>i.ir(e.dataset.nav));async function R0(i){let{C:t,W:e}=i;if(t.fim)return i.ir("fimCarreira");qn("carreira");let n=r0(t,e);if(i.salva(),!n)return i.ir("fimTemporada");let s=e.D.clubes[t.clube],a=t.eu,r=t.T,o=mn(n.comp);i.vit.modo="corpo",i.vit.lado=.62;let l=Fn(e,n.eu),c=Fn(e,n.adv),u=n.casa?[l,c]:[c,l],f=A0(i,n,i.fotoEu),d=()=>{Vt("ok"),i.ir("pre",n)},h=hn(i,`<div class="fundoT"></div>${f.html}<div class="cab">${ke(s)}<div><b>${Rt(a.camisa)}</b><span>${t.ano} \xB7 ${Qe(t)} anos \xB7 ${wd[aa(t,e)]}</span></div><div class="ovr"><strong>${Xn(t)}</strong><span>geral</span></div></div>${w0(t,e)}<div class="vao"></div><div class="folha" style="--c:${o.c};--o:${o.o}">${dh(n.comp,n.fase,Rd(t,e,n))}<div class="duel mini"><div>${ke(u[0])}<b>${Rt(u[0].n)}</b></div><i>\xD7</i><div><b>${Rt(u[1].n)}</b>${ke(u[1])}</div></div><div class="med"><div><span>Energia <b>${Math.round(t.energia)}%</b></span>${ch(t.energia,100,t.energia<35?"ver":"li")}</div><div><span>Confian\xE7a <b>${Math.round(t.moral)}</b></span>${ch(t.moral)}</div></div><div class="lin acoes"><button class="bt p" data-joga>Jogar</button><button class="bt" data-sim>Simular</button><button class="bt" data-des>Descansar</button></div></div>${Ao(i,0)}`,"mapa");if(Eo(i,h),f.liga(h,d),Oe(h,".chips [data-aba]",p=>i.ir("tabela",p.dataset.aba)),i.vit.retrato({dna:a.dna,kit:n.sel?e.D.sel[a.pais]:s,num:a.num,nome:a.camisa,idade:Qe(t),chuteira:a.chut,cor:o.c}).then(p=>{p&&(i.fotoEu=p,f.poe(h,p))}).catch(p=>console.warn(p)),h.querySelector("[data-joga]").onclick=d,h.querySelector("[data-sim]").onclick=()=>{let[p,v]=Pd(t,e,n);i.ir("pos",{j:n,R:p,i:v})},h.querySelector("[data-des]").onclick=()=>{let[p,v]=c0(t,e,n);i.ir("pos",{j:n,R:p,i:v})},r.ix>2&&t.vidaEm!==r.ix&&he(t.sem+t.ano*50+r.ix)()<.16){t.vidaEm=r.ix;let p=he(t.sem+t.ano*51+r.ix).de(g0),v=await i.pergunta({tit:p.t,txt:p.q,sim:p.a[0],nao:p.b[0],par:!0});i.nota(v0(t,v?p.a:p.b)),i.salva(),i.tela===h&&R0(i)}}function C0(i,t){let{C:e,W:n}=i,s=e.T,a=[["liga",n.ligas[s.liga].nome]];s.copa&&a.push(["copa",s.copa.n]),s.cont&&a.push(["cont",s.cont.n]),s.sel&&a.push(["sel",s.sel.n]),a.push(["art","Artilheiros"],["res","Resultados"]);let r=a.some(h=>h[0]===t)?t:"liga",o=e.clube,l=Us(e.eu.pais),c=(h,p=()=>"")=>`<table><thead><tr><th></th><th>Time</th><th>J</th><th>V</th><th>SG</th><th>P</th></tr></thead><tbody>${Wi(h).map((v,m)=>`<tr class="${v===o||v===l?"eu":""} ${p(m)}"><td>${m+1}</td><td><span class="tt">${ke(Fn(n,v))}${Rt(Cn(n,v))}</span></td><td>${h[v][1]}</td><td>${h[v][2]}</td><td>${h[v][5]-h[v][6]}</td><td>${h[v][0]}</td></tr>`).join("")}</tbody></table>`,u=h=>{let p={};for(let g of h.h)(p[g[0]]??=[]).push(g);let v=Object.keys(p).map(Number).sort((g,_)=>g-_),m="";return h.at&&h.at.length>1&&(m+=`<div class="sec"><h2>Pr\xF3xima fase: ${Ci(h.at.length)}</h2><div class="chave">${AM(h.at).slice(0,8).map(([g,_])=>`<div class="${[g,_].some(S=>S===o||S===l)?"meu":""}"><span>${Rt(Cn(n,g))}</span><b></b><b></b><span>${Rt(Cn(n,_))}</span></div>`).join("")}</div></div>`),h.camp&&(m+=`<div class="cx centro sec"><p class="mu">Campe\xE3o</p><h2>${Rt(Cn(n,h.camp))}</h2></div>`),m+v.map(g=>`<div class="sec"><h2>${Ci(g)}</h2><div class="chave">${p[g].map(([,_,S,M,T,y,x])=>`<div class="${[_,S].some(b=>b===o||b===l)?"meu":""}"><span>${Rt(Cn(n,_))}</span><b>${M}${y!=null?` (${y})`:""}</b><b>${T}${x!=null?` (${x})`:""}</b><span>${Rt(Cn(n,S))}</span></div>`).join("")}</div></div>`).join("")||m||'<p class="mu">Os confrontos aparecem aqui quando a fase come\xE7ar.</p>'},f="";if(r==="liga"){let h=s.liga,p=n.ligas[h].clubes.length;f=`<p class="mu pq">Rodada ${s.rd} de ${s.N}</p>`+c(s.tab,v=>h==="BRA2"?v<4?"z1":"":v<(h==="BRA1"?7:4)?"z1":h==="BRA1"&&v>=p-4?"z2":"")}else if(r==="copa")f=u(s.copa);else if(r==="cont"||r==="sel"){let h=r==="cont"?s.cont:s.sel,p=h.G.findIndex(v=>v.includes(r==="cont"?o:l));f=(h.fase==="m"?u(h):"")+(p>=0?`<div class="sec"><h2>Seu grupo</h2>${c(h.tab[p],v=>v<2?"z1":"")}</div>`:"")+h.tab.map((v,m)=>m===p?"":`<div class="sec"><h2>Grupo ${"ABCDEFGHIJKL"[m]}</h2>${c(v,g=>g<2?"z1":"")}</div>`).join("")}else r==="art"?f=`<table><thead><tr><th></th><th>Jogador</th><th>Gols</th></tr></thead><tbody>${Cd(e,n,20).map((h,p)=>`<tr class="${h.eu?"eu":""}"><td>${p+1}</td><td><span class="tt">${ke(n.D.clubes[h.c])}${Rt(h.n)}</span></td><td>${h.g}</td></tr>`).join("")}</tbody></table>`:f=s.res.length?`<ul class="li">${s.res.map(([h,p,v,m,g,_,S])=>`<li>${ke(Fn(n,h))}<div><b>${p} a ${v} ${Rt(Cn(n,h))}</b><small>${Rt(m)}${g?` \xB7 ${g} ${g>1?"gols":"gol"}`:""}${_?` \xB7 ${_} assist.`:""}</small></div><span class="d"><span class="tag ${p>v?"li":""}">${S?wo(S):"fora"}</span></span></li>`).join("")}</ul>`:'<p class="mu">Seus jogos desta temporada aparecem aqui.</p>';let d=hn(i,`${mi("Tabelas",!1)}<div class="abas">${a.map(([h,p])=>`<button data-aba="${h}" aria-pressed="${h===r}">${["liga","copa","cont","sel"].includes(h)?T0(p):""}${Rt(p)}</button>`).join("")}</div><div class="rola">${f}</div>${Ao(i,1)}`,"cheia");Oe(d,"[data-aba]",h=>C0(i,h.dataset.aba)),Eo(i,d)}var AM=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e],i[e+1]]);return t};function P0(i){let{C:t,W:e}=i,n=t.T.est,s=hn(i,`${mi(Rt(t.eu.nome),!1,`<strong style="font-size:2rem;font-weight:820;font-stretch:80%">${Xn(t)}</strong>`)}<div class="rola"><p class="mu">${pd[t.eu.pos]} \xB7 p\xE9 ${t.eu.pe==="E"?"esquerdo":"direito"} \xB7 ${wo((t.eu.alt/100).toFixed(2))} m \xB7 ${Ds[t.eu.pais]}</p><div class="nums sec"><div><strong>${n.j}</strong><span>jogos</span></div><div><strong>${n.g}</strong><span>gols</span></div><div><strong>${n.a}</strong><span>assist.</span></div><div><strong>${n.nn?wo((n.n/n.nn).toFixed(1)):"\u2013"}</strong><span>nota</span></div></div><div class="cx sec" style="display:flex;align-items:center;gap:14px"><strong style="font-size:2.2rem;font-weight:820;font-stretch:80%;color:var(--li)">${t.pe}</strong><p>${t.pe?"pontos de evolu\xE7\xE3o para gastar":"pontos de evolu\xE7\xE3o. Jogue bem para ganhar mais."}</p></div><div class="sec">${b0(t,!0)}</div><div class="sec"><h2>Visual</h2><div class="lin"><button class="bt" data-vis>Mudar cabelo e barba</button></div></div></div>${Ao(i,2)}`,"cheia");Eo(i,s);let a=s.querySelector(".rola");a.scrollTop=i.rolJ||0,Oe(s,"[data-sobe]",r=>{h0(t,r.dataset.sobe)&&(Vt("sobe"),i.rolJ=a.scrollTop,i.salva(),P0(i),i.rolJ=0)}),s.querySelector("[data-vis]").onclick=()=>EM(i)}function EM(i){let{C:t,W:e}=i,n=t.eu.dna;i.vit.modo="rosto",i.vit.lado=.62;let s=()=>i.vit.mostra({dna:n,kit:e.D.clubes[t.clube],num:t.eu.num,nome:t.eu.camisa,idade:Qe(t),chuteira:t.eu.chut});s();let a=hn(i,`${mi("Visual")}<div class="vao" data-gira></div><div class="meio"><div class="rola pil"><div class="campo"><span>Corte</span><div class="op" data-cab>${Object.keys(ei).map(o=>`<button data-v="${o}" aria-pressed="${o===n.cabelo}">${ei[o].n}</button>`).join("")}</div></div><div class="campo"><span>Cor</span><div class="op" data-cor>${Object.keys(ss).map(o=>`<button class="cor" style="--k:${ss[o]}" data-v="${o}" aria-label="${o}" aria-pressed="${o===n.corCabelo}"></button>`).join("")}</div></div><div class="campo"><span>Barba</span><div class="op" data-barba>${[[0,"Sem"],[.35,"Rala"],[.62,"Curta"],[.95,"Cheia"]].map(([o,l])=>`<button data-v="${o}" aria-pressed="${Math.abs((n.barba||0)-o)<.1}">${l}</button>`).join("")}</div></div><div class="campo"><span>Chuteira</span><div class="op" data-chut>${["#f5f7fa","#c9ff3d","#ff5a1f","#17171b","#2ad4ff","#ff4fa0","#1f6bff","#50555e"].map((o,l)=>`<button class="cor" style="--k:${o}" data-v="${l}" aria-label="Chuteira ${l+1}" aria-pressed="${l===t.eu.chut}"></button>`).join("")}</div></div></div></div>`);i.vit.arrasta(a.querySelector("[data-gira]")),a.querySelector("[data-volta]").onclick=()=>{i.salva(),i.ir("jogador")};let r=(o,l)=>Oe(a,o+" button",c=>{l(c.dataset.v),a.querySelectorAll(o+" button").forEach(u=>u.setAttribute("aria-pressed",u===c)),s()});r("[data-cab]",o=>n.cabelo=o),r("[data-cor]",o=>n.corCabelo=o),r("[data-barba]",o=>n.barba=+o),r("[data-chut]",o=>{t.eu.chut=+o,i.vit.modo="corpo"})}function I0(i){let{C:t,W:e}=i,n=e.D.clubes[t.clube],s=[...e.el.get(t.clube)].sort((r,o)=>o.f-r.f).slice(0,18),a=hn(i,`${mi(Rt(n.n),!1,ke(n).replace('class="','style="width:38px;height:44px" class="'))}<div class="rola"><div class="cx"><div class="comp"><span>Sal\xE1rio por jogo</span><b>${lr(t.contrato.sal)}</b></div><div class="comp"><span>Contrato at\xE9</span><b>${t.contrato.ate}</b></div><div class="comp"><span>Saldo</span><b>${lr(t.din)}</b></div><div class="comp"><span>Papel no time</span><b>${wd[aa(t,e)]}</b></div><div class="comp"><span>Fama</span><b>${Math.round(t.rep)}</b></div></div><div class="sec"><h2>Sua equipe</h2><ul class="li">${Object.keys(lh).map(r=>{let o=t.equipe[r],l=ih(o);return`<li><div><b>${lh[r].n} \xB7 n\xEDvel ${o}</b><small>${lh[r].d}</small></div><span class="d">${o<3?`<button class="bt" style="min-height:46px;padding:8px 14px" data-eq="${r}" ${t.din<l?"disabled":""}>${lr(l)}</button>`:'<span class="tag li">M\xE1ximo</span>'}</span></li>`}).join("")}</ul></div><div class="sec"><h2>Elenco</h2><table><thead><tr><th></th><th>Jogador</th><th>Idade</th><th>Geral</th></tr></thead><tbody>${s.map(r=>`<tr><td>${r.p}</td><td>${Rt(r.c)}</td><td>${e.ano-r.a}</td><td>${Math.round(r.f)}</td></tr>`).join("")}</tbody></table></div></div>${Ao(i,3)}`,"cheia");Eo(i,a),Oe(a,"[data-eq]",r=>{u0(t,r.dataset.eq)&&(Vt("moeda"),i.salva(),I0(i))})}function RM(i){let{C:t,W:e}=i,n={};for(let r of t.trofeus)(n[r.n]??=[]).push(r.ano);let s=Ld(t),a=hn(i,`${mi("Hist\xF3ria",!1)}<div class="rola"><div class="nums"><div><strong>${t.tot.j}</strong><span>jogos</span></div><div><strong>${t.tot.g}</strong><span>gols</span></div><div><strong>${t.tot.a}</strong><span>assist.</span></div><div><strong>${t.tot.sel}</strong><span>sele\xE7\xE3o</span></div></div><div class="cx sec"><div class="comp"><span>Legado</span><b>${Dd(s)} \xB7 ${s}</b></div></div><div class="sec"><h2>T\xEDtulos</h2>${Object.keys(n).length?`<ul class="li">${Object.entries(n).map(([r,o])=>`<li><div><b>${Rt(r)}</b><small>${o.join(", ")}</small></div><strong class="d">${o.length}</strong></li>`).join("")}</ul>`:'<p class="mu">A primeira ta\xE7a vai aparecer aqui.</p>'}</div>${t.premios.length?`<div class="sec"><h2>Pr\xEAmios</h2><ul class="li">${t.premios.map(r=>`<li><div><b>${Rt(r.n)}</b></div><span class="d mu">${r.ano}</span></li>`).join("")}</ul></div>`:""}<div class="sec"><h2>Temporadas</h2>${t.hist.length?`<table><thead><tr><th>Ano</th><th>Clube</th><th>J</th><th>G</th><th>A</th><th>Geral</th></tr></thead><tbody>${[...t.hist].reverse().map(r=>`<tr><td>${r.ano}</td><td><span class="tt">${ke(e.D.clubes[r.cl])}${Rt(e.D.clubes[r.cl].n)}</span></td><td>${r.j}</td><td>${r.g}</td><td>${r.a}</td><td>${r.ov}</td></tr>`).join("")}</tbody></table>`:'<p class="mu">Sua primeira temporada ainda est\xE1 em andamento.</p>'}</div><div class="sec pil"><button class="bt v" data-ir="titulo">Menu principal</button>${Qe(t)>=33?'<button class="bt v r" data-apos>Anunciar aposentadoria</button>':""}</div></div>${Ao(i,4)}`,"cheia");Eo(i,a),Oe(a,"[data-ir]",r=>i.ir(r.dataset.ir)),a.querySelector("[data-apos]")?.addEventListener("click",async()=>{await i.pergunta({tit:"Encerrar a carreira?",txt:"Esta temporada termina agora e voc\xEA n\xE3o joga mais com este atleta.",sim:"Pendurar as chuteiras",nao:"Continuar jogando"})&&(Id(t,e),t.fim=!0,i.salva(),i.ir("fimCarreira"))})}var L0=(i,t)=>`<ul class="obj">${i.objetivos.map((e,n)=>`<li class="${t&&t[n]?"on":""}"><svg viewBox="0 0 24 24"><path d="M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6L3.400 9.800l6-.8z"/></svg>${e.t}</li>`).join("")}</ul>`;function CM(i,t){let{C:e,W:n}=i,s=i.P=x0(e,n,t),a=mn(t.comp),r=e.eu,[o,l]=t.casa?[t.eu,t.adv]:[t.adv,t.eu];i.vit.modo="busto",i.vit.lado=.62,i.vit.mostra({dna:r.dna,kit:t.sel?n.D.sel[r.pais]:n.D.clubes[e.clube],num:r.num,nome:r.camisa,idade:Qe(e),chuteira:r.chut,cor:a.c});let c=hn(i,`<header class="topo so"><button class="iv" data-volta aria-label="Voltar">${ds("volta")}</button></header><div class="abre">${ni(a,"tc")}<h1>${Rt(t.comp)}</h1><p>${Rt(t.fase)}</p></div><div class="vao" data-gira></div><div class="meio pre"><div class="duel"><div>${ke(Fn(n,o))}<b>${Rt(Cn(n,o))}</b><small>for\xE7a ${Math.round(zn(n,o))}</small></div><i>\xD7</i><div>${ke(Fn(n,l))}<b>${Rt(Cn(n,l))}</b><small>for\xE7a ${Math.round(zn(n,l))}</small></div></div><p class="vale">${Rt(Rd(e,n,t))}</p><div class="rola">${L0(s)}<div class="tresI"><div><b>${s.entra?`Aos ${s.entra}'`:"Titular"}</b><span>seu papel</span></div><div><b>${s.lances.length}</b><span>lances</span></div><div><b>${Math.min(2,e.voltas)} de ${e.voltas}</b><span>voltas</span></div></div>${e.energia<45?'<p class="pq" style="color:var(--ver);margin-top:8px">Cansado: velocidade, drible e foco caem hoje.</p>':""}</div><div class="pes"><button class="bt p" data-vai>Entrar em campo</button></div></div>`,"preJ");c.style.setProperty("--c",a.c),c.style.setProperty("--o",a.o),i.vit.arrasta(c.querySelector("[data-gira]")),c.querySelector("[data-volta]").onclick=()=>i.ir("casa"),c.querySelector("[data-vai]").onclick=()=>{Vt("ok"),_o(`${t.comp}. ${t.fase}.`,2),IM(i,t,s)}}var PM=(i,t,e,n)=>{let s=Fn(e,t.casa?t.eu:t.adv),a=Fn(e,t.casa?t.adv:t.eu),r=zn(e,t.casa?t.eu:t.adv),o=he(t.id+3);return{casa:s,fora:a,comp:t.comp,meu:t.casa?0:1,hora:o.de(["tarde","noite","poente","noite","manha","tarde"]),porte:t.peso>=1.6||r>82?3:r>74?2:r>66?1:0,lotacao:$(.62+t.peso*.2+o()*.12,.5,.99)}};async function IM(i,t,e){let{C:n,W:s}=i,a=Fn(s,t.eu),r=Fn(s,t.adv),o=t.casa?[a,r]:[r,a],l=()=>t.casa?e.g:[e.g[1],e.g[0]],u=Math.min(2,n.voltas),f=!1;qn(null);let d={n:t.comp,fase:t.fase},h=hn(i,`${dh(t.comp,t.fase,"","larga")}<div class="tplac"><div>${ke(o[0])}<b>${Rt(o[0].n)}</b></div><strong></strong><div>${ke(o[1])}<b>${Rt(o[1].n)}</b></div></div><p class="tmin">0'</p><div class="tbar"><i></i>${e.lances.map(C=>`<u style="left:${C.min/93*100}%"></u>`).join("")}</div><ol class="feed" aria-live="polite"></ol><div class="pes"><button class="bt" data-ac>Acelerar</button></div>`,"cheia trans"),p=h.querySelector(".feed"),v=(C,D,P="")=>{let N=document.createElement("li");for(N.className=P,N.innerHTML=`<b>${C}'</b><span>${D}</span>`,p.prepend(N);p.children.length>14;)p.lastChild.remove()},m=()=>{let[C,D]=l();h.querySelector(".tplac strong").innerHTML=`${C}<em>\u2013</em>${D}`};m(),h.querySelector("[data-ac]").onclick=()=>{f=!0};let g=i.cenaPara(PM(i,t,s,n));g.catch(()=>{});let _=Ud(n),S=[...e.fundo.map(C=>({...C,k:"gol"})),...e.txt.map(C=>({...C,k:"txt"})),...e.lances.map((C,D)=>({...C,k:"lance",i:D}))].sort((C,D)=>C.min-D.min);e.entra&&S.push({min:e.entra,k:"entra"}),S.sort((C,D)=>C.min-D.min),v(0,"Come\xE7a o jogo."),Vt("apito");let M=0,T=0;i.emJogo=!0;let y=performance.now(),x=h.querySelector(".tmin"),b=h.querySelector(".tbar i");for(i.laco=C=>{xo({on:!0,hype:.25,porte:.7},C)};M<93||T<S.length;){await Vi(30);let C=performance.now(),D=Math.min(.1,(C-y)/1e3);if(y=C,i.tela!==h&&!i.noLance)return;let P=S[T];for(M+=D*(f?75:15),P&&M>=P.min&&(M=P.min),x.textContent=Math.min(90,Math.floor(M))+(M>90?"+'":"'"),b.style.width=M/93*100+"%";T<S.length&&S[T].min<=M;){let N=S[T++];if(N.k==="txt")v(N.min,Rt(N.t));else if(N.k==="entra")v(N.min,`<strong>${Rt(n.eu.camisa)}</strong> entra em campo.`);else if(N.k==="gol")e.g[N.lado]++,m(),Vt("gol",{meu:!N.lado}),v(N.min,`Gol de ${Rt(N.quem)}! ${Rt(N.lado?r.n:a.n)}.`,N.lado?"gc":"gl"),await Vi(f?250:850);else{v(N.min,"<strong>Lance decisivo.</strong>"),i.veu(!0,Ls[N.tipo],`${N.min}' \xB7 ${Rt(o[0].s)} ${l().join(" a ")} ${Rt(o[1].s)}`,d),i.noLance=!0;let U=await g,L=i.jogoPara(U),F=[_,...e.E0.filter(G=>G.vaga!=="GOL").slice(0,5)],O=await L.jogar({lance:{semente:N.semente,tipo:N.tipo,ataque:F,defesa:e.A0.filter(G=>["ZAG","LD","LE","VOL","MC"].includes(G.vaga)),goleiro:e.A0[0],forca:e.forca,dif:n.dif,heroiComeca:N.comeca},placar:{eu:a,ele:r,casa:t.casa,g:e.g,min:N.min+"'",comp:d},meta:e.objetivos.filter((G,q)=>!Fd(e,G)).slice(-2).map(G=>G.t).join(" \xB7 "),voltas:u});if(i.noLance=!1,O.r==="abandono"){i.emJogo=!1;let[G,q]=Pd(n,s,t);i.laco=null,i.ir("pos",{j:t,R:G,i:q});return}L.S.chuteCurva=L.S.chute?.curva||0,_0(e,e.lances[N.i],O,L.S),u-=O.voltas||0,n.voltas-=O.voltas||0,i.troca(h),i.laco=G=>xo({on:!0,hype:.25,porte:.7},G);let H=e.lances[N.i].gol;h.querySelectorAll(".tbar u")[N.i].classList.toggle("f",!!H),m(),H?v(N.min,`Gol de ${Rt(H.quem||a.n)}!${H.golaco?" Gola\xE7o.":""}`,"gl"):v(N.min,{interceptado:"A defesa cortou.",desarme:"Perdeu na dividida.",defesa:"O goleiro salvou.",goleiro:"Bola com o goleiro.",fora:"Para fora.",impedimento:"Impedimento."}[O.r]||"O lance n\xE3o deu em nada."),y=performance.now()}}if(M>=93&&T>=S.length)break}Vt("apitoLongo"),v(90,"Fim de jogo."),t.mata&&e.g[0]===e.g[1]&&(await Vi(900),e.p=await LM(i,t,e,_,await g,a,r),e.p||(e.p=ar(zn(s,t.eu),zn(s,t.adv),he(t.id)))),i.emJogo=!1,await Vi(f?300:1100);let R=y0(e),A=oh(n,s,t,R);i.salva(),i.laco=null,i.ir("pos",{j:t,R,i:A,p:e})}async function LM(i,t,e,n,s,a,r){let o=he(t.id*3+1),l=0,c=0,u=0,f="",d=()=>t.casa?`${l} a ${c}`:`${c} a ${l}`,h=[n,...e.E0.filter(p=>p.vaga!=="GOL").slice(0,5)];for(;;){u++,i.veu(!0,`P\xEAnaltis: ${d()}`,`${f}${u}\xAA cobran\xE7a`,{n:t.comp,fase:t.fase}),u>1&&await Vi(1100),i.noLance=!0;let p=i.jogoPara(s),v=[...h],m=(u-1)%6;[v[0],v[m]]=[v[m],v[0]];let g=await p.jogar({lance:{semente:t.id*11+u*37>>>0,tipo:"penalti",ataque:v.slice(0,3).map((M,T)=>({...M,heroi:M.id==="eu"})),defesa:e.A0.filter(M=>M.vaga!=="GOL"),goleiro:e.A0[0],forca:e.forca,dif:i.C?.dif??1,heroiComeca:m===0,fixo:!0,soUm:!0},placar:{eu:a,ele:r,casa:t.casa,g:[l,c],min:"P\xEAn.",comp:{n:t.comp,fase:"P\xEAnaltis"}},meta:"S\xF3 a primeira batida vale",voltas:0});if(i.noLance=!1,g.r==="abandono")return null;g.r==="gol"&&l++;let _=o()<.76;_&&c++,f=_?`${Rt(r.n)} marcou. `:`${Rt(r.n)} perdeu. `;let S=Math.max(0,5-u);if(u>=5?l!==c:l-c>S||c-l>S)break;if(u>12){l++;break}}return i.veu(!0,`P\xEAnaltis: ${d()}`,l>c?/^Final/.test(t.fase)?"A ta\xE7a \xE9 sua!":"Classifica\xE7\xE3o garantida!":"N\xE3o deu desta vez.",{n:t.comp,fase:t.fase}),await Vi(1900),i.veu(!1),[l,c]}function DM(i,{j:t,R:e,i:n,p:s}){let{C:a,W:r}=i,o=Fn(r,t.eu),l=Fn(r,t.adv),c=t.casa?[o,l]:[l,o],u=t.casa?e.g:[e.g[1],e.g[0]],f=n.titulo?"Campe\xE3o!":n.v?"Vit\xF3ria":n.em?"Empate":"Derrota";qn(n.titulo?"vitoria":"carreira"),n.titulo&&Vt("taca");let d=hn(i,`${n.titulo?`<div class="campeao" style="--c:${mn(n.titulo).c};--o:${mn(n.titulo).o}">${ni(mn(n.titulo),"tc")}<h1>Campe\xE3o!</h1><p>${Rt(n.titulo)} ${a.ano}</p></div>`:dh(t.comp,t.fase,"","larga")}<div class="rola" style="padding-top:18px">${n.titulo?"":`<h1 class="centro" style="font-size:2rem">${f}</h1>`}<div class="res"><div class="pl">${ke(c[0])}<strong>${u[0]}\u2013${u[1]}</strong>${ke(c[1])}</div>${e.p?`<p class="mu">P\xEAnaltis: ${t.casa?e.p[0]:e.p[1]} a ${t.casa?e.p[1]:e.p[0]}</p>`:""}</div>${s?`<div class="centro" style="margin:14px 0">${hh(s.estrelas,"g")}</div><div class="cx">${L0(s,s.estrelas)}</div>`:""}${e.jogou?`<div class="nums sec"><div><strong>${wo(e.nota.toFixed(1))}</strong><span>nota</span></div><div><strong>${e.meus}</strong><span>gols</span></div><div><strong>${e.assist}</strong><span>assist.</span></div><div><strong style="color:var(--li)">+${n.pe}</strong><span>evolu\xE7\xE3o</span></div></div>`:`<p class="cx centro">Voc\xEA descansou. Energia em ${Math.round(a.energia)}%.</p>`}<div class="cx sec"><div class="comp"><span>Cach\xEA</span><b>${lr(n.din)}</b></div>${n.elim?`<div class="comp"><span>${Rt(t.comp)}</span><b style="color:var(--ver)">Eliminado</b></div>`:""}${n.classificou?`<div class="comp"><span>${Rt(t.comp)}</span><b style="color:var(--li)">Classificado</b></div>`:""}</div></div><div class="pes"><button class="bt p" data-vai>Continuar</button>${a.pe>=bo(Math.min(...Object.values(a.eu.at)))&&e.jogou?`<button class="bt v" data-ev>Evoluir atributos (${a.pe})</button>`:""}</div>`,"cheia");s&&s.estrelas.forEach((h,p)=>h&&setTimeout(()=>Vt("estrela",{i:p}),180*p+80)),n.titulo&&i.confete(o.c),i.salva(),d.querySelector("[data-vai]").onclick=()=>i.ir("casa"),d.querySelector("[data-ev]")?.addEventListener("click",()=>i.ir("jogador"))}function NM(i){let{C:t,W:e}=i,n=t.hist.at(-1);(!n||n.ano!==t.ano)&&(n=Id(t,e),t.prop=d0(t,e),i.salva()),qn(n.tr.length||n.pr.length?"vitoria":"carreira");let s=e.D.clubes[n.cl],a=hn(i,`<div class="rola" style="padding-top:26px"><p class="mu centro">Temporada ${n.ano}</p><h1 class="centro" style="font-size:2rem;margin:4px 0 16px">${n.pos}\xBA lugar</h1><p class="centro" style="margin:-10px 0 16px">${Rt(e.D.ligas.find(r=>r.id===n.liga).nome)}</p><div class="nums"><div><strong>${n.j}</strong><span>jogos</span></div><div><strong>${n.g}</strong><span>gols</span></div><div><strong>${n.a}</strong><span>assist.</span></div><div><strong>${wo(n.n)}</strong><span>nota</span></div></div>${n.sobe?'<p class="cx sec" style="color:var(--li)">Acesso \xE0 S\xE9rie A garantido.</p>':n.cai?'<p class="cx sec" style="color:var(--ver)">O clube foi rebaixado.</p>':""}${n.tr.length?`<div class="cx sec"><h2>T\xEDtulos</h2><ul class="li">${n.tr.map(r=>`<li><b>${Rt(r)}</b></li>`).join("")}</ul></div>`:""}${n.pr.length||n.rk?`<div class="cx sec"><h2>Pr\xEAmios</h2><ul class="li">${n.pr.map(r=>`<li><b>${Rt(r)}</b></li>`).join("")}${n.rk>1?`<li><div><b>${n.rk}\xBA na elei\xE7\xE3o de Melhor do Mundo</b></div></li>`:""}</ul></div>`:""}</div><div class="pes"><button class="bt p" data-vai>${Qe(t)>=40?"Encerrar a carreira":"Ver propostas"}</button></div>`,"cheia");n.tr.length&&i.confete(s.c),a.querySelector("[data-vai]").onclick=()=>{Qe(t)>=40?(t.fim=!0,i.salva(),i.ir("fimCarreira")):i.ir("mercado")}}function UM(i){let{C:t,W:e}=i,n=t.contrato.ate<=t.ano,s=f0(t),a=t.prop||[],r=(c,u)=>{let f=e.D.clubes[c.c];return`<div class="cx">${ke(f)}<div><b style="font-size:1.08rem">${Rt(f.n)}</b><p class="mu pq">${Rt(e.ligas[e.ligaDe[c.c]].nome)}</p></div><dl><div><dt>Sal\xE1rio por jogo</dt><dd>${lr(c.sal)}</dd></div><div><dt>Contrato</dt><dd>${c.anos} anos</dd></div><div><dt>For\xE7a do time</dt><dd>${Math.round(e.forca(c.c))}</dd></div></dl><button class="bt ${u?"":"p"}" data-as="${c.c}">${u?"Renovar":"Assinar"}</button></div>`},o=hn(i,`${mi("Propostas",!1)}<div class="rola"><p class="mu" style="margin-bottom:12px">${n?"Seu contrato acabou. Escolha onde jogar.":`Seu contrato vai at\xE9 ${t.contrato.ate}. D\xE1 para sair agora ou ficar.`}</p><div class="prop">${r(s,!0)}${a.map(c=>r(c)).join("")}</div></div>${n?"":'<div class="pes"><button class="bt v" data-fica>Cumprir o contrato atual</button></div>'}`,"cheia"),l=()=>{let c=m0(t,e);t.prop=null,i.salva();let u=Object.keys(c);i.ir("casa"),u.length&&i.nota(`A idade pesa: ${u.slice(0,3).map(f=>sa[f].toLowerCase()+" \u2212"+c[f]).join(", ")}`)};Oe(o,"[data-as]",c=>{let u=[s,...a].find(f=>f.c===c.dataset.as);p0(t,u),Vt("sobe"),l()}),o.querySelector("[data-fica]")?.addEventListener("click",l)}function FM(i){let{C:t,W:e}=i,n=Ld(t);qn("vitoria");let s=[...t.hist].sort((o,l)=>l.g+l.a-o.g-o.a)[0],a=[...new Set(t.hist.map(o=>o.cl))],r=hn(i,`<div class="rola" style="padding-top:30px"><p class="mu centro">Fim de carreira aos ${Qe(t)}</p><h1 class="centro" style="font-size:2.3rem">${Rt(t.eu.nome)}</h1><p class="centro grande" style="color:var(--li);margin:16px 0 4px">${n}</p><p class="centro">${Dd(n)}</p><div class="nums sec"><div><strong>${t.tot.j}</strong><span>jogos</span></div><div><strong>${t.tot.g}</strong><span>gols</span></div><div><strong>${t.tot.a}</strong><span>assist.</span></div><div><strong>${t.trofeus.length}</strong><span>t\xEDtulos</span></div></div><div class="cx sec"><div class="comp"><span>Sele\xE7\xE3o</span><b>${t.tot.sel} jogos, ${t.tot.sg} gols</b></div>${s?`<div class="comp"><span>Melhor ano</span><b>${s.ano}: ${s.g} gols</b></div>`:""}<div class="comp"><span>Melhor geral</span><b>${Math.max(...t.hist.map(o=>o.ov))}</b></div></div><div class="cx"><h2>Clubes</h2><ul class="li">${a.map(o=>`<li>${ke(e.D.clubes[o])}<div><b>${Rt(e.D.clubes[o].n)}</b><small>${t.hist.filter(l=>l.cl===o).map(l=>l.ano).join(", ")}</small></div></li>`).join("")}</ul></div></div><div class="pes"><button class="bt p" data-leg>Seguir com a pr\xF3xima gera\xE7\xE3o (+${Math.min(6,1+Math.floor(n/450))})</button><button class="bt v" data-ir="titulo">Menu principal</button></div>`,"cheia");Oe(r,"[data-ir]",o=>i.ir("titulo")),r.querySelector("[data-leg]").onclick=()=>{i.N=null;let o=t.eu.nome.split(" ").slice(-1)[0];i.ir("nova",{legado:Math.min(6,1+Math.floor(n/450)),filho:o})}}function fh(i){let t=i.Q=i.Q||{a:"614",b:"1023",la:"BRA1",lb:"BRA1",dif:1,hora:"noite"},e=i.D.ligas,n=i.W0;qn("menu");let s=(r,o)=>`<div class="cx"><div style="display:flex;gap:14px;align-items:center;margin-bottom:12px">${ke(i.D.clubes[t[r]]).replace('class="','style="width:50px;height:58px" class="')}<div><h2>${Rt(i.D.clubes[t[r]].n)}</h2><p class="mu pq">${r==="a"?"Voc\xEA":"Advers\xE1rio"} \xB7 for\xE7a ${Math.round(n.forca(t[r]))}</p></div></div><div class="lin"><label class="campo"><span>Liga</span><select data-l="${o}">${e.map(l=>`<option value="${l.id}" ${l.id===t[o]?"selected":""}>${Rt(l.nome)}</option>`).join("")}</select></label><label class="campo"><span>Time</span><select data-t="${r}">${[...e.find(l=>l.id===t[o]).clubes].sort((l,c)=>i.D.clubes[l].n.localeCompare(i.D.clubes[c].n,"pt")).map(l=>`<option value="${l}" ${l===t[r]?"selected":""}>${Rt(i.D.clubes[l].n)}</option>`).join("")}</select></label></div></div>`,a=hn(i,`${mi("Amistoso")}<div class="rola">${s("a","la")}${s("b","lb")}<div class="cx pil"><div class="campo"><span>Dificuldade</span><div class="op" data-dif>${sh.map((r,o)=>`<button data-v="${o}" aria-pressed="${o===t.dif}">${r}</button>`).join("")}</div></div><div class="campo"><span>Hor\xE1rio</span><div class="op" data-hora>${[["manha","Manh\xE3"],["tarde","Tarde"],["poente","Fim de tarde"],["noite","Noite"]].map(([r,o])=>`<button data-v="${r}" aria-pressed="${r===t.hora}">${o}</button>`).join("")}</div></div></div></div><div class="pes"><button class="bt p" data-vai>Jogar 5 lances</button></div>`,"cheia");a.querySelector("[data-volta]").onclick=()=>i.ir("titulo"),a.querySelectorAll("select").forEach(r=>r.onchange=()=>{r.dataset.l?(t[r.dataset.l]=r.value,t[r.dataset.l==="la"?"a":"b"]=e.find(o=>o.id===r.value).clubes[0]):t[r.dataset.t]=r.value,fh(i)}),Oe(a,"[data-dif] button",r=>{t.dif=+r.dataset.v,fh(i)}),Oe(a,"[data-hora] button",r=>{t.hora=r.dataset.v,fh(i)}),a.querySelector("[data-vai]").onclick=async()=>{if(t.a===t.b){Vt("nao"),i.nota("Escolha dois times diferentes");return}Vt("ok");let r=i.D.clubes[t.a],o=i.D.clubes[t.b],l=us(n,t.a,n.ano),c=us(n,t.b,n.ano),u=Math.random()*1e9|0,f=he(u),d=[0,0],h=f.peso;qn(null),i.veu(!0,`${r.n} \xD7 ${o.n}`,"Preparando o est\xE1dio",{n:"Amistoso",fase:"5 lances"}),i.noLance=!0;let p=n.forca(t.a),v=await i.cenaPara({casa:r,fora:o,meu:0,hora:t.hora,porte:p>82?3:p>74?2:p>66?1:0,lotacao:.95}),m=i.jogoPara(v),g=["meia","contra","ponta","cara","sobra","falta","escanteio","lancamento"],_=l.filter(M=>M.vaga!=="GOL").slice(0,6).map((M,T)=>({...M,heroi:T===0}));for(let M=0;M<5;M++){let T=g.splice(f.int(0,g.length-1),1)[0],y=[14,31,52,70,86][M];M&&i.veu(!0,Ls[T],`${y}' \xB7 ${d.join(" a ")}`,{n:"Amistoso",fase:`Lance ${M+1} de 5`}),M&&f()<$(.24+(n.forca(t.b)-p)*.02,.08,.5)&&(d[1]++,i.nota(`${o.n} marcou no intervalo entre os lances`));let x=await m.jogar({lance:{semente:u+M*991,tipo:T,ataque:_,defesa:c.filter(b=>["ZAG","LD","LE","VOL","MC"].includes(b.vaga)),goleiro:c[0],forca:$((n.forca(t.b)-58)/33),dif:t.dif,heroiComeca:f()<.5},placar:{eu:r,ele:o,casa:!0,g:d,min:y+"'",comp:{n:"Amistoso",fase:`Lance ${M+1} de 5`}},meta:"",voltas:M===0?1:0});if(x.r==="abandono"){i.noLance=!1,i.ir("titulo");return}x.r==="gol"&&d[0]++}i.noLance=!1;let S=hn(i,`<div class="rola" style="padding-top:60px"><h1 class="centro" style="font-size:2rem">${d[0]>d[1]?"Vit\xF3ria":d[0]<d[1]?"Derrota":"Empate"}</h1><div class="res"><div class="pl">${ke(r)}<strong>${d[0]}\u2013${d[1]}</strong>${ke(o)}</div></div></div><div class="pes"><button class="bt p" data-de>Jogar de novo</button><button class="bt v" data-me>Menu principal</button></div>`,"cheia");S.querySelector("[data-de]").onclick=()=>i.ir("rapido"),S.querySelector("[data-me]").onclick=()=>i.ir("titulo")}}function zM(i){let t=i.des;qn("menu");let e=Object.values(t).reduce((s,a)=>s+a.filter(Boolean).length,0),n=hn(i,`${mi("Desafios",!0,`<span class="tag">${e} de ${uh.length*3} estrelas</span>`)}<div class="rola"><div class="gradeD">${uh.map((s,a)=>{let r=a===0||e>=a*1.2;return`<button data-i="${a}" class="${r?"":"fechado"}" ${r?"":"disabled"}><span class="nx">${a+1}</span><b>${s.n}</b><small>${r?s.d:`Abre com ${Math.ceil(a*1.2)} estrelas`}</small>${hh(t[a]||[0,0,0])}</button>`}).join("")}</div></div>`,"cheia");n.querySelector("[data-volta]").onclick=()=>i.ir("titulo"),Oe(n,"[data-i]",s=>OM(i,+s.dataset.i))}async function OM(i,t){let e=uh[t];Vt("ok");let n=[0,1,2].map(a=>[e.e[a*2],e.e[a*2+1]]);qn(null);let s=0;for(;;){i.veu(!0,e.n,n.map(_=>_[0]).join(" \xB7 "),{n:"Desafio",fase:"Desafio "+(t+1)}),i.noLance=!0;let a=["131","418","281","583","614","1023"],r=i.D.clubes[a[t%6]]||i.D.clubes[614],o=i.D.clubes[a[(t+3)%6]]||i.D.clubes[1023],l=_=>({vel:_,fin:_,pas:_,dri:_,cur:_,frz:_,cab:_,fol:_,frc:_,des:_,gol:_}),c=await i.cenaPara({casa:r,fora:o,meu:0,hora:["tarde","noite","poente","manha"][t%4],porte:Math.min(3,1+(t/5|0)),lotacao:.95}),u=i.W0,f=us(u,Object.keys(i.D.clubes).find(_=>i.D.clubes[_]===r),u.ano).filter(_=>_.vaga!=="GOL").slice(0,6).map((_,S)=>({..._,at:l(e.at),heroi:S===0})),d=us(u,Object.keys(i.D.clubes).find(_=>i.D.clubes[_]===o),u.ano).map(_=>({..._,at:l(Math.round(58+e.f*34))})),h=i.jogoPara(c),p=await h.jogar({lance:{semente:t*1e3+7+s*31,tipo:e.t,ataque:f,defesa:d.filter(_=>["ZAG","LD","LE","VOL","MC"].includes(_.vaga)),goleiro:d[0],forca:e.f,dif:1,heroiComeca:e.t!=="sobra"},placar:{eu:r,ele:o,casa:!0,g:[0,0],min:"90'",comp:{n:"Desafio",fase:e.n}},meta:n.map(_=>_[0]).join(" \xB7 "),voltas:0});if(i.noLance=!1,p.r==="abandono")return i.ir("desafios");p.curva=h.S.chute?.curva,p.reb=(h.S.defesas||0)>0;let v=n.map(_=>!!_[1](p)),m=i.des[t]||[0,0,0];i.des[t]=m.map((_,S)=>_||v[S]?1:0),i.salvaDes(),v[0]&&v.forEach((_,S)=>_&&setTimeout(()=>Vt("estrela",{i:S}),180*S));let g=await i.pergunta({tit:v[0]?"Desafio cumprido":"N\xE3o foi desta vez",html:`<div class="centro">${hh(v,"g")}</div><ul class="obj">${n.map((_,S)=>`<li class="${v[S]?"on":""}"><svg viewBox="0 0 24 24"><path d="M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6L3.400 9.800l6-.8z"/></svg>${_[0]}</li>`).join("")}</ul>`,sim:"Tentar de novo",nao:"Voltar aos desafios",par:!0});if(s++,!g)return i.ir("desafios")}}function D0(i){let t=i.C;qn("menu");let e=hn(i,`${mi("Treino livre")}<div class="rola"><p class="mu" style="margin-bottom:14px">Repita um tipo de lance quantas vezes quiser. ${t?"Seu jogador entra com os atributos atuais.":""}</p><div class="op" data-dif style="margin-bottom:16px">${sh.map((n,s)=>`<button data-v="${s}" aria-pressed="${s===(i.trD??0)}">${n}</button>`).join("")}</div><div class="li">${Object.entries(Ls).map(([n,s])=>`<button data-t="${n}"><div><b>${s}</b></div><span class="d">${ds("seta")}</span></button>`).join("")}</div></div>`,"cheia");e.querySelector("[data-volta]").onclick=()=>i.ir("titulo"),Oe(e,"[data-dif] button",n=>{i.trD=+n.dataset.v,D0(i)}),Oe(e,"[data-t]",n=>N0(i,n.dataset.t))}async function N0(i,t,e=Math.random()*1e9|0,n){Vt("ok"),qn(null);let s=i.C,a=s?i.W:i.W0,r=s?s.clube:"614",o=r==="1023"?"614":"1023",l=i.D.clubes[r],c=i.D.clubes[o];i.veu(!0,Ls[t],"Trace o lance com o dedo",{n:"Treino",fase:"Treino livre"}),i.noLance=!0;let u=await i.cenaPara({casa:l,fora:c,meu:0,hora:n||"tarde",porte:2,lotacao:.8}),f=i.jogoPara(u),d=us(a,r,a.ano).filter(g=>g.vaga!=="GOL").slice(0,6),h=s?[Ud(s),...d.slice(0,5)]:d.map((g,_)=>({...g,heroi:_===0})),p=us(a,o,a.ano),v=0,m=0;for(;;){let g=await f.jogar({lance:{semente:e+m*7919,tipo:t,ataque:h,defesa:p.filter(_=>["ZAG","LD","LE","VOL","MC"].includes(_.vaga)),goleiro:p[0],forca:.55,dif:i.trD??0,heroiComeca:m%2===0},placar:{eu:l,ele:c,casa:!0,g:[v,0],min:`Lance ${m+1}`,comp:{n:"Treino",fase:Ls[t]}},meta:m?`${v} de ${m} convertidos`:"",voltas:0});if(g.r==="abandono")return i.noLance=!1,i.ir("treino");m++,g.r==="gol"&&v++}}function ph(i){let t=i.cfg,e=(a,r)=>`<div class="aj"><span>${r}</span><button class="lig" role="switch" aria-label="${r}" aria-checked="${!!t[a]}" data-lig="${a}"></button></div>`,n=hn(i,`${mi("Ajustes")}<div class="rola"><div class="cx"><h2>Imagem</h2><div class="campo" style="margin-top:12px"><div class="op" data-q>${[[-1,"Autom\xE1tica"],[0,"Leve"],[1,"M\xE9dia"],[2,"Alta"]].map(([a,r])=>`<button data-v="${a}" aria-pressed="${a===t.q}">${r}</button>`).join("")}</div><p class="mu pq">Em uso: ${["leve","m\xE9dia","alta"][i.q]}. Mudar aqui reinicia o est\xE1dio.</p></div></div><div class="cx"><h2>Som</h2><div class="aj"><label for="vs">Efeitos e torcida</label><input id="vs" type="range" min="0" max="100" value="${t.som*100}"></div><div class="aj"><label for="vm">M\xFAsica</label><input id="vm" type="range" min="0" max="100" value="${t.mus*100}"></div>${e("voz","Narra\xE7\xE3o em portugu\xEAs")}${e("vib","Vibra\xE7\xE3o")}</div><div class="cx"><h2>Dados e cr\xE9ditos</h2><p class="mu pq" style="margin-top:8px">Nomes, idades e clubes v\xEAm de bases p\xFAblicas, com o retrato de meados de 2026 e as transfer\xEAncias conhecidas at\xE9 dezembro. As notas s\xE3o c\xE1lculo pr\xF3prio do jogo. Escudos e rostos s\xE3o desenhos do jogo, sem v\xEDnculo com clubes, ligas ou atletas. Lista completa em CREDITOS.md no reposit\xF3rio.</p></div><div class="cx pil"><button class="bt v" data-dicas>Ver as dicas de novo</button>${i.C?'<button class="bt v r" data-apaga>Apagar a carreira</button>':""}</div></div>`,"cheia");n.querySelector("[data-volta]").onclick=()=>i.ir("titulo"),Oe(n,"[data-lig]",a=>{t[a.dataset.lig]=t[a.dataset.lig]?0:1,i.salvaCfg(),ph(i)}),Oe(n,"[data-q] button",a=>{t.q=+a.dataset.v,i.salvaCfg(),i.defineQ(),ph(i)});let s=(a,r)=>n.querySelector(a).oninput=o=>{t[r]=o.target.value/100,i.salvaCfg()};s("#vs","som"),s("#vm","mus"),n.querySelector("[data-dicas]").onclick=()=>{i.dicas={},i.salvaDicas(),i.nota("As dicas voltam no pr\xF3ximo lance")},n.querySelector("[data-apaga]")?.addEventListener("click",async()=>{await i.pergunta({tit:"Apagar a carreira?",txt:"N\xE3o d\xE1 para desfazer.",sim:"Apagar",nao:"Cancelar"})&&(i.C=null,i.W=null,localStorage.removeItem("scoremaster.v1"),ph(i))})}var qi=i=>document.querySelector(i),gh=(i,t)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},vh=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},Bd=class{constructor(){this.tela=null,this.raiz=qi("#raiz"),this.cv=qi("#tela"),this.tela2=this.cv,this.cfg={som:.9,mus:.5,voz:1,vib:1,q:-1,...gh("scoremaster.cfg",{})},this.dicas=gh("scoremaster.dicas",{}),this.des=gh("scoremaster.desafios",{}),this.C=null,this.laco=null,this.vitSem=[11,42,77,105,203][new Date().getDate()%5],this.vitClube=["614","1023","199","131","418","221"][new Date().getDate()%6]}async iniciar(){let t=qi("#abertura .barra i"),e=(l,c)=>{t.style.width=l*100+"%",c&&(qi("#abertura p").textContent=c)},n=this.R=new Cc({canvas:this.cv,antialias:!0,powerPreference:"high-performance",stencil:!1});n.info.autoReset=!1,n.shadowMap.enabled=!0,n.shadowMap.type=Ks,n.outputColorSpace=Ue,this.cv.addEventListener("webglcontextlost",l=>{l.preventDefault(),location.reload()}),this.defineQ(),e(.08);let s=[document.fonts.load("800 20px Archivo").catch(()=>{}),Jp("assets/jogador.bin"),nm("assets/movimentos.bin"),nd(),oo(),fetch("assets/dados.json").then(l=>{if(!l.ok)throw Error("dados");return l.json()}).then(l=>this.D=l)],a=0;s.forEach(l=>l.then(()=>e(.08+.72*(++a/s.length)))),await Promise.all(s),e(.85,"Montando elencos"),await Vi(20),this.W0=new nr(this.D,7);let r=gh("scoremaster.v1",null);if(r&&r.v===1&&r.T)try{this.C=r,this.W=rh(this.D,r)}catch(l){console.error(l),this.C=null}e(.95),this.vit=new jc(n,this.q),this.mede(),addEventListener("resize",()=>this.mede()),screen.orientation?.addEventListener?.("change",()=>setTimeout(()=>this.mede(),150));let o=()=>{qm({som:this.cfg.som,mus:this.cfg.mus,voz:this.cfg.voz})};addEventListener("pointerdown",o,{passive:!0}),addEventListener("keydown",o),document.addEventListener("visibilitychange",()=>{document.hidden?(Xm(),this.salva()):(Jm(),this.ult=0)}),this.salvaCfg(),this.ir(new URLSearchParams(location.search).get("tela")||"titulo"),await Vi(60),qi("#abertura")?.remove(),requestAnimationFrame(l=>this.gira(l)),"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").then(l=>{l.addEventListener("updatefound",()=>{let c=l.installing;c?.addEventListener("statechange",()=>{c.state==="installed"&&navigator.serviceWorker.controller&&(this.nova=c,this.nota("Vers\xE3o nova pronta. Reabra o jogo para usar."))})})}).catch(()=>{}),this.instala()}instala(){addEventListener("beforeinstallprompt",t=>{t.preventDefault(),this.inst=t})}defineQ(){let t=this.cfg.q;if(t<0){let e=navigator.deviceMemory||4,n=navigator.hardwareConcurrency||4,s=this.gpu??=(()=>{try{let r=this.R.getContext(),o=r.getExtension("WEBGL_debug_renderer_info");return o?r.getParameter(o.UNMASKED_RENDERER_WEBGL):""}catch{return""}})();t=/Adreno.*(7[3-9]\d|8\d\d)|Apple|Mali-G7[1-9]\d|Immortalis|RTX|GTX|Radeon/i.test(s)&&e>=6?2:e<=3||n<=4?0:1}t!==this.q&&(this.q=t,this.limpaCena()),this.px=Math.min(devicePixelRatio||1,[1.5,1.9,2.4][t]),this.esc=1,this.I=new Bc(this.R,t),this.mede()}get telaBox(){return this.cv}mede(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.R.setPixelRatio(this.px*this.esc),this.R.setSize(t,e,!1),this.jogo?.medida()}gira(t){if(requestAnimationFrame(s=>this.gira(s)),document.hidden)return;let e=Math.min(.05,this.ult?(t-this.ult)/1e3:.016),n=this.ult?t-this.ult:16;if(this.ult=t,!this.congela){try{this.R.info.reset(),this.laco&&this.laco(e);let s=this.tela?.classList.contains("cheia")||this.tela?.classList.contains("mapa");!this.noLance&&!s?this.vit.quadro(e,this.w,this.h):!this.laco&&!s&&this.vit.quadro(e,this.w,this.h)}catch(s){this.errou||(this.errou=1,console.error(s))}this.noLance&&this.laco&&n<200&&(this.mt=(this.mt??16)*.94+n*.06,this.ct=(this.ct||0)+1,this.ct>45&&(this.mt>24&&this.esc>.55?(this.esc=Math.max(.55,this.esc-.12),this.ct=0,this.mede()):this.mt<17.5&&this.esc<1&&this.ct>240&&(this.esc=Math.min(1,this.esc+.08),this.ct=0,this.mede())))}}ir(t,e){Ym(),(mh[t]||Od)(this,e)}troca(t){this.tela&&this.tela!==t&&this.tela.remove(),this.tela=t,t.style.display="",t.isConnected||this.raiz.prepend(t)}limpaCena(){this.jogo&&(this.jogo.descartar(),this.jogo=null),this.cena&&(this.cena.descartar(),this.cena=null,this.cenaK=null)}async cenaPara(t){let e=[t.casa.n,t.fora.n,t.meu,t.hora,t.porte,t.comp||"",this.q].join();if(this.cenaK===e&&this.cena)return this.cena;this.limpaCena(),this.cenaK=e;let n=await Gc.criar(this.R,this.I,{...t,q:this.q},s=>this.prog(s*.7));return this.cenaK!==e?(n.descartar(),this.cena):this.cena=n}jogoPara(t){return this.tela&&this.tela.remove(),this.jogo&&this.jogo.cena===t?(this.jogo.medida(),this.jogo):(this.jogo?.descartar(),this.jogo=new Zc(this,t))}get telaEl(){return this.cv}veu(t,e="",n="",s=null){let a=qi(".veu");if(t){if(a||(a=document.createElement("div"),a.className="veu off",this.raiz.append(a),a.offsetWidth),s){let r=mn(s.n);a.style.setProperty("--c",r.c),a.style.setProperty("--o",r.o)}a.classList.toggle("cp",!!s),a.innerHTML=`${s?`${ni(mn(s.n),"tc")}<p class="cpn"><b>${s.n}</b><span>${s.fase||""}</span></p>`:""}<h2>${e}</h2><p class="mu">${n}</p><div class="barra"><i></i></div>`,a.classList.remove("off")}else a&&(a.classList.add("off"),setTimeout(()=>a.classList.contains("off")&&a.remove(),300))}prog(t){let e=qi(".veu .barra i");e&&(e.style.width=t*100+"%")}pergunta({tit:t,txt:e="",html:n="",sim:s,nao:a,par:r}){return new Promise(o=>{let l=document.createElement("div");l.className="modal",l.innerHTML=`<div role="dialog" aria-modal="true"><h2>${t}</h2>${e?`<p>${e}</p>`:""}${n}<button class="bt p" data-s>${s}</button><button class="bt ${r?"":"v"}" data-n>${a}</button></div>`,this.raiz.append(l);let c=u=>{Vt("toque"),l.remove(),o(u)};l.querySelector("[data-s]").onclick=()=>c(!0),l.querySelector("[data-n]").onclick=()=>c(!1)})}menuPausa(t){return this.congela=!0,new Promise(e=>{let n=a=>{this.congela=!1,e(a)},s=document.createElement("div");s.className="modal",s.innerHTML=`<div role="dialog" aria-modal="true"><h2>Pausa</h2><p>${t.meta||""}</p><button class="bt p" data-c>Continuar</button><button class="bt v r" data-s>${this.emJogo?"Sair e simular o resto":"Sair"}</button></div>`,this.raiz.append(s),s.querySelector("[data-c]").onclick=()=>{s.remove(),n("")},s.querySelector("[data-s]").onclick=()=>{s.remove(),n("sair")}})}nota(t){let e=qi(".nota");e||(e=document.createElement("div"),e.className="nota",e.setAttribute("role","status"),this.raiz.append(e)),e.textContent=t,e.classList.add("on"),clearTimeout(this.tn),this.tn=setTimeout(()=>e.classList.remove("on"),3200)}confete(t){let e=qi(".confete");e?.remove(),e=document.createElement("canvas"),e.className="confete",this.raiz.append(e);let n=e.width=this.w,s=e.height=this.h,a=e.getContext("2d"),r=Array.from({length:110},()=>({x:Math.random()*n,y:-Math.random()*s*.6,v:120+Math.random()*190,a:Math.random()*7,r:2+Math.random()*5,l:5+Math.random()*8,c:t[Math.random()*t.length|0],s:Math.random()*2-1})),o=performance.now(),l=o,c=u=>{let f=Math.min(.05,(u-l)/1e3);l=u,a.clearRect(0,0,n,s);for(let d of r)d.y+=d.v*f,d.x+=Math.sin(u/400+d.a)*34*f,d.a+=f*5,a.save(),a.translate(d.x,d.y),a.rotate(d.a),a.fillStyle=d.c,a.fillRect(-d.r,-d.l/2*Math.abs(Math.cos(d.a*1.3)),d.r*2,d.l*Math.abs(Math.cos(d.a*1.3))),a.restore();u-o<4200?requestAnimationFrame(c):e.remove()};requestAnimationFrame(c)}salva(){this.C&&vh("scoremaster.v1",this.C)}salvaCfg(){vh("scoremaster.cfg",this.cfg),ud({som:this.cfg.som,mus:this.cfg.mus,voz:this.cfg.voz}),ja.vibra=!!this.cfg.vib,ja.narra=!!this.cfg.voz}salvaDicas(){vh("scoremaster.dicas",this.dicas)}salvaDes(){vh("scoremaster.desafios",this.des)}};Object.assign(globalThis,{__telas:mh});ym("assets/tex/");var U0=new Bd;window.__app=U0;U0.iniciar().catch(i=>{console.error(i);let t=qi("#abertura p");t&&(t.textContent="N\xE3o abriu: "+i.message+". Recarregue a p\xE1gina.")});
