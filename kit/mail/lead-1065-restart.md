# Defending the recorder with both hands

MEASURED · Dec 22, 8:43:52 AM MT · Lead 1065 · R589 · Game faadefd76f702defd7490e94d78a4597e0e08298

The guard can finish the last repair under pursuit. In this emulated Quest 3 night, the right hand kept the flashlight on the Statue while the left finger held Restart. The two live camera pictures came back. The guard then looked up, switched off the flashlight and stayed beside the recorder. Six game seconds after the repair the Statue caught the guard. The title reported all three repairs and a loss.

## What the player sees

These are nine unmasked views, three per picture. The left and right 640 × 640 images are side by side at their original scale. Neither eye has been brightened. The headings are outside the eyes. The Statue and hands are work in progress, not the final art.

- [1116: Hold the light with one hand and reach with the other](../../deliver/Horror%20VR%20Game%20-%201116%20-%20Aiming%20the%20flashlight%20while%20pressing%20Restart%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). Last running stride, approach to the cap, then four seconds of work.
- [1117: Restore the recorder and try two cameras](../../deliver/Horror%20VR%20Game%20-%201117%20-%20Green%20recorder%20signal%20and%20Cameras%204%20and%205%20back%20on%20the%20tablet%20in%20emulated%20VR%20-%201280x2100.jpg). Green signal, Camera 4, then Camera 5.
- [1118: From the doorway to the catch](../../deliver/Horror%20VR%20Game%20-%201118%20-%20The%20office%20doorway%20and%20the%20Statue%20stand-in%20closing%20in%20after%20lights%20out%20in%20emulated%20VR%20-%201280x2100.jpg). The head is hidden from both eyes while the game holds the Statue still. The light goes out and the Statue closes in.

## From the door to the desk

