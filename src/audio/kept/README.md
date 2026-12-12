# Kept takes

A `.wav` in this folder takes the place of the stand-in of the same name: `hour.chime.wav` plays where the cue
`hour.chime` plays, `step.stone.0.wav` where `step.stone.0` plays. The names are the cues of `../CUES.md`. A cue with no
file here plays its stand-in made in code. Nothing else has to change: not the game, not the table, not a level.

What a file has to be:

- a `.wav` at 48000 Hz: plain PCM of 8, 16, 24 or 32 bits, or 32-bit floats; one channel or two;
- one cue, cut to its own length (a strip of several sounds is cut into its single sounds first);
- for a loop (`../CUES.md` says which cues loop): made so that its end meets its start.

What the bank does with it (`../bank.js`, `keep`):

- it brings the take to the same measure as the stand-in (a hit to a highest sample of 1, a loop to an average of 0.1)
  and then sets the cue's level from `N.level` in `../numbers.js`: how loud the file itself is changes nothing;
- it gives the take as many channels as the stand-in has (two made one by their average, one made two by doubling);
- a file it cannot take (another rate, a packed format, silence, a name that is no cue, an echo) is refused: the
  stand-in plays, and `window.__sound.facts().refused` says which file and why.

How a bought file becomes a file of this folder: `npm run sound:keep -- <file>` (`../../../tools/sound-keep.mjs`). It
calls nothing and reads no key; it reads a file that is already on the disk.

- `npm run sound:keep -- strip.mp3` lists the single sounds it finds in the file (where each starts and ends, its
  highest sample) and writes nothing;
- `npm run sound:keep -- strip.mp3 --cues knock.N9,-,knock.N3` cuts the strip and names its sounds in order (`-`
  leaves one out, `a+b` gives one sound to two cues); as many names as sounds found, or nothing is written;
- `npm run sound:keep -- one.mp3 --cue hour.chime` takes the whole file (or `--from 1.2 --to 2.7`, in seconds);
- `--cross 0.3` crosses a loop's ends over that long when its end does not meet its start;
- `--dry` says what would be written and writes nothing; the tool's first lines list the rest.

Each file is brought to 48000 Hz and 16 bits, read back through the bank before it is left here, and refused if the
bank would refuse it or if it is over the repo's largest file. Beside each it writes `<cue>.recipe.md`: the input (name,
size, SHA-256), the exact commands, what was cut, what was MEASURED, and the planned take's prompt from `../takes.js`.
The ledger line of the call that bought the file is the lead's. `npm run sound:keep -- --self` is the tool's own check.

`npm run sound:check` says which takes are kept and measures the night with them. No take is committed yet (see
`.gitignore` here); how any take sounds is UNKNOWN until Brandon has heard it.
