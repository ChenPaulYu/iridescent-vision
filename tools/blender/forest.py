"""forest.py out.bin : grows one tile of the root forest, lights it with Cycles and packs it for the browser.

The tile repeats: DEPTH metres along the passage (three curtains) and HEIGHT metres upward. Every strand is stored as a
centre line; each ring point carries a radius byte and two light bytes (light in the passage, open sky). src/forest/tubes.ts
rebuilds exactly the same rings, so the order and the ring basis here and there must agree.
"""
import bpy, os, sys, json, struct, numpy as np
OUT = sys.argv[1]; FAST = len(sys.argv) > 2
rng = np.random.default_rng(29)
DEPTH, HEIGHT, CURT = 9.0, 4.8, 3
TAU = 2 * np.pi; H0, H1 = .78, 3.86                     # foot and crown of each opening
GATE = np.array([[1.5, .74], [4.5, .66], [7.5, .70]])     # depth and half width of the three curtains

def width(h, y):
    u = np.clip((np.mod(h, HEIGHT) - H0) / (H1 - H0), 0, 1)
    shape = np.sin(np.pi * u ** .82) ** 1.25
    d = np.abs(np.mod(y[..., None] - GATE[:, 0] + DEPTH / 2, DEPTH) - DEPTH / 2); g = np.exp(-(d / .62) ** 2)
    w = (g * GATE[:, 1]).sum(-1) + (1 - np.clip(g.sum(-1), 0, 1)) * .78      # a little roomier between the curtains
    return w * shape
def waves(h, k, amp):                                     # sway that repeats with the tile
    out = np.zeros((k, h.shape[-1]))
    for n, a in ((1, .8), (2, .7), (3, .5), (5, .28), (8, .14), (13, .05)):
        out += a * np.sin(TAU * n * h / HEIGHT + rng.uniform(0, TAU, (k, 1))) * rng.uniform(.4, 1.2, (k, 1))
    return out * amp[:, None]
def flow(x0, y0, h, ax, ay):
    """lines pushed apart by the opening and drawn together where it closes"""
    a = np.abs(x0)[:, None]; hm = np.mod(h, HEIGHT); w = width(h, np.broadcast_to(y0[:, None], h.shape))
    foot = np.exp(-(np.minimum(hm, HEIGHT - hm) / .80) ** 2)          # 1 where the curtain is closed
    gather = 1 - .62 * foot * np.exp(-(a / .55) ** 1.5)
    x = np.sign(x0)[:, None] * np.sqrt((a * gather) ** 2 + w ** 2 * np.exp(-a * 1.9)) + ax
    y = y0[:, None] + ay + .16 * np.sin(TAU * h / HEIGHT + x0[:, None] * 3) * np.exp(-a)
    return np.stack([x, y, h], -1)
def side(k, lo, hi, p=1.): return np.where(np.arange(k) % 2 == 0, 1, -1) * (lo + (hi - lo) * rng.random(k) ** p)

S = []            # strands: dict(p=(n,3), r=(n,), ring=int, kind=int, closed=bool)
def add(P, R, ring, kind, closed):
    for p, r in zip(P, R): S.append(dict(p=p, r=np.broadcast_to(r, (len(p),)).astype(float), ring=ring, kind=kind, closed=closed))
