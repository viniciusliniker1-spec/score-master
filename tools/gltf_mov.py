"""Lê animações abertas por glb_abre.mjs (esqueleto humano da Mesh2Motion, CC0) e devolve rotações globais por quadro a 30 qps."""
import json, numpy as np
def qmul(a, b): ax, ay, az, aw = np.moveaxis(a, -1, 0); bx, by, bz, bw = np.moveaxis(b, -1, 0); return np.stack([aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz], -1)
def mat(q):
    q = q / np.linalg.norm(q, axis=-1, keepdims=True); x, y, z, w = np.moveaxis(q, -1, 0); return np.stack([np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], -1), np.stack([2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], -1), np.stack([2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1)], -2)
def carrega(p, fps=30):
    """-> nomes, R (quadros, ossos, 3, 3) global, P (quadros, ossos, 3) global, R0, P0 da pose de repouso"""
    j = json.load(open(p)); N = j['nos']; n = len(N); pai = [-1] * n
    for i, x in enumerate(N):
        for c in x['f']: pai[c] = i
    ordem = []; pilha = [i for i in range(n) if pai[i] < 0]
    while pilha: i = pilha.pop(); ordem.append(i); pilha += N[i]['f']
    t0 = np.array([x['t'] for x in N], float); q0 = np.array([x['r'] for x in N], float); dur = max(max(c['x']) for c in j['c']); F = int(round(dur * fps)) + 1; T = np.linspace(0, dur, F)
    t = np.repeat(t0[None], F, 0); q = np.repeat(q0[None], F, 0)
    for c in j['c']:
        x = np.array(c['x']); y = np.array(c['y']).reshape(len(x), -1); i = c['i']; w = 'rotation' if c['p'] == 'r' else 'translation'
        y = y.copy()
        if w == 'rotation':
            for k in range(1, len(y)):
                if (y[k] * y[k - 1]).sum() < 0: y[k] *= -1
        v = np.stack([np.interp(T, x, y[:, k]) for k in range(y.shape[1])], -1)
        if w == 'rotation': q[:, i] = v / np.linalg.norm(v, axis=-1, keepdims=True)
        else: t[:, i] = v
    def fk(t, q):
        R = np.zeros(t.shape[:-1] + (3, 3)); P = np.zeros(t.shape); m = mat(q)
        for i in ordem:
            if pai[i] < 0: R[..., i, :, :] = m[..., i, :, :]; P[..., i, :] = t[..., i, :]
            else: a = R[..., pai[i], :, :]; R[..., i, :, :] = a @ m[..., i, :, :]; P[..., i, :] = P[..., pai[i], :] + (a @ t[..., i, :, None])[..., 0]
        return R, P
    R, P = fk(t, q); R0, P0 = fk(t0, q0); return [x['n'] for x in N], R, P, R0, P0, T
if __name__ == '__main__':
    import sys
    for f in sys.argv[1:]:
        n, R, P, R0, P0, T = carrega(f); ix = {k: i for i, k in enumerate(n)}; print(f.split('/')[-1], 'dur', T[-1].round(3), 'pelve', P[0, ix['pelvis']].round(2), P[-1, ix['pelvis']].round(2))
        if 'rest' in f:
            for k in ('pelvis', 'thigh_l', 'calf_l', 'foot_l', 'ball_l', 'clavicle_l', 'upperarm_l', 'lowerarm_l', 'hand_l', 'middle_01_l', 'thumb_01_l', 'head'): print('  ', k, P0[ix[k]].round(3))
