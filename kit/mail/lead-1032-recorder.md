# When the tablet goes dark

Dec 21, 2026, 8:48:56 AM MT. Lead 1032, job 414, status 324. Rough Phase 5, seed 132. No phase gate, decision or pause.

MEASURED: the recorder no longer tells you to restart it and wait. The [game](../../src/game/input.js#L148) says “Hold the recorder button until the timer ends”. Simply waiting never finished the job in either control. This is a change to what the player reads, not to how long they have to stand at the rack.

## The return to the office

MEASURED: from the title, the guard used the sticks to leave the office, go through the Lobby and pass the mammoth in the Great Hall. In the Service corridor, the guard raised the tablet, selected Camera 4 and kept it open. At 25.50 seconds, the Sculpture court disappeared behind “No picture. The camera server is down.” The repair line named the Security office. No forced teleport, fault, creature or win. A guard who stays in the office does not get the same first fault on this seed.

The guard lowered the tablet and ran back past the mammoth. The Lamplighter woke at 30 seconds. The guard reached the office at 39.50. At body step 2,491, the left fingertip pressed 5 mm into the resting face. No work. At 2,492 it reached 8 mm. First credit at 41.75 seconds. At 45.50, the job was halfway done. The light in the player's right hand stayed on.

| Game | Finger | First credit | Next credit after halfway | Fixed at | Alarm requests |
| --- | --- | --- | --- | --- | --- |
| Prior | Hold | 41.75 s | 45.75 s | 49.50 s | 96 |
| Prior | Lift for 1 s | 41.75 s | 46.75 s | 50.50 s | 100 |
| New | Hold | 41.75 s | 45.75 s | 49.50 s | 96 |
| New | Lift for 1 s | 41.75 s | 46.75 s | 50.50 s | 100 |

The interrupted route changes only the left controller position in five input packets. From step 2,732 it holds the fingertip 30 mm clear of the button. At 2,792 it puts the fingertip back. The rules count four times a second. Work stayed at four seconds through 46.50, reached 4.25 at 46.75 and finished exactly one second after the steady hold. No catch on either route through 52.25 seconds. Two faults were still to come. This is not a whole-night pass.

MEASURED: both repairs earned 32 quarters and produced 31 quiet work requests each. The last quarter produced completion rather than another work request. The alarm kept going during the break in contact. These are requests to the game's sound system in muted tests. No inference about what a player could hear. ElevenLabs 0 of 0.

## Why the words changed

The [old map row](../../data/map.json) says “Restart the recorder and wait for it to boot”. In two independent controls, a one-second press followed by twelve seconds off the button still left seven seconds. The [eleven input checks](../../tools/lib/recorder-input.mjs) cover E, kept E, both trigger prompts, two flashlight hands, lifting early, switching camera and keeping it raised. They use a different walking route from the stereo recordings. After changing only the sentence back for comparison the results have the same digest, `15a8b7990b5a5d31d768d391adfa5816081775db3f815f69cfc69c5d073fc181`.

Night changed the one instruction and added tests. The original text failed 29 of the 131 checks in the owner's negative control. VR aligned the tests with the new sentence. The map, all other player instructions, button geometry, thresholds, camera interval, creature rules, sound and eight seconds of required work are unchanged. Keep the older locked measurements with their original game trees, including historical wording comparisons.

## Both eyes

MEASURED: four separate browser visits, each with 116 control packets, 3,139 body steps, 210 decisions and 37 stereo draws. Each producer recorded the visit, observations and all image digests. The lead independently decoded 36 lossless samples, 18 on each build, and checked both eye buffers in each. The control history, decisions, player, hand, panel, tablet and camera selection agree between old and new for each route. The prompt changed in 17 of the 37 steady views and 20 of the 37 interrupted views. The other 20 and 17 stereo frame records, respectively, match.

| View | Changed L | Changed R | Over ring L | Over ring R |
| --- | --- | --- | --- | --- |
| `metre` | 6,915 | 6,930 | 79 | 78 |
| `short` | 6,000 | 5,952 | 0 | 0 |
| `tick-16` | 6,304 | 6,300 | 0 | 0 |
| `tick-20` | 5,991 | 5,944 | 0 | 0 |
| `tick-21` | 6,313 | 6,310 | 0 | 0 |
| `tick-32` | 6,302 | 6,300 | 0 | 0 |

The counts are RGB pixels that differ between otherwise matching draws. The last two columns count those differences within a 15 × 15 patch centred on the ring. A pixel there is not a judgement that the entire ring is hidden. At one metre the words still cross the target in both eyes: R389 stays open. Up close the text sits above the button. The instruction fits inside both rendered eyes at the tested poses. This is not a claim about legibility through headset lenses.

| View | Bright L | Bright R | Warning lines L | Warning lines R |
| --- | --- | --- | --- | --- |
| `before` | 10,682 | 10,628 | 0 / 0 | 0 / 0 |
| `break` | 1,067 | 1,063 | 146 / 383 | 147 / 393 |
| `alert` | 1,067 | 1,063 | 146 / 383 | 147 / 393 |
| `clear` | 10,690 | 10,628 | 0 / 0 | 0 / 0 |
| `next` | 7,485 | 7,566 | 0 / 0 | 0 / 0 |

The feed measurements use an interior patch that leaves out the clock and camera controls. The two warning lines have warm pixels in both eyes at the break and again at 26 seconds. The samples after lifting the tablet again show the Sculpture court on Camera 4 and Antiquities on Camera 5. A fixed green panel, the tiny blinking restart lamp, a functioning camera feed and the absence of an outstanding fault on the tablet are four distinct checks.

## Pictures from play

- [1001](../../deliver/Horror%20VR%20Game%20-%201001%20-%20Camera%204%20cutting%20out%20and%20the%20return%20past%20the%20mammoth%20in%20emulated%20VR%20-%201280x2100.jpg) · Camera 4 / Sculpture court / The cameras go dark / Back through the Great Hall. 1,280 × 2,100.
- [1002](../../deliver/Horror%20VR%20Game%20-%201002%20-%20Recorder%20button%20from%20a%20metre%20away%20and%20the%20old%20and%20new%20instructions%20up%20close%20in%20emulated%20VR%20-%201280x2100.jpg) · One metre away / words over the ring / Before / restart and wait / Now / hold the button. 1,280 × 2,100.
- [1003](../../deliver/Horror%20VR%20Game%20-%201003%20-%20Taking%20the%20left%20finger%20off%20the%20recorder%20for%20one%20second%20and%20pressing%20again%20in%20emulated%20VR%20-%201280x2100.jpg) · Halfway / 4 seconds left / Finger off / still 4 seconds left / Pressing again / timer resumes. 1,280 × 2,100.
- [1004](../../deliver/Horror%20VR%20Game%20-%201004%20-%20Green%20recorder%20light%2C%20Camera%204%20restored%20and%20a%20switch%20to%20Camera%205%20in%20emulated%20VR%20-%201280x2100.jpg) · Green light / recorder fixed / Camera 4 / picture restored / Camera 5 / Antiquities. 1,280 × 2,100.

MEASURED: 12 different stereo views at game exposure. Each label is outside the game image. The Great Hall uses the full view; the 11 close-ups are 2× crops with nearest-neighbour sampling. The tablet crops have different left and right origins to account for eye separation. The final view of Camera 5 uses the held visit; its RGB and both WebGL hashes match the same step in the lifted one. Picture 1002 compares the two builds at the same hand position. Pictures 1003 and 1004 follow the interrupted hold. All 12 rows inspected at native size. At one metre, the instruction overlaps the top of the aiming ring in both eyes. In the closer view the light and ring are clear of the words. The hand hides much of the button while it is pressed. The pale strip on the desk is still conspicuous.

[Preview 06](lead-991-night.md#preview-06) is the existing, separate silent desktop night, 26 seconds at 960 × 540, 30 fps. Flashing lights from 13 to 14.5 seconds. No new video or film render. Verified the signed attachment's packet timing and H.264 payload against the prior frame record.

## Hoist test

MEASURED: [R524](lead-1031-hoist.md#test-follow-up) was a faulty test setup. In the earlier check the uncorrected fingertip passed into the hoist on the first placement. A quarter of work was already in the bank before the trigger test. VR 307 calibrates 200 mm out, then approaches to 20 mm. Eight observations before deliberate contact showed zero work. The first intended push now starts a full six seconds. Lifting, sliding 100 mm aside and pushing through the wall still stop the repair. Both J5 browser checks passed in the VR owner's separate run. No credit is subtracted and no condition removed. The map wording in the test's row label is not the on-screen prompt.

The retained VR 306 pair `e890a43a962eff5d6eba5d4a4aa1598d0dc27d06` and `427a504bddec905472521d0dce929f99a69e0691`, calibration `d8e264cda28904607aa185861d687af26d6ddb53`, and VR 309 `dfedeeb3c59db75c770abe7a2b9586a7974c2be8` descend from `be33d0b1534b24e66f6febf7795895e74c9115fc`. Night `1a4faff7504d804b0dda47ad2c69f6ea11fe3efb` descends from records `13a5e3fd045e3ed6810eed9a63b09fe3e8cd1036`. Their tested merge `b0adaf0ec11196af0052a6a0e4bfe8443d33d86a`, tree `76e5bbfbe903527a1c147f4afb65e43a88d8d4f8`, has six changed files against those records. The only changed game file is `src/game/input.js`. The other five files are checks. Previous game `941b6284a23ceddfbfe5a76eee5d4e13493eaba3`. No public site update.

## Tablet kept up

MEASURED: in the separate Node control, the guard never lowered Camera 4. Last request before failure: body step 1,527. No picture requested during the failure. Fixed at 2,881. At 2,881 and 2,882 the picture plane was visible and the warning card hidden, but no new camera picture was requested until 2,883. Changing the selected camera during the outage requested one immediately upon repair. This is a rendering schedule observation, not a measurement of stale pixels. No such gap is required to explain the tablet that was lowered in the pictured route.

STATED: the [tablet code](../../src/game/tablet.js#L189) stops counting while the cameras are down. The earlier image could still be on the render target. UNKNOWN: whether it differs visibly in these frames or on a physical Quest. MEASURED: Night’s separate `82bb846b5cc21934112b4e38eea70e82322050f0` is parked, not merged. In the 23 Node tests, an old frame tag survived into a visible draw in 12 original runs and none of the 23 candidate runs. Tags are not images. Sound 64 supplied an unapplied one-line correction to the J11 description. The [J5 description](../../src/audio/CUES.md#L72) also differs from the hoist prompt. Neither is a change to playback.

## Independent checks

MEASURED: 23/23 reference hashes, handpart 131/131, xrpart 124/124, xrspring 112/112, xrrest 356/356. Both packet-rate and single-step replays agree on all rule decisions. The six hoist replays, phone and alarm controls ran on the joined tree. Five Film samples match the prior software reference. Desktop smoke and the standard office client passed. On the desktop client, the 1,280 × 720 capture showed the Security office at 12:05 AM with the beam on. The client recorded 119 replies.

The [replay recipe](../../FLOWS.md#security-office-recorder-by-hand) distinguishes the two original recordings from the two on the tested merge. Each recording also had 18 negative checks on copies of its data. The eye check rejects a changed pixel outside the instruction in either eye. Product bytes were compared to the tested tree before promotion. The published branch is only reported as updated after remote verification.

## Workspace and corrections

MEASURED: the previous run had 77 timed records through its clock and three later receipts. Verified both owners, the merge and records with GitHub. Preserved both previous indexes by reading the old night tape in trial413. Preserved six unrelated untracked JSON files. The lossless frame store in `out/work/views414` represents 120 retired WebPs, 54,186,264 original bytes, with 33,795,552 bytes saved before overhead. A further 36 remained in place. Keep the catalog, retained inputs and all compressed differences together. Rechecked all 120 reconstructed originals and 36 retained files. Use `node out/work/views414.mjs check d38eb5984ca6cccfa383226642f776d73f883871687999b602d994b1e060b571` before any restoration. Check free space first. Never write into a shared inode.

- `414walk` exit UNKNOWN. The original desk control stopped logging before an exit was recorded. No live process under that PID. Preserve the partial transcript. The separate distance control (exit 0) found J7 at the desk; the corridor route found J11. Log `ee7bc6ea49bc800544f53276cbd1c0a059f25f8e69c29571d161e339b1a20d79`.
- `414storage` exit 3. The disk monitor stopped the first pass when the temporary transport copy for Preview 06 was being signed. It sampled 2,087,688 KiB. The signed copy was checked and preserved as a reconstructible difference. The second pass continued with 29 verified pairs. Log `71c3da31beabe028d6f71d5e10c73668e8cd85cc0b2602782f66ea4f43f1c96b`.
- `414replay` exit 1. The reader expected the final aiming ring before the prop came into range. Check the fallback radius first and the full radius at step 2,106 (single steps) or 2,123 (packet samples). Both routes passed at both rates. Log `60fc8533db0f6f81589d250887461fd65363ddb00ae51d61b2f89036c996efd1`.
- `414controls` exit 1. The owner’s log had shell timing after its JSON. Parse the report and check the footer separately. Log `9adce3951b44afb7d00d8c01f9ebfed1c174f295b29a1286f8e5c8ef6fd9d84e`.
- `414inputBefore` exit 1. Kept E has its own prefix. Read it exactly; keep the same job text, clock and work checks. Log `5b925614b47902de165f1b2b21272010079af510ce31846bf831efef1b2844cc`.
- `414installPlan` exit 127. A stray line number in the staging helper was read as a command. Removed it in the local script and checked every copied input against its source. Log `4fc1643af7748c10a95a58d2e7dd74e7fd29dbfc4777ac02909e57754d9a2a49`.
- `414fresh` exit 1. The independent count of unwanted refresh tags treated no matches as a command failure. Count the rows explicitly, including zero. Both lists have 23 entries. Log `dddd84e14229a2ca96b74900723e5b376f1cbfbfb5287aa09e13006900ecc142`.

STATED by the owners in their separate test environments, Mountain Time: VR 307 checked the hoist from 8:25:52 to 8:28:13 AM. Hand-play recorded hold from 8:26:01 to 8:29:54 and 8:36:19 to 8:40:11 AM. Sound recorded lift from 8:26:37 to 8:30:32 and 8:36:09 to 8:40:00 AM. All four reports include a separate evidence check. Sound was muted. Night supplied the words, controls and separate camera candidate. No new helper.

## Next check

Test Night’s separate one-file candidate in isolation. On each build, keep Camera 4 up through the outage and compare both eyes on the first visible draw with a newly drawn camera target. Check all six timing offsets, skipped draws, switching cameras, lowering and lifting, the shared haze branch and the normal refresh rate. Preserve the gap on the old product as a control. Only accept a change after the evidence. Check the two sound descriptions separately. Keep R389, R506, R510, R512 and R515 independent. No fourth Storage route. No new paid sound, public deployment, game freeze or final film. UNKNOWN: headset comfort, current served version and finish date.

## Evidence

| Record | SHA-256 |
| --- | --- |
| Prior visits | `159c541d3bbbf0d30cfff1a969b69563d80d72500e389a7b81be6743d13121c5` |
| Matched visits | `fc5fc50c5490a821e029671b967b8054717edca1d86eb68f0c6eba35cfe21aba` |
| Normalized inputs | `15a8b7990b5a5d31d768d391adfa5816081775db3f815f69cfc69c5d073fc181` |
| Two rates, prior | `55753c06cc094b0305db1212606d4e743c4d8b71b6eff892041b060ab8850653` |
| Two rates, merged | `91a4cbe28e24073ad6a555b3ede2296fdd93c4a00240cd9979fa3aceea40c648` |
| Camera 5 frame record | `e92481ff25f7531c77e93ed259d67cbc74adbfff05dec3aa5c8e7629db901650` |
| Compiled script | `d71238afa53e329f7585ffa3a600a710c57839da05f6264f3d8118b1bc7b55f6` |
| Compiled inventory | `980374c0bd1a0d36bb2a2720f309b73a8b15fba2f372c9e10c9254ae3d31e355` |
| `accepted414.qa` | `17db7a65e0610d9baa68ecc7f7cb01ded0ab57aa1570a38f39f1c1a5afad1174` |
| `ready413.qa` | `1c20f969936cc7331e4425a152b25b87a7142e5a86ceca90fe00d668e27d48e3` |
| `proof324/record.json` | `55e2bf6fe33f77f87e93fa76c067b1841797cde435ab6d79512b449620fa4a9b` |
| `preview324.json` | `c8028113f812db35018e09463d20fb4eb44c48c645a5ffb4a04cfe133e0a0a52` |
| `owner414-receipts.qa` | `1efa7d693c937e62c29f653ca6863493ca4e38f85cf79f4bf008a22986649a21` |
| `owner414-new-receipts.qa` | `845d8c3698a3e04b2d077476fa2b5b6098b69dd5ae85a436f9c455e016db646c` |
| `trial414.keys` | `c94dd6e4e4d23c55d8081cd77d0fa76ea0ac1bb71556bc103bfe9d08f4e4c2b1` |
| `trial414.bundle` | `7df3f2287b24d67c7c2887f75c52aaa7e3ed8128917a65156e0c76716492a01b` |
| `trial414/out/handpart.json` | `e4b76ba05ccac5cb1f4e4c93ead37fc3186b5370a02ce80877882374afd5bb84` |
| `trial414/out/determinism.json` | `0262157319451e8bcb9718d84d4f8a4d2094c3cc8ec429ad5f9ae708d5a6f0c8` |
| `trial414/out/work/checks414-client/shot-0.png` | `1267bf714ce6bebb9e2d451e350059e13efbb91fbc210f50684ed5ba3a009e33` |
| `trial414/out/work/checks414-client/state-0.json` | `9dcca61f6459d56227899912cc2566f6e5b1fb37266117533cd8f42fc52d9173` |
| `owner414-setup/vr-307-xr-112-j5-setup.bundle` | `b051045b4ff58fb5e603473e628ba742554f28c88e33c29b8ac23c20126aa499` |
| `owner414-controls.qa` | `b2a30c6cfd9fc9e0de801fee38400878a41fc6c87703473e9fc4dbceb7a90e7e` |
| `owner414-controls/vr-307-xrfix.json` | `9c1c87f04175859cd1dc9727e53b018ca979e197db750014d35f93169e44b3b3` |
| `owner414-night/night-r526.bundle` | `706c09f662eb4b94b1c9b609b659bbc3d752326ab99d48f3c9d7745480786913` |
| `owner414-xr/vr-309-xr-112-j11-words.bundle` | `596997b299c811407436072a8d65dc87fb73767cd5df923e5427a1282fb7c685` |
| `owner414-words.qa` | `3003fba636a6c8f688e6a8fd325246d2f6f1223ab93661aeb52eef25e32938e5` |
| `owner414-gap/r527-trace.json` | `fca9ea8b12ac48c9ea6e07cac485e9d1aabb8550dcd03c1f0597d733676404ec` |
| `owner414-gap/r527-trace-intents.json` | `b65ba0476fe07c5c159dfca5ef6aa7894248576423c4fe3d12a9e40b41a1d6ca` |
| `owner414-fresh.qa` | `67fa86eb7bf228f9ab361032b16ec75f3912c6507a741cda6efa151ae3231124` |
| `owner414-fresh/night-r527-candidate.bundle` | `2b3a5de2768ad9081c26603109e89c85bd0cf0a3242427b4fd6e79c42d6764d1` |
| `owner414-cue.qa` | `4baca777bd05772bf716c0b8000f0803475b87d09b787098ce2504cc8322c62f` |
| `owner414-cue/r528-cues-j11.patch` | `7a4a7ba5bfb0715bb14a0b83fc1200bf26bac09125fd57a29389b5c11b3f1bc8` |
| `views414/catalog.json` | `d38eb5984ca6cccfa383226642f776d73f883871687999b602d994b1e060b571` |
| `views414.mjs` | `111a541445784e16f26414bbaa4b0d0d3f07c785277e2123a4047bb8f05aa04c` |
| `checks414-calibrate.out` | `181a3ba8c81add5a330d99ebf241173afd113ec4d8cc42d9f748681a1a12f865` |
| `checks414-distance.out` | `88d689a5232b62418d118e0d328f201cd922d773eff5cac0c21b6689d1b6915b` |
| `checks414-steady.out` | `20671dcae192a42583cca5c3f646e4dd4c422fe17965371e453bfc961d7fc39b` |
| `checks414-timing.out` | `99abb30aa72f715d6f72a5df2e7733782db45dc394ad95652bc46e1dc24818ea` |
| `checks414-tagTable.out` | `04cc6adc3ad4911ca30601f81c3814ce9bbc931d642925821d8b4116afadef3d` |
| `checks414-cueNotes.out` | `d4e7f65010b6945b0dae8159686e7f895aee59649a92533a73bff80f16e5fbe0` |
| `checks414-confirm.out` | `26cf43cc7d852bead23bea4d2d26c1ceffc1af127f5e421774141ebfec9836a3` |
| `checks414-fullRows.out` | `6ac49efbeacc847cd5dd3ba12e111f018a31444588139273bded3cd10fa36901` |
| `checks414-packCheck.out` | `d96fc385e2c91a050c3ad0ff7425e7c38b09ae3031acc1a5826f3bd391de0c0d` |
| hold · inputs | `169242ca4812ca41fa26f13315eb59626ce69da53a798217c4af93da201da7b7` |
| hold · browser program | `17de84fb2f9c308c934cf5c540d7cae09e5ed50e62ed41034b78f820106eb34f` |
| hold · visit | `136ea5b4439e848d008f19f495a95e2480f6e1b3c30af223cdf2d2b589770dca` |
| hold · observations | `63d2efadd206a5fa76cc756bbf2b0011bbdcc788153887631ebffe15d1c7726d` |
| hold · inventory | `27d14c112c608cbb7fe651422690293933224890222d9c8797eadd043feae379` |
| hold · receipt | `905ed210bdb460a98ccd06d229eda6d59f8195fb6bcaf667dba257744a6a3ccc` |
| hold · all stereo | `10b0750307b2741ea9b9cf6211134d1cdb2f554f0576c66fabbcf146a9942f8d` |
| hold · decoded sample | `4428af7dfab1952c51a9d26456eb6080ac803833b9bdef2d6ef3654ab06fc6fa` |
| hold · prompts | `048014c08dc6cbb9a14f445244e7997148a063c90174ba48a6a742cd5216e8dd` |
| hold · visible state | `61720423d86b441e117ed21c4e95954c6d1a92f1479700008274271aed709439` |
| hold · night events | `c10a7ec2ff1b33c71da99da65972091090c60718b869867cb07a73d873f6e882` |
| hold · browser decisions | `2f3de90ab1e7796b4f7b2e7d9787f3961b00f5c1aa49554cfbd5d7d68377ae50` |
| hold · button depth | `6f5d5b678177b54a745d2b8981448dab15c1102ef30b6373b00b30c17ae5b934` |
| hold · lamp | `1e3182e3e526b03cd67222f7fa4117d112defdb8fa96f57073b8c3a5d7484cd2` |
| lift · inputs | `8d1388bc3cc8f9bd0ac7b6a8c6245e2b3fc77c91a09e35b363a7d1da07cec830` |
| lift · browser program | `0a82c47076d91c7492f0a14a4d6cc2c4316a8b07a5a4a2bc23aa83322198953d` |
| lift · visit | `be8bf8e819bac8fa4da5232cca47eb1866957dafe0204956fafa34c0cc445646` |
| lift · observations | `9478d8a17a6a9945ab9c92a34cb0757a98a9703248c49212dcc174c691ed510c` |
| lift · inventory | `4194fab67f92e50772c10ce8651e094aca81c563280e2cea20ad762be7549613` |
| lift · receipt | `3495029d35d0c2d8eee9830be863700840bc2f69845301911c240c959fddee3f` |
| lift · all stereo | `523ccdfb04b81f361413b3d2a6135ac1e806feb2769db7b7c25d19945dfc2cb2` |
| lift · decoded sample | `f3e3ac0a47d95a0611915ebbbcd32f48b21f0ad73bc26c381ee8431cdba913c0` |
| lift · prompts | `79f9b186077ecf9a1011cf38a075af38e4541a2f93d8e7240e3757bf69e372e7` |
| lift · visible state | `a6cade98b4a2860efcb8570dbe5b004483babe43716a6b2fc89579e05e6fb5fe` |
| lift · night events | `88320544865cfc672c1fae8e3b5aea968859f9f71a3bd5d3cb138de0b4af7927` |
| lift · browser decisions | `d7092e7ff2d575a4835be61311a5375611d063b2408ce7c7d996ad85a350fff6` |
| lift · button depth | `e6e3d9d9cb39590eb619669be309c8c8d7df02e7dda83b6c46cb495c8e39a3dc` |
| lift · lamp | `c5c460b8bba54f4a3f2619d35be347cb0d2f804a1c6d2f5b257536994ee4015a` |
| new-hold · visit | `6831ea32a9d7271509f71ff1c9a37a676b5be88d17ae409d256df893fcf41fe6` |
| new-hold · observations | `991c9fe5388e9d523a2b521c54fde20c7cf555852838da0c459a25483e82b18d` |
| new-hold · inventory | `9c96c243a5bfad345e4d5ff832a2bdd73ca427cd931997eeabd0635c12c59aa7` |
| new-hold · receipt | `5c66efe3faaa744e5c9ad5cb4358f315eb2c036e51d0a89cba29fde8ddc1e0e6` |
| new-hold · all stereo | `0608e51b9ca67e231b9c7a4116b8fcd549d90b2ca2a56aca2923a4b64d7d3496` |
| new-hold · decoded sample | `a60c43db2e0809736438b192485a46900a4dc34d7771cb9f9985251bb4e378f3` |
| new-hold · prompts | `104966c72d369f1c0f5b8d9c3cd3669eb2f4a9d2773b5c7961f1233f822512ad` |
| new-hold · visible state | `4413ae25a45b72b8c1d99e220d6652273b86eddacbf740048519a9ea7ec88b1a` |
| new-hold · night events | `c10a7ec2ff1b33c71da99da65972091090c60718b869867cb07a73d873f6e882` |
| new-hold · browser decisions | `2f3de90ab1e7796b4f7b2e7d9787f3961b00f5c1aa49554cfbd5d7d68377ae50` |
| new-hold · button depth | `6f5d5b678177b54a745d2b8981448dab15c1102ef30b6373b00b30c17ae5b934` |
| new-hold · lamp | `1e3182e3e526b03cd67222f7fa4117d112defdb8fa96f57073b8c3a5d7484cd2` |
| new-lift · visit | `a0396dc3f34ff75bebf758ea536d837a3ea624596540cbfd7f8683e805e72c08` |
| new-lift · observations | `b5670ae5109b6ded818fb858f07388457de919c15833ec7e6a8dc029f4701ebc` |
| new-lift · inventory | `c69f89523c2044cce3b38e26b6fcc602ccda76bab7544731318b6a99b764bb20` |
| new-lift · receipt | `4694d4fe5dd413195080fde9f4a66f836999ee6f9ef84fe98f03e17de1f8f5fb` |
| new-lift · all stereo | `806efc569e143998c13a6dd2257b5bd3bb5506c11b7eefd66b3cc561d022c98f` |
| new-lift · decoded sample | `721b5e57b4b6141ec965b513b5ec4cbc0cf4bd05644521b3362a982ef0f5342e` |
| new-lift · prompts | `100b816077674ea43cae28362693bf5277fd5a0ed8d75e4afb26cb0ac4dfbb94` |
| new-lift · visible state | `ee3f044effb2c57e0009e5a924804a1f65b53806cee2639ee56d60f475290d9a` |
| new-lift · night events | `88320544865cfc672c1fae8e3b5aea968859f9f71a3bd5d3cb138de0b4af7927` |
| new-lift · browser decisions | `d7092e7ff2d575a4835be61311a5375611d063b2408ce7c7d996ad85a350fff6` |
| new-lift · button depth | `e6e3d9d9cb39590eb619669be309c8c8d7df02e7dda83b6c46cb495c8e39a3dc` |
| new-lift · lamp | `c5c460b8bba54f4a3f2619d35be347cb0d2f804a1c6d2f5b257536994ee4015a` |
