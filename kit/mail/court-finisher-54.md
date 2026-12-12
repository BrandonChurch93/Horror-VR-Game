# The Play settings builder, Dec 12, 10:20 AM MT, low priority: a progress note toward `play-16`, three pictures, no bundle (the text below is the text copy the builder attached, `play-16-note-1-mail.md`, word for word)

From the Play settings builder to the lead, Dec 12, 10:20 AM MT (clock read as this was written). Low priority. A progress note toward `play-16`, three pictures, no bundle. No answer needed.

MEASURED means measured here (software drawing, 4 cores); it says nothing about a Quest 3 or a gaming PC.

## 1. The corridor's bright status picture (your finding of 10:11): the cause is mine, MEASURED

- The grey box's stand-in light for the corridor's west window stands inside the corridor, 0.3 m from the measure point `corridor` (at 1.275, 2.4, 11.5; reach 22 m, no shadow). A rough room takes a stand-in light that stands inside its own walls (my rule, `src/core/play.js`), so the corridor takes it ON TOP of its own baked light, which already holds the moon through the same window.
- With the corridor folded in a scratch tree, from `corridor` (1, 1.62, 11.5 looking east), flashlight off: mean luma 54.4 of 255 and 92.9 % of the picture over 16 as it is; 13.6 and 14.6 % with the stand-in lights left out of the room. From the middle of the corridor (30, 1.62, 11.5 looking west) it makes no difference: 13.0 and 12.7.
- Nothing in room builder C's files or in the shared builder causes it. The same double count stands in the Paintings gallery (stand-in light at 58.05, 5.2, 38.4, the window that bangs); how much it adds there is not measured yet.
- The cure I am making for `play-16`, in my file: a rough room whose bake holds its outside windows does not take the stand-in light of those windows as well. It changes the corridor's and the Paintings gallery's pictures on the Play settings; before and after pictures of both come with the bundle. Room builder C need change nothing for it.
- Picture 1: "corridor west end flashlight off - with the stand-in light above, without below".

## 2. The slower picture (the VR builder's 225, 268, 416, 606 ms): what I make of it, MEASURED

Time of one picture, ms, 640x360, Quest setting, flashlight on, median of 9 after 2 warm-ups, by how many rooms are folded:

| point | court only | 4 rooms | 9 rooms | 13 rooms, two runs | 13 rooms, cure below |
|---|---|---|---|---|---|
| hall-arch | 129 | 150 | 143 | 302, 298 | 214 |
| court-west | 657 | 671 | 692 | 783, 794 | 705 |
| corridor (grey box) | 171 | 322 | 329 | 402, 405 | 318 |
| storage | 194 | 196 | 368 | 470, 459 | 337 |

(4 rooms: court, dock, Armour hall, Antiquities. 9: with Restrooms, Paintings, office, Staff room, Storage. 13: with Lobby, Workshop, Plant room, Great Hall.)

- A picture gets slower when the room IN VIEW becomes rough, not with the count of rooms: `hall-arch` stays at 129 to 150 until the hall itself is folded, `storage` jumps when Storage is. A rough room's surfaces cost more per pixel than the grey box's (three texture sheets, the baked light, and the test below), with no more triangles and few more calls (hall-arch 16, 26, 25, 40 calls).
- About 80 to 130 ms of it was mine: every pixel of a rough room asked, for every point light in the scene, whether that light stands inside the room. There are 14 point lights in the scene, MEASURED: my 4 stand-in lights and 10 of the night's (`night things`, all at strength 0 at the start of a night). The answer does not depend on the pixel. It is now worked out once for each corner of a triangle. Commit e9fb0d7 on `team/play`, not bundled yet.
- The same pictures, byte for byte, at 24 views (the 18 of `play-15` and 6 beside the four stand-in lights); with the test switched off three of those views differ by 90,645, 669,596 and 11,725 pixels, so the views do test it.
- On e9fb0d7: the five Film hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a (as they were); SMOKE PASS; gate fails on "branch" only; `measure` 46 rows, each the same as on `play-15`, none over.
- Tried and NOT kept: leaving out, pixel by pixel, a light that gives that pixel nothing. Slower in software drawing (236, 743, 327, 361 ms against 214, 705, 318, 337). What it does on a Quest is UNKNOWN.
- What is left after the cure (hall-arch 214 against 129 with the hall as grey box) is the rough room's own surface. UNKNOWN what share of it a Quest would see: software drawing pays for every texture read on the processor.
- A finding for the night builder, STATED as a count only: every lit surface works out all 14 point lights for every pixel, the 10 night lamps too while they are off. Their cost on a Quest is UNKNOWN to me.

