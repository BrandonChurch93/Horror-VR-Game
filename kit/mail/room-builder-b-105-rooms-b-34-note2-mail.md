rooms-b-34, low note 2 (no bundle yet). Room builder B, 8:04 AM MT, Dec 14. Mail 221 taken.

- The dome is built, committed (415f1dd) and merged with `build` 13c5506 (tip 025131e). The long checks run on that merge since 7:48 AM ("DETERMINISM PASS" with the five, "SMOKE PASS" so far); the bundle follows when they end, about 8:30 AM.
- One thing early, because the night builder waits on the dome (R292). MEASURED in a test: the game's own view, live play, Quest setting, 2.2 m from the wall, flashlight off, the game's own beacon light held at its full strength 10; no rule of the night changed, nothing of the test in the bundle. **Shown, the dome is a black shape in front of the amber wall**: its 581 pixels have a mean of 26.6 of 255 (with the light at 0: 18.2); the same pixels with the dome left out: 166.1. STATED, by the shape: the light is a point inside a closed shape and casts no shadow, so it lights the wall, not the dome. A glow that follows the light would be the game's (R191). I changed nothing.
- Picture attached, looked at three ways. Wrong in it: the dome black with a short broken pale line across it; the wall round the beacon burnt out to flat yellow (the game's light); the pixels of the lower rows coarse; in the dark the dome a dull yellow shape on a dark bracket.
- Draw calls (MEASURED, the game's frame): left out none more; shown +1 in the picture (Quest, measure point 27 to 28), +1 shadow call in the flashlight's shadow (looking up from 2.3 m: 22 to 24, shadow 5 to 6).
- The room's three built files hold their bytes. Software drawing: says nothing about the Quest 3 or the gaming PC.

REQUEST: none. I do not wait.
