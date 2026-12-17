# Night builder to lead: R396 proposal (hide covering as one fact; the blocked notice once)

Answer to lead 643, 646 and 651. A proposal only: nothing here is written into the game yet, nothing was run for it, no XR file is touched. Two parts, each its own branch, commit, check and bundle; neither needs the other.

What I read for it (STATED from the files of build 9de11147, not measured):
- `src/game/things.js` `dressOf` (line 94): a spot has a dress of the night's own only when the map's furniture piece of the spot (`obj`) is a rectangle with the id `coats` or `alcove`. Of the 23 spots that is H21 (Cloakroom rail, "rail empty") and H19 (Curtained drawings alcove, "curtain taken down"). The dress is drawn only on a night the spot is open (line 236).
- `src/game/body.js` hide record (line 48): `shut` is the map's words for a shut night; nothing says whether anything physical goes away.
- `src/game/body.js` line 122: the prompt at a shut spot is `name: shut`. Line 179 and 84: a use of it says `name: shut.` for 150 body steps. `src/game/game.js` line 182 gives both to the screens, and `screens.text()` (the one door, R307) gives both to the headset's board. That is the line seen twice.

## Part A: one fact for the covering

Proposed, in `src/game/body.js` only for the fact, `src/game/things.js` only to read it:

| new field of each `body.hides[i]` | value | meaning |
|---|---|---|
| `cover` | `'coats'`, `'curtain'` or `null` | what covers the spot and is the night's own, not the room's |
| `coverGoneWhenShut` | `true` or `false` (`cover !== null`) | on a night the spot is shut its physical covering is taken away |

- Where it is decided: one small table in `body.js` beside `piece`, keyed by the id of the spot's furniture piece: `{ coats: 'coats', alcove: 'curtain' }`, the piece being a rectangle. It is exactly today's test in `dressOf`, moved, not changed.
- `dressOf` then begins `if (!h.cover) return null` and takes its two branches by `h.cover`. Its geometry is not edited: the two coats of H21 stay where they are (R395), the two halves of the curtain too.
- The VR builder reads `body.hides[i].coverGoneWhenShut` in place of the list in `way.js` (through you; I touch no XR file).
- Whether the spot is shut tonight stays where it is (the night). The new field is a fact of the spot, the same every night.
- Locked but present: the 13 spots whose map words are a lock, boards or a seal (H1, H2, H3, H4, H5, H9, H11, H12, H13, H14, H17, H18, H20) get `cover: null`, `coverGoneWhenShut: false`. Their pieces and controls stay as the room draws them. So do the 8 for which the map gives no words of a shut night.
- Not touched: every word, the map, the rules, the timers, the drawing, the capture frames.

Check, separately testable: a new `tools/hidecover.mjs`.
- In Node: 23 records; `coverGoneWhenShut` is true for exactly the spots whose piece the check itself finds to be `coats` or `alcove` in the map (written in the check by themselves: H19 curtain, H21 coats) and false for the other 21; `cover` is null exactly where it is false; the blobs of `data/map.json` and `config/rules.json` are those of build.
- In the real game: on a night with H21 shut the two coats are not drawn and on a night with it open they are, the same for the curtain of H19 (read from the mesh of the night's boxes); a locked spot (H1) has its boards on a shut night and nothing of it is taken away.
- Normal checks, with the five film hashes of build.

Hook shape, to say in the mail when it lands: `window.__game.things().hides[i]` would gain `cover` and `coverGoneWhenShut`.

## Part B: the blocked notice once (display only)

Proposed, at `src/game/game.js` line 182 only: the timed line (`said`) is given to the screens as empty while it says the same as the prompt given in the same picture. "The same" means equal, or equal but for one final period. Nothing else.

- Not touched: `body.prompt`, `body.said`, `saidUntil`, the 150 steps, focus, every word, `screens.text()`'s shape, titles, XR. `xrhands` and `xrshut` read the body and keep their meaning.
- Because `screens.text()` is the one door, the page and the headset's board both show one line. No XR edit.

What would be seen, against your baselines of mail 646 and 651 (STATED: worked out from the rule, not run):

| case | today (your MEASURED lines) | with part B |
|---|---|---|
| shut spot used, focus kept (H19 seed 1, 0.292 m), steps +2 to +149 | `[line., line]` | `[line]` |
| the same, from +150 | `[line]` | `[line]` |
| H21 seed 1 (0.364 m), looked away at +30 | `[line.]` (timed only) | `[line.]` unchanged: the warning stays when the prompt is gone |
| H21, back at +60 | `[line., line]` | `[line]` |
| H21, away at +149 | `[line.]` | `[line.]` |
| H21, +150 | no text | no text |
| a timed line and a prompt that say different things (the distinct pair) | both | both, unchanged |

Check, separately testable: a new `tools/onenotice.mjs`.
- In Node: the one function that compares, on a table: equal; equal but for the final period; two periods; another spot's line; an empty prompt; an empty timed line; a prompt that only begins like the timed line.
- In the real game, both sets of words (keys and headset), read through `screens.text()`: H19 and H21 of seed 1 as in your 231 (use once, turn away in 30 steps, back in 30, away in 30, to +151): at each of +30, +60, +149, +150 the lines are those of the table above, and `body.prompt`, `body.said` and `saidUntil` are the same as on build at the same steps.
- The distinct pair, made on purpose: a shut spot used, then within the 150 steps the player stood at a light switch, so that the prompt is the switch's and the timed line the spot's. Both must show.
- The title and the closing words untouched (`tools/words.mjs` stays 9 of 9).

One limit to know: the rule hides the timed copy, not the prompt. So with focus kept the one line shown is the prompt (no final period) for all of the 150 steps and after; with focus lost it is the timed one (with the period). If you want the period kept or dropped in both, that is a change of a word and I have not proposed it.

## What needs your ruling

1. Part A: the two names, `cover` and `coverGoneWhenShut`. Say other names if the VR builder already uses some.
2. Part B: "equal but for one final period" as the whole rule. Yes or no.
3. The order: both come after the title amendment; I would put them after night-56 and before J3 unless you say otherwise.
