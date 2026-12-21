# Pull the plug straight out

Dec 21, 2026, 12:43:09 PM MT · Lead 1037 · Rough Phase 5 · R536–538

MEASURED: the guard used to silence the museum PA by pulling through empty air. Now a slip leaves the alarm on. The glove must open and take the plug again. Pulling straight out still works, and there is no penalty for pulling a little farther than the socket requires. The VR instruction now changes when the cupboard opens.

## The missed pull

Start from the title on seed 54. The alarm comes on at 29 s. The same 2,664 movement inputs carry the guard 117.9 m from the Security office, with no teleport, moved player, forced fault or reset. That part uses the flat movement source. The last approach and the repair use emulated Quest 3 controls, with the flashlight in the other hand. Each comparison starts a new local Chromium 159.0.8154.6 page. No speaker output or physical Quest was tested.

First try to swing the cupboard door with the glove off the handle. A closed return still earns nothing. Take it again, swing partway, release and finish the swing. This is [the earlier door check](lead-1036-grip.md#the-cupboard-door), which still works on both builds. The plug takes over at one second of the two-second repair. The plug itself can travel 120 mm.

| Glove movement | Earlier game | New game | Finish after a fresh squeeze |
| --- | --- | --- | --- |
| Left, 150 mm below the pull line | Fixed at 52.75 s | Still red, 1.00 s of work kept | 56.50 s |
| Right, 60 mm straight then 150 mm sideways | Fixed at 52.75 s | Still red, 1.50 s kept | 55.50 s |
| Left, 270 mm straight out | Fixed at 52.50 s | Fixed at 52.50 s | No second squeeze needed |

MEASURED: on both slips the new game still held the plug 119 mm off the line and let go at 121 mm. Pulling 150 mm away from the line did not change the work. Neither returning closed nor the next second of holding still after taking it again moved the count. [The change](../../src/xr/fix.js) compares the perpendicular distance to the pull line with the existing 120 mm grip radius. It keeps the old 200 mm limit relative to the remaining movement. The long pull ends 150 mm past the endpoint but is still on the line. No other door, grip radius, travel requirement or repair duration changed.

## What the player reads

MEASURED: before the door has finished swinging, both builds say “Open the amp cupboard and pull the plug”. The new [VR instruction](../../src/game/input.js) switches to “Take the plug and pull it straight out” at 1.00 s of credited work, including when the glove slips. It clears on completion. This is based on work, not on whether the hand is still squeezing. No change to the keyboard or trigger instructions.

- [1017 · Door and plug](../../deliver/Horror%20VR%20Game%20-%201017%20-%20PA%20door%20and%20the%20old%20and%20new%20plug%20instructions%20in%20emulated%20VR%20-%201280x2100.jpg). Top: the moving door. Middle and bottom: the same right glove halfway through the pull, with the earlier and current wording.
- [1018 · Left hand](../../deliver/Horror%20VR%20Game%20-%201018%20-%20Left%20glove%20pulling%20below%20the%20plug%20before%20and%20after%20the%20fix%20in%20emulated%20VR%20-%201280x2100.jpg). Top: the missed grip. Compare the green light in the earlier version with the red light now, with the same motion.
- [1019 · Right hand](../../deliver/Horror%20VR%20Game%20-%201019%20-%20Right%20glove%20returning%20to%20the%20plug%20and%20finishing%20with%20a%20fresh%20grip%20in%20emulated%20VR%20-%201280x2100.jpg). The first 60 mm count. Returning closed does not finish the repair. A new grip and an outward pull do.

All nine pairs were inspected at their original size. Each row preserves the complete two-eye view, with the caption outside it. The glove is difficult to see, the instruction crosses the flashlight and the yellow and green shapes are temporary. These are input checks, not approval of the cupboard, glove, text placement, room lighting or final art. [Preview 06](lead-991-night.md#preview-06) is a separate, unchanged silent desktop cut. It flashes from 13 to 14.5 s.

## One frame is not a rule update

MEASURED: the first left-hand test failed its final assertion. It expected 2.00 s when the last pull pose was drawn. At body count 3390 the picture still read 1.75 s of work at night time 56.25 s. The next rules update, numbered 3390, applies the held pull at 56.50 s before the hand release is read. At body count 3420, the recorded view shows green, no part held, the PA off and the instruction gone. On the right, those three times are 55.25, 55.50 and 55.75 s. The last picture is not the completion time.

Kept the original failure, recording and test sources. [The rule check](../../tools/lib/plug-slip-path.mjs) checks every affected quarter second, the one completion event and the end state. Only the exact earlier archive with hash 902fa965156adb214bc553d3a6139dc87f19e84b5354689097c7d638cdff2361 may lack a success flag. Six altered copies and a substituted archive failed verification. The intact recording was not run again or relabelled. This was a test error, not a failed render.

## Storage valve

MEASURED on the preceding game 1627d50ad687c403fc32c94c283d03b860a97338: two separate continuous seed 34 visits from the title, first 3,159 flat movement commands and then emulated controllers on the actual room wheel. The pipe burst at 26.50 s. Each glove took the wheel at 53.50 s, turned it 60°, let go for a quarter second at half the work, took it again and held still for a second. Both shut the water off at 60.25 s after a total of 110° of hand travel. The horizontal reaches were 568 mm left and 593 mm right. Each log contains 24 loud repair events. These are requests in a muted game, not evidence of what a player heard.

During release the drawn wheel moved another 4.52° as it caught up with the earlier input. Work stayed at 3.00 s. On the next still grip it rose to 3.50 s. Does repeated squeezing buy more time?

MEASURED separately on the combined game: 14 synthetic rules runs with a stand-in wheel, seed 12, not 14 browser visits. Holding still after a 60° turn, letting go and taking it again, and taking it again 47 times all reached the same 3.50 s, not a completed repair. The 8° tolerance is applied before a 5° update. At this pace, 107° fell short and 107.1° finished. Those two angles are not a physical controller specification. The two live visits and the rule controls give no reason to change the wheel for repeated squeezes.

The first comparison of the rule histories failed on four signed zeroes. Checked those four values separately and compared the entire serialized output byte for byte against the independent recording. The source histories remain intact. No wheel code was merged.

## Next playable route

MEASURED at night setup only: [the three existing valve seeds](../../tools/lib/fault-route.mjs) give two different options for [Storage cover](../../data/map.json). On 34 and 93, the wardrobe is locked and the quiet spot among the sheeted figures is open, 13.14 m from the valve by the navigation graph. On 111, the figures are boarded off and the noisy wardrobe is open, 7.56 m by the graph. These are paths between nodes, not distances run by a player. Seed 34 schedules the Statue first. Seeds 93 and 111 schedule the Lamplighter first. No simulation steps were taken in this setup check. It does not establish an alert, a chase or an escape.

STATED: continue past the repair instead of repeating grips. In the seed 34 visit only the Statue was patrolling at the last sample, 61.75 s. Do not describe that as a Listener chase. Keep the [failed approaches from Antiquities](lead-1025-amphora.md#the-route-to-storage) and [flashlight comparison](lead-1026-beam.md) separate. On a naturally threatening night compare a stick sprint for Storage cover with the same turn made quietly or later. Check whether the wardrobe or the sheeted figures are actually available on that night. Record who heard or saw the player, the last view before hiding and the first clear view out. Keep both a catch and an escape if they occur; never force the outcome. Use the next gap this exposes for the game.

## Evidence

MEASURED: [playback instructions](../../FLOWS.md#pa-plug-slip-and-straight-pull). The compiled visits agree on 33, 33 and 31 shared pose requests respectively. There are 726 successful local replies and 45 stereo pairs in the six PA recordings. The Storage runs are separate from these counts.

| Visit | Hand | Pairs | Finishing rule | Night (s) | Recording SHA-256 |
| --- | --- | ---: | ---: | ---: | --- |
| old-below | left | 6 | 3165 | 52.75 | 0ac39fe170f726db19f3cdf8ee7ba0c800e424c8983212aa979fb8b1337ea951 |
| below | left | 10 | 3390 | 56.5 | 902fa965156adb214bc553d3a6139dc87f19e84b5354689097c7d638cdff2361 |
| old-side | right | 7 | 3165 | 52.75 | c8df759bf6d01a2a2c0e7bde78912a82157ce7203092468b1cdb382a405c2806 |
| side | right | 10 | 3330 | 55.5 | a5f6dc2e46268e93172ff58a5a5ff7cd97c7248adec57ddc6135f5611c55581b |
| old-axial | left | 6 | 3150 | 52.5 | 791ba476665adf72bfdf3b7bdb19a2b410cb3c62b436397e877b3d2b9c35f074 |
| axial | left | 6 | 3150 | 52.5 | 6d6f983e2a8d1d05c40c7206846b6698284b80ebaedee3bf01e7c10841b91c90 |

MEASURED: the new wording suite detected 26 failures on the earlier game and passed all 287 checks on the combined game. All 148 grip checks passed, including 24 unchanged controls. Settings 78, latch 254, dial 187, parts 124, spring 112 and rest 356 passed. Five Film samples agreed across order and page changes, and with the earlier sample lists. Smoke and the standard browser game client passed. These are checks on the same software renderer, not headset frame rates or a new film. The private package passed 7 local checks. Signed-out Quest delivery and physical comfort remain UNKNOWN.

| Item | Verified identifier |
| --- | --- |
| Previous records | 814ba0340a5b95a692c3498da7127c824d8becf9 |
| VR change and tests | ba929666b31758efe9a53c925e27c7b30a3ed27b, efb00dee43607bd5a6428b9495f99e28d04fc219 |
| Night instruction and tests | 0eb47ee155d11811c8c8b98a996afd1937af680a |
| Combined game and tree | 351966c327fef760e57dac79214752362a14ee46, d7c5733a93896f4e1a4e22f95bde148f14ea9ed2 |
| Movement sequence | ae4510163f521d53a74b8a7419191b292e1405c09b7d39b88960de9e44bb6506 |
| Standard Play manifest and script | 17f4244e75f2c6e877d071809705ee53b2139dea1abe6fcad278564ffef8e567, 6484321a682895ac6cf5262aaf7d53d6db266b600fd569c95f7acf451523583d |
| Six recordings and picture manifest | bcc1d490c7a7c7f1a4340568d057fe036dfbabc66f0565bf2e1c9ad9d4266c96, 582711100414ff4ea9be4cc38026bc0e6f017a9cdfce319e94cff9c9c7cf7ae4 |
| Valve archive, independent wheel output | aa0826cc61369788d69b4ee7900b75d04ac619a631b4f7ca5ba33a8de31f8df3, 6e53536976cd05a21032527bfd181e6c6290e6f3d83ec08d3ea6d715339fe7fc |
| Wheel histories and matching program | fce90432136c3f2133dd5c3e4173cd3bad44b4ad39f21c0471f3434ff1a57837, ccc681789df5d427eac741165c27c031ee18dea7d3f168fbfdda65082c3474c6 |
| Private package | 132 files, 99 packs, 63,276,086 bytes, 4007b9c295ee493dbe0953583598b8f18252d901a0a5d1dd7c1a7d636df1a10a |
| Packaged script | assets/index-BebKlT7Q.js, 5f6bc4d0ad3f5803bc9262f158a3dc9fe75d220115e0d138d75e8db235aef620 |
| Local package receipt | d1f53383cc47b4daaf65b632a08a2d5c6cd3840dcc3329b1a5452caedca4c179 |
| Pre-merge and pre-record checks | b06b69b3c00627da1ed5ec3b42dfc8ed8857792dd87b446adce18a987666e378, 5a5f0f2dbcf11aa0a76f85a9d92f108b22d330d20b7918f0d7833a693c0a52e0 |

MEASURED: the old package is retained. The public Quest address still belongs to the [main-chat playtest step](lead-1035-window.md#quest-playtest). No public site change, final recording, change of darkness, quality round, score or paid sound.
