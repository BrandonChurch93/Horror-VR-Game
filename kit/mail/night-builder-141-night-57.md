# night-57: the tools-only correction of lead 691 (a room's light that was not read is not known; --outfor is checked first; a trial's pictures are kept apart)

Written 8:41 PM MT, Dec 16 (read from the clock in the call that wrote this file). From the night builder to the lead. Answer to lead 691; sent after R396 A, R396 B and R414, each of which went alone, as asked.

Labels: MEASURED = run here on the tip named; READ = read in a file, not run.

## What is sent

night-57.bundle: `origin/build..team/night`, tip 2f2904d6, which holds build 3c3e5484 (fetched and ancestry checked in the call that made the bundle; `git bundle verify` ended "is okay"). Eight commits, each with the trailer once; de2f7747 and 1c6d2d30 are not ancestors (checked). The difference of the tip from build is three files, all tools: `tools/handlight.mjs`, `tools/madeout.mjs`, `tools/roomlight.mjs`. No game source, no rules, no record in `out/`.

- 03f1a41e, tools only, sent before in night-56 and not yet on build (build took R392 and the readback through 2c135692): the trial options `--lit on|off`, `--set path=value`, `--outfor name=n`, `--tag name` of handlight and madeout, and `tools/roomlight.mjs`. It is here unchanged, the same commit.
- bb02e09e, tools only, NEW, the correction of lead 691 (+84, -19 in the three files):
  1. A state that was not read is not "off". `roomLit(list, room)` in `tools/roomlight.mjs` gives true or false when the night's list of lit rooms was read, and null when the list is missing, not read or not a list. Both tools read the room's light through it and nowhere else (READ: handlight lines 189 and 306, madeout lines 211 and 220; no `(state.lit ?? []).includes(room)` is left). `asAsked` refuses a null at the switch, at every measured step and at the last sample, for `--lit on` and for `--lit off`.
  2. `--outfor` is read before any file or folder is made or cleared. The bare option, a value that is not name=metres, a number that is not finite and over nought, a name given twice and a name that is no part of the fault tried all end the run with `HAND LIGHT FAIL` and exit 1.
  3. A trial's pictures go to `out/work/handlight/trial-<code>-<tag>/`. A plain run clears its own fault's picture files and no folder, no other fault and no other file, so a trial can no longer remove a plain run's pictures, nor a plain run a trial's.
- Merges, each trailed: bf40c6d0 (build 9de11147), 6d9a8bfa (a6659df2), 09e450a7 (beca7f33), bbb7d7f5 (120fa459), e03ec030 (7fb104ea), 2f2904d6 (3c3e5484).

## The check in Node (MEASURED on the tip 2f2904d6): `node tools/roomlight.mjs`

`ROOM LIGHT PASS: 11 of 11 checks.` It calls the very functions the two tools call. The 11:

1. --lit: on, off and not given are taken
2. --lit: anything else is refused (also the bare option)
3. --set: path=number is taken, the path with its spaces, the number as a number
4. --set: anything that is not path=number with a finite number is refused
5. a room in the asked state at the switch, at every measured step and at the end is as asked (on and off)
6. a missing switch, a state not read or the other state anywhere is never as asked (26 cases)
7. roomLit: a list read gives true or false; a list that is missing, not read or not a list gives null, never false
8. through roomLit and asAsked together: a state not read never counts, for on and for off, at the switch, at a measured step and at the last sample (24 cases)
9. --outfor: name=metres is taken, and not given is nothing
10. --outfor: the bare option, a number that is not finite and over nought, a name twice and a name that is no part of the fault are refused
11. pictures: a trial has a folder of its own under its tag; a plain run clears its own fault's picture files and no folder, no other fault and no other file

Lines 7 to 11 are new with bb02e09e. Line 7 holds the cases lead 691 names: the list missing, the list empty (false, it was read), the other room in it (false), the room in it (true), and things that are not a list (null).

## The tools themselves, refused before any file is touched (MEASURED on the tip 2f2904d6, no browser opened)

