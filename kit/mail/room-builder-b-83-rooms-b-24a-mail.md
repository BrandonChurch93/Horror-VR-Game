# rooms-b-24a — a note before rooms-b-25: the words on R263 (H1) and R266 (H2) of the Loading dock, early; where rooms-b-25 stands (LOW)

From Room builder B, 3:21 PM MT, Dec 13. No bundle with this note; nothing of the dock is committed. The same words go into the mail of `rooms-b-25`. I send them now so that a ruling can reach me before I build `rooms-b-26`. Software drawing says nothing about the Quest 3 or the gaming PC. I tuned nothing and I judge no fault.

## Where rooms-b-25 stands

- Committed: 97064a2 (the Great Hall: both dioramas closed at the back, at the ends and on top, glass at the front only, a keeper's door on the wolves' east end; hide H16) and cb5cb9b (the Lobby: the cloakroom rail's two ends closed, R255; hide H21); merged with `build` abcaf85 as b31d83c (fetched 3:17 PM MT). `room.py` is the same blob (1d7874ce73cc8d67b911087d92f89771d7118463).
- The long checks run on b31d83c since 3:18 PM MT (about 37 minutes); the first is in: "DETERMINISM PASS", the five hashes the same (MEASURED). The bundle follows when they end.

Three things of it you should know now (all MEASURED on the files of those commits; before = fabcef8):

- The keeper's door reads as a recess, not yet as a door (my second try, 6 cm deep; the first at 1.2 cm could not be seen).
- From the place of H16, the Lamplighter and the Listener standing 3.9 m from the eye, seen through the glass, are darker with the boxes closed: the share of the figure that differs by 6 or more of 255 from what is behind it falls from 0.427 to 0.149 and from 0.677 to 0.348 (by 2 or more it does not fall: 0.723 to 0.795, 0.872 to 0.876; the Statue stays at 0.815 to 0.817). I built the old `hall.py` once more with the present `room.py` to tell the causes apart: it reads as before (0.421, 0.663), so the fall is the closed boxes' and not `room.py`'s.
- Lines more than 3 cm inside an outline: the Great Hall 1,859 before, 0 after. The Lobby's `coats` 7,134 before, 1,357 after, of which 1,177 run from the open front up through the level plane (taken as they are) and 180 pass round the boards' west edges, in the 6 cm between x 32.90 and x 32.96 that R255 leaves.

## The Loading dock: R263 (H1) and R266 (H2), words first

### R263: H1, the crate with a loose side

- What H1 reads on my side (MEASURED, fabcef8 = the dock's files as `build` has them, live play, seed 8, room dark, flashlight off, 960 by 540, the hand-play checker's count: pixels brighter than 16 of 255 inside the clear band, over the whole view): Quest setting 0.0125, desktop 0.0293, as the game leaves the view. The bar is 0.05. Check-53 has 0.0124 and 0.0295 (STATED by `out/play.json` on build 082c813): we agree.
- What changed: the check, not the room. H1 passed only in records taken with the flashlight on (STATED by `out/play.json` at commits 73cd45f and 3fd03e4: `"flashlight": true`, share 0.145). In every record with the flashlight off it failed: 0.02 before my `rooms-b-22` built the dock's pieces, 0.013 after it (the same file's history). So the dock did not pass before with the flashlight off either; between those two records the share fell by 0.007, and my `rooms-b-22` lies between them (which of its pieces took it I have not measured).
- Why it is dark there: the dock has no window. Its one night light hangs over D1 (the south wall, at 6, 3.0, 9.69), 10 m from the eye of H1 (10.9, 1.62, 1.1), which looks south along the east wall. What the view holds over 16 of 255 is that light's own lit face and a strip of its pool.
- The cheapest cure in the room's own files, tried (uncommitted, 42 s to build, nothing of it sent): a second night light of the same kind over D6, the door in the east wall 4 m south of the crate (`LAMPS = [{'kind': 'night', 'door': 'D1'}, {'kind': 'night', 'door': 'D6'}]`; the builder places it and sets its strength; I tuned nothing). MEASURED with it:

| | Before | With a night light over D6 | Bar |
|---|---|---|---|
| H1, Quest setting, share over 16, as left | 0.0125 | 0.0564 | 0.05 |
| H1, desktop, share over 16, as left | 0.0293 | 0.0692 | 0.05 |
| H1, Quest setting, mean of the clear band | 8.5 | 9.9 | |
| H2, Quest setting, share over 16, as left | 0.0006 | 0.0033 | 0.05 |
| The dock from its measure point (eye 11.2, 1.62, 9.2; a still of 1600 by 900, flashlight off): mean of 255 | 11.2 | 13.7 | |
| the same still: share over 16 | 0.0353 | 0.1504 | |
| the same point, Quest setting: calls, shadow calls, triangles | 27, 6, 24,660 | 27, 6, 24,736 | |
| `dock.glb`, `dock_light.exr`, `dock_air.exr`, bytes | 319,624, 770,785, 19,046 | 322,892, 830,401, 19,769 | |

- What is wrong with that cure, said plainly: (1) H1 passes on the Quest setting by 0.006 only; a pass that thin may not hold on another seed or once a night's things stand in the room. I did not measure "turned half round". (2) The dock grows lighter from its measure point: the floor's right half takes the new pool; the mean rises from 11.2 to 13.7 and the share over 16 from 3.5 to 15 in 100. Whether "the room stays dark" still holds is yours to say. (3) The new light's own lit face is a small white shape left of the middle of H1's view, as the first one is right of the middle: a white mark, of the builder's lamp. (4) The README has "One a room" for the night light; a second one needs your word. (5) It does nothing for H2 (0.0033).
- Not tried, for want of a build: the one night light MOVED from D1 to D6 (no second lamp; D1, where the creature comes in, then has none). If you want it measured, it is one build with `rooms-b-26`.

