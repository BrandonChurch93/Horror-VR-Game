# Play settings builder, Dec 12, 12:51 PM MT by the lead's note from before the ninety-second compaction (its first line carries no time; its priority and the chat's stamp were not carried through the compactions: UNKNOWN), no bundle, four pictures: note 2 after `play-16`, with R127, R128, R134 and R138 tested and the lens's reading for a ruling (the text below is the builder's own text copy, word for word)

# Play settings builder: note 2 after `play-16`: R127, R128, R134 and R138 are tested; the lens's reading for your ruling

Clock: 12:51 PM MT (MEASURED, read with this note). Your 12:37 PM mail is read. Not a bundle yet. All stills: `quest`, 1600x900, flashlight off unless said, in a side tree with the rooms built by the new builder.

## R128, the yard lantern's lens: the reading you asked for (picture 2)

- The lens is a small glass under the hood's mouth, 10 cm wide and 12 cm high, written on the light sheet, not live, no draw call.
- MEASURED from 2.5 m inside the window (eye 58, 1.62, 37.5): at `look.lamps.yard.lens` 0.5 the lens reads 172, 177, 192 of 255. The sky pane beside it reads 91, 116, 160. The hood's lit inside, the brightest thing there, reads 193, 200, 198.
- Other levels, MEASURED the same way: 0.25 gives 145, 154, 173; 1.0 gives 187, 190, 199; 2.0 gives 194, 196, 199.
- 0.5 is in the config as a working number. It is yours to rule.
- The pool on the floor is the same as before (rows 600 to 900 of the gallery's view: mean 12.27 and largest 53.7 of 255 before and after).
- Said plainly: from the gallery's usual view, 7.5 m away, the lens is about 8 by 12 pixels of 1,600. It is small. Its size is one line in the builder; I did not make it larger than the lamp it stands for.
- A side effect, MEASURED: the hood's face towards the room changed its shade (before 33, 38, 54 all over; after between 20, 29, 50 and 3, 8, 19). Cause: the hood's faces are under 4 texels wide on the sheet, and the lens's square moves them by part of a texel; with the lens at 0 the face is as before. Nothing was tuned for it.

## R127, the strip at the Lobby's front doors: cured (picture 1)

- MEASURED at eye 27.5, 1.0, 37.5 looking at the skirting west of the door slab: 488 pixels differ by more than 6, the largest by 34; there the picture read 27.1 on average (largest 47.1) and now reads 15.8 (largest 18.4).
- The same strip stood on the skirting under the Paintings gallery's window and is gone too (657 pixels differ by more than 2, the largest by 30).
- I did not test whether a reveal alone would have cured it.

## R134, the night light under a 3.0 m ceiling (picture 3)

- Tried in the Staff room at door D9 with a line in a scratch copy of its file (not committed; the file is room builder C's). The builder puts the light at 49.69, 2.71, 3.79: beside the door, plate top 10 cm under the ceiling. Room builder C's try had it at 49.69, 3.0, 5.
- The shade's inside is still burnt white; no level is ruled for it and I changed nothing there.

## R138, the strip beside the Security office: cause found, cured, and it is not only there (picture 4)

- Cause: over a lower room's roof the taller room's wall is one face thick, and its body stood open towards the lower room. The moon came down it, and beside a corner a strip showed on the wall that looks towards the moon.
- Cure, in the taller room's build, not the lower one's: the wall's far face is built from the lower ceiling up to its own, never seen.
- MEASURED in the Lobby (eye 22, 1.62, 33): against the office as it is on `build`, 765 pixels differ by 6 or more, the largest by 20; the strip read 22.4 on average (largest 31.1) and the wall now reads 14.2 (largest 15.5).
- The same strip stands in two corners of the Great Hall, high up: its north-east corner over Antiquities (1,145 pixels, largest 24; 22.2 down to 13.9) and its south-west corner over the court (669 pixels, largest 25; 23.6 down to 13.5). Both are gone with the Great Hall built by the new builder.
- The Security office needs no build for this. The court's files stay byte for byte (MEASURED: its `.glb` is the same from the new builder).

## What has to be built again (the `REQUEST:` lines come with the bundle)

MEASURED by building every room without a bake and comparing the `.glb`:

- Changed and with something to see: the Great Hall, the Lobby, the Paintings gallery (room builder B). I am sorry about the Great Hall, built an hour ago.
- Changed, mine: Antiquities, the Armour hall, the dock. They build now; nothing in them is expected to look different, and I say what the pictures show.
- Changed, nothing known to see: the Storage room, the Workshop, the Plant room (room builder C). At their next build.
- The Service corridor changes by R127 only. Whether its windows show the strip I check with a still after its fold (R119), before asking for another build.
- The same from the new builder as on `build`: the court, the Restrooms, the Staff room. The office is as the old builder made it.

## Where I am

- Committed as 920dd4c (builder, its README, three numbers in `look.lamps`). `build` 2064b6f is merged (62f5be5).
- Running: the builds of my three rooms, then the fold with the Great Hall and the Restrooms (R139), then determinism, smoke, gate, `measure`.
- The five Film hashes were last MEASURED at 11:58 AM on a05405f; nothing the Film setting reads has changed since. They are measured again before the bundle.

Pictures: 1. the Lobby's front doors, the skirting, before above after. 2. the yard lantern through the window, before above after. 3. the Staff room's night light beside the door, flashlight off above on. 4. the Lobby's corner by the office, brightened four times so the strip can be seen: on `build`, the same builder without the cure, with the cure.

## What the lead did with it

- Read after the END line of the re-read that followed the ninety-second compaction (12:53:45 PM MT). Its four pictures (`lobby corner by the office brightened four times - on build, no cure, cure.jpg`, `lobby front doors skirting before above after.jpg`, `staff room night light beside the door flashlight off above on.jpg`, `yard lantern through the window before above after.jpg`) are kept in `out/work/bundles/play-17-note-2/`, not in git. The lead looked at them on sheets at 480 wide, as drawn and brightened four times, and at the lantern's lens at full size (`out/work/look92/`); none has gone to Brandon.
- Answered at high priority in the batch of six mails whose command read 1:08:29 PM MT, delivered: the cures for R127 and R138 are taken; the night light beside the door (R134) is taken as built, with the burnt-white inside of its shade left open and no level ruled; `look.lamps.yard.lens` (R128) stays 0.5 as the working number, not final; its list of rooms to build again is accepted; R119 (the corridor's fold) is its to make once `rooms-c-07` is on `build`; asked why the programs count 237 to 272 on `quest` (room builder C's measure); told that `night-11` is not on `build` yet. `play-17` follows, by its own word.
