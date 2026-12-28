# R497 · The Listener at the cupboard door

Dec 20, 2026, 8:09:30 PM MT. Lead 1013, job 395. Rough Phase 5. Follow-up to [R496](lead-1012-cupboard.md) and [the request](../REQUESTS.md#L1030).

MEASURED in a muted Quest 3 emulator: the Listener stand-in rounded the corner and passed the contrast test in both eyes about 1.28 s before the guard reached for the cupboard. The guard ran, released the stick, then backed the rest of the way at half tilt. The same left hand pulled the same door, and the guard stayed hidden through 43.75 s. On the full sprint with the late pull, the first passing image came after the catch took control. No change to the game, lighting, hearing, animation or player controls.

STATED: the player should be able to run with the sticks, hide by hand and see an enemy in view. The slower finish gives a playable shot to consider for the film. It is not proof the cupboard saved the guard: the no-squeeze control on that approach also survived to the cutoff. Neither result is a win.

## Backing down the corridor

MEASURED: the glass broke at 32.75 s. The guard clicked the stick and ran from 33 s, as in the sprint comparison. The four browser visits had identical rules updates through 34 s. For the new approach the guard ended the sprint on movement step 2048, centred the stick for three steps and backed up at half tilt for 112 steps. The guard stopped at the same spot, (10.4, 11.5), at 2163. No warping, aiming through a wall, moving the creature or giving the guard extra time.

- The last running step heard by the Listener was at 34.25 s rather than 34.75. Eight quieter footstep events followed. None replaced that last sound. The Listener switched from hunting to searching at 36.75 s rather than 37.25 s. Its nearest sampled rules distance while the guard waited outside was 1.658 m at 36.75 s. That is not a mesh clearance.
- The guard began reaching at 2256, squeezed at 2268 and finished the 200 mm pull at 2280. Across the 25 hand samples the controller inputs matched the sprint pull exactly. The largest difference in a recorded hand coordinate was 9.947598300641403e-14 m. The door closed at 39.25 s. Its sound had a 2.61 m path from the Listener's previous navigation point, beyond the 2.50 m hearing range. This is a path test, not the straight-line distance after it moved.
- In a separate simulation with just the left squeeze removed, there was no entry, no catch and no change to the earlier rules updates. That control does not count as another headset recording.

## What the guard could see

MEASURED: [940 · the approach](../../deliver/Horror%20VR%20Game%20-%20940%20-%20Listener%20stand-in%20rounding%20the%20corner%20before%20the%20cupboard%20pull%20in%20emulated%20VR%20-%201280x2100.jpg), [941 · the left grip](../../deliver/Horror%20VR%20Game%20-%20941%20-%20Hiding%20prompt%20over%20the%20Listener%20stand-in%2C%20left-hand%20pull%20and%20view%20from%20cover%20in%20emulated%20VR%20-%201280x2100.jpg) and [942 · three openings](../../deliver/Horror%20VR%20Game%20-%20942%20-%20Two%20escapes%20and%20a%20catch%20at%20the%20first%20clear%20view%20from%20the%20cupboard%20in%20emulated%20VR%20-%201280x2100.jpg). All nine views are ungraded game pictures from both eyes, 320 × 320 per eye, enlarged twice. No comparison image with the creature removed is in the sheets. In the third sheet each row is the first completely open view after the same length fade. The time of closing differs.

The first unobstructed rays to the stand-in on the quieter approach came at 2173 in the left eye and 2174 in the right. The rendered images first changed in both eyes at 2173. In the right eye that was one step before the first clear ray through a pixel centre. The geometry and the image comparison measure different things. A changed pixel anywhere in the image does not identify a body part.

Both images changed over the projected head at 2174. The first sample that also met the contrast threshold in both eyes was **step 2179**. It came 77 steps before the start of the reach, 89 before the squeeze and 101 before the completed pull. The guard was still free. These are intervals at 60 movement steps per second, not a measurement of reaction time or continuous visibility.

Among the photos before the reach, 32 met both conditions in both eyes, 27 while hunting. We have every step from 2160 through 2206. Passing steps in that span: 2179–2206 (28 pictures). Later samples are farther apart. Inside, only one sampled view met both conditions, at step 2640. The test compares the moving frame with the same view without the Listener, requires a difference over the projected head and the existing [contrast test](../../tools/lib/xr-booth-meter.mjs) in each eye, then verifies the restored picture pixel for pixel. Contrast requires at least 12 four-by-four squares with a brightness change over 12 and a mean change of 16 or more across those squares. It cannot establish human recognition.

### Where the instructions cross the ears

MEASURED: in the first row of picture 941, at step 2255, the words for the cleaner's cupboard run across the stand-in's ears in both eyes. The [prompt check](../../tools/lib/doorway-escape.mjs) takes 47 stereo samples with the head, prompt and board held still before the reach. With the Listener omitted, 109 pixels in the left eye and 110 in the right stayed bright inside the projected board across all those samples. Restoring the Listener changed at least one of those positions in both eyes in 28 samples. At 2255 it changed 42 on the left and 39 on the right. At the first contrast pass, 2179, and the lower view at 2221, neither eye had a change at those positions.

This checks shared screen space. It does not identify individual letters or measure how much of the Listener the words obscure. UNKNOWN: how readily a player could read the prompt or recognise the threat in a headset. Keep QA 16 open. For a future prompt trial, preserve the approach and compare the unmodified views, including the side of the doorway, before accepting a move.

On the three sprint approaches, every single step from arrival to the last outside view was checked against 11,240 opaque triangles from the dock, corridor and Storage. Across 165 steps, all 117,378 ray hits on the projected stand-in were blocked. No clear ray in either eye. That is a result about these outside views, not the entire sprint. The same guard position can give a different view if the Listener has had time to come around the corner.

| Run | From | Through | Steps tested | Left hits | Right hits | Clear in both |
| --- | --- | --- | --- | --- | --- | --- |
| early | 2076 | 2130 | 55 | 16260 | 16361 | 0 |
| late | 2076 | 2145 | 70 | 29970 | 30242 | 0 |
| control | 2076 | 2115 | 40 | 12243 | 12302 | 0 |

## The turn and the warning

MEASURED: the fast runs share their first 129 recorded inputs apart from picture counts, their first 129 stereo eye readings, 140 rules updates and 25 hand samples at the pull. The control finished its pull 15 movement steps before the earlier escape. The failed pull finished only one step after that escape. It missed the rules update, so entry began 15 steps later. The night updates once per 15 movement steps. The table separates the body step of the first nonblack display from the rules time when the door closed.

| Run | Pull | Entry starts | First view | Closure time | Path to door | Result |
| --- | --- | --- | --- | --- | --- | --- |
| early | 2130 | 2131 | 2206 | 36.75 s | 3.91 m | Hidden through 43.75 s |
| late | 2131 | 2146 | 2221 | 37.00 s | 1.61 m | Caught inside |
| control | 2115 | 2116 | 2191 | 36.50 s | 3.91 m | Hidden through 43.75 s |
| clear | 2280 | 2281 | 2356 | 39.25 s | 2.61 m | Hidden through 43.75 s |

All four runs covered the whole turn. A 97.125° change of facing took place at the first black step with no stick turn. Both eyes measured zero throughout 75 single steps. The last positional change was three steps before the first lit picture. The fade reached zero 17 display steps after that first picture. The beam was still on in the first, very dim view. In all three escapes it went off one step later. On the catch it stayed on through the fade.

- Control, 36.50 s: 15 of the first 22 opening samples passed both tests. The first pass was 2198. At the fully open view, 2208, the figure was passing the opening.
- Early, 36.75 s: none of the first 22 samples passed. There was a faint difference but no changed head pixels at 2223. The first later passing sample was 2281, during the search. Do not count the unsampled interval as invisible.
- Late, 37 s: hiding and capture happened in the same rules update. No playable hidden frame. The first passing sample was catch step 1, display 2222. At catch step 17 the opening was clear but control was already gone. Steps 85, 120 and 179 of the catch were black, with a night report on the title at 180.

Align the two successful sprints by the night clock instead of by the fade. At steps 2236, 2281, 2311 and 2640, both runs had identical head pose, camera position, Listener pose and pixels. Removing the figure changed nothing at 2236 and changed all three later samples. The earlier closure did not leave a different view at those four moments.

The sound system requested nearby music at 33 s and one sting and one hunt start at 33.25 s. The request at rules step 1995 belongs to body step 1996. That group of six movement steps displayed at 1999. In the failed run the hand started reaching at 2107, giving 108 movement steps between that display and the reach. The request preceded the catch by 3.75 s. The warning was not an on-screen alert. UNKNOWN: when a player could hear it, understand it and act.

## Controls and limits

MEASURED: 120 title starts varied the pace and squeeze after braking at 2055. There were 290,240 movement steps, 19,424 rules updates and 80 catches. A different set of 90 starts varied six earlier stopping points and the pull. There were 229,947 steps, 15,369 updates, 48 unheard closures without a catch and 42 catches. These were chosen inputs, not probabilities. At brake 2048 the tested pulls at 2190 and 2205 were caught, 2220 through 2295 in steps of 15 survived to the cutoff and 2310 was caught. The door can still give the guard away.

The [recording checks](../../FLOWS.md#measure-the-cupboard-cut-and-the-approach-on-foot) compare split and grouped inputs. Changing display spacing shifted the recorded body yaw on 2, 0, 2 steps in early, late and control respectively, only while entering. Rules, movement, positions and outcomes matched. The game stayed at [the accepted revision](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5a361b7c0e15edb5725749595380cab385f6b748). No new mode or relaxation of the test.

| Run | Displays | Rules updates | Single steps in approach and entry | Stereo samples | Saved frames | Restores | Rejected edits |
| --- | --- | --- | --- | --- | --- | --- | --- |
| early | 301 | 176 | 160 | 31 | 93 | 31 | 24 |
| late | 304 | 149 | 145 | 37 | 103 | 33 | 24 |
| control | 300 | 176 | 160 | 31 | 93 | 31 | 24 |
| clear | 371 | 176 | 232 | 70 | 210 | 70 | 30 |

All 169 saved first frames matched their moving displays. 165 omission checks restored the original pixels. 102 altered copies failed checks without changing the original visits. The four muted runs used Chromium 159.0.8154.6, IWER 2.9.2, Quest graphics, SwiftShader, seed 1, right-hand flashlight and the same 130-file build. Each received 121 local responses for 120 distinct files. UNKNOWN: physical Quest performance and comfort, audibility, human recognition and the active private desktop revision. No full pass claimed for QA 14, QA 16 or QA 17. No change of phase, quality score or release.

## Next playable sequence

MEASURED: at 43.75 s the guard was still hidden and the Listener was still searching. STATED: [R498](../REQUESTS.md#L1032) continues that night toward an actual repair. Start with the [older exit comparison](lead-921-jar-escape.md). Preserve the full approach, wait and search. Use an ordinary push from inside, then move with the sticks. Compare sneaking out, sprinting out and staying hidden. Keep the pursuit, missed repair or catch if the guard fails. Do not repeat the entrance just to get a better picture.

## Verification and recovery

MEASURED: the [commands](../../FLOWS.md#measure-the-cupboard-cut-and-the-approach-on-foot) and three pictures are tracked. The compressed records, original images, transport copies and logs are local. Preserve the four closed visits, ready395.qa and everything it names, plus the earlier [recovery list](lead-1012-cupboard.md#verification-and-recovery). Read only after checking the hashes. Do not overwrite or relaunch a closed visit.

| Item | Identifier |
| --- | --- |
| Base build | `8d44e0360673cdd6eeae08bd33ad655e9e2297b0` |
| Base tree | `980a77c3db5a38c17bce7ef8a603d4cb3ad13245` |
| Game | `5a361b7c0e15edb5725749595380cab385f6b748` |
| Game tree | `578780cb7fd2340a0c6a064c8352b0f2829f4577` |
| Compiled package | `264f612200902feb332ab14fa58ef7e53231409811a2934a5025a8f89be3389f` |
| Game script | `5f6d697a0515f39cc3515c2c3ff8a1033ca71431fe8ad2a1935a7b65a9aec2c1` |
| HTML | `015c0f34ec17025dec5d9669a94de18bc7f3032e693a031a09a62fcb4868d5a7` |
| Pace study | `678c2e4f0dc98f1193997813c786c73c8bd227492f735a5a05c417a8d210af12` |
| Earlier stops | `2b213a56303d27e679c6ed3af1f91a9b13a481f8d817da6474d9551e2504be62` |
| Fast approach | `60b2067998ebcac157fc749c7765f482917ea177ca74eba10b8d5b3f97c01ee9` |
| Fast eye readings | `9825f7bb64b177faa349b335be639ef5431fc337ff615948022aeb1eb560ff05` |
| Fast updates | `7d4f96f9483154f53ee95030d67b1118420febf6fac6e0a48a50a772ae1973ff` |
| Matching search | `4275f84e6aece6e42decccace86fee67de56793ae0d6e6d2c9dcdc260d276e6c` |
| Grip and pull | `238cfed82dd323161cacc87a4d01a28b3dddb96c9de71f2853f53525915e153a` |
| Quieter approach | `254b84b00f4ce35ba09781147bfb39a419a11c77421d931da5fb7b5ec85e638d` |
| Alternative motion | `e1c7f52110dba22d8533cb1aaeed1b4f8d8acbacacc9ec0ff90eb021c868b116` |
| Open hand inputs | `b113d628d89e0c6cb684c48a8b3ac6d18f3086bcf8760948436a12f770112cf3` |
| Open hand rules | `6db388d9fed16f53afafd486510d222fe6572ddc5da03c10f99bf7766bb056b5` |
| early inputs | `71ed6989fd826971041f81b09eb99ffb3a1eeebf1fb6ce862dda1f0699548bf1` |
| early visit | `28b9cc34bc5ff21697a088f76764ec03af83de539e4d714cd7ebe74d149870c9` |
| early observations | `3a6b9971cf16d6c302a38c3bb62dc46bd26a0f4950cd5aab2c0fd2abb4d33b2f` |
| early rules | `89542f7bca827a835757321c5d8821ec166e831ddc888e9052f8fa670cd3b4ce` |
| early displays | `099b1501302bc9b2b76f959c851b00e934277e7a0e54db3ea0ce5b8ff8323d46` |
| early covered turn | `921653f77267a0aa1bf2042faa844eccdf653aa76bf832f6c3f831c0083b5971` |
| early eyes | `630735bb6c8583276c57dd60d974abd4e9271beb692fd4c942edbab38739239f` |
| early sight lines | `32dfee455553be0fdd3e097b4c30d0651f437e536f236a375ae4f87584d99df8` |
| late inputs | `f3c5eddb91312cc13f28173993bee44ea8b6a2c592ca36ba7617b1d488e14162` |
| late visit | `7852a83fb445307ea8770633da2f295429f20717798a8bd2db523d230842d29c` |
| late observations | `f1933a0e25f7213c29b8da0c38224ddcaec28b6cc488c2e20bcef4406ef23972` |
| late rules | `c0d34998ac7e2e0f51db89231aa1cf90dbf43f2c41da6e8e194a91fdb8fd3f39` |
| late displays | `88095b85e816e9bbb07a555849537878f8e9e4e01ba27a550e76bfb1a6d53e7d` |
| late covered turn | `568a09a2deec3bf09cad7594e88526fde9924b83642dedc6e6fa251ec092cf7b` |
| late eyes | `fba9f74f02cf540db11757b76740694e789adbe7f6ec0fe27b692726db42bc54` |
| late sight lines | `ef86bdacb6bc46c27daad73d60439d05e3ad82b8f74b90e5b16c8a5ec6ac3acf` |
| control inputs | `04b88a9ff0a097bdb45f981f7f7c7ffb45ce88c453b42fdb12a55838d32d8c37` |
| control visit | `3046c5c50864fdc8d93a1c0bdb9a45c7794e90b45c0ad6180907c4e4b0b2ca16` |
| control observations | `795132a1abbd145b3d27c822da291983bb688b11e011d4c667c067f05926fc75` |
| control rules | `5a5e7a68304ea58a508b6076636a06585783da1c6eb0e969957a34383463bb35` |
| control displays | `3de81145c1802e99533b87220f270aadb4cd12c5a9a3cc297de20e7820b48b10` |
| control covered turn | `f0597aebb3c5a0b563a276114386e1ec51103cdecc8231cefdd8a0d3392089aa` |
| control eyes | `44261a6bcbb92143bb5ba5670da01d673aed4905eff39719072f9f7b764f0fe2` |
| control sight lines | `42e8b973d546b7b7763621527fe9b4e8b7b43bb3f318f388ae6cecc2b379384f` |
| clear inputs | `11cbc89f5d51369aa31151ef3957500e417beb810f51da0c0ea49c055ba8ad28` |
| clear visit | `71c2a2afd67bec1c9dc955a466f7281d2c7fc0edb31fbc692db181aac3227f61` |
| clear observations | `03daf4e4dfcdce097fc9705b0355b9dd82bb3e698c8fcac0a761403858edc702` |
| clear rules | `c38d388ec7edf7946186e769fce8207abb143857485e8f32b81b1d4ef6a76eda` |
| clear displays | `a8f78d884b6afec46e227318af60c1861eb818d104195b437b2f4807af6a04c7` |
| clear covered turn | `4c96054170a06803d3aeda17dd30b4a7096c780d319f48ee247aba7a0719f2b1` |
| clear eyes | `d4acbfd19c35c83e4281f0c4c42a4f0936e44f79d4e3bba576a437d156706143` |
| clear sight lines | `19c466b2a94c328650d3086685a86b3aab03f3bf91bdb71654b88ad212249ae0` |
| Stationary bright locations and changes | `c632a8031d07fc6ce321ae3e4b00567ec4cb24301dcb7446b075a60953db88a0` |
| 395prior | `72ac052e21cfdc2ad186100fdf2ec910f2ead3c6e056c3b1f87e13bb13f9ebcd` |
| 395reference | `4f7277022376e98a5db7ec1e72a229e7b0dc0a7dbb82171ca5ab7136e9f20303` |
| 395study | `002654d5a145f4f6b06c72551bfc3ed7e80ae7ea94d1463c2319cdd8c0903f21` |
| 395stops | `665509cf273e59702ee5e9e5c08646e6fbff9b311e7e59463d59d1415abf755a` |
| 395marks | `5c60cbc663cf403042fe744055fac4210129fe394cc071da9519ca700a7f6129` |
| 395xrEarly | `8fab2920a4dffa2fb2cfe5a028a96c469b5b6df11ae28c07ced9f7673071cbcb` |
| 395xrLate | `1cc23c505084ada8657cdb6289e9967170de4904bbb444b8740e27b290c65260` |
| 395xrControl | `e08ae90a26145a3ce53defd85b192698c0746b7f149e49a1aaf92f15576b04ca` |
| 395xrClear | `804f4e0e227c377c87e993e675f3aca8864a15ec301585131f205af383ff1fbf` |
| 395aligned | `5cde0026fc5b0aea93d339d2ac377bc8d2f3a11c4d15a75eace30b1ef0361bbc` |
| 395rays | `c432d233d56cfb1fd69449934b5ca8954ca8a24105fefe09221a53883c5f7cda` |
| 395falsify | `1ecf53452a78a63c0238334ea45b62148a189747957976ada26d0ab5d4b9da68` |
| 395escape | `4f2100c796c92400eab34174049eca92ea367b34a58150e3ae615c50439a5e88` |
| 395words | `3c7c99df74fefebb9c35889a655cd149e9c2390d5e50c0eff6da2c4ea1997206` |
| 395escapeAgain | `dfd3f3f005f407d3c87782c57e7f2ec289c6956a6b758afbf7fc8462744ddad4` |
| 395stillMatch | `cd6ec1578cdabea1952bdc3b37803f871f626464a8f0c140a098ff6dc98946e2` |
| 395rebuild | `cd88c82fe4a550ad16fbd741b557d607e39ced59d31078180d48122cc06abe8c` |
| 395sent | `818d615438afc891da50dd9048fc796187ddee8c4146c2ecaf27b781ce6ab0fa` |
| 395previewProof | `06236cd1e883fbc2d20b6234e5ea2fdd4247154225565a4a5fea2faf19f070f4` |
| Earlier verification | `8f3b7df7bec698e689d6c23746e1e11590087b006c1b9d956d331d90dffe8e63` |
| Game verification | `f7ceb016cdfb44dc91fe25639defae2cc441d3e3a4af0d17ef30fc81ee98f4d1` |
| Picture summary | `f57504c944487ea0d2bd69466bf475753ca7253cbd53c797f1f9841bcfbffea6` |
| Preview record | `9b83919f50b0a33f559e21f5422eddcbc7376e8b3fb8bec720f53dad264d3135` |
| Verification list | `a7457563c90ee2227924516d75b9abd47a7267ffabc4eb01b19214056a764d03` |
