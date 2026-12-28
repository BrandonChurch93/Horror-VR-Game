# The Statue behind the sarcophagus

MEASURED · Dec 26, 2:51:18 AM MT · R723 · Lead 1188. The fixed sarcophagus hid the Statue in both eyes even after the entry fade cleared. Opening the lid alone failed. With a lined opening and a shorter lunge, the head cleared both sight lines at 0.37 and 0.45 s in the depth test.

[Try the interrupted entry](../../FLOWS.md#when-the-statue-catches-you-in-the-sarcophagus-doorway). This is the [same quiet approach](lead-1187-clasp.md#two-catches) that ended at 5:25 AM with all three faults fixed. The hand completed its pull, but the guard had not finished getting inside. The game correctly gave the Statue the catch. It did not give the player a clear view of it.

## Pictures

Each top pair is a frame from the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) in an emulated Quest 3, left eye then right. The lower pairs are depth tests from those eye positions. Red means a solid is closer than the Statue. Ivory means the Statue is closer. The colours do not predict brightness. No trial figure was drawn over the original game image.

- [1539 · 0.37 seconds after contact](../../deliver/Horror%20VR%20Game%20-%201539%20-%20Why%20the%20Statue%20is%20missing%20in%20both%20eyes%20after%20the%20fade%20-%201280x2100.jpg). The fade has cleared. The front still blocks the view. The bottom pair tests an earlier approach through the opening.
- [1540 · 0.45 seconds](../../deliver/Horror%20VR%20Game%20-%201540%20-%20Statue%20behind%20the%20lining%20with%20the%20lid%20open%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). Compare two open cases. The original approach is still behind the lining. Moving the figure in during the dark part of the flicker brings the head through.
- [1541 · 0.70 seconds](../../deliver/Horror%20VR%20Game%20-%201541%20-%20Statue%20reaching%20one%20eye%20and%20both%20eyes%20in%20the%20stereo%20depth%20test%20-%201280x2100.jpg). Only the right eye catches part of the original figure. Both eyes have a clear line to the head in the trial.
- [1542 · 1.20 seconds](../../deliver/Horror%20VR%20Game%20-%201542%20-%20Statue%20at%20full%20reach%20with%20the%20lid%20shut%20and%20open%20in%20the%20stereo%20depth%20test%20-%201280x2100.jpg). The figure ends in the same pose in these two depth tests. Compare the closed case with the open one. The separate head sizing experiment came later and is not pictured.

MEASURED: displays 1,100 and 1,104 have identical game colours, not a missing frame. The catch advances five simulation steps between them. The last two pairs come from displays 1,108 and 1,112. Each picture is 1,280 × 2,100, with two 640 × 640 eyes per row and a separate 60 px caption. All four JPGs were inspected at full size. The final in-memory rebuild matched every original JPG and its index byte for byte. The shared copies decoded to the same RGB.

## What blocked the Statue

MEASURED: replayed the sticks through step 39,046 on seed 7. The moving handle, panel, bar, inner surface and headset hide model were absent. The baked room still had all 58 triangles of the upright case, including its shut front. Compared the posed stand-in (389 vertices, 436 triangles) against the fixed room at each pixel in the two recorded views. The left and right columns count projected Statue pixels in front of the room, over all projected Statue pixels. The last column counts actual pixels whose colour changed when removing the Statue from the original game.

| Steps after contact at 60 Hz | Left, in front / projected | Right, in front / projected | Recorded RGB changes, left / right |
| --- | ---: | ---: | ---: |
| +12 | 0 / 28,354 | 0 / 28,379 | 0 / 0 |
| +22 | 0 / 52,182 | 0 / 52,121 | 0 / 0 |
| +27 | 0 / 63,239 | 0 / 63,238 | 0 / 0 |
| +42 | 0 / 238,392 | 33,145 / 238,346 | 0 / 33,704 |
| +72 | 81,319 / 380,720 | 152,730 / 391,627 | 81,631 / 153,340 |
| +84 | 81,319 / 380,720 | 152,730 / 391,627 | 81,631 / 153,340 |

At +22 the case blocked the entire projection. At +27 the case blocked everything except 108 pixels on the right, which plaster blocked. At +42 the left eye was still fully blocked. The two tests agree about which eyes saw a difference. Pixel counts differ at edges; the depth model is not the game renderer. The colour count includes even a one-channel change and is not a readability score.

Moving just the 18 front triangles aside suggested a view through the back at +27. The model has no interior. Backing the shell and the lid with real inward-facing triangles removed that false opening. With the lining in place, opening alone left zero head pixels clear at +22 and +27. At +42 it already cleared the entire projected head in both eyes.

## The shorter approach

In the [isolated XR proposal](../../tools/lib/crypt-source.mjs), the figure comes through the lined opening during the dark intervals and holds still in the beam. The guide eases in and out and returns to the original reach. It changes the drawing, not the guard's aim, movement, timing or rules. The hinged piece is local to this catch. A different room export with incompatible geometry is rejected.

MEASURED: the trigger matched one of 2,208 combinations: the Statue, catching the guard during entry into H17, before black. On the three original logs it selected nine displays in the quiet run and none in the sprint or the flashlight escape. The joined shadow mesh went from 6,496 triangles to 6,554 and back to 6,496. A simulated exit also restored the original. No new run of the generated game has been recorded.

| Step | Head in front, lid only, left / right | Head in front, shorter approach, left / right | Hands in front, shorter approach, left / right | Beam |
| --- | ---: | ---: | ---: | --- |
| +12 | 0 / 0 | 0 / 0 | 0 / 0 | Off |
| +22 | 0 / 0 | 38,325 / 36,527 | 0 / 0 | Off |
| +27 | 0 / 0 | 46,918 / 45,269 | 0 / 0 | Off |
| +42 | 141,252 / 141,348 | 152,300 / 162,403 | 28,915 / 34,253 | On |
| +72 | 300,692 / 309,585 | 300,692 / 309,585 | 61,406 / 63,433 | On |
| +84 | 300,692 / 309,585 | 300,692 / 309,585 | 61,406 / 63,433 | On |

