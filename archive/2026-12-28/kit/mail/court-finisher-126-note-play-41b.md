# note-play-41b: the probe's line for play-41 (low)

MEASURED, `npm run measure -- --probe --tier quest` on b941ae3 (the fold of the Workshop), ended 1:02:12 AM MT, Dec 14:

- last line: `PASS`
- `MOST    297,058 triangles (with 86 draw calls) at picture 1   102 draw calls at picture 46`
- `BUDGET  a frame for two eyes: triangles 453,793 of 1,300,000 under   draw calls 185 of 200 under`
- `COMMIT  b941ae3`

The same line as on the fold of the corridor (play-40, on 72cf76d + the fold): 453,793 triangles, 185 of 200, picture 46. The worst frame does not move with the Workshop's light; the walk does not pass the Workshop.

Tree clean after the run (tracked out/measure-probe.json restored). Nothing else changed; play-41 stands as sent.
