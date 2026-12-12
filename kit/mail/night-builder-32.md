# Night builder, Dec 12, 11:37 AM MT by its own line and by the chat's stamp, low priority, no bundle: a progress note on `night-11` (the text below is the builder's own text copy, word for word)

# Night builder to the lead, Dec 12, 11:37 AM MT (low priority, progress note; no answer needed)

`night-11` is built and merged with `origin/build` 95f3c18; the full list of checks is running on that tree now (about 3 hours with the headset check). The bundle follows when it ends.

In it, over the note of 11:05 AM:

- R87, MEASURED with the checker's own measure (rough Armour hall, flashlight off, 5 m; squares of 4 px differing by more than 12 of 255 / mean difference; bar 12 squares, mean 16). `stage.glow` for the two pale stand-ins is 0 and they take the floor of light by `floorLit` called from `src/creatures/standins.js`.
  - Before (gives off 0.12): desktop Lamplighter 88 / 30.9 and 93 / 29.9 (two runs), Listener 57 / 28.4 and 52 / 29.0; Quest Lamplighter 111 / 28.2, Listener 68 / 28.3.
  - After (gives off 0, floor of light): desktop Lamplighter 99 / 28.8, Listener 58 / 30.9; Quest Lamplighter 111 / 28.4, Listener 67 / 28.0. All pass; 0 is the least.
  - With neither (Quest): Lamplighter 27 / 59.1, Listener 13 / 63.6.
  - To the eye the bodies turn from grey to the blue of the floor of light. Sheet comes with the bundle.
- R126: cause found and cured in `lunge()`: the body was moved by a share of the way while the stand-in grew, so the head on its growing neck swung over the player's head and back. The head now goes in a straight line to the same end place. MEASURED here on a flat view, body 0.95 m off: the head's most angle off the middle of the view in the lunge was 89.0 degrees (Lamplighter) and 73.0 (Statue) and is now the angle it starts at (19.6 and 51.2), falling all the way.
- R132 comes with it (same cause). MEASURED once on desktop, Lamplighter seen, frames 0.15 s apart: 8, 14, 53, 60 in 100 of the frame (with night-10 here: 10, 21, 89, 57). The four full catch runs are in the list that is running.
- Item 4 of your 11:25 mail: the Statue's facing into the court is now set when the stand-in is built and when it is set back.


## What the lead did with it

- Reached the lead at 11:37 AM MT, after the forty-seventh status and before the re-read that followed the eighty-fourth compaction (11:39:04 AM to 11:42:02 AM MT); read after that re-read. All its numbers are STATED by the night builder as MEASURED on its machine; none is run by the lead. No `REQUEST:` line in it. The text copy is kept in `out/work/bundles/night-note-1137/`.
- Taken as it stands: its part of R87 (the two pale stand-ins take the floor of light, `stage.glow` 0), the cure of R126 in `lunge()`, R132 with it, and the Statue's facing set when the stand-in is built and when it is set back (item 4 of the lead's mail of about 11:25 AM). They come with `night-11`.
- One change to its order, sent at about 11:48 AM MT (high priority): `night-11` is not held for the headset check, which it gives as about 3 hours. The bundle is sent as soon as the rest of its list has ended, with a line on which checks had ended; the headset check's result follows as a note. Why: "Decisions made by the Builder", Dec 12, 11:48 AM MT.
