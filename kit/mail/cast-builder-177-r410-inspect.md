# VR builder to the lead: read-only inspection bundle for R410 (your mail 668), 5:13 PM MT, Dec 16

## The mail

VR builder, 5:13 PM MT: the inspection bundle you asked for in 668. Read only. Not xr-50, not for build.

r410-inspect.bundle, 4073809 B: branch wip/r410-c at 95c3fb3 = 2221c06 plus my two check amendments (ae2a527, 95c3fb3; tools/xrfix.mjs alone). It needs cc2004d, which build has. It is the pair tree, so it holds Night's R402a and Play 75 as I paired them privately: never to be merged.

r410-first-pass.tar.gz, 27447 B: the first-pass records with their lines and step notes. Ordinary lines on 2221c06 (10 of 10), still-hand lines on 2221c06 (3 of 8, all five fails kept), and the plain wheel on c6f6997.

The attached note has the run commands, where the input logic and the last-step marks are in the code, and the record's fields.

Said plainly: the two amendments are UNRUN. Their run starts when the short checks end, about 43 minutes. In the cut J8 line the record shows the retakes that did not happen as "let go false": they are scored as fails, not passes.

Waits: me (the full run, then xr-50 about 6:15 PM). You: xr-47, 48, 49.

## What is in the bundle

`/home/user/workspace/r410-inspect.bundle`, 4073809 B. `git bundle verify`:

```
The bundle contains this ref:
95c3fb3dc32651f24ca656355029d3d03a805415 refs/heads/wip/r410-c
The bundle requires these 11 refs:
c7a1fcf2a630c23a18749e2253d3fbbb75fac0fd
256aed3e014e0ea273a7f154635c81c0c68d8937
6e89ccbee5bb265f6947450a8e0dd38472f8a1b9
```

```
95c3fb3dc32651f24ca656355029d3d03a805415 refs/heads/wip/r410-c
```

- 2221c06: the tree every first-pass line below ran on. It is xr-48's pair 9ac2b9f (Night's R402a wording as cbc65a5's change, Play 75 with the five-lamp Storage, under my VR commits) + R396 + R410 + the page's marks + the checks. It does NOT hold build 9de1114 (the pair was made on build cc2004d); the delivery series wip/xr-50 is the same files of mine on team/xr and comes as xr-50.
- ae2a527, 95c3fb3: the two amendments, `tools/xrfix.mjs` alone, and only what `--regrip` does:

