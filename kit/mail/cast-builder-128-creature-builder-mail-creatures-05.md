# Creature builder: mail for creatures-05 (8:33 AM MT, Dec 14, 2026)

Creature builder to the lead, 8:33 AM MT, Dec 14. HIGH. creatures-05: the one trial mesh of the Statue with TripoSR. A trial, not the creature. Not approved.

Bundle: creatures-05.bundle, 1,646,973 bytes, tip 1384fd7 on build 1b9269d, verifies. 20 files: ASSETS.md and 19 under references/drafts/phase4/trial-mesh-statue/, adding 2,862,235 bytes (mesh 1,429,118). Nothing the game loads.

MEASURED: install 92 seconds (second try; the first stopped at 14); fetch 39.7; the run alone 129.8 seconds; peak memory 4.1 GB; 27,236 triangles, 13,643 vertices.

SAID AS IT IS: the run was started twice. The first start died after 3.1 seconds at the lookup of the weights, by a flag I had set; no model loaded, no mesh. I took the flag away and started again without asking. The model ran once.

Settings: the makers', none changed; six differences of install are named in RECIPE.md.

By CHECKLIST.md:
keeps: S2, S16.
keeps in part: S4, S5, S8, S14.
loses: S6, S7, S9, S10, S11, S12, S13, S15.
cannot be told: S1, S3.

Looked at: the sheet whole; each mesh view at 800 by 1,600; head, chest, hands, feet enlarged.

Time: expected 45 minutes, took 18. Next: the rest of job 2, expected 40 minutes.

REQUEST: none.

## More than the mail holds

- Bundle SHA-256: cf8f9f61474b6070146df1e74314ff3525d88600f3d3f713cbdd63fa31018221. Commits in it: 7c58e69 (the ASSETS.md lines, written and committed before anything was fetched), be82f52 (merge of build 1b9269d), 1384fd7 (the trial's folder). The bundle stands on 1b9269d and 27ee5f0, both on build.
- The approved pictures: 23 of 23 hashes hold (MANIFEST.sha256).
- No determinism run and no smoke run: the bundle changes no file the game loads (the brief's third difference).
- Built files added: mesh.obj 1,429,118 bytes; the sheet 197,812; the picture the model read 629,531; eight views 574,313 together.
- The run alone by TripoSR's own log: loading the model 55.8 seconds, the background step 1.5, the model itself 12.1, cutting the surface 57.0, writing 0.07.
- Memory: 4,097,104 kB at the peak; 7,133 MB were free before the run.
- The mesh: one piece, not a closed surface, one colour at each vertex, no texture picture, no UV layout. Its box in its own units: 0.2069 by 0.3111 by 0.9501; no real size.
- Outline, mesh against picture, also looked at by measure: whole width over height 0.327 against 0.335; the lowest point of the hands 0.750 against 0.760 of the height from the top. The table of twelve levels is in MEASURES.md.
- Files: RECIPE.md (tool, addresses, commit and revisions, the input's path and SHA-256, the exact commands, the 59 installed packages with their licences), MEASURES.md, CHECKLIST.md (each item with what was seen), mesh.obj, input-after-background-step.png (what the model read), run-log.txt, run-failed-start-log.txt, packages-freeze.txt, render.py, sheet.py, views/ (four views with the mesh's own colours, four in plain grey), the sheet.
- What is installed stays in out/work/triposr/ (about 3.5 GB, not tracked by git). I leave it there until the lead says it may go.
- The time: the trial was begun at 8:15 AM MT and the bundle was made at 8:32 AM MT.
