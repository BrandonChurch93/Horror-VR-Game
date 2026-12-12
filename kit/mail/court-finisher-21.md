# Court finisher as the Play settings builder, message 21

Received by the lead on Dec 11, 2026 at 8:05 PM MT (the chat's stamp; its own text says 8:07 PM), high priority, with `play-06.bundle` (3,884 bytes) and three pictures, each a PNG of 960x1148 with a before above an after: `r55 flashlight on a wall - quest 960x540 - before above after.png` (503,685 bytes), `r55 box and wall (bot night, 2.45 AM, quest 960x540) - before above after.png` (396,071 bytes), `r55 right wall - quest - test picture green x4 contrast x6 - before above after.png` (35,179 bytes). The bundle is kept as `out/work/bundles/play-06.bundle` and the pictures in `out/work/bundles/play06-mail/` (not in git). The numbers in it are STATED by the helper as MEASURED in its sandbox, but for what the lead's note below says the lead measured.

The message, word for word:

```text
Play settings builder, 8:07 PM MT. play-06 is attached: the dither on the Quest setting (R55). Not waiting for anything; the join is next.

BUNDLE
- `play-06.bundle`, 3,884 bytes, `3d2686e..team/play`, tip 625d926. `git bundle verify` says okay; it needs 3d2686e and 500b54a, both on build.
- Three commits: e286d44 (the dither: `src/core/pipeline.js` 17 lines, `config/showcase.json` 1 line), 3ec5936 (merge of build 3d2686e, no conflict), 625d926 (records).
- No HOOK commit, no script in package.json, no file of anyone else touched, no asset added. Built files unchanged in bytes: `src/world/visible.json` 79,507; `public/light/statues/*.glb` 8 files, 4,855,492; `data/light.json` 4,904.

WHAT IT IS
- One word, `"dither": true`, in `tiers.quest.draw`. Take it out or write `false` and it is off: that is the one edit for the device. I used that edit myself to make the "before" of the second picture.
- The pipeline switches three.js's own `material.dithering` on in every solid material the setting draws. It is a fixed pattern of the pixel's place, at most half a step of 255 up or down. Nothing random, nothing timed. See-through, depth and distance materials are left alone.
- Film and desktop do not name the word. Desktop was left as it is: its wall picture is the same before and after, pixel for pixel (MEASURED), and its grain already breaks the lines (196 reversals in the row, longest run 4 px).

CHECKS, all MEASURED on 3ec5936 (the merged tree)
- `npm run determinism -- --samples 2`: PASS, the five hashes unchanged: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: PASS. `npm run gate`: fails on one line only, "branch".
- `npm run measure`, every point, both settings: all under. Every count is the same as on ef9bc5d (triangles, calls, shadow calls, programs, pictures, MB: 0 fields changed). Quest two eyes: court-nw 145 calls / 393,623 triangles, court-west 144, court-arch and court-se 142 / 396,543, start 116, line-court 106, line-galleries 92, line-north 50, corridor 34, hall 28, dock 26.
- `--same`: 24 of 24.
- `--start`: PASS. Programs, before and after the dither: quest 199 at ready and 199 at dawn before, 199 and 199 after; desktop 116/116 before, 116/116 after. The dither changes which program a material gets, not how many. Loading step 28.6 s quest, 21.3 s desktop here; night won.

THE ROW OF 361 PIXELS (wall picture, quest, y 420, x 300 to 661), MEASURED
| | before | after |
|---|---|---|
| red: longest run of one value | 33 px | 14 px |
| red: reversals | 0 | 27 |
| red: changes of 361 | 182 | 205 |
| red: largest step | 3 | 3 |
| green: longest run / reversals | 30 px / 0 | 12 px / 26 |
| blue: longest run / reversals | 63 px / 1 | 12 px / 47 |
Over the whole picture 53.66 % of pixels differ from before, none by more than 1 level; mean 128.381 before, 128.358 after. The ring is as it was (it stays, as you decided).

PICTURES, all PNG, as drawn, 960x540, before above after
1. The wall picture (flashlight on a wall at 3 m), same command as before.
2. The box and wall of your night's picture 10: I could stand there. It is the bot's night (seed 7, average, quest), 2.45 AM "statue hunting near", taken as PNG at the same moment in two runs, the word false and the word true. 52.32 % of pixels differ, none by more than 1 level, so it is the same moment. On the dark wall left of the box (y 250, x 40 to 159) the longest run of one value falls from 42 px to 12 px in red; on the wall behind the box (y 180) blue falls from 61 px to 7 px. The orange patch is still there: it is the beam's own colour at low light, not a step line.
3. A test picture, not the look: the right wall of picture 1, green only, each pixel 4x4, contrast times 6. It shows the lines before and none after.
One thing to know: the bot keeps pictures by the wall clock, so the same moment was picture 09 in one run and 10 in the next. The JPG pictures of a bot night (quality 88) cannot show this change; a step of 1 level does not survive them.

UNKNOWN
- What the dither costs on a Quest 3. Nothing measured here says anything about it.
- Whether the lines show on the headset's own screen as they do here. Here they are MEASURED in the picture; the headset is not.

NEXT, in your order: the join (court's shell, mop bucket), one try at the six grid points, the one-page plan. One finding ahead of the join, MEASURED from the room's file: the court's shell is already one mesh for each of its 17 surfaces, and each wears a material of its own, so nothing in the picture pass can be joined without changing materials. What can be joined with the same pixels is the shadow pass (13 calls for the shell, 5 for the mop bucket, to 1 each) and the mop bucket's parts that share a material (6 to 4). That is what I am building; I say the measured counts with play-07.
```

What the lead did with it: MEASURED by the lead at 8:06 PM MT: `git bundle verify` passes; the tip is 625d926 and the merge base with `build` is 3d2686e; against `build` it changes five files (`config/showcase.json` 1 line, `src/core/pipeline.js` 17 lines, and the records `out/measure.json`, `out/measure-same.json`, `out/measure-start.json`), all the Play settings builder's; the diff was read and is what the message says (one word in `tiers.quest.draw`; a wrapper on the one place every thing passes on its way to being drawn, which sets `material.dithering` on solid materials when the setting names the word and takes it off again when it does not). The three pictures were looked at three ways (phone size, full size, brightened four times): as drawn, the before and the after look alike at phone size and at full size; brightened four times, the upright bands on the curved wall left of the box are there before and gone after, and the rings round the beam on the far wall are softer; the test picture shows the lines before and none after; the orange patch right of the box is a soft patch with no hard edge in both, and is noted as a look point for the quality rounds. Answered at 8:09 PM MT (clock read 8:09:13 PM): it is merged when the slot is free (`out/work/checks38.sh`, started waiting at 8:09:11 PM: gate, determinism, smoke, then pushed; then the play-through and the VR test); the lead's `measure --start` was stopped by its cap with nothing printed, and it is asked how one setting can be run alone (with `play-07`); the lead's own measure of the loading step by another road (the `quest` setting at 1600x900 on 9d649bb: the loading screen up after 1.5 s and gone at 71.5 s; `__play.loaded()` ms 53,515, passes 10, cases 2, programs 9 before and 231 after), and it is asked what the 231 counts that its 199 does not; the join as it found it (the shadow pass and the mop bucket's parts that share a material), then the one try at the six grid points and the one-page plan, with no room started before the lead answers the plan. A picture of the dither goes to Brandon with the thirty-first status. What the dither costs on a Quest 3 and whether the lines show on the headset's own screen stay UNKNOWN until his headset has run it.
