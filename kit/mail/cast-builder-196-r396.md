# R396 / R397: the missing covering alone, on build (VR 196)

Written 2:26 AM Mountain Time, Dec 17, by the VR builder. Answer to the lead's mail 780.

## What is sent

- Bundle `xr-57-cover.bundle`: 4,040 B, SHA-256 `b0735a4fc5070f924c261a7134a6a29d58514317f2aebc482418ccd0a957b0d4`, `origin/build..wip/xr-57-cover`, base efbcc2db (build as fetched at 2:26 AM; it holds R419 and R427), tip 7090014a. Two commits, no merge:
  - 00bf65b9, the product: `src/xr/way.js` (+26 −4), `src/xr/hands.js` (+3 −2), `src/xr/index.js` (+1). Nothing else.
  - 7090014a, one check of mine: `tools/xrhands.mjs` (+6 −4).
- It is the earlier work (12b31ea and 0e663f4 of the held line, 967cac58 for the check) laid on build by itself. way.js is the held line's file plus R427's lines; hands.js and index.js are the held line's files byte for byte.
- NOT in it: `tools/xrshut.mjs` (it lives on the held lines xr-49 and xr-54 and is joined there), exit or stop, throws, the moving curtain (`pull(code)`), the tablet warning, any room or marker work. `team/xr` is unchanged and not sent.

## What the product change does

- way.js asks the night's own fields on the spot: `body.hides[i].coverGoneWhenShut` together with tonight's `hideOpen`. It holds no list of spots. `cover` is read only to say it in the page's state.
- At such a spot on such a night it claims no edge: nothing is drawn there, a closed grip takes nothing, there is no pull and no use from the grip. Walking by, the edge is not drawn either.
- hands.js then counts that spot as no thing a hand is near: no buzz and no light of the hand.
- index.js gives hands.js the one question: `hands.noThingAt((f) => f.kind === 'hide' && way.absent(f.o, !!f.open));`
- What is left there is the game's own: its line in the prompt, and on the trigger within reach its timed line once, and nobody gets in. Reach is not enlarged, no hem is shifted, no edge is made up.
- A spot that is shut and whose thing stands (H1 and the like) is taken and refused as before. Open spots and getting out are not touched.

## MEASURED: the lead's `tools/lib/cover-reach-check.mjs` (Node, scripted poses, no browser)

Seeds 1 to 8, spots H19, H21 and H1, each hand as the using hand, 196 rows a run. "Away" rows are H19 or H21 on a night that shut them: 72 for each hand.

| run | record | exit | away rows held | held with buzz | hand near | buzz | edge drawn | got in |
|---|---|---|---|---|---|---|---|---|
| branch, the room's record | `cover-reach-c57.json` | 0 | 0 of 144 | 0 | 0 | 0 | 0 | 0 |
| branch, `?rooms=0` | `cover-reach-c57-rooms0.json` | 0 | 0 of 144 | 0 | 0 | 0 | 0 | 0 |
| control: build's XR, `--before --xr=efbcc2db` | `cover-reach-c57-before.json` | 0 | 22 of 144 (11 a hand) | 22 | 110 | 110 | 144 | 0 |
| control: build's XR, `--before`, `?rooms=0` | `cover-reach-c57-rooms0-before.json` | 0 | 22 of 144 | 22 | 110 | 110 | 144 | 0 |
| build's XR without `--before` | none written | 1 | refused at its first guard, as it should | | | | | |

The control is the lead's number: 22 false holds with feedback, no entry.

On the branch, both hands together (each hand has exactly half), and the same counts with `?rooms=0`:

- Trigger, hand within reach of the spot (centre, 1 mm inside reach, crossing in): used 66 of 66, the timed line 66 of 66, it runs 150 body steps from the press; the line is the game's ("Curtained drawings alcove: curtain taken down." over the prompt "Curtained drawings alcove: curtain taken down").
- Trigger, hand out of reach (1 mm outside, crossing out, the H19 hem point 0.36 m off): used 0 of 56, no timed line.
- Crossings: 44 of 44 go by where the hand is now, 0 by where it was the step before (R419 holds here).
- Grip closed at the place the old edge had: 0 of 22 held, 0 used, 0 timed lines, 0 pulls.
- The prompt stays on all four samples of every away row.
- H1 shut (its door stands): grip held 12 of 12 with buzz and the timed line; the open hand at it is near it with one buzz, 12 of 12; nobody in.
- Open nights: 14 of 14 grips got in (H19 4, H21 6, H1 4), each held with one pulse on the pull; a trigger alone let nobody in, 14 of 14.

