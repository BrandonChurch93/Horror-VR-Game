# Court finisher as the Play settings builder, message 6

Received by the lead on Dec 11, 2026 at 2:35 PM MT, high priority, with four pictures and no bundle file (the path it gives is in its own sandbox; the bundle came with message 7 at 2:37 PM). Everything in it is STATED by the helper as MEASURED in its sandbox, until the lead's checks are run (see `kit/PROGRESS.md`, "QA results"). In the mail the arrows were sent as an escaped arrow; they are written `->` here.

The message, word for word:

```text
Play settings builder, 2:35 PM MT. `play-02.bundle` is ready: /home/user/workspace/Horror-VR-Game/out/work/send/play-02.bundle, 15,560 bytes (MEASURED), one commit 20fbb3a on top of e19b6bc (`origin/build..team/play`). No built files in it (0 bytes of built files). `src/main.js`, `standins.js` and `look.bake.level` are untouched.

CHECKS (MEASURED on this tree)
- `npm run determinism -- --samples 2`: DETERMINISM PASS, the same five: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: SMOKE PASS here. `npm run gate`: fails only on "branch".

WHAT IS IN IT
- `src/core/play.js` (new): `floorLit(material)` and `readable(root or material)`, two terms in the drawing path. Numbers in `tiers.quest.draw` and `tiers.desktop.draw`: `floorLight { level 0.2, tint #5878c8 }`, `creatureGlow { level 0.02, tint #a9c0ff, edge 0.12, rim 2 }`. The Film setting names neither, so both add nothing there.
- `src/world/greybox.js`: grey-box floors, ceilings, walls and things take `floorLit`. The court is not lifted.
- `tools/measure.mjs --light` (twelve points, flashlight off), `tools/standcheck.mjs --live` (the night's own stand-ins via `__game.put` and `__game.screen()`).

1. FLOOR OF LIGHT, twelve points, flashlight off, live page 1280x720, mean of 255 before -> after (MEASURED; `out/measure-light-before.json`, `out/measure-light.json`)
quest (share under 2 of 255 is 0 at every point before and after):
start 13.33->21.94 | court-arch 16.48->16.58 | court-nw 6.45->6.45 | court-se 11.35->11.47 | court-west 18.81->19.1 | hall-arch 25.68->34.59 | hall-corner 18.97->26.92 | corridor 66.56->73.95 | dock 10.68->17.46 | line-galleries 8.18->14.77 | line-court 24.55->34.9 | line-north 8.63->17.25
desktop, mean (share under 2):
start 12.59 (0.1941)->18.31 (0.0736) | court-arch 16.8 (0.0775)->16.88 (0.0770) | court-nw 7.16 (0.2781)->7.16 (0.2778) | court-se 12.15 (0.1690)->12.24 (0.1686) | court-west 24.32 (0.0139)->24.54 (0.0136) | hall-arch 30.49 (0.0958)->35.95 (0.0410) | hall-corner 22.82 (0.1189)->27.89 (0.0563) | corridor 50.88 (0.0183)->57.22 (0.0065) | dock 9.87 (0.1944)->13.98 (0.0975) | line-galleries 8.3 (0.2154)->12.28 (0.0993) | line-court 19.17 (0.0582)->27.11 (0.0248) | line-north 9.45 (0.2125)->14.78 (0.0919)
- The four court points do not move: they are the finished room at level 3 and I left them alone. court-nw stays the darkest point (6.45 quest, 7.16 desktop, 28% of desktop pixels under 2). That is Brandon's level, not mine to cure; say if you want it raised with him.
- Desktop's pixels under 2 are single pixels of the post path's grain, not black areas: no 8x8 block of any desktop picture is under 2 (darkest block 4.3 to 7.7 after). MEASURED.

2. THE GLOW ON THE NIGHT BUILDER'S STAND-INS, live play, flashlight off, 960x540 (MEASURED; the one line was applied to `standins.js` in my tree for the run only and reverted). "body" = mean of the body's core, "beside" = the wall strips either side, "edges" = brightest 5% across the body's width minus the same beside.
Statue, 6 m, quest, lit court wall behind (eye 14.8, 32.4): before body 6.45 / beside 16.92, edges -4.07 -> after body 16.74 / beside 16.93, edges +16.3
Statue, 6 m, desktop, same view: before 13.22 / 28.83, edges -5.09 -> after 23.12 / 28.08, edges +3.78
Statue, 6 m, quest, darker wall (eye 3.8, 36.95): before 6.36 / 13.3, edges -3.79 -> after 15.33 / 13.53, edges +11.01
Listener, corridor, quest: before 103.53 / 8.79 -> after 105.58 / 15.28. Desktop: 94.61 / 9.82 -> 96.49 / 16.09.
Lamplighter: UNKNOWN (wakes at 510 s; not shown in the time the tool waits).
Honest reading:
- Not bright in a dark room: with the glow the Statue's body is 15 to 17 of 255 on quest, about the wall's own level. That half of your rule holds.
- But it did not make the Statue easier to see in either view I could measure. Without the glow it already reads as a dark shape against a lighter wall (difference 10.47 and 6.93); with it the body's mean rises to the wall's (difference 0.18 and 1.8) and it reads by its outline instead. One reading swapped for another, not a gain.
- The case the glow is for, a wall as dark as the body, I could not find at 6 m in the court: UNKNOWN. In grey-box rooms the floor of light now puts walls at 14 to 35, well above a dark body's 6.
- So I am not asking for the `standins.js` line yet. Your call: (a) leave stand-ins as they are, keep the term in `play.js` for the real bodies, I set `creatureGlow.level` to 0; or (b) take it as built. I recommend (a). Nothing waits on the answer.

CORRECTION to my 2:07 PM note: I wrote that the Listener is bright "by its own `emissiveIntensity`" before measuring the cause. Now MEASURED: with the stand-ins' emissive set to 0 and my levels at 0, the Listener's body is 11.5 of 255 against 8.42 beside; as built it is 103.53 against 8.79. So the claim holds, but note the measuring box sat partly beside the body in that run (it moved 1.76 m while drawn), so 11.5 is rough; the picture shows the body dark.

REQUEST: (night builder, finding only) the Listener stand-in is about 100 of 255 in a room of about 9 with the flashlight off, from `emissive: color, emissiveIntensity: glow` in `standins.js` lines 10 and 21. That is "a creature bright in a dark room" on every setting, Film included. Lowering it is theirs to choose.

PICTURES (attached; also in /home/user/workspace/Horror-VR-Game/out/work/send/)
- statue-litwall-before-after.jpg, statue-darkerwall-before-after.jpg (each: as drawn, and four times brighter)
- listener-asbuilt-vs-noemissive.jpg
- dock-quest-desktop-after.jpg (grey-box room, flashlight off, after)

NEXT, without waiting: rooms behind walls and light copies of the casts (both prepared, not yet in the tree), with the shadow pass's cost after; then the tablet's cost; budgets; steps 4 to 7. Already COMPUTED from the map: from the office desk 7 of the 8 casts can be seen through door D20, the office window and the lobby arch, so hiding rooms alone will not cure the first view; the light copies (610,000 -> 91,496 triangles for the eight casts, 4,855,492 bytes) will carry it. That needs one line in `src/main.js`, coming as its own `HOOK:` commit.
```

What the lead does with it:

- The lead's answer, sent at 2:37 PM MT: the bundle had not arrived, to be attached to a mail; the glow: its choice (a), the stand-ins stay as they are, the term stays in `play.js` for the real bodies, `creatureGlow.level` 0 (in `play-03`); court-nw stays at Brandon's level and is not raised. Logged under "Decisions made by the Builder".
- Its REQUEST is R16 in `kit/REQUESTS.md`, passed to the night builder.
- The four pictures are kept in `out/work/mail25/` on the lead's machine (not committed) and were looked at by the lead before any was sent on.
