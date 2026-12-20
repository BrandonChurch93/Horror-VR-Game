# Lead 1001 · Dec 20, 2026 · When the glove opens

MEASURED: the old check reported that the paint tins had landed while they were still 14.4 cm above the Workshop floor. It saw the same horizontal position twice. The tins fell straight down for another three body steps. Waiting for actual contact also kept a jar that hit a wall from being counted as landed while it was still 1.09 m up.

This completes [R491](../REQUESTS.md#L996), not [QA 18](../09-QA-GAUNTLET.md#L33). The [initial failure](lead-922-statue-light.md#the-first-vr-route-ended-with-one-failed-throw) and [previous throw comparison](lead-1000-dock.md) are preserved. Neither the game nor the [original test](../../tools/xrtest.mjs#L980) changed. [Run this check](../../FLOWS.md#when-does-a-dropped-object-reach-the-floor).

## What the pictures show

| Picture | What to look for | Body steps |
| --- | --- | --- |
| [905 · Workshop](../../deliver/Horror%20VR%20Game%20-%20905%20-%20Paint%20tins%20held%20and%20dropped%20in%20the%20Workshop%20in%20both%20emulated%20eyes%20-%201280x2100.jpg) | Approach the tins. Compare a closed grip with release at the old stopping point, 14.4 cm up. | 960, 1072 (held), 1072 |
| [906 · Cleaning cart](../../deliver/Horror%20VR%20Game%20-%20906%20-%20Spray%20bottles%20held%20and%20released%20at%20the%20cleaning%20cart%20in%20emulated%20VR%20-%201280x2100.jpg) | Approach the cart. Compare the closed glove and the open glove with the pickup instruction back. | 897, 1018 (held), 1018 |
| [907 · Ground details](../../deliver/Horror%20VR%20Game%20-%20907%20-%20Last%20airborne%20step%20and%20first%20floor%20contact%20for%20both%20drops%20in%20emulated%20VR%20-%201280x2080.jpg) | Last airborne and first floor steps for the tins, then the bottles, without the upper line of text. | 1074, 1075, 1017, 1018 |

STATED, visual inspection: a tray stands in for the stack of tins and a box for spray bottles. Neither conveys the named object, especially against the dark glove. The throw instruction crosses the box in the held view. Rings show in the flashlight beam. Even enlarged, the final two positions of each drop are hard to tell apart at phone size. Keep the model, text, lighting and readability issues open. The earlier jar comparison is in [901–904](lead-1000-dock.md#what-the-pictures-show).

## Three pairs of inputs

MEASURED in the compiled game, emulated Meta Quest 3, seed 1, right flashlight. The two existing N3 visits and four new visits start separately at the title. No automatic player or direct placement. The guard ran, walked and sneaked by stick through the museum. N3 went by the Sculpture court and Armour hall to the Loading dock. N7 went by the Lobby and Great Hall to the Workshop. N12 ended at the cleaning cart in the Service corridor. All three approaches refused the first distant squeeze and took the intended item with the second.

| Input | Route (m) | Game samples | Rules reads | Stereo pairs | Grip | First free | Floor | Event after |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| swing | 52.5 | 171 | 79 | 10 | 1071 | 1110 | 1150 | 1155 |
| hold | 52.5 | 171 | 79 | 6 | 1071 | Held | None | None |
| tins | 51.5 | 157 | 75 | 10 | 1021 | 1050 | 1075 | 1080 |
| tins-held | 51.5 | 157 | 75 | 5 | 1021 | Held | None | None |
| cart | 48.75 | 130 | 71 | 9 | 958 | 990 | 1018 | 1020 |
| cart-held | 48.75 | 130 | 71 | 5 | 958 | Held | None | None |

The two visits in each pair match through the approach and pickup. The grip then opens in only one of them. From that point the head, controller positions, view direction, light and timing still match. The held items stayed in the left hand throughout. None broke, fell, or made a landing request. One body step is 1/60 s. “First free” is a body step, not necessarily a drawing. The events column gives the last completed step before the rules took the landing request.

## Floor contact

| Object | Controller y (m) | Base y (m) | Steps from controller | Steps from base | Observed steps | On floor | Confirmed | Can take again |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N3 | 1.414142 | 1.114142 | 45 | 41 | 41 | 1150 | 1151 | Broken |
| N7 | 1.234142 | 0.896442 | 30 | 26 | 26 | 1075 | 1076 | 1075 |
| N12 | 1.414142 | 1.114142 | 32 | 29 | 29 | 1018 | 1019 | 1018 |

MEASURED: for each release the recorded base agreed with the object held at the end of the same motion. Adding the controller movement to the last held position and reversing the first free step independently gave the same base within a micrometre. A stationary x and z do not identify a landing. Neither does the phrase “where it landed”, which can appear before contact. After release the checker requires the same item, no grip, a positive-height flight, then height zero with flight over, and the same point again at a later body step. It rejects a slide, a second flight, a repeated timestamp and a missing reading.

- Loading dock, N3. The 5.502726 m/s swing moved the jar 3.553333 m horizontally. Projecting from the controller rather than the jar's base added four steps and 0.346667 m to the distance. This still fails the original test. From the verified base the jar broke at body step 1150. The strict miss limit remains 0.15 m and travel must exceed 0.10 m.
- Workshop, N7. The still hand released with zero speed. At step 23, body step 1072, the base was 0.144342 m up, exactly the height in the archived report. It was still 0.010817 m above the floor on step 25. On step 26 the tins landed and were offered again.
- Service corridor, N12. The hand changed position by 0.550273 m between poses 0.20 s apart. The gap exceeded the game's 0.10 s limit on swing readings. The bottles dropped with zero speed. They were 0.007792 m up on step 28. They landed on step 29 and became available again. The old N12 reading really was on the floor.

Both drops finished directly below the hand. Miss was measured from the hand, not from a path predicted with the recorded speed. The limit remains strictly less than 0.05 m. All three limits reject equality. A separate [wall throw](../../tools/lib/floor-test.mjs) stopped moving sideways on body step 1080 at 1.087250 m, reached the floor on 1100 and was confirmed stationary at 1141. The check rejected the shortened trace ending at the wall.

Each landing produced one noise, one thrown event and one landing request at the next rules update. Radii for N3, N7 and N12 were 25, 12 and 25 m. The requests for `land.N3`, `land.N7` and `land.N12` went to a recorder at 19.25, 18 and 17 seconds in their respective runs. There was no audio playback judgment, no paid call and no test here of whether the Listener can be distracted.

## What changed in each eye

| Object | Body steps | All changes L / R | Upper L / R | Lower L / R | Held L / R |
| --- | --- | --- | --- | --- | --- |
| N3 | 1149 → 1150 | 42 / 68 | Not split | Not split | 0 / 0 |
| N7 | 1074 → 1075 | 601 / 576 | 0 / 0 | 601 / 576 | 0 / 0 |
| N12 | 1017 → 1018 | 2970 / 2953 | 2405 / 2406 | 565 / 547 | 0 / 0 |

MEASURED: 45 stereo pairs, 320 × 320 per eye. For the two drops, the upper band ends at row 105 and the lower band begins at 106. On N12 the returning text accounts for changes near the top. Counting only the lower rows still finds a change in both eyes. No prompt pixels are needed to establish movement near the floor. The count includes shadows and is not an object mask. On N7 the prompt state changed at contact but the upper pixels did not. The held views stayed identical between the same steps. Each first floor view matched the later view at step 45 byte for byte.

The whole views in 905 and 906 use 2× enlargement. The 4× details in 907 use a fixed crop for the two eyes and both times for each object. The captions sit outside the views. There was no change of exposure. Checked the full pictures in contiguous strips and at phone size, then compared decoded pixels with the shared copies.

## Reproduction record

MEASURED: the three [archived reports](lead-923-turn-visibility.md) from the earlier game still give 72/73, 8/8 and 4/4, with the N3 throw the only failure. There were 84 passes in 85 observations. Counting the repeated page-error check once gives 83 of 84 distinct checks passed. Twelve other observations were only for reaching the next part. No result was pending or unjudged. The old and current test files differ in the [breaker prompt check](lead-993-lever.md). The list of checks and the throw section at lines 968–1042 are byte-identical. These are historical results, not scores for the current build.

MEASURED: Chromium 159.0.8154.6, IWER 2.9.2, SwiftShader. Every visit checked 121 responses from 120 distinct paths. Only the sight grid was requested twice. The comparison retained the same renderer as the earlier visits. It is not a hardware speed measurement.

The recording comparison and an isolated replay from controller inputs gave the same six output lines. The isolated tree contained 131 files and the installed dependencies, not the built page or any visit, image or result logs. The test rejected 123 altered or incomplete cases and verified restoration of the inputs. The four earlier jar controls and their 52 adverse cases ran again with the same result. The earlier archived report was also read and compared directly. Identifiers below are Git objects or SHA-256 digests.

| Item | Identifier |
| --- | --- |
| Records 323 | `762da4b185b9a58d4bbee08eef6864904c7d1413` |
| Records 322 | `ffa8d850ad3ccb6e7273734164e9be1eb6e53c82` |
| Records 321 | `64bb8f6b5263bd310ad76c28998facef2334add9` |
| Records 320 | `1cc523589f0f26e70792bb57e8060d2d8ef82e20` |
| Records 319 | `ec8dff16e4fc0094209364ed5521aa593a094967` |
| Records 318 | `3e3c66dc7aecf0d55440ddd268e8bb8ddac037de` |
| Records 317 | `fbc3a287d4423286fb434e0cd9110bfb3509a847` |
| Records 316 | `fc348bdf2d72436e817d762e74e4fb6350e0ff75` |
| Build merge | `ad3f48e72ad5cb1ec665ef1a40d557d21235b341` |
| Game commit | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Game tree | `a93ee2cbf9bde540cfe57e1861fb7ec9e7b8bfef` |
| Game file manifest | `f6c29c648841cb99c1305c72304ae98eed2953b2910f13752e635297732c3ade` |
| Served game script | `5171d361f32d2ce0bba680981a7db603b3f80995f582eaea6c5c602572f055c3` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Installed game checks | `531083d0de54ea4d6e27af9d368055adfa3837cfd3e7caf97f156b972f0b9870` |
| Original part 1 | `1bdbc595a51caa16da1d9c3e7d1b5d59f70b03310894dd804503c87b50b57992` |
| Original throw block | `6b7d614911923fa12add1711b0dacd3983f985774615c44e4553d3824f340ab1` |
| Original game | `8ecbec4b6e2a602e7b6b7004517f0bd011d29b61` |
| Original part 2 | `6cef4c62540a332deb2171775c32ec883ba300d8426f2a6b2bf3bfae5a795012` |
| Original part 3 | `ae5d5abee84debb9a308d1de6de2cea7bc4a8c528b5de2f3dcd9c125065b279d` |
| Original full test | `e073fc7e464de7d05518700d85ec8532967d6615015baa7b7a66403e8c480daf` |
| Common check list | `46768018432a3d0a699fe88e825416ad81fae03fe325b3b83a309d4871c70315` |
| Archived reports verification | `008abddad1ed05f65e7e8394f2e25215127143f0f57f54a5c6bdd59686e9d110` |
| Current owner test, unchanged in this step | `e3360f672d292b559436610ad9f24ae209631788e770177053cc3e0f4ac0c0ba` |
| Previous comparison | `7916062b6a748f5f76c6ea2e296f67009436abf869fce50e22969a6f224f5d2d` |
| swing recording | `a4125f0dfb775f75c7b72788e89a7ef724f87c355eeeb4a32ab176fa639ccd90` |
| swing observations | `41c591a28ccd64eb1478db75f6e16fb114ac5cb8e1e5539ea1e43233a59a1cb4` |
| swing per-eye readings | `c770376c1621013ef5fc826e6e6a721d9a411cf7b603a5ee669a179ba102ef64` |
| swing controller readings | `7a71a72b598bd815d85002f289e0ee93a4b42841be063618add92cce5f1e55ec` |
| swing rules observations | `a04bde1b88ef62e274a8ef13c0ee0e951c6319e7b6f829c4381ceb8521b457ab` |
| hold recording | `7e619e61febceda1ede6c2d4e525ca440e718da7aab94ad77744e61c468c881c` |
| hold observations | `dd0cb9532a04a771969dfe04caec83f0ff15ec78a0224a2260a5176921d9184e` |
| hold per-eye readings | `a5fbcd1d4f4261568aee6c0b466dc8ed4ad87f27aad34ab64e79c506c9336b94` |
| hold controller readings | `58a4c9489a5ab699e238ca60d0fada17c50d096812d9661661e6eb1cabf19888` |
| hold rules observations | `3693ff6a0fdcc9b1d67460534f6efd6c7c4eaebfb15d348c0dcadc67a56b2725` |
| tins recording | `1012bac89bfc2696e856924ca6636dd0e82a2486e2555c6f852f6cf0c8b043ba` |
| tins observations | `1f6a1d7d437640c22415f0f1008ea71cf41f34b2d20da2f394062439f535520c` |
| tins per-eye readings | `39a80b6dde578e2d03f19c20a11bb6024fb893e06f1c97fd6d2373dcbeb1c104` |
| tins controller readings | `eb107a474671790eecd2f87ce66c1e1a617491942c9bf96ef07a680cd589eabe` |
| tins rules observations | `266453c66ee91641ccf043993146c61fb71c014d64a4cea67ff5e07a2430032c` |
| tins-held recording | `b283fa062f93c42edf58a15e5952341147fc521659aa4ad7f16eedd77fa78a35` |
| tins-held observations | `65816da87cef1e5f72e4b940b9630bc618220599521bbd355669b10bed780cc5` |
| tins-held per-eye readings | `9bc551499040929a8f658cb0e84c65293b7360116059f8b220438a5fcf47b357` |
| tins-held controller readings | `51b94923c5398ffd78bf4b472184579f4ebcebdf0a57b621ce72d20d03d64b3d` |
| tins-held rules observations | `10a09eacd871246497d88942d5d762e6c5ef3292586f1149356ee1721d924c9a` |
| cart recording | `752c444220313b641bb81edd74933c14ab0bbc8e83a0efd8173c16c2975ed808` |
| cart observations | `190d1066f0406dfaa49258c72bfe6bacd633acfe2b54d9a8e360ce3bdad3c30f` |
| cart per-eye readings | `bf68b58b419e1401e92b0f9965bc5e4b626f1bd64cf13198c96bdacf37c4b5b2` |
| cart controller readings | `22dcf58a9c1976ae7fca55969e79a9947d822d4e3c32e5d78e646cd12dec3d3a` |
| cart rules observations | `ff3c88f3d6b9b3a61f87ec622c0410c1b889ecf471af8182f4678e90c7537473` |
| cart-held recording | `8c670c498df0d78fbec14e5f7b0ce8ec0dad5e39ab04396941291594309385d3` |
| cart-held observations | `b8af3d1d545436fada468371c3349d3de17e8804f450b9912001d904f5bb5f02` |
| cart-held per-eye readings | `ebc639f98c6ebd89cf357d661c721ba353cd885134157dc8ac13480e7f2d0291` |
| cart-held controller readings | `5658598a4477827fbbc97886997077d7533500de6da137a2c39203c4f93a0098` |
| cart-held rules observations | `a6fd82c5d793b806015854ad9c6256b0de9666609c106c36b35f6cf4601f07ba` |
| Dock route | `eba9d3b25c10b6214e41b1d6da3e881230519c5713cdad16da3af7a0a7747dc2` |
| Dock live | `bc1463e5cb7a824d2b8e9a76725cc1ae18a5a385bccea607c5da141c0cf1fe2b` |
| Dock pixels | `4142097b4a6fd694d17fead72cd0fd01e0780caac75baefaf1de81a9d17f4bff` |
| Dock check | `9b049eb3d69be7546196dc9a1e9d27f2c67003e8fc1f3c3ce3cef93634adf9f8` |
| Dock replay | `c2bfbe481b849774b3348cd034bafac15ae3830521b8da7a528308ee2ad7ef13` |
| Dock flight | `61e574cf84314f10b48595686d9d04193338a4258705fbe800883f6e52d30d05` |
| Floor contact | `40dd0800cd6c536f4bab535412cf088c4227f0700947650436ed674a240689a6` |
| Floor check | `aaf7d934d283bc6d5096d9b34621c92d5ffa5e00299accb6aca233cf50b01c96` |
| Floor replay | `7caac1f07735c19060514b1dbdaad631ef9ad8a2369a8dfafd658b84b9ba52c9` |
| Floor test | `6d8516a432695acf85b1a6c5f8fbea3766dc826b7257d352118c53cede30d74b` |
| Floor stills | `9d456f221c7bff94dc72280f4ca4950f26ff2fb43c7ed69a3d34bfe14ee728d3` |
| Drop inputs | `f17c500b638058482b4a6d757f20eceaab36bd7ba3772321283d534104d52fde` |
| Jar inputs | `633b8a2d492350763a3664105e9329cab13d73d0f1fc846ffb1e51b4eb289f11` |
| Grip calibration | `ba0fdd3029c04fee9867d918bdcb4cf646ab059944d78c16dbe738192ab79dfc` |
| Input codec | `a3dd319dbde9f4cad6be888576f5663f900a4b4accacf7bcef492f8ba70aaf8e` |
| Comparison log | `d0d50b721c4756dbc11579b4efe2157e9ead27827a1f33373e19defac4c7d232` |
| Isolated log | `67819c4d5f4f9254d36c4a698bc0d6f0a7919990bf75ad09219f465282ea2c18` |
| Six matching rows | `7649a66bd82cdc6d94042bce2b134732f21c948d57b028e91c400f069e34fd2b` |
| Visit report | `6a04f97becd7b82af2f8ff84a6d3bb6291eaaec6b4a50cb6f173b821c1a44818` |
| Previous adverse cases | `aa1d2db82224f0b694ae5c7ca299c4ccfa5b2580577bfe5340daf45ea5b9a424` |
| New adverse cases | `1b7e00f490aaee97e33a7d7fcc17868b37fd8ad4b2f2796f4953499120a3de57` |
| Adverse tests and wall | `6683aa947429b11df0b278e18f3919a169895273267600c6fab3311f56aed16c` |
| Picture record | `c1ead5e98a0650a4eb2f98a6742c8b9e3f6fbed9a995e63aa54ab63e2c3252ef` |
| Post-share check | `0a8152d19c4a23aa965f3647fb69c935710958e9e72325158a50656bcc61930b` |
| Final local checks | `548a8921270f207d8f11059a1aae6b1970938a043a1f0c293df339c198ae255e` |

## Next check

[R492](../REQUESTS.md#L997) goes to the existing VR owner, in a separate checkout with [records 323](https://github.com/BrandonChurch93/Horror-VR-Game/commit/762da4b185b9a58d4bbee08eef6864904c7d1413) as parent. One proposed commit touching only `tools/xrtest.mjs`. Predict the swing from the independently checked release base, retaining the controller prediction alongside it. Require finite positions, correct identity, released state and stable floor observations at different times. Do not alter the original inputs, assertions outside this measurement, distances, game or controls.

The lead must check the proposed diff and run the full VR test on an isolated candidate, not mark it passed here. Use the same candidate for [all three parts](../../FLOWS.md#produce-the-three-reports) and [check the reports together](../../FLOWS.md#preserve-the-verdict-of-each-part). Never combine old passes with a new part 1. Keep the old failure and report any unrelated failure separately. Recheck the earlier replay on its pinned sources. UNKNOWN: the result of that full run, unaided keyboard-and-mouse play, physical Quest behavior and the player's ability to read the tiny landing changes.
