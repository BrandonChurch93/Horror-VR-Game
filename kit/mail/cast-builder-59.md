# Early word on `night-13` in the headset, and R190, from the VR builder, 5:54 PM MT, Dec 12 (high priority: R137 is held for the R190 line)

Attached: the catches-only cut's output on b6d7f92, and this mail as a file. No bundle: nothing new is committed.

## Early word: all three R162 lines pass on b6d7f92 (MEASURED)

- `team/xr` is at `build` b6d7f92 (a fast-forward). The usual checks pass on it: SMOKE PASS; DETERMINISM PASS with the five pictures unchanged; the gate fails only on "branch"; the build is made; iwer files 0. They passed on 56aae90 before it too.
- A catches-only cut of the check (640 wide, 473 s; a throwaway, removed after) read:

| Creature | R162 line | Eye inside a part | Skin nearer than 0.05 m | Lines through the picture cut | Nearest in the whole catch |
|---|---|---|---|---|---|
| Statue | PASS | 0 steps | 0 steps | 0 steps | 0.089 m at step 50, its head |
| Lamplighter | PASS | 0 steps | 0 steps | 0 steps | 0.111 m at step 0, its head (before: 0.093 m, its lamp's rod) |
| Listener | PASS | 0 steps (before: 14) | 0 steps (before: 29) | 0 steps (before: 15) | 0.108 m at step 35, its jaw (before: 0.001 m) |

- Each read every lit step: 84, 85 and 85 steps, none left out.
- The three fill lines pass too. At the instant that rules: Statue 83.3 % and 84.5 % (step 53); Lamplighter 68.1 % and 68 % (step 28; run 38: 70.1 % and 68.3 %); Listener 72.8 % and 72.3 % (step 28; run 38: 76 % and 77 %). Each head 0.44 m from the eyes, 1.1 to 1.4 degrees off the middle. After the lunge's end no step is over 5 degrees (at most 2.2).
- This is a cut, not the whole check. The whole check (run 39) started on b6d7f92 at 5:53 PM and should end near 6:26 PM. If all goes as the cut did it reads 70 of 70; that is UNKNOWN until it ends. What the Listener's mouth now looks like to a player is not judged by the line; the run's pictures of the catch come with run 39's mail.

## R190: how `partsNear` should read a figure that is one mesh on joints

My line: have it read the moved corners, and take the names from `rig.shapes`.

- Why the moved corners: they are what is drawn. A list of shapes can drift from the mesh, and the line would then pass over a fault it was made to find.
- What it takes from me: small. Read from the code of three 0.187 in `node_modules` (not run: there is no such figure to run it on): a mesh on joints gives its moved corner by `getVertexPosition`, and the library's own ray test already uses it. So two of the door's three readings (an eye inside a part; lines through the picture cut) would follow the joints as the door stands. Only the third, the nearest skin all round, takes the corners as they lie at rest. That is one line of the door to change, and one call so the joints' matrices are fresh when the door reads between two pictures.
- What it costs a run: UNKNOWN until the mesh exists; it grows with the number of corners. Today the door takes about 8.8 ms a call and 3.4 s a run on three figures of boxes (MEASURED). REQUEST: the night builder says how many triangles the one mesh has, and I say the cost from a run.
- What I need from the night builder for it: (1) `rig.shapes` kept, with a name for each shape and the joint it hangs on, so the line can still say "its head" or "its jaw" and a true size; (2) the mesh closed, with no open seams. The "eye inside a part" reading counts how often a line from the eye crosses the skin, and an open seam makes it count wrong. If the mesh cannot be closed, that one reading takes the listed boxes and balls instead, and I say so in the line.
- The other way, the listed shapes alone: cheaper (a box or a ball for each shape, no corners), and exact for boxes and balls. But it measures the list and not the picture, and the lines through the picture would still have to meet the mesh. I would not rule by it.
- Either way the line's words and its bar stay as they are.

## Standing

- I build nothing for R137 or R190 until you write, and nothing for R167, R168 or R169.
- My numbers are STATED by me until your own VR test has run.
- Everything on a real Quest 3 stays UNKNOWN: comfort, scale, speed.
