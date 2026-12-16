# night-builder, night-51 (HIGH), 11:33 PM MT, Dec 15

Bundle: night-51.bundle = origin/build..team/night. Tip d072ab4 on build 507d42a (fetched just before the bundle; ancestry checked). Build has taken neither night-49 nor night-50 yet, so their commits are in the bundle again unchanged (58f72d2, 61615ca, 3211d3b, 904cb91, f36c8cc), and one new one.

## READ FIRST: what merging it does to the VR builder's check

MEASURED on d072ab4 (main tree, a fault that is on build): node tools/xrfix.mjs --only J1 --width 1600 --height 800 ends XRFIX FAIL, 1 of 2 lines passed, 775 s.
- Line 1 PASS (3 s from the grip to fixed, the lever at 100 % after the fix).
- Line 2 FAIL by one clause alone: the grip opened after 1 s of work, the lever stood at 36.36 % of its way; the test wants 1 / 3 (33.33 %) within 0.000001.
- From the record (out/work/xrfix.json), every other clause of line 2 holds: the work stopped (1 s and 1 s), nothing counted with the hand away (1.5 and 1.5), 0.25 s more in 3 s with the hand still, fixed 1.25 s later with 1.25 s wanted.
- 36.36 % is 1 / 2.75: the place this piece gives a part that is let go.

So do not merge d072ab4 alone if xrfix must pass on build: either the VR builder's line 2 takes the new place first, or you rule for another way (below). f36c8cc (night-50) can be merged without it.

## The new commit

- d072ab4: piece 491-1. Files: src/game/session.js (session.work), src/game/things.js (the pose), src/game/game.js (the place of the picture in the body step handed to things.show), tools/parts.mjs (a 17th check, and three older checks read the pace from the work of the picture), config/rules.json (the note of stage.move only; no number changed, but the file changed, so the long list is yours).
- It is the commit that was aeeda5b, put on f36c8cc; the end tree f2494d3 is the tree that was e0bb522. Neither had been sent.

## Cause: read the same way as your mail 491

The pose followed the count of the rules, which moves four times a second, at the pace of the work and so always behind it; at the step that fixed the fault the part was short of its end and went there in a jump.

## What is built

- session.work(j, alpha): the count of the work before the last step of the rules and the count after it; a picture between the two steps has the work between them, as a creature is drawn between two places.
- A part that stays (the lever of J1, the door and the key of J7, the leaf and the latch of J8, the tap of J12; the dial of J3 in the trial tree) is posed straight from that work over the fix's seconds less one step of the rules. So it starts with the step that counts the first quarter second, goes evenly, and is at its end with the step that has the fault fixed. Let go, it stands where it is.
- A part that goes back by itself (the buttons of J5 and J10, the reset keys of J6, the restart of J11, the handset of J2) follows the same work while the hand is at the fix and its share lasts, and goes in and out in stage.move.trip as before. A part falls back in stage.move.trip when a fault starts, as before.
- inTurn is told by the count itself, as before (R369).
- One way and one owner: things.js moveParts poses every moving part, keyboard and headset alike.
- A picture only. No rule reads it; night.jobs is read, never written. Nothing random and no clock: the work is taken from the night as it stands and the place of the picture in the body step.

## What changes for the VR builder (as in my word of 7:06 PM, now measured)

1. grips().progress and value move in every picture while the fix is held, not four times a second.
2. A part let go stands at count / (seconds - 0.25) of the whole way, up to 1, taken within the part's own share; not count / seconds. J1 after 1 s: 36.36 % (was 33.33 %). J3's dial after 3.5 s: 59.21 degrees from its end (was 67.5).
3. A part goes on for up to a quarter second after the hand lets go: the rest of the quarter second that was counted. In the J1 record the lever was at 29.09 % when the test read it at the let-go and at 36.36 % two seconds later.
4. For up to a quarter second after inTurn moves to the next part, that part still stands at its start.
5. Let go with one quarter second left to work, a part that stays stands at its end though the fault is not fixed; inTurn still names it and the count is the rules'.

## MEASURED on d072ab4 (main tree, build 507d42a)

- HAND LIGHT PASS: 7 of 7 for J1, J7, J8, J11, J12 on both settings; HAND LIGHT FAIL: 6 of 7 for J2 on both (the handset, as in night-50). Worse half, spare in 100:

| part | Quest | desktop |
|---|---|---|
| J1 lever | +6.9 | +6.2 |
| J2 handset | -17.2 (745 of 900) | -23.0 (682 of 886) |
| J7 door (recorded and not counted) | -34.4 | +1.0 |
| J7 key | +122.5 | +88.0 |
| J8 leaf | +113.4 | +82.3 |
| J8 latch | +68.5 | +71.5 |
| J11 restart | +58.6 | +36.2 |
| J12 tap | +52.4 | +27.0 |

  The lever of J1 has less to spare than in night-49 (Quest +10.5, desktop +11.6 there): the check holds the night just after a step, where the lever now stands at the count before it. It still passes with 5 to spare. The door of J7 on the desktop setting went from +10.5 to +1.0 the same way; it is not counted.
