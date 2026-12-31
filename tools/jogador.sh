#!/bin/bash
# refaz os jogadores: corpo -> roupa no Blender -> malha com níveis de detalhe -> dobras e sombras assadas -> texturas
# precisa de: pip install bpy numpy scipy opencv-python-headless pillow
set -e; cd "$(dirname "$0")"; export RAW="${RAW:-${TRAB:-../trabalho}/out/jogador_raw}"; export OUT="$RAW"
[ -n "$PULA_PANO" ] || { EXPORTA=1 python3 build_jogador.py; python3 blender_roupa.py | grep '^\['; }
python3 build_jogador.py; python3 build_texturas.py; node lod.mjs; python3 blender_assa.py | grep -v '^Info'; python3 build_uniforme.py; python3 limpa_dobras.py; python3 build_cabelo.py; python3 build_mechas.py; python3 blender_pele.py | grep pele_ao
