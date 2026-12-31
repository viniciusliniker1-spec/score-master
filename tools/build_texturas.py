"""Score Master: recorta e assa peles (rosto, mãos, braços, pernas), cabelos e olhos (CC0)."""
import sys, os, json, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, cv2
from PIL import Image
from mh import *
OUT = os.environ.get('TEX', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'tex')); os.makedirs(OUT, exist_ok=True)
RAW = os.environ.get('RAW', TRAB + 'out/jogador_raw')
MAPA = np.load(RAW + '/mapa_pele.npy'); man = json.load(open(RAW + '/manifest.json')); buf = open(RAW + '/raw.bin', 'rb').read()
def arr(n):
    o, c, t = man['arrays'][n]; return np.frombuffer(buf, t, c, o)
def save(im, n, q=86): Image.fromarray(im).save(f'{OUT}/{n}.webp', quality=q, method=6); print(n, os.path.getsize(f'{OUT}/{n}.webp') // 1024, 'KB')
# ---- peles
HU, HV = (.632, .998), (.145, .822); MU, MV = (.355, .77), (.005, .205); S = 1024
def crop(im, U, V):
    h, w = im.shape[:2]; return im[int((1 - V[1]) * h):int((1 - V[0]) * h), int(U[0] * w):int(U[1] * w)]
for age, a in (('young', 'jovem'), ('middleage', 'meia'), ('old', 'velho')):
    for e in ('african', 'asian', 'caucasian'):
        for g, gs in (('male', 'm'),):
            if a == 'velho' and gs == 'f' and e == 'asian': pass
            p = [x for x in glob.glob(f'{A}skins/{age}_{e}_{g}/*.png')][0]; im = np.array(Image.open(p).convert('RGB'))
            at = np.zeros((S, S, 3), np.uint8); at[:] = np.median(crop(im, (.75, .9), (.45, .5)).reshape(-1, 3), 0)
            at[:, :int(.55 * S)] = cv2.resize(crop(im, HU, HV), (int(.55 * S), S), interpolation=cv2.INTER_AREA)
            at[:int(.22 * S), int(.56 * S):int(.56 * S) + int(.43 * S)] = cv2.resize(crop(im, MU, MV), (int(.43 * S), int(.22 * S)), interpolation=cv2.INTER_AREA)
            h, w = im.shape[:2]; bm = cv2.remap(im, MAPA[..., 0] * w, (1 - MAPA[..., 1]) * h, cv2.INTER_AREA if False else cv2.INTER_LINEAR); ok = MAPA[..., 0] >= 0
            bl = cv2.GaussianBlur((bm * ok[..., None]).astype(np.float32), (0, 0), 6) / np.maximum(cv2.GaussianBlur(ok.astype(np.float32), (0, 0), 6), 1e-3)[..., None]; per = cv2.dilate(ok.astype(np.uint8), np.ones((9, 9))) > 0; at[per] = np.clip(bl[per], 0, 255); at[ok] = bm[ok]
            save(at, f'pele_{e[:2]}_{a}', 90 if a == 'jovem' else 84)
# ---- olhos
for c in ('brown', 'brownlight', 'green', 'blue', 'grey', 'deepblue'):
    p = f'{A}eyes/materials/{c}_eye.png'
    if not os.path.exists(p): p = R + f'eyes/materials/{c}_eye.png'
    im = np.array(Image.open(p).convert('RGB'))
    if c == 'brown': im = (np.clip((im.astype(np.float32) @ np.array([[.62, .30, .20], [.30, .50, .28], [.08, .16, .48]], np.float32)) * 1.06, 0, 255)).astype(np.uint8)
    save(cv2.resize(im, (440, 440), interpolation=cv2.INTER_AREA), 'olho_' + c, 84)
# ---- cabelos: luminância + alfa, mais uma faixa fixa com sobrancelhas e cílios
def part_uv(n): return arr(n + '.uv').reshape(-1, 2) / 16384
strip = np.zeros((128, 896, 4), np.uint8); cells = {}
items = [(f'sob_{k}', f'eyebrows/eyebrow{k:03d}/eyebrow{k:03d}.png') for k in (1, 2, 4, 6, 8, 10)] + [('cilios', 'eyelashes/eyelashes01/eyelashes01.png')]
for i, (n, f) in enumerate(items):
    uv = part_uv(n); im = np.array(Image.open(A + f).convert('RGBA')); h, w = im.shape[:2]; lo, hi = uv.min(0) - .01, uv.max(0) + .01; lo = np.clip(lo, 0, 1); hi = np.clip(hi, 0, 1)
    c = im[int(lo[1] * h):int(np.ceil(hi[1] * h)), int(lo[0] * w):int(np.ceil(hi[0] * w))]; strip[4:124, i * 128 + 4:i * 128 + 124] = cv2.resize(c, (120, 120), interpolation=cv2.INTER_AREA)
    cells[n] = [float(lo[0]), float(lo[1]), float(hi[0]), float(hi[1]), i]
def hairtex(n, im):
    H = 896; o = np.zeros((H + 128, H, 4), np.uint8)
    if im is not None:
        im = im.astype(np.float32); al = im[..., 3:] / 255; rgb = im[..., :3]
        # espalha a cor para fora do alfa (evita borda clara)
        b = cv2.GaussianBlur(rgb * al, (0, 0), 12) / np.maximum(cv2.GaussianBlur(al[..., 0], (0, 0), 12), 1e-3)[..., None]; rgb = rgb * al + b * (1 - al)
        l = rgb @ np.array([.3, .59, .11], np.float32); m = l[al[..., 0] > .5]; l = np.clip((l - m.mean()) / (m.std() * 5.2) + .55, .05, 1) * 255
        o[:H, :H, :3] = cv2.resize(l, (H, H), interpolation=cv2.INTER_AREA)[..., None]; o[:H, :H, 3] = cv2.resize(im[..., 3], (H, H), interpolation=cv2.INTER_AREA)
    s = strip.astype(np.float32); s[..., :3] = (s[..., :3].mean(-1, keepdims=True) * .5 + 60); o[H:] = np.clip(s, 0, 255); return o
save(hairtex('', None), 'cab_nada', 78)
json.dump(cells, open(RAW + '/cells.json', 'w'))
# ---- máscaras do rosto (R barba, G bochecha/sardas, B pintura) e couro cabeludo
z = np.load(RAW + '/refs.npz'); P = z['m']
def raster(part, size, channels):
    uv = part_uv(part) * size; tri = arr(part + '.tri').reshape(-1, 3); rv = arr(part + '.rv'); out = np.zeros((size, size, channels.shape[1]), np.float32); cov = np.zeros((size, size), bool); C = channels[rv]
    for t in tri:
        p = uv[t]; x0, y0 = np.floor(p.min(0)).astype(int) - 1; x1, y1 = np.ceil(p.max(0)).astype(int) + 2; x0 = max(x0, 0); y0 = max(y0, 0); x1 = min(x1, size); y1 = min(y1, size)
        if x1 <= x0 or y1 <= y0: continue
        X, Y = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); a, b, c = p; d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
        if abs(d) < 1e-9: continue
        w1 = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / d; w2 = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / d; w0 = 1 - w1 - w2; m = (w0 > -.15) & (w1 > -.15) & (w2 > -.15)
        out[y0:y1, x0:x1][m] = (w0[..., None] * C[t[0]] + w1[..., None] * C[t[1]] + w2[..., None] * C[t[2]])[m]; cov[y0:y1, x0:x1] |= m
    return out, cov
