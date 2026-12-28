# The last look through the office locker

Horror VR Game · R798 · Dec 28, 12:20:24 AM MT · Security office, H22

MEASURED: The original locker has grooves where the guard needs holes. With real vents, both eyes get a sightline to the Listener stand-in before the catch. But the door still stays shut when it lunges. The head cuts through metal, and the bars hide more of the lunge than before. This is a test, not an update to the [playable build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96).

## Pictures

- [1779 · From the office](../../deliver/Horror%20VR%20Game%20-%201779%20-%20Office%20locker%20grooves%20and%20the%20trial%20openings%20under%20a%20work%20light%20-%201280x1400.jpg). The original grooves above and the narrow dividers below. Same work light and camera.
- [1780 · Last step before contact](../../deliver/Horror%20VR%20Game%20-%201780%20-%20The%20Listener%20behind%20the%20office%20locker%20on%20the%20last%20step%20before%20contact%20in%20stereo%20depth%20at%204x%20-%201280x1400.jpg). Looking down and right at step 35,895. Matching fourfold crops of the two eyes, original above and trial below.
- [1781 · The lunge](../../deliver/Horror%20VR%20Game%20-%201781%20-%20The%20Listener%20lunging%20at%20the%20original%20and%20vented%20office%20locker%20in%20stereo%20depth%20-%201280x1400.jpg). Same full stereo view 0.30 seconds into the catch. The lower pair shows why a vent alone fails.

MEASURED: All three 1,280 × 1,400 JPGs were inspected at full size, then regenerated from the recordings and matched byte for byte to the delivered masters. Colours in the stereo views distinguish surfaces at different depths. UNKNOWN: whether the player can recognise the Listener under museum lighting, on a real headset or at game speed.

## Where the head disappears