# 0 trunks: each curtain is framed by a few old ones, more stand behind
n = 97; h = np.linspace(0, HEIGHT, n)[None]
y = np.concatenate([GATE[np.repeat(np.arange(3), 13), 0] + rng.normal(0, .20, 39), rng.uniform(0, DEPTH, 18)])
x = np.concatenate([np.tile([.10, -.14, .34, -.30, .62, -.70, 1.0, -1.1, 1.45, -1.6, 2.1, -2.2, 2.9], 3) + rng.normal(0, .07, 39), side(18, 1.6, 4.8, .8)])
k = len(y); r = np.where(np.abs(x) < .8, rng.uniform(.045, .105, k), rng.uniform(.08, .23, k)); r[rng.random(k) < .25] *= .55
add(flow(x, y, h.repeat(k, 0), waves(h, k, rng.uniform(.015, .04, k)), waves(h, k, rng.uniform(.02, .05, k))), r[:, None] * (1 + .16 * waves(h, k, np.ones(k))), 18, 0, True)
# 1 ropes: several roots that twist round one another, as in old banyans
n = 65; h = np.linspace(0, HEIGHT, n)[None]
for _ in range(38):
    m = rng.integers(3, 7); c = side(1, .12, 3.4, 1.4) * rng.choice([-1, 1]); yy = np.array([GATE[rng.integers(3), 0] + rng.normal(0, .35) if rng.random() < .6 else rng.uniform(0, DEPTH)])
    base = flow(c, yy, h, waves(h, 1, np.array([.020])), waves(h, 1, np.array([.03])))[0]; tw = rng.choice([-1, 1]) * rng.integers(1, 3); ph = rng.uniform(0, TAU)
    for j in range(m):
        rr = rng.uniform(.011, .034); a = TAU * (j / m + tw * h[0] / HEIGHT) + ph + .5 * np.sin(TAU * h[0] / HEIGHT * 2 + j); d = .026 + rr * .9 + .012 * np.sin(TAU * 3 * h[0] / HEIGHT + j * 2)
        add((base + np.stack([np.cos(a) * d, np.sin(a) * d, 0 * a], -1))[None], [rr], 8, 1, True)
# 1 single roots
k = 190; y = np.where(rng.random(k) < .55, GATE[rng.integers(0, 3, k), 0] + rng.normal(0, .4, k), rng.uniform(0, DEPTH, k)); x = side(k, .03, 3.8, 1.5)
P1 = flow(x, y, h.repeat(k, 0), waves(h, k, rng.uniform(.006, .026, k)), waves(h, k, rng.uniform(.010, .04, k))); R1 = .007 + .030 * rng.random(k) ** 2
add(P1, R1[:, None], 7, 1, True)
# 1 the ribs of the opening: fine roots side by side, layer behind layer, that bow round it like brackets and meet in a point below
nb = 41; hb = np.linspace(0, HEIGHT, nb)[None]
for _ in range(150):
    m = rng.integers(4, 9); s0 = rng.choice([-1, 1]); a0 = .015 + 1.9 * rng.random() ** 1.7; yy = rng.uniform(0, DEPTH); lean = waves(hb, 1, np.array([.012])); deep = waves(hb, 1, np.array([.020]))
    for j in range(m):
        a = a0 + j * rng.uniform(.020, .038)
        add(flow(np.array([s0 * a]), np.array([yy + rng.normal(0, .10)]), hb, lean + waves(hb, 1, np.array([.004])), deep + waves(hb, 1, np.array([.006]))), [.0045 + .012 * rng.random() ** 2], 5, 1, True)
# 1 roots growing across and fusing with a neighbour
u = np.linspace(0, 1, 22); made = 0
for _ in range(600):
    a, b = rng.integers(0, k, 2); i0 = rng.integers(0, n)
    if a == b or np.sign(x[a]) != np.sign(x[b]) or abs(y[a] - y[b]) > .8: continue
    A = P1[a, i0]; drop = rng.uniform(.25, .95); j0 = np.argmin(np.abs(h[0] - (A[2] - drop)));
    if A[2] - drop < 0: continue
    B = P1[b, j0]; dx = np.hypot(*(A - B)[:2])
    if not .10 < dx < .85: continue
    e = u * u * (3 - 2 * u); q = A * (1 - e)[:, None] + B * e[:, None]; q[:, 2] = A[2] + (B[2] - A[2]) * u; q[:, 1] -= .05 * np.sin(np.pi * u)
    add(q[None], [rng.uniform(.006, .024) * (1 + .5 * (np.abs(u - .5) * 2) ** 3)], 7, 1, False); made += 1
    if made == 26: break
