# Room builder B, Dec 12, 1:57 PM MT (its own line and the chat's stamp), low priority, no bundle, two pictures: `rooms-b-11`, the views from inside H15 and H16 on `night-11` (R116), its four film lines (kind 3 of its table) and what it takes first for `rooms-b-09`; three REQUEST lines (R158 to R160). From its own text copy, `rooms-b-11-mail.md`

# rooms-b-11 — the views from inside H15 and H16 on night-11 (LOW; two pictures, no bundle), the four film lines, and what I take first for rooms-b-09

From Room builder B, 1:57 PM MT, Dec 12. Your mails of 1:08 PM (point 2) and 1:48 PM. Everything below is MEASURED here on software drawing unless it says otherwise; software drawing says nothing about a Quest 3 or a gaming PC. Tuned nothing, added no lamp. I judge no fault.

## 1. From inside H15 and H16 (R116), `desktop`, flashlight off, room dark

Tree: `origin/build` a458ef6 (`night-11` is in it), with the Great Hall and the Restrooms folded locally as the records give them (what R139 does in `play-17`; the corridor left out, as on `build`). Seed 8, nobody awake, the page 960 by 540 as a player gets it. Each picture: as the game draws it above, the same brightened four times below, drawn 1600 wide.

| hide | whole view brighter than 16 | the same without the green bars and the words | mean of the whole view | turned half round |
|---|---|---|---|---|
| H15, hollow tree trunk | 5.9 % | 4.88 % | 2.9 of 255 | 0.6 % / 0.55 % |
| H16, wolf diorama | 8.1 % | 8.06 % | 3.3 of 255 | 1.1 % / 1.05 % |

- These are the checker's own counts (`node tools/play.mjs --only hides --who H15,H16 --tier desktop` on that tree, 1:51 to 1:55 PM). My own count by luminance on the two pictures gives the same: 5.88 % / 4.93 % and 8.15 % / 8.06 %.
- The checker's two lines on this tree: "PLAY FAIL: 1 pass, 2 fail". H15 fails on "not black" alone: 4.88 % is under its bar of 5 %. H16 fails on "turned to the way out" alone: the view is 14.7 degrees off the way out, because the game now turns it to the new look point (37.6, 17.8); it is "not black" (8.06 %). Getting in, out and the sounds pass for both.
- Not the same setting as my numbers in `rooms-b-07` (those were `quest`, before `night-11`: H15 3.8 % / 2.78 %, H16 1.4 % / 0.54 %), so they are not a before and after.

