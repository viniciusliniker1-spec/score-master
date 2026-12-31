"""Score Master: gera a malha, os morfos e o esqueleto dos jogadores com uniforme de futebol.

Entrada: malha base, alvos de morfo, cabelos e calçados do MakeHuman (CC0).
Saída:   work/out/jogador_raw/*.bin + manifest.json (depois tools/lod.mjs compacta).
Uso:     python3 tools/build_jogador.py
"""
import sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mh import *
import numpy as np
from collections import defaultdict

OUT = os.environ.get('OUT', TRAB + 'out/jogador_raw'); os.makedirs(OUT, exist_ok=True)
rng = np.random.RandomState(7)

# ---------------------------------------------------------------- referências
REF = {'m': macro('male', {'young': 1}, {'caucasian': .5, 'african': .5}, muscle=.35, prop=0)}

# ---------------------------------------------------------------- ilhas de UV
bfi = [i for i, g in enumerate(BG) if g == 'body']
par = list(range(len(BT)))
def fd(a):
    while par[a] != a: par[a] = par[par[a]]; a = par[a]
    return a
for i in bfi:
    r = fd(BFT[i][0])
    for t in BFT[i][1:]: par[fd(t)] = r
isl = defaultdict(list)
for i in bfi: isl[fd(BFT[i][0])].append(i)
isl = sorted(isl.values(), key=lambda x: -len(x))
TORSO, HEAD = isl[0], isl[1]
HANDS = [f for f in isl if len(f) == 1598]; HANDS = HANDS[0] + HANDS[1]
FEET = [f for f in isl if len(f) == 1072]; FEET = FEET[0] + FEET[1]

# ---------------------------------------------------------------- esqueleto
BONES = [  # nome, pai, junta
 ('quadril', None, 'pelvis'), ('lombar', 'quadril', 'spine-4'), ('torax', 'lombar', 'spine-3'), ('peito', 'torax', 'spine-2'),
 ('pescoco', 'peito', 'neck'), ('cabeca', 'pescoco', 'head'),
 ('cabelo1', 'cabeca', '@cab1'), ('cabelo2', 'cabelo1', '@cab2')]
for s, S in (('l', 'E'), ('r', 'D')):   # l do MakeHuman = esquerda do atleta (+x)
    BONES += [('clav' + S, 'peito', s + '-clavicle'), ('braco' + S, 'clav' + S, s + '-shoulder'), ('antebraco' + S, 'braco' + S, s + '-elbow'),
      ('mao' + S, 'antebraco' + S, s + '-hand'), ('dedosA' + S, 'mao' + S, '@fa' + s), ('dedosB' + S, 'dedosA' + S, '@fb' + s), ('polegar' + S, 'mao' + S, s + '-finger-1-2'),
      ('coxa' + S, 'quadril', s + '-upper-leg'), ('canela' + S, 'coxa' + S, s + '-knee'), ('pe' + S, 'canela' + S, s + '-ankle'), ('ponta' + S, 'pe' + S, '@pt' + s)]
BI = {b[0]: i for i, b in enumerate(BONES)}
def jverts(n):
    """conjunto de vértices cuja média dá a junta (linear nos morfos)"""
    if n == '@cab1': return None
    if n.startswith('@fa'): s = n[3]; return JG[f'{s}-finger-2-1'] + JG[f'{s}-finger-3-1'] + JG[f'{s}-finger-4-1'] + JG[f'{s}-finger-5-1']
    if n.startswith('@fb'): s = n[3]; return JG[f'{s}-finger-2-2'] + JG[f'{s}-finger-3-2'] + JG[f'{s}-finger-4-2'] + JG[f'{s}-finger-5-2']
    if n.startswith('@pt'): s = n[3]; return JG[f'{s}-toe-2-1'] + JG[f'{s}-toe-3-1'] + JG[f'{s}-toe-4-1']
    return JG[n]
NECKBACK = [i for i in {v for f in HEAD for v in BF[f]} if abs(REF['m'][i, 0]) < .12 and REF['m'][i, 2] < .1 and 7.3 < REF['m'][i, 1] < 8.0]
def jointmat(P):
    o = []
    for b in BONES:
        if b[2] == '@cab1': o.append(P[NECKBACK].mean(0))
        elif b[2] == '@cab2': o.append(P[NECKBACK].mean(0) + np.array([0, -1.1, -.25]))
        else: o.append(P[jverts(b[2])].mean(0))
    return np.array(o)

MAP = {'root': 'quadril', 'pelvis.L': 'quadril', 'pelvis.R': 'quadril', 'spine05': 'lombar', 'spine04': 'lombar', 'spine03': 'torax', 'spine02': 'peito', 'spine01': 'peito',
       'breast.L': 'peito', 'breast.R': 'peito', 'neck01': 'pescoco', 'neck02': 'pescoco', 'neck03': 'pescoco'}
for s, S in (('L', 'E'), ('R', 'D')):
    MAP.update({f'clavicle.{s}': 'clav' + S, f'shoulder01.{s}': 'clav' + S, f'upperarm01.{s}': 'braco' + S, f'upperarm02.{s}': 'braco' + S, f'lowerarm01.{s}': 'antebraco' + S,
      f'lowerarm02.{s}': 'antebraco' + S, f'wrist.{s}': 'mao' + S, f'upperleg01.{s}': 'coxa' + S, f'upperleg02.{s}': 'coxa' + S, f'lowerleg01.{s}': 'canela' + S, f'lowerleg02.{s}': 'canela' + S, f'foot.{s}': 'pe' + S})
    for k in '1234': MAP[f'metacarpal{k}.{s}'] = 'mao' + S
    MAP[f'finger1-1.{s}'] = 'mao' + S; MAP[f'finger1-2.{s}'] = 'polegar' + S; MAP[f'finger1-3.{s}'] = 'polegar' + S
    for k in '2345':
        MAP[f'finger{k}-1.{s}'] = 'dedosA' + S; MAP[f'finger{k}-2.{s}'] = 'dedosB' + S; MAP[f'finger{k}-3.{s}'] = 'dedosB' + S
    for t in '12345':
        for k in '123': MAP[f'toe{t}-{k}.{s}'] = 'ponta' + S
W = np.zeros((NV, len(BONES)))
RW = json.load(open(R + 'rigs/default_weights.mhw'))['weights']
for b, l in RW.items():
    t = BI[MAP.get(b, 'cabeca')]
    for v, w in l: W[int(v), t] += w
# antebraço: metade distal acompanha um pouco a mão (torção)
nz = W.sum(1); W[nz > 0] /= nz[nz > 0, None]
def hinge(P):  # helpers sem peso: copia do corpo mais próximo
    from scipy.spatial import cKDTree
    t = cKDTree(P[:13380]); z = np.where(W.sum(1) == 0)[0]
    _, k = t.query(P[z]); W[z] = W[k]
hinge(REF['m'])

