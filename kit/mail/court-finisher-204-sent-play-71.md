# play-71 to the lead, 5:40 PM MT, Dec 15 (HIGH) - R379: the record of the Staff room folded into the room list (mail 474; rooms-c-36, the wall phone of J2)

Clock read with `TZ=America/Boise date` as this file was written: 5:40 PM MT, Dec 15.

## The mail's text

play-71, HIGH, 5:40 PM MT, Dec 15, court finisher: the fold of R379 as one bundle (mail 474).

Sent: play-71.bundle, 821,522 bytes, sha256 bac36f60620da261275e8c9fb56e8985dbfb742a28840e62b0a5bc5c6c410375, verified; it holds origin/build..team/play on build 8e52e6b (chain203's tip, merged by its hash) and carries rooms-c-36 (tip c154e95).
Tip: 354e45d. Against build 8e52e6b it changes 8 files: the 7 of rooms-c-36 and data/rooms.json (the entry `staff` alone).

Last lines on the tip (MEASURED, 5:28 to 5:40 PM MT):
- rooms check: "data/rooms.json is up to date", exit 0; no room differs.
- determinism: "DETERMINISM PASS"; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same).
- smoke: "SMOKE PASS".
- probe, Quest setting: "draw calls 185 of 200 under", triangles 496,845, programs 365; PASS. The handset adds nothing at the worst place.
- gate: "FAIL  branch  on team/play", that line only.
- ownthings: "OWN THINGS PASS". parts J2: "PARTS PASS: 16 of 16 checks" on both settings.
- `--props 1` again on the merge: the 32 models and data/props.json hold byte for byte.

Still running, they follow as a note: the probe with the 22 loose bodies named, the probe with the bust broken, the rows by room on this tip.

REQUEST: none. Nothing needs a ruling.

Attached: play-71.bundle, sent-play-71.md.

## What is sent
- Bundle `play-71.bundle`: 821,522 bytes, sha256 bac36f60620da261275e8c9fb56e8985dbfb742a28840e62b0a5bc5c6c410375; `git bundle verify` says it is okay; head refs/heads/team/play, tip **354e45d**; it needs 8e52e6b and 624d9f7 (both on build).
- build was fetched at 5:28 PM MT and stood at 8e52e6b (looked at with `git log origin/build`: check-139, xr-44, play-61, night-47 on 854d039); merged by its hash.
- The commits not on build 8e52e6b, oldest first:
  - 9b15c15, d161a22, 740816f, c154e95: rooms-c-36 as room builder C sent it (bundle 817,525 bytes, sha256 669582778b8d0139e91f7645bd1053831d55dfb5ff8bbdd135d7bcc30e9c6143, verified here; tip c154e95).
  - 62d4cb1: Merge build 624d9f7 into team/play (made after play-61; build holds its content already).
  - 515e555: Merge build 854d039 into team/play (clean; 24 files under kit/, 4 under deliver/).
  - e0a3f36: Merge rooms-c-36 (tip c154e95) into team/play (clean; the 7 files you name and no other).
  - d84ede3: the fold. One file, mine: `data/rooms.json`, 37 lines in, 8 out, 37,892 to 38,251 bytes.
  - 354e45d: Merge build 8e52e6b into team/play (clean). Against d84ede3 it brings, outside kit/ and deliver/: config/rules.json, out/play.json, package.json, src/game/game.js, src/game/things.js, src/xr/HOW-TO-PLAY-IN-VR.md, src/xr/numbers.js, tools/handlight.mjs, tools/parts.mjs, tools/play-buttons.mjs, tools/play-eye.py. Game files, so every check below ran again on 354e45d.
  - The trailer stands once in each of my five commits (62d4cb1, 515e555, e0a3f36, d84ede3, 354e45d; MEASURED).
- `git diff --stat origin/build team/play` (MEASURED): 8 files, 185 lines in, 16 out: data/props.json, data/rooms.json, data/rooms/staff.json, pipeline/blender/rooms/staff.py, public/props/phone_handset.glb (new, 3,508 bytes), public/rooms/staff.glb (124,416 to 126,996), public/rooms/staff_air.exr (11,286 to 11,284), public/rooms/staff_light.exr (790,498 to 791,046).
- No file is built by me in this bundle. The built files in it are room builder C's; the fold takes a record only when the files it names have the record's bytes and hashes, and it took it (MEASURED by the fold): staff.glb 126,996 B 72d2998dbf39aefc, staff_light.exr 791,046 B c3bd3152ae8902e9, staff_air.exr 11,284 B 849efde91aaf5d23; phone_handset.glb 3,508 B 62d95c75fc3e761f (MEASURED by sha256sum).

