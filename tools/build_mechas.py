"""Score Master: textura de mechas de cabelo (8 colunas, raiz no alto). R brilho, G tom do fio, B sombra entre fios, A recorte."""
import numpy as np, cv2, os
from PIL import Image
TEX = os.environ.get('TEX', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'tex')); K = 4; W, H = 128, 512; rs = np.random.RandomState(5)
def coluna(tipo, n, seed):
    r = np.random.RandomState(seed); w, h = W * K, H * K; cor = np.full((h, w, 3), .42, np.float32); al = np.zeros((h, w), np.float32); t = np.linspace(0, 1, 90)
    for i in range(n):
        prof = i / n; x0 = r.uniform(.10, .90); fim = np.clip(r.normal(.86, .10), .5, .985) if tipo != 'ralo' else r.uniform(.45, .97); ponta = .5 + (x0 - .5) * r.uniform(.45, .95) + r.normal(0, .03); x = x0 + (ponta - x0) * t ** 1.6 + r.normal(0, .010) * np.sin(t * r.uniform(3, 7) + r.uniform(0, 6))
        if tipo == 'onda': x = x + .055 * np.sin(t * 13 + r.normal(0, .35)) * np.minimum(1, t * 4)
        if tipo == 'crespo': f = r.uniform(26, 44); x = x0 + r.normal(0, .10) * t + .055 * np.sin(t * f + r.uniform(0, 6.3)) + .03 * np.sin(t * f * 2.3 + r.uniform(0, 6.3)); fim = r.uniform(.5, .98)
        m = t <= fim; P = np.stack([np.clip(x[m], .03, .97) * w, t[m] * h], 1); g = r.uniform(.55, 1.0) * (.55 + .45 * prof); tom = r.uniform(.2, .9); esp = r.uniform(3.2, 6.4) * K / 2 * (1.25 if tipo == 'crespo' else 1)
        for a in range(len(P) - 1):
            u = t[a] / fim; e = max(1, int(round(esp * (1 - .75 * u ** 3)))); q0, q1 = tuple((P[a] * 8).astype(int)), tuple((P[a + 1] * 8).astype(int)); cv2.line(cor, q0, q1, (g, tom, .35 + .65 * prof), e, cv2.LINE_AA, 3); cv2.line(al, q0, q1, 1.0, e, cv2.LINE_AA, 3)
    return cor, al
def tranca(seed):
    w, h = W * K, H * K; Y, X = np.mgrid[0:h, 0:w].astype(np.float32); u = X / w * 2 - 1; v = Y / h * 9; cor = np.zeros((h, w, 3), np.float32); lado = np.where(u < 0, 0, .5); f = (v + lado + np.abs(u) * .55) % 1; gomo = np.sqrt(np.clip(1 - (2 * f - 1) ** 2, 0, 1)); fio = .5 + .5 * np.sin((f * 3 + np.abs(u) * 5) * 14); cor[..., 0] = np.clip(gomo * (.62 + .38 * fio) * np.sqrt(np.clip(1 - u ** 2, 0, 1)) + .05, 0, 1); cor[..., 1] = .5; cor[..., 2] = gomo; al = (np.abs(u) < .90 + .06 * gomo).astype(np.float32); return cor, al
C = [coluna('liso', 62, 1), coluna('liso', 54, 2), coluna('liso', 46, 3), coluna('ralo', 26, 4), coluna('onda', 54, 5), coluna('onda', 44, 6), coluna('crespo', 64, 7), tranca(8)]
cor = np.concatenate([c[0] for c in C], 1); al = np.concatenate([c[1] for c in C], 1); cor = cv2.resize(cor, (W * 8, H), interpolation=cv2.INTER_AREA); al = cv2.resize(al, (W * 8, H), interpolation=cv2.INTER_AREA)
b = cv2.GaussianBlur(cor * al[..., None], (0, 0), 6) / (cv2.GaussianBlur(al, (0, 0), 6)[..., None] + 1e-3); k = np.clip(al * 1.6, 0, 1)[..., None]; cor = cor * k + b * (1 - k)
Image.fromarray((np.dstack([np.clip(cor, 0, 1), np.clip(al, 0, 1)]) * 255).astype(np.uint8), 'RGBA').save(TEX + '/mechas.webp', quality=82, method=6, alpha_quality=80, exact=True); print('mechas', os.path.getsize(TEX + '/mechas.webp') // 1024, 'KB')
Image.fromarray((np.clip(cor * al[..., None], 0, 1) * 255).astype(np.uint8)).save('/tmp/mechas.jpg')
