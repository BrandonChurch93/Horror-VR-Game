# The Statue reaches through the sarcophagus doorway

MEASURED · Dec 26, 4:32:06 AM MT · R725 · Lead 1190. The old lid hid the Statue in both eyes 0.37 seconds after it caught the guard. With the lid open, the top of its head shows in the dark. The head and both hands show when the light returns at 0.70 seconds. Use the opening only when the Statue interrupts entry into the upright sarcophagus in VR. It closes on black or on leaving VR. The final movement no longer shrinks past its resting size. Neither the camera nor the rules changed.

The guard has fixed the PA, phone and display case. In the recorded night, sprinting for the upright sarcophagus draws the Listener. Sneaking all the way there lets the Statue catch up instead. Backing away with the flashlight on the Statue buys enough time to get inside. The change concerns only the failed quiet entry, not which route wins.

## Pictures

The columns are the left and right eyes of the Quest emulator. Read down a column to follow one eye. Each row is a pair of 640 × 640 browser views with a caption outside the game. No crops or brightness changes. The first row of 1547 is the earlier game. All other rows come from the tested package. See [how that package was verified](#installed-game).

- [1547 · Before and after the lid opens](../../deliver/Horror%20VR%20Game%20-%201547%20-%20Statue%20stand-in%20emerging%20from%20behind%20the%20sarcophagus%20lid%20in%20emulated%20VR%20-%201280x2100.jpg). Compare 0.37 s at the same eye pose with the light out. Look again when the light returns at 0.70 s.
- [1548 · The last dark movement](../../deliver/Horror%20VR%20Game%20-%201548%20-%20Statue%20stand-in%20closing%20in%20during%20the%20last%20dark%20flicker%20in%20emulated%20VR%20-%201280x2100.jpg). Three consecutive simulation steps, +46 through +48. These were between recorded views in the [previous trial](lead-1189-bronze.md#between-the-flashes).
- [1549 · The last dark step and the next flash](../../deliver/Horror%20VR%20Game%20-%201549%20-%20Statue%20stand-in%20on%20the%20last%20dark%20step%20and%20the%20first%20lit%20hold%20in%20emulated%20VR%20-%201280x1400.jpg). Step +49 is still dark. At +50 the head and hands have stopped moving.
- [1550 · The escape](../../deliver/Horror%20VR%20Game%20-%201550%20-%20Backing%20away%20with%20the%20flashlight%20and%20reaching%20dawn%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg). A different outcome on the same night. Back away with the light on, take the grip, then wait in cover for dawn.

MEASURED by inspection: In 1547 the old view is a dark panel with a green edge. At the same instant in the new view, a blue rim outlines the head in both eyes. The lit row shows a pale oval between two block hands. The head fills more of each eye over the three dark steps in 1548, but its lower outline nearly disappears against the body. In 1549 the light returns on a blank oval, with a hand on either side. In 1550 the flashlight catches the figure beside a partition. From cover its head is at the right of the opening, above the case, and the exit words sit below. The last row shows the dropped chain at the doors.

## The three routes

MEASURED: [the original run](lead-1187-clasp.md#same-start) and the [first open-lid trial](lead-1189-bronze.md#the-three-routes) supply the controls. The [new replay](../../tools/lib/taper-run.mjs) starts from the title on seed 7 for all three visits. Only one stationary packet after the Statue catch is divided into shorter packets. The [comparison](../../tools/lib/taper-check.mjs) checks the expanded inputs, log entries, two eye matrices, redraws, title report and the next deliberate trigger pull. The display and read columns show matches with the first trial over current totals. A saved display can have several reads, including one without the pursuer.

| Route | Packets | Last night step | Displays | Stereo reads | Night report |
| --- | ---: | ---: | ---: | ---: | --- |
| Sprint | 1,022 | 38,461 | 25 / 25 | 85 / 85 | Night 1: The Listener caught you at 5:20 AM, with 3 of 3 faults fixed. |
| Sneak | 1,067 | 39,046 | 26 / 31 | 90 / 110 | Night 1: The Statue caught you at 5:25 AM, with 3 of 3 faults fixed. |
| Flashlight retreat | 1,236 | 43,186 | 35 / 35 | 112 / 112 | Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors. |

All 86 earlier displays, including all 287 of their RGB reads, match R724. Of these, 251 reads outside the affected catch also match the [original game](lead-1189-bronze.md#the-three-routes). Twenty reads at the five additional displays have no previous image for comparison. At each of these, the live pair, a stopped redraw and restoration after removing the pursuer agree. Removing it alone changes the picture. The eyes, guard, other actors and grip state stay fixed.

Both catches first cut to black at +85 and remained black at the sampled +145 and +179. The title returned at +180. All three visits reached step 15 of Night 2 on seed 8. For the successful hide the body changes at 39,106. The first retained display inside is 39,121. Inserting a display at the body transition would change the [recenter timing](lead-1187-clasp.md#the-escape).

## The last flicker

The previous trial sized the head for the available space at every pose. Late in the lunge, the head went too far forward, shrank, then grew again. The [revised path](../../tools/lib/taper-source.mjs) uses the pose the stand-in will actually have at full reach. It moves toward that point in the last dark interval and eases the head size toward its final value. The current clearance limit still applies. Progress comes from the dark portions of the flicker, so the Statue stays still under the light.

MEASURED: [the movement check](../../tools/lib/taper-motion.mjs) evaluated 289 poses at quarter steps from +12 to +84. These are geometry samples, not 289 recorded frames. The five lit holds were motionless. The 127 early samples through the preceding hold and the final pose match the previous trial. At 72 bearings and five distances the largest absolute matrix element error between the predicted and actual final pose was 1.4654943925052066e-14. Those 360 checks test the endpoint calculation, not 360 complete approaches.

| Step | Light | Prior scale | New scale | Midpoint gap, m | Prior left, px | New left, px | New right, px |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| +44 | Off | 100.000% | 99.946% | 0.246813 | 444.8 × 562.5 | 445.9 × 561.9 | 414.2 × 561.9 |
| +45 | Off | 100.000% | 99.454% | 0.216542 | 475.4 × 626.5 | 477.2 × 609.0 | 442.8 × 609.0 |
| +46 | Off | 100.000% | 98.638% | 0.190015 | 520.1 × 705.4 | 514.2 × 657.9 | 475.3 × 657.9 |
| +47 | Off | 100.000% | 97.730% | 0.165836 | 599.9 × 826.3 | 548.1 × 710.0 | 507.2 × 710.0 |
| +48 | Off | 94.293% | 96.964% | 0.141827 | 594.7 × 830.0 | 572.3 × 772.7 | 538.6 × 772.7 |
| +49 | Off | 95.669% | 96.573% | 0.116399 | 602.0 × 857.2 | 599.6 × 852.1 | 589.4 × 852.1 |
| +50 | On | 96.560% | 96.560% | 0.112268 | 607.9 × 870.7 | 607.9 × 870.7 | 604.3 × 870.7 |

The extents are projected widths × heights of the uncut head, so they can exceed the eye image. In the prior trial, the smallest scale was 93.633% before the final 96.560%. The new minimum is the final scale. Here are the peak changes during the last stroke, with the step interval for each measurement.

| Measurement | First trial | Installed |
| --- | --- | --- |
| Head scale over a whole step, percentage points | +47 to +48: 5.707 | +46 to +47: 0.908 |
| Head scale over a quarter step, percentage points | +47.5 to +47.75: 2.345 | +46.25 to +46.5: 0.230 |
| Largest drop in projected width or height over a quarter step, px | +47.5 to +47.75: 23.885 | No drop |

MEASURED: minimum distance from the eye midpoint to any tested triangle was 0.112268 m on this approach. The [catch settings](../../config/rules.json) require 0.11 m and set the reach to 0.45 m. The gap is not a per-eye minimum. No tested triangle reached either near plane. The [separate lifecycle check](../../tools/lib/taper-hooks.mjs) left and re-entered at +47, +50 and +72, checked the original geometry, head and light on leaving, and repeated the check on black and at restart. This exercised the drawing functions, not a real device disconnect.

## What changed in each eye

MEASURED: [the stereo check](../../tools/lib/taper-eyes.mjs) compares the game with a stopped redraw of the same view missing only the pursuer. It identifies the nearest head, hand, body and room triangles independently. The first two count columns cover the entire figure. The following three count pixels assigned to individual parts. A count requires an absolute difference greater than three mean RGB levels. A dash means no prior view. Each pair is left / right.

| Step | Light | Original | Now | Head | Hand A | Hand B | Head cells |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| +0 | On | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +1 | On | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +6 | On | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +12 | Off | 0 / 0 | 4,892 / 4,765 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +22 | Off | 0 / 0 | 82,495 / 74,606 | 22,485 / 14,423 | 0 / 0 | 0 / 0 | 730 / 582 |
| +27 | Off | 0 / 0 | 87,710 / 75,743 | 27,496 / 17,536 | 0 / 0 | 0 / 0 | 887 / 684 |
| +42 | On | 0 / 30,743 | 228,015 / 233,154 | 150,761 / 156,904 | 11,701 / 13,842 | 17,190 / 17,673 | 9,022 / 9,023 |
| +46 | Off | — | 189,237 / 175,647 | 131,403 / 112,779 | 6,588 / 11,311 | 30,588 / 31,782 | 1,293 / 840 |
| +47 | Off | — | 207,253 / 201,030 | 147,901 / 133,997 | 5,849 / 11,209 | 36,642 / 38,872 | 1,003 / 575 |
| +48 | Off | — | 228,686 / 231,200 | 171,095 / 161,353 | 5,465 / 11,390 | 37,815 / 42,919 | 568 / 259 |
| +49 | Off | — | 251,465 / 260,860 | 204,274 / 203,646 | 5,433 / 12,800 | 29,591 / 29,963 | 199 / 28 |
| +50 | On | — | 348,370 / 377,969 | 278,476 / 284,984 | 20,084 / 43,757 | 27,249 / 25,748 | 17,165 / 17,447 |
| +72 | On | 81,447 / 151,659 | 348,370 / 377,969 | 278,476 / 284,984 | 20,084 / 43,757 | 27,249 / 25,748 | 17,165 / 17,447 |
| +84 | On | 81,447 / 151,659 | 348,370 / 377,969 | 278,476 / 284,984 | 20,084 / 43,757 | 27,249 / 25,748 | 17,165 / 17,447 |

The final column counts complete 4 × 4 cells inside the head with a mean luminance change greater than 12 levels. A pixel difference is evidence of a visible contribution, not proof that a player can identify the face. The first sampled head contribution in both eyes is at +22. Both hands first contribute in both eyes at +42. The images with and without the Statue, the eye matrices and the final fitted scale agree at +50, +72 and +84 within each condition.

MEASURED: The head still makes no measurable contribution at +12 in this view. In the last dark step only 199 left and 28 right head cells clear the contrast test. The bright close-up is still a blank stand-in, not the approved face. The grip instruction overlaps the Statue earlier on the separate escape route. Whether it hides an identifying feature is UNKNOWN. UNKNOWN: comfort, visibility and frame rate on a physical headset. No score, change to provisional darkness 3, or change to the approved Statue or catch references.

## Installed game

MEASURED: the [game merge](https://github.com/BrandonChurch93/Horror-VR-Game/commit/cf8d2e7ff7d00685bfd979702fcfe903b1bec036) changes only [the VR drawing code](../../src/xr/index.js). The original room export stays in place. If the Statue interrupts entry at H17, the renderer rotates the front about its jamb and gives the open shell an inside. It releases this temporary geometry at the cut or on leaving. No general rule makes enemies draw through walls.

The capture used the same SwiftShader browser and old build stamp as the control. The [installed-package check](../../tools/lib/taper-build.mjs) compared all 135 files. It reversed only the commit stamp in the compiled script and the generated script name in the page. Both recovered the recorded bytes. The other 133 files matched outright. The pictures are from that tested candidate, not a second run on a physical headset or on the hosted site.

The play package by itself timed out in the Film setting at 90 seconds. All 135 files served locally matched their hashes, but [the Film setting](../../src/main.js#L267) asks for 2K textures that the play package excludes. For capture tests only, the local server also had the 24 recording maps from the earlier film check. Their sorted checksum list has SHA-256 24db5a8fded69c2fc83a5086099ccd6162a9e2f150fbec9f84a20aa591e21c39. The game code and timeout stayed the same.

With those inputs the isolated build passed smoke and repeated the same five film test frames (0, 45, 123, 240, 359) in both orders and on a fresh page. The film test used two samples, not a new preview render. After removing the extra inputs, the general game client opened the Security office from the play package. The project gate passed. The tracked reference report did not change. There was no change to rules or balance settings and no new balance measurement.

## Repeat the check

Use [the original inputs](lead-1187-clasp.md#repeat-the-check) and [the prior package](lead-1189-bronze.md#repeat-the-check). Run one command at a time under the project monitor. The older loaders compile against the original game, so for a new recording use the parent 589b136e17b713208fa5b3504fc0b1931a2cefec with these eight test modules available. Do not revert the active branch. NEW and PAGES must be new directories. For saved inputs substitute read for run, and for retained pictures use delivered in place of write and read.

```sh
export AMBER=out/work/amber561 CLASP=out/work/clasp569 BRONZE=out/work/bronze571
node tools/lib/taper-run.mjs run out/work/NEW
node tools/lib/taper-motion.mjs "$CLASP"
node tools/lib/taper-check.mjs out/work/NEW
node tools/lib/taper-eyes.mjs out/work/NEW
node tools/lib/taper-hooks.mjs out/work/NEW
node tools/lib/taper-stills.mjs labels
node tools/lib/taper-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/taper-stills.mjs read out/work/NEW out/work/PAGES
```

For the installed game, use `node tools/lib/taper-build.mjs cf8d2e7ff7d00685bfd979702fcfe903b1bec036` with its recorded tree bcb76b249530f07b448db1d30dfb7926d176fc2e. Local replay files stay outside the repository.

Run the capture checks in an isolated copy so the tracked report stays untouched. Serve the 24 verified recording maps at `dist/tex/<surface>/<map>_2k.jpg` only on loopback during `npm run -s determinism -- --dist --samples 2` and `npm run -s smoke -- --dist`. Check the original 135-file manifest before and after each test. Start the ordinary play client without those maps.

| Check | SHA-256 |
| --- | --- |
| VR module | 7746c146e655a859a8de8afaa06b91fb6cce07945afc62373ab68d6cf6b713cf |
| Recorded package | 998a9da33841604508b887cd5c2a62f93bc1c48f44b4c4bde5be392147e7b080 |
| Installed package | 39477041ddfe9673bcdfbc076b09f2df64457115ec7ff34f3a30ae4f4b3d234b |
| Unchanged assets | f8b420a80e7d4ae9c54f3f77dc93b2d7bdfa8043bed0b7f6ed55723cb3c62026 |
| Route logs | 40a9731812c180607cbab05c6e9f0439faa5799b8eea2d72a64aea00ebdd9f0e |
| Eye analysis | bc31df9e3c90d05b1dad962b5d174323cbdf55090bf8a0c3a63880ee3ad4f093 |
| Motion | a1d1a3e0147d83a6a0ea923fbcec32516e24b51c9b7fa2e9d20c18b4ed123ddd |
| Leave and restart | 781f53b7e7b7b200c6168e3cb113f6a7051d4ded391598bc18de77552439dd1f |
| Picture index | e4cce210534b5f903a26f3253639ff1ad337d7fae2c990c67a04261fa8329166 |
| Determinism report | 66503df6c6dce1e8e1a741e977a786e4400807d71ff92f3b65cb5b769766bbd9 |

## The next run

R726: on the H17 escape, check where the grip instruction crosses the Statue at steps 38,970 and 38,990. Isolate text, hand, head and body in both eyes before moving anything. If a cue hides a feature, test one local placement on the same approach. Keep the left grip, the view during the turn, the first hidden display at 39,121, the Listener catch on the sprint, the Statue catch on the quiet approach and the win with the beam. If there is no meaningful obstruction, leave the words alone and move to the next unfinished hand action.

Keep the [earlier measurements](lead-1187-clasp.md#the-escape) separate from a judgement about readability. The guard must still be able to see the pursuer and reach the grip without a forced turn.
