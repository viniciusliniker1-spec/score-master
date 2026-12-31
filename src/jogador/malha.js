// Lê assets/atletas.bin e monta corpos: morfos -> vértices -> malhas com esqueleto
import * as T from 'three';
import {clamp,lerp} from '../util.js';
let M=null;
export async function carregarMalha(url){
 const r=await fetch(url);if(!r.ok)throw Error('jogador '+r.status);let buf=await r.arrayBuffer();
 const u=new Uint8Array(buf);if(u[0]===0x1f&&u[1]===0x8b)buf=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const dv=new DataView(buf),hl=dv.getUint32(4,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,8,hl))),o0=8+hl;
 const TA={I2:Int16Array,U2:Uint16Array,U1:Uint8Array};
 const get=n=>{const e=H.a[n];if(!e)return null;const [o,c,t,s]=e;if(!s)return new TA[t](buf.slice(o0+o,o0+o+c*+t[1]));
  const b=new Uint8Array(buf,o0+o,c*2),a=new TA[t](c);for(let i=0;i<c;i++){const d=b[i]|b[c+i]<<8;a[i]=i>=s?d+a[i-s]:d;}return a;};
 const base=get('base'),B=new Float32Array(base.length);for(let i=0;i<B.length;i++)B[i]=base[i]*H.q;
 const P={};for(const n in H.parts){const p=H.parts[n];P[n]={mat:p.mat,nw:p.nw,nr:p.nr,i:get(n+'.i'),w:get(n+'.w'),m:get(n+'.m'),r:get(n+'.r'),u:get(n+'.u'),s:get(n+'.s'),k:get(n+'.k'),l:[get(n+'.0'),get(n+'.1'),get(n+'.2')]};P[n].t=get(n+'.t')||P[n].l[0];}
 const ix={};H.morphs.forEach((n,i)=>ix[n]=i);
 return M={q:H.q,nB:H.nBase,B,mo:get('morphs'),ix,ossos:H.bones,juntas:H.joints,jOff:H.jointOff,P,rect:H.rect};
}
export const malha=()=>M;
export const OSSO=new Proxy({},{get:(_,n)=>M.ossos.findIndex(b=>b[0]===n)});
// pesos dos morfos para uma pessoa numa certa idade
export function pesos(d,idade){
 const w={},g='m';const add=(k,v)=>{if(v&&M.ix[k]!==undefined)w[k]=(w[k]||0)+v;};
 const jov=clamp((idade-10)/9.5),c=1-jov*jov*(3-2*jov),v=clamp((idade-27)/63)*.92,y=1-c-v;
 for(const [a,p] of [['child',c],['young',y],['old',v]]){if(p<=0)continue;add(`${g}.${a}`,p);
  add(`${g}.${a}.african`,p*d.af);add(`${g}.${a}.asian`,p*d.as);add(`${g}.${a}.caucasian`,p*d.ca);
  const A=a==='old'?'young':a;add(`${g}.${A}.${d.peso>0?'gordo':'magro'}`,p*Math.abs(d.peso));add(`${g}.${A}.${d.altura>0?'alto':'baixo'}`,p*Math.abs(d.altura));
  if(A==='young')add(`${g}.young.${d.musculo>0?'forte':'fraco'}`,p*Math.abs(d.musculo));}
 for(const k in d.rosto){const x=d.rosto[k];add(k+(x<0?'-':'+'),Math.abs(x)*(1-.35*c));}
 if(d.forma)for(const k in d.forma)add('forma.'+k,d.forma[k]*(1-.4*c));
 return w;
}
export function formar(w){ // devolve posições da base em metros (origem = quadril) e juntas
 const n=M.nB*3,P=new Float32Array(n);P.set(M.B);
 for(const k in w){const v=w[k]*M.q,o=M.ix[k]*n,m=M.mo;for(let i=0;i<n;i++){const d=m[o+i];if(d)P[i]+=d*v;}}
 const J=M.juntas.map((l,b)=>{let x=0,y=0,z=0;for(const v of l){x+=P[v*3];y+=P[v*3+1];z+=P[v*3+2];}const o=M.jOff[b]||[0,0,0];return[x/l.length+o[0],y/l.length+o[1],z/l.length+o[2]];});
 const [hx,hy,hz]=J[0];for(let i=0;i<n;i+=3){P[i]-=hx;P[i+1]-=hy;P[i+2]-=hz;}for(const j of J){j[0]-=hx;j[1]-=hy;j[2]-=hz;}
 return{P,J};
}
// a parte da meia que fica dentro da chuteira não é desenhada: com o pé dobrado ela furava o couro
function dentro(P){const A=['peE','peD'].map(n=>{const l=M.juntas[OSSO[n]];let x=0,y=0,z=0;for(const v of l){x+=P[v*3];y+=P[v*3+1];z+=P[v*3+2];}return[x/l.length,y/l.length,z/l.length];});return(p,i)=>{const x=p[i*3],a=x<0===A[0][0]<0?A[0]:A[1];return p[i*3+2]-a[2]>.072||p[i*3+1]-a[1]<-.024;};}
export function geometria(P,nomes,lod,esc=1,morfos){
 const ps=nomes.map(n=>M.P[n]).filter(p=>p&&p.l[lod].length);let nv=0,ni=0;
 const maps=ps.map(p=>{const L=p.l[lod],mp=new Int32Array(p.nr).fill(-1);let c=0;for(let i=0;i<L.length;i++)if(mp[L[i]]<0)mp[L[i]]=c++;const o=nv;nv+=c;ni+=L.length;return{mp,c,o};});
 const pos=new Float32Array(nv*3),nor=new Int8Array(nv*4),uv=new Float32Array(nv*2),si=new Uint8Array(nv*4),sw=new Uint8Array(nv*4),ix=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let io=0;
 const mt=(morfos||[]).map(()=>new Float32Array(nv*3));
 ps.forEach((p,pi)=>{const {mp,c,o}=maps[pi],off=p.m,q=M.q*esc,W=new Float32Array(p.nw*3);
  for(let v=0;v<p.nw;v++){const w0=p.w[v*2]/16384,w1=p.w[v*2+1]/16384,w2=1-w0-w1,a=p.i[v*3]*3,b=p.i[v*3+1]*3,d=p.i[v*3+2]*3;for(let k=0;k<3;k++)W[v*3+k]=P[a+k]*w0+P[b+k]*w1+P[d+k]*w2+off[v*3+k]*q;}
  const N=new Float32Array(p.nw*3),t=p.t,r=p.r;
  for(let i=0;i<t.length;i+=3){const a=r[t[i]]*3,b=r[t[i+1]]*3,d=r[t[i+2]]*3;const ux=W[b]-W[a],uy=W[b+1]-W[a+1],uz=W[b+2]-W[a+2],vx=W[d]-W[a],vy=W[d+1]-W[a+1],vz=W[d+2]-W[a+2];const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;for(const e of[a,b,d]){N[e]+=nx;N[e+1]+=ny;N[e+2]+=nz;}}
  for(let i=0;i<p.nr;i++){const j=mp[i];if(j<0)continue;const g=o+j,v=r[i];const l=Math.hypot(N[v*3],N[v*3+1],N[v*3+2])||1;for(let k=0;k<3;k++){pos[g*3+k]=W[v*3+k];nor[g*4+k]=Math.round(N[v*3+k]/l*127);}
   uv[g*2]=p.u[i*2]/16384;uv[g*2+1]=p.u[i*2+1]/16384;for(let k=0;k<4;k++){si[g*4+k]=p.s[v*4+k];sw[g*4+k]=p.k[v*4+k];}
   mt.forEach((m,mi)=>{const n3=M.ix[morfos[mi]]*M.nB*3;const w0=p.w[v*2]/16384,w1=p.w[v*2+1]/16384,w2=1-w0-w1;for(let k=0;k<3;k++)m[g*3+k]=(M.mo[n3+p.i[v*3]*3+k]*w0+M.mo[n3+p.i[v*3+1]*3+k]*w1+M.mo[n3+p.i[v*3+2]*3+k]*w2)*q;});}
  const L=p.l[lod],pe=p===M.P.tornozelo||p===M.P.meia?dentro(P):null;for(let i=0;i<L.length;i+=3){const a=mp[L[i]]+o,b=mp[L[i+1]]+o,d=mp[L[i+2]]+o;if(pe&&pe(pos,a)&&pe(pos,b)&&pe(pos,d))continue;ix[io++]=a;ix[io++]=b;ix[io++]=d;}});
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(pos,3));G.setAttribute('normal',new T.BufferAttribute(nor,4,true));G.setAttribute('uv',new T.BufferAttribute(uv,2));G.setAttribute('skinIndex',new T.BufferAttribute(si,4));G.setAttribute('skinWeight',new T.BufferAttribute(sw,4,true));G.setIndex(new T.BufferAttribute(io<ni?ix.slice(0,io):ix,1));
 if(mt.length){G.morphAttributes.position=mt.map(m=>new T.BufferAttribute(m,3));G.morphTargetsRelative=true;}
 G.boundingSphere=new T.Sphere(new T.Vector3(),2.2);return G;
}
export function esqueleto(J){
 const B=M.ossos.map(([n])=>{const b=new T.Bone();b.name=n;return b;});M.ossos.forEach(([n,p],i)=>{const a=J[i],q=p>=0?J[p]:[0,0,0];B[i].position.set(a[0]-q[0],a[1]-q[1],a[2]-q[2]);if(p>=0)B[p].add(B[i]);});
 return B;
}
