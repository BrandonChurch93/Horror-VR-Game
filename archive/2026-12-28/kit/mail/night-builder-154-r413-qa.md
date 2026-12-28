# Night 154: R413, QA only: the broken neighbour really asked for, and the eleven steps written down (lead mail 812)

Night builder, written 8:29 AM MT, Thursday December 17, 2026. Labels: MEASURED (run here, on the commit named), READ, WORKED OUT, STATED, UNKNOWN.

## What is sent

`night-r413-qa.bundle` (46534 bytes, sha256 7d1c80a749dcbba5...; `/home/user/workspace/night-r413-qa.bundle is okay`): `origin/build..team/night-r413-qa`, tip **f6f4becc**, on build **47efa438**.

```
f6f4becc7ca9964548dbc4629a164b2fa9266604 refs/heads/team/night-r413-qa
```

New since d5bd4c10 (newest first; the first three are mine, the lines under them are the build's own commits that the merge brought; the bundle also carries Night 150's commits up to d5bd4c10, unchanged):

```
f6f4becc Record: the hand anchor with the broken neighbour asked for, in Node and on the page, on the merge with build 47efa438 (PASS 30 of 30)
c6b3f22b Merge origin/build (47efa438) into team/night-r413-qa
89c758b5 R413 QA only (lead 812): the broken thing is really asked for, with a control; each step that changed which of two things was taken is written down
47efa438 Check the three repair handoffs and separate curtain travel from stick movement
ac43bfc2 Separate curtain travel, glove contact and handle visibility in VR checks
8a5dd916 Measure curtain travel from the squeeze and isolate the gallery marker overlap
bf5a0b63 Verify recovery after interrupted startup and document hand checks
f40c5aac Replace stale Loading with one reload instruction when startup loses graphics (R415)
ee9ebbf6 Merge build 89ff4143015c3d4dc4e5e0685278150b96acec00 into r415-note
9713a850 R415 follow-up: a real loss while loading clears the stale word and makes the page's line the instruction
```

- **89c758b5**: `tools/handanchor.mjs` only, a child of d5bd4c10. No file of the game is changed (asserted when this file was made: nothing but that tool differs between d5bd4c10 and 89c758b5).
- Then the merge with build 47efa438 (c6b3f22b) and the record made on it (f6f4becc).
- Not in it: `want` (Night 153, another child of d5bd4c10), R405 B, R417 and the rest.

## The build it stands on

- The tip is merged with build 47efa438 and no newer one. The build is now 1e330c4c (fetched; it brings R405 B). It is NOT merged in, by the lead's mail of 8:28 AM MT ("no merge into an isolated trial", "no rerun for a records merge"). The bundle is cut as `origin/build..team/night-r413-qa` against 1e330c4c.
- So every check below is MEASURED on c6b3f22b, and the five film hashes are those of build 47efa438, the build the tip is merged with.

## What was wrong (the lead's finding, READ and agreed)

In d5bd4c10 the line "a thing that broke on the floor is never named again" held `brokenNamed !== true` against a field that nothing wrote, and the loop before it left a broken pair at once. It could not fail. The pair assertion was unproven, as the lead said. The flight test (a thrown thing, its landing, the grab) was real and is kept as it was.

## What it does now

For each of the 5 pairs in which the carried thing broke on the floor:

1. The carry is led again from a new night, the same way, until the thing lies broken.
2. The body is stood at every place of a 0.3 m net round it from which the thing would be in reach were it whole (as near as its reach, with a clear line or nearer than 0.4 m), each time in a new night led the same way.
3. There `takeable()` is read, then a grab is given with the feet still. That is a row.
4. Held: rows at every pair (none is a FAIL); the broken thing never named, never taken; what is named is what is taken. Another thing that is whole may be named and taken: the neighbour, beside it.

The control: the same is asked of a body made wrong on purpose, the body's file with the words that leave a broken thing out of the choice taken away (written to `out/work`, never to `src`). There the broken thing must be named and taken at places of every pair, or the check FAILS.

## Checks (MEASURED)

