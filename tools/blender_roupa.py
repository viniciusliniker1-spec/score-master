"""Score Master: costura camisa e calção em moldes planos, veste no corpo com a simulação de tecido do Blender,
gera meião, gola e barras, reduz a malha e assa dobras (normal) e sombreamento (AO) no atlas do uniforme.
Uso: RAW=pasta python3 blender_roupa.py   (precisa do módulo bpy)"""
import bpy, bmesh, os, sys, json, time
import numpy as np, cv2
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import delaunay_2d_cdt
from scipy.ndimage import gaussian_filter, maximum_filter, distance_transform_edt
RAW = os.environ['RAW']; TEX = os.environ.get('TEX', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'tex')); Q = float(os.environ.get('PASSO', '.0112')); FR = int(os.environ.get('QUADROS', '110')); T0 = time.time()
R = json.load(open(RAW + '/manifest.json'))['rect']; z = np.load(RAW + '/corpo.npz'); P = z['P'] * .1; F = z['F']; J = z['J'] * .1
B = lambda p: np.stack([p[..., 0], -p[..., 2], p[..., 1]], -1)      # jogo (y para cima) -> Blender (z para cima)
iB = lambda p: np.stack([p[..., 0], p[..., 2], -p[..., 1]], -1)
log = lambda *a: print(f'[{time.time() - T0:5.0f}s]', *a, flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
def malha(n, V, F, mat=None):
    me = bpy.data.meshes.new(n); me.from_pydata([tuple(map(float, v)) for v in V], [], [tuple(map(int, f)) for f in F]); me.update(); o = bpy.data.objects.new(n, me); sc.collection.objects.link(o)
    for p in me.polygons: p.use_smooth = True
    return o
usado = np.unique(F); mp = np.full(len(P), -1); mp[usado] = np.arange(len(usado)); CV = B(P[usado]); CF = mp[F]; corpo = malha('corpo', CV, CF); bvh = BVHTree.FromPolygons([tuple(v) for v in CV], [tuple(map(int, f)) for f in CF])
def colide(o, folga=.0035):
    m = o.modifiers.new('col', 'COLLISION'); o.collision.thickness_outer = folga; o.collision.thickness_inner = .02; o.collision.cloth_friction = 9; o.collision.damping = .4
colide(corpo)
# braços descem durante a simulação: as dobras nascem na pose em que o jogador vive
AB = np.stack([z['AE'], z['AD']], 1)[usado]; JB = B(J); GR = np.radians(float(os.environ.get('BRACO', '36'))); CP = CV.copy()
def gira(V, a, s): c = JB[9 if s > 0 else 20]; q = V - c; w = GR * s * a; return c + np.stack([q[:, 0] * np.cos(w) + q[:, 2] * np.sin(w), q[:, 1], -q[:, 0] * np.sin(w) + q[:, 2] * np.cos(w)], 1)
def posa(V, a2, inv=1): V = V + (gira(V, a2[:, 0] * 0 + inv, 1) - V) * a2[:, :1]; return V + (gira(V, a2[:, 0] * 0 + inv, -1) - V) * a2[:, 1:]
CP = posa(CV, AB); corpo.shape_key_add(name='Basis'); sk = corpo.shape_key_add(name='baixo'); sk.data.foreach_set('co', CP.ravel().astype(np.float32)); sk.value = 0
def anima():
    k = corpo.data.shape_keys.key_blocks['baixo']; k.value = 0; k.keyframe_insert('value', frame=int(FR * .18)); k.value = 1; k.keyframe_insert('value', frame=int(FR * .55))
def despoe(V, FA):
    from scipy.spatial import cKDTree
    # os mesmos pesos que o jogo vai usar (build_jogador.peca): assim a pose de braço baixo volta idêntica
    FTU = np.unique(z['FT']); KR = cKDTree(B(P[FTU])); AT_ = np.stack([z['AE'], z['AD']], 1)[FTU]; d, q = cKDTree(CP).query(V, 16); g = np.exp(-(d - d.min(1, keepdims=True)) ** 2 / (2 * .03 ** 2)); g /= g.sum(1, keepdims=True); a = (AB[q] * g[..., None]).sum(1); X = V.copy()
    sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
    def pesos(X):
        d, q = KR.query(X, 28); g = np.exp(-(d - d.min(1, keepdims=True)) ** 2 / (2 * .045 ** 2)) + 1e-9; g /= g.sum(1, keepdims=True); a = (AT_[q] * g[..., None]).sum(1)
        for i, sg in ((0, 1), (1, -1)):
            o, e = J[9 if sg > 0 else 20][:2], J[10 if sg > 0 else 21][:2]; e = e - o; e /= np.linalg.norm(e); n = np.array([-e[1], e[0]]) * sg; a[:, i] = np.where(X[:, 0] * sg > 0, FA, 0)
        return a
    for k in range(40):
        if k % 5 == 0 and k: a = a * .4 + pesos(X) * .6
        if k > 28: a = pesos(X) if k == 29 else a
        X += V - posa(X, a)
    return X
# ---- mapa de profundidade do corpo visto de frente
G = .005; gx = np.arange(-.62, .62, G); gh = np.arange(-.35, .85, G); yf = np.full((len(gh), len(gx)), np.nan); yb = yf.copy()
for i, h in enumerate(gh):
    for k, x in enumerate(gx):
        a = bvh.ray_cast(Vector((x, -1, h)), Vector((0, 1, 0)));
        if a[0] is None: continue
        b = bvh.ray_cast(Vector((x, 1, h)), Vector((0, -1, 0))); yf[i, k] = a[0].y; yb[i, k] = b[0].y
dentro = ~np.isnan(yf); mid = np.where(dentro, (yf + yb) / 2, 0); half = np.where(dentro, (yb - yf) / 2, 0); _, (ii, kk) = distance_transform_edt(~dentro, return_indices=True); mid = gaussian_filter(mid[ii, kk], 4); half = gaussian_filter(maximum_filter(half, 7) + .012, 2)
def am(M, x, h): return cv2.remap(M.astype(np.float32), ((x - gx[0]) / G).astype(np.float32).reshape(-1, 1), ((h - gh[0]) / G).astype(np.float32).reshape(-1, 1), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).ravel()
log('corpo pronto')
def curva(pts, n=0):
    """linha densa por pontos (Catmull-Rom)"""
    p = np.array(pts, float); q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); o = []
    for i in range(1, len(q) - 2):
        L = np.linalg.norm(q[i + 1] - q[i]); m = max(1, round(L / Q))
        for t in np.arange(m) / m: o.append(.5 * (2 * q[i] + (q[i + 1] - q[i - 1]) * t + (2 * q[i - 1] - 5 * q[i] + 4 * q[i + 1] - q[i + 2]) * t * t + (-q[i - 1] + 3 * q[i] - 3 * q[i + 1] + q[i + 2]) * t ** 3))
    o.append(p[-1]); return np.array(o)
