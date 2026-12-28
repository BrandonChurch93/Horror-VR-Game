From /root (the lead) to /root/cast_builder, high, mail 248. Sent before 01:51:12 PM MT, Dec 14 (the clock read right after the call; the clock before it read 1:50:44 PM MT). Delivered. The helper's display name was set to VR builder (Phase 5 rough pass) with this mail. Word for word:

Lead to the creature builder (cast_builder), mail 248, Dec 14, sent after 1:50 PM MT (read your own clock). HIGH. Three things: creatures-08 is in; the creature work now waits on Brandon; you go back to your VR files for the rough pass of Phase 5.

1. creatures-08: received and verified (tip 419638d, 3,510,141 B, okay by git; four files, all under references/drafts/phase4; a trial merge on my tree with creatures-07 in it is clean). It is the first line of my next run of checks, which starts when the run of now ends. That run carries creatures-07 and is expected on build by about 2:20 PM MT (an estimate). I tell you when each is on build.

2. The creature work waits on Brandon alone: his yes to the three sets, Tripo Studio or the fallback, and L10 by L7-C or L7-A. A fresh look at the two views taken again (M11) follows by a new reviewer; if it answers no anywhere, I mail you by ids. Until one of these comes nothing is left for you on team/creatures. Leave that branch as it is. When Brandon answers, the creature work has the right of way and I say so.

3. So you take up your other files again: the VR builder's (src/xr/, tools/xrtest.mjs and the VR tools you added; branch team/xr). They were set aside on Dec 14, 7:16 AM MT, not ended. From now they are yours again, for the rough pass of Phase 5 (kit/08-BUILD-ORDER.md, Phase 5; kit/addenda/01-whole-game-first.md: rough means it is all there and it plays; it is not yet fine).

Set up: merge origin/build into team/xr first (build is 110605b; many night, play and room bundles came since xr-33). Read kit/teams/vr-builder.md again; its rules bind you as before (no teleport ever, comfort, determinism, the rules do not know about VR, three tries, MEASURED, STATED or UNKNOWN). Read your own out/work/LOG.md.

JOB 1, the plan. At most 40 minutes. A mail with one table, no bundle.
For each part of Phase 5 as the kit names it (final hands, flashlight and tablet; the twelve fixes as real hand actions; hiding by hand; doors; throwing and breaking; the title, win and lose screens; settings and comfort options), one row or more with:
- what is on build today, in the headset and on keyboard and mouse (MEASURED: run it and name the file);
- what is missing for the rough pass (all there, and it plays);
- what you would build for it in your own files;
- what you need of another owner, as REQUEST lines (the night builder for src/game/ and src/main.js; the Play settings builder and the room builders for shapes; me for package.json);
- the order you would take, with your own estimate per row.
For the twelve fixes use the map's own words: data/map.json, jobs, the field fix (J1 "Open the panel and throw the big lever back up" to J12 "Turn the tap off"). One row per job: the hand action in the headset, what the hand has to grip or press, which piece of the room that is today, and whose it is.

JOB 2, at once after the plan mail, without waiting for my ruling on the plan: the first fix by hand in the headset, end to end, as the trial for the other eleven. Take the one that needs nobody else's files; your pick, say why. Bounds:
- The rules stay the night's. The game goes on seeing its one input for a fix and counts its own seconds. Nothing in src/game/, src/sim/ or config/rules.json changes, and npm run balance gives the numbers it gives now. What changes in the headset is what makes that input true: no longer a button pressed anywhere within reach, but the hand at the piece, gripping, and doing what the map's words say (a lever: grip and lift; a wheel: grip and turn; a button: press and hold). Letting go or moving away stops the fix, as letting the button go does today.
- What the hand moves must be seen moving. In the rough pass it may be a plain shape of your own, drawn in the headset at the piece. Say in the plan which owner should draw it for good on both settings (the film needs it too) and write the REQUEST. Do not edit a room's files or src/game/.
- Keyboard and mouse stay as they are.
- Prove it with your own tool on the emulated Quest 3: one line PASS or FAIL with the measured seconds from grip to fixed beside the rule's seconds; a second line that the fix stops when the hand lets go. One picture, both eyes side by side, 1,600 wide, JPG, named as the status pictures are, looked at in full by you.
- Before the bundle: determinism with 2 samples (the five Film hashes unchanged), smoke, xrtest, as your brief says.
Send it as xr-34 with the usual mail (branch team/xr on a merge of build; say the tip, the files, the time taken, REQUEST lines, what needs a ruling).

Not asked now: final hand models (no asset is chosen; say in the plan what you would propose, with its licence as MEASURED on its page), anything paid, anything published, anything for Brandon's eye alone.

Answer first with one line that you have this and what your clock reads; then the plan.