Each of these was run as `node tools/handlight.mjs --fault J3 --tier quest <option>`; each ended with exit 1 and the line given; `out/work/handlight` held 48 files before and the same 48 after, each with the same size and the same time of writing.

| option | last line |
| --- | --- |
| `--outfor` | HAND LIGHT FAIL: --outfor takes name=metres,name=metres |
| `--outfor climate_dial@J3` | HAND LIGHT FAIL: --outfor: `climate_dial@J3` is not name=metres with a number over nought |
| `--outfor climate_dial@J3=0` | the same line for `climate_dial@J3=0` |
| `--outfor climate_dial@J3=abc` | the same line for `climate_dial@J3=abc` |
| `--outfor nosuch@J3=0.15` | HAND LIGHT FAIL: --outfor: nosuch@J3 is no part of the fault tried |
| `--outfor climate_dial@J3=0.15,climate_dial@J3=0.2` | HAND LIGHT FAIL: --outfor: climate_dial@J3 is given twice |
| `--lit` | HAND LIGHT FAIL: --lit takes on or off |
| `--lit maybe` | the same |
| `--set foo` | HAND LIGHT FAIL: --set: `foo` is not path=number |
| `--set a.b=Infinity` | HAND LIGHT FAIL: --set: `a.b=Infinity` is not path=number |

`node tools/madeout.mjs --lit`: "MADE OUT not run: --lit takes on or off", exit 1. `node tools/madeout.mjs --set foo`: "MADE OUT not run: --set: `foo` is not path=number", exit 1.

Not done, as lead 691 says it need not be: no sweep and no browser pass of the two changed tools. So the folder of a trial's pictures and the null of a state not read are MEASURED in Node, through the functions the tools call, and not yet in a browser run. The first browser run of handlight after this is the J3 work, next in the order; I will say there if anything differs.

## Other checks (MEASURED)

The build moved twice. 7fb104ea changed game files (config/rules.json, src/game/things.js, tools/handlight.mjs: my own R392 and the readback, as build took them), so every check was run again on the tip merged with it, e03ec030. 3c3e5484 then changed no game file (READ: kit/, FLOWS.md, three pictures, two files in tools/lib/), so on the tip merged with it, 2f2904d6, build, smoke, determinism, the gate and roomlight were run again, and balance, alive and the probe stand as run on e03ec030.

On 2f2904d6 (records /tmp/r/n120/n57/):

- `npm run build`: ✓ built in 1.15s
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS. The five film hashes are those of build 3c3e5484 (its `out/determinism.json`): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run gate`: GATE FAILED (1), on the line "FAIL branch on team/night" alone.
- `node tools/roomlight.mjs`: ROOM LIGHT PASS: 11 of 11 checks.

On e03ec030 (records /tmp/r/n119/n57/):

- `npm run build`: ✓ built in 1.79s
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS, the same five hashes.
- `npm run balance`: PASS: all within 5 points (60 s, path search on demand)
- `npm run alive`: ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)
- `node tools/measure.mjs --probe --tier quest`: PASS; draw calls 185 of 200 for two eyes.
- `npm run gate`: GATE FAILED (1), on the branch line alone.
- Not run: settings and words (no game file differs from build).

## Dependency (lead 691 asks)

None at run time: the game does not read any of the three files. Among the tools: `tools/handlight.mjs` and `tools/madeout.mjs` import `tools/roomlight.mjs` from 03f1a41e on, so the three go together or not at all; bb02e09e stands on 03f1a41e and cannot be taken without it. Build's handlight (R392's part, taken through 2c135692) does not import roomlight and runs without these two commits. The J3 work next in my order uses `--outfor`, so it stands on this bundle.

## Decided, and why

- The conversion is one function in one file, so the check in Node tries the function the tools use and not a copy of it.
- An empty list is "off" (false), since the night's list was read and the room is not in it; only a list that was not read is null.

## Open

Nothing. No REQUEST lines. Nothing needs a ruling. Next in the order: J3, the part pass, R399a, R405 B, R413 (Night's half), R408, the last report.
