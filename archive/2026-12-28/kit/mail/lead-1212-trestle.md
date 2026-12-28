# Taking the bottles from a low grip

Dec 26, 4:40:49 PM MT, lead 1212, R747. MEASURED: A low grab now leaves the glove and both bottles above the cart in the test. The old throws still draw the Listener to the same spot. Let go directly over the cart, though, and the bottles look stationary while the game drops them to the floor. This is a separate test. The [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still uses the box. Do not install this version.

## Pictures

The [four comparisons](../../tools/lib/trestle-stills.mjs) use the actual meshes at recorded steps under a work light. The cart is the plain block from the corridor. These are not gameplay screenshots, headset views or evidence of visibility in the dark.

- [1618: the same low left grip](../../deliver/Horror%20VR%20Game%20-%201618%20-%20Low%20grip%20before%20and%20after%20supporting%20the%20bottles%20on%20the%20cleaning%20cart%20-%201280x2100.jpg). All three views are step 967. The earlier carrier sinks into the cart. The middle view removes the cart and marks the hidden part in red. The last view shows the new grip without moving the camera or the controller.
- [1619: picking up from a tipped cart](../../deliver/Horror%20VR%20Game%20-%201619%20-%20Taking%20the%20low%20right%20grip%20on%20the%20tipped%20cart%20and%20letting%20go%20beyond%20the%20edge%20-%201280x2100.jpg). The right glove takes the sideways handle at 994. The carrier rolls upright at the wrist as the hand lifts. The middle picture is step 1033. The last is the first free step, 1072, outside the rim.
- [1620: too early, then a fresh squeeze](../../deliver/Horror%20VR%20Game%20-%201620%20-%20Missed%20squeeze%20and%20fresh%20grip%20on%20the%20cart%20then%20a%20separate%20pickup%20from%20the%20floor%20-%201280x2100.jpg). At 999 the glove is closed above the end ring but holds nothing. Open it and close it again at the same controller position and it takes the handle at 1006. The third view is a different run: the low grip on the floor at 4682 after a throw and a wait.
- [1621: the false landing](../../deliver/Horror%20VR%20Game%20-%201621%20-%20Bottles%20on%20the%20cart%20and%20their%20actual%20landing%20on%20the%20floor%20in%20cutaway%20-%201280x1400.jpg). Both pictures are step 1033. Above, the carrier looks as if it has been put back. Below, the cart is removed and the carrier drawn in red at the coordinates used by the game. Its base is a metre below the visible one.

## What the grip changes

The [trial](../../tools/lib/trestle-grip.mjs) changes only the drawn glove and the [earlier carrier](../../tools/lib/caddy-object.mjs). The open glove clears the cart lip before moving onto the handle. A fist closed too early stays clear of the end ring. During a lift the difference between the low grip and the handle shrinks with travel, not with elapsed time. The foot of the carrier stays above the cart until it clears the edge.

MEASURED: In the [two original low recordings](../../tools/lib/floor-inputs.json) the game accepted the grip at 958. The last open sample was 957 and the first held sample was 967. At 957 the old carrier crossed 79 glove faces. At 967 and 977 the cart contained 861 glove vertices and 11,520 carrier vertices. The new comparison camera at 967 found 119,102 of 131,927 projected samples hidden behind the cart. The cutaway marked those same samples. These counts refer to this view, not the different angle in [1617](lead-1211-caddy.md#pictures).

MEASURED: The new grip had no sampled glove crossings or penetration into the floor or cart on either hand. The carrier did not move when taken on the saved low paths. In a separate stationary hold it stayed fixed across all 67 held samples. The [new inputs](../../tools/lib/trestle-input.mjs) and the old recordings are separate. The tests start at the title. They do not move the guard or set the state of the cart by hand.

| Action | Movement steps in the test | Result on both hands |
| --- | --- | --- |
| Take low and lift beyond the edge | Take 994, release 1072, floor 1099, clatter 1110 | Clear of both the upright and fallen cart. The bump at 885 on the fallen route is a separate event. |
| Squeeze before reaching the handle | Closed 973–999, squeeze again 1006 | No pickup on the approach. The new squeeze works without moving closer. |
| Reach lower for the floor pickup | Take again at 4682, lift through 4729 | At pickup the tracked grip is 0.12 m high and the handle is 0.30 m high. Neither the carrier nor the floor moves to close the gap. |
| Keep the original drop | Take 958, release 990, floor 1018, clatter 1020 | A zero-speed release, not the throw produced by changing the input rate. |

## Where the release fails

MEASURED: On a still release over the upright cart at 1012 the visible base stays at 1 m. The game starts it in the air at 0.68142 m on the first free step. Through 1032 the item cannot be taken. At 1033 the body reaches the floor and the game offers it again. The clatter follows at 1035. A new squeeze takes it at 1061 in the retry. The position disagrees on all 49 samples from 1012 to 1060, including 21 airborne samples. The comparison deliberately checks the failure, not a successful landing.

The [body](../../src/game/body.js#L244) marks a picked-up item as moved. The [drawing code](../../src/game/things.js#L786) uses the home height only before that move. Holding a picture at cart height does not create a physical surface. Check the release point, physical support, prompt and noise together before using this in play.

MEASURED: On the tipped approach the trial moved the guide 0.48921 m from the tracked grip. The right palm was 0.51258 m from that grip at 983 and moved 0.09593 m in one step at 976. The fit is not evidence of comfortable tracking. A separate test feeding the held poses every step instead of at the original intervals moved the palm 1.06292 m in a single step and changed the release speed from zero to 8.25409 m/s. The floor and clatter then came at 1038 and 1050. Do not substitute this for the original recording or infer continuous clearance between samples.

## Throw and escape

MEASURED: The [paired checks](../../tools/lib/trestle-check.mjs) covered 17 routes with each glove, each against the original game. All 16 earlier gameplay summaries matched, including the original low failures. The 12 ordinary routes also kept the earlier carrier and glove positions. The throw at 3369 still landed at 3410. At 3420 the Listener hunted the landing at node 2219, 57 seconds into the night. Sprinting drew it to the guard at 57.25 seconds and led to a catch at 58. Waiting let it return to patrol at 68 and left the guard free to pick up the bottles. Holding on did not start the hunt.

The 34 trial runs totalled 88,892 movement steps, 5,944 rule updates and 15,886 draws, including 5,376 held and 868 airborne. Movement runs at 60 steps per second and rules update every 15 steps. The [removal test](../../tools/lib/trestle-interrupt.mjs) stopped at six points per glove, from a missed squeeze to a floor pickup. Calling removal twice disposed of the carrier geometry and material once each. The original scene matched from the removal draw onward on all 878 compared draws.

## Repeat the check

Use Node 20.20.2 with dependencies and museum data present. Run one command at a time from the project root, under the disk guard. Use a new directory for the pictures. Compare each hand with its section of the combined run.

```sh
node tools/lib/caddy-check.mjs
node tools/lib/caddy-check.mjs deck
node tools/lib/caddy-interrupt.mjs
node tools/lib/trestle-check.mjs left
node tools/lib/trestle-check.mjs right
node tools/lib/trestle-check.mjs
node tools/lib/trestle-interrupt.mjs
node tools/lib/trestle-stills.mjs labels
node tools/lib/trestle-stills.mjs write out/work/compare-trestle
node tools/lib/trestle-stills.mjs read out/work/compare-trestle
```

MEASURED: Two independent rebuilds matched all seven picture replays, eleven views and four JPGs. All decoded RGB samples matched after sharing. These are SHA-256 checks except for the Git tree.

- Game tree 3935a436e984b335961fce5fde3a03bbc0001aee. Carrier buffers 1cef51f3e967df4b91dc03d52bb5cb979c66d7fcf2bbe84b33729f96f8f85d5c. Left c34114b287e9d94d6271528ddf407cdf1480e0b1a913e7e82eff9071ae135725. Right cf6ea8e133bdc1dc79d2a95fcfbcc9cc6246228efcbc89fb4f65749b35c148ac.
- Pairs dc2bf196fbe09cb2ac671887d9915d0853bfd6dff45748575de4f04df793895d. Earlier cart checks d6a05438fdd476bc5d35086f2317631f046877a9fa856d6a1459f212045aaaac. Removal 2b5372ff680a6750698c62baab15a130f1915e2bb7475319f2d6add600ef34de. Sessions ff0c10331f0b12fb322ff4f558766fdef1a902f34b5ad4a2f7d1ba198bc7e667.
- Picture evidence bb1562cdc5347a94fb5b9d8c23607c273bf0976fdc12b57a4186d92a2a7622dd. Picture index 1a00f1efaccbd3f4091f00f09deeffe3a3816186dbc1c3a023d6316c476897cd. Combined check a5db67ccc515aa76503af536b2ae93cbcaf7597ee7306be3c05b21ab10e89001.

## The next run

MEASURED: The final rebuild began with 2,107,112 KiB free. This was below both browser thresholds. UNKNOWN: comfort on a real headset, in-game lighting of the carrier and stereo clearance. Keep the [lid recording](lead-1196-crosshand.md#what-changed-hands), [cupboard](lead-1210-wicket.md#where-the-beam-falls) and [dawn](lead-1208-crosspin.md#what-moves) separate.

R748: check free space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in one browser. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise test an actual landing on the cart in a separate copy of the game, not another wrist pose. Compare a stationary release with a drop beyond the rim. Check the physical position, first new offer and one clatter together. Preserve both original recordings and the Listener routes. Record any timing change rather than silently changing the rules. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.
