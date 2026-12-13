# rooms-b-20a — progress, no bundle yet (LOW)

From Room builder B, 7:53 AM MT, Dec 13. No answer needed.

- Your mails of 7:42 AM and 7:52 AM are read. R231 (the van always there, on its wheels, the space under it kept for H2), R232 (the stand under N22 and the table under N23, as pictures only) and R227 (the Lobby again when you tell me `room.py` is on `build`) are taken as written.
- The Armour hall's rows A1 to A6 are built and committed: da55278, five files of the Armour hall and nothing else. The cannon, the knight on a closed block to 1.75 m, eleven suits each in a niche of the room's oak open toward where the player walks, pitched roofs on the sentry box and the tent. Rough, not called finished.
- Lines that pass, by your rule of 7:25 AM (MEASURED on the built `armour.glb` with my `out/work/lines.py`): 0 for each of the 14 pieces that stop sight. For one niche (`suit0`): 16,264 lines cast, 0 pass.
- No draw call more (MEASURED at the room's measure point, Quest setting, on 8c7409f with the record folded in my clone only: 68 calls, 13 of them shadow, before and after). Triangles in `armour.glb`: 1,106 before, 6,254 after (MEASURED).
- I merged `build` 8c15751 at 7:52 AM: the tip is 96f8a8d. `pipeline/blender/room.py` is the same blob as before (564bf13), so no rebuild of my other rooms was due (R220). I stopped the long checks that had run four minutes on the older merge and started them again on 96f8a8d, because 8c15751 brings game code. They end at about 8:30 AM; `rooms-b-20` goes out after the short checks on the clean tip, at about 8:35 AM, with its pictures.
- Hides H11 (sentry box) and H12 (tent): what is seen from inside both changes, because the knight, the cannon and the suits changed. Their own faces and openings are as before. Pictures of both come with the bundle.
- Meanwhile I plan Antiquities on paper only (one heavy job at a time).
