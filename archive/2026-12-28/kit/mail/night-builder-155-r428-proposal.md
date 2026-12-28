# Night 155: R428, the green post at the H19 curtain: proposal only

Night builder, written 8:34 AM MT, Thursday December 17, 2026. For lead mails 821 and 828 (and VR 213's open point 1, lead 834). No file changed, no branch, no page run, no suite. Labels: READ (from a file), WORKED OUT (arithmetic on what was read, in Node, no page), MEASURED BY THE LEAD (the lead's numbers, not mine), PROPOSED, UNKNOWN.

## What is there (READ, `src/game/things.js` at 53103bd0, the R425 tip; the mark's own lines are the same on build 1e330c4c: READ, the three places `things.js` differs there from 47efa438 are at lines 539 to 610, the repair parts of R405 B, and the mark is at lines 231 to 240 and 694)

Every hiding spot has one frame at its way in. On a night the spot is open it shows a dull green mark: two uprights 0.06 x tall x 0.06 m at 0.4 m to either side of the frame's middle, and a top bar 0.86 x 0.06 x 0.06 m at the top (`open`, three boxes). Shut tonight: three boards and two brown uprights (`shut`). While the player is inside the spot the green mark is left out (R168). The curtain at H19 is the night's own (`dressOf`, two halves, the first one `pulls`, R425).

At H19 (WORKED OUT from `data/map.json` and that code; x east, z toward the alcove):

| Thing | x | z | up |
|---|---|---|---|
| Way in / spot | 47.60 | 38.30 / 39.30 | |
| Frame of the mark | 47.60 | 38.80 | |
| West upright | 47.17 to 47.23 | 38.77 to 38.83 | 0 to 1.90 |
| East upright | 47.97 to 48.03 | 38.77 to 38.83 | 0 to 1.90 |
| Top bar | 47.17 to 48.03 | 38.77 to 38.83 | 1.87 to 1.93 |
| West half of the curtain, at rest | 46.50 to 47.24 | 38.81 to 38.87 | 0.02 to 2.48 |
| East half | 47.96 to 48.70 | 38.81 to 38.87 | 0.02 to 2.48 |
| Hem of the west half, drawn `d` m aside | 47.24 - d | | d at most 0.68 |

The west upright's place is the lead's (x 47.17 to 47.23, z 38.77 to 38.83): the same.

So (WORKED OUT):

1. The west upright stands 1 cm short of the hem a hand takes, sunk 2 cm into the cloth and 4 cm proud of its face on the player's side. The east upright stands the same way at the east half, which no hand draws.
2. A bar 35 mm thick whose middle is at the hem (47.24 - d) meets the upright in x for every d under 87.5 mm, and lies wholly inside it in x from 27.5 to 52.5 mm. That is the lead's 0 to 80 mm, and 30, 40 and 50 mm.
3. The one `use` is at 200 mm (`way.pull`, READ in `src/xr/numbers.js`): the hem is then at 47.04. The whole stroke starts inside the post.
4. On the build without R425 the hand's edge at H19 is VR's stand-in, not the hem: with no `grip` line for H19 in `data/rooms` (READ, none on 47efa438; `data/rooms` and `src/xr/way.js` are the same on 1e330c4c) it rests at x 47.42 or 47.78, z 38.75, and travels 0.2 m toward the middle (WORKED OUT from `src/xr/way.js` at 47efa438; not run). It never comes within 0.17 m of either upright. The clash exists only where the hem is the handle: with R425.

UNKNOWN to me: how high the bar stands at H19 in the joined game (I do not have Play db03b4dd or VR 978a6995), and the room's own triangles there (the lead measured that none crosses the hand's path).

## PROPOSED: the smallest local way

**A (my choice). At a spot whose curtain has a half a hand draws, and only while the source says its hand takes that spot at its edge, the green upright on that half's side is not drawn. The other upright and the top bar stay.**

