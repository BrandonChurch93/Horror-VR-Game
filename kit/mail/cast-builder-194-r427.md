# VR builder: R427 trial, the cue on the keeper's pull at H16 (xr-56)

Dec 17, 2026, 1:55 AM Mountain Time. A usability trial, not a quality round. Emulated Quest 3 only (iwer 2.9.2). Nothing here was seen in a headset.

## What is sent

- `xr-56-h16-cue.bundle`: 1,889 B, SHA-256 43ab3f85e9f9c049bbac7ff755421bad2318fec5a6be5852d6bbb0a2d9cb6132, `origin/build..wip/xr-56-h16-cue`, tip 12eab43a, needs build 7a88b337.
  - 817ac384 TRIAL R427: `src/xr/way.js` only, 11 lines added, 4 removed.
  - 12eab43a merge of build 7a88b337 into the branch (clean). Against build the one file differs.
- Separate from team/xr (84fafb30, unchanged) and from every held line (xr-47 to xr-55). Nothing of Play, Night or the rooms is in it.
- Built files: the script grows 90 B (1,343,728 B on build, 1,343,818 B with the change); all of dist grows 90 B.
- Pictures: `vr-builder-r427-focus-left.jpg`, `vr-builder-r427-focus-right.jpg` (the cue close up, both eyes, before and after, six moments, left and right hand operating; the before pictures are from the pair on e90f28b, whose game files are those of build 7a88b337), `vr-builder-r427-whole.jpg` (whole pictures: entry before and after, the exit's view, the no-record control).

## The change

Until now a spot that is only taken (the map's kinds among and under) drew the bar laid across, 240 mm long and 35 mm thick. At H16 that bar crossed the room's upright pull (140 mm tall, 24 mm wide).

Now: where the room's record gives the hand's place AND the spot is of the map's kind among, the same bar stands upright at the same place, with no turn. That is H16 only today. Nothing else is touched:

- the place (the record's point), the reach (`way.grip` 0.14 m), the gesture (taken, no travel), one `use` for the game;
- the colours and glow: grey at rest, amber near and held, green when taken;
- the bar inside the spot (the exit);
- every other spot, and a page with no record (build before the pair, or `?rooms=0`);
- no new number: the size is `way.bar` as it is, used the way the lockers' and curtains' upright bar uses it.

`state().way.cur` and `.drawn` now also say `upright` (true or false), for the checks.

Why the rule is "among, with a given place": the four spots that are only taken are H2 (under the van, lying; place given, a rim), H4 (among the sheeted figures; no place given), H9 (under the trolley; no place given) and H16. The rule leaves the three others exactly as they were. STATED, not a request: if a room later gives a place on a thing one hides among whose handle is not upright, the record would have to say how it lies.

## MEASURED

All browser runs: emulated Quest 3, stereo, 1280 × 640 (two eyes of 640 × 640), seed 8, setting quest, one browser a lane.

### Your test (hall269.mjs, the same bytes as build's tools/lib/hall-grip-check.mjs), unchanged

| tree | hand | result | time |
|---|---|---|---|
| before: pair on e90f28b (78e9b5fd, tree 46194c91…, the game's files as on build now) | left | exit 0, 11 of 11 | 112 s |
| before | right | exit 0, 11 of 11 | 171 s |
| after: 12eab43a (the bundle's tip) | left | exit 0, 11 of 11 | 163 s |
| after | right | exit 0, 11 of 11 | 183 s |

After, both hands: the handle, the drawn marker and the gesture are at [40.548, 1.02, 14.26]; the old point does not enter and takes no thing; the tracked and drawn hand reach the marker within 1 mm; one entry request; the night hides the guard in H16; one exit returns to the entry (the hand 0.00000005 m from the exit's bar). No page errors.

### My copy of your test with more pictures (out/work/r427/r427.mjs; 17 lines, 8 pictures a run)

Added moments: flashlight off at the entry, a dark reach with the hand 0.25 m short, contact in the dark, contact lit, the grip closed, inside, back out. Old file (`--old`) and new, left and right hand: all four runs exit 0, 17 of 17.

What changed in the picture between old and new, per eye of 640 × 640 (a pixel counts as changed when a colour channel differs by more than 8):

| moment | left hand operating: changed, left eye / right eye | right hand operating | where |
|---|---|---|---|
| entry, flashlight on | 1,884 / 1,893 px | 1,911 / 1,921 px | inside a box of 75 × 74 px round the cue |
| entry, flashlight off | 1,885 / 1,896 | 1,885 / 1,896 | inside the same box |
| dark reach | 1,883 / 1,851 | 1,833 / 1,887 | inside the same box |
| contact, flashlight off | 1,435 / 1,417 | 1,435 / 1,420 | inside the same box |
| contact, flashlight on | 1,422 / 1,403 | 1,442 / 1,428 | inside the same box |
| grip closed | 1,430 / 1,415 | 1,370 / 1,351 | inside the same box |
| inside (the exit's view) | same bytes | same bytes | nothing |
| back out | same bytes | same bytes | nothing |

How much of the cue shows (pixels of the cue's colour in the eye, old → new):

| moment | left hand operating, left eye / right eye | right hand operating, left eye / right eye |
|---|---|---|
| entry, flashlight on (grey) | 1,141 → 1,018 / 1,116 → 1,038 | 1,127 → 1,016 / 1,101 → 1,036 |
| entry, flashlight off (grey) | 1,110 → 1,014 / 1,090 → 1,023 | 1,110 → 1,014 / 1,090 → 1,023 |
| dark reach (grey) | 1,110 → 1,012 / 1,090 → 979 | 1,110 → 961 / 1,090 → 1,011 |
| contact, flashlight off (amber) | 914 → 485 / 899 → 456 | 896 → 463 / 876 → 451 |
| contact, flashlight on (amber) | 937 → 497 / 933 → 477 | 817 → 395 / 809 → 401 |
| grip closed (green) | 899 → 495 / 883 → 461 | 796 → 455 / 779 → 456 |

### Controls

- No record, your test with `--before`, left hand: build e90f28b against 817ac384: exit 0 both, 11 of 11 both, and the three pictures (door, touch, inside) have the same SHA-256 on both. Right hand on 817ac384: exit 0, 11 of 11. The bar is at the old stand-in place [40.75, 1.05, 14], laid across.
- `?rooms=0` on the pair tree, my copy, left hand: old file against new: exit 0 both, all eight pictures the same bytes.
- Node, old file against new (out/work/r427/cmp.mjs), 184 rows: 23 spots × getting in and out × both hand settings × the records of build e90f28b and of the pair. Compared: the edge's place, way and need, the answers of step() with the hand away, just outside the reach, just inside, on it, closed, moved, let go, no hand, and each drawn shape's place, size, turn, colour and glow. With e90f28b's records 0 rows differ. With the pair's records only H16 differs, and only in the outside bar's size (0.24 × 0.035 → 0.035 × 0.24) and turn (−90° → 0°).
- Short checks on 817ac384 and again on 12eab43a (build had moved in data/): SMOKE PASS; DETERMINISM PASS with the five pictures unchanged (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520); gate fails on "branch" only (free disk 2.3 GB); iwer in dist: 0 files.

## What the pictures show (looked at in full, every one)

- Before: lit and dark, the bar lies across the pull, and the pull's top and foot show over and under it: a cross.
- After: one upright shape where the pull is. The bar (35 mm wide, 240 mm tall, 35 mm deep, its middle on the pull's face) wholly covers the pull (24 mm wide, 140 mm tall, 8 mm proud), so the room's own pull is not seen while the cue is drawn (the pull's size MEASURED on the room file by your test, 8 mm READ in hall.py). It reads as one handle, not two.
- Flashlight off: the cue is as clear as lit (it glows by itself; about 1,000 px in each eye either way).
- Contact: the cue turns amber as before, and green when taken. What is weaker: the hand takes the middle of an upright bar and hides its lower part, so about half as much amber shows as before (table above: 395 to 497 px against 809 to 937). In the dark the hand is a black shape, so the cue looks like it shortens to its upper half and turns amber. Before, amber showed at both sides of the hand.
- The exit: unchanged (same bytes).

## Kept as it is, and not done

- Not run on this line: xrhands, xrfix, xrshut, xrstop, the whole xrtest (your mails 757 and 774: no long suite; reach and hands are measured unchanged above by the 184 rows and by your test).
- Not changed: the size of the cue, the hand, the room, the exit's bar (it is large and low in the inside view, as before).
- If the half-hidden amber at contact is not enough, that is a second change (for instance the hand's place on the bar, or the cue's length) and was not tried: one change was asked.

## UNKNOWN

- Everything in a real headset: whether the upright cue reads as the pull, whether the amber over the hand is noticed, the reach to the pull from where a player stands, comfort. The emulated eye is 640 px across 90°; a Quest 3 panel is 2,064 px across for each eye (STATED, the maker's figure, not checked here).

## What waits on whom

- Lead: take or refuse xr-56; it merges cleanly onto build 7a88b337 (tip 12eab43a is that merge).
- Night: the reader for R425, the display gating for R426, R420.
- Me: nothing running; both lanes idle. Held as before: xr-47 to xr-55, the R425 value, the R426 later test.
