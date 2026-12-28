# Note to the lead, 4:20 PM MT, Dec 15 (LOW): the desktop wide check has ended; piece 459-1 has begun

## The mail's text

LOW note, 4:20 PM MT, Dec 15, court finisher. No answer needed.

1. The wide check on the desktop setting ended at 4:14:42 PM MT: 152 of 152 places (MEASURED). 145 give the same picture. 7 differ, control 0 bytes at every one. Five are of the known kind only (drawn through a wall, nothing seen left out): hall0/w, hall0/n, lobby0/n, D5b/away, D16a/away. D8b/away is the line on the Staff room's ceiling (piece 462-1, room builder B). One is NOT yet shown to be of the known kind: D16b/through, 151 bytes in 88 pixels; 75 pixels through a wall, 0 pixels where a left-out thing is seen first, 13 pixels where no line of sight meets a left-out thing at all, and the tool then skips its shadow test. So: not shown broken, not proven clean, UNKNOWN. A run that draws each left-out thing by itself at that place is queued (about 4:40 PM); if a seen thing is left out you get it HIGH at once.
2. A correction to play-70 and play-61: "no Blender on PATH" was a wrong reason (details attached).
3. Piece 459-1 began at 4:18 PM MT; older words on the 6 m rows found and read as overruled by mail 459 (attached).
4. team/play is 62d4cb1 (holds build 624d9f7); no checks on it yet.

## Details

### 1. The wide check, desktop setting (MEASURED)

- Command: `node tools/measure.mjs --same --grid --tier desktop --things <list> --point <places>` in the side tree wt-bust.
- 84 places ran on tree 7b72518 with the list of 19 things (before play-61); 68 places ran 3:37:04 to 4:14:42 PM MT on tree 2b4c7bb (the tip of play-61) with the list of 21 things; the four places of the Paintings gallery (paintings0/e, /w, /s, /n) ran again on 2b4c7bb with 21 things on both settings (4:14:53 to 4:18:29 PM MT) and give the same picture on both. Run 4 ended "exit 1", which is the tool's word for "some place differs".
- Rows gathered: `wt-bust/out/work/p61/grid-desktop-all.json` ("desktop rows 152 of 152"), `grid-quest-all.json` ("quest rows 152 of 152").
- The seven places that differ on desktop:

| Place | Bytes | Pixels | The tool's word |
|---|---|---|---|
| hall0/w | 1 | 1 | drawn through a wall only (first: Great Hall plaster; behind: the court's ceiling and trim) |
| hall0/n | 3 | 1 | drawn through a wall only (first: corridor plaster; behind: Storage) |
| lobby0/n | 3 | 2 | drawn through a wall only (first: mammoth, corridor plaster; behind: Workshop) |
| D5b/away | 5 | 3 | drawn through a wall only (first: corridor plaster; behind: office wood) |
| D16a/away | 3 | 1 | drawn through a wall only (first: corridor plaster; behind: Workshop) |
| D8b/away | 5,685 | over 400 | no sight test (the tool's limit of 400 pixels); the same place as on Quest (3,632 bytes there): the line on the Staff room's ceiling, your piece 462-1 with room builder B |
| D16b/through | 151 | 88 | 75 pixels through a wall, 13 pixels "neither", 0 pixels "seen first"; shadow test not run by the tool because of the 13 |

- D16b/through on Quest (MEASURED before): 105 bytes in 35 pixels, all through a wall. What the 13 pixels on desktop are: UNKNOWN. A guess is not given as a finding; what will be measured: the run with `--why` at D16b/through and D8b/away on desktop (queued, behind the first measuring of 459-1 which holds the browser now).
- By the reading of mail 445 point 1, the desktop setting is therefore NOT yet "met": two places are not of the through-a-wall kind (D8b/away, known and with room builder B; D16b/through, UNKNOWN).
- Most calls for one eye on desktop: paintings0/w 117 (149 with every room drawn), sculpture0/e 113 (132), D19b/through 104 (141).
- On Quest nothing new: 152 of 152, 144 same, 8 through a wall or the D8b line; the joined picture differs at staff0/w, sculpture0/w, office0/n, D20b/away (cause UNKNOWN, open item, not looked at yet).

### 2. Correction

In play-70 and play-61 I wrote that `--props 1` was not run because there is "no Blender on PATH". That reason was wrong: Blender 4.5.3 stands at `/home/user/workspace/tools/blender-4.5.3-linux-x64/blender` (it is not on PATH, and I build with it by its full path). The run was not required for those two bundles (neither touches `pipeline/blender/room.py` or `data/props.json`), so the statement "not run" stands; only the reason given was wrong.

### 3. Piece 459-1, where it stands

- Older words found on the 6 m rows, none of them a ruling to me on H14: `kit/mail/lead-130-rulings.md` (to the checker: "The 6 m lines stay recorded and are not cured now"), `kit/mail/lead-155-night-builder.md` ("recorded, not cured in the rough pass; it is for the quality rounds"), the row's own words "(recorded, not cured in the rough pass)", and the note in `tools/play-eye.py`. My reading: mail 459 is the newer word and asks for the cure, so I go on. Say so if that is wrong.
- The record on build 854d039 still has the old rows (STATED by the record): Quest, game 557bf1e: H14-6m 0 squares, FAIL. Desktop, d76849b: 0 squares, strongest twelve 8.1, FAIL. Lamplighter and Listener at 6 m from H14 PASS on both.
- My own measuring on the newest build (tree 62d4cb1) started 4:18:29 PM MT: the checker's kinds hidesee and hides for H13 and H14 as looks (`--to`, the record is not touched), the night builder's `tools/madeout.mjs`, then the court's two fixed views with the flashlight off and the five Film hashes before. Numbers come in the next mail.
- What the place is (from the map and the look numbers, not yet from pictures): the stand-in stands at (17.24, 33.09), about 1 m east of the pool the moon throws through the third skylight (floor x 12.9 to 16.3); the moon's ray comes no nearer than x 16.94 at 3 m height. So the moon the court has does not reach it, and the wall behind it is in the dark as well. The court's walls are pale plaster already; a paler thing behind the stand-in would gain little.
- What I will try, into side folders only (room.py's own `--lamp`, nothing on team/play until measured): one small light of the night kind (cold, the kind's own rule for strength), (A) over the arch to the Lobby, (B) low on the north wall behind the place, at 2.2 m and at 3.0 m. For each: the row on both settings, the Lamplighter's and the Listener's rows at the same place, H13, both views at 3 m, and the two fixed views before and after. If the row passes only with the fixed views plainly lighter I stop and send both ways, as you said.

### 4. Tree

team/play = 62d4cb1 ("Merge build 624d9f7 into team/play ... after play-61, before piece 459-1"); rooms check "data/rooms.json is up to date". origin/build is 854d039 (records rec190); it is merged by hash before the next bundle, with the whole chain.
