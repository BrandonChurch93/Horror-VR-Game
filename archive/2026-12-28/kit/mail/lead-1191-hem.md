# Keeping the Statue visible on the last retreat

Dec 26, 5:14:05 AM MT, job 573, lead 1191, R726. Work on the rough game, not a quality round. These are the current stand-ins in emulated VR.

MEASURED: At the stop by the glass case, the grip instruction crossed the Statue’s lower leg in both eyes. Placing it 18 cm lower left 11 clear pixel rows in the left eye and 14 in the right. Keep the game unchanged. On the turn toward the lid, the projected centre of the words rose 85.82 pixels instead of 44.13 in 50 ms of simulated time.

## Pictures

Read straight down one column for a single eye. The left column is the left eye. No exposure change, outlines or replacement art. Captions sit outside the views.

- [1551, the stop](../../deliver/Horror%20VR%20Game%20-%201551%20-%20Statue%20at%20the%20stop%20with%20the%20original%20and%20lower%20grip%20instructions%20in%20emulated%20VR%20-%201280x1400.jpg). The same instant in the game and with the lower instruction. Look between the glass case and the first letters.
- [1552, the lower leg at 2×](../../deliver/Horror%20VR%20Game%20-%201552%20-%20The%20Statue%E2%80%99s%20lower%20leg%20with%20the%20words%20shown%20removed%20and%20lowered%20in%20emulated%20VR%20at%202x%20-%201280x2100.jpg). Original, instruction removed in a stopped redraw, then the lower placement. The middle row is not a game option. Same 320 × 320 area of each 640 × 640 eye starting at (166, 164), enlarged by repeating pixels before JPG encoding.
- [1553, reaching the edge](../../deliver/Horror%20VR%20Game%20-%201553%20-%20First%20prompt%20left%20grip%20and%20view%20from%20inside%20the%20sarcophagus%20in%20the%20VR%20trial%20-%201280x2100.jpg). The trial at the first prompt, as the left glove takes hold, then the first recorded view after hiding.
- [1554, three separate endings](../../deliver/Horror%20VR%20Game%20-%201554%20-%20Listener%20and%20Statue%20catches%20and%20the%20flashlight%20escape%20to%20dawn%20in%20the%20VR%20trial%20-%201280x2100.jpg). The Listener 42 steps after contact on the sprint, the Statue 50 steps after contact on the quiet route and the front doors 180 steps into dawn after the flashlight retreat.

MEASURED: I inspected all four JPGs in full. In 1551 the flashlight picks out a very thin, blank-faced figure against the pale wall beyond the glass case. In 1552 the first letters of “Left grip” cross the dark lower leg. Removing the words exposes the leg down to the case rail. Lowering them leaves a gap in both eyes. In 1553 the glove closes on a yellow edge beside a green strip. From inside, the case is visible through the opening and the Statue is a faint figure on the right. In 1554 the two catches fill the view with bright, featureless heads. The last row shows the chain on the floor under the blue door panes. These are stand-ins, not finished faces. The pictures do not show the intervening turn or establish readability in a headset.

## The stop

