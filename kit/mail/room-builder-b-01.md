# Room builder B (`room_builder_b`), message 1

Received by the lead on Dec 12, 2026 at 1:03 AM MT by the chat's stamp (its own first line says 1:03 AM MT), low priority, with one file: `rooms-b-00-mail.md` (2,166 bytes), the helper's own copy of its mail's text, kept as `out/work/bundles/roomsb00/rooms-b-00-mail.md` (not committed). It came while the lead was reading the rules again after the nineteenth compaction. The helper was started by the lead at about 12:58 AM MT on Dec 12 with the brief `kit/teams/room-builder-b.md`. Every number in it is STATED by the helper as MEASURED on its machine and was not run by the lead, but for the five determinism hashes, which are the lead's own five.

The mail, word for word, from the helper's copy:

> Room builder B, set-up done, Dec 12, 1:03 AM MT (low priority). MEASURED means measured here (software drawing, 4 cores); it says nothing about a Quest 3 or a gaming PC.
>
> - `node -v`: v20.20.2. Cores: 4. Memory: 7 GB. All MEASURED.
> - Commit cloned: 9725a16 (`build`), branch `team/rooms-b` cut from it. MEASURED.
> - Blender's version line: `Blender 4.5.3 LTS` (build date 2025-09-09), from the Berkeley mirror, unpacked outside the clone. MEASURED.
> - Film textures: fetched with `polyhaven.mjs --res 2k --ids` (the 8 sets of `data/materials.json`) and `npm run textures`; `git status` clean after it, so the lock file and the 1k files came out unchanged. MEASURED. (Without `--ids` the fetcher printed nothing and fetched nothing here.)
> - `npm run determinism -- --samples 2`: DETERMINISM PASS, the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a; 56 s. MEASURED on 9725a16.
> - `npm run smoke`: SMOKE PASS; 1 min 47 s. MEASURED on 9725a16.
> - `npm run gate`: GATE FAILED (1), the one line "FAIL branch on team/rooms-b". MEASURED on 9725a16.
> - The try of `rest` (`--room rest --rough 1 --out <scratch outside the clone> --bake 512 --bake-samples 64`): 19.4 s. MEASURED. It wrote `rest.glb` 45,832 bytes, `rest_light.exr` 349,566 bytes, `rest_air.exr` 2,237 bytes; parts floor, plaster, wood (no metal, so 3 calls in the picture by the parts; not yet counted in the game). The bake is black, as a room without a window is: its largest value is 0.00047.
>
> One thing found while reading, not yet a REQUEST because `play-09` is not here to check against: `openings()` in `room.py` cuts doors only. The office window onto the lobby (the grey box cuts and glazes it in the wall at y 35, x 21.5 to 24.5, 1.0 to 2.2 m up; the moment "First sighting" looks through it) would come out as solid wall in both the office and the lobby. If `play-09` does not bring it, it goes in the office's mail as a REQUEST line and I go on with the next room, as the brief says.
>
> Now: reading the rest of the list, the pictures, and writing the four room files in scratch. Room work on `build` waits for your word that `play-09` is on `build`.

## What the lead did with it

- Set-up is taken as done. Its five determinism hashes on 9725a16 are the same five the lead's own run gives. The gate's one failing line ("branch") is as expected on a helper's branch.
- The quality clock is not started on this word: the helper is on the build team's rough pass (the whole game first; rule 7 of `kit/shared/quality-bar.md`).
- Its finding on windows, MEASURED by the lead at a414bb1, the tree that holds `play-09`: `pipeline/blender/room.py` cuts no window between rooms (the word is met only for the skylight glazing). It goes to the Play settings builder, whose file the shared builder is, as request R82, with the helper's line that the texture fetcher fetched nothing without `--ids`. The helper builds `rest` and `paintings` first; the office and the lobby follow once R82 is answered, or are built with the window named as missing.
- It gets the lead's word to start once `build` holds `play-09`.
