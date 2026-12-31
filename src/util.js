// utilidades de matemática e sorteio com semente
export const TAU=Math.PI*2;
export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export const lerp=(a,b,t)=>a+(b-a)*t;
export const suave=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
export const damp=(a,b,l,dt)=>lerp(a,b,1-Math.exp(-l*dt));
export const angd=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d;};
export function rng(s){let a=(typeof s==='string'?hash(s):s)>>>0||1;const f=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
 f.int=(a,b)=>a+Math.floor(f()*(b-a+1));f.de=l=>l[Math.floor(f()*l.length)];f.faixa=(a,b)=>a+f()*(b-a);f.gauss=()=>{let u=0;for(let i=0;i<4;i++)u+=f();return(u-2)/.58;};
 f.peso=o=>{let s=0;for(const k in o)s+=o[k];let r=f()*s;for(const k in o){r-=o[k];if(r<=0)return k;}return Object.keys(o)[0];};return f;}
export function hash(s){let h=2166136261;s=''+s;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
export const $=(q,r=document)=>r.querySelector(q);
export const espera=ms=>new Promise(r=>setTimeout(r,ms));
export function hex(c){const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255];}
export function mix(a,b,t){const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(lerp(v,B[i],t)).toString(16).padStart(2,'0')).join('');}
export const lum=c=>{const [r,g,b]=hex(c);return(r*.3+g*.59+b*.11)/255;};
