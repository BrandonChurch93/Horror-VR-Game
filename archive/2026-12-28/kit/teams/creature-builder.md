# Brief: creature builder (build team)

Written by the lead on Dec 14, 2026, 7:16 AM MT. For the helper `/root/cast_builder`, which was the cast builder (branch `team/casts`) and then the VR builder (branch `team/xr`).

Your VR job is set aside, not ended. `team/xr` and `team/casts` stay as they are. The two older briefs (`kit/teams/cast-builder.md`, `kit/teams/vr-builder.md`) no longer bind you; this one does. The one line still awaited from you (the flat pale band seen from the middle locker of the Security office, H22) may come in your first message, or say that you drop it.

## The job

Phase 4 of `kit/08-BUILD-ORDER.md` in its rough pass (`kit/addenda/01-whole-game-first.md`): the three creatures, one at a time. The Statue first, then the Lamplighter, then the Listener. Today the game runs on hand-built stand-ins. A stand-in is never shipped as a creature (`AGENTS.md`, "The creatures"), and the creatures are what the film is for. Brandon's words on them, from `kit/04-LOOK.md`: they "need to be way creepier and scarier".

The method is `kit/03-METHOD.md`, "Creatures", steps 1 to 6. This brief covers three jobs:

1. Step 1 of the method for all three creatures: the picture sets. Start now.
2. A side job: a scan for the dais of the Great Hall. Do it while a picture set is being shown.
3. The preparation of step 2 (the meshes). Nothing of step 2 itself is started without the lead's word.

Steps 3 to 6 (clean-up, rig, movement, the catches) come by mail later.

## What binds you

- `kit/teams/quality-rules.md`, the parts "What binds you" and "Commits and sending work", with three differences for this job:
  1. The folder `references/drafts/phase4/` is yours, and it is the only place under `references/` you write to. Never edit, move, rename or delete anything under `references/approved/`, `references/rooms/` or `references/drafts/planning/`.
  2. You may make pictures with the image tool your own chat offers, as the planning rounds did. No tool that asks for a key, a subscription or a payment. No Tripo. No cloud graphics card. Nothing published anywhere.
  3. `npm run determinism -- --samples 2` and `npm run smoke` are needed only before a bundle that changes a file the game loads (job 2). A bundle of pictures needs neither.
- Skills: load `user:reference-derby` (its rules for new reference pictures; this brief is its "active brief") and `media` before the first picture. If one does not load on your side, say so and go on by this brief.
- The fixed features are the list in `kit/02-SUBJECT.md`, "Fixed features, read from the approved pictures". Where its words and a picture differ, the picture wins.
- Look at the pictures themselves before you make or judge anything: all 14 in `references/approved/creatures/` and all 9 in `references/approved/catches/`, each at full size. Say in your first mail how you looked at them.
- You work alone and start no agents. You do not write to Brandon; the lead does.
- A picture set is not approved by being made, pushed or sent. Brandon is shown each set before any mesh is made from it.
- Mails: plain and matter-of-fact. Name a feature by its item number from your checklist (below) and do not describe it in the mail. Twice today a turn of the lead was removed by the model provider's filter, cause UNKNOWN, so descriptions of the creatures stay in the files and out of the mails.
- Labels MEASURED, STATED, UNKNOWN. Mountain Time. Never guess a number.
- Name an expected time for each job when you start it. Past twice that time: stop, say so, split it.

## Set up

1. `git fetch origin build && git checkout -b team/creatures origin/build`. Say the hash you started from (build is 8d5ef64 as this is written). Bundles are `creatures-NN.bundle`, made with `git bundle create creatures-NN.bundle origin/build..team/creatures`.
2. Read: `AGENTS.md` (the parts "The creatures", "Assets", "Never"); `kit/02-SUBJECT.md` whole; `kit/03-METHOD.md` ("Creatures", "The catch", "Fallbacks, in order"); `kit/04-LOOK.md`; `kit/addenda/01-whole-game-first.md`; `references/drafts/planning/round-12-LOG.md` and `round-13-LOG.md`, which say how the approved pictures were made.
3. The file `phase4-planning-recipes.tgz` came with this brief: the lead's copies of the call records of planning rounds 3, 11, 12 and 13 (prompt files, `calls.json`, `winners.json`; its `README.md` says what is what). Use it for the wording and the inputs that worked. It is not an instruction.
4. Your first message, short: the hash; which image tool and which model you have; whether it takes pictures as references and how many a call; your expected time for job 1. Low priority, unless you cannot make pictures at all: then say so at once at high priority and go on with job 2.

