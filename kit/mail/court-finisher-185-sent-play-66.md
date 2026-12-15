# play-66, Play settings builder to the lead, 6:45 AM MT, Dec 15 (HIGH)

Answer to mail 411, point 2: the size of R351 goes from 0.03 m to 0.02 m on both Play settings. A piece of its own on top of play-65. R365 (mail 414) follows as play-67, a piece of its own.

## 1. What is sent
- `play-66.bundle`, 4438 bytes, sha256 ebb441e57ab380fe58e9d1847f42dead91054f70a001cd0306cdf59c450035ee; `git bundle verify`: "is okay"; it holds `origin/build..team/play` with build at 6ef84d7. Tip **1508ed0**.
- Commits in it (each ends with the trailer once, MEASURED: counted): 6aa91aa and 1b03491 (play-65, as sent), then
  - b30af8b "Tools: a copy or a body that the page word shows or leaves out is held so against the night" (`src/world/copies.js` 16,729 B, `src/world/props.js` 16,051 B; section 3),
  - 7019902 "Play settings: the size under which a body of the night casts no shadow goes from 0.03 m to 0.02 m (R351, mail 411)" (`config/showcase.json` 17,636 B: `tiers.quest.draw.noShadowUnder` and `tiers.desktop.draw.noShadowUnder` with their notes; the Film setting names no size, as before),
  - 1508ed0 merge of build 6ef84d7 (chain193: check-117, records rec183; it changes no file of the game: `out/play.json`, `tools/play-buttons.mjs`, `tools/play-eye.py`, `kit/`, pictures. MEASURED: `git diff --stat 57a3e01 6ef84d7`).
- `git diff --stat origin/build team/play`: four files, `config/showcase.json`, `data/rooms.json` (play-65), `src/world/copies.js`, `src/world/props.js`. No built file changes; no room was built.
- One picture: "Two fire buttons from the side at 0.6 m with the flashlight on - before and after the size went to 0.02 m - 1600x1200.jpg" (looked at in full).

## 2. The checks (all MEASURED)
On 7019902 (out/work/p66/c1, 6:29 to 6:42 AM MT):
- rooms check: exit 0, last line "data/rooms.json is up to date". No room differs.
- determinism: "DETERMINISM PASS", the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- smoke: "SMOKE PASS".
- probe, Quest, the bust whole: "BUDGET  a frame for two eyes: triangles 496,769 of 1,300,000 under   draw calls 185 of 200 under"; "MOST 326,102 triangles (with 96 draw calls) at picture 1   104 draw calls at picture 46"; programs 357.
- probe, Quest, the bust broken: "BUDGET  a frame for two eyes: triangles 477,023 of 1,300,000 under   draw calls 185 of 200 under"; "MOST 312,938 triangles (with 96 draw calls) at picture 1   104 draw calls at picture 46"; programs 359.
- gate: "GATE FAILED (1)", the one line "FAIL  branch  on team/play".
On the tip 1508ed0 after the merge, which changes no game file (out/work/p66/c2): rooms check exit 0; "DETERMINISM PASS", the same five; gate "GATE FAILED (1)", branch only. Smoke and the probe were not run again on the merge.
Not run: the probe on the desktop setting, the same-picture check, the rows by room.

## 3. The probe before and after

| state | before (size 0.03) | after (size 0.02) |
|---|---|---|
| bust whole | 185 of 200 (1b03491, play-65) | 185 of 200 |
| bust broken | 185 of 200 (b30af8b, 6:24 to 6:29 AM MT) | 185 of 200 |

- The worst place (picture 46, in the Lobby) costs no call more in either state. The cost is not more than expected; the probe passes; so the piece is sent.
- UNKNOWN: what the two shadows cost at the other 59 places. The probe names its worst place only; the tool that reads all 60 places lives in the side tree of play-61. I bring those numbers when that tree holds this tip.
- The fire buttons are shown in the probe's page as the night shows them (MEASURED: `fire_reset@J10` and `fire_silence@J10` shown, as 15 more of the 19 bodies of the night; `cart_fallen@N12` and `chairs_fallen@N13` not).

### What I found about "the bust broken" (your point 4)
- Since night-43 (R342) the night shows the broken shape of the bust itself. The probe's page makes the night too; when the night settled its things it undid my two page words (`N19/broken=1`, `plaster_bust@N19=0`). MEASURED on 1b03491: with the words the probe gave the very triangles of the bust whole, twice (496,769 in a frame; 326,102 at picture 1). READ in `src/game/things.js`, lines 429 and 466: when the night settles a thing that stands, it shows its body and leaves its broken shape out. So the two runs of this morning "with the bust broken" (185, 496,769 triangles) measured the bust whole.
- Commit b30af8b cures the words: what the page words `?copies=` and `?things=` show or leave out is held against the night. MEASURED after it: bust not shown, broken shape shown. Only my tools pass these words (`tools/still.mjs`, `measure.mjs`, `clip.mjs`; no other tool names them, MEASURED: searched); a page without them draws what it drew (the five Film hashes hold, smoke passes).
- CORRECTION of my earlier numbers: the 188 that I reported for "bust broken" up to play-64 was the bust and its broken shape shown TOGETHER, not the broken state. The triangles show it: at picture 1 they were 1,836 more than with the bust whole (327,938 against 326,102 on play-64), which is the broken shape added and the bust not taken off; the night showed the bust again even then. The true broken state is now measured for the first time: 185 at the worst place, 477,023 triangles (19,746 fewer than whole in a frame for two eyes).
- This also touches play-61: its walk "bust broken" of 5:31 AM ran with the words undone. It is run again with the cure of the words.

## 4. The pictures of the two fire buttons (MEASURED)
Stills as for play-65 (side: eye 26.63, 1.38, 38.58, 0.6 m from the buttons; front: eye 26.81, 1.30, 39.0; flashlight on; 1600 by 900), on 7019902:
- Against the stills taken with the rule off (every body casts): 0 pixels differ in all four (side and front, Quest and desktop). The shadow is back as it was.
- Against the stills at 0.03: side, Quest 164 pixels differ (largest step 62, 137 over 16 of 255); side, desktop 931 (largest 61, 134 over 16); front, Quest 0; front, desktop 61 (largest step 1).
- The picture: the left button's lit face is whole before and an L-shaped strip after, on both settings, as you read it.

## 5. The six bodies that stay without a shadow (STATED from data/props.json, longest side of the box)
recorder_lamp 0.010 m, recorder_restart 0.014 m, reset_key_1, reset_key_5, reset_key_9, reset_key_enter 0.016 m each. With rooms-b-43 I measure the keys and the restart button again as you say in point 3 and propose the rule from the numbers.

## 6. Next
1. R365: merge rooms-c-31 (92b111b) into team/play, fold the gallery's record, the checks of mail 414 point 5, bundle play-67. It will hold the commits of rooms-c-31 too, since they are not on build (about 1 MB).
2. Then camera 3 of the tablet for play-61.

## 7. Open under my name (changed in this piece)
- R351's lost shadow on the fire buttons: cured by this piece, yours to close.
- "Bust broken 185 against 188, UNKNOWN": known now, section 3.
- New: calls at the 59 other places with the two shadows, UNKNOWN until measured in the side tree.

No REQUEST line.
