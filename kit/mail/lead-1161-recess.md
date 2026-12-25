# R696 · Caught a quarter second into the curtain entry

Dec 25, 7:46:32 AM MT · Lead 1161 · Rough game · [Player route](../../FLOWS.md#from-the-window-to-the-curtained-alcove)

## Two endings

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) in software Quest 3 emulation. The Listener caught the guard a quarter second into the curtain entry after a sprint. On the same route at half stick tilt, the guard hid, watched the Statue pass and survived to 6 AM with all three repairs complete. The two reports agree with what happened. A fresh left trigger press after each report started Night 2, seed 10, in the Security office.

| Route | Entry started | Fully hidden | Report on the title screen |
| --- | ---: | ---: | --- |
| Sprint | 534 s | Never | Night 1: The Listener caught you at 4:27 AM, with 3 of 3 faults fixed. |
| Half tilt | 542.5 s | 543.75 s | Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors. |

MEASURED: both visits began at the title on seed 9. The guard hid in the wolf diorama, the campaign tent and the Staff locker. He fixed the Armour hall motion sensor at 111.75 s, the Staff phone at 296.75 s and the window in Paintings at 528 s. Through release of the latch at step 31,712, the first 950 controller packets, player states, 2,115 rule updates, patrols and two shared moving images matched the [level-gaze run](lead-1160-transom.md#the-green-light). No save state, teleport, altered hunter, time skip or scripted hide.

## The last crossing

MEASURED: the flashlight stayed off. The guard turned west, sidestepped past the bench and followed the aisle to the curtained alcove. Both visits travelled 11.266667 m by stick, excluding the entry motion. The sprint took 169 movement steps and the half-tilt crossing took 676. The left glove reached the same edge from the same position. H19 was available and H20 was locked.

The [grip check](../../tools/lib/recess-check.mjs) reconstructs travel from the controller, not its pointing ray. At 199 mm the bar had not fired. At 201 mm the handle stopped at 200 mm and sent exactly one request. The Listener heard running on nine rule updates from 530.5 through 532.5 s. On the sprint the guard started getting in at 534 s. The Listener caught him at 534.25 s, before the fourth hide counted. The quieter crossing made no such sound in the rules. At 543.75 s the guard was inside. No hunter identified H19 before dawn.

MEASURED in [separate controller replays](../../tools/lib/recess-controls.mjs), not additional browser pictures: the short pull and open glove caused no request. Both lost to the Listener while idle. A walk with a full grip also reached dawn. The game [marks a completed hide under pressure](../../src/sim/night.js#L345) when an awake hunter is within 20 m by path. That flag was true on the walk and false on the sneak. It does not mean the test put the player in hiding.

## What reached each eye

MEASURED: removing just the Listener at the same stopped pose made no difference to the recorded eye images on the sampled approach, at contact, or one and six display steps later. At contact its drawn origin was 1.778383 m away, 172.89° from the viewing direction. That is the drawing, not the rule distance. At +12 the first positive sample changed 37,629 left and 36,521 right pixels. The lunge was still visible at +84, then both eyes went black at +85. UNKNOWN: the exact first visible step between samples. The catch is a featureless stand-in, not an approved creature.

MEASURED: from the alcove, the Statue contributed pixels to both eyes at six sampled poses from 631.5 through 633.75 s. Its nearest rule sample was 632.25 s. At that pose the live view changed by 19,120 left and 18,894 right pixels when the Statue alone was removed. In a separate stopped test without the hiding mask the changes were 20,905 and 20,656. Do not substitute the less obstructed test for the guard's actual view. The doors sequence started on step 43,186 at rule time 719.75 s. The game clock showed 6 AM, the chain dropped and the win report counted all three repairs.

MEASURED: At 120° and 165° the entry instruction extended beyond the right edge of both eyes on both routes. From hiding, a grey bar crossed the tablet repair line in both eyes. The table gives the rightmost projected edge of the entry instruction. The right border of an eye is 1.000. These are bounds, not photographs at those four intermediate poses. By the time the glove took the edge the instruction was back in view.

| Pace | Step | Turn | Left eye | Right eye |
| --- | ---: | ---: | ---: | ---: |
| Sprint | 31,961 | 120° | 1.075 | 1.039 |
| Sprint | 31,991 | 165° | 1.067 | 1.032 |
| Half tilt | 32,468 | 120° | 1.151 | 1.105 |
| Half tilt | 32,498 | 165° | 1.067 | 1.032 |

MEASURED: at step 33,060 (550.75 s) the tablet had the Lobby feed, 4:35 AM and “Nothing broken right now.” The exit instruction did not cover the repair row or the nine buttons. The [separate grip check](../../tools/lib/recess-eyes.mjs) projects the inner bar into each eye. It compares the original RGB, the frame without the tablet and the frame without the prompt, not a JPEG. The grey area in picture 1450 crosses the repair row.

| Eye | Repair row samples | Changed without tablet | Within projected grip | Unchanged, matching grip grey |
| --- | ---: | ---: | ---: | ---: |
| Left | 2,471 | 2,144 | 333 | 327 |
| Right | 2,536 | 2,231 | 310 | 305 |

UNKNOWN: which exact letters the grip alone covered. This exposure has no redraw omitting only the inner grip. An empty fault list is not proof of a readable message.

## Pictures

MEASURED: each row is a moving 640 × 640 view per eye, side by side, with a separate caption. All nine rows came from the recorded visits at native scale. No diagnostic redraw, artificial light or crop is in these JPGs.

- [1449 · Sprint and catch](../../deliver/Horror%20VR%20Game%20-%201449%20-%20Sprinting%20to%20the%20curtain%20and%20the%20Listener%20catch%20during%20entry%20in%20emulated%20VR%20-%201280x2100.jpg): 531 s, the completed slide at 533.75 s and the Listener stand-in 42 display steps into the catch.
- [1450 · Half tilt and tablet](../../deliver/Horror%20VR%20Game%20-%201450%20-%20Sneaking%20to%20the%20alcove%20and%20checking%20the%20tablet%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg): 535.5 s, left grip before the slide at 542 s and the obstructed repair message from inside H19.
- [1451 · The view from cover and dawn](../../deliver/Horror%20VR%20Game%20-%201451%20-%20View%20from%20the%20alcove%2C%20front%20doors%20at%20dawn%20and%20the%20night%20report%20in%20emulated%20VR%20-%201280x2100.jpg): Statue stand-in at 632.25 s, the fallen chain at the front doors and the report before Night 2.

## Repeat the check

Use the [retained window visit and prerequisites](lead-1160-transom.md#repeat-the-check). Run these commands from the repository root, one at a time. The archive readers do not open a headset session. For new recordings use a new folder, the same package and software control, the one-renderer lock and the project's disk and time checks. Do not overwrite either comparison.

```sh
export DIORAMA=out/work/diorama532
d=out/work/recess543
node tools/lib/recess-live.mjs
node tools/lib/recess-controls.mjs
# Fresh capture only: node tools/lib/recess-run.mjs run NEW_FOLDER
node tools/lib/recess-run.mjs read "$d"
node tools/lib/recess-check.mjs "$d" out/work/transom542-level
node tools/lib/recess-eyes.mjs "$d"
node tools/lib/recess-guards.mjs "$d"
node tools/lib/recess-stills.mjs read "$d" out/work/proof453
```

MEASURED: the [recorder](../../tools/lib/recess-run.mjs) used Chromium, WebGL2 and SwiftShader. Each visit received 126 loopback replies for 125 distinct files. The archive held 74 distinct stereo images in 12,415,225 bytes including state. The layers include stopped comparisons. They are not a frame rate. The [negative checks](../../tools/lib/recess-guards.mjs) rejected 64 changes to copies of the evidence, including a false clear repair row in each eye separately.

| Visit | Controller packets including restart | Last Night 1 step | Rule updates | Stereo samples | Layers |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sprint | 1,010 | 32,056 | 2,138 | 28 | 102 |
| Half tilt | 1,207 | 43,186 | 2,880 | 38 | 142 |

MEASURED: Three test assumptions failed and were corrected: the walk counted as a hide under pressure, west was +90° rather than 270°, and one idle packet had to end at the first hidden step to match the rig turn on the next three steps. Both movement histories and rule histories then matched their independent replays. No game code or recorded frame changed to accommodate the tests.

- Installed package b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145. Recording 8208e5f5e8028726192fb8c85a54f258cf66adfab3b7c728e3943d0fd3cb2771. Visit records: sprint 7458bd4f1cc01d8128f933079d9bef9756e921d340491a03a452e1e54a5e8c9b, sneak e5721e65fb7e664c5f9eaa01730ab7c605dbb0bf26b96cc7d3a0882590aa5a4d.
- Controller tests dc6102cdfd0bec3c6413119056c6176caf9b3aee5bb04194a693fb40d36de23f. Replay b61eb86cbebd4693ca4be7ee77ce243b39b116b5f8fc98e27d67965f0154dc7a. Eyes 7d4bd0f535c5f27b8a573f5f7f61eb001b60471df33b9104d1f525fb4e627978. Negative checks e373e9beafb1e6cda311de987ac5c24008546df7b146b80b3ec71fe1b806bb8f.
- Picture selection 68263b02a918c34fd669ce91d843ca98675e3c310282a11c1f7d800581616cd8. Separate desktop startup: night office 12:05 AM 124 replies 1280 720 b373c20de437fb6a4d5f58eeb29df1282c5a333cb1d3d61a5000fa37f9eef1da.

UNKNOWN: comfort, legibility and performance on real Quest hardware, the current private revision and signed-out access. No new deployment, paid generation, quality round, film render or phase completion.

## The next run

R697: Replay the two seed 9 crossings. Capture the H19 entry prompt at 120° and 165° in each eye and test a local placement fix. Separately redraw the raised tablet at step 33,060 with just the exit grip omitted to identify the obstruction. Keep the working grip, player path, hunters, locker, timing, real catch and dawn. Do not hide enemies to make words fit.
