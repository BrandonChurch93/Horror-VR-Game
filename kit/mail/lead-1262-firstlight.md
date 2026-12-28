# A quarter second at the recorder

Horror VR Game · R797 · Dec 27, 11:41:13 PM MT · Security office and front doors

MEASURED: At 4:59 AM the guard is inside the locker with all three repairs done. The Listener still finds the guard. On this night the difference between that catch and a clean escape is one quarter of a second at the recorder, before the guard starts running. Leaving at the later time but sneaking instead of sprinting also gets the guard to dawn.

These are simulated controller replays of the installed game, not a change to the playable release. The comparison changes the player's inputs, not the clock, enemy or hiding rules. The pictures use the Listener stand-in.

## Pictures

- [1776 · Into the middle locker](../../deliver/Horror%20VR%20Game%20-%201776%20-%20Pulling%20the%20office%20locker%20open%20and%20looking%20out%20after%20the%20sprint%20in%20stereo%20depth%20-%201280x1400.jpg). The right hand finishes the pull after the immediate sprint. The top row is a twofold crop. The lower row shows the full views from inside H22, one second after entry completes.
- [1777 · The Listener finds the guard](../../deliver/Horror%20VR%20Game%20-%201777%20-%20Turning%20toward%20the%20Listener%20stand-in%20and%20getting%20caught%20inside%20the%20locker%20in%20stereo%20depth%20-%201280x1400.jpg). After a 26.75-second wait, the guard sprints to the same locker and looks down and right. The first catch pose and the lunge 0.30 seconds later both come from that run.
- [1778 · What the last repair buys](../../deliver/Horror%20VR%20Game%20-%201778%20-%20The%20front%20door%20chain%20at%20dawn%20after%20a%20short%20or%20full%20hold%20on%20Restart%20in%20stereo%20depth%20at%204x%20-%201280x1400.jpg). Same camera pose, same time, 1.75 seconds into dawn. Above, letting go of Restart with a quarter second left keeps the chain up. Below, after all eight seconds, it falls. Matching fourfold crops.

MEASURED: There are 640 by 640 depth samples per eye before cropping. The colours separate surfaces. The pictures do not show the lighting, recorded camera video or a physical headset. A few unblocked samples are not evidence that a player can recognise an enemy.

## From the last repair to cover