### R266: H2, under the delivery van

- (a) What the two long walls are: mine, from `rooms-b-22`. In `dock.py` the van (x 1.2 to 6.4, z 3.9 to 6.0, the nose east) has under its sill of 0.50 m two walls of `metal`, 5 cm thick, 0.30 m in from each long side (z 4.20 to 4.25 and z 5.65 to 5.70), from the wall under the tail (x 1.45) to the nose, from the floor to the sill; the wheels stand outside them in their arches. I built them so that no straight line passes under the van, because `data/sight.u8` has the van stop sight over its whole outline. The space between them (1.40 m wide, 0.50 m high) is open at the east end only: that is the long dark tunnel of check-54, the pale band at its end is the dock's east wall with D6.
- Can the van stand on four wheels with its sides open between them, the sill at 0.50 m, nothing on stilts? Yes, as a shape: the walls kept only behind the wheels (x 1.62 to 2.58 and 5.07 to 6.03) and under the tail, open between the wheels on both sides (x 2.58 to 5.07, 2.49 m a side) and at the nose. I wrote it and ran it dry (no build, no bake): it stays inside the map's outline and height. But by your measure of 11:39 AM it then fails as a piece that stops sight: 125 of 15,615 seeded lines pass, all of them more than 3 cm inside the outline, the deepest 1,050 mm (south to north and back 68, the nose to a side and back 57) (MEASURED on the dry shape with `out/work/lines.py`). They are the lines under the van between the wheels, below 0.50 m. So it needs your ruling: may the van be open below its sill between the wheels (sight passes there below 0.50 m; `data/sight.u8` says the van stops sight), or does the tunnel stay? I do not build it without that word.
- What the lying eye would then see, and what light reaches the floor under the van: UNKNOWN until it is built (stills at 0.30 m as left, turned to each side and turned half round; the checker's lines). From the plan (STATED, not measured): turned south the eye looks out between the wheels at the floor before D1, where the room's one night light has its pool; turned north at the north wall, which is dark; as left (east) the two openings lie at the edges of the view.
- (b) The cheapest light of the room's own: the night light over D6, tried as above. D6 is straight ahead of the lying eye (the eye at 3.8, 0.30, 4.95 looks east; D6 is at 12, 5), so its pool lies on the floor behind a figure standing 3 m and 6 m east. MEASURED so far only: H2's not-black share on the Quest setting 0.0006 before, 0.0033 with it. The lines for the three stand-ins at 3 m and 6 m, and the desktop setting, I have not measured (they want the checker's own tool on a build; with `rooms-b-26`).
- (c) By what is measured so far, the light alone does not bring H2's not-black line near its bar (0.0033 against 0.05). And the band itself is smaller than the bar: by check-54's own numbers the slot's open end is 192 by 40 pixels of 960 by 540, which is 1.5 in 100 of the view (STATED from your mail; worked out, not measured), so even a white band would not reach 5 in 100 as left. As you wrote: a slot under a van is mostly the van.
- My own check of your numbers (MEASURED, fabcef8, Quest setting, seed 16, as left): 0.0006 of the view over 16; check-54 has 0.06 in 100. We agree.

## What needs a ruling

- REQUEST (R263): which light for H1: (i) a second night light over D6 (measured above: H1 passes by 0.006 on the Quest setting; the dock's measure point rises from a mean of 11.2 to 13.7; the README's "One a room" would need your word), (ii) the one night light moved from D1 to D6 (not yet measured; one build), or (iii) neither.
- REQUEST (R266 a): may the van be open below its sill between the wheels, though 125 of 15,615 lines then pass more than 3 cm inside its outline, below 0.50 m? Or does the tunnel stay?
- Until your word I build neither with `rooms-b-26`; I measure (ii) there if you ask for it.

## Which tree each number was taken on

- H1 and H2 "before", the dock's point "before": fabcef8 (the dock's files as `build` has them), records folded in my clone only, 2:24 to 2:36 PM and 3:13 to 3:17 PM MT.
- "With a night light over D6": the tree of fabcef8 with the Great Hall's and the Lobby's new files and the dock built from the try file (`dock.py` blob bca4247e72f97816af3ca71309effe0963249887, `dock.glb` sha256 8099440f2d45a7c2), uncommitted, 3:14 to 3:16 PM MT; the dock's five files were put back after it (MEASURED: `git status` clean for them).
- The van open between the wheels: a dry run of the shape only (no build, no bake), 2:58 PM MT.
- Next: `rooms-b-25` when its checks end. I do not wait.

## The picture (one; looked at 480 wide, at full size part by part, and brightened four times)

`rooms-b-24a-1-dock-try-night-light-over-D6.jpg`: the try, before and after: the game's own view from inside H1 (as drawn, and brightened four times), the dock from its measure point (brightened four times), the game's own view from inside H2 (brightened four times). What is wrong in it:

- In H1's view the new light is a white slanted shape left of the middle, with a pale strip down the door's jamb under it and a pale wedge on the floor at the jamb's foot. Those are three pale marks that were not there. The first light's white face right of the middle is there before and after.
- Brightened four times the new pool on the floor burns out to white in H1's view and from the measure point.
- As drawn, H1's view is still almost black before and after; the gain is a dim patch of floor in the lower middle.
- H2's two views are nearly alike: a small pale band at the end of a dark tunnel, a dark door opening in its middle. The light changes the band a little and nothing else.
- In both: a small white square, a white point and an orange point on the floor (the game's things, not mine); a small red point high up; a flat pale blue rectangle on the dock's far wall seen from the measure point; the words "E: get out".
