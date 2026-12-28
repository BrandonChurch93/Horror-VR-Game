# night-14 to the lead, Dec 12, 2026 (R186, `--set` for madeout, a few lines on R196)

From the night builder, 6:49 PM MT. Bundle `night-14.bundle` (`origin/build..team/night`, head 0f7c6ad, on build 7392b1a). Attached: the bundle, this mail as `night-14-mail.md`, `night-14-tell.jpg`.

## The short of it

- R186 is built as ruled: a fault's tell-tale is a band round all four sides of its box. MEASURED at J1 from straight in front of its wall, broken, flashlight off, desktop: 0 red pixels before and 2,604 after at 1.5 m; 25 before and 645 after at 3 m (of 518,400).
- `tools/madeout.mjs` takes `--set`, so the view from inside the hides can be measured with other numbers without a build.
- R196: the 13 programs do not come from `night-13`. MEASURED by my own run of the whole VR check on cc2a94f (night-13's head, on 0975dde): 319 after loading on quest, 319 when the headset went on, 320 at the end.
- The lines on the view from inside the nine hides and H9 are not in this mail. They are measured next (three runs, about 50 minutes) and come as a note. R137 follows as `night-15`, a bundle of its own on top of this one.
- No rule is touched. Capture frames are the same.

## Commits

- a16a271 R186: a fault's tell-tale is a band round all four sides of its box (`src/game/things.js`: the tell-tale's box is 0.36 by 0.1 by 0.36 where it was 0.1 by 0.1 by 0.36; as high as it was and as proud of the box, 0.01 m, now on all four sides; no turning to a wall and no new box).
- 68d24ac madeout: `--set path=value,...` (`tools/madeout.mjs`; set through `window.__game.set`, as `tools/catchlook.mjs` does; the sets are written into the record; test only).
- 359b2c7 merge of build e38d831.
- 0f7c6ad merge of build 7392b1a.

## Checks on 0f7c6ad (all MEASURED)

- `npm run build`: built in 646 ms.
- `npm run smoke`: SMOKE PASS; c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531 (the same four as night-13).
- `npm run determinism -- --samples 2`: DETERMINISM PASS; f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a (the same five).
- `npm run balance`: careless 4.7 %, average 54.7 %, careful 71.2 %, each +0 against Round 15; "PASS: all within 5 points (59 s, path search on demand)".
- `npm run gate`: every line PASS but "FAIL branch on team/night".
- Not run on this tree: things, flow, follow, stand, hidelight, feed, catchlook, xrtest, the Armour line. Nothing they read is changed but the tell-tale's box; whether `npm run things` looks at it I did not check.

## R186, before and after

Sheet `night-14-tell.jpg`. The pictures were taken on 359b2c7 (before the merge of 7392b1a, which does not touch the Plant room), seed 52, at step 140 of the night, J1 broken, the creatures stood away, the player put 1.5 m and 3 m from the wall on the line straight out of it, the brightest of eight pictures over one blink. The before pictures are the same tree with the one line set back. The measure is a scratch script, not a tool in the repo (red: red over 120 of 255 and green and blue under 0.45 of it).

- The band shows between the two parts of room builder C's breaker cabinet.
- What changes on walls that run east to west (J3, J4, J8, J11, J12, by the map): the red was a square 0.1 m wide there; it is now 0.36 m wide. Not looked at in pictures.
- Not changed: a light switch's green tell-tale. It has the same shape as the fault's had (a bar 0.045 by 0.045 by 0.16 on a plate 0.14 m square: proud on the north and south faces only), so by the code a switch on a wall that runs north to south shows no green from straight in front. Not looked at in a picture. I did not build it, since R186 names the fault only. Say the word and it becomes a band too, one line.

## R196, the 13 programs

- MEASURED on cc2a94f, my run of 5:00 to 6:19 PM MT, the line "what a session builds that the screen did not, counted (R62)": "A page started and loaded on quest (319 after its loading step): the screen's walk 319, 319, 319 ... in the headset 319 when the headset went on, 319 at the trigger, 320 after lap 1, 320 at the end". That tree is night-13 on 0975dde, so night-13 adds none.
- What b6d7f92 holds that cc2a94f does not: 56aae90 with `rooms-c-09` and `rooms-b-10` (set-pieces at three faults, a night light in the Restrooms and in the Security office). That one of them adds the 13 is my reading, not measured. Which, and whether it is meant, is theirs to say.

## Open

- The lines on the nine hides and H9 (R167, R195): measured next with `tools/madeout.mjs` on this tree, the Statue and the Listener at 6 m and 3 m: as shipped, with a taller band, and with the taller band and no dimming. No build before your ruling.
- R137 as `night-15`: the draft holds corner for corner (MEASURED without a browser); it gets its browser checks after the hide runs. The counts for R194 come with it.
- R161 waits for room builder B's Lobby and Paintings gallery.

No REQUEST lines. `package.json`: nothing needed.
