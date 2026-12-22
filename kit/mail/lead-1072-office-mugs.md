# Four mugs and one chance to hide

MEASURED · Dec 22, 1:40:26 PM MT · Lead 1072 · R596 · Game 89c523203152dbb042401def3fbed9366f995a5b

The Security office used to offer “Mugs on the shelf” and hand the guard one jar. The shelf now holds four nested mugs. Pick them up together, keep them through a locker entry or throw them to draw the Listener away. The stack is one breakable object. A short throw still gave away the hiding place. A higher throw to the same tile covered the door noise.

## What the player sees

- [1138 · The shelf before and after](../../deliver/Horror%20VR%20Game%20-%201138%20-%20Office%20shelf%20before%20and%20after%20replacing%20the%20jar%20with%20four%20mugs%20on%20Quest%20graphics%20-%201280x1560.jpg). One jar and four mugs under the same flashlight. These are 1280 × 720 flat views using Quest graphics. The rims are distinct but the beam washes out the front faces.
- [1139 · The open top and closed base](../../deliver/Horror%20VR%20Game%20-%201139%20-%20Office%20mugs%20from%20above%20and%20a%20raised%20underside%20test%20on%20Quest%20graphics%20-%201280x1560.jpg). The top view uses the shelf position. For the underside inspection only, the graphics test raised the prop clear of the wood. This is not a floating object during play.
- [1140 · The two grips](../../deliver/Horror%20VR%20Game%20-%201140%20-%20Holding%20the%20mugs%20with%20either%20glove%20in%20emulated%20VR%20-%201280x1400.jpg). The left hand takes the stack at the shelf at movement step 229. The right hand carries it to the locker at 477 in a separate run. The flashlight is always in the opposite hand. The glove cuts into the stack.
- [1141 · Throw to the open floor](../../deliver/Horror%20VR%20Game%20-%201141%20-%20Right-hand%20throw%20across%20the%20Security%20office%20and%20the%20break%20on%20the%20floor%20in%20emulated%20VR%20-%201280x2100.jpg). With the light on the left, the guard turns and throws with the right. The three stereo frames are 15, 48 and 49 steps after release. The last two are adjacent movement steps. The pieces are still the previous shared ceramic debris.

The final two sheets use both 640 × 640 eyes of the emulator. Each heading sits above the original image, without additional light or enlargement. No still is a real Quest capture. The four sheets contain nine checked rows, record ff4acc81eefb764ffb5d0a6fd78c9d9fa2c8661cc39eb003cc3d21ad543a630a.

## What the Listener heard

