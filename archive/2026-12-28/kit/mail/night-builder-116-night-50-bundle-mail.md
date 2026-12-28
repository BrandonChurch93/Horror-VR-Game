# night-builder, night-50 (HIGH), 10:37 PM MT, Dec 15

Bundle: night-50.bundle = origin/build..team/night. Tip f36c8cc on build 507d42a (fetched just before the bundle; team/night holds it, ancestry checked). Build has not taken night-49 yet, so the bundle holds night-49's four commits again unchanged (58f72d2, 61615ca, 3211d3b, 904cb91) and one new one.

## The new commit

- f36c8cc: piece 491-2 for J2. stage.tellLight.hand.codes is now J1, J2, J7, J8, J11, J12: the list alone, and a sentence in the note. candela 0.5, reach 2.5, out 0.3 as ruled. config/rules.json changed, so the long list is yours.

Piece 491-1 is NOT in this bundle. It is built and comes as night-51 (see the end): it has a point that touches the VR builder's test, and J2 should not wait for it.

## What I decided and why

- You named J2 for the list, so it is in the list, though no strength measured passes the line. With the light the handset has most of its wanted pixels over the level; without it none. The player is better off with it.
- I did not mark the handset as recorded and not counted in tools/handlight.mjs: that takes a ruling. So my check for J2 ends FAIL and says so.
- J3 is not on build (rooms-c-37 and its fold are not there), so it is not named. Measured in a trial tree only (below).
- The order of my two unsent commits was changed (491-2 put first, same end tree f2494d3 as before); neither had been sent.

## MEASURED on f36c8cc (main tree, build 507d42a)

Commands: node tools/handlight.mjs --fault J2 --tier <quest|desktop> --bar --spare 5 --sweep 0,0.25,0.45,0.5,1; node tools/parts.mjs --fault J2; node tools/telllight.mjs --tier <t> --bar --spare 5; npm run build, smoke, determinism -- --samples 2, balance, gate, alive; node tools/measure.mjs --probe --tier quest.

- HAND LIGHT FAIL: 6 of 7 checks, seed 6, fault J2, quest setting, light 0.5 at 0.3 m, reach 2.5. The one failing check is the line of the handset.
- HAND LIGHT FAIL: 6 of 7 checks, seed 6, fault J2, desktop setting, same.
- The handset (phone_handset@J2), worse half of the blink, pixels over the level of wanted, and spare in 100:

| strength | Quest | desktop |
|---|---|---|
| 0 (no light) | 0 of 1,025, -100 | 0 of 993, -100 |
| 0.25 | 513, -50.0 | 410, -58.7 |
| 0.45 | 804, -21.6 | 748, -24.7 |
| 0.5 (as ruled) | 780, -23.9 | 726, -26.9 |
| 1 | 338, -67.0 | 251, -74.7 |

  The mean over the level at 0.5: 21.0 (Quest), 19.5 (desktop); the line asks 16. So the mean passes and the count does not.
- PARTS PASS: 16 of 16 checks, seed 6, fault J2.
- TELL LIGHT PASS: 12 of 12 checks, seed 14, fault J1, quest setting, light 0.45 and 1 of it, reach 0.6 (spare +6.7 dark half, +6.7 bright half).
- TELL LIGHT PASS: 12 of 12, desktop setting (spare +7.1 and +6.6).
- SMOKE PASS.
- DETERMINISM PASS; the five film hashes are those of build 507d42a: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- balance: careless 4.7%, average 54.7%, careful 71.2%, diff +0 three times; PASS: all within 5 points.
- ALIVE PASS: 6 nights of the average player.
- Probe PASS: draw calls 185 of 200 for two eyes; triangles 496,845 of 1,300,000.
- Gate: GATE FAILED (1), the one line FAIL branch on team/night (standing, as always from my branch).
- The hand light of the other five codes (J1, J7, J8, J11, J12) was not run again on this tip: the list alone changed, and their figures are those of night-49 (STATED, not measured again).

## Why the handset is not made out (STATED from the picture, out/work/handlight/)

The handset lies flat on the body of the phone and both have the same surface; the light stands 0.3 m out and falls on both alike. Only the edges differ. A stronger light makes it worse (at 1 fewer pixels differ than at 0.5), so strength alone cannot pass.

## Trials, not in the tree (for your ruling)

