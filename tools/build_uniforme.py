"""Score Master: assa normal, ORM e sombra do uniforme de futebol no atlas (100% procedural)."""
import json, os
import numpy as np, cv2
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__)); TRAB = os.environ.get('TRAB', os.path.join(AQUI, '..', 'trabalho')) + '/'; OUT = os.environ.get('TEX', os.path.join(AQUI, '..', 'assets', 'tex')); S = 1024
RAWD = os.environ.get('RAW', TRAB + 'out/jogador_raw'); R = json.load(open(RAWD + '/manifest.json'))['rect']
H = np.zeros((S, S), np.float32); AO = np.ones((S, S), np.float32); RO = np.full((S, S), .82, np.float32); ME = np.zeros((S, S), np.float32)
def vn(sh, fx, fy, seed): g = np.random.RandomState(seed).rand(int(fy) + 3, int(fx) + 3).astype(np.float32); return cv2.resize(g, (sh[1], sh[0]), interpolation=cv2.INTER_CUBIC) * 2 - 1
def fbm(sh, fx, fy, seed, o=4): return sum(vn(sh, fx * 2 ** k, fy * 2 ** k, seed + k) / 2 ** k for k in range(o))
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); bp = lambda c, w, x: np.exp(-((x - c) / w) ** 2)
def cell(n):
    a = R[n]; x0, y0, x1, y1 = [int(round(v * S)) for v in a]; h, w = y1 - y0, x1 - x0; V, U = np.mgrid[0:h, 0:w].astype(np.float32); return slice(y0, y1), slice(x0, x1), (U + .5) / w, (V + .5) / h, (h, w)
seam = lambda d, w=.004, k=1.: -k * np.exp(-(d / w) ** 2)
stitch = lambda d, al, w=.0022, n=60: .5 * np.exp(-(d / w) ** 2) * (np.sin(al * n * 2 * np.pi) > -.2)
def vincos(U, V, sh, seed, n, cx, cy, sx, sy, ang, da, L, w, amp=1.):
    """vincos longos e macios, com um lado mais íngreme"""
    r = np.random.RandomState(seed); o = np.zeros(sh, np.float32); asp = sh[0] / sh[1]
    for _ in range(n):
        x, y = cx + r.randn() * sx, cy + r.randn() * sy; a = ang + r.randn() * da; l = L * r.uniform(.5, 1.3); ww = w * r.uniform(.6, 1.6); c, s = np.cos(a), np.sin(a); k = r.uniform(-1.2, 1.2); X, Y = U - x, (V - y) * asp; t = X * c + Y * s; d = -X * s + Y * c + k * t * t
        o += amp * r.uniform(.45, 1) * np.exp(-(np.abs(t) / l) ** 2.4) * (np.exp(-np.where(d > 0, d / ww, d / (ww * 2.4)) ** 2) - .42 * np.exp(-((d - ww * 2) / (ww * 1.6)) ** 2))
    return o
P2 = np.pi / 2
for n in ('frente', 'costas'):
    y, x, U, V, sh = cell(n); c = np.abs(U - .5); q = 11 + (n == 'costas') * 40
    h = vincos(U, V, sh, q, 9, .5, .86, .28, .05, P2, .22, .16, .024, .8) + vincos(U, V, sh, q + 1, 8, .5, .62, .3, .10, .25, .5, .22, .03, .6)
    for g in (-1, 1): h += vincos(U, V, sh, q + 3 + g, 7, .5 + g * .34, .34, .06, .07, g * .95, .22, .20, .022, .9) + vincos(U, V, sh, q + 7 + g, 6, .5 + g * .27, .62, .08, .09, -g * 1.1, .25, .20, .026, .7)
    h += vincos(U, V, sh, q + 15, 6, .5, .42, .2, .10, .1, .8, .16, .03, .4) + fbm(sh, 5, 7, 5, 3) * .25
    s = seam(V - .955, .003, .9) + stitch(V - .949, U, .0018, 90)
    H[y, x] = h * .7 + s * 1.6; AO[y, x] = 1 - .05 * np.clip(-h, 0, 1) - .18 * np.clip(-s, 0, 1) - .10 * sm(.93, 1, V); RO[y, x] = .80 + .04 * fbm(sh, 30, 30, 8)
