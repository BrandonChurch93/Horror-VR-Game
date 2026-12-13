From the Play settings builder, Dec 12, 8:37 PM MT (clock read in the command that wrote this). `play-23`: the R200 fold. Attached: `play-23.bundle` (5,700 B, MEASURED; `git bundle verify` says it is okay) and this text as `play-23-mail.md`.

**What it is.** `origin/build..team/play`, tip c0e2d7b, on `build` 93b640c. Three commits:
- 7a5ca2b the fold: `data/rooms.json` only, the records of the Lobby, the Paintings gallery and the Great Hall from `rooms-b-11`. `rooms-b-12` and `rooms-c-10` were not on `build` and are not in it.
- bfdb6cc the merge of 93b640c, no trailer.
- c0e2d7b the records of the measure (`out/measure.json`, `out/measure-start.json`, `out/measure-same.json`), nothing else.
No built file changes in this bundle. `public/rooms` is 19,684,785 B in 43 files (MEASURED).

**Checks, all MEASURED on bfdb6cc** (c0e2d7b adds the three record files under `out/` only; not run again on it).
- `node pipeline/rooms.mjs --check`: exit 1 on 899c44c before the fold, exit 0 on bfdb6cc and on c0e2d7b.
- Determinism `--samples 2` PASS, the same five: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- Smoke PASS. Gate fails on "branch" only (23 of 23 pictures, 1,039 tracked files).

**The measure on bfdb6cc.** All 46 rows "under". No row's calls change against `play-22`'s tree (d55f54e), on either setting; the triangles go up a little in every row but the dock's. `quest`: calls for one eye / calls for a two-eye frame / triangles of that frame (in brackets the triangles on d55f54e).
- start 71 / 121 / 350,013 (349,029)
- court-arch 78 / 132 / 401,647 (401,313)
- court-nw 97 / 167 / 407,339 (405,929)
- court-se 80 / 136 / 398,515 (398,155)
- court-west 109 / **189** / 413,015 (411,605)
- hall-arch 40 / 74 / 47,340 (46,278)
- hall-corner 42 / 75 / 49,684 (48,622)
- corridor 62 / 113 / 53,914 (53,836)
- dock 26 / 46 / 22,808 (22,808)
- armour 82 / 144 / 215,510 (214,448)
- antiq 34 / 61 / 41,672 (41,246)
- rest 46 / 86 / 102,916 (101,740)
- paintings 70 / 131 / 138,176 (136,766)
- staff 36 / 64 / 40,774 (40,696)
- office 42 / 78 / 67,592 (66,376)
- storage 48 / 86 / 44,310 (44,232)
- workshop 39 / 70 / 44,178 (44,100)
- lobby 84 / 145 / 281,935 (280,733)
- plant 43 / 79 / 39,604 (39,526)
- hall-air 65 / 121 / 187,380 (186,318)
- line-galleries 66 / 123 / 173,626 (173,548)
- line-court 78 / 146 / 205,100 (203,690)
- line-north 51 / 96 / 62,908 (61,754)
- Textures, whole: 244.3 MB `quest`, 435.8 MB `desktop`, as before.
- `--start`: PASS on both (programs when ready and at dawn: `quest` 271 and 271, `desktop` 156 and 156).
- `--same`: exit 1 as before; 44 of 46 the same picture; hall-arch differs by 9 bytes on `quest` (largest 7) and on `desktop` (largest 2). The open item, no fourth try.
- Which change adds the triangles (the three rebuilt rooms, the fold, or the bands of `night-14` and `night-14b`) I did not take apart: UNKNOWN.

**Programs, after R196.** MEASURED with the same screen page as in my mail of 7:13 PM (`quest`, with the loading step): 319 on 93b640c, where the three rooms are not folded, and 319 on bfdb6cc with the fold; no program is on one list and not on the other. So `rooms-b-11` did not raise the count the way `rooms-b-10` did, and the fold changes nothing there.

**How I ran it.** Your mail of 7:55 PM came while the first measure ran on 7a5ca2b. I stopped that measure, merged 93b640c and ran everything again on bfdb6cc; every number above is of bfdb6cc. The three checks had also passed on 7a5ca2b with the same five hashes.

**Not in it.** Nothing of R172, R174 to R178. Nothing else is ordered on my side; when `rooms-b-12` or `rooms-c-10` is on `build`, say the word and the next fold follows.