def molde(contorno, internas, passo=Q):
    """triangula o contorno fechado com pontos em malha triangular e linhas internas obrigatórias"""
    pts = [tuple(p) for p in contorno]; n = len(pts); ed = [(i, (i + 1) % n) for i in range(n)]
    for l in internas:
        ids = []
        for p in l:
            d = np.linalg.norm(np.array(pts) - p, axis=1); k = int(d.argmin())
            if d[k] < passo * .35: ids.append(k)
            else: pts.append(tuple(p)); ids.append(len(pts) - 1)
        ed += [(a, b) for a, b in zip(ids, ids[1:]) if a != b]
    fix = np.array(pts); c = contorno.astype(np.float32); x0, y0 = contorno.min(0); x1, y1 = contorno.max(0); r = np.random.RandomState(2)
    for j, y in enumerate(np.arange(y0, y1, passo * .866)):
        for x in np.arange(x0 + (j % 2) * passo / 2, x1, passo):
            q = np.array([x, y]) + r.uniform(-.12, .12, 2) * passo
            if cv2.pointPolygonTest(c.reshape(-1, 1, 2), (float(q[0]), float(q[1])), True) > passo * .55 and np.linalg.norm(fix - q, axis=1).min() > passo * .62: pts.append(tuple(q))
    V, _, T, *_ = delaunay_2d_cdt([Vector(p) for p in pts], ed, [list(range(n))], 1, 1e-6); return np.array([tuple(v) for v in V]), np.array([t for t in T if len(t) == 3])
def seg(p, l):  # distância de pontos a uma linha
    d = np.full(len(p), 9.)
    for a, b in zip(l, l[1:]): v = b - a; t = np.clip(((p - a) @ v) / (v @ v + 1e-12), 0, 1); d = np.minimum(d, np.linalg.norm(p - a - t[:, None] * v, axis=1))
    return d
