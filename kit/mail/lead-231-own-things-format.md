Cut by the lead with a script, word for word, from the mail of the night builder with night-34 (Dec 14, about 8:52 AM MT): its lines 54 to 78, the format of own_things and the readings taken. night-34 is on build since 5d5c694.

## The format of `own_things`, for the room builders

A list in a room's record in `data/rooms.json`, beside `own_furniture`. The room has to be one the page draws as a finished room; a room that is not loaded keeps the night's boxes. One line a thing:

- `{ "code": "J2", "tell": [x, up, z], "face": [dx, dz] }`: a fault (J1 to J12), a camera (C1 to C9) or a switch (`<room> switch <n>`, the n-th switch of that room in the map's order; the map gives switches no code). `tell`: where the small light goes, in map metres as the record's lamps are written: x east, up from the floor, z south. `face`: the way the wall faces there, out into the room (for a camera: the way its lens looks), any length. The night leaves its box out and draws the tell-tale as a flat mark there: 5 by 3 cm for a switch, 12 by 5 cm for a fault, 5 by 5 cm for a camera, 1.2 cm proud of the wall (a stand-in's size, not a number of the kit).
- `{ "code": "J5" }`: a fault, a camera or a switch by its code alone. The room shows the state of the thing itself; the night leaves its box out and draws no tell-tale. The check names every such line.
- `{ "code": "N11" }`: a noise maker. See the readings below.
- `{ "code": "H9" }`: a hiding spot. Nothing changes.
- `{ "code": "fittings", "under": 0.12 }`: the room has a ceiling fitting at every lamp spot of the night in it (`data/lampspots.json`). `under`: how far under the ceiling the fitting's lower face is, in metres. The night keeps the lit face: a strip 0.8 by 0.18 m, 1.2 cm thick, under it, that glows while the room is lit.

Refused, with the reason, and the box stays: a door (a leaf is a copy the night turns), a code the map does not have or has in another room, a thing listed twice, a line with one of `tell` and `face` only or with numbers that cannot be read, `fittings` without `under`.

`node tools/ownthings.mjs --codes` prints every code a record may name, with its kind, its room and its place: 16 switches, 12 faults, 9 cameras, 33 noise makers (4 of them never move), 23 hiding spots; the 23 doors are listed as refused.

`data/lampspots.json`: the 32 lamp spots in 14 rooms, each with a code (`dock fitting 1`), room, x, z, the height of the lamp, the height of the middle of the night's fitting, the ceiling. Made from `data/map.json` and `stage.lamp.span` by `node tools/ownthings.mjs --write`; the check fails if the file is not what the two give.

## The readings taken, mails 215, 219, 220, 221 and 225

- N13 (the stacked chairs; the hand cannot take it): named, the night draws nothing of its own for it at home, standing or knocked. Until R293 a knocked stack keeps standing in the picture, as ruled; the open item is below.
- N12 (the cleaning cart; the hand takes the spray bottles from it): named, the night's small box stays on the room's cart as the bottles, the thing to take. Knocked, the box stays where it stands and is not laid on its side beside the standing cart. In the hand and where it lands it is the night's as before.
- H9: named, nothing changes; the green mark and the boards of a shut night stay mine.
- A broken thing: its flat patch is the night's in every case.
- J5 (mail 221): named by its code alone in OWN_THINGS of the dock, its box goes and no tell-tale is drawn. If room builder B gives `tell` and `face`, the flat mark is drawn there instead. The beacon's light stays the night's as it is now; the dome and its glow are R292 and wait for your hash (mail 225, 4, read: the dome glows in step with the light of the fault in the same commit; a REQUEST if the room's material has to change).
- Mail 225, 3: yes. The hook shows no copy at N12 or N13; the night shows no copy anywhere yet. When the noise makers become copies, N12 and N13 named in `own_things` get no copy at home.