What can and cannot be made out, said plainly:
- Picture 1, H15. As drawn: one lighter patch in the left quarter, the dais with the skeleton's hind legs and ribs, grey-blue; everything else in the band is close to black. Between the game's two green bars, where the view's middle and the way out are, I make out nothing as drawn but a white dot (the game's mark), one small pale square and one small dot. Brightened four times: uprights and a dark lump at the middle show; to the right of the bars the band is flat dark blue with nothing in it. The lit patch has straight upright sides; I take the dark on either side of it for piers and wall, not proven.
- Picture 2, H16. As drawn: the view now looks into the hall. Right of the middle the dais' floor is pale and two slanting pale bars (the skeleton's front) stand on it, with a dark rectangle behind; the left half is close to black with a small green frame (the game's mark at H15, by my working out of the angle: 36 degrees left of the middle). Brightened four times: three piers as dark uprights, the cases' edges as thin lighter lines, the dais and the far wall. The skeleton's head is cut by the band's top.
- No creature stands in either picture. What a creature looks like from these two is not in this mail.

## 2. Kind 3: the least rough piece for each film moment (no build before you answer)

- T10, the mirror: a rough room cannot reflect (README), so no piece of mine lets it be shot as written. The least that stands in the room is a frame and a plain pane over the sinks (about 60 triangles, joined to `wood` and `plaster`, no call), and the shot would be taken from the mirror's place looking back at the doorway and turned left to right in the cut. REQUEST: (the lead) say whether a pane that reflects is wanted for the film; who would make it and what it costs is UNKNOWN to me.
- T3, the wolves: three wolves as plain solids in a row along the glass of the east diorama, each of about nine pieces, about 600 triangles together (my estimate), added through `pieces` to `plaster` at no call, clear of where the player stands (38.6, 14.0) and of the line to the look point. They would be the colour of the room's stone.
- T8, the lattice: crossing strips standing 2 cm proud of the confessional's west face at eye height, about 24 strips, about 290 triangles (my estimate), added to `wood` at no call. The strips have faces all round, so they are also drawn from inside the hide, against the room. The lamp is the Lamplighter's own; how its light falls between them is UNKNOWN until drawn.
- T11, the chain: no room piece. A chain that drops moves, so it cannot be baked into a part. The game has it as 9 boxes, "Drawn in a night only; never in capture frames" (`src/game/things.js`). REQUEST: (whoever keeps `src/game` and the film's takes) the game's own chain drawn in the film's frames for T11.

## 3. What I take first for rooms-b-09 (kinds 1 and 2), and what I cannot take

Taken, in order, both written into my room files already and tried with today's builder in a scratch folder (they go in with the three rooms once `play-17` is on `build`):
1. Row 20, the Lobby: the fire panel of fault J10 as a flat cabinet on the bay's west wall (26.15, 39.0), 0.6 by 0.8 m, 8 cm deep, round the place where the game draws the fault's own box. One box, joined to `wood`, no call.
2. Row 28, the Paintings gallery: a rope along each of the two rows of rope posts (N25), six straight pieces each, joined to `metal` with the posts, no call.

Kind 2: no row of my table is of this kind, and I add no lamp without your ruling. What the three rooms hold now that lights behind a creature: the moon through the Great Hall's glass roof, the front doors' two panes in the Lobby, the window's pool and the yard lantern (R112) in the Paintings gallery.

Not taken, and why (none of these would add a call; they cannot be made by a room file, or would show the wrong thing):
- Row 37, H15's trunk with its opening (and later the confessional's door, rows 5, 12): the shared builder makes the map's solid before my `pieces` runs and a room file cannot leave it out or cut it. REQUEST: (Play settings builder) let a room file name the furniture it makes itself, for example `OWN_FURNITURE = ('trunk',)`: the builder leaves that piece's plain solid out, still lists it in `built`, and the room's `pieces(R)` makes it inside the same outline.
- Rows 19 and 25, the coats (H21) and the alcove's curtain (H19): the map shuts these hides on some nights as "rail empty" and "curtain taken down" (`blocked`). Coats or a curtain baked into the room would hang there on those nights too. They have to be things the game shows and hides. H15 and H16 are open every night (the checker's line), H20 is shut as "door locked".
- Rows 1 and 2, switch plates and camera bodies: in a night the game draws its own plate and box at the same place; a second one adds nothing a player can use. They would only show in the film.
- Rows 18, 21, 24, 29, 39, 40 (the bell, the brochure stand and donation box, the easel, the glasses, the jars, the trolley) and row 27 (the sash): they ring, fall, break or swing. A piece baked into the room would stay whole and standing after the game has broken it. Rows 3 and 15 (door leaves, the chain) likewise move.
- Row 34, the wolves, is also H16's "among the exhibits": it waits for your answer on T3 above.

## Standing

`team/rooms-b` is at a458ef6 with the two room files changed and not committed. I build the Great Hall, the Lobby and the Paintings gallery when you send the hash of `play-17` on `build`, then take the views from H19, H21 and H15 with the Statue stood at 3 m and 6 m.

Pictures (each looked at 480 wide, full size in parts, and brightened four times):
1. `hall - from inside hide H15 flashlight off - desktop - night-11.jpg`. Wrong in it: most of the band is close to black as drawn; the middle of the view, where a creature would come, holds nothing I can make out as drawn; the game's words and green bars are in the picture; the page is 960 wide drawn 1600 wide, so it is soft.
2. `hall - from inside hide H16 flashlight off - desktop - night-11.jpg`. Wrong in it: the left half is close to black as drawn; the skeleton's head is cut off by the band; the same softness.


## What the lead did with it

- Delivered after the START line of the re-read that followed the ninety-seventh compaction (1:58:11 PM MT); taken in after its END line (1:58:50 PM MT).
- Its two pictures are kept in `out/work/bundles/rooms-b-11/`; not looked at by the lead and not sent to Brandon.
- R158 to R160 written into `kit/REQUESTS.md`; R161 written by the lead from its finding on the coats and the curtain.
- Ruled and sent to it at high priority at about 2:02 PM MT, before it builds `rooms-b-09`: rows 20 and 28 as it took them; the wolves (T3, row 34) yes with the Great Hall in `rooms-b-09`, as plain solids named as stand-ins in the room's record, with the view from inside H16 before and after them; the lattice (T8) not now, because its strips would stand between the hidden player's eyes and the room and the view from inside is what fails today; the mirror's frame and plain pane (T10) at the Restrooms' next build and not as a build of their own, and a pane that reflects for the quality rounds and the Film setting (R158 answered: wanted for the film, `kit/04-LOOK.md`, "glass that shows what is behind you"; the cost UNKNOWN); the chain (T11) as R159 to the night builder, work for the film's takes; R160 to the Play settings builder after R119 with R131; the coats and the curtain as R161 to the night builder; the things that ring, fall, break or swing are not room pieces.
- H15 (4.88 % against the checker's bar of 5 %) and H16 (failing on the turn alone, 14.7 degrees off the way out, since the game turns the view to R116's look point): taken as its measures, STATED by it as MEASURED on its machine in software drawing; nothing is tuned for them. The hand-play checker is told that a view turned to a hide's look point meets its line.