- Which spot: only one where the night hangs a half that `pulls` (`most > 0`). That is H19 alone, by the code that hangs the cloth, not by its name.
- Which source: only one that carries `atEdge(code)` and answers yes (READ, `src/game/input.js` `atEdgeOf`, R333, on build already; VR's is `way.on` and the code a hiding spot, READ in `src/xr/way.js` as it is in 53103bd0; 978a6995 not seen). The keyboard and mouse carry none: the flat game draws all three boxes as now. A headset with hiding by hand off answers no: all three as now.
- When: decided for the picture, not at the squeeze. The post is out before the hand comes, so nothing pops at the take, at 60 mm or at the release.
- What stays of the cue: the top bar over the whole opening and the east upright, both green, plus the handle itself, which is then in view at the hem.
- For the lead's views (mail 828: both hands, gaze straight and turned, 60 to 62 mm, back in view at 199 mm): the box that stood before the grip in all of them is the west upright, the one left out. The top bar is 1.87 to 1.93 m up: a line from an eye under 1.87 m down to a bar under it never meets it (WORKED OUT). The east upright is 0.73 m east of the hem at rest and farther as it is drawn: it can stand before the grip only for an eye east of it looking west along the cloth, which the check below must count, not I guess.
- Not touched: the shut boards and their brown uprights (curtain taken down), the mark left out while inside (R168), the 22 other spots, the flat page, capture, reach, pull, `most`, the cloth, the room, light, rules, prompts, words.

Scope: `src/game/things.js` only on the drawing side (the hiding spots' `set` gets one more yes or no; `show` is told the source's `atEdge` and writes the boxes again only when the answer changes), and one line in `src/game/game.js` to hand `atEdgeOf(filler)` to `show` as `pull` is handed now. No new number, no new box, no draw call more. As ONE commit on a child of the R425 tip 53103bd0, so that 53103bd0 stays as sent and can be tried alone; it needs `pulls` and the hem, which are only there. It cannot be made on the build without R425 (point 4).

**B (if the west side must keep a green of its own). The west upright is kept only as a foot, 0 to 0.45 m (the height the mark already has at a spot one lies in).** Clear of a bar anywhere over 0.45 m and of every line from an eye above the bar down to it. It needs the bar's height to be sure of that, which is VR's and Play's number, UNKNOWN to me: I would not choose it first.

Not proposed, and why: moving the post west (the hem travels through 46.56 to 47.24, every place there is in the stroke); moving it east into the opening (in the body's and the other hand's way, and still before the handle for a gaze turned to it); behind the cloth (not seen, same as A with a box wasted); taking it out only while the hem is held (it pops, and at rest the bar is already 7.5 mm inside it).

## For VR 213, open point 1 (the cloth at the accepted point; READ and WORKED OUT, not measured on a page)

- The cloth's face on the player's side is the plane z 38.81; its back 38.87; from 0.02 to 2.48 m up.
- Drawn `d` aside, the west half is one box from its outer end 46.50 to the hem 47.24 - d: narrower, not carried along. A point of the picture `g` m west of the hem that moves with the hem has cloth under it through the whole stroke while g is under 0.54 m (0.74 less 0.2). A point EAST of the hem (in the gap, x over 47.24 - d) has no cloth under it at any d: a mark there would float.
- With the west post as now, a mark within x 47.17 to 47.23 under 1.90 m is inside the post unless it stands in front of z 38.77. With A, nothing of the night's stands in front of the west half's face along the whole stroke; the nearest green is the top bar (1.87 m up) and the east upright (0.73 m east of the hem at rest).

## How it would be proved (after a go; none of it run)

1. One check on a flat page with a made-up source, as `tools/curtainpull.mjs` does (boxes read back from the mesh, `drawnAt`): with a source that answers `atEdge` yes, H19 open and seen from outside: the west upright is not drawn, the east upright and top bar are drawn where they were. With the keyboard, and with a source that answers no: all three drawn, the same numbers as on 53103bd0 (a control tree).
2. The separate cases unchanged with either source: a night H19 is shut (boards and brown uprights, no green, no cloth); inside H19 (no green); the other 22 spots (every box of every mark the same as the control).
3. The path: for d from 0 to 0.68 m in 10 mm steps, and at 60, 61, 62, 199 and 200 mm, a bar 35 x 240 x 35 mm at the hem, at every height from the floor to 1.87 m, meets no green box. Lines from a net of eye places on the way-in side, two eyes 64 mm apart, head straight and turned to the path, both hands' sides, to the bar's points: none meets a green box before the bar (worked on the boxes as drawn, in the page). The control (53103bd0) must fail both, at the lead's 60 to 62 mm among others: a check that passes there too shows nothing.
4. The lead's or VR's own 24 views on the joined game are the real proof for the two eyes; mine has no headset. UNKNOWN until then: whether the handle is seen in every one, and whether the bar and one post read as "open" to a player.
5. The usual: the five film hashes of the build, smoke, determinism, capture untouched (no source there carries `atEdge`), draw calls the same.

## What needs a ruling

1. A or B.
2. A child of 53103bd0 (my reading of "separate from R425": its own commit, R425's tip unchanged), or wait until R425 is on the build.
3. Whether `atEdge` is the right yes: it is yes at every hiding spot while hiding by hand is on, whether or not the hand is near. If the post should go only when the handle is drawn (VR draws it for the nearest spot within 4 m), that needs a new word from the source; I would not add one.
