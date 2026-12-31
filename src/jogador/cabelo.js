// Cabelo e barba em camadas: cascas finas sobre a cabeça, recortadas fio a fio. Cortes definidos por funções de comprimento.
import * as T from 'three';import {clamp,rng} from '../util.js';import {img} from './pintura.js';
const sm=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
// p: {f azimute 0 frente..180 nuca, a altura 0 orelha..1 topo, lado -1..1, sd distância da linha do cabelo (cm), x,z}
// L em metros; d densidade do fio; c cachos; v direção para onde o fio deita [x,y,z]
import {PENTEADOS} from './mechas.js';
export const CORTES={
 maquina:{n:'Máquina baixa',L:p=>.0045,d:1.5,c:0,k:[5,3,1],v:p=>[0,0,0]},
 rente:{n:'Rente com degradê',L:p=>.002+.010*sm(.18,.55,p.a),d:1.25,c:.15,k:[7,4,2],v:p=>[0,-.2,.35]},
 degrade:{n:'Degradê com volume',L:p=>.0015+.030*sm(.30,.62,p.a)*(1-.25*sm(110,170,p.f)),d:.95,c:.12,k:[18,6,2],v:p=>[p.lado*.35,.1,.55]},
 topete:{n:'Topete',L:p=>.002+.046*sm(.38,.68,p.a)*(1-.45*sm(70,150,p.f)),d:.85,c:.08,k:[20,7,2],v:p=>[p.x*.5,.55,-.95+.5*sm(40,0,p.f)]},
 lateral:{n:'Penteado de lado',L:p=>.004+.034*sm(.16,.55,p.a),d:.85,c:.05,k:[18,7,2],v:p=>[.95*(p.a>.45?1:.2*Math.sign(p.x)),p.a>.45?-.15:-.8,p.f<70?.25:-.4]},
 classico:{n:'Clássico',L:p=>.008+.022*sm(.05,.55,p.a),d:.9,c:.08,k:[18,6,2],v:p=>[p.x*.5,-.55*(1-p.a),p.f<90?.65:-.35]},
 medio:{n:'Médio jogado',L:p=>.024+.020*sm(.1,.6,p.a),d:.8,c:.18,k:[22,7,3],v:p=>[p.x*.9,-1.1*(1-p.a*.75),p.f<75?.35:-.75]},
 cacheado:{n:'Cachos com degradê',L:p=>.002+.040*sm(.26,.58,p.a),d:.62,c:1,k:[20,7,2],v:p=>[p.x*.3,.05,p.f<80?.45:-.1]},
 cachosCheios:{n:'Cachos cheios',L:p=>.022+.030*sm(.05,.6,p.a),d:.60,c:1,k:[22,7,3],v:p=>[p.x*.5,-.25*(1-p.a),p.f<80?.35:-.3]},
 afro:{n:'Black power',L:p=>.052*sm(0,1.2,p.sd)+.004,d:.75,c:1.3,k:[22,8,3],v:p=>[0,.1,0]},
 afroCurto:{n:'Crespo curto',L:p=>.006+.012*sm(.2,.6,p.a),d:1,c:1,k:[9,5,2],v:p=>[0,0,0]},
 flat:{n:'Flat top',L:p=>.003+sm(.36,.52,p.a)*clamp((1.30-p.a*.98)*.112,.026,.075),d:.8,c:1,k:[22,8,3],v:p=>[0,.5,0]},
 moicano:{n:'Moicano',L:p=>.0022+.044*sm(.30,.17,Math.abs(p.x))*sm(.25,.5,p.a+(p.f>120?.35:0)),d:.85,c:.25,k:[20,7,2],v:p=>[-p.x*.6,.45,-.25]},
 trancas:{n:'Trancinhas',L:p=>.0075,d:1.3,c:.5,k:[8,4,2],tr:1,v:p=>[0,-.1,-.5]},
 twists:{n:'Twists',L:p=>.003+.036*sm(.18,.5,p.a),d:.30,c:.7,k:[20,7,2],v:p=>[p.x*.5,-.05,p.f<80?.5:-.35]},
 ralo:{n:'Entradas',L:p=>(.004+.010*sm(.1,.4,p.a))*(p.a>.55?sm(2.2,4.2,p.sd-2.2*(p.f<60?1:0)):1),d:.9,c:.08,k:[9,5,2],v:p=>[p.x*.4,-.3,-.4]},
 raspado:{n:'Raspado',L:p=>0,d:1.6,c:0,k:[0,0,0],v:p=>[0,0,0]}};
