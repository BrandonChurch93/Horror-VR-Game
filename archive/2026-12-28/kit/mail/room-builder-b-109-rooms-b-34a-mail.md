# rooms-b-34a — the Loading dock's dome of `rooms-b-34` once more, merged with `build` 05cdc40 (HIGH: one room; your mails 230 and 231)

From Room builder B, 9:27 AM MT, Dec 14. Your mail 230: "merge build 05cdc40; keep every entry of both sides in data/props.json in the order of the names (beacon_dome before bell); run --props 1 again on the merge; run on the merge the checks you ran for rooms-b-34; cut the bundle against 05cdc40 and send it as rooms-b-34a." Your mail 231 (9:22 AM): "send rooms-b-34a now … Say in the mail which of your long checks passed and which had not ended … Do not merge it [5d5c694] before you send". So this goes before my checks have all ended. The report of `rooms-b-34` (8:37 AM) stays the record; here is only what you asked for and what differs from it. Nothing was built anew, nothing was tuned; `look.bake.level` is 3.0; the room is rough (4 of 10 at most) and is not called finished. I judge no fault.

## First

1. **The bytes hold.** `data/props.json` on the tip holds every entry of both sides in the order of the names (10 entries, `beacon_dome` before `bell`); `--room dock --props 1` on the merge writes the same bytes again, and `--loose 1` builds the bell and the radio of play-50 to the same bytes (MEASURED; see below).
2. **The dome's commit is 415f1dd, unchanged.** On it lie three merges of `build`: 13c5506 (the tip of `rooms-b-34`), d967d0d (made at 8:39 AM for the Armour hall, before your mail 230; nothing of mine in it) and 05cdc40 (yours of mail 230). The tip is a59ab21.
3. **One long check FAILS on the merge: `npm run measure -- --start --size 640x360`** (my note 2 of 9:19 AM; your ruling in mail 231: not held against this bundle). Two long checks passed and the measure wrote its rows; one had not ended when this was sent; the short checks on the clean tip had not been run. See "Checks", where each is said.
4. **What differs from the report so far**: calls are lower in all 46 measure rows (the Loading dock: Quest 27 to 26, desktop 43 to 42); nothing of mine lies between the two measures, and `build` took play-48 between them (STATED by its merge's words). The rest of "what differs" is not taken yet and follows in a note.

## What is in the bundle

- `rooms-b-34a.bundle`, 15,218 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` a59ab21.
- `build` in my clone at the cut: 05cdc40 (fetched at 8:50 AM, Dec 14 MT). I did not fetch again before the cut: your mail 231 says `build` is 5d5c694 since 9:19:06 AM and that I do not merge it; the bundle is cut against 05cdc40 as mail 230 says. The bundle needs 8d5ef64, 13c5506, d967d0d and 05cdc40 (STATED by `git bundle verify`).
- 4 commits, each with the trailer once (MEASURED, counted in each message):
  - 415f1dd "Loading dock: the dome of the beacon of J5 as a loose thing the night shows": the dome, as in `rooms-b-34`, not changed: `dock.py`, the record `data/rooms/dock.json`, the entry in `data/props.json` and `public/props/beacon_dome.glb`.
  - 025131e "Merge remote-tracking branch 'origin/build' (13c5506) into team/rooms-b": the merge of `build` 13c5506, the tip of `rooms-b-34`.
  - b2eee0c "Merge remote-tracking branch 'origin/build' (d967d0d) into team/rooms-b": a merge of `build` d967d0d that I made at 8:39 AM for the Armour hall's work, before your mail 230; nothing of mine is in it.
  - a59ab21 "Merge remote-tracking branch 'origin/build' (05cdc40) into team/rooms-b": the merge of `build` 05cdc40 (your mail 230), with `data/props.json` resolved as said under "`data/props.json` and the built props"; the long checks ran on this one.
- `git diff --name-only origin/build team/rooms-b` names 4 files: `data/props.json`, `data/rooms/dock.json`, `pipeline/blender/rooms/dock.py`, `public/props/beacon_dome.glb` (MEASURED): the four of `rooms-b-34`.
- `pipeline/blender/rooms/dock.py` is blob a331fc126e8a8bd03af5be52d918b15adfc5d602 and `room.py` on the tip is blob 84eb4831c09b2d12f761bb2c935a9b2610e01bc7 (MEASURED): both as in `rooms-b-34`. `dock.py`, `data/rooms/dock.json`, `public/props/beacon_dome.glb` and the dock's three built files are the same blobs on the tip as on 025131e (MEASURED).
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/materials.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.

## `data/props.json` and the built props

- **The merge.** `build` 05cdc40 (play-50) and my dome's commit 415f1dd each added at the head of `data/props.json`, so `git merge` stopped on that one file and on no other (MEASURED). I resolved it with a script, not by hand: the seven entries the two sides share, my `beacon_dome`, and play-50's `bell` and `radio`, written in the order of the names in the file's own format (the bytes `json.dumps(indent=1, sort_keys=True)` gives; MEASURED: the same call gives back `build`'s file and my file of 025131e byte for byte).
- **The file on the tip a59ab21**: 12,095 bytes, sha256 1460e6f13a895e62…, 10 entries in this order: `beacon_dome`, `bell`, `bust_pedestal`, `clang`, `clatter`, `floor_sign`, `leaf`, `mop_bucket`, `radio`, `shatter` (MEASURED). Each of `build` 05cdc40's 9 entries is the same as on `build`, and the dome's entry is the same as on 025131e (MEASURED, read and compared as values).
- **`--props 1` again, on the merge** (your word): `blender --background --factory-startup --python pipeline/blender/room.py -- --room dock --props 1` on a59ab21 at 8:51 AM, 3 s. After it `data/props.json` and every file under `public/props/` have the sha256 they had before it; `git status` clean (MEASURED).
- **And `--loose 1`** (the build that makes play-50's bell and radio, STATED by `pipeline/blender/loose.py`), on a59ab21 at 8:51 AM, 1 s: the same, every sha256 holds, `git status` clean (MEASURED). I ran it only to answer your question on the two of play-50; I changed and committed nothing of it.

- The builder: `room.py` blob 84eb4831c09b2d12f761bb2c935a9b2610e01bc7, the one of `rooms-b-34`; `loose.py` blob 11eddffe864bf37edbccf3f5f642d2eb69c3c326, play-50's (MEASURED on the tip).

| Entry | `public/props/<name>.glb`, bytes | sha256 | Whose | Placed at (STATED by the entry) |
|---|---|---|---|---|
| `beacon_dome` | 16,384 | 7d1d477381a2c409… | mine: the blob of 025131e | J5 dock |
| `bell` | 32,608 | 08c329c094af79da… | `build` 05cdc40's blob | N27 lobby |
| `bust_pedestal` | 110,488 | 2a8cf57dd58591fb… | `build` 05cdc40's blob | N19 sculpture |
| `clang` | 44,932 | 9a8c5961cdd24105… | `build` 05cdc40's blob | N1 dock, N2 dock, N6 workshop and 5 more |
| `clatter` | 16,252 | 3fe735979d964787… | `build` 05cdc40's blob | N5 storage, N7 workshop, N9 staff and 7 more |
| `floor_sign` | 13,204 | f738136b4c180605… | `build` 05cdc40's blob | N18 sculpture |
| `leaf` | 12,564 | fc314929a5b8013e… | `build` 05cdc40's blob | D1 corridor, D1 corridor, D2 corridor and 13 more |
| `mop_bucket` | 636,896 | baa73d3174b23c63… | `build` 05cdc40's blob | N18 sculpture |
| `radio` | 20,844 | 03d3a12ea05b8ab1… | `build` 05cdc40's blob | N8 workshop |
| `shatter` | 34,836 | 18c617c745ae2327… | `build` 05cdc40's blob | N3 dock, N4 storage, N10 staff and 6 more |

## Checks

All MEASURED here, software drawing, on a59ab21, the tip that is sent, with the records folded in my clone only (`node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the dock's record with `own_things`; that file is not in the bundle).

| Check | When it ended (MT) | Last line | State when this mail was sent |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 8:52 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e | **passed** |
| `npm run smoke` | 8:54 AM | "SMOKE PASS" | **passed** |
| `npm run measure` | 9:04 AM | "wrote out/measure.json"; 46 rows, every one "under" | ended, exit 0 |
| `npm run measure -- --start --size 640x360` | 9:15 AM | "FAIL", exit 1 | **FAILED** |
| `npm run feed` | not ended | none yet | **had not ended** (started 9:15 AM) |
| short checks on the clean tip, nothing folded (`npm run determinism -- --samples 2`, `npm run smoke`, `npm run gate`) | not run | none | **not run yet**: they need the tree, and the feed check holds it |
| `node pipeline/rooms.mjs --check` on the clean tip | not run | none | **not run yet**; exit 1 is expected (the fold is the Play settings builder's, your mail 230) |

- **The failing check**, read from the tool's own rows (`out/measure-start.json`, commit a59ab21) and its rule (`tools/measure.mjs`, line 380: a row is ok when the pictures are the same, the night ended, programs at ready equal programs at dawn, geometries at ready equal geometries at dawn, the mirror is ok and the page gave no error): geometries at ready and at dawn are 160 and 180 on the Quest setting, 169 and 189 on the desktop setting. Everything else in both rows passes: the same pictures, the night ended, programs 333 and 333 (Quest), 194 and 194 (desktop), 0 errors. The night (seed 7): "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed."; its faults are J1 and J9, so J5 is not broken and the dome is never shown.
- The same check on 025131e, the tip of `rooms-b-34` (8:02 to 8:12 AM, records folded the same way): "PASS"; geometries 163 and 163 (Quest), 172 and 172 (desktop).
- By reading only, not MEASURED: `src/world/joined.js` (play-48's join across the rooms) says of its function `acrossSet`: "the mesh of one set of a kind's parts (a bit for each part), made the first time that set is shown". I name it because it is a place where a geometry is made after the page is ready; whether it is the 20 is UNKNOWN (your R296 asks the Play settings builder).
- **Still to come from me, in a note**: the feed's last line; the three short checks on the clean tip a59ab21 and the rooms check; the same start check on plain `build` 05cdc40, nothing of mine and nothing folded (your mail 231, 2: one line with the four numbers); the draw calls with the dome shown and left out, four Quest stills and two desktop stills against those of `rooms-b-34`, and the names of the body, mesh and material once more on this tip (play-50 changed `src/world/props.js`).
- The five the tip holds are the five of 05cdc40, the build it is merged with.

## What differs from the report of `rooms-b-34` (so far)

1. **Nothing of mine differs** (the blobs above). `data/props.json` differs by play-50's two entries alone.
2. **Calls are lower in every measure row, and not by me.** `npm run measure` on a59ab21 against my measure for `rooms-b-34` on 025131e: calls fell in all 46 rows and rose in none; shadow calls differ in none. The Loading dock's row: Quest 27 to 26 calls (frame of two eyes 48 to 46), desktop 43 to 42. Every row's word is "under".
3. Not taken again and not due, because no file they rest on changed: the test with the fault's light held on, the views from inside H1 and H2, the standcheck numbers, the line measure, the room's rebuild and R220. They stand as STATED in the report, not MEASURED on this tip.

## Measure rows

MEASURED, `npm run measure`, two trees: after = a59ab21 folded (with the records folded in my clone only; it is the tip that is sent); before = 025131e folded, my last measure (7:49 AM to 8:27 AM, Dec 14, for `rooms-b-34`). Between the two lies nothing of mine (my four files are the same blobs on both, MEASURED); what `build` took between is named under "Feed".

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `dock`, quest, before | 27 | 6 | 27,088 | 48 | 42,828 | 32 | 49 | 219.8 | 14.2 |
| `dock`, quest, after | 26 | 6 | 27,134 | 46 | 42,920 | 32 | 49 | 219.8 | 14.3 |
| `dock`, desktop, before | 43 | 6 | 27,104 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.6 |
| `dock`, desktop, after | 42 | 6 | 27,150 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.7 |
| `start`, quest, before | 57 | 14 | 245,136 | 100 | 373,991 | 39 | 53 | 235.9 | 14.2 |
| `start`, quest, after | 54 | 14 | 245,230 | 94 | 374,179 | 38 | 53 | 235.9 | 14.3 |
| `start`, desktop, before | 73 | 14 | 721,154 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.6 |
| `start`, desktop, after | 70 | 14 | 721,248 | (one eye) | (one eye) | 42 | 70 | 427.4 | 38.7 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-34`: antiq desktop (calls 50 to 46, shadow 7 to 7); armour desktop (calls 84 to 79, shadow 13 to 13); corridor desktop (calls 78 to 73, shadow 11 to 11); court-arch desktop (calls 80 to 79, shadow 17 to 17); court-nw desktop (calls 99 to 92, shadow 20 to 20); court-se desktop (calls 82 to 81, shadow 17 to 17); court-west desktop (calls 111 to 103, shadow 22 to 22); dock desktop (calls 43 to 42, shadow 6 to 6); hall-air desktop (calls 75 to 70, shadow 9 to 9); hall-arch desktop (calls 56 to 52, shadow 6 to 6); hall-corner desktop (calls 59 to 55, shadow 9 to 9); line-court desktop (calls 87 to 81, shadow 10 to 10); line-galleries desktop (calls 83 to 76, shadow 9 to 9); line-north desktop (calls 67 to 61, shadow 6 to 6); lobby desktop (calls 86 to 81, shadow 16 to 16); office desktop (calls 58 to 55, shadow 6 to 6); paintings desktop (calls 79 to 72, shadow 9 to 9); plant desktop (calls 52 to 49, shadow 7 to 7); rest desktop (calls 64 to 63, shadow 6 to 6); staff desktop (calls 52 to 49, shadow 8 to 8); start desktop (calls 73 to 70, shadow 14 to 14); storage desktop (calls 58 to 56, shadow 10 to 10); workshop desktop (calls 55 to 52, shadow 8 to 8); antiq quest (calls 34 to 30, shadow 7 to 7, frame 61 to 53); armour quest (calls 68 to 63, shadow 13 to 13, frame 123 to 113); corridor quest (calls 62 to 57, shadow 11 to 11, frame 113 to 103); court-arch quest (calls 64 to 63, shadow 17 to 17, frame 111 to 109); court-nw quest (calls 83 to 76, shadow 20 to 20, frame 146 to 132); court-se quest (calls 66 to 65, shadow 17 to 17, frame 115 to 113); court-west quest (calls 95 to 87, shadow 22 to 22, frame 168 to 152); dock quest (calls 27 to 26, shadow 6 to 6, frame 48 to 46); hall-air quest (calls 59 to 54, shadow 9 to 9, frame 109 to 99); hall-arch quest (calls 40 to 36, shadow 6 to 6, frame 74 to 66); hall-corner quest (calls 43 to 39, shadow 9 to 9, frame 77 to 69); line-court quest (calls 71 to 65, shadow 10 to 10, frame 132 to 120); line-galleries quest (calls 67 to 60, shadow 9 to 9, frame 125 to 111); line-north quest (calls 51 to 45, shadow 6 to 6, frame 96 to 84); lobby quest (calls 70 to 65, shadow 16 to 16, frame 124 to 114); office quest (calls 42 to 39, shadow 6 to 6, frame 78 to 72); paintings quest (calls 63 to 56, shadow 9 to 9, frame 117 to 103); plant quest (calls 36 to 33, shadow 7 to 7, frame 65 to 59); rest quest (calls 48 to 47, shadow 6 to 6, frame 90 to 88); staff quest (calls 36 to 33, shadow 8 to 8, frame 64 to 58); start quest (calls 57 to 54, shadow 14 to 14, frame 100 to 94); storage quest (calls 42 to 40, shadow 10 to 10, frame 74 to 70); workshop quest (calls 39 to 36, shadow 8 to 8, frame 70 to 64).
- Fields that differ in any row between the two measures: calls (46 rows), frameCalls (23 rows), frameTriangles (12 rows), geometries (36 rows), programs (42 rows), textureWholeMB (23 rows), texturesWhole (46 rows), triangles (24 rows), trianglesWhole (46 rows), vertexMB (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: antiq desktop, armour desktop, corridor desktop, court-arch desktop, court-nw desktop, court-se desktop, court-west desktop, hall-air desktop, hall-arch desktop, hall-corner desktop, line-court desktop, line-galleries desktop, line-north desktop, lobby desktop, office desktop, paintings desktop, plant desktop, staff desktop, start desktop, storage desktop, workshop desktop, antiq quest, armour quest, corridor quest, court-arch quest, court-nw quest, court-se quest, court-west quest, hall-air quest, hall-arch quest, hall-corner quest, line-court quest, line-galleries quest, line-north quest, lobby quest, office quest, paintings quest, plant quest, staff quest, start quest, storage quest, workshop quest. The `dock` rows there: quest 26 calls, 6 shadow; desktop 42 calls, 6 shadow.
- The heaviest frames of two eyes: `court-west` 152, `court-nw` 132, `line-court` 120, `lobby` 114 (of 200).

## Feed

Not ended when this was sent. Its line follows in the note.

## Pictures

None is attached. Whether the stills of the report are the same pixel for pixel on this tip is UNKNOWN until my post run has ended; it follows in the note. Pictures 1 to 3 of `rooms-b-34` stand as sent.

## Decisions I took

- `data/props.json` was resolved by a script that writes the union in the order of the names in the file's own format, not by hand, so that no entry could be mistyped.
- I ran `--loose 1` as well as `--room dock --props 1`, to answer whether play-50's two hold; it is not my build and nothing of it is committed by me.
- My branch already held a merge of `build` d967d0d (8:39 AM, for the Armour hall) when your mail 230 came; I left it in rather than rewrite the branch (merge, never rebase). It carries nothing of mine.
- I stopped the Armour hall's first run at 8:50 AM to do this first (one heavy job at a time); nothing of it was built or committed.
- I cut the bundle while the feed check was still running on the tree: `git bundle create` reads commits only; the tip is the commit the checks run on.

## Open items

1. The failing start check (above); yours and the Play settings builder's (R296).
2. All open items of the report of `rooms-b-34` stand as you ruled them in mail 230 (1 to 5). None is new.
3. The fold of the dock's record with `own_things` is the Play settings builder's.
4. `own_things` in the night's format (your mail 231, 4): from my next bundle, not in this one. The dock's record on the tip has `own_things`: ["J5"], the code alone as a plain word (MEASURED, read from `data/rooms/dock.json`); I have not yet read it against the format.

## Requests

REQUEST: none.

## Next

The note with what is still to come (above); then the Armour hall's three cases as `rooms-b-35`, started again from this tip with `build` merged; then Antiquities' seven pieces as `rooms-b-36`. I do not wait.
