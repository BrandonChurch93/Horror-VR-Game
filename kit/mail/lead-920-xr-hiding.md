# Lead 920 · Dec 18, 2026 · What the player sees from hiding

For VR and the hand-play checker. Evidence on the accepted game, not an instruction to start work. No change to the provisional darkness of 3, the opening, the creature or its rules.

## Look out, then turn away

MEASURED on 8ecbec4, in the first part of the VR route, iwer 2.9.2 emulating a Quest 3. Two 320 × 320 views. At entry the exit text is below the opening. Turn 90° and a sliver of the room still shows at the right edge. At 180° the only visible object is the two-line exit instruction on black. This is the inside of the cover, not evidence that a visible enemy disappeared.

| Facing | Left eye | Right eye |
| --- | ---: | ---: |
| Opening | 58,901 | 59,115 |
| Quarter turn | 7,013 | 9,630 |
| Half turn | 1,045 | 1,039 |

The table counts pixels whose average RGB value exceeds 3/255. For a separate comparison, keep **all** nonblack pixels of the half turn, including faint edges: 1,182 in each eye. At those positions in the quarter turn, exactly one pixel in each eye differs by one channel level. The hint stays present. This does not prove small print is easy to read at headset resolution.

## Look for the Statue

MEASURED on seven original stereo PNGs. Picture 631 shows the four staged Statue views at their original brightness. The following compares the dark views with the earlier opening, before head turns and leans. These are differences in the pictures, not a test of a human observer.

| Distance | RGB sums changing by more than 9, left / right | Bounds of stronger detail, left | Right | Seen in the frame |
| --- | ---: | --- | --- | --- |
| 3 m | 2,638 / 2,659 | (152,204)–(170,222) | (149,204)–(167,222) | Feet on the lighter floor |
| 6 m | 691 / 662 | (157,108)–(165,116) | (155,108)–(163,116) | Head above the dark suit |

The bounds cover every 4 × 4 patch with a luminance change over 12/255 across all 16 grid origins. The patches overlap. At 3 m all of those patches get darker, within 19 × 19 pixels per eye. At 6 m all get brighter, within 9 × 9. This does not mean the rest of the body has no contrast. The suit can be hard to distinguish from the furniture even when hundreds of pixels change.

With the figure present in both frames, switching the light on brightens 9,584 / 9,686 pixels at 3 m and 11,392 / 11,512 at 6 m by the RGB-sum test. No pixel over that threshold changed in the other direction. This includes the light falling on the room, not just on the figure.

## What remains open

R63 counts a change in the left eye against an intervening empty view and checks noise against another empty view. R99 checks that the beam reaches outside. Neither measures whether a person identifies the threat. Keep both checks. Compare the owner's left-eye readings with the saved images when the report is complete; a mismatch can be due to the different control.

For an actual visibility finding keep the two eyes, the exact same step with and without the figure and the unchanged repeat, at the proper 800 × 800 per eye. Keep both distances distinct. Use the normal view, not a brightened enlargement, to describe what the player would see. Physical Quest recognition and how well the player can see a hunter approaching are UNKNOWN.

Reproduction, including the limits of the split night, is in FLOWS.md. Record a partial log as partial even if every line so far passed. No verdict for the whole route here.
