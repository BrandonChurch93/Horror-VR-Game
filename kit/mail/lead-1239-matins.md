# One metre before the catch

Horror VR Game · R774 · Dec 27, 7:33:56 AM MT · rough night, Security office and Lobby

MEASURED: After waiting at the repaired recorder, the guard sprinted one metre and the Listener caught up at 5:49 AM. Looking back revealed it without changing the catch. Sneaking from the same start let either hand open the office locker and reach dawn. Three repairs dropped the chain. Two left the doors locked. These are new recorded controller paths and checks against the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96), not a change to how a player moves or how the Listener hunts.

## Pictures

- [1714: The last step before the catch](../../deliver/Horror%20VR%20Game%20-%201714%20-%20Looking%20back%20at%20the%20Listener%20stand-in%20on%20the%20same%20sprint%20and%20the%20catch%20in%20stereo%20depth%20-%201280x2100.jpg). Top and middle are two plays at the same step. The guard looks toward the locker in one and over the right shoulder in the other. The bottom returns to the first run, 0.30 seconds into the catch.
- [1715: Crossing quietly](../../deliver/Horror%20VR%20Game%20-%201715%20-%20Sneaking%20past%20the%20Listener%20stand-in%20and%20pulling%20the%20office%20locker%20open%20in%20stereo%20depth%20-%201280x2100.jpg). The small blue shape past the window is the Listener, still on patrol. The middle row doubles the area around the left grip. The last row looks out from the locker one second after the guard became hidden.
- [1716: What happens at six](../../deliver/Horror%20VR%20Game%20-%201716%20-%20The%20front%20door%20chain%20after%20two%20or%20three%20repairs%20and%20the%20lock%20sinking%20into%20the%20floor%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). Fourfold details of the doors with one repair missing, the chain falling on the win and the lock cutting through the floor. The first and last rows are at the same time in different nights.

MEASURED: Each row shows two 640 by 640 views or matching crops from those views. The colours distinguish geometry. The cyan creature is the Listener stand-in. This is not a lighting pass, a captured camera feed, a performance test or a physical headset recording. UNKNOWN: how easy the threat is to recognise at speed in game light.

## The office locker