MEASURED: in the original [escape](lead-1187-clasp.md#the-escape), the instruction appears at step 38,970. The guard backs up with the right hand still lighting the Statue. At step 38,990 the guard stops, then turns toward the upright sarcophagus and reaches for the edge. These are the same control inputs and display times, not two attempts to line up a camera by eye.

The first table explains the overlap in the original. Each cell gives left / right pixel centres, except the final column which counts rows. Measurements use the raw eye images before JPG encoding.

| Step | Both removals, whole eye | Visible leg area | Text on leg | Both removals on leg | Bright on leg | Luma change over 12 on leg | Full rows crossed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 38,970 | 6 / 11 | 697 / 699 | 0 / 6 | 0 / 6 | 0 / 0 | 0 / 2 | 0 / 1 |
| 38,990 | 168 / 182 | 623 / 642 | 154 / 168 | 150 / 161 | 26 / 33 | 99 / 108 | 7 / 10 |

The [part test](../../tools/lib/hem-sight.mjs) removes the words and the Statue separately. Each removal is compared with the live image. The live, stopped and restored views must be byte-identical. “Both removals” counts a pixel only if taking out the words changes it and taking out the Statue in a separate redraw also changes it. This can include shadows or pixels near an edge. It does not mean the words are opaque.

The [depth comparison](../../tools/lib/parallax-depth.mjs) separates head, torso, arms, hands and legs from the room, both player gloves and the flashlight. It uses the front surface at the pixel centre, the original eye transforms and the replayed joints. “Visible leg area” is the projected, unblocked part of leg 0 in that test. “Text on leg” is a change there when the instruction is removed. “Bright” requires at least 128 in all three displayed channels. A full row has at least four open pixels of that leg and a change at every one of them. This is a geometric attribution, not a headset perception threshold.

At the first offer, none of the intersections on the leg carried bright type. At the stop, both eyes had bright letters over the leg. No measured text hit the head, torso, either arm, either hand, the other leg, the player’s gloves or the lamp at these views. The partial obstruction does not make the whole Statue disappear.

## The trial

The [in-memory change](../../tools/lib/hem-source.mjs) lowers the same instruction by up to 0.18 m, keeping its centre at least 0.30 m above the floor. Both ends of the ordinary board must face out into the aisle. Both eyes must contain all four corners at the lower position, with a 0.99 projection limit. Otherwise the ordinary placement applies. There is no test for a nearby enemy: the instruction does not give the player a warning about something off screen.

It applies only to the open H17 entry instruction while free, carrying no throwable object and without a panel, timed notice or visible tablet. No changes to the prompt wording, size, font, grip, flashlight, motion, creature, darkness or game rules. The [scope test](../../tools/lib/hem-safety.mjs) selected one of 900 dispatch cases and lowered 36 of 186 placement samples. Those are synthetic checks, not browser photographs.

MEASURED: here is the same calculation with the lower text. “Gap” is the number of clear pixel rows between the projected leg bottom and the first changed text row. “Bright” counts the whole instruction. “Restored” counts former instruction pixels now identical to the no-words redraw. “Other” counts differences outside both instruction masks.

| Step | Both removals | Text on leg | Bright on leg | Gap | Bright before | Bright trial | Restored | Other |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 38,970 | 0 / 0 | 0 / 0 | 0 / 0 | 43 / 43 | 1,100 / 1,095 | 1,067 / 1,040 | 4,145 / 4,151 | 0 / 0 |
| 38,990 | 0 / 0 | 0 / 0 | 0 / 0 | 11 / 14 | 565 / 556 | 590 / 589 | 2,891 / 2,893 | 0 / 0 |

The first comparison mixed two different backgrounds. With the Statue removed, 5 left and 11 right pixels at the stop changed between placements even though those locations were identical in the two live views and the no-words redraw. All were inside the original instruction bounds. The largest difference in the no-Statue view was two channel levels. The [comparison](../../tools/lib/hem-check.mjs) now records these coordinates and RGB values separately and still requires zero extra changes in live play. The first offer had none of these diagnostic differences.

## The turn

MEASURED: the entire prompt was inside both eyes through the 20 logged displays from 38,970 to 39,030. Minimum margin to the edges of the two eye images: 80.18 / 59.81 pixels. At the six photographed displays the highest absolute difference between the reconstructed and recorded eye transform entries was 5.008e-8. The table flags every intersection with the whole board, even where the canvas is transparent. It does not claim to see ink on a display for which no picture was recorded.

| Step | Photo | Board yaw, degrees | Original left | Original right | Trial left | Trial right |
| --- | --- | ---: | --- | --- | --- | --- |
| 38,970 | Yes | -42.9 | legs 1: 9, legs 0: 153 | legs 1: 209, legs 0: 154 | none | none |
| 38,975 | No | -42.9 | legs 0: 188 | legs 1: 35, legs 0: 187 | none | none |
| 38,980 | No | -42.9 | legs 0: 212 | legs 0: 209 | none | none |
| 38,985 | No | -42.9 | legs 0: 227 | legs 0: 226 | none | none |
| 38,990 | Yes | -42.9 | legs 0: 387 | legs 0: 389 | none | none |
| 38,993 | No | -42.9 | legs 0: 534, legs 1: 251 | legs 0: 549, legs 1: 578 | legs 0: 75, legs 1: 20 | legs 0: 92, legs 1: 97 |
| 38,996 | No | -67.0 | none | none | none | none |
| 38,999 | No | -67.0 | none | none | none | none |

MEASURED: 2 of the 16 projected trial eye views have a possible crossing in that conservative test. The normal board changed bearing at steps 38,996, 39,002, 39,008, 39,014. At 39,002 the board returned to ordinary height on a turn that already repositioned it. The [comparison](../../tools/lib/hem-check.mjs) allows only the height and the resulting eye bounds to change on the outward look, and checks the camera and the rest of the display state separately.

The change in height also affects motion. Between displays at steps 38,999 and 39,002 (50 ms of simulated time), the centre of the instruction moves up 44.13 / 44.13 pixels in the original and 85.82 / 85.82 pixels in the trial. These are left / right projections into 640-pixel eyes using each display’s own head position and rotation. The two versions finish at the same position. Neither display was photographed. A change in projected position does not by itself measure discomfort.

The left grip was held at 39,015, 39,021, 39,027 and 39,028. Only the last of those four issued the use request. Entry started at 39,031 and the body became hidden at 39,106. The first recorded display from inside is still 39,121, with the flashlight off. No extra display was inserted.

## The three routes

MEASURED: the [recording](../../tools/lib/hem-run.mjs) and the R725 control used the same software renderer, controller programs and seed 7. The tests compared 3,325 display records and all saved images across the three visits. “Pairs” counts identical photographed displays, “reads” counts identical stereo buffers including stopped redraws, both over their respective totals.

| Approach | Displays | Last body step | Pairs | Reads | Title report |
| --- | ---: | ---: | ---: | ---: | --- |
| Sprint | 1,022 | 38,461 | 25 / 25 | 85 / 85 | Night 1: The Listener caught you at 5:20 AM, with 3 of 3 faults fixed. |
| Sneak | 1,067 | 39,046 | 31 / 31 | 110 / 110 | Night 1: The Statue caught you at 5:25 AM, with 3 of 3 faults fixed. |
| Flashlight retreat | 1,236 | 43,186 | 33 / 35 | 104 / 112 | Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors. |

Only two of the photographed displays differed, both on the escape. For each of those the original and trial scenes were byte-identical with the words removed. On both catches and after dawn, the saved reports matched and a fresh trigger press started Night 2 on seed 8. The test reached step 15 of that night in all three visits.

## Repeat the check

Keep the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/cf8d2e7ff7d00685bfd979702fcfe903b1bec036) and the [R725 recording](lead-1190-taper.md#repeat-the-check) separate. The R725 build stamp and its replacement in the installed game are checked there. The [trial build](../../tools/lib/hem-build.mjs) checks the installed package first. It substitutes three XR modules in memory. All 133 other packaged files are identical. Nothing is deployed.

Use the project monitor, one job at a time. NEW and PAGES must be new directories. To read an existing recording, replace run by read. For the retained deliver pictures use delivered instead of write and read. The input archives are local, not part of the repository.

```sh
export AMBER=out/work/amber561 CLASP=out/work/clasp569 BRONZE=out/work/bronze571
export TAPER=out/work/taper572
node tools/lib/hem-sight.mjs "$TAPER"
node tools/lib/hem-safety.mjs
node tools/lib/hem-build.mjs
node tools/lib/hem-run.mjs run out/work/NEW
node tools/lib/hem-stills.mjs labels
node tools/lib/hem-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/hem-stills.mjs read out/work/NEW out/work/PAGES
```

The [stills check](../../tools/lib/hem-stills.mjs) runs the route and geometry checks before it compares the JPGs. The trial archive stores 109 distinct stereo images using the previous recording as a dictionary. Compressed archive plus metadata: 1,691,514 bytes, excluding that dictionary.

| Input or result | SHA-256 |
| --- | --- |
| Installed package | 39477041ddfe9673bcdfbc076b09f2df64457115ec7ff34f3a30ae4f4b3d234b |
| In-memory modules | c6ca484d91fc5634617c66c9f24c610752459d305bb0fb9457b69895523c7b9e |
| Trial package | 3a659036347d39bc289a902e0226f8da46db35ca76da43a1361791065a4276c6 |
| Unchanged assets | f8b420a80e7d4ae9c54f3f77dc93b2d7bdfa8043bed0b7f6ed55723cb3c62026 |
| Scope checks | 859bd381cbc2fe739fcd2e98d35c841486032151237084a8fef3002451045235 |
| Route logs | 44ddea8086fa3bdebebed6a6f6387952ed8713e3051c0ba88de201b3488bb5e6 |
| Original attribution | 2f94b91940f3fd8cff5d1194a8be864d60f989c982a0b2fe1b844088b5928428 |
| Trial attribution | 7c94f08940d8a064d6bbb9bb8ce7ad9594e907b8a521149b6299fca8f5c4f851 |
| Plane test | 80d2cfbf07b2a390af398ab35bbf459eed43db68dbebe783e5ccbf7baa381b0b |
| Picture index | b44933dd0cf313d1d799d288eaa67a483f5cda28ac3cc987917518af396c5e23 |

## The next run

The lower position adds a jump on the turn. At 38,993 the projected board still crosses both legs in both eyes, but the board includes transparent space. UNKNOWN: whether actual letters crossed a leg at that display. No photo there or on either side of the height change.

R727: check the actual letters at 38,993 and both sides of the return at 38,999 and 39,002. Test one placement that keeps the leg clear without adding a jump to the ordinary turn. Keep the whole instruction in both eyes, the left grip, first hidden display at 39,121 and all three endings. No changes to the camera, enemy visibility rules or controls. If the placement fails, leave it out, log the obstruction and move to the next unfinished hand action.
