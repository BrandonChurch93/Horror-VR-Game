# R425, H19: the handoff I propose, before any change

VR builder, Dec 17, 2026, Mountain Time. Asked for in the lead's mail 746. Nothing is changed for R425 in any branch of mine. This is a proposal to be agreed with Night through the lead.

Labels: MEASURED (a program gave the number), READ (seen in a source file), WORKED OUT (arithmetic on READ numbers), STATED (said by somebody else, or by me without a measurement), UNKNOWN.

## The short of it

- Value: one number in metres for the spot H19, from 0 to 0.20, or nothing. It is how far west the inner hem of the west half is from where it hangs.
- Owner of the value: VR (`src/xr/way.js`, `src/xr/input.js`, `src/xr/index.js`). Owner of the cloth that follows it: Night (`src/game/things.js`, `src/game/input.js`, `src/game/game.js`).
- Order: agree the field; Night's reading of it first (it does nothing while no source gives the field); then VR's value together with the held H19 trial and C's grip line; the lead pairs them.

## Where the cloth is now

WORKED OUT from build 4b8b1074, `data/map.json` (the spot H19, the piece `alcove`) and `src/game/things.js` lines 111 to 114, by a short Node script:

| | West half | East half |
|---|---|---|
| Outer end, x | 46.50 m | 48.70 m |
| Inner end (the hem), x | 47.24 m | 47.96 m |
| Width | 0.74 m | 0.74 m |
| Middle, x | 46.87 m | 48.33 m |

- The opening between the halves is 0.72 m. The spot's middle line is x 47.60 m.
- The cloth is 0.06 m thick, its middle at z 38.84 m, its faces at z 38.81 and 38.87 m. It is 2.46 m tall.
- The grip from mail 695, [47.24, 1.05, 38.81], is on the west half's inner end, on its face toward the way in. It is 0.36 m from the middle line.
- The two middles agree with what the emulator run of the H19 trial gave (46.87 and 48.33, MEASURED then).

## What the hand's pull does now, release included

READ in `src/xr/way.js` and `src/xr/numbers.js` at 599faf4 (the held H19 trial). STATED by the lead on that commit: a 195 mm pull returned with no entry, a 200 mm pull made one use, 30 mm more was clamped.

- While the hand holds: the distance is the hand's place measured west from x 47.24, held between 0 and 0.20 m. It is set once a body step, 60 times a second.
- Let go before the end (the grip opens, or the hand is more than 0.30 m off the way): it falls back at 0.5 m a second (0.20 m in 0.4 s), once a picture. From 0.195 m that is 0.39 s (WORKED OUT).
- At 0.20 m: one use, once. The distance stays 0.20 m while the grip stays closed.
- When the body starts to go in, the edge is dropped at once. The bar is gone in one picture, from 0.20 m, with no fall. The picture is cut to black at that same moment, and comes up again in 0.3 s (READ, `src/xr/index.js` 297 to 303).
- When the body turns away from the spot while the hand holds or the edge falls back, the edge is dropped at once as well.

So a cloth that only copied today's number would jump by up to 0.20 m in one picture in the last two cases.

## The value I propose

`pull(code)`, one more optional field on the source VR gives the game, beside `atEdge` and `byHand`. Night picks the name if this one is poor.

