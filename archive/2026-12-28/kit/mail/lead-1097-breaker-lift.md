# Keep the breaker lever in view

Dec 23, 8:40:25 AM MT · Lead 1097 · Job 479 · R628 · Status 389

MEASURED in Quest 3 emulation: just before power returned in the Plant room, the countdown ran across the guard’s glove and the raised lever. The instruction now sits above the lift and stays in view as the guard looks down. Letting go halfway still leaves the breaker broken. There is a separate problem with the camera buttons on the raised tablet.

## What the player sees

- [1228, last count with the left hand](../../deliver/Horror%20VR%20Game%20-%201228%20-%20Left%20glove%20at%20the%20last%20breaker%20countdown%20before%20and%20after%20in%20emulated%20VR%20-%201280x1400.jpg). The same two eyes at the same instant, before and after. The glove, lever, red warning and dark room stay put. The words move.
- [1229, watching the lever rise](../../deliver/Horror%20VR%20Game%20-%201229%20-%20Following%20the%20breaker%20lever%20from%20grip%20to%20full%20lift%20in%20emulated%20VR%20-%201280x2100.jpg). The guard looks down at the grip, follows it halfway and looks up with it. The top and bottom lines fit even on the first steep look.
- [1230, right hand and green signal](../../deliver/Horror%20VR%20Game%20-%201230%20-%20Right%20glove%20lifting%20the%20breaker%20and%20the%20green%20signal%20in%20emulated%20VR%20-%201280x1400.jpg). With the flashlight in the other hand, the last red count gives way to a green signal on the next recorded step. The unlit cabinet becomes hard to see.
- [1231, two outcomes](../../deliver/Horror%20VR%20Game%20-%201231%20-%20Letting%20go%20halfway%20and%20checking%20the%20tablet%20after%20both%20attempts%20in%20emulated%20VR%20-%201280x2100.jpg). The first two rows show what happens after letting go. The countdown crosses the camera numbers and both faults remain. The last row shows a different attempt, after the full lift, with just the Armour hall motion sensor left.

## Which pixels changed

