"""her.py out.bin : welds the mask and the head within, sorts them into parts and traces how much light reaches every point."""
import bpy, bmesh, sys, os, json, struct, math, numpy as np
OUT = sys.argv[1]; SRC = os.path.join(os.path.dirname(__file__), '../../legacy/models/')
def load(f):
    bpy.ops.import_scene.gltf(filepath=SRC + f); o = [o for o in bpy.context.selected_objects if o.type == 'MESH'][0]
    bpy.context.view_layer.update(); o.data.transform(o.matrix_world); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-3); bmesh.ops.triangulate(bm, faces=bm.faces); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.verts.ensure_lookup_table(); bm.verts.index_update()
    isl = np.full(len(bm.verts), -1); k = 0
    for v in bm.verts:
        if isl[v.index] >= 0: continue
        st = [v]; isl[v.index] = k
        while st:
            for e in st.pop().link_edges:
                for b in e.verts:
                    if isl[b.index] < 0: isl[b.index] = k; st.append(b)
        k += 1
    V = np.array([v.co[:] for v in bm.verts]); F = np.array([[v.index for v in f.verts] for f in bm.faces]); bm.free(); return V, F, isl
bpy.ops.wm.read_factory_settings(use_empty=True)
A, B = load('mask3.gltf'), load('Taj.gltf'); bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete()
# blender axes (x, y back, z up) to the stage (x, up, towards the lens), then the sizes the first release used
def stage(V, s, move): return np.stack([V[:, 0], V[:, 2], -V[:, 1]], -1) * s + np.array(move)
Vm = stage(A[0], .15, (0, -5, 7)); Vf = stage(B[0], .1, (0, 0, 0)); Vf = Vf * np.array([-1, 1, -1])       # the head was turned to face the lens
part = np.select([A[2] == 0, A[2] == 1, np.isin(A[2], (3, 4))], [0, 1, 2], 3)                              # body, bust, eyes, metal
def outward(V, F, isl):
    F = F.copy()
    for k in np.unique(isl):
        m = isl[F[:, 0]] == k; t = V[F[m]]; c = V[isl == k].mean(0); vol = np.einsum('ij,ij->i', t[:, 0] - c, np.cross(t[:, 1] - c, t[:, 2] - c)).sum()
        if vol < 0: F[m] = F[m][:, ::-1]
    return F
Fm, Ff = outward(Vm, A[1], A[2]), outward(Vf, B[1], B[2])
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'OPTIX'; pr.get_devices(); sc.cycles.device = 'GPU'; sc.cycles.samples = 512
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1)
def ao(V, F, dist):
    me = bpy.data.meshes.new('m'); me.from_pydata(V.tolist(), [], F.tolist()); me.update(); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); o = bpy.data.objects.new('m', me); sc.collection.objects.link(o); m = bpy.data.materials.new('m'); m.use_nodes = True; me.materials.append(m)
    w.light_settings.distance = dist; ca = me.color_attributes.new('ao', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = ca; bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.bake(type='AO', target='VERTEX_COLORS'); c = np.empty(len(V) * 4, 'f'); me.color_attributes['ao'].data.foreach_get('color', c); bpy.data.objects.remove(o); return c.reshape(-1, 4)[:, 0]
wide = [ao(Vm, Fm, 60), ao(Vf, Ff, 60)]; tight = [ao(Vm, Fm, 3.2), ao(Vf, Ff, 2.5)]
print('mask', len(Vm), len(Fm), Vm.min(0).round(1), Vm.max(0).round(1), 'face', len(Vf), len(Ff), Vf.min(0).round(1), Vf.max(0).round(1), 'ao', [np.percentile(a, [5, 50, 95]).round(2).tolist() for a in wide + tight])
head, blob = [], b''
for V, F, p, a, t in ((Vm, Fm, part, wide[0], tight[0]), (Vf, Ff, np.full(len(Vf), 4), wide[1], tight[1])):
    lo, hi = V.min(0), V.max(0); head.append(dict(v=len(V), f=len(F), lo=lo.tolist(), hi=hi.tolist()))
    blob += ((V - lo) / (hi - lo) * 65535 + .5).astype('<u2').tobytes() + F.astype('<u2').tobytes(); blob += b'\0' * (-len(blob) % 4)
    blob += np.stack([np.clip(a * 255, 0, 255), np.clip(t * 255, 0, 255), p * 60, 0 * p], -1).astype('u1').tobytes()
j = json.dumps(head).encode(); j += b' ' * (-len(j) % 4); open(OUT, 'wb').write(struct.pack('<I', len(j)) + j + blob); print('bytes', os.path.getsize(OUT))
