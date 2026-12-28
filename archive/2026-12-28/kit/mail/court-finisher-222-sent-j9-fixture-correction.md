# Play 222 (HIGH): a correction to Play 221, the test words for the J9 fixture; and the probe with the cupboard open

Dec 16, 1:27 PM MT. No bundle: the fixture bundle of Play 221 stands as sent, its files are right. One section of its text is wrong on today's build.

## What was wrong

Play 221, section "For tools without a night", said that `amp_door@J9=1,amp_plug@J9=1,amp_face@J9=1` gives the cupboard shut. It does not.

READ (src/game/things.js at cffd4cd, moveParts): "s: the session, or null before a night (every part at `to`: nothing is broken)". Every tool page makes the night's things. So with no fault broken, today's night stands amp_door at `to` (35 degrees open) and amp_plug at `to` (out 12 cm). With amp_face forced on by the word, all three are shown and the door is away from its placed pose: the state is OPEN, plug out.

MEASURED, how I found it: my row named "shut" drew 5 calls and 926 triangles more than the row with no bodies (Quest, stance B: 25 calls against 20), which is the open state exactly (door 502, plug 204, face 718, less the court's own door 500, and 2 for the shadow).

## The right words (each state names both poses)

- shut, bodies shown: `amp_door@J9=1,amp_plug@J9=1,amp_face@J9=1,amp_door@J9=at:0.432:0:37.1985:0,amp_plug@J9=at:0.15:0:36.9:0`
- door open, plug in: the same with the door's last number -35
- door open, plug out: door -35 and `amp_plug@J9=at:0.27:0:36.9:0`
- In the page word `?things=` (the probe) a pose does not hold: the night poses its parts after the word. There the three bodies shown means open and out.

## What this does not change

- The files, the record, the grip points, the two states and their rule (Play 221) are as sent. A door posed exactly at `from` is at its placed pose to the last bit (READ: the night multiplies by a turn of 0), so `startAtFrom` gives the baked door.
- For Night: until `startAtFrom` is read, a night that shows amp_face would stand the cupboard OPEN at rest. Showing the face and reading `startAtFrom` belong together.

## The probe with the cupboard open, at once (lead 482, 538)

MEASURED, Quest, two eyes, tip fbfe6374:

| Probe | Draw calls | Triangles | Last line |
|---|---|---|---|
| as committed (cupboard shut, its bodies not drawn) | 185 of 200 | 496,959 | PASS |
| the night's 25 loose things, the three bodies shown: door open, plug out | **194 of 200** | 498,809 | PASS |

The open cupboard costs 9 calls for two eyes where it is in view: leaf, knob, face, plug for each eye, and the door's shadow once. 194 is one call under the 195 at which way 3 comes up again. It is under the cap of 200. Nothing is hidden or relaxed to get there. At play-75 the same 25 things read 185.

Also MEASURED: programs 385 where play-75 had 365. Why is not traced (UNKNOWN; the three bodies bring four new surfaces, and build cffd4cd is merged too).

`PARTS PASS: 17 of 17 checks, seed 1, fault J9` on Quest (1.1 min) and on Desktop (1.6 min).

## Still running

The two-eye table at the stances; I am taking the "shut, bodies shown" rows again with the right words. Then rows by room, gate, pictures, play-76.
