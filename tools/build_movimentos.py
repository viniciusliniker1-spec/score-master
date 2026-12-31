"""Score Master: movimentos dos jogadores. Saída: assets/movimentos.bin (gzip).
1) passadas, carrinho e comemorações: biblioteca Mesh2Motion (CC0), convertida para o nosso esqueleto (glb_abre.mjs + gltf_mov.py);
2) chute, passe, voleio, cabeceio, domínio, goleiro: animados aqui, pose a pose (pose.py), com pé de apoio preso no chão."""
import numpy as np, json, gzip, os, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
from gltf_mov import carrega
from pose import Corpo, quadro, RX, RY, RZ, Zf
from scipy.interpolate import CubicSpline, PchipInterpolator
from scipy.ndimage import gaussian_filter1d
MM = os.environ.get('M2M', AQUI + '/../trabalho/m2m/'); RAW = os.environ['RAW']; DST = os.environ.get('DST', AQUI + '/../assets')
man = json.load(open(RAW + '/manifest.json')); NB = [b[0] for b in man['bones']]; PA = [b[1] for b in man['bones']]; J = np.load(RAW + '/refs.npz')['Jm']; ix = {n: i for i, n in enumerate(NB)}
CHAO = J[ix['quadril'], 1] - 9.218 + .28 * 0; C = Corpo(NB, PA, J, CHAO)
SRC = {'quadril': 'pelvis', 'lombar': 'spine_01', 'torax': 'spine_02', 'peito': 'spine_03', 'pescoco': 'neck_01', 'cabeca': 'head'}
for e, E in (('_l', 'E'), ('_r', 'D')): SRC.update({'clav' + E: 'clavicle' + e, 'braco' + E: 'upperarm' + e, 'antebraco' + E: 'lowerarm' + e, 'mao' + E: 'hand' + e, 'coxa' + E: 'thigh' + e, 'canela' + E: 'calf' + e, 'pe' + E: 'foot' + e, 'ponta' + E: 'ball' + e})
OSS = [n for n in NB if n in SRC]; FT = {'braco': ('antebraco', 'lowerarm'), 'antebraco': ('mao', 'hand'), 'mao': ('dedosA', 'middle_01'), 'coxa': ('canela', 'calf'), 'canela': ('pe', 'foot')}
def q_de(R):
    m = R; t = np.trace(m, axis1=-2, axis2=-1); q = np.zeros(m.shape[:-2] + (4,)); c = np.stack([m[..., 0, 0], m[..., 1, 1], m[..., 2, 2], t], -1).argmax(-1)
    for k in range(4):
        s = c == k; M = m[s]
        if not len(M): continue
        if k == 3: v = np.stack([M[:, 2, 1] - M[:, 1, 2], M[:, 0, 2] - M[:, 2, 0], M[:, 1, 0] - M[:, 0, 1], 1 + t[s]], -1)
        else: i, j, l = k, (k + 1) % 3, (k + 2) % 3; v = np.zeros((len(M), 4)); v[:, i] = 1 + M[:, i, i] - M[:, j, j] - M[:, l, l]; v[:, j] = M[:, j, i] + M[:, i, j]; v[:, l] = M[:, l, i] + M[:, i, l]; v[:, 3] = M[:, l, j] - M[:, j, l]
        q[s] = v / np.linalg.norm(v, axis=1, keepdims=True)
    return q
def m_de(q): x, y, z, w = np.moveaxis(q, -1, 0); return np.stack([np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], -1), np.stack([2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], -1), np.stack([2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1)], -2)
def cont(q):
    for i in range(1, len(q)): f = (q[i] * q[i - 1]).sum(-1) < 0; q[i][f] *= -1
    return q
def qm(a, b): ax, ay, az, aw = np.moveaxis(a, -1, 0); bx, by, bz, bw = np.moveaxis(b, -1, 0); return np.stack([aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz], -1)
def qi(a): return a * [-1, -1, -1, 1]
def slerp(a, b, t):
    d = (a * b).sum(-1, keepdims=True); b = np.where(d < 0, -b, b); d = np.clip(np.abs(d), 0, 1); th = np.arccos(d); s = np.sin(th); f = s < 1e-4; s = np.where(f, 1, s); o = np.where(f, (1 - t) * a + t * b, (np.sin((1 - t) * th) * a + np.sin(t * th) * b) / s); return o / np.linalg.norm(o, axis=-1, keepdims=True)
