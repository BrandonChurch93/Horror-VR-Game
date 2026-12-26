# One last look down the Armour hall

Horror VR Game · R739 · Dec 26, 12:28:33 PM MT · rough night, stick movement and hand controls

MEASURED: On the same night, walking back from the cupboard led to the Lamplighter and sneaking drew the Listener. A 62.7 m sprint route reached the Armour hall keypad. After a two-second wait before the run, lowering the tablet one simulation step later changed a patrol into a chase and a catch. The clearest comparison is [1596](../../deliver/Horror%20VR%20Game%20-%201596%20-%20Lowering%20the%20tablet%20one%20step%20apart%20and%20the%20Lamplighter%20closing%20in%20during%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The guard stands at the same wall, looks down the same aisle and sees either a distant patrol or the Lamplighter coming straight at them. Both runs use the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). No new timing, difficulty, camera, creature or light was installed.

## Nine routes

MEASURED: Start Night 1 from the title on seed 19. The guard entered the sheeted scaffold, pushed out, fixed the Workshop alarm J3 at 222.75 seconds and [let the Listener pass](lead-1203-riser.md#one-step). The cupboard H10 closed at 277.25. The motion sensor J6 in the Armour hall broke at 285.25. The guard pushed out, was free at 289.00 and moved three metres east to the same starting mark for the return. All nine routes share those 830 controller packets through body step 17,576 and the turn to face west through 17,696. No saved state, forced detection, actor move or teleport.

| Run | Change after the turn | Result, in seconds from midnight |
| --- | --- | --- |
| walk | Walk west | The Lamplighter spotted the guard at 312.25 and caught up at 312.75. |
| quiet | Sneak instead | The Listener heard the guard at 318.50 and caught up from behind at 319.00. |
| late | Wait four seconds, then sprint | The Lamplighter spotted the guard at 306.00 and caught up at 306.50. |
| sprint | Sprint immediately | Repaired J6 at 318.25. No new chase on the return. Alive at the 321.75 stop. |
| shallow | Same sprint, short last press | J6 still active at the 321.75 stop. |
| down | Wait two seconds, sprint, repair, leave tablet down | J6 fixed at 320.25. Alive at the 335.75 stop. |
| glance | Same two-second wait, check the tablet briefly | Same repair. Patrol continued and the guard was alive at 335.75. |
| linger | Same route, close the tablet one step later | Same repair. A new chase at 322.00 and a catch at the panel at 326.50. |
| read | Same route, keep reading longer | Same repair, longer uninterrupted sight, same catch at 326.50. |

The four timed stops are not wins. On all five catches the game cut to black at +85 steps and returned to the title at +180. A fresh trigger started Night 2 with seed 20. The three corridor catches recorded one repair and the two panel catches recorded two. Leaving VR twice restored keyboard and mouse control without changing the night state in all nine runs.

## The keypad

MEASURED: The guard ran west for 43.4 m, turned south through D10, went past the mounted knight and sidestepped by the cannon. The path used the ordinary movement speeds, a brief alignment at sneak speed and a final turn west. The total from the east mark to the keypad at (0.95, 23.35) was 62.7 m. The flashlight stayed off. No step travelled farther than the selected pace allowed.

Use the left index finger on 1, 5, 9 and Enter. The ring points to the next key. The route reuses 49 tracked hand packets from the [earlier keypad approach](../../tools/lib/tree-xr-armour.mjs), not the state of that game. No controller button or injected repair input did the work. A full press put the tip 10 mm past the face, beyond the 6 mm threshold. That is fingertip depth, not the amount the cap moves.

The two immediate sprints matched through step 19,035. Only the left hand position changed in the five Enter packets ending at 19,036, 19,051, 19,066, 19,081 and 19,096.

- At 5 mm the key did not engage. The three seconds of work on 1, 5 and 9 remained. The ring stayed on Enter, the strobe stayed on and the instruction was “Hold the ringed key: 4 of 4 (1.0 s)”. The tablet still listed the motion sensor in the Armour hall.
- At 10 mm Enter completed the last four quarter-second checks. At 318.25 the ring disappeared, the indicator turned green and the strobe stopped. Camera 1 was selected in both runs. It was the Lobby feed, not the repair location. The repaired run showed “Nothing broken right now.”

## The tablet

MEASURED: On the four two-second waits the Lamplighter first gave chase at 305, lost sight at 306, searched from 307 to 317 and returned to patrol. The guard finished the repair at 320.25. Each run then used the same hand positions, head pose, stick movements, packet durations and 135° right turn to look down the aisle. The guard did not walk away. The only differences in the planned controls were presses of X on the left controller.

- Down: no X press. Glance, linger and read: first press at step 19,251. The second presses were at 19,320, 19,321 and 19,372 respectively.
- At 321.75 the pre-move distance was 14.004184 m, just outside the 14 m tablet range. The post-move distance was 13.700037 m. Using this later reading for the earlier check would predict a chase too soon.
- At 322.00 the unobstructed sight check used 13.700037 m. Glance had already lowered the tablet. Linger had not. One step at 60 Hz separated those inputs. This is a repeatable difference for this route, not a general time limit for looking at the tablet.
- At 322.25, 322.50 and 322.75 the guard was still in sight on read. On linger the Lamplighter had already lost sight and was heading toward the last known position. After the long read, both followed that position. The guard was still there. Both regained sight at 325.50 and caught the guard one second later. The down and glance patrols matched from 322 through 335.75.

The test split the line of sight at every crossed grid boundary and tested the inside of each segment. It measured sight and hearing before the creatures moved, then checked direct and path distances for contact after the move. On the sneak the first audible step was 2.161510 m away by the path, inside the 2.5 m hearing radius. No rule pushed the Listener toward the guard.

## Pictures

MEASURED: Left eye on the left, right eye on the right. These are opaque depth diagrams of the room and stand-ins, not WebGL screenshots. The blue head, yellow ears, amber bulb and red mouth identify parts. The comparison omits glass, game text, light and fade. The actual headset image, contrast and comfort are UNKNOWN.

- [1593, the corridor catches](../../deliver/Horror%20VR%20Game%20-%201593%20-%20Two%20corridor%20catches%20on%20the%20walk%20and%20the%20sneak%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). On the walk the bulb covered 2,543 / 2,500 samples at contact. On the sneak the Listener was behind the guard. None of its geometry projected into either view through +6. An ear entered both eyes at +7 (828 / 811), the head at +10 (99 / 100). At +18 the head covered 111,729 / 112,009 samples.
- [1594, the sprint](../../deliver/Horror%20VR%20Game%20-%201594%20-%20Sprinting%20through%20the%20Armour%20hall%20to%20the%20motion%20sensor%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The turn at D10 at 306.75, the sidestep at 309 and the first key at 313 on the immediate run.
- [1595, the last two keys](../../deliver/Horror%20VR%20Game%20-%201595%20-%20Pressing%209%20and%20trying%20Enter%20at%20two%20depths%20in%20a%20stereo%20keypad%20test%20at%204x%20-%201280x2100.jpg). One fixed fourfold crop in both eyes. Holding 9, then the two releases at 318.25. The short press kept the ring on Enter. The full press left a green signal.
- [1596, the look back](../../deliver/Horror%20VR%20Game%20-%201596%20-%20Lowering%20the%20tablet%20one%20step%20apart%20and%20the%20Lamplighter%20closing%20in%20during%20a%20stereo%20depth%20test%20-%201280x2100.jpg). At 326.25, with identical position and eye transforms, the Lamplighter covered 686 / 680 samples on glance and 14,818 / 14,968 on linger. The bottom row is 18 steps into the latter catch. The head covered 70,076 / 69,490 samples and the mouth interior 10,805 / 10,660. There were no visible bulb samples in that row. The cause is UNKNOWN.

Each JPG is 1,280 × 2,100. Each of its three rows has a 60-pixel heading and two 640 × 640 views. All four were inspected at full size. The twelve rows rebuilt from the inputs and the four files matched the originals byte for byte. The shared copies decoded to the same RGB values. The existing [Preview 06](lead-991-night.md#preview-06) is a separate silent 26-second edit with flashes at 13–14.5 seconds.

## Repeat the check

Run one command at a time from the project root, with the free-space guard and a new output directory. The direct player and installed XR loop both start at the title. The second command repeats the XR visits. The last commands rebuild the indicated poses and verify the JPGs. These are input and geometry tests, not a browser or hardware benchmark.

```sh
node tools/lib/backtrack-check.mjs
node tools/lib/backtrack-room.mjs
node tools/lib/backtrack-depth.mjs
node tools/lib/backtrack-stills.mjs labels
node tools/lib/backtrack-stills.mjs write out/work/backtrack-check
node tools/lib/backtrack-stills.mjs read out/work/backtrack-check
```

MEASURED: Node 20.20.2. The nine direct and XR pairs matched on 174,408 body steps and 11,634 night callbacks. The checks covered 1,086 patrol and contact decisions from 293 seconds onward, 438 keypad readings and 9,185 emulated XR frames. The views are 63 mm apart. All 56 original paired poses matched in the expanded set of 74. The expanded run checked 1,238 independent triangle rays.

Three checks needed correction. The first route draft reused the north turn label. The first multi-route audit mistook the list of faults that occurred for the list of completed repairs. The corrected test checks jobsFixed, the fixed times and the words of the night report separately. The records check expected the replay list to start with the walk because the pictures do. The replay list starts with the sprint. The check now verifies both orders and matches each picture by route and pose. None of these corrections changed the game.

- Service corridor SHA-256: dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5. Armour hall: 9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c.
- Matched controls and results: 7ecd685aed7e0eda6ed9057816e9e70315a102e76ba597f8fb2df92881ce4cb0. Movement and picture cross-check: 72a6c6f49bd5659dfacc86bc79f9e1143e40ea4ab70a7f060f0a3a36fa279994.
- Picture evidence: 1838dcf8837e337b78a28ad4c60fd6a5be5cddb62effd901a90741a2687aade9. Picture index: 94b40ced2bde38bf5f72b311ccc1f1c6894284fd0bed6f62b6570078e3bc686a.

The six depth results, SHA-256:

- walk: e369022fb8309e1c622b0b76e44f76f2afa98b6c63298aba2b0ab4ff09c2ab39.
- quiet: 16f95f2bd79cdb267d72bfe9f6e20fbcda00d1ab84d944df91c47d16412f4599.
- sprint: efe3c45380cc61a5cc9e17673b280f0f84a6733e9d2061d08620f6ac6447a749.
- shallow: 9f6b2c228e88a83a704701145e3334e0ecb5f24644df82c73bb6da83258fe77b.
- glance: 745565999213a056cf9d17b81adc53483e112dcb62ab2049c497fc8f47fbb57d.
- linger: f48ba5c5ba6ddcd518617761127f0def8deb625107e74a76dd680d646f56c22b.

## The next run

MEASURED: The final rebuild of the four diagrams began with 2,106,648 KiB free, below the XR minimum of 2,125,824 KiB before output. The [paired lid recording](lead-1196-crosshand.md#what-changed-hands) remains open. The game and site were not changed.

R740: check free space before recording. Above 2,125,824 KiB plus output, record both sarcophagus lid paths on both fixed grips in the same browser. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue from the J6 repair. Replay from the title, trigger the measured tablet pursuit and try to outrun the Lamplighter instead of standing at the panel. Use the open Armour hall hide, check the grip by hand and compare with the earlier tablet close. Keep real patrols and record the next alert or the first catch. No fourth Staff variant or installation from depth alone.
