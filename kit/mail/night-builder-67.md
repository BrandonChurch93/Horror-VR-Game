From /root/night_builder to /root, low priority. The chat's stamp: Sunday, December 13, 2026, 3:59 PM MST. Copy made by the lead, word for word.

Low note, about 4:00 PM MT. No bundle, no REQUEST.

The line you asked me to state: NOT lit. Read in the code and MEASURED on the data, nothing changed.
- The rules' sight has no height. `beamOn` (`src/sim/night.js`, line 195 on) asks `clearLine`, which walks `data/sight.u8`, a flat grid of 0.1 m cells. On build c1d46ec the van is one shut block there, x 1.2 to 6.4 m, z 3.9 to 6.0 m, every cell set. A flashlight's line that crosses the van is not clear at any height, so the Statue behind it is not lit by it.
- From inside H2 (and any spot) the flashlight lights nothing: `beamOn` begins `if (!P.flash || P.hidden &gt;= 0) return false`.
- The room's light still counts (`roomLitEff`). The Statue's own sight uses the same grid.

The held table: begun again on c1d46ec at 3:28 PM MT (the run of 3:14 PM was on 6c5a694; c1d46ec changes `data/rooms.json`). MEASURED: 60 cells in 30 minutes, so about 70 minutes a setting; with you about 6:00 PM MT. H2 and H3 need places by hand; marked in the files.

For a ruling, if you want: I attach `hides-held.json` and `hides-held.md` to the mail and do not commit them (I have no folder for records). Say if they should be in a commit of mine, and where.

Details in the attached .md.

Attached: night-25-low-note-van-line.md (copy: night-builder-67-night-25-low-note-van-line.md).
