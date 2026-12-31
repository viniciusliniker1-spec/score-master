// Movimento dos jogadores: capturas reais misturadas por velocidade, ações por cima e ajustes por cinemática inversa.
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
// poses autorais (graus) para o que não existe em captura: [osso, x, y, z]
const POSES={
 carrinho:[['quadril',-52,0,0],['lombar',18,0,0],['peito',22,0,0],['cabeca',18,0,0],['coxaD',-58,0,-4],['canelaD',12,0,0],['peD',-18,0,0],['coxaE',-82,0,34],['canelaE',112,0,0],['bracoE',30,0,-34],['bracoD',42,0,34],['antebracoE',-30,0,0],['antebracoD',-24,0,0]],
 ajoelha:[['quadril',-16,0,0],['lombar',-8,0,0],['peito',-14,0,0],['cabeca',-18,0,0],['coxaE',-22,0,9],['coxaD',-22,0,-9],['canelaE',112,0,0],['canelaD',112,0,0],['peE',52,0,0],['peD',52,0,0],['bracoE',-8,0,36],['bracoD',-8,0,-36],['antebracoE',-18,-20,0],['antebracoD',-18,20,0]],
 bracos:[['bracoE',-22,0,92],['bracoD',-22,0,-92],['antebracoE',-14,-18,12],['antebracoD',-14,18,-12],['peito',-10,0,0],['cabeca',-10,0,0]],
 aviao:[['bracoE',0,0,42],['bracoD',0,0,-42],['antebracoE',-4,0,0],['antebracoD',-4,0,0],['peito',10,0,0]],
 maos:[['bracoE',-62,-46,58],['bracoD',-62,46,-58],['antebracoE',-60,-88,0],['antebracoD',-60,88,0],['cabeca',22,0,0],['peito',10,0,0]],
 queda:[['quadril',74,0,0],['lombar',-10,0,0],['peito',-12,0,0],['cabeca',-26,0,0],['coxaE',-8,0,6],['coxaD',-26,0,-8],['canelaE',26,0,0],['canelaD',62,0,0],['bracoE',-96,0,40],['bracoD',-96,0,-40],['antebracoE',-52,0,0],['antebracoD',-52,0,0]],
 esticado:[['quadril',0,0,0],['lombar',-6,0,0],['peito',-8,0,0],['cabeca',-4,0,0],['coxaE',-12,0,3],['coxaD',-34,0,-5],['canelaE',16,0,0],['canelaD',52,0,0],['peE',30,0,0],['peD',26,0,0],['bracoE',-168,0,-12],['bracoD',-168,0,12],['antebracoE',-10,0,0],['antebracoD',-10,0,0]],
 abraco:[['bracoE',-72,0,10],['bracoD',-78,0,-10],['antebracoE',-52,-24,0],['antebracoD',-56,24,0],['peito',14,0,0],['lombar',8,0,0],['cabeca',12,0,0]],
};
let PC=null;const _e=new T.Euler();
function poses(){if(PC)return PC;PC={};for(const n in POSES){const p=nova();for(let k=0;k<M.nb;k++)p.q[k*4+3]=1;p.m=new Float32Array(M.nb);for(const [o,x,y,z] of POSES[n]){_q.setFromEuler(_e.set(x*Math.PI/180,y*Math.PI/180,z*Math.PI/180,'ZYX'));p.q.set([_q.x,_q.y,_q.z,_q.w],M.ix[o]*4);p.m[M.ix[o]]=1;}PC[n]=p;}return PC;}
const CIMA=()=>CIMA.m??=Float32Array.from(M.ossos.map(n=>/torax|peito|pescoco|cabeca|clav|braco|mao/.test(n)?1:n==='lombar'?.5:0));
export class Animador{
 constructor(J){this.J=J;this.P=nova();this.A=nova();this.B=nova();this.fase=Math.random();this.t=Math.random()*9;this.pa=0;this.v=0;this.inc=0;this.incL=0;this.ang=0;this.gy=null;this.pis=1+Math.random()*3;this.cabY=0;this.cabP=0;
  const o=M.ossos.map(n=>J.b[n]);this.os=o;const d=(a,b)=>J.b[b].position.length();this.perna=(d('coxaE','canelaE')+d('canelaE','peE'));const j=J.J,ib=n=>malhaIx(J,n);
  this.hA=j[ib('peE')][1]-J.pe;this.hT=j[ib('pontaE')][1]-J.pe;this.rest=J.b.quadril.position.clone();this.vis=new T.Vector3();}
 // e: {x,y,z,yaw,vx,vz, acao:{n,...}|null, olha:Vector3|null, gol:bool, tenso:0..1, cond:0..1}
 passo(dt,e){const {P,A,B,J}=this,G=J.grupo,esc=J.esc,L=this.perna*esc;this.t+=dt;const s=Math.hypot(e.vx,e.vz);this.v=damp(this.v,s,14,dt);const v=this.v;
  let rel=s>.25?angd(e.yaw,Math.atan2(e.vx,e.vz)):0,re=0;if(Math.abs(rel)>1.75){re=1;rel=angd(0,rel+Math.PI);}this.ang=damp(this.ang,clamp(rel,-1.2,1.2)*Math.min(1,s/1.2),12,dt);
  // passada: mistura por velocidade e avança a fase pelo comprimento do passo
  const c=M.c,va=c.andar.v*L,vt=c.trote.v*L,vc=c.correr.v*L;let La=c.andar.v*c.andar.dur*L,Lt=c.trote.v*c.trote.dur*L,Lc=c.correr.v*c.correr.dur*L,k1=clamp((v-va)/(vt-va)),k2=clamp((v-vt)/1.6),sp=clamp((v-4.3)/4);
  const passo=re?.62*L*1.45:lerp(lerp(La,Lt,k1),Lc*(1+.55*sp),k2);this.fase=(this.fase+(re?-1:1)*0+dt*Math.max(v,0)/Math.max(passo,.3))%1;const f=this.fase;
  const par=e.tenso>.5?'defesa':'parado';amostra(par,this.t,P);
  if(v>.06){if(re){amostra('tras',f*c.tras.dur,A);}else{amostra('andar',f*c.andar.dur,A);if(k1>0){amostra('trote',f*c.trote.dur,B);mistura(A,B,k1);}if(k2>0){amostra('correr',f*c.correr.dur,B);mistura(A,B,k2);}if(sp>0)for(const n of['coxaE','coxaD','canelaE','canelaD','bracoE','bracoD'])amp(A.q,M.ix[n]*4,1+(n[0]==='b'?.25:n.startsWith('coxa')?.34:.16)*sp);}
   mistura(P,A,suave(0,.9,v));}
  if(e.cond&&v>1){/* conduzindo: tronco baixo, braços abertos */for(const [n,z] of[['bracoE',.22],['bracoD',-.22]])mul(P.q,M.ix[n]*4,...eix(2,z*e.cond));mul(P.q,M.ix.lombar*4,...eix(0,.10*e.cond));}
  // quadril aponta para onde vai, ombros para onde olha
  if(Math.abs(this.ang)>.01){const i=M.ix;pre(P.q,i.quadril*4,...eix(1,this.ang));for(const n of['lombar','torax','peito'])pre(P.q,i[n]*4,...eix(1,-this.ang*.30));}
  // inclinação por aceleração e curva
  const cy=Math.cos(e.yaw),sy=Math.sin(e.yaw),ax=(e.vx-(this.pvx??e.vx))/Math.max(dt,1e-3),az=(e.vz-(this.pvz??e.vz))/Math.max(dt,1e-3);this.pvx=e.vx;this.pvz=e.vz;const af=ax*sy+az*cy,al=ax*cy-az*sy;this.inc=damp(this.inc,clamp(af*.014,-.22,.20)-sp*.20,7,dt);this.incL=damp(this.incL,clamp(-al*.022,-.30,.30),7,dt);
  pre(P.q,M.ix.quadril*4,...eix(0,this.inc));pre(P.q,M.ix.quadril*4,...eix(2,this.incL));
  // ação por cima
  const a=e.acao;let ox=0,oz=0,ge=0,rol=0;this.pa=a?1:Math.max(0,this.pa-dt/.22);
  if(a){this.ua=a;}const u=a||(this.pa>0?this.ua:null);
  if(u){const w=a?suave(0,u.ent??.12,u.t-(u.ini??0)*0)*(u.peso??1):this.pa*(u.peso??1);
   if(u.clipe){const cl=M.c[u.clipe],tt=(u.de??0)+u.t*(u.vel??1);amostra(u.clipe,tt,B,u.esp);const sai=cl.l?1:1-suave(cl.dur-.28,cl.dur,tt);mistura(P,B,w*sai,P,u.cima?CIMA():null);if(u.raiz){ox=B.h[0]*L*w*sai;oz=B.h[2]*L*w*sai;}}
   if(u.pose){const p=poses()[u.pose];for(let k=0;k<M.nb;k++)if(p.m[k]){const i=k*4;nl(P.q,i,P.q[i],P.q[i+1],P.q[i+2],P.q[i+3],p.q[i],p.q[i+1],p.q[i+2],p.q[i+3],w);}if(u.livre)ge=w;P.h[3]*=1-w;}
   if(u.pose2){const p=poses()[u.pose2];for(let k=0;k<M.nb;k++)if(p.m[k]){const i=k*4;nl(P.q,i,P.q[i],P.q[i+1],P.q[i+2],P.q[i+3],p.q[i],p.q[i+1],p.q[i+2],p.q[i+3],w);}}
   if(u.rola)rol=u.rola*w;if(u.nod){const n=Math.sin(clamp((u.t-u.nod+.16)/.32)*Math.PI);pre(P.q,M.ix.peito*4,...eix(0,-.35*Math.cos(clamp((u.t-u.nod+.16)/.32)*Math.PI)*n));mul(P.q,M.ix.pescoco*4,...eix(0,.55*n));}}
  // cabeça acompanha a bola
  if(e.olha&&!(u&&u.semCabeca)){_v.set(e.olha.x-e.x,(e.olha.y-1.5),e.olha.z-e.z);const dd=Math.hypot(_v.x,_v.z);let yw=angd(e.yaw,Math.atan2(_v.x,_v.z));yw=Math.abs(yw)>2.4?0:clamp(yw,-1.15,1.15);const pt=clamp(-Math.atan2(_v.y,Math.max(dd,.6)),-.5,.75);this.cabY=damp(this.cabY,yw,7,dt);this.cabP=damp(this.cabP,pt,7,dt);}else{this.cabY=damp(this.cabY,0,5,dt);this.cabP=damp(this.cabP,0,5,dt);}
  const kc=(u?.cab??1);for(const [n,w] of[['peito',.18],['pescoco',.34],['cabeca',.42]]){pre(P.q,M.ix[n]*4,...eix(1,this.cabY*w*kc));mul(P.q,M.ix[n]*4,...eix(0,this.cabP*(n==='peito'?.1:w)*kc*.8));}
  if(e.ergue){mul(P.q,M.ix.pescoco*4,...eix(0,-e.ergue*.45));mul(P.q,M.ix.cabeca*4,...eix(0,-e.ergue*.55));}
  for(let k=0;k<M.nb;k++){const i=k*4;this.os[k].quaternion.set(P.q[i],P.q[i+1],P.q[i+2],P.q[i+3]);}
  if(rol){_q.setFromAxisAngle(_v.set(0,0,1),rol);J.b.quadril.quaternion.premultiply(_q);}
  // dedos relaxados; goleiro abre a mão
  const cu=e.gol?.12:.42+.25*sp;for(const S of['E','D']){const z=S==='E'?1:-1;J.b['dedosA'+S].quaternion.setFromAxisAngle(_v.set(0,.25*z,-1*z).normalize(),cu);J.b['dedosB'+S].quaternion.setFromAxisAngle(_v.set(0,.25*z,-1*z).normalize(),cu*1.2);}
  // altura: o pé mais baixo toca a grama
  const H=J.b.quadril;let mn=9;for(const S of['E','D']){_p.copy(J.b['coxa'+S].position).applyQuaternion(H.quaternion);_q.copy(H.quaternion).multiply(J.b['coxa'+S].quaternion);_p.add(_v.copy(J.b['canela'+S].position).applyQuaternion(_q));if(ge)mn=Math.min(mn,_p.y-.055);_q.multiply(J.b['canela'+S].quaternion);_p.add(_v.copy(J.b['pe'+S].position).applyQuaternion(_q));_q.multiply(J.b['pe'+S].quaternion);mn=Math.min(mn,_p.y+_v.set(0,-this.hA,-.055).applyQuaternion(_q).y);_p.add(_v.copy(J.b['ponta'+S].position).applyQuaternion(_q));_q.multiply(J.b['ponta'+S].quaternion);mn=Math.min(mn,_p.y+_v.set(0,-this.hT,.055).applyQuaternion(_q).y);}
  if(ge){mn=Math.min(mn,-.115);if(u.pose==='queda'||rol)mn=Math.min(mn,-.13);}
  const alvo=-mn+P.h[3]*this.perna*(u&&u.clipe&&!u.semAlt?1:.55);this.gy=this.gy===null?alvo:damp(this.gy,alvo,ge?16:40,dt);H.position.set(0,this.gy,0);
  this.vis.set(e.x+(ox*cy+oz*sy),(e.y||0),e.z+(-ox*sy+oz*cy));G.position.copy(this.vis);G.rotation.y=e.yaw;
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
