# Five seconds under the sheet

Dec 23, 7:11:22 AM MT. Lead 1095, job 477, R626. MEASURED in emulated VR, seed 425, with the original stand-ins. The guard can survive the trolley, reach the breaker and finish the night without a jump in position. Checking the tablet too early or sprinting too soon after closing it gets the guard caught by different creatures. These are controller tests of the existing game, not new rules or a claim about every night.

## What the player sees

- [1220, the early tablet check](../../deliver/Horror%20VR%20Game%20-%201220%20-%20Early%20tablet%20check%20and%20the%20Lamplighter%20catch%20at%20the%20trolley%20in%20emulated%20VR%20-%201280x2100.jpg). Two faults on Camera 1, the Lamplighter waiting outside the sheet, then its face 0.60 s after contact.
- [1221, caught on the sprint](../../deliver/Horror%20VR%20Game%20-%201221%20-%20The%20Listener%20catching%20the%20sprint%20to%20the%20Plant%20room%20in%20emulated%20VR%20-%201280x2100.jpg). The last step before contact and two frames of the Listener's lunge, 0.15 and 0.30 s after contact. It closed from behind.
- [1222, the quiet route](../../deliver/Horror%20VR%20Game%20-%201222%20-%20Restoring%20power%20after%20the%20quiet%20exit%20and%20checking%20the%20remaining%20alarm%20in%20emulated%20VR%20-%201280x2100.jpg). The left hand at the lever, the change one body step later and the remaining motion sensor alarm. The timer crosses the glove. The new green indication occupies very few pixels.
- [1223, the last two repairs and the doors](../../deliver/Horror%20VR%20Game%20-%201223%20-%20Last%20keypad%20press%2C%20recorder%20restart%20and%20the%20front%20doors%20at%20dawn%20in%20emulated%20VR%20-%201280x2100.jpg). The fourth keypad press, holding Restart and the chain dropping at 6 AM. All three are from one fresh title start, not a continuation cut together from other runs.

Each row contains the two original 640 × 640 eye views. Captions are outside the image. The game is dark and the creatures are still placeholders. An object touching the image edge is not fully framed. A measured pixel change does not tell us if a player noticed it.

## What changed the outcome

