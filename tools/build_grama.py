"""Score Master: textura de grama repetível (cor e relevo), desenhada folha por folha."""
import numpy as np, cv2, os
from PIL import Image
OUT = os.environ.get('TEX', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'tex')); S = 1024; r = np.random.RandomState(5)
c = np.zeros((S, S, 3), np.float32); c[:] = (30, 52, 18); h = np.zeros((S, S), np.float32)
def folha(cam, x, y, a, L, w, cor, alt):
    n = 5; cur = r.uniform(-.5, .5); p = []; px, py, an = x, y, a
    for i in range(n): p.append((px, py)); px += np.cos(an) * L / n; py += np.sin(an) * L / n; an += cur / n
    e, d = [], []
    for i, (qx, qy) in enumerate(p): k = w * (1 - i / (n - .6)); nx, ny = -np.sin(a), np.cos(a); e.append((qx + nx * k, qy + ny * k)); d.append((qx - nx * k, qy - ny * k))
    P = np.array(e + d[::-1])
    for ox in (-S, 0, S):
        for oy in (-S, 0, S):
            Q = P + (ox, oy)
            if Q[:, 0].max() < 0 or Q[:, 0].min() > S or Q[:, 1].max() < 0 or Q[:, 1].min() > S: continue
            q = np.round(Q * 8).astype(np.int32); cv2.fillPoly(c, [q], cor, cv2.LINE_AA, 3); cv2.fillPoly(h, [q], alt, cv2.LINE_AA, 3)
N = 26000
for i in range(N):
    k = i / N; b = .45 + .75 * k + r.normal() * .09; t = r.uniform(); cor = np.array([74 + 34 * t, 128 + 24 * t, 40 + 14 * t]) * b
    if r.uniform() < .02: cor = np.array([150, 146, 84]) * b
    folha(c, r.uniform(0, S), r.uniform(0, S), r.uniform(0, 2 * np.pi) if r.uniform() < .55 else -np.pi / 2 + r.normal() * .5, r.uniform(16, 34), r.uniform(1.3, 2.5), tuple(float(v) for v in cor), float(k + r.uniform(-.1, .1)))
c = np.clip(c, 0, 255); m = cv2.GaussianBlur(np.tile(c, (3, 3, 1)), (0, 0), 90)[S:2 * S, S:2 * S]; c = np.clip(c - m + m.mean((0, 1)), 0, 255)
T = np.tile(cv2.GaussianBlur(h, (0, 0), 1.0), (3, 3)); dx = cv2.Sobel(T, cv2.CV_32F, 1, 0, ksize=3)[S:2 * S, S:2 * S]; dy = cv2.Sobel(T, cv2.CV_32F, 0, 1, ksize=3)[S:2 * S, S:2 * S]
o = np.dstack([c[..., 1], np.clip(128 - dx * 70, 0, 255), np.clip(128 - dy * 70, 0, 255)])   # R: claridade, G/B: inclinação
Image.fromarray(o.astype(np.uint8)).resize((1024, 1024)).save(OUT + '/grama.webp', quality=80, method=6); print('grama', os.path.getsize(OUT + '/grama.webp') // 1024, 'KB', c.mean((0, 1)))
# tufo para perto da câmera (alfa)
W, H = 256, 128; t4 = np.zeros((H * 4, W * 4, 4), np.uint8)
for i in range(150):
    x = r.uniform(.04, .96) * W * 4; L = r.uniform(.35, .95) * H * 4 * (1 - abs(x / (W * 4) - .5) * .5); b = r.uniform(-.35, .35) * L; w = r.uniform(5, 11); k = r.uniform(.55, 1.05); cor = (int(82 * k), int(140 * k), int(46 * k), 255); pts = []
    for s in np.linspace(0, 1, 7): pts.append((x + b * s * s - w * (1 - s), H * 4 - L * s))
    for s in np.linspace(1, 0, 7): pts.append((x + b * s * s + w * (1 - s), H * 4 - L * s))
    cv2.fillPoly(t4, [np.array(pts, np.int32)], cor, cv2.LINE_AA)
t4 = cv2.resize(t4, (W, H), interpolation=cv2.INTER_AREA); a = t4[..., 3:].astype(np.float32) / 255; rgb = np.where(a > .02, t4[..., :3] / np.maximum(a, .02), (70, 120, 40)); Image.fromarray(np.dstack([np.clip(rgb, 0, 255), a * 255]).astype(np.uint8)).save(OUT + '/tufo.webp', quality=82, method=6, exact=True)
