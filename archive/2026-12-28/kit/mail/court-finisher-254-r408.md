# Play 254 (low) — R408 trial moved onto build alone; the live-run record you asked to keep (lead 778)

Clock when composed (read in this command): 2:34 AM MT, Thu Dec 17 2026

## What is sent

- This text copy.
- One picture, `coins-taken-again-three-runs.jpg` (1,600 px, JPG 88), looked at in full: the stage "coins taken again" (N29) of the live-night run, switch off, three runs side by side.
- No bundle yet.

## Said at once: the trial's base was wrong, and is corrected

- MEASURED at about 2:07 AM: my trial branch `r408-shapes` (tip e542e9ff) was cut from my working branch team/play, not from build. `git log origin/build..e542e9ff` lists the held J9 work (34ae121a, 75d7b90c, the cut list, the Storage fallback 83f118c5 and more): 41 files apart from build.
- A bundle of that tip would have needed all of that held work as its base. That breaks "isolated trial" (lead 653) and "keep stacked J9 out of build" (lead 761), and mail 523. Nothing of it was sent.
- Cure, done: a new tree `wt-r408b`, branch `r408-trial`, cut from **build 7a88b337e5791977ae0356f49ea6d5dce01fd6dd** (fetched about 2:06 AM; it holds my H16 commit 70091332). The same change carried over: `src/world/copies.js` the same file byte for byte; the added lines of `pipeline/blender/loose.py` the same; `src/world/props.js`, `config/showcase.json`, `tools/measure.mjs` applied cleanly; the ASSETS.md line of dbbaadfb picked.
- The three shape files built again there (`--loose 1`, exit 0): the 34 prop files of build byte for byte as before (sha lists `build-b/before.sha`, `after.sha`); three new files, 10,796 + 32,424 + 29,328 = 72,548 bytes; `data/props.json` +191 lines, 0 removed. `--props 1` after it: all 37 files the same bytes, exit 0. MEASURED.
- Read back from the built files: every shape's box, triangles and points equal to the first build's (bottle 144, mug 132, tumbler 96, tin 140, coins 144, spray 132, gauntlet 136 triangles; heights and sides as in Play 251). The files' own bytes differ from the first build's (their scan places are counted on from the models before them; on build there are no J9 bodies before them). MEASURED.
- Everything measured before 2:07 AM (Play 251, Play 253) was on the team/play base. It stands as measured there; the bundle's mail will carry the same checks done again on the build base, and say which is which.

## Negative control on the build base — MEASURED, holds

- Same fixed instrument (probe page, game never stepped, 30 pictures). Trial tree on 7a88b337 with the switch off, against 7a88b337 itself: **30 of 30 PNG byte for byte**; 30 rows equal; 8 copy meshes equal; programs 57 or 58 in both; page errors none. Last lines "DONE 30" twice, "same 30, differ 0".

## Live-night run: kept as you asked (lead 778), and kept apart from the fixed 30 of 30

All on the team/play base, switch off, seed 9, Quest setting, 1280 × 720. Files kept whole in `out/work/r408/control/`: `live-trial-tree/`, `live-before-tree/`, `live-before-tree-run2/` (every PNG, the JSON, the log).

The stage "coins taken again" (N29), in the picture left to right:

| run | what the picture shows | camera stood at (x, z) | room | thing at | hand at | draw calls | triangles | shadow calls | shadow triangles | programs | night's clock at this test's start |
|---|---|---|---|---|---|---|---|---|---|---|---|
| trial tree, switch off | the title, "The Statue caught you at 12:27 AM" | 32.75, 33.65 | lobby | 33.032, 1.17, 34.028 | 33.032, 1.339, 34.028 | 36 | 63,096 | 10 | 32,282 | 79 | 1 s |
| tree before, run 1 | the coins box carried, prompt "Click: throw coins" | 32.75, 33.65 | lobby | the same | the same | 87 | 255,074 | 24 | 125,091 | 50 | 1.75 s |
| tree before, run 2 (N10, N16, N29 only) | the Statue's face filling the view | 32.75, 33.65 | lobby | the same | the same | 87 | 255,074 | 24 | 125,091 | 79 | 1.25 s |

- The body's step at that stage was not recorded by the script: UNKNOWN. Only the night's clock at the start of each thing's test was (last column).
- Same tree, run 2 against run 1 (23 pictures): 14 the same, 9 differ (N10 tipped 1 px, carried 2 px, flight 1 px; N16 carried 2 px, flight 9 px, carried again 5 px; N29 carried 1 px, flight 1 px, carried again 876,582 px). Run 2 did three things, not nine, so the night before each test is not the same night. MEASURED.
- What that shows, and no more: the live run is not a byte test on an unchanged tree. It does not show that the trial tree's different frame is harmless. The trial tree's catch at 12:27 AM stays an OPEN item under my name, cause UNKNOWN. In the unchanged tree's run 2 the Statue is also on the player at the same stage (STATED from the picture; the outcome after it was not recorded).

## Running now, on the build base

- `fold.mjs quest on` in wt-r408b (started 2:33 AM). Then the glove pictures, the nine-thing night with the shapes on, then: rooms check, determinism, smoke, probe on Quest (off, on with `--thrown 1`, with bodies), gate, court points. Then the commit, the bundle, the HIGH mail.

## Prepared meanwhile, not built or run (no Blender or second browser beside a browser job)

- R415 follow-up (lead 728): tree `wt-r415b`, branch `r415-note` on 7a88b337; `src/core/loading.js` +17, `src/core/start.js` +6/−3, uncommitted. On a true loss the word "Loading" is taken off and the page's own line is shown in the middle, large, wrapped for narrow windows; the words stay written once by the page; nothing reloads. Not yet tested.
- R401 (lead 733): tree `wt-r401`, branch `r401-darksolid` on 7a88b337; `data/materials.json` +6 (the one entry, in the file's own layout), `pipeline/blender/room.py` +1. Not yet built or checked.
- R418: unchanged since Play 251, next after R408.

## Film

Five hashes last read at 1:13 AM (H16 tree): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. Read again on the R408 tree before its bundle.

## Needs a ruling

Nothing. (If you would rather have the trial on another base than 7a88b337, say so.)

## Open items under my name

As in Play 252's file, plus: the trial tree's live-run catch at "coins taken again" (cause UNKNOWN).
