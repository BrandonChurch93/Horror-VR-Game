# A second trigger pull at the office switch

Dec 19, 2026, Mountain Time. Lead 955, job 337, rough Phase 5. [Original missed press](lead-953-outage.md#one-quick-pull-that-did-not-register) · [Replay instructions](../../FLOWS.md#releasing-and-pulling-the-same-trigger-again-lead-955).

MEASURED: the guard can now release the trigger for one game step and pull again, even if the headset sampled the held trigger an extra time. Both hands registered the second pull at 27.50 seconds in the Quest 3 emulator. The breaker was still out. The correct response was one failed-switch click, not a lit room.

## What went wrong

The controller reported that the trigger was up. The [input reader](../../src/xr/input.js) had also saved an extra picture with the trigger down. It passed that old hold to the [player](../../src/game/body.js) as if it were a fresh press. The player never received the release, so the next pull looked like one continuous hold.

The reader now remembers whether it sent an action on the previous body step. If it did, a held picture on its own no longer overrides a release. A new pull still counts, including a short tap that starts and ends between steps. There is no switch-specific delay, extra timer, larger reach or change to the night rules.

## The walk from the desk

MEASURED: four visits, one with each hand on each compiled game. The guard entered from the title on seed 14, turned by stick, walked two metres and stopped with the acting hand 10 cm from S14. The guard turned the light on at 10.00 s. The breaker tripped at 27.00 s. Turning the switch off at 27.25 s set its rest deadline to 72.25 s. No forced position, power cut or switch command.

| Time in the night | Extra picture while held | Steps up | Old game, each hand | New game, each hand |
| --- | --- | ---: | --- | --- |
| 27.50 s | Yes | 1 | Missed | One click |
| 27.75 s | Yes | 2 | One click | One click |
| 28.00 s | Yes | 6 | One click | One click |
| 28.25 s | No | 1 | One click | One click |
| 28.50 s | No | 2 | One click | One click |
| 28.75 s | No | 6 | One click | One click |

MEASURED: on the first released step of each interval with an extra held picture (1637, 1652 and 1667), the body now gets the release immediately. Only the first interval changed the result. The longer ones already had another released step. At 27.50 s the switch command went from −1 (none) to 13 (S14), with one `click` event and one `dead switch` sound request. The job, darkness, words on screen and deadline did not change. Holding the trigger did not repeat the action. A separate quick tap registered once at 29.75 s.

Each visit used IWER 2.9.2 in Chromium 159.0.8154.6 on SwiftShader, with 640 × 640 pixels per eye, 121 checked requests, 1,936 body steps and 130 night updates. The [audit](../../tools/lib/press-audit.mjs) rejected 14 deliberately altered copies per visit. MEASURED: all six recorded stereo views per hand matched their old-game counterparts pixel for pixel. UNKNOWN: real headset timing, comfort, legibility and what a person hears. Sound playback was off.

## Same deadline, different releases

MEASURED: the [fixed-position test](../../tools/lib/press-plan.mjs) started a fresh session for each timing. This is a separate test from the continuous walks. Both use the actual player, controller reader and rules.

| Test | Old | New |
| --- | ---: | ---: |
| Both hands, zero or one extra picture, 1, 2 or 6 steps released | 10/12 | 12/12 |
| Both hands, zero, one or three extra pictures, 1, 2, 6, 13 or 14 steps released | 26/30 | 30/30 |

The larger set includes the smaller set. The initial boundary test expected the last case one update too soon. The night takes pending commands before the body's next step. A pull on step 1650 makes update 111. A pull on 1651 makes update 112. The corrected reader checks both sides of the boundary and verifies no early click. The old game still failed the single-step case on both hands.

MEASURED: all 28 other cases matched, including a held trigger at entry, continuous holds, a tap just inside or outside reach, loss of pose, controller removal and return, panel input and both shutoff timers. Releasing and pressing again entirely between steps during a hold still counts as a single action. It does not invent a released step. When the switch is left alone the timer shuts it off at 35.00 s and sets the deadline to 80.00 s. Neither deadline by itself repairs J1.

## Other controls

MEASURED: the four existing VR checks kept the same recorded actions and results after excluding game IDs. They covered 18 nearby-object runs, 1,466 held-object runs, 2,274 edge runs and 324 return runs. All 152 checked lines matched. The 38 notes remain notes, not extra passes.

The [hinge replay](lead-954-hinge.md) kept 24 successful regrips, 192 correct reach checks, 128 entries and exits and 56 refusals on 184 ordinary routes. The 38 separate walks with a still grip still triggered unintended hiding (R425). The prompt still covers the face of the switch in the captured views (R463). R428 remains separate. This is a fix for R469, not a pass for the full VR controls or for Phase 5.

## Game versions

- Control: `890240682146ac16fc2625bb1637702005da1895`, followed by [records 277](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5bd018aa01a484534bec757076b9c2e91f0b8e8c).
- VR 250: `7ff90e36bf07816a9ed96ad15d056bcc79883607`, tree `8b8458e7ce44c5451e9fb3874aa831822a98a64d`. One direct child of records 277. Only `src/xr/input.js` changed.
- MEASURED: 725 tracked build inputs checked. The entry page and compiled script changed. The other 128 of 130 files matched. [Build checks](../../tools/lib/comfort-release.mjs) pin both complete game distributions.

## Checks outside the office

- MEASURED: the desktop client entered the Security office with the flashlight on. All 119 responses matched the local package. The separate smoke test started at the title and walked 3.97 m. Live play, autopilot and Film capture opened without browser errors. Four different arrangements of the stand-ins produced four different pictures. With twelve faults requested two seconds apart, all ten test seeds finished without an exception.
- MEASURED: Film frames 0, 45, 123, 240 and 359 matched the established control in forward order, reverse order and on a fresh page. Both Film checks used the same 24 temporary asset links as the earlier game. Those links were removed and the distribution checked again. No new film or hosted game was made.
- MEASURED: the night simulator ran 1,500 nights per play style, starting at seed 0 and finding paths on demand. The win rates stayed at 4.7% careless, 54.7% average and 71.2% careful. That is a check on the rules, not a prediction of how often people will win in VR.

The first [comparison](../../tools/lib/press-match.mjs) stopped because the checksum for a hiding replay includes the build identity. The reader now reconstructs the checksum separately for each build using the same original route records. It compares the inputs, geometry, results and the full set of regrip rows, not just the totals. Both reconstructed checksums matched their records. The paired report reproduced byte for byte, SHA-256 `99b58989961f7f06822a54ef922216983ef6e8301b4d71c3ad3dfc4af8399cea`.

## Attached comparisons

- [755 · The second pull](../../deliver/Horror%20VR%20Game%20-%20755%20-%20Office%20switch%20at%20the%20second%20pull%20with%20the%20old%20and%20new%20trigger%20replay%20-%201280x1822.jpg). Both stereo views are from the new game. The first is at 26.75 s, before the power cut. The second is at 27.50 s, after the quick pull. The two rows of boxes compare the old and new inputs received by the player, not a change in room lighting. The first empty square is the release on step 1637. The boxes are not part of the game.
- [756 · The turn back to the court](../../deliver/Horror%20VR%20Game%20-%20756%20-%20Flashlight%20on%20the%20dead%20switch%20and%20a%20turn%20toward%20the%20Sculpture%20court%20-%201280x2010.jpg). The flashlight picks out the powerless switch at 30.25 s. The right-trigger message still crosses the plate. At 32.25 s the stick turn has cleared the prompt. The last strip enlarges the left eye from that same frame. The bright desk strip and green locker frame are still rough.

MEASURED: the [sheet builder](../../tools/lib/press-plates.mjs) reproduced the two JPGs byte for byte. Sheet record SHA-256 `a50c57023028b77b2fcc0678c23e3bd1554157680462dca1057458af7b5db187`. All five placements matched their source pixels, eye, step and time when checked independently. Both sheets were inspected at full scale and at 390 px wide. After sharing, the two attachment copies still decoded to the same RGB pixels as the originals.

Next: [R452, the missing floor mist](lead-934-repairs.md#what-a-guard-sees). Reproduce the gallery view on this game before making a change. When the climate alarm is active the guard should see mist at floor level, not lose sight of a creature. Check the same view with clear air and after repair.
