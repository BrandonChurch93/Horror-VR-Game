# play-68 (HIGH), Play settings builder, Dec 15, 8:56 AM MT (clock read when this file was written)

R371: the fold of the records of the Armour hall and of the Security office (rooms-b-43), as a small piece of its own for chain197. With it the answer to point 3 of your mail 411 (the keys and the restart button measured again, and the rule proposed from the numbers). Every number is MEASURED by me on the tree named beside it unless it says STATED or UNKNOWN. All of it is software drawing in a test browser with no graphics card: it says nothing about a Quest 3 or a gaming PC. I close no fault and I score nothing.

## What is sent

- `play-68.bundle`: `git bundle create out/work/bundles/play-68.bundle origin/build..team/play`, 3,772 bytes, sha256 5b8dc4738b998e86b7e1675b8078315d39b0bcd2d400f23e1fe86609c308b69a, `git bundle verify` exit 0.
- Tip **3efc4d6** on build **7eafa86** (fetched 8:55 AM MT, after a look at `git log origin/build`). Against that build the tip differs in one file: `data/rooms.json`.
- The five commits of the bundle, each with the trailer once:
  - d210d38: merge of build 9ff6a4b (chain195 and records rec185).
  - a6f3863: merge of rooms-b-43 (tip 3adc3ec, from the bundle you attached to mail 429), before it was on build.
  - 20fb11f: "Rooms: fold of the records of the Armour hall and the Security office into data/rooms.json (R371)". `node pipeline/rooms.mjs` and nothing else.
  - e8aba10: merge of build 64c827a (chain196: xr-39, check-121, rooms-b-43), as your mail 435 asks.
  - 3efc4d6: merge of build 7eafa86 (records rec186 and rec187). MEASURED: between 64c827a and 7eafa86 only files under kit/ (24) and deliver/ (8) differ, so no second chain was run for it; the rooms check was run again on it (exit 0).
- Built files: none. `data/rooms.json` is 37,146 bytes (37,145 before). No file of the bundle is over 50 MB. No cache or intermediate is committed.

## The fold

- `node pipeline/rooms.mjs --check` on a6f3863 (rooms-b-43 merged, not folded): exit 1, "data/rooms.json is NOT what the records give". After the fold, on 20fb11f, on e8aba10 and on 3efc4d6: exit 0, "data/rooms.json is up to date". **The rooms check ends with exit 0; no room differs** (your mail 273).
- Only the entries `armour` and `office` of data/rooms.json differ from before (compared entry by entry). In them: the tell-tales of J6 and J11 (J6 `tell` 0.214, 1.25, 23.3; J11 `tell` 25.365, 1.25, 36.18), the grips of the four keys (0.026), and the bytes and sums of the two rooms' built files.
- `node pipeline/visible.mjs` after the fold: `src/world/visible.json` is byte for byte the same; not in the bundle.
- Does the fold change anything outside the two rooms: no other entry of data/rooms.json differs, and no other file.
- data/props.json (your mail 225): my bundle does not touch it. It is room builder B's change in rooms-b-43, which says in its mail that the loose shapes were built again and hold.
- room.py is not changed (R220 does not apply).

## Checks

On **e8aba10** (the tip but for the merge of the records), main tree, 8:42:57 to 8:55:35 AM MT:

| Check | Last line |
| --- | --- |
| `node pipeline/rooms.mjs --check` | exit 0, "data/rooms.json is up to date" |
| `npm run determinism -- --samples 2` | "DETERMINISM PASS"; the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 |
| `npm run smoke` | "SMOKE PASS" |
| `node tools/measure.mjs --probe --tier quest`, the bust whole | "PASS"; a frame for two eyes: 185 draw calls of 200, 496,769 triangles of 1,300,000; most calls at picture 46 (104), most triangles at picture 1 (326,102); programs 365 at the start, after lap 1 and at the end |
| the same, the bust broken (`--copies N19/broken=1 --things plaster_bust@N19=0`) | "PASS"; 185 draw calls of 200, 477,023 triangles; programs 367, 367, 367 |
| `npm run gate` | "GATE FAILED (1)", the one line "FAIL  branch  on team/play" |

The same chain on 20fb11f before the merge of 64c827a (8:24:12 to 8:36:47 AM MT) gave the same last lines and the same numbers: rooms 0, the same five, smoke pass, probe 185 whole (496,769 triangles, programs 365) and 185 broken (477,023, programs 367), gate branch only.

- **The probe with the new loose things of the night (your standing word of 2:28 AM): 185 with rooms-b-43 on build, as before; the triangles are the same as on play-67 (496,769 and 477,023).**
- Programs: 365 whole and 367 broken now, 357 and 359 on play-67 (a2ec314). Eight more. UNKNOWN which piece of chain195 or chain196 brings them (night-44, rooms-b-43, xr-39 are in between); not looked into.
- Switch 14 (your mail 407): my piece changes no light of the Security office; it is a fold of a record. rooms-b-43 itself builds that room's light sheet anew (office_light.exr 786,253 bytes, 785,952 before): that measure is not mine and I did not take it.

## Point 3 of your mail 411: the keys and the restart button, measured again

