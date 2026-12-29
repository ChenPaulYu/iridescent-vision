"""stone.py rock_diffuse rock_height outdir : carves an invented script into scanned rock. Writes stone.webp (colour, shade in alpha) and stone-n.webp (slopes, depth)."""
import sys, numpy as np, cv2
rng = np.random.default_rng(12); S = 2048; SS = 2; N = S * SS
rock = cv2.resize(cv2.imread(sys.argv[1]), (S, S), interpolation=cv2.INTER_AREA).astype('f') / 255; H = cv2.resize(cv2.imread(sys.argv[2], cv2.IMREAD_ANYDEPTH | cv2.IMREAD_GRAYSCALE).astype('f'), (S, S), interpolation=cv2.INTER_AREA); H = (H - H.min()) / np.ptp(H)
ink = np.zeros((N, N), 'u1'); wide = np.zeros((N, N), 'f'); COLS, ROWS = 14, 12; cw, ch = N / COLS, N / ROWS
def line(P, w): cv2.polylines(ink, [np.round(np.array(P) * 16).astype('i')], False, 255, int(w), cv2.LINE_AA, 4)
def arc(c, r, a, b, w): t = np.linspace(a, b, 40); line(np.stack([c[0] + np.cos(t) * r[0], c[1] + np.sin(t) * r[1]], 1), w)
def glyph(x, y, w, h, t):
    """strokes on a small lattice, mostly symmetrical, so that they read as writing by one hand"""
    X = lambda u: x + w * u; Y = lambda v: y + h * v; k = rng.integers(0, 12); m = rng.random() < .55
    def both(P): line([(X(a), Y(b)) for a, b in P], t); (line([(X(1 - a), Y(b)) for a, b in P], t) if m else None)
    if k == 0: arc((X(.5), Y(.42)), (w * .36, h * .20), 0, 6.3, t); arc((X(.5), Y(.42)), (w * .07, h * .05), 0, 6.3, t * 1.3); both([(.5, .64), (.5, .98)]); both([(.5, .80), (.16, .98)])
    elif k == 1: both([(.08, .04), (.30, .30), (.30, .72), (.08, .96)]); line([(X(.42), Y(.5)), (X(.58), Y(.5))], t)
    elif k == 2: arc((X(.5), Y(.98)), (w * .40, h * .80), 3.1416, 6.2832, t); arc((X(.5), Y(.98)), (w * .20, h * .48), 3.1416, 6.2832, t); line([(X(.5), Y(.0)), (X(.5), Y(.16))], t)
    elif k == 3: line([(X(.5), Y(0)), (X(.5), Y(1))], t); both([(.5, .22), (.10, .04)]); both([(.5, .48), (.10, .30)]); both([(.5, .74), (.10, .56)])
    elif k == 4: both([(.5, .10), (.30, .30), (.30, .62), (.06, .96)]); arc((X(.5), Y(.40)), (w * .07, h * .05), 0, 6.3, t * 1.2); both([(.5, .72), (.36, .98)])
    elif k == 5: both([(.08, .10), (.42, .10), (.42, .48), (.08, .48)]); both([(.08, .66), (.42, .66), (.42, .96)])
    elif k == 6: t2 = np.linspace(0, 1, 60); line(np.stack([X(.5) + np.cos(t2 * 11) * w * .40 * (1 - t2 * .88), Y(.45) + np.sin(t2 * 11) * h * .34 * (1 - t2 * .88)], 1), t); line([(X(.12), Y(.95)), (X(.88), Y(.95))], t)
    elif k == 7: [line([(X(.10), Y(v)), (X(.90 if i % 2 else .62), Y(v))], t) for i, v in enumerate((.08, .30, .52, .74, .96))]
    elif k == 8: arc((X(.5), Y(.5)), (w * .17, h * .46), 0, 6.3, t); arc((X(.5), Y(.5)), (w * .40, h * .46), 0, 6.3, t); 
    elif k == 9: line([(X(.12), Y(.92)), (X(.5), Y(.08)), (X(.88), Y(.92)), (X(.12), Y(.92))], t); arc((X(.5), Y(.64)), (w * .08, h * .055), 0, 6.3, t)
    elif k == 10: t2 = np.linspace(0, 1, 40); [line(np.stack([X(.1 + .8 * t2), Y(v + .07 * np.sin(t2 * 12.566))], 1), t) for v in (.22, .5, .78)]
    else: both([(.5, .06), (.12, .34), (.12, .62), (.5, .92)]); line([(X(.5), Y(.3)), (X(.5), Y(.68))], t)
