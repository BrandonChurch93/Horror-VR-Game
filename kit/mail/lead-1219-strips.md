# When to run from the Workshop

Dec 26, 8:16:31 PM MT, lead 1219, R754. MEASURED: After throwing the tins, the guard sneaked past the tool trolley, sprinted through Antiquities and fixed the gallery window at 98.75 seconds. The Listener caught an immediate sprint at 74.5 seconds and an uninterrupted sneak at 111.5 seconds. The same exits worked with the flashlight in either hand. Keeping the tins instead of throwing them changed the patrol: the Listener caught the guard on the mixed route at 87.25 seconds.

Try the [route from the title](../../FLOWS.md#from-the-spray-booth-to-the-gallery-window). This is a replay of the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96), not an update to the playable site. The [paint tins](../../data/map.json#L3242) still look like a tray of rods and the [tool trolley](../../data/map.json#L3233) like a pail. The [separate tin model](lead-1218-tins.md#what-still-clips) is not installed.

## Leaving the booth

MEASURED: On Night 1, seed 1, the [controller inputs](../../tools/lib/strips-input.mjs) start at the title, with a 1.70 m standing eye. The guard stoops, grips the tins at movement step 1021 and swings toward the Workshop doors. The release at 3580 leads to a landing at 3614 and one clatter at 3615. The closed grip makes the same swing without a landing. Unlike the [earlier approach](lead-1218-tins.md#what-the-listener-hears), both guards sneak all the way back to cover. They slide the strips at 4206, start entering at 4216 and reach cover at 4291.

Look right, then back at the edge. With the hand empty use the grip. With the tins still held use the trigger without opening the grip. Closing the hand out of reach, leaving it open, pushing forward or stopping the sideways slide at 149 mm all left the guard hidden through step 4442. A fresh squeeze followed by 151 mm sideways gave one exit request at 4362. The game stopped the edge at 150 mm. The guard was free to move at 4411. Releasing an early squeeze and taking the edge again worked at 4363, with the same first free step.

The table gives seconds from the start of the night, not from the exit. In each pair the head, sticks, controller positions and guard movement match to the end of the shorter route. These are six choices on one patrol, not a win rate.

| Exit | Throw | Keep hold |
| --- | --- | --- |
| Sprint from cover | Caught at 74.5 s | Caught at 84.75 s |
| Sneak the whole way | Caught at 111.5 s | Caught at 117.25 s |
| Sneak past the trolley, then sprint | Fixed at 98.75 s | Caught at 87.25 s |
| Sprint only through the corridor | Fixed at 127.5 s | Reached window, no repair attempted |
| Wait 213 steps, then sprint | Caught at 78.75 s | Caught at 87.5 s |
| Wait 214 steps, then sprint | Fixed at 99 s | Caught at 87.75 s |

The mixed route worked without aiming for an exact instant. After the throw, an extra 30, 60, 90, 120, 180 or 240 steps inside still gave the guard time to fix the window. The six repairs came at 99.25, 99.75, 100.25, 100.75, 101.75 and 102.75 seconds. This route sneaks east for 4.6 m, then runs through the Workshop doors and past the jackals in Antiquities. The shorter burst slows back to a sneak before entering Antiquities. None of these tests ran the night through dawn.

## What starts the hunt

MEASURED: On the immediate sprint after the throw the Listener heard a footfall at step 4425, before the guard hit the trolley at 4440. The [hearing check](../../tools/lib/strips-check.mjs) measured a path of 7.27743 m against a 10 m limit for the footfall. With the [window banging](../../data/map.json#L3099), the limit for the louder trolley was 12.5 m. The successful mixed route never knocked the trolley.

Waiting inside separates the two sounds. The [game](../../tools/lib/strips-route.mjs) takes 60 movement steps a second but updates the patrol every 15. A slide at 4575 freed the guard at 4621. On the bump at 4650 the footfall was 13.12866 m away, out of range. The trolley itself was only 12.02 m away. The Listener hunted toward the trolley's point, not the point of the footfall.

Sliding one step later at 4576 put the exit in the next update and freed the guard at 4636. At 4665 the footfall was 13.58066 m away and the trolley 13.14 m. The game still requested the knock at the same spot, (33.2, 7.1), but neither sound reached the Listener. It stayed on patrol. These are game events, not an audio recording.

## The window

MEASURED: The mixed route crossed D3 at 4726, D12 at 5047 and D17 at 5362. The guard stopped at the window at 5606, lined up at 5700, pulled the leaf shut and took the latch at 5866. A 75 degree downward wrist turn finished the repair at 5925. The signal was green in the next draw and stayed green through the last sample at 6497.

On the later of the two delayed sprints the guard reached the sill at 5624, lined up at 5715 and took the latch at 5881. The last bang was requested at 5925. The wrist turn finished the job at 5940. The green signal held through 6512. There was one fixed event and the masking ended. Holding the wrist still instead left 2.25 of 3 seconds credited, the light red and the banging active. An open hand left zero credit. Neither control produced a fixed event.

## Pictures

MEASURED: Read each sheet from the top, left eye beside right. These are [depth checks](../../tools/lib/strips-depth.mjs) from the recorded head poses, with 640 by 640 samples per eye and 63 mm between eyes. Colour identifies parts. The checks omit game lighting, fades, soft edges, text and transparent glass. They cannot show what a player will see in the dark or how a headset feels.

- [1644: right glance, then left grip](../../deliver/Horror%20VR%20Game%20-%201644%20-%20Right%20glance%20and%20left%20grip%20exit%20in%20the%20Workshop%20booth%20in%20stereo%20depth%20-%201280x2100.jpg). The normal mask covers all 369 left and 367 right projected head samples at 4312. The next row removes just the mask as a diagnostic. The stand-in appears, but all 191 exposed head rays in each eye cross the back of the same solid east wall at x = 32.388 m. None passes through the hanging strips. Removing the mask would let the player see through steel. The bottom row shows the slide at 4362.
- [1645: the immediate sprint](../../deliver/Horror%20VR%20Game%20-%201645%20-%20Listener%20stand-in%20closing%20in%20on%20the%20sprint%20past%20the%20tool%20trolley%20in%20stereo%20depth%20-%201280x2100.jpg). The Listener stand-in has both ears and the jaw in both views at 4441 and 4462. At contact at 4471 only 312 left and 1,367 right head samples remain. The jaw disappears in both eyes and one ear disappears in the left. Keep this open for the catch work.
- [1646: the mixed route, right grip](../../deliver/Horror%20VR%20Game%20-%201646%20-%20Closing%20the%20gallery%20window%20and%20turning%20the%20latch%20with%20the%20right%20grip%20in%20stereo%20depth%20-%201280x2100.jpg). The pull at 5780, the hand on the latch at 5866 and the finished turn at 5926 leave 294/284, 120/118 and 252/248 latch samples uncovered, left/right. The pull and latch remain separate in depth even with the hand between the eye and the hardware.

## Repeat the check

Run these commands one at a time from the repository root with Node 20.20.2, installed dependencies and the project's space guard. Use a fresh output directory for the first picture run, then read that directory on the second run.

```sh
node tools/lib/strips-check.mjs left
node tools/lib/strips-check.mjs right
node tools/lib/strips-plates.mjs labels
node tools/lib/strips-plates.mjs write out/work/compare-strips
node tools/lib/strips-plates.mjs read out/work/compare-strips
```

MEASURED: Each hand had 19 cases, 30 visits from the title, 170,198 movement steps, 64,789 sampled draws, 10 catches and 9 repairs. Eleven cases per hand had a matching carry. The others were the two latch controls and six delays. Both hands agreed on movement, exits, patrol results and repair outcomes. The [picture runs](../../tools/lib/strips-plates.mjs) reproduced all nine rows and the three JPGs byte for byte. No audio samples were generated.

| Check | SHA-256 |
| --- | --- |
| Left replay | `9ddf5ac4850646f5f6277587996f1e3dc18d9e698ffa5513de5390dcfc41f42c` |
| Right replay | `45eaca28ba09a9a9422ffdec5bcc4b2cb3ab5be02baab875e81962d6de6f5bae` |
| Room and prop files | `76023452449e8f74ce01ef7592d9bcb068f1b64314962bf0116d6308c3cf3d99` |
| Two pictured visits | `aef4e1d2b9f0fd757174b50143037ab62b1d7982b17e1c09305577c317ef3a01` |
| Evidence | `25ea18136212d65f7b2a5227c43da6aca0a7367f35e326f533b060b7395fca57` |
| Picture record | `590a95307b9b01f66f17e8624de109b11cc2d1d95b7dcd1137ba20ec8a906acb` |

## The next run

MEASURED: The final picture check started with 2,107,776 KiB free, below the browser and XR thresholds. The [earlier signed-out check](lead-1035-window.md#quest-playtest) returned HTTP 403. UNKNOWN: current served revision, signed-out Quest access, visibility in game lighting and headset comfort.

R755: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise build the Workshop tool trolley as a separate rough replacement for the N6 pail only. Compare the quiet pass and the running bump with both hands. Use the two delayed exits to check the sound location, hunt and repair against the unchanged game. Check floor, door and player clearance. Keep the booth steel, glove and missing jaw open. Do not install from depth or work lights alone.
