# Horror VR Game - Round 13 log

Written 2026-12-10 2:57 PM MST (Mountain Time).

## What the user asked (message 21, dictated)

"For the statue, my favorites are S22 – and C3. I don't know what the guy with the light on said is called but there's
some inconsistencies with the mouth how much before the look of M47 and C6. The listener looks great!"

How it was read: the Round 12 gallery had one star for the whole S22 reference set and one each for C1, C2 and C3, so
"S22 – and C3" is the S22 set plus C3 (the scream); C1 and C2 were not named; no change asked for. The third creature
(M47): its mouth differs from picture to picture, and "how much before" was heard as "I much prefer" the look of M47
(the picture he picked, M47-A) and C6, the wide open mouth. Listener approved (L7 set, C7, C8, C9).

## What was done

- Diagnosis: wide open oval in M47-A, M47-C, C5, C6; narrow slit on a pointed jaw in M47-B, M47-D, M47-E, C4.
- A/B test on M47-D, only the mouth changed, two strengths: Mouth 1 (hangs open, as in M47-A) and Mouth 2 (full scream,
  as in M47-C and C6). Mouth 1 carried forward so that the full scream is kept for M47-C and the catch.
- Same edit on M47-B and M47-E, each from its own approved Round 12 picture.
- Each edit composited into the Round 12 picture inside a hand-set, feathered polygon (composite.py); everything outside
  the polygon is the Round 12 file.
- C4 put back to its first Round 12 take (horror-round12/cand/C4-t1.png), the frame from before its mouth was narrowed.
- M47-A, M47-C, C5, C6 unchanged. Statue and Listener pictures untouched.
- Gallery (mouth close-ups, before/after pairs, Mouth 1 / Mouth 2 choice, the full set with stars, three name
  suggestions), two sheets, five named drafts under references/drafts/round-13/.

## MEASURED

- Image calls: 4, 0 failed, all GPT Image 2.6 Sunburst (calls.json).
- Changed area (soft mask): 27.0% of M47-B, 12.8% of M47-D, 3.3% of M47-E.
- Outside the changed area: largest pixel difference from the Round 12 picture is 0 in all three (recounted read-only
  after the build: 0 changed pixels outside the mask).
- C4: 0 new calls; file is Round 12 take 1.
- Local test (test13.js + check13.py): 25 checks pass at each of 375, 820 and 1280 px wide.
- Live test, same script against the deployed copy: 25 checks pass at each of 375, 820 and 1280 px wide; 27 of 27
  pictures load, all with alt text; no sideways overflow; no clipped text; no tap target under 44 px; no console errors
  or failed requests; fonts Switzer 400/500/600 and Boska 500 loaded; Mouth 1 / Mouth 2 exclusive; names exclusive;
  copied text "Horror VR Game, Round 13 picks: Mouth 1, M47, C4, C6, Name: The Lamplighter".
- Sheets: M47 sheet 3600x3557 (5 views + 3 catch frames), Mouth sheet 3600x2445 (8 close-ups, 4 before/after pairs,
  Mouth 1 / Mouth 2 / Round 12). Text checked at 100%.

## STATED

- Creature sizes and behaviour. Close-ups of M47-A and M47-E are enlarged from whole-body pictures and are softer.

## UNKNOWN

- Whether the Statue catch frames C1 and C2, which he did not name, are good enough or should be redone.
- Whether Mouth 1 or Mouth 2 is the one he wants at rest.
- The third creature's name (suggested: The Lamplighter, The Lantern, The Usher).

## Files

- Gallery site: /home/user/workspace/horror-gallery-r13, git commit bfb5f82 on main.
- Deployed as "Horror VR Game - Round 13 Gallery", asset id 1329263b-ef2e-464d-b849-f4dbfc598325, 29 files.
- Sheets: sheets/Horror VR Game - Round 13 M47 Sheet - 3600x3557.jpg, sheets/Horror VR Game - Round 13 Mouth Sheet - 3600x2445.jpg
- Test reports: qa/report.json (local), qa-live/report.json (deployed copy).

## Still to come

1. Low-fidelity walkable 3D map.
2. Final room pictures.
3. Audit, including the sound plan and the ElevenLabs credit budget.
4. Build: playable web version, then the film.
