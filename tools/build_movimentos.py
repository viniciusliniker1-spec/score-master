"""Score Master: converte capturas de movimento da CMU (uso livre) para o esqueleto dos jogadores.
Entrada: pasta BVH (github.com/una-dinosauria/cmu-mocap). Saída: assets/movimentos.bin (gzip)."""
import numpy as np, json, gzip, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bvh import ler, fk
AQUI = os.path.dirname(os.path.abspath(__file__)); BV = os.environ.get('BVH', AQUI + '/../trabalho/bvh/'); RAW = os.environ['RAW']; DST = os.environ.get('DST', AQUI + '/../assets')
man = json.load(open(RAW + '/manifest.json')); NB = [b[0] for b in man['bones']]; PA = [b[1] for b in man['bones']]; J = np.load(RAW + '/refs.npz')['Jm']; ix = {n: i for i, n in enumerate(NB)}
SRC = {'quadril': 'Hips', 'lombar': 'LowerBack', 'torax': 'Spine', 'peito': 'Spine1', 'pescoco': 'Neck1', 'cabeca': 'Head'}
for e, E in (('Left', 'E'), ('Right', 'D')): SRC.update({'clav' + E: e + 'Shoulder', 'braco' + E: e + 'Arm', 'antebraco' + E: e + 'ForeArm', 'mao' + E: e + 'Hand', 'coxa' + E: e + 'UpLeg', 'canela' + E: e + 'Leg', 'pe' + E: e + 'Foot', 'ponta' + E: e + 'ToeBase'})
OSS = [n for n in NB if n in SRC]; FILHO = {'braco': 'antebraco', 'antebraco': 'mao', 'coxa': 'canela', 'canela': 'pe', 'pe': 'ponta', 'clav': 'braco'}
SF = {'braco': 'ForeArm', 'antebraco': 'Hand', 'coxa': 'Leg', 'canela': 'Foot', 'pe': 'ToeBase', 'clav': 'Arm'}
def quadro(d, s): y = d / np.linalg.norm(d); x = np.cross(y, s); x /= np.linalg.norm(x); z = np.cross(x, y); return np.stack([x, y, z], 1)
def q_de(R):
    m = R; t = np.trace(m, axis1=-2, axis2=-1); q = np.zeros(m.shape[:-2] + (4,)); c = np.stack([m[..., 0, 0], m[..., 1, 1], m[..., 2, 2], t], -1).argmax(-1)
    for k in range(4):
        s = c == k; M = m[s]
        if not len(M): continue
        if k == 3: v = np.stack([M[:, 2, 1] - M[:, 1, 2], M[:, 0, 2] - M[:, 2, 0], M[:, 1, 0] - M[:, 0, 1], 1 + t[s]], -1)
        else:
            i, j, l = k, (k + 1) % 3, (k + 2) % 3; v = np.zeros((len(M), 4)); v[:, i] = 1 + M[:, i, i] - M[:, j, j] - M[:, l, l]; v[:, j] = M[:, j, i] + M[:, i, j]; v[:, l] = M[:, l, i] + M[:, i, l]; v[:, 3] = M[:, l, j] - M[:, j, l]
        q[s] = v / np.linalg.norm(v, axis=1, keepdims=True)
    return q
def cont(q):  # mesmo hemisfério quadro a quadro
    for i in range(1, len(q)): f = (q[i] * q[i - 1]).sum(-1) < 0; q[i][f] *= -1
    return q
def qm(a, b): ax, ay, az, aw = np.moveaxis(a, -1, 0); bx, by, bz, bw = np.moveaxis(b, -1, 0); return np.stack([aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz], -1)
def qi(a): return a * [-1, -1, -1, 1]
def slerp(a, b, t):
    d = (a * b).sum(-1, keepdims=True); b = np.where(d < 0, -b, b); d = np.clip(np.abs(d), 0, 1); th = np.arccos(d); s = np.sin(th); f = s < 1e-4; s = np.where(f, 1, s); o = np.where(f, (1 - t) * a + t * b, (np.sin((1 - t) * th) * a + np.sin(t * th) * b) / s); return o / np.linalg.norm(o, axis=-1, keepdims=True)
