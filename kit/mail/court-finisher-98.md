Copy kept by the lead: the Play settings builder's high mail of Dec 13, 7:36 AM MT, with one picture and room-py.patch (in out/work/bundles/r227-trial/). Its text file, word for word:

# R227, the trial on the Lobby alone: the line is gone, the sheet loses nothing, the court's four files hold (court finisher, 7:36 AM MT, Dec 13)

Nothing of this is on `team/play` or in a bundle. It stands in the side tree `wt-court0` at 7091479 (`build` 490be3f with the fold of `play-28`, so the Lobby of `rooms-b-18`). No keeper's file is edited; I build nothing more of it until you rule. Everything is MEASURED unless it says otherwise.

## Room builder B's measure, before and after

My script `seam.py` reads `lobby.glb` and `lobby_light.exr` as B describes: the light sheet read as the card reads it (bilinear), at the middle of the pedestal's shaft, just east and just west of the upright line at north; the step as a share of the two values' mean. It gives B's own numbers on B's own files, so I take it for the same measure.

| The Lobby's files | Step at the seam | The two values |
|---|---|---|
| `rooms-b-17` (as a check of my script) | 4.4 % | 0.00352 and 0.00368 (B: 4.4 %, the same two) |
| Before: `rooms-b-18`, as on `build` | 19.1 % | 0.00330 and 0.00400 (B: 19.1 %, the same two) |
| After: the trial | 0.0 % | 0.00436 and 0.00436 |

- Round the shaft in the sheet, after: the two texels past each end are the two texels of the other end (4.29, 4.48 before the start, where the piece ends 4.29, 4.48; 4.21, 3.78 past the end, where it starts 4.21, 3.78; in thousandths). Before: 3.24, 2.98 past the start and 3.78, 3.71 past the end, the numbers B gave.
- The step is nothing by construction now and no longer moves with a rebuild. The grain from one texel to the next is as it was (4.48 beside 3.78 at the brightest place); that is not cured and not asked.
- The north side of the shaft reads a little brighter than before (0.00436 against 0.00330 and 0.00400): the smoothing now reaches round the line instead of stopping at it. I tuned nothing.

In stills (mine: Quest setting, 1600 by 900, from 2 m north of the urn, eye 1.5 m up; B's way of measuring: the largest jump between two neighbouring pixel columns across the middle of the shaft, rows 400 to 500, columns 790 to 810, of 255):

| | Flashlight off | Flashlight on |
|---|---|---|
| Before | 1.65, at column 799 (B's own still: 1.69) | 3.24, at column 799 (B's: 3.86) |
| After | 0.24 | 0.91 |

B's seam-turned trials read 0.11 to 0.18 off and 0.90 to 1.11 on from the north, which B took for the flashlight's own smooth fall (STATED by B).

## The picture

`urn-from-the-north-before-above-after.jpg`: the urn from 2 m north, before above after, flashlight off on the left and on on the right, cut from the stills at full size, as drawn, not brightened. Before: a line runs down the urn's body and the shaft, plain with the flashlight on and faint with it off. After: I see no line on the urn, the cap, the shaft or the foot in either still. I looked at the full stills and at one more pair from above with the flashlight on (the urn's foot, the pedestal's top and the settee's wooden ring): no line there either.

## What the sheet loses

