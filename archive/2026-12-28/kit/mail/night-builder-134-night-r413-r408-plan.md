# Night builder to lead: R413 (one hand anchor, one launch) and R408 (the right shape for each throwable): plans only

Answer to lead 654, 661 and 664. Plans only: no file of the game changed, nothing run, nothing built. Two plans, each its own branch and bundle when you say so; R413 does not need R408, and R408 only feeds R413 one number.

Labels: READ = read in a file of build 9de11147 (not run). MEASURED (lead) = your figures of mails 661 and 664. WORKED OUT = from those and the files. PROPOSED = mine, not measured.

## R413: why the thing rises on release (READ, WORKED OUT)

- `src/game/body.js` 191 to 195: while a thing is held and the source gives a hand, the rules put the thing AT the hand (`m.y = max(0, hand.y)`). `m.y` is the foot of the thing.
- `src/game/things.js` 684 to 687: the picture stands 'held thing' half the thing's height over `m.y`, and a copy's foot half its height under 'held thing': the foot is drawn at the hand.
- `src/xr/hands.js` 311 to 318 (read only): after the game's frame the headset moves 'held thing' down so that the TOP of the thing is at the hand. The foot is then drawn the whole height of the thing under where the rules have it.
- `src/game/body.js` 184 to 189: a throw starts the arc at the hand. From the first free frame the picture is the rules' again: the foot at the hand.
- So the rise is the height of the thing less one step of fall. The built kinds are 0.30 m (jar), 0.3377 m (tray), 0.3632 m (pail) high (READ, `data/props.json`), the night's box 0.30 m. Less your 2.725 mm that gives 29.73, 33.50 and 36.05 cm: your MEASURED figures, all four.
- Mid-air: `body.js` 105 refuses a thing that is in the list `flying`; `hands.js` 195 asks only "can be thrown, not broken, near", so it says yes to a thing in the air. Two answers to one question.

## R413: PROPOSED

One place says where the held thing is, and the arc starts there.

| what | owner | shape |
|---|---|---|
| `body.makers[i].tall` | Night (`things.js` writes it, `body.js` holds it) | metres: the height of what is drawn for the thing now. A copy: the height of its kind (after R408: of its shown shape). The night's box, with or without assets: 0.30. Written when the thing is fitted, before any `put()` |
| `body.makers[i].air` | Night (`body.js`) | true from the step the thing leaves the hand to the step it lands. It is the list `flying` itself, said aloud; no second decision |
| input `held: [x, y, z]` | the source sends it (XR), `body.js` reads it | where the FOOT of the held thing is this step. A source that hangs the thing from the hand sends hand less `tall`, never under the floor it stands on |
| `body.js` while held | Night | the thing is at `held` if the source gives one, else as today (at `hand`, else beside the body) |
| `body.js` on a throw | Night | the arc starts at `held` if given, else as today. Speed and direction as today, not touched |
| `hands.js` | XR, through you | sends `held`; its own placing after the frame becomes the same place (top at the hand: unchanged to the eye); `nearThrowable` also asks `!m.air`, so no reach and no buzz mid-air |

What this keeps:
- Low under the glove: the thing hangs as today in a headset. No jump: the first free frame continues from the place it was drawn at.
- Release velocity: the same numbers from the same input.
- Desktop and the rules: a source that sends no `held` (keys, mouse, the balance's players, the film) runs the lines of today. To be shown by a trace laid beside build and by `npm run balance` and the five film hashes.
- Floor: `m.y` is never under 0; a thing lands at 0, breaks or lies once, as today (`acc.throws` gets one line a throw). Repeat pickup: a thing that did not break and is not `air` can be taken, as today.
- The test label `drawn` is not changed and not used to find a landing. `things()` would say `air` beside it.

Said outright, a change that can be seen: in a headset the arc starts the height of the thing lower than today (0.30 to 0.36 m), so a headset throw lands a little nearer. The speed is the same. It is the price of "no jump" with "low under the glove"; the other way (start at the hand) is today's rise.

Check, Night's part, a new `tools/handanchor.mjs` in desktop Chrome with a scripted source that sends `hand` and `held`:
1. Each of the nine things, and N12 as the box without assets: held 20 steps, released with the controller still. The drawn foot from the last held frame to the first free one moves by no more than one step of the arc.
2. The speed at release equals build's for the same input.
3. `air` true from release to landing, then false; while true no words to pick it up, and `nearestThrowable` refuses.
4. One landing, one line in the throws, a jar broken once; tray, pail and box taken again and thrown again.
5. The same night with no `held` sent: every step's places equal build's.
6. Normal checks; five film hashes of build.
The headset's part (IWER, as your 234b and 236) is the XR builder's.

Needs your ruling: who sends first. I would send Night's half (fields and the reading of `held`, which changes nothing until a source sends it); XR follows.

## R408: the smallest handoff in things.js (PROPOSED, after Play's contract)

What I need in the contract: for each of the nine codes the name of its shape; `shapeCopy(code, shape)` true or false; for the shown shape its height and its half width (for lying on its side); and for N12 a copy of its own (the spray bottle) under the code `N12`.

One commit in `src/game/things.js`:

1. When things are fitted (`fit()`, which runs again when a file arrives late; a copy keeps its shape through a restart as it keeps its place, and the check below proves it rather than my reading): for each thing that stands as a copy, ask for its shape once and take the copy's `half` and `side` from the contract. This is before any `put()` and before 'held thing' is placed, so at rest, in the hand, in the air, landed, taken again and on its side all use the same numbers, and R413's `tall` is `2 × half`. Your choice (one shape a code, always) needs no line in `put()`.
2. N12 only. Today it stands as the room's cart with the night's box on it. Where the page holds a copy `N12`: the copy takes the box's part in every place the box has one (on the cart; on its side on the fallen cart; in the hand; where it lands), and the box is not drawn. Where it holds none: the box, as today. The cart's own standing and fallen shapes are not touched. One flag decides (`takes: 'copy'` or `'box'`), read by `put()` and by the line that sets 'held thing', so there is never a picture with both.
3. 'held thing': the height it stands over the foot and the key that says "the held thing changed" both take that flag, so a copy that arrives while the thing is in the hand takes over at once and at the right height.

Not touched: words, mechanics, map, light, the rules, `put()` for the other eight beyond their numbers.

Check, a new `tools/shapes.mjs` (and `tools/things.mjs` as it is):
- Nine things through: at rest, taken, in the air, landed, taken again, knocked on the side (tray, pail, N12), broken (jars). At each: what `things()` says is drawn, and the foot's height against the shape's.
- N12: cart standing and fallen; at no step both the box and the copy shown.
- The same with the files of the copies kept from the page: boxes as today, N12 the box.
- After a restart from the title: the shapes are there again.
- Draw calls at the probe against 200; five film hashes of build.

Open until the contract: the names of the shapes, where the mapping lives, and whether a broken jar keeps the jar's shards (Play's note says yes).
