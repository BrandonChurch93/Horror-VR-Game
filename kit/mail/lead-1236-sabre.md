# The Listener at the Armour hall keypad

Dec 27, 5:24:33 AM MT, lead 1236, R771. MEASURED: Sprinting to the Armour hall keypad got the guard caught halfway through the second key. Walking the last five metres instead let the guard pause after 9, watch the Listener pass just 45 cm away and finish with a fresh press of Enter. Both hands cleared the alarm. The [game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) did not change. The new [replay](../../tools/lib/sabre-route.mjs) gives the guard a way to finish the second repair without teleporting, moving a patrol or forcing a camera turn.

## Pictures

MEASURED: four 1,280 × 2,100 JPGs show both eyes at three moments each. Read each row left eye then right eye. Colour identifies the nearest surface in the depth test. The stand-in’s head is cyan and the Listener’s ears are gold. These are not lit game frames, a finished creature, the catch animation or headset footage.

- [1704: the corridor](../../deliver/Horror%20VR%20Game%20-%201704%20-%20Running%20toward%20the%20Listener%20and%20sneaking%20toward%20the%20Lamplighter%20in%20stereo%20depth%20-%201280x2100.jpg). The top and middle rows show the same stride. The head is below the view at the usual angle. Looking down brings it back. The bottom row is a different run: the Lamplighter closes in on a sneaking guard.
- [1705: facing the keys or looking back](../../deliver/Horror%20VR%20Game%20-%201705%20-%20Looking%20back%20from%20the%20Armour%20hall%20keypad%20before%20the%20Listener%20catch%20in%20stereo%20depth%20-%201280x2100.jpg). The first two rows show the same instant after the sprint. The Listener is behind the guard. The last row shows it closing in before the chase view changes to the catch.
- [1706: the search after 9](../../deliver/Horror%20VR%20Game%20-%201706%20-%20The%20Listener%20searching%20beside%20the%20guard%20between%209%20and%20Enter%20in%20stereo%20depth%20-%201280x2100.jpg). The first two rows show the same close pass, looking down at the wall or turning left. The last row shows the Listener moving past. No key is held during the turn.
- [1707: the right glove at 4×](../../deliver/Horror%20VR%20Game%20-%201707%20-%20Right%20glove%20on%209%20and%20two%20attempts%20at%20Enter%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). The first pair precedes the turn in 1706. The last two pairs follow it. A shallow attempt leaves the signal red. After fully releasing and trying again the signal turns green and the ring disappears.

## The approach

