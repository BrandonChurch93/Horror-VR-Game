# R648: keeping the empty-rail prompt in view on a turn

Dec 23, 8:39:43 PM MT. Job 495, lead 1113. MEASURED in emulated VR: The ordinary empty-rail prompt now fits both eyes on all 78 sampled inputs, up from 70. Both directions pass with or without a visit to Camera 1. The view still turns freely. The rail still refuses entry, and the separate warning still expires on the same step.

## Decision

Installed VR 553 at 82c96802666ec059e19caafeb5dc7e7aeef6cf25 on top of 3c30374a1280969f41ac47c43fe89bc944ae5c6f. The previous playable revision was c7c96c94ca1783d2f42baba0d0c10afd3ac7ef72. The only game files changed were [the XR view](../../src/xr/index.js) and [placement settings](../../src/xr/numbers.js). The [earlier tablet change](lead-1112-rail.md) stays in place. The [rejected Storage trial](lead-1111-ink.md) is not in this game.

The ordinary prompt belongs to the rail in front of the player. When the player turns, the prompt stays at its old heading until the angle crosses a limit. With a 30-degree gap the end of the line could fall off one side. While the empty rail is in focus, its ordinary prompt now takes a new heading after more than 22 degrees instead of more than 35. It stays at that heading through small movements. The player's view is never turned to match the words.

The new setting is keyed by “H21 shut”. It requires a free player with an empty hand, the panel closed, the rail blocked and its own prompt on screen. The open rail, other blocked spots, prompts for other objects and timed messages keep their previous thresholds. The plane is still 0.90 by 0.225 m, 1.2 m out and 0.38 m below the eyes. No change to text, size, lens, speed, controls, map or night rules.

## Pictures

- [1288: the right edge](../../deliver/Horror%20VR%20Game%20-%201288%20-%20Right%20edge%20of%20the%20cloakroom%20prompt%20before%20and%20after%20the%20turn%20fix%20in%20emulated%20VR%20-%201280x1400.jpg). Before and after on the same turn at 579. In the software replay, part of “empty” ran off the right. The full line now fits in both eyes.
- [1289: the left edge](../../deliver/Horror%20VR%20Game%20-%201289%20-%20Left%20edge%20of%20the%20cloakroom%20prompt%20without%20a%20tablet%20visit%20in%20emulated%20VR%20-%201280x1400.jpg). The mirrored turn without raising the tablet. The beginning of “Cloakroom” was cut off on the left and now stays in view.
- [1290: trying a second time](../../deliver/Horror%20VR%20Game%20-%201290%20-%20Second%20attempt%20to%20hide%20at%20the%20rail%20and%20the%20same%20turn%20on%20the%20cloud%20GPU%20in%20emulated%20VR%20-%201280x2100.jpg). Managed T4, 572 and the two builds at 579. This renderer puts “empty” on the second line. The old placement clipped the outline, not the bright centres of the letters. The new placement keeps both lines clear of the edge.
- [1291: the last step of the warning](../../deliver/Horror%20VR%20Game%20-%201291%20-%20Camera%201%20as%20the%20tablet%20drops%20and%20the%20last%20warning%20after%20a%20second%20press%20in%20emulated%20VR%20-%201280x2100.jpg). Managed T4. At 535 the tablet has started down and Camera 1 and all nine buttons are visible. Then the last timed warning at 721 and the same view at 722, after it expires. The first selection used 543, when only a sliver of the tablet was left.

MEASURED: all four JPGs and all ten rows inspected at full size. Each row shows both complete 320 × 320 eyes at twice their size, normal exposure. No crop or added light. The [still maker](../../tools/lib/rail-focus-stills.mjs) places captions outside the image. The two software comparisons and two T4 sheets are separate. The earlier silent Preview 06 is not a recording of this test. Picture record aec4886d01fc1f16325ec3504251a83de4d2941d3237c803689a40b7f328a173.

## Turning both ways

