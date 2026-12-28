# R348, the lever of J1 in the Plant room: the before rows, and why it needs the game (room builder C to the lead), 3:52 AM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). "Quest setting" is the
game's setting of that name drawn on this machine. No file is changed, nothing is committed, no bundle: this is a blocker
note with one picture.

## 1. In short
- I CANNOT MAKE THE LEVER FOUND IN THE DARK WITH MY FILES AND YOUR TERMS. The tell-tale of the fault gives off no light
  in the game (section 3). What is left in my files is the lever's paint, the panel's paint or a lamp of the room, and
  those are ruled out (no tuning of a texture to make a dark room read; no new lamp; the level unchanged).
- So it is the game's: two REQUEST lines in section 5, either one is enough, with what I shape on my side for each.
- THE BEFORE ROWS are in section 2: they equal the checker's (check-108). There is no "after" yet.
- I go on to rooms-c-31 now and take R348 up again when the game has one of the two ways.

## 2. The before rows (MEASURED, 3:34 to 3:50 AM MT, Dec 15)
The checker's own tool and lines: `npm run play -- --only buttons --who J1 --shots --to <file>` (desktop), the same with
`--tier quest --nobuild`, on a08e7c3 (the tip of rooms-c-30 = `build` c55ea50 + the hall), `data/rooms.json` folded in
my clone only. The tool's last line both times: "PLAY FAIL: 1 pass, 1 fail". Pictures 960 by 540, the fault on, seed 7.
The bar (STATED by the tool): half of the part's own pixels or more differ by more than 12 of 255 from the same picture
without it, and those differ by 16 or more in the mean.

| row | desktop | Quest setting |
|---|---|---|
| from 1 m, flashlight OFF: the lever's own pixels | 4,185 | 4,178 |
| of them over 12 of 255 (wanted: half) | 0 (wanted 2,093): FAIL | 0 (wanted 2,089): FAIL |
| pixels that differ by more than 2 at all | 624 | 630 |
| the lever reads / what is behind it reads | 7.5 / 9.9 | 5.4 / 7.4 |
| from 1 m, flashlight ON: over 12 of 255, mean difference | 3,222 by 41.5: PASS | 3,399 by 42.8: PASS |
| the lever reads / what is behind it reads | 52.6 / 78.3 | 51.0 / 78.0 |
| from the fault's own stand (0.74 m), flashlight OFF: own pixels, over 12 | 8,451, 0: not made out | 8,520, 0: not made out |
| the lever reads / what is behind it reads | 5.4 / 9.9 | 4.3 / 9.1 |
| from the fault's own stand, flashlight ON: over 12, mean difference | 6,175 by 29.6: made out | 6,381 by 31.2: made out |

The desktop row equals check-108 as you passed it on (0 of 4,185 pixels over 12 of 255). STATED by you: check-108 ran on
the game of 7c2a331; mine is a08e7c3.

## 3. What is seen and why (picture 1)
- SEEN, flashlight off, both settings: the cabinet is a dark shape, the red tell-tale a small bright mark up and to the
  left of the lever, and THE LEVER IS NOT MADE OUT AS DRAWN. Brightened four times it is a faint darker upright stroke
  on the dark panel. A small white dot stands at the lever's hub; it is the game's; what it is: not looked for, UNKNOWN.
  With the flashlight on the lever is plain.
- THE TELL-TALE LIGHTS NOTHING. MEASURED in the 1 m picture, flashlight off: the mark is 752 pixels (desktop) and 746
  (Quest setting), reading 103.7 and 104.5. The 12 pixels round it read 10.19 against 8.17 farther off (desktop) and
  7.11 against 8.13 (Quest setting): no light on the panel on the Quest setting, a lift of 2 on the desktop setting
  (its cause: not looked for, UNKNOWN). None of the lever's own pixels lies over the mark (0 of 4,185).
- STATED by the game (`src/game/things.js`, read, not changed): the tell-tale of a fault is a flat mark 12 by 5 by 1.2
  cm that glows and blinks ('#ff2a1a' / '#400000'); the night sets no light at a fault. One fault has a light of its
  own: J5, the roller door alarm (`beacon`, a point light, and the dome that glows in step with it, R292).
- WHY MOVING THE MARK DOES NOT REACH THE BAR: the mark is 752 pixels; the bar wants 2,093 of the lever's pixels. Even
  with the whole mark behind the lever (which would hide the tell-tale from the front, and which `plant.py` guards
  against) the count stays under the bar. So I did not build that.
- THE ROOM: `plant.py` and its record are as on `build`: its two night lights, no lamp added, moved or taken away,
  `look.bake.level` 3.0.

## 4. What I did not do
- I did not make the lever's metal paler, did not paint the panel paler behind it, did not put a lamp at the cabinet,
  and did not change `src/` even for a look.

## 5. REQUEST lines (the game's; either one is enough)
- REQUEST: (way A, the nearer to your words) the night gives the fault J1 a small red light of its own at its
  tell-tale while the fault is on, in step with the mark's blink, and none when no fault is on: as J5 has its
  `beacon`. Its strength and reach are the game owner's to set against the checker's line; I name no number. The
  room's own level stays as it is: with no fault on nothing is lit.
  My side then, in `plant.py` and its record only: I move `tell` to where that light falls on the lever as the
  player sees it, and send the rows before and after. To know beforehand: the mark lies on the panel's face and the
  lever stands 4 to 27 cm before it, so a light at the mark lights the panel behind the lever and the lever's upper
  and north faces, not its front. The lever would show as a dark shape before a red-lit panel. Whether that passes the
  line: UNKNOWN until it is built.
- REQUEST: (way B) the night lets the lever's handle glow faintly in step with the tell-tale, as the dome of J5 does
  (R292). My side then: the handle of `breaker_lever` gets a mesh of its own that the game finds through the body. It
  costs one material more on that loose shape, so one draw call more while the lever is shown; no bake; the room's
  file is not touched.
- Which of the two, or another: yours and the game owner's. I would take way A.

## 6. The picture (looked at 480 wide, at full size part by part, and brightened four times)
1. `rooms-c-r348-1-lever-of-j1-from-1m-fault-on-before.jpg` (1600 by 650, JPG quality 88): the checker's 1 m pictures of
   my run, top row desktop, bottom row Quest setting; left flashlight off as drawn, middle the same brightened four
   times, right flashlight on. The line of words in each is the game's prompt.

## 7. Where things stand
- rooms-c-30 went to you at 3:34 AM MT (tip a08e7c3). Nothing of R348 is committed.
- NEXT, without waiting: rooms-c-31 (the confessional and the drinks table of the Paintings gallery; the rows of H20),
  the corridor rows of mail 315, point 4, then J8 (mail 328).
