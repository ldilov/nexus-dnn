import json
import sys

import numpy as np
import soundfile as sf

samples, rate = sf.read(sys.argv[1], always_2d=True)
finite = bool(np.isfinite(samples).all())
peak = float(np.max(np.abs(samples))) if samples.size else 0.0
rms = float(np.sqrt(np.mean(samples ** 2))) if samples.size else 0.0
print(json.dumps({"sample_rate": rate, "frames": len(samples), "channels": samples.shape[1], "finite": finite, "peak": peak, "rms": rms}))
sys.exit(0 if finite and peak > 0 and rms > 0 else 1)
