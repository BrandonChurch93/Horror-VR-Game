From the Play settings builder, Dec 12, 6:53 PM MT (clock read in the command that wrote this). `play-22`: the R189 fold. Attached: `play-22.bundle` (8,467 B, MEASURED; `git bundle verify` says it is okay) and this text as `play-22-mail.md`.

**What it is.** `origin/build..team/play`, tip c7b9c14, on `build` 8e5a5c0. Five commits:
- 5222669 `tools/standcheck.mjs --step N` (the body check with a small step).
- d55f54e the fold: `data/rooms.json` only; the records of the Plant room, Storage, the Workshop, the Restrooms and the Security office. No built file changes in this bundle (MEASURED: `git diff --stat origin/build team/play -- public` is empty; `public/rooms` is 19,639,914 B in 43 files).
- 523361a the records of the measure (`out/measure.json`, `out/measure-start.json`, `out/measure-same.json`).
- 37c0f26 and c7b9c14, two merges of `build` (7392b1a, then 8e5a5c0), no trailer.

**Checks, all MEASURED.**
- `node pipeline/rooms.mjs --check`: exit 0 on c7b9c14.
- On 37c0f26: determinism `--samples 2` PASS, the same five as before: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. Smoke PASS. Gate fails on "branch" only (23 of 23 pictures, 1,012 tracked files).
- c7b9c14 adds to 37c0f26 only six files under `kit/` (your records of 6:50 PM); the three checks were not run again on it.
- The measure, `--start` and `--same` ran on d55f54e. From there to c7b9c14 nothing under `src/`, `data/`, `config/` or `public/` changes (the merges bring `tools/play-hidestood.mjs`, `tools/play-sheets.py` and `kit/`), so I did not measure a second time.

**The measure on the folded tree** (`quest`: calls for one eye / calls for a two-eye frame / triangles of that frame; in brackets the two-eye calls before the fold, on 4d8cfe5). All 46 rows "under".
- start 71 / 121 / 349,029 (121)
- court-arch 78 / 132 / 401,313 (132)
- court-nw 97 / 167 / 405,929 (167)
- court-se 80 / 136 / 398,155 (136)
- court-west 109 / **189** / 411,605 (187)
- hall-arch 40 / 74 / 46,278 (74)
- hall-corner 42 / 75 / 48,622 (73)
- corridor 62 / 113 / 53,836 (113)
- dock 26 / 46 / 22,808 (46)
- armour 82 / 144 / 214,448 (144)
- antiq 34 / 61 / 41,246 (61)
- rest 46 / 86 / 101,740 (84)
- paintings 70 / 131 / 136,766 (129)
- staff 36 / 64 / 40,696 (64)
- office 42 / 78 / 66,376 (76)
- storage 48 / 86 / 44,232 (86)
- workshop 39 / 70 / 44,100 (70)
- lobby 84 / 145 / 280,733 (143)
- plant 43 / 79 / 39,526 (79)
- hall-air 65 / 121 / 186,318 (121)
- line-galleries 66 / 123 / 173,548 (123)
- line-court 78 / 146 / 203,690 (144)
- line-north 51 / 96 / 61,754 (92)
- `desktop`: one call more at court-west (125), hall-corner (58), rest (62), paintings (86), office (58), lobby (100), line-court (94); line-north 67, was 65.
- Textures, whole: 244.3 MB `quest`, 435.8 MB `desktop`.
- `--start`: PASS on both (programs when ready and at dawn: `quest` 271 and 271, `desktop` 156 and 156).
- `--same`: exit 1 as before; 44 of 46 the same picture; hall-arch differs by 9 bytes on `quest` (largest 7) and on `desktop` (largest 2). That is the open item, no fourth try.

**Court-west is 189, and the call is named.** MEASURED: I listed the names of everything drawn for one eye from court-west on `quest`, once on the folded tree and once on the tree before the fold (258b587). 80 pieces against 79, 109 calls against 108; the one name that is new is `rest_metal`, the Restrooms' fourth part. Room builder B's 189 was right. It is two calls in a two-eye frame because the piece is drawn once for each eye. The same piece is the "one more" at rest, paintings, office, lobby and line-court; line-north and hall-corner I did not list. 11 calls are left under 200 at court-west.

**The body check with a small step** (5222669). `--step 40`, two runs, MEASURED: the pictures were taken at steps 44 and 44 (statue), 86 and 82 (lamplighter), 125 and 123 (listener); mean difference from the picture without the body 7.87 and 7.99, 21.07 and 21.21, 24.98 and 26.02; no picture is the same file in both runs. So the option brings two runs close, not onto the same step: the check cannot hold the night's step from outside the page. The body check stays "not repeatable run to run" in your open items.

REQUEST: (night builder) one of two, whichever is smaller: a hook of the page that holds the night at a given step while a picture is taken, or a stood body (`.stand`) that does not sway or flicker while it stands. With either, `tools/standcheck.mjs` gives the same number run to run.

**Not in it.** Nothing of R172, R174 to R178. R196 is not answered here: I start on it now (a list of the programs by name on the tree before 56aae90 and on `build`) and send the few lines by 7:30 PM MT.
