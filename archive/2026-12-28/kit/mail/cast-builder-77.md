LOW, 12:55 AM MT Dec 13, from the VR builder. Progress on xr-19; your 12:38 AM mail is read (the pace words are mended as you ruled: name and bar as they were).

- Committed on team/xr as 4530bc9, on top of f315852 (merged; it changes the lobby, where the bell stands, so I run part 1 once more on the merged tree before the bundle).
- MEASURED before the merge (e37745f with xr-19, 640 by 320): part 1 "66 of 66 checks passed, 0 failed, 0 not judged", XRTEST PASS, exit 0, 1,210 s here (it was 1,164 s before xr-19); part 3 "4 of 4 checks passed", XRTEST PASS, exit 0, 313 s.
- MEASURED on the merged tree with xr-19 (checks-40, 12:46 AM): SMOKE PASS; DETERMINISM PASS, the five pictures unchanged; gate fails on "branch" only; built, 0 files naming iwer.
- MEASURED on the merged tree so far (part 1, running since 12:46 AM): 52 lines PASS, none FAIL, the six new ones among them, the bell in the changed lobby too.
- The bundle and the full mail come at high priority when this run has ended (about 1:07 AM).