def veste(nome, V2, T, costuras, plano, larg):
    """frente e costas iguais, unidas nas costuras; começa por fora do corpo e tem o molde plano como repouso"""
    dc = seg(V2, costuras[0])
    for l in costuras[1:]: dc = np.minimum(dc, seg(V2, l))
    cost = dc < 1e-4; s = np.clip(dc / larg, 0, 1); k = np.sqrt(s * (2 - s)); m = am(mid, V2[:, 0], V2[:, 1]); d = am(half, V2[:, 0], V2[:, 1]) * k
    n = len(V2); ib = np.arange(n) + n; ib[cost] = np.arange(n)[cost]; liv = np.where(~cost)[0]; rm = np.full(2 * n, -1); rm[:n] = np.arange(n); rm[n + liv] = n + np.arange(len(liv)); ib = rm[ib]
    Vf = np.stack([V2[:, 0], m - d, V2[:, 1]], 1); Vb = np.stack([V2[:, 0], m + d, V2[:, 1]], 1)[liv]; tri = T.copy(); a = V2[tri]; ar = cr2(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); tri[ar < 0] = tri[ar < 0][:, ::-1]; TB = ib[tri][:, ::-1]
    o = malha(nome, np.vstack([Vf, Vb]), np.vstack([tri, TB])); W2 = plano(V2); r0 = np.stack([W2[:, 0], 0 * W2[:, 0] - .0, W2[:, 1]], 1); rest = np.vstack([r0, r0[liv]]); o.shape_key_add(name='Basis'); sk = o.shape_key_add(name='molde'); sk.data.foreach_set('co', rest.ravel().astype(np.float32)); sk.value = 0
    return o, dict(V2=np.vstack([V2, V2[liv]]), W2=np.vstack([W2, W2[liv]]), lado=np.r_[np.zeros(len(tri), int), np.ones(len(TB), int)], tri=np.vstack([tri, TB]), n=n, liv=liv)
def simula(o, pin=None, quad=FR, tens=14, dobra=.035, vento=0):
    m = o.modifiers.new('pano', 'CLOTH'); s = m.settings; s.quality = 9; s.mass = .16; s.tension_stiffness = tens; s.compression_stiffness = tens; s.shear_stiffness = 6; s.bending_stiffness = dobra; s.tension_damping = 6; s.compression_damping = 6; s.shear_damping = 6; s.bending_damping = .4; s.air_damping = 1.2; s.rest_shape_key = o.data.shape_keys.key_blocks['molde']
    c = m.collision_settings; c.distance_min = .0035; c.collision_quality = 4; c.use_self_collision = True; c.self_distance_min = .0025; c.self_friction = 4
    if pin is not None: g = o.vertex_groups.new(name='pin'); g.add([int(i) for i in pin], 1, 'REPLACE'); s.vertex_group_mass = 'pin'; s.pin_stiffness = 3
    m.point_cache.frame_start = 1; m.point_cache.frame_end = quad; sc.frame_end = quad
    for f in range(1, quad + 1): sc.frame_set(f); bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get(); e = o.evaluated_get(dg); me = e.to_mesh(); V = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', V); e.to_mesh_clear(); V = V.reshape(-1, 3); log(o.name, 'simulado', V.min(0).round(3), V.max(0).round(3)); return V
cr2 = lambda a, b: a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]
rect = lambda n, u, v: np.stack([R[n][0] + np.clip(u, 0, 1) * (R[n][2] - R[n][0]), R[n][1] + np.clip(v, 0, 1) * (R[n][3] - R[n][1])], -1)
esp = lambda l: np.array(l)[::-1] * [-1, 1]
OUT = {}
def congela(nome, V, info, uvf):
    """malha final em alta com UV por canto"""
    o = malha(nome, V, info['tri']); uv = o.data.uv_layers.new(name='uv'); U = np.concatenate([uvf(info['W2'][t], info['V2'][t], l) for t, l in zip(info['tri'], info['lado'])]); U[:, 1] = 1 - U[:, 1]; uv.data.foreach_set('uv', U.ravel().astype(np.float32)); return o
# ================= calção
cint = curva([(0, .212), (.09, .212), (.163, .206)]); lat = curva([(.163, .206), (.186, .11), (.208, .02), (.225, -.06), (.240, -.150)]); bar = curva([(.240, -.150), (.14, -.158), (.030, -.152)]); ent = curva([(.030, -.152), (.024, -.08), (.012, .005), (0, .022)])
meio = lambda *l: np.vstack([q[:-1] for q in l]); D = meio(cint, lat, bar, ent); cont = np.vstack([D, esp(np.vstack([D, [[0, .022]]]))[:-1]]); cont = cont[np.r_[True, np.linalg.norm(np.diff(cont, axis=0), axis=1) > 1e-5]]
V2, T2 = molde(cont, [np.stack([np.zeros(16), np.linspace(.022, .212, 16)], 1)])
def plano_cal(p):
    x, h = p[:, 0], p[:, 1]; w = np.interp(h, [-.15, -.05, .05, .12, .19, .212], [1.42, 1.40, 1.34, 1.30, 1.42, 1.44]); c = np.sign(x) * np.interp(h, [-.15, .02, .05], [.135, .11, 0]); f = np.interp(h, [.0, .06], [1, 0]); X = np.where(h < .06, (c + (x - c) * w) * f + x * w * (1 - f), x * w); return np.stack([X, h * 1.06], 1)
