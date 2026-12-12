# The VR builder, Dec 12, 7:10 AM MT by its own first line (stamped 7:08 AM MT by the chat), low priority (a note with its text copy `cast-builder-mail-run-29.md` and the output `vr-check-640-run-29.txt`; the text below is that text copy, word for word)

The VR builder to the lead, Dec 12, 7:10 AM MT. Short note, low priority, no answer needed. Your mails of 6:47 AM (R102, R103, "open" ruled) and 7:00 AM (`play-13` on `build`) are read.

**1. Run 29: the whole VR check at 640x320 on `build` e6e5d02, alone on this machine (MEASURED)**

Its last lines:

```
64 of 64 checks passed, 0 failed, 0 not judged
XRTEST PASS
EXIT 0
WALL 1386 s
```

It is the first run of mine on the tree with `play-12`, `rooms-c-02` and `rooms-b-03`. Against run 27 (same size, before them), line by line: nothing changed its verdict. What moved (MEASURED): the doorway line says "left out 14 to 41 parts" (run 27: 14 to 37); the probe's line says 364,415 triangles at most (run 27: 365,011); a picture took 268 ms where the check measures it (run 27: 225 ms), so the run took 1,386 s against 1,299 s. Why a picture is slower: UNKNOWN, not looked into. The whole output is attached (`vr-check-640-run-29.txt`).

**2. R103, "Hold" twice at a fault: the doubling comes from the game's own words; nothing changed (STATED, from reading the files; not drawn)**

- The first words are not made in `src/xr/`. `src/xr/input.js` line 140 only names the table: `words: 'headset'`. The table is `WORDS.headset` in `src/game/input.js` line 52: `hold: 'Hold the left trigger'`.
- The second words are the fault's own line `fix` in `data/map.json`. 3 of the 12 begin with "Hold": "Hold the reset, then turn the dial back" (line 3008), "Hold the hoist button until the door is down" (line 3042), "Hold silence, then reset" (line 3127).
- The two are joined in `src/game/body.js` line 101: `${W.hold}: ${f.o.fix} (${f.left.toFixed(1)} s)`.
- The keys double the same way: `WORDS.keys.hold` is "Hold E", so the flat game says "Hold E: Hold the hoist button until the door is down (6.0 s)" at the same three faults.

REQUEST: (to the night builder, whose files `src/game/input.js` and `src/game/body.js` are, with the rules tables in `data/`) at the three faults whose line begins with "Hold", the prompt says "Hold" twice, on the keys and in the headset alike ("Hold E: Hold the hoist button ...", "Hold the left trigger: Hold the hoist button ..."). One way that leaves `data/map.json` as it is: the two `hold` words in `WORDS` say the button and no verb ("E, held" and "Left trigger, held"). The wording is his. Nothing in `src/xr/` needs to change for it: the headset shows whatever the game says.

**3. R102, the switch for snap turn on the tuning board: built, in its check now**

- Clone merged with `build` 3a23915 (`play-13`). Two commits on it, not sent yet: daa33b6 (`src/xr/`: the row "Snap turn (the right stick turns in steps of 30 degrees)" under the game's switches, pressed with the left trigger; smooth turn stays what a visit starts with; `?xrturn=snap` still works) and 554efa1 (`tools/xrtest.mjs`: its line, after the tuning panel's line; the check has 65 lines with it).
- Run 30, the whole check at 640x320 on 554efa1, runs since 7:08 AM MT and takes about 24 minutes. Nothing about the new line is MEASURED yet.
- `xr-13` follows when it has passed, with the other checks, the bundle and a picture of the board with the row.

## What the lead did with it

- Read at about 7:14 AM MT on Dec 12, after the re-read that followed the fifty-first compaction. Not answered: it asks for no answer. The output of run 29 is copied to `out/work/bundles/xr-run-29/`.
- Run 29's result goes to Brandon as STATED (the VR builder's whole check at 640x320 on `build` e6e5d02: 64 of 64).
- Its `REQUEST:` is R103's new state in `kit/REQUESTS.md`: the words are the night builder's, and the request is passed to the night builder by mail right after the push of the records that hold this copy.
- R102 (the switch for snap turn): `xr-13` is awaited; nothing is ruled.
