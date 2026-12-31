"""Score Master: sombreamento de contato da pele (olhos, nariz, orelhas, queixo, dedos) assado no Blender com a roupa vestida."""
import bpy, os, json
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
RAW = os.environ['RAW']; TEX = os.environ.get('TEX', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'tex')); m = json.load(open(RAW + '/manifest.json')); raw = open(RAW + '/raw.bin', 'rb').read(); z = np.load(RAW + '/refs.npz'); RM, us = z['m'], z['usados']
def get(n): o, c, t = m['arrays'][n]; return np.frombuffer(raw, t, c, o)
bpy.ops.wm.open_mainfile(filepath=RAW + '/roupa.blend'); sc = bpy.context.scene
for o in list(sc.objects):
    if o.type != 'MESH' or o.name not in ('camisa_fim', 'calcao_fim', 'gola', 'meia'): bpy.data.objects.remove(o)
im = bpy.data.images.new('ao', 1024, 1024, float_buffer=True, is_data=True); im.generated_color = (1, 1, 1, 1)
def peca(n, alvo=True):
    ix = get(n + '.idx').reshape(-1, 3); w = get(n + '.w').reshape(-1, 2) / 16384; W = np.c_[w, 1 - w.sum(1)]; P = (RM[us[ix]] * W[..., None]).sum(1) + get(n + '.offm').reshape(-1, 3) * 2e-3; P = P[get(n + '.rv')] * .1; V = np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1); U = get(n + '.uv').reshape(-1, 2) / 16384; T = get(n + '.tri').reshape(-1, 3); k = {}; mp = np.array([k.setdefault(tuple(np.round(p, 5)), len(k)) for p in V]); X = np.zeros((len(k), 3)); X[mp] = V; T2 = mp[T]; ok = np.array([len(set(t)) == 3 for t in T2]); me = bpy.data.meshes.new(n); me.from_pydata(X.tolist(), [], T2[ok].tolist()); o = bpy.data.objects.new(n, me); sc.collection.objects.link(o)
    for p in me.polygons: p.use_smooth = True
    l = me.uv_layers.new(name='uv'); u = U[T[ok]].reshape(-1, 2).copy(); u[:, 1] = 1 - u[:, 1]; l.data.foreach_set('uv', u.ravel().astype(np.float32)); mt = bpy.data.materials.new(n); mt.use_nodes = True; t = mt.node_tree.nodes.new('ShaderNodeTexImage'); t.image = im; mt.node_tree.nodes.active = t; me.materials.append(mt); return o
O = [peca(n) for n in ('cabeca', 'olhos', 'maos', 'bracos', 'pernas', 'colo')]; sc.render.engine = 'CYCLES'; sc.cycles.samples = 96; w = bpy.data.worlds.new('w'); sc.world = w; w.light_settings.distance = .10
for o in O:
    for q in sc.objects: q.select_set(False)
    o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.bake(type='AO', use_clear=False, margin=8)
a = np.zeros(1024 * 1024 * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(1024, 1024, 4)[::-1, :, 0]; a = gaussian_filter(a, 1.4); a = np.clip(a, .0, 1); L = np.clip(.40 + .62 * a, 0, 1); C = np.dstack([np.clip(L ** .80 + .03, 0, 1), L, np.clip(L * 1.0, 0, 1)])   # sombra quente: o vermelho vaza
Image.fromarray((C * 255).astype(np.uint8)).resize((512, 512), Image.LANCZOS).save(TEX + '/pele_ao.webp', quality=86, method=6); print('pele_ao', os.path.getsize(TEX + '/pele_ao.webp') // 1024, 'KB')
