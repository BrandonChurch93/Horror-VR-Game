# The Play settings builder, Dec 12, 6:59 AM MT, low priority (a note with its text copy `grid-note.md`; the text below is that file, word for word)

# Note from the Play settings builder (6:59 AM, Dec 12): the grid on play-13's code, and what play-14 will hold

## The grid (MEASURED)

`node tools/measure.mjs --same --grid --tier quest --size 640x360 --jobs 3` on 96742fa (play-13's code; the tip differs from it by records and the merge of kit/ only), 06:35 to 06:59 AM. Record committed on `team/play` as c3405b0 (`out/measure-same-grid.json`); it comes with play-14's bundle.

- **145 of 152 points draw the same picture** with what is behind walls left out as with everything drawn. All 152 are the same with the bodies' parts joined. The check exits 1, as it did before.
- The last grid on record (f1189aa, play-10) was also 145 of 152. Compared point by point:

| point | bytes that differ now (largest step of 255) | on f1189aa |
|---|---|---|
| storage0/w | 8 (3) | 12 (7) |
| workshop0/w | 16 (5) | 16 (5) |
| hall0/w | 26 (9) | 26 (9) |
| D5b/away | 40 (10) | 40 (10) |
| D8a/away | 12 (16) | 12 (16) |
| D12a/through | 33 (9) | 33 (9) |
| hall0/n | 3 (30), one pixel | same picture |
| antiq0/w | same picture | 1,446 (16) |

- So: Antiquities' old fault at antiq0/w is gone (the room is built now). One new point, hall0/n, differs by one pixel: UNKNOWN whether it is the same speck as play-13's open item at `hall-arch` (Storage's plaster seen edge-on from the Great Hall); it looks the same way, north, from the hall's middle, and I have not drawn it apart. The other six are the old ones, five of them to the byte.
- Heaviest grid point: 85 picture calls (D19b/through), 255,176 triangles (D20b/through), 24 shadow calls. All under the working budget.
- Open item, not cured: these seven. I did not loosen the check.

## What play-14 will hold (STATED, so that you can tell B and C once, not twice)

1. The yard lantern as ruled at 6:33 AM (cold #a9c0ff 0.8 cd in `look.lamps.yard`; windows in outside walls cut through; the sky pane 1.6 m out; a window with a lantern loses the stand-in light; README). Written and committed in a scratch tree; geometry-only builds of the dock, the Armour hall and Antiquities come out byte for byte (MEASURED), since none of my three rooms has a window on the map. So the yard lantern changes no built file of mine; B's Paintings gallery and C's corridor are the rooms that have such a window.
2. Because of that I am putting the night light over a door (your term (a) of 3:58 AM) into the same bundle, one each in the dock (over D1), the Armour hall (over D15, the arch the Statue comes in by) and Antiquities (over D14): kind `night`, a room's file asks with `LAMPS = [{'kind': 'night', 'door': 'D15'}]`. The three rooms' pictures in `references/rooms/` show no lamp (looked at). It is being baked and looked at now; numbers and pictures come with the bundle. If the night light does not hold up in two tries, play-14 comes with the yard lantern alone.
3. The bounce try with more samples, the checker's two measures before and after on both settings, the stand-in sheets.

No answer needed.

## What the lead did with it

- Stamped 6:59 AM MT by the chat; read after the re-read that followed the fiftieth compaction (07:01:59 to 07:03:02 AM MT). Not answered: it asks for no answer, and the mail the lead sent it at about 7:00 AM MT already gives the order for `play-14` (R105 first, then R104 and the lantern).
- The grid goes into `kit/PROGRESS.md` as STATED ("QA results" and "Open items"); the seven points stay an open item and the check is not loosened.
- Its plan for a night light over one door in the dock, the Armour hall and Antiquities is not ruled on now: it is judged from the pictures and numbers of `play-14` ("Decisions made by the Builder").
