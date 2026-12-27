# The Listener hears the bottles hit the cart

Dec 26, 5:10:31 PM MT, lead 1213, R748. MEASURED: In the trial, the bottles land on the cart and can be picked up straight away. The clatter draws the Listener. Stopping let the guard escape, but backing up another 16.7 mm led to a catch. The [playable build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still uses the box. I kept this test separate because picking the bottles up from above still makes them jump.

## Pictures

Read each picture from top to bottom. The first three use work lights and inspection cameras. The last shows the stand-in in both eyes using depth, not the light in the game. These are stills from scripted controller runs, not recordings of a headset.

- [1622: let go, then grab again](../../deliver/Horror%20VR%20Game%20-%201622%20-%20Releasing%20the%20bottles%20into%20the%20cart%20or%20onto%20it%20and%20gripping%20again%20under%20a%20work%20light%20-%201280x2100.jpg). The cutaway colours the part below the cart top red. In the middle, the same release at step 1012 puts the base on the cart. At the bottom the left glove has taken it again at 1013. The carrier has not moved.
- [1623: the high pickup still jumps](../../deliver/Horror%20VR%20Game%20-%201623%20-%20High%20drop%20onto%20the%20cart%20and%20the%20jump%20to%20a%20still%20glove%20under%20a%20work%20light%20-%201280x2100.jpg). The closed glove misses during the fall at 1077. It is still empty when the bottles land at 1083. Opening and closing it again at 1100 lifts the base from 1 m to 1.204142 m before the hand moves.
- [1624: on the tipped cart or past its edge](../../deliver/Horror%20VR%20Game%20-%201624%20-%20Tipped%20cart%20set-down%20and%20a%20separate%20drop%20past%20the%20edge%20under%20a%20work%20light%20-%201280x2100.jpg). The right glove lets go at 1012 with the load sideways at 0.70 m. The other two views belong to a separate release past the rim. At 1089 the load is already below the top. At 1099 it is on the floor and the grip works again.
- [1625: two stops one step apart](../../deliver/Horror%20VR%20Game%20-%201625%20-%20Listener%20stand-in%20after%20the%20cart%20clatter%20with%20two%20stops%20one%20step%20apart%20in%20stereo%20depth%20-%201280x2100.jpg). Above, both attempts have the same last view. The two lower pairs show different endings at 58.75 s with the same gaze. The Listener is still searching in the middle and has caught the guard at the bottom.

## Where the bottles land

MEASURED: The [last grip trial](lead-1212-trestle.md#where-the-release-fails) held up the drawing while the item fell. The [new copy](../../tools/lib/setdown-copy.mjs) removes that drawing override. It gives only the spray bottles a [one-way contact with the cart](../../tools/lib/setdown-deck.mjs). Nothing turns the top into a floor for the guard.

The contact uses the upright cart in the map or the fallen cart in the room. A still low release preserves the support point. A moving hand gives up the offset as it travels. During a fall, the test checks where the downward path crosses the top, not just where the step ends. An upward crossing or a miss past the rim is not a landing. The existing landing routine still sends the noise. The item stays marked as moved so that replacing it does not reset the original bump.

MEASURED: On the recorded approach both the body and the controller first offered the item at the landing step. In the unmodified game, opening the glove at 1012 gave a floor landing and first offer at 1033 and a clatter at 1035. Here are the [paired tests](../../tools/lib/setdown-check.mjs) with support. The steps are movement steps at 60 per second, with a rule update every 15.

| Movement | Let go | Landing and first offer | Clatter | What the player can do |
| --- | ---: | ---: | ---: | --- |
| Still over the cart | 1012 | 1012 at 1 m | 1020 | Take it at 1013 or wait until 1061. |
| Still after tipping the cart | 1012 | 1012 at 0.70 m | 1020 | Pick it back up sideways at 1052. The bump at 885 was separate. |
| Slide the low hand sideways | 1072 | 1072 at 1 m | 1080 | Leave it where the hand moved it. |
| Drop it from above | 1072 | 1083 at 1 m | 1095 | A squeeze in flight does not become a grab on landing. |
| Drop from above the fallen cart | 1072 | 1089 at 0.70 m | 1095 | Land upright on its side panel. |
| Lift beyond either rim | 1072 | 1099 on the floor | 1110 | Retrieve it from the floor. |

MEASURED: When two releases came at 1012 and 1014, the game sent two distinct landing events at 1020. A single release sent one event even when the glove took the item again before the next rule update. These are events, not a judgment of the sound mix.

## One more step

MEASURED: On the [later approach](../../tools/lib/setdown-listen.mjs), the guard waited until the Listener was awake, then took the bottles at 3334. Keeping the grip closed left it on patrol. Releasing at 3352 sent it to the cart. It hunted the noise at the same map point, 2088, in both versions. Landing on the cart instead of the floor moved the clatter from 56.25 to 56 s and the search from 58.5 to 58.25 s.

Both retreats use the same gaze and hand positions. At step 3496 the left stick is either neutral or still tilted at 0.42 for that step only. This moves the guard from x = 14.016667 m to 14 m at z = 11.25 m. Neither run takes a shortcut through the map.

| Last backward step | Unmodified game | Cart support trial |
| --- | --- | --- |
| 3495 | Listener gives up at 68.5 s | Gives up at 68.25 s. No catch through the last rule at 68.75 s. |
| 3496 | Caught at 58.5 s | Listener turns on the guard at 58.5 s. Caught at 58.75 s. |

The top row of 1625 is drawn at 3495, before the rules consume that step. It still shows the hunt at rule time 58 s. The two outcomes are drawn at 3526 after rule step 3525. Each eye contains part of the head in these samples. UNKNOWN: what a player could make out in the real light or between them. The 16.7 mm difference applies to this recording, not to every encounter.

MEASURED: The [original throws](lead-1211-caddy.md#throw-wait-or-run) still left the glove at 3369 and hit the floor at 3410. At 57 s the Listener hunted the landing down the corridor at 2219. Sprinting drew it to the guard for a catch at 58 s. Waiting let the guard take the load again at 4682.

## What still fails

MEASURED: There were 49 isolated surface and contact checks, 24 paired replays per glove and four further pairs per glove with the Listener awake at the cart. In the 48 cart comparisons, 30 trial summaries matched the unmodified game exactly. All 34 older controls matched their earlier summaries. The [seven new input sequences](../../tools/lib/setdown-input.mjs) per glove and two older over-cart releases per glove changed the expected landings.

Per glove, the 24 cart trials covered 52,110 movement steps, 3,485 rule updates and 9,617 draws. Of the latter, 2,847 showed the moved item free of the hand, including 431 airborne and 323 resting on the cart. The lowest vertex and horizontal centre agreed with the physical location within 0.000002 m at those samples. The sampled glove and carrier checks reported no penetration. This does not prove clearance between samples.

MEASURED: With a fresh high grip, a stationary hand still pulls the carrier up 204.142 mm in one step. The comparison of free objects ends when the hand takes one. It cannot excuse that jump. The [earlier tipped grip offset](lead-1212-trestle.md#where-the-release-fails) of 0.51258 m is also open. Do not solve either by widening reach, moving the player, concealing the pickup or changing the clock.

## Repeat the check

Use Node 20.20.2, the installed game revision and its museum inputs. Run these separately from the project root under the disk guard. Use an unused directory for the [pictures](../../tools/lib/setdown-stills.mjs). The read command rebuilds the same runs from the title and compares every output byte.

```sh
node tools/lib/setdown-check.mjs surface
node tools/lib/setdown-check.mjs
node tools/lib/setdown-listen.mjs
node tools/lib/setdown-stills.mjs labels
node tools/lib/setdown-stills.mjs write out/work/compare-setdown
node tools/lib/setdown-stills.mjs read out/work/compare-setdown
```

MEASURED: The independent picture rebuild and the check against the four delivery originals matched. The seven runs provided twelve different rows. The signed copies also decoded to the same RGB values.

| Check | SHA-256 |
| --- | --- |
| Surface cases | `ecd8c0c107019e65b0b0b68d3c52c5a403e927a6f5ea4c244b0545fbbcfc57f7` |
| Left glove | `8549b6abcec512b67706996fa4750f011a661e0cccb35175d4bd2876eabf60f8` |
| Right glove | `f49725567b0f74c1afcb73bbb1bcc1d552aec2455e0c68ea4944b817a5632a34` |
| Active Listener comparisons | `3ef9bf3d37c512343f779395eb6ea61a62506e6369960015e8c6827b20726c5f` |
| Picture record | `4460be3fc9f7ebe9557b415b9750a368d8a79296c9ed1159f12a0295d05c9759` |

## The next run

MEASURED: The final rebuild started with 2,110,088 KiB free, below both browser thresholds. UNKNOWN: live preview revision, signed-out Quest access, headset speed, tracking comfort and the appearance of this interaction in game light. Keep the [paired lid recording](lead-1196-crosshand.md#what-changed-hands) first when space permits.

R749: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in one browser. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise tackle the 204 mm jump on a fresh grip above the cart in an isolated test. Compare first contact, the empty closed glove, opening, the next squeeze and lifting with each hand. Keep the two original throw routes, single landing per release, reach, stick inputs and both retreat outcomes. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.