for n in ('bracoE', 'bracoD'):
    y, x, U, V, sh = cell(n); q = 50 + ord(n[-1]); h = vincos(U, V, sh, q, 9, .5, .12, .3, .05, .2, .5, .35, .05, .8) + vincos(U, V, sh, q + 1, 10, .5, .53, .3, .05, 0, .4, .3, .035, .8) + vincos(U, V, sh, q + 2, 9, .5, .8, .3, .09, .1, .8, .3, .045, .4) + fbm(sh, 5, 12, q, 3) * .2
    s = seam(V - .388, .003, .9) + stitch(V - .383, U, .002, 40) + seam(V - .90, .004); H[y, x] = h * .6 + s * 1.6; AO[y, x] = 1 - .05 * np.clip(-h, 0, 1) - .2 * np.clip(-s, 0, 1)
for n in ('pernaE', 'pernaD'):
    y, x, U, V, sh = cell(n); q = 70 + ord(n[-1]); h = vincos(U, V, sh, q, 12, .5, .72, .3, .10, P2, .3, .3, .035, .9) + vincos(U, V, sh, q + 1, 10, .5, .42, .3, .06, .5, .5, .3, .035, .7) + vincos(U, V, sh, q + 2, 8, .5, .42, .3, .06, -.5, .5, .3, .035, .7) + fbm(sh, 5, 7, q, 3) * .25
    s = seam(V - .925, .004, .9) + stitch(V - .918, U, .0025, 60) + sum(seam(U - (.5 + g * (.16 - .07 * V)), .004, .8) + stitch(U - (.5 + g * (.176 - .07 * V)), V, .004, 60) for g in (-1, 1)); H[y, x] = h * .7 + s * 1.6; AO[y, x] = 1 - .05 * np.clip(-h, 0, 1) - .2 * np.clip(-s, 0, 1); RO[y, x] = .74