# ---------------------------------------------------------------- morfos
AGES = ('child', 'young', 'old'); G2 = {'m': 'male', 'f': 'female'}
morphs = []   # (nome, delta NVx3)
def dif(n, a, b): morphs.append((n, a - b))
for g in 'm':
    for a in AGES:
        base = macro(G2[g], {a: 1}, {}, prop=0)
        if g == 'f' and a != 'child': base = base + target(f'breast/female-{a}-averagemuscle-averageweight-mincup-averagefirmness')
        morphs.append((f'{g}.{a}', base - BV))
        for r in ('african', 'asian', 'caucasian'): morphs.append((f'{g}.{a}.{r}', target(f'macrodetails/{r}-{G2[g]}-{a}')))
        if a == 'old': continue
        for nm, kw in (('gordo', dict(weight=1)), ('magro', dict(weight=-1)), ('alto', dict(height=1)), ('baixo', dict(height=-1))) + ((('forte', dict(muscle=1)), ('fraco', dict(muscle=-1))) if a == 'young' else ()):
            dif(f'{g}.{a}.{nm}', macro(G2[g], {a: 1}, {}, prop=0, **kw), macro(G2[g], {a: 1}, {}, prop=0))
def bi(n, dec, inc, sides=False):
    def t(x):
        if sides: return target(x.replace('/', '/l-', 1)) + target(x.replace('/', '/r-', 1))
        return target(x)
    if dec: morphs.append((n + '-', t(dec)))
    if inc: morphs.append((n + '+', t(inc)))
for n, p, a, b, s in [
  ('cab.larg', 'head/head-scale-horiz', '-decr', '-incr', 0), ('cab.alt', 'head/head-scale-vert', '-decr', '-incr', 0), ('cab.gordura', 'head/head-fat', '-decr', '-incr', 0),
  ('nariz.larg', 'nose/nose-scale-horiz', '-decr', '-incr', 0), ('nariz.comp', 'nose/nose-scale-vert', '-decr', '-incr', 0), ('nariz.prof', 'nose/nose-scale-depth', '-decr', '-incr', 0),
  ('nariz.curva', 'nose/nose-curve', '-concave', '-convex', 0), ('nariz.ponta', 'nose/nose-point', '-down', '-up', 0), ('nariz.narina', 'nose/nose-nostrils-width', '-decr', '-incr', 0), ('nariz.pontalarg', 'nose/nose-point-width', '-decr', '-incr', 0),
  ('boca.larg', 'mouth/mouth-scale-horiz', '-decr', '-incr', 0), ('boca.sup', 'mouth/mouth-upperlip-volume', '-decr', '-incr', 0), ('boca.inf', 'mouth/mouth-lowerlip-volume', '-decr', '-incr', 0), ('boca.alt', 'mouth/mouth-trans', '-down', '-up', 0), ('boca.canto', 'mouth/mouth-angles', '-down', '-up', 0),
  ('queixo.larg', 'chin/chin-width', '-decr', '-incr', 0), ('queixo.alt', 'chin/chin-height', '-decr', '-incr', 0), ('queixo.prom', 'chin/chin-prominent', '-decr', '-incr', 0), ('queixo.osso', 'chin/chin-bones', '-decr', '-incr', 0), ('queixo.mand', 'chin/chin-jaw-drop', '-decr', '-incr', 0),
  ('macas', 'cheek/cheek-bones', '-decr', '-incr', 1), ('bochecha', 'cheek/cheek-volume', '-decr', '-incr', 1),
  ('olho.tam', 'eyes/eye-scale', '-decr', '-incr', 1), ('olho.dist', 'eyes/eye-trans', '-in', '-out', 1), ('olho.canto', 'eyes/eye-corner2', '-down', '-up', 1), ('olho.abre', 'eyes/eye-height2', '-decr', '-incr', 1), ('olho.bolsa', 'eyes/eye-bag', '-decr', '-incr', 1),
  ('testa.alt', 'forehead/forehead-scale-vert', '-decr', '-incr', 0), ('testa.prof', 'forehead/forehead-trans', '-backward', '-forward', 0), ('sobr.alt', 'eyebrows/eyebrows-trans', '-down', '-up', 0), ('sobr.ang', 'eyebrows/eyebrows-angle', '-down', '-up', 0),
  ('orelha', 'ears/ear-scale', '-decr', '-incr', 1), ('orelha.aba', 'ears/ear-wing', '-decr', '-incr', 1), ('pescoco', 'neck/neck-scale-horiz', '-decr', '-incr', 0), ('ombros', 'torso/torso-scale-horiz', '-decr', '-incr', 0)]:
    bi(n, p + a, p + b, s)
for n in ('oval', 'round', 'square', 'rectangular', 'triangular', 'invertedtriangular', 'diamond'): morphs.append(('forma.' + n, target('head/head-' + n)))
# expressões (média das três etnias)
def ex(*ns):
    d = 0
    for n in ns: d = d + sum(target(f'expression/units/{r}/{n}') for r in ('african', 'asian', 'caucasian')) / 3
    return d
EXPR = {'piscar': ex('eye-left-closure', 'eye-right-closure'), 'sorriso': ex('mouth-corner-puller') + .35 * ex('eye-left-slit', 'eye-right-slit'),
        'esforco': ex('eyebrows-left-down', 'eyebrows-right-down') + .6 * ex('mouth-compression') + .4 * ex('eye-left-slit', 'eye-right-slit'),
        'espanto': ex('eyebrows-left-up', 'eyebrows-right-up') + .5 * ex('eye-left-opened-up', 'eye-right-opened-up')}
for k, v in EXPR.items(): morphs.append(('ex.' + k, v))
print('morfos', len(morphs))

# ---------------------------------------------------------------- utilidades de malha
def adj_of(faces):
    A = defaultdict(set)
    for f in faces:
        n = len(f)
        for k in range(n): A[f[k]].add(f[(k + 1) % n]); A[f[(k + 1) % n]].add(f[k])
    return A
def noise3(p, seed=0, f=1.):
    """ruído de valor suave"""
    p = np.asarray(p) * f + seed * 17.13
    i = np.floor(p).astype(int); t = p - i; t = t * t * (3 - 2 * t)
    def h(a):
        n = (a[..., 0] * 374761393 + a[..., 1] * 668265263 + a[..., 2] * 2147483647 + seed * 1274126177) & 0xffffffff
        n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff
        return ((n ^ (n >> 16)) & 0xffff) / 65535.
    r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = (t[..., 0] if dx else 1 - t[..., 0]) * (t[..., 1] if dy else 1 - t[..., 1]) * (t[..., 2] if dz else 1 - t[..., 2])
                r = r + w * h(i + np.array([dx, dy, dz]))
    return r * 2 - 1
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
bump = lambda c, w, x: np.exp(-((x - c) / w) ** 2)

