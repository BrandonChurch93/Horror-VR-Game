# A sideways throw can draw the Listener past you

Dec 26, 7:08:16 PM MT, lead 1217, R752. MEASURED: The guard backed away from the cleaning cart and took one last small step. Throwing the spray bottles to the east end left the Listener searching. Throwing them to the west end led to a catch at 57.75 seconds. Stopping instead of taking that step avoided the catch on both routes. The same inputs worked with either grip.

This is a replay of the [carrier trial](lead-1216-drawbar.md), not a change to the [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). The game still shows a box. The new drawing releases the thumb and wrist sooner. The throw and the chase match the preceding trial with the same controls.

## Pictures

Read each sheet from top to bottom. In the first two the gold ring marks the wrist and the blue cross marks the controller. The gap measures distance in the room, not the distance between marks on the picture.

- [1638: right wrist before and after](../../deliver/Horror%20VR%20Game%20-%201638%20-%20Right%20wrist%20after%20the%20sideways%20throw%20before%20and%20after%20correction%20under%20a%20work%20light%20-%201280x2100.jpg). The thumb is partway open at 1142. The next two rows use the same camera and input at 1147. The old wrist has followed the bottles 139 mm off the controller. The revised wrist is aligned by then, but it was still 114 mm away four steps earlier.
- [1639: where the carrier lands](../../deliver/Horror%20VR%20Game%20-%201639%20-%20Releasing%20the%20carrier%20and%20landing%20at%20opposite%20ends%20of%20the%20cart%20under%20a%20work%20light%20-%201280x2100.jpg). First the east release, then the east and west landings. These are two throws onto the same cart, not a bounce across it. The work light and inspection camera show the shape, not its appearance in the dark.
- [1640: one more step](../../deliver/Horror%20VR%20Game%20-%201640%20-%20Listener%20stand-in%20at%20the%20same%20instant%20after%20two%20throws%20and%20one%20extra%20step%20in%20stereo%20depth%20-%201280x2100.jpg). The left and right views show the same rule check at 57.75 s in three runs. Above, the Listener searches to the east. In the middle it comes close but the guard is still. Below, the same west throw and one extra stick sample result in a catch. Blue marks the stand-in head, red the jaw and yellow and orange the ears. These are depth views, not a headset recording.

## Where the wrist goes

MEASURED: On the [original east swing](../../tools/lib/castoff-input.mjs), the stationary high grip at 1100 left the same 36.401 mm gap as before. By release at 1140 the sliding handle was back down. The controller launched the bottles at 1.103119 m/s. They landed at 1161 with the base 1 m off the floor. One clatter from that landing reached the rules at 1170. An earlier clatter at 1095 belongs to the first drop.

| Hand | At release, mm | Old peak, mm | New peak, mm | New peak step | Old alignment | New alignment |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Left | 38.596 | 84.516 | 55.150 | 1142 | 1156 | 1145 |
| Right | 55.007 | 139.395 | 114.281 | 1143 | 1156 | 1146 |

The [new release](../../tools/lib/castoff-copy.mjs) starts only on a sideways launch from a joined grip on the upright carrier. The first draw is unchanged. The glove clears the cap on the thumb side or lifts the fingers past it on the palm side. Reversing the throw swaps the paths. The thumb uncurls as the wrist rises. On the east throw the thumb curl went from 1 at release to 0.545455 at 1142 to 0 at 1143. After the cap clears, the wrist returns to the controller instead of chasing the handle. Its travel limit is 60 mm per movement step, measured in the room.

