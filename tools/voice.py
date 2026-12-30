"""voice.py outdir take1.wav take2.wav take3.wav : cuts three readings (one line every five seconds) into lines and puts them into a stone room. uv run --with numpy python tools/voice.py ..."""
import os, subprocess, sys, numpy as np
SR = 48000; OUT = sys.argv[1]; LINES = (6, 4, 4); os.makedirs(OUT, exist_ok=True); R = np.random.default_rng(4)
def room(sec=3.4):                                                            # a chamber of stone: first walls, then a long dark tail
    n = int(sec * SR); t = np.arange(n) / SR; o = []
    for ch in range(2):
        x = R.standard_normal(n); f = np.fft.rfft(x); w = np.fft.rfftfreq(n, 1 / SR); lo = np.fft.irfft(f / (1 + (w / 900) ** 2) ** .5 * (w > 120), n); hi = np.fft.irfft(f * (w > 900) / (1 + (w / 4200) ** 4), n)
        y = lo * 10 ** (-3 * t / 3.2) + .5 * hi * 10 ** (-3 * t / 1.3); y *= np.clip(t / .05, 0, 1); y /= np.sqrt((y ** 2).sum())
        for d, g in ((.013, .30), (.021, .24), (.034, .20), (.047, .14)): y[int((d + ch * .0017) * SR)] += g
        o.append(y)
    return np.stack(o)
H = room()
for k, (f, n) in enumerate(zip(sys.argv[2:], LINES)):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-'], capture_output=True, check=True).stdout, 'f4').astype('f8'); h = SR // 100; e = 20 * np.log10(np.sqrt((x[:len(x) // h * h].reshape(-1, h) ** 2).mean(1)) + 1e-7); on = np.flatnonzero(e > e.max() - 40)
    loud = np.sqrt((x[np.repeat(e > e.max() - 25, h).nonzero()[0]] ** 2).mean())
    for i in range(n):
        mine = on[(on >= i * 500 - 40) & (on < i * 500 + 460)]; a, b = max(0, mine[0] * h - int(.06 * SR)), min(len(x), mine[-1] * h + int(.16 * SR)); y = x[a:b] * .085 / loud; m = int(.02 * SR); y[:m] *= np.linspace(0, 1, m); y[-m * 4:] *= np.linspace(1, 0, m * 4)
        N = len(y) + H.shape[1]; F = np.fft.rfft(y, N); wet = np.stack([np.fft.irfft(F * np.fft.rfft(c, N), N) for c in H]); z = wet * .42; z[:, :len(y)] += y; z = z[:, :len(y) + int(2.6 * SR)]; z[:, -SR // 2:] *= np.linspace(1, 0, SR // 2) ** 2; z = np.tanh(z * 1.1) / 1.1
        p = os.path.join(OUT, f'{k + 1}-{i + 1}.mp3'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '80k', p], input=z.T.astype('<f4').tobytes(), check=True); print(p, 'spoken %.2f s, peak %.2f' % (len(y) / SR, abs(z).max()))
