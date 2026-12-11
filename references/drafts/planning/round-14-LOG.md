# Horror VR Game - Round 14 log

Written 2026-12-10 6:39 PM MST (Mountain Time).

## What the user asked (message 22, dictated)

"This looks great! Let's get the enemies locked in and let's go ahead and start figuring out the map I need the camera
hiding spots, comma jobs, and so on"

How it was read: lock all three creatures as they stood after Round 13; "camera hiding spots, comma jobs" was heard as
cameras, hiding spots, jobs, and so on, each placed on the map.

## Locked

- The Statue: S22 reference set, catch frames C1 to C3 (he named S22 and C3; C1 and C2 kept as the lead-up frames).
- The Listener: L7 reference set, catch frames C7 to C9.
- Third creature: M47 reference set, catch frames C4 to C6. Mouth 1 (hangs open) at rest, full scream for the catch.
  He never chose between Mouth 1 and Mouth 2 and never named it: both are my assumptions. Working name The Lamplighter.

## What was done

- map.py: one floor, 60 x 40 m, 14 rooms, 23 doorways (4 proposed: D8, D9, D20, D23), 134 furniture pieces, 23 hiding
  spots, 12 jobs, 9 cameras (100 degree lens), 33 noise makers, 3 wake spots, start in the Security office.
- analyze.py -> analysis.json: every number on the page and sheets is read from this file (10 cm raster of the plan
  with the furniture in). Not a play test.
- horror-map/: flat plan page (layers, zoom, detail panel, flag list with "Copy for chat", "Roll a night") and a
  low-fidelity walkable model (walk.html) built from the same data; model pictures per room and per camera.
- Three sheets (sheets14.py + sheets14.js): Map, Cameras, Hiding and Jobs.

## Defects found and fixed before delivery

- Fontshare's combined URL returns only the first family, so the body face fell back silently. One link per family now;
  tests report the faces actually loaded and used.
- Fixed page chrome leaked into the plan pictures on the sheets: hidden during capture.
- Example-night overlay: walk line covered labels, crosses covered the codes of shut spots, step number sat on "You
  start here". Line now under the labels, crosses on the hiding object's own outline, number steps clear of the label.
  qa/xcheck.js: 300 nights, 2,100 crosses, all inside their own outline; no number on the start label.

## MEASURED (drawing and model only)

- 14 rooms, 23 doorways, 10 loops, no room with one door. One creature can block every way out of your room in 0 of
  240 placings, two in 4 of 1,680, three in 60 of 7,280.
- With the four proposed doors removed: 6 loops; Staff room, Plant room, Security office and Restrooms have one way
  out; cornered 4 of 240, 60 of 1,680, 420 of 7,280.
- Hiding: 23 spots, 16 open and 7 shut a night (192 sets). Mean walk to the nearest open spot 7.14 m (6.74 to 7.57 by
  night), worst 16.8 m (west wall of the Sculpture court); 79.3% of floor within 10 m, 99.4% within 15 m, 100% within
  20 m; 2.4 m from the start (H22).
- Jobs: 12, 3 a night, each in a wing not yet used and at least 25 m walk from the last: 299 orders. Legs 25.8 to
  70.3 m, mean 43.5; whole night mean 130.6 m (89.7 to 183.8). First job is always J1 to J8.
- Cameras: 9, watching 64.6% of open floor (73.9% in rooms that have one); 19 of 23 doorways, 17 of 23 hiding-spot
  entries, 7 of 12 jobs. None in the Workshop, Staff room, Plant room, Security office or Restrooms.
- Noise makers: 33 (10 shatter, 8 clang, 11 clatter, 2 lures, 2 automatic); 9 can be picked up and thrown.
- Wake spots to the start: Statue 15.1 m, Lamplighter 47.0 m, Listener 47.3 m. Open floor 2,038 m2.
- Local test (test14.js), qa/t6: 375, 820 and 1280 px wide all pass; same results as the earlier passing run (t5)
  apart from the frame-rate readout. Fonts Boska 500 and Switzer 400/500/600/700 loaded, none missing. No console
  errors, no failed requests, no sideways overflow, no clipped text.
- 3D view in the test browser: 55 to 60 frames a second, 11 to 14 draw calls.

- Live test, same script against the deployed copy (qa/live): 375, 820 and 1280 px wide all pass, results equal to the
  local run apart from the frame-rate readout; no console errors, no failed requests, fonts all loaded.
- After that run one dropdown in the 3D view ("Look through a camera") was a few pixels narrower than its label:
  widened, redeployed. All 59 non-HTML files on the deployed copy are byte-identical to the workspace (the two HTML
  files are ours plus the host's own script). qa/live2: 3D view on the deployed copy at 375, 820 and 1280 px, both
  dropdowns show their whole label, no errors, no failed requests, 55 to 56 frames a second in the test browser.

## STATED (my proposals, open until he agrees)

- One floor; a look-only balcony round the Great Hall for the film (not in the model).
- Night runs midnight to 6 AM in about 12 real minutes; creatures wake at midnight, 2 AM and 4 AM in shuffled order.
- Walk 2 m a second, run 4 m a second, eye height 1.6 m. Hide rules per creature. Fix times 2 to 8 seconds.

## UNKNOWN

- Whether three jobs fill a 12-minute night: walking all three averages 130.6 m, about 65 seconds at 2 m a second.
- Headset scale and comfort, frame rate on a Quest 3 or a phone, and anything about how it plays.

## Asked of the user

- Keep or drop doors D8, D9, D20, D23. One floor with a look-only balcony. Crouch-under spots H2 and H9. The name.
- Flag anything to move by code and paste the list.

## Files

- Site: /home/user/workspace/horror-map (git commits 6f2996b, 1078e69), deployed as "Horror VR Game - Map".
- Sheets: /home/user/workspace/horror-round14/sheets/Horror VR Game - Round 14 {Map,Cameras,Hiding and Jobs} Sheet.
- Tests: qa/t6 (local), qa/live (deployed copy), qa/xcheck.js, qa/fontcheck14.js.
