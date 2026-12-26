# Escaping the Lamplighter in the Armour hall

Horror VR Game · R740 · Dec 26, 1:02:28 PM MT · rough night, stick movement and hand controls

MEASURED: After the keypad repair, the Lamplighter caught the guard on the shortcut. A 27.53 m sprint around the mounted knight reached the sentry box. Raising the tablet during the search gave the guard away inside. For a chase shot, use [the look past the knight](../../deliver/Horror%20VR%20Game%20-%201598%20-%20Looking%20ahead%20and%20turning%20left%20while%20sprinting%20past%20the%20mounted%20knight%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg), followed by [the left hand taking the door](../../deliver/Horror%20VR%20Game%20-%201599%20-%20Left%20glove%20on%20the%20sentry%20box%20door%20and%20the%20view%20from%20hiding%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). Both actions work with the existing controls. No automatic turn, teleport, change in difficulty or change to the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96).

## Nine routes

MEASURED: Every run starts at the title on Night 1, seed 19. The guard hides in the scaffold, fixes the Workshop alarm at 222.75 seconds, waits out the Listener by the cupboard and [returns to the keypad](lead-1204-backtrack.md#the-keypad) after a two-second wait. The Armour hall motion sensor clears at 320.25. The sentry box H11 is available. The campaign tent H12 is not.

The first 19,319 body steps match. The guard lowers the tablet with X at step 19,320 on the early route and at 19,321 on the other eight. At 322 seconds the Lamplighter is 13.700037 m away before moving. Only the later timing leaves the tablet up for that sight check. The two short sprints have identical planned inputs except for that press. The other eight runs share the same 991 packets through step 19,432. No saved game or jump to the test site.

| Run | Change after the turn | Result in seconds from midnight |
| --- | --- | --- |
| early | Lower the tablet early. Sprint 1.2 m east before turning north. | No new hunt. Hidden at 329. |
| late | Same sprint, lower it one step later. | Spotted again at 324.75. Caught at 325.25. |
| walk | Walk the same way. | Spotted again at 325. Caught at 325.75. |
| wheel | Run 5.4 m east before turning north. | Caught at 326. |
| rim | Run one stride step farther east, 5.467 m in all. | Caught at 326.25. |
| around | Continue east for 9.6 m, then turn north. | Hidden at 333.25. The search ends at 337. |
| gaze | Same loop, looking left on the run. | Same entry and same search. |
| short | Same loop. Pull the door only 199 mm. | Still outside. The Statue hunts at 532.75 and catches the guard at 537. |
| check | Same full pull as around. Lift the tablet while the Lamplighter searches. | Found at 333.75. Caught inside at 336.25. |

The three runs that stayed in cover stopped at 537 seconds with the recorder broken. These are not wins. On all six catches, the night report counted two repairs. The view went black at +85 steps and returned to the title at +180. A fresh trigger started Night 2 with seed 20. Leaving VR twice restored keyboard and mouse without changing the night state.

## The long route

MEASURED: Starting at (0.95, 23.35) facing north, run east to x = 10.55, north for 8.333 m and west to the sentry box. This covers 27.533 m in 413 running steps at 4 m/s, against 10.733 m on the shortcut. The closest measured approach on the loop before 344 seconds was 4.634 m at 324.75. The Lamplighter went toward the last known position at 322.25, started searching at 327 and returned to patrol at 337 if the guard stayed hidden with the tablet down.

The player can watch the pursuit. Turn the head left up to 75° and compensate with the stick, which moves relative to the head. Only ten packets changed. The two paths differed by less than a micrometre and all creature positions, decisions, noise and events matched. The game did not turn the view for the player.

Take the free edge with the left grip. The door pivots around the post, not around the hand. The long route holds 199 mm across a rules check without entering. Pulling to 201 mm on step 19,909 brings the door to its 200 mm limit and sends one request. Entry begins at 332 seconds. At 333.25 the guard is inside with an exit grip and a view through the openings. Stopping at 199 mm instead leaves the guard outside without an entry request.

## The tablet

MEASURED: The only input differences between around and check were X presses at steps 20,016 and 20,137. The Lamplighter discovered the guard through the sentry box at 333.75, 8.155 m away. Lowering the tablet did not undo the discovery. At 336 seconds the direct separation was 1.16025 m but the path measured 1.3353 m, still outside the 1.2 m reach into cover. Contact came one rules check later.

The tablet also blocked the player's view. At the first fully raised sample its feed covered all 781 left-eye and 790 right-eye samples of the Lamplighter. At eight sampled times with the tablet up, neither eye had a clear sample of the creature. These counts describe geometry, not how bright a creature is.

A separate [left-hand test](../../tools/lib/postern-offset.mjs) changed 20 controller positions after release and nothing else in the input. Lift at (0.06, 1.46, −0.31) m and reach to (0.16, 1.46, −0.48) m a quarter second later, in the local grip coordinates of the test. The first raised view then showed 773 of 781 samples on the left and 783 of 790 on the right. The head and bulb registered in both eyes at all eight times. The tablet feed and tile surfaces kept their projected coverage. Discovery, catch, title and restart did not change.

UNKNOWN: visibility between the sampled positions, reading the smaller tablet at arm's length, comfort and recognition under game light. The change is a possible way to hold a controller, not a fix applied to the game. The four pictures use the original hand positions.

## The camera outage

MEASURED: On the three survivors and the short pull, the player raised the tablet again at 529 seconds. Camera draw requests went to the Lobby, Great Hall and Armour hall in order. At step 31,935 Camera 3 was still live. At step 31,936 (532.25 s), J11 broke. The tablet reported “Broken: Cameras (Security office)” and “No picture. The camera server is down.”

Pressing Y at step 31,967 changed the selected tile and heading to Camera 4, Sculpture court. It did not request a new picture. The last live feed index stayed at 2, meaning Camera 3. The outage card still covered the feed. The tablet went down on step 32,028. The test checked text, tile selection and draw requests separately, not the pixels of a camera image.

## Pictures

MEASURED: Each row is a left and right eye pair. The colours identify surfaces. Cyan marks the pursuing stand-in, amber its bulb and cream the left glove. A green rectangle marks the tablet feed surface. The shading comes from depth, not game light. These are not WebGL screenshots, lit footage or final creatures.

- [1597, two tablet timings](../../deliver/Horror%20VR%20Game%20-%201597%20-%20Two%20tablet%20timings%20and%20a%20Lamplighter%20catch%20on%20the%20short%20route%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). Same position and lenses at 324.75 seconds. The early run has no Lamplighter in frame. One step later on the tablet button puts its head in both views. The last row is 0.30 s into that catch.
- [1598, looking left past the knight](../../deliver/Horror%20VR%20Game%20-%201598%20-%20Looking%20ahead%20and%20turning%20left%20while%20sprinting%20past%20the%20mounted%20knight%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). Straight ahead at 325.50 the pursuer is outside both views. Looking left 45° on that stride reveals the head and bulb. At 75° both are still visible in the depth check.
- [1599, left glove and the door](../../deliver/Horror%20VR%20Game%20-%201599%20-%20Left%20glove%20on%20the%20sentry%20box%20door%20and%20the%20view%20from%20hiding%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The grip, the accepted pull and the view from cover at 333.50. The Lamplighter occupies 593 / 586 samples through the box.
- [1600, caught inside](../../deliver/Horror%20VR%20Game%20-%201600%20-%20Raising%20the%20tablet%20in%20hiding%20and%20getting%20caught%20inside%20the%20sentry%20box%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The tablet blocks the Lamplighter at discovery. The guard lowers it and the pursuer comes into view. At 0.30 s after contact the head occupies 40,186 / 40,395 samples.

Each JPG is 1,280 × 2,100. A row has a 60-pixel heading and two 640 × 640 views. The 2× details use the same 320 × 320 crop at (160, 192) in each eye. All four pictures were inspected at full size. Replaying the twelve pairs reproduced the original files byte for byte. The shared copies decoded to identical RGB. [Preview 06](lead-991-night.md#preview-06) is a different, silent 26-second edit with flashes at 13–14.5 seconds. No new film this run.

## Repeat the check

From the project root, run one command at a time with the free-space guard. Use a fresh directory for the write and the same directory for the read. The second command repeats the XR visits. The offset comparison is separate from the nine-run counts.

```sh
node tools/lib/postern-check.mjs
node tools/lib/postern-room.mjs
node tools/lib/postern-depth.mjs
node tools/lib/postern-offset.mjs
node tools/lib/postern-stills.mjs labels
node tools/lib/postern-stills.mjs write out/work/postern-check
node tools/lib/postern-stills.mjs read out/work/postern-check
```

MEASURED: Node 20.20.2. Compared the direct player with the installed XR loop on 227,259 body steps and 15,159 night callbacks. Checked 3,567 pursuit and contact decisions from 322 seconds, 10,813 emulated XR frames, 774 H11 observations from cover, 88 tablet samples and 50 camera draw requests. The depth check used 64 paired poses on six runs, eyes 63 mm apart, with 789 triangle rays. It compared the scene with and without culling before applying the tablet, hide mask and inner grip.

Seven deliberate changes to copies of the evidence failed as expected: a jump, a missing hand contact, a false sight reading, a missing fault, a stale tile, a missing flicker and premature contact based on straight-line distance. The runs themselves did not change.

Five early tests stopped. The first confused the last live feed with the selected tile. The second expected a constant beam during a Statue catch. The depth test assumed the outage card drew at order 1001 rather than 1002. The first detail crop cut off part of the cuff. The first alternative tablet lift turned 15.116°, outside the existing test limit. The revised input passed twice. The Statue was obscured in both eyes at +18 on the short pull and in view at +42. Check the actual light and the intervening movement before drawing conclusions about that catch.

- Service corridor SHA-256: dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5. Armour hall: 9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c.
- Matched controls and results: f5af559d47bda2f03174817240cd0ebd69c4e6fa6616e2c44b463fd39f1b7424. Movement and picture cross-check: 2fd2c5a4daf5bb342832d47f3d72956ccd175307d7c098978d7e8a101f5f0a28.
- Alternative hand positions: e8ca21e2c26a72dad92eaeea203602bc2751670401a33df7327baeac6130bf81. Picture evidence: 6776fdf9abee64c9a3258ebc5560d8055d6e837db3ad712d2a27b48aa082446f. Picture index: 6ec9dcded17f77334a4d483298532589ff0fc4673203c7f53cc59e8dc0594da1.

The six depth results, SHA-256:

- early: c3cbf7997c3b7d62c753b8f802ccaa5fc9cdcb3f7982a9b92c3e00cffe70b432.
- late: 56924fda23b39d463f82d8dd0dd0a0bb5971ace01781e9d5c82fd521ce591a3c.
- around: 78261faac9a25cded273b2b58d81f7d484496393d7c8161d5f368ab00d620433.
- gaze: c2ccc3a4926e7e7837b05567dcb7643e7359198ec49d4432dc88d4f2e01ed111.
- short: 1818aafc2dbb53fcb4ac9a0796d3c68cf9088d6b170a142eace6ba2b00875d01.
- check: 68357d9eca17b744f02f2b8368ac29353e817c6b6960037aef033b51b56c7e7d.

## The next run

MEASURED: The final rebuild of the four diagrams began with 2,106,260 KiB free, below the XR minimum of 2,125,824 KiB before output. The [paired lid recording](lead-1196-crosshand.md#what-changed-hands) remains open. No change to the site or runtime.

R741: check disk first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in the same browser. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue the seed 19 escape from the title through J11. Push out of H11 by hand, test a short push and compare routes back to the Security office. Try Restart on the recorder with a tracked finger and check the camera feed requests or first catch. No fourth Staff variant or installation from depth alone.
