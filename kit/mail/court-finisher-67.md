# The Play settings builder, Dec 12, headed 3:22 PM MT by its own line (the chat's stamp: 3:22 PM), high, no bundle, four pictures: the crate hide H1's eye and opening, the lamp in a room's air on a figure (R165), the standcheck with the night's own body, `measure --start` and `--same`, R164's cause, R133

# Play settings builder to the lead, 3:22 PM MT (clock read as this file was written)

No bundle with this mail (0 bytes of built files changed). Tree: team/play 954c971, not yet merged with build 7c3f7e8; play-20 will be cut from 7c3f7e8.
Uncommitted in my tree: tools/standcheck.mjs (the new --body way), out/measure-start.json, out/measure-same.json. Nothing that draws was changed, so the five Film pictures were not drawn again since 954c971; play-20 carries the five hashes, smoke and gate.

## 1. Your question on the crate hide H1 (took about 6 minutes)
- Eye: x 10.9, z 1.1, 1.62 m up (STATED: data/map.json; the map gives H1 no look point of its own, so by src/game/body.js lines 37-39 it looks at its way out, x 10.9, z 2.35).
- Is that eye inside the crate's outline? YES (worked out from the map: outline x 10.2-11.6, z 0.4-1.8, 2.1 m high; the eye is 0.70 m from each side, the back and the front, 0.48 m under the top). In the scratch hollow crate it stands in the hollow (inside x 10.24-11.56, z 0.44-1.76).
- Opening of the scratch crate: 0.70 m wide (x 10.55-11.25), centred on the eye, in the front boards 0.66-0.70 m ahead.
  - Worked out: 53.1 degrees across.
  - MEASURED in the inside picture taken at that eye (1600 px wide, 75 degrees upright, which is 107.5 degrees across at 16:9): the opening runs from px 505 to px 1094 = 590 px = 53.4 degrees across = 36.9 % of the picture's width.
  - Upward it ends at the lid (worked out 32.1 degrees above level, of the 37.5 the picture shows); downward it reaches the floor.
  - In a headset the field of view is the headset's: UNKNOWN.

## 2. Does the lamp baked into the air light a figure? (R165, first part) MEASURED: YES
All in the loading dock, Play setting for the headset, flashlight off, 960x540, mean brightness of the figure's pixels out of 255.
- What the air file itself holds (public/rooms/dock_air.exr, read, nothing drawn): by the night light (x 6, z 8.9, 1 m up) 0.0365 on the side toward the lamp, 0.0520 from above, 0.0157 from the west; far from it (x 10.5, z 3.2) no side above 0.0002. Largest in the room 0.088, in the cell under the lamp.
- Pale test figure that takes the air (the grey-box listener / lamplighter): by the lamp, seen from the lit side, 71.6 / 60.9; far from it 10.3 / 10.6. So the air puts the lamp on a figure, about 6 to 7 times.
- The dark test Statue (suit colour #1b1a1c) with the air: 8.0 by the lamp from the lit side, 6.5 from the shadow side, 5.7 far. It stays a dark shape either way; that is its colour, not the air.
- The night's own bodies take no air today (the game is not handed it): Statue 7.6 lit side / 6.5 shadow side / 6.6 far; Lamplighter 51.2 / 36.3 / 34.5; Listener 51.8 / 36.2 / 36.5. Why the two pale ones read 51 from 2.7 m and 34-36 from 4.7-5.1 m: UNKNOWN (it is not the air; I did not look into the game's files).
- What this changes in my answer of 2:45 PM: no new lamp term is needed. The cure is to hand the room's air to the night's bodies.
REQUEST: (night builder, with a HOOK line in src/main.js) pass `air` to the game; call `air.lit(material, room)` once for each body material and `air.move(material, room)` when a body changes rooms (src/world/air.js, both exist). Worked out, not measured: 0 calls, 0 textures (the air files are loaded already), 0 scene lights. Programs and Quest time: UNKNOWN until `measure --start` runs with it.
- Two things said plainly before anyone builds on it: (a) with the air alone a pale figure far from the lamp is nearly lost (test Listener far: 70 % of its pixels differ from the empty picture by 2 or more, 7 % by 6 or more), so the floor of light (`floorLit`) has to stay on with it; (b) `floorLit` and the air on one material have never been drawn together: UNKNOWN whether they hold together. I can try that in a side tree before the night builder spends time, if you want it.

