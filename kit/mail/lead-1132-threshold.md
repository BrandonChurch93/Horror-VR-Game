# R667: caught at the shrine door

Dec 24, 10:26:07 AM MT · Horror VR Game · job 514 · lead 1132 · status 424

MEASURED: Both doorway catches now open on the room instead of a black frame. The chase, both grips, the catch inside and the escape to dawn kept their original timing. [The game change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1863b3e33fb48ca0385e12bf7f40ece9888bad67) keeps the player's height and look direction on the way into the catch. This is a test of the rough game in emulated VR, with the Statue stand-in. It is not a new deployment, a physical Quest test or a creature review.

## What changed

On [two approaches](lead-1131-shrine.md#caught-in-the-doorway), the pull worked just as the Statue reached the guard. The game changed to caught on the first step of entry. The guard never reached the hidden position. The headset code nevertheless requested a new eye height of 1.62 m, slightly different from the tracked single-precision value. The change was only −4.76837147544984 × 10⁻⁹ m on these runs. The height protection correctly masked the move. The mistake was requesting it.

[The VR entry check](../../src/xr/index.js#L242) skips a new height request only when the game is caught, the body is still entering the gilded shrine, no hiding height is active and there is no finite roof to protect. It does not switch off the fade or use a small-number tolerance. An already active lift stays in place. The player still turns to look out when a normal entry completes. No changes to the night rules, movement, pursuer, grip, light, audio or catch timing.

## First view in both eyes

MEASURED: each replay started at the title on Night 1, seed 1180. After the three repairs, the guard took the original route to the shrine, first with a clean grip, then with a miss and a fresh grip. The old and new clients received identical controller packets. After contact the guard stopped moving. Every step from contact to +22 was sampled, not just the two endpoints. The time unit is one sixtieth of a game second, not a measured headset refresh.

The first Statue signal above the comparison threshold reached both eyes 3 steps after contact on the clean grip and 4 steps after contact on the retry. This measures a change in the image, not whether a player could identify the figure.

MEASURED: the [independent image check](../../tools/lib/threshold-guards.mjs) compared 346 individual eye views across the two versions, excluding the initial hardware probe. The viewport, projection, rotation and horizontal position matched exactly in each eye. Only the height differed in 108 views, all during the two interrupted catches. No camera turn or wider lens brought the Statue into view.

| Replay | First nonblack | First Statue difference | First stronger difference | First stronger difference in head area |
| --- | ---: | ---: | ---: | ---: |
| oldEarly | 1 | 3 | 3 | — |
| early | 0 | 3 | 3 | — |
| oldMiss | 1 | 4 | 4 | — |
| miss | 0 | 4 | 4 | — |

All columns require both eyes at the same step. Zero is contact. A dash means no such pair in the first 23 samples. Nonblack needs at least one nonzero channel per eye. The Statue comparison removes the stand-in for a stationary redraw, with a matching held view and restoration. The stronger difference uses an absolute change greater than nine in the sum of the three RGB channels. The head area uses the projected mask, not a judgement of facial detail.

| Route | Age | Old entry fade | Old Statue pixels L / R | New Statue pixels L / R | Live RGB identical |
| --- | ---: | ---: | ---: | ---: | --- |
| early | +0 | 1 | 0 / 0 | 0 / 0 | No |
| early | +1 | 0.944444 | 0 / 0 | 0 / 0 | No |
| early | +6 | 0.666667 | 24,809 / 21,214 | 28,848 / 25,304 | No |
| early | +12 | 0.333333 | 15,682 / 16,549 | 18,349 / 19,350 | No |
| early | +17 | 0.055556 | 19,683 / 20,896 | 19,800 / 20,974 | No |
| early | +18 | 0 | 17,661 / 18,497 | 17,661 / 18,497 | Yes |
| early | +22 | 0 | 21,297 / 20,656 | 21,297 / 20,656 | Yes |
| early | +72 | 0 | 396,306 / 394,927 | 396,306 / 394,927 | No |
| miss | +0 | 1 | 0 / 0 | 0 / 0 | No |
| miss | +1 | 0.944444 | 0 / 0 | 0 / 0 | No |
| miss | +6 | 0.666667 | 33,621 / 18,227 | 35,015 / 20,866 | No |
| miss | +12 | 0.333333 | 23,314 / 26,942 | 36,865 / 43,157 | No |
| miss | +17 | 0.055556 | 69,558 / 66,264 | 69,671 / 66,394 | No |
| miss | +18 | 0 | 33,629 / 25,387 | 33,629 / 25,386 | No |
| miss | +22 | 0 | 29,841 / 23,444 | 29,841 / 23,447 | No |
| miss | +72 | 0 | 393,182 / 392,734 | 393,185 / 392,732 | No |

Counts use the stronger test. The new entry fade is zero throughout this table. The original entry fade starts at one, eases down and reaches zero at +18. A partial fade is not a black frame. Neither route is turned to face the attacker. UNKNOWN: the first moment a player will recognise the Statue.

## Unchanged play

MEASURED: each row compares one full playthrough on each revision. The [approaches](../../FLOWS.md#hiding-in-the-gilded-shrine) share the first 1,212 controller reads. The hand, rule callbacks, player path, reports and game results were compared separately from the pixels. Pull is when 20 cm of travel was reached. Hunt is the callback, not the next display. Stereo samples are per revision. Changed samples count any recorded layer, including diagnostic redraws.

| Route | Grip | Pull | Entry | Inside | Hunt | End | Stereo samples | Changed samples |
| --- | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: |
| early | 41892 | 41907 | 41911 | — | 41805 | caught 41911 | 44 | 20 |
| miss | 41907 | 41922 | 41926 | — | 41805 | caught 41926 | 47 | 25 |
| save | 41685 | 41700 | 41701 | 41776 | — | dawn 43186 | 45 | 0 |
| seen | 41685 | 41701 | 41716 | 41791 | 41790 | caught 41911 | 37 | 0 |

The two shorter routes kept all 45 and 37 sample sets unchanged. One position difference at 41700 still moved entry by a quarter second. On the earlier entry the Statue walked past and the guard reached dawn. On the later one the Statue saw the entry and caught the guard inside. The catch at 41911 on that later route is not the doorway catch at the same step.

MEASURED: in all six losses, at +85, +145 and +179 the intended blackout had zero lit pixels in each eye. The title showed the report at +180. On the two interrupted entries the first title frame differed as the height reset. The report text matched, and at +240 the settled title pixels matched on each route. All eight runs kept the report and accepted a fresh left trigger for Night 2, seed 1181, with the player back in the Security office at step 15.

## Grip instruction

MEASURED: [the existing clipping](lead-1131-shrine.md#grip-instruction) did not change. On the turn after a missed squeeze, the left / right counts outside the view were 51 / 765 at 41921, 459 / 1,578 at 41922 and 3,087 / 3,966 at 41925, out of 18,744 projected letter points per eye. These are points, not missing letters. The height fix makes no change to the prompt. Check the hand and the threat before moving the words.

MEASURED: on the missed grip, the game first offered the shrine at 41891. The hand target appeared one read later. To plan R668, the check used the first saved pair of eye matrices, rotated and translated each with the tracked head, and projected the existing text mask on all 35 steps through 41925. It reproduced the measured positions and counts on all nine saved pairs in each replay. It used the board placement pose for the board and the display pose for the eyes. Those two poses differ on a moving step.

UNKNOWN until drawn: the projection predicts 190 points beyond the right eye and none beyond the left at 41920. The [earlier rail rule](../../src/xr/words.js#L235), using the [existing angle and width](../../src/xr/numbers.js#L475), would put the board down again at 41918. The model predicts no lost points after that move. It cannot tell whether the new words would cover the glove, door edge or Statue. This is a proposed test, not a second game change.

MEASURED on the earlier recording, not a new render: the proposed position puts the nearest projected letter point more than 232 pixels from both the centre of the grip and the centre of the door handle in each 640-pixel eye at 41921, 41922 and 41925. Those are distances to points, not to the outlines. Check the whole moving hand, the edge of the door and the pursuer in the actual game next.

## Pictures

- [1351: first contact](../../deliver/Horror%20VR%20Game%20-%201351%20-%20First%20contact%20at%20the%20shrine%20before%20and%20after%20the%20fade%20fix%20in%20emulated%20VR%20-%201280x2100.jpg). Original black view at 41911, then the same instant in the new game and the new view 22 steps later.
- [1352: missing and taking the grip](../../deliver/Horror%20VR%20Game%20-%201352%20-%20Retrying%20the%20left%20grip%20and%20getting%20caught%20in%20the%20shrine%20doorway%20in%20emulated%20VR%20-%201280x2100.jpg). End of the pull at 41922 with the text cut at the left, then 41926 at contact and +22.
- [1353: during the fade](../../deliver/Horror%20VR%20Game%20-%201353%20-%20Statue%20stand-in%20during%20the%20old%20fade%20and%20the%20new%20lunge%20in%20emulated%20VR%20-%201280x2100.jpg). The original and new views at 41926 +12, then the lunge at +72 before the final blackout.

The Statue is still hard to pick out in the dark at +22. Close to the player, the stand-in has a bright, featureless face. These are gameplay checks, not finished creature shots.

MEASURED: [the three sheets](../../tools/lib/threshold-stills.mjs) use complete moving 640 × 640 eyes at game brightness, labels outside the images. Verified all nine rows, the three full JPGs and their delivery copies against b8b611a19f143b3f1acc05a50746b6f9118335eda21a72128a973247cec3f488. [Preview 06](lead-991-night.md#preview-06) is the unchanged earlier silent 26-second video of a different night, with flashes at 13–14.5 s.

## Replay and safety checks

MEASURED in the separate software replay: both 320-pixel eyes showed the door at contact on the clean pull. The entry cut stayed at zero on all 23 steps through +22 and at +72. Both eyes went fully black as intended at +85, +145 and +179, with the entry cut still zero. The report appeared at +180. The separate fade on a new night was present. Checked 37 images in order, SHA-256 9804fb1f81a3bad82617ed4aea0aaad1c0f807d32159b13d45485c244c072b6b. No pixel comparisons between devices.

The [source checks](../../FLOWS.md#caught-at-the-shrine-door) work without the captures. MEASURED: 653 movement sequences, 5,635 samples, 1,241 differences, 115 turns and zero exposed changes to lift or seated height. The two pinned Git sources and the two browser checkouts gave the same signature 41687ec9ce10ebf5b9b5fed6dcc919549fc3adcaf928059f882587b868e1da7c. The unit tests exercise the game's actual VR body with artificial poses, including crouch, lean, sitting, a test wall, a finite roof, existing lifts, recent fades, all 23 spots and all three attackers. These poses are not used in the browser runs.

MEASURED: the package kept 133 files unchanged out of 135. The gate, 339 hand checks, 18 board checks, 15 Settings checks, desktop smoke and night start, and five deterministic film views passed. The software browser independently played the first doorway catch. Checked 1,409 control and state displays against the GPU run, with only the existing bounds for derived trigonometric terms. No software-to-GPU pixel comparison.

The following are read-only checks with the original working files and revisions. Do not repeat the submission or stop.

```sh
node tools/lib/threshold-run.mjs check out/work
node tools/lib/threshold-run.mjs verify out/work
node tools/lib/threshold-eyes.mjs read
node tools/lib/threshold-guards.mjs
node tools/lib/threshold-stills.mjs read
```

## Managed GPU

MEASURED: one T4, one hardware and game probe before eight title starts, 12,277 input packets, 345,505 summed end counters, 23,042 callbacks and 101 camera exposures. 347 stereo samples, 1,294 frame records including 708 copies, 0 replay mismatches. The independent reader checked 260 Statue comparisons and 116 prompt comparisons. Of 173 old/new live pairs, 128 matched byte for byte. The end counters are not a GPU speed measurement.

| Record | Value |
| --- | --- |
| Original game | 1e3f521ee0d002ef647d46b7a566087bfe79f9d5 |
| Original package | e858a614af8b85a851d7ea00b49379b04dcb772956657e99b41b4a92a5f46ee3 |
| Records before this change | 5f99240686a5bd552b9ccebbb6ee25c77078dff1 |
| VR change | 3b68afbfda1956df9ec3d5183d145f724945eb5b |
| Installed game | 1863b3e33fb48ca0385e12bf7f40ece9888bad67 |
| Game tree | b182ba58a05cd04e3d09672e89928c39e17dfdba |
| Package | a99cdc19ae59589e0f4b1b14dda7f76df0d60118a28bdcedc53a9a4bf9fbcb63 |
| Staged sites | 167a613b7d94da63d801ec7bfec257d1ed573d1dd0e64f0553109b408465c662 |
| Browser programs | 967e3cd7ab2fe9bb6b3b743a766753a1cd0d34c305e895bf33740924b62c3547 |
| App | ap-SmhKGsNURhyY3I4XGDZjZp |
| Call | fc-01MAMFWDX98N4GAFEQD5TJ5JBB |
| Volume | horror-vr-threshold-514 |
| Receipt | `/1863b3e33fb48ca0385e12bf7f40ece9888bad67/receipt.json` |
| Chromium | 140.0.7339.16 |
| Renderer | ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA) |
| WebGL2 readback | e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c |
| Receipt digest | 0bd89190b9f32667a815742a20e867e9917ebcd77a3cd85c6d8f302562855339 |
| Software checks | 3736ddc2bd355a2d48515670abaae007c39e6d09cbe0b2c89b20f4fa764fe22e |
| Visit summaries | 26da4fc842a7903c25b624daf04950b8b220e142b58b638b3687255ce8c86cb7 |
| Pixel record | ca5889f4d046cbc39621e0b29917b201f1870d38ceedf4d37ed30b683ce5f1c0 |
| Findings | b3874eeacae443e9ee229b3dddcde8d6903a81cfa7923b05f99ccc75b6135dde |
| Independent eye check | 1ed6364550844088fdef2d6da46f073e4b4b11910267f9e930e4cdbd5053e74f |

MEASURED: the receipt listed no errors. Checked 595 files including 586 images and nine logs by path, length and SHA-256. 150,502,725 logical bytes, 268 distinct contents, 110 shared with the prior images and 55,816,192 bytes for the distinct additions rounded up to file system blocks. Keep all linked paths read-only. MEASURED: the service confirmed the stop of ap-SmhKGsNURhyY3I4XGDZjZp at Dec 24 10:19:19 AM MT. Stop record 7afda527f46c191780e93d750fc69cc753fc598ac7ad150b2809b5cea6d82a89. No public endpoint or personal render machine.

## Next playable step

R668: keep the gilded shrine grip instruction in both eyes on the turn before the Statue catch. Start with the missed left grip and fresh squeeze on seed 1180. Check every step from 41915 through 41925, including both sides of the predicted move at 41918 and the possible first loss on the right at 41920. Check the last step before the earlier entry. Compare the original with a shrine-only trial of the rail's turn and travel rule on one managed GPU. Measure the actual letters and the view with them removed at the same pose. Do not hide the Statue, glove or door edge, shrink the type, change the head pose or change when the message appears. Preserve the earlier hide, the catch inside, both interrupted entries, the final blackout and Night 2. Reject the change if it trades one obstruction for another.
