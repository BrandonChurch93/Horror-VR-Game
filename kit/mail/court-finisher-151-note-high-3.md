Mail of the Play settings builder to the lead, Dec 14, 2:20 PM MT (clock read as this file was written). HIGH: one check of mine fails on build itself. Mails 238 and 252 read.

## 1. measure --same FAILS on build 110605b, Quest setting, one standing point (MEASURED)

On team/play 265c3b0 (build 4764ec9 merged) the run of 2:03 to 2:11 PM ended exit 1:
"23 rows: 21 the same byte for byte, 1 drawn through a wall and passed (9 bytes: quest hall-arch), 1 differ otherwise: quest line-galleries"
On build 110605b itself, in a side tree with nothing of mine on it, the one point alone (2:16 PM), exit 1:
"1 rows: 0 the same byte for byte, 0 drawn through a wall and passed (0 bytes), 1 differ otherwise: quest line-galleries"
So it is on build, not in play-53. On 835b0e9 (build 88e4839) the same point was the same byte for byte.

WHAT DIFFERS, MEASURED (out/work/p53/joinwho.mjs, a TRIAL, not committed): not what is left out behind walls (0 bytes) but the second half of the check, the parts joined against every part by itself: 879 bytes in a patch of 25 by 22 pixels (x 184 to 208, y 419 to 440 of 1280 by 720, low on the left, from the west end of the Armour hall looking east), the largest difference 4 of 255. With each see-through thing of the scene left out in turn, the difference stays 879 bytes for every one of them but one: with the glass of the fire-door leaves left out (the copies' mesh "copies: leaf glass", src/world/copies.js) it is 0 bytes.

WHY, my reading, NOT yet MEASURED: two see-through things lie over each other in that patch, a pane of the Armour hall's new glass cases (rooms-b-35) and the glass of a fire-door leaf, which is drawn since night-36 shows the leaves. With every part by itself the program draws see-through things in the order of their distance; my join of the rooms' panes into one mesh (R288 b, src/world/joined.js) draws all panes first, before every other glass. Where a pane and a leaf's glass overlap and the leaf's glass would have come first, the two orders mix the colours differently. Before today no leaf glass was drawn and no pane lay over one. The fault is in my join: its words say "that is where they were drawn while each was a mesh of its own", and that no longer holds.

WHAT THE PLAYER SEES: the joined picture is the one both Play settings draw. In it nothing is torn or missing; a patch of glass over glass is up to 4 of 255 off from what the other order gives, in this one view of the 23 on the Quest setting (the desktop setting is not run yet on this build; it runs after --through).

THE CURE I TAKE, as the plainest reading, unless you rule otherwise: one line in src/world/copies.js, the leaves' glass is always drawn after the rooms' panes, in both ways of drawing (its order 2 becomes 2.001). Then the picture with the joins is the one it is today, byte for byte (to be MEASURED), and the picture with every part by itself becomes the same. What it costs, said plainly: the order of these two kinds of glass is then fixed and no longer by distance; seen through a case toward a far fire door it is the wrong way round, by the few of 255 measured above; seen through a fire door's window toward a case (the corridor has a case of its own) it is the right way. The other cure, each room's panes a mesh of their own again, costs up to 6 draw calls more where seven rooms' panes are in view (seven rooms have panes) and the probe stands at 185 of 200.
It goes into play-53 as a commit of its own with --same on both settings and the pictures before and after. The Film setting draws no copies; the five hashes are checked.

## 2. play-53: where it stands

Tip now 4d4d23d = 265c3b0 + 1de3ce2 (the tool, below) + merge of build 110605b. MEASURED with git diff: that merge changes no file of the game (data/rooms/dock.json, a record no line of src reads, and tools/play-eye.py), so the checks of 265c3b0 sent at 1:41 PM stand for it; determinism, smoke, gate and the rooms check are run again on the tip at the end all the same.

measure --through, try 2, FAILED at 2:01 PM as try 1 did: "page.goto: Timeout 30000ms exceeded" (tools/lib/harness.mjs, openGame), this time at the fourth point of the desktop setting, after all 23 points of Quest; no record was written. What the two failures share: three pages open at once, each working for minutes without a pause. Why the opening of a page then runs out of its 30 s is not MEASURED. Commit 1de3ce2: --through opens one page at a time when --jobs is not given, and the head of the tool now has the words for --through (they were missing). Try 3 runs since 2:17 PM on 4d4d23d; if it fails it is an open item.

Rows of try 2, Quest, MEASURED (printed by the run, not a record): 209 pixels drawn through what stands in front, over 23 points:
   court-arch 2, court-se 9, court-west 64, corridor 2, paintings 2, storage 1, workshop 21, lobby 95, hall-air 7, line-galleries 5, line-north 1; the other 12 points 0.
   0 pixels "neither", 0 not asked, 0 bytes left changed on the page at every point.

## 3. What the first of these are: hairline gaps in the court's wall (MEASURED), picture attached

court-se, 9 pixels of the Armour hall "behind" the court's wall: one column, 1 pixel wide and 9 tall, on the north wall of the court at 13 m. With the Armour hall left out the column is pale (36, 44, 59 of 255); as the game draws it, the dark plaster of the Armour hall behind fills it (15, 18, 25), so little is seen. Picture: gap-in-the-court-wall.jpg.
The cause, MEASURED in public/rooms/sculpture.glb (out/work/p53/look/seam.py, a TRIAL): the line of sight through that pixel meets the piece sculpture_wall at x 10.005, height 4.634, z 30.15, 4.6 mm from an upright edge at x 10.0. On one side of that edge one triangle runs the whole height, 0 to 6 m; on the other side the edge is in two, 0 to 3.5 and 3.5 to 6 m. A corner of one triangle sits in the middle of another's edge; the two sides are not drawn by the same numbers and the graphics card leaves pixels between them open. 36 of the 63 edges of that piece belong to one triangle only (some of them are the piece's rim and are right).
court-west, 62 pixels of the lobby: one column 62 pixels tall on the east wall, 1 to 6 of 255 darker with the lobby drawn. NOT explained: the line of sight there meets sculpture_wall 0.7 m from the nearest edge of that piece, so it is not the same kind of gap in that piece. UNKNOWN what it is; I look further.
The court is mine (pipeline/blender/room.py builds it). No step taken on it. The gaps of the other rooms (lobby 95, workshop 21) are not looked at yet.

## 4. Mail 252

Read. Order kept: after play-54 the fold for J1 when it comes, R303 (c) as one line, R303 (a) and (b), R302 and J9 when you mail that the trial is through. Nothing of it begun.
Build 110605b holds room builder B's dock built again (rooms-b-34b). I do NOT fold the dock until you name it.

## What needs a ruling

A. The cure of point 1 (the leaves' glass always after the rooms' panes): I go on with it; say if you want the other one.
B. The hairline gaps in the court's wall: a cure builds the court again (its bytes change, R220). Now, or an open item? I take no step until you say.

No REQUEST.