MEASURED: the [recorded controls](../../tools/lib/sabre-input.mjs) start a fresh night on seed 19. For each hand the first 7,529 input rows are identical to the [cupboard route](lead-1235-grille.md#the-next-alarm) through step 17385. The guard hid in the Lobby coats, repaired the climate alarm in the Workshop and slipped into the Riser cupboard in the Service corridor. The Workshop light was green at 8041. Camera 1 showed no outstanding repair at 8118. The sensor failed at 17115. The next step showed “Broken: Motion sensor (Armour hall)” in hiding at 2:22 AM. The guard was outside at 17326.

MEASURED: the guard starts with both sticks centred at x 48.95, z 11.65. On the delayed runs the guard waits 30 seconds outside before turning west. The player sprints down the corridor, passes through the open fire doors at the north end of the Armour hall and turns at the mounted knight and cannon. From the cupboard to the panel is 59.65 m. The flashlight stays off. Steps are at 60 per second, not the minutes on the tablet.

| From step 17385 | Recording | Result with either free hand |
| --- | --- | --- |
| Leave immediately, sprint | `run`, `reverse`, `dip` | Listener catch at 17790 |
| Leave immediately, walk | `walk` | Listener catch at 18015 |
| Leave immediately, sneak | `sneak`, `east` | Lamplighter catch at 18195 |
| Wait, sprint to the keys | `sprint` | Listener catches the guard on 5 at 20475 |
| Wait, sprint, stay still or look back | `hold`, `back` | Same catch at 20475 without touching the keys |
| Wait, sprint down the corridor, walk in the hall | `across`, `glance` | Repaired at 21030 without a new hunt |
| Wait, sprint down the corridor, sneak in the hall | `quiet` | Repaired at 21600 without a new hunt |
| Wait, sprint past the cannon, walk the last five metres, look down after 9 | `panel`, `search` | Repaired at 21015 after the close pass |

## Where the head went

MEASURED: the [eye check](../../tools/lib/sabre-depth.mjs) compared the last 16 sprint steps, 17775–17790 inclusive, with and without a voluntary downward head movement. Both controllers, head position, footfalls, actor transforms and outcome match. It measures the head alone in each 640 × 640 eye, then compares it with the nearest surfaces in the full view. A separate check tests every head vertex against the bottom of each eye.

MEASURED: at the usual pitch of −0.18 radians, the head stopped projecting into either eye after 17788. At 17790 both eyes still contained the body, but no part of the head or ears. Even the head alone lay below both views. At −0.84 radians on the same step, 10,695 and 10,758 head pixels were visible with the left glove free. The downward look restored the head and ears with the right glove free too. This does not justify raising the creature or tilting the camera for the player.

MEASURED: the sprint to the keypad gave a different result. In `hold` at 20456 the Listener was 2.434557 m behind the guard, entirely outside both eyes. In `back` the same step showed 7,414 and 7,488 Listener pixels. The turn gave a warning, not an escape. Neither recording pressed a key. The separate `sprint` run made 91 steps of contact with the keys and received 1.5 of the four seconds of repair credit before the catch.

## Why the guard survived

MEASURED: the [Listener rule](../../src/sim/night.js#L768) tests recent sound and distance on the simulation clock, once per 15 movement steps. For a free guard, a catch requires a hunt or search, a player sound no more than 2.5 seconds old, a direct gap at most 0.8 m and a path at most 2 m. A rendered pose can fall between those tests. A tiny displayed separation is not itself a catch or a measure of mesh clearance.

| Recording and rule step | Direct distance | Sound age | Result |
| --- | ---: | ---: | --- |
| `sprint` 20475 | 0.05 m | 2.25 s | Caught on the second key |
| `search` 20475 | 1.05 m | 1 s | Still out of reach |
| `search` 20655 | 0.747754 m | 4 s | In reach, but the sound is too old |

MEASURED: on `search`, the Listener heard the run at 20190, then the last walking sound at 20415. It began searching at 20475. The closest drawn positions were 0.45 m apart at 20736. Both eyes contained the Listener’s head and ears whether the player looked down facing the wall or turned left. The instruction disappeared at 20725 on the turn and returned at 20804. The game retained credit for 1, 5 and 9. The hunt did not reset when the player looked away. The Listener returned to patrol at 21075.

MEASURED: in the last five metres south of the cannon, `silent` ran for 62 steps and `heard` for 63 before walking. At 20190 both sounds were 19.4909 m away along the path. The walk carried 9 m, the run 20 m. Only the run started a hunt. On separate recordings, running for 70 steps led to a catch and 71 did not. On that pair, the guard stopped one step earlier on the longer sprint. The direct distances at 20475 were 0.743303 and 1.05 m. These specific outcomes are not a rule that slower is always safer.

## The last key

MEASURED: the [four registered keys](../../tools/lib/sally-input.mjs#L15) are 1, 5, 9 and Enter. The check follows the fingertip, the physical caps, the active key, ring and progress, the alarm signal, the strobe and the tablet. The finger must travel at least 6 mm into the target. This is not the travel of the cap itself.

MEASURED: on `search`, 5 mm did not register. Pulling away and pressing 10 mm with a full hold cleared J6 at 21015. At 21016 the signal was green, with no strobe, ring or instruction. The repair list was clear on Camera 1 at 21065, Camera 2 at 21126 and Camera 3 at 21141. Camera 3 read “2:56 AM” and “Nothing broken right now.” This checks the tablet state, not the camera feed. At 21301 the guard was free by the panel with two jobs fixed. It was not dawn.

MEASURED: a separate matched pair tested one full press against one shallow press. Another pair tried a full or shallow second press after missing once. The full attempts gave 240 active steps and four seconds of credit, the shallow controls 180 and three. The latter kept the fault on the tablet. The two hands agreed on movement, button timings, sound, the patrol, repairs, prompts and endings.

## Repeat the check

Use Node 20.20.2 and the project dependencies. Run these one at a time under the disk and time guards, using two fresh directories. The [picture recipe](../../tools/lib/sabre-plates.mjs) uses recorded head and controller poses. The second directory keeps only the record so the final check uses the JPGs in `deliver`.

```sh
node tools/lib/sabre-route.mjs both all
node tools/lib/sabre-plates.mjs labels
node tools/lib/sabre-plates.mjs eyes
node tools/lib/sabre-plates.mjs edge
node tools/lib/sabre-plates.mjs write out/work/compare-sabre
node tools/lib/sabre-plates.mjs read out/work/compare-sabre
mkdir out/work/compare-sabre-delivered
cp -n out/work/compare-sabre/record.json out/work/compare-sabre-delivered/
node tools/lib/sabre-plates.mjs delivered out/work/compare-sabre-delivered
```

MEASURED: 22 choices per hand, 44 title starts, 888,764 movement steps and 401,252 pose samples. There were 22 catches, 18 completed second repairs and four deliberately incomplete repairs. The same outcomes held when hands were exchanged. These were chosen tests, not random trials or survival odds. Repeating the four 16-step checks reproduced all 64 pairs of views. The twelve picture rows matched seven of the recorded sessions.

| MEASURED record | SHA-256 |
| --- | --- |
| 31 asset entries | `2a60b2a6eae4b25e68b30e092f60dde8550737fbadc9edb00d3d1bdd0d6e12c1` |
| Left hand, 22 | `1eb6b8528ed06099be6e7f088b054d9ae332f9221bcbafb5b2b4f6a22627f841` |
| Right hand, 22 | `9d2959e0d043f472efdfb2a7c2912ce1106541bf4df10dd7c473e93e2d8b2a55` |
| Both hands, 44 | `05f29651e2fa753aa39f64e55d1c27299e522c9d152029a6cc54e3aa7ed92b66` |
| Selected outcomes | `f3c822f8f7c33064c8f01c2337ac7383d6a3aa00ecef398e6fbac83f61510f68` |
| Four sprint sequences | `7c70d54bfc0dddb88344c01f7683cd81b4ae9e8026c22354cd970ac5529c3e6f` |
| Visibility checks | `79d812f0c5c85fdb189d4a500a25cb1028fa5274a8d8aa5d6abede1af413be73` |
| 24 eye views, geometry counts | `08d38d6aceaa93832437d6baaf77aa04f4b2eb14385aac2875f171a8512042f3` |
| Twelve paired inputs | `54100ea07808042e42206035eaed55abbb8389da71940ab45c9cd3c753838ec0` |
| Sessions and assets | `38c53be4e65e6df195a819da45cb5552fa530695f5cfe4396cc52392c9711495` |
| Picture record | `11676b68b1e760fdb25c2a5326b4b82403a9cf7560f0a453cd66b5bb003dc43e` |
| Combined checks | `9f2ebf423982b6155d4ce2fb14882ae3e69db3473a690e3ff64bfb7a41c38859` |

MEASURED: game revision `5212caaafd7d9f9ffb2fda697c576a204404ab96`, tree `3935a436e984b335961fce5fde3a03bbc0001aee`. Four new modules replay and measure the installed code. UNKNOWN: clarity in the dark, comfort and speed on Quest, the current hosted version and signed-out access.

## The next run

MEASURED: the last picture comparison started at 2,105,008 KiB free, below the browser and XR reserves. Keep the [installed instruction](lead-1193-sill.md#what-the-player-gets) and [three endings](lead-1192-ledge.md#the-three-routes). Keep the earlier cupboard obstruction and very close patrol open. The lit comparison remains due.

R772: check space, branch, prior seals and approved references first. With more than 2,125,824 KiB free plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise continue the seed 19 search recording from the title through the green sensor at 21016 and clear Camera 3. From the keypad at 21301, find which Armour hall cover is open that night. Compare a sprint with a quiet departure, let the guard choose where to look, try both grips and a short pull or slide. Verify the view during the next patrol and the actual third fault on the tablet or show where the chase stops the guard. Keep hearing, patrols, reach, movement and camera control unchanged. Keep the cupboard and keypad near passes open.
