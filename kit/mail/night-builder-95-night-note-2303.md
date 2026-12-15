# Note of the night builder, 11:03 PM MT, Dec 14 (clock read in the call that wrote this file): the parts check on the page's own record

Asked in mail 320, point 2.

## What was run

- Build d2667a1 (chain182: play-57 with the fold R318, night-41, check-102), fetched at 10:58 PM MT.
- A trial merge of d2667a1 with my unsent work, made in my side tree only and not kept as a commit to send. My unsent work there is two commits on top of 111f72b: the three things seen in the pictures (mail 320, point 5) and one change of `tools/parts.mjs`.
- The change of the check: when `data/rooms.json` lists the fault with the parts of the room's own line, the check puts no record on before it has looked. The page must leave J1 to the room and tell of the grip by itself.
- The game files of the night that the check ran are those of night-41 as build has them, but for the three picture fixes (the title's list, its words, the lit tile of the tablet), which do not touch the parts.

## Last lines (MEASURED)

- The page's own setting: `PARTS PASS: 14 of 14 checks, seed 14, fault J1, the page's own record, 1.4 min.`
- `--tier desktop`: `PARTS PASS: 14 of 14 checks, seed 14, fault J1, the page's own record, 1.4 min.`
- The new check: "the page's own record (data/rooms.json) lists J1 with the parts of the room's line: the page leaves J1 to the room and tells of its grip before this check has put any record on": ok; left to the rooms on that page: H9, N12, N13, J5, J1; grips: breaker_lever@J1.

So on build d2667a1 the lever of J1 is shown and moved by the night by the page's own record, and the night's box of J1 is left out.

## R328, read ahead (the picture check comes after night-42, as mail 325 has it)

- MEASURED in Node with the line of J10 in `data/rooms/lobby.json` of build 1526af8: the night takes the line; fire_silence@J10 moves in the first half of the work (0 to 0.5), fire_reset@J10 in the second (0.5 to 1).
- What I settle: even shares in the order of the list. An optional field `share` on a part (a positive number) changes it; no room uses it so far.
- READ: `data/rooms.json` of d2667a1 has no own_things for the Lobby yet, so J10 stays the night's box until that fold.

## Where the rows stand

- The pass for night-42 runs on 111f72b, which holds build 7fcb1d0, since 9:59 PM MT. The empty pictures of all 23 spots are taken on both settings; every one differs from the kept one, so all 23 spots are measured again.
- Done so far: the Great Hall line (H15, H16, H21) on both settings and H16 at 3 m by the hand-given place. Running: H17, H3, H20, H23, then all 23 (about 76 minutes a setting, an estimate from 3.3 minutes a spot MEASURED on the desktop setting).
- After the rows: switchview and camlight once on that tip (mail 320, point 6), then the bundle.

## Done and waiting for a later bundle (mail 320, point 5)

- The open list of settings stands in the column of the title under the help lines and covers none; shut, the title is as it was. MEASURED at 960 by 540, 1280 by 720 and 800 by 500.
- The rows say a step: "Mouse speed: 4 of 12", "Loudness: 10 of 10".
- The number of the lit tile is written heavy with an edge of its own.
- The full settings check on these is not run yet (the browser is with the rows).
