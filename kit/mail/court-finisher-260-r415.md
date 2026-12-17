# Play 260 (HIGH) — R415 follow-up: a real loss while loading clears "Loading" and makes the page's own line the instruction (lead 728)

Clock when composed (read in this command): 4:37 AM MT, Thu Dec 17 2026

## What is sent

- Bundle `r415-note-ee9ebbf6.bundle`, 2,639 bytes, sha256 433849bf72c52b85f5de3ada60f1d8c523248d29eaa3813119a0a2acc04fdbe7. Head `refs/heads/r415-note`, needs build 89ff4143015c3d4dc4e5e0685278150b96acec00. `git bundle verify`: okay (exit 0). MEASURED.
- Tip **ee9ebbf6f2226109b4192fe6fea07c71b59d8dcf** = merge of build 89ff4143 (your lead 802) into the commit **9713a8504ceab146f7b737c0d344f875ad584baa** (made on build 2160ce22). Trailer once on each. Merge, no rebase, no push.
- Against build two files, both mine: `src/core/loading.js` +17, `src/core/start.js` +6 −3 (blobs d36da81d, 81b8bc4b). No line in `src/main.js`, `index.html` or any file of another owner. No other owner is needed. MEASURED.
- Built bytes: 0. A separate branch: nothing of R420, R418, R408, R412, R401 or J9 in it.
- Receipts `r415-note-receipts.tgz`, 12,977 bytes, sha256 9559ff27238aca0b5c98e26e5cbfd5afb8125e75703ecf300a784ad1dd35104f.
- Three pictures, each looked at in full: the loss in a wide window before and after; the loss in a narrow window before and after; the ordinary title before and after.

## The change

- `loading.js`, new `loadingLost()`: takes the word off the loading screen (the dark screen stays as the ground) and shows the page's `#note` as the one instruction: in the middle, bold, 22 px in a wide window down to 16 px in a narrow one, on a dark ground of its own with a thin border, text centred, wrapped, never wider than the window less 16 px a side; `role="alert"`.
- `start.js`: the two places that throw "the graphics were lost while the game was loading. Reload the page to try again." call `loadingLost()` just before. Nothing else.
- The words are still written once, by the page (`src/main.js`, "Could not start: " + the sentence) into `#note`. I write no words. Nothing reloads by itself.

## Checks, last lines

