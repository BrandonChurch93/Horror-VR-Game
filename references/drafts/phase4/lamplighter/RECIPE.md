# The Lamplighter (M47): how the picture set was made

Dec 14, 2026, Mountain Time. Made in the build for Brandon. Not approved.

## Tool and model

- Tool: the image tool of the build chat itself (`generate_image`). No key, no subscription and no payment was asked for. Nothing was published.
- Model: GPT Image 2.6 Sunburst (`gpt_image_2_6_sunburst`), the model of the approved set (STATED by `round-12-LOG.md`).
- Asked for: portrait 3:4, opaque background. The tool does not pass the format on for this model (STATED by its guide), so the format is also asked for in the prompt and the size is checked after each call. MEASURED: every take came as 1086 by 1448, PNG.
- References: at most five a call (STATED by the tool's guide). MEASURED: calls with four and with five references went through.
- Nothing else was set: no seed, no strength, no size parameter exists in the tool.

## Inputs

The approved pictures went in as they are, never edited: `references/approved/creatures/M47-A.png`, `M47-B.png`, `M47-D.png`, `M47-E.png`. M47-C was not used: by the round-13 record its mouth is the full scream, and the mouth is at rest in this set. Each prompt says what each input controls and which part of an input is not to be copied (the stretched neck of M47-D, the turned-back head of M47-E).

## Order

| Call | View | Take | References, in the order passed (image 1, 2, ...) | Seconds | Result |
| --- | --- | --- | --- | --- | --- |
| 1 | front | t1 | M47-A (who, proportions, stance, arch of the neck, skin, mouth at rest), M47-D (the face from the front, stalk, bulb), M47-B (ribbed neck, knobs, stalk, bulb), M47-E (legs, arms, hands, feet, spine) | 34 | kept |
| 2 | side | t1 | the kept front (stance, scale, light, details), M47-A (the hunch and the arch), M47-B, M47-E, M47-D | 40 | kept |
| 3 | back | t1 | the kept front, the kept side, M47-E (the back; not its turned head), M47-A, M47-B | 42 | kept |
| 4 | side | t2, first attempt | the kept front, M47-A, M47-B, the kept back (how the arms and hands are held, seen from behind), M47-D | not measured | no picture: my own script stopped on an error of its own while the call was under way; counted as a failed call |
| 5 | side | t2, second attempt | as call 4 | 33 | not kept: the arms do not agree with front and back |
| 6 | front | t2 | the front t1 (everything but the one correction), the kept side (the one row of knobs, the flanks of the neck without knobs), M47-E (the single row from behind; not its stance or turned head), M47-A (who, proportions), M47-D (the face from the front; not its stretched neck) | 32 | kept in place of t1 |
| 7 | back | t2 | the front t2, the kept side (the one row, the flanks without knobs), the back t1 (everything but the one correction), M47-E (the single row from behind; not its stance or turned head), M47-A | 38 | kept in place of t1 |

5 calls made, 1 failed (call 4 gave no picture; the fault was my script's, and whether the tool finished the picture is UNKNOWN). One retake, of the side, by the lead's word (mail 224), so that the three views agree in how the arms are held; call 5 repeats call 4 with the same prompt and references. Against the side's t1, the prompt of t2 changed in two places: image 4 is the kept back view in place of M47-E, and the lines on the near arm and hand. The retake did not agree, so t1 stays the kept side view.

Calls 6 and 7, Dec 14, 1:35 and 1:36 PM MT (mail 244, creatures-07): 7 calls made in all, 1 failed. A fresh reviewer answered NO to M11 in the front and in the back view; by my own eye beside the approved pictures it was right (see `CHECKLIST.md`). Each retake is the second try of its view (at most 3). The prompt of each is the prompt of its t1 with two changes: the paragraph on what each input controls (the old take goes in as a reference and controls everything but one thing), and a paragraph "THE ONE CORRECTION" on M11. Both retakes were kept; the t1 files stay beside them.

The front was made first; the kept front then went in as image 1 for the side, and the kept front and side as images 1 and 2 for the back.

## Files

- `M47-front-t1.png`, `M47-front-t2.png`, `M47-side-t1.png`, `M47-side-t2.png`, `M47-back-t1.png`, `M47-back-t2.png`: every take as it came. Kept since Dec 14, 1:38 PM MT: front t2, side t1, back t2.
- `prompts/`: the exact prompt of each call.
- `calls.json`: one entry per call.
- `CHECKLIST.md`: the items and the judgement.
- `Horror VR Game - Phase 4 Lamplighter picture set - 1600x1200.jpg`: the sheet, made by `../sheet.py` (`python3 references/drafts/phase4/sheet.py lamplighter M47-front-t1.png M47-side-t1.png M47-back-t1.png`). It only makes the pictures smaller.

- `Horror VR Game - Phase 4 Lamplighter picture set v2 - 1600x1200.jpg`: the sheet made again with the kept views of Dec 14, 1:38 PM MT (`python3 references/drafts/phase4/sheet.py lamplighter M47-front-t2.png M47-side-t1.png M47-back-t2.png v2`). The first sheet stays.

## For the 3D step

Written Dec 14, 1:46 PM MT (ruled by the lead, mail 246).

- M18: the 3D step takes it from the front view, `M47-front-t2.png`. The side view, `M47-side-t1.png`, sees the mouth edge-on and does not show the item; the back view does not show the head.

## To make a view again

Pass the references of the row above in that order with the prompt file of that take to the same model, portrait 3:4. The model is not deterministic: the same call gives another picture.