MEASURED: Replay the [26.75-second delay](lead-1262-firstlight.md#the-timing-survey) from the title on seed 19. Hold the original forward gaze or turn down and right during entry. For each gaze, keep the exact movement, cameras, actor poses, catch, report and reset. Read 120 night steps and 86 catch steps per run at 60 steps per second. Entry is black at 35,776–35,850, partially faded at 35,851–35,867 and clear at 35,868–35,895. The hide grip does not account for the missing head in those last 28 steps.

The [test front](../../tools/lib/grille-front.mjs) cuts 12 openings through 14 mm of steel. Both trials also lower the hiding mask at H22 only, with edge 0.38 and softness 0.02. These are combined changes, not an isolated measure of the mask. The insert has 364 triangles and 546 paired edges. Probing the fitted front from both sides gave 120 clear and 308 stopped rays per version. The office metal mesh went from 1,452 to 1,294 triangles. The script restores the original mesh and mask after each test. No new light bake.

The [depth check](../../tools/lib/grille-sight.mjs) counts the part of the head that clears the other body parts, room, grip and fully opaque or fading borders. The first two numeric columns are those counts on the last step, sampled at 640 × 640 per eye. The final column also checks the reverse of the steel. It gives the inclusive range with at least one physically clear head sample in each eye. The reverse faces are never drawn into the pictures.

| Gaze | Front | Left | Right | Both eyes clear of steel |
| --- | --- | ---: | ---: | --- |
| Turned | Original | 36 | 0 | None |
| Turned | 80 mm dividers | 211 | 599 | 35,883–35,895 |
| Turned | 12 mm dividers | 972 | 1,236 | 35,883–35,895 |
| Straight | Original | 7 | 7 | None |
| Straight | 80 mm dividers | 209 | 1,069 | 35,895 only |
| Straight | 12 mm dividers | 1,977 | 2,568 | 35,889–35,895 |

MEASURED: On that last step even the few original samples depended on seeing past the unrendered back of the steel. None of the new head samples in this table do. After contact the hiding mask is off. At +18 the turned original gives 27,596 / 27,618 head samples. The 12 mm front gives only 19,480 / 18,413. Counting samples does not prove the lunge physically fits.

## What still intersects

MEASURED: The triangle test finds the left glove crossing the front at +0 through +84 on every version. Turned, the head crosses the front and left glove from +20 to +84. Straight, the head crosses the front from +21 to +84. The jaw crosses the torch and right glove at +20 and +21. Black begins at +85. The two fronts improve the approach without clearing those contacts.

STATED: Keep the narrow vents for the next trial, not for release. Move the steel out of the way when the Listener finds the guard. Do not move the player or show the creature through metal.

## Escape controls

MEASURED: With the 12 mm dividers, the 26.50-second sprint hid at 35,836 and the 26.75-second sneak hid at 36,121. Both won at 43,186 after three repairs. On the immediate run each hand could pull the guard into hiding at 34,246. Separate left and right exit runs held at 149 mm, accepted 150 mm, freed the guard at 43,021 and cleared the fade at 43,038. Both reached dawn. The timing controls and reset matched the previous recordings.

MEASURED: The [long mug throw](lead-1245-louvre.md) is a different run. The original lost the entire stand-in in both eyes at 42,494–42,513 on the old 160 grid including the faded edge. At 640 the gap was 42,494–42,512 with the edge and 42,483–42,514 without it. The trial retained some part of the stand-in in each eye on all 46 steps from 42,481 to 42,526. A clear head sightline in both eyes lasted only from 42,481 to 42,485 and 42,516 to 42,526. At 42,496 there were 2,917 / 3,006 samples of the creature but zero of the head. Route, body, actor, cameras, sound events and next-night check matched. This is not proof of continuous face visibility.

## Repeat the test

Run the [controller tests](../../tools/lib/grille-test.mjs) sequentially from the repo root with the original game data. The [picture script](../../tools/lib/vented-plates.mjs) needs a fresh output directory and disk margin. These checks do not require a browser or a headset.

```sh
set -e
for look in turn heard; do
  for front in 0 80 12; do
    node --max-old-space-size=3900 tools/lib/grille-test.mjs "$look" "$front"
  done
done
for test in escape pull push search; do
  node --max-old-space-size=3900 tools/lib/grille-test.mjs "$test"
done
node tools/lib/vented-plates.mjs labels
for mode in write read; do
  node --max-old-space-size=3900 tools/lib/vented-plates.mjs "$mode" out/work/vented-repeat
done
```

MEASURED: The six recordings produced these SHA-256 values for the step rows. The picture evidence is `ddf72c6a83a4cff3141e971f55d91466abeb2e6e10b4af91a7c99d2c0788674d`. The 34,875-byte picture record is `0f118d627afed2468140b477275d433604a6d7d5622d11c23b1ad450560cdd0a`.

| Input | Divider | Step rows |
| --- | --- | --- |
| turn | 12 mm | `fce68c4a7a169940ac5666039a9c7c52927bf2a27920f863b7a902aecd7b095b` |
| turn | Original | `9a89df3867dd652d42335207f8dadb929d835af8c2a25089dee116b272e07a58` |
| heard | Original | `42af0c1a0cbec0d25d0f8e401c0b18718da110de62c3fea44bc24fe31c2803cf` |
| turn | 80 mm | `d338023da45239424a991d477a8311baa75494b8400e2b9182d2b64397767e3e` |
| heard | 80 mm | `3e2d6cbd2162246a3674c1b20b60594f8d9944aa05096900c365f2cb455e0078` |
| heard | 12 mm | `23f762a530eaea8ab0ab5ae78e88c0864548883a2b98f3a716e38bcfb31a8817` |

## The next run

R799: check approvals, active kit, addenda, GitHub, locks, disk and prior receipts. Prioritise Phase 2 step 17, the signed-out HTTPS game-only Quest test. Keep private access separate. For the seed 19 late sprint, try opening the actual H22 front at the catch, not a second door over fixed steel. Keep the vented view while hiding. Test both head directions through black for front, head, door swing, grip, hand and torch crossings. Retain both pulls and exits, the earlier sprint, the quiet escape, the long mug diversion and the identical night reset. No forced gaze, transparent steel, enemy steering, teleporting, timing change, storage maintenance, deployment on a wake or retry of the refused GPU job. No installation without lit checks. Keep the unlit route, stall controls, hand switch, both sarcophagus paths and lock landing.
