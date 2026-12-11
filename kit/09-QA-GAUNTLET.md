# 09 · QA gauntlet

Each line passes with evidence (a log, a still, a measured number) or is reported as failed. Run once in full at Phase 8, and by section at the phase named.

## 1 · The night (Phase 2 on)

1. Title, start, play, caught, title. Title, start, play, dawn with three fixed, the doors unchain, title. Dawn with a fault broken ends as a loss.
2. Ten seeded nights give different faults, wake orders and open hiding spots.
3. `npm run balance` within 5 points of Round 15 for all three scripted players.
4. No wake within 20 m. No catch within 2 s of a wake. Warning music before every catch from out of view.
5. `npm run determinism`: the same seed and inputs give the same night, twice, and frame B after frame A equals frame B alone.

## 2 · Every thing in the map (Phase 3 on)

6. All 23 hiding spots can be entered and left, and hide the player by the rules. The 7 shut ones each night are visibly shut.
7. All 12 faults break, show, change the night as written, and can be fixed with one hand.
8. All 33 noise makers make their noise, and the Listener answers it. The 9 throwables can be thrown.
9. All 9 cameras show their rooms. The cameras-out fault blanks them.
10. All 16 light switches work on the tired breaker (25 s on, 45 s rest).
11. The player cannot leave the building, fall through a floor, or get stuck on furniture: a scripted walker covers every room.

## 3 · The creatures (Phase 4 on)

12. Each matches its approved set from the same angles; the Lamplighter's mouth hangs open at rest and screams only at the catch.
13. None holds still (the Statue excepted while lit). The Statue never moves while any light is on it, moonlight included.
14. The Listener takes the player only within 2.5 s of a sound.
15. All nine catches are in the face, with the scream, then black, then the title screen.
16. A creature in view can always be seen.

## 4 · Playing it (Phase 5)

17. Keyboard and mouse: a full night by hand.
18. Emulated Quest 3: `npm run xrtest` passes.
19. Brandon's Quest 3: his own report on comfort, scale, speed, hiding by hand and the music. UNKNOWN until he plays.
20. Frame rate measured in each setting on real hardware with `?mode=probe`.
21. Clean clone, `npm run build`, the site opens from the live address with no outside calls.

## 5 · The film (Phases 7 and 8)

22. Frame count equals length times rate. No gap or overlap in the cut. Picture and sound in step.
23. Fine detail checked at the delivery resolution before the full render.
24. With Prompt and Without Prompt named by house rule 13; no two exported files share a name.
25. The public review page opens signed out and the film plays.
26. Every outside file is in `ASSETS.md` with a licence. Every ElevenLabs and Tripo call is in the ledger.
