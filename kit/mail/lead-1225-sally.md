# From the Storage wardrobe to the Armour hall alarm

Dec 26, 11:18:01 PM MT, lead 1225, R760. MEASURED: On Night 1, the Listener caught the sprint from the Storage wardrobe. Waiting another quarter second on a later attempt put the same run outside its hearing range. Either hand could finish the third repair. Sneaking all the way worked without the extra wait. The [playtest route](../../FLOWS.md#from-the-wardrobe-to-the-armour-hall-keypad) leaves the player in control of the turn.

These are scripted controller runs from the title of the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). They stop at a catch or a checkpoint, not at dawn. No change to the playable game, the patrol, the sight lines, hearing, the camera or the lighting.

## When to leave

MEASURED: Night 1, seed 1. The [recording](../../tools/lib/sally-input.mjs) keeps the Workshop throw and booth, the window repair at 99 seconds, the confessional, the pipe repair at 374 seconds and the [sprint to the wardrobe](lead-1224-ward.md#two-ways-out). The guard was hidden at step 22741. The Listener stopped searching at 23940. Each second has 60 movement steps and four checks of the night rules.

The guard kept the flashlight off. The motion sensor broke at 31320, or 522 seconds. The tablet changed at 31321 to “4:21 AM” and “Broken: Motion sensor (Armour hall)”. Still in cover, the guard switched from Camera 8 to 9, 1, 2 and 3. The table uses the first free step after the push, not the squeeze or the first footstep. Additional waits following the camera check are measured from the same hand position after lowering the tablet.

| When the guard left | First free step | Sprint | Sneak |
| --- | ---: | --- | --- |
| During the search | 23506 | Listener catch at 23595 | Listener catch at 24330 |
| Ten seconds later, now on patrol | 24106 | Listener catch at 24225 | Statue catch at 26460 |
| After the motion sensor alert and camera check | 31606 | Listener catch at 31665 | Fixed at 34785 |

MEASURED: A walk after the alert also ended in a Listener catch, at 31710. A 149 mm push left the guard inside. A 151 mm push crossed the 150 mm threshold at 31559, started the exit at 31561 and returned control at 31606. Moving the same distance with the hand open did not work. Both hands gave those results.

## A quarter second in cover

MEASURED: The [paired inputs](../../tools/lib/sally-route.mjs) differ by one extra hold of 15 steps before reaching for the door. Remove that hold and the input sequences match. The player ran across Storage and through the Service corridor. The Listener either broke into a hunt or stayed on patrol.

| Extra wait | First free step | What the Listener heard | Result |
| ---: | ---: | --- | --- |
| 9.25 s | 32161 | Step 32295 at 19.84 m | Caught at 32580 |
| 9.50 s | 32176 | Nothing. Closest running step 32310 at 20.29 m | Fixed at 33420 |
| 10.00 s | 32206 | Nothing. Closest running step 32340 at 21.19 m | Fixed at 33450 |

The [running-step range](../../config/rules.json#L76) is 20 m on this build. The [hearing check](../../src/sim/night.js#L313) uses the distance along the route before the Listener moves. At 32310 its straight-line distance after movement was 19.763242 m. Using that later distance would incorrectly predict a hunt. The test reconstructed the distance before each sound and compared the prediction with the Listener’s record of what it heard.

To watch the chase, turn left at the corridor rather than right and use the stick to run backward. Turn right instead of left at the far end. Across both matched runs, facing the other way changed neither the path nor what the Listener did. The [player](../../tools/lib/sally-input.mjs) makes the turn, not a cut or a camera lock.

## The last key

MEASURED: Both the sneak and the delayed sprint covered 43.3 m from the wardrobe exit to the keypad. The route passes the rack, the two doorways, the mounted knight and the cannon. The guard stopped at (0.95, 23.3) facing the west wall. In both approaches just the first three keys worked when the final press was too shallow.

The ring moved from 1 to 5 to 9 to Enter. The [contact check](../../src/xr/fix.js#L913) uses the distance past the resting face, not the visible travel of the cap. The threshold is 6 mm. A 5 mm press on Enter left three seconds of work credited, one second still due and the strobe active. At 10 mm each key earned four quarter seconds. The last one cleared the fault and the strobe stopped. The recorded fingertip and view were identical just after both releases.

On the 9.50-second sprint the last credit fell at 33420 (557 seconds) and the signal went green at 33421. The result on Camera 3 changed from 4:38 to 4:39 AM as the minute rolled over at 33481. The full press still said “Nothing broken right now.” The shallow press still listed the motion sensor. On the sneak the repair finished at 34785 (579.75 seconds) and the clear tablet read 4:50 AM at 34835. Keeping the same hand motion without opening the tablet also finished at 34785.

## Pictures

MEASURED: [Stereo depth](../../tools/lib/sally-depth.mjs) at the recorded eye poses, 90° field of view and 63 mm separation. Colours distinguish surfaces. They do not show the light in the room. The [sight checks](../../tools/lib/sally-sight.mjs) stop before the catch animation. A later close-up cannot establish what the player saw on the last stride.

- [1665: right grip and the immediate sprint](../../deliver/Horror%20VR%20Game%20-%201665%20-%20Pushing%20out%20of%20the%20wardrobe%20and%20meeting%20the%20Listener%20stand-in%20on%20the%20sprint%20in%20stereo%20depth%20-%201280x2100.jpg). Push out, then run past the rack. At 31626 the Listener stand-in’s head, ears and jaw reached both eyes. By 31665 part of its body still filled the view, but neither eye had a head sample.
- [1666: the chase and the near miss](../../deliver/Horror%20VR%20Game%20-%201666%20-%20Looking%20back%20at%20the%20Listener%20stand-in%20after%20two%20exits%20a%20quarter%20second%20apart%20in%20stereo%20depth%20-%201280x2100.jpg). Same place and instant at 32580: facing ahead neither eye picked up the Listener. Looking back gave 3,775 left and 3,765 right head samples, plus both ears and the jaw. On the later sprint at 32595 the same look back picked up just two head samples in each eye. The Listener was still on patrol.
- [1667: past the knight and cannon](../../deliver/Horror%20VR%20Game%20-%201667%20-%20Sprinting%20past%20the%20mounted%20knight%20and%20cannon%20to%20the%20Armour%20hall%20keypad%20in%20stereo%20depth%20-%201280x2100.jpg). The successful sprint seen facing ahead. The three views are from the same visit: entering at 32755, passing the exhibits at 32866 and facing the panel at 33088.
- [1668: two releases at the same step](../../deliver/Horror%20VR%20Game%20-%201668%20-%20Holding%209%20and%20releasing%20Enter%20after%20a%20shallow%20or%20a%20full%20press%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). A fourfold crop. Hold 9 at 33316. After the shallow Enter press the ring remained and the indicator was red. After the full press the ring was gone and the light was green. Both release pictures are at 33421.

MEASURED: Over 121 consecutive steps ending at 32580, facing ahead yielded no Listener samples in either eye. Looking back yielded the head, both ears and jaw in both eyes at every step in the 160-pixel check. The later patrol is too small to judge at that resolution. UNKNOWN: in-game contrast, recognisability in the headset, comfort, headset frame rate and the live revision. Keep the look back as a possible trailer shot, not a forced turn.

## Repeat the check

Use Node 20.20.2, the installed game tree 3935a436e984b335961fce5fde3a03bbc0001aee, the current tools and a fresh output directory. Run one command at a time from the repository root. The first command verifies the previous 38 visits without loading the new hall. The [test loader](../../tools/lib/strips-route.mjs) adds the hall and checks its four movable keys only on request.

```sh
node tools/lib/ward-route.mjs both all
node tools/lib/sally-route.mjs both all
node tools/lib/sally-sight.mjs left
node tools/lib/sally-sight.mjs right
node tools/lib/sally-plates.mjs labels
node tools/lib/sally-plates.mjs write out/work/plates517
node tools/lib/sally-plates.mjs read out/work/plates517
```

MEASURED: 17 recordings per hand, 1,074,184 movement steps and 429,570 display updates. Sixteen catches, ten third repairs, four short or open-handed pushes that left the guard inside and four shallow Enter presses that left the alarm on. All catches reported two completed repairs, the correct attacker and a scream event followed by a hit. This checks the order of events, not the audio mix.

MEASURED: 16 stereo tests, 1,188 pairs at 160 pixels per eye and 82 at 640. The [picture maker](../../tools/lib/sally-plates.mjs) replayed six visits. Each of twelve distinct pairs matched the original step, hand, pose record and uncompressed pixels. The four JPEGs matched the rebuild byte for byte. The checks below are SHA-256.

| Check | Digest |
| --- | --- |
| 30 inputs for the room and prop loader | 70de772d2cc3df146b61e61d932f66fc891ea25db3625b97ade47304d9d04996 |
| Prior 38 wardrobe and blocked-cover visits | f3dcae9eb5956c6b7dc568857dc938c63139b65bcd7b01c73e7aae7aab1a5135 |
| All 34 new visits | f9d4c148b67b08717754969f303076c827705e5ee4999121b23fbf5e05eaeea9 |
| Tablet observations | 11aad7441e686d58de2e9df57505a14509341b7a3900d51d5dbd294563d7ceeb |
| Both sets of eye checks | bb7dab13999ba736abc2ebae5f010c4f996224b25962ba913eca5f2a08cb3816 |
| Six selected visits | 32c412c38cab3d205e70286ff3d9cf7c9833cfa4ff95478d7adb77f2217695f3 |
| Picture inputs | 70f111903e4eb481d54cc0877c51be8a351c59dc7fbfd6ef17d669f74aca81f6 |
| Picture record | 22d95684945122a13a90c3f40753f4be87d9750683478f25cecef7f938ff5895 |
| Combined check | cf1708dbc368586fc83625d8a8db48bdc2d4a66794cc627c799c82a9e950fc16 |

## The next run

R761: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise take the successful delayed sprint past the keypad. Compare moving straight away with checking Camera 3 first. Try the sentry box and campaign tent with either grip, follow the patrol to dawn or a catch and check the report. Keep the shallow Enter as a control. Do not move the player or change a patrol to force an ending.

STATED: [Managed cloud GPU whenever beneficial](../addenda/03-cloud-only.md). The earlier refusal was reported. No repeat, personal render or Runpod without permission. Preserve the [installed instruction](lead-1193-sill.md#what-the-player-gets) and the [three outcomes](lead-1192-ledge.md#the-three-routes).