- PARTS PASS: 17 of 17 checks, seed 6, fault J2 (on d072ab4).
- PARTS PASS: 17 of 17 for each of J1 (seed 14), J5 (1), J6 (27), J7 (5), J8 (3), J10 (19), J11 (3), J12 (4), run on the working copy that became aeeda5b: the same src/ and tools/ as d072ab4, config/rules.json without J2 in the list. Not run again on d072ab4 (STATED: the J2 list does not reach them).
- The 17th check (new): while the hand was at the fix, in both holds, each part that stays was between the two counts in every picture, and at its end in the first picture that had the fault fixed. J1 lever: 17 pictures, 0 outside, the picture before the fix at 0.9091 of its way; J7 door and key: 14 pictures, 0 outside; J8 leaf and latch: 14, 0 outside; J12 tap: 10, 0 outside, the picture before at 0.8571. The parts that go back by themselves have no row in it (J2, J5, J6, J10, J11): they pass the 16 older checks.
- TELL LIGHT PASS: 12 of 12, quest setting (+6.7 and +6.7); 12 of 12, desktop setting (+7.0 and +7.2).
- SMOKE PASS.
- DETERMINISM PASS; the five film hashes are those of build 507d42a: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- balance: 4.7%, 54.7%, 71.2%, diff +0 three times; PASS: all within 5 points.
- ALIVE PASS: 6 nights of the average player.
- Probe PASS: draw calls 185 of 200 for two eyes.
- Gate: GATE FAILED (1), the one line FAIL branch on team/night (standing).

## MEASURED in the trial tree for J3 (never sent: this piece with rooms-c-37 6e89ccb merged, the room list folded there; commit 756d891 there)

- node tools/parts.mjs --fault J3: PARTS PASS 17 of 17, seed 10.
- node tools/xrfix.mjs --only J3 --width 1600 --height 800: XRFIX FAIL, 1 of 2 lines passed, 685 s.
  - Line 1 PASS: the hand turned 86.53 degrees, the dial 90 (the test wants 81 or more; room builder C's mail had 80.25); 5 s from the first push to fixed.
  - Line 2 FAIL by the same one clause: let go at 3.5 s, the dial's pointer at 59.21 degrees; the test wants 67.5 within 0.01. From the record every other clause holds (the cap out again, the done button counts nothing, fixed 1.5 s later with 1.5 s wanted).

## Why line 2 cannot pass as it is written together with what mail 491 asks (STATED, by reasoning)

A part cannot at once (a) stand at the count's own share whenever it is let go, (b) never move back, and (c) be at its end with the step that has the fault fixed, with no jump. The hold can end at any step. For (a) and (b) the part must never be ahead of the count at a step; then at the last step it is a quarter second short of its end, which is the fault you described. One of the three gives way.

## Needs a ruling: which of the three gives way

- A (built, the plainest reading of mail 491 as I took it): (a) gives way. Even pace, no jump, nothing moves back. The place of a part let go is count / (seconds - 0.25). Nothing of it is seen by a player.
  REQUEST: VR builder, tools/xrfix.mjs line 2: the place a part stands at after a let-go is min(1, worked / (seconds - 0.25)) of the whole way, taken within the part's share (lo, hi of grips()), where it now has worked / seconds: the clauses at lines 569 (lever), 667 (turned part), 763 (dial of a list), 810 (first part of a list); 721 (wheel) if the wheel is a part of the night. STATED from reading; measured for 569 (J1) and 763 (J3) only.
- B: (b) gives way. As A while the hand is at the fix; when the hand leaves, the part settles back to the count's own share in stage.move.trip. Line 2 passes as written (STATED, not built). Seen: a small move back at each let-go, up to 11 degrees on the dial of J3, up to 8 in 100 of the lever's way.
- C: (c) gives way in pace, not in time. The part runs one step behind the count all the way and takes the last quarter second at twice the pace. Line 2 passes as written except for a let-go in the last quarter second (STATED, not built). Seen: every fix ends with a short quickening.
I can build B or C in one step on your word.

## Decided and why

- A sent as built, since it does everything the sentence of mail 491 asks and shows nothing odd; the cost is in a test of another team, so it is put to you rather than chosen silently.
- Sent as its own bundle after night-50, so J2 does not wait for the ruling.

## Open

- J3: when rooms-c-37 and its fold are on build I add J3 to the hand list and run parts and hand light there.
- The hand-light margin of the J1 lever is thinner (+6.2 on the desktop setting, the bar is +5).
- Hand-light rows are not of the same step in every run (cause UNKNOWN).
- Standing list as in night-49 and night-50.
- No answer from the VR builder has reached me.

## If my list is empty

After this: the part pass for the Staff room (H6 and the rooms joined to it, changed on 507d42a), which I start now unless a ruling comes first.
