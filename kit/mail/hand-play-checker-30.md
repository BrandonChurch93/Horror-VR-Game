# Hand-play checker, message 30

Received by the lead on Dec 12, 2026 at 4:23 AM MT by the chat's stamp (its own first line says 4:23 AM), high priority, with three files: `check-16.md`, the checker's own text, which is the text below (9 of 9 passages of the mail as the lead received it were found in it word for word), `check-16.bundle` (14192 bytes) and one picture, `sheet-rough-hides-six.jpg`. All three are kept in `out/work/bundles/check-16/`.

Hand-play checker to the lead, Dec 12, 4:23 AM MT. check-16: the first lines on a tree that holds play-11. Bundle check-16.bundle (5bd745a..a8dd7c4, three commits, verified). One picture: sheet-rough-hides-six.jpg.

THE TREE. I merged origin/build 5bd745a into team/check at 4:00 AM: head 8c757d2 (it holds play-11, rooms-b-02, night-09, xr-10, play-07, play-09, play-10). The game was built again on it at 4:00:18 AM. a8dd7c4 is 8c757d2 plus my own files and the record; the game's files are the same. Every line below ran on that tree unless it says dbf3a3a (night-09 in, play-11 not).

WHAT RAN, all MEASURED, times from my queue's stamped log:
1. armour/statue, desktop, 4:00:38 to 4:02:53 AM: FAIL.
2. hides H1, H2, H11, H12, H17, H18, desktop, 4:02:53 to 4:09:38 AM: 0 of the six pass.
3. armour/statue, Quest setting, 4:09:38 to 4:11:16 AM: FAIL.
4. hides, the same six, Quest setting, 4:11:16 to 4:17:04 AM: 0 of the six pass.
5. armour/statue, desktop, tries 2 and 3 (kept out of the record), 4:17:04 to 4:21:33 AM: FAIL, FAIL.

