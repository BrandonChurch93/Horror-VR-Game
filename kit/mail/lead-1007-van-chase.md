# Lead 1007 · Dec 20, 2026 · The race under the delivery van

MEASURED at 3:59:35 PM MT: on the same night, the guard who kept sprinting was hidden by 59 s. The guard who slowed to a walk was still climbing under the van when the Listener caught them at 59.25 s. The sprint bought enough time to survive this search, but the view from cover did not show the searcher. This was [the current game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/30e34b47af0a4e04c843f08e938734beffccd640) in the Quest 3 emulator, not a headset playtest.

## Two runs to the same grip

MEASURED: both [recordings](../../FLOWS.md#read-both-chases-at-the-van) started at the title with seed 1. Each kept the [original stick, head and hand inputs](lead-1002-diversion.md#the-race-to-the-van) for its route. The game registered the jar shattering at 55.25 s. The first 219 controller packets, through body step 3375, agreed. At the four saved checkpoints up to that point, the two eyes matched across runs, including the comparisons with the Listener removed and restored.

| Input after the throw | Run / walk steps | Left grip step | Entry requested (s) | Last heard (s) | Outcome |
| --- | --- | --- | --- | --- | --- |
| Keep sprinting | 106 / 1 | 3460 | 57.75 | 57.25 | Hidden at 59 s |
| Slow to a walk | 60 / 93 | 3506 | 58.5 | 58 | Caught during entry at 59.25 s |

The two entry requests came from the same place to the precision of this comparison. The displacement from the shatter update was 7.1 m in each run, not a measure of the whole route. The grip contacts were 46 body steps apart. The night processes its rules at intervals of 0.25 s, so the entry requests reached the rules 0.75 s apart. These are two outcomes, not a measured deadline or the minimum safe lead.

At 59.25 s the Listener was hunting in both runs. The [entry rule](../../src/sim/night.js#L443) uses the hiding place's map point while the guard's visible body moves inside. The [catch rule](../../src/sim/night.js#L735) distinguishes getting in from being hidden:

- Already hidden: the rule distance was 0.323 m. The Listener had last heard running at 57.25 s. It had not identified the hiding place. Even reaching the map point at 59.5 s did not reveal the guard. The closest recorded separation of the two body positions while hidden was 1.500833 m, at the start of the search.
- Still getting in: the rule distance was 0.3197 m, within the 0.8 m reach. The last walking sound was 1.25 s old, inside the 2.5 s memory window. The measured separation of the moving body positions was 0.975057 m. That is not the distance used for this catch. The night report names the Listener, with zero repairs done.

The guard reached the same left-grip prompt on each approach. Its board fit in both eyes on the last reach and at the squeeze. At least one corner went outside one or both eyes on 5 of the 14 samples around the sprint grip and 4 of 14 around the slower grip. None of those outlying samples has a saved image. This flags the edge of the board, not a finding that any letters were cut.

## What the player could see

[923 · sprint and cover](../../deliver/Horror%20VR%20Game%20-%20923%20-%20Sprinting%20to%20the%20van%20and%20hiding%20as%20the%20Listener%20searches%20in%20emulated%20VR%20-%201280x2100.jpg) keeps the very dark view from under the van. [924 · entry and catch](../../deliver/Horror%20VR%20Game%20-%20924%20-%20Slowing%20to%20a%20walk%20and%20getting%20caught%20by%20the%20Listener%20stand-in%20in%20emulated%20VR%20-%201280x2100.jpg) shows the slower reach, the first recorded catch picture and the stand-in coming closer. Neither sheet brightens the game. STATED after inspection: the glove and the prompt are easier to find than the threat. The catch still reads as a pale ball with a red bar, not the [approved Listener](lead-1006-catches.md#approved-art-and-the-current-game).

MEASURED: of 18 and 25 stereo checkpoints respectively, 18 and 20 had matching views for a direct comparison with the Listener removed. The comparison changes only the drawing and restores the original. During the approaches, none of the 11 sprint or 13 slower samples showed a pixel change from the Listener. The [recorded head pose](lead-1004-van.md#looking-up-is-not-enough) continued to point 48° down. The following are samples from the successful run, not every frame.

| Rule time (s) | Body step | Listener | Changed pixels L / R | Contrast L / R |
| --- | --- | --- | --- | --- |
| 59 | 3552 | hunt | 55 / 253 | no / no |
| 59.5 | 3582 | search | 0 / 0 | no / no |
| 60.25 | 3627 | search | 0 / 0 | no / no |
| 64.5 | 3882 | search | 0 / 0 | no / no |
| 69.25 | 4167 | search | 0 / 0 | no / no |
| 69.5 | 4182 | patrol | 0 / 0 | no / no |
| 72 | 4335 | patrol | 0 / 0 | no / no |

At 59 s the small difference missed the contrast test in both eyes. During the search, removing the Listener made no difference to either eye at any of the four saved moments. The search ended at 69.5 s. The guard was still hidden when that recording stopped at 72 s, not at dawn.

In the slower run, the first saved catch view is catch step 12, not the instant of contact. All 7 tested catch pictures before black registered the Listener in both eyes. The last of those was step 84. The next sample, 85, was black. The title was sampled at 180 and 240. No pre-catch sighting can be inferred from these pictures.

UNKNOWN: whether someone can pick out the Listener by looking to the right. [Earlier geometry](lead-1005-opening.md#the-moving-listener) predicts a difference between the current wall and the trial opening, but neither run here makes that turn. Next, compare the same moving search on each version with a deliberate head turn, once with the Listener and once without. Keep the control inputs, grip, hand, words, lean, floor, fades and normal exit comparable. No forced camera turn, brighter room or change to hearing.

## What matched and what did not

MEASURED: both browser recordings exited 0. The original exact comparison against the earlier game-module runs returned 2 for each. The derived inputs differed. The hand action, Listener records, end state and outcome agreed. The first attempt at a separate diagnostic stopped at a missing vertical direction (exit 1). The first rule input in both traces is planar, before the tracked beam. The corrected reader compares the complete key sets and permits that two-component shape only on the initial update. It never fills in a missing axis.

| Route | Rule inputs | Exact input match | Largest direction difference | Largest landing difference (m) | Identical Listener records |
| --- | --- | --- | --- | --- | --- |
| Sprint | 289 | no | 4.38617e-8 | 2.33451e-7 | 69 (55–72 s) |
| Run then walk | 238 | no | 4.38617e-8 | 2.33451e-7 | 18 (55–59.25 s) |

Only the three direction components and one horizontal landing coordinate differed. The [separate check](../../tools/lib/van-xr-pair.mjs) retained both exact failures and bounded the two vector differences independently below 0.000002. It required identical Listener records for every listed update from 55 s to the end of each run. The [adverse cases](../../tools/lib/van-xr-pair-test.mjs) rejected 62 alterations and checked 5 other outcomes, including a small landing difference still marked non-exact. No recording was replaced.

## What the VR test passed

MEASURED: the three completed visits passed [QA 18](../09-QA-GAUNTLET.md#4--playing-it-phase-5) in the Quest 3 emulator. The [accepted change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/f1da8a8e60e079ea5dbd3dca4d943cad98a2dfeb) is confined to `tools/xrtest.mjs`. It checks the released object's base, its flight and its contact with the floor. It does not move the object, help a throw reach its target or change the guard's speed. The [miss in the original prediction](lead-1000-dock.md#the-same-throw-from-two-heights) and the [rejected first proposal](lead-1002-diversion.md#which-test-to-run) remain on record.

| Test visit | Passed | Transit only | Stereo pictures |
| --- | --- | --- | --- |
| Play and releases | 73 | 0 | 29 |
| Normal catches | 8 | 11 | 4 |
| Speed boards | 4 | 1 | 2 |

The three reports contain 85 passing checks, 84 distinct: “no page error” is required twice. All 35 stereo pictures were accounted for. Transit rows mark the way to a check and do not count. The interrupted first attempt at part 2 (exit 3, disk reserve) supplies no pass. Only [the complete replacement visit](lead-1006-catches.md#which-run-counts) is counted. The [joint check](../../FLOWS.md#verify-the-finished-emulator-check) also rejected 76 bad inputs and exercised 8 image controls.

[921 · both boards](../../deliver/Horror%20VR%20Game%20-%20921%20-%20Full%20speed%20test%20waiting%20for%20a%20trigger%20and%20separate%20short%20test%20results%20in%20emulated%20VR%20-%201280x1400.jpg) shows the ordinary start board and a separate result board. [922 · left-eye details](../../deliver/Horror%20VR%20Game%20-%20922%20-%20Enlarged%20trigger%20instructions%20and%20results%20from%20two%20separate%20VR%20tests%20-%201280x1400.jpg) enlarges the left eye of each by 5×. The ordinary run was waiting for a trigger: 0 of 3,600 frames. The separate short diagnostic finished 24 frames. The five moves fell on frames 4, 8, 12, 16 and 20 under black in the sampled left eye. This concerns the test sequence, not the way a guard moves in the game. There was no measurement of a physical headset's frame rate.

STATED after inspection: the start instruction is readable in the enlargement. The short result board is still crowded and the small numbers are hard to read even at that scale. Read the saved report for results. UNKNOWN: how that text reads in a physical Quest.

MEASURED: the [test revision](https://github.com/BrandonChurch93/Horror-VR-Game/commit/f6b19445df1dc914428dfc7283d0762784cb2bf7) and its merge have the same playable files. The gate passed. Five Sculpture court frames agreed in normal order, reverse order and on a fresh page. A desktop start walked 3.97 m. Four scene controls gave four different pictures. Tests requesting all twelve faults two seconds apart finished on ten seeds without a thrown error. These were build checks, not a new cut of the film.

## Reproduction record

MEASURED: [instructions for the two chases](../../FLOWS.md#read-both-chases-at-the-van) and [instructions for the three VR visits](../../FLOWS.md#verify-the-finished-emulator-check) use the retained originals. Local records stay separate from the public game. The VR recording used Chromium 159.0.8154.6 with SwiftShader. The existing silent desktop [Preview 06](lead-991-night.md#preview-06) is separate from these views and flashes at 13–14.5 s.

| Item | Identifier |
| --- | --- |
| Playable files | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Accepted test | `f6b19445df1dc914428dfc7283d0762784cb2bf7` |
| Test tree | `c0367954fe6f2ae89a9936d928c63b6e8a5799d4` |
| Accepted test SHA-256 | `d62fa2c8ef2f05690b1ba2a727c85fdf9c3023d0246ad9ae139f12833a85a65a` |
| Merge on build | `f1da8a8e60e079ea5dbd3dca4d943cad98a2dfeb` |
| Merge tree | `98e811137afe42b89f4a06f45e4f76ee0dbc96da` |
| Part 2 stopped, log only | `c74f9e913bc13fc2ff8971aaeb70c773bdeec545090cb32e98c0fdd0156d92e1` |
| 384first log | `0bda9bf5c22403f9a881fd393fda21354f31b62130885773b1456b2a304b85e4` |
| 384first report | `d85147afd57dbc544ba66d94ca5fe51eb095179436c98674c015d3958e0d0247` |
| 384secondAgain log | `ff3e62ea32b606fa7dce20a5564baf3a6978daba7ede8b12f2b552c1f343c0f2` |
| 384secondAgain report | `cba3edea4a9a668134124b90981bbd522395b44c41ae2c81b7c575b3d0d51132` |
| 384third log | `3605cbffc7a8e4acc5c2a30661c8a5998c838a39735f9e9adfc19011c8cf9795` |
| 384third report | `eb553dad995b38741aba378606939afb985e86f438daf24ed7ff031e4068a73b` |
| eye-probe.png | `caa0f51c44be50ce6e2952cfc37fb26056c51a5dac58253be87d21d733b21edf` |
| eye-probe-start.png | `e33435e66773be93fe92f3a537c013fe2cde32966250ee39fdf2b6bde8b3b9a2` |
| Shared controls | `614216073a13f30ec8adcd3160bed691512bee7a2e628f11346a55327a4d7c10` |
| Shared rule updates | `80ed48a5c1be736976cd1f681ce10b6933beed11e8a8932b7880fc858836a43b` |
| sprint input list | `39a568e2ad7295df0938f26960efaa28f7773f0ffc85a98a8c287a48f5f3edc3` |
| sprint visit | `f170152a6d1fbe41e4c7b3b128bc1cbdb4a5083ace60d4283f40d7e70e2a00d6` |
| sprint observations | `82ef470893ed5970b81f705a6c5eef7dd36ec8adaf9e8310134788d3dfa5b416` |
| run-walk input list | `d51d06d304527002ed185549f35db4a59f963774b7c85d8709b242bd3a028438` |
| run-walk visit | `54e8adb234bde9863bf74f1aa75199ad8a5e452a8f52f9292d3689d6f6fa19bd` |
| run-walk observations | `0cbdc1bb9ad1f9869056f4ea1545342b2b468e06e8c2ea574042fd39e04eadfb` |
| 389suite | `b6f55fecd9408f0d7743d8d8d51741b560499a3ecacfa93b8318bafe89ea5aa2` |
| 389badSuite | `c8c5525c70150f7b67df531c7d308b626dc61e70f9d02ff62021d13dd7db98f0` |
| 389pace | `96c261a3d5c0d92c686e4be00cf33d9d0072f680074a9d74aa39361b85edd9cc` |
| 389film | `92b183a0bf716a6b2614ac2cf4767e22fc3803e81457b932c5bd55b6b7486571` |
| 389smoke | `c8ad0553d708407b8cce8a284cc815c57355ffb7f59860ffade295f34ddc3b7d` |
| 389sprintRead | `a5acf13bddf396950674b884877075becd5709c44d5b6e085ece43ac38f10281` |
| 389walkRead | `0f9b8b1e2c62b4e9ea0686f40ee1ffe925bd9d82352a9c6a5111ce3cd52c0ddf` |
| 389together | `615d9f95afb2503d9f24887b8b0debd8e367a8198db68b044368742b442979d9` |
| 389pairRead | `9c194038120bc5fa2d24f399af1bdeec100fa688d11d19183d62f33701ab6515` |
| 389adverse | `eb9d15ea347e2a13ae33a6a503170604dc06093d1af5c80e4197205ba0c8c9ff` |
| 389sentA | `d57bdee75b43235928a8dda9d2eba7718c10d3ed65ebc2423f1de1c2c21bd90c` |
| 389sentB | `29b569b1c64c3d2ba7ad0887908dc1736e0655f29e4eb4a8531d4aab1fe258f6` |
| Speed pictures | `ddb37bc82bc164fc6439251e6763108f68f9aa7c2fbf68a3dd4548c3ff304258` |
| Chase pictures | `d724f9135c1de1d3e6632ede0875cbc01c62a37b32bb1b76104d2a61be528e23` |
| Verification list | `2e064fd225cd70e5c68b23e55dd80a2dfa7a9660c05742c71e9711bc4dd1dd75` |