MEASURED: the [four matched routes](../../FLOWS.md#turn-toward-either-edge-at-the-blocked-cloakroom-rail) begin at the title on seed 666. Each game gets the same 59 input packets through step 722 and makes 49 rules callbacks. The test mirrors head yaw, not the hands. Omitting the tablet changes only two button presses. The table counts input samples with the ordinary prompt and its entire board inside both eyes. It does not count the timed message.

| Edge tested | Camera 1 | Before | Now | Placement changed at |
| --- | --- | ---: | ---: | --- |
| Right | Raised then lowered | 8/9 | 9/9 | 579 |
| Left | Raised then lowered | 8/9 | 9/9 | 579 |
| Right | Not raised | 27/30 | 30/30 | 500, 503, 506, 509, 579 |
| Left | Not raised | 27/30 | 30/30 | 500, 503, 506, 509, 579 |

MEASURED: at 572 in the right-edge replay the viewer faced −90° and the prompt faced −78°. At 579 the viewer had turned 42° to −48°. The old prompt was now 30° away. Its right edges were at x = 360.67 and 348.29 in pictures 320 pixels wide. The mirrored left edges were −28.29 and −40.67. The new prompt also faces −48° on the right-edge replay. Its bounds in the two eyes are x = 104.2–224.2 and 95.8–215.8. Only the board moves, not the player's head or body.

MEASURED: the [placement check](../../tools/lib/rail-focus-fit.mjs) exercised 2,208 combinations across 23 hiding places. One changed its turn limit. In 64 turn checks, including the transition across 180 degrees, the board stayed still below the limit and held the new heading after the move. In one-degree steps it reset once at 23 degrees on either side, not on every step.

## Letters and hands

MEASURED on the T4: of 46 photographed ordinary-prompt poses per build, 38 previously fit both eyes and all 46 do now. Across the 92 individual eye views, 80 boards used to fit. All 92 now fit, with a minimum margin of 53.18285 display pixels. The [pixel check](../../tools/lib/rail-focus-evidence.mjs) separately projects each nontransparent sample of the actual lettering, including its dark outline, and counts bright fill inside that set. Across the old poses 522 such samples were outside the view, including 0 bright fill samples. Neither count is a number of display pixels. Both are zero now. A separate calculation matched all 184 eye projections.

At every sampled pose the moving frame came first. A series of held redraws then removed the words, both hand models or all three creature rigs as needed for comparison. Of 568 paired draws, 532 matched and 36 differed. All 212 unlettered controls matched. The changed live images differed at 43,740 pixel positions, all in the old or new lettering. The new regular line stayed below the centre and did not cross the 23,470 sampled hand-model pixels. At these poses the tablet was out of view. The creature comparison found 0 contributed pixels here. All three actors were dormant. This is not a visibility test of a pursuing creature.

## Two refusals

MEASURED: the first left trigger at 441 fails. Camera 1 can still be raised at 443. Its model lowers from 535 through 550 and is gone at 551. The player still cannot hide. When the rail comes back into focus at 563 the prompt replaces the warning. The second trigger at 572 extends the deadline from 591 to 722. The ordinary prompt is still present at 579. After the player turns farther the timed warning appears again. It remains through 721, then disappears. In the separate single-press control the original deadline stays at 591.

MEASURED: on the two routes without a tablet visit, the timed warning's blank margin extended 3.05841 pixels outside one eye at 518 and the other at 557. Across those 4 eye views, 0 nontransparent samples and 0 bright fill samples fell outside. No lettering was lost. Both games gave the same pictures and measurements for this warning. It is separate from the 78/78 count. On the tablet routes, the warning stayed clear of Camera 1, the repair strip and all nine buttons during the sampled descent.

## What remains open

MEASURED: all 1,024 draws from the 13 earlier programs match the previous T4 run. The earlier no-tablet control also records new board headings at four unsampled instants, 500, 503, 506 and 509. Those are photographed in the new paired visits. The Listener still catches the guard in Storage at step 7291 with 5.5 of the required 6 seconds credited. The pipe is not fixed. R506 remains open for the clipped Storage wording and obstruction around the valve and tablet. Do not revive VR 551.

UNKNOWN: physical Quest fit, comfort, reading time and the visibility of a moving threat during the rail turn. The [signed-out playtest](lead-1035-window.md#quest-playtest) remains a separate gate. No new site, art score, quality round, film approval or final render.

## Cloud check

MEASURED: one managed T4, app ap-v3fvylQO79ymhaKeOMJf1P, call fc-01MAK19FS1YRDEPE472B7NXJYM, volume horror-vr-focus-495. Receipt /82c96802666ec059e19caafeb5dc7e7aeef6cf25/receipt.json, SHA-256 8da8c07036bc92c802c4576d1b71a58bfc700bbad2c28e5a4f1006310a3b0b40. The receipt lists each visit under /82c96802666ec059e19caafeb5dc7e7aeef6cf25/. Checked ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA) inside Chromium 140.0.7339.16 and read back both eyes of the step 440 probe before proceeding. Verified 1233 returned entries by size and digest. Stopped the original app. No resubmission or personal-machine render.

MEASURED: 21 visits, 3,907 input packets, 82,132 simulation steps, 5,486 rules callbacks, 277 camera updates and 370 stereo poses. These counts span both games and include the probe. 2,160 live and diagnostic draws. Zero recorded drift. All 59 altered copies were rejected, including changes to inputs, focus, grip, text, tablet, timer, hiding, and who made the catch. Passed 339 hand checks, 18 XR board checks, five deterministic film frames forward, reversed and on fresh pages, desktop smoke and compiled startup in Security. These are build checks, not hardware performance figures.

Game tree f0cd577b4c8fdbb965e7b3818e6b062be76a0c1e, owner 868766b139083ae93c306804f0c6f7c4dd1b5601, diff 5870969a2d0b7be7c405e9c912d077e7229cdca8368b56cb642466b2e2442824, bundle 76ffe9d90310be459754ae5ea775975a908f925f6536346cf62cbd1d83803744, package b36bb6d6eca7c945205cadff90915903fe0d8069ccf34c9d28c45524777b3fb9. Stage 1f678b2be3adad1eedcddca439770354b9e451e5af633deb322d2cc971547c47, programs f542b53842e4a5701c5d51880def43e34d459cd82351275688ffa8e87805e652. Old cloud receipt 95da19eda4aa2aafe71a799bd551c7076dee8be29cd7845941ac08821bb8f485. Software 9a8787ec8f948e13fcbc4900a8daf46edbfe0963485045a2ee921fa3788f4011. Comparison 0feba11f05e1817df027e60d54e2ce1ad40d6b7732b9e2932f4429614d0d7cbe, table f31403e9797ada874a43a2b9b7f65d25da5eec8b23e3ae93bcdd5e8e17b1663c, paired record 34e665ec6196d02aabb7c8a6fc4698e7a3fa114fffbff22672e4f541f5bd61a2, matched trace bb526869e6f4b92d14fb14ea74354611de3734d85af161d8e298398aa2a18ba8. Independent projection da12999dd2d559dd8ed0918b0cf20a3fed739a92ab3057da1acb03535fe3d544. Scope a86bb06e6c6af3580c1a72a0bab4cfe90660ef8277719406141f9d064203b461, turns deb5bce49f87d97a72eea8ff6b4e7d7fbb2d1edc8fba6fc465f2a1548f01cf89, rejected copies 0194775d22cea8164c17e7fc2b49ad4c8fec278d3efdd45453b3446d432cb8b3.

## Next playable step

MEASURED on the saved [tree route](../../tools/lib/tree-xr-route.mjs): the rules first report patrol at 1800 and a hunt at 2370 (39.5 seconds). The first corresponding controller observations are 1816 and 2386. Those are not the transition times. The player is hidden in H15 by 2611 and the Listener is searching at 2626. A separate floor check from the running body position at 2387 cleared all four body corners at 439 positions through D16 and D21. Floor clearance does not prove that the guard survives or even reaches H22.

MEASURED on the previous game, before installing R648: a second, unrendered run from the title matched the first 56 controller packets through 2387 and 160 rules callbacks through 2385. Instead of hiding in the tree, the guard ran through the arch and past the settee. At 2640–2642 the blocked H21 prompt appeared at x = 32, z = 35.8333 m. The left trigger went down at 2641 and up at 2642. The guard stayed outside, sprinted back and reached the office doorway D21 at 2756, x = 26, z = 37.4333 m. The Listener caught the guard in transit at 46 seconds. The replay ended at 2761 with zero hides. The [office grip](../../tools/lib/locker-carry-live.mjs) is at [21.38, 1.02, 39.15] m. The guard did not reach it. Input digest dde266f3363180d8c3b4cd4fe1ca3dde26ed133d0d947f2c23a7b594ea88246a.

UNKNOWN: whether a different approach allows an escape, where the pursuer appears in the headset, or how the timed warning looks during that chase. This rehearsal produced no pictures. The four attached sheets are from the earlier visits to the rail, not from a hunt.

R649: replay the 46-second Listener catch on R648 from the title. Keep the seed 666 control through 2387, the sprint through D16, left trigger at H21 at 2641 and return to D21 at 2756. Compare an earlier, quieter approach through the Lobby. Add a voluntary look back during the run, then try the real Security office locker grip at H22 if reached. On the cloud GPU, check both eyes as the warning changes, at the look back and at the catch or first view from hiding. Separate a pursuer hidden by words from one behind scenery or outside the view. Keep the actual result even if neither route escapes. Sticks, head and hands only. No forced spawn, teleport, hidden enemy, slower pursuit or rules change. Retain R647 and R648, leave R506 open and do not reopen VR 551.
