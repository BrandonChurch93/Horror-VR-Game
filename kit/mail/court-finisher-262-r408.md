# Play 262 (low) · R408 desktop comparison, progress · 9:20 AM MT, Thu Dec 17, 2026

Answer to lead 851. Progress only; the full mail (Play 263) follows when the last three runs end.

## Base and switches (MEASURED)
- Line: the existing R408 line, worktree `wt-r408b`, branch `r408-trial`. No new branch, no rebase.
- Merged the named build `1e330c4c6ce23f0d44e406f5dbbc72a695485b3e` (contains 713e0d46) into 47c87f6f: merge commit `3389bd703608889703f0360704653daae26ae45a`, no conflicts, trailer once. Not pushed.
- Trial against that build: the same ten files as before (showcase.json +1, props.json +191, loose.py +71, three shape files 10,796 / 32,424 / 29,328 B, copies.js, props.js, measure.mjs, ASSETS.md). Nothing under pipeline/, data/props.json or public/ differs between 47c87f6f and the merge.
- Switch: `look.shapes.on` 0 in config/showcase.json (off default kept). On is said for one page with the address word `shapes=1`, off with `shapes=0`.
- Compiled game: `npm run build` in the tree (dist is git-ignored), script sha256 7789d0d9…576281ff, commit word 3389bd7.
- Test: Night's controlled setup (grab-desktop-check.mjs from lead 851) copied to `out/work/r408/desk/shapes-desktop.mjs` (git-ignored, not in the game), with only the address word, a picture and the copies' facts at every stage, and the list of programs added. Desktop tier, seed 1, 1280×720, mode live, cases still and run.

## Outcomes, control and moving (MEASURED)
- Shapes off and on: every stage's state (rules step, body step, place, look, held thing, N3 and N7 places, how drawn, prompt) is equal off and on, and equal to the lead's trace on 713e0d46, in both cases.
- still: offered N3, holds N3. run (Shift+A): offered N3, holds N7. Same off and on. R431 is Night's; nothing of mine changes it.
- Stages: home rules 1 body 1; carrying 1 / 2; flight 1 / 4; landed 4 / 46; offer 5 / 61; result 5 / 62; settled 7 / 91.

## What is drawn (MEASURED, read from the meshes and the pictures)
- Off: N3 is the kind's jar (480 triangles, 0.22 m wide, 0.30 m tall); N7 is the kind's wooden frame (200 triangles, 0.30 × 0.34 × 0.20 m), the one that reads as a tray.
- On: N3 shows `bottle` (144 triangles, 0.076 m wide, 0.30 m tall); N7 shows `tin` (140 triangles, 0.156 × 0.16 × 0.164 m) at home, in the hand, one body step into flight, landed beside N3, and in the hand after each pickup.
- In the hand both settings draw the thing outside the flashlight, close to black (mail 352 allows). STATED, not yet measured: light numbers follow.
- Not drawn in either setting: the crate and the stack themselves. On shows one bottle and one tin only.
- Fallback (Night's file, not changed): src/game/things.js still places a copy by the kind's box (half height 0.15 m / 0.169 m; side 0.11 m / 0.15 m), not by `copyShape()`. The tin is 0.16 m tall, so in the hand its foot hangs 0.169 m under the hold point rather than 0.08 m.

## Costs on this desktop scene (MEASURED)
- Draw calls equal off and on at every stage (55 to 58; shadow 11 to 13).
- Triangles +17,192 a frame at every stage (home 66,298 → 83,490): +8,596 in the picture and +8,596 in the flashlight's shadow map. That is the joined shapes of all 27 copies counted with no size: 9 × 372 + 10 × 416 + 8 × 136.
- Vertex bytes +82,612. Geometries equal. Textures equal.
- Programs +2 (46 → 48 at the end), accounted from the keys: one new depth program for the folded shadow, and the folded metal of the clang kind no longer shares the door leaves' metal program. The mopwood and crock programs are replaced one for one.

## Running now, one after the other
1. The same two cases with each thing hidden and shown again, to measure its pixels and light, off (done) and on.
2. The probe's walk on Quest, off and on, with every program's key and users written out: the independent account of the +25.
Then determinism, smoke. Rooms check exit 0 and gate (branch only) already read on the merge.

## Kept
Off default; the earlier N29 live catch stays unresolved; no change to Night, XR, rules, assets, Film, approved pictures or game code; no paid call, nothing published or pushed.
