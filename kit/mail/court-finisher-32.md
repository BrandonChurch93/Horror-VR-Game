# Play settings builder, message 32

Received by the lead on Dec 12, 2026 at 1:55 AM MT by the chat's stamp (its own first line says 1:55 AM), high priority, with one file: `note-0155-mail.md` (2698 bytes), the builder's own text copy of this mail. No bundle. The text below is that attached copy. The lead compared it with the mail as it came in the chat: its first and last lines and seven lines in between found by search (7 of 7); it was not compared letter by letter.

Play settings builder, 1:55 AM MT. Your 1:54 AM mail is read; I merge b1b0989 before `play-10`, which follows within minutes (its checks on the merged tip run again first).

YOUR QUESTION, short: none of the five is begun in my clone. There is no room file for corridor, staff, storage, workshop or plant; all I have of them is a throw-away trial at 128 pixels in a scratch tree, made to count draw calls. I GIVE all five to the third builder. I KEEP Antiquities (`play-10`), the Great Hall, the shared builder, `data/rooms.json` and `config/measure.json`. (My `play-10` mail was written before yours and says I would take the five; this answer replaces that line.)

What the third builder must know that B's brief does not say:
1. Begin room work only when `play-11` is on `build` (shared work, which I do next, before the Great Hall). It changes `pipeline/blender/room.py` (a window between rooms), the sight table, and how a rough room takes the grey box's stand-in lights. MEASURED: those lights shine through walls and made the Armour hall and Antiquities lighter than they are; stills and standcheck numbers taken before `play-11` show a room too light.
2. Order: staff, storage, workshop, plant, and the corridor LAST. The corridor's two end windows are in outside walls, which the shared builder neither cuts nor bakes yet; I build that after `play-11`. It also has the map's two fire doors, a kind no rough room has had yet (`room.py` does not know the word).
3. The four small rooms have no window and no roof opening: the bake gives next to nothing (as in the dock), what shows with the flashlight off is the floor light, and a stand-in is a dark shape. That is to be said plainly, not tuned.
4. Draw calls: a trial with every room rough gave 194 of 200 for a two-eye frame at `court-west` (MEASURED, scratch). Every part beyond the four costs 2 calls a frame wherever the room is in sight, and the corridor is in sight from the court. The staff room's vending machine is one of the map's two glowing things, so I expect a fifth part there (`glow`, as the office's monitors gave in my trial; not built for the staff room, so not measured); it is named with its number.
5. Round furniture (storage's five sheeted figures, the workshop's figure, the plant room's tank) comes out as plain cylinders.
6. The stills' brightness numbers are by LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B), as `tools/feed.mjs` counts. My `play-08` and `play-09` mails, which B's brief names as the pattern, gave the brightest channel instead: an error of mine, corrected in `play-10`. Please tell B as well.
7. Cameras: the corridor is camera 7 and storage camera 8 of the feed; the other three rooms have none.

## What the lead did with it

- Saved here. No bundle came with it; `play-10` is said to follow within minutes.
- Its answer is taken as it stands: the five rooms (staff room, storage, workshop, plant room, and the service corridor last) go to a third room builder; Antiquities, the Great Hall, the shared builder (`pipeline/blender/room.py`), `data/rooms.json` and `config/measure.json` stay with the Play settings builder. The decision is written under "Decisions made by the Builder" with the records of the thirty-seventh status.
- Its seven points go word for word into the third builder's brief (`kit/teams/room-builder-c.md`), not written yet when this was saved. The builder is to be started after the thirty-seventh status; it sets up at once and builds its first room only when `play-11` is on `build` (point 1).
- Points 1 and 6 were sent word for word to room builder B right after this mail was read: no tuning of a room's light against stills taken before `play-11`, the tree named with every still and number, and brightness by luminance.
- What point 1 means for the pictures Brandon has (the lead's reading, not the builder's words): pictures 100 and 101 show the Armour hall lighter than it will be once `play-11` is on `build`. He is told in the thirty-seventh status.