- It answers a number of metres, 0 to 0.20, for H19 on a night its curtain hangs and the headset is on. It answers `null` in every other case, and for every other code.
- Rising: as now, with the hand, clamped at 0.20 m (`XR.way.pull`, not changed).
- Falling: after the hand lets go, after the one use, and after the body turns away, it falls at the same 0.5 m a second to 0. It does not jump.
- `null` at once, with no fall: out of the headset, the session ended, the hand's way switched off (`?xrway=0`), the curtain away for the night, a new night or a reset.
- Read by Night once a picture. In my loop the value for a picture is settled before the game does its own work for that picture, so the hem and the bar stand at the same place in the same picture (READ at 599faf4: the game's `frame` is called at line 287 of `src/xr/index.js` and my `way.frame`, which makes the fall, at line 320, so the fall has to move ahead of it; that file is mine).
- The keyboard source gives no such field, so the keyboard path is as it is.

What it changes at the cloth, for Night (WORKED OUT):

| Pull | West half inner end, x | Width | Middle, x | Opening |
|---|---|---|---|---|
| 0 | 47.24 m | 0.74 m | 46.87 m | 0.72 m |
| 0.10 m | 47.14 m | 0.64 m | 46.82 m | 0.82 m |
| 0.195 m | 47.045 m | 0.545 m | 46.7725 m | 0.915 m |
| 0.20 m | 47.04 m | 0.54 m | 46.77 m | 0.92 m |

The outer end stays at x 46.50 m. The east half is not touched. How the half is drawn narrower (one box made narrower, or gathered) is Night's choice.

What it does not change: no second cloth, no change to focus, reach (0.35 m), the 0.20 m of the pull, the bar the hand takes, the way out, or the game's one use.

## One point for the lead to rule on

Mail 747 to Night says to clear the shown pull away from focus. I propose a fall of at most 0.4 s there in place of a jump, and `null` only for the cases listed above. If a jump to nothing is wanted at loss of focus, it is one line less on my side. Say which.

## Owners

| Part | Owner | Files |
|---|---|---|
| The value, its fall, its clearing, the bar | VR | `src/xr/way.js`, `src/xr/input.js`, `src/xr/index.js` |
| Reading the field; the west half drawn by it | Night | `src/game/input.js`, `src/game/game.js`, `src/game/things.js` |
| The one grip line for H19 | Room builder C | `data/rooms/paintings.json`, by his room file |
| Folding it into the list the game reads | Play | `data/rooms.json` |
| The paired check | Lead | `tools/lib/curtain-motion-check.mjs` |

## Order

1. The lead and Night agree the field: name, metres, `null`, and the ruling above.
2. Night's reading of the field goes first. Alone it changes nothing, since no source gives the field yet.
3. VR's value, on top of the held H19 trial (599faf4). Alone it changes nothing either, since nobody reads it. I can check it without Night: the number against the hand, the fall, each clearing.
4. The lead pairs both with C's grip line in a trial tree, and runs his check without `--stationary`.
5. One emulator run of mine on the pair: both hands, a 195 mm pull let go, a full pull, the body turned away mid-pull, the controller lost, the way out, a reset, the curtain away, both eyes, and the keyboard path. Expected about 25 minutes; not started.
6. To build only as a pair, with C's line. The H19 trial alone, with a grip that moves and a cloth that does not, stays out, as ruled.

## The placement I used from C, against the room's own entry

Asked in mail 746. Checked before any paired trial.

- MEASURED on build 4b8b1074: neither `data/rooms/paintings.json` (the room's record, C's) nor `data/rooms.json` (the folded list the game reads, Play's) has a line for H19. The paintings room's own things hold J8 only.
- MEASURED in my trial tree (142fdef, a TRIAL, never sent): I put the line `{ "code": "H19", "grip": [47.24, 1.05, 38.81] }` by hand into the folded list `data/rooms.json`, first in the paintings room's own things. I did not touch the room's record. `node pipeline/rooms.mjs --check` exits 1 there: "data/rooms.json is NOT what the records give".
- So my placement differs from a real room entry in two ways: the file (the folded list alone, where a real entry comes from the room's record and Play's fold), and the place in the list (first; a real one stands where the record has it). A real fold would remove my line.
- The three numbers are the ones in mail 695. STATED by the lead's check: C's line holds the same three numbers and only the keys `code` and `grip`. C's commit a5411ee is not in my clone, so I have not read it myself: UNKNOWN to me.
- READ: my file finds a grip by its code, so the place in the list changes nothing for the hand.
- For a paired trial: take C's own record and Play's fold, not my line. My trial tree stays unsent.

## What stays UNKNOWN

- Whether a real arm reaches the hem, 0.36 m off the middle line, from where a player stands. No reach change is proposed.
- How the cloth looks to a real eye as it follows, and whether a step of 60 a second under a hand drawn at the headset's own rate shows. WORKED OUT only: at a hand speed of 0.5 m a second one step is about 8 mm.
- Everything in a real headset.

## Waits on whom

- Lead: the ruling on fall or jump at loss of focus; passing this to Night.
- Night: his design note for the reading side.
- Me: no R425 change until the field is agreed.
