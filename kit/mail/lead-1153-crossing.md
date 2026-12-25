# When a second look gives you away

Dec 25, 2:09:21 AM MT. Lead 1153, job 535, R688. MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) in Quest 3 software emulation. After the motion sensor turned green, checking the tablet for one second brought the Statue back. It caught the guard outside the locked sentry box at 117.5 s. With the same movement and the tablet down, the Statue gave up at 119.5 s and the guard was still free at 121 s. No gameplay or picture change in this job.

## One more look

The green light on the keypad is enough to tell you the repair worked. The tablet also confirms it, but on this route the Statue can see the light from the screen. On both runs the guard steps away from the same wall, runs north past the armour and cuts back to the sentry box. The game says “Sentry box: roped off and padlocked”. The guard never gets inside.

MEASURED: each of the [four recordings](../../tools/lib/crossing-route.mjs) starts at the title on seed 9. It repeats the first 194 input packets from [the successful wolf case exit](lead-1152-sill.md#back-into-the-hall) through step 5425 at 90.25 s. H16 hid the guard at 71.25 s and let the guard out at 89 s. The Armour hall sensor has been broken since 26.5 s. The flashlight stays off from the end of the earlier walk.

| Run | Change after the wolf case | What the Statue did |
| --- | --- | --- |
| quiet | Raise and lower the tablet at steps 5477 and 5537. Sneak south. | Saw the guard at 91.5 s. Caught the guard after 1.48 m in the Great Hall at 94.25 s. |
| dash | Same look, then sprint. Cross arch D13 and press the keys. | Saw the guard at 91.5 s. Caught the guard at the panel at 112 s, a quarter second after the repair. |
| clear | Same sprint. Move just the two X presses to 5750 and 5810. | First sight in moonlight at 95.5 s, before the screen came up. Searching from 107.5 s. Back to patrol at 119.5 s. No contact by the last sample at 121 s. |
| again | Repeat clear, adding X at 6741 and 6801 after the repair. | Saw the guard again at 112.5 s. Caught the guard at the locked box at 117.5 s. |

MEASURED: [the paired test](../../tools/lib/crossing-check.mjs) checks the actual position, time, view direction, pace and hiding state, not just the requested inputs. The sprint matched clear for all 279 movement samples through the dash contact and all 300 through the again contact. The first 450 rules samples of clear and again were identical. At the two decisive checks the Statue was 10.568 and 13.264 m away respectively. Line of sight was open. Both distances exceed its 8 m dark range but are inside its 30 m lit range. The matching tablet-down guard was unseen on each of those two updates. This was one night, not a general rule that sneaking fails or that opening the tablet always brings the Statue back.

## Four keys under the strobe

MEASURED: the three sprints crossed the arch at step 6112, rounded the mounted knight and reached the panel at 6381. The [finger test](../../tools/lib/crossing-panel.mjs) compared the moving button faces, ring, left fingertip, prompt, warning lamp and work credited in 46 samples per sprint. No button or grip was held on either controller at the panel. The 5 mm reach did not count on any key. The 10 mm reach did. Each key took four quarter-second updates. In a separate replay with only the left hand shortened to 5 mm, the same walk earned no work.

| Key | Shallow step | Full step | Steps credited | Next indication |
| --- | ---: | ---: | --- | --- |
| 1 | 6422 | 6423 | 6435, 6450, 6465, 6480 | 5 at 6481 |
| 5 | 6495 | 6496 | 6510, 6525, 6540, 6555 | 9 at 6556 |
| 9 | 6570 | 6571 | 6585, 6600, 6615, 6630 | Enter at 6631 |
| Enter | 6645 | 6646 | 6660, 6675, 6690, 6705 | Green at 6706 |

MEASURED: the flashes held the Statue still on 14 rules updates in each sprint. At 111.75 s the final press cleared J6 and stopped the flashes. The next picture showed green with no countdown. In again the Lobby feed at step 6800 read “Nothing broken right now.” The Statue was already pursuing the guard.

## What reached the eyes

MEASURED: removing the Statue from a second draw at the same pose shows where it contributed to the image. At step 5536 the raised tablet left only 89 / 88 strong Statue pixels. Removing the tablet as well exposed 1,677 / 1,685. These are the same positions, not a comparison with the other path. The tablet can both reveal the guard to the enemy and obscure the enemy for the player.

The [image check](../../tools/lib/crossing-eyes.mjs) reports left / right. Strong means a change of more than three levels in mean RGB. “Head” counts strong changes inside the projected head outline, not recognition of a face. The keys and hands are separately omitted groups. A dash means that comparison was not made. The arch and gloves are very dark in the unaltered views. Counting changed pixels does not establish readability.

| Run | Step | Seconds | Statue | Head | Statue without tablet or words | Keys | Gloves |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| quiet | 5536 | 92.25 | 89 / 88 | 80 / 82 | 1677 / 1685 | — | — |
| dash | 5536 | 92.25 | 89 / 88 | 80 / 82 | 1677 / 1685 | — | — |
| clear | 5809 | 96.75 | 0 / 0 | 0 / 0 | 0 / 0 | — | — |
| clear | 6422 | 107 | 0 / 0 | 0 / 0 | — | 223 / 231 | 11170 / 13311 |
| clear | 6451 | 107.5 | 0 / 0 | 0 / 0 | — | 218 / 220 | 9234 / 11305 |
| clear | 6526 | 108.75 | 0 / 0 | 0 / 0 | — | 163 / 192 | 9272 / 11344 |
| clear | 6601 | 110 | 0 / 0 | 0 / 0 | — | 222 / 225 | 9379 / 11467 |
| clear | 6691 | 111.5 | 0 / 0 | 0 / 0 | — | 220 / 228 | 9381 / 11450 |
| clear | 6706 | 111.75 | 0 / 0 | 0 / 0 | — | 225 / 234 | 9362 / 11417 |
| again | 5809 | 96.75 | 0 / 0 | 0 / 0 | 0 / 0 | — | — |
| again | 6800 | 113.25 | 0 / 0 | 0 / 0 | 0 / 0 | — | — |

MEASURED: each contact stopped the rules clock. The catch then continued through tick 84, with black at tick 85. “Any” counts any changed pixel from the whole Statue. The earlier wolf case catches were replayed separately. Neither was substituted for a new catch here.

| Catch tick | Quiet any | Quiet head | Dash any | Dash head | Again any | Again head |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 1 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 6 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 12 | 25636 / 21173 | 1781 / 949 | 7629 / 7301 | 0 / 0 | 0 / 0 | 0 / 0 |
| 22 | 42469 / 38582 | 5654 / 4871 | 126976 / 126373 | 263 / 287 | 0 / 0 | 0 / 0 |
| 42 | 274211 / 270432 | 175224 / 175528 | 312470 / 311216 | 218273 / 219754 | 262001 / 263522 | 177111 / 178231 |
| 84 | 378638 / 392439 | 318531 / 335933 | 371437 / 373422 | 303467 / 305487 | 382953 / 374081 | 317677 / 309806 |
| 85 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

## Behind the oak

MEASURED: in again the projected head was outside both pictures at contact and ticks 1 and 6. At ticks 12 and 22 it projected inside both pictures but removing the entire Statue left both images byte-identical. The tablet was down, the hiding fade was off and the guard was outside. The [depth test](../../tools/lib/crossing-cover.mjs) traces each pixel centre in the projected head to the near side of its ellipsoid and to the first triangle of the actual sentry box. Across those two ticks and both eyes all 36,274 rays reached the oak first. The smallest gaps were 1,163 mm and 602 mm.

By tick 42 the projected head was in front of the wood. At tick 84 some rays missed the gable or sides altogether. The check counts those separately against the pitched outline and never extends the front into an infinite wall. The 14 nondegenerate triangles came from the Armour hall room file. Front-only and two-sided intersections had to agree on the first hit. The signed gap is distance to the head minus distance to wood in mm, omitting misses. “Changed” counts changes from the Statue within the projected outline, not the entire image.

| Tick | Projected | Beyond outline | Behind oak | Changed | Minimum gap | Maximum gap |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 12 | 4,443 / 4,436 | 0 / 0 | 4,443 / 4,436 | 0 / 0 | 1,163 / 1,163 | 1,354 / 1,353 |
| 22 | 13,699 / 13,696 | 0 / 0 | 13,699 / 13,696 | 0 / 0 | 602 / 602 | 798 / 796 |
| 42 | 183,188 / 183,460 | 0 / 0 | 0 / 0 | 178,858 / 179,444 | -522 / -520 | -274 / -269 |
| 84 | 323,989 / 315,127 | 4,577 / 8,051 | 0 / 0 | 320,270 / 312,012 | -1,213 / -1,216 | -468 / -441 |

UNKNOWN: the first visible tick between 22 and 42, how the transition reads at speed or on a headset, and the final creature's silhouette. This is a defect in the staging of the catch with a stand-in, not a fix. The opaque box should stay opaque and the headset should never turn the player toward the creature.

## Pictures

- [1426: Motion sensor alert and the Statue catch in the Great Hall in emulated VR](../../deliver/Horror%20VR%20Game%20-%201426%20-%20Motion%20sensor%20alert%20and%20the%20Statue%20catch%20in%20the%20Great%20Hall%20in%20emulated%20VR%20-%201280x2100.jpg).
- [1427: Sprint into the Armour hall and the last keypad press with the left glove in emulated VR](../../deliver/Horror%20VR%20Game%20-%201427%20-%20Sprint%20into%20the%20Armour%20hall%20and%20the%20last%20keypad%20press%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg).
- [1428: Checking the repair and getting caught or leaving the tablet down at the sentry box in emulated VR](../../deliver/Horror%20VR%20Game%20-%201428%20-%20Checking%20the%20repair%20and%20getting%20caught%20or%20leaving%20the%20tablet%20down%20at%20the%20sentry%20box%20in%20emulated%20VR%20-%201280x2100.jpg).

MEASURED: 1426 shows the alert, the quiet approach and the catch. In 1427 the red keypad goes green just before the sprint ends in a catch. In 1428 the last row comes from the tablet-down control, not a recovery from the catch in the middle row. Catch captions give contact time. The two close-ups are at tick 42. All 9 rows keep two whole 640 × 640 eyes at native scale and brightness. The [picture recipe](../../tools/lib/crossing-stills.mjs) adds a 60 px caption outside each stereo pair. Checked all three full JPEGs, the individual rows and the detached copies. The attached [Preview 06](lead-991-night.md#preview-06) is the earlier silent 26 s desktop edit. It flashes at 13–14.5 s and does not show this VR run.

## Repeat the check

Follow the [play guide](../../FLOWS.md#running-from-the-wolf-case-to-the-keypad) or use a full checkout with history and the [earlier recordings](lead-1152-sill.md#repeat-the-check). R687 needs R686 and R685 in turn. Keep those recordings and the browser prerequisites on the same renderer. Run only one renderer at a time with the disk and job guards. Use unused paths for new recordings and images. The four title starts are stored separately so a failed visit cannot overwrite a good one.

```sh
export DIORAMA=out/work/diorama532
base=out/work/skylip533
prior=out/work/sill534
d=out/work/crossing535
p=out/work/proof445
node tools/lib/crossing-live.mjs
node tools/lib/crossing-play.mjs
# For a fresh recording only, choose unused d and p first:
# node tools/lib/crossing-run.mjs run "$d"
node tools/lib/crossing-run.mjs read "$d"
node tools/lib/crossing-check.mjs "$d" "$prior" "$base"
node tools/lib/crossing-eyes.mjs "$d"
node tools/lib/crossing-cover.mjs "$d"
node tools/lib/crossing-guards.mjs "$d"
# Use write instead of read once for a new set of pictures.
node tools/lib/crossing-stills.mjs read "$d" "$p"
```

MEASURED: four title starts, 1,111 input packets, 26,689 body steps, 1,783 rules callbacks, 70 stereo samples, 330 layers including test redraws, 10 camera updates and 504 requests. Path is metres after 5425. Sight lists seconds on the simulation clock. The last column gives direct and navigation distances after the Statue moved on the contact update. Sight uses its position before moving.

| Run | Packets | Steps | Calls | Stereo | Layers | Feed | Requests | Path | Sight | Last x, z | Contact m |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | --- |
| quiet | 213 | 5656 | 378 | 15 | 62 | 2 | 126 | 1.483 | 91.5–93.75, 94.25 | 40.691, 17.417 | 0.968 / 1.236 |
| dash | 286 | 6721 | 449 | 18 | 78 | 2 | 126 | 54.2 | 91.5–93, 93.75–103.75, 104.75, 108–112 | 0.891, 23.267 | 0.248 / 0.248 |
| clear | 305 | 7261 | 485 | 22 | 120 | 2 | 126 | 64.8 | 95.5–100, 101–102.75, 103.75 | 0.891, 15.067 | none |
| again | 307 | 7051 | 471 | 15 | 70 | 4 | 126 | 64.8 | 95.5–100, 101–102.75, 103.75, 112.5–113.25, 113.75–117.5 | 0.891, 15.067 | 0.911 / 1.208 |

The first recording failed at step 5536 when a camera update fell in a diagnostic redraw. Subdividing the same held inputs put four presentations in each tablet window, with the fresh view on the last one. The corrected plan checks the shutter marks, requires identical live and repeat draws, and preserves the earlier motion and rules traces. The [negative tests](../../tools/lib/crossing-guards.mjs) rejected 20 altered observations, including a stale alert, changed stick, missed sighting, unearned key press, unlocked box, shifted finger, missing eye, early black and a one-pixel change in either of two diagnostic layers.

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Separate Playwright office start with the flashlight on: 12:05 AM 124 replies 1280 720. These are software regression tests, not a hardware benchmark, a new deployment or a film render.

- Previous records c17a43c17d476516f7c42cc137381c89d6d848bc. Game 4a128e21253be3205c42fae4946b4c9348798b98, tree 014d371ffd7f83054a36ccfd4a88d6bad980ea3d. Package b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145. Office start b20f7c8d90ceee7082d223380027d701177334850e53e7192a8783a9ea081612.
- R687 replay f093d7c59225de3e240b8d92f2882827eeb9f7c4400255df666ce95f257f4970. Common positions f5b26e17afe0ba77987b542c22056e2ad03a535407fc22627af46b9e23d00bd4. Input plans 5b04234674089b16f433b07fe5816a6b46660c7ac92115024d39cfbae7e3c7f8. Stored data 69a82a316006e3a24405aeb5692823839d35d140b7359347666d437c1d87f054, 25,404,975 bytes. Replay 1d9cd6cb0683c3e6d426e0da3341f90b96dadfc27e529bf5438d5495e5585b6f.
- Panel 047a74525f05ec2b0a9b1eff883e8ac56dd595c238d6a82e84d21ffd75b88609. Shallow replay input 0e63506ffcef6ea970a74a3f70446e8a1e716cae6fa22b928960d8ef6f2d4e38. Eye observations 4146e13f24d1a709be3a453028a2408b61bc8e59bbbd89ebfa33df264ddf4b69. Eye summary b12a5bb0b225e8b78469920bbfd3be4377a89b210d2617af75c406348d086623. Room 9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c. Depth c446b3c873eb45b9488eba5f72940077a7737ad468c8d76f7ba7444e717a48e3. Negative tests 495aeb70db8e1b32f5cdccf42233d352aa151237cc98d476d51eb8a2778171c2. Picture index 400de8a96a38e1efd30babfd7877b0ceaded0d4698e3f8b0b224ff0aa8d4c511.
- quiet: input 7a6c3c54550b52465808d19f577319eb730a35ef641fb2326d4628c9e43b7630, visit 349c340fb0017f59526d39c31493d38936ecb4bae0028c9e8489bdb22c302f3d, rules 0be2cc2e5bbdecc71c0a87389480b0ccada170b00c9015a63c7cf5be7cb6392b, motion fbdffd610dedb387e0b1907c7b3c90432dbcad4c7e9cf8c148023aa7a7adae23, sight 1370a8f1ee277beadae7364c4e33a555b2af4340a30a3f5fb1dd2bc9b23d8f1d.
- dash: input fc428c6933b9097533562637ef0de0c0858cc707f9fed1f35a0fff03b9f4584f, visit f5709850cdc7cb442832c91560bf6a1490d75d53f26ec08cdace1755a234f4be, rules fd3de96e93c5b66a34202ec47f9f1e314c80beae839b8404018b4031ccf3f602, motion f72bdd9d0e96f0bd612897b7a123bf4a40eb2e0f57ac9627fd4aaaf2b2fee076, sight f208b3ff02aee1048c8db9a8efb53d3a383aef2bc0c16543d7a2cd2bc6dbfe7d.
- clear: input 202b9922d4841cbb75283f2bbe3d031b658c3f19c91240be967ca84a82d6503a, visit 959d846aedb19014a05c30bc1a07fbfc93e93cb7b4ab443b512a9e25b45a11c5, rules 534ac6bc4ec2d6e1e08bc76aedf423cd9656df367082dbf3abeed21eda7a5cad, motion 1627a4c80f42824b2b43b6f647d2546299992a3ffe625ed244163805f5c8c3df, sight 04ba26c27ae445694630bb025d6bad739dbab91013f1facecc6c753d72280822.
- again: input ec78162e7082f8a00b10b72a44eb1a83cf06a5d3b2630d086e8e1eebe4a33bcd, visit eca600c80c8b68e472192e5597cc4715b3dd252e071b4e0bfa12d6a410c5592e, rules 5e310037dd41761e733ec97882d3dc0e27a14db2487683fca685926701f2174b, motion 00d285368f345631c4524925f9806dc03274c30420efae7899002b9b2a096fda, sight 143d02bde398b861c81200e27ed426b15a7ed86649e66ae2b691889fe0651514.

## The next catch

R689: Test a constrained path for the Statue’s lunge outside the padlocked sentry box. Use the recorded contact at step 7051, keep the player and both eyes fixed to the original tracking, and test the approach against the actual oak. Preserve the late close-up, the cut to black, the other catches and the escape. No transparent wood, teleport, extra light, change to contact or free escape.
