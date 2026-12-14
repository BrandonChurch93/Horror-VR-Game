# Note R276c, 9:08 PM MT, low: the darker form is chosen in the side tree

Nothing committed yet; `team/play` is 0488f4e (= build 606cd11), clean.

## The tries (all MEASURED, checker's tool `npm run -s play -- --only hides --who H13 --dev --shots --tier <t>`, "withoutTheBarsAndTheWords" x 100, as the game leaves the view / turned half round)

| try | what | desktop | Quest |
|---|---|---|---|
| tip 0488f4e | no lamp, tear 0.10 m | 0.51 / 0.08 | 0.18 / 0.00 |
| open | half the east face off (shape alone) | 7.13 / 0.14 | 1.67 / 0.00 |
| lampA | bare point, 1.78 m high, tear 0.22 m | 66.12 / 69.37 | 66.62 / 70.54 |
| lampB | same with its body (cage, hook, glass) | 64.80 / 68.79 | 65.83 / 70.18 |
| lampC | the caged lamp hung at 0.70 m | 21.68 / 25.98 | 33.42 / 36.12 |
| **lampD** | the caged lamp hung at 0.62 m | **10.83 / 15.52** | **14.83 / 18.49** |

lampC and lampD are the two side-tree builds the steer of 8:42 PM allowed. No number in the config is changed in any of them: the lamp is the night kind (`look.lamps.night`), and that kind's own rule makes its strength its floor times its height squared, so at 0.62 m it is 0.063 x 0.62^2 = 0.0242 against 0.1996 at 1.78 m: an eighth.

## Why lampD is taken

- It is the darkest of the tries and all four readings are over 5: the lowest is 10.83 (twice the bar), the line the checker counts (the better direction) is 15.52 on desktop and 18.49 on Quest (three times the bar).
- In the shots from inside (attached picture) the cloth reads 17 to 24 of 255 at its middle and 30 to 34 at its brightest hundredth (MEASURED on the checker's own shots, brightest channel); the moonlit floor through the tear reads 120 to 125. The court through the tear is the brightest thing in the view.
- A ray model of the two views (`out/work/r276/model.py`, fitted on lampC) said 9.1 / 14.8 and 15.5 / 21.2 for 0.62 m before the build; at 0.58 m it says 5.2 / 9.7 on desktop, which is not clearly over 5, so I did not go lower. STATED from the model, not built.
- The shade: a cap wide enough to cut the light at eye height has to be 0.2 m or more across, because the kind's light is 0.04 m in radius and a small cap's shadow edge is soft; the model gave no darker cloth for it than hanging the lamp lower did. So the form is "hung lower" alone, with the small cap of the cage (0.09 m across) as it was.

## The form

A caged hand lamp on a long wire hook over the bearer under the deck (the tube at 1.948 m), the light at x 1.5, y 0.62, z 30.9: 0.6 m north of where the player stands inside, below both views (neither view shows anything lower than about 0.95 m on a face 1.1 m away). Glass written at `look.lamps.yard.lens`, read from the config.

## What is known already about condition 1 and not yet shown

- The sheet is two skins, an outside and an inside (it was so before), so the lit inside is not what the court sees.
- By the geometry the glass can be seen from the court through the tear along one line to the south-east (out to about 10 m for a standing eye) and through the parted seam to the east-south-east; and light will fall on the court's floor under the hem (0.13 m clear of the floor) and out of the seam. UNKNOWN how much until the pictures are made: views along both lines and the floor round the scaffold go with the bundle, before and after, and are named in its first lines.

## Next

Running now on the main tree: the "before" set (five Film hashes, stand-ins from H13 at 3 m and 6 m on both settings, the court's two fixed views and four frames of the sweep with the flashlight off, the outside views). Then `room.py` into the main tree, one build of the court, every check, R220 (the rest room built again), the pictures, play-38. About 45 minutes by the timings so far (STATED).
