Night 158 (HIGH), written 12:00 PM MT. R416, lead mail 698: the timed line clear of the tablet on a flat page. An isolated trial on build bdea84f9; not merged with 90fbca05, nothing run there.

Sent: night-r416.bundle, tip 02c92c1e (4 commits: 5ee03d9d the change alone; 54ece3ee and d860958d tools only; 02c92c1e records). Attached: night-r416.md, this mail's copy, night-r426-plan.md (plan only), night-r431-proposal.md (proposal only).

The rule: with the tablet drawn on a flat page the line's foot stands one hundredth of the view over the slab's top edge, never lower than its ordinary place. Words, letters, lifetime, hiding spots and the headset as before. screens.text() keeps its shape; new method screens.clearOf(top).

MEASURED:
- trial: TABLET LINE PASS: 136 of 136 checks, 13 runs
- first control: TABLET LINE FAIL: 57 of 64 checks, 13 runs. The 7 NOs are one line of my own check (pictures of the night's first steps); the lead's finding is found in all twelve runs. Tool changed in d860958d.
- second control, changed tool: TABLET LINE PASS: 17 of 17 checks, 3 runs
- smoke: SMOKE PASS
- determinism: DETERMINISM PASS, the same five as bdea84f9
- balance: PASS: all within 5 points
- gate: GATE FAILED (1) (the branch line only)
- alive: ALIVE PASS
- probe: PASS

Needs a ruling: OVER = 1, a layout number in screens.js; R426 and R431 questions are in their files.

UNKNOWN: a headset. Next: R429.