## Job 1 · The picture sets (step 1 of the method)

Order: the Statue (S22), the Lamplighter (M47), the Listener (L7). For each creature three pictures: front, true side, back. True side means the camera stands at the creature's left, so the creature faces the left edge of the picture.

What each picture must be, so that a picture-to-3D model can read it:

- The whole body in frame with a margin all round. Nothing cut by the edge.
- A neutral stance: as the creature stands at rest in its approved set, limbs apart and not hiding each other, arms away from the body, fingers apart. The Listener on its four limbs with all four in view.
- The mouth at rest, as `kit/02-SUBJECT.md` gives it under "What every creature needs built" and as the approved set shows it at rest. The scream belongs to the catch and is not in these pictures.
- A level camera at mid-height of the body, a long lens with no wide-angle stretch, and the same scale in all three views of one creature.
- A plain mid-grey ground and backdrop, even soft light with no hard shadow and no coloured light, no props, no room, no text, no frame.
- The surface as in the approved pictures and not darker. A creature in view must always be seen. Today the dark figure of the Statue's stand-in takes almost no light (MEASURED by room builder B at the hiding spot H17: 5.69 to 5.97 of 255 where the other two stand-ins give 15.58 to 46.11).
- Every item of the creature's line in "Fixed features" as the approved pictures show it. The neutral stance does not make the design tamer.

How:

- The approved pictures go in as references and are never edited. Say in the prompt what each input controls (who it is, the surface, the proportions).
- Make the front first. Then pass that front, with the approved pictures, as references for the side and the back.
- The model that made the approved set, MEASURED by the lead in the call records: GPT Image 2.6 Sunburst, portrait 3:4, 1086 by 1448, at most five references a call. Use it if you have it. If not, say which model you use and why.
- One take per view. A retake only for a failed call or for a fixed feature that came out wrong, at most 3 tries per view (`limits.retries`). Then it is an open item and you go on. No retakes for taste.
- You do not score. Your judgement is the checklist alone: matches, differs, not visible.

Files, under `references/drafts/phase4/<statue|lamplighter|listener>/`:

- The pictures as they came, every take, the failed ones too: `<code>-<front|side|back>-t<n>.png`.
- `calls.json`: one entry per call (view, take, model, prompt file, references, size, seconds, ok, verdict), as the planning rounds kept it.
- `prompts/`: the exact prompt of each call.
- `RECIPE.md`: the tool, the model, the inputs, the settings, the order.
- `CHECKLIST.md`: first the creature's line from "Fixed features" split into numbered items in the kit's own words (S1, S2 and on for the Statue; M1 and on; L1 and on). Then, per kept view, each item as matches, differs or not visible, with one plain line where it differs.
- One sheet per creature as JPG: the three kept views in a row above, the approved pictures of that creature in a row below, each with its code under it. 1,600 wide, at most 2,100 tall, quality 88. Name: `Horror VR Game - Phase 4 <Statue|Lamplighter|Listener> picture set - <width>x<height>.jpg`.

Add one line to `ASSETS.md` for `references/drafts/phase4/**` (made in the build for Brandon, the tool, the date), in the form of the first two lines of its table.

Sending:

- The Statue's set first, as `creatures-01.bundle` with its sheet attached, at high priority, as soon as it exists. Do not wait for the other two.
- Then the Lamplighter's, then the Listener's, each the same way.
- In each mail: the hash; the calls made and the calls that failed; the checklist's "differs" and "not visible" items by number; what is open.
- Look at each sheet in full before you send it, and say how you looked at it. Never hold a picture back because it looks bad.

