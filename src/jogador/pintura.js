// Pinta em canvas a pele de cada pessoa e o uniforme de cada clube
import * as T from 'three';
import {COR_CABELO} from './dna.js';import {rng,mix,lum,clamp,hex} from '../util.js';import {escudoCanvas} from '../dados/escudos.js';import {malha} from './malha.js';
const cache={};export let BASE='assets/tex/';
export const setBase=b=>BASE=b;
export function img(n){return cache[n]||(cache[n]=new Promise((ok,er)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>er(Error('textura '+n));i.src=BASE+n+'.webp';}));}
const cv=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
let mask=null;
async function mascaras(){if(mask)return mask;const i=await img('mascara'),c=cv(512),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,512,512);const d=x.getImageData(0,0,512,512).data;return mask={d};}
let mCab=null;async function mapaCab(){if(mCab)return mCab;const i=await img('cabelo_mapa'),c=cv(512),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,512,512);return mCab=x.getImageData(0,0,512,512).data;}
export async function pele(d,idade,tam=512){
 const c=cv(tam),x=c.getContext('2d'),es=[['ca',d.ca],['as',d.as],['af',d.af]].filter(e=>e[1]>.04).sort((a,b)=>b[1]-a[1]);
 const cam=async(fx,al)=>{let s=0;for(const [e,w] of es){s+=w;x.globalAlpha=al*(s===w?1:w/s);x.drawImage(await img(`pele_${e}_${fx}`),0,0,tam,tam);}};
 await cam('jovem',1);const meia=clamp((idade-24)/24)*.85,velho=clamp((idade-36)/40)*.8;if(meia>.03)await cam('meia',meia);if(velho>.03)await cam('velho',velho);
 x.globalAlpha=1;const t=d.tom||0;x.globalCompositeOperation=t<0?'soft-light':'soft-light';x.globalAlpha=Math.abs(t)*.7;x.fillStyle=t<0?'#2a1408':'#ffe9d2';x.fillRect(0,0,tam,tam);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 const m=(await mascaras()).d,mc=(await mapaCab()),r=rng((d.semente||1)+77),cor=['platina','azul','rosa','verde'].includes(d.corCabelo)?'#2a1d15':COR_CABELO[d.corCabelo]||'#222',[hr,hg,hb]=hex(cor),k=tam/512;
 // couro cabeludo e sombra da barba; os fios de verdade vêm em camadas (cabelo.js)
 const ov=cv(512),o=ov.getContext('2d'),im=o.createImageData(512,512),D=im.data,barba=idade>=16?(d.barba||0)*clamp((idade-15)/6):0,ent=(d.entradas||0)*1.4,alto=['degrade','topete','cacheado','moicano','flat','twists','rente'].includes(d.cabelo),rasp=d.cabelo==='raspado'||d.cabelo==='maquina';
 for(let i=0;i<512*512;i++){const sd=(mc[i*4]/255-.5)*12,al=mc[i*4+1]/255*2.5+7.4,B=mc[i*4+2]/255;if(sd<-.4&&B<.05)continue;const n=r();let a=clamp((sd-ent*.25+.05+n*.30)/.55)*(rasp?.50+.26*n:.66+.24*n);if(alto)a*=.20+.80*clamp((al-8.0)/1.0);if(d.cabelo==='trancas')a*=.45;if(B*barba>.02)a=Math.max(a,clamp(B*1.35)*clamp(barba*1.15-n*.42*(1-barba*.6),0,.80));D[i*4]=hr*.75;D[i*4+1]=hg*.75;D[i*4+2]=hb*.75;D[i*4+3]=a*255;}
 o.putImageData(im,0,0);x.drawImage(ov,0,0,tam,tam);
 if(d.sardas){x.fillStyle=d.af>.4?'#3a1c10':'#8a4a26';for(let i=0;i<900;i++){const px=r.int(150,260),py=r.int(110,400),v=m[(py*512+px)*4+1]/255;if(r()<v*d.sardas){x.globalAlpha=.16+.3*r();x.beginPath();x.arc(px*k,py*k,(.5+r()*.9)*k,0,7);x.fill();}}x.globalAlpha=1;}
 x.drawImage(await img('olho_'+d.olho),.56*tam,.57*tam,.43*tam,.43*tam);x.globalCompositeOperation='multiply';x.drawImage(await img('pele_ao'),0,0,tam,tam);x.globalCompositeOperation='source-over';
 const tx=new T.CanvasTexture(c);tx.flipY=false;tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return tx;
}
const COST=[[0,0.339],[0.034,0.339],[0.181,0.346],[0.286,0.352],[0.417,0.383],[0.522,0.371],[0.627,0.369],[0.732,0.386],[0.837,0.398],[0.968,0.412],[1,0.412]];
const claro=c=>lum(c)>.55;
export function contraste(a,b,ops){if(Math.abs(lum(a)-lum(b))>.28)return b;for(const o of ops)if(Math.abs(lum(a)-lum(o))>.35)return o;return lum(a)>.5?'#14161c':'#ffffff';}
// desenho da camisa em w×h; lado: 0 frente, 1 costas
export function camisa(x,k,w,h,lado=0){const [c1,c2,c3]=k.c,R=(c,a,b,d,e)=>{x.fillStyle=c;x.fillRect(a*w,b*h,d*w,e*h);},P=(c,p)=>{x.fillStyle=c;x.beginPath();p.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a*w,b*h));x.fill();};R(c1,0,0,1,1);
 switch(k.d){
  case'listras':for(let i=0;i<4;i++)R(c2,.125+i*.25-.0625,0,.125,1);break;
  case'listras3':for(let i=0;i<7;i++)R(i%2?c2:c1,i/7,0,1/7,1);for(let i=1;i<7;i++)R(lum(c1)<.8&&lum(c2)<.8?'#ffffff':'#17171b',i/7-.012,0,.024,1);break;
  case'listrasD':for(let i=-3;i<8;i++)P(c2,[[i*.2,0],[i*.2+.1,0],[i*.2+.45,1],[i*.2+.35,1]]);break;
  case'aros':for(let i=0;i<5;i++)R(c2,0,.10+i*.2,1,.1);break;
  case'metade':R(c2,lado?0:.5,0,.5,1);break;
  case'faixa':P(c2,lado?[[1.02,.02],[.80,-.02],[-.02,.72],[-.02,.92]]:[[-.02,.02],[.20,-.02],[1.02,.72],[1.02,.92]]);break;
  case'faixaH':R(c2,0,.30,1,.17);break;
  case'faixaH2':R(c2,0,.27,1,.055);R(c3==='#ffffff'?c1:c3,0,.325,1,.045);R(c3,0,.37,1,.055);break;
  case'triV':R(c2,.36,0,.28,1);R(c3,.335,0,.025,1);R(c3,.64,0,.025,1);break;
  case'diag':P(c2,lado?[[0,0],[1,1],[0,1]]:[[1,0],[1,1],[0,1]]);break;
  case'cruz':R(c2,.42,0,.16,1);R(c2,0,.28,1,.12);break;
  case'chevron':P(c2,[[0,.16],[.5,.42],[1,.16],[1,.32],[.5,.58],[0,.32]]);break;
  case'xadrez':for(let i=0;i<6;i++)for(let j=0;j<8;j++)if((i+j)%2)R(c2,i/6,j/8,1/6,1/8);break;}
 }
