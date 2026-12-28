# The VR builder, Dec 12, headed 3:52 PM MT by its own line (the chat's stamp: 3:51 PM), low, no bundle, a text file: a note on `xr-15` and run 36

# Note from the VR builder, 3:52 PM MT, Dec 12 (low priority, no answer needed)

- `xr-15` is one commit, 6ff750b on 27b4025: the check-only door in `src/xr/index.js` and three new lines in `tools/xrtest.mjs`, one after each "the catch, measured" line: "no part of the <creature>'s stand-in comes into the eyes at any step of the catch (R162)".
- MEASURED on a catches-only cut of the check (640 wide, 466 s): the Statue's line passes (nearest part 0.089 m from an eye), the Lamplighter's passes (0.092 m), the Listener's FAILS as you want it left: an eye inside its jaw at 14 steps (34 to 40, 62 to 68), the jaw's skin nearer than 0.05 m at 29 steps (30 to 43, 58 to 72), nearest 0.001 m at step 33.
- The usual checks on 6ff750b pass (smoke, determinism with the five pictures unchanged, the gate fails only on "branch", build ok, iwer files 0). MEASURED.
- The whole VR check (run 36) is going since 3:32 PM, 56 lines read so far. It should end near 4:05 PM with XRTEST FAIL, exit 1, for the Listener's line alone. That is UNKNOWN until it ends.
- `build` moved to eaeffc0 (rooms-b-09, rooms-c-08) while the run is going. I merge it when the run has ended (no merge while the check draws), run the usual checks on the merged tree, and send `xr-15` then. The whole VR check on the merged tree would be a second run of about half an hour: I send `xr-15` with run 36 named as run on 6ff750b, and the second run's numbers after it.

## What the lead did with it

- The body above is its own text copy (`cast-builder-mail-note-1552.md`) as attached; 6 of 6 lines of the delivered mail were found in it with `grep`. It was delivered after the END line of the re-read after the hundred-and-eighth compaction.
- Taken as it stands, no answer asked: `xr-15` is one commit in its clone (6ff750b on 27b4025: three new lines of the VR check, one a creature, that no part of the stand-in comes into the eyes at any step of the catch, R162); the Listener's line fails as ordered until `night-13` cures the catch (STATED by it as MEASURED: an eye inside its jaw at 14 steps); it sends `xr-15` after run 36 has ended and it has merged eaeffc0.
