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
- `jogador/cabelo.js` faz a base rente ao couro (função de comprimento em `CORTES`) e `jogador/mechas.js` planta as mechas por cima (`PENTEADOS`). Corte novo precisa dos dois.
- `jogador/anim.js` escolhe a passada pela velocidade e avança a fase pela distância percorrida, para o pé não patinar. Os gestos trazem `tc` (instante do contato) e `pe` (onde a bola está nele); `lance/cena.js` ancora o corpo na bola com esses dados.
- `dados/comps.js` guarda cor e taça de cada competição (`tema`, `taca`). Competição nova sem entrada ali reprova em `npm test`.
- `ui/trilha.js` desenha a temporada a partir de `K.agenda(C,W,j)`. Os resultados ficam em `C.T.tl`, que pode não existir em salvamento antigo.
- No navegador, `window.__app` expõe o aplicativo e `__telas.treina(__app,'falta',7,'noite')` abre um lance direto.

## Modelos 3D

`tools/jogador.sh` refaz tudo (cerca de 4 minutos): corpo, roupa costurada e simulada no Blender (`blender_roupa.py`), níveis de detalhe, dobras e sombras assadas no Cycles (`blender_assa.py`, `blender_pele.py`). `PULA_PANO=1` reaproveita a última simulação. `limpa_dobras.py` tira as manchas do mapa de dobras e roda depois de `build_uniforme.py`. Os dados do MakeHuman ficam fora do repositório; veja os caminhos no topo de `build_jogador.py`.

## Movimentos

`tools/build_movimentos.py` gera `assets/movimentos.bin`. As passadas vêm do Mesh2Motion: `glb_abre.mjs` descomprime os GLB, `gltf_mov.py` lê. Chutes, passes, voleio, cabeceio, domínio e goleiro são escritos pose a pose em `movimentos_poses.py`, com o pé de apoio preso no chão por `pose.py`. Rode com `RAW=<jogador_raw> M2M=<pasta dos JSON> python3 tools/build_movimentos.py`. No foco o tempo corre a 7,5%, então toda pose é vista quase parada: confira quadro a quadro.

## Balanceamento de referência

Robô de dedo por lance: perto de 50% de gol no Fácil, 37% no Normal, 32% no Difícil, 27% no Lenda. Partida inteira no Normal: vence entre 55% e 75%. Overall: começa perto de 50, chega a 85 ou mais entre 28 e 32 e cai depois dos 31. A câmera em pé precisa mostrar mais de 70% dos companheiros; no cara a cara ela chega perto de propósito. Mexeu em `sim.js`, `gesto.js` ou `camera.js`? Rode `npm test`.

## Pendências conhecidas

- Medir quadros por segundo e a sensação do traço em aparelhos reais.
- Ouvir a mistura de sons e a narração em aparelho real.
- Goleiro controlado pelo jogador na disputa de pênaltis e lances defensivos.
- Completar elencos dos clubes listados em CREDITOS.md.
