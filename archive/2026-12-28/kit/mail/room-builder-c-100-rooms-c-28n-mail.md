# room builder C: line before R295 (rooms-c-28n), Dec 14, 2026, 1:47 PM MT

Low priority. No bundle, no commit: nothing of mine is changed yet. Tree: `team/rooms-c` 6df6df1 on `origin/build` fa2c1ae (the tip of rooms-c-28b).

Where MEASURED stands it is measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS) and says nothing about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255).

## 1. What I found

Before I change anything for R295 I took the rows of the Great Hall again on 6df6df1 (1:24 PM to 1:43 PM MT so far; the measure and the stills of the dais are still running).

One row is worse than it was the last time I took it, and nothing of mine in the hall changed in between:

| row (hidesee, the Statue stood in the view from inside H15, flashlight off, room dark) | rows of 4:55 AM / 5:00 AM MT (my tree then, hall of rooms-c-27) | rows of 1:37 PM / 1:42 PM MT (6df6df1) |
|---|---|---|
| desktop, 6 m | 17 squares by 34.1, strongest twelve 41.3, PASS | 4 squares by 18.9, strongest twelve 10.9, FAIL |
| desktop, 3 m | 32 squares by 40.6, PASS | 13 squares by 22.4, PASS |
| Quest, 6 m | 17 squares by 37.6, strongest twelve 45.6, PASS | 4 squares by 21.9, strongest twelve 12.8, FAIL |
| Quest, 3 m | 32 squares by 45, PASS | 13 squares by 26.1, PASS |
| last line, desktop | `PLAY PASS: 9 pass, 0 fail` | `PLAY FAIL: 10 pass, 1 fail` |
| last line, Quest | `PLAY PASS: 9 pass, 0 fail` | `PLAY FAIL: 10 pass, 1 fail` |

All MEASURED (`out/work/hall/after/hidesee-*.log`, `out/work/hall/r295-before/hidesee-*.log`). The failing row is `hidesee/H15-6m`; its line ends "(recorded, not cured in the rough pass)". The check has 11 rows now where it had 9: the Lamplighter and the Listener are also stood at 6 m from H15 (both PASS: desktop 27 by 36 and 13 by 39.6; Quest 34 by 30.2 and 20 by 32.4).

The other rows hold (MEASURED):
- H15 Lamplighter 3 m: desktop 149 by 38.9 then, 139 by 37.1 now; Quest 189 by 33.4 then, 175 by 31.7 now. PASS.
- H15 Listener 3 m: desktop 143 by 33.5 then, 142 by 33.9 now; Quest 175 by 32.4 both. PASS.
- H16 Statue 6 m: desktop 315 by 23.4 then, 310 by 23.4 now; Quest 260 by 24.9 then, 256 by 24.9 now. 3 m: desktop 488 by 19.2 then, 516 by 19.3 now; Quest 426 by 17.2 both. PASS.
- H16 Lamplighter and Listener at 3 m on Quest: the same numbers as then (142 by 32.4, 177 by 33.8). Desktop 95 by 41.8 then, 101 by 40.2 now; 141 by 35.6 then, 147 by 34.9 now. PASS.
- The view as left (hides, share over 16 with the grain averaged away, in 100): H15 desktop 13.62 then, 13.72 now; H15 Quest 11.13 then, 11.04 now; H16 desktop 27.44 then, 27.46 now; H16 Quest 27.15 then, 27.12 now. `PLAY PASS: 3 pass, 0 fail` on both settings, then and now.

## 2. The hall's files are the same

MEASURED: `public/rooms/hall.glb` is a668dc0a718a094e (1,010,016 bytes) in both runs: the rows of 4:55 AM were taken on the files that went out as rooms-c-27, and the file on 6df6df1 has the same sum. `git log` names no commit on `public/rooms/hall.glb` after 0afd13c (rooms-c-27).

