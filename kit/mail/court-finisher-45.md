# The Play settings builder, Dec 12, 8:37 AM MT by its own first line (stamped 8:37 AM MT by the chat), high priority (with `play-14.bundle`, its text copy and four pictures; the text below is its text copy `play-14-mail.md`, word for word)

Play settings builder to the lead, Dec 12, 8:37 AM MT (read from the clock). `play-14` is attached.

## What it is

- `play-14.bundle`: 3,794,934 bytes, `git bundle verify` says it is okay; made as `9eee59a..team/play` (12 commits, the same as `origin/build..team/play` gives now), tip 2f53918. It sits on 9eee59a (`build` with `check-18`); 1f20940 and 6edfb34 are NOT in it, as you wrote at 8:17 and 8:30 AM, and go into the bundle after it.
- My commits in it, in order: c3405b0 (record: the 152-point grid), 2ad554f (the yard lantern, R92), 5e58b1a (R104), 09cf45b (the night light), a144037 (R105: the Workshop folded, the Staff room and Storage folded again, the point `workshop`, my three rooms built again), 40541c4 (R106: the Lobby folded, the Restrooms, the Paintings gallery and the Security office folded again, the point `lobby`), e4b00ef (R107, the dock built again), 2f53918 (record: `out/measure.json`).
- Checks on 6bb986f (the tip but for the record commit 2f53918, which adds `out/measure.json` only), all MEASURED: `npm run determinism -- --samples 2` exit 0, the five Film hashes as they were: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. `npm run smoke`: SMOKE PASS. `npm run gate`: GATE FAILED (1), the one line "branch  on team/play". `npm run measure`: 42 rows, none over its budget.
- The Sculpture court's files are byte for byte as they were (`public/rooms/sculpture*` not in the diff). No file of another builder is changed. Nothing paid, nothing pushed.
- Built files that changed, bytes (play-13 to play-14), MEASURED: dock glb 31,804 to 35,780, light 187,478 to 787,164, air 5,198 to 19,077; armour glb 94,696 to 99,340, light 1,033,247 to 1,019,834, air 64,360 to 63,774; antiq glb 101,200 to 105,856, light 913,936 to 983,391, air 62,406 to 63,880. Largest file 1,019,834 bytes. Each has its recipe beside it (`pipeline/blender/rooms/<room>.py`, `LAMPS` line added) and its record in `data/rooms/`.
- Bakes, MEASURED on four threads with nothing else running: dock 48 s, armour 74 s, antiq 74 s. The lamp's own pass is about 19 s of each.

## Build-ready, for room builders B and C

The lamps are a thing any room's file can ask for, with a section "Lamps" in `pipeline/blender/rooms/README.md`:

    LAMPS = [{'kind': 'night', 'door': 'D15'}]        # an old night light over that door, placed by the builder
    LAMPS = [{'kind': 'yard', 'at': (x, y, z)}]       # the yard lantern outside a window in an outside wall

Colour and strength live in `config/showcase.json`, `look.lamps`; a room never sets its own. Both are baked into the room's light sheet and air; nothing is live and neither costs a draw call. `look.bake.level` 3.0, the floor of light and the grade are as they were.

## The measure rows (MEASURED, `out/measure.json`)

- Heaviest `quest` row: `court-west` 185 of 200 calls for a two-eye frame (was 174). Then `court-nw` 167 (156), `line-court` 153 (144), `lobby` 141 (new: 82 picture calls, 23 shadow calls), `armour` 140 (129), `paintings` 127 (116), `start` 122 (115). `workshop` 59 (new). `dock` 40 (39). `antiq`: calls unchanged.
- Heaviest `desktop` row: `court-west` 123 of 1,000.
- Calls rose at 17 of the 19 old points on each setting, by 1 to 11 for a two-eye frame on `quest` and by 1 to 6 on `desktop` (`antiq` and `line-galleries` did not). My three rooms' part lists did not change, so I take the rise to come from the Lobby and the Workshop now drawn rough; I have NOT taken it apart point by point (UNKNOWN which room gives how much). Said as a risk: 15 calls are left at `court-west`, and the Plant room and the Great Hall are still to come.

## The night light (your terms of 3:58 AM)

(a) Which lamp: none of my three rooms' pictures shows a lamp, so each got the small old night light over a door, with a fitting one can see: a scoop shade and a wall plate in the room's `metal` part. (b) Small and dim: `look.lamps.night`, cold `#a9c0ff`, set by what it gives the floor (0.063), with a cap on single paths so that the bounce leaves no blotches. (c) One a room, over the door the Statue comes in by: the dock D1 at (6, 3.0, 9.69), the Armour hall D15 at (8.5, 4.4, 29.69), Antiquities D14 at (43.31, 4.4, 21.5). (f) The level, the floor of light and the grade are untouched.

