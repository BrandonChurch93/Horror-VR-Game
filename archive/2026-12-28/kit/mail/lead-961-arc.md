# PA cupboard: taking the handle is not opening the door

Dec 19, 2026, Mountain Time. Rough Phase 5. [R454](../REQUESTS.md#L829), after [the signal](lead-959-pa.md) and [the plug](lead-960-plug.md). [Repeat the walk and tests](../../FLOWS.md#swinging-the-pa-door-with-either-glove-lead-961).

## What the first squeeze bought

MEASURED on [the previous game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/f8b1b3c198aaf3322c7b0ae2f8acaa670aeff416): the guard walked 117.9 m from the Security office by way of J4 on seed 54. The PA broke at 29 s. The guard reached J9 at step 2684 and was ready at 2714. No fault was forced, no player placed at the cupboard. In separate emulated Quest 3 visits the left and right gloves each missed from 121 mm above the handle. Bringing the closed hand down did not grab it. Opening the hand and squeezing at the handle did.

The grip stayed in exactly the same place between body steps 2762 and 2882. The rules credited 0.25 s at the first update. After releasing, moving the open hand 22.5° around the hinge and squeezing again without swinging, they showed 0.50 s of work. This was not just a picture of the wrong door angle. The first two paid callbacks were at 2775 and 2940. At a real 45° swing the guard had already earned 0.75 s. The plug was not touched in any of these steps.

## Which movement counts

MEASURED: VR 257 and 257a supply the same direct child of [records 283](https://github.com/BrandonChurch93/Horror-VR-Game/commit/a7f7d31c7158ed22c2e479a04336414c463bf337). Game `8bb7a60db2aa5762587d13f4ef7d20d01c2a577d`, tree `8e5c1157b45c44f9c8d7d0f292f8d410f335c007`. The only source difference is in [the VR repair reader](../../src/xr/fix.js). The rule already used for the plug now also applies to the part named cupboard door on J9. No other door, task, room, grip distance, rule interval or input binding was edited.

It measures new travel towards open while holding the handle, not the angle where the player first grabs. Moving backwards neither pays nor takes away paid work. Repeating a stretch in the same grip does not buy it twice. Releasing keeps earned time, not surplus movement for the next grip. Starting farther along the arc can leave too little room to finish. Return towards shut before swinging out again. The keyboard can still contribute between grips.

The radius is 250 mm. The 90° swing and the 120 mm plug pull each account for one second of a two-second repair. The 120 mm grip radius, 200 mm hold distance and 30 mm spatial slack did not change. The slack describes where the hand can be, not free repair time.

## Boundary checks

MEASURED: [the independent contact test](../../tools/lib/arc-travel.mjs) used the actual night and hand code after controller assignment. It moved the hand in samples of one or five body steps, kept each new position and checked time actually paid. These are totals after holding the position, not instant work on a fast stroke.

| New swing from shut | Work 0.01° below | Work at the angle | Work 0.01° above |
| --- | ---: | ---: | ---: |
| 11.25° | 0 s | 0.25 s | 0.25 s |
| 33.75° | 0.25 s | 0.50 s | 0.50 s |
| 56.25° | 0.50 s | 0.75 s | 0.75 s |
| 78.75° | 0.75 s | 1.00 s | 1.00 s |

A grip 119 mm above the handle took, 121 mm did not. With the handle held, 199 mm kept it and 201 mm released it. A 150 mm vertical move, 150 mm towards or away from the hinge and a one-degree tremble all earned zero. Six reversals over the second quarter of the swing and six stationary retakes in separate tests each left work at 0.50 s. The fast swing paid 0.25 s before release, no more on a still retake. E between grips added its own 0.25 s. The next night began with no work carried over.

Across 138 cases and 142 night starts per revision, the old check found 80 differences in individual observations, all on the door. The new one found none. The plug kept the four thresholds at 15, 45, 75 and 105 mm. Contact records, SHA-256: before `2d7165ee62dd3bbefce7d1c2498f6e2c99aa4256341a72069f904c4450b20ab0`, after `fb41b5270ba9e1f34d693083ff4256318ce6f422246a674ceeb5343fbcdbcfe2`.

## Independent replay of the submitted checks

MEASURED: the separate test child `601eae51ca65e297e68e5cf9fa9e7222a8d30747` adds only `tools/xrplug.mjs`, SHA-256 `508005f3bd7255004d815edeb965a8ba817b2c56c96c2b8409707e52b55ca57a`. Not part of the game. I reran it from that clean checkout, first reading the previous XR sources with `--xr=a7f7d31c7158ed22c2e479a04336414c463bf337`, then reading the new ones. Both sides had 75 runs for each hand at each of three, four and five steps per sample: 450 per revision. Old: 46 of 73 checks passed; expected exit 1. New: 73 of 73 passed; exit 0. Two notes on each side are not checks.

The submitted text files came from before the two commits. After verifying and accounting for the checkout description alone, my full transcripts matched them. The independent JSON hashes are `dbfb899b67258ab47a902e2a71b20a7b6e73c4937a55aaa6803dc90ba49c35ef` and `f27fb27362a341f037788f3d7f1832b82bbd44dcfc597c538e3d472ab85bf37e`.

STATED by the VR owner: the test initially measured past the last paid count and in one other case charged the hand for a delayed keyboard count. The test now stops the measurement when the game does and waits for the last keyboard update. Neither adjustment is in the production change. The exact half-count boundaries in the table were checked separately by the lead.

## Build and capture controls

MEASURED: [the two pinned packages](../../tools/lib/comfort-release.mjs) have 130 files each. All 128 companions, including 124 tracked public assets, matched byte for byte. Only the entry page and main script changed. New script SHA-256 `302045f987f8512e6d0618130b1420eb92cd6e887f6f6bf3313d1a9e80096030`, package inventory `eeaa863dd2b282608b30d32d7c15269b9178f9fb97c66509e3b706be54c2d27a`. The isolated ownership check and gate passed, including 23 approved image hashes and 4,823 tracked paths.

The original right-hand recording stopped after its draws. A shared copy of the image storage tool had changed, so the clean checkout check rejected the visit. Kept that failure. After a transient Git index lock, separated the test readers, checked the old checkout and repeated the entire walk. All 13 draw lines and 12 saved images matched, but only the complete second session is evidence. The two directories keep their own names, sharing only identical immutable frames. The first attempt has no completed session record.

MEASURED: the VR 258 committed transcripts match my two full replays after changing just the report filename on the last line. Against VR 257 only lines 77 and 78 differ, the checkout and report labels. The submitted test build named the child instead of the game. In memory I replaced the single occurrence of `8bb7a60` in the 1,364,338-byte script with `601eae51`. The resulting 1,364,339 bytes produced the owner's SHA-256 `274c0080a479a84c35d4ff3b4896a74832484dd58324a509bd1bc678a1f6e4eb`. Substituting the test script's name in the HTML reproduced its hash. The audio worker hash already matched. Neither local package was edited.

STATED in VR 258, not extra lead runs: 984 return, 2,110 entry and 428 controller-loss runs had no changes. Held-input checks had 46 passes, no failures on both revisions, not a row comparison. The edge, smoke and five-frame tests passed there. The owner's gate rejected the work branch only. Its summary clips some text at 200 characters, not the two full repair transcripts.

## What happened in both eyes

MEASURED: four independent visits on Chromium 159.0.8154.6, IWER 2.9.2, SwiftShader. One left and one right on each build, flashlight in the other hand. Each had 37 controller observations, 220 rules callbacks, 121 local requests and 13 two-eye draws. The [reader](../../tools/lib/plug-audit.mjs) compared both controller positions, the body, head, flashlight, camera and eyes between builds. The first 185 rules entries match; the next is the erroneous first payment on the earlier build. The table shows work earned, not the prompt's rounded time remaining.

| Same hand movement, either glove | Night time | Before | Now |
| --- | ---: | ---: | ---: |
| First grip, then two seconds still | 48.00 s | 0.25 s | 0 s |
| Lift straight up 150 mm | 48.25 s | 0.25 s | 0 s |
| Grip ahead on the arc and wait | 49.75 s | 0.50 s | 0 s |
| Return, swing to 45° | 50.50 s | 0.75 s | 0.50 s |
| Reverse to 22.5°, swing to 45° again | 51.00 s | 0.75 s | 0.50 s |
| Release, grip at 45° and wait | 52.25 s | 0.75 s | 0.50 s |
| Reach 67.5° | 52.50 s | 1.00 s | 0.75 s |
| Reach 90° | 52.75 s | 1.00 s | 1.00 s |
| Pull the plug 60 mm | 53.25 s | 1.50 s | 1.50 s |
| Complete the pull | 53.75 s | 2.00 s | 2.00 s |

The [expected callbacks](../../tools/lib/arc-check.mjs) consume the last input before the next body step. Old door payments: 2775, 2940, 3030, 3150; new: 3015, 3030, 3150, 3165. The four plug payments in these visits stayed at 3180, 3195, 3210, 3225. Both versions finished at 53.75 s because the player made the same full swing before reaching for the plug. Comparing the finish alone would miss the fault.

At the stationary hold the old prompt read 1.8 s, the new one 2.0 s. With the left glove, 57,684 left-eye and 52,818 right-eye pixels changed. With the right glove, 57,533 and 52,716 changed. These are full-view differences, not counts of handle pixels. Both eyes matched the old picture exactly at first contact, 90°, after opening, halfway through the plug pull, at the end and on release. The warning was still red at the two-second hold and green after repair. These samples reported 52 calls before completion and 50 afterwards, 77 programs. They include no new oak geometry and do not replace the separate drawing-cost check.

## Can the plug or E still finish the job?

MEASURED: the two previously corrected plug sequences were controls, not new ways to test the door. The complete rule histories, hand measurements, light readings and original images for each hand matched the previous game in [the comparison](../../tools/lib/plug-audit.mjs).

- A stationary grip 100 mm down the plug's path still left 1.00 s to do. A return to the socket and a fresh pull finished the job at 50.00 s in both nights.
- A quick pull and release still earned 0.25 s at the plug. Gripping it again and waiting left 0.75 s of the job undone. After the return and the rest of the pull, both nights finished the job at 51.25 s.
- With the flat Quest setting, the guard held E at 45.00 s and the repair finished at 47.00 s. The tablet read “Nothing broken right now.” at 48.50 s. Both visits matched on all ten images, their game states, key events and rule histories. This is the keyboard path, not a claim that the VR hand controls also work by waiting.

The two builds made seven pairs: three paths with each glove and one with the keyboard. The 14 visits include the saved controls, not 14 new walks on the changed game. Across them: 148 sampled draws, 276 viewports, 2,930 rules callbacks, 344 controller samples and 1,690 local requests. The reader refused all 88 deliberately altered comparisons, including changing a miss to a grip, deleting a swing sample, shifting a hand and paying for a retake. Rebuilding the report from the original visits and pictures produced the same SHA-256 `1c9cceab906f2364b5380aed430df1a7e1e8af710987a20d21726e99348b782c`.

The [sheet builder](../../tools/lib/arc-plates.mjs) uses ten placements from four visits, including both sides of the first stationary hold. The record matches the report above, the original RGB, the display sizes and the independently read hand and timer state for each row. The two sheet runs gave SHA-256 `265a246b1737e87c2212c18af3cb8748bfb6f7a3628bd942625e7962fe8d0a45` for the placement record.

## Attached comparisons

- [773 · A still left grip before and after the change](../../deliver/Horror%20VR%20Game%20-%20773%20-%20Left%20glove%20holding%20the%20PA%20door%20still%20before%20and%20after%20the%20fix%20in%20emulated%20VR%20-%201280x2100.jpg). At 48.00 s the top edge of the old temporary door cuts into the red light. In the middle picture the lamp is whole and the door stays shut. The lower view shows the dim half of the blink. Both new grips leave 2.0 s to go.
- [774 · Half a swing, a second grip and a full swing](../../deliver/Horror%20VR%20Game%20-%20774%20-%20Right%20glove%20swinging%20the%20door%20halfway%2C%20taking%20it%20again%20and%20opening%20it%20in%20emulated%20VR%20-%201280x2100.jpg). Both 45° pictures show 1.5 s left. The glove hides much of the yellow handle and the words run across it. At 90° the handle is green on the left, the plug is yellow and the warning is still red. The pool of light on unbroken wood shows what is wrong with the temporary door.
- [775 · The plug, release and the keyboard comparison](../../deliver/Horror%20VR%20Game%20-%20775%20-%20Pulling%20the%20PA%20plug%20after%20the%20swing%2C%20green%20signal%20and%20keyboard%20repair%20-%201280x1820.jpg). At 60 mm only a yellow edge is visible beside the fingers. On release the green signal is clear in both eyes, with no instruction. The two flat views show the E instruction halfway through and Camera 1 in the Lobby after the repair. At phone width the captions and change of colour are clear but the tablet line is tiny.

MEASURED: I checked four adjoining full-width strips and a 390-pixel view of each JPG. Reassembling the strips gave every decoded pixel of each original. The separate files attached to the status matched those pixels after delivery. The labels sit outside the game views.

## Checks outside the cupboard

MEASURED: the [balance run](../../tools/balance.mjs) reproduced the three Round 15 win rates over 4,500 simulated nights: careless 4.7%, average 54.7% and careful 71.2%. These are player models, not human results. The rules inputs matched the tested game. Result SHA-256: `29c46152154c10808bc689252632d97b9cc57b462400348a52edbffc28299a8b`.

MEASURED: the [Film check](../../tools/determinism.mjs) sampled the Sculpture court sweep on SwiftShader at 960 × 540. Frame fingerprints at 0, 45, 123, 240 and 359 matched in order, in reverse, on a fresh page and against the previous game. Report SHA-256: `24ea0be7877ce0912cecc3966e0b23c4b3e342626b6a33cebbe556f50fb914a8`. These are isolated frames, not a finished clip or a speed test.

MEASURED: the [browser test](../../tools/smoke.mjs) passed on its first run. A 3.97 m walk from the title, autopilot and one Film capture returned no page errors. The four creature setups produced distinct pictures. All ten accelerated nights ended without an exception when asked for twelve faults two seconds apart. The six check lines matched the previous successful run. Log SHA-256: `3954925fcb97ae53c954246aef2658fd8c1c349978414281f890b0059b7bb6e7`. Both Film and browser checks used the same 24 local Film textures as before. After removing those temporary links the package still matched its original inventory.

MEASURED: the separate game client reached the Security office at 12:05 AM on the game clock. All 119 local replies passed. In the 1280 × 720 view, the flashlight lights the doorway and the Statue stand-in is ahead. PNG SHA-256: `e3ba48194a46661e0d62c2cba17d6fc8531069acd96cc2b1513b99203904e06e`.

## What this leaves open

The glove now has to move, but the oak still does not. The light is mounted on the very surface that would be removed. Give it a permanent support first. From the same J9 approach, check that the support is visible, the light blinks red and turns green, and nothing shines through wood on desktop, flat Quest graphics and in both emulated eyes.

Keep the [earlier cupboard trial](lead-888-cupboard-pair.md) separate. Before accepting new parts, compare the full shader inventory including depth, first from J9 and then from all four court views, with the same 24 loose items and the Storage wheel. Stop at 195 Quest calls. Check the actual moving oak, amplifier face, plug, hand clearance and prompts against these control histories. R454 and QA 7 remain open. Physical Quest tracking, feel and speed are UNKNOWN.
