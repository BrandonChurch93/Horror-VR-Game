# The sarcophagus catch in both eyes

MEASURED · Dec 26, 3:39:06 AM MT · R724 · Lead 1189. At 0.37 and 0.45 s after contact, the original lid hid the Statue in both eyes. The trial showed the top of its head in the dark. At 0.70 s the flashlight revealed the head and both block hands in both emulated eyes. Keep the trial separate. The head shrinks by 5.707 percentage points of its original scale in one simulated step near the end of the lunge. The recording skips that step, so a visible jump is UNKNOWN.

[Try the route](../../FLOWS.md#comparing-the-catch-in-both-eyes). The left grip opens the upright sarcophagus. The guard starts to get inside, but the Statue reaches him before he is safe. The [last test](lead-1188-crypt.md#what-blocked-the-statue) traced the missing figure to the closed front of the room model. This time both versions ran in the browser.

## Pictures

Left and right eyes are side by side. The first row is the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87). The other rows are a separate build with the lined lid, shorter approach and temporary head fit. These are full 640 × 640 eye images, not a depth plot, reconstruction or brighter exposure. The 60 px captions sit outside the eyes.

- [1543 · 0.20 seconds after contact](../../deliver/Horror%20VR%20Game%20-%201543%20-%20Sarcophagus%20at%20the%20end%20of%20the%20turn%20before%20and%20during%20the%20VR%20trial%20-%201280x1400.jpg). The end of the turn. Compare the room while the entry fade is still present.
- [1544 · 0.37 and 0.45 seconds](../../deliver/Horror%20VR%20Game%20-%201544%20-%20Statue%20stand-in%20in%20the%20dark%20after%20the%20fade%20in%20the%20game%20and%20the%20VR%20trial%20-%201280x2100.jpg). The entry fade has cleared. The flashlight is off. The last row is five simulation steps after the middle one. The two original displays had identical colours.
- [1545 · 0.70 seconds](../../deliver/Horror%20VR%20Game%20-%201545%20-%20Statue%20stand-in%20as%20the%20flashlight%20returns%20in%20the%20game%20and%20the%20VR%20trial%20-%201280x1400.jpg). The flashlight is on. Compare the outline of the head and the hands at the same instant.
- [1546 · 1.40 seconds](../../deliver/Horror%20VR%20Game%20-%201546%20-%20Statue%20stand-in%20just%20before%20the%20cut%20to%20black%20in%20the%20game%20and%20the%20VR%20trial%20-%201280x1400.jpg). The last lit display. The next sampled step is black in both versions.

MEASURED by inspection: 1543 is still very dark. In 1544 a cool highlight on the crown separates the oval from the case. In 1545 the original shows metal across the left eye and a sliver of the Statue at the right. The trial gives both eyes a large lit head with two straight blocks reaching up from the lower edge. In 1546 the lid no longer cuts across the head, but the head is a featureless oval. The green strip remains at the left edge. The hollow sockets, needle teeth and reaching fingers in [C1](../../references/approved/catches/C1.png), [C2](../../references/approved/catches/C2.png) and [C3](../../references/approved/catches/C3.png) are not on this stand-in. This is a visibility test, not a finished scare.

MEASURED: checked every JPG at full size and reconstructed each from the saved display buffers. The shared copies decoded to identical RGB. The originals and the picture index rebuilt byte for byte. These are emulated Quest 3 views on Chromium with SwiftShader, not physical headset captures.

## The three routes

