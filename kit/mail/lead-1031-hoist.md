# The Loading dock hoist

Dec 21, 2026, 8:11:49 AM MT. Lead 1031, job 413, status 323. Rough Phase 5. No decision or phase gate.

MEASURED: the first six seconds of the same steady 8 mm fingertip press earned only 4.25 seconds on the [old game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/e4151fdda66267d20ca90406c178357555b6011c). On the [merged game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/941b6284a23ceddfbfe5a76eee5d4e13493eaba3) they earned six. The amber light and instruction went out and the tablet showed “Nothing broken right now.” A separate one-second lift cost exactly one second. This is an emulated controller test, not a headset or audio judgement.

## The guard at the dock

MEASURED: in six recordings the guard started seed 9 in the Security office. The roller door alarm broke at 26.50 s. The guard checked the tablet, lowered it, switched off the beam and used the sticks through the Lobby (30.50 s), Great Hall (34.25 s) and Service corridor (40.50 s). The Statue woke at 32.25 s. The guard knocked the stacked chairs at 43 s, reached the dock at 48.25 s, looked up at the beacon and approached the station past the van. No jump, forced fault, repositioning or changed creature wake.

MEASURED: this is a matched pair of visits for each controller program. The controller inputs are identical within each pair. A hover, a 5 mm touch, then a fixed left fingertip at 12 or 8 mm. The right hand carries the flashlight. In the interrupted visit the left hand withdrew on body step 3,437 and returned on 3,497. The work counter stayed at three seconds through 58.25 s and advanced to 3.25 s at 58.50 s. The first earned quarter was at 54.50 s for every visit.

| Game | Press | Credited at 60.25 s | Quarters skipped | Fixed at | Alarm requests |
| --- | --- | --- | --- | --- | --- |
| Prior | 12 mm | 6.00 s | 0 | 60.25 s | 135 |
| Prior | 12 mm, lift | 5.00 s | 4 | 61.25 s | 139 |
| Prior | 8 mm | 4.25 s | 13 | 63.50 s | 148 |
| Merged | 12 mm | 6.00 s | 0 | 60.25 s | 135 |
| Merged | 12 mm, lift | 5.00 s | 4 | 61.25 s | 139 |
| Merged | 8 mm | 6.00 s | 0 | 60.25 s | 135 |

The last column counts the active alarm requests, not elapsed seconds. All six end with the fault fixed. The night is still running with two more faults to come. The visit stops after the tablet check, not at dawn.

## What a press means

MEASURED: a moving button face was being used to decide whether the finger was still pressing. As the cap receded, the motion itself cancelled the press. The original shallow visit first differed in the rule history at 57.25 s, with 2.75 s credited instead of three. It missed 13 quarters before finishing at 63.50 s. Sampling every body step instead of at the browser packet boundaries lost 14 quarters and finished at 63.75 s in the separate original replay.

The [VR change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/be33d0b1534b24e66f6febf7795895e74c9115fc) measures the press from the resting face only for the active, returning room button. Current face, lateral miss, 6 mm threshold, 50 mm lateral limit and upper depth check remain distinct. The 5 mm touch does not start the repair. The 8 and 12 mm holds now finish at 60.25 s at both replay rates. They agree through all 246 rule samples up to and including 61.25 s. The shallow program returns to the tablet three seconds later. Comparing the entire two runs as if their last inputs were identical is wrong.

The [Night change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/6c5d01132ebea219dcd61dc39f0509fed6fd55ea) replaces “Hold the hoist button until the door is down” with “Hold the hoist button until the alarm stops”. The slab stays down. The replacement covers keyboard, trigger and physical press instructions, not the authored map. The sound guide correction is part of this same owner change. No timer, rules, light level, other job instructions or multiplayer changes. The [parent records](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7bf9f370f8e1140313ab68e7548fa3ccad64e342) were checked first. Merge tree `3c3b1b457d4f64698751ae86f32d979bd3a07cf2`.

## Alarm and pursuit