UNKNOWN: whether the early head reads against the unlit interior, whether the hands arrive convincingly, and whether the opening or shadows jump. Keep the trial separate from the game. Clear sight lines do not prove the Statue is visible in the dark.

## Distance from the eyes

The [catch rule](../../config/rules.json) sets 0.11 m from the centre of the eyes. The original stand-in and the shorter approach both came closer. A separate [head fit](../../tools/lib/crypt-clear.mjs) uniformly scales the bronze head about its own centre when needed. It does not move the eyes, shift that centre or resize the other seven parts.

MEASURED: sampled every quarter step from +12 to +84 inclusive, 289 poses per path, using the settled recorded eye matrices. Measured actual triangles, not just joints. Only the head breached the limit. Distances in metres:

| Path | Minimum to midpoint | Minimum to left eye | Minimum to right eye | Samples below 0.11 m at midpoint |
| --- | ---: | ---: | ---: | ---: |
| Original | 0.088223035 | 0.093547091 | 0.091050657 | 148 |
| Shorter approach | 0.090345956 | 0.095861116 | 0.092425427 | 147 |
| With head fit | 0.111797987 | 0.116805792 | 0.111634482 | 0 |

The fit starts at +47.5. The smallest scale is 0.936326665 at +48.25 and the final scale is 0.965604585. Both near planes were 0.05 m and the minimum forward depth over this sweep was 0.099252026 m. Each of the five lit holds preserved its pose. This is one path, not a guarantee for other heads, tracking or viewpoints.

The first reconstruction missed the recorded head at contact by 0.013869879 m. It used the interpolated camera position for a lunge that the game aims from the body. Checking the original torch position independently corrected that difference. The original head centres then matched at +0, +1, +6, +12, +22, +27, +42, +72 and +84. Only the last two of those nine displays needed the fit. The test restored the head and lid on a simulated leave at +72 and at black at +85. This was a function replay, not a headset session.

## Repeat the check

Use [the original three visits](lead-1187-clasp.md#repeat-the-check) from the installed game. The archived RGB dictionary is needed for colour comparisons. Run one command at a time under the project monitor. For a fresh picture set, replace PAGES with an unused directory under out/work. For an already archived set with only the index remaining, replace write and read with delivered and point to that index directory.

```sh
export AMBER=out/work/amber561
node tools/lib/clasp-live.mjs
node tools/lib/clasp-check.mjs out/work/clasp569
node tools/lib/clasp-eyes.mjs out/work/clasp569
node tools/lib/crypt-depth.mjs out/work/clasp569
node tools/lib/crypt-trial.mjs out/work/clasp569
node tools/lib/crypt-approach.mjs out/work/clasp569
node tools/lib/crypt-clear.mjs out/work/clasp569
node tools/lib/crypt-clear.mjs turn out/work/clasp569
node tools/lib/crypt-clear.mjs build
node tools/lib/crypt-stills.mjs labels
node tools/lib/crypt-stills.mjs write out/work/clasp569 out/work/PAGES
node tools/lib/crypt-stills.mjs read out/work/clasp569 out/work/PAGES
```

MEASURED: all three controller programs replayed. The saved 86 stereo pairs and reports still match the Listener catch, Statue catch, escape to dawn and starts of Night 2. The fitted package compiled in memory. It was not installed or published. SHA-256 checks:

- Rules and log ea86b0920733cf96a1f32942d123444b725f2d5c049236ad059b926c7b63c2a7, eye comparison d3ae6f012f3daefd08c7d4be84e0bc0d1a9e97e9d0faac198c633d65b76147b1.
- [Posed depth](../../tools/lib/crypt-depth.mjs) f2e64855a17c898951b6c3fb121aa09bf1dbade9712b31feb955acb917fe5c5a, [hinge and lining](../../tools/lib/crypt-trial.mjs) bdefe313f7eaee6cb9f2229b1ceafbc237d96e621a5fe4def9e0d0c77ed9b71c.
- [Guided path and colour comparison](../../tools/lib/crypt-approach.mjs) f5d0a2633c55589cf07f9db22db65d8f6c48b23b66948ced4a1114bce6a2dc04, [picture index](../../tools/lib/crypt-stills.mjs) 4d9ca280eedefd21a38d4f7ac413462fca660e59de6b0e7b3f6e4628da654fc5.
- Clearance sweep e29069c80758b2999310977baee3d12c293cca4373bb514bcda2f47a9507b033, contact through black 006987a0c52059f2677a9c6a479ffebb90a966dafd792192a77b3a0777805411.
- Installed manifest 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15. Separate fitted XR source 057d49050942cd300c77376ecbde36881526c2e0bd5cb0b278c0e9563b4122d2, trial manifest 7630ff914f7cefd69c73676be8682323c4f3286dc58cea416e4375c6d418f5de.

## The next run

R724: check the generated XR hooks of the fitted trial on the same seed 7 tapes, including the first turn, a simulated leave during the lunge, black at +85, the title and Night 2. When the monitored space check permits, record the candidate in matched software VR. Compare both eyes against the original at +12, +22, +27, +42, +72 and +84, including the dark flickers, hands, opening, shadows and any sudden change of scale. Keep the normal entry, both catches, the flashlight escape, the gaze, the timing and display 39121. Do not install on depth results alone.

UNKNOWN: appearance of the shaded trial, physical Quest performance and comfort. Keep the provisional room darkness at 3. The comparison is not a new quality score.
