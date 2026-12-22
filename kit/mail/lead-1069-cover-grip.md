# When the grip disappears at a hiding place

MEASURED · Dec 22, 11:34:27 AM MT · Lead 1069 · R593 · Game bdf9071b23d39777adc978c337cf8a876a94fab0

A half-open locker could finish opening when tracking returned, even if the player never let go and took the handle again. The same error could push a hidden guard out into the room. At the wolf diorama, a squeeze with no tracked grip could take effect immediately.

The game now drops that hold. The locker handle swings back and the guard stays on the same side of the door. Reach for the handle again, squeeze, and finish the pull or push. The [turn toward the opening](lead-1068-locker-turn.md#what-changed) still happens only when the guard is inside. Neither the night rules nor the lighting changed.

## What the player sees

- [1128: Left grip at the wolf diorama](../../deliver/Horror%20VR%20Game%20-%201128%20-%20Lost%20left%20grip%20at%20the%20wolf%20diorama%20before%20and%20after%20the%20fix%20in%20emulated%20VR%20-%201280x2100.jpg). The same squeeze on a missing grip reading used to request entry. The last view is after releasing and taking the handle again.
- [1129: Right grip on the office locker](../../deliver/Horror%20VR%20Game%20-%201129%20-%20Right%20grip%20tracking%20returning%20during%20a%20locker%20pull%20in%20emulated%20VR%20-%201280x2100.jpg). The hand comes back still closed after half a pull. On the old game the door opened. On the new game it started to close. A new pull worked.
- [1130: Right grip from inside the locker](../../deliver/Horror%20VR%20Game%20-%201130%20-%20Interrupted%20push%20and%20a%20fresh%20right%20grip%20to%20leave%20the%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). Tracking returns after half a push. The old game requested an exit. The new one kept the guard inside until a new push. The exit instruction touches the green handle in the old view and clears the amber handle in the corrected one. After the push, the instruction to hide again crosses the bright desk panel in both eyes.

Nine stereo views from the running game. Each eye is 640 × 640 at native scale, with the captions outside the picture. No added light, retouching or diagnostic material. All nine rows were inspected at full size. The three shared copies decoded to the same RGB as the masters.

## What changed

The aiming ray can survive a missing grip position. That tells the game where a controller points, not where the hand is holding the door. The [input reader](../../src/xr/input.js#L224) remembers a lost grip even between two movement steps. A press at or before that gap cannot take the handle. The [hiding interaction](../../src/xr/way.js#L207) drops the old hold, so returning with the same closed hand cannot finish the action. The next tracked squeeze can start a new one.

The change is limited to hiding. It does not turn loss of tracking into a release of a carried object. It leaves alone controllers that have no grip space and the existing handling of a completely missing controller. The tests here used an empty interaction hand. The trigger with a full hand and a whole controller disappearing and returning between steps are not covered by this result.

## Both hands in emulated VR

MEASURED: four fresh browser sessions, one for each hand on each version. Each session used seed 1, Quest graphics, the flashlight in the opposite hand and the same six placements. The test started each case near the handle, not on a walk from the office. It tried entry and exit at each place, without a hunting creature. The wolf door takes a squeeze. The locker takes 200 mm in and 150 mm out.

| Interruption | Before: unintended actions | Now: unintended actions | Now: deliberate actions |
| --- | ---: | ---: | ---: |
| Grip lost for a movement step, ray still tracked | 8 | 0 | 8 |
| Grip lost and back between steps, ray still tracked | 8 | 0 | 8 |
| Grip and ray both lost for one step | 0 | 0 | 8 |
| Total | 16 | 0 | 24 |

Each count covers both directions, both places and both hands. An unintended action is an entry or exit without a release and fresh squeeze after the gap. In the old game four requests landed while the grip was missing and twelve as it came back. Both poses missing together was already safe in these step-aligned controls. These are deliberately induced cases, not a failure rate for players.

### Requests and results

Each hand gave the same numbers. Each row shows the body step when the game read the request, then the step of the night event confirming the guard was hidden or free. These are not display-frame numbers. The two versions run at different steps after the first gap because a rejected attempt needs a release and retry.

| Place | Missing | Direction | Before: request | Before: event | Now: request | Now: event |
| --- | --- | --- | --- | ---: | --- | ---: |
| Wolf | Grip | in | lost grip 23 | 105 | new squeeze 56 | 135 |
| Wolf | Grip | out | lost grip 127 | 180 | new squeeze 190 | 240 |
| Locker | Grip | in | still squeezed 226 | 315 | new travel 319 | 405 |
| Locker | Grip | out | still squeezed 340 | 390 | new travel 463 | 510 |
| Wolf | Between steps | in | still squeezed 433 | 510 | new squeeze 585 | 660 |
| Wolf | Between steps | out | still squeezed 532 | 585 | new squeeze 714 | 765 |
| Locker | Between steps | in | still squeezed 630 | 705 | new travel 843 | 930 |
| Locker | Between steps | out | still squeezed 729 | 780 | new travel 987 | 1035 |
| Wolf | Both poses | in | new squeeze 856 | 945 | new squeeze 1111 | 1200 |
| Wolf | Both poses | out | new squeeze 1000 | 1050 | new squeeze 1255 | 1305 |
| Locker | Both poses | in | new travel 1129 | 1215 | new travel 1384 | 1470 |
| Locker | Both poses | out | new travel 1273 | 1320 | new travel 1528 | 1575 |

MEASURED: 632 controller samples, 5,870 movement steps, 394 rules updates and 484 local requests over the four completed visits. No page errors, failed requests or blocked requests in those visits. The [pose and action checks](../../tools/lib/cover-audit.mjs) matched the controls up to each interruption, including the missing pose and surviving ray. The [second check](../../tools/lib/cover-check.mjs) derived the action from the actual use, the squeeze and the rules rather than the handle colour.

MEASURED: 28 stereo pictures, with the prompt rectangle inside the image in all 56 eye views. The matching ready and halfway views, and the settled views after success, had identical RGB in each eye. A rectangle inside the picture does not prove the text is legible. No enemy visibility or physical headset performance claim follows from these samples.

## Stick routes from the Security office

MEASURED: 168 separate starts. Each route ran the actual game modules without a renderer. The guard moved with the sticks from the office, with no later placement or reset. The test used the game's map, open and shut places for the chosen night, control reader, grip checks, movement, hiding transition and rules. It compared the turn step with the first hidden step and checked the direction again after exiting. It did not use a keyboard action in place of the hand.

| Control | Places | Runs with both hands | Interrupted actions | Automatic turns |
| --- | ---: | ---: | ---: | ---: |
| Straight in, turn on | 23 | 46 | 0 | 46 |
| Missing grip for one step, steering, turn on | 23 | 46 | 92 | 46 |
| Missing grip between steps, steering, turn off | 23 | 46 | 92 | 0 |
| Shut for that night | 15 | 30 | 0 | 0 |

All 138 open runs got in and out, and all 30 shut runs stayed outside with the correct refusal. The 184 interruptions took no action until the next deliberate grip. With automatic turning on, the guard could steer during entry, then faced the opening on reaching cover. With it off, the player's heading survived entry. Exiting added no turn. The check counted 167,117 movement steps including 98,165 running steps and 277,474 floor checks. The latest finish was 24.5 game seconds, before the first wake. This is not a chase or a full night.

The merged game rebuilt the same package and reproduced the complete stick-route digest. The saved browser visits gave the same result before and after the merge. The checker rejected 26 altered copies covering grip, ray, missing frame, early action, release, turn, arrival, night event, image, reset, heading, timing and a false entry at a closed spot, once for each hand.

## Reproduction record

Use [the game and test commands](../../FLOWS.md#keeping-control-when-a-grip-drops-out). The [plan](../../tools/lib/cover-plan.mjs) separates the point placements from the stick routes. The [browser recorder](../../tools/lib/cover-live.mjs) and [sample control](../../tools/lib/cover-sample.mjs) preserve the original all-frame program. The [picture script](../../tools/lib/cover-stills.mjs) uses only recorded gameplay views.

- Previous game 47845cc430865f956dabb5ab373125a9a4661544, tree 508d16c0d708115a00a6beb2531a13fe862d6d4b. Previous records b9d1f962fb3aaf438cee764d18ef713a958a4863. Corrected game bdf9071b23d39777adc978c337cf8a876a94fab0, tree ad2345e2878c757f73b5df31ee4e8187f0dc5573. VR 454 patch SHA-256 7408ea5ddbbd44f089827964597790671a6a205e67e91ae4629c8c3ddc1b9f58. Only input.js and way.js changed in the game.
- Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Same renderer as the earlier comparisons. No headset, GPU speed, public release or new hosted version tested. Audio disabled for the four visits.
- Package manifest 322628c0326bfb6eb9a5b98735de3b3c6bab3bf6eae600e971ef16514ff57355, game script aa6586e51adfb9e0f971f54fd2908069e8d8bee11c9885b3f4ad562ecec48cc4. Route file a2720d14a5aac5f43c8a1e659a573ff6330c4e1e66b9a66cab969e789e600366, transition block d86172f2413dfd87ed1f070274d91ca82e57fc7a93dc2dcfa9a09eb45d4cd05f, route digest 3ec9ae76381904f27940d28892c41860056f5611f26c51d067f0ec58ac221bbc.
- before/loss-left-1: 22f6e6c4bf050d48cc32ff54c7744a936d17068a0db158b867195b988bdd88bd. 148 controller samples, 1340 body steps, 90 rules updates, 0 samples without a display draw.
- right/loss-right-1: e7959011ba8e22f492048fb78fadce8f5c651a8a15b23664b945dfe9ba0064b1. 148 controller samples, 1340 body steps, 90 rules updates, 141 samples without a display draw.
- after/loss-left-1: e9155f63fe622de14389c37660297aa119c98e0aaa883cb790ffff9c45adf662. 168 controller samples, 1595 body steps, 107 rules updates, 161 samples without a display draw.
- after/loss-right-1: 986df27777d2076c64fe50f1c2913de63ba309c3f58a7dbf2a1f6aaadc10da53. 168 controller samples, 1595 body steps, 107 rules updates, 161 samples without a display draw.
- The unmodified left-hand visit drew every frame. For the old right and both new hands the recorder omitted only unsaved display draws on 463 samples in total. It retained input, rules, offscreen passes and full draws on every saved picture. Every saved eye matched its WebGL readout. These are not frame-rate measurements.
- Combined evidence 9148632340c0d285bfc014eaca3598bca60aace36d7094192b2b57f662c69048. Independent grip and two-eye check 2e6e9e432e53ed49c54bd933bc0ce074849336206b4b6190e55f18a2c010d5e5. Picture record 7f61d0b204e9e3e1c8bde809f427e27903486a32709b8c7de2fe91adb47f7528. The [earlier desktop preview](lead-991-night.md#preview-06) was reattached, not rendered again. Flashing lights at 13–14.5 s.
- VR board 18/18. Browser smoke tests passed. The separate desktop client on Quest graphics reached the office with the flashlight on. Its page included test callbacks, with the compiled game script unchanged. Screenshot SHA-256 2351c43139d1665e3abd17596292e5eca4ca4a2fe6f9501d03cea312ca5437d5.
- Five Film comparison frames and hash prefixes: 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520. Identical forward, backward and after a reload, matching twelve earlier reports. No final render.
- 40 timed starts through the status tick. Browser jobs: 451xrCoverOld 26 s, 451xrCoverBaseline 36 s, 451xrCoverOriginal 600 s, 451xrCoverRight 72 s, 451xrCoverFix 138 s, 451film 116 s, 451smoke 196 s, 451webClient 74 s. Lowest sampled free 2,115,472 KiB. Nonzero exits: 451prior (1), 451xrCoverOld (1), 451xrCoverBaseline (1), 451xrCoverOriginal (124), 451firstRead (1), 451oldLeft (1). The first prior-run check expected success from a superseded failure; its replacement checks both records. The first browser probes lacked the configured fade and read the hidden state from the wrong object. The original all-frame pair reached the 600 s stop after saving the complete left-hand visit. Only the missing side was run again, with unsaved display draws skipped. The first two trace readers disagreed on signed zero in JSON and on a held sample that fell exactly on entry step 631. The final reader compares the transmitted values and the actual transition step. No saved visit was edited.

## Next playable step

Record the first clear view from all 23 hiding places in both eyes, with each interaction hand. Start with the office locker and measure the instruction against the handle, desk light and opening. Separate a blocked sight line from a dark creature and from clipped or overlapping text. Use the existing matrix one page at a time. Test a whole controller disappearing between steps separately. No changes to patrols, darkness or balance to pass a view test. Separate these controlled placements from the [two full night outcomes](lead-1068-locker-turn.md#the-endings). UNKNOWN: physical Quest behaviour, comfort, prompt readability through a turn and uninterrupted creature visibility from all hiding places. No quality score or phase change.
