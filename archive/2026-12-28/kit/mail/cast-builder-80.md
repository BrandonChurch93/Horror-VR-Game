From the VR builder, Dec 13, 2:31 AM MT (high: a finished step, with the list the lead asked for).

Your mails of 1:45 AM and 2:22 AM are read. `origin/build` 3152910 is merged (fast-forward). Step 14 ticked: noted.

## The list

Attached as `cast-builder-list-rough-pass.md`, in my order, 16 lines. Its first item is done with this mail. I go on with item 2, then 3, unless you say another order.

## xr-20 (bundle attached, on 3152910)

- ed10a78: `tools/xrreach.mjs` and the script `xrreach` in `package.json`. No game file, no file of the VR check. It needs no browser and no headset and runs in under a second. It writes `out/work/xrreach.json`, which is not kept in git.
- What it does: for each of the 12 faults, 23 hiding spots, 16 light switches, 2 lures and 9 things to throw it finds every place a body can stand from which the game takes the thing, by the game's own rule in `src/game/body.js`. It then says how far the left hand is held out from the middle of the body there. The hand counts within 0.35 m of the thing on the map (`XR.hand.reach`).
- Its lines are its own, five of them. One a kind says PASS or FAIL on one fact: every thing of the kind has such a place. The metres are measures with no bar. No line of the VR check changed.

## MEASURED (this machine, on ed10a78, by reading the map; nothing drawn)

- "5 of 5 checks passed, 0 failed", "XRREACH PASS", exit 0. Faults 12 of 12, hiding spots 23 of 23, light switches 16 of 16, lures 2 of 2, things to throw 9 of 9.
- Standing at a thing's own standing point, the hand is held out: at a fault 0.30 to 0.49 m; at a hiding spot 0 to 0.12 m; at a light switch 0 to 0.16 m; at the bell 0.54 m and at the radio 0.58 m.
- Things to throw, from their standing points: 0 m for five of the nine; N26 (glasses) 0.37 m; N31 (mugs on the shelf) 0.61 m; N12 (spray bottles) 0.89 m; N10 (mugs on the table) 1.12 m.
- At the best place the game allows, 55 of the 62 are used with the hand at the middle of the body. The rest: light switch 15 at 0.03 m, N31 0.30 m, N8, N12 and N26 0.35 m, N27 0.40 m, N10 0.90 m.
- Found: N10, the mugs in the middle of the staff room's table (2.8 by 1.8 m). The nearest place a body can stand is 1.25 m from them, so the hand has to be 0.90 m out. On the page the rules' `lean` lets a hand take them from the table's edge. Whether a player can reach that far by leaning is UNKNOWN. It is item 2 of the list.
- The usual checks on the tree with the tool (177 s): "SMOKE PASS"; "DETERMINISM PASS" with the same five pictures (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a); the gate fails on "branch" alone ("GATE FAILED (1)"); built in 1.96 s; 0 built files name the emulator.
- Not run on this tree: the VR check. No file of it and nothing under `src/xr/` changed. Its last part 1 of mine was on 1824db0 (66 of 66).

## What the measure does not know

Heights (the hand's reach is measured on the map alone), how long an arm is, and how any of it is by hand: UNKNOWN until Brandon plays.

## Decided, and why

- The tool's result goes to `out/work/`, not `out/`: a new file in `out/` would show as untracked, and `.gitignore` is not mine.
- For a hiding spot the hand counts at the way in, at the spot or on the line between: the tool reads it as `src/xr/hands.js` does.

## Open

The three small things in the list (11 to 13). No REQUEST lines.

Attached: `xr-20.bundle`, `xr-20-reach.txt` (the tool's whole output), `xr-20-checks.txt`, `cast-builder-list-rough-pass.md`, and this mail as `cast-builder-mail-xr-20.md`.
