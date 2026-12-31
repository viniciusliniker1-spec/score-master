// Robô de dedo: vê só o que aparece na tela, demora para decidir, treme e às vezes escolhe mal.
import {enquadra,segue,projeta} from '../src/lance/camera.js';import {interpreta,executa} from '../src/lance/gesto.js';import {rng,clamp} from '../src/util.js';import {liberaParada} from '../src/lance/sim.js';
export function joga(S,o={}){const r=rng((o.semente||1)+99),asp=o.asp??400/860,cam={},dt=1/60,px=o.tremor??.011;segue(cam,enquadra(S,asp),1);let esp=(o.reacao??1.0)*(.7+r()*.8),t=0,ult=null,tracos=0;const reg=[];const lim=60*70;
 for(let q=0;q<lim;q++){t+=dt;S.passo(dt);segue(cam,enquadra(S,asp),dt,3.2);for(const e of S.ev)reg.push(e);S.ev.length=0;if(S.res&&S.tFim>.8)break;
  if(!S.podeAgir()||S.est==='conduz'){continue;}const ch=S.est+(S.dono??'')+S.toques.length;if(ch!==ult){ult=ch;esp=(o.reacao??1.0)*(S.cheg?.75:1)*(.7+r()*.8);}esp-=dt;if(esp>0)continue;
  const g=decide(S,cam,asp,r,o);if(!g)continue;/* desenha com tremor */const b=S.cheg?{...S.J[S.cheg.j],y:.3}:S.b,a=projeta(cam,b,asp),e={x:g.x+(r()+r()-1)*px*1.6/asp,y:g.y+(r()+r()-1)*px*1.6},n=14,dur=g.dur,pts=[];const cx=(a.x+e.x)/2+(g.arco||0)*-(e.y-a.y)*1,cy=(a.y+e.y)/2;for(let i=0;i<=n;i++){const u=i/n;pts.push({x:(1-u)**2*a.x+2*u*(1-u)*(cx+(g.arco?g.arco*.6:0))+u*u*e.x+(r()-.5)*px*.4,y:(1-u)**2*a.y+2*u*(1-u)*cy+u*u*e.y,t:u*dur});}pts[0]={x:a.x,y:a.y,t:0};const it=interpreta(S,cam,asp,pts,g.alt||0);if(it){if(S.parada==='escanteio')liberaParada(S);if(executa(S,it)){tracos++;esp=.6;(o.log||(()=>{}))(it);}else esp=.3;}else esp=.3;}
 return{res:S.res||{r:'tempo'},t,tracos,reg};}
const seg=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1e-9,u=clamp(((px-ax)*dx+(py-ay)*dy)/l);return Math.hypot(px-ax-dx*u,py-ay-dy*u);};
function decide(S,cam,asp,r,o){const P=j=>{const p=projeta(cam,{x:j.x,y:.9,z:j.z},asp);return{x:p.x,y:p.y,z:p.z,j};},ad=S.J.filter(j=>j.eq&&!j.gk).map(P),am=S.J.filter(j=>!j.eq&&j.id!==S.dono).map(P).filter(p=>p.z>1&&Math.abs(p.x)<.97&&p.y<.95&&p.y>-.97),gk=P(S.J.find(j=>j.gk)),b=S.cheg?{...S.J[S.cheg.j],y:.3}:S.b,a=projeta(cam,b,asp);const U=v=>v*asp;
 const tE=projeta(cam,{x:-3.66,y:0,z:-52.5},asp),tD=projeta(cam,{x:3.66,y:0,z:-52.5},asp),tA=projeta(cam,{x:0,y:2.44,z:-52.5},asp),larg=Math.abs(U(tD.x-tE.x));/* tamanho do gol na tela diz a distância */
 const alt=Math.abs(tA.y-(tE.y+tD.y)/2);if(S.parada==='escanteio'){const c=am.filter(p=>Math.abs(p.j.x)<9&&p.j.z<-36);const m=c[Math.floor(r()*c.length)]||am[0];return m?{x:m.x,y:m.y,dur:.4,alt:2}:null;}
 const cantos=[[-1,.14],[1,.14],[-1,.72],[1,.72]].map(([s,h])=>{const p=projeta(cam,{x:s*2.85,y:.25+h*2.0,z:-52.5},asp);const dk=Math.hypot(U(p.x-gk.x),p.y-gk.y);let lv=9;for(const d of ad)lv=Math.min(lv,seg(U(d.x),d.y-.0,U(a.x),a.y,U(p.x),p.y));return{p,s:dk/larg+Math.min(lv/larg,.28)*2.2+r()*.25,lv};}).sort((a,b)=>b.s-a.s);
 const perto=larg>(o.chutaDe??.365)||S.parada==='penalti'||S.parada==='falta',c=cantos[0];
 if(S.parada==='falta'){return{x:c.p.x,y:c.p.y,dur:.34+r()*.2,arco:(r()<.5?-1:1)*(.10+r()*.12)};}
 if(S.parada==='penalti')return{x:c.p.x,y:c.p.y,dur:.22+r()*.25};
 if(perto&&(c.lv/larg>.07||r()<.35))return{x:c.p.x,y:c.p.y,dur:.2+r()*.28,arco:r()<.3?(r()-.5)*.2:0};
 let m=null,ms=-9;for(const p of am){let lv=9,ab=9;for(const d of ad){lv=Math.min(lv,seg(U(d.x),d.y,U(a.x),a.y,U(p.x),p.y));ab=Math.min(ab,Math.hypot(U(d.x-p.x),d.y-p.y));}const s=Math.min(lv,.12)*7+Math.min(ab,.14)*4+(p.y-a.y)*.7+r()*.35-(S.impedido(p.j)?3:0)-(Math.hypot(U(p.x-a.x),p.y-a.y)<.16?1.2:0);if(s>ms){ms=s;m=p;}}
 if(m&&ms>.75)return{x:m.x,y:m.y+.01,dur:.32+r()*.25};const d0=ad.map(d=>Math.hypot(U(d.x-a.x),d.y-a.y)).sort((x,y)=>x-y)[0]??9;
 if(S.dribles<3&&!S.cheg&&!S.parada){const l=r()<.5?-1:1;return{x:a.x+l*.10/asp,y:a.y+.12,dur:.3};}
 if(perto||larg>.29)return{x:c.p.x,y:c.p.y,dur:.2};return m?{x:m.x,y:m.y,dur:.35}:{x:c.p.x,y:c.p.y,dur:.2};}