def locais(G):  # rotações globais -> quaternions locais
    Q = np.zeros((len(G), len(NB), 4))
    for i in range(len(NB)): Q[:, i] = q_de(G[:, i] if PA[i] < 0 else np.swapaxes(G[:, PA[i]], -1, -2) @ G[:, i])
    return cont(Q)
def fk(Q, H):
    """-> G, P no nosso esqueleto, com o quadril em H"""
    M = m_de(Q); G = np.zeros_like(M); P = np.zeros(Q.shape[:2] + (3,))
    for i in range(len(NB)):
        if PA[i] < 0: G[:, i] = M[:, i]; P[:, i] = H
        else: G[:, i] = G[:, PA[i]] @ M[:, i]; P[:, i] = P[:, PA[i]] + (G[:, PA[i]] @ (J[i] - J[PA[i]])[None, :, None])[..., 0]
    return G, P
def solas(G, P):
    """ponto mais baixo de cada pé e posição da planta -> (quadros, 2) altura, (quadros, 2, 3) planta"""
    a = []; b = []
    for S in 'ED':
        pe, pt = ix['pe' + S], ix['ponta' + S]; hA = J[pe, 1] - CHAO; hT = J[pt, 1] - CHAO; c = P[:, pe] + G[:, pe] @ np.array([0, -hA, -.55]); m = P[:, pt] + G[:, pt] @ np.array([0, -hT, 0]); t = P[:, pt] + G[:, pt] @ np.array([0, -hT, .75]); a.append(np.minimum(np.minimum(c[:, 1], m[:, 1]), t[:, 1])); b.append(np.where((c[:, 1:2] < m[:, 1:2]), c, m) * 0 + m)
    return np.stack(a, 1), np.stack(b, 1)
CL = {}
def poe(nome, Q, H, laco=0, **k):
    G, P = fk(Q, H); alt, pl = solas(G, P); solo = alt.min(1); base = np.percentile(solo, 6) if laco else 0
    if laco: H = H - [0, base, 0]; solo = solo - base; pl = pl - [0, base, 0]; alt = alt - base
    vel = 0
    if laco:  # velocidade própria: quanto o pé de apoio anda para trás
        v = []; n = len(Q)
        for s in (0, 1):
            d = (np.roll(pl[:, s, 2], -1) - np.roll(pl[:, s, 2], 1)) * 15; ap = (alt[:, s] < .22) & (d < 0); v += list(-d[ap])
        vel = float(np.median(v)) / C.L if len(v) else 0
    CL[nome] = dict(Q=Q, h=np.c_[H[:, 0] / C.L, H[:, 1] / C.L, H[:, 2] / C.L, np.maximum(solo, 0) / C.L], v=vel, l=laco, **k); print(nome.ljust(13), 'quadros', len(Q), 'vel/L', round(vel, 2), 'm/s', round(vel * C.L * .1 * 1.05, 2), 'solo máx cm', (solo.max() * 10).round(1), 'mín', (solo.min() * 10).round(1))
# ------------------------------------------------ biblioteca
def biblio(arq, t0=0, t1=None, ombro=.6, fase=None):
    n, R, P, R0, P0, T = carrega(MM + arq + '.json', 30); I = {k: i for i, k in enumerate(n)}; a = int(t0 * 30); b = len(T) if t1 is None else min(len(T), int(t1 * 30) + 1); R = R[a:b]; P = P[a:b]; G = np.zeros((len(R), len(NB), 3, 3)); G[:] = np.eye(3); yaw = lambda d: np.arctan2(d[0], d[2])
    for o in OSS:
        i = I[SRC[o]]; D = R[:, i] @ R0[i].T; A = np.eye(3); k = o[:-1]; S = o[-1]
        if k in FT and S in 'ED':
            u = '_l' if S == 'E' else '_r'; ds = P0[I[FT[k][1] + u]] - P0[i]; dt = J[ix[FT[k][0] + S]] - J[ix[o]]; A = quadro(ds, Zf) @ quadro(dt, Zf).T
        elif k in ('pe', 'ponta') and S in 'ED': u = '_l' if S == 'E' else '_r'; ds = P0[I['ball' + u]] - P0[I['foot' + u]]; dt = J[ix['ponta' + S]] - J[ix['pe' + S]]; A = RY(np.degrees(yaw(ds) - yaw(dt)))
        G[:, ix[o]] = D @ A
    for i, x in enumerate(NB):
        if x not in SRC: G[:, i] = G[:, PA[i]]
    Q = locais(G); esc = np.linalg.norm(P0[I['calf_l']] - P0[I['thigh_l']]) + np.linalg.norm(P0[I['foot_l']] - P0[I['calf_l']]); q0 = P0[I['pelvis']]; pv = P[:, I['pelvis']]
    H = np.c_[(pv[:, 0] - q0[0]) / esc * C.L, (pv[:, 1]) / esc * C.L, (pv[:, 2] - q0[2]) / esc * C.L]; H[:, 1] += C.hq + 0 - q0[1] / esc * C.L; return Q, H
