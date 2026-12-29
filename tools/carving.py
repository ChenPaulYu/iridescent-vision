"""carving.py out.webp : what a carver would add to the mask, drawn over its front. Red and green hold the slope, blue the depth. x -16..16, y -24.5..29.5 stage units."""
import sys, numpy as np, cv2
W, H, SS = 1024, 1728, 2; w, h = W * SS, H * SS; X, Y = np.meshgrid((np.arange(w) + .5) / w * 32 - 16, 29.5 - (np.arange(h) + .5) / h * 54); X, Y = X.astype('f'), Y.astype('f'); C = -.42; U = X - C; A = np.abs(U)
ss = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); rng = np.random.default_rng(4); Z = np.zeros((h, w), 'f')
groove = lambda d, r: -np.clip(1 - np.abs(d) / r, 0, 1) ** 1.25                       # a V cut of half width r
ex, ey, rx, ry = 5.72, -1.55, 3.55, 3.55; e = np.hypot((A - ex) / rx, (Y - ey) / ry); wob = .012 * np.sin(np.arctan2(Y - ey, A - ex) * 9)
rings = sum(groove((e - r + wob) * 3.4, .13) * f for r, f in ((1.16, 1.), (1.30, .9), (1.44, .7), (1.58, .5))); fade = ss(A, 1.7, 2.6) * (1 - ss(Y, 1.9, 2.6) * 0) * (1 - ss(A, 9.0, 10.0)); Z += rings * fade
# the brow fans out from the pendant
ang = np.arctan2(A - .2, Y + 1.5); r = np.hypot(A, Y + 1.5); fan = groove(((ang * 15.) % 1 - .5) * r / 15., .11); Z += fan * ss(r, 5.1, 6.0) * (1 - ss(r, 9.2, 10.4)) * ss(e, 1.64, 1.72) * (1 - ss(A, 8.0, 8.8)) * ss(Y, 1.5, 2.6)
for q in (5.0, 10.6): Z += groove(r - q, .10) * ss(e, 1.64, 1.72) * (1 - ss(A, 7.8, 8.6)) * ss(Y, 1.2, 2.2)
# the lappets are plaited
edge = np.interp(Y, [1.8, 6, 12, 18.5], [10.1, 10.0, 9.0, 7.6]); lp = ss(A, edge + .10, edge + .4) * ss(Y, 2.0, 2.5) * (1 - ss(Y, 14.0, 18.8)); s = A - edge
for k in range(3):
    c = s - .55 - k * .86; z = (Y * 1.55 + (k % 2) * .5); f = z % 1; strand = np.sin(np.pi * f) ** .6; lean = c - (f - .5) * .55 * np.where(np.floor(z) % 2 == 0, 1, -1); bulge = np.sqrt(np.clip(1 - (lean / .43) ** 2, 0, 1)) * strand; fine = .10 * np.sin((lean * 6 + f * 2.2) * 6.283); Z += lp * np.where(np.abs(c) < .44, bulge * (1.05 + fine) - .55, 0)
Z += lp * groove(s - .10, .09)
# three rows of raised marks along the jaw, as on scarified skin
for row in range(3):
    for i in range(8):
        t = (i + 1) / 8; jx = np.interp(t, [0, .5, 1], [7.6, 6.6, 4.6]) - row * .80; jy = np.interp(t, [0, .5, 1], [-5.9, -10.4, -15.4]) - row * .16; m = .27 - .02 * row
        for sg in (1, -1): d = np.hypot((U - sg * (jx + rng.normal(0, .02))) / m, (Y - jy) / (m * 1.25)); Z += np.clip(1 - d ** 2, 0, 1) ** .8 * .85 - .30 * np.exp(-((d - 1.15) / .22) ** 2)
# chevrons on the chin, one line down the nose
ch = Y + A * .62; Z += sum(groove(ch + q, .085) for q in (17.55, 18.15, 18.75, 19.35)) * (1 - ss(A, 2.6, 3.2)) * (1 - ss(Y, -17.3, -16.9))
Z += groove(A - .62, .06) * ss(Y, -8.5, -7.6) * (1 - ss(Y, -2.6, -1.8)) * .7
# worn by hands: cuts are shallower where the wear is
def noise(s):
    g = rng.random((int(54 * s) + 4, int(32 * s) + 4)).astype('f'); return cv2.resize(g, (w, h), interpolation=cv2.INTER_CUBIC)
Z *= .62 + .55 * noise(.25) ; Z = cv2.GaussianBlur(Z, (0, 0), 1.6)
# the adze: shallow scoops that overlap, long in the direction of the work
P = np.stack([rng.uniform(-16, 16, 5200), rng.uniform(-24.5, 29.5, 5200)], 1); sub = np.zeros((h, w), np.int32); mark = np.zeros((h, w), 'u1'); mark[((29.5 - P[:, 1]) / 54 * h).astype(int).clip(0, h - 1), ((P[:, 0] + 16) / 32 * w).astype(int).clip(0, w - 1)] = 1; d = cv2.distanceTransform(1 - mark, cv2.DIST_L2, 5) / (w / 32); Z += .30 * np.clip(d, 0, .55) ** 2 * (.5 + noise(.4)) + .012 * noise(9)
Z = cv2.resize(Z, (W, H), interpolation=cv2.INTER_AREA); u = W / 32; gx = np.gradient(Z, axis=1) * u; gy = -np.gradient(Z, axis=0) * u; g = np.dstack([np.clip(.62 + Z * .55, 0, 1), np.clip(.5 + gy * .085, 0, 1), np.clip(.5 + gx * .085, 0, 1)])
cv2.imwrite(sys.argv[1], (g * 255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 88]); print(np.percentile(np.abs(gx), [50, 95, 99.5]))
l = np.clip((-gx * -.5 - gy * .6 + 1.0) / np.sqrt(1 + gx ** 2 + gy ** 2) / 1.3, 0, 1); cv2.imwrite('/tmp/carve.png', (l * 255).astype('u1'))
