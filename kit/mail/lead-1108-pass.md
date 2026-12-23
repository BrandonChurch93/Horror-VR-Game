# Where the Listener goes when the guard misses the flap

Dec 23, 4:57:21 PM MT. Lead 1108, job 490. MEASURED: The Listener crossed the guard’s centre line in 55 of 121 steps outside the tent. A detour removed those crossings but put its legs through the gauntlet on 16 steps. Rejected. Kept the installed [halberd game](lead-1107-rack.md) at 3d66138f95b3646e369e3e799d1b26885cccee81. No change to movement, hearing, balance, the camera, the room, the film or the private playable version.

## Where to look

MEASURED: on seed 27 the guard runs past the rack and stops outside the campaign tent. The left glove draws the flap 199 mm and lets go. The guard has not entered. In picture [1272](../../deliver/Horror%20VR%20Game%20-%201272%20-%20Looking%20ahead%20down%20and%20back%20at%20the%20same%20step%20outside%20the%20tent%20in%20emulated%20VR%20-%201280x2100.jpg) each row is body step 3061. The stick and hand inputs, guard position, eye height, flashlight, rule events and the Listener's world pose match. Only the headset orientation changes in the inputs. Turning was a recorded headset input, not an automatic camera move. Rows are actual game brightness.

| Installed game, 15 samples during the pass | Both eyes changed without the Listener | Neither eye changed | Head rays in both eyes | Only one eye changed | Changed pixels at 3061, left / right |
| --- | ---: | ---: | ---: | ---: | ---: |
| Ahead | 0 | 15 | 0 | 0 | 0 / 0 |
| Down | 15 | 0 | 11 | 0 | 87,023 / 84,499 |
| Back down the aisle | 15 | 0 | 11 | 0 | 81,995 / 83,614 |

MEASURED: each test captured the ordinary picture, removed only the Listener and checked that putting it back restored the original pixels. The table counts a change of any size. A ray hitting the projected head tests framing, not whether another object hides it. Looking straight ahead, the entire model fell below both views in 14 of 15 samples. At step 3046 ten triangles entered each view but changed no pixels. The reason for that one zero is UNKNOWN. UNKNOWN: how readily a player recognises this stand-in in motion. Facing away from it and intersecting its body are different problems.

MEASURED: the game and trial each replayed eight paths from the title, plus the two different looks. For those eight, 32,251 body steps and 2,155 rules callbacks per version. The 40 cm run knocks down the rack at 41 s and starts the hunt. The 50 cm run misses. Only one held sample changes between the 199 mm and 201 mm pulls. The deeper pull hides the guard. The backward input differs on just six body steps, 3001–3006. Outside, that moves the guard 20 cm. Only the clang, short pull and backward step together led to a catch at 50.25 s. The other seven reached 69.5 s, not dawn. No outcomes were forced.

## The detour

MEASURED: looking down 65° at the tent, the Listener changed both images in 15 of 15 samples in the game but only 3 of 15 in A. The model fell entirely below the view in the other 12. Head rays in both eyes dropped from 11 samples to 1. Looking back toward the aisle gave a different result: 15 of 15 image changes in both versions and 11 versus 14 samples with head rays. Judging only from the turned view would miss the loss.

MEASURED: the first offline comparison stopped at the catch. The trial shifts the lunge origin, moving the Listener's head 44.23 cm horizontally on step 3016. The player's position, aim angles, rule outcome and catch time match. So do the two eye hashes at all eight saved moments on that path, including contact. The next logged pose at 3028 and later logged poses match. UNKNOWN: intervening frames. The separate diagnostic requires the exact mismatched positions and does not remove the ordinary failure.

MEASURED: the installed Listener passed through the line from the guard's feet to eye height on 55 of 121 consecutive steps, 2970–3090. The proposed detour (A) removed all 55 crossings. The wider check used a square extending from the guard's feet to eye height, not just that line. At the browser's recorded position it went from 180 contacts to none over steps 2710–3440. But the legs now went through the steel gauntlet on the floor. That is a new defect. Reject A.

| Root interpolation | Poses per version | Guard square, game / A | Gauntlet, game / A | Intersecting triangle pairs in A |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 731 | 180 / 0 | 0 / 16 | 1,850 |
| 0.5 | 731 | 180 / 0 | 0 / 17 | 1,878 |
| 1 | 731 | 180 / 0 | 0 / 16 | 1,951 |

MEASURED: [the room test](../../tools/lib/pass-room.mjs) uses the posed stand-in's 448 triangles, 8,226 non-floor hall triangles, 564 in the fallen rack and 1,624 in the gauntlet. At fraction 0, the new gauntlet contacts occur at 3039–3043, 3055, 3383–3384 and 3408–3415. The common wood contact at 2711 precedes the first offset. The low point of the stand-in still dips 78.14 mm below floor level. The half and end fractions are numerical reconstructions, not two more picture sequences. Samples are not a continuous-clearance proof.

MEASURED: the [interval check](../../tools/lib/pass-interval.mjs) confirmed both live roots at 271 sampled poses. Maximum offset 1.09912 m. The sparse software control found 8 of the 16 new contact steps. The denser T4 log supplies all 731 roots per version. The negative test requires the ordinary room gate to reject the trial, and separately requires the gauntlet fault to recur. A successful diagnostic is not approval to merge.

MEASURED: all six smaller B settings in the owner's measurements still intersect the guard. B4 leaves eight guard contacts and six gauntlet contacts. For C, 14 retained rows reduce to 12 distinct settings. At all three sampled fractions over the same 731 steps none moved the figure. The first C output was overwritten. Its contents are UNKNOWN. Do not open a fourth variation of this offset or hide the problem by moving a prop or turning the player.