def limb(P, J, a, b, c, V):
    """coordenadas (t, ângulo, raio) ao longo de a->b->c. ângulo 0 = para fora/frente"""
    A, B, C = J[BI[a]], J[BI[b]], J[BI[c]]
    p = P[V]
    def seg(p, A, B):
        d = B - A; L = np.linalg.norm(d); d = d / L; return ((p - A) @ d) / L, d
    t1, d1 = seg(p, A, B); t2, d2 = seg(p, B, C)
    n = (d2 - d1); mid = (p - B) @ n   # bissetriz separa as metades
    use2 = (p - B) @ (d1 + d2) > 0
    t = np.where(use2, 1 + np.clip(t2, 0, 2), np.clip(t1, -.5, 1))
    o = np.where(use2[:, None], B + np.clip(t2, 0, 2)[:, None] * (C - B), A + np.clip(t1, -.5, 1)[:, None] * (B - A))
    r = p - o; d = np.where(use2[:, None], d2, d1)
    side = 1 if A[0] > 0 else -1
    e1 = np.cross(d, [0, 0, 1.]) ; e1 /= np.linalg.norm(e1, axis=1, keepdims=True); e1 *= np.sign((e1 * [side, 0, 0]).sum(1))[:, None] + 1e-9
    e2 = np.array([0, 0, 1.]) - d * d[:, 2:3]; e2 /= np.linalg.norm(e2, axis=1, keepdims=True)
    return t, np.arctan2((r * e2).sum(1), (r * e1).sum(1)), np.linalg.norm(r, axis=1)

torsoV = np.array(sorted({v for f in TORSO for v in BF[f]}))
armW = {S: sum(W[:, BI[b + S]] for b in ('braco', 'antebraco', 'mao')) for S in 'ED'}
legW = {S: sum(W[:, BI[b + S]] for b in ('coxa', 'canela', 'pe', 'ponta')) for S in 'ED'}

parts = {}   # nome -> dict(mat, nv, bind (idx,w,off[m],off[f]), faces, uv corners, lodkeep)
def region_of(fv):
    a = max(armW['E'][fv].mean(), armW['D'][fv].mean()); l = max(legW['E'][fv].mean(), legW['D'][fv].mean())
    x = 'E' if BV[fv, 0].mean() > 0 else 'D'
    if a > .5: return 'braco' + x
    if l > .5: return 'perna' + x
    return 'tronco'

# retângulos do atlas do uniforme (u0,v0,u1,v1; v para baixo)
RECT = {'frente': (.005, .005, .355, .495), 'costas': (.365, .005, .715, .495), 'bracoE': (.725, .005, .855, .495), 'bracoD': (.865, .005, .995, .495),
        'pernaE': (.005, .505, .245, .835), 'pernaD': (.255, .505, .495, .835), 'meia': (.505, .505, .745, .895), 'chuteira': (.755, .505, .995, .745), 'luva': (.755, .755, .995, .895),
        'gola': (.005, .845, .495, .885), 'sola': (.005, .895, .245, .995), 'trava': (.255, .895, .305, .995), 'punho': (.315, .895, .495, .995)}
def rect(n, u, v):
    a = RECT[n]; return np.stack([a[0] + np.asarray(u) * (a[2] - a[0]), a[1] + np.asarray(v) * (a[3] - a[1])], -1)

J0 = jointmat(REF['m'])
YN, YC = J0[BI['pescoco']][1] - .1, J0[BI['coxaE']][1] - .95   # topo/baixo do tronco no atlas
def uv_face(P, J, fv, reg):
    """uv por canto de face para o traje base"""
    p = P[fv]
    if reg == 'tronco':
        front = (p[:, 2].mean() - np.interp(p[:, 1].mean(), [1, 3, 5, 6.5], [.15, .15, .2, .15])) > 0
        X = np.interp(p[:, 1], [.2, 1.5, 2.6, 4, 5.2, 6, 6.6], [1.95, 1.8, 1.55, 1.75, 2.0, 1.75, .8])
        s = np.clip(np.abs(p[:, 0]) / X, 0, 1.15); L = s * .75 + .25 * (2 / np.pi) * np.arcsin(np.clip(s, 0, 1))
        u = .5 + .5 * np.sign(p[:, 0]) * L * .97 * (1 if front else -1)
        v = (YN - p[:, 1]) / (YN - YC)
        return rect('frente' if front else 'costas', np.clip(u, .0, 1.), np.clip(v, 0, 1))
    S = reg[-1]
    if reg.startswith('braco'): t, an, r = limb(P, J, 'braco' + S, 'antebraco' + S, 'mao' + S, fv); v = (t + .15) / 2.15
    else: t, an, r = limb(P, J, 'coxa' + S, 'canela' + S, 'pe' + S, fv); v = np.clip((2.45 - p[:, 1]) / 3.9, 0, 1)
    # emenda no lado de dentro (ângulo = ±pi)
    m = np.angle(np.exp(1j * an).mean()); a2 = m + np.angle(np.exp(1j * (an - m)))
    u = .5 + a2 / (2 * np.pi) * .94
    if S == 'D': u = 1 - u
    return rect(reg, np.clip(u, 0, 1), np.clip(v, 0, 1))

# ---------------------------------------------------------------- escultura
def boundary_loops(faces):
    cnt = defaultdict(int); dirE = {}
    for f in faces:
        for k in range(len(f)):
            a, b = f[k], f[(k + 1) % len(f)]; cnt[(min(a, b), max(a, b))] += 1; dirE[(min(a, b), max(a, b))] = (a, b)
    nx = {}
    for e, c in cnt.items():
        if c == 1: a, b = dirE[e]; nx.setdefault(a, []).append(b)
    loops = []; seen = set()
    for s in list(nx):
        if s in seen: continue
        l = [s]; seen.add(s); c = nx[s][0]
        while c != s and c in nx and c not in seen: l.append(c); seen.add(c); c = nx[c][0]
        loops.append((l, c == s))
    return loops


# ---------------------------------------------------------------- tecido
FT_ = [BF[i] for i in TORSO]; FTA = np.array(FT_); AT = adj_of(FT_)
JM = jointmat(REF['m']); RM = REF['m']; TODOS = np.arange(NV)
BL = {v for l, _ in boundary_loops(FT_) for v in l}; IDS = [v for v in torsoV if v not in BL]; NB = [np.array(list(AT[v])) for v in IDS]
def enche(P, n=70, conc=.75, conv=.22):
    """alisa a superfície: preenche concavidades e apaga músculos"""
    Q = P.copy(); chest = bump(4.6, 1.2, P[:, 1]) * (np.abs(P[:, 0]) < 1.9)
    for it in range(n):
        N = normals(Q, FTA); M = np.array([Q[k].mean(0) for k in NB]); d = M - Q[IDS]; o = (d * N[IDS]).sum(1)
        k = np.where(o > 0, conc, conv + .3 * chest[IDS]); Q[IDS] += d * (k * (.5 if it > n * .5 else 1))[:, None]
    return Q
