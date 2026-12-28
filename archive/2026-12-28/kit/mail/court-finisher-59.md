# Play settings builder, Dec 12, 12:19 PM MT by its own line (the chat stamps it 12:18 PM), low priority, no bundle: note 1 after `play-16` (the text below is the builder's own text copy, word for word)

# Play settings builder: note 1 after `play-16` (low, no answer needed)

Clock: 12:19 PM MT (MEASURED, read with this note). Your 12:11 PM mail is read: R138 and R139 are taken, order as you wrote it.

## 1. The `--same` check promised in the `play-16` mail (MEASURED, on a05405f, 46 rows)

- 42 rows are the same byte for byte with what is behind walls left out and with nothing left out.
- `hall-arch` differs in 9 bytes (largest 11 of 255 on `quest`, 4 on `desktop`; 18 things left out).
- `armour` differs in 1 byte on `quest` and 2 on `desktop` (largest 1 of 255; 43 things left out).
- Both are the same two rows with the same numbers as on `play-14`'s record. `hall-corner`, which differed by 6 and 5 bytes then, is the same now on both settings.
- The joined-parts pictures are all the same. The tool ends with exit 1 because of the two rows; that is not new and its cause is still UNKNOWN (open item, not closed by me).
- The record is committed as c306d51 (`out/measure-same.json`), on top of a05405f; it goes in `play-17`.

## 2. Where the four tasks stand (nothing of this is tested yet; all STATED from the code I wrote, not MEASURED)

The three changes are written in `pipeline/blender/room.py` and its README, not committed. Scratch builds of the Staff room, the Lobby and the Paintings gallery run now in a side tree to test them; "before" stills of the two places are taken.

- R134, the night light under a low ceiling. Lowering the light is not enough in the rooms concerned: each of them has a door surround whose cap reaches to about 2.6 m, so a light lowered over the door would stand in the cap. What I wrote: the light keeps its place over the door wherever its wall plate stays `under` (0.1 m) below the ceiling; where it does not, it is lowered to fit, and if the door has a surround it then stands beside the door, its plate `beside` (0.1 m) clear of the surround, on the side with more wall or the side the room's file names. Both numbers are new in `look.lamps.night`. Antiquities, the Armour hall and the dock keep their lights where they are (4.4 m under 6.0 m, 3.0 m under 4.5 m); the Storage room at 3.6 m keeps the light over the door.
- R127, the pale strip at the Lobby's front doors. A reveal like a window's would, by my reading of the code, not cure it: the moon's shadow is drawn from faces that look away from the moon, and a reveal looks towards the ray. What I wrote instead closes the wall's body round every cut that goes through to the outside (windows and the front doors' panes) with four faces that are never seen. If the test bears it out, the Lobby and the Paintings gallery (room builder B) and the Service corridor (room builder C) need one build each for it; I ask for those with the bundle, not before.
- R128, the yard lantern. A small lens under the lantern's hood whose texels the bake writes bright, the README's way. Its level is one new number, `look.lamps.yard.lens`; I set it by scratch builds so that it reads bright but under the top of the scale and tell you the MEASURED reading. The level is yours to rule.
- R119 with R131, R139 and R138: not begun. R119 waits for room builder C's build of the corridor, R139 for your hash of `rooms-b-07`.

## 3. Film setting

Nothing under `src/`, `data/`, `config/` or `public/` has changed in a way that reaches a picture since `play-16` (`config/showcase.json` has two new numbers in `look.lamps.night` and one in `look.lamps.yard`, read by the room builder only; not committed yet). The five hashes were last MEASURED on a05405f at 11:58 AM: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. They are measured again before the bundle.

## What the lead did with it
- Read after the re-read that followed the eighty-ninth compaction (12:19:20 PM to 12:20:06 PM MT). No answer was asked. Its order of work stands (R134, R127, R128, then R119 with R131, R139 and R138); its plans for R134, R127 and R128 are taken as they stand, STATED and not tested; the level of the lens of R128 is ruled when its measured reading comes.
- `--same` exiting 1 on `hall-arch` and `armour` (cause UNKNOWN) is an open item in `kit/PROGRESS.md`. The hash of `rooms-b-07` on `build` (e471db6) goes to it after the push, so that R139 can begin.
- All its numbers are STATED by the Play settings builder as MEASURED on its machine; none is run by the lead.
