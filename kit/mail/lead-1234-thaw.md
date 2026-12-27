# The last turn into the Workshop

Dec 27, 4:16:24 AM MT, lead 1234, R769. MEASURED: When the guard sprinted from the Lobby arch, the Listener caught up in the Great Hall. Starting three metres before the Workshop turn got the guard one second into Reset before the catch. Starting at the turn let either hand clear the alarm at 2:14, eleven seconds faster than sneaking all the way. The [game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) has not changed. This adds a way to replay the chase and check what the guard can do, not a new alarm or an easier patrol.

## Pictures

MEASURED: four 1,280 × 2,100 JPGs. The first three show geometry from the recorded poses, not night lighting, the catch animation or headset footage. The last one plots the guard’s movement after collisions. All three routes begin at the title.

- [1696: the search and the chase](../../deliver/Horror%20VR%20Game%20-%201696%20-%20The%20Listener%20stand-in%20searching%20the%20coats%20and%20catching%20the%20early%20sprint%20in%20stereo%20depth%20-%201280x2100.jpg). The Listener stand-in outside the coats, then two looks back on the sprint from the arch. The bottom row is the last running view before the catch, not the lunge.
- [1697: passing the Listener](../../deliver/Horror%20VR%20Game%20-%201697%20-%20Sneaking%20past%20the%20Listener%20stand-in%20and%20sprinting%20into%20the%20Workshop%20in%20stereo%20depth%20-%201280x2100.jpg). The closest pass, then the Workshop doorway and a run past the table. The patrol is out of both views on the last two rows.
- [1698: the repair](../../deliver/Horror%20VR%20Game%20-%201698%20-%20Right%20hand%20on%20Reset%20and%20the%20dial%20as%20the%20Workshop%20signal%20turns%20green%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). Right hand at Reset, halfway through the dial turn and after the light goes green. The centre of each eye is enlarged four times. The hand still covers part of the dial.
- [1699: three starts](../../deliver/Horror%20VR%20Game%20-%201699%20-%20Three%20sprint%20starts%20from%20the%20Lobby%20coats%20to%20the%20Workshop%20on%20the%20museum%20map%20-%201280x2100.jpg). North is to the right. The dotted line is a sneak, the gold ring is the first running step and the solid line is a sprint. The cross is a catch. The check is the repair, not a win at dawn.

## Leaving the coats

