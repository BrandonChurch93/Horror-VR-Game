# The amphora under museum light

Dec 25, 7:08:21 PM MT, job 559, lead 1177. MEASURED: The walk broke the amphora and started the Listener hunt. Sneaking left it whole. At 450 ms, both eyes registered three of the twelve pieces on the ordinary walk and all twelve on a look back. The five original routes kept their outcomes. Keep the original jar for now. At normal brightness the ceramic is hard to distinguish from the floor. In the brightened views the pieces spread too evenly around the stand.

The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) still uses the original jar. The new pot ran only in a local comparison. [How to play the crossing](../../FLOWS.md#the-break-with-the-flashlight-off).

## Pictures

Both eyes are side by side. These are samples from moving WebXR displays in an emulated Quest 3 with the museum at provisional darkness 3. The flashlight is off. No work light, hidden-object redraw or simulated material replaces the game in these pictures.

- [1497. Original jar and two-handled amphora](../../deliver/Horror%20VR%20Game%20-%201497%20-%20Original%20jar%20and%20trial%20amphora%20before%20contact%20in%20emulated%20VR%20-%201280x1400.jpg). Same pose nine body steps before impact. Full view in each eye.
- [1498. The break and the start of the hunt](../../deliver/Horror%20VR%20Game%20-%201498%20-%20Amphora%20breaking%20as%20the%20hunt%20starts%20in%20emulated%20VR%20with%20RGB%20x6%20-%201280x2100.jpg). Contact, 50 ms later and the first saved view with the Listener hunting, 183 ms after contact. The Listener is a stand-in. The label reports its state, not a sighting in this view.
- [1499. Looking back at the landing](../../deliver/Horror%20VR%20Game%20-%201499%20-%20Looking%20back%20at%20the%20landing%20in%20emulated%20VR%20with%20RGB%20x6%20-%201280x2100.jpg). The pieces at 450 ms, 600 ms and one second. This is a separate recorded head turn while the guard keeps walking. The game does not aim the view.

Picture 1497 has no brightness boost. In 1498 and 1499 each RGB channel is multiplied by six for inspection, capped at 255. The 183 and 450 ms rows show the whole view. The other four rows use the same 320 by 320 window in both eyes, doubled without smoothing. The gain and crop do not change the game. [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop cut with flashes at 13–14.5 s. No new video.

## The crossing

MEASURED: in the [five original controller replays](../../tools/lib/splinter-trace.mjs), the jar and the moving amphora had the same outcomes. The first pace is at the stand and the second is on the way to the upright sarcophagus. The pull measurements are for this approach, not a general distance for hiding.

| Pace at stand, then to cover | Left pull | Hunt begins | Guard hidden | Search ends | Last state |
| --- | ---: | ---: | ---: | ---: | --- |
| Walk, walk | 201 mm | 192.25 s | 199.75 s | 213 s | Hidden |
| Sneak, walk | 201 mm | None | 200.25 s | None | Hidden |
| Walk, sprint | 201 mm | 192.25 s | None | 208.25 s | Outside |
| Walk, sprint | 204 mm | 192.25 s | None | 208.25 s | Outside |
| Walk, sprint | 205 mm | 192.25 s | 197.25 s | 208.25 s | Hidden |

The [controller check](../../tools/lib/glaze-check.mjs) compares each recorded browser visit to a separate replay from the title. It also replays the rules from the inputs and checks the Listener, sounds, events, adjacent pots and hiding state. On the walk, contact at body step 11,528 precedes the rule decision at 11,535. The game processes that decision on the next body update. The picture at 11,535 still reports patrol. The recorded turn next samples the player view at 11,539, when the hunt is underway. No timing changed to align the pictures.

MEASURED: the paired look-back runs agreed on the control stream and game events, including the hunt, the left-hand pull and the return to patrol. At 11,986 the guard was inside the upright sarcophagus. Both reached dawn at step 43,186 with repairs unfinished, not a win. A fresh trigger press started Night 2 in the office. Steps 0 and 15 had the original standing geometry and light samples again. That reset was checked in the model data, not by claiming the pot was visible from the office.

## The two versions

MEASURED: the [build comparison](../../tools/lib/glaze-run.mjs) checks the installed package and the isolated [moving model](lead-1176-splinter.md#the-fall) against separate manifests. The 137-file trial retains 133 files unchanged. Two model files occupy 423,092 bytes. Including the page and compiled script, the net increase is 428,273 bytes. The version marker stayed fixed. Control manifest 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15. Trial manifest b0ded88161dfde525be1739c615cfe65b9dd1cb546d7e9658cb9d27811504562.

The same [head and controller recording](../../tools/lib/glaze-live.mjs) drives both look-back visits. The ordinary walk and quiet crossing run on the trial as separate controls. The additional three sprint variants are controller replays, not three more browser visits. The [five-route check](../../tools/lib/splinter-trace.mjs) used 4,369 frame preparations and 78,642 instance slots per version. Full route outcome SHA-256 df4b048be9f1dce76d926ebca1da4861a3584d551e4c05571f375d1b049a7841.

| Visit | Input packets | First-night rule updates | Sampled instants | Stereo reads | Visit SHA-256 |
| --- | ---: | ---: | ---: | ---: | --- |
| trial-turn | 1,471 | 2,880 | 21 | 88 | a6b356633284d62b00de59d1f03450b00918cbf1efdba984812b6be283f25bbf |
| trial-slow | 873 | 880 | 9 | 44 | e4930ede6c5621159fdf0fa234b14c654dc0c1b63dbce88a84fdb3fde50d8954 |
| trial-soft | 902 | 882 | 7 | 33 | 51009f61b17030258614f2c07f0c9f0ef79082d0aac7432c6b75457ad66c76de |
| stock-turn | 1,471 | 2,880 | 21 | 72 | 9304f335099bbe525aa7aa444eb8c4e5303627c482367faafa1d113780a1e3ea |

MEASURED: 4,717 packets, 58 sampled instants, 237 stereo reads including diagnostic comparisons, 68 different image pairs. The recorder checks both eye readbacks and restores the pixels losslessly. Each capture retains its own record even when the same bytes are reused. Tape set b03e9dc1dec218645817017ab54f1f5b2f2898d1cde6bcc6510c5d454159ac5b. Archive set f6c070afdd6d519aaafd66f35096861ff9fa671d39655c098c225b5f2ac229f9. Visit check 8d89115524f7bb4eeb2168a11ebc3d6d7f39ea09f6347f8bddd767bd5c72c17e.

## What the eyes received

MEASURED: on the ordinary walk, three pieces registered in each eye at 450 ms and none at 950 ms. On the look back all twelve registered at 450 ms and at one second. At one second there were 2,061 left and 2,028 right surface samples. Median luma was 7 out of 255 in each eye, compared with 9 at those locations without the pot. Across all nonempty samples the eye medians were 6 or 7. This is not a recognition test. At contact the split model differed from the intact amphora at 99 left and 98 right pixels, by at most one level in any channel. At 183 ms the original jar changed 1,204 and 1,260 pixels compared to the empty stand. The moving amphora changed 31,060 and 30,766. At one second those counts were 423 and 408 for the jar and 2,303 and 2,271 for the amphora. These differences measure screen coverage, not how bright the pieces looked.

The [image check](../../tools/lib/glaze-sight.mjs) compares the original moving display with a redraw at the same game time. It redraws with N22 removed, separately with the pot casting no shadows, and with everything restored. At first contact it also substitutes the whole amphora in the identical pose. These are comparisons, not frames shown to a player.

Each pair in the table is left / right, on a 640 by 640 grid per eye. “Changed” counts pixels differing between the shadow-disabled pot and the empty stand. “Surface” counts only those changed pixels whose centres also hit the reconstructed pot before the room geometry. “Paint” is the subset on the patterned material. “Parts” counts model pieces with at least one confirmed sample, not pieces a person could identify. Milliseconds are rounded from the 60 Hz body steps.

| Step | ms from impact | Changed | Surface | Paint | Parts |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 11,519 | -150 | 8,649 / 8,852 | 8,517 / 8,714 | 2,480 / 2,556 | 1 / 1 |
| 11,527 | -17 | 9,609 / 9,374 | 9,466 / 9,241 | 2,839 / 2,768 | 1 / 1 |
| 11,528 | 0 | 10,245 / 9,996 | 10,100 / 9,846 | 3,001 / 2,942 | 12 / 11 |
| 11,529 | 17 | 14,392 / 13,955 | 14,129 / 13,695 | 4,449 / 4,239 | 12 / 12 |
| 11,531 | 50 | 19,740 / 18,230 | 19,320 / 17,800 | 8,189 / 7,690 | 12 / 12 |
| 11,535 | 117 | 27,179 / 26,509 | 26,527 / 25,801 | 10,602 / 10,066 | 12 / 12 |
| 11,539 | 183 | 31,060 / 30,766 | 30,289 / 29,954 | 12,468 / 12,410 | 12 / 12 |
| 11,549 | 350 | 19,403 / 19,530 | 18,639 / 18,792 | 7,471 / 7,480 | 12 / 12 |
| 11,555 | 450 | 10,394 / 10,293 | 9,852 / 9,789 | 3,991 / 3,916 | 12 / 12 |
| 11,563 | 583 | 4,437 / 4,681 | 4,114 / 4,316 | 1,658 / 1,845 | 11 / 12 |
| 11,564 | 600 | 4,094 / 4,305 | 3,802 / 3,997 | 1,516 / 1,689 | 12 / 11 |
| 11,573 | 750 | 3,204 / 3,113 | 2,911 / 2,870 | 1,200 / 1,182 | 12 / 12 |
| 11,585 | 950 | 2,452 / 2,427 | 2,219 / 2,170 | 877 / 850 | 12 / 12 |
| 11,586 | 967 | 2,399 / 2,353 | 2,163 / 2,123 | 863 / 857 | 12 / 12 |
| 11,588 | 1000 | 2,303 / 2,271 | 2,061 / 2,028 | 817 / 808 | 12 / 12 |

MEASURED: all 34 paused trial comparisons matched their moving displays. The 15 paired views without N22 also matched. Turning off shadow casting for the amphora changed no pixel in the 29 tested views with the flashlight off. That does not test a beam on the stand. The trial returned 12 distinct six-direction lighting samples in 37 stereo views. The two versions matched at the grip, on entry, at dawn and in both Night 2 samples. From cover at step 13,186 they differed by 10 left and 7 right pixels, at most four levels in a channel. UNKNOWN: what caused that last difference. There was no empty-stand comparison at that step. The independent projection checks the actual position, normal and texture-coordinate buffers, not an artist's approximation of the shape. It is a centre sample, not a replacement for the browser's multisampling. Eye check SHA-256 16dd789d1212545629ad74cef013c78d44a037b838db5ab427ead542551a6fee. Picture record 2c9435cc28bfadfab96520554c2f47df2c2e193983bdb02819f2bd9d3c9c8675.

UNKNOWN: recognition at normal speed on a real headset, comfort, frame rate and the current hosted revision. This is a matched ANGLE SwiftShader comparison, not a hardware test. No fresh review, quality round or phase gate.

## Repeat the check

Use this records commit with its history, the [original controller data](lead-1025-amphora.md#verification-and-recovery) and the [moving build prerequisites](lead-1176-splinter.md#repeat-the-check). Work from the repo root. Use unused paths, keep one heavy job at a time and check the disk reserve before each job. The last command reconstructs the JPG files and checks their bytes. Read the archives in the same order in which they were made.

```sh
trial=out/work/nightPotTrial
prefix=out/work/nightPotStereo
pages=out/work/nightPotPages
node tools/lib/splinter-stage.mjs "$trial"
node tools/lib/splinter-trace.mjs "$trial"
node tools/lib/glaze-live.mjs
node tools/lib/glaze-run.mjs run "$trial" "$prefix" walk
node tools/lib/glaze-run.mjs read "$prefix" walk
node tools/lib/glaze-check.mjs "$trial" "$prefix" walk
node tools/lib/glaze-sight.mjs "$trial" "$prefix" walk
node tools/lib/glaze-plates.mjs write "$prefix" walk "$pages"
node tools/lib/glaze-plates.mjs read "$prefix" walk "$pages"
```

The browser uses loopback, normal night timing, seed 1, the right-hand flashlight and sound disabled. The sound checks concern events only. The separate browser client reached the Security office at 12:05 AM with 126 replies. The [cloud-only instruction](../addenda/03-cloud-only.md) and earlier GPU refusal still apply. No new submission, Runpod, personal render, public release or paid call.

The initial log check stopped on controller precision. The revised check bounds the small numeric differences, verifies the two five-update changes of heading on entry, and reproduces both sides of the navigation boundary at cells 4,582 and 4,583. It still requires exact agreement between the two browser runs on the same tape. The first geometry check stopped at 11,573. Using platform math only for the offline piece transforms matched the browser buffers exactly. The largest coordinate difference from the other offline calculation was 1.1102230246251565e-16 m. The first crop cut off part of the spread at 183 ms. The replacement uses full views at 183 and 450 ms. No browser capture or game rule was altered to pass these checks.

## The next run

R713: Keep the amphora isolated. Try a lighter exposed clay edge and an uneven break that follows the impact instead of opening in a ring. Compare both eyes at normal brightness in level 3 darkness, with the flashlight off and then aimed at the stand. Check the shadow, first contact, clearance, landing, quiet pass, hunt, hide and next-night reset. Keep stick movement, head control, the room, other props and gameplay unchanged. If the trial still fails, leave the original jar in play, log the fault and move on with the rough game.

Keep the five original controller paths. Do not script a head turn into the game, slow the guard, change the hunt, raise the museum lights or change the other noise makers to improve this one view.
