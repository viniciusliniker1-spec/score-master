# Score Master

Futebol em 3D para celular, feito como aplicativo web (PWA). Você decide os lances que mudam a partida: traça o passe e o chute com o dedo, com a jogada viva em câmera lenta, e constrói uma carreira dos 16 aos 40 anos.

**Jogar:** https://viniciusliniker1-spec.github.io/score-master/

No Android, abra no Chrome e toque em "Instalar aplicativo". No iPhone, abra no Safari, toque em Compartilhar e em "Adicionar à Tela de Início". Depois da primeira abertura funciona sem internet.

## Como se joga

| Gesto | O que faz |
| --- | --- |
| Traço da bola até o gol | Chute no ponto em que o traço termina |
| Traço da bola até um companheiro | Passe para ele |
| Traço até um espaço vazio | Passe em profundidade |
| Traço curto | Drible ou condução |
| Traço curvo | Efeito na bola |
| Traço rápido | Mais força e menos precisão |
| Toque num companheiro | Ele corre para o espaço |
| Traço antes de a bola chegar | Finalização ou passe de primeira, de voleio ou de cabeça |

A barra embaixo é o foco: enquanto ela dura, o tempo corre devagar. Os botões **Auto**, **Rasteira** e **Alta** escolhem a altura do passe. A seta com número volta o lance.

## O que tem

- **Carreira de 24 temporadas:** liga com tabela completa, copa nacional, Libertadores ou Liga dos Campeões, seleção, Copa do Mundo e torneios continentais. Propostas, contratos, evolução de 9 atributos, energia, confiança do técnico, equipe pessoal, prêmios e legado para a geração seguinte.
- **Trilha da temporada:** cada jogo do ano é um ponto do caminho, com a cor e a taça da competição, o resultado e as estrelas dos lances que você jogou. A competição e a fase aparecem também antes do jogo, no placar, nas placas do estádio e na tela de título.
- **268 clubes de 11 ligas e mais de 6 mil jogadores reais**, com o retrato de meados de 2026 e as transferências conhecidas até dezembro. O mundo envelhece: craques se aposentam e surgem novos.
- **9 tipos de lance:** criação, ponta, contra-ataque, cara a cara, falta, pênalti, escanteio, sobra e saída longa. A defesa, o goleiro e os companheiros reagem ao que você faz; nada é roteirizado.
- **Amistoso, 15 desafios com estrelas e treino livre.**
- Quatro dificuldades, em pé ou deitado, três níveis de imagem com ajuste automático.

## Desenvolver

```bash
npm install
npm run build   # gera jogo.js e sw.js
npm test        # física, gestos, robô de dedo, carreira e arquivos
npm start       # http://localhost:8000
```

`jogo.js` e `sw.js` são gerados: edite `src/`. Os modelos 3D são refeitos por `tools/jogador.sh`, que usa o Blender como módulo Python (`pip install bpy`) para costurar e vestir o uniforme com simulação de tecido.

Escudos, rostos e placas de publicidade são desenhos próprios. O jogo não tem vínculo com clubes, ligas ou atletas. Fontes e licenças em [CREDITOS.md](CREDITOS.md).
