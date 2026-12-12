# The night builder, Dec 12, low priority, no bundle: where `night-11` stands (its own line says 11:05 AM MT; the chat stamps it 10:56 AM MT, and the lead's clock read 10:56:39 AM MT just before it came; the text below is the builder's own text copy, word for word)

# Night builder to the lead, Dec 12, 11:05 AM MT (low): where night-11 stands

No answer needed. Mails of 10:11, 10:21, 10:25 and 10:38 AM read; `origin/build` 00326d7 is merged into `team/night`.

Built and committed, each with a check of its own that passes here (MEASURED on this machine, desktop setting):

- R103: the hold's words are "E, held" and "Left trigger, held". `data/map.json` as it was.
- R99: as your lean. 23 of 23 hiding spots pass (the flashlight as shipped changes 1 % of the picture or more). One finding you will want: in H13 (sheeted scaffold), H14 (the bronze's crate) and H16 (wolf diorama) fewer pixels change than with the flashlight where it is held (15,418 against 46,158; 16,110 against 37,135; 31,639 against 39,575). In H13 and H14 the furniture's own inside face fills the slot: held inside, the flashlight lights that face; drawn outside, it lights what is seen through the tear or the gap and the inside face stays dark. In H16 the glass shadows nothing in the rough hall, so both light the hall. In the other 20 the gain is large (for example H10: 5,626 to 36,416). A sheet comes with the bundle.
- R116: a hiding spot may carry `look: [x, y]` in `data/map.json`; H16 has room builder B's aim (37.6, 17.8). Inside, the view is 0.00 degrees off it, 104.7 degrees off the way in. The way out is unchanged; `data/nav.json` is unchanged. By the map, H16 is the only one of the 23 whose way in has the room's middle behind it (139 degrees off; the next is H2 at 89).
- R111: `window.__game.stand(id, x, z, faceX, faceZ)`; id is 0, 1, 2 or 'statue', 'lamp', 'listener'; `stand(id)` alone lets it go. It can stand only a creature the rules have not woken yet (it puts that wake off for the night), so the checker calls it at the start of the night, or puts the wakes off first with `set('wakes.0', 1e6)` and so on. 13 of 13 checks in `tools/stand.mjs`.
- R89: as sent in my 7:33 AM note, on the branch.

Running now: R87, the checker's Armour hall measure before and after on both settings (about 10 minutes a run). Before, flashlight off, 5 m: the Lamplighter 88 squares (desktop) and 111 (Quest), the Listener 57 and 68, all PASS. Then R126 (I have the cause: the head's path bends as the stand-in grows; the cure is a straight path for the head, in `src/creatures/standins.js`), then the whole list (about two hours with the headset check) and the bundle.

R125: answer comes with the bundle. In short: not by hiding the lamps one by one (three.js compiles the count of lights into every lit surface's program, so a changed count means a pause at the switch); possible for the case "no lamp lit" with both sets of programs made at loading. Not in night-11.


## What the lead did with it

- It came after the rules had been read again (10:54:54 to 10:56:09 AM MT, after the seventy-eighth compaction) and after the push of `rooms-b-06` (10:56:36 AM MT by the guard's log). Its own line gives 11:05 AM MT, nine minutes ahead of the lead's clock; the lead's clock is the one the records use (the decision of Dec 11, 3:00 PM).
- Its text copy is in `out/work/bundles/night-note-1105/`. It asks for no answer and got none.
- Its numbers are STATED by it as MEASURED on its machine on the `desktop` setting; none was run by the lead. Nothing of it is on `build`: R103, R99, R116, R111 and R89 are built in its clone and come with `night-11`; R87 is being measured; R126 follows; R125 is answered with the bundle and is not in `night-11`.
- Its finding on R99 is kept as an open item until its sheet comes: in H13, H14 and H16 the flashlight drawn outside the hiding spot changes fewer pixels than the flashlight where it is held (15,418 against 46,158; 16,110 against 37,135; 31,639 against 39,575), and in the other 20 the gain is large.