y, x, U, V, sh = cell('meia'); rib = np.sin(U * sh[1] * 1.15) * .22; h = rib * (V > .10) + .5 * np.sin(U * sh[1] * .8) * .4 * (V < .10) + vincos(U, V, sh, 90, 12, .5, .92, .35, .03, 0, .15, .3, .03, .8) + vincos(U, V, sh, 91, 6, .5, .2, .3, .05, 0, .3, .3, .03, .35) + 1.2 * bp(.32, .16, V) * (np.abs(U - .75) < .13) * .3
s = seam(V - .10, .006, 1.2); H[y, x] = h * 1.7 + s * 2; AO[y, x] = 1 - .10 * np.clip(-rib * 4, 0, 1) - .25 * np.clip(-s, 0, 1); RO[y, x] = .92
y, x, U, V, sh = cell('chuteira'); q = (V * 2) % 1; g = np.random.RandomState(4).rand(*sh).astype(np.float32); g = cv2.GaussianBlur(g, (0, 0), 1.2); g = (g - g.mean()) / g.std()
h = g * .10 + (np.sin(U * 150 + V * 60) * np.sin(U * 150 - V * 60)) * .18 * sm(.45, .6, U) + vincos(U, V, sh, 95, 8, .66, .2, .06, .06, 1.2, .3, .12, .02, .35) * (V < .5); s = seam(q - (.12 + .3 * (U - .35) ** 2), .015, .8) * (U < .5) + seam(U - .30, .006, .6) + seam(q - .90, .02, 1.2)
cad = np.zeros(sh, np.float32)
for k in range(6): cx = .46 + k * .045; cad = np.maximum(cad, np.exp(-((U - cx) / .010) ** 2) * (q < .20))
H[y, x] = (h + cad * 2.4) * 2 + s * 2.2; AO[y, x] = np.clip(1 - .3 * np.clip(-s, 0, 1) - .15 * (q > .9), .5, 1); RO[y, x] = np.clip(.34 + .04 * g + .35 * cad, .2, .9)
y, x, U, V, sh = cell('luva'); pal = U > .5; g = np.random.RandomState(5).rand(*sh).astype(np.float32); h = np.where(pal, cv2.GaussianBlur(g, (0, 0), 1.0) * 1.2, 0) + sum(1.0 * bp(a, .035, (U * 2) % 1) for a in (.15, .38, .62, .85)) * (V > .45) * ~pal; s = seam(V - .20, .01, 1.2) + stitch(V - .17, U, .006, 40); H[y, x] = h * 1.6 + s * 2; AO[y, x] = 1 - .2 * np.clip(-s, 0, 1); RO[y, x] = np.where(pal, .9, .66)
y, x, U, V, sh = cell('gola'); H[y, x] = np.sin(U * sh[1] * 1.3) * .3 + (seam(V - .5, .05, 1.)) * 1.5; RO[y, x] = .88
y, x, U, V, sh = cell('sola'); H[y, x] = (np.sin(U * 40 + np.sin(V * 9)) > .3) * 1.5 + bp(.5, .1, V) * 2; RO[y, x] = .38
y, x, U, V, sh = cell('trava'); RO[y, x] = .32
g = np.random.RandomState(1).rand(S, S).astype(np.float32); H += (cv2.GaussianBlur(g, (0, 0), .7) - .5) * .35
Hs = cv2.GaussianBlur(H, (0, 0), 1.0); dx = cv2.Sobel(Hs, cv2.CV_32F, 1, 0, ksize=3) / 8; dy = cv2.Sobel(Hs, cv2.CV_32F, 0, 1, ksize=3) / 8; N = np.dstack([-dx * 2.4, dy * 2.4, np.ones_like(dx)]); N /= np.linalg.norm(N, axis=2, keepdims=True)
# soma as dobras assadas no Blender ao detalhe de costura e malha
if os.path.exists(RAWD + '/assado.npz'):
    Z = np.load(RAWD + '/assado.npz'); BN = Z['n'].astype(np.float32) * 2 - 1; T2 = BN.shape[0]; BN[..., :2] = np.clip(BN[..., :2] * 1.25, -.8, .8); BN[np.abs(BN).sum(2) < .2] = (0, 0, 1); N = cv2.resize(N.astype(np.float32), (T2, T2), interpolation=cv2.INTER_LINEAR); N = np.dstack([N[..., 0] + BN[..., 0], N[..., 1] + BN[..., 1], np.clip(BN[..., 2], .4, 1)]); N /= np.linalg.norm(N, axis=2, keepdims=True); BA = cv2.resize(cv2.GaussianBlur(Z['ao'].astype(np.float32), (0, 0), 1.6), (S, S)); AO *= np.clip(.30 + .70 * BA, .42, 1)
def sv(a, n, q): Image.fromarray(a).save(f'{OUT}/{n}.webp', quality=q, method=6); print(n, os.path.getsize(f'{OUT}/{n}.webp') // 1024, 'KB')
sv(((N * .5 + .5) * 255).round().astype(np.uint8), 'kit_normal', 88); AO = np.clip(AO, 0, 1.05) / 1.05
sv((np.dstack([AO, np.clip(RO, .04, 1), ME]) * 255).astype(np.uint8), 'kit_orm', 84)
cav = np.clip(.5 + (Hs - cv2.GaussianBlur(Hs, (0, 0), 9)) * .05, 0, 1); sh_ = np.clip(AO * (.82 + .36 * (cav - .5)) + .14, 0, 1); sv((np.dstack([sh_] * 3) * 255).astype(np.uint8), 'kit_sombra', 82)
r = np.random.RandomState(9); t = 256; g = np.tile(r.rand(t, t).astype(np.float32), (3, 3)); p = cv2.GaussianBlur(g, (0, 0), 1.2) - cv2.GaussianBlur(g, (0, 0), 2.6); p = p[t:2 * t, t:2 * t]; p /= p.std(); w = np.tile(p, (3, 3)); dx = cv2.Sobel(w, cv2.CV_32F, 1, 0, ksize=3)[t:2 * t, t:2 * t]; dy = cv2.Sobel(w, cv2.CV_32F, 0, 1, ksize=3)[t:2 * t, t:2 * t]; N = np.dstack([-dx * .10, dy * .10, np.ones_like(dx)]); N /= np.linalg.norm(N, axis=2, keepdims=True); sv(((N * .5 + .5) * 255).round().astype(np.uint8), 'pele_poros', 86)
