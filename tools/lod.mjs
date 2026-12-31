// Score Master: cria níveis de detalhe e compacta a malha dos jogadores em assets/jogador.bin
import fs from 'node:fs';import zlib from 'node:zlib';import {createRequire} from 'node:module';import {pathToFileURL,fileURLToPath} from 'node:url';
const RAIZ=fileURLToPath(new URL('..',import.meta.url)),TRAB=process.env.TRAB||RAIZ+'trabalho';const req=createRequire(process.env.LAB||RAIZ);const {MeshoptSimplifier:M}=await import(pathToFileURL(req.resolve('meshoptimizer')).href.replace('index.cjs','index.js'));await M.ready;
const D=process.env.RAW||TRAB+'/out/jogador_raw',O=process.env.DST||RAIZ+'assets';
const man=JSON.parse(fs.readFileSync(D+'/manifest.json'));const raw=fs.readFileSync(D+'/raw.bin');const cells=JSON.parse(fs.readFileSync(D+'/cells.json'));
const TA={int16:Int16Array,uint16:Uint16Array,uint8:Uint8Array};
const get=n=>{const [o,c,t]=man.arrays[n];const A=TA[t];return new A(raw.buffer.slice(raw.byteOffset+o,raw.byteOffset+o+c*A.BYTES_PER_ELEMENT));};
const nB=man.nBase,q=man.q;const B=new Float32Array(nB*3),b=get('base'),mo=get('morphs');for(let i=0;i<nB*3;i++)B[i]=b[i]*q;
for(const [k,w] of [['m.young',1],['m.young.caucasian',.5],['m.young.african',.5],['m.young.forte',.35]]){const o=man.morphs.indexOf(k)*nB*3;for(let i=0;i<nB*3;i++)B[i]+=mo[o+i]*q*w;}
// alvo de triângulos por nível [perto, jogo, longe]
const T={cabeca:[1,2100,560],maos:[.34,520,150],olhos:[1,1,.5],camisa:[4600,1500,420],mangas:[1,620,180],calcao:[2400,800,240],meia:[2300,560,150],tornozelo:[1,160,60],chuteira:[1,900,220],travas:[1,120,0],luva:[.4,620,170],gola:[1,320,96],bracos:[1,700,220],pernas:[1,560,190],colo:[1,260,0],cilios:[1,0,0]};
const out={q,nBase:nB,bones:man.bones,joints:man.joints,jointOff:man.jointOff,morphs:man.morphs,rect:man.rect,parts:{},a:{}};const chunks=[];let off=0;
const put=(n,a,shuf)=>{let u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength),s=a.BYTES_PER_ELEMENT;if(s===2&&shuf){const d=new Int16Array(a.length),st=shuf;for(let i=0;i<a.length;i++)d[i]=a[i]-(i>=st?a[i-st]:0);const v=new Uint8Array(d.buffer),w=new Uint8Array(v.length),h=v.length/2;for(let i=0;i<h;i++){w[i]=v[i*2];w[h+i]=v[i*2+1];}u=w;}
 while(off%4){chunks.push(Buffer.from([0]));off++;}out.a[n]=[off,a.length,a.constructor.name[0]+s,shuf||0];chunks.push(Buffer.from(u));off+=u.length;};