def dobras(p, f, seed): return noise3(p * f, seed) + .5 * noise3(p * f * 2.1, seed + 2)
def camisa_sup(P):
    J = jointmat(P); Q = enche(P); y = P[:, 1]; braco = armW['E'] + armW['D']; tr = np.clip(1 - braco * 1.6, 0, 1)
    # cai reta a partir do peito: o raio não acompanha a cintura
    cz = np.interp(y, [.3, 2.3, 4.5, 6.2], [.05, .02, .12, .1]); dx, dz = Q[:, 0], Q[:, 2] - cz; an = np.arctan2(dx, dz); r = np.hypot(dx, dz)
    sel = torsoV[(np.abs(y[torsoV] - 4.35) < .5) & (tr[torsoV] > .85)]; aa = np.linspace(-np.pi, np.pi, 49); prof = np.array([np.sum(r[sel] * (w := np.exp(-((np.angle(np.exp(1j * (an[sel] - a)))) / .22) ** 2))) / max(w.sum(), 1e-6) for a in aa])
    alvo = np.interp(an, aa, prof) * np.interp(y, [.2, 1.6, 3.2, 4.3], [1.0, .97, .96, .96]); k = np.clip(alvo / np.maximum(r, .2), 1, 2.2); m = tr * sm(4.7, 3.9, y); f = 1 + (k - 1) * m
    Q[:, 0] = dx * f; Q[:, 2] = cz + dz * f
    for _ in range(6):
        M = np.array([Q[k_].mean(0) for k_ in NB]); Q[IDS] = Q[IDS] * .5 + M * .5
    N = normals(Q, FTA); th = .10 + .05 * sm(5.6, 3.5, y) + .05 * sm(2.2, .7, y)
    fd = tr * dobras(np.stack([an * 1.6, y * .45 + np.abs(an) * .5, 0 * y], -1), 1.2, 21) * (.035 + .075 * sm(4.4, 1.2, y))
    for S in 'ED':
        w = armW[S]; t, a, _ = limb(P, J, 'braco' + S, 'antebraco' + S, 'mao' + S, TODOS)
        th += w * (.02 + .17 * sm(.02, .46, t)); fd += w * dobras(np.stack([np.cos(a), np.sin(a), t * 2.2], -1), 1.5, 5) * .055
    Q[torsoV] += N[torsoV] * np.maximum(th + fd, .05)[torsoV, None]
    # a barra fica sempre por fora do calção
    C = calcao_sup(P); m = (y < 2.6) & (tr > .5); rc = np.hypot(C[:, 0], C[:, 2] - cz); rq = np.hypot(Q[:, 0], Q[:, 2] - cz); f = np.where(m, np.maximum(1, (rc + .02 + .07 * sm(2.5, 1.6, y)) / np.maximum(rq, .2)), 1)
    f = np.minimum(f, 1.6); Q[:, 0] *= f; Q[:, 2] = cz + (Q[:, 2] - cz) * f; return Q
def calcao_sup(P):
    J = jointmat(P); Q = enche(P, 50, .75, .25); y = P[:, 1]; N0 = normals(Q, FTA); th = .05 + .03 * sm(2.2, 1.2, y); fd = np.zeros(NV)
    for S, sg in (('E', 1), ('D', -1)):
        w = sm(.35, .75, legW[S]); t, a, _ = limb(P, J, 'coxa' + S, 'canela' + S, 'pe' + S, TODOS); fora = N0[:, 0] * sg   # +1 lado de fora
        solto = sm(-.95, .1, fora); th += w * (.06 + .34 * sm(.08, .60, t)) * (.34 + .66 * solto); fd += w * dobras(np.stack([np.cos(a) * 1.1, np.sin(a) * 1.1, t * 1.1], -1), 1.7, 11) * (.03 + .07 * sm(.1, .6, t)) * (.3 + .7 * solto)
    for _ in range(4):
        M = np.array([Q[k_].mean(0) for k_ in NB]); Q[IDS] = Q[IDS] * .5 + M * .5
    N = normals(Q, FTA); Q[torsoV] += N[torsoV] * (np.maximum(th + fd, .05) - .16 * sm(.62, 1.0, y))[torsoV, None]; return Q
regs = [region_of(np.array(f)) for f in FT_]
def limbt(f, reg):
    S = reg[-1]; f = np.array(f)
    if reg.startswith('braco'): return limb(RM, JM, 'braco' + S, 'antebraco' + S, 'mao' + S, f)
    return limb(RM, JM, 'coxa' + S, 'canela' + S, 'pe' + S, f)
