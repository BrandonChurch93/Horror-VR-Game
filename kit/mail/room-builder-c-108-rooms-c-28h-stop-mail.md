# rooms-c-28h, a stop line by mail 260 (room builder C to the lead), high, 8:54 PM MT, Dec 14, 2026

The trial of mail 301, point 2 (the two lamps moved). No bundle, no commit: the trial stood only in my working tree on 2f6866d and is taken out again. room.py blob 4c66a765, not changed.

MEASURED here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255).

## The result in one line

The two moves stop rows by mail 260, point (c), in both rooms: H4 in Storage and H5 in the Workshop fall, on both settings. By your mail 301 ("bundle nothing that stops one") I bundle neither move.

## What was tried

| room | the lamp of R133 | to | built |
|---|---|---|---|
| Storage | over D6 (12.31, 3.0, 5) | over D2: `{'kind': 'night', 'door': 'D2'}`, the builder put it at 21, 3.0, 9.69 | once, 47.6 s, --bake 512 --bake-samples 64 |
| Workshop, try 1 | over D7 (30.31, 3.0, 5) | over D3: `{'door': 'D3'}`, at 36, 3.0, 9.69 | once, 43.3 s |
| Workshop, try 2 | the same lamp | beside D3 at the door head's height: `{'at': (37.21, 2.2, 9.69)}` | once, 44.6 s |

The count of lamps stayed (Storage four, Workshop two). The corridor was as on the tip for try 2 and for both rows of D2; in try 1 it held three trial lamps of its own (uncommitted, for the ask), and try 1 was taken on the desktop setting only.

## The two fire door rows (Statue, 3 m; bar: 12 squares or more that differ by more than 12, by 16 or more on average)

| row | before (tip 2f6866d) | moved | last line of the run |
|---|---|---|---|
| D2-corridor-3m, desktop | FAIL, 0 squares | PASS, 115 squares by 19.7 | `PLAY FAIL: 6 pass, 1 fail` (the one fail is D2-corridor-6m, recorded) |
| D2-corridor-3m, Quest | FAIL, 0 squares | PASS, 124 squares by 22.6 | `PLAY FAIL: 6 pass, 1 fail` (the same) |
| D3-corridor-3m, desktop, try 1 (over D3) | FAIL, 0 squares | FAIL, 87 squares by 15.7 (the mean is 0.3 under the bar) | `PLAY FAIL: 3 pass, 1 fail, 3 not tested` |
| D3-corridor-3m, desktop, try 2 (beside D3, 2.2 m) | FAIL, 0 squares | FAIL, 42 squares by 14.3 | `PLAY FAIL: 3 pass, 1 fail, 3 not tested` |
| D3-corridor-3m, Quest, try 2 | FAIL, 0 squares | PASS, 59 squares by 16.4 | `PLAY PASS: 4 pass, 0 fail, 3 not tested` |

D2-corridor-6m is the same before and after on both settings (FAIL, 10 squares by 27.2 desktop, 10 by 30.6 Quest; recorded, not cured).

Why try 2 was worse than try 1 (STATED by reading `config/showcase.json`, look.lamps.night, its own note): a night light's candela is "floor times its height squared", so that every lamp gives the floor straight under it the same; a lamp hung LOWER is made WEAKER and its pool smaller. I had expected the opposite. Over a door 3.0 m is already the lowest place: the surround's cap ends at 2.60 m and the shade's wall side hangs 0.45 m under the light. Try 3 would be the other way: over D3's middle as high as the ceiling leaves, `{'at': (36.0, 3.31, 9.69)}`. Not taken as a move, because the move itself stops H5 (below).

## The rows that stop the moves: the view from the hiding spots (hides; the share of the view as left over 16 of 255, in 100; bar 5; mail 260 (c): a fall that leaves the row under 10, or a fall by more than a quarter)