used = None
def partpos(part):
    q = man['q'] * 10; B = arr('base').reshape(-1, 3) * q; mo = arr('morphs').reshape(len(man['morphs']), -1, 3); w = {'m.young': 1, 'm.young.caucasian': .5, 'm.young.african': .5, 'm.young.forte': .35}
    PB = B.astype(np.float64).copy()
    for k, v in w.items(): PB += mo[man['morphs'].index(k)] * q * v
    i = arr(part + '.idx').reshape(-1, 3); ww = arr(part + '.w').reshape(-1, 2) / 16384; ww = np.c_[ww, 1 - ww.sum(1)]; return (PB[i] * ww[:, :, None]).sum(1) + arr(part + '.offm').reshape(-1, 3) * q
hp = partpos('cabeca'); pos, cov = raster('cabeca', 512, hp); x, y, zz = np.abs(pos[..., 0]), pos[..., 1], pos[..., 2]
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
ey = P[14598:14670].mean(0); my = joint(P, 'mouth')[1]; mou = my + .04
print('olho', ey, 'boca', my)
jawtop = 7.78 + .55 * sm(.35, .85, x)
beard = (1 - sm(jawtop - .06, jawtop + .10, y)) * sm(7.12, 7.36, y) * sm(.55, .85, zz + .0)
mous = np.exp(-((y - (mou + .10)) / .055) ** 2) * (1 - sm(.27, .36, x)) * (zz > 1.4)
lips = np.exp(-((y - (mou - .045)) / .075) ** 2) * (1 - sm(.24, .3, x)) * (zz > 1.4)
beard = np.clip(np.maximum(beard, mous) * (1 - lips), 0, 1)
side = np.exp(-((x - .80) / .07) ** 2) * sm(7.75, 7.95, y) * (1 - sm(8.3, 8.5, y)) * (np.abs(zz - .85) < .3); beard = np.maximum(beard, side * .8)
chk = np.exp(-(((x - .42) / .2) ** 2 + ((y - (ey[1] - .30)) / .14) ** 2)) * (zz > 1.0) + np.exp(-((x / .13) ** 2 + ((y - ey[1] + .22) / .18) ** 2)) * (zz > 1.3)
hl = 9.02 - .30 * sm(.30, .62, x) * 0 - .50 * sm(1.25, .95, zz) - .75 * sm(.55, .15, zz)   # linha do cabelo: testa alta, desce atrás da orelha
scalp = sm(hl - .05, hl + .07, y + .03 * np.sin(pos[..., 0] * 23) + .02 * np.sin(pos[..., 0] * 51 + 1))
o = np.zeros((512, 512, 3), np.uint8); o[..., 0] = beard * 255; o[..., 1] = np.clip(chk, 0, 1) * 255; o[..., 2] = scalp * 255; o[~cov] = 0
o = cv2.GaussianBlur(o, (0, 0), 1.2); save(o, 'mascara', 84)

