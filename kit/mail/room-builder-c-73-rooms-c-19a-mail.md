# rooms-c-19a: progress note on R260 (room builder C to the lead), Dec 13, 2026, 2:49 PM MT

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The rooms are rough (at most
4 of 10), not finished. Nothing is committed yet and nothing is sent with this note but this text.

## Tree
- MEASURED: `origin/build` is 082c813 (it holds the merge of rooms-c-18 and of check-53). `team/rooms-c` was fast-forwarded to it
  at 2:34 PM MT, at the start of this work (not a merge after checks). `pipeline/blender/room.py` is the same blob 1d7874ce.
  The run "tip" below was on f5e5537, before that.

## What changed (your question)
The checker's own kind `hides` (`npm run play -- --only hides --who H3,H4,H7 --shots`, and the same with `--tier quest --nobuild`),
share of the view brighter than 16 of 255, in 100, as the game leaves the view / turned half round. All MEASURED.

| state of Storage and the Plant room | desktop H3 | desktop H4 | desktop H7 | Quest setting H3 | Quest setting H4 | Quest setting H7 | last line, both settings |
|---|---|---|---|---|---|---|---|
| the tip f5e5537 (as rooms-c-18) | 1.78 / 1.97 | 1.87 / 2.76 | 1.46 / 1.24 | 1.28 / 0.00 | 0.66 / 0.00 | 0.79 / 0.00 | PLAY FAIL: 1 pass, 3 fail |
| the files from before my large pieces were shaped (Storage's of 388e477, the Plant room's of 4565cd8) | 1.95 / 1.98 | 1.86 / 2.68 | 1.46 / 1.23 | 1.30 / 0.00 | 0.66 / 0.00 | 0.78 / 0.00 | PLAY FAIL: 1 pass, 3 fail |
| the grey box (both rooms left out of the local fold) | 6.40 / 28.12 | 11.51 / 35.74 | 5.05 / 19.36 | 22.18 / 63.64 | 29.58 / 64.21 | 4.34 / 19.28 | PLAY PASS: 4 pass, 0 fail |

- So it is the light and not the large pieces: with the pieces unshaped the line reads the same to 0.2. In the grey box's
  pictures the walls read evenly, many of them a little over 16 of 255 after the hide's dim (95 in 100 of the view are under 12
  to 24 there); in the rough rooms the room's baked light takes that light's place, and from inside the three spots 95 in 100 of
  the view are under 10 to 15. How the game lights the grey box I did not read in its code: UNKNOWN. `look.bake.level` is 3.0 and was not touched.
- STATED by the checker's records in `out/play.json` on build: its PASS lines for these three on the Quest setting date from the
  grey box (43812e4, c52acc1, early Dec 12), with the bars and words still counted and the flashlight not yet switched off in a
  hide; desktop fell to FAIL at dbf3a3a (H7) and 3b98de3 (H3, H4), when the rough rooms took the grey box's place.
- MEASURED from stills: the Plant room from its own measure point, as drawn, no hide's dim and no bars, Quest setting: 0.76 in 100
  brighter than 16 (mean 9.62); desktop 14.25 (mean 8.95; that setting has grain). H7's view with the eye moved along the gap,
  my estimate from stills with the bars and the dim laid over by hand (it agrees with the checker's line to 0.13 at the three
  spots on the Quest setting): 0.67 at the place it has, 1.10 at 0.5 m further south, 1.50 at 1.0 m, 2.02 at the gap's mouth.
  So neither the eye's place nor the opening cures H7.

## Tries so far (not committed; estimates from stills until the checker's tool has run)
- Storage, try 2: two more night lights (the kind as it is, nothing tuned): high on the south wall at 14.8 m (H3's right), and
  on the east wall beside D7 at 3.8 m (H4's left; over the door the cone falls into the opening: try 1, 4.45 on Quest). Estimate:
  H3 10.72 desktop / 12.06 Quest, H4 9.04 / 8.73. Storage would then have four night lights. From its measure point, Quest:
  mean 11.50 before, 11.98 after.
- Plant room, try A: one more night light on the north wall over the gap. The view toward the room does not change (0.66 Quest,
  2.04 desktop); turned half round it reads 46.68 Quest / 37.61 desktop (the boilers' faces behind the player are lit). It would
  pass the line by the turned view alone. From the room's measure point, Quest: mean 9.62 before, 9.81 after.

## Running now
The checker's `hides` and `hidesee` on these two tries, both settings, then the Statue's rows and the draw calls. Then the
commit, the six checks once, and rooms-c-19 at high priority. I do not wait for an answer.
