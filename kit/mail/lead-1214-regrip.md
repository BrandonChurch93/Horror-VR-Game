# The second squeeze at the cleaning cart

Dec 26, 5:38:20 PM MT, lead 1214, R749. MEASURED: The bottles stayed on the cart until the controller moved. Releasing them one movement step later turned a harmless clatter into a hunt. The change is not in the [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). The new glove can fall more than 30 cm behind the tracked hand. The game still uses the box.

## Pictures

Read from top to bottom. The first three sheets use inspection cameras and work lights. The last uses the depth of the room and the Listener stand-in from two eye positions. These are controller replays, not game lighting or recordings from a headset.

- [1626: the left hand](../../deliver/Horror%20VR%20Game%20-%201626%20-%20Left%20glove%20taking%20the%20bottles%20again%20before%20and%20after%20the%20fix%20under%20a%20work%20light%20-%201280x2100.jpg). The fist is empty at step 1090. The next two rows compare the same squeeze at 1100. In the previous test the bottles jump to the hand. Here they stay on the cart.
- [1627: the right hand](../../deliver/Horror%20VR%20Game%20-%201627%20-%20Right%20glove%20opening%20closing%20and%20lifting%20the%20bottles%20under%20a%20work%20light%20-%201280x2100.jpg). Open at 1095, closed at 1100, then lifting at 1138. The base is 1 m off the floor for the first two views and 1.235 m in the third.
- [1628: a bad withdrawal](../../deliver/Horror%20VR%20Game%20-%201628%20-%20Glove%20lag%20during%20a%20fast%20sideways%20withdrawal%20under%20a%20work%20light%20-%201280x2100.jpg). The first two views show step 1080 during the first drop. The carrier is in exactly the same place. The drawn left wrist is 13 mm from the controller in the earlier test and 309 mm away in this one. It has returned in the bottom view, eight steps later.
- [1629: three outcomes at 58 seconds](../../deliver/Horror%20VR%20Game%20-%201629%20-%20Listener%20stand-in%20at%2058%20seconds%20after%20two%20releases%20a%20step%20apart%20in%20stereo%20depth%20-%201280x2100.jpg). Top: early release and one extra step back. The Listener is still on patrol, behind the room geometry in both eyes. Middle: later release and a stop. It is searching by the cart. Bottom: the same later release followed by that extra step. It has caught the guard.

## Taking the handle again

