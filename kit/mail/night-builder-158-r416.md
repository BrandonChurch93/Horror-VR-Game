# Night 158: R416 (lead mail 698): on a flat page the timed line stands clear of the tablet

Night builder, written 12:00 PM MT, Thursday December 17, 2026. Labels: MEASURED (run here, on the commit named), READ, WORKED OUT, STATED, UNKNOWN.

## What is sent

`night-r416.bundle` (3881682 bytes, sha256 03de8c90cfe217e0...; `/home/user/workspace/night-r416.bundle is okay`): `origin/build..team/night-r416b`, tip **02c92c1e**, 4 commits not on the build.

```
02c92c1ec50a53f9d1d1ae060ab8b6d587ec7bfd refs/heads/team/night-r416b
```

```
02c92c1e Records: tablet line on this tip (PASS 136 of 136, 13 runs); first control on build bdea84f9 with the tool of 54ece3ee (FAIL 57 of 64, all NOs the one line about pictures of the night's first steps); second control with the changed tool (PASS 17 of 17, 3 runs); nine pictures of step 44
d860958d tools: tabletline.mjs: the night's first picture may come after its first steps; --name
54ece3ee R416, the check: tools/tabletline.mjs (the timed line against the tablet's slab, picture, strip and tiles, picture by picture, on seven page sizes, both word sets, two jobs, inside a spot; --before for the control)
5ee03d9d R416 (lead 698): on a flat page the timed line stands clear of the tablet held up: it rides one hundredth over the top of the tablet's slab, never lower than its ordinary place; its words, size and lifetime untouched; a headset and a hiding spot's own placing as before
```

- **5ee03d9d** is the change, alone: `src/game/tablet.js` (`top()`), `src/game/screens.js` (`clearOf(top)`), one call in `src/game/game.js`.
- **54ece3ee** is tools only: `tools/tabletline.mjs`, new.
- **d860958d** is tools only: one line of that check asked more than the page gives (see "The control, twice"); `--name`.
- **02c92c1e** is the records.
- An isolated trial on build bdea84f9, a separate branch. The build has since gone on to 90fbca05 (lead 879). By the lead's word nothing is merged into an isolated trial, so every run here is on bdea84f9 and the five film hashes held are that build's. `git merge-tree origin/build` on the tip: no conflict (MEASURED; the merge itself is not made and nothing was run on it). Not merged with anything else of mine (R429, R426, R431 are apart). No file that is not mine is touched.

```
out/tabletline-before-second.json                  |  4308 +++++
 out/tabletline-before.json                         | 18351 ++++++++++++++++++
 out/tabletline.json                                | 19121 +++++++++++++++++++
 .../tabletline/before jobs 1280x720 quest keys.png |   Bin 0 -> 829715 bytes
 .../tabletline/before lead 1280x720 quest keys.png |   Bin 0 -> 825489 bytes
 .../tabletline/before lead 375x667 quest keys.png  |   Bin 0 -> 299436 bytes
 .../tabletline/before lead 667x375 quest keys.png  |   Bin 0 -> 228819 bytes
 out/work/tabletline/hide 1280x720 quest keys.png   |   Bin 0 -> 661666 bytes
 out/work/tabletline/jobs 1280x720 quest keys.png   |   Bin 0 -> 834144 bytes
 out/work/tabletline/lead 1280x720 quest keys.png   |   Bin 0 -> 828382 bytes
 out/work/tabletline/lead 375x667 quest keys.png    |   Bin 0 -> 301599 bytes
 out/work/tabletline/lead 667x375 quest keys.png    |   Bin 0 -> 231114 bytes
 src/game/game.js                                   |     3 +
 src/game/screens.js                                |    15 +-
 src/game/tablet.js                                 |    18 +-
 tools/tabletline.mjs                               |   262 +
 16 files changed, 42076 insertions(+), 2 deletions(-)
```

## The rule, as built

