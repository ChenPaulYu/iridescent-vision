"""tools/calm.py in.wav out.mp3 : the humming after the song. Several voices close in pitch beat against each other four to six times a second; here every
moment is spread over a long window with its phases loosened (as in "paulstretch"), and whatever sounds near a tone of A or E is gathered onto that very tone, so that
the voices keep their colour and lose the flutter. A little of the plain recording stays on top, for the breath. The result loops: half a second at either end is repeated.
uv run --python 3.12 --with numpy --with scipy --with soundfile python tools/calm.py in.wav public/sounds/after/hum.mp3"""
import subprocess, sys, tempfile
import numpy as np, soundfile as sf
from scipy.ndimage import uniform_filter1d
from scipy.signal import butter, resample_poly, sosfiltfilt

x, sr = sf.read(sys.argv[1]); x = resample_poly(x, 147, 160) if sr == 48000 else x; sr = 44100; x = x[int(0.8 * sr):int(71.5 * sr)]  # the end of the recording fades
R, N, SLOW, T = np.random.default_rng(12), int(1.9 * sr) // 2 * 2, 2.2, 72 * sr
hop, w, out = N // 4, np.hanning(N)[:, None], np.zeros((T + 2 * N, 2))
freq = np.fft.rfftfreq(N, 1 / sr)
tones = sorted({round(b * h, 2) for b in (220.0, 330.0) for h in range(1, 13) if b * h < 4200})
near = [(np.abs(freq - t) < 0.055 * t, np.exp(-(((freq - t) / 0.55) ** 2))) for t in tones]
def gather(m):  # the strength of everything round a tone, on the tone
    g = np.zeros_like(m)
    for a, line in near: g += line[:, None] * np.sqrt((m[a] ** 2).sum(0) / (line ** 2).sum())
    return g
for k in range(T // hop + 8):
    a = int(k * hop / SLOW) % (len(x) - N); f = np.fft.rfft(x[a:a + N] * w, axis=0); out_ = np.fft.irfft(gather(np.abs(f)) * np.exp(1j * R.uniform(0, 2 * np.pi, (len(f), 1)) + 1j * R.normal(0, 0.5, f.shape)), N, axis=0) * w
    if k * hop + N <= len(out): out[k * hop:k * hop + N] += out_
y = out[N:N + T]
air = sosfiltfilt(butter(2, 900, "high", fs=sr, output="sos"), np.resize(x, (T, 2)), axis=0); rms = lambda v: np.sqrt((v ** 2).mean())
y = y / rms(y) + 0.13 * air / rms(air)
e = np.sqrt(uniform_filter1d((y ** 2).mean(1), int(2.5 * sr), mode="nearest")); y *= (np.median(e) / e)[:, None] ** 0.8
F = 9 * sr; L = T - F; k = np.linspace(0, 1, F)[:, None]; loop = y[:L].copy(); loop[:F] = y[:F] * np.sin(k * np.pi / 2) + y[L:L + F] * np.cos(k * np.pi / 2)
loop *= 10 ** (-19 / 20) / rms(loop); loop = np.tanh(loop / 0.9) * 0.9
with tempfile.NamedTemporaryFile(suffix=".wav") as f:
    sf.write(f.name, np.concatenate([loop, loop[:sr]]), sr); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f.name, "-c:a", "libmp3lame", "-b:a", "128k", sys.argv[2]], check=True)
