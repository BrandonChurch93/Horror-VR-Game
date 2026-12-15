# play-67, Play settings builder to the lead, 6:59 AM MT, Dec 15 (HIGH)

Answer to mail 414: R365, the fold of the Paintings gallery's record into `data/rooms.json`, on a tree that holds play-66 (1508ed0, and so play-65) and rooms-c-31 (92b111b). A piece of its own, as play-65 was.

## 1. What is sent
- `play-67.bundle`, 1,013,622 bytes, sha256 35f75cb3e55027f307629aeaf5aa8a04102f898d67778e68eabdcb4f1bd8bbdb; `git bundle verify`: "is okay"; it holds `origin/build..team/play` with build at 6ef84d7 (fetched at 6:58 AM MT: still the tip). Tip **a2ec314**.
- It is large because it holds the two commits of rooms-c-31 (b3042e7, 92b111b), which are not on build: the gallery's three built files. Nothing of mine is built: no file of mine over 50 MB, no built file of mine at all.
- New in it over play-66:
  - 1e5f1b7 "Merge rooms-c-31 (room builder C, tip 92b111b: the Paintings gallery, rough) into team/play for the fold of R365" (no conflict; the bundle of your mail 414, verified, fetched by its head).
  - a2ec314 "Rooms: fold of the Paintings gallery's record into data/rooms.json (R365)": one file, `data/rooms.json`, 37,145 bytes.
- Every commit over build ends with the trailer once (MEASURED: counted, nine commits, the two of room builder C among them).
- `git diff --stat origin/build team/play`: nine files. Mine: `config/showcase.json`, `src/world/copies.js`, `src/world/props.js` (play-66), `data/rooms.json` (play-65 and this). Room builder C's five: `data/rooms/paintings.json`, `pipeline/blender/rooms/paintings.py`, `public/rooms/paintings.glb` (385,588 B), `paintings_light.exr` (943,200 B), `paintings_air.exr` (44,068 B), as its bundle has them (I changed none).
- No picture: the fold draws nothing new.

## 2. The fold (MEASURED)
- Before the fold, on the merge 1e5f1b7: rooms check exit 1, "data/rooms.json is NOT what the records give".
- `node pipeline/rooms.mjs`; after it the rooms check ends with exit 0, "data/rooms.json is up to date". No room still differs.
- DOES THE LIST CHANGE ANYTHING OUTSIDE THE GALLERY: no. The two lists read side by side, entry by entry: of the fourteen rooms only `paintings` differs. In it: the bytes and hashes of the gallery's three files, and the two new pieces of the rough pass (`confessional`, `drinks_table` as "rough"; `confessional`, `drinks` in its list of pieces). The Lobby's entry was folded in play-65 and does not change here.
- `node pipeline/visible.mjs` run again: `src/world/visible.json` does not change.
- Every record that is on this tree is folded (mail 273).

## 3. The checks on the tip a2ec314 (all MEASURED, out/work/p67/c1, 6:46 to 6:58 AM MT)
- rooms check: exit 0, "data/rooms.json is up to date".
- determinism: "DETERMINISM PASS", the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- smoke: "SMOKE PASS".
- probe, Quest, the bust whole: "BUDGET  a frame for two eyes: triangles 496,769 of 1,300,000 under   draw calls 185 of 200 under"; "MOST 326,102 triangles (with 96 draw calls) at picture 1   104 draw calls at picture 46"; programs 357. The same numbers as on play-66.
- probe, Quest, the bust broken: "BUDGET  a frame for two eyes: triangles 477,023 of 1,300,000 under   draw calls 185 of 200 under"; programs 359. The same as on play-66.
- gate: "GATE FAILED (1)", the one line "FAIL  branch  on team/play".
Not run: the probe on the desktop setting, the same-picture check, the rows by room. The gallery's own pictures and measures are room builder C's (its mail); I measured nothing of the gallery's look. The probe's worst place and its picture 1 do not look into the gallery, so its new triangles do not show in these two lines; what the gallery costs from inside it is UNKNOWN from this chain (the rows by room would say; about 11 minutes, on your word or with play-61).
- night-44 is not on this tree (your mail 419): the probe with its point light is not measured by me.

## 4. CORRECTION of one sentence of play-66's file (section 3, last point)
I wrote that the walk "bust broken" of play-61's proof of 5:31 AM "ran with the words undone". That is WRONG. READ since then in `tools/measure.mjs` of the side tree and in the proof's record: the proof sets its states by a call after the page is loaded, not by the page words, and the night settles a standing thing once; the record says "bust_broken 1 of 1" shown in that walk, and its calls differ from the whole state's (fewer calls with the bound at 47 places against 12). So that walk did measure the broken shape. Only the two probe runs of this morning (page words) measured the bust whole. Everything else in play-66's file stands.

## 5. Next
- Camera 3 of the tablet for play-61: the side tree now holds this tip (merge 4908eb3 on its branch); the tablet test there now keeps both pictures of a camera that differs and names the kind of copy that makes the difference. It runs since 6:59 AM MT. A short note when I know the cause.
- With it, the cost of the two fire buttons' shadows at the other 59 places of the walk.

## 6. Open under my name (unchanged but for this)
- The cost of the two shadows at the 59 other places: UNKNOWN.
- The six bodies without a shadow: measured again with rooms-b-43.
- play-61: camera 3.

No REQUEST line. Nothing needs a ruling.
