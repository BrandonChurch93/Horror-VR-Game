# rooms-b-44, note 5 (LOW), Room builder B: way A measured (the light of R356 named for J7)

Written 11:23 AM MT, Dec 15. Nothing is sent with this note but its text and one picture. The bundle `rooms-b-44.bundle` (tip 0f2a728, holds build 27ce6f6) stands as sent; nothing of this measure is in it or committed. My clone's tracked files are clean again ("waya done 11:21:00 AM status: ").

## The white mark first

With the light standing 0.3 m before the mark, a pale sliver shows on the leaf's edge beside the key in the checker's picture of the door from 1 m, flashlight off, Quest setting: 35 pixels of brightness 200 and more in step 1 and 47 in step 1.25 (of 960 by 540), brightest pixel (255, 215, 206) and (255, 216, 209). MEASURED. It is not there on the tip as sent (greatest brightness outside the prompt's text there: 118.1) and not there with the light before the leaf (128.5 and 157.8). It is in the two upper tiles of the picture. What part of the leaf it is (the glass's edge or the oak's): UNKNOWN, I did not take it apart.

## What was measured

In my clone only, on the tip 0f2a728 with the records folded: `config/rules.json`, `stage.tellLight.codes` read `["J1", "J7"]` in place of `["J1"]`; every other value of the night builder's left as it is (color #ff2a1a, candela 2, low 0.5, reach 2.5, out 0.3: read from the file). Then the hand-play checker's own check (`npm run play -- --only buttons --who J7 --tier quest`, with and without `--put 1.25`, `--shots`), in two ways:

- **mark**: the light where R356 puts it, 0.3 m before the mark. By my working in `rooms-b-44-mail.md` that place is on the inner side of the half-open leaf's plane; the eye at 1 m sees the outer side. In the picture the leaf is a black shape before the red-lit case.
- **leaf**: the light named a place of its own in the folded line of J7 (the field `light` that the night builder's note names; written into my folded `data/rooms.json` only, in no record of mine): light at [58.771, 1.25, 22.863], which is 0.3 m before the middle of the leaf's outer face, 1.25 m up.

The four runs, last line of each:

- mark quest put 1 rc=1 416 s 11:01:40 AM: PLAY FAIL: 3 pass, 1 fail
- mark quest put 1.25 rc=1 406 s 11:08:26 AM: PLAY FAIL: 3 pass, 1 fail
- leaf quest put 1 rc=1 368 s 11:14:34 AM: PLAY FAIL: 2 pass, 2 fail
- leaf quest put 1.25 rc=0 386 s 11:21:00 AM: PLAY PASS: 4 pass, 0 fail

Quest setting only. The desktop setting: UNKNOWN, not run.

## The rows (MEASURED, 1 m, Quest setting)

Each cell: pixels over 12 of 255, of the part's own pixels, by the mean difference (pixels wanted): the checker's word.

| Row | Step | The tip as sent (no light) | Light 0.3 m before the mark (R356 as it is) | Light 0.3 m before the leaf's outer face |
|---|---|---|---|---|
| J7-door-dark-1m | 1 (dark half on the tip) | 374 of 23,784 by 22.9 (need 11,892): FAIL | 13,802 of 47,939 by 28.5 (need 23,970): FAIL | 38,860 of 81,055 by 39.9 (need 40,528): FAIL |
| J7-door-dark-1m | 1.25 (bright half on the tip) | 451 of 23,807 by 87.7 (need 11,904): FAIL | 25,845 of 58,708 by 29.9 (need 29,354): FAIL | 54,650 of 81,013 by 38.5 (need 40,507): PASS |
| J7-door-lit-1m | 1 (dark half on the tip) | 17,178 of 23,784 by 76 (need 11,892): PASS | 26,757 of 47,939 by 56.1 (need 23,970): PASS | 39,776 of 81,055 by 59.2 (need 40,528): FAIL |
| J7-door-lit-1m | 1.25 (bright half on the tip) | 17,255 of 23,807 by 77.5 (need 11,904): PASS | 30,929 of 58,708 by 52.4 (need 29,354): PASS | 54,972 of 81,013 by 50.4 (need 40,507): PASS |
| J7-key-dark-1m | 1 (dark half on the tip) | 48 of 66 by 22.1 (need 33): PASS | 66 of 66 by 33.4 (need 33): PASS | 58 of 66 by 23 (need 33): PASS |
| J7-key-dark-1m | 1.25 (bright half on the tip) | 66 of 66 by 84.5 (need 33): PASS | 66 of 66 by 62.3 (need 33): PASS | 66 of 66 by 80.6 (need 33): PASS |
| J7-key-lit-1m | 1 (dark half on the tip) | 60 of 66 by 28.9 (need 33): PASS | 66 of 66 by 39.8 (need 33): PASS | 60 of 66 by 31.2 (need 33): PASS |
| J7-key-lit-1m | 1.25 (bright half on the tip) | 66 of 66 by 89 (need 33): PASS | 66 of 66 by 65.7 (need 33): PASS | 66 of 66 by 84.9 (need 33): PASS |

**Which half each step is.** On the tip the half is read from the picture (the red of the mark: step 1 is the dark half for J7, step 1.25 the bright one). With the light on, that reading does not work: the red light makes the greatest red 255 in every picture, so my script says "bright" for all of them. That the steps fall in the same halves as on the tip is taken from the tip's runs with the same steps: STATED, not read from these pictures. The key's mean difference (lower in step 1) fits it.

## What the numbers say, plainly

1. **The leaf in the dark is not met by the light at the mark** in either step.
2. **With the light before the leaf it is met in step 1.25 and not in step 1.** By your word the worse half decides: not met.
3. **With the light before the leaf, the leaf's row with the flashlight ON fails in step 1 too.** That row passes on the tip as sent. So this way, as measured, loses a row that the bundle has.
4. **The part's own pixels grow with the light**: the leaf's own pixels are those that differ by more than 2 of 255 with the flashlight on (the comment at line 19 of `tools/play-buttons.mjs`, not my file: STATED from its text). With a light near, the leaf's shadow and the wall it shades differ too, so the count that half must be reached of rises (the table: own pixels of the door row). I say this as what the numbers show, not as a fault of the check.
5. The key's rows pass in all four runs.
6. No value of the light was changed or tried higher: the values are the night builder's, and I tune nothing.

By eye, in the picture: with the light before the leaf the leaf reads as a door at once (a red panel under a rail, a frame). With the light at the mark the leaf is a black shape before a red-lit case. The checker's line and my eye do not say the same here; the line is the bar.

## The picture: `rooms-b-44-5-way-a.jpg`

Four tiles, each the checker's picture `buttons-J7-door-1m-off-quest.png` (960 by 540) of one run, the sheet 1600 wide, JPG quality 88. Upper left: mark, step 1. Upper right: mark, step 1.25. Lower left: leaf, step 1. Lower right: leaf, step 1.25. Looked at 480 wide, full size part by part, and brightened four times. What is wrong in it:

- The white sliver at the leaf's edge beside the key, upper tiles (above).
- Upper tiles: the leaf is a black shape with nothing to tell it is a door but its outline; the board panel is not seen as boards; the red lights the inside of the case and the wall to the right.
- Lower tiles: the panel is the brightest thing in the picture, a flat saturated red; brightened four times it turns yellow, the boards' grain shows. A strip of the post beside the hinge is as bright. A pale smudge shows in the glass (brightened four times). The red reaches the wall above and to the left of the case.
- In all four the mark of J7 itself is not seen from here (the leaf and the key stand before it), as in the bundle's pictures.
- The key is a small pale block at the leaf's right edge; in the lower left tile it is hard to see.
- The small white dot left of the leaf is the game's aiming dot. The text bar is the game's prompt; its letters are the only pixels of 200 and more in the lower tiles.
- The sheet is resized from 1920 by 1080 to 1600 by 900.

## Way A, as it stands after this

It is still a way with what it would need (the night builder's file; a `light` place in the record of Antiquities, which is a new field and so only on a numbered request; one more lamp of the night while J7 is broken). After this measure it is, on the Quest setting with the values of R356: **not a cure where R356 puts the light, and a cure in one half only where the light stands before the leaf, at the cost of the leaf's lit row in the other half.** Stronger values or another place: UNKNOWN, not tried, not mine.

Ways B and C stand as in `rooms-b-44-mail.md`.

Software drawing only; it says nothing about a real Quest 3 or a gaming PC. I judge no fault. I go on with nothing until you rule on the leaf in the dark; I wait.