- `node tools/handanchor.mjs --page`, on c6b3f22b: `HAND ANCHOR PASS: 30 of 30 checks, 9 things, 13 pieces, 165.8 s. Record: out/handanchor.json.` (d5bd4c10's record had 28 checks; one is replaced and two are added.)

The three lines:

- yes: takeable(): a thing that broke on the floor is never named again and never taken, from where it lies (lead mail 812: 5 pairs in which the carried thing broke; takeable() really read and a grab really given at 223 places within its reach, rows at every pair; another whole thing may be named and taken there, and what is named is what is taken)
- yes: the control of the line above: a body made wrong on purpose, which does not leave a broken thing out of its choice (never in src): the same check sees the broken thing named and taken at places of every one of the 5 pairs (132 of 223 rows named, 132 taken)
- yes: two things in reach, logged with the boundary and not held to a line: a step at a run changed which of the two the body took in 11 trials; each is written down with the place before the step, the place the feet ended at, what takeable() named before and what was taken (out/handanchor.json, takeable.two.otherThingAt)

| Carried | To | It lies at | Reach, cm | Places | Rows | Named | Taken | What was taken there | Control: named | Control: taken |
|---|---|---|---|---|---|---|---|---|---|---|
| N10 | N7 | 38.83, 7.79 | 165 | 75 | 75 | 0 | 0 | nothing 17, N7 58 | 43 | 43 |
| N21 | N16 | 11.03, 28.79 | 130 | 45 | 45 | 0 | 0 | N16 43, nothing 2 | 22 | 22 |
| N26 | N21 | 27.11, 28.65 | 130 | 52 | 52 | 0 | 0 | N21 46, nothing 6 | 28 | 28 |
| N31 | N29 | 25.44, 34.47 | 130 | 31 | 31 | 0 | 0 | N29 31 | 19 | 19 |
| N3 | N31 | 25.23, 38.88 | 130 | 20 | 20 | 0 | 0 | nothing 11, N31 9 | 20 | 20 |

223 rows in all. Control: 132 of 223 rows named the broken thing and 132 took it.

The short checks, on c6b3f22b (the game's files are those of d5bd4c10 merged with build 47efa438):

- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`
- the five film hashes against the build's own record: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED)
- `npm run balance`: `PASS: all within 5 points (59 s, path search on demand)`
- `npm run gate`: `GATE FAILED (1)` (branch on team/night-r413-qa)
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `node tools/measure.mjs --probe --tier quest`: `PASS`

## The eleven steps (lead mails 811 and 812; MEASURED, `out/handanchor.json`, `takeable.two.otherThingAt`)

Two whole things in reach, the feet moving at a run in the grab's own step. `takeable()` read before the step named one; the body, after its feet, took the other. Places in metres on the map; distances in cm from the body.

| Carried | To | Move asked | From | Feet end at | Went, cm | Named before | Taken | Before: to carried / to other | After: to carried / to other | Reach: carried / other |
|---|---|---|---|---|---|---|---|---|---|---|
| N7 | N3 | -1, 0 | 10.5137, 7.495 | 10.5662, 7.4539 | 6.67 | N3 | N7 | 128.83 / 127.6 | 127.4 / 127.78 | 130 / 130 |
| N7 | N3 | -1, 1 | 10.8137, 7.795 | 10.8793, 7.8071 | 6.67 | N3 | N7 | 86.86 / 85.64 | 80.83 / 81.07 | 130 / 130 |
| N7 | N3 | -1, 0 | 10.8137, 7.795 | 10.8686, 7.7572 | 6.67 | N3 | N7 | 86.86 / 85.64 | 84.74 / 85.9 | 130 / 130 |
| N7 | N3 | -1, -1 | 10.8137, 7.795 | 10.8258, 7.7294 | 6.67 | N3 | N7 | 86.86 / 85.64 | 89.81 / 90.48 | 130 / 130 |
| N7 | N3 | 0, -1 | 11.1137, 8.095 | 11.0859, 8.0344 | 6.67 | N3 | N7 | 45.74 / 44.58 | 51.02 / 51.24 | 130 / 130 |
| N7 | N3 | -1, 0 | 11.1137, 8.095 | 11.1743, 8.0672 | 6.67 | N3 | N7 | 45.74 / 44.58 | 41.76 / 45.07 | 130 / 130 |
| N7 | N3 | -1, -1 | 11.1137, 8.095 | 11.1369, 8.0325 | 6.67 | N3 | N7 | 45.74 / 44.58 | 46.79 / 49.52 | 130 / 130 |
| N16 | N12 | 0, -1 | 15.3198, 11.4665 | 15.3003, 11.5303 | 6.67 | N12 | N16 | 96.25 / 95.84 | 100.14 / 102.51 | 130 / 130 |
| N16 | N12 | 1, -1 | 15.3198, 11.4665 | 15.3511, 11.5254 | 6.67 | N12 | N16 | 96.25 / 95.84 | 95.22 / 100.66 | 130 / 130 |
| N16 | N12 | 1, 0 | 15.3198, 11.4665 | 15.3836, 11.486 | 6.67 | N12 | N16 | 96.25 / 95.84 | 90.81 / 96.07 | 130 / 130 |
| N16 | N12 | 1, 1 | 15.3198, 11.4665 | 15.3787, 11.4352 | 6.67 | N12 | N16 | 96.25 / 95.84 | 89.71 / 91.25 | 130 / 130 |

- All 11 are at a run, in two pairs. In each the two things are within a few cm of equally far, and the step puts the other one nearer.
- This is the record of what the body does; no order is changed here. `want` (Night 153) is the veto for it.

## Open

- A headset: UNKNOWN.
- Next: the follow-up of lead 846 on the `want` line (a `want` that is there and undefined must refuse), its own child of a4428c60 and its own bundle; then the R428 proposal, R408, R416, R426, R429.
