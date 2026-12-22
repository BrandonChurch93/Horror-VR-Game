# Keeping the flashlight on the Statue during locker entry

MEASURED · Dec 22, 10:56:14 AM MT · Lead 1068 · R592 · Game 47845cc430865f956dabb5ab373125a9a4661544

The VR game used to turn the flashlight away from the Statue as soon as the guard started to hide, even with a steady wrist. The [turn now waits for cover](../../src/xr/index.js#L306). The guard still faces the opening when the picture comes back. The change does not aim the beam for the player, stop the player turning or grant safety inside.

On the same approach the Statue stayed still until the guard reached cover. It saw the guard get in and caught them **inside** the office locker, 1.25 seconds later than [the catch during entry](lead-1067-locker-pair.md#when-the-beam-moves). On a separate route the guard reached the locker later, got in unseen and survived until dawn. Both new runs used the game's rules and stick movement from the title in an emulated Quest 3, with the same three repairs and four hides. No physical headset or newly hosted build was tested.

## What the player sees

The three sheets use nine original game views. Each eye is 640 × 640 at native scale. The headings sit outside the views. No brightening, outline, camera move or replacement creature was added.

- [1125: Holding the beam and opening the office locker](../../deliver/Horror%20VR%20Game%20-%201125%20-%20Holding%20the%20beam%20and%20pulling%20the%20office%20locker%20open%20in%20emulated%20VR%20-%201280x2100.jpg). The body is at the doorway. The head is out of sight. The left grip opens the locker and the last view is from the slat a quarter second before contact.
- [1126: The Statue stand-in catches the guard inside](../../deliver/Horror%20VR%20Game%20-%201126%20-%20The%20Statue%20stand-in%20catching%20the%20guard%20inside%20the%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). The rows are 0.10, 0.60 and 1.20 seconds after contact. They show the consequence, not advance warning.
- [1127: Hiding unseen and reaching dawn](../../deliver/Horror%20VR%20Game%20-%201127%20-%20Hiding%20unseen%20with%20the%20flashlight%20off%20and%20reaching%20dawn%20in%20emulated%20VR%20-%201280x2100.jpg). A separate run. The guard waited longer in the sentry box, approached with the light off, pulled the door open and stayed inside until the chain fell.

## What changed

MEASURED: the VR owner's patch changes only the timing of the automatic turn in `src/xr/index.js`. Normal entry keeps the player's heading until the body goes from entering to hidden. The game faces the opening before releasing the blackout. Neither route showed an automatic turn on exit. Movement speed, cover time, chase logic, creature meshes, darkness and sound did not change.

The code also retains a separate turn for direct placement inside and checks both turn settings. These two runs used stick movement, the automatic turn enabled and centred sticks during entry. They do not test direct placement, disabled turns or a player deliberately steering through the blackout.

The first two columns of numbers show the exact movement step / the last step in the controller packet that first reported that state. At the scaffold the body started entering on step 7846 and was hidden on 7921. The display first reported those states at 7847 and 7922. At the other three places the steps coincide. The replay checks all 14 changes of state on each route, including each exit, rather than allowing a general one-step tolerance.

The angles are the rig headings at those display boundaries, including complete revolutions. Black is the fraction of the blackout still in place on the first view from cover. The two runs agree at the first three places.

| Place | Enter: movement / display | Hidden: movement / display | Old at entry | New at entry | New in cover | Black |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| H13 Sheeted scaffold | 7846 / 7847 | 7921 / 7922 | 244.29° | 90° | 244.29° | 0.167 |
| H9 Trolley under a dust sheet | 14866 / 14866 | 14941 / 14941 | 96.77° | 0° | 96.77° | 0.944 |
| H11 Sentry box | 21166 / 21166 | 21241 / 21241 | 180° | 0° | 180° | 0.944 |
| H22 Office locker (seen) | 34516 / 34516 | 34591 / 34591 | -40° | 135° | 0° | 0.833 |
| H22 Office locker (unseen) | 36961 / 36961 | 37036 / 37036 | 720° | 540° | 720° | 0.944 |

The first three turns and the winning locker turn end at the same headings and fade levels as before. The earlier full pull ended in a catch before the guard got inside. On the new run the 72 movement steps of locker travel fit inside 75 steps between the entry and hidden transitions. Movement advances at 60 steps per game second, rules every 15 steps. These are simulation times, not browser or headset speeds.

## The witnessed entry

MEASURED: seed 19. Workshop repair at 222.75 s, Armour hall keypad at 343.5 s, office recorder at 565.75 s. The controller readings matched the previous full pull for 1,624 packets through the packet that contained the earlier catch. Patrols, events and repair history matched over 2,302 rules updates through admission. All 11 sampled pictures up to that point matched, including the comparison draws. The full movement histories are not identical: the first three automatic turns also moved later.

After checking the restored tablet, the guard sneaked 4.8 m over 288 steps. The sticks then centred. The left grip closed at step 34493. A pull just under 199 mm did not spend the grip. At 34506 the requested 201 mm stopped at 200 mm, issuing one use. The hand opened on the next step. The rules started entry at 575.25 s. This compares the same inputs and blackout at step 34516:

| Game | Right wrist relative to rig | Rig | Beam in room | Result |
| --- | ---: | ---: | ---: | --- |
| Previous | −76° | −40° | −116° | Caught during entry, 575.75 s |
| New | −76° | 135° | 59° | Caught inside, 577 s |

The [controller check](../../tools/lib/locker-turn-trace.mjs) reconstructs the actual spotlight from the tracked hand. The cabinet can move its source in front of the door without changing the direction. The Statue was lit and stationary on all 26 rules checks from 570 through 576.25 s. The player had been in its sight. At 576.5 s the rules recorded “saw you get in” and a fourth hide. The flashlight was still on in the first hidden picture at 34591, but no longer held the Statue. It switched off on the next input read at 34592. The guard had half a second in cover before contact.

Between the final two checks the path to the guard went from 1.319 to 0.519 m. At 577 s the Statue caught the guard in H22. The [catch check](../../tools/lib/locker-turn-check.mjs) reconstructed the interpolated origin (20.18, 37.87) m and the reported distance of 1.92 m, not the end position of the patrol. The first captured pose is one movement step into the catch, not a last chance to act.

## Both eyes

MEASURED: for each comparison the game drew the same moment normally, without the Statue and with the Statue restored. The restored RGB had to match the original. The [eye check](../../tools/lib/locker-turn-pixels.mjs) separates pixels where the head would project from pixels that actually change. A rules hold does not tell the player where the head is.

In the 21 samples before contact, removing the Statue changed no pixels in its projected head in either eye. Four samples showed strong changes elsewhere on the figure. All six sampled catch poses registered the head in both eyes, but the last three cropped it. The entry instruction extended past the left eye’s frame at steps 34432 and 34433. The seven sampled views while entering were black. In the table each pair is left / right. The last column is the highest channel value in the central 160 × 40 pixels of each eye, not a measure of the whole room.

| Step | Game s | Strong changes, figure | Head projection | Head changed | Head strong | Centre max |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 34196 | 569.75 | 1,569 / 1,436 | 188 / 187 | 0 / 0 | 0 / 0 | 253 / 253 |
| 34268 | 571 | 2,870 / 2,629 | 250 / 257 | 0 / 0 | 0 / 0 | 254 / 254 |
| 34388 | 573 | 7,991 / 7,470 | 695 / 699 | 0 / 0 | 0 / 0 | 104 / 104 |
| 34591 | 576.5 | 0 / 0 | 2,020 / 2,040 | 0 / 0 | 0 / 0 | 11 / 11 |
| 34592 | 576.5 | 0 / 0 | 2,079 / 2,107 | 0 / 0 | 0 / 0 | 14 / 14 |
| 34607 | 576.75 | 5,212 / 6,796 | 2,977 / 3,023 | 0 / 0 | 0 / 0 | 64 / 64 |

The [earlier doorway test](lead-1066-locker-dash.md#what-blocked-the-head) traced the obstruction at step 34196 to plaster. It does not explain every missing head. In the locker, rays from the two actual eye positions meet the slat, its soft edge or the opaque wall. The first three rows are the witnessed entry. The last two are head turns on the winning run.

| Step | Head turn | Centre ray | Head through slat | Head at soft edge | Head behind wall |
| ---: | ---: | --- | ---: | ---: | ---: |
| 34591 | 0° | open / open | 761 / 770 | 1,225 / 1,235 | 34 / 35 |
| 34592 | 0° | open / open | 665 / 671 | 1,295 / 1,314 | 119 / 122 |
| 34607 | 0° | open / open | 0 / 0 | 781 / 795 | 2,196 / 2,228 |
| 41101 | 40° | open / open | 0 / 0 | 0 / 0 | 217 / 221 |
| 41131 | 80° | wall / wall | 0 / 0 | 0 / 0 | 85 / 87 |

At 40° the centres still looked through the opening, but all 217 / 221 projected head pixels fell behind the wall. At 80° the centres faced the wall, the centre patches were black and all 85 / 87 projected head pixels were blocked. The first two views in the witnessed run are different: some projected head pixels fell inside the opening yet none changed when the Statue was taken out. A clear ray through the slat alone does not prove a clear line through the rest of the scene.

| Steps after contact | Seconds | Catch light | Strong head changes | Head cropped | Whole in both eyes |
| ---: | ---: | --- | ---: | --- | --- |
| 1 | 0.017 | yes | 3,643 / 3,705 | no / no | yes |
| 6 | 0.100 | yes | 2,806 / 2,829 | no / no | yes |
| 18 | 0.300 | no | 2,213 / 2,219 | no / no | yes |
| 36 | 0.600 | no | 34,557 / 35,240 | yes / yes | no |
| 50 | 0.833 | yes | 309,149 / 327,521 | yes / yes | no |
| 72 | 1.200 | yes | 309,149 / 327,521 | yes / yes | no |

The projected head reached the image boundary in the later views. No sampled catch mesh crossed the near plane or enclosed either eye. Those tests are independent. UNKNOWN: what a player could recognise before contact between samples, in motion or on a physical headset. Visibility is not signed off.

## The endings

MEASURED: the replay matched all 1,245 controller packets and 2,880 patrol, event and repair records from the [earlier winning route](lead-1058-vigil.md#one-night-three-endings). Compared with the witnessed entry, the guard finished the recorder repair later, at 602.5 s rather than 565.75 s. The fourth hide at 617.25 s made noise but was not witnessed. The Statue came no closer than 10.364 m in direct distance during the recorded patrol from cover. The entry instruction fit both eyes at 36782, 36812 and 36842. Of the 40 stereo samples compared with the earlier win, 38 matched and 2 differed. Changed samples: step-36782, step-36812. This comparison does not isolate the effect of switching the light off.

The two title reports were checked after the catch and cut to black, or the chain dropping at 719.75 s and dawn:

- Witnessed: “Night 1: The Statue caught you at 4:48 AM, with 3 of 3 faults fixed.”
- Unseen: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

The Statue’s music proximity flag ran from 542 to 576.75 s on the chase. The hunt and sting were requested at 544.25 s, a scream at 577 s and a hit 0.82 s after that. On the winning route, the flag was present from 542 to 563 s and again from 673.75 to 693.25 s. No Statue hunt started in that interval. The chain cue came at 719.75 s. Playback was off. These are game requests, not an audio recording. Horror ElevenLabs 0/0.

## Reproduction record

Follow [the two-night procedure](../../FLOWS.md#keeping-the-flashlight-steady-while-entering-cover). The [recorder](../../tools/lib/locker-turn-live.mjs) starts each visit at the title without loading a patrol, skipping movement or placing the guard by hand. The [picture writer](../../tools/lib/locker-turn-stills.mjs) uses only the original unmasked samples. The separate replay changes the turn point in memory in a pinned historical driver, not in the archived game. The simulation, control and eye records matched before and after the fast-forward.

| Route | Packets | Body steps | Rules updates | Packets without display draw | Stereo samples | Readbacks | RGB comparisons | Altered tests rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Witnessed entry | 1,640 | 34,621 | 2,309 | 1,594 | 29 | 83 | 27 | 40 |
| Unseen entry | 1,245 | 43,186 | 2,880 | 1,162 | 40 | 98 | 29 | 28 |

- MEASURED: 2,885 packets, 77,807 movement steps, 5,189 rules updates. No page errors, failed or blocked requests across 242 requests. 69 sampled views, 181 readbacks and 56 comparisons recounted from lossless RGB. Not continuous video.
- MEASURED: 68 deliberately altered cases rejected, including premature turns, invented inputs, a false hold from cover, a camera inside the catch mesh, a lost opening, wrong patrol positions, wrong night reports and a changed restored image. The visits were not edited.
- MEASURED: 18/18 VR board checks, browser smoke tests and a desktop browser start on the Quest graphics setting. Office with flashlight on, picture SHA-256 a96891bb8322c1424787ab283d287553eb043a5c051d338d8559b83161688de7. The compiled game script was unchanged for this supplementary client.
- MEASURED: Film comparison frame and hash prefixes, 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520. Same forwards, backwards and on a fresh page, matching eleven earlier results. No new film or deployment.
- Game 47845cc430865f956dabb5ab373125a9a4661544, tree 508d16c0d708115a00a6beb2531a13fe862d6d4b. Parent a7b2caaef6d2d357ac29d433841de8391162b521, owner patch SHA-256 6d73e46338ad4ca5fa828eb93bbb9f17c1fb5a50ff458664e5707d9b50fb6145. Isolated checkout record 67cdc6e7a173ef2804826c82b56d8532d86696c5ece9154c816099bce17be40d, accepted game record cdbb3647c35a4ab9f5e87d4a9be0c540ad9628eb75cf1fdfc566946fd60bce82. Manifest 98124cef73b049bd164eccf111bc2d0d50d7402b9796a18d882ce6f229191a60, script 1a3e53482885d7a38c701d361098b0245ba72271ea672f4daf3789eb477ae7f6. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver).
- Replay a8b202b6d4a1d30106692f82bfd62366de512237ae3723ab8cf9c075e499cb4a. Independent RGB 86953bdbbaec38c1a8986e34bfcc9e7e492771a87a97f0a325973fbe13b001bc. Pictures 3eb97c1941e9917a8f904cfbc9e94320fdeccbe0470846173ee1c1741a6277f7. Evidence seal ac46782477c110dd6844a84849c9bed9bf4c5e4a005bffbad5442c6eea3903f6.
- Timed starts through status: 51. Browser jobs: 450xrLockerTake 538 s, 450xrLockerWin 544 s, 450film 108 s, 450smoke 194 s, 450webClient 72 s. Lowest sampled free 2,113,788 KiB. Nonzero receipts: 450tapes (1), 450archiveQA (1), 450inspectTake (1), 450takeLight (1), 450fullAudit (1). The old win had no loose observation file. Reconstructing it from its intact visit also exposed a storage-only reuse index in the two old pull records. Removing that index in memory reproduced the original observer hashes. The initial inspection expected a light source inside the cabinet and immediate darkness on the first hidden frame. It also required exact equality for the returning handle. The checks now use the cabinet clearance, the next input read for light-off and the same one-picometre tolerance for both hinge directions. The first paired replay compared movement steps directly to display steps. The scaffold changes state at 7846 and 7921. The input packets end at 7847 and 7922. Both runs now check the exact rule step and the first display boundary separately at all 14 transitions. No visit was edited or recorded again.

| Item | Witnessed SHA-256 | Unseen SHA-256 |
| --- | --- | --- |
| Visit | f0812ed3770aee4b5e01a11a0d0bb630352489e35c22f010911ebe50185a1587 | 084d2c6d37be09809e4c0c082fa8b9e92519effc431ef35ef7cfccbba23da386 |
| Observer | 55c4947fcdc7ef0992b023d19ec6e17b62f4a49c415957474ca6a703908fe775 | 0a0cef94dfcfc514a999c52f403798ded4de8369762356764cd72dfaff87286e |
| Controller comparison | d67952a42e271a00a5c1e2bbfa88d7483c60a317b2f2f001c417c4a42b1585a6 | 2e5085f6df68a0a4cb3c614be8e3ac2ee8758148487b678c2122988120946c3e |
| Earlier visit | 3fd5ffaf75dfddefd459748a35f419441f9cb67f425c9d31bb04348644295dea | 5b5c20ecd8e66a38daa6c267ad15808553f50cf7f49f63edf1c776f64f973359 |
| Patrol, events and repairs compared | 9f513d1f7360f4fcbcc1ee4c505ab4ec6738d413f1a26416423280077b1bdebf | 943829f6013cf062be731390cc474a59d9a5e18437808180dfa8344eede3b625 |
| Movement replay | 33c476fff386580509975867a3cfb746fa77007285a02515a3db2ba98a9aeffa | 2908912f993c8d1a6b04307c73733cd0ded67462c02ec2a43f0f49bb9e87e759 |
| Rules replay | ba380cac8945c2b1cb6c3bad46bec4a3d9255c53ae26f579c05974bffd6c97d2 | e0295cc46dab4b14602cf234903f7a6f1ff7ff97be7f84fc78cae8f01208a354 |
| Patrols | f870b1d689bb6689f64d62ab582eac30b143c61b6e42944f269305e96d159ea2 | f0d29b06e0dc95d8e81a7a9632d83cd74735e3720a10a0dc797dbceb94a70703 |
| Browser callbacks | 50602bc722d22fa25832180a1d173281c5ec6f8c456d8ad75cc165c9e47cf0b8 | 84f87266e4d6cdc61041c7dba0111bcf715060f10f7e9fc43d355b56574eff17 |
| Music check | add058c1222dbf2ebba8976aad56412d359d438f78d3ec2d8c88ddd8adaf5aac | 7e8b8280d4f698957b94775501a1ef19c54213bdcdd86615bf3d89b0aa020928 |
| Eye measures | c623417edcd4413898e4ddf0c08e85dbf0e3e6571721a2eea3780d5aed46c2ea | a21c809304bd9cc9f3c83660396e5adfa59887f93df7f598cde5ec6a02fe344e |
| RGB count | 215ffa956dc7f2d935fc0963a55a84e5768664d57379e02da98913729bbea4c3 | 18adfcaf4fc8c8b0dc53cd4eb5d62750f70c0056d4d796e6c7bc97205991beba |

## Next playable step

R593: Check the turn, first view and exit at all 23 hiding places, not just these four. Use both hand settings, an interrupted grip, deliberate exits and shut places. Include controls with the automatic turn off and deliberate steering during entry. Keep placement tests separate from stick routes. For failed views, distinguish a real obstruction, a clipped prompt and insufficient contrast in a clear opening. Fix the first reproducible gameplay failure with its owner before more paired night recordings. Results outside the tested routes are UNKNOWN. Use the [existing hand checks](../../tools/xrhands.mjs), [controller return cases](../../tools/xrback.mjs), [exit timing](../../tools/hideexit.mjs) and [approach checks](../../tools/lib/hide-approach-check.mjs). They cover parts of this already, but placing a body at a handle is not a full walk and neither is evidence for the new first view. Keep the current occlusion and clipped instruction findings open.
