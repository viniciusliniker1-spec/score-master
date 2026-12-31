"""Score Master: ícones do aplicativo, desenhados por código (bola própria do jogo e traço do dedo)."""
import os, math
from PIL import Image, ImageDraw
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'icones'); os.makedirs(OUT, exist_ok=True); S = 2048
def icone(margem):
    im = Image.new('RGB', (S, S), '#0b1017'); d = ImageDraw.Draw(im); k = 1 - margem
    # faixas do gramado
    for i in range(7):
        if i % 2: d.polygon([(S * (i / 6 - .35), S), (S * ((i + 1) / 6 - .35), S), (S * ((i + 1) / 6 + .1), 0), (S * (i / 6 + .1), 0)], fill='#101826')
    P = lambda x, y: (S / 2 + (x - .5) * S * k, S / 2 + (y - .5) * S * k)
    pts = []
    for i in range(120): t = i / 119; a, b, c = (.27, .75), (.90, .66), (.70, .20); pts.append(P((1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1]))
    w = S * .075 * k
    for i, p in enumerate(pts): r = w * (.42 + .58 * (i / 119)) / 1.0 * .62; d.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill='#d7ff3e')
    # ponta da seta
    x, y = P(.70, .20); q = S * .125 * k; an = math.atan2(-.46, -.20)
    d.polygon([(x + math.cos(an) * q * 1.1, y + math.sin(an) * q * 1.1), (x + math.cos(an + 2.3) * q, y + math.sin(an + 2.3) * q), (x + math.cos(an - 2.3) * q, y + math.sin(an - 2.3) * q)], fill='#d7ff3e')
    # bola
    cx, cy = P(.31, .70); R = S * .215 * k; d.ellipse([cx - R * 1.09, cy - R * 1.09, cx + R * 1.09, cy + R * 1.09], fill='#0b1017'); d.ellipse([cx - R, cy - R, cx + R, cy + R], fill='#f6f8fa')
    def disco(px, py, r, sq=1, ang=0, cor='#0d1b2e', anel='#0d1b2e'):
        for rr, c in ((r, anel), (r * .78, '#f6f8fa'), (r * .56, cor)):
            pol = [(px + math.cos(t) * rr * sq * math.cos(ang) - math.sin(t) * rr * math.sin(ang), py + math.cos(t) * rr * sq * math.sin(ang) + math.sin(t) * rr * math.cos(ang)) for t in [i / 40 * 2 * math.pi for i in range(40)]]; d.polygon(pol, fill=c)
    disco(cx, cy, R * .36, cor='#0d1b2e', anel='#0d1b2e')
    for i in range(5): a = -math.pi / 2 + i * 2 * math.pi / 5; disco(cx + math.cos(a) * R * .76, cy + math.sin(a) * R * .76, R * .27, .5, a)
    return im
a = icone(.0); m = icone(.24)
for n, im, t in (('icone-512', a, 512), ('icone-192', a, 192), ('icone-180', a, 180), ('icone-mascara-512', m, 512)): im.resize((t, t), Image.LANCZOS).save(f'{OUT}/{n}.png', optimize=True)