cal, ic = veste('calcao', V2, T2, [lat, esp(lat), ent, esp(ent)], plano_cal, .05)
pin = np.where((ic['V2'][:, 1] > .196))[0]; CO = np.array([tuple(v.co) for v in cal.data.vertices])
# cintura: franzida, colada ao corpo
for i in pin:
    x, y, h = CO[i]; cz = .0 + -.02; d = np.array([x, y - cz]); l = np.linalg.norm(d); d = d / max(l, 1e-6); hit = bvh.ray_cast(Vector((d[0] * .5, cz + d[1] * .5, h)), Vector((-d[0], -d[1], 0)))
    if hit[0] is not None: CO[i, 0], CO[i, 1] = hit[0].x + d[0] * .007, hit[0].y + d[1] * .007
cal.data.shape_keys.key_blocks['Basis'].data.foreach_set('co', CO.ravel().astype(np.float32)); cal.data.vertices.foreach_set('co', CO.ravel().astype(np.float32)); cal.data.update()
VC = simula(cal, pin)
def uv_cal(W, V, l):
    c = V.mean(0); S = 'E' if c[0] > 0 else 'D'; q = np.abs(W[:, 0]) / .345; u = np.where(True, (.5 * q if l == 0 else 1 - .5 * q), 0); v = (.232 - W[:, 1]) / (.232 + .172); return rect('perna' + S, u, v)
hc = congela('calcao_alto', VC, ic, uv_cal); bpy.data.objects.remove(cal); colide(hc, .003)
# ================= camisa
ax = J[10] - J[9]; jo = np.array([J[9][0], J[9][1]]); d2 = np.array([ax[0], ax[1]]); LB = np.linalg.norm(d2); d2 /= LB; n2 = np.array([-d2[1], d2[0]]); LM = .190
if n2[0] < 0: n2 = -n2
topo = curva([(.077, .713), (.125, .700), (.185, .680), tuple(jo + d2 * .015 + n2 * .078), tuple(jo + d2 * .10 + n2 * .077), tuple(jo + d2 * LM + n2 * .074)]); punho = curva([tuple(jo + d2 * LM + n2 * .074), tuple(jo + d2 * (LM + .003)), tuple(jo + d2 * LM - n2 * .069)]); axila = curva([tuple(jo + d2 * LM - n2 * .069), (.228, .447), (.208, .447), (.200, .39)]); lado = curva([(.200, .39), (.189, .28), (.194, .18), (.212, .06)])
barra = curva([(.212, .06), (.10, .052), (0, .050)]); gola = curva([(0, .640), (.030, .648), (.060, .674), (.077, .713)]); golac = curva([(0, .688), (.030, .691), (.058, .700), (.077, .713)]); cava = curva([(.181, .681), (.176, .62), (.178, .54), (.190, .485), (.208, .447)])
# a costura do ombro passa exatamente pelo ponto da cava
k = np.linalg.norm(topo - cava[0], axis=1).argmin(); cava[0] = topo[k]; k = np.linalg.norm(axila - cava[-1], axis=1).argmin(); cava[-1] = axila[k]
D = meio(topo, punho, axila, lado, barra); base = np.vstack([D, [[0, .050]], esp(D)[:]]);  # começa no ombro direito, termina no esquerdo
def fecha(g): c = np.vstack([base[:-0 or None], esp(g)[1:] if False else np.vstack([esp(g)[1:-1][::1]]), np.zeros((0, 2))]); return c
base = base[np.r_[True, np.linalg.norm(np.diff(base, axis=0), axis=1) > 1e-5]]
def contorno(g): # do ombro esquerdo (x<0) desce ao meio e sobe ao direito
    e = (g * [-1, 1])[::-1]; c = np.vstack([base, e[1:], g[1:-1]]); return c[np.r_[True, np.linalg.norm(np.diff(c, axis=0), axis=1) > 1e-5]]
