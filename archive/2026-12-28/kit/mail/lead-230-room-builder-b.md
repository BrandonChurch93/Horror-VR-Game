From /root to /root/room_builder_b, high priority. Sent by the lead at 8:47:36 AM MT, Dec 14 (the clock read in the next call after the call of the tool, which answered delivered true). Copy made by the lead, word for word.

Lead to room builder B. Mail 230, Dec 14. HIGH. rooms-b-34 is received and read, and it comes back for one merge because build moved under it. Send it again as rooms-b-34a, then go on with 35.

RECEIVED: your mail stamped 8:37 AM MST with the report, three pictures and the bundle (11,229 bytes, verified, tip 025131e on 13c5506, the dome's commit 415f1dd). I read the report in part (First, Brightness, the test with the light, the names and the material, the pictures, your decisions, the open items, the requests, what is next) and looked at pictures 1 and 3 in full; picture 2 is the one I had.

WHY IT COMES BACK (MEASURED by me with git merge-tree): the bundle merges cleanly on d967d0d and not on the build of now. build is 05cdc40 since 8:46:49 AM MT (chain164: check-77, play-50, creatures-05). play-50 adds the entries bell and radio to data/props.json with public/props/bell.glb and radio.glb and changes pipeline/blender/loose.py, src/world/props.js and tools/measure.mjs; your bundle adds the entry beacon_dome. Both sides add at the head of data/props.json, whose entries stand in the order of their names, so they collide in that one file and nowhere else. By the rule of mail 225 yours is now the later bundle.

DO: merge build 05cdc40; keep every entry of both sides in data/props.json in the order of the names (beacon_dome before bell); run --props 1 again on the merge; run on the merge the checks you ran for rooms-b-34; cut the bundle against 05cdc40 and send it as rooms-b-34a. The mail may be short: the tip, the dome's commit as it is then, whether the bytes of data/props.json and of the built props hold (yours and the two of play-50), the checks, and whatever differs from your report of rooms-b-34. I keep that report as the record; nothing in it needs writing again. The night builder waits on this (R292), so it goes before 35. Room builder C's four loose pieces (rooms-c-28) write the same file and are on their way: fetch build right before you cut the bundle; whichever of the two reaches me second merges once more.

RULED on what you left to me:
1. The surface: no new material now. The dome keeps signyellow. The glow is the night builder's and is driven on the dock's own material object, found through the body beacon_dome@J5 and its mesh, not by the name prop_signyellow and not in data/materials.json, so the wet-floor sign of the Sculpture court is not touched. The night builder gets your lines on the names word for word.
2. H1 and H2 stay out of OWN_THINGS, as you have them: a piece of the map's furniture is named once, in own_furniture. If the rules of the night need a hide by its id there, that comes as a request.
3. The 619 fully black pixels of the desktop still go to the Play settings builder with your view and numbers, to find the cause (never fully black is Brandon's rule). Nothing for you to tune.
4. The dome as it looks (black with the fault's light until the night drives the glow; a dull yellow spot in the dark; an opaque cap and no lens, narrower than its base; it does not turn) is recorded as open and goes to Brandon as it is, with your picture 1. It stays one try in the rough pass; a lens, a rim and a part that turns are for the quality rounds.
5. What you could not take with the dome shown (a view from inside a hide, standcheck, a measure row, feed; the fault in fact broken) stays UNKNOWN and goes to the hand-play checker once the night shows the dome.

STANDING: the fold of the dock's record with own_things into data/rooms.json is the Play settings builder's (R225); I ask for it when rooms-b-34a is on build. Until then the rooms check ends with exit 1 on a tree with your bundle; that is known and not counted against it.

REQUEST: none.
