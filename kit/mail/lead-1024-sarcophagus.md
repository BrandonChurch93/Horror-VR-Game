# Sprint or sneak from the Antiquities case

Dec 21, 2026, 3:35:49 AM MT. Lead 1024, job 406, rough Phase 5. MEASURED: in the compiled game, a sprint after locking the case brought the Listener down on the guard at 125 s. Without the sprint click, the guard slipped past it and pulled open the upright sarcophagus. These are two paths played from the title, not two starting positions chosen for a picture. [R508](../REQUESTS.md#L1058) is complete for this comparison. No change to the game.

## One click after the repair

MEASURED: on seed 1 both recordings match [the earlier case run](lead-1023-camera.md#the-next-playable-scene) for 596 controller samples, 7,444 body steps and 497 rule decisions. The guard fixed J7 at 122 s. At 124 s the guard was in Antiquities with the tablet down and flashlight off. The Listener was on patrol. Both runs then used a half tilt towards H17 and the same look back. The only different input through the catch was the left stick click at 7,445. The look was set in advance, without reading the Listener or moving it for the shot.

| Play | Displays | Rule steps | Saved moments | Stereo pairs | Omissions restored | Altered copies rejected |
| --- | --- | --- | --- | --- | --- | --- |
| Sprint | 620 | 501 | 19 | 49 | 15 | 28 |
| Sneak | 775 | 577 | 33 | 99 | 33 | 35 |

MEASURED: 1395 display checks include the shared beginning twice. The 148 stereo pairs are not 148 separate moments of play. There are 52 saved moments. At 48 of them the normal picture was compared with a stopped redraw omitting only the Listener and a restoration. All restorations matched the original RGB exactly. The other four moments are the sprint's three black samples and the title. The checks rejected 63 changed copies, including a different click, speed, hand, repair time, display time and contact step.

## Seeing the charge

MEASURED: the rules registered four running footfalls at 124.25, 124.50, 124.75 and 125 s. The first began the hunt. The Listener caught the guard after 3.80 m and 57 body steps, before the grip was available. The title reported Night 1, the Listener, 1:02 AM and one of three faults fixed. Sound playback was off. A cue is not an audible test.

MEASURED: [the original contrast measure](../../tools/lib/xr-booth-meter.mjs) uses 4 × 4 cells, absolute mean luma difference over 12 per changed cell, at least 12 such cells and mean change at least 16. Both eyes also need changed pixels inside the projected head. The 16 different grid starts are a sensitivity check only. Values are left / right. Only moments with changed head pixels are tabulated. These are stand-in measurements, not human recognition times.

| Step | Changed head pixels | Contrast cells | Mean change | Grid positions passing | Head at edge |
| --- | --- | --- | --- | --- | --- |
| 7468 | 72 / 73 | 10 / 10 | 37.3 / 37.9 | 2 / 8 | No |
| 7476 | 87 / 87 | 18 / 18 | 32 / 31.9 | 16 / 16 | No |
| 7486 | 186 / 185 | 38 / 40 | 34.8 / 33.8 | 16 / 16 | No |
| 7494 | 475 / 473 | 101 / 98 | 35.5 / 36.2 | 16 / 16 | No |
| 7500 | 1620 / 1625 | 292 / 300 | 41.9 / 41.3 | 16 / 16 | No |
| Catch +0 | 2169 / 2187 | 531 / 506 | 71.7 / 72.5 | 16 / 16 | No |
| Catch +3 | 2660 / 2653 | 541 / 511 | 68.6 / 71.8 | 16 / 16 | Yes |
| Catch +9 | 2509 / 2508 | 558 / 540 | 69.4 / 72 | 16 / 16 | Yes |
| Catch +18 | 21037 / 21165 | 1871 / 1796 | 146.8 / 147.4 | 16 / 16 | No |
| Catch +33 | 71832 / 71455 | 5623 / 5504 | 166.3 / 169.8 | 16 / 16 | Yes |
| Catch +54 | 70865 / 69860 | 5522 / 5520 | 161.3 / 159.1 | 16 / 16 | Yes |
| Catch +72 | 65317 / 65481 | 5043 / 5203 | 166.3 / 165 | 16 / 16 | Yes |
| Catch +84 | 64368 / 64277 | 5193 / 5275 | 153.2 / 150.2 | 16 / 16 | Yes |

MEASURED: at 7,468 the Listener affected both eyes but gave only ten cells in each. The first saved passing view was 7,476, 25 body steps (0.417 s at 60 steps/s, rounded) before contact. Four sampled approach views passed, including the last step before the catch. The first instant a person would notice the figure is UNKNOWN.

## When the head leaves the picture

MEASURED: [the game](../../src/xr/index.js) brings on the catch beam at contact. It does not mean the player switched on the flashlight. The eight lit samples passed the contrast measure. Six also put changed pixels of the head mask at the frame edge of both eyes. At +3 and +9 they touched the bottom. At +33 they touched the top and an inner edge in each eye. At +54 and +72 both touched the top and the right eye also touched its left edge. At +84 both still touched the top. The contact sample and +18 kept the head off the edges.

MEASURED: black at +85, +120 and +179, title at +180. [R510](../REQUESTS.md#L1060) stays open. The edge check identifies where the image runs out. It cannot measure the amount beyond the frame or distinguish every overlapping part of the model. Compare the Storage and Antiquities approaches through the lunge, then check the actual head, ears and near plane. Keep an in-your-face catch without taking control of the player's look. The bright blank head in these pictures is not the finished Listener.

## Reaching the sarcophagus

MEASURED: without the click the guard sneaked 12.767 m over 766 steps. None of the 52 sneaking footfalls produced a new hearing event. The Listener stayed on patrol. In nine saved glimpses before cover only the crossing at step 7,684 (128 s) passed the measure in both eyes. A few altered pixels elsewhere do not establish that the player could make it out.

| Step | Changed head pixels | Contrast cells | Mean change | Grid positions passing | Head at edge |
| --- | --- | --- | --- | --- | --- |
| 7468 | 42 / 43 | 4 / 4 | 39.3 / 38.5 | 0 / 0 | No |
| 7476 | 30 / 30 | 3 / 4 | 34.8 / 29.6 | 0 / 0 | No |
| 7486 | 32 / 33 | 5 / 4 | 24.4 / 30.8 | 0 / 0 | No |
| 7494 | 32 / 34 | 5 / 4 | 26.1 / 31.6 | 0 / 0 | No |
| 7500 | 31 / 32 | 6 / 4 | 24.6 / 31.8 | 0 / 0 | No |
| 7501 | 31 / 33 | 6 / 5 | 24.8 / 27.4 | 0 / 0 | No |
| 7565 | 48 / 48 | 8 / 11 | 25.3 / 22.2 | 3 / 6 | No |
| 7684 | 49 / 48 | 19 / 21 | 23.5 / 22.6 | 16 / 16 | No |
| 7840 | 47 / 45 | 4 / 5 | 27.4 / 25.2 | 0 / 0 | No |

MEASURED: at step 8,210 the guard stopped 3.44 mm from the marked H17 entry. The left glove took the handle at 8,247 and pulled 201 mm by 8,259. The hand sent the request seven body steps before entry began at 8,266. The simulation moved the body 998.6 mm during 75 black entry steps. The longest step was 13.87 mm. It did not jump to the destination. The first hidden step was 8,341 (139 s), the fade was clear at 8,358, and the guard was still hidden at 8,641 (144 s).

MEASURED: the [night rules](../../src/sim/night.js) issued a separate entry noise at 139 s. Their event label `forced` records the presence of an awake creature within the rules' distance threshold. It is not an instruction to put the guard into hiding. The following independent controller runs used the same approach. No trigger, automatic assist or substituted hide result made up for the missing hand action. These controls ran without a renderer.

| Test | Controller poses changed | Held travel, mm | Request | End |
| --- | --- | --- | --- | --- |
| Never squeeze | 13 | Not held | None | free |
| Squeeze without moving | 12 | 0 | None | free |
| Finish short | 1 | 199 | None | free |

## Why the view from cover is empty

MEASURED: all six normal views inside H17 were identical with and without the Listener. It was already in the Great Hall and later in the Service corridor. To distinguish darkness from a blocked view, [the wall check](../../tools/lib/sarcophagus-occlusion.mjs) replayed the controllers, animated all nine stand-in meshes and rebuilt the two recorded eyes. Their analytic head masks matched the recording at every pixel centre. The crossing is the positive control.

| Step | Listener room | Mesh hits L / R | Clear L / R | Blocked by plaster L / R |
| --- | --- | --- | --- | --- |
| 7684 | antiq | 421 / 426 | 421 / 426 | 0 / 0 |
| 8341 | hall | 63 / 55 | 0 / 0 | 63 / 55 |
| 8342 | hall | 60 / 58 | 0 / 0 | 60 / 58 |
| 8350 | hall | 56 / 49 | 0 / 0 | 56 / 49 |
| 8359 | hall | 42 / 36 | 0 / 0 | 42 / 36 |
| 8401 | hall | 21 / 16 | 0 / 0 | 21 / 16 |
| 8641 | corridor | 52 / 47 | 0 / 0 | 52 / 47 |

MEASURED: all 847 rays reaching the in-room figure cleared the fixed opaque Antiquities geometry. From cover all 555 rays aimed at a mesh hit plaster first, at least 13.397 m in front of the mesh, rounded. They had nonempty targets in every eye before adding the wall. The test used 6,536 opaque floor, metal, wood and plaster triangles from the room actually served. It ignored the glass, moving doors and other rooms. Plaster alone sufficed. Ray counts on exact triangles and raster differences are different measures.

UNKNOWN: the view of a Listener close to the opening, or at any instant between these samples. The quiet path proves hand entry, not a close search watched through the slit. Do not brighten the room on the basis of a figure behind a wall.

## Tablet and grip

MEASURED: on the way in the prompt board was not wholly inside both eyes on 17 controller samples, at 8,222 and 8,244–8,259. The board has margins. That does not show whether any letters were cut off. The straight pull ended 60.68 mm from the swinging handle point. This is the distance between reference points, not a test of glove contact by eye.

MEASURED: [R506](../REQUESTS.md#L1057) stays open. Reproduced VR 283 on the 94 case, 34 left wheel, 34 right wheel and six rail draws. Wrapping the existing wording without moving its centre did not improve the number of acceptable draws. The best fixed five-line case placement was 0.39 m left and 0.07 m down, right on 90 of 94 draws, missing steps 7,205 and 7,206. The rewrapped widths are estimates from the original lettering. These are projected boxes with a hand or grip point margin, not measured occlusion of a real threat or a readability test. No placement change. Preserve the existing words, warning, countdown, camera buttons and grip. Check the lowering movement with a real approach.

## Pictures from play

- [974](../../deliver/Horror%20VR%20Game%20-%20974%20-%20The%20Listener%20stand-in%20closing%20in%20after%20a%20sprint%20from%20the%20case%20in%20emulated%20VR%20-%201280x2100.jpg) · The Listener ahead / Last step before contact / The lunge. 1280 × 2100.
- [975](../../deliver/Horror%20VR%20Game%20-%20975%20-%20Sneaking%20across%20Antiquities%20toward%20the%20upright%20sarcophagus%20in%20emulated%20VR%20-%201280x2100.jpg) · Without the sprint click / The Listener on patrol / At the sarcophagus. 1280 × 2100.
- [976](../../deliver/Horror%20VR%20Game%20-%20976%20-%20Taking%20the%20left%20grip%20and%20hiding%20in%20the%20upright%20sarcophagus%20in%20emulated%20VR%20-%201280x2100.jpg) · Left glove on the grip / Door pulled open / Inside the sarcophagus. 1280 × 2100.
- [977](../../deliver/Horror%20VR%20Game%20-%20977%20-%20Where%20the%20Listener%20stand-in%20reaches%20the%20edges%20of%20both%20eyes%20during%20the%20catch%20in%20emulated%20VR%20-%201280x2100.jpg) · Head at the bottom / Head at the top and sides / Last view before black. 1280 × 2100.

MEASURED: 974: step-7476, step-7500, end-18; 975: step-7476, step-7684, step-8210; 976: step-8247, step-8259, step-8401; 977: end-3, end-33, end-84. All twelve views are from the normal frame at 2×, not an omission or a brightened comparison. Inspected all adjoining full-size bands and the phone copy of every sheet. Decoded RGB matched the original proof sheets after delivery. Visual observations:

- 974 The pale head grows from a spot left of the lit pillar to a low, charging figure with two upright ears. The catch light suddenly reveals the hands and floor. The face is a smooth blank shape.
- 975 Without the sprint click I can barely see the figure beside the corner. In the middle row the side view is clearer against the pool of light. At the door the green border is much easier to find than the small print.
- 976 The yellow edge marker turns green as the slab swings. The glove is very dark. After entry I can see a case and a pool of light through the gap, but no figure. The exit instruction sits on the dark area below it.
- 977 The first row loses the bottom of the head. In the second row the head fills the view and a flat reddish shape crosses it. By the last lit sample the top is still cut off. The stand-in is not the finished scare.

MEASURED: [Preview 06](lead-991-night.md#preview-06) is the earlier silent 26 s desktop edit at 960 × 540 and 30 fps. Flashing light at 13–14.5 s. The attached copy was checked against the existing media and packet timing. It does not show these VR visits. No new film render. Sent copy `a1b5f5142dab8aa36d1d56f50749f1554f76881491c6c31f43f4ee98fe87f69e`.

## The next playable scene

MEASURED: [R509](../REQUESTS.md#L1059). The night owner identified the amphora on a stand at [44.2, 19.3] as N22, separate from the table of pots N23 near H17. Both are bump-only, not throwables. Reproduced the owner's rules-only sweep after checking all 497 earlier decisions. Then [four independent controller rehearsals](../../tools/lib/amphora-inputs.mjs) went from the title around the exhibits to the north of N22. These run the input, body, hands and rules without browser pictures. Do not count them as played footage or a visible shatter.

| Approach | Input SHA-256 | First N22 decision, s | First hunt, s | Hide input, step | End time, s | Result |
| --- | --- | --- | --- | --- | --- | --- |
| early | `95d3529129203ccb48b6ba6c175dd2d86671bba2ae0702c59e46b0ccfb4fefa2` | None | 124.25 | None | 126.25 | Caught by listener |
| fast | `ddc3c483f3a874e5b0701966689f56a9906501afd5acb2c793aada710d12f586` | 192.25 | 192.25 | None | 217.25 | free |
| slow | `a2d4e7208ec9ec9ad1e81a89bffbbb8d91c7208d6d0c06e5cedd5f0874ea340f` | 192.25 | 192.25 | 11910 | 219.75 | hidden |
| soft | `f0d9c2db9f7aedee9a5ec4e8416bc893d6812c9b46b0277b5f143f1085472ea6` | None | None | 11940 | 220.25 | hidden |

MEASURED: leaving immediately led to a catch at 126.25 s before reaching the pot. After 60 s still, walking past N22 led to one bump and a hunt on the same decision at 192.25 s in both tests. Walking on to the handle put the guard inside at 199.75 s. The Listener's recorded navigation distance reached zero at 203 s and it gave up at 213 s. Zero navigation distance does not mean face contact. Sneaking through the same area produced no bump or hunt and the guard hid at 200.25 s. Running on from the bump left the guard outside on the original tape, not caught.

## Why the fast pull missed

MEASURED: [the grip code](../../src/xr/way.js) measures travel along the opening direction from the door's rest point. It does not measure from wherever the glove closed. All three original approaches kept the grip for 13 samples and moved the hand 201 mm. Small differences in the last footstep change where the fingers start. On the fast arrival the hand started 4.289 mm behind the resting plane. Negative values here are behind that plane. The door is capped at 200 mm.

| Approach | Hand motion, mm | Start along pull, mm | End along pull, mm | Door, mm | Pulse step | Input SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| slow | 201 | 5.406 | 206.406 | 200.000 | 11903 | `a2d4e7208ec9ec9ad1e81a89bffbbb8d91c7208d6d0c06e5cedd5f0874ea340f` |
| soft | 201 | 3.878 | 204.878 | 200.000 | 11939 | `f0d9c2db9f7aedee9a5ec4e8416bc893d6812c9b46b0277b5f143f1085472ea6` |
| fast | 201 | -4.289 | 196.711 | 196.711 | None | `ddc3c483f3a874e5b0701966689f56a9906501afd5acb2c793aada710d12f586` |
| fast | 204 | -4.289 | 199.711 | 199.711 | None | `16edab644856ddcd4ec163639c265686614dd180126510ea1161a31edcb12951` |
| fast | 205 | -4.289 | 200.711 | 200.000 | 11754 | `fbc81a44009b8476dac96916bcc65e677d8235b695d387847e85c05e059c4473` |

MEASURED: two control copies changed only the last held position. At 204 mm the door still fell 0.289 mm short. At 205 mm the hand crossed the threshold, sent a pulse at 11,754 and the rule accepted it at 11,760. The guard was hidden at 197.25 s. The shorter two tests had identical body tracks and decisions. All three fast tests had the same earlier rule decisions. This is not a new universal 205 mm requirement.

Next play the slow walk and the soft control in the compiled game. Keep the foot of the stand, first broken view, hunt, hand, movement into cover, gaze through the opening and any catch. Check which part of the search is actually visible. Keep fast's original miss and repeat the 204 and 205 mm controls on its approach. Keep the controls and rules as they stand. No planted figure, scripted break or preselected ending.

## Verification and recovery

MEASURED: [commands and playback](../../FLOWS.md#sprint-or-sneak-from-the-locked-case). The two new browser visits and the earlier control used [the accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/a0bdaf5e1c4c3d09959a642442c97397a31e004d) on Chromium 159.0.8154.6 with SwiftShader and IWER 2.9.2 emulating Quest 3 at 320 × 320 per eye. Each visit recorded 121 requests. No failed or blocked requests or page errors. The observer never assigned an enemy, hand achievement or outcome. One renderer at a time. Smallest free sample through the status tick 2,108,520 KiB.

| Recording | Original clock | Requests | Visit SHA-256 | Observations SHA-256 |
| --- | --- | --- | --- | --- |
| early | 119 | 121 | `63b2f80f1d075c99cc7c64a0e3c00c4b2a9fa9e22b4d4fedfb6cc51cc791da60` | `de46da3168fa2b23bec4c391107f06d37aefc8f5fc1640b4795e5a7ed95462f2` |
| dash | 119 | 121 | `8b2fb9bb5aa1f72896d42cc98b199c4668478bc4927d5043a66ae13f704b7966` | `23b3aa7aca16ca89687453beec2604b630cdacac9e09e9183aad135be75405ed` |
| hush | 119 | 121 | `68ddbde569df58742b7bfa93d533cf289fce90e1216f0b239618be4f2fbf2afa` | `35217ba6be80634eccf28388e7370d1da83c4d690b8e04eb99df351df205c355` |

| Record | Identifier |
| --- | --- |
| Previous records | `7860db6bda418ed39b1ad0c667bf601ac0ed1582` |
| Records tree | `4fd6d6100c57598beff286ce506db263973a4640` |
| Accepted game | `a0bdaf5e1c4c3d09959a642442c97397a31e004d` |
| Game tree | `4a6f70cbb41c52139d0683a9ef43a0492699db2c` |
| Compiled manifest | `1add07a775eeb3cc7a0de432f3518ac96ea5805d3c8a7f617ecaff184a5c2ea7` |
| Entry script | `5444d87b3adda08ff59b8aa128943301ac4332db2c122779e1a7e0f4d63f84ba` |
| Common input | `b8f60a98d316d41fc921783d11ee5dcecf5d1efe24d7bbc801e7122990de3ac2` |
| Common rules | `ebc0673bb9ad826b857210a00ab80f2538c415c44ea3b335b4ad3d5889a4b10e` |
| Common pose and eye log | `c5c1dec961fd8e9f827a066087ed4eb5a8d2e318123686bdd139169c1db8cb5f` |
| Rules and image challenges | `89c63bda79314e161995e21eaf16458d51cd827d1a3177c57ebd2e1f048eb7a4` |
| Paired controls and pictures | `373157ec84fc5e17c92d3c043c0505a8596d2b656a58b87409e26f40489af4f8` |
| Independent RGB checks | `8acd9962f3c146576c22fe7c9c7ff89389623f29ccd41dec070b843255ccf3d4` |
| Controller replay and three missing actions | `e337902c597770d9275c4762793eb805fee376f001790be6466f722f2ad43256` |
| ready405.qa | `f80021b0ff04363e674aa8341f913098f0980b1b433e17ca9eaca4014cdcf109` |
| accepted405.qa | `00f3e2e8a6bfe9e22156d817cedb830e45de5fb692c48d2ac46da05c3e893d65` |
| owner506-406-vr.qa | `28586efd6c8820356dbbc88ab69c99b0db8de7adb693d2f908d2795a84c963a9` |
| owner509-406-night.qa | `32f63a7a5fbc9c5c14128a4b87002445274907c1e34d1ab738c6cd78d90adaa9` |
| packdocs406.json | `0800741209078b0359c838d1a039c38c9f78cfd29765668135d4bfb57afee26b` |
| prints406.json.gz | `fdae954aa16ac12087cab751eef1cc1f85948d6a18c6ef74c24f84249022c0a1` |
| proof316/record.json | `91024c0db1225b67101c718d3f80c4958b687b2517aad1e65cbcc103ea8aa48d` |
| preview316.json | `6b872e4aab6996b6c585bdf448433c071b4bcfc3277795d264af3dea7b17403b` |

MEASURED: Antiquities GLB `167edeb6cedce7ad97807c318cc4f781be43ebe65e75e1151ad5965a627db9b6`, ray results `5deb288c2e1abd663b4f201cc4acab397a9265ef89bb9e0a27fda41b813ef624`, owner VR 283 report `255d77b12ffab8aab28464a0f4fedb154f92c1ee71b9f2d225b6ceb37de67074`, offline route log `6edf087c8d78db76ae8ab37ea81633a17a524cb125deec8c83e5d3c3c18f224b`, five hand runs `ba3baa30f7e762d2ece11d03db1097e09d922b706a98626ce65a931c4514009d`. Local proof list ready406.qa `63c998585fbdbbd689aaddfd40b33d7d8416835be9f24a0dc75d7aa22ccb45aa`. The four initial nonzero receipts and their corrections are retained:

- `406plan` exit 1. The planned head pitches diverged before the two speeds had separated. Corrected the input generator before recording either game and checked the final tapes again in 406rehearsal. SHA-256 `0bda3bb38687f9aa1b51bf6f641a757a119d8b5e651d103499f1f92abe19c0fa`.
- `406pointPaths` exit 1. The standalone point-path script expected a filename in argv[1]. The first stdin invocation lacked it. Passed the filename in 406potPathRead and matched the unmodified owner output. SHA-256 `a8a72a9cea2ce84fb9637b5567b8f8bf00ba2ff1f1f3d1cbef2fe0a3e590add1`.
- `406amphora` exit 1. The initial controller rehearsal assumed patrol on the first decision after movement. Walking can start a hunt there. Check patrol at the last common decision (7,440), and record what the game actually does at 7,455 in 406amphoraPlay. SHA-256 `86b06a40a9483892c3a02f315c4b97c3174d4d102d81ec7cfc25ad342571c788`.
- `406sameOrigin` exit 1. The first picture cross-check looked for encoded image metadata in the earlier live log. In 406joinedOrigin, join the live frame and both eye readings to the same frame in the visit, then take the RGB digest from the encoded record. SHA-256 `31da60ad0b0fdafa7fa826f93cc93dd37400a44a0c5604d55128790e9b043b5d`.

MEASURED: checked 43 previously pushed objects in their native packs before and after retiring the loose duplicates. No ref change. Fourteen detached copies of earlier inspection JPEGs were also retained as reversible differences. To restore one, use the lead slot and `node out/work/prints406.mjs restore fdae954aa16ac12087cab751eef1cc1f85948d6a18c6ef74c24f84249022c0a1 RELATIVE_PATH_FROM_CATALOG`. Preserve the catalog, earlier originals and unmodified recovery material. Check space before the next browser visit.

UNKNOWN: physical Quest recognition, hearing, comfort and speed, any hosted revision and the finish date. No paid sound, publication, quality round, freeze, film review or final. Retain SwiftShader for direct comparisons. Use [the managed GPU](../addenda/02-cloud-gpu.md) when suitable for new work.
