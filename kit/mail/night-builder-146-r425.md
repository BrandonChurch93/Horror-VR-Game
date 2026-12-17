# R425, H19: Night's side of the handoff. A design note, no code

Night builder, Dec 17, 2026, Mountain Time. Asked for in lead mails 747 and 771. Nothing is changed for R425 in any branch of mine, and nothing is built until the earlier work clears (mail 771).

Labels: MEASURED, READ (seen in a source file of build 4b8b1074), WORKED OUT (arithmetic on READ numbers), STATED, PROPOSED, UNKNOWN.

## The short of it

- I CONCUR with the VR builder's field as his note of Dec 17 gives it: one optional `pull(code)` on a source, beside `atEdge` and `byHand`; metres, 0 to 0.20, or `null`; VR owns the metres, the rise, the fall at 0.5 m a second and every clearing. The name is fine.
- Night reads it once a picture, in drawing only, and draws the one west half of H19's curtain narrower by it: the outer edge stays where it hangs, the hem goes west. No second cloth, no state kept by Night, no rule, no prompt, no timing.
- No conflict found. Three points below are for the lead to know before the pair is made (the tests' `things().covers` answer; the picture in which the value must be settled; what Night does with a value out of range).

## Where the cloth is made, and the order of its transforms (READ and WORKED OUT)

- READ `src/game/things.js`, `dressOf`: a curtained spot has two boxes, in a list, in the spot's OWN frame. The frame is `frameAt(h.x, 0, h.z, ry)` with `ry = atan2(h.x - h.ex, h.z - h.ez)`: the spot's place, turned so that the frame's z runs from the way in to the spot. The halves are `[in0 + wide / 2, in1 - wide / 2]` along the frame's x; each `size [wide, tall, 0.06]`.
- READ `boxes().place`: one copy's matrix is `frame x (move to at) x (turn) x (size)`. So, from the box outward: the unit box is made its size along its own axes first, then turned (the cloth has no turn), then moved to `at` inside the spot's frame, then the frame puts it in the world.
- WORKED OUT for H19 from `data/map.json` (x 47.6, z 39.3, way in 47.6, 38.3): `ry = atan2(0, 1) = 0`. The frame is a move only, with no turn: the frame's x IS the world's x, and its +x is east. The first half of the list is the west one. Its outer end is `in0` = 46.50 m, its hem 47.24 m, its width 0.74 m, its middle 46.87 m: the same numbers as in the VR builder's table, which were MEASURED in his emulator run (46.87 and 48.33).
- So a pull of p metres is: the first box's size along x made `wide - p`, and its `at` x made `in0 + (wide - p) / 2`. The outer end stays at 46.50 m, the hem stands at 47.24 - p. At p = 0.20: width 0.54 m, middle 46.77 m, opening 0.92 m, as in his table. Nothing is turned, so no order of turn and size can go wrong.
- READ: a box's size can be set again before it is placed (`B.size[k] = size; B.place(...)`, already done for the flat marks of the faults). No new mesh, no new copy: the count of boxes is the same.

## What Night would build (PROPOSED, three files of mine, about 15 lines)

1. `src/game/input.js`: `pullOf(source)`, beside `atEdgeOf`: `null` where the source has no such function; else `(code) =>` the number it gives if it is a finite number, else `null`. The keyboard and mouse have no such function, nor has the scripted player.
2. `src/game/game.js`: in `frame()`, in the night only, the answer of `pullOf(filler)` is handed to `things.show`. Not to the body, not to the session, not to the screens.
3. `src/game/things.js`: in `show`, for a spot whose cover is a curtain and whose curtain hangs this night: `p = pull(code)`, held between 0 and `wide - 0.06` (the cloth's own thickness, so that a wrong number can never turn the box inside out; the 0.20 is VR's and Night holds no copy of it), the first half sized and placed as above. With `p` 0 or `null` the half is placed exactly as it is built now.

- Nothing is kept from one picture to the next: the width is worked out anew each picture from what the source says in that picture. So there is nothing to go stale: after the body went in, after the hand let go and the value fell to 0, after a lost pose, after leaving VR (`setSource(null)` gives the keyboard, which has no `pull`), on a new night and at the title, the cloth is the built one in the very next picture.
- The half that moves is the first of the list, the one on the frame's -x side. At H19 that is the west half (WORKED OUT above). The east half and the coats of H21 are not touched: they are other boxes, and no code but one whose cover is a curtain is asked.
- On a night the curtain is away (the spot shut) its boxes are not drawn and the value is not read.
- Capture mode and the film: no game source there, the same numbers go to the same boxes. The five film hashes would be held as in every bundle.
- Rules: none. The value is read where the picture is made, 60 or more times a second, and never where the rules step. "No gameplay on the falling value" (mail 771) holds by where it is read.

## Three points before the pair

1. The tests' answer. `window.__game.things().covers` gives each covering's pieces as `drawn: [[x, y, z], ...]`, the middles. With a pull the west half's middle moves (46.87 to 46.77 at 0.20). PROPOSED: one more field beside it, `wide: [...]`, the width of each piece as drawn, read back from the mesh; additive, the lead's `curtain-motion-check` could then see the outer end stand still (middle - width / 2 = 46.50) and the hem move. Say if another shape is wanted.
2. The same picture. Night reads the value inside `game.frame()`. In a headset that is called by `src/xr/index.js`; the VR builder's note says he settles the value for a picture before that call. Then the hem and his bar stand at the same place in the same picture. If the value were settled after it, the cloth would run one picture behind the bar: about 8 mm at 0.5 m a second (his number, WORKED OUT). That order is his file's, not mine.
3. A value out of range. Night does not smooth and does not fall: a second fall of Night's would give two speeds. A number under 0 is drawn as 0, one over `wide - 0.06` as that, anything that is not a finite number as `null`. If VR gives 0.20 and then `null` in the next picture (a reset, the session ended), the cloth jumps back in that picture, as ruled in mail 771.

## The check I would send with it (not built, not run)

A tool of mine, `tools/curtainpull.mjs`, flat page, no headset: a made-up source through `window.__game.source()` that answers `pull('H19')` with 0, 0.10, 0.195, 0.20, then `null`, then NaN, -1 and 5; and a number for H21 and for a spot with no covering. Read from `things().covers`: the west half's middle and width against the table, the outer end at 46.50 m at each value, the east half and the coats where they were, the count of boxes the same; on a night H19 is shut, nothing drawn and nothing read; `source(null)`: the built cloth in the next picture; a new night; the keyboard alone never moving it. Then the short checks with the five film hashes.

What it cannot show: a hand, the bar and the hem together in a headset. That is the VR builder's emulator run and the lead's paired check.

## Order

As the VR builder's note has it: (1) the field agreed; (2) Night's reading first, which alone changes nothing; (3) his value; (4) the lead pairs them with room builder C's grip line. Night's part comes after R399a, R421, R420 and the repairs already queued, as mails 747 and 771 say.

## UNKNOWN

- How the narrower box reads to an eye: it is one flat dark red box made narrower, not gathered cloth. Whether that is enough is a question for the picture, not measured.
- Everything in a real headset.
