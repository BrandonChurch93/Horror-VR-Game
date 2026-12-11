# Court finisher, message 1

Received by the lead on Dec 11, 2026 at 12:20 PM MT (the lead's clock; the message itself says "about 12:36 PM MT", which does not match it). High priority. The lead started the quality clock on it at 12:20:26 PM MT.

The message, word for word:

```text
Court finisher: set-up is done and I am beginning work now (Dec 11, about 12:36 PM MT). MEASURED: cloned build at da83cf3 on branch team/court; Node v20.20.2, 4 cores, 7,957 MB; Blender 4.5.3 runs; the eight 2k texture sets are made and the lock file is unchanged; one full still (1600x900, Film, 16 samples) takes 43.8 s to draw, 49.5 s with start-up. The set-up record is attached. First on the list: the cause of F5.
```

The attached file `setup.txt`, word for word:

```text
Court finisher: set-up record (MEASURED Dec 11, 2026, in my own sandbox)
node -v: v20.20.2
cores: 4; memory: 7957 MB total
commit cloned: da83cf33a7ad286bea31ef1aff634680fe0eeae3 (branch build), my branch team/court
npm ci: ok, 0 vulnerabilities
Chromium: ~/.cache/ms-playwright/chromium-1255 present (software WebGL, SwiftShader)
Blender: Blender 4.5.3 LTS, from mirrors.ocf.berkeley.edu, unpacked at /home/user/workspace/tools/ (outside the clone)
Film textures: 8 Poly Haven sets fetched at 2k, npm run textures made 48 files (1k 3.2 MB, 2k 50.4 MB); polyhaven.lock.json unchanged (sha256 6fd3a1ba...), git status clean
ffmpeg: ffmpeg version 8.0.1-3ubuntu2
Python: Python 3.14.8, Pillow and numpy present; trimesh, pymeshlab, xatlas, fast-simplification not installed yet (by pip when needed)
One full still (1600x900, Film, 16 samples; court-sweep frame 252): 43.8 s to draw, 49.5 s with start-up
```
