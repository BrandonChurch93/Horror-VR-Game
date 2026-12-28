# Seeing the Listener before the retreat

Horror VR Game · R776 · Dec 27, 9:00:56 AM MT · rough night, Security office

MEASURED: On the forward sprint from the recorder, the Listener stayed out of sight until the catch. Sneaking three metres left put the first head samples in both eyes 2.92 seconds before backing away. One walking step there let the guard hide until dawn. A running step triggered a chase and a catch. These are repeatable controller inputs for the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96), not a change to the camera, hearing, enemy path or lighting.

## The office window

Start at the title on seed 19. Use [the original route](lead-1239-matins.md#the-office-locker) through the Workshop, the Armour hall and the recorder. Finish Restart, check the cameras and lower the tablet. Keep the flashlight off. To see the Lobby before backing away, sneak left across the desk during the last warning instead of waiting beside the rack. The guard covers the same three metres earlier, not by teleporting. Turn the head a little to follow the patrol and return to centre. The player makes that choice.

- [1719: At the recorder and three metres left](../../deliver/Horror%20VR%20Game%20-%201719%20-%20The%20Listener%20stand-in%20before%20and%20after%20a%20quiet%20sidestep%20at%20the%20office%20window%20in%20stereo%20depth%20-%201280x2100.jpg). On step 41884, the same Listener pose projects into both eyes by the recorder but no part clears the foreground. At the window 3,208 left and 3,212 right samples survive, including 446 and 442 of the head. The last row enlarges the same 160 by 160 region in each eye four times.
- [1720: After one walking or running input](../../deliver/Horror%20VR%20Game%20-%201720%20-%20The%20Listener%20on%20patrol%20and%20in%20pursuit%20after%20one%20change%20of%20pace%20in%20stereo%20depth%20-%201280x2100.jpg). On step 41944 the two guards are a metre back with matching eye positions. After the walking input the Listener is still on patrol in the window, with 1,337 and 1,331 surviving samples. After the running input it is closer but outside both views, not hidden by a wall. The last row shows the lunge 0.30 seconds into that catch.

MEASURED: These are two 640 by 640 opaque depth views per row, with colours to separate surfaces. The cyan shape is the Listener stand-in. No outline passes through a wall, and the detail does not count as a second sighting. UNKNOWN: how soon a player can identify it in the museum's own light. The first few samples are not proof a human would notice it.

## What warns the guard

MEASURED: The [cue reader](../../tools/lib/portent-cues.mjs) passes recorded rule events into the game's cue table without starting an audio device. Restart cleared on step 35025. The first post-repair click and claw requests came on 35160. The Listener music and heartbeat entered together on 36045, 38625 and 41520. The first two spans ended before 37005 and 39480 respectively. Each awareness message came one rule tick later than the start of its music. Those are separate observations, not three hunts.

MEASURED: On the third entry the game reported 15.62 m against a 16 m music threshold. It requested the low music layer on 25 consecutive rule ticks through 41880. The first backward input was 41885, 6.08 seconds after the entry. On the caught routes, the hunt voice, sting and fast breath started in the records on 41895, after that input. No new sound was made or mixed. UNKNOWN: audibility, direction and whether the warning gives a player enough time to act.

## When each eye gets a view

The [stereo reader](../../tools/lib/portent-depth.mjs) tests every movement step of the final warning. It checks first appearances against the full scene calculation. Numbers are simulation steps at 60 per second. A catch starts at c0. Counts below are depth samples, not a headset frame rate.

| Movement on seed 19 | First surviving part, left / right | First head, left / right | Outcome |
| --- | --- | --- | --- |
| Wait at the recorder, sprint one metre and turn toward the locker | c7 / c7 | c12 / c12 | Caught on 41956 |
| Same sprint, voluntarily look back 105° during the turn | 41935 / 41934 | 41936 / 41936 | Same catch and report |
| Sneak back from the recorder, with or without the earlier 35° glance | 41932 / 41934 | 41933 / 41935 | Reached the locker and dawn |
| Sneak left before retreating, looking straight ahead | 41709 / 41709 | 41710 / 41710 | Brief gap in the head samples |
| Same sidestep, add the 35° glance | 41709 / 41709 | 41710 / 41710 | Head samples in both eyes through 41968, then the locker and dawn |

MEASURED: The [stick recipe](../../tools/lib/portent-input.mjs) holds 0.42 left for 180 steps, 41551–41730. The first glimpse is only one jaw sample in the left eye and three in the right. One step later the head covers eight and ten samples, 175 steps before backing up. Looking straight loses the head on 41739–41767 in the left eye and 41741–41766 in the right. The glance avoids that gap. Turning without moving left does not expose the Listener before the retreat.

MEASURED: Switching grips did not change the first sighting, the visible intervals or the peak head counts on the four shared scans. It did change the whole-body counts on the catches. At c12 on the forward sprint the left grip gave 57,418 and 57,485 samples in the two eyes, versus 57,251 and 57,310 with the right grip. Looking back gave 56,308 and 57,041 versus 57,932 and 58,008. The original comparison incorrectly expected identical counts. The new check preserves both measurements. The window and quiet runs matched throughout.

## What the first step changes

MEASURED: The last shared pose before choosing the tested retreat pace is 41884. At 41885 use one walking or running input, then stay still for one or three steps respectively and sneak the rest of the metre. This matches the distance at 41944. The game retains the loudest pace until the rule tick at 41895. Switching back to sneak before that tick does not erase the running step.

| Start and first input | Direct separation | Sound path before Listener movement | Hearing radius | Result |
| --- | ---: | ---: | ---: | --- |
| Recorder, sustained sprint | 4.94 m | 6.14 m | 20 m | Hunt, catch state 41956 |
| Recorder, one walking input | 4.40 m | 6.64 m | 9 m | Hunt, catch state 42001 |
| Window, one walking input | 5.50 m | 9.38 m | 9 m | Patrol, dawn 43186 |
| Window, one running input | 5.50 m | 9.38 m | 20 m | Hunt, catch state 41986 |

MEASURED: The window lets the player see across a wall that still lengthens the path for sound. The [paired reader](../../tools/lib/portent-check.mjs) reconstructs that path before the Listener moves. It checks the actual hunt decision, not the smaller distance that can appear after the creature advances. At the recorder a sprint click while still, followed by a sneak, did not attract it. A single running movement did. The catch event is one step before its first displayed state.

On the window escape the guard pulled H22 past 20 cm at step 42454, was hidden at 42541 and could look out without the fade at 42601. Camera 4 had a clear repair list. All three faults were fixed at dawn. The next fresh trigger started Night 2. This pins down a choice between the tested inputs, not the latest possible escape on every path. UNKNOWN: whether a guard who has already started this hunt can still make cover.

## Repeat the check

Use [the play instructions](../../FLOWS.md#watching-the-listener-through-the-office-window) and Node 20.20.2 at the repo root. Run the jobs in sequence. The first four commands compare a separate controller reader with simulated XR input from the title, not a saved state. The next four scan both eyes. Use an unused directory for a fresh picture write and the same directory for read.

```sh
node tools/lib/portent-check.mjs left late window walk step
node tools/lib/portent-check.mjs right step risk walk late
node tools/lib/portent-check.mjs left risk back quiet tap neutral
node tools/lib/portent-check.mjs right window back quiet
node tools/lib/portent-depth.mjs left window late back
node tools/lib/portent-depth.mjs left quiet glance straight
node tools/lib/portent-depth.mjs right window late
node tools/lib/portent-depth.mjs right back quiet
node tools/lib/portent-plates.mjs labels
node tools/lib/portent-plates.mjs write out/work/new-window
node tools/lib/portent-plates.mjs read out/work/new-window
```

For a check against the saved originals, run `node tools/lib/portent-plates.mjs delivered out/work/plates533` with that record present. The [picture recipe](../../tools/lib/portent-plates.mjs) compares raw positions and eye matrices within 0.0000000001, and projection matrices exactly. An initial exact subtraction check failed on 2.9999999999998295 m rather than 3 m. That failed record remains separate. Both JPG originals rebuilt byte for byte. Both shared copies matched every decoded RGB sample.

MEASURED: 16 paired comparisons on one seed (9 left and 7 right), 7 dawns and 9 catches. The device runs covered 680,056 movement steps and 246,020 simulated frame submissions. The independent reader uses the same head precision as the device. Before comparing the hands it checks and normalizes only four earlier H21 grip edges, not movement or the new locker grip. The 10 separate scans cover 5,622 stereo poses, 11,244 eye views and 62 full-scene cross-checks. These counts do not include the separate picture rebuilds.

The original five-route left-hand process exhausted the JavaScript heap during the last route. Only four complete results preceded the stop: risk, back, quiet and tap. The stationary click control ran separately from the title. The [comparison tool](../../tools/lib/portent-check.mjs) now opens a fresh process every two routes on longer commands and checks the order and hash of each batch. The limit concerns the test harness, not headset performance.

SHA-256 checks for the next run:

- Paired routes ac29c04002ba11fbb8c2dc2534cd7945ba2f42ed24b195df9fe8186d6e229fa8. Shared patrol 73a7fcf2a85e9e24a778b314315c9a6ad7cba96c872114e54cd786be4ac799c9. Normalized movement 478abaa9b4853e631197d555d31db79140e0d224ce5342d6126e250223062df7. Night 2 a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8.
- Cue records 0686bf4fa4d8cfb5f490808de97f4b323d0badf175b0c10f791ada89d0ff774b. Stereo sweeps 85748df8589ab0f9ad505e39f425b167490c7b7dfa552b351dccd0047af323c4. Picture inputs 0a712e6c74033699c61a41465beda8ca4c75b8e3e84d826c2f812472f79441c6. Picture evidence 54994ccb4a22c2265b83b2fb8070cddf25c114e07cdcf6eb09e278324a45ae74.
- Picture record 4ede6cb772df2a055bafaf0451be99c310de3edd4dd28d3d217eb679acf2f0ff. Reversible delivery differences 4942e8097def6855f3c90e06a60a6c4f3927774caebf9e66787ecde259c9aeda. Joined route and picture checks 130294145cfcf1e760fe723de04c3f82ce1ab528fb39ec220f81b24a4848d445.

## The next run

MEASURED: The picture recheck began with 2,103,404 KiB free, below the threshold for a lit browser test. Keep the [door landing](lead-1240-keel.md#what-changed) and [paired lid test](lead-1196-crosshand.md#what-changed-hands) separate. The visibility and sound checks here do not clear either one.

R777: verify approvals, branch, space and earlier records. Make room for lit play with a reversible, verified move of builder-owned duplicate data only. Preserve originals, links and receipts. Above 2,125,824 KiB free plus output, compare both sarcophagus lids in lit VR with each grip and with and without the Listener at first ear, head, foreleg, last light and black. Otherwise build a playable escape from the office window after attracting the Listener, not another quiet wait. Try a thrown office mug as a distraction, a stick sprint and a real grip on cover. Compare holding the mugs and moving without them. Keep catches and quiet controls. Never steer the head, change hearing, move a creature or reveal it through a wall. Keep the installed game until the required checks pass.