Start at the title on seed 19. Follow the [run back from the sentry box](lead-1238-reboot.md#pressing-restart) after 24 extra seconds in cover. Keep both Restart presses, 8 mm for a repair and 5 mm for no repair. Each version with each hand kept its own original 13,901 input rows through step 35284. No saved game, forced enemy position or teleport. Keep the flashlight off. [Manual route](../../FLOWS.md#from-restart-to-dawn-on-seed-19).

MEASURED: Back away from the recorder by one metre, turn west, pass the desk and turn south. The path to the middle locker, H22, covered 6.066667 m. A full pull counted on step 35584 running, 35674 walking or 35854 sneaking. Both hands gave the same results. The run used 91 moving steps, the walk 182 and the sneak 364. The two turns are separate from those figures.

| Early sprint | Hand and door | Result |
| --- | --- | --- |
| Full pull | Grip on 35535. Held at 199 mm on 35583. The 201 mm input reached the 200 mm limit on 35584. Release on 35587. | Entering on 35596. Hidden on 35671. |
| Stop short | Let go at 199 mm. | No use of H22. Still outside at dawn. |
| Open hand | Follow the same arc without squeezing. | Same route and result as stopping short. |
| Offset grip, then retry | Squeeze beside the handle, slide onto it without releasing, let go and grip again on 35560. | No initial door travel. The later pull counted on 35599. |

MEASURED: The first squeeze missed in the direct replay. At 141 mm it was outside the 140 mm grip radius. Sliding onto the handle did not acquire it. In the simulated right controller the grip point was instead 133 mm away. The game registered a hold on 35535 and 35553, but the door had moved 0 mm at both checks. Both paths released before the new squeeze. Use the sensed grip point, not the nominal controller position, to test a miss.

MEASURED: All four approaches with a fixed recorder reached the win. Four of the 14 wins across both hands happened without entering H22. This does not show that the locker saved the guard on the early run. The short press on Restart led to exactly the same successful locker pull on the matching run, but the camera server stayed down.

## The late sprint

Wait 110 more seconds at the recorder before leaving. On the sprint, compare facing the locker with turning the head toward 90° or 105° right during the stick turn. These angles are the targets of the recorded motions. The guard is caught before the turn finishes. The three runs match on motion, pursuer, rules and ending, not on head angle. No camera tracks the nearest enemy.

MEASURED: The hunt started at 41895. After 15 moving steps and one metre the guard was caught on the turn, before reaching the locker. The rules recorded contact at 41955. The game entered the catch at 41956. The title reported 5:49 AM, three repairs completed, caught by the Listener. The following two-eye counts compare the forward and 105° runs.

| View | Left eye | Right eye |
| --- | ---: | ---: |
| Ahead at 41955, all Listener samples in frame | 0 | 0 |
| Looking back at 41945, visible head samples | 5,213 | 5,168 |
| Looking back at 41955, visible head samples | 3,027 | 3,119 |
| Ahead, 0.30 s into the catch, visible head samples | 152,690 | 152,727 |

MEASURED: In the forward run no part of the Listener projected into either view at the last free step, the start of the catch or six steps later. The first body samples in the checked sequence were at +7 and head samples at +12. The cut to black started at +85. This is a threat outside the forward field of view, not evidence of a creature being made transparent. Do not force a turn or draw through the furniture.

MEASURED: At 41955 the Listener was 1.011299 m away on the sprint. Starting at the same time but sneaking put the guard on a different part of the route. The Listener was on patrol 4.87921 m away. Each glove held the handle to 199 mm on 42453, triggered entry on 42454 and reached the hidden state on 42541. The guard had 646 hidden steps through the end of the night, with or without the recorder fixed.

## The tablet and the doors

MEASURED: The final 121 tablet checks ran from 42991 to 43111. The clock changed from 5:58 AM to 5:59 AM on 43081. Both tiles said 4. With the recorder repaired, the game requested Camera 4 on the Sculpture court 21 times in this interval. The repair line read “Nothing broken right now.” With only two repairs there were no requests, no active feed and the warning “No picture. The camera server is down.” Selecting a camera is not proof that a picture arrived.

MEASURED: Dawn began at 43186. The first message appeared 74 steps into dawn. With the camera fault still open the doors stayed chained. With all three repairs finished the chain started moving at +64 and stopped at +147. The scene check read the positioned boxes, not just the empty parent. At +180 the lock's centre was 0.850 m above the floor on the loss and 0.03025 m below it on the win. The [earlier iron-link trial](lead-1208-crosspin.md#what-moves) is not installed. Keep the floor collision open.

MEASURED: After dawn the report stayed at the title at +390 and +450, and after a catch at +180 and +240. A fresh trigger started seed 20 at the office. Each paired run checked the chain reset, the first Night 2 rule step and leaving VR twice without changing the state. The simulated input returned to keyboard and mouse.

## Repeat the check

Use Node 20.20.2 at the repo root and the usual single monitored slot. The [input recipes](../../tools/lib/matins-input.mjs) are fixed before the night begins. The [direct reader](../../tools/lib/matins-route.mjs) and [game reader](../../tools/lib/matins-room.mjs) run separately. The latter uses makeGame and installXR with simulated Touch Plus inputs, 36 verified assets for the seven rooms on the route, and a renderer that records requests rather than drawing museum light.

```sh
node tools/lib/matins-route.mjs both
node tools/lib/matins-check.mjs right run lost miss again
node tools/lib/matins-plates.mjs labels
node tools/lib/matins-plates.mjs write out/work/matins-repeat
node tools/lib/matins-plates.mjs read out/work/matins-repeat
```

Use a fresh output directory for write and the same one for read. The [stereo test](../../tools/lib/matins-depth.mjs) and [sheet recipe](../../tools/lib/matins-plates.mjs) compare the contact, lunge, grip, locker, tablet and doors. The read mode pairs the four pictured left-hand routes with the independent reader. For the separate delivery check, use `node tools/lib/matins-plates.mjs delivered out/work/plates531` in the build workspace. That directory holds only the picture record. The JPGs are in deliver. Do not overwrite those originals.

MEASURED: The 24 direct nights covered 1,029,084 movement steps and 68,628 rule ticks. Per hand: seven wins, two dawns with the cameras out, three catches. Twelve repeated controls matched the full records and are not counted as additional routes. Eight [paired comparisons](../../tools/lib/matins-check.mjs) covered 343,028 steps and 22,876 rule ticks. The 60 Hz clock is simulation time, not measured headset performance.

MEASURED: The first raw comparison did not match. At the edge of the warning radius, the original high-precision input and the simulated device differed on a heartbeat at 8130 and on two awareness records. Including the numeric offsets, there were 8,469 differences common to both hands, none after 9986. The checker retains these as a control. Reading the head pose at the device's Float32 precision matched the full rule records for both hands and the full movement records for the left.

MEASURED: Four right-hand use flags still differed. The direct reader uses the same grip offset for both hands. The simulated Touch Plus uses a different right-hand offset. At the cloakroom the right grip signalled entry at 3261 rather than 3262 and exit at 4763 rather than 4765. The checker now tests all four flag changes explicitly. All other movement fields matched at device head precision. Both signals stayed within their original rule intervals. No actor, input file or threshold in the game changed.

MEASURED: The first test harness loaded both gloves twice, expected the number 4 where the canvas recorded text, omitted the initial title notification, and missed the change of heading on entering cover. The first comparison also assumed the two sound lists were the same length. The first picture recheck used a half-angle shortcut on the shoulder turn. It now measures the sampled forward direction with the same 0.0000001 tolerance. These were checker changes only.

MEASURED: The stereo comparison checked 26 poses, 52 eyes, 302 independent rays and 19 overlapping poses against earlier probes. Of 1,845,616 projected samples, 1,763,144 were visible and 82,472 blocked. The nine selected pairs were checked against the source frames and all three JPEGs rebuilt byte for byte.

- Direct controls: 521da3acbe5472fc4a4c09b668eb7ec9660a2ae823bec5f1a0a8335cba81c9fa. Left: 466102857e529939e7bc25cb507a55667efffbdf3bc44e7baddae78caed0b9e9. Right: 9ea0d494e422575be57d3ec1b25e980ff439f4ea2d0c5df7accecfa80ea4b653. Outcomes: 60c4007dd50eca162392d85176c8149d1bef1b45252f688c73181a5ec79d1fb2.
- Paired pictured runs: 93ca9fe05a514003112567cacae841918c570dec29ceecd447f8cdeef14b26f6. Right-hand comparisons: 8562a54fca4873a55202f130c7b776337f618e38ef71445961a6bdbde18a6ebe. Raw difference record: b33b388eddab3b53edaebdc5f67edff97beabcad2bb52e25dc910013cbf41bd6. Night 2 rule state: a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8.
- Stereo observations: 0a31eb15cdcaec131aa2ce7e024fa2c2f724fd16de87286f543fd5359f8f4629. Picture inputs: 02d5a09074b05f746cdbadb98fff316d2a28980ea3027401cfb61302c9718dc7. Eye masks: 7292945106fafa9dd5bd0b9dd4593571f868ecc63cd7a06201b5a801d3ab418d. Evidence: c948fd5b7a64ae58715a451044d16fbb08d54eca7fb60c46b8ae0719e63b2302. Picture record: 91842cda2199c4a218acb8b37b4c1df83ad7c9f36b826a6751f32745ab593750. Joined checks: 407a8114ae52827bf374c572c32edd78c9da4b5d59ccea44ccfe56b9d3c17547.
- Installed tree: 3935a436e984b335961fce5fde3a03bbc0001aee. Parent before this record: f65eba07f19521ae86beaa75ece9900918fba4e9. No installed source, asset, setting, hearing radius or timer change.

## The next run

MEASURED: The final picture rebuild began with 2,104,448 KiB available. This was below the browser and XR thresholds. The [paired lid inputs](lead-1196-crosshand.md#what-changed-hands) remain the first lit test when there is room.

R775: verify approvals, branch, space and earlier records first. Above 2,125,824 KiB free plus output, test both sarcophagus lids in lit VR with both grips and with and without the Listener at first ear, head, foreleg, last light and black. Otherwise address the installed lock sinking through the Lobby floor. Use the two new routes through H22 to test a floor-supported drop against the untouched original. Check every moving link, clearance, both dawns, a catch after three repairs and the reset into Night 2. Keep the previous iron-link trial separate, the chain fixed on a loss, the player's gaze free and the timer and rules unchanged. Retain the working installation until the required checks pass. Keep the late warning on the office turn open.
