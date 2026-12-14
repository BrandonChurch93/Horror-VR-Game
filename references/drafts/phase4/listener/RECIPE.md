# The Listener (L7): how the picture set was made

Dec 14, 2026, Mountain Time. Made in the build for Brandon. Not approved.

## Tool and model

- Tool: the image tool of the build chat itself (`generate_image`). No key, no subscription and no payment was asked for. Nothing was published.
- Model: GPT Image 2.6 Sunburst (`gpt_image_2_6_sunburst`), as the brief names it. The approved L7-A to L7-D were made in Round 3 with another model (`nano_banana_2_1`, landscape 4:3, 1200 by 896; STATED by `round03/prompts-round3.json` of the lead's records).
- Asked for: portrait 3:4, opaque background. The tool does not pass the format on for this model (STATED by its guide), so the format is also asked for in the prompt and the size is checked after each call. MEASURED: every take came as 1086 by 1448, PNG.
- References: at most five a call (STATED by the tool's guide). MEASURED: calls with four and with five references went through.
- Nothing else was set: no seed, no strength, no size parameter exists in the tool.

## Inputs

The approved pictures went in as they are, never edited: `references/approved/creatures/L7-A.png`, `L7-B.png`, `L7-C.png`, `L7-D.png`. Each prompt says what each input controls and which part of an input is not to be copied (the open mouth of L7-A and L7-B, the spread pose and the turned head of L7-D).

## Order

| Call | View | Take | References, in the order passed (image 1, 2, ...) | Seconds | Result |
| --- | --- | --- | --- | --- | --- |
| 1 | front | t1 | L7-A (who, proportions, limbs, skin, claws, stance), L7-C (the mouth at rest, the dome, the ears), L7-B (the dome, nostrils and ears from the front), L7-D (spine, back, number and shape of the claws) | 27 | kept |
| 2 | side | t1 | the kept front (stance, scale, floor line, light, details), L7-A (the body from the side), L7-C, L7-D, L7-B | 39 | not kept: L14 |
| 3 | side | t2 | as call 2 | 37 | kept |
| 4 | back | t1 | the kept front, the kept side, L7-D (the back), L7-A, L7-B | 34 | not kept: L14 |
| 5 | back | t2 | as call 4 | 30 | on the sheet, L14 open |
| 6 | back | t3 | as call 4 | 29 | not kept: L14 |

6 calls made, 0 failed. Three retakes, each for a fixed feature (L14): one of the side, two of the back. Each retake changed the prompt in one place, the claws of the hands; the files in `prompts/` show the change.

The front was made first; the kept front then went in as image 1 for the side, and the kept front and side as images 1 and 2 for the back.

The size of the creature in the frame: the front's prompt asks for a small creature, so that the side view at the same scale fits the width of the portrait format.

## Files

- `L7-front-t1.png`, `L7-side-t1.png`, `L7-side-t2.png`, `L7-back-t1.png`, `L7-back-t2.png`, `L7-back-t3.png`: every take as it came.
- `prompts/`: the exact prompt of each call.
- `calls.json`: one entry per call.
- `CHECKLIST.md`: the items and the judgement.
- `Horror VR Game - Phase 4 Listener picture set - 1600x1083.jpg`: the sheet, made by `../sheet.py` (`python3 references/drafts/phase4/sheet.py listener L7-front-t1.png L7-side-t2.png L7-back-t2.png`). It only makes the pictures smaller.

## To make a view again

Pass the references of the row above in that order with the prompt file of that take to the same model, portrait 3:4. The model is not deterministic: the same call gives another picture.
