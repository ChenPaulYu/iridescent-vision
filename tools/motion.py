"""motion.py framesdir fps : speed of the picture over the whole film. Lists sudden steps that no cue explains, and flicker by second."""
import sys, glob, numpy as np, cv2
fps = float(sys.argv[2]); fs = sorted(glob.glob(sys.argv[1] + '/*.jpg')); CUE = [0, 27.5, 29.5, 45, 45.34, 64, 65.3, 67.5, 98.4, 100.25, 102.1, 103.95, 113.5, 120, 120.8, 121.6, 122.4, 124, 127, 129]
F = np.stack([cv2.resize(cv2.imread(f, 0), (240, 135), interpolation=cv2.INTER_AREA) for f in fs]).astype('f'); d = np.abs(np.diff(F, axis=0)).mean((1, 2)); med = np.array([np.median(d[max(0, i - 8):i + 9]) for i in range(len(d))])
for i in np.flatnonzero((d > med * 2.6) & (d > 1.2)):
    t = (i + 1) / fps
    if min(abs(t - c) for c in CUE) > .16: print(f'step at {t:.2f}s  {d[i]:.1f} against {med[i]:.1f}')
a, b = np.diff(F, axis=0)[:-1], np.diff(F, axis=0)[1:]; fl = np.where(a * b < 0, np.minimum(np.abs(a), np.abs(b)), 0).mean((1, 2)); s = int(fps); print('flicker/s', [round(float(fl[i:i + s].mean()), 2) for i in range(0, len(fl) - s, s)]); print('change/s ', [round(float(d[i:i + s].mean()), 1) for i in range(0, len(d) - s, s)]); print('light/s  ', [int(F[i:i + s].mean()) for i in range(0, len(F) - s, s)])
