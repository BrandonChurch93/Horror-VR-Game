# Where the lock lands at six

Horror VR Game · R775 · Dec 27, 8:06:06 AM MT · rough night, Lobby

MEASURED: The original lock sank 100.36 mm through the Lobby floor. In the trial the lock and nine links landed flat after three repairs. Two repairs kept the doors chained. Turning away and looking down changed the view but not the outcome. This is an isolated change to the ten pieces already drawn by the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). The installed code has not changed. The [separate iron chain and pin](lead-1208-crosspin.md#what-moves) are not used in this comparison.

## Pictures

- [1717: Where the lock comes to rest](../../deliver/Horror%20VR%20Game%20-%201717%20-%20The%20original%20lock%20sinking%20through%20the%20Lobby%20floor%20and%20the%20level%20landing%20in%20a%20work%20light%20test%20-%201280x1400.jpg). Top: the floor hides the lower face of the original lock. Bottom: the full face shows after the drop. Both use the same fixed work light and camera, three seconds after dawn.
- [1718: Why the chain moves](../../deliver/Horror%20VR%20Game%20-%201718%20-%20The%20trial%20chain%20held%20after%20two%20repairs%20and%20falling%20after%20three%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). The first row is the loss with two repairs. The second and third show the win at 1.75 and 3 seconds. Each pair enlarges the same 160 by 160 part of each eye four times. The colours mark surfaces in depth, not their brightness.

MEASURED: In the first view, the door and floor hid 67,719 of 292,346 samples covered by the original assembly. None of 326,474 were hidden in the trial. In the two eye views at rest, the lock covered 102 samples per eye originally and 182 per eye in the trial, counted before enlargement. The work light shows gaps between separate blocks. It does not show an interlocked chain. UNKNOWN: readability during the drop at normal size in the actual museum light. Neither sheet is a headset recording or a performance test.

## What changed

MEASURED: The first [door test](lead-1239-matins.md#the-tablet-and-the-doors) measured the centre of the lock. This test measures all eight corners of each piece after the game submits its transforms. The original lock first crossed the floor at dawn step 141. At rest its centre was 30.25 mm below the floor and the bottom was 100.3596 mm below. The lowest link reached 48.0196 mm below the tiles. Even before the drop, 18 of the 30 piece-to-door comparisons overlapped. The middle link also went through the lock.

The [trial](../../tools/lib/keel-drop.mjs) moves the visible pieces clear of the door and keeps the camera's anchor in place. It reduces the sag at the centre of the chain, offsets the thicker lock by 10 mm, and turns the assembly a quarter turn as it falls. The backs then share a level plane. It uses the original sizes, materials, draw groups, release cue and duration. It is prescribed motion, not a simulation of articulated links.

| Measured on the winning route | Original | Trial |
| --- | ---: | ---: |
| First and last steps with movement | 64–147 | 64–147 |
| Lowest corner at step 146, relative to floor | −85.7405 mm | +11.5463 mm |
| Lowest corner at rest, step 180 | −100.3596 mm | 0 mm |
| Pieces with a face flat on the tiles | 0 | 10 |
| Smallest signed separation from the doorway | −55.3817 mm | +0.2516 mm |
| Smallest signed separation between pieces | −15.0027 mm | +0.2471 mm |

MEASURED: The [contact check](../../tools/lib/keel-contact.mjs) reads the game instances, not an empty parent object. It compares their submitted matrices with a separate construction in millimetres and checks the floor, the door slab, both panes and all 45 pairs of parts. Negative separation on the tested axes means intersection. The numbers are separating-axis readings, not distances along the floor. Every corner descended on all 84 movement steps in the trial. At step 147 four corners of every piece met the floor within 0.002 mm. None crossed it and the pieces remained still thereafter.

## The player stays in control

Use [the seed 19 route](../../FLOWS.md#following-the-lock-to-the-lobby-floor) with each glove. After leaving the sentry box, follow the same alarm and recorder inputs as before. Do not skip the night, teleport to the doors or manufacture a result. The [replay](../../tools/lib/keel-room.mjs) drives the game and its XR input handler with simulated controller poses. The renderer records what the game submits without drawing the museum's light.

| Route from the recorder | Measured in both versions with each hand |
| --- | --- |
| Finish Restart, sneak to the middle locker and check the tablet | Three repairs. Dawn on 43186. All ten pieces fall. |
| Stop short on Restart, repeat the quiet path | Two repairs. Same dawn step. Camera server still down. Lock stays 750 mm clear of the tiles at its lowest point. |
| Finish Restart, wait and sprint toward the locker | Listener catch on 41956 at 5:49 AM. No dawn and no drop. |
| Repeat that sprint looking back | Same catch, same report. The turn does not save the guard. |

MEASURED: The [paired tests](../../tools/lib/keel-check.mjs) ran four routes with each hand on the original and the trial. Sixteen playthroughs, not 16 different seeds: four wins, four chained dawns and eight catches. The game took 681,136 movement steps and 45,424 rule ticks. Across 240,976 simulated frame submissions (481,952 eye views) it matched view and projection matrices, messages, other box transforms, colours, glow, input and rule records, camera requests, grips, night reports and the start of Night 2. The contact reader sampled 424 poses across these playthroughs. Night 2 started on seed 20 with the chain back up after every ending.

MEASURED: Two [additional head motions](../../tools/lib/keel-look.mjs) test a left turn on the win and a right turn on the chained dawn, each repeated in both versions. These are outside the 16-playthrough count. They use predetermined poses, not a target that tracks the lock. Each motion turns 62° aside, comes back with a 12° downward glance, then levels out. At steps 95, 105 and 112 all eight corners of the lock were outside both views. At 165, 180, 207 and 210 they were inside both. The 844 distinct eye readings matched across versions. Only the eye record differed from the corresponding straight-ahead replay. This measures projection, not visibility through a headset.

## Repeat the check

Use Node 20.20.2 at the repo root, one monitored job at a time. Split the hand checks so each starts in a fresh process. The [package comparison](../../tools/lib/keel-build.mjs) runs in memory. The [picture recipe](../../tools/lib/keel-plates.mjs) uses the earlier door views as controls. Pick an unused output directory for write, then the same one for read.

```sh
node tools/lib/keel-drop.mjs
node tools/lib/keel-check.mjs left escape dark late back
node tools/lib/keel-check.mjs right escape dark late back
node tools/lib/keel-look.mjs left escape
node tools/lib/keel-look.mjs right dark
node tools/lib/keel-build.mjs
node tools/lib/keel-plates.mjs labels
node tools/lib/keel-plates.mjs write out/work/keel-repeat
node tools/lib/keel-plates.mjs read out/work/keel-repeat
```

MEASURED: Both Vite packages had 135 entries. Only the main script and its HTML reference changed. The script grew from 1,409,752 to 1,409,774 bytes, or 412,979 to 412,995 bytes compressed. No test reader went into either package. In the retained build workspace, use `node tools/lib/keel-plates.mjs delivered out/work/plates532` to check the files in deliver without replacing them. Both originals reproduced byte for byte, and both shared copies matched the decoded original pixels.

SHA-256 checks for a later comparison:

- Original source c1fd6d4d63b2768ff73805740c1dc2eb633343c711ee4ee144a484616f7b3a3c. In-memory source 5dc02c9fe8d5ee7dd887ec736442b339dba808c63cd1942ea2367d1749aad7b6. Installed tree 3935a436e984b335961fce5fde3a03bbc0001aee. Records parent 7d70586dffcfaed6de546e08415e4927ef0d4d5a.
- Door floor 300e06cf4075822b2163f9d97fd8d78aac9c8f07b5f832c32fb4195ff86f49f0. Hung c2a9a9bcdc84d9f54372a47f83dbd066124476ea2fc3544fd810c38a1cf6372f. At rest fec00e68b85efd737ac146cde473edc8c61eadc28471903ec52f2c5627ac572a. Winning contact series, original e4d16af84317fdd0c20fc4aed66777632c884fbc08c8ee87ddef6f7b50a3d757, trial 3b19fd2c7d148301efb4dfe1202a2770dcaf9eeb55cc77273cf9635b2904c3aa.
- Left hand 4e9cb5b6ec7947b44bcc2524d36e08e4a934cbd9424c7c0d2804db0b4128a94d. Right hand d0f59b4f557da55f3462426389bdb60eba31c9209e311a03d4ebe3196d9048c1. Eight pairs a36f24096b06b2a5cfb77a305d9275ee5256d761289c62999a8b6014aea8e71b. Night 2 a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8.
- Left turn e30ee2ae63f0b5ed68e348d36f0ef1419698f9705c53252e4c03d423ec5aac71. Right turn 5adde67bf52ec1364b444bf1184aefde878b295430dc87a358f7726050b2c7b8. Eye motion checks 44e996c1b437e709aaff0bbaf53200190cd4b0ad52855cf73d8a15c974121f52.
- Package comparison b605a655fd2300bf1de2b034417ce1cebf537be5f4c24a56b2823aa95630d6fd. Trial manifest 069204084090ce12cc802cb2da428f8644806143c51448d169c93fff060336c0. Stereo readings 9c5aa81a220ddf5fe3e13f033fddb402098e4bd3b899d4de72878419d4a6b27b. Picture inputs 2bd5a68756b817a5a5d90d2aedef6c33af1413f615a748d45e4613a429540387.
- Picture evidence 6159ba5ad8a8de78c328a07bf8523a317211f120013c9ac6c1928e2420133492. Picture record e14a928b9cd938ac4db15c9d6e1d248127d5f46627bdcab2920a148b69ae463f. Decoded delivery check and reversible differences 8560ebbbc2f876830c4a8531694dbf20b2279377c088de8717b1503d27c770a7. Joined package, route and picture checks e2f37a70f9a001642c4ea0a7ac4d12444c559abda73e629e6e0a0f8a469bc84f.

## The next run

MEASURED: The delivered picture rebuild began with 2,102,884 KiB free, below the browser and XR thresholds. Do not promote the motion change from these diagnostics alone. Check shadows, apparent contact and the wording above the lock under real game lighting on both dawns before installation. The [paired lid inputs](lead-1196-crosshand.md#what-changed-hands) remain first in the lit queue.

R776: verify approvals, branch, space and earlier records first. Above 2,125,824 KiB free plus output, test both sarcophagus lids in lit VR with both grips and with and without the Listener at first ear, head, foreleg, last light and black. Otherwise work on the late Listener warning between Restart and H22. Replay seed 19 from the title. Compare the delayed sprint, a voluntary look over the shoulder and the quiet return. Locate the first warning the guard actually gets, the first sight of the Listener in each eye, and the last point a player can still choose cover. Test a player-controlled way to see it earlier without drawing through walls, turning the camera for the player, changing sound thresholds or moving the pursuer. Keep failed runs. Keep the landing trial separate until it passes the lit checks.
