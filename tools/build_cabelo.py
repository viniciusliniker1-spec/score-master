"""Score Master: mapa do couro cabeludo (linha do cabelo, altura, barba) e textura de fios para o cabelo em camadas."""
import json, os
import numpy as np, cv2
from PIL import Image
from scipy.ndimage import distance_transform_edt, gaussian_filter
RAW = os.environ['RAW']; TEX = os.environ.get('TEX', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'tex')); m = json.load(open(RAW + '/manifest.json')); raw = open(RAW + '/raw.bin', 'rb').read(); RM = np.load(RAW + '/refs.npz')['m']
def get(n): o, c, t = m['arrays'][n]; return np.frombuffer(raw, t, c, o)
# a peça cabeca usa um vértice da base por ponto; recupera a posição pela base do MakeHuman + diferença do corpo de referência
base = get('base').reshape(-1, 3) * 2e-3; P = get('cabeca.off' + 'm').reshape(-1, 3) * 2e-3; idx = get('cabeca.idx').reshape(-1, 3)[:, 0]; usados = np.load(RAW + '/refs.npz')['usados']; V = RM[usados[idx]][get('cabeca.rv')]; U = get('cabeca.uv').reshape(-1, 2) / 16384; T = get('cabeca.tri').reshape(-1, 3)
S = 512; HL = np.array([(0, 9.20), (15, 9.23), (28, 9.20), (38, 9.06), (47, 8.93), (55, 8.82), (61, 8.62), (65, 8.38), (69, 8.27), (76, 8.29), (79, 8.50), (83, 8.67), (92, 8.72), (104, 8.66), (112, 8.42), (120, 8.17), (130, 7.97), (145, 7.84), (165, 7.77), (180, 7.74)])
fi = np.degrees(np.arctan2(np.abs(V[:, 0]), V[:, 2] - .35)); alt = V[:, 1]
pos = np.full((S, S, 2), np.nan, np.float32)
for t in T:
    p = U[t] * S; x0, y0 = np.floor(p.min(0)).astype(int) - 1; x1, y1 = np.ceil(p.max(0)).astype(int) + 2; X, Y = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); d = (p[1, 0] - p[0, 0]) * (p[2, 1] - p[0, 1]) - (p[2, 0] - p[0, 0]) * (p[1, 1] - p[0, 1])
    if abs(d) < 1e-6: continue
    a = ((X + .5 - p[0, 0]) * (p[2, 1] - p[0, 1]) - (p[2, 0] - p[0, 0]) * (Y + .5 - p[0, 1])) / d; b = ((p[1, 0] - p[0, 0]) * (Y + .5 - p[0, 1]) - (X + .5 - p[0, 0]) * (p[1, 1] - p[0, 1])) / d; k = (a > -.05) & (b > -.05) & (a + b < 1.05); q = np.stack([fi[t], alt[t]], 1); v = q[0] + a[k][:, None] * (q[1] - q[0]) + b[k][:, None] * (q[2] - q[0]); pos[np.clip(Y[k], 0, S - 1), np.clip(X[k], 0, S - 1)] = v
ok = ~np.isnan(pos[..., 0]); _, (i, j) = distance_transform_edt(~ok, return_indices=True); pos = pos[i, j]
# distância com sinal até a linha do cabelo, no plano (arco, altura)
R = .78; L = np.stack([np.radians(HL[:, 0]) * R, HL[:, 1]], 1); q = np.stack([np.radians(pos[..., 0]) * R, pos[..., 1]], -1); d = np.full((S, S), 9.)
for a, b in zip(L, L[1:]): v = b - a; t = np.clip(((q - a) @ v) / (v @ v), 0, 1); d = np.minimum(d, np.linalg.norm(q - a - t[..., None] * v, axis=-1))
sd = np.where(q[..., 1] > np.interp(q[..., 0], L[:, 0], L[:, 1]), d, -d); sd = gaussian_filter(sd, 1.2)
bar = np.array(Image.open(TEX + '/mascara.webp').convert('RGB').resize((S, S)))[..., 0].astype(np.float32) / 255; bar[(pos[..., 1] > 8.38) | ((pos[..., 1] > 8.04) & (pos[..., 0] < 42))] = 0; bar = gaussian_filter(bar, 2.5)
o = np.dstack([np.clip(.5 + sd / 1.2, 0, 1), np.clip((pos[..., 1] - 7.4) / 2.5, 0, 1), np.clip(bar, 0, 1)]); Image.fromarray((o * 255).round().astype(np.uint8)).save(TEX + '/cabelo_mapa.webp', quality=92, method=6)
# fios: cones em grade irregular, repetíveis; R altura, G tom
N = 512; G = 44; r = np.random.RandomState(8); H = np.zeros((N, N), np.float32); C = np.full((N, N), .5, np.float32); Y, X = np.mgrid[0:N, 0:N].astype(np.float32) + .5; cel = N / G
for gy in range(G):
    for gx in range(G):
        cx, cy = (gx + r.uniform(.1, .9)) * cel, (gy + r.uniform(.1, .9)) * cel; top = r.uniform(.55, 1); ra = cel * r.uniform(.55, .82); tom = r.uniform(.15, .95); y0, x0 = int(cy - ra) - 1, int(cx - ra) - 1; n = int(ra * 2) + 4; ys = (np.arange(y0, y0 + n)) % N; xs = (np.arange(x0, x0 + n)) % N; yy, xx = np.meshgrid(np.arange(y0, y0 + n) + .5 - cy, np.arange(x0, x0 + n) + .5 - cx, indexing='ij'); k = np.clip(1 - np.hypot(xx, yy) / ra, 0, 1) ** .75 * top; sub = H[np.ix_(ys, xs)]; m2 = k > sub; H[np.ix_(ys, xs)] = np.where(m2, k, sub); C[np.ix_(ys, xs)] = np.where(m2, tom, C[np.ix_(ys, xs)])
z = np.clip(cv2.GaussianBlur(np.tile(r.randn(16, 16).astype(np.float32).repeat(32, 0).repeat(32, 1), (3, 3)), (0, 0), 14)[N:2 * N, N:2 * N] * .9 + .5, 0, 1)
Image.fromarray((np.dstack([H, C, z]) * 255).astype(np.uint8)).save(TEX + '/fios.webp', quality=88, method=6)
for n in ('cabelo_mapa', 'fios'): print(n, os.path.getsize(f'{TEX}/{n}.webp') // 1024, 'KB')
Image.fromarray((np.hstack([o, np.dstack([H, C, z])]) * 255).astype(np.uint8)).save('/tmp/cab.jpg')