`?rooms=0` was given to the lead's tool without touching it: a two-line preload (`rooms0.mjs`) sets `location.search`, which is what way.js reads.

## MEASURED: R419, the lead's `tools/lib/action-reach-check.mjs` on the branch

| mode | exit | result |
|---|---|---|
| default | 0 | 0 of 108 crossings wrong |
| `--tracking` | 0 | 0 of 108 |
| `--between` | 0 | 0 of 216 rows against the press-time rule |
| `--tracking --between` | 0 | 0 of 378 rows |
| default, `?rooms=0` | 0 | 0 of 108 |
| `--tracking --between`, `?rooms=0` | 0 | 0 of 378 |

## MEASURED: nothing else changes (my comparison, Node, `cmp.mjs`)

Build's way.js against the branch's: all 23 spots, both hand settings, getting in, shut, getting out and walking by, the room's record and `?rooms=0`, and three nights (none told, all open, all shut). 1,104 rows, 7,728 frames.

- 1,072 rows the same to the last number: every shape's place, size, turn and colour, every answer and pulse.
- 32 rows differ, all at H19 or H21, none anywhere else. The places of the edges are the same in all of them.
- 24 of them are "the game says this spot is shut": before, held and used in 24 of 24; now held 0, used 0, pulses 0.
- 8 are walking by on an all-shut night: before the edge was drawn, now nothing is.
- In 16 of the 24 the test's own focus says shut while its night says open or tells nothing. The game cannot be in that state. There the walking-by edge is still drawn; nothing is taken.

## What the lead's R427 pair check does here

`tools/lib/way-cue-check.mjs` stops at its input guard (exit 1): it wants way.js to be the only file that differs, and here hands.js and index.js differ too. That is the tool's rule, not a fault of the product. Its question for H16 is answered by the comparison above: no row at H16 differs from build, so R427's cue is as pushed.

## MEASURED: short checks on 7090014a (tree f34e19b7)

- SMOKE PASS.
- DETERMINISM PASS, two samples; the five pictures unchanged: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- Gate: one line fails, "branch"; the rest pass.
- Built script: 1,344,264 B against build's 1,343,818 B, 446 B more; all of dist 446 B more. No emulator file in dist.

## The check of mine in the bundle

Build's `tools/xrhands.mjs` asks, at every shut spot, that the hand put there is taken as at it. With the repair that is no longer so at H19 and H21, and the line would fail. The second commit asks for no thing near at a spot the page names as away, and as before for the board's line, the trigger and nobody in. It is the change of 967cac58 alone. Leave it out and the product is the same; xrhands then fails on nights that shut H19 or H21.

## Not run, and not known

- IN PROGRESS, not a result yet: `xrhands --dist --head 1.7 --hides` on this tree in the emulated headset, the one heavy job, started 2:25 AM, expected about 26 minutes. Until it ends the repair is UNTESTED in the page on this exact tree. I send its lines when it ends.
- NOT RUN on this branch: xrfix, xrshut, the whole xrtest. The standing ruling asks for xrfix with a bundle; mail 780 asks for no quality round, so I ran none. Say when one is due.
- All of the above is scripted poses in Node. No picture was made and none changed hands. UNKNOWN: everything in a real headset.

## Reports

`vr-builder-r396-cover-reports.tar.gz` holds the four cover records, the six R419 records, my comparison's record and script, the reader of the records with its four outputs, the preload, and both diffs.

## The product diff, whole