const GOL=[['#7fe03a','#12331a'],['#ff8a1f','#3a1a05'],['#22c7d6','#08323a'],['#e23fa0','#3a0a28'],['#2b2f3a','#c9ff3d']];
export function kitGoleiro(k,i=0){const d=k.c.map(lum),ops=GOL.map((g,n)=>[g,Math.abs(lum(g[0])-d[0])+((n+i)%5)*.02]).sort((a,b)=>b[1]-a[1]);const g=GOL[(i+k.s.length+k.n.length)%5],e=Math.abs(lum(g[0])-d[0])>.12?g:ops[0][0];return{...k,d:'liso',c:[e[0],e[1],e[1]],k:e[0],m:e[0],esc:k.esc||k};}
const CHUT=[['#f5f7fa','#ff3d5a'],['#c9ff3d','#17171b'],['#ff5a1f','#ffe14a'],['#17171b','#c9a24a'],['#2ad4ff','#12203f'],['#ff4fa0','#ffffff'],['#ffffff','#1f6bff'],['#17171b','#ffffff']];
export async function uniforme(k,p,tam=512){ // k: {n,s,d,c[3],k calção,m meia}, p:{num,nome,goleiro,chuteira}
 const R=malha().rect,c=cv(tam),x=c.getContext('2d'),S=tam,box=(n,f)=>{const [a,b,d,e]=R[n];x.save();x.translate(a*S-1,b*S-1);x.beginPath();x.rect(0,0,(d-a)*S+2,(e-b)*S+2);x.clip();f((d-a)*S+2,(e-b)*S+2);x.restore();};
 const [c1,c2,c3]=k.c;x.fillStyle=c1;x.fillRect(0,0,S,S);
 // cor do número: contrasta com o que está embaixo
 const misto=['listras','listras3','aros','metade','xadrez','listrasD','triV','diag'].includes(k.d),nc=misto?(lum(c1)<.8&&lum(c2)<.8?(claro(c3)?c3:'#ffffff'):(Math.abs(lum(c3)-lum(c1))+Math.abs(lum(c3)-lum(c2))>.5&&c3!==c1&&c3!==c2?c3:'#14161c')):contraste(c1,c3,[c2,'#ffffff','#14161c']),bor=claro(nc)?mix(c1,'#000000',.62):'#ffffff';
 const txt=(t,X,Y,h,mw,lw=.10)=>{x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=h*lw;x.strokeStyle=bor;x.fillStyle=nc;if(misto||Math.abs(lum(nc)-lum(c1))<.45)x.strokeText(t,X,Y,mw);x.fillText(t,X,Y,mw);};
 for(const n of['frente','costas'])box(n,(w,h)=>{const L=n==='costas'?1:0;camisa(x,k,w,h,L);
  // laterais lisas para as listras não esticarem na costura
  if(L){if(misto){x.fillStyle=c1;x.globalAlpha=1;const y=h*.16;if(k.d!=='metade'&&k.d!=='xadrez'&&!(lum(c1)<.8&&lum(c2)<.8)){}}x.font=`700 ${h*.058}px Archivo,"Arial Narrow",sans-serif`;const nm=(p.nome||'').toUpperCase();txt(nm,w/2,h*.215,h*.058,w*.56,.16);x.font=`800 ${h*.30}px Archivo,"Arial Narrow",sans-serif`;txt(p.num??'',w/2,h*.42,h*.30,w*.6,.07);}
  else{escudoCanvas(x,k.esc||k,w*.665,h*.27,w*.115);x.font=`800 ${h*.085}px Archivo,"Arial Narrow",sans-serif`;txt(p.num??'',w*.34,h*.27,h*.085,w*.2,.10);}
  });
 const manga=k.d==='mangas'?c2:k.d==='metade'?null:c1,punho=k.d==='mangas'?c1:c2;
 for(const n of['bracoE','bracoD'])box(n,(w,h)=>{x.fillStyle=manga||(n==='bracoE'?c2:c1);x.fillRect(0,0,w,h);if(k.d==='aros'&&!p.goleiro){x.fillStyle=c2;for(let i=0;i<4;i++)x.fillRect(0,h*(.02+i*.1),w,h*.05);}x.fillStyle=manga===c1||!manga?punho:c1;if(!manga)x.fillStyle=n==='bracoE'?c1:c2;x.fillRect(0,h*.386,w,h*.032);if(p.goleiro){x.fillStyle=c2;x.fillRect(0,h*.93,w,h*.07);}if(p.capitao&&n==='bracoE'){x.fillStyle='#ffd23f';x.fillRect(0,h*.24,w,h*.09);}});
 const cc=contraste(k.k,c1,[c2,'#ffffff']);
 for(const n of['pernaE','pernaD'])box(n,(w,h)=>{x.fillStyle=k.k;x.fillRect(0,0,w,h);x.fillStyle=cc;for(const g of[-1,1]){const U=(u,e)=>w*(.5+g*(.5-u+e));x.beginPath();COST.forEach(([v,u],i)=>x[i?'lineTo':'moveTo'](U(u,.055),h*v));x.lineTo(w*.5,h);x.lineTo(w*.5,0);x.fill();}});
 box('meia',(w,h)=>{x.fillStyle=k.m;x.fillRect(0,0,w,h);x.fillStyle=contraste(k.m,c1,[c2,k.k,'#ffffff']);x.fillRect(0,h*.02,w,h*.03);x.fillRect(0,h*.066,w,h*.03);});
 const ch=CHUT[(p.chuteira??0)%CHUT.length];
 box('chuteira',(w,h)=>{x.fillStyle=ch[0];x.fillRect(0,0,w,h);for(const o of[0,.5]){x.save();x.translate(0,h*o);x.fillStyle=ch[1];x.beginPath();x.moveTo(w*.34,h*.42);x.quadraticCurveTo(w*.42,h*.24,w*.60,h*.12);x.lineTo(w*.66,h*.15);x.quadraticCurveTo(w*.50,h*.27,w*.45,h*.42);x.fill();x.fillRect(w*.02,h*.10,w*.10,h*.05);x.fillStyle=mix(ch[1],'#000000',.2);x.fillRect(0,h*.45,w,h*.05);x.fillStyle=mix(ch[0],ch[1],.25);for(let i=0;i<6;i++)x.fillRect(w*(.45+i*.045),0,w*.018,h*.10);x.restore();}});
 const cor=(n,q)=>box(n,(w,h)=>{x.fillStyle=q;x.fillRect(0,0,w,h);});cor('sola',mix(ch[1],'#101014',.25));cor('trava',mix(ch[0],'#c9ccd4',.5));cor('gola',k.d==='metade'?c1:punho===c1?c2:punho);cor('punho',c2);
 box('luva',(w,h)=>{x.fillStyle='#f3f5f7';x.fillRect(0,0,w,h);x.fillStyle=c1;x.fillRect(0,h*.30,w*.5,h*.35);x.fillStyle=c2;x.fillRect(0,0,w,h*.2);x.fillStyle='#d8dce2';x.fillRect(w*.5,h*.2,w*.5,h*.8);});
 x.globalCompositeOperation='multiply';x.drawImage(await img('kit_sombra'),0,0,S,S);x.globalCompositeOperation='source-over';
 const tx=new T.CanvasTexture(c);tx.flipY=false;tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;return tx;
}
export async function textura(n,srgb=true,rep=0){const i=await img(n),t=new T.Texture(i);t.flipY=false;t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);}t.anisotropy=4;t.needsUpdate=true;return t;}
