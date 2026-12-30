"""skin.py out.png : lays the skin of the first release on her face as one picture seen from the front (x -14..14, y -20..20 of her own space). uv run --with numpy --with opencv-python-headless python tools/skin.py out.png"""
import base64, json, os, sys, numpy as np, cv2
g = json.load(open(os.path.join(os.path.dirname(__file__), '../art/models/Taj.gltf'))); buf = [base64.b64decode(b['uri'].split(',')[1]) for b in g['buffers']]
def acc(i):
    a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]; n = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[a['type']]; t = {5123: '<u2', 5125: '<u4', 5126: '<f4'}[a['componentType']]
    w = np.dtype(t).itemsize * n; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); return np.ndarray((a['count'], n), t, buf[v['buffer']], o, (v.get('byteStride') or w, np.dtype(t).itemsize))
im = g['images'][0]; raw = base64.b64decode(im['uri'].split(',')[1]) if 'uri' in im else buf[0][g['bufferViews'][im['bufferView']]['byteOffset']:][:g['bufferViews'][im['bufferView']]['byteLength']]
T = cv2.imdecode(np.frombuffer(raw, 'u1'), cv2.IMREAD_COLOR).astype('f'); print('skin', T.shape, 'nodes', json.dumps(g['nodes'])[:500])
P = g['meshes'][0]['primitives'][0]; V, UV, F = acc(P['attributes']['POSITION']).astype('f8'), acc(P['attributes']['TEXCOORD_0']), acc(P['indices']).reshape(-1, 3)
def world(i, M):
    n = g['nodes'][i]; L = np.eye(4)
    if 'matrix' in n: L = np.array(n['matrix']).reshape(4, 4).T
    else:
        x, y, z, w = n.get('rotation', [0, 0, 0, 1]); R = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])
        L[:3, :3] = R * np.array(n.get('scale', [1, 1, 1])); L[:3, 3] = n.get('translation', [0, 0, 0])
    M = M @ L
    if 'mesh' in n: return M
    for c in n.get('children', []):
        r = world(c, M)
        if r is not None: return r
M = next(m for m in (world(i, np.eye(4)) for i in g['scenes'][0]['nodes']) if m is not None); V = (V @ M[:3, :3].T + M[:3, 3]) * .1 * np.array([-1, 1, -1]); print('box', V.min(0).round(2), V.max(0).round(2))
W, H = 1024, 1464; X = (V[:, 0] + 14) / 28 * W; Y = (20 - V[:, 1]) / 40 * H; Z = np.full((H, W), -1e9); mu = np.zeros((H, W, 2), 'f')
for a, b, c in F:
    x, y = X[[a, b, c]], Y[[a, b, c]]; x0, x1, y0, y1 = max(0, int(x.min())), min(W - 1, int(x.max()) + 1), max(0, int(y.min())), min(H - 1, int(y.max()) + 1); d = (y[1] - y[2]) * (x[0] - x[2]) + (x[2] - x[1]) * (y[0] - y[2])
    if abs(d) < 1e-9 or x1 < x0 or y1 < y0: continue
    gx, gy = np.meshgrid(np.arange(x0, x1 + 1) + .5, np.arange(y0, y1 + 1) + .5); u = ((y[1] - y[2]) * (gx - x[2]) + (x[2] - x[1]) * (gy - y[2])) / d; v = ((y[2] - y[0]) * (gx - x[2]) + (x[0] - x[2]) * (gy - y[2])) / d; w = 1 - u - v
    z = u * V[a, 2] + v * V[b, 2] + w * V[c, 2]; s = Z[y0:y1 + 1, x0:x1 + 1]; k = (u > -1e-6) & (v > -1e-6) & (w > -1e-6) & (z > s); s[k] = z[k]; mu[y0:y1 + 1, x0:x1 + 1][k] = (u[..., None] * UV[a] + v[..., None] * UV[b] + w[..., None] * UV[c])[k]
O = cv2.remap(T, mu[..., 0] * T.shape[1] - .5, mu[..., 1] * T.shape[0] - .5, cv2.INTER_CUBIC); O[Z < -1e8] = 0; cv2.imwrite(sys.argv[1], np.clip(O, 0, 255).astype('u1'))
# where the face turns away the picture gives way to plain skin; how much of it holds is kept in alpha
zf = cv2.GaussianBlur(np.where(Z < -1e8, np.nan_to_num(np.min(Z[Z > -1e8])), Z).astype('f'), (0, 0), 5); s = W / 28; nz = 1 / np.sqrt(1 + (cv2.Sobel(zf, cv2.CV_32F, 1, 0) / 8 * s) ** 2 + (cv2.Sobel(zf, cv2.CV_32F, 0, 1) / 8 * s) ** 2)
yy, xx = np.mgrid[0:H, 0:W]; oval = np.clip((1.0 - np.hypot((xx - 500) / 480, (yy - 560) / 560)) / .28, 0, 1); inner = np.hypot((xx - 495) / 390, (yy - 600) / 420) < 1
a = oval * np.where(inner, 1, np.clip((cv2.GaussianBlur(nz, (0, 0), 14) - .30) / .3, 0, 1)); a = cv2.GaussianBlur((a * (Z > -1e8)).astype('f'), (0, 0), 9)
lip = (Z > -1e8) & (np.abs(yy - 838) < 9) & (xx > 312) & (xx < 612); O[lip] = O[lip] * .0 + np.array([22, 18, 38]); O = np.where(lip[..., None], cv2.GaussianBlur(O, (0, 0), 1.5), O)  # the slit between her lips had no skin of its own
plain = O[(a > .4) & (yy < 330) & (yy > 60)].mean(0); O = O * a[..., None] + plain * (1 - a[..., None]); print('plain skin, blue green red', plain.round())
cv2.imwrite(sys.argv[1], np.dstack([np.clip(O, 0, 255), a * 255]).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 90])