MEASURED: both builds ran the [same three controller programs](../../tools/lib/clasp-live.mjs) on Night 1, seed 7. They start at the title, then follow the guard from the office to the last repair. The branch after the case leads to [two catches or a win](lead-1187-clasp.md#same-start). No position, outcome, light or creature was injected. The test keeps the actual display at step 39,121. The rules boundary at 39,106 is not a display.

| Route | Packets | Night 1 steps | Displays outside this catch / total | Identical RGB reads / total | Report |
| --- | ---: | ---: | ---: | ---: | --- |
| Sprint | 1,022 | 38,461 | 25 / 25 | 85 / 85 | Night 1: The Listener caught you at 5:20 AM, with 3 of 3 faults fixed. |
| Sneak | 1,062 | 39,046 | 17 / 26 | 54 / 90 | Night 1: The Statue caught you at 5:25 AM, with 3 of 3 faults fixed. |
| Flashlight retreat | 1,236 | 43,186 | 35 / 35 | 112 / 112 | Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors. |

The [log comparison](../../tools/lib/bronze-check.mjs) checked 3,320 packets. It kept the same movements, decisions, input edges, events, head turn, eye projections, flashlight origin and timing. Within the selected catch the figure and the light aimed at it can move. The check verified the torch target on the ray from the light through the drawn head. The six black checks on the two caught routes, the reports and the new start through step 15 on Night 2, seed 8, matched.

MEASURED: 86 selected displays, 287 stereo reads including stopped redraws. Away from the nine selected catch displays, all 251 reads matched at all 77 displays. The trial captured every buffer before looking for an identical one in the control. It retained 105 distinct stereo pairs in 3,902,142 bytes including visit metadata and references to exact original images. This is storage, not render time or headset performance.

## What changed in each eye

The [colour check](../../tools/lib/bronze-eyes.mjs) stopped the display, removed the Statue, then restored it. The original, held and restored buffers had to agree byte for byte. Each comparison uses the same lid and lighting on both sides of its removal test. A change means the absolute difference between the two RGB channel sums exceeds 9. Each cell lists left / right. Steps are at 60 Hz after contact at step 39,046.

| Step | Beam | Original changes | Trial changes | On trial head | On trial hands | Trial contrast check |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| +0 | On | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +1 | On | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +6 | On | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +12 | Off | 0 / 0 | 4,892 / 4,765 | 0 / 0 | 0 / 0 | no / no |
| +22 | Off | 0 / 0 | 82,495 / 74,606 | 22,485 / 14,423 | 0 / 0 | yes / yes |
| +27 | Off | 0 / 0 | 87,710 / 75,743 | 27,496 / 17,536 | 0 / 0 | yes / yes |
| +42 | On | 0 / 30,743 | 228,015 / 233,154 | 150,761 / 156,904 | 28,891 / 31,515 | yes / yes |
| +72 | On | 81,447 / 151,659 | 348,370 / 377,969 | 278,476 / 284,984 | 47,333 / 69,505 | yes / yes |
| +84 | On | 81,447 / 151,659 | 348,370 / 377,969 | 278,476 / 284,984 | 47,333 / 69,505 | yes / yes |

The head and hand columns count changes over the closest matching triangles in the [solid-room depth test](../../tools/lib/parallax-depth.mjs). This estimates which surface the eye sees. It excludes blocked triangles. It is neither an object-ID buffer nor the full analytic head outline. The [contrast check](../../tools/lib/xr-booth-meter.mjs) counts 4 × 4 cells with a mean luma difference over 12. At least 12 such cells with a mean difference of at least 16 clear it. A passing cell count does not prove a player recognised the Statue.

To keep a bright edge or a changed shadow from counting as a head, the next table restricts that same grid to cells where all 16 pixel centres hit the front of the head or the hands. Read each count as cells with a luma difference over 12 out of all complete cells on that part. This does not replace the whole-eye check. A small hand can have pixels in view and no complete cell.

| Step | Left head | Left hands | Right head | Right hands |
| --- | ---: | ---: | ---: | ---: |
| +12 | 0 of 0 | 0 of 0 | 0 of 0 | 0 of 0 |
| +22 | 730 of 2,316 | 0 of 0 | 582 of 2,207 | 0 of 0 |
| +27 | 887 of 2,851 | 0 of 0 | 684 of 2,742 | 0 of 0 |
| +42 | 9,022 of 9,407 | 1,507 of 1,703 | 9,023 of 10,011 | 1,554 of 2,027 |
| +72 | 17,165 of 17,338 | 2,896 of 4,122 | 17,447 of 17,771 | 4,247 of 4,393 |
| +84 | 17,165 of 17,338 | 2,896 of 4,122 | 17,447 of 17,771 | 4,247 of 4,393 |

MEASURED: at +12 neither eye cleared the contrast check and neither saw the head. At +22, the first sampled view after the fade, 730 left and 582 right cells entirely on the head were brighter than the same background. At +27 the counts rose to 887 and 684. Removing the Statue changed nothing in the original at either time. The hands first registered in both trial eyes at +42. At +72 and +84 the original still showed no hand pixels above the change threshold in the left eye. The trial showed hands in both. The two final trial displays match each other byte for byte.

## Opening and shadows

With the Statue removed in both builds, compare the two backgrounds. The opening column counts pixel centres that had a case surface in front and now have a different surface or no hit. The next column excludes pixels with a case surface in either test. Head brightness is mean RGB channel value on a 0–255 scale over the trial's front head triangles, first with the figure and then in the same pixels after removal. No head surface means no average.

| Step | Newly exposed | Changes away from case | Head | Without it | Trial contrast cells |
| --- | ---: | ---: | ---: | ---: | ---: |
| +12 | 48,333 / 30,092 | 0 / 0 | n/a / n/a | n/a / n/a | 0 / 0 |
| +22 | 48,333 / 30,092 | 0 / 20 | 27.8 / 27.4 | 13.1 / 16.8 | 835 / 689 |
| +27 | 48,333 / 30,092 | 0 / 20 | 27.5 / 26.9 | 13.0 / 16.8 | 1,019 / 809 |
| +42 | 48,333 / 30,092 | 0 / 26,259 | 187.8 / 182.4 | 112.9 / 119.1 | 13,453 / 13,396 |
| +72 | 48,333 / 30,092 | 0 / 69 | 205.9 / 203.6 | 93.8 / 97.5 | 21,615 / 23,314 |
| +84 | 48,333 / 30,092 | 0 / 69 | 205.9 / 203.6 | 93.8 / 97.5 | 21,615 / 23,314 |

MEASURED: with the Statue removed, both unlit trial views at +22 and +27 matched each other exactly. The left eye had no pixels outside the case in both versions, so its zero in the second column is not evidence of unchanged shadows. Of the 70,640 comparable pixels on the right, 20 passed the change threshold at each dark view, 26,259 at +42 and 69 at +84. The torch points toward the moving head, and the new lid also changes the shadow geometry. This comparison cannot separate the two effects.

MEASURED: at +42 the [WebGL counter](../../tools/lib/tree-xr-dawn-live.mjs) recorded 62 canvas draws in each version and 60 with the figure removed. Calls to other framebuffers went from 14 to 13 in the live, held and restored views, and from 13 to 12 with the Statue absent. All other draw counts matched. The first log check flagged this difference. The revised check requires these exact counts and rejects changes anywhere else. This counter does not identify the pass, so the missing draw alone cannot prove which shadow changed.

MEASURED in the separate [generated XR hook test](../../tools/lib/bronze-hooks.mjs): 26 draws, nine matched poses and a simulated session exit at +72. The combined shadow geometry went from 6,496 to 6,554 triangles and back to the original 6,496. The head scale and original case returned on leave. Rejoining repeated the same pose. At +85 both changes cleared before the title and restart. This was a function test, not a physical headset disconnect. The first test reused a scaled skeleton for its prediction. A separate comparison skeleton fixed the test, not the game.

## Between the flashes

The original controller tape jumps from +42 to +72. The [motion check](../../tools/lib/bronze-motion.mjs) evaluates 289 poses at quarter-step intervals from +12 through +84 with the recorded eye matrices. These are mathematical samples, not 289 browser images. The light stays on in five holds. The joints, head scale and projected extent stay fixed within each hold. The fit first applies at +47.5. The smallest scale is 0.936326665 at +48.25. Both final displays use 0.965604585. The minimum measured triangle distance to the eye midpoint is 0.111797987 m, above the [0.11 m floor](../../config/rules.json) on this path.

Each entry is the largest change between samples at the indicated interval, with its start and end. The first two changes are percentage points. The extent ratio compares the fitted head with the same pose without fitting. Width and height come from an uncut projected ellipsoid in each eye. The last two columns include the movement of the whole figure, not just resizing. The maxima need not occur together.

| Interval in steps | Scale | Extent ratio | Unfitted extent on this approach | Fitted extent |
| ---: | --- | --- | --- | --- |
| 0.25 | +47.5 to +47.75: 2.345 pp | +47.5 to +47.75: 6.896 pp | +47.25 to +47.5: 47.351 px | +47 to +47.25: 44.293 px |
| 1 | +47.25 to +48.25: 6.367 pp | +47.25 to +48.25: 18.827 pp | +46.75 to +47.75: 175.164 px | +46.25 to +47.25: 142.118 px |

On whole simulation steps the largest scale change was +47 to +48: 5.707 pp. The table follows the start of the fit. Sizes in pixels are width × height, without the fit and then with it at the very same pose. A value over 640 means an uncut projection larger than the image.

| Step | Beam | Scale | Left eye | Right eye |
| --- | --- | ---: | --- | --- |
| +46 | Off | 100.000% | 520.1 × 705.4 to 520.1 × 705.4 | 489.1 × 705.4 to 489.1 × 705.4 |
| +47 | Off | 100.000% | 599.9 × 826.3 to 599.9 × 826.3 | 569.9 × 826.3 to 569.9 × 826.3 |
| +47.5 | Off | 98.178% | 657.9 × 918.0 to 624.4 × 868.0 | 633.0 × 918.0 to 602.1 × 868.0 |
| +48 | Off | 94.293% | 704.9 × 998.2 to 594.7 × 830.0 | 689.3 × 998.2 to 584.0 × 830.0 |
| +48.25 | Off | 93.633% | 713.8 × 1017.1 to 589.6 × 825.6 | 702.5 × 1017.1 to 582.3 × 825.6 |
| +49 | Off | 95.669% | 683.5 × 986.8 to 602.0 × 857.2 | 678.1 × 986.8 to 597.9 × 857.2 |
| +50 | On | 96.560% | 671.7 × 973.1 to 607.9 × 870.7 | 667.3 × 973.1 to 604.3 × 870.7 |

MEASURED: from +47 to +48 the scale dropped 5.707 percentage points. Yet the projected left width fell only from 599.9 to 594.7 px, the right width grew from 569.9 to 584.0 px and the height grew from 826.3 to 830.0 px. The forward movement partly offset the shrinking head. On the finer samples the left width rose to 624.4 px at +47.5, then fell to 589.6 px at +48.25. The light was off. UNKNOWN: whether this reversal looks like a jump. Neither the +42 nor the +72 display shows those intervening steps. Keep the opening as a candidate, not as an installed change.

## Repeat the check

Use [the original control](lead-1187-clasp.md#repeat-the-check) and the two RGB dictionaries. Run one command at a time with the project monitor. Use a fresh directory for NEW and another for PAGES. For a retained trial, start with read instead of run. For a retained picture index use delivered instead of write and read.

```sh
export AMBER=out/work/amber561 CLASP=out/work/clasp569
node tools/lib/bronze-hooks.mjs "$CLASP"
node tools/lib/bronze-run.mjs run out/work/NEW
node tools/lib/bronze-run.mjs read out/work/NEW
node tools/lib/bronze-check.mjs out/work/NEW
node tools/lib/bronze-eyes.mjs out/work/NEW
node tools/lib/bronze-motion.mjs "$CLASP"
node tools/lib/bronze-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/bronze-stills.mjs read out/work/NEW out/work/PAGES
```

MEASURED: [fitted source](../../tools/lib/crypt-clear.mjs) 057d49050942cd300c77376ecbde36881526c2e0bd5cb0b278c0e9563b4122d2. Trial manifest 7630ff914f7cefd69c73676be8682323c4f3286dc58cea416e4375c6d418f5de. Controller comparison 2a5a0d5cf59c86a24c095abff63ca6db0dda6a56eff5d3e55625a25491c9dcd4. Stereo comparison 1cff9286c9db0bfce0a6a02026648baa18730557b2d453a0399b9931c21bfb1b. Motion f3c597d6de809ba38494b459c9db8ffc75b89e1a1b0789242e7bc82cd5db6eac. Picture index c56dc0fc40be01407a5b7f9887a99b77860e35324ec1e8aef63df767f16c63e8.

## The next run

R725: make one bounded correction to the last dark movement of the H17 Statue catch. Ease into the final head size without overshooting it, using lunge progress so nothing moves on a lit hold. Check the 0.11 m clearance throughout, including fractional steps, and preserve the 0.45 m final reach. Compare actual views at +46 through +50 if space permits. Keep the early silhouette, both hands, gaze, controls, cut at +85, the two catches, the flashlight escape and Night 2. If it passes, integrate only this catch and verify the installed build. If not, leave it out, log why and move on to the next unfinished interaction.

UNKNOWN: physical headset readability, comfort and frame rate. Keep darkness at the provisional level 3. No change to the signed-out playtest or its verification status.