def limpa_ombro(Q, k=.6, base=-3):
    """clavícula: tira a média da captura, guarda parte do balanço; o braço mantém a direção"""
    for S, sg in (('E', 1), ('D', -1)):
        c, b = ix['clav' + S], ix['braco' + S]; q = Q[:, c].copy(); m = (q * np.sign((q * q[:1]).sum(-1, keepdims=True))).mean(0); m /= np.linalg.norm(m); g = qm(q, Q[:, b]); Id = np.broadcast_to([0, 0, 0, 1.], q.shape); d = slerp(Id, qm(np.broadcast_to(qi(m), q.shape), q), k); r = np.radians(sg * base) / 2; n = qm(np.broadcast_to([0, 0, np.sin(r), np.cos(r)], q.shape), d); Q[:, c] = n; Q[:, b] = qm(qi(n), g)
    return cont(Q)
def fecha(Q, H):  # laço: último quadro = primeiro
    return Q[:-1], H[:-1]
def roda(Q, H, n): return np.roll(Q, -n, 0), np.roll(H, -n, 0)
def fase_zero(Q, H):
    """começa o ciclo quando o pé esquerdo passa à frente do direito, igual em todas as passadas, para misturar sem embolar"""
    G, P = fk(Q, H); _, pl = solas(G, P); d = pl[:, 0, 2] - pl[:, 1, 2]; d = d - (d.max() + d.min()) / 2; z = [i for i in range(len(d)) if d[i - 1] < 0 <= d[i]]; return roda(Q, H, z[0])
def reamostra(Q, H, n):
    m = len(Q); u = np.arange(n) * m / n; a = np.floor(u).astype(int); f = (u - a)[:, None]; b = (a + 1) % m; a %= m; return cont(slerp(Q[a], Q[b], f[..., None])), H[a] * (1 - f) + H[b] * f
def amplia(Q, a, ossos=None, soma={}):
    """aproxima (a<1) ou afasta (a>1) cada osso da média do ciclo; soma: {osso: graus em x}"""
    Q = Q.copy()
    for n in NB:
        i = ix[n]; f = a if ossos is None else next((v for k, v in ossos.items() if n.startswith(k)), a); q = Q[:, i]; m = (q * np.sign((q * q[:1]).sum(-1, keepdims=True))).mean(0); m = np.broadcast_to(m / np.linalg.norm(m), q.shape)
        if f != 1:
            if f < 1: Q[:, i] = slerp(m, q, f)
            else: d = slerp(np.broadcast_to([0, 0, 0, 1.], q.shape), qm(qi(m), q), f - 1); Q[:, i] = qm(q, d)
        if n in soma: r = np.radians(soma[n]) / 2; Q[:, i] = qm(np.broadcast_to([np.sin(r), 0, 0, np.cos(r)], q.shape), Q[:, i])
    return cont(Q)
def ritmo(Q, H, eixo=2, sinal=-1, lim=.22):
    """reparte o tempo do ciclo para o pé de apoio andar sempre na mesma velocidade: fase proporcional à distância, sem escorregar"""
    n = 240; Q, H = reamostra(Q, H, n); G, P = fk(Q, H); alt, pl = solas(G, P); base = np.percentile(alt.min(1), 6); alt = alt - base; ds = np.zeros(n); ok = np.zeros(n, bool)
    for k in range(n):
        s_ = alt[k].argmin(); d = sinal * (pl[(k + 1) % n, s_, eixo] - pl[k - 1, s_, eixo]) / 2
        if alt[k, s_] < lim and d > 0: ds[k] = d; ok[k] = True
    med = np.median(ds[ok]); ds[~ok] = med; ds = np.clip(ds, med * .45, med * 2.0); ds = gaussian_filter1d(ds, 5, mode='wrap'); c = np.r_[0, np.cumsum(ds)]; tot = c[-1]; return Q, H, c / tot, tot
