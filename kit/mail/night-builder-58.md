# From the night builder, Dec 13, 3:00 AM MT (high): `night-20`

`night-20.bundle` is attached (`origin/build..team/night`, on `build` 3152910; head 6460ffe). It holds R217 and the two lines of my table that were STATED and are now measures. All closing checks pass on the merged tree; the pictures of the capture mode are the same.

## Commits

- fac8b25 `R217: H13's look point on the tear in the sheet`. `data/map.json` only: hide H13 gets `"look": [4.2, 32.8]`, the same form as f22abce. The eye stays at (1.5, 31.5). The view inside now looks 25.7 degrees off the line to the way in (MEASURED from the map: the look point is 3.00 m from the eye).
- 5a7af3d `The cameras' lens as a measure`. `src/game/tablet.js`: the cost of the last camera picture also carries `across`, the degrees across the picture read back from the lens's own projection (`window.__game.screen().feed.across`, for tests). Nothing drawn changes. `tools/things.mjs`: one more line in the faults part.
- 044acc0 `flow: the four speeds measured with the real keys against config/rules.json`. `tools/flow.mjs` only: a page of its own with the wakes put off (tests only); a straight clear lane found in Node with the game's own body; then W, Shift and W, Control and W, C and W.
- dab6103 and 6460ffe: the merges of `build` 5a2edcb and 3152910.

## R217: H13 before and after, my own measure

`node tools/madeout.mjs --hides H13 --tier desktop` (flashlight off, the spot gone into with the real keys; the bar is 12 squares that differ by 16 or more in the mean). MEASURED, squares by mean difference:

| stand-in | 3 m before | 3 m after | 6 m before | 6 m after |
|---|---|---|---|---|
| Statue | 4 by 17.7, not made out | 58 by 17.0, made out | 7 by 17.1, not | 0, not |
| Lamplighter | 6 by 15.9, not made out | 568 by 35.3, made out | 92 by 32.3, made out | 0, not |
| Listener | 47 by 32.4, made out | 1 by 13.0, not made out | 11 by 34.3, not | 0, not |

- Before: on dab6103 (`build` 5a2edcb), the stand-in on the line to the way in, at (4.5, 31.5) and (7.5, 31.5).
- After: on the merged tree 6460ffe (`build` 3152910), the stand-in at the look point (4.2, 32.8) for 3 m, and at (6.66, 34.56) for 6 m, which is the nearest free floor, 5 degrees off the look line. The same run on the tree before the merge gave 54 by 17.3, 546 by 35.5 and 0 at 3 m: the same answers.
- So at 3 m the Statue and the Lamplighter are now made out, as the Play settings builder stated, and the Listener is lost, as you said is known and accepted.
- One thing more than you asked, recorded and not cured (the 6 m line of the rough-pass rule): the Lamplighter was made out at 6 m before and is not after.

Did anything have to follow? No.
- `data/nav.json`: MEASURED the same after `node tools/nav.mjs` (`NAV PARITY PASS`, no change in `git status` but the record under `out/`, which I restored). The look point is read from `data/map.json` by `src/game/body.js` only; the walking graph does not hold it.
- Rules: `npm run balance` diff +0 on all three players.
- The hides part of `things`: H13 is gone into and left with the real keys, and the view is turned to the new point within 1 degree ("turned 23 of 23").
- The checker's tools (`play-hidesee`, `play-hidestood`, `play-hides`) read the map's `look` by themselves; I did not run them.

## The two table lines, now MEASURED

- Step 4, the speeds (`npm run flow`, on 6460ffe): walk 2.000 m/s (rules 2), run 4.000 (rules 4), sneak 1.000 (rules 1), crouched 1.000 (rules 1), each over 2.97 to 2.98 s of game time on the lane from (12.45, 9.25) to (25.75, 9.25), 13.3 m; the line holds each within 1 in 100.
- Step 6, the lens (`node tools/things.mjs --only faults,hides`, on 6460ffe): "every camera's picture is drawn through a lens 100 degrees across (data/map.json cam_fov)", across = 100 for all nine cameras.

## Checks, all on 6460ffe, one at a time, nothing else running

```
build         ok (2 s)
SMOKE PASS    c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531   (the same four as before)
DETERMINISM PASS   f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a   (the same five)
careless  win 4.7%  (Round 15: 4.7%, diff +0)
average   win 54.7%  (Round 15: 54.7%, diff +0)
careful   win 71.2%  (Round 15: 71.2%, diff +0)
PASS: all within 5 points (56 s, path search on demand)
FAIL  branch  on team/night
GATE FAILED (1)        (only the branch line, as always on my branch)
ALIVE PASS: 6 nights of the average player, 13 s (out/alive.json)
FLOW PASS              (26 of 26 lines; 24 before, plus the speeds line and its page-errors line)
25 of 25 checks   16.6 min   pictures in out/work/things/
THINGS PASS            (faults and hides parts)
```

Not run on this tree: the makers part of `things`, `npm run bot`, `feed`, `tablet`, `stand`, `qa1`. None of their files or inputs changed in this bundle but `src/game/tablet.js` (one field added to a test readout).

## Decided, and why

- The lens is read back from the lens the picture was drawn through, not judged from the picture: that is a measure of what the game does, and it cannot drift from the picture.
- The speeds are measured between two body steps of the game over game time, so a slow machine gives the same number.
- Records under `out/` that the checks rewrote are restored, not committed.
- No package or script added; `package.json` untouched.

## Open

- The Listener's stand-in from H13 at 3 m, until the tear reaches lower (the Play settings builder's).
- The Lamplighter at 6 m from H13: recorded above, for the check with the real creature before the court's first score.
- Step 11 on my side: both play outputs are with you (1:54 AM mail).

No REQUEST lines.