```diff
diff --git a/src/xr/hands.js b/src/xr/hands.js
index 9ca4cfb6..eeea0b62 100644
--- a/src/xr/hands.js
+++ b/src/xr/hands.js
@@ -271,7 +271,7 @@ export function makeHands({ rig, game }) {
       s.hand = [_v.x, _v.y, _v.z];
     } else s.hand = null;
     const f = b.focus, d = focusFar(b);
-    s.near = f && d <= XR.hand.reach ? { kind: f.kind, i: f.i, far: d } : null;
+    s.near = f && d <= XR.hand.reach && !noThing(f) ? { kind: f.kind, i: f.i, far: d } : null;      // (R396) a thing that is away tonight is no thing a hand is near: no buzz, no light
     s.canTake = b.holding < 0 && nearThrowable();
     s.holding = b.holding;
     leftSkin.emissiveIntensity = s.near || s.canTake ? 0.35 : 0.03;      // the stand-in lights a little when it can take or use something (a glove does not: wear(), above)
@@ -326,6 +326,7 @@ export function makeHands({ rig, game }) {
   // and its foot point is put `torch.up` under and `torch.ahead` behind where the pointing ray starts. h: the right hand, or
   // null to leave the copy out. Where the page has the copy the two cylinders are left out; where it has none they are drawn.
   const _tq = new THREE.Quaternion(), _rq = new THREE.Quaternion(), _te = new THREE.Euler(0, 0, 0, 'YXZ'), _tp = new THREE.Vector3();
+  let noThing = () => false;      // (R396, index.js) is the thing the game has in front of the body away tonight (way.js: the coats, the curtain)
   let noShapes = false;      // the check's door (index.js, handsOut): the hands' shapes are left out of the picture, and the model with them
   function torch(h) {
     let real = false;
@@ -339,7 +340,7 @@ export function makeHands({ rig, game }) {
     head.visible = grip.visible = !real;
   }
   function reset() { torch(null); s.hand = s.near = s.heldAt = null; s.floor = null; s.rest.left = s.rest.right = 0; s.canTake = false; inReach = false; left.visible = right.visible = false; if (tablet.parent !== tabletHome) tabletHome.add(tablet); }
-  return { state: s, frame, rest, under, reset, load, tip, drawnAt, leaveOut: (on) => { noShapes = !!on; }, nearFocus, nearThrowable, focusFar, cameras: 9,          // the tablet's nine cameras (src/game/input.js: cam 0 to 8)
+  return { state: s, frame, rest, under, reset, load, tip, drawnAt, leaveOut: (on) => { noShapes = !!on; }, noThingAt: (fn) => { noThing = fn; }, nearFocus, nearThrowable, focusFar, cameras: 9,          // the tablet's nine cameras (src/game/input.js: cam 0 to 8)
     shapes: { left, right, holder },
     // how far the first finger and the three under it are closed, of each hand as it is drawn (0 open to 1 a fist), for the check
     curls: () => { const of = (h) => [h.state.index, h.state.rest]; return { left: of(gloves ? gloves.left : leftHand), right: of(gloves ? gloves.right : rightHand) }; } };
diff --git a/src/xr/index.js b/src/xr/index.js
index d8d26045..ed5798ad 100644
--- a/src/xr/index.js
+++ b/src/xr/index.js
@@ -55,6 +55,7 @@ export function installXR(o) {
   } });
   const fix = makeFix({ scene, game: G });                                           // the faults a hand does itself: the piece it moves, drawn in the headset only
   const way = makeWay({ scene, game: G, lookOut: (h) => hide.lookOut(h) });           // hiding by hand: the edge a hand takes at a spot, outside and inside
+  hands.noThingAt((f) => f.kind === 'hide' && way.absent(f.o, !!f.open));              // (R396) the coats or the curtain away on a shut night: the hand is near no thing there
   const tune = makeTune({ scene, tuning: () => G.tuning });                          // the game's tuning panel on a board (A and B held together)
   // The player's own settings, on a board at the title (settings.js; the lead's mail 249): how the view turns, the darkened edge,
   // the buzz, which hand holds the flashlight, seated or standing. Two of them need something done here when they change:
diff --git a/src/xr/way.js b/src/xr/way.js
index a1674d31..498bacad 100644
--- a/src/xr/way.js
+++ b/src/xr/way.js
@@ -40,6 +40,21 @@ import ROOMS from '../../data/rooms.json';
 // three shapes at most, each two draw calls in a two-eye picture.
 // It decides nothing: whether the spot is open, whether the player was seen getting in, how long it takes, is the rules'.
 // Numbers: `way` in numbers.js. Keyboard and mouse know nothing of this file.
+//
+// (R396, the lead's mail 516 of Dec 16) A THING THAT IS NOT THERE HAS NO EDGE. At two spots the night takes the thing itself
+// away on a night the spot is shut: the coats of the cloakroom rail (the map: "rail empty") and the curtain of the drawings
+// alcove ("curtain taken down"); the night draws them only on the nights the spot is open (src/game/things.js, dressOf, R161).
+// There is then nothing for a hand to take, so at such a spot on such a night this file draws nothing, takes no grip and makes
+// no `use` of its own, whether the spot is only near, is the thing in front of the body, or the hand carries a thing: step()
+// answers null (no say), and what is left is what the game does by itself: its own line in the prompt ("Cloakroom rail: rail
+// empty"), its own line on a `use` by the trigger with the hand at the spot, as on the keys, and no way in. A spot that is shut
+// but whose thing still stands (a locked wardrobe, a nailed crate) is not touched by this: the hand takes its edge, it does not
+// move, and the game says its own line, as before.
+// Which spots they are is the night's to say, and it says it once, on the body's hides (src/game/body.js, R396 A; the lead's
+// mails 676 and 705 of Dec 16): `cover` ('coats', 'curtain' or null) and `coverGoneWhenShut` (true where the covering is the
+// night's own and is taken away on a night the spot is shut). This file reads those two and holds no list of its own (it
+// repeated the names of the two pieces until that field was on build). Whether a spot is open tonight is read from the
+// night's own table, `hideOpen` (the session's night, read only), as the body reads it for the thing in front (body.js).

 const AMBER = 0xe6a23c, GREY = 0x8a8f96, GREEN = 0x58c070, CLOTH = 0x5d6470;

@@ -76,6 +91,10 @@ export function makeWay({ scene, game, lookOut }) {
   const side = () => (XR.hands.light === 'left' ? -1 : 1);      // +1: the hand that uses is the left one, and the edge stands to its side
   const far3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
   const kindOf = (h) => (h.kind === 'shut' || h.kind === 'soft' ? h.kind : 'take');
+  // (R396) is the thing a hand takes at spot h away tonight? `open`: what the game says of the spot in front of the body;
+  // given none, the night's own table (null while there is no night: nothing is drawn then)
+  const openNow = (h) => { const o = game.session?.night?.hideOpen; return o ? o[h.i] === 1 : null; };
+  const absent = (h, open = openNow(h)) => open === false && h.coverGoneWhenShut === true;

   // What a hand takes at spot h, getting in ('in') or out ('out'): rest [x, y, z] where the edge is at rest, way [x, y, z]
   // the unit way it is moved (null: it is only taken), need: how far, m; out2, left2: on the map, the way from the spot to
@@ -126,7 +145,7 @@ export function makeWay({ scene, game, lookOut }) {
     return cur;
   };
   const claims = (b) => (!W.on ? null
-    : b.phase === 'free' && b.focus?.kind === 'hide' ? take(b.focus.o, 'in', !!b.focus.open)
+    : b.phase === 'free' && b.focus?.kind === 'hide' ? (absent(b.focus.o, !!b.focus.open) ? null : take(b.focus.o, 'in', !!b.focus.open))
       : b.phase === 'hidden' && gb.hides[b.hidden] ? take(gb.hides[b.hidden], 'out', true) : null);

   // Once a body step, asked by the source (input.js) in place of the trigger: has the hand just done what the spot asks?
@@ -167,7 +186,7 @@ export function makeWay({ scene, game, lookOut }) {
     let c = cur;
     if (!c && b.phase === 'free' && head) {
       let best = null, bd = W.seen;
-      for (const h of gb.hides) { const e = edgeOf(h, 'in'), d = Math.hypot(e.mid[0] - head[0], e.mid[2] - head[1]); if (d <= bd) { bd = d; best = { i: h.i, code: h.code, mode: 'in', d: 0, held: false, spent: false, open: true, ...e }; } }
+      for (const h of gb.hides) { if (absent(h)) continue; const e = edgeOf(h, 'in'), d = Math.hypot(e.mid[0] - head[0], e.mid[2] - head[1]); if (d <= bd) { bd = d; best = { i: h.i, code: h.code, mode: 'in', d: 0, held: false, spent: false, open: true, ...e }; } }
       c = best;
     }
     if (!c || (b.phase !== 'free' && b.phase !== 'hidden')) return;
@@ -213,8 +232,11 @@ export function makeWay({ scene, game, lookOut }) {
   // grips: the spots whose place for the hand is the room's (R354): code -> [x, up, z]; refused: lines left out, and why
   const grips = () => ({ given: Object.fromEntries(gb.hides.filter((h) => gripOf(h)).map((h) => [h.code, [...gripOf(h)]])),
     refused: [...REFUSED, ...gb.hides.filter((h) => GRIPS.has(h.code) && !gripOf(h)).map((h) => ({ room: GRIPS.get(h.code).room, code: h.code, why: `further than ${W.far} m from the line between the spot and its way in` }))] });
-  const state = () => ({ on: W.on, shown: group.visible, cur: tell(cur), drawn: tell(shown), near, pulses, last, grips: grips(),
+  // absent: the spots whose thing is away tonight (R396): nothing of this file is drawn or taken there; covers: what the night's
+  // field says of each spot that has a covering of the night's own, as this page's body has it (code -> { cover, goneWhenShut })
+  const state = () => ({ on: W.on, shown: group.visible, cur: tell(cur), drawn: tell(shown), near, pulses, last, grips: grips(), absent: gb.hides.filter((h) => absent(h)).map((h) => h.code),
+    covers: Object.fromEntries(gb.hides.filter((h) => h.cover != null).map((h) => [h.code, { cover: h.cover, goneWhenShut: h.coverGoneWhenShut === true }])),
     panel: panel.visible ? { at: panel.position.toArray(), turn: (panel.rotation.y * 180) / Math.PI, wide: panel.scale.x } : null,
     bar: bar.visible ? bar.position.toArray() : null, inner: inner.visible ? inner.position.toArray() : null });
-  return { claims, step, holds, frame, hide, atEdge, edgeOf, grips, state, group };
+  return { claims, step, holds, frame, hide, atEdge, edgeOf, grips, absent, state, group };
 }
```

