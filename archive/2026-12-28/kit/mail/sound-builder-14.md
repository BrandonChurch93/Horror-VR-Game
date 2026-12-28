# Sound builder, message 14

Received by the lead on Dec 11, 2026 at 7:42 PM MT (the chat's stamp; its own text says 7:42 PM), high priority, with two files: `sound-07.bundle` (24,214 bytes) and `sound-07-report.md` (5,138 bytes), both kept in `out/work/bundles/`. The four takes the lead chose at 7:23 PM are in the plan; the bundle holds `sound-06`'s two commits too and takes that bundle's place. The numbers in it are STATED by the helper as it labels them; what the lead measured is named below.

The message, word for word:

```text
sound-07 is finished and attached (bundle + report, 7:42 PM MT): the four takes you chose are in the plan. Zero calls, nothing bought, no key used. Nothing that is played changed, so no clip.

COMMITS (team/sound): 2bc50bc (the four takes in the plan: src/audio/takes.js, TAKES.md, CUES.md, tools/sound-takes.mjs, two lines of tools/sound-check.mjs); 7bef4f1 (merge of origin/build 3d2686e, play-05, no conflict). The bundle also holds sound-06's two commits (9714a22, 00d3508) because they were not on build when I made it: four commits, tip 7bef4f1, 24,214 bytes, verifies. It can take the place of sound-06.bundle; if that one is merged first, this merges on top of it. Nothing outside my files.

CHECKS at 7bef4f1, with play-05 in (MEASURED in my sandbox, run of 7:27 to 7:41 PM MT):
- sound:check: "sound:check PASS: 60 of 60 lines pass."
- smoke: "SMOKE PASS"
- determinism --samples 2: "DETERMINISM PASS", five hashes unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a)
- flow: "FLOW PASS", 18 of 18
- gate: "GATE FAILED (1)", only "FAIL  branch  on team/sound" (497 tracked files, pictures 23 of 23)
- sound:takes: "sound:takes PASS: without the 4 added takes every group's seconds are the kit's ... No credit is guessed and no call is made."; sound:clips: 11 clips, no page error.
Build moved to 54d0402 while the checks ran: records only (kit/ and one picture in deliver/). Not merged, not rerun.

WHAT CHANGED
- bed.water (effect, 10 s, looped) is the ninth bed in stage 1; music.statue.2, music.lamp.2, music.listener.2 (music, 30 s each) stand right after the kit's six layers in stage 4. Each is flagged "not in the kit's list: added by the lead's choice".
- The count the tool prints: "136 calls planned for one take of everything, none made: 113 sound effects (642.5 s, 24 asked to loop), 12 pieces of music (435 s), 11 of speech (2269 characters; the line 249, its audition sample 202)." By stage 1: 9, 2: 45, 3: 22, 4: 12, 5: 27, 6: 11, 7: 10. Seconds by group: Ambient beds 170, Music 435, the other six as the kit states.
- The kit's own list is still held to the kit's numbers: the tool fails if the table without the four added takes is not 632.5 s of effects and 345 s of music, group by group, or if a take is flagged as added with no answer of yours behind it.
- Sums, each STATED by the kit's rates and not a price: the kit's list as it is 132 calls, 32,725; the plan 136 calls, 34,475 (effects 25,700, music 6,525, voice 2,250); the most 170 calls, 37,505. The plan is 1,475 over the lean cap of 33,000 and leaves 10,525 under the recommended cap of 45,000.
- The 14 rows now read "the lead's choice" (Dec 11, as the sound builder recommended); each keeps its other way and what a take of its own would be, for Brandon's ear in Phase 6. The 42 still count cut 24, own take 5, left out 13; 28 mine, 14 yours.
- CUES.md's take column no longer says "(for the lead or Brandon)" anywhere. MEASURED by the check: 216 cues, 216 names in 172 rows, none missing, none extra.

OPEN, in the order I gave it, and what I do next without waiting:
- N.place.shut: waits for Brandon's ears on Sound 05; nothing for me to do.
- The heart against the Listener's clicks (about 10 dB above them at 3 m; whether it covers them is UNKNOWN by ear): I measure it band by band (how far the clicks stand above the heart in the clicks' own band) and send the numbers, with one clip of the two together if it helps Brandon judge. I change no level on a number alone.
- hour and cloth are covered offline only (the night of my check, seed 19, gives neither): I look for a bot night that gives them so the live line covers them too.
- N.title.on stays false until you say (R39); the PA's words and the place of the player's sounds, voice and film extras in the order are yours or Brandon's.

No line starting REQUEST. Not waiting on anything.
```

The report file (`sound-07-report.md`) says the same at more length and is kept beside the bundle in `out/work/bundles/`.

What the lead did with it: MEASURED by the lead at 7:43 PM MT: the bundle verifies (`git bundle verify`: "is okay"), its tip is 7bef4f1, it is 24,214 bytes, and against `build` it changes five files, all the sound builder's (`src/audio/CUES.md`, `src/audio/TAKES.md`, `src/audio/takes.js`, `tools/sound-check.mjs`, `tools/sound-takes.mjs`), 590 lines in and 375 out, with the merge base 3d2686e. It is fetched to `refs/remotes/helper/sound` and takes the place of `sound-06.bundle`, which is not merged by itself: `out/work/checks37.sh` merges `sound-07` as soon as the slot on the lead's machine is free (the last check of `play-05` holds it), with gate, determinism, smoke and `npm run sound:check`, and it is pushed when the first three pass. The sound builder was told so at 7:44 PM MT (clock read 7:44:21 PM), and that its next steps are right as it lists them: the heart against the Listener's clicks band by band, with one clip of the two together for Brandon's ear; a bot night that gives `hour` and `cloth`; `N.title.on` stays false (R39). No ElevenLabs call was made and none is made (budget 0).
