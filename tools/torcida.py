"""Score Master: separa a cor da camisa (assada em magenta) numa máscara, para tingir a torcida por clube."""
import numpy as np, cv2, sys, os
from PIL import Image
im = np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(np.float32); r, g, b, a = [im[..., i] for i in range(4)]
m = np.clip((np.minimum(r, b) - g) / np.maximum(np.maximum(r, b), 1) * 2.2 - .25, 0, 1) * (a > 10); m = cv2.GaussianBlur(m, (0, 0), .7); l = np.maximum(r, b); cor = np.dstack([r, g, b]) * (1 - m[..., None]) + np.dstack([l] * 3) * m[..., None]
al = cv2.erode(np.clip(a, 0, 255), np.ones((3, 3), np.uint8)); bl = cv2.GaussianBlur(cor * (al[..., None] / 255), (0, 0), 5) / np.maximum(cv2.GaussianBlur(al / 255, (0, 0), 5), 1e-3)[..., None]; cor = np.where(al[..., None] > 200, cor, bl)
e = cv2.GaussianBlur(al, (0, 0), 2.2) / 255; cor = cor * (.42 + .58 * np.clip((e - .5) / .45, 0, 1))[..., None]
A = np.where(al < 110, 0, np.where(m > .5, 150, 255)); Image.fromarray(np.dstack([np.clip(cor * 1.12, 0, 255), A]).astype(np.uint8)).save(sys.argv[2], quality=82, method=6, exact=True); print(os.path.getsize(sys.argv[2]) // 1024, 'KB')