def bico(p, h):  # largura do molde plano
    x, y = p[:, 0], p[:, 1]; tor = np.interp(y, [.05, .15, .28, .40, .50, .60, .70], [1.27, 1.31, 1.37, 1.37, 1.35, 1.21, 1.02]); a = np.sign(x) * np.maximum(0, 1); q = np.stack([np.abs(x), y], 1) - jo; t = q @ d2; c = q @ n2; m = np.clip((t + c * .0 + .01) / .06, 0, 1); m = m * m * (3 - 2 * m) * (y > .38); X = x * tor
    # manga: largura perpendicular ao braço aumenta
    ks = 1.05; o = jo * [np.interp(jo[1], [.5, .6], [1.3, 1.16]), 1]; S = o + t[:, None] * d2 * 1.03 + (c * ks)[:, None] * n2; X = X * (1 - m) + np.sign(x) * S[:, 0] * m; H = y * (1 - m) + S[:, 1] * m; return np.stack([X, .05 + (H - .05) * 1.045], 1)
Va, Ta = molde(contorno(gola), [cava, esp(cava), np.stack([np.zeros(52), np.linspace(.050, .640, 52)], 1)])
# as costas têm decote mais raso: completa a faixa entre as duas golas só atrás
g1 = gola; g2 = golac; faixa = np.vstack([(g2 * [-1, 1])[::-1], g2[1:-1], g1[::-1][0:], (g1 * [-1, 1])[1:-1]]); faixa = faixa[np.r_[True, np.linalg.norm(np.diff(faixa, axis=0), axis=1) > 1e-5]]; Vx, Tx = molde(faixa, [])
cam, im = veste('camisa', Va, Ta, [topo, esp(topo), np.vstack([axila, lado[1:]]), esp(np.vstack([axila, lado[1:]]))], lambda p: bico(p, 0), .06)
# solda a faixa de trás
VV = np.array([tuple(v.co) for v in cam.data.vertices]); RR = np.zeros(len(VV) * 3); cam.data.shape_keys.key_blocks['molde'].data.foreach_get('co', RR); RR = RR.reshape(-1, 3); atras = np.r_[np.where(np.isin(np.arange(im['n']), im['liv'], invert=True))[0], im['n'] + np.arange(len(im['liv']))]; Pa = im['V2'][atras]; ids = []; nv = []; nr = []; n2d = []
wx = bico(Vx, 0); mx = am(mid, Vx[:, 0], Vx[:, 1]); hx = am(half, Vx[:, 0], Vx[:, 1])
for i, p in enumerate(Vx):
    d = np.linalg.norm(Pa - p, axis=1); k = int(d.argmin())
    if d[k] < 1e-4: ids.append(int(atras[k]))
    else: ids.append(len(VV) + len(nv)); nv.append([p[0], mx[i] + hx[i], p[1]]); nr.append([wx[i, 0], 0, wx[i, 1]]); n2d.append(p)
ids = np.array(ids); a = Vx[Tx]; ar = cr2(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); Tx = Tx.copy(); Tx[ar > 0] = Tx[ar > 0][:, ::-1]; tri = np.vstack([im['tri'], ids[Tx]]); im['lado'] = np.r_[im['lado'], np.ones(len(Tx), int)]; im['V2'] = np.vstack([im['V2'], np.array(n2d).reshape(-1, 2)]); im['W2'] = np.vstack([im['W2'], np.array(nr).reshape(-1, 3)[:, [0, 2]]]); im['tri'] = tri
bpy.data.objects.remove(cam); cam = malha('camisa', np.vstack([VV, nv]), tri); cam.shape_key_add(name='Basis'); sk = cam.shape_key_add(name='molde'); sk.data.foreach_set('co', np.vstack([RR, nr]).ravel().astype(np.float32)); sk.value = 0; log('camisa', len(cam.data.vertices), 'vértices')
if os.environ.get('PARA'): bpy.ops.wm.save_as_mainfile(filepath=RAW + '/roupa.blend'); raise SystemExit
def agita(v):
    if 'turb' not in bpy.data.objects:
        bpy.ops.object.effector_add(type='TURBULENCE', location=(.1, -.3, .3)); e = bpy.context.object; e.name = 'turb'; e.field.size = .16; e.field.noise = 1; e.field.flow = 0
    e = bpy.data.objects['turb']; e.field.strength = v; e.keyframe_insert('field.strength', frame=int(FR * .55)); e.field.strength = 0; e.keyframe_insert('field.strength', frame=int(FR * .8))
