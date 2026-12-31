// Desafios: lances prontos com regras. alvo(R,S,E) recebe o resultado e devolve true
const g=R=>R.r==='gol';
export const DESAFIOS=[
 {n:'Primeiro toque',d:'Marque pelo meio',t:'meia',at:66,f:.25,ok:(R)=>g(R),e:['Marque',g,'Em até 4 passes',R=>g(R)&&R.passes<=4,'Com um único passe',R=>g(R)&&R.passes<=1]},
 {n:'Frente a frente',d:'Só o goleiro pela frente',t:'cara',at:68,f:.3,e:['Marque',g,'Drible 1 marcador',R=>g(R)&&R.dribles>=1,'Sem passar a bola',R=>g(R)&&R.passes===0]},
 {n:'Onze metros',d:'Pênalti, sem rebote',t:'penalti',at:70,f:.35,e:['Marque',g,'Direto, sem rebote',R=>g(R)&&R.passes===0&&!R.reb,'Bata acima de 95 km/h',R=>g(R)&&R.V*3.6>=95]},
 {n:'Pela ponta',d:'Cruze ou corte para dentro',t:'ponta',at:70,f:.35,e:['Marque',g,'De primeira ou de cabeça',R=>g(R)&&(R.prim||R.cab||R.vol),'De cabeça',R=>g(R)&&R.cab]},
 {n:'Três contra dois',d:'Contra-ataque veloz',t:'contra',at:72,f:.4,e:['Marque',g,'Em até 2 passes',R=>g(R)&&R.passes<=2,'Em menos de 9 segundos',R=>g(R)&&R.t<9]},
 {n:'Bola parada',d:'Falta a pouco mais de 20 metros',t:'falta',at:76,f:.4,e:['Marque',g,'Direto da falta',R=>g(R)&&R.falta==='falta','Com efeito',R=>g(R)&&R.falta==='falta'&&Math.abs(R.curva||0)>.8]},
 {n:'Sobra viva',d:'A bola vem quicando',t:'sobra',at:74,f:.45,e:['Marque',g,'De primeira',R=>g(R)&&(R.prim||R.vol),'De voleio',R=>g(R)&&R.vol]},
 {n:'Na área',d:'Escanteio com a área cheia',t:'escanteio',at:75,f:.45,e:['Marque',g,'De cabeça',R=>g(R)&&R.cab,'Com um só cruzamento',R=>g(R)&&R.passes<=1]},
 {n:'Lançamento',d:'Da defesa até o gol',t:'lancamento',at:76,f:.5,e:['Marque',g,'Em até 3 passes',R=>g(R)&&R.passes<=3,'Em até 2 passes',R=>g(R)&&R.passes<=2]},
 {n:'De fora',d:'Gol de longe vale mais',t:'meia',at:80,f:.5,e:['Marque',g,'De fora da área',R=>g(R)&&R.d>17.5,'A mais de 23 metros',R=>g(R)&&R.d>23]},
 {n:'Muralha',d:'Defesa de elite pelo meio',t:'meia',at:80,f:.8,e:['Marque',g,'Drible 1 marcador',R=>g(R)&&R.dribles>=1,'Em até 3 passes',R=>g(R)&&R.passes<=3]},
 {n:'Noite de gala',d:'Contra-ataque diante dos melhores',t:'contra',at:84,f:.9,e:['Marque',g,'De primeira',R=>g(R)&&(R.prim||R.vol||R.cab),'De fora da área',R=>g(R)&&R.d>17.5]},
 {n:'Canto fechado',d:'Falta contra goleiro de seleção',t:'falta',at:86,f:.95,e:['Marque',g,'Direto da falta',R=>g(R)&&R.falta==='falta','Na trave e dentro',R=>g(R)&&R.trave]},
 {n:'Último homem',d:'Cara a cara, zagueiro colado',t:'cara',at:84,f:1,e:['Marque',g,'Passe por 2 marcadores',R=>g(R)&&R.dribles>=2,'A mais de 100 km/h',R=>g(R)&&R.V*3.6>=100]},
 {n:'Obra completa',d:'Saída longa contra a melhor defesa',t:'lancamento',at:88,f:1,e:['Marque',g,'Em até 3 passes',R=>g(R)&&R.passes<=3,'De primeira',R=>g(R)&&(R.prim||R.vol||R.cab)]}];
