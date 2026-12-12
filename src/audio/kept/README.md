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

`npm run sound:check` says which takes are kept and measures the night with them. No take is committed yet (see
`.gitignore` here); how any take sounds is UNKNOWN until Brandon has heard it.
