// Lance: a jogada decisiva, viva. Sem DOM e sem three.js; roda igual no navegador e no Node.
// O time do jogador (eq 0) ataca sempre para z = -52,5. Acontecimentos saem em S.ev.
import {clamp,lerp,rng} from '../util.js';
import {GOL,GX,GY,R,nova,vel,integra,mirar,efeito,meta} from './fisica.js';
const H=Math.hypot,PI=Math.PI,AR=16.5,LAT=34;
const dseg=(px,pz,ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz||1e-6,u=clamp(((px-ax)*dx+(pz-az)*dz)/l);return[H(px-ax-dx*u,pz-az-dz*u),u];};
export const CLIPES={passe:.24,chute:.27,cabeca:.24,voleio:.24},CORRIDA=1.0; // CORRIDA: do primeiro passo ao toque na bola parada
export class Lance{
 // o: {semente,tipo,ataque:[{at,nome,heroi}],defesa:[{at}],goleiro:{at},forca:0..1 (nível do adversário),dif:0..3}
 constructor(o){this.o=o;this.r=rng(o.semente>>>0||1);this.t=0;this.ev=[];this.est='decide';this.esc=.1;this.J=[];this.b=nova();this.toques=[];this.res=null;this.dribles=0;this.mult=1;this.nd=clamp(o.forca??.5);this.df=o.dif??1;this.tFim=0;this.falta=0;this.preso=null;montar(this,o.tipo);this.focoMax=this.calcFoco();this.foco=this.focoMax;this.quem=this.dono;for(let i=0;i<8;i++)this.pensa(0,true);for(const j of this.J){j.yaw=j.eq?Math.atan2(this.b.x-j.x,this.b.z-j.z):Math.atan2(-j.x*.4,GOL-j.z);}
  if(this.dono!=null){const d=this.J[this.dono];d.yaw=Math.atan2(-d.x*.6,GOL-d.z);if(!this.parada)this.prende(d,1);}this.grava0=true;}
 calcFoco(){const h=this.heroi;const a=h?h.at.fol:60;return (this.parada?99:lerp(5.2,9.5,clamp((a-40)/55))*[1.5,1,.8,.62][this.df]);}
 e(t,x){this.ev.push({t,...x});}
 add(eq,x,z,p={}){const s=eq===0?this.o.ataque[p.i??this.J.filter(j=>j.eq===0).length]:p.gk?this.o.goleiro:this.o.defesa[this.J.filter(j=>j.eq===1&&!j.gk).length%this.o.defesa.length];const at=s?.at||{};const j={id:this.J.length,eq,x,z,y:0,vx:p.vx||0,vz:p.vz||0,yaw:0,gk:!!p.gk,ref:s,nome:s?.nome||'',heroi:!!s?.heroi,at:{vel:60,fin:60,pas:60,dri:60,cur:60,frz:60,cab:60,fol:60,frc:60,des:60,gol:60,...at},rota:p.rota||null,tx:x,tz:z,tv:0,tp:0,ac:null,tonto:0,reac:0,alt:s?.alt||180};j.vmax=lerp(6.7,8.9,clamp((j.at.vel-40)/58));if(j.heroi)this.heroi=j;this.J.push(j);return j;}
 get port(){return this.dono!=null?this.J[this.dono]:null;}
 linha(){const d=this.J.filter(j=>j.eq===1&&!j.fora).map(j=>j.z).sort((a,b)=>a-b);return Math.min(d[1]??GOL,this.b.z,0);}
 impedido(j){return j.z<this.linha()-.5&&!this.semImp;}
 prende(j,k=1){const d=.42,l=j.ref?.pe==='E'?.12:-.12,x=j.x+Math.sin(j.yaw)*d+Math.cos(j.yaw)*l,z=j.z+Math.cos(j.yaw)*d-Math.sin(j.yaw)*l;const b=this.b;b.x=lerp(b.x,x,k);b.z=lerp(b.z,z,k);b.y=lerp(b.y,R,k);b.vx=j.vx;b.vz=j.vz;b.vy=0;b.s=0;b.rede=0;b.bt=0;}
 // ---------- comandos do dedo ----------
 podeAgir(){return !this.res&&(this.est==='decide'||this.est==='conduz')&&!this.cmd;}
 chutar(c){if(!this.podeAgir())return false;this.cmd={k:'chute',...c};this.arma();return true;}
 passar(c){if(!this.podeAgir())return false;this.cmd={k:'passe',...c};this.arma();return true;}
 conduzir(pts){if(!this.podeAgir()||this.parada||this.cheg)return false;const p=this.port;this.cam=pts.map(q=>({x:q.x,z:q.z}));this.camI=0;this.est='conduz';this.dribles++;this.tCon=0;this.e('conduz',{j:p.id});return true;}
 pedir(id){const j=this.J[id];if(!j||j.eq||id===this.dono||this.parada==='penalti')return false;const L=this.linha();j.rota=[{x:clamp(j.x*.72+(j.x>0?1.5:-1.5),-26,26),z:Math.max(GOL+5.5,Math.min(j.z,L)-9)}];j.pediu=1;this.e('pedido',{j:id});return true;}
 arma(){const p=this.port,c=this.cmd;if(this.cheg){c.primeira=true;return;}const cab=false;c.n=c.k==='chute'?'chute':'passe';c.wu=this.parada?CORRIDA:CLIPES[c.n];c.t=0;this.est='gesto';if(!this.parada){const T=this.alvoDe(c);c.yaw=Math.atan2(T.x-p.x,T.z-p.z);}this.gesto(p,c,c.wu);}
 alvoDe(c){return c.k==='chute'?{x:c.x,z:GOL}:{x:c.x,z:c.z};}
 gesto(p,c,wu){const T=this.alvoDe(c),y=Math.atan2(T.x-p.x,T.z-p.z);let pe=p.ref?.pe==='E'?-1:1;if(p.ref?.pe==='A')pe=c.curva>0?-1:1;p.ac={n:c.n,t:0,wu,pe,f:c.forca??.5,alta:c.alta,yaw:y,dur:wu+.62};if(this.parada){/* corre até a bola parada e chega com o pé de apoio ao lado dela */const b=this.b,ya=Math.atan2(T.x-b.x,T.z-b.z),l=pe<0?.12:-.12;p.ac.yaw=ya;p.ac.corre={x0:p.x,z0:p.z,x1:b.x-Math.sin(ya)*.42-Math.cos(ya)*l,z1:b.z-Math.cos(ya)*.42+Math.sin(ya)*l};}}
 // ---------- tempo ----------
 escala(){if(this.res)return this.res.r==='gol'?1:1;switch(this.est){case'decide':return this.parada?.35:this.cheg?.115:this.foco>0?.075:clamp(-this.foco*.55,.075,.62);case'conduz':return .66;case'gesto':return .85;default:return 1;}}
 passo(dtr){if(this.pausa)return 0;const al=this.escala();this.esc+=(al-this.esc)*Math.min(1,dtr*(al<this.esc?11:16));if(this.est==='decide'&&!this.parada&&!this.res)this.foco-=dtr;let dt=dtr*this.esc*this.mult;this.dtS=dt;const n=Math.max(1,Math.ceil(Math.max(dt*75,vel(this.b)*dt/.085)));for(let i=0;i<n;i++)this.tique(dt/n);return dt;}
 tique(dt){this.t+=dt;const b=this.b,p=this.port;
  if(this.res){this.tFim+=dt;}
  this.tP=(this.tP??0)-dt;if(this.tP<=0){this.tP=.09;this.pensa(.09);}
  for(const j of this.J)this.move(j,dt);
  if(this.est==='gesto'){const c=this.cmd;c.t+=dt;const q=this.J[this.quemBate??this.dono];if(!this.parada){this.prende(q,Math.min(1,dt*18));}if(c.t>=c.wu)this.bate(q,c);}
  else if(p&&!this.cheg&&(this.est==='decide'||this.est==='conduz')){if(!this.parada){if(this.est==='conduz'){const v=H(p.vx,p.vz),k=.55+.32*Math.abs(Math.sin(this.t*7));const tx=p.x+Math.sin(p.yaw)*k,tz=p.z+Math.cos(p.yaw)*k;b.x+=(tx-b.x)*Math.min(1,dt*14);b.z+=(tz-b.z)*Math.min(1,dt*14);b.y=R;b.vx=p.vx;b.vz=p.vz;b.vy=0;}else this.prende(p,Math.min(1,dt*12));this.disputa(p,dt);}}
  else this.voa(dt);
  if(this.t>40&&!this.res)this.fim('tempo');}
 voa(dt){const b=this.b,pz=b.z;const q=integra(b,dt);if(q)this.e('quica',{f:q,x:b.x,z:b.z});const m=meta(b,pz);
  if(m==='trave'){this.e('trave',{x:b.x,y:b.y,z:b.z,f:vel(b)});this.tocouTrave=true;if(this.chute)this.chute.trave=true;this.prev=null;}
  if(m==='rede')this.e('rede',{x:b.x,y:b.y,z:b.z,vx:b.vx,vy:b.vy,vz:b.vz,gol:b.rede===1});
  if(m==='gol'&&!this.res)this.gol();
  if(this.res)return;this.tV=(this.tV||0)+dt;
  this.goleiroToca(pz);if(this.res)return;this.contatos(dt);if(this.res)return;
  if(b.rede===-1||Math.abs(b.x)>LAT+.2||b.z<GOL-.3){const ult=this.ult;if(ult?.eq===1&&b.z<GOL)this.fim('escanteio');else this.fim(this.chute?'fora':'saiu');}
  else if(vel(b)<.25&&this.tV>1.2&&!this.J.some(j=>j.eq===0&&H(j.x-b.x,j.z-b.z)<6))this.fim('perdeu');}
 // ---------- jogadores ----------
 move(j,dt){if(j.ac){j.ac.t+=dt;j.y=j.ac.n==='salta'?Math.max(0,1.75*(j.ac.t/.66)*(1-j.ac.t/.66)):j.ac.salta?Math.max(0,j.ac.salta*Math.sin(clamp((j.ac.t-j.ac.wu+.30)/.62)*PI)):0;if(j.ac.t>j.ac.dur&&!j.ac.fica)j.ac=null;}else j.y=0;if(j.tonto>0)j.tonto-=dt;
  if(j.voo){const v=j.voo;v.t+=dt;const u=clamp(v.t/v.T);const s=u*(2-u);j.x=lerp(v.x0,v.x1,s);j.z=lerp(v.z0,v.z1,s);j.vx=j.vz=0;return;}
  if(j.ac?.corre&&j.ac.t<=j.ac.wu){const c=j.ac.corre,u=clamp(j.ac.t/j.ac.wu),g=q=>q*q*(1.55-.55*q);/* acelera até a bola */const x=lerp(c.x0,c.x1,g(u)),z=lerp(c.z0,c.z1,g(u));j.vx=(x-j.x)/Math.max(dt,1e-4);j.vz=(z-j.z)/Math.max(dt,1e-4);j.x=x;j.z=z;const ym=Math.atan2(c.x1-c.x0,c.z1-c.z0),k=clamp((u-.45)/.4);let a=(j.ac.yaw-ym)%(2*PI);if(a>PI)a-=2*PI;if(a<-PI)a+=2*PI;const y=ym+a*k*k*(3-2*k);let q=(y-j.yaw)%(2*PI);if(q>PI)q-=2*PI;if(q<-PI)q+=2*PI;j.yaw+=clamp(q,-12*dt,12*dt);return;}
  let tx=j.tx,tz=j.tz,tv=j.tv;const d=H(tx-j.x,tz-j.z);let vx=0,vz=0;if(d>.12&&tv>0&&j.tonto<=0){const v=Math.min(tv,Math.sqrt(2*6.2*d)+.4);vx=(tx-j.x)/d*v;vz=(tz-j.z)/d*v;}
  if(j.ac&&(j.ac.n==='passe'||j.ac.n==='chute'||j.ac.n==='voleio')&&!this.parada){vx*=.35;vz*=.35;}
  if(j.ac&&j.ac.wu&&j.ac.t>j.ac.wu&&(j.ac.n==='chute'||j.ac.n==='passe')){/* segue no embalo depois de bater */const q=Math.exp(-dt*2.6);vx=j.vx*q;vz=j.vz*q;}
  const A=(j.tonto>0?5:j.gk?11:lerp(6.5,9,clamp((j.at.vel-40)/58)))*dt,ax=vx-j.vx,az=vz-j.vz,l=H(ax,az);const k=l>A?A/l:1;j.vx+=ax*k;j.vz+=az*k;j.x+=j.vx*dt;j.z+=j.vz*dt;
  // não atravessa os outros
  for(const o of this.J){if(o===j||o.voo)continue;const dx=j.x-o.x,dz=j.z-o.z,q=dx*dx+dz*dz;if(q<.36&&q>1e-5){const m=Math.sqrt(q),e=(.6-m)*.5;j.x+=dx/m*e;j.z+=dz/m*e;}}
  const v=H(j.vx,j.vz);let y=j.yaw;if(j.ac?.yaw!=null)y=j.ac.yaw;else if(j.gk||(j.eq===1&&v<3.2))y=Math.atan2(this.b.x-j.x,this.b.z-j.z);else if(v>1.1)y=Math.atan2(j.vx,j.vz);else if(j.id===this.dono)y=Math.atan2(-j.x*.7,GOL-j.z);else y=Math.atan2(this.b.x-j.x,this.b.z-j.z);
  let a=(y-j.yaw)%(2*PI);if(a>PI)a-=2*PI;if(a<-PI)a+=2*PI;const g=(j.ac?.yaw!=null?16:8.5)*dt;j.yaw+=clamp(a,-g,g);}
 pensa(dt,ini){const b=this.b,L=this.linha();
  for(const j of this.J){j.tp-=dt;if(j.voo)continue;if(j.gk)this.pGol(j);else if(this.parada&&!this.solta){if(j.rota&&!ini)this.segue(j);}else if(j.eq===0)this.pAtq(j,L);}
  if(!this.parada||this.solta)this.pDef();}
 segue(j){const q=j.rota[0];if(!q){j.rota=null;return false;}j.tx=q.x;j.tz=q.z;j.tv=q.v??j.vmax;if(H(q.x-j.x,q.z-j.z)<.9){j.rota.shift();if(!j.rota.length)j.rota=null;}return true;}
 pAtq(j,L){if(this.res){if(this.res.r!=='gol')j.tv=1;return;}const b=this.b;if(j.id===this.dono&&!this.cheg&&this.est!=='bola'){if(this.est==='conduz'){const c=this.cam[this.camI];if(c){j.tx=c.x;j.tz=c.z;const ult=this.camI===this.cam.length-1;j.tv=j.vmax*(.80+.10*clamp((j.at.dri-40)/58));if(H(c.x-j.x,c.z-j.z)<(ult?.55:.9)){this.camI++;}}if(!this.cam[this.camI]||(this.tCon+=.09)>2.6){this.novaDecisao(.42);}}
    else if(this.est==='gesto'){j.tv=2;}else{const gx=-j.x*.35;j.tx=j.x+Math.sin(j.yaw)*4;j.tz=j.z+Math.cos(j.yaw)*4;j.tv=j.z<GOL+9?.6:2.6;if(j.tx<-32||j.tx>32)j.tv=.5;}return;}
  if(j.alvoB){/* vai ao encontro da bola */const m=this.encontro(j,j.alvoB.alto?2.35:1.35,.04);if(m){j.tx=m.x;j.tz=m.z;j.tv=Math.max(1.2,Math.min(j.vmax,H(m.x-j.x,m.z-j.z)/Math.max(.08,m.t-.06)));if(H(m.x-j.x,m.z-j.z)<.25)j.tv=.6;}else{j.tx=b.x+b.vx*.3;j.tz=b.z+b.vz*.3;j.tv=j.vmax;}return;}
  if(j.rota&&(this.segue(j),j.rota)){const pode=(this.est==='bola'&&!this.cheg&&this.passe?.para===j.id)||(this.est==='gesto'&&this.cmd?.para===j.id&&this.cmd.t>this.cmd.wu-.07);if(!pode&&j.tz<L+.7&&!this.semImp){j.tz=L+.7;if(j.z<=L+2.2){j.tx=j.x+Math.sign(j.tx-j.x)*2;j.tv=Math.min(j.tv,4);}}return;}
  if(j.z<L-.1&&!this.semImp&&j.tz<L+.6){j.tz=L+1;j.tv=6;}if(j.tp>0)return;j.tp=.35+.2*this.r();const def=this.J.filter(q=>q.eq===1&&!q.gk),amg=this.J.filter(q=>q.eq===0&&q!==j);let m=-1e9;
  for(let i=0;i<14;i++){const a=i?this.r()*2*PI:0,d=i?3+this.r()*11:0;const x=clamp(j.x+Math.cos(a)*d,-30,30),z=clamp(j.z+Math.sin(a)*d-(i?2:0),GOL+4.5,GOL+48);const dg=H(x*.9,z-GOL);let s=-Math.abs(dg-13)*.075-Math.max(0,Math.abs(x)-12)*.05;let ab=9;for(const q of def)ab=Math.min(ab,H(q.x-x,q.z-z));s+=Math.min(ab,6)*.24;let ln=5;for(const q of def)ln=Math.min(ln,dseg(q.x,q.z,b.x,b.z,x,z)[0]);s+=Math.min(ln,2.6)*.32;for(const q of amg){const e=H(q.tx-x,q.tz-z);if(e<9)s-=(9-e)*.26;}if(z<L+.6&&!this.semImp)s-=3.4+(L-z)*.2;s-=d*.025;{const db=H(x-b.x,z-b.z);if(db<9)s-=(9-db)*.30;}{const gx=-b.x,gz=GOL-b.z,px=x-b.x,pz=z-b.z,an=Math.abs(Math.atan2(gx*pz-gz*px,gx*px+gz*pz));s-=Math.max(0,an-.34)*3;}if(s>m){m=s;j.tx=x;j.tz=z;}}
  const d=H(j.tx-j.x,j.tz-j.z);j.tv=d>5?j.vmax*.86:d>1.5?4.2:1.4;}
 pDef(){const b=this.b,p=this.port,D=this.J.filter(j=>j.eq===1&&!j.gk&&j.tonto<=0),A=this.J.filter(j=>j.eq===0&&j.id!==this.dono);const lv=this.nd;const ap=lerp(.80,1,lv)*[.86,.95,1,1.05][this.df];
  if(this.res){for(const j of D){j.tv=1.2;}return;}
  if((this.est==='bola'||this.cheg)&&!this.chute){ // corta a trajetória se der tempo
   const usado=[];let caca=0;for(const j of D){j.reac-=.09;if(j.reac>0){j.tv*=.9;continue;}const m=this.encontro(j,j.salta?2.3:1.75,0,ap);if(m&&caca<2){j.tx=m.x;j.tz=m.z;j.tv=j.vmax*ap;caca++;usado.push(j);j.corta=1;}else{j.corta=0;}}
   this.marca(D.filter(j=>!usado.includes(j)&&j.reac<=0),A,ap);return;}
  if(this.chute&&this.est==='bola'){for(const j of D){j.tx=j.x+(b.x-j.x)*.2;j.tz=j.z;j.tv=2;}return;}
  if(!p)return;let pr=null,md=1e9;for(const j of D){const goal=j.z<p.z+1.5?0:3.5;const d=H(j.x-p.x,j.z-p.z)+goal-(j.press?1.2:0);if(d<md){md=d;pr=j;}}
  for(const j of D)j.press=j===pr;if(pr){pr.reac-=.09;const d=H(pr.x-b.x,pr.z-b.z);const cerca=this.est==='conduz'?.0:.9;const ux=(-b.x*.35),uz=GOL-b.z,ul=H(ux,uz);if(pr.reac>0){}else if(d>3.2||this.foco<=0||this.est==='conduz'){pr.tx=b.x+(p.vx||0)*.22+ux/ul*cerca*.3;pr.tz=b.z+(p.vz||0)*.22+uz/ul*cerca*.3;pr.tv=pr.vmax*ap*(this.est==='conduz'?.94:.9);}else{pr.tx=b.x+ux/ul*1.5;pr.tz=b.z+uz/ul*1.5;pr.tv=3.4;}}
  const resto=D.filter(j=>j!==pr);let cob=null;md=1e9;const cx=lerp(b.x,0,.28),cz=lerp(b.z,GOL,.28);for(const j of resto){const d=H(j.x-cx,j.z-cz);if(d<md){md=d;cob=j;}}
  if(cob&&resto.length>=A.length){cob.tx=cx;cob.tz=cz;cob.tv=5.2*ap;}else cob=null;this.marca(resto.filter(j=>j!==cob),A,ap);}
 marca(D,A,ap){const livres=[...D],lv=this.nd;const am=[...A].sort((a,b)=>H(a.x,a.z-GOL)-H(b.x,b.z-GOL));for(const a of am){let k=-1,m=1e9;livres.forEach((j,i)=>{const d=H(j.x-a.x,j.z-a.z)+(j.z>a.z+2?4:0);if(d<m){m=d;k=i;}});if(k<0)break;const j=livres.splice(k,1)[0];if(j.reac>0){j.reac-=.09;continue;}const gx=-a.x,gz=GOL-a.z,l=H(gx,gz)||1,f=lerp(3.1,1.6,lv)*[1.25,1.08,.92,.80][this.df];const bx=this.b.x-a.x,bz=this.b.z-a.z,bl=H(bx,bz)||1;j.tx=a.x+gx/l*f+bx/bl*.7;j.tz=a.z+gz/l*f+bz/bl*.4;const d=H(j.tx-j.x,j.tz-j.z);j.tv=(d>4?j.vmax*.93:d>1.2?5:2)*ap;}
  for(const j of livres){j.tx=lerp(this.b.x,0,.5)+(j.id%2?4:-4);j.tz=lerp(this.b.z,GOL,.55);j.tv=4*ap;}}
 previsao(){if(this.prev&&this.t-this.prevT<.05)return this.prev;const b={...this.b},P=[];let pz=b.z;for(let i=0;i<150;i++){P.push([b.x,b.y,b.z,i/50]);for(let k=0;k<2;k++)integra(b,.01);if(b.z<GOL||Math.abs(b.x)>LAT)break;}this.prevT=this.t;return this.prev=P;}
 // primeiro ponto da trajetória que o jogador alcança
 encontro(j,alt,folga,ap=1){const P=this.previsao(),v=j.vmax*ap,A=7.2;for(let i=0;i<P.length;i+=2){const [x,y,z,t]=P[i];if(y>alt)continue;const dx=x-j.x,dz=z-j.z,d=Math.max(0,H(dx,dz)-.35);const vi=d>.01?clamp((j.vx*dx+j.vz*dz)/(d+.35),0,v):v;const ta=(v-vi)/A,da=(vi+v)/2*ta;const T=d<=da?(-vi+Math.sqrt(vi*vi+2*A*d))/A:ta+(d-da)/v;if(T+folga<=t)return{x,y,z,t};}return null;}
 // ---------- disputa de bola ----------
 disputa(p,dt){for(const j of this.J){if(j.eq!==1||j.tonto>0||j.gk)continue;const d=H(j.x-this.b.x,j.z-this.b.z);if(d>1.15)continue;j.tB=(j.tB??.12)-dt;if(j.tB>0)continue;j.tB=.42;
    const con=this.est==='conduz';if(!con&&this.foco>0&&this.r()<.75)continue;const at=clamp((p.at.dri-j.at.des)/60,-.5,.5);let ch=(con?.46:.62)-at*.75+[-.14,0,.07,.13][this.df];
    if(con){const v=H(p.vx,p.vz)||1,w=H(j.vx,j.vz)||1;const cr=Math.abs(p.vx*j.vz-p.vz*j.vx)/(v*w);ch-=cr*.30*clamp(w/4);if(d>.8)ch-=.12;const at2=(j.z-p.z);if(at2>.6)ch-=.22;}
    j.ac={n:this.r()<.55&&con?'carrinho':'bote',t:0,dur:.95,yaw:Math.atan2(this.b.x-j.x,this.b.z-j.z)};
    if(this.r()<ch){const fal=con&&this.r()<.20+(d>.8?.12:0);if(fal){this.falta=1;const dg=H(p.x,p.z-GOL);const pen=p.z<GOL+AR&&Math.abs(p.x)<20.16;p.ac={n:'cai',t:0,dur:2,fica:1};this.e('falta',{j:p.id,por:j.id,pen,x:p.x,z:p.z});this.fim(pen?'penalti':dg<33?'falta':'faltaLonge',{x:p.x,z:p.z});return;}
     p.tonto=.8;p.ac={n:'tropeca',t:0,dur:.8};this.e('desarme',{j:j.id,de:p.id});this.dono=null;const b=this.b;b.vx=(this.r()-.5)*5;b.vz=2+this.r()*4;this.est='bola';this.ult=j;this.fim('desarme');return;}
    j.tonto=1.15;j.vx*=.4;j.vz*=.4;if(con)this.e('drible',{j:p.id,em:j.id});this.pontosDrible=(this.pontosDrible||0)+1;}}
 novaDecisao(rec){this.est='decide';this.cheg=null;this.foco=Math.min(this.focoMax,Math.max(this.foco,0)+this.focoMax*rec);this.e('decide',{j:this.dono});}
 // ---------- bola saindo do pé ----------
 bate(p,c){const b=this.b,r=this.r,cab=c.n==='cabeca',vol=c.n==='voleio';const at=p.at,press=this.J.reduce((s,j)=>j.eq===1&&!j.gk?s+clamp(1-(H(j.x-p.x,j.z-p.z)-.6)/2.2):s,0);const ner=clamp(press*lerp(.75,.18,clamp((at.frz-40)/58)),0,1.2);const g=()=>(r()+r()+r()-1.5)*1.15;
  this.cmd=null;const par=this.parada;this.parada=null;this.solta=true;this.cheg=null;this.dono=null;this.est='bola';this.tV=0;this.prev=null;this.ult=p;this.toques.push({j:p.id,k:c.k,x:b.x,z:b.z,n:c.n});b.rede=0;b.bt=0;
  const p0={x:b.x,y:Math.max(R,b.y),z:b.z};for(const j of this.J){j.alvoB=null;if(j.barreira&&par==='falta'&&c.k==='chute'&&r()<.8)j.ac={n:'salta',t:-.04-.10*r(),dur:.66};if(j.eq===1)j.reac=lerp(.52,.28,this.nd)*[1.35,1.05,.88,.72][this.df]*(.8+.4*r());}
  if(c.k==='chute'){const f=clamp(c.forca??.5),d=H(p0.x-c.x,p0.z-GOL),fr=clamp((at.frc-40)/58);let V=cab?lerp(11,17.5,clamp((at.cab-40)/58)):lerp(19,lerp(26,34,fr),Math.pow(f,.8))*(vol?.94:1);if(c.cav)V=lerp(11,14,f);const tf=clamp(d/V,.26,2.2);
   const q=clamp(((cab?at.cab:at.fin)-40)/58);let sg=lerp(.021,.0050,q)*(1+f*.55)*(1+ner)*(cab?1.5:vol?1.35:c.primeira?1.15:1)*[.6,1,1.1,1.25][this.df]*(1+Math.max(0,(d-19)/13)**2);const ex=g()*sg*d,ey=g()*sg*d*.72;
   const cm=lerp(.055,.125,clamp((at.cur-40)/58))*d*(1-.45*f)*(cab?.15:1);const cu=clamp(c.curva||0,-cm,cm);const T={x:c.x+ex,y:Math.max(R+.01,c.y+ey),z:GOL};if(c.y>.4)T.y=Math.max(.2,T.y);const s=clamp(efeito(cu,tf,d/tf),-140,140);const v=mirar(p0,T,tf,s,false);b.vx=v.x;b.vy=v.y;b.vz=v.z;b.s=s;if(p0.y+v.y*.2<R&&v.y<0)b.y=R;b.wy=s;
   for(const j of this.J)j.imp=false;this.chute={j:p.id,d,V,tf,t0:this.t,x:p0.x,z:p0.z,cab,vol,falta:par,prim:c.primeira,curva:cu,alvo:{x:c.x,y:c.y},T};this.e('chute',{j:p.id,V,d,cab,vol,f,par});this.preparaGol(tf,par);}
  else{const d=H(p0.x-c.x,p0.z-c.z),f=clamp(c.forca??.5);const alta=c.alta||cab,q=clamp((at.pas-40)/58);let tf=alta?.62+d*lerp(.034,.027,f):(.26+d*.050)*lerp(1.12,.80,f);const sg=lerp(.030,.006,q)*(1+ner*.7)*(alta?1.15:1)*(cab?1.5:1)*[.5,1,1,1.1][this.df];const T={x:c.x+g()*sg*d,y:alta?(c.h??.35):R,z:c.z+g()*sg*d};
   const cm=lerp(.09,.19,clamp((at.cur-40)/58))*d;const cu=clamp(c.curva||0,-cm,cm);const s=clamp(efeito(cu,tf,d/tf),-120,120);const v=mirar(p0,T,tf,s,!alta);b.vx=v.x;b.vy=v.y;b.vz=v.z;b.s=s;b.wy=s;this.chute=null;this.passe={j:p.id,para:c.para,t0:this.t,tf,d,alta,T};const L=this.linhaNoPasse=Math.min(this.J.filter(j=>j.eq===1).map(j=>j.z).sort((a,b)=>a-b)[1]??GOL,p0.z,0);for(const j of this.J)j.imp=j.eq===0&&j!==p&&j.z<L-.5&&!par&&!this.semImp;this.semImp=false;this.e('passe',{j:p.id,alta,d,V:vel(b),par});
   // quem recebe: o indicado ou o que chega antes
   let m=null,mt=1e9;for(const j of this.J){if(j.eq||j===p)continue;const e=this.encontro(j,alta?2.35:1.35,0);let t=e?e.t:9;if(c.para===j.id)t-=.55;t+=H(j.x-T.x,j.z-T.z)*.02;if(t<mt){mt=t;m=j;}}if(m){m.alvoB={alto:alta};m.rota=null;this.receb=m.id;}}
  }
 // caminho previsto pelo jogo para mostrar enquanto a pessoa traça (sem o erro do jogador)
 previa(g,de){const p=this.port;if(!p&&!this.parada)return null;const at=(p||this.heroi||this.J[0]).at,p0={x:de.x,y:Math.max(R,de.y||R),z:de.z},f=clamp(g.forca??.5);let T,tf,s,chao=false;if(g.k==='chute'){const d=H(p0.x-g.x,p0.z-GOL),fr=clamp((at.frc-40)/58),V=g.cav?lerp(11,14,f):lerp(19,lerp(26,34,fr),Math.pow(f,.8));tf=clamp(d/V,.26,2.2);const cm=lerp(.055,.125,clamp((at.cur-40)/58))*d*(1-.45*f),cu=clamp(g.curva||0,-cm,cm);s=clamp(efeito(cu,tf,d/tf),-140,140);T={x:g.x,y:g.y,z:GOL};}else{const d=H(p0.x-g.x,p0.z-g.z);chao=!g.alta;tf=g.alta?.62+d*lerp(.034,.027,f):(.26+d*.050)*lerp(1.12,.80,f);const cm=lerp(.09,.19,clamp((at.cur-40)/58))*d,cu=clamp(g.curva||0,-cm,cm);s=clamp(efeito(cu,tf,d/tf),-120,120);T={x:g.x,y:g.alta?(g.h??.35):R,z:g.z};}
  const v=mirar(p0,T,tf,s,chao),b={...p0,vx:v.x,vy:v.y,vz:v.z,s},P=[],n=26;if(chao)b.y=R;for(let i=0;i<=n;i++){P.push([b.x,b.y,b.z]);for(let k=0;k<3;k++)integra(b,tf/n/3,!chao);}return P;}
 // ---------- contatos com a bola em jogo ----------
 contatos(dt){const b=this.b,v=vel(b);
  // companheiro prestes a tocar: abre a decisão de primeira
  if(!this.cheg){let m=null,mt=1e9;for(const j of this.J){if(j.eq||j.tonto>0||(this.ult===j&&this.tV<.5))continue;if(this.chute&&this.tV<.25)continue;if(this.chute&&b.z<GOL+1.5)continue;const e=this.contatoDe(j);if(e&&e.t<mt){mt=e.t;m=[j,e];}}
   if(m&&mt<.34){const [j,e]=m;if(j.imp){this.e('impedimento',{j:j.id});this.fim('impedimento',{j:j.id});return;}const ini=this.J.some(q=>q.eq===1&&!q.gk&&q.tonto<=0&&this.tocaAntes(q,mt));if(!ini){this.cheg={j:j.id,t:mt,y:e.y,k:e.y>1.42?'cabeca':e.y>.5?'voleio':'pe'};this.dono=j.id;this.est='decide';this.chute=null;this.foco=Math.min(this.focoMax,Math.max(0,this.foco)+this.focoMax*.62);for(const q of this.J)if(q!==j)q.alvoB=null;j.alvoB={alto:e.y>1.35};this.e('chega',{j:j.id,k:this.cheg.k});}}}
  if(this.cheg){const c=this.cheg,j=this.J[c.j];c.t-=dt;const d=H(j.x-b.x,j.z-b.z);const k=c.k;if(this.cmd&&!this.cmd.pre){/* prepara o gesto de primeira */const n=k==='cabeca'?'cabeca':this.cmd.k==='chute'?(k==='voleio'?'voleio':'chute'):'passe';this.cmd.n=n;this.cmd.pre=1;this.gesto(j,this.cmd,Math.max(.06,c.t));if(n==='cabeca')j.ac.salta=clamp(b.y-1.65,0,.6);}
   if(c.t<=0||d<.42&&(k!=='cabeca'||b.y<2.35)){if(this.cmd){const cm=this.cmd;if(j.ac)j.ac.t=Math.max(j.ac.t,j.ac.wu);this.bate(j,cm);}else if(d<1.35&&(b.y<1.55||k!=='cabeca')){j.alvoB=null;this.cheg=null;this.ult=j;this.est='decide';j.ac={n:b.y>.6?'peito':'domina',t:0,dur:.4};this.toques.push({j:j.id,k:'dominio'});this.e('dominio',{j:j.id});}else{this.cheg=null;this.est='bola';this.dono=null;j.alvoB=null;this.ult=j;this.tV=.4;}return;}}
  // defensores
  if(this.tV<.07)return;for(const j of this.J){if(j.eq!==1||j.gk||j.tonto>0||j.jaTocou===this.toques.length)continue;const pulo=j.ac?.n==='salta'?j.y:0;const alt=(j.barreira?1.86:1.92)+pulo+(b.y>1.6&&!j.barreira&&this.tV>.45?.42:0);if(b.y>alt)continue;const alc=(v>17?.32:.46)+clamp((j.at.des-50)/50)*.12+(this.chute?.02:.08);const d=H(j.x-b.x,j.z-b.z);if(d>alc)continue;j.jaTocou=this.toques.length;
    if(this.chute&&v>14){/* bloqueio */this.e('bloqueio',{j:j.id,x:b.x,y:b.y,z:b.z});const nx=(b.x-j.x)/(d||1),a=(this.r()-.5)*1.6;b.vx=(nx*.5+Math.sin(a)*.6)*v*.42;b.vz=Math.cos(a)*v*.26;b.vy=1.5+this.r()*3.5;b.s=0;this.ult=j;this.chute=null;this.bloq=1;this.prev=null;this.solto();return;}
    this.e('corte',{j:j.id,x:b.x,z:b.z});this.ult=j;j.ac={n:b.y>1.5?'cabeca':'domina',t:.1,wu:.1,dur:.5};this.cheg=null;this.dono=null;this.est='bola';if(b.y>1.2||v>15){b.vx=b.vx*.2+(this.r()-.5)*6;b.vz=6+this.r()*6;b.vy=3+this.r()*3;}else{b.vx*=.1;b.vz*=.1;b.vy=0;}this.fim('interceptado',{j:j.id});return;}}
 tocaAntes(q,t){const P=this.previsao();for(const [x,y,z,s] of P){if(s>t)break;if(y<1.9&&H(q.x+q.vx*s-x,q.z+q.vz*s-z)<.5)return true;}return false;}
 contatoDe(j){const P=this.previsao();for(let i=0;i<P.length;i++){const [x,y,z,t]=P[i];if(t>.5)break;if(y>2.4+(j.alt-180)*.01)continue;const d=H(j.x+j.vx*t-x,j.z+j.vz*t-z);if(d<(j.alvoB?.62:.5))return{t,x,y,z};}return null;}
 solto(){/* rebote: corre quem chega antes */this.est='bola';this.dono=null;this.cheg=null;this.passe=null;this.tV=.1;for(const j of this.J){j.alvoB=null;j.imp=false;j.rota=null;}let m=[null,null],mt=[9,9];for(const j of this.J){if(j.gk)continue;const e=this.encontro(j,1.6,j.eq?.12:0);const t=e?e.t:5+H(j.x-this.b.x,j.z-this.b.z)*.1;if(t<mt[j.eq]){mt[j.eq]=t;m[j.eq]=j;}}if(m[0])m[0].alvoB={alto:true};if(m[1])m[1].reac=.08;for(const j of this.J)j.jaTocou=-1;this.e('rebote',{});}
 // ---------- goleiro ----------
 pGol(j){const b=this.b;if(j.voo||this.res)return;if(this.chute&&this.est==='bola'){const P=this.previsao();let q=null;for(const p of P)if(p[2]<=GOL+.6){q=p;break;}if(q&&q[3]>.45){j.tx=clamp(q[0],-GX,GX);j.tz=GOL+.45;j.tv=j.def&&this.t-this.chute.t0<j.def.reac?0:5.6;}else j.tv=0;return;}if(this.parada==='penalti'){j.tx=0;j.tz=GOL+.15;j.tv=1.2;return;}const dx=b.x,dz=b.z-GOL,d=H(dx,dz);let off=clamp((d-5)*.13,.35,3.6);
  if(this.parada){off=.9;}else{const dn=this.J.some(q=>q.eq===1&&!q.gk&&q.z<b.z-.5&&dseg(q.x,q.z,b.x,b.z,0,GOL)[0]<3.4);if(!dn&&d<21&&(this.dono!=null))off=clamp(d*lerp(.26,.42,this.nd),1.2,6.5);if(d>34)off=clamp(d*.12,2,6.5);}
  // cruzamento curto: sai no soco
  const lado=this.parada==='falta'?-Math.sign(this.barreiraX||0)*.75:0;const T=off/d;j.tx=clamp(dx*T,-GX+.4,GX-.4)+lado;j.tz=GOL+Math.max(.25,dz*T);j.tv=4.6;}
 preparaGol(tf,par){const g=this.J.find(j=>j.gk);if(!g)return;const lv=clamp((g.at.gol-42)/54);const c=this.chute;g.def={reac:(par==='penalti'?-.02:(par==='falta'?.13:0)+lerp(.31,.17,lv)*[1.35,1.14,.98,.84][this.df]*(.85+.3*this.r())),lv,ok:false,feito:false,k:this.r(),par};if(par==='penalti'){const lado=Math.sign(c.T.x||.1),forte=clamp((c.V-17)/14);const ler=lerp(.40,.66,lv)+[-.16,-.02,.04,.10][this.df]-forte*.10;g.def.pen=this.r()<ler?lado:this.r()<.22?0:-lado;}}
 tempoAte(z){const P=this.previsao();for(const p of P)if(p[2]<=z)return p[3];return 9;}
 goleiroToca(pz){const g=this.J.find(j=>j.gk),b=this.b;if(!g)return;
  // bola alta ou solta perto dele: sai e segura
  if(!this.chute){const v=vel(b);if(!this.cheg&&g.tonto<=0&&!g.voo&&this.tV>.12&&H(g.x-b.x,g.z-b.z)<1.0&&b.y<2.75&&b.z>GOL){this.e('segura',{j:g.id});g.ac={n:'encaixa',t:0,dur:2,fica:1};this.agarra(g);this.fim('goleiro');return;}
   if(this.passe&&!g.voo&&!g.sai){const e=this.encontro(g,2.6,.10+lerp(.35,.05,this.nd),.95);const m=this.receb!=null?this.J[this.receb]:null;if(e&&H(e.x,e.z-GOL)<9.5&&(!m||e.t<H(m.x-e.x,m.z-e.z)/m.vmax+.25)){g.sai=1;}}if(g.sai){const e=this.encontro(g,2.6,0);if(e){g.tx=e.x;g.tz=e.z;g.tv=7;}else g.sai=0;}return;}
  const d=g.def,c=this.chute;if(!d)return;const t=this.t-c.t0;
  if(!d.feito&&t>=Math.max(0,d.reac)&&(d.par==='penalti'||this.tempoAte(g.z)<.62+.1*d.lv)){d.feito=true;
   // lê a bola com parte do efeito e escolhe o mergulho
   const k=lerp(.45,.92,d.lv);const q={...b,s:b.s*k};let n=0;const zp=Math.min(g.z,b.z-.2);while(q.z>zp&&n<260){integra(q,1/120);n++;}const P={x:q.x,y:Math.max(.12,q.y),t:n/120};d.P=P;if(d.par==='penalti'){P.x=d.pen===0?0:d.pen*(d.pen===Math.sign(c.T.x)?clamp(Math.abs(c.T.x),1.2,3.1)*lerp(.80,1,d.lv):2.5);P.y=d.pen===Math.sign(c.T.x)?lerp(.9,c.T.y,.6+.3*d.lv):.8;}
   if(Math.abs(P.x)>GX+1.6||P.y>GY+1.3){g.ac={n:'olha',t:0,dur:1.2};d.P=null;return;}
   const dx=P.x-g.x,ax=Math.abs(dx);const V=lerp(4.2,6.2,d.lv)*[.84,.94,1.01,1.08][this.df];const alc=x=>.62+V*Math.max(0,x-.09)+(d.par==='penalti'?.42:0);const al=Math.min(lerp(2.45,2.95,d.lv)+(d.par==='penalti'?.12:0),alc(P.t));d.alc=al;d.V=V;
   const dy=Math.max(0,P.y-1.35)*.9+(P.y<.45?.18:0);const nec=H(ax,dy);const ch=Math.min(1,al/Math.max(.01,nec));
   if(ax>.55||P.y>1.9){const br=ax>.95?1.18:.62;const an=Math.max(0,ax*ch-br)*Math.sign(dx);g.ac={n:'mergulho',t:0,dur:1.9,fica:1,lado:Math.sign(dx)||1,px:g.x+dx*ch,py:lerp(1.1,P.y,ch),pz:g.z,T:Math.max(.16,P.t),am:ax,yaw:0};g.voo={x0:g.x,z0:g.z,x1:g.x+an,z1:g.z,t:0,T:Math.max(.2,P.t*1.05)};}
   else g.ac={n:'firme',t:0,dur:1.4,fica:1,px:P.x,py:P.y,pz:g.z,T:Math.max(.12,P.t),yaw:0};}
  // bola cruza o plano do goleiro
  if(pz>=g.z&&b.z<g.z&&!d.ok&&d.P){d.ok=true;const a=g.ac;if(!a)return;const pr=a.n==='firme'?1:clamp((g.voo?.t??1)/(a.T*.92));const hx=lerp(g.voo?.x0??g.x,a.px??g.x,pr*(2-pr)),hy=a.n==='firme'?b.y:lerp(1.1,a.py,pr);const e=H((b.x-hx),(b.y-hy)*.85);const mx=a.n==='firme'?.62:lerp(.34,.50,d.lv)*[.85,1,1.05,1.12][this.df];const corpo=H(b.x-g.x,0)<.42&&b.y<1.7+(a.n==='mergulho'?-.7:0);
   if(e<mx||corpo){const v=vel(b),bom=1-e/mx;if((a.n==='firme'||bom>.62)&&v<lerp(19,27,d.lv)&&this.r()<.8){this.e('segura',{j:g.id,x:b.x,y:b.y});this.agarra(g);this.fim('defesa',{linda:a.n==='mergulho'&&a.am>1.6});}
    else if(bom<.16&&!corpo){this.e('raspa',{j:g.id,x:b.x,y:b.y,z:b.z});b.vx+=Math.sign(b.x-g.x||1)*(1.5+this.r()*2.5);b.vy+=1+this.r()*1.5;b.vz*=.86;b.s=0;this.prev=null;this.ult=g;this.chute.raspa=1;}
    else{this.e('espalma',{j:g.id,x:b.x,y:b.y,z:b.z,v});const sx=Math.sign(b.x-g.x||this.r()-.5);const alto=b.y>1.5&&this.r()<.6;b.vx=sx*(3+this.r()*6);b.vy=alto?4+this.r()*2:1.2+this.r()*2.5;b.vz=alto?-4-this.r()*3:3+this.r()*6;b.s=0;this.ult=g;this.defesas=(this.defesas||0)+1;this.linda=a.am>1.6;this.chute=null;g.def=null;this.prev=null;g.tonto=1.1;this.solto();}}}}
 agarra(g){const b=this.b;b.vx=b.vy=b.vz=0;b.s=0;this.preso=g.id;}
 // ---------- fim ----------
 gol(){const c=this.chute||{j:this.ult?.eq===0?this.ult.id:null};let a=c.j;let as=null;const T=this.toques;for(let i=T.length-2;i>=0;i--)if(T[i].j!==a&&T[i].k==='passe'){as=T[i].j;break;}const golaco=!!c.d&&(c.d>23||c.vol||(Math.abs(c.curva||0)>1.4&&c.d>14)||c.trave&&c.d>16);this.festa(a);this.e('gol',{j:a,as,golaco});this.fim('gol',{autor:a,assist:as,d:c.d||5,cab:c.cab,vol:c.vol,falta:c.falta,prim:c.prim,trave:c.trave,V:c.V,golaco});}
 festa(a){const s=Math.sign(this.b.x||1),h=a!=null?this.J[a]:null;for(const j of this.J){j.alvoB=null;j.rota=null;if(j.gk||j.eq){j.tx=j.x;j.tz=j.z;j.tv=0;continue;}if(j===h){j.tx=s*27;j.tz=GOL+5;j.tv=7;}else{j.tx=s*24+(j.id%3-1)*1.4;j.tz=GOL+7+(j.id%2)*1.6;j.tv=6.2;}}this.J.forEach(j=>{if(!j.gk)j.ac=j.ac?.n==='cai'?j.ac:null;});}
 fim(r,x={}){if(this.res)return;this.res={r,...x,bloq:this.bloq&&!this.receb2?1:0,toques:this.toques.filter(q=>q.k!=='dominio').length,passes:this.toques.filter(q=>q.k==='passe').length,dribles:this.pontosDrible||0,t:this.t};this.cmd=null;this.e('fim',{r});}
}
// ---------- montagem dos lances ----------
export const TIPOS=['meia','ponta','contra','cara','falta','penalti','escanteio','sobra','lancamento'];
function montar(S,tipo){const r=S.r,u=(a,b)=>a+(b-a)*r(),m=r()<.5?-1:1;const A=(x,z,p)=>S.add(0,x*m,z,{...p,rota:p?.rota?.map(q=>({x:q[0]*m,z:q[1]})),vx:(p?.vx||0)*m}),D=(x,z,p)=>S.add(1,x*m,z,{...p,vx:(p?.vx||0)*m}),K=(x=0,z=GOL+1)=>S.add(1,x,z,{gk:1});S.tipo=tipo;S.lado=m;const Z=d=>GOL+d;const hi=S.o.ataque.findIndex(a=>a.heroi),com=S.o.heroiComeca;
 // ordem dos atacantes: 0 é quem começa com a bola; o herói entra na vaga pedida
 const vaga=com?0:1+Math.floor(r()*.999*Math.min(2,Math.max(1,S.o.ataque.length-1)));if(hi>=0&&S.o.ataque.length>1&&hi!==vaga&&!S.o.fixo){const a=S.o.ataque=[...S.o.ataque];[a[hi],a[vaga]]=[a[vaga],a[hi]];}
 S.dono=0;
 if(tipo==='meia'){const x=u(-5,5),z=u(24,31);A(x,Z(z),{vz:-2});A(x+u(5.5,8),Z(z-u(6,10)),{rota:[[u(4,7),Z(u(9,12))]]});A(x-u(5.5,8),Z(z-u(6,10)),{rota:[[-u(4,7),Z(u(8,12))]]});A(u(-3,3),Z(u(14,17)),{});K();D(x+u(-1.5,1.5),Z(z-u(4,5.5)));D(u(6,9),Z(z-u(10,13)));D(-u(6,9),Z(z-u(10,13)));D(u(0,3),Z(u(12,14)));D(-u(1,4),Z(u(13,16)));}
 else if(tipo==='ponta'){const z=u(12,21);A(u(14,19),Z(z),{vz:-3});A(u(0,3),Z(u(13,17)),{rota:[[u(-1,2.5),Z(u(6,8))]]});A(-u(6,10),Z(u(14,18)),{rota:[[-u(3,5),Z(u(6,9))]]});A(u(6,10),Z(u(21,26)),{});K();D(u(11,14),Z(z-u(1.5,3.5)));D(u(1,3),Z(u(9,11)));D(-u(2,5),Z(u(9,12)));D(u(5,8),Z(u(16,19)));}
 else if(tipo==='contra'){const z=u(38,46);A(u(-4,4),Z(z),{vz:-6});A(u(6,8.5),Z(z-u(6,10)),{vz:-7,rota:[[u(5.5,8),Z(u(14,18))]]});A(-u(6,8.5),Z(z-u(4,9)),{vz:-7,rota:[[-u(5,8),Z(u(13,18))]]});K();D(u(2,4.5),Z(z-u(12,15)),{vz:-3});D(-u(2,5),Z(z-u(12,16)),{vz:-3});D(u(-3,3),Z(z+u(2,4)),{vz:-6});if(S.nd>.55)D(u(-2,2),Z(z-u(15,18)),{vz:-3});}
 else if(tipo==='cara'){const x=u(-6,6),z=u(19,25);A(x,Z(z),{vz:-6.5});A(-Math.sign(x||1)*u(4.5,7),Z(z-u(1,4)),{vz:-6,rota:[[-Math.sign(x||1)*u(3,5),Z(u(7,9))]]});K();D(x+u(1.4,2.4)*(r()<.5?-1:1),Z(z+u(1.0,2.4)),{vz:-6});D(-Math.sign(x||1)*u(2.5,5),Z(z-u(5,8)),{vz:-4});}
 else if(tipo==='sobra'){const x=u(-8,8),z=u(14,21);A(x,Z(z),{});A(-u(4,8),Z(u(8,12)),{});A(u(5,9),Z(u(9,14)),{});K();D(x+u(-2,2),Z(z-u(4,6)));D(-u(3,6),Z(u(7,9)));D(u(3,6),Z(u(7,10)));}
 else if(tipo==='lancamento'){const z=u(44,54);A(u(-9,9),Z(z),{vz:-1.5});A(u(4,7),Z(u(28,31)),{rota:[[u(2,5),Z(u(9,12))]]});A(-u(4,8),Z(u(28,31)),{rota:[[-u(3,6),Z(u(10,13))]]});A(u(-3,3),Z(u(37,40)),{});K(0,GOL+4);D(u(-4,4),Z(z-u(6,8)));D(u(1.5,3.5),Z(u(26,27.5)));D(-u(1.5,5),Z(u(26,27.5)));D(u(-2,2),Z(u(33,36)));}
 else if(tipo==='falta'){const o=S.o.onde;let x=o?o.x*m:u(-11,11),d=o?clamp(H(o.x,o.z-GOL),17.5,31):u(18.5,27),z=o?clamp(o.z-GOL,8,30):Math.sqrt(Math.max(60,d*d-x*x));S.parada='falta';S.semImp=false;A(x,Z(z),{});A(u(7,11)*(x>0?-1:1),Z(u(11,14)),{});A(-u(1,4)*(x>0?-1:1),Z(u(11,13)),{});K();const nb=d<21?5:d<25?4:3;const gx=-Math.sign(x||1)*0-x,gz=-z;const pp=Math.sign(x||(r()-.5))*2.1;/* cobre o canto do lado da bola */const ax=pp-x,az=-z,l=H(ax,az),bx=x+ax/l*9.15,bz=z+az/l*9.15,px=-az/l,pz=ax/l;S.barreiraX=pp*m;for(let i=0;i<nb;i++){const k=(i-(nb-1)/2)*.62;const j=D(bx+px*k,Z(bz+pz*k),{});j.barreira=1;}D(u(4,8)*(x>0?-1:1),Z(u(10,12)));D(-u(0,3)*(x>0?-1:1),Z(u(9.5,11)));}
 else if(tipo==='penalti'){S.parada='penalti';A(0,Z(11),{});K(0,GOL+.1);A(u(5,8),Z(18),{});D(u(1,4),Z(18.2));D(-u(2,6),Z(18.3));A(-u(7,9),Z(18.4),{});}
 else if(tipo==='escanteio'){S.parada='escanteio';S.semImp=true;A(33.4,Z(.4),{});A(u(1,4),Z(u(10,13)),{rota:[[u(1.5,3.5),Z(u(5,6.5))]]});A(-u(1,4),Z(u(11,14)),{rota:[[-u(1,3),Z(u(6,8.5))]]});A(u(5,8),Z(u(10,13)),{rota:[[u(3.4,5),Z(u(5,6.5))]]});A(u(4,10),Z(u(19,22)),{});K();D(u(1,3),Z(u(5,7)));D(-u(0,3),Z(u(6,9)));D(u(3.5,6),Z(u(5.5,8)));D(-u(3,6),Z(u(8,10)));if(S.nd>.4)D(u(0,2),Z(u(9,11)));}
 const p=S.J[0];S.dono=0;S.b.x=p.x;S.b.z=p.z;
 if(S.parada){const b=S.b,g={x:0,z:GOL},dx=(tipo==='escanteio'?0:g.x)-b.x,dz=(tipo==='escanteio'?GOL+8:g.z)-b.z,l=H(dx,dz);b.y=R;const pe=p.ref?.pe==='E'?-1:1;const rec=tipo==='penalti'?3.0:2.7;p.x=b.x-dx/l*rec-(-dz/l)*1.1*pe;p.z=b.z-dz/l*rec-(dx/l)*1.1*pe;p.tx=p.x;p.tz=p.z;for(const j of S.J)if(j.id){j.tx=j.x;j.tz=j.z;if(tipo!=='escanteio')j.rota=null;else j.rotaD=j.rota,j.rota=null;}}
 if(tipo==='sobra'){/* a bola vem viva da zaga */S.dono=null;S.est='bola';const b=S.b,m2=r()<.5?-1:1;b.x=p.x+m2*u(5,8);b.z=p.z-u(7,10);b.y=u(.8,2);const alto=r()<.6,tf=u(.75,1.0),v=mirar(b,{x:p.x+u(-.4,.4),y:alto?u(.6,1.05):R,z:p.z},tf,0,false);b.vx=v.x;b.vy=v.y;b.vz=v.z;p.alvoB={alto:false};S.tV=0;S.ult={eq:1,id:-1};S.solta=true;for(const j of S.J)if(j.eq)j.reac=.35;}
}
// cobrança: na batida do escanteio os companheiros atacam a bola; na falta a barreira pula
export function liberaParada(S){for(const j of S.J){if(j.rotaD){j.rota=j.rotaD;j.rotaD=null;}}}
