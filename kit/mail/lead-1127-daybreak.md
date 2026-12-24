# The last aisle before dawn

Dec 24, 6:33:34 AM MT, job 509, lead 1127, status 419, R662. MEASURED in emulated Quest 3 play on a managed T4: The Listener caught the sprint at 5:45 AM. The Statue caught the shorter quiet route at 5:58 AM. Another 2.4 m past the winged bull kept the guard outside its range until dawn. Six attempts ended in catches and one reached the front doors. The seven attempts started at the title and continued into Night 2.

This checks [the installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/da3dbcd4b1168befa57a5d65c0e06099e1c55837) and adds replay tools. There is no new runtime, tuning change or publication. This is a rough Phase 5 test, not a film take, game freeze or completed phase. UNKNOWN: physical headset performance and the current version at the private address.

## Two stopping places

The guard starts at midnight on seed 1180, fixes the Storage pipe at 125.25 s, restores the office recorder at 358.25 s and [locks the case](lead-1126-portico.md#the-case-and-the-tablet) at 683.75 s. For all seven endings the same 1,212 input samples run through step 41149. The two live views of Camera 2 at 41073 and 41103 and the lowered view at 41149 agree. The tablet is down and the torch is off. A clear repair list does not end the night.

Take the south aisle by the winged bull, sneaking 5.2 m. Turn west. After 11.9 m, either turn to watch or keep sneaking for another 2.4 m before making the same turn. The controls agree through 42325, including 17 common moving views. After that, the second player holds the stick for 144 extra steps before turning. The guard stops at (46.6, 28.4) or (44.2, 28.4). Neither route uses a hiding interaction.

At rule step 42840 the Statue has an open sightline in both tests. Before it moves, the two guard positions are 7.84605 m and 10.166104 m from it. Its sight limit in the dark is 8 m. It chases the first guard and catches up two seconds later. On the second route the Statue never detects the guard. No sneaking footstep on either route reaches the Listener. This pair describes one particular patrol, not a general safe spot.

On the sprint the Listener hears the first running footstep at step 41310, 18.615368 m away with a 20 m hearing radius. It hears all nine running steps in the final stretch. Its hunt starts at 688.5 s and the catch occurs at 691.25 s. Sound events and the player's view are separate measurements.

## Before contact

MEASURED: each row comes from a separate title start. The distance column counts travel after step 41149. End step is the browser's body counter; end time is the preceding rule update in seconds. The last two columns give the sampled step and counts of left / right pixels attributable to that actor, using a change greater than three levels in mean RGB. The last row measures the Statue before dawn, not a catch.

| Choice | Travel (m) | End step | End time (s) | Clock | Result | First sample in both eyes | Last free sample |
| --- | ---: | ---: | ---: | --- | --- | --- | --- |
| Wait by case | 0 | 42091 | 701.5 | 5:50 AM | statue | none sampled | 42090 (0 / 0) |
| Turn in place | 0 | 42091 | 701.5 | 5:50 AM | statue | 41941 (516 / 577) | 42090 (58898 / 56916) |
| Run back | 7.8 | 41476 | 691.25 | 5:45 AM | listener | 41435 (3643 / 3638) | 41475 (25032 / 19923) |
| Sneak back | 7.066667 | 41776 | 696.25 | 5:48 AM | statue | none sampled | 41775 (0 / 0) |
| Tomb passage | 9.2 | 41926 | 698.75 | 5:49 AM | statue | none sampled | 41925 (0 / 0) |
| Near stop | 17.1 | 42961 | 716 | 5:58 AM | statue | none sampled | 42960 (0 / 0) |
| Far stop | 19.5 | 43186 | 719.75 | 6:00 AM | dawn | none sampled | 43185 (0 / 0) |

MEASURED: facing the aisle instead of the case put the Statue in both sampled views 2.5 s before contact. The first change above threshold inside both projected head areas came only 0.75 s before contact. On the sprint the Listener first registered in both eyes 41 body steps before contact. In four of the six losses there was no such warning in the sampled views. The first change above threshold in both eyes came six steps into the catch on the quiet return and short stop, and twelve steps in when waiting at the case or turning into the tomb. These samples cannot distinguish looking away from an obstruction without checking the view direction and scene.

The [eye check](../../tools/lib/daybreak-eyes.mjs) compares a moving frame to a stopped redraw, leaves just the selected actor out, then verifies the restored redraw. The comparisons do not replace what the player saw. A nonzero count does not establish that a human can pick out a face in the dark. Nor does a zero count say what happened between samples. These are rough stand-ins, not finished art.

## The chain and the next start

After a catch the night stops and the presentation clock keeps going. Both eyes are fully black at ages 85, 145 and 179, after the last non-black catch phase at 84. The title returns at age 180. The win instead goes from 5:59 AM to 6:00 AM at body step 43186. The rule tick records 719.75 s. The rig shows the doors, the chain falls and the board says “6 AM. The chain drops from the front doors.” The title returns at age 390.

The title retains the right clock, cause and three repairs for each loss. For the win it reports “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.” After one second without a trigger, a fresh left pull starts Night 2 at body step zero. Releasing it gives step 15. The player is back in the office with seed 1181, the prior report retained, no active repair, no catch, no leftover result and no tablet. This does not establish that a second complete night has been played.

Compare the second live office frame with the first route that had the same ending controller, head and rig pose. Counts are per eye: pixels that changed, pixels with a channel difference over three, and the peak channel difference. The first member of each pose group is compared with itself. A prior turn count is not a new turn.

| Route | Compared with | L changed | L over 3 | L peak | R changed | R over 3 | R peak |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| hold | hold | 0 | 0 | 0 | 0 | 0 | 0 |
| look | look | 0 | 0 | 0 | 0 | 0 | 0 |
| run | look | 2 | 0 | 2 | 2 | 0 | 3 |
| sneak | look | 2 | 0 | 2 | 1 | 0 | 1 |
| tomb | look | 5 | 0 | 2 | 2 | 0 | 2 |
| near | look | 2 | 0 | 2 | 3 | 0 | 3 |
| bull | look | 2 | 0 | 2 | 0 | 0 | 0 |

### Reading the report

MEASURED: the following bands come from the settled live title, not its source canvas. Six captures have the same head pose and eye matrices. The guard who waited facing the case kept the head tilted. Do not compare that first window with the other six. In each 640 × 640 eye count pixels with all three colour channels above 90 in columns 192–447, rows 212–281, counting from zero. Each entry is the inclusive row range followed by its height and pixel count in parentheses. These are bright rows, not font sizes or a physical Quest readability score.

| Route | Left eye | Right eye |
| --- | --- | --- |
| hold | 212–219 (8, 492); 227–231 (5, 190); 235–239 (5, 57); 243–248 (6, 160); 252–256 (5, 52); 260–264 (5, 180); 267–272 (6, 156); 275–279 (5, 207) | 212–219 (8, 479); 227–231 (5, 203); 236–239 (4, 53); 243–248 (6, 167); 251–256 (6, 57); 260–264 (5, 184); 267–272 (6, 160); 275–279 (5, 208) |
| look | 216–232 (17, 1569); 244–251 (8, 653); 256–262 (7, 71); 268–279 (12, 709) | 216–232 (17, 1559); 244–251 (8, 678); 256–262 (7, 72); 268–279 (12, 711) |
| run | 216–232 (17, 1569); 244–252 (9, 609); 256–262 (7, 145); 268–279 (12, 709) | 216–232 (17, 1559); 244–251 (8, 589); 256–262 (7, 151); 268–279 (12, 711) |
| sneak | 216–232 (17, 1569); 244–251 (8, 655); 256–262 (7, 71); 268–279 (12, 709) | 216–232 (17, 1559); 244–251 (8, 683); 256–262 (7, 72); 268–279 (12, 711) |
| tomb | 216–232 (17, 1569); 244–251 (8, 651); 256–262 (7, 71); 268–279 (12, 709) | 216–232 (17, 1559); 244–251 (8, 678); 256–262 (7, 72); 268–279 (12, 711) |
| near | 216–232 (17, 1569); 244–251 (8, 657); 256–262 (7, 71); 268–279 (12, 709) | 216–232 (17, 1559); 244–251 (8, 683); 256–262 (7, 72); 268–279 (12, 711) |
| bull | 216–232 (17, 1569); 244–251 (8, 661); 256–263 (8, 382); 268–279 (12, 709) | 216–232 (17, 1559); 244–251 (8, 655); 256–263 (8, 377); 268–279 (12, 711) |

In the six matching poses the heading spans 17 bright rows and the start instruction spans 12. The last-night report sits between them in two short bands, only 7 to 9 rows high. Both lines of the win span 8 rows in each eye. The [VR layout](../../src/xr/index.js#L169) gives the report less room than the start instruction. Check the new words against these same views, including the longer line after a win.

## Pictures

- [1336: the sprint from the case](../../deliver/Horror%20VR%20Game%20-%201336%20-%20The%20Listener%20stand-in%20closing%20in%20on%20the%20sprint%20from%20the%20case%20in%20emulated%20VR%20-%201280x2100.jpg). Steps and catch ages 41356, 41446, 41476 + 22. The first two are free play. The last is after contact.
- [1337: stopping short and carrying on](../../deliver/Horror%20VR%20Game%20-%201337%20-%20The%20Statue%20catch%20and%20the%20same%20aisle%202.4%20metres%20farther%20on%20in%20emulated%20VR%20-%201280x2100.jpg). Steps and catch ages 42841, 42961 + 22, 42961. The first two are the short attempt. The bottom pair is from the longer route, not an escape after a catch.
- [1338: dawn, report and the new office](../../deliver/Horror%20VR%20Game%20-%201338%20-%20The%20chain%20drops%20at%20dawn%2C%20the%20night%20report%20and%20a%20new%20start%20in%20emulated%20VR%20-%201280x2100.jpg). Steps and presentation ages 43186 + 180, 43186 + 450, 15 + 465. The counter reset is the start of Night 2.

At normal exposure the middle pair in 1336 shows the pale Listener in the aisle, but its lunge fills the eyes with a blank shape. The Statue is a dark slab in 1337. Neither is a finished creature. In 1338 the dawn message reads clearly. The smaller report and dim control instructions at the title are hard to read. Keep that view unaltered for comparison.

Each JPG contains three full pairs of 640 × 640 eyes with labels in separate bands. No exposure lift, cropped eye, frozen diagnostic or hidden-actor view. Inspected all three 1280 × 2100 JPGs in full and independently decoded the nine rows and the transport copies. The existing [Preview 06](lead-991-night.md#preview-06) covers a different night. It is silent, 26 seconds at 960 × 540 and 30 fps, with flashes at 13–14.5 s. No new movie.

## Replaying the test

Use the [controller guide](../../FLOWS.md#seven-endings-after-the-last-repair). The commands here read the matched local build, controller programs, decoded results and retained recordings. No cloud submission or personal computer is required to recheck the files. A clean checkout alone does not contain the large work recordings. Use a separate directory for any new recording and do not write to a sealed path.

```sh
node tools/lib/daybreak-live.mjs
node tools/lib/daybreak-run.mjs check out/work
node tools/lib/daybreak-run.mjs verify out/work
node tools/lib/daybreak-senses.mjs control
node tools/lib/daybreak-senses.mjs gpu
node tools/lib/daybreak-eyes.mjs read
node tools/lib/relay-guards.mjs --daybreak
node tools/lib/daybreak-warning.mjs
node tools/lib/daybreak-stills.mjs read
```

## Cloud check

MEASURED: one submission ap-cz5qGxzNroQje8OEcWGqyx, call fc-01MAM30JYM441V5JSJGDKFZQ2H, volume horror-vr-daybreak-509, receipt /da3dbcd4b1168befa57a5d65c0e06099e1c55837/receipt.json. Hardware ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA), Chromium 140.0.7339.16. A readback and one short rendering test preceded the seven separate full attempts. MEASURED: the service confirmed the stop of ap-cz5qGxzNroQje8OEcWGqyx at Dec 24 06:27:42 AM MT. This does not confirm a stop for the earlier, separate application.

The eight visits used 9,513 input samples, 303,144 total end counters, 20,217 Night 1 callbacks, 267 sampled pairs, 922 frame records including 558 copies, and 89 camera exposures. There were 0 moving versus held differences. The independent reader checked 364 image files, 15 tablet views, 196 figure tests and 25 black views. The tests rejected 16 altered view records and four separate changes to controls and sound events. Three software recordings agreed on the sprint and both stops. The callback comparison records any last-bit aim differences and compares every other field exactly. No cross-renderer pixel match is claimed.

| Record | Commit, tree or SHA-256 |
| --- | --- |
| Previous record | c92086cf644c4b9a29bfdf09c1e0c01b992463e2 |
| Installed game | da3dbcd4b1168befa57a5d65c0e06099e1c55837 |
| Game tree | 4dcb59a4fb464e720d9f69607cb780dcdadbed63 |
| Package | ad543f02a33d54e978ff9c03483a964c1e192de0e2ce54395e6a284f0da60aca |
| Stage | 6a78ccce37d5f9bb43bf09502d25afbfd27f12a3adc2993a544cce0f827b0f88 |
| Programs | 0707332311fe6dc685cb01f4a712bd902558f17c1002ef0980f3b0726c7c6329 |
| Software | dac32b7d8628c2322d0a0035d95af207cdf23af4c88be1624aacc5f3d2832337 |
| Hardware readback | e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c |
| Receipt | 05020e291062f315af7222aee5f8e57411a4f379a7931c9cfdecb1df87461cea |
| Managed visits | 5d5765728e385ec36f47e667dc965e9b9c2826fcc480c062eef3f99caba3fe90 |
| Common RGB | be83a811c1f05390ada5c5124e44b1c112b26810a8ebed9beeccf2fe660801e4 |
| Encounters | b43823ce89b649f90529983e62b515118f2ce2cbdce75212ba8f1f367eb709e2 |
| Eyes | fc7d126c5740da5ccc43556df8c112e887ef368db5543ec9784e9f2072aa3aad |
| Findings | 373fb7613136af48dd02033b8735d497a3d29001dcd71a53135a8b2af4668215 |
| Independent check | 4ef2e52c7ba44053bf98ebc375bfce05dfcb47c0cb3636d11910cecc85b99cb3 |
| Rejections | 5c6ed3e307e99c6add28ed531d28aac182a61964643546013c20cfa3466638da |
| Warnings and restart | cefd3f9fb0eb428dbb5fafdf9639eff42805ed2eb3cb1b8d0dd6320feec69a48 |
| Settled title bands | b08c899703749b24cebba77012a8779f1830f7a8978d19504400a8621646545b |
| Pictures | fb48006a3d3a44e1627722d1bcd0dafbe6a79c80c0ba127b8564bec38ec6d3dd |

## Keeping the recordings

MEASURED: 372 returned files, 224 distinct contents, 119,089,841 logical bytes. Of these contents 8 were identical to earlier images. The receiver calculated 78,172,160 bytes for the remainder in filesystem blocks. Check every digest and make a separate copy before writing. Never edit a hard link in place.

The storage checks reread 100 Git objects and verified the archived sparse working views against 436 Git blobs across 51 checkouts. The 18 converted split indexes preserved staged and unstaged changes, references and flags. Allocated file space for those indexes fell by 8,273,920 bytes. Preserve out/work/packdocs509.json (104ee8385ee08d303883bc5e2f0631bddd15c43b92dfb3ed678da49f06ac137d), shelves509b.json (65d5ffccfe9dcf36c22d4b1445ce337e6cd28fd6890b920a441827a6be9809e6), split509/list.json (15ce85d255dca7e9852a46c78cba5dd8c0c4ae012d3ad2da24ca4c90a30daa93), the recovery scripts and the [older records](lead-1126-portico.md#keeping-the-recordings). These are not game edits. Leave the six unrelated output files alone.

## Next playable step

R663: make the result of the last night readable at the VR title. Compare the installed game with an isolated title-only change on one managed GPU if stop support is available. Use the actual Night 1 win, Statue and Listener reports from R662. Measure the last-night line in both moving eyes, not just the canvas, and inspect at normal exposure. Check the first title with no report, the longest loss, the win, Settings, the hand swap and the prompt for a fresh trigger. Retain the help, closing words, clock, cause and all three repairs. No forced head turn, stale result, input or game-rule change. Keep the early danger and unseen approaches as separate open work.
