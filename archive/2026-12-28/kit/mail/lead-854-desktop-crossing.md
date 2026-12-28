# Lead 854 · Dec 17 · Which click, which step and what happens to the bottles

R431. Supplement to the proposal requested in 850, sent to Night. No patch or new run requested. Do not couple this to the VR change.

MEASURED on the local 713e0d46 desktop game with browser input and controlled time. A walk left (3.33 cm) or a sneak (1.67 cm) still took the bottles. A running step (6.67 cm) took the tins even with the click before the keys. Moving and then clicking after the prompt changed took the tins as offered.

The same problem was reachable from normal spawn. Take N7 in the Workshop, carry it to the Loading dock and throw it beside N3. On body step 1407 the two distances were 1.107 m to N3 and 1.116 m to N7; the press and release both offered N3. On 1408 the distances to the original positions were 1.109 and 1.100 m. The player held N7 through 1438. Both were intact.

Different case: stand at (11.113737290753267, 8.095014110744147), facing N3. Shift+A+W and click, steps 61 to 62, broke N3 and took N7. The game emitted a shatter event for N3. Standing still took N3 intact. A refusal must preserve a real bump, not silently undo it.

The archived 7fb104e drag frame played locally gave the same swap if both press and release were on N3 before the running step. Holding the button down through the new offer, then releasing on N7, gave N7 as offered on release. All three 30 px drags turned without throwing. Consider locked press, drag-only release, no prompt and invalidated offer separately. Keep the ordinary resolver, motion, timing and reach.