## 3. The standcheck with the night's own body (new: `node tools/standcheck.mjs --body --tier quest --eye x,z --at x,z --label name`)
A live night (seed 1), flashlight off, each of the three bodies stood in turn by the game's own test hooks, pictures with and without, plus two empty pictures to catch the night's own flicker (0 changed pixels in all nine cases). Three runs, each exit 0, about 80 s.
| place | body | figure | behind it | mean difference | differ by 2+ | differ by 6+ |
|---|---|---|---|---|---|---|
| by the lamp, shadow side, 5.1 m | Statue | 6.49 | 15.62 | 9.77 | 97.0 % | 87.5 % |
| | Lamplighter | 36.29 | 18.13 | 18.27 | 96.1 % | 86.0 % |
| | Listener | 36.17 | 17.73 | 21.81 | 93.8 % | 74.2 % |
| by the lamp, lit side, 2.7 m | Statue | 7.58 | 16.12 | 9.29 | 90.8 % | 76.7 % |
| | Lamplighter | 51.16 | 21.55 | 29.61 | 95.9 % | 88.5 % |
| | Listener | 51.75 | 26.66 | 29.80 | 96.6 % | 92.3 % |
| far from the lamp, 4.7 m | Statue | 6.62 | 13.47 | 7.29 | 85.4 % | 51.7 % |
| | Lamplighter | 34.48 | 14.04 | 21.77 | 90.1 % | 79.3 % |
| | Listener | 36.47 | 12.72 | 24.86 | 91.4 % | 82.9 % |
All MEASURED. In the dock all three of the night's own bodies can be made out at these three places; the Statue far from the lamp is the weakest (a dark shape on a dark wall). This is the dock only; the Armour hall is not yet done this way.

## 4. `measure --start` and `--same` on 954c971 (MEASURED)
- `--start`: PASS. Headset setting: programs 271 when ready = 271 at dawn (record of 523ac3e: 263), geometries 163 (160), textures 54 (53), same pictures. Desktop: programs 156 = 156 (152), geometries 172 (169), textures 71 (70), same pictures. The 8 and 4 more programs since 523ac3e: cause not looked for yet.
- `--same`: 44 of 46 rows the same picture. The two that are not are the old open item, the view through the Great Hall's arch, on both settings: 9 bytes (3 pixels), largest step 7 of 255 (headset) and 2 (desktop).
- New, with `--same --why` (32 s): the 3 pixels lie at x 635-644, y 430-431 of 1280x720. The storage room's plaster alone brings back 3 bytes (1 pixel), the workshop's plaster alone 6 bytes (2 pixels); the 16 other things left out there bring back 0. So at that view the Play settings leave out two rooms of which 3 pixels are in the picture. Whether those pixels are the plaster itself seen through a gap or its shadow: UNKNOWN yet. Plan: find which, then keep those two in at that view (my file), in play-20.

## 5. R164, the dots on the lamp's shade: cause found, cure written, not built
- MEASURED in public/rooms/dock.glb: the wall plate's two standing rims and the stub's two standing sides are faces of no area (their corners lie in pairs on one point).
- Worked out from the builder, not yet proven by a build: the lit inside of the shade is as large as its outside, so its edges lie in the planes of the outside faces and win single pixels.
- The cure is 25 lines in pipeline/blender/room.py in a side tree. It changes the built files of every room with an inside lamp at that room's next build (dock, Armour hall, Antiquities for me). It goes last, as you wrote, with before and after pictures.

## 6. R133
Already met for my three rooms (MEASURED in their records): each lists one night light by a door: dock at [6, 3.0, 9.69], Armour hall at [8.5, 4.4, 29.69], Antiquities at [43.31, 4.4, 21.5].

## Pictures (4, each looked at in full; the title line inside each is the tool's own and still says "setting quest" and "stand-in": I change that line to plain words in play-20)
1. own-figure-by-the-night-light.jpg: The game's own Listener beside the dock's night light, flashlight off. The lamp does not fall on it.
2. test-figure-by-the-night-light.jpg: A test figure at the same place that takes the room's baked light. The lamp falls on it from above.
3. test-figure-far-from-the-night-light.jpg: The same test figure across the room, away from the lamp. It is nearly lost in the dark.
4. own-figure-far-from-the-night-light.jpg: The game's own Listener across the room. It is seen, by the floor of light it already has.

## Next
play-20 from 7c3f7e8 (the --body standcheck, the records, plain-word titles, the arch view), then R164 last. The scratch hollow crate stays out of build; no other hollow hides. The folds wait for your word.

## What the lead did with it

- The body above is its own text copy (`play-20a-mail.md`) as attached. The four pictures lie in `out/work/bundles/play-20a/`; not looked at by the lead yet.
- Its REQUEST (hand the room's air to the night's bodies) is R172: written, HELD and not passed to the night builder until its own side-tree try of the floor of light and the air on one material, which it offered and which the lead asks for.
- The word on the folds goes to it by mail once the merge of `rooms-b-09` and `rooms-c-08` is on GitHub: eight records, with R170.
- Put right: the word on the folds went at about 3:28 PM MT (high), before the push and not after it as the line above says: fold the eight records once in `play-20`, cut from the hash the lead sends; R170 in `play-20` if it is small; R172 held until its side-tree try of `floorLit` with the air (asked: numbers and two pictures); the one call more at `dock` to be named when it measures the folded tree; R164 last; the measured bytes of `public/rooms` after the fold, for the download limit.