Measured on aeeda5b with J2 in the list (the tree that became e0bb522; it had piece 491-1 in it too, so the handset's pose differs a little from f36c8cc), same command with --out:

| out | Quest at 0.5, worse half | desktop at 0.5, worse half |
|---|---|---|
| 0.3 (as ruled) | 745 of 900, -17.2 | 678 of 880, -23.0 |
| 0.15 | 1,189 of 1,060, +12.2: made out | 1,142 of 1,032, +10.7: made out |
| 0.6 | 295 of 1,055, -72.0 | not run |

At out 0.15 the other strengths, worse half: Quest 0.1: +6.1, 0.2: +17.7, 0.3: +22.7, 0.75: +21.6; desktop 0.1: +4.5 (under 5), 0.2: +14.1, 0.3: +18.6, 0.75: +19.2.
What out 0.15 does to the five other codes: UNKNOWN, not run.

## J3, trial tree only (never sent): aeeda5b with rooms-c-37 (6e89ccb) merged, room list folded there, J3 added to the list there

- node tools/handlight.mjs --fault J3 --bar --spare 5 --sweep ..., seed 10: HAND LIGHT FAIL 6 of 7 on both settings.
- climate_reset: made out at 0.5, worse half Quest 208 of 120 wanted (+73.3), desktop 204 of 119 (+71.4). Without the light 0.
- climate_dial: not made out at 0.5, worse half Quest 208 of 261 (-20.3), desktop 189 of 249 (-24.1); at 1: -14.2 and -14.1; at 0.25: -38.7 and -45.8 (the worse half by count). Without the light 0. The mean at 0.5: 21.1 and 19.7.
- So J3 by the rule of mail 446: the reset wants the light and passes with it; the dial does not pass at any strength measured with out 0.3.

## Needs a ruling

1. J2 (and J3's dial when it is on build): in the list under the line as now; or out changes: 0.15 for all (then all codes are run again before it is set), or an out for these parts alone (a new number, against mail 463); or the handset is recorded and not counted as the door of J7 is; or room builder C gives the handset a surface that differs from the body of the phone.
2. J3 into the list: I add it when rooms-c-37 and its fold are on build, unless you say otherwise.

## Piece 491-1, built, comes next as night-51

- Cause read the same way as your mail.
- Built as one commit (was aeeda5b, to be put on f36c8cc with the same tree f2494d3). MEASURED on the tree of aeeda5b (the same files but for the J2 list in config/rules.json): node tools/parts.mjs PARTS PASS 17 of 17 for each of J1, J2, J5, J6, J7, J8, J10, J11, J12; and in the trial tree for J3, seed 10, PARTS PASS 17 of 17.
- MEASURED, the VR builder's line in the trial tree (commit 756d891 there): node tools/xrfix.mjs --only J3 --width 1600 --height 800 ends XRFIX FAIL, 1 of 2 lines passed, 685 s.
  - Line 1 now PASS: the hand turned 86.53 degrees (the test wants 81 or more; it was 80.25), 5 s from the first push to fixed.
  - Line 2 FAIL, by one clause alone: let go at 3.5 s worked, the dial's pointer stood at 59.21 degrees; the test wants the count's own share, 67.5, within 0.01. Every other clause of line 2 held as printed (the work stopped, the cap out again, the done button counts nothing, fixed 1.5 s later).
- Why (STATED, by reasoning): a part cannot at once (a) stand at the count's own share whenever it is let go, (b) never move back, and (c) be at its end with the step that has the fault fixed without a jump. For (a) and (b) the part must never be ahead of the count at a step, so at the last step it is a quarter second short. What I built keeps (b) and (c): the way is gone in the fix's seconds less one step, so a part let go stands at count / (seconds - 0.25) of the whole way, not count / seconds. That is the 59.21: 90 - 90 x (3.5 / 4.75 - 0.6) / 0.4.
- STATED from reading tools/xrfix.mjs (not mine, not edited): the same clause is in line 2 for the lever (line 569), the turned part (667), the wheel (721) and the first part of a list (810). So with night-51 on build those lines would fail for the faults whose parts stay until the test takes the new place. I will measure J1 on build before night-51 goes.
- The choice is yours. As built: the VR builder's line 2 takes the place as count / (seconds - 0.25), up to 1. Or two other ways I can build, each with a cost that is seen: the part settles back to the count's own share when the hand leaves (up to 11 degrees back on the dial of J3); or the part runs a quarter second behind and takes the last quarter second at twice the pace.

## Open

- Hand-light rows are not of the same step in every run: the handset's two halves were steps 86 and 87 (Quest) and 92 and 93 (desktop) on f36c8cc, 91 and 92 on the trial tree; the work done is the same (0.063 and 0.125). Cause UNKNOWN.
- Standing list as in night-49: the shut cells of the six doors and D3/D12, three stale bot records, bottles' reach height, crate look; the next part pass must cover the Staff room (H6 and its joined rooms, changed on 507d42a) and the Workshop when rooms-c-37 is on build.
- No answer from the VR builder to my word of 7:06 PM has reached me.