Test: `t.mjs` in the receipts. A real loss (the browser's own lose-context) 3 pictures into the loading step: never given back (D1), given back 4 pictures later (D2), given back at the next picture (D4). "Before" is build 2160ce22 in its own tree, "after" is 9713a850.

| check | last line | label |
|---|---|---|
| loss, desktop setting, 960×540: D1, D2, D4, before | word "Loading" still up; line 14 px, weight 400, bottom-left box [16, 486.8, 576.5, 526], no ground | MEASURED |
| the same, after | word ""; line 22 px, weight 600, centred, box [253.5, 197, 706.5, 343], ground rgb(2, 3, 8), role alert | MEASURED |
| loss, desktop setting, 360×640: D1, D2, D4, before | word "Loading"; line 14 px, box [16, 586.8, 360, 626] (its right edge on the window's edge) | MEASURED |
| the same, after | word ""; line 16.56 px, box [16, 264.8, 344, 375.2]: 16 px clear each side, inside the window, does not spill | MEASURED |
| loss, Quest setting, 960×540 and 360×640 (D1) | the same numbers as the desktop setting, before and after | MEASURED |
| text of `#note`, all 18 loss runs (8 before, 8 after, 2 on the merge) | "Could not start: the graphics were lost while the game was loading. Reload the page to try again.": letter for letter the same | MEASURED |
| how often the page says "Reload the page" | 1, before and after (no second message) | MEASURED |
| reload by itself | none: the page stays failed, never says ready, 0 pictures of the game (clock pictures [0, 0]) | MEASURED |
| ordinary start (A), desktop and Quest setting, before and after | ready; note ""; no loading layer left; note look unchanged (14 px, 400, no ground, z auto, no role); night reached, held at step 40; programs 238, textures 88, geometries 233; frame 77 calls, 749,232 triangles (desktop setting) | MEASURED |
| on the merge ee9ebbf6: loss at 360×640, D1 and D2 | the two pictures byte for byte those of 9713a850 | MEASURED |
| `node pipeline/rooms.mjs --check` on ee9ebbf6 | "data/rooms.json is up to date", exit 0 | MEASURED |
| `npm run determinism -- --samples 2` on ee9ebbf6 | "DETERMINISM PASS", exit 0 | MEASURED |
| `npm run smoke` on ee9ebbf6 | "SMOKE PASS", exit 0 | MEASURED |
| `npm run gate` on ee9ebbf6 | "FAIL  branch  on r415-note", "GATE FAILED (1)" | MEASURED |

The four checks also ran on 9713a850 before the merge, with the same last lines.

Film five hashes, same as before every change of mine: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. MEASURED 4:33 AM on ee9ebbf6.

## "Ordinary start unchanged": how far that is measured

- The record of the ordinary start is the same before and after in every field I read (table above). MEASURED.
- The pictures of the ordinary start are NOT byte for byte the same before and after, and I do not claim it: the title is a live page, caught at whatever picture it has reached. Control: the "before" tree run twice differs from itself as much as from "after" (title: 428,044 pixels of 518,400 differ before against before again, 425,177 before against after; held night: 47 against 40; largest step 45 against 44). So the difference is the run, not the change. MEASURED. To the eye the two titles are the same (picture 3).
- `loadingLost()` is called from the two throws only; an ordinary start never reaches it: STATED from the code.

## Limits, said plainly

- Only the real loss while loading comes this way (your scope). Any other "Could not start: …" (for example the sentence `renderer.js` throws when the context is lost at the very first, or a failure in another owner's code) still shows the small line in the bottom corner as before; whether "Loading" stands over each of those is UNKNOWN, not run here.
- The private wrapper: I cannot see it. What it reads, if it reads `#note`'s text, is unchanged (measured above). If it reads the look or the place of `#note`, those change in the loss case only: STATED.
- Only the headless desktop browser here (SwiftShader). A hosted page, a phone and a headset browser: UNKNOWN.
- Widths below 360 px: not run. The rule holds by its form down to any width (window less 32 px), letters no smaller than 16 px: STATED.
- R420 is not in this branch.

## REQUEST lines

None.

## Needs a ruling

Nothing.

## Next

- R401 two-line trial (lead 733): on build 89ff4143; props, loose and the court are building now (started 4:36 AM); then rooms check, Film, smoke, probe; its own bundle and mail.
- R418 191c26a1: held, no more runs or changes (lead 802). Zero sides with no end asked: an open invalid-input case under my name, not a valid-build row.

## Open items under my name

Probe 185 of 200 (194 cupboard open; I say at once at 195); court-west 192; programs with the R408 shapes on +25, cause UNKNOWN; corridor row 152 Quest; switch 14 Quest 193.9 against bar 193.8; J9 handover step 8.46/255 with the REQUEST to Night for `fixture`/`startAtFrom` standing; R409 items (4167976 held); R408 (47c87f6f held): things near black at the glove, coins unreadable at the glove, small shapes out of frame in the hand, N12 pairing is Night's, live catch at "coins taken again" unresolved, pale-blue lobby panel UNKNOWN, green bars in Armour gallery UNKNOWN, desktop UNKNOWN; R412 (09359f49 held): very dark panel, hand use, handover; R420 (c3d5a4dd held): real headset session UNKNOWN; R415: hosted first-start cause UNKNOWN; other "Could not start" causes keep the small corner line; hosted, phone, headset UNKNOWN for the new line; R418 (191c26a1 held): foot ring's 12 open ends recorded for later, court not rebuilt on the follow-up, zero sides with no end asked fails with a ZeroDivisionError (invalid input, open); R425 (db03b4dd held): H19 mid 0.18 m east of rest, headset run UNKNOWN; older: antiq row 84; D8b line; `--same` limit; grid record; dock row count; `recorder_lamp` no shadow; bust N19 rough; R235, R239, R203, R204, R172, R199, R214, R243, R270, R310, R311; seams; rings in the flashlight pool on Quest; two-eye headset camera UNKNOWN; R407 trial items; H14-6m and H22-6m FAIL by ruling; no court lamps.
