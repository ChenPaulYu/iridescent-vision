"""field.py : the shape that metal touches. Reads public/data/her.bin and writes public/data/touch.bin: the signed distance to her mask on a grid,
closed at the open back, one byte a point. uv run --python 3.12 --with numpy --with scipy --with libigl --with scikit-image python tools/field.py"""
import json, struct, sys, numpy as np, igl
from skimage.measure import marching_cubes
b = open('public/data/her.bin', 'rb').read(); n = struct.unpack('<I', b[:4])[0]; head = json.loads(b[4:4 + n])[0]; at = 4 + n; v, f = head['v'], head['f']; lo, hi = np.array(head['lo']), np.array(head['hi'])
V = lo + np.frombuffer(b, '<u2', v * 3, at).reshape(-1, 3) / 65535 * (hi - lo); F = np.frombuffer(b, '<u2', f * 3, at + v * 6).reshape(-1, 3).astype(np.int64); at += v * 6 + f * 6; at += (4 - ((at - 4 - n) % 4)) % 4
part = np.round(np.frombuffer(b, 'u1', v * 4, at).reshape(-1, 4)[:, 2] / 255 * 5.1); F = F[(part[F] < 2.5).all(1)]  # skin, wood and eyes; not rings, horns and the pendant
STEP, PAD, BAND = .5, 5., 5.
a = np.floor(V.min(0) - PAD); d = np.ceil((V.max(0) + PAD - a) / STEP).astype(int) + 1; G = np.stack(np.meshgrid(*[a[i] + np.arange(d[i]) * STEP for i in range(3)], indexing='ij'), -1).reshape(-1, 3)
w = igl.fast_winding_number(V, F, G); w = np.asarray(w).reshape(d); w = w if w.max() > -w.min() else -w  # how much of her surrounds a point: a half is the skin, and a taut cap over the open back
M, T, *_ = marching_cubes(w, .5, spacing=(STEP,) * 3); M += a
D = np.asarray(igl.signed_distance(G, M.astype(float), T.astype(np.int64))[0]).reshape(d); D = np.abs(D) * np.where(w > .5, -1, 1)
q = np.clip(np.round(D / BAND * 127), -127, 127).astype('i1'); h = json.dumps(dict(n=d.tolist(), at=a.tolist(), step=STEP, band=BAND)).encode(); h += b' ' * (-len(h) % 4)
open('public/data/touch.bin', 'wb').write(struct.pack('<I', len(h)) + h + q.transpose(2, 1, 0).tobytes())  # x runs fastest
s = np.abs(np.asarray(igl.signed_distance(V[np.unique(F)], M.astype(float), T.astype(np.int64))[0])); print(d, 'bytes', q.size, 'skin to shape: median %.3f, 95%% %.3f' % (np.median(s), np.percentile(s, 95)), 'inside', (D < 0).mean())
