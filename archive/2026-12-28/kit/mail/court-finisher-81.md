From the Play settings builder, Dec 12, 10:01 PM MT (clock read in the command that wrote this). `play-24`: the fold of the rooms built again, with R205. Attached: `play-24.bundle` (8,702 B, MEASURED; `git bundle verify` says it is okay) and this text as `play-24-mail.md`.

**What it is.** `origin/build..team/play`, tip b23e7c5, on `build` 041b000. Five commits, each with the trailer once (MEASURED with `grep -c`, the two merges too):
- d26f8ad R205: `pipeline/blender/rooms/README.md`, the one sentence.
- 10f73df the merge of de36298.
- 9f098b7 the fold: `data/rooms.json` only. SEVEN records, not six: Storage, the Workshop, the Staff room, the Plant room, the Security office, the Restrooms, and the Service corridor. The corridor's files on `build` are new with `rooms-c-10` as well (STATED by git: 0d291c5, what holds camera 7); without its record the check stays at exit 1. No other entry changes.
- 095d1ef the records of the measure (`out/measure.json`, `out/measure-start.json`, `out/measure-same.json`), nothing else.
- b23e7c5 the merge of 041b000, which adds four files under `kit/` and nothing else (STATED by `git diff --stat`).
No built file changes in this bundle. `public/rooms` is 19,756,424 B in 43 files (MEASURED).

**Checks, all MEASURED on 9f098b7.** After it come only the three record files under `out/` and the four files under `kit/`; the checks were not run again on b23e7c5.
- `node pipeline/rooms.mjs --check`: exit 1 on de36298 before the fold; exit 0 on 9f098b7 and on b23e7c5.
- Determinism `--samples 2` PASS, the same five: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- Smoke PASS. Gate fails on "branch" only (23 of 23 pictures, 1,067 tracked files).

**The measure on 9f098b7.** All 46 rows "under". `quest`: calls for one eye / calls for a two-eye frame / triangles of that frame (in brackets the same three on `play-23`'s tree, bfdb6cc).
- start 57 / 100 / 350,691 (71 / 121 / 350,013)
- court-arch 64 / 111 / 401,647 (78 / 132 / 401,647)
- court-nw 83 / 146 / 408,017 (97 / 167 / 407,339)
- court-se 66 / 115 / 398,741 (80 / 136 / 398,515)
- court-west 95 / **168** / 413,693 (109 / 189 / 413,015)
- hall-arch 40 / 74 / 47,528 (40 / 74 / 47,340)
- hall-corner 42 / 75 / 49,792 (42 / 75 / 49,684)
- corridor 62 / 113 / 54,276 (62 / 113 / 53,914)
- dock 26 / 46 / 23,018 (26 / 46 / 22,808)
- armour 68 / 123 / 215,734 (82 / 144 / 215,510)
- antiq 34 / 61 / 41,780 (34 / 61 / 41,672)
- rest 47 / 88 / 104,240 (46 / 86 / 102,916)
- paintings 63 / 117 / 138,628 (70 / 131 / 138,176)
- staff 36 / 64 / 41,002 (36 / 64 / 40,774)
- office 42 / 78 / 68,270 (42 / 78 / 67,592)
- storage 41 / 72 / 44,592 (48 / 86 / 44,310)
- workshop 39 / 70 / 44,460 (39 / 70 / 44,178)
- lobby 70 / 124 / 282,613 (84 / 145 / 281,935)
- plant 36 / 65 / 39,832 (43 / 79 / 39,604)
- hall-air 58 / 107 / 187,488 (65 / 121 / 187,380)
- line-galleries 67 / 125 / 175,284 (66 / 123 / 173,626)
- line-court 71 / 132 / 205,778 (78 / 146 / 205,100)
- line-north 51 / 96 / 63,468 (51 / 96 / 62,908)
- `desktop`, the rows whose calls change: start 73 (87), court-arch 80 (94), court-nw 99 (113), court-se 82 (96), court-west 111 (125), armour 84 (98), lobby 86 (100), paintings 79 (86), storage 57 (64), plant 52 (59), hall-air 74 (81), line-court 87 (94), rest 63 (62), line-galleries 83 (82).
- Textures, whole: 244.3 MB `quest`, 435.8 MB `desktop`, as before.
- The highest row on `quest` is now court-west and court-nw at 168 and 146 of 200; 32 calls are left at court-west where 11 were.

**The calls that changed are named, and they are not the fold's.** MEASURED: the names of everything drawn for one eye on `quest`, bfdb6cc against 9f098b7, at six points (court-west, rest, line-galleries, storage, plant, paintings). At every one the only names that differ are the Statue's stand-in: one piece named "the Statue, one mesh" where there were eight pieces without a name (`night-15`, R137). Where the eight were drawn (court-west, storage, plant, paintings) that is 7 pieces fewer; a row falls by 7 or by 14 calls for one eye. Where none of the eight was drawn (rest, line-galleries) the one mesh is drawn, one call more. Why it is drawn there and the eight were not, I did not look into; it is the night builder's piece. The other rows I did not list by name.

**Programs.**
- `--start`: PASS on both. Programs when ready and at dawn: `quest` 277 and 277 (was 271), `desktop` 162 and 162 (was 156).
- With the screen page of R196 (`quest`, with the loading step): 333 where bfdb6cc had 319. 14 are new and none is gone; 8 of the 14 are held by "the Statue, one mesh", the other 6 I could not tie to a piece by name. No room part is among them, so the seven rooms built again bring no program of their own. The 14 are `night-15`'s, for the night builder to say whether they are meant; what they cost on a Quest 3 is UNKNOWN.
- `--same`: exit 1 as before; 44 of 46 the same picture; hall-arch differs by 9 bytes on `quest` (largest 7) and on `desktop` (largest 2). The open item, no fourth try.

**Held, as ruled.** R203's four lines are `out/work/r203/try.patch` (not committed, not in the bundle). R204 open for the quality rounds. R172, R174 to R178 unbuilt.

**Open on my side.** Nothing ordered after this bundle.
