# Lead 1009 · R495 · Running for the van or turning back

MEASURED, Dec 20, 2026, 5:23:26 PM MT: **Keep the outside hiding instruction at 35°.** The 12° trial kept it in both eyes on the sprint but put words across the Listener’s head when the guard looked back. The instruction still clipped during the sidestep and jumped more often. This is a rejected trial, not a game update.

STATED: keep stick movement and let a player looking at a creature see it. The [R494 opening](lead-1008-van-view.md) stays in place. Nothing new steers the head, suppresses the guard's movement, weakens the Listener or changes darkness level 3. The moving figure is a stand-in, not an approved finished creature.

## The instruction before hiding

MEASURED: [928 · the left grip](../../deliver/Horror%20VR%20Game%20-%20928%20-%20Looking%20down%20at%20the%20van%20grip%20in%20the%20game%20and%20the%20trial%20in%20emulated%20VR%20-%201280x2100.jpg) shows the same step in each build and the left squeeze in the trial. [929 · the sidestep](../../deliver/Horror%20VR%20Game%20-%20929%20-%20Hiding%20instruction%20at%20the%20edge%20of%20the%20right%20eye%20and%20after%20a%20sidestep%20in%20emulated%20VR%20-%201280x2100.jpg) shows the right eye losing the edge of the instruction during a sidestep. [930 · the Listener closing in](../../deliver/Horror%20VR%20Game%20-%20930%20-%20Words%20crossing%20the%20approaching%20Listener%20stand-in%20in%20the%20emulated%20VR%20trial%20-%201280x2100.jpg) shows the words crossing the Listener’s head at 58.75 s. Each row contains the two normal 320 × 320 eye images, enlarged twice without exposure changes or cropping. Labels are outside the view. Times come from the rules clock for each route separately; two different pictures can have the same time.

| Route | Threshold | Poses | Clipped | Board crosses an edge (steps) | Bright at left in both eyes | Repositions (steps) | Jump (px) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sprint | 35° | 20 | 5 | 3429, 3432, 3435, 3447, 3450 | 3432, 3435, 3450 | 3438, 3453 | 154.12–162.66 |
| Sprint | 12° | 20 | 0 | none | none | 3429, 3435, 3441, 3447, 3453, 3459 | 44.71–58.64 |
| Side | 35° | 23 | 12 | 3414, 3415, 3416, 3417, 3418, 3419, 3420, 3421, 3422, 3423, 3424, 3425 | 3416, 3417, 3418, 3419, 3420, 3421, 3422, 3423, 3424, 3425 | 3426 | 203.92–207.45 |
| Side | 12° | 23 | 2 | 3414, 3415 | none | 3416, 3421, 3426 | 38.92–92.44 |

The sprint has 21 recorded approach poses, one before the instruction and 20 with it. There are 15 saved poses from steps 3423–3462, not 40. The 15 photographs of the approach cover a slightly different interval: the first was step 3421, the last was 3460. Both builds held the head still between input packets. The [edge test](../../tools/lib/van-entry-field.mjs) checks geometry and bright pixels separately. A rectangle crossing the edge need not have lost letters. A bright pixel at the edge does not establish readability. The old line reached the left edge of the left eye at 3432, 3435 and 3450 and of the right at those three plus 3447. The trial had none of those edge hits in the 15 pictures.

