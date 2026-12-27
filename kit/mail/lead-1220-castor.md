# The Workshop trolley falls behind the guard

Dec 26, 8:41:48 PM MT, lead 1220, R755. MEASURED: The trial tool trolley tipped onto its back in 450 ms. On the immediate sprint the Listener heard the first footstep before the knock and caught the guard at 74.5 seconds. Sneaking past before running kept the trolley upright and let the guard fix the window at 98.75 seconds. The fall itself is out of sight on the forward run. The side view shows how the model moves, not what the guard sees.

Try the [route from the spray booth](../../FLOWS.md#the-trolley-by-the-workshop-doors) in the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). It still draws a pail at the [tool trolley](../../data/map.json#L3233) and a tray of rods at the [paint tins](../../data/map.json#L3242). The trolley in these pictures is a separate model. Neither the game nor the site changed.

## What the Listener heard

MEASURED: The [replay](../../tools/lib/castor-check.mjs) starts at the title on Night 1, seed 1. The guard throws the tins through the doors, sneaks back to the spray booth and slips inside. All four routes start with the same trip. Only the wait in cover and where the guard starts running change. The table gives movement steps from the start of the night, at 60 per second. The last column is in game seconds, not time since leaving cover.

| Exit | First free step | Knock | Hunt starts | Result |
| --- | --- | --- | --- | --- |
| Sneak past, then sprint | 4411 | None | None | Window fixed at 98.75 s |
| Sprint immediately | 4411 | 4440 | 4425 | Caught at 74.5 s |
| Wait 213 steps, then sprint | 4621 | 4650 | 4650 | Caught at 78.75 s |
| Wait 214 steps, then sprint | 4636 | 4665 | None | Window fixed at 99 s |

The [hearing rules](../../tools/lib/strips-check.mjs) use the length of a path, not a straight line through walls. With the gallery window banging, the limits here were 10 m for a footfall and 12.5 m for a knock. On the immediate sprint, the first footfall reached the Listener over 7.27743 m. It was already hunting a quarter second before the metal fell.

On the delayed runs, one extra step in hiding crossed a patrol update. The game updates the patrol every 15 movement steps. At 4650 the footfall was out of range at 13.12866 m, but the knock was only 12.02 m away. The Listener turned toward the trolley. At 4665 the footfall was 13.58066 m away and the knock 13.14 m. Neither reached the Listener. The knock still came from the same place, x = 33.2 m, z = 7.1 m. These are game events, not a recording of sound.

The useful choice is to sneak to the doors before running. It avoids the knock and does not depend on timing a single patrol update. See the [earlier waits and window controls](lead-1219-strips.md#leaving-the-booth). Finishing this repair is not the same as winning the night.

## How the trolley falls

The [model](../../tools/lib/castor-object.mjs) has four wheels, a case on the lower shelf, drawers with a lock, a push bar and a tray of clipped tools. The tools stay in their clips. The model cannot be picked up. Only the [Workshop copy](../../data/props.json#L457) changes during the test draw. The pail goes back before the next step, even if the draw fails.

MEASURED: One mesh, 36,342 vertices, 14,936 triangles and 251 groups of faces. The first knock starts the turn. It pivots on the back tyres until the lower stops meet the floor at 71.222 degrees. It then rocks onto those stops and comes to rest at 90 degrees, 27 movement steps after the first pose. Scrubbing backward and jumping ahead returned the same poses.

The [clearance check](../../tools/lib/castor-clearance.mjs) bounds the entire turn using each vertex at the start, change of pivot and end, then checks 109 poses a quarter step apart. The swept box stayed 467.779 mm inside the floor panel, at least 545.183 mm from the bounds of the 1,884 nonfloor Workshop triangles and at least 2,782.71 mm from the swing of either door leaf. The smallest gap to the swept player square was 48.437 mm. This is a conservative bound for these routes. It is not a measurement of a player's legs or proof that every approach is clear.

## Pictures

- [1647: pail, cabinet and clipped tools](../../deliver/Horror%20VR%20Game%20-%201647%20-%20Workshop%20pail%20and%20trial%20tool%20trolley%20under%20a%20work%20light%20-%201280x2100.jpg). The same view at step 4425, then a closer view of the tray. The pail uses the mean linear colour of the 1,048,576 pixels in its diffuse texture multiplied by its material tint. Tint alone made it look white. This approximation is for the work light only.
- [1648: the fall from the side](../../deliver/Horror%20VR%20Game%20-%201648%20-%20Tool%20trolley%20tipping%20onto%20its%20back%20in%20the%20Workshop%20under%20a%20work%20light%20-%201280x2100.jpg). The first pose at step 4441, the trolley at 49.6 degrees after 300 ms and at rest after 450 ms. The camera stays fixed while the model turns. These three views use the work light, not the player's eyes.
- [1649: the guard's view on the sprint](../../deliver/Horror%20VR%20Game%20-%201649%20-%20Running%20past%20the%20pail%20or%20the%20trolley%20and%20facing%20the%20Listener%20in%20stereo%20depth%20-%201280x2100.jpg). Left eye beside right. At step 4419 the top row marks the pail in amber and the second marks the trolley on the same stride. The last row shows the Listener stand-in ahead at 4451. This is a [depth test](../../tools/lib/castor-sight.mjs) using 640 by 640 samples per eye and a 63 mm separation. The colours identify objects. They do not show game lighting, fades or headset contrast.

MEASURED: On this left-grip run, the pail occupied 4,890 left and 4,310 right samples at 4419. The trolley occupied 18,863 and 16,821. It was last in view at 4432 left and 4431 right, before the knock at 4440. With the other grip, both views lost it after 4431. The delayed runs also passed it before it fell.

Across 1,268 paired poses in eight sweeps, neither prop covered any projected part of the Listener. That does not mean the whole creature stayed visible. At 4451 the jaw had 361 and 362 samples in the pictured views. At 4471 it had none, one ear was missing on the left and only 312 and 1,367 head samples remained. On the earlier delayed catch, only one ear showed at 4726. Both versions had these failures. A controlled look back is still needed to test the fall from the guard's viewpoint.

## Repeat the check

Run one command at a time from the repository root with Node 20.20.2, dependencies installed and the project space guard in place. Use a new output directory under out/work for the first picture run. Then read that same directory.

```sh
node tools/lib/castor-clearance.mjs
node tools/lib/castor-check.mjs both
for hand in left right; do
  for route in break run before after; do
    node tools/lib/castor-sight.mjs "$hand" "$route" || exit 1
  done
done
node tools/lib/castor-plates.mjs labels
node tools/lib/castor-plates.mjs write out/work/compare-castor
node tools/lib/castor-plates.mjs read out/work/compare-castor
```

MEASURED: Four routes with each grip gave eight pairs, each with a pail visit and a trolley visit. All 16 visits together covered 88,824 movement steps and 31,072 sampled draws. Within each pair the movement, game events and results matched. Between grips the guard looked toward the corresponding side of the booth. The test checks that turn separately. It does not require the two head poses to be identical.

The trial restored the original scene after 15,536 draws and 14 deliberate interruptions. The check compared 42 distinct instance and lighting buffers and 7,216 matched samples from hiding onward. The eight stereo sweeps also included 204 full scene comparisons. The [picture check](../../tools/lib/castor-plates.mjs) reproduced all three JPGs byte for byte. After correcting the pail colour, the other eight rows remained unchanged.

| Check | SHA-256 |
| --- | --- |
| Model | `8a3b3a9fa966fba25a67215173e9852d905217f118479e09a2ef71b851644ee1` |
| Geometry and clearance | `5502cab6b11566e94fd34c57034bfe0c70df40bdb1bc9afef3a3b18ad94c1c1b` |
| Visits | `3eee156fc5d601debd31c2920ca0ca7f0d641e6ca3be1d74475abc0faa443bf6` |
| Eight sweeps | `b9c2fae01524a97074a673e937ad2970f84f007c4877323edb045dfae3e7e613` |
| Room and prop files | `76023452449e8f74ce01ef7592d9bcb068f1b64314962bf0116d6308c3cf3d99` |
| Picture evidence | `8c0e7ab46fe43e02a576e89479c00435befe7b89e8e55e6c39d2dc75c45b9d5f` |
| Picture record | `f95c2bbfe5d960ef24a00b67fa16d6a860cef2a22048c1c641cb199dde82fa98` |

## The next run

MEASURED: The final picture check started with 2,106,908 KiB free, below the browser and XR thresholds. The [earlier signed-out check](lead-1035-window.md#quest-playtest) returned HTTP 403. UNKNOWN: current served revision, signed-out Quest access, night visibility, headset comfort and performance.

R756: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise make a voluntary look back on the Workshop sprint using the head and sticks, not a cut or a forced turn. Show the fall and turn back to find the Listener. Compare against the forward run and the two delayed departures with both grips. Keep the same path if possible, measure any drift, and test the window repair. Keep the booth steel, glove and missing jaw open. No installation from work light or depth alone.