let D=null;
export async function dadosCabelo(){if(D)return D;const [a,b]=await Promise.all([img('cabelo_mapa'),img('fios')]);const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(a,0,0,256,256);const t=(i,r)=>{const t=new T.Texture(i);t.flipY=false;t.colorSpace=T.NoColorSpace;if(r){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;}t.needsUpdate=true;return t;};return D={d:x.getImageData(0,0,256,256).data,mapa:t(a),fios:t(b,1)};}
export const mapaAltura=()=>D.mapa;
const am=(u,v)=>{const x=clamp(u*256-.5,0,254.99),y=clamp(v*256-.5,0,254.99),i=x|0,j=y|0,a=x-i,b=y-j,o=(j*256+i)*4,d=D.d,g=k=>((d[o+k]*(1-a)+d[o+4+k]*a)*(1-b)+(d[o+1024+k]*(1-a)+d[o+1028+k]*a)*b)/255;return[(g(0)-.5)*12,g(1),g(2)];};
// G: geometria da cabeça naquele nível; devolve a geometria das camadas
export function geometriaCabelo(G,corte,nivel,o){const C=CORTES[corte]||CORTES.degrade,P=G.attributes.position.array,N=G.attributes.normal.array,U=G.attributes.uv.array,n=P.length/3,I=G.index.array;let top=-9,fr=-9,tr=9;for(let i=0;i<n;i++){if(P[i*3+1]>top)top=P[i*3+1];if(P[i*3+2]>fr)fr=P[i*3+2];if(P[i*3+2]<tr)tr=P[i*3+2];}
 const cy=top-.098,cz=lerp(tr,fr,.40),r=rng(o.semente||1),fa=.92+r()*.16,ent=(o.entradas||0)*2.2;const Q=[],BA=new Float32Array(n),L=new Float32Array(n),V=new Float32Array(n*3),S=new Float32Array(n*2),B=new Float32Array(n),tufo=(a,b)=>.86+.14*Math.sin(a*5.1+(o.semente||0))*Math.cos(b*4.3+1.3*(o.semente||0));
 for(let i=0;i<n;i++){const [sd,al,ba]=am(U[i*2],U[i*2+1]),x=P[i*3],y=P[i*3+1],z=P[i*3+2]-cz;const f=Math.abs(Math.atan2(x,z))*57.3,a=clamp((al*2.5+7.4-8.68)/1.02,-.6,1);const p={f,a,x:x/.075,z:z/.1,lado:o.lado||1,sd:sd-(f<62?ent*sm(62,25,f)+ent*.5*sm(20,45,f):0)};
  let l=C.L(p)*fa*tufo(x*22,z*22);l*=sm(-.2,p.f<70?1.0:.6,p.sd);if(p.sd<-.5)l=0;const w=C.v(p);
  // posição do fio: projeção polar a partir do redemoinho
  const dx=x,dy=y-cy,dz=z+.012,R=Math.hypot(dx,dy,dz)||1,te=Math.acos(clamp(dy/R,-1,1)),az=Math.atan2(dx,dz);S[i*2]=te*Math.sin(az)*.095;S[i*2+1]=te*Math.cos(az)*.095;
  if(0){const bl=(.0012+.0085*(o.barba-.42)*(.6+.7*sm(cy-.05,cy-.13,y)))*sm(.15,.8,ba);if(bl>l){l=bl;B[i]=1;S[i*2]=az*.085;S[i*2+1]=y;w[0]=0;w[1]=-.5;w[2]=.15;}}
  Q[i]=p;BA[i]=ba;if(!o.semMechas&&PENTEADOS[corte]&&nivel<2&&corte!=='trancas')l=B[i]?Math.min(l,.0035):Math.min(l,.0065);L[i]=l;V[i*3]=w[0]*(l>.007?1:.4);V[i*3+1]=w[1]*(l>.007?1:.4);V[i*3+2]=w[2]*(l>.007?1:.4);}
 if(o.campo){o.campo.q=Q;o.campo.ba=BA;o.campo.cy=cy;o.campo.cz=cz;}
 const K=Math.min(C.k[nivel]||0,!o.semMechas&&PENTEADOS[corte]&&nivel<2?[6,3][nivel]:99),kb=0,tris=[],tb=[];for(let i=0;i<I.length;i+=3){const a=I[i],b=I[i+1],c=I[i+2];const m=Math.max(L[a],L[b],L[c]);if(m<.0008)continue;(B[a]+B[b]+B[c]>1.5?tb:tris).push(a,b,c);}
 const conj=[[tris,K,0],[tb,kb,1]].filter(q=>q[1]&&q[0].length);if(!conj.length)return null;let nv=0,ni=0;for(const q of conj){const mp=new Int32Array(n).fill(-1);let c=0;for(const v of q[0])if(mp[v]<0)mp[v]=c++;q.push(mp,c);nv+=c*q[1];ni+=q[0].length*q[1];}
 const mk=(k,A)=>new A(nv*k),pos=mk(3,Float32Array),nor=mk(4,Int8Array),uv=mk(2,Float32Array),uv1=mk(2,Float32Array),inf=mk(3,Float32Array),si=mk(4,Uint8Array),sw=mk(4,Uint8Array),ix=new (nv>65535?Uint32Array:Uint16Array)(ni),SI=G.attributes.skinIndex.array,SW=G.attributes.skinWeight.array,MO=(G.morphAttributes.position||[]).map(m=>m.array),mo=MO.map(()=>mk(3,Float32Array));let vo=0,io=0;
 for(const [ts,k,b,mp,c] of conj)for(let s=0;s<k;s++){const h=(s+1)/k;for(let i=0;i<n;i++){const j=mp[i];if(j<0)continue;const g=vo+j,l=L[i],q=h*l,e=h*h*l*.9;for(let t=0;t<3;t++){pos[g*3+t]=P[i*3+t]+N[i*4+t]/127*(q*.92+.0006)+V[i*3+t]*e;nor[g*4+t]=N[i*4+t];}uv[g*2]=S[i*2];uv[g*2+1]=S[i*2+1];uv1[g*2]=U[i*2];uv1[g*2+1]=U[i*2+1];inf[g*3]=h;inf[g*3+1]=b;inf[g*3+2]=l*100;for(let t=0;t<4;t++){si[g*4+t]=SI[i*4+t];sw[g*4+t]=SW[i*4+t];}for(let q=0;q<MO.length;q++)for(let t=0;t<3;t++)mo[q][g*3+t]=MO[q][i*3+t];}for(const v of ts)ix[io++]=mp[v]+vo;vo+=c;}
 const X=new T.BufferGeometry();X.setAttribute('position',new T.BufferAttribute(pos,3));X.setAttribute('normal',new T.BufferAttribute(nor,4,true));X.setAttribute('uv',new T.BufferAttribute(uv,2));X.setAttribute('uvc',new T.BufferAttribute(uv1,2));X.setAttribute('inf',new T.BufferAttribute(inf,3));X.setAttribute('skinIndex',new T.BufferAttribute(si,4));X.setAttribute('skinWeight',new T.BufferAttribute(sw,4,true));X.setIndex(new T.BufferAttribute(ix,1));if(mo.length){X.morphAttributes.position=mo.map(m=>new T.BufferAttribute(m,3));X.morphTargetsRelative=true;}X.boundingSphere=new T.Sphere(new T.Vector3(),2.2);return X;}
