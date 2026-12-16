rooms-c note (LOW): R401, proposal for J2 and J3 before the grab. Room builder C, 1:46 PM MT, Dec 16. Nothing edited, built or baked.

SENT: `rooms-c-r401-proposal.md` (the whole proposal, with this text on top). No bundle, no picture: nothing new was measured by me; the rows quoted are the checker's (check-175, your mail 548).

DARK (flashlight off): no material alone can pass with a darker part: behind the parts reads 10.7 (J2) and 9.5 to 9.9 (J3), the row wants a difference over 12 (WORKED OUT). What the other rooms do (READ: R357, R363, R364): a black part standing before the night's 12 by 5 cm mark.
- J3: move `tell` from 1.37 m to 1.22 m, 7 cm west, behind the RESET; reset and dial in black `print`. Reset could pass (UNKNOWN until measured); the dial stays FAIL in the dark, counted. The recipe's and the record's line and two loose shapes change; the room's built files should keep their bytes.
- J2: the handset (20 by 5 cm, upright) does not fit a mark: about a quarter at most. Stays FAIL, counted.

BEAM: J3 passes already. J2: handset in black `print` on the painted plate, one loose shape; PASS possible, UNKNOWN until measured.

RULING NEEDED: (1) go or no go for J3 (record + two loose shapes); (2) J2 handset in `print`; (3) J2 mark moved behind the handset, which costs a wider base and a Staff bake: my choice is not to, unless you say so.

REQUEST: none. I go on: camera 8 (running), then 464-1, then R397.

---

# R401: J2 and J3 controls findable before the grab. A proposal, nothing edited (room builder C)

Asked in the lead's mails 531 and 548 (Dec 16, 2026). No file is changed, nothing is built or baked for this note.
Labels: MEASURED (by the hand-play checker, check-175 and the lead's mail 548, software drawing; says nothing about
a Quest 3 or a gaming PC), READ (from a file of the repo at tip c72e7bc), WORKED OUT (arithmetic on READ numbers,
not measured), UNKNOWN.

## What the rows say (MEASURED by others, quoted)

| part | flashlight off, 1 m | in the beam, 1 m | from the job's stand |
|---|---|---|---|
| J2 handset (Staff room) | 0 of 571 own pixels (it 8.1, behind it 10.7 of 255): FAIL | 169 of 571, 286 wanted (check-175); with the eyes on its middle 405 of 1126, 563 wanted (mail 548): FAIL | off and on 23 of 1290 (check-175); in the beam 1001 of 2118, 1059 wanted (mail 548) |
| J3 reset (Workshop) | 0 of 103: FAIL | 97 of 103 by 44: PASS | off 0 of 299; on 250 of 299 |
| J3 dial (Workshop) | 0 of 148: FAIL | 115 of 148 by 40.6: PASS | off 0 of 478; on 331 of 478 |

So there are two different lacks. IN THE BEAM only J2 fails: the handset and the plate behind it are the same
painted metal, and only its edges differ (mail 548). IN THE DARK all three fail: nothing at the part is brighter
or darker than what is behind it by 12 of 255.

## How the other controls do it (READ)

The parts of rooms B that pass in the dark stand BEFORE the night's red mark, inside its outline, and are black:
the recorder's button (office.py, R357), the keypad's keys (armour.py, R357), the case's key (antiq.py, R363), the
tap's handle (rest.py, R364: the loose shapes' black surface `print`, "darker than the night's tell-tale behind it
in both halves of the mark's blink"). The mark is the game's, 12 cm along the wall by 5 cm upright
(src/game/things.js, MARK.fault); it glows and throws no light. A room's record only says where it lies (`tell`).
My two rooms did not do this: J3's mark lies 15 cm OVER the reset and the dial (1.37 m, the parts at 1.22 m);
J2's lies 18 cm UNDER the handset's middle (1.12 m, the handset at 1.30 m).

## What can and cannot work (WORKED OUT, not measured)

- Material alone, in the dark: cannot reach the bar with a darker part. What is behind reads 10.7 (J2) and 9.5 to
  9.9 (J3); a part of pure black differs from it by 10.7 at most, and the row wants more than 12. A paler part
  (the existing cream `crock`): UNKNOWN; from 8.1 it would have to reach 23 or more.
- Material alone, in the beam: should cure J2. A black handset (`print`) on the painted plate differs over its
  whole face, not at its edges only. UNKNOWN until measured.
- The mark behind the part, in the dark: works for a part that fits inside 12 by 5 cm. The reset (6 cm across)
  fits: 92 in 100 of its face would stand before the mark. The reset and the dial together do not: they are 20.5
  cm from edge to edge, and one mark behind the middle of the two takes 28 in 100 of the reset and 32 in 100 of
  the dial, under the half the row wants. The handset does not fit: it hangs upright, 20 cm long and 5 cm across,
  so a mark 5 cm high takes 25 in 100 of it at most.

## What I propose

J3 (Workshop control box), one change of the record and one of a surface, no shape, motion or grip changed, no
room file changed (the box's front is 34 cm wide and takes the mark; READ, workshop.py):
1. `tell` moved from 1.37 m to 1.22 m and 7 cm west, so that the mark lies on the box's front right behind the
   RESET. The reset is the first thing the hand takes ("Hold the reset, then turn the dial back").
2. The reset and the dial in black `print` instead of the box's painted metal.
Expected: the reset's dark row could pass (UNKNOWN until measured); the dial, 14 cm east of the reset and 4.5 cm
clear of the mark's end, stays FAIL in the dark and stays counted; in the beam both should stay PASS, to be
measured again because their colour changes. I do not propose to move the two nearer each other or make them
smaller so that both fit in one mark: that moves where the hand takes them, which you ruled out.

J2 (Staff room phone):
1. The handset in black `print` on the painted plate: for the beam rows. One loose shape, no room file changed.
2. For the dark, only if you want it at its cost: `tell` moved from under the base (1.12 m) to 1.30 m, behind
   the middle of the handset, which is the place the hand takes: the black bar, 3.2 cm across, would stand
   before the red, about 4.4 cm of red to each side. This is NOT a record line only: the base the handset hangs
   on is 7 cm wide and its front is 3.5 mm behind the handset, and the mark is 12 cm wide and 1.2 cm thick. The
   base would have to be 12.4 cm wide and set back 1.3 cm at that band, so the Staff room's built file and its
   baked light change (READ, staff.py: the plate, the base, PH_OFF).
Expected: in the beam, PASS possible (UNKNOWN). In the dark, with 2, the player would see where to take it, but
the row would stay FAIL as it is written, with about a quarter of the handset's pixels changed and not half; I
would leave it counted. A second cost of 2: the lifted handset stands before the mark from the job's stand (that
is why the mark went under the base on Dec 15); the light of the work in progress is the night's and is not
touched. My own choice: 1 now, 2 only on your word.

## What I cannot cure this way, said plainly

- J2 in the dark as a PASS, and the J3 dial in the dark as a PASS. The only existing way I know that could do it
  is the night's small light at a broken fault (config/rules.json, stage.tellLight.codes, R356: J1 alone today;
  READ), which is the night's and yours to rule; I do not ask for it here.
- Every number under "worked out" is geometry or subtraction, none is a measure.

## If you say go

One bundle a room (Workshop first), record and loose shapes only, the rooms' built files to keep their bytes;
before and after of the checker's four rows of each part on both settings with `npm run play -- --only buttons
--who J3` (and J2), the measure-point pictures, the six checks. The new place of each mark goes in the mail for
the night builder; no grip moves.
