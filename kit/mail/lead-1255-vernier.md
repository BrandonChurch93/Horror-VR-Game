# Getting into the middle stall with either hand

MEASURED: The installed game ignored the right hand at a 200 mm pull. The trial registered it on all four approaches. Sneaking or walking wide let the guard hide. The Listener caught the guard on the close walk and the sprint. No change to the playable game. The guard has to reach cover before the Listener gets there. Registering the pull starts entry, not protection.

## Four ways past the dryer

MEASURED: on [the same walk back to the middle stall](lead-1253-baffle.md#walk-back-to-the-middle-stall), the change is confined to four of 24 approach pairs. The other 20 replay results match exactly. These are Night 1 controller simulations at 60 steps per second, seed 19, not recorded headset play.

| Final approach to the dryer | Noise and pursuit | Right hand at 200 mm, installed | Right hand at 200 mm, trial |
| --- | --- | --- | --- |
| Walk to 899 mm | Dryer and hunt at 3,180 | Outside | Caught at 3,315 |
| Walk to 901 mm | Neither event | Outside | Hide at 3,375 |
| Sneak to 899 mm | Neither event | Outside | Hide at 3,375 |
| Sprint to 899 mm | Hunt at 3,165, dryer at 3,180 | Outside | Caught at 3,315 |

The [paired replays](../../tools/lib/vernier-game.mjs) use the same stick and controller inputs on both sides of each comparison. With the flashlight in the other hand, the guard squeezes at 3,285, pulls to 199 mm at 3,297, reaches the requested stop at 3,298 and releases one step later. Neither hand enters at 199 mm. Both enter at 201 mm. At 200 mm the left already worked. The right now gives the same body, view, rule and ending records as its 201 mm control.

MEASURED: [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96), 93,084 steps, six catches, six hides and twelve misses. Trial, 91,584 steps, eight of each. The two additional catches end the night step count at 3,316 instead of 4,066. A miss leaves the guard outside at the end of the test. It is not an escape or a win.

## Why the right hand missed

MEASURED: the [original stop](../../src/xr/way.js#L282) tests the world position of the hand against the handle at rest. Converting the simulated controller positions to single precision put the two 200 mm pulls on opposite sides of that stop. The local grip and the origin of the controller's pointing ray also move by slightly different reported amounts.

| Reported distance at the nominal 200 mm pull | Left, mm | Right, mm |
| --- | ---: | ---: |
| World grip from the rest plane | 200.0000191 | 199.9999595 |
| Local grip from the squeeze | 200.0000477 | 199.9999881 |
| Local ray origin from the squeeze | 200.0000179 | 200.0000179 |

The [trial rule](../../tools/lib/vernier-stop.mjs) applies only to entry at H23. The normal grip and hold tests come first. A new squeeze must be on the rest plane at the precision of the reported axis. The rig, wrist and transverse coordinates must stay fixed throughout the pull. The grip must reach the single-precision endpoint calculated from the squeeze, and the reported ray origin must travel the full 200 mm with no rounding of that comparison. The ray cannot acquire the handle, move it by itself or replace a lost grip. The trial adds no general distance allowance.

MEASURED: [the next shorter distinct report](../../tools/lib/vernier-replay.mjs) gave 199.9999881 mm of ray travel on each side. Neither hand entered. A different plan, only 20 nanometres shorter than the nominal one, produced identical grip and ray readings to the full pull and the same result. This is a limit of the simulated data, not a measurement of real controller accuracy. A bent path, a wrist turn or a stick movement left the original result untouched, including the right-hand miss.

## Letting go and trying again

MEASURED: [48 more pairs](../../tools/lib/vernier-check.mjs), 96 runs from the title and 390,336 night steps. Holding still, moving sideways, closing too early or too far away, losing the hold or releasing at the end did not start entry. Losing the grip reading or the controller, for a step or just between steps, also left the guard outside. After releasing at 199 mm and returning to rest, the fresh squeeze at 3,331 let the right hand finish at 3,344. The body was hidden at 3,421.

Five of those pairs changed, all on the right: the nominal pull, the identical report from a shorter plan, the next longer report, the second squeeze and the pull followed by an exit. The [separate arithmetic checks](../../tools/lib/vernier-check.mjs#L76) accepted the measured example and rejected 24 altered examples. They do not count as played nights.

## Pushing back out

MEASURED: with the entry kept at 201 mm, the inside grip gives a separate result. It has not been changed by the entry trial.

| Requested push | Left reading, mm | Right reading, mm | Result in both versions |
| --- | ---: | ---: | --- |
| 149 mm | 148.9999831 | 149.0000427 | Neither leaves |
| 150 mm | 149.9999702 | 150 | Only the right leaves |
| 151 mm | 150.9999871 | 150.9999871 | Both leave |

After a 200 mm pull in the trial, either hand could also push 151 mm and walk away. The motion from the squeeze at 3,426 to the exit signal at 3,439 started the body moving out at 3,451. The guard was free at 3,496. A one-second stick movement from 3,525 to 3,585 covered one metre, from 37.95 to 36.95 on the room's Z axis. The successful route matched the installed 201 mm entry and 151 mm exit on body motion, events, rules and end state.

## Pictures

- [1753. The same right-hand pull, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201753%20-%20The%20same%20right%20hand%20pull%20outside%20and%20inside%20the%20middle%20stall%20in%20stereo%20depth%20-%201280x2100.jpg). The first row is the pull at 3,298. The next two show the guard at 3,410, still outside in the installed game and inside the stall in the trial. All 495 input packets through that view match, including the title.
- [1754. Getting out or getting caught, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201754%20-%20Quiet%20exit%20and%20the%20Listener%20catch%20on%20a%20separate%20noisy%20approach%20in%20stereo%20depth%20-%201280x2100.jpg). The first two rows continue the quiet trial: the 151 mm push and the view after walking one metre. The last row is a different approach. The guard walked too near the dryer and the Listener caught up at 55.25 seconds. The picture is 24 steps into the catch.

MEASURED: the [picture builder](../../tools/lib/vernier-plates.mjs) checks the nearest opaque surfaces in both 640 × 640 eye views. On the catch row the stand-in's head occupies 232,882 left and 232,641 right samples. The fixed wood still covers 2,525 and 2,840 head samples respectively. The [rejected moving door](lead-1254-rebate.md#what-still-collides) is not in these pictures. Both sheets were inspected at full size, reproduced byte for byte and checked against the decoded pixels of the shared copies. The colours identify surfaces. They do not show game lighting, text or a final creature.

## Repeat the test

Use the installed assets and dependencies from the repository root. MEASURED here with Node 20.20.2. Use an unused directory below `out/work` and run one process at a time. The [in-memory build](../../tools/lib/vernier-build.mjs) compiles the installed and trial versions without writing the game. The trial package matched on repeat. Of 135 files, 133 stayed identical. Only the script bundle and the reference to it in the page changed. UNKNOWN: browser behaviour of the trial, physical controller feel, visibility under game lighting and signed-out Quest access.

```bash
set -euo pipefail
work=out/work/replay-vernier
mkdir "$work"
node tools/lib/baffle-check.mjs > "$work/original"
node tools/lib/vernier-game.mjs > "$work/paired"
read -ra cases <<< "$(node tools/lib/vernier-check.mjs cases)"
for hand in left right; do
  for build in stock trial; do
    node tools/lib/vernier-replay.mjs "$build" "$hand" "${cases[@]}" > "$work/$hand-$build"
  done
done
node tools/lib/vernier-check.mjs "$work"/{original,paired,left-stock,left-trial,right-stock,right-trial}
node tools/lib/vernier-build.mjs
node tools/lib/vernier-plates.mjs labels
node tools/lib/vernier-plates.mjs framing
node tools/lib/vernier-plates.mjs write out/work/replay-vernier-pictures
node tools/lib/vernier-plates.mjs read out/work/replay-vernier-pictures
```

| Approach | SHA-256 of installed matrix | SHA-256 of paired result |
| --- | --- | --- |
| Brush | `c0e250339a4ca1e8cad71d62ed91aaff056674914b344b082821f970e90a4ffa` | `f1e3f0734849e28f698235a7be5148214389006ef2fe5802890602f6a3f52bae` |
| Wide | `f20f59ffe6a3ba9d1dfb2e4d9bc339d4fb0f2846a5ec92dc0836d4d92a9ce99c` | `12b0f18c1f13e4cd9c1d1474ce096d3293768e029432ac699c717e3f14c1dfbd` |
| Quiet | `20973d3080956e10990d5aff60afb49d76da27104169b2932d9057de53e73ea1` | `366825e23d08230c2f5597cb1398b1413861715f57e3bbcd7fa653951d366830` |
| Dash | `22c68ac304d67eb16a635327615198556463fd15afe1e3baf588ebc95b2a73e6` | `94665dc694e0d864e1ca101043adf7ad236403a46ee8f8c34b904c2004fbb489` |

| Additional checks | SHA-256 of installed runs | SHA-256 of trial runs |
| --- | --- | --- |
| Left controls | `a087ad53c2357436619c12b748cd11a53f364d820df1b7c1c2cdb6a635f19bd2` | `a087ad53c2357436619c12b748cd11a53f364d820df1b7c1c2cdb6a635f19bd2` |
| Right controls | `88c90ee72c25e7edf3fd171ce7722d2395d0729283cf52a1f1108bfcd0d84ed0` | `e3800e3d72cfdafee95fdfb24e2626e7de4bd3a940b9c7a7939df7aa1568d2e1` |

| Record | SHA-256 unless noted |
| --- | --- |
| Installed game tree | `3935a436e984b335961fce5fde3a03bbc0001aee` (Git tree ID) |
| Original Pull and Matrix lines | `f79afd9626e48e194be7ed11ef48b197f5c1c7b59ae035c6da0dd2d75034fcf4` |
| Repeated Stroke and Approach lines | `68eff6a254196ba9476bb8241570c38f07a00f143f91e18f542b578aa7818572` |
| Additional control pairs | `0746f00a2684f0228904477e728b9e49163e333d153deaf8d80a9db64f57464f` |
| Successful exit, either hand | `6c9ac6a38673ceb7921af195efde4a53fde4f449d6093fb7644703423ee79ea9` |
| Full comparison | `a52d145218d3c5f9f5d590d27a4e89ff8bca7dc029835c6abce3133e6dce4740` |
| Installed package | `c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a` |
| Three trial module inputs | `161b188b1c218ad7bf5c137ae6277b345e0e3cfe5dfe22ae5ff9a0052db277ac` |
| Trial package | `2f32bd2f3e941edf8a24d6b8d9987b5005cbe163941f45e7e2d86a193a5dde19` |
| Shared input packets | `a8d3d81575e68e31f53e186d74a51653756f215f5898b05b41759d5e6366fc32` |
| Picture sessions | `9c527817312402777538778974a9ef67a4ba1aa656066a982c64626781a1d3b8` |
| Six picture rows | `ce9bc06b9134ac01c0976190eeedfab4c0aae655ea157cfe99f4264675ba9c42` |
| Picture evidence | `33ee72e5d655cc7b5e3a76f053353e804d5831e1ec92c110d2ef17075e59d113` |
| Picture record | `7b5191ca2be3e23832343f2905ca215be098b0d033832effe75e7f87724610c4` |
| Independent picture and replay check | `eb896817e02c2575464707583962cb51652504651372ac1b7fa06aaea0fa719f` |

## The next run

R791: check approvals, kit and addenda, GitHub, locks, disk and previous records first. Isolate the 150 mm push out of the middle stall. Enter with the unchanged 201 mm pull, then compare both hands at 149, 150 and 151 mm, the nearest distinct readings and any identical reports. Keep the original left-hand miss reproducible. Check release, a fresh squeeze, loss between steps, sideways motion and a still hand. Compare both directions through the first metre on the stick. Do not assume the entry test works in reverse. Preserve the 24 approach pairs, chase timing, door, pail and all other hiding spots. No install or deployment on this wake. Retain both sarcophagus paths for lit comparison and the signed-out game-only Quest check at Phase 2 step 17.
