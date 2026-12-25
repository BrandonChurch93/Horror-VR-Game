# Four seconds earlier at the Staff room phone

Dec 25, 4:56:39 AM MT. Job 539, lead 1157, R692. MEASURED in software Quest 3 emulation on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98). Skipping four stops to turn got the guard to the phone four seconds earlier. Both runs finished the repair at 296.75 s, cleared the tablet alert and ended in a Lamplighter catch at 299 s. At the moment the guard first gripped the handset on the old route, the spring had already started pulling it back toward the hook on the new route. The left grip was still closed. The guard spent the 2.25 seconds between the repair and the catch at the wall.

## The run across the museum

Start at the title on seed 9. Keep the repaired motion sensor, the closed sentry box, the [campaign tent](lead-1155-awning.md#repeat-the-check) and the [immediate left-hand exit](lead-1156-bellwire.md#the-exits). Leave the flashlight off. The first 538 controller packets, 1,101 rule callbacks and 10 shared stereo views match the original run. The left glove still takes the edge at step 16337, the game accepts the slide at 16356 and the guard is back outside at 16411.

The [new route](../../FLOWS.md#reaching-the-phone-without-stopping-at-every-turn) saves time, not distance. It replaces four stationary quarter turns with changes of direction on the left stick. Click once to sprint. Keep facing up the aisle across the Great Hall, go through the Service corridor, enter the Staff room and sidestep around the table. Centre the stick for the turn toward the phone. Walk the last stretch.

| From the tent | Old step | New step | Time saved in seconds |
| --- | ---: | ---: | ---: |
| Arch | 16599 | 16599 | 0 |
| Dais | 16861 | 16801 | 1 |
| Glass | 16973 | 16853 | 2 |
| Mammoth | 17033 | 16913 | 2 |
| Corridor | 17131 | 17011 | 2 |
| Staff room door | 17431 | 17251 | 3 |
| Table | 17558 | 17318 | 4 |
| Past the table | 17588 | 17348 | 4 |
| Phone wall | 17660 | 17420 | 4 |
| End of walk | 17752 | 17512 | 4 |

The [movement replay](../../tools/lib/switchback-play.mjs) matches each of the 951 moving steps, including 919 running and 32 walking. Of those running steps, 532 used a sideways input. Maximum distance between corresponding positions: 0.000e+0 m. Both paths cover 62.333 m. The guard crossed the same three doorways in order: D13 at step 16667, D11 at step 16989, D4 at step 17274. In both new runs, the guard bumped the chair at 289.75 s. No teleport, new sprint speed, path through an obstacle, patrol change or extra time.

## The last quarter second

MEASURED: the handset uses the same left-hand grip and arc. Each recording matches 189 steps of the interrupted input through the old contact. The [old run](lead-1156-bellwire.md#the-last-quarter-second) received nine quarter seconds by contact. The two new runs received all 16, one at each rule call from 293 to 296.75 s. Green is a repair signal, not a safe-room signal.

| Run | Grip, s | Phone credit at catch | Catch, s | Fixed jobs | Open faults |
| --- | ---: | ---: | ---: | ---: | --- |
| Original turns | 296.75 | 2.25 / 4 s | 299 | 1 | Phone |
| Sidesteps, face phone | 292.75 | 4 / 4 s | 299 | 2 | None |
| Sidesteps, face aisle | 292.75 | 4 / 4 s | 299 | 2 | None |

The night clock updates in quarter seconds. At body step 17805 the remaining 0.25 s appeared as “0.3 s”. The next body step showed the completed repair, no countdown and the first movement back to the hook. The hand was still closed. The spring had returned the receiver before the player opened the grip. Neither the pose alone nor the displayed tenth was used as proof of completion.

| Step | Night, s | Handset held | Credit, s | Tilt | Countdown | Red pixels, L / R | Green pixels, L / R |
| ---: | ---: | --- | ---: | ---: | --- | ---: | ---: |
| 17567 | 292.75 | yes | 0 | 0.0° | 4.0 s | 154 / 154 | 0 / 0 |
| 17686 | 294.75 | yes | 2 | 21.0° | 2.0 s | 154 / 154 | 0 / 0 |
| 17791 | 296.5 | yes | 3.75 | 42.0° | 0.3 s | 154 / 154 | 0 / 0 |
| 17805 | 296.5 | yes | 3.75 | 44.8° | 0.3 s | 154 / 154 | 0 / 0 |
| 17806 | 296.75 | yes | 4 | 41.8° | none | 0 / 0 | 154 / 154 |
| 17821 | 297 | no | 4 | 0.0° | none | 0 / 0 | 154 / 154 |

The [wall-light test](../../tools/lib/switchback-eyes.mjs) finds the mounted instance by position, checks its transform and colour, projects its front face into each eye and reads the central half of each dimension. At the change, all 154 sampled pixels per eye went from red to green. Both runs agreed. The original moving picture, not a redraw, supplies these values.

At step 16275 the tablet in the tent read “Broken: Phone (Staff room)”. Pressing X at 17852 brought up Camera 1. Its last refresh at 17911 read “Nothing broken right now.” All nine camera tiles and the complete text strip were in both eyes. The next X press at 17912 started lowering the tablet. At 17926 part of the tile bar still showed, but the text strip was below both views. At 17940 the tablet itself was gone.

## What the guard could see

MEASURED: Facing the phone left the Lamplighter outside the final view. Turning left put the stand-in in both eyes before contact. The tablet obscured part of the stand-in. At the hunt, removing it exposed 6,513 / 2,371 more model pixels in the aisle view, left and right. The player stayed still in both runs. In the second, the right stick turned the view 90° left for 60 steps starting at 17852. The two runs matched through 34 live stereo views before the turn. Positions, patrols, recognition, repair progress, hunt and catch still matched afterwards.

| Night, s | Lamplighter | It saw the guard | Direct distance, m | Path distance, m |
| ---: | --- | --- | ---: | ---: |
| 296.75 | patrol | no | 4.256 | 5.000 |
| 297 | patrol | no | 3.936 | 4.650 |
| 297.25 | patrol | no | 3.624 | 4.296 |
| 297.5 | patrol | no | 3.388 | 3.946 |
| 297.75 | patrol | no | 3.172 | 3.596 |
| 298 | patrol | no | 2.954 | 3.556 |
| 298.25 | patrol | no | 2.724 | 3.252 |
| 298.5 | chase | yes | 2.123 | 2.195 |
| 298.75 | chase | yes | 1.446 | 1.495 |
| 299 | chase | yes | 0.776 | 0.795 |

Line of sight above belongs to the Lamplighter. To measure the reverse view, remove only the stand-in at the identical pose, keeping its illumination. The bulb is part of the model. A head-region pixel is a change inside the projected region, not proof of a readable face. A strong change exceeds three levels in the mean of the RGB channels. Pairs are left / right.

| Facing | Step | Tablet | Bulb centre | Model pixels | Strong | Strong in head region |
| --- | ---: | --- | --- | ---: | ---: | ---: |
| Phone | 17911 | up | left / left | 0 / 0 | 0 / 0 | 0 / 0 |
| Phone | 17912 | lowering | left / left | 0 / 0 | 0 / 0 | 0 / 0 |
| Phone | 17926 | lowering | left / left | 0 / 0 | 0 / 0 | 0 / 0 |
| Phone | 17940 | down | left / left | 0 / 0 | 0 / 0 | 0 / 0 |
| Aisle | 17911 | up | inside / inside | 1,307 / 5,339 | 1,283 / 5,277 | 0 / 0 |
| Aisle | 17912 | lowering | inside / inside | 1,140 / 6,663 | 1,105 / 6,492 | 123 / 109 |
| Aisle | 17926 | lowering | inside / inside | 16,457 / 16,625 | 16,015 / 16,293 | 2,105 / 2,109 |
| Aisle | 17940 | down | inside / inside | 29,482 / 31,795 | 27,070 / 29,507 | 6,994 / 6,941 |

For the three samples with the tablet still drawn, compare the model with and without the tablet at the same pose. No other prompt was drawn. Count pixels newly exposed by taking away the tablet rather than inferring obstruction from a difference in totals. The model totals include the light on its stalk. The tests do not remove room walls.

| Facing | Step | Tablet area | Model with tablet | Model without | Newly exposed | Recoloured |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Phone | 17911 | 58,842 / 60,546 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Phone | 17912 | 70,607 / 72,469 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Phone | 17926 | 10,802 / 10,917 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Aisle | 17911 | 59,130 / 60,826 | 1,307 / 5,339 | 7,820 / 7,710 | 6,513 / 2,371 | 16 / 75 |
| Aisle | 17912 | 70,607 / 72,468 | 1,140 / 6,663 | 8,666 / 8,428 | 7,526 / 1,765 | 84 / 61 |
| Aisle | 17926 | 10,802 / 10,917 | 16,457 / 16,625 | 16,457 / 16,625 | 0 / 0 | 0 / 2 |

At step 17911 the tablet left some of the body visible, but neither eye had a strong change in the head region. Removing only the tablet at that same pose revealed 941 / 943 strong head-region pixels. At step 17926, with the tablet almost down, the counts were 2,105 / 2,109 with or without it. These are two separate moments in the chase. Only the comparison within each step isolates what the tablet covered.

At contact the rule clock stops at 299 s. The lunge continues. The two columns count changed pixels against the same scene without the stand-in. Black first appears at tick 85 in both sequences.

| Ticks after contact | Facing phone | Facing aisle |
| ---: | ---: | ---: |
| 0 | 0 / 0 | 41,055 / 36,477 |
| 1 | 0 / 0 | 40,770 / 36,430 |
| 6 | 30,884 / 17,303 | 37,531 / 33,654 |
| 12 | 46,305 / 42,597 | 59,679 / 52,694 |
| 22 | 241,193 / 237,834 | 243,461 / 237,834 |
| 42 | 260,708 / 257,055 | 265,315 / 257,055 |
| 84 | 259,294 / 257,422 | 259,826 / 257,422 |
| 85 | 0 / 0 | 0 / 0 |

The earlier sentry box padlock prompt still clips at step 7281. UNKNOWN: whether a player can recognize the Lamplighter in time, the exact transition between samples, and comfort or performance on a physical Quest. Sound was off. The creatures are stand-ins. This is not a check of the final art or audio.

## Pictures

Each row is the original moving view, 640 × 640 pixels per eye, left then right. Only the caption is outside the game. No diagnostic layers, cropping or brightening. The last row of 1440 is 42 ticks after contact.

- [1438: Passing the mammoth, slipping around the table and taking the handset](../../deliver/Horror%20VR%20Game%20-%201438%20-%20Strafing%20across%20the%20Great%20Hall%20and%20taking%20the%20Staff%20room%20handset%20in%20emulated%20VR%20-%201280x2100.jpg)
- [1439: Last red signal, first green signal and Camera 1 after the repair](../../deliver/Horror%20VR%20Game%20-%201439%20-%20Last%20red%20signal%2C%20green%20light%20and%20clear%20phone%20alert%20in%20emulated%20VR%20-%201280x2100.jpg)
- [1440: Turning toward the aisle with the tablet up, lowering it and getting caught](../../deliver/Horror%20VR%20Game%20-%201440%20-%20Turning%20from%20the%20phone%20and%20the%20Lamplighter%20stand-in%20catching%20the%20guard%20in%20emulated%20VR%20-%201280x2100.jpg)

## Repeat the check

Use the [R691 recordings and their prerequisites](lead-1156-bellwire.md#repeat-the-check). Keep all earlier recordings available and run one job at a time with the workspace and disk guards. The shared images are for storage only. Both new visits started at the title. The test independently recorded and verified moving pictures before storing exact duplicates by reference.

```sh
export DIORAMA=out/work/diorama532
base=out/work/bellwire538
d=out/work/switchback539
p=out/work/proof449
node tools/lib/bellwire-check.mjs "$base" out/work/awning537
node tools/lib/switchback-live.mjs
node tools/lib/switchback-play.mjs
# For a new capture choose fresh d and p paths. Run this once:
# node tools/lib/switchback-run.mjs run "$d" "$base"
node tools/lib/switchback-run.mjs read "$d" "$base"
node tools/lib/switchback-check.mjs "$d" "$base"
node tools/lib/switchback-guards.mjs "$d" "$base"
# Use write only for the first creation of a new picture folder.
node tools/lib/switchback-stills.mjs read "$d" "$p"
```

| Facing | Packets | Body steps | Rules | Stereo samples | Paired layers | End time, s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Phone | 613 | 17,941 | 1,197 | 46 | 307 | 299 |
| Aisle | 613 | 17,941 | 1,197 | 46 | 307 | 299 |

MEASURED: 1,226 packets, 35,882 body steps, 2,394 rule calls, 92 stereo samples, 614 paired layers including diagnostic redraws, 12 camera refreshes and 252 successful game requests. The [negative tests](../../tools/lib/switchback-guards.mjs) rejected 94 modified copies, including 24 single-eye pixel changes and 8 wrong-colour samples. The [picture check](../../tools/lib/switchback-stills.mjs) reproduced all three JPEGs byte for byte. The original route and its pictures also reproduced.

- Game tree: 014d371ffd7f83054a36ccfd4a88d6bad980ea3d. Package manifest: b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145. Renderer: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver).
- Original phone visit: c038e5f07e0627631c561ca147e3d562e2c2a73c09ca9c85d10e7565dfd0809e. New input and observer programs: 9f77d23d7a369f6b38b92f53e9b3b6d1c39c10c72092b5931a84086d859cd7e0.
- Recordings: 604765196d1fdfc1f9416bdaa27da46648c4542d4c764d0328acf413b99373c7. Additional storage: 16,865,392 bytes. Replay: 0cb4ee557c34de9be77ce04d162ba039ed60429b8245e60a2d1ad64137d295d6.
- Negative tests: bed2622e9edae4221c8382685d2b87bfa7f5f75bfe3dd49f59ae3ce5b35a07f1. Picture index: af6f658d6b8edea079bbbc2b7b91682f885efb7d4a518df461888414579d009e.

## The next run

MEASURED on the [floor grid](../../src/game/body.js#L21): at the first green picture the guard stood at (42.9, 2.2) m. The [Staff locker](../../data/map.json#L2324) entry is at (49.2, 1.45) m, 6.34 m away in a straight line. Checking all four body corners at every grid crossing and halfway between crossings found no blocked cell on that line. The locker stays available under the [night rules](../../src/sim/night.js#L136), but its door makes noise. UNKNOWN: whether the guard can take the grip, pull the door and hide before being seen. Moving can change the hunt itself.

R693: On seed 9, replay the immediate left-hand exit and the quicker stick route through the first green signal at step 17806. Run for the Staff room locker H6 instead of standing at the phone. Compare leaving at once with checking the tablet first. Use the actual grip and door. Keep both eyes, any catch, and the view of the search if the guard gets inside. No forced hiding, altered clocks, flashlight assistance or patrol changes.
