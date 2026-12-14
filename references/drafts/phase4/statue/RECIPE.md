# The Statue (S22): how the picture set was made

Dec 14, 2026, Mountain Time. Made in the build for Brandon. Not approved.

## Tool and model

- Tool: the image tool of the build chat itself (`generate_image`). No key, no subscription and no payment was asked for. Nothing was published.
- Model: GPT Image 2.6 Sunburst (`gpt_image_2_6_sunburst`), the model of the approved set (STATED by `round-12-LOG.md`).
- Asked for: portrait 3:4, opaque background. The tool does not pass the format on for this model (STATED by its guide), so the format is also asked for in the prompt and the size is checked after each call. MEASURED: every take came as 1086 by 1448, PNG.
- References: at most five a call (STATED by the tool's guide). MEASURED: calls with four and with five references went through.
- Nothing else was set: no seed, no strength, no size parameter exists in the tool.

## Inputs

The approved pictures went in as they are, never edited: `references/approved/creatures/S22-A.png`, `S22-B.png`, `S22-D.png`, `S22-E.png`. S22-C (the catch's mouth) was not used, since the mouth is at rest in this set. Each prompt says what each input controls.

## Order

| Call | View | Take | References, in the order passed (image 1, 2, ...) | Seconds | Result |
| --- | --- | --- | --- | --- | --- |
| 1 | front | t1 | S22-A (who, height, proportions, clothes), S22-B (face, bronze, fluid, mouth at rest), S22-D (fingers), S22-E (thinness, limb length) | 32 | kept |
| 2 | side | t1 | the kept front (stance, scale, light, details), S22-E (the body from its side; not its pose), S22-B, S22-D, S22-A | 40 | on the first sheet; not kept since call 5 |
| 3 | back | t1 | the kept front, the kept side, S22-A, S22-E, S22-D | 40 | not kept: S9 |
| 4 | back | t2 | as call 3 | 39 | kept |
| 5 | side | t2 | the kept front, S22-E, S22-B, S22-D, the kept back (how the arms and hands are held, seen from behind) | not measured | kept |

5 calls made, 0 failed. Two retakes: one for a fixed feature (S9, the back), and one of the side by the lead's word (mail 224), so that the three views agree in how the hands are held. Against the side's t1, the prompt of t2 changed in two places: image 5 is the kept back view in place of S22-A, and the lines on the near arm and hand. The seconds of call 5 were not measured: my script stopped on an error of its own after the picture was saved. Against t1, the prompt of the back's t2 changed in two places: the crack, and the hands (palms toward the camera, since the front view shows their backs).

The front was made first; the kept front then went in as image 1 for the side, and the kept front and side as images 1 and 2 for the back.

## Files

- `S22-front-t1.png`, `S22-side-t1.png`, `S22-side-t2.png`, `S22-back-t1.png`, `S22-back-t2.png`: every take as it came.
- `prompts/`: the exact prompt of each call.
- `calls.json`: one entry per call.
- `CHECKLIST.md`: the items and the judgement.
- `Horror VR Game - Phase 4 Statue picture set - 1600x1200.jpg`: the first sheet, with the side's t1, as it went out. Made by `../sheet.py` (`python3 references/drafts/phase4/sheet.py statue S22-front-t1.png S22-side-t1.png S22-back-t2.png`).
- `Horror VR Game - Phase 4 Statue picture set v2 - 1600x1200.jpg`: the sheet made again with the side's t2 (the same command with `S22-side-t2.png` and a last word `v2`). It replaces the first. It only makes the pictures smaller.

## To make a view again

Pass the references of the row above in that order with the prompt file of that take to the same model, portrait 3:4. The model is not deterministic: the same call gives another picture.