agita(1.6); anima(); 
# quanto cada ponto obedece ao braço, medido no molde: 0 no tronco, 1 na manga
_p = np.abs(im['V2'][:, 0]); _c = np.interp(im['V2'][:, 1], cava[::-1, 1], cava[::-1, 0]); _d = np.where(im['V2'][:, 1] > .447, _p - _c, np.minimum(_p - .208, (im['V2'][:, 1] - .400) * .9)); FA = np.clip((_d + .022) / .075, 0, 1); FA = FA * FA * (3 - 2 * FA)
VS = despoe(simula(cam, quad=FR), FA)
# a volta para a pose de repouso amassa a costura do ombro: relaxa só essa faixa, preservando as dobras do resto
def relaxa(V, T, peso, n=14):
    from scipy.sparse import coo_matrix
    e = np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); e = np.vstack([e, e[:, ::-1]]); A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (len(V), len(V))).tocsr(); A.data[:] = 1; g = np.maximum(np.asarray(A.sum(1)), 1)
    for k in range(n): V = V + ((A @ V) / g - V) * peso[:, None] * (.6 if k % 2 == 0 else -.35 if k < n - 4 else .5)
    return V
_o = np.clip(1 - np.abs(FA - .5) / .62, 0, 1) * np.clip((im['V2'][:, 1] - .50) / .08, 0, 1); _x = np.clip(1.25 - np.hypot((np.abs(im['V2'][:, 0]) - .215) / .055, (im['V2'][:, 1] - .455) / .070), 0, 1); VS = relaxa(VS, im['tri'], np.clip(np.maximum(_o * 1.3, _x * 1.6), 0, 1))
XW = np.abs(im['W2'][im['V2'][:, 1] < .42][:, 0]).max() * 1.02
def uv_cam(W, V, l):
    c = V.mean(0); lin = np.interp(c[1], cava[::-1, 1], cava[::-1, 0]) if c[1] > .447 else (.2075 if c[1] > .402 else 9)
    if abs(c[0]) > lin:
        S = 'E' if c[0] > 0 else 'D'; q = np.stack([np.abs(V[:, 0]), V[:, 1]], 1) - jo; t = q @ d2 / LB; k = np.clip((q @ n2 + .084) / .170, 0, 1); u = .5 * k if l == 0 else 1 - .5 * k; u = u if S == 'E' else 1 - u; return rect('braco' + S, u, (t + .15) / 2.15)
    u = .5 + (W[:, 0] if l == 0 else -W[:, 0]) / (2 * XW); return rect('costas' if l else 'frente', u, (.716 - V[:, 1]) / (.716 - .048))
hs = congela('camisa_alto', VS, im, uv_cam); bpy.data.objects.remove(cam)
np.savez(RAW + '/pano_alto.npz', VS=VS, VC=VC, TS=im['tri'], TC=ic['tri'], XW=XW)
# ================= acabamento: barras dobradas, gola canelada, meião
def lacos(tri):
    from collections import Counter, defaultdict
    c = Counter(); d = {}
    for t in tri:
        for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): k = (min(a, b), max(a, b)); c[k] += 1; d[k] = (a, b)
    nx = {d[k][0]: d[k][1] for k, n in c.items() if n == 1}; ls = []; vi = set()
    for s0 in list(nx):
        if s0 in vi: continue
        l = [s0]; vi.add(s0); q = nx[s0]
        while q not in vi and q in nx: l.append(q); vi.add(q); q = nx[q]
        ls.append(np.array(l))
    return ls
def normais(V, T):
    n = np.zeros_like(V); a = V[T]; fn = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0])
    for k in range(3): np.add.at(n, T[:, k], fn)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
def uvs(o): u = np.zeros(len(o.data.loops) * 2, np.float32); o.data.uv_layers[0].data.foreach_get('uv', u); u = u.reshape(-1, 3, 2).copy(); u[..., 1] = 1 - u[..., 1]; return u
def barras(V, T, U, quais, dob=.003, esp_=.0036):
    """cada abertura ganha uma dobra para dentro: a borda deixa de parecer papel"""
    N = normais(V, T); V = [V]; TT = [T]; UU = [U]; n = len(V[0]); cu = {}
    for t, u in zip(T, U):
        for v, c in zip(t, u): cu.setdefault(int(v), c)
    for l in quais:
        L = V[0][l]; t = np.roll(L, -1, 0) - np.roll(L, 1, 0); t /= np.linalg.norm(t, axis=1, keepdims=True); I = np.cross(N[l], t); I = -I if (I * (L - V[0][l].mean(0))).sum() < 0 and False else I
        # direção do tecido para longe da abertura: usa os vizinhos internos
        viz = np.array([V[0][T[(T == v).any(1)]].reshape(-1, 3).mean(0) for v in l]) - L; viz -= (viz * N[l]).sum(1)[:, None] * N[l]; viz /= np.maximum(np.linalg.norm(viz, axis=1, keepdims=True), 1e-9)
        r1 = L - viz * .0015 - N[l] * esp_ * .5; r2 = L + viz * .001 - N[l] * esp_; K = len(l); b = n; V.append(np.vstack([r1, r2 + viz * dob])); n += 2 * K; anel = [l, b + np.arange(K), b + K + np.arange(K)]
        for i in range(2):
            for k in range(K):
                m = (k + 1) % K; a, c, d, e = anel[i][k], anel[i][m], anel[i + 1][m], anel[i + 1][k]; ua, uc = cu[int(l[k])], cu[int(l[m])]
                if np.abs(ua - uc).max() > .06: uc = ua
                TT.append(np.array([[c, a, e], [c, e, d]])); UU.append(np.array([[uc, ua, ua], [uc, ua, uc]]))
    return np.vstack(V), np.vstack(TT), np.vstack(UU)