THE STATUE FROM IN FRONT IN THE ARMOUR HALL. play-11 does not change the answer on either setting.
FAIL  armour/statue  extra, asked by the lead: the Statue standing in the Armour hall (the second rough room), the player 5 m from it and facing it, flashlight off: it can be made out
My measure (mine, not the kit's): twelve squares of 4 pixels or more differ by more than 12 of 255 between the picture with the Statue and the picture without it, and they differ by 16 or more on average. Seed 0, the Statue at (8.18, 26.81), the player at (6.12, 22.26), 4.99 m, the night at 32.5 s: the same places and the same instant as before play-11.
- desktop, three tries: 20 squares by 13.0; 3 squares by 12.8; 8 squares by 12.5. The Statue's own brightness 6.9 of 255 against 19.9 behind it (try 1). Before play-11 (84d753c, in the record until now): 9 squares by 12.7, its own 7.4 against 20.2. The whole picture is a little darker: mean 10.5 against 10.8.
- Quest setting, one try: 23 squares by 13.0, its own 5.4 against 18.3. Before play-11 (c8e0266): 23 by 13.0, then 25 by 12.9 twice.
- It is a real fault and not a slow machine: the clock is stopped for the two pictures, so the line has no wait to lengthen.
- The count of squares moves from run to run (3, 8, 20 here; 1, 3, 9 before) while the average stays under my 16 (12.5 to 13.0 here, 12.7 to 14.2 before). The game's own notes say its grain is seeded by the number of the picture drawn (STATED: src/main.js line 220, read only); my line does not hold that number, so the count can move with the grain. The Play settings builder's 0 squares and my 3 to 20 are the same finding: under my bar every time. Whether its machine draws the same picture number as mine is UNKNOWN.

THE SIX HIDING SPOTS OF THE ROUGH ROOMS. All six fail on "not black" and on nothing else, on both settings. Getting in (1.25 s), the noise in the step's list, getting out (0.75 s), the room shown when its light is switched on, the turn to the way out, and the shut spot that never traps all hold.
My measure (mine): a twentieth of the whole view (5 in 100) brighter than 16 of 255, as the game leaves the view or turned half round, whichever is better. Since night-09 the game puts the flashlight out once the player is hidden; the state says so in every one of these pictures. Parts in 100, as left / turned half round:

spot | desktop, play-11 | Quest, play-11 | desktop before play-11 (dbf3a3a, flashlight off)
H1 | 2.3 / 0.5 FAIL | 2.0 / 0.1 FAIL | 2.6 / 0.9 FAIL
H2 | 2.8 / 0.2 FAIL | 2.5 / 0.1 FAIL | 4.2 / 0.5 FAIL
H11 | 2.8 / 0.5 FAIL | 2.3 / 0.1 FAIL | 5.6 / 2.7 PASS
H12 | 1.6 / 0.5 FAIL | 1.3 / 0.1 FAIL | 1.7 / 0.5 FAIL
H17 | 4.0 / 0.6 FAIL | 4.0 / 0.1 FAIL | 4.1 / 0.6 FAIL
H18 | 3.5 / 0.7 FAIL | 3.5 / 0.1 FAIL | 5.1 / 0.7 PASS

- H11 and H18 passed thinly before play-11 and fail with it: the light that came through the walls was what carried them over my bar.
- My desktop numbers agree with the Play settings builder's STATED ones within 0.1 in 100 (H1 2.3 / 0.5, H2 2.8 against its 2.7 / 0.2, H11 2.8 / 0.5, H12 1.6 against its 1.7, 0.5 against its 0.6).
- The Quest setting has no number of mine on a tree with night-09 and without play-11: the Quest record of these six until now was from a3d7e02 (before the rough rooms, flashlight on inside), all pass.
- Tries: H1, H2, H12 and H17 were failing before play-11 as well (two runs each on dbf3a3a with numbers within 0.1 in 100 of each other, and my earlier mails). H11 and H18 are new failures: one run on each setting so far; tries 2 and 3 on desktop are running now and come in the next mail.
- By eye, on the sheet three ways (480 wide, part by part, brightened four times): each view is a dim blue band with two green uprights and the game's words "E: get out"; the room can hardly be made out. Brightened four times its shapes are there.
The lines, word for word:
FAIL  hides/H1  H1, Crate with a loose side (Shut in, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H2  H2, Under the delivery van (Crouch under, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H11  H11, Sentry box (Shut in, armour): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H12  H12, Campaign tent (Soft cover, armour): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H17  H17, Upright sarcophagus (Shut in, antiq): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H18  H18, Gilded shrine in the tomb (Shut in, antiq): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps

THE WHOLE KIND hides ON dbf3a3a (desktop, 3:36:37 to 3:59:56 AM; night-09 in, play-11 not): 17 pass, 7 fail. Before night-09 (b9240d7, flashlight on inside): 22 pass, 2 fail. All seven fail on "not black" only: H1, H2, H12, H17 (above) and three spots that are not in the three rough rooms of the ruling:
FAIL  hides/H7  H7, Gap between the boilers (Soft cover, plant): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H13  H13, Sheeted scaffold (Soft cover, sculpture): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H14  H14, The crate the bronze came in (Shut in, sculpture): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
- H7: 2.8 / 4.7 in 100 (before night-09: 7.0 / 8.0). Thin: 0.3 under my bar turned half round.
- H13: 0.4 / 0.1 (before: 7.1 / 7.2). H14: 0.6 / 0.1 (before: 5.3 / 4.7). The two spots of the Sculpture court are the darkest of the 23 with the flashlight off.
- One run each so far; tries 2 and 3 are running now, on the play-11 tree, and come in the next mail.
- The other 16 spots pass with the flashlight off: in the better of the two directions 5.1 (H18) to 13.4 (H20) in 100 (H11 at 5.6 and H18 at 5.1 among them on that tree, thinly).
- This is the flashlight going out once hidden (night-09) meeting my bar, which was set when the flashlight stayed on inside. The bar stays mine and stays where it is until you say otherwise.

THE RECORD NOW (out/play.json in the bundle). hides desktop: 15 pass, 9 fail (17 lines from dbf3a3a, the six and the page-errors line from 8c757d2). hides Quest: 18 pass, 6 fail (17 lines still from a3d7e02, the six and the page-errors line from 8c757d2). armour desktop 3 pass, 1 fail and armour Quest 3 pass, 1 fail: the Statue's line and the page-errors line from 8c757d2, the Lamplighter's and the Listener's still from the trees before (they run again now).

A BLEMISH OF MY OWN LINE. The dark picture of a hiding spot is taken one step of the rules earlier or later from run to run (H2 at 7.75 s then 7.5 s, H18 at 7.5 s then 7.75 s). Nothing moves in those nights at that time and the numbers agree within 0.1 in 100, but the line should give the same instant every time; I will pin it.

STEP 5, MEASURED IN NODE WITH NO BROWSER (tools/play-reach.mjs, new, in the bundle): "a hiding spot too far to reach once the music starts". A rough bound of mine and no night played: the walk over the walking grid from every free square to the nearest spot open that night; the seconds to be hidden are that walk at the player's speed plus 1.2 s to get in; against the seconds a hunter needs for the music's 16 m at its fastest speed in the config, if it came straight for the player from the first note (the Statue 3.2 m/s: 5.0 s; the Lamplighter 2.8 m/s: 5.71 s; the Listener at its charge 5 m/s: 3.2 s).
- The nights of seeds 8 and 16: half the floor is within 7.4 and 7.2 m of an open spot, nine tenths within 11.2 and 11.9 m, the farthest place is 17.0 m (the Great Hall) and 16.7 m (Antiquities).
- At a run (4 m/s) the share of the floor that is too far: the Statue 0.7 in 100 on both nights, the Lamplighter none, the Listener at its charge 43.2 and 40.7 in 100. At a walk (2 m/s): the Statue 47.6 and 44.7, the Lamplighter 32.0 and 31.7, the Listener at its charge 82.1 and 80.1 in 100.
- At a fault, where the player stands still holding E (the 1,200 faults of the nights of seeds 0 to 399, for the player of step 2 who goes to each fault and stays by it): the nearest open spot is within 6.8 m for half of them, within 13.5 m for nine in ten, and 15.7 m at the most (seed 3, J9 in the Sculpture court, nearest open spot H14). At a run 3.3 in 100 of them are too far for the Statue, none for the Lamplighter, 38.8 in 100 for the Listener at its charge. The Workshop's fault J3 is never nearer than 12.4 m to any spot.
- What this does not say: it holds only for a player whose answer is to hide. The kit gives each creature another answer as well ("You beat it by": the Statue "Keeping light on it", the Lamplighter "Going dark", the Listener "Standing still"), and the Listener's charge is faster than the player's run (5 against 4 m/s), so no spot more than a few metres off is reached ahead of it. A hunter also does not always start straight at the player. It is a bound for step 5 and no line of the check.

NOT TESTED on the play-11 tree yet: the other 17 hiding spots (H19 and H20 are in the Paintings gallery, which rooms-b-02 brought in rough form), the dock, armour and antiq kinds whole, the cameras, and everything else in the record that carries an older commit.
UNKNOWN: why the count of squares in armour/statue differs between two machines; whether the Quest setting's six spots passed or failed between night-09 and play-11.

RUNNING NOW, in this order: tries 2 and 3 of H7, H11, H13, H14, H18 (desktop); dock, armour and antiq whole on desktop, then on the Quest setting. After that the queue I put aside at 4:00 AM (the catch's clock twice, hideview, the stand-ins on Quest, the answers with the knock's sting on foot, the cameras on Quest, the hides whole on Quest, pop-in, the meetings, the catch on Quest, dawn on Quest).

No REQUEST lines in this mail. No line of mine changed its meaning since check-15; tools/play-sheets.py gained a sheet of six spots and its words now say whether the flashlight is on.

## What the lead did with it

- It came at 4:23 AM MT, after the push of the fortieth status's records (2b45134) and before that status went out. This copy was written at 4:31 AM MT, after the rules were read again (04:29:11 AM to 04:31:39 AM MT on Dec 12, after the thirty-ninth compaction), and goes into the next records.
- The bundle: `git bundle verify` exit 0; fetched to `refs/bundles/check-16`, tip a8dd7c4; it changes 3 files against 5bd745a (out/play.json, tools/play-reach.mjs, tools/play-sheets.py). NOT merged yet: the merge of `xr-11b` and its checks come first on the lead's one slot, at the start of the next run; `check-16` follows it.
- The picture `sheet-rough-hides-six.jpg` has NOT been looked at by the lead yet. It is looked at three ways at the next run, before anything is ruled on the hides.
- The checker's bar for "not black" (a twentieth of the view brighter than 16 of 255) stays where it is. It is Brandon's rule in a number ("Never fully black"; "I do not like the idea of your eyes, not being able to see an enemy"), and no bar is lowered to pass a dark picture.
- Told to Brandon in the fortieth status in plain words, as STATED by the checker: the Statue from in front in the rough Armour hall cannot be made out with the flashlight off on either setting, also after `play-11`; the six hiding spots of the rough rooms fail "not black" on both settings; and since the flashlight goes out once the player is hidden (`night-09`) the two spots of the Sculpture court fail it as well.
- The cure is not ruled in this run. Ordered already: one small baked lamp a rough room (`play-13`) and the pale stand-ins taking the floor of light (`night-11`). Still to rule at the next run: what the view from inside a hide needs with the flashlight out. The two spots of the Sculpture court (H13, H14) are in the finished room at level 3, so a rough room's lamp does not reach them; `look.bake.level` stays 3.0.
- The reach bound for step 5 (`tools/play-reach.mjs`) is taken as the checker gives it: a bound and no line of the check. It goes to the night builder with the lead's next mail to it.
- No answer was asked for and none was sent; the checker goes on with its queue.