MEASURED: both sprint records first showed the hand in reach at 3456. The guard squeezed the left grip at 3460, started entering at 57.75 s, was hidden at 59 s, started leaving at 75.25 s and was free at 76 s. The fade cleared by 76.25 s. All 88 sampled inside boards fit in both eyes. The 93 hand samples in cover, low lean, fade, search and exit agreed. The [previous two-eye contrast test](lead-1008-van-view.md#what-changed-in-the-picture) still passed at 19 of 40 search samples. This did not test whether a person would recognise the creature.

## The sidestep

MEASURED: each player runs sideways 0.333 m, stops for one body step, then turns right by 2.5° per step to 40°, looking 48° down. The following walk covers 1.033 m. Neither run presses the grip. This pair uses its own input track, not interpolated poses from the sprint. The two routes share their first 219 input packets. Do not attribute the difference between surviving and being caught to where the words sit.

The board crossed at least one edge at 12 of 23 photographed poses in the game and 2 of 23 in the trial. After step 3415 the board first fit again at 3426 in the game and 3416 in the trial. Old left-edge hits: left eye 3416, 3417, 3418, 3419, 3420, 3421, 3422, 3423, 3424, 3425; right eye 3415, 3416, 3417, 3418, 3419, 3420, 3421, 3422, 3423, 3424, 3425. Trial: left eye none; right eye 3415. Later out-of-bounds steps in the trial: none. The gauntlet, light switch, bottle pickup and throw captions and placements matched on both routes. These are the other prompts visited, not every prompt in the museum.

The [projection](../../tools/lib/van-entry-field.mjs) measures each change of board centre at one fixed new head pose. It does not count image drift from turning as the jump. In the 23-pose turn the smallest distances from an in-frame hand point to a bright sample were 0.2 / 0.2 px (game / trial) and for the grip point 79.85 / 79.83 px. The sprint's smallest grip gaps in the trial were 94.77 and 94.95 px, but the hand point came within one pixel in both builds at 3421. A single tracked point cannot certify the entire glove outline.

## How the instruction affected the view of the Listener

MEASURED: the sprint pair matched 344 packets, 306 rules updates and 82 stereo checkpoints per game. Ten checkpoints changed colour. Across 16,793,600 eye locations no signed Listener contribution changed, but no changed instruction coincided with a nonzero Listener contribution there. That is not proof of unobstructed sight.

MEASURED: each sidestep recording consumed 280 input packets through the interruption, followed by 14 samples. Each visit recorded 238 rules updates, 38 free-play triplets, ten catch triplets and five single black or title frames. The two recordings matched outside the measured text change. In the 15 later free-play views, both eyes registered the Listener in 12 of 15 and 12 of 15 (game and trial). Both eyes passed the contrast test in 11 of 15 and 10 of 15, respectively.

At 58.25 s (step 3507), qualifying squares fell from 12 to 11 in the left eye and from 16 to 15 in the right. Only the left eye dropped below the threshold. Half a second later (step 3535, picture 930), the words crossed the head. The Listener’s contribution weakened at 90 pixels within its projected head in the left eye and 87 in the right. Both eyes still passed at that later instant. The two measurements describe different moments, neither a complete disappearance.

MEASURED: 23 photographed positions changed in the side pair. Steps with changed text and a nonzero Listener contribution in at least one eye: 3501, 3507, 3513, 3516, 3520, 3525, 3530, 3535, 3540, 3545, 3550, 3555. The [signed channel check](../../tools/lib/van-side-pair.mjs) compared each complete eye, as well as the projected head, before and after omitting the moving figure. It checked 9,830,400 side-pair eye locations and found 6,094 changed Listener contributions. At 10 of the 12 shared poses some pixels lost part or all of that contribution: step-3507, step-3513, step-3516, step-3520, step-3525, step-3530, step-3535, step-3540, step-3545, step-3550. The normal image returned byte for byte after every omission. Across the two routes there were 26,624,000 paired eye locations, not that many independent views. UNKNOWN: uninterrupted recognition, comfort, motion between captures or behaviour in a physical headset. QA 16 remains open.

## When the guard stops

MEASURED: on the separate sidestep route, the Listener last selected the guard's walking sound at 57.75 s. Six updates later, at 59.25 s, the creature caught the stationary guard outside the van in both versions. The direct separation was 0.6234 m and the path distance 0.8590 m. The [ordinary contact test](../../src/sim/night.js#L735) used the hunting state, fresh memory and both distances. The guard was neither hidden nor in the middle of entering. The first saved catch was step 4, not the instant of contact. The view was black at 85 and back at the title at 180. The report said “Night 1: The Listener caught you at 12:29 AM, with 0 of 3 faults fixed.”

MEASURED: the [footstep dispatcher](../../src/audio/table.js) with a log in place of audio received 68 step batches and requested 61 dry strikes. The walking update at 57.25 s requested none. The last nominal strike was at 57.879630 s, 1.370370 s before contact. Both this interval and the 1.50 s from the last selected sound fit the 2.50 s rule here. This is not an audio recording or a resolution of the [R446 mixed-pace failure](lead-925-listener-memory.md). Actual output timing and audibility are UNKNOWN. No sound was generated or bought.

## The warning before the chase

MEASURED: all four recordings contain one identical transition. At 55.25 s the Listener went from patrol to chasing the sound of the N3 break. At 55.50 s the guard's running noise became its target. The warning music request was already present at 15.41 m and was still present at 14.37 m, inside its 16 m radius. The heartbeat changed to hunted and the breath to fast. Neither a hunt event nor a hunt-start cue nor a sting appeared on the switch. The three-update signature is 5b2e0e2084f82d9a83ed920e4296d6d9ba8979677ea0ce5c71726f9d4d97968d. These share one input history, not four independent examples. Do not report silence.

The [new hunt path](../../src/sim/night.js#L209) logs the hunt and sets up a sting when appropriate. The [change of target](../../src/sim/night.js#L299) marks personal pursuit and increments the chase counter without that call. The [session](../../src/game/session.js#L74) consumes the signals separately. Keep [R441](lead-921-jar-escape.md) distinct from movement cadence, warning music and the catch. Next compare this switch against a pursuit directly from patrol and a decoy the guard never interrupts. Test the cue exactly once, without resetting the pursuit, changing who hears what, sending duplicate warnings or using an audio service.

## Checks and limits

MEASURED: [reproduction and checks](../../FLOWS.md#check-the-van-instruction-while-approaching-on-foot) use Chromium 159.0.8154.6, SwiftShader and the Quest 3 emulator. Three new visits, one retained control. The [isolated 130-file build](../../tools/lib/van-entry-build.mjs) changed only the outside turn threshold from 35° to 12° in the compiled script and its reference in the HTML. Each visit checked 121 responses for 120 distinct resources. No player-facing file changed on [build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/dc876e8903dbf50eeddb1af8e7d8129b84cafacc).

MEASURED: VR 273 supplied the separate file. VR 274 corrected the previous interpretation and supplied a projection test. Replayed 14 cases and matched the owner's output byte for byte. Only the held head predicted the saved 3438 and 3453 placements. The geometry test predicted six positions instead of two during the sprint turn and a residual edge failure after sideways movement. It did not render a game. The additional simulated glances and the upright test line are not evidence of a real creature being visible. No further global text trial, repeat of R434 or new exit rule.

Three strict comparison failures remain recorded. 391checkPair exit 1 was at title packet zero: loaded gloves versus temporary blocks, left minimum and two right curls. The [bounded comparison](../../tools/lib/van-entry-pair.mjs) binds the complete originals and both first drawings, checks every other value there, the next title packet, then gameplay starting at packet 2. The first picture of the full visit was at packet 165. That exception does not apply to the sidestep. 391noiseRead exit 1 compared the full result to a shorter public report. The replacement checks both and all shared fields. 391feetControl exit 1 expected the counter to advance on a terminal tick. The corrected reader checks the return before increment and counts actual batches. No recorded visit was rerun or patched.

The separate picture check 391seen929 exit 1 reserved space to write a second copy during a read. The corrected check kept the disk floor, reserved a further MiB, charged the size of new files only on writes and verified every existing strip and phone preview before retiring those inspection copies. The delivered pictures were unchanged.

MEASURED: the [adverse tests](../../tools/lib/van-entry-test.mjs) detected 60 deliberate alterations, with 5 positive checks. These include a one-pixel change outside the board, a missing footstep batch, an altered catch interval, a missing warning and a false sting. This is not the full gauntlet. QA 17 still calls for a person playing a full keyboard and mouse night. No freeze, public release, quality restart, paid generation or review stop.

## Reproduction record

MEASURED: the identifiers below bind the original recordings, outputs and exceptions. The working archives stay local; the tracked readers and pictures are on the build branch.

| Item | Identifier |
| --- | --- |
| Game merge | `cf997e8c91348bafd28d9d1ffd0455916304a03b` |
| Control checkout | `ed6da38aa9c5b9eb2f81d8f14c4065003a038a15` |
| Build before the comparison | `dc876e8903dbf50eeddb1af8e7d8129b84cafacc` |
| Build tree | `912ec01c8af47eb8b2cc20b66324a1dd28dd99ee` |
| VR 273 proposed file | `117f37399f404fe423212597590596f8ee39b55cb57a999ae6b027016ea26ac8` |
| VR 274 trace | `0c21c3389b46ac006043bb7ab7c325a8dbf91c1f14591beafa8ca245ee444fa5` |
| vr-273-words-test.mjs | `f47ba08cb7c6a84378f8b1deb7f7987aa1349e74c4ba87acfface4562ab2901d` |
| vr-273-words-test-result.txt | `1c77fd535371a37660f6242f81ce53dda5c717459288604fe33a5f7a04ffdc95` |
| vr-builder-274-turnaway-12-test.md | `1b7630fb9bff4a5ba1ca0974c19591c6679dfd79e470a281a2fc1633a6f46587` |
| Control package | `c24e7cb36ad2f663f4ed7a5c1e080550c0186ae602816d6e427234d4fd5e629a` |
| Trial package | `09d62d25fd84b8a40e3e562bb614ed363b1659943c20c181e8784bb323085cc4` |
| Control script | `742bb05cccb13e096aedffcb1aec263e1f18aa37d8cb6b41c6c091a4e7007f4e` |
| Trial script | `63975dfb153295bdefcfdd2613675c18876f4e0cce83a53282c3239d6897c902` |
| right-new visit | `aa525b8b758871fd9ace6833d6569ea80b05eb4b913151b3bbc1abe2f2a92c2c` |
| right-new observations | `bde0a90d6cbed2b288728076491ca5f24fd0b5b16e3840d931e9cdc560294577` |
| entry-12 visit | `c4b6555473442eb804c7ea37a0e31fc32c08a8d6e7c992804b232f3f11eac92a` |
| entry-12 observations | `7be85dfc28d803be53f1cf465f647f75ca37c8cf633ef57499e90dd9c6b28ba4` |
| side-35 visit | `cb1b96cbea67008ca239eddb4d063b5cb5db8fc7f0b6002a8ebba8e4a75c1ea1` |
| side-35 observations | `e732c70008cb56207b7f78231b0ee71d5d9eab8f01159ac649d01d68193f7216` |
| side-12 visit | `275410a0dce618b538edc51faaf68c03ea2a0b8a98d9a03a4276707abd0e9f44` |
| side-12 observations | `b9b63384da4098555b325c37fb9611394d425d1ad2f29cbf8ec57b7bf4bef32a` |
| Sprint input | `411ef0032ea0048be110b6ffe84b552c13ba881d94abfb791acc65c7c39e2b80` |
| Sprint rules | `ad37ca953840606b86a4ba54363d24fe18e3f3f56a7c68f1b966212f8f583454` |
| Sprint comparison | `0f8a291a8c56381efc75d22734cf8cbf5f34a38e544b62a4c8e86e68a01255a3` |
| Side planned input | `5b2c1988cd4ae0917ae1254175e1b65e57f107623b7d050ac25499f12bb750ad` |
| Side consumed input | `735fe90a21baf5c636f07fd011eb3e55cd3ef2326794774dbc0352358d4e153f` |
| Side rules | `af04534a90ef2cb3d2fa84bd2275eedab80f7a87170b6a43a972b12062b212e3` |
| Side comparison | `f5ee867b6cd2354780c74a16697dbf00da9e90351bc8398b6b5de15c55e21d5f` |
| Step events and nominal strikes | `32309bf3afcac8e9a260fd267307185defcd153c8e97cbab3db3f2e9b0de5fc4` |
| 391compile | `6fc31d68082cfca0809477f91459e09742f4ccf99ab7b4a46180f5558013f1f8` |
| 391oldEdges | `ed7cbb91779c062ed1c22412c5d6fda40ad590b6033b2d7782273759ce160bc3` |
| 391vr274 | `d833d1692c02bbcf5776c13306e69931126a45c6c4d926e33c12debc5f7d06ad` |
| 391entryBound | `21e4bef2e160d8dac8246326887297e544e057feea1de34eb31ed92f50f6705b` |
| 391approachEyes | `f39b7ce6ebe6f8fd79a8c4d1a13cffeeedd24f90fbdaea8e02ec293ac99e6e3d` |
| 391entryControls | `84ac02aa3334d7b6560c15c6587cbcd6594b69cf3d1333b3c75f3338fe075edb` |
| 391sideOld | `666b1e619ec8e05b9d906d1cf61dffcfa230797d7ea36a4737c502c54192a3a2` |
| 391sideNew | `8ca32856f6bb889e92447e4ff89306d35a6dd51c2989181105175f1b43113f81` |
| 391joined | `5a1ca3463198ff9a4808cca8b1b83865370976d192eae7cfbc81e0c541d1e46d` |
| 391feetRead | `a786881488359cb84d00b97e8d571ff1ac34c3237b68afbd6b92e0fbdda03ed0` |
| 391controls | `4e49aaf0f6dfb96d10f3e8e48d0198e13f0b992401cd6f8169a7498910c1d180` |
| 391verdict | `16e865e5b18e262fd892828996a746e1e514dfb4b99828169c1f1d7e73bb620b` |
| 391rebuild | `a1462b79637ae951a69faa1a640d61fc59715a23ec0e58de8b4f68535711d007` |
| 391sent | `7fca33ad25c2312d8eaf5afb127621f9b57b794a6647cf567ba6e31bd65ad62a` |
| 391previewProof | `2b2396257e8243e24086a0411b115ae379e8a55daa3cf668f7ca2252bd8fc032` |
| 391checkPair exit 1 | `2719ce6fc85ad5c396859c3757ff25f818b1cee5b0bad1cd54b9d66abc8ca236` |
| 391noiseRead exit 1 | `c694094803c56daf55eb3f784a3b4b7cd717d1b4629785050fab3acd4371bec7` |
| 391feetControl exit 1 | `939ac09fc60261b25bc04a181be6398783726781a7b657e9c85be4613959d0b5` |
| 391seen929 exit 1 | `bd7a3700da801096dbf3270ed42040064181b3df84e313661aeb874cd1f6b9bc` |
| Prior evidence | `4b33278e2ac99bdb491c42df62347a909b1d4af046a2d6106efef454dcf12562` |
| Prior game verification | `217a2bae3c65974a78d2e05feb9be791319505890616a62c3bdd2cf9d29e38e1` |
| Picture summary | `3a89e4ee2ed87ca707a7cd1f37c5e9936e7683e253b1da799f8f96d0daf08cc7` |
| Preview record | `62470b6aaeb79f1fbbe7b6f407774c2caecda9331672fd35069330b140c4a0a8` |
| Verification list | `515b2a94c04d535a1870143e6cd222e6b773da8ac4ae75b861b76785d81b5451` |
