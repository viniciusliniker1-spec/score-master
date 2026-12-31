// Lê o traço do dedo e o transforma em intenção: chute, passe, condução. Matemática pura.
import {clamp} from '../util.js';import {GOL,GX,GY} from './fisica.js';import {projeta,noChao,noGol} from './camera.js';
// pts: [{x,y,t}] em ndc (x para a direita, y para cima) e t em s; alt: 0 auto, 1 rasteira, 2 alta
export function interpreta(S,cam,asp,pts,alt=0,proporcao=1){if(pts.length<2)return null;const e=pts[pts.length-1],b=S.cheg?{x:S.J[S.cheg.j].x,y:.3,z:S.J[S.cheg.j].z}:S.b,o=projeta(cam,{x:b.x,y:b.y,z:b.z},asp);const ax=v=>v*asp;/* unidades de altura de tela */
 const ex=ax(e.x-o.x),ey=e.y-o.y,L=Math.hypot(ex,ey);if(L<.05)return null;let comp=0,p0=o;for(const p of pts){comp+=Math.hypot(ax(p.x-p0.x),p.y-p0.y);p0=p;}const dur=Math.max(.06,e.t-pts[0].t),rap=comp/dur;const forca=clamp((rap-1.1)/4.2);
 // curvatura: maior desvio lateral do traço em relação à corda, à direita positivo
 let dv=0;for(const p of pts){const px=ax(p.x-o.x),py=p.y-o.y,d=(px*ey-py*ex)/L;if(Math.abs(d)>Math.abs(dv))dv=d;}
 const D3=(q)=>{const m=projeta(cam,{x:(b.x+q.x)/2,y:(q.y||0)/2,z:(b.z+q.z)/2},asp);return Math.max(1,m.z)*Math.tan(cam.f*Math.PI/360);};
 const chao=noChao(cam,e.x,e.y,asp),gol=noGol(cam,e.x,e.y,asp);let alvoJ=null,md=.075;
 for(const j of S.J){if(j.eq||j.id===S.dono)continue;const pe=projeta(cam,{x:j.x,y:.1,z:j.z},asp),ca=projeta(cam,{x:j.x,y:1.75,z:j.z},asp);if(pe.z<1)continue;const u=clamp((e.y-pe.y)/Math.max(.01,ca.y-pe.y)),d=Math.hypot(ax(e.x-(pe.x+(ca.x-pe.x)*u)),e.y-(pe.y+(ca.y-pe.y)*u));if(d<md){md=d;alvoJ=j;}}
 const dg=Math.hypot(b.x,b.z-GOL),chuta=gol&&gol.y>=-.05&&Math.abs(gol.x)<GX+1.5&&gol.y<GY+1.7&&(S.parada!=='escanteio');
 if(chuta&&!(alvoJ&&md<.045&&dg>14)){const y=clamp(gol.y,.13,4),c=dv*D3({x:gol.x,y,z:GOL});const cav=alt===2&&forca<.35&&dg<20;return{k:'chute',x:gol.x,y,curva:c,forca,cav,d:dg,dentro:Math.abs(gol.x)<GX&&gol.y<GY};}
 let q=chao||{x:b.x+ex*30,z:b.z-30};if(gol&&gol.y>-.05){q={x:gol.x,z:GOL+3};}q={x:clamp(q.x,-33.5,33.5),z:clamp(q.z,GOL+.8,30)};let d=Math.hypot(q.x-b.x,q.z-b.z);
 if(!alvoJ&&!S.parada&&!S.cheg&&d<6.8){return{k:'conduz',pts:amostra(pts,cam,asp,b,q),x:q.x,z:q.z,d};}
 let para=null,x=q.x,z=q.z;if(alvoJ){para=alvoJ.id;x=alvoJ.x;z=alvoJ.z;}else{let m=9;for(const j of S.J){if(j.eq||j.id===S.dono)continue;const r=Math.hypot(j.x-q.x,j.z-q.z);if(r<m){m=r;para=j.id;}}}
 d=Math.hypot(x-b.x,z-b.z);let alta=alt===2;if(!alt){/* automático: levanta se houver alguém na linha ou se for longe */let risco=9;for(const j of S.J){if(j.eq!==1||j.gk)continue;const dx=x-b.x,dz=z-b.z,l2=dx*dx+dz*dz||1,u=((j.x-b.x)*dx+(j.z-b.z)*dz)/l2;if(u<.06||u>.90)continue;const q2=Math.hypot(j.x-b.x-dx*u,j.z-b.z-dz*u);risco=Math.min(risco,q2);}const c=Math.abs(dv*D3({x,z}));alta=S.parada==='escanteio'||d>27||(risco<.95&&c<1&&d>9);}
 return{k:'passe',x,z,para,alvoJ:!!alvoJ,alta,forca,curva:dv*D3({x,z}),d,h:S.parada==='escanteio'?1.95:alta&&Math.hypot(x,z-GOL)<13?1.75:.35};}
function amostra(pts,cam,asp,b,q){const o=[];let u={x:b.x,z:b.z};for(const p of pts){const c=noChao(cam,p.x,p.y,asp);if(!c)continue;if(Math.hypot(c.x-u.x,c.z-u.z)>1.1){o.push(c);u=c;}}if(!o.length||Math.hypot(o[o.length-1].x-q.x,o[o.length-1].z-q.z)>.5)o.push(q);return o;}
// antecipa a corrida de quem vai receber: o passe desenhado no jogador vai um pouco à frente
export function executa(S,g){if(!g)return false;if(g.k==='chute')return S.chutar(g);if(g.k==='conduz')return S.conduzir(g.pts);let {x,z}=g;const j=g.para!=null?S.J[g.para]:null;if(g.alvoJ&&j&&S.parada!=='escanteio'){const tf=g.alta?.62+g.d*.030:.26+g.d*.050;const m=j.rota?.[0];let vx=j.vx,vz=j.vz;if(m){const l=Math.hypot(m.x-j.x,m.z-j.z)||1,k=Math.min(j.vmax*.75,l/tf);vx=(m.x-j.x)/l*k;vz=(m.z-j.z)/l*k;}const k=Math.min(tf,1.5)*.72;x+=vx*k;z+=vz*k;x=clamp(x,-33,33);z=Math.max(GOL+4,z);}return S.passar({...g,x,z});}
