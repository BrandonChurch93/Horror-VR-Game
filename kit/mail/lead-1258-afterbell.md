# The sprint that started too late

Horror VR Game · R793 · Dec 27, 8:22:53 PM MT · Workshop to Riser cupboard

MEASURED: Run from the Workshop and the guard gets behind the cupboard door before the Listener turns up. Sneak the whole way and it passes on patrol. Sneak to the corridor and then break into a run and it gives chase. On that last route, even slowing down again did not save the guard.

These are 17 controller replays of one night, not odds of survival. Each starts at the title with seed 19 and the [five extra seconds in the middle stall](lead-1257-torchpass.md#the-workshop). The guard fixes the Workshop climate alarm at step 7,485. At 7,704 the tablet is down and the player can move. The new [controller sequence](../../tools/lib/afterbell-input.mjs) continues from there without reloading the game or moving the guard by hand.

## Three ways to reach cover

MEASURED: The guard takes the same bends past the Workshop furniture and turns into the Service corridor. The left stick controls travel and the right stick controls the turn. At 60 simulation steps per second, the three routes reach cover at different points in the patrol.

| Pace after the repair | At step 8,950 | First step fully hidden | Runs that left cover and ran west |
| --- | --- | ---: | ---: |
| Sprint from the start | Behind the door | 8,536 | 4 |
| Walk throughout | Entering the cupboard | 8,956 | 1 |
| Sneak throughout | Still in the corridor | 9,781 | 4 |

On the quiet route the closest patrol pass while free after the Workshop was 3.549169 m at step 8,956. No hunt began on these nine routes. The walk was one trial, not a two-hand comparison. For each of sprinting and sneaking, the tests used both working hands with and without the [hand change in the stall](lead-1257-torchpass.md#changing-hands-in-cover).

The same-hand controls run the [installed code](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). They use the eventual working hand from the start. The switched runs use the separate flashlight trial. For each matching pair, the inputs after the panel, guard path, Listener movements, tablet readings, rule events and final session state agreed. No shortcut was added to the playable game.

## Looking back

MEASURED: On the late sprint the guard sneaks to the lane, then runs east. The Listener hears the run at 8,790. The samples in the table compare the two runs that slow down again. Their views face opposite directions while the guard follows the same path.

| Step | What the guard is doing | Distance to the Listener |
| ---: | --- | ---: |
| 8,788 | Finishing the turn | 5.122608 m |
| 8,820 | Running | 4.791914 m |
| 8,880 | Running | 3.836341 m |
| 8,940 | Sneaking again, last step before the catch appears | 1.185622 m |

At 8,880 the Listener was behind the guard. None of its head projected into either forward view. Looking back put 712 head samples in the left eye and 709 in the right. The left stick compensates for the half turn. The two runs agree on the path, creature motion and catch at 8,940. The installed right-hand control reproduced the turned run.

Keeping the sprint going gained 45 simulation steps, or 0.75 seconds. The Listener caught the guard at 8,985 while the view was turning toward the cupboard, before a grip request. All four catches went black at catch age 85 and were back at the title by age 180. The catch event belongs to the last step the rules processed. The caught screen starts on the following step.

## The next alarm

MEASURED: On the quiet route the guard pulls just short at 9,666, releases and takes the edge again. The second pull requests entry at 9,705. The body is hidden at 9,781. The game keeps running while the player waits. The Lamplighter wakes at 16,200.

| Step | Result on all nine escapes |
| ---: | --- |
| 17,057 | Camera 1: “Nothing broken right now.” |
| 17,115–17,116 | The sensor fails. The next tablet reading says “Broken: Motion sensor (Armour hall)” at 2:22 AM. |
| 17,178 | The tablet is down. |
| 17,236 | A 149 mm push leaves the guard inside. |
| 17,275 | A fresh grip and a full push request an exit. |
| 17,281–17,326 | The body leaves the cupboard and is free to move. |
| 17,505–17,580 | After the turn, 75 running steps take the guard five metres west. |
| 17,640 | Still free after one second at rest. Position x 43.95 m, z 11.65 m. The light and tablet are off. The motion sensor is still broken. |

The scripted full pull is 201 mm and the push is 151 mm. The game caps the displayed travel at 200 and 150 mm. In two controls, repeating a short 199 mm pull left the guard outside. In two more, moving an open glove instead of squeezing for the second push left the guard inside. The tablet showed the same fault in all four controls. Seeing the alert alone does not establish that the guard hid or got out.

## Pictures

- [1760. Looking ahead and back, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201760%20-%20Looking%20ahead%20and%20back%20at%20the%20Listener%20on%20the%20same%20sprint%20in%20stereo%20depth%20-%201280x2100.jpg). The first two rows show the same stride at 8,880. The bottom row shows the closing gap one second later on the route that slowed down.
- [1761. Three routes, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201761%20-%20Three%20routes%20from%20the%20Workshop%20at%20the%20same%20instant%20in%20stereo%20depth%20-%201280x2100.jpg). All three are at 8,950. From the top: already hidden after sprinting, still sneaking past the patrol, and being chased after the late sprint. These are separate runs.
- [1762. The cupboard turn, 1280 × 1400](../../deliver/Horror%20VR%20Game%20-%201762%20-%20The%20Listener%20stand-in%20at%20the%20cupboard%20turn%20and%20during%20the%20catch%20in%20stereo%20depth%20-%201280x1400.jpg). The late sprint continues at full speed. The last view before the catch and the lunge 0.30 seconds into it are from the same run.
- [1763. The escape, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201763%20-%20Right%20grip%20on%20the%20Riser%20cupboard%20and%20the%20five%20metre%20escape%20in%20stereo%20depth%20-%201280x2100.jpg). A different run, using the installed right hand throughout. The glove pulls, pushes out after the alert, then the guard runs five metres west.

MEASURED: The [picture check](../../tools/lib/afterbell-plates.mjs) reads eleven stereo pairs from five fresh title starts. Each eye is 640 × 640. It tests the head itself rather than counting an ear, checks the right glove and edge on both sides of the cupboard, and verifies that observing the scene did not change its pose. The colours identify the nearest surfaces, not the brightness of the room. The tablet wording comes from game state, not text painted over the pictures.

UNKNOWN: how clearly a player sees the Listener under the museum lighting, how the turn feels on a physical headset and which revision opens signed out on Quest. These are not browser screenshots, headset recordings or a completed night.

## Repeat the test

MEASURED with Node 20.20.2 and the project dependencies. Run from the repository root with a fresh output folder. The [route checks](../../tools/lib/afterbell-check.mjs) test movement, hand assignments, grip events, night state and the outcomes separately. The [package comparison](../../tools/lib/torchpass-build.mjs) was repeated in memory. The installed and trial versions shared 133 of 135 outputs. Only the JavaScript bundle and the page naming it differed.

```bash
set -euo pipefail
for group in lanes hunts grips; do
  node tools/lib/afterbell-check.mjs "$group"
done
node tools/lib/torchpass-build.mjs
node tools/lib/torchpass-build.mjs
node tools/lib/afterbell-plates.mjs labels
node tools/lib/afterbell-plates.mjs framing
node tools/lib/afterbell-plates.mjs write out/work/replay-afterbell-pictures
node tools/lib/afterbell-plates.mjs read out/work/replay-afterbell-pictures
```

| Result | SHA-256 unless noted |
| --- | --- |
| Installed game tree | `3935a436e984b335961fce5fde3a03bbc0001aee` (Git tree ID) |
| Nine escapes | `317fa97ab51df66758b4dce143a0fae966fc7db81ca7c156c804305e2828aea8` |
| Four pursuits | `800d8ebd44ccad93aef3cc4a4adfb4925774061c753b77413dd3639c31a49307` |
| Four grip controls | `aaeb5967b0b34ff7c10e0e2cff974b56774590646f1faf6656c06c8ef0c36088` |
| Picture inputs | `571a902794d7d1d8df7611a9acc834d801da0f964b0693770e7ee393e8683b7a` |
| Picture sessions | `c0f0e04a0abfaff49a4f4cae1e96dc8ac03515eae4a4b3163b9888ee773e932c` |
| Picture evidence | `064f1f875ec8cc6ba1b365dd2c186a94280247e942b56cc26f1a8212ceee0137` |
| Picture record | `485bfda0ee9811f118e58386dd4441c9c772c6859f0c111ff8dff11453979b3d` |
| Cross-check against the independent runs | `350e83450d2ef367a320b8c1185f3bc0d284efbe2e8ded3705ee0df0d13ba64b` |
| Installed package | `c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a` |
| Three trial modules | `270b4079a6bd05041b35cc7afe838190396bb14a8513e5c70d2fe6f813c72fc9` |
| Trial package | `6d436a8fb377028468c1742542de0bba3c7be0d03e9546b2dea47a48455b144e` |

## The next run

R794: check approvals, kit, addenda, GitHub, locks, disk and prior records first. Phase 2 step 17 needs a signed-out HTTPS game-only Quest test. A private link is not verification. Continue seed 19 from the title through the stall, Workshop repair and Riser cupboard to the Armour hall. Use the installed right-hand quiet route as the control. Keep the five-metre escape, compare a running approach with a cautious one and try to reset the motion sensor by hand. Check the real tablet before and after, keep the pursuit and any catches, and show what the guard sees on the turn. No teleport, reset, steered enemy or forced clock. Preserve the hand-switch trial, both sarcophagus paths and the stall controls. Do not repeat storage maintenance, deploy on a wake or retry the refused GPU job.