cache = {}
def carrega(n):
    if n in cache: return cache[n]
    b = ler(BV + n + '.bvh'); G, P = fk(b, 4); N = {k: i for i, k in enumerate(b['nomes'])}; off = b['off']; GT = np.zeros((len(G), len(NB), 3, 3)); GT[:] = np.eye(3)
    for o in OSS:
        base = o[:-1] if o[-1] in 'ED' and o not in SRC.keys() - {o} or o[-1] in 'ED' else o; g = G[:, N[SRC[o]]]
        if o[:-1] in FILHO:
            E = o[-1]; k = o[:-1]; L = 'Left' if E == 'E' else 'Right'; ds = off[N[L + SF[k]]]; dt = J[ix[FILHO[k] + E]] - J[ix[o]]; s = np.array([0, 1., 0]) if k == 'pe' else np.array([0, 0, 1.])
            if k == 'antebraco': dt = dt * [1, 1, 1]
            g = g @ quadro(ds, s) @ quadro(dt, s).T
        elif o[:-1] == 'mao': g = GT[:, ix['antebraco' + o[-1]]]   # pulso firme: a captura da mão é ruidosa
        elif o[:-1] == 'ponta': g = g
        GT[:, ix[o]] = g
    for i, n_ in enumerate(NB):
        if n_ not in SRC: GT[:, i] = GT[:, PA[i]]
    esc = (np.linalg.norm(off[N['LeftLeg']]) + np.linalg.norm(off[N['LeftFoot']])); H = P[:, N['Hips']] / esc
    pes = np.stack([P[:, N[k]] / esc for k in ('LeftFoot', 'LeftToeBase', 'RightFoot', 'RightToeBase')], 1); chao = np.percentile(pes[:, [1, 3], 1].min(1), 4); cache[n] = (GT, H, pes, chao); return cache[n]
def yawmat(a): c, s = np.cos(a), np.sin(a); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
def corta(n, t0, t1, frente=None, ciclo=False):
    """recorta [t0,t1] s, gira para frente=+z. frente: 'mov' usa a direção do deslocamento; número = instante de referência"""
    GT, H, pes, ch = carrega(n); a, b = int(t0 * 30), min(int(t1 * 30), len(GT) - 1); G = GT[a:b + 1].copy(); h = H[a:b + 1].copy(); p = pes[a:b + 1].copy()
    if frente == 'mov': d = h[-1] - h[0]; y = np.arctan2(d[0], d[2])
    else: k = int(((frente if frente is not None else t0) - t0) * 30); f = G[k, 0, :, 2]; y = np.arctan2(f[0], f[2])
    R = yawmat(-y); G = R @ G; o = h[0] * [1, 0, 1]; h = (h - o) @ R.T; p = (p - o) @ R.T
    Q = np.zeros((len(G), len(NB), 4))
    for i in range(len(NB)): Q[:, i] = q_de(G[:, i] if PA[i] < 0 else np.swapaxes(G[:, PA[i]], -1, -2) @ G[:, i])
    Q = cont(Q); lo = p[:, :, 1].min(1) - ch; return dict(Q=Q, h=h, p=p, solo=np.maximum(lo, 0))
def ciclo(c, qual=0):
    """acha um ciclo de passada e fecha o laço"""
    d = c['p'][:, 1, 2] - c['p'][:, 3, 2]; d = d - (d.max() + d.min()) / 2; z = [i for i in range(1, len(d)) if d[i - 1] < 0 <= d[i]]
    a, b = z[qual], z[qual + 1]; n = b - a; Q = c['Q'][a:b + 1].copy(); u = np.linspace(0, 1, n + 1)[:, None, None]; e = qm(Q[0][None], qi(Q[-1][None])); idd = np.zeros_like(e); idd[..., 3] = 1; Q = qm(slerp(np.broadcast_to(idd, Q.shape), np.broadcast_to(e, Q.shape), u), Q)[:-1]
    h = c['h'][a:b + 1]; v = h[-1] - h[0]; s = c['solo'][a:b + 1].copy(); s += (s[0] - s[-1]) * u[:, 0, 0]; hh = h - np.linspace(0, 1, n + 1)[:, None] * v - h[0] * [1, 0, 1]; return dict(Q=cont(Q), h=hh[:-1], solo=np.maximum(s[:-1], 0), vel=float(np.hypot(v[0], v[2]) / (n / 30)), n=n)
C = {}
def rz(g): g = np.radians(g) / 2; o = np.zeros(np.shape(g) + (4,)); o[..., 2] = np.sin(g); o[..., 3] = np.cos(g); return o
def gira(q, v): t = 2 * np.cross(q[..., :3], v); return v + q[..., 3:] * t + np.cross(q[..., :3], t)
def ombros(Q):
    """a clavícula da captura aponta mais para cima que a do nosso esqueleto e deixava todos de ombros encolhidos:
    volta ao repouso, guarda parte do balanço e só sobe quando o braço sobe; o braço mantém a direção original"""
    for S, sg in (('E', 1), ('D', -1)):
        c, b = ix['clav' + S], ix['braco' + S]; q = Q[:, c].copy(); m = (q * np.sign((q * q[:1]).sum(-1, keepdims=True))).mean(0); m /= np.linalg.norm(m)
        g = qm(q, Q[:, b]); eixo = J[ix['antebraco' + S]] - J[b]; eixo = eixo / np.linalg.norm(eixo); alto = gira(g, np.broadcast_to(eixo, (len(g), 3)))[:, 1]
        sobe = 26 * np.clip((alto + .55) / 1.35, 0, 1) - 4; sol = slerp(np.broadcast_to([0, 0, 0, 1.], q.shape), qm(np.broadcast_to(qi(m), q.shape), q), .7); n = qm(rz(sg * sobe), sol)
        Q[:, c] = n; Q[:, b] = qm(qi(n), g)
    return cont(Q)
