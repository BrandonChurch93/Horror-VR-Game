# R312 trial from the Play settings builder: the pale pixel at the edge of a face, before and after

Dec 14, 6:19 PM MT (clock read with `TZ=America/Boise date` when this was written). Answers request R312 of mail 270
("If you build it: as a trial, with the pixel before and after and the determinism check"). Mail 293 is read: desktop
hall-arch waits until play-55 and play-56 are with you; first the enlarged picture of the 13 pixels, then at most three
tries. HIGH, because the trial is finished and wants a ruling. I do not wait for it: play-55 is in its checks.

## What is sent

Two pictures and this file. No bundle: the trial is 17 lines in `src/world/rooms.js`, not committed. The lines are kept
as `out/work/r312/r312.patch` and are printed at the end of this file.

## What the trial does

Where a face covers only part of a pixel, the smoothing of the Play settings still works out the face's colour once, at
the pixel's middle, and that middle can lie off the face. The place in the light sheet then lies off the face's own
patch and can be the inside of a lamp's fitting, the brightest thing in the sheet. The word `centroid` on the light
sheet's place (`vLightMapUv`, in the vertex and in the fragment program of every surface with baked light) has the
place worked out inside the part of the pixel that the face covers. The wear sheet is read at the same place, so it
follows. STATED from reading the programs; the numbers below are MEASURED.

## The pixel, before and after (MEASURED, 6:09 PM MT)

One still on each setting, Antiquities, the spot room builder B named (rooms-b-36):
`node tools/still.mjs --take spot --eye 52.5,1.62,24.0 --aim 56.1,2.4,20.6 --fov 75 --torch 0 --w 1600 --h 900 --tier <setting>`.
Before is the main tree at `b964880`; after is a side tree at `a1cf4d9` with the 17 lines (no game file differs between
the two but those lines: `b964880` adds kit files, pictures under `deliver/`, one line of `package.json` and my record `out/measure-start.json`).
The numbers are the brightness of a pixel, 0 to 255.

| setting | pixel x 176, y 474 before | after | pixels of 1,440,000 that differ | by 6 of 255 or more | brightest pixel of the still, before to after |
|---|---|---|---|---|---|
| Quest | 71.9 (B's number) | 12.9 | 56 | 1 (that pixel); the rest by about 1 | 71.9 to 59.7 |
| desktop | 254.4 (white) | 5.2 | 2,159 | 18, all round that pixel (its glow) | 254.4 to 55.6 |

So the pale pixel is gone on both settings in this still, and on desktop it was not pale but white, with a faint glow
round it. What the other 55 pixels on Quest and the other 2,141 on desktop are was not looked at one by one: they move by
about 1 of 255; on desktop the grain of the picture is in them. UNKNOWN whether any of them is a new fault.

## The Film setting (MEASURED, 6:12 PM MT)

`npm run determinism -- --samples 2` with the 17 lines in the main tree: `DETERMINISM PASS`, the five pictures
8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the same five as before.
The lines were taken off again after the run; the tree is clean.

Said because it is in my log: the first run of that check, in the side tree, did not give a result. It ended with
"the game did not become ready in 90 s" (exit 1), a start that failed, not a picture that differed. Why the side
tree's game did not start for that tool is UNKNOWN (the four stills from the same tree a minute before did start).

## What was not measured

- The other standing points: the 23 points on both settings with and without the lines (how many pixels move, where).
  About 20 minutes; not run, since the dev server is taken by the checks of play-55.
- The start check, the sameness check, the probe, smoke and the gate with the lines. The program text of every surface
  with baked light changes, so all of them are due before it could come in a bundle.
- What `centroid` costs on a Quest 3: UNKNOWN (software drawing here). Whether it is drawn the same on a real graphics
  card: UNKNOWN.
- The court's white glint pixel at D15 (an older open item of mine) may be the same fault; not looked at.

## What needs a ruling

Whether R312 comes in as a piece of its own after play-56, with the 23 points before and after and every check, or
stays a trial. I take the plainest reading until you say: it stays a trial and uncommitted, and I go on with play-55
and play-56.

## The pictures (looked at in full before sending)

1. `1-pale-pixel-before-left-after-right-quest-setting-enlarged-8-times.jpg`: Quest setting. A patch of 100 by 56
   pixels round the pixel, each pixel drawn 8 times as large. Left before: one grey pixel on the dark wall. Right
   after: it is gone.
2. `2-pale-pixel-before-left-after-right-desktop-setting-enlarged-8-times.jpg`: the same on the desktop setting. Left
   before: one white pixel. Right after: it is gone. The speckle is the grain of the desktop picture, in both halves.

Both are very dark pictures: the wall there is far from any lamp, and that is why one bright pixel shows.

## The 17 lines

```diff
diff --git a/src/world/rooms.js b/src/world/rooms.js
index 4d2d71e..bd33361 100644
--- a/src/world/rooms.js
+++ b/src/world/rooms.js
@@ -44,6 +44,19 @@ function materialFor(part, sky) {
 // Puts a room's baked light on one of its surfaces. The sheet holds irradiance / pi, so the level is pi times the
 // look number. A baked surface takes its soft light from the bake alone: the flat fill light that stands in for
 // bounce on unfinished rooms is switched off for it, or it would be counted twice.
+// Where a face covers only part of a pixel, the smoothing of the Play settings still works the face's colour out
+// once, at the pixel's middle, and that middle can lie off the face. The place in the light sheet worked out for it
+// then lies off the face's own patch, 20 texels and more away, and can be the inside of a lamp's fitting, the
+// brightest thing in the sheet: one pale pixel at the end of a moulding seen edge on, 10.8 m away (MEASURED by room
+// builder B in Antiquities, rooms-b-36; request R312). `centroid` has the place worked out inside the part of the
+// pixel that the face covers. Without smoothing (the Film setting) that is the pixel's middle, as before.
+// The room's wear sheet is read at the same place (world/wear.js), so it follows.
+const INSIDE = Object.fromEntries(['uv_pars_vertex', 'uv_pars_fragment'].map((chunk) => {
+  const from = 'varying vec2 vLightMapUv;', text = THREE.ShaderChunk[chunk];
+  if (!text.includes(from)) throw new Error(`the baked light found no "${from}" in ${chunk}`);
+  return [chunk, text.replace(from, 'centroid ' + from)];
+}));
+
 function bakedLight(material, sheet, look) {
   if (material.lightMap === sheet) return;
   material.lightMap = sheet;
@@ -58,6 +71,10 @@ function bakedLight(material, sheet, look) {
       '#include <lights_fragment_maps>',
       '#if defined( RE_IndirectDiffuse )\n\tirradiance = vec3( 0.0 );\n#endif\n#include <lights_fragment_maps>',
     );
+    for (const [key, chunk] of [['vertexShader', 'uv_pars_vertex'], ['fragmentShader', 'uv_pars_fragment']]) {
+      if (!shader[key].includes(`#include <${chunk}>`)) throw new Error(`the baked light found no ${chunk} in the shader of ${material.name}`);
+      shader[key] = shader[key].replace(`#include <${chunk}>`, INSIDE[chunk]);
+    }
   };
   material.customProgramCacheKey = () => (ownKey ? `baked-light-only+${ownKey}` : 'baked-light-only');
 }
```