On a flat page, while the tablet is drawn, the timed line (the body's `said`, the one `screens.say()` shows) stands with its foot one hundredth of the view's height over the top edge of the tablet's slab in that picture, and never lower than its ordinary place (foot at 78 hundredths down). So it rides up on the tablet's top edge as the tablet comes up, stays over it while it is held, and comes down with it. With the tablet not drawn it is where it always was.

- Its words, its letters (16 px), its box and how long it stays (150 body steps from the step it is said) are untouched: the body is not changed at all.
- Inside a hiding spot, and getting into one, the line keeps the place the spot's black gives it (R234): `clearOf` only moves a line that has its ordinary place.
- With a headset on, `game.js` hands `clearOf` nothing (`renderer.xr.isPresenting`), so the line is placed as on the build. That is R426's ground, not this trial's.
- The hand's words (the prompt) are not touched: not drawn while the tablet is held up on a flat page, as before.
- `screens.text()` keeps its shape (R307). New: the method `screens.clearOf(top)` and the tablet's `top()`.
- One number: `OVER = 1` in `screens.js`, the gap in hundredths of the view's height. It is a number of the page's layout, beside the 22 and 16 that place the two lines there now; the kit sets none of them (READ: no such key in `config/rules.json` or `config/showcase.json`). Say if it should live in a config file.

Where the slab's top edge is in the picture is not measured from the page: `tablet.top()` works it out from the tablet's own place and tilt and the view's lens (the highest of the slab's eight corners). The check works the same edge out again on its own, from the face the game reads back, and compares the line's box, read from the page, against it.

The lines of code that differ (words after `//` left aside):

```
+    screens.clearOf(phase === 'night' && !renderer.xr.isPresenting ? tablet.top() : null);
+  const OVER = 1;
+  let saidMid = null, tabletTop = null, saidIs = 'null 22';
+  const placeSaid = () => {
+    const home = saidMid === null && tabletTop !== null ? Math.max(22, +(100 - tabletTop + OVER).toFixed(2)) : 22, key = saidMid + ' ' + home;
+    if (key !== saidIs) { saidIs = key; lineAt(said, saidMid, home); }
+  };
-    if (key !== linesAre) { linesAre = key; lineAt(prompt, under, 16); lineAt(said, over, 22); }
+    if (key !== linesAre) { linesAre = key; lineAt(prompt, under, 16); saidMid = over; placeSaid(); }
+    clearOf(top) { const t = Number.isFinite(top) ? top : null; if (t !== tabletTop) { tabletTop = t; placeSaid(); } },
+  const corner = new THREE.Vector3(), held = new THREE.Matrix4();
+  function top() {
+    if (!group.visible) return null;
+    held.compose(group.position, group.quaternion, group.scale);
+    const p = slab.geometry.parameters; let hi = -Infinity;
+    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
+      corner.set(sx * p.width / 2, slab.position.y + sy * p.height / 2, slab.position.z + sz * p.depth / 2).applyMatrix4(held).applyMatrix4(camera.projectionMatrix);
+      if (corner.y > hi) hi = corner.y;
+    }
+    return (1 - hi) * 50;
+  }
-  return { group, sight, step, draw, reset, again, lens, aim, sees, cost, tiles, tileAt, face, words: () => (said ? { ...said } : null), get shown() { return shown; } };
+  return { group, sight, step, draw, reset, again, lens, aim, sees, cost, tiles, tileAt, face, top, words: () => (said ? { ...said } : null), get shown() { return shown; } };
```

## Checks (MEASURED)

- `node tools/tabletline.mjs` on d860958d (the game of 5ee03d9d): `TABLET LINE PASS: 136 of 136 checks, 13 runs, seed 1, 54.2 min. Record: out/tabletline.json. Pictures: out/work/tabletline/.`
- `node tools/tabletline.mjs --before` on build bdea84f9, the tool of 54ece3ee (the first control): `TABLET LINE FAIL: 57 of 64 checks, 13 runs, seed 1, the game before R416 (the control: the fault is looked for), 53.8 min. Record: out/tabletline-before.json. Pictures: out/work/tabletline/.`
- `node tools/tabletline.mjs --before --only lead,jobs --name second` on build bdea84f9, the tool of d860958d (the second control, three runs): `TABLET LINE PASS: 17 of 17 checks, 3 runs, seed 1, the game before R416 (the control: the fault is looked for), 12.3 min. Record: out/tabletline-before-second.json. Pictures: out/work/tabletline/.`

The short checks, on 02c92c1e (the records commit; the code is that of 5ee03d9d):

- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`
- the five film hashes against the record of build bdea84f9: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED)
- `npm run balance`: `PASS: all within 5 points (59 s, path search on demand)`
- `npm run gate`: `GATE FAILED (1)` (branch on team/night-r416b)
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `node tools/measure.mjs --probe --tier quest`: `PASS`

## The lead's case (MEASURED)

Seed 1, Quest graphics, 1280 by 720, stood at [31.8, 35.85] looking at [32.4, 35.85], the use at step 4, the tablet after step 10, read at step 44. Nothing is set on that night. H21 is shut on it; the line is `Cloakroom rail: rail empty.`.

At step 44, in hundredths of the view's height from its top (the line's top to its foot), control beside trial:

| Run | Line, control | Line, trial | Slab's top | Strip of words | Gap, line's foot to slab's top, px | Line's box, px, and letters (both) |
|---|---|---|---|---|---|---|
| lead 1280x720 quest keys | 73.8 to 78 | 23.7 to 27.9 | 28.9 | 70.2 to 77.7 | 7.2 | 221.3 by 30, 16px |
| lead 1366x768 quest keys | 74.1 to 78 | 24 to 27.9 | 28.9 | 70.2 to 77.7 | 7.7 | 221.3 by 30, 16px |
| lead 1920x1080 quest keys | 75.2 to 78 | 25.1 to 27.9 | 28.9 | 70.2 to 77.7 | 10.8 | 221.3 by 30, 16px |
| lead 960x540 quest keys | 72.4 to 78 | 22.4 to 27.9 | 28.9 | 70.2 to 77.7 | 5.4 | 221.3 by 30, 16px |
| lead 667x375 quest keys | 70 to 78 | 19.9 to 27.9 | 28.9 | 70.2 to 77.7 | 3.7 | 221.3 by 30, 16px |
| lead 375x667 quest keys | 73.5 to 78 | 23.4 to 27.9 | 28.9 | 70.2 to 77.7 | 6.6 | 221.3 by 30, 16px |
| lead 375x812 quest keys | 74.3 to 78 | 24.2 to 27.9 | 28.9 | 70.2 to 77.7 | 8.1 | 221.3 by 30, 16px |
| lead 1280x720 desktop keys | 73.8 to 78 | 23.7 to 27.9 | 28.9 | 70.2 to 77.7 | 7.2 | 221.3 by 30, 16px |
| lead 1280x720 quest headset | 73.8 to 78 | 23.7 to 27.9 | 28.9 | 70.2 to 77.7 | 7.2 | 221.3 by 30, 16px |
| lead 375x667 quest headset | 73.5 to 78 | 23.4 to 27.9 | 28.9 | 70.2 to 77.7 | 6.6 | 221.3 by 30, 16px |
| jobs 1280x720 quest keys | 73.8 to 78 | 23.7 to 27.9 | 28.9 | 70.2 to 77.7 | 7.2 | 221.3 by 30, 16px |
| jobs 375x667 quest keys | 73.5 to 78 | 23.4 to 27.9 | 28.9 | 70.2 to 77.7 | 6.6 | 221.3 by 30, 16px |

The control's first row is the lead's own finding: the line at 73.8 to 78 over the strip at 70.2 to 77.7. In every run of the control the line lies over the strip and over the slab; in every run of the trial over neither. Nine pictures of step 44 are in the bundle under `out/work/tabletline/` (names with `before` are the control's): the lead's case at 1280 by 720, 375 by 667 and 667 by 375 and the two things broken at 1280 by 720, each control beside trial, and the hiding spot of the trial. The other twenty (the other sizes, the desktop setting, the headset's words, the second control's three) are kept in my sandbox and not sent, to keep the bundle small; the second control's picture of the lead's case is the first control's byte for byte (MEASURED: the same md5). I looked at the trial's 667 by 375, 375 by 667 and the two things broken at 1280 by 720: the line stands just over the tablet's top edge and over none of its words or tiles. Seen there and not touched, as on the build: at 375 by 667 the tablet is wider than the view and its words are cut at the left.

## Every picture of every run (MEASURED, the trial)

Each run is 175 body steps or nearly, a picture of each: the tablet comes up after step 10, is held, is let down at step 100, and comes up again at step 120; the view is turned from the spot at step 60 (looked at, the spot's own prompt says the same as the line and the line is then left out: R396 B).

| Run | Pictures with the tablet in the view | Least gap, hundredths (px, step) | Line's foot, highest to lowest | Line's highest top (px from the view's top) | Pictures with the tablet out of the view, line at 78 | Letters and box in every picture |
|---|---|---|---|---|---|---|
| lead 1280x720 quest keys | 139 | 1 (7.2 px, step 48) | 27.9 to 78 | 23.7 (170.9 px) | 4 | 16px, 221.3 by 30 px |
| lead 1366x768 quest keys | 139 | 0.99 (7.6 px, step 48) | 27.9 to 78 | 24 (184.3 px) | 4 | 16px, 221.3 by 30 px |
| lead 1920x1080 quest keys | 139 | 0.99 (10.7 px, step 48) | 27.9 to 78 | 25.1 (271.3 px) | 4 | 16px, 221.3 by 30 px |
| lead 960x540 quest keys | 139 | 0.99 (5.4 px, step 13) | 27.9 to 78 | 22.3 (120.7 px) | 4 | 16px, 221.3 by 30 px |
| lead 667x375 quest keys | 139 | 0.99 (3.7 px, step 48) | 27.9 to 78 | 19.9 (74.6 px) | 4 | 16px, 221.3 by 30 px |
| lead 375x667 quest keys | 139 | 0.99 (6.6 px, step 48) | 27.9 to 78 | 23.4 (156.1 px) | 4 | 16px, 221.3 by 30 px |
| lead 375x812 quest keys | 139 | 0.99 (8.1 px, step 48) | 27.9 to 78 | 24.2 (196.6 px) | 4 | 16px, 221.3 by 30 px |
| lead 1280x720 desktop keys | 139 | 1 (7.2 px, step 48) | 27.9 to 78 | 23.7 (170.9 px) | 4 | 16px, 221.3 by 30 px |
| lead 1280x720 quest headset | 139 | 1 (7.2 px, step 48) | 27.9 to 78 | 23.7 (170.9 px) | 4 | 16px, 221.3 by 30 px |
| lead 375x667 quest headset | 139 | 0.99 (6.6 px, step 48) | 27.9 to 78 | 23.4 (156.1 px) | 4 | 16px, 221.3 by 30 px |
| jobs 1280x720 quest keys | 139 | 1 (7.2 px, step 48) | 27.9 to 78 | 23.7 (170.9 px) | 4 | 16px, 221.3 by 30 px |
| jobs 375x667 quest keys | 139 | 0.99 (6.6 px, step 48) | 27.9 to 78 | 23.4 (156.1 px) | 4 | 16px, 221.3 by 30 px |

- "Preserve the warning and its lifetime": the line is shown in every picture the body has it and in no other (but where the prompt says the same); in the lead's run from step 11 to step 153, the body's `saidUntil` at step 154. The same line of the check holds in every run.
- "clear of the tablet face and job text": the tables above; the line's foot is never under the slab's top edge in any picture with the tablet in the view, coming up and going down too.
- "keep ordinary placement": with the tablet out of the view the foot is at 78 in every such picture. While the tablet is still low on its way up, the foot is at 78 until the slab's top edge reaches it.
- "hide openings": hide 1280x720 quest keys: at the open spot H23 (Middle stall), getting in and inside, the line stands in the middle of the upper black at 4.9 to 9.1, with the tablet up too (138 pictures, 113 with the tablet; the slab's top never higher than 28.9); the control: 4.9 to 9.1. The same place.
- "both word sets": the runs named `headset` are a flat page whose source carries the headset's words. They are not a headset.
- "VR ... unchanged": READ only (the call hands `null` while a headset presents). UNKNOWN in a headset: my pages cannot present, and the two eyes are the lead's.
- "settings unchanged": nothing of the settings is read or written by the change (READ). The desktop setting has a run of its own above.
- "two lines of jobs": on this build the list is one row; the runs named `jobs` have two things broken when the plan starts (Broken: A pipe bursts (Storage); A case stands open, alarm chirping (Antiquities)); by step 44 of the plan the third has broken too and the list holds three (Broken: A pipe bursts (Storage); A case stands open, alarm chirping (Antiquities); The motion sensor keeps tripping (Armour hall)). The list is cut off on the strip in both, as on the build: that is R429's. With R429 the list has up to three rows under the clock's; the strip and the slab keep their size there, so the edge this line stands over does not move. The two trials have not been run together.
- "narrow and normal sizes": seven sizes from 375 by 667 to 1920 by 1080, two of them upright.
- "Reject a fix that clips": the whole box of the line is inside the view in every picture; its highest top is in the table.
- "obscures a tile": the line never meets the row of tiles (it is over the slab's top edge, the tiles are under it).
- "shrinks the text into nothing": letters, line height, box and opacity are the same in every picture as with the tablet out of the view.

Said plainly, what the trial does not do:

- The line now stands over the scene above the tablet, about a quarter down the view. It covers that strip of the scene for as long as it lasts, where before it covered the tablet's words.
- At 667 by 375 the line's box is 30 px of 375: it reaches from 19.9 to 27.9 hundredths.
- Recorded, not counted: pictures in which the hand's words lie over the slab while it goes down: 0 in the twelve runs. In these runs the view is turned from the spot at step 60, so no hand's words are due when the tablet is let go at step 100. Whether the hand's words can lie over a slab going down when there are some is UNKNOWN from this check; the trial does not touch them.
- As the tablet goes down the line goes down with its top edge and is at its ordinary place from the picture the edge passes it (the lead's run: foot at 47.5, 60.9, 70.5, 77.5, then 78 from step 104; from the record's trace).

## The control, twice

The first control ran with the tool as first written (54ece3ee). It found the fault in all twelve runs outside a hiding spot. Seven of its 64 lines said NO, all the same line: "every step from 1 to 175 had a picture of its own". The steps without a picture:

| Run (first control) | Pictures | Steps of the plan with no picture | That line |
|---|---|---|---|
| lead 1280x720 quest keys | 173 | 1, 2 | NO |
| lead 1366x768 quest keys | 174 | 1 | NO |
| lead 1920x1080 quest keys | 175 | none | yes |
| lead 960x540 quest keys | 174 | 1 | NO |
| lead 667x375 quest keys | 174 | 1 | NO |
| lead 375x667 quest keys | 175 | none | yes |
| lead 375x812 quest keys | 174 | 1 | NO |
| lead 1280x720 desktop keys | 175 | none | yes |
| lead 1280x720 quest headset | 174 | 1 | NO |
| lead 375x667 quest headset | 175 | none | yes |
| jobs 1280x720 quest keys | 175 | none | yes |
| jobs 375x667 quest keys | 170 | 1, 2, 3, 4, 5 | NO |
| hide 1280x720 quest keys | 175 | none | yes |

They are the night's first one or two steps (READ: `Clock.feed` in `src/core/time.js` takes as many steps as the time gone by holds before a picture is drawn), and in one run with two faults the plan's first five (my tool's own doing: the page's time was still at six steps a picture when the plan began). None is near the use (step 4 is the earliest, in that one run), the tablet (after step 10) or step 44. The line asked more than the page gives, so I changed it, in a commit of its own (d860958d), and say so here: it now asks that the first picture is of a step before the use and that no step after it is without one, and names the steps with none. The first control's record is kept as it ran (`out/tabletline-before.json`). The older row is not deleted.

The trial ran with the changed tool:

| Run (trial) | Pictures | First picture, step | Steps with no picture |
|---|---|---|---|
| lead 1280x720 quest keys | 175 | 1 | none |
| lead 1366x768 quest keys | 174 | 2 | 1 |
| lead 1920x1080 quest keys | 175 | 1 | none |
| lead 960x540 quest keys | 175 | 1 | none |
| lead 667x375 quest keys | 174 | 2 | 1 |
| lead 375x667 quest keys | 174 | 2 | 1 |
| lead 375x812 quest keys | 174 | 2 | 1 |
| lead 1280x720 desktop keys | 175 | 1 | none |
| lead 1280x720 quest headset | 175 | 1 | none |
| lead 375x667 quest headset | 175 | 1 | none |
| jobs 1280x720 quest keys | 175 | 1 | none |
| jobs 375x667 quest keys | 175 | 1 | none |

The second control is three runs with the changed tool, to show the changed line and the changed start of a run with two faults on the build too (`out/tabletline-before-second.json`):

| Run (second control) | Pictures | First picture, step | Steps with no picture |
|---|---|---|---|
| lead 1280x720 quest keys | 175 | 1 | none |
| jobs 1280x720 quest keys | 175 | 1 | none |
| jobs 375x667 quest keys | 175 | 1 | none |

All of its lines say yes.

## All lines of the trial

| | Check | |
|---|---|---|
| 1 | lead 1280x720 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 2 | lead 1280x720 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 3 | lead 1280x720 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 4 | lead 1280x720 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 5 | lead 1280x720 quest keys: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 6 | lead 1280x720 quest keys: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 7 | lead 1280x720 quest keys: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 8 | lead 1280x720 quest keys: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 9 | lead 1280x720 quest keys: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 10 | lead 1280x720 quest keys: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 11 | lead 1280x720 quest keys: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 12 | lead 1366x768 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 13 | lead 1366x768 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 14 | lead 1366x768 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 15 | lead 1366x768 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 16 | lead 1366x768 quest keys: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 17 | lead 1366x768 quest keys: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 18 | lead 1366x768 quest keys: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 19 | lead 1366x768 quest keys: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 20 | lead 1366x768 quest keys: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 21 | lead 1366x768 quest keys: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 22 | lead 1366x768 quest keys: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 23 | lead 1920x1080 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 24 | lead 1920x1080 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 25 | lead 1920x1080 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 26 | lead 1920x1080 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 27 | lead 1920x1080 quest keys: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 28 | lead 1920x1080 quest keys: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 29 | lead 1920x1080 quest keys: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 30 | lead 1920x1080 quest keys: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 31 | lead 1920x1080 quest keys: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 32 | lead 1920x1080 quest keys: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 33 | lead 1920x1080 quest keys: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 34 | lead 960x540 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 35 | lead 960x540 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 36 | lead 960x540 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 37 | lead 960x540 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 38 | lead 960x540 quest keys: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 39 | lead 960x540 quest keys: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 40 | lead 960x540 quest keys: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 41 | lead 960x540 quest keys: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 42 | lead 960x540 quest keys: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 43 | lead 960x540 quest keys: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 44 | lead 960x540 quest keys: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 45 | lead 667x375 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 46 | lead 667x375 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 47 | lead 667x375 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 48 | lead 667x375 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 49 | lead 667x375 quest keys: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 50 | lead 667x375 quest keys: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 51 | lead 667x375 quest keys: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 52 | lead 667x375 quest keys: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 53 | lead 667x375 quest keys: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 54 | lead 667x375 quest keys: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 55 | lead 667x375 quest keys: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 56 | lead 375x667 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 57 | lead 375x667 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 58 | lead 375x667 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 59 | lead 375x667 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 60 | lead 375x667 quest keys: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 61 | lead 375x667 quest keys: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 62 | lead 375x667 quest keys: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 63 | lead 375x667 quest keys: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 64 | lead 375x667 quest keys: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 65 | lead 375x667 quest keys: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 66 | lead 375x667 quest keys: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 67 | lead 375x812 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 68 | lead 375x812 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 69 | lead 375x812 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 70 | lead 375x812 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 71 | lead 375x812 quest keys: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 72 | lead 375x812 quest keys: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 73 | lead 375x812 quest keys: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 74 | lead 375x812 quest keys: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 75 | lead 375x812 quest keys: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 76 | lead 375x812 quest keys: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 77 | lead 375x812 quest keys: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 78 | lead 1280x720 desktop keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 79 | lead 1280x720 desktop keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 80 | lead 1280x720 desktop keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 81 | lead 1280x720 desktop keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 82 | lead 1280x720 desktop keys: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 83 | lead 1280x720 desktop keys: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 84 | lead 1280x720 desktop keys: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 85 | lead 1280x720 desktop keys: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 86 | lead 1280x720 desktop keys: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 87 | lead 1280x720 desktop keys: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 88 | lead 1280x720 desktop keys: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 89 | lead 1280x720 quest headset: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 90 | lead 1280x720 quest headset: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 91 | lead 1280x720 quest headset: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 92 | lead 1280x720 quest headset: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 93 | lead 1280x720 quest headset: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 94 | lead 1280x720 quest headset: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 95 | lead 1280x720 quest headset: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 96 | lead 1280x720 quest headset: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 97 | lead 1280x720 quest headset: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 98 | lead 1280x720 quest headset: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 99 | lead 1280x720 quest headset: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 100 | lead 375x667 quest headset: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 101 | lead 375x667 quest headset: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 102 | lead 375x667 quest headset: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 103 | lead 375x667 quest headset: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 104 | lead 375x667 quest headset: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 105 | lead 375x667 quest headset: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 106 | lead 375x667 quest headset: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 107 | lead 375x667 quest headset: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 108 | lead 375x667 quest headset: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 109 | lead 375x667 quest headset: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 110 | lead 375x667 quest headset: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 111 | jobs 1280x720 quest keys: the tablet's job line names two faults or more | yes |
| 112 | jobs 1280x720 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 113 | jobs 1280x720 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 114 | jobs 1280x720 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 115 | jobs 1280x720 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 116 | jobs 1280x720 quest keys: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 117 | jobs 1280x720 quest keys: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 118 | jobs 1280x720 quest keys: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 119 | jobs 1280x720 quest keys: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 120 | jobs 1280x720 quest keys: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 121 | jobs 1280x720 quest keys: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 122 | jobs 1280x720 quest keys: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 123 | jobs 375x667 quest keys: the tablet's job line names two faults or more | yes |
| 124 | jobs 375x667 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 125 | jobs 375x667 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 126 | jobs 375x667 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 127 | jobs 375x667 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 128 | jobs 375x667 quest keys: at step 44 the timed line is clear of the tablet: its foot is over the slab's top edge, so over the row of tiles, the picture and the job line | yes |
| 129 | jobs 375x667 quest keys: in every picture with the tablet in the view (coming up, up, going down, coming up again: 139) the line's foot is not under the slab's top edge | yes |
| 130 | jobs 375x667 quest keys: there the line rides on the tablet: its foot is one hundredth over the slab's top edge, or at its ordinary place (78) where the slab is lower than that | yes |
| 131 | jobs 375x667 quest keys: with the tablet out of the view the line stands at its ordinary place (its foot at 78) | yes |
| 132 | jobs 375x667 quest keys: the whole line is inside the view in every picture (nothing of it is cut off) | yes |
| 133 | jobs 375x667 quest keys: the line is not made small: the size of its letters, its line height and its box are the same in every picture as in the first with the tablet out of the view | yes |
| 134 | jobs 375x667 quest keys: the hand's words are left as they were: not shown while the tablet is held up, at their ordinary place otherwise | yes |
| 135 | hide 1280x720 quest keys: getting into an open spot and inside it, the timed line stands in the middle of the upper black (7 hundredths down), with the tablet up too: the spot's own placement, unchanged | yes |
| 136 | hide 1280x720 quest keys: there the line does not lie on the tablet | yes |

## All lines of the first control

| | Check | |
|---|---|---|
| 1 | lead 1280x720 quest keys: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | NO |
| 2 | lead 1280x720 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 3 | lead 1280x720 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 4 | lead 1280x720 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 5 | lead 1280x720 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet, and stands at 73.8 to 78 hundredths down the view as the lead measured | yes |
| 6 | lead 1366x768 quest keys: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | NO |
| 7 | lead 1366x768 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 8 | lead 1366x768 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 9 | lead 1366x768 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 10 | lead 1366x768 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 11 | lead 1920x1080 quest keys: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | yes |
| 12 | lead 1920x1080 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 13 | lead 1920x1080 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 14 | lead 1920x1080 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 15 | lead 1920x1080 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 16 | lead 960x540 quest keys: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | NO |
| 17 | lead 960x540 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 18 | lead 960x540 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 19 | lead 960x540 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 20 | lead 960x540 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 21 | lead 667x375 quest keys: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | NO |
| 22 | lead 667x375 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 23 | lead 667x375 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 24 | lead 667x375 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 25 | lead 667x375 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 26 | lead 375x667 quest keys: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | yes |
| 27 | lead 375x667 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 28 | lead 375x667 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 29 | lead 375x667 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 30 | lead 375x667 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 31 | lead 375x812 quest keys: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | NO |
| 32 | lead 375x812 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 33 | lead 375x812 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 34 | lead 375x812 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 35 | lead 375x812 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 36 | lead 1280x720 desktop keys: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | yes |
| 37 | lead 1280x720 desktop keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 38 | lead 1280x720 desktop keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 39 | lead 1280x720 desktop keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 40 | lead 1280x720 desktop keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 41 | lead 1280x720 quest headset: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | NO |
| 42 | lead 1280x720 quest headset: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 43 | lead 1280x720 quest headset: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 44 | lead 1280x720 quest headset: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 45 | lead 1280x720 quest headset: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 46 | lead 375x667 quest headset: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | yes |
| 47 | lead 375x667 quest headset: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 48 | lead 375x667 quest headset: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 49 | lead 375x667 quest headset: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 50 | lead 375x667 quest headset: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 51 | jobs 1280x720 quest keys: the tablet's job line names two faults or more | yes |
| 52 | jobs 1280x720 quest keys: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | yes |
| 53 | jobs 1280x720 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 54 | jobs 1280x720 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 55 | jobs 1280x720 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 56 | jobs 1280x720 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 57 | jobs 375x667 quest keys: the tablet's job line names two faults or more | yes |
| 58 | jobs 375x667 quest keys: the spot H21 is shut on this night, the plan was played whole, every step from 1 to 175 had a picture of its own, and the page gave no error | NO |
| 59 | jobs 375x667 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 60 | jobs 375x667 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 61 | jobs 375x667 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 62 | jobs 375x667 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 63 | hide 1280x720 quest keys: getting into an open spot and inside it, the timed line stands in the middle of the upper black (7 hundredths down), with the tablet up too: the spot's own placement, before R416 | yes |
| 64 | hide 1280x720 quest keys: there the line does not lie on the tablet | yes |

## All lines of the second control

| | Check | |
|---|---|---|
| 1 | lead 1280x720 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 2 | lead 1280x720 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 3 | lead 1280x720 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 4 | lead 1280x720 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 5 | lead 1280x720 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet, and stands at 73.8 to 78 hundredths down the view as the lead measured | yes |
| 6 | jobs 1280x720 quest keys: the tablet's job line names two faults or more | yes |
| 7 | jobs 1280x720 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 8 | jobs 1280x720 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 9 | jobs 1280x720 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 10 | jobs 1280x720 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 11 | jobs 1280x720 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |
| 12 | jobs 375x667 quest keys: the tablet's job line names two faults or more | yes |
| 13 | jobs 375x667 quest keys: the spot H21 is shut on this night, the plan was played whole, the first picture is of a step before the use (step 4), every step from it to 175 had a picture of its own, and the page gave no error | yes |
| 14 | jobs 375x667 quest keys: the tablet is in the view at the very steps this check's own sum of its coming up and going down says, in every picture, and the view is as wide and as high as the page | yes |
| 15 | jobs 375x667 quest keys: the timed line is the body's line, shown in every picture the body has it and in no other, but where the hand's words shown say the same (R396 B): its words and how long it stays are as they were | yes |
| 16 | jobs 375x667 quest keys: at step 44 the tablet stands still, fully up (no tilt left), and its job line is on its strip | yes |
| 17 | jobs 375x667 quest keys: BEFORE R416 (the control): at step 44 the timed line lies over the strip of words of the tablet | yes |

## Decided, and why

- The line moves, the tablet does not: the lead asks to keep the warning and put it clear. Over the tablet's top edge is the nearest free place to where the eye is.
- It rides on the edge instead of jumping to a fixed place, so that there is one rule for the tablet coming up, held and going down, and no picture in which it lies on the slab.
- Nothing is made smaller and nothing is cut.
- Flat pages only, by the lead's word; the headset is R426's plan (attached: `night-r426-plan.md`, a plan, nothing built).

## Open

- UNKNOWN: any of this in a headset.
- The hand's words while the tablet goes down: UNKNOWN from this check (above), not touched.
- Not run together with R429.
- R399a stays open at 23 of 24, not rerun. R408 parked. R420 and d5bd4c10 held, as they were.
