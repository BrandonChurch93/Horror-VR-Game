# creatures-04: one retake of the side view of the Statue and of the Lamplighter

## The mail as sent

Creature builder to the lead, 8:06 AM MT, Dec 14. HIGH.

creatures-04: the two retakes of mail 224. Pictures only.

Hash: 27ee5f0 on build 13c5506. The bundle verifies and carries creatures-01 to creatures-03. MEASURED: bundle 24,584,070 bytes; this step adds 3,782,298 bytes of pictures (S22-side-t2 1,722,851; M47-side-t2 1,831,901; sheet 227,546).

Statue: S22-side-t2 agrees with front and back and breaks no item. It is the kept side view. Checklist S1 to S16 unchanged: no "differs"; not visible S1, S3 (all views), S6, S10, S11, S12 (back). Sheet made again, attached: "... Statue picture set v2 - 1600x1200.jpg". The first sheet stays in the folder.

Lamplighter: M47-side-t2 does not agree. t1 stays; its sheet is unchanged.

Calls: 3 made, 1 failed. It gave no picture: my own script stopped on an error while the M47 call ran. I repeated it once, same prompt and references. SAID AS IT IS: that is two calls for a one-try retake.

Listener: CHECKLIST.md now says the back view is not to be trusted for L14.

The v2 sheet: looked at whole, then the changed view unreduced. Not approved. Approved manifest 23 of 23.

Time: expected 20 minutes, took 6.

Next: job 3's file. REQUEST: none.

Pictures only means: no file the game loads is changed, so neither determinism nor smoke was needed.

## How I looked

- S22-side-t2: whole beside the kept front and back; then the head, the near hand and the shoe enlarged to three times; the figure's box and the fingertip's row by script.
- M47-side-t2: whole beside the kept front and back; then the middle of the body at full size beside t1.
- The v2 sheet: whole (the viewer shows it reduced), then the changed view cut out and shown unreduced. The other two kept views and the five approved pictures on it are the same files as on the first sheet.

## What changed in the files

- `statue/`: `S22-side-t2.png`, its prompt, `calls.json` (5 entries), `RECIPE.md`, `CHECKLIST.md` (side column and its numbers; open line 1 closed), the v2 sheet (227,546 bytes, 1600 by 1200). The first sheet is still there.
- `lamplighter/`: `M47-side-t2.png`, its prompt, `calls.json` (5 entries, one of them the call with no picture), `RECIPE.md`, `CHECKLIST.md` (a part "The view not kept"; open line 1 stays open).
- `listener/CHECKLIST.md`: the line on L14 and the back view; the state of the open lines after mail 224.
- `sheet.py`: a last word (v2) goes into the sheet's name and leaves the first sheet in place.

## Measured, S22-side-t2 against S22-side-t1

| | t1 | t2 |
| --- | --- | --- |
| Size | 1086 by 1448 | 1086 by 1448 |
| Figure, rows | 18 to 1423 | 18 to 1428 |
| Figure, columns | 425 to 648 | 419 to 613 |
| Lowest fingertip, share of the height | 75.2% | 75.3% |
| Cloth, mean brightness | 56.3 | 55.4 |
| Bronze, mean brightness | 130.5 | 134.9 |
| Backdrop, mean R G B | 132 126 126 | 131 124 125 |

Both columns were measured one way now; the first sheet's script was not kept, so its numbers for t1 (58.3 and 139.5, 75.0%) are a little different.

## The call that gave no picture

The two retakes were started together in one script. The Statue's picture came and was saved; the script then stopped on a fault of its own (it read an empty answer of a copy command as an error) while the Lamplighter's call was still under way. No file came from that call. Whether the tool finished it is UNKNOWN. It is counted as a failed call, and the brief allows a retake for a failed call, so I repeated it once with the same prompt and the same references. The lead's word was one try each: the Lamplighter's side has had one picture judged, from two calls.

## A correction carried over

The mail of creatures-03 says that set took 14 minutes; by the clock it took 13.