MEASURED: The [previous trial](lead-1213-setdown.md#what-still-fails) solved the landing but let the carrier jump 204.142 mm on the next high squeeze. The [new grip](../../tools/lib/regrip-joint.mjs) starts where the bottles landed. The controller has to travel before the base moves. Holding still or repeating the same short movement cannot pull the carrier higher and higher. This acts only on the upright load already returned to the cart, not a floor pickup, first pickup or sideways load.

The [test copy](../../tools/lib/regrip-copy.mjs) uses that location both to draw the carrier and to start a throw. The hand that the player sees can move to fit the handle, but that adjustment is never an input to reach or throw speed. The release still goes through the original landing and sound rules. The [inputs](../../tools/lib/regrip-input.mjs) change just the controller samples, not the guard, item or creature state.

MEASURED: On the normal retry, the guard let go at 1072 and squeezed again at 1073 while the bottles were falling. They landed at 1083. The offer returned, but the closed fist stayed empty through 1090. The hand opened at 1091 and took the handle on a fresh squeeze at 1100. The base stayed at 1 m until the lift started at 1121. The old grip took over at 1155, and the base reached 1.594142 m at 1162. The jump at pickup measured less than 0.002 mm in all nine routes with each hand.

MEASURED: These are movement steps at 60 per second. The game checks noises every 15 steps. Every release that landed made one clatter. Three second drops reached an earlier check, with the same results in both hands.

| Second release | Let go | New landing | Previous clatter | New clatter |
| --- | ---: | ---: | ---: | ---: |
| Immediately after the new grip | 1101 | 1101 | 1125 | 1110 |
| After a short lift | 1175 | 1183 | 1200 | 1185 |
| After lifting and lowering | 1205 | 1212 | 1230 | 1215 |
| After the full lift | 1175 | 1195 | 1200 | 1200 |
| During a swing | 1140 | 1161 | 1170 | 1170 |

## When the Listener turns

MEASURED: The [second replay](../../tools/lib/regrip-wake.mjs) starts at the title and puts the second drop on either side of a noise check. The only difference within a pair is one grip sample at 3285. The guard takes the bottles again at 3284. In the old trial they fall from the raised hand, landing at 3296 or 3297. Both clatters reach the Listener at 55 s, when it can start hunting.

In the new trial the carrier is still on the cart. Letting go at 3285 registers the clatter at 54.75 s, while the Listener is still on patrol and cannot yet hunt. Letting go at 3286 sends the same clatter at 55 s instead. The Listener hunts the cart and then searches there. No change to its hearing, travel or wake time.

| What the guard does next | Let go at 3285 | Let go at 3286 |
| --- | --- | --- |
| Stop | Patrol through 68.75 s | Search ends at 67.5 s, no catch through 68.75 s |
| Ease back for one more step | Patrol through 68.75 s | Caught at 58 s |
| Sprint | Caught at 60.25 s | Caught at 58.5 s |

MEASURED: The extra movement was one stick sample at 0.42 on step 3451, or 16.7 mm here. The game checked the footstep at 3465. The catch registered at 3480. Picture 1629 shows draw 3481, the first draw after that check. The top and bottom rows have the same guard position and gaze. Only the timing of letting go changed. These outcomes describe this route, not a safe distance or a general way to evade the Listener.

## Where the glove falls behind

MEASURED: With the hand still above the carrier, the displayed left wrist was 207.362 mm from the controller at the new squeeze. Pulling out sideways during the first drop made it worse. The glove followed the top ring instead of following the player. The largest separation was 309.435 mm on the left at 1080 and 253.466 mm on the right at 1081. At 351 mm sideways the grip missed. The offer came back at 1093, but taking it still required a fresh squeeze at 1132.

MEASURED: The [contact checks](../../tools/lib/regrip-check.mjs) found no penetration at the sampled poses. Per hand they covered 10,771 movement steps, 3,067 draws and 723 rule updates. The detailed contact sample included 515 held and 626 free poses, including 175 in the air. The physical point and the drawn base agreed within 0.002 mm. That says nothing about contact between draws or comfort. The [older tipped-cart offset](lead-1212-trestle.md#where-the-release-fails) remains open too.

## Repeat the check

Run from the project root with Node 20.20.2, installed dependencies and museum data. Run the commands separately under the disk guard. Use a fresh folder for the write and the same folder for the read. The [removal test](../../tools/lib/regrip-interrupt.mjs) removes the visual layer mid-draw and compares it with the same physical replay without the layer. The [cart picture script](../../tools/lib/regrip-plates.mjs) is distinct from the [Staff locker script](../../tools/lib/regrip-stills.mjs).

```sh
node tools/lib/regrip-check.mjs
node tools/lib/regrip-interrupt.mjs
node tools/lib/regrip-wake.mjs
node tools/lib/regrip-plates.mjs labels
node tools/lib/regrip-plates.mjs write out/work/compare-regrip
node tools/lib/regrip-plates.mjs read out/work/compare-regrip
```

MEASURED: 23 isolated grip cases, 18 paired pickup routes, 46 unchanged controls, the earlier Listener routes and 24 runs around the first active noise check. Removing the visual layer in 14 tests restored 1,412 matching draws including the removal draws. Eight sessions supplied twelve views. Rebuilding the four JPGs matched the originals byte for byte, and the signed copies decoded to the same RGB values.

| Check | SHA-256 |
| --- | --- |
| Grip cases | `a73d10b157aaba7a910da193e2d495b6ff7b9974158868460b3f87e94168708c` |
| Left hand | `4ec74342d7eeb0f80af5b889c907dcf5156f1d9b7211e026a64ee5b43989afcb` |
| Right hand | `28eb36a1b2938e88293218b88594b86b6474b37a94324b7618c6da521a8e9d01` |
| Earlier routes | `dfa147e4ada52658bac584cd8775c157377c511b41717ebede910f60dfec2e58` |
| Removal | `8ee6204db2804145ae5300040cc187ad8807d1927bca87b7770b00efb6c54a7e` |
| Listener timing | `0a4fd9fc1ac67a67a0b9d8df767c53b7511093002d0e4ec62fee2c681960808f` |
| Picture record | `c6071f36dfe8e7926ce8b22b1f8e96e63568e161d5bcd22f4caf85292c27ac49` |

## The next run

MEASURED: The final rebuild started with 2,110,432 KiB free, below both browser thresholds. UNKNOWN: served revision, signed-out Quest access, headset speed, tracking comfort and the appearance of this grip in the actual game light. The [paired lid recording](lead-1196-crosshand.md#what-changed-hands) remains first when space permits.

R750: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in one browser. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise isolate the open glove crossing the end of the handle on a fast sideways withdrawal. Compare both wrists against raw tracking on each step and check the stationary high grip too. Keep the throw inputs, reach, missed squeeze, one clatter per landing and the two Listener timings. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.
