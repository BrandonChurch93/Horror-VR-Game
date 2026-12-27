# The burst pipe and the Listener

Dec 26, 10:11:49 PM MT, lead 1223, R758. MEASURED: The Listener caught the sprint head-on in the corridor. Slowing earlier brought the guard into Storage, where it caught up from behind. Sneaking all the way gave either hand time to fix the pipe. On the quiet approach the hunt started a quarter second before a clean repair finished. The green light told the guard the pipe was fixed. It did not mean the room was safe.

Try the [stick route](../../FLOWS.md#from-the-confessional-to-the-burst-pipe) in the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). The pictures show which surfaces reached each eye before a catch, not their brightness. No camera turn, hint, patrol change or repair change went into the game.

## Two catches

MEASURED: Night 1, seed 1. Every [input sequence](../../tools/lib/sluice-input.mjs) starts at the title. It includes the Workshop throw, the spray booth, the window repair at 99 seconds and the [successful run to the confessional](lead-1222-pew.md#the-gallery-run). Camera 8 showed the Storage fault from hiding at 2:22 AM. Both grips kept the same 4,426 input rows as their respective gallery runs through step 17215, when the tablet was down.

The inside handle moved 149 mm without triggering an exit. A push to 151 mm took it to the 150 mm stop and made one request at 17253. The guard was free at 17311. The [replay](../../tools/lib/sluice-route.mjs) checks stick movement through the arch to Antiquities (D17), the north door into the Service corridor (D12) and, if reached, the Storage door (D2). It never places the guard at a checkpoint.

| Route | Last sprint step | Hunt starts | Outcome |
| --- | ---: | ---: | --- |
| Sprint | Until caught | 17760 | Caught in the corridor at 298.5 s |
| Slow later | 17760 | 17760 | Caught in the corridor at 299 s |
| Slow earlier | 17745 | 20430 | Caught in Storage at 341.75 s |
| Slow earlier and look back | 17745 | 20430 | Caught in Storage at 341.75 s |
| Sneak and take the rim | None | 22425 | Fixed at 22440 |
| Sneak and close 99 mm short | None | 22425 | Fixed at 22440 |
| Sneak and close 101 mm short | None | None | Pipe still broken |
| Sneak and squeeze again | None | 22425 | Fixed at 22455 |

MEASURED: Each row ran once per hand in the comparison. One step is 1/60 s. The night rules run every 15 steps. The two slowdowns are a quarter second apart. Those 15 extra sprint steps put the catch back in the corridor. All eight catches reported the Listener, one completed job (the window) and one outstanding fault (the pipe). The last two sound events were the scream and the hit. These are game events, not a listening test.

On the earlier slowdown, the guard crossed into Storage at 20054. The [turn](../../tools/lib/sluice-input.mjs#L143) combines the right stick with a head turn, facing 155° right of the original heading by the last stride. The left stick compensates for head-relative movement. The guard strayed at most 1.760807 mm from the straight run, rejoining it at the corner. The Listener followed the same path, started hunting at the same step and caught the guard at 20505 either way.

## Taking the rim

MEASURED: Sneaking the whole 77 m took 4,620 movement steps with the flashlight off. The guard reached the valve at 22057. The test uses the room's real wheel, 146 mm from hub to grip. The four quiet runs follow the same floor path and make the same clockwise sweep with each working hand.

- A squeeze on the rim at 22094 worked. Closing 99 mm in front of it on that single sample also worked. Both yielded 24 loud repair events, a fix at 22440 and green at 22441.
- Closing 101 mm in front missed. Moving onto the rim while still squeezing did not pick it up. The hand traced the arc, the wheel stayed at its starting angle and no repair events fired.
- On the retry only the grip button was released for one sample, at 22102. Closing it at 22103 took the rim. At 22283 the hand had travelled 60° and the job had 3 of 6 seconds. The repair finished at 22455. The light turned green at 22456, half a second after the hunt began plus one display step.

At 22523, [Camera 8](../../tools/lib/pew-tablet.mjs) read “3:07 AM    Camera 8 of 9: Storage”. The missed grips showed “Broken: Burst pipe (Storage)”. The six completed repairs showed “Nothing broken right now.” The time advanced to 3:08 AM at 22561 with the same result. The test checked 61 new tablet readings per surviving visit, then lowered the tablet. All eight visits were still in progress at 22609. This does not establish an escape or a win.

## Pictures

MEASURED: The [stereo check](../../tools/lib/sluice-sight.mjs) compares opaque surfaces from the two replayed lenses, without replacing the guard's view or moving the creature. It samples every step of three approach intervals at 160 by 160 per eye and selected poses at 640 by 640. The orange wheel colour is diagnostic and only covers visible metal. The sheets omit game lighting, text, glass effects and the sound mix.

- [1657: out of hiding](../../deliver/Horror%20VR%20Game%20-%201657%20-%20Leaving%20the%20confessional%20and%20sneaking%20through%20Antiquities%20to%20Storage%20in%20stereo%20depth%20-%201280x2100.jpg). Right grip at the exit, the route across Antiquities and the pipe ahead in Storage. This is the quiet retry route.
- [1658: the sprint](../../deliver/Horror%20VR%20Game%20-%201658%20-%20The%20Listener%20stand-in%20meeting%20the%20sprint%20in%20the%20Service%20corridor%20in%20stereo%20depth%20-%201280x2100.jpg). The Listener stand-in closes down the corridor at 17863, 17899 and 17910. The head and ears reach both eyes at the last stride. The jaw does not.
- [1659: the same instant facing two ways](../../deliver/Horror%20VR%20Game%20-%201659%20-%20The%20Listener%20behind%20the%20guard%20in%20Storage%20before%20and%20after%20looking%20back%20in%20stereo%20depth%20-%201280x2100.jpg). The top pair looks back with half a second left. The lower pairs are the same approach at 20505, facing forward and looking back. The guard and the Listener are at the same places to six decimal places in metres. The head, both ears and jaw are visible in the depth test only on the turn.
- [1660: the missed grip and the retry](../../deliver/Horror%20VR%20Game%20-%201660%20-%20Missing%20the%20Storage%20valve%20and%20closing%20it%20after%20a%20fresh%20right%20grip%20in%20stereo%20depth%20-%201280x2100.jpg). Compare the spokes at 22283. The same right glove is in the same position. After the fresh squeeze the wheel has moved. The bottom pair shows the wheel at its stop, a step after the pipe was fixed.

MEASURED: Facing forward showed no Listener samples in either eye in the last 76 checks in Storage. Looking back brought it into both eyes from 20461 through 20505. The head, both ears and jaw all reached both eyes from 20469 through 20505. UNKNOWN: contrast in the lit game, comfort and recognition in a headset. Keep the turn voluntary. For a future shot, use the moving look back rather than cutting to a different camera.

## Repeat the check

From the repo root, with the installed assets and a fresh output directory, run these in order. The [scene loader](../../tools/lib/strips-route.mjs) adds Storage only when requested. The first command uses the original four rooms.

```sh
node tools/lib/pew-route.mjs both all
node tools/lib/sluice-route.mjs both all
node tools/lib/sluice-sight.mjs left
node tools/lib/sluice-sight.mjs right
node tools/lib/sluice-plates.mjs labels
node tools/lib/sluice-plates.mjs write out/work/compare-sluice
node tools/lib/sluice-plates.mjs read out/work/compare-sluice
```

MEASURED: 16 visits, 334,600 movement steps, 129,944 display updates, 488 new tablet readings. Ten sight checks covered 400 coarse and 38 full-size stereo pairs. Five replays supplied the twelve [picture rows](../../tools/lib/sluice-plates.mjs). All four JPGs reproduced byte for byte. Decoded colours matched the shared copies. The original gallery routes, five picture sessions, twelve pairs and all four earlier JPGs also matched. The simulation counts are not frame-rate measurements.

| Check | SHA-256 |
| --- | --- |
| Previous gallery routes | `071f5ffc6fc7c6e69fe9bed10ca4fb9b81ba2bf413e6dfe264d971d2b6e99af7` |
| Storage routes | `bc78a7c2616775db5dd846912db361c14084e103aafad57b79d710dcf5e89031` |
| Ten sight checks | `cf5709d6ecf396daa8a879a68af74d71b5aef83effac278e5be8ea0eca23d74f` |
| Tablet readings | `5335e8edf74c764a5fcccb29f7535c0447388c69f76bacc9e4a67ef88e5c4a0f` |
| Room and prop files | `796408ea90fa370369407a0281a13db580fef15430cb6cf96497c31f6df60a66` |
| Picture evidence | `c22b23e47a1bcac35ea623757620af7197b7b8217240c34545eb8dd28660dd71` |
| Picture record | `b173f9c94f0a4a379f85a8a41c2390e90c2a3e6fe7b84542aeb2b295df558f75` |

## The next run

R759: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check each eye with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue this night from the repaired Storage valve. Compare leaving at green with checking Camera 8 first. Try for cover among the sheeted figures with either hand. Follow the Listener through a catch or a search, and keep any missed grip as a control. Do not change the patrol, force a turn or install a visibility change from depth alone.

STATED: [Use a managed cloud GPU whenever it helps](../addenda/03-cloud-only.md). The earlier allocation refusal was already reported. Do not repeat it, use Runpod without permission or render on a personal computer. Keep the [installed instructions](lead-1193-sill.md#what-the-player-gets) and [all three sarcophagus outcomes](lead-1192-ledge.md#the-three-routes).