MEASURED: Start at the title on seed 19. Use the [earlier sentry box exit](lead-1261-dialtone.md#out-of-the-sentry-box). The Workshop repair completes at 7,485 and the Armour hall repair at 20,535. Switch off the flashlight at 20,940, hide in H11 at 21,211 and leave after the camera outage. Restore the recorder at 33,600. Lower the tablet after checking Cameras 3 and 4.

At step 33,859 the guard is free, facing the recorder. The new run keeps the first 14,481 input records. It continues with controller motions, not a saved game. The final trip to H22 covers 6.066667 m before the entry animation. All quoted steps use the game's 60 Hz movement clock, not a measured display rate. The rules update every 15 steps.

| Wait after the tablet is down | Pace | Moving steps | Pull accepted | Hidden | Result |
| ---: | --- | ---: | ---: | ---: | --- |
| None | Sprint | 91 | 34,159 | 34,246 | Win |
| None | Walk | 182 | 34,249 | 34,336 | Win |
| None | Sneak | 364 | 34,429 | 34,516 | Win |
| 26.50 s | Sprint | 91 | 35,749 | 35,836 | Win |
| 26.75 s | Sprint | 91 | 35,764 | 35,851 | Caught inside |
| 26.75 s | Sneak | 364 | 36,034 | 36,121 | Win |

MEASURED: The immediate sprint reaches the grip at 34,110. On 34,158 the pull is still just short at 199 mm. At 200 mm it sends one request. The guard starts getting in at 34,171. With an open hand or a pull that stops at 199 mm the guard never hides. Both of those immediate runs happen to survive outside. A win alone does not prove the grip worked.

On the retry, aiming the first squeeze 141 mm from the target puts the simulated right sensor 133 mm away and the left 141 mm away. The limit is 140 mm. Only the right hand takes hold at first. After letting go and taking the grip again, both hands send one entry request at 34,174 and hide at 34,261. The two installed hand arrangements and the two separate hand-switch trials agree on the full-pull route and the ending. No trial setting was installed.

## What the Listener hears

MEASURED: On the later sprint, the Listener hears the running footfall at 35,685 and switches to hunting. On 35,850 it hears the entry and remembers the exact hiding spot. The guard is inside on the next body step. Contact follows at 35,895, 0.75 seconds after the entry sound, with 0.9758 m between the rule positions. The catch starts on 35,896. The report says “Night 1: The Listener caught you at 4:59 AM, with 3 of 3 faults fixed.”

On the same late departure the sneak never triggers that hunt. It takes 273 more moving steps than the sprint but the guard reaches dawn. Omitting the earlier brief beam in the Armour hall is a different loss. The Listener catches that guard at 4:35 AM with two repairs, before the recorder can be fixed.

### The view at contact

MEASURED: The head-only turn begins during entry with both sticks at rest. The guard and Listener paths, hearing updates, entry, contact and report agree between the two runs. A different exploratory look during the moving turn changed entry timing. That is not the comparison used here.

| Unblocked Listener head samples, left / right | Facing ahead | Looking down and right |
| --- | ---: | ---: |
| Last night step, 35,895 | 7 / 7 | 36 / 0 |
| Start of catch | 658 / 1,414 | 1,875 / 1,855 |
| 0.30 s into the catch | 27,596 / 27,618 | 27,596 / 27,618 |

With the guard looking down and right, neither eye has a view of the creature at 35,869. At 35,881 there are 433 uncovered samples in the left eye, including 19 on the head, and none in the right. At 35,895 the head alone would cover 1,478 samples in each eye. With everything in place, only 36 remain on the left and none on the right.

This is a blind spot for the head, not the entire figure. At 35,895 the openings still admit 1,419 / 984 samples of the Listener, of which 943 / 853 are ears. Neither eye shows the jaw. Once the catch starts, both eyes have a view of the head and jaw. Black begins at catch step 85.

MEASURED: The 0.9758 m distance is from the rules, not the picture. In both head directions the [drawn stand-in](../../tools/lib/matins-depth.mjs#L67) is 2.818559 m from the guard on the floor plan at 35,895 and 2.671986 m away at catch onset. The game [smooths the drawn positions](../../src/game/session.js#L156) between rule updates. Use the drawn pose, not a creature placed at the rule distance, to test what the door blocks.

MEASURED: The lower pair in picture 1777 shows the left glove overlapping the red jaw. At catch onset the glove covers none of the Listener in either eye. At 0.30 s it covers 2,336 / 2,300 samples of the whole figure. The office floor accounts for another 2,259 / 2,247. UNKNOWN: whether the glove actually passes through the jaw. Check their 3D surfaces before changing the lunge. Overlap from the guard's viewpoint does not prove an intersection.

UNKNOWN: whether there is enough warning through the slot under the actual museum lights. Check the door and the edges of the hiding view separately. The [earlier locker blind spot](lead-1245-louvre.md#the-blind-spot) during a search is a different approach and still needs to be tested.

## The timing survey

MEASURED: Two independent passes moved the wait from inside the locker to the recorder in 0.25-second increments. The final tablet check stayed at the same time. Each pass stepped 577 fresh nights with delays from zero through 144 seconds. The rule results matched: 390 dawns and 187 Listener catches. These are preset timings on one seed, not player odds.

| Last delay before a change | Next delay | Change |
| ---: | ---: | --- |
| 26.50 s | 26.75 s | Win to catch |
| 47.25 s | 47.50 s | Catch to win |
| 50.75 s | 51.00 s | Win to catch |
| 76.75 s | 77.00 s | Catch to win |

The survey uses recorded rule inputs, not 577 full VR plays. The immediate run, 26.50 s sprint and both 26.75 s sprints reproduced the corresponding survey traces in the full controller check. The later changes are rule results only.

## The tablet and the front doors

MEASURED: With the complete hold on Restart, the final tablet check runs from 42,991 through 43,111. Camera 4 is selected. The last reading at 5:59 AM says “Nothing broken right now.” The game issues 21 new camera draw requests during this check, bringing the night total to 99. The draw requests do not prove the image itself arrived.

A 5 mm press gives zero repair time. Letting go one update early saves 7.75 seconds. In both controls Camera 4 stays selected but the warning says “No picture. The camera server is down.” The night total stays at 56 requests. Both guards survive until 6 AM but neither wins.

The dawn screen starts on 43,186. The chain stays high with two repairs. With three repairs it moves on steps 64 through 146 of the dawn sequence. The installed lock finishes below floor level. The earlier [landing trial](lead-1240-keel.md#what-changed) is still separate. Each ending returns to the title and a fresh trigger starts Night 2 on seed 20. All 17 controller cases agree on the first rule update and reset state. Exiting the simulated session restores keyboard and mouse.

## Repeat the test

Run from the repository root with the installed data, development dependencies and enough space. Use an empty output path. Keep the runs sequential. The first four files provide the [controller recording](../../tools/lib/firstlight-input.mjs), [night driver](../../tools/lib/firstlight-run.mjs), [controller assertions](../../tools/lib/firstlight-check.mjs) and [timing survey](../../tools/lib/firstlight-survey.mjs). The [picture script](../../tools/lib/firstlight-plates.mjs) uses the recorded lenses.

```sh
node --max-old-space-size=3900 tools/lib/firstlight-run.mjs run
node --max-old-space-size=3900 tools/lib/firstlight-survey.mjs run
for group in pace repair edge grip hands; do
  node --max-old-space-size=3900 tools/lib/firstlight-check.mjs "$group" || exit 1
done
node tools/lib/firstlight-plates.mjs labels
node --max-old-space-size=3900 tools/lib/firstlight-plates.mjs write out/work/firstlight-repeat
node --max-old-space-size=3900 tools/lib/firstlight-plates.mjs read out/work/firstlight-repeat
node tools/lib/torchpass-build.mjs
```

MEASURED: The five controller groups cover 17 distinct inputs: 12 wins, two chained dawns and three catches. These include deliberate failures and two separate hand-switch trials. The repeated picture checks use three of those inputs, 16 stereo measurements and six displayed pairs. The installed game is [unchanged](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). The in-memory package comparison leaves 133 of 135 files identical. Neither a new public address nor a signed-out headset result follows from a package match.

| Record | SHA-256 |
| --- | --- |
| Right-hand input through the recorder | `8448fdf56a011eb974979b7d6ce0e3271a283268233524accc26872282c06276` |
| Right-hand input through dawn | `3090bb3d9338bf30ccae0fd740c12e7439209411c799a72df258e6b600316662` |
| Immediate replay | `785c53a72324bb286b3a70fb1187e47b9d8b5c2260be68e5001ab45f0459095c` |
| Pace | `bcb1e1f7d23ee4111827838da86c89b2bae1b5d2314fcec285430a489782a444` |
| Recorder controls | `dc0451085daad8a80212c75d7b871b65364141e6491145ec6a691e783bd694b2` |
| Hearing and timing | `974ba6df307572769fa281121e34f76bc1cd0ac6797e75765f80f1d8583b5e0c` |
| Locker grip | `84e3c40a5363caa306da5077855089b7217733f9d5565836728b75aa6702691f` |
| Hand arrangements | `646e7af4bc704b1fb13fea24e221de528696f236bbffc2d71f0466c61e826413` |
| All 17 inputs and results | `9cec6b87498ea239ec0082a31aed0e27974338cddeddc7514220381b777fdfbd` |
| 577 departures | `f88c139ffa636e4bf31e0d3a467bceb22c4827dd0fa8650cb5bb5f5317ec6808` |
| Boundary records | `b62ab1012b47991647fe3abc70ea5312c85486f8aecba7f96d206bff03c24b6b` |
| Catch trace in both orientations | `03eec540e000a3b7c6bc45a96f459c8f831524f9a1f0998030152b9b3456fa97` |
| First update of Night 2 | `a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8` |
| Reset state | `d6582a2b01814ddc22dfb17804fc8d3f6d70fa2e87210b6b17fc652a18e64f56` |
| Picture inputs | `8be636870ecc8466afe74b3d33364b5abd09189d1d52e440adbf5a695ce2aa8c` |
| Picture sessions | `123e6c4a90a9b7a5035f3b4f40031b25908ed0b1aa06fa16a9646042416cb578` |
| Sixteen stereo measurements | `d9488794312d3c115c670f449869b6d825fe4564d56879af9f390fc56afda203` |
| Picture evidence | `13528c14a8a6fe5cdc1bc3f7110c333b0c6afb933e1fad6b6d9d0b7dae3cb4fb` |
| Picture record | `68105fcfe7efcc9e04c3cb1a1cdec81c6fefe1ec0ea59255d9a1007de4206bb2` |
| Cross-check | `961ed261acb5953f06e008144784d3a0c4a088b0c5f6200d4004def5989e4aa3` |
| Installed package | `c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a` |
| Trial modules | `270b4079a6bd05041b35cc7afe838190396bb14a8513e5c70d2fe6f813c72fc9` |
| Trial package | `6d436a8fb377028468c1742542de0bba3c7be0d03e9546b2dea47a48455b144e` |

## The next run

R798: check approvals, kit, addenda, GitHub, locks, disk and prior records. Prioritise Phase 2 step 17, a verified signed-out HTTPS game-only Quest test. Keep private access separate. Use the new seed 19 sprint with a 26.75 s wait at the recorder to address the Listener blind spot at H22. Compare looking straight ahead and turning down and right from entry through contact and black. Separate the slot, steel and entry fade in both eyes. Try a reversible, physically open lower sightline if the door or slot hides the approach. Check the guard can still pull and push with either hand, that hiding still conceals the guard and the chase, quiet escape, dawn and reset stay unchanged. Keep the installed game until lit checks pass. Preserve the earlier long-throw search, unlit route, stall controls, hand-switch trial, both sarcophagus paths and lock landing. No forced gaze, seeing through steel, enemy steering, teleporting, time changes, storage maintenance, deployment on a wake or retry of the refused GPU job.