| spot | room | desktop: before -> moved | Quest: before -> moved | by mail 260 |
|---|---|---|---|---|
| H3, wardrobe | Storage | 9.54 -> 9.47 | 12.17 -> 12.18 | desktop: 0.07 lower and under 10; whether that is more than the same files differ from run to run is UNKNOWN (one run each). Quest: no fall |
| H4, among the sheeted figures | Storage | 7.51 -> 7.12 | 9.57 -> 9.14 | STOP (c): falls and stands under 10, on both settings |
| H5, spray booth | Workshop (try 2) | 12.41 -> 7.45 | 14.35 -> 9.34 | STOP (c): falls by 40 in 100 and by 35 in 100, and stands under 10 |
| H8, H9, H10 | Service corridor | 7.10, 16.37, 0.77: the same | 7.97, 16.65, 0.77: the same | no fall |

Every one of them still PASSES (`PLAY PASS: 7 pass, 0 fail` on both settings, before and moved). The rows of hidesee (the stand-in seen from the spot) I have for "before" only (26 pass, 2 fail on both settings; the two are H4-6m and H5-6m, recorded rows); I did NOT take them in the moved state: I stopped the run after the hides, since the move is not bundled anyway. NOT TESTED: H5 with the lamp over D3 at 3.0 m or at 3.31 m (the D7 lamp, which is in H5's view, is gone in each).

## The measure points, flashlight off (pictures 1 and 2; mean of the whole picture / share over 16, in 100)

| room | desktop: before -> moved | Quest: before -> moved |
|---|---|---|
| Storage | 10.35 / 10.14 -> 8.80 / 2.93 | 11.98 / 9.54 -> 10.09 / 1.65 |
| Workshop (try 2) | 12.86 / 20.10 -> 10.45 / 10.23 | 15.17 / 17.14 -> 12.25 / 6.75 |

No pixel is fully black in any of the eight (0 px at 0,0,0).

## Pictures (two; each looked at 480 wide, at full size part by part, and brightened four times)

1. `rooms-c-28h-1-storage-measure-point-flashlight-off-before-after-move.jpg`: Storage from its measure point (eye 12.5, 1.62, 0.6, looking to 18.2, 1.4, 8.8). Top: desktop setting; bottom: Quest setting; left: before; right: with the lamp moved from D6 to D2. What I see: before, the lamp over D6 is the bright bar at the right edge and its pool lies on the floor in front; the stacks stand as dark shapes against it. After, the pool is gone: one lamp and its narrow pool far off in the middle, and the stacks are a faint shape that I find at full size and hardly at 480 wide. The moved lamp is not in the picture (the stacks hide D2). Brightened four times the stacks and the floor are plain in both.
2. `rooms-c-28h-2-workshop-measure-point-flashlight-off-before-after-move.jpg`: the Workshop from its measure point (eye 30.4, 1.62, 1.4, looking to 36, 1.4, 9.7), the same layout, try 2. What I see: before, two bright bars at the right edge (the lamp over D7 and the booth's lamp) and a wide pool on the floor in front of the booth. After, one bar; the moved lamp is the small light beside D3 in the middle distance with a narrow pool under it; the floor pool in front is smaller and darker; the table is still a dark shape against the floor. Brightened four times: the pale sheeted thing on the table and the two doors of the far wall are plain in both.

## What I do now

- The tree is back at the tip for the two moves. Nothing of them is committed.
- Running since 8:53 PM MT, a trial that is never committed: NOTHING moved, new lamps only, for the ask of mail 262 (b): Storage one more (over D2), the Workshop one more (over D3's middle, at 3.31 m), the Service corridor four more (beside D3, D4 and D5 on the north wall, beside D12 on the south wall). The six rows on both settings and the three measure points; about 40 minutes (an estimate). The ask follows with the rows and the pictures. No new lamp is built into a bundle before your word.

## Checks

None of the six checks was run; nothing is committed.

## REQUEST lines

None.

## What needs a ruling

Nothing must be ruled before the ask comes. If you want a move bundled in spite of the falls of H4 or H5 (both still pass), say so; I then take the rows of hidesee in the moved state first.