def alisa(L, k): 
    for _ in range(k): L = L * .5 + .25 * (np.roll(L, 1, 0) + np.roll(L, -1, 0))
    return L
SAI = {}
US = uvs(hs); UC = uvs(hc); TS, TC = im['tri'], ic['tri']; ls = [l for l in lacos(TS) if len(l) > 6]; g = max(ls, key=lambda l: VS[l][:, 2].mean()); VS2 = VS.copy(); VS2[g] = alisa(VS[g], 14); viz_ = np.unique(TS[np.isin(TS, g).any(1)]); viz_ = viz_[~np.isin(viz_, g)]; VS2[viz_, 2] -= .004 * np.clip(np.abs(VS2[viz_, 0]) / .07, 0, 1)
for l in ls:
    if l is not g: VS2[l] = alisa(VS[l], 2)
SAI['camisa'] = barras(VS2, TS, US, [l for l in ls if l is not g]); lc = [l for l in lacos(TC) if len(l) > 6]; VC2 = VC.copy()
for l in lc: VC2[l] = alisa(VC[l], 2)
from scipy.spatial import cKDTree as _K; CAMFA = FA[_K(VS2).query(SAI['camisa'][0])[1]]
SAI['calcao'] = barras(VC2, TC, UC, [l for l in lc if VC[l][:, 2].mean() < .1])
# gola: canelado de 1,8 cm que sobe encostado ao pescoço
L = VS2[g]; k0 = np.argmin(L[:, 1] * 1 + np.abs(L[:, 0]) * .2) * 0 + int(np.argmax(L[:, 1])); L = np.roll(L, -k0, 0); gi = np.roll(g, -k0); c = np.r_[0, np.cumsum(np.linalg.norm(np.roll(L, -1, 0) - L, axis=1))]; K = 64; q = np.linspace(0, c[-1], K, endpoint=False); Lc = np.vstack([L, L[:1]]); L = np.stack([np.interp(q, c, Lc[:, i]) for i in range(3)], 1); L = alisa(L, 4); NS = normais(VS2, TS)[gi]; N = np.stack([np.interp(q, c, np.r_[NS[:, i], NS[0, i]]) for i in range(3)], 1); N = alisa(N, 6); N /= np.linalg.norm(N, axis=1, keepdims=True)
t = np.roll(L, -1, 0) - np.roll(L, 1, 0); t /= np.linalg.norm(t, axis=1, keepdims=True); I = np.cross(t, N); I = I if (I * (L.mean(0) + [0, 0, .06] - L)).sum() > 0 else -I; I = alisa(I, 4); I /= np.linalg.norm(I, axis=1, keepdims=True); pe = np.array([0, .012, .70]); kx = np.clip(np.abs(L[:, :1]) / .068, 0, 1) ** 2; I = I * (.75 - .55 * kx) + np.array([0, 0, 1.]) * (.38 + .62 * kx); I /= np.linalg.norm(I, axis=1, keepdims=True)
perf = [(-.006, .0010), (-.004, .0034), (.004, .0046), (.012, .0044), (.0165, .0030), (.0175, .0002), (.0150, -.0022), (.004, -.0030), (-.006, -.0040)]; an = [L + I * a + N * b for a, b in perf]; V = np.vstack(an); F_ = []; U = []
for i in range(len(perf) - 1):
    for k in range(K):
        m = (k + 1) % K; q4 = [i * K + k, i * K + m, (i + 1) * K + m, (i + 1) * K + k]; u = [(k / K, i / 8), ((k + 1) / K, i / 8), ((k + 1) / K, (i + 1) / 8), (k / K, (i + 1) / 8)]; F_ += [[q4[0], q4[1], q4[2]], [q4[0], q4[2], q4[3]]]; u = rect('gola', np.array([x[0] for x in u]), np.array([x[1] for x in u])); U += [u[[0, 1, 2]], u[[0, 2, 3]]]