## The check's diff, whole

```diff
diff --git a/tools/xrhands.mjs b/tools/xrhands.mjs
index 8906d001..6adba024 100644
--- a/tools/xrhands.mjs
+++ b/tools/xrhands.mjs
@@ -250,14 +250,16 @@ try {
       const s = await standFor(placesFor('hide', h.code, h.x, h.z, h.node), h.x, h.z, (q) => q.game.focus?.kind === 'hide' && q.game.focus.i === h.i);
       if (!s) { if ((await state()).phase !== 'night') break; (isOpen ? done.hide : done.shut).push({ code: h.code, name: h.name, night: nightNo, ok: false, why: 'no place found from which the game takes it as the thing in front' }); continue; }
       const [tx, tz] = onLine(s.game.x, s.game.z, h.x, h.z, h.spot[0], h.spot[1]);
-      const hand = await handFor(s, tx, tz, XR.hand.reach, (q) => q.hands.near?.kind === 'hide' && q.hands.near.i === h.i);
-      if (!hand) { (isOpen ? done.hide : done.shut).push({ code: h.code, name: h.name, night: nightNo, ok: false, why: 'the hand was not taken as at it' }); continue; }
+      // (R396) a spot whose thing the night took away tonight (the page names them: way.absent): the hand at its place is near no thing
+      const away = !isOpen && (s.way?.absent ?? []).includes(h.code);
+      const hand = await handFor(s, tx, tz, XR.hand.reach, away ? (q) => !q.hands.near : (q) => q.hands.near?.kind === 'hide' && q.hands.near.i === h.i);
+      if (!hand) { (isOpen ? done.hide : done.shut).push({ code: h.code, name: h.name, night: nightNo, ok: false, ...(away ? { away } : {}), why: away ? 'its thing is away tonight and the hand was all the same taken as near a thing' : 'the hand was not taken as at it' }); continue; }
       const said = board(hand.st), from = await heardSoFar();
       if (!isOpen) {
         // shut for the night: the board says so, and the trigger takes nobody in
         const [q, inNow, toldSince] = await xr(async ([per, back, from, edge]) => { const X = window.__gameXR; await window.__t.press('left', 'trigger'); if (edge) await window.__fx.hide(); X.hold(true, per); const q = await X.after(per); X.hold(true, back); return [q, window.__game.night().player.hidden, window.__heard.slice(from)]; }, [30, PER, from, !!N_XR.way?.on]);
         const good = q.game.phase === 'free' && inNow === null && said.startsWith(`${h.name}:`) && !said.includes('hide in here') && !toldSince.some((e) => e.what === 'in hiding');
-        done.shut.push({ code: h.code, name: h.name, night: nightNo, ok: good, board: said, phase: q.game.phase, out: hand.out });
+        done.shut.push({ code: h.code, name: h.name, night: nightNo, ok: good, board: said, phase: q.game.phase, out: hand.out, ...(away ? { away, near: hand.st.hands.near ?? null, handFar: hand.far } : {}) });
         rec.tried.push(h.code); tell(`night ${nightNo}: ${h.code} shut, tried: ${good ? 'as it should be' : 'NOT as it should be'}`);
         continue;
       }
@@ -525,7 +527,7 @@ if (!HIDES_ONLY) { const k = done.knock;
       + `${notGood.length ? `; NOT: ${notGood.map((q) => `${q.code} (the rig at ${r(q.eye.rig, 3)} m, the lowest points ${r(q.eye.low.left ?? NaN, 3)} and ${r(q.eye.low.right ?? NaN, 3)} m, the light ${r(q.eye.light ?? NaN, 3)} m, light under the floor in ${q.eye.lightUnder} pictures, beam in ${q.eye.beamUnder} steps, out again ${mm(moved(q))} mm off)`).join('; ')}` : ''}${why}`,
     `the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is`); }
 { const L = done.shut, want = done.nights.filter((n) => n.hides).reduce((t, n) => t + n.hides.shut.length, 0);
-  say(L.length === want && L.every((q) => q.ok) && (want > 0 || !!ONLY), 'a hiding spot shut for the night says so on the board and takes nobody in', `${L.filter((q) => q.ok).length} of ${want} tries over ${done.nights.filter((n) => n.hides).length} nights (${[...new Set(L.filter((q) => q.ok).map((q) => q.code))].length} different spots)${L.filter((q) => q.ok).length ? `; the board said, for one: "${L.find((q) => q.ok).board}"` : ''}${bad(L).length ? `; not: ${bad(L, (q) => `${q.code} in night ${q.night}${q.board ? ` (the board said "${q.board}", the body was: ${q.phase})` : ''}`).join(', ')}` : ''}${why}`,
+  say(L.length === want && L.every((q) => q.ok) && (want > 0 || !!ONLY), 'a hiding spot shut for the night says so on the board and takes nobody in', `${L.filter((q) => q.ok).length} of ${want} tries over ${done.nights.filter((n) => n.hides).length} nights (${[...new Set(L.filter((q) => q.ok).map((q) => q.code))].length} different spots)${L.filter((q) => q.ok).length ? `; the board said, for one: "${L.find((q) => q.ok).board}"` : ''}${L.some((q) => q.away) ? `; at ${L.filter((q) => q.away).length} of the tries the thing itself was away that night (R396: ${L.filter((q) => q.away).map((q) => `${q.code} in night ${q.night}`).join(', ')}): the hand, put at the place as at any other spot, was near no thing in ${L.filter((q) => q.away && q.ok && q.near === null).length} of them, and the board said, for one: "${L.find((q) => q.away && q.board)?.board ?? ''}"` : ''}${bad(L).length ? `; not: ${bad(L, (q) => `${q.code} in night ${q.night}${q.board ? ` (the board said "${q.board}", the body was: ${q.phase})` : ''}`).join(', ')}` : ''}${why}`,
     'the left trigger with the hand at it: the body stays free and the game tells no hiding'); }
 { const short = done.nights.filter((n) => n.began && !n.last), L = done.nights;
   say(L.length === NIGHTS && L.every((n) => n.began) && short.every((n) => n.dawn && n.title), 'each night starts on the trigger at the title, and a night that runs out comes back to the title', `${L.filter((n) => n.began).length} of ${NIGHTS} nights started; ${short.filter((n) => n.dawn && n.title).length} of ${NIGHTS - 1} short nights ran out to 6 AM and came back to the title${short.length ? ` (${short.map((n) => `night ${n.night}, ${n.seconds} s: "${n.line}"`).join('; ')})` : ''}${why}`,
```