MEASURED: there were 24 loud work requests on each completed visit. The last came with one completion request, with no further active alarm request. A lift issues no work request. The light stays active until the job is fixed. The [sound contract](../../src/game/SOUNDS.md#L46) now distinguishes loud work from quiet work. The repeated fire panel and phone controls retain 19 and 15 work requests respectively. These are game events. The browser was muted. No audio recorded, generated or judged. ElevenLabs 0 of 0.

MEASURED separately: the Listener was dormant on seed 9. In the seed 10 replay it hunted at 37.50 s on a sprint and 42 s on a walk. It caught the guard at 39.75 s and 44 s respectively, before reaching the dock. Sneaking got to the dock at 85 s. The first loud repair quarter at 95.50 s started a hunt. All 24 loud quarters updated the Listener's target at the hoist, including the 101.25 s finish. It was still hunting when the replay ended. No escape is claimed. The same controls matched on both games. These three routes did not produce browser captures.

## What the guard can see

MEASURED: the new instruction stays within its projected text bounds in the matched approach samples. It does not keep clear of the button. At one metre the changed letters reach into the 15 × 15 target area in both eyes with the flashlight on and off, in both halves of the blink. At the closer stance the changed line reaches row 310 off to the side. Directly over the button, in a 27-pixel-wide strip, its last changed row is 305. The first amber row is 307. Row 306 separates them in this view only. The whole panel still sits behind the words. [R389](../REQUESTS.md#L522), including the other graphics setting, remains open.

| View | Changed L | Changed R | Overlap L | Overlap R |
| --- | --- | --- | --- | --- |
| `dark-2` | 2,684 | 2,693 | 142 | 144 |
| `dark-4` | 2,553 | 2,546 | 136 | 137 |
| `beam-2` | 2,702 | 2,707 | 142 | 144 |
| `beam-4` | 2,690 | 2,685 | 144 | 143 |
| `panel` | 4,193 | 4,198 | 0 | 0 |

The overlap columns count changed pixels in that target area. They are not a readability score. In the hold pair 20 of 34 draws changed; in the interrupted pair 22 of 34 changed. In both pairs the timed game history is identical across revisions. In the 8 mm pair 12 of 16 changed, including the different alarm state after the original lost time. No claim that those later differences came just from the words.

## Pictures from play

- [998](../../deliver/Horror%20VR%20Game%20-%20998%20-%20Entering%20the%20Loading%20dock%20and%20reading%20the%20old%20and%20new%20hoist%20instructions%20in%20emulated%20VR%20-%201280x2100.jpg) · Inside the Loading dock / Before / the door never moves / Now / hold until the alarm stops. 1,280 × 2,100.
- [999](../../deliver/Horror%20VR%20Game%20-%20999%20-%20Lifting%20the%20left%20finger%20for%20one%20second%20halfway%20through%20the%20hoist%20repair%20in%20emulated%20VR%20-%201280x2100.jpg) · Halfway / 3 seconds saved / Finger off / still 3 seconds / Pressing again / time counts. 1,280 × 2,100.
- [1000](../../deliver/Horror%20VR%20Game%20-%201000%20-%20The%20same%208%20mm%20press%20before%20and%20after%20the%20fix%20and%20the%20clear%20tablet%20in%20emulated%20VR%20-%201280x2100.jpg) · Before / only 4.25 seconds counted / Now / all 6 seconds counted / Roller door alarm cleared. 1,280 × 2,100.

MEASURED: inspected all nine 1,280 × 700 rows at native size. Seven are 2× centre details and two use the full stereo pair. The heading sits outside the image. The bright flash washes the wall orange and the floating glove ends abruptly. In the last view the timer and ring are gone and the tablet is readable when enlarged. These are rough game views, not film shots. Each shared JPG decoded exactly like its separate original. Picture record `0dc6fa44f3ae75bc6f9ca92517e580da2f23fc1fcff6c601338abf8a4d2c7a36`.

The latest finished [Preview 06](lead-991-night.md#preview-06) is unchanged: a silent desktop run, 26 seconds, 960 × 540 at 30 fps, flashing lights at 13–14.5 seconds. Not footage of this repair. Signature recovery file `d83d0d1730c9ea5ea5c62b0f9ae76bcb17f760f33118063954569462d3e14606`, signed MP4 `163ae1d83ef892ce63eb68d28c237057768295606e18dd3df38b34551fc3fb0e`. No new movie or final render.

## Independent checks

MEASURED: [reproduction](../../FLOWS.md#replaying-the-hoist). Chromium 159.0.8154.6 and SwiftShader on separate helper machines, two 640 × 640 views. The lead verified six pairs of compressed logs, exact compiled scripts, requests and two independent eye hashes per draw. The producers decoded all 168 stereo draws. The lead decoded and inspected 23 selected WebPs, not 168. The original lift has no locally decoded WebP. Its full trace and producer hashes remain available. The other samples and the full packet histories must not be confused. The original checker rejected 15 deliberately changed records per visit; the merged checker rejected 16 per visit. Additional out-of-bounds pixel changes were caught for each eye.

MEASURED: 96 hand instruction checks, 124 fire-panel checks and 112 spring checks passed. The phone control reproduced its prior sample seal before the merge. Both previous fire panel routes and the phone checks also ran with the new input. Desktop smoke passed; the 1,280 × 720 standard client entered the Security office with the flashlight on at 12:05 AM in-game. The five Film comparison hashes matched the existing reference. Not a Quest performance measurement, fresh review, quality round or film review.

## Test follow-up

MEASURED: VR 306 supplied two test-only commits, `e890a43a962eff5d6eba5d4a4aa1598d0dc27d06` and `427a504bddec905472521d0dce929f99a69e0691`, based on VR 305. They add `tools/xrrest.mjs` and update the old J5 expectation in `tools/xrfix.mjs` and `tools/xrtest.mjs`. The bundle, paths, parents and trailers checked. Keep `refs/incoming/lead-413-tests` separate for R524; none of these files is part of this merge. The independent checks distinguish the model, an isolated browser run and the input replay.

STATED by Hand-play: one isolated browser run on the merge, 8:04:29–8:06:48 AM MT, 4 min estimate, low 2,275,640 KiB. The test from 427a504b, `xrfix --only J5 --per 15 --width 640 --height 320`, read the right prompt. Exit 1. The first line failed: cumulative work was already 0.25 s after the trigger test and stayed 0.25 s after the sideways miss. The intended press took 5.75 s. The second line passed: lifting the finger, moving sideways and pushing too far all stopped work. No second browser attempt. Do not treat those two cumulative readings as two presses.

MEASURED independently: the separate model passed 356/356, but that does not test the browser setup. In a seed 9 input replay the original hand helper started with no tip offset. Asked for a point 20 mm in front, it sampled one 15-step packet with the tip 40.358 mm inside the resting face and 23.458 mm off centre. At step 3,241 the trigger was up and work reached 0.25 s. The next packet corrected the tip to 20 mm in front. Neither the subsequent trigger hold nor the 100 mm sideways miss added work. The deliberate press took 23 packets, 5.75 s. Calibrating 200 mm in front first kept work at zero until contact. The deliberate press then took 24 packets, 6 s. The two sets of controller inputs reproduced the same frames, rule histories and results in the unchanged replay reader as in the asynchronous test driver.

UNKNOWN: the first uncorrected pose in the reported browser run. That run used the test's forced seed 1 setup and standing point, not the ordinary seed 9 stick approach. The replay reproduces a mechanism for the early quarter, not a browser pass. R524 stays open. Have the VR owner calibrate outside reach before the first near placement, check the counter before any trigger and after each miss, and keep the full six-second requirement. Test-only work. Do not subtract a baseline or change the game.

Reproduction: follow the [hoist route](../../tools/lib/hoist-route.mjs) through the packet named `panel`. Use [installHand](../../tools/xrfixdo.mjs#L11) with a new offset table each time and 15 steps per [requested picture](../../src/xr/index.js#L653). In the second visit only, call `hand('tip', ...inFrom(p, b, -0.2))` before the first requested hover. Ask for −20 mm, hold the left trigger one second, release for one packet, place 10 mm deep and 100 mm to the side for half a second, back out 50 mm for a packet, then press 10 mm until fixed. Check the tip, trigger, button and cumulative work on each packet, including those inside `hand`. The original and calibrated test programs and the hash of each replay are kept in the local R524 check; see the evidence rows.

## Workspace and corrections

MEASURED: the minimum sampled free space was 2,068,944 KiB during recovery, below the normal reserve. No browser on this machine was started under reserve. The verified duplicate pass kept 601 paths in 139 groups and recovered 41,779,200 bytes. The reversible Preview 01 scratch-header pack left the deliverable intact. The Git consolidation checked each of 42 objects before and after, with no changed ref. Keep the three recovery indexes and scripts. Preserve the old shared sound guide and alarm reader via detached paths. Use the earlier copies when checking earlier indexes, as in `gate413.sh`. Do not edit hard links in place.

- `413scripts` exit 2. The inventory had an optional trap* path with no match. The successful path-specific checks and the three recovery catalogs do not rely on it. Log `077997d201c5ff91c67a44967a75eac0d4e874aa28a5a831e8d84ca7a5957e9e`.
- `413dryControl` exit 1. The reference compared the wrong quarter at 56.75 s. Number gaps from one, separately for browser packets and every body step. Log `4485f5dd117af2d6b4aae9ae1d8122c6fc2a4bbb7f4d3f9108c61f825aabdcd6`.
- `413inputSet` exit 1. The title has no grab intent. The reader now distinguishes no intent from a hand input in the night. Log `d439266bfbf98c3be4d73acf5936a7b00a1881133b9f2b0268848f71e800d2b8`.
- `413cadence` exit 1. The 8 mm controller path raises the tablet three seconds later. Compare the first 246 events; check each full trace against its own expected result. Log `eb413473783460b9ed9c4c929598862f6c4efa2c34e5101e3db0c232e0ec3767`.
- `413trace` exit 1. The fire panel checker assumed every button object had only its old fields. Check the new depth from the resting face separately; keep the earlier reader. Log `81499d1c7916d95b91382f1a64371e4fdf761d31ee094a5c11b696a9a8b4e0e5`.
- `413compare` exit 1. The whole line reaches below the top of the switch away from the button. Measure the 27-pixel strip and retain the full bounds. This does not pass the more distant view. Log `4fdb661df643be776a676a461759bf1d7eababcc3196cafe407386b2c55bed21`.

MEASURED: the first records check stopped at the `dark-2` table row. Its expected string had a space before the first pipe. The corrected check requires each of the five rows exactly once as a whole line, including both eyes and both overlap counts. It passed without changing the table or any observation. Keep the original scripts in the signed inventory. The corrected local verifier `verifyRows413.mjs` has SHA-256 `626e36b3c0d059f4fd4d6b0c28b4594a8b748112610f86b53dbf49bd166a9655` and its records wrapper `finishRows413.sh` has SHA-256 `91bef14627c591d234b3a44e1b8de6f1e476223eea76bec99ecbfc225d5bab5d`.

## Next check

First ask VR to correct the R524 test setup without weakening its checks. Preserve the failed run and all three original controls. While that is separate, play seed 132 in the Security office. Open the tablet before the recorder outage (J11), check what replaces the view, lower it and hold Restart for eight seconds. Compare with lifting the finger for one second midway. Check the saved time, alarm, return of the selected camera and the next working camera. Keep any catch. Keep R506, R510, R512 and R515 independent. No fourth Storage route, public release, paid sound, freeze or final. UNKNOWN: physical Quest feel, current served revision and finish date.

## Evidence

| Record | SHA-256 |
| --- | --- |
| R521 original | `ec772153920b2ed11cd032e0cdc787d7c6d0650c6151822589e5ae1d7de078d6` |
| R522–523 matched visits | `791f6ba1a1a78e1400d6adff84513705d338c70ef59ce7eb92b33b062dd17b40` |
| Two rates, prior | `a17870c5ab7117c5ef95a2259f4457f074a4967cb39a8ac6d0a195d7c695f2d5` |
| Two rates, merged | `91a7efb0dff4cc1976362643ddb6631a32e2175d9e9a0424052a3698992bdc1f` |
| Three Listener approaches | `61622210685b4a32ce060c7c03744b1b542b7397c49b40ebdb0fcf09a39c80c8` |
| R524 placement control | `4c088bc52e069c269b00d81a192576345227a3d39a3bf13245781b2336368768` |
| Compiled script | `5d43bfb444e0d786b8a205b68129e47dfae890754b5dd6b7016892d41c6fd39e` |
| Compiled inventory | `977423a220c297056267d3145632f6e91bc0865175deee20c29fa6d150eedd73` |
| `accepted413.qa` | `c2c52bbf50b1b86f4a601e8f02893993609038821eb97b94018f09bd90801dd5` |
| `ready412.qa` | `91cd603b86f925ff90c0fb6b03f7c64697187a15241ab697e72e1bf176c8e309` |
| `proof323/record.json` | `0dc6fa44f3ae75bc6f9ca92517e580da2f23fc1fcff6c601338abf8a4d2c7a36` |
| `preview323.json` | `d83d0d1730c9ea5ea5c62b0f9ae76bcb17f760f33118063954569462d3e14606` |
| `owner413-receipts.qa` | `18c28bed1124ce7e8f1308d4ea62cffe321dff5d0d2eca9ee9b43fcecd44df4a` |
| `owner413-new-receipts.qa` | `885839a394d50c819b73610364cd04939fcaba1be52e7d61e162dea1e9f8292a` |
| `trial413.keys` | `278b8dae4f1e92db5b7aa5d0832a12c26a8022acf16005dc0947f41c171ad464` |
| `trial413.bundle` | `f0a788d491cd3ab08e37be50396bd90c21add51961a9dc68e59b8886f09f3f08` |
| `trial413/out/handpart.json` | `ef7dc10f811bc52f34c0fe24b91a29407798bc3f877f75cd7be51cb550f08b41` |
| `trial413/out/determinism.json` | `3dc0a20804e097478e3070d23c0823c31e591c17c7b80b7c0d8ec354dd987419` |
| `trial413/out/work/checks413-client/shot-0.png` | `f5d5fe3083dfdcbd4be7edfd636abd0e54bc6942376d34066f15842f7d185fe1` |
| `trial413/out/work/checks413-client/state-0.json` | `aebe275c64720590ba6ef898d768814f9f571d54254daae30feacf746485c4da` |
| `twins413.json` | `1ecf2204fec7fc2d1b8eab7963412911e19d9a58ee45eee5a8e8ec25078979ac` |
| `space413.json` | `76f34cc40b07605ecfab8798aded195ecb9a202acc4e50ffa754268127c3921d` |
| `packdocs413.json` | `1b915ca365dce7fee59a58e0668a26ca3802ac341637230e3a90947f187cbc72` |
| `owner413-night/night-r523.bundle` | `5755dfbb6132f70ddf94f4dbf96ef98c5956a99dff14f28c4610079f7a1b592e` |
| `owner413-xr/vr-305-xr-112-j5-rest-face.bundle` | `1e071a972de7e83c22cc698afa85cf72eb5c9c12bf7478a7ca3cfd88ee819ee2` |
| `owner413-next/vr-306-xr-112-tests.bundle` | `0833bfa137731265ee1400aa48a0d6808f5e17f276c2db3ec0caff9d3572ed77` |
| `checks413-restModel.out` | `885b0772d4aae997ff14fe787135f049d6e13566b54ab13944d995c30f0facae` |
| `checks413-confirm.out` | `f70b9e7aae85edd99da715ba56fc6533be9c86d17a99375319425da91025ec13` |
| `owner413-next/r524-note.md` | `30d1ab0311f1972211c4890bdb38ef41a6a87ec57f3b976ab10fed9e52b0dd40` |
| `setup413.mjs` | `de22d12251e3c6e67f3bb15e5aa5b643091552e85bfb4515472f65cd3d68f405` |
| `async413.mjs` | `ad3235fe50fbf1d563b165f1a2a55ad69d9383f34cb5b70cac5e95595af930f5` |
| `checks413-calibration.out` | `9399416685c42bf78feb1286f5356729eb699c96b8dade824c6c15289d4aad73` |
| hold · inputs | `afe25f2ec6a4f1aacba0c0c23efa50dd88162c513b810cdeebce9a3871f84ba1` |
| hold · browser program | `9442821cd5c7c68e277c30aa8b26c9fc0c0a7f1eda21f90f6f78d3c71539e44f` |
| hold · visit | `19d453e5e9b6d1bbbb34a6af0ef46e87e57ec33cfc779576d3418ca183f9e070` |
| hold · observations | `3075d59891d72239fe80745fb863ee0ec31ecaf95ab7e373100af6cd45dbaae2` |
| hold · inventory | `a8f3cc69a07fd1af084aef339b19c05a8b03e8fd30d86b8a51bd117e3c381c0a` |
| hold · receipt | `a14bab70773e16391044fff332171e794ddd8cfa04bb3386a34d2cbbade49ff1` |
| hold · all stereo | `8d190edc2e862aa06a1acdc731fd6927956db77561fefaf990d8707dc0364734` |
| hold · decoded sample | `317ec6378bc206ec2a5e12e02d41ee6d0e5d8d347669c8283aa7088b7789d0ea` |
| hold · prompts | `b8f83501b94dcccc578b6f9fd91ebb196b40526827434a33f66db8faa9501988` |
| hold · visible state | `17eb853f2b119a06e6bf5c5e0795afca5d95c2b770fee70d8bc6ce8dfd91a1d5` |
| hold · night events | `9e4861561c14d6b81bbbf426b4e4cec7183b87306fb0210db19598bab9fa7b99` |
| lift · inputs | `694275d38328d246fac805101f74b6c791792ce2ab3777c7ac9e3aac5d017149` |
| lift · browser program | `bfdcefe4d16f9e5b9b5ea00b766fdd3e701963d213ed4da03730191e5ab4d8cf` |
| lift · visit | `a17778e1a222628af56ac647b508459df17403474995c562d0746317ca18b7ac` |
| lift · observations | `8886fc2d5e4e1f19ed7196503971c417da8ab91f97f5e80f6f53496291cb9fb2` |
| lift · inventory | `c77df3bd11789c0e1c58f14b0ba8704aa6ee46bab9f06759adfe8b83a41025e0` |
| lift · receipt | `2bb02008a788da4821815dd302619fbf270d2d6ca8f400ca7d170157c1daf7b9` |
| lift · all stereo | `82b51d27d1bf99101f12d83141843f2472973cdea284a033e68b9ccc9d42da9c` |
| lift · decoded sample | `4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945` |
| lift · prompts | `44e4db3fbafa8cbc438fd97abbfb03c2a24111b8185311392e100d7045adca4e` |
| lift · visible state | `42b447d7a061ae8f2c695fde9fb506209fb388bd9525a5d50e6adee3a5b36ae6` |
| lift · night events | `34398694b7d166c7e3a713b455551fcf65ebd223b089cfe0b17dd1a2293d7de0` |
| shallow · inputs | `c1c073041e851769279a55f7fb830266eb4064e872f5cbbd21103d7be4ef95ed` |
| shallow · browser program | `8d27735aeaaae5d71b4e8f6c0fbd5c3a6a3213d6ed431bbdbc030011cdfaf938` |
| shallow · visit | `aee4f81c48e31ce4e46375f9fad89daae7df7b7502b316864eb114b25891d83f` |
| shallow · observations | `5381d2f9899c6962279b94dc1e28ffa0f0f02ccf8a994f71906fd697c73c76a3` |
| shallow · inventory | `7773926cb60ea0d0ee86754ac43db2b6bd4fa67a733bbce70a11aa0ccfd2b81f` |
| shallow · receipt | `7f018791dce7e5a8624e2a8fd6f1d33d46f2211b23bc9faf0899845e19e84dde` |
| shallow · all stereo | `6e29c18f7281922adb01eb6e93e74c001f6601e6003d59b0b11a58ba60f7836b` |
| shallow · decoded sample | `78442ecc0972b5e7d611859229315ad5c8a00f2c099315533b902ec44cf72c73` |
| shallow · prompts | `f371666b2a37c4634c5da098f535ecccdc8dfc979e680fc7eb5ffef450c791e3` |
| shallow · visible state | `91d82e7e8228ece4478e7d09b0d94cfa86d144904aa17c9d265599f949c222c0` |
| shallow · night events | `22cd9565d1836bf87f1dd1fbe92f19deb07ba6818c1ae76bbce90bac30e60ae8` |
| new-hold · visit | `43d7c1b148cfd87964503a9a9a2a57bcfdecee18ab1b05b13f225c71c917b513` |
| new-hold · observations | `d590c03c69adcdfb4424d6bf11991067287a1d11fba4619d9efcd4aadd523805` |
| new-hold · inventory | `1b8c42aa3d35a878f8ae7a90a43e22ad5dea58c216c20524c6c55a33c137a3b9` |
| new-hold · receipt | `85e99df754716e443d5eb8509cb16ae92da39703140296be5257fdfa90a5321f` |
| new-hold · all stereo | `3aeca484737b8aa9830900b44672d9e9019997949e06a920eab5a04abfe62ecf` |
| new-hold · decoded sample | `24d4a9ccd41bacc1e32f6d03c9f99e4178bdbc36aec53935853d4a4ed3fafd47` |
| new-hold · prompts | `8dce4de77a63e7b4d2541f2f61ab00793d6189ec2173ddc589a994c13d90cf3a` |
| new-hold · visible state | `c7cd149139611c22a3f3e4ebff518c58b1a4c1e6e49e5333f34e4e7c9093badc` |
| new-hold · night events | `9e4861561c14d6b81bbbf426b4e4cec7183b87306fb0210db19598bab9fa7b99` |
| new-lift · visit | `2db3750ce01e65fcfbe137b64ac7138b4116c06120b70655103109c1580cf115` |
| new-lift · observations | `10c63ec2064399306c36b117c73a8d8df2b03748c40dfc3b38faf1a0974c928d` |
| new-lift · inventory | `39818a2ba63b0345765f43a580c63f8406be55a93b55b5460d9332f49145853f` |
| new-lift · receipt | `cbbd8d8c4799e7bfb5fd682136288705ee705b23abd1b431c8b2df8aa971118a` |
| new-lift · all stereo | `15b9ef255df0aa58cf8ff3b27038675872677606bc461ac2934f0f49e3214795` |
| new-lift · decoded sample | `abdf038f52f66b8795de4da23daa84a0152d9a3ca79d60230f310aed49f617c2` |
| new-lift · prompts | `1115770cb06a91fc3773975cf436d0d70a3c2902feca068da09055de3b35d301` |
| new-lift · visible state | `fe909a55420b56127b3b5b0cfdd459e639c466a537d8b4707ccfdc7d26021493` |
| new-lift · night events | `34398694b7d166c7e3a713b455551fcf65ebd223b089cfe0b17dd1a2293d7de0` |
| new-shallow · visit | `975aba7600894dcea7d30b77f248130f448358e6fca850c894ace0a2c5bf4b8f` |
| new-shallow · observations | `a967d71351a7fbd7ff95ca38f183177fc62dd04c66582f23d76e5a3d31278082` |
| new-shallow · inventory | `c053e4f9caf0e5094151ecab2b171655e0dadcd56d7a25ad7715d2b57d2ad96c` |
| new-shallow · receipt | `0f812afda8ad0ac80d8622a5f5f7b6e87002f859c7327cbb02f2c012024763fd` |
| new-shallow · all stereo | `acf05ebbca48b55cb2e13df9e850dca8ec771bf5ebe2207e24f1d806c92e039a` |
| new-shallow · decoded sample | `f4b2998c12c4ae65303492ec85d8cbfe3d78749e632f36908a7fc939cfa0378d` |
| new-shallow · prompts | `8dce4de77a63e7b4d2541f2f61ab00793d6189ec2173ddc589a994c13d90cf3a` |
| new-shallow · visible state | `457e5d6685f37d2f3fa6562e6db38a9b335af1aeab298504435e11ba7745d48b` |
| new-shallow · night events | `aa558ca52d04702f612ef856dbab55ff325e67bdf8e715674b922fe5cbc542d3` |