# 2 hanging bundles whose ends fray into a beard
n2 = 30; tips = []
for _ in range(44):
    top = rng.uniform(.4, HEIGHT); ln = rng.uniform(.8, 2.6); hh = np.linspace(top + .5, top - ln, n2)[None]; c = side(1, .05, 3.2, 1.3) * rng.choice([-1, 1]); yy = rng.uniform(0, DEPTH, 1)
    for j in range(rng.integers(3, 8)):
        lc = c + rng.normal(0, .035); ly = yy + rng.normal(0, .035); t = np.linspace(0, 1, n2)
        p = flow(lc, ly, hh, waves(hh, 1, np.array([.02 + .02 * rng.random()])), waves(hh, 1, np.array([.02])))[0]; end = rng.uniform(.75, 1); p[:, 2] = p[0, 2] + (p[:, 2] - p[0, 2]) * end
        add(p[None], [rng.uniform(.0035, .0085) * (1 - .72 * t ** 2)], 5, 2, False)
        for f in range(rng.integers(3, 7)):
            i = int(rng.uniform(.62, .98) * n2); q0 = p[min(i, n2 - 1)]; v = np.array([rng.normal(0, .55), rng.normal(0, .55), -1.]); v /= np.linalg.norm(v); s = np.linspace(0, rng.uniform(.07, .26), 9)[:, None]
            wob = np.stack([np.sin(s[:, 0] * rng.uniform(18, 46) + rng.uniform(0, 6)), np.cos(s[:, 0] * rng.uniform(18, 46)), 0 * s[:, 0]], -1) * .010 * (s / s.max())
            tips.append(q0 + v * s + wob - np.array([0, 0, 1]) * s ** 2 * 1.2)
for q in tips: add(q[None], [np.linspace(.0022, .0007, 9)], 3, 3, False)
# 3 threads that cross the opening itself: the woven veil of the film
n3 = 41; h3 = np.linspace(0, HEIGHT, n3)[None]; k = 300; y = rng.uniform(0, DEPTH, k); x = side(k, .0, 2.6, 1.3)
add(flow(x, y, h3.repeat(k, 0), waves(h3, k, rng.uniform(.004, .022, k)), waves(h3, k, rng.uniform(.01, .05, k))), (.0016 + .0052 * rng.random(k) ** 2.4)[:, None], 3, 3, True)

# ---- rings: the same basis as src/forest/tubes.ts
def rings(s):
    p, m = s['p'], s['ring']; n = len(p)
    if s['closed']: t = np.empty_like(p); t[1:-1] = p[2:] - p[:-2]; t[0] = t[-1] = p[1] - p[-2] + np.array([0, 0, HEIGHT])
    else: t = np.gradient(p, axis=0)
    t /= np.linalg.norm(t, axis=1, keepdims=True); a = np.cross(t, [0, 1., 0]); a /= np.linalg.norm(a, axis=1, keepdims=True); b = np.cross(t, a)
    th = TAU * np.arange(m) / m; hz = p[:, 2:3]; f = np.ones((n, m))
    if s['kind'] < 2:
        q = rng.uniform(0, TAU); tw = rng.integers(-2, 3)
        for c, amp in (((2, .17), (3, .15), (5, .13), (7, .09)) if m > 12 else ((2, .20), (3, .15))): f += amp * np.sin(c * th + q * c + TAU * tw * hz / HEIGHT + .7 * np.sin(TAU * 2 * hz / HEIGHT + q))
        f *= 1 + .10 * np.sin(TAU * 4 * hz / HEIGHT + q) * np.sin(TAU * hz / HEIGHT + q * 2)
        if s['closed']: f[-1] = f[0]
    s['f'] = np.clip(f, .5, 1.5); r = (s['r'][:, None] * s['f'])[..., None]
    return p[:, None] + r * (np.cos(th)[None, :, None] * a[:, None] + np.sin(th)[None, :, None] * b[:, None])
