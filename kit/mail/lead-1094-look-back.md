# Looking back without stopping

Dec 23, 6:25:57 AM MT, Mountain Time. Job 476, lead 1094. MEASURED in emulated VR: the player can look back at the Listener while sprinting and turn forward into the Lamplighter. Previously the Lamplighter's head vanished below the last running view. The new pose brings its head into both eyes on that step without turning the camera. The right eye still cuts off part of the head. Both figures are stand-ins.

## What the guard can see

- [1216 · Lights out](../../deliver/Horror%20VR%20Game%20-%201216%20-%20The%20Lamplighter%20passing%20out%20of%20view%20on%20the%20unlit%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg). On the original run the Lamplighter is at the edge at step 17131 and gone by the last stride, 17145. The bottom row is ten steps into the catch, not advance warning.
- [1217 · Look back](../../deliver/Horror%20VR%20Game%20-%201217%20-%20Looking%20back%20at%20the%20Listener%20and%20turning%20toward%20the%20Lamplighter%20in%20emulated%20VR%20-%201280x2100.jpg). The Listener behind the guard, the Lamplighter ahead, then the last running view before the fix. The guard never stops.
- [1218 · Under the trolley](../../deliver/Horror%20VR%20Game%20-%201218%20-%20A%20quiet%20trolley%20escape%20and%20the%20Listener%20catch%20on%20a%20later%20entry%20in%20emulated%20VR%20-%201280x2100.jpg). The left grip and the nearest search on the earlier route. The last row is a different attempt: the Listener catches the guard during the fade.
- [1219 · The same stride](../../deliver/Horror%20VR%20Game%20-%201219%20-%20Lamplighter%20stand-in%20before%20and%20after%20the%20neck%20lift%20on%20the%20look-back%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg). Old and new at 17100, then the new lunge one display step after contact. The camera and controller inputs match. The right eye still touches the frame on the stride.