const lerp=(a,b,t)=>a+(b-a)*t;
export function matFios(cor,corte,borda){const C=CORTES[corte]||CORTES.degrade,m=new T.MeshStandardMaterial({color:cor,roughness:.74,metalness:0,envMapIntensity:.38,side:T.FrontSide});
 m.onBeforeCompile=s=>{borda(s);s.uniforms.bordaF={value:.10};Object.assign(s.uniforms,{mapa:{value:D.mapa},fios:{value:D.fios},dn:{value:C.d*9.5},ca:{value:C.c},tr:{value:C.tr||0}});s.vertexShader='attribute vec2 uvc;attribute vec3 inf;varying vec2 vS,vC;varying vec3 vI;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS=uv;vC=uvc;vI=inf;');
  s.fragmentShader='varying vec2 vS,vC;varying vec3 vI;vec3 fN;uniform sampler2D mapa,fios;uniform float dn,ca,tr;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec3 mc=texture2D(mapa,vC).rgb;float h=vI.x;vec2 q=vS*mix(dn,14.,vI.y);float fz=texture2D(fios,q*.17).b;float an=fz*18.+h*(5.+3.*fz);q+=ca*mix(.034,.0,vI.y)*vec2(sin(an),cos(an))*h;vec3 fi=texture2D(fios,q).rgb;float lg=clamp(length(fwidth(q))*26.-.35,0.,1.);vec3 f2=texture2D(fios,q*.31+.37).rgb;float n=mix(fi.r,mix(.80,f2.r+.18,.6),lg);float ralo=(1.-smoothstep(.25,1.25,vI.z))*(1.-vI.y);n-=ralo*(.10+.12*fz)*(.6+.6*h);fN=vec3(fi.g,f2.g,f2.r)-.5;
 float bor=mix(smoothstep(.485,.570,mc.r+(fi.g-.5)*.05+(fz-.5)*.03),.72*smoothstep(.22,.85,mc.b+(fi.g-.5)*.40),vI.y);n*=bor;if(tr>.5&&vI.y<.5){float a=atan(vS.x,vS.y);float ln=abs(fract(vS.x*62.+sin(vS.y*30.)*.12)-.5)*2.;n*=smoothstep(.98,.55,ln)*(.82+.18*sin(vS.y*620.));}
 if(n<h*.93+.05)discard;float curto=1.-smoothstep(.45,1.1,vI.z);float esc=mix(mix(.30,1.12,smoothstep(0.,1.,h)),.92,curto*.75)*mix(.72+.56*fi.g,.92+.16*fi.g,curto);diffuseColor.rgb*=esc*(.86+.30*f2.g);`).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+fN*vec3(.75,.55,.45));');};m.customProgramCacheKey=()=>'fios';return m;}
