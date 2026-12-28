# Reading the keeper door instructions on the run

Dec 25, 1:32:33 AM MT. Lead 1152, job 534, R687. MEASURED in the [installed build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) with a Quest 3 emulator. The grip instructions now fit both eyes when you turn to enter the wolf diorama and when you lean 18 cm toward the glass. The Statue still sees a late entry and catches an early exit.

## The grip and the glass

The [previous opening](lead-1151-skylip.md#the-return-pass) showed more of the hall, but the instructions could disappear in two different directions. Turning on the run carried the entry panel past the right edge. At the squeeze the lettering touched the boundary of the left eye. Leaning inside the case brought almost all of the exit instruction below the view. Neither failure needed a change to the camera or the grip.

- On approach the [H16 turn rule](../../src/xr/numbers.js) now recentres the existing two-line sign after 22° of turn, or earlier if moving as well as turning would carry an end too far. Its size and text stay the same. At the squeeze on step 4189 the right edge formerly reached 109.5% of the left image and 105.6% of the right. Now it reaches 77.6% and 74.5%.
- Inside, the [layout](../../src/xr/words.js) sets “Left grip on the edge: get out” in one line. Its top stays 2.5 mm below the end of the glass’s soft border. Its size follows the distance from the eyes to the front panel and can shrink within limits to fit the two lenses. The words never rise into the opening to make room. [Only the hiding place’s own instruction](../../src/xr/index.js) uses this strip, not a warning, tablet or menu. The side and back walls use the old layout.
- MEASURED: on the previous [lean](lead-1151-skylip.md#the-next-grip), the panel extended from 97.1% to 111.8% down both eyes. At the same 18 cm lean on step 5041 both ends are now in view. Only five pixels separate the lettering from the lower edge of each eye. The Statue is a faint silhouette on the left. After returning to centre the letter bounds match the stationary run. The change leaves the 0.50 m upper opening and the safety fade alone.

## What the player can see

MEASURED: 63 of 321 unfaded panels crossed at least one eye boundary before, 0 now. A panel counts once per input sample, even if both eyes or two edges fail. These are projections from the five recorded routes, not a continuous scan of every possible pose. The rows overlap. “All” includes the last panels during transitions. Entry and exit count only the 347 samples where the action was available. Forward and fade split the exit panels on the lean route. The last two rows count actual squeezes.

| Set | Samples | Clipped before | Clipped now | Eyes clipped before | Eyes clipped now |
| --- | ---: | ---: | ---: | ---: | ---: |
| all | 356 | 81 | 18 | 161 | 36 |
| clear | 321 | 63 | 0 | 125 | 0 |
| entry | 72 | 31 | 0 | 61 | 0 |
| exit | 275 | 50 | 18 | 100 | 36 |
| forward | 61 | 32 | 0 | 64 | 0 |
| fade | 20 | 18 | 18 | 36 | 36 |
| inGrips | 5 | 5 | 0 | 10 | 0 |
| outGrips | 4 | 0 | 0 | 0 | 0 |

MEASURED: in the lean the safety fade still reached half at 27.5 cm and full black at 36 cm. At full black the prompt made no visible change either. On the way back the safety fade had cleared by step 5208. Projections still outside a lens, by route, step, amount of fade and number of eyes: lean 5112 (0.0%, 2 eyes), lean 5115 (8.3%, 2 eyes), lean 5118 (16.7%, 2 eyes), lean 5124 (33.3%, 2 eyes), lean 5130 (50.0%, 2 eyes), lean 5136 (64.2%, 2 eyes), lean 5142 (78.3%, 2 eyes), lean 5148 (92.5%, 2 eyes), lean 5154 (100.0%, 2 eyes), lean 5160 (100.0%, 2 eyes), lean 5166 (100.0%, 2 eyes), lean 5172 (100.0%, 2 eyes), lean 5175 (97.2%, 2 eyes), lean 5178 (87.8%, 2 eyes), lean 5184 (68.9%, 2 eyes), lean 5190 (50.0%, 2 eyes), lean 5196 (29.6%, 2 eyes), lean 5202 (9.3%, 2 eyes). A projected rectangle behind a fade is not evidence that a player can read it.

MEASURED: these are fractions of an eye from the left or the top. Each pair gives the left eye first. The last columns count bright pixels from the words and the distance in pixels from any change made by the prompt to the nearest boundary of that eye. A dash means an extra picture recorded only on this run. Old panel bounds still come from the matching old input.

| Route | Step | Axis | Limits before | Limits now | Bright before | Bright now | Margin now |
| --- | ---: | --- | --- | --- | ---: | ---: | ---: |
| still | 4128 | across | 0.335–0.690 / 0.310–0.665 | 0.335–0.690 / 0.310–0.665 | — / — | 1,203 / 1,178 | 206 / 206 |
| still | 4179 | across | 0.438–0.827 / 0.413–0.798 | 0.438–0.827 / 0.413–0.798 | — / — | 1,194 / 1,190 | 140 / 157 |
| still | 4189 | across | 0.569–1.095 / 0.544–1.056 | 0.352–0.776 / 0.324–0.745 | 1,946 / 1,911 | 1,476 / 1,453 | 151 / 151 |
| still | 5041 | down | 0.802–0.895 / 0.802–0.895 | 0.794–0.832 / 0.794–0.832 | 897 / 866 | 971 / 977 | 110 / 110 |
| lean | 5041 | down | 0.971–1.118 / 0.971–1.118 | 0.960–0.996 / 0.960–0.996 | 46 / 46 | 888 / 888 | 5 / 5 |
| lean | 5208 | down | 0.976–1.124 / 0.976–1.124 | 0.964–0.996 / 0.964–0.996 | — / — | 715 / 677 | 4 / 4 |
| lean | 5250 | down | 0.802–0.895 / 0.802–0.895 | 0.794–0.832 / 0.794–0.832 | 897 / 866 | 971 / 977 | 110 / 110 |
| still | 5281 | down | 0.510–0.573 / 0.510–0.573 | 0.504–0.531 / 0.504–0.531 | 494 / 499 | 614 / 610 | 196 / 196 |

MEASURED: [the image test](../../tools/lib/sill-pixels.mjs) compared each live draw to the identical pose with the prompt removed. In each of the 78 unfaded eye images, bright pixels reached the first and last tenth of the ink span of every line. Bright here means at least 128 in all three channels on a pixel changed by the prompt. The lowest count in an eye was 314. The closest prompt change to an edge was 3 px. The checks of the hands, pull and Statue used separate removals from the scene without the words. In that order they marked 100,892 / 669,840 / 1,457,684 pixel positions across the unfaded images. None coincided with a prompt change. The previous and new samples without the words matched byte for byte wherever both recordings had the same view.

MEASURED: the return pass at 84 s still had 2,272 / 1,804 strong head pixels standing, 2,087 / 1,666 leaning. This does not clear the previous [whole-figure contrast failure](lead-1151-skylip.md#the-return-pass). The inside catch still has no contribution from the Statue at contact or one tick later. UNKNOWN: recognition at speed, ease of reading at the bottom of the lens, physical headset comfort, performance and signed-out access. No change here to the creature, lighting or desktop view.

## Pictures

- [1423: Left grip at the wolf diorama before and after the turn fix in emulated VR](../../deliver/Horror%20VR%20Game%20-%201423%20-%20Left%20grip%20at%20the%20wolf%20diorama%20before%20and%20after%20the%20turn%20fix%20in%20emulated%20VR%20-%201280x1400.jpg).
- [1424: Exit instruction at the glass before and after the fix at an 18 cm lean in emulated VR](../../deliver/Horror%20VR%20Game%20-%201424%20-%20Exit%20instruction%20at%20the%20glass%20before%20and%20after%20the%20fix%20at%20an%2018%20cm%20lean%20in%20emulated%20VR%20-%201280x1400.jpg).
- [1425: Leaning back and gripping the exit inside the wolf diorama in emulated VR](../../deliver/Horror%20VR%20Game%20-%201425%20-%20Leaning%20back%20and%20gripping%20the%20exit%20inside%20the%20wolf%20diorama%20in%20emulated%20VR%20-%201280x2100.jpg).

MEASURED: 1423 and 1424 show the previous game above and new game below. 1425 shows the return from the lean, then a separate exit squeeze from the standing run. The [recipe](../../tools/lib/sill-stills.mjs) keeps both 640 × 640 eye images at their original scale and exposure with a 60 px caption outside the picture. Inspected the three complete JPEGs and compared seven encoded rows and the detached copies with the recorded moving views. [Preview 06](lead-991-night.md#preview-06) is the earlier 26 s silent desktop edit, not the VR change. It flashes at 13–14.5 s.

## Repeat the check

Follow the [play guide](../../FLOWS.md#finding-the-grip-as-you-turn-and-lean) or replay the recorded inputs. Use a checkout with Git history, dependencies and [the browser prerequisites](lead-1147-dusk.md#repeat-the-check). The two prior observations are required. First make the [R685 captures](lead-1150-diorama.md#repeat-the-check), then [R686](lead-1151-skylip.md#repeat-the-check) against them in its own checkout. Keep all three versions on the same renderer. Use unused folders for new recordings and pictures. Never overwrite a saved observation. Run one renderer at a time with the disk and time guards.

```sh
# In the R687 records checkout with both sets of control data present:
export DIORAMA=out/work/diorama532
base=out/work/skylip533
d=out/work/sill534
p=out/work/proof444
node tools/lib/sill-build.mjs .
node tools/lib/sill-scope.mjs
# For a fresh recording only, set d and p to unused paths first:
# node tools/lib/sill-run.mjs run "$d" . "$base"
node tools/lib/sill-run.mjs read "$d" . "$base"
node tools/lib/sill-check.mjs . "$d" "$base"
node tools/lib/sill-pixels.mjs "$d" "$base"
node tools/lib/sill-guards.mjs "$d" "$base"
# Use write once in place of read on the last line for new sheets.
node tools/lib/sill-stills.mjs read "$d" "$p" "$base"
```

MEASURED: [five title starts](../../tools/lib/sill-live.mjs) on night 1, seed 9, 854 input packets, 1,696 simulation callbacks, 73 stereo samples and 496 layers including diagnostic redraws. The [recording](../../tools/lib/sill-run.mjs) stores image differences losslessly against the prior observations, not in Git. They are not inputs to play. The [replay](../../tools/lib/sill-check.mjs) matched the controls, joints, timing, positions, visibility decisions, exits, catches and 126 responses for 125 distinct resources per visit. The two possible first title hand states are checked separately before the loaded gloves appear on the next packet: still blocks to blocks; stick blocks to blocks; lean gloves to blocks; seen blocks to blocks; early blocks to blocks.

| Route | Packets | Callbacks | Stereo | Layers | Panels | Moved | Stored bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| still | 194 | 362 | 30 | 228 | 97 | 89 | 4,361,524 |
| stick | 194 | 362 | 6 | 44 | 97 | 89 | 671,538 |
| lean | 194 | 362 | 12 | 100 | 97 | 89 | 2,509,785 |
| seen | 119 | 289 | 13 | 68 | 18 | 11 | 574,223 |
| early | 153 | 321 | 12 | 56 | 47 | 38 | 280,453 |

MEASURED: the first replay stopped on the live picture at stick step 4726. Against standing, the exit instruction differed by one level in one colour channel at each of seven pixels. This same difference repeated on stick steps 4801, 5041, 5071 and 5250 and on the return from the lean at 5250. The canvas gave two rasters. Both the set of pixels touched by the letters and the bright subset matched. At step 5425 the complete pictures matched as well. The cause of the raster difference is UNKNOWN.

The [replay check](../../tools/lib/sill-check.mjs) compares the world without words byte for byte. For live images that differ it requires the two specific exit rasters and the full signed difference at the same seven lettering pixels, including the redraw without the Statue. It does not grant a tolerance elsewhere. The run record retains the original failure and checks all five route reports against the installed game.

MEASURED: 316 of 356 placements changed. 47 stereo pictures contained a prompt, 8 of those behind a partial or complete fade. [The scope check](../../tools/lib/sill-scope.mjs) covered 23 hiding places, 11 exclusions, 115 wall placements and 900 turn cases on 75 keys. Only four turn results changed: H16 in both directions at 22.01° or at 20° with 39 cm of travel. The first scope runner could not parse the exported data. Loading the entire module fixed the test. [Thirty altered records](../../tools/lib/sill-guards.mjs) were rejected, including a changed grip, disappearing safety fade, modified lens, moved world pixels, altered discovery and missing letter ends.

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Separate Playwright start in the Security office with the flashlight on: 12:05 AM 124 replies 1280 720. The project gate and desktop smoke check passed. Five regression samples on Film settings matched reverse order, fresh page and the saved reference. These are not a new edit or a film render. The installed game and isolated package matched on all 135 production files and the headset driver. Against the prior game 133 files were unchanged. The new script also changed its name in the entry HTML.

- Prior records 0d8106e2037691299b33b9518ad7a8ca8b5a18bf. Owner 91ec7f2cc6013a462eef45a76157087c104b6be1. Game 4a128e21253be3205c42fae4946b4c9348798b98, tree 014d371ffd7f83054a36ccfd4a88d6bad980ea3d. Package b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145. Startup picture e17489f50dd227be79a435161bc0744e926c869bd42e8619c56cd07e04024387. Film test 7445646c7569b85424e692bd922c34ed82c8efe77f7949ada5fe5144ef72b00e.
- Control c9261456c64b282bd18cb099de053731136c344162b146992d02ef4c06487966. Programmes a802645ced6c8acaeb859462102f75618972164e6a97d1ff552f5831947af209. Recorded data ad6a16a2aa1b03d397a7dab6b10865081b29080dd15b437d39e8cd8a3a9b80e8, 8,397,523 bytes. Replay f093d7c59225de3e240b8d92f2882827eeb9f7c4400255df666ce95f257f4970. Eye measurements 62dab633c45e63dd91091f1eea54e68f3f97e34a66dce24853a86e384d97a0da. Scope 3a2778971da0b5a0cbf416cab13ba5e10e2396c7f906ed16079dfc9710502d66. Negative cases 56697fd0a6e9dba177fa0af9c679587731f573c7f3fe0a0b235770621a0b927d. Picture index 83d78f20a6c257ca7abc591fb10d01f909b0dae48c8b431438a124e0a9946e39.
- still: controls e7831e6657e11f354734186c5d28267b9c33e6649f6ab7d730de9a8269b87085, visit 112c61a31f08166cce23835ab536c24298dd949caf448472ed96bb91901876b8, states cf3cbafcb1c62cbf8cabed045bc13ad16e437e4e4a246b80a7fc7aa82e718c0b, image differences 4cc1fa06d2ab323564ce264c3451a62b150ebdb5700043e8632bd2dae335323a.
- stick: controls 345ef8a8dddaddd1d2ea221ccd95e151d2e399813dfd6961de19b3375a900019, visit 8607403bac68a4a08886691d8763238032afa0963242fa8ec9dfd39de44534ba, states f22b14e08cd9a856b9adea19e635bebc119ab7bd4dd89d39880caa60aaf01b2b, image differences aa3ac54c0fc30803b242dcd9acf4bdbd6986da992b1cf3346d351b744fcdcad0.
- lean: controls e61bf89a9130d7f93a7bb512fd5b8cab28f0f239ca8ce5626bbfc4b0cc59f626, visit 3e2584cb8c648f9783b9bb708d493cc0126f9ccbc07885015d5817553043a8b5, states 49238fc996072f733d5054a1c63d743b33a2a5710bc293e3d0956e59fddcbda2, image differences d0ae705835d02ba14da8878041d922ea92b1447c204c59101f8feb4256883067.
- seen: controls d0a30d69e00aa1ccef5b8533d25be1db3f5beeb44694f7b5d3e6515785468efd, visit c8b1152cf867cfd6d7bbaf1c311f6d6bd95467a16bfad714f7bc0404000c22f0, states 568eeccbe4cc25532738e1ab387ebe7edf7aaeb1274adcb4ffef66a30604867c, image differences 5494b10cd7ff1ecf9166543fa112a27cfafff2a20fd69461719a78cc027026a7.
- early: controls 30dd0e7008770590156b9477b3e1a5321bc7449b19a4402e4dd614f831fdccfb, visit f8d23b491e20da1ec3689997fe72feec48e9530a221fc41facd25604155c139c, states 1a0443a26f99523aeabfc7854677726aecf1edf31c5029482c45c80cc911674e, image differences 8b392a9595f27830e2b714a12a9b3b1c4c2ef1c8915a9ad1280bdeee49bf9c4a.

## Back into the hall

MEASURED: a sprint a quarter second later still let the Statue see the guard get in at 71.5 s. It caught the guard inside at 72 s. Leaving cover ten seconds early on the original approach led to a catch outside at 80 s. Eight stereo samples per catch, from first contact through black, were unchanged. No correction to the instructions bought the guard more time.

MEASURED: on the other three routes the guard got in unseen at 71.25 s. The Statue stopped searching at 82.25 s, passed the glass again and was on patrol when the guard took the exit grip on step 5281. The guard was free at 89 s and walked two metres. At step 5425, 90.25 s on the simulation clock, the guard was in the Great Hall with flashlight and tablet off. The Armour hall motion sensor, J6, had failed at 26.5 s. No work on it was credited yet.

R688: Follow the motion sensor alert from the Great Hall to the Armour hall on seed 9. Continue the successful night from step 5425 with the light off. Check the tablet, compare a sprint with a quieter approach, and try the keypad by hand. Record where the guard is seen, caught or able to get clear. Keep the two catches at the wolf case as controls.