put('base',b,3);put('morphs',mo,3);
for(const [n,p] of Object.entries(man.parts)){
 const idx=get(n+'.idx'),w=get(n+'.w'),om=get(n+'.offm'),rv=get(n+'.rv'),uv=get(n+'.uv'),si=get(n+'.si'),sw=get(n+'.sw'),tri=get(n+'.tri');
 if(cells[n]){const [x0,y0,x1,y1,i]=cells[n];for(let k=0;k<uv.length;k+=2){const u=uv[k]/16384,v=uv[k+1]/16384;uv[k]=Math.round((i*128+4+120*(u-x0)/(x1-x0))/896*16384);uv[k+1]=Math.round((896+4+120*(v-y0)/(y1-y0))/1024*16384);}}
 else if(n.startsWith('cab_'))for(let k=1;k<uv.length;k+=2)uv[k]=Math.round(uv[k]*896/1024);
 const nr=rv.length,pos=new Float32Array(nr*3),at=new Float32Array(nr*2);
 for(let r=0;r<nr;r++){const v=rv[r],w0=w[v*2]/16384,w1=w[v*2+1]/16384,W=[w0,w1,1-w0-w1];for(let a=0;a<3;a++){let s=om[v*3+a]*q;for(let k=0;k<3;k++)s+=B[idx[v*3+k]*3+a]*W[k];pos[r*3+a]=s;}at[r*2]=uv[r*2]/16384;at[r*2+1]=uv[r*2+1]/16384;}
 let t=T[n];const nt=tri.length/3;if(!t)t=n.startsWith('cab_')?[Math.min(1,5200/nt),Math.min(2300,nt),Math.min(900,nt)]:n.startsWith('sob')?[1,96,0]:[1,nt*.6|0,nt*.28|0];
 const denso=['camisa','calcao','meia','gola'].includes(n);const L=[];for(let l=0;l<3;l++){const fonte=denso&&l?L[l-1]:tri,nf=fonte.length/3;let g=t[l];if(g<=1)g=Math.round(g*nt);if(!g){L.push(new Uint16Array(0));continue;}if(g>=nf){L.push(fonte);continue;}
  const [r]=M.simplifyWithAttributes(new Uint32Array(fonte),pos,3,at,2,[.6,.6],null,g*3,n.startsWith('cab_')?.2:denso?.5:.06,n.startsWith('cab_')?[]:['Prune']);L.push(new Uint16Array(r));}
 let I=idx,Wg=w,O=om,RVv=rv,UVv=uv,SI=si,SW=sw,TR=tri,nw=p.nw,nR=p.nr;if(denso){const um=new Int32Array(nr).fill(-1);const usa=[];for(const t of L)for(const i of t)if(um[i]<0){um[i]=usa.length;usa.push(i);}const vm=new Map(),vs=[];RVv=new Uint16Array(usa.length);UVv=new Int16Array(usa.length*2);usa.forEach((r,i)=>{const v=rv[r];if(!vm.has(v)){vm.set(v,vs.length);vs.push(v);}RVv[i]=vm.get(v);UVv[i*2]=uv[r*2];UVv[i*2+1]=uv[r*2+1];});for(let l=0;l<3;l++)L[l]=L[l].map(i=>um[i]);const pega=(a,k)=>{const o=new a.constructor(vs.length*k);vs.forEach((v,i)=>{for(let j=0;j<k;j++)o[i*k+j]=a[v*k+j];});return o;};I=pega(idx,3);Wg=pega(w,2);O=pega(om,3);SI=pega(si,4);SW=pega(sw,4);TR=L[0];nw=vs.length;nR=usa.length;
  if(n==='camisa'||n==='calcao')fs.writeFileSync(D+'/baixa_'+n+'.json',JSON.stringify({p:usa.flatMap(r=>[pos[r*3],pos[r*3+1],pos[r*3+2]]),u:usa.flatMap(r=>[uv[r*2]/16384,uv[r*2+1]/16384]),t:[...L[0]],v:[...RVv]}));}
 for(const [k,a,s] of [['i',I,3],['w',Wg,2],['m',O,3],['r',RVv,1],['u',UVv,2],['s',SI,0],['k',SW,0],['0',L[0],3],['1',L[1],3],['2',L[2],3],['t',TR,3]])if(k!=='t'||L[0]!==TR)put(n+'.'+k,a,s);
 out.parts[n]={mat:p.mat,nw,nr:nR};console.log(n.padEnd(16),p.nr,nt,'->',L.map(x=>x.length/3).join(' / '));
}
const head=Buffer.from(JSON.stringify(out));const h=Buffer.alloc(8);h.writeUInt32LE(0x41534f55,0);const pad=(4-head.length%4)%4;h.writeUInt32LE(head.length+pad,4);
const all=Buffer.concat([h,head,Buffer.alloc(pad,32),...chunks]);const gz=zlib.gzipSync(all,{level:9});fs.writeFileSync(O+'/jogador.bin',gz);console.log('bruto',all.length,'gz',gz.length);
