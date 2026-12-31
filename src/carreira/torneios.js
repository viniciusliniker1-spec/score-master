// Tabelas, chaves e grupos. Funções puras.
import {rng} from '../util.js';import {placarRapido} from './mundo.js';
export function rodadas(L,turnos=1){const t=[...L];if(t.length%2)t.push(null);const n=t.length,R=[];for(let r=0;r<n-1;r++){const J=[];for(let i=0;i<n/2;i++){const a=t[i],b=t[n-1-i];if(a&&b)J.push((r+i)%2?[a,b]:[b,a]);}R.push(J);t.splice(1,0,t.pop());}return turnos>1?[...R,...R.map(J=>J.map(([a,b])=>[b,a]))]:R;}
export const linha0=()=>[0,0,0,0,0,0,0];// p j v e d gp gc
export function conta(T,a,b,ga,gb){const A=T[a]??=linha0(),B=T[b]??=linha0();A[1]++;B[1]++;A[5]+=ga;A[6]+=gb;B[5]+=gb;B[6]+=ga;if(ga>gb){A[0]+=3;A[2]++;B[4]++;}else if(ga<gb){B[0]+=3;B[2]++;A[4]++;}else{A[0]++;B[0]++;A[3]++;B[3]++;}}
export const ordem=T=>Object.keys(T).sort((x,y)=>{const a=T[x],b=T[y];return b[0]-a[0]||b[2]-a[2]||(b[5]-b[6])-(a[5]-a[6])||b[5]-a[5]||(x<y?-1:1);});
export function penaltis(fa,fb,r){let a=0,b=0;const q=(fa-fb)*.004;for(let i=0;i<5;i++){if(r()<.75+q)a++;if(r()<.75-q)b++;}while(a===b){if(r()<.74+q)a++;if(r()<.74-q)b++;}return[a,b];}
export function duelo(a,b,F,r,neutro=true){const [x,y]=placarRapido(F(a),F(b),!neutro,r);if(x!==y)return{v:x>y?a:b,g:[x,y]};const p=penaltis(F(a),F(b),r);return{v:p[0]>p[1]?a:b,g:[x,y],p};}
export function embaralha(L,r){const a=[...L];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
// grupos com cabeças de chave: potes por força
export function sorteiaGrupos(L,n,F,r){const o=[...L].sort((a,b)=>F(b)-F(a)),G=Array.from({length:n},()=>[]);for(let p=0;p<o.length/n;p++)embaralha(o.slice(p*n,p*n+n),r).forEach((t,i)=>G[i].push(t));return G;}
export const ORDEM_G=[[[0,3],[1,2]],[[0,2],[3,1]],[[1,0],[2,3]]];
export function classifica(tabs,vagas){const O=tabs.map(ordem),q=[...O.map(o=>o[0]),...O.map(o=>o[1])];const t=O.map((o,i)=>[o[2],tabs[i][o[2]]]).sort((a,b)=>b[1][0]-a[1][0]||(b[1][5]-b[1][6])-(a[1][5]-a[1][6])||b[1][5]-a[1][5]);for(const x of t){if(q.length>=vagas)break;q.push(x[0]);}return q.slice(0,vagas);}
export function chaveia(L,F){const o=[...L];const n=o.length,c=[];for(let i=0;i<n/2;i++)c.push([o[i],o[n-1-i]]);return c;}
export const NOME_FASE=n=>({32:'16 avos de final',16:'Oitavas de final',8:'Quartas de final',4:'Semifinal',2:'Final'}[n]||'Primeira fase');
