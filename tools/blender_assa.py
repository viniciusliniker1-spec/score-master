"""Score Master: assa no Blender (Cycles) as dobras do pano simulado e o sombreamento de contato, no atlas do uniforme."""
import bpy, os, json, sys, time
import numpy as np
from scipy.spatial import cKDTree
RAW = os.environ['RAW']; S = int(os.environ.get('TAM', '2048')); T0 = time.time(); bpy.ops.wm.open_mainfile(filepath=RAW + '/roupa.blend'); sc = bpy.context.scene
for o in list(sc.objects):
    if o.name.startswith('turb'): bpy.data.objects.remove(o); continue
    for m in list(o.modifiers): o.modifiers.remove(m)
co = bpy.data.objects['corpo']
if co.data.shape_keys: co.shape_key_clear()
sc.render.engine = 'CYCLES'; sc.cycles.samples = 1; sc.cycles.device = 'CPU'; w = bpy.data.worlds.new('w'); sc.world = w
def imagem(n, cor, s=S): i = bpy.data.images.new(n, s, s, float_buffer=True, is_data=True); i.generated_color = cor; return i
NO = imagem('no', (.5, .5, 1, 1)); AO = imagem('ao', (1, 1, 1, 1), S // 2)
def mat(o, i): m = bpy.data.materials.new(o.name); m.use_nodes = True; t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = i; m.node_tree.nodes.active = t; o.data.materials.clear(); o.data.materials.append(m)
def baixa(n):
    d = json.load(open(f'{RAW}/baixa_{n}.json')); P = np.array(d['p']).reshape(-1, 3); P = np.stack([P[:, 0], -P[:, 2], P[:, 1]], -1); U = np.array(d['u']).reshape(-1, 2); T = np.array(d['t']).reshape(-1, 3); H = np.array([tuple(v.co) for v in bpy.data.objects[n + '_fim'].data.vertices]); D, q = cKDTree(H).query(P); print(n, 'distância média ao pano', D.mean().round(5), D.max().round(4)); P = H[q]
    # solda as emendas de UV para a normal ser contínua
    k = {}; m = np.array([k.setdefault(tuple(np.round(p, 5)), len(k)) for p in P]); V = np.zeros((len(k), 3)); V[m] = P; T2 = m[T]; ok = np.array([len(set(t)) == 3 for t in T2]) & (np.abs(np.cross(np.c_[U[T[:, 1]] - U[T[:, 0]], 0 * T[:, 0]], np.c_[U[T[:, 2]] - U[T[:, 0]], 0 * T[:, 0]])[:, 2]) > 2e-7); me = bpy.data.meshes.new('b_' + n); me.from_pydata(V.tolist(), [], T2[ok].tolist()); o = bpy.data.objects.new('b_' + n, me); sc.collection.objects.link(o)
    for p in me.polygons: p.use_smooth = True
    uv = me.uv_layers.new(name='uv'); u = U[T[ok]].reshape(-1, 2).copy(); u[:, 1] = 1 - u[:, 1]; uv.data.foreach_set('uv', u.ravel().astype(np.float32)); return o
bk = sc.render.bake; bk.margin = 10; bk.use_clear = False
def assa(tipo, b, a, i, **k):
    for o in sc.objects: o.select_set(False)
    mat(b, i); b.select_set(True); bpy.context.view_layer.objects.active = b
    if a: a.select_set(True)
    bpy.ops.object.bake(type=tipo, use_clear=False, margin=10, **k)
L = {n: baixa(n) for n in ('camisa', 'calcao')}
for n, b in L.items(): 
    for o in sc.objects: o.hide_render = o not in (b, bpy.data.objects[n + '_fim'])
    assa('NORMAL', b, bpy.data.objects[n + '_fim'], NO, use_selected_to_active=True, cage_extrusion=.006, max_ray_distance=.014, normal_space='TANGENT'); print('normal', n, round(time.time() - T0))
sc.cycles.samples = 72; w.light_settings.distance = .22
for n, b in L.items():
    for o in sc.objects: o.hide_render = not (o is b or o.name in ('corpo', 'gola') or o.name == ('calcao_fim' if n == 'camisa' else 'camisa_fim'))
    assa('AO', b, None, AO); print('ao', n, round(time.time() - T0))
def arr(i): a = np.zeros(i.size[0] * i.size[1] * 4, np.float32); i.pixels.foreach_get(a); return a.reshape(i.size[1], i.size[0], 4)[::-1, :, :3]
np.savez(RAW + '/assado.npz', n=arr(NO).astype(np.float16), ao=arr(AO)[..., 0].astype(np.float16)); print('pronto', round(time.time() - T0))