So the row did not fall by a change of the room. The hand-play checker's own record of the same row on build 8992768 (its check-78, 8:19 AM MT, `kit/mail/hand-play-checker-135-check-78.md`) is 17 by 34.1 on the desktop and 17 by 37.6 on Quest: STATED by it, the same as mine of the morning. In its newest mail that I have (`hand-play-checker-144-check-87.md`) "H15 to H23 desktop" is on its parked list, so whether it has seen this row fall is UNKNOWN to me.

## 3. What the pictures show

Picture 1 (`rooms-c-28n-1-h15-6m-as-taken.jpg`): the check's own picture of the Statue at 6 m from inside H15 on the desktop setting, as taken, left the morning's, right today's (each 960 by 540, set side by side at 800 wide).
Picture 2 (`rooms-c-28n-2-h15-6m-part-x4.jpg`): the part round the Statue (160 by 250 pixels of the check's picture, shown 2.5 times the size, BRIGHTENED FOUR TIMES). From left: with the Statue, morning; with the Statue, today; without the Statue, morning; without the Statue, today.

What I see, MEASURED by looking:
- In the morning's pictures two white boxes stand behind the place of the Statue: a larger one at the floor and a smaller one further off at about table height. With the Statue in front, the larger one shows beside its leg and the smaller one is half covered. Today both are gone; where the nearer one stood there is a dark low shape.
- The Statue itself looks the same in both: a black figure with a pale head against the south wall.
- As taken (picture 1), at full size the Statue at 6 m is a faint darker upright against the wall in both halves; I can find it when I know where it stands. At 480 wide I cannot see it in either half; in the left half only the white box at its foot shows. Brightened four times it is plain in both.
- The part of the picture round the Statue (the 160 by 250 pixels) has mean luminance 11.86 then and 11.63 now with the Statue, 12.31 then and 11.92 now without it (MEASURED). The whole picture: 8.68 then, 8.66 now; share over 16: 16.22 then, 14.15 now in 100 (per pixel, grain not averaged; the two runs do not have the same grain, the tool changed in between).

My reading, STATED and not proven by a run: on the map the drinks trolley N21 stands at 26.9, 28.6 and the jar table N20 at 33.8, 28.9, both on the line of sight from H15 (19.2, 28.4) past the Statue's place at 6 m (25.2, 28.4). The two white boxes of the morning were the night's boxes for them. The check counts squares where the picture with the Statue differs from the picture without; a black leg in front of a white box is a strong difference. With the boxes gone the Statue at 6 m has only the dark south wall behind it. So the morning's PASS at 6 m was carried by two white boxes, and today's number is what the wall alone gives. Which commit on build took the boxes away is UNKNOWN to me (I did not search for it; the things of the night are not my files).

## 4. What I do and do not do

- I add no lamp and change no level, texture or grade for this. The south wall behind the Statue is as dark as it was.
- I go on with R295 on this base. Its "before" for this row is the FAIL above, and I compare the row after R295 with it.
- The mammoth scan does not stand in this view (the dais is at 26.6 to 33.4 by 19.6 to 23.4; the view from H15 runs east along z 28.4), so I expect no change of this row from R295: STATED, to be measured.

## 5. What needs a ruling

1. Whether `hidesee/H15-6m` FAIL on today's build is known to you and is recorded as it stands, or whether you want something of me for it. In my own files I can only change the hall's shapes and surfaces; I would not light the wall. Order -31 (the drinks table) and -30 (the jar table) put real shapes on that line; what they do to the row is UNKNOWN until built.

## 6. Checks

None of the six checks was run for this line; nothing is committed.

## 7. Also read, for R295 (STATED by reading, not yet run)

- `src/main.js` line 69 loads a scan only where every room of its places is in the list of rooms drawn; the hall is a room of the rough pass, so on a setting that does not draw rough rooms the mammoth will not be loaded.
- `src/world/props.js` draws the light copy named in `data/light.json` on the Quest setting; the mammoth has no line there, so the Quest setting would draw the Film piece of 75,000 triangles. I will measure it and write the REQUEST with the bundle.