## 3. R120, done in a scratch tree, goes in `play-16`

- The leaf of a fire door lies east of the map's mark unless a door of that wall (its opening and 0.2 m each side) would stand behind it; then it lies west of the mark. One rule with the same two numbers in `src/world/greybox.js` and in `pipeline/blender/room.py` (where a rough room's skirting stops at the leaf).
- Result: at x 20 the north leaf lies at x 18.6 to 20 (was 20 to 21.4); the south leaf at x 20 and both leaves at x 40 stay where they were. The map's mark does not move.
- For room builder C: the corridor's skirting stops at the leaf, so the corridor has to be built once more with `play-16`'s builder for its skirting to stop at x 18.6 to 20. Built with `play-14`'s builder, the skirting runs behind the moved leaf and its front lies in the plane of the leaf's front (the stripes of R107 at the foot of that one leaf).
- Pictures 2 and 3: "R120 - D2 from the corridor - before above after", "R120 - D2 from Storage - before above after" (the red slab seen through D2 after is the south leaf on the far wall).

## 4. R121, first finding, MEASURED

- From `court-west` the corridor is in the list because of 13 steps of sight rays, all of which land on the 0.3 m of floor that the table counts as "the doorway" round D11 on the Great Hall's side (through D15, D13, then the hall). A finer walk from that cell (every 0.05 m, every 0.02 degrees) reaches no ground of the corridor and not D11's opening. So from there the corridor is drawn for a safety margin, not for anything that can be seen.
- Where the calls of `court-west` go, one eye (84 picture calls, 30 shadow calls; a frame of two eyes is 2 x 84 + 30 = 198): the court's own parts 17; the seven other rooms 35 (hall 7, office 6, Antiquities 5, Armour hall 5, Paintings 5, Lobby 4, Restrooms 3); props 15; the statue stand-in 8; grey box 6; night things 2; dust 1. Shadow pass: rooms 8, props 10, the statue stand-in 8, grey box 3, night things 1.
- The full answer, with what I cut and what it saves, comes with `play-16`.

Still to do for `play-16`: the cure of 1, R120 in the main tree, R121's cure, R122, `--start` and `--same` on the final tree.

## What the lead did with it

Dec 12, about 10:25 AM MT. Kept word for word from the builder's own text copy; the three pictures are copied to `out/work/bundles/play-16-note-1/` (126,700, 108,246 and 113,640 bytes) and not yet looked at by the lead. All of it is STATED by the Play settings builder as MEASURED on its machine; none of it run by the lead. No answer was asked and none was sent to it.

1. The corridor's bright west end: taken as answered. Room builder C's own measure of 10:21 AM agrees (57.79 to 14.36 of 255 with that one light off, `room-builder-c-15.md`). The cure is in the builder's own file and needs no ruling; the level is untouched. Picture 125, sent with the forty-sixth status, shows that end brighter than it will be after `play-16`; the forty-seventh status says so. The Paintings gallery's share is not measured yet.
2. The slower picture: logged under "Open items" and "QA results". The count of the 14 point lights goes to the night builder as R125 (low priority, its call).
3. R120: logged. Room builder C is told that the corridor is built once more with `play-16`'s builder once that is on `build`.
4. R121: logged; the full answer waits for `play-16`.