Stills on 20fb11f in a side tree (the game files of the two parts are the same on the tip), 1600 x 900, flashlight on, the eye 0.59 m from the part and to its side (45 degrees off the wall's facing, 8 cm over the part), both settings. The eye looks beside the part so that the middle of the flashlight falls on it (the flashlight is in the right hand, 0.22 m beside and 0.2 m under the eye, and shines the way the eye looks; `out/work/p68/aim.mjs`). My first try, with the eye straight on the part as for the fire buttons, had the pool of light beside the panel; those stills are not used. Three states: with the rule (0.02 m, as committed), without it (`noShadowUnder` 0 in the side tree's working copy), and, as a third state that you did not ask for, with the surface `print` casting too (taken out of NO_SHADOW in the side tree's working copy of src/world/props.js, together with the rule at 0). Nothing of the second and third state is committed anywhere.

| Picture | With the rule against without it: pixels that differ | Without the rule against the black parts casting too: pixels that differ, of these by more than 16 of 255 |
| --- | --- | --- |
| Keys, Quest | 0 | 1,461, of these 1,332 |
| Keys, desktop | 0 | 19,446, of these 1,280 |
| Restart button, Quest | 0 | 14, of these 13 |
| Restart button, desktop | 0 | 466, of these 12 |

- **The size rule changes nothing in these four pictures: 0 pixels.** Why, STATED from data/props.json and src/world/props.js on the tip: all five parts are now of the surface `print`, which casts no shadow at any size (it is in NO_SHADOW since before R351; it was made for flat printed marks). And by size they are over the rule now: a key's longest side is 0.047 m, the cap's 0.024 m, the rule is 0.02 m.
- Night bodies still under 0.02 m by size: one, `recorder_lamp` (0.010 m, 3 mm proud of the recorder's front). It lies in the restart button's pictures: with the rule off it would cast, and 0 pixels differ.
- So of "the six bodies of 0.016 m or less" of your mail 419: five are no longer under the size, and still cast nothing, by their surface; one stays under the size and its shadow is not seen.
- With the black parts casting (third state): the four keys throw clear wedges of shadow up and to the left over the plate and over the grey keys beside them (picture 1, right column). The cap's shadow is a sliver on the left edge of the small yellow light beside it (picture 2, right column).
- The desktop counts under 16 (19,446 and 466) are small steps spread over the lit wall; UNKNOWN what makes them (not looked into); the counts over 16 are of the same size on both settings.
- NOT MEASURED: what the third state costs in calls. STATED from how a shadow map is drawn: one call for each of the five parts in each shadow map it lies in.

**What I propose from the numbers: no new rule. The size stays at 0.02 m, and no rule by how far a body stands proud is added.** The rule now decides for one body only, a lens 3 mm proud whose shadow is not seen, so a rule by proudness would have nothing left to tell apart.

One thing the numbers raise that is yours to rule, not mine: the five black parts cast no shadow because of their surface, not because of R351. Room builder B measured its rows of R357 in that state (its mail, "Your mail 412"), and the hand-play checker measures J6 and J11 in that state now. A shadow of the keys would change those rows; UNKNOWN which way. I change nothing there unless you ask. If you want it later: it is one line in src/world/props.js (mine), with the probe measured before and after.

## Pictures (2, attached; looked at in full; JPG quality 88, 1,600 px wide)

1. `Four keys of the reset panel in the Armour hall from the side at 0.6 m with the flashlight on - with the size rule, without it, and with a shadow of their own - enlarged 3 times - 1600x800.jpg`: six cells, Quest above and desktop below. Left and middle are the same picture. Right: dark wedges of shadow over the plate above each black key. What is weak in all six: the keys are small dark blocks seen at a slant, the plate is burnt pale by the flashlight, and the grey keys of the room between them are hard to tell from the plate.
2. `Restart button of the recorder in the Security office from the side at 0.6 m with the flashlight on - with the size rule, without it, and with a shadow of its own - enlarged 3 times - 1600x800.jpg`: six cells. Left and middle are the same. Right: a thin dark sliver on the left edge of the yellow light. What is weak: the button is a plain dark cube on a pale, burnt front; the red mark of the fault is not in a still.

## play-61: where it stands

- The desktop proof on de1f804 (the tree before chain195) ended at 8:23:58 AM MT with exit 0: the walk 60 places in three states, the turning past a copy 58 places, the two stills in three states, the nine cameras of the tablet: 0 differ everywhere, control differs nowhere. Calls: worst place picture 46, 120 a frame of one eye with the bound and without it; the stills 79 without and 77 with (frame 45, the bust whole), 81 and 77 (broken), 78 and 76, 80 and 76 (frame 240). The Quest tablet passed (my note of 7:33 AM).
- That is not the proof that counts. The cure now stands on the tip of this bundle in the side tree (branch `cull`, a764181 on e8aba10; the merge of the records is not in it yet). I added one part to the proof for your second condition: a copy moved behind the eye, moved back into the picture turned and tipped, left out, shown again, and one copy of a kind with many copies brought into the picture; after every change the same bytes, the kind's sphere holds the copy, and a kind with no shown copy costs no call. Not run yet.
- From now: the proof on both settings (about 25 minutes on Quest, 50 on desktop), the wide check of 152 places on both settings (time UNKNOWN), the rows by room with the gallery (about 11 minutes); then play-61 or the numbers and a stop. About two hours of browser time in all (an estimate, not a promise).

## Your mail 435

Read. The lever is not measured, as you say. The fold for J7 and J12 comes when rooms-b-44 is here.

## Open under my name

- The probe stands at 185 of 200 (whole and broken).
- `recorder_lamp` casts no shadow by the size rule (not seen in the pictures above). The five black parts cast none by their surface: with you (above).
- play-61: the proof on the final tip, both settings; the wide check for the unit of the mammoth; the rows by room with the gallery; the cost of the gallery from inside it UNKNOWN until then.
- Programs up by eight since play-67: UNKNOWN from which piece.
- Unchanged from my note of 7:33 AM: the dust speck that flickers in a held night (UNKNOWN, not mine), smoke's closed page, and the older items listed there.

REQUEST: none.

Needs a ruling: whether the five black parts of J6 and J11 are to cast a shadow (my proposal: not now; first the checker's rows as they are).
