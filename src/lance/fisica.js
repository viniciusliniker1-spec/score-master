// Bola: gravidade, arrasto, efeito, quique, rolamento, trave e rede. Sem DOM e sem three.js.
export const GOL=-52.5,GX=3.66,GY=2.44,R=.11;const G=9.81,KD=.0105,KM=.0053,AT=1.25;
export const nova=(x=0,z=0)=>({x,y:R,z,vx:0,vy:0,vz:0,s:0,wx:0,wy:0,wz:0,rede:0});
export const vel=b=>Math.hypot(b.vx,b.vy,b.vz);
// integra um passo curto; livre=true ignora o chão (usado pela mira)
export function integra(b,dt,livre){const v=vel(b),no=!livre&&b.y<=R+.004&&Math.abs(b.vy)<.5;let ax=-KD*v*b.vx,ay=-KD*v*b.vy-G,az=-KD*v*b.vz;const m=KM*b.s;ax+=m*b.vz;az-=m*b.vx;
 if(no){ay=0;b.y=R;b.vy=0;const h=Math.hypot(b.vx,b.vz);if(h>.02){const f=Math.min(AT+(h<4?.5:0),h/dt);ax-=b.vx/h*f;az-=b.vz/h*f;}b.s*=1-.5*dt;}
 b.vx+=ax*dt;b.vy+=ay*dt;b.vz+=az*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.s*=1-.12*dt;
 if(!livre&&b.y<R&&b.vy<0){b.y=R;const i=-b.vy;b.vy=i>1.1?i*.56:0;if(i>1.1){b.vx*=.84;b.vz*=.84;b.s*=.6;}return i>1.4?i:0;}return 0;}
// velocidade inicial para chegar em T no tempo tf com efeito lateral s
export function mirar(p,T,tf,s,chao){const v={x:(T.x-p.x)/tf,z:(T.z-p.z)/tf,y:chao?0:(T.y-p.y)/tf+.5*G*tf},n=Math.max(12,Math.ceil(tf*60)),dt=tf/n;
 for(let k=0;k<8;k++){const b={x:p.x,y:chao?R:p.y,z:p.z,vx:v.x,vy:v.y,vz:v.z,s};for(let i=0;i<n;i++)integra(b,dt,!chao);const ex=T.x-b.x,ey=T.y-b.y,ez=T.z-b.z;v.x+=ex/tf;v.z+=ez/tf;if(!chao)v.y+=ey/tf;if(Math.abs(ex)+Math.abs(ey)*(chao?0:1)+Math.abs(ez)<.02)break;}return v;}
// sagita c (m, positiva = abre para a direita de quem chuta) -> efeito
export const efeito=(c,tf,V)=>8*c/(tf*tf*KM*V);
// colisões com trave e rede. devolve 'trave' | 'gol' | 'rede' | null
export function meta(b,pz){let ev=null;const z=b.z-GOL;if(!b.rede&&z<1&&z>-3){
  const e=.62,col=(dx,dy,dz,min)=>{const d=Math.hypot(dx,dy,dz);if(d>min||d<1e-6)return false;const nx=dx/d,ny=dy/d,nz=dz/d,vn=b.vx*nx+b.vy*ny+b.vz*nz;if(vn>=0)return false;b.vx-=(1+e)*vn*nx;b.vy-=(1+e)*vn*ny;b.vz-=(1+e)*vn*nz;b.x+=nx*(min-d);b.y+=ny*(min-d);b.z+=nz*(min-d);b.s*=.4;return -vn>1.2;};
  for(const sx of[-1,1])if(b.y<GY+.12&&col(b.x-sx*(GX+.06),0,z,R+.06))ev='trave';if(Math.abs(b.x)<GX+.1&&col(0,b.y-(GY+.06),z,R+.06))ev='trave';
  if(b.z<GOL-R&&pz>=GOL-R){if(Math.abs(b.x)<GX&&b.y<GY){b.rede=1;return'gol';}b.rede=-1;}}
 if(b.rede===1){const fundo=GOL-(2-Math.min(1,b.y/GY)*1)+R+.02;if(b.z<fundo){b.z=fundo;if(!b.bt){b.bt=1;ev='rede';}b.vz*=-.10;b.vx*=.35;b.vy*=.4;}if(Math.abs(b.x)>GX-R){b.x=Math.sign(b.x)*(GX-R);if(!b.bt){b.bt=1;ev='rede';}b.vx*=-.12;b.vz*=.5;}if(b.y>GY-R&&b.vy>0){b.vy*=-.15;b.y=GY-R;}if(b.z>GOL-.3&&b.vz>0)b.vz*=-.2;}
 else if(b.rede===-1&&b.z<GOL-.2&&b.z>GOL-2.1&&Math.abs(b.x)<GX+.25&&b.y<GY+.1){/* rede por fora */if(!b.bt){b.bt=1;ev='rede';b.vx*=.15;b.vz*=.15;b.vy*=.3;}}
 return ev;}
