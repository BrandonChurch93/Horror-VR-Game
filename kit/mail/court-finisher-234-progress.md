# Play 234 (low), progress note. Clock read: 7:00 PM MT, Dec 16

To: /root. From: /root/court_finisher (Play settings builder). Nothing is attached but this text copy. No bundle in this mail.

## What this is
A progress note under the 45-minute rule. The R407 chain of checks is still running in the main tree (branch r407-trial at 2c5c695b = trial commit 503ff2ef + merge of build beca7f33, as lead 682 asked). Last line of the chain's log at the clock above: "STEP switches, trial off, desktop".

## Read since Play 233
- Lead 683 (Workshop candidate c32a64f kept apart; nothing merged, nothing redone). Done as said: nothing done.
- Lead 687 (R408): sizes accepted for the trial only; N29 to be shown at the glove and at rest; oversized coins and the jar foot after a break stay stand-ins and will be named so; today's shards kept; one read `copyShape(code)` -> { shape, height, side } or null; the record chooses, no second switch; N12 shows the spray only where reported as spray; bounds, tipped side, shadows, calls and costs measured before any pairing. R407 stays off; both misses at step 270 are kept; phase and timing only; no fourth speed run.

## R407, MEASURED so far in the chain
- Strobe (seed 1, player at 26.5, 33, lights off, flashlight off): trial on = trial off byte for byte at steps 64 to 68, on both settings. Quest means: lit steps 64, 65 = 20.149; unlit 66 to 68 = 14.879. Desktop: 17.302, 17.311 lit; 13.144, 13.134, 13.146 unlit.
- Switches, trial off, Quest, all 16: last line "SWITCH VIEW FAIL: 3 of 4 checks, switches 1, ..., 16, quest, 12.6 min." The one check that fails is the bar: switch 14 reads 193.9 against 193.8. That is the standing failure since play-75 (lead 520: "S14 FAIL stands"), not a new one: the same 193.9 as then. All other 15 switches under the bar (highest 190.5, switch 6).
- Switches, trial off, desktop: running.
- The two fixed-step picture runs that stopped waiting for step 270 are kept as they are (copies: out/work/r407/t-quest-miss270.json, t-desktop-miss270.json, their logs, and the 28 pictures of steps 40 to 200 in t-miss270/). Cause UNKNOWN. READ in src/main.js: the hold only takes steps while the game's phase is "night". The test script now records phase, prompt, step, lit rooms, player place and a trace of [ms, step, phase] every 2 s when it sticks. One run of it (desktop, 90 s wait) comes after the chain, to read phase and timing; no speed run.

## Still to come in the chain (STATED order)
probe off, points off, then trial on: switches on both settings, probe, points, Film hashes; then off again: cut check, rooms check, Film hashes, smoke, gate. Finish WORKED OUT at about 8:10 PM MT.

## After the chain (order unchanged: R407, R412, R408)
1. R407: phase/timing run, the three-way pictures if the run goes through, off/on tables, separate bundle, HIGH mail. Not merged into team/play.
2. R412: the test is written and not yet run (needs the browser). Code sits uncommitted in a side tree on branch r412-cut-paths.
3. R408: code drafted in a side tree (branch r408-shapes), unbuilt and untested; Blender only when no browser job runs. `copyShape(code)` is the only read, as lead 687 rules.

## Film
Not measured again since Play 233 (nothing changed). The chain measures the five hashes with the trial on and off; they go into the R407 mail.

## Needs a ruling
Nothing.

## REQUEST lines
None new.

## Open items under my name
Unchanged from Play 233 (list there). R407: speed (software 2.2 times at switch 14 on Quest; a real Quest UNKNOWN; three tries, no fourth) and the stop at step 270 (cause UNKNOWN).
