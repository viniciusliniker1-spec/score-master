// Câmera da jogada: matemática pura (serve ao jogo e ao robô de teste). Enquadra bola, gol e companheiros.
import {clamp,lerp} from '../util.js';import {GOL} from './fisica.js';
const T=Math.tan,PI=Math.PI;
export function base(c){const f=[c.a[0]-c.p[0],c.a[1]-c.p[1],c.a[2]-c.p[2]],l=Math.hypot(...f),F=f.map(v=>v/l),r=[-F[2],0,F[0]],q=Math.hypot(...r)||1,R=[r[0]/q,0,r[2]/q],U=[R[1]*F[2]-R[2]*F[1],R[2]*F[0]-R[0]*F[2],R[0]*F[1]-R[1]*F[0]];return{F,R,U};}
export function projeta(c,p,asp){const {F,R,U}=c.b||(c.b=base(c)),d=[p.x-c.p[0],(p.y||0)-c.p[1],p.z-c.p[2]],k=T(c.f*PI/360),z=d[0]*F[0]+d[1]*F[1]+d[2]*F[2];return{x:(d[0]*R[0]+d[2]*R[2])/(z*k*asp),y:(d[0]*U[0]+d[1]*U[1]+d[2]*U[2])/(z*k),z};} // ndc
export function raio(c,x,y,asp){const {F,R,U}=c.b||(c.b=base(c)),k=T(c.f*PI/360);return[0,1,2].map(i=>F[i]+R[i]*x*k*asp+U[i]*y*k);}
export const noChao=(c,x,y,asp,h=0)=>{const d=raio(c,x,y,asp);if(d[1]>-1e-4)return null;const t=(h-c.p[1])/d[1];return{x:c.p[0]+d[0]*t,z:c.p[2]+d[2]*t};};
export const noGol=(c,x,y,asp)=>{const d=raio(c,x,y,asp);if(Math.abs(d[2])<1e-4)return null;const t=(GOL-c.p[2])/d[2];if(t<0)return null;return{x:c.p[0]+d[0]*t,y:c.p[1]+d[1]*t};};
function monta(F,dx,dz,D,h,f,yb){const p=[F.x-dx*D,h,F.z-dz*D],ab=Math.atan2(h-F.y,D),pi=ab-Math.atan(yb*T(f*PI/360));return{p,a:[p[0]+dx*10*Math.cos(pi),h-10*Math.sin(pi),p[2]+dz*10*Math.cos(pi)],f};}
export function enquadra(S,asp){const ret=asp<1,b=S.b,tp=S.parada||S.tipoCam,F={x:b.x,y:.2,z:b.z};let gx=-F.x,gz=GOL-F.z;if(tp==='escanteio'){gx=-2*Math.sign(F.x)-F.x;gz=GOL+7-F.z;}const l=Math.hypot(gx,gz)||1,dx=gx/l,dz=gz/l;const f=ret?60:38;
 if(tp==='penalti')return monta(F,dx,dz,ret?8.4:8.4,ret?2.7:2.3,ret?48:36,ret?.50:.62);
 if(tp==='escanteio')return monta(F,dx,dz,ret?9.5:8.5,ret?9:5.2,ret?50:34,ret?.72:.70);
 const gols=[{x:-3.66,y:0,z:GOL},{x:3.66,y:0,z:GOL},{x:0,y:2.5,z:GOL}],op=S.J.filter(j=>j.eq===0&&j.id!==S.dono&&Math.hypot(j.x-F.x,j.z-F.z)<36&&(j.x-F.x)*dx+(j.z-F.z)*dz>-3).map(j=>{const r=j.rota?.[0];return{x:j.x+(r?clamp(r.x-j.x,-2,2):0)*.5,y:1,z:j.z-(r?1:0)};});
 const mx=ret?.88:.84,my=ret?.62:.64,yb=ret?.63:.62,Dn=ret?8:7.5,Dm=ret?(tp==='falta'?13:23):16;const perto=S.tipo==='cara'?.062:l<20?.01:.002;let best=null,bs=-1e9;const w0=S.camW||0;
 for(let k=-5;k<=5;k++){const w=k*(ret?.10:.07),ux=dx*Math.cos(w)-dz*Math.sin(w),uz=dx*Math.sin(w)+dz*Math.cos(w);for(let D=Dn;D<=Dm;D+=1.4)for(const kh of ret?[.55,.72,.90]:[.38,.50]){const h=kh*D+(ret?1.4:.9),c=monta(F,ux,uz,D,h,f,yb);let g=0,n=0,gy=0;for(const p of gols){const q=projeta(c,p,asp);gy=q.y;if(q.z>1&&Math.abs(q.x)<mx+.08&&q.y<my+.1)g++;}for(const p of op){const q=projeta(c,p,asp);if(q.z>1&&Math.abs(q.x)<mx&&q.y<my+.05&&q.y>-.86)n++;}const s=g*1.5+n-D*perto-Math.abs(w)*.7-Math.abs(w-w0)*.5-Math.abs(gy-(ret?.40:.46))*1.3-kh*.35;if(s>bs){bs=s;best=c;best.w=w;}}}
 S.camW=best.w;return best;}
// suaviza: amortecimento crítico simples por componente
export function segue(c,alvo,dt,k=4){if(!c.p){c.p=[...alvo.p];c.a=[...alvo.a];c.f=alvo.f;c.b=null;return c;}const q=1-Math.exp(-dt*k);for(let i=0;i<3;i++){c.p[i]+=(alvo.p[i]-c.p[i])*q;c.a[i]+=(alvo.a[i]-c.a[i])*q;}c.f+=(alvo.f-c.f)*q;c.b=null;return c;}