MEASURED: seed 425, following the [quiet route from the trolley](lead-1095-five-seconds.md#what-changed-the-outcome). The guard pushes out 180 mm, approaches on the sticks, then takes the lever at body step 22068. At step 22275 the player sees 0.3 s remaining on a full lift. Each cell gives the number of pixels shared by the instruction and the object in the left and right eye, in that order. Each eye is 640 × 640. A zero does not mean the object itself is absent.

| View at 22275 | Old glove | Old lever | New glove | New lever |
| --- | ---: | ---: | ---: | ---: |
| Left grip, level | 1,395 / 1,479 | 158 / 193 | 0 / 0 | 0 / 0 |
| Right grip, level | 1,571 / 1,345 | 200 / 230 | 0 / 0 | 0 / 0 |
| Left grip, following the lever | 1,250 / 1,326 | 139 / 165 | 0 / 0 | 0 / 0 |
| Left hand, released halfway | 981 / 924 | 0 / 0 | 0 / 0 | 0 / 0 |

MEASURED: for each recording, at steps 22037, 22068, 22172 and 22275, compare the actual view with the same view drawn without the instruction. Against that bare picture, remove the hand, lever and each creature separately. Count any RGB difference, then check the restored picture and both graphics reads. The two packages agree on the bare image, subject removals, hand transforms and text surface at every tested pose. The new lettering touches neither object in any of those samples. No creature contributed pixels to these views. Whether an approaching enemy is easy to recognize behind this instruction is UNKNOWN.

MEASURED independently from the original images and three differences for each level left-hand sample at 22275: 3,935 / 4,171 glove pixels and 3,831 / 3,709 lever pixels in both versions. The mask images, not the compressed presentation JPGs, yielded the overlap counts. The mirrored right hand was checked by its controller, position and transform sign, not inferred from the mesh name.

## Why the height follows the view

MEASURED: at a level gaze with the eye 1.62 m above the floor, the centre of the instruction moves from 1.24 to 1.82 m. A fixed position 0.20 m above the eye would put the letters outside both views at 55.37° and 46.99° down. This rejected first placement is a projection test, not a third playable build. The accepted placement limits the top using [head pitch and the left eye projection](../../src/xr/index.js). Only [J1](../../src/xr/numbers.js) uses this [height rule](../../src/xr/words.js).

MEASURED: on the moving look, the centre was 1.288 m at the grip, 1.466 m halfway up and 1.820 m at the last count. The smallest inset of the actual text outline in the four checked poses was 14.994 pixels. There was no forced head turn, change to the lever movement, grip target, lighting or chase. Real optics, unequal lens angles, head roll, other poses and comfort remain UNKNOWN.

## When the guard lets go

MEASURED: the left, right and moving-look lifts each earned 12 quarter-second counts. At the last red observation the game showed 2.75 s of work at 371 s. The next observation, step 22276 at 371.25 s, showed 3 s complete, green and no instruction. On the other attempt the grip opened after step 22182. It earned only six counts, kept 1.5 s and never reported a fix. At step 22567, 376 s, the live Lobby camera showed the motion sensor alone after success and both the motion sensor and breaker after release.

MEASURED: in the two early-release versions at that tablet step, the page data, head pose, camera and repair text match. The old words crossed the lower camera picture. Moving the instruction clears that picture but puts its second line across the numbered buttons. Keep [R506](lead-1027-reversal.md) open. The comparison localizes changes; it does not count unreadable numerals or prove a button press failed.

| Screen region, inclusive rows | Left eye changes | Right eye changes | Position responsible |
| --- | ---: | ---: | --- |
| Picture, 310–430 | 3,271 | 2,692 | Old |
| Camera numbers, 277–290 | 826 | 779 | New |
| Jobs, 450–478 | 0 | 0 | Neither |

MEASURED: the first two strips use columns 185–415 in the left image and 118–355 in the right. The job strip uses the full width. Every changed pixel was in exactly one of the two prompt regions. These were live camera frames, not a test redraw with the feed frozen.

## Outcomes on the same night

MEASURED on the [earlier trolley game](lead-1096-trolley-grip.md) and the new version, using the same controller sequences. Both losing branches retain the original 180 mm push in the control tape. The early tablet branch ends before the guard can escape.

| Choice | Observations | Rule callbacks | Stereo samples | Result in both versions |
| --- | ---: | ---: | ---: | --- |
| Raise the tablet early | 421 | 1,260 | 40 | Lamplighter catch at 314.75 s |
| Sprint immediately after the later check | 461 | 1,351 | 51 | Listener catch at 337.5 s |
| Wait five more seconds, then run | 1,038 | 2,880 | 40 | All three repairs, dawn at 719.75 s and return to title |

MEASURED: rules, sounds requested, contacts, outcomes and the winning report did not change. Only the winning night had any moved prompts: 54 placements at the breaker. The only changed sampled stereo view was step 20947, with 8,812 and 8,825 different pixels, all within the two prompt positions. This longer recording reaches the breaker earlier than the separate sneaking test: power at 352.75 s, motion sensor at 424.5 s and recorder at 541.5 s. It is one title-to-title recording, not a cut between the two routes.

## Verification

MEASURED: each short attempt has 551 observations, 1,507 rule callbacks, 41 stereo samples including omissions and 134 frame reads per version. Verify the title origin separately. The last ten observations of the long win follow dawn and hold the presentation poses; they are not unused movement inputs. The [replay instructions](../../FLOWS.md#replay-the-breaker-lift) cover the four short pairs, three longer controls, paths to the original images, and the check for the open tablet issue.

| Take | Original visit SHA-256 | New visit SHA-256 | Paired report SHA-256 |
| --- | --- | --- | --- |
| left | 691ef32c9e6e521167fa99ebc0f42c1b5176965120eb2be20dcab797fa9207b2 | de3ef782760f2851047a3d7421e75d48b0fd93b3d9355c69db3b45a1f032a95b | c016db1c608020c1dbf383bdc7d5f0566ae98c2ae86b47de4b4ee18638aeb308 |
| right | bbe8c0581f079ebacbc1d19fe856572dafbddfae736d674b20c57e7c8cfb9951 | ca1ddbad27e72c1c1ac458419269145320501c2d8b6aa6d1d29dc649d2da0f71 | 3f4a7e44ec9315e3096ebee5573a67056bfee0808120e47eb75ac9c3a059337e |
| look | 532c518a3da0cff6c30e5abe758c198add23b8bec01350315d6a933f9f7e6ea6 | a840c7914893e16d90effbdca2d681ccbb17364a87953fdcff8b2d1b38e6308d | 20d5b220d79cde80253851e1f160fb1cdcb744ed9726a51df171575d519a3b4e |
| release | 4de76118192c9c564b1e272ff0c9754108c8e1e6933400d4192fe0515326b494 | a409a73ce6d2f6430b3e86931d9641d84adec4b1aa0314e9fee53f66bd94c7ee | 19081123bc71200ff44a73b77e4364077eaf812918f6a307e89e5c10a95cb63b |

MEASURED: VR owner 448f04fed9af8761097c9e93ff42097820607793, merge 3918aee7dc9cb39328d5489d968b36ca372fb53b, tree 8cd5e373898187c50bdea37ee5b9762ea5a09fd4, on records eaf90f89060d2bc34894972a286416e8cb9542a9. The isolated and installed builds matched: 132 files, manifest 92b414100ba29212cd32129de9b8d99a30cba52e3b6d8c5691938a2533f693f1, script 70e538457f778bb95bc53701da00275392f320ab3c9541911c00d697b0e856d0. Of the previous package, 130 files other than HTML and bundled script are unchanged. Verified 23 approved inputs, 18 VR boards, 339 hand checks, five Film test frames in forward and reverse order and on fresh pages, keyboard play, autopilot, capture, faults and the compiled office client. At 1,500 simulator nights per style, win rates held at 4.7%, 54.7% and 71.2%. All 600 comparisons with the frozen simulator matched under the same distance table. No headset, live-site, sound quality or trailer claim.

## Next playable step

MEASURED: in the [earlier approach](lead-998-tent.md#what-changed-at-the-panel) the prompt offered the gauntlet, but the guard walked past. The [existing N16 tracking test](lead-1051-carry.md#the-old-position-check) is a different test. On this game, the seed 32 controller replay fixed the motion sensor at 618.75 s. Leaving immediately led to a Statue catch at 626 s. Waiting 30 s led to hiding at 658 s and dawn at 719.75 s. These are no-pickup controls, not evidence that a throw helps.

MEASURED: the [new input test](../../tools/lib/gauntlet-xr-inputs.mjs) compares five sets of controller inputs at each of four departure times. At delays of 0, 10 and 20 seconds the Statue caught the guard at 626, 633.75 and 645 s respectively. No landing was reported before any of those catches. The [issued inputs](../../FLOWS.md#gauntlet-controls-for-the-next-recording) distinguish them: on the immediate run the grip opened 23 body steps before contact in both release tests. At 10 and 20 s the guard was caught before even attempting the grab. At 30 seconds the original approach, moving an open hand, dropping, swinging and keeping the grip closed all reached the tent at 658 s and dawn at 719.75 s.

MEASURED: in that last group, the game reported exactly one N16 landing after the drop, at 656.25 s near (11.58, 28.27) m, and one after the swing, at 656.5 s near (11.74, 24.35) m. Within each delay, every recorded creature node, mode, sight flag and player-hearing timestamp stayed identical. This does not show that the Listener heard nothing: a thrown object is not a player footstep. The internal noise target, the visible gauntlet and the glove on the tent flap are still UNKNOWN. The held-grip route uses the trigger for the flap; the action alone is not evidence of an object held through entry.

STATED by the hand-play helper on an older checkout, not this package: a button change alone did not show a pickup and holding the grip before the flap could miss entry. On this game the test reaches across the table instead of only pushing a button. Use these inputs for the next recorded test; compare the first collision, throw versus drop and a real view from cover.

R629: record the gauntlet and the run for the campaign tent in the Armour hall in both emulated eyes. Use the seed 32 title-start schedules in tools/lib/gauntlet-xr-inputs.mjs after the motion sensor repair. The input pilot already compares immediate and delayed exits. At the 30 s delay check what the left glove actually takes at N16, then compare carrying, dropping and throwing before using the flap at H12. Show the held object, landing, empty glove and actual creature response, if any. If a wrong object, false grab, lost throw or blocked route is real, give the smallest fix to its owner with the same tests. The pilot did not show a throw buying an escape. No teleport, forced turn, changes to creature timing, relighting or new sound.