MEASURED: all four short visits match the same [early approach](lead-1094-look-back.md#what-the-listener-heard), 361 input packets through body step 18,600. The guard takes the trolley's edge with the left grip, enters cover and waits. The Listener gives up at 292.25 s. These times are elapsed night seconds, not the clock shown on the tablet.

| Visit | First tablet check | Free of the sheet | Result |
| --- | ---: | ---: | --- |
| glare | 310 s | 314 s | The Lamplighter finds the hiding spot at 310.25 s and catches the guard at 314.75 s. |
| sprint | 326 s | 330 s | The Listener starts hunting at 331.5 s and catches the guard at 337.5 s. |
| sneak | 326 s | 330 s | The Listener gives up at 342.75 s. Power returns at 371.25 s. The motion sensor is still broken. |
| held | 326 s | 335 s | Five extra seconds under the sheet after the tablet check. The guard runs to the breaker. Power returns at 352.75 s. The motion sensor is still broken. |

MEASURED: the sprint and sneak share 21 recorded stereo views through step 20,113. The guard pushes 18 cm with a fresh left grip, walks the first metre out of cover and turns. On the sprint the Listener is visible earlier in the approach but ends up almost directly behind the guard. Its last pre-contact sample passing the contrast grid in both eyes is 20,025. The guard is caught at 20,251. After contact the grid first passes in both eyes at +9 steps. The head first clears the edges in both at +11. This is not a reliable last-second warning.

In the early route the Lamplighter passes the two-eye grid at step 18,780 and again just before contact. In a separate controller replay with the two early X presses omitted and the later tablet check kept, the Lamplighter does not find the guard there. The breaker is fixed at 331.75 s. That replay was not another headset capture.

MEASURED: in the quiet route the last red frame is 22,275 and the first green frame is 22,276. Across the whole left and right images the red counts go from 23,060 and 22,768 to zero. Green goes from zero to 24 and 1. On the delayed sprint the photos bracket the repair at 21,151 and 21,172. The recorded hand is still closed when the lever releases. The second photo is seven steps after the repair, not proof of its first bright frame. Both successful visits show only the motion sensor on the next tablet check. Open-grip controls neither leave cover nor complete a lever lift in place of a real grip.

## One continuous night

MEASURED: the fifth run starts from the title. Its first 537 input packets and 1,432 rule callbacks match the delayed sprint through step 21,477. The guard leaves the Plant room, walks to the Armour hall and presses 1, 5, 9 and Enter. Once the recorder fails, the guard walks back through the Sculpture court and holds Restart in the Security office.

| Fault | Break | Fixed | Logged work |
| --- | ---: | ---: | ---: |
| Plant room breaker | 282.5 s | 352.75 s | 3 s |
| Armour hall motion sensor | 26.25 s | 424.5 s | 4 s |
| Office recorder | 510.5 s | 541.5 s | 8 s |

MEASURED: the guard hides once. All three faults clear before dawn. The title reports: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.” Using the earlier target planes in a separate input replay misses the mounted keys. That control fixes only the breaker before the Lamplighter catches the guard at 515.5 s.

## Verification

[How to reproduce the checks](../../FLOWS.md#replay-the-escape-from-the-trolley). Game eba1dbeda718f15ee782dd6705612d5aa6355940, package 26be88b01e9b0c8a9be33d45c35907cfdb9a79d557fdaf835a8360e9a3e85431, unchanged runtime. The four short visits total 83,211 body steps and 5,550 rule callbacks. Of 173 stereo samples, 159 match after redraw. The other 14 are moving tablet images with one live reading each. No removal or restored-image claim for them. There are 620 image reads in total. Both assemblies of the four visits have digest f65a3283848e482a4e5a8e92dfaf5f0e56bc16d63dd4f5d5a3cfb09b3383d8bc.

MEASURED: full visit 2cb654dd1892062ff8428b093a899180ced299980b80a2cbf2e293a12b504dc4, report 7a2a22f6d53651d74a7ee8dfe0599f288ed4a5e05434b9e098b220ab35989962. The run records 43,186 body steps, 2,880 rule callbacks and 1,028 issued controller packets. The final planned packet is unused. Ten later display reads cover dawn through the return to the title. The recording host supplied a 40-pair image record. Seven originals were also decoded here, including the three used in 1223. Tests reject altered clocks, missing presses, false camera recovery and a missing report. This is not a continuous frame-rate test, a physical Quest test or a public playtest.

## Next playable step

MEASURED: all five visits give the same [panel bounds](../../src/xr/index.js#L750). Looking down 25 degrees at step 16,834, the top of the grip panel is 12.7% of the view height below the top edge. At 30 degrees down on steps 16,839–16,842, it extends 2.5% above the top edge in each eye. The text fits the panel. These are projected corners, not a picture of the lettering. No stereo photo was taken at these exact steps. UNKNOWN: which letters, if any, are cut off.

R627: check and correct the H9 grip panel at the top of both eye views. On the seed 425 approach, capture the actual letters first at step 16834 and steps 16839–16842, including the left grip at 16840. Distinguish a clipped blank margin from cut text. Keep the real hand target and both pursuers in view wherever they were visible. Compare the normal and changed views, including a grip miss and a right-hand approach. Hand any game change to the VR owner. Check that entry, the 18 cm push, both catches and the route to dawn still work. No forced turn, change of enemy timing, light increase or teleport. If the lettering cannot be kept clear within the trial limit, record it and move on to the breaker countdown crossing the glove in 1222.

UNKNOWN: whether the warning from behind is useful to a player, whether the tiny green change can be distinguished comfortably on a headset, and signed-out Quest access. No quality pass, release, title choice, balance change or film approval follows from this test.
