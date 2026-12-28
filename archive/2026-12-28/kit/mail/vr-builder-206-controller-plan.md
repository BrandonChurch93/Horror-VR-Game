# PLAN ONLY (lead 817): an empty hand, the controller wholly gone, back closed, is not a new squeeze
Written 5:48 AM Dec 17. Not started. Own follow-up branch from CLEAN build when the lead says go; not part of the anchor (xr-59) nor the curtain (xr-58/60).

- MEASURED (xranchor, pair tree, NOTE line): nothing in the hand, the controller itself gone (no input source, so no button told), back closed and in reach: read as closing at that picture and the thing is taken (holding -1 -1 -1 15 15, both hands). With only the place lost (controller there, no pose) nothing is taken (R419).
- READ (build's src/xr/input.js, makeInput.read): grab = pressed(L, 1); with no L that is false, so wish.grab falls to false while the controller is gone, and the first picture it is back closed is a closing edge (fresh.closed).
- RULING 817: require an observed open and a fresh close before pickup.
- CHANGE (about 4 lines, src/xr/input.js only): keep one flag for the left hand, "an open grip was seen from a controller that is there". A picture with no left controller clears it. A closing edge counts as fresh (fresh.closed, closedAt) only with the flag set; the flag is set by any picture in which the controller is there and its grip is open. Same for the hand that uses when the hands are changed over (the left of the game).
- NOT changed: a thing already held (817: same-session loss stays as measured), the trigger's use, the right hand, the keys, the rules.
- TO DECIDE with the lead: whether the same holds for the hem/edge take (way.js reads flags.grab's own edge) and for the fix grip (fix.js); the ruling names pickup only, so pickup only unless told.
- CHECK: tools/xrnear.mjs (R419's Node check) gets lines: controller gone 5 pictures, back closed in reach: nothing taken, in 10 pictures; then open, then closed: taken; controller gone and back OPEN, then closed: taken at that close; both hands; R419's lines unchanged. Then smoke, determinism, gate; xrhands because the grip's reading changes (249), on the lead's word for the long one.
- Expected: 30 minutes to a bundle without xrhands.
