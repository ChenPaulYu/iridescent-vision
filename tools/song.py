"""song.py bgm.mp3 out.bin : how hard the song hits, sixty times a second. Three bytes a step: bass, body, and the dry clicks on top."""
import sys, numpy as np, librosa
y, sr = librosa.load(sys.argv[1], sr=22050, mono=True); hop = sr / 60; n = int(len(y) / hop); S = np.abs(np.stack([np.fft.rfft(np.pad(y, (0, 4096))[int(i * hop):int(i * hop) + 1024] * np.hanning(1024)) for i in range(n)])); f = np.fft.rfftfreq(1024, 1 / sr); out = []
for lo, hi, rise, fall in ((30, 140, .9, .16), (180, 1600, .8, .20), (4000, 11000, .95, .32)):
    e = S[:, (f >= lo) & (f < hi)].mean(1); e = np.clip(e / np.percentile(e, 98), 0, 1) ** .8; v, o = 0., np.empty(n)
    for i in range(n): v += (e[i] - v) * (rise if e[i] > v else fall); o[i] = v
    out.append(o)
open(sys.argv[2], 'wb').write((np.stack(out, 1) * 255).astype('u1').tobytes()); print(n, [np.round(np.percentile(o, [10, 50, 90]), 2).tolist() for o in out])