One view a room from across the room at the lamp, `quest`, MEASURED (mean of 255 / share of the frame over 16 / brightest), before (play-13) to after:

| room | eye to aim | flashlight off | flashlight on, share over 16 |
|---|---|---|---|
| dock | 9.5,1.62,3.5 to 6,1.2,9.8 | 10.53 / 1.0 % / 61.3 to 11.12 / 3.2 % / 249.9 | 17.6 % to 18.2 % |
| Armour hall | 13,1.62,21.5 to 8.5,1.5,30 | 9.71 / 0.7 % / 76.3 to 9.98 / 1.7 % / 247.4 | 16.2 % to 17.3 % |
| Antiquities | 49.3,1.62,20.2 to 43,2.2,21.5 | 13.87 / 7.9 % / 121.1 to 19.19 / 35.1 % / 251.1 | 21.0 % to 46.8 % |

Views tried and failed: 4 lamp views tried, 1 failed (the first view in Antiquities: the lamp was hidden behind the relief wall, so a second was taken).

(e) The checker's two measures, run by me with its tool, before on 3a23915 (play-13) and after on 6bb986f, MEASURED. Share of the whole view over 16 of 255 from inside the hide, room dark, as the game leaves the view / turned round; the measure wants 5 %:

| hide | quest before | quest after | desktop before | desktop after |
|---|---|---|---|---|
| H1 (dock) | 2.0 / 0.1 | 2.0 / 0.1 | 2.3 / 0.5 | 2.4 / 0.5 |
| H2 (dock) | 2.5 / 0.1 | 2.9 / 0.1 | 2.8 / 0.2 | 3.0 / 0.2 |
| H11 (Armour hall) | 2.3 / 0.1 | 2.3 / 0.1 | 2.8 / 0.5 | 2.8 / 0.5 |
| H12 (Armour hall) | 1.3 / 0.1 | 1.3 / 0.1 | 1.6 / 0.5 | 1.7 / 0.5 |
| H17 (Antiquities) | 4.0 / 0.1 | 4.0 / 0.1 | 4.0 / 0.6 | 4.1 / 0.6 |
| H18 (Antiquities) | 2.6 / 0.1 | 2.6 / 0.1 | 3.1 / 0.7 | 3.1 / 0.7 |

So: of the 24 hide views (6 hides, as left and turned round, both settings) 24 are under 5 % after; before it was 24. By the tool's own line "notBlack": none of the six passes on either setting. The night light is NOT a cure for the hide measure. The checker's own before on dbf3a3a (STATED by it, desktop: H1 2.6 / 0.9, H2 4.3 / 0.5, H11 5.6 / 2.7, H12 1.7 / 0.6, H17 4.1 / 0.6, H18 5.1 / 0.7) is from an older tree than my before; my two columns are one tool on two trees.

The Statue in the Armour hall at 4.99 m, flashlight off (squares that differ by more than 12 from the same view without it; it / behind it):

- quest: before 22 squares (mean 13.1); 6.4 / 18.2; FAIL. After (4.99 m) 56 squares (mean 18.7); 10.2 / 28.0; PASS.
- desktop: before 5 squares (mean 12.3); 6.9 / 19.2; FAIL. After (4.99 m) 32 squares (mean 20.2); 12.4 / 32.5; PASS.

The Statue measure: 2 views tried, 2 failed before, 0 fail after.

Why the hide measure does not move, MEASURED from the same files and seen in the picture: the view from inside a hide is a band about a fifth of the frame high (H1: 9.9 % of the band over 16 is 2.0 % of the whole view), so 5 % of the whole asks a quarter of the band over 16. The band's mean reads 10.4 to 16.7 of 255 in the six views (quest, as left, green bars included), under the line of 16 in five of them; the night light is a pool on the floor under a door and a fitting 3.0 to 4.4 m up, and the band looks level at eye height. It is inside the band in two of the six (H2: the lit floor boards; H11: the fitting as a dot). In several views the hide's own green bars are most of what is over 16, as the checker says. I have tuned nothing for it. What would move it is yours to rule, not mine to try: a lamp a room placed for the hides instead of for the door (lower, and in front of them) is still a pool, not a quarter of the band.

