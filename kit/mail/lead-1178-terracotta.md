# Following the amphora with the flashlight

Dec 25, 7:47:12 PM MT, job 560, lead 1178. MEASURED: The revised amphora scatters farther along the knock. The flashlight picks out the broken edges, but the pieces still open like petals and nearly disappear in the dark. All five controller routes kept their outcomes. Keep the original jar in the playable build. Retain the experiment for the later art pass.

## Pictures

The rows show the break at 117 ms, 600 ms and one second. These are CPU studies of the models, not a browser replay or images from a headset. See the [earlier moving display](lead-1177-glaze.md#pictures) for the first version in emulated VR.

- [1500. First break on the left, revised break on the right](../../deliver/Horror%20VR%20Game%20-%201500%20-%20First%20and%20revised%20amphora%20breaks%20under%20the%20same%20work%20light%20-%201280x2100.jpg). Each pair shares one inspection camera and one work light. The shoulders of the pot still separate together. In the last row two pieces have landed much farther from the stand. This compares motion, not the new edge colour.
- [1501. Flashlight off](../../deliver/Horror%20VR%20Game%20-%201501%20-%20Looking%20back%20at%20the%20break%20with%20the%20flashlight%20off%20in%20a%20stereo%20light%20estimate%20-%201280x2100.jpg). The left and right views share the guard's look back. The handles are dark hooks against the wall and the painted pattern is nearly lost on the floor.
- [1502. Flashlight on](../../deliver/Horror%20VR%20Game%20-%201502%20-%20Aiming%20the%20flashlight%20at%20the%20stand%20in%20the%20same%20stereo%20light%20estimate%20-%201280x2100.jpg). Same walk, gaze and wrist positions. The lip casts a ring on the stone and the stripes are visible. Some fragments still fall outside the beam.

The stereo pictures show the full 640 by 640 views first. The other two rows enlarge a shared 320 by 320 window twice, with no gain change. The measurements use the full images before cropping or JPEG compression. The earlier [Preview 06](lead-991-night.md#preview-06) is silent and contains flashes at 13–14.5 s. No new film.

## The fall

MEASURED: the [new paths](../../tools/lib/terracotta-motion.mjs) send the shoulders farther away from the contact and let the foot slide back. Each piece follows a fixed path for this one blow. The [check](../../tools/lib/terracotta-check.mjs) compares the centre of each piece's bounding box before and after motion. It weights all twelve equally, not by mass. The spread is the standard deviation of their horizontal distances from the stand axis.

| Time from contact | Mean travel along impact, first / revised (mm) | Spread, first / revised (mm) |
| ---: | ---: | ---: |
| 117 ms | 21.003 / 46.778 | 45.350 / 59.637 |
| 600 ms | 74.421 / 180.460 | 91.255 / 170.334 |
| 1000 ms | 79.090 / 196.054 | 91.922 / 181.715 |

The [surface check](../../tools/lib/splinter-check.mjs) matched 2,592 original triangles and 288 pairs of opposing cut triangles, with 4,752 edges. The cuts use 1,136 of the 3,797 vertices in the crock batch, in 18 ranges. Only these vertices change from `#b3a78d` to `#ffe6ba`. The colour reflects light, it does not emit any. The model, UVs and other prop batches are unchanged from the [first motion trial](lead-1176-splinter.md#the-fall).

The [clearance test](../../tools/lib/splinter-sweep.mjs) checked 638 poses at 600 Hz and at contact times, including 42,042 piece pairs. Four pairs involving the handles touched during separation, the last at 8.3333 ms. The smallest gaps were 3.8154 mm to the stand and 48.5068 mm to the tested walking and sprinting corridors. The first piece reached the floor at 590.9905 ms. Minimum height was zero. The rim stopped last at 959.5327 ms. These are samples, not proof for arbitrary motion or a different approach.

The first adjustment stopped the rim at 921.0006 ms, too soon for the 950 ms rewind in the [draw test](../../tools/lib/splinter-draw.mjs). Restoring its 0.79 m/s bounce kept the final hop. The repeat, rewind, delayed draw and reset checks passed without changing that test. Sweep 3e517a87887a683bf273082ec1d23d3a2d73906989805ee14d42ba49212780e4. Draw 14f968877ec8354e48fc85ffaa1da700f71b42c0d59ab3321036460d0fae9681. Material and motion de7b3cad4355b6a2ca277657ec26fc0ca2608813cc872512af3fcc471277f963.

## What the light reveals

MEASURED in the [lighting estimate](../../tools/lib/terracotta-light.mjs): at contact neither eye saw any exposed clay. At one second the new colour added just 3 luma levels in the dark in each eye. Under the flashlight the median gains were 35 and 36. The comparison changes only the broken edge colour on the same geometry.

| Time | Exposed samples | Edge luma, off | Edge luma, on | Gain, off | Gain, on | Shadow samples, on |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 117 ms | 3,717 / 3,680 | 7 / 7 | 81 / 83 | 1 / 1 | 32 / 23 | 14,353 / 14,371 |
| 600 ms | 449 / 483 | 9 / 9 | 150 / 154 | 2 / 2 | 44 / 45 | 1,898 / 1,727 |
| 1000 ms | 280 / 292 | 10 / 10 | 177 / 179 | 3 / 3 | 35 / 36 | 214 / 194 |

Pairs are left / right. Luma is the median weighted RGB value on a 0–255 scale. Gain is the median of the per-sample changes. The shadow check removes the pot only from the flashlight shadow map. It counts room samples that get brighter in at least one channel. At one second all 214 / 194 shadow samples were on the floor. That is not a count of recognizable fragments.

The estimate uses the room's baked light, ambient EXR samples, surface textures, the seed 1 flashlight pattern and the level 3 grade. It approximates specular reflection and uses a 3 by 3 shadow filter. It omits case glass, hands, actors and fog. UNKNOWN: the revised edges in a moving WebXR display, physical headset contrast and timing. No change to darkness, exposure or room lights.

## The chase and reset

The [matched wrist inputs](../../tools/lib/terracotta-beam.mjs) change 117 right-hand packets of the earlier look back. Between the two new passes, only two trigger presses differ, 8 steps before contact and 64 steps after. The head, sticks and left hand match. MEASURED: 72 paired rays, worst miss 5.24956 mm as the aim moves from the stand to the floor. The two passes agreed on 1,459 prepared poses, hiding transitions, events and sounds. The light state differs by design.

On both passes the pot broke at body step 11,528. The Listener started hunting at the next rule decision, 11,535. The guard hid in the upright sarcophagus at 11,985 and the Listener gave up at 12,780. Dawn arrived at body step 43,186 with jobs left broken, not a win. Opening a new session with the same body and display buffers restored exactly one intact N22 at every sample from step 0 through 15. This is not a title-screen test. The [earlier title replay](lead-1177-glaze.md#the-two-versions) used the first version.

The separate [five-route comparison](../../tools/lib/splinter-trace.mjs) checked the installed jar against the revision over 4,369 preparations and 78,642 instance entries per version. The speeds below are at the stand and on the way to cover. The pulls are specific to these routes.

| Approach | Left pull | Hunt starts | Hidden | Last state |
| --- | ---: | ---: | ---: | --- |
| Walk, walk | 201 mm | 192.25 s | 199.75 s | Hidden |
| Sneak, walk | 201 mm | None | 200.25 s | Hidden |
| Walk, sprint | 201 mm | 192.25 s | None | Outside |
| Walk, sprint | 204 mm | 192.25 s | None | Outside |
| Walk, sprint | 205 mm | 192.25 s | 197.25 s | Hidden |

MEASURED: the [package comparison](../../tools/lib/splinter-build.mjs) kept 133 of 137 files byte-identical. The two models occupy 423,092 bytes. The net increase with the new script and page was 428,924 bytes. Installed manifest 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15. Trial manifest 38d45bd18b9f05dc9c68252dd2c0edfeff143089b0a4c39ac4a013f6b9fb9ac9. Route result df4b048be9f1dce76d926ebca1da4861a3584d551e4c05571f375d1b049a7841. Wrist report 9b5b3f0b6a2c10930fb85c403dc20d0c0fefff13ce45cc7add4a6b3bbb2d09bc. Picture record bbb190428658442ff06cf8a5a435a8fd8df05cb3fa7bfd3e950fa8335637fb11.

## Repeat the check

Use this records commit with its history and the [R711 prerequisites](lead-1176-splinter.md#repeat-the-check). From the repo root choose unused scratch paths. Check free space before each job and run one at a time. The [stage](../../tools/lib/terracotta-stage.mjs) verifies the R711 tree before replacing the single motion file in its detached copy. The [hook](../../tools/lib/terracotta-hook.mjs) redirects only the trial manifest reader for these processes.

```sh
set -e
trial=out/work/ceramicTrial
beam=out/work/ceramicBeam.json
pages=out/work/ceramicPages
node tools/lib/terracotta-stage.mjs "$trial"
run_trial() { node --import ./tools/lib/terracotta-hook.mjs "$@"; }
for test in sweep check draw trace views build; do
  run_trial "tools/lib/splinter-$test.mjs" "$trial"
done
run_trial tools/lib/terracotta-check.mjs "$trial"
run_trial tools/lib/terracotta-beam.mjs write "$trial" "$beam"
run_trial tools/lib/terracotta-beam.mjs read "$trial" "$beam"
run_trial tools/lib/terracotta-plates.mjs write "$trial" "$beam" "$pages"
run_trial tools/lib/terracotta-plates.mjs read "$trial" "$beam" "$pages"
```

The final two commands recreate the [picture comparison](../../tools/lib/terracotta-plates.mjs) twice and check the bytes. The browser and headset tests remain separate. No new GPU request after the earlier refusal, no Runpod, personal render, paid call or deployment.

## The next run

R714: Test T5, the empty crate in the Loading dock, on the installed game. Travel from the office with the sticks. Look into the tallest open crate, follow the Lamplighter behind the van and try the grip to hide underneath. Compare a dark approach with a light or a later entry. Check what each eye can see, what the lamp detects and whether the guard survives. Do not aim the player's head, teleport the guard or move an enemy for the shot.

The [room recipe](../../pipeline/blender/rooms/dock.py#L333) makes the tall crate in [T5](../12-FILM.md#L13) open to the south. Do not mistake it for H1, the crate with the loose side. H2 is the [van hide](../../data/map.json). Check its availability on that night before counting a failed grip. Start with the [wake and patrol timing](../../tools/lib/lamp-restart-route.mjs), [van controls](../../tools/lib/van-xr-route.mjs) and [session replay](../../tools/lib/dock-handoff.mjs). Keep line of sight, visible geometry and actual display pixels separate. The mirror in T10 remains for the Film setting under R158.