S.sort(key=lambda s: (int(np.clip(np.mod(s['p'][:, 1].mean(), DEPTH) // CURT, 0, 2)), s['kind']))
V, F, off = [], [], 0
for s in S:
    v = rings(s); n, m = v.shape[:2]; ix = off + np.arange(n * m).reshape(n, m); nx = np.roll(ix, -1, 1)
    F.append(np.stack([ix[:-1], nx[:-1], nx[1:], ix[1:]], -1).reshape(-1, 4)); V.append(v.reshape(-1, 3)); off += n * m
V, F = np.concatenate(V), np.concatenate(F); print('strands', len(S), 'verts', len(V), 'tris', 2 * len(F))
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; col = sc.collection
me = bpy.data.meshes.new('t'); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.reshape(-1).astype('f')); me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.reshape(-1).astype('i')); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, F.size, 4, dtype='i')); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool))
mat = bpy.data.materials.new('m'); mat.use_nodes = True; b = mat.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (.42, .42, .42, 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0; me.materials.append(mat)
o = bpy.data.objects.new('t', me); col.objects.link(o)
for dy in (-1, 0, 1):
    for dz in (-1, 0, 1):
        if dy or dz: c = bpy.data.objects.new('n', me); c.location = (0, dy * DEPTH, dz * HEIGHT); col.objects.link(c)
from mathutils import Vector
lights = []
def area(loc, at, sx, sy, e):
    l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y, l.energy = sx, sy, e; q = bpy.data.objects.new('l', l); q.location = loc; q.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); col.objects.link(q); lights.append(q)
for dy in (-1, 0, 1):
    for dz in (-1, 0, 1):
        for g, w in GATE:                                   # high inside each opening, and one raking side light in front of it
            area((.05, g + dy * DEPTH + 1.2, 3.75 + dz * HEIGHT), (0, g + dy * DEPTH + .3, 1.8 + dz * HEIGHT), .35, .5, 26)
            area((-.55, g + dy * DEPTH - 1.25, 3.3 + dz * HEIGHT), (.35, g + dy * DEPTH, 2. + dz * HEIGHT), .3, .3, 20)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0, 0, 0, 1)
sc.render.engine = 'CYCLES'; pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'OPTIX'; pr.get_devices(); sc.cycles.device = 'GPU' if not os.environ.get('CPU') else 'CPU'; sc.cycles.samples = 48 if FAST else 512; sc.cycles.max_bounces = 4
bpy.context.view_layer.objects.active = o; o.select_set(True)
def bake(kind, **kw):
    ca = me.color_attributes.new(kind, 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = ca; bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, target='VERTEX_COLORS'); c = np.empty(len(V) * 4, 'f'); me.color_attributes[kind].data.foreach_get('color', c); return c.reshape(-1, 4)[:, :3].mean(1)
key = bake('key')
for l in lights: l.hide_render = True
bg.inputs[0].default_value = (1, 1, 1, 1); sky = bake('sky')
print('key pct', np.percentile(key, [5, 50, 90, 99, 99.9]).round(3), 'sky pct', np.percentile(sky, [5, 50, 90, 99]).round(3))
km, sm = float(np.percentile(key, 99.7)), float(np.percentile(sky, 99.7))
enc = lambda a, m: np.clip(np.sqrt(np.clip(a / m, 0, 1)) * 255 + .5, 0, 255).astype('u1')
kb, sb = enc(key, km), enc(sky, sm)
# ---- pack: header json, then node positions u16, node radius u16, ring bytes (radius factor, key, sky)
nodes = np.concatenate([s['p'] for s in S]); rad = np.concatenate([s['r'] for s in S]); fac = np.concatenate([s['f'].reshape(-1) for s in S]); lo, hi = nodes.min(0), nodes.max(0)
head = dict(depth=DEPTH, height=HEIGHT, curtain=CURT, gates=GATE.tolist(), lo=lo.tolist(), hi=hi.tolist(), rmax=float(rad.max()), keyMax=km, skyMax=sm, verts=len(V), nodes=len(nodes),
            strands=[[len(s['p']), s['ring'], s['kind'], int(s['closed']), int(np.clip(np.mod(s['p'][:, 1].mean(), DEPTH) // CURT, 0, 2))] for s in S])
j = json.dumps(head, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4)
with open(OUT, 'wb') as f:
    f.write(struct.pack('<I', len(j))); f.write(j); f.write(((nodes - lo) / (hi - lo) * 65535 + .5).astype('<u2').tobytes()); f.write((rad / rad.max() * 65535 + .5).astype('<u2').tobytes())
    f.write(((fac - .5) * 255 + .5).astype('u1').tobytes()); f.write(kb.tobytes()); f.write(sb.tobytes())
print('bytes', os.path.getsize(OUT))
