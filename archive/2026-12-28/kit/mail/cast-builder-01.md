# Cast builder, message 1

Received by the lead on Dec 11, 2026 at 12:20 PM MT. Low priority.

The message, word for word:

```text
Cast builder: set-up is done and I am beginning work (12:20 PM MT). The set-up facts are in the attached text file (all MEASURED): Node v20.20.2, 4 cores, 7,957 MB, cloned origin/build at da83cf3, Blender 4.5.3, the 2k Film textures made with the lock file unchanged, one full still of `close` in 48.3 s. John the Baptist's scan is fetched and matches Commons; the other seven are coming one at a time. First fact on F11: the full scan is one closed piece with no open edges, so the black holes are not in the scan itself; I am finding the cause in the built model next, before changing anything.
```

The attached file `setup.txt`, word for word:

```text
Cast builder set-up, Dec 11, 2026 (12:20 PM MT). All MEASURED in my sandbox.
node -v: v20.20.2
cores: 4; memory: 7957 MB; free disk: 16G
commit cloned (origin/build): da83cf33a7ad286bea31ef1aff634680fe0eeae3
branch: team/casts
npm ci: ok, 0 vulnerabilities
Blender: Blender 4.5.3 LTS at /home/user/workspace/tools/blender-4.5.3-linux-x64 (Berkeley mirror)
Film textures: 8 Poly Haven sets fetched at 2k, npm run textures made 48 files (1k 3.2 MB, 2k 50.4 MB); git status clean, lock file unchanged
Python 3.14.8: trimesh, xatlas, fast-simplification, pymeshlab installed by pip (pymeshlab's meshing plugin does not load: libOpenGL.so.0 missing; not needed so far)
ffmpeg: ffmpeg version 8.0.1-3ubuntu2
Chromium: ~/.cache/ms-playwright/chromium-1255 present
Scans: john_baptist fetched in 7.7 s and matches its Commons size and SHA-1; the other seven are being fetched one at a time with 20 s pauses
One full still (close view, 1600x900, Film, 16 samples): 48.3 s end to end, 42.5 s drawing
First fact on F11: the full John the Baptist scan is one closed piece (1,999,948 triangles, 0 open edges, winding consistent), so the black holes are not in the scan itself
```