MEASURED: use the [westbound walk that misses the rack](lead-1233-foldout.md#the-two-runs-to-cover), without the test shelf. The first 3,724 steps and 1,060 input rows match the earlier walk for each hand. On seed 19 the Listener wakes and the Workshop climate alarm breaks at step 1800. The hunt starts at 3090 and the player is hidden at 3346. At 3770 the tablet reads “12:31 AM”, “Broken: Climate alarm (Workshop)” and “The cameras see only haze.” The Listener ends the search at 3855.

MEASURED: after lowering the tablet and reaching for the coat, leaving with no extra wait led to a catch on both the sprint and the sneak, at 3870 and 3900. Waiting another six seconds did not save the run, walk or sneak. With sixteen extra seconds the guard could sneak out. A walk after the same wait still drew a hunt and a catch after 1.25 seconds of work at the panel. The clock keeps running while hidden.

MEASURED: the slide requires 150 mm. At 149 mm the guard stayed in the coats. An open hand also failed. Releasing the short grip, returning to the edge, taking it again and moving 151 mm gave one exit. With the extra time for that retry the fix came at 8745. Swapping the flashlight and free hand did not change the result. The flashlight was off.

## When to run

MEASURED: all the following attempts use the same sixteen-second wait. Times are elapsed play at 60 steps per second, not the accelerated clock on the tablet. The guard uses smooth stick turns, not a jump between marks. The [stick recordings](../../tools/lib/thaw-input.mjs) are made before the run. The Listener does not steer the view.

| Start running | First new hunt, step | Result | Elapsed |
| --- | ---: | --- | ---: |
| At the Lobby arch | 5625 | Caught in the Great Hall | 1:36.25 |
| Three metres short of the Workshop turn | 7275 | Caught one second into Reset | 2:07.25 |
| Two metres short of the turn | None | Alarm cleared | 2:12.50 |
| At the Workshop turn | None | Alarm cleared | 2:14.00 |
| Stay at a sneak | None | Alarm cleared | 2:25.00 |

MEASURED: the successful turn and the quiet run each covered 55.45 m after leaving the coats. The guard passed the patrolling Listener at 3.317663 m, step 6591. On the turn route both leaves of each fire door were at 180 degrees as the guard crossed. The last sprint started at step 7446. The closest footstep the Listener tested during that sprint was 21.350148 m along its sound path, outside its 20 m range. This is not the straight-line distance at the earlier pass.

MEASURED: a look back and a forward view gave the same travel, hunt and repair on the two successful routes. Skipping the tablet but keeping the same hand timing also left the quiet result unchanged. These are comparisons of specific [replays](../../tools/lib/thaw-route.mjs), not automatic turns or a promise that the same timing will work on every night.

## A catch between two escapes

MEASURED: the rules sample sound once per 15 movement steps. Three sprint starts just four steps apart produced two fixes with a catch between them. All three used the same approach to the corridor.

| First sprint step | What the Listener checked at 7335 | Result |
| ---: | --- | --- |
| 7330 | Running, 20.040207 m, outside 20 m | Fixed at 7950 |
| 7334 | Running, 19.901700 m, inside 20 m | Caught at 7695, with 1.25 s on Reset |
| 7338 | Sneaking, 19.920953 m, outside 2.5 m | Fixed at 7950 |

MEASURED: in the third attempt the first sampled running sound came at 7350, at 20.907607 m. A rule like “start running here or later” would miss the middle catch. Keep the corner as a repeatable landmark for this recording only. Do not tune hearing around the test.

## Reset and the dial

MEASURED: the first three seconds came from a fingertip on Reset. The guard lifted the finger, took the dial and turned the wrist a quarter turn over two seconds. The light switched to green at completion. At the next tablet check on the turn route the display read “1:07 AM” and “Nothing broken right now.” The haze warning was gone. This checks the tablet state, not a lit camera image.

MEASURED: letting go halfway left four seconds credited. Taking the dial again finished the job. Gripping it with a still wrist credited only the first quarter second on the dial, 3.25 seconds total. Turning an open hand left the counter at three. On that left-hand return the fingertip brushed Reset at 8712 and 8713, after Reset was done. Neither touch advanced the dial. Both incomplete attempts kept the warning.

MEASURED: the [stereo check](../../tools/lib/thaw-plates.mjs) uses the game’s coat opening and moving controls. The Listener head occupied 280 and 275 pixels in the two 640 × 640 eye views from hiding. On the chase it went from 993 and 986 to 4,877 and 4,861. At the three control poses the signal kept all 1,080 pixels in each eye. At the press the glove covered none of the Reset face. At mid-turn it covered 101 and 91 pixels of the dial, leaving 168 and 176. These counts precede enlargement. UNKNOWN: contrast in the dark, motion on a headset and how comfortable the turn feels.

## Repeat the check

Use Node 20.20.2 with the project dependencies, the existing assets and a fresh output directory. Run these one at a time from the repository root, with the space and time guards. The [route plan](../../tools/lib/thaw-plan.mjs) uses the room rectangles, doors and measured post-collision positions, not a second path drawn by hand.

```sh
node tools/lib/thaw-route.mjs both all
node tools/lib/thaw-plates.mjs labels
node tools/lib/thaw-plates.mjs eyes
node tools/lib/thaw-plates.mjs write out/work/compare-thaw
node tools/lib/thaw-plates.mjs read out/work/compare-thaw
node tools/lib/shoulder-route.mjs both run low
node tools/lib/foldout-check.mjs both walk west
```

MEASURED: 26 attempts with each free hand, 376,986 movement steps and 198,706 pose samples in the combined replay. Of the 52 attempts, 24 ended in catches and 20 fixed the alarm. The other eight deliberately stopped short, used an open hand or held the dial still. These are selected tests, not a player success rate. Earlier batches of 42 and ten were checked against the combined replay, not added to that count. An independent repeat of the older Workshop exit and five westbound walk comparisons per hand passed with the default options.

| MEASURED record | SHA-256 |
| --- | --- |
| 23 loaded asset entries | `841220988d1f4bfd8edf70f2ba26e53f2bbd73b1c9715178372c4f809eb4e3a8` |
| Left hand, 26 | `473326639c293ae41818f3d483f36ed36aa4de1371b974e1057622a62870b2c5` |
| Right hand, 26 | `a97737d071118071fb97199a88c76ed86dc730dddd3603fab6dd259ee0d28ae1` |
| Both hands, 52 | `b23d18d040aed22b447b487c1f5b268c1e886c8fdda154e9926d45bff608c0f0` |
| Selected outcomes | `cbd9ec3619914d0f0ba1c7767271b42ddbe073506842f3666e891a4e6276a3b6` |
| 18 eye views, geometry counts | `4eeb2f65dccdfc147f70d65f9756809b06064144e5dd527c8799c98ea2f2eff9` |
| Nine stereo pairs and three plans, inputs | `20a826fd0e2aec3c4b94b875e3e05b79f8e3d3162c277a255929f2758610a27f` |
| Recorded sessions and assets | `3369b2dd2ee55fe27e6d26bf9600117248d9c44675f9afc2d27d0fb7e374be32` |
| Picture record | `1a274e1bf6e4b33554ca53bb8c8e39f5690c7127d126b233cd712db8c894fd2e` |
| Combined checks | `17661002d8e15c221784bd05d5dbc504c6b7b8b5afc48762787c5c2712ca5a0b` |

MEASURED: the shared replay readers now accept a five-room route and a specified night seed, and expose the existing sound distance calculation. Previous callers retain their defaults. The tests do not install the brochure rack, tray model or a new creature. Game revision `5212caaafd7d9f9ffb2fda697c576a204404ab96`, tree `3935a436e984b335961fce5fde3a03bbc0001aee`. Neither the repository revision nor these pictures verify the revision at a hosted address.

## The next run

MEASURED: the final picture check began at 2,105,604 KiB free. That was below the browser and XR reserves. UNKNOWN: signed-out Quest play and the lit sarcophagus comparison. The [last installed change](lead-1193-sill.md#what-the-player-gets) and the [three ending checks](lead-1192-ledge.md#the-three-routes) still stand.

R770: check space, branch, prior seals and approved references first. Above 2,125,824 KiB free plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise continue the seed 19 Workshop sprint from the title. Verify the same green light and tablet before moving on. Get the guard from the panel to cover or the next actual fault. Compare sprinting with sneaking, a voluntary look back with looking ahead, and a short pull with a fresh grip in each hand. Record the chase and the escape if they happen. Do not move patrols, change hearing, add a camera cut or teleport.
