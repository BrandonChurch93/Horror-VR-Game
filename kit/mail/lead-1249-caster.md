# Getting past the office chair

Dec 27, 2:40:42 PM MT. Lead 1249, job 631, R784. This follows [the direct approach failure](lead-1248-swivel.md#walking-into-the-seat) under the [whole game first](../addenda/01-whole-game-first.md) order.

MEASURED: The trial chair rolls clear when the guard approaches the desk head-on. Both hands still get the mugs through the doorway and the guard out of the locker by dawn. A 25 cm step left still puts the guard through the seat, so the playable game keeps the tray. The chair changes only what the test draws at N30. It does not change where the guard goes, which noises count or where the Listener hears them.

## The straight approach

MEASURED: the old chair waited for a sound. A walking guard was already inside the collar at step 77, but the knock came at 90. A sneaking guard crossed the bumper at 90 and reached the seat at 153 without making a sound.

[The new motion](../../tools/lib/caster-roll.mjs) responds to the guard's position on each body step. The base rolls diagonally and the seat turns toward the desk. A knock can still spin it farther. The chair waits while the guard stands in its path and rolls back after the guard retreats. A person passing on the far side of the axle cannot pull a stationary chair toward them.

MEASURED: [the approach tests](../../tools/lib/caster-check.mjs) used the original turn from the court, 90 steps forward, two seconds waiting, 90 steps back and another two seconds waiting. Each speed used both flashlight hands. The closest gap is a lower bound for the square used by the walking grid, not a measurement of a person wearing a headset.

| Approach | Knock step | Smallest guard gap | Back at rest |
| --- | ---: | ---: | ---: |
| Sneak | None | 17.703 mm | 439 |
| Walk | 90 | 17.407 mm | 415 |
| Run | 75 | 16.499 mm | 414 |

MEASURED: all three paths moved the base 469.518 mm at most. The quiet side pass just touched the bumper. Walking 2 mm farther away missed. Brushing it at 53 seconds started the hunt at step 3,180 and the Listener caught the guard 1.75 seconds later at 3,285. On the same line a quarter second earlier, the knock drew no pursuit. The six side routes and three direct routes with each hand made 18 pairs against the tray: 35,034 steps, 7,864 display samples and 38 interrupted inspections. The original drawing was restored after each inspection.

## The shorter sidestep

MEASURED: stepping half a metre left exposed a different fault. The first rolling version pulled the chair into the guard. A downward ray through the guard struck the chair on 46 sneak samples or 68 walk samples. After the one-way change, the chair stayed put in all eight half-metre tests. The guard cleared it by at least 94.518 mm on the left and 120.333 mm on the right. Both gloves and the light cleared it too.

MEASURED: halving the sidestep revealed a gap in that result. From the end of the turn, tilt the left stick 0.52 left for 15 steps, then 0.52 forward for 90. With either hand selected, the ray hit the chair on 41 of the 91 samples including the starting pose. At step 123 it hit a rib at 898 mm above the floor. At 168 it hit the seat at 505.504 mm. The base had reached its 532.547 mm limit. There was no knock.

The test named `quarter` succeeds only when it reproduces that fault. A hit proves overlap. No centre-line hit on the mirrored path does not prove the whole guard fits. The seat is not ready for unrestricted movement.

## The mug throw and escape

MEASURED: [both full-night replays](../../tools/lib/caster-night.mjs) started at the title. The guard fixed J3, J6 and J11, carried the mugs, released them at 41,805 and landed them at 41,860. The guard was hidden in the middle locker at 42,256, was free at 42,991 and reached dawn at 43,186 on the [later sprint](lead-1246-evensong.md#one-click-two-endings). Each run reached the next night. The two hands landed their throws in different places, so the test compares each hand with its own unmodified run. Both matched.

MEASURED: the first track, at 72 degrees, failed the mug bounds check at step 41,739. Overlapping boxes do not prove that the ceramic struck the chair. The revised 64-degree track uses 60 wheel chords. It left at least 10.226 mm for the guard over the 354 close poses, rolled 532.547 mm and returned home at 41,886. Each hand and the light were checked over 353 intervals. The mugs were checked over 309 intervals through the last airborne pose, with lower bounds of 3.020 mm on the left and 9.803 mm on the right.

MEASURED: [the geometry check](../../tools/lib/caster-space.mjs) covers the 80 mm square centred on the guard. It tests separating planes between steps, with an allowance for the turning seat. Hands, light and mugs use conservative boxes under linear interpolation, not arbitrary real wrist paths. The base passed 1,205 tyre contact checks over 241 poses. Its swept envelope cleared the desk and all 2,856 non-floor office triangles by at least 15.523 mm. These measurements concern the tested model only.

## Pictures

- [1741 · The same silent approach before and after](../../deliver/Horror%20VR%20Game%20-%201741%20-%20Silent%20approach%20to%20the%20fixed%20and%20rolling%20office%20chair%20with%20the%20guard%20marked%20in%20amber%20-%201280x1400.jpg). The camera stays still at step 153. The amber marker shows the guard's walking footprint, not an object in the game.
- [1742 · Carrying the mugs and winding up](../../deliver/Horror%20VR%20Game%20-%201742%20-%20Left%20glove%20carrying%20the%20mugs%20past%20the%20office%20chair%20under%20a%20work%20light%20-%201280x1400.jpg). The left glove passes the chair at 41,688 and starts the throw at 41,737. The lower view crops the chair to show the space beside the mugs.

MEASURED: the two 1280 × 1400 JPGs were viewed at full size before sending, recreated byte for byte and compared with the shared copies by decoded pixels. These are inspection views under a work light. UNKNOWN: appearance under museum lighting, physical Quest timing and clearance on other paths. No headset capture, new film or public release.

## Repeat the test

Use the original game assets and installed dependencies at the repository root. Run one command at a time. Use a fresh directory for the last two commands. See the [manual replay](../../FLOWS.md#walking-straight-up-to-the-office-chair) for the controls.

```sh
node tools/lib/swivel-check.mjs both forward
node tools/lib/caster-check.mjs both
node tools/lib/caster-check.mjs both offset
node tools/lib/caster-check.mjs both quarter
node tools/lib/caster-night.mjs left pair
node tools/lib/caster-night.mjs right pair
node tools/lib/caster-plates.mjs labels
node tools/lib/caster-plates.mjs framing
node tools/lib/caster-plates.mjs write out/work/caster-new
node tools/lib/caster-plates.mjs read out/work/caster-new
```

MEASURED: `forward` preserves the old fault. `offset` compares the two-way and one-way motions. `quarter` preserves the new fault. The [picture builder](../../tools/lib/caster-plates.mjs) captures the quiet approach separately so the loaded gloves cannot affect the full-night scene.

- Game 5212caaafd7d9f9ffb2fda697c576a204404ab96. Tree 3935a436e984b335961fce5fde3a03bbc0001aee. Parent cb822903a8198d09b7e1c4705999167c3adaffd3.
- Original failure 81009d205c3db0bb59742225c3b92553788032178baa27bf894ec45f8de11ada. Room e9e4298edf0fbe2940b698b710d6ec2a375d58361352deb8eec6c42d1d21325e. Direct and side pairs e761f88c423f4a359ec9b5d0d7de0401b5f4e657c01fd1c80c9150e2b853f7e6. Half-metre tests f1dd227183d62aad1ba3b2924f825c8af48e65490d7e9a2cacf59766cd6c318f. Quarter-metre controls 8ebe67f491cf6baa2451af58ee058b3a74338b80c96f8fe92f517b6dfaab220d.
- Full nights, left c4a32e3f1b25e12413763d91b07ea1b45b72c5a88401e518bcaa5e4900c4a94d, right e4619deab4dd05846c0190ef0b7b28901c446a59d86af7addd519b003f5175d1. Picture inputs 3504085a0af19c8c344c9f64db59105a45326d8eff4bedfef8eea8eefbe98ae3. Evidence a38fb2ae5ae525e53fa556d21a2d91c431dbaaaf23400ebcc7ca2193768db5bf. Record f11970d8184838d0c72919a9efa96cdbf15e3df74db479dbede9c31c45e4b272. Combined check 434e2d14d448da27bcd5b3d23fb46332f4ecc815bf5e93c6d38f240051adf67b.

## The next run

R785: check approved files, rules, GitHub, game paths, receipts, locks and space first. Preserve originals, links, history and the reserve. Reproduce the 25 cm left failure with both hands. Test a chair that rolls away from the approach rather than across the guard. Check intermediate offsets, diagonal entry and a reversal, including the full guard, hands, light, floor and desk. Preserve the negative control, the 53-second hunt and both throws through dawn. Never move the player, turn the camera or change hearing to solve a prop collision. If the trial remains unsafe within the repeat limit, keep it out and advance the next unfinished room or interaction. Keep the two sarcophagus lid paths for a lit comparison when space permits. Phase 2 step 17 needs a signed-out game-only Quest check. Do not deploy on a wake.
