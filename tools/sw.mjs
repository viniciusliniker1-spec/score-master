// Gera sw.js com a lista de arquivos e uma versão derivada do conteúdo
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const L=['index.html','estilo.css','jogo.js','manifest.webmanifest'];const anda=d=>{for(const f of fs.readdirSync(d).sort()){const p=path.posix.join(d,f);fs.statSync(p).isDirectory()?anda(p):L.push(p);}};anda('assets');const lista=L.filter(f=>!f.endsWith('cells.json'));const h=crypto.createHash('sha1');for(const f of lista)h.update(f).update(fs.readFileSync(f));const v=h.digest('hex').slice(0,10);
fs.writeFileSync('sw.js',`// Gerado por tools/sw.mjs. Guarda o jogo inteiro para funcionar offline.
const V='score-${v}',L=${JSON.stringify(['./',...lista])};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{for(const u of L)await c.add(new Request(u,{cache:'reload'}));if(!self.registration.active)await self.skipWaiting();})));
self.addEventListener('message',e=>{if(e.data==='ativar')self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('score-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(V).then(async c=>{const r=await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true});return r||fetch(e.request);}));});
`);console.log(v,lista.length,'arquivos',(lista.reduce((s,f)=>s+fs.statSync(f).size,0)/1e6).toFixed(1)+' MB');