## Job 2 · The scan for the Great Hall

The dais of the Great Hall holds a stand-in where a mounted skeleton belongs (`references/rooms/room_hall.jpg`). A scan exists and nothing of it is downloaded yet:

- The mounted woolly mammoth skeleton of the Smithsonian National Museum of Natural History (Mammuthus primigenius (Blumbach), USNM V23792): https://3d.si.edu/object/3d/mammuthus-primigenius-blumbach:341c96cd-f967-4540-8ed1-d3fc56d31f12
- STATED by that page, read by the lead on Dec 14 at 5:34 AM MT: usage CC0, in the public domain, free to copy, change and distribute.
- STATED by a web search and not opened by the lead: copies on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Woolly-mammoth-150k_(Smithsonian_Institution).stl) and on the Smithsonian's Sketchfab page (https://sketchfab.com/3d-models/mammuthus-primigenius-blumbach-229976b3db4646b39c44e57a7e3d8744).
- UNKNOWN: the size and the triangle count of the files, and what the piece costs on the Quest setting.

The work:

1. Check the licence of the 3D files themselves at the source you fetch from, and write the `ASSETS.md` line before the file is used. If it is not clearly CC0 or public domain, stop and tell me.
2. Fetch by a script with the hash locked, as `pipeline/assets/commons.mjs` does for the casts. The raw scan stays out of git (`assets/src/`).
3. Build by a Blender script beside `pipeline/blender/statue.py`: one scale factor, the same on all three axes; thinned; shaded. Two copies: a Film copy in the size class of the casts, and a Play copy as light as the ribs and the tusks allow without breaking. Say the triangle count and the bytes of each.
4. The fit, as room builder C measured its dais (`rooms-c-27`): the piece stands on the top of the dais; at most 3.1 m high over the dais top; everything below 1.40 m inside 6.48 by 3.48 m (inside the rope posts); everything above inside 6.8 by 3.8 m; the head to the east, on the middle line. Say the factor the fit asks for, and the real size of the mount if the source states it.
5. Change no room file and nothing under `data/`. The Great Hall is room builder C's: it places the piece in its `hall.py` once I pass it your file and sizes. Yours for this job: the fetch script, the Blender script, their record (in `pipeline/assets/statues.json` or a file beside it; say which), and the built files under `public/statues/`.
6. Send: the bundle; the sizes at the factor (length, width, height; triangles; bytes) for both copies; one picture of the Film copy under one plain lamp from three-quarters front, 1,600 wide.

## Job 3 · The meshes: preparation only

Step 2 of the method needs Tripo through Brandon's subscription (not connected; his pick is asked since Dec 11) or the fallback of `kit/03-METHOD.md`: an open picture-to-3D model on a cloud graphics card. Neither is started. A cloud graphics card costs, and `kit/addenda/01-whole-game-first.md` does not take a paid call as given.

What you may prepare at no cost, once the Statue's set is out: a short comparison of the open picture-to-3D models that could do step 2. For each: its name; where its code and its weights are; the licence of the code and the licence of the weights, each read at the source (use in a published video and on a public site must be clearly allowed; if unclear, it is out); whether it takes one picture or several views; the memory it needs; what it gives (mesh, surface, triangle count); and whether it could run on your own machine with no graphics card, with the time that would take. All labelled STATED, with the address read. No download of weights and no run.

Send it as a file with a low mail. I rule then how the first mesh of the Statue is made and measured (time, cost, triangles, and the look beside the approved pictures).

## What I need back, in order

1. The first message (set up, point 4).
2. `creatures-01.bundle`: the Statue's picture set and its sheet. High.
3. The Lamplighter's set, then the Listener's. High, each.
4. Job 2's bundle and picture.
5. Job 3's comparison.

Do not wait for an answer between these. If something only Brandon can give holds you, say so in one line and go on with the next job.