def tmed(f, r): return limbt(f, r)[0].mean() if r != 'tronco' else None
def pano(name, keep, sup, uvf, sw=None, aba=.055, vizinhos=3, corta=None):
    """peça de tecido com barra dobrada; cada vértice segue três vizinhos afastados para não copiar o corpo"""
    faces = [FT_[k] for k in keep]; vs = sorted({v for f in faces for v in f}); ix = {v: i for i, v in enumerate(vs)}; F = [[ix[v] for v in f] for f in faces]
    tri3 = []; N0 = normals(RM, FTA)
    for v in vs:
        q = RM[v]
        if max(armW['E'][v], armW['D'][v]) > .3 or q[1] > 6.0: tri3.append([v] * 3); continue
        ring = {v}
        for _ in range(vizinhos): ring |= {b for a in ring for b in AT[a]}
        ring = np.array([x for x in ring if (RM[x, 0] * (q[0] or 1) > -.01) or abs(q[0]) < .5]); D = RM[ring] - q; far = ring[np.argsort(-np.linalg.norm(D, axis=1))][:max(6, len(ring) // 2)]
        a = far[0]; b = max(far, key=lambda x: np.linalg.norm(RM[x] - RM[a])); c = max(far, key=lambda x: min(np.linalg.norm(RM[x] - RM[a]), np.linalg.norm(RM[x] - RM[b]))); tri3.append([a, b, c])
    tri3 = np.array(tri3); S0 = sup(RM); Q = S0[vs].copy()
    if corta is not None: Q = corta(Q, np.array(vs))
    loops = [l for l, c in boundary_loops(F) if len(l) > 3]; A = adj_of(F)
    for _ in range(10 if name == 'meia' else 3):
        for l in loops: q = Q[l]; Q[l] = q * .6 + .2 * (np.roll(q, 1, 0) + np.roll(q, -1, 0))
    N = normals(Q, np.array(F)); extra = [v for l in loops for v in l]; rix = {v: len(vs) + i for i, v in enumerate(extra)}
    dentro = np.array([Q[v] - N[v] * aba + (np.mean([Q[a] for a in A[v] if a not in rix] or [Q[v]], 0) - Q[v]) * .22 for v in extra]).reshape(-1, 3)
    UV = [uvf(np.array(f), r) for f, r in zip(faces, [regs[k] for k in keep])]; cuv = {}
    for f, u in zip(F, UV):
        for v, c in zip(f, u): cuv.setdefault(v, c)
    FF = list(F)
    for l in loops:
        for k in range(len(l)):
            a, b = l[k], l[(k + 1) % len(l)]
            if b in A[a]: FF.append([b, a, rix[a], rix[b]]); UV.append(np.array([cuv[b], cuv[a], cuv[a], cuv[b]]))
    T3 = np.vstack([tri3, tri3[extra]]) if extra else tri3; allp = np.vstack([Q, dentro]); w0 = (sw(np.array(vs)) if sw else W[vs]); w0 = np.vstack([w0, w0[extra]]) if extra else w0
    parts[name] = dict(mat='kit', idx=T3, w=np.full((len(T3), 3), 1 / 3.), off={'m': allp - RM[T3].mean(1)}, faces=FF, uv=UV, lod=1, sw=w0); return Q, vs
def smoothW(n):
    w = W.copy()
    for _ in range(n):
        M = np.array([w[k].mean(0) for k in NB]); w[IDS] = w[IDS] * .4 + M * .6
    return w
WS = smoothW(10)
def sw_camisa(vs):
    w = WS[vs].copy(); L = [BI[b + S] for b in ('coxa', 'canela') for S in 'ED']; t = w[:, L].sum(1); w[:, L] *= .45; w[:, BI['quadril']] += t * .55; a = W[vs]; m = np.clip((armW['E'] + armW['D'])[vs] * 1.5, 0, 1)[:, None]; return w * (1 - m) + a * m
# ---- roupa costurada e simulada no Blender (tools/blender_roupa.py)
if os.environ.get('EXPORTA'):
    np.savez(OUT + '/corpo.npz', P=RM, F=np.array([BF[i] for i in TORSO + HEAD + HANDS + FEET]), FT=FTA, J=JM, AE=sum(W[:, BI[b + 'E']] for b in ('braco', 'antebraco', 'mao', 'dedosA', 'dedosB', 'polegar')), AD=sum(W[:, BI[b + 'D']] for b in ('braco', 'antebraco', 'mao', 'dedosA', 'dedosB', 'polegar'))); print('corpo exportado'); raise SystemExit
# ---- roupa: peças costuradas no Blender, presas ao corpo por três pontos vizinhos
from scipy.spatial import cKDTree
RP = np.load(OUT + '/roupa.npz'); KT = cKDTree(RM[IDS]); IDA = np.array(IDS)
def peca(name, sig=.45, k=28, coxa=.45, folga=0):
    V, F, U = RP[name + '.V'].copy(), RP[name + '.F'], RP[name + '.U']
    if name == 'calcao': e = 1 - .07 * sm(.40, .62, V[:, 1]) - .20 * sm(.62, 1.10, V[:, 1]); V[:, 0] *= e; V[:, 2] = .25 + (V[:, 2] - .25) * e   # o que fica sob a camisa recua
    key = {}; vm = np.zeros(len(V), int); un = []
    for i, v in enumerate(np.round(V, 4)):
        t = tuple(v)
        if t not in key: key[t] = len(un); un.append(i)
        vm[i] = key[t]
    V = V[un]; F = vm[F]; ok = [len(set(f)) == 3 for f in F]; F = F[ok]; U = U[ok]; d, q = KT.query(V, k); lado = np.sign(V[:, 0])[:, None] * RM[IDA[q], 0]; pen = np.where((lado < -.05) & (np.abs(V[:, :1]) > .35), 50, 1); d = d * pen; g = np.exp(-(d - d.min(1, keepdims=True)) ** 2 / (2 * sig ** 2)) + 1e-9; g /= g.sum(1, keepdims=True); sw = (W[IDA[q]] * g[:, :, None]).sum(1); L = [BI[b + S] for b in ('coxa', 'canela') for S in 'ED']
    if name == 'calcao':   # debaixo da camisa o calção acompanha o quadril como ela: assim não atravessa a barra
        t = sw[:, L].sum(1); f = 1 - (1 - coxa) * sm(.15, .60, V[:, 1]); sw[:, L] *= f[:, None]; sw[:, BI['quadril']] += t * (1 - f)
    if name == 'camisa':
        # só a manga obedece ao braço: a lateral do tronco não vira asa quando ele levanta o braço
        for S, sg in (('E', 1), ('D', -1)):
            m = V[:, 0] * sg > 0; fa = RP['FA'][un][m][:, None]; R0 = sw[m]; R0[:, [BI[b + S] for b in ('braco', 'antebraco', 'mao')]] = 0; tot = R0.sum(1, keepdims=True); R0 = np.where(tot > .04, R0 / np.maximum(tot, 1e-6), np.eye(len(BONES))[BI['peito']]); sw[m] = R0 * (1 - fa) + np.eye(len(BONES))[BI['braco' + S]] * fa
        t = sw[:, L].sum(1); sw[:, L] *= coxa; sw[:, BI['quadril']] += t * (1 - coxa)
    tri = np.zeros((len(V), 3), int)
    for i in range(len(V)):
        c = q[i][d[i] < d[i].min() + 1.1]; c = c if len(c) > 3 else q[i][:4]; p = RM[IDA[c]]; a = int(np.argmax(np.linalg.norm(p - V[i], axis=1))); b = int(np.argmax(np.linalg.norm(p - p[a], axis=1))); e = int(np.argmax(np.minimum(np.linalg.norm(p - p[a], axis=1), np.linalg.norm(p - p[b], axis=1)))); tri[i] = IDA[c[[a, b, e]]]
    parts[name] = dict(mat='kit', idx=tri, w=np.full((len(V), 3), 1 / 3.), off={'m': V - RM[tri].mean(1)}, faces=[list(f) for f in F], uv=list(U), lod=1, sw=sw)
for n in ('camisa', 'calcao', 'gola', 'meia'): peca(n)
def uv_camisa(f, r): return uv_face(RM, JM, f, r if r.startswith('braco') else 'tronco')
fsel = lambda fn: [k for k, f in enumerate(FT_) if fn(RM[f].mean(0), tmed(f, regs[k]), regs[k])]
# ---- manga longa (goleiro)
def manga_sup(P):
    J = jointmat(P); Q = P.copy(); N = normals(P, FTA); th = np.zeros(NV)
    for S in 'ED':
        t, a, _ = limb(P, J, 'braco' + S, 'antebraco' + S, 'mao' + S, TODOS); th += armW[S] * (.07 + .04 * bump(1.05, .3, t) + dobras(np.stack([np.cos(a), np.sin(a), t * 4], -1), 1.6, 3) * .035)
    Q[torsoV] += N[torsoV] * th[torsoV, None]; return Q
pano('mangas', fsel(lambda c, t, r: r.startswith('braco') and .30 < t < 1.97), manga_sup, uv_camisa)
# ---- chuteira: calçado CC0 + travas
clo = load_mhclo(A + 'clothes/shoes02/shoes02.mhclo'); sV, sT, sF, sFT, _ = load_obj(A + 'clothes/shoes02/shoes02.obj'); ps = fit(RM, clo); o = clo[2]; i3 = o[:, :3].astype(int); w3 = o[:, 3:6]
ank = JM[BI['peE']]; 
_p = list(range(len(sV)))
def _f(x):
    while _p[x] != x: _p[x] = _p[_p[x]]; x = _p[x]
    return x
for f in sF:
    for v in f[1:]: _p[_f(v)] = _f(f[0])
_n = defaultdict(int)
for v in range(len(sV)): _n[_f(v)] += 1
sk = [k for k, f in enumerate(sF) if _n[_f(f[0])] > 400]   # só o calçado, sem o cano interno
c0 = np.array([[np.sign(x) * 2.06, ank[1] - .3, .9] for x in ps[:, 0]]); d = ps - c0; baixo = sm(ank[1] - .15, ank[1] - .75, ps[:, 1]); ps2 = ps.copy(); ps2[:, 0] = c0[:, 0] + d[:, 0] * (1 - .085 * baixo); ps2[:, 2] = c0[:, 2] + d[:, 2] * (1 - .03 * baixo)

ymin = ps2[:, 1].min(); N_ = normals(ps2, np.array([f for f in sF if len(f) == 4]))
def uv_chut(p):
    c = p.mean(0); sg = np.sign(c[0]); n = np.cross(p[2] - p[0], p[3 % len(p)] - p[1]); n = n / max(np.linalg.norm(n), 1e-9)
    if n[1] < -.6 and c[1] < ymin + .35: return rect('sola', np.clip((p[:, 2] + .75) / 3.2, 0, 1), np.clip((p[:, 0] * sg - 1.35) / 1.4, 0, 1))
    lado = (c[0] * sg - 2.06 > 0); u = np.clip((p[:, 2] + .75) / 3.2, 0, 1); v = np.clip((p[:, 1] - ymin) / 1.55, 0, 1); return rect('chuteira', u, .5 - .48 * (1 - v) if False else (.02 + .46 * (1 - v) if lado else .52 + .46 * (1 - v)))
parts['chuteira'] = dict(mat='kit', idx=i3, w=w3, off={'m': ps2 - (RM[i3] * w3[:, :, None]).sum(1)}, faces=[sF[k] for k in sk], uv=[uv_chut(ps2[sF[k]]) for k in sk], lod=1)
V = []; F = []; UV = []; K = 6
for sg in (1, -1):
    for x, z, r in [(-.20, 1.66, .10), (.21, 1.52, .10), (-.29, 1.18, .11), (.30, 1.06, .11), (0, 1.34, .09), (-.19, -.12, .12), (.19, -.12, .12)]:
        b = len(V); zz = z; xx = 2.10 + x * .95 + (z - .6) * .05
        near = ps2[np.argmin(np.hypot(ps2[:, 0] - sg * xx, ps2[:, 2] - zz) + (ps2[:, 1] - ymin) * 3)]; y0 = near[1] + .08
        for h, rr in ((0, r), (-.17, r * .72)):
            for k in range(K): a = 2 * np.pi * k / K; V.append([sg * xx + np.cos(a) * rr, y0 + h, zz + np.sin(a) * rr * 1.25])
        V.append([sg * xx, y0 - .18, zz])
        for k in range(K):
            n = (k + 1) % K; q = [b + k, b + n, b + K + n, b + K + k]; F.append(q); UV.append(rect('trava', np.array([.1, .3, .3, .1]), np.array([.1, .1, .5, .5]))); F.append([b + K + k, b + K + n, b + 2 * K, b + 2 * K]); UV.append(rect('trava', np.array([.1, .3, .2, .2]), np.array([.6, .6, .9, .9])))
V = np.array(V)
FV = np.array(sorted({v for f in FEET for v in BF[f]})); _, kk = cKDTree(RM[FV]).query(V, 3); idx = FV[kk]; sw = np.zeros((len(V), len(BONES)))
for i, p in enumerate(V): S = 'E' if p[0] > 0 else 'D'; k = sm(.95, 1.35, p[2]); sw[i, BI['pe' + S]] = 1 - k; sw[i, BI['ponta' + S]] = k
parts['travas'] = dict(mat='kit', idx=idx, w=np.full((len(V), 3), 1 / 3.), off={'m': V - RM[idx].mean(1)}, faces=F, uv=UV, lod=1, sw=sw)
# ---- tornozelo da meia: entra na chuteira
fa = [BF[i] for i in FEET if RM[BF[i]].mean(0)[1] > ank[1] - .55]; vs = sorted({v for f in fa for v in f}); ix = {v: i for i, v in enumerate(vs)}; NF = normals(RM, np.array([BF[i] for i in FEET]))
def uv_torn(f):
    p = RM[f]; a = np.arctan2(p[:, 2] - .15, (np.abs(p[:, 0]) - 2.06)); m = np.angle(np.exp(1j * a).mean()); a = m + np.angle(np.exp(1j * (a - m))); return rect('meia', np.clip(.5 + a / (2 * np.pi) * .94, 0, 1), np.clip(.94 + (ank[1] - p[:, 1]) * .08, 0, 1))
parts['tornozelo'] = dict(mat='kit', idx=np.stack([vs] * 3, 1), w=np.tile([1., 0, 0], (len(vs), 1)), off={'m': NF[vs] * .035}, faces=[[ix[v] for v in f] for f in fa], uv=[uv_torn(np.array(f)) for f in fa], lod=1)
# ---- luvas de goleiro
HNF = [BF[i] for i in HANDS]; NH = normals(RM, np.array(HNF)); HV_ = np.array(sorted({v for f in HNF for v in f})); AH = adj_of(HNF); QH = RM.copy(); HB = {v for l, _ in boundary_loops(HNF) for v in l}; HI = [v for v in HV_ if v not in HB]
for _ in range(5): M = np.array([QH[list(AH[v])].mean(0) for v in HI]); QH[HI] = QH[HI] * .55 + M * .45
def luvauv(fv):
    p = RM[fv]; S = 'E' if p[:, 0].mean() > 0 else 'D'; o = JM[BI['mao' + S]]; d = JM[BI['dedosA' + S]] - o; L = np.linalg.norm(d); d = d / L; n = NH[fv].mean(0); side = np.cross(d, [0, 0, 1]); side /= np.linalg.norm(side); pal = np.cross(d, side)
    v = ((p - o) @ d) / L; u = ((p - o) @ pal) / 1.6 + .5; dorso = (n @ side) * (1 if S == 'E' else -1) > 0; return rect('luva', np.clip(u * .48 + (.0 if dorso else .5), 0, 1), np.clip((v + .3) / 2.6, 0, 1))
vs = list(HV_); ix = {v: i for i, v in enumerate(vs)}; NG = normals(QH, np.array(HNF)); wr = sum(W[:, BI['mao' + S]] for S in 'ED')[vs]; T = QH[vs] + NG[vs] * (.085 + .05 * wr)[:, None]
parts['luva'] = dict(mat='kit', idx=np.stack([vs] * 3, 1), w=np.tile([1., 0, 0], (len(vs), 1)), off={'m': T - RM[vs]}, faces=[[ix[v] for v in f] for f in HNF], uv=[luvauv(np.array(f)) for f in HNF], lod=1)
def shell(name, mat, faces, off, uvf, rim=.09, smooth=0, bsm=8, src='suit', lod=1):
    """peça extraída da malha: faces (lista de quads em índices da base), deslocamento por vértice, borda chanfrada"""
    vs = sorted({v for f in faces for v in f}); ix = {v: i for i, v in enumerate(vs)}
    F = [[ix[v] for v in f] for f in faces]; loops = [l for l, c in boundary_loops(F) if len(l) > 3]
    A = adj_of(F); pos = {}
    allf = np.array(F)
    n0 = len(vs); extra = [v for l in loops for v in l]; rimix = {v: n0 + i for i, v in enumerate(extra)}
    for sex in REF:
        S0 = SUIT[sex] if src == 'suit' else REF[sex]; Q = S0[vs].copy(); full = normals(S0, np.array([BF[i] for i in (TORSO if src == 'suit' else src)]))[vs]
        for _ in range(smooth): Q = Q * .5 + .5 * np.array([Q[list(A[i])].mean(0) for i in range(n0)])
        for _ in range(bsm):
            for l in loops:
                q = Q[l]; Q[l] = q * .5 + .25 * (np.roll(q, 1, 0) + np.roll(q, -1, 0))
        N = normals(Q, allf) if smooth else full
        N = N * .5 + full * .5; N /= np.linalg.norm(N, axis=1, keepdims=True)
        o = off(REF[sex][vs], jointmat(REF[sex]), np.array(vs)) if callable(off) else np.full(n0, off)
        T = Q + N * o[:, None]
        Rm = Q[extra] - N[extra] * .01 if extra else np.zeros((0, 3))
        # chanfro: a borda recua um pouco para dentro
        pos[sex] = np.vstack([T, Rm]) - REF[sex][vs + [vs[e] for e in extra]]
    uv = [uvf(np.array(f)) for f in faces]; FF = list(F); UV = list(uv)
    cuv = {}
    for f, u in zip(F, uv):
        for v, c in zip(f, u): cuv.setdefault(v, c)
    for l in loops:
        for k in range(len(l)):
            a, b = l[k], l[(k + 1) % len(l)]
            if b not in A[a]: continue
            FF.append([b, a, rimix[a], rimix[b]]); UV.append(np.array([cuv[b], cuv[a], cuv[a], cuv[b]]))
    src_ids = np.array(vs + [vs[e] for e in extra])
    parts[name] = dict(mat=mat, idx=np.stack([src_ids] * 3, 1), w=np.tile([1., 0, 0], (len(src_ids), 1)), off=pos, faces=FF, uv=UV, lod=lod)

# ---------------------------------------------------------------- pele
SK = {'braco': (.56, .235, .70, .555), 'colo': (.71, .235, .80, .555), 'perna': (.81, .235, .99, .555)}; BAKE = []
def raw(name, faces, tex, mat='pele', lod=0, rec=False, off=None):
    vs = sorted({v for f in faces for v in BF[f]}); ix = {v: i for i, v in enumerate(vs)}; uv = [tex(f) for f in faces]
    if rec: BAKE.extend((u, BT[BFT[f]]) for f, u in zip(faces, uv))
    parts[name] = dict(mat=mat, idx=np.stack([vs] * 3, 1), w=np.tile([1., 0, 0], (len(vs), 1)), off={'m': np.zeros((len(vs), 3)) if off is None else off(np.array(vs))}, faces=[[ix[v] for v in BF[f]] for f in faces], uv=uv, lod=lod)
HU, HVv = (.632, .998), (.145, .822); MU, MV = (.355, .77), (.005, .205)
raw('cabeca', HEAD, lambda f: (lambda t: np.stack([(t[:, 0] - HU[0]) / (HU[1] - HU[0]) * .55, 1 - (t[:, 1] - HVv[0]) / (HVv[1] - HVv[0])], -1))(BT[BFT[f]]))
raw('maos', HANDS, lambda f: (lambda t: np.stack([.56 + (t[:, 0] - MU[0]) / (MU[1] - MU[0]) * .43, .22 * (1 - (t[:, 1] - MV[0]) / (MV[1] - MV[0]))], -1))(BT[BFT[f]]))
REGF = dict(zip(TORSO, regs)); NT = normals(RM, FTA)
def enc(v):
    o = np.zeros((len(v), 3))
    for S in 'ED':
        t, _, _ = limb(RM, JM, 'coxa' + S, 'canela' + S, 'pe' + S, v); o += -NT[v] * (legW[S][v] * (.17 * sm(.76, .58, t) + .05 * sm(1.12, 1.18, t)))[:, None]
    return o
def skr(n, u, v): a = SK[n]; return np.stack([a[0] + np.clip(u, 0, 1) * (a[2] - a[0]), a[1] + np.clip(v, 0, 1) * (a[3] - a[1])], -1)
def memb(f, n, t0, t1):
    fv = np.array(BF[f]); r = REGF[f]; t, a, _ = limbt(fv, r); m = np.angle(np.exp(1j * a).mean()); a = m + np.angle(np.exp(1j * (a - m))); return skr(n, .5 + a / (2 * np.pi) * .94, (t - t0) / (t1 - t0))
raw('bracos', [f for f in TORSO if REGF[f].startswith('braco') and tmed(BF[f], REGF[f]) > .30], lambda f: memb(f, 'braco', .25, 2.1), rec=True)
raw('pernas', [f for f in TORSO if REGF[f].startswith('perna') and .56 < tmed(BF[f], REGF[f]) < 1.22], lambda f: memb(f, 'perna', .3, 1.3), rec=True, off=enc)
EMENDA = cKDTree(RM[sorted({v for f in HEAD for v in BF[f]} & {v for f in TORSO for v in BF[f]})])   # pontos comuns a cabeça e pescoço
def coluv(f): p = RM[BF[f]]; a = np.arctan2(p[:, 0], p[:, 2] - .22); m = np.angle(np.exp(1j * a).mean()); a = m + np.angle(np.exp(1j * (a - m))); return skr('colo', .5 + a / (2 * np.pi) * .94, np.hypot(p[:, 0], p[:, 2] - .22) / 1.7)
raw('colo', [f for f in TORSO if REGF[f] == 'tronco' and (lambda c: np.hypot(c[0] / 1.02, (c[2] - .22) / .98) < 1.22 and c[1] > 5.7)(RM[BF[f]].mean(0))], coluv, rec=True, off=lambda v: -NT[v] * ((.03 + .24 * sm(.80, 1.12, np.hypot(RM[v, 0] / 1.05, (RM[v, 2] - .22) / 1.1))) * sm(.02, .45, EMENDA.query(RM[v])[0]))[:, None])
# mapa de assar: pixel do atlas -> uv da pele do MakeHuman
SZ = 1024; MAPA = np.full((SZ, SZ, 2), -1, np.float32)
for u, t in BAKE:
    for tri in ((0, 1, 2), (0, 2, 3)):
        p = u[list(tri)] * SZ; q = t[list(tri)]; x0, y0 = np.floor(p.min(0)).astype(int) - 2; x1, y1 = np.ceil(p.max(0)).astype(int) + 3; X, Y = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); d = (p[1, 0] - p[0, 0]) * (p[2, 1] - p[0, 1]) - (p[2, 0] - p[0, 0]) * (p[1, 1] - p[0, 1])
        if abs(d) < 1e-6: continue
        a = ((X + .5 - p[0, 0]) * (p[2, 1] - p[0, 1]) - (p[2, 0] - p[0, 0]) * (Y + .5 - p[0, 1])) / d; b = ((p[1, 0] - p[0, 0]) * (Y + .5 - p[0, 1]) - (X + .5 - p[0, 0]) * (p[1, 1] - p[0, 1])) / d; m = (a > -.02) & (b > -.02) & (a + b < 1.02)
        ys, xs = np.clip(Y[m], 0, SZ - 1), np.clip(X[m], 0, SZ - 1); MAPA[ys, xs] = q[0] + a[m][:, None] * (q[1] - q[0]) + b[m][:, None] * (q[2] - q[0])
np.save(OUT + '/mapa_pele.npy', MAPA)
for nm, src in (('olhos', R + 'eyes/low-poly/low-poly'),):
    clo = load_mhclo(src + '.mhclo'); V, T, F, FT, _ = load_obj(src + '.obj'); o = clo[2]; i3 = o[:, :3].astype(int); w3 = o[:, 3:6]
    parts[nm] = dict(mat='pele', idx=i3, w=w3, off={'m': fit(RM, clo) - (RM[i3] * w3[:, :, None]).sum(1)}, faces=F, uv=[np.stack([.56 + T[t][:, 0] * .43, 1 - T[t][:, 1] * .43], -1) for t in FT], lod=0)
# ---------------------------------------------------------------- cabelos, sobrancelhas, cílios
def clof(name, folder, f, mat, hair=False):
    clo = load_mhclo(f'{A}{folder}/{f}/{f}.mhclo'); V, T, F, FT, _ = load_obj(f'{A}{folder}/{f}/{clo[0]}'); o = clo[2]; i3 = o[:, :3].astype(int); w3 = o[:, 3:6]
    ps = {s: fit(REF[s], clo) for s in REF}
    d = dict(mat=mat, idx=i3, w=w3, off={s: ps[s] - (REF[s][i3] * w3[:, :, None]).sum(1) for s in REF}, faces=F, uv=[(lambda q: q.mean(0) + (q - q.mean(0)) * (.93 if f in ('afro01',) else 1))(np.stack([T[t][:, 0], 1 - T[t][:, 1]], -1)) for t in FT], lod=0)
    if hair:
        p = ps['m']; n = len(p); w = np.zeros((n, len(BONES))); w[:, BI['cabeca']] = 1
        y0 = JM[BI['cabelo1']][1]; b = sm(y0 + .45, y0 - .5, p[:, 1]) * sm(1.35, .55, p[:, 2]); c = sm(y0 - .6, y0 - 2.0, p[:, 1])
        w[:, BI['cabeca']] = 1 - b; w[:, BI['cabelo1']] = b * (1 - c); w[:, BI['cabelo2']] = b * c; d['sw'] = w
    parts[name] = d
for k in (1, 2, 4, 6, 8, 10): clof(f'sob_{k}', 'eyebrows', f'eyebrow{k:03d}', 'cabelo')
clof('cilios', 'eyelashes', 'eyelashes01', 'cabelo')

# ---------------------------------------------------------------- exportação
used = sorted({int(v) for p in parts.values() for v in p['idx'].ravel()} | {v for b in BONES if not b[2].startswith('@cab') for v in jverts(b[2])} | set(NECKBACK))
UX = {v: i for i, v in enumerate(used)}; used = np.array(used); print('vértices base', len(used))
man = dict(nBase=len(used), bones=[[b[0], BI[b[1]] if b[1] else -1] for b in BONES], morphs=[], parts={}, arrays={}, rect=RECT)
blob = bytearray()
def put(n, a, dtype):
    a = np.asarray(a).astype(dtype);
    while len(blob) % 4: blob.append(0)
    man['arrays'][n] = [len(blob), a.size, dtype]; blob.extend(a.tobytes())
Q = 1e-3 * 2   # 0,2 mm
put('base', np.round(BV[used] / Q), 'int16')
D = np.stack([m[1][used] for m in morphs]); print('faixa', np.abs(D).max())
put('morphs', np.round(D / Q), 'int16'); man['morphs'] = [m[0] for m in morphs]; man['q'] = Q * .1
# juntas: listas de vértices
jl = [[UX[v] for v in (NECKBACK if b[2].startswith('@cab') else jverts(b[2]))] for b in BONES]; man['joints'] = jl; man['jointOff'] = {str(BI['cabelo2']): [0, -.11, -.025]}
for n, p in parts.items():
    # vértices de render = (v, uv) únicos
    key = {}; rv = []; ruv = []; tri = []
    for f, u in zip(p['faces'], p['uv']):
        c = []
        for v, t in zip(f, u):
            k = (v, round(float(t[0]), 4), round(float(t[1]), 4))
            if k not in key: key[k] = len(rv); rv.append(v); ruv.append(k[1:])
            c.append(key[k])
        for a in ((c[0], c[1], c[2]), (c[0], c[2], c[3]) if len(c) > 3 else ()):
            if a and len({*a}) == 3: tri.append(a)
    rv = np.array(rv); wv, inv = np.unique(rv, return_inverse=True)
    sw = p.get('sw');
    if p.get('rigid'): sw = np.zeros((len(p['idx']), len(BONES))); sw[:, BI[p['rigid']]] = 1
    if sw is None: sw = (W[p['idx']] * p['w'][:, :, None]).sum(1)
    sw = np.maximum(sw, 0); top = np.argsort(-sw, 1)[:, :4]; ww = np.take_along_axis(sw, top, 1); ww /= np.maximum(ww.sum(1, keepdims=True), 1e-9)
    q8 = np.round(ww * 255).astype(int); q8[:, 0] += 255 - q8.sum(1)
    put(n + '.idx', [[UX[int(v)] for v in r] for r in p['idx'][wv]], 'uint16'); put(n + '.w', np.round(p['w'][wv][:, :2] * 16384), 'int16')
    for s in REF: put(n + '.off' + s, np.round(p['off'][s][wv] / Q), 'int16')
    put(n + '.rv', inv, 'uint16'); put(n + '.uv', np.round(np.clip(np.array(ruv), -1, 2) * 16384), 'int16')
    put(n + '.si', top[wv], 'uint8'); put(n + '.sw', q8[wv], 'uint8'); put(n + '.tri', tri, 'uint16')
    man['parts'][n] = dict(mat=p['mat'], nw=len(wv), nr=len(rv), nt=len(tri))
open(OUT + '/raw.bin', 'wb').write(blob); json.dump(man, open(OUT + '/manifest.json', 'w'))
print('bytes', len(blob)); print({k: (v['nr'], v['nt']) for k, v in man['parts'].items()})
np.savez(OUT + '/refs.npz', m=REF['m'], Jm=JM, usados=used)
