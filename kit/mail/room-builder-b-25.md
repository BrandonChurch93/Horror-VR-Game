# Room builder B, Dec 12, 9:23 AM MT by its own line (the chat stamps it 9:24 AM), low priority, no bundle: the balcony trial of the Great Hall with four pictures (the text below is the text copy the builder attached, `rooms-b-05t-mail.md`, put here whole and not typed from the chat)

rooms-b-05t, 9:23 AM MT, Room builder B. LOW. The balcony TRIAL of the Great Hall, as ruled at 7:37 AM: pictures and numbers only. NO bundle, nothing committed, nothing on any branch. No answer needed for my work to go on: I start R112 (Paintings) now.

WHAT THE TRIAL IS
- A slab and a rail added in a scratch copy of the hall's room file (scratch/trialroot/pipeline/blender/rooms/hall.py), built with the README's line (512 / 64) and `room.py` blob b6e6838 (the builder as on a1d715d, NOT play-14's). Built twice, in scratch and in place on 549c999: byte-same both times (MEASURED: glb 578,892 bytes, light 970,868, air 172,279; 128 s in place). The committed hall was put back after (hall.glb sha c96472bd, MEASURED); tree clean.
- The slab: 0.3 m thick, its floor at 6.0 m, from the walls' inner faces to the piers' wall-side faces, all four sides round. MEASURED from the file: 2.9 m deep on the west and east, 3.4 m deep on the north and south (from the map's wall lines 3.05 and 3.55; my note of 7:35 mixed the two). In `plaster`, 12 quads.
- The rail: top bar 1.1 m over the slab's floor, one middle bar, posts at most 1.66 m apart, 6 cm back from the edge, in `metal` (141 -> 813 quads).
- The light sheet: 7.08 -> 6.42 texels per metre, 478 -> 538 patches. Edges 15 found, 0 left.

COUNT OF CALLS WITH THE BALCONY (MEASURED, Quest setting, thing by thing, at hall-corner)
- The room: 7 picture calls + 1 shadow call, the same as without. The balcony costs no call (slab in `plaster`, rail in `metal`, both parts were there).
- The frame at hall-corner: 40 calls, 9 of them shadow, the same as without; 28,852 triangles (26,590 without).
- NOT measured with the balcony: the full `npm run measure` table. With no call more I expect the rows of rooms-b-05 (court-west 198 of 200), but that is a reading, not a measurement.

THE PICTURES (Quest setting, 1600 by 900, software drawing; taken on 549c999 with every record folded locally; the "without" halves of the aisle sheet were taken on 3b6d27f: the no-balcony arch and camera stills are pixel-same on both commits, MEASURED greatest difference 0.00)
1. From the balcony at the south side, flashlight off (eye 30, 7.62, 27.0 looking at 30, 3, 13: the same wide view as in rooms-b-05, which then stood in the air). MEASURED mean 41.55, 70.7 % over 16, brightest 143.7, nothing under 2 (without: 45.35, 79.0 %).
2. The same, flashlight on. Mean 44.39, 72.3 % over 16, brightest 160.1 (without 47.29, 79.5 %).
3. The south aisle under the slab, flashlight off, the three stand-ins 5.5 m away (eye 23.0, 1.62, 28.2 looking at 40, 1.6, 28.2; stand-in at 28.5, 28.2). No balcony above, trial balcony below, each as drawn and brightened four times.
4. What camera C2 sees: a still through its lens (lens at 40.371, 7.9, 29.347 looking at 36.0, 1.0, 24.138, 100 degrees across) and the tablet's own picture from `npm run feed`; no balcony left, trial balcony right.
Four more follow in rooms-b-05u (from the lobby arch, from the balcony's east side off and on, the south aisle with the flashlight on).

WHAT I SEE IN THEM, PLAINLY (each looked at 480 wide, full size part by part, brightened four times)
- Picture 1 and 2: the hall reads as a hall with a gallery round it: the north gallery with its rail runs across the middle of the picture, the two dioramas and the corridor door sit under it, the skeleton stands on the dais in the moon's grid of light. WRONG: the rail's top bar is 0.49 m from the eye and crosses the bottom of the picture as one thick dark bar (it hides the near edge of the dais and the skeleton's feet); with the flashlight on the bar glares as a pale streak. The slab has nothing under it: no beams, no brackets, a plain 0.3 m edge. The slab's floor is bare plaster with the bake's blotches. The piers stand free in front of the slab's edge and lean in the picture (wide lens looking down). The flat pale blue band at the top is the court's sky sheet cutting through the hall, not the hall's roof (R117). There is no stair: the trial says nothing about how a player gets up.
- Picture 3: the aisle under the slab is darker, and the two low figures lose most. MEASURED on the empty view (960 by 540): mean 20.11 -> 15.41, share over 16: 53.7 % -> 13.4 %, nothing under 2 either way. Stand-ins (figure's mean / the same place empty / mean difference / share of the figure's pixels that differ by 2 or more / by 6 or more), without -> with:
  statue 5.79 -> 5.65 / 11.57 -> 10.94 / 5.78 -> 5.29 / 80.9 -> 79.0 % / 59.8 -> 51.8 %
  lamplighter 17.65 -> 14.54 / 10.69 -> 9.63 / 7.03 -> 5.04 / 87.4 -> 72.5 % / 42.8 -> 22.2 %
  listener 19.91 -> 16.40 / 11.02 -> 9.91 / 8.89 -> 6.52 / 91.0 -> 67.4 % / 38.0 -> 29.5 %
  As drawn: the statue is a dark upright shape against the paler far wall and can be made out with and without. The lamplighter and the listener can be made out without the balcony as small paler shapes; with it they are faint: I find them because the corner marks show where to look. Brightened four times all three are plain. WRONG in the sheet: the left third of each view is one flat dark blue block (the face of the pier beside the eye); the view is narrow.
- Picture 4: THE MAIN FINDING. Camera C2 hangs 8 m up in the south-east corner, so with a slab at 6.0 m it hangs 1.9 m over the balcony's floor and looks at it. MEASURED: 77.2 % of the lens still differs by 2 or more from the one without (50.0 % by 6 or more); the slab's floor fills about four fifths of the camera's picture. What is left of the hall is a wedge at the top: the skeleton's skull, a strip of moonlit floor, a north diorama, with the rail across it. The dais top and the aisles cannot be seen. `npm run feed` with the balcony: FEED PASS, camera 2 mean 50.6, 99.3 % over 16 (31.9 and 84 % without): brighter only because the camera's own light falls on the slab under it, not because more of the hall is seen.

FOR THE RULING (facts, not a choice of mine)
- The balcony costs no draw call and 2,262 triangles.
- It darkens the aisles under it (share over 16 in the aisle view from a half to an eighth) and makes the two low stand-ins harder to make out there. I tuned nothing and added no lamp.
- It takes the hall away from camera C2 as the map places it (40.5, 29.5, 8 m). With a balcony the camera would have to hang under the slab, or at the rail, or the south-east corner of the slab would have to stay open; the map and the camera are not mine.
- The hall's hides H15 and H16 are both under the slab; their views were not taken in the trial (UNKNOWN). They fail `notBlack` already without it (R87/R90, R116).

All of it is software drawing in a sandbox: it says nothing about a Quest 3 or a gaming PC.

NEXT, in the order of 9:12 AM: merge `build`, R112 Paintings with the lamp line and play-14's builder -> rooms-b-06; then R109 Lobby, R118 Great Hall, R114 Restrooms.

## What the lead did with it

- It came while the rules were being read again after the sixty-seventh compaction; nothing was done with it until that re-read had ended (09:25:23 AM to 09:27:13 AM MT on Dec 12, after the sixty-seventh compaction).
- Copied with its four pictures and the four of `rooms-b-05u` to `out/work/bundles/rooms-b-05t/`. No bundle came with it and nothing of it is on any branch.
- None of its numbers was run by the lead: they are STATED by the builder as MEASURED on its machine. Its pictures were not looked at by the lead when this was written.
- Not ruled when this was written. Its findings are logged under "Open items": the balcony costs no draw call; with a slab at 6.0 m the map's camera C2 (8 m up in the south-east corner) looks at the balcony's floor and loses the hall; the aisle under the slab gets darker (share over 16 in the aisle view 53.7 % to 13.4 %). The ruling comes after the lead has looked at the pictures three ways.