MEASURED: all four sheets use original 640 × 640 eye views at game brightness, with captions outside the image. Each sheet was inspected at full size. The transmitted copies decode to the same colours as the originals. These are sampled displays, not continuous footage or real Quest captures. [Preview 06](lead-991-night.md#preview-06) is the older silent desktop cut. It flashes at 13–14.5 s and does not contain these runs.

### Four runs from the title

Seed 425. The guard leaves the office in the dark, walks through the Lobby and Great Hall and waits near D11. The first two runs are [the earlier lit pair](lead-1093-last-stride.md#the-two-departures). The last two are new. The table uses game seconds. Contact is the first interrupted display step, one after the last free stride. No win, checkpoint jump, moving a creature by hand or camera correction.

| Run | Leave | Listener hunts | Lamp hunts | Caught | By | Last free step | Contact step |
| --- | ---: | ---: | ---: | ---: | --- | ---: | ---: |
| west | 279 | 280.5 | 281.5 | 284.75 | Lamplighter | 17085 | 17086 |
| late | 281 | 281.25 | 283.25 | 285.25 | Listener | 17115 | 17116 |
| dark | 279 | 280.5 | 285.25 | 285.75 | Lamplighter | 17145 | 17146 |
| shoulder | 279 | 280.5 | 282.5 | 285 | Lamplighter | 17100 | 17101 |

On the voluntary turn, the guard counters the change of heading with the left stick. The flashlight stays in the right hand, aiming west. From 16851 to 17031 the input record has 181 consecutive packets, 12 m travelled, a 150° turn, 8° downward pitch and a 0.6 s hold. The Listener is inside both views at 16923, 16951 and 16959. Looking forward again, the Lamplighter meets the contrast check at 17031, 17086, 17095 and 17100. The last of those has body but no strong pixels in the projected head area on the original build. There is no sampled pre-contact view where both pursuers pass together.

In the unlit sprint the Lamplighter has no effect on either eye at 17140, 17145, contact or any of the next five catch steps. At the last free view its bearing is 99.53° from the player's forward direction. First bilateral signal is at +6, or 0.1 s into the catch. The earlier lit rear catch is separate: the Listener first contributes at +9. Do not turn the camera or increase room light to mask either gap.

## The neck lift

MEASURED: Night R625B changes only [the Lamplighter pose](../../src/creatures/standins.js). When approaching a guard ahead of it in a chase or hunt, it bends the base of the neck back and counters at the last joint. The inherited lift eases out during the existing lunge. No new persistent state, forced gaze, collision, timing, AI, controller or lighting change. This is a stand-in, not acceptance of the approved creature.

For each eye, the measurement below counts strong pixels inside the projected head area and the inset of that signal from the closest image edge. Zero inset means clipped or touching the edge. A dash means no strong head signal. It is possible to see the body without seeing the head. The test cannot tell whether a player recognises a face.

| Run | Step | Head pixels before L/R | After L/R | Inset before L/R | After L/R |
| --- | --- | ---: | ---: | ---: | ---: |
| west | stride 17085 | 14,930/14,703 | 26,567/26,312 | 0/0 | 168/168 |
| west | contact 17086 | 17,955/17,960 | 52,619/52,313 | 0/0 | 129/129 |
| shoulder | stride 17100 | 0/0 | 191,304/180,231 | –/– | 21/0 |
| shoulder | contact 17101 | 0/0 | 51,078/51,541 | –/– | 154/154 |
| dark | stride 17145 | 0/0 | 0/0 | –/– | –/– |
| dark | contact 17146 | 0/0 | 0/0 | –/– | –/– |

The original and changed visits agree on inputs, tracked poses, browser request contents apart from the compiled entry and its HTML, simulation callbacks, night events and outcome. There are 103 paired displays on the changed game and 367 diagnostic reads across three runs. The last stride on the turn changes from 0/0 strong head pixels to 191,304/180,231. Both eyes clear the edge at contact. No sampled differences from +12 onward. The unlit side approach still has no signal at contact. Its first fully inset sample moves from +10 to +9, not before the catch. No new lit rear run was claimed.

## What the Listener heard

MEASURED: H9 is the trolley under a dust sheet in the Service corridor. The guard walks with the flashlight off. The left grip is tested against an identical approach without pressing it. Times below are seconds on the night clock, except for numbered body or display steps. “Through” means still playing when observations stopped.

| Run | Departure step | Grip step | Entering | Hidden | First sampled hidden step | First clear step | Result |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| early | 16575 | 16840 | 280.75 | 282 | 16926 | 16942 | Through 309.75 |
| open | 16575 | – | – | – | – | – | Through 309.75 |
| four | 16579 | 16844 | 280.75 | 282 | 16930 | 16946 | Through 309.75 |
| four-open | 16579 | – | – | – | – | – | Through 309.75 |
| five | 16580 | 16845 | 280.75 | 282 | 16931 | – | Caught 282.25, hidden |
| five-open | 16580 | – | – | – | – | – | Caught 282.25, idle |
| edge | 16590 | 16855 | 281 | 282.25 | – | – | Caught 282.25, hidden |
| shelter | 16620 | 16885 | 281.5 | – | – | – | Caught 282.5, getting in |

On early, 16921 is the hidden state, not an available image. The first captured view at 16926 still has two thirds of the fade. The first clear sample is 16942. The nearest search at 287.25 s is 0.6665 m by navigation path. At step 17236 omitting the Listener makes no pixel difference in either eye. It gives up at 292.25 s. On edge the guard is caught in the same rule callback that completes entry. On shelter, contact comes before entry completes.

The two departures one body step apart finish at the same point. At 279.75 s, route four is already still and the Listener last heard a footstep at 279.5 s. Route five makes a further footstep at 279.75 s. The Listener checks the sound of entry at 282 s, before advancing. The two distances are 2.61 m and 2.11 m against a radius of 2.5 m. In the first it misses the entry and searches. In the second it hears the entry and catches the guard at 282.25 s. The same survival split holds with open hands. Neither the grip nor the animation alone explains survival. This is one reproducible path, not a requirement that players time a 1/60 s input.

## Verification

MEASURED: [replay procedure](../../FLOWS.md#replay-the-look-back-and-the-trolley). Original game 9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1, four corridor trials f6e6352685aa40b952f27356d44c663a1dd7d5c2d4a19443f3fc1b9833c6919b, eight trolley trials 3692bae39e43c61ee048a011ec9ea9485e8cfee803b6cd1d51cfc684e1d4b3b0. The four-run reports match on three assemblies. The corridor has 136/136 stereo displays matching the restored draw, 484 diagnostic reads, 68,449 movement steps and 4,567 rule callbacks. H9 has 200/200 matches, 740 reads, 142,159 steps and 9,481 callbacks. H9 uses separately recorded browser evidence, rechecked against the controls and route on this machine. Original proof records 6c42e6134f24eb20f294e9aa61cbe965ddbf483c86daddf5eb023e4c4db735df and b46d38cf5489ee98ed6c445592a4d02371ae1293e901f5761760cf31b417619a. Playback was off. Matching sound requests are not a listening test.

The one-file change from 7631540fba83fe742b03938a3c09112a7cac5933 on 20ce9800f7e9fc63e4a3f959d7ccd5a4a7a5cb4e is the two-parent game eba1dbeda718f15ee782dd6705612d5aa6355940, tree 368e262224e71015ea7748530ca2e282e1f257d5. The test build used its earlier stamp, manifest 968267fde94404e679cf32bfa75b44f93e1d8327ab7636a8d413e941aceb17a8. The package with the merge stamp is 26be88b01e9b0c8a9be33d45c35907cfdb9a79d557fdaf835a8360e9a3e85431, script 01b14a56f0660e18d5f9be7acd777d66b8e9581c7a9dd9cf880ffe6923344d93. The other 130 entries are unchanged. Both isolated and installed packages match the comparison package after normalising only the stamp and the resulting script name. No new deployment.

MEASURED: approved inputs 23/23. In isolation: 300 tracked inputs and 24 Film maps checked, 18 XR instruction rows and 339 hand checks passed. The five Film frame samples matched in forward order, reverse order and fresh pages. The keyboard start, walk, autopilot, capture and fault checks passed. The browser client loaded the compiled script and started a night in the office. The simulator checked 1,500 nights for each standard profile: careless 4.7% wins, average 54.7% wins, careful 71.2% wins. The separate 600 original comparisons matched. UNKNOWN: real Quest frame rate, controller tracking and comfort, human recognition, final creature look, how the warning sounds and signed-out access.

## Next playable step

MEASURED: at 309.75 s the early and four visits both have J6 and J1 active, the guard hidden at H9, and both pursuers back on patrol. These short runs did not reach dawn. R626: carry the early H9 escape into the next repair. Start at the title on seed 425 in the R625B game. Repeat the walk and left grip, check the tablet from under the sheet after the Listener gives up, and push back out with a fresh grip. Compare a sprint and a quiet exit toward the Plant room breaker. Follow the first viable route through the actual lever lift, green signal and tablet check. If caught, show where the pursuer came into view and what interrupted the escape. Keep the motion sensor outstanding until the player actually fixes it. No invented checkpoint, enemy placement, forced head turn, tuning or lighting change.

Keep the clipped right eye, side and rear approaches, the nearby search outside the sheet and the clipped grip instruction open. Do not use this pose to close a contrast, visibility, recognition, quality or headset gate.
