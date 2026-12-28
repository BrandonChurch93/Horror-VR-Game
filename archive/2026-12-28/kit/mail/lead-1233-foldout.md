# When the Lobby map bends and the rack falls

Dec 27, 3:45:03 AM MT, lead 1233, R768. MEASURED: Brushing the map on a walk brought the Listener to the rack. Walking clear let the guard hide. Sneaking bent the edge without a clatter, but the rack still fell when the guard stopped 29 mm short. The [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still uses its existing tray of rods at N28. This is a drawing comparison, not a change to the night.

## Pictures

MEASURED: three sheets from nine separate inputs, 1,280 × 2,100 px each. They show the test model, the guard’s path and a depth check. None is a shot of the museum in its night lighting or a recording from a headset.

- [1693: the rack and the map](../../deliver/Horror%20VR%20Game%20-%201693%20-%20The%20Lobby%20rack%20with%20a%20folding%20map%20shelf%20under%20a%20work%20light%20-%201280x2100.jpg). The shelf, a close view of the actual room plan with the Lobby in red, then the same rack 400 ms into its fall under a work light.
- [1694: three ways past the shelf](../../deliver/Horror%20VR%20Game%20-%201694%20-%20Walking%20clear%2C%20brushing%20the%20edge%20and%20stopping%20short%20in%20the%20map%20shelf%20test%20-%201280x2100.jpg). All three plans show step 3045. Blue marks the guard’s movement square. The orange circle is the clatter radius. The dashed line marks the unpressed edge.
- [1695: passing the stand](../../deliver/Horror%20VR%20Game%20-%201695%20-%20Passing%20the%20map%20shelf%20and%20turning%20toward%20the%20Listener%20stand-in%20in%20stereo%20depth%20-%201280x2100.jpg). Stereo depth at the walking knock, then a separate sprint with the stand tipping and the Listener stand-in in pursuit. The lower two views are from the same sprint.

## Three ways past the map

MEASURED: start at the title with seed 19. Use the [same approach](lead-1232-pamphlet.md#running-or-walking) from the Security office. The [stick inputs](../../tools/lib/foldout-input.mjs) vary one short step toward the wall and take that time out of the wait. The guard crosses west toward the coats or east toward the bench. The look back comes from a fixed input recording, not automatic camera movement.

MEASURED: the game runs 60 movement steps per second and checks the knock every 15 steps. The detector uses the distance from the guard’s centre to the sound point. The movement check uses the corners of an 80 mm square. It does not model a shoulder. The [plan](../../tools/lib/foldout-plan.mjs) takes the actual mesh and guard position at the sound check, not at the nearest pass.

| Westbound, step 3045 | Centre relative to N28, x and z (mm) | Centre distance (mm) | Edge and result |
| --- | ---: | ---: | --- |
| Walk clear | 50, −450 | 452.769 | 10 mm clear. No clatter. |
| Walk through | 50, −433.333 | 436.208 | The edge folds back 6.667 mm. Clatter. |
| Stop short | 150, −416.667 | 442.844 | 29 mm clear of the side. Clatter. |

MEASURED: on the close walk the guard touches the lip at 3043. On the early sprint contact starts at 2714 and the clatter follows at 2715. Both directions pass the sound check at 50 mm to one side of the centre line. The closest approach comes later: 433.654 mm on the knock lane and 450.309 mm on the miss. The return spring reaches its resting position six steps after last contact.

## Why it stays out

MEASURED: the [extra controls](../../tools/lib/foldout-boundary.mjs) cover both directions and both hands, eight paths and 24,584 steps per drawing. With one extra inward step the guard enters the 450 mm circle at 3042, stops and stays still through 3045. The hem ends 81 mm from centre. The nearest side of the guard’s square is 110 mm from centre. The [triangle check](../../tools/lib/foldout-clearance.mjs) confirms the gap. There is no press before the fall, yet the clatter sends the Listener to the rack at node 6985.

MEASURED: on a separate sneak the hem gives 6.667 mm on steps 3071–3085, returns and never triggers a knock. That is a reason to keep sound and contact separate. The [folding edge](../../tools/lib/foldout-object.mjs) responds to the movement square on the north side of the rack. It is not a general collision solver. Do not expand the player, change the trigger or steer the camera to make the model look right.

MEASURED: the model has 596 parts, 30,325 vertices and 12,854 triangles. The map uses the room rectangles and doorways in the game data. The fall check uses the swept bounds, 133 sampled poses and 5,894 non-floor triangles. The bounds clear the plaster by at least 145.001 mm and the bench by 285 mm. The gloves and flashlight stayed clear at the sampled poses. These tests do not resolve the stop short of the shelf.

## The two runs to cover

MEASURED: the [paired comparison](../../tools/lib/foldout-check.mjs) covered 25 routes per hand. Each ran with the current drawing and with the trial. Per hand and drawing: 79,430 steps and 20,488 draw samples. Each hand’s trial checked the gloves and flashlight at 1,924 samples, restored all 56 buffers, and recovered from 49 deliberate interruptions. The guard, clatter, other objects including N29, hunt and result matched the original after restoration. The two hands gave the same outcomes.

| Westbound start | First hunt | What happened |
| --- | --- | --- |
| Walk at 3015, brush the map | 3045, rack | Caught at 52.5 s before taking the coat. |
| Walk at 3015, miss the map | 3090, footsteps | Grip consumed at 3262. Entry at 3271. Hidden at 3346 and alive at 62 s. |
| Sprint at 2700, knock or miss | 2715, footsteps | Caught at 49.75 s during entry. |
| Sprint at 3015, knock or miss | 3030, footsteps | Caught at 52.5 s before entry. |

MEASURED: walking clear bought 45 steps, or 0.75 s, before the hunt. The full slide at H21 reached 200 mm. A short pull measured 198.276 mm along the slide and left the guard outside. The eastbound controls stop by the bench. They do not claim an escape.

MEASURED: on the early sprint the guard began entering the coats at step 2911. The Listener caught the guard on the same rules tick that registered hiding, step 2985. The movement state switched to hidden at 2986, after the catch was already recorded. Both sprints ended this way, even when the rack stayed upright.

## Both eyes

MEASURED: [sixteen depth comparisons](../../tools/lib/foldout-sight.mjs) checked 6,448 eye views at 640 px per eye for overlap between the Listener and either drawing of the stand. There were no overlapping samples. At the walking knock, the map took 3,572 left and 3,615 right samples, but the lip took only 8 and 14. At step 2868 on the sprint, the Listener occupied 1,723 and 1,719 samples. Those counts test geometry, not whether someone can read the contact or see the creature in the dark.

MEASURED: the first reverse test assumed a zero controller offset. The corrected input reflects the grip position, then reapplies the actual offset. A second check distinguished signed zero in a rounded distance. Zero is now accepted with either sign, while the independent inset test still rejects penetration. The eastbound walk’s unrounded minimum is at 3046, not the westbound 3047. Both directions and hands passed with those corrections to the test.

## Repeat the check

Use Node 20.20.2 with project dependencies and the original game data. Run one process at a time from the repository root with the space guard. Choose a fresh output directory for the [picture recipe](../../tools/lib/foldout-plates.mjs). The [manual route](../../FLOWS.md#brushing-the-folding-map-shelf) describes the eventual play check.

```sh
node tools/lib/foldout-clearance.mjs
node tools/lib/foldout-boundary.mjs
node tools/lib/foldout-check.mjs both
for hand in left right; do
  for direction in west east; do
    for pace in sprint walk; do
      for pass in hit miss; do
        node tools/lib/foldout-sight.mjs "$hand" "$direction" "$pace" "$pass"
      done
    done
  done
done
node tools/lib/foldout-plates.mjs write out/work/compare-foldout
node tools/lib/foldout-plates.mjs read out/work/compare-foldout
```

| MEASURED check | SHA-256 |
| --- | --- |
| Model and fit | `046c08bef2d49562f4c6722f63995160258015bea28f95304fc06393832da5bc` |
| Fall | `69b0b0f920c09c3f7e04178ad65416effcdd3ed98b9b96925b14c4e9ed0498ca` |
| Stop and sneak | `d6e80ac746e26116034d0552fa7dbdd59b44917fca52927d0ea9fd56753d6515` |
| Left hand | `d6f66d85b8a4523ec518bb56c88283eda7523f2f527fd02f8796bb127bdfbcee` |
| Right hand | `0655ba9954306a95672cf1e7fe3782782f905ff8fba9aef334174a3ffab0ad98` |
| Both hands | `34a92d7422c0e163e47b5c9e6048cc9eeedbbcd611c437de26c727bf59666ca7` |
| Both hands’ outcomes | `16714dc113573b6b82ba5c8fff05298139e367808bfca6b35234b893306c4eba` |
| Route comparison | `96271f92b70d12dcd99f7424c57b71401651d1b1c69687494a38a1183358337f` |
| left / west / sprint / knock (596 eye views) | `0a0ea67a2168aa5b9dea64f81641450a5544537fa77c0422662b1a36b8ea2958` |
| left / west / sprint / miss (596 eye views) | `a415d6246c10a7fe05d13515632b3e5451a1af731b4c43b06e4796dec2f69200` |
| left / west / walk / knock (296 eye views) | `1ca6fb980ef40e8f62cfa2f9ef7d2c4757338c7cc7ca9074ae024bcd58cca371` |
| left / west / walk / miss (864 eye views) | `29289be8280a63849d9d2035b0a6f940b00a1f0b57b68ef1638c27741aa0273b` |
| left / east / sprint / knock (170 eye views) | `fe77c69c2d5c591149aea8bfeccf25e569ec8e8a1ef5e81dddec84da4696bc14` |
| left / east / sprint / miss (170 eye views) | `6822922b0b6ca005c21715768fb83410d757ffbedf8984ecfc04dba9ab8ca74d` |
| left / east / walk / knock (266 eye views) | `f0d79cb25eaa136476bf8a8b69f71c5c42286cd2d090c8b959c90faed063dad4` |
| left / east / walk / miss (266 eye views) | `bba4c5eaab0aa8b72f91a4c03d9e6e9553ee51c5a3b7b07d67d5261e1985d321` |
| right / west / sprint / knock (596 eye views) | `9021e9a3844353d44f4aeac6099fedfca467193bf47fc1677135fc322077723e` |
| right / west / sprint / miss (596 eye views) | `5917bbc85e2eb1ec5aef8ab68bdde030be6879a90e97b0763fe495b6861c08e9` |
| right / west / walk / knock (296 eye views) | `75fc1942b49c1f8ab631f450fa981294da64860a214787c199a86e0c3c59089b` |
| right / west / walk / miss (864 eye views) | `7e9536a36c3d732284930e6188be4c1703864793d7c394c34befca9a886a2be2` |
| right / east / sprint / knock (170 eye views) | `786283c9b6d7f9b0ebe0e5595353f5535c43727b765e2c146f1b2a87bd80d3c6` |
| right / east / sprint / miss (170 eye views) | `7f46705f81b5ec3a4a89de9bb1b5adf2cad9cc4d8ea11ccb0895ae158ee61986` |
| right / east / walk / knock (266 eye views) | `03e0bdfcbed96854e419cf7f5df7e6ff75bd82bdfb9408f3d5cc3e253a2f4cac` |
| right / east / walk / miss (266 eye views) | `0f304759e992bd3f94ad3fccbf69760ad2f0dc2032fbdbec91dbf0606550de12` |
| Assets | `8b8aa57ba7e7a9cf868b40aeb32c56e7358a30d2c17db1587bde61c3081ced03` |
| Nine inputs | `a4b74da0232719c0cbb6d60fedea9064fe7a99844864c1f8560a5380f13a170c` |
| Picture evidence | `a28b3ce11bf2984842222b88440378300430bca1103940dde6c2f9ca20264b49` |
| Picture record | `732813626ecfa427dccf293324daef7a638e39e820576b13674d3a7f3983cdb4` |
| Combined check | `c86101e109980789b98ef06ef6560343c5b08b2959db0ac65cb6b0ed64bd17bc` |

## The next run

MEASURED: the final picture check started at 2,104,412 KiB free. That was below the browser and XR thresholds. UNKNOWN: night lighting, headset readability, physical Quest performance, the hosted revision and signed-out access. No phase gate, public release, film render or new quality round.

R769: check available space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check each eye with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise continue the successful westbound walk from the title into the Lobby coats on seed 19, with the installed objects. Follow the actual alert on the tablet. Compare leaving at once with waiting for the search to pass, and a sprint with a quiet route to the repair. Test release, fresh grip, looking back and the result with each hand. Keep the exit and caught alternatives. No new rack variation, trigger change, forced camera, teleport or paid call.
