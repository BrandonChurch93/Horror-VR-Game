# From the sentry box to the front doors

Horror VR Game · R741 · Dec 26, 1:35:35 PM MT · rough night, hand controls and endings

MEASURED: On the same escape to dawn, an 8 mm press on Restart restored the cameras and won the night. At 5 mm the doors stayed chained. In a third run the Statue caught the guard after all three repairs. The most useful sequence for a trailer is the run across the court, the recorder turning green, the missed locker grip and the Statue passing the slot. Keep the [Listener catch](../../deliver/Horror%20VR%20Game%20-%201603%20-%20Listener%20catch%20at%20the%20recorder%20and%20the%20Statue%20passing%20the%20locker%20on%20the%20escape%20in%20stereo%20depth%20-%201280x2100.jpg) as a separate take. No teleport, forced head turn, extra immunity or change to the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96).

## Eleven routes

MEASURED: Every run starts at the title on Night 1, seed 19. The first 1,301 controller packets match [the run past the mounted knight](lead-1205-postern.md#the-long-route). The guard fixes J3 at 222.75 seconds and J6 at 320.25, hides in H11 at 333.25 and stays there as the camera server fails at 532.25. At 537 seconds, the guard has two repairs and the tablet is down. Times are seconds from midnight. A row ending before a catch or dawn is a test stop, not a win.

| Run | What the player does | What happens |
| --- | --- | --- |
| open | Move an open hand past the exit limit. | Still hidden at 539. |
| edge | Squeeze the edge but push only 149 mm. | Still hidden at 539. |
| rush | Push 151 mm, sprint in the dark and hold Restart. | Repaired at 561.5. Stop at 565.25. |
| walk | Walk the same floor without a sprint click. | Repaired at 573.5. Stop at 577.25. |
| beam | Turn on the flashlight as the sprint begins. | Statue hunts at 539.25 and catches the guard at 552.75. |
| early | Wait 29 seconds longer inside H11, then sprint in the dark. | Repaired at 590.5. Stop at 594.25. |
| wait | Wait 41 seconds longer, then make the same sprint. | Listener hears the run at 592.25. Catch at 595.5 after one second of repair. |
| shallow | Hold the finger at 5 mm instead of 8 mm. | No repair. Stop at 565.25 with both tiles offline. |
| stay | Finish the repair and stay at the rack. | Statue hunts at 625.5 and catches the guard at 627.5 despite all three repairs. |
| locker | Finish the repair and sneak into the office locker. | Three repairs at dawn. The chain drops. |
| unfixed | Make the shallow press and take the identical locker route. | Two repairs at dawn. The doors stay chained. |

On the two dawn runs the left grip reaches the 150 mm limit on step 32,269. The guard starts leaving at 538 and is free at 538.75. Sprint past the cannon, cross D15 on step 32,680 and D20 on step 33,024. The stick covers 47.533 m in 713 running steps. The walk covers that distance in 1,426 steps. The replay checks both movement axes against the walkable cells and checks the clearance at both doorways.

## The recorder

MEASURED: The control is on the rack in the Security office. Its activation depth is 6 mm. The [two finger positions](../../deliver/Horror%20VR%20Game%20-%201602%20-%20Two%20finger%20positions%20on%20Restart%20and%20the%20return%20of%20Camera%204%20in%20stereo%20depth%20-%201280x2100.jpg) are distances into the control, not distances travelled by the button. The visible spring has only 2 mm of travel. Its largest measured displacement was 1.974194 mm on the deep press and zero on the shallow one. Both controllers had their sticks and buttons at rest during the hold.

The 8 mm press earned 32 quarter seconds of work. At 561.5 seconds the ring disappeared, the light went green and the J11 alert cleared. Lifting the tablet requested Camera 4 at 562.25, then switching requested Camera 5 at 563.25. On the 5 mm press the timer stayed at eight seconds. The selected tile still changed, but neither feed was requested and the outage card stayed up. These checks inspect the tablet state, text and camera requests, not a rendered camera image.

Lower the tablet and move at half stick tilt for 364 steps, 6.067 m. The left grip misses the handle by 1 mm beyond its 140 mm reach. Moving onto the handle with that grip still closed does not pick it up. Open the glove and squeeze again. Pulling 199 mm does not enter. Pulling 201 mm reaches the 200 mm limit on step 34,489. Entry starts at 575 and the guard is hidden in H22 at 576.25.

The Statue comes closest at 697 seconds, 1.103707 m in a straight line and 1.3496 m along the route. At 697.5 the slot shows 6,368 left and 6,650 right torso samples but no head in either eye. The guard remains undiscovered. Both dawns take 43,186 body steps and 2,880 rules calls, ending at 719.75. The movement and all patrols match. Only the left hand's depth changes, by 3 mm in 32 packets ending on steps 33,235 through 33,700.

## Where the lock lands

MEASURED: The [dawn comparison](../../deliver/Horror%20VR%20Game%20-%201604%20-%20Chained%20doors%20and%20the%20installed%20and%20trial%20landings%20of%20the%20lock%20at%20dawn%20in%20stereo%20depth%20-%201280x2100.jpg) exposes a defect in the winning ending. The named chain group is empty. The nine links and lock are instances 327 through 336 of the moving boxes. Measuring the group centre alone misses the part that goes through the floor.

For each ending, the check reads all 80 world-space corners at each of 215 poses, 17,200 corner positions in total per ending. It casts down to the actual Lobby floor at each corner's horizontal position. The win first crosses the floor on step 141 after dawn. At rest, seven links pass below it, the deepest by 48.02 mm. Six corners of the lock go below, the lowest by 100.36 mm. The losing ending holds its original pose throughout.

The test rotates the assembly through 90° instead of 1.3 radians, keeping the same start, acceleration and end time. Each piece descends toward half its own thickness. At rest each has four corners on the floor and none below. From the same two views three seconds after dawn, the installed lock occupies 104 depth samples per eye and the flat trial occupies 182. The chained lock in the other ending occupies 208. The test uses separate matrices. It does not change the game. UNKNOWN: contact with the doors and between parts, the appearance in game light and the right final fall.

## Pictures

MEASURED: Each row pairs the left and right eyes. The colours identify surfaces and the shading comes from depth. Cyan marks a creature stand-in, cream the left glove and gold the lock. The tablet rectangle marks the feed surface. These are geometry checks, not WebGL screenshots or final art. They do not measure lighting, transparent materials, text readability, comfort or physical Quest performance.

- [1601, leaving H11 and sprinting through the court](../../deliver/Horror%20VR%20Game%20-%201601%20-%20Leaving%20the%20sentry%20box%20and%20sprinting%20across%20the%20court%20before%20a%20separate%20Statue%20catch%20in%20stereo%20depth%20-%201280x2100.jpg). Left grip at 537.75, running in darkness at 548.75 and a separate flashlight run 0.70 s after the Statue catches the guard.
- [1602, the recorder](../../deliver/Horror%20VR%20Game%20-%201602%20-%20Two%20finger%20positions%20on%20Restart%20and%20the%20return%20of%20Camera%204%20in%20stereo%20depth%20-%201280x2100.jpg). The two presses at the same viewpoint at 561.5, then the Camera 4 request shown on the tablet at 563.25. The finger details are enlarged four times.
- [1603, caught or hidden](../../deliver/Horror%20VR%20Game%20-%201603%20-%20Listener%20catch%20at%20the%20recorder%20and%20the%20Statue%20passing%20the%20locker%20on%20the%20escape%20in%20stereo%20depth%20-%201280x2100.jpg). The Listener 0.30 s into the late catch, then the successful run at the locker pull and the Statue through the slot. These are different runs, not a single continuous take.
- [1604, dawn](../../deliver/Horror%20VR%20Game%20-%201604%20-%20Chained%20doors%20and%20the%20installed%20and%20trial%20landings%20of%20the%20lock%20at%20dawn%20in%20stereo%20depth%20-%201280x2100.jpg). Chained, installed drop and flat trial, each at three seconds and enlarged four times. Only the last row uses the alternative matrices.

Each JPG is 1,280 × 2,100 with three pairs of 640 × 640 views and 60-pixel headings. Inspected all four full size. Rebuilding from the inputs reproduced the originals byte for byte. The shared copies decoded to identical RGB. [Preview 06](lead-991-night.md#preview-06) is the earlier silent 26-second edit with flashes at 13–14.5 seconds. No new film.

## Repeat the check

Run from the project root on Node 20.20.2, one command at a time, with space above the reserve for output. Use an unused directory under out/work for the write, then the same directory for the read. The additional dawn and depth passes are separate from the eleven-run totals.

```sh
node tools/lib/redial-check.mjs locker unfixed
node tools/lib/redial-check.mjs beam wait stay
node tools/lib/redial-check.mjs open edge rush walk early shallow
node tools/lib/redial-metal.mjs locker unfixed
node tools/lib/redial-depth.mjs locker beam wait
node tools/lib/redial-depth.mjs stay unfixed
node tools/lib/redial-stills.mjs labels
node tools/lib/redial-stills.mjs write out/work/redial-repeat
node tools/lib/redial-stills.mjs read out/work/redial-repeat
```

MEASURED: The direct control runs and the installed XR loop with simulated controllers matched on 395,767 body steps and 26,392 rules calls. Checked patrol distances and contact on 2,753 callbacks after 537 seconds. The simulated loop used 16,183 frames, 149 tablet observations and 87 camera requests. The three catches went black at +85 steps. On the five completed nights the report led back to a fresh Night 2 with seed 20. The depth checks covered 71 stereo poses and 838 independent rays. No head-mounted display or graphics speed was measured.

Six altered copies failed as intended: a position jump, missing grip, accepted shallow press, missing repair event, stale camera number and missing feed request. Four early checks stopped. The replay comparison now accounts for signed zero on a closed door, the final Use sample before repair credit, the inactive switch value and which hiding spot owns a delayed exit. A missing grip now fails an explicit assertion rather than a property access. No runtime change was needed.

- Service corridor: dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5. Armour hall: 9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c. Sculpture court: c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837.
- Security office: 5f5b76b91a7100d4a5098ee740b7db9f180a17fa8da6046c3e3843ce49d6d31b. Lobby: b7d8315d32de00af38c4dbea3763fa8cd8ba1bcb448adcf0ad7c432b41675761.
- Input and outcome comparison: 8e07d5b38a102f7f0fe036d53b7c13fc202ffef65a16b7236b2fe06156039b77. Win geometry: a6c8185385052dad0ce48bb896f1b5a41a832cc5c5cb0df0a8ede29d0c83b41f. Loss geometry: ba6a167e3612f7fad91e5fa264f075bb8e950d22f8a0e6db8112b5f86ec72114.
- Movement and picture cross-check: 18f297ae3b65a131eb34569dad4dc60785c379f21ddb6ccbfb5b1c1cbd75f511. Picture evidence: df7c8b37c4c560f7f7076b615d5196119c7408ada16991427826843f2bb58bd9. Picture index: 43a7075fb55b008efdee8457f8877306ebcbe51b780cc1c16b8fadd4be216f54.

The five depth results, SHA-256:

- locker: 40c938af120561ba2767176f967dde977cbcb070ebd009a1205ce783df3923e8.
- beam: 0a65e6acda242fda5b3a43b5a289ca61fd222eab591cd8014f063931c071f677.
- wait: 55909a771d67de668b3c0b6ae6ce6a667cfcc6a22854b6ee022adf47012819bf.
- stay: 1e682932eecb4ca506cead07990b40e4de9235228c58dd7138bbdfdb13632a95.
- unfixed: 457e312d5d09e895e26bfa0a6f84a3a395b50ab6d99fb5a092aab41589f9f1e2.

## The next run

MEASURED: The final picture rebuild began with 2,107,908 KiB free, below the XR threshold of 2,125,824 KiB before output. The [paired lid recording](lead-1196-crosshand.md#what-changed-hands) remains open. No new deployment or game change.

R742: check disk first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in the same browser. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise develop the dawn landing separately from the game. Check all ten pieces throughout the fall against the floor, the doors and one another, compare both endings and verify the title and next night. Do not install on depth evidence alone. No fourth Staff locker variant.
