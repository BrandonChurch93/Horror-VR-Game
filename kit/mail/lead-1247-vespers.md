# Looking left on the sprint into the Lobby

Horror VR Game · R782 · Dec 27, 1:19:49 PM MT · Security office and Lobby

MEASURED: Looking straight ahead left the Listener outside both views at the Lobby doorway. Turning left with the right stick while steering with the left put its head in both eyes 1.433 seconds before the catch. The earlier sprint still ended at 5:59 AM. Starting the sprint one step later still carried the guard through to 6 AM. Both hands gave the same outcomes. The new work is a repeatable input sequence, a check of both eyes and a [manual play sequence](../../FLOWS.md#looking-left-on-the-sprint-into-the-lobby). There is no automatic look, teleport, change to the Listener or update to the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96).

## The two sprints

MEASURED: replay the [same night](lead-1246-evensong.md#one-click-two-endings) from the title. On seed 19 the guard fixes the Workshop, Armour hall and Security office faults, throws the mugs through the doorway and hides in the middle locker. The grip still holds at 149 mm. The push registers at 150 mm. The guard is free on step 42991 and the fade clears on 43008. The flashlight and tablet stay off.

Start the turn while still sneaking. The right stick turns left at 90° per second on steps 43036–43095, rests for 30 steps and turns back on 43126–43185. The left stick rotates with the turn to keep moving toward the doors. The two recordings have identical axes, poses and grip events. Only the sprint click moves by one step. Both use the normal smooth turn. The input calculation does not read the Listener or correct the guard’s position during play.

| MEASURED · 60 movement steps per second | Earlier sprint | Later sprint |
| --- | ---: | ---: |
| Left stick click | 43080 | 43081 |
| First rule to hear the sprint | 43080 | 43095 |
| First movement step back in hunt | 43081 | 43096 |
| Office threshold, D21 | 43132 | 43132 |
| Movement steps from cover | 150 | 195 |
| Travel | 5.60 m | 8.55 m |
| End of play | 43141 | 43186 |
| Report, all three faults fixed | Caught at 5:59 AM | Survived to 6 AM |

MEASURED: the game ignores stick components below 0.15, so simply rotating the movement stick would lose one component near an axis. The [recording](../../tools/lib/vespers-input.mjs) keeps the original tilt and chooses the closer usable direction there. At the doorway the straight controls crossed at z = 37.5 m and both turned paths crossed at z = 37.502779 m. The largest separation of a turned path from its own control was 8.296 mm on 43137. The paths were close, not identical.

The [replay](../../tools/lib/vespers-run.mjs) compared each footstep, hearing decision, mode and contact check against the matching straight control. The rules run every 15 movement steps. With the earlier click the Listener heard the sprint one rule earlier, even though both guards were running on 43081. The turned loss had a direct gap of 0.757648 m at the last rule, 43140. The 1.916407 m between the displayed roots at the start of the catch is a different measurement. On the later run dawn arrived 0.520936 m short of the planned stop. The report, chain outcome and fresh Night 2 matched the corresponding straight run with either hand.

## When the head enters and leaves

MEASURED: the [continuous test](../../tools/lib/vespers-window.mjs) starts when the locker exit fade clears. It checks every 640 × 640 eye pair in the left-grip replay through 0.30 s of the catch or the last free stride before dawn. That is 152 pairs on the earlier run and 178 on the later run. The first 72 pairs match. Each interval includes both ends. For the catch the step label continues advancing with the lunge, even though movement has stopped.

| MEASURED · samples surviving the depth test | Earlier sprint | Later sprint |
| --- | --- | --- |
| Head in left eye | 43054–43159 | 43054–43172 |
| Head in right eye | 43055–43159 | 43055–43171 |
| Head in both | 43055–43159 | 43055–43171 |
| Consecutive pairs with head in both | 105 | 117 |
| Head in only one eye | 43054 | 43054, 43172 |
| Head at a view edge in either eye | 43054–43058 | 43054–43058, 43165–43172 |
| Smallest head counts while in both, left/right | 571/469 | 417/164 |
| Any part of the Listener in both | 43054–43159 | 43054–43176 |
| Whole Listener outside both views | 43008–43052 | 43008–43052, 43177–43185 |
| Head projected but completely blocked in an eye | none | none |

MEASURED: the first head samples were in the left eye alone on 43054. At 43055 the displayed turn was 28.5° left, with 750 head samples on the left and 469 on the right. The hunt had not yet resumed. On the earlier run the head stayed in both eyes from there through the last checked lunge pose. The 1.433 seconds before contact include the approach before the hunt, not just pursuit.

On the later run the head reached the edge on 43165. On 43171 there were still 721 left and 164 right samples. On 43172 only the left eye had any, 142. Some of the body remained in both eyes through 43176. By 43177 the entire stand-in was outside both views as the guard turned forward. This is a loss of view at the edge, not a wall hiding a projected head.

UNKNOWN: recognition by a player in the dark, clarity near the lenses, comfort, headset timing and how easy the turn is to perform. One sampled point can put a head inside a view without making it recognisable. The result is not a visibility pass, an instruction to steer the camera for the player or a reason to change the enemy.

## Pictures

MEASURED: the [picture replay](../../tools/lib/vespers-plates.mjs) checks 25 moments, including the straight controls and a separate check at the cut to black. The 17 turned moments inside the two continuous windows agree with those windows. Nine rows are shown here, one straight and eight turned. Each row keeps both full eye views. Blue marks the Listener stand-in for this depth check only. It is not an outline in the game.

- [1735: The doorway](../../deliver/Horror%20VR%20Game%20-%201735%20-%20The%20Listener%20at%20the%20Lobby%20doorway%20with%20and%20without%20a%20stick%20turn%20in%20stereo%20depth%20-%201280x2100.jpg). All three rows are step 43132. With no turn the head count is 0/0. Looking left it is 3,253/3,267 on the early run and 954/954 on the later run.
- [1736: The catch](../../deliver/Horror%20VR%20Game%20-%201736%20-%20Last%20stride%20and%20the%20Listener%20lunging%20after%20the%20early%20sprint%20in%20stereo%20depth%20-%201280x2100.jpg). The last stride, contact and 0.30 s into the lunge. The head counts rise from 4,292/4,320 to 5,543/5,599 and then 52,125/52,087.
- [1737: The escape](../../deliver/Horror%20VR%20Game%20-%201737%20-%20Looking%20back%20at%20the%20Listener%20and%20turning%20away%20on%20the%20escape%20to%20dawn%20in%20stereo%20depth%20-%201280x2100.jpg). On 43141 the guard is still free. The head reaches the edge as the view swings back. The last stride on 43185 looks toward the doors, not at the Listener.

MEASURED: the three original 1280 × 2100 JPGs reproduced byte for byte. The delivered copies matched the original decoded pixels. See [Latest pictures](../PROGRESS.md#latest-pictures) for names, sizes and checksums. These are depth comparisons, not new trailer frames.

## Repeat the test

Use the committed game with its installed dependencies. Run one command at a time. Choose a new output directory for the pictures. The continuous checks use the left grip. The full route comparison uses both grips. The [straight tests](lead-1246-evensong.md#repeat-the-test) remain reproducible separately.

```sh
node tools/lib/vespers-input.mjs
node tools/lib/vespers-run.mjs left
node tools/lib/vespers-run.mjs right
node tools/lib/vespers-window.mjs onBeat left
node tools/lib/vespers-window.mjs after left
node tools/lib/vespers-plates.mjs labels
node tools/lib/vespers-plates.mjs write out/work/vespers-new
node tools/lib/vespers-plates.mjs read out/work/vespers-new
```

MEASURED: two initial assertions stopped the test, not the game. The unused Touch axis slots are null, not zero. A finished hide timer can be negative, so the active test is strictly greater than zero. The corrected checks retain the original inputs and verify that neither entry nor exit is active while free.

SHA-256 checks for this run:

- Straight control pairs, left then right: 704a09ddc3cfe6e1935fefd81766203bc684dbc449bc6a3c2b946a286877435e and 764b6383d5209e771761a52e4c2304fbc3352bba3ad77dcf4bae2997f6201b86. Input comparison: 3d4bc82d2ad4b23d7929b06be745c4e988b35a2b3a215f41dfd4fa79775948fc. Turn variants: e1be85d2c285f725403b36733e7ec4ea26d1dde5df9240146eaf8f943e6f254c.
- Complete left comparison: ad81e74fd71d22dfa02d03e8c767ae36f81fe5e72008eae6927bde4809b9ddf8. Complete right comparison: b79faee76967c8aa9db4a21ead343acb84b40b7e25ad60a882d4a71b403054f2. Common Night 2: a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8.
- Early window: f5c2bc8391641ed7878218d0414b5d6c9213738d2e2cd99a047f6f7044389bf1. Steps: 1e5a2c8dd6299ef9e0fb12c7516224e22966286b42d2b3d8e2e6cf19f2e52bbc. Geometry: 46282f356fbd01485b620fac8bd3418285e9ae61dfbb6455fa6b8c0c20a226a1.
- Late window: 16fa463c006d5ac6907117df97d400b7ad8ef7d229c5ba3f1a504084b6c64d38. Steps: 002b338a778f96fbc95ee59a446e7ba7b7014dd4f9c34f96c16aad6842f058da. Geometry: 63de41261aab7ad7cb79c19bda794620ee1f8ab16abbe39dd5aa71c751494956.
- Combined windows: baecf33bf471fa2c19828392dcee319d943ac45134f6c371b64ca0ddad91b5ab. Picture evidence: a8b838ed9be1da860040f5f584d38323755fd9e16985098416b0c2c323989dd0. Eye records: 0038a0bc2c09dc7858eb2c49a47863de1fff0967365fe6054081af78286d7f72. Illustrated rows: 325e12b2c4c976171883870b4063e73fc4625fcdd553778240419410038cf888. Picture record: a178c9ffbf2b3296f1826251c838195ea4c8270ca3673d69f89e098af3d763d8. Cross-check: 284ff15855f7e4a63395861274dbecc9215531f1291bfcbbf0de54a245a834c9.

## The next run

R783: check the approvals, branch, receipts, locks and available space first. Protect the reserve, originals, links, archives and history. Keep Phase 2 step 17 open until a game-only HTTPS address works signed out. Do not publish from an unattended wake. If there is room, compare both sarcophagus lid paths with both grips under the museum lights. Otherwise advance the rough Security office itself: replace the N30 tray stand-in in an isolated build with an office chair on wheels. Check desk and floor clearance, walking clear versus a knock, motion after contact and whether the Listener hears it. Keep the old sound point and rules. No repeat of the same sprint as a standalone task.

MEASURED: [N30](../../data/map.json#L3456) is named Office chair on wheels. Its [placement](../../data/props.json#L592) still uses the [generic wooden tray](../../pipeline/blender/loose.py). Keep the chair separate from the playable build until it clears the furniture and the original noise tests.