def passada(nome, Q, H, n, eixo=2, sinal=-1, dur=None, giro=1, **o):
    Q, H = fase_zero(Q, H) if eixo == 2 else (Q, H); Q, H, c, tot = ritmo(Q, H, eixo, sinal); u = np.interp(np.arange(n) / n, c, np.arange(241)); a = np.floor(u).astype(int) % 240; f = (u - np.floor(u))[:, None]; b = (a + 1) % 240; Q = cont(slerp(Q[a], Q[b], f[..., None])); H = H[a] * (1 - f) + H[b] * f
    poe(nome, Q, H, 1, passo=round(float(tot / C.L), 3), **o); print('    passada (m)', round(tot * .105, 2))
def lib(arq, k=.6): Q, H = biblio(arq); return fecha(limpa_ombro(Q, k), H)
def funde(a, b, w, ossos=None):
    """mistura dois ciclos já em fase"""
    (Qa, Ha), (Qb, Hb) = a, b; n = 48; Qa, Ha = reamostra(*fase_zero(Qa, Ha), n); Qb, Hb = reamostra(*fase_zero(Qb, Hb), n); W = np.array([next((v for k, v in (ossos or {}).items() if x.startswith(k)), w) for x in NB])[None, :, None]; return cont(slerp(Qa, Qb, np.broadcast_to(W, Qa.shape[:2] + (1,)))), Ha * (1 - w) + Hb * w