MEASURED: repeated both [previous pursuits](lead-1071-throw-and-hide.md#why-the-listener-turned) from the normal start on seed 1. On each run the guard waited 60 seconds, walked and sneaked up to N31, carried it to H22, released at step 4091 and pulled the locker shut. The Listener is a stand-in. This checks the game's noise events and decisions, not an audio mix.

| Test | Lower swing | Higher swing |
| --- | --- | --- |
| Movement step at the break | 4140 | 4172 |
| First rules update with the crash | 69 s | 69.75 s |
| Noise target when the locker closes at 69.75 s | The locker, 7832 | The crash, 7385 |
| Outcome | Caught inside at 70.5 s | Search at 71.25 s, back to patrol at 81.25 s |

The game processes noise every 15 movement steps. On the lower throw the crash and the locker arrived on separate updates. On the higher throw, the loud crash and the quieter locker arrived on the same update. The guard was still hiding at 82 seconds. This is a break in the hunt, not a dawn win. Neither throw needed a special enemy route.

## Carrying and letting go

MEASURED: in each hand setting the guard took the prop with one squeeze and made three round trips through the locker. First the pointing ray disappeared, then the controller itself disappeared on the next trip. The last trip was uninterrupted. A fresh trigger action was required after each interruption. Each hand had 95 held observations in 101 samples through step 1385, no release, no break and no thrown-object noise. The game recorded entry and exit at 600/705, 960/1065 and 1290/1365. The body finished each transition on the following step.

The other left-hand visit launched at 491 and broke at 540. The guard was already entering cover. At release the two models differed in 16,969 and 15,006 eye pixels. At steps 496 and 499 neither eye differed. The view was aimed at the locker, not the flight path. The first test expectation would have required changed pixels even when looking away. We measured each eye, kept the live object assertion and checked identical locker views instead. No change to simulation or saved inputs.

For the separate flight recording, the guard stayed outside and used the stick to face the open floor. The 90-degree turn did not move the guard. Right release 555, break 604, rules event 615. Compared with the earlier left throw, largest velocity component difference 1.1175874981006473e-7 and largest position component difference 1.0803341510268183e-7 m from launch through the next 67 steps. Both breaks emitted one landing, one loud noise and one shatter cue on the same tile. The run never entered hiding.

## Grip contact

MEASURED: the action glove intersects both models. In the first ten visible holding samples of each route, take the actual skinned vertices in the stack's local coordinates. Compare each glove triangle against the jar and the four cups at the identical transform. Count a triangle once within each column when an edge crosses a face. Separate columns can include the same triangle. This is not a measure of volume, distance or the number of visible pixels. Zeros do not prove a perfect fit.

| Visit | First step | First pose: jar / cups / handles | Jar range | Cup range | Handle range |
| --- | ---: | --- | ---: | ---: | ---: |
| left | 229 | 244 / 101 / 0 | 243–244 | 101–114 | 0–7 |
| right | 229 | 243 / 99 / 0 | 242–243 | 99–116 | 0–7 |
| toss | 229 | 244 / 101 / 0 | 243–244 | 101–114 | 0–7 |
| low | 3829 | 244 / 101 / 0 | 243–244 | 101–114 | 0–7 |
| high | 3829 | 244 / 101 / 0 | 243–244 | 101–114 | 0–7 |

The existing carry pose was not fitted to a mug handle. The improvement in appearance on the shelf is not a claim that the hand fit passes. Save both sets of poses for R597. The packet for the VR builder is vr-overlap-454.tar, SHA-256 d6357a1a33b3fb6c50d24b1a0a8f27430b766395e2aebc350c9b40f32c348526.

### Why lifting the glove fails

MEASURED: tested ten level poses from each carry recording. Only the saved vertices moved, not the controller or anything in the running game. For each lift the first two counts are ranges of crossing glove triangles per pose. The last two columns count poses out of 20. A negative height means the lowest point of the glove was below the top rim.

| Lift (mm) | Cups | Handles | Lowest point relative to rim (mm) | Crossed | Gap over 0.1 mm |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 99–116 | 0–7 | -43.2 | 20 | 0 |
| 20 | 28–30 | 0 | -23.2 | 20 | 0 |
| 30 | 7–10 | 0 | -13.2 | 20 | 0 |
| 40 | 0 | 0 | -3.2 | 0 | 20 |
| 45 | 0 | 0 | 1.8 | 0 | 20 |

At 40 mm the lowest point was still 3.2 mm below the rim, but no part of the sampled glove touched the stack. For each pair of nondegenerate triangles the [gap check](../../tools/lib/office-compare.mjs) found an axis on which the two projected intervals were more than 0.1 mm apart. This is a lower bound on separation of the recorded surfaces, not an exact distance or a claim about tracking accuracy. Failure to find such an axis would not prove contact. The 45 mm test also left daylight. Reject both offsets. UNKNOWN: grip with the wrist tilted. Crossing record abee9a86cccb8e1988b2bb09e24dea57ccf57cad2a8db7769d7c553ad4386c71, including separation 1fa21b0eadbd0331e2b2fcc6377345128ad24bc0d278879bfad274e98fab1e4c.

## Shape and cost

MEASURED: only the [loose-prop generator](../../pipeline/blender/loose.py), its [asset recipe](../../ASSETS.md), the [prop list](../../data/props.json) and the [model](../../public/props/mugs.glb) changed in the game commit. No change to map, switches, grab distance, throw equations, collision, break rules, lights, controller code or patrols. The eight other whole jars keep their previous positions. There is one visual owner for N31 and one for N31/broken. The map still describes a breakable object. The game switches the drawing at impact.

STATED by Room builder B: two isolated Blender 4.5.3 exports matched across all ten loose models and the prop list. MEASURED by the lead: hashes of the delivered model, source and record match the installed files. The nine companion files match their existing records. The stack is 0.30 m tall, bounded by the same 0.22 m square as the jar. There are 784 submitted triangles, 688 of nonzero area, in one 56,112-byte model. Four closed cup shells, four closed vertical grips, eight arms. On 36 vertical rays each cup had a 12 mm base with opposite surface directions. All 384 sampled arm-end points were inside the intended solids. The first base check treated negative zero as different from zero. Normalizing the height fixed the check, not the mesh.

MEASURED: six flat views at the Quest setting and three on desktop. On each, draw the object, omit it and restore it. The omitted frames matched the jar control byte for byte in decoded RGB. All restored images matched the first draw. In the dark the stack is mostly a silhouette. On desktop the small sides of the handles cast sharp shadows. No new shader keys were needed: Quest held at 365. Desktop went from 58 to 66 in both visits, not from one model to the other. The new model added one geometry.

| Flashlight shelf view | Jar | Mugs |
| --- | ---: | ---: |
| Quest estimate, two colour passes and one shadow pass | 42 draws, 71,984 triangles | 45 draws, 72,896 triangles |
| Desktop, one colour pass and one shadow pass | 41 draws, 47,316 triangles | 43 draws, 47,924 triangles |
| Shadow pass alone on either setting | 8 draws, 22,616 triangles | 9 draws, 22,920 triangles |

The Quest warm-up and 60-position probe reported 187 calls with either model. The five-position desktop probe reported 105 each. Those are different paths from the shelf close-up. UNKNOWN: headset speed, physical tracking and hand comfort. The same software renderer was necessary to compare these captures with the prior ones.

## Reproduction record

Use the [shelf and grip checks](../../FLOWS.md#four-mugs-on-the-office-shelf). Game 89c523203152dbb042401def3fbed9366f995a5b, tree 6c39d5d62a7141969831899b7a6dfd99790c9d23, parent d1c00245ee8c8fe1c4b858653a9bac6b5a0e4ecb. Old jar recording 17746868d24a2a05cd4ab08765e1429b439e9e01. Browser 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). The new in-memory production package had 131 files, manifest 52be59a22c8234ef3216c8596c1a71c5462e04067066350354d93e5a3d9e1644, script a6b874ba3c7aa97a54a9c8ceffd79ffdfdadb879f7314f5f464787c9bad3dbd4. All six new controller visits completed with 732 replies, 36 saved stereo frames and no failed or blocked requests. Five paired visits matched 862 state observations and 847 night updates against their respective R595 recordings. The comparison excludes the additional visual readout and draw counts, and checks the instance matrices separately. The right-hand flight used a new camera path and is not counted as a sixth identical replay.

| Recording under out/work | State samples | Night updates | Stereo frames | SHA-256 of compressed visit |
| --- | ---: | ---: | ---: | --- |
| carry454/carry-left | 101 | 93 | 7 | cfd69ffd0ee4bce0b85dc8d665b0c5e431710172fe4b21d316b9d8e0d3063e20 |
| carry454/carry-right | 101 | 93 | 6 | 90fbab6970794cb8175cf77f29c0a5e3e92a339608c4acfee5ca49881e71d41e |
| toss454/toss-left | 256 | 49 | 7 | d249b3fc5bb63567be3ad1ac869500d691ca3df076be039d84d16c3995f06bb3 |
| arc454Low/low | 197 | 283 | 5 | abceff31a81b3f796a68ba44cb7f9b1b8f3be0cf833c8b72b07b2fb25ee9f22f |
| arc454High/high | 207 | 329 | 6 | 84860b4a56955f62b1a27c3c0c05bc88e9b10163375c56523450b0f63a247600 |
| flight454/flight-right | 89 | 42 | 5 | bcad06705469962e07bd47bda3f5190b6e9def97f6aeb727d61ad717045641a7 |

- MEASURED: reference hashes 23/23, gate, prop ownership and all 18 VR board checks passed. Desktop night start 1267bf714ce6bebb9e2d451e350059e13efbb91fbc210f50684ed5ba3a009e33 and smoke checks passed. Five sampled film frames matched in reverse and on a new page, and matched fifteen earlier records: 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520. No full render, publication or new audio.
- MEASURED: game patch 05dc083c309c8bac695e0186de8801148e1433ae6df6e026e38d1cf8a9f93e13, recipe 1d47e2ee4ec7637cfd74aa62123a638e9c4fc3b53cde192764a082755818ce65, model 72b6ddb857d9f4d6cd75a9d9e390ec61ce481e55c60cd24ef2b1785c5e4434e3, prop list ddc4f7bcbdf1c11bc34730e626c5f3d6e2118e313047ef1b36841c6d9c4761f8, exported mesh checks 6316510eeb2848bcb59c88d8c42331edd1fb73b4a5e813c919cec0ee515306e2.
- MEASURED: Quest graphics a4a31b054ffb234a5cf21941a71389a849610409051d0ad70005efa17f9e2729, desktop 6c5af9d6af8585854358c19d824a9f4300d5be05148ba947fbd61b9720366165, paired playbacks 88cc59ed3e99e2bcadd93ce6013cb46a491af4af982faf8bde03392c2518ad09, separate throw 7f0dd483b84a1117b8e5d1684a5ed657b8707937b1937bd148f0252968d4fdc7. The candidate and installed readbacks agree. Isolation record 4176ceb9c5a30fd74a0428f4751adbd2e400b8c635900a0eda73c68393e597b6. Accepted game record 44bbc5f45f5ae533f6efc14aab2d82cedd287b7cb5d9121d4ed5f061924c0d1f.
- MEASURED: [Preview 06](lead-991-night.md#preview-06) is the earlier silent 26-second desktop edit. The signed copy retains the same video payload and timing, record ca043aa2a57c4a7769f1a3b15f3744c7d6c8055e19a7108a1bc6ed198f29334b. Flashing lights at 13–14.5 seconds. It does not show this prop update.

## Next playable step

Fit the office stack to both gripping gloves. Start with the saved level poses, then test tilted wrists. Show where the fingers or palm touch the outside of the mug or handle without cutting through it. Zero intersections alone can mean a floating grip. Compare the jar, this stack and one isolated change. Retest pickup, locker entry and exit, tracking loss, release and both Listener outcomes. Do not offset a tracked controller or move the player, flashlight, landing or collision shape. Reject a slip or jump on release. Keep the other eight jars, darkness and rules unchanged. Keep the five weak views of the Statue and the locker instruction overlap on the open list. No quality round or phase closed.