def poe(nome, c, **k): c = dict(c, Q=ombros(c['Q'].copy())); C[nome] = dict(c, **k); print(nome.ljust(12), 'quadros', len(c['Q']), 'vel', round(c.get('vel', 0), 2), 'solo max', c['solo'].max().round(2))
def fixa(c, t, dur):
    """laço curto a partir de um trecho calmo"""
    a = int(t * 30); n = int(dur * 30); Q = c['Q'][a:a + n + 1].copy(); u = np.linspace(0, 1, n + 1)[:, None, None]; e = qm(Q[0][None], qi(Q[-1][None])); idd = np.zeros_like(e); idd[..., 3] = 1; Q = qm(slerp(np.broadcast_to(idd, Q.shape), np.broadcast_to(e, Q.shape), u), Q)[:-1]; h = c['h'][a:a + n] - c['h'][a] * [1, 0, 1]; h = h - np.linspace(0, 1, n)[:, None] * (c['h'][a + n] - c['h'][a]); return dict(Q=cont(Q), h=h, solo=np.zeros(n), vel=0)
def pico(c, pe):  # instante de contato: velocidade máxima da ponta do pé para frente
    p = c['p'][:, 3 if pe == 'D' else 1]; v = np.diff(p, axis=0)[:, 2] * 30; return int(v.argmax()) / 30
if __name__ == '__main__':
    poe('andar', ciclo(corta('07_01', .1, 2.6, 'mov')), laco=1); poe('trote', ciclo(corta('09_01', 0, 1.3, 'mov')), laco=1); poe('correr', ciclo(corta('127_10', .0, 1.35, 'mov')), laco=1); poe('correr2', ciclo(corta('102_10', 0, .8, 'mov')) if 0 else ciclo(corta('128_04', 0, 1.2, 'mov')), laco=1)
    poe('tras', ciclo(corta('111_01', 3.0, 6.5, 3.2)), laco=1)
    poe('parado', fixa(corta('77_02', 1, 7, 2), .5, 4), laco=1); poe('espera', fixa(corta('40_10', 3, 12, 4), .5, 5), laco=1)
    poe('lateral', fixa(corta('78_29', .1, 1.35, .3), 0, .8), laco=1); poe('defesa', fixa(corta('78_30', 0, 5.8, .2), .2, 1.0), laco=1)
    for n, f, a, b, ref in (('chute1', '11_01', 2.55, 4.3, 2.9), ('chute2', '10_06', 2.6, 4.3, 3.0), ('chute3', '10_03', .45, 2.1, .8), ('passe1', '10_02', 2.2, 3.9, 2.5), ('passe2', '10_05', 1.8, 3.4, 2.1)):
        c = corta(f, a, b, ref); t = pico(c, 'D'); k = int(round(t * 30)); v = c['p'][k + 1, 3] - c['p'][k - 1, 3]; y = np.arctan2(v[0], v[2]); Ry = yawmat(-y)   # a bola sai em +z
        qy = np.array([0, np.sin(-y / 2), 0, np.cos(-y / 2)]); c['Q'][:, 0] = qm(np.broadcast_to(qy, c['Q'][:, 0].shape), c['Q'][:, 0]); c['h'] = c['h'] @ Ry.T; c['p'] = c['p'] @ Ry.T; o = c['h'][k] * [1, 0, 1]; c['h'] = c['h'] - o; c['p'] = c['p'] - o
        poe(n, c, t0=t, pe=[round(float(x), 3) for x in c['p'][k, 3]], vp=round(float(np.linalg.norm(v) * 15), 2)); print('   contato', round(t, 2), 'pé', C[n]['pe'], 'vel pé', C[n]['vp'])
    c = corta('118_12', 2.2, 4.4, 2.4); poe('salto', c); c = corta('13_39', .9, 2.7, 1.0); poe('salto2', c)
    poe('freia', corta('104_56', .2, 2.4, .3)); poe('arranca', corta('104_53', .9, 2.4, 1.2)); poe('mortal', corta('87_03', .3, 2.05, .5)); poe('salto3', corta('49_04', .5, 2.0, 'mov'))
    # ---- grava
    out = dict(ossos=OSS, clipes={}); blob = bytearray(); io = [ix[o] for o in OSS]
    for n, c in C.items():
        q = np.round(c['Q'][:, io] * 32767).astype('<i2'); h = np.round(np.c_[c['h'], c['solo']] * 8192).astype('<i2'); out['clipes'][n] = dict(o=len(blob), n=len(q), v=round(float(c.get('vel', 0)), 3), l=int(c.get('laco', 0)), t0=round(float(c.get('t0', 0)), 3), **({'pe': c['pe']} if 'pe' in c else {})); blob += q.tobytes() + h.tobytes()
        while len(blob) % 4: blob += b'\0'
    hd = json.dumps(out, separators=(',', ':')).encode(); hd += b' ' * (-len(hd) % 4); al = len(hd).to_bytes(4, 'little') + hd + bytes(blob); open(DST + '/movimentos.bin', 'wb').write(gzip.compress(al, 9)); print('KB', os.path.getsize(DST + '/movimentos.bin') // 1024)
