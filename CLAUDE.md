# Score Master: guia para continuar

Responda em português do Brasil. Leia o README e rode `npm test` antes da primeira alteração e depois da última.

## Regras do projeto

- **Nomes reais, arte própria.** Clubes e jogadores usam nomes e cores reais. Escudos, rostos, placas e bola são desenhos do jogo. Não copie escudo oficial, patrocínio, foto ou rosto.
- **Celular primeiro.** Retrato 400×860 é a referência; confira também deitado (860×400).
- **Não quebre o salvamento** `scoremaster.v1`. O objeto `C` é o próprio salvamento; campo novo precisa de valor padrão.
- **`jogo.js` e `sw.js` são gerados.** Edite `src/` e rode `npm run build` antes do commit.

## Como as partes conversam

- `lance/sim.js` e `lance/fisica.js` não conhecem three.js nem DOM. Rodam com semente e servem ao jogo e ao Node. O ataque vai sempre para z = -52,5.
- `lance/camera.js` é matemática pura: enquadra e projeta. `lance/gesto.js` lê o traço em coordenadas de tela e devolve intenção. O robô de teste usa os dois.
- O motor publica acontecimentos em `S.ev`. `lance/jogo.js` lê e transforma em som, texto e câmera. `lance/cena.js` liga a simulação aos jogadores 3D e ao replay.
- `testes/dedo.mjs` é o robô de dedo: só usa o que aparece na tela, com atraso e tremor. Não valide jogabilidade com robô que leia o estado interno.
- `carreira/mundo.js` refaz o mundo inteiro a partir da semente e do ano; por isso o salvamento é leve. Mudar sorteios ali altera carreiras salvas.
- `jogador/cabelo.js` desenha cabelo e barba em camadas; corte novo é uma função de comprimento em `CORTES`.
- No navegador, `window.__app` expõe o aplicativo e `__telas.treina(__app,'falta',7,'noite')` abre um lance direto.

## Modelos 3D

`tools/jogador.sh` refaz tudo (cerca de 4 minutos): corpo, roupa costurada e simulada no Blender (`blender_roupa.py`), níveis de detalhe, dobras e sombras assadas no Cycles (`blender_assa.py`, `blender_pele.py`). `PULA_PANO=1` reaproveita a última simulação. As capturas de movimento trazem a clavícula erguida: `ombros()` em `build_movimentos.py` corrige isso, e sem ela todos parecem usar ombreira. Os dados do MakeHuman ficam fora do repositório; veja os caminhos no topo de `build_jogador.py`.

## Balanceamento de referência

Robô de dedo por lance: perto de 50% de gol no Fácil, 37% no Normal, 32% no Difícil, 27% no Lenda. Partida inteira no Normal: vence entre 55% e 75%. Overall: começa perto de 50, chega a 85 ou mais entre 28 e 32 e cai depois dos 31. Mexeu em `sim.js`, `gesto.js` ou `camera.js`? Rode `npm test`.

## Pendências conhecidas

- Medir quadros por segundo e a sensação do traço em aparelhos reais.
- Ouvir a mistura de sons e a narração em aparelho real.
- Goleiro controlado pelo jogador na disputa de pênaltis e lances defensivos.
- Completar elencos dos clubes listados em CREDITOS.md.