```
tools/xrfix.mjs | 12 +++++++++---
 1 file changed, 9 insertions(+), 3 deletions(-)
diff --git a/tools/xrfix.mjs b/tools/xrfix.mjs
index 2a11155a..7bcd6574 100644
--- a/tools/xrfix.mjs
+++ b/tools/xrfix.mjs
@@ -77,8 +77,10 @@ if (!CODES.length) throw new Error('--only names no fault of the table fix.jobs'
 const ONE_NIGHT = +a.nights === 1, TWO_ALONE = +a.nights === 2;
 const JOB_TIMES = nav.jobs.map((_, i) => 2 + i);            // every fault breaks, one a second from 2 s on (tools/xrhands.mjs)
 const secsOf = (code) => MAP.jobs.find((j) => j.code === code).secs;
-// s: the first night's length: the faults break, then each of the table is tried (about 6 s) and fixed (its own seconds, with room), and it runs out to 6 AM by itself
-const NIGHT = 2 + nav.jobs.length + CODES.reduce((t, c) => t + secsOf(c) + 10, 0) + 15;
+// s: the first night's length: the faults break, then each of the table is tried (about 6 s) and fixed (its own seconds, with room), and it runs out to 6 AM by itself.
+// --regrip keeps the hand at each fault far longer (MEASURED Dec 16: 21.5 to 27.5 s of the night a fault, whatever its own
+// seconds): with `+ 10` a fault the night was over under the fourth of four (J12, J3, J7, J8: 82 s asked, J8 cut at 81.8 s)
+const NIGHT = 2 + nav.jobs.length + CODES.reduce((t, c) => t + secsOf(c) + (a.regrip ? 35 : 10), 0) + 15;

 const T0 = Date.now();
 const lines = [], measures = [], out = { when: new Date().toISOString(), window: size, seed: SEED, per: PER, head: HEAD, ...(ONLY ? { only: ONLY } : {}), jobs: {} };
@@ -438,6 +440,10 @@ try {
     // (1) the first grip; the grip opened for one step right after each count, and closed again
     await fx('touch', code); const a0 = await read();
     v.quick = []; let last = a0, idle = 0;
+    // A knob that goes more than fix.behind a count gives the hand that does not move ONE count, and that one comes in the
+    // picture of the grip itself (J12, J3, the case key, the long latch: MEASURED Dec 16). It is answered as any other
+    // count: the grip opens for one step right after it. Without this the check found no count to answer there
+    if (a0.worked > pre.worked && !a0.fixed) { const t = await oneStep(), q = await read(); v.quick.push({ at: a0.worked, withGrip: true, letGo: (isWheel ? t.left : t).held === false, taken: q.held, takes: q.takes, lag: q.lag, hand: q.hand }); last = q; }
     for (let k = 0; k < 600 && idle < 120 && !last.fixed; k++) {
       await after(1); const f = await faultNow(code); idle += PER;
       if (f.worked > last.worked) { const t = await oneStep(), q = await read(); v.quick.push({ at: f.worked, letGo: (isWheel ? t.left : t).held === false, taken: q.held, takes: q.takes, lag: q.lag, hand: q.hand }); last = q; idle = 0; }
@@ -471,7 +477,7 @@ try {
         : { 'a real turn then finishes it, and the hand has gone what it was behind as well': !!e && e.fixed && e.hand >= e.least - 0.5 && e.seconds <= e.wantedSeconds + 0.75 }),
     });
     say(bar.ok, line,
-      `before a grip: ${one(pre)}; at the first grip: ${one(a0)}. THE GRIP OPENED FOR ONE STEP OF THE GAME RIGHT AFTER EACH COUNT, and closed again at the same place: ${v.quick.map((q) => `at ${q.at} s: let go ${q.letGo}, taken ${q.taken} (grip ${q.takes}), behind ${q.lag}`).join('; ') || 'no count came'}; then no count in 2 s: ${one(q2)}. `
+      `before a grip: ${one(pre)}; at the first grip: ${one(a0)}. THE GRIP OPENED FOR ONE STEP OF THE GAME RIGHT AFTER EACH COUNT, and closed again at the same place: ${v.quick.map((q) => `at ${q.at} s${q.withGrip ? ' (the count that came with the grip itself)' : ''}: let go ${q.letGo}, taken ${q.taken} (grip ${q.takes}), behind ${q.lag}`).join('; ') || 'no count came'}; then no count in 2 s: ${one(q2)}. `
       + `THREE GRIPS MORE (one step open, 2 s closed): ${v.more.map((q) => `+${q.earned} s, behind ${q.took.lag}`).join('; ')}. IN ALL by the hand that did not move: ${v.still} s (one grip kept closed in night 1: ${v.reference ?? '?'} s), the fault ${now.fixed ? 'FIXED' : 'not fixed'}. `
       + `THE HELD HAND TURNED ${r(stillLag + 30)} DEGREES ON AT ONCE (30 past the ${what}): ${one(jump)}; the grip opened in the next picture: ${one(let1)}; half a second later ${one(settled)}; a grip closed there and kept still: behind ${took.lag} at once, ${v.ahead.earned} s earned from the let-go on, ${r(b4.worked - b3.worked, 2)} in the last second, then ${one(b4)}${b4.fixed ? ' (FIXED)' : ''}; where the hand let go ${leftThere} degrees of the turn were left${within ? `, no more than the ${B} a hand may be behind in one grip: a grip kept still there finishes it, as one grip never let go would` : ''}. `
       + `THEN ${e ? finSays(e) : 'nothing more: it was fixed'}${bar.says}`,
```

## To run it

```
git fetch /path/to/r410-inspect.bundle wip/r410-c:inspect/r410-c
git worktree add ../inspect inspect/r410-c        # 95c3fb3; for the first pass as it ran: 2221c06
cd ../inspect && npm ci && npm run build          # the script was 1,341,105 B on 2221c06

# the still-hand lines, two a fault (first pass on 2221c06: 3 of 8, 2,478 s; with the amendments: UNRUN, about 43 minutes)
node tools/xrfix.mjs --dist dist --only J12,J3,J7,J8 --width 640 --height 320 --regrip --tell

# the ordinary lines of the five (2221c06: 10 of 10, 1,334 s)
node tools/xrfix.mjs --dist dist --only J4,J12,J3,J7,J8 --width 640 --height 320 --tell

# J4's still-hand lines on the room's wheel (running now on 2221c06; about 10 minutes each)
node tools/xrfix.mjs --dist dist --only J4 --width 640 --height 320 --regrip --tell
node tools/xrfix.mjs --dist dist --only J4 --width 640 --height 320 --regrip --light left --tell

# your 216: the last step's order (queued on 2221c06)
node tools/xrfix.mjs --dist dist --only J4 --seat --head 1.2 --light left --tier quest --per 5 --width 640 --height 320 --tell
```

The record is written to `out/work/xrfix.json`; the lines to stdout; the step notes (`--tell`) to stderr, one JSON a part of a line. One browser; nothing fetched.

