# Keep the trolley instructions in view

Dec 23, 7:53:07 AM MT · Lead 1096 · Job 478 · R627 · Status 388

MEASURED in Quest 3 emulation: when the guard crouched and looked down at the trolley, both lines of the hiding instruction could disappear. The new build keeps the words above the grip without moving the hand target or steering the view. The chases still punish exactly the same two decisions.

## What the player sees

- [1224, looking down 38°](../../deliver/Horror%20VR%20Game%20-%201224%20-%20Trolley%20instructions%20before%20and%20after%20looking%20down%2038%20degrees%20in%20emulated%20VR%20-%201280x1400.jpg). At the same left squeeze, the old view has no text in either eye. Both lines now fit above the grip.
- [1225, looking down 30°](../../deliver/Horror%20VR%20Game%20-%201225%20-%20Left%20grip%20at%20the%20trolley%20before%20and%20after%20looking%20down%2030%20degrees%20in%20emulated%20VR%20-%201280x1400.jpg). The previous recording appeared to show clipping, but the part missing was transparent. The words now sit farther from the edge.
- [1226, holding early and taking a fresh grip](../../deliver/Horror%20VR%20Game%20-%201226%20-%20An%20early%20squeeze%20and%20a%20fresh%20right%20grip%20followed%20by%20the%20view%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg). These are two attempts. The first stays outside with a yellow handle. In the second the right grip takes the edge, then the corridor is visible from under the sheet.
- [1227, standing up again](../../deliver/Horror%20VR%20Game%20-%201227%20-%20Standing%20up%20at%20the%20trolley%20and%20the%20Listener%20stand-in%20ahead%20in%20emulated%20VR%20-%201280x2100.jpg). The two full stereo rows come from the same instant of the sprint route. The last row enlarges a 160 × 160 region of each eye four times without brightening. The Listener is in front of the guard but is still hard to distinguish from the furniture.

## Which pixels were missing

MEASURED: the two lenses each cover 640 × 640 pixels. The table gives the upper edge in pixels from the top of each eye. A negative position is outside the view. The outline includes even partially covered ink, not just the light strokes. The old and new measurements below use the left grip and match in both eyes.

| Looking down | Body step | Old panel | Old outline | New panel | New outline |
| --- | --- | ---: | ---: | ---: | ---: |
| 25° | 16834 | 81.217 | 99.728 | 125.430 | 142.230 |
| 30° | 16839–16842 | −15.683 | 8.134 | 84.929 | 103.722 |
| 31° | 16834, steeper take | 24.401 | 46.293 | 76.218 | 95.488 |
| 38° | 16839–16842, steeper take | −126.480 | −93.472 | 7.715 | 31.329 |

MEASURED: read the game's own text surface and project each occupied strip through each lens. Redraw without the prompt at the frozen pose, restore it, then repeat for the handle, the observed glove and each pursuer. At 38° on step 16840, removing the old prompt changed zero pixels. Removing the new one changed 8,749 left and 8,740 right. Neither the grip nor the observed glove shared changed pixels with the new lettering. Neither pursuer contributed to these downward views, so they cannot prove visibility during the chase.

