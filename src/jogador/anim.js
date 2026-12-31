// Movimento dos jogadores: passadas misturadas pela velocidade, gestos animados por cima e ajustes por cinemática inversa.
// A fase da passada anda pela distância percorrida, então o pé de apoio não escorrega.
import * as T from 'three';import {clamp,lerp,damp,suave,angd} from '../util.js';
let M=null;
export async function carregarMov(url){const r=await fetch(url);if(!r.ok)throw Error('movimentos '+r.status);let b=await r.arrayBuffer();const u=new Uint8Array(b);if(u[0]===0x1f&&u[1]===0x8b)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const hl=new DataView(b).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,hl))),o0=4+hl,nb=H.ossos.length;M={nb,ossos:H.ossos,c:{},ix:{}};H.ossos.forEach((n,i)=>M.ix[n]=i);M.esp=H.ossos.map(n=>{const e=n.at(-1);return e==='E'&&H.ossos.includes(n.slice(0,-1)+'D')?M.ix[n.slice(0,-1)+'D']:e==='D'&&H.ossos.includes(n.slice(0,-1)+'E')?M.ix[n.slice(0,-1)+'E']:M.ix[n];});
 for(const n in H.clipes){const c=H.clipes[n];M.c[n]={...c,q:new Int16Array(b,o0+c.o,c.n*nb*4),h:new Int16Array(b,o0+c.o+c.n*nb*8,c.n*4),dur:(c.l?c.n:c.n-1)/30};}return M;}
export const clipes=()=>M;
const Z=1/32767,_a=new Float32Array(4);
function nl(o,i,ax,ay,az,aw,bx,by,bz,bw,t){if(ax*bx+ay*by+az*bz+aw*bw<0){bx=-bx;by=-by;bz=-bz;bw=-bw;}const x=ax+(bx-ax)*t,y=ay+(by-ay)*t,z=az+(bz-az)*t,w=aw+(bw-aw)*t,l=1/Math.sqrt(x*x+y*y+z*z+w*w||1);o[i]=x*l;o[i+1]=y*l;o[i+2]=z*l;o[i+3]=w*l;}
// lê um clipe no instante t; esp=1 espelha (perna esquerda)
export function amostra(n,t,P,esp=0){const c=M.c[n];let f=t*30;if(c.l)f=((f%c.n)+c.n)%c.n;else f=clamp(f,0,c.n-1.001);const a=Math.floor(f),b=c.l?(a+1)%c.n:Math.min(a+1,c.n-1),u=f-a,nb=M.nb,q=c.q,h=c.h,s=esp?-1:1;
 for(let k=0;k<nb;k++){const d=(esp?M.esp[k]:k)*4,i=(a*nb+k)*4,j=(b*nb+k)*4;nl(P.q,d,q[i]*Z,q[i+1]*Z*s,q[i+2]*Z*s,q[i+3]*Z,q[j]*Z,q[j+1]*Z*s,q[j+2]*Z*s,q[j+3]*Z,u);}
 for(let k=0;k<4;k++)P.h[k]=lerp(h[a*4+k],h[b*4+k],u)/8192*(k===0?s:1);return P;}
