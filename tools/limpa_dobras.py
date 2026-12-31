"""Score Master: tira do mapa de dobras (kit_normal) as manchas que o assado deixa onde a malha dobra sobre si.
Uso: python3 tools/limpa_dobras.py [entrada] [saida]. Rode uma vez depois de build_uniforme.py."""
import sys, os, numpy as np, cv2
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'tex', 'kit_normal.webp')
def limpa(I):
    x = I.astype(np.float32); base = cv2.medianBlur(I, 31).astype(np.float32); d = np.abs(x - base).max(2)
    forte = (d > 62).astype(np.uint8); medio = (d > 34).astype(np.uint8)
    n, L, S, _ = cv2.connectedComponentsWithStats(medio, connectivity=8); m = np.zeros(d.shape, np.uint8); q = 0
    for i in range(1, n):
        if 6 <= S[i, 4] <= 2600 and forte[L == i].any(): m[L == i] = 255; q += 1
    m = cv2.dilate(m, np.ones((5, 5), np.uint8)); return cv2.inpaint(I, m, 5, cv2.INPAINT_TELEA), q, (m > 0).mean()
if __name__ == '__main__':
    e = sys.argv[1] if len(sys.argv) > 1 else P; s = sys.argv[2] if len(sys.argv) > 2 else e; I = cv2.imread(e)
    O, q, f = limpa(I); cv2.imwrite(s, O, [cv2.IMWRITE_WEBP_QUALITY, 90]); print(f'dobras: {q} manchas, {f * 100:.1f}% da textura')