for r in range(ROWS):
    c = 0
    while c < COLS:
        w = 2 if rng.random() < .16 and c < COLS - 1 else 1; x, y = c * cw, r * ch
        if w == 2:                                                            # a framed group
            a, b, d = x + cw * .16, y + ch * .10, cw * .10; e, f = x + 2 * cw - cw * .16, y + ch * .90; line([(a + d, b), (e - d, b), (e, b + d), (e, f - d), (e - d, f), (a + d, f), (a, f - d), (a, b + d), (a + d, b)], cw * .035)
            for i in range(3): glyph(x + cw * (.36 + i * .46), y + ch * .26, cw * .34, ch * .48, cw * .044)
        elif rng.random() < .95: glyph(x + cw * .20, y + ch * .14, cw * .60, ch * .72, cw * rng.uniform(.052, .064))
        c += w
for r in range(ROWS): line([(0, r * ch + 2), (N, r * ch + 2)], cw * .018)
ink = cv2.GaussianBlur(ink, (0, 0), 2); inside = cv2.distanceTransform((ink > 127).astype('u1'), cv2.DIST_L2, 5)            # a V-shaped cut: depth grows with the distance from its lip
cut = np.clip(inside / (cw * .032), 0, 1) ** .85; cut = cv2.resize(cut, (S, S), interpolation=cv2.INTER_AREA)
def noise(s, o=4):
    a = np.zeros((S, S), 'f')
    for i in range(o): g = rng.random((s * 2 ** i, s * 2 ** i)).astype('f'); g = np.pad(g, 2, mode='wrap'); k = S // (s * 2 ** i); q = cv2.resize(g, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC); a += q[2 * k:2 * k + S, 2 * k:2 * k + S] / 2 ** i
    return (a - a.min()) / np.ptp(a)
wear = noise(4, 5); worn = np.clip((wear - .56) * 5, 0, 1); cut = cv2.GaussianBlur(cut, (0, 0), 1.1) * (1 - .88 * worn); lip = cv2.GaussianBlur((cut > .05).astype('f'), (0, 0), 3) - (cut > .05); chips = np.clip(noise(64, 3) - .60, 0, 1) * 4 * np.clip(lip * 3, 0, 1)
big = cv2.GaussianBlur(H, (0, 0), 40); height = (H - big) * 9 + big * 10 - cut * 11.5 - np.clip(chips, 0, 1) * 4 + noise(256, 2) * .5
w = lambda a, d, ax: np.roll(a, -d, ax) - np.roll(a, d, ax); gx, gy = w(height, 1, 1) / 2, w(height, 1, 0) / 2
shade = np.ones((S, S), 'f')
for s in (3, 8, 20, 48): shade *= np.clip(1 - np.clip(cv2.GaussianBlur(height, (0, 0), s, borderType=cv2.BORDER_REFLECT) - height, 0, 99) * (.085 / (1 + s * .03)), 0, 1)
g = cv2.cvtColor(rock, cv2.COLOR_BGR2GRAY); g = g / cv2.GaussianBlur(g, (0, 0), 120); tone = np.clip(g * .46 * (1 - .22 * cut) * (.8 + .4 * noise(8)), 0, 1); dust = np.clip(cut * .5 * noise(32), 0, 1)
col = np.stack([tone * 1.06, tone * .97, tone], -1) + dust[..., None] * .10
cv2.imwrite(sys.argv[3] + '/stone.webp', np.clip(col, 0, 1) .__mul__(255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 62])
nz = 1 / np.sqrt(1 + gx ** 2 + gy ** 2); cv2.imwrite(sys.argv[3] + '/stone-n.webp', (np.dstack([np.clip(shade, 0, 1) * (1 - .35 * cut), .5 + .5 * gy * nz, .5 - .5 * gx * nz]) * 255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 80])
L = np.array([-.75, .45, .48]); L /= np.linalg.norm(L); lam = np.clip((-gx * nz) * L[0] + (gy * nz) * L[1] + nz * L[2], 0, 1); cv2.imwrite('/tmp/claude-1000/-home-worzpro-Desktop-dev-personal-my-wiki/2d399a2a-6663-46e9-a437-410ed983a094/scratchpad/stone.png', (np.clip(col * lam[..., None] * shade[..., None] * 2.6, 0, 1) * 255).astype('u1')[:1100, :1500])
