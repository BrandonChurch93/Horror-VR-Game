# The open case in Antiquities

Dec 19, 2026, Mountain Time. Lead 957, job 339, rough Phase 5. [Original J7 failure](lead-934-repairs.md#what-a-guard-sees) · [Replay the walk and the repair](../../FLOWS.md#seeing-the-warning-on-the-open-case-lead-957).

## What the door hid

MEASURED: the guard reached the case on seed 97 and saw the instruction to swing the door shut and turn the key. The door stood open at −50°. The light behind the key changed colour in the game state, but the near edge of the door covered it in the two flat views.

Before taking any change, the lead [repeated the failure](../../tools/lib/case-control.mjs) on [f64519601b3e7afa9841b8d2fc17d38a7c310006](https://github.com/BrandonChurch93/Horror-VR-Game/commit/f64519601b3e7afa9841b8d2fc17d38a7c310006). With the view held still and the flashlight on, the three 640 × 360 Quest-graphics PNGs at 42.50, 42.75 and 43.00 seconds were identical. SHA-256: `f4956e13817a1c37c3a7efd3c8b8e44a3579972896abfe825f11b176f918fa6e`. The test exited 2 after saving the failure.

MEASURED in the full original visits: rays from each actual camera to pixel centres on the key light gave the following results. A clear ray here means only that the moving opaque frame did not intercept it. The last column counts pixels that actually went bright red, dimmer red and bright red again.

| Original view | Sampled | Blocked by the frame | Clear of it | Blink pixels |
| --- | ---: | ---: | ---: | ---: |
| Quest graphics, flat | 561 | 561 | 0 | 0 |
| Desktop | 2,258 | 2,258 | 0 | 0 |
| Emulated left eye | 1,048 | 527 | 521 | 487 |
| Emulated right eye | 1,048 | 726 | 322 | 306 |

The original light was partly visible in each emulated eye. The flat-camera failure did not describe the headset views. The desktop grain also changed with time. Comparing whole frames at different instants there would have counted 894,184 changed pixels as evidence for a warning that was entirely hidden.

## Why the hinge post

The player needs a warning before reaching for the door. The existing backing behind the key is useful after the door shuts. Keep that backing and put a smaller copy of its signal on the other upright. The guard need not back up or look through solid oak.

The [room recipe](../../pipeline/blender/rooms/antiq.py) puts the front of the post at x = 59.2 m. Its 40 mm width runs from z = 22.86 to 22.90 m. The new mark is 30 mm across, 50 mm tall and 12 mm deep, centred across the post at z = 22.88 m, at the key height of 1.25 m. It leaves 5 mm of wood on each side. The base of the hinge is unchanged at [59.194, 0.882, 22.9]. The backing stays at [59.2, 1.25, 23.545].

MEASURED: [Antiquities](../../data/rooms/antiq.json) from Rooms B, commit `8cb255a679a7345cb75965106328c854b63ffe2c`, adds only the second point to the room record. Play 284, commit `6afbe19e196df7c4739f6ac5b23ff2b0587ec9f6`, folds that change into the [game's room list](../../data/rooms.json). Without the matching game change the old reader registered exactly the same 24 things and ignored the new point. No model, texture or bake was replaced.

Night 189, commit `230b292915adb82e2f3bd4e1f44e543485788bf6`, reads the optional [second position](../../src/game/own.js) and [uses the box the case had already displaced](../../src/game/things.js). Its back rests on the wood. Both indicators use the same setting in the same update. They write and test depth like the rest of the opaque box batch. The mark does not add a lamp. Dropping the room record restores the old box.

MEASURED: the build combines five changed paths on top of `3c81c0764466d07dab16dc7ffd90416de701c049`. Tree `6a0042acb4f531bf96329f1dc7190f055ddd7a24`. Of 130 distribution files, the entry page and the main script changed. The 128 others, including all 124 public files, were identical. The [build record](../../tools/lib/comfort-release.mjs) gives the complete identifiers.

## How to read the tests

There are three separate questions.

- Does the door touch the indicator? [Sweep the actual wood vertices](../../tools/lib/case-check.mjs) over the full angle. Their distance along the post axis has its minimum at one end of this travel. The least value across all vertices bounds every triangle. This is a clearance bound, not a visibility test.
- Is there a line of sight from this camera? [Cast a ray](../../tools/lib/case-rays.mjs) from that camera through each pixel centre on each indicator, then check whether the moving wood is closer. Use the recorded matrices of both eyes separately. This does not remove the glove, key, glass or text from the picture.
- What colour reached the player? [Count the actual pixels](../../tools/lib/case-meter.mjs) in the lossless display capture. A blink must be bright red, dimmer with red still the largest channel, then bright red at that same pixel. For the new mark, the pixel must also differ from the old game at all three corresponding instants. Require green on the post and behind the key after repair. Use the normal depth buffer, normal exposure and the same flashlight. The JPEGs are for inspection, not the input to those counts.

## What the guard sees now

MEASURED: the open door still hides the key light on both flat settings. It no longer hides the only warning. The second one blinked on the left upright in all four views. The two marks then turned green together. No sample needed a change to the guard's position or the room light.

| View at the prompt | New post clear / sampled | New blink pixels | Post green after release | Key green after release |
| --- | ---: | ---: | ---: | ---: |
| Quest graphics, 640 × 360 | 185 / 185 | 175 | 175 | 467 |
| Desktop, 1280 × 720 | 735 / 735 | 734 | 734 | 1,969 |
| Emulated left, 640 × 640 | 333 / 333 | 316 | 316 | 880 |
| Emulated right, 640 × 640 | 345 / 345 | 328 | 328 | 880 |

Each count in the blink column formed one connected patch. These are **additional** pixels on the new post, not totals for the two marks. The old warning was already partly visible in stereo. With the door open in the new game, 521 and 322 rays still reached the backing in the two eyes. The old warning is not being drawn over the door.

In the flat Quest view, the bright and dim frames now differ at 198 of 230,400 pixels, all within x 209–223 and y 176–192 inclusive. Before, they differed at zero. The 175 in the table use the stricter three-instant colour test. On desktop, 734 positions regained bright red but only 12 had identical RGB at the two bright instants. The time-varying grain is why this test checks colour at matched steps rather than counting identical bytes between different times.

MEASURED: the 104 recorded wood vertices bound the wood at z ≥ 22.902 m. The post indicator stops at z = 22.895 m to the nearest millimetre. It clears the moving wood by at least 7.0 mm along z for the entire −50° to 0° sweep. At each of the eight flat frames per setting and ten stereo frames per eye, no ray to the post indicator met the moving frame first. The clearance proof is continuous. Sight and colour are measurements at those frames only.

## Closing it by hand

The [walk from the title](../../tools/lib/case-live.mjs) used the same seeded inputs on both builds. The 49.8 m route crosses D21, D22, D23 and D17. The alert begins at 28.75 s. At the three test steps the guard is at x 58.55, z 23.15, eye 1.62 m. The repair needs three seconds of work. No relocation, replacement key, forced repair or camera adjustment.

| Action | Flat settings | Emulated left hand |
| --- | --- | --- |
| Start | E down at step 2594 | First handle hold at 2603 |
| Swing, 0.75 s of work | 43.75 s, door −33.06° | 44.00 s, door −32.78° |
| Halfway | 44.50 s, door −8.06° | 44.75 s, door −7.78° |
| Turn, 2.25 s of work | 45.25 s, key 36.60° | 45.50 s, key 37.20° |
| First fixed sample | 46.00 s, door 0°, key 90° | 46.25 s, door 0°, key 90° |
| One second later | 47.00 s, both green | 47.25 s, both green |

MEASURED: the [emulated controller](../../tools/lib/case-page.mjs) took the door, released it, then took the key. There were 62 recorded updates, 29 holding the door and 26 holding the key, with no keyboard repair. Maximum grip displacement from first hold was 419.3 mm. At the first green step the glove still covered part of the key light. Moving the glove away raised its green pixel count from 393 to 880 on the left and 386 to 880 on the right. The new post stayed at 316 and 328. The hand and the door can still obscure real objects.

## Evidence and limits

MEASURED: [matched comparison](../../tools/lib/case-audit.mjs), six visits, 52 captured frames, 72 viewports, 1,136 rule callbacks and 736 resource requests. No recorded page, console or request error. Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2 for stereo. The guard, cameras, simulated rules, flashlight, moving parts, input and hand histories matched between each pair. The three bad controls per view failed as required: a frozen bright patch, the original pixels and no clear rays. The first measurement and the independent read agreed on SHA-256 `b647eaa9cdc8996c31e3854e91dea7ff8864f20f9771d763f783a0998329983f` for `out/work/witness339.json`.

MEASURED separately: 43 of 43 checks passed when the lead ran Night's isolated test on this tree. The batch stayed at 337 boxes, with 11 lights in both configurations. Only box 76 changed in 135 comparisons across 2,700 steps. The two marks agreed in 49 colour checks. In the absence of a lens, 270 comparisons to Play 284 matched, with and without room-owned pieces. The isolated colour test sets the fixed state by hand. The six browser visits did not.

UNKNOWN: recognition by a player while running or approaching from another angle, a right-hand repair on this revision, physical headset comfort and speed. This closes the R453 reproduction on this route. It is not a pass of all twelve repairs or a quality score. [The PA cupboard](lead-934-repairs.md#what-a-guard-sees) remains separate. So does [the flashlight coming on when entering VR](lead-956-mist.md#a-separate-fault-when-entering-vr).

## Checks outside the case

MEASURED: the separate checkout of `230b292` passed the build gate. The standard browser client started the night at the title screen and reached the Security office. The captured state read 12:06 AM, with 119 responses. The 1280 × 720 view shows the guard's beam on the doorway to the Sculpture court. This is still the rough game, with a green rectangular frame on the left and a stand-in beside the lit sculpture.

The [film repeatability check](../../tools/determinism.mjs) compared frames 0, 45, 123, 240 and 359 in their original order, in reverse order and on a fresh page. Every hash matched the corresponding frame on `f645196`. The local test had the same 24 extra film textures in each checkout. These are five Sculpture court test frames. They do not measure headset speed or constitute a trailer render.

MEASURED: the browser [smoke checks](../../tools/smoke.mjs) passed for play, autopilot and film capture. The live run walked 3.97 m. Four stand-in arrangements gave four different pictures. All ten accelerated nights with twelve faults requested two seconds apart ended without an exception. The separate [balance test](../../tools/balance.mjs) replayed 1,500 simulated nights per player type with routes calculated on demand. Win rates matched Round 15: 4.7% careless, 54.7% average and 71.2% careful. These are simulator outcomes, not human playtests.

## Attached comparisons

- [761 · Open case, before and after](../../deliver/Horror%20VR%20Game%20-%20761%20-%20Open%20case%20warning%20in%20Antiquities%20before%20and%20after%2C%20with%20both%20halves%20of%20the%20blink%20-%201280x2052.jpg). On desktop at 42.50 s look to the left of the pale wood, not at the key. The red patch is absent in the first frame and present in the second. The bottom pair shows it bright and dim on Quest graphics, 0.25 s apart.
- [762 · Closing the door and turning the key](../../deliver/Horror%20VR%20Game%20-%20762%20-%20Closing%20the%20case%20and%20turning%20the%20key%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). Both eyes of the Quest 3 emulator, from the same repair. The left glove takes the door, releases it and turns the key. The red wash on the frame and the hands is strong during the repair. The glove can still cover the backing behind the key.
- [763 · Both signals turn green](../../deliver/Horror%20VR%20Game%20-%20763%20-%20Green%20lights%20after%20the%20repair%20on%20desktop%2C%20Quest%20graphics%20and%20in%20both%20emulated%20eyes%20-%201280x1972.jpg). Desktop after the turn, Quest graphics at halfway and after the turn, then both eyes after letting go. The indicator on the dark left upright is easy to pick out, but the post itself is still hard to see. The small mark and the backing are plain rectangles, not finished materials.

MEASURED: [sheet assembly](../../tools/lib/case-plates.mjs) used 11 complete frames from the recorded visits at their original exposure. The stereo rows show the two recorded eyes together. The labels sit outside the game pictures. A second assembly matched the JPEGs byte for byte and the placement record `out/work/proof249-a/record.json`, SHA-256 `83da54f9c08283726386631739cd4d46a941dd3666ca2202902359c262c0ddfd`. The lead checked each sheet in full at native width and at 390 pixels. All decoded RGB values in the three attached copies matched the inspected originals.
