# Horror VR Game: What happens when the flashlight goes out

Lead 1027 · Dec 21, 2026, 5:49:54 AM MT · Rough Phase 5 · [Game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/a0bdaf5e1c4c3d09959a642442c97397a31e004d) · [Starting records](https://github.com/BrandonChurch93/Horror-VR-Game/commit/529f8460ce94e45d1e15d3b85b7a39b730b089e6)

MEASURED: The guard can walk past the Statue while the beam holds it. After switch-off the Statue is still in both eyes but fails the contrast check. On the next view the guard has turned toward the door and the Statue is out of sight. The heading, the legibility of the figure and how far it travelled are three different problems.

Decision: keep the current game. The proposed change to movement fixes the distance calculation at the turn but changes the result of many nights. The drawing change by itself leaves the same turn behind. Neither change, alone or together, is accepted. R515 stays open. No change to walking, stick control, lighting, catch range, field of view or the path to the next repair.

## Pictures from play

- [986](../../deliver/Horror%20VR%20Game%20-%20986%20-%20Walking%20past%20the%20Statue%20stand-in%20held%20by%20the%20flashlight%20in%20emulated%20VR%20-%201280x2100.jpg) · At the arch / Passing the Statue / Looking back. 1,280 × 2,100.
- [987](../../deliver/Horror%20VR%20Game%20-%20987%20-%20Switching%20off%20the%20flashlight%20and%20turning%20away%20from%20the%20Statue%20stand-in%20in%20emulated%20VR%20-%201280x2100.jpg) · Still in the beam / Light off / Faint outline / Turning toward the door. 1,280 × 2,100.
- [988](../../deliver/Horror%20VR%20Game%20-%20988%20-%20Statue%20stand-in%20closing%20in%20and%20lunging%20at%20the%20guard%20without%20the%20flashlight%20in%20emulated%20VR%20-%201280x2100.jpg) · Light off / Antiquities / Closing in / Caught / Top clipped. 1,280 × 2,100.

MEASURED: 986 and 987 are successive views of the pass. 988 is the no-light control, not what follows 987. The nine saved pairs are distinct from each other and from picture 985. Each is the full 320 × 320 image of each eye at twice size, with the caption outside the picture. No extra light, lift in exposure, change in lens or pose. The two emulated visits ended in Statue catches at 342.25 s and 327.75 s. The extra 14.5 s did not get the pipe repaired.

| Sheet | Night time | Flashlight | Changed pixels L / R | Head L / R | Squares L / R | Both pass |
| --- | --- | --- | --- | --- | --- | --- |
| 986 | 330.25 s | On | 518 / 695 | 50 / 60 | 27 / 36 | Yes |
| 986 | 332.50 s | On | 4,835 / 4,489 | 326 / 326 | 200 / 181 | Yes |
| 986 | 335.50 s | On | 1,514 / 1,461 | 78 / 77 | 95 / 94 | Yes |
| 987 | 337.75 s | On | 484 / 478 | 27 / 26 | 33 / 32 | Yes |
| 987 | 338.00 s | Off | 392 / 397 | 22 / 24 | 6 / 8 | No |
| 987 | 339.00 s | Off | 0 / 0 | 0 / 0 | 0 / 0 | No |
| 988 | 326.50 s | Off | 1,479 / 1,480 | 122 / 124 | 26 / 24 | Yes |
| 988 | 327.25 s | Off | 4,407 / 4,473 | 502 / 499 | 251 / 261 | Yes |
| 988 | 327.75 s + 0.40 s | Off | 27,857 / 26,965 | 4,454 / 4,449 | 1,212 / 1,150 | Yes |

MEASURED: In 987 the light is still on at 337.75 s. At 338 s the Statue changed 392 and 397 pixels, of which 22 and 24 are in the head test. Only 6 and 8 squares passed, with zero passing grid placements in either eye. By 339 s turning away leaves no changed pixels from the Statue. In the last pair of 988 the top row contains 61 changed pixels in each eye, 24 body steps into the lunge. That is a framing failure, not a claim the face is readable. The figure is a stand-in. UNKNOWN: what a person could pick out in a moving headset.

## Why the Statue gains ground

MEASURED: Both fixed controller sequences ran once without the path observer and once with it for each ruleset, in fresh processes. The same controls give the same guard path through the shared steps. The first different creature decision is index 131, at 32.75 s, for the Listener, not the Statue at the arch. This is a change throughout the night. The Lamplighter never woke on these two sequences.

| Run | Body steps | Last time | Last state | Rule distance, m | Drawn root distance, m |
| --- | --- | --- | --- | --- | --- |
| Game, beam | 20,536 | 342.25 s | Caught | 0.649318 | 0.908982 |
| Game, dark | 19,666 | 327.75 s | Caught | 0.853578 | 1.453054 |
| Trial, beam | 20,536 | 342.25 s | Input ended | 0.891355 | 1.204522 |
| Trial, dark | 19,681 | 328.00 s | Caught | 0.455219 | 1.194959 |

The return-first pass reaches its last recorded input alive. No dawn or win was recorded there. The return-first dark run needed 15 more body steps for the catch. Neither is new footage. Distances at the last input are horizontal, measured against the guard, with the root taken after that body step. The rule uses the position entering the decision.

MEASURED: At 338 s, 0.513300 m of the old link had already been travelled from node 3789 toward 3891. The chase now wants 3788 first. The game spends the old progress again on the new link. That puts the rule position 1.313300 m down the new route, a path via the junction of 1.826600 m and a straight displacement of 1.722601 m. The available distance at 3.2 m/s is 0.800000 m per quarter second. The session drawing moves 1 m over 15 body steps, not 1.722601 m in one frame. This is not proof of a visible teleport.

MEASURED: In the isolated proposal the return costs 0.513300 m, leaving 0.286700 m forward. The straight displacement is 0.798189 m. The current drawing follows only 0.450000 m, leaving a gap of 0.348189 m. At 338.25 s a second change in bearing uses the same allowance but nets only 0.244035 m. A separate short-link control spends a partial return, then the exact remainder before moving forward. Reaching the origin and changing the target while staying on the same first link have separate controls. Neither of the recorded walks is evidence for the partial-return case.

| Second | Game rule, m | Game draw, m | Game gap, m | Trial rule, m | Trial draw, m | Trial gap, m |
| --- | --- | --- | --- | --- | --- | --- |
| 337.75 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | 0.000000 |
| 338.00 | 1.722601 | 1.000000 | 0.722601 | 0.798189 | 0.450000 | 0.348189 |
| 338.25 | 0.796975 | 1.000000 | 0.481351 | 0.244035 | 0.450000 | 0.129315 |
| 338.50 | 0.786423 | 1.000000 | 0.266065 | 0.799963 | 0.929201 | 0.000000 |
| 338.75 | 0.800000 | 1.000000 | 0.060914 | 0.798342 | 0.798342 | 0.000000 |

MEASURED: With 0.001 m tolerance, rule displacements over the per-step allowance number seven and four on the two original tapes, zero and zero in the trial. No change to top speeds. The 840 lit Statue body steps on the pass remained still. The independent observer and the night builder agreed to within 0.000001 m on the compared rounded readings. The two tape digests are `b84c78e71ebffe4a9e963e57ec8dc424b1a89dc9fec9218d8b067a2df097a58c` and `87bbdf33df3d4ca68419512fc1e9e482648cda6b5a2fcc1a5013c1dfeb860495`.

## Which nights change

MEASURED: The first comparison runs the frozen Round 15 code, the live game and the trial independently on seeds 0–199 for each player. Live and frozen match byte for byte in all 600 complete results. The trial changes 569 complete results. In 359 the win flag, catching creature or catch time changes, including 52 gained wins and 69 lost wins. The second comparison recounts both sets of 1,500 archived seeds per player and checks their first 200 against those reruns. It is not another 9,000 simulations.

| Player | Complete changes / 200 | Win or catch changes / 200 | Won in game / 1,500 | Won in trial / 1,500 | Change, points |
| --- | --- | --- | --- | --- | --- |
| careless | 177 | 162 | 70 (4.7%) | 62 (4.1%) | -0.6 |
| average | 198 | 118 | 821 (54.7%) | 783 (52.2%) | -2.5 |
| careful | 194 | 79 | 1,068 (71.2%) | 1,016 (67.7%) | -3.5 |

The three rate changes all fall inside the five-point band in [the gauntlet](../09-QA-GAUNTLET.md). That is different from reproducing the same nights. The isolated trial cannot be described as a cosmetic correction or an exact reproduction. Do not retune a player, maintain separate human and bot rules or count a different ending as a pass.

## What the guard actually sees

MEASURED: The public R89 check, redirected only to memory, passed for both rulesets on the same 40 average-player nights, seeds 1–40. No drawing exceeded 1.25 times top speed or moved during a sustained light hold. That check does not require the drawing to coincide with the rule position. With the trial rules, the Statue froze over 0.3 m from its rule position for 205 samples, against zero in the game.

| Seed | First and last lit samples | Time held | Gap at start | Rays reaching drawn root |
| --- | --- | --- | --- | --- |
| 29 | 597.75–634.75 s | 37.25 s | 0.350000 m | 149 / 149 |
| 36 | 337.50–350.75 s | 13.5 s | 0.596780 m | 51 / 54 |
| 36 | 380.75–381.00 s | 0.5 s | 0.350022 m | 2 / 2 |

The middle hold has three rays that reach the rule position but not the drawn root using the same light test. This is geometry, not an analysis of pixels. At seed 9, 306 s, the public interpolator reports 0.3000000000000007 m instead of 0.29999999999999893 m. A strict greater-than test explains 233 rather than 232 samples over 0.3 m. This sample is unlit. Keep the public reading and do not round before testing.

MEASURED: The eight R515c result files from the night builder were read as data and compared to their inventories and the independent path, drawing and outcome checks. The alternative drawing accounts for travel back along the old link. The independent check models its endpoints, not a second execution of that modified session. The table reports the Statue only. The distance columns refer to 338 s on the pass; the count columns refer to the 40 scripted nights.

| Change | Rule, m | Draw, m | Gap, m | Wins | Over nominal speed | Lit and over 0.3 m apart |
| --- | --- | --- | --- | --- | --- | --- |
| Neither | 1.72260 | 1.00000 | 0.72260 | 19 | 132 | 0 |
| Drawing only | 1.72260 | 1.00000 | 0.72260 | 19 | 146 | 0 |
| Rules only | 0.79819 | 0.45000 | 0.34819 | 17 | 38 | 205 |
| Both | 0.79819 | 0.79819 | 0.00000 | 17 | 0 | 0 |

The drawing-only change still leaves the 0.722601 m gap at this turn. It also increases the number of intervals over nominal speed on all three creatures, from 132 / 45 / 33 to 146 / 47 / 52, without breaking the higher R89 limit. Changing both parts fixes this one drawing gap but retains the changed rules. None of these tests makes a judgement about comfort.

MEASURED: A caught night hands off to the lunge on the first body step of the interval, not after all 15. In 7 of 8 free catches in the game and 7 of 12 in the trial, the root handed to the lunge is farther from the guard than the rule's touch radius. On the current game, seed 33, the Listener triggered at 0.729342 m and began the lunge at 1.933555 m. A projected centre is not the nearest point on a mesh. Hidden and entering catches use a shelter node and are not counted as free catches. R89 alone cannot establish fairness at contact.

## The tablet on the way down

MEASURED: R506. The independent check clips actual projected polygons in both eyes, then checks each painted rectangle as well as their union. In the 47 saved Antiquities draws with both boards, the key instructions cross the camera in all 15 rising and all 15 stationary high positions. On the way down the whole timer rectangle overlaps the tablet on step 7,204. On 7,205 the text box crosses the camera buttons by 128 and 350 square pixels. The next 14 draws are clear. The clock strip was culled on 7,214–7,219, wholly below both eyes.

MEASURED: With the two Storage grips the projected words meet the buttons in 7 and 9 of 17 draws. At the rail the warning crosses the picture on step 163, not the buttons. This matches VR 292's distinction. The bounds include gaps between letters. They are not counts of obscured ink. Reject a depth-only change: drawing the tablet in front would hide the timer. Keep [the previous fix to the feed](lead-1023-camera.md) distinct from this unresolved issue.

## The Listener in the lunge

MEASURED: R510. Compared the 88 saved Storage poses with the earlier [ear study](lead-975-ears.md) and replayed the 7,501-step [Antiquities sprint](lead-1024-sarcophagus.md). Both eye projections match every recorded head mask at the eight saved Antiquities steps. The night builder's estimates match all 16 ideal masks. A ray through the ideal head need not change the final colour at the edge of the image.

| Catch step | Left eye right edge: ideal mask | Changed there | Left eye top: ideal mask | Changed there |
| --- | --- | --- | --- | --- |
| +0 | 0 | 0 | 0 | 0 |
| +3 | 0 | 0 | 0 | 0 |
| +9 | 0 | 0 | 0 | 0 |
| +18 | 0 | 0 | 0 | 0 |
| +33 | 119 | 107 | 198 | 188 |
| +54 | 63 | 0 | 207 | 195 |
| +72 | 0 | 0 | 192 | 181 |
| +84 | 72 | 0 | 158 | 156 |

MEASURED: The two disputed right edges are +54 and +84 in the left eye. The mask reaches that edge but there are zero changed pixels there. The top still changes. Compare the nearest actor surface separately. For +0 through +84, both eyes of each room give 340 projections. At +24 the ears lie in frame but behind the head. Storage has a saved pose there. Antiquities +24 is a reconstruction with the original view held, not a new photograph. Both ears remain visible together only through +20 under this geometric test.

MEASURED: The smallest head clearances from the 0.05 m near plane are 0.094051 m in Antiquities and 0.092339 m in Storage, both at +28. Some jaw vertices are behind that plane at +54, but the surface test found zero lost visible samples over all 340 projections. That does not resolve the missing ears or framing. Do not pull the player's camera back, change the lens, or infer that an unseen surface should have been visible. The next creature pass must address the silhouette itself. No creature approval.

## Verification and recovery

MEASURED: [Repeatable checks](../../FLOWS.md#the-statue-turn-tablet-and-listener). No gameplay, scene, asset, input or configuration change. The return-first fixture is for measurement in a separate process only. No simulation result or alternate drawing is used for a screenshot. All three JPGs were inspected at full size and small size, including the joins. All nine source pairs and decoded delivery pixels matched. Preview 06 is the previous silent 26 s desktop edit, with a flashing light from 13 to 14.5 s. No new film render.

MEASURED: Minimum sampled free space through this cut: 2,103,108 KiB. Rechecked the earlier 87 job receipts. Verified 24 pushed objects, then all 142 objects of the four selected stores against the replacement with two digests and unchanged refs. These are overlapping maintenance counts, not additive. The ignored scratch clip was restored byte for byte after each temporary space reservation. Keep both recovery records and never write through shared files. Recheck the prior QA inventories against their own commits. Private delivery paths do not belong in this repository.

| Evidence | SHA-256 |
| --- | --- |
| R514 game comparison | `6e117c0a010b7708e022e047b61cedd2ed3aa6df064e7666fdd97066cecc3e8d` |
| Frozen night results | `adcc116f1c4e27e3161f1c41749b2a3a61d41b25c6458a2dd82429386bc2d79c` |
| 1,500 per player | `ca4ee9062197ea7e6e0b7508a36ca861e2329e6c6ce02312fd65ed2a47e51df3` |
| Owner data comparison | `b94aefc9ac2b8f3bada79f8b673cbd0242d0c6d2063e79c295b13e52157c38e7` |
| Handoff, game | `35f5decf3310344c477983b8b34d8b6851a72d13a462eb873cf8c7a1dc0472d1` |
| Handoff, trial | `cd082da0128a53988341414e198df44edef55a9441459e8909db6c2907eafe2f` |
| Tablet projections | `a04bef9388ac68895a497e01f228a3f88ba0942ee69781e16d7f01f16c6f336f` |
| Listener surfaces | `ad085fcbf3da93cb68db79b7fabdac78bf9621a00fa90a69a8d97a436c408efd` |
| Listener independent comparison | `afbf245746c77f76f87fc27e2bdc26ee5b184c30c082c096caeb9efff4c51745` |
| `ready408.qa` | `3533ff17e18fabf9c5c63e6e0ed68769da142ecf4f760d97630a49e986aaa07a` |
| `accepted405.qa` | `00f3e2e8a6bfe9e22156d817cedb830e45de5fb692c48d2ac46da05c3e893d65` |
| `proof319/record.json` | `9a9d179bfc603a705895305daf1cff357136fcebb4fab2d4fbf0ab21ac3c0476` |
| `preview319.json` | `ddbe0f108250ebba682a7bf261435bb4e5323b0707b57cb40c37a1c3cf7cf72c` |
| `packdocs409.json` | `33b75d56ee8a542bf0849c1199a911745a211f8aa5bf5f05b2edc9e96b43e292` |
| `docseries409.json` | `12bd90146cc3754f0d6ee9339a8f7e5eb2c0ab4935a7d6415410740d7273c7c0` |
| `space409.json` | `76f34cc40b07605ecfab8798aded195ecb9a202acc4e50ffa754268127c3921d` |
| `margin409.json` | `76f34cc40b07605ecfab8798aded195ecb9a202acc4e50ffa754268127c3921d` |
| `owner409-night.qa` | `a2327e8b31b223d233faf42cc62fef85c6109372a40a5575968db3469b409d02` |
| `owner409-follow.qa` | `ec2e3e94d46bcd6351879f3e91543618a16ec91b422cd40e38abbee25d22728f` |
| `owner409-rows.qa` | `b9edb4fe9c742aa33716c22754d33fee834703b908c6f04fc0d2ff84ecad8d5a` |
| `owner409-vr.qa` | `b8868438a682fddae973ba993b067e3f95550239d809ee1d2923d5a7551ef5f2` |
| `owner409-ears.qa` | `876ad150c1fa8fb7d04826d86f0f7012ce1c194e57f7b0f519d723c050b9892a` |
| `record408-statue-ward.qa` | `d1d80584ed09e84575c5cc7a1b8d6b106d8d03b6d51524de01024ed1d75e7174` |
| `record408-statue-dark.qa` | `33c1113b6a4762ca17ecd1239090f47cbf23878dc65ff304f9e2207b52e00f26` |

### Corrected checks

- `409tablet` exit 1. The clock strip drops out of the draw list on the final six steps. Check both eye projections are wholly below the viewport before omitting it. Log `a4bb52c67d51a2450613e07577d88be3b43c981b7fd69511382f5d7c82c5c041`.
- `409lowered` exit 1. The rail notice intersected zero button rows instead of the assumed one. Check the actual notice including its period. Log `5f3d6437ad73c964b02c9f0d1a799702f92cde830d5580611864797390d8cfac`.
- `409inkBlocks` exit 1. The explicit button intersection failed too. The notice crosses the camera picture instead. Both 409corners and 409returnAreas passed on the corrected bounds. Log `6dfe3123b4d73559b60ac4a8c97bc1c0cc9867ade06c62b29ce27fa2a11644b6`.
- `409census` exit 1. The player position used at cover is the shelter node, not the body between steps. Keep free catches separate. 409contactGame and 409censusExact passed. Log `77177df2ccc9ce0c1af281b21279b0f6acacc45451bfd0480aad06ab5de97a8f`.
- `409paired` exit 1. 232 versus 233: the analytic gap fell just below the exact 0.3 m boundary. Count actual interpolator results and retain that discrepancy. 409pairedExact passed. Log `f07e1333ac7bba3853c570902c02e3d9409318dd9dcd9667b30a6bdec58e389a`.
- `409eyes` exit 1. The final label was too long. Shortened it to “Caught / Top clipped” above the uncut eye pair. 409pictures, 409readEyes and 409signedEyes passed. Log `0bcb8489875d5f47ffc4e892cab597bbc5ec6b48011b4ff208a0f1f0df7410f8`.

## Next check

Follow seed 425 by stick from the office to the real Lobby fire panel when the alarm starts. Compare a continuous silence and reset with an early withdrawal and return. Verify the finger, both buttons, time retained, ring handoff, alert, door state and final clearance. Do not force the fault or put the player at the panel. Keep the earlier losses and the rejected controls. No fourth route to Storage. R506, R510, R512 and R515 remain open. UNKNOWN: physical headset timing and legibility, perception of a lunge, and the current hosted revision. Nothing here is a phase gate or a quality round.