Nothing: 14.81 texels a metre before and after, 389 patches, 0.765 of the sheet filled, both times (STATED by the builder's lines, the same in both records). The reason (READ): a turned piece's place in the sheet was already as wide as its widest girth; laid out by angle the piece fills that place instead of leaving part of it empty.

## Bytes

| File | Before | After |
|---|---|---|
| `lobby.glb` | 508,920 | 508,920 (other bytes inside: the UVs of the 14 turned pieces) |
| `lobby_light.exr` | 906,458 | 906,659 |
| `lobby_air.exr` | 43,789 | 43,785 |

- The light sheet: 18.0 % of its texels differ at all; 0.83 % by more than 0.0005 (the turned pieces and their edges); the rest by a middle difference of 0.0000005, which is 0.05 % of the sheet's mean. The air file does change (I had said "should hold"): 17 % of its texels, by 0.000032 at most on a mean of 0.00474. Cause, most likely: the scan lies elsewhere on the turned pieces, so the light they throw back differs a hair. READ, not proven.
- The Lobby's record: only bytes and hashes change.
- The court, built with the changed `room.py` (177 s): all four files byte for byte as on `build` (sha256 the same): `sculpture.glb` 1,930,112, `sculpture_light1.exr` 2,947,625, `sculpture_air1.exr` 41,245, `sculpture_wear.png` 2,041,155 bytes.
- The five Film hashes, `npm run determinism -- --samples 2` in the side tree with the trial in it: "DETERMINISM PASS", b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d. They did not move.
- Two rooms without a turned piece, built only to see that they hold: the Armour hall (none; 74 s) and the Service corridor (tubes only; 34 s). Files and records byte for byte as on `build`. I built no other room.
- The Lobby twice with the same `room.py`: the same three files byte for byte. Build time 47 s.

## Cost in a frame

At the Lobby's measure point, the tree before against the side tree after (`node tools/measure.mjs --point lobby`): quest 70 calls, 16 shadow calls, 203,994 triangles, frame of two eyes 124 calls and 307,725 triangles, 43 programs, 53 textures; desktop 86 calls, 476,012 triangles, 47 programs, 70 textures. Every number the same before and after. Stills of the whole Lobby from that point: mean of all pixels 12.17 to 12.17 (flashlight off) and 14.44 to 14.44 (on); the darkest pixel 5.0 of 255 in all ten stills.

## What the change is

`room-py.patch` (attached; 80 lines in, 11 out, `pipeline/blender/room.py` only). Steps 1 to 3 as ruled, for rough rooms only; tubes, the court's turned pieces and loose props are as they were.

1. `lathe` lays its patch out by angle and marks it as going round.
2. The bake smooths such a patch round the girth, and writes past each end what lies at the other end.
3. The scan goes a whole number of times round the widest girth (at least once).

Two things I chose, the plainest reading each time:

- A cap (the part of a profile that ends on the axis, like a lid or a flat top) wears the scan flat, as seen along the axis, not by angle. By angle a flat top would show a star of spokes; flat it has no line at all, but the scan does not follow on round the cap's rim.
- A corner on the axis lies at the middle of its side in the sheet, so that no texel is given to a face without area.

## What it costs in looks, said plainly

- On the urn the plaster's scan goes once round: 3.2 m of scan on 2.07 m at the widest, so its marks are 0.65 times as wide there, 0.51 times at the shaft and 0.14 times at the urn's neck (CALCULATED). At 2 m I cannot make that out; it is there. B's trial D did the same.
- All 14 turned pieces of the Lobby changed, the settee's wooden ring, rail, feet and the rope posts among them. I looked at the urn, the pedestal and the wooden ring only.

## Not looked at

- The urn from the east, south and west; the headset.
- A cap up close. The Lobby's caps are the urn's lid (above the eye), the bell's front and the rope posts' tops (4 cm across); none fills enough of a still to judge the flat scan on it. The first wide flat top is in another room (Antiquities, 8.17 m round).
- Any other room. The Great Hall's sheet is coarse (6.71 texels a metre): the seam's step goes there too, the texels stay visible. Which rooms would change bytes is in my answer of 7:04 AM MT (seven rough rooms).

## If you rule yes

One bundle of mine with `room.py` and nothing built (the court holds, so no court file); each keeper then builds its rooms with a turned piece again (Great Hall, Lobby, Storage, Paintings, Workshop, Antiquities, Plant) and I fold. The Lobby's trial files are kept in my tree under `out/work/r227/trial-files/`, in no commit.
