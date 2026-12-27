# Getting the cameras back

Dec 27, 6:34:30 AM MT, lead 1238, R773. MEASURED: The Listener caught the guard at Restart on the immediate sprint. Turning 60° right kept the repair going but revealed part of the Listener in both eyes only 0.10 s before the catch. Turning 90° stopped the repair. Sneaking back or waiting 24 seconds in cover before sprinting let the guard restore the cameras. The same inputs worked with either hand. The [replay guide](../../FLOWS.md#from-the-sentry-box-to-the-recorder-on-seed-19) covers these choices in the installed game. No change to controls, enemies, time, sound or lighting.

## Pictures

MEASURED: each JPG is 1,280 × 2,100, with the eyes side by side. Read down the rows. Colour identifies the closest opaque surface. The pale blue figure is the Listener stand-in. These pictures test sightlines, not how the night looks in the game.

- [1712: watching the Listener while pressing Restart](../../deliver/Horror%20VR%20Game%20-%201712%20-%20Turning%20toward%20the%20Listener%20while%20holding%20Restart%20on%20the%20same%20sprint%20in%20stereo%20depth%20-%201280x2100.jpg). The same position, fingertip and instant in three replays. Facing the cabinet hides the Listener. The middle row shows its head and ears around the right of the partition. At the bottom the button is out of view and the repair has stopped.
- [1713: two presses and a tablet check](../../deliver/Horror%20VR%20Game%20-%201713%20-%20Two%20presses%20on%20Restart%20and%20the%20Camera%203%20request%20in%20stereo%20depth%20-%201280x2100.jpg). The top two rows use the same 160 × 160 area of each eye at 4×, after the finger has pulled back. Red with a ring is the failed attempt. Green without a ring is the completed repair. The flat green field in the last row marks the requested feed, not a picture from the camera.

## From hiding to the outage

MEASURED: [the input sequence](../../tools/lib/reboot-input.mjs) starts at the title on seed 19. It keeps all 12,051 rows of [the sentry box escape called watch](lead-1237-picket.md#two-sprints-to-the-same-door) through step 32090 for each hand. The Workshop repair finished at 8040, the Armour hall keypad at 21015. The guard was hidden at 21991. The recorder failed at 31935. On the next body step, Camera 3 showed “4:26 AM” and “Broken: Cameras (Security office)”. The tablet was down by 32090. The flashlight stayed off for the return.

MEASURED: pushing the door with a closed grip to 149 mm counted 149 mm, not enough. Moving an open hand 151 mm counted nothing. Both guards stayed inside. Pushing 151 mm with a closed grip reached the 150 mm travel limit and sent one exit request. On the immediate return that happened at 32149. The guard started exiting at 32161 and was free at 32206. The 45 movement steps out follow the opening, not a teleport.

MEASURED: the guard ran 47.533333 m in 713 moving steps, passing through D15 at 32560 and D20 at 32908. Smooth stick turns brought the guard to the recorder at x 25.3 m, z 36.716667 m. No path was injected. [The check](../../tools/lib/reboot-route.mjs) compares each real step with the stick input, the door openings, the grip and the game events. An ending at the recorder does not prove survival until dawn.

| MEASURED route, repeated with each hand | What happened |
| --- | --- |
| Closed grip too short or open hand | Still hidden at 32221 |
| Run immediately, three looks | Listener hunted at 32970 and caught the guard at 33165 |
| Walk immediately | Listener caught the guard at 33645, before reaching Restart |
| Wait 10 s, then walk | Statue caught the guard at 34005 |
| Wait 10 s, then run | Listener hunted at 33345, Statue at 33405. Listener caught the guard at 33480 |
| Sneak immediately | Fixed at 35730. Checked Camera 3 at 4:58 AM and Camera 4 at 4:59 AM |
| Wait 24 s, then run | Fixed at 35025. Checked Camera 3 at 4:52 AM and Camera 4 at 4:53 AM |

## Three looks at the same catch

MEASURED: the last free view is step 33165. The Listener was 1.294918 m away in the horizontal plane. This is the creature model’s origin relative to the guard, not the distance from its face to a lens. The guard, pursuer, fingertip and catch step matched across the three sprints. The two optional looks also tilted 6° farther down. No forced head motion was added to the game.

| MEASURED look | Visible Listener samples, left / right | Head only, left / right | Repair time credited at catch |
| --- | ---: | ---: | ---: |
| Face Restart | 0 / 0 | 0 / 0 | 1 s |
| 60° right | 18,904 / 21,671 | 4,809 / 4,927 | 1 s |
| 90° right | 11,204 / 12,634 | 2,613 / 2,513 | 0.5 s |

MEASURED: facing the button with the left hand pressing, 1,596 left-eye and 1,981 right-eye samples would have hit the Listener alone. The flashlight hand blocked 941 and 1,675. The plaster blocked 655 and 306. Neither eye saw it. A voluntary look can reveal the approach, but it cannot save this run.

MEASURED: the 90° look crossed the facing limit of 0.2. The facing value fell from 0.203753 at 33148 to 0.198882 at 33149. The body dropped focus then. The finger still registered on that step because the hand reads the previous focus. At 33150 neither registered despite the same 8 mm depth. Only ticks 33120 and 33135 counted. Facing the button and the 60° look also counted 33150 and 33165. The picture at 33165 precedes the last quarter-second update, so it records 0.75 s and the catch records 1 s. All three attempts ended with two repairs, the camera fault outstanding and the same two sound events, scream then hit.

## The last second

MEASURED: the final picture overstates the warning. The test tracked every body step from the 5 mm touch at 33105 through the catch update at 33165, inclusive. The two hands gave the same timing at each angle. Facing the button, not one of the 61 views showed the Listener in either eye.

| MEASURED step | 60° right, left / right samples | 90° right, left / right samples |
| --- | ---: | ---: |
| 33105–33157 | 0 / 0 | 0 / 0 |
| 33158 | 0 / 0 | 0 / 16, jaw only |
| 33159 | 45 / 790 | 7 / 607 |
| 33160 | 1,049 / 2,412 | 551 / 1,688 |

MEASURED: at 33159 the left eye had only a sliver of jaw. The right eye had part of the head as well. This was six body steps, or 0.10 s, before the catch. Both eyes first had part of the head at 33160, five steps before the catch, and kept it through 33165. The larger turn gained a single step in one eye only, at the cost of half a second of repair time. No camera turn or enemy placement was changed to manufacture the view.

MEASURED: the six sweeps covered 366 stereo pairs and 4,610 ray checks. All 66 pairs in a separate repeat of the last eleven steps and all 19 overlapping survey pairs matched. The times describe model geometry at 60 body updates per second. UNKNOWN: whether a player would notice a small jaw fragment in the actual light or have time to react. This is not a measurement of headset frame rate or of the first audible warning.

## Pressing Restart

MEASURED: the 24-second wait adds 1,440 steps before leaving cover. The guard passed D15 at 34000 and D20 at 34348. The same fingertip approached the physical recorder button without using a grip or trigger. Its actuation limit is 6 mm. These controls compare the same route and gaze, not different arrival times.

| MEASURED input | Time counted | Recorder and tablet |
| --- | ---: | --- |
| 5 mm for eight seconds | 0 s | Red, warning on both cameras |
| 8 mm for eight seconds | 8 s | Fixed at 35025, green at 35026 |
| 8 mm, lift one quarter second early | 7.75 s | Still offline after releasing |
| Same early lift, return after a second | 8 s | The last quarter second finished the job at 35085 |

MEASURED: after the full hold the signal was green, the target ring was gone and the repair list read “Nothing broken right now.” Camera 3 requested the Armour hall at 35132 and Camera 4 requested the Sculpture court at 35193. After the shallow hold the same numbers were selected at the same times, but neither requested a feed. The warning still read “No picture.” and “The camera server is down.” The guard ended both attempts free in the office at 35284, tablet down.

MEASURED: two early test expectations were wrong. The original check expected Camera 4, but the preceding run left Camera 3 selected. A second check treated a highlighted number as a live feed. Lowering and reopening the tablet during an outage clears the active feed. Corrected both test expectations, checked six panel runs again and repeated the whole comparison. A selected tile alone is not proof of a working camera.

## Repeat the check

Use Node 20.20.2 with the project dependencies and two unused working directories. Run one command at a time under the time and disk checks. The [eye sampler](../../tools/lib/reboot-depth.mjs) uses a 640 × 640 model for each eye and checks the closest surfaces against independent rays. The [picture recipe](../../tools/lib/reboot-plates.mjs) uses only replayed poses. The last command checks the two original JPGs in `deliver`.

```sh
node tools/lib/reboot-route.mjs both all
node tools/lib/reboot-plates.mjs survey
node tools/lib/reboot-depth.mjs timing
for hand in left right; do
  for look in run glance turn; do
    node tools/lib/reboot-depth.mjs "$hand" "$look" $(seq 33155 33165)
  done
done
node tools/lib/reboot-plates.mjs labels
node tools/lib/reboot-plates.mjs eyes
node tools/lib/reboot-plates.mjs write out/work/compare-reboot
node tools/lib/reboot-plates.mjs read out/work/compare-reboot
mkdir out/work/compare-reboot-delivered
cp -n out/work/compare-reboot/record.json out/work/compare-reboot-delivered/
node tools/lib/reboot-plates.mjs delivered out/work/compare-reboot-delivered
```

MEASURED: 13 starts per hand, 26 total. Four stopped in cover, 12 ended in catches (10 Listener and two Statue), six finished the repair and four checked the tablet with the recorder still offline. Across 884,606 steps, 350,548 pose samples and 1,220 raised-tablet steps after the return, both hands produced the same outcomes. The stereo survey covered five replays, 26 pairs and 411 ray checks. It accounted for 624,506 projected Listener samples: 117,334 visible and 507,172 blocked. These are selected views, not a visibility rate for the game.

| MEASURED record | SHA-256 |
| --- | --- |
| 36 loaded assets, ordered | `30c2f53d1c4f34fee73d0c01e7690b048f6711338d39a9a6472a57d86628b9f8` |
| Left-hand runs | `6ff48e8ab9baee1788c8faa19b35b0e605dc75f86a0e38ec4c645286e6739fe6` |
| Right-hand runs | `6528c8aca14b9b859f20f357d81e56d7a26376de6a4acf4cfcdf7f44b79601b1` |
| All 26 runs | `af71348c433af4070a29efddef94eacc11780a4c99930ea3809426f79b809cae` |
| Compared outcomes | `8a11ea1a4939ccae03f759bbc8d03105da40ff90211ef922d84b230d48a71abc` |
| Five survey runs | `39a337cff146c332d021245a62410e1e21a5338f8707667a437435611ba946b8` |
| Checked eye counts | `c24b6f0b20b49a35651eb90e5ba801e9ee371f9908519acbf5d78f4107db1c26` |
| Six continuous visibility sweeps | `cae6461f82c64c6a1ae8a0e2a050930117d16bd9f66093b83aa075697a5f911a` |
| Cross-check of the onset, repeats and routes | `4ef73406626924e69a2e4b7e33f96b874b08d0e47fd4134db58068eee6cd6dca` |
| Six paired inputs | `d9d4a6d0264180738553a866043bdaf6ccb6e92e9f765e374ef4f7bd880b3b71` |
| Twelve eye readbacks | `c92fb1872d3d4be77b1f96585886fc7263f8d053315c2ff6d97903639bb20785` |
| Picture sessions and assets | `150d5939c240f39824b3ea4a96e6c951a55d854b83a8361a289473b6e5ae789b` |
| Picture record | `6d10983dcc90bc0d5cf5e05d33ec3c9f368090a158cfca236aef6fecac6b543a` |
| Combined checks | `f9c24aa7478595d1b36e25ab78cb6ed7eb41f96c5573d6a28ad55d718e802d5f` |

MEASURED: the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) and its tree `3935a436e984b335961fce5fde3a03bbc0001aee` are unchanged. This is a controller replay and geometry check, not a new build, browser capture, filmed catch or headset test. UNKNOWN: lighting and prompt readability during the turn, what players notice before the catch, headset comfort, performance and the revision served online.

## The next run

MEASURED: the delivered-picture replay began with 2,104,664 KiB free, below the browser and XR thresholds. Keep the [installed instructions](lead-1193-sill.md#what-the-player-gets), [three earlier endings](lead-1192-ledge.md#the-three-routes) and [cloud-only rule](../addenda/03-cloud-only.md). Keep all earlier evidence, including the failed checks.

R774: verify approvals, branch, space and earlier records first. If free space exceeds 2,125,824 KiB plus output, check the installed and wider sarcophagus lids in lit VR with both recorded grips and with and without the Listener at first ear, head, foreleg, last light and black. Otherwise replay seed 19 from the title through the delayed sprint. Continue from 35284 at the office recorder, matching the full and shallow holds with either hand. Try a stick run and a quiet approach to the office locker. Test taking cover, voluntary looks at any pursuer, the last tablet check and the outcome at dawn. Compare the chain and night report with two versus three repairs if both guards survive. Record any catch rather than moving an actor or forcing a win. Keep the cupboard, keypad, H11 and recorder sightlines open. Do not change hearing, patrols, reach, player control, lighting or time.
