# VR 210 · Dec 17 · Hand test of the pickup-only proposal

Lead's receipt and recount, not a transcript. The original three files are in out/work/incoming277/vr-210. This test is separate from the gallery curtain, the repair timing and the proposed safeguard against an automatic hide or phone grip after controller loss.

- MEASURED, 277j: the recorded build 02a9d63b191ba0919d42f49f48f9aea261c69a35 has one parent, 8a5dd9162654c834c6ef10d1f9a339c43df74ee7. Only src/xr/input.js and tools/xrgone.mjs differ. This is a recount of the supplied IWER Quest 3 report and console output, not a live lead run.
- MEASURED: all 11 verdicts match the console. All 12 faults, 16 switches, 2 lures, 9 throws and 23 hides match the map. Each hide recorded an entry and exit. Also N1 was knocked. There were 21 refusals for shut hides across three nights, 14 distinct spots; 4 tries were at H19 or H21. The report lists no page error. J5 and J11 took a quarter second over the rule time. This check requires at least the rule time, not an exact match.
- STATED by VR: nine verdict texts match the earlier full run on 763dbe08. Two pass but say something different: the count placed at the room's own grip went from 9 to 10 (H16); four missing covers are now called out. The older run is not on the direct parent. No direct-parent full pair, real controller disconnect or hardware timing is proven here.
- Decision: enough to try 827 separately. Not a reason to publish, merge or claim the pickup change fixes a new hide or repair hold. Preserve uninterrupted possession and the distinction between a missing gamepad and a pose briefly lost.

SHA-256 of the supplied files, verified on receipt:

    2c09961a9d648081cfbffc08acd003c4245ec4c2bd2a20f0dd718158cbf3e662  xrhands-gone-02a9d63b.json
    4d18db5b31305e56b248d831b3ea740fca49760aa43d6477d3cc7cb68304de52  xr-62-lane-n10-xrhands.txt
    403df8e63349118e1cd82da90bee2dc2f9c9966550199daf206e4943eb172097  xrhands-gone-02a9d63b-compare.txt