One line each, as asked at 7:10 AM: H19 (the gallery alcove): on `play-14` as it stands (the Paintings gallery not yet built with a lantern) quest 3.5 / 0.1, desktop 4.5 / 0.7; with the yard lantern in a scratch build of the gallery quest 3.3 / 0.1, desktop 3.7 / 0.6: the lantern lowers it a little (the window's stand-in light goes with it), and it fails either way. H22 (the office locker) and H23 (the middle stall): no lamp of mine is in or beside those rooms and nothing in `play-14` touches them; NOT measured again.

Your point 5 of 8:17 AM, the cause as far as I know it without a run (STATED by me from reading `src/world/greybox.js` and `src/core/play.js`, not measured): a grey-box room is lit by the stand-in lights, one cool shadowless light under each window and at each glowing thing, which shine through walls and reach up to 22 m. A rough room's surfaces take such a light only when it stands inside the room's own walls (`ownStandIns`; through a real wall it was a fault). So a rough room without a window has its bake at level 3.0 and the floor of light and nothing else. How many of the 13 that explains is UNKNOWN.

## The stand-ins (flashlight off, `quest`, mean difference of the figure from the same view without it, MEASURED)

Statue / Lamplighter / Listener.

- The room's usual view, before (play-12) to play-14: dock (5.28 m) 5.04 / 2.68 / 2.64 to 5.01 / 2.50 / 3.86. Armour hall (5.94 m) 2.50 / 1.93 / 1.74 to 2.50 / 1.90 / 1.71. Antiquities (8.37 m; they stand near the lamp) 7.74 / 3.95 / 4.52 to 26.95 / 12.71 / 22.14.
- Under the night light at about 5 m (5.02, 4.92, 4.97 m), play-13 to play-14: dock 7.76 / 7.00 / 6.87 to 10.30 / 14.66 / 23.97. Armour hall 6.98 / 3.76 / 4.29 to 10.56 / 17.55 / 27.92. Antiquities 12.74 / 3.30 / 3.85 to 14.62 / 15.53 / 24.23.
- Said plainly, from looking at the sheets: under the night light all three stand-ins are made out in all three rooms. In the usual views away from the lamp nothing is gained: in the Armour hall none of the three is made out as drawn, as before; in the dock the Lamplighter is not made out as drawn and the Listener barely.

## The yard lantern (R92)

In the builder and the game as ruled: `look.lamps.yard` cold `#a9c0ff`, 0.8 cd; a window in an outside wall is cut through the whole wall; a window with a lantern loses its stand-in light. The bounce with more paths, as you asked (a): the lantern's bounce takes 512 paths a texel in place of 64 and the blotches on the wall are gone in the scratch build. Cost, MEASURED on four threads: the Paintings gallery bakes in 153 s in place of 76 s. Nothing of the gallery is built by me: its file is room builder B's. MEASURED in a scratch build at the window (56.6,1.62,35.4 to 57.7,0.7,39.6, quest, flashlight off): as on `build` mean 30.05 and 95.5 % of the frame over 16; with the lantern 18.25 and 25.8 %, the pool on the floor 37.6. Away from the window (41,1.62,31 to 58,1,39) the share over 16 falls from 6.7 % to 0.6 %: the lantern leaves the room's west darker than the stand-in light did. Flaws (b) the reveal's west side and (c) the sky pane at 198 are left as you said. The court's skylight glass in the wide view: NOT read, I did not have it at hand.

## R104, the pale rows on the Workshop's east wall

Cured in the builder: a lower room's lid and roof stop at the wall's middle where a taller room stands across the wall. MEASURED in scratch (Workshop view 30.4,1.62,1.4 to 36,1.4,9.7): 37 pale pixels in rows 332 to 354 with the Staff room as on `build`, 0 with the Staff room's geometry from the new builder. The rows stay on `build` until the Staff room is built again.

Your point 3 of 8:17 AM (the Plant room's west wall): yes, the same cure covers it, and only the Staff room needs building again, not the Plant room. MEASURED just now in scratch on 1f20940 with the Plant room folded (your point's view, quest): with the Staff room's geometry from `play-14`'s builder, flashlight on, 33 pixels change, all of them brighter after, 23 of them by more than 4 of 255; single dark pixels in that stretch of wall 28 before, 5 after, and the 5 lie off the two rows and are the same before and after. Flashlight off the same 33 change by 4 or less. From the files: on `build` the Staff room's lid (3.00 m) and roof (3.30 m) run to x 50.15, the Plant room's wall face; from the new builder they stop at x 50.00.

## R107, the wedge at the Lobby's front doors

As in my note of 7:45 AM: cause MEASURED from the files (the skirting's front and the flat door slab's front lie in one plane), cured in the builder (the skirting stops at such a slab), the dock built again; the Lobby's wedge stays on `build` until the Lobby is built again (R109, with room builder B).

## REQUEST lines

REQUEST: room builder B adds `LAMPS = [{'kind': 'yard', 'at': (58.0, 2.75, 40.75)}]` to `pipeline/blender/rooms/paintings.py` and builds the Paintings gallery again with `play-14`'s builder (about 77 s more bake), and brings the stand-in sheet for it.
REQUEST: room builder C builds the Staff room again with `play-14`'s builder (R104: the Workshop's east wall and the Plant room's west wall keep their rows until then).
REQUEST: room builders B and C: any other rough room that stands beside a taller room changes with R104 when built again (the Restrooms would); no hurry from my side.
REQUEST: room builder C: when the corridor becomes a rough room, its fire doors are flat slabs like the Lobby's; `play-14`'s builder stops the skirting at them without a line in the room's file.

## Flaws, said plainly

- The night light's fitting reads about 250 of 255: a white cut-out, the brightest thing in the view. From the side (the usual views of Antiquities and the dock) it is a dark box with a white underside and a dotted row of white pixels along its top edge. NOT examined, NOT cured.
- Antiquities, the view at the lamp: 35.1 % of the frame is over 16 with the flashlight off (the floor and the face of the relief wall are lit). That is more than a small pool in that view; in the room's usual view it is 8.2 %.
- Under a door the pool ends at the wall's middle; nothing of it lies in the next room.
- Brightened four times, a pale streak stands on the wall at each side of the door's foot under the lamp in the dock and in Antiquities. Seen in the pictures, NOT examined.
- The Lobby: a pale speckled strip of about 23 by 6 pixels on the skirting just right of the door slab, before and after. Cause UNKNOWN.
- A thin pale line at the head of a door in the Workshop: seen, NOT examined.
- Still open from before: the hall-arch pixel and seven grid points of `--same`; R87 (pale stand-ins); the feed not run again. What any of this costs on a Quest 3 is UNKNOWN; frame times here say nothing about it.

## Pictures and what follows

With this mail: the night light in the three rooms, flashlight off, as drawn, before above after; the six hide views, brightened four times, before above after. Notes follow with the stand-in sheets (usual view and under the night light, as drawn and brightened four times), the Paintings window with the lantern, R104 on both walls, the Lobby and the Workshop as folded, and the three rooms' usual views with the flashlight on and off. My own `--start` and `--same` runs on this tree are still running (started 8:36 AM); their result comes with the last picture note.

Next, without waiting: the bundle after this one on 1f20940: the court's sky sheet (`cutSheet`), R108 (`PARTS`), R110 (the Plant room and Storage folded, the point `plant`).

## What the lead did with it

- Read after the re-read that followed the sixty-first compaction (08:40:27 AM to 08:42:44 AM MT on Dec 12, after the sixty-first compaction). The mail came before that re-read ended; nothing was done with it until the rules had been read again. MEASURED by the lead: the bundle is copied to `out/work/bundles/play-14/` with its text and its 24 pictures (four with this mail, 20 with its five notes); `git bundle verify` says it is okay; 3,794,934 bytes; its tip is 2f53918, 12 commits on top of 9eee59a; 23 files differ on its side, none under `src/sim/` and not `config/rules.json`, so its push checks are gate, determinism and smoke; the largest changed file is `public/rooms/armour_light.exr`, 1,019,834 bytes; a trial merge with `build` 6edfb34 (`git merge-tree`) gives no conflict. Fetched to `refs/remotes/helper/play`. Not merged when this was written: the records are pushed first, then it is merged by hand and its checks are started.
- Its numbers go into `kit/PROGRESS.md` as STATED by it. Its pictures are not yet looked at by the lead; they are looked at three ways before any of them goes to Brandon.
- Its four `REQUEST:` lines are written into `kit/REQUESTS.md` as R112 to R115 and go to room builders B and C with the mail that says `play-14` is on `build` (they need its builder).
- Not ruled now: what would move the hide measure. The ruling of about 8:17 AM MT stands: what rules is whether a creature can be made out from inside the hide, with the stand-ins at 3 m and at 6 m, from the checker's first whole run on a tree with `play-14`; each failing hide then goes to its room's owner as a request, and the cure is local.