MEASURED: one new browser visit, from the title without loading a checkpoint. The [earlier loss](lead-1064-running-turn.md#touching-restart) supplies the control. The first 1,150 inputs, their observed poses, game state and creature readings, and the first 2,222 rules updates agree through the office doorway at step 33324. See the [input sequence](../../tools/lib/desk-ward-route.mjs) and [comparison](../../tools/lib/desk-ward-trace.mjs).

- The left stick keeps the sprint going for 84 more steps. The right stick turns left for 96 steps, 144° in all. The route after leaving the sentry box covers 47.133 m in 707 moving steps. The guard finishes the run to one side of the recorder. There is no teleport, camera cut, forced turn or creature placement.
- The trigger switches the flashlight back on at 33401. In the last few strides, the earlier chase changes to a hold. On 33405 the lamp is on but the last game reading still has the Statue moving. The next rules update holds it at x, z = 18.7744, 36.9500 m. The [pose check](../../tools/lib/desk-ward-light.mjs) finds 795 consecutive body steps of the same held pose, 33406 through 34200. This includes 53 light checks by the game.
- The right controller, flashlight position and aim stay fixed in 68 browser samples, from 33425 to 34196. The player moves the other hand, raises and lowers the tablet, then looks back up. Maximum controller-to-head distances in those samples: 52.7 cm left and 26.7 cm right. These are emulator distances, not measured human reach.
- At 558.5 s, the previous run ended with 0.25 s of work credited. This time at that update the Statue is held and the recorder has 0.75 s of work. The guard lasts 13.25 s longer. Several inputs change after the doorway. The time difference is not attributable to a single button press.

## Pressing Restart

MEASURED: the [recorder check](../../tools/lib/desk-ward-panel.mjs) separates fingertip contact, cap motion and credited work. No stick, grip or trigger is pressed during the reach from hover through completion. Positive depth is inward from the button's rest plane. These are selected samples from 36 readings. The cap travels up to 1.996 mm, not the depth of the fingertip.

| Body step | Rules time | Depth mm | Held | Credited | Cap mm | Signal | Timer | Text inside L / R |
| ---: | ---: | ---: | --- | ---: | ---: | --- | --- | --- |
| 33460 | 557.5 s | -22.422 | no | 0 s | 0.000 | #ff2a1a | 8.0 s | yes / yes |
| 33465 | 557.5 s | 5.578 | no | 0 s | 0.000 | #ff2a1a | 8.0 s | yes / yes |
| 33466 | 557.75 s | 11.578 | yes | 0 s | 0.000 | #400000 | 8.0 s | yes / yes |
| 33481 | 558 s | 11.578 | yes | 0.25 s | 0.000 | #ff2a1a | 7.8 s | yes / yes |
| 33706 | 561.75 s | 11.578 | yes | 4 s | 0.968 | #400000 | 4.0 s | yes / yes |
| 33931 | 565.5 s | 11.578 | yes | 7.75 s | 1.935 | #ff2a1a | 0.3 s | yes / yes |
| 33945 | 565.5 s | 11.578 | yes | 7.75 s | 1.996 | #ff2a1a | 0.3 s | yes / yes |
| 33946 | 565.75 s | 11.578 | yes | 8 s | 1.862 | #30d060 | gone | gone |

At 33465 the finger is short of the 6 mm threshold. Contact at 33466 does not immediately earn time. The first quarter second posts at 33481. The final red sample reads 0.3 s because the label rounds 0.25 s to one decimal. The 32nd quarter second at 33946 finishes the full eight seconds at 565.75 s. The ring and words disappear and the signal turns green. Checked timer samples with text outside either eye: none.

MEASURED in a separate game replay only: change the left-hand position in just the last 15 requested steps, split across two controller updates. The guard pulls back with 7.75 s earned. The count stays at 7.75, the cameras stay out and the same catch counts only two repairs. The cap and the timer are not substitutes for the completed job.

## Both eyes

MEASURED: the [visibility check](../../tools/lib/desk-ward-pixels.mjs) compares the game, the same view without the Statue, and the game restored. At four moments it also removes only the amber ring and restores it. The first view in this second comparison is the restored view of the first. The clock, hands, beam and camera do not advance. All restored RGB bytes must match, not just the dimensions. These omissions are diagnostics, never an in-game visibility change.

MEASURED: the head was hidden from both eyes in all three sampled moments of the press. The flashlight centre ray intersected the head geometry, but removing the Statue changed no pixels in the head projection. The left eye had no amber ring pixels. The right eye showed only part of the ring. The countdown was clear of both projections. The head test passed in both eyes in 3 of 16 direct views before contact. In 3 of the 16, both eyes had a head signal clear of the frame edges. These were the same three views, all after switch-off as the Statue advanced. The light change alone does not explain the difference.

At step 34196, the guard looks straight toward the doorway. The upper surround appears where the head projects in both original views. Even the first frame with the light off, at 34197, gives no head signal. UNKNOWN: which surface blocks it. These comparisons do not isolate the door frame, and a ray tested against the Statue alone is not a test of the path through the room. They also do not show that the entire body was hidden.

Each pair is left / right. Head and ring pixels are changed pixels whose summed RGB difference exceeds nine in magnitude. Sections count how many of 24 points around the projected ring have a changed pixel within the surrounding 3 × 3 square. Clear requires some ring signal, the whole ring projection inside, a head signal and no head contact with an edge. It does not require that every ring pixel survive the glove.

| Step | Pressed | Work | Head pixels | Head test | Ring pixels | Sections / 24 | Ring inside | Clear together |
| ---: | --- | ---: | --- | --- | --- | --- | --- | --- |
| 33460 | no | 0 s | 0 / 0 | covered / covered | 0 / 194 | 0 / 13 | yes / yes | no / no |
| 33466 | yes | 0 s | 0 / 0 | covered / covered | 0 / 68 | 0 / 4 | yes / yes | no / no |
| 33706 | yes | 4 s | 0 / 0 | covered / covered | 0 / 69 | 0 / 5 | yes / yes | no / no |
| 33945 | yes | 7.75 s | 0 / 0 | covered / covered | 0 / 72 | 0 / 5 | yes / yes | no / no |

The [countdown check](../../tools/lib/desk-ward-pixels.mjs) projects all four corners of the instruction panel using each recorded lens. Positive values rule out overlap on at least one axis, even if the whole rectangular panel were opaque. A nonpositive value is not proof that a letter covers the subject. Ring: minimum separation 158.3 px in 8 eyes sampled. Head: minimum separation 155.0 px in 8 eyes sampled.

| Step | Countdown inside L / R | Gap to ring in px | Gap to head projection in px |
| ---: | --- | ---: | ---: |
| 33460 | yes / yes | 159.1 / 159.1 | 166.9 / 155.0 |
| 33466 | yes / yes | 159.1 / 159.1 | 166.9 / 155.0 |
| 33706 | yes / yes | 158.7 / 158.7 | 166.9 / 155.0 |
| 33945 | yes / yes | 158.3 / 158.3 | 166.9 / 155.0 |

For the head test, a changed head pixel is necessary but not sufficient. The whole figure must also clear the existing contrast test. The columns give projected head pixels, strong changes in that projection, qualifying contrast cells, mean cell difference, result and whether the head projection touches an edge. This is a signal check, not a human recognition score.

| Sample | Beam | Projected | Strong | Cells | Mean | Result | Edge |
| --- | --- | --- | --- | --- | --- | --- | --- |
| step-33405 | yes | 0 / 0 | 0 / 0 | 0 / 0 | 0.00 / 0.00 | outside / outside | no / no |
| step-33408 | yes | 0 / 0 | 0 / 0 | 0 / 0 | 0.00 / 0.00 | outside / outside | no / no |
| step-33420 | yes | 470 / 473 | 0 / 0 | 42 / 29 | 19.10 / 22.80 | covered / covered | no / no |
| step-33460 | yes | 443 / 450 | 0 / 0 | 29 / 33 | 22.00 / 21.40 | covered / covered | no / no |
| step-33465 | yes | 443 / 450 | 0 / 0 | 29 / 33 | 22.00 / 21.40 | covered / covered | no / no |
| step-33466 | yes | 443 / 450 | 0 / 0 | 29 / 33 | 22.00 / 21.40 | covered / covered | no / no |
| step-33481 | yes | 443 / 450 | 0 / 0 | 29 / 33 | 22.00 / 21.40 | covered / covered | no / no |
| step-33706 | yes | 443 / 450 | 0 / 0 | 29 / 33 | 22.00 / 21.40 | covered / covered | no / no |
| step-33945 | yes | 443 / 450 | 0 / 0 | 29 / 33 | 22.00 / 21.40 | covered / covered | no / no |
| step-33946 | yes | 443 / 450 | 0 / 0 | 29 / 33 | 22.00 / 21.40 | covered / covered | no / no |
| step-33961 | yes | 443 / 450 | 0 / 0 | 29 / 33 | 22.00 / 21.40 | covered / covered | no / no |
| step-34196 | yes | 188 / 187 | 0 / 0 | 17 / 16 | 17.50 / 20.80 | covered / covered | no / no |
| step-34197 | no | 188 / 187 | 0 / 0 | 9 / 4 | 13.20 / 13.50 | covered / covered | no / no |
| step-34246 | no | 434 / 436 | 362 / 366 | 77 / 71 | 23.60 / 23.00 | signal / signal | no / no |
| step-34276 | no | 976 / 977 | 593 / 591 | 239 / 236 | 26.70 / 26.40 | signal / signal | no / no |
| step-34305 | no | 4582 / 4647 | 2597 / 2644 | 628 / 601 | 22.30 / 21.60 | signal / signal | no / no |
| interrupted | yes | 3625 / 3648 | 3183 / 3195 | 2464 / 2535 | 47.40 / 45.50 | signal / signal | no / no |
| end-50 | yes | 341882 / 339430 | 337252 / 334394 | 23970 / 23935 | 171.40 / 169.60 | signal / signal | yes / yes |

MEASURED: 18 direct and catch samples passed 5,184 near-plane line checks in total. The two tablet pictures are not head tests. Neither are the black frame and the title. UNKNOWN: visibility between samples, legibility through optics, physical tracking, comfort, recognition and frame rate on a real headset.

## Where the light lands

MEASURED: the game checks the flashlight on its own rules updates. The renderer has a cone, a moving mesh and a hand pose. The centre ray, intersected triangles and head vertices inside the cone are separate geometric readings. Neither a nonzero count nor the game's hold proves that a face is visible. These are the selected frames, not a continuous exposure measurement.

| Step | Rules time | Lamp | Held | Centre ray | Faces | Head vertices | Gaze yaw / pitch |
| ---: | ---: | --- | --- | --- | ---: | ---: | --- |
| 33405 | 556.5 s | yes | no | miss | 436 | 221 | 30.0° / 5.0° |
| 33408 | 556.75 s | yes | yes | miss | 436 | 221 | 35.3° / 1.6° |
| 33420 | 556.75 s | yes | yes | miss | 436 | 221 | 56.5° / -12.0° |
| 33466 | 557.75 s | yes | yes | head | 436 | 221 | 58.0° / -12.0° |
| 33706 | 561.75 s | yes | yes | head | 436 | 221 | 58.0° / -12.0° |
| 33945 | 565.5 s | yes | yes | head | 436 | 221 | 58.0° / -12.0° |
| 33946 | 565.75 s | yes | yes | head | 436 | 221 | 58.0° / -12.0° |
| 34062 | 567.5 s | yes | yes | head | 436 | 221 | 58.0° / -12.0° |
| 34123 | 568.5 s | yes | yes | head | 436 | 221 | 58.0° / -12.0° |
| 34196 | 569.75 s | yes | yes | head | 436 | 221 | 94.0° / 12.0° |
| 34197 | 569.75 s | no | yes | off | off | off | 94.0° / 12.0° |
| 34246 | 570.75 s | no | no | off | off | off | 94.0° / 12.0° |
| 34276 | 571.25 s | no | no | off | off | off | 94.0° / 12.0° |
| 34305 | 571.5 s | no | no | off | off | off | 94.0° / 12.0° |

## Cameras back

MEASURED: X raises the tablet, Y changes cameras and X lowers it. Before the repair the recorder fault blocks the feeds. After repair both cameras show the current clock, the right camera name and “Nothing broken right now.” The check requires a new camera draw on each press, not just a changed label or the lamp's shadow pass. A later sample checks each displayed picture.

Once raised, the whole tablet fits in both eyes on Cameras 4 and 5. It is still partly below the frame during the lift. The [four corners of the tablet](../../src/xr/index.js#L430) give a separate signed margin for each eye. A negative margin means a corner extends past the frame edge. Angle is the turn of the screen away from the eye. These readings do not measure whether a player can read the lettering.

| Step | Clock | Camera | Room | Feed counter | Margin px L / R | Angle L / R | Fits both | Sample |
| ---: | --- | ---: | --- | ---: | --- | --- | --- | --- |
| 34002 | 4:43 AM | 4 | Sculpture court | 8 | -282.10 / -282.10 | 5.4° / 6.0° | no | raising |
| 34062 | 4:43 AM | 4 | Sculpture court | 8 | 147.94 / 81.15 | 5.8° / 5.8° | yes | sample |
| 34063 | 4:43 AM | 5 | Antiquities | 9 | 147.94 / 81.15 | 5.8° / 5.8° | yes | switch |
| 34123 | 4:44 AM | 5 | Antiquities | 9 | 147.94 / 81.15 | 5.8° / 5.8° | yes | sample |

| Step | Camera | Counter in image | Draw calls | Triangles | Original RGB SHA-256 |
| ---: | ---: | ---: | ---: | ---: | --- |
| 34062 | 4 | 8 | 52 | 158,729 | 4c2b70f6b16af6990a5e98fb8da2818d3602c491bca259a3aff0ba77c7b33a78 |
| 34123 | 5 | 9 | 45 | 48,042 | 18915f81a302e320ea3b59e9bc239927940cd14067cb79ce76484f77cc11d6cd |

## After the repair

MEASURED in the browser: the player switches off at 34197. The first unlit rules reading is at 570 s. The game reports the guard in sight at all eight approach updates, with path range falling from 6.241 m to 0.771 m. Last free step 34305, contact 34306 at 571.75 s, followed by the catch, black and title. The report is “Night 1: The Statue caught you at 4:45 AM, with 3 of 3 faults fixed.”

MEASURED in a separate rules replay, not another browser visit: omit only that last trigger pull and continue the same stationary inputs. No extra hiding, room light, movement or repair. The flashlight holds the Statue for 600 further rule readings across 8,990 body steps. Result: survived to dawn at 719.75 s, 148 s later than the recorded loss. This comparison is for this one night. It does not establish that standing still is safe in general.

MEASURED: the hunting sting is requested at 544.25 s. Statue music requests before contact in the inspected interval: 542–571.5 s. The last recorder alarm request is at 565.5 s. The scream is requested on contact and the hit 0.82 s later. UNKNOWN: playback and what a player can hear. No sound was generated.

## Reproduction record

Use the [play and replay instructions](../../FLOWS.md#defending-the-recorder-with-the-other-hand). The [browser observer](../../tools/lib/desk-ward-live.mjs) reads the same package as the control. The [check](../../tools/lib/desk-ward-check.mjs) compares actual controller packets, steps, rule calls, game records, scene, contact and eyes. A separate count from the lossless images checked 22 comparisons. The [pictures](../../tools/lib/desk-ward-stills.mjs) use normal draws only.

- MEASURED: 1,331 live packets plus 5 after contact, 1,336 total. 34,306 body steps, 2,288 rules updates, 26 stereo groups and 66 distinct sampled draws. No page errors, failed or blocked requests across 121 requests. No change to gameplay, settings, assets, deployment or renderer.
- Game faadefd76f702defd7490e94d78a4597e0e08298, tree 1cc49ae25b6097446038d932c7a670598897c3b9. Base e5a9f073d5f73c938dc39932cfabfacb91484f6b. Manifest cc602cd1619355329d3908793731edcd0da94da2f852cd0272fca236063a8730, game script 44b50954c7cb554a0d89605b8cf900619fa843421a1c98ec671f243f3182749a. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Emulation only.
- 40 deliberately damaged copies rejected: missing defence, interrupted turn, missed run, untracked left grip, displaced midpoint, omitted view, head moves under light, beam moved off hand, beam does not follow wrist, wrong head coverage, ignored turn interpolation, paid shallow touch, early credit, missing finger, press without hand, left trigger fix, lost hold, wrong timer, stationary cap, premature green, stuck alarm, stale camera, empty camera, missing right tablet projection, tablet behind the left eye, false outage, wrong camera number, light stays on, wrong ray, moving during hold, light without hold, credit doubled, cameras back early, no last alarm, missed repair, lost advance warning, catch beam misses the head, invented extra exposure, misplaced countdown, altered ring restoration.
- Combined check 1237a090bdf543fe58a4aebfe4700214d633a9e61a7c713bc43a8b3ec77330ad. Independent image check f000017b3e0869a1e3a982d3ee31533fd16b75164117f7c70b4ab3d73b1c4652. Plate record d54859192a127d6c00070873775bafa654a8a0ad90bfd1c3e6f3414887913b76. Evidence seal 06a8ec2a6fe34d4f0d7dfafbbb8904f7f84bb758c57de321e7616cc94aa28d86.
- Timed starts through status 51. Browser job 447xrDeskGuard 1666 s. Minimum sampled free 2,106,656 KiB. Nonzero receipts: 447prior (127), 447storeRecords (1), 447rehearsal (1), 447sectionRead (1), 447joinControls (1), 447eyes (1). See the build ledger for the corresponding corrections.

| Item | SHA-256 |
| --- | --- |
| Guard input | b24048faee2129c4435d5f929148a8d12c785c144a93f316b07c52f9abc403ec |
| Shared input prefix | ff9f0676dc74fb2456547160a67c5a4e84caa32d4f987d27c0eacd5df4bfbe7f |
| Prefix pictures and poses | d642153f32abe65fbb5f29f7f10e03f62437aa4c86839bd40ff94b54f981d467 |
| Prefix rules | 3e5f5e30c01200f91c87890dac27d2f5024a00c7c1c38d29ef2bbd0cc13241a4 |
| Previous office loss | 266688478a3c073e8fe12b9240929576619229a0fcf0668cd9a03e9ca5620c75 |
| Browser program | a52441aaa48c6c8d8bc4a31091bd24bff865c7ec64989030f125ead405352ba0 |
| Scene meter | c59df7daf6dc7e559aca8e1942080e61c610ac2f4bc5fa925d4e5603785848db |
| Visit | 169e7af84e3097da96471c56c05ed5526ba8c76ffd59c69c498353f6cab6637f |
| Observations | 4cde5f1818c04e8a7c46e6b455282b84bd4bc13b89996e43174b3fd8b27fcff7 |
| Delivered controllers | 49290ac5c24cd004270a60d381a1121dfde88c758883b781b97120164dcd950c |
| Movement | c7db44c629f87d78f0decfb4ff51ec464d322ffaf53c0625bb2ad8976c4f44f0 |
| Rules | f7c658a033ec3722909aa8933e7271ad44c6a0519cf850f7cb121464659c3bde |
| Patrol trace | 7b0d04b0a83ec890a061bfda4e04a91bdb53e095b57327c5bdda19714fe389fe |
| Right hand | 0c1a9b7f4ae590c1086191136128c9ba24dae77c3cf2348a136c51c091abb4f2 |
| Scene readings | 339c5677e5f3210308f497e2b0e521147245e5bc4d1a7ad992ec53bb50e0d533 |
| Left finger | 9480dbf57781513d614ec39321c7c4fe8ccdde8490544c9a7930e10b9cf60be6 |
| Warning requests | 23f6571e56074a7965eba90b979a9876ac6bc52c5abd959c933e200d9200a14a |
| Eye checks | 7d1b906e39eda8ce39577133f338a4a337e9441610e19859b2002b14a2dd2523 |
| Early release input | 1a3e8585ca658bc1267b2dcf5c88b00b213624af024437ce75469b655b8989d2 |
| Early release rules | ec553ed15f791c8eb4f46146e0408e0bd7df624e0e1483c9d98181dfa954b9e1 |
| Keep light input | 8cdb5a1ded3d92162cee1e6bf4c7ed95895f7725288998c2db6c202506b967a6 |
| Keep light rules | cd7fac5bf07f96c2df0da783128d3bcaa5c12267e010b51db5df309ce4c6dd67 |

## Next playable step

R590: Keep the inputs through both camera checks and the look up at step 34196. Test the sightline from each eye through the office doorway and compare it with the flashlight path. Then try to escape the pursuit to the middle office locker using both sticks and a tracked grip. Check whether the Statue sees the guard enter. Keep any catch. The earlier locker win followed a longer wait in the sentry box. This outcome is UNKNOWN. Use [the previous locker run](lead-1058-vigil.md#one-night-three-endings) for the door and hand controls only. Do not import its position or patrol state.