export const nova=()=>({q:new Float32Array(M.nb*4),h:new Float32Array(4)});
export function mistura(A,B,t,O=A,masc){for(let k=0;k<M.nb;k++){const w=masc?t*masc[k]:t,i=k*4;if(w<=0){if(O!==A)for(let j=0;j<4;j++)O.q[i+j]=A.q[i+j];continue;}nl(O.q,i,A.q[i],A.q[i+1],A.q[i+2],A.q[i+3],B.q[i],B.q[i+1],B.q[i+2],B.q[i+3],w);}for(let k=0;k<4;k++)O.h[k]=lerp(A.h[k],B.h[k],t);return O;}
const mul=(q,i,x,y,z,w)=>{const a=q[i],b=q[i+1],c=q[i+2],d=q[i+3];q[i]=d*x+a*w+b*z-c*y;q[i+1]=d*y-a*z+b*w+c*x;q[i+2]=d*z+a*y-b*x+c*w;q[i+3]=d*w-a*x-b*y-c*z;};      // q = q * r
const pre=(q,i,x,y,z,w)=>{const a=q[i],b=q[i+1],c=q[i+2],d=q[i+3];q[i]=w*a+x*d+y*c-z*b;q[i+1]=w*b-x*c+y*d+z*a;q[i+2]=w*c+x*b-y*a+z*d;q[i+3]=w*d-x*a-y*b-z*c;};   // q = r * q
const amp=(q,i,k)=>{let w=q[i+3],s=1;if(w<0){s=-1;w=-w;}const a=Math.acos(clamp(w,-1,1)),sn=Math.sin(a);if(sn<1e-4)return;const f=Math.sin(a*k)/sn*s;q[i]*=f;q[i+1]*=f;q[i+2]*=f;q[i+3]=Math.cos(a*k);};
const eix=(e,a)=>{const s=Math.sin(a/2);return[e===0?s:0,e===1?s:0,e===2?s:0,Math.cos(a/2)];};
const _v=new T.Vector3(),_w=new T.Vector3(),_x=new T.Vector3(),_y=new T.Vector3(),_q=new T.Quaternion(),_r=new T.Quaternion(),_m=new T.Matrix4(),_p=new T.Vector3(),_s=new T.Vector3(),_u=new T.Vector3();
const CIMA=()=>CIMA.m??=Float32Array.from(M.ossos.map(n=>/torax|peito|pescoco|cabeca|clav|braco|mao/.test(n)?1:n==='lombar'?.5:0));
// velocidades em que cada passada é natural (m/s)
const NOS=[['andar',1.25],['trote',3.0],['correr',5.7],['sprint',8.3]];
export class Animador{
 constructor(J){this.J=J;this.P=nova();this.A=nova();this.B=nova();this.X=nova();this.xk=0;this.fase=Math.random();this.t=Math.random()*9;this.pa=0;this.v=0;this.inc=0;this.incL=0;this.ang=0;this.lat=0;this.re=0;this.gy=null;this.pis=1+Math.random()*3;this.cabY=0;this.cabP=0;this.wa=0;
  const h=J.o?.dna?.semente||(Math.random()*1e6|0),r=k=>{const x=Math.sin(h*12.9898+k*78.233)*43758.5453;return x-Math.floor(x);};this.jeito={braco:.90+.30*r(1),tronco:(r(2)-.5)*.07,perna:.96+.10*r(3),abre:(r(4)-.4)*.14,cab:(r(5)-.5)*.10,par:r(6)<.5?'parado':'parado2'};
  this.os=M.ossos.map(n=>J.b[n]);const d=(a,b)=>J.b[b].position.length();this.perna=(d('coxaE','canelaE')+d('canelaE','peE'));const j=J.J,ib=n=>malhaIx(J,n);
  this.hA=j[ib('peE')][1]-J.pe;this.hT=j[ib('pontaE')][1]-J.pe;this.rest=J.b.quadril.position.clone();this.vis=new T.Vector3();}
 // passadas: escolhe e mistura pela velocidade e pela direção em relação ao corpo
 anda(dt,v,rel,O){const {A,B}=this,c=M.c,L=this.perna*this.J.esc,ab=Math.abs(rel),q=this.jeito;
  let i=0;while(i<NOS.length-2&&v>NOS[i+1][1])i++;const [n0,v0]=NOS[i],[n1,v1]=NOS[i+1],u=clamp((v-v0)/(v1-v0),0,1.25);const passo=lerp(c[n0].passo,c[n1].passo,u)*L*(v<v0?clamp(v/v0,.62,1):1);
  const wl=this.wl=damp(this.wl||0,ab>1.0&&ab<2.2?1:0,9,dt),wt=this.wt=damp(this.wt||0,ab>=2.2?1:0,9,dt);const lado=rel>0?'ladoE':'ladoD',pl=c[lado].passo*L,pt=c.tras.passo*L*lerp(1,1.5,clamp((v-1)/2));
  const p=lerp(lerp(passo,pl,wl),pt,wt);this.fase=(this.fase+dt*Math.min(v/Math.max(p,.3),2.7))%1;const f=this.fase;
  amostra(n0,f*c[n0].dur,A);if(u>0){amostra(n1,f*c[n1].dur,B);mistura(A,B,Math.min(u,1));}
  if(q.braco!==1)for(const n of['bracoE','bracoD'])amp(A.q,M.ix[n]*4,lerp(1,q.braco,.6));
  if(wl>.01){amostra(lado,f*c[lado].dur,B);mistura(A,B,wl);}if(wt>.01){amostra('tras',f*c.tras.dur,B);mistura(A,B,wt);}
  mistura(O,A,suave(.05,.75,v));}
 // e: {x,y,z,yaw,vx,vz, base, acao:{clipe,t,...}|null, olha:Vector3|null, gol:bool, tenso:0..1, cond:0..1}
 passo(dt,e){const {P,A,B,J}=this,G=J.grupo,esc=J.esc,L=this.perna*esc,q=this.jeito,I=M.ix;this.t+=dt;const s=Math.hypot(e.vx,e.vz);this.v=damp(this.v,s,12,dt);const v=this.v;
  let rel=s>.25?angd(e.yaw,Math.atan2(e.vx,e.vz)):0;const ar=Math.abs(rel);
  const base=e.base||(e.gol?'guarda':e.tenso>.5?'pronto':q.par);amostra(base,this.t*(e.gol?1.1:1),P);if(v>.06)this.anda(dt,v,rel,P);
  // quadril aponta para onde vai, ombros para onde olha
  const res=ar<=1.0?rel:ar<2.2?rel-Math.sign(rel)*Math.PI/2:rel-Math.sign(rel)*Math.PI;this.ang=damp(this.ang,clamp(res,-1.0,1.0)*Math.min(1,s/1.4),9,dt);
  if(Math.abs(this.ang)>.01){pre(P.q,I.quadril*4,...eix(1,this.ang));for(const n of['lombar','torax','peito'])pre(P.q,I[n]*4,...eix(1,-this.ang*.27));}
  // inclinação: na arrancada e na freada o tronco vai na frente; na curva o corpo todo deita
  const cy=Math.cos(e.yaw),sy=Math.sin(e.yaw),d1=Math.max(dt,1e-3),ax=clamp((e.vx-(this.pvx??e.vx))/d1,-12,12),az=clamp((e.vz-(this.pvz??e.vz))/d1,-12,12);this.pvx=e.vx;this.pvz=e.vz;const af=ax*sy+az*cy,al=ax*cy-az*sy;this.inc=damp(this.inc,clamp(af*.022,-.20,.16),6,dt);this.incL=damp(this.incL,clamp(-al*.030,-.26,.26),6,dt);
  const li=this.inc+q.tronco*clamp(v/3);pre(P.q,I.quadril*4,...eix(0,li*.55));for(const S of['E','D'])pre(P.q,I['coxa'+S]*4,...eix(0,-li*.42));pre(P.q,I.lombar*4,...eix(0,li*.45));pre(P.q,I.quadril*4,...eix(2,this.incL));pre(P.q,I.torax*4,...eix(2,-this.incL*.35));
  if(e.cond&&v>1){/* conduzindo: olho na bola, braços um pouco abertos */for(const [n,z] of[['bracoE',.16],['bracoD',-.16]])pre(P.q,I[n]*4,...eix(2,z*e.cond));mul(P.q,I.lombar*4,...eix(0,.05*e.cond));}
  // gesto por cima da passada
  const a=e.acao;let abs=0,ha=0,ox=0,oz=0;if(a){if(!this.ua||this.ua.clipe!==a.clipe||a.t<this.ua.t-.05){if(this.pa>.2){this.X.q.set(this.Y||P.q);this.xk=1;}}this.ua=a;this.pa=1;this.tu=a.t;}else if(this.pa>0){this.pa=Math.max(0,this.pa-dt/(this.ua?.sai??.24));this.tu+=dt;}
  const u=a||(this.pa>0?this.ua:null);let w=0;this.anc=null;
  if(u){const cl=M.c[u.clipe],tt=(u.de??0)+(a?a.t:this.tu)*(u.vel??1);if(cl&&tt>=0){amostra(u.clipe,tt,B,u.esp);const fim=cl.l||u.fica?1:1-suave(cl.dur-(u.sai??.24),cl.dur,tt);w=(a?suave(0,u.ent??.10,tt-Math.max(0,u.de??0)):suave(0,1,this.pa))*fim*(u.peso??1);const cima=u.cima?CIMA():null;const h3=P.h[3];mistura(P,B,w,P,cima);if(cima)P.h[3]=h3;if(u.semAlt)P.h[3]=lerp(P.h[3],0,w);
    if(!cima){ox=B.h[0]*L*w;oz=B.h[2]*L*w;if(cl.abs){abs=w;ha=B.h[1]*this.perna;}}
    if(u.anc){const g=u.anc,px=cl.pe?cl.pe[0]*(u.esp?-1:1)*L:0,pz=cl.pe?cl.pe[2]*L:0;const wa=(a?suave(0,1,clamp(tt-Math.max(0,u.de??0),0,9)/Math.max(.05,(cl.tc-Math.max(0,u.de??0))*.92)):1)*fim*(a?1:suave(0,1,this.pa));this.anc={x:g.x-(px*cy+pz*sy),z:g.z-(-px*sy+pz*cy),w:wa};}}}
  // troca brusca de gesto: funde com a última pose
  if(this.xk>0){this.xk=Math.max(0,this.xk-dt/.16);mistura(P,this.X,suave(0,1,this.xk),P);}(this.Y??=new Float32Array(P.q.length)).set(P.q);
  // cabeça acompanha a bola
  if(e.olha&&!(u&&u.semCabeca)){_v.set(e.olha.x-e.x,(e.olha.y-1.5),e.olha.z-e.z);const dd=Math.hypot(_v.x,_v.z);let yw=angd(e.yaw,Math.atan2(_v.x,_v.z));yw=Math.abs(yw)>2.3?0:clamp(yw,-1.05,1.05);const pt=clamp(-Math.atan2(_v.y,Math.max(dd,1.0)),-.45,.42);this.cabY=damp(this.cabY,yw,6,dt);this.cabP=damp(this.cabP,pt,6,dt);}else{this.cabY=damp(this.cabY,0,5,dt);this.cabP=damp(this.cabP,0,5,dt);}
  const kc=(u&&!u.cima?lerp(1,.35,w):1)*(u?.cab??1);for(const [n,k] of[['peito',.16],['pescoco',.36],['cabeca',.44]]){pre(P.q,I[n]*4,...eix(1,this.cabY*k*kc));mul(P.q,I[n]*4,...eix(0,this.cabP*(n==='peito'?.08:k)*kc*.8));}
  if(e.ergue){mul(P.q,I.pescoco*4,...eix(0,-e.ergue*.45));mul(P.q,I.cabeca*4,...eix(0,-e.ergue*.55));}
  for(let k=0;k<M.nb;k++){const i=k*4;this.os[k].quaternion.set(P.q[i],P.q[i+1],P.q[i+2],P.q[i+3]);}
  // mãos: fechadas na corrida, soltas no descanso, abertas no goleiro
  const cu=damp(this.mao??.5,e.gol?.16:u&&!u.cima&&u.maos!=null?u.maos:.40+.77*clamp((v-.8)/2.4),8,dt);this.mao=cu;for(const S of['E','D']){const z=S==='E'?1:-1;J.b['dedosA'+S].quaternion.setFromAxisAngle(_v.set(0,.25*z,-1*z).normalize(),cu);J.b['dedosB'+S].quaternion.setFromAxisAngle(_v.set(0,.25*z,-1*z).normalize(),cu*1.35);if(J.b['polegar'+S])J.b['polegar'+S].quaternion.setFromAxisAngle(_v.set(0,-z,0),cu*.45);}
  // altura: o pé mais baixo toca a grama; corpo no chão usa a altura do próprio gesto
  const H=J.b.quadril;let mn=9;for(const S of['E','D']){_p.copy(J.b['coxa'+S].position).applyQuaternion(H.quaternion);_q.copy(H.quaternion).multiply(J.b['coxa'+S].quaternion);_p.add(_v.copy(J.b['canela'+S].position).applyQuaternion(_q));_q.multiply(J.b['canela'+S].quaternion);_p.add(_v.copy(J.b['pe'+S].position).applyQuaternion(_q));_q.multiply(J.b['pe'+S].quaternion);mn=Math.min(mn,_p.y+_v.set(0,-this.hA,-.055).applyQuaternion(_q).y);_p.add(_v.copy(J.b['ponta'+S].position).applyQuaternion(_q));_q.multiply(J.b['ponta'+S].quaternion);mn=Math.min(mn,_p.y+_v.set(0,-this.hT,0).applyQuaternion(_q).y,_p.y+_v.set(0,-this.hT,.075).applyQuaternion(_q).y);}
  const alvo=lerp(-mn+P.h[3]*this.perna,ha,abs);this.gy=this.gy===null?alvo:damp(this.gy,alvo,abs>.01?26:38,dt);H.position.set(ox/esc,this.gy,oz/esc);
  this.vis.set(e.x,e.y||0,e.z);if(this.anc&&this.anc.w>0){const g=this.anc;this.vis.x=lerp(e.x,g.x,g.w);this.vis.z=lerp(e.z,g.z,g.w);}G.position.copy(this.vis);G.rotation.y=e.yaw;
  this.pis-=dt;if(J.faces){const p=this.pis<.12?Math.sin(clamp(this.pis/.12)*Math.PI):0;if(this.pis<0)this.pis=2+Math.random()*4;J.rosto(0,p);J.rosto(1,this.sor=damp(this.sor||0,e.sorri||0,5,dt));J.rosto(2,this.esf=damp(this.esf||0,e.forca||0,8,dt));J.rosto(3,this.esp=damp(this.esp||0,e.espanto||0,6,dt));}
 }
 // leva a mão ou o pé até um ponto do mundo (dois ossos)
 alcanca(a,b,c,alvo,peso,dobra){if(peso<=0)return;const J=this.J,A=J.b[a],B=J.b[b],C=J.b[c];J.grupo.updateMatrixWorld(true);A.getWorldPosition(_p);B.getWorldPosition(_v);C.getWorldPosition(_w);const l1=_p.distanceTo(_v),l2=_v.distanceTo(_w);_x.copy(alvo).sub(_p);let d=clamp(_x.length(),.08,(l1+l2)*.995);_x.normalize();
  _y.copy(dobra).addScaledVector(_x,-dobra.dot(_x)).normalize();const ca=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),sa=Math.sqrt(1-ca*ca);_s.copy(_p).addScaledVector(_x,ca*l1).addScaledVector(_y,sa*l1);_u.copy(_p).addScaledVector(_x,d);
  const gira=(O,F,de,para)=>{O.getWorldQuaternion(_q);de.normalize();para.normalize();_r.setFromUnitVectors(de,para);if(peso<1)_r.slerp(new T.Quaternion(),1-peso);O.parent.getWorldQuaternion(_r2);const q=_r.multiply(_q);O.quaternion.copy(_r2.invert().multiply(q));O.updateMatrixWorld(true);};
  gira(A,B,_v.clone().sub(_p),_s.clone().sub(_p));B.getWorldPosition(_v);C.getWorldPosition(_w);gira(B,C,_w.clone().sub(_v),_u.clone().sub(_v));}
 osso(n,o){this.J.grupo.updateMatrixWorld(true);return this.J.b[n].getWorldPosition(o||new T.Vector3());}
}
const _r2=new T.Quaternion();
import {malha} from './malha.js';
const malhaIx=(J,n)=>malha().ossos.findIndex(b=>b[0]===n);