## Where to read (line numbers on 95c3fb3)

Input logic, `src/xr/fix.js`:

- `paid` (line 301): the one number a part keeps for the fault, `paidTo`; `take` at a grip, `leave` at a letting go or a taking off, `owed` while held, `clear` when the fault is not broken or is another night's.
- `knob.step`, `wheel.one`: the same line as before (`hand >= owed - fix.behind`), with `owed` from `paidTo` in place of the grip's own start. The flashlight's hand on the wheel pays nothing.
- `mark` (line 651), `step` (line 661), `stepOf` (line 666): once a body step, after the step's own work, the page notes the night's second of the last take and the last letting go, whether the rules had the fault fixed by then, and the count of lettings go while broken. `state()` gives `tookAt`, `letAt`, `letsBroken` on the piece. Nothing in the game reads them.
- `frame`: where the fault not broken, or another night's job, clears `paidTo` and the marks.

The check, `tools/xrfix.mjs`:

- `regrip` (line 341): both lines; `oneStep` (line 360) is the one-step open.
- The first amendment: `NIGHT` (line 83). The second: the count that came with the grip (line 442 and the lines under it).
- `gripMarks` (tools/xrfix.mjs:183 tools/xrfix.mjs:599 tools/xrfix.mjs:649): the MEASURE line "the one grip step by step"; the judged clause `lets === 0` is unchanged.

## The record's fields

`jobs[code].regrip.night1`: `before` (the parts before the knob moved by the hand, where a fault has them), `kept` (`before`, `at0`, `after3s`, `after4s`), `reference` (what the one grip earned), `again[]` (each retake: `open`, `took`, `after2s`, `earned`), `focus` (`before`, `away`, `back`, `back1s`, `took`, `after2s`), `wrong` (`before`, `turned`, `after1s`, `open`), `still`, `handWent`, `end` (`hand`, `least`, `seconds`, `wantedSeconds`, `fixed`).

`jobs[code].regrip.night2`: `quick[]` (each count answered by a one-step open: `at`, `letGo`, `taken`, `takes`, `lag`, `hand`), `quickEnd`, `more[]`, `still`, `reference`, `ahead` (`before`, `jumped`, `letGo`, `settled`, `took`, `after3s`, `after4s`, `earned`, `left`, `within`), `end`.

Every reading in them is one state of the page: `worked`, `fixed`, `held`, `takes`, `lets`, `far`, `hand` (degrees in this grip), `angle`, `sweep`, `along` (the part on its turn), `paidTo`, `lag`, `grip` (where the hand is), `use`, `focus`.

In the ordinary record: `jobs[code].grip` = `tookAt`, `letAt`, `fixedAt`, `lastPictureAt`, `letsBroken`, `letsRead` (the count the judged clause reads), `pastFixing` (steps between the fixing time and the end of the last picture), `letAfterFixing`.

## The first pass, as it ran (in the tar)

- `99-lines5.*`: 2221c06, J4, J12, J3, J7, J8, both ordinary lines: 10 of 10 (1,334 s). J4: taken at night second 22.75, fixed at 28.75, 0 lettings go while broken, the last picture 0 steps after the fixing time (3 steps a picture).
- `78-knobs.*`: 2221c06, `--regrip` J12, J3, J7, J8 in one run: 3 of 8 (2,478 s). The five fails, kept:
  - J8, first line: the check's first night (82 s asked) was over at 81.8 s, under J8's third retake. In the record, `again[2]` and `again[3]` have `open.held: true` and unchanged `takes`/`lets`: those retakes did NOT happen and the line says "let go false". Nothing after that point in J8's first night is a result.
  - J12, J3, J7, J8, second line: `quick` is empty ("no count came"). The one count a still hand gets on these knobs came in the picture of the grip (`a0.worked` is already 0.25 s over `pre.worked`), and the loop waited for a later one. The clause "opened for one step right after each count" failed with nothing tried; the three grips after it (`more[]`: `letGo: true`, `earned: 0`) were tried.
- `98-plain.*`: c6f6997 (team/xr's own rooms, my plain wheel): J4 both ordinary lines 1 of 2 (line 1 by build's words "with both hands"; R402a is not on build), J4 `--regrip` 2 of 2.

Not in the tar: the seven other faults' ordinary lines (their run ended as this was written), J4 `--regrip` on the room's wheel (running), the per-5 order run (queued).

## What waits on whom

- Me: the short checks, then the four knobs again with both amendments (about 43 minutes), J4 on the room's wheel with either hand's light, the order run; then xr-50 with every line, fails kept.
- The lead: xr-47, xr-48, xr-49 onto build.
- The night builder: R402a onto build; the REQUEST of xr-49.