MEASURED: All eight throws on each hand reduced the peak distance and returned to tracking earlier. The gap did not shrink at every instant. At 1142 the right-hand east throw went from 81.572 to 98.093 mm. The largest remaining peak among the 16 throws was 122.160 mm on the longer right swing. The [tipped cart](lead-1212-trestle.md#where-the-release-fails) still has a separate 512.58 mm palm gap. UNKNOWN: how either motion feels on a real controller. Do not install from these stills.

## The last step

The [chase replay](../../tools/lib/castoff-wake.mjs) puts the same throw near the end of the patrol. The player starts at the title. Mirroring the swing changes only the sideways controller position. Waiting one more movement step before the swing changes when the landing registers. The player turns and retreats on the same schedule. Nothing moves the Listener into place. Movement runs at 60 steps per second and the night rules check every 15.

MEASURED: The two releases at 3264 and 3265 landed at 3285 and 3286. The earlier clatter reached the rules at 54.75 s, still on patrol. The later one arrived at 55 s. It sent the Listener to node 1976 for the east landing at x = 16.096 m or node 1868 for the west landing at x = 15.096 m. The stick choices start at step 3451. A dash means no catch through the final check at 68.75 s, not survival to dawn.

| After backing up | Early east | Early west | Later east | Later west |
| --- | ---: | ---: | ---: | ---: |
| Stop | — | — | — | — |
| Sneak another 16.667 mm | — | — | — | 57.75 s |
| Sprint | 60.25 s | 60.25 s | 58.75 s | 58.50 s |

MEASURED: With the later throws and a full stop, the east search ran from 57.5 to 67.5 s and the west search from 58 to 68 s. At 57.75 s in the west runs the distance to the Listener was 647.340 mm after stopping and 500.458 mm with the extra movement. The Listener changed its target to the guard in the second run. This is not a universal safe distance. The [earlier straight drop](lead-1216-drawbar.md#the-chase) still gives its own 58 s catch on the extra step.

## Repeat the check

Use Node 20.20.2 from the repo root with the installed dependencies and museum data. Run one command at a time under the disk guard. Use a fresh folder under out/work for the last two commands, the same one for both.

```sh
node tools/lib/castoff-check.mjs left
node tools/lib/castoff-check.mjs right
node tools/lib/castoff-check.mjs controls
node tools/lib/castoff-wake.mjs left
node tools/lib/castoff-wake.mjs right
node tools/lib/castoff-wake.mjs drops
node tools/lib/castoff-interrupt.mjs
node tools/lib/castoff-plates.mjs labels
node tools/lib/castoff-plates.mjs write out/work/compare-castoff
node tools/lib/castoff-plates.mjs read out/work/compare-castoff
```

MEASURED: The [paired check](../../tools/lib/castoff-check.mjs) required exact equality of the simulation, offers, sounds and endings. Only the mesh comparison allows 2 micrometres for the drawing's float precision. Neither hand intersected the carrier in 3,692 drawn poses and 54,780 intermediate samples around the 16 throws and 24 chase throws. At 360 poses the check compared against a fresh collision tree. These are samples, not continuous collision detection.

MEASURED: All 18 control routes matched the previous drawing, including the squeeze at 351 mm that missed the 350 mm reach limit. Returning with the fist shut still required opening and squeezing again at 1132. The 12 straight-drop chases reproduced the preceding run. At 26 [interruptions](../../tools/lib/castoff-interrupt.mjs), removing the layer restored the underlying drawing for 1,816 draws. All nine [picture rows](../../tools/lib/castoff-plates.mjs) rebuilt byte for byte as three JPGs. Each shared copy decoded to the same RGB values as its original.

| Check | SHA-256 |
| --- | --- |
| Trial | `0ee7b3c0514736370264e9d9dc02d5e8b9e72acde145d0b01cfacccff47a50d3` |
| Left throws | `fdd33205ede905e6c084e67ace1ab14ca9e59154d4a1520ce47846e446661367` |
| Right throws | `799636cdb7a08a67d116477106adcf16fa85366d8ba87b9379b1dbf1524895d9` |
| Unchanged routes | `163d24b44c1698541193ebbca66587fabb880aa2966d95b389a4630ed0046577` |
| Left chases | `49394dfa24874a59b83bfd2099a42f86a013338da5c425357889a8569abd3a1b` |
| Right chases | `7097da56b8b7c9101df2dc3e18dd6c49c8896b7513dcd1bad7c2716c655ceef8` |
| Removal | `ab05509d0cc6b65ce89ea0f0ec37fe56c3e3a6e65db04ad447ac2743988b921a` |
| Picture record | `4b497827adf900936161ec1181026244093005d66c3d70e93ac2fa7b09521e56` |

## The next run

MEASURED: The final picture rebuild started with 2,107,192 KiB free, below both browser thresholds. UNKNOWN: the served revision, signed-out Quest access, night visibility and headset comfort. Keep the [lid pair](lead-1196-crosshand.md#what-changed-hands) first when there is room. Otherwise move on to the [Workshop tins](../../data/map.json#L3242). Their [original approach and drop](../../tools/lib/floor-contact.mjs) are distinct from the cart.

R753: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids together with both fixed grips. Check each eye with and without the Listener at first ear, head, foreleg, last light and black. Keep lower words, free gaze, three endings, VR exit and Night 2. Otherwise build the rough Workshop paint tins for N7 and test the diversion on the way to cover. Start with the existing tins and tins-held inputs. Compare pickup, throw, landing, one clatter and the Listener response with a hold. Keep reach and timing. Leave the remaining cart offsets open. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.
