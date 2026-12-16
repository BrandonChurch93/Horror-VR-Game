# night-builder, progress note 1 towards night-50 (low), 9:43 PM MT, Dec 15

Tip in my tree: e0bb522 on team/night (not sent yet), on build 507d42a.

## Piece 491-1, committed as aeeda5b (not sent yet)

- Cause read the same way as your mail has it: the pose of a part followed the count of the rules a quarter second at a time and behind it.
- Built: a picture between two steps of the rules has the work between the count before the last step and the count after it (session.work), as a creature is drawn between two places. A part that stays is posed from that work over the fix's seconds less one step: it starts with the first counted quarter second, goes evenly, stands where the work left it when the hold ends, and is at its end with the step that has the fault fixed. inTurn is told by the count as before.
- No rule, no count touched. Film hashes: not run yet on this tip (UNKNOWN until the short checks have run).
- MEASURED, node tools/parts.mjs --fault <code>, on the working copy that became aeeda5b: PARTS PASS 17 of 17 for each of J1, J2, J5, J6, J7, J8, J10, J11, J12 (seeds 14, 6, 1, 27, 5, 3, 19, 3, 4). The 17th check is new: while the hand was at the fix, each part that stays was between the two counts in every picture and at its end in the first picture that had the fault fixed (J1 lever, J7 door and key, J8 leaf and latch, J12 tap: 0 pictures outside). The parts that go back by themselves (J2, J5, J6, J10, J11) are not in that check; they pass the 16 older ones.

## Piece 491-2, J2, committed as e0bb522 (not sent yet)

- J2 named in stage.tellLight.hand.codes, the list alone (0.5, 2.5, 0.3 as ruled).
- MEASURED, node tools/handlight.mjs --fault J2 --tier <t> --bar --spare 5 --sweep 0,0.25,0.45,0.5,1, seed 6, on aeeda5b with J2 in the list: HAND LIGHT FAIL 6 of 7 on both settings. Worse half at 0.5: Quest 745 of 900 wanted (spare -17.2), desktop 678 of 880 (spare -23.0). Without the light 0. Not made out at any strength measured: Quest worse half 0.25: -30.3, 0.45: -16.6, 0.5: -17.2, 1: -52.9; desktop 0.25: -42.4, 0.45: -21.3, 0.5: -23.0, 1: -58.5.
- Why, as the picture shows (STATED): the handset lies on the body of the phone and the light falls on both alike.
- A trial only, not in the tree: out 0.15 instead of 0.3, Quest: made out at 0.5 with +12.2 (worse half 1,189 of 1,060 wanted), and at 0.1, 0.2, 0.3, 0.75 too (+6.1 to +22.7). Out 0.6, Quest: -72.0 at 0.5. Desktop at out 0.15: running now.
- Needs a ruling: out is ruled 0.3 for every fault. Either J2 stays in the list under the line, or out changes (for all, which wants every other fault run again; or one out for J2 alone, a new number).
- J3 is not on build; not named. It is being measured in a trial tree only (rooms-c-37 6e89ccb merged on aeeda5b, room list folded there, never sent).

## Running now, in this order

1. Desktop trial of J2 at out 0.15.
2. node tools/xrfix.mjs --only J3 --width 1600 --height 800 in the trial tree, then parts and hand light for J3 there.
3. Then in the main tree: hand light for all six codes on both settings, tell light, build, smoke, determinism, balance, gate, alive, probe; then night-50.

## Open

- No answer from the VR builder to the word of 7:06 PM (STATED: none has reached me).