MEASURED: “hand: left” names the working glove. With a left flashlight, [controller roles swap](../../src/xr/input.js#L135) and [the working glove is mirrored](../../src/xr/hands.js#L350). The recorded transform changed sign only in the right-grip take. Its origin was 1.473 mm from the grip target at step 16840 in either hand. The early squeeze arrived at the same position but did not take the handle. The check distinguishes location from a fresh squeeze.

## The fix and its limits

The [VR code](../../src/xr/words.js) only applies a vertical limit when the game reports an open H9 hiding place in focus and the player is free. The [limit](../../src/xr/numbers.js) is 0.40 m either side of the usual height, 0.38 m below the eye, with the existing floor. Under cover the old placement still applies. The trigger, sticks, enemy logic, lighting and other hiding places have not been changed.

MEASURED: the stick crouch took the eye from 1.62 to 1.00 m. The panel used to stay at 1.24 m. It now reaches 1.02 m. Standing back up at step 19877, 331.25 s into the night, moves the prompt from 0.62 to 0.84 m. The two images differed only in rows 510–604. Of 9,109 changed pixels on the left and 9,153 on the right, none touched the Lamplighter (21 and 28 contributing pixels) or the Listener (1,811 and 1,847). The actor differences and the entire enlarged area match the old image exactly. This is one tested view. It is not a pass for recognizing a threat or noticing a catch from behind.

## Outcomes on the same night

MEASURED: seed 425, original and new packages. The left, right and steep approaches each recorded 361 observations, 1,240 rule callbacks and 26 stereo samples per version. The held miss recorded 328, 1,130 and 25. Fresh grips each gave one pulse at 16840, entry at 16846 and hiding at 16926. An early held grip gave no pulse and stayed outside through 16942. In the old steep take the initial title clock was 179 instead of 119 and gloves were already loaded. All takes had gloves by the next observation. Compare times relative to the title, never by skipping game steps.

| Choice | Observations | Rule callbacks | Stereo samples | Result in both versions |
| --- | ---: | ---: | ---: | --- |
| Check the tablet early | 421 | 1,260 | 40 | Lamplighter catches the guard at 314.75 s |
| Check later and sprint immediately | 461 | 1,351 | 51 | Listener catches the guard at 337.5 s |
| Stay under cover five seconds longer, then run | 1,038 | 2,880 | 40 | Three repairs, dawn at 719.75 s and the title screen |

MEASURED: both exit control replays measured the same 180 mm hand motion. The early check ends in a catch before a successful escape. On the winning path the breaker counted at 352.75 s, motion sensor at 424.5 s and recorder at 541.5 s. All three visits retained identical rule events, including sound requests. The late run is a continuous title-to-title test, not a splice. No gameplay or sound quality score follows from matching events.

## Verification

MEASURED: the VR owner's three blobs made owner d7c3f5b457d5b0bde75c6236a46bc62e403f2310 and merge 82062729abb76b7ba434927c8c964806331dce8a, tree 1a923f555f2be1ef76e9d656fea0d52457414b1a, on records 4037e9e741653a14c4ae4dbc015fd4e492450254. The isolated and installed packages match: 132 entries, manifest 9e479145505b8bba0b2e6ff2454644bbb6c58bdd23c8a079d6d3f05347dcd62f, script b27a3d77e33183d2320290da54f5a4f18f13c921be51c1932ac3885800393bf9. Compared with eba1dbeda718f15ee782dd6705612d5aa6355940 the 130 files other than HTML and the bundled script did not change. The [replay](../../FLOWS.md#replay-the-trolley-grip) describes both roots and the stereo checks.

MEASURED: 23 approved files, 18 VR board checks and 339 hand checks passed. The five Film test frames matched in normal order, reverse and on new pages. Keyboard walk, autopilot, capture, forced faults and opening the compiled client in the Security office passed. Simulator win rates over 1,500 nights per style were unchanged at 4.7%, 54.7% and 71.2%. All 600 comparisons against the frozen simulator matched using the same distance table. No physical Quest, release, full film render, sound mix or quality round.

## Next playable step

MEASURED in [the earlier picture](lead-1095-five-seconds.md#what-the-player-sees): the timer falls across the glove at the breaker. The unaltered sneak recording shows “Lift the lever with your left hand (0.3 s)” at game time 371 s. The next recorded body step shows the repaired state at 371.25 s.

R628: keep the Plant room breaker countdown clear of the working glove. Start from the seed 425 sneak route in 1222. At step 22275 the left glove holds the lever and the instruction has 0.3 s left. Check the restored signal at 22276 and the remaining motion sensor alert on the tablet at 22567. Compare actual lettering, glove, lever and enemy pixels in both eyes with the same sticks, grip and lights. Check the other hand and a release before completion. If the overlap is real, ask the VR owner for a local correction. Keep paid work, enemy timing, the 18 cm trolley push, both catches and the three-repair win unchanged. No automatic turn, brightening or teleport. Respect the trial limit and move on if it fails.
