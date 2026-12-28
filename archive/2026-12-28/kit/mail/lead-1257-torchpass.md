# Waiting out the Listener

Horror VR Game · R792 · Dec 27, 7:35:41 PM MT · Restrooms to Workshop

MEASURED: Leaving the middle stall immediately got the guard caught, even on tiptoe. Waiting five more seconds, sneaking past the patrol and then running part of the way let the guard reach the Workshop. The guard fixed the climate alarm with the opposite hand from the one that opened the stall. Waiting fifteen seconds got the guard caught again.

This is a controller trial, not a release. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) here means the last integrated code. In that version the player can change flashlight hands at the title. The [trial](../../tools/lib/torchpass-game.mjs) also makes that Settings choice available while fully hidden, with the tablet down and both hands empty of other objects. The night does not pause. No menu opens.

## Changing hands in cover

MEASURED: Each replay starts at the title on Night 1, seed 19. The climate alarm breaks and the Listener wakes at step 1,800. The guard takes the [quiet path past the dryer](lead-1253-baffle.md#walk-back-to-the-middle-stall) and pulls the outside handle 201 mm. The exit push is 151 mm. These are the unmodified strokes, not the [entry](lead-1255-vernier.md) or [exit](lead-1256-pushbar.md) rounding trials.

| Simulation step, no extra wait | Input and result |
| ---: | --- |
| 3,298 | The outside pull requests entry. |
| 3,375–3,376 | The night records hiding, then the body is inside the stall. |
| 3,388 | After a neutral reading, press the upper button on the free hand: Y on the left or B on the right. The trial changes the flashlight setting once. |
| 3,389 | The hand roles, mirrored gloves, exit grip and prompt agree on the next reading. The player stays in place. |
| 3,426–3,439 | Squeeze with the newly free hand and push. The trial records one exit request. With the same inputs, the installed guard stays inside. |
| 3,451–3,496 | The body starts to leave, then moves freely. |
| 3,525 | The guard is back at the starting point for the walk or sprint. |

The [input recording](../../tools/lib/torchpass-input.mjs) fixes the stick path, hand positions, button edges and head turns before play. The left stick still moves and the right stick still turns. The [replay](../../tools/lib/torchpass-play.mjs) checks that the same night and session survive each step. It never sets the guard's position, steers the Listener or fills in repair progress.

MEASURED: 22 hand runs covered both directions. Holding the button changed hands once. Two distinct presses switched back. Refusing a save left the new setting usable but marked it unsaved. With the tablet up the upper button changed Camera 1 to Camera 2 instead. In one stress run per starting hand, 53 tagged readings challenged the shortcut, including missing grip poses, held buttons on return, a partial squeeze, a tilted stick and actions between simulation steps. They did not change hands before the deliberate press. Those readings are not 53 separate playthroughs.

## The pursuit

MEASURED: The wait is extra time in the stall, before squeezing the inside grip. Times use 60 simulation steps per second. A rule event is numbered for the step it processes. The body can show the result one step later. The tests compare specific routes on this night, not a universal safe waiting time.

| Extra wait | Start | First hunt step after leaving | Outcome |
| ---: | --- | ---: | --- |
| 0 s | Sprint | 3,540 | Caught at 3,585 after 61 running steps. |
| 0 s | Sneak | 4,035 | Caught at 4,050 after 526 sneaking steps. |
| 5 s | Sneak | None through the check | Climate alarm fixed at 7,485, or 124.75 s. |
| 10 s | Sneak | None through the check | Fixed at 7,785, or 129.75 s. |
| 15 s | Sneak | 6,960 | Caught at 6,975 before the repair. |

The guard also looked left 55 degrees while sprinting and right 63 degrees on the quiet start, looking down 14 degrees in both. Stick input compensated for the turns. Each turned run matched the corresponding forward run for Listener motion, contact, final session state and catch sequence. The last stride in picture 1758 is still in the night. In the catch checks the view was not black at age 84, was black at 85 and had returned to the title by 180.

## The Workshop

MEASURED: After the five-second wait the guard moved 61.65 m on the sticks, with 2,811 sneaking steps and 222 running steps. The closest recorded patrol pass after the guard was ready was 3.000001 m at step 3,924. No hunt started during that route. Both hand changes matched the installed runs that used the repair hand from the start, including the path, gaze, Listener motion, rules and final session state.

Hold Reset, release it, take the dial, turn the wrist a quarter turn and let go. The night registered the fix at 7,485. The light showed green at 7,486. Camera 1 reported “Nothing broken right now.” at 7,533 and 7,563. With the wrist still, the same path left progress at 3.25 of 5, the fault listed and the camera obscured by haze. At step 7,704 the successful run was still live in the Workshop, with the tablet down. It had not reached dawn.

## Pictures

- [1757. Exit grip, 1280 × 1400](../../deliver/Horror%20VR%20Game%20-%201757%20-%20Changing%20flashlight%20hands%20and%20moving%20the%20exit%20grip%20inside%20the%20stall%20in%20stereo%20depth%20-%201280x1400.jpg). Same pose and step 3,410. The green bar is on the left in the installed game and on the right in the trial. Its centre moved 30 cm. The camera did not move.
- [1758. Sprint, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201758%20-%20The%20Listener%20stand-in%20closing%20in%20on%20the%20sprint%20out%20of%20the%20Restrooms%20in%20stereo%20depth%20-%201280x2100.jpg). At quarter-second intervals the Listener stand-in closed from 5.347876 to 3.256253 to 1.226242 m. Its head shows in both eyes at all three samples, low in the last view. This is the failed route.
- [1759. Reset and dial, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201759%20-%20Right%20glove%20at%20the%20Workshop%20reset%20and%20dial%20after%20waiting%20in%20the%20stall%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). A separate run with the extra five seconds in cover. Each eye shows its central 160 × 160 samples at four times size. The right glove is on Reset at 1.25 seconds of progress and over the dial at 4. The signal turns green after the wrist turn.

MEASURED: Eight pairs of 640 × 640 depth samples, flashlight off. The three picture runs share 495 input packets through 3,410, including startup. The [picture test](../../tools/lib/torchpass-plates.mjs) colours the nearest surfaces for inspection. It does not reproduce lighting, text, fades or a headset view. The work-hand mesh keeps its role name `hand: left` when mirrored onto the physical right hand. The test checks both the assignment and the cropped glove.

UNKNOWN: visibility under game lighting, how the shortcut feels on a physical headset, whether players will discover it, and which revision a signed-out Quest can open. The private game and Preview 06 do not prove that last step.

## Repeat the test

MEASURED with Node 20.20.2 and the existing dependencies. Run from the repository root with enough free space and a fresh output name. The [checks](../../tools/lib/torchpass-check.mjs) cover 34 title starts in three groups. The [build comparison](../../tools/lib/torchpass-build.mjs) runs in memory twice. Only the bundle and the page naming it differ from the installed package. The other 133 of 135 outputs are identical. JavaScript grew from 1,409,752 to 1,410,708 bytes.

```bash
set -euo pipefail
for group in hands chase work; do
  node tools/lib/torchpass-check.mjs "$group"
done
node tools/lib/torchpass-build.mjs
node tools/lib/torchpass-build.mjs
node tools/lib/torchpass-plates.mjs labels
node tools/lib/torchpass-plates.mjs framing
node tools/lib/torchpass-plates.mjs write out/work/replay-torchpass-pictures
node tools/lib/torchpass-plates.mjs read out/work/replay-torchpass-pictures
```

| Result | SHA-256 unless noted |
| --- | --- |
| Installed game tree | `3935a436e984b335961fce5fde3a03bbc0001aee` (Git tree ID) |
| Hands, 22 runs | `ee94597805eb792aea735faffcb8f5a1275df0b832645c2695ad22aab47803c8` |
| Pursuit, 5 runs | `770010bbe9c352f3f35f5f618a41c4646c2b5f6aeec9cdfddcc3874aca2b2830` |
| Workshop, 7 runs | `ee31d3f1e391781d9681de595bc33f5431f1fa04cdbd344ee9b0ceeb4de4435d` |
| Common input | `c6afb05b225c4defce933bb60f4182d3506fd578646b5f8153bb423987d6b858` |
| Picture sessions | `88706f790b6d41ae3297dbe6c141b6d70511a89bc8a8e72d18e9778b59e33534` |
| Picture evidence | `5a943ac5dec71792bb6a6004125b08ac1fce296fbc4b0c6c934cbe1673c82ef8` |
| Picture record | `77691a6c6d54da1095ca157e735fd558e6727d9ac92465805b6477a158265e5f` |
| Installed package | `c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a` |
| Three trial modules | `270b4079a6bd05041b35cc7afe838190396bb14a8513e5c70d2fe6f813c72fc9` |
| Trial package | `6d436a8fb377028468c1742542de0bba3c7be0d03e9546b2dea47a48455b144e` |

## The next run

R793: check approvals, kit, addenda, GitHub, locks, free space and the previous records. Phase 2 step 17 needs a verified signed-out HTTPS game-only Quest playtest. A private link is not proof. Continue the same seed 19 night from the title through the five-second wait and the Workshop fix, then leave the panel and reach the next live alert. Use the sticks and real inputs, no reset, teleport, moved enemy or forced clock. Compare a sprint and a cautious route to cover. Keep the pursuit in view on a look back, keep any real catch and test that an escape still lets the guard act. Use the installed same-hand route as the control. Preserve the switch trial, both sarcophagus paths and the earlier stall results. Do not run another rounding study, deploy on a wake or retry the refused GPU job.
