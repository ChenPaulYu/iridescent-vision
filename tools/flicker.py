"""flicker.py framesdir [out.png] : finds points that jump up and down between neighbouring frames, which is what the eye calls flicker."""
import sys, glob, numpy as np, cv2
F = [cv2.cvtColor(cv2.imread(f), cv2.COLOR_BGR2GRAY).astype('f') for f in sorted(glob.glob(sys.argv[1] + '/*.jpg'))]; F = [cv2.GaussianBlur(f, (0, 0), 1.2) for f in F]
acc = np.zeros_like(F[0])
for a, b, c in zip(F, F[1:], F[2:]): d1, d2 = b - a, c - b; acc += np.where(d1 * d2 < 0, np.minimum(np.abs(d1), np.abs(d2)), 0)
acc /= max(1, len(F) - 2); print('mean', round(float(acc.mean()), 3), 'p99', round(float(np.percentile(acc, 99)), 2), 'p99.9', round(float(np.percentile(acc, 99.9)), 2), 'max', round(float(acc.max()), 1), 'steps', np.round([np.abs(b - a).mean() for a, b in zip(F, F[1:])], 2)[:40].tolist())
if len(sys.argv) > 2: cv2.imwrite(sys.argv[2], cv2.applyColorMap(np.clip(acc * 25, 0, 255).astype('u1'), cv2.COLORMAP_INFERNO))