## Cloud check

MEASURED: one managed T4. App ap-04FP5bsZfP3anGwELdGaRd, call fc-01MAJMMCCDZ5S697WP39KGQB87, volume horror-vr-pass-490, receipt /8fb738ea5fd38402982d7fc6139b54b7a8dbdc3d/receipt.json. Host Tesla T4. Browser 140.0.7339.16. Renderer ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The local launcher timed out on final log streaming after returning the ID. Retrieved the original call. The hardware readback passed and the step 2442 stereo probe matched the full run before considering the pairs. All 21 visits reported zero lost contexts or graphics errors. Stop confirmed.

MEASURED: 57 of 292 catalog entries returned and checked locally. Across the ten pairs, 86 matched stereo moments: 30 changed in at least one eye and 56 stayed identical. In the aisle view both versions affected both eyes at 15 of 15 selected moments. Projected head rays reached both eyes in 11 and 14 of 15, respectively. Software and hardware used the same controls and events for that view. On 4,177 of 4,177 steps the browsers differed in 8,282 derived rotation values. Largest absolute difference 3.5527e-15. No claim of equivalent pixels across renderers, real Quest comfort or headset frame rate.

MEASURED: installed package 42a6bdefa1c013350dcd1375a74e1acba20d83bf8d6a1ab96e2384450d7c25d7. Isolated owner fb57336a2769b18411c59a89fd53897593cb46c2, local test 8fb738ea5fd38402982d7fc6139b54b7a8dbdc3d, tree f3f8021ef5db39787fb2939977862a85e549ce81, package 81056118be24558a2c6ae50bb960b258f6f67b74ec33904f20cfecec21fec533. Only two isolated application paths differed and all 133 static files matched. The negative comparison stays local. No app, simulator, asset or film change in these records.

| Check | SHA-256 |
| --- | --- |
| Stage | d4785413e198325c64ae0e765b95c47e37f03bde68aee12f63f4f7faee2e7956 |
| Test programs | ef67e7ea1f974d3f5529eaec9dfea527b2d1689bdc129631c1b2439eb591ba76 |
| Receipt | d9d26db4d71ed96708c25c3ee6f5dc8dfb93819a86ba3dde965fc19d4058cebd |
| Matched replays | 1b60bc9797866574e65225e5b55341c57e64102fabc2099cbf5eea01c7687516 |
| Controller contrasts | 685e5757b0d4f83df932df9d5219501fb0849d6a196d0231cfcb47ef0c2ba9a0 |
| Software pair | 3abbed0125887680be1dfd33bf497d330a570b1e602a0cbed3c3dc0dd4d74857 |
| Sparse negative test | e2f6e396aa385530e3c2dcb1f2cd0766c52d642baf4d81f962ddefffa5976720 |
| Dense negative test | ea26bed6feca16dbd74d2c4f7b0d0d9c985dd7eaaef667723e8503d2fbd8edc6 |
| Three fractions | f719ca9d7d0c76f501c28657fe08275efe13f6df49b7e79429b0707c68ec8dfb |
| C refusal check | fc85a67f85f005c71a5de90cd73a819d25b5e3d62b3895e118a1dc3a8cdcba33 |

## Pictures

MEASURED: normal frames from both emulated eyes on a T4, full 640 × 640 per eye. No exposure or camera edits. Three rows per JPG. Read each in full and verified the shared images against the decoded masters. [Replay instructions](../../FLOWS.md#replay-the-listener-outside-the-campaign-tent).

- [1272](../../deliver/Horror%20VR%20Game%20-%201272%20-%20Looking%20ahead%20down%20and%20back%20at%20the%20same%20step%20outside%20the%20tent%20in%20emulated%20VR%20-%201280x2100.jpg): same pose, looking ahead, down and back.
- [1273](../../deliver/Horror%20VR%20Game%20-%201273%20-%20Listener%20stand-in%20searching%20and%20returning%20to%20patrol%20outside%20the%20tent%20in%20emulated%20VR%20-%201280x2100.jpg): the current game, steps 2775, 3000 and 3375.
- [1274](../../deliver/Horror%20VR%20Game%20-%201274%20-%20Rejected%20Listener%20detour%20on%20the%20same%20three%20steps%20in%20emulated%20VR%20-%201280x2100.jpg): rejected trial A at the same steps. The contact steps are listed separately, not claimed for these stills.

The [earlier Preview 06](lead-991-night.md#preview-06) is a silent desktop night, not this encounter. Flashes at 13–14.5 s. No new film render, audio generation or paid call.

## The rack

MEASURED: The five R644 files are separate in out/work/fall490. The patch applies to the installed source in isolation and reproduces blob 683d90c2264c887832c7d76afb2ed2df5386dd46. No in-game fall test yet. The proposed duration in the patch is 0.7 s. The shield's timing remains the default in the patch. STATED by the night owner: the turning edge slides 16 cm. The supplied numerical script uses formulae, not the running page, and filters the room near the fall. It is not enough to establish clearance, especially at the far end. No R644 application change is in these records.

R644: test the N15 halberd rack falling instead of snapping flat. Stay on the installed R642 game. Start with the existing night owner's isolated work. Check the full sweep against floor, room, guard, gloves and flashlight on the recorded 40 cm approach, then the 50 cm miss, reset and second impact. Preserve the two resting poses, yaw, N17 shield, sticks, hand controls, one clang, search, successful hide and 50.25 s catch. Verify both eyes on one managed T4 before any merge. R643 stays open without a fourth detour. Keep R506 separate for the light, rail warning and threat in the repair view.
