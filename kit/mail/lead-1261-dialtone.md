# The run back to the recorder

Horror VR Game · R796 · Dec 27, 10:51:50 PM MT · Armour hall, Sculpture court and Security office

MEASURED: The guard can restore the cameras by 4:40 AM on the same night as the [sentry box escape](lead-1260-bastion.md#one-step-between-escape-and-catch). The risky part is deciding when to leave. In two late attempts a quarter of a second changes who is in the moonlight when the Statue gets a clear view. The guard who leaves first gets the cameras back. The other gets a finger to Restart just as the Statue catches up.

This is a controller replay of the existing game, not an update to the playable files. The catches use stand-ins. The pictures show geometry in both eyes, not the lighting, screen text or camera image a player will see.

## Out of the sentry box

MEASURED: Start at the title on seed 19. Keep the Workshop repair at step 7,485, the Riser cupboard entry at 9,781 and the Armour hall keypad repair at 20,535. Switch off the flashlight at 20,940. The guard is hidden in the sentry box at 21,211. The recorder fails at 31,935. Camera 3 shows the outage on the next step, at 4:26 AM.

The right-hand run preserves 12,727 input records through step 32,105, with the tablet down. Take the inside grip at 32,136. Holding the grip and pushing 149 mm does nothing. With the glove open even 151 mm does nothing. With the grip held, 151 mm reaches the 150 mm limit and sends one exit request at 32,164. The door starts opening at 32,176. The guard is free at 32,221.

Sprint past the armour, through D15 into the Sculpture court, past the plinth, then through D20 into the office. The immediate sprint crosses the doors at 32,575 and 32,923. The path from outside the box to the recorder measures 47.533333 m. These times are simulation steps at 60 per second. A rule update takes place every 15 steps.

| Pace | Extra time inside | Moving steps | Recorder fixed | Result by the end of the test |
| --- | ---: | ---: | ---: | --- |
| Sprint | None | 713 | 33,600 | Both camera requests return |
| Walk | None | 1,426 | 34,320 | Both camera requests return |
| Sneak | None | 2,852 | 35,745 | Both camera requests return |
| Sprint | 24 s | 713 | 35,040 | Both camera requests return |
| Sprint | 40 s | 713 | 36,000 | Statue hunts at 35,220 and gives up at 36,240 |
| Sprint | 57.75 s | 713 | 37,065 | The guard finishes the repair |
| Sprint | 58 s | 713 | Not fixed | Statue catches the guard at Restart |
| Sprint | 75.75 s | 702 | Not fixed | Listener catches the guard on the move |

## Restart and the tablet

MEASURED: The switch uses the fingertip, not a grip or trigger press. It needs 6 mm of travel. On the immediate sprint, 5 mm at 33,120 leaves the recorder offline. Holding at 5 mm for another eight seconds still earns no repair time. Moving to 8 mm at 33,121 and holding for 32 rule updates repairs J11 at 33,600. The lamp shows green at 33,601.

Lifting the finger one update short at 33,586 saves 7.75 seconds but does not clear the fault. Withdrawing for one second and then holding for the last quarter second fixes it at 33,660. On the unfinished attempts the tablet still reports “Broken: Cameras (Security office)” for both camera selections.

On the immediate full press, the tablet requests Camera 3 at 33,647 and Camera 4 at 33,708, both at 4:40 AM. It reports “Nothing broken right now.” Eleven draw requests for each camera bring the total from 56 to 78. These are requests to the renderer, not a test of the resulting video. At 33,859 the guard is free at (25.3, 36.716667), tablet and flashlight down, with all three repairs complete. The replay stops there, not at dawn.

## A quarter second in the moonlight

MEASURED: A separate check of the rules delayed the same sprint by zero to 90 seconds in quarter-second steps. Each of the 361 attempts started the night afresh. The first catch was by the Statue after a 58 s wait. The first Listener catch was after 69.25 s. These are the boundaries for this sequence of inputs on this seed, not survival odds or a general limit on waiting.

In the controller runs, one metre separates the two guards at the sight check at 36,105. Both have a clear line to the Statue. Neither has the tablet or flashlight on.

| Wait | Guard position | Surface at the sight check | Distance to Statue | Sight limit | Outcome |
| --- | --- | --- | ---: | ---: | --- |
| 57.75 s | (8.5, 34.383333) | Dark | 13.684187 m | 8 m | No hunt |
| 58 s | (8.5, 33.383333) | Moonlit | 12.75109 m | 30 m | Hunt starts |

The earlier runner crossed the moonlit spot at 36,090 while the line of sight was still blocked. The later runner reaches the same spot with the line open. At 36,600 the fingertip is 5 mm into the cap. The catch happens before the first full press. The measured contact distance is 0.989699 m.

Looking at the recorder hides the Statue behind the guard. Turning back shows its head in both eyes on the same step. The button stays nearby, but looking away drops its instruction. Neither orientation gives the guard repair time before contact.

## The Listener in the doorway

MEASURED: After 75.75 seconds of extra waiting, the Listener hears the sprint on 16 rule updates. The hunt starts at 37,335. At 37,500 only a small part of the head shows past the doorway. One second later the Listener has closed the gap and catches the guard at a rule distance of 0.512601 m. The guard covered 46.8 m without reaching the button.

In each paired test the guard can look back by turning and countersteering. The two runs keep the same footsteps to six decimal places, creature paths at that precision, events, door crossings and contact. The maximum unrounded position differences were less than one millionth of a metre. Six distance readings in the Statue comparison and five in the Listener comparison rounded one millionth of a metre apart. The checks keep the exact steps and fields rather than treating the two records as identical.

There is a second way to lose on the immediate sprint. Leave the light off on the earlier approach to the sentry box instead of using the brief beam. The guard still gets inside. The Lamplighter hunt never starts, and the later patrol is different. With the very same exit timing, the Listener now hears the guard at 32,850. It catches the guard moving at 33,000, after eleven hearing updates, 0.116667 m away. J11 is still down.

The independent rule check removed only five flashlight readings, at 20,865, 20,880, 20,895, 20,910 and 20,925. Fresh runs using the controllers reproduced the catch. The rule position at contact is (25.166667, 37.45). The moving body takes one more stride before the catch screen at 33,001. Its final position is (25.233333, 37.45). Both installed hand choices reproduce the repair on the brief-beam route and the catch on the unlit one. The separate [hand-switch trial](lead-1257-torchpass.md#changing-hands-in-cover) agrees on both. It remains outside the game.

STATED: For the trailer, keep the 40-second wait as a real near miss, with the Statue hunting while the guard works. The 58-second wait gives a different take: the guard reaches out, turns from Restart and finds the Statue there. On the Listener take, keep the last second of the backward sprint so the doorway reveals the creature before the lunge. Do not splice the restored feed into either failed run.

## Pictures

- [1772. Push, sprint and Restart](../../deliver/Horror%20VR%20Game%20-%201772%20-%20Right%20grip%20exit%20from%20the%20sentry%20box%20and%20sprint%20to%20the%20office%20recorder%20in%20stereo%20depth%20-%201280x2100.jpg). The inside grip, the court and the held button. The grip shows in both eyes at 32,164 but the glove does not. At 33,360 the glove and button are both visible and the game has counted 3.75 seconds.
- [1773. Two presses and Camera 3](../../deliver/Horror%20VR%20Game%20-%201773%20-%20Two%20presses%20on%20Restart%20and%20Camera%203%20back%20on%20the%20tablet%20in%20stereo%20depth%20-%201280x2100.jpg). Two matching views at 33,601, enlarged four times, then the feed surface at 33,707. The words and requests were checked separately.
- [1774. The Statue at Restart](../../deliver/Horror%20VR%20Game%20-%201774%20-%20Facing%20Restart%20or%20looking%20back%20at%20the%20Statue%20on%20the%20same%20step%20in%20stereo%20depth%20-%201280x2100.jpg). Two directions at 36,600, followed by the turned view 0.30 seconds into the catch. The head occupies zero samples facing the panel and 4,087 left, 4,131 right looking back.
- [1775. Looking back at the Listener](../../deliver/Horror%20VR%20Game%20-%201775%20-%20Looking%20back%20at%20the%20Listener%20on%20the%20delayed%20sprint%20to%20the%20office%20in%20stereo%20depth%20-%201280x2100.jpg). The sprint, last view and lunge. Left and right head samples rise from 79 and 63 to 4,086 and 4,124, then 234,999 and 235,344 at 0.40 seconds into the catch.

MEASURED: Four 1280 × 2100 JPGs. The [stereo check](../../tools/lib/dialtone-plates.mjs) samples 640 × 640 points per eye. It records twelve distinct pairs from five title starts. The colours identify surfaces and their depth. The two capture passes match on all twelve pairs.

UNKNOWN: visibility in museum lighting, the glove under the inside mask in WebGL, the appearance of the camera picture, headset performance, comfort and signed-out Quest access. No browser or physical headset footage was taken for this test.

## Repeat the test

MEASURED: Node 20.20.2 with the project dependencies. Use a fresh output directory and run one group at a time. The [input sequence](../../tools/lib/dialtone-input.mjs) uses both sticks, head motion, the grip, a fingertip and tablet controls. The [scene loader](../../tools/lib/dialtone-room.mjs) checks 38 room and prop records across eight rooms. The [checks](../../tools/lib/dialtone-check.mjs) use the game's body, hand controls, rules, sight, hearing and camera requests. No teleport, jump in the clock, forced alert or steering of enemies.

```bash
set -euo pipefail
for group in routes grips button edge chase hands switch survey; do
  node --max-old-space-size=3900 tools/lib/dialtone-check.mjs "$group"
done
node tools/lib/torchpass-build.mjs
node tools/lib/torchpass-build.mjs
node tools/lib/dialtone-plates.mjs labels
node --max-old-space-size=3900 tools/lib/dialtone-plates.mjs write out/work/replay-dialtone-pictures
node --max-old-space-size=3900 tools/lib/dialtone-plates.mjs read out/work/replay-dialtone-pictures
```

The seven controller groups include 23 starts: eight caught, 15 still in play. There are 20 distinct input sequences: seven caught, 13 still in play. Two sequences use the hand-switch trial; the rest use the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). These totals exclude the separate survey, picture captures, exploratory runs and failed checks. The [package comparison](../../tools/lib/torchpass-build.mjs) ran twice. Only the script and the page naming it differed, with 133 of 135 files identical between the installed and trial packages.

| Result | SHA-256 unless noted |
| --- | --- |
| Game tree | `3935a436e984b335961fce5fde3a03bbc0001aee` (Git tree ID) |
| Right-hand inputs through 32,105 on the early cutoff | `96f56f65c13454af5c22439683e0ef0f2ea45bd45ac4a5eb3b9ad82f5abba910` |
| Room and prop list | `ccc42fcec007dc3e354d868ab1a4567a43404b8c0d6f69a0b876ce1fb6af61d1` |
| Five routes to the recorder | `cbf792cf1f4168af71f591ebc9594b53140846b236de7d632d9ac87e34944835` |
| Two failed exit controls | `d40eaca3b67947a7db74c6af1574cf34b4400893e463ae43df37aae59342bf34` |
| Three fingertip controls | `c47da6a9c4f11d7b3242dd31011b0a9b4c473913bfe1be3ff5fee3aa790a4a97` |
| The quarter-second boundary and turn | `8409d796af5eeb697931f37820cd8d5507cc79916bf08288ea1b0bc21a74d5fb` |
| Listener sprint and turn | `b7ee2241c0e3fd7aa8a5338894db11bafea1e2a0dfd3b918a9419c5b605ed09a` |
| 361 rule delays | `bb051f48bc10ae6e1f1294c964eb798c5c19a7a5a998d482bf206026cd04b1ef` |
| Four installed hand checks | `8159dc95cd41e374e8bf2a412ddddd3db1aa8d6e4d9163a5a8e997740537be8f` |
| Four hand-switch comparisons | `69d2839934bfb65bf2ba91bf45d74a310145f58b3d830eebb556797a32380c60` |
| Picture inputs | `170736b57deaea7bad2f8412b16d4e01d0733e512547f2926b1d89bc74bde63c` |
| Picture sessions | `6cc13442edd188137aa9e201ffd008be26005a1537ad1b73dd2b0e3e72d7b912` |
| Picture evidence | `678496d00cf22afd5726904fade9192d53cf0d4bc862a3f1641a389e68543c85` |
| Picture record | `708bc99037c3971767c50e47a958aedb8badf22da9e569e6ff7f6cacc490de46` |
| Cross-check against the controller runs | `c4d0dd95231dac653537bdb32cbc35e85a7dd4e06d693dbdf9ba209646dd0401` |
| Installed package | `c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a` |
| Hand-switch trial modules | `270b4079a6bd05041b35cc7afe838190396bb14a8513e5c70d2fe6f813c72fc9` |
| Trial package | `6d436a8fb377028468c1742542de0bba3c7be0d03e9546b2dea47a48455b144e` |

## The next run

R797: check approvals, kit, addenda, GitHub, locks, disk and prior records. Prioritise Phase 2 step 17, the verified signed-out HTTPS game-only Quest test. Keep a private address separate. Continue the same seed 19 night from the title. Start with the right-hand early cutoff, immediate sprint and full Restart hold. At 33,859 the tablet is down in the office and all three jobs are clear. Use the sticks and real grips to get to cover and reach dawn. Compare moving immediately with a quiet or later departure, look back at any pursuit and retain any catches. If dawn is reached, verify the chain, night report and fresh start. Keep an unfinished recorder as a control, the unlit branch, hand-switch trial, stall controls and both sarcophagus paths. No teleporting, forced clock, enemy steering, storage maintenance, new deployment on a wake or retry of the refused GPU job.