F_ = np.array(F_); U = np.array(U)
if (np.cross(V[F_[K * 4, 1]] - V[F_[K * 4, 0]], V[F_[K * 4, 2]] - V[F_[K * 4, 0]]) * N[0]).sum() < 0: F_ = F_[:, ::-1]; U = U[:, ::-1]
SAI['gola'] = (V, F_, U)
# meião: anéis por raio a partir do eixo da perna, com punho dobrado e caneleira
Vm = []; Fm = []; Um = []; b0 = 0; K = 36
for S, (jk, jt) in dict(E=(16, 17), D=(27, 28)).items():
    a, c = JB[jk], JB[jt]; e3 = (c - a) / np.linalg.norm(c - a); e1 = np.array([0, -1, 0]) - e3 * (np.array([0, -1, 0]) @ e3); e1 /= np.linalg.norm(e1); e2 = np.cross(e3, e1); tt = np.concatenate([[.125, .098, .094, .099, .125, .150, .166, .174, .182], np.linspace(.21, 1.03, 26)]); fol = np.concatenate([[.0010, .0035, .0065, .0085, .0092, .0090, .0078, .0052, .0045], np.linspace(.0045, .0062, 26)]); an = np.arange(K) / K * 2 * np.pi; RR = np.zeros((len(tt), K))
    for i, q in enumerate(tt):
        o = a + (c - a) * q
        for k, w in enumerate(an): h = bvh.ray_cast(Vector(o), Vector(e1 * np.cos(w) + e2 * np.sin(w)), .16); RR[i, k] = h[3] if h[0] is not None else np.nan
    for i in range(len(tt)): m = np.isnan(RR[i]); RR[i][m] = np.nanmedian(RR[i])
    RS = gaussian_filter(RR, (1.0, .9), mode=('nearest', 'wrap')); RS = np.maximum(RS, RR - .001); r = np.random.RandomState(3 if S == 'E' else 4); ru = gaussian_filter(r.randn(len(tt), K), (.7, 2.5), mode=('nearest', 'wrap')); ru /= ru.std()
    can = np.exp(-((tt - .50) / .22) ** 4)[:, None] * np.clip(np.cos(an) * 1.5 - .2, 0, 1)[None]; torn = (np.exp(-((tt - .90) / .10) ** 2) + .25 * np.exp(-((tt - .30) / .12) ** 2))[:, None]
    RF = RS + fol[:, None] + can * .0055 + ru * torn * .0022; P3 = np.stack([a + (c - a) * q + (e1 * np.cos(w) + e2 * np.sin(w)) * RF[i, k] for i, q in enumerate(tt) for k, w in enumerate(an)]); Vm.append(P3)
    for i in range(len(tt) - 1):
        for k in range(K):
            m = (k + 1) % K; q4 = [i * K + k, i * K + m, (i + 1) * K + m, (i + 1) * K + k]; ku = ((k / K + .5) % 1, ((k + 1) / K + .5) % 1 or 1.); vv = lambda j: np.clip((tt[j] - .08) / .98, 0, 1); u = rect('meia', np.array([ku[0], ku[1], ku[1], ku[0]]), np.array([vv(i), vv(i), vv(i + 1), vv(i + 1)])); tr = [[0, 1, 2], [0, 2, 3]]; q4 = np.array(q4)
            for x in tr: Fm.append(q4[x] + b0); Um.append(u[x])
    b0 += len(P3)
Vm = np.vstack(Vm); Fm = np.array(Fm); Um = np.array(Um); f = Fm[K * 2 * 12]; w = np.cross(Vm[f[1]] - Vm[f[0]], Vm[f[2]] - Vm[f[0]]) @ (Vm[f[0]] - (JB[16] + JB[17]) / 2 * [1, 1, 0] - [0, 0, Vm[f[0]][2]])
if w < 0: Fm = Fm[:, ::-1]; Um = Um[:, ::-1]
SAI['meia'] = (Vm, Fm, Um)
np.savez(RAW + '/roupa.npz', FA=CAMFA, **{n + s: x for n, t in SAI.items() for s, x in zip(('.V', '.F', '.U'), (iB(t[0]) * 10, t[1], t[2]))}); 
for n in ('gola', 'meia'): malha(n, SAI[n][0], SAI[n][1])
malha('camisa_fim', SAI['camisa'][0], SAI['camisa'][1]); malha('calcao_fim', SAI['calcao'][0], SAI['calcao'][1]); bpy.ops.wm.save_as_mainfile(filepath=RAW + '/roupa.blend'); log('salvo', {n: (len(t[0]), len(t[1])) for n, t in SAI.items()})