## The fold
`node pipeline/rooms.mjs` on e0a3f36.
- Before: `node pipeline/rooms.mjs --check` ended "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs", exit 1.
- After: "data/rooms.json is up to date", exit 0, and the same on the tip 354e45d. No room still differs; no other record waited on build 8e52e6b.
- Entries that differ from build (MEASURED by reading both files): `staff` and no other.
- What changed in it: the bytes of staff_air.exr (11286 to 11284), of staff.glb (124416 to 126996) and of staff_light.exr (790498 to 791046); `room_sha256` and `sha256` of each; and new, 29 lines: `own_things`, the line of J2: `move`, one part, `phone_handset`, a `turn` about `x` from 0 to 45, `back` true, `grip` 0, 0.1, -0.25; `face` 1, 0; `tell` 42.162, 1.12, 2.2.
- `src/world/visible.json`: the same after `node pipeline/visible.mjs` (no change in git).
- `data/props.json` (mail 225): changed by rooms-c-36's commit only (the one entry `phone_handset`, 47 lines in). On the merge e0a3f36 with the fold in the tree I ran `--props 1` again for every room that has loose shapes (dock, plant, sculpture, corridor, antiq, storage, lobby, staff, office, armour, rest, paintings) and `--loose 1` (Blender 4.5.3 LTS at its full path, `--background --factory-startup`, exit 0 each): 32 PROP lines written; "HOLD: 33 files the same byte for byte", the 32 models under public/props and data/props.json. 8e52e6b changes no recipe, no model and not data/props.json, so this holds on the tip (WORKED OUT from the list of files above; not run again on 354e45d).

## Checks on the tip 354e45d (MEASURED, 5:28:41 to 5:40:10 PM MT, in the side tree `wt-r459b` on the same commit, no other browser work beside them; logs in `out/work/p71/c2/`)
- Rooms check: "data/rooms.json is up to date", exit 0.
- `npm run determinism -- --samples 2`: "DETERMINISM PASS", exit 0. The five, the same as before every change: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run smoke`: "SMOKE PASS", exit 0; no `"ok":false` in its record.
- Probe, Quest setting, as committed: "MOST    326,140 triangles (with 96 draw calls) at picture 1   104 draw calls at picture 46"; "BUDGET  a frame for two eyes: triangles 496,845 of 1,300,000 under   draw calls 185 of 200 under"; "BUILT   programs: 365 at the start, 365 after lap 1, 365 at the end"; PASS.
- `npm run gate`: in the side tree "FAIL  branch  on fold36" (the name of the scratch branch there); in the main tree on team/play at the same commit: "FAIL  branch  on team/play", "GATE FAILED (1)": that one line only, the other lines PASS.
- `npm run ownthings` (the night builder's, run, not edited): "OWN THINGS PASS", exit 0.
- `npm run parts -- --fault J2 --tier quest` (the night builder's, as it is on build 8e52e6b): "PARTS PASS: 16 of 16 checks, seed 6, fault J2, the page's own record, 1.5 min.", exit 0; 16 lines `"ok":true`, none false.
- `npm run parts -- --fault J2 --tier desktop`: "PARTS PASS: 16 of 16 checks, seed 6, fault J2, the page's own record, 2.2 min.", exit 0; 16 lines `"ok":true`, none false.
  So the page reads the line of J2 from my fold and has the one grip `phone_handset@J2` (the check's own lines).

## The new loose thing of the night (the standing word of 2:28 AM)
- Probe on Quest with the handset on the tip: **185 of 200**, 496,845 triangles, 365 programs: the same count, the same triangles and the same programs as on play-70 (185; 496,845; 365); play-61 had 185 and 365 too. The worst picture of the walk is still picture 46, in the Lobby.
- STATED by room builder C, measured there on a tree without play-61: in the rows by room the frame for two eyes rises by 2 calls at `corridor` (142 to 144), `workshop` (81 to 83) and `plant` (83 to 85); `court-west` stays 192 of 200. My own rows by room on this tip are running and follow as a note (your mail 482).
- A unit of its own in the table of what can be seen: not by the rule as it stands. The handset turns 45 degrees about a line 0.27 m from its middle (WORKED OUT by room builder C: 14.4 cm out and 14.7 cm up at the end), past the 0.05 m a body of a named place may move. Nothing added.

## What went wrong on the way (nothing of it is in the bundle)
- The first run of the chain, on d84ede3 in the side tree, failed at determinism and at smoke: "the game did not become ready in 90 s: Event". The cause was mine: the side tree had no 2k textures (public/tex/*_2k.jpg are not in git; the Film setting loads them). I hard-linked the 24 files from the main tree and ran again.
- The second run, on d84ede3 (build 854d039), gave: rooms check exit 0, the same five, "SMOKE PASS", probe 185 of 200 with 496,845 triangles and 365 programs, "OWN THINGS PASS"; I stopped it during parts J2 when the fetch of 5:28 PM MT showed 8e52e6b, merged that and ran everything again. The lines above are of that third run, on the tip.

## Not run for this piece
- The same-picture check (23 points), the wide check and the probe on desktop.
- The VR builder's check (`tools/xrfix.mjs`): not mine; STATED as passing by room builder C with its own fold, which gives the same entry.
- No look at the phone in a picture by me. Room builder C's open items on it (two handsets in the headset, no stage of listening, the beam beside the phone, black on dark) are in its mail and are not mine.

## The rest, short
- Mail 482 is read. The rows by room come with the note that follows this mail, measured on 354e45d.
- Then, in this order: the closer test at D16b/through on desktop; piece 459-1 (the three tries with one small cold night lamp; "before" numbers went with the note of 4:58 PM MT; `hides` on desktop, which was running then: H13 4.75 in 100 as left and 12.26 turned, PASS; H14 9.70 as left and 0.01 turned, PASS).
- team/play stands at 354e45d in the main tree.

REQUEST: none.
