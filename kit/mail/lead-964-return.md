# A grip below the PA handle and a flashlight that switches on by itself

Dec 19, 2026, Mountain Time. Rough Phase 5. [Repeat the grip and sightline tests](../../FLOWS.md#sliding-a-closed-glove-below-the-pa-pull-lead-964) or [repeat the flashlight comparison](../../FLOWS.md#returning-to-a-flashlight-without-another-press-lead-964). These are two independent problems. Neither uses a physical headset.

## The PA grip is still held

MEASURED: in the [wall game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/41001a61fbd406ff32f126883db3976af1794fba) on seed 54, the player can take the temporary pull and lower either closed glove until it is visibly separated from the pull. The game still counts it as held. The door does not turn and no repair time is earned. This reproduces a real input path in emulation, not just the [reflected pose](lead-963-hatch.md#the-second-hatch-is-not-pictured) of the earlier geometry test.

The 30 new poses replace the upward test and its return, one body step per input. No new stand or longer reach. The other 35 hand records per visit, the night and the route match. The take count is one, the release count zero and the same handle stays held up to and including the return to centre. Step 2917 records one release. The game uses a 120 mm take distance and a 200 mm hold distance. We tested the descent through **199 mm**, not a new boundary or a claim about what happens beyond it.

| Step | Down from centre | What happened in the game | What the proposed 291 wood would do |
| --- | ---: | --- | --- |
| 2882 | 0 mm | Glove on temporary grip | Clear of boards |
| 2889 | 105 mm | First sampled positive gap to the temporary grip | Clear of boards |
| 2893 | 141 mm | Grip held | 0.658 mm clear of the bottom board |
| 2894 | 142 mm | Grip held | First sampled intersection, six triangle pairs per hand |
| 2897 | 150 mm | Gap to temporary grip: left 45.181 mm, right 44.963 mm | Bottom board: 102 pairs left, 94 right. Foot of the pull: 24 more on each side |
| 2901 | 199 mm | Gap to temporary grip: left 93.371 mm, right 93.301 mm | Bottom board: 143 pairs left, 209 right |
| 2904 | 150 mm | Returning, still held | Same contacts as at 2897 |
| 2912 | 0 mm | Back on the grip | Clear of boards |
| 2917 | 0 mm | Glove open, part released | Clear of boards |

MEASURED: each pose used the actual transformed mesh. The largest difference from translating the parked vertices was under 0.000084 mm. The 291 board top is at 1,362 mm. The lowest glove vertex is at 1,362.658 mm on 2893 and 1,361.658 mm on 2894. The 150 mm intersection matches the earlier synthetic prediction. The 11 affected observations per hand are one excursion, not 11 different attempts. No sampled crossing of the proposed fixed frame. The grip itself, the temporary grip and the original solid oak are separate tests, not exclusions from the record.

Only after the low grip is released does the normal swing and plug pull earn the two seconds. Both histories record the first work tick at 50.25 s and completion at 53.75 s. The eight stereo stops show the temporary parts, not 291. Both hand visits ran in Chromium 159.0.8154.6 with IWER 2.9.2 and SwiftShader. Combined: 130 hand observations, 440 rules callbacks and 242 local responses. Twenty deliberately altered records were rejected. Strict fit exits 1 with the same report as the expected-failure check. That is a hold, not a repair pass.

## What covered the plug

MEASURED: compare the saved rays through the two eyes, holding the plug, hands, socket and camera fixed. The original game, the pictured 290d model and the unpictured 291 proposal are separate geometry tests. At these right-eye samples, every newly obstructed ray hits just **the back of the recess** (model part `pocket floor`). It is not the lower board the hand crossed. The glove and plate can already block other rays.

| Working glove | Night time | Rays through plug | Clear in game | Clear with 290d | Lost to recess alone | Clear with 291 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Left | 52.75 s | 1,332 | 210 | 0 | 210 | 210 |
| Right | 52.75 s | 1,332 | 224 | 0 | 224 | 224 |
| Left | 53.25 s | 1,738 | 427 | 267 | 160 | 427 |
| Right | 53.25 s | 1,738 | 521 | 307 | 214 | 521 |

The [independent plane and triangle test](../../tools/lib/inset-depth.mjs) counted 30,980 target rays over 20 hand, eye and time combinations and checked its totals against the previous intersection method. Mislabelled eyes, original surfaces and step numbers were rejected in six negative controls. No originally clear ray was lost to 291 in these samples. This does not prove visibility in a rendered build, contrast, comfort or every approach angle. A first comparison stopped because the saved overlay omitted an undefined wall-seat field. The reader now specifically requires that field to be undefined on the overlay and compares all remaining metadata, including the separate wall control. It reused the visits without another overlay run.

Decision for Play and VR: do not take either hatch. Keep R454 and QA 7 open. A design must account for retained grip below the handle, the wood and actual socket, pin, full sweep, pulled plug on forced return and who owns the moving parts. No larger reach, opaque-surface shortcut, altered timer, forced player step or extra light. Keep the wall lamp, both hands and keyboard. The small prompt and the 195 calculated Quest-call stop stay separate. No fourth repeat.

## Why the flashlight changes

MEASURED: [the VR entry fix](lead-958-relay.md) handles starting a session. This fault occurs **inside** a session. The old input reader remembered that the trigger had been released. An absent controller then looked like a released button to the edge detector. When the controller returned down, an extra pull was reported. A second path was a trigger used in the headset menu while game input was suspended.

The VR owner's first source `a1d58ba` fixed absence of the gamepad but still switched on the menu return. It and its separate test child `8502f78` stay outside the game. The single-file replacement `97e8350` also clears the release flag when the game stops reading the controllers. A missing pose with a live gamepad does not clear it. A down trigger on the first read back, including a pull made on that exact read, is ignored until the game sees a release. An up trigger arms immediately, even on a display with no body step. There is no timed lockout.

The independent rerun of the owner's input test gave 12 of 20 on the original and 20 of 20 on the replacement. All other reported controls matched across 100 runs and 6,908 input observations per build. The menu comparison passed 11 of 11 required cases on the replacement. The first-read ambiguity above was a separate note, not another pass. The same bench still reported a second settings-panel press and a tablet toggle after a lost controller. These do not measure an in-game menu or tablet action and are not fixed by R472.

## What changed in play

MEASURED: from the title, start seed 83 by keyboard and enter one emulated Quest 3 session in the Security office. Test both hand assignments on both builds. No player movement, forced light state, room light change or enemy manipulation. These are the body steps at which the flashlight changed in at least one version, not a list of sampled video frames. A row can end with both lights in the same state even though only the original changed.

| Body step | Event | Original game | Replacement |
| ---: | --- | --- | --- |
| 61 | First deliberate pull | Off | Off |
| 78 | Same trigger down on controller return | On | Stays off |
| 107 | Release seen at 106, then a pull | Off | On |
| 123 | Released before loss, down on return | On | Stays on |
| 153 | Released before loss, down on return | Off | Stays on |
| 183 | Still down on return | On | Stays on |
| 213 | Back up at 212, then a fresh pull | Off | Off |
| 228 | Pose lost, button available, fresh pull | On | On |
| 242 | Trigger down on leaving the headset menu | Off | Stays on |
| 257 | Release and fresh pull | On | Off |

Both old runs changed ten times each, including four controller returns and one menu return. The new runs changed five times each, only on the deliberate pulls. A return showing the trigger up at 212 allowed the pull at 213. That release occupied one display but no body step. Pressing at 228 while only the pose was missing switched the beam. Recovering the pose added no switch. At 271 the trigger was **up** and the last rules observation agreed with the beam in each game.

The [test input](../../tools/lib/torch-return.mjs) commands the button across the gap. IWER reported no button on the absent source, or while the menu had focus. Its internal gamepad value was zero then. This is not a measurement of a physical button during loss. The night also reads the previous body state at a rules boundary. At 107, for example, the new beam was already lit and the rules still said off. At 121 both said on. The reader checks both times instead of aligning them artificially.

### What the tests initially got wrong

The first baseline check treated the final released trigger as down. The saved command, reported button and gamepad at the end all said up. Correcting the command list and rereading the same two visits reproduced the original failure. The first two-build check then compared lit frames from different moments as though the beam were a still image. It stopped on the right hand at step 121 versus 106. The [dust shader](../../src/world/dust.js) uses time; the exact source of each changed pixel was not isolated. Do not replace an exact comparison with a tolerance. Keep the interrupted observations intact and use an ordinary uninterrupted controller on the old build at the same steps.

### Matching the same moment

MEASURED: the four interrupted visits produced 140 displays, 76 rules callbacks, 484 local responses and 16 stereo pictures. The [reader](../../tools/lib/torch-audit.mjs) rejected 56 deliberately altered observations. It compared the same player, aim, inputs and non-flashlight rules. The controller which came back down never supplied a new pull in the corrected game.

For the control, leave the original controller connected. Switch the light off at 61, release at 106 and pull at 107. Each hand took a separate visit, eight displays, 13 rules callbacks and 121 responses. These are not in the interrupted totals. At steps **76, 106, 121 and 181**, both eyes in the corrected, interrupted game matched the uninterrupted original, byte for byte in the lossless PNGs and decoded RGB. The beam was off, off, on and on respectively. The comparison did not rely on the JPGs.

At different times the lit view actually did change. Comparing 106 with 121 gave four differing pixels with the flashlight in the right hand and one with it in the left. Comparing 106 with 181 gave three and zero. That explains the test failure without declaring any threshold for ignoring differences.

### Separate input and startup tests

MEASURED: the [input-only test](../../tools/lib/torch-edges.mjs) checked every sequence of five observations from seven states: up or down with or without a pose, no source, no gamepad, or controls not read. It repeated the set with both hands and both initial light states. A down immediately after an observed up should switch the beam. A down on return without an observed release should not.

Across 67,228 sequences and 336,140 reads, both games took all 21,952 intended changes. The original made 10,976 extra changes and the replacement made zero. The other compared outputs matched on every read. These are counts for a finite model, not an estimate of how often a controller disconnects or what a real headset reports.

Starting from the title in the emulator with either trigger held left the light on. A release and pull turned it off at step 17 and another turned it on at 32. Separately, at the Paintings confessional (H20), the player entered VR hidden with the light on at 1291. The first hidden read switched it off at 1292. The rules had caught up at 1306. The [VR entry behaviour](lead-958-relay.md) still holds in these checks.

Decision: take the VR owner's second submission only, `97e8350`. R472 is corrected for the observed browser paths. Physical Quest behaviour is UNKNOWN. R471 (old test) and R473 (settings and tablet) remain separate.

## Other regression checks

MEASURED on the [single input change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/97e8350f4292b7a5378063f8831a10f7f4d901a0): only [src/xr/input.js](../../src/xr/input.js) changed after the two intervening records commits. The gate and ownership checks passed. The isolated build had 130 files. Apart from the script and its HTML entry, all 128 matched the original distribution. The controller visits used only that local distribution.

- The standard desktop client reached the Security office at 12:06 AM on the game clock. The separate browser smoke test walked 3.97 m, loaded autopilot and the film camera, and reproduced all six checks from the previous game. With twelve faults requested two seconds apart, all ten stress nights ended without an exception. This is not proof of completing each repair by hand.
- The simulator used 1,500 nights for each of the three play styles. Careless won 4.7%, average 54.7% and careful 71.2%. The complete results matched Round 15's recorded comparison. This checks for regressions in the night rules, not controller behaviour.
- The 960 × 540 Sculpture court sweep matched in forward, reversed and fresh-page runs at frames 0, 45, 123, 240 and 359. These tests and the smoke test temporarily added the same 24 local film textures as the previous game. The links were removed and the distribution checked again after each. SwiftShader only. No film or headset performance claim.

## Reproduction records

MEASURED: the two builds are pinned in [comfort-release](../../tools/lib/comfort-release.mjs). The SHA-256 values identify the compiled script in each distribution, not the Git tree. [FLOWS.md](../../FLOWS.md#returning-to-a-flashlight-without-another-press-lead-964) gives the commands. Local visits and reports stay out of Git.

| Game | Commit | Script SHA-256 |
| --- | --- | --- |
| Original | `41001a61fbd406ff32f126883db3976af1794fba` | `97b4a10614adb8efeae51f22b8c8910860dde8481f1ca98caef0c33160faaeb9` |
| VR 260 | `97e8350f4292b7a5378063f8831a10f7f4d901a0` | `958f2d57edc8ee826727416de4a2ab39e634aae4fdeb9e3e554ac6707f638412` |

| Local report under out/work | SHA-256 |
| --- | --- |
| lines346.json · plug sightlines | `fe88f5cbcc0844646ba90f4a58ef4ddfe46299293dda2b4f403fbb2fbf35ef11` |
| hold346.json · retained grips, expected refusal | `10671f58522213df1641da07d6702a8e11d375e46a9c996df1554d231989e3d4` |
| base346.json · original interruption only | `8a57829022f4179a3b73d97bc7b27e09952fe541ca2f96e1fb623a60d8f51978` |
| trial346.film · five-frame comparison | `9378632383da35c5e0542917a96bd1de8ac4dce5f83ed702ae9bf18f141248a9` |
| return346.json · interrupted and uninterrupted comparisons | `6ca195b3b880e59b6f14663459e327b7ba0f01dff683168933051304a374af62` |
| edges346.json · finite input sequences | `aace444d4723e496778ff70d77f7b0cd18dedf3e3421547bc9c1569138e8aca7` |
| proof256-a/record.json · four pictures | `ce91258393778638e78403e089478a4b056d45816b55a170b128bfea162c4f6c` |

## Attached comparisons

MEASURED: [four JPGs](../../tools/lib/return-plates.mjs), 1280 × 2100 each. Fourteen placements checked against the stereo originals. The two grip sheets show the temporary handle. Their labelled detail crops enlarge the left eye twice and multiply RGB by four. The crops cut through the instruction to keep the glove and handle in view. The full views retain the original prompt and its overlap. No oak trial is shown. The two flashlight sheets use the game frames without an exposure change.

| Picture | What to look for | Archive bytes | Archive SHA-256 |
| --- | --- | ---: | --- |
| [782](../../deliver/Horror%20VR%20Game%20-%20782%20-%20Left%20glove%20below%20the%20PA%20handle%20in%20emulated%20VR%20-%201280x2100.jpg) | Left glove at 150 and 199 mm below the pull. The door stays shut. | 308519 | `5e901fc5e76ff697300199ac9bc2df97cd2a16ce15dcb3a68cd4e36a9aaaa788` |
| [783](../../deliver/Horror%20VR%20Game%20-%20783%20-%20Right%20glove%20returning%20to%20the%20PA%20handle%20and%20letting%20go%20in%20emulated%20VR%20-%201280x2100.jpg) | Right glove below the pull, back at centre and released. | 288279 | `3b511a833fcc57d890cff15981079bca62cd269218b78734bcab89843d93839f` |
| [784](../../deliver/Horror%20VR%20Game%20-%20784%20-%20Flashlight%20before%20and%20after%20reconnecting%20the%20right%20controller%20in%20emulated%20VR%20-%201280x2100.jpg) | Right trigger on return. The old beam lights the doorway without a pull. The new one stays off. | 237000 | `0566f4b4ca585aed469c37b5f6d07938887c7dba1c5920ad8b330c49f3aaab3e` |
| [785](../../deliver/Horror%20VR%20Game%20-%20785%20-%20Left%20trigger%20held%20on%20return%20and%20pulled%20again%20in%20emulated%20VR%20-%201280x2100.jpg) | Left trigger on return, after a release and pull, then held on the next return. | 258856 | `1c518977b01a1ef00ac9ac4ff3007dc153f8bcba74f272f0de2fe7a5a2d5af57` |

The four independently attached copies match the archive in decoded RGB. The byte counts and hashes are for the files in `deliver/`, not the copies after attachment metadata was added.