# ------------------------------------------------ poses
def autoral(nome, dur, chaves, apoios=(), laco=0, suave=0, **k):
    """chaves: [(t, pose)]; apoios: [(lado, t0, t1)] intervalos em que o pé fica preso onde estava em t0"""
    ts = np.array([c[0] for c in chaves]); gs = []; hs = []
    for t, p in chaves: g, h = C.monta(p); G = np.stack([np.eye(3)] * len(NB)); [G.__setitem__(ix[o], g[o]) for o in OSS]; [G.__setitem__(i, G[PA[i]]) for i, x in enumerate(NB) if x not in g]; gs.append(G); hs.append(h)
    Q = locais(np.stack(gs)); H = np.stack(hs); n = int(round(dur * 30)) + (0 if laco else 1); T = np.arange(n) / 30
    if laco: ts = np.r_[ts, dur]; Q = np.concatenate([Q, Q[:1]]); Q = cont(Q); H = np.concatenate([H, H[:1]]); f = CubicSpline(ts, np.c_[Q.reshape(len(ts), -1), H], bc_type='periodic') if np.allclose(Q[-1], Q[0]) else PchipInterpolator(ts, np.c_[Q.reshape(len(ts), -1), H])
    else: f = PchipInterpolator(ts, np.c_[Q.reshape(len(ts), -1), H])
    X = f(T); Y = X[:, -3:].copy(); X = X[:, :-3]
    if not laco: X = gaussian_filter1d(X, .55, 0, mode='nearest'); Y = gaussian_filter1d(Y, .55, 0, mode='nearest')
    q = X.reshape(n, len(NB), 4); q /= np.linalg.norm(q, axis=-1, keepdims=True); H = Y
    for S, a, b in apoios:  # prende o pé no chão
        G, P = fk(q, H); i0 = int(round(a * 30)); i1 = min(n - 1, int(round(b * 30))); al = P[i0, ix['pe' + S]].copy(); Gp = G[i0, ix['pe' + S]]
        for i in range(max(0, i0 - 2), min(n, i1 + 4)):
            w = 1 if i0 <= i <= i1 else (1 - (i0 - i) / 3 if i < i0 else 1 - (i - i1) / 4); Pq = {x: P[i, ix[x]] for x in NB}; Gi = {x: G[i, ix[x]].copy() for x in NB}; tor = al * w + P[i, ix['pe' + S]] * (1 - w); C.ik(Gi, Pq, S, tor, G[i, 0], 8)
            for x in ('coxa' + S, 'canela' + S): p = PA[ix[x]]; q[i, ix[x]] = q_de((Gi[NB[p]].T @ Gi[x])[None])[0]
            q[i, ix['pe' + S]] = q_de((Gi['canela' + S].T @ G[i, ix['pe' + S]])[None])[0]
        q = cont(q)
    if not k.get('livre'):   # pé livre nunca entra no gramado
        for S, s_ in (('E', 0), ('D', 1)):
            for _ in range(3):
                G, P = fk(q, H); alt, _pl = solas(G, P); falta = np.maximum(0, .12 - alt[:, s_]); falta[[i for i in range(n) if any(S == A and a - .04 <= i / 30 <= b + .1 for A, a, b in apoios)]] = 0
                if falta.max() < .02: break
                falta = np.maximum(falta, gaussian_filter1d(falta, 1.2, mode='nearest') * 1.15)
                for i in np.where(falta > .004)[0]:
                    Pq = {x: P[i, ix[x]] for x in NB}; Gi = {x: G[i, ix[x]].copy() for x in NB}; C.ik(Gi, Pq, S, P[i, ix['pe' + S]] + [0, falta[i], 0], G[i, 0], 10)
                    for x in ('coxa' + S, 'canela' + S): p = PA[ix[x]]; q[i, ix[x]] = q_de((Gi[NB[p]].T @ Gi[x])[None])[0]
                    q[i, ix['pe' + S]] = q_de((Gi['canela' + S].T @ G[i, ix['pe' + S]])[None])[0]
                q = cont(q)
    if k.get('abs'):   # corpo no chão: levanta o quadril o bastante para nada atravessar a grama
        G, P = fk(q, H); alt, _pl = solas(G, P); mn = alt.min(1)
        for n_, r_ in [('quadril', 1.15), ('peito', 1.25), ('cabeca', 1.0)] + [(a_ + S, b_) for a_, b_ in (('canela', .62), ('braco', .75), ('antebraco', .42), ('mao', .40)) for S in 'ED']: mn = np.minimum(mn, P[:, ix[n_], 1] - CHAO * 0 - r_)
        ergue = np.maximum(0, -mn); ergue = np.maximum(ergue, gaussian_filter1d(ergue, 1.5, mode='nearest')); H = H + np.c_[ergue * 0, ergue, ergue * 0]
    k.pop('livre', 0); poe(nome, cont(q), H, laco, **k); return q, H
def velo(nome, tc, S='D'):
    Q, h = CL[nome]['Q'], CL[nome]['h'][:, :3] * C.L; G, P = fk(Q, h); p = P[:, ix['ponta' + S]]; i = int(round(tc * 30)); v = (p[i + 1] - p[i - 1]) * 15 * .105; CL[nome]['pe'] = [round(float(x), 3) for x in (p[i] + G[i, ix['pontaE' if S == 'E' else 'pontaD']] @ np.array([0, .25, 0])) / C.L]; print('   contato', nome, 'pé (m)', (p[i] * .105 - [0, 0, 0]).round(2), 'vel', v.round(1), '|v|', np.linalg.norm(v).round(1))
exec(open(AQUI + '/movimentos_poses.py').read())
# ------------------------------------------------ grava
out = dict(ossos=OSS, clipes={}); blob = bytearray(); io = [ix[o] for o in OSS]
for n, c in CL.items():
    q = np.round(c['Q'][:, io] * 32767).astype('<i2'); h = np.round(np.clip(c['h'], -3.9, 3.9) * 8192).astype('<i2'); out['clipes'][n] = dict(o=len(blob), n=len(q), v=round(c['v'], 3), l=c['l'], **{k: c[k] for k in c if k not in ('Q', 'h', 'v', 'l')}); blob += q.tobytes() + h.tobytes()
    while len(blob) % 4: blob += b'\0'
hd = json.dumps(out, separators=(',', ':')).encode(); hd += b' ' * (-len(hd) % 4); al = len(hd).to_bytes(4, 'little') + hd + bytes(blob); open(DST + '/movimentos.bin', 'wb').write(gzip.compress(al, 9)); print('KB', os.path.getsize(DST + '/movimentos.bin') // 1024)
