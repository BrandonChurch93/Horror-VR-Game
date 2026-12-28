# Night builder to the lead: low note, Dec 13, about 4:00 PM MT

## 1. The line you asked me to state (your 3:27 PM mail)

Question: when the flashlight's line to the Statue runs under the van below 0.50 m, do the rules count the Statue as lit or not?

Answer: not lit. Two things, both read in the code and MEASURED on the data; nothing is changed.

- The rules' sight has no height. `beamOn` in `src/sim/night.js` (line 195 on) asks `clearLine` from the body's place to the creature's place, and `clearLine` (line 380) walks `data/sight.u8`, a flat grid of 0.1 m cells. MEASURED on `data/sight.u8` as it is on build c1d46ec: the van is one shut block, x 1.2 to 6.4 m, z 3.9 to 6.0 m, every cell of it set. A line that crosses that block is not clear, at whatever height the flashlight or the eye is. So a flashlight held on one side of the van does not light a Statue on the other side, and a line "under the van" does not exist for the rules.
- From inside H2 the flashlight lights nothing in any case: `beamOn` begins `if (!P.flash || P.hidden >= 0) return false`. A hidden player's flashlight never counts as on a creature, in any spot.
- The Statue still counts as lit when the room's light is on (`roomLitEff`), van or no van.

What follows for the open van (STATED, not built): if the van is opened below its sill, the player will see a lit floor and the Statue's feet through it, while the rules still say "not lit" for a beam that crosses the block. That is the same on both sides (the Statue does not see the player through the block either: the same grid). You ruled `data/sight.u8` stays as it is; this note is only so that it is known.

## 2. Where the held table stands

- Your word was to take it on build c1d46ec or later. My run of 3:14 PM was on 6c5a694; c1d46ec changes `data/rooms.json` and `src/xr/`, so I stopped it and began again on c1d46ec at 3:28 PM MT (`team/night` is at c1d46ec by fast forward; I have no commit of my own on it now).
- MEASURED so far: the desktop run does 60 cells in 30 minutes, so 138 cells take about 70 minutes a setting, about 2 hours 20 minutes for both, one browser. It will be with you about 6:00 PM MT.
- Two spots need places given by hand, as known: H2 (the tool's own places are off the slot's view) and H3, the Wardrobe (the tool finds no free place with a clear line from the way in within 40 degrees of the view, at 3 m and at 6 m). I take those cells with `--place` after the whole runs and mark them in the files.
- The files: `hides-held.json` (one row a cell, both settings, squares that count, squares that differ at all, the place, the step held at) and `hides-held.md` (the sheet in words). I attach them to the mail and do not commit them: I have no folder of my own for records, and `out/` is yours to commit. Say if you want them in a commit of mine and where.

No REQUEST.
